import { useEffect, useState } from "react";

const PROJECTS = [
  {
    num: "01",
    title: "iCatch — AI CCTV 케어 플랫폼",
    tags: ["팀장", "제스처 소통 기능 기획", "무활동 자동 신고", "소통 방식 개선"],
    to: "#icatch",
  },
  {
    num: "02",
    title: "무한주차 — AI 실시간 주차 안내 서비스",
    tags: ["아이디어 기획", "테스트로 팀 설득", "정확도 98%", "최우수상·우수상"],
    to: "#parking",
  },
  {
    num: "03",
    title: "Farm2you — 농산물 직거래 플랫폼",
    tags: ["팀장", "난이도별 역할 분배", "기획서·Figma·API 명세", "팀 대표 발표"],
    to: "#farm2you",
  },
  {
    num: "04",
    title: "GrowMe — 자기성장·멘탈헬스 앱",
    tags: ["팀장", "AI 상담 기능 기획", "프론트엔드 공백 대응", "해커톤"],
    to: "#growme",
  },
];

const CHECKLIST = [
  "문제 정의", "MVP 범위 설정", "유저 플로우 설계",
  "테스트로 팀 설득", "팀장 3회", "수상 2회",
];

export default function Index() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 60);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className={`index-page ${visible ? "visible" : ""}`}>

      {/* 플래너 표지 */}
      <section className="planner-cover">
        <div className="cover-sheet">
          <div className="cover-top">
            <span><span className="pulse" aria-hidden="true" /><b>PLANNER 2026</b> · 서비스 기획 · PM</span>
            <span>PORTFOLIO — VOL.01</span>
          </div>

          <h2 className="hero-giant-title">
            <span className="hero-line"><span>근거로 설득하는</span></span>
            <span className="hero-line"><span>서비스 <em>기획자</em></span></span>
          </h2>
          <span className="cover-memo">← 의견이 갈리면 테스트 결과로 정합니다</span>

          <div className="cover-grid">
            <div>
              <p className="cover-label">PROFILE</p>
              <div className="cover-row"><span>NAME</span><b>김수림</b></div>
              <div className="cover-row"><span>ROLE</span><b>서비스 기획 · PM</b></div>
              <div className="cover-row"><span>GOAL</span><b>여러 직군과 같은 언어로, 사용자를 위한 서비스를</b></div>
            </div>
            <div>
              <p className="cover-label">DONE LIST ✓</p>
              <ul className="cover-todo">
                {CHECKLIST.map((w, i) => (
                  <li key={w} style={{ "--i": i }}><i aria-hidden="true" />{w}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="cover-cta">
            <a href="#projects" className="btn btn-primary">프로젝트 펼쳐보기 →</a>
            <a href="#about" className="btn btn-secondary">About Me</a>
          </div>
        </div>
      </section>

      {/* Intro — text left, photo right */}
      <section className="intro-section">
        <div className="intro-left">
          <p className="intro-greeting">안녕하세요,</p>

          <div className="intro-role-line">
            <span className="intro-badge">성장하는</span>
            <p className="intro-role-text">서비스 기획자</p>
          </div>

          <h1 className="intro-name">
            <em>김수림</em>입니다.
          </h1>

          <p className="intro-desc">
            Java·Spring Boot로 백엔드를 직접 개발하다가, 코드보다 문제를 정의하고
            기획서를 쓰는 일이 더 즐겁다는 걸 알게 됐습니다. 세 번 팀장을 맡으며
            의견이 갈리면 테스트 결과로 설득하고, 팀원 수준에 맞춰 일을 나눴습니다.
          </p>
          <p className="intro-goal">
            여러 직군과 같은 언어로 이야기하며, 사용자를 위한 서비스를 만들고 싶습니다.
          </p>

        </div>

        <div className="intro-right">
          <div className="profile-photo-frame">
            <img
              src={process.env.PUBLIC_URL + "/images/증명사진.jpg"}
              alt="김수림 프로필"
            />
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <div className="hero-stats-bar">
        <div className="stats-inner">
          <div className="stat-item">
            <span className="stat-number">4</span>
            <span className="stat-label">프로젝트 기획 경험</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">3</span>
            <span className="stat-label">팀장 경험</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">2</span>
            <span className="stat-label">수상 경력</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">4년+</span>
            <span className="stat-label">고객 응대 현장 경험</span>
          </div>
        </div>
      </div>

      {/* Featured projects */}
      <section className="featured-section">
        <div className="featured-section-header">
          <h2>Featured Projects</h2>
          <a href="#projects" className="btn btn-secondary" style={{ fontSize: 13, padding: "6px 16px" }}>
            전체 보기 →
          </a>
        </div>

        <div className="featured-list">
          {PROJECTS.map((p) => (
            <a key={p.num} href={p.to} className="featured-list-item">
              <span className="feat-num">{p.num}</span>
              <div className="feat-body">
                <div className="feat-title">{p.title}</div>
                <div className="feat-tags">
                  {p.tags.map((t) => (
                    <span key={t} className="feat-tag">{t}</span>
                  ))}
                </div>
              </div>
              <svg className="feat-arrow" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="5" y1="12" x2="19" y2="12"/>
                <polyline points="12 5 19 12 12 19"/>
              </svg>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
