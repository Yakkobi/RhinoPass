// prettier-ignore
const colors = [
  "Red", "Tan",
  "Blue", "Pink", "Gold", "Teal", "Navy", "Cyan", "Rose",
  "Rust", "Plum", "Jade", "Ruby", "Aqua",
  "Green", "Coral", "Amber",
  "Olive", "Peach",
  "Purple", "Orange", "Maroon", "Violet", "Indigo", "Silver", "Bronze",
  "Copper", "Cherry", "Golden",
  "Crimson", "Scarlet", "Emerald", "Magenta",
  "Mustard",
];

// prettier-ignore
const adjectives = [
  "Big", "Sly", "Shy", "Dry", "Icy",
  "Bold", "Calm", "Cool", "Dark", "Fast", "Kind", "Loud", "Mild", "Neat",
  "Pure", "Rare", "Slow", "Soft", "Tall", "Warm", "Wild", "Wise", "Fair",
  "Keen", "Lean", "Sure", "Tidy", "Vast",
  "Brave", "Fresh", "Happy", "Light", "Quiet", "Quick", "Sharp",
  "Sweet", "Tough", "Young", "Eager", "Loyal", "Proud", "Solid", "Sunny",
  "Zesty", "Alert", "Rapid", "Noble", "Brisk",
  "Vivid",
  "Clever", "Gentle", "Bright", "Sturdy", "Steady", "Mighty",
  "Breezy", "Chilly", "Simple", "Honest", "Humble", "Active", "Frozen",
  "Modern",
  "Radiant", "Curious", "Elegant", "Playful", "Genuine", "Serious",
  "Distant", "Amazing", "Careful", "Restful",
  "Fearless", "Peaceful", "Cheerful", "Powerful", "Faithful", "Youthful",
  "Talented", "Adorable"
];

// prettier-ignore
const animals = [
  "Cat", "Dog", "Fox", "Owl", "Bee", "Bat",
 "Hen", "Ram",
  "Lion", "Wolf", "Bear", "Deer", "Duck", "Frog", "Goat", "Crab", "Fish",
  "Bird", "Hawk", "Mule", "Seal", "Swan", "Lamb", "Mole", "Toad",
  "Puma", "Boar",
  "Tiger", "Zebra", "Horse", "Sheep", "Panda", "Snake", "Shark",
  "Eagle", "Otter", "Mouse", "Camel", "Moose", "Skunk", "Raven", "Robin",
  "Rhino", "Gecko", "Crane", "Stork", "Goose",
  "Rabbit", "Turtle", "Falcon",
 "Badger", "Gopher",
  "Bobcat", "Parrot", "Puffin", "Walrus",
  "Ferret", "Toucan", "Osprey", "Magpie", "Condor", "Jackal",
 "Buffalo", "Dolphin", "Penguin",
  "Mustang", "Panther", "Pelican",
  "Sparrow", "Wildcat", "Bulldog", "Catfish",
   "Kangaroo", "Chipmunk", "Flamingo",
  "Hedgehog",   "Reindeer",
  "Honeybee"
];

// prettier-ignore
const nouns = [
  "Sky", "Sea", "Ice", "Fog", "Cup", "Box", "Key",
  "Star", "Moon", "Rock", "Tree", "Leaf", "Lake", "Wave", "Wind",
  "Rain", "Snow", "Fire", "Cave", "Hill", "Lamp", "Ring",
  "Book", "Door", "Gate", "Bell", "Coin", "Gem", "Song",
  "Cloud", "River", "Ocean", "Stone", "Storm", "Flame",
  "Grass", "Field", "Forest", "Bridge", "Tower", "Castle", "Island",
  "Anchor", "Candle", "Feather",  "Garden", "Meadow",
  "Valley", "Mirror", "Ribbon",
  "Basket", "Blanket", "Compass", "Diamond", "Fountain", "Journey",
  "Kingdom", "Lantern", "Mountain", "Thunder", "Whisper", "Horizon",
  "Crystal", "Sunset", "Sunrise", "Shadow", "Ember", "Breeze",
  "Pebble", "Marble", "Timber", "Willow",  "Maple",
   "Comet", "Galaxy", "Nebula", "Voyage",
   "Lagoon",  "Volcano",
   "Summit", "Ridge"
];

//The lists above are the defaults. The user can edit their own copies in "Edit Word List".
const defaultWords = { adjectives, colors, animals, nouns };
let words = {};

//The sections of the word list, in the order their words appear in a password. The user
//can move them, turn them off and add their own. Each one's words are in words[id].
const defaultSections = [
  { id: "adjectives", name: "Adjectives", on: true },
  { id: "colors", name: "Colors", on: true },
  { id: "animals", name: "Animals", on: true },
  { id: "nouns", name: "Nouns", on: true },
];
let sections = [];

//How often a section is picked when it shares a place with others. The rest count as 50.
const sectionWeights = { colors: 54, adjectives: 46, animals: 54, nouns: 46 };

const capitalLetters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const smallLetters = capitalLetters.toLowerCase();
const digits = "0123456789";
const defaultSymbols = "!@#$%^&*()_+~`|}{[]:;?><,./-=";
const lookAlikes = "Il1|O0";
const anyEndSymbol = "!#$%&*?@";

//Letters that can be swapped in a temporary password, and the option that controls each one.
const swaps = [
  ["A", "@", "swapA"],
  ["S", "$", "swapS"],
  ["I", "!", "swapI"],
  ["O", "0", "swapO"],
  ["E", "3", "swapE"],
];

const temporaryCard = document.querySelector("#temporaryCard");
const temporaryPassword = document.querySelector("#temporaryPassword");
const copyTemporary = document.querySelector("#copyTemporary");
const newTemporary = document.querySelector("#newTemporary");
const numbersSlider = document.querySelector("#numbersSlider");
const numbersValue = document.querySelector("#numbersValue");
const includeYear = document.querySelector("#includeYear");
const capitals = document.querySelector("#capitals");

const secureCard = document.querySelector("#secureCard");
const securePassword = document.querySelector("#securePassword");
const copySecure = document.querySelector("#copySecure");
const newSecure = document.querySelector("#newSecure");
const lengthSlider = document.querySelector("#lengthSlider");
const lengthValue = document.querySelector("#lengthValue");
const lettersOption = document.querySelector("#lettersOption");
const numbersOption = document.querySelector("#numbersOption");
const symbolsOption = document.querySelector("#symbolsOption");
const letterCase = document.querySelector("#letterCase");
const startWithLetter = document.querySelector("#startWithLetter");
const avoidLookAlikes = document.querySelector("#avoidLookAlikes");
const symbolsList = document.querySelector("#symbolsList");
const resetSymbols = document.querySelector("#resetSymbols");

const generators = document.querySelector("#generators");
const editWords = document.querySelector("#editWords");
const wordEditor = document.querySelector("#wordEditor");
const closeEditor = document.querySelector("#closeEditor");
const wordOrder = document.querySelector("#wordOrder");
const sectionList = document.querySelector("#sectionList");
const addSection = document.querySelector("#addSection");
const sectionForm = document.querySelector("#sectionForm");
const sectionNameLabel = document.querySelector("#sectionNameLabel");
const sectionName = document.querySelector("#sectionName");
const saveSection = document.querySelector("#saveSection");
const cancelSection = document.querySelector("#cancelSection");
const sectionMessage = document.querySelector("#sectionMessage");
const wordsTitle = document.querySelector("#wordsTitle");
const renameSection = document.querySelector("#renameSection");
const deleteSection = document.querySelector("#deleteSection");
const wordInput = document.querySelector("#wordInput");
const addWord = document.querySelector("#addWord");
const restoreWords = document.querySelector("#restoreWords");
const wordMessage = document.querySelector("#wordMessage");
const wordList = document.querySelector("#wordList");

const temporaryPhonetic = document.querySelector("#temporaryPhonetic");
const securePhonetic = document.querySelector("#securePhonetic");
const temporaryPhoneticOption = document.querySelector("#temporaryPhoneticOption");
const securePhoneticOption = document.querySelector("#securePhoneticOption");
const openSettings = document.querySelector("#openSettings");
const settingsButtonText = document.querySelector("#settingsButtonText");
const settingsScreen = document.querySelector("#settings");
const closeSettings = document.querySelector("#closeSettings");
const clipboardPrivacy = document.querySelector("#clipboardPrivacy");
const clearClipboard = document.querySelector("#clearClipboard");
const exportWords = document.querySelector("#exportWords");
const importWords = document.querySelector("#importWords");
const shareMessage = document.querySelector("#shareMessage");
const exportFolderText = document.querySelector("#exportFolder");
const changeFolder = document.querySelector("#changeFolder");
const resetFolder = document.querySelector("#resetFolder");
const askExportLocation = document.querySelector("#askExportLocation");
const zoomOut = document.querySelector("#zoomOut");
const zoomIn = document.querySelector("#zoomIn");
const zoomValue = document.querySelector("#zoomValue");
const zoomReset = document.querySelector("#zoomReset");
const resetSettings = document.querySelector("#resetSettings");
const restoreAllWords = document.querySelector("#restoreAllWords");
const resetMessage = document.querySelector("#resetMessage");
const appVersion = document.querySelector("#appVersion");
const openProjectPage = document.querySelector("#openProjectPage");
const largeView = document.querySelector("#largeView");
const largeTitle = document.querySelector("#largeTitle");
const largeCharacters = document.querySelector("#largeCharacters");
const largeCopy = document.querySelector("#largeCopy");
const closeLarge = document.querySelector("#closeLarge");
const announcement = document.querySelector("#announcement");

