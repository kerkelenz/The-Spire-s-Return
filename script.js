// Branching Story Project
// Run with: node script.js
//
// Your job has two parts:
//   1. Write your story in the storyNodes object below
//   2. Implement the four functions marked with TODO
//
// The console input/output is handled for you at the bottom of the file.
// You do not need to touch anything in the "do not modify" section.
//
// Read PLAN.md before starting.

// -------------------------------------------------------
// YOUR STORY DATA
//
// Fill out the storyNodes with the appropriate data.
// Keep the same structure - only the text and ids change.
//
// Scene shape:
//   id        - a unique string key, kebab-case (e.g. "dark-hallway")
//   text      - the paragraph the player reads when they arrive here
//   choices   - array of choice objects ({ text, nextId })
//   isEnding  - false for regular scenes, true for ending scenes
//
// Ending scenes also need:
//   endingTitle - a short title shown when this ending is reached
//   choices: [] - an empty array (required, not optional)
//
// Rules:
//   - Every nextId must exactly match a real scene key in this object
//   - Use kebab-case for all ids
//   - You need at least 8 scenes total and at least 2 distinct endings
// -------------------------------------------------------

const storyNodes = {
  start: {
    id: "start",
    text: "You and Thelgrim stand within the dim halls of Gleamstone Spire. The air is cold and still, the silence heavy with the memory of a thousand dwarven lives long vanished. Your torchlight reveals three possible paths deeper into the Spire:",
    choices: [
      { text: "Descend the dark corridor", nextId: "dark-corridor" },
      { text: "Enter the statue hall", nextId: "statue-hall" },
      { text: "Follow the glowing runes", nextId: "glowing-runes" },
    ],
    isEnding: false,
  },

  "dark-corridor": {
    id: "dark-corridor",
    text: "The corridor slopes steeply downward. The stone grows damp, and the faint scent of metal lingers in the air. Thelgrim pauses, raising his staff. “These tunnels lead to the old mines,” he says quietly. Ahead you see a collapsed mineshaft and a sealed iron door.",
    choices: [
      { text: "Investigate the collapsed mineshaft", nextId: "mineshaft" },
      { text: "Attempt to pry open the sealed iron door", nextId: "iron-door" },
    ],
    isEnding: false,
  },

  mineshaft: {
    id: "mineshaft",
    text: "Beneath the rubble you uncover a gleamstone fragment pulsing faintly with light. The tunnel ahead opens into a chamber where shadows move along the ceiling",
    choices: [
      {
        text: "Use the gleamstone / staff light to reveal the chamber",
        nextId: "ending-win-mineshaft",
      },
      {
        text: "Enter the darkness cautiously",
        nextId: "ending-lose-mineshaft",
      },
    ],
    isEnding: false,
  },

  "iron-door": {
    id: "iron-door",
    text: "The iron door grinds open with a scream of rust. Inside lies a silent chamber where something watches from the darkness.",
    choices: [
      {
        text: "Use the gleamstone / staff light to reveal the chamber",
        nextId: "ending-win-iron-door",
      },
      {
        text: "Enter the darkness cautiously",
        nextId: "ending-lose-iron-door",
      },
    ],
    isEnding: false,
  },

  "statue-hall": {
    id: "statue-hall",
    text: "The vast hall is filled with towering statues of dwarven kings. Their stone eyes seem to watch as you pass. At the far end you notice a broken war machine and an ascending spiral staircase.",
    choices: [
      { text: "Investigate the broken war machine", nextId: "war-machine" },
      { text: "Climb the spiral staircase", nextId: "spiral-stairs" },
    ],
    isEnding: false,
  },

  "war-machine": {
    id: "war-machine",
    text: "The war machine is a massive construct of gears and stone. As you approach, it begins to move.",
    choices: [
      {
        text: "Attempt to disarm the war machine",
        nextId: "ending-lose-war-machine",
      },
      { text: "Take cover behind a statue", nextId: "ending-win-war-machine" },
    ],
    isEnding: false,
  },

  "spiral-stairs": {
    id: "spiral-stairs",
    text: "The spiral staircase winds upward into darkness. At the top you reach a balcony overlooking the city ruins.",
    choices: [
      {
        text: "1) Search the area for clues",
        nextId: "ending-win-spiral-stairs",
      },
      {
        text: "2) Call out into the darkness",
        nextId: "ending-lose-spiral-stairs",
      },
    ],
    isEnding: false,
  },

  "glowing-runes": {
    id: "glowing-runes",
    text: "The glowing runes guide you through a narrow corridor. Thelgrim studies them carefully. “Runestell markings,” he murmurs. “A path meant to guide the worthy.” Ahead you see a round chamber with a pedestal and a stairway descending into deeper into the mountain city.",
    choices: [
      { text: "Inspect the pedestal", nextId: "pedestal" },
      { text: "Descend the stairway", nextId: "stairway" },
    ],
    isEnding: false,
  },

  pedestal: {
    id: "pedestal",
    text: "A gleamstone orb floats above the pedestal, humming softly.",
    choices: [
      { text: "Touch the gleamstone orb", nextId: "ending-win-pedestal" },
      { text: "Leave the room", nextId: "ending-lose-pedestal" },
    ],
    isEnding: false,
  },

  stairway: {
    id: "stairway",
    text: "The stairway leads to a massive sealed gate deep within the mountain.",
    choices: [
      {
        text: "Attempt to force the gate open",
        nextId: "ending-lose-stairway",
      },
      {
        text: "Attempt to use Thelgrim's staff to unlock the gate",
        nextId: "ending-win-stairway",
      },
    ],
    isEnding: false,
  },

  "ending-win-mineshaft": {
    id: "ending-win-mineshaft",
    text: "The gleamstone illuminates the chamber, revealing a hidden treasure trove of dwarven artifacts. You and Thelgrim have uncovered a lost history of the Spire.",
    choices: [],
    isEnding: true,
    endingTitle: "Victory - Lost History Uncovered",
  },

  "ending-lose-mineshaft": {
    id: "ending-lose-mineshaft",
    text: "You stumble in the darkness and fall into a pit. Thelgrim's voice echoes as you lose consciousness.",
    choices: [],
    isEnding: true,
    endingTitle: "Defeat - Fallen in Darkness",
  },

  "ending-win-iron-door": {
    id: "ending-win-iron-door",
    text: "The gleamstone casts away the living shadows and reveals a hidden chamber filled with ancient dwarven treasures. You and Thelgrim have found a secret that has been lost for centuries.",
    choices: [],
    isEnding: true,
    endingTitle: "Victory - Hidden Chamber Found",
  },

  "ending-lose-iron-door": {
    id: "ending-lose-iron-door",
    text: "You are ambushed by a lurking creature in the darkness. Thelgrim's staff and Alinor's sword were no match for it...",
    choices: [],
    isEnding: true,
    endingTitle: "Defeat - Ambushed in Darkness",
  },

  "ending-win-war-machine": {
    id: "ending-win-war-machine",
    text: "The war machine detonates, revealing a hidden chamber filled with riches beyond measure.",
    choices: [],
    isEnding: true,
    endingTitle: "Victory - Treasure Uncovered",
  },

  "ending-lose-war-machine": {
    id: "ending-lose-war-machine",
    text: "The war machine activates and crushes you under its massive gears. Thelgrim's voice fades as darkness takes you.",
    choices: [],
    isEnding: true,
    endingTitle: "Defeat - Crushed by the War Machine",
  },

  "ending-win-spiral-stairs": {
    id: "ending-win-spiral-stairs",
    text: "You find a hidden corridor leading to a secret chamber, filled with ancient artifacts.",
    choices: [],
    isEnding: true,
    endingTitle: "Victory - Hidden Cache Found",
  },

  "ending-lose-spiral-stairs": {
    id: "ending-lose-spiral-stairs",
    text: "Your call echoes into the void, but the darkness responds and furious beasts descend upon you. Thelgrim's staff and Alinor's sword are no match for the creatures.",
    choices: [],
    isEnding: true,
    endingTitle: "Defeat - Perished in Darkness",
  },

  "ending-win-pedestal": {
    id: "ending-win-pedestal",
    text: "The gleamstone orb grants you visions of the Spire's history and its hidden treasures. You and Thelgrim have unlocked a secret that has been lost for centuries.",
    choices: [],
    isEnding: true,
    endingTitle: "Victory - Orb's Secret Revealed",
  },

  "ending-lose-pedestal": {
    id: "ending-lose-pedestal",
    text: "You leave the room, but the runes fade and the path back is lost. You and Thelgrim are trapped in the Spire forever.",
    choices: [],
    isEnding: true,
    endingTitle: "Defeat - Lost in the Spire",
  },

  "ending-win-stairway": {
    id: "ending-win-stairway",
    text: "Thelgrim's staff unlocks the gate, revealing a hidden chamber filled with ancient dwarven treasures.",
    choices: [],
    isEnding: true,
    endingTitle: "Victory - Hidden Chamber Found",
  },

  "ending-lose-stairway": {
    id: "ending-lose-stairway",
    text: "The gate contained a hidden trap mechanism, causing the ceiling to collapse. You and Thelgrim are trapped beneath the rubble.",
    choices: [],
    isEnding: true,
    endingTitle: "Defeat - Trapped in the Spire",
  },
};

