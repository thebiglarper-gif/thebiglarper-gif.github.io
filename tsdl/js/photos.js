import { html } from './html.js';

const safe = /^[\w .()-]+\.(png|jpe?g|webp)$/i;

export function getPhoto(file) {
    return safe.test(file ?? '') ? `images/${encodeURIComponent(file)}` : null;
}

export function getMain(level) {
    const record = level.records.find((entry) => entry.percent >= 100 && getPhoto(entry.image)) ?? level.records.find((entry) => getPhoto(entry.image));
    if (getPhoto(level.image)) return { file: level.image, user: level.verifier, percent: 100, verified: true };
    return record && { file: record.image, user: record.user, percent: record.percent };
}

const word = ({ percent, verified }) => (verified ? 'verified' : percent >= 100 ? 'beaten' : `${percent}%`);

export function big(level) {
    const main = getMain(level);
    if (!main) return html`<div class="photo none">No picture for this one yet</div>`;
    const caption = `${level.name}, ${word(main)} by ${main.user}`;
    return html`<figure><button class="photo" type="button" data-photo="${getPhoto(main.file)}" data-caption="${caption}" aria-label="Open full picture: ${caption}">
        <img src="${getPhoto(main.file)}" alt="Screenshot: ${caption}"></button>
        <figcaption class="soft">${word(main).replace(/^./, (letter) => letter.toUpperCase())} by ${main.user}</figcaption></figure>`;
}

export function path(level, file, user) {
    const url = getPhoto(file);
    if (!url) return '';
    const caption = `${level.name}, the path ${user} took`;
    return html`<button class="plain look" type="button" data-photo="${url}" data-caption="${caption}" aria-label="Open picture: ${caption}">See the run</button>`;
}

export function small(level, entry, text) {
    const url = getPhoto(entry.file);
    if (!url) return text ?? 'No picture';
    const caption = `${level.name}, ${word(entry)} by ${entry.user}`;
    const inside = text ?? html`<img src="${url}" alt="" loading="lazy">`;
    return html`<button class="${text ? 'plain look' : 'thumb'}" type="button" data-photo="${url}" data-caption="${caption}"
        aria-label="Open picture: ${caption}">${inside}</button>`;
}
