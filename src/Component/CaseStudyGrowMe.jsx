import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import './CaseStudyICatch.css';
import './CaseStudyGrowMe.css';

export default function CaseStudyGrowMe() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="cs-page">

      {/* ── Sticky mini nav ── */}
      <header className="cs-nav">
        <div className="cs-wrap cs-nav-inner">
          <div className="cs-brand">GrowMe</div>
          <nav className="cs-nav-links">
            <a href="#gm-plan">기획</a>
            <a href="#gm-crisis">위기</a>
            <a href="#gm-response">대응</a>
            <a href="#gm-reflection">배운 것</a>
          </nav>
        </div>
      </header>

      {/* ── Hero ── */}
      <section className="cs-band cream cs-hero">
        <div className="cs-wrap">
          <span className="cs-overline">자기성장 멘탈헬스 앱 · 구름톤 유니브 해커톤</span>
          <h1>
            제가 만든 기획 문서가<br />
            <em>팀의 작업 기준</em>이 됐습니다
          </h1>
          <div className="cs-hero-row">
            <p className="cs-lede">
              해커톤 도중 화면 담당자와 연락이 끊겼습니다.
              제가 만든 프로토타입과 화면별 플로우 표가
              팀이 화면을 완성하는 기준이 됐습니다.
              <span className="cs-en-note">
                GrowMe — a mental wellness app planned and prototyped in a 48-hour hackathon.
              </span>
            </p>
            <div className="cs-chips">
              <span className="cs-tag navy">팀장 · 아이디어 기획 · 프로토타입</span>
              <span className="cs-tag">5인 팀</span>
              <span className="cs-tag green">2025.09</span>
              <span className="cs-tag gm-crisis-chip">48시간 해커톤</span>
            </div>
          </div>
          <div className="cs-hero-img">
            <img src={process.env.PUBLIC_URL + '/images/growme.webp'} alt="GrowMe 앱 메인 화면" />
          </div>
        </div>
      </section>

      {/* ── Original Plan ── */}
      <section id="gm-plan" className="cs-band white">
        <div className="cs-wrap">
          <div className="cs-bighead">
            <div className="cs-label">The Plan</div>
            <h2>원래 맡은 역할: 서비스 기획</h2>
            <p className="cs-en-sub">What was planned — before day 2</p>
          </div>

          <div className="gm-plan-grid">
            <div className="gm-plan-card">
              <h4>서비스 기획</h4>
              <p>자기성장 과정에서 동기부여와 멘탈 관리가 어렵다는 문제를 정의하고, 사용자 플로우와 핵심 기능을 설계했습니다.</p>
            </div>
            <div className="gm-plan-card">
              <h4>핵심 기능 정의</h4>
              <ul className="gm-feature-list">
                <li>기분 기록 — 매일 감정 상태 트래킹</li>
                <li>식물 성장 게이미피케이션 — 꾸준한 기록 동기 부여</li>
                <li>AI 캐릭터 '그루' 채팅 — 위로와 대화</li>
                <li>익명 커뮤니티 — 비슷한 고민 공유</li>
              </ul>
            </div>
            <div className="gm-plan-card gm-plan-original">
              <div className="gm-plan-role-label">원래 계획</div>
              <p className="gm-plan-role">기획 전담<br /><span>개발은 다른 팀원이</span></p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Crisis Timeline (navy) ── */}
      <section id="gm-crisis" className="cs-band navy">
        <div className="cs-wrap">
          <div className="cs-bighead" style={{ paddingTop: 0 }}>
            <div className="cs-label">What Happened</div>
            <h2>D+2, 예상치 못한 일이 생겼다</h2>
            <p className="cs-en-sub">A timeline of the unexpected</p>
          </div>

          <div className="gm-timeline">
            <div className="gm-event">
              <div className="gm-event-left">
                <div className="gm-event-day">Day 0</div>
              </div>
              <div className="gm-event-dot gm-dot-normal"></div>
              <div className="gm-event-body">
                <h4>해커톤 시작 · 기획자로 합류</h4>
                <p>팀 구성 완료. 서비스 기획 담당으로 합류. 사용자 플로우와 기능 정의를 시작했습니다.</p>
              </div>
            </div>
            <div className="gm-event">
              <div className="gm-event-left">
                <div className="gm-event-day gm-day-crisis">Day 2</div>
              </div>
              <div className="gm-event-dot gm-dot-crisis"></div>
              <div className="gm-event-body">
                <h4>프론트엔드 담당자 연락 두절</h4>
                <p>화면 구현 담당자와 연락이 닿지 않았습니다. 팀 전체가 멈출 수 있는 위기였습니다.</p>
              </div>
            </div>
            <div className="gm-event">
              <div className="gm-event-left">
                <div className="gm-event-day">Day 2</div>
              </div>
              <div className="gm-event-dot gm-dot-action"></div>
              <div className="gm-event-body">
                <h4>대응: 기획 문서를 기준으로 이어가기</h4>
                <p>화면마다 사용자 행동과 시스템 반응을 정리해 둔 표와 프로토타입을 팀의 작업 기준으로 삼았습니다.</p>
              </div>
            </div>
            <div className="gm-event">
              <div className="gm-event-left">
                <div className="gm-event-day">최종</div>
              </div>
              <div className="gm-event-dot gm-dot-success"></div>
              <div className="gm-event-body">
                <h4>범위를 줄여 데모 완성</h4>
                <p>식물 성장은 6단계에서 4단계로, 요일별 퀴즈 7종은 하루 미션 1개로 줄여 제한된 시간 안에 완성하고 발표했습니다.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Response: 어떻게 대응했나 ── */}
      <section id="gm-response" className="cs-band white">
        <div className="cs-wrap">
          <div className="cs-bighead">
            <div className="cs-label">How I Responded</div>
            <h2>기획 문서가 개발 가이드가 됐습니다</h2>
            <p className="cs-en-sub">Planning artifacts that kept the team moving</p>
          </div>

          <div className="gm-response-list">
            <div className="gm-response-item">
              <div className="gm-resp-num">01</div>
              <div className="gm-resp-body">
                <h4>프로토타입과 플로우 표 작성</h4>
                <p>화면 모양뿐 아니라 사용자가 누르면 무엇이 일어나는지까지 표로 정리했습니다. 덕분에 담당자가 빠진 뒤에도 팀이 같은 기준으로 화면을 이어서 만들 수 있었습니다.</p>
              </div>
            </div>
            <div className="gm-response-item">
              <div className="gm-resp-num">02</div>
              <div className="gm-resp-body">
                <h4>AI가 혼자 답하지 않는 상황 설계</h4>
                <p>대화에서 위험 단어가 나오면 AI가 혼자 답하지 않고 전문 상담을 안내하도록 흐름을 설계했습니다. 상담을 강요하지 않고, 사용자가 선택할 수 있게 했습니다.</p>
              </div>
            </div>
            <div className="gm-response-item">
              <div className="gm-resp-num">03</div>
              <div className="gm-resp-body">
                <h4>기술 구현 난이도 사전 검토의 중요성 인식</h4>
                <p>이 경험을 통해 기획 단계에서 기술 구현 가능성을 함께 검토하는 것이 얼마나 중요한지 체득했습니다. 기획자가 개발을 이해해야 하는 이유를 실감했습니다.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Reflection ── */}
      <section id="gm-reflection" className="cs-band cream">
        <div className="cs-wrap">
          <div className="cs-bighead">
            <div className="cs-label">Reflection</div>
            <h2>예상 밖의 경험에서 배운 것</h2>
            <p className="cs-en-sub">What unexpected challenges taught me</p>
          </div>

          <div className="gm-reflection-cards">
            <div className="gm-reflection-card">
              <div className="gm-ref-icon">🔁</div>
              <h4>기획과 개발은 연결되어 있다</h4>
              <p>화면별 동작까지 적어 둔 문서는 만드는 사람이 바뀌어도 기준이 됐습니다. 기획서는 개발에 바로 쓸 수 있어야 한다는 것을 배웠습니다.</p>
            </div>
            <div className="gm-reflection-card">
              <div className="gm-ref-icon">⚡</div>
              <h4>줄이는 것도 기획이다</h4>
              <p>시간이 부족할 때는 기능을 더하기보다, 꼭 필요한 것만 남기는 결정이 서비스를 완성하게 했습니다.</p>
            </div>
            <div className="gm-reflection-card">
              <div className="gm-ref-icon">📐</div>
              <h4>기획 단계에서 기술 검토 필수</h4>
              <p>구현 난이도를 사전에 파악했다면 더 현실적인 기획이 가능했을 것입니다. PM은 기술과 기획 사이를 잇는 사람이어야 합니다.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 화면 스크린샷 ── */}
      <section className="cs-band cream">
        <div className="cs-wrap">
          <div className="cs-bighead">
            <div className="cs-label">Screenshots</div>
            <h2>앱 화면</h2>
          </div>
          <div className="cs-screens-gallery">
            <img src={process.env.PUBLIC_URL + '/images/growme2.png'} alt="GrowMe 화면 2" />
            <img src={process.env.PUBLIC_URL + '/images/growme3.webp'} alt="GrowMe 화면 3" />
            <img src={process.env.PUBLIC_URL + '/images/growme4.webp'} alt="GrowMe 화면 4" />
            <img src={process.env.PUBLIC_URL + '/images/growme5.webp'} alt="GrowMe 화면 5" />
            {/* 이미지 추가 슬롯 */}
            <div className="cs-img-slot">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
              <span>이미지<br />추가 예정</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── My Role ── */}
      <section className="cs-band navy cs-role-section">
        <div className="cs-wrap">
          <div className="cs-label" style={{ color: 'var(--cs-blue)' }}>My Role · Planning</div>
          <h2>기획부터 프로토타입까지 맡았습니다</h2>
          <p className="cs-en-sub">Planning and prototyping in one hackathon.</p>
          <div className="cs-role-flow">
            <span className="cs-rf">서비스 기획</span>
            <span className="cs-ar">→</span>
            <span className="cs-rf">프로토타입</span>
            <span className="cs-ar">→</span>
            <span className="cs-rf">범위 조정</span>
            <span className="cs-ar">→</span>
            <span className="cs-rf">데모 발표</span>
          </div>
          <div className="cs-role-grid">
            <div className="cs-rc">
              <div className="cs-rn">01 Planning</div>
              <h4>서비스 기획 · 플로우 설계</h4>
              <p>사용자 니즈 분석부터 핵심 기능 정의, 사용자 플로우 설계까지 기획 전반을 담당했습니다.</p>
            </div>
            <div className="cs-rc">
              <div className="cs-rn">02 Prototype</div>
              <h4>프로토타입 제작</h4>
              <p>주요 화면의 프로토타입을 만들고, 화면별 사용자 행동과 시스템 반응을 표로 정리했습니다. 화면 개발은 팀원이 맡았습니다.</p>
            </div>
            <div className="cs-rc">
              <div className="cs-rn">03 Scope</div>
              <h4>범위 조정 · 팀 운영</h4>
              <p>팀장으로서 48시간 안에 끝낼 수 있도록 기능 범위를 줄이고, 팀이 같은 기준으로 작업하게 했습니다.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="cs-band cream cs-foot">
        <div className="cs-wrap">
          <button className="cs-back" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
            ↑ 맨 위로
          </button>
          <div style={{ textAlign: 'right' }}>
            <div className="cs-nm">김수림 · Sulim Kim</div>
            <div className="cs-ct">Service Planner / PM &nbsp;·&nbsp; joy06270@naver.com</div>
            <div style={{ marginTop: 12 }}>
              <Link to="/projects" style={{ fontFamily: 'var(--cs-en)', fontSize: 13, color: 'var(--cs-blue-700)', textDecoration: 'none', fontWeight: 600 }}>
                ← 모든 프로젝트 보기
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}