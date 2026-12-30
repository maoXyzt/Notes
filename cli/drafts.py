"""List unpublished pages for VitePress and its wikilink index."""

import json
from pathlib import Path

import frontmatter

from .utils.constants import is_draft


def draft_paths(root: Path) -> list[str]:
    drafts = []
    for file in root.rglob('*.md'):
        rel = file.relative_to(root)
        if any(part.startswith('.') for part in rel.parts):
            continue
        if is_draft(frontmatter.load(file).metadata):
            if rel.parts[0] == 'public':
                raise ValueError(f'Files in public are copied verbatim: {rel}')
            drafts.append(rel.as_posix())
    return sorted(drafts)


if __name__ == '__main__':
    print(json.dumps(draft_paths(Path('docs'))))
