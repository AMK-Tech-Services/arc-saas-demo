const modal = document.getElementById("signup-modal");
const openButtons = document.queryAll ? document.querySelectorAll("[data-open-modal]") : document.querySelectorAll("[data-open-modal]");

openButtons.forEach((button) => {
  button.addEventListener("click", () => {
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.getElementById("work-email").focus();
  });
});

document.querySelector(".modal-close").addEventListener("click", closeModal);
modal.addEventListener("click", (event) => {
  if (event.target === modal) closeModal();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeModal();
});
function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

// Keep the demo functional without a backend.
document.getElementById("signup-form").onsubmit = (event) => {
  event.preventDefault();
  const button = event.currentTarget.querySelector("button");
  button.textContent = "Workspace created ✓";
  button.disabled = true;
  setTimeout(closeModal, 900);
};

document.querySelector(".menu-button").addEventListener("click", (event) => {
  const nav = document.querySelector(".nav");
  nav.classList.toggle("open");
  event.currentTarget.setAttribute("aria-expanded", nav.classList.contains("open"));
});

document.querySelectorAll(".side-item[data-view]").forEach((item) => {
  item.addEventListener("click", () => {
    document.querySelectorAll(".side-item").forEach((button) => button.classList.remove("active"));
    item.classList.add("active");
    const titles = {
      overview: "Good morning, Alex",
      analytics: "Performance overview",
      team: "Your team",
      tasks: "Project tasks"
    };
    document.getElementById("app-title").textContent = titles[item.dataset.view];
  });
});

document.getElementById("range-select").addEventListener("change", (event) => {
  const amount = { week: "$48,290", month: "$184,620", year: "$1.2M" }[event.target.value];
  document.querySelector(".chart-card .card-header strong").textContent = amount;
});

const voiceButton = document.getElementById("voice-button");
const voiceStatus = document.getElementById("voice-status");
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition;

function showVoiceStatus(message) {
  voiceStatus.textContent = message;
  voiceStatus.classList.add("visible");
}

if (SpeechRecognition) {
  recognition = new SpeechRecognition();
  recognition.lang = "en-US";
  recognition.interimResults = false;
  recognition.continuous = false;

  recognition.onstart = () => {
    voiceButton.classList.add("is-listening");
    voiceButton.setAttribute("aria-label", "Stop voice input");
    voiceButton.title = "Stop voice input";
    showVoiceStatus("Listening… Say overview, analytics, team, or tasks.");
  };
  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript.trim();
    const view = transcript.toLowerCase().match(/\b(overview|analytics|team|tasks)\b/)?.[0];
    if (view) {
      document.querySelector(`.side-item[data-view="${view}"]`)?.click();
      showVoiceStatus(`Switched to ${view}. Heard: “${transcript}”`);
    } else {
      showVoiceStatus(`Heard: “${transcript}”`);
    }
  };
  recognition.onerror = (event) => {
    const message = event.error === "not-allowed"
      ? "Microphone access was denied. Allow it in your browser settings to use voice input."
      : `Voice input error: ${event.error}.`;
    showVoiceStatus(message);
  };
  recognition.onend = () => {
    voiceButton.classList.remove("is-listening");
    voiceButton.setAttribute("aria-label", "Start voice input");
    voiceButton.title = "Start voice input";
  };

  voiceButton.addEventListener("click", () => {
    if (voiceButton.classList.contains("is-listening")) {
      recognition.stop();
    } else {
      try {
        recognition.start();
      } catch (error) {
        if (error.name !== "InvalidStateError") throw error;
      }
    }
  });
} else {
  voiceButton.addEventListener("click", () => {
    showVoiceStatus("Voice input isn’t supported by this browser. Try a recent version of Chrome.");
  });
}

document.getElementById("watch-demo").addEventListener("click", () => {
  document.querySelector(".dashboard-shell").animate(
    [
      { transform: "perspective(1200px) rotateY(-2deg) scale(1)" },
      { transform: "perspective(1200px) rotateY(0deg) scale(1.025)" },
      { transform: "perspective(1200px) rotateY(-2deg) scale(1)" }
    ],
    { duration: 700, easing: "ease-out" }
  );
});
