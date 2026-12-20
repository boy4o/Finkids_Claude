// Префиксът на адреса, когато сайтът не е в корена на домейна (напр. GitHub Pages: /Finkids_Claude).
// Задава се при компилация с BASE_PATH; локално е празен.
export const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const withBase = (path: string) => `${BASE}${path}`;
