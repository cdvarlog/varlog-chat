export function addMessage(messages, text, time) {
  if (text.trim() === "") return messages;

  return [
    ...messages,
    {
      from: "me",
      text,
      time,
    },
  ];
}

export function messageInfo(message) {
  return message.time;
}
