"""Блог: превращает Markdown-записи в страницы сайта.

Как пользоваться (из любой папки):
  python3 md2post.py            превратить все новые записи из posts-src/
  python3 md2post.py --new      создать черновик записи с шаблоном (дата сегодня)

Сайт определяется по расположению скрипта: этот файл должен лежать в папке tools/
внутри папки сайта (рядом с blog.html и posts/). Черновики лежат в posts-src/.

Формат записи (вверху файла):
---
title: Заголовок
date: 2026-12-10
description: Одно предложение.
slug: short-name-latin
---
Текст в Markdown.

Скрипт не коммитит и не публикует. Уже созданные записи он не трогает."""
import datetime, html, re, sys, pathlib
import markdown

SITE = pathlib.Path(__file__).resolve().parent.parent
SRC = SITE / "posts-src"
POSTS = SITE / "posts"

def parse(text, name):
    m = re.match(r"^---\n(.*?)\n---\n(.*)$", text, re.S)
    if not m:
        sys.exit(f"{name}: нет блока front matter (---) вверху файла.")
    meta = {}
    for line in m.group(1).splitlines():
        if ":" in line:
            k, v = line.split(":", 1)
            meta[k.strip()] = v.strip()
    for need in ("title", "date", "description", "slug"):
        if need not in meta:
            sys.exit(f"{name}: в front matter нет поля {need}")
    return meta, m.group(2)

def build(src):
    meta, body = parse(src.read_text(encoding="utf-8"), src.name)
    if meta["title"] == "Заголовок записи" or meta["slug"] == "draft-slug":
        print(f"пропущено, черновик не заполнен: {src.name}")
        return
    name = f"{meta['date']}-{meta['slug']}.html"
    out = POSTS / name
    if out.exists():
        print(f"пропущено, уже есть: {out.name} (поменяйте slug, если это новая запись)")
        return
    body_html = markdown.markdown(body, extensions=["extra", "smarty"])
    tpl = (POSTS / "_template.html").read_text(encoding="utf-8")
    page = (tpl.replace("SHORT SUMMARY OF THE POST, one sentence.", html.escape(meta["description"]))
               .replace("POST TITLE", html.escape(meta["title"]))
               .replace("DATE · READING TIME", html.escape(meta["date"]))
               .replace("<p>First paragraph of the post.</p>", body_html))
    hero = meta.get("hero", "blog")
    if not (POSTS / "hero" / f"{hero}.svg").exists():
        sys.exit(f"{name}: нет картинки posts/hero/{hero}.svg (поле hero: protocells, quantum, sound или blog)")
    page = page.replace("hero/blog.svg", f"hero/{hero}.svg")
    out.write_text(page, encoding="utf-8")
    blog_path = SITE / "blog.html"
    blog = blog_path.read_text(encoding="utf-8")
    if "<!-- POSTS:START -->" not in blog:
        sys.exit("В blog.html нет маркеров <!-- POSTS:START --> / <!-- POSTS:END -->.")
    line = (f'<li><span class="date">{meta["date"]}</span>'
            f'<a href="posts/{name}">{html.escape(meta["title"])}</a></li>')
    m = re.search(r"<!-- POSTS:START -->\n(.*?)<!-- POSTS:END -->", blog, re.S)
    keep = [l for l in m.group(1).splitlines()
            if l.strip() and f'href="posts/{name}"' not in l
            and "No posts yet" not in l and "Post title" not in l
            and re.search(r'class="date">[\d-]+', l)]
    items = sorted(keep + [line], key=lambda l: re.search(r'class="date">([\d-]+)', l).group(1), reverse=True)
    blog = blog[:m.start(1)] + "".join(l + "\n" for l in items) + blog[m.end(1):]
    blog_path.write_text(blog, encoding="utf-8")
    print(f"создано: posts/{name}")

def new_draft():
    SRC.mkdir(exist_ok=True)
    today = datetime.date.today().isoformat()
    path = SRC / f"{today}-draft.md"
    if path.exists():
        sys.exit(f"Черновик уже есть: {path.name}. Переименуйте его или отредактируйте.")
    path.write_text(f"""---
title: Заголовок записи
date: {today}
description: Одно предложение о записи.
slug: draft-slug
---
Текст записи. Абзацы разделяются пустой строкой.
""", encoding="utf-8")
    print(f"черновик: posts-src/{path.name}. Отредактируйте, поменяйте slug, затем запустите без аргументов.")

def build_all():
    SRC.mkdir(exist_ok=True)
    drafts = sorted(SRC.glob("*.md"))
    if not drafts:
        print("В posts-src/ нет черновиков.")
        return
    for d in drafts:
        build(d)

if __name__ == "__main__":
    if len(sys.argv) == 1:
        build_all()
    elif sys.argv[1] == "--new":
        new_draft()
    else:
        print(__doc__)
