import { NextResponse } from "next/server";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { getDocument, GlobalWorkerOptions } from "pdfjs-dist/legacy/build/pdf.mjs";

export const runtime = "nodejs";

const MAX_FILE_SIZE = 4 * 1024 * 1024;
GlobalWorkerOptions.workerSrc = pathToFileURL(
  join(process.cwd(), "node_modules/pdfjs-dist/legacy/build/pdf.worker.mjs")
).href;

export async function POST(request: Request) {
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
      return NextResponse.json({ error: "PDF 文件过大，请上传 4MB 以内的简历。" }, { status: 400 });
    }

    const arrayBuffer = await file.arrayBuffer();
    const data = new Uint8Array(arrayBuffer);
    const { pageCount, text } = await extractPdfText(data);
    const resumeText = normalizeText(text);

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
      pageCount
    });
  } catch {
    return NextResponse.json(
      { error: "PDF 解析失败，请尝试复制简历文本到输入框。" },
      { status: 500 }
    );
  }
}

async function extractPdfText(data: Uint8Array) {
  const loadingTask = getDocument({
    data,
    disableWorker: true,
    useSystemFonts: true
  } as Parameters<typeof getDocument>[0] & { disableWorker: boolean });
  const document = await loadingTask.promise;
  let text = "";

  try {
    for (let pageNumber = 1; pageNumber <= document.numPages; pageNumber += 1) {
      const page = await document.getPage(pageNumber);
      const content = await page.getTextContent();
      const pageText = content.items
        .map((item) => ("str" in item ? (item as { str: string }).str : ""))
        .filter(Boolean)
        .join("\n");
      text += `${pageText}\n\n`;
    }

    return {
      pageCount: document.numPages,
      text
    };
  } finally {
    await loadingTask.destroy();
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
