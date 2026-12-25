import InfoPopupForm from "../src/components/info-popup-form";
import { onPhone } from "../.storybook/states";

// Comes in place of a form that was sent
export default { title: "Forms/Form is sent", component: InfoPopupForm };

export const Base = {};

export const Phone = { ...onPhone };