//The passwords on screen. Each box starts empty until the first passwords are made.
temporaryPassword.passwords = [];
securePassword.passwords = [];

//The app's own functions (copying, files). Missing when the page is opened in a browser.
const tauri = window.__TAURI__;

//Picks a whole number from 0 up to (but not including) max.
//Math.random() is predictable, so this uses the secure generator. The few values
//past the limit are skipped because they would make some results more likely.
function getRandomNumber(max) {
  const limit = Math.floor(2 ** 32 / max) * max;
  const randomValue = new Uint32Array(1);
  do {
    crypto.getRandomValues(randomValue);
  } while (randomValue[0] >= limit);
  return randomValue[0] % max;
}

//Picks one word from a list, or one character from a string.
function pickRandom(list) {
  return list[getRandomNumber(list.length)];
}

//Reads which button is picked in a row such as Off / One / All.
function getChoice(name) {
  return document.querySelector(`input[name="${name}"]:checked`).value;
}

//Swaps one (picked at random) or all of a letter for a symbol, such as A for @.
function swapLetter(password, letter, symbol, mode) {
  const matches = [...password.matchAll(new RegExp(letter, "gi"))];
  if (mode === "off" || matches.length === 0) return password;
  if (mode === "all") return password.replace(new RegExp(letter, "gi"), () => symbol);
  const index = pickRandom(matches).index;
  return password.slice(0, index) + symbol + password.slice(index + 1);
}

//The sections that passwords can use: turned on, with at least one word.
function getUsableSections(fromSections = sections, fromWords = words) {
  return fromSections.filter(({ id, on }) => on && fromWords[id].length > 0);
}

//Decides which sections each word of a password can come from, in order.
//Animals and Nouns next to each other share a place, so a password ends with one of them.
//With more places than words, the first ones are joined. With fewer, the first one repeats.
//One word comes from the last place.
function getWordPlaces(count) {
  const places = [];
  for (const section of getUsableSections()) {
    const previous = places.at(-1)?.at(-1);
    const isPair = [previous?.id, section.id].sort().join() === "animals,nouns";
    if (isPair) places.at(-1).push(section);
    else places.push([section]);
  }
  if (count === 1) return places.slice(-1);
  const extra = places.length - count;
  if (extra > 0) return [places.slice(0, extra + 1).flat(), ...places.slice(extra + 1)];
  return [...Array(-extra).fill(places[0]), ...places];
}

//Picks one of the sections that share a place.
function pickSection(place) {
  const weight = ({ id }) => sectionWeights[id] ?? 50;
  let left = getRandomNumber(place.reduce((total, section) => total + weight(section), 0));
  return place.find((section) => (left -= weight(section)) < 0);
}

//Picks the words for a password, all different when there are enough of them.
function pickPasswordWords(count) {
  const picked = [];
  for (const place of getWordPlaces(count)) {
    const list = words[pickSection(place).id];
    const unused = list.filter((word) => !picked.includes(word));
    picked.push(pickRandom(unused.length > 0 ? unused : list));
  }
  return picked;
}

//Picks the numbers at the end, and picks again if they contain one that can be offensive.
//Only for new passwords: anything can still be typed in the password box.
function pickNumbers(count) {
  let numbers;
  do {
    numbers = "";
    for (let i = 0; i < count; i++) numbers += getRandomNumber(10);
  } while (/69|88|420|666/.test(numbers));
  return numbers;
}

function createTemporaryPassword() {
  const passwordWords = pickPasswordWords(Number(getChoice("wordCount")));

  let password = passwordWords
    .map((word, i) => {
      if (capitals.value === "all") return word.toUpperCase();
      if (capitals.value === "none") return word.toLowerCase();
      if (capitals.value === "first" && i > 0) return word.toLowerCase();
      return word;
    })
    .join(getChoice("separator"));

  if (includeYear.checked) {
    password += new Date().getFullYear();
  } else {
    password += pickNumbers(Number(numbersSlider.value));
  }

  const endSymbol = getChoice("endSymbol");
  password += endSymbol === "any" ? pickRandom(anyEndSymbol) : endSymbol;

  for (const [letter, symbol, option] of swaps) {
    password = swapLetter(password, letter, symbol, getChoice(option));
  }
  return password;
}

