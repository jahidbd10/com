import { CategoryInfo, ToolDefinition } from '../types/combo';

export const CATEGORIES: Record<'photo' | 'cv' | 'pdf', CategoryInfo> = {
  photo: {
    id: 'photo',
    slug: 'photo-tools',
    title: 'Photo & Image Tools',
    shortTitle: 'Photo Tools',
    tagline: 'Resize, crop, compress, remove backgrounds, and format passport photos in your browser.',
    description:
      'Fast client-side image editing powered by Canvas pixel pipelines. Process JPG, PNG, and WebP files locally without uploading private photos.',
    longIntro:
      'Combo Editor Photo Tools give photographers, designers, online sellers, and everyday visitors a crisp browser-based toolkit for image optimization and preparation. Whether you are preparing product shots for an e-commerce store, shrinking hero photos for faster page loads, or formatting a compliant 2x2 inch or 35x45 mm passport portrait, every pixel transformation runs directly inside your browser memory.',
    highlights: [
      'Local HTML5 Canvas processing keeps personal portraits and client assets on your device',
      'Exact dimension presets for web thumbnails, social headers, and official passport sizes',
      'Instant side-by-side size savings and live preview before downloading',
      'Lossless and tunable quality exports in JPG, PNG, and WebP formats'
    ],
    privacyGuarantee:
      'All photo resizing, cropping, filtering, compression, and background adjustments happen locally in your browser. Zero image bytes are uploaded to external servers.',
    faqs: [
      {
        question: 'Do my photos leave my device when using Combo Editor?',
        answer:
          'No. Every photo tool runs inside your browser using HTML5 Canvas and Web APIs. Your photos never touch a remote server.'
      },
      {
        question: 'Which image formats are supported?',
        answer:
          'All major Photo Tools support JPG, JPEG, PNG, and WebP inputs and exports, with transparent PNG support where applicable.'
      },
      {
        question: 'What passport photo dimensions are available?',
        answer:
          'Our Passport Photo Maker includes 2 x 2 inches (US/India), 35 x 45 mm (UK/EU/Schengen), and 45 x 35 mm presets with white, light blue, and custom backgrounds.'
      }
    ]
  },
  cv: {
    id: 'cv',
    slug: 'cv-tools',
    title: 'CV & Career Tools',
    shortTitle: 'CV & Career',
    tagline: 'Build ATS-friendly resumes, cover letters, summaries, and keyword checks without sign-up.',
    description:
      'Structured resume templates, live multi-page preview, drag-and-drop section ordering, JSON backup, and honest ATS readiness analysis.',
    longIntro:
      'Crafting a job-ready resume requires clean typography, scannable hierarchy, and machine-readable structure. Combo Editor CV & Career Tools combine an interactive live resume builder with 12 original layouts, cover letter drafting, bullet point refinement, and an honest ATS Resume Checker designed around real hiring workflows—without paywalls blocking your export.',
    highlights: [
      '12 original single-column and editorial resume templates engineered for clean print breaks',
      'Drag-and-drop section reordering plus JSON export and import for long-term backups',
      'Print-ready PDF export using browser print styling that avoids overlapping text or clipped margins',
      'Transparent ATS Resume Checker explaining keyword match estimates without false guarantees'
    ],
    privacyGuarantee:
      'Your resume history, contact details, and cover letters stay inside your browser local storage and can be exported as JSON or printed to PDF anytime.',
    faqs: [
      {
        question: 'Do I need an account to export my resume?',
        answer:
          'No. You can build, reorder, preview across 12 templates, export JSON backups, and print/save to PDF without creating an account.'
      },
      {
        question: 'Does the ATS Resume Checker guarantee I will pass an employer ATS?',
        answer:
          'No tool can guarantee employer ATS outcomes because every company configures its own screening rules. Our checker provides a transparent estimate based on formatting clarity, standard headings, and job description keyword overlap.'
      },
      {
        question: 'Can I save my resume draft and continue editing later?',
        answer:
          'Yes. Drafts save automatically in your browser local storage, and you can also download a portable JSON file to restore on any device.'
      }
    ]
  },
  pdf: {
    id: 'pdf',
    slug: 'pdf-tools',
    title: 'PDF & Document Tools',
    shortTitle: 'PDF Tools',
    tagline: 'Merge, split, rotate, watermark, number, and convert PDFs directly in your browser.',
    description:
      'Powered by client-side pdf-lib document assembly. Combine contracts, extract pages, convert JPG/PNG to PDF, and inspect metadata privately.',
    longIntro:
      'Combo Editor PDF & Document Tools handle everyday document workflows right inside your browser tab. Built on standard PDF object manipulation via pdf-lib and Canvas rendering, you can merge multi-file packets, split page ranges, remove unwanted pages, apply clean page numbers or text watermarks, and inspect internal document metadata without uploading sensitive agreements.',
    highlights: [
      'True client-side PDF assembly and modification via pdf-lib with instant binary download',
      'Flexible page range selection for splitting, extracting, rotating, and removing pages',
      'Convert JPG and PNG images into clean multi-page A4 or Fit-to-Image PDF documents',
      'Honest notes on browser limitations for complex Office formatting and password encryption'
    ],
    privacyGuarantee:
      'Financial statements, legal drafts, and personal documents are processed directly inside browser memory via pdf-lib. Nothing is transmitted over the network.',
    faqs: [
      {
        question: 'Is there a file count limit when merging PDFs?',
        answer:
          'There is no artificial server limit. Practical size depends on your device memory—most modern laptops and phones handle tens of megabytes smoothly.'
      },
      {
        question: 'Why do some Word-to-PDF or PDF-to-Word conversions note formatting limits?',
        answer:
          'Browser-based conversion parses text and basic layout structures cleanly, but complex multi-column Word styles, embedded macros, or proprietary fonts may shift slightly compared to desktop Office.'
      },
      {
        question: 'Can I inspect and clear PDF metadata?',
        answer:
          'Yes. Our PDF Metadata Viewer reads title, author, subject, creator, producer, and page count locally so you know what properties are embedded.'
      }
    ]
  }
};

