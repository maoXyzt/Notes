"""Exercise the local pre-commit hook in a disposable repository."""

import os
import subprocess
import sys
from pathlib import Path

import pytest
import yaml

from cli.staged_toc import main
from cli.update_toc import generate_toc

ROOT = Path(__file__).resolve().parents[1]
HEADER = '---\nmodified: "2026-12-30T12:00:00+0800"\n---\n'


def git(*args: str) -> bytes:
    return subprocess.check_output(['git', *args])


@pytest.fixture
def docs(tmp_path: Path, monkeypatch: pytest.MonkeyPatch) -> Path:
    for key in os.environ.copy():
        if key.startswith('GIT_'):
            monkeypatch.delenv(key)
    monkeypatch.chdir(tmp_path)
    monkeypatch.setenv('PRE_COMMIT_HOME', str(tmp_path / '.hooks'))
    monkeypatch.setenv('PYTHONPATH', str(ROOT))
    git('init', '-q')
    folder = tmp_path / 'docs'
    folder.mkdir()
    (folder / '旧 笔记.md').write_text(HEADER + '# Old\n\nOld excerpt', encoding='utf8')
    generate_toc(folder, folder / 'toc.md', folder / 'structure.json')
    # Run only the local hook, using the test interpreter without downloading tools.
    config = yaml.safe_load(
        (ROOT / '.pre-commit-config.yaml').read_text(encoding='utf8')
    )
    local = next(r for r in config['repos'] if r['repo'] == 'local')
    hook = next(h for h in local['hooks'] if h['id'] == 'update-toc')
    hook['entry'] = hook['entry'].removeprefix('uv run --frozen ')
    monkeypatch.setenv(
        'PATH', str(Path(sys.executable).parent) + os.pathsep + os.environ['PATH']
    )
    Path('.pre-commit-config.yaml').write_text(
        yaml.safe_dump({'repos': [local]}), encoding='utf8'
    )
    git('add', 'docs', '.pre-commit-config.yaml')
    git(
        '-c',
        'user.name=Test',
        '-c',
        'user.email=test@example.org',
        '-c',
        'core.hooksPath=.no-hooks',
        'commit',
        '-qm',
        'fixture',
    )
    return folder


def test_index_excludes_untracked_and_unstaged_content(docs: Path):
    note = docs / '公开.md'
    note.write_text(HEADER + '# Staged title\n\nStaged excerpt', encoding='utf8')
    git('add', 'docs/公开.md')
    note.write_text(HEADER + '# Private title\n\nPrivate excerpt', encoding='utf8')
    (docs / 'Private.md').write_text(
        HEADER + '# Private note\n\nPrivate text', encoding='utf8'
    )
    before = git('ls-files', '--stage')
    main()
    toc = (docs / 'toc.md').read_text(encoding='utf8')
    sidebar = (docs / 'structure.json').read_text(encoding='utf8')
    assert 'Staged title' in toc and 'Staged title' in sidebar
    assert 'Staged excerpt' in toc
    assert 'Private' not in toc + sidebar
    assert 'Private title' in note.read_text(encoding='utf8')
    assert git('ls-files', '--stage') == before


def test_deletion_only_runs_hook_and_retry_passes(docs: Path):
    git('rm', '-q', 'docs/旧 笔记.md')
    cmd = [sys.executable, '-m', 'pre_commit', 'run', 'update-toc']
    result = subprocess.run(cmd, capture_output=True, text=True)
    assert result.returncode == 1, result.stdout + result.stderr
    assert 'files were modified by this hook' in result.stdout
    assert 'Old' not in (docs / 'toc.md').read_text(encoding='utf8')
    assert (docs / 'structure.json').read_text(encoding='utf8') == '[]'
    git('add', 'docs/toc.md', 'docs/structure.json')
    subprocess.run(cmd, check=True)


def test_unrelated_commit_leaves_navigation_alone(docs: Path):
    Path('README.md').write_text('change', encoding='utf8')
    git('add', 'README.md')
    (docs / 'toc.md').write_text('local edit', encoding='utf8')
    main()
    assert (docs / 'toc.md').read_text(encoding='utf8') == 'local edit'


def test_staging_only_generated_files_removes_untracked_note(docs: Path):
    section = docs / 'Linux'
    section.mkdir()
    (section / 'Private.md').write_text(
        HEADER + '# Private title\n\nPrivate excerpt', encoding='utf8'
    )
    toc, sidebar = docs / 'toc.md', docs / 'structure.json'
    expected = (toc.read_bytes(), sidebar.read_bytes())
    generate_toc(docs, toc, sidebar)
    assert 'Private excerpt' in toc.read_text(encoding='utf8')
    assert 'Private title' in sidebar.read_text(encoding='utf8')
    git('add', 'docs/toc.md', 'docs/structure.json')
    main()
    assert (toc.read_bytes(), sidebar.read_bytes()) == expected
