import { html } from './html.js';

const FEW = 3;
const phrases = {
    added: ['was added above it', 'were added above it'],
    above: ['moved above it', 'moved above it'],
    below: ['moved below it', 'moved below it'],
    left: ['left the list', 'left the list'],
};

const getDay = (date) => new Date(`${date}T12:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

export function findMoves(order, goal) {
    const moves = [];
    const move = (level, to) => {
        moves.push({ level, to });
        order = shift(order, { level, to });
    };
    for (const level of order.filter((file) => !goal.includes(file))) move(level, 0);
    goal.forEach((level, i) => {
        if (!order.includes(level)) return move(level, i + 1);
        while (order[i] !== level) {
            const mover = order[i + 1] === level ? order[i] : level;
            move(mover, goal.filter((file) => order.includes(file)).indexOf(mover) + 1);
        }
    });
    return moves;
}

export function shift(order, { level, to }) {
    const next = order.filter((file) => file !== level);
    if (to) next.splice(to - 1, 0, level);
    return next;
}

function getKind(file, move, before, isDown) {
    if (file === move.level) return 'self';
    if (!before.includes(move.level)) return 'added';
    if (!move.to) return 'left';
    return isDown ? 'above' : 'below';
}

export function trace({ since, first, moves }) {
    const stops = new Map(first.map((file, i) => [file, [{ date: since, to: i + 1 }]]));
    let order = first;
    for (const move of moves) {
        const before = order;
        order = shift(order, move);
        order.forEach((file, i) => {
            const from = before.indexOf(file) + 1;
            const to = i + 1;
            if (from === to) return;
            if (!stops.has(file)) stops.set(file, []);
            const trip = stops.get(file);
            const last = trip.at(-1);
            if (!from) return trip.push({ date: move.date, to, added: true });
            const cause = { file: move.level, kind: getKind(file, move, before, to > from) };
            if (last.from && last.date === move.date) {
                last.to = to;
                last.causes.push(cause);
            } else trip.push({ date: move.date, from, to, causes: [cause] });
        });
    }
    for (const [file, trip] of stops) stops.set(file, trip.filter((stop) => stop.from !== stop.to));
    return { order, stops };
}

function explain({ from, to, added, causes }, levels) {
    if (!from) return added ? 'Added to the list' : 'History starts here';
    const reasons = causes.some(({ kind }) => kind === 'self') ? [html`${to < from ? 'Moved up' : 'Moved down'}`] : [];
    for (const [kind, [one, many]] of Object.entries(phrases)) {
        const files = [...new Set(causes.filter((cause) => cause.kind === kind).map((cause) => cause.file))];
        const known = files.map((file) => levels.find((level) => level.file === file));
        if (!files.length) continue;
        if (files.length > FEW || known.includes(undefined)) reasons.push(html`${files.length} ${files.length > 1 ? `levels ${many}` : `level ${one}`}`);
        else reasons.push(html`${known.map((level, i) => html`${i > 0 && (i === known.length - 1 ? ' and ' : ', ')}<a href="#${level.slug}">${level.name}</a>`)} ${known.length > 1 ? many : one}`);
    }
    return reasons.map((reason, i) => html`${i > 0 && html`<br>`}${reason}`);
}

export function timeline(stops, levels) {
    const [start] = stops;
    if (stops.length < 2) return html`<p>${start.added ? 'Added at' : 'At'} #${start.to} ${start.added ? 'on' : 'since'} ${getDay(start.date)}. It has not moved.</p>`;
    return html`<p class="soft">Started at #${start.to}, now #${stops.at(-1).to}.</p>
        <table><thead><tr><th scope="col">Date</th><th scope="col">Position</th><th scope="col">What happened</th></tr></thead>
        <tbody>${stops.toReversed().map((stop) => html`<tr><td>${getDay(stop.date)}</td>
            <td><b>#${stop.to}</b>${stop.from && html`<br><span class="soft">was #${stop.from}</span>`}</td>
            <td>${explain(stop, levels)}</td></tr>`)}</tbody></table>`;
}
