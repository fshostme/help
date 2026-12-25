---
description: "Run your own mod or server config on a Call of Duty 2 Pro server: upload the mod with FTP, create your pServerID.cfg config file and switch Mod to Pro - Custom."
---

# Custom Mod and Config

Run your own mod, or your own server config, on a Call of Duty 2 Pro server.

::: warning Pro Server Only
Custom mods need FTP access, which is only available on Pro servers. Free servers use the mods in the **Mod** list.
:::

## How It Works

With one of our mods selected, the server loads our config for that mod. When you set **Mod** to **Pro - Custom**, it loads your files instead. The switch comes first: we set up FTP once your server runs as **Pro - Custom**.

Your config file and your mod are only loaded while **Mod** is set to **Pro - Custom**. If you switch back to one of our mods, the server loads our config again. Your files stay on FTP.

| What | Where | Example for server P1234 |
|------|-------|--------------------------|
| Your mod folder | `server/mods/` in your FTP folder | `/p1234/server/mods/my_mod/` |
| Your server config | `server/main/` in your FTP folder | `/p1234/server/main/p1234.cfg` |

::: danger You Have to Create the Config File
The config file is not there from the start. The server runs `pServerID.cfg` and nothing else. If the file is missing or has another name, the server starts with the game's default settings: no map rotation and none of your mod settings.
:::

Your ServerID is the number in **P1234** at the top of your server's page, so server P1234 runs `p1234.cfg`.

## Step 1: Switch to Pro - Custom

Do this first. We can only set up FTP for your server once it runs as **Pro - Custom**.

1. Go to the [Pro Panel](https://fshost.me/pro/servers) and click on your server name
2. Open the **Settings** tab
3. In **Game settings**, under **Mod Settings**, set **Mod** to **Pro - Custom**
4. Leave **Custom mod name (optional)** empty for now
5. Click **Save changes**

Until your own files are uploaded, the server runs the stock game with default settings.

The **Version** setting still applies, so pick the version your mod is made for.

## Step 2: Request FTP Access

Open a ticket with the **FTP** category and say that you want to run a custom mod. We check that **Mod** is set to **Pro - Custom** and then set up FTP with a `server` folder, which holds your whole server, including its `main` and `mods` folders. See [FTP Access](/servers/pro/ftp) for the full steps and how to connect.

## Step 3: Upload Your Mod

1. Connect with FTP and open your server folder, for example `p1234`
2. Open `server`, then `mods`. The `mods` folder is empty from the start
3. Upload your mod as one folder, for example `my_mod`

Use a folder name with only letters, numbers, dashes and underscores, and no more than 25 characters. Remember how it is spelled, including upper and lower case.

FTP refuses files ending in `.sh`, `.exe`, `.bat`, `.cmd` or `.ps1`, and files whose name starts with a dot. If your mod comes with such files, leave them out.

Some mods, such as zPAM 3 and zPAM 4, install into `main` and have no folder in `mods`. Upload those files to `server/main` and leave the mod name empty in Step 5.

## Step 4: Create Your Config File

1. On your own computer, create a text file named after your ServerID, for example `p1234.cfg`
2. Add your settings. You can start from the example below
3. Upload it to `server/main`, for example `/p1234/server/main/p1234.cfg`

::: tip The main Folder Looks Empty
Over FTP, `main` is empty apart from a `README.txt`. That is normal. The game's own files, such as `iw_00.iwd`, are not shown over FTP, but the server still loads them. Just upload your `p1234.cfg` to `main`.
:::

```bash
// p1234.cfg - replace 1234 with your ServerID

sets _Admin "Your name"
sets _Website "example.com"

set sv_pure "1"
set sv_maxRate "25000"

// Downloads for custom maps and mod files
set sv_allowDownload "1"
set sv_wwwDownload "1"
set sv_wwwBaseURL "http://dl.fsho.st/cod2"
set sv_wwwDlDisconnected "0"

// Game mode and map rotation
set g_gametype "sd"
set sv_mapRotation "gametype sd map mp_toujane gametype sd map mp_carentan"
```

Check these three things, they are the usual reasons a config does not load:

- The name is a lower case `p` followed by your ServerID, for example `p1234.cfg`. Not `server.cfg`, and not `P1234.cfg`
- The file ends in `.cfg`. Windows often hides the ending, so a file can really be named `p1234.cfg.txt`
- The file is in `server/main`, not inside your mod folder and not directly in `server`

::: tip Leave These to the Pro Panel
The hostname, RCON password, join password, player slots and PunkBuster are set from **Game settings** when the server starts. To change one, change **Hostname**, **RCON password** or **Join password** there, save and restart. Leave `sv_hostname`, `rcon_password`, `g_password` and `sv_maxclients` out of your config. If you set them there, your config wins and the Pro Panel no longer matches the server.
:::

If your mod comes with its own config, either rename it to `pServerID.cfg`, or keep it and run it from yours:

```bash
exec my_mod_config.cfg
```

## Step 5: Enter Your Mod Name and Restart

1. Go to the [Pro Panel](https://fshost.me/pro/servers), open the **Settings** tab and find **Game settings**
2. Check that **Mod** is still **Pro - Custom**
3. Enter your mod folder name in **Custom mod name (optional)**, spelled exactly as on FTP. Leave it empty to run without a mod and only use your own config
4. Click **Save changes** and restart the server

## Custom Maps and FastDL

Players download your mod and custom map files when they join. Our default download address only has our own mods and maps, so files you upload yourself are sent through the game server, which is slow.

Ask for FastDL on your FTP ticket, upload a copy of the files to the `fastdl` folder and set the address in your config:

```bash
set sv_allowdownload "1"
seta sv_wwwDownload "1"
seta sv_wwwBaseURL "<your FastDL URL>"
```

**Your FastDL URL** is shown on the **Files** tab. See [FastDL](/servers/pro/ftp#fastdl-fast-downloads) for where the files go.

## Troubleshooting

::: details The server starts, but with none of my settings
The server did not find your config. Check the three points under [Step 4](#step-4-create-your-config-file): the exact name, the `.cfg` ending and the `server/main` folder. Then restart the server.
:::

::: details My mod does not load
- **Custom mod name (optional)** has to match the folder name in `server/mods` exactly, including upper and lower case
- The mod has to be one folder directly inside `server/mods`, for example `server/mods/my_mod/`, not `server/mods/my_mod/my_mod/`
- Open the **Console** tab and look for errors when the server starts
:::

::: details The server will not start after I switched
Set **Mod** back to one of our mods in **Game settings** and restart. Your files stay on FTP. Then open a ticket and tell us which mod you are trying to run.
:::

::: details My hostname or RCON password is wrong
Your config sets it and overrides the Pro Panel. Remove `sv_hostname` or `rcon_password` from your config and restart.
:::

::: warning Support After Changes
We set up FTP and the server for your mod, but support for the mod itself is limited. See [Before You Modify Files](/servers/pro/before-you-modify).
:::
