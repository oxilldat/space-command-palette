<p align="center"><img src="https://img.shields.io/badge/Obsidian-1.13.0%2B-16858D" alt="Obsidian 1.13.0+"></p>

<p align="center"><img src="docs/readme/cover.png" alt="Space Command Palette for Obsidian" width="100%"></p>

<p align="center"><a href="README.md">English</a> · <a href="README.ru.md">Русский</a> · <a href="README.zh-CN.md">简体中文</a><br>
<a href="#demo">Demo</a> · <a href="#get-started-beginner">Get started: Beginner</a> · <a href="#get-started-advanced">Get started: Advanced</a> · <a href="#support">Support</a> · <a href="LICENSE">MIT License</a></p>

Space Command Palette adds a searchable command palette and a radial menu to each saved Obsidian workspace.

## Demo

<p align="center"><img src="docs/readme/demo.gif" alt="Open the radial menu, expand a folder and create a note" width="100%"></p>
<p align="center"><em>Open the radial menu, expand a folder and create a note</em></p>


## Get started: Beginner

1. On desktop, open **Settings → Community plugins → Browse**. Find Space Command Palette, click **Install**, then **Enable**.
2. Enable **Workspaces** under **Core plugins**. Arrange your panes, save the layout as `Drafts`, and load it through Workspaces.
3. In **Settings → Space Command Palette → Radial menu**, select `Drafts` under **Workspaces**. Click **Add folder**, name it `Notes`, and leave the generated folder ID in place. In the folder header, click **+** and select Obsidian’s **Create new note** command.

<p align="center"><img src="docs/readme/01-folder-command-full.png" alt="Drafts workspace with the Notes folder and Create new note command" width="720"></p>

*Drafts workspace with the Notes folder and Create new note command.*

4. In **Settings → Hotkeys**, assign an unused shortcut to **Open active Workspace radial menu**. Use **Single press** in the plugin settings for this walkthrough.
5. Close Settings, move the cursor over the editor, and press your shortcut. Click the Notes folder icon to reveal its outer sectors. Click the new-note icon. Obsidian opens a new note.

<p align="center"><img src="docs/readme/02-radial-new-draft.png" alt="Radial menu with the outer sector open over the New draft note" width="720"></p>

*Radial menu with the outer sector open over the New draft note.*

## Get started: Advanced

### Workspaces and command palettes

In **Palettes**, select a workspace. Click **Add command** to build the list and **Command order** to sort it. Search the list with **Open active Workspace palette**, the **Space Command Palette** ribbon button, or the workspace indicator in the status bar. You can assign this command its own shortcut.

With Workspaces enabled, an empty or missing palette configuration falls back to Obsidian’s standard command palette. If a previously configured list contains only unavailable commands, the plugin shows a notice instead. With Workspaces disabled, the contextual palette requires you to enable it.

### Radial menus

Choose **Global menu** for a shared set of sectors, or select a workspace to edit its own set. You can configure the global menu with Workspaces disabled. It is used when there is no active workspace or no menu for it. An explicitly empty workspace menu does not inherit the global sectors.

Add built-in or community-plugin commands, or group related commands in a folder. A folder opens one outer ring of commands. Folder IDs must be unique within the menu and contain only Latin letters. Choose icons in the searchable picker, set individual sector colors or reset them to the theme accent, and drag cards or use the arrow buttons to reorder them. Click sectors in the interactive preview to select a command for editing or open its folder.

<p align="center"><img src="docs/readme/03-workspaces-preview.png" alt="Workspace selector, interactive preview, and sector editor" width="720"></p>

*Workspace selector, interactive preview, and sector editor.*

### Activation and workspace management

| Setting | What it does |
| --- | --- |
| Single or double press | Opens the menu near the cursor after one press or two presses of the assigned shortcut. |
| Double-press delay | Sets the maximum time between presses, from 200 to 700 ms. |
| Menu size | Changes the distance from the center to the sectors. |
| Menu sounds | Toggles the sound when moving between sectors and the click on selection. The menu animates when it opens. |
| Language | Changes the plugin interface language. The radial-menu interface is available in English and Russian. |

Right-click a saved workspace in the settings sidebar to change its icon, rename it, or delete it. The icon is also shown in the status bar. Renaming or deleting changes the saved workspace in Obsidian itself.

### Configuration and local data

Use **Export** to copy the complete configuration as JSON. **Import** replaces the current plugin configuration, so export a backup first if you want to keep it. JSON contains plugin settings, while saved layouts are managed by Obsidian Workspaces. The plugin runs locally on desktop and sends no telemetry.

## Support

[GitHub Issues](https://github.com/oxilldat/space-command-palette/issues) · [Telegram](https://t.me/oxilldat) · [Boosty](https://boosty.to/oxilldat) · [YouTube](https://www.youtube.com/@oxilldat)
