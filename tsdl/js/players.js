import { html } from './html.js';
import { small } from './photos.js';
import { row } from './rows.js';

export const boards = {
    'leaderboard-rated': { title: 'Rated', name: 'rated' },
    'leaderboard-made': { title: 'Our levels', name: 'made' },
    'leaderboard-plus': { title: 'Our levels +', name: 'plus' },
    leaderboard: { title: 'Combined', name: 'all' },
};

const getBeaten = (player) => player.runs.filter((run) => run.percent >= 100).length;

function profile(player, view) {
    return html`<section class="detail">
        <a class="back" href="#${view}">Back to the leaderboard</a>
        <div class="title"><span>#${player.place}</span><h1>${player.name}</h1></div>
        <dl class="facts player">
            <div><dt>Points</dt><dd>${player.points}</dd></div>
            <div><dt>Hardest level</dt><dd>${player.hardest ? html`<a href="#${player.hardest.slug}">${player.hardest.name}</a>` : 'None yet'}</dd></div>
            <div><dt>Levels beaten</dt><dd>${getBeaten(player)}</dd></div>
        </dl>
        ${player.runs.length
            ? html`<table><thead><tr><th scope="col">Rank</th><th scope="col">Level</th><th scope="col">Result</th>
                <th scope="col" class="num">Points</th></tr></thead><tbody>${player.runs.map(
                (run) => html`<tr><td>#${run.level.rank}</td>
                    <td><a href="#${run.level.slug}">${run.level.name}</a>${view === 'leaderboard' && run.level.list === 'made' && html`<br><span class="soft">Our levels</span>`}</td>
                    <td>${small(run.level, { file: run.image, user: player.name, percent: run.percent, verified: run.kind === 'Verified' }, run.kind)}</td>
                    <td class="num">${run.level.legacy ? 'Legacy' : run.points}</td></tr>`,
            )}</tbody></table>`
            : html`<p>No records yet.</p>`}
    </section>`;
}

export function leaderboard(data, view, picked) {
    const players = data.boards[boards[view].name];
    const tabs = html`<div class="head"><nav aria-label="Leaderboards">${Object.entries(boards).map(
        ([name, { title }]) => html`<a href="#${name}" ${name === view && html`aria-current="page"`}>${title}</a>`,
    )}</nav><a href="#rules">How points work</a></div>`;
    if (!players.length) {
        return html`<div class="wrap">${tabs}<h1>No players yet</h1>
            <p>You show up here with your first accepted record.</p></div>`;
    }
    const current = picked ?? players[0];
    return html`<div class="wrap ${picked ? 'open' : 'browse'}">${tabs}
        <div class="board"><div class="side" data-keep><ol class="rows">${players.map((player) => row({
            slug: player.slug,
            place: player.place,
            name: player.name,
            line: `${getBeaten(player)} beaten`,
            points: player.points.toFixed(1),
        }, player === current))}</ol></div>
        ${profile(current, view)}
    </div></div>`;
}
