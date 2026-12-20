# Shared rules — Savage Gaming library v6.7.1 (part 2 of 2)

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
