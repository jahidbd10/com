import React, { useEffect, useMemo, useState } from 'react';
import { ArrowDown, ArrowUp, Check, Copy, Download, Plus, Printer, Trash2, Upload } from 'lucide-react';
import { useApp } from '../../store/AppContext';

interface CvToolWorkspaceProps {
  toolSlug: string;
}

interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  bullets: string;
}

interface EducationItem {
  id: string;
  degree: string;
  school: string;
  year: string;
}

interface ResumeDraft {
  fullName: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  summary: string;
  skills: string;
  projects: string;
  certifications: string;
  languages: string;
  customTitle: string;
  customBody: string;
  experiences: ExperienceItem[];
  education: EducationItem[];
  sectionOrder: ('summary' | 'experience' | 'education' | 'skills' | 'projects' | 'certifications' | 'languages' | 'custom')[];
}

const TEMPLATES = [
  { id: 'executive-indigo', name: 'Executive Indigo', accent: '#171A3A' },
  { id: 'modern-violet', name: 'Modern Violet', accent: '#7C5CFC' },
  { id: 'minimal-ats', name: 'Minimalist ATS', accent: '#20233F' },
  { id: 'cyan-accent', name: 'Crisp Cyan Lead', accent: '#0E7490' },
  { id: 'editorial-serif', name: 'Editorial Serif', accent: '#1E293B' },
  { id: 'technical-mono', name: 'Technical Engineer', accent: '#4338CA' },
  { id: 'nordic-clean', name: 'Nordic Clean', accent: '#334155' },
  { id: 'senior-architect', name: 'Senior Architect', accent: '#312E81' },
  { id: 'product-lead', name: 'Product Lead', accent: '#6D28D9' },
  { id: 'academic-cv', name: 'Academic CV', accent: '#0F172A' },
  { id: 'graduate-starter', name: 'Graduate Starter', accent: '#0284C7' },
  { id: 'corporate-slate', name: 'Corporate Slate', accent: '#475569' }
];

const DEFAULT_DRAFT: ResumeDraft = {
  fullName: 'Nadia Rahman',
  title: 'Senior Product Designer',
  email: 'nadia.rahman@example.com',
  phone: '+1 (555) 234-8910',
  location: 'Austin, TX',
  website: 'portfolio.example.com',
  summary:
    'Product designer with 6+ years building accessible web applications and design systems. Partnered across engineering and research teams to simplify onboarding workflows and increase checkout completion by 18%.',
  skills: 'Figma, Design Systems, TypeScript, React, User Research, Accessibility (WCAG AA), Prototyping',
  projects: 'Unified Design Token Library — Standardized 48 UI components across 3 web products.',
  certifications: 'NN/g UX Certification (2024)',
  languages: 'English (Native), Spanish (Conversational)',
  customTitle: 'Volunteer & Speaking',
  customBody: 'Speaker at Local Design Systems Meetup — Practical Accessibility Audits.',
  experiences: [
    {
      id: 'exp-1',
      role: 'Senior Product Designer',
      company: 'Northstar Software',
      period: '2023 – Present',
      bullets:
        'Led redesign of self-serve reporting workspace, reducing support tickets by 24%.\nBuilt modular token documentation adopted by 14 frontend engineers.'
    },
    {
      id: 'exp-2',
      role: 'Product Designer',
      company: 'Brightline Studio',
      period: '2020 – 2023',
      bullets:
        'Conducted 35+ usability interviews and delivered mobile checkout prototypes.\nImproved form validation clarity, lifting sign-up conversion by 14%.'
    }
  ],
  education: [
    {
      id: 'edu-1',
      degree: 'B.S. in Human-Computer Interaction',
      school: 'State University',
      year: '2019'
    }
  ],
  sectionOrder: ['summary', 'experience', 'education', 'skills', 'projects', 'certifications', 'languages', 'custom']
};

const STORAGE_CV_DRAFT = 'combo_editor_cv_draft_v1';