//The symbols typed in "Symbols to use", without letters, numbers, spaces or repeats.
function getSymbols() {
  const typed = [...new Set(symbolsList.value)];
  return typed.filter((c) => /[!-/:-@[-`{-~]/.test(c)).join("");
}

//Returns the sets of characters that are switched on.
function getCharacterSets() {
  const characterSets = [];
  if (lettersOption.checked && letterCase.value !== "small") {
    characterSets.push(capitalLetters);
  }
  if (lettersOption.checked && letterCase.value !== "capitals") {
    characterSets.push(smallLetters);
  }
  if (numbersOption.checked) characterSets.push(digits);
  if (symbolsOption.checked) characterSets.push(getSymbols());

  return characterSets
    .map((set) =>
      avoidLookAlikes.checked
        ? [...set].filter((c) => !lookAlikes.includes(c)).join("")
        : set,
    )
    .filter((set) => set !== "");
}

function getSecureSettings() {
  const characterSets = getCharacterSets();
  const characterPool = characterSets.join("");
  const letterPool = characterSets.filter((set) => /[a-z]/i.test(set)).join("");
  return {
    characterSets,
    characterPool,
    //The characters the password can start with.
    firstPool:
      startWithLetter.checked && letterPool !== "" ? letterPool : characterPool,
    passwordLength: Number(lengthSlider.value),
  };
}

function createSecurePassword() {
  const { characterSets, characterPool, firstPool, passwordLength } =
    getSecureSettings();
  if (characterPool === "") return "";

  //Starts over until every set is used, unless the password is too short to fit them all.
  let password;
  do {
    password = pickRandom(firstPool);
    for (let i = 1; i < passwordLength; i++) {
      password += pickRandom(characterPool);
    }
  } while (
    passwordLength >= characterSets.length &&
    !characterSets.every((set) => [...password].some((c) => set.includes(c)))
  );
  return password;
}

//Describes how hard the password is to guess, based on how many bits of randomness it has.
function getStrength() {
  const { characterPool, firstPool, passwordLength } = getSecureSettings();
  return describeBits(
    Math.log2(firstPool.length) +
      (passwordLength - 1) * Math.log2(characterPool.length),
  );
}

//A rough strength for a password the user typed in, from the kinds of characters in it.
function getTypedStrength(password) {
  let pool = 0;
  if (/[a-z]/.test(password)) pool += 26;
  if (/[A-Z]/.test(password)) pool += 26;
  if (/[0-9]/.test(password)) pool += 10;
  if (/[ -/:-@[-`{-~]/.test(password)) pool += 33;
  if (/[^ -~]/.test(password)) pool += 100;
  return describeBits(pool > 0 ? [...password].length * Math.log2(pool) : 0);
}

function describeBits(bits) {
  if (bits < 30) return "Very weak";
  if (bits < 50) return "Weak";
  if (bits < 70) return "Good";
  return "Strong";
}

//Names used when spelling a password out loud.
// prettier-ignore
const phoneticAlphabet = [
  "Alpha", "Bravo", "Charlie", "Delta", "Echo", "Foxtrot", "Golf", "Hotel",
  "India", "Juliet", "Kilo", "Lima", "Mike", "November", "Oscar", "Papa",
  "Quebec", "Romeo", "Sierra", "Tango", "Uniform", "Victor", "Whiskey",
  "X-ray", "Yankee", "Zulu",
];
// prettier-ignore
const numberNames = [
  "zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine",
];
const symbolNames = {
  "!": "exclamation mark",
  "@": "at sign",
  "#": "hash",
  $: "dollar sign",
  "%": "percent",
  "^": "caret",
  "&": "ampersand",
  "*": "asterisk",
  "(": "open parenthesis",
  ")": "close parenthesis",
  _: "underscore",
  "+": "plus",
  "~": "tilde",
  "`": "backtick",
  "|": "vertical bar",
  "{": "open curly brace",
  "}": "close curly brace",
  "[": "open square bracket",
  "]": "close square bracket",
  ":": "colon",
  ";": "semicolon",
  "?": "question mark",
  "<": "less than",
  ">": "greater than",
  ",": "comma",
  ".": "period",
  "/": "slash",
  "\\": "backslash",
  "-": "dash",
  "=": "equals",
  '"': "double quote",
  "'": "single quote",
  " ": "space",
};

//Colors the numbers and symbols in a password, so they are easier to tell apart.
function colorCharacters(password) {
  return [...password].map((character) => {
    const span = document.createElement("span");
    span.textContent = character;
    if (/[0-9]/.test(character)) span.className = "number";
    else if (/[^a-z]/i.test(character)) span.className = "symbol";
    return span;
  });
}

//Lets the user type in a password. Each box keeps its own undo history, because it's
//redrawn after every change to keep the colors.
function makeEditable(field, index, label) {
  field.classList.add("editable");
  field.contentEditable = "plaintext-only";
  field.spellcheck = false;
  field.setAttribute("role", "textbox");
  field.setAttribute("aria-label", label);
  field.dataset.index = index;
  field.history = [];
  field.future = [];
  field.pending = null;
}

function makeNotEditable(field) {
  field.classList.remove("editable");
  field.removeAttribute("contenteditable");
  field.removeAttribute("role");
  field.removeAttribute("aria-label");
}

//Smaller text for long passwords, so they fit on one line for longer.
function setSizeClasses(output) {
  const length = output.passwords.length === 1 ? output.passwords[0].length : 0;
  output.classList.toggle("long", length > 26);
  output.classList.toggle("veryLong", length > 33);
}

//Shows one password, or a list of them with a copy button for each.
function showPasswords(output, passwords) {
  output.passwords = passwords;
  output.classList.remove("message");
  output.classList.toggle("list", passwords.length > 1);
  setSizeClasses(output);

  updateBoxTools(output);
  if (passwords.length === 1) {
    makeEditable(output, 0, output.dataset.label);
    output.replaceChildren(...colorCharacters(passwords[0]));
    return;
  }
  makeNotEditable(output);
  //A group, not a live region, so screen readers don't read a row again on every key.
  output.setAttribute("role", "group");
  output.setAttribute("aria-label", `${output.dataset.label}s`);
  output.replaceChildren(
    ...passwords.map((password, i) => {
      const row = document.createElement("div");
      const text = document.createElement("span");
      const copy = document.createElement("button");
      row.className = "passwordRow";
      makeEditable(text, i, `${output.dataset.label} ${i + 1}`);
      text.append(...colorCharacters(password));
      copy.type = "button";
      copy.className = "smallButton";
      copy.dataset.row = i + 1;
      setButtonText(copy, "Copy");
      copy.addEventListener("click", () => copyText(copy, output.passwords[i], "Copy", `password ${i + 1}`));
      const large = createLargeButton(`Show password ${i + 1} large`);
      large.addEventListener("click", () => openLargeView(output, i, large));
      row.append(text, large, copy);
      return row;
    }),
  );
}

function createLargeButton(label) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "smallButton iconOnly";
  button.title = "Large view";
  button.setAttribute("aria-label", label);
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  path.setAttribute("d", "M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5");
  svg.append(path);
  button.append(svg);
  return button;
}

function getCard(output) {
  return output === securePassword ? secureCard : temporaryCard;
}

//The Edit, Previous and Large view buttons under a password.
function updateBoxTools(output) {
  const card = getCard(output);
  const single = output.passwords.length === 1;
  card.querySelector(".editTool").disabled = output.passwords.length === 0;
  card.querySelector(".previousTool").disabled = !(output.previous?.length > 0);
  card.querySelector(".largeTool").hidden = !single && output.passwords.length > 0;
  card.querySelector(".largeTool").disabled = !single || output.passwords[0] === "";
}

function showMessage(output, message) {
  output.passwords = [];
  output.classList.remove("list", "long", "veryLong");
  output.classList.add("message");
  makeNotEditable(output);
  output.textContent = message;
  updateBoxTools(output);
}

//Spells a password out with the phonetic alphabet, such as "Capital Bravo - Seven - Hash".
//The colors take turns, so each spoken word is easy to pick out.
function showPhonetic(element, passwords, show) {
  element.hidden = !show || passwords.length !== 1 || passwords[0] === "";
  if (element.hidden) return;
  element.replaceChildren();
  [...passwords[0]].forEach((character, i) => {
    if (i > 0) {
      const separator = document.createElement("span");
      separator.className = "separator";
      separator.textContent = "\u00a0-";
      element.append(separator, " ");
    }
    const word = document.createElement("span");
    word.className = `color${i % 3}`;
    word.textContent = spellCharacter(character);
    element.append(word);
  });
}

function spellCharacter(character) {
  const letter = phoneticAlphabet[character.toUpperCase().charCodeAt(0) - 65];
  if (/[A-Z]/.test(character)) return `Capital ${letter}`;
  if (/[a-z]/.test(character)) return letter;
  const name = /[0-9]/.test(character) ? numberNames[character] : symbolNames[character];
  //Characters without a name, such as é, are shown as they are.
  if (name === undefined) return character;
  return name.replace(/(^|\s)\S/g, (start) => start.toUpperCase());
}

function updatePhonetic() {
  showPhonetic(temporaryPhonetic, temporaryPassword.passwords, temporaryPhoneticOption.checked);
  showPhonetic(securePhonetic, securePassword.passwords, securePhoneticOption.checked);
}

//Typing in a password box. Much longer text would make every key slow to redraw.
const maxPasswordLength = 128;

function getPasswordField(node) {
  const element = node instanceof Element ? node : node?.parentElement;
  return element?.closest(".editable") ?? null;
}

function isInPasswordBox(node) {
  const element = node instanceof Element ? node : node?.parentElement;
  return Boolean(element?.closest(".passwordBox"));
}

//Where the cursor is, counted in characters from the start of the box.
function getCaret(field) {
  const selection = getSelection();
  if (selection.rangeCount === 0 || !field.contains(selection.focusNode)) return null;
  const range = document.createRange();
  range.selectNodeContents(field);
  range.setEnd(selection.focusNode, selection.focusOffset);
  return range.toString().length;
}

function setCaret(field, offset) {
  const walker = document.createTreeWalker(field, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    if (offset <= node.length) {
      getSelection().collapse(node, offset);
      return;
    }
    offset -= node.length;
  }
  getSelection().collapse(field, field.childNodes.length);
}

function getFieldText(field) {
  return field.closest("output").passwords[Number(field.dataset.index)];
}

//How many more characters fit, counting the selected ones that typing would replace.
function getRoom(field) {
  const selection = getSelection();
  const selected = field.contains(selection.anchorNode) ? selection.toString().length : 0;
  return maxPasswordLength - (getFieldText(field).length - selected);
}

function setFieldText(field, text, caret) {
  const output = field.closest("output");
  field.pending = null;
  output.passwords[Number(field.dataset.index)] = text;
  field.replaceChildren(...colorCharacters(text));
  if (caret !== null && document.activeElement === field) {
    setCaret(field, Math.min(caret, text.length));
  }
  passwordEdited(output, field);
}

//Runs after the user types, deletes or pastes in a password box.
function applyEdit(field) {
  let text = field.textContent.replace(/[\r\n]/g, "");
  if (text.length > maxPasswordLength) text = [...text].slice(0, maxPasswordLength).join("");
  const caret = getCaret(field);
  //The text before the change, and where the cursor was then, for undo.
  const before = { text: getFieldText(field), caret: field.pending?.caret ?? caret };
  if (text !== getFieldText(field)) {
    field.history.push(before);
    if (field.history.length > 200) field.history.shift();
    field.future = [];
  }
  setFieldText(field, text, caret);
}

function undoEdit(field, undo) {
  const from = undo ? field.history : field.future;
  const to = undo ? field.future : field.history;
  if (from.length === 0) return;
  to.push({ text: getFieldText(field), caret: getCaret(field) });
  const state = from.pop();
  setFieldText(field, state.text, state.caret);
}

//Keeps the buttons, phonetic spelling and strength in step with an edited password.
function passwordEdited(output, field) {
  const isSecure = output === securePassword;
  const copyButton = isSecure ? copySecure : copyTemporary;
  setSizeClasses(output);
  updatePhonetic();
  resetCopyButton(copyButton, output);
  copyButton.disabled = output.passwords.every((password) => password === "");
  for (const rowButton of field.closest(".passwordRow")?.querySelectorAll("button") ?? []) {
    rowButton.disabled = getFieldText(field) === "";
  }
  updateBoxTools(output);
  if (isSecure && output.passwords.length === 1) {
    const password = output.passwords[0];
    lengthValue.textContent = `${[...password].length} (${getTypedStrength(password)})`;
  }
}

//Tells screen readers about something that only changes on screen. The text is emptied
//first, so the same message twice in a row is still read twice.
function announce(message) {
  clearTimeout(announcement.timer);
  announcement.textContent = "";
  announcement.timer = setTimeout(() => {
    announcement.textContent = message;
  }, 100);
}

//Reads out the passwords now on screen, or how many there are.
function announcePasswords(outputs) {
  const messages = outputs
    .filter((output) => output.passwords.length > 0)
    .map(({ passwords, dataset }) =>
      passwords.length > 1
        ? `${passwords.length} ${dataset.label.toLowerCase()}s`
        : `${dataset.label}: ${passwords[0]}`,
    );
  if (messages.length > 0) announce(messages.join(". "));
}

//Greys out an option that does nothing with the current settings.
function setEnabled(control, enabled) {
  control.disabled = !enabled;
  control.closest(".row").classList.toggle("off", !enabled);
}

function updateTemporary() {
  numbersValue.textContent = includeYear.checked ? "" : numbersSlider.value;
  setEnabled(numbersSlider, !includeYear.checked);
  copyTemporary.disabled = false;
  const count = Number(getChoice("temporaryCount"));
  newTemporary.textContent = count > 1 ? "New passwords" : "New password";
  showPasswords(
    temporaryPassword,
    Array.from({ length: count }, createTemporaryPassword),
  );
  updatePhonetic();
  resetCopyButton(copyTemporary, temporaryPassword);
}

function updateSecure() {
  setEnabled(letterCase, lettersOption.checked);
  setEnabled(startWithLetter, lettersOption.checked);
  setEnabled(symbolsList, symbolsOption.checked);
  resetSymbols.disabled =
    !symbolsOption.checked || symbolsList.value === defaultSymbols;

  const settings = getSecureSettings();
  //Symbols is on, but "Symbols to use" has nothing usable left in it.
  const noSymbols =
    symbolsOption.checked &&
    !settings.characterSets.some((set) => /[^a-z0-9]/i.test(set));
  const canMakePassword = settings.characterPool !== "" && !noSymbols;
  if (canMakePassword) {
    const count = Number(getChoice("secureCount"));
    newSecure.textContent = count > 1 ? "New passwords" : "New password";
    showPasswords(
      securePassword,
      Array.from({ length: count }, createSecurePassword),
    );
    lengthValue.textContent = `${lengthSlider.value} (${getStrength()})`;
    lengthSlider.setAttribute("aria-valuetext", lengthValue.textContent);
  } else {
    showMessage(
      securePassword,
      noSymbols
        ? "Add a symbol in More options, or turn Symbols off"
        : "Choose at least one kind of character",
    );
    lengthValue.textContent = lengthSlider.value;
    lengthSlider.removeAttribute("aria-valuetext");
  }
  copySecure.disabled = !canMakePassword;
  newSecure.disabled = !canMakePassword;
  updatePhonetic();
  resetCopyButton(copySecure, securePassword);
}

//Passwords replaced by New, so a click by mistake can be undone. Kept in memory only,
//and forgotten when an option changes.
const newActions = [];

function rememberPasswords(outputs) {
  const remembered = outputs.filter((output) => output.passwords.length > 0);
  if (remembered.length === 0) return;
  for (const output of remembered) {
    output.previous ??= [];
    output.previous.push({
      passwords: [...output.passwords],
      strength: output === securePassword ? lengthValue.textContent : "",
    });
    if (output.previous.length > 20) output.previous.shift();
  }
  newActions.push(remembered);
  if (newActions.length > 40) newActions.shift();
}

function forgetPasswords(output) {
  output.previous = [];
  for (let i = newActions.length - 1; i >= 0; i--) {
    newActions[i] = newActions[i].filter((each) => each !== output);
    if (newActions[i].length === 0) newActions.splice(i, 1);
  }
  updateBoxTools(output);
}

function bringBack(output) {
  const entry = output.previous?.pop();
  if (!entry) return;
  for (let i = newActions.length - 1; i >= 0; i--) {
    const index = newActions[i].indexOf(output);
    if (index >= 0) {
      newActions[i].splice(index, 1);
      if (newActions[i].length === 0) newActions.splice(i, 1);
      break;
    }
  }
  showPasswords(output, entry.passwords);
  if (output === securePassword) lengthValue.textContent = entry.strength;
  const copyButton = output === securePassword ? copySecure : copyTemporary;
  resetCopyButton(copyButton, output);
  copyButton.disabled = output.passwords.every((password) => password === "");
  updatePhonetic();
}

//Ctrl+Z: brings back what the last New replaced.
function undoNew() {
  const action = newActions.at(-1);
  if (!action) return;
  const outputs = [...action];
  for (const output of outputs) bringBack(output);
  announcePasswords(outputs);
}

//Ctrl+Z in a password box with no typing left to undo: brings back the passwords before
//the last New, and keeps the cursor in the same box.
function undoNewFrom(field) {
  const output = field.closest("output");
  const index = field.dataset.index;
  undoNew();
  const box = output.classList.contains("editable") ? output : output.querySelectorAll(".editable")[index];
  if (!box) return;
  box.focus();
  setCaret(box, getFieldText(box).length);
}

function undoInField(field, undo) {
  if (undo && field.history.length === 0) undoNewFrom(field);
  else undoEdit(field, undo);
}

function startEditing(output) {
  const field = output.classList.contains("editable") ? output : output.querySelector(".editable");
  if (!field) return;
  field.focus();
  setCaret(field, getFieldText(field).length);
}

//Large view: one password, big, with every character numbered.
let largeSource = null;

function openLargeView(output, index, button) {
  const password = output.passwords[index];
  if (!password) return;
  largeSource = { output, index, button };
  const several = output.passwords.length > 1;
  largeTitle.textContent = several ? `${output.dataset.label} ${index + 1}` : output.dataset.label;
  const phonetic = output === securePassword ? securePhoneticOption : temporaryPhoneticOption;
  const characters = [...password];
  largeCharacters.className = "largeCharacters";
  if (characters.length > 16) largeCharacters.classList.add(characters.length > 32 ? "small" : "medium");
  largeCharacters.replaceChildren(
    ...characters.map((character, i) => {
      const item = document.createElement("li");
      const shown = document.createElement("span");
      const number = document.createElement("span");
      shown.className = "largeCharacter";
      shown.textContent = character === " " ? "\u2423" : character;
      if (character === " ") shown.classList.add("space");
      else if (/[0-9]/.test(character)) shown.classList.add("number");
      else if (/[^a-z]/i.test(character)) shown.classList.add("symbol");
      number.className = "largeNumber";
      number.textContent = i + 1;
      item.append(shown, number);
      if (phonetic.checked) {
        const word = document.createElement("span");
        word.className = "largeWord";
        word.textContent = spellCharacter(character);
        item.append(word);
      }
      return item;
    }),
  );
  clearTimeout(largeCopy.resetTimer);
  largeCopy.textContent = "Copy";
  largeCopy.classList.remove("copied");
  showScreen(largeView);
  balanceLargeView();
  closeLarge.focus();
}

//Makes every character the same width and spreads them evenly over the rows, so a row
//never ends with one character on its own.
function balanceLargeView() {
  if (largeView.hidden) return;
  const items = [...largeCharacters.children];
  largeCharacters.style.removeProperty("--tile");
  largeCharacters.style.maxWidth = "";
  if (items.length < 2) return;
  const gap = parseFloat(getComputedStyle(largeCharacters).columnGap) || 0;
  const tile = Math.ceil(Math.max(...items.map((item) => item.getBoundingClientRect().width / zoom * 100)));
  const perRow = Math.max(1, Math.floor((largeCharacters.clientWidth + gap) / (tile + gap)));
  const rows = Math.ceil(items.length / perRow);
  const balanced = Math.ceil(items.length / rows);
  largeCharacters.style.setProperty("--tile", `${tile}px`);
  largeCharacters.style.maxWidth = `${balanced * (tile + gap) - gap + 1}px`;
}

//Spread them again when the window or the zoom makes the room wider or narrower.
let largeViewWidth = 0;
new ResizeObserver(([entry]) => {
  if (entry.contentRect.width === largeViewWidth) return;
  largeViewWidth = entry.contentRect.width;
  balanceLargeView();
}).observe(largeView);

function newPasswords() {
  //If the cursor was in a password box, it goes back to the same box afterwards.
  const field = getPasswordField(document.activeElement);
  const output = field?.closest("output");
  rememberPasswords([temporaryPassword, securePassword]);
  updateTemporary();
  updateSecure();
  if (field && !field.isConnected) {
    const boxes = output.querySelectorAll(".editable");
    (output.classList.contains("editable") ? output : boxes[field.dataset.index])?.focus();
  }
}

//Copies through the app when it can, so the clipboard privacy settings work.
async function writeToClipboard(text) {
  if (tauri) {
    await tauri.core.invoke("copy_text", {
      text,
      keepPrivate: clipboardPrivacy.checked,
      clearAfter: Number(clearClipboard.value),
    });
  } else {
    await navigator.clipboard.writeText(text);
  }
}

//Row buttons also say which password they copy, for screen readers.
function setButtonText(button, text) {
  button.textContent = text;
  if (button.dataset.row) {
    button.setAttribute("aria-label", `${text.replace("!", "")} password ${button.dataset.row}`);
  }
}

async function copyText(button, text, label, spokenName) {
  clearTimeout(button.resetTimer);
  try {
    await writeToClipboard(text);
    setButtonText(button, "Copied!");
    button.classList.add("copied");
    announce(spokenName ? `Copied ${spokenName}` : "Copied");
  } catch {
    setButtonText(button, "Couldn't copy");
    announce("Couldn't copy");
  }
  button.resetTimer = setTimeout(() => {
    setButtonText(button, label);
    button.classList.remove("copied");
  }, 1500);
}

function getCopyLabel(output) {
  return output.passwords.length > 1 ? "Copy all" : "Copy";
}

function resetCopyButton(button, output) {
  clearTimeout(button.resetTimer);
  button.textContent = getCopyLabel(output);
  button.classList.remove("copied");
}

function copyAll(button, output) {
  const passwords = output.passwords.filter((password) => password !== "");
  const name = output.dataset.label.toLowerCase();
  copyText(
    button,
    passwords.join("\r\n"),
    getCopyLabel(output),
    passwords.length > 1 ? `${passwords.length} ${name}s` : name,
  );
}

//Reads something saved earlier, or returns {} if there is nothing usable.
function readSaved(key) {
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    return saved && typeof saved === "object" ? saved : {};
  } catch {
    return {};
  }
}

//Remembers the options and settings for next time. Passwords are never saved.
const options = document.querySelectorAll(
  "#generators input, #generators select, #generators details, #settings input, #settings select",
);
let exportFolder = "";
let documentsFolder = "";

//Zoom makes everything bigger or smaller. It's remembered with the other settings.
const zoomLevels = [70, 80, 90, 100, 110, 125, 150];
let zoom = 100;
let wheelTotal = 0;

function setZoom(level) {
  zoom = level;
  document.documentElement.style.zoom = String(level / 100);
  document.documentElement.style.setProperty("--zoom", String(level / 100));
  zoomValue.textContent = `${level}%`;
  zoomOut.disabled = level === zoomLevels[0];
  zoomIn.disabled = level === zoomLevels.at(-1);
  zoomReset.disabled = level === 100;
}

//Moves one step bigger (1) or smaller (-1), or back to 100% (0).
function changeZoom(step) {
  const index = zoomLevels.indexOf(zoom);
  const next =
    step === 0
      ? 100
      : zoomLevels[Math.min(Math.max(index + step, 0), zoomLevels.length - 1)];
  if (next !== zoom) {
    setZoom(next);
    saveOptions();
  }
}

function saveOptions() {
  const savedOptions = { exportFolder, zoom };
  for (const option of options) {
    if (option.type === "radio") {
      if (option.checked) savedOptions[option.name] = option.value;
    } else if (option.type === "checkbox") {
      savedOptions[option.id] = option.checked;
    } else if (option.tagName === "DETAILS") {
      savedOptions[option.id] = option.open;
    } else {
      savedOptions[option.id] = option.value;
    }
  }
  localStorage.setItem("options", JSON.stringify(savedOptions));
}

