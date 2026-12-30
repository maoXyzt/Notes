from pathlib import Path

from cli.check_site import check_site
from cli.drafts import draft_paths
from cli.update_toc import build_from_root, build_recent_notes, make_toc_content


def test_draft_not_in_navigation(tmp_path: Path):
    folder = tmp_path / '编程开发-Programming'
    folder.mkdir()
    (folder / '公开.md').write_text('# Public', encoding='utf8')
    (folder / '草稿.md').write_text(
        '---\nNoteStatus: "draft"\nmodified: "2026-12-30T12:00:00+0800"\n---\n# Hidden',
        encoding='utf8',
    )
    assert draft_paths(tmp_path) == ['编程开发-Programming/草稿.md']
    assert not build_recent_notes(tmp_path)
    tree = build_from_root(tmp_path)
    tree.prefix_title_index(index=4)
    lines = make_toc_content(tree)
    assert any(line.endswith('{#programming}') for line in lines)
    assert 'Hidden' not in str(lines)
    assert 'Public' in str(lines)


def test_rendered_links(tmp_path: Path):
    (tmp_path / 'index.html').write_text(
        '<a href="/toc#%E4%B8%AD">ok</a><a href="/toc#missing">bad</a>'
        '<a href="/lost">bad</a><img src="missing.png"><a href="https://example.org/">external</a>',
        encoding='utf8',
    )
    (tmp_path / 'toc.html').write_text('<h2 id="中">标题</h2>', encoding='utf8')
    assert check_site(tmp_path) == [
        '/index.html -> /lost',
        '/index.html -> /toc#missing',
        '/index.html -> missing.png',
    ]
