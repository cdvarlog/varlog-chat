import { conversation } from "./conversation.js";
import { addMessage, messageInfo } from "./messages.js";
import { addVoiceMessage, setupVoiceButton } from "./voice.js";

const list = document.querySelector("#messages");
const composer = document.querySelector("#composer");
const input = document.querySelector("#text");

let messages = conversation;

function now() {
  return new Date().toLocaleTimeString("tr-TR", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function createBubble(message) {
  const bubble = document.createElement("article");
  bubble.className = message.from === "me" ? "bubble mine" : "bubble";

  const text = document.createElement("p");
  text.textContent = message.text;

  const info = document.createElement("small");
  info.textContent = messageInfo(message);

  bubble.append(text, info);
  return bubble;
}

function render() {
  list.replaceChildren(...messages.map(createBubble));
  list.scrollTop = list.scrollHeight;
}

composer.addEventListener("submit", (event) => {
  event.preventDefault();
  messages = addMessage(messages, input.value, now());
  input.value = "";
  render();
});

setupVoiceButton(document.querySelector("#voice"), (seconds) => {
  messages = addVoiceMessage(messages, seconds, now());
  render();
});

render();
