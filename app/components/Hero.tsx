"use client";

import { useState, useEffect } from "react";
import { ChevronDown, Github, Linkedin, Mail } from "lucide-react";

const ROLES = ["Full Stack Developer", "Frontend Developer", "React Developer"];

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = ROLES[roleIndex];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (displayText.length < currentRole.length) {
            setDisplayText(currentRole.slice(0, displayText.length + 1));
          } else {
            setTimeout(() => setIsDeleting(true), 2000);
          }
        } else {
          if (displayText.length > 0) {
            setDisplayText(displayText.slice(0, -1));
          } else {
            setIsDeleting(false);
            setRoleIndex((prev) => (prev + 1) % ROLES.length);
          }
        }
      },
      isDeleting ? 50 : 100
    );
    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-20"
    >
      <div className="max-w-4xl mx-auto text-center space-y-6 animate-fade-in-up">
        <p className="text-[var(--primary)] font-medium">안녕하세요, 저는</p>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[var(--foreground)]">
          김승호
        </h1>
        <div className="min-h-[2.5rem] flex justify-center">
          <span className="text-xl sm:text-2xl md:text-3xl font-semibold text-[var(--primary)]">
            {displayText}
            <span className="animate-pulse border-r-2 border-[var(--primary)] ml-1">
              |
            </span>
          </span>
        </div>
        <p className="text-lg text-[var(--muted)] max-w-2xl mx-auto">
          사용자 경험을 최우선으로 생각하며, 현대적인 웹 기술을 활용하여
          혁신적인 디지털 솔루션을 만들어갑니다.
        </p>

        <div className="flex flex-wrap justify-center gap-4 pt-4">
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("projects");
            }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--primary)] text-white font-medium hover:bg-[var(--primary-dark)] transition-colors shadow-lg hover:shadow-xl"
          >
            프로젝트 보기
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("contact");
            }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border-2 border-[var(--primary)] text-[var(--primary)] font-medium hover:bg-[var(--primary)] hover:text-white transition-colors"
          >
            연락하기
          </a>
        </div>

        <div className="flex justify-center gap-6 pt-8">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full hover:bg-[var(--card-bg)] transition-colors"
            aria-label="GitHub"
          >
            <Github size={24} className="text-[var(--foreground)]" />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full hover:bg-[var(--card-bg)] transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin size={24} className="text-[var(--foreground)]" />
          </a>
          <a
            href="mailto:hello@example.com"
            className="p-2 rounded-full hover:bg-[var(--card-bg)] transition-colors"
            aria-label="이메일"
          >
            <Mail size={24} className="text-[var(--foreground)]" />
          </a>
        </div>
      </div>

      <button
        onClick={() => scrollToSection("about")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 p-2 rounded-full hover:bg-[var(--card-bg)] transition-colors animate-bounce"
        aria-label="아래로 스크롤"
      >
        <ChevronDown size={32} className="text-[var(--muted)]" />
      </button>
    </section>
  );
}
