// Trends tab content for maker-hub. Rendered by trends-render.js.
// This is the ONLY file the scheduled refresh task rewrites.
// Keep it valid JS: window.TRENDS = { ... };  (JSON-style object, double quotes)
window.TRENDS = {
  "updated": "2026-12-22",
  "updatedLabel": "December 22, 2026",
  "tiles": [
    {
      "icon": "🏡",
      "label": "Home Assistant Installer",
      "text": "One app now installs Home Assistant on your Pi 4, no flashing needed",
      "color": "cyan",
      "url": "https://ovalt1nejenk1ns.github.io/maker-hub/trends/index.html#home-assistant-installer"
    },
    {
      "icon": "📶",
      "label": "LTE on a $5 ESP32",
      "text": "NoModem hit 10,282 stars in 5 days; read it, but don't transmit",
      "color": "green",
      "url": "https://ovalt1nejenk1ns.github.io/maker-hub/trends/index.html#jonathanmuller-nomodem"
    },
    {
      "icon": "🐻‍❄️",
      "label": "Polars 2.0 Streams by Default",
      "text": "Bigger-than-RAM data with no code changes, up to 25x faster",
      "color": "amber",
      "url": "https://ovalt1nejenk1ns.github.io/maker-hub/trends/index.html#polars-2-0-goes-streaming-by-default"
    },
    {
      "icon": "🛒",
      "label": "PS Store Holiday Sale",
      "text": "Up to 75% off to Jan 20; Minecraft for PS5 is $14.99",
      "color": "purple",
      "url": "https://ovalt1nejenk1ns.github.io/maker-hub/trends/index.html#ps-store-holiday-sale"
    }
  ],
  "sections": [
    {
      "title": "🔥 GitHub Trending — December 22, 2026",
      "color": "green",
      "tag": "esp32 radios · home assistant · raspberry pi · robots",
      "type": "cards",
      "items": [
        {
          "kind": "github",
          "icon": "📶",
          "title": "jonathanmuller/NoModem",
          "desc": "Turns a plain $5 ESP32-S3 into a 4G LTE phone with no modem chip and no SIM, and it was the top hardware story on Hacker News this week. Great for learning how radios work, but SAFETY/LEGAL: transmitting on phone bands without permission is illegal almost everywhere and can disrupt real phones. Transmit is off by default; the author only supports a shielded lab with a licensed test cell. Read the code, don't key it up.",
          "stats": [
            {
              "text": "⭐ 10,282",
              "hot": true
            },
            {
              "text": "Created Dec 17"
            },
            {
              "text": "HN 726 points"
            }
          ],
          "links": [
            {
              "text": "View on GitHub",
              "url": "https://github.com/jonathanmuller/NoModem"
            },
            {
              "text": "HN thread",
              "url": "https://news.ycombinator.com/item?id=50947421"
            },
            {
              "text": "Hackaday write-up",
              "url": "https://hackaday.com/2026/12/17/esp32-sdr-breaks-into-lte-just-beware-the-fcc/"
            }
          ]
        },
        {
          "kind": "github",
          "icon": "☎️",
          "title": "ESP-DECT/esp-dect",
          "desc": "Same trick, different radio: the ESP32-S3's 2.4 GHz radio acts as a DECT base station so a real cordless phone can make calls. A fun deep-dive into what an ESP32 radio can do. Check your local radio rules before transmitting anything.",
          "stats": [
            {
              "text": "⭐ 208"
            },
            {
              "text": "Created Dec 20"
            },
            {
              "text": "HN 157 points"
            },
            {
              "text": "C"
            }
          ],
          "links": [
            {
              "text": "View on GitHub",
              "url": "https://github.com/ESP-DECT/esp-dect"
            },
            {
              "text": "HN thread",
              "url": "https://news.ycombinator.com/item?id=50972864"
            }
          ]
        },
        {
          "kind": "github",
          "icon": "🔌",
          "title": "Utzel-Butzel/OpenGate",
          "desc": "Give old gear a second life with an ESP32-S3: each Gate is firmware for one kind of device, flashed straight from the browser. Example: USB Print Bridge makes a USB-only printer work over Wi-Fi. The site lists wiring and power needs per device, so check them before plugging anything into a board pin.",
          "stats": [
            {
              "text": "⭐ 172"
            },
            {
              "text": "Created Dec 10"
            },
            {
              "text": "C++"
            },
            {
              "text": "Browser flasher"
            }
          ],
          "links": [
            {
              "text": "View on GitHub",
              "url": "https://github.com/Utzel-Butzel/OpenGate"
            },
            {
              "text": "Find a Gate",
              "url": "https://opengate.polyxo.de/gates"
            }
          ]
        },
        {
          "kind": "github",
          "icon": "🏠",
          "title": "mbillow/localthings",
          "desc": "Control Samsung appliances from Home Assistant over your own network, with no cloud account. Gained 295 stars this week on GitHub's weekly Python trending list, so it's a good one to read if you want to see how a real HA integration is written in Python.",
          "stats": [
            {
              "text": "⭐ 1,990"
            },
            {
              "text": "+295 this week"
            },
            {
              "text": "Python"
            }
          ],
          "links": [
            {
              "text": "View on GitHub",
              "url": "https://github.com/mbillow/localthings"
            },
            {
              "text": "Python trending",
              "url": "https://github.com/trending/python?since=weekly"
            }
          ]
        },
        {
          "kind": "github",
          "icon": "🎨",
          "title": "M1ck0/halcyon",
          "desc": "Themes, cards, device panels and a pop-up for Home Assistant dashboards. Brand new and already the fastest-rising HA dashboard repo this week; a quick way to make a wall tablet look finished.",
          "stats": [
            {
              "text": "⭐ 147"
            },
            {
              "text": "Created Dec 16"
            },
            {
              "text": "JavaScript"
            }
          ],
          "links": [
            {
              "text": "View on GitHub",
              "url": "https://github.com/M1ck0/halcyon"
            }
          ]
        },
        {
          "kind": "github",
          "icon": "📱",
          "title": "NodeNexus/PiPilot",
          "desc": "An Android console for running a home Raspberry Pi privately over Tailscale, with an AI helper that only proposes changes; nothing runs until you approve it with your fingerprint. Handy for checking on a Pi 4 project from the couch.",
          "stats": [
            {
              "text": "⭐ 44"
            },
            {
              "text": "Created Dec 10"
            },
            {
              "text": "Kotlin"
            }
          ],
          "links": [
            {
              "text": "View on GitHub",
              "url": "https://github.com/NodeNexus/PiPilot"
            }
          ]
        },
        {
          "kind": "github",
          "icon": "🖨️",
          "title": "abdel-darwish-27/bambu-cloud-mcp",
          "desc": "Lets an AI assistant find a model on MakerWorld, slice it with your Bambu Studio presets, read your AMS trays and send the print, while the printer stays in cloud mode so Bambu Handy keeps working. Fits your interest in building AI agents. So far it's tested on an X1, not a P1S, so treat it as an experiment.",
          "stats": [
            {
              "text": "⭐ 61"
            },
            {
              "text": "Created Dec 12"
            },
            {
              "text": "TypeScript"
            }
          ],
          "links": [
            {
              "text": "View on GitHub",
              "url": "https://github.com/abdel-darwish-27/bambu-cloud-mcp"
            }
          ]
        },
        {
          "kind": "github",
          "icon": "🤖",
          "title": "Line Follower That Learns",
          "desc": "A classic robot-car project with a twist: instead of hand-tuned PID, the line follower is trained with reinforcement learning, and the Python notebooks show how. A good next step for the PiCar-X once the basic line-follow demo works.",
          "stats": [
            {
              "text": "Hackaday Dec 18"
            },
            {
              "text": "Python notebooks"
            }
          ],
          "links": [
            {
              "text": "Code on GitHub",
              "url": "https://github.com/PeithonKing/Learning_Reinforcement_Learning/tree/main/line_follower_v2"
            },
            {
              "text": "Hackaday write-up",
              "url": "https://hackaday.com/2026/12/18/line-follower-uses-reinforcement-learning/"
            }
          ]
        }
      ]
    },
    {
      "title": "🛠️ Tools Making Waves in 2026",
      "color": "amber",
      "type": "cards",
      "items": [
        {
          "kind": "tool",
          "icon": "🏡",
          "title": "Home Assistant Installer",
          "desc": "A free, open source app for Windows, macOS and Linux that installs Home Assistant on a Raspberry Pi, mini PC, Proxmox or a VM and walks you to your first login, with no image flashing to figure out. The easiest way yet to turn your Pi 4 into a smart-home hub. Also: if you already run HA, the Dec 11 2026.12.2 release is a critical security update.",
          "stats": [
            {
              "text": "You own this",
              "hot": true
            },
            {
              "text": "Released Dec 21"
            },
            {
              "text": "Free · open source"
            }
          ],
          "links": [
            {
              "text": "Read the announcement",
              "url": "https://www.home-assistant.io/blog/2026/12/21/meet-the-home-assistant-installer/"
            },
            {
              "text": "2026.12.2 security update",
              "url": "https://www.home-assistant.io/blog/2026/12/11/critical-security-update-in-home-assistant-2026-12-2/"
            }
          ]
        },
        {
          "kind": "tool",
          "icon": "🐻‍❄️",
          "title": "Polars 2.0 Goes Streaming by Default",
          "desc": "Talk Python 573 with Polars creator Ritchie Vink: every lazy query now runs on the streaming engine, which spills to disk instead of crashing when data is bigger than RAM, with no code changes. He says casual users see about 5x, and large data runs 10 to 25 times faster. Worth learning next to pandas for your BSDA work. Python Bytes 509 adds GeoPolars and a warning that orjson has unpatched security flaws.",
          "stats": [
            {
              "text": "Talk Python Dec 17",
              "hot": true
            },
            {
              "text": "Python Bytes Dec 15"
            },
            {
              "text": "Free podcasts"
            }
          ],
          "links": [
            {
              "text": "Talk Python 573",
              "url": "https://talkpython.fm/episodes/show/573/polars-2.0-and-the-nanook-release"
            },
            {
              "text": "Python Bytes 509",
              "url": "https://pythonbytes.fm/episodes/show/509/patch-some-things"
            }
          ]
        },
        {
          "kind": "tool",
          "icon": "🪚",
          "title": "Two Printables for Your Shop",
          "desc": "A P1S print and a woodworking upgrade in one: an ergonomic sanding block that tensions standard sandpaper, and a 5-slot universal holder for pliers and small tools, both trending on Printables. Pair the holder with a French cleat wall.",
          "stats": [
            {
              "text": "Print on your P1S"
            },
            {
              "text": "Holder: 6,537 downloads"
            },
            {
              "text": "Sanding block: 1,151 downloads"
            }
          ],
          "links": [
            {
              "text": "Sanding Block",
              "url": "https://www.printables.com/model/1953527-sanding-block-ergonomic"
            },
            {
              "text": "Tool Holder",
              "url": "https://www.printables.com/model/1934415-tool-holder-universal"
            }
          ]
        },
        {
          "kind": "tool",
          "icon": "🐸",
          "title": "Kid Prints: Jumping Frog and a Diecast Garage",
          "desc": "Two quick wins to print with a kid: a tiny frog that jumps more than 2 meters (8,163 downloads since Dec 17), and ARC/PARK 64, a modular parking garage for toy diecast cars on MakerWorld (2,283 likes since Dec 9).",
          "stats": [
            {
              "text": "Print on your P1S"
            },
            {
              "text": "Frog: 38 makes"
            },
            {
              "text": "Garage: 207 prints"
            }
          ],
          "links": [
            {
              "text": "Jumping Frog",
              "url": "https://www.printables.com/model/1937225-jumping-frog"
            },
            {
              "text": "ARC/PARK 64",
              "url": "https://makerworld.com/en/models/3777679-arc-park-64-modular-diecast-parking-garage"
            }
          ]
        },
        {
          "kind": "tool",
          "icon": "🧱",
          "title": "LEGO January 2027 Wave",
          "desc": "Nearly 180 new sets land January 1, including eight LEGO Minecraft sets and small Creator 3-in-1 builds like Baby Penguins at $14.99 that suit a kid build night.",
          "stats": [
            {
              "text": "Out Jan 1, 2027"
            },
            {
              "text": "About 180 sets"
            }
          ],
          "links": [
            {
              "text": "Full overview",
              "url": "https://stonewars.com/news/lego-new-releases-january-2027-overview/"
            },
            {
              "text": "Creator 3-in-1 sets",
              "url": "https://www.brickfanatics.com/lego-creator-3-in-1-sets-announced-non-edible-food"
            }
          ]
        }
      ]
    },
    {
      "title": "💬 Community Buzz — What's Being Discussed",
      "color": "purple",
      "type": "cards",
      "items": [
        {
          "kind": "data",
          "icon": "🧵",
          "title": "Bambu Forum — Sale Filament and Z-Banding",
          "desc": "A new owner chased bad Z-banding and traced it to filament diameter variation, not the printer; others report bargain spools arriving at about 50% humidity. If you stocked up on holiday sale filament, dry it before it goes in the AMS on your P1S.",
          "stats": [
            {
              "text": "You own this",
              "hot": true
            },
            {
              "text": "40 posts"
            },
            {
              "text": "834 views"
            }
          ],
          "links": [
            {
              "text": "Read the thread",
              "url": "https://forum.bambulab.com/t/264498"
            }
          ]
        },
        {
          "kind": "data",
          "icon": "🔧",
          "title": "Arduino Forum — Home Assistant on the UNO Q",
          "desc": "A smart-building instructor shared Q to HA Installer, which sets up Home Assistant on the 4 GB Arduino UNO Q for a college smart-home course. Interesting if the UNO Q bundles on sale tempt you; your Pi 4 does the same job with the new official installer.",
          "stats": [
            {
              "text": "Dec 18"
            },
            {
              "text": "190 views · 15 likes"
            }
          ],
          "links": [
            {
              "text": "Read the thread",
              "url": "https://forum.arduino.cc/t/1472085"
            }
          ]
        },
        {
          "kind": "data",
          "icon": "🕹️",
          "title": "Raspberry Pi — Build a Cyberdeck",
          "desc": "Raspberry Pi's step-by-step guide to designing your own portable computer, with printable designs including a Pi 4 laptop and a Pi 4 camera. The guide powers a Pi 4 and screen from a small USB power bank, a safer first choice than wiring a bare LiPo.",
          "stats": [
            {
              "text": "You own this",
              "hot": true
            },
            {
              "text": "Dec 14"
            },
            {
              "text": "Designs in the article's repo"
            }
          ],
          "links": [
            {
              "text": "Read the guide",
              "url": "https://www.raspberrypi.com/news/make-a-raspberry-pi-powered-cyberdeck/"
            }
          ]
        },
        {
          "kind": "data",
          "icon": "🗿",
          "title": "Hackaday — Your First Animatronics",
          "desc": "A talking-head robot built from an Arduino and a few servos, with an animatronic hello world write-up to start from. A fun one to build with a kid. Power the servos from their own 5 V supply, not the Arduino's 5 V pin, and tie the grounds together.",
          "stats": [
            {
              "text": "Hackaday Dec 19"
            },
            {
              "text": "Arduino · servos"
            }
          ],
          "links": [
            {
              "text": "Hackaday write-up",
              "url": "https://hackaday.com/2026/12/19/your-first-animatronics/"
            },
            {
              "text": "Animatronic hello world",
              "url": "https://cyber-omelette.com/posts/an-animatronic-hello-world.html"
            }
          ]
        }
      ]
    },
    {
      "title": "🎥 YouTube Topics Blowing Up",
      "color": "",
      "type": "cards",
      "items": [
        {
          "kind": "yt",
          "icon": "📻",
          "title": "Turn an ESP32 into a Radio",
          "desc": "DroneBot Workshop shows two ways to make an ESP32 a software-defined radio with no extra parts. Listening is fine; leave transmitting alone unless you know the rules for that band.",
          "stats": [
            {
              "text": "173,576 in 1 day",
              "hot": true
            },
            {
              "text": "DroneBot Workshop"
            }
          ],
          "links": [
            {
              "text": "Watch",
              "url": "https://www.youtube.com/watch?v=Qd0PiklbmVM"
            }
          ]
        },
        {
          "kind": "yt",
          "icon": "🔲",
          "title": "450 Flip-Dot Pixels, 9 Solenoids",
          "desc": "GRIFFOTRON drives a 50x9 flip-dot display with just 9 solenoids and careful timing, also featured on Hackaday. Solenoids pull real current: drive them through MOSFETs with flyback diodes, never straight from a GPIO pin.",
          "stats": [
            {
              "text": "729,863 in 4 days",
              "hot": true
            },
            {
              "text": "GRIFFOTRON"
            }
          ],
          "links": [
            {
              "text": "Watch",
              "url": "https://www.youtube.com/watch?v=t78lDbjub_c"
            }
          ]
        },
        {
          "kind": "yt",
          "icon": "🪵",
          "title": "French Cleat Wall and Shop Furniture",
          "desc": "Thomas Custom Woodworks rethinks shop furniture: a French cleat wall with 7 holders, a rolling power-tool cart and a portable router table, all built with a table saw and router. Right on target for your planned cleat wall.",
          "stats": [
            {
              "text": "16,990 in 4 days"
            },
            {
              "text": "Thomas Custom Wood"
            }
          ],
          "links": [
            {
              "text": "Watch",
              "url": "https://www.youtube.com/watch?v=GDGNFWrnlws"
            }
          ]
        },
        {
          "kind": "yt",
          "icon": "💻",
          "title": "V OS: A Desktop for the ESP32-S3",
          "desc": "Volos Projects builds a windowed desktop operating system for an ESP32-S3 with a touchscreen. Good inspiration for what a small touch display like your CYD can do.",
          "stats": [
            {
              "text": "115,365 in 6 days"
            },
            {
              "text": "Volos Projects"
            }
          ],
          "links": [
            {
              "text": "Watch",
              "url": "https://www.youtube.com/watch?v=w2930lM8KJU"
            }
          ]
        }
      ]
    },
    {
      "title": "🎲 Table Games — New & Notable",
      "color": "pink",
      "type": "cards",
      "items": [
        {
          "kind": "fire",
          "icon": "🔢",
          "title": "Got Five!",
          "desc": "A quick logic game from Blue Orange: everyone can see your five number tiles except you, and you race to deduce them. 2 to 4 players, about 15 minutes, ages 8 and up, so it fits right after a round of Flip 7. Now on BoardGameGeek's hotness list.",
          "stats": [
            {
              "text": "BGG hotness",
              "hot": true
            },
            {
              "text": "MSRP $24.99"
            },
            {
              "text": "Ages 8+"
            }
          ],
          "links": [
            {
              "text": "Game page",
              "url": "https://dicetower.com/board-game/453526"
            },
            {
              "text": "BGG hotness",
              "url": "https://boardgamegeek.com/hotness"
            }
          ]
        },
        {
          "kind": "fire",
          "icon": "🐦",
          "title": "Wingspan Pocket",
          "desc": "Elizabeth Hargrave's smaller, card-driven Wingspan: each turn you activate one row of birds. 1 to 5 players, 25 to 35 minutes, ages 8 and up. A lighter engine builder that teaches a kid the big game's ideas. Back on BoardGameGeek's hotness list.",
          "stats": [
            {
              "text": "BGG hotness",
              "hot": true
            },
            {
              "text": "$19.99 at Target"
            },
            {
              "text": "1–5 players"
            }
          ],
          "links": [
            {
              "text": "Game page",
              "url": "https://dicetower.com/board-game/473508"
            },
            {
              "text": "Wargamer review",
              "url": "https://www.wargamer.com/wingspan/pocket-review"
            }
          ]
        },
        {
          "kind": "fire",
          "icon": "🏝️",
          "title": "Archipels — Now on Board Game Arena",
          "desc": "Newest game on Board Game Arena: draft up to 3 tiles, block a line so others can't take it, and build an island of sea, sand, huts and tikis over 9 rounds. Free to try online before buying.",
          "stats": [
            {
              "text": "Newest BGA headline"
            },
            {
              "text": "Play online"
            }
          ],
          "links": [
            {
              "text": "Play on BGA",
              "url": "https://boardgamearena.com/gamepanel?game=archipels"
            },
            {
              "text": "BGA news",
              "url": "https://en.boardgamearena.com/headlines"
            }
          ]
        },
        {
          "kind": "fire",
          "icon": "🏁",
          "title": "Magical Athlete: Second Wind Review",
          "desc": "The Dice Tower reviews the family racing game where every racer has an unfair power (2 to 6 players, ages 6 and up). US retail is January 31, 2027 at $29.99; still on BoardGameGeek's hotness list.",
          "stats": [
            {
              "text": "55,246 in 5 days"
            },
            {
              "text": "The Dice Tower"
            },
            {
              "text": "US retail Jan 31, 2027"
            }
          ],
          "links": [
            {
              "text": "Watch the review",
              "url": "https://www.youtube.com/watch?v=JfwPkUu-JxY"
            },
            {
              "text": "Pre-order at CMYK",
              "url": "https://www.cmyk.games/products/magical-athlete-second-wind"
            }
          ]
        }
      ]
    },
    {
      "title": "🎮 PS5 — New & Notable",
      "color": "purple",
      "type": "cards",
      "items": [
        {
          "kind": "fire",
          "icon": "🛒",
          "title": "PS Store Holiday Sale",
          "desc": "Up to 75% off through January 20 (some titles leave sooner). Family pick: Minecraft for PS5 is $14.99 (was $19.99). Also Resident Evil Requiem $39.89 (was $69.99) and Madden NFL 27 $27.99 (was $69.99).",
          "stats": [
            {
              "text": "Ends Jan 20",
              "hot": true
            },
            {
              "text": "Minecraft $14.99"
            },
            {
              "text": "RE Requiem $39.89"
            }
          ],
          "links": [
            {
              "text": "Shop the deals",
              "url": "https://store.playstation.com/en-us/pages/deals"
            },
            {
              "text": "Sale announcement",
              "url": "https://blog.playstation.com/2026/12/21/playstation-stores-holiday-sale-promotion-starts-december-21/"
            }
          ]
        },
        {
          "kind": "fire",
          "icon": "🏆",
          "title": "GTA VI Sweeps PS Blog Game of the Year",
          "desc": "Reader votes gave Grand Theft Auto VI the Platinum trophy in category after category, with Resident Evil Requiem taking Gold in several. Hades II won Best Independent Game and The Witcher 4 topped most anticipated. A good list for picking what to play next.",
          "stats": [
            {
              "text": "Dec 18"
            },
            {
              "text": "Reader-voted"
            }
          ],
          "links": [
            {
              "text": "See all winners",
              "url": "https://blog.playstation.com/2026/12/18/ps-blog-game-of-the-year-2026-the-winners/"
            }
          ]
        },
        {
          "kind": "fire",
          "icon": "🧊",
          "title": "Minecraft Ice Hotel Challenge",
          "desc": "A family-friendly community event in The Deep Freeze drop: place ice and snow blocks and throw ice balls at frostbite mobs. If players hit the goals, everyone gets five Character Creator items. Runs until December 23 at 10 AM PT.",
          "stats": [
            {
              "text": "Ends Dec 23",
              "hot": true
            },
            {
              "text": "Bedrock and Java"
            }
          ],
          "links": [
            {
              "text": "Event details",
              "url": "https://www.minecraft.net/en-us/article/ice-hotel-community-challenge"
            }
          ]
        },
        {
          "kind": "fire",
          "icon": "🤖",
          "title": "Mega Man: Dual Override",
          "desc": "A new Mega Man launches April 23 on PS5 and PS4. Classic side-scrolling action that's easy to share with a kid.",
          "stats": [
            {
              "text": "Out Apr 23, 2027"
            },
            {
              "text": "PS5 · PS4"
            }
          ],
          "links": [
            {
              "text": "Read the announcement",
              "url": "https://blog.playstation.com/2026/12/16/mega-man-dual-override-launches-april-23-on-ps5-ps4/"
            }
          ]
        },
        {
          "kind": "fire",
          "icon": "🛹",
          "title": "PS Plus Monthly: Tony Hawk's Pro Skater 3+4",
          "desc": "December's PS Plus monthly games are Tony Hawk's Pro Skater 3+4, Dragon Ball Xenoverse 2 and Amnesia: The Bunker. Claim them before January 4 to keep them.",
          "stats": [
            {
              "text": "Claim by Jan 4",
              "hot": true
            },
            {
              "text": "All PS Plus plans"
            }
          ],
          "links": [
            {
              "text": "See the lineup",
              "url": "https://blog.playstation.com/2026/11/25/playstation-plus-monthly-games-for-december-tony-hawks-pro-skater-34-dragon-ball-xenoverse-2-amnesia-the-bunker/"
            }
          ]
        }
      ]
    },
    {
      "title": "🏷️ Deals on Your Gear",
      "color": "amber",
      "type": "cards",
      "items": [
        {
          "kind": "tool",
          "icon": "🔵",
          "title": "Arduino Holiday Promo",
          "desc": "Still on until December 30: Starter Kit R4 $61.75 (was $95), Make Your UNO soldering kit $35.10 (was $58.50), Plug and Make Kit (no soldering, good for a kid) $61.59 (was $87.99), and UNO Q Arcade Bundle $85.22 (was $113.63).",
          "stats": [
            {
              "text": "Ends Dec 30",
              "hot": true
            },
            {
              "text": "Starter Kit R4 35% off"
            },
            {
              "text": "Plug and Make 30% off"
            }
          ],
          "links": [
            {
              "text": "Shop the promo",
              "url": "https://store-usa.arduino.cc/pages/holiday"
            }
          ]
        },
        {
          "kind": "tool",
          "icon": "🎲",
          "title": "Asmodee Store: Family Classics 20% Off",
          "desc": "Family game-night staples marked down on Asmodee's own store: Ticket to Ride $39.99 (was $49.99), Catan $39.99 (was $49.99), Azul $31.99 (was $39.99) and Catan Junior $30.39 (was $37.99). No end date listed, so it could end any time.",
          "stats": [
            {
              "text": "20% off"
            },
            {
              "text": "No end date listed"
            }
          ],
          "links": [
            {
              "text": "Shop the sale",
              "url": "https://store.asmodee.com/collections/on-sale"
            }
          ]
        }
      ]
    },
    {
      "title": "🔗 Live Feed Links",
      "color": "",
      "type": "links",
      "items": [
        {
          "icon": "🐍",
          "text": "GitHub Trending — Python (weekly)",
          "url": "https://github.com/trending/python?since=weekly",
          "meta": "Live"
        },
        {
          "icon": "📡",
          "text": "GitHub Trending — C++ / Arduino (weekly)",
          "url": "https://github.com/trending/c++?since=weekly",
          "meta": "Live"
        },
        {
          "icon": "🔨",
          "text": "Hackster.io — Trending Projects",
          "url": "https://www.hackster.io/projects?sort=trending",
          "meta": "Live"
        },
        {
          "icon": "📡",
          "text": "r/esp32 — Top This Week",
          "url": "https://www.reddit.com/r/esp32/top/?t=week",
          "meta": "Weekly"
        },
        {
          "icon": "🤖",
          "text": "r/arduino — Top This Week",
          "url": "https://www.reddit.com/r/arduino/top/?t=week",
          "meta": "Weekly"
        },
        {
          "icon": "💻",
          "text": "Hacker News — Show HN",
          "url": "https://news.ycombinator.com/show",
          "meta": "Daily"
        },
        {
          "icon": "🔍",
          "text": "HN Search — Robotics (past month)",
          "url": "https://hn.algolia.com/?dateRange=pastMonth&query=robotics&type=story",
          "meta": "Filtered"
        },
        {
          "icon": "📈",
          "text": "r/dataanalysis — Top This Week",
          "url": "https://www.reddit.com/r/dataanalysis/top/?t=week",
          "meta": "Weekly"
        },
        {
          "icon": "🎲",
          "text": "BoardGameWire — Tabletop News",
          "url": "https://boardgamewire.com/",
          "meta": "Daily"
        },
        {
          "icon": "🎲",
          "text": "Kickstarter — Popular Tabletop Games",
          "url": "https://www.kickstarter.com/discover/advanced?category_id=34&sort=popularity",
          "meta": "Live"
        },
        {
          "icon": "🛠️",
          "text": "Hackaday — Blog",
          "url": "https://hackaday.com/blog/",
          "meta": "Daily"
        },
        {
          "icon": "🖨️",
          "text": "MakerWorld — Trending Models",
          "url": "https://makerworld.com/en",
          "meta": "Live"
        },
        {
          "icon": "🖨️",
          "text": "Printables — Trending Models",
          "url": "https://www.printables.com/model?ordering=trending",
          "meta": "Live"
        },
        {
          "icon": "🎙️",
          "text": "Python Bytes — Episodes",
          "url": "https://pythonbytes.fm/episodes/all",
          "meta": "Weekly"
        },
        {
          "icon": "🎙️",
          "text": "Talk Python — Episodes",
          "url": "https://talkpython.fm/episodes/all",
          "meta": "Weekly"
        },
        {
          "icon": "🎮",
          "text": "PlayStation Blog",
          "url": "https://blog.playstation.com/",
          "meta": "Daily"
        },
        {
          "icon": "🎲",
          "text": "Board Game Arena — News",
          "url": "https://en.boardgamearena.com/headlines",
          "meta": "Weekly"
        },
        {
          "icon": "🏠",
          "text": "selfh.st — Self-Host Weekly",
          "url": "https://selfh.st/weekly/",
          "meta": "Weekly"
        }
      ]
    }
  ]
};
