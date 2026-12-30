"""Generate navigation from the Git index without staging the outputs."""

import subprocess
from pathlib import Path
from tempfile import TemporaryDirectory

from .update_toc import generate_toc


def main() -> None:
    # pre-commit's file filter omits deletions. Ask Git about both sides of renames.
    changed = subprocess.check_output(
        [
            'git',
            'diff',
            '--cached',
            '--no-renames',
            '--name-only',
            '-z',
            '--',
            'docs/*.md',
            'docs/structure.json',
            'cli/*.py',
        ]
    )
    if not changed:
        return

    files = subprocess.check_output(['git', 'ls-files', '-z', '--', 'docs/*.md'])
    with TemporaryDirectory() as temp:
        docs = Path(temp) / 'docs'
        docs.mkdir()
        subprocess.run(
            [
                'git',
                'checkout-index',
                '--stdin',
                '-z',
                f'--prefix={Path(temp).as_posix()}/',
            ],
            input=files,
            check=True,
        )
        if any(p.is_symlink() for p in docs.rglob('*.md')):
            raise ValueError('Cannot generate the staged TOC from a Markdown symlink')
        generate_toc(docs, docs / 'toc.md', docs / 'structure.json')
        for name in ('toc.md', 'structure.json'):
            target = Path('docs') / name
            data = (docs / name).read_bytes()
            if not target.exists() or target.read_bytes() != data:
                target.write_bytes(data)


if __name__ == '__main__':
    main()
