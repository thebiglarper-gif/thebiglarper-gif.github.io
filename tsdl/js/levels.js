import { timeline } from './history.js';
import { html } from './html.js';
import { big, path, small } from './photos.js';
import { row, tier } from './rows.js';

export const lists = {
    list: {
        title: 'Rated levels',
        empty: 'No rated levels yet',
        about: 'Rated levels one of us beat, hardest first. Demons and non-demons both count. The first one in takes #1.',
    },
    made: {
        title: 'Our levels',
        empty: 'No unrated levels yet',
        about: 'Unrated levels made by someone on the list, hardest first. The first one in takes #1.',
    },
    plus: {
        title: 'Our levels +',
        empty: 'No levels here yet',
        about: 'Find any unrated level in the game, made by anyone, and beat it. The first one in takes #1.',
    },
};

export const getView = (level) => (level.list === 'rated' ? 'list' : level.list);

function record(entry, level) {
    return html`<tr><td>${entry.percent}%</td>
        <td><b>${entry.user}</b><br>
            <span class="soft">${entry.mobile ? 'Phone' : 'PC'}${entry.hz && `, ${entry.hz} Hz`}</span>
            ${entry.run && html`<br>${path(level, entry.run, entry.user)}`}</td>
        <td class="pic">${small(level, { ...entry, file: entry.image })}</td></tr>`;
}

function detail(level, { levels, history }) {
    const creators = level.creators?.length ? level.creators.join(', ') : level.author;
    const view = getView(level);
    return html`<section class="detail">
        <a class="back" href="#${view}">Back to ${lists[view].title.toLowerCase()}</a>
        <div class="title"><span>#${level.rank}</span><h1>${level.name}</h1><p>${tier(level)}${level.legacy && ', legacy'}</p></div>
        ${big(level)}
        <dl class="facts">
            <div><dt>Points for beating it</dt><dd>${level.legacy ? 'None, legacy' : level.points}</dd></div>
            <div><dt>Level ID</dt><dd>${level.id} <button class="plain" type="button" data-copy="${level.id}">Copy</button></dd></div>
            <div><dt>Verified by</dt><dd>${level.verifier}${level.run && html` ${path(level, level.run, level.verifier)}`}</dd></div>
            <div><dt>Made by</dt><dd>${creators}</dd></div>
        </dl>
        <div class="records"><h2>Records</h2>
        <p class="soft">${level.legacy ? 'Legacy levels no longer give points.' : `${level.percentToQualify}% or better counts.`}</p>
        ${level.records.length
            ? html`<table><thead><tr><th scope="col">Progress</th><th scope="col">Player</th><th scope="col" class="pic">Picture</th></tr></thead>
                <tbody>${level.records.map((entry) => record(entry, level))}</tbody></table>`
            : html`<p>Nobody else has a record on this one yet.</p>`}</div>
        <div class="records"><h2>Position history</h2>${timeline(history.get(level.file), levels)}</div>
    </section>`;
}

function side(levels, current) {
    return html`<ol class="rows">${levels.map((level) => row({
        slug: level.slug,
        place: level.rank,
        name: level.name,
        line: tier(level),
        points: level.legacy ? '' : level.points && level.points.toFixed(1),
    }, level === current))}</ol>`;
}

export function list(data, view, picked) {
    const { config, levels } = data;
    const shown = levels.filter((level) => getView(level) === view);
    const current = picked ?? shown[0];
    const legacy = shown.slice(config.mainSize);
    const tabs = html`<div class="head"><nav aria-label="Lists">${Object.entries(lists).map(
        ([name, { title }]) => html`<a href="#${name}" ${name === view && html`aria-current="page"`}>${title}</a>`,
    )}</nav><a href="#rules">How the list works</a></div>`;
    if (!shown.length) {
        return html`<div class="wrap">${tabs}<section class="empty"><div><h1>${lists[view].empty}</h1><p>${lists[view].about}</p></div>
            <img src="assets/logo.png" alt="Gold robot face with bright blue eyes, the Talking Sim Demonlist logo" width="640" height="640"></section></div>`;
    }
    return html`<div class="wrap ${picked ? 'open' : 'browse'}">${tabs}<div class="board">
        <div class="side" data-keep>${side(shown.slice(0, config.mainSize), current)}
        ${legacy.length > 0 && html`<h2>Legacy</h2>${side(legacy, current)}`}</div>
        ${detail(current, data)}
    </div></div>`;
}
