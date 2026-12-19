import { addMessage } from "./messages.js";

// Örnek uygulama: mikrofonu açmaz, sadece süreyi ölçer.
export function setupVoiceButton(button, onFinish) {
  let startedAt = null;

  button.addEventListener("click", () => {
    if (startedAt === null) {
      startedAt = Date.now();
      button.textContent = "Bitir";
      button.classList.add("recording");
      return;
    }

    const seconds = Math.max(1, Math.round((Date.now() - startedAt) / 1000));
    startedAt = null;
    button.textContent = "Ses kaydet";
    button.classList.remove("recording");
    onFinish(seconds);
  });
}

export function addVoiceMessage(messages, seconds, time) {
  const duration = `0:${String(seconds).padStart(2, "0")}`;
  return addMessage(messages, `▶ Sesli mesaj ${duration}`, time);
}
