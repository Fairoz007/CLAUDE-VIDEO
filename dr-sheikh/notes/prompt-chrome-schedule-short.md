# Claude in Chrome prompt (short version, given to Fairoz 2026-12-27): edit and schedule every upload whose title is still a file name

Paste everything below the line into Claude in Chrome after each batch of uploads. Fill in MY SETTINGS.

---

Work in my Chrome. I am signed in to YouTube Studio (channel "The Masked Sheikh"), Gemini (gemini.google.com) and Google Drive.

WHICH VIDEOS
In YouTube Studio > Content (Videos tab and Shorts tab), find every video whose title is still a file name:
- long videos like "dr sheikh episode 34 the trial" (number after "episode" = episode number N)
- Shorts like "Ep 13   short 05 you missed" (first number = episode N, second number = short number K)
Work on all of them, however many there are. Never touch any other video.

WHERE THE TEXT IS
Google Drive, folder "Dr. Sheikh": for episode N open "upload-info-epNNN.txt" (NNN = 3 digits, e.g. upload-info-ep013.txt). It is in the episode's folder "Episode N - ..." or in "Dr. Sheikh / Pending upload / Upload info ...". It has TITLE, DESCRIPTION, TAGS, PINNED COMMENT, THUMBNAIL PROMPT and the list "Short 01 ... Short 12" with each Short's title. Use exactly that text.

LONG VIDEOS
Title, description and tags from the file. Thumbnail: new Gemini chat, attach "Dr. Sheikh / Pending upload / characters-for-gemini.jpg", paste the THUMBNAIL PROMPT, ask for one 16:9 image; if the characters do not match the sheet or there is wrong text, try again (max 3 times); download it and upload it as the custom thumbnail. Add to playlist "Season 1: The Last Heartbeat" (create once if missing).

SHORTS
Title: the line "Short KK" from the file. Description: Full episode: Dr. Sheikh Episode N, "<episode name>". Link in the pinned comment. Then a new line: #DrSheikh #animation #story #shorts. Tags: Dr. Sheikh, The Last Heartbeat, animated shorts, cartoon story. Set Related video to the full episode N if YouTube offers it. No thumbnail needed.

SCHEDULE (one episode per day)
Episode N goes on 8 Jan 2027 + (N - 16) days (Episode 7 = 30 Dec 2026, Episode 10 = 2 Jan 2027, Episode 16 = 8 Jan 2027, Episode 17 = 9 Jan 2027, Episode 30 = 22 Jan 2027, and so on), at the same time of day as my scheduled Episode 16.
Its Shorts go on the same day: Short K at (episode time + K hours).
If a date is already in the past, use the next free day after my last scheduled video instead and tell me.

FOR EACH VIDEO
Paste the details, language English, my "made for kids" answer, then Visibility > Schedule > Save, and check it says Scheduled.

MY SETTINGS
- Time zone: ____________
- Made for kids? (yes/no): ____________

RULES
- If a setting is empty, ask me first. Never guess "made for kids".
- First show me a table: current title, new title, date and time. Wait for my "yes".
- Never delete or re-upload a video. Do not change videos that are public, already scheduled, or already have a proper title.
- Use Schedule only. Never Publish now, never Public.
- If YouTube asks about altered/synthetic content, copyright or monetisation, stop and ask me.
- If a sign-in, payment or security check appears, stop and let me do it.
- At the end, list every video you changed with its new title and scheduled date, and anything you could not do.
