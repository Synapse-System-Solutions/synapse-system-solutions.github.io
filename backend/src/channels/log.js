// Local testing only: prints each submission in the terminal (LOG_SUBMISSIONS=true).
import { config } from "../config.js";

export const log = {
  name: "log",

  enabled: () => config.logSubmissions,

  async send(sub) {
    console.log("[log] new submission:", JSON.stringify(sub, null, 2));
  },
};
