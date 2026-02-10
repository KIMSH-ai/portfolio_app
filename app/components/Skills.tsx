"use client";

import { useRef, useEffect, useState } from "react";

const SKILLS = {
  Frontend: [
    { name: "React", level: 90, tooltip: "컴포넌트 기반 개발, Hooks, 상태관리" },
    { name: "Next.js", level: 85, tooltip: "App Router, SSR, SSG" },
    { name: "TypeScript", level: 88, tooltip: "타입 안정성, 제네릭" },
    { name: "Tailwind CSS", level: 92, tooltip: "유틸리티 퍼스트 스타일링" },
  ],
  Backend: [
    { name: "Node.js", level: 85, tooltip: "Express, NestJS" },
    { name: "Python", level: 78, tooltip: "Django, FastAPI" },
    { name: "PostgreSQL", level: 80, tooltip: "쿼리 최적화, 인덱싱" },
    { name: "MongoDB", level: 75, tooltip: "NoSQL 스키마 설계" },
  ],
  "Tools & Others": [
    { name: "Git", level: 90, tooltip: "Git Flow, CI/CD" },
    { name: "Docker", level: 82, tooltip: "컨테이너화, Docker Compose" },
    { name: "AWS", level: 70, tooltip: "EC2, S3, Lambda" },
    { name: "Figma", level: 75, tooltip: "UI/UX 프로토타이핑" },
  ],
};

export function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [animatedLevels, setAnimatedLevels] = useState<Record<string, number>>({});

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

  useEffect(() => {
    if (!isVisible) return;

    const allSkills = Object.values(SKILLS).flat();
    const timers: NodeJS.Timeout[] = [];

    allSkills.forEach((skill, index) => {
      const timer = setTimeout(() => {
        setAnimatedLevels((prev) => ({
          ...prev,
          [skill.name]: skill.level,
        }));
      }, index * 80);

      timers.push(timer);
    });

    return () => timers.forEach(clearTimeout);
  }, [isVisible]);

  return (
    <section id="skills" ref={sectionRef} className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-[var(--foreground)]">
          Skills
        </h2>

        <div className="space-y-12">
          {Object.entries(SKILLS).map(([category, skills]) => (
            <div
              key={category}
              className={`transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <h3 className="text-xl font-semibold text-[var(--primary)] mb-6">
                {category}
              </h3>
              <div className="space-y-4">
                {skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="group relative"
                    title={skill.tooltip}
                  >
                    <div className="flex justify-between mb-2">
                      <span className="font-medium text-[var(--foreground)]">
                        {skill.name}
                      </span>
                      <span className="text-sm text-[var(--muted)]">
                        {animatedLevels[skill.name] ?? 0}%
                      </span>
                    </div>
                    <div className="h-2 bg-[var(--card-bg)] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] rounded-full transition-all duration-1000 ease-out"
                        style={{
                          width: `${animatedLevels[skill.name] ?? 0}%`,
                        }}
                      />
                    </div>
                    <div className="absolute bottom-full left-0 mb-2 px-3 py-2 bg-[var(--foreground)] text-[var(--background)] text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10 whitespace-nowrap">
                      {skill.tooltip}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
