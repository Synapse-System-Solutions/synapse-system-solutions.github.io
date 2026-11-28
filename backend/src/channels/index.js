// Every place a submission can be delivered. Each one switches on when its
// environment variables are set. To add a channel (Telegram, Slack...), write a
// file with the same { name, enabled, send } shape and list it here.
import { email } from "./email.js";
import { sheet } from "./sheet.js";
import { database } from "./database.js";
import { log } from "./log.js";

export const channels = [email, sheet, database, log];

export const activeChannels = () => channels.filter((channel) => channel.enabled());
