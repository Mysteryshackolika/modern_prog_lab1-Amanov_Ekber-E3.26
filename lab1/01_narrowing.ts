// 01 NARROWING
interface User { id: number; name: string; email: string | null; }

const users = new Map<number, User>([
    [1, { id: 1, name: "Aysel", email: "aysel@example.com" }],
    [2, { id: 2, name: "Murad", email: null }],
]);

function userName(id: number): string {
    const u = users.get(id);
    if (u === undefined) {
        return "unknown";
    }
    return u.name;
}

function emailDomain(id: number): string {
    const u = users.get(id);
    if (u === undefined || u.email === null) {
        return "no email";
    }
    return u.email.split("@")[1];
}

function formatId(id: number | string): string {
    if (typeof id === "number") {
        let s = id.toString();
        while (s.length < 4) {
            s = "0" + s;
        }
        return "#" + s;
    }
    return "#" + id.toUpperCase();
}

function label(qty: number | null): string {
    if (qty !== null) { return "qty=" + qty; }
    return "unknown";
}