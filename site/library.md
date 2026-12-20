# Savage Gaming — Prompt Library v6.7.2

Version v6.7.2 · 2026-12-20 · the whole library in one plain-markdown file.
Every rule, every format, the handoff sheet and the publishing pack, in the order the page reads them.

## Start here and the diagnosis

### HOW TO USE
*طريقة الاستخدام*

Send this file to the builder, then one line: Build ONLY Format N. Send the match's handoff sheet with it, and nothing else.
The handoff sheet is the only place a match's own facts live: the match ID, the Muse path of the match file, the Windows path of the register's laptop copy, the hero, the kill windows and the counted kills, the crop window, the current register contents, the existing ledgers for that match, and the packaging lines. A build with no sheet, or with an empty kill section where the format needs kills, stops and reports. The builder reads those facts from the sheet and guesses none of them.
If something is not in the footage, leave it out and say so; nothing is claimed about the meta, a patch, a rank or a result unless a real screen shows it. All platform copy and on-screen text is English on all four platforms, including TikTok captions and hooks.
A reviewer reads the document, never a condensation of it. If a model or a channel cannot take the full text, say so and use another route; a summary that drops one qualifier produces a confident wrong answer, and a confident wrong answer is worse than no answer because it arrives wearing the authority of a review.
IT RUNS ON MUSE. Muse is the machine: Ubuntu 24.04, x86_64, home /home/hatch, workspace /home/hatch/workspace, 150 GB disk, 4 cores, 7.8 GB RAM, /tmp a 512 MB tmpfs, persistent home. The build is bash and ffmpeg on Muse, and the commands are written out in BUILD AND EXPORT. There is no HyperFrames, no Studio GUI, no Windows and no drive letter anywhere in this file. HyperFrames 0.10.46 installs on Muse but cannot render there: its home directory is group-writable, so it refuses to install or run Chrome, and without Chrome there is no render. ffmpeg is what works on Muse and it has already produced a real 1080x1920 H.264 file there. Where a step genuinely needs a browser or a GUI, this file says so and gives no command.

### DIAGNOSIS - WHAT THE CHANNEL'S OWN NUMBERS SAY
*التشخيص من أرقام القناة*

Read from his own analytics in December 2026. These replace estimates, and every rule below that touches the opening and the cut follows from them.
The hook holds. Viewers stay through the opening play, so the opening is not the problem and needs no new device.
The cliff is 4 to 10 seconds. The drop happens at the transition out of the opening play, where the video leaves the peak action for the rest of the sequence.
Length alone is not the lever. Every short between 39 and 59 seconds averages 12 to 18 seconds watched. A shorter cut of the same structure keeps the same structure and loses the same viewers at the same seam.
So the seam is the rule: the second beat is the next strongest moment of the same play, never the setup that led to it. Cut from the peak into the next peak. The setup is what the cliff eats.
Judge every build by average percentage viewed and engaged views. Public views count a play at frame 0 and say nothing about whether anyone watched.
Format 18 has no gameplay, so its seam is between details rather than inside a play; it is judged by the same two numbers, and its second beat is the next strongest detail, never a second explanation of the first.
When new analytics arrive, replace the numbers in this part, not the rules.

## Platforms and workflow

### PLATFORMS
*المنصات*

YouTube: https://www.youtube.com/@savage_515
TikTok: https://www.tiktok.com/@savagegaming.515
Instagram: https://www.instagram.com/savagegaming.515/
Facebook: https://www.facebook.com/savagegaming.515
On-screen handle, exactly: @Savagegaming.515
The YouTube link is current; it is swapped the day the handle changes.
Vertical shorts (1080x1920) go to Shorts, TikTok, Reels and Facebook Reels; the 16:9 videos (13, 14-L, 15, 16, 17) go to YouTube and Facebook. Post at 19:00 Cairo time as the starting slot, moved only on the account's own numbers. The days are the pattern already in the queue, Friday, Sunday, Monday and Wednesday, and a one-off date is added without changing it.
Language: English only on all four platforms: YouTube, TikTok, Instagram and Facebook. Each platform gets its own English caption, tailored to that platform.
Instagram and Facebook are measured through Muse, Meta's own agent, so their numbers arrive the same way YouTube's and TikTok's do. Nothing about the Instagram build changes: the English render is posted there as before.

### WORKFLOW
*طريقة الشغل*

1. Set the in-game music to 0 and Camera Height to High in Settings > Basic, then record the match as match.mp4, or a session as session.mp4 (14, 14-L, 16).
2. Get the match into Muse's Library as it was recorded, never re-encoded to make it fit. It cannot arrive as a chat upload: Muse refuses video above about 100 MB and non-image files above about 25 MB in chat. Send a direct download link instead (a public Google Drive link is the known route), Muse fetches it into its workspace, and its own ls -l output gives the path that goes on the handoff sheet. A file too large to move at all is the one exception, at CRF 18 to 20, and it is reported.
3. Fill the handoff sheet for that match from the footage, before anything is cut.
4. Send this file, the sheet and "Build ONLY Format N". The build reads the register, cuts with ffmpeg, measures the render, writes the ledger and appends the register line.
5. English render: the format's command as written, the hook drawn with drawtext on frame 0, <slug>-en.mp4.
6. Look at the render, confirm the original game audio is intact, upload the same file natively, and log it the same day. Do not add music at publish time.
Format 18 has no match: steps 1 to 4 become a capture session in the menus plus the generated hero art, and the sheet carries those paths the way it carries a match path.

## Shared rules

### PACKAGING - EVERY FORMAT, BEFORE THE EDIT
*التغليف قبل المونتاج*

