function worth(position, count, [low, high]) {
    const middle = (low + high) / 2;
    if (count < 2) return round(middle);
    const spread = (high - low) * ((count - 1) / (count + 3));
    return round(middle + spread * (0.5 - position / (count - 1)));
}

function score(full, percent, minimum) {
    if (percent < minimum) return 0;
    if (percent >= 100) return full;
    const progress = (percent - minimum + 1) / (101 - minimum);
    return round((full * progress * 2) / 3);
}

function round(number) {
    return Math.round(number * 100) / 100;
}

export const getSlug = (kind, name) => `${kind}-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
export const same = (a, b) => String(a).toLowerCase() === String(b).toLowerCase();

const LISTS = ['rated', 'made', 'plus'];

export function arrange(config, orders, files, players) {
    const levels = orders.flatMap((order, i) => rankLevels(config, order, files[i], LISTS[i]));
    const rank = (kind, counted) => rankPlayers(config, counted, players, kind);
    const joined = (player) => player.runs.length > 0;
    const boards = {
        ...Object.fromEntries(LISTS.map((list) => [list, rank(list, levels.filter((level) => level.list === list)).filter(joined)])),
        all: rank('player', levels.filter((level) => level.list !== 'plus')),
    };
    return { config, levels, boards, players: boards.all };
}

function rankLevels(config, order, files, list) {
    const main = files.slice(0, config.mainSize);
    return order.map((file, i) => {
        const rank = i + 1;
        const slug = getSlug('level', file);
        const level = files[i];
        const records = [...level.records].sort((a, b) => b.percent - a.percent);
        const legacy = rank > config.mainSize;
        const peers = main.filter((other) => other.difficulty === level.difficulty);
        const points = legacy ? 0 : worth(peers.indexOf(level), peers.length, config.points[level.difficulty]);
        return { ...level, file, rank, slug, list, legacy, points, records };
    });
}

function rankPlayers(config, levels, players, kind) {
    const tiers = Object.keys(config.points);
    const tier = ({ level }) => tiers.indexOf(level.difficulty);
    const harder = (a, b) => tier(a) - tier(b) || b.level.points - a.level.points || a.level.rank - b.level.rank;
    return players
        .map((player) => {
            const runs = [];
            for (const level of levels) {
                const verified = same(level.verifier, player.name);
                const record = level.records.find((entry) => same(entry.user, player.name));
                if (!verified && !record) continue;
                const percent = verified ? 100 : record.percent;
                runs.push({
                    level,
                    percent,
                    kind: verified ? 'Verified' : percent >= 100 ? 'Beaten' : `${percent}%`,
                    image: (verified && level.image) || record?.image,
                    points: score(level.points, percent, level.percentToQualify),
                });
            }
            runs.sort(harder);
            return {
                ...player,
                slug: getSlug(kind, player.name),
                runs,
                hardest: runs.find((run) => run.percent >= 100)?.level,
                points: round(runs.reduce((sum, run) => sum + run.points, 0)),
            };
        })
        .sort((a, b) => b.points - a.points || a.name.localeCompare(b.name))
        .map((player, i, all) => ({
            ...player,
            place: all.findIndex((other) => other.points === player.points) + 1,
        }));
}
