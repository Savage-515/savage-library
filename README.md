# Savage Gaming prompt library

The primary home of the Savage Gaming prompt library, served at
https://savage-515.github.io/savage-library/

- `site/index.html` is the library as one page, read top to bottom.
- `site/library.md` is the whole library text in one plain-markdown file, for an AI or an agent to fetch. Complete, not a summary.
- `site/md/` holds the same text cut into pieces under ~42,000 characters, for fetchers that stop at about 50,000.
- `site/llms.txt` is the index written for models. `site/VERSION.json` carries the version, date, sha256 of the text and the commit.
- The page footer names the version, the date, the sha256 and the commit the page was built from. The commit is stamped at deploy time by `.github/workflows/pages.yml`, which replaces `{{COMMIT}}` with the first 12 characters of the deploying commit.
- Every release is a commit and a tag (`v6.4`, ...), so a version number always points at exactly one text.

The old copies (deed.page and the rentry redirect) are frozen and only point here.
