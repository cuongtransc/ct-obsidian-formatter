// "Format current note" rewrites the note, saves it, and leaves a clean note alone.
import { command, expectNotice, expectText, open } from "../helpers.mjs";

const CLEAN = "# Pasted from Gemini\n\n```bash\ngit diff main   \n```\n";

export default async (t) => {
  const o = await t.start();
  await open(t, o, "gemini.md");
  await command(o, "format-current-note");
  await expectNotice(t, o, "Note formatted.");
  await expectText(t, o, CLEAN);
  await t.until("saved file", async () => (await o.evaluate('return await app.vault.adapter.read("gemini.md")')) === CLEAN, 5000);
  await command(o, "format-current-note");
  await expectNotice(t, o, "Note already clean.");
  await expectText(t, o, CLEAN);
};