//Checks a saved slider, list or text value before using it.
function isUsableValue(option, value) {
  if (typeof value !== "string") return false;
  if (option.type !== "range") return true;
  const number = Number(value);
  return (
    String(number) === value &&
    Number.isInteger(number) &&
    number >= Number(option.min) &&
    number <= Number(option.max)
  );
}

function loadOptions() {
  const savedOptions = readSaved("options");
  for (const option of options) {
    if (option.type === "radio") {
      const group = document.querySelectorAll(`input[name="${option.name}"]`);
      const saved = savedOptions[option.name];
      if ([...group].some((radio) => radio.value === saved)) {
        option.checked = saved === option.value;
      }
    } else if (!(option.id in savedOptions)) {
      continue;
    } else if (option.type === "checkbox" || option.tagName === "DETAILS") {
      option[option.type === "checkbox" ? "checked" : "open"] =
        savedOptions[option.id] === true;
    } else if (isUsableValue(option, savedOptions[option.id])) {
      option.value = savedOptions[option.id];
    }
  }
  if (typeof savedOptions.exportFolder === "string") {
    exportFolder = savedOptions.exportFolder;
  }
  setZoom(zoomLevels.includes(savedOptions.zoom) ? savedOptions.zoom : 100);

  //Falls back to the default if a saved value no longer fits.
  for (const select of document.querySelectorAll("select")) {
    if (select.selectedIndex === -1) select.selectedIndex = 0;
  }
  for (const name of new Set([...options].map((option) => option.name))) {
    if (name && !document.querySelector(`input[name="${name}"]:checked`)) {
      document.querySelector(`input[name="${name}"]`).checked = true;
    }
  }
}

//Word lists. Only the lists the user has changed are saved, plus the sections.
let currentList = defaultSections[0].id;
let wordsChanged = false;
const mostSections = 20;

function isValidWord(word) {
  return typeof word === "string" && /^[A-Za-z]{2,15}$/.test(word);
}

//Turns "tIGER" into "Tiger".
function capitalize(word) {
  return word[0].toUpperCase() + word.slice(1).toLowerCase();
}

function cleanWords(list) {
  return [...new Set(list.filter(isValidWord).map(capitalize))];
}

//Tidies up a section's name. Returns "" if there is nothing usable in it.
function cleanSectionName(name) {
  return typeof name === "string" ? name.replace(/\s+/g, " ").trim().slice(0, 20).trim() : "";
}

function isBuiltIn(id) {
  return Object.hasOwn(defaultWords, id);
}

function getSection(id) {
  return sections.find((section) => section.id === id);
}

function findSectionNamed(name, fromSections = sections) {
  return fromSections.find((section) => section.name.toLowerCase() === name.toLowerCase());
}

function isDefault(name) {
  if (!isBuiltIn(name)) return false;
  const sorted = (list) => [...list].sort().join();
  return sorted(words[name]) === sorted(defaultWords[name]);
}

function useDefaultSections() {
  sections = defaultSections.map((section) => ({ ...section }));
  words = {};
  for (const name in defaultWords) words[name] = [...defaultWords[name]];
  currentList = sections[0].id;
}

function loadWords() {
  useDefaultSections();
  const savedWords = readSaved("words");
  for (const name in defaultWords) {
    const saved = savedWords[name];
    if (Array.isArray(saved) && saved.every(isValidWord)) words[name] = cleanWords(saved);
  }

  //The user's own sections are saved with their words. Anything damaged is left out.
  const savedSections = readSaved("sections");
  const loaded = [];
  for (const saved of Array.isArray(savedSections) ? savedSections : []) {
    const id = saved?.id;
    if (typeof id !== "string" || loaded.some((section) => section.id === id)) continue;
    const on = saved.on !== false;
    if (isBuiltIn(id)) {
      loaded.push({ ...getSection(id), on });
    } else if (/^own-[\w-]+$/.test(id) && loaded.length < mostSections) {
      const name = cleanSectionName(saved.name);
      if (name === "" || findSectionNamed(name, [...defaultSections, ...loaded])) continue;
      loaded.push({ id, name, on });
      words[id] = Array.isArray(saved.words) ? cleanWords(saved.words) : [];
    }
  }
  const missing = sections.filter(({ id }) => !loaded.some((section) => section.id === id));
  sections = [...loaded, ...missing];
  currentList = sections[0].id;

  //Passwords need words from somewhere, so the four sections come back if nothing is left.
  if (getUsableSections().length === 0) {
    for (const section of sections.filter(({ id }) => isBuiltIn(id))) {
      section.on = true;
      if (words[section.id].length === 0) words[section.id] = [...defaultWords[section.id]];
    }
  }
}

function saveWords() {
  wordsChanged = true;
  const changedWords = {};
  for (const name in defaultWords) {
    if (!isDefault(name)) changedWords[name] = words[name];
  }
  localStorage.setItem("words", JSON.stringify(changedWords));
  const savedSections = sections.map(({ id, name, on }) =>
    isBuiltIn(id) ? { id, on } : { id, name, on, words: words[id] },
  );
  localStorage.setItem("sections", JSON.stringify(savedSections));
}

//Says where each word comes from, with an example, such as "Adjectives or Colors, then Animals or Nouns".
function showWordOrder() {
  const count = Number(getChoice("wordCount"));
  const parts = [];
  getWordPlaces(count).forEach((place, i) => {
    if (i > 0) parts.push(", then ");
    place.forEach(({ name }, j) => {
      if (j > 0) parts.push(j === place.length - 1 ? " or " : ", ");
      const text = document.createElement("b");
      text.textContent = name;
      parts.push(text);
    });
  });
  const example = document.createElement("span");
  example.className = "example";
  example.textContent = pickPasswordWords(count).join("");
  wordOrder.replaceChildren(
    count === 1 ? "With 1 word: " : `With ${count} words: `,
    ...parts,
    ". Such as ",
    example,
  );
}

function createIconButton(label, title, shape, onClick) {
  const button = document.createElement("button");
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  button.type = "button";
  button.className = "smallButton iconOnly";
  button.title = title;
  button.setAttribute("aria-label", label);
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  path.setAttribute("d", shape);
  svg.append(path);
  button.append(svg);
  button.addEventListener("click", onClick);
  return button;
}

function createSectionRow(section, position) {
  const { id, name, on } = section;
  const row = document.createElement("li");
  const grip = document.createElement("span");
  const pick = document.createElement("button");
  const label = document.createElement("span");
  const count = document.createElement("span");
  const toggle = document.createElement("input");
  row.dataset.list = id;
  row.classList.toggle("current", id === currentList);
  row.classList.toggle("sectionOff", !on);

  grip.className = "grip";
  grip.title = "Drag to move";
  grip.setAttribute("aria-hidden", "true");
  grip.addEventListener("pointerdown", (event) => startSectionDrag(event, row));

  pick.type = "button";
  pick.className = "sectionPick";
  pick.title = name;
  pick.setAttribute("aria-pressed", id === currentList);
  label.className = "sectionLabel";
  label.textContent = name;
  count.className = "count";
  count.textContent = words[id].length;
  pick.classList.toggle("edited", isBuiltIn(id) && !isDefault(id));
  pick.append(label, " ", count);
  pick.addEventListener("click", () => openSection(id));

  const up = createIconButton(`Move ${name} up`, "Move up", "m6 15 6-6 6 6", () => moveSection(id, position - 1, "up"));
  const down = createIconButton(`Move ${name} down`, "Move down", "m6 9 6 6 6-6", () => moveSection(id, position + 1, "down"));
  up.dataset.action = "up";
  down.dataset.action = "down";
  up.disabled = position === 0;
  down.disabled = position === sections.length - 1;

  toggle.type = "checkbox";
  toggle.setAttribute("role", "switch");
  toggle.dataset.action = "toggle";
  toggle.checked = on;
  toggle.title = on ? "On. Passwords use these words." : "Off. Passwords skip these words.";
  toggle.setAttribute("aria-label", `Use ${name}`);
  toggle.addEventListener("change", () => setSectionOn(id, toggle.checked));

  row.append(grip, pick, up, down, toggle);
  return row;
}

