export function load(key) {
    try {
        return JSON.parse(localStorage.getItem(`tsdl-${key}`));
    } catch {
        return null;
    }
}

export function save(key, value) {
    try {
        localStorage.setItem(`tsdl-${key}`, JSON.stringify(value));
    } catch {
        return;
    }
}
