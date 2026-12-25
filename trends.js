// Trends tab content for maker-hub. Rendered by trends-render.js.
// This is the ONLY file the scheduled refresh task rewrites.
// Keep it valid JS: window.TRENDS = { ... };  (JSON-style object, double quotes)
window.TRENDS = {
  "updated": "2026-12-25",
  "updatedLabel": "December 25, 2026",
  "tiles": [
    {
      "icon": "🍎",
      "label": "macOS on a Raspberry Pi",
      "text": "Pectin boots macOS on a Pi 5; Geerling's video hit 499K views in 22 hours",
      "color": "cyan",
      "url": "https://ovalt1nejenk1ns.github.io/maker-hub/trends/index.html#cosmo-pectin"
    },
    {
      "icon": "🏷️",
      "label": "AMS Reads Any Filament",
      "text": "Write RFID tags so your AMS recognizes third-party spools",
      "color": "green",
      "url": "https://ovalt1nejenk1ns.github.io/maker-hub/trends/index.html#volksrat71-bambu-ams-tag-ui"
    },
    {
      "icon": "🦆",
      "label": "DuckDB dux App",
      "text": "Drag in a data file and query it with SQL or plain English, fully local",
      "color": "amber",
      "url": "https://ovalt1nejenk1ns.github.io/maker-hub/trends/index.html#duckdb-dux-ask-your-data-files-questions"
    },
    {
      "icon": "🧲",
      "label": "First STEM Motor Kit",
      "text": "A printable motor a kid can build: two coils, one transistor, no soldering",
      "color": "purple",
      "url": "https://ovalt1nejenk1ns.github.io/maker-hub/trends/index.html#hackaday-first-stem-motor-kit-no-soldering"
    }
  ],
  "sections": [
    {
      "title": "🔥 GitHub Trending — December 25, 2026",
      "color": "green",
      "tag": "esp32 radios · home assistant · raspberry pi · robots",
      "type": "cards",
      "items": [
        {
          "kind": "github",
          "icon": "🍎",
          "title": "Cosmo/pectin",
          "sub": "macOS running directly on a Raspberry Pi 5",
          "desc": "Boots macOS straight on a Pi 5, CM5 or Pi 500+ from its own drive, with GPIO already working. Jeff Geerling's video on it hit 499,514 views in 22 hours. Your Pi 4 isn't supported, so this is one to watch until you get a Pi 5. Very experimental: use a spare drive.",
          "stats": [
            {
              "text": "⭐ 1,930",
              "hot": true
            },
            {
              "text": "Created Dec 16"
            },
            {
              "text": "C"
            },
            {
              "text": "Pi 5 only"
            }
          ],
          "links": [
            {
              "text": "Repo",
              "url": "https://github.com/Cosmo/pectin"
            },
            {
              "text": "Jeff Geerling video",
              "url": "https://www.youtube.com/watch?v=0pWoH1fNruA"
            }
          ]
        },
        {
          "kind": "github",
          "icon": "🏷️",
          "title": "VolksRat71/bambu-ams-tag-ui",
          "sub": "Make your AMS recognize third-party filament",
          "desc": "You own an AMS: this writes RFID stickers for cheaper third-party spools so the AMS reads their type and color automatically, with a step-by-step guide. Needs a Proxmark3 Easy, MIFARE Classic 1K CUID stickers and an Apple Silicon Mac for now.",
          "stats": [
            {
              "text": "You own this",
              "hot": true
            },
            {
              "text": "⭐ 41"
            },
            {
              "text": "Created Dec 22"
            },
            {
              "text": "Python"
            }
          ],
          "links": [
            {
              "text": "Repo",
              "url": "https://github.com/VolksRat71/bambu-ams-tag-ui"
            },
            {
              "text": "Step-by-step guide",
              "url": "https://volksrat71.github.io/bambu-ams-tag-ui/"
            }
          ]
        },
        {
          "kind": "github",
          "icon": "🦀",
          "title": "visnia-ai/snappy-and-harambot",
          "sub": "Cute 3D-printed robots: a waving crab and a dancing monkey",
          "desc": "Printable robots with full bills of materials: Snappy the crab and Harambot, a walking, somersaulting monkey with a Raspberry Pi 3 A+ in its head. A great P1S-plus-Pi build to do with a kid. Harambot drives 19 servos: give them their own 5-6 V supply, never the Pi's 5 V pin, and share ground.",
          "stats": [
            {
              "text": "⭐ 29"
            },
            {
              "text": "Created Dec 17"
            },
            {
              "text": "Python"
            },
            {
              "text": "Print on your P1S"
            }
          ],
          "links": [
            {
              "text": "Repo",
              "url": "https://github.com/visnia-ai/snappy-and-harambot"
            }
          ]
        },
        {
          "kind": "github",
          "icon": "🌦️",
          "title": "Badwordz/WeatherStation",
          "sub": "Animated weather station for the Cheap Yellow Display",
          "desc": "Built for your exact board (ESP32-2432S028R). Flash it from Chrome or Edge with no tools, and it pulls free Open-Meteo data with no API key. A brand-new, unproven repo, but a quick way to compare against your own CYD weather build. Use a data-capable USB cable for browser flashing.",
          "stats": [
            {
              "text": "You own this",
              "hot": true
            },
            {
              "text": "Created Dec 24"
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
              "text": "Repo",
              "url": "https://github.com/Badwordz/WeatherStation"
            },
            {
              "text": "Web flasher",
              "url": "https://badwordz.github.io/WeatherStation/"
            }
          ]
        },
        {
          "kind": "github",
          "icon": "🎮",
          "title": "russhughes/s3pad",
          "sub": "Read an Xbox controller in MicroPython on an ESP32-S3",
          "desc": "A single-file MicroPython driver that reads an Xbox Wireless Controller over Bluetooth LE. From Russ Hughes, who makes popular MicroPython display drivers. A handy way to drive a robot car or arm from a real gamepad once you're on an ESP32-S3.",
          "stats": [
            {
              "text": "Created Dec 25"
            },
            {
              "text": "MicroPython"
            },
            {
              "text": "ESP32-S3"
            }
          ],
          "links": [
            {
              "text": "Repo",
              "url": "https://github.com/russhughes/s3pad"
            }
          ]
        },
        {
          "kind": "github",
          "icon": "🕸️",
          "title": "lellosant/EspHaCluster",
          "sub": "Dozens of ESP sensors in Home Assistant on one Wi-Fi slot",
          "desc": "An ESP-NOW mesh where one leader node bridges every sensor to Home Assistant over MQTT, with encryption, so a pile of ESP32s doesn't swamp your router. Remember ESP boards are 3.3 V logic: level-shift any 5 V sensor outputs.",
          "stats": [
            {
              "text": "⭐ 26"
            },
            {
              "text": "Created Dec 16"
            },
            {
              "text": "C++"
            },
            {
              "text": "ESP-NOW + MQTT"
            }
          ],
          "links": [
            {
              "text": "Repo",
              "url": "https://github.com/lellosant/EspHaCluster"
            }
          ]
        },
        {
          "kind": "github",
          "icon": "🦾",
          "title": "lamlilac123/cheap_arm_act",
          "sub": "Low-cost 4-DOF arm that learns from demonstrations",
          "desc": "A sub-$15 4-DOF arm with a camera that learns tasks with ACT (Action Chunking with Transformers) on ROS 2. Docs are in Vietnamese, but the wiring diagrams and Python carry over to ideas for your ACEBOTT arm. Power servos from a separate supply, not the board.",
          "stats": [
            {
              "text": "⭐ 24"
            },
            {
              "text": "Created Dec 16"
            },
            {
              "text": "Python"
            },
            {
              "text": "ROS 2"
            }
          ],
          "links": [
            {
              "text": "Repo",
              "url": "https://github.com/lamlilac123/cheap_arm_act"
            }
          ]
        },
        {
          "kind": "github",
          "icon": "🖨️",
          "title": "DWCD-Bingo/ESP32-PrintBridge",
          "sub": "Give an old USB printer Wi-Fi with an ESP32-S3",
          "desc": "An ESP32-S3 with native USB turns a USB-only printer into a network printer you can use from a phone, no soldering. Only the HP LaserJet 1020 Plus is fully supported so far, and the docs are in Chinese, but it's a neat USB-host project.",
          "stats": [
            {
              "text": "⭐ 31"
            },
            {
              "text": "Created Dec 20"
            },
            {
              "text": "C"
            },
            {
              "text": "ESP32-S3 N16R8"
            }
          ],
          "links": [
            {
              "text": "Repo",
              "url": "https://github.com/DWCD-Bingo/ESP32-PrintBridge"
            }
          ]
        },
        {
          "kind": "github",
          "icon": "📶",
          "title": "jonathanmuller/NoModem",
          "sub": "LTE on a $5 ESP32, still climbing",
          "desc": "Still the hottest ESP32 repo: it's up about 1,200 stars since Tuesday. Fun to read for how radios work, but don't transmit: using cellular bands without a license is illegal.",
          "stats": [
            {
              "text": "⭐ 11,517",
              "hot": true
            },
            {
              "text": "+1,235 since Dec 22"
            },
            {
              "text": "C"
            }
          ],
          "links": [
            {
              "text": "Repo",
              "url": "https://github.com/jonathanmuller/NoModem"
            }
          ]
        },
        {
          "kind": "github",
          "icon": "🏠",
          "title": "thomasgregg/native-more-info-card",
          "sub": "Home Assistant's own controls right on your dashboard",
          "desc": "Puts Home Assistant's native More Info controls straight onto a dashboard card, and you pick which controls show. Saves a tap for the devices you use every day.",
          "stats": [
            {
              "text": "⭐ 64"
            },
            {
              "text": "Created Dec 19"
            },
            {
              "text": "TypeScript"
            }
          ],
          "links": [
            {
              "text": "Repo",
              "url": "https://github.com/thomasgregg/native-more-info-card"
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
          "icon": "🦆",
          "title": "DuckDB dux: Ask Your Data Files Questions",
          "sub": "New free desktop app for exploring local data",
          "desc": "Drag in a CSV or Parquet file and query it with a fast SQL editor, or ask questions in plain English using a local AI, so your data stays on your laptop. Great SQL practice for your data degree. Covered on Python Bytes #510, which also discusses the 2026 Python Developers Survey and uv 0.14.",
          "stats": [
            {
              "text": "Python Bytes Dec 22",
              "hot": true
            },
            {
              "text": "Preview"
            },
            {
              "text": "macOS · Windows"
            },
            {
              "text": "Open source"
            }
          ],
          "links": [
            {
              "text": "DuckDB announcement",
              "url": "https://duckdb.org/2026/12/16/dux-preview.html"
            },
            {
              "text": "Python Bytes #510",
              "url": "https://pythonbytes.fm/episodes/show/510/glazing-dux"
            }
          ]
        },
        {
          "kind": "tool",
          "icon": "⚡",
          "title": "uv 0.14 Shares One Cache Copy per Wheel",
          "sub": "Astral's Python package manager",
          "desc": "uv now stores each wheel once based on its contents, which can cut disk use a lot when you have many projects and virtual environments. The release notes say most people can upgrade without changing anything.",
          "stats": [
            {
              "text": "Released Dec 17"
            },
            {
              "text": "Free · open source"
            }
          ],
          "links": [
            {
              "text": "Release notes",
              "url": "https://github.com/astral-sh/uv/releases/tag/0.14.0"
            }
          ]
        },
        {
          "kind": "tool",
          "icon": "🛩️",
          "title": "MakerWorld Picks: 6 g Glider and a DualSense Stand",
          "sub": "Popular prints for your P1S",
          "desc": "Two popular prints: the NyxFalcon glider weighs just 6 g and is a fun print-and-fly with a kid, and a PS5 DualSense stand for your controller. Both are on today's MakerWorld front page.",
          "stats": [
            {
              "text": "Print on your P1S",
              "hot": true
            },
            {
              "text": "Glider: 21,051 prints"
            },
            {
              "text": "Stand: 14,183 prints"
            }
          ],
          "links": [
            {
              "text": "NyxFalcon glider",
              "url": "https://makerworld.com/en/models/3026590-nyxfalcon-just-6g-high-speed-canard-glider"
            },
            {
              "text": "DualSense stand",
              "url": "https://makerworld.com/en/models/3583443-gta-6-gta-vi-ps5-dualsense-controller-stand"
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
          "icon": "⏱️",
          "title": "Arduino Forum — $15 Round-Screen Weather Station",
          "sub": "A beginner's first ESP32-S3 build",
          "desc": "A newcomer built a weather station from a $9 round 360x360 LCD and a $6 ESP32-S3, showing time, temperature, humidity, wind and UV that change color based on Open-Meteo data. Lots of layout feedback in the thread, and a good reference for your CYD desk display.",
          "stats": [
            {
              "text": "Dec 22"
            },
            {
              "text": "31 posts"
            },
            {
              "text": "286 views · 20 likes"
            }
          ],
          "links": [
            {
              "text": "Thread",
              "url": "https://forum.arduino.cc/t/1472458"
            }
          ]
        },
        {
          "kind": "data",
          "icon": "🧲",
          "title": "Hackaday — First STEM Motor Kit, No Soldering",
          "sub": "A 3D-printed pulse motor a kid can build",
          "desc": "Polykit's motor uses two copper coils, one transistor, a breadboard, a 9 V battery and a bit of LEGO, with instructions written for total beginners. Print the parts on your P1S and build it with your kid. The coils can get warm if left running, so unplug the battery when you're done.",
          "stats": [
            {
              "text": "Hackaday Dec 24",
              "hot": true
            },
            {
              "text": "No soldering"
            },
            {
              "text": "9 V battery"
            }
          ],
          "links": [
            {
              "text": "Build page",
              "url": "https://polykit.rocks/3d-printed-magnet-pulse-motor-one-transistor/"
            },
            {
              "text": "Hackaday write-up",
              "url": "https://hackaday.com/2026/12/24/first-stem-project-two-coils-one-transistor-no-soldering/"
            }
          ]
        },
        {
          "kind": "data",
          "icon": "🧵",
          "title": "Bambu Forum — Are Spools Getting Lighter?",
          "sub": "Plus MakerWorld's new real-photo rule",
          "desc": "A popular thread says Bambu 1 kg spools seem to hold less filament than a year ago. Worth weighing your next spool. Another big thread asks why MakerWorld still shows renders now that real printed photos have been required since Dec 20.",
          "stats": [
            {
              "text": "You own this",
              "hot": true
            },
            {
              "text": "Spools: 21 likes"
            },
            {
              "text": "Photo rule: 74 posts"
            }
          ],
          "links": [
            {
              "text": "Spool thread",
              "url": "https://forum.bambulab.com/t/264960"
            },
            {
              "text": "Cover image thread",
              "url": "https://forum.bambulab.com/t/264979"
            }
          ]
        },
        {
          "kind": "data",
          "icon": "🔒",
          "title": "Hacker News — SmartThings API Goes Paid",
          "sub": "Another reason for local-first smart home",
          "desc": "Samsung ended free and legacy SmartThings API access after Dec 15, which changes how its Home Assistant integration works. A good argument for picking Zigbee, Thread and ESPHome devices that Home Assistant controls locally.",
          "stats": [
            {
              "text": "HN 284 points"
            },
            {
              "text": "22 comments"
            }
          ],
          "links": [
            {
              "text": "SmartThings notice",
              "url": "https://community.smartthings.com/t/changes-to-the-smartthings-integration-for-home-assistant-what-s-happening-and-what-you-need-to-do/311942"
            },
            {
              "text": "HN thread",
              "url": "https://news.ycombinator.com/item?id=51034783"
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
          "icon": "🍎",
          "title": "The Hackintosh Is Back, on a Raspberry Pi",
          "sub": "Jeff Geerling",
          "desc": "Jeff tests Pectin, which runs macOS directly on a Pi 5: what works, what doesn't, and how fast it is. The biggest maker video of the week.",
          "stats": [
            {
              "text": "499,514 in 22 hr",
              "hot": true
            },
            {
              "text": "Jeff Geerling"
            }
          ],
          "links": [
            {
              "text": "Watch",
              "url": "https://www.youtube.com/watch?v=0pWoH1fNruA"
            }
          ]
        },
        {
          "kind": "yt",
          "icon": "🚁",
          "title": "Building an ESP32 Drone From Scratch",
          "sub": "Spencer Baum",
          "desc": "Explains the transistors, MOSFETs and circuit design behind a scratch-built ESP32 drone, a good step toward robotics. Motors pull big current, so use MOSFETs, never drive them from GPIO, and handle LiPo packs carefully.",
          "stats": [
            {
              "text": "41,936 in 5 days"
            },
            {
              "text": "Spencer Baum"
            }
          ],
          "links": [
            {
              "text": "Watch",
              "url": "https://www.youtube.com/watch?v=_pl5OMtOFrI"
            }
          ]
        },
        {
          "kind": "yt",
          "icon": "📻",
          "title": "Turn an ESP32 into a Radio",
          "sub": "DroneBot Workshop",
          "desc": "Software-defined radio on an ESP32, explained in DroneBot's beginner-friendly style. Its views almost doubled since Tuesday. Listening is fine; don't transmit without a license.",
          "stats": [
            {
              "text": "303,823 in 4 days"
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
          "icon": "🪵",
          "title": "French Cleat Wall: Tool Holders From Scrap Wood",
          "sub": "Maker Hub YYC",
          "desc": "A tour of simple French cleat tool holders made from scrap wood with ordinary shop tools. Good ideas to copy for the cleat wall you want to build with your table saw and miter saw. Small channel, so modest views.",
          "stats": [
            {
              "text": "1,081 in 4 days"
            },
            {
              "text": "Woodworking build"
            }
          ],
          "links": [
            {
              "text": "Watch",
              "url": "https://www.youtube.com/watch?v=Dfh73wU3RAI"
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
          "icon": "🪟",
          "title": "Azul: Stained Glass of Sintra — Now on Board Game Arena",
          "sub": "Michael Kiesling's Azul sequel",
          "desc": "Board Game Arena's holiday release. Draft colored glass and fill palace windows, with a glazier who only moves right. It has a tutorial and is free to play online, so you can try it before buying.",
          "stats": [
            {
              "text": "Newest BGA headline",
              "hot": true
            },
            {
              "text": "Play online"
            },
            {
              "text": "Tutorial included"
            }
          ],
          "links": [
            {
              "text": "Play on BGA",
              "url": "https://boardgamearena.com/gamepanel?game=azulstainedglassofsintra"
            },
            {
              "text": "BGA news",
              "url": "https://en.boardgamearena.com/headlines"
            }
          ]
        },
        {
          "kind": "fire",
          "icon": "🕵️",
          "title": "Scotland Yard Duel",
          "sub": "Ravensburger, coming in 2027",
          "desc": "A 2-player card version of the classic: the detective flips cards on a 5x5 grid to find Mister X while Mister X keeps swapping them. Quick and family-friendly.",
          "stats": [
            {
              "text": "$19.99"
            },
            {
              "text": "2 players · Ages 8+"
            },
            {
              "text": "10-20 min"
            }
          ],
          "links": [
            {
              "text": "ICv2 announcement",
              "url": "https://icv2.com/articles/news/view/64160/ravensburger-reimagines-classic-scotland-yard-board-game"
            }
          ]
        },
        {
          "kind": "fire",
          "icon": "🃏",
          "title": "Flip 7 Is Still on the BGG Hotness",
          "sub": "Your family's favorite keeps trending",
          "desc": "You own Flip 7, and it's still on BoardGameGeek's hotness list this week next to Wingspan Pocket and Got Five!. Still one of the most-watched games on the site, so it remains a safe pick to bring to any game night.",
          "stats": [
            {
              "text": "You own this",
              "hot": true
            },
            {
              "text": "BGG hotness Dec 25"
            }
          ],
          "links": [
            {
              "text": "BGG hotness",
              "url": "https://boardgamegeek.com/hotness"
            }
          ]
        },
        {
          "kind": "fire",
          "icon": "🎬",
          "title": "Dice Tower: Top 10 Games of 2025, Revisited",
          "sub": "Year-end picks a year later",
          "desc": "The Dice Tower crew looks at which of last year's top games still hit the table, a useful filter before buying something for family game night.",
          "stats": [
            {
              "text": "40,622 in 4 days"
            },
            {
              "text": "The Dice Tower"
            }
          ],
          "links": [
            {
              "text": "Watch",
              "url": "https://www.youtube.com/watch?v=KGiXCAwDYi8"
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
          "sub": "Runs to Jan 20",
          "desc": "The big holiday sale is on. Highlights include Resident Evil Requiem for $39.89 (43% off) and BeamNG.drive for $19.99. Some titles leave the sale early.",
          "stats": [
            {
              "text": "Ends Jan 20",
              "hot": true
            },
            {
              "text": "RE Requiem $39.89"
            },
            {
              "text": "BeamNG $19.99"
            }
          ],
          "links": [
            {
              "text": "Deals page",
              "url": "https://store.playstation.com/en-us/pages/deals"
            },
            {
              "text": "PS Blog",
              "url": "https://blog.playstation.com/2026/12/21/playstation-stores-holiday-sale-promotion-starts-december-21/"
            }
          ]
        },
        {
          "kind": "fire",
          "icon": "🧟",
          "title": "Resident Evil Requiem: Echoes of Spencer DLC",
          "sub": "Story DLC starring Canine",
          "desc": "Pre-orders opened Dec 22 for the story DLC and the Anniversary Edition, both launching March 19, 2027. Pairs well with the sale price on the base game.",
          "stats": [
            {
              "text": "Out Mar 19, 2027"
            },
            {
              "text": "Pre-orders live"
            }
          ],
          "links": [
            {
              "text": "PS Blog",
              "url": "https://blog.playstation.com/2026/12/22/inside-echoes-of-spencer-with-resident-evil-requiems-producer-pre-orders-live-today/"
            }
          ]
        },
        {
          "kind": "fire",
          "icon": "🧩",
          "title": "S.T.A.L.K.E.R. 2 Gets Mods on PS5",
          "sub": "Official in-game Mod Browser",
          "desc": "Official mod support arrived on PS5 Dec 21, with a Mod Browser built into the game. Mods are still rare on console, so this is worth watching.",
          "stats": [
            {
              "text": "Dec 21"
            },
            {
              "text": "Free update"
            }
          ],
          "links": [
            {
              "text": "PS Blog",
              "url": "https://blog.playstation.com/2026/12/21/s-t-a-l-k-e-r-2-mods-arrive-on-ps5-ready-to-install-today/"
            }
          ]
        },
        {
          "kind": "fire",
          "icon": "🛹",
          "title": "PS Plus Monthly: Tony Hawk's Pro Skater 3+4",
          "sub": "Last call for December's games",
          "desc": "Claim December's monthly games, including Tony Hawk's Pro Skater 3+4, before January's lineup replaces them.",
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
              "text": "PS Blog",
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
          "icon": "🔌",
          "title": "Arduino Holiday Promo",
          "sub": "Official Arduino store",
          "desc": "Last days of the sale. The Starter Kit R4 (15 guided projects) is $61.75, down from $95, and the UNO Q Arcade Bundle for building handheld games is $85.22, down from $113.63.",
          "stats": [
            {
              "text": "Ends Dec 30",
              "hot": true
            },
            {
              "text": "Starter Kit R4 35% off"
            },
            {
              "text": "UNO Q Arcade 25% off"
            }
          ],
          "links": [
            {
              "text": "Holiday deals",
              "url": "https://store-usa.arduino.cc/pages/holiday"
            }
          ]
        },
        {
          "kind": "tool",
          "icon": "🎲",
          "title": "Asmodee Store: Azul, Catan Junior and Ticket to Ride",
          "sub": "Family classics 20% off",
          "desc": "Azul is $31.99 (normally $39.99), a good companion to trying the new Azul on BGA. Catan Junior is $30.39 (normally $37.99) for younger players, and Ticket to Ride Europe is $39.99 (normally $49.99). No end date is listed.",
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
              "text": "On-sale page",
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
