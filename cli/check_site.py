"""Check internal links, fragments and assets in the rendered Pages artifact."""

from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit


class Page(HTMLParser):
    def __init__(self, html: str):
        super().__init__()
        self.ids = set()
        self.links = set()
        self.feed(html)
        self.close()

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if attrs.get('id'):
            self.ids.add(attrs['id'])
        key = 'href' if tag in ('a', 'link') else 'src'
        if attrs.get(key):
            self.links.add(attrs[key])


def check_site(root: Path) -> list[str]:
    files = {
        '/' + p.relative_to(root).as_posix() for p in root.rglob('*') if p.is_file()
    }
    pages = {}
    for name in files:
        if name.endswith('.html'):
            page = Page((root / name[1:]).read_text(encoding='utf8'))
            pages[name] = (page.ids, page.links)
    errors = []
    if '/index.html' not in pages:
        errors.append('Missing index.html')
    for name, (_, links) in pages.items():
        base = name.removesuffix('index.html') if name.endswith('/index.html') else name
        for link in links:
            url = urlsplit(urljoin(base, link))
            if url.scheme or url.netloc:
                continue
            path = unquote(url.path)
            target = path + 'index.html' if path.endswith('/') else path
            if target not in files:
                target += '.html'
            if target not in files or (
                url.fragment
                and target in pages
                and unquote(url.fragment) not in pages[target][0]
            ):
                errors.append(f'{name} -> {link}')
    return sorted(errors)


if __name__ == '__main__':
    errors = check_site(Path('docs/.vitepress/dist'))
    if errors:
        raise SystemExit('\n'.join(errors))
    print('Internal links, fragments and assets OK')
