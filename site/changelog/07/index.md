# v6.1 - 17 December 2026

```
Four lines, all from the loop agent's drafted file of the same date, applied here exactly as written in it. Ahmed approved the change at 16:32 on 17 December ("صلح وعدل ولعمل كل حاجة"), so the drafted file's own header, which still said nothing goes into the library until he has seen the wording, was out of date and is superseded by that approval.

**22. Format 1 may open on a cold open cut from its last kill.**
Type: decision, his to make, and he made it. Replaces: the last sentence of NO REUSED PLAY, which allowed no teaser and no repeat in formats 1 and 2 at all.
The terms: the teaser runs from 0.5s before that kill's banner to 0.4s after the banner is legible, the last kill then does not appear again in the run so no source second plays twice, the ledger names the teaser kill and its source window, and the reel is declared as a story loop rather than a frame match. Format 2 keeps the old rule unchanged.
Note: the file's wording says "may open", not "opens". The teaser is allowed, not required, and that is the wording that went in.

**23. The hook box moves to the middle band, two lines at 104.**
Type: correction, measured and then corrected twice. Replaces: the hook paragraph and the drawtext in section F, which put two to four words at fontsize 64 in the top 15 percent of the frame, y=180.
Evidence: at 64 the glyphs are 46px tall, which is 7.7px at 180px wide, so the hook is not legible as a thumbnail. A first lower-third band at 1320-1600 was withdrawn because BRAND keeps the bottom 25 percent of a vertical frame free of readable text, and that band is exactly where TikTok, Reels and Shorts draw their own caption and username; the test build looked clean only because it was judged on raw frames with no platform UI on them.
Now: two lines, Inter Bold 104, one box whose top edge sits at y=1140 and whose bottom edge is no lower than y=1400, centred, black@0.55, gone by 2.0s, and a ledger line wherever the plate covers a health bar that is not the hero's, the kill banner's or the objective's. BRAND is untouched.
Note: the relayed instruction also asked for a sentence saying the hook never enters the bottom 25 percent. The drafted file's line 2 does not carry that sentence, and the file wins, so it is not in the text: the 1400 ceiling and BRAND's own line carry the same rule between them.

**24. The story loop, added to WHOLE-VIDEO STRUCTURE rule 4.**
Type: addition required by 22. Without it the seam of a cold-open reel would have to be declared a frame match, which it is not.
The run ends on the second-to-last kill and frame 0 is the last kill's pre-banner moment; the ledger records both timecodes and states they are not the same composition; the longest gap is measured over the run, not across the cold open.

**25. The push on frame 0, exception to the single crop window.**
Type: addition required by 22. The crop window rule in BUILD AND EXPORT says one window per reel, used for every segment, and the cold open's push breaks that for its first 0.4s.
The crop starts at 1.25x centred on the frame and returns to the reel's single window over 0.4s; the ledger records the start scale, the end scale, the duration and the anchor, and states the exception covers the first 0.4s only; the push is applied to the cold-open segment, so the chronological run begins on the single window.

**26. Hook box, correction from two lines to one.**
Type: correction, made the same day as the two-line rule. Replaces: "two lines in a box whose top edge sits at y=1140".
Evidence: at 1140-1400 a two-line 104 block runs across the enemy's health bar at y 1180-1260, and in a kill reel that bar going down is the evidence the kill happened. One line at the same 104 sits directly under the bar at 1260, keeps the glyph height that made the hook legible at 180px, and reads as attached to the action rather than floating on grass. Measured on the 1260 build: frame 0 and the 0.35s frame, plus both downscaled to 180px, where the single line is legible and the enemy bar is clear. Cost written in: at 0.35s the box covers part of one red damage number.
The four drawtext clauses change with it: one line at y=1260, fontsize 104, boxborderw 18, black@0.55, gone by 2.0s.
Correction caught by the keeper, not dropped on purpose: the replacement sentence as first drafted left out the prohibition that the hook never covers the hero, the kill banner or the objective, and it went out that way for the length of one publish. The band alone does not carry that rule, because 1260-1400 only misses the banner in this frame and another match can put the banner or the objective lower. The sentence is restored in the same revision, so section F now states the band and the prohibition together.

**27. The hook box fits the platform margin, and 104 becomes a ceiling.**
Type: correction. Replaces: "Inter Bold 104" as the setting in section F, and the fontsize in all four drawtext clauses.
Evidence: 104 is not safe for a long hook. Measured in Inter Bold with boxborderw 18, a 92px setting overruns the right 12 percent by 0.83px; at 91 the 17-character hook "5 KILLS. NO EXIT." gives text 777.88px and a box of 813.88px whose right edge lands at x=946.94, 3.46px inside x=950.4, so 91 is a ceiling and not a comfortable fit. The right 12 percent is where the platforms draw their own buttons.
Now: the box must end at or before x=950.4, 104 is the maximum, the setting is the largest size that satisfies the margin and never below 88, and the words are never shortened to make the type fit unless he says so. The band y=1260 to 1400, the 2.0s exit and the prohibition on covering the hero, the kill banner and the objective all stay. The four commands now carry fontsize=$HOOK_SIZE, defined by that rule.
Note: his sentence does not restate that the hook is two to four words, white, and one line, so the paragraph opens with one sentence carrying those three before his text runs verbatim. The health-bar ledger sentence is kept at the end. Both are flagged to him.

**28. One grade, as a constant.**
Type: decision, approved by him on 17 December. New: the library carried no grade at all, and the allowed-filter list forbade one.
Now: every reel carries one grade and nothing else, luma-only unsharp 5:5:0.4:3:3:0, eq saturation 1.06, and a loop-closing dissolve that fades the last 0.3s into the frame-0 image. Colour balance, bloom and vignette are excluded: the colour balance turned the map magenta and the portraits pink, and the bloom with the vignette raised average brightness by 13 percent while lowering legibility, because lifting every pixel lifts the average over a haze that softens the text. Acceptance is HUD text edge contrast, luminance standard deviation and mean absolute Laplacian on the scoreboard strip and the two top corner panels at 0.0s, 0.35s and 9.5s, with no region down more than 8 percent; every region and both measures rose against the ungraded build.
Consequence applied here: the allowed-filter list in BUILD now admits unsharp, eq and the dissolve blend, for this grade and nothing else. Without that the text would forbid the grade in the same section that requires it. Reversible in one line if he wants the list left alone.
```
