import test from "node:test";
import assert from "node:assert";
import { addMessage } from "./messages.js";

test("boş mesaj gönderilmez", () => {
  const messages = addMessage([], "   ", "14:32");
  assert.equal(messages.length, 0);
});
