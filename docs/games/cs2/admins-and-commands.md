---
description: "The short version for a new CS2 Pro server: add yourself as admin in the Pro Panel, type .help in chat, start practice mode, and what FSHOST supports."
---

# CS2 Pro: Admins and In-Game Commands

The short version for a new CS2 Pro server: who can run commands, which commands to start with, and what we support.

::: warning Pro Server Only
This page covers CS2 Pro servers. For Free servers, see [Free Server Commands](/games/cs2/commands-free).
:::

## The Short Version

- In-game admin commands only work after you add yourself under **Settings** → **Server admins** in the Pro Panel.
- Type `.help` in chat to list the commands you can use.
- `.prac` loads practice mode, where `.clear` removes grenades. No extra plugin or config file is needed.
- The plugins we preinstall are maintained by FSHOST. Plugins you upload yourself are yours to manage.
- FTP is not turned on automatically. It is set up on request through a support ticket.

## Step 1: Add Yourself as Admin

A new server has no admins, so admin commands such as `.prac` do nothing for you in-game.

1. Go to the [Pro Panel](https://fshost.me/pro/servers)
2. Click on your server name
3. Open **Settings**, then **Server admins** under **Server settings**
4. Enter your SteamID64 in the **SteamID64** field
5. Click **Full access**, then **Add**
6. If the server is running, click **Reload admins**

A SteamID64 is a 17-digit number starting with `7656119`. See [Become a Server Admin](/games/cs2/become-admin#step-1-find-your-steamid64) for how to find yours, and for flags, immunity and adding staff.

## Step 2: Type .help in Chat

Join the server and type this in the in-game chat:

```bash
.help
```

It lists the commands that work right now. The list changes with the mode the server is in, for example warmup, a live match or practice mode. The `.`, `!` and `/` prefixes are interchangeable for these commands.

## Step 3: Start Practice Mode

```bash
.prac
```

This needs the `g` (map) admin flag, which **Full access** includes. In practice mode, every player can use the practice commands. For example, this removes all smokes, fires and flying grenades:

```bash
.clear
```

Practice mode is part of MatchZy, which is preinstalled and loads when the server starts. You do not need to install a plugin or edit a config file. See [MatchZy Practice Mode](/games/cs2/plugins/matchzy-practice) for every practice command.

::: tip After Another Game Mode
Starting deathmatch, retakes or prefire unloads MatchZy. Type `!pracc` to load it again in practice mode. See [Pro Server Commands](/games/cs2/commands#game-mode-commands).
:::

## What FSHOST Supports

| | Preinstalled plugins | Plugins you upload |
|---|---|---|
| Installed by | FSHOST | You, over FTP |
| Updates | FSHOST | You |
| Support | Yes | Limited |

The preinstalled plugins are listed on [CS2 Server Addons & Plugins](/games/cs2/plugins). Our support is limited once you install your own plugins or mods, or make major changes to the files. Read [Before You Modify Files](/servers/pro/before-you-modify) first.

## FTP

You only need FTP to upload your own plugins or edit files. Admins, `.help` and practice mode work without it.

FTP is not turned on automatically. Ask for it on a ticket with the **FTP** category. You can open the ticket on [Pro Support](https://fshost.me/pro/support) or through our [Discord](https://fshost.me/discord) server. See [FTP Access](/servers/pro/ftp).

## Related Pages

- [Become a Server Admin](/games/cs2/become-admin) - Flags, immunity and admins.json
- [Pro Server Commands](/games/cs2/commands) - Game modes, maps and server commands
- [MatchZy](/games/cs2/plugins/matchzy) - Matches and scrims
- [MatchZy Practice Mode](/games/cs2/plugins/matchzy-practice) - Lineups, bots and practice commands
- [RCON and Admin Problems](/troubleshooting/rcon-and-admin) - Admin commands that do not work
