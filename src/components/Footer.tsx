import { ArrowRight, Github, Lock, Origami } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

export function Footer() {
  const location = useLocation();
  if (location.pathname === "/") {
    return (
      <footer className="ag-footer ag-source-footer">
        <div className="ag-shell ag-footer__grid">
          <div className="ag-footer__brand"><Link to="/" className="ag-source-brand"><Origami size={25} /><span>JIXU</span><small>SYSTEMS</small></Link><p>Backend engineering, distributed systems, and AI products built with clarity.</p></div>
          <div className="ag-footer__links"><h3>Computer Brain</h3><Link to="/blog">Voice Synthesis</Link><Link to="/portfolio">Neuralink</Link><Link to="/interview">Memory Augmentation</Link><Link to="/blog">Memory Search</Link></div>
          <div className="ag-footer__links"><h3>Company</h3><a href="#future">About Us</a><Link to="/portfolio">Careers</Link><Link to="/blog">Blog</Link><a href="mailto:jixu0090@gmail.com">Contact</a></div>
          <div className="ag-footer__join"><h3>Join the evolution</h3><p>Get the latest neural augmentation updates, research, and breakthroughs delivered to your inbox.</p><label className="ag-newsletter"><input type="email" placeholder="Enter your email" /><button type="button" aria-label="Join the evolution"><ArrowRight size={16} /></button></label><small>Join 50,000+ enhanced humans.</small></div>
        </div>
        <div className="ag-shell ag-footer__bottom"><span>© {new Date().getFullYear()} JIXU SYSTEMS. All rights reserved.</span><div><a href="#terms">Terms</a><a href="#privacy">Privacy</a><a href="#cookies">Cookies</a></div></div>
      </footer>
    );
  }
  return (
    <footer className="bg-white border-t border-gray-100 py-12 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center md:items-start">
          <div className="font-sans font-bold text-xl tracking-tighter text-black flex items-center gap-2 mb-2">
            <div className="w-6 h-6 bg-black rounded-md flex items-center justify-center text-white"><span className="font-mono text-sm leading-none -translate-y-[1px]">J</span></div>
            <span>JIXU SYSTEMS</span>
          </div>
          <p className="text-sm text-gray-500 font-mono">&copy; {new Date().getFullYear()} Jixu. All rights reserved.</p>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/admin" className="p-3 text-gray-300 hover:text-indigo-600 hover:bg-indigo-50 rounded-full transition-all" title="内容管理后台"><Lock className="w-5 h-5" /></Link>
          <a href="https://github.com/jixua" target="_blank" rel="noopener noreferrer" className="p-3 text-gray-400 hover:text-black hover:bg-gray-100 rounded-full transition-all"><Github className="w-5 h-5" /></a>
        </div>
      </div>
    </footer>
  );
}
