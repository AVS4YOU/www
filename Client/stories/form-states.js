// The states that every form has. A form never sends anything here: formsAnswer() answers in place of the API.
import { userEvent } from "storybook/test";
import { formsAnswer, onPhone } from "../.storybook/states";

const sendButton = form => form.querySelector(".getCouponButton");

const fillAndSend = async ({ canvasElement }) => {
  const fields = { name: "Jane Doe", email: "jane@example.com" };
  for (const [name, value] of Object.entries(fields)) {
    const field = canvasElement.querySelector(`[name="${name}"]`);
    if (field) await userEvent.type(field, value);
  }
  for (const box of canvasElement.querySelectorAll("input[type=checkbox]")) await userEvent.click(box);
  await userEvent.click(sendButton(canvasElement));
};

export const formStates = {
  Empty: { beforeEach: formsAnswer(200) },
  Errors: { beforeEach: formsAnswer(200), play: ({ canvasElement }) => userEvent.click(sendButton(canvasElement)) },
  WrongAddress: {
    beforeEach: formsAnswer(200),
    play: async ({ canvasElement }) => {
      await userEvent.type(canvasElement.querySelector("[name=email]"), "jane@");
      await userEvent.click(sendButton(canvasElement));
    },
  },
  Sent: { beforeEach: formsAnswer(200), play: fillAndSend },
  NotAccepted: { beforeEach: formsAnswer(500), play: fillAndSend },
  Phone: { beforeEach: formsAnswer(200), ...onPhone },
};
