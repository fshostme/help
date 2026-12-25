---
description: "MatchZy practice mode on your CS2 Pro server: save and train grenade lineups, place bots, record executes, and every practice command."
---

# MatchZy Practice Mode

Grenade lineups, bots and recordings on your CS2 Pro server.

::: warning Pro Server Only
MatchZy is available on Pro servers only.
:::

## Overview

Practice mode turns the server into a practice server: unlimited money, buying anywhere, endless rounds and bullet impacts turned on. Every player can throw, save and replay grenades, place bots and teleport between spawns.

Practice mode is part of [MatchZy](/games/cs2/plugins/matchzy). That page covers matches, scrims and admin flags.

::: info Command Prefixes
The `.`, `!` and `/` prefixes are interchangeable, so `.save`, `!save` and `/save` are the same command. This page writes them with `.`.
:::

## Starting Practice Mode

An admin with the `g` (map) flag starts it. While MatchZy is running:

```bash
.prac
```

When another mode such as deathmatch or retakes is running, this loads MatchZy in practice mode:

```bash
!pracc
```

To leave practice mode and go back to match warmup:

```bash
.exitprac
```

Type `.help` in practice mode for a short list of commands, or `.help more` for every practice command by group.

## Quick Start: Learn a Lineup

### Step 1: Throw the Grenade

Throw it the way you would in a match. If it missed, type `.last` to stand where you threw it with the same grenade in hand, and try again.

### Step 2: Save It

When the grenade lands where you want it:

```bash
.save window
```

The lineup is stored with the grenade type, how you threw it and the spot you threw it from. Without a name it is named after the grenade, for example `smoke3`.

### Step 3: Find It Again

```bash
.shownades
```

Every saved lineup on the map gets a marker. Aim at one and press **E** to stand on the spot with the right grenade in hand. A ring shows where to aim, red at first and green when your crosshair is in it. Hold **E** on one of your own markers to rename, describe or delete it.

### Step 4: Train

```bash
.trainer
```

This loads your lineups one after the other and judges each throw as PERFECT, GOOD or MISS. `.trainer smoke` takes one grenade type, and `.skip` skips a lineup. Before version 1.0.35 the command is `.train`.

::: tip Sharing Lineups With Your Team
A lineup belongs to the player who saved it. Teammates can still load it from **Other players** in the `.nades` menu, or copy it with `.copynade <name>`. An admin with the `i` (config) flag can move everyone's lineups on the map to the shared ones with `.sharenades`.
:::

## Practicing Against Bots

### Step 1: Place the Bots

Stand where a bot should be, look the way it should look, and type:

```bash
.bot
```

Add as many as you need. `.crouchbot` places a crouched bot, and `.botaim` places one on the floor you are aiming at.

### Step 2: Save the Setup

```bash
.savebotpos apps_close
```

Save each spot under its own name. Later, `.loadbotpos` without a name spawns every saved spot on the map.

### Step 3: Make Them Fight Back

```bash
.botshoot
.liferegon
```

`.botshoot` makes the bots fire at the nearest enemy they can see. `.liferegon` turns off your own health regeneration, so their hits count.

### Step 4: Reset Between Attempts

```bash
.startround
```

This clears utility, respawns everyone, puts the bots back on their spots and gives a 5 second freeze.

## Practicing a Team Execute

