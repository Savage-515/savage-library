# بنية الفيديو كله

WHOLE-VIDEO STRUCTURE - THE MIDDLE IS WHERE THEY LEAVE

```
The best short on this channel ran 47 seconds and held 13 seconds on average. So most swipes happen in the first two seconds, and of the people who stayed, most still left inside the video. The hook decides whether they stop; the middle decides whether they stay; the end decides whether they comment or loop. Six rules for every format in production; where a format line contradicts one, the format line wins only if it names the rule it breaks.
1. A CHANGE EVERY 3 TO 5 SECONDS. A cut, a new kill, a new angle of the same action, a new on-screen element: something visible changes inside every 3 to 5 seconds. The one exception is a single continuous play whose own action is the change, and even there the action has to keep moving. A shot that holds past 5 seconds with nothing changing is a fault, and the ledger names it.
2. NO FILLER SECOND. Every second carries a visible event or a visible change. A second that exists only to reach a length is cut, and no reel is lengthened to hit a band: length follows the footage.
3. THE PEAK SITS IN THE LAST THIRD. The strongest kill, the reversal or the best moment lands between 60 and 90 percent of the runtime. Nothing comes after it except the payoff beat and the loop frame. A reel whose best moment is in its first third is rebuilt or dropped, not published.
4. THE LAST FRAME CUTS ONTO THE FIRST. The final cut returns to frame 0's composition for 0.3 to 0.4s, declared in the ledger, so the loop is seamless and the replay starts inside the action. On a single-crop reel the composition is the same at every frame by construction, so the rule is met by the fixed crop and the ledger says so; it never authorises replaying a source second in 1 KILLS or 2 BEST MOMENT, which have no repeat. Where a reel opens on a cold open, the seam is declared as a story loop rather than a frame match: the run ends on the second-to-last kill and frame 0 is the frame on which the last kill's banner first appears, with the teaser holding its 1.0s from there. The ledger records both timecodes and states that they are not the same composition. The longest gap is measured over the run, not across the cold open.
5. THE LONGEST GAP IS A CHECKED NUMBER. The ledger records the longest interval between visible events and its position in the reel. Anything over 2.0s has to be a stated part of the play or it is cut.
6. NOTHING IS RE-EXPLAINED. No second intro, no restating what the viewer already saw, no recap card.

AUDIO
The match's own game audio is the only continuous bed, and it is always safe. Mute the sting and the end card on the 16:9 formats; a vertical reel carries neither.
Music is allowed now, on one condition: the track comes from the platform's own licensed library, chosen inside that platform, and the same track is never carried to another platform. TikTok sound from TikTok, Instagram audio from Instagram, YouTube audio from the YouTube Audio Library, Facebook audio from the Facebook Sound Collection. Never a track from another app's library, never a downloaded track, never a CapCut library track.
Because of that, music is a publishing step, not a build step. The build exports each render with game audio only, and each platform gets its own bed at publish time, so one reel published to four platforms carries four different beds.
A sound effect only where the format names one, about 12 dB under the game audio, from the supplied file; absent, drop it and report. Record with the in-game music at zero; a recording that carries it is muted there or left out, and it is reported.
In the ffmpeg commands the match audio is carried by atrim and asetpts alone. No atempo, no loudnorm, no volume filter, no amix, no added audio input on a vertical reel: a reel has exactly one audio stream, taken from the match, at its original pitch. Format 18 has no match audio, so its master is silent and the platform's licensed track is the only bed.
```
