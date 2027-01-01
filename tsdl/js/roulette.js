import { html } from './html.js';
import { load, save } from './store.js';

let error = '';
const fresh = () => ({ rated: true, made: true, plus: true, legacy: true, levels: [], progress: [], over: false });
const isLevel = (level) => Number.isInteger(level?.id) && Number.isInteger(level.rank) && typeof level.name === 'string' && /^level-[a-z0-9-]*$/.test(level.slug);
const isRising = (list) => list.every((percent, i) => Number.isInteger(percent) && percent > (list[i - 1] ?? 0) && percent <= 100);

function state() {
    const run = { ...fresh(), ...load('roulette') };
    const { levels, progress } = run;
    if (!Array.isArray(levels) || !levels.every(isLevel)) return fresh();
    if (!Array.isArray(progress) || progress.length > levels.length || !isRising(progress)) return fresh();
    return run;
}

function shuffle(items) {
    for (let i = items.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [items[i], items[j]] = [items[j], items[i]];
    }
    return items;
}

export function roulette({ levels }) {
    const run = state();
    if (!levels.length) {
        return html`<div class="wrap text"><h1>Roulette</h1>
            <p>The roulette picks random levels from our lists, so it needs at least one level on there first.</p></div>`;
    }
    const best = run.progress.at(-1) ?? 0;
    const level = run.levels[run.progress.length];
    const finished = run.levels.length > 0 && (run.over || best >= 100 || !level);
    return html`<div class="wrap spin">
        <section class="options">
            <h1>Roulette</h1>
            <p>Get 1% on the first level. Each level after that needs at least 1% more than your last run. Reach 100% to win.</p>
            <label><input id="userated" type="checkbox" ${run.rated && html`checked`}> Rated levels</label>
            <label><input id="usemade" type="checkbox" ${run.made && html`checked`}> Our levels</label>
            <label><input id="useplus" type="checkbox" ${run.plus && html`checked`}> Our levels +</label>
            <label><input id="uselegacy" type="checkbox" ${run.legacy && html`checked`}> Include legacy</label>
            <button class="${run.levels.length ? 'line' : 'main'}" type="button" data-roulette="start">${run.levels.length ? 'Start over' : 'Start roulette'}</button>
            <p role="status">${error}</p>
            <p class="soft">Your run saves on this device.</p>
        </section>
        <section aria-live="polite">
            ${run.levels.length > 0 && !finished && html`<div class="turn">
                <div><h2>${level.name}</h2><p>#${level.rank}, level ID ${level.id}
                    <button class="plain" type="button" data-copy="${level.id}">Copy</button></p></div>
                ${level.slug && html`<p><a href="#${level.slug}">See it on the list</a></p>`}
                <form id="turn"><label for="percent">Your percent
                    <input id="percent" type="number" inputmode="numeric" min="${best + 1}" max="100" placeholder="${best + 1} or more" required></label>
                    <button class="main" type="submit">Done</button>
                    <button class="line" type="button" data-roulette="quit">Give up</button></form>
            </div>`}
            ${finished && html`<div class="turn"><h2>${best >= 100 ? 'You won the roulette' : run.over ? 'Run over' : 'You ran out of levels'}</h2>
                <p>You got through ${run.progress.length} ${run.progress.length === 1 ? 'level' : 'levels'}. Best run: ${best}%.</p></div>`}
            ${run.progress.length > 0 && html`<table class="done"><thead><tr><th scope="col">Level</th><th scope="col" class="num">Percent</th></tr></thead><tbody>
                ${run.progress.map((percent, i) => html`<tr><td>${run.levels[i].name}</td><td class="num">${percent}%</td></tr>`)}</tbody></table>`}
        </section>
    </div>`;
}

export function act(action, { levels }) {
    const run = state();
    error = '';
    if (action === 'start') {
        const picks = Object.fromEntries(['rated', 'made', 'plus', 'legacy'].map((name) => [name, document.querySelector(`#use${name}`).checked]));
        const pool = levels
            .filter((level) => picks[level.list] && (picks.legacy || !level.legacy))
            .map(({ rank, id, name, slug }) => ({ rank, id, name, slug }));
        if (!pool.length) {
            error = 'There are no levels in that part of the list yet.';
            return;
        }
        save('roulette', { ...fresh(), ...picks, levels: shuffle(pool).slice(0, 100) });
        return;
    }
    if (action === 'quit') run.over = true;
    if (action === 'done') {
        const percent = Number(document.querySelector('#percent').value);
        if (!isRising([...run.progress, percent])) return;
        run.progress.push(percent);
    }
    save('roulette', run);
}
