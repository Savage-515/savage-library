# Platforms and workflow — Savage Gaming library v6.7.2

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