//Draws the sections again. A button or switch that had the focus gets it back.
function showSections(focusId, focusAction) {
  const focused = document.activeElement;
  const id = focusId ?? focused?.closest?.("#sectionList li")?.dataset.list;
  const action = focusAction ?? focused?.dataset?.action;
  sectionList.replaceChildren(...sections.map(createSectionRow));
  const row = id && sectionList.querySelector(`[data-list="${CSS.escape(id)}"]`);
  if (row) {
    const wanted = action && row.querySelector(`[data-action="${action}"]`);
    //At the top or bottom one arrow is off, so the focus goes to the other one.
    const other = { up: "down", down: "up" }[action];
    const target = wanted?.disabled ? row.querySelector(`[data-action="${other}"]`) : wanted;
    (target ?? row.querySelector(".sectionPick")).focus();
  }
  addSection.disabled = sections.length >= mostSections;
}

function showWordList() {
  const { name } = getSection(currentList);
  const search = wordInput.value.trim().toLowerCase();
  const matches = [...words[currentList]]
    .sort()
    .filter((word) => word.toLowerCase().includes(search));

  wordList.replaceChildren(
    ...matches.map((word) => {
      const item = document.createElement("li");
      const text = document.createElement("span");
      const remove = document.createElement("button");
      text.textContent = word;
      remove.type = "button";
      remove.textContent = "×";
      remove.title = `Remove ${word}`;
      remove.setAttribute("aria-label", `Remove ${word}`);
      remove.addEventListener("click", () => removeWord(word));
      item.append(text, remove);
      return item;
    }),
  );

  const builtIn = isBuiltIn(currentList);
  wordsTitle.textContent = `Words in ${name}`;
  renameSection.hidden = builtIn;
  deleteSection.hidden = builtIn;
  restoreWords.hidden = !builtIn;
  restoreWords.disabled = isDefault(currentList);
}

//Draws the whole editor again after something changed.
function showEditor(focusId, focusAction) {
  showSections(focusId, focusAction);
  showWordList();
  showWordOrder();
}

function showSectionMessage(message) {
  sectionMessage.textContent = message;
}

function openSection(id) {
  currentList = id;
  closeConfirm(false);
  closeSectionForm();
  wordInput.value = "";
  showWordMessage(words[id].length === 0 ? "No words here yet. Type one above and press Add." : "");
  showSectionMessage("");
  showEditor();
}

function moveSection(id, position, action) {
  const section = getSection(id);
  const others = sections.filter((each) => each !== section);
  const target = Math.min(Math.max(position, 0), others.length);
  sections = others.toSpliced(target, 0, section);
  saveWords();
  showSectionMessage("");
  showEditor(id, action);
  announce(`${section.name} is number ${target + 1} of ${sections.length}`);
}

function setSectionOn(id, on) {
  const section = getSection(id);
  const changed = sections.map((each) => (each === section ? { ...each, on } : each));
  if (getUsableSections(changed).length === 0) {
    showSectionMessage("Keep at least one section with words in it turned on.");
  } else {
    sections = changed;
    saveWords();
    const isEmpty = on && words[id].length === 0;
    showSectionMessage(isEmpty ? `${section.name} is on. Add a word to it, so passwords can use it.` : "");
  }
  showEditor(id, "toggle");
}

//Moves a section by dragging its handle. The rows change places while the pointer moves.
function startSectionDrag(event, row) {
  if (event.button !== 0) return;
  event.preventDefault();
  closeConfirm(false);
  const id = row.dataset.list;
  const before = sections.map((section) => section.id).join();
  //The list holds the pointer, because a row that moves in the page would lose it.
  sectionList.setPointerCapture(event.pointerId);
  row.classList.add("dragging");

  const move = ({ clientY }) => {
    const rows = [...sectionList.children].filter((each) => each !== row);
    const next = rows.find((each) => {
      const box = each.getBoundingClientRect();
      return clientY < box.top + box.height / 2;
    });
    if (next !== row.nextElementSibling) sectionList.insertBefore(row, next ?? null);
  };
  const stop = () => {
    sectionList.removeEventListener("pointermove", move);
    sectionList.removeEventListener("lostpointercapture", stop);
    row.classList.remove("dragging");
    const position = [...sectionList.children].indexOf(row);
    if ([...sectionList.children].map((each) => each.dataset.list).join() !== before) moveSection(id, position);
  };
  sectionList.addEventListener("pointermove", move);
  sectionList.addEventListener("lostpointercapture", stop);
}

//The small form for a section's name, used for adding and renaming.
let renaming = null;

function openSectionForm(id) {
  closeConfirm(false);
  renaming = id ?? null;
  sectionNameLabel.textContent = id ? "New name" : "Name of the new section";
  saveSection.textContent = id ? "Save" : "Add";
  sectionName.value = id ? getSection(id).name : "";
  showSectionMessage("");
  addSection.hidden = true;
  sectionForm.hidden = false;
  sectionName.focus();
  sectionName.select();
}

function closeSectionForm() {
  sectionForm.hidden = true;
  addSection.hidden = false;
  renaming = null;
}

function cancelSectionForm() {
  const button = renaming ? renameSection : addSection;
  closeSectionForm();
  showSectionMessage("");
  button.focus();
}

function saveSectionForm() {
  const name = cleanSectionName(sectionName.value);
  const same = findSectionNamed(name);
  if (name === "") return showSectionMessage("Type a name for the section.");
  if (same && same.id !== renaming) return showSectionMessage(`There's already a section called ${same.name}.`);
  if (renaming) {
    const id = renaming;
    sections = sections.map((section) => (section.id === id ? { ...section, name } : section));
    closeSectionForm();
    saveWords();
    showEditor();
    renameSection.focus();
    return;
  }
  const id = `own-${crypto.randomUUID()}`;
  sections = [...sections, { id, name, on: true }];
  words[id] = [];
  saveWords();
  openSection(id);
  wordInput.focus();
}

function deleteCurrentSection() {
  const { id, name } = getSection(currentList);
  const position = sections.findIndex((section) => section.id === id);
  const left = sections.filter((section) => section.id !== id);
  if (getUsableSections(left).length === 0) {
    showWordMessage("Turn on another section with words in it first.");
    return;
  }
  sections = left;
  delete words[id];
  saveWords();
  openSection(sections[Math.min(position, sections.length - 1)].id);
  showSectionMessage(`Deleted ${name}.`);
  wordInput.focus();
}

function showWordMessage(message) {
  wordMessage.textContent = message;
}

function addNewWord() {
  const typed = wordInput.value.trim();
  if (!isValidWord(typed)) {
    showWordMessage("Use 2 to 15 letters from A to Z, with no spaces.");
    return;
  }
  const word = capitalize(typed);
  if (words[currentList].includes(word)) {
    showWordMessage(`${word} is already in the list.`);
    return;
  }
  words[currentList].push(word);
  saveWords();
  wordInput.value = "";
  showWordMessage(`Added ${word}.`);
  showEditor();
}

function removeWord(word) {
  const remaining = { ...words, [currentList]: words[currentList].filter((w) => w !== word) };
  if (getUsableSections(sections, remaining).length === 0) {
    showWordMessage("Keep at least one word, so there's something to make passwords with.");
    return;
  }
  const buttons = [...wordList.querySelectorAll("button")];
  const position = buttons.indexOf(document.activeElement);
  words = remaining;
  saveWords();
  showWordMessage(`Removed ${word}.`);
  showEditor();
  if (position >= 0) {
    const left = wordList.querySelectorAll("button");
    (left[Math.min(position, left.length - 1)] ?? wordInput).focus();
  }
}

//Asks "Are you sure?" with a short warning before something that can't be undone.
let openConfirm = null;

function askFirst(button, question, warning, onYes) {
  closeConfirm(false);
  const box = document.createElement("div");
  const text = document.createElement("p");
  const title = document.createElement("strong");
  const buttons = document.createElement("div");
  const yes = document.createElement("button");
  const no = document.createElement("button");
  box.className = "confirmBox";
  box.setAttribute("role", "alertdialog");
  box.setAttribute("aria-label", question);
  title.textContent = question;
  text.append(title, ` ${warning}`);
  buttons.className = "confirmButtons";
  yes.type = "button";
  yes.className = "dangerButton";
  yes.textContent = "Yes";
  no.type = "button";
  no.textContent = "No";
  yes.addEventListener("click", () => {
    closeConfirm(true);
    onYes();
  });
  no.addEventListener("click", () => closeConfirm(true));
  buttons.append(yes, no);
  box.append(createWarningIcon(), text, buttons);
  (button.closest(".row, .wordsHeader") ?? button).after(box);
  openConfirm = { box, button };
  no.focus();
}

function closeConfirm(returnFocus) {
  if (!openConfirm) return;
  openConfirm.box.remove();
  if (returnFocus) openConfirm.button.focus();
  openConfirm = null;
}

function createWarningIcon() {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  for (const shape of ["M12 3 2.5 20h19z", "M12 9.5v5", "M12 17.5v.01"]) {
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", shape);
    svg.append(path);
  }
  return svg;
}

function restoreCurrentList() {
  words[currentList] = [...defaultWords[currentList]];
  saveWords();
  showWordMessage(`Restored the default ${currentList}.`);
  showEditor();
  wordInput.focus();
}

