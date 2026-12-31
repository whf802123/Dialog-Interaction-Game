const textElement = document.getElementById('text')
const optionButtonsElement = document.getElementById('option-buttons')
const startBtn = document.getElementById('start-btn');
const startScreen = document.getElementById('start-screen');
const gameContainer = document.getElementById('game-container');
const imageFolderPath = "./assets/images/";
const exitBtn = document.getElementById('exit-btn');

exitBtn.addEventListener('click', () => {
    gameContainer.style.display = 'none';
    startScreen.style.display = 'flex';
    document.getElementById('story-image').style.display = 'none';
});

startBtn.addEventListener('click', () => {
    startScreen.style.display = 'none';
    gameContainer.style.display = 'block';
    startGame();
});

document.getElementById('play-button').addEventListener('click', function () {
    const backgroundMusic = document.getElementById('background-music');
    backgroundMusic.volume = 0.5;
    backgroundMusic.play().catch(() => {});
});

document.getElementById('pause-button').addEventListener('click', function () {
    const backgroundMusic = document.getElementById('background-music');
    backgroundMusic.pause();
});

let state = {}

function parseTextNodes(xml) {
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(xml, "application/xml");
    const textNodeElements = xmlDoc.getElementsByTagName("textNode");

    const textNodes = Array.from(textNodeElements).map(textNodeElement => {
        const id = parseInt(textNodeElement.getAttribute("id"));
        const text = textNodeElement.getElementsByTagName("text")[0].textContent;
        const imageElement = textNodeElement.getElementsByTagName("img");
        const image = imageElement.length > 0 ? imageFolderPath + imageElement[0].textContent : null;
        const options = Array.from(textNodeElement.getElementsByTagName("option")).map(optionElement => {
            const nextText = parseInt(optionElement.getAttribute("nextText"));
            const optionText = optionElement.getElementsByTagName("text")[0].textContent;

            const requiredStateElements = optionElement.getElementsByTagName("requiredState");
            const setStateElements = optionElement.getElementsByTagName("setState");

            const parseState = (stateElements) => {
                const state = {};
                if (stateElements.length > 0) {
                    const stateNode = stateElements[0].children;
                    Array.from(stateNode).forEach(stateElement => {
                        state[stateElement.tagName] = stateElement.textContent === "true";
                    });
                }
                return state;
            }

            const requiredState = parseState(requiredStateElements);
            const setState = parseState(setStateElements);

            return {
                text: optionText,
                requiredState: Object.keys(requiredState).length > 0 ? requiredState : null,
                setState: Object.keys(setState).length > 0 ? setState : null,
                nextText: nextText,
            };
        });

        return {
            id: id,
            text: text,
            options: options,
            image: image
        };
    });

    return textNodes;
}
const textNodes = parseTextNodes(textNodesXml);

function startGame() {
    state = {}
    showTextNode(1)

}

function showTextNode(textNodeIndex) {
    const textNode = textNodes.find(textNode => textNode.id === textNodeIndex)
    textElement.innerText = textNode.text

    const storyImage = document.getElementById("story-image");
    if (textNode.image) {
        storyImage.src = textNode.image;
        storyImage.style.display = "block";
    } else {
        storyImage.style.display = "none";
    }

    while (optionButtonsElement.firstChild) {
        optionButtonsElement.removeChild(optionButtonsElement.firstChild)
    }

    textNode.options.forEach(option => {
        if (showOption(option)) {
            const button = document.createElement('button')
            button.innerText = option.text
            button.classList.add('btn')
            button.addEventListener('click', () => {
                const sound = document.getElementById('button-click-sound')
                sound.currentTime = 0
                sound.play().catch(() => {});
                selectOption(option)
            })
            optionButtonsElement.appendChild(button)
        }
    })
}


function showOption(option) {
    if (option.requiredState === null) {
        return true;
    }

    return Object.keys(option.requiredState).every(key => option.requiredState[key] === state[key]);
}


function selectOption(option) {
    const nextTextNodeId = option.nextText
    if (nextTextNodeId <= 0) {
        return startGame()
    }
    state = Object.assign(state, option.setState)
    showTextNode(nextTextNodeId)
}


