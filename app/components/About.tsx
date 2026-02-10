"use client";

import { useRef, useEffect, useState } from "react";
import { Download, Briefcase, FolderKanban, Sparkles } from "lucide-react";

const STATS = [
  { icon: Briefcase, label: "경력 연차", value: "5+년" },
  { icon: FolderKanban, label: "완료 프로젝트", value: "20+" },
  { icon: Sparkles, label: "전문 분야", value: "Full Stack" },
];

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-24 px-6 bg-[var(--card-bg)]"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-[var(--foreground)]">
          About Me
        </h2>

        <div
          className={`grid md:grid-cols-2 gap-12 items-center transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <div className="flex justify-center">
            <div className="relative">
              <div className="w-64 h-64 rounded-2xl bg-gradient-to-br from-[var(--primary)] to-[var(--secondary)] overflow-hidden">
                <div className="w-full h-full flex items-center justify-center text-white text-8xl font-bold">
                  김
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-xl bg-[var(--accent)]/20 -z-10" />
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-[var(--foreground)]">
              Passionate Developer
            </h3>
            <div className="space-y-4 text-[var(--muted)] leading-relaxed">
              <p>
                저는 5년 이상의 풀스택 개발 경험을 보유한 개발자입니다. 사용자
                중심의 직관적인 인터페이스를 만들고, 견고한 백엔드 시스템을
                구축하는 데 열정을 갖고 있습니다.
              </p>
              <p>
                React, Next.js, Node.js를 주로 활용하며, 최신 기술 트렌드를
                꾸준히 학습하고 실제 프로젝트에 적용해왔습니다. 팀 협업과
                코드 품질, 테스트 자동화에도 큰 관심을 가지고 있습니다.
              </p>
              <p>
                새로운 기술과 도전을 두려워하지 않으며, 지속적인 성장을 통해
                더 나은 개발자가 되기 위해 노력하고 있습니다.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              {STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="p-4 rounded-xl bg-[var(--background)] border border-[var(--border)] hover:border-[var(--primary)]/50 transition-colors"
                >
                  <stat.icon
                    size={24}
                    className="text-[var(--primary)] mb-2"
                  />
                  <p className="text-2xl font-bold text-[var(--foreground)]">
                    {stat.value}
                  </p>
                  <p className="text-sm text-[var(--muted)]">{stat.label}</p>
                </div>
              ))}
            </div>

            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--primary)] text-white font-medium hover:bg-[var(--primary-dark)] transition-colors"
            >
              <Download size={20} />
              이력서 다운로드
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
