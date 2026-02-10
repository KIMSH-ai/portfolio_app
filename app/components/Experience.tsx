"use client";

import { useState, useRef, useEffect } from "react";
import { Briefcase, GraduationCap, Award } from "lucide-react";

const TABS = [
  { id: "career", label: "경력", icon: Briefcase },
  { id: "education", label: "학력", icon: GraduationCap },
  { id: "certification", label: "자격증", icon: Award },
];

const CAREER = [
  {
    company: "테크 솔루션즈",
    role: "시니어 풀스택 개발자",
    period: "2022.01 - 현재",
    description: "이커머스 플랫폼 및 B2B SaaS 제품 개발. 팀 리드 역할 수행.",
  },
  {
    company: "스타트업 XYZ",
    role: "프론트엔드 개발자",
    period: "2020.03 - 2021.12",
    description: "React/TypeScript 기반 웹 애플리케이션 개발. 사용자 경험 개선에 기여.",
  },
  {
    company: "디지털 에이전시",
    role: "주니어 개발자",
    period: "2019.01 - 2020.02",
    description: "랜딩 페이지 및 마케팅 웹사이트 개발.",
  },
];

const EDUCATION = [
  {
    company: "OO대학교",
    role: "컴퓨터공학 석사",
    period: "2017.03 - 2019.02",
    description: "소프트웨어 공학 전공. 웹 기술 및 분산 시스템 연구.",
  },
  {
    company: "OO대학교",
    role: "컴퓨터공학 학사",
    period: "2013.03 - 2017.02",
    description: "컴퓨터공학과 졸업. 학과 우수상 수상.",
  },
];

const CERTIFICATION = [
  {
    company: "AWS",
    role: "Solutions Architect - Associate",
    period: "2023.06",
    description: "AWS 클라우드 아키텍처 설계 및 구축 역량 인증.",
  },
  {
    company: "정보처리기사",
    role: "한국산업인력공단",
    period: "2018.11",
    description: "소프트웨어 개발 및 데이터베이스 분야 국가공인 자격증.",
  },
];

const DATA: Record<string, typeof CAREER> = {
  career: CAREER,
  education: EDUCATION,
  certification: CERTIFICATION,
};

export function Experience() {
  const [activeTab, setActiveTab] = useState("career");
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const items = DATA[activeTab];

  return (
    <section id="experience" ref={sectionRef} className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-[var(--foreground)]">
          Experience
        </h2>

        <div
          className={`flex justify-center gap-2 mb-12 transition-all duration-500 ${
            isVisible ? "opacity-100" : "opacity-0"
          }`}
        >
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-colors ${
                activeTab === tab.id
                  ? "bg-[var(--primary)] text-white"
                  : "bg-[var(--card-bg)] text-[var(--muted)] hover:text-[var(--foreground)] border border-[var(--border)]"
              }`}
            >
              <tab.icon size={20} />
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative">
          <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-[var(--border)] md:left-1/2 md:-translate-x-px" />

          <div className="space-y-8">
            {items.map((item, index) => (
              <div
                key={`${activeTab}-${index}`}
                className={`relative flex flex-col md:flex-row gap-6 transition-all duration-700 delay-${index * 100} ${
                  isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
                }`}
              >
                <div className="md:w-1/2 md:pr-12 md:text-right">
                  <p className="text-sm font-semibold text-[var(--primary)]">
                    {item.period}
                  </p>
                  <h3 className="text-lg font-bold text-[var(--foreground)]">
                    {item.company}
                  </h3>
                </div>
                <div className="absolute left-4 top-2 w-3 h-3 rounded-full bg-[var(--primary)] md:left-1/2 md:-translate-x-1/2" />
                <div className="md:w-1/2 md:pl-12 ml-10 md:ml-0">
                  <h4 className="font-semibold text-[var(--foreground)] mb-2">
                    {item.role}
                  </h4>
                  <p className="text-[var(--muted)] text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
