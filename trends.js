// Trends tab content for maker-hub. Rendered by trends-render.js.
// This is the ONLY file the scheduled refresh task rewrites.
// Keep it valid JS: window.TRENDS = { ... };  (JSON-style object, double quotes)
window.TRENDS = {
  "updated": "2027-01-01",
  "updatedLabel": "January 1, 2027",
  "tiles": [
    {
      "icon": "🚀",
      "label": "ESP32-S31 Hands-On",
      "text": "Espressif's new RISC-V chip with Wi-Fi 6 and Bluetooth 5.4 gets a first test",
      "color": "cyan",
      "url": "https://ovalt1nejenk1ns.github.io/maker-hub/trends/index.html#esp32-s31-the-best-esp32-period"
    },
    {
      "icon": "🏰",
      "label": "Castle Build for a Kid",
      "text": "Spruce panels plus P1S-printed hinges turn the IKEA FLISAT into a folding castle",
      "color": "green",
      "url": "https://ovalt1nejenk1ns.github.io/maker-hub/trends/index.html#instructables-folding-wooden-castle-for-the-ikea-flisat"
    },
    {
      "icon": "🎮",
      "label": "PS Plus for January",
      "text": "Ghost of Yotei Legends and Party Animals from Jan 5; claim December's games by Jan 4",
      "color": "purple",
      "url": "https://ovalt1nejenk1ns.github.io/maker-hub/trends/index.html#ps-plus-january-ghost-of-yotei-legends-and-party-animals"
    },
    {
      "icon": "🪐",
      "label": "New LEGO Technic Planets",
      "text": "100+ January sets are out, including a geared Solar System to build together",
      "color": "amber",
      "url": "https://ovalt1nejenk1ns.github.io/maker-hub/trends/index.html#lego-january-sets-solar-system-planets-in-orbit"
    }
  ],
  "sections": [
    {
      "title": "🔥 GitHub Trending — January 1, 2027",
      "color": "green",
      "tag": "esp32 radio · ai wiring · tiny unix · printable ha node",
      "type": "cards",
      "items": [
        {
          "kind": "github",
          "icon": "📡",
          "title": "kbeckmann/esp32-multiband-sdr",
          "sub": "SDR receiver on a $5 ESP32-C6",
          "desc": "A software-defined radio receiver running on a plain ESP32-C6, tuning bands from 363 MHz up to 7.3 GHz. Created Dec 29 and already past 200 stars: a cheap way to explore radio with the kind of board already in your parts bin.",
          "stats": [
            {
              "text": "⭐ 206",
              "hot": true
            },
            {
              "text": "Created Dec 29"
            },
            {
              "text": "C"
            },
            {
              "text": "ESP32-C6"
            }
          ],
          "links": [
            {
              "text": "GitHub",
              "url": "https://github.com/kbeckmann/esp32-multiband-sdr"
            }
          ]
        },
        {
          "kind": "github",
          "icon": "🧰",
          "title": "Keven-Crick/hardwire",
          "sub": "AI wiring planner + firmware flasher",
          "desc": "A local AI workbench for ESP32, Arduino, Pico and STM32: tell it the parts you own and it plans the wiring in 3D, then writes and flashes the firmware. Handy for a near-beginner, but still check its wiring against the datasheet: a wrong 5 V-to-3.3 V hookup can kill an ESP32 pin.",
          "stats": [
            {
              "text": "⭐ 294",
              "hot": true
            },
            {
              "text": "Created Dec 29"
            },
            {
              "text": "JavaScript"
            }
          ],
          "links": [
            {
              "text": "GitHub",
              "url": "https://github.com/Keven-Crick/hardwire"
            }
          ]
        },
        {
          "kind": "github",
          "icon": "🐧",
          "title": "RoanBrand/espix",
          "sub": "Unix-like OS for the ESP32",
          "desc": "A small Unix-like kernel and shell for the ESP32, built on ESP-IDF. It hit 116 points on Hacker News on Dec 31: a fun way to learn how an operating system works on a board that costs a few dollars.",
          "stats": [
            {
              "text": "⭐ 275",
              "hot": true
            },
            {
              "text": "HN 116 points"
            },
            {
              "text": "C"
            }
          ],
          "links": [
            {
              "text": "GitHub",
              "url": "https://github.com/RoanBrand/espix"
            },
            {
              "text": "HN thread",
              "url": "https://news.ycombinator.com/item?id=51128948"
            }
          ]
        },
        {
          "kind": "github",
          "icon": "🎞️",
          "title": "emresurucu/ELV1",
          "sub": "Live video on an ESP32-S3",
          "desc": "Real-time 24 FPS video at 800x448 on an ESP32-S3 with no video hardware, using its own codec. A good peek at how far these chips can be pushed for display projects.",
          "stats": [
            {
              "text": "⭐ 172",
              "hot": true
            },
            {
              "text": "Created Dec 24"
            },
            {
              "text": "C"
            },
            {
              "text": "ESP32-S3"
            }
          ],
          "links": [
            {
              "text": "GitHub",
              "url": "https://github.com/emresurucu/ELV1"
            }
          ]
        },
        {
          "kind": "github",
          "icon": "🧊",
          "title": "rossmarkflo/voice-cube",
          "sub": "Printable HA voice + sensor node",
          "desc": "An open-hardware Home Assistant room node in a 3D-printed cube: local voice, LED ring, sensors, plus IR and 433 MHz, all on ESPHome. Print the cube on your P1S; budget power for the LED ring, since it can draw more than a USB port or the ESP32's 3.3 V pin should supply.",
          "stats": [
            {
              "text": "⭐ 30"
            },
            {
              "text": "Created Dec 24"
            },
            {
              "text": "ESPHome"
            },
            {
              "text": "Print on your P1S"
            }
          ],
          "links": [
            {
              "text": "GitHub",
              "url": "https://github.com/rossmarkflo/voice-cube"
            }
          ]
        },
        {
          "kind": "github",
          "icon": "📐",
          "title": "afterlight-engineering/open-maker",
          "sub": "Text-to-CAD for printable parts",
          "desc": "Free, open-source AI text-to-CAD for 3D printing: describe a part, get a model, and slice several plates with OrcaSlicer. Worth a try for quick brackets and boxes before you reach for Fusion 360.",
          "stats": [
            {
              "text": "⭐ 347",
              "hot": true
            },
            {
              "text": "Created Dec 23"
            },
            {
              "text": "Python"
            }
          ],
          "links": [
            {
              "text": "GitHub",
              "url": "https://github.com/afterlight-engineering/open-maker"
            }
          ]
        }
      ]
    },
    {
      "title": "🛠️ Tools Making Waves in 2027",
      "color": "amber",
      "type": "cards",
      "items": [
        {
          "kind": "tool",
          "icon": "🎙️",
          "title": "Python Bytes #511: Predictions for 2027",
          "desc": "A short 17-minute solo episode: six Python and tech predictions for 2027, each with a December 2026 number to score next year. For you, the ones that matter are #1 (Python keeps growing, good news for a learner) and #2 (more developers using AI coding agents).",
          "stats": [
            {
              "text": "Python Bytes Dec 30",
              "hot": true
            },
            {
              "text": "17 min"
            }
          ],
          "links": [
            {
              "text": "Episode page",
              "url": "https://pythonbytes.fm/episodes/show/511/michaels-predictions-for-2027"
            }
          ]
        },
        {
          "kind": "tool",
          "icon": "🌸",
          "title": "Hackster: ChronoBloom LED Ring Clock",
          "desc": "A 3D-printed three-ring LED clock on an ESP32-C3 that shifts its light to pull you out of hyperfocus. Printable on your P1S and a nice next step after the CYD clock. Power the LED rings from a proper 5 V supply, not the ESP32's pins, and share ground.",
          "stats": [
            {
              "text": "Trending on Hackster",
              "hot": true
            },
            {
              "text": "Intermediate"
            },
            {
              "text": "ESP32-C3"
            }
          ],
          "links": [
            {
              "text": "Hackster project",
              "url": "https://www.hackster.io/joe-schmidt2/chronobloom-an-led-ring-clock-that-nudges-you-to-look-up-ebe86d"
            }
          ]
        },
        {
          "kind": "tool",
          "icon": "🪐",
          "title": "LEGO January Sets: Solar System Planets in Orbit",
          "desc": "Over 100 new LEGO sets went on sale Jan 1. The pick for a young builder is Technic 42254 Solar System Planets in Orbit ($99.99, ages 10+, so build it together): a geared model that shows how the planets move. Also new: the 11391 Clock Tower modular.",
          "stats": [
            {
              "text": "On sale Jan 1",
              "hot": true
            },
            {
              "text": "$99.99"
            },
            {
              "text": "Ages 10+"
            }
          ],
          "links": [
            {
              "text": "Brickset",
              "url": "https://brickset.com/article/137613/january-releases-available-now!"
            },
            {
              "text": "Set 42254",
              "url": "https://brickset.com/sets/42254-1"
            }
          ]
        },
        {
          "kind": "tool",
          "icon": "🧮",
          "title": "Free Print Cost Calculator for Bambu Studio",
          "desc": "Export the sliced plate from Bambu Studio and drop the .gcode.3mf on this free browser tool: it reads grams and print time, then adds electricity, printer wear and a failure allowance. Files stay in your browser. Shared on the Bambu Lab forum on Dec 26.",
          "stats": [
            {
              "text": "You own this",
              "hot": true
            },
            {
              "text": "Free, no account"
            },
            {
              "text": "Bambu forum Dec 26"
            }
          ],
          "links": [
            {
              "text": "Forum thread",
              "url": "https://forum.bambulab.com/t/265113"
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
          "icon": "🏰",
          "title": "Instructables: Folding Wooden Castle for the IKEA FLISAT",
          "desc": "A 6-step build that turns the IKEA FLISAT dollhouse into a folding castle with a courtyard and watchtower. Cut 14 parts from 18 mm spruce panel (cut drawings included), round over and sand, then print the hinges, brackets and tower crown on your P1S. A fun power-tool project to build for a kid.",
          "stats": [
            {
              "text": "Featured Dec 29",
              "hot": true
            },
            {
              "text": "6 steps + cut drawings"
            },
            {
              "text": "Wood + PLA"
            }
          ],
          "links": [
            {
              "text": "Instructables",
              "url": "https://www.instructables.com/Folding-Wooden-Castle-Extension-for-the-IKEA-FLISA/"
            }
          ]
        },
        {
          "kind": "data",
          "icon": "🧠",
          "title": "Hackaday: A Pile of Matchboxes That Learns",
          "desc": "MENACE, the 1961 machine that learns tic-tac-toe with 304 matchboxes and colored beads. A great kitchen-table lesson in how machine learning works: build a small version and let a kid play against it, or try the online simulator first.",
          "stats": [
            {
              "text": "Hackaday Dec 30",
              "hot": true
            },
            {
              "text": "Kid-friendly"
            },
            {
              "text": "No electronics"
            }
          ],
          "links": [
            {
              "text": "Hackaday",
              "url": "https://hackaday.com/2026/12/30/even-a-pile-of-matchboxes-can-learn/"
            },
            {
              "text": "MENACE simulator",
              "url": "https://www.mscroggs.co.uk/menace/"
            }
          ]
        },
        {
          "kind": "data",
          "icon": "⏱️",
          "title": "Arduino Forum: Keeping ESP32 NTP Time Reliable",
          "desc": "A deep thread on ESP32 clock quirks: the sync status can report success while the clock is hundreds of years off, and sync can fail to come back after a Wi-Fi drop. Worth reading before your next CYD clock sketch.",
          "stats": [
            {
              "text": "Dec 28"
            },
            {
              "text": "26 posts"
            },
            {
              "text": "251 views"
            }
          ],
          "links": [
            {
              "text": "Forum thread",
              "url": "https://forum.arduino.cc/t/1473366"
            }
          ]
        },
        {
          "kind": "data",
          "icon": "🏠",
          "title": "Hacker News: Home Assistant, Beyond the Light Switch",
          "desc": "A write-up on using Home Assistant for much more than lights, which drew 185 points and 99 comments on Dec 31. Good ideas for where to take a homelab setup next. No new HA release since 2026.12.4 (Dec 28); 2027.1 is next.",
          "stats": [
            {
              "text": "HN 185 points",
              "hot": true
            },
            {
              "text": "99 comments"
            }
          ],
          "links": [
            {
              "text": "Article",
              "url": "https://dr-knz.net/ha/"
            },
            {
              "text": "HN thread",
              "url": "https://news.ycombinator.com/item?id=51133521"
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
          "icon": "🚀",
          "title": "ESP32-S31: The Best ESP32. Period!",
          "desc": "Volos Projects tries Espressif's new ESP32-S31: dual-core RISC-V up to 320 MHz with Wi-Fi 6, Bluetooth 5.4 and Thread/Zigbee. A look at the next board to buy for display and smart-home builds.",
          "stats": [
            {
              "text": "89,912 in 1 day",
              "hot": true
            },
            {
              "text": "Volos Projects"
            }
          ],
          "links": [
            {
              "text": "Watch",
              "url": "https://www.youtube.com/watch?v=9x8vEB14V7c"
            },
            {
              "text": "Espressif ESP32-S31",
              "url": "https://www.espressif.com/en/products/socs/esp32-s31"
            }
          ]
        },
        {
          "kind": "yt",
          "icon": "🖨️",
          "title": "Bambu Studio for Beginners: The Tools You'll Actually Use",
          "desc": "A tour of the Bambu Studio tools that matter day to day. Bambu Studio is the slicer for your P1S, so this is a quick way to pick up tricks you may have skipped.",
          "stats": [
            {
              "text": "You own this",
              "hot": true
            },
            {
              "text": "55,234 in 5 days",
              "hot": true
            },
            {
              "text": "The Custom Corner"
            }
          ],
          "links": [
            {
              "text": "Watch",
              "url": "https://www.youtube.com/watch?v=9inDYH-1kh8"
            }
          ]
        },
        {
          "kind": "yt",
          "icon": "📊",
          "title": "Power BI: One Day Dashboard Workshop",
          "desc": "A full build-along that takes a Power BI dashboard from raw data to finished report in one session. Good practice material for the data side of your degree.",
          "stats": [
            {
              "text": "35,438 in 4 days",
              "hot": true
            },
            {
              "text": "Excelized"
            }
          ],
          "links": [
            {
              "text": "Watch",
              "url": "https://www.youtube.com/watch?v=oQkTYZAqmYg"
            }
          ]
        },
        {
          "kind": "yt",
          "icon": "⚙️",
          "title": "LEGO Technic: Steer by Wire vs Rack and Pinion",
          "desc": "A short side-by-side of two LEGO Technic steering systems. A quick STEM watch to pair with a kid's LEGO build, and to explain gears and linkages.",
          "stats": [
            {
              "text": "585,683 in 6 days",
              "hot": true
            },
            {
              "text": "Clever-Gears"
            }
          ],
          "links": [
            {
              "text": "Watch",
              "url": "https://www.youtube.com/watch?v=gYRX1kXy53E"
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
          "icon": "🧵",
          "title": "Fadenfroh",
          "desc": "A cozy embroidery-themed card game from Alexander Pfister (Great Western Trail) and Jordy Adan (Cartographers): layer cloth, thread and needle cards into garden pictures as goals change each round. 1-4 players, ages 8+, about 30 minutes. Pandasaurus brings it to North America on Jan 22.",
          "stats": [
            {
              "text": "Jan 22",
              "hot": true
            },
            {
              "text": "$29.95"
            },
            {
              "text": "Ages 8+ · 30 min"
            }
          ],
          "links": [
            {
              "text": "ICv2",
              "url": "https://icv2.com/articles/news/view/64186/pandasaurus-stitches-up-fadenfroh"
            }
          ]
        },
        {
          "kind": "fire",
          "icon": "🧭",
          "title": "The Crew: Journey to the Ends of the Earth — on BGA",
          "desc": "The newest co-op trick-taking game in The Crew series is now free to play on Board Game Arena: win or lose together across 25 stages with only limited hints. Trick-taking should feel familiar after your family's Clubs Trump nights.",
          "stats": [
            {
              "text": "BGA Dec 30",
              "hot": true
            },
            {
              "text": "Co-op"
            },
            {
              "text": "Play online"
            }
          ],
          "links": [
            {
              "text": "Play on BGA",
              "url": "https://boardgamearena.com/gamepanel?game=thecrewjourneyendearth"
            },
            {
              "text": "BGA news",
              "url": "https://en.boardgamearena.com/headlines"
            }
          ]
        },
        {
          "kind": "fire",
          "icon": "🚀",
          "title": "Wild Space — New Year's Day on BGA",
          "desc": "BGA opened 2027 with Wild Space: recruit a crew of space animals and robots, chain combos and explore planets to become the richest captain. A light set-collection card game that suits family night.",
          "stats": [
            {
              "text": "BGA Jan 1",
              "hot": true
            },
            {
              "text": "Set collection"
            },
            {
              "text": "Play online"
            }
          ],
          "links": [
            {
              "text": "Play on BGA",
              "url": "https://boardgamearena.com/gamepanel?game=wildspace"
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
          "icon": "🎮",
          "title": "PS Plus January: Ghost of Yotei Legends and Party Animals",
          "desc": "January's monthly games are Ghost of Yotei Legends, Kena: Bridge of Spirits, Party Animals and Tails of Iron 2, playable Jan 5 to Feb 1 on every PS Plus plan. Party Animals is an easy family couch pick. December's games (Tony Hawk's Pro Skater 3+4 and more) can still be claimed until Jan 4.",
          "stats": [
            {
              "text": "From Jan 5",
              "hot": true
            },
            {
              "text": "Claim Dec games by Jan 4"
            },
            {
              "text": "All PS Plus plans"
            }
          ],
          "links": [
            {
              "text": "PlayStation Blog",
              "url": "https://blog.playstation.com/2026/12/30/playstation-plus-monthly-games-for-january-ghost-of-yotei-legends-kena-bridge-of-spirits-party-animals-tails-of-iron-2-whiskers-of-winter/"
            }
          ]
        },
        {
          "kind": "fire",
          "icon": "🏎️",
          "title": "January PS5 Releases: Forza Horizon 6 on Jan 26",
          "desc": "Push Square's 2027 release list puts Forza Horizon 6 on PS5 on Jan 26, with Broken Sword: The Smoking Mirror Reforged and Panzer Dragoon II Zwei: Remake both on Jan 21.",
          "stats": [
            {
              "text": "Jan 26",
              "hot": true
            },
            {
              "text": "Push Square"
            }
          ],
          "links": [
            {
              "text": "Push Square release dates",
              "url": "https://www.pushsquare.com/guides/ps5-release-dates"
            }
          ]
        },
        {
          "kind": "fire",
          "icon": "🛒",
          "title": "PS Store Holiday Sale: Push Square's Picks",
          "desc": "The sale runs through Jan 20, but many discounts end Jan 9. Push Square's list only includes games it scored 7/10 or higher, and many are at their lowest price yet.",
          "stats": [
            {
              "text": "Picks end Jan 9",
              "hot": true
            },
            {
              "text": "Sale ends Jan 20"
            },
            {
              "text": "Up to 75% off"
            }
          ],
          "links": [
            {
              "text": "Push Square picks",
              "url": "https://www.pushsquare.com/features/60plus-ps5-games-to-buy-in-ps-stores-massive-january-sale-north-americaeurope"
            },
            {
              "text": "PS Store deals",
              "url": "https://store.playstation.com/en-us/pages/deals"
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
          "icon": "🧵",
          "title": "Bambu Lab Holiday Sale — Ends Jan 5",
          "desc": "Last few days: the Bambu Lab US store's holiday sale ends Jan 5 at 3 AM EST. Filament deals start with PLA from $9, and Maker's Supply kits are up to 40% off in bulk. Stock up on AMS spools for your P1S.",
          "stats": [
            {
              "text": "You own this",
              "hot": true
            },
            {
              "text": "Ends Jan 5",
              "hot": true
            },
            {
              "text": "PLA from $9"
            },
            {
              "text": "Kits up to 40% off"
            }
          ],
          "links": [
            {
              "text": "Bambu Lab store",
              "url": "https://us.store.bambulab.com/"
            }
          ]
        },
        {
          "kind": "tool",
          "icon": "🔌",
          "title": "SparkFun USB Power Meter — Deal of the Week",
          "desc": "A USB inline meter with a color screen that shows voltage, current and capacity. $29.95 (normally $43.50). It's the easy way to see how much current an ESP32 or LED project really draws before it overloads a USB port or a pin.",
          "stats": [
            {
              "text": "$29.95 (was $43.50)",
              "hot": true
            },
            {
              "text": "31% off"
            },
            {
              "text": "This week only"
            }
          ],
          "links": [
            {
              "text": "SparkFun",
              "url": "https://www.sparkfun.com/usb-power-meter-color-tft-lcd.html"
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
          "icon": "🎮",
          "text": "Push Square — PS5 News",
          "url": "https://www.pushsquare.com/news",
          "meta": "Daily"
        },
        {
          "icon": "🪚",
          "text": "Instructables — Featured Woodworking",
          "url": "https://www.instructables.com/workshop/woodworking/projects/?projectFilter=Featured",
          "meta": "Weekly"
        },
        {
          "icon": "🧱",
          "text": "Brickset — LEGO News",
          "url": "https://brickset.com/",
          "meta": "Live"
        },
        {
          "icon": "🎲",
          "text": "ICv2 — Game News",
          "url": "https://icv2.com/articles/games",
          "meta": "Live"
        }
      ]
    }
  ]
};
