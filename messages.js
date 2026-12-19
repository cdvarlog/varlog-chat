export function addMessage(messages, text, time) {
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
  return message.status;
}
