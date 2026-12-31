# Dialog Interaction Game

A sealed envelope, a remote villa, and two hours to decide what to do. Play as a detective and choose whether to follow the instructions or investigate the sender first.

![The mysterious letter](assets/images/envelope.png)

## Play locally

Download the repository as a ZIP, extract it, and open **index.html** in a browser. Keep the folders next to the HTML file. No Java server, database, account, or package installation is required.

- Select **Start** and choose a response to advance the story.
- Discoveries can unlock new options later. There are 56 story nodes and 13 scenes with a restart choice.
- **Restart** clears your clues and returns to the opening scene. **Exit Game** returns to the title screen.
- Use **Play Music** if the browser blocks autoplay. **Pause Music** stops the background track.

## Project layout

| Path | Contents |
| --- | --- |
| [index.html](index.html) | Start screen, dialogue, illustration and audio controls |
| [src/game.js](src/game.js) | Dialogue parsing, state checks, choices and restart logic |
| [src/story.js](src/story.js) | XML story data embedded in JavaScript so it works offline |
| [styles/game.css](styles/game.css) | Game layout and small-screen styles |
| [assets](assets/) | Original illustrations and audio |
| [docs/video.mkv](docs/video.mkv) | Original project video |

## Edit the story

In `src/story.js`, each `textNode` has a unique numeric ID. Start at ID 1. An option's `nextText` points to the next node; a negative value restarts the story. Use `setState` to record a clue and `requiredState` to show an option only when the player has that clue. Image filenames must match the capitalization in `assets/images/`.

The original project credits Midjourney for the illustrations.
