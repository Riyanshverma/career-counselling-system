import { riasec_codes, bigfive_codes, bigfive_traits } from "./test-codes.data.js";

import fs from "fs";
const interests_roadmap = JSON.parse(fs.readFileSync(new URL("./interests-roadmap.data.json", import.meta.url)));

export { riasec_codes, bigfive_codes, bigfive_traits, interests_roadmap }