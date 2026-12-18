# شيت التسليم — واحد لكل ماتش

THE HANDOFF SHEET - ONE PER MATCH, FILLED BEFORE THE BUILD

```
=====================================================================
Copy this block, fill every line, and send it with the match. A blank line in a section marked REQUIRED stops the build. The builder reads these facts and invents none of them. The same sheet is Part D of this version, so it can be kept as its own file.

  MATCH ID: match-____                       REQUIRED. The next unused number in /home/hatch/workspace/savage-gaming/. It names the folder, the ledger header and the register line. For 18 there is no match: use details-<n> in the same folder.
  MATCH FILE (Muse path): ____________________ REQUIRED. Exactly as Muse's ls -l printed it after the download, and it is the original recording, not a re-encode. If an intake re-encode was unavoidable, say so on this line and give its CRF.
  MATCH DURATION (ffprobe): ____ s             REQUIRED. From the probe in step A, not from a timer.
  SOURCE: ____x____ at ____ fps, audio: ____   REQUIRED. From the same probe.
  HERO (replaces <HERO>): ____________________  REQUIRED. Spelled as the game spells it.
  FORMAT: 1 | 2 | 4 | 18                       REQUIRED. One only.
  INPUT TYPE: match | highlights                REQUIRED. Declared once here, before the build; the format reads it and never works it out for itself.
  KILL WINDOWS (source seconds, one decimal)   REQUIRED for 1 and for a kill-based 2: every banner-credited kill with its banner time and the in/out of each clip, listed in match order from a match, and from highlights the same list without the ordering clause, because the order there is the source edit's and not something the builder reads off a match clock.
    1. banner ____  in ____  out ____
    2. banner ____  in ____  out ____
    3. banner ____  in ____  out ____
    4. banner ____  in ____  out ____
    5. banner ____  in ____  out ____
  KILLS COUNTED: ____                          REQUIRED for 1. Banner-credited only. Fewer than three stops the build before cutting.
  FORMAT 18 - SCREENS AND ART:                 REQUIRED for 18. The Muse path of every screen capture, the patch-note capture if one is quoted, and art-<hero>.png.
  FORMAT 18 - DETAIL CLAIMS:                   REQUIRED for 18. The 3 to 5 details, one line each, each provable on one of those screens.
  STRONGEST KILL: window ____-____             REQUIRED for 1. The reel ends on it.
  FIRST VISIBLE RESULT: ____ s                 REQUIRED. Measured inside the chosen window, not estimated.
  CROP WINDOW (scaled frame, then source px): x=____  -> source x=____  REQUIRED. One window for the whole reel.
  PLAY WINDOW (the reel's own span): ____-____  REQUIRED. This is what goes in the register.
  USED-PLAYS.TXT FOR THIS MATCH ID:            REQUIRED. Paste the grep output, or write NONE.
    ______________________________________________
  EXISTING CUT-LEDGERS FOR THIS MATCH:         REQUIRED. Paths and their windows, or write NONE.
    ______________________________________________
  REGISTER LAPTOP COPY (Windows path):         REQUIRED. The path of the read-only register mirror on his PC, exactly as it is spelled there. It is the copy the register is read from on the laptop; nothing is ever written to it.
  PACKAGING:                                   REQUIRED. Five lines, written before the cut.
    TITLE: ______________________________________
    HOOK (two to four words): ____________________
    DESCRIPTION: ________________________________
    HASHTAGS: #____ #MLBB #MobileLegends #SavageGaming
    QUESTION: ___________________________________
  INPUT PATHS (defaults, change only if the Library differs):
    logo.png        /home/hatch/workspace/user/media_library/image/logo.png
    logo-white.png  /home/hatch/workspace/user/media_library/image/logo-white.png
    hero.png        /home/hatch/workspace/user/media_library/image/hero.png
    cover template  /home/hatch/workspace/user/media_library/image/cover-template-1080x1920.png
    register        /home/hatch/workspace/user/files/used-plays.txt
```
