"use client";

import { useState, useRef, useEffect } from "react";
import { ExternalLink, Github, X } from "lucide-react";

const PROJECTS = [
  {
    id: 1,
    title: "이커머스 플랫폼",
    description: "Next.js 기반 풀스택 이커머스 솔루션. 결제, 재고관리, 관리자 대시보드 포함.",
    image: "/project-1.jpg",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Stripe"],
    category: "web",
    demoUrl: "https://example.com",
    githubUrl: "https://github.com",
    details: {
      description: "대규모 이커머스 플랫폼을 설계하고 개발했습니다. 실시간 재고 관리, 쿠폰 시스템, 리뷰 기능 등을 구현했습니다.",
      features: ["상품 검색/필터링", "장바구니 & 위시리스트", "결제 시스템 (Stripe)", "관리자 대시보드"],
      role: "풀스택 개발 (60%), 기획 참여 (20%)",
    },
  },
  {
    id: 2,
    title: "실시간 협업 툴",
    description: "WebSocket 기반 실시간 문서 편집 및 화상 회의 애플리케이션",
    image: "/project-2.jpg",
    tags: ["React", "Node.js", "Socket.io", "WebRTC"],
    category: "web",
    demoUrl: "https://example.com",
    githubUrl: "https://github.com",
    details: {
      description: "Google Docs 스타일의 실시간 협업 편집기와 화상 회의를 결합한 웹 애플리케이션입니다.",
      features: ["실시간 문서 편집", "화상/음성 통화", "화면 공유", "채팅 기능"],
      role: "프론트엔드 리드 (70%)",
    },
  },
  {
    id: 3,
    title: "날씨 대시보드",
    description: "다양한 API를 활용한 맞춤형 날씨 정보 대시보드",
    image: "/project-3.jpg",
    tags: ["React", "Chart.js", "Open Weather API"],
    category: "frontend",
    demoUrl: "https://example.com",
    githubUrl: "https://github.com",
    details: {
      description: "여러 날씨 API를 통합하여 직관적인 대시보드로 시각화했습니다.",
      features: ["실시간 날씨", "예보 차트", "위치 기반 검색", "다크모드"],
      role: "프론트엔드 개발 (100%)",
    },
  },
  {
    id: 4,
    title: "모바일 핀테크 앱",
    description: "React Native로 개발한 모바일 뱅킹 애플리케이션",
    image: "/project-4.jpg",
    tags: ["React Native", "Firebase", "Redux"],
    category: "mobile",
    demoUrl: "https://example.com",
    githubUrl: "https://github.com",
    details: {
      description: "안전한 금융 거래를 위한 모바일 뱅킹 앱입니다.",
      features: ["계좌 조회/이체", "QR 결제", "푸시 알림", "생체 인증"],
      role: "모바일 개발 (50%)",
    },
  },
];

const CATEGORIES = [
  { id: "all", label: "전체" },
  { id: "web", label: "웹" },
  { id: "frontend", label: "프론트엔드" },
  { id: "mobile", label: "모바일" },
];

const PLACEHOLDER_IMAGE = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'%3E%3Crect fill='%23e2e8f0' width='400' height='300'/%3E%3Ctext fill='%2394a3b8' font-family='sans-serif' font-size='24' x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle'%3EProject Image%3C/text%3E%3C/svg%3E";

export function Projects() {
  const [filter, setFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState<typeof PROJECTS[0] | null>(null);

  const filteredProjects =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-24 px-6 bg-[var(--card-bg)]">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-[var(--foreground)]">
          Projects
        </h2>

        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                filter === cat.id
                  ? "bg-[var(--primary)] text-white"
                  : "bg-[var(--background)] text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--border)]"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={() => setSelectedProject(project)}
            />
          ))}
        </div>
      </div>

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}

function ProjectCard({
  project,
  onSelect,
}: {
  project: (typeof PROJECTS)[0];
  onSelect: () => void;
}) {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );
    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <article
      ref={cardRef}
      className={`group rounded-2xl overflow-hidden bg-[var(--background)] border border-[var(--border)] hover:border-[var(--primary)]/50 hover:shadow-xl transition-all duration-500 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      <div className="relative h-48 bg-[var(--border)] overflow-hidden">
        <img
          src={PLACEHOLDER_IMAGE}
          alt={project.title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-semibold text-[var(--foreground)] mb-2">
          {project.title}
        </h3>
        <p className="text-[var(--muted)] text-sm mb-4 line-clamp-2">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-1 text-xs rounded-md bg-[var(--primary)]/10 text-[var(--primary)]"
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="flex gap-3">
          <button
            onClick={onSelect}
            className="flex-1 py-2 px-4 rounded-lg bg-[var(--primary)] text-white text-sm font-medium hover:bg-[var(--primary-dark)] transition-colors"
          >
            상세보기
          </button>
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg border border-[var(--border)] hover:bg-[var(--card-bg)] transition-colors"
            aria-label="Live Demo"
          >
            <ExternalLink size={18} />
          </a>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg border border-[var(--border)] hover:bg-[var(--card-bg)] transition-colors"
            aria-label="GitHub"
          >
            <Github size={18} />
          </a>
        </div>
      </div>
    </article>
  );
}

function ProjectModal({
  project,
  onClose,
}: {
  project: (typeof PROJECTS)[0];
  onClose: () => void;
}) {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="bg-[var(--background)] rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-fade-in-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 flex justify-end p-4 bg-[var(--background)] z-10">
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-[var(--card-bg)] transition-colors"
            aria-label="닫기"
          >
            <X size={24} />
          </button>
        </div>
        <div className="px-6 pb-8">
          <div className="h-48 rounded-xl bg-[var(--border)] mb-6 overflow-hidden">
            <img
              src={PLACEHOLDER_IMAGE}
              alt={project.title}
              className="w-full h-full object-cover"
            />
          </div>
          <h2 className="text-2xl font-bold text-[var(--foreground)] mb-4">
            {project.title}
          </h2>
          <p className="text-[var(--muted)] mb-6">
            {project.details.description}
          </p>
          <div className="space-y-4 mb-6">
            <h4 className="font-semibold text-[var(--foreground)]">주요 기능</h4>
            <ul className="list-disc list-inside text-[var(--muted)] space-y-1">
              {project.details.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>
          <p className="text-sm text-[var(--muted)] mb-6">
            <strong>역할:</strong> {project.details.role}
          </p>
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-1 text-xs rounded-md bg-[var(--primary)]/10 text-[var(--primary)]"
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="flex gap-3">
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--primary)] text-white font-medium hover:bg-[var(--primary-dark)] transition-colors"
            >
              <ExternalLink size={18} />
              Live Demo
            </a>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[var(--border)] hover:bg-[var(--card-bg)] transition-colors"
            >
              <Github size={18} />
              GitHub
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
