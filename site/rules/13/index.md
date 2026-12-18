# البناء والتصدير بأوامر ffmpeg

BUILD AND EXPORT - THE FFMPEG COMMANDS

```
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
For the ledger, the same window in source pixels is CROP_X * src_width / 3414. One crop window is chosen per reel and used for every segment; the hero and the action win over the banner, and a banner that falls outside is named in the ledger. A reel may open with a push on its first frame: the crop starts at 1.25x, centred on the frame, and returns to the reel's single crop window over 0.4s. The ledger records the start scale, the end scale, the duration and the anchor, and states that the exception covers the first 0.4s only. The push is applied to the cold-open segment, so the chronological run begins on the single window.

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
The hook is two to four words, white, one line, centred, in the band y=1260 to 1400, gone by 2.0s, and it never covers the hero, the kill banner or the objective. The size is measured, not fixed: set the largest size at which the box ends at or before x=950.4, never below 88, and never shorten the words to fit. English is Inter Bold; the reference string "5 KILLS. NO EXIT." is 17 characters and resolves to 91, text 777.88px, box 813.88px with boxborderw 18, right edge 946.94. Arabic is Noto Sans Arabic on an opaque plate, BorderStyle 3, with the same rule applied to the shaped string rather than to a character count, and the plate padding measured from the shipped render: 22px left and right, 50px above and below the glyph box. The Arabic hook sits in the same band as the English one. The 3c Arabic render sits at the top of the frame instead of in the band, which is an inconsistency rather than a defect: it is inside the margin, right edge x=832, correctly shaped, and readable at a glance. It predates this line, and this line is what stops the next render repeating it. In the commands below, $HOOK_SIZE is the size this rule chooses for that hook. Where a plate covers a health bar that is neither the hero's, the kill banner's nor the objective's, the ledger names the clip and the duration of the overlap.
  drawtext=fontfile='$FONT':text='$HOOK':fontcolor=white:fontsize=$HOOK_SIZE:x=(w-text_w)/2:y=1260:box=1:boxcolor=black@0.55:boxborderw=18:enable='between(t,0,2.0)'
A hook longer than four words, a hook that runs past 2.0s, or a hook drawn without the box is a defect: rebuild it.

THE NUMBERS A BUILDER WOULD OTHERWISE GUESS
- English hook size: 91 for the reference string, resolved by measurement as in section 2, not a constant to copy.
- Arabic plate padding: 22px horizontal, 50px vertical, measured from the shipped 3c frame.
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
Look at frame 0 (live action, hero and an enemy in frame, hook readable), the frame at the first visible result, the frame at 2.5s (hook gone), the peak frame and the last frame. Name in the report what each one showed.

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

The commands above are v5.1's, unchanged, and they are what runs on Muse: they cut and crop, draw the hook on frame 0, and add no end card and no in-frame branding, which is now what the format lines say as well.

M. THE ARABIC RENDER - A PARALLEL PASS FROM THE SOURCE
The Arabic render is generated from the source alongside the English one, never from the English file. It is the same command chain, the same trims, the same crop and the same encode settings, with one clause changed: the drawtext that draws the English hook is replaced by the ass filter that draws the Arabic one. Both files are first generation, and the ledger records both renders as first generation. If a builder finds itself burning Arabic onto an existing mp4, it has done it wrong.
Write the hook line into <slug>-ar.ass: PlayResX 1080, PlayResY 1920, one Style with Fontname Noto Sans Arabic, white fill, black outline 5, BorderStyle 3 on an opaque plate, Alignment 2 with MarginV 520, which is 1920 minus the band's bottom edge of 1400, so the plate's bottom edge sits on the band; the number is derived rather than approved, and the arithmetic is there to be checked, and the font size chosen by the same rule as the English hook applied to the shaped string rather than to a character count: the plate ends at or before x=950.4, never below 88. The plate padding is 22px left and right and 50px above and below the glyph box. The Arabic hook sits in the same band as the English one, y=1260 to 1400, gone by 2.0s, and never covers the hero, the kill banner or the objective.
The Arabic hook rendered with its words in visual reverse on the first build. The leading hypothesis is that the paragraph's base direction was not fixed, because a leading digit gives the paragraph no strong direction of its own; the alternative, that libass ignored the isolate, has not been excluded. The fix that shipped wraps the line in a Unicode right-to-left isolate (U+2067 at the start, U+2069 at the end). The test that settles it: render the same line a second time from the same .ass file and confirm the glyph order is identical, then render it once with the isolate removed and confirm the order breaks. Until that second render exists, the cause is a hypothesis and the fix is a fix that works, not an explanation.
Then take the format's command from C, D or E and change exactly one clause. Where the English command ends
  [cv]drawtext=fontfile='$FONT':text='$HOOK':...:enable='between(t,0,2.0)',format=yuv420p[v]
the Arabic command ends
  [cv]ass=$WORK/out/<slug>-ar.ass,format=yuv420p[v]
and the output is "$WORK/out/<slug>-ar.mp4". Everything else is identical, including -crf 18, -preset slow, -c:a aac -b:a 160k -ar 48000 and the faststart flag. Format 4's labels, if they are drawn, go into the same .ass file as extra Dialogue lines rather than into a second filter.
Check before the first use that the installed ffmpeg has libass (ffmpeg -filters | grep -w ass) and that fc-match finds the Arabic font; if either is missing, stop and report rather than shipping a reel with no Arabic.
Cost: one more full encode per TikTok reel, roughly the cost of the English render, because it encodes the same footage again from the source. The 15.2s figure measured earlier was an overlay pass on a finished file and no longer describes this step; measure the parallel encode on Muse and report it.
```
