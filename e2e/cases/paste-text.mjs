// Plain text is formatted as it is pasted, and pasted as it is when "Format on paste" is off.
import { expectText, open, paste, selectAll } from "../helpers.mjs";

const RAW = "Bash\n\n```\ngit diff main\n```";
const PASTE = `d.setData("text/plain", ${JSON.stringify(RAW)});`;

export default async (t) => {
  const o = await t.start();
  await open(t, o, "empty-target.md");
  await selectAll(o);
  await paste(o, PASTE);
  await expectText(t, o, "```bash\ngit diff main\n```");

  await o.evaluate('const p=app.plugins.plugins["ct-formatter"]; p.settings.formatOnPaste=false; await p.saveSettings()');
  await selectAll(o);
  await paste(o, PASTE);
  await expectText(t, o, RAW);
};
