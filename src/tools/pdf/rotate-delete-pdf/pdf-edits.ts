import { PDFDocument, degrees } from "pdf-lib";

export type PageEdit = { keep: boolean; rotation: number; addedRotation: number };

export async function applyPdfEdits(bytes: ArrayBuffer, edits: PageEdit[]) {
  const source = await PDFDocument.load(bytes, { updateMetadata: false });
  const kept = edits.flatMap((edit, index) => edit.keep ? [index] : []);
  let output = source;
  if (kept.length !== edits.length) {
    output = await PDFDocument.create();
    const pages = await output.copyPages(source, kept);
    pages.forEach((page) => output.addPage(page));
  }

  kept.forEach((index, position) => {
    const { rotation, addedRotation } = edits[index];
    if (addedRotation) {
      output.getPage(position).setRotation(degrees((rotation + addedRotation) % 360));
    }
  });

  return new Uint8Array(await output.save());
}