Every video is packaged before it is cut. Packaging is part of the video, not decoration, and five things exist before the build starts.
1. TITLE, written before editing, as a claim or a reaction the footage proves, in plain words: "3 Kills and No Way Out | MLBB", "They Chased the Wrong Player | MLBB". It says what happens, it is provable from what the video shows, and any number in it is counted from the footage. The hero is named in the hashtags (#Benedetta) and on the second line of the description, not in the title. Hero-first - "Benedetta 1v3 Outplay | Mobile Legends" - stays allowed as a variant where search matters, and it is no longer the shape the rule demands. <HERO> in the lines below is the hero played in that match, and the handoff sheet names it. Never a generic line, never a claim the footage does not show.
2. HOOK, two to four words of on-screen text on frame 0 of the clip that opens the video: a number or a threat, a verb, and a result left open. "3 KILLS. NO EXIT." / "CHASED THE WRONG ONE" / "1V3. STILL ALIVE." A hook made of adjectives is not a hook. It says only what the clip shows, sits in the band y=1260 to 1400 as section F defines it, and never covers the hero, the kill banner or the objective. The hook is English throughout: every word in it is English, and no Arabic word is mixed into an English hook. The audience is Egypt and the Gulf, the game's own terms are English, and a mixed hook reads worse than it helps. No Arabic tag and no Arabic line is added anywhere, on any platform.
3. DESCRIPTION, one line: what happens, in plain English, nothing the footage does not show.
4. FIVE FIXED HASHTAGS, in this order: #MLBB #MobileLegends #<HERO> #SavageGaming, the game's own English tags leading because no Egyptian or Gulf tag has their reach, and one gameplay tag after them where the platform has room. The hero's name is a hashtag on every post, spelled as the game spells it, because the title no longer carries it. Anything beyond them still follows the platform caps below. Where a platform's cap is lower, drop from the end and never the hero: on TikTok the three are #MLBB #MobileLegends #<HERO>.
5. ONE QUESTION to pin as the first comment: binary, or a pick between two things the video actually shows. Never a question the video already answers, never "rate this 1 to 10", never an open "what do you think".
The hook and the question are different jobs: the hook stops the scroll, the question starts a comment. A video without a title and a hook is not finished: it is not cut, not exported and not published. If the title or the hook is missing, stop and report it before the build.

### COVER AND THUMBNAIL - ONE STYLE, AND ITS NUMBERS
*الغلاف*

Style 2, picked by Ahmed on 20 December 2026 at 14:55, and its numbers are written here so any build reproduces it exactly rather than approximating it.
Noto Sans Black at 221 px, cap height 158, line gap 30. A red slab, #C0392B, extends 40 px beyond the word on each side and 13 px above and below it. The lockup is rotated -4 degrees and the text is white. The S glyph sits at 64 px, with SAVAGE GAMING at 28 px and 7 px tracking, 22 px above the first line. The whole lockup sits at x=128 y=262, in the upper third of a 1080x1920 frame.
Why this one: the red bar gives one strong shape at feed size, the mark keeps the channel signature on every cover, and it leaves the gameplay and the hero clear.
Two styles lost and are not to be rebuilt: the full-width lower-third lockup, because it covers the ability icons, and the minimal centred version, because it is too quiet for TikTok and Reels.
The general rule he gave at 14:49: words on a cover or on the video are always styled, never a plain white line, and one accent colour from the brand.

### FILES - MUSE LIBRARY PATHS
*الملفات ومسارات ميوز*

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

### NO REUSED PLAY: ONE OR TWO REELS PER MATCH, DIFFERENT PLAYS
*مفيش لقطة متكررة*

Every match yields one or two reels, taken from its best plays; a third only when it genuinely stands on its own. Publishing a weak clip to reach a number is not allowed, and an honest one-reel match is a normal result. However many reels a match yields, they must use different play windows that never overlap: the source span a reel cuts around, a play plus its hook seconds, or a kill clip plus its hook seconds. A repeat a format names is the only allowed repeat inside that reel, and it never becomes another reel's window. Format 1 may open on a teaser, and only on these terms: its in point and its hold are the ones format 1's own section sets, the last kill then does not appear again in the run, so no source second plays twice, the ledger names the teaser kill and its source frame, and the reel is declared as a story loop rather than a frame match. Format 2 keeps the rule unchanged: no teaser and no repeat. Before cutting, read every cut-ledger.csv that exists for the other reels from this match and pick a play that touches neither; on the first reel of a match there are none, and that is normal. The match ID in a register line is the identifier written in the cut-ledger.csv header of the reel that appended it; if a ledger is missing, say so in the header and declare the window anyway.

### INPUT TYPE - MATCH OR HIGHLIGHTS, DECLARED ONCE
*نوع الدخل: ماتش ولا هايلايتس*

The handoff sheet declares the input type in one field, once, before the build: INPUT_TYPE: match or INPUT_TYPE: highlights. The format reads the declaration and never has to work out for itself which it was given. Both types are permanent options; neither replaces the other.

THE RULES THAT CHANGE WITH THE DECLARATION
1. THE TEASER. From a match, the teaser is the last kill. From highlights there is no meaningful order, so "the last kill" is an artefact of the edit: the teaser is the clip with the highest closing-kill score, by the same three values and in the same order as the closing-kill rule (damage dealt in the engagement, then kills credited, then duration).
2. MATCH ORDER. From a match, match order is a real constraint: the run is match order minus the teaser, and only the closing clip moves. From highlights there is no order to preserve, so the run is ordered by the closing-kill score, highest last, and the tie-break "later in match order" is replaced by "longer duration, then later in the source file".
3. THE KILL COUNT. From a match, a clip that fails the cut-order rule is replaced by the next unused kill from the same match. From highlights, the set is whatever was sent: there is no replacement to pull, so a clip that fails is cut and the build reports the shortfall against the format's clip count, three on format 1, rather than padding the reel to reach it.
4. THE IN POINT. From a match, the in point is found by looking, and it is the only human step in the build. From highlights, each clip already begins where the source edit chose, so the in-point step is not performed at all; the clip is verified rather than adjusted, and the checks that survive are that the banner is present inside the clip and that the clip length is inside the format window. The other two checks belong to the match case only.
5. THE GAP CHECK. From a match, the gap to the previous clip is bounded at 2.0s of source and can force the fixed-window fallback. From highlights there is no source gap to measure, because the source is already cut: the check is void and the ledger records it as not applicable rather than as passed.

HEAD AND TAIL CARDS - HIGHLIGHTS AND GAME EXPORTS
Applies to any source that carries the game's own card at its head or its tail. It says nothing about the match case.
1. A game export may open on a card the game rendered (an achievement or LEGENDARY card) and may end on a splash (the game's logo on black). Neither is play, and neither is part of the reel's window.
2. Where a head card is present, the gameplay window starts on the first frame after the card. Where a tail card is present, the window ends on the last frame of play before it. Where the source carries neither, the window starts at frame 0 and ends at the last frame, and nothing is cut; this is the default for a game export made without a template.
3. A card is found by measurement, not by looking, and stillness alone is not a card. Two conditions must both hold. The static window (at least 0.5 s in which consecutive frames differ below the noise threshold) has to be contiguous with the source's own edge, the very first frames or the very last. And it has to end on a detected scene change at the boundary where play begins, because a card ends on a hard cut and play does not. Footage of a character standing still is not a card: it is play, and it stays. The timecodes go in the ledger as removed intervals, reason "source head card" or "source tail card". No new human step is created by this line.
3a. If both conditions do not hold, nothing is cut. A card left in is a fault the next step catches by looking at frame 0; play cut out is a fault nobody catches. The rule errs toward keeping.
4. Frame 0 of the build is frame 0 of the gameplay window where the format has no teaser, and it is the teaser's banner frame where the format does have one. Where a teaser exists it wins, because the teaser rule exists so that the first frame carries a result rather than a fight, and a carded export does not change that: on a carded highlights export built to a format with a teaser the build opens on the banner frame cut from inside the window, and the window's own first frame is not frame 0. The cold open, the hook, the band and the loop dissolve are built inside that window exactly as they are on a match. A card left at frame 0 is a fault: it is the one frame where the channel's own numbers say viewers leave. On a format with no teaser there is nothing to carry the opening except the hook, so the first second is checked by looking before the encode rather than assumed.
5. The cut is a removal, not a trim of convenience. Duration arithmetic runs from the gameplay window, and the removed seconds are never counted as reel length.
6. Nothing else about the highlights case changes. The in-point step is not performed, the gap check is recorded as not applicable, and the clip is verified rather than adjusted.
Measured evidence, 17 December 2026, the file he exported with the template: 32.667 s total, a static LEGENDARY card from 0.0 to 3.0 s, play from 3.0 to 31.5 s, the game's logo splash from 31.5 to 32.667 s and 100 percent black by 31.8 s. One hard cut at 3.0 s and nothing else. Both conditions hold at both ends: the head window starts at frame 0 and ends on the hard cut at 3.0 s, and the tail window runs to the last frame. In the same file the game's LEGENDARY overlay is still on screen at 3.0 s and gone by 3.2 s, which is why the in point is the first clean frame at 3.3 s and not the cut at 3.0 s. Without this line, frame 0 of that build is a card and the loop's last frame is a logo.

WHAT DOES NOT CHANGE
The hook, the band, the grade, the loop dissolve, the out point, the frame-0 rule and the teaser's 1.0s hold all apply to both types. The closing-kill score is used in both cases: from a match it chooses the closing clip, from highlights it chooses both the teaser and the order.

### THE SHARED PLAY REGISTER - ONE CANONICAL FILE
*سجل اللعب المشترك — نسخة واحدة*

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

### THE UNBREAKABLE RULES
*القواعد اللي مش بتتكسر*

SOURCE
The recording is the only gameplay; every event shown is visible in it. Never invent kills, assists, deaths, objectives, actions, timecodes, durations, screen contents or measurements. No stock clips, no other channel's watermark.
A kill is mine only when the banner names my hero, and a teammate's play is never presented as mine. Original order at 1x unless the format names an exception. Never fabricate a frame, an interface or a kill banner.
The rule was written after the 3b build shipped with an ally banner in clip 1's tail. It did not prevent that; it records it. The rule stays, because the next build is what it is for.
Full-bleed only. The gameplay fills the vertical frame edge to edge, and the 16:9 frame edge to edge. Never letterbox 16:9 inside a vertical frame, never add a border, frame, panel or background plate around the picture. No brand element wraps the footage: the commands in BUILD AND EXPORT add no border, frame or plate.

### PRE-FLIGHT - THREE GATES, BEFORE THE WORK AND NOT AFTER IT
*قبل الشغل: تلات بوابات*

Every fault of 17 December 2026 was found after the thing had happened. These gates are read before their phase starts. A phase does not start until its gate is answered.

BEFORE A BUILD

1. READ THE WINDOW'S EDGES, ON THE SOURCE. This gate is answered on the source file, before the window is chosen, and its answer is written down: the kill counter and the clock at the intended first and last frame, and every gap found. Read both off those two frames, then scan the source for gaps: a HUD that blinks out, a doubled or ghosted frame, a clock that advances further than the frames account for. The two jumps in the 17 December source were findable this way in one minute, and were instead found on a built file after three rebuilds, which is the wrong end of the process. A window that fails this is declared and handled, never built over.

2. EVERY NUMBER HAS TO BE IN THE FRAME. Any number, claim or promise that appears in the picture, the hook, the title or the caption has to be readable in the frame it refers to. If the picture cannot back it, it does not go in. The "12-0. NO DEATH." bar sat on frame 0, where that frame's own counter reads 8/0/3, and the "12 Kills" title counted a total the window does not show, because the window credits four kills. Both had already been built.

3. PROBE THE INPUT BEFORE ANY PLANNING. Confirm the file's real width, height, frame rate and duration from ffprobe before a single segment, crop or duration figure is written. A plan built on an assumed resolution is rebuilt from the probe.

BEFORE A PANEL ROUND

4. CHECK THE SEATS FIRST, AND RUN WITH THE ONES ANSWERING. Confirm every seat is available and answering before the round is sent, not after the answers fail to arrive. A capped, rate-limited or signed-out seat is reported before the round starts, and the round runs on the seats that are answering, with the count stated in the result: four honest answers is a round, six with two silent seats is not. On 17 December two seats were capped and nobody knew until the answers did not come.

BEFORE A PUBLISH

5. READ THE LIVE POST BACK. After publishing, open the post and read the caption, the hashtags and the first comment from the live page. Never from the composer, never from the scheduler's preview.

6. YOUTUBE GOES THROUGH STUDIO. Metricool has failed silently on YouTube once and burned a slot doing it. A YouTube upload is made in Studio and confirmed there.

7. THE TIKTOK CAPTION IS ONE LINE. It is written as a single line with the hashtags after a space, because the Buffer path drops the break. The live post is read back under rule 5 to confirm the break survived.

8. ONE CAPTION PER REEL. Each reel's caption lives with that reel and its own hero. Two reels in one session are never given the same caption block, and the hero is checked against the reel before the caption is pasted. Two captions were crossed in one session on 17 December.

END

### BUILD - WHAT THE COMMANDS MAY DO
*البناء: المسموح للأوامر*

The build is ffmpeg, and only the filters the pack names are allowed: trim, atrim, setpts=PTS-STARTPTS, asetpts=PTS-STARTPTS, scale, crop, fps, concat, drawtext, overlay, format, zoompan, tpad, and, for the one grade below and for nothing else, unsharp, eq and the blend that performs the loop-closing dissolve; and, once per file at most, the blend that performs the single join transition. For vertical clips only, zoompan is allowed once per clip, with d=1 at the source frame rate and the output dimensions unchanged, solely for the bounded punch-in in FOUR TESTED VERTICAL EDITS; it adds or interpolates no frames. tpad is allowed only with stop_mode=clone on an isolated one-frame segment containing the decisive killing-blow frame, for that rule’s single 0.2–0.6s hold, then the segment is joined back at that same point. Never use tpad to pad the end of the file. Nothing else is added to a filter graph: no other zoom, no pan, no speed change, no other freeze frame, no colour grade, no blur, no sharpening, no noise filter, no equaliser. 1x is the only speed: a setpts divisor or an atempo is a defect, not a choice.
ONE TRANSITION, AT THE JOIN, AT MOST ONE PER FILE
A transition is allowed now, on these terms and no others: one short transition per file, at the join between two segments, and never inside a segment. It is the only place a blend may be used beyond the loop-closing dissolve. A file with no transition is still correct, and a second transition in the same file is a defect.
THE ONE GRADE - ONE CONSTANT AND ONE MEASURED TARGET
Every reel carries one grade and nothing else: luma-only unsharp 5:5:0.4:3:3:0, and a loop-closing dissolve that fades the last 0.3s into the frame-0 image so the cut back to the first frame is invisible. Saturation is not a constant in this list: it is measured against the target in THE GRADE - SATURATION AS A TARGET, NOT A SWITCH, directly below. Colour balance, bloom and vignette are excluded, and this is not a preference: the colour balance turned the map magenta and the portraits pink, and the bloom with the vignette raised average brightness by 13 percent while visibly lowering legibility, because lifting every pixel lifts the average over a haze that softens the text. Acceptance is HUD text edge contrast, luminance standard deviation and mean absolute Laplacian, measured on the scoreboard strip y=0-100 and the two top corner panels of 270x270 at 0.0s, 0.35s and 9.5s, and no region may drop more than 8 percent. For this grade, every region and both measures rose against the ungraded build: strip +1.3 percent and +12.5 percent at 0.0s, +1.5 and +14.1 at 0.35s, +1.2 and +9.2 at 9.5s; the corners +0.8 to +1.8 percent on deviation and +2.4 to +14.4 percent on the Laplacian. The old brightness average is not the test; it passed a frame that had gone visibly worse.
THE GRADE - SATURATION AS A TARGET, NOT A SWITCH
Amends THE ONE GRADE - ONE CONSTANT AND ONE MEASURED TARGET, for the saturation component only. The luma-only unsharp, the loop-closing dissolve and the exclusion of colour balance, bloom and vignette are unchanged.
1. The grade targets the approved look as measured on the built crop. The approved look is the 3c frame set: saturation 0.3883 at frame 0 and 0.3577 at 3.0 s, measured on 1080x1920 frames.
2. Where the ungraded built frame already sits at or above that saturation target, eq saturation stays at 1.00 and the ledger records that the boost was skipped because the source already carried it. Where it sits below the target, apply only enough to reach it, and the ledger records the multiplier used.
3. Every saturation number is measured on the built crop, never on the whole source frame and never on a different composition. A whole-frame number against a vertical crop is two different pictures and is not a comparison. This is the error that produced a wrong grade number on 17 December 2026, and it is the reason this line exists.
4. The 8 percent acceptance test is unchanged: HUD text edge contrast, luminance standard deviation and mean absolute Laplacian on the scoreboard strip and the two top corner panels, and no region may drop more than 8 percent against the ungraded build.
5. Luma is not part of this target. Luma is scene-dependent: the same approved build measured 92.20 at one frame and 111.66 at another, a swing larger than the difference between two builds. A luma gap between two builds is not evidence of a grade fault unless it holds across matched scenes.
Measured evidence, 17 December 2026, the game-export highlight (24.5 s cut, 7.0 in point, crop option 2): ungraded built crop saturation 0.3909, luma 108.96; built with eq 1.06 saturation 0.4108, luma 108.53; approved 3c frame 0 saturation 0.3883, luma 92.20; approved 3c at 3.0 s saturation 0.3577, luma 111.66. The grade adds its full 6 percent on a source already at the approved saturation, so the build lands 5.8 percent above 3c at frame 0 and 8.9 percent above at the peak. The luma difference does not survive the scene test: 3c's own two frames differ by 19.5 luma.

Every command is deterministic: no unseeded randomness, no Date.now(), no network fetch, no filter that reads the wall clock. Everything in the output is a function of the source file, the sheet and the command.
All words on screen are English, in Inter. No device a format does not name: no speed ramp, slow motion, freeze frame, zoom, sound effect or repeated second.


BRAND
The logo exactly as supplied, never redrawn, recoloured or distorted. Sample the brand red from interior logo pixels and report the HEX, with the command in BUILD AND EXPORT. Palette on everything built: black, the sampled red, white; no crimson, no #E50914.
The brand header is a bar across the top of the vertical frame, y=0 to 194, drawn by the build step from the brand assets in the image library, logo.png or logo-white.png on the dark bar, with SAVAGE GAMING and @Savagegaming.515, exactly as it is drawn now. It stays at the top: not moved below the kill banner, not made thinner, and not dropped when it would collide with something in the footage. Nothing else is drawn in the frame beyond that header: no other logo, name, handle or lockup. The caption's first line and the pinned comment carry the rest. Keep the bottom 25 percent and the right 12 percent of a vertical frame free of anything readable; the bottom-left lockup is 16:9 and 1280x720 only, never on a vertical frame or cover.

### FIRST FRAME AND THE END
*أول فريم والنهاية*

Frame 0 is real gameplay, the most legible frame of the best action, and it carries the kill or the peak action itself, never a lead-in: the hit, the banner, the reversal or the turn is already on screen at 0.0, not the walk-in or the wind-up before it. Never a title card, black frame, logo, fade, pan-in or zoom reveal. The hook is two to four words of on-screen text on frame 0 of every vertical reel, in the band y=1260 to 1400 as section F defines it, never over the hero, the banner or the objective; no other text is drawn unless a format names it, with one exception: the closing ask. One short line, the same words as the caption's ask, drawn over the last kill and gone by the final frame, with no card and no box. That is the only text this rule allows beyond the hook and a format's own text, and it loosens neither: the hook rule stands as written and the no-end-card rule stands as written. Frame 0 carries both the teaser and the hook: the hook is drawn over the teaser, not before it and not instead of it, and a build where either is missing from frame 0 is a defect. Where a format has no teaser, only the hook applies, and this rule does not make the missing teaser a defect.
The seam at 4 to 10 seconds obeys the diagnosis: the beat after the opening play is the next strongest moment of the same play, not the setup that led to it, and no second is spent re-explaining what was just seen.
No sting and no end card on any vertical format. A reel ends on its last real frame, and the loop is rule 4 of WHOLE-VIDEO STRUCTURE: the final cut returns to frame 0's composition and the ledger declares it. Nothing is padded, no hold, no card, no branded furniture at the end. The 16:9 formats keep their sting and their long end card, they are frozen, and they are used only if one is revived: the whole end-card file at 1x if 8s or less, else up to 8s, muted.

### WHOLE-VIDEO STRUCTURE - THE MIDDLE IS WHERE THEY LEAVE
*بنية الفيديو كله*

The best short on this channel ran 47 seconds and held 13 seconds on average. So most swipes happen in the first two seconds, and of the people who stayed, most still left inside the video. The hook decides whether they stop; the middle decides whether they stay; the end decides whether they comment or loop. Seven rules for every format in production; where a format line contradicts one, the format line wins only if it names the rule it breaks.
1. A CHANGE EVERY 3 TO 5 SECONDS. A cut, a new kill, a new angle of the same action, a new on-screen element: something visible changes inside every 3 to 5 seconds. The one exception is a single continuous play whose own action is the change, and even there the action has to keep moving. A shot that holds past 5 seconds with nothing changing is a fault, and the ledger names it.
2. NO FILLER SECOND. Every second carries a visible event or a visible change. A second that exists only to reach a length is cut, and no reel is lengthened to hit a band: length follows the footage.
3. THE PEAK SITS IN THE LAST THIRD. The strongest kill, the reversal or the best moment lands between 60 and 90 percent of the runtime. Nothing comes after it except the payoff beat and the loop frame. A reel whose best moment is in its first third is rebuilt or dropped, not published.
4. THE LAST FRAME CUTS ONTO THE FIRST. The final cut returns to frame 0's composition for 0.3 to 0.4s, declared in the ledger, so the loop is seamless and the replay starts inside the action. On a single-crop reel the composition is the same at every frame by construction, so the rule is met by the fixed crop and the ledger says so; it never authorises replaying a source second in 1 KILLS or 2 BEST MOMENT, which have no repeat. Where a reel opens on a cold open, the seam is declared as a story loop rather than a frame match: the run ends on the second-to-last kill and frame 0 is the frame on which the last kill's banner first appears, with the teaser holding its 1.0s from there. The ledger records both timecodes and states that they are not the same composition. The longest gap is measured over the run, not across the cold open.
5. THE LONGEST GAP IS A CHECKED NUMBER. The ledger records the longest interval between visible events and its position in the reel. Anything over 2.0s has to be a stated part of the play or it is cut.
6. NOTHING IS RE-EXPLAINED. No second intro, no restating what the viewer already saw, no recap card.
7. THE FIRST TWO SECONDS SHOW AN EFFECT, THE RESULT IS CONFIRMED AT 75 PERCENT. The first frame is the hardest moment of the clip, and the effect comes after it: the hit landing, the health bar dropping, the body going down. The first visible effect is on screen by 2.0 seconds, and that 2.0 second figure is a working rule, not a measured finding: his own 18 December reels point the other way, a 0.7 second bumper losing 66 percent of viewers against 56 percent for a 4.4 second one, and the rule is kept because two reels are not a test and the clip that lost more had a first frame nobody could read. It moves to 4.0 seconds only after three more shorts still lose more than 60 percent inside the first two seconds. That is the effect, not the result, and the result is not expected inside those two seconds. The result's confirmation sits at the 75 percent beat of the reel. The worked example, because this was read wrong once: a 5.5 second clip that is live fight at frame 0 and carries the kill banner at 4.0 seconds puts that banner at 73 percent, and that is the rule working, not a clip that failed it. A reel whose first two seconds show nothing happening is rebuilt.

AUDIO
The match's own game audio is the only continuous bed, and it is always safe. Mute the sting and the end card on the 16:9 formats; a vertical reel carries neither.
Keep the original game audio as recorded. Sound effects only, when a format names one and the effect is clearly licensed for commercial use; never add music anywhere, in the build or at publishing, on any platform.
The original game audio stays as the bed on every format with gameplay. A format with no game audio gets no music bed.
A sound effect only where the format names one, about 12 dB under the game audio. Either source is allowed: the effects bundled with the tool, or an outside file. The condition is the rights, not where the file came from: the effect has to be clear to use commercially, and one whose licence is not clear is not used. The effect is mixed into the match audio before the final encode, so the reel still carries exactly one audio stream. Absent, drop it and report. Record with the in-game music at zero; a recording that carries it is muted there or left out, and it is reported.
In the ffmpeg commands the match audio is carried by atrim and asetpts alone, and it is the only bed. An approved effect is mixed into that bed before the final encode: a second input only for the effect, its level 12 dB under the game audio, and the mix is what is encoded. The output is still exactly one audio stream, at the match's original pitch and speed. No music, no voiceover, no atempo, no loudnorm, no equaliser, and no second input that is not an approved effect. Format 18 has no game audio or music bed, so it stays silent.

### DELIVERABLES AND CHECKS
*التسليم والفحص*

Every project: the MP4, its cover as a real PNG at exact size where the platform needs one, and cut-ledger.csv with one row per selected and removed interval: category, in and out points, duration, reason. On a kill reel the row for a clip also carries its banner time and the kill or assist the clip carries, and an empty field there is a defect. The ledger's banner field records the type of every banner it finds: kill or objective. A kill banner credits a hero, and it is the only kind that counts toward the hook's number and toward every check that counts kills. An objective banner is the monster, the turtle, the lord or a tower: it is not a kill banner, it never counts toward the kill number, and it never satisfies a rule that requires a clip to contain a kill. A clip whose only banner is an objective banner is treated as having no banner at all. The reason this is written down: the 3c reel produced six banner-shaped events against a hook that says five kills, the sixth was the monster, so the count on screen was correct, and a counter that did not distinguish the two types would have raised a false alarm and would raise it again at every build where the hero takes an objective. On a vertical reel the ledger opens with four header lines: the match ID and its measured duration; this play window in-out; every window already used in this match; the overlap check result. On a source that carries a head or tail card, this play window and every duration in the arithmetic are the gameplay window, not the file: the card's seconds are removed intervals and are never counted as reel length. It also records: the crop window in source pixels; whether the reel is full-bleed or a letterbox with its stated reason and band height; my hero's height as a fraction of the frame on frame 0 and at the first kill; the time the first visible effect lands; the longest gap between visible events and where it sits; the peak position as a percentage; the cut back onto frame 0; and whether the hook was dropped, with the reason. It also records, per engagement, the damage the hero dealt and the number of kills credited, which is what the closing-kill score is computed from, and which colour it counted as dealt.
The long formats (13, 14-L, 15, 16, 17) add chapters.txt: first line 00:00, real events only, each chapter at least the format's minimum.
ORDER ON MUSE: probe, plan, build, measure, look, append.
1. PROBE the match: width, height, frame rate, duration, audio streams. Every number in the plan comes from this output.
2. PLAN the segments and write the ledger before the encode. A plan that has to be invented during the encode is not a plan.
3. BUILD with the format's command from BUILD AND EXPORT.
4. MEASURE the render with ffprobe and compare it to the plan: the duration arithmetic, 1080x1920, the source frame rate, the codecs, the CRF, the bitrates, the file size.
5. LOOK at the render. Extract the frame at 0.0, the frame at the first visible effect, the frame at 2.5s, the peak frame and the last frame, and look at all five. A build is not finished until those five frames have been looked at.
6. APPEND the register line, or print it if the register cannot be written.
EXPORT RULES: one MP4, H.264, 1080x1920, the source frame rate, the encoder CRF set explicitly at 18 for every vertical format and never left to an automatic quality mode, audio AAC 160 kbps at 48 kHz. Quality comes before file size: there is no size ceiling on the master, and a 60 second 1080x1920 reel at CRF 18 lands around 30 to 60 MB. The measured report after the export is unchanged. Never claim a check that did not run. Report measured: duration, resolution, frame rate, codecs, CRF, bitrates, file size, the sampled red, every omitted asset, and the arithmetic against the render.

PUBLISH COPY. A reel that will be published is built as two files in the same build run, never one now and one later: the CRF 18 master, which is the archive, and <slug>-publish.mp4, which is the file that ships. Both are encoded from the same source and the same filter graph. The publish copy is encoded once at a CRF that lands it under 25 MiB, the browser upload ceiling, which is the reason that number exists and the reason it is not negotiable. The publish copy is never re-encoded from the master: a second compression pass on an already-encoded file loses quality for nothing. The CRF 21 re-encode of the 1b master on 17 December is the mistake this rule exists to prevent, not the precedent it sets, and it is written down here because it worked, and a thing that works is what a later build copies. The ledger entry for the publish copy is mandatory and records its CRF, its measured byte size and that it is the copy that ships. A build that finishes without one is not finished. Measured on 1b: 32,187,086 bytes at CRF 18 for 19.3 s, so CRF 21 from source is the starting point and the size is measured, not assumed.

The v6.2 outputs, on top of the above: the English render <slug>-en.mp4; and, in every ledger, the seam: the source timecode where the opening play ends and the second beat begins, so the 4 to 10 second cliff can be checked against the actual cut.
Judge a published reel by engaged views and average percentage viewed, never by public views: a public view is counted the moment a Short starts to play.

### TOOL VERSIONS
*إصدارات الأدوات*

Record the first line of ffmpeg -version in the results log with the video. Never change the ffmpeg build mid-video: only between videos, after the export. HyperFrames is not used on Muse and no HyperFrames version is recorded for a Muse build; the results sheet's version column carries the ffmpeg line instead.

### TOOL ROUTING - WHICH TOOL DOES WHICH JOB
*توزيع الشغل على الأدوات*

His instruction, 20 December 2026: use the best of the installed tools for each job we do, the best one for cutting, the best one for transitions, and so on. This table is the routing. It is not a list of everything installed; it is one tool per job, and it says where no tool applies.
| Job | Tool | Where it runs |
| Cut timing, and finding the hit or the banner in the audio | Librosa | Muse |
| Transitions, title cards and stat cards | Video Shotcraft, which renders with Remotion inside its own template | Muse |
| Animated numbers, counters and simple diagrams | Manim | Muse |
| Impact sparks, combo counters and pixel wipes | PixelFX, with a caveat: it is 8-bit and reads as a sticker against 3D gameplay, so it is used only where a stylised effect is wanted | Muse |
| Clip selection | No tool. Choosing the play stays a human and rule decision, made on the source before any build | - |
| Covers and thumbnails | The same HyperFrames project as the video, which is his own rule. Video Shotcraft is the only installed tool that could render a clean text-only cover if a second style is ever wanted, and that is an experiment, not the default | HyperFrames, on his PC |
| Final assembly and render | HyperFrames | His PC, not Muse |
The four analysis and effect tools, Librosa, Video Shotcraft, Manim and PixelFX, run on Muse. The final assembly and render is HyperFrames on his PC, and no HyperFrames version is recorded for a Muse build.

=====================================================================

### BUILD AND EXPORT - THE FFMPEG COMMANDS
*البناء والتصدير بأوامر ffmpeg*

=====================================================================
These are the commands. Run them in bash on Muse, in this order, from the match's working folder. Every number in a command comes from the probe or from the handoff sheet; none is a default to keep.

A. SET UP, AND PROBE THE MATCH
  LIB=/home/hatch/workspace
  MATCH_ID=match-7
  MATCH="$LIB/user/files/match-7.mp4"        # from the handoff sheet, exactly as ls -l printed it
  WORK="$LIB/savage-gaming/$MATCH_ID"
  export TMPDIR="$LIB/savage-gaming/tmp"
  mkdir -p "$WORK/out" "$TMPDIR"
  ffprobe -v error -select_streams v:0 -show_entries stream=codec_name,width,height,r_frame_rate,avg_frame_rate -show_entries format=duration,size -of default=noprint_wrappers=1 "$MATCH"
  ffprobe -v error -select_streams a:0 -show_entries stream=codec_name,sample_rate,channels -of default=noprint_wrappers=1 "$MATCH"
The frame rate printed there is SRC_FPS for every command below. If the source has no audio stream, stop and report: a reel cannot be built without the match audio.

B. THE CROP WINDOW
The source is 16:9 and the output is 1080x1920, so the source is scaled to fill the height and then cropped, never stretched. scale=-2:1920 makes the scaled frame 3414x1920 for a 1920x1080 source (3413.3 rounded to the nearest even width), so the horizontal crop offset CROP_X runs from 0 to 2334:
  CROP_X=1160                                 # in the 3414x1920 scaled frame
The window is one fixed size: 608 pixels of the source's 1920 width, the full 1080 height, scaled once to fill 1080x1920. In the 3414-wide scaled frame those 608 source pixels are the 1080-pixel crop below, and the same window in source pixels for the ledger is CROP_X * src_width / 3414. One window is chosen per reel and used for every clip in it: the hero and the action win over the banner, and a banner that falls outside is named in the ledger. There is no per-clip override and no exception for an objective. The window never moves inside a clip: no push, no pan, no re-centring, from the first frame to the last, and a clip the one window cannot hold is dropped rather than re-cropped.

C. FORMAT 1 - KILLS, THREE CLIPS, ONE COMMAND
Three trims of the one match, concatenated, cropped, hooked, encoded once. Window numbers are the sheet's kill windows. Each clip ends a fixed 2.0s after its last banner; that was a 1.5-2.5s range until 17 December 2026 and is now fixed, so a reader who remembers the range knows where it went. Where each clip starts is the first-frame rule below.
The teaser's in point is the frame on which the kill banner first appears, and frame 0 carries that banner. The approach footage before the banner is not used. The teaser holds for 1.0s from that frame, then the run begins; the hold is a constant and not a per-build choice. The teaser kill then does not appear again in the run, the ledger names the teaser kill and its source frame, and the seam is declared a story loop rather than a frame match.

Each clip opens on the first frame of that kill's action, found by looking at the frames. This is the only human step in the build. The builder may move the in point by eye, and the clip is accepted only when all four checks pass against the ledger before the encode: the clip length lands inside the format window; the kill's banner is present and falls at least 1.0s before the clip's end; the gap to the previous clip is at most 2.0s of source; and the in point is at most 3.0s before the banner. If the gap check fails, the builder first moves the in point later until the gap is 2.0s or less; if that would push the in point past 3.0s before the banner, the clip falls back to the fixed window of 3.0s before the banner to 2.0s after it, and the ledger records that the fallback was used and which check forced it. No clip ships without passing all four. The 3c build had one unresolved in point, kill 3, and a 5.0s gap spanning three clips; both would have failed this test.

Every clip in the run contains at least one kill banner crediting the hero, or an assist on a kill inside the clip. A clip with neither is not in the run: it is cut, and the next kill from the match that is not already used takes its place, so the run still meets the format's clip count, three on format 1. Dropping and replacing answer different events: dropping is what happens when the reel is too long, replacing is what happens when a clip carries no kill, and both can happen in one build, dropping after replacing. If no unused kill remains in that match to take the place of a cut clip, the build fails and reports the shortfall; it does not ship with fewer kills than the format names. The ledger records, for every clip, the banner time and the kill or assist it carries, and a clip with an empty field is a defect. When a kill's banner falls outside a clip after the in point is set, the clip falls back to the fixed window, and the ledger records that the fallback was forced by this rule rather than by the gap check. The teaser kill is exempt, because it is the teaser and it is not in the run.

The teaser spends the last kill, so the run is match order minus that kill and the reel has to close on the strongest kill it has left. The order is computed, not chosen. Each remaining clip is scored from the ledger on three values in this order: the damage the hero dealt inside the engagement, summed from the damage numbers readable in frame; then the number of kills credited in that engagement, read from the banners; then the clip's duration. Only the dealt colour counts toward damage, the taken colour is excluded, and the ledger records which colour it counted so a reader can check it; if the ledger cannot separate the two reliably at 1080p, the damage value is dropped and the score falls back to kill count and then duration rather than being estimated. The fallback exists because damage numbers are the most-covered element in the frame, so the first sort value is the least reliable of the three: a value read badly would rank clips by how hard the hero was hit, and dropping a value we cannot measure is safer than a rule that quietly rewards getting hit. Highest score closes the reel. Everything else stays in match order: the closing clip is the only one that moves, it moves to the end, and if it is already the last clip in match order nothing moves. Ties go to the clip that is later in match order, so the rule never needs a person. If the teaser kill is also the highest score in the match, the teaser still opens the reel and the closing kill is the highest score among the clips that remain, because the teaser kill is not in the run by definition. The reel therefore opens on the best kill and closes on the best of the rest, and the dissolve is a seam that hides the restart, not the payoff.

The ledger records damage numbers and kill count per engagement, which it already reads for the banner check, so the build gains a column and no human step. Sorting the whole run by score is not permitted from a match, because match order is a real constraint there and abandoning it is what turns a kill reel into a compilation; from highlights the whole run is ordered by score, because there is no order to preserve. The order of operations is a sequence: cut and replace first, then compute the closing-kill score on the final set, then move the closing clip. Scoring before substitution would pick a closing clip that may no longer be in the reel.
  SRC_FPS=60                                  # from the probe
  CROP_X=1160
  HOOK='3 KILLS. NO EXIT.'
  OUT="$WORK/out/savage-kills-7a.mp4"
  FONT=$(fc-match -f '%{file}' 'Inter:style=Bold')
  ffmpeg -hide_banner -nostdin -y -i "$MATCH" -filter_complex "\
  [0:v]trim=start=412.5:end=417.0,setpts=PTS-STARTPTS,scale=-2:1920,crop=1080:1920:$CROP_X:0,fps=$SRC_FPS[v0];\
  [0:a]atrim=start=412.5:end=417.0,asetpts=PTS-STARTPTS[a0];\
  [0:v]trim=start=520.0:end=524.0,setpts=PTS-STARTPTS,scale=-2:1920,crop=1080:1920:$CROP_X:0,fps=$SRC_FPS[v1];\
  [0:a]atrim=start=520.0:end=524.0,asetpts=PTS-STARTPTS[a1];\
  [0:v]trim=start=633.5:end=638.0,setpts=PTS-STARTPTS,scale=-2:1920,crop=1080:1920:$CROP_X:0,fps=$SRC_FPS[v2];\
  [0:a]atrim=start=633.5:end=638.0,asetpts=PTS-STARTPTS[a2];\
  [v0][a0][v1][a1][v2][a2]concat=n=3:v=1:a=1[cv][ca];\
  [cv]drawtext=fontfile='$FONT':text='$HOOK':fontcolor=white:fontsize=$HOOK_SIZE:x=(w-text_w)/2:y=1260:box=1:boxcolor=black@0.55:boxborderw=18:enable='between(t,0,2.0)',format=yuv420p[v]" \
  -map "[v]" -map "[ca]" -c:v libx264 -preset slow -crf 18 -profile:v high -pix_fmt yuv420p -r "$SRC_FPS" -c:a aac -b:a 160k -ar 48000 -movflags +faststart "$OUT"
Four clips: add a fourth trim pair, change concat to n=4 and add [v3][a3] to its input list. Five clips: the same, n=5. The clip count changes the concat count and nothing else.
The hook is drawn on the concatenated stream, not on a segment, so its 2.0s are reel seconds and it cannot reappear on the second clip.
-drawtext sits inside the filter graph after concat for exactly that reason. Moving it before concat draws the hook on every clip.

D. FORMAT 2 - BEST MOMENT, ONE CONTINUOUS SEGMENT
One trim, no concat, the same scale, crop, hook and encode:
  START=520.0
  END=541.5                                   # no more than 2.5s after the last visible result
  OUT="$WORK/out/savage-best-moment-7a.mp4"
  HOOK='CHASED THE WRONG ONE'
  ffmpeg -hide_banner -nostdin -y -i "$MATCH" -filter_complex "\
  [0:v]trim=start=$START:end=$END,setpts=PTS-STARTPTS,scale=-2:1920,crop=1080:1920:$CROP_X:0,fps=$SRC_FPS,drawtext=fontfile='$FONT':text='$HOOK':fontcolor=white:fontsize=$HOOK_SIZE:x=(w-text_w)/2:y=1260:box=1:boxcolor=black@0.55:boxborderw=18:enable='between(t,0,2.0)',format=yuv420p[v];\
  [0:a]atrim=start=$START:end=$END,asetpts=PTS-STARTPTS[a]" \
  -map "[v]" -map "[a]" -c:v libx264 -preset slow -crf 18 -profile:v high -pix_fmt yuv420p -r "$SRC_FPS" -c:a aac -b:a 160k -ar 48000 -movflags +faststart "$OUT"

E. FORMAT 4 - ONE DECISION, WITH THE OPTIONAL TEASER
The teaser is the only repeat any format allows, and it is the same source window trimmed a second time. Two segments: the 1.0s teaser, then the whole play. Without the teaser, use the format 2 command with format 4's start and end.
  TEA_START=530.5                             # the decisive action
  TEA_END=531.5
  START=527.0
  END=548.0
  OUT="$WORK/out/savage-one-decision-7a.mp4"
  HOOK='ONE CALL. WHOLE FIGHT.'
  ffmpeg -hide_banner -nostdin -y -i "$MATCH" -filter_complex "\
  [0:v]trim=start=$TEA_START:end=$TEA_END,setpts=PTS-STARTPTS,scale=-2:1920,crop=1080:1920:$CROP_X:0,fps=$SRC_FPS[v0];\
  [0:a]atrim=start=$TEA_START:end=$TEA_END,asetpts=PTS-STARTPTS[a0];\
  [0:v]trim=start=$START:end=$END,setpts=PTS-STARTPTS,scale=-2:1920,crop=1080:1920:$CROP_X:0,fps=$SRC_FPS[v1];\
  [0:a]atrim=start=$START:end=$END,asetpts=PTS-STARTPTS[a1];\
  [v0][a0][v1][a1]concat=n=2:v=1:a=1[cv][ca];\
  [cv]drawtext=fontfile='$FONT':text='$HOOK':fontcolor=white:fontsize=$HOOK_SIZE:x=(w-text_w)/2:y=1260:box=1:boxcolor=black@0.55:boxborderw=18:enable='between(t,0,2.0)',format=yuv420p[v]" \
  -map "[v]" -map "[ca]" -c:v libx264 -preset slow -crf 18 -profile:v high -pix_fmt yuv420p -r "$SRC_FPS" -c:a aac -b:a 160k -ar 48000 -movflags +faststart "$OUT"
Format 4's up-to-3 labels of 4 words for 2.5s are drawn the same way, one drawtext per label with its own enable window, all inside the same filter graph before format=yuv420p. Nothing else is drawn.

F. THE HOOK ON SCREEN
The hook is two to four words, white, one line, centred, in the band y=1260 to 1400, gone by 2.0s, and it never covers the hero, the kill banner or the objective. The size is measured, not fixed: set the largest size at which the box ends at or before x=950.4, never below 88, and never shorten the words to fit. English is Inter Bold; the reference string "5 KILLS. NO EXIT." is 17 characters and resolves to 91, text 777.88px, box 813.88px with boxborderw 18, right edge 946.94. In the commands below, $HOOK_SIZE is the size this rule chooses for that hook.
  drawtext=fontfile='$FONT':text='$HOOK':fontcolor=white:fontsize=$HOOK_SIZE:x=(w-text_w)/2:y=1260:box=1:boxcolor=black@0.55:boxborderw=18:enable='between(t,0,2.0)'
A hook longer than four words, a hook that runs past 2.0s, or a hook drawn without the box is a defect: rebuild it.

THE NUMBERS A BUILDER WOULD OTHERWISE GUESS
- English hook size: 91 for the reference string, resolved by measurement as in section 2, not a constant to copy.
- Banner "legible": the banner's text is fully opaque and at its final width, sustained for at least three consecutive frames.
- Out point: 2.0s after the last banner, fixed, not a range.
- Kill 3's in point: unresolved. The ledger records the value that was used and marks it unresolved; the builder may not carry it forward as precedent.
- Priority when engagement, cast and damage land on different frames: the damage landing wins, because that is the frame the kill reads from; if damage is off screen, the cast; if neither, the engagement.
- A build constant is settled and recorded in the ledger, not queued for approval. What goes to Ahmed is a change to how the reel looks or what it says, and it goes with a recommendation and the evidence behind it, not as a blank question.

G. SIZE - REPORTED, NOT CAPPED
  SIZE=$(stat -c %s "$OUT"); echo "$SIZE bytes"
There is no size ceiling on the master and no second compression pass. A 60 second 1080x1920 reel at CRF 18 lands around 30 to 60 MB, so the old 500 MB ceiling was never going to be reached. Report the file size, the bitrate and the CRF that shipped; never re-encode a finished reel to make it smaller.

H. MEASURE, AND REPORT WHAT THE FILE IS
  ffprobe -v error -select_streams v:0 -show_entries stream=codec_name,width,height,r_frame_rate,pix_fmt,bit_rate,nb_frames -show_entries format=duration,size,bit_rate -of default=noprint_wrappers=1 "$OUT"
  ffprobe -v error -select_streams a:0 -show_entries stream=codec_name,sample_rate,channels,bit_rate -of default=noprint_wrappers=1 "$OUT"
  stat -c '%s bytes' "$OUT"
Those numbers, not the command's intentions, are what the report carries.

I. THE FIVE FRAMES TO LOOK AT
  for T in 0.0 2.5; do ffmpeg -hide_banner -loglevel error -y -ss $T -i "$OUT" -frames:v 1 "$WORK/out/frame-$T.png"; done
  ffmpeg -hide_banner -loglevel error -y -sseof -0.1 -i "$OUT" -frames:v 1 -update 1 "$WORK/out/frame-last.png"
Look at frame 0 (live action, hero and an enemy in frame, hook readable), the frame at the first visible effect, the frame at 2.5s (hook gone), the peak frame and the last frame. Name in the report what each one showed.

J. THE COVER, WHEN A PLATFORM NEEDS ONE
A real unblurred frame from the reel's peak, the Library's cover template over it, no hero layer, exact 1080x1920:
  PEAK=524.0
  TPL="$LIB/user/media_library/image/cover-template-1080x1920.png"
  COVER="$WORK/out/savage-kills-7a-cover-1080x1920.png"
  ffmpeg -hide_banner -nostdin -y -ss "$PEAK" -i "$MATCH" -i "$TPL" -filter_complex "[0:v]scale=-2:1920,crop=1080:1920:$CROP_X:0[bg];[bg][1:v]overlay=0:0:format=auto,format=rgb24[out]" -map "[out]" -frames:v 1 -update 1 "$COVER"
  ffprobe -v error -show_entries stream=width,height -of default=nw=1 "$COVER"
If the template is missing, report it once and use the real frame alone, cropped to 1080x1920 with nothing drawn on it. Never invent a band, a logo or a hero.

K. THE BRAND RED, SAMPLED AND REPORTED
  ffmpeg -hide_banner -loglevel error -i "$LIB/user/media_library/image/logo.png" -vf "crop=40:40:X:Y,scale=1:1:flags=area" -frames:v 1 -f rawvideo -pix_fmt rgb24 - | od -An -tx1
X and Y are the top-left corner of a 40x40 patch of interior logo pixels, chosen away from the antialiased edge. The three bytes printed are R, G and B in hex: report them as the sampled brand red.

L. WHAT HAS NO COMMAND HERE
Publishing to the four platforms, changing a cover after upload, and anything that needs a browser or a GUI are not build steps and have no ffmpeg command. They are done by hand in the platforms' own interfaces. Nothing in this section pretends otherwise.

=====================================================================

The commands above are v5.1's, unchanged, and they are what runs on Muse: they cut and crop, draw the hook on frame 0, and add no end card, which is now what the format lines say as well. They are the older path and they draw only the hook: the brand header at y=0 to 194 is drawn by the build step that assembles the reel, and it is not one of these commands' jobs.

### THE HANDOFF SHEET - ONE PER MATCH, FILLED BEFORE THE BUILD
*شيت التسليم — واحد لكل ماتش*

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
  FIRST VISIBLE EFFECT: ____ s                 REQUIRED. On screen by 2.0s, and measured inside the chosen window, not estimated.
  CROP WINDOW (scaled frame, then source px): x=____  -> source x=____  REQUIRED. 608 source px wide, one window for the whole reel and every clip in it.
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

### FOUR TESTED VERTICAL EDITS
*أربع قواعد رأسية للاختبار*

These shared rules apply to every vertical format. A device named here counts as named under NO DEVICE A FORMAT DOES NOT NAME and overrides a format’s blanket no-effect or no-text ban. A format’s specifically named effect or text instruction still wins.

CUT FROM MOMENT TO MOMENT
Cut straight from one kill or payoff to the next. Leave no dead air between moments and do not linger on the walk-up or retreat. This sets the rhythm between moments; it does not remove the single short join transition allowed under ONE TRANSITION, AT THE JOIN.

ONE FREEZE ON THE FINAL KILL
On each clip, hold an exact clone of the decisive killing-blow frame from its final kill for 0.2 to 0.6 seconds, then continue the clip. Isolate that frame and insert the cloned hold at the same point, not at the file’s end. Never freeze another kill or hold longer than 0.6 seconds.

ONE PUNCH-IN ON THE KILL
On the decisive hit, use one digital push-in from 100 percent to about 112 percent over roughly six source frames, then ease back at the source frame rate, without adding or interpolating frames. One per clip, never continuous movement. Keep the kill banner and health readout fully visible.

ONE TEXT STINGER, TIED TO THE ACTION
At most one short action-tied stinger, two to four words. This cap does not replace text a format specifically names. No follow-me, like-and-share or thank-you stickers anywhere.

BASIS AND LIMITS
The effects seen across my five highest-view TikTok posts are hard cuts, freeze holds and sticker text. None uses a transition, zoom or speed ramp; there is no added sound design. Two use licensed music, which is not carried over. Views correlate with performance but do not prove what caused it. The cuts, freeze and action-tied line carry over; the punch-in is the one addition the review seats agreed on. Test all four on current clips rather than assuming they work.

## The 18 formats

### THE 18 FORMATS
*الـ١٨ فورمات*

Every vertical format is full-bleed: the gameplay fills the 1080x1920 frame and nothing is drawn over it but the hook. In 18 the screens are cropped to the frame, the region that carries the detail filling it, never shrunk into a panel.
Vertical means 1080x1920 with a separate cover PNG. 16:9 means 1920x1080 with a 1280x720 thumbnail.
A cover is savage-<slug>-cover-1080x1920.png, slug being the format name in lower case: kills, best-moment, outplay, decision, flicker-jumpscare, flicker-only, flicker-prediction, wtf, build, final-fight, replay, story, milestone, details. Thumbnails are savage-long-cover (13, plus optional savage-long-cover-B), savage-milestone-thumb (14-L), savage-breakdown-thumb (15) and savage-build-guide-thumb (17), all -1280x720.png; for 16 the library names only the size.
The target is 20 to 30 seconds for format 1's vertical reel. 45 seconds is the ceiling for that reel, not a second window. Formats 12, 14 and 18 keep the lengths their own lines name and this rule does not reach them. The 3c reel ran 23.532s, which is inside the target, and it is described that way rather than by quoting both numbers as if either could apply. T is the sum of its sections.

1 KILLS SHORT - vertical. Kills the banner credits to me only; drop unclear attribution and pure last hits near 1 percent. It opens on a teaser cut to the frame on which its last kill's banner first appears, so frame 0 carries that banner, drawn under the hook in the band, and that kill does not appear again in the run. Each remaining clip opens on the first frame of that kill's action and passes the four checks in the first-frame rule, with the fallback window applying when the gap check or the no-kill rule forces it, the ledger naming which; every clip ends a fixed 2.0s after its last banner; 1x throughout. The run is match order minus the teaser kill, overlaps merged, and the highest-scoring clip by the closing-kill rule moves to the end. Drop whole clips to fit.

2 BEST MOMENT - vertical. One continuous sequence my hero visibly drives or decides; the banner need not name me but my action must create the result. Fallback: the clearest teamfight I am in, else my clearest engage or escape, reported. Hook up to 3x1.0s from outside the play, the sequence at 1x.

3 OUTPLAY - vertical. One play in three readable stages: setup, turn, payoff. Say which trigger: a skill outplay, or a clutch (about 25 percent health and alive 4.0s later with a counter-kill or clean escape, or 1v2 and still a kill, or a contested objective steal). Start 4.0s before peak danger, end 2.5s after safe disengagement or the final takedown, 1x. A 1.5s teaser on the maximum-danger frame, the only repeated seconds, then the full sequence, one optional whoosh at the teaser cut.

4 ONE DECISION - vertical. One framing, stated: a visible decision by my hero, or timing (wait, opportunity, execution, result), or a visible opponent vulnerability and my answer. One continuous clip: situation, action or wait, result, 1x. Optional 1.0s teaser from the decisive action, the only repeat. Up to 3 labels of 4 words for 2.5s, or one closing question such as WOULD YOU HAVE GONE IN.

5 FLICKER JUMP SCARE - vertical, fixed 7.0s. The calmest ordinary beat, then a reversal my Flicker causes: a cancel-kill or an escape that saves me. Calm window: 3.0 continuous seconds with no kill, death, skill cast, objective contest, enemy in range or health change, ending 0.5s before the activation. Calm 3.0, surprise 2.0 (0.5 before the activation to 1.5 after), payoff 2.0. No sting, no end card, no text, no effect; the sections are fixed.

6 FLICKER ONLY - vertical. 2 to 4 kills where the Flicker is the cause: it closed the gap, cancelled a wind-up, escaped death and I turned and killed, or stole the objective. One qualifying kill means the format does not fit. A 1.5s rule card over the opening kill's live gameplay from frame 0, three 0.5s activations and the label FLICKER ONLY, then each kill from 1.5s before its activation to 1.5s after its banner at 1x.

7 FLICKER PREDICTION - vertical, fixed 11s core. Four visible phases: tension (enemy set up to Flicker), read (I move first), miss (the Flicker fails because of it), punish (a kill or clean escape). 3.0s tension, 2.0 read, 3.0 miss, 3.0 punish. One label per phase, 4 words, all at 1x; only an unreadable phase may slow to 0.5x, muted and reported. T = 11.0s at 1x.

8 WTF MOMENT - vertical, about 8.2s max. One real reversal with comedic timing. Never mock a named player, never say anyone trolled, no meme sticker, reaction image or third-party audio. 3.5s of setup played straight, 1.2s of twist at 1x inside one optional 108 percent punch-in, the aftermath cut 0.8s after the death or escape banner. No sting, no end card. The setup is the joke and is never shortened.

9 BUILD SHOWCASE - vertical, 8.5 to 12.0s. The clearest moment the equipment set, emblem and battle spell are all readable: crop it once into one strip about 980 px wide with a 2 px red border on dark glass, 3.5s at y=230. Then 2 or 3 burst kills after about 10:00 with time-to-kill under 2.0s, each credited to me by the banner, each proof clip 2.0s before the hit and 1.5s after the kill at 1x. Open on the fastest burst with the strip from frame 0, hard cut into the rest. No sting, no end card.

10 FINAL FIGHT - vertical. The last continuous engagement plus the push into the nexus or base going down. Start no earlier than 25 source seconds before it falls, end 1.5s after the destruction or on the result screen; a loss is never described as a win. Hook up to 3x1.0s from outside the fight, the fight at 1x.

11 INSTANT REPLAY - vertical. One strong play of 6 to 15 source seconds my hero visibly drives. Its final 3.0 source seconds are the replay window and must hold the decisive action and its confirmation. Hook up to 3x1.0s, the play at 1x, then those 3.0s again at 0.5x as its own muted element with its own data-media-start and data-duration of 6.0, crop held, one optional whoosh at the seam.

12 SOLO QUEUE STORY - vertical. One story that happened, in five beats: situation, context, development, turning point, ending. Never invent dialogue, intentions, emotions or outcomes. Hook up to 3x1.0s, the story segments. No narration, no captions: the footage and the order carry it. 30-60s, shortening only the context.

13 LONG VIDEO - 16:9, chapters.txt. Order: hook, preparation, live match, sting, end card. Hook up to 3x1.0s, each a separate instance of the match with its own data-media-start and those seconds removed from the match, plus one optional impact sound and one 2-3 frame flash. Preparation: equipment screen 2.0s, emblem 2.0s, draft excerpt up to 3.0s, real screens only, never repeated in the match.
Match: from the end of the draft to the end in order. Remove every death-and-respawn interval and quiet intervals of 8 continuous seconds or more with no combat, objective contest, kill, skill use, health change or rotation. Quiet cuts stay within the smaller of 8 percent of M and 90s, M being live gameplay after the draft: a cap, not a target.
T = hook + preparation + (M minus deaths, hook and quiet cuts) + sting + end card. Thumbnail: the real busiest teamfight frame, hero left at 85 percent of the height, black top band 10 percent, bottom right empty; lockup on the hook and the match only.

14 MILESTONE SESSION - vertical, two built cards. 50 STARS with MYTHIC GLORY only when the recording proves it, through a star counter, a rank-up screen or a badge with stars. Without proof the cards and the cover read SESSION HIGHLIGHTS with BEST OF THE SESSION.
Real self-contained clips of 3.0 to 8.0s at 1x that read alone, spread across the session, no two from one fight and at most two from one stretch. Hook up to 3x1.0s unused, milestone card 2.5s, the clips in session order. No closing card and nothing branded at the end: the reel ends on its last real clip and cuts back onto frame 0 for the loop. Cards black: logo and SAVAGE GAMING in red on top, the two lines centred white at 120 px or more, header off on cards. 25-45s, 60 max.

14-L MILESTONE SESSION LONG - 16:9, chapters.txt. A separate project from 14. Same milestone rule, cards and audio on the 16:9 canvas with no crop. Clips 6.0 to 12.0s, every strong clip in the session, cards 3.0 and 2.0s, the long end card. T = hook + 3.0 + clips + 2.0 + sting + end card, 2 to 4 minutes preferred, 6 max; the lockup on the clips only.

15 MATCH BREAKDOWN - 16:9, chapters.txt. Order: hook, chapter cards interleaved with the match, sting, end card. Cards 1.5s, built, black, logo and name in red on top, the chapter name centred white: DRAFT, EARLY GAME, MID GAME, THE TURN, THE CLOSE, only where the footage shows that boundary; at least three chapters of 30s or more, or the format does not fit. At most 3 decision labels, 4 words, 2.0 to 2.5s, only where the decision is visible, at most one a question. Same death cuts and quiet cap as 13. T = hook + cards + retained gameplay + sting + end card, 4 to 10 minutes preferred, 15 max; past that after every allowed cut, report it and stop.

16 RANKED SESSION - 16:9, chapters.txt. One sitting as an episode: hook, opening card 2.0s, then per match a match card 1.5s, a condensed cut and the result screen 2.5s where visible, then a closing card 2.0s, sting, end card. Condensed cut: a draft excerpt up to 2.0s, up to 3 real sequences of 5.0 to 12.0s at 1x in match order, then the result screen. No rank, star, win, episode number or date unless a real screen shows it; with no rank screen the opening card reads RANKED SESSION. 5 to 12 minutes preferred, 15 max.

17 BUILD GUIDE - 16:9, chapters.txt. Needs a complete, unobstructed equipment screen in the recording, or the format does not fit; read the build only from that screen, in its order, spelled as it spells it, and never name an item it does not show. Hook up to 3x1.0s, the equipment hold with the build strip 3.5s, then 3 to 5 item sections: a label with the item's real name for 2.0s, then one real sequence of 5.0 to 12.0s where that item's effect is visible, then sting and end card. No damage number, cooldown, percentage or price. 3 to 6 minutes preferred, 10 max.


[FORMAT 18, THE FACTS AND DETAILS LISTICLE - APPROVED]
18 SAVAGE DETAILS - vertical, 40-50s, no match footage. A listicle of 3 to 5 real details from the game's own screens: a menu, a skin page, a hero screen, an item description or a patch note. This format breaks the rule that every frame comes from a ranked recording, and he has accepted that: the footage here is the game's own screens plus generated hero art, and nothing else.
Sources: his own captures of those screens, his own patch-note screenshots, and hero art generated in his Google Flow account, which is signed in and working. Never redraw an interface, never type a number the screen does not show, never a data-mined value, never another channel's screenshot, never a leak. Patch text is quoted as the screen spells it, and the patch it came from is named in the ledger. A detail that cannot be shown on a real screen is not in the episode.
Generated art does one job: it identifies the hero. It is never presented as gameplay, never a fake skin, stat, rank, item or kill banner, and it carries the platform's AI-generated label wherever the platform offers one. If Flow returns art that does not read as that hero, drop the art and build on screens only; never stretch a near-match into place.
Structure, since there is no play to open on and no game audio: frame 0 is the detail itself, the screen region carrying the fact, with up to four words; 0.0-2.0 states the claim; then 3 to 5 details of 6.0-12.0s each, each carrying its number and a four-word label, the strongest detail first; one 2.0s closing question in text, then the cut back onto frame 0. No music is added, as Format 18 has no game audio. The hook is the claim on screen, which makes 18 the one format where the on-screen text is the hook.
Cover: generated hero art on the black, sampled red and white palette, with the part number, and no interface that does not exist in the game. Packaging: the title carries the searchable noun, the hero or the item, plus the number; the caption's first line is the claim; the closing question is the pinned comment.
What it needs that a match does not: a capture session in the menus before any building, a patch-note screenshot whenever the detail comes from a patch, one generated hero image, and a written claim he can stand behind. It also needs the detail checked against the current patch on the day it is built; a detail that changed is dropped, not updated from memory.

## The three slots

### THE THREE SLOTS
*السلات التلاتة*

Three named recurring slots, all allowed in the same week. Each keeps its title prefix, its opening and its closing question identical every episode, so a viewer has something to come back to; only the hero, the play or the details change.
HERO FILE - one hero per episode, built from format 1 or format 2. Every episode: the same 1.5s opening card carrying the hero's name, three clips of that hero, the same closing question. Title: HERO FILE: <HERO>. Cover: one layout, the hero art swapped.
RATE THIS PLAY - one play per episode, built from format 4. Every episode: the play at 1x, the closing frame carrying 1-10, one question asking for a number, the same pinned comment. Title: RATE THIS PLAY: <HERO>. No decision labels; the score ask does the work.
SAVAGE DETAILS - format 18, numbered. Every episode: the same opening treatment, 3 to 5 details, the same closing question. Title: SAVAGE DETAILS <NN>, the number continuing across episodes.
No other series prefix is used, no other numbering, and the three never share a cover layout.

## Publishing pack essentials

### PUBLISHING PACK ESSENTIALS
*حزمة النشر*

Language: English only on all four platforms: YouTube, TikTok, Instagram and Facebook. One English caption per platform, tailored to that platform, never the same text on all four. The hook is English on every platform.
Hashtag order follows the audience, and the audience is Egypt and the Gulf, in English throughout. No Egyptian or Gulf tag has the reach of the game's own English tags, so #MLBB and #MobileLegends lead and no regional tag stands in front of them. No Arabic tag is used on any platform. The 48.7 percent Indonesia reading that set the old order is history, not a target: it is what the old targeting produced, and the same report puts the Philippines at 11.2.
Three to five tags per post, inside the platform's own cap: TikTok 3, Instagram 5, Facebook 3, YouTube description 3 including #Shorts. No bilingual tag blocks, no tag walls, no repeated tag sets across platforms. YouTube tags are a separate field: spelling variants of the hero, the game and the channel. #FYP, #Viral and #ExplorePage promise nothing.
#jokimlbb and its variants are never used, on any platform: they are account-boosting tags, not audience tags.
Hashtags, in this order: #MLBB #MobileLegends #<HERO> #SavageGaming, then one that fits from #MLBBGameplay #MLBBOutplay #MLBBMoments #MLBBFlicker #MLBBTeamfight #MLBBBuild #MLBBReplay #MLBBFunny. Never a regional tag, never an Arabic tag. Drop from the end where the cap is lower, and never the hero.
Keep the original game audio as recorded. No music is added to the build or at publishing, on any platform. Sound effects are the only addition allowed, when a format names one and the effect is clearly licensed for commercial use.
Upload natively, one clean file per platform: no other platform's mark, no border, no letterbox, no speed change applied to a finished file. Use the English render on all four platforms; captions, descriptions, hashtags and on-screen text are English.
No placeholders, no number unless you counted it in the footage, nothing the footage does not show. Never mention the official MLBB account or a large account; a teammate only if they agreed. No cold open: the first two seconds are the play, and in 18 they are the claim, because 18 has no play. Answer the first comments with a question.
Fields in order: hook line, YouTube title, cover copy, question. The hook is on frame 0 in every vertical reel, two to four words; the caption's first line repeats it as a sentence.
One ask, and only one. It sits in the last second of the video, over the last kill, and it is the last line of the caption. It is a question a viewer can answer in two words, and the last line of the caption sends that answer to the comments; it promises nothing we do not give, no file, no link, no reply, no follow-up that is not already in the video. The question a format pins as its first comment is the same ask, not a second one.
Log every post: platform, language, format, hero, hook, date, time, duration, the ffmpeg version line, engaged views, average percentage viewed, average view duration, completion, rewatches, shares, saves, comments, follows. Rank by average percentage viewed and engaged views, never by public views: a public view is counted the moment a Short starts to play.

---

The change log for this version, with every change marked as a correction or as a decision, is in md/changelog.md.
