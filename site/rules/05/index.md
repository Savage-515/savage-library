# سجل اللعب المشترك — نسخة واحدة

THE SHARED PLAY REGISTER - ONE CANONICAL FILE

```
Each reel is its own project, so the one cross-project register is used-plays.txt. There is exactly one authoritative copy and it lives on Muse:
  /home/hatch/workspace/user/files/used-plays.txt
That copy is read before a play is chosen and appended to after the build. It is never inside a match folder and never inside a project: assets/used-plays.txt does not exist and is never read or written.
THE WINDOWS COPY is the register mirror on his PC, at the path the handoff sheet records, and it is read-only. Windows never appends to it, never edits it and never decides anything by it; its only job is to let the register be read on the laptop. When the two disagree, the Muse copy is right.
SYNC RULE, both directions stated:
- Windows to Muse: a line that exists in the Windows copy and not in the Muse copy is pasted into the Muse copy once, in the same format, and then the Windows copy is overwritten from the Muse copy. A line already in the Muse copy is not pasted again.
- Muse to Windows: after every append on Muse, the Windows copy is replaced by a copy of the Muse file. Nothing is merged by hand, and no line is ever appended on Windows.
- A build that cannot reach the Muse copy does not fall back to the Windows copy. It prints the exact line to append, and the register step is reported as not done.
ENTRY FORMAT - match IDs and relative filenames only:
  match-<n> | <in>-<out> | format <f> | <reel file>
  example: match-7 | 412.5-437.0 | format 1 | match-7/out/savage-kills-7a.mp4
<in>-<out> is the play window in source seconds, one decimal. <reel file> is relative to /home/hatch/workspace/savage-gaming/, never absolute, never a drive letter, never a backslash. An older line with no filename still counts as a used window.
LINE ENDINGS. The canonical file is UTF-8 with LF. A Windows editor writes CRLF, so CRLF is normalised to LF before the register is read and again before it is appended:
  sed -i 's/\r$//' /home/hatch/workspace/user/files/used-plays.txt
If a line still carries a CR after that, the append stops and reports.
READ, THEN APPEND - the four steps, in order:
  REG=/home/hatch/workspace/user/files/used-plays.txt
  sed -i 's/\r$//' "$REG"
  grep -n "^match-7 |" "$REG"
  printf '%s\n' 'match-7 | 412.5-437.0 | format 1 | match-7/out/savage-kills-7a.mp4' >> "$REG"
Read it before choosing a play, list every window it holds for the same match, and let neither the play nor its hook seconds overlap any of them; after the build append one line to that same file. If the environment cannot read or write the register, say so, print the exact line to append for me to paste, and never claim a window was registered when it was not. The per-match cut-ledger.csv stays.
```
