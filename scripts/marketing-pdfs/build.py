#!/usr/bin/env python3
"""Build the reading PDFs in docs/marketing/ from their Markdown files.

Run from the repository root after editing the Markdown:

    uv run --no-project --with markdown-it-py --with beautifulsoup4 --with pypdf \
        python3 scripts/marketing-pdfs/build.py [strategy] [research] [notes]

Markdown -> HTML (markdown-it) -> tidied with BeautifulSoup -> printed by headless Chrome.
Two passes: the first finds each heading's page from the PDF bookmarks, the second writes
those page numbers into the contents page. Needs Google Chrome (set CHROME to override the path).
Intermediate HTML goes to a temporary folder, never into the repo.
"""
import copy
import html
import pathlib
import re
import subprocess
import sys

from bs4 import BeautifulSoup
from markdown_it import MarkdownIt
from pypdf import PdfReader, PdfWriter

import os
import tempfile

HERE = pathlib.Path(__file__).resolve().parent
REPO = HERE.parents[1]
MK = REPO / "docs/marketing"
import atexit
import shutil

WORK = pathlib.Path(tempfile.mkdtemp(prefix="marketing-pdfs-"))
atexit.register(shutil.rmtree, WORK, ignore_errors=True)
CHROME = os.environ.get("CHROME", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome")
ICON = REPO / "docs/brand/app-icon-1080.png"
AUTHOR = "Nikoloz"

md = MarkdownIt("commonmark", {"breaks": True, "html": True}).enable("table").enable("strikethrough")

TAG_RE = re.compile(r"\[(DATA|OLD|EXPERT OPINION|EXPERT|JUDGEMENT|PLATFORM|USER QUOTE|VENDOR(?: MARKETING)?(?:[ ,/][^\]\n]{0,40})?)\](?!\()")


def tagify(text: str) -> str:
    def rep(m):
        label = m.group(1)
        key = re.split(r"[ ,/]", label)[0].lower()
        return f'<span class="tag tag-{key}">{html.escape(label)}</span>'
    out, in_code = [], False
    # leave fenced code blocks alone
    for line in text.split("\n"):
        if line.strip().startswith("```"):
            in_code = not in_code
        out.append(line if in_code else TAG_RE.sub(rep, line))
    return "\n".join(out)


def split_h1(text: str):
    lines = text.split("\n")
    i = next(i for i, l in enumerate(lines) if l.startswith("# "))
    return lines[i][2:].strip(), "\n".join(lines[i + 1:])


def split_meta(body: str):
    """Text before the first '---' or '## ' becomes the 'about' block."""
    lines = body.split("\n")
    for i, l in enumerate(lines):
        if l.strip() == "---" or l.startswith("## "):
            return "\n".join(lines[:i]).strip(), "\n".join(lines[i:])
    return "", body


# ---------------------------------------------------------------- tables

def cells(tr):
    return tr.find_all(["th", "td"], recursive=False)


def transpose(soup, table):
    head = cells(table.find("thead").find("tr"))
    rows = [cells(tr) for tr in table.find("tbody").find_all("tr", recursive=False)]
    new = soup.new_tag("table", attrs={"class": "transposed"})
    thead = soup.new_tag("thead")
    tr = soup.new_tag("tr")
    first = copy.copy(head[0]); first.name = "th"; tr.append(first)
    for r in rows:
        c = copy.copy(r[0]); c.name = "th"; tr.append(c)
    thead.append(tr); new.append(thead)
    tbody = soup.new_tag("tbody")
    for k in range(1, len(head)):
        tr = soup.new_tag("tr")
        h = copy.copy(head[k]); h.name = "th"; h["scope"] = "row"; tr.append(h)
        for r in rows:
            c = copy.copy(r[k]) if k < len(r) else soup.new_tag("td")
            c.name = "td"; tr.append(c)
        tbody.append(tr)
    new.append(tbody)
    table.replace_with(new)


def as_cards(soup, table):
    head = [h.get_text(" ", strip=True) for h in cells(table.find("thead").find("tr"))]
    title_extra = next((i for i, h in enumerate(head) if h.lower() in ("deliverable",)), None)
    wrap = soup.new_tag("div", attrs={"class": "cards"})
    for tr in table.find("tbody").find_all("tr", recursive=False):
        cs = cells(tr)
        card = soup.new_tag("div", attrs={"class": "card"})
        title = soup.new_tag("div", attrs={"class": "card-title"})
        for child in list(copy.copy(cs[0]).children):
            title.append(child)
        if title_extra is not None and title_extra < len(cs):
            sep = soup.new_tag("span", attrs={"class": "card-sep"}); sep.string = " · "
            title.append(sep)
            for child in list(copy.copy(cs[title_extra]).children):
                title.append(child)
        card.append(title)
        chips = soup.new_tag("div", attrs={"class": "chips"})
        dl = soup.new_tag("dl", attrs={"class": "card-grid"})
        for i, c in enumerate(cs):
            if i == 0 or i == title_extra or i >= len(head):
                continue
            txt = c.get_text(" ", strip=True)
            if not txt:
                continue
            if len(txt) <= 22 and not c.find("a"):
                chip = soup.new_tag("span", attrs={"class": "chip"})
                lab = soup.new_tag("span", attrs={"class": "chip-label"}); lab.string = head[i]
                chip.append(lab); chip.append(" " + txt)
                chips.append(chip)
            else:
                dt = soup.new_tag("dt"); dt.string = head[i]
                dd = soup.new_tag("dd")
                for child in list(copy.copy(c).children):
                    dd.append(child)
                dl.append(dt); dl.append(dd)
        if chips.contents:
            card.append(chips)
        card.append(dl)
        wrap.append(card)
    table.replace_with(wrap)


def fix_tables(soup):
    for table in soup.find_all("table"):
        thead, tbody = table.find("thead"), table.find("tbody")
        if not thead or not tbody:
            continue
        head = cells(thead.find("tr"))
        rows = tbody.find_all("tr", recursive=False)
        ncol = len(head)
        if ncol >= 8 and len(rows) <= 5:
            transpose(soup, table)
        elif ncol >= 8 and head[0].get_text(strip=True) == "Tool" and len(rows) <= 14:
            div = soup.new_tag("div", attrs={"class": "landscape"})
            table.wrap(div)
            table["class"] = table.get("class", []) + ["wide"]
        elif ncol >= 8:
            as_cards(soup, table)
        else:
            table["class"] = table.get("class", []) + [f"cols-{ncol}"]


# ---------------------------------------------------------------- document

CSS = (HERE / "style.css").read_text()


def build_html(doc, page_numbers=None):
    """doc: dict(kind, title, eyebrow, subtitle, meta_line, footer, parts=[(h1 or None, markdown)], about, toc_levels)"""
    body_html = []
    for part_title, text in doc["parts"]:
        if part_title:
            body_html.append(f"<h1>{html.escape(part_title)}</h1>")
        body_html.append(md.render(tagify(text)))
    about_html = md.render(tagify(doc["about"])) if doc["about"] else ""
    soup = BeautifulSoup(
        (f'<div class="about">{about_html}</div>' if about_html else "") + "".join(body_html), "html.parser")

    # relative links have no meaning inside a PDF: keep the text, drop the link
    for a in soup.find_all("a"):
        href = a.get("href", "")
        if not re.match(r"^(https?:|mailto:|#)", href):
            a.name = "span"; a.attrs = {"class": "file"}
        else:
            a["href"] = href
    for hr in soup.find_all("hr"):
        hr.decompose()
    fix_tables(soup)

    heads = []
    n = 0
    for h in soup.find_all(["h1", "h2", "h3", "h4", "h5", "h6"]):
        n += 1
        h["id"] = f"h-{n}"
        heads.append((int(h.name[1]), h["id"], h.get_text(" ", strip=True)))

    toc_rows = []
    for level, hid, text in heads:
        if level not in doc["toc_levels"]:
            continue
        rank = doc["toc_levels"].index(level)
        page = (page_numbers or {}).get(hid, "00")
        toc_rows.append(
            f'<a class="toc-row toc-l{rank}" href="#{hid}"><span class="toc-text">{html.escape(text)}</span>'
            f'<span class="toc-dots"></span><span class="toc-page">{page}</span></a>')

    title_page = f"""
<section class="cover">
  <div class="cover-top">
    <img class="cover-icon" src="{ICON.as_uri()}" alt="">
    <div class="cover-brand">Dialogue Forge</div>
  </div>
  <div class="cover-main">
    <div class="cover-eyebrow">{html.escape(doc['eyebrow'])}</div>
    <div class="cover-title">{html.escape(doc['title'])}</div>
    <div class="cover-subtitle">{html.escape(doc['subtitle'])}</div>
  </div>
  <div class="cover-bottom">
    <div class="cover-meta">{doc['meta_line']}</div>
    <div class="cover-url">dialogueforge.org</div>
  </div>
</section>"""
    toc = f'<section class="toc"><div class="toc-head">Contents</div>{"".join(toc_rows)}</section>'
    page_css = CSS.replace("__FOOTER__", doc["footer"].replace('"', '\\"'))
    return f"""<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>{html.escape(doc['pdf_title'])}</title>
<style>{page_css}</style></head>
<body class="doc-{doc['kind']}">{title_page}{toc}<main>{str(soup)}</main></body></html>""", heads


def chrome_pdf(html_path, pdf_path):
    subprocess.run([
        CHROME, "--headless=new", "--disable-gpu", "--no-first-run", "--no-default-browser-check",
        f"--user-data-dir={WORK / 'chrome-profile'}",
        "--no-pdf-header-footer", "--generate-pdf-document-outline", "--export-tagged-pdf",
        "--allow-file-access-from-files", "--virtual-time-budget=4000",
        f"--print-to-pdf={pdf_path}", html_path.as_uri(),
    ], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=180)


def outline_pages(pdf_path):
    r = PdfReader(str(pdf_path))
    flat = []

    def walk(items):
        for it in items:
            if isinstance(it, list):
                walk(it)
            else:
                flat.append((it.title.strip(), r.get_destination_page_number(it) + 1))
    walk(r.outline)
    return flat, len(r.pages)


def norm(s):
    return re.sub(r"\s+", " ", s).strip()


def map_pages(heads, flat):
    if len(flat) == len(heads):  # Chrome makes one bookmark per heading, in order
        return {hid: flat[i][1] for i, (_, hid, _) in enumerate(heads)}
    pages, j = {}, 0
    for level, hid, text in heads:
        t = re.sub(r"\s+", "", text)
        k = j
        while k < len(flat) and re.sub(r"\s+", "", flat[k][0]) != t:
            k += 1
        if k < len(flat):
            pages[hid] = flat[k][1]; j = k + 1
    return pages


def fix_outline_titles(writer, heads):
    """Chrome drops the space where a heading wraps; put the real heading text back."""
    from pypdf.generic import NameObject, TextStringObject
    root = writer._root_object.get("/Outlines")
    if root is None:
        return
    items = []

    def walk(node):
        node = node.get_object()
        while node is not None:
            items.append(node)
            if "/First" in node:
                walk(node["/First"])
            node = node["/Next"].get_object() if "/Next" in node else None
    walk(root.get_object()["/First"])
    if len(items) != len(heads):
        print("  outline titles left as Chrome wrote them:", len(items), "vs", len(heads))
        return
    for node, (_, _, text) in zip(items, heads):
        node[NameObject("/Title")] = TextStringObject(re.sub(r"\s+", " ", text).strip())


def build(doc, out_pdf):
    stem = out_pdf.stem
    html_path = WORK / f"{stem}.html"
    pdf1 = WORK / f"{stem}.pass.pdf"
    pages = None
    for attempt in range(3):
        text, heads = build_html(doc, pages)
        html_path.write_text(text)
        chrome_pdf(html_path, pdf1)
        flat, npages = outline_pages(pdf1)
        new = map_pages(heads, flat)
        missing = [h for h in heads if h[1] not in new]
        if pages is not None and new == pages:
            break
        pages = new
    w = PdfWriter(clone_from=str(pdf1))
    fix_outline_titles(w, heads)
    w.add_metadata({"/Title": doc["pdf_title"], "/Author": AUTHOR, "/Subject": doc["subtitle"],
                    "/Creator": "Dialogue Forge docs (Markdown → Chrome)"})
    w.page_mode = "/UseOutlines"
    with open(out_pdf, "wb") as fh:
        w.write(fh)
    print(f"{out_pdf.name}: {npages} pages, {len(heads)} headings, {len(missing)} without a page, passes {attempt + 1}")


# ---------------------------------------------------------------- the three documents

def strategy():
    title, body = split_h1((MK / "marketing-strategy.md").read_text())
    body = "\n".join(l for l in body.split("\n") if not l.startswith("**PDF:**"))
    about, rest = split_meta(body)
    return dict(kind="strategy", pdf_title="Dialogue Forge: Marketing strategy (Dec 2026)",
                eyebrow="Marketing strategy · December 2026", title="Marketing strategy",
                subtitle="How Dialogue Forge gets to 10 activated people a week, with 10 hours a week and no ad budget",
                meta_line=f"{AUTHOR} · updated 24 Dec 2026 · replaces the 6 Dec 2026 version",
                footer="Dialogue Forge · Marketing strategy · Dec 2026",
                about=about, parts=[(None, rest)], toc_levels=[2, 3])


def research():
    title, body = split_h1((MK / "marketing-research-2026-12.md").read_text())
    about, rest = split_meta(body)
    return dict(kind="research", pdf_title="Dialogue Forge: Marketing research (Dec 2026)",
                eyebrow="Marketing research · December 2026", title=title,
                subtitle="Our own presence, the competitors, the market and audience, and what works now by channel",
                meta_line=f"Prepared 24 Dec 2026 for {AUTHOR} · aggregate analytics only, no personal data",
                footer="Dialogue Forge · Marketing research · Dec 2026",
                about=about, parts=[(None, rest)], toc_levels=[2, 3])


def notes():
    order = ["own_presence", "competitors_engine_plugins", "competitors_yarn_arcweave_articy",
             "competitors_twine_ink_renpy", "competitors_newer_and_ai_tools", "market_and_audience",
             "channels_content_and_social", "channels_communities_launches_discovery"]
    parts = []
    for name in order:
        t, b = split_h1((MK / "research-notes-2026-12" / f"{name}.md").read_text())
        parts.append((t, b))
    about = ("These are the eight working files behind the December 2026 marketing research, "
             "collected on 24 Dec 2026 and kept as written. Each claim carries its source and a label: "
             "[DATA], [EXPERT OPINION] or [VENDOR]. [OLD] marks a source more than 24 months old.\n\n"
             "The analytics in the first file are aggregate counts from PostHog, Search Console, "
             "YouTube Studio and GitHub. They contain no personal data.")
    return dict(kind="notes", pdf_title="Dialogue Forge: Research notes (Dec 2026)",
                eyebrow="Marketing research · December 2026", title="Research notes",
                subtitle="The eight working files behind the research, with every source and evidence label",
                meta_line="Collected 24 Dec 2026 · aggregate analytics only, no personal data",
                footer="Dialogue Forge · Research notes · Dec 2026",
                about=about, parts=parts, toc_levels=[1, 2])


if __name__ == "__main__":
    which = sys.argv[1:] or ["strategy", "research", "notes"]
    targets = {"strategy": (strategy, MK / "marketing-strategy.pdf"),
               "research": (research, MK / "marketing-research-2026-12.pdf"),
               "notes": (notes, MK / "research-notes-2026-12.pdf")}
    for w in which:
        fn, out = targets[w]
        build(fn(), out)
