import { degrees, type PDFFont, type PDFPage } from "pdf-lib";

export type Position =
  | "top-left" | "top-center" | "top-right"
  | "bottom-left" | "bottom-center" | "bottom-right";

export function drawPageNumber(page: PDFPage, font: PDFFont, text: string, position: Position) {
  const { x, y, width, height } = page.getCropBox();
  const angle = ((page.getRotation().angle % 360) + 360) % 360;
  if (angle % 90 !== 0 || width <= 0 || height <= 0) {
    throw new Error("PDF có trang dùng kích thước hoặc góc xoay không hợp lệ.");
  }

  const sideways = angle === 90 || angle === 270;
  const viewWidth = sideways ? height : width;
  const viewHeight = sideways ? width : height;
  const margin = Math.min(24, viewWidth / 12, viewHeight / 12);
  const size = Math.min(12, (viewWidth - 2 * margin) / font.widthOfTextAtSize(text, 1), viewHeight / 4);
  const textWidth = font.widthOfTextAtSize(text, size);
  const ascent = font.heightAtSize(size, { descender: false });
  const descent = font.heightAtSize(size) - ascent;

  const [edge, alignment] = position.split("-");
  const visualX = alignment === "left" ? margin
    : alignment === "right" ? viewWidth - margin - textWidth
      : (viewWidth - textWidth) / 2;
  const visualY = edge === "top" ? viewHeight - margin - ascent : margin + descent;

  // Map the visible page position back to the PDF's unrotated coordinates.
  const [drawX, drawY] = angle === 90 ? [width - visualY, visualX]
    : angle === 180 ? [width - visualX, height - visualY]
      : angle === 270 ? [visualY, height - visualX]
        : [visualX, visualY];

  page.drawText(text, { x: x + drawX, y: y + drawY, size, font, rotate: degrees(angle) });
}