const makePhotoTool = (
  slug: string,
  name: string,
  shortDescription: string,
  iconName: string,
  opts: Partial<ToolDefinition> = {}
): ToolDefinition => ({
  id: `photo-${slug}`,
  slug,
  category: 'photo',
  name,
  shortDescription,
  intro: `${name} on Combo Editor lets you process images instantly inside your browser with crisp visual feedback and zero account walls.`,
  howItWorks: `Select or drop a JPG, PNG, or WebP file into the workspace, fine-tune the controls in real time, inspect the live preview and file size delta, and export your final image.`,
  steps: [
    'Drag and drop your image file or click to browse from your device.',
    `Adjust the ${name.toLowerCase()} parameters using the interactive controls.`,
    'Compare the updated dimensions, file weight, and visual preview.',
    'Click Download to save the processed image directly to your device.'
  ],
  supportedFormats: ['JPG / JPEG', 'PNG', 'WebP'],
  features: [
    'Instant client-side Canvas rendering',
    'Live visual preview and output file size estimate',
    'Zero watermarks and no sign-up required',
    'Supports desktop and mobile touch workflows'
  ],
  practicalExample: `Ideal for preparing crisp product thumbnails, social posts, portfolio images, and email attachments without opening heavy desktop software.`,
  privacyNote: 'Your image stays strictly in browser memory and is never uploaded to any server.',
  limitations: 'Browser Canvas limits maximum single-image dimensions depending on device GPU memory (typically up to 8192 x 8192 px).',
  faqs: [
    {
      question: `Is ${name} free to use?`,
      answer: `Yes, ${name} is completely free and runs locally in your browser without watermarks.`
    },
    {
      question: 'Will my original file be overwritten?',
      answer: 'No. Combo Editor creates a fresh processed copy when you click Download, leaving your original file untouched.'
    }
  ],
  relatedSlugs: ['image-resizer', 'image-compressor', 'image-format-converter'],
  iconName,
  ...opts
});

