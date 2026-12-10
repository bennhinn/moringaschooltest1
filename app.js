const lessons = [
  {
    title: "Make a button interactive",
    shortTitle: "Button clicks",
    topic: "Page pieces + clicks",
    description: "A web page is made of pieces like headings and buttons. JavaScript can find those pieces and respond when someone clicks.",
    concept: "DOM is a short name for the browser's live version of a web page. JavaScript can find a piece of the page and change it.",
    challenge: "Click the button in the preview and watch the number change. Then change “Click me” in the HTML tab and press Run code.",
    nextStep: "Ready for more? Find the click listener in script.js and change what happens after a click.",
    hint: "An ID is a unique name for a page piece. In JavaScript, querySelector finds it, and addEventListener waits for a click.",
    html: `<main class="demo">
  <span class="eyebrow">A tiny experiment</span>
  <h1>Ready, set, click.</h1>
  <button id="click-button">Click me</button>
  <p id="click-count">You've clicked 0 times.</p>
</main>`,
    css: `* { box-sizing: border-box; }
body {
  margin: 0;
  min-height: 100vh;
  display: grid;
  place-items: center;
  background: #f7f8f5;
  color: #26332a;
  font-family: "Segoe UI", sans-serif;
}
.demo { text-align: center; }
.eyebrow { color: #68816d; font-size: 11px; letter-spacing: 1px; text-transform: uppercase; }
h1 { margin: 12px 0 20px; font-size: 25px; }
button {
  padding: 11px 18px;
  border: 0;
  border-radius: 7px;
  background: #36734e;
  color: white;
  cursor: pointer;
  font-size: 14px;
}
button:hover { background: #285d3d; }
p { color: #707b71; font-size: 12px; }`,
    js: `const button = document.querySelector("#click-button");
const countLabel = document.querySelector("#click-count");
let clicks = 0;

button.addEventListener("click", () => {
  clicks += 1;
  countLabel.textContent = \`You've clicked \${clicks} times.\`;
});`
  },
  {
    title: "Change a message",
    shortTitle: "Change text",
    topic: "Changing words",
    description: "A page can change after it loads. Here, clicking a button changes the words in a heading.",
    concept: "textContent means the words inside a page piece. Changing it updates the words you see.",
    challenge: "Click Say hello in the preview. Then change the new message in script.js and press Run code to try your own.",
    nextStep: "Ready for more? Add a second message to the page and change it with the same button.",
    hint: "Look for the line with textContent in script.js. It sets the heading's words.",
    html: `<main class="demo">
  <span class="eyebrow">A tiny experiment</span>
  <h1 id="greeting">Hello, curious human.</h1>
  <p>Click the button to say hello back.</p>
  <button id="greet-button">Say hello</button>
</main>`,
    css: `* { box-sizing: border-box; }
body {
  margin: 0;
  min-height: 100vh;
  display: grid;
  place-items: center;
  background: #f7f8f5;
  color: #26332a;
  font-family: "Segoe UI", sans-serif;
}
.demo { text-align: center; }
.eyebrow { color: #68816d; font-size: 11px; letter-spacing: 1px; text-transform: uppercase; }
h1 { margin: 12px 0 8px; font-size: 25px; }
p { margin: 0 0 20px; color: #707b71; font-size: 12px; }
button {
  padding: 11px 18px;
  border: 0;
  border-radius: 7px;
  background: #36734e;
  color: white;
  cursor: pointer;
  font-size: 14px;
}`,
    js: `const greeting = document.querySelector("#greeting");
const button = document.querySelector("#greet-button");

button.addEventListener("click", () => {
  greeting.textContent = "Nice to meet you!";
});`
  },
  {
    title: "Build a list",
    shortTitle: "Create elements",
    topic: "Making new page pieces",
    description: "JavaScript can make new page pieces and add them to a list. Try the little idea list in the preview.",
    concept: "createElement makes a new piece of a page. append places it inside another piece, like adding a note to a list.",
    challenge: "Type an idea in the preview and click Add. Your new list item is made by JavaScript.",
    nextStep: "Ready for more? Try submitting an empty idea, or add another starting item in the HTML tab.",
    hint: "In script.js, createElement makes a list item and append puts it in the list.",
    html: `<main class="demo">
  <span class="eyebrow">A tiny experiment</span>
  <h1>Little things to try</h1>
  <form id="idea-form">
    <label class="sr-only" for="idea-input">Add an idea</label>
    <input id="idea-input" placeholder="Add an idea..." autocomplete="off">
    <button type="submit">Add</button>
  </form>
  <ul id="idea-list"><li>Learn something new</li></ul>
</main>`,
    css: `* { box-sizing: border-box; }
body {
  margin: 0;
  min-height: 100vh;
  display: grid;
  place-items: center;
  background: #f7f8f5;
  color: #26332a;
  font-family: "Segoe UI", sans-serif;
}
.demo { width: min(320px, 90vw); }
.eyebrow { color: #68816d; font-size: 11px; letter-spacing: 1px; text-transform: uppercase; }
h1 { margin: 10px 0 16px; font-size: 22px; }
form { display: flex; gap: 7px; }
input { min-width: 0; flex: 1; padding: 10px; border: 1px solid #dfe5dd; border-radius: 6px; font: inherit; }
button { padding: 0 13px; border: 0; border-radius: 6px; background: #36734e; color: white; cursor: pointer; }
ul { padding-left: 20px; color: #647064; font-size: 13px; line-height: 1.9; }
.sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0, 0, 0, 0); }`,
    js: `const form = document.querySelector("#idea-form");
const input = document.querySelector("#idea-input");
const list = document.querySelector("#idea-list");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const item = document.createElement("li");
  item.textContent = input.value;
  list.append(item);
  input.value = "";
});`
  },
  {
    title: "Listen to typing",
    shortTitle: "Keyboard events",
    topic: "Responding to typing",
    concept: "An input event happens whenever the text changes. The input's value is the text currently in the box.",
    challenge: "Type a few words in the preview box. Watch the character count update as you type—no Run code button needed.",
    nextStep: "Ready for more? Try making the counter say “Start typing!” when the box is empty.",
    hint: "The input event runs when the text changes. In script.js, .value reads the words in the box.",
    description: "Some changes happen while you type. Watch the character count update as soon as the text changes.",
    html: `<main class="demo">
  <span class="eyebrow">A tiny experiment</span>
  <h1>Words in progress.</h1>
  <label for="thought">What's on your mind?</label>
  <textarea id="thought" placeholder="Start typing..."></textarea>
  <p id="word-count">0 characters</p>
</main>`,
    css: `* { box-sizing: border-box; }
body {
  margin: 0;
  min-height: 100vh;
  display: grid;
  place-items: center;
  background: #f7f8f5;
  color: #26332a;
  font-family: "Segoe UI", sans-serif;
}
.demo { width: min(320px, 90vw); }
.eyebrow { color: #68816d; font-size: 11px; letter-spacing: 1px; text-transform: uppercase; }
h1 { margin: 10px 0 17px; font-size: 23px; }
label { display: block; margin-bottom: 7px; color: #647064; font-size: 12px; }
textarea { width: 100%; min-height: 90px; padding: 10px; resize: vertical; border: 1px solid #dfe5dd; border-radius: 6px; font: inherit; }
p { color: #68816d; font-size: 11px; }`,
    js: `const thought = document.querySelector("#thought");
const wordCount = document.querySelector("#word-count");

thought.addEventListener("input", () => {
  const count = thought.value.length;
  wordCount.textContent = \`\${count} characters\`;
});`
  }
];