// -------------------------------------------------------
// GAME STATE
// These variables are used by your functions below.
// Do not rename them - the game loop at the bottom depends on them.
// -------------------------------------------------------

let currentSceneId = "start";
const visitedScenes = [];

// -------------------------------------------------------
// YOUR FUNCTIONS
// Implement each function using the TODO comments as a guide.
// None of these functions should ask for input or deal with readline.
// They only read data, update state, and log to the console.
// -------------------------------------------------------

// getCurrentScene(sceneId)
// Returns the scene object for the given id.
function getCurrentScene(sceneId) {
  // TODO: Return the scene from storyNodes using sceneId as the key
  return storyNodes[sceneId];
}

// displayScene(sceneId)
// Logs the scene text and numbered choices to the console.
// For endings, logs the endingTitle instead of choices.
// Do not call any input functions here - the game loop handles that.
function displayScene(sceneId) {
  // TODO: Get the scene using getCurrentScene(sceneId)
  // TODO: Print a divider so turns are easy to read
  // TODO: Print the scene text using console.log
  // TODO: Check scene.isEnding
  //   If true:  print "-- " + scene.endingTitle + " --"
  //   If false: loop through scene.choices and print each one numbered from 1
  //             Example output:
  //               1. Enter the door
  //               2. Walk away
  const scene = getCurrentScene(sceneId);

  console.log("\n" + "-".repeat(50));
  console.log("Scenes visited: " + visitedScenes.length);
  console.log("-".repeat(50));

  console.log("\n" + scene.text + "\n");

  if (scene.isEnding) {
    console.log("-- " + scene.endingTitle + " --");
  } else {
    scene.choices.forEach(function (choice, index) {
      console.log(index + 1 + ". " + choice.text);
    });
  }
}

