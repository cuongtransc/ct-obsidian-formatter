// HTML from Gemini is converted by Obsidian first; the plugin then formats only what was inserted.
import { expectText, open, paste } from "../helpers.mjs";

export default async (t) => {
  const o = await t.start();
  await open(t, o, "empty-target.md");
  await o.evaluate('const e=app.workspace.activeEditor.editor; e.setValue("kept   \\n\\n"); e.setCursor(2,0)');
  await paste(o, `d.setData("text/html", "<p>Bash</p><pre><code>git diff main\\n</code></pre>"); d.setData("text/plain", "Bash\\ngit diff main");`);
  await expectText(t, o, "kept   \n\n```bash\ngit diff main\n```");
};
