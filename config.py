"""Site config. Add a topic here and it shows up everywhere (feed, nav, dashboards)."""

TOPICS = {
    "python": {
        "short": "Python",          # compact label for nav chips
        "color": "#3ef0ff",       # accent used for this topic across the site
        "label": "Python",
        "icon": "🐍",
        "blurb": "Libraries, learning repos and data-analysis tooling.",
        "github_queries": [
            "language:python created:>{since} stars:>30",
            "topic:data-analysis pushed:>{since} stars:>300",
        ],
        "hn_query": "python",
        "news_feeds": [("Planet Python", "https://planetpython.org/rss20.xml"), ("Real Python", "https://realpython.com/atom.xml")],
    },
    "3d-printing": {
        "short": "3D Print",          # compact label for nav chips
        "color": "#ff8a3d",       # accent used for this topic across the site
        "label": "3D Printing",
        "icon": "🧊",
        "blurb": "Slicers, firmware, models and printer tinkering.",
        "github_queries": [
            "topic:3d-printing pushed:>{since} stars:>100",
            "topic:klipper pushed:>{since} stars:>50",
        ],
        "hn_query": "3d printing",
        "news_feeds": [("Prusa Blog", "https://blog.prusa3d.com/feed/")],
    },
    "woodworking": {
        "short": "Wood",          # compact label for nav chips
        "color": "#e0b36a",       # accent used for this topic across the site
        "label": "Woodworking",
        "icon": "🪵",
        "blurb": "Projects to build with hand tools and power tools, with plans, how-to videos and shop basics.",
        "projects": True,          # projects come first, all of them, with tool filters
        "github_queries": [],      # GitHub's woodworking repos are nearly all CNC software
        "hn_query": None,
        "skip": r"\bcnc\b|laser|xtool|giveaway",   # headlines and videos to leave out
        "news_feeds": [("Wood and Shop", "https://woodandshop.com/feed/"), ("Saws on Skates", "https://sawsonskates.com/feed/"),
                       ("Lost Art Press", "https://blog.lostartpress.com/feed/")],
        "video_feeds": [("Paul Sellers", "https://www.youtube.com/feeds/videos.xml?channel_id=UCc3EpWncNq5QL0QhwUNQb7w"),
                        ("Rex Krueger", "https://www.youtube.com/feeds/videos.xml?channel_id=UCj4SLNED1DiNPHComZTCbzw"),
                        ("Wood By Wright", "https://www.youtube.com/feeds/videos.xml?channel_id=UCQNFJVAUF-qWtK0dawxcOaQ"),
                        ("DIY Montreal", "https://www.youtube.com/feeds/videos.xml?channel_id=UCCvA0z4c_gJnlbCzvGtTX5w"),
                        ("Bourbon Moth", "https://www.youtube.com/feeds/videos.xml?channel_id=UCQ_bmgSrYsQS0LboA_tZpEw")],
    },
    "robotics": {
        "short": "Robotics",          # compact label for nav chips
        "color": "#7cff9b",       # accent used for this topic across the site
        "label": "Arduino · ESP32 · Robotics",
        "icon": "🤖",
        "blurb": "Microcontrollers, sensors, motors and hobby robots.",
        "github_queries": [
            "topic:esp32 created:>{since} stars:>100",
            "topic:arduino pushed:>{since} stars:>500",
            "topic:robotics created:>{since} stars:>200",
        ],
        "hn_query": "esp32",
        "news_feeds": [("Hackaday", "https://hackaday.com/feed/"), ("Arduino Blog", "https://blog.arduino.cc/feed/")],
    },
    "data": {
        "short": "Data",          # compact label for nav chips
        "color": "#a78bfa",       # accent used for this topic across the site
        "label": "Data Analytics",
        "icon": "📈",
        "blurb": "pandas, SQL, visualization and the analytics toolchain.",
        "github_queries": [
            "topic:duckdb pushed:>{since} stars:>1000",
            "topic:data-visualization pushed:>{since} stars:>1000",
            "topic:pandas pushed:>{since} stars:>1000",
        ],
        "hn_query": "data analysis",
        "news_feeds": [("KDnuggets", "https://www.kdnuggets.com/feed")],
    },
    "games": {
        "short": "Games",          # compact label for nav chips
        "color": "#ff5fd2",       # accent used for this topic across the site
        "label": "Game Night",
        "icon": "🎲",
        "blurb": "Board and card games: what to play tonight, new releases, reviews, rules and my scorekeepers.",
        "github_queries": [],      # no repo radar here: game news and videos are more useful
        "hn_query": None,          # Hacker News isn't a good source for tabletop games
        "news_feeds": [("BoardGameWire", "https://boardgamewire.com/index.php/feed/"),
                       ("Board Game Quest", "https://boardgamequest.com/feed/"),
                       ("Meeple Mountain", "https://www.meeplemountain.com/feed/"),
                       ("The Board Game Family", "https://www.theboardgamefamily.com/feed/")],
        "video_feeds": [("Watch It Played", "https://www.youtube.com/feeds/videos.xml?channel_id=UCGK9n7svoIjuaQfRIBJXkqQ"),
                        ("Shut Up & Sit Down", "https://www.youtube.com/feeds/videos.xml?channel_id=UCyRhIGDUKdIOw07Pd8pHxCw"),
                        ("The Dice Tower", "https://www.youtube.com/feeds/videos.xml?channel_id=UCiwBbXQlljGjKtKhcdMliRA"),
                        ("Board Game Hangover", "https://www.youtube.com/feeds/videos.xml?channel_id=UCbZD84iCEOi1fGV9gJ_UyjA")],
    },
    "ps5": {
        "short": "PS5",
        "color": "#4d8dff",
        "label": "PlayStation 5",
        "icon": "🎮",
        "blurb": "PS5 news, new games and trailers, family settings, and DualSense maker projects.",
        "github_queries": ["topic:dualsense pushed:>{since} stars:>20"],
        "exclude": r"jailbreak|exploit|kernel|payload|homebrew|cheat|bypass|crack|piracy",
        "hn_query": None,
        "news_feeds": [("PlayStation Blog", "https://blog.playstation.com/feed/"),
                       ("Push Square", "https://www.pushsquare.com/feeds/latest"),
                       ("PlayStation LifeStyle", "https://www.playstationlifestyle.net/feed/")],
        "video_feeds": [("PlayStation", "https://www.youtube.com/feeds/videos.xml?channel_id=UC-2Y8dQb0S6DtpxNgAKoJKA"),
                        ("Push Square", "https://www.youtube.com/feeds/videos.xml?channel_id=UCbI-X9F07inmxYvQKDBOU7Q")],
    },
    "minecraft": {
        "short": "Minecraft",
        "color": "#9ad14b",
        "label": "Minecraft",
        "icon": "⛏️",
        "blurb": "Redstone builds, farms and coding projects to make together, plus Minecraft news and videos.",
        "projects": True,          # projects first, all of them
        "github_queries": [],      # Minecraft repos are mostly mods and servers
        "hn_query": None,
        "skip": r"hack|cheat|x-?ray|dupe|giveaway",
        "project_ask": ("Turn it into an animated story artifact that a young kid can follow. An original little character "
                        "(not Steve, Alex or any other existing character) builds it one piece per step, with one short sentence "
                        "in big text per step and a small job for the kid, like \"You pick where it goes!\". "
                        "Add Play, Back and Next, numbered step buttons, and a \"Read it to me\" button that reads each sentence "
                        "out loud with the browser's speech voice. The last step shows the finished build working. "
                        "Keep it simple and leave out optional parts. Below the animation, for me (the parent): the materials, "
                        "the steps in order, the mistake beginners usually make, and anything that works differently in "
                        "Bedrock on a PS5 than on Java."),
        # "Make your own" box on the Minecraft page: a kid picks or types an idea, Claude builds the animated story
        "story_ask": ("My kid wants to build {idea} in Minecraft. Make it an animated story artifact that a young kid can follow. "
                      "An original little character (not Steve, Alex or any other existing character) builds it one piece per "
                      "step, with one short sentence in big text per step and a small job for the kid, like \"You pick the color!\". "
                      "Add Play, Back and Next, numbered step buttons, and a \"Read it to me\" button that reads each sentence "
                      "out loud with the browser's speech voice. The last step shows the finished build, working if it has "
                      "moving parts. Keep it small enough to build in one sitting, in Creative mode. Below the animation, for me "
                      "(the parent): the blocks to gather, the steps in order, and anything that works differently in Bedrock "
                      "on a PS5 than on Java."),
        "story_ideas": [("🏰", "a castle"), ("🌳", "a treehouse"), ("🚪", "a secret door"), ("🎢", "a roller coaster"),
                        ("🐄", "an animal farm"), ("🚀", "a rocket"), ("🌉", "a bridge"), ("🏠", "a cozy house")],
        "news_feeds": [("Minecraft.net", "https://www.minecraft.net/en-us/feeds/community-content/rss")],
        "video_feeds": [("Minecraft", "https://www.youtube.com/feeds/videos.xml?channel_id=UC1sELGmy5jp5fQUugmuYlXQ"),
                        ("Minecraft Education", "https://www.youtube.com/feeds/videos.xml?channel_id=UC2XjBkW16jGLGSEF9vo4PDA"),
                        ("Grian", "https://www.youtube.com/feeds/videos.xml?channel_id=UCR9Gcq0CMm6YgTzsDxAxjOQ"),
                        ("Mumbo Jumbo", "https://www.youtube.com/feeds/videos.xml?channel_id=UChFur_NwVSbUozOcF_F2kMg")],
    },
    "lego": {
        "short": "LEGO",
        "color": "#ff5a4e",
        "label": "LEGO",
        "icon": "🧱",
        "blurb": "Moving builds, marble runs and LEGO robots, plus custom bricks from the 3D printer and LEGO news.",
        "projects": True,
        "github_queries": [],
        "hn_query": None,
        "skip": r"giveaway|advent calendar|\bdeal(s)?\b|\bsale\b",
        "project_ask": ("I want to build this with my kid. " +
                        "Make it an animated story artifact that a young kid can follow, like a LEGO instruction booklet that comes to life. An original little character (not a LEGO minifigure or any other existing character) builds it one step at a time. Each step shows the few pieces to find (by color and size, like \"a red 2x4 brick\"), slides them into place, and has one short sentence in big text plus a small job for the kid, like \"Find 4 wheels!\". Add Play, Back and Next, numbered step buttons, and a \"Read it to me\" button that reads each sentence out loud with the browser's speech voice. The last step shows the finished build in action (rolling, flying, launching) if it can move. " +
                        "Below the animation, for me (the parent): the parts list using common pieces, swaps if we don't have a piece, "
                        "and how to make it better on the second try. Warn me about small parts or anything that could pinch fingers."),
        "story_ask": ("My kid wants to build {idea} out of LEGO. " +
                      "Make it an animated story artifact that a young kid can follow, like a LEGO instruction booklet that comes to life. An original little character (not a LEGO minifigure or any other existing character) builds it one step at a time. Each step shows the few pieces to find (by color and size, like \"a red 2x4 brick\"), slides them into place, and has one short sentence in big text plus a small job for the kid, like \"Find 4 wheels!\". Add Play, Back and Next, numbered step buttons, and a \"Read it to me\" button that reads each sentence out loud with the browser's speech voice. The last step shows the finished build in action (rolling, flying, launching) if it can move. " +
                      "Keep it to about 40 common pieces or fewer. Below the animation, for me (the parent): the parts list, "
                      "swaps if we don't have a piece, and a warning about small parts."),
        "story_ideas": [("🏎️", "a race car"), ("🤖", "a robot"), ("🚀", "a spaceship"), ("🦖", "a dinosaur"),
                        ("⛵", "a boat"), ("🐶", "a puppy"), ("🏠", "a little house"), ("✈️", "an airplane")],
        "news_feeds": [("Brickset", "https://brickset.com/feed/"), ("The Brothers Brick", "https://www.brothers-brick.com/feed/")],
        "video_feeds": [("LEGO", "https://www.youtube.com/feeds/videos.xml?channel_id=UCP-Ng5SXUEt0VE-TXqRdL6g"),
                        ("Brick Experiment Channel", "https://www.youtube.com/feeds/videos.xml?channel_id=UClsFdM0HzTdF1JYoraQ0aUw"),
                        ("JANGBRiCKS", "https://www.youtube.com/feeds/videos.xml?channel_id=UCH09uL3dLqsVsOh0XmapzLQ"),
                        ("Beyond the Brick", "https://www.youtube.com/feeds/videos.xml?channel_id=UCkapkfGuO2LnDpIp8f_p7gA"),
                        ("Pybricks", "https://www.youtube.com/feeds/videos.xml?channel_id=UCSwV2ARzefT4Fija9H4TC_w")],
    },
    "scratchjr": {
        "short": "ScratchJr",
        "color": "#ffc23d",
        "label": "ScratchJr with my kid",
        "icon": "🧩",
        "blurb": "Short, simple ScratchJr projects to build together, a block cheat sheet and tips for coding with a young child.",
        "github_queries": [],
        "hn_query": None,
        "news_feeds": [],
        "kid": True,               # friendlier layout: projects first, no news panels
    },
}

LOOKBACK_DAYS = 30       # "recent" window for GitHub searches
ITEMS_PER_TOPIC = 8
SITE_TITLE = "Maker Hub"
SITE_TAGLINE = "My hub for Python, 3D printing, woodworking, robotics, data, game night, PS5, Minecraft, LEGO and ScratchJr with my kid — news, cheat sheets and resources."
