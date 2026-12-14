import { BlogArticle } from '../types/combo';

const PHOTO_IMG = '/src/assets/images/blog_photo_resize_1797275693009.jpg';
const CV_IMG = '/src/assets/images/blog_resume_career_1797275692777.jpg';
const PDF_IMG = '/src/assets/images/blog_pdf_workflow_1797275695167.jpg';

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'blog-1',
    slug: 'how-to-resize-an-image-without-losing-quality',
    category: 'photo',
    categoryLabel: 'Photo Tools',
    title: 'How to Resize an Image Without Losing Quality',
    seoTitle: 'How to Resize an Image Without Losing Quality | Combo Editor',
    metaDescription: 'Learn practical techniques for resizing photos cleanly using aspect ratio lock, pixel math, and modern export formats.',
    excerpt: 'Preserve crisp edges and accurate proportions when scaling photographs for websites, email, or print.',
    publishedAt: '2026-12-02',
    readTime: '5 min read',
    author: 'Combo Editor Editorial',
    imageUrl: PHOTO_IMG,
    imageAlt: 'Photographer inspecting calibrated digital landscape prints on a studio monitor',
    relatedToolSlugs: ['image-resizer', 'image-upscaler', 'image-compressor'],
    status: 'published',
    sections: [
      {
        heading: 'Why Images Lose Sharpness During Resizing',
        body: [
          'Every digital photograph consists of a fixed grid of pixels. When you stretch a small 600-pixel thumbnail up to 2400 pixels, the software has to invent new pixel values between the original samples, which often creates blur or jagged diagonals.',
          'Downscaling is far cleaner because pixels are averaged rather than invented—yet careless aspect-ratio stretching still distorts faces and product shapes. Always lock proportions before adjusting width or height.'
        ]
      },
      {
        heading: 'Step-by-Step Clean Resizing Workflow',
        body: [
          'Start with the highest-resolution original file you have. Open Combo Editor Image Resizer, keep Aspect Ratio Lock enabled, and enter only your target width (for example, 1200 px for blog hero imagery or 800 px for store product cards).',
          'Export to WebP or high-quality JPG (85%–90%) for photography, or PNG when crisp text and transparent graphics are present.'
        ]
      }
    ]
  },
  {
    id: 'blog-2',
    slug: 'how-to-compress-images-for-websites',
    category: 'photo',
    categoryLabel: 'Photo Tools',
    title: 'How to Compress Images for Websites',
    seoTitle: 'How to Compress Images for Websites Faster | Combo Editor',
    metaDescription: 'Cut image file sizes by 60–80% without visible artifacts to improve Core Web Vitals and mobile page speed.',
    excerpt: 'Balance visual clarity against kilobyte weight so pages render quickly on mobile networks.',
    publishedAt: '2026-12-01',
    readTime: '4 min read',
    author: 'Combo Editor Editorial',
    imageUrl: PHOTO_IMG,
    imageAlt: 'Studio monitor displaying pixel resolution grid and photographic print comparison',
    relatedToolSlugs: ['image-compressor', 'image-size-reducer', 'image-format-converter'],
    status: 'published',
    sections: [
      {
        heading: 'Pick the Right Dimensions Before Compressing',
        body: [
          'Compressing a 4000-pixel camera original only goes so far. Resize the image to the actual display width of your layout first—most web containers never exceed 1600 pixels wide.',
          'Once resized, run the image through Combo Editor Image Compressor and compare 75%, 82%, and 90% quality outputs side by side.'
        ]
      },
      {
        heading: 'When to Switch to WebP',
        body: [
          'WebP delivers roughly 25% to 35% smaller files than comparable JPG exports while supporting alpha transparency. All modern browsers support WebP reliably.'
        ]
      }
    ]
  },
  {
    id: 'blog-3',
    slug: 'how-to-remove-an-image-background',
    category: 'photo',
    categoryLabel: 'Photo Tools',
    title: 'How to Remove an Image Background Cleanly',
    seoTitle: 'How to Remove an Image Background in Browser | Combo Editor',
    metaDescription: 'Create clean transparent PNG cutouts for product listings, avatars, and presentations directly in your browser.',
    excerpt: 'Isolate products and portraits cleanly onto transparent backgrounds for e-commerce and design.',
    publishedAt: '2026-11-28',
    readTime: '5 min read',
    author: 'Combo Editor Editorial',
    imageUrl: PHOTO_IMG,
    imageAlt: 'Photographer reviewing image edge clarity on a calibrated workstation',
    relatedToolSlugs: ['background-remover', 'background-changer', 'image-format-converter'],
    status: 'published',
    sections: [
      {
        heading: 'Preparing Photos for Clean Subject Extraction',
        body: [
          'High contrast between your subject and the backdrop produces the cleanest edge cutouts. Even lighting without harsh cast shadows prevents halo artifacts around hair or product edges.'
        ]
      },
      {
        heading: 'Exporting as Transparent PNG',
        body: [
          'JPG files cannot store transparency—any transparent pixels turn solid white or black. Always download cutouts as PNG or WebP when placing them over colored slides or product cards.'
        ]
      }
    ]
  },
  {
    id: 'blog-4',
    slug: 'how-to-create-passport-size-photos-online',
    category: 'photo',
    categoryLabel: 'Photo Tools',
    title: 'How to Create Passport Size Photos Online',
    seoTitle: 'How to Create Passport Size Photos Online (2x2 & 35x45 mm)',
    metaDescription: 'Format compliant 2x2 inch and 35x45 mm passport photos with proper lighting, neutral expression, and clean backgrounds.',
    excerpt: 'Understand official 2x2 inch and 35x45 mm dimensions, head framing, and backdrop color rules.',
    publishedAt: '2026-11-25',
    readTime: '6 min read',
    author: 'Combo Editor Editorial',
    imageUrl: PHOTO_IMG,
    imageAlt: 'Digital photography workstation prepared for portrait framing',
    relatedToolSlugs: ['passport-photo-maker', 'background-changer', 'image-cropper'],
    status: 'published',
    sections: [
      {
        heading: 'Standard Global Passport Dimensions',
        body: [
          'United States and Indian passport applications commonly require 2 x 2 inches (600 x 600 px at 300 DPI). United Kingdom, European Union, and Schengen visas typically require 35 x 45 mm (413 x 531 px at 300 DPI).',
          'Always verify whether your issuing authority mandates a pure white or off-white/light blue backdrop before printing.'
        ]
      }
    ]
  },
  {
    id: 'blog-5',
    slug: 'jpg-vs-png-vs-webp',
    category: 'photo',
    categoryLabel: 'Photo Tools',
    title: 'JPG vs PNG vs WebP: Which Format Should You Use?',
    seoTitle: 'JPG vs PNG vs WebP Comparison Guide | Combo Editor',
    metaDescription: 'Compare file sizes, compression methods, and transparency support across JPG, PNG, and WebP.',
    excerpt: 'Choose the best image format for photography, crisp interface screenshots, and web speed.',
    publishedAt: '2026-11-22',
    readTime: '4 min read',
    author: 'Combo Editor Editorial',
    imageUrl: PHOTO_IMG,
    imageAlt: 'Color calibration display comparing image file compression details',
    relatedToolSlugs: ['image-format-converter', 'image-compressor', 'image-metadata-viewer'],
    status: 'published',
    sections: [
      {
        heading: 'Matching Format to Subject Matter',
        body: [
          'Use JPG for compatibility with legacy print labs and photographic email attachments. Use PNG when you need lossless edges for logos, UI screenshots, or transparent cutouts. Use WebP for web pages where small payload size directly improves loading speed.'
        ]
      }
    ]
  },
  {
    id: 'blog-6',
    slug: 'how-to-change-an-image-background',
    category: 'photo',
    categoryLabel: 'Photo Tools',
    title: 'How to Change an Image Background for Studio Consistency',
    seoTitle: 'How to Change an Image Background Online | Combo Editor',
    metaDescription: 'Swap distracting photo backgrounds for clean white, soft gray, or brand-matched colors in seconds.',
    excerpt: 'Unify product listings and team headshots with clean studio background replacements.',
    publishedAt: '2026-11-19',
    readTime: '4 min read',
    author: 'Combo Editor Editorial',
    imageUrl: PHOTO_IMG,
    imageAlt: 'Clean studio workflow showing layered portrait and product framing',
    relatedToolSlugs: ['background-changer', 'background-remover', 'passport-photo-maker'],
    status: 'published',
    sections: [
      {
        heading: 'Matching Lighting to Your New Backdrop',
        body: [
          'When replacing a dark room backdrop with pure white or light blue, keep edge tolerance balanced so natural hair and clothing edges transition smoothly without harsh cutouts.'
        ]
      }
    ]
  },
  {
    id: 'blog-7',
    slug: 'how-to-create-a-professional-resume',
    category: 'cv',
    categoryLabel: 'CV & Career',
    title: 'How to Create a Professional Resume That Stands Out',
    seoTitle: 'How to Create a Professional Resume | Combo Editor',
    metaDescription: 'Structure your contact header, summary, work history, and skills into a scannable layout recruiters finish reading.',
    excerpt: 'Organize sections clearly so hiring managers grasp your value within the first ten seconds.',
    publishedAt: '2026-12-03',
    readTime: '6 min read',
    author: 'Combo Editor Editorial',
    imageUrl: CV_IMG,
    imageAlt: 'Minimalist printed resume layouts arranged beside a matte pen on light stone',
    relatedToolSlugs: ['resume-builder', 'professional-resume-templates', 'resume-checklist'],
    status: 'published',
    sections: [
      {
        heading: 'Lead With Clarity Rather Than Decoration',
        body: [
          'Recruiters scan top-to-bottom for role title, recent employers, measurable outcomes, and relevant skills. Clean typography, generous margins, and consistent date alignment outperform crowded multi-color graphics every time.'
        ]
      }
    ]
  },
  {
    id: 'blog-8',
    slug: 'how-to-build-an-ats-friendly-resume',
    category: 'cv',
    categoryLabel: 'CV & Career',
    title: 'How to Build an ATS-Friendly Resume',
    seoTitle: 'How to Build an ATS-Friendly Resume | Combo Editor',
    metaDescription: 'Avoid parsing errors in Applicant Tracking Systems with standard headings, clean fonts, and targeted keywords.',
    excerpt: 'Keep section headers predictable and text selectable so automated parsers read every detail accurately.',
    publishedAt: '2026-11-30',
    readTime: '6 min read',
    author: 'Combo Editor Editorial',
    imageUrl: CV_IMG,
    imageAlt: 'Structured ATS-readable typography sheets on cotton paper',
    relatedToolSlugs: ['ats-friendly-resume-builder', 'ats-resume-checker', 'skills-suggestions'],
    status: 'published',
    sections: [
      {
        heading: 'How Applicant Tracking Parsers Read Your PDF',
        body: [
          'Most ATS platforms extract plain text streams from your PDF or DOCX file. Multi-layer text boxes, decorative skill progress bars, and icons inside headers can scramble reading order.',
          'Stick to standard headings like Work Experience, Education, Skills, and Certifications, and verify keyword coverage with our ATS Resume Checker.'
        ]
      }
    ]
  },
  {
    id: 'blog-9',
    slug: 'how-to-write-a-professional-summary',
    category: 'cv',
    categoryLabel: 'CV & Career',
    title: 'How to Write a Professional Summary That Hooks Readers',
    seoTitle: 'How to Write a Professional Resume Summary | Combo Editor',
    metaDescription: 'Replace generic career objectives with a tight 3-sentence summary highlighting domain focus and concrete results.',
    excerpt: 'Condense your experience level, core strengths, and measurable impact into three crisp lines.',
    publishedAt: '2026-11-27',
    readTime: '4 min read',
    author: 'Combo Editor Editorial',
    imageUrl: CV_IMG,
    imageAlt: 'Printed resume header and summary layout with architectural lighting',
    relatedToolSlugs: ['resume-summary-generator', 'resume-builder', 'experience-bullet-enhancer'],
    status: 'published',
    sections: [
      {
        heading: 'The Three-Part Summary Formula',
        body: [
          'Sentence 1 states your current role and years of experience. Sentence 2 highlights two core technical or operational strengths. Sentence 3 anchors your value with a concrete metric or delivery outcome.'
        ]
      }
    ]
  },
  {
    id: 'blog-10',
    slug: 'how-to-write-work-experience-in-a-resume',
    category: 'cv',
    categoryLabel: 'CV & Career',
    title: 'How to Write Work Experience in a Resume',
    seoTitle: 'How to Write Work Experience Bullets in a Resume | Combo Editor',
    metaDescription: 'Turn passive task lists into action-driven achievement statements using measurable scope and outcomes.',
    excerpt: 'Show what changed because of your work rather than copying lines from an HR job description.',
    publishedAt: '2026-11-24',
    readTime: '5 min read',
    author: 'Combo Editor Editorial',
    imageUrl: CV_IMG,
    imageAlt: 'Resume work experience section printed cleanly on textured paper',
    relatedToolSlugs: ['experience-bullet-enhancer', 'resume-builder', 'ats-resume-checker'],
    status: 'published',
    sections: [
      {
        heading: 'Action + Context + Measurable Result',
        body: [
          'Start every bullet with a strong past-tense verb (Built, Reduced, Automated, Led), name the tools or process used, and quantify the result where honest numbers exist—such as response time saved, error rate lowered, or team size supported.'
        ]
      }
    ]
  },
  {
    id: 'blog-11',
    slug: 'how-to-write-a-cover-letter',
    category: 'cv',
    categoryLabel: 'CV & Career',
    title: 'How to Write a Cover Letter Without Sounding Generic',
    seoTitle: 'How to Write a Tailored Cover Letter | Combo Editor',
    metaDescription: 'Connect your strongest project directly to the employer’s current problem in three concise paragraphs.',
    excerpt: 'Write a focused three-paragraph letter that complements your resume rather than repeating it.',
    publishedAt: '2026-11-20',
    readTime: '5 min read',
    author: 'Combo Editor Editorial',
    imageUrl: CV_IMG,
    imageAlt: 'Clean linen document folder beside printed application letter',
    relatedToolSlugs: ['cover-letter-builder', 'resume-builder', 'job-description-writer'],
    status: 'published',
    sections: [
      {
        heading: 'Keep It Under One Page',
        body: [
          'Open with why the specific role caught your attention, connect one or two real accomplishments to their posted priorities in the middle paragraph, and close politely with availability.'
        ]
      }
    ]
  },
  {
    id: 'blog-12',
    slug: 'common-resume-mistakes',
    category: 'cv',
    categoryLabel: 'CV & Career',
    title: 'Common Resume Mistakes That Quietly Cost Interviews',
    seoTitle: 'Common Resume Mistakes to Avoid | Combo Editor',
    metaDescription: 'Spot and fix layout clutter, missing metrics, inconsistent dates, and unformatted file names before applying.',
    excerpt: 'Fix inconsistent date formats, vague buzzwords, and broken PDF text layers before hitting send.',
    publishedAt: '2026-11-16',
    readTime: '5 min read',
    author: 'Combo Editor Editorial',
    imageUrl: CV_IMG,
    imageAlt: 'Carefully proofread printed resume pages in daylight',
    relatedToolSlugs: ['resume-checklist', 'ats-resume-checker', 'ats-friendly-resume-builder'],
    status: 'published',
    sections: [
      {
        heading: 'Five Quick Fixes Before Submitting',
        body: [
          'Check that your PDF text can be highlighted and copied, ensure every date uses a consistent Month Year format, remove unexplained acronyms, tailor your top skills to the posting, and name your file Firstname-Lastname-Resume.pdf.'
        ]
      }
    ]
  },
  {
    id: 'blog-13',
    slug: 'how-to-prepare-a-resume-for-job-applications',
    category: 'cv',
    categoryLabel: 'CV & Career',
    title: 'How to Prepare a Resume for Multiple Job Applications',
    seoTitle: 'How to Tailor Your Resume for Job Applications | Combo Editor',
    metaDescription: 'Maintain a master JSON resume archive and spin up tailored versions for each role in minutes.',
    excerpt: 'Use a master resume archive so tailoring for each job application takes five minutes instead of an hour.',
    publishedAt: '2026-11-12',
    readTime: '4 min read',
    author: 'Combo Editor Editorial',
    imageUrl: CV_IMG,
    imageAlt: 'Organized resume versions stacked neatly on stone surface',
    relatedToolSlugs: ['resume-builder', 'ats-resume-checker', 'cover-letter-builder'],
    status: 'published',
    sections: [
      {
        heading: 'Maintain One Master File',
        body: [
          'Export a full JSON master backup inside Combo Editor Resume Builder containing every project and certification. When applying to a new role, hide unrelated bullets and emphasize relevant skills before printing to PDF.'
        ]
      }
    ]
  },
  {
    id: 'blog-14',
    slug: 'how-to-merge-pdf-files',
    category: 'pdf',
    categoryLabel: 'PDF Tools',
    title: 'How to Merge PDF Files Safely in Your Browser',
    seoTitle: 'How to Merge PDF Files Privately Online | Combo Editor',
    metaDescription: 'Combine contracts, receipts, and slide handouts into one ordered PDF without uploading confidential documents.',
    excerpt: 'Combine multiple PDF documents in custom order with zero server uploads.',
    publishedAt: '2026-12-04',
    readTime: '4 min read',
    author: 'Combo Editor Editorial',
    imageUrl: PDF_IMG,
    imageAlt: 'Organized white paper document stacks and frosted dividers',
    relatedToolSlugs: ['pdf-merger', 'pdf-page-organizer', 'pdf-page-numbering'],
    status: 'published',
    sections: [
      {
        heading: 'Combine Files Without Leaving Your Device',
        body: [
          'Using pdf-lib inside your browser, Combo Editor copies pages directly from each selected PDF binary into a single unified document. Reorder files before merging and add consecutive page numbers if needed.'
        ]
      }
    ]
  },
  {
    id: 'blog-15',
    slug: 'how-to-compress-pdf-files',
    category: 'pdf',
    categoryLabel: 'PDF Tools',
    title: 'How to Compress PDF Files for Email and Portals',
    seoTitle: 'How to Compress PDF Files Without Blur | Combo Editor',
    metaDescription: 'Understand what makes PDFs heavy and how stream optimization and image pre-scaling shrink file size cleanly.',
    excerpt: 'Trim oversized PDF attachments cleanly so they pass strict application portal upload limits.',
    publishedAt: '2026-11-29',
    readTime: '5 min read',
    author: 'Combo Editor Editorial',
    imageUrl: PDF_IMG,
    imageAlt: 'Compact stacked paper documents arranged cleanly on light gray surface',
    relatedToolSlugs: ['pdf-compressor', 'image-compressor', 'jpg-to-pdf'],
    status: 'published',
    sections: [
      {
        heading: 'Why PDFs Grow So Large',
        body: [
          'Most bloated PDFs contain uncompressed high-resolution scans or redundant object streams. Optimizing object streams via PDF Compressor trims structural overhead while keeping vector text sharp.'
        ]
      }
    ]
  },
  {
    id: 'blog-16',
    slug: 'how-to-convert-images-to-pdf',
    category: 'pdf',
    categoryLabel: 'PDF Tools',
    title: 'How to Convert Images to PDF Cleanly',
    seoTitle: 'How to Convert JPG and PNG Images to PDF | Combo Editor',
    metaDescription: 'Turn scanned receipts, whiteboard photos, and PNG charts into cleanly paged A4 or native-size PDFs.',
    excerpt: 'Turn individual JPG and PNG files into a single organized multi-page PDF packet.',
    publishedAt: '2026-11-23',
    readTime: '4 min read',
    author: 'Combo Editor Editorial',
    imageUrl: PDF_IMG,
    imageAlt: 'Cleanly collated sheets with steel geometric clips',
    relatedToolSlugs: ['jpg-to-pdf', 'png-to-pdf', 'pdf-merger'],
    status: 'published',
    sections: [
      {
        heading: 'A4 Fit vs Native Image Dimensions',
        body: [
          'Choose Standard A4 when submitting receipts or forms for printing, or Fit-to-Image when preserving exact full-bleed presentation proportions without white margins.'
        ]
      }
    ]
  },
  {
    id: 'blog-17',
    slug: 'how-to-edit-pdf-documents',
    category: 'pdf',
    categoryLabel: 'PDF Tools',
    title: 'How to Edit PDF Documents Without Heavy Software',
    seoTitle: 'How to Add Text, Images & Watermarks to PDFs | Combo Editor',
    metaDescription: 'Stamp text, signatures, watermarks, and page numbers onto PDF pages directly in your browser.',
    excerpt: 'Add text labels, stamps, page numbers, and watermarks cleanly using browser PDF tools.',
    publishedAt: '2026-11-18',
    readTime: '5 min read',
    author: 'Combo Editor Editorial',
    imageUrl: PDF_IMG,
    imageAlt: 'Minimalist document tabs and structured white sheets',
    relatedToolSlugs: ['add-text-to-pdf', 'add-images-to-pdf', 'pdf-watermark'],
    status: 'published',
    sections: [
      {
        heading: 'Practical Browser PDF Edits',
        body: [
          'PDF files are designed as fixed-layout containers rather than word processors. While flowing paragraphs are best edited in your source document, adding text stamps, signatures, watermarks, and page numbers works reliably in-browser.'
        ]
      }
    ]
  },
  {
    id: 'blog-18',
    slug: 'how-to-organize-pdf-pages',
    category: 'pdf',
    categoryLabel: 'PDF Tools',
    title: 'How to Organize, Extract, and Rotate PDF Pages',
    seoTitle: 'How to Organize and Split PDF Pages | Combo Editor',
    metaDescription: 'Fix upside-down scans, remove blank pages, and extract key chapters from large PDF packets.',
    excerpt: 'Remove stray pages, rotate sideways scans, and extract specific page ranges in moments.',
    publishedAt: '2026-11-14',
    readTime: '4 min read',
    author: 'Combo Editor Editorial',
    imageUrl: PDF_IMG,
    imageAlt: 'Sorted multi-page document stacks separated by frosted dividers',
    relatedToolSlugs: ['pdf-page-organizer', 'pdf-splitter', 'pdf-rotator'],
    status: 'published',
    sections: [
      {
        heading: 'Clean Up Scanned Packets Before Sharing',
        body: [
          'Use PDF Page Extractor to pull out just the signature pages you need, or PDF Rotator to orient sideways landscape scans upright before emailing clients.'
        ]
      }
    ]
  }
];

export const getArticleBySlug = (slug: string): BlogArticle | undefined =>
  BLOG_ARTICLES.find((a) => a.slug === slug);
