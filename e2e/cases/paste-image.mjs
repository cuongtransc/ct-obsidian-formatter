// A pasted image gets the default width; an image link that was already there keeps its form.
import { open, paste, text } from "../helpers.mjs";

const PNG = "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==";

export default async (t) => {
  const o = await t.start();
  await open(t, o, "empty-target.md");
  await o.evaluate('const e=app.workspace.activeEditor.editor; e.setValue("![[old.png]]\\n\\n"); e.setCursor(2,0)');
  await paste(o, `d.items.add(new File([Uint8Array.from(atob("${PNG}"),c=>c.charCodeAt(0))],"image.png",{type:"image/png"}));`);
  await t.until("sized link", async () => /^!\[\[old\.png\]\]\n\n!\[\[Pasted image [^|\]]+\.png\|1000\]\]/.test(await text(o)), 5000)
    .catch(async () => { throw new Error(`got ${JSON.stringify(await text(o))}`); });
  if (!(await o.evaluate('return app.vault.getFiles().some(f=>f.name.startsWith("Pasted image"))'))) throw new Error("image file not saved");
};