// makeChoice(sceneId, choiceNumber)
// Handles a player selecting one of the numbered choices.
// Returns the nextId of the chosen scene.
function makeChoice(sceneId, choiceNumber) {
  // TODO: Get the scene using getCurrentScene(sceneId)
  // TODO: Get the selected choice using scene.choices[choiceNumber - 1]
  //   (choiceNumber is 1-based but arrays are 0-based)
  // TODO: Push sceneId into visitedScenes to track where the player has been
  // TODO: Return selectedChoice.nextId
  const scene = getCurrentScene(sceneId);
  const selectedChoice = scene.choices[choiceNumber - 1];
  visitedScenes.push(sceneId);
  return selectedChoice.nextId;
}

// restartGame()
// Resets all state back to the beginning.
// Do not call displayScene here - the game loop handles that after restart.
function restartGame() {
  // TODO: Set currentSceneId back to "start"
  // TODO: Clear visitedScenes by setting visitedScenes.length = 0
  currentSceneId = "start";
  visitedScenes.length = 0;
}

// -------------------------------------------------------
// GAME LOOP - DO NOT MODIFY
// This section handles all console input and output.
// It calls your functions above to run the game.
// -------------------------------------------------------

const readline = require("readline");
const { start } = require("repl");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function runGame() {
  displayScene(currentSceneId);

  const scene = getCurrentScene(currentSceneId);

  if (scene.isEnding) {
    askAfterEnding();
  } else {
    const quitNumber = scene.choices.length + 1;
    console.log(quitNumber + ". Quit");
    askForInput();
  }
}

function askForInput() {
  rl.question("\nEnter your choice: ", function (answer) {
    const choiceNumber = parseInt(answer);
    const scene = getCurrentScene(currentSceneId);
    const quitNumber = scene.choices.length + 1;

    if (isNaN(choiceNumber) || choiceNumber < 1 || choiceNumber > quitNumber) {
      console.log("Please enter a number between 1 and " + quitNumber + ".");
      askForInput();
      return;
    }

    if (choiceNumber === quitNumber) {
      console.log("\nGoodbye.");
      rl.close();
      process.exit(0);
    }

    currentSceneId = makeChoice(currentSceneId, choiceNumber);
    runGame();
  });
}

function askAfterEnding() {
  console.log("\n1. Play Again");
  console.log("2. Quit");

  rl.question("\nEnter your choice: ", function (answer) {
    const choiceNumber = parseInt(answer);

    if (choiceNumber === 1) {
      restartGame();
      runGame();
      return;
    }

    if (choiceNumber === 2) {
      console.log("\nThanks for playing.");
      rl.close();
      process.exit(0);
    }

    console.log("Please enter 1 or 2.");
    askAfterEnding();
  });
}

runGame();
