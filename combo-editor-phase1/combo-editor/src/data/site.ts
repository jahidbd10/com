export const categories = [
  { slug: 'photo-tools', name: 'Photo Tools', blurb: 'Resize, crop, compress and convert images.',
    tools: ['Image resizer','Image cropper','Image compressor','Format converter','Background remover','Passport photo maker'] },
  { slug: 'cv-tools', name: 'CV & Career', blurb: 'Write resumes and cover letters.',
    tools: ['Resume builder','Cover letter builder','ATS resume checker','Resume checklist'] },
  { slug: 'pdf-tools', name: 'PDF Tools', blurb: 'Merge, split, compress and convert documents.',
    tools: ['PDF merger','PDF splitter','PDF compressor','JPG to PDF','PDF to JPG'] },
];
export const nav = [
  { href: '/', label: 'Home' },
  ...categories.map(c => ({ href: `/${c.slug}/`, label: c.name })),
  { href: '/blog/', label: 'Blog' }, { href: '/about/', label: 'About' }, { href: '/contact/', label: 'Contact' },
];
