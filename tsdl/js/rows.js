import { html } from './html.js';

export const tier = ({ difficulty }) => `${String(difficulty).charAt(0).toUpperCase()}${String(difficulty).slice(1)}`;

export function row({ slug, place, name, line, points }, isCurrent) {
    return html`<li><a href="#${slug}" ${isCurrent && html`aria-current="true"`}>
        <b>#${place}</b><strong>${name}</strong><em>${points}</em><span>${line}</span></a></li>`;
}