1. Each player throws their grenade for the execute.
2. Each player sets their timing with `.delay <seconds>`.
3. An admin types `.grt`. Everyone's last grenade is thrown at once, each with its delay.
4. To play the execute in real rounds, an admin types `.dryrun`. See [Switching Modes](/games/cs2/plugins/matchzy#switching-modes).

To practice a role alone, record the team once with `.stratrec` and play it back with `.strat`. One bot plays each role. See [Recordings and Strategies](#recordings-and-strategies).

## Practice Mode Commands

These work only in practice mode. No admin rights are needed unless noted.

### Spawns and Positions

| Command | What it does |
|---------|--------------|
| `.ct`, `.t`, `.spec` | Switches your team |
| `.spawn <n>` | Teleports you to your team's competitive spawn number `n`. `.ctspawn <n>` and `.tspawn <n>` pick the side |
| `.bestspawn` | Teleports you to the spawn nearest to where you stand. `.bestctspawn` and `.besttspawn` pick the side |
| `.worstspawn` | Teleports you to the spawn furthest from where you stand. `.worstctspawn` and `.worsttspawn` pick the side |
| `.showspawns` | Draws a numbered box at every competitive spawn. Aim at one and press **E** to teleport to it. `.hidespawns` hides them, and `.spawns` toggles them |
| `.savepos [name]` | Saves your position and view. `.loadpos [name]` takes you back. With a name you get up to 32 positions |
| `.listpos` | Lists your named positions. `.delpos <name>` deletes one |
| `.r` | Respawns you. Outside practice mode `.r` means ready |
| `.fas` | Moves every other player to spectator so they can watch you. `.watchme` does the same. Map/prac admins only |

### Bots

| Command | What it does |
|---------|--------------|
| `.bot` | Spawns a bot at your position, looking where you look. `.ctbot` and `.tbot` pick the team |
| `.crouchbot` | Same, crouched. `.cbot` does the same |
| `.boost` | Spawns a bot and puts you on its head. `.crouchboost` does the same with a crouched bot |
| `.botaim` | Adds a bot on the floor you are aiming at, facing you |
| `.movebot` | Moves your nearest bot to where you stand. It keeps that spot when it respawns |
| `.swapbot` | You and your nearest bot change places |
| `.runboost` | Puts you on the bot at your aim. The bot then runs with your movement keys, so you can jump off for a run boost. Type again to end it |
| `.jump` | The bot you aim at jumps once on its spot |
| `.nobot` | Removes the bot nearest to you. `.dismiss` removes the bot at your aim, and `.kicklastbot` the bot added last |
| `.nobots` | Removes all practice bots. `.clearbots`, `.kickbots` and `.dismissall` do the same |

Bots can also wear armor, carry a weapon and fight back:

| Command | What it does |
|---------|--------------|
| `.kevlar` | Toggles kevlar without a helmet on the bot at your aim |
| `.armor` | Toggles kevlar and helmet on the bot at your aim |
| `.botgun <weapon>` | Gives the bot at your aim a weapon, for example `.botgun ak47` or `.botgun awp` |
| `.botshoot` | Bots shoot back from their spot at the nearest enemy they can see. Smokes block their view. Type again to stop |
| `.botreactiontime <0-1000>` | Milliseconds between a bot seeing you and firing. The default is 500 |
| `.botjiggle` | Bots strafe left and right, for peek and aim practice. Type again to stop. `.botjigglerange <1-200>` sets the width |
| `.botrespawn` | Turns bot respawning off or on. It is on by default, so a killed bot is back on its spot right away |
| `.botlifereg` | Bots heal back to 100 HP. Off by default |
| `.liferegon` | Turns your own health regeneration off or on. It is on by default, so turn it off to practice against `.botshoot` bots |
| `.damageinfo [detailed\|simple\|off]` | Sets what the chat line for your hit on a bot says |
| `.spray` | Turns the spray summary off or on: hits out of shots, damage, where the hits landed and the time to kill. `.recoil` does the same |

Bot spots can be saved per map, so a whole setup comes back in one command:

| Command | What it does |
|---------|--------------|
| `.savebotpos <name>` | Saves where you stand, and whether you crouch, as a bot spot. `.sbp` does the same |
| `.loadbotpos [name]` | Spawns a bot at a saved spot. Without a name it spawns every saved spot on the map. `.lbp` does the same |
| `.listbotpos` | Lists the saved bot spots on this map |
| `.delbotpos <name>` | Deletes a saved bot spot |
| `.showbotpos` | Shows markers for the saved bot spots |
| `.startround` | Starts a fresh round for retake and execute practice: clears utility, respawns the dead, puts players on random spawns and bots back on their spots, then a 5 second freeze |

### Grenades

| Command | What it does |
|---------|--------------|
| `.last` | Teleports you to where you threw your last grenade, with that grenade in hand |
| `.back [n]` | Steps back through your grenade history. `.back 3` jumps to entry 3. `.forward` steps one grenade newer |
| `.rethrow` | Throws your last grenade again from the same spot. `.rt` and `.throw` do the same |
| `.throwsmoke`, `.throwflash`, `.thrownade`, `.throwmolotov`, `.throwdecoy` | Rethrows your last grenade of that type |
| `.throwindex <n...>` | Throws one or more history entries by number, for example `.throwindex 2 4 5` |
| `.lastindex` | Shows the number of your last grenade in the history |
| `.delay <seconds>` | Adds a delay to your last grenade when rethrown. `.delay 0` clears it |
| `.grt` | Rethrows the last grenade of every player at once, to see a full team execute. `.globalrethrow` does the same. Map/prac admins only |
| `.repeat <seconds> <command>` | Runs one of your throw commands every 2 to 600 seconds, for example `.repeat 5 .throw`. `.stoprepeat` stops it |
| `.wipe` | Clears your grenade history. `.clearnades` does the same |
| `.timer` | Stopwatch: type once to start, again to stop |
| `.countdown [seconds]` | Shows a countdown in the middle of the screen, started by your first step. Without a number it counts down the round time. Type again to cancel |

### Saved Lineups

| Command | What it does |
|---------|--------------|
| `.save [name]` | Saves the grenade you just threw as a lineup, with its type and how you threw it. `.savelast` and `.sl` do the same |
| `.savenade <name> [throw] [comment]` | Saves your current lineup, with an optional throw style (`normal`, `jump`, `run`, `walk` or `crouch`) and comment. `.sn` does the same |
| `.loadnade <name>` | Teleports you to a saved lineup with the grenade in hand. `.ln` does the same. `.ln #3` loads lineup 3 from `.listnades` |
| `.listnades [filter]` | Lists your lineups and the shared ones on this map. `.lin` does the same |
| `.mynades` | Shows how many lineups you have saved |
| `.nades` | Menu to browse lineups by grenade type and load one |
| `.nextnade [type]` | Steps to your next saved lineup. `.prevnade [type]` steps back |
| `.copynade <name>` | Copies a lineup another player saved on this map into your own lineups |
| `.delnade <name>` | Deletes a lineup. `.dn` and `.deletenade` do the same. `.delnade all` deletes all your lineups on this map |
| `.shownades [filter]` | Shows a marker at every lineup on the map. Aim at one and press **E** to load it. A filter such as `smoke`, `flash` or part of a name limits what you see. `.hidenades` hides them |
| `.trainer [type]` | Loads your saved lineups one after the other and judges each throw. `.trainer smoke` takes one grenade type. `.skip` skips a lineup. Before version 1.0.35 the command is `.train` |
| `.throwsync <names>` | Throws several saved lineups so that they go off at the same moment |
| `.nadespeed <10-500>` | Game speed in percent while your grenade is in the air. `.nadespeed off` turns it off |
| `.liblist` | Lists the shared lineup library for this map |
| `.libadd <name>` | Config admins: adds one of your lineups to the shared library. `.libremove <name>` removes one |
| `.sharenades` | Config admins: moves every player's private lineups on this map to the shared ones that all players see |
| `.globalnades` | Config admins: new lineups are saved for everyone instead of per player |

### Recordings and Strategies

A bot can replay what you recorded: your path, your aim, your shots and your grenades.

| Command | What it does |
|---------|--------------|
| `.rec` | Records your movement and grenade throws for up to 60 seconds, after a 3 second countdown. Type again or `.stoprecord` to stop. `.record` does the same |
| `.replay [t\|ct] [loop]` | A bot replays your last recording. `.replay stop` ends it. `.play` does the same |
| `.saverec <name>` | Saves the recording for this map. `.loadrec <name>` loads it, `.listrec` lists them and `.delrec <name>` deletes one |
| `.showrec` | Draws your recorded path, only for you |
| `.stratrec` | Records a strategy with every living player on your team as a role, for up to 120 seconds. Type again to stop |
| `.strat [name]` | Plays the last recorded or a saved strategy, with one bot per role. `.strat <name> me 2` lets you play role 2 yourself. `.strat stop` ends it |
| `.savestrat <name>` | Saves the strategy for this map. `.liststrat` lists them and `.delstrat <name>` deletes one |
| `.strats` | Menu to start, stop, record and delete strategies |

### Utility and Visuals

| Command | What it does |
|---------|--------------|
| `.clear` | Removes all smokes, fires and flying grenades, and clears blood and bullet holes. `.cleanup` does the same |
| `.autoclear` | Each new detonation removes the older utility, so you only see the latest result |
| `.expire` | Smokes and molotovs do not run out. Type again to turn it off |
| `.noflash` | Flashbangs do not blind you. `.noblind` does the same |
| `.flashtest` | Prints how long you were blinded each time you get flashed. `.ft` does the same |
| `.blind` | Throws a flashbang at your face, for pop flash reaction practice |
| `.god` | You take no damage. Type again to turn it off |
| `.impacts` | Turns bullet impact markers off or on for you |
| `.traj` | Picture-in-picture camera that follows your grenade. `.pip`, `.cam` and `.nadecam` do the same |
| `.follownade` | Full screen camera that follows your grenade and shows where it lands. Each use steps to the next setting: on the **E** key, at lineup spots only, on every throw, off |
| `.arc` | Draws the flight path of thrown grenades. `.traceline` does the same |
| `.landmarker` | Marks the spot where each grenade detonated. `.lm` does the same |
| `.smoketimer` | After a spawn teleport, a clock starts on your first move and each smoke reports when it was thrown and when it popped |
| `.coloredsmokes` | Turns smokes in the thrower's color on or off |
| `.xray` | Every player and bot glows through walls, for everyone on the server. On when practice starts |
| `.bhop` | Auto bunnyhop while you hold jump, for everyone on the server |
| `.solid` | Toggles whether teammates block each other |
| `.ff` | Speeds up time for 10 seconds, to wait out smokes and fires. `.fastforward` does the same |
| `.break` | Breaks all breakable glass, doors and props. `.nobreak` restores them |
| `.rr` | Restarts the practice round for everyone. `.rs` does the same. Map/prac admins only |

The fork has more practice tools, such as bot spawn pools and a grenade finder. See the [practice commands](https://matchzy.miksen.me/) in the fork's documentation.

## Troubleshooting

::: details Practice commands do nothing
They only work in practice mode. Type `.prac`, or `!pracc` when MatchZy is not loaded. If nothing happens, you are not an admin with the `g` flag. See [Become a Server Admin](/games/cs2/become-admin).
:::

::: details I cannot die or take damage
Health regeneration is on by default. Turn it off with `.liferegon`. Check also that `.god` is off.
:::

::: details Everyone glows through walls
X-ray is on when practice starts. Type `.xray` to turn it off for everyone.
:::

::: details Other players cannot see my lineup markers
`.shownades` shows your own lineups and the shared ones. Teammates load yours from **Other players** in the `.nades` menu, or copy one with `.copynade <name>`.
:::

::: details `.r` and `.ff` do something else than in a match
In practice mode `.r` respawns you and `.ff` speeds up time. Outside practice mode `.r` is ready and `.ff` is friendly fire.
:::

::: details No demo was recorded
MatchZy does not record demos in practice mode, only in a match, scrim or hill.
:::

## Related Pages

- [MatchZy](/games/cs2/plugins/matchzy) - Matches, scrims, admin flags and settings
- [MatchZy Coaching](/games/cs2/plugins/matchzy-coaching) - Coach rules and viewing spots
- [Prefire Practice](/games/cs2/plugins/prefire) - Prefire routes against bots
- [Retakes](/games/cs2/plugins/retakes) - Bomb site retake practice
- [Pro Server Commands](/games/cs2/commands) - Game mode commands