function restoreAllWordLists() {
  useDefaultSections();
  saveWords();
  showResetMessage("The word lists are back to the original words.");
}

function showResetMessage(message) {
  resetMessage.textContent = message;
}

//Puts every option and setting back to how it was when the app was installed.
function resetAllSettings() {
  for (const option of options) {
    if (option.type === "radio" || option.type === "checkbox") {
      option.checked = option.defaultChecked;
    } else if (option.tagName === "DETAILS") {
      option.open = false;
    } else if (option.tagName === "SELECT") {
      const index = [...option.options].findIndex((choice) => choice.defaultSelected);
      option.selectedIndex = Math.max(index, 0);
    } else {
      option.value = option.defaultValue;
    }
  }
  exportFolder = "";
  setZoom(100);
  saveOptions();
  showExportFolder();
  forgetPasswords(temporaryPassword);
  forgetPasswords(securePassword);
  updateTemporary();
  updateSecure();
  showResetMessage("All settings are back to how they started.");
}

//Sharing word lists with a file.
function showShareMessage(message) {
  shareMessage.textContent = message;
}

function getExportFolder() {
  return exportFolder || documentsFolder;
}

function showExportFolder() {
  exportFolderText.textContent = getExportFolder() || "Documents";
  exportFolderText.title = getExportFolder();
  resetFolder.disabled = !tauri || exportFolder === "";
}

function getWordsFile() {
  const file = {
    app: "RhinoPass",
    type: "word lists",
    version: 2,
    //RhinoPass 1.0 only reads the four lists in here.
    words: Object.fromEntries(Object.keys(defaultWords).map((name) => [name, words[name]])),
    sections: sections.map(({ id, name, on }) => (isBuiltIn(id) ? { id, on } : { name, on, words: words[id] })),
  };
  return JSON.stringify(file, null, 2);
}

//Adds or replaces word lists from a file's text. Returns a message saying what happened.
function importWordsFile(text, mode) {
  let file;
  try {
    file = JSON.parse(text.replace(/^\uFEFF/, ""));
  } catch {
    return "That file isn't a RhinoPass word list.";
  }
  const fileWords = file?.words;
  if (!fileWords || typeof fileWords !== "object") {
    return "That file isn't a RhinoPass word list.";
  }

  const replace = mode === "replace";
  const newWords = { ...words };
  let newSections = sections.map((section) => ({ ...section }));
  let skipped = 0;
  let found = false;
  const readList = (list, current) => {
    found = true;
    const valid = list.filter(isValidWord);
    skipped += list.length - valid.length;
    return cleanWords(replace ? valid : [...current, ...valid]);
  };
  for (const name in defaultWords) {
    if (Array.isArray(fileWords[name])) newWords[name] = readList(fileWords[name], words[name]);
  }

  //Files from version 1.1 on also have the sections: their order, which are on, and the user's own.
  //Adding keeps the order here and puts new sections last. Replacing copies the file's.
  if (Array.isArray(file.sections)) {
    const fromFile = [];
    for (const item of file.sections) {
      const on = item?.on !== false;
      if (typeof item?.id === "string" && isBuiltIn(item.id)) {
        if (!fromFile.some(({ id }) => id === item.id)) fromFile.push({ ...getSection(item.id), on });
        continue;
      }
      const name = cleanSectionName(item?.name);
      if (name === "" || !Array.isArray(item.words)) continue;
      if (findSectionNamed(name, [...defaultSections, ...fromFile])) continue;
      const known = findSectionNamed(name);
      const id = known?.id ?? `own-${crypto.randomUUID()}`;
      if (!known && !replace && newSections.length >= mostSections) continue;
      if (replace && fromFile.length >= mostSections) continue;
      newWords[id] = readList(item.words, words[id] ?? []);
      fromFile.push({ id, name, on });
      if (!known) newSections.push({ id, name, on });
    }
    if (replace) {
      const missing = newSections.filter(
        ({ id }) => isBuiltIn(id) && !fromFile.some((section) => section.id === id),
      );
      newSections = [...fromFile, ...missing];
    }
  }
  if (!found) return "That file doesn't have any word lists in it.";
  if (getUsableSections(newSections, newWords).length === 0) {
    return "Nothing was imported, because there would be no words left to make passwords with.";
  }

  const countWords = () => sections.reduce((total, { id }) => total + words[id].length, 0);
  const before = countWords();
  const sectionsBefore = sections.length;
  sections = newSections;
  words = Object.fromEntries(sections.map(({ id }) => [id, newWords[id]]));
  if (!getSection(currentList)) currentList = sections[0].id;
  saveWords();
  const after = countWords();
  const addedSections = sections.length - sectionsBefore;
  const skippedNote = skipped > 0 ? ` Skipped ${skipped} that weren't 2 to 15 letters.` : "";
  if (replace) return `Replaced your word lists. They now have ${after} words.${skippedNote}`;
  const sectionNote =
    addedSections > 0 ? ` and ${addedSections} new ${addedSections === 1 ? "section" : "sections"}` : "";
  if (after === before && addedSections === 0) {
    return `Your lists already had every word in that file.${skippedNote}`;
  }
  const added = after - before;
  return `Added ${added} new ${added === 1 ? "word" : "words"}${sectionNote}.${skippedNote}`;
}

async function exportWordLists() {
  showShareMessage("");
  try {
    const savedTo = await tauri.core.invoke("export_words", {
      contents: getWordsFile(),
      folder: getExportFolder(),
      ask: askExportLocation.checked,
    });
    if (savedTo) showShareMessage(`Saved to ${savedTo}`);
  } catch (error) {
    showShareMessage(String(error));
  }
}

async function importWordLists() {
  showShareMessage("");
  try {
    const text = await tauri.core.invoke("import_words", { folder: getExportFolder() });
    if (text !== null) showShareMessage(importWordsFile(text, getChoice("importMode")));
  } catch (error) {
    showShareMessage(String(error));
  }
}

async function changeExportFolder() {
  showShareMessage("");
  try {
    const folder = await tauri.core.invoke("pick_folder", { current: getExportFolder() });
    if (folder) {
      exportFolder = folder;
      showExportFolder();
      saveOptions();
    }
  } catch (error) {
    showShareMessage(String(error));
  }
}

//Switching between the generators, Edit Word List and Settings.
const screens = [generators, wordEditor, settingsScreen, largeView];

function showScreen(screen) {
  closeConfirm(false);
  for (const each of screens) each.hidden = each !== screen;
  const settingsOpen = screen === settingsScreen;
  openSettings.setAttribute("aria-expanded", settingsOpen);
  settingsButtonText.textContent = settingsOpen ? "Close settings" : "Settings";
}

function openWordEditor() {
  showScreen(wordEditor);
  closeSectionForm();
  showWordMessage("");
  showSectionMessage("");
  showEditor();
  wordInput.focus();
}

function openSettingsScreen() {
  showScreen(settingsScreen);
  showShareMessage(tauri ? "" : "Export and import work in the installed app.");
  showResetMessage("");
  closeSettings.focus();
}

//The Settings button opens Settings, and closes it again.
function toggleSettings() {
  if (settingsScreen.hidden) openSettingsScreen();
  else goBack();
}

function goBack() {
  let cameFrom = openSettings;
  if (!wordEditor.hidden) cameFrom = editWords;
  if (!largeView.hidden) cameFrom = largeSource?.button;
  showScreen(generators);
  if (wordsChanged) {
    forgetPasswords(temporaryPassword);
    updateTemporary();
  }
  wordsChanged = false;
  (cameFrom?.isConnected ? cameFrom : openSettings).focus();
}

//Changing an option makes a new password. Typing in a password box, or turning
//phonetic spelling on or off, keeps the one on screen.
for (const [card, update] of [
  [temporaryCard, updateTemporary],
  [secureCard, updateSecure],
]) {
  card.addEventListener("input", (event) => {
    if (getPasswordField(event.target)) return;
    if (event.target.classList.contains("phoneticOption")) {
      updatePhonetic();
    } else {
      forgetPasswords(card === secureCard ? securePassword : temporaryPassword);
      update();
    }
  });
}
for (const area of [generators, settingsScreen]) {
  for (const type of ["input", "change"]) {
    area.addEventListener(type, (event) => {
      if (!getPasswordField(event.target)) saveOptions();
    });
  }
}

