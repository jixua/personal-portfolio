import { ChevronDown, Github, Mail, Menu, Origami, X } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useHomeLanguage } from "../context/HomeLanguageContext";

export function Navbar() {
  const location = useLocation();
  const isHome = location.pathname === "/";
  const isEditorial = location.pathname.startsWith("/portfolio") || location.pathname.startsWith("/blog") || location.pathname.startsWith("/interview") || location.pathname.startsWith("/skills/");
  const [open, setOpen] = useState(false);
  const { language, toggleLanguage } = useHomeLanguage();
  const githubUrl = "https://github.com/orgs/ql-link/repositories";

  if (isHome || isEditorial) {
    const homeLinks = [
      { to: "/portfolio", label: language === "zh" ? "项目" : "Production", dropdown: false },
      { to: "/blog", label: language === "zh" ? "文章" : "Writing", dropdown: false },
    ];
    return (
      <nav className="site-nav ag-source-nav">
        <div className="ag-shell site-nav__inner">
          <Link to="/" className="ag-source-brand" aria-label="JIXU SYSTEMS"><Origami className="ag-source-brand__mark" size={25} strokeWidth={1.7} /><span className="ag-source-brand__name">JIXU</span><small className="ag-source-brand__type">SYSTEMS</small></Link>
          <div className="site-nav__links">{homeLinks.map(item => <Link key={item.to} to={item.to} className={location.pathname === item.to ? "is-active" : ""}>{item.label}{item.dropdown && <ChevronDown size={13} />}</Link>)}</div>
          <div className="site-nav__actions"><a href={githubUrl} target="_blank" rel="noopener noreferrer" className="icon-button site-nav__github" aria-label={language === "zh" ? "访问 ql-link GitHub 仓库" : "Visit ql-link GitHub repositories"} title="GitHub"><Github size={20} /></a><button type="button" className="home-language-toggle" onClick={toggleLanguage} aria-label={language === "en" ? "切换为中文" : "Switch to English"}><span className={language === "en" ? "is-active" : ""}>EN</span><i>/</i><span className={language === "zh" ? "is-active" : ""}>中文</span></button><span className="ag-source-nav__divider" /><a href="mailto:jixu0090@gmail.com" className="ag-btn ag-btn--primary site-nav__contact">{language === "zh" ? "联系我" : "Contact Me"}</a><button type="button" className="icon-button site-nav__menu" onClick={() => setOpen(!open)} aria-label={open ? (language === "zh" ? "关闭菜单" : "Close menu") : (language === "zh" ? "打开菜单" : "Open menu")} aria-expanded={open}>{open ? <X size={19} /> : <Menu size={19} />}</button></div>
        </div>
        {open && <div className="site-nav__mobile">{homeLinks.map(item => <Link key={item.to} to={item.to} onClick={() => setOpen(false)}>{item.label}</Link>)}<a href="mailto:jixu0090@gmail.com" onClick={() => setOpen(false)}>{language === "zh" ? "联系我" : "Contact Me"}</a></div>}
      </nav>
    );
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b border-gray-100" style={{ background: "rgba(250,247,241,0.85)" }}>
      <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="font-display font-bold text-xl tracking-tighter text-black flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white bg-gradient-to-tr from-indigo-600 to-purple-500 shadow-lg shadow-indigo-500/20"><span className="font-mono text-xl leading-none -translate-y-[1px]">J</span></div>
          <span>JIXU SYSTEMS</span>
        </Link>
        <div className="hidden md:flex items-center gap-8 font-medium text-sm text-gray-500">
          <Link to="/#about" className="hover:text-indigo-600 transition-colors">关于我</Link>
          <Link to="/portfolio" className={`transition-colors ${location.pathname === "/portfolio" ? "text-indigo-600 font-bold" : "hover:text-indigo-600"}`}>作品集</Link>
          <Link to="/blog" className={`transition-colors ${location.pathname === "/blog" ? "text-indigo-600 font-bold" : "hover:text-indigo-600"}`}>博客</Link>
        </div>
        <div className="flex items-center gap-3">
          <a href={githubUrl} target="_blank" rel="noopener noreferrer" aria-label="访问 ql-link GitHub 仓库" className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-full transition-all"><Github className="w-5 h-5" /></a>
          <a href="mailto:jixu0090@gmail.com" className="p-2 text-gray-400 hover:text-black hover:bg-gray-100 rounded-full transition-all md:hidden"><Mail className="w-5 h-5" /></a>
          <a href="mailto:jixu0090@gmail.com" className="hidden md:inline-flex items-center justify-center h-10 px-6 font-medium text-sm bg-gray-900 text-white rounded-full hover:bg-indigo-600 hover:shadow-lg hover:shadow-indigo-500/30 transition-all duration-300">联系我</a>
        </div>
      </div>
    </nav>
  );
}
