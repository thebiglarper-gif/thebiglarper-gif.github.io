const signs = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

class Safe {
    constructor(text) {
        this.text = text;
    }
}

function show(value) {
    if (value instanceof Safe) return value.text;
    if (Array.isArray(value)) return value.map(show).join('');
    if (value === null || value === undefined || value === false) return '';
    return String(value).replace(/[&<>"']/g, (sign) => signs[sign]);
}

export function html(parts, ...values) {
    return new Safe(parts.reduce((all, part, i) => all + show(values[i - 1]) + part));
}

export function draw(target, content) {
    target.innerHTML = show(content);
}

export function link(url) {
    return /^https:\/\//i.test(url ?? '') ? url : '#list';
}
