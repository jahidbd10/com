import React from 'react';
import { Mail, ArrowRight } from 'lucide-react';
import { useApp } from '../../store/AppContext';

export const DeveloperPage: React.FC = () => {
  const { navigate } = useApp();

  const stack = [
    'TypeScript & React',
    'Tailwind CSS',
    'HTML5 Canvas Pixel Pipelines',
    'pdf-lib Client-Side PDF Assembly',
    'PostgreSQL & Row Level Security Schema',
    'Responsive & Accessible UI Architecture'
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 pb-20">
      <div className="rounded-2xl border border-[#E9EBF5] dark:border-slate-800 bg-white dark:bg-[#131736] p-8 sm:p-10">
        <div className="text-xs font-semibold text-[#7C5CFC] dark:text-[#55D6E8]">
          Developer Profile
        </div>
        <h1 className="mt-2 font-display text-3xl font-bold text-[#171A3A] dark:text-white sm:text-4xl">
          Asraful Islam
        </h1>
        <p className="mt-1 text-base font-medium text-[#20233F]/80 dark:text-slate-300">
          Full-Stack Web Developer & Engineer
        </p>

        <p className="mt-6 text-sm leading-relaxed text-[#20233F]/85 dark:text-slate-300 sm:text-base">
          Asraful Islam engineered Combo Editor with a focus on privacy-respecting browser performance, clean modular architecture, and straightforward usability across desktop and mobile devices.
        </p>

        <div className="mt-8 border-t border-[#E9EBF5] dark:border-slate-800 pt-6">
          <h2 className="font-display text-lg font-bold text-[#171A3A] dark:text-white">
            Technologies Used in Combo Editor
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {stack.map((tech) => (
              <div
                key={tech}
                className="rounded-xl border border-[#E9EBF5] dark:border-slate-800 bg-[#F5F6FC] dark:bg-[#0D0F24] px-4 py-3 text-sm font-medium text-[#171A3A] dark:text-white"
              >
                {tech}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-[#E9EBF5] dark:border-slate-800 pt-6">
          <a
            href="mailto:asrafulijn@gmail.com"
            className="inline-flex items-center gap-2 rounded-lg bg-[#7C5CFC] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#6A48EE]"
          >
            <Mail className="h-4 w-4" />
            <span>Email asrafulijn@gmail.com</span>
          </a>
          <button
            type="button"
            onClick={() => navigate('/contact')}
            className="inline-flex items-center gap-2 rounded-lg border border-[#E9EBF5] dark:border-slate-700 px-5 py-2.5 text-sm font-semibold text-[#171A3A] dark:text-white hover:border-[#7C5CFC]"
          >
            <span>Open Contact Form</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
