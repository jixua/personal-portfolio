/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Navigate, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { Landing } from "./pages/Landing";
import { Portfolio } from "./pages/Portfolio";
import { ProjectDetail } from "./pages/ProjectDetail";
import { BlogPage } from "./pages/BlogPage";
import { BlogLanding } from "./pages/BlogLanding";
import { InterviewLanding } from "./pages/InterviewLanding";
import { SkillDetail } from "./pages/SkillDetail";
import { AdminPage } from "./pages/AdminPage";
import { DataProvider } from "./context/DataContext";
import { HomeLanguageProvider } from "./context/HomeLanguageContext";

function ScrollToHashElement() {
  const { hash, pathname } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.replace('#', ''));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [hash, pathname]);

  return null;
}

function Home() {
  return <Landing />;
}

export default function App() {
  return (
    <BrowserRouter>
      <DataProvider>
      <HomeLanguageProvider>
      <ScrollToHashElement />
      <div className="site-shell min-h-screen relative flex flex-col">
        <Routes>
          <Route path="/" element={<MainLayout><Home /></MainLayout>} />
          <Route path="/portfolio" element={<MainLayout><Portfolio /></MainLayout>} />
          <Route path="/portfolio/:id" element={<MainLayout><ProjectDetail /></MainLayout>} />
          <Route path="/blog" element={<MainLayout><BlogLanding /></MainLayout>} />
          <Route path="/blog/read" element={<MainLayout><BlogPage mode="blog" backPath="/blog" /></MainLayout>} />
          <Route path="/interview" element={<MainLayout><InterviewLanding /></MainLayout>} />
          <Route path="/interview/read" element={<MainLayout><BlogPage mode="docs" backPath="/interview" /></MainLayout>} />
          <Route path="/skills/:slug" element={<MainLayout><SkillDetail /></MainLayout>} />
          <Route path="/admin/login" element={<AdminPage />} />
          <Route path="/admin" element={<Navigate to="/admin/login" replace />} />
        </Routes>
      </div>
      </HomeLanguageProvider>
      </DataProvider>
    </BrowserRouter>
  );
}

function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main className="relative z-10 w-full flex-1">
        {children}
      </main>
      <Footer />
    </>
  );
}
