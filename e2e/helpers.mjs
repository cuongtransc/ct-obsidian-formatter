// Steps shared by the cases; `t` is what obsidian-lab passes to a case, `o` a running Obsidian.
const js = JSON.stringify;

export const open = async (t, o, path) => {
  await o.evaluate(`await app.workspace.getLeaf(false).openFile(app.vault.getFileByPath(${js(path)}),{state:{mode:"source"}})`);
  await t.until("editor", () => o.evaluate(`return app.workspace.activeEditor?.file?.path===${js(path)} && !!app.workspace.activeEditor.editor`), 5000);
};

export const text = (o) => o.evaluate("return app.workspace.activeEditor.editor.getValue()");

export const command = (o, id) => o.evaluate(`if(!app.commands.executeCommandById(${js(`ct-formatter:${id}`)})) throw new Error("command did not run: ${id}")`);

/** Pastes over the current selection through the editor's own paste event; `body` fills the DataTransfer `d`. */
export const paste = (o, body) => o.evaluate(`const d=new DataTransfer(); ${body}
  const ed=app.workspace.activeEditor.editor; ed.focus();
  ed.cm.contentDOM.dispatchEvent(new ClipboardEvent("paste",{clipboardData:d,bubbles:true,cancelable:true}))`);

export const selectAll = (o) => o.evaluate("const e=app.workspace.activeEditor.editor; e.setSelection({line:0,ch:0},{line:e.lastLine(),ch:e.getLine(e.lastLine()).length})");

export const expectText = (t, o, want) => t.until("text", async () => (await text(o)) === want, 4000)
  .catch(async () => { throw new Error(`expected ${js(want)}\n  got      ${js(await text(o))}`); });

export const expectNotice = (t, o, message) =>
  t.until(`notice "${message}"`, () => o.evaluate(`return [...document.querySelectorAll(".notice")].some(n=>n.textContent.includes(${js(message)}))`), 4000);
