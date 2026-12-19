# Minecraft cheat sheet

Redstone basics, handy settings and which edition does what.

## Editions

| Edition | Where | Good to know |
|---|---|---|
| Bedrock | PS5, Switch, phones, Windows | Crossplay with friends on other devices. Most redstone works, but some timings differ from Java. |
| Java | Windows, Mac, Linux | Mods, custom servers and Python with mcpi. Most redstone tutorials are made for Java. |
| Education | Windows, Mac, iPad (school or paid license) | Built-in Code Builder with MakeCode blocks and Python. |

## Redstone parts

| Part | What it does |
|---|---|
| Redstone dust | Carries a signal up to 15 blocks |
| Redstone torch | Always on, turns off when the block it's on is powered (a NOT gate) |
| Repeater | Delays the signal 1 to 4 ticks and boosts it back to full strength |
| Comparator | Compares or subtracts signals, and reads how full a chest is |
| Observer | Sends one pulse when the block it faces changes |
| Piston / sticky piston | Pushes a block. The sticky one pulls it back too. |
| Hopper | Moves items into chests and other containers |

## Handy settings

- **Show Coordinates** (Bedrock, in world settings) or **F3** (Java) shows where you are.
- **Peaceful** difficulty: no hostile mobs. Good for a kid's first survival world.
- **Keep Inventory** (a game rule) means you keep your stuff when you die.
- Turn on **cheats** in a test world to use commands like `/time set day` and `/gamemode creative`.

## Python with Minecraft

- **MakeCode** in Minecraft Education: blocks or Python, and the Agent robot builds for you.
- **mcpi** with a Java server running the RaspberryJuice plugin: `mc.setBlock(x, y, z, block_id)` from your own Python.
