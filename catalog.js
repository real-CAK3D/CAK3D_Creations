/* CAK3D_Creations — shared build catalog.
   Single source of truth for the landing grid (index.html) and the per-app
   pages (app.html). Add a build once here and it shows up in both.
   Each project also carries a `th` theme {a,b} so its app page is coloured
   for the app it hosts. `wip: true` marks a build that's still in the
   workshop: it gets a WORK IN PROGRESS badge and its own tab. */
(function () {
  const R = 'https://github.com/real-CAK3D/';

  const PF = {
    web:     { l: 'Web',          c: '#5bc8b0' },
    android: { l: 'Android',      c: '#86efac' },
    windows: { l: 'Windows',      c: '#c0a978' },
    pi:      { l: 'Raspberry Pi', c: '#e0795f' },
    esp32:   { l: 'ESP32',        c: '#f0b429' },
    mac:     { l: 'macOS',        c: '#c7c9d1' },
    linux:   { l: 'Linux',        c: '#f2d16b' },
    discord: { l: 'Discord',      c: '#8b95f5' },
  };

  // 'wip' is a virtual tab: it lists every build flagged `wip`, whatever its category.
  const CATS = [
    { id: 'all',   l: 'All' },
    { id: 'rf',    l: 'RF & Sensing' },
    { id: 'tools', l: 'Field & Everyday' },
    { id: 'play',  l: 'Games & Pets' },
    { id: 'media', l: 'Music & Media' },
    { id: 'world', l: '3D & Sim' },
    { id: 'wip',   l: 'In the Workshop' },
  ];

  const CATMAP = {
    'Flocked Up': 'rf', 'Flying Flocks': 'rf', 'What the Flock!': 'rf', 'MaurCAK3D': 'rf', 'wtBLEep': 'rf', 'Spac3-Gh0st': 'rf', 'Hu-Motian': 'rf', 'CAK3Dvision': 'rf', 'CAK3Dmap': 'rf',
    'Shelf & Stock': 'tools', 'Home Inventory': 'tools', 'MapPI3': 'tools', 'TorqueClock': 'tools', 'GTA-Watch': 'tools', 'Cell-u-Lure': 'tools', 'Arachnotes': 'tools', 'AlarmMEing': 'tools', 'CAK3D-AOD': 'tools', 'FoldDesk': 'tools', 'CAK3D360': 'tools',
    'Scanimal': 'play', 'Pokédex': 'play', 'CYD Buddy': 'play', 'ZeeT Chat': 'play', 'Frosted Triggers': 'play',
    'Foldman': 'media', 'Classipod': 'media', 'NostalgiaVue': 'media', 'The Corner Chronicle': 'media',
    'Platform of Things': 'world', 'CAK3Dhole': 'world', 'theZen': 'world', 'Tiny Truck': 'world', '3D PC': 'world', 'NeuroLab': 'world', 'CAK3D Build': 'world', 'CAK3D Portal': 'world',
    'CAK3D-Creations Shop': 'tools', 'Onstell': 'tools', 'CAK3DBot': 'tools', 'Inventory App': 'tools',
    'Sullivan Connect': 'tools', 'Sullivan Connect App': 'tools',
  };

  const PROJECTS = [
    { name: 'Flocked Up', k: 'SUB-GHZ · FIRMWARE', pf: ['esp32'], th: { a: '#b24bff', b: '#ff5470' }, motif: 'crow',
      desc: 'Crow-themed standalone Flipper-style firmware for the LilyGo T-Embed CC1101 Plus — sub-GHz, Wi-Fi, BLE, NFC and IR with a fluid pixel-art crow, part of the Flying Flocks fleet.',
      use: 'Flash it to a T-Embed (standalone) or drop the app image on the SD card for bmorcelli’s Launcher, then drive the crow menu with the encoder — scan, decode, replay and script sub-GHz, all in your hand.',
      feats: ['<b>CC1101 sub-GHz</b> — scan + decode (TPMS, weather, PT2262/EV1527 remotes), a 433 + full-band waterfall, and an interactive free-tune dial', '<b>Capture replay + .fu scripts</b> — play Flipper .sub/.ir, run macros, import from a drop folder (no RF jamming — refused by design)', '<b>Wi-Fi + BLE recon</b> feeding the Flying Flocks app, plus a Wi-Fi clock & weather pull', '<b>NFC (PN532) + IR</b> read / send, a live health heartbeat over BLE & USB, and an Authorize-gated BadUSB runner', '<b>SD browser + animated pixel-art crow UI</b> under bmorcelli’s Launcher'],
      long: 'Flocked Up turns the LilyGo T-Embed CC1101 Plus into a pocket signals bench with attitude. It speaks the whole Biscuit fleet protocol, so it drops onto the Flying Flocks map like any board — but it also stands completely on its own, driven by the rotary encoder through a crow-themed menu with a living, Flipper-dolphin-style mascot. The firmware is built-only and flashed by you; every transmit path is gated behind an on-device Authorize screen, and RF jamming is refused outright.',
      links: [{ t: 'Flash / Download', u: 'flash.html', go: 1 }, { t: 'Release', u: R + 'FlockedUp/releases/latest' }, { t: 'Source', u: R + 'FlockedUp' }] },

    { name: 'Flying Flocks', k: 'WARDRIVE · RF', pf: ['android', 'esp32'], th: { a: '#e8a838', b: '#5cb4e8' }, motif: 'crow',
      desc: 'Drive and the invisible lights up — Wi-Fi, Bluetooth, sub-GHz, cameras, mesh and aircraft, mapped live and scored. Runs on a fleet of ESP32-C5 "Biscuit" boards or just the phone.',
      use: 'Grab the phone (and a Biscuit board if you have one), start a scan, and drive. The RF around you drops onto a live map you can share, score and come back to.',
      feats: ['<b>Multi-band wardriving</b> — Wi-Fi APs & stations, Bluetooth/BLE, sub-GHz and plate cameras, all geo-tagged', '<b>ESP32-C5 "Biscuit" fleet</b> or phone-only — external boards feed the same map over USB', '<b>Fleet Health + triangulation</b> — per-board telemetry and a signal heard by two boards points at where it is', '<b>Live online layer</b> — sightings sync to a shared map with leaderboards and territory', '<b>ESP Marauder support</b> — plug one in over USB and its scans plot straight onto your map'],
      long: 'Flying Flocks is the home base for the whole fleet. The phone alone already wardrives Wi-Fi and Bluetooth; add one or more ESP32-C5 "Biscuit" boards (or the Flocked Up T-Embed) and every radio streams onto one shared, scored, living map. It is built to make the field a game — leaderboards, territory and badges — while quietly being a serious multi-band sensing platform.',
      links: [{ t: 'Download APK', u: R + 'FlyingFlocks/releases/latest', go: 1, apk: 1 }, { t: 'Source', u: R + 'FlyingFlocks' }] },

    { name: 'Shelf & Stock', k: 'KITCHEN · INVENTORY', pf: ['web', 'android'], th: { a: '#c9a24a', b: '#8a5a35' }, motif: 'kitchen',
      desc: 'Your whole kitchen in your pocket — every cabinet, the fridge and the garage, a smart shopping list, meal planning, and recipes from what you already have.',
      use: 'Log what you own once, then shop, cook and plan from it. "What can I make tonight?" is answered from the shelves you actually have.',
      feats: ['<b>Room-by-room inventory</b> — cabinets, fridge, freezer and garage laid out like your real kitchen', '<b>Tote, your talking helper</b> — “ate 2 eggs, need bread” and it is done, with undo', '<b>Smart shopping list</b> that learns how fast things go', '<b>Two-week meal plans</b> and step-by-step cooking read out loud', '<b>Recipes from the web</b> or from what is already in stock', '<b>Phone or browser</b> — same data on either'],
      links: [{ t: 'Open', u: 'https://shelfandstock.vercel.app', go: 1 }, { t: 'APK', u: R + 'ShelfandStock/releases/latest', apk: 1 }, { t: 'Source', u: R + 'ShelfandStock' }] },

    { name: 'Home Inventory', k: 'FAMILY · STORAGE', pf: ['web', 'android'], th: { a: '#4f9dff', b: '#b98a5a' }, motif: 'kitchen',
      desc: 'Find any box on the shelf: photograph the whole storage wall, then "blender → Section 7 › Box 41" and it lights up on a map of the shelves.',
      use: 'Packing a garage or a storage unit? Photograph the wall, tag what is in each box, and never dig through totes again — just search and it points you right at it.',
      feats: ['<b>Photo-mapped shelving</b> — your real storage wall becomes a clickable map', '<b>Search any item</b> → it highlights the exact section and box', '<b>Box-level contents</b> so nothing gets lost in a tote', '<b>Shared across the family</b> on web or Android'],
      links: [{ t: 'Open', u: 'https://home-inventory-37.vercel.app', go: 1 }, { t: 'APK', u: R + 'HomeInventory/releases/latest', apk: 1 }, { t: 'Source', u: R + 'HomeInventory' }] },

    { name: 'MapPI3', k: 'TRAIL · NAV', pf: ['android', 'web', 'pi'], th: { a: '#6f8f48', b: '#e3c77d' }, motif: 'forest',
      desc: 'A phone-first trail companion — plan, launch and navigate hikes with offline route packs and OSM trail geometry, headed for a Raspberry Pi field kit.',
      use: 'Plan a hike at home, download the route pack, and follow it on the trail with no signal — then take it into a dedicated Pi field unit.',
      feats: ['<b>Offline route packs</b> — the whole hike cached before you lose signal', '<b>Real OSM trail geometry</b>, not just roads', '<b>Plan → launch → navigate</b> in one flow', '<b>Raspberry Pi field kit</b> on the roadmap'],
      links: [{ t: 'APK', u: R + 'MapPI3/releases/latest', go: 1, apk: 1 }, { t: 'Source', u: R + 'MapPI3' }] },

    { name: 'What the Flock!', k: 'SURVEILLANCE · DETECT', pf: ['android', 'web', 'esp32'], th: { a: '#a855f7', b: '#a3e635' }, motif: 'crow',
      desc: 'Spot Flock Safety plate cameras on the road — detector firmware on a XIAO ESP32-S3 plus a phone app with camera-aware navigation.',
      use: 'Mount the detector, drive, and the app flags Flock plate-reader cameras as you approach them — mapped and camera-aware on your route.',
      feats: ['<b>XIAO ESP32-S3 detector</b> firmware sniffs for the cameras', '<b>Camera-aware navigation</b> in the companion app', '<b>Mapped sightings</b> you can review and share', '<b>Phone, web or board</b> — use what you have'],
      links: [{ t: 'APK', u: R + 'WhatTheFlock/releases/latest', go: 1, apk: 1 }, { t: 'Source', u: R + 'WhatTheFlock' }] },

    { name: 'MaurCAK3D', k: 'WI-FI RECON · FIRMWARE', pf: ['esp32'], th: { a: '#5bc8b0', b: '#b24bff' }, motif: 'crow',
      desc: 'An ESP32 Marauder fork for the XIAO ESP32-C5 that joins the Flying Flocks fleet over BLE — Wi-Fi recon that streams straight onto your map, no cable.',
      use: 'Flash it to a XIAO ESP32-C5 and its Wi-Fi scans and telemetry stream over BLE into the Flying Flocks app like any Biscuit board — tether it over USB or leave it wireless.',
      feats: ['<b>ESP32 Marauder</b> Wi-Fi recon — scan APs & stations, probe/packet sniff — on a XIAO ESP32-C5', '<b>Biscuit BLE bridge</b> — joins the Flying Flocks fleet wirelessly, its scans plot straight onto the map', '<b>DATA:HEALTH telemetry</b> — live heap, uptime and status in the app\'s Fleet Health view', '<b>USB or BLE</b> — the same newline protocol over a cable or over the air'],
      long: 'MaurCAK3D is the Flying Flocks fleet\'s take on the ESP32 Marauder: justcallmekoko\'s Wi-Fi recon firmware with a Biscuit bridge grafted on, so a XIAO ESP32-C5 running it shows up in the app over BLE exactly like a Biscuit board and streams its scans onto the shared map. Built with -DBISCUIT_BRIDGE, it mirrors the same line protocol over USB-CDC and BLE.',
      links: [{ t: 'Flash / Download', u: 'flash.html', go: 1 }, { t: 'Release', u: R + 'MaurCAK3D/releases/latest' }, { t: 'Source', u: R + 'MaurCAK3D' }, { t: 'Upstream', u: 'https://github.com/justcallmekoko/ESP32Marauder' }] },

    { name: 'wtBLEep', k: 'DUAL-BAND · SUB-GHZ NODE', pf: ['esp32'], th: { a: '#4fd1ff', b: '#ffb347' }, motif: 'crow',
      desc: 'A dual-band Wi-Fi + sub-GHz sensor node for the Flying Flocks fleet — a XIAO ESP32-C5 with a CC1101 that sees the 5 GHz networks other boards miss and listens across 315–915 MHz.',
      use: 'Flash it to a XIAO ESP32-C5 wired to a CC1101 and it shows up in the Flying Flocks app as "wtBLEep". Drive it over BLE or a USB cable, and its scans land on your map with the rest of the fleet.',
      feats: ['<b>Dual-band Wi-Fi scan</b> — 2.4 and 5 GHz access points', '<b>Sub-GHz sweep</b> across 315, 433, 868 and 915 MHz for band activity on the map', '<b>Raw decode</b> of tyre sensors, 433 MHz weather stations and keyfobs', '<b>BLE or USB</b> — speaks the Biscuit protocol both ways, so it joins the fleet like any board', 'Optional replay build, <b>your own devices only</b> — the app confirms ownership first'],
      long: 'wtBLEep is one board doing three jobs every sweep: a dual-band Wi-Fi scan that feeds the 5 GHz access points the 2.4 GHz-only boards can\'t see, an RSSI sweep of the sub-GHz bands, and raw decoding of tyre sensors, weather stations and remotes through the CC1101\'s data line. It advertises as wtBLEep and mirrors the same line protocol over USB serial, so the Flying Flocks app can run it wirelessly or tethered. It has no status LED; a dark board is normal.',
      links: [{ t: 'Flash / Download', u: 'flash.html', go: 1 }, { t: 'Release', u: R + 'wtBLEep/releases/latest' }, { t: 'Source', u: R + 'wtBLEep' }] },

    { name: 'Foldman', k: 'FOLDABLE · MUSIC', pf: ['android'], th: { a: '#f0722b', b: '#c4501a' }, motif: 'tech',
      desc: 'A walkman for the Galaxy Z Fold — folded it\'s a portable cassette player, unfolded it lays down into a deck with real latching keys and VU needles. Free radio, podcasts, YouTube audio and Spotify, six skins. A fork of deveshrai\'s Foldman.',
      use: 'A music player that uses the fold: pocket it closed as a walkman, open it flat as a tape deck. Free YouTube, podcasts, radio and Spotify, six skins.',
      feats: ['<b>Fold-aware UI</b> — cassette player closed, full deck open', '<b>Real latching transport keys</b> and live VU needles', '<b>Free YouTube, podcasts, radio & Spotify</b> sources — YouTube keeps playing with the screen off', '<b>Sleep timer, speed, EQ & bass boost</b>', '<b>Six skins</b>; a fork of deveshrai\'s Foldman'],
      links: [{ t: 'Download APK', u: R + 'Foldman/releases/latest', go: 1, apk: 1 }, { t: 'Source', u: R + 'Foldman' }, { t: 'Original', u: 'https://github.com/deveshrai/Foldman' }] },

    { name: 'Classipod', k: 'CLICK WHEEL · MUSIC', pf: ['android'], th: { a: '#cfd6dd', b: '#5bc8ff' }, motif: 'tech',
      desc: 'The classic click-wheel music player on your phone — spin to scroll, Cover Flow, your own library — now with a free Online menu: radio, podcasts, YouTube audio and Spotify control. A fork of Aditya R\'s Classipod.',
      use: 'Your music on a spinning click wheel, plus free internet radio, podcasts, YouTube audio with the screen off, and click-wheel control of Spotify.',
      feats: ['<b>Click wheel</b> navigation, Cover Flow and your local library', '<b>Online menu</b> — free radio, podcasts and YouTube audio (keeps playing with the screen off)', '<b>Spotify & any app</b> — play, pause and skip from the wheel', 'This product includes software developed by Aditya R.'],
      links: [{ t: 'Download APK', u: R + 'Classipod/releases/latest', go: 1, apk: 1 }, { t: 'Source', u: R + 'Classipod' }, { t: 'Original', u: 'https://github.com/adeeteya/Classipod' }] },

    { name: 'GTA-Watch', k: 'WEARABLE · FIRMWARE', pf: ['esp32', 'android'], th: { a: '#72cc72', b: '#a64cf2' }, motif: 'tech',
      desc: 'A GTA-style minimap and turn-by-turn watch on an ESP32-S3 AMOLED, with an Android companion app.',
      use: 'Wear it and get a game-style minimap on your wrist — turn-by-turn directions fed from your phone, rendered like a GTA HUD.',
      feats: ['<b>GTA-style minimap</b> on an ESP32-S3 AMOLED watch', '<b>Turn-by-turn</b> directions on the wrist', '<b>Android companion</b> app feeds the route', '<b>Open firmware</b> you can flash yourself'],
      links: [{ t: 'Download', u: R + 'ESP-Watch/releases/latest', go: 1 }, { t: 'Source', u: R + 'ESP-Watch' }] },

    { name: 'Hu-Motian', k: 'SENSOR · 3D', pf: ['web', 'esp32'], th: { a: '#3987e5', b: '#bfe9ff' }, motif: 'ghost',
      desc: 'A human radar: an ESP32 + 24 GHz mmWave sensor with a live 3D room where jointed figures walk, sit and lie down where it senses you.',
      use: 'Point a mmWave sensor at a room and watch a live 3D twin — figures stand, sit and lie down where real people are, no camera involved.',
      feats: ['<b>24 GHz mmWave</b> presence sensing on an ESP32', '<b>Live 3D room</b> in the browser', '<b>Jointed figures</b> that walk, sit and lie down', '<b>Camera-free</b> — motion, not video'],
      links: [{ t: 'Open', u: 'https://hu-motian.vercel.app', go: 1 }, { t: 'Firmware', u: R + 'Hu-Motian/releases/latest' }, { t: 'Source', u: R + 'Hu-Motian' }] },

    { name: 'CAK3Dvision', k: 'GLOBE · SPATIAL INTEL', pf: ['web', 'windows'], th: { a: '#4fe3ff', b: '#f0a63c' }, motif: 'space',
      desc: 'A spy-satellite view of the planet with real data — flights, ships, satellites, weather, quakes and public cameras on a photorealistic 3D globe. CAK3D\'s home-hosted build of God\'s Eye View.',
      use: 'Runs on the home PC and opens on the phone over a private Tailscale link: click any plane, ship or satellite to track it, flip on FLIR or night vision, or ask the globe a question out loud.',
      feats: ['<b>Live layers</b> — flights, ships, satellites, weather radar, quakes, fires and public cameras', '<b>Click-to-track</b> anything, ride along in cockpit view, and reskin the world as FLIR, NVG or CRT', '<b>SDR support</b> — plot what your own radio picks up', '<b>Phone access over Tailscale</b> with private HTTPS, mic and voice included', '<b>API usage dashboard</b> with daily and monthly caps that hard-stop calls before they get billed', '<b>Windows launcher</b> — Start / Stop desktop icons, no console window'],
      long: 'CAK3Dvision is CAK3D\'s build of God\'s Eye View, the open-source live 3D globe that fuses public signals (flight transponders, ship beacons, orbital data, weather and public cameras) into one explorable picture. This build is set up to live on a home PC and be used from a phone: private HTTPS over Tailscale, a usage dashboard that keeps every API key under its quota, and one-click Windows start and stop icons. God\'s Eye View is a trademark of Metaversity LLC; this build is based on bilawalsidhu/gods-eye-view.',
      links: [{ t: 'Release', u: R + 'CAK3Dvision/releases/latest', go: 1 }, { t: 'Original', u: 'https://github.com/bilawalsidhu/gods-eye-view' }, { t: 'Source', u: R + 'CAK3Dvision' }] },

    { name: 'CAK3Dmap', k: 'THREAT MAP · OSINT', pf: ['web'], th: { a: '#ff4d4d', b: '#4d9fff' }, motif: 'threat',
      desc: 'A live world map of breaking events — conflicts, protests and disasters plotted as they happen, colour-coded by threat level, with country intel and military bases one click away.',
      use: 'Open the map and watch the world update: filter the event feed, click any country for its current and historical conflicts, toggle the heatmap, or let auto-pan sweep the globe.',
      feats: ['<b>Real-time events</b> plotted on a dark Mapbox map with threat-level colours', '<b>Event feed</b> filtered by category and threat level, with clustering and a heatmap', '<b>Country intel</b> — current and historical conflicts with cited sources', '<b>Military bases layer</b> — US and NATO installations worldwide', '<b>Intel dossiers</b> and keyword or region alerts', '<b>Auto-pan</b> across the globe'],
      long: 'CAK3Dmap is an open-source intelligence command center: a real-time map of security events, geopolitical developments and threat indicators. Click a country for its conflict history and what is happening now, research any actor into a dossier, and set alerts for the regions and keywords you care about. It is CAK3D\'s deployment of the open-source Global Threat Map by unicodeveloper.',
      links: [{ t: 'Open', u: 'https://cak3dmap.vercel.app', go: 1 }, { t: 'Source', u: R + 'CAK3Dmap' }] },

    { name: 'NostalgiaVue', k: 'RETRO · MEDIA', pf: ['web', 'windows'], th: { a: '#63ff6e', b: '#ffd23f' }, motif: 'tv',
      desc: 'A 1980s–2000s TV set in your browser — remote, channel guide, static and 770+ channels surfing archive.org, YouTube and your own clips.',
      use: 'Flip on a retro TV and channel-surf — 770+ channels of archive footage, YouTube and your own clips, complete with static between them.',
      feats: ['<b>770+ channels</b> from archive.org, YouTube and your clips', '<b>Working remote</b> and channel guide', '<b>Static & tuning</b> between channels for the full effect', '<b>Browser or Windows app</b>'],
      links: [{ t: 'Watch', u: 'https://nostalgiavue.vercel.app', go: 1 }, { t: 'Windows app', u: R + 'NostalgiaVue/releases/latest' }, { t: 'Source', u: R + 'NostalgiaVue' }] },

    { name: 'Spac3-Gh0st', k: 'RASPBERRY PI · RF', pf: ['pi', 'web'], th: { a: '#27c93f', b: '#ffbd2e' }, motif: 'space',
      desc: 'A windowed Pi hacker-companion with a Pwnagotchi-style face — passive Wi-Fi/BT/LAN awareness and a 10-theme glass dashboard for your own lab.',
      use: 'Sit a Pi on your bench and let it watch your own lab — a friendly face reacts to the Wi-Fi/BT/LAN around it on a glass dashboard.',
      feats: ['<b>Pwnagotchi-style face</b> that reacts to the airwaves', '<b>Passive</b> Wi-Fi / BT / LAN awareness', '<b>10-theme glass dashboard</b>', '<b>Your own lab only</b> — passive, not an attack tool'],
      links: [{ t: 'Release', u: R + 'Spac3-Gh0st/releases/latest', go: 1 }, { t: 'Source', u: R + 'Spac3-Gh0st' }] },

    { name: 'TorqueClock', k: 'SHOP · TIMER', pf: ['android', 'web'], th: { a: '#ff7a18', b: '#ffc24d' }, motif: 'clock',
      desc: 'A phone-first mechanic shift and job timer — clock jobs, tally the day, and keep the shop running on time.',
      use: 'Clock on to a job, clock off when it is done, and the app tallies your day — built for a mechanic\'s shift, not an office timesheet.',
      feats: ['<b>Per-job timers</b> you start and stop on the phone', '<b>Daily tally</b> of hours and jobs', '<b>Shift tracking</b> for the shop', '<b>Phone-first</b>, works in the browser too'],
      links: [{ t: 'APK', u: R + 'Torque-Timer/releases/latest', go: 1, apk: 1 }, { t: 'Source', u: R + 'Torque-Timer' }] },

    { name: 'Arachnotes', k: 'STUDY · READER', pf: ['android', 'web'], th: { a: '#f3d27a', b: '#c8473f' }, motif: 'spider',
      desc: 'Give it any text and an animated spider crawls it keyword by keyword, sorts the keywords into topics, and spins it into a study guide, flashcards, a keyword map and cited notes.',
      use: 'Paste text or open a web page, PDF, EPUB, Office file or a photo of a page. Watch the spider crawl it, then study from the guide, flashcards, map and timeline it builds, all with numbered citations.',
      feats: ['<b>Reads almost anything</b> — web pages, PDFs, EPUBs, Office files, subtitles, code and photos of pages', '<b>Topics and keywords</b> sorted live by the spider, with how sure it is', '<b>Study material</b> — study guide, spaced-repetition flashcards, keyword map, timeline and outline', '<b>Real citations</b> in APA, MLA or Chicago, plus Zotero and BibTeX export', '<b>Ask the text</b> questions, with an optional AI — including a free one that runs on your device', '<b>Code reader</b> that maps every function and variable as a spider web', '<b>No accounts</b> — move crawls between devices with a code'],
      long: 'Arachnotes is a reading and study app for Android and the web. Its spider is drawn and animated in code: it walks on eight legs, spins threads between keywords, wraps finished topics into egg sacs, hunts flies and spins a web in the corner when it is bored. Keyword finding, topics, the map and citations all run on the device; an AI is only used for written summaries and answers, and you choose which one. Every reading and study feature is free, with extra spider looks in the Android store.',
      links: [{ t: 'Visit website', u: 'https://arachnotes-web.vercel.app', go: 1 }, { t: 'Source', u: R + 'CAK3D-Crawler' }] },

    { name: 'Cell-u-Lure', k: 'REMOTE · SCREEN SHARE', pf: ['android'], th: { a: '#2fbf71', b: '#2d5bd7' }, motif: 'tech',
      desc: 'See and control any of your linked Android phones from any other — a floating bubble opens a live view of another phone, and you can tap, swipe and type on it.',
      use: 'Make one phone the Primary and link the others with a one-time code. From then on, tap the floating bubble, pick a phone, and you are looking at its screen — on the same Wi-Fi, over Tailscale, or across mobile data.',
      feats: ['<b>Floating widget</b> over any app — drag it, open it, or hide it until you need it', '<b>Any phone views any phone</b> — pick which one when you have several linked', '<b>Remote control</b> — tap, swipe, type, Back, Home and Recents on the other phone', '<b>One-time pairing codes</b>, with every link end-to-end encrypted', '<b>Works anywhere</b> — same Wi-Fi, Tailscale or mobile data, and picks the fastest route itself'],
      long: 'Cell-u-Lure links a set of Android phones into one group. One phone is the Primary and hands out six-character pairing codes, each working a single time. Once linked, any phone can open a live view of any other from a floating bubble and control it with taps, swipes, keys and typing. Sharing is always visible on the shared phone and can be switched off there at any time; Android asks for a "Start now" tap the first time sharing is turned on. The video goes directly between the phones whenever it can, over the local network, Tailscale or the internet.',
      links: [{ t: 'Download APK', u: R + 'Cell-u-Lure/releases/latest', go: 1, apk: 1 }, { t: 'Source', u: R + 'Cell-u-Lure' }] },

    { name: 'Platform of Things', k: '3D · PORTFOLIO', pf: ['web'], th: { a: '#8fbf6a', b: '#e9b949' }, motif: 'mc',
      desc: "A first-person 3D portfolio world — walk through CAK3D's bots, servers, apps, the garage and the trail, each its own little place.",
      use: 'Instead of a list of links, walk through CAK3D\'s work in first person — each project is a place you can visit in a little 3D world.',
      feats: ['<b>First-person 3D</b> portfolio you walk around', '<b>Each build is a place</b> — bots, servers, apps, garage, trail', '<b>Runs in any browser</b>', '<b>A playful front door</b> to everything else here'],
      links: [{ t: 'Enter', u: 'https://real-cak3d.github.io/platform-of-things/', go: 1 }, { t: 'Source', u: R + 'platform-of-things' }] },

    { name: 'Tiny Truck', k: '3D · DRIVING', pf: ['web'], th: { a: '#ff87a2', b: '#d5ff95' }, motif: 'truck',
      desc: "Drive a little truck around a 3D world of CAK3D's work — physics, dust, and big name-letters in the landing zone.",
      use: 'Drop into a 3D sandbox and drive a little truck around CAK3D\'s world — real physics, kicked-up dust and giant name-letters to explore.',
      feats: ['<b>Drivable truck</b> with real physics and dust', '<b>3D world</b> built around CAK3D\'s projects', '<b>Big name-letters</b> in the landing zone', '<b>Browser, no install</b>'],
      links: [{ t: 'Drive', u: 'https://cak3d-truck.vercel.app', go: 1 }, { t: 'Source', u: R + 'tiny-truck' }] },

    { name: '3D PC', k: '3D · INTERACTIVE', pf: ['web'], th: { a: '#3d8bff', b: '#5bff8a' }, motif: 'computer',
      desc: 'An explorable 3D computer — boot it up, sit at the desk and poke around the machine.',
      use: 'Sit down at a virtual desk, power on the machine and poke around — an explorable 3D computer you can actually boot and use.',
      feats: ['<b>Explorable 3D desk</b> and machine', '<b>Boot it up</b> and interact', '<b>A fun take</b> on a computer you can walk into', '<b>Browser-based</b>'],
      links: [{ t: 'Open', u: 'https://cak3d-pc.vercel.app', go: 1 }, { t: 'Source', u: R + '3D-PC' }] },

    { name: 'CAK3Dhole', k: 'NOTES · 3D MAP', pf: ['web', 'windows', 'mac', 'linux'], th: { a: '#ffb45c', b: '#8b7bff' }, motif: 'blackhole',
      desc: 'Your notes as a galaxy — a black hole sits in the middle, every note orbits it as a star, and light bends around it. Runs on your GPU, fully on your computer.',
      use: 'Open the live map, drag to spin it, scroll to zoom and click a star to read the note. Point it at your own Markdown folder or Obsidian vault to see your whole second brain as one black hole.',
      feats: ['<b>3D black hole</b> with real-looking light bending, drawn on the GPU', '<b>Every note is a star</b> — click one to read it', '<b>Obsidian plugin</b> that opens your vault in its own tab (Windows, Mac and Linux)', '<b>Any notes folder</b> becomes a single HTML file you can open in a browser', '<b>Private</b> — no server, no tracking, no network requests'],
      long: 'CAK3Dhole turns a pile of notes into a place you can fly around. It reads a folder of Markdown files or an Obsidian vault, places each note as a star in orbit, and renders the black hole and its lensed light live on the GPU. It is only the view: no note-taking, AI or sync built in, and nothing leaves your computer. It is CAK3D\'s copy of Second Brain Black Hole by williamwasen (MIT).',
      links: [{ t: 'Open', u: 'https://cak3dhole.vercel.app', go: 1 }, { t: 'Source', u: R + 'CAK3Dhole' }] },

    { name: 'theZen', k: 'ZEN GARDEN · 3D', pf: ['web'], th: { a: '#d9c7a3', b: '#e8908a' }, motif: 'zen',
      desc: 'A 3D zen garden for your phone — rake real-feeling sand with your finger, arrange bonsai, stones, bridges and lanterns, and read the day\'s quotes carved into stone.',
      use: 'Rake with one finger, turn and zoom with two. Press and hold to pick pieces up, tap a quote stone to read it, and switch between day, dusk and night as the music plays along.',
      feats: ['<b>Live sand</b> that grooves, ridges and slumps like the real thing', '<b>34 Blender-built pieces</b> — bonsai, rocks, torii, bridges, lanterns, koi, cranes and more', '<b>Quote stones</b> carved with the day\'s uplifting quotes', '<b>Day, dusk and night</b> plus four seasons — petals, leaves and snow', '<b>Generative music</b> with koto plucks, a singing bowl and sand that sounds like your rake', '<b>Saves on your device</b> — your layout and sand stay put'],
      long: 'theZen is a pocket zen garden built with three.js. The sand is a live heightfield: every tine digs a groove, pushes grains into ridges, and steep slopes slump back, and the sand re-rakes itself in rings around anything you place. Pieces come from a Blender-built library of 34 models, with 4 trays, 3 scenes and 5 rakes. Lighting, seasons and generative music set the mood, and everything is saved on your device.',
      links: [{ t: 'Open', u: 'https://thezen.vercel.app', go: 1 }, { t: 'Source', u: R + 'Zen-G' }] },

    { name: 'The Corner Chronicle', k: 'NEWS · PWA', pf: ['web'], th: { a: '#e07a24', b: '#9c2a1c' }, motif: 'news',
      desc: 'A newsstand on your home screen — every paper on the rack with its own cover and an unread badge, ringing when a new issue lands.',
      use: 'Add it to your home screen and it becomes a newsstand — each paper on the rack with its own cover, badging and ringing when a fresh issue drops.',
      feats: ['<b>Newsstand rack</b> — every paper with its own cover', '<b>Unread badges</b> so you see what is new at a glance', '<b>Rings</b> when a new issue lands', '<b>Installable PWA</b> on your home screen'],
      links: [{ t: 'Source', u: R + 'NewsStand' }] },

    { name: 'NeuroLab', k: 'DASHBOARD · SIM', pf: ['web'], th: { a: '#39d98a', b: '#8cd211' }, motif: 'weed',
      desc: 'A browser mission-control dashboard for a living clean-room facility simulation — persistent state and live snapshots.',
      use: 'Run a living clean-room facility from a mission-control screen — the sim keeps ticking and the dashboard shows live, persistent state.',
      feats: ['<b>Mission-control dashboard</b> for a facility sim', '<b>Living simulation</b> that keeps running', '<b>Persistent state</b> and live snapshots', '<b>Browser-based</b>'],
      links: [{ t: 'Source', u: R + 'NeuroLab' }] },

    { name: 'Scanimal', k: 'POCKET PET · SCANNER', pf: ['android'], th: { a: '#7ee081', b: '#ffb347' }, motif: 'dots',
      desc: 'A tamagotchi-style pocket buddy you raise by scanning the world — feed it barcodes, QR codes and NFC tags, take it on walks, and let it sniff Wi-Fi, Bluetooth and cell towers on a pulsing radar.',
      use: 'Hatch an egg, pick a species, and raise it from baby to elder by scanning everyday things and walking with it. No account, no AI service — everything lives on your phone.',
      feats: ['<b>Feed it by scanning</b> — every barcode, QR code, shipping label, ticket or NFC tag is a food with its own rarity and trait', '<b>11 species</b> with random colours, patterns and personalities', '<b>Walks + GPS</b> — distance, steps and pace, plus a Wi-Fi / Bluetooth / cell radar and satellite stargazing', '<b>Full life sim</b> — vitals, sickness, lives, generations and 85 achievements', '<b>Meets other Scanimals</b> nearby and talks back with a rule-based phrase brain'],
      long: 'Scanimal is a pocket buddy for Android, raised by scanning the world around you. It grows from Baby to Elder at one buddy-year per real day, gets hungry, sick and bored, and remembers what you told it about yourself. Feeding happens through the camera and NFC, walks count toward its fitness, and a radar shows the signals around you. It works offline, needs no account, and updates itself.',
      links: [{ t: 'Download APK', u: R + 'Scanimal/releases/latest', go: 1, apk: 1 }, { t: 'Source', u: R + 'Scanimal' }] },

    { name: 'Pokédex', k: 'REAL-WORLD · CATCH', pf: ['android', 'web'], th: { a: '#e3350d', b: '#3b4cca' }, motif: 'dots',
      desc: 'A real-life Kanto-style Pokédex for your phone — walk a real map to find and catch all 1025 Pokémon, scan them in AR, and raise your buddy TamaPoke-style.',
      use: 'Open it and you are holding a Pokédex: Pokémon spawn on the map around you, the camera finds them in AR, and everything you catch can be raised on the PET screen.',
      feats: ['<b>All 1025 Pokémon</b> (Gen 1–9) in the dex and in the wild', '<b>Real map</b> with spawns and stops — walk within 80 m to catch', '<b>AR camera</b> that places Pokémon at their real compass bearing', '<b>TamaPoke pet mode</b> — feed, train, clean and evolve your buddy', '<b>Game Boy mode</b> for your own ROMs, with a two-way save link to the dex'],
      long: 'Pokédex turns your phone into a Kanto-style Pokédex that works in the real world. A map spawns Pokémon and item stops around you, an AR camera shows them at their real bearing, and every catch or hatch fills in the national dex. Your buddy lives on the PET screen, and a built-in Game Boy mode can read your own Red/Blue/Gold saves and bring your party into the dex.',
      links: [{ t: 'Download APK', u: R + 'Pokedex/releases/latest', go: 1, apk: 1 }, { t: 'Source', u: R + 'Pokedex' }] },

    { name: 'ZeeT Chat', k: 'HANGOUTS · VIDEO + VOICE', pf: ['web'], th: { a: '#8b5cf6', b: '#ec4899' }, motif: 'chat',
      desc: 'Hang out with your friends — video and voice rooms, private chats and a group wall, plus study, workout and game sessions together.',
      use: 'Make a room, pick a mode (study, workout, gaming or chill) and share the code or QR. Friends jump in for video or voice, and everything you do together earns XP, points and badges.',
      feats: ['<b>Video + voice rooms</b> with screen share, push-to-talk, raise hand and floating emoji', '<b>Things to do together</b> — timers, watch-alongs, games, workouts and study sessions', '<b>Private chats</b> saved on your device, plus a group wall for posts, polls and plans', '<b>Friends by code or QR</b>, with flip-over profile cards showing gamertags, badges and gifts', '<b>Levels, streaks and quests</b> — earn XP and points, trade badges in the market', '<b>Installable</b> on your phone or desktop home screen'],
      long: 'ZeeT is a place to hang out with friends. Rooms are for video or voice chat in four modes — study, workout, gaming or chill — joined with a six-letter code or a QR scan. Around the rooms sit private messages, a shared wall for your groups, a friends list, and a progress page with levels, daily streaks, quests and a badge market. It runs in the browser and installs like an app.',
      links: [{ t: 'Open', u: 'https://zeetchat.vercel.app', go: 1 }, { t: 'Source', u: R + 'ZeeT' }] },

    { name: 'CYD Buddy', k: 'DESK PET · FIRMWARE', pf: ['esp32'], th: { a: '#5bd1ff', b: '#ff6ad5' }, motif: 'ghost',
      desc: 'A desk-buddy face for the CYD (ESP32 "Cheap Yellow Display") — animated eyes, moods and touch reactions, with its own life stats, menus and an SD-card phrase bank.',
      use: 'Flash it to a CYD and it sits on your desk with a face that reacts to you — boop it, pet it, tickle it, feed it — and its moods drift with the time of day.',
      feats: ['<b>Touch personality</b> — boop, pet, tickle, eye-poke, bored, sleepy and wake reactions', '<b>Mood system</b> with selectable personalities and time-of-day eye colours', '<b>Life stats</b> — health, hunger, play need, anxiety, plus boot and lifetime counters', '<b>On-screen menus</b> for Wi-Fi setup, face, colours and the phrase bank', '<b>SD phrase bank</b> it only writes inside its own folder'],
      long: 'CYD Buddy turns an ESP32-2432S028R "Cheap Yellow Display" into a little desk companion. Everything runs on the board itself: animated eyes, a mood engine, touch reactions, life and lifecycle stats, on-screen Wi-Fi setup and a phrase bank on the SD card.',
      links: [{ t: 'Download firmware', u: R + 'CYD-Buddy/releases/latest', go: 1 }, { t: 'Source', u: R + 'CYD-Buddy' }] },

    { name: 'Sullivan Connect', k: 'SHOP · DISCORD BOT', pf: ['discord'], th: { a: '#ff7a18', b: '#5865f2' }, motif: 'clock',
      desc: 'Your trusty shop companion — a Discord bot built for the technicians at an auto shop, streamlining the day-to-day of the location.',
      use: 'Runs the shop from Discord: inventory and restock, plus a team points system that turns the work week into a friendly competition.',
      feats: ['<b>Full inventory and restock</b> system', '<b>Interactive "Team" point system</b>', '<b>Built for technicians</b> on the shop floor', 'Private bot — no public link'],
      links: [] },

    { name: 'AlarmMEing', k: 'ALARMS · TWO-WEEK ROTATION', pf: ['android'], th: { a: '#b99bff', b: '#f2c14e' }, motif: 'wonder',
      desc: 'An Android alarm clock built for every-other-week schedules — custody weeks, rotating shifts, A/B school weeks — that stock clock apps can\'t handle.',
      use: 'Name your two weeks and set each alarm to ring on Week A, Week B or both. Plans changed? Swap this week with one tap and it switches back by itself.',
      feats: ['<b>Two-week rotation</b> counted from a fixed date, so it never drifts at New Year', '<b>Swap this week or skip days</b> for holidays and changed plans', '<b>Calendar alarms</b> before events from any calendar synced to the phone', '<b>Two-week preview</b> of exactly what will ring each day, plus a home-screen widget', '<b>Your phone\'s own sounds</b>, five built-in ones or your own audio files', '<b>Back up and import</b> the whole schedule as one file'],
      long: 'AlarmMEing is for weeks that do not all look the same. It is a real alarm clock — exact alarms that show over the lock screen, with a gentle volume ramp, snooze and auto-stop — built around a two-week rotation instead of a single repeating one. The look comes from Alice\'s Adventures in Wonderland: looking-glass panels, drifting pocket watches, tumbling cards and a grin that sometimes appears. Needs Android 8 or newer.',
      links: [{ t: 'Download APK', u: R + 'AlarmMEing/releases/latest', go: 1, apk: 1 }, { t: 'Source', u: R + 'AlarmMEing' }] },

    { name: 'CAK3D Portal', k: 'AR · WALK-THROUGH DOORWAYS', pf: ['web', 'android'], th: { a: '#ffb765', b: '#8f74ff' }, motif: 'blackhole',
      desc: 'Put doorways on your floor and walk through them into six different worlds.',
      use: 'On an Android phone, pick a world, point at the floor, tap to place the door, and step through. On anything else, walk through it on the screen.',
      feats: ['<b>Doors you really walk through</b> — up to six in one room, and you can see your own room when you look back', '<b>Reef</b> — a sunlit kelp forest with fish to feed and a whale to call', '<b>Rooftop</b> — a rainy neon city that jumps to 2126 and back', '<b>Gallery</b> — a wall of moving art that changes from the spot you tap', '<b>Crystal cave and Winter forest</b> — crystals that play notes, snow to shake off the trees, northern lights and sunrise', '<b>Vault</b> — notes as a solar system you can turn, resize, carry and read', '<b>Visitors</b> — fish, birds, moths and paper planes come out into your room'],
      long: 'The Vault here holds made-up sample notes. To use your own you run the portal yourself, and they stay on your computer. The walk-around version needs Chrome on an Android phone with Google Play Services for AR. iPhones and computers get the on-screen version. Once you step through you cannot see your real room, so clear the floor, move slowly, and hold the Room button to look.',
      shots: { dir: 'shots/cak3d-portal/', of: ['doors', 'reef', 'gallery', 'rooftop', 'rooftop-in-2126', 'crystal-cave', 'winter-forest', 'vault'] },
      steps: [
        { t: 'Walk through it', s: ['Clear some floor, then tap <b>Open the portal</b> in Chrome on Android and pick a world.', 'Tap <b>Put it in my room</b> and allow the camera and AR.', 'Point at the floor about 5 feet away, move the phone slowly, and tap when the ring appears.', 'Walk through the door. Tap <b>Doors</b> to add more.'], n: 'On a computer or iPhone, choose Try it on this screen.' },
        { t: 'Use your own notes', s: ['Get the code from <b>Source</b> and follow its README.', 'Your notes are only read, never changed or uploaded.'], n: 'For people comfortable running a small program on their computer.' }],
      links: [{ t: 'Open the portal', u: 'cak3d-portal/', go: 1 }, { t: 'Source', u: R + 'Cak3dPortal' }] },

    { name: 'Frosted Triggers', k: 'AR · LASER TAG', pf: ['web', 'android'], th: { a: '#7fb4d8', b: '#ff6a13' }, motif: 'threat', wip: true,
      desc: 'Laser tag through your phone camera. Host a match, share the code, and your real yard or living room becomes the map.',
      use: 'Open it in the phone browser, nothing to install. One person hosts, the others scan the code. On your own, practice against drones that smoke, crash and burn.',
      feats: ['<b>Solo, teams, hold the zone or last one standing</b>, for up to 8 players', '<b>Drop in from the sky</b> through the clouds to the spot where you are standing', '<b>Realistic weapons</b> with real recorded gunshots, recoil, weight limits and five attachments', '<b>Practice drones</b> you can hear coming. Rounds clang off the metal, and a kill blows up and leaves a burning wreck', '<b>Quick line-up:</b> point your phones at each other for a second or two, and everyone sees the same crates and walls', '<b>Grenades, flashbangs, smoke and molotovs</b> you aim with an arc, blocked by the walls you mark', '<b>Crates and supply drops</b>, a live map in four looks over your real streets, and a map maker', '<b>Team radio and pings</b>, kill cam, spectating, reviving and a world leaderboard'],
      long: 'Every phone finds the other players with its own camera, and the host\'s phone is the referee. Pictures used to find players stay on the phone. If the kill cam is on, small pictures go only to players in your match, and nothing is saved. Android phones with Google Play Services for AR get full tracking; iPhones and others use a simpler mode. This is an early version that still needs testing on many real phones. Play in an open space away from roads.',
      shots: { dir: 'shots/frosted-triggers/', of: ['home', 'drone-down', 'whiteout', 'landing', 'dust-bowl', 'night-shift', 'night-town', 'fallout'] },
      steps: [
        { t: 'Start a match', s: ['Tap <b>Play now</b> on each phone and allow the camera and motion.', 'One person taps <b>Host a match</b>. Everyone else scans the code or types it in.', 'If the host adds crates or walls, tap <b>Line up my phone</b> and point your phones at each other.', 'Stand still for the drop. It ends for everyone at the same moment.'], n: 'If phones will not connect, use the same Wi-Fi or a hotspot.' },
        { t: 'Keep it on your home screen', s: ['<b>iPhone or iPad:</b> in Safari, tap Share, then Add to Home Screen.', '<b>Android:</b> tap Install on the game\'s first page, or Add to Home screen in the browser menu.'] }],
      links: [{ t: 'Play now', u: 'https://frostedtriggers.vercel.app', go: 1 }, { t: 'Release', u: R + 'FrostedTriggers/releases/latest' }, { t: 'Source', u: R + 'FrostedTriggers' }] },

    { name: 'FoldDesk', k: 'PHONE + PC · REMOTE', pf: ['android', 'windows'], th: { a: '#4f8fee', b: '#f2a33a' }, motif: 'computer', wip: true,
      desc: 'One app that links a Galaxy Z Fold and a Windows PC. Open the PC from the phone, or the phone from the PC.',
      use: 'Install it on both devices and link them once. After that, My PC opens the computer from the phone, and My Phone opens the phone from the computer.',
      feats: ['<b>My PC</b> — see and control the computer from the phone', '<b>My Phone</b> — open the phone on the computer after tapping Share my phone', '<b>Big, plain buttons</b>, laid out for the cover screen and the inner screen', '<b>Messenger and Facebook</b> one click away on the PC', '<b>Works at home or away</b>, with a password on the PC and an approval on the phone'],
      long: 'FoldDesk is a simpler take on RustDesk, the open-source remote desktop app, and uses its public servers to help the two devices find each other. This is an early test build. It is a modified version, licensed AGPL-3.0, and is not made or endorsed by the RustDesk team.',
      steps: [
        { t: 'On the PC', s: ['Click <b>Download for Windows</b> and open the file.', 'If Windows warns about an unknown publisher, choose <b>More info</b>, then <b>Run anyway</b>. The installer is not signed.', 'Open FoldDesk and leave it on screen. You will need its ID and password.'], n: 'Needs 64-bit Windows.' },
        { t: 'On the phone', s: ['Tap <b>Download for Android</b> and open the file. Allow installs from your browser if Android asks.', 'Open FoldDesk, tap <b>My PC</b>, and type the ID and password from the PC.', 'To open the phone from the PC, tap <b>Share my phone</b> and approve it. Then click <b>My Phone</b> on the PC and type the ID from the phone.', 'To control the phone as well as see it, open <b>Share screen</b> and turn on <b>Input Control</b>.'], n: 'Android asks you to approve screen sharing each time you start it.' }],
      links: [{ t: 'Download for Android', u: R + 'FoldDesk/releases/latest', go: 1, apk: 1 }, { t: 'Download for Windows', u: R + 'FoldDesk/releases/latest/download/FoldDesk-Windows-install.exe', go: 1 }, { t: 'Source', u: R + 'FoldDesk' }] },

    { name: 'CAK3D-AOD', k: 'ALWAYS ON DISPLAY · LIVE WALLPAPER', pf: ['android', 'web'], th: { a: '#e07fa8', b: '#ffc98f' }, motif: 'beacon',
      desc: 'An animated clock for a dark screen — a lighthouse, a cat that watches your finger, tiny arcade games and a valley that keeps real time, all drawn on black.',
      use: 'On Android it comes up when the screen turns off, and it can be your live wallpaper too. On anything else, add the web app to your home screen and leave it running on a stand or a desk.',
      feats: ['<b>32 scenes on Android, 29 on the web</b> — calm ones, ones you play with, retro games, desktops, and a few starring my other apps', '<b>Follows real life</b> — sunrise and sunset, the seasons and your local weather, each one optional', '<b>Eight clock styles</b>, ten fonts and your own tint', '<b>Your photos and videos</b> as scenes, kept on your device', '<b>Android only</b> — shows on the lock screen, live wallpapers, separate setups for a foldable\'s two screens, notification icons, app shortcuts and your face on dancing people', '<b>Easy on the battery</b> — moves for five minutes, then rests between short stirs'],
      long: 'CAK3D-AOD started as an always on display for a Galaxy Z Fold. Android will not let an app replace the built-in one, so this is a very dim, mostly black screen shown over the lock screen, and it does use some battery. The web app runs the same scene code in your browser. It keeps the screen on while it is open, but it cannot appear by itself when a phone locks.',
      shots: { dir: 'shots/cak3d-aod/', of: ['lighthouse', 'night-cat', 'valley', 'maze-runner', 'snowy-night', 'thezen', 'zeet', 'dock-desktop'] },
      steps: [
        { t: 'Android app', s: ['Tap <b>Download APK</b> and open the file. Allow installs from your browser if Android asks.', 'Open CAK3D-AOD, turn it on, and allow it to display over other apps.', 'Lock your phone. For a wallpaper, use the <b>Home screen</b> tab.'], n: 'Needs Android 12 or newer.' },
        { t: 'Web app on your home screen', s: ['Tap <b>Open web app</b>.', '<b>iPhone or iPad:</b> in Safari, tap Share, then Add to Home Screen.', '<b>Android:</b> tap Scenes and settings, Install, or use Add to Home screen in the browser menu.', '<b>Computer:</b> use the install icon in the Chrome or Edge address bar.'], n: 'Works without a connection once added.' }],
      links: [{ t: 'Download APK', u: R + 'CAK3D-AOD/releases/latest', go: 1, apk: 1 }, { t: 'Open web app', u: 'cak3d-aod/', go: 1 }, { t: 'Source', u: R + 'CAK3D-AOD' }] },

    { name: 'CAK3D360', k: 'FAMILY · LIVE MAP', pf: ['web', 'android'], th: { a: '#8f74ff', b: '#ff5c8a' }, motif: 'family',
      desc: 'A free, private family locator — live GPS, places with arrive and leave alerts, SOS, chat, and voice and video calls, on phones, tablets and PCs.',
      use: 'Make a circle, invite the family with a link or QR code, and see everyone on one live map. Get a ping when someone gets home, and hold the SOS button if something is wrong.',
      feats: ['<b>Live map</b> with battery, speed and last seen, in five map styles', '<b>Places</b> — arrive and leave alerts for home, school, work and more', '<b>SOS</b> that alerts your circles with your live location', '<b>Chat and calls</b> — group chat, private messages, voice and video', '<b>History trails</b> that delete themselves after 30 days', '<b>Pause sharing</b> whenever you want'],
      long: 'CAK3D360 keeps a family on one map without a subscription. It installs from the browser on iPhone, Android, tablets and PCs. On iPhone it shares your location while it is open; on Android there is also an app, found in Settings on the site, that keeps sharing with the screen off. Circles are invite-only, so people only see each other once they have joined the same one.',
      links: [{ t: 'Open', u: 'https://cak3d360.vercel.app', go: 1 }, { t: 'Source', u: R + 'CAK3D360' }] },

    { name: 'CAK3D Build', k: 'ISOMETRIC · MACHINES', pf: ['web'], th: { a: '#e9dcc0', b: '#ff8a4c' }, motif: 'iso',
      desc: 'Ideas, built as machines — a gallery of interactive isometric figures you hover, drag and type to work, including my own ESP32 multi-radio handheld. Made with Ryan\'s Anatomy skill.',
      use: 'Open a figure and work it: take the lid off the handheld, press the button and watch the current flow, drop a quarter in the arcade cabinet.',
      feats: ['<b>Multi-radio handheld</b> — my ESP32 box, opened up; click a radio to trace its power, coax and antenna', '<b>Wall boards, power and fan</b> views of the same build', '<b>Working machines</b> — arcade cabinet, desk computer, dial indicator, rocket engine and more', '<b>Light and dark</b> versions, with printable PDFs for some', 'The other figures come from the open-source Anatomy project by wheresryan22 (MIT)'],
      long: 'CAK3D Build explains things by turning them into little machines. The centrepiece is the multi-radio handheld: three ESP32-C5 boards, a CC1101, a Meshtastic S3 and an S3 Sense camera in one box, drawn part by part so you can see how it goes together. The gallery is built on Anatomy, an open-source skill for drawing interactive isometric figures, and shows its example machines too.',
      links: [{ t: 'Open', u: 'https://cak3dbuild.vercel.app', go: 1 }, { t: 'Source', u: R + 'anatomy' }] },

    // ---- in the workshop ----
    { name: 'CAK3D-Creations Shop', k: 'STORE · E-COMMERCE', pf: ['web'], th: { a: '#e9b949', b: '#8fbf6a' }, motif: 'dots', wip: true,
      desc: 'The CAK3D-Creations storefront — the business side of the workshop, being built into an online shop for CAK3D builds and gear.',
      use: 'The future home for buying CAK3D builds and gear. For now it is the business and portfolio site for the workshop.',
      feats: ['<b>Online shop</b> in the works', '<b>Business portfolio</b> for active CAK3D projects', '<b>Hosted on Vercel</b>, separate from the main site'],
      links: [{ t: 'Visit', u: 'https://cak3d-creations.vercel.app', go: 1 }, { t: 'Source', u: R + 'CAK3D-Creations' }] },

    { name: 'Onstell', k: 'SOFTWARE KVM · DESKTOP', pf: ['windows', 'mac', 'linux'], th: { a: '#8ab4ff', b: '#c7a6ff' }, motif: 'computer', wip: true,
      desc: 'A cross-platform software KVM in early development — make several computers feel like one desk, with the pointer, keyboard and clipboard following whichever screen you are on.',
      use: 'Line up your machines and move between them like one big display — each computer keeps its own OS and apps. The floating desktop widget is in beta; the device-to-device backend is still being built.',
      feats: ['<b>Device Desktop mode</b> — shared pointer, keyboard and clipboard between machines', '<b>Floating glass widget</b> with opacity, lock and layer controls', '<b>Windows, macOS and Linux</b> beta builds', '<b>Virtual Monitor mode</b> planned for later'],
      links: [{ t: 'Beta builds', u: R + 'Onstell/releases', go: 1 }, { t: 'Source', u: R + 'Onstell' }] },

    { name: 'CAK3DBot', k: 'DISCORD BOT · DAYZ', pf: ['discord'], th: { a: '#5865f2', b: '#f2ec50' }, motif: 'tech', wip: true,
      desc: 'A Discord server bot for the ꧁ᙃᥲყ Z ᙅᗣҜӠᙃ꧂ Discord and DayZ servers. Livonia and Sakhal are up and running, with Chernarus on the way.',
      use: 'Keeps the Days of Z community and its DayZ servers connected — inventory, socials, users and database tools, all from Discord.',
      feats: ['<b>DayZ server support</b> — Livonia and Sakhal live, Chernarus next', '<b>Inventory, socials and user commands</b>', '<b>Node.js + Discord.js</b> with MongoDB'],
      links: [{ t: 'Join the Discord', u: 'https://discord.gg/6NFd2cx9KU', go: 1 }, { t: 'Source', u: R + 'CAK3DBot' }] },

    { name: 'Inventory App', k: 'SHOP · TEAM', pf: ['android', 'web'], th: { a: '#ff7a18', b: '#4f9dff' }, motif: 'clock', wip: true,
      desc: 'A shop-floor team app in the works — inventory and restock, chores and schedules, service reports and safety, plus achievements and prizes to keep the crew going.',
      use: 'One app for running the shop crew: what is in stock, who is on what, service reports, safety and messages, with a points-and-prizes layer on top.',
      feats: ['<b>Inventory + restock requests</b>', '<b>Chores, schedules and objectives</b>', '<b>Service reports and safety</b>', '<b>Achievements and prizes</b> for the team'],
      links: [] },

    { name: 'Sullivan Connect App', k: 'SHOP · TEAM APP', pf: ['android', 'web'], th: { a: '#ff7a18', b: '#ffc24d' }, motif: 'clock', wip: true,
      desc: 'Sullivan Connect, grown from a Discord bot into a full app — inventory and employee management for the workplace, on phone or browser.',
      use: 'Takes the shop-companion bot off Discord and into its own app: stock, restock and the crew in one place.',
      feats: ['<b>Inventory management</b> for the shop', '<b>Employee management</b> for the crew', '<b>Phone or browser</b> from one codebase'],
      links: [{ t: 'Source', u: R + 'SullivanConnect-App', go: 1 }] },
  ];

  // Card skin per build: its corner icon on the grid (icons live in skins.js).
  // The card itself is tinted with the build's own `th` colours.
  const SKINMAP = {
    'Flocked Up': 'subghz', 'Flying Flocks': 'flock', 'What the Flock!': 'radar', 'MaurCAK3D': 'wifi', 'wtBLEep': 'node',
    'Shelf & Stock': 'jar', 'Home Inventory': 'boxes', 'MapPI3': 'map', 'Foldman': 'fold', 'Classipod': 'wheel',
    'GTA-Watch': 'watch', 'Hu-Motian': 'sensor', 'CAK3Dvision': 'globe', 'CAK3Dmap': 'threat', 'NostalgiaVue': 'tv', 'Spac3-Gh0st': 'ghost',
    'TorqueClock': 'gauge', 'Cell-u-Lure': 'phones', 'Platform of Things': 'cube', 'Tiny Truck': 'truck', '3D PC': 'monitor',
    'The Corner Chronicle': 'paper', 'NeuroLab': 'pulse', 'Scanimal': 'pet', 'Pokédex': 'ball', 'ZeeT Chat': 'chat',
    'CYD Buddy': 'eyes', 'Sullivan Connect': 'wrench', 'CAK3D-Creations Shop': 'bag', 'Onstell': 'kvm', 'CAK3DBot': 'bot',
    'Inventory App': 'clipboard', 'Arachnotes': 'spider', 'Sullivan Connect App': 'team', 'CAK3Dhole': 'hole', 'theZen': 'zen',
    'AlarmMEing': 'alarm', 'CAK3D-AOD': 'beacon', 'CAK3D360': 'family', 'CAK3D Build': 'iso',
  };

  // Stable URL slug for a build's own page (app.html?id=slug).
  // Accents are folded first, so "Pokédex" becomes "pokedex" rather than "pok-dex".
  const slug = (name) => String(name).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

  // Source-code links aren't shown on the site. The repo name is kept on `repo`
  // so the Observatory can still track the build's downloads and traffic.
  PROJECTS.forEach((p) => {
    p.cat = CATMAP[p.name] || 'tools';
    p.slug = slug(p.name);
    p.skin = SKINMAP[p.name] || '';
    const src = p.links.find((l) => l.t === 'Source');
    if (src) p.repo = src.u.slice(R.length).split('/')[0];
    p.links = p.links.filter((l) => l.t !== 'Source');
  });

  window.CAK3D = { R, PF, CATS, CATMAP, PROJECTS, slug };
})();