document.addEventListener("beforeinput", (event) => {
  const field = getPasswordField(event.target);
  if (!field) return;
  const type = event.inputType;
  if (type === "historyUndo" || type === "historyRedo") {
    //The browser can send an undo to the last box that was edited even when the cursor is
    //somewhere else, so only the box with the cursor in it takes one.
    event.preventDefault();
    if (document.activeElement === field) undoEdit(field, type === "historyUndo");
  } else if (["insertParagraph", "insertLineBreak", "insertFromDrop", "deleteByDrag"].includes(type)) {
    event.preventDefault();
  } else if (!event.isComposing && event.data && event.data.length > getRoom(field)) {
    event.preventDefault();
  } else if (!event.isComposing) {
    field.pending = { caret: getCaret(field) };
  }
});
document.addEventListener("compositionstart", (event) => {
  const field = getPasswordField(event.target);
  if (field) field.pending = { caret: getCaret(field) };
});
document.addEventListener("input", (event) => {
  const field = getPasswordField(event.target);
  if (field && !event.isComposing) applyEdit(field);
});
document.addEventListener("compositionend", (event) => {
  const field = getPasswordField(event.target);
  if (field) applyEdit(field);
});
document.addEventListener("paste", (event) => {
  const field = getPasswordField(event.target);
  if (!field) return;
  event.preventDefault();
  const pasted = event.clipboardData.getData("text/plain").replace(/[\r\n\t]+/g, "");
  const text = [...pasted].slice(0, Math.max(getRoom(field), 0)).join("");
  if (text === "") return;
  field.pending = { caret: getCaret(field) };
  document.execCommand("insertText", false, text);
});
//Copying part of a password goes through the app too, so the clipboard privacy settings still apply.
for (const type of ["copy", "cut"]) {
  document.addEventListener(type, (event) => {
    const selection = getSelection();
    if (selection.isCollapsed || !isInPasswordBox(selection.anchorNode)) return;
    event.preventDefault();
    writeToClipboard(selection.toString().replaceAll("\u00a0", " ")).catch(() => {});
    const field = getPasswordField(selection.anchorNode);
    if (type === "cut" && field) {
      field.pending = { caret: getCaret(field) };
      document.execCommand("delete");
    }
  });
}
document.addEventListener("dragstart", (event) => {
  if (isInPasswordBox(event.target)) event.preventDefault();
});
for (const details of generators.querySelectorAll("details")) {
  details.addEventListener("toggle", saveOptions);
}

newTemporary.addEventListener("click", () => {
  rememberPasswords([temporaryPassword]);
  updateTemporary();
  announcePasswords([temporaryPassword]);
});
newSecure.addEventListener("click", () => {
  rememberPasswords([securePassword]);
  updateSecure();
  announcePasswords([securePassword]);
});
for (const output of [temporaryPassword, securePassword]) {
  const card = getCard(output);
  card.querySelector(".editTool").addEventListener("click", () => startEditing(output));
  const previous = card.querySelector(".previousTool");
  previous.addEventListener("click", () => {
    bringBack(output);
    announcePasswords([output]);
    //The button turns off when there's nothing left to bring back, so the focus moves on.
    if (previous.disabled) card.querySelector(".editTool").focus();
  });
  const large = card.querySelector(".largeTool");
  large.addEventListener("click", () => openLargeView(output, 0, large));
}
largeCopy.addEventListener("click", () => {
  const { output, index } = largeSource;
  copyText(largeCopy, output.passwords[index], "Copy");
});
closeLarge.addEventListener("click", goBack);
copyTemporary.addEventListener("click", () => copyAll(copyTemporary, temporaryPassword));
copySecure.addEventListener("click", () => copyAll(copySecure, securePassword));
resetSymbols.addEventListener("click", () => {
  symbolsList.value = defaultSymbols;
  forgetPasswords(securePassword);
  updateSecure();
  saveOptions();
});

editWords.addEventListener("click", openWordEditor);
closeEditor.addEventListener("click", goBack);
addWord.addEventListener("click", addNewWord);
restoreWords.addEventListener("click", () =>
  askFirst(
    restoreWords,
    `Restore the default ${currentList}?`,
    "Words you added to or removed from this list will be lost.",
    restoreCurrentList,
  ),
);
wordInput.addEventListener("input", () => {
  showWordMessage("");
  showWordList();
});
wordInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") addNewWord();
});
addSection.addEventListener("click", () => openSectionForm());
cancelSection.addEventListener("click", cancelSectionForm);
sectionForm.addEventListener("submit", (event) => {
  event.preventDefault();
  saveSectionForm();
});
renameSection.addEventListener("click", () => openSectionForm(currentList));
deleteSection.addEventListener("click", () =>
  askFirst(
    deleteSection,
    `Delete ${getSection(currentList).name}?`,
    "The section and its words will be lost. To stop using it for a while, turn it off instead.",
    deleteCurrentSection,
  ),
);

openSettings.addEventListener("click", toggleSettings);
closeSettings.addEventListener("click", goBack);
exportWords.addEventListener("click", exportWordLists);
importWords.addEventListener("click", importWordLists);
changeFolder.addEventListener("click", changeExportFolder);
resetFolder.addEventListener("click", () => {
  exportFolder = "";
  showExportFolder();
  saveOptions();
});
zoomOut.addEventListener("click", () => changeZoom(-1));
zoomIn.addEventListener("click", () => changeZoom(1));
zoomReset.addEventListener("click", () => changeZoom(0));
resetSettings.addEventListener("click", () =>
  askFirst(
    resetSettings,
    "Reset all settings?",
    "Every option goes back to how it was when RhinoPass was installed. Your word lists stay as they are.",
    resetAllSettings,
  ),
);
restoreAllWords.addEventListener("click", () =>
  askFirst(
    restoreAllWords,
    "Restore the default word lists?",
    "The four original sections go back to how they were. Words and sections you added will be lost.",
    restoreAllWordLists,
  ),
);

//Which key was pressed, such as "KeyZ". Letters and the comma go by what's printed on the key,
//because they aren't in the same place on every keyboard. Other alphabets go by the place.
function getKey(event) {
  if (event.key === ",") return "Comma";
  return /^[a-z]$/i.test(event.key) ? `Key${event.key.toUpperCase()}` : event.code;
}

//The browser's own shortcuts, such as Print and Find. They don't belong in the app, and
//Refresh would replace the passwords on screen for good.
const browserKeys = ["F3", "F5", "F7"];
const browserCtrlKeys = ["KeyF", "KeyG", "KeyJ", "KeyO", "KeyP", "KeyR", "KeyS", "KeyU"];

//Keyboard shortcuts.
document.addEventListener("keydown", (event) => {
  const key = getKey(event);
  if (browserKeys.includes(event.key) || (event.ctrlKey && !event.altKey && browserCtrlKeys.includes(key))) {
    event.preventDefault();
    return;
  }
  const field = getPasswordField(event.target);
  if (field && !event.isComposing) {
    if (event.key === "Enter" || event.key === "Escape") {
      event.preventDefault();
      field.blur();
      return;
    }
    if (event.ctrlKey && !event.altKey && (key === "KeyZ" || key === "KeyY")) {
      event.preventDefault();
      undoInField(field, key === "KeyZ" && !event.shiftKey);
      return;
    }
  }
  if (event.key === "Escape" && openConfirm) {
    closeConfirm(true);
    return;
  }
  if (event.key === "Escape" && !wordEditor.hidden && !sectionForm.hidden) {
    cancelSectionForm();
    return;
  }
  if (event.key === "Escape" && generators.hidden) {
    goBack();
    return;
  }
  if (!event.ctrlKey || event.altKey || event.metaKey) return;

  //Ctrl+Z outside a password box brings back what New replaced. In a text box it undoes typing as usual.
  if (key === "KeyZ" && !event.shiftKey) {
    const typingField = 'textarea, input:not([type="checkbox"], [type="radio"], [type="range"])';
    if (!generators.hidden && !event.target.matches?.(typingField)) {
      event.preventDefault();
      undoNew();
    }
    return;
  }

  const zoomKeys = { Equal: 1, NumpadAdd: 1, Minus: -1, NumpadSubtract: -1, Digit0: 0, Numpad0: 0 };
  const zoomStep = { "+": 1, "=": 1, "-": -1, 0: 0 }[event.key] ?? zoomKeys[event.code];
  if (zoomStep !== undefined) {
    event.preventDefault();
    changeZoom(zoomStep);
    return;
  }
  if (event.shiftKey) return;

  const onGenerators = !generators.hidden;
  const shortcuts = {
    Digit1: () => onGenerators && !copyTemporary.disabled && copyTemporary.click(),
    Digit2: () => onGenerators && !copySecure.disabled && copySecure.click(),
    KeyN: () => {
      if (!onGenerators) return;
      newPasswords();
      announcePasswords([temporaryPassword, securePassword]);
    },
    KeyE: openWordEditor,
    Comma: toggleSettings,
  };
  if (key in shortcuts) {
    event.preventDefault();
    shortcuts[key]();
  }
});

//Ctrl and the mouse wheel zoom too. A touchpad pinch sends many small steps, so they add up first.
document.addEventListener(
  "wheel",
  (event) => {
    if (!event.ctrlKey) return;
    event.preventDefault();
    if (Math.sign(event.deltaY) !== Math.sign(wheelTotal)) wheelTotal = 0;
    wheelTotal += event.deltaY;
    if (Math.abs(wheelTotal) >= 50) {
      changeZoom(wheelTotal < 0 ? 1 : -1);
      wheelTotal = 0;
    }
  },
  { passive: false },
);

//Hides the browser's right-click menu (Refresh, Print and so on).
document.addEventListener("contextmenu", (event) => event.preventDefault());

loadWords();
loadOptions();
newPasswords();
showExportFolder();
for (const button of [exportWords, importWords, changeFolder]) {
  button.disabled = !tauri;
}
openProjectPage.addEventListener("click", () => {
  if (tauri) {
    tauri.core.invoke("open_project_page").catch(() => {});
  } else {
    window.open("https://github.com/Yakkobi/RhinoPass", "_blank", "noopener");
  }
});
if (tauri) {
  tauri.core.invoke("app_version").then((version) => {
    appVersion.textContent = version;
  });
  tauri.core.invoke("documents_folder").then((folder) => {
    documentsFolder = folder;
    showExportFolder();
  });
}