const makeCvTool = (
  slug: string,
  name: string,
  shortDescription: string,
  iconName: string,
  opts: Partial<ToolDefinition> = {}
): ToolDefinition => ({
  id: `cv-${slug}`,
  slug,
  category: 'cv',
  name,
  shortDescription,
  intro: `${name} helps job seekers structure clear, recruiter-ready application materials directly in the browser with instant live previews.`,
  howItWorks: `Enter or paste your career details, pick a clean structure or template, review live formatting and keyword feedback, and export print-ready PDF or portable JSON.`,
  steps: [
    'Fill in your target role, experience highlights, or paste existing resume text.',
    'Choose a template or customization option suited to your industry.',
    'Review the live preview for readability, spacing, and keyword balance.',
    'Export to print-ready PDF, copy formatted text, or save a JSON backup.'
  ],
  supportedFormats: ['PDF (Print Export)', 'JSON Backup', 'Plain Text'],
  features: [
    'Clean typographic hierarchy engineered for human and ATS readability',
    'Auto-saved browser drafts with zero account requirement',
    'Consistent page-break spacing for multi-page documents',
    'Portable JSON import and export'
  ],
  practicalExample: `Useful when tailoring your application for a specific job posting and checking alignment before submitting on company career portals.`,
  privacyNote: 'Your personal contact details and work history remain in your browser storage only.',
  limitations: 'ATS score estimates reflect common structural heuristics and keyword overlap; individual employer ATS software rules vary.',
  faqs: [
    {
      question: `Can I use ${name} without signing up?`,
      answer: 'Yes. Every CV & Career tool is available immediately with local draft saving.'
    },
    {
      question: 'How should I save my resume as a PDF?',
      answer: 'Use the Export Print-Ready PDF action and select "Save as PDF" in your browser print dialog with margins set to None or Default.'
    }
  ],
  relatedSlugs: ['resume-builder', 'ats-resume-checker', 'cover-letter-builder'],
  iconName,
  ...opts
});

const makePdfTool = (
  slug: string,
  name: string,
  shortDescription: string,
  iconName: string,
  opts: Partial<ToolDefinition> = {}
): ToolDefinition => ({
  id: `pdf-${slug}`,
  slug,
  category: 'pdf',
  name,
  shortDescription,
  intro: `${name} performs clean browser-based PDF operations powered by pdf-lib so you can organize and update documents quickly without uploading private files.`,
  howItWorks: `Load one or more PDF or image files from your device, configure page selection, rotation, or overlay options, and download the rebuilt PDF binary immediately.`,
  steps: [
    'Select or drop your PDF or image files into the tool dropzone.',
    'Configure page ranges, ordering, watermark text, or layout settings.',
    'Click Process Document to assemble the output locally with pdf-lib.',
    'Download your newly generated PDF file.'
  ],
  supportedFormats: ['PDF', 'JPG / PNG (for conversion)'],
  features: [
    'True client-side PDF binary assembly via pdf-lib',
    'No file upload wait times for standard documents',
    'Preserves vector sharpness on untouched pages',
    'Zero server retention of confidential records'
  ],
  practicalExample: `Designed for combining invoices, extracting signed pages from contracts, rotating scanned pages, or turning receipt photos into a single PDF.`,
  privacyNote: 'Document assembly happens locally inside your browser tab; no PDF files are sent to external servers.',
  limitations: 'Browser-side tools cannot crack unknown PDF passwords, and complex desktop Word-to-PDF layout fidelity is best-effort for text/heading structures.',
  faqs: [
    {
      question: `Does ${name} add a Combo Editor watermark?`,
      answer: 'No. Your exported PDF contains only the pages and edits you explicitly requested.'
    },
    {
      question: 'Are encrypted PDFs supported?',
      answer: 'Password-protected PDFs require the authorized password before pages can be read or modified in the browser.'
    }
  ],
  relatedSlugs: ['pdf-merger', 'pdf-splitter', 'jpg-to-pdf'],
  iconName,
  ...opts
});

