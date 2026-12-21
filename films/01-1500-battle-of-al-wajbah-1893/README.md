# Al Wajbah 1893 (01-1500-battle-of-al-wajbah-1893): PuppetCast film files

Qatar and Gulf history, 16:9, ~10.3 min (estimate at 2 words a second; the real voice sets the length).
Script: scripts/2027-01-15/01-1500-battle-of-al-wajbah-1893.md (20 scenes, 120 sentences, 1117 words, Shorts A-C from
scenes 10-11, 13 and 16, description with sources, thumbnail). Hook (frame 0): the Ottoman corvette Merrikh at dusk and,
on "prisoners", its dark hold with Sheikh Ahmed and the notables; then the desert fort and the old sheikh who refuses.
Then: Qatar, pearls and Al Bidda; Sheikh Jassim (born c. 1825, ruler from 18 Dec 1878, National Day); the Ottoman flag
(1871) and the kaymakam post (1872); taxes, 1882, the 1888 rival; resignation (Aug 1892); Mehmed Hafiz Pasha and about
200 men, the Merrikh (Feb 1893); Al Daayen and Al Wajbah; the terms and Sheikh Ahmed; 13-16 notables seized; the
10,000-lira offer refused; Yusuf Effendi's column (25 March); 3,000-4,000 men, about seven hours; Al Shaqab; the letters
to Kuwait seized; the ship shells Al Bidda (deaths told, never shown); the water cut; captives for safe passage to Hofuf;
losses from a British report; Abdul Hamid II's pardon and the pasha's removal; 1913, 1915, 1916, 1971; the fort today.
Files: qkit.tsx (this film's sets: Al Wajbah fort with round and square towers, the Al Bidda garrison fort with the
Ottoman flag and a white cloth, camels and horses with seated riders, 1890s rifles that flash, a well whose rope is cut,
water skins, a chest of liras, the Gulf map with Qatar lit, pins and routes), qshots.tsx (templates: Hold, Bay, Desert,
QBattle, Siege, QMapS, QProp, QTitle), shots.tsx + bbkit.tsx + fjkit.tsx + duwkit.tsx + zzkit.tsx (the Zanzibar kit
reused: Room, Card, Prop, Town; bbkit recast for 1893: numbers >= 0 are Ottoman soldiers in blue with red fezzes,
negative numbers Qatari men with ghutra and agal, plus jassim, ahmed, pasha, effendi, envoy, rival, scribe; zzkit's
warship and flag got an Ottoman flag 'ot'), Video.tsx (120 sentences, 136 shots, timed by part and cue word, so it follows
the real voice), project.json (20 sound beds and 89 effects, free, made in code), en_subtitles.txt (English line per
sentence, same order: no Gemini translation call needed), metadata.md.
Engine: two hats were added to the skill's Puppet (`fez`, `ghutra` with a black agal). They are in
skills/storybeyond-puppetcast/templates/remotion/src/engine/Puppet.tsx on main, so new_video.py copies them.
Checked in the cloud on an estimated (silent) timeline: two still passes (136 + 29 stills); fixed rider and ship size, cut-off date cards, empty cards before their word, gun smoke over faces, feet cut in tight desert shots, the tent pole through heads, map labels. No full render or motion gate (PC render.sh does it). No voice, no full render here:
the Gemini key and the Drive sign-in are only on the PC. Stills sheet (Fairoz's project files): story-beyond/long-al-wajbah-1893/.

Finish on the PC:
1. python3 tools/gemini_tts.py scripts/2027-01-15/01-1500-battle-of-al-wajbah-1893.md
2. python3 - <<'PY'   # English lines -> voice/<stem>/timeline_en.json (no Gemini call)
   import json; p='voice/01-1500-battle-of-al-wajbah-1893/'; tl=json.load(open(p+'timeline.json'))
   en=[l.strip() for l in open('films/01-1500-battle-of-al-wajbah-1893/en_subtitles.txt') if l.strip()]
   assert len(en)==len(tl['sentences']); o=dict(tl); o['sentences']=[{**s,'text':e} for s,e in zip(tl['sentences'],en)]
   json.dump(o,open(p+'timeline_en.json','w'),ensure_ascii=False)
   PY
3. python3 skills/storybeyond-puppetcast/scripts/new_video.py scripts/2027-01-15/01-1500-battle-of-al-wajbah-1893.md
4. cp films/01-1500-battle-of-al-wajbah-1893/{bbkit,duwkit,fjkit,shots,zzkit,qkit,qshots,Video}.tsx output/pc/01-1500-battle-of-al-wajbah-1893/remotion/src/film/
   cp films/01-1500-battle-of-al-wajbah-1893/project.json output/pc/01-1500-battle-of-al-wajbah-1893/
5. touch output/pc/01-1500-battle-of-al-wajbah-1893/.film-ready && tools/make_video.sh scripts/2027-01-15/01-1500-battle-of-al-wajbah-1893.md --render
   (render, flash + motion gates, subtitles, metadata, the three Shorts, thumbnail, Drive "Story Beyond/Pending upload")
6. Add it to PROGRESS.md after delivery. Never upload to YouTube from here.
