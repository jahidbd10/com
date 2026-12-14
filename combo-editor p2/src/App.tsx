import React, { useEffect } from 'react';
import { AppProvider, useApp } from './store/AppContext';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { HomePage } from './components/pages/HomePage';
import { CategoryPage } from './components/pages/CategoryPage';
import { ToolDetailPage } from './components/pages/ToolDetailPage';
import { BlogPage } from './components/pages/BlogPage';
import { BannerAdminPage } from './components/pages/BannerAdminPage';
import { DeveloperPage } from './components/pages/DeveloperPage';
import { AboutPage, ContactPage, LegalPage, NotFoundPage } from './components/pages/StaticPages';
import { CATEGORIES, getToolBySlug } from './data/toolsCatalog';

const AppContent: React.FC = () => {
  const { currentPath } = useApp();
  const cleanPath = currentPath.replace(/\/+$/, '') || '/';

  // Dynamic route SEO <title> update
  useEffect(() => {
    let title = 'Combo Editor – Photo, CV & PDF Online Tools';
    if (cleanPath === '/photo-tools') title = `${CATEGORIES.photo.title} | Combo Editor`;
    else if (cleanPath === '/cv-tools') title = `${CATEGORIES.cv.title} | Combo Editor`;
    else if (cleanPath === '/pdf-tools') title = `${CATEGORIES.pdf.title} | Combo Editor`;
    else if (cleanPath.startsWith('/photo-tools/') || cleanPath.startsWith('/cv-tools/') || cleanPath.startsWith('/pdf-tools/')) {
      const slug = cleanPath.split('/')[2];
      const t = getToolBySlug(slug);
      if (t) title = `${t.name} – Free Online Tool | Combo Editor`;
    } else if (cleanPath.startsWith('/blog')) title = 'Blog & Guides | Combo Editor';
    else if (cleanPath === '/developer') title = 'Asraful Islam – Developer Profile | Combo Editor';
    else if (cleanPath === '/admin/banners') title = 'Banner & AdSense Manager | Combo Editor';
    else if (cleanPath === '/about') title = 'About Us | Combo Editor';
    else if (cleanPath === '/contact') title = 'Contact Us | Combo Editor';
    document.title = title;
  }, [cleanPath]);

  const renderRoute = () => {
    if (cleanPath === '/') return <HomePage />;
    if (cleanPath === '/photo-tools') return <CategoryPage categoryId="photo" />;
    if (cleanPath === '/cv-tools') return <CategoryPage categoryId="cv" />;
    if (cleanPath === '/pdf-tools') return <CategoryPage categoryId="pdf" />;

    if (cleanPath.startsWith('/photo-tools/')) {
      return <ToolDetailPage categoryId="photo" toolSlug={cleanPath.replace('/photo-tools/', '')} />;
    }
    if (cleanPath.startsWith('/cv-tools/')) {
      return <ToolDetailPage categoryId="cv" toolSlug={cleanPath.replace('/cv-tools/', '')} />;
    }
    if (cleanPath.startsWith('/pdf-tools/')) {
      return <ToolDetailPage categoryId="pdf" toolSlug={cleanPath.replace('/pdf-tools/', '')} />;
    }

    if (cleanPath === '/blog') return <BlogPage />;
    if (cleanPath.startsWith('/blog/')) {
      return <BlogPage articleSlug={cleanPath.replace('/blog/', '')} />;
    }

    if (cleanPath === '/admin/banners' || cleanPath === '/admin') return <BannerAdminPage />;
    if (cleanPath === '/developer') return <DeveloperPage />;
    if (cleanPath === '/about') return <AboutPage />;
    if (cleanPath === '/contact') return <ContactPage />;

    if (cleanPath === '/privacy-policy') {
      return (
        <LegalPage
          title="Privacy Policy"
          summary="Combo Editor processes your images, resume drafts, and PDF documents locally in your browser whenever technically possible."
          points={[
            '1. Browser-Side Processing: Photo edits via HTML5 Canvas, CV drafts in local storage, and PDF operations via pdf-lib run on your device and are not uploaded to remote file servers.',
            '2. Minimal Visitor Analytics: We count unique session visits using non-identifying browser session tokens and filter automated bots.',
            '3. Promotional Banners & Advertising: Promotional e-commerce banners and optional future Google AdSense slots are clearly labeled.'
          ]}
        />
      );
    }

    if (cleanPath === '/terms') {
      return (
        <LegalPage
          title="Terms & Conditions"
          summary="By accessing Combo Editor, you agree to use our browser-based tools responsibly and only on files you are authorized to edit."
          points={[
            '1. Acceptable Use: Do not use PDF or image utilities to infringe copyrights or bypass unauthorized access controls.',
            '2. Service Availability: Tools are provided as-is on a best-effort basis without warranty of uninterrupted availability.',
            '3. ATS & Conversion Estimates: Resume checker percentages and format conversions are informational aids and cannot guarantee specific third-party results.'
          ]}
        />
      );
    }

    if (cleanPath === '/cookie-policy') {
      return (
        <LegalPage
          title="Cookie Policy"
          summary="Combo Editor uses lightweight browser storage to remember your theme preference, resume drafts, banner manager settings, and session visitor count."
          points={[
            '1. Essential Preferences: Stores your Light/Dark mode selection and local CV builder drafts.',
            '2. Session Counting: Prevents duplicate visitor increments during the same browser session.',
            '3. Third-Party Cookies: When Google AdSense is enabled by the administrator in the future, Google may set standard advertising cookies per your browser settings.'
          ]}
        />
      );
    }

    if (cleanPath === '/disclaimer') {
      return (
        <LegalPage
          title="Disclaimer"
          summary="Important technical notes regarding browser-based file conversions, passport photo dimensions, and ATS resume estimates."
          points={[
            '1. Passport & ID Photos: Always verify official government lighting, head-size, and background rules before submitting printed or digital ID photos.',
            '2. ATS Resume Checker: Scores reflect heuristic keyword overlap and standard formatting checks and do not guarantee interview selection.',
            '3. Document Conversions: Complex multi-column Office formatting may vary when converted inside browser memory.'
          ]}
        />
      );
    }

    return <NotFoundPage />;
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F5F6FC] text-[#20233F] dark:bg-[#0D0F24] dark:text-[#F5F6FC]">
      <Header />
      <main className="flex-1">{renderRoute()}</main>
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
