import React, { useState } from 'react';
import { PDFDocument, StandardFonts, degrees, rgb } from 'pdf-lib';
import { ArrowDown, ArrowUp, Download, FilePlus, Trash2 } from 'lucide-react';
import { useApp } from '../../store/AppContext';

interface PdfToolWorkspaceProps {
  toolSlug: string;
  toolName: string;
}

interface LoadedFile {
  id: string;
  file: File;
  bytes: Uint8Array;
  pageCount: number;
}

function parsePageIndices(rangeStr: string, maxPages: number): number[] {
  const result = new Set<number>();
  const parts = rangeStr.split(',').map((s) => s.trim()).filter(Boolean);
  for (const part of parts) {
    if (part.includes('-')) {
      const [startStr, endStr] = part.split('-');
      const s = Math.max(1, parseInt(startStr, 10) || 1);
      const e = Math.min(maxPages, parseInt(endStr, 10) || maxPages);
      for (let i = s; i <= e; i++) result.add(i - 1);
    } else {
      const p = parseInt(part, 10);
      if (p >= 1 && p <= maxPages) result.add(p - 1);
    }
  }
  return Array.from(result).sort((a, b) => a - b);
}

export const PdfToolWorkspace: React.FC<PdfToolWorkspaceProps> = ({ toolSlug, toolName }) => {
  const { trackToolUsage } = useApp();
  const [files, setFiles] = useState<LoadedFile[]>([]);
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [pageRange, setPageRange] = useState('1');
  const [rotateAngle, setRotateAngle] = useState<90 | 180 | 270>(90);
  const [watermarkText, setWatermarkText] = useState('CONFIDENTIAL');
  const [textToAdd, setTextToAdd] = useState('Reviewed via Combo Editor');
  const [docTitle, setDocTitle] = useState('');
  const [metadataReport, setMetadataReport] = useState<Record<string, string> | null>(null);
  const [statusMsg, setStatusMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [busy, setBusy] = useState(false);

  const isImageToPdf = toolSlug === 'jpg-to-pdf' || toolSlug === 'png-to-pdf';

  const handleFileUpload = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setErrorMsg('');
    setStatusMsg('');

    if (isImageToPdf) {
      const imgs = Array.from(fileList).filter((f) => f.type.startsWith('image/'));
      if (imgs.length === 0) {
        setErrorMsg('Please select valid JPG or PNG images.');
        return;
      }
      setImageFiles((prev) => [...prev, ...imgs]);
      return;
    }

    const loaded: LoadedFile[] = [];
    for (const file of Array.from(fileList)) {
      if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
        if (toolSlug === 'word-to-pdf') {
          const text = await file.text();
          const pdf = await PDFDocument.create();
          const font = await pdf.embedFont(StandardFonts.Helvetica);
          const page = pdf.addPage([595, 842]);
          page.drawText(text.slice(0, 1800), { x: 48, y: 780, size: 11, font, maxWidth: 500, lineHeight: 15 });
          const bytes = await pdf.save();
          triggerDownload(bytes, `${file.name.replace(/\.[^.]+$/, '')}.pdf`);
          setStatusMsg('Converted text/document content to PDF.');
          return;
        }
        setErrorMsg('Please select valid PDF files.');
        continue;
      }
      try {
        const buffer = await file.arrayBuffer();
        const bytes = new Uint8Array(buffer);
        const doc = await PDFDocument.load(bytes, { ignoreEncryption: true });
        loaded.push({
          id: `${file.name}-${Date.now()}-${Math.random()}`,
          file,
          bytes,
          pageCount: doc.getPageCount()
        });
        if (toolSlug === 'pdf-metadata-viewer') {
          setMetadataReport({
            Filename: file.name,
            Pages: String(doc.getPageCount()),
            Title: doc.getTitle() || '(Not set)',
            Author: doc.getAuthor() || '(Not set)',
            Subject: doc.getSubject() || '(Not set)',
            Creator: doc.getCreator() || '(Not set)',
            Producer: doc.getProducer() || '(Not set)'
          });
        }
      } catch {
        setErrorMsg(`Could not parse ${file.name}. Encrypted PDFs require an authorized password.`);
      }
    }
    setFiles((prev) => [...prev, ...loaded]);
  };

  const triggerDownload = (bytes: Uint8Array, filename: string) => {
    const blob = new Blob([bytes.buffer as ArrayBuffer], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const createSamplePdf = async () => {
    const pdf = await PDFDocument.create();
    const font = await pdf.embedFont(StandardFonts.HelveticaBold);
    for (let i = 1; i <= 3; i++) {
      const page = pdf.addPage([595, 842]);
      page.drawText(`Combo Editor Sample Page ${i}`, {
        x: 60,
        y: 740,
        size: 20,
        font,
        color: rgb(0.09, 0.1, 0.23)
      });
    }
    const bytes = await pdf.save();
    const sampleFile = new File([bytes.buffer as ArrayBuffer], 'sample-3-pages.pdf', { type: 'application/pdf' });
    setFiles([{ id: `sample-${Date.now()}`, file: sampleFile, bytes, pageCount: 3 }]);
    setPageRange('1-2');
  };

  const processPdf = async () => {
    setBusy(true);
    setErrorMsg('');
    setStatusMsg('');
    try {
      trackToolUsage(toolSlug);

      if (isImageToPdf) {
        if (imageFiles.length === 0) throw new Error('Select at least one image.');
        const out = await PDFDocument.create();
        for (const imgFile of imageFiles) {
          const buf = await imgFile.arrayBuffer();
          const embedded =
            imgFile.type === 'image/png' ? await out.embedPng(buf) : await out.embedJpg(buf);
          const page = out.addPage([embedded.width, embedded.height]);
          page.drawImage(embedded, { x: 0, y: 0, width: embedded.width, height: embedded.height });
        }
        const saved = await out.save();
        triggerDownload(saved, `combo-editor-images.pdf`);
        setStatusMsg(`Created ${imageFiles.length}-page PDF cleanly.`);
        setBusy(false);
        return;
      }

      if (files.length === 0) throw new Error('Please load at least one PDF first.');

      if (toolSlug === 'pdf-merger') {
        const merged = await PDFDocument.create();
        for (const item of files) {
          const src = await PDFDocument.load(item.bytes);
          const copied = await merged.copyPages(src, src.getPageIndices());
          copied.forEach((p) => merged.addPage(p));
        }
        const saved = await merged.save();
        triggerDownload(saved, 'combo-editor-merged.pdf');
        setStatusMsg(`Merged ${files.length} PDF files (${merged.getPageCount()} pages).`);
      } else {
        const primary = files[0];
        const src = await PDFDocument.load(primary.bytes);
        const total = src.getPageCount();

        if (toolSlug === 'pdf-splitter' || toolSlug === 'pdf-page-extractor') {
          const indices = parsePageIndices(pageRange, total);
          if (indices.length === 0) throw new Error('Specify valid page numbers (e.g. 1-2).');
          const out = await PDFDocument.create();
          const copied = await out.copyPages(src, indices);
          copied.forEach((p) => out.addPage(p));
          const saved = await out.save();
          triggerDownload(saved, `combo-editor-extracted.pdf`);
          setStatusMsg(`Extracted ${indices.length} page(s).`);
        } else if (toolSlug === 'pdf-page-remover') {
          const removeSet = new Set(parsePageIndices(pageRange, total));
          const keep = src.getPageIndices().filter((i) => !removeSet.has(i));
          if (keep.length === 0) throw new Error('Cannot remove all pages.');
          const out = await PDFDocument.create();
          const copied = await out.copyPages(src, keep);
          copied.forEach((p) => out.addPage(p));
          const saved = await out.save();
          triggerDownload(saved, `combo-editor-trimmed.pdf`);
          setStatusMsg(`Removed ${removeSet.size} page(s); ${keep.length} pages kept.`);
        } else if (toolSlug === 'pdf-rotator') {
          src.getPages().forEach((p) => {
            const current = p.getRotation().angle;
            p.setRotation(degrees((current + rotateAngle) % 360));
          });
          const saved = await src.save();
          triggerDownload(saved, 'combo-editor-rotated.pdf');
          setStatusMsg(`Rotated all ${total} pages by ${rotateAngle}°.`);
        } else if (toolSlug === 'pdf-watermark') {
          const font = await src.embedFont(StandardFonts.HelveticaBold);
          src.getPages().forEach((p) => {
            const { width, height } = p.getSize();
            p.drawText(watermarkText || 'COMBO EDITOR', {
              x: width * 0.2,
              y: height * 0.48,
              size: 36,
              font,
              color: rgb(0.49, 0.36, 0.99),
              opacity: 0.25,
              rotate: degrees(35)
            });
          });
          const saved = await src.save();
          triggerDownload(saved, 'combo-editor-watermarked.pdf');
          setStatusMsg(`Stamped watermark across ${total} pages.`);
        } else if (toolSlug === 'pdf-page-numbering') {
          const font = await src.embedFont(StandardFonts.Helvetica);
          src.getPages().forEach((p, idx) => {
            const { width } = p.getSize();
            p.drawText(`Page ${idx + 1} of ${total}`, {
              x: width / 2 - 30,
              y: 22,
              size: 10,
              font,
              color: rgb(0.2, 0.22, 0.35)
            });
          });
          const saved = await src.save();
          triggerDownload(saved, 'combo-editor-numbered.pdf');
          setStatusMsg(`Added page numbers to ${total} pages.`);
        } else if (toolSlug === 'add-text-to-pdf' || toolSlug === 'pdf-annotation') {
          const font = await src.embedFont(StandardFonts.Helvetica);
          const first = src.getPages()[0];
          const { height } = first.getSize();
          first.drawText(textToAdd, {
            x: 48,
            y: height - 56,
            size: 13,
            font,
            color: rgb(0.09, 0.1, 0.23)
          });
          const saved = await src.save();
          triggerDownload(saved, 'combo-editor-annotated.pdf');
          setStatusMsg('Added text annotation to page 1.');
        } else if (toolSlug === 'pdf-compressor') {
          const saved = await src.save({ useObjectStreams: true });
          triggerDownload(saved, 'combo-editor-optimized.pdf');
          setStatusMsg(
            `Re-packed PDF object streams (${Math.round(primary.bytes.length / 1024)} KB → ${Math.round(saved.length / 1024)} KB).`
          );
        } else {
          if (docTitle) src.setTitle(docTitle);
          const saved = await src.save();
          triggerDownload(saved, `combo-editor-${toolSlug}.pdf`);
          setStatusMsg(`Processed ${primary.file.name} (${total} pages) locally.`);
        }
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to process PDF.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6 rounded-2xl border border-[#E9EBF5] dark:border-slate-800 bg-white dark:bg-[#131736] p-6">
      <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#E9EBF5] dark:border-slate-700 bg-[#F5F6FC]/70 dark:bg-[#0D0F24] px-6 py-10 text-center">
        <FilePlus className="h-8 w-8 text-[#7C5CFC] dark:text-[#55D6E8]" />
        <h2 className="mt-3 font-display text-lg font-bold text-[#171A3A] dark:text-white">
          {isImageToPdf ? `Select Images for ${toolName}` : `Load PDF Document(s) for ${toolName}`}
        </h2>
        <p className="mt-1 text-xs text-[#20233F]/70 dark:text-slate-400">
          Powered by client-side pdf-lib document assembly. Files stay in your browser.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <label className="cursor-pointer rounded-lg bg-[#7C5CFC] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#6A48EE]">
            <span>{isImageToPdf ? 'Choose JPG / PNG Files' : 'Choose PDF File(s)'}</span>
            <input
              type="file"
              multiple={toolSlug === 'pdf-merger' || isImageToPdf}
              accept={isImageToPdf ? 'image/jpeg,image/png' : 'application/pdf,.txt'}
              className="sr-only"
              onChange={(e) => handleFileUpload(e.target.files)}
            />
          </label>
          {!isImageToPdf && (
            <button
              type="button"
              onClick={createSamplePdf}
              className="rounded-lg border border-[#E9EBF5] dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2.5 text-sm font-medium text-[#171A3A] dark:text-white hover:border-[#7C5CFC]"
            >
              Generate Sample 3-Page PDF
            </button>
          )}
        </div>
      </div>

      {/* Selected File Queue */}
      {files.length > 0 && (
        <ul className="divide-y divide-[#E9EBF5] dark:divide-slate-800 rounded-xl border border-[#E9EBF5] dark:border-slate-800">
          {files.map((item, idx) => (
            <li key={item.id} className="flex items-center justify-between gap-4 px-4 py-3 text-xs">
              <div>
                <div className="font-semibold text-[#171A3A] dark:text-white">{item.file.name}</div>
                <div className="font-mono text-[#20233F]/60 dark:text-slate-400">
                  {item.pageCount} pages · {(item.bytes.length / 1024).toFixed(1)} KB
                </div>
              </div>
              <div className="flex items-center gap-2">
                {idx > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      const next = [...files];
                      [next[idx - 1], next[idx]] = [next[idx], next[idx - 1]];
                      setFiles(next);
                    }}
                    aria-label="Move up"
                  >
                    <ArrowUp className="h-4 w-4" />
                  </button>
                )}
                {idx < files.length - 1 && (
                  <button
                    type="button"
                    onClick={() => {
                      const next = [...files];
                      [next[idx + 1], next[idx]] = [next[idx], next[idx + 1]];
                      setFiles(next);
                    }}
                    aria-label="Move down"
                  >
                    <ArrowDown className="h-4 w-4" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setFiles(files.filter((f) => f.id !== item.id))}
                  aria-label="Remove file"
                  className="text-rose-500"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {imageFiles.length > 0 && (
        <div className="text-xs text-[#20233F]/80 dark:text-slate-300">
          Queued {imageFiles.length} image(s): {imageFiles.map((f) => f.name).join(', ')}
        </div>
      )}

      {/* Tool-specific controls */}
      {(toolSlug === 'pdf-splitter' || toolSlug === 'pdf-page-extractor' || toolSlug === 'pdf-page-remover') && (
        <div>
          <label className="block text-xs font-semibold">Page Numbers / Range (e.g. 1-2, 4)</label>
          <input
            type="text"
            value={pageRange}
            onChange={(e) => setPageRange(e.target.value)}
            className="mt-1 w-full max-w-xs rounded-lg border border-[#E9EBF5] dark:border-slate-700 bg-[#F5F6FC] dark:bg-slate-900 px-3 py-2 font-mono text-sm"
          />
        </div>
      )}

      {toolSlug === 'pdf-rotator' && (
        <div className="flex gap-2">
          {([90, 180, 270] as const).map((deg) => (
            <button
              key={deg}
              type="button"
              onClick={() => setRotateAngle(deg)}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold ${
                rotateAngle === deg ? 'bg-[#7C5CFC] text-white' : 'border border-[#E9EBF5] dark:border-slate-700'
              }`}
            >
              Rotate {deg}°
            </button>
          ))}
        </div>
      )}

      {toolSlug === 'pdf-watermark' && (
        <div>
          <label className="block text-xs font-semibold">Watermark Text</label>
          <input
            type="text"
            value={watermarkText}
            onChange={(e) => setWatermarkText(e.target.value)}
            className="mt-1 w-full max-w-sm rounded-lg border border-[#E9EBF5] dark:border-slate-700 bg-[#F5F6FC] dark:bg-slate-900 px-3 py-2 text-sm"
          />
        </div>
      )}

      {(toolSlug === 'add-text-to-pdf' || toolSlug === 'pdf-annotation') && (
        <div>
          <label className="block text-xs font-semibold">Text Label to Stamp on Page 1</label>
          <input
            type="text"
            value={textToAdd}
            onChange={(e) => setTextToAdd(e.target.value)}
            className="mt-1 w-full max-w-md rounded-lg border border-[#E9EBF5] dark:border-slate-700 bg-[#F5F6FC] dark:bg-slate-900 px-3 py-2 text-sm"
          />
        </div>
      )}

      {toolSlug === 'pdf-metadata-viewer' && metadataReport && (
        <div className="rounded-xl border border-[#E9EBF5] dark:border-slate-800 bg-[#F5F6FC] dark:bg-[#0D0F24] p-4">
          <h3 className="text-xs font-bold">Embedded PDF Metadata</h3>
          <dl className="mt-2 grid grid-cols-1 gap-2 text-xs sm:grid-cols-2">
            {Object.entries(metadataReport).map(([k, v]) => (
              <div key={k} className="flex justify-between gap-2 border-b border-[#E9EBF5] dark:border-slate-800 pb-1">
                <dt className="text-[#20233F]/65 dark:text-slate-400">{k}</dt>
                <dd className="font-mono text-[#171A3A] dark:text-white">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-3">
            <label className="block text-xs font-medium">Update Document Title (optional)</label>
            <input
              type="text"
              value={docTitle}
              onChange={(e) => setDocTitle(e.target.value)}
              placeholder="Enter new title..."
              className="mt-1 w-full max-w-sm rounded-lg border border-[#E9EBF5] dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs"
            />
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="button"
          disabled={busy || (files.length === 0 && imageFiles.length === 0)}
          onClick={processPdf}
          className="inline-flex items-center gap-2 rounded-lg bg-[#7C5CFC] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#6A48EE] disabled:opacity-50"
        >
          <Download className="h-4 w-4" />
          <span>{busy ? 'Processing PDF...' : `Process & Download PDF`}</span>
        </button>

        {statusMsg && <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400">{statusMsg}</span>}
        {errorMsg && <span className="text-xs font-medium text-rose-600">{errorMsg}</span>}
      </div>
    </div>
  );
};
