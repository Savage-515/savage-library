# Savage Gaming prompt library

The Savage Gaming prompt library for HyperFrames, published as a static site.

- `site/` is the published folder. Nothing on it needs a build at the host.
- Every release is a commit and a tag (`v6.3`, `v6.4`, ...), so a version number always points at exactly one text.
- Each page prints its version, date and the sha256 of the library text in the footer, so a page proves which text it is.
- `site/llms.txt` is the index written for models. `site/library.txt` is the whole text in one file.
- Source of truth for the text is the library document; `build.py` in the private workspace turns it into these pages.

Regenerate: `python3 build.py <source.html> site`
