---
description: "Make yourself an admin on your CS2 Pro server in the Pro Panel, choose permission flags and immunity, edit admins.json, and use the in-game admin commands."
---

# Become a Server Admin

Add yourself and your staff as admins on your CS2 Pro server.

::: warning Pro Server Only
The **Server admins** page is available on CS2 Pro servers only. Free servers use RCON instead, see [RCON Commands](/games/cs2/rcon).
:::

## How Admins Are Stored

Admins are kept in the `admins.json` file of CounterStrikeSharp, on your own server:

```bash
csgo/addons/counterstrikesharp/configs/admins.json
```

The **Server admins** page in the Pro Panel, under **Settings** → **Server admins**, reads and writes this file for you. You can also edit the file yourself, on the **Advanced (JSON)** tab or over FTP. All three ways change the same file.

## Setup via Pro Panel

Admins are added in the Pro Panel under **Settings** → **Server admins**. No console or in-game commands are needed.

### Step 1: Find Your SteamID64

Open [steamid.io](https://steamid.io) and paste your Steam profile URL. Copy the **steamID64** value, which is a 17-digit number starting with `7656119`.

### Step 2: Open the Admin Page

1. Go to [fshost.me/pro/servers](https://fshost.me/pro/servers)
2. Click on your server name
3. Open **Settings** → **Server admins**. The **Edit** button in the top right also opens **Settings**

The page opens on the **Simple** tab.

### Step 3: Add Yourself

Fill in the **Add admin** form and click **Add**.

![CS2 Server admins page](https://help.fshost.me/img/cs2-server-admins.png)

| Field | Value |
|-------|-------|
| **SteamID64** | Your 17-digit ID from Step 1 |
| **Immunity** | Optional. A number from `0` to `100`. Use `100` for yourself |
| **Flags** | Click **Full access** for yourself |
| **Custom permissions** | Optional. Permissions of other plugins in the form `@plugin/permission`, separated by spaces. Leave it empty unless a plugin asks for one |

The admin is saved under the name of the Steam profile. Pick at least one flag or enter a custom permission, otherwise the form is refused.

::: tip About Full Access
**Full access** grants every flag at once, so the other flag buttons are dimmed while it is on. Clicking one of them switches the admin to only that flag. Keep **Full access** for yourself and co-owners. For staff, pick flags from the [Permission Flags](#permission-flags) table below.

**Custom permissions** are not part of **Full access**. Add them separately when a plugin needs one.
:::

### Step 4: Apply the Changes

If the server is running, click **Reload admins** next to **Existing admins**. Your admin access applies right away, without a server restart.

If the server is stopped, there is nothing to reload and the button is not shown. The admin list is read when the server starts.

Your entry then appears under **Existing admins** with the Steam avatar, flags and immunity. Use the pencil icon to change it and click **Save**, or the bin icon to remove it. A search field appears once the list has more than five admins.

::: warning Changes Not Showing In-Game
On a running server, click **Reload admins** after adding, editing or removing an admin. Otherwise the server keeps the old admin list until the next restart.
:::

## Editing admins.json

The **Advanced (JSON)** tab shows the whole `admins.json` file. Use it for things the **Simple** tab does not offer, such as groups, command overrides, or an admin identified by something other than a SteamID64.

Each admin is an entry with a name of its own:

```json
{
  "Owner": {
    "identity": "76561198000000000",
    "immunity": 100,
    "flags": ["@css/root"]
  },
  "Moderator": {
    "identity": "76561198000000001",
    "immunity": 50,
    "flags": ["@css/generic", "@css/kick", "@css/ban"]
  }
}
```

| Field | Required | Value |
|-------|----------|-------|
| `identity` | Yes | The SteamID64 of the admin, in quotes |
| `immunity` | No | A whole number, `0` or higher |
| `flags` | No | A list of permissions, see [Permission Flags](#permission-flags) |
| `groups` | No | A list of CounterStrikeSharp admin groups, for example `#css/admin` |
| `command_overrides` | No | Commands set to `true` or `false` for this admin |

Click **Save admins.json**, then go back to the **Simple** tab and click **Reload admins**. Comments in the file are allowed and are kept.

The panel checks the file before saving and refuses one that CounterStrikeSharp cannot read. Changes made on the **Simple** tab only touch the admin you edit, so comments, groups and command overrides stay as they are.

::: warning One Broken Entry Disables Every Admin
If `admins.json` is not valid, CounterStrikeSharp reads none of it and the server has no admins. Take care when you edit the file over FTP, where nothing checks it for you. The **Server admins** page shows **Couldn't read your admins** with the reason when the file is broken.
:::

For more on the file, see [Defining Admins](https://docs.cssharp.dev/docs/admin-framework/defining-admins.html) and the other Admin Framework pages in the CounterStrikeSharp documentation. For FTP, see [FTP Access](/servers/pro/ftp).

## Permission Flags

These are the flag buttons on the **Server admins** page, with the permission each one writes to `admins.json`. Other pages on this site name a flag by its letter, shown in the last column.

| Button | Permission | Letter |
|--------|------------|--------|
| **Full access** | `@css/root` | `z` |
| **Generic admin** | `@css/generic` | `b` |
| **Kick** | `@css/kick` | `c` |
| **Ban** | `@css/ban` | `d` |
| **Unban** | `@css/unban` | `e` |
| **Slay** | `@css/slay` | `f` |
| **Change map** | `@css/changemap` | `g` |
| **Change cvars** | `@css/cvar` | `h` |
| **Run configs** | `@css/config` | `i` |
| **Admin chat** | `@css/chat` | `j` |
| **Start votes** | `@css/vote` | `k` |
| **Server password** | `@css/password` | `l` |
| **RCON** | `@css/rcon` | `m` |
| **Cheats** | `@css/cheats` | `n` |
| **Reserved slot** | `@css/reservation` | `a` |
| **VIP** | `@css/vip` | None |

Common combinations:

| Role | Flags |
|------|-------|
| Owner | **Full access** |
| Admin | **Generic admin**, **Kick**, **Ban**, **Unban**, **Slay**, **Change map**, **Change cvars** |
| Moderator | **Generic admin**, **Kick**, **Ban** |
| Donor | **Reserved slot** |

Start staff on few flags and add more when they need them.

## Immunity

Immunity decides who outranks whom. An admin with higher immunity outranks one with lower immunity. Give yourself `100` and your staff lower values, for example `50` for moderators. Leave the field empty for no immunity.

## Admin Commands

Once you are an admin, you can use the commands of the plugins on your server. The `!` and `/` prefixes are interchangeable in chat. This page uses `/`.

Commands for moderating players come from [CS2-SimpleAdmin](/games/cs2/plugins/cs2-simpleadmin):

```bash
/css_kick <player> [reason]
/css_ban <player> [time] [reason]
/css_mute <player>
```

The **Reload admins** button sends this command to the server. The owner can also send it in the **Console** tab of the Pro Panel:

```bash
css_admins_reload
```

For maps, game modes and match commands, see [Pro Server Commands](/games/cs2/commands).

## Troubleshooting

::: details I do not have admin in-game
Check that:

- You clicked **Reload admins** after adding the admin, or restarted the server
- The SteamID64 is your own 17-digit ID, not a SteamID or a profile name
- Your entry under **Existing admins** shows the flags you need, or **Full access**. An entry marked **No flags** grants nothing

If you were already on the server, reconnect.
:::

::: details I cannot use a command on another admin
Your immunity must be higher than theirs. Check both entries under **Existing admins**.
:::

::: details I do not see Server admins in the menu
Only the server owner sees **Server admins**. [Team Access](/servers/pro/team-access) members do not. The page is also hidden once the server has expired.
:::

::: details Reload admins is missing
The button is only shown while the server is running. Start the server first, or let the new admin list load on the next start.
:::

::: details "That SteamID64 is already an admin."
The SteamID64 is already in `admins.json`. Find the entry under **Existing admins** and change it with the pencil icon instead.
:::

::: details The page shows "Couldn't read your admins"
`admins.json` has an error, so CounterStrikeSharp cannot read it and nobody has admin. The message names the problem, for example an entry without `identity` or the same name used twice. Fix it on the **Advanced (JSON)** tab or over FTP, then click **Reload admins**.
:::

::: details An admin says "Not a SteamID, so edit or remove it under Advanced."
The `identity` of that entry is not a SteamID. The **Simple** tab finds admins by SteamID64, so change or remove the entry on the **Advanced (JSON)** tab.
:::

::: details Saving admins.json says the file changed since I opened the page
The file was changed on the **Simple** tab, in another browser tab or over FTP after you opened the page. Copy your changes, reload the page and enter them again.
:::

::: details /css_addadmin, roles or login no longer work
These commands came from FSH-AdminManager, which is no longer used. Admins are now kept in `admins.json` and managed under **Settings** → **Server admins**. The admins you had before were moved to `admins.json`, and an admin with a role kept the flags of that role.
:::
