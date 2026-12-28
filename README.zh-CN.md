<p align="center"><img src="https://img.shields.io/badge/Obsidian-1.13.0%2B-16858D" alt="Obsidian 1.13.0+"></p>

<p align="center"><img src="docs/readme/cover.png" alt="适用于 Obsidian 的 Space Command Palette" width="100%"></p>

<p align="center"><a href="README.md">English</a> · <a href="README.ru.md">Русский</a> · <a href="README.zh-CN.md">简体中文</a><br>
<a href="#演示">演示</a> · <a href="#快速上手入门">快速上手：入门</a> · <a href="#快速上手进阶">快速上手：进阶</a> · <a href="#支持">支持</a> · <a href="LICENSE">MIT License</a></p>

Space Command Palette 为 Obsidian 中每个已保存的工作区提供可搜索的命令面板和环形菜单。

## 演示

<p align="center"><img src="docs/readme/demo.gif" alt="打开环形菜单、展开文件夹并从外圈创建笔记" width="100%"></p>
<p align="center"><em>打开环形菜单、展开文件夹并从外圈创建笔记</em></p>


## 快速上手：入门

1. 在桌面版 Obsidian 中打开 **设置 → 第三方插件 → 浏览**，搜索 Space Command Palette，点击 **安装**，然后点击 **启用**。
2. 在 **核心插件** 中启用 **工作区**。排列好面板，将布局保存为 `Drafts`，然后通过工作区功能载入它。
3. 打开 **设置 → Space Command Palette → Radial menu**，在 **Workspaces** 列表中选择 `Drafts`。点击 **Add folder**，将文件夹命名为 `笔记`，保留自动生成的 ID。在文件夹标题栏点击 **+**，选择 Obsidian 的新建笔记命令。

<p align="center"><img src="docs/readme/01-folder-command-full.png" alt="Drafts 工作区中的 Notes 文件夹和新建笔记命令" width="720"></p>

*Drafts 工作区中的 Notes 文件夹和新建笔记命令.*

4. 在 Obsidian 的 **快捷键** 设置中，为 **打开当前工作区圆形菜单** 分配一个未使用的快捷键。本示例在插件设置中选择 **Single press**。
5. 关闭设置，把鼠标移到编辑器上方并按下快捷键。点击「笔记」文件夹图标，展开外圈。点击新建笔记图标，Obsidian 会打开一条新笔记。

<p align="center"><img src="docs/readme/02-radial-new-draft.png" alt="New draft 笔记上方展开外圈的环形菜单" width="720"></p>

*New draft 笔记上方展开外圈的环形菜单.*

## 快速上手：进阶

### 工作区和命令面板

在 **Palettes** 页面选择工作区。用 **Add command** 添加命令，用 **命令顺序** 排序。运行 **打开当前工作区命令面板**，点击左侧功能区的 **Space Command Palette** 按钮，或点击状态栏的工作区指示项，即可搜索该列表。也可以为此命令单独设置快捷键。

启用「工作区」后，如果没有配置命令面板或列表为空，插件会打开 Obsidian 的默认命令面板。如果列表中只剩不可用的命令，插件会显示提示。使用工作区专用命令面板前，需要启用「工作区」。

### 环形菜单

选择 **Global menu** 编辑共用菜单，或选择某个工作区编辑专用菜单。即使未启用核心插件「工作区」，也可以设置全局菜单。没有活动工作区或没有为当前工作区设置专用菜单时，将使用全局菜单。明确设为空的专用菜单不会继承全局扇区。

可以添加 Obsidian 核心命令和第三方插件命令，也可以把相关命令放入文件夹。文件夹展开后显示一层外圈命令。文件夹 ID 只能使用拉丁字母，并且在同一菜单中必须唯一。可以搜索并选择图标，为每个扇区单独设置颜色，或恢复为主题强调色。拖动卡片或点击箭头即可排序。点击预览中的扇区，可以选中命令进行编辑或打开文件夹。

<p align="center"><img src="docs/readme/03-workspaces-preview.png" alt="工作区列表、交互预览和扇区编辑器" width="720"></p>

*工作区列表、交互预览和扇区编辑器.*

### 菜单触发与工作区管理

| 设置 | 作用 |
| --- | --- |
| 单按或双按 | 按一次或连续按两次指定的快捷键，在指针旁打开菜单。 |
| 双按间隔 | 设置两次按键之间允许的最长时间，范围为 200 到 700 毫秒。 |
| 菜单尺寸 | 调整菜单中心与扇区之间的距离。 |
| 菜单音效 | 开关切换扇区时的音效和选择时的点击声。菜单打开时会播放动画。 |
| 语言 | 更改插件界面语言。环形菜单界面提供英语和俄语。 |

右键点击设置侧栏中已保存的工作区，即可更换图标、重命名或删除。图标也会显示在状态栏。重命名或删除会直接修改 Obsidian 中保存的工作区。

### 配置与本地数据

导出会将完整配置以 JSON 格式复制到剪贴板。导入会替换当前插件配置，如需保留旧设置，请先导出备份。JSON 保存插件设置，布局仍由 Obsidian 的「工作区」管理。插件在桌面端本地运行，不发送遥测数据。

## 支持

[GitHub Issues](https://github.com/oxilldat/space-command-palette/issues) · [Telegram](https://t.me/oxilldat) · [Boosty](https://boosty.to/oxilldat) · [YouTube](https://www.youtube.com/@oxilldat)
