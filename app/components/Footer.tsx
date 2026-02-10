"use client";

import { ChevronUp, Github, Linkedin, Mail } from "lucide-react";

const FOOTER_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="py-12 px-6 border-t border-[var(--border)]">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-wrap justify-center gap-6">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href.slice(1))}
                className="text-sm text-[var(--muted)] hover:text-[var(--primary)] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="flex gap-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full hover:bg-[var(--card-bg)] transition-colors"
              aria-label="GitHub"
            >
              <Github size={20} className="text-[var(--muted)]" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full hover:bg-[var(--card-bg)] transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} className="text-[var(--muted)]" />
            </a>
            <a
              href="mailto:hello@example.com"
              className="p-2 rounded-full hover:bg-[var(--card-bg)] transition-colors"
              aria-label="이메일"
            >
              <Mail size={20} className="text-[var(--muted)]" />
            </a>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-[var(--border)] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-[var(--muted)]">
            © {new Date().getFullYear()} Portfolio. All rights reserved.
          </p>
          <p className="text-sm text-[var(--muted)]">
            마지막 업데이트: {new Date().toLocaleDateString("ko-KR")}
          </p>
        </div>
        <div className="flex justify-center mt-6">
          <button
            onClick={scrollToTop}
            className="p-2 rounded-full bg-[var(--primary)] text-white hover:bg-[var(--primary-dark)] transition-colors"
            aria-label="페이지 맨 위로"
          >
            <ChevronUp size={24} />
          </button>
        </div>
      </div>
    </footer>
  );
}