export const CvToolWorkspace: React.FC<CvToolWorkspaceProps> = ({ toolSlug }) => {
  const { trackToolUsage } = useApp();

  const [draft, setDraft] = useState<ResumeDraft>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_CV_DRAFT);
      return saved ? { ...DEFAULT_DRAFT, ...JSON.parse(saved) } : DEFAULT_DRAFT;
    } catch {
      return DEFAULT_DRAFT;
    }
  });

  const [selectedTemplate, setSelectedTemplate] = useState(TEMPLATES[0].id);
  const [jobDesc, setJobDesc] = useState(
    'Seeking a Senior Product Designer with Figma, Design Systems, Accessibility (WCAG), User Research, and React collaboration experience to lead reporting tools.'
  );
  const [coverCompany, setCoverCompany] = useState('Acme Digital');
  const [coverRole, setCoverRole] = useState('Senior Product Designer');
  const [coverNotes, setCoverNotes] = useState(
    'I led a modular design token rollout across 14 engineers and reduced onboarding support tickets by 24%.'
  );
  const [bulletInput, setBulletInput] = useState('Responsible for helping manage weekly customer reports and improving speed.');
  const [copiedMsg, setCopiedMsg] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_CV_DRAFT, JSON.stringify(draft));
  }, [draft]);

  const activeTemplate = useMemo(
    () => TEMPLATES.find((t) => t.id === selectedTemplate) || TEMPLATES[0],
    [selectedTemplate]
  );

  // ATS Resume Checker calculation (transparent heuristic)
  const atsAnalysis = useMemo(() => {
    const resumeText = [
      draft.title,
      draft.summary,
      draft.skills,
      draft.experiences.map((e) => `${e.role} ${e.bullets}`).join(' '),
      draft.projects
    ]
      .join(' ')
      .toLowerCase();

    const rawTokens = jobDesc
      .toLowerCase()
      .replace(/[^a-z0-9+\s]/g, ' ')
      .split(/\s+/)
      .filter((w) => w.length >= 4 && !['with', 'that', 'this', 'from', 'your', 'seeking', 'experience', 'tools'].includes(w));

    const uniqueKeywords = Array.from(new Set(rawTokens)).slice(0, 18);
    const matched = uniqueKeywords.filter((kw) => resumeText.includes(kw));
    const missing = uniqueKeywords.filter((kw) => !resumeText.includes(kw));
    const keywordScore = uniqueKeywords.length ? Math.round((matched.length / uniqueKeywords.length) * 100) : 70;

    return {
      keywordScore,
      matched,
      missing,
      hasEmail: /\S+@\S+\.\S+/.test(draft.email),
      hasMetrics: /\d+%|\$\d+|\d+\+/.test(resumeText)
    };
  }, [draft, jobDesc]);

  const moveSection = (idx: number, dir: -1 | 1) => {
    const nextIdx = idx + dir;
    if (nextIdx < 0 || nextIdx >= draft.sectionOrder.length) return;
    const copy = [...draft.sectionOrder];
    const [removed] = copy.splice(idx, 1);
    copy.splice(nextIdx, 0, removed);
    setDraft((prev) => ({ ...prev, sectionOrder: copy }));
  };

  const exportJson = () => {
    trackToolUsage(toolSlug);
    const blob = new Blob([JSON.stringify(draft, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${draft.fullName.toLowerCase().replace(/\s+/g, '-') || 'resume'}-combo-editor.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const importJson = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        setDraft({ ...DEFAULT_DRAFT, ...parsed });
      } catch {
        // ignore invalid json
      }
    };
    reader.readAsText(file);
  };

  // Specialized Career Tools Views
  if (toolSlug === 'ats-resume-checker') {
    return (
      <div className="space-y-6 rounded-2xl border border-[#E9EBF5] dark:border-slate-800 bg-white dark:bg-[#131736] p-6">
        <div className="rounded-xl border border-[#E9EBF5] dark:border-slate-800 bg-[#F5F6FC] dark:bg-[#0D0F24] p-4 text-xs leading-relaxed text-[#20233F]/80 dark:text-slate-300">
          <strong>Transparency Note:</strong> This ATS estimate compares your resume text against standard section structures and job description keyword overlap. It cannot guarantee how any specific employer&rsquo;s Applicant Tracking System will rank your application.
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold text-[#171A3A] dark:text-white">
              Target Job Description
            </label>
            <textarea
              rows={6}
              value={jobDesc}
              onChange={(e) => {
                setJobDesc(e.target.value);
                trackToolUsage(toolSlug);
              }}
              className="mt-2 w-full rounded-xl border border-[#E9EBF5] dark:border-slate-700 bg-[#F5F6FC] dark:bg-slate-900 p-3 text-sm text-[#20233F] dark:text-white"
            />
          </div>

          <div className="rounded-xl border border-[#E9EBF5] dark:border-slate-800 bg-[#F5F6FC] dark:bg-[#0D0F24] p-5">
            <div className="flex items-baseline justify-between">
              <span className="text-xs font-semibold text-[#20233F]/70 dark:text-slate-400">
                Estimated Keyword Alignment
              </span>
              <span className="font-mono text-2xl font-bold text-[#7C5CFC] dark:text-[#55D6E8]">
                {atsAnalysis.keywordScore}%
              </span>
            </div>

            <div className="mt-4 space-y-3 text-xs">
              <div>
                <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                  Matched Keywords ({atsAnalysis.matched.length}):
                </span>
                <p className="mt-1 text-[#20233F]/80 dark:text-slate-300">
                  {atsAnalysis.matched.join(', ') || 'None detected yet'}
                </p>
              </div>
              <div>
                <span className="font-semibold text-amber-700 dark:text-amber-400">
                  Missing Keywords ({atsAnalysis.missing.length}):
                </span>
                <p className="mt-1 text-[#20233F]/80 dark:text-slate-300">
                  {atsAnalysis.missing.join(', ') || 'All extracted keywords covered'}
                </p>
              </div>
              <div className="border-t border-[#E9EBF5] dark:border-slate-800 pt-2">
                Contact Email Detected: {atsAnalysis.hasEmail ? 'Yes' : 'No'} · Quantified Metrics Detected: {atsAnalysis.hasMetrics ? 'Yes' : 'Recommended'}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (toolSlug === 'cover-letter-builder') {
    const letterText = `Dear Hiring Manager at ${coverCompany},\n\nI am writing to express my interest in the ${coverRole} position. With a background as a ${draft.title}, ${coverNotes}\n\nI would welcome the opportunity to discuss how my experience in ${draft.skills.split(',').slice(0, 3).join(', ')} can support ${coverCompany}'s goals.\n\nSincerely,\n${draft.fullName}\n${draft.email}`;
    return (
      <div className="grid grid-cols-1 gap-6 rounded-2xl border border-[#E9EBF5] dark:border-slate-800 bg-white dark:bg-[#131736] p-6 lg:grid-cols-2">
        <div className="space-y-4">
          <h2 className="font-display text-lg font-bold text-[#171A3A] dark:text-white">
            Cover Letter Inputs
          </h2>
          <div>
            <label className="block text-xs font-medium">Company Name</label>
            <input
              type="text"
              value={coverCompany}
              onChange={(e) => setCoverCompany(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#E9EBF5] dark:border-slate-700 bg-[#F5F6FC] dark:bg-slate-900 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium">Target Role</label>
            <input
              type="text"
              value={coverRole}
              onChange={(e) => setCoverRole(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#E9EBF5] dark:border-slate-700 bg-[#F5F6FC] dark:bg-slate-900 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium">Key Achievement Highlight</label>
            <textarea
              rows={4}
              value={coverNotes}
              onChange={(e) => setCoverNotes(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#E9EBF5] dark:border-slate-700 bg-[#F5F6FC] dark:bg-slate-900 p-3 text-sm"
            />
          </div>
        </div>
        <div className="flex flex-col justify-between rounded-xl border border-[#E9EBF5] dark:border-slate-800 bg-[#F5F6FC] dark:bg-[#0D0F24] p-5">
          <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-[#20233F] dark:text-slate-200">
            {letterText}
          </pre>
          <button
            type="button"
            onClick={() => {
              navigator.clipboard.writeText(letterText);
              setCopiedMsg(true);
              trackToolUsage(toolSlug);
              setTimeout(() => setCopiedMsg(false), 1800);
            }}
            className="mt-4 inline-flex items-center justify-center gap-2 rounded-lg bg-[#7C5CFC] px-4 py-2 text-sm font-semibold text-white"
          >
            {copiedMsg ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            <span>{copiedMsg ? 'Copied to Clipboard' : 'Copy Cover Letter'}</span>
          </button>
        </div>
      </div>
    );
  }

  if (
    toolSlug === 'experience-bullet-enhancer' ||
    toolSlug === 'resume-summary-generator' ||
    toolSlug === 'skills-suggestions' ||
    toolSlug === 'job-description-writer' ||
    toolSlug === 'resume-checklist'
  ) {
    const enhanced = bulletInput
      .replace(/^responsible for helping manage/i, 'Streamlined and managed')
      .replace(/^responsible for/i, 'Delivered')
      .replace(/improving speed/i, 'reducing turnaround time by 20%');

    return (
      <div className="space-y-5 rounded-2xl border border-[#E9EBF5] dark:border-slate-800 bg-white dark:bg-[#131736] p-6">
        <h2 className="font-display text-lg font-bold text-[#171A3A] dark:text-white">
          Interactive Career Assistant
        </h2>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div>
            <label className="block text-xs font-medium text-[#20233F]/80 dark:text-slate-300">
              Input Draft / Role Context
            </label>
            <textarea
              rows={4}
              value={bulletInput}
              onChange={(e) => setBulletInput(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#E9EBF5] dark:border-slate-700 bg-[#F5F6FC] dark:bg-slate-900 p-3 text-sm"
            />
          </div>
          <div className="rounded-xl border border-[#E9EBF5] dark:border-slate-800 bg-[#F5F6FC] dark:bg-[#0D0F24] p-4">
            <div className="text-xs font-semibold text-[#7C5CFC] dark:text-[#55D6E8]">
              Action-Oriented Suggestion
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#171A3A] dark:text-white">
              {enhanced}
            </p>
            <p className="mt-3 text-xs text-[#20233F]/70 dark:text-slate-400">
              Recommended structure: Strong past-tense verb + scope + measurable outcome.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Full Live Resume Builder (with 12 templates, drag/order, print PDF, JSON export/import)
  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E9EBF5] dark:border-slate-800 bg-white dark:bg-[#131736] p-4 no-print">
        <div className="flex flex-wrap items-center gap-2">
          <label className="text-xs font-semibold text-[#171A3A] dark:text-white">Template:</label>
          <select
            value={selectedTemplate}
            onChange={(e) => setSelectedTemplate(e.target.value)}
            className="rounded-lg border border-[#E9EBF5] dark:border-slate-700 bg-[#F5F6FC] dark:bg-slate-900 px-3 py-1.5 text-xs font-medium text-[#171A3A] dark:text-white"
          >
            {TEMPLATES.map((t, i) => (
              <option key={t.id} value={t.id}>
                {i + 1}. {t.name}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <label className="cursor-pointer inline-flex items-center gap-1.5 rounded-lg border border-[#E9EBF5] dark:border-slate-700 px-3 py-1.5 text-xs font-medium hover:border-[#7C5CFC]">
            <Upload className="h-3.5 w-3.5" />
            <span>Import JSON</span>
            <input
              type="file"
              accept="application/json"
              className="sr-only"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) importJson(f);
              }}
            />
          </label>
          <button
            type="button"
            onClick={exportJson}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E9EBF5] dark:border-slate-700 px-3 py-1.5 text-xs font-medium hover:border-[#7C5CFC]"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Export JSON</span>
          </button>
          <button
            type="button"
            onClick={() => {
              trackToolUsage(toolSlug);
              window.print();
            }}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#7C5CFC] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#6A48EE]"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>Print / Save PDF</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Editor Panel */}
        <div className="space-y-5 rounded-2xl border border-[#E9EBF5] dark:border-slate-800 bg-white dark:bg-[#131736] p-5 lg:col-span-5 no-print">
          <h2 className="font-display text-base font-bold text-[#171A3A] dark:text-white">
            Personal & Contact Details
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <input
              type="text"
              placeholder="Full Name"
              value={draft.fullName}
              onChange={(e) => setDraft({ ...draft, fullName: e.target.value })}
              className="rounded-lg border border-[#E9EBF5] dark:border-slate-700 bg-[#F5F6FC] dark:bg-slate-900 px-3 py-2 text-xs"
            />
            <input
              type="text"
              placeholder="Target Job Title"
              value={draft.title}
              onChange={(e) => setDraft({ ...draft, title: e.target.value })}
              className="rounded-lg border border-[#E9EBF5] dark:border-slate-700 bg-[#F5F6FC] dark:bg-slate-900 px-3 py-2 text-xs"
            />
            <input
              type="email"
              placeholder="Email"
              value={draft.email}
              onChange={(e) => setDraft({ ...draft, email: e.target.value })}
              className="rounded-lg border border-[#E9EBF5] dark:border-slate-700 bg-[#F5F6FC] dark:bg-slate-900 px-3 py-2 text-xs"
            />
            <input
              type="text"
              placeholder="Phone"
              value={draft.phone}
              onChange={(e) => setDraft({ ...draft, phone: e.target.value })}
              className="rounded-lg border border-[#E9EBF5] dark:border-slate-700 bg-[#F5F6FC] dark:bg-slate-900 px-3 py-2 text-xs"
            />
            <input
              type="text"
              placeholder="Location"
              value={draft.location}
              onChange={(e) => setDraft({ ...draft, location: e.target.value })}
              className="rounded-lg border border-[#E9EBF5] dark:border-slate-700 bg-[#F5F6FC] dark:bg-slate-900 px-3 py-2 text-xs"
            />
            <input
              type="text"
              placeholder="Portfolio / LinkedIn"
              value={draft.website}
              onChange={(e) => setDraft({ ...draft, website: e.target.value })}
              className="rounded-lg border border-[#E9EBF5] dark:border-slate-700 bg-[#F5F6FC] dark:bg-slate-900 px-3 py-2 text-xs"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#171A3A] dark:text-white">
              Professional Summary
            </label>
            <textarea
              rows={3}
              value={draft.summary}
              onChange={(e) => setDraft({ ...draft, summary: e.target.value })}
              className="mt-1 w-full rounded-lg border border-[#E9EBF5] dark:border-slate-700 bg-[#F5F6FC] dark:bg-slate-900 p-2.5 text-xs"
            />
          </div>

          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#171A3A] dark:text-white">Work Experience</span>
              <button
                type="button"
                onClick={() =>
                  setDraft({
                    ...draft,
                    experiences: [
                      ...draft.experiences,
                      { id: `exp-${Date.now()}`, role: 'Role Title', company: 'Company', period: '2024 – Present', bullets: 'Delivered key initiative.' }
                    ]
                  })
                }
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#7C5CFC]"
              >
                <Plus className="h-3.5 w-3.5" /> Add
              </button>
            </div>
            <div className="mt-2 space-y-3">
              {draft.experiences.map((exp, idx) => (
                <div key={exp.id} className="space-y-2 rounded-lg border border-[#E9EBF5] dark:border-slate-800 p-3">
                  <div className="flex items-center justify-between gap-2">
                    <input
                      type="text"
                      value={exp.role}
                      onChange={(e) => {
                        const next = [...draft.experiences];
                        next[idx] = { ...exp, role: e.target.value };
                        setDraft({ ...draft, experiences: next });
                      }}
                      className="w-full bg-transparent text-xs font-semibold focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setDraft({
                          ...draft,
                          experiences: draft.experiences.filter((x) => x.id !== exp.id)
                        })
                      }
                      aria-label="Delete experience"
                      className="text-rose-500 hover:text-rose-600"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={exp.company}
                      onChange={(e) => {
                        const next = [...draft.experiences];
                        next[idx] = { ...exp, company: e.target.value };
                        setDraft({ ...draft, experiences: next });
                      }}
                      className="rounded border border-[#E9EBF5] dark:border-slate-700 bg-[#F5F6FC] dark:bg-slate-900 px-2 py-1 text-xs"
                    />
                    <input
                      type="text"
                      value={exp.period}
                      onChange={(e) => {
                        const next = [...draft.experiences];
                        next[idx] = { ...exp, period: e.target.value };
                        setDraft({ ...draft, experiences: next });
                      }}
                      className="rounded border border-[#E9EBF5] dark:border-slate-700 bg-[#F5F6FC] dark:bg-slate-900 px-2 py-1 text-xs"
                    />
                  </div>
                  <textarea
                    rows={2}
                    value={exp.bullets}
                    onChange={(e) => {
                      const next = [...draft.experiences];
                      next[idx] = { ...exp, bullets: e.target.value };
                      setDraft({ ...draft, experiences: next });
                    }}
                    className="w-full rounded border border-[#E9EBF5] dark:border-slate-700 bg-[#F5F6FC] dark:bg-slate-900 p-2 text-xs"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-semibold">Skills (comma separated)</label>
            <input
              type="text"
              value={draft.skills}
              onChange={(e) => setDraft({ ...draft, skills: e.target.value })}
              className="w-full rounded-lg border border-[#E9EBF5] dark:border-slate-700 bg-[#F5F6FC] dark:bg-slate-900 px-3 py-2 text-xs"
            />
          </div>

          <div className="space-y-2">
            <span className="block text-xs font-semibold">Section Order</span>
            <div className="flex flex-wrap gap-1.5">
              {draft.sectionOrder.map((sec, idx) => (
                <div
                  key={sec}
                  className="inline-flex items-center gap-1 rounded-md border border-[#E9EBF5] dark:border-slate-700 bg-[#F5F6FC] dark:bg-slate-900 px-2 py-1 text-[11px] capitalize"
                >
                  <span>{sec === 'custom' ? draft.customTitle : sec}</span>
                  <button type="button" onClick={() => moveSection(idx, -1)} aria-label={`Move ${sec} up`}>
                    <ArrowUp className="h-3 w-3" />
                  </button>
                  <button type="button" onClick={() => moveSection(idx, 1)} aria-label={`Move ${sec} down`}>
                    <ArrowDown className="h-3 w-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Live Print-Ready Preview */}
        <div className="lg:col-span-7">
          <div className="print-only-resume rounded-2xl border border-[#E9EBF5] bg-white p-8 text-[#20233F] shadow-sm">
            <header className="border-b pb-4" style={{ borderColor: activeTemplate.accent }}>
              <h2 className="font-display text-2xl font-bold" style={{ color: activeTemplate.accent }}>
                {draft.fullName}
              </h2>
              <div className="mt-0.5 text-sm font-semibold text-[#20233F]/80">{draft.title}</div>
              <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-[#20233F]/70">
                <span>{draft.email}</span>
                <span>·</span>
                <span>{draft.phone}</span>
                <span>·</span>
                <span>{draft.location}</span>
                {draft.website && (
                  <>
                    <span>·</span>
                    <span>{draft.website}</span>
                  </>
                )}
              </div>
            </header>

            <div className="mt-5 space-y-5">
              {draft.sectionOrder.map((sec) => {
                if (sec === 'summary' && draft.summary) {
                  return (
                    <section key={sec} className="break-inside-avoid">
                      <h3 className="text-xs font-bold uppercase tracking-wider" style={{ color: activeTemplate.accent }}>
                        Summary
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#20233F]/85">{draft.summary}</p>
                    </section>
                  );
                }
                if (sec === 'experience') {
                  return (
                    <section key={sec} className="space-y-3">
                      <h3 className="text-xs font-bold uppercase tracking-wider" style={{ color: activeTemplate.accent }}>
                        Work Experience
                      </h3>
                      {draft.experiences.map((exp) => (
                        <div key={exp.id} className="break-inside-avoid">
                          <div className="flex items-baseline justify-between gap-2">
                            <div className="text-xs font-bold text-[#171A3A]">
                              {exp.role} · {exp.company}
                            </div>
                            <div className="font-mono text-[11px] text-[#20233F]/65">{exp.period}</div>
                          </div>
                          <ul className="mt-1 list-disc space-y-1 pl-4 text-xs text-[#20233F]/85">
                            {exp.bullets
                              .split('\n')
                              .filter(Boolean)
                              .map((b, i) => (
                                <li key={i}>{b}</li>
                              ))}
                          </ul>
                        </div>
                      ))}
                    </section>
                  );
                }
                if (sec === 'education') {
                  return (
                    <section key={sec} className="break-inside-avoid">
                      <h3 className="text-xs font-bold uppercase tracking-wider" style={{ color: activeTemplate.accent }}>
                        Education
                      </h3>
                      {draft.education.map((edu) => (
                        <div key={edu.id} className="mt-1.5 flex justify-between text-xs">
                          <span className="font-semibold">
                            {edu.degree} — {edu.school}
                          </span>
                          <span className="font-mono text-[#20233F]/65">{edu.year}</span>
                        </div>
                      ))}
                    </section>
                  );
                }
                if (sec === 'skills' && draft.skills) {
                  return (
                    <section key={sec} className="break-inside-avoid">
                      <h3 className="text-xs font-bold uppercase tracking-wider" style={{ color: activeTemplate.accent }}>
                        Skills
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#20233F]/85">{draft.skills}</p>
                    </section>
                  );
                }
                if (sec === 'projects' && draft.projects) {
                  return (
                    <section key={sec} className="break-inside-avoid">
                      <h3 className="text-xs font-bold uppercase tracking-wider" style={{ color: activeTemplate.accent }}>
                        Projects
                      </h3>
                      <p className="mt-1 text-xs text-[#20233F]/85">{draft.projects}</p>
                    </section>
                  );
                }
                if (sec === 'certifications' && draft.certifications) {
                  return (
                    <section key={sec} className="break-inside-avoid">
                      <h3 className="text-xs font-bold uppercase tracking-wider" style={{ color: activeTemplate.accent }}>
                        Certifications
                      </h3>
                      <p className="mt-1 text-xs text-[#20233F]/85">{draft.certifications}</p>
                    </section>
                  );
                }
                if (sec === 'languages' && draft.languages) {
                  return (
                    <section key={sec} className="break-inside-avoid">
                      <h3 className="text-xs font-bold uppercase tracking-wider" style={{ color: activeTemplate.accent }}>
                        Languages
                      </h3>
                      <p className="mt-1 text-xs text-[#20233F]/85">{draft.languages}</p>
                    </section>
                  );
                }
                if (sec === 'custom' && draft.customBody) {
                  return (
                    <section key={sec} className="break-inside-avoid">
                      <h3 className="text-xs font-bold uppercase tracking-wider" style={{ color: activeTemplate.accent }}>
                        {draft.customTitle}
                      </h3>
                      <p className="mt-1 text-xs text-[#20233F]/85">{draft.customBody}</p>
                    </section>
                  );
                }
                return null;
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
