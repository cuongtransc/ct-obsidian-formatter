// "Format selection" changes only the selected lines.
import { command, expectNotice, expectText, open } from "../helpers.mjs";

export default async (t) => {
  const o = await t.start();
  await open(t, o, "empty-target.md");
  await o.evaluate('const e=app.workspace.activeEditor.editor; e.setValue("one   \\ntwo   \\nthree   "); e.setCursor(0,0)');
  await command(o, "format-selection");
  await expectNotice(t, o, "No selection to format.");
  await o.evaluate('app.workspace.activeEditor.editor.setSelection({line:1,ch:0},{line:1,ch:6})');
  await command(o, "format-selection");
  await expectText(t, o, "one   \ntwo\nthree   ");
};