export const TOOLS_CATALOG: ToolDefinition[] = [
  // PHOTO TOOLS (14)
  makePhotoTool('image-resizer', 'Image Resizer', 'Resize images to exact pixel dimensions or percentage scale with aspect lock.', 'Maximize2', { isPopular: true }),
  makePhotoTool('image-cropper', 'Image Cropper', 'Crop images using aspect ratio presets (1:1, 16:9, 4:3) or custom frame coordinates.', 'Crop', { isPopular: true }),
  makePhotoTool('image-compressor', 'Image Compressor', 'Reduce JPG and WebP file size with an interactive quality slider and live KB preview.', 'Minimize2', { isPopular: true }),
  makePhotoTool('image-format-converter', 'Image Format Converter', 'Convert smoothly between JPG, PNG, and WebP formats directly in your browser.', 'RefreshCw'),
  makePhotoTool('background-remover', 'Background Remover', 'Isolate subjects with adjustable color-key and edge tolerance transparency masking.', 'Eraser', { isPopular: true }),
  makePhotoTool('background-changer', 'Background Changer', 'Replace transparent or keyed backgrounds with solid studio colors or custom tints.', 'Palette', { isNew: true }),
  makePhotoTool('passport-photo-maker', 'Passport Photo Maker', 'Create 2x2 in, 35x45 mm, and 45x35 mm ID photos with white, blue, or custom backdrops.', 'UserCheck', { isPopular: true }),
  makePhotoTool('image-rotator', 'Image Rotator', 'Rotate images by 90°, 180°, 270°, or any custom angle with clean framing.', 'RotateCw'),
  makePhotoTool('image-flipper', 'Image Flipper', 'Mirror images horizontally or vertically with instant pixel-accurate preview.', 'FlipHorizontal'),
  makePhotoTool('image-size-reducer', 'Image Size Reducer', 'Target a specific maximum KB file weight automatically via iterative quality tuning.', 'Gauge', { isNew: true }),
  makePhotoTool('black-and-white-converter', 'Black & White Converter', 'Convert photos to balanced grayscale with adjustable contrast and brightness.', 'Contrast'),
  makePhotoTool('pixelate-image', 'Pixelate Image', 'Apply controllable mosaic pixelation to protect privacy or create retro art.', 'Grid'),
  makePhotoTool('image-metadata-viewer', 'Image Metadata Viewer', 'Inspect image dimensions, MIME type, color depth, aspect ratio, and file weight.', 'Info'),
  makePhotoTool('image-upscaler', 'Image Upscaler', 'Upscale images 2x or 3x using crisp Lanczos-grade Canvas smoothing and sharpening.', 'ZoomIn', { isNew: true }),

  // CV & CAREER TOOLS (10)
  makeCvTool('resume-builder', 'Resume Builder', 'Build a multi-section resume with live preview, drag-and-drop ordering, and 12 templates.', 'FileText', { isPopular: true }),
  makeCvTool('ats-friendly-resume-builder', 'ATS-Friendly Resume Builder', 'Clean single-column structure optimized for reliable Applicant Tracking System parsing.', 'CheckSquare', { isPopular: true }),
  makeCvTool('cover-letter-builder', 'Cover Letter Builder', 'Draft tailored cover letters with structured opening, body, and sign-off blocks.', 'Mail'),
  makeCvTool('professional-resume-templates', 'Professional Resume Templates', 'Preview and launch 12 original editorial, executive, and technical CV layouts.', 'LayoutTemplate', { isPopular: true }),
  makeCvTool('resume-summary-generator', 'Resume Summary Generator', 'Generate tailored 3-sentence career summaries from your role, years, and top skills.', 'AlignLeft'),
  makeCvTool('skills-suggestions', 'Skills Suggestions', 'Discover role-aligned technical and core competencies for your target job title.', 'ListChecks'),
  makeCvTool('experience-bullet-enhancer', 'Experience Bullet Enhancer', 'Transform passive job duties into action-verb, metric-oriented resume bullets.', 'TrendingUp', { isNew: true }),
  makeCvTool('job-description-writer', 'Job Description Writer', 'Draft structured role descriptions with responsibilities and required qualifications.', 'Briefcase'),
  makeCvTool('ats-resume-checker', 'ATS Resume Checker', 'Compare your resume against a job description for keyword overlap and structure checks.', 'ScanSearch', { isPopular: true }),
  makeCvTool('resume-checklist', 'Resume Checklist', 'Interactive pre-submission audit covering formatting, clarity, metrics, and links.', 'ClipboardCheck', { isNew: true }),

  // PDF & DOCUMENT TOOLS (21)
  makePdfTool('pdf-merger', 'PDF Merger', 'Combine multiple PDF documents into a single ordered file in seconds.', 'Files', { isPopular: true }),
  makePdfTool('pdf-splitter', 'PDF Splitter', 'Split a multi-page PDF by custom page ranges into separate downloadable files.', 'Scissors', { isPopular: true }),
  makePdfTool('pdf-page-organizer', 'PDF Page Organizer', 'Reorder, duplicate, or delete individual pages visually before exporting.', 'LayoutGrid', { isNew: true }),
  makePdfTool('pdf-page-extractor', 'PDF Page Extractor', 'Extract specific page numbers (e.g. 1, 3-5) into a clean standalone PDF.', 'FileOutput'),
  makePdfTool('pdf-page-remover', 'PDF Page Remover', 'Delete unwanted blank or outdated pages from any PDF document.', 'Trash2'),
  makePdfTool('pdf-rotator', 'PDF Rotator', 'Rotate all pages or selected pages by 90°, 180°, or 270° permanently.', 'RotateCw'),
  makePdfTool('pdf-compressor', 'PDF Compressor', 'Re-pack PDF object streams and strip redundant metadata to trim file size.', 'Minimize2', { isPopular: true }),
  makePdfTool('jpg-to-pdf', 'JPG to PDF', 'Convert one or multiple JPG photos into a single print-ready PDF document.', 'Image', { isPopular: true }),
  makePdfTool('png-to-pdf', 'PNG to PDF', 'Assemble crisp PNG graphics and screenshots into a multi-page PDF.', 'FileImage'),
  makePdfTool('pdf-to-jpg', 'PDF to JPG', 'Render PDF pages or embedded snapshots into downloadable JPG image files.', 'Camera'),
  makePdfTool('pdf-to-png', 'PDF to PNG', 'Export crisp lossless PNG previews from PDF documents in your browser.', 'Layers'),
  makePdfTool('word-to-pdf', 'Word to PDF', 'Convert clean text or .txt/.docx-extracted content into formatted PDF pages.', 'FileType'),
  makePdfTool('pdf-to-word', 'PDF to Word', 'Extract readable text structure from PDFs into an editable .doc/.txt export.', 'FileSpreadsheet'),
  makePdfTool('pdf-watermark', 'PDF Watermark', 'Stamp diagonal text watermarks across every page with custom opacity and color.', 'Stamp'),
  makePdfTool('pdf-page-numbering', 'PDF Page Numbering', 'Add clean footer page numbers (e.g. Page 1 of 10) across your entire PDF.', 'Hash'),
  makePdfTool('pdf-annotation', 'PDF Annotation', 'Place structured review notes and callout labels onto PDF document pages.', 'Highlighter', { isNew: true }),
  makePdfTool('pdf-metadata-viewer', 'PDF Metadata Viewer', 'Read embedded PDF title, author, creator, page count, and creation timestamps.', 'FileSearch'),
  makePdfTool('add-text-to-pdf', 'Add Text to PDF', 'Insert custom text lines at exact page coordinates inside any PDF.', 'Type'),
  makePdfTool('add-images-to-pdf', 'Add Images to PDF', 'Stamp signatures, logos, or photos directly onto a selected PDF page.', 'ImagePlus'),
  makePdfTool('password-protect-pdf', 'Password Protect PDF', 'Inspect encryption status and prepare access metadata or lock policies for PDFs.', 'Lock'),
  makePdfTool('unlock-pdf', 'Unlock PDF', 'Remove restrictions from PDFs when you hold the authorized owner permission.', 'Unlock')
];

export const getToolBySlug = (slug: string): ToolDefinition | undefined =>
  TOOLS_CATALOG.find((t) => t.slug === slug);

export const getToolsByCategory = (category: 'photo' | 'cv' | 'pdf'): ToolDefinition[] =>
  TOOLS_CATALOG.filter((t) => t.category === category);
