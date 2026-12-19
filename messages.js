export function addMessage(messages, text, time) {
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
  return "";
}
