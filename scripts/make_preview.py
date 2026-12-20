# Copies the static build into a preview folder the artifact host can serve:
# no "_" names (reserved there), and every path relative, since the site is not served from the host's root.
import os, shutil, sys
src, dst = sys.argv[1], sys.argv[2]
if os.path.isdir(dst):
    shutil.rmtree(dst)
os.makedirs(dst)
for root, dirs, files in os.walk(src):
    rel = os.path.relpath(root, src)
    if rel.startswith("_not-found") or rel.startswith("404"):
        continue
    for f in files:
        if f.startswith("__next") or f == "404.html" or f.endswith(".txt"):
            continue
        p = os.path.join(root, f)
        r = os.path.normpath(os.path.join(rel, f))
        if r.startswith("_next/"):
            r = "nx/" + r[len("_next/"):]
        out = os.path.join(dst, r)
        os.makedirs(os.path.dirname(out), exist_ok=True)
        if f.endswith(".html"):
            depth = r.count("/")
            pre = "../" * depth
            s = open(p, encoding="utf-8").read()
            s = s.replace("/_next/", pre + "nx/")
            for a, b in [('href="/za-roditeli/"', f'href="{pre}za-roditeli/index.html"'),
                         ('href="/#', f'href="{pre}index.html#'),
                         ('href="/"', f'href="{pre}index.html"'),
                         ('"/manifest.webmanifest', f'"{pre}manifest.webmanifest'),
                         ('"/icon.svg', f'"{pre}icon.svg')]:
                s = s.replace(a, b)
            s = s.replace("<head>", f'<head><script>self.TURBOPACK_CHUNK_BASE_PATH="{pre}nx/"</script>', 1)
            open(out, "w", encoding="utf-8").write(s)
        elif f.endswith(".css"):
            s = open(p, encoding="utf-8").read().replace("/_next/static/media/", "../media/")
            open(out, "w", encoding="utf-8").write(s)
        elif f.endswith(".js"):
            s = open(p, encoding="utf-8").read().replace('"/_next/"', '"nx/"').replace("/_next/", "nx/")
            open(out, "w", encoding="utf-8").write(s)
        else:
            shutil.copy(p, out)
print("ok")