const lessonList = document.querySelector("#lesson-list");
const title = document.querySelector("#lesson-title");
const number = document.querySelector("#lesson-number");
const topic = document.querySelector("#lesson-topic");
const description = document.querySelector("#lesson-description");
const concept = document.querySelector("#lesson-concept");
const challenge = document.querySelector("#lesson-challenge");
const nextStep = document.querySelector("#lesson-next-step");
const hint = document.querySelector("#lesson-hint");
const runButton = document.querySelector("#run-button");
const resetButton = document.querySelector("#reset-button");
const preview = document.querySelector("#preview-frame");
const runStatus = document.querySelector("#run-status");
const activeLanguage = document.querySelector("#active-language");
const editors = {
  html: document.querySelector("#editor-html"),
  css: document.querySelector("#editor-css"),
  js: document.querySelector("#editor-js")
};
let currentLesson = 0;
let previewError = false;

function renderLessonList() {
  lessonList.replaceChildren(...lessons.map((lesson, index) => {
    const button = document.createElement("button");
    button.className = `lesson-button${index === currentLesson ? " is-active" : ""}`;
    button.type = "button";
    button.setAttribute("aria-current", index === currentLesson ? "step" : "false");
    button.innerHTML = `<span class="lesson-index">${String(index + 1).padStart(2, "0")}</span>
      <span class="lesson-label"><strong></strong><small>Lesson ${String(index + 1).padStart(2, "0")}</small></span>
      <span class="lesson-arrow" aria-hidden="true">›</span>`;
    button.querySelector("strong").textContent = lesson.shortTitle;
    button.addEventListener("click", () => {
      currentLesson = index;
      renderLesson();
    });
    return button;
  }));
}

