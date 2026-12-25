---
description: "The MatchZy coach system on your CS2 Pro server: how to coach a team, who is allowed to, coaches in a match config and coach viewing spots."
---

# MatchZy Coaching

Coach a team in matches and scrims on your CS2 Pro server.

::: warning Pro Server Only
MatchZy is available on Pro servers only.
:::

## Overview

A coach is part of a team but does not play. During freeze time the coach stands at a viewing spot behind the team, is invisible and cannot be damaged. When freeze time ends, the coach spectates the round.

The coach has no money, never holds the bomb and stays at 0 on the scoreboard. The coach belongs to the team, not the side, so after halftime they follow the team to the other side.

Players notice nothing. The coach does not take a spawn, so the five players spawn on the normal spots.

Coaching is part of [MatchZy](/games/cs2/plugins/matchzy). The `.`, `!` and `/` prefixes are interchangeable. This page writes commands with `.`.

## Becoming a Coach

### Step 1: Join Your Team

Pick the side of the team you want to coach, as a player would.

### Step 2: Type the Command

In warmup or during freeze time:

```bash
.coach
```

`.coach t` and `.coach ct` do the same, but the side must be the one you are on. The command does not work in the middle of a live round or in practice mode.

### Step 3: Go Back to Playing

```bash
.uncoach
```

`.play` does the same. In a live match, wait until the round has started.

## Who Can Coach

| Situation | Who can coach the team |
|-----------|------------------------|
| No match config loaded, for example after `.match` or `.scrim` | Anyone on that team's side |
| Match config, team without a `coaches` list | Players on that team's `players` list, while on the team's side |
| Match config, team with a `coaches` list | Only the SteamIDs in that list |

Nobody can coach the opposing team, and admin rights make no exception. In a loaded match, someone who is on neither team's list is moved to Spectator and cannot coach.

Admins can also make or remove a coach from **Players** in the `.ma` menu, see [In-Game Menus](/games/cs2/plugins/matchzy#in-game-menus).

## Coaches in a Match Config

List the coaches per team, next to the players. Both an object keyed by SteamID64 and a plain list work:

```json
{
  "team1": {
    "name": "Team A",
    "players": {
      "76561198000000001": "Player1",
      "76561198000000002": "Player2"
    },
    "coaches": { "76561198000000009": "CoachA" }
  },
  "team2": {
    "name": "Team B",
    "players": {
      "76561198000000011": "Player1",
      "76561198000000012": "Player2"
    },
    "coaches": ["76561198000000019"]
  }
}
```

A listed coach picks their team's side in the team menu and becomes its coach automatically. Listed coaches do not count toward the team size and do not need to type `.ready`. A player who is only listed as a coach cannot `.uncoach`.

Match configs are loaded from the console or a Get5 panel, see [Get5 / G5API](/games/cs2/plugins/matchzy#get5-g5api).

## Coach Viewing Spots

The fork ships hand-tuned coach spots for ancient, anubis, cache, dust2, inferno, mirage, nuke, overpass, train and vertigo. On other maps the spot is worked out behind the team.

Admins can set the spot for a map in game.

### Step 1: Try the Current Spot

```bash
.coachtest
```

This places you like a coach on your side. Type it again to release.

### Step 2: Save a New Spot

Stand where the coach should be, look the right way, and type:

```bash
.savecoachspawn ct
```

Use `t` for the other side. Without a side it uses the team you are on.

### Step 3: Check Both Spots

```bash
.showcoachspawns
```

| Command | Who | What it does |
|---------|-----|--------------|
| `.coachtest` | Map/prac | Places you like a coach on your side. Type again to release |
| `.savecoachspawn [t\|ct]` | Config | Saves your position and view as this map's coach spot |
| `.showcoachspawns` | Config | Shows the coach spot for both sides, blue for CT and orange for T |
| `.listcoachspawns` | Config | Lists the saved coach spots for this map |
| `.clearcoachspawns` | Config | Removes the saved coach spots for this map |

## Settings

Set these in `cfg/MatchZy/config.cfg`, or for the current session in the **Console** tab of the Pro Panel. See [Settings](/games/cs2/plugins/matchzy#settings).

| Setting | Default | Purpose |
|---------|---------|---------|
| `matchzy_coach_enabled` | `true` | Allow `.coach`. With `false` nobody can coach, listed coaches included |
| `matchzy_coach_listed_only` | `false` | In a loaded match, only SteamIDs in a team's `coaches` list may coach it. A team without a list has no coach |
| `matchzy_coaching_mode` | `1` | `1` uses the saved spot for the map when there is one. `2` always works the spot out. `3` is a beta where the coach watches from the Spectator team |

::: tip Tournaments
For no coaching at all, set `matchzy_coach_enabled false`. To allow only approved coaches, set `matchzy_coach_listed_only true` and list each team's coaches in the match config.
:::

## Troubleshooting

::: details `.coach` does nothing or is refused
It only works in warmup and freeze time, and only for the team you are on. In practice mode it is turned off. In a loaded match, check [Who Can Coach](#who-can-coach).
:::

::: details I cannot go back to playing
In a live match `.uncoach` is refused during freeze time. Wait until the round has started. A player who is only in the `coaches` list of a match config cannot play.
:::

::: details The coach stands in a bad spot
Save a better one with `.savecoachspawn`, see [Coach Viewing Spots](#coach-viewing-spots).
:::

## Related Pages

- [MatchZy](/games/cs2/plugins/matchzy) - Matches, scrims, admin flags and settings
- [MatchZy Practice Mode](/games/cs2/plugins/matchzy-practice) - Lineups, bots and practice commands
- [Become a Server Admin](/games/cs2/become-admin) - Admin flags
