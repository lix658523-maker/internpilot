import { NextResponse } from "next/server";
import { join } from "node:path";
import { PDFParse } from "pdf-parse";

export const runtime = "nodejs";

const MAX_FILE_SIZE = 10 * 1024 * 1024;
const pdfWorkerPath = join(process.cwd(), "node_modules/pdf-parse/dist/pdf-parse/cjs/pdf.worker.mjs");

export async function POST(request: Request) {
  let parser: PDFParse | null = null;

  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "请上传 PDF 简历文件。" }, { status: 400 });
    }

    if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
      return NextResponse.json({ error: "仅支持上传 PDF 文件。" }, { status: 400 });
    }

    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json({ error: "PDF 文件过大，请上传 10MB 以内的简历。" }, { status: 400 });
    }

    const arrayBuffer = await file.arrayBuffer();
    PDFParse.setWorker(pdfWorkerPath);
    parser = new PDFParse({ data: new Uint8Array(arrayBuffer) });
    const result = await parser.getText();
    const resumeText = normalizeText(result.text);

    if (!resumeText || resumeText.length < 20) {
      return NextResponse.json(
        {
          error:
            "当前 PDF 可能是扫描版，暂时无法自动识别文字。请复制简历文本到输入框，或后续接入 OCR 功能。"
        },
        { status: 422 }
      );
    }

    return NextResponse.json({
      resumeText,
      fileName: file.name,
      pageCount: result.total
    });
  } catch {
    return NextResponse.json(
      { error: "PDF 解析失败，请尝试复制简历文本到输入框。" },
      { status: 500 }
    );
  } finally {
    await parser?.destroy().catch(() => undefined);
  }
}

function normalizeText(text: string) {
  return text
    .replace(/\r/g, "\n")
    .replace(/\n?--\s*\d+\s+of\s+\d+\s*--\s*$/i, "")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}
