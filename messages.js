export function addMessage(messages, text, time) {
  if (text.trim() === "") return messages;
  
  return [
    ...messages,
    {
      from: "me",
      text,
      time,
      status: "✓",
    },
  ];
}

export function messageInfo(message) {
  return message.time + " " + message.status;
}
