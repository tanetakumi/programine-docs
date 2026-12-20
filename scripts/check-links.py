"""Check local navigation and images in the built static site."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit

root = Path("dist")
missing = set()


class Links(HTMLParser):
    def handle_starttag(self, tag, attrs):
        key = {"a": "href", "img": "src"}.get(tag)
        link = dict(attrs).get(key)
        if not link:
            return
        parsed = urlsplit(urljoin(self.base, link))
        if parsed.scheme or parsed.netloc:
            return
        target = root / unquote(parsed.path).lstrip("/")
        if target.is_dir():
            target /= "index.html"
        if not target.is_file():
            missing.add(f"{self.base} -> {link}")


pages = list(root.rglob("*.html"))
if not pages:
    raise SystemExit("Run pnpm build first.")
for page in pages:
    parser = Links()
    parser.base = "/" + page.relative_to(root).as_posix()
    parser.feed(page.read_text())
if missing:
    raise SystemExit("\n".join(sorted(missing)))
print(f"Checked internal links and images in {len(pages)} HTML files.")
