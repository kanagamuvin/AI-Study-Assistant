const form = document.getElementById("chatForm");
const input = document.getElementById("messageInput");
const messages = document.getElementById("messages");
const welcome = document.getElementById("welcome");
const sendBtn = document.getElementById("sendBtn");
const modeText = document.getElementById("modeText");
let history = [];
let busy = false;

function addMessage(text, who) {
  welcome.style.display = "none";
  const row = document.createElement("div");
  row.className = `message ${who}`;
  const avatar = document.createElement("div");
  avatar.className = "avatar";
  avatar.textContent = who === "user" ? "You" : "✦";
  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.textContent = text;
  row.append(avatar, bubble);
  messages.appendChild(row);
  messages.scrollTop = messages.scrollHeight;
  row.scrollIntoView({behavior:"smooth", block:"end"});
  return row;
}

async function sendMessage(text) {
  if (!text.trim() || busy) return;
  busy = true;
  sendBtn.disabled = true;
  addMessage(text, "user");
  const typing = addMessage("StudyBuddy is thinking…", "bot");
  typing.querySelector(".bubble").classList.add("typing");
  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify({message:text, history})
    });
    const data = await response.json();
    typing.querySelector(".bubble").textContent = data.reply || "Sorry, no answer was returned.";
    typing.querySelector(".bubble").classList.remove("typing");
    if (data.mode === "ai") modeText.textContent = "AI mode";
    else if (data.mode === "demo") modeText.textContent = "Demo mode";
    history.push({role:"user", text}, {role:"model", text:data.reply || ""});
    history = history.slice(-20);
  } catch (error) {
    typing.querySelector(".bubble").textContent = "Unable to connect. Make sure the Flask server is running and try again.";
    typing.querySelector(".bubble").classList.remove("typing");
  } finally {
    busy = false;
    sendBtn.disabled = false;
    input.focus();
  }
}

form.addEventListener("submit", event => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  input.value = "";
  input.style.height = "auto";
  sendMessage(text);
});

input.addEventListener("input", () => {
  input.style.height = "auto";
  input.style.height = Math.min(input.scrollHeight, 130) + "px";
});
input.addEventListener("keydown", event => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    form.requestSubmit();
  }
});

document.querySelectorAll("[data-prompt]").forEach(button => {
  button.addEventListener("click", () => sendMessage(button.dataset.prompt));
});

document.getElementById("newChatBtn").addEventListener("click", () => {
  history = [];
  messages.innerHTML = "";
  welcome.style.display = "";
  modeText.textContent = "Demo mode";
  input.value = "";
  input.focus();
});