function renderLesson() {
  const lesson = lessons[currentLesson];
  title.textContent = lesson.title;
  number.textContent = `LESSON ${String(currentLesson + 1).padStart(2, "0")}`;
  topic.textContent = lesson.topic;
  description.textContent = lesson.description;
  concept.textContent = lesson.concept;
  challenge.textContent = lesson.challenge;
  nextStep.textContent = lesson.nextStep;
  hint.textContent = lesson.hint;
  editors.html.value = lesson.html;
  editors.css.value = lesson.css;
  editors.js.value = lesson.js;
  renderLessonList();
  runCode();
}

function escapeScript(source) {
  return source.replace(/<\/script/gi, "<\\/script");
}

function escapeStyle(source) {
  return source.replace(/<\/style/gi, "<\\/style");
}

function runCode() {
  previewError = false;
  const script = escapeScript(editors.js.value);
  const css = escapeStyle(editors.css.value);
  const errorHandlers = `  window.addEventListener("error", (event) => {
    parent.postMessage({ type: "playground-error", message: event.message }, "*");
  });
  window.addEventListener("unhandledrejection", (event) => {
    parent.postMessage({ type: "playground-error", message: String(event.reason) }, "*");
  });
  try {
    ${script}
  } catch (error) {
    parent.postMessage({ type: "playground-error", message: error.message }, "*");
  }`;
  const documentSource = [
    "<!doctype html>",
    '<html lang="en">',
    "<head>",
    '  <meta charset="utf-8">',
    '  <meta name="viewport" content="width=device-width, initial-scale=1">',
    '  <meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'unsafe-inline\'; style-src \'unsafe-inline\'; form-action \'none\'">',
    `  <style>${css}</style>`,
    "</head>",
    "<body>",
    editors.html.value,
    "<script>",
    errorHandlers,
    "</script>",
    "</body>",
    "</html>"
  ].join("\n");
  runStatus.textContent = "Running your code...";
  runStatus.classList.remove("is-error");
  preview.srcdoc = documentSource;
  preview.onload = () => {
    if (!previewError) runStatus.textContent = "Looking good. Try changing something!";
  };
}

function setActiveTab(tabName, focus = false) {
  document.querySelectorAll(".editor-tab").forEach((tab) => {
    const isActive = tab.dataset.tab === tabName;
    tab.classList.toggle("is-active", isActive);
    tab.setAttribute("aria-selected", String(isActive));
    tab.tabIndex = isActive ? 0 : -1;
  });
  Object.entries(editors).forEach(([name, editor]) => {
    const isActive = name === tabName;
    editor.hidden = !isActive;
    editor.classList.toggle("is-visible", isActive);
    if (isActive && focus) editor.focus();
  });
  activeLanguage.textContent = tabName.toUpperCase();
}

document.querySelectorAll(".editor-tab").forEach((tab) => {
  tab.addEventListener("click", () => setActiveTab(tab.dataset.tab));
  tab.addEventListener("keydown", (event) => {
    const tabs = [...document.querySelectorAll(".editor-tab")];
    const currentIndex = tabs.indexOf(tab);
    let nextIndex;
    if (event.key === "ArrowRight") nextIndex = (currentIndex + 1) % tabs.length;
    if (event.key === "ArrowLeft") nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    if (nextIndex !== undefined) {
      event.preventDefault();
      const nextTab = tabs[nextIndex];
      setActiveTab(nextTab.dataset.tab, true);
      nextTab.focus();
    }
  });
});

Object.values(editors).forEach((editor) => {
  editor.addEventListener("keydown", (event) => {
    if (event.key === "Tab") {
      event.preventDefault();
      const start = editor.selectionStart;
      const end = editor.selectionEnd;
      editor.setRangeText("  ", start, end, "end");
    }
  });
});

runButton.addEventListener("click", runCode);
resetButton.addEventListener("click", () => renderLesson());

window.addEventListener("message", (event) => {
  if (event.source !== preview.contentWindow || event.data?.type !== "playground-error") return;
  previewError = true;
  runStatus.textContent = `Code error: ${event.data.message}`;
  runStatus.classList.add("is-error");
});

renderLesson();
