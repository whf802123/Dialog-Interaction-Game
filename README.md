# The Villa Mystery · 别墅疑案

**[下载简体中文版](https://github.com/whf802123/Dialog-Interaction-Game/raw/refs/heads/master/play/Villa-Mystery-Play-zh-CN.html) · [Download English edition](https://github.com/whf802123/Dialog-Interaction-Game/raw/refs/heads/master/play/Villa-Mystery-Play.html)**

正午，一封匿名信从门缝下滑进侦探事务所。下午两点，老别墅。寄信人只要你带一样东西：上个月那桩投毒案中，你拍下的药瓶原照。

留心第一次拜访时听到的证词。之后，你可以拿证物与当事人对质，也可以向目击者求证。潜入失手时，听到的一句话或许能帮你换条路进去。

任选一个 HTML 文件下载，双击用 Edge 或 Chrome 打开即可离线游玩。两个版本都包含插图、音乐和音效，剧情分支一致，共 73 个场景、14 个结局节点。若浏览器直接显示源码，请在[文件列表](play/)打开对应文件，点击 **Download raw file**，保存为 `.html` 后再打开。

Remember what people tell you. You can challenge an alibi, check a witness’s account, or use an overheard instruction to recover from a failed entry.

**操作**：点击插图可放大，按数字键选择对应选项。打开「手记」可回看本轮剧情与选择。「首页」可暂时离开，点击「继续调查」返回原处。刷新或关闭页面后进度会清空。

Download either standalone HTML file and open it locally in Edge or Chrome. Each edition includes the entire story, illustrations, music and sound effects. No installation or internet connection is needed after download. If you see source code, use **Download raw file** in the [play folder](play/).

A sealed envelope, a remote villa, and two hours to decide what to do. Play as a detective and choose whether to follow the instructions or investigate the sender first.

![The mysterious letter](assets/images/envelope.png)

## Play from source (English)

Download the repository as a ZIP, extract it, and open **index.html** in a browser. Keep the folders next to the HTML file. No Java server, database, account, or package installation is required.

- Select **Open case**. Click a choice or press its number key. Click the illustration to enlarge it, and press Esc to close.
- Discoveries can unlock new options later. There are 73 story nodes and 14 scenes with a restart choice.
- **Try again** or **Reopen the case** clears your clues and returns to the opening scene. **Menu** returns to the title screen. **Resume** keeps your place until you reload or close the tab.
- Use **Notes** to revisit earlier scenes and decisions. Select **Play music** or **Pause music** to control the soundtrack.

## Project layout

| Path | Contents |
| --- | --- |
| [play/](play/) | Self-contained English and Simplified Chinese editions |
| [index.html](index.html) | Start screen, dialogue, illustration and audio controls |
| [src/game.js](src/game.js) | Dialogue parsing, state checks, choices and restart logic |
| [src/story.js](src/story.js) | XML story data embedded in JavaScript so it works offline |
| [styles/game.css](styles/game.css) | Game layout and small-screen styles |
| [assets](assets/) | Original illustrations and audio |
| [docs/video.mkv](docs/video.mkv) | Original project video |

## Edit the story

The files in `play/` are standalone snapshots. Changes to the source do not automatically update them.

In `src/story.js`, each `textNode` has a unique numeric ID. Start at ID 1. An option's `nextText` points to the next node; a negative value restarts the story. Use `setState` to record a clue and `requiredState` to show an option only when the player has that clue. Image filenames must match the capitalization in `assets/images/`.

The [case file](assets/images/case-file.svg) pairs the uncropped photograph with the delivery register. Its timestamps match the evidence in scene 70.

The original project credits Midjourney for the illustrations.
