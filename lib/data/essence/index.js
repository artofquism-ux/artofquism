import { pushpanjali } from "./pushpanjali";
import { adhyavasaya } from "./adhyavasaya";
import { ostitto } from "./ostitto";
import { shunyta } from "./shunyta";
import { atmajnana } from "./atmajnana";

console.log(pushpanjali.slug);

export const essenceMap = {
  [pushpanjali.slug]: pushpanjali,
  [ostitto.slug]: ostitto,
  [adhyavasaya.slug]: adhyavasaya,
  [shunyta.slug]: shunyta,
  [atmajnana.slug]: atmajnana,
};