import { useRef, useEffect, useState } from 'react';

export function About() {
  const introRef = useRef(null);
  const valuesRef = useRef(null);
  const whyMeRef = useRef(null);
  const [visibleSections, setVisibleSections] = useState({});

  useEffect(() => {
    const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setVisibleSections((prev) => ({
                ...prev,
                [entry.target.id]: true,
              }));
            }
          });
        },
        {threshold: 0.1}
    );

    const sections = [introRef.current, valuesRef.current, whyMeRef.current];
    sections.forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => {
      sections.forEach((section) => {
        if (section) observer.unobserve(section);
      });
    };
  }, []);

  return (
      <div className="about-page">
        <div className="container">
          {/* Page Header */}
          <header className="page-header">
            <h1>About Me</h1>
            <p className="page-subtitle">
              근거로 설득하는 서비스 기획자
            </p>
          </header>

          {/* Introduction Section */}
          <section
              ref={introRef}
              id="intro"
              className={`about-section ${visibleSections.intro ? 'visible' : ''}`}
          >
            <div className="section-content">
              <div className="intro-text">
                <h2>소개</h2>
                <p>
                  안녕하세요, <strong>개발자로 시작해 기획자로 성장한 김수림</strong>입니다.
                </p>
                <p>
                  컴퓨터공학을 전공하며 Java·Spring Boot로 백엔드를 개발했습니다.
                  그런데 무한주차를 기획하며 <em>'이 기능이 왜 필요한가'</em>를 먼저 묻는 일이 더 재미있다는 걸 알게 됐고,
                  구름톤 유니브 기획 파트에서 본격적으로 서비스 기획을 배웠습니다.
                </p>
                <p>
                  카페에서 4년 넘게 일하며 사용자의 불편을 가까이서 봐 왔습니다.
                  기술을 이해하면서도 쓰는 사람의 시선으로 문제를 바라볼 수 있는 것이 저의 강점입니다.
                  {' '}<strong>여러 직군과 같은 언어로 이야기하며 사용자를 위한 서비스를 만들고 싶습니다.</strong>
                </p>
              </div>

              <div className="profile-card">
                <div className="profile-image">
                  <div className="profile-placeholder">
                    <span>KSL</span>
                  </div>
                </div>
                <div className="profile-info">
                  <h3>김수림</h3>
                  <p>가천대학교 컴퓨터공학과 졸업 (2026.02)</p>
                  <p className="profile-tag">서비스 기획 · PM · 데이터 분석</p>
                  <div className="profile-links">
                    <a href="mailto:joy06270@naver.com">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                        <polyline points="22,6 12,13 2,6"/>
                      </svg>
                      Email
                    </a>
                    <a href="https://github.com/k-sulim" target="_blank" rel="noopener noreferrer">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                        <path
                            d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                      </svg>
                      GitHub
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Values Section */}
          <section
              ref={valuesRef}
              id="values"
              className={`about-section ${visibleSections.values ? 'visible' : ''}`}
          >
            <h2>가치관</h2>
            <div className="values-grid">
              <div className="value-card">
                <div className="value-icon">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <circle cx="12" cy="12" r="10"/>
                    <path d="M12 8v4l3 3"/>
                  </svg>
                </div>
                <h3>문제 중심 사고</h3>
                <p>기능보다 "왜 필요한가"를 먼저 묻습니다.</p>
               </div>


              <div className="value-card">
                <div className="value-icon">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                    <circle cx="9" cy="7" r="4"/>
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                  </svg>
                </div>
                <h3>사용자 중심</h3>
                <p>카페 4년, 쓰는 사람의 불편을 먼저 봅니다.</p>
              </div>

              <div className="value-card">
                <div className="value-icon">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                    <path d="M2 17l10 5 10-5"/>
                    <path d="M2 12l10 5 10-5"/>
                  </svg>
                </div>
                <h3>근거로 결정</h3>
                <p>의견이 갈리면 테스트 결과로 정합니다.</p>
              </div>
            </div>
          </section>

          {/* Why Me Section */}
          <section
              ref={whyMeRef}
              id="whyMe"
              className={`about-section ${visibleSections.whyMe ? 'visible' : ''}`}
          >
            <h2>함께 일하는 방식</h2>
            <p className="why-lead">
              팀장과 기획을 맡으며 생긴 습관입니다. 모두 실제 프로젝트에서 있었던 일입니다.
            </p>
            <div className="why-me-grid">
              <div className="why-card">
                <span className="why-number">01</span>
                <span className="why-where">무한주차</span>
                <h3>의견이 갈리면 테스트 결과로 설득합니다</h3>
                <p>
                  팀원들은 데이터를 다루기 쉬운 2구역 촬영을 원했습니다. 저는 화질이 떨어져 인식 오류가
                  늘 것이라 보고 카메라 3대로 3구역을 나누자고 제안했습니다. 카메라 둘 자리는 옥상·창문·계단 쪽을
                  직접 찾아왔고, <strong>테스트에서 인식률이 오르자 팀원들도 동의했습니다.</strong>
                </p>
                <p className="why-result">정확도 98% · 학과 최우수상 · 교내 경진대회 우수상</p>
              </div>

              <div className="why-card">
                <span className="why-number">02</span>
                <span className="why-where">Farm2you · 6인</span>
                <h3>팀원 수준에 맞춰 일을 나눕니다</h3>
                <p>
                  프로젝트가 처음인 1학년과 경험자가 섞인 팀이었습니다. 기능을 난이도별로 나눠 맡기고,
                  {' '}<strong>"모두 한 가지씩 새 기술에 도전한다"</strong>는 원칙을 세웠습니다.
                  기획서·Figma 프로토타입·API 명세서를 직접 써서 개발팀과 기획 의도를 맞췄습니다.
                </p>
                <p className="why-result">팀 대표 발표</p>
              </div>

              <div className="why-card">
                <span className="why-number">03</span>
                <span className="why-where">iCatch · 팀장</span>
                <h3>소통이 어긋나면 방식을 바꿉니다</h3>
                <p>
                  채팅으로 API 연결 방식을 설명하다 서로 다른 이야기를 하는 일이 생겼습니다.
                  그 뒤로는 간단한 문제가 아니면 화면 공유 통화나 대면 회의로 바꿨고,
                  {' '}<strong>누가 어떤 기능을 고쳤는지 노션에 기록하자 오류 원인을 찾는 시간도 줄었습니다.</strong>
                </p>
              </div>

              <div className="why-card">
                <span className="why-number">04</span>
                <span className="why-where">iCatch · 팀장</span>
                <h3>범위와 우선순위는 한 명씩 확인하고 정합니다</h3>
                <p>
                  필수 기능과 부가 기능을 나눈 뒤 AI·백엔드·IoT 담당자와 한 명씩 이야기하며 구현 가능 여부를 확인했습니다.
                  제스처 오작동이 반복되자 <strong>보호자가 앱을 믿지 못하게 되는 문제</strong>로 보고 우선순위를 올렸습니다.
                </p>
                <p className="why-result">배포 기준 설계: mAP@0.5 85% 이상 · 1,000회 반복 시 오류 10% 이내</p>
              </div>
            </div>
          </section>

          {/* Education Section */}
          <section className="about-section education-section">
            <h2>Education</h2>
            <div className="education-card">
              <div className="edu-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
                  <path d="M6 12v5c3 3 9 3 12 0v-5"/>
                </svg>
              </div>
              <div className="edu-content">
                <h3>가천대학교 컴퓨터공학과</h3>
                <p className="edu-period">2024.03 – 2026.02 (학사 졸업 · 편입)</p>
                <ul className="edu-details">
                  <li>
                    <strong>주요 과목:</strong> 컴퓨터 구조, 운영체제, 디지털콘텐츠기획
                  </li>
                  <li>
                    <strong>활동:</strong> 코드인 개발 동아리, 구름톤 유니브 4기 기획 파트
                  </li>
                  <li>
                    <strong>수상:</strong> P-학기제 최우수상, P-학기제 학생경진대회 우수상
                  </li>
                </ul>
              </div>
            </div>
            <div className="education-card">
              <div className="edu-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
                  <path d="M6 12v5c3 3 9 3 12 0v-5"/>
                </svg>
              </div>
              <div className="edu-content">
                <h3>한양여자대학교 스마트IT과</h3>
                <p className="edu-period">2020.03 – 2023.01 (전문학사 졸업)</p>
                <ul className="edu-details">
                  <li>
                    <strong>주요 과목:</strong> 자료구조, 알고리즘, 데이터베이스, 네트워크
                  </li>
                  <li>
                    <strong>자격증:</strong> 네트워크관리사 2급 취득, GTQ 포토샵 1급 취득, 워드프로세서 취득
                  </li>
                </ul>
              </div>
            </div>
          </section>
        </div>
      </div>
  );
}