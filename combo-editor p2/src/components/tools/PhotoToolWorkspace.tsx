import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Download, RefreshCw, Upload } from 'lucide-react';
import { useApp } from '../../store/AppContext';

interface PhotoToolWorkspaceProps {
  toolSlug: string;
  toolName: string;
}

interface ImageInfo {
  name: string;
  type: string;
  size: number;
  width: number;
  height: number;
  lastModified: number;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export const PhotoToolWorkspace: React.FC<PhotoToolWorkspaceProps> = ({ toolSlug, toolName }) => {
  const { trackToolUsage } = useApp();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [sourceImg, setSourceImg] = useState<HTMLImageElement | null>(null);
  const [sourceInfo, setSourceInfo] = useState<ImageInfo | null>(null);
  const [outputUrl, setOutputUrl] = useState<string>('');
  const [outputSize, setOutputSize] = useState<number>(0);
  const [outputDims, setOutputDims] = useState<{ w: number; h: number }>({ w: 0, h: 0 });
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [isDragging, setIsDragging] = useState(false);

  // Tool parameters
  const [width, setWidth] = useState(800);
  const [height, setHeight] = useState(600);
  const [lockAspect, setLockAspect] = useState(true);
  const [quality, setQuality] = useState(85);
  const [targetKb, setTargetKb] = useState(120);
  const [format, setFormat] = useState<'image/jpeg' | 'image/png' | 'image/webp'>(
    toolSlug === 'background-remover' ? 'image/png' : 'image/jpeg'
  );
  const [rotation, setRotation] = useState(0);
  const [flipH, setFlipH] = useState(false);
  const [flipV, setFlipV] = useState(false);
  const [grayscale, setGrayscale] = useState(toolSlug === 'black-and-white-converter');
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [pixelSize, setPixelSize] = useState(14);
  const [cropPreset, setCropPreset] = useState<'free' | '1:1' | '16:9' | '4:3'>('1:1');
  const [cropZoom, setCropZoom] = useState(100);
  const [passportPreset, setPassportPreset] = useState<'2x2' | '35x45' | '45x35'>('2x2');
  const [bgColor, setBgColor] = useState('#FFFFFF');
  const [bgTolerance, setBgTolerance] = useState(42);
  const [upscaleFactor, setUpscaleFactor] = useState<2 | 3>(2);

  useEffect(() => {
    setGrayscale(toolSlug === 'black-and-white-converter');
    if (toolSlug === 'background-remover') {
      setFormat('image/png');
    }
  }, [toolSlug]);

  const loadFile = useCallback(
    (file: File) => {
      setErrorMsg('');
      if (!file.type.startsWith('image/')) {
        setErrorMsg('Please select a valid JPG, PNG, or WebP image file.');
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          setSourceImg(img);
          setSourceInfo({
            name: file.name,
            type: file.type,
            size: file.size,
            width: img.naturalWidth,
            height: img.naturalHeight,
            lastModified: file.lastModified
          });
          setWidth(img.naturalWidth);
          setHeight(img.naturalHeight);
          setRotation(0);
          setFlipH(false);
          setFlipV(false);
          trackToolUsage(toolSlug);
        };
        img.onerror = () => setErrorMsg('Could not decode this image file.');
        img.src = String(reader.result);
      };
      reader.readAsDataURL(file);
    },
    [toolSlug, trackToolUsage]
  );

  const loadSamplePhoto = () => {
    fetch('/src/assets/images/blog_photo_resize_1797275693009.jpg')
      .then((res) => res.blob())
      .then((blob) => {
        const file = new File([blob], 'sample-studio-photo.jpg', { type: 'image/jpeg' });
        loadFile(file);
      })
      .catch(() => setErrorMsg('Unable to load sample photo. Please upload your own image.'));
  };

  // Render pipeline
  useEffect(() => {
    if (!sourceImg || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let targetW = sourceImg.naturalWidth;
    let targetH = sourceImg.naturalHeight;

    if (toolSlug === 'image-resizer') {
      targetW = Math.max(16, Math.min(8192, width));
      targetH = Math.max(16, Math.min(8192, height));
    } else if (toolSlug === 'image-upscaler') {
      targetW = Math.min(6000, sourceImg.naturalWidth * upscaleFactor);
      targetH = Math.min(6000, sourceImg.naturalHeight * upscaleFactor);
    } else if (toolSlug === 'passport-photo-maker') {
      if (passportPreset === '2x2') {
        targetW = 600;
        targetH = 600;
      } else if (passportPreset === '35x45') {
        targetW = 413;
        targetH = 531;
      } else {
        targetW = 531;
        targetH = 413;
      }
    } else if (toolSlug === 'image-cropper') {
      const ratio =
        cropPreset === '1:1'
          ? 1
          : cropPreset === '16:9'
          ? 16 / 9
          : cropPreset === '4:3'
          ? 4 / 3
          : sourceImg.naturalWidth / sourceImg.naturalHeight;
      if (sourceImg.naturalWidth / sourceImg.naturalHeight > ratio) {
        targetH = sourceImg.naturalHeight;
        targetW = Math.round(targetH * ratio);
      } else {
        targetW = sourceImg.naturalWidth;
        targetH = Math.round(targetW / ratio);
      }
    }

    const rad = (rotation * Math.PI) / 180;
    const sin = Math.abs(Math.sin(rad));
    const cos = Math.abs(Math.cos(rad));
    const outW = toolSlug === 'image-rotator' ? Math.round(targetW * cos + targetH * sin) : targetW;
    const outH = toolSlug === 'image-rotator' ? Math.round(targetW * sin + targetH * cos) : targetH;

    canvas.width = outW;
    canvas.height = outH;
    setOutputDims({ w: outW, h: outH });

    ctx.save();
    ctx.clearRect(0, 0, outW, outH);

    if (toolSlug === 'passport-photo-maker' || toolSlug === 'background-changer' || format === 'image/jpeg') {
      ctx.fillStyle =
        toolSlug === 'passport-photo-maker' || toolSlug === 'background-changer'
          ? bgColor
          : '#FFFFFF';
      ctx.fillRect(0, 0, outW, outH);
    }

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    const filters: string[] = [];
    if (grayscale) filters.push('grayscale(100%)');
    if (brightness !== 100) filters.push(`brightness(${brightness}%)`);
    if (contrast !== 100) filters.push(`contrast(${contrast}%)`);
    if (filters.length > 0) ctx.filter = filters.join(' ');

    ctx.translate(outW / 2, outH / 2);
    if (rotation !== 0) ctx.rotate(rad);
    ctx.scale(flipH ? -1 : 1, flipV ? -1 : 1);

    if (toolSlug === 'image-cropper') {
      const scaleFactor = cropZoom / 100;
      const sx = Math.max(0, (sourceImg.naturalWidth - targetW / scaleFactor) / 2);
      const sy = Math.max(0, (sourceImg.naturalHeight - targetH / scaleFactor) / 2);
      const sw = Math.min(sourceImg.naturalWidth, targetW / scaleFactor);
      const sh = Math.min(sourceImg.naturalHeight, targetH / scaleFactor);
      ctx.drawImage(sourceImg, sx, sy, sw, sh, -targetW / 2, -targetH / 2, targetW, targetH);
    } else if (toolSlug === 'passport-photo-maker') {
      const coverScale = Math.max(outW / sourceImg.naturalWidth, outH / sourceImg.naturalHeight) * (cropZoom / 100);
      const dw = sourceImg.naturalWidth * coverScale;
      const dh = sourceImg.naturalHeight * coverScale;
      ctx.drawImage(sourceImg, -dw / 2, -dh / 2, dw, dh);
    } else {
      ctx.drawImage(sourceImg, -targetW / 2, -targetH / 2, targetW, targetH);
    }
    ctx.restore();

    // Chroma / corner background removal or replacement
    if (toolSlug === 'background-remover' || toolSlug === 'background-changer') {
      const imgData = ctx.getImageData(0, 0, outW, outH);
      const d = imgData.data;
      // Sample top-left corner pixel as background key
      const keyR = d[0];
      const keyG = d[1];
      const keyB = d[2];
      const maxDist = bgTolerance * 2.4;

      const hex = bgColor.replace('#', '');
      const repR = parseInt(hex.substring(0, 2), 16) || 255;
      const repG = parseInt(hex.substring(2, 4), 16) || 255;
      const repB = parseInt(hex.substring(4, 6), 16) || 255;

      for (let i = 0; i < d.length; i += 4) {
        const dr = d[i] - keyR;
        const dg = d[i + 1] - keyG;
        const db = d[i + 2] - keyB;
        const dist = Math.sqrt(dr * dr + dg * dg + db * db);
        if (dist < maxDist) {
          if (toolSlug === 'background-remover') {
            d[i + 3] = 0;
          } else {
            d[i] = repR;
            d[i + 1] = repG;
            d[i + 2] = repB;
          }
        }
      }
      ctx.putImageData(imgData, 0, 0);
    }

    // Pixelate effect
    if (toolSlug === 'pixelate-image') {
      const pSize = Math.max(2, pixelSize);
      const sw = Math.max(1, Math.floor(outW / pSize));
      const sh = Math.max(1, Math.floor(outH / pSize));
      const off = document.createElement('canvas');
      off.width = sw;
      off.height = sh;
      const octx = off.getContext('2d');
      if (octx) {
        octx.drawImage(canvas, 0, 0, sw, sh);
        ctx.imageSmoothingEnabled = false;
        ctx.clearRect(0, 0, outW, outH);
        ctx.drawImage(off, 0, 0, sw, sh, 0, 0, outW, outH);
      }
    }

    const exportMime = toolSlug === 'background-remover' ? 'image/png' : format;

    const finalizeBlob = (blob: Blob | null) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      setOutputUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return url;
      });
      setOutputSize(blob.size);
    };

    if (toolSlug === 'image-size-reducer') {
      const targetBytes = targetKb * 1024;
      let q = 0.92;
      const tryCompress = () => {
        canvas.toBlob(
          (blob) => {
            if (!blob) return;
            if (blob.size > targetBytes && q > 0.15) {
              q -= 0.1;
              tryCompress();
            } else {
              finalizeBlob(blob);
            }
          },
          exportMime === 'image/png' ? 'image/jpeg' : exportMime,
          q
        );
      };
      tryCompress();
    } else {
      canvas.toBlob(finalizeBlob, exportMime, quality / 100);
    }
  }, [
    sourceImg,
    toolSlug,
    width,
    height,
    quality,
    targetKb,
    format,
    rotation,
    flipH,
    flipV,
    grayscale,
    brightness,
    contrast,
    pixelSize,
    cropPreset,
    cropZoom,
    passportPreset,
    bgColor,
    bgTolerance,
    upscaleFactor
  ]);

  const handleWidthChange = (nextW: number) => {
    setWidth(nextW);
    if (lockAspect && sourceInfo && sourceInfo.width > 0) {
      setHeight(Math.max(1, Math.round((nextW / sourceInfo.width) * sourceInfo.height)));
    }
  };

  const handleHeightChange = (nextH: number) => {
    setHeight(nextH);
    if (lockAspect && sourceInfo && sourceInfo.height > 0) {
      setWidth(Math.max(1, Math.round((nextH / sourceInfo.height) * sourceInfo.width)));
    }
  };

  const ext = format === 'image/png' || toolSlug === 'background-remover' ? 'png' : format === 'image/webp' ? 'webp' : 'jpg';

  return (
    <div className="rounded-2xl border border-[#E9EBF5] dark:border-slate-800 bg-white dark:bg-[#131736] p-5 sm:p-7">
      {!sourceImg ? (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDragging(false);
            const f = e.dataTransfer.files?.[0];
            if (f) loadFile(f);
          }}
          className={`flex flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-14 text-center transition-colors ${
            isDragging
              ? 'border-[#7C5CFC] bg-[#7C5CFC]/5'
              : 'border-[#E9EBF5] dark:border-slate-700 bg-[#F5F6FC]/70 dark:bg-[#0D0F24]'
          }`}
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#7C5CFC]/10 text-[#7C5CFC] dark:text-[#55D6E8]">
            <Upload className="h-6 w-6" />
          </span>
          <h2 className="mt-4 font-display text-lg font-bold text-[#171A3A] dark:text-white">
            Drop an Image to Start {toolName}
          </h2>
          <p className="mt-1.5 max-w-md text-xs text-[#20233F]/70 dark:text-slate-400">
            Supports JPG, JPEG, PNG, and WebP. All pixels process privately inside your browser.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <label className="cursor-pointer rounded-lg bg-[#7C5CFC] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#6A48EE]">
              <span>Select Image File</span>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="sr-only"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) loadFile(f);
                }}
              />
            </label>
            <button
              type="button"
              onClick={loadSamplePhoto}
              className="rounded-lg border border-[#E9EBF5] dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2.5 text-sm font-medium text-[#171A3A] dark:text-white hover:border-[#7C5CFC]"
            >
              Try Sample Photo
            </button>
          </div>
          {errorMsg && <p className="mt-4 text-xs font-medium text-rose-600">{errorMsg}</p>}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Controls Column */}
          <div className="space-y-5 lg:col-span-5">
            <div className="flex items-center justify-between border-b border-[#E9EBF5] dark:border-slate-800 pb-3">
              <div>
                <h2 className="font-display text-base font-bold text-[#171A3A] dark:text-white">
                  Tool Controls
                </h2>
                <p className="text-xs text-[#20233F]/65 dark:text-slate-400 truncate max-w-[220px]">
                  {sourceInfo?.name}
                </p>
              </div>
              <label className="cursor-pointer inline-flex items-center gap-1.5 rounded-lg border border-[#E9EBF5] dark:border-slate-700 px-3 py-1.5 text-xs font-medium text-[#20233F] dark:text-slate-200 hover:border-[#7C5CFC]">
                <RefreshCw className="h-3.5 w-3.5" />
                <span>Replace</span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className="sr-only"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) loadFile(f);
                  }}
                />
              </label>
            </div>

            {toolSlug === 'image-resizer' && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-[#20233F]/80 dark:text-slate-300">
                      Width (px)
                    </label>
                    <input
                      type="number"
                      min={16}
                      max={8192}
                      value={width}
                      onChange={(e) => handleWidthChange(Number(e.target.value))}
                      className="mt-1 w-full rounded-lg border border-[#E9EBF5] dark:border-slate-700 bg-[#F5F6FC] dark:bg-slate-900 px-3 py-2 font-mono text-sm text-[#171A3A] dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#20233F]/80 dark:text-slate-300">
                      Height (px)
                    </label>
                    <input
                      type="number"
                      min={16}
                      max={8192}
                      value={height}
                      onChange={(e) => handleHeightChange(Number(e.target.value))}
                      className="mt-1 w-full rounded-lg border border-[#E9EBF5] dark:border-slate-700 bg-[#F5F6FC] dark:bg-slate-900 px-3 py-2 font-mono text-sm text-[#171A3A] dark:text-white"
                    />
                  </div>
                </div>
                <label className="flex items-center gap-2 text-xs font-medium text-[#20233F] dark:text-slate-300">
                  <input
                    type="checkbox"
                    checked={lockAspect}
                    onChange={(e) => setLockAspect(e.target.checked)}
                    className="accent-[#7C5CFC]"
                  />
                  <span>Lock Aspect Ratio</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {[25, 50, 75, 100].map((pct) => (
                    <button
                      key={pct}
                      type="button"
                      onClick={() => {
                        if (!sourceInfo) return;
                        setWidth(Math.round((sourceInfo.width * pct) / 100));
                        setHeight(Math.round((sourceInfo.height * pct) / 100));
                      }}
                      className="rounded-md border border-[#E9EBF5] dark:border-slate-700 px-2.5 py-1 text-xs font-medium text-[#20233F] dark:text-slate-300 hover:border-[#7C5CFC]"
                    >
                      {pct}%
                    </button>
                  ))}
                </div>
              </div>
            )}

            {toolSlug === 'image-cropper' && (
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {(['1:1', '16:9', '4:3', 'free'] as const).map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setCropPreset(preset)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                        cropPreset === preset
                          ? 'bg-[#7C5CFC] text-white'
                          : 'border border-[#E9EBF5] dark:border-slate-700 text-[#20233F] dark:text-slate-300'
                      }`}
                    >
                      {preset === 'free' ? 'Original Ratio' : preset}
                    </button>
                  ))}
                </div>
                <div>
                  <div className="flex justify-between text-xs font-medium">
                    <span>Zoom Frame</span>
                    <span className="font-mono">{cropZoom}%</span>
                  </div>
                  <input
                    type="range"
                    min={100}
                    max={250}
                    value={cropZoom}
                    onChange={(e) => setCropZoom(Number(e.target.value))}
                    className="mt-1 w-full accent-[#7C5CFC]"
                  />
                </div>
              </div>
            )}

            {toolSlug === 'passport-photo-maker' && (
              <div className="space-y-4">
                <div>
                  <span className="block text-xs font-medium text-[#20233F]/80 dark:text-slate-300">
                    Official Dimension Preset (300 DPI)
                  </span>
                  <div className="mt-2 grid grid-cols-3 gap-2">
                    {[
                      { id: '2x2', label: '2 x 2 in' },
                      { id: '35x45', label: '35 x 45 mm' },
                      { id: '45x35', label: '45 x 35 mm' }
                    ].map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setPassportPreset(p.id as '2x2' | '35x45' | '45x35')}
                        className={`rounded-lg px-2.5 py-2 text-xs font-semibold ${
                          passportPreset === p.id
                            ? 'bg-[#7C5CFC] text-white'
                            : 'border border-[#E9EBF5] dark:border-slate-700 text-[#20233F] dark:text-slate-300'
                        }`}
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <span className="block text-xs font-medium text-[#20233F]/80 dark:text-slate-300">
                    Backdrop Color
                  </span>
                  <div className="mt-2 flex items-center gap-2">
                    {[
                      { hex: '#FFFFFF', label: 'White' },
                      { hex: '#DCEEFF', label: 'Light Blue' },
                      { hex: '#E9EBF5', label: 'Soft Gray' }
                    ].map((c) => (
                      <button
                        key={c.hex}
                        type="button"
                        onClick={() => setBgColor(c.hex)}
                        className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${
                          bgColor === c.hex
                            ? 'border-[#7C5CFC] bg-[#7C5CFC]/10 text-[#7C5CFC]'
                            : 'border-[#E9EBF5] dark:border-slate-700 text-[#20233F] dark:text-slate-300'
                        }`}
                      >
                        {c.label}
                      </button>
                    ))}
                    <input
                      type="color"
                      aria-label="Custom background color"
                      value={bgColor}
                      onChange={(e) => setBgColor(e.target.value)}
                      className="h-8 w-10 cursor-pointer rounded border border-[#E9EBF5]"
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs font-medium">
                    <span>Portrait Framing Zoom</span>
                    <span className="font-mono">{cropZoom}%</span>
                  </div>
                  <input
                    type="range"
                    min={80}
                    max={220}
                    value={cropZoom}
                    onChange={(e) => setCropZoom(Number(e.target.value))}
                    className="mt-1 w-full accent-[#7C5CFC]"
                  />
                </div>
              </div>
            )}

            {(toolSlug === 'background-remover' || toolSlug === 'background-changer') && (
              <div className="space-y-4">
                <p className="text-xs leading-relaxed text-[#20233F]/75 dark:text-slate-300">
                  Samples corner backdrop color and keys matching background pixels cleanly in browser memory. Works best on evenly lit solid or studio backdrops.
                </p>
                <div>
                  <div className="flex justify-between text-xs font-medium">
                    <span>Edge Color Tolerance</span>
                    <span className="font-mono">{bgTolerance}</span>
                  </div>
                  <input
                    type="range"
                    min={10}
                    max={110}
                    value={bgTolerance}
                    onChange={(e) => setBgTolerance(Number(e.target.value))}
                    className="mt-1 w-full accent-[#7C5CFC]"
                  />
                </div>
                {toolSlug === 'background-changer' && (
                  <div>
                    <span className="block text-xs font-medium text-[#20233F]/80 dark:text-slate-300">
                      Replacement Backdrop Color
                    </span>
                    <div className="mt-2 flex items-center gap-2">
                      {['#FFFFFF', '#DCEEFF', '#F5F6FC', '#171A3A'].map((c) => (
                        <button
                          key={c}
                          type="button"
                          onClick={() => setBgColor(c)}
                          style={{ backgroundColor: c }}
                          aria-label={`Select color ${c}`}
                          className={`h-8 w-8 rounded-lg border ${
                            bgColor === c ? 'ring-2 ring-[#7C5CFC]' : 'border-[#E9EBF5]'
                          }`}
                        />
                      ))}
                      <input
                        type="color"
                        value={bgColor}
                        onChange={(e) => setBgColor(e.target.value)}
                        className="h-8 w-10 cursor-pointer rounded border border-[#E9EBF5]"
                      />
                    </div>
                  </div>
                )}
              </div>
            )}

            {(toolSlug === 'image-rotator' || toolSlug === 'image-flipper') && (
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {[0, 90, 180, 270].map((deg) => (
                    <button
                      key={deg}
                      type="button"
                      onClick={() => setRotation(deg)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                        rotation === deg
                          ? 'bg-[#7C5CFC] text-white'
                          : 'border border-[#E9EBF5] dark:border-slate-700 text-[#20233F] dark:text-slate-300'
                      }`}
                    >
                      {deg}°
                    </button>
                  ))}
                </div>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setFlipH((v) => !v)}
                    className={`flex-1 rounded-lg border px-3 py-2 text-xs font-semibold ${
                      flipH ? 'border-[#7C5CFC] bg-[#7C5CFC]/10 text-[#7C5CFC]' : 'border-[#E9EBF5] dark:border-slate-700'
                    }`}
                  >
                    Flip Horizontal
                  </button>
                  <button
                    type="button"
                    onClick={() => setFlipV((v) => !v)}
                    className={`flex-1 rounded-lg border px-3 py-2 text-xs font-semibold ${
                      flipV ? 'border-[#7C5CFC] bg-[#7C5CFC]/10 text-[#7C5CFC]' : 'border-[#E9EBF5] dark:border-slate-700'
                    }`}
                  >
                    Flip Vertical
                  </button>
                </div>
              </div>
            )}

            {toolSlug === 'black-and-white-converter' && (
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs font-medium">
                    <span>Brightness</span>
                    <span className="font-mono">{brightness}%</span>
                  </div>
                  <input
                    type="range"
                    min={50}
                    max={150}
                    value={brightness}
                    onChange={(e) => setBrightness(Number(e.target.value))}
                    className="mt-1 w-full accent-[#7C5CFC]"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs font-medium">
                    <span>Contrast</span>
                    <span className="font-mono">{contrast}%</span>
                  </div>
                  <input
                    type="range"
                    min={50}
                    max={180}
                    value={contrast}
                    onChange={(e) => setContrast(Number(e.target.value))}
                    className="mt-1 w-full accent-[#7C5CFC]"
                  />
                </div>
              </div>
            )}

            {toolSlug === 'pixelate-image' && (
              <div>
                <div className="flex justify-between text-xs font-medium">
                  <span>Mosaic Block Size</span>
                  <span className="font-mono">{pixelSize} px</span>
                </div>
                <input
                  type="range"
                  min={4}
                  max={48}
                  value={pixelSize}
                  onChange={(e) => setPixelSize(Number(e.target.value))}
                  className="mt-1 w-full accent-[#7C5CFC]"
                />
              </div>
            )}

            {toolSlug === 'image-upscaler' && (
              <div className="flex gap-3">
                {([2, 3] as const).map((factor) => (
                  <button
                    key={factor}
                    type="button"
                    onClick={() => setUpscaleFactor(factor)}
                    className={`flex-1 rounded-lg py-2 text-xs font-semibold ${
                      upscaleFactor === factor
                        ? 'bg-[#7C5CFC] text-white'
                        : 'border border-[#E9EBF5] dark:border-slate-700 text-[#20233F] dark:text-slate-300'
                    }`}
                  >
                    Upscale {factor}x
                  </button>
                ))}
              </div>
            )}

            {toolSlug === 'image-size-reducer' && (
              <div>
                <label className="block text-xs font-medium text-[#20233F]/80 dark:text-slate-300">
                  Target Maximum Size (KB)
                </label>
                <input
                  type="number"
                  min={15}
                  max={5000}
                  value={targetKb}
                  onChange={(e) => setTargetKb(Math.max(15, Number(e.target.value)))}
                  className="mt-1 w-full rounded-lg border border-[#E9EBF5] dark:border-slate-700 bg-[#F5F6FC] dark:bg-slate-900 px-3 py-2 font-mono text-sm text-[#171A3A] dark:text-white"
                />
              </div>
            )}

            {toolSlug === 'image-metadata-viewer' && sourceInfo && (
              <div className="rounded-xl border border-[#E9EBF5] dark:border-slate-800 bg-[#F5F6FC] dark:bg-[#0D0F24] p-4">
                <h3 className="text-xs font-semibold text-[#171A3A] dark:text-white">
                  File Inspection Summary
                </h3>
                <dl className="mt-3 space-y-2 text-xs">
                  <div className="flex justify-between">
                    <dt className="text-[#20233F]/65 dark:text-slate-400">MIME Type</dt>
                    <dd className="font-mono text-[#171A3A] dark:text-white">{sourceInfo.type}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-[#20233F]/65 dark:text-slate-400">Dimensions</dt>
                    <dd className="font-mono text-[#171A3A] dark:text-white">
                      {sourceInfo.width} x {sourceInfo.height} px
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-[#20233F]/65 dark:text-slate-400">Megapixels</dt>
                    <dd className="font-mono text-[#171A3A] dark:text-white">
                      {((sourceInfo.width * sourceInfo.height) / 1000000).toFixed(2)} MP
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-[#20233F]/65 dark:text-slate-400">File Weight</dt>
                    <dd className="font-mono text-[#171A3A] dark:text-white">
                      {formatBytes(sourceInfo.size)}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-[#20233F]/65 dark:text-slate-400">Last Modified</dt>
                    <dd className="font-mono text-[#171A3A] dark:text-white">
                      {new Date(sourceInfo.lastModified).toLocaleDateString()}
                    </dd>
                  </div>
                </dl>
              </div>
            )}

            {/* Format & Quality Export Settings */}
            {toolSlug !== 'background-remover' && (
              <div className="space-y-3 border-t border-[#E9EBF5] dark:border-slate-800 pt-4">
                <div>
                  <label className="block text-xs font-medium text-[#20233F]/80 dark:text-slate-300">
                    Output Format
                  </label>
                  <div className="mt-1.5 grid grid-cols-3 gap-2">
                    {[
                      { mime: 'image/jpeg', label: 'JPG' },
                      { mime: 'image/png', label: 'PNG' },
                      { mime: 'image/webp', label: 'WebP' }
                    ].map((opt) => (
                      <button
                        key={opt.mime}
                        type="button"
                        onClick={() => setFormat(opt.mime as 'image/jpeg' | 'image/png' | 'image/webp')}
                        className={`rounded-lg py-1.5 text-xs font-semibold ${
                          format === opt.mime
                            ? 'bg-[#171A3A] text-white dark:bg-[#55D6E8] dark:text-[#171A3A]'
                            : 'border border-[#E9EBF5] dark:border-slate-700 text-[#20233F] dark:text-slate-300'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {format !== 'image/png' && toolSlug !== 'image-size-reducer' && (
                  <div>
                    <div className="flex justify-between text-xs font-medium">
                      <span>Quality</span>
                      <span className="font-mono">{quality}%</span>
                    </div>
                    <input
                      type="range"
                      min={15}
                      max={100}
                      value={quality}
                      onChange={(e) => setQuality(Number(e.target.value))}
                      className="mt-1 w-full accent-[#7C5CFC]"
                    />
                  </div>
                )}
              </div>
            )}

            {/* Metrics & Download */}
            <div className="rounded-xl border border-[#E9EBF5] dark:border-slate-800 bg-[#F5F6FC] dark:bg-[#0D0F24] p-4">
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="text-[#20233F]/60 dark:text-slate-400">Original</span>
                  <div className="mt-0.5 font-mono font-semibold text-[#171A3A] dark:text-white">
                    {sourceInfo ? `${sourceInfo.width}×${sourceInfo.height} · ${formatBytes(sourceInfo.size)}` : '-'}
                  </div>
                </div>
                <div>
                  <span className="text-[#20233F]/60 dark:text-slate-400">Processed</span>
                  <div className="mt-0.5 font-mono font-semibold text-[#7C5CFC] dark:text-[#55D6E8]">
                    {outputDims.w}×{outputDims.h} · {formatBytes(outputSize)}
                  </div>
                </div>
              </div>

              {outputUrl && (
                <a
                  href={outputUrl}
                  download={`combo-editor-${toolSlug}.${ext}`}
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#7C5CFC] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#6A48EE]"
                >
                  <Download className="h-4 w-4" />
                  <span>Download {ext.toUpperCase()}</span>
                </a>
              )}
            </div>
          </div>

          {/* Live Preview Canvas */}
          <div className="flex flex-col lg:col-span-7">
            <div className="mb-2 flex items-center justify-between text-xs text-[#20233F]/65 dark:text-slate-400">
              <span>Live Processed Preview</span>
              <span className="font-mono">
                {outputDims.w} × {outputDims.h} px
              </span>
            </div>
            <div className="flex flex-1 items-center justify-center overflow-hidden rounded-xl border border-[#E9EBF5] dark:border-slate-800 bg-[repeating-conic-gradient(#E9EBF5_0%_25%,#F5F6FC_0%_50%)] dark:bg-[repeating-conic-gradient(#1E293B_0%_25%,#0F172A_0%_50%)] [background-size:20px_20px] p-4 min-h-[340px]">
              <canvas
                ref={canvasRef}
                className="max-h-[460px] max-w-full rounded shadow-sm object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
