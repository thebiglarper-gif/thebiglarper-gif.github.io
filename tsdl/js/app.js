import { trace } from './history.js';
import { draw, html } from './html.js';
import { info, lost } from './info.js';
import { getView, list, lists } from './levels.js';
import { boards, leaderboard } from './players.js';
import { arrange } from './points.js';
import { act, roulette } from './roulette.js';
import { load, save } from './store.js';

async function fetchAll() {
    const reply = await fetch('data/_site.json', { cache: 'no-cache' });
    if (!reply.ok) throw new Error('data');
    const { config, orders, files, players, history } = await reply.json();
    const stops = Object.values(history).flatMap((log) => [...trace(log).stops]);
    return { ...arrange(config, orders, files, players), history: new Map(stops) };
}

const root = document.documentElement;
const content = document.querySelector('#content');
const viewer = document.querySelector('#viewer');
const theme = document.querySelector('#theme');
const places = new Map();
const phone = matchMedia('(max-width: 48rem)');
let data;

const scrolled = [...Object.keys(lists), ...Object.keys(boards)];
const pages = [...scrolled, 'roulette', ...Object.keys(info)];
const titles = {
    made: 'Our levels',
    plus: 'Our levels +',
    leaderboard: 'Leaderboard',
    'leaderboard-rated': 'Rated leaderboard',
    'leaderboard-made': 'Our levels leaderboard',
    'leaderboard-plus': 'Our levels + leaderboard',
};
const getRoute = () => location.hash.slice(1).toLowerCase() || 'list';
const findBoard = (route) => Object.keys(boards).find((view) => view === route || data.boards[boards[view].name].some((player) => player.slug === route));
const isKnown = (route) => pages.includes(route) || findBoard(route) !== undefined || data.levels.some((level) => level.slug === route);
const isDark = () => root.dataset.theme !== 'light';

function paint() {
    theme.textContent = isDark() ? 'Light mode' : 'Dark mode';
}

function keepInView(side, place) {
    const { offsetTop, offsetHeight } = side.querySelector('[aria-current]');
    const isSeen = offsetTop >= place && offsetTop + offsetHeight <= place + side.clientHeight;
    side.scrollTop = isSeen ? place : offsetTop - side.clientHeight / 2;
}

function render() {
    if (!data) return;
    const route = getRoute();
    const level = data.levels.find((item) => item.slug === route);
    const board = findBoard(route);
    const player = board && data.boards[boards[board].name].find((item) => item.slug === route);
    const known = isKnown(route);
    const page = known && Object.hasOwn(info, route);
    const tab = !known ? 'lost' : board ? 'leaderboard' : page || route === 'roulette' ? route : 'list';
    const view = tab === 'list' ? (level ? getView(level) : route) : board ?? tab;
    const place = (content.dataset.view === view && content.querySelector('[data-keep]')?.scrollTop) || 0;
    if (!known) draw(content, lost());
    else if (page) draw(content, info[route](data));
    else if (tab === 'leaderboard') draw(content, leaderboard(data, view, player));
    else if (tab === 'roulette') draw(content, roulette(data));
    else draw(content, list(data, view, level));
    content.dataset.view = view;
    const side = content.querySelector('[data-keep]');
    if (side) keepInView(side, place);
    document.querySelectorAll('[data-tab]').forEach((item) => {
        if (item.dataset.tab === tab) item.setAttribute('aria-current', 'page');
        else item.removeAttribute('aria-current');
    });
    const title = titles[route] ?? content.querySelector('h1')?.textContent;
    document.title = route === 'list' ? data.config.name : `${title} | ${data.config.short}`;
}

document.addEventListener('click', async (event) => {
    const button = event.target.closest('button');
    if (event.target.closest('#skip')) {
        event.preventDefault();
        content.focus();
    }
    if (!button) return;
    if (button === theme) {
        root.dataset.theme = isDark() ? 'light' : 'dark';
        save('theme', root.dataset.theme);
        paint();
    }
    if (button.dataset.photo) {
        const { photo, caption } = button.dataset;
        draw(viewer.querySelector('div'), html`<img src="${photo}" alt="Screenshot: ${caption}"><p>${caption}</p>`);
        viewer.showModal();
    }
    if (button.id === 'close') viewer.close();
    if (button.dataset.copy) {
        try {
            await navigator.clipboard.writeText(button.dataset.copy);
            button.textContent = 'Copied';
        } catch {
            button.textContent = 'Copy failed';
        }
    }
    if (button.dataset.roulette) {
        act(button.dataset.roulette, data);
        render();
        content.querySelector('#percent')?.focus();
    }
});

viewer.addEventListener('click', (event) => {
    if (event.target === viewer) viewer.close();
});

document.addEventListener('submit', (event) => {
    event.preventDefault();
    if (event.target.id !== 'turn') return;
    act('done', data);
    render();
    content.querySelector('#percent')?.focus();
});

addEventListener('hashchange', () => {
    viewer.close();
    render();
    scrollTo(0, (phone.matches && places.get(getRoute())) || 0);
    content.focus({ preventScroll: true });
});

addEventListener('scroll', () => {
    if (scrolled.includes(getRoute())) places.set(getRoute(), scrollY);
});
history.scrollRestoration = 'manual';

const saved = load('theme');
if (['light', 'dark'].includes(saved)) root.dataset.theme = saved;
new MutationObserver(paint).observe(root, { attributeFilter: ['data-theme'] });
paint();

try {
    data = await fetchAll();
    render();
} catch {
    draw(content, html`<div class="wrap text"><h1>The list could not load</h1>
        <p>Refresh the page. If it keeps happening, tell a list mod in the TSDL Discord.</p></div>`);
}
