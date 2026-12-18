# الملفات ومسارات ميوز

FILES - MUSE LIBRARY PATHS

```
The Library root on Muse is /home/hatch/workspace. Every path below is absolute and case-sensitive: hero.png and Hero.png are two different files there, and a path that differs in one character is a different file.
THE MATCH. It arrives as match.mp4, or for 14, 14-L and 16 as session.mp4 and then session2.mp4 in order. Its exact path is written on the handoff sheet, on the MATCH FILE line, from the ls -l Muse prints after the download. The build reads that path from the sheet and never invents one.
THE SOURCE IS NOT COMPRESSED ON THE WAY IN. The original recording goes to Muse as it was recorded. Every pass costs quality before the reel is encoded again at export, so there is no intake re-encode to save space or time. A re-encode is allowed only for a file too large to move at all, and then it is CRF 18 to 20 and nothing outside that band: never lower than 18, never higher than 20. An intake re-encode is named in the ledger and in the report.
IMAGES, at /home/hatch/workspace/user/media_library/image/:
  logo.png
  logo-white.png
  hero.png
  cover-template-1080x1920.png
FILES, at /home/hatch/workspace/user/files/:
  used-plays.txt - the one canonical play register, described in NO REUSED PLAY below.
PER-MATCH LEDGERS are not kept here. Each match's cut-ledger.csv is written into that match's archive folder, /home/hatch/workspace/savage-gaming/match-<n>/.
FONTS. Inter 400/700/900 are installed in Muse's font folder. Resolve the file with fc-match; never type a font path from memory:
  FONT=$(fc-match -f '%{file}' 'Inter:style=Bold')
WORKING FOLDER, one per match: /home/hatch/workspace/savage-gaming/match-<n>/, with out/ inside it. /tmp is a 512 MB tmpfs on Muse and is never used for media. Every ffmpeg run sets TMPDIR to /home/hatch/workspace/savage-gaming/tmp.
hero.png is used for one thing only: identifying my hero inside the match. No cover carries a hero layer.
There is no backdrop.png: no format in production reads one, and a frozen banded format reads one only if it is revived.
NO COPY MAPPING AND NO RENAMING. The assets already sit in the Library at the paths above, so nothing is copied out of a Matrials folder and no file is renamed. The old Windows copy step, and the Hero.png to hero.png rename that went with it, are gone: renaming is now a defect, because a renamed file is not the one the Library holds.
Missing required file: report it and stop. Missing optional file: omit that element, use the fallback, report it once. Never invent, download, redraw or recolour an asset.

FORMAT 18 INPUTS. It has no match. Its screens and patch-note captures are his own, held in the Library like everything else, and their exact paths go on the handoff sheet: the same rule as the match path, nothing renamed. Generated hero art comes from his Google Flow account and is saved as art-<hero>.png beside them. A build whose screens cannot be found stops and reports which ones are missing.
```
