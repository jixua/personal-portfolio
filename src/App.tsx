/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { Landing } from "./pages/Landing";
import { Portfolio } from "./pages/Portfolio";
import { ProjectDetail } from "./pages/ProjectDetail";
import { BlogPage } from "./pages/BlogPage";
import { BlogLanding } from "./pages/BlogLanding";
import { InterviewLanding } from "./pages/InterviewLanding";
import { AdminPage } from "./pages/AdminPage";
import { DataProvider } from "./context/DataContext";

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
      <ScrollToHashElement />
      <div className="site-shell min-h-screen relative flex flex-col">
        <Routes>
          <Route path="/" element={<MainLayout><Home /></MainLayout>} />
          <Route path="/portfolio" element={<MainLayout><Portfolio /></MainLayout>} />
          <Route path="/portfolio/:id" element={<MainLayout><ProjectDetail /></MainLayout>} />
          <Route path="/blog" element={<MainLayout><BlogLanding /></MainLayout>} />
          <Route path="/blog/read" element={<MainLayout><BlogPage mode="blog" backPath="/blog" backLabel="返回博客导航" /></MainLayout>} />
          <Route path="/interview" element={<MainLayout><InterviewLanding /></MainLayout>} />
          <Route path="/interview/read" element={<MainLayout><BlogPage mode="docs" backPath="/interview" backLabel="返回面经导航" /></MainLayout>} />
          <Route path="/admin" element={<AdminPage />} />
        </Routes>
      </div>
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
