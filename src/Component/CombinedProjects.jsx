import { useEffect, useState } from 'react';
import './CaseStudyICatch.css';
import './CombinedProjects.css';

const PUB = process.env.PUBLIC_URL;

const NAV_ITEMS = [
  { id: 'icatch',   label: 'iCatch' },
  { id: 'parking',  label: '무한주차' },
  { id: 'farm2you', label: 'Farm2you' },
  { id: 'growme',   label: 'GrowMe' },
];

const NAV_OFFSET = 88 + 52; // main pill nav (88px) + project tab nav (52px)

export default function CombinedProjects() {
  const [activeId, setActiveId] = useState('icatch');
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (e) => { if (e.key === 'Escape') setLightbox(null); };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [lightbox]);

  const openLightbox = (e) => {
    if (e.target.tagName === 'IMG') {
      setLightbox({ src: e.target.src, alt: e.target.alt });
    }
  };

  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (hash && NAV_ITEMS.some(n => n.id === hash)) {
      // small delay so the page finishes rendering before scrolling
      setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET;
          window.scrollTo({ top, behavior: 'smooth' });
          setActiveId(hash);
        }
      }, 120);
    } else {
      window.scrollTo(0, 0);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { threshold: 0, rootMargin: `-${NAV_OFFSET}px 0px -40% 0px` }
    );

    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  return (
    <div className="cs-page cp-page">

      {/* ── Project Tab Navigator ── */}
      <nav className="cp-nav">
        <div className="cp-nav-inner">
          {NAV_ITEMS.map(({ id, label }) => (
            <button
              key={id}
              className={`cp-nav-tab ${activeId === id ? 'active' : ''}`}
              onClick={() => scrollTo(id)}
            >
              {label}
            </button>
          ))}
        </div>
      </nav>


      {/* ================================================================
          01 · iCatch — AI CCTV Care Platform
      ================================================================ */}
      <section id="icatch" className="cp-project">

        {/* Header */}
        <div className="cp-proj-hd">
          <div className="cs-wrap" data-tab="01 · iCatch">
            <div className="cp-proj-num">PROJECT 01</div>
            <div className="cp-proj-overline">AI CCTV Care Platform · 졸업 프로젝트</div>
            <h2>
              손짓으로 보호자에게<br />
              <em>연락하는</em> AI CCTV 앱
            </h2>
            <div className="cp-proj-meta">
              <span className="cp-tag blue">팀장 · 기획 · 백엔드</span>
              <span className="cp-tag">5인 팀</span>
              <span className="cp-tag green">2025.03 – 06</span>
              <span className="cp-tag">졸업 프로젝트 · A+</span>
            </div>
          </div>
        </div>

        {/* Overview + Mobile Hero */}
        <div className="cs-band cream">
          <div className="cs-wrap">
            <div className="cp-hero-cols">
              <div>
                <p className="cp-lede">손 제스처를 인식해 보호자에게 메시지를 보내는 케어 서비스</p>
                <dl className="cp-facts">
                  <div><dt>대상</dt><dd>거동이 불편한 환자·독거노인, 반려동물 보호자</dd></div>
                  <div><dt>핵심</dt><dd>제스처 메시지 · 무활동 자동 신고 · 알림 구역 설정</dd></div>
                  <div><dt>역할</dt><dd>팀장 · 기능 범위 확정 · 관리자 웹 기획</dd></div>
                  <div><dt>결과</dt><dd>졸업 프로젝트 A+</dd></div>
                </dl>
                <div className="cp-prob-list">
                  <div className="cp-prob-item">
                    <span className="cp-prob-dot">●</span>
                    <div>
                      <strong>혼자 남은 가족을 실시간으로 확인할 수 없다</strong>
                      <p>외출 중 가족·반려동물 상태 확인 불가</p>
                    </div>
                  </div>
                  <div className="cp-prob-item">
                    <span className="cp-prob-dot">●</span>
                    <div>
                      <strong>위급할 때 연락하기 어렵다</strong>
                      <p>휴대폰을 찾기 어려워 신고 지연</p>
                    </div>
                  </div>
                  <div className="cp-prob-item">
                    <span className="cp-prob-dot">●</span>
                    <div>
                      <strong>쓰러져 있어도 아무도 모른다</strong>
                      <p>직접 확인 전까지 위험 상황 인지 불가</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="cp-hero-portrait">
                <img src={`${PUB}/images/icatch7.webp`} alt="제스처 등록 화면" />
              </div>
            </div>
          </div>
        </div>

        {/* Mobile App Features */}
        <div className="cs-band white">
          <div className="cs-wrap">
            <div className="cp-section-head">
              <div className="cp-label">Mobile App · 보호자 &amp; 보호 대상자</div>
              <h3>핵심 기능 3가지</h3>
            </div>
            <div className="cp-frows">
              <div className="cp-frow">
                <div className="cp-fimg">
                  <img src={`${PUB}/images/icatch7.webp`} alt="제스처 등록 화면" />
                </div>
                <div>
                  <div className="cp-fn">F.01</div>
                  <h4>손 제스처로 보호자와 소통</h4>
                  <p>사용자별 제스처 직접 등록<br />손짓으로 카메라 ON/OFF, "안녕"·"불편해" 메시지 전송<br />전화가 어려워도 보호 대상자가 먼저 연락</p>
                </div>
              </div>
              <div className="cp-frow">
                <div className="cp-fimg">
                  <img src={`${PUB}/images/icatch3.webp`} alt="알림 목록 화면" />
                </div>
                <div>
                  <div className="cp-fn">F.02</div>
                  <h4>무활동 감지 · 자동 신고</h4>
                  <p>3시간 무활동 시 보호자에게 문자 발송<br />위급 상황 시 112 자동 연락<br />아무 행동도 할 수 없는 상황 대비</p>
                </div>
              </div>
              <div className="cp-frow">
                <div className="cp-fimg">
                  <img src={`${PUB}/images/icatch6.webp`} alt="알림 구역 지정 화면" />
                </div>
                <div>
                  <div className="cp-fn">F.03</div>
                  <h4>감지 대상 · 알림 구역 설정</h4>
                  <p>감지 대상 선택 (사람 / 반려동물)<br />화면 9구역 중 알림 구역 지정<br />집마다 다른 환경에 맞춤 설정</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile App Screenshot Gallery */}
        <div className="cs-band cream">
          <div className="cs-wrap">
            <div className="cp-section-head">
              <div className="cp-label">앱 스크린샷</div>
              <h3>보호자 앱 화면</h3>
            </div>
            <div className="cp-gallery" onClick={openLightbox}>
              <figure className="cp-shot"><img src={`${PUB}/images/icatch1.webp`} alt="시작 화면" /><figcaption>시작 화면</figcaption></figure>
              <figure className="cp-shot"><img src={`${PUB}/images/icatch2.webp`} alt="실시간 영상 화면" /><figcaption>실시간 영상 화면</figcaption></figure>
              <figure className="cp-shot"><img src={`${PUB}/images/icatch3.webp`} alt="알림 목록" /><figcaption>알림 목록</figcaption></figure>
              <figure className="cp-shot"><img src={`${PUB}/images/icatch4.webp`} alt="등록된 카메라 목록" /><figcaption>등록된 카메라 목록</figcaption></figure>
              <figure className="cp-shot"><img src={`${PUB}/images/icatch5.webp`} alt="카메라 연결 QR" /><figcaption>카메라 연결 QR</figcaption></figure>
              <figure className="cp-shot"><img src={`${PUB}/images/icatch6.webp`} alt="알림 구역 지정" /><figcaption>알림 구역 지정</figcaption></figure>
              <figure className="cp-shot"><img src={`${PUB}/images/icatch7.webp`} alt="제스처 등록" /><figcaption>제스처 등록</figcaption></figure>
              <figure className="cp-shot"><img src={`${PUB}/images/icatch8.webp`} alt="감지 영상 앨범" /><figcaption>감지 영상 앨범</figcaption></figure>
              <figure className="cp-shot"><img src={`${PUB}/images/icatch9.webp`} alt="활동 로그 타임라인" /><figcaption>활동 로그 타임라인</figcaption></figure>
            </div>
          </div>
        </div>

        {/* Admin Web */}
        <div className="cs-band navy">
          <div className="cs-wrap">
            <div className="cp-section-head">
              <div className="cp-label">Admin Web · 관리자</div>
              <h3>관리자 웹: 제스처 인식 성능 관리</h3>
              <p>
                오인식 = 신뢰 하락 → 인식 성능을 계속 점검·개선하는 관리자 웹 기획 · 웹·앱 연동 직접 개발
              </p>
            </div>
            <div className="cp-admin-features">
              <div className="cp-admin-feat">
                <div className="cp-af-num">01</div>
                <h4>모델 교체 · 학습 로그</h4>
                <p>새 모델로 교체 · 학습 로그 실시간 확인</p>
              </div>
              <div className="cp-admin-feat">
                <div className="cp-af-num">02</div>
                <h4>성능 그래프 확인</h4>
                <p>정밀도·재현율 그래프로 배포 기준 검증<br />(mAP@0.5 85% 이상 · 1,000회 반복 오류 10% 이내)</p>
              </div>
              <div className="cp-admin-feat">
                <div className="cp-af-num">03</div>
                <h4>학습용 사진 업로드</h4>
                <p>기준 미달 시 학습용 사진 업로드 → 재학습</p>
              </div>
            </div>
          </div>
        </div>

        {/* Admin Web Screenshot Gallery */}
        <div className="cs-band white">
          <div className="cs-wrap">
            <div className="cp-section-head">
              <div className="cp-label">관리자 웹 스크린샷</div>
              <h3>관리자 웹 화면</h3>
            </div>
            <div className="cp-web-gallery" onClick={openLightbox}>
              <figure className="cp-shot"><img src={`${PUB}/images/icatch10.webp`} alt="AI 모델 학습 화면" /><figcaption>AI 모델 학습 화면</figcaption></figure>
              <figure className="cp-shot"><img src={`${PUB}/images/icatch11.webp`} alt="성능 평가 그래프" /><figcaption>성능 평가 그래프</figcaption></figure>
              <figure className="cp-shot"><img src={`${PUB}/images/icatch12.webp`} alt="학습 데이터 관리" /><figcaption>학습 데이터 관리</figcaption></figure>
              <figure className="cp-shot"><img src={`${PUB}/images/icatch13.webp`} alt="관리자 화면 4" /><figcaption>관리자 화면 4</figcaption></figure>
              <figure className="cp-shot"><img src={`${PUB}/images/icatch14.webp`} alt="관리자 화면 5" /><figcaption>관리자 화면 5</figcaption></figure>
            </div>
          </div>
        </div>

        {/* Planning Process */}
        <div className="cs-band cream">
          <div className="cs-wrap">
            <div className="cp-section-head">
              <div className="cp-label">Planning · 기획 과정</div>
              <h3>아이디어 14개를 핵심 기능 3개로 줄였습니다</h3>
            </div>
            <div className="pl-grid">
              <div className="pl-card">
                <div className="pl-card-top">
                  <span className="pl-tag">기능 정리</span>
                  <span className="pl-src">노션 기능 정리 메모</span>
                </div>
                <h4>쏟아진 아이디어를 묶고, 핵심만 남겼습니다</h4>
                <div className="pl-funnel">
                  <div className="pl-funnel-step">
                    <div className="pl-funnel-num">14</div>
                    <div className="pl-funnel-label">처음 나온 기능 묶음</div>
                  </div>
                  <div className="pl-funnel-step">
                    <div className="pl-funnel-num">9</div>
                    <div className="pl-funnel-label">겹치는 것을 합친 영역</div>
                  </div>
                  <div className="pl-funnel-step">
                    <div className="pl-funnel-num">3</div>
                    <div className="pl-funnel-label">핵심 기능</div>
                  </div>
                </div>
                <ul className="pl-merge">
                  <li>알림 전송 + 알림 조회 <em>→</em> 알림</li>
                  <li>회원가입·로그인 + 계정 관리 <em>→</em> 회원</li>
                  <li>모니터링 2개 <em>→</em> 모니터링 하나로</li>
                </ul>
                <div className="pl-decision">
                  <b>내가 정한 것</b>담당자별 구현 가능 여부 확인 → 제스처 소통 · 무활동 신고 · 알림 구역 설정을 핵심 기능으로 확정
                </div>
              </div>

              <div className="pl-card">
                <div className="pl-card-top">
                  <span className="pl-tag">설계서 리뷰</span>
                  <span className="pl-src">설계서 v0.5 피드백 노트</span>
                </div>
                <h4>설계서와 회의 결정이 어긋난 곳을 찾았습니다</h4>
                <ul className="pl-review">
                  <li><span>Q</span>설계서에 적힌 제스처만 쓸지, 나중에 늘릴 계획이 있는지</li>
                  <li><span>Q</span>앱에는 ‘설정 초기화’가 없고 삭제·편집만 있는데, 같은 기능인지</li>
                  <li><span>수정</span>알림 조건을 회의에서 정한 대로 ‘위험 지역 접근·신고·사진 촬영’ 시로</li>
                  <li><span>수정</span>자동 녹화가 아니라 캡처로 하기로 한 내용 반영</li>
                </ul>
                <div className="pl-decision">
                  <b>내가 정한 것</b>사용자 기능이 많아 시퀀스 다이어그램을 팀원과 절반씩 분담
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* My Role */}
        <div className="cs-band navy role-band">
          <div className="cs-wrap">
            <div className="cp-section-head">
              <div className="cp-label">My Role · Leadership</div>
              <h3>제가 맡은 일</h3>
            </div>
            <div className="cp-role-grid">
              <div className="cp-role-card">
                <div className="cp-role-num">01 Scope</div>
                <h4>기능 범위 확정</h4>
                <p>필수 / 부가 기능 분리<br />AI·백엔드·IoT 담당자별 구현 가능 여부 확인 후 범위 확정</p>
              </div>
              <div className="cp-role-card">
                <div className="cp-role-num">02 Prioritization</div>
                <h4>제스처 오작동을 신뢰 문제로</h4>
                <p>설정과 다른 기능 실행 오류 반복<br />→ 보호자 신뢰 문제로 정의, 우선순위 상향 후 수정</p>
              </div>
              <div className="cp-role-card">
                <div className="cp-role-num">03 Communication</div>
                <h4>소통 방식 개선</h4>
                <p>채팅 → 화면 공유 통화·대면 회의로 전환<br />수정 내역 노션 기록 → 오류 원인 파악 시간 단축</p>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* ================================================================
          02 · 스마트 주차 안내 — AI Parking Guidance
      ================================================================ */}
      <section id="parking" className="cp-project">

        {/* Header */}
        <div className="cp-proj-hd">
          <div className="cs-wrap" data-tab="02 · 무한주차">
            <div className="cp-proj-num">PROJECT 02</div>
            <div className="cp-proj-overline">무한주차 · AI 실시간 주차 안내 · P-실무프로젝트</div>
            <h2>
              교내 주차장 빈자리 안내,<br />
              4주 만에 <em>정확도 98%</em>
            </h2>
            <div className="cp-proj-meta">
              <span className="cp-tag blue">아이디어 발의 · 기획 · 연결</span>
              <span className="cp-tag">4인 팀</span>
              <span className="cp-tag green">2024.11 – 12</span>
              <span className="cp-tag red">🏆 최우수상 · 우수상</span>
            </div>
          </div>
        </div>

        {/* Overview + Landscape Hero */}
        <div className="cs-band cream">
          <div className="cs-wrap">
            <div className="cp-hero-cols">
              <div>
                <p className="cp-lede">빈 주차 자리를 실시간으로 알려주는 AI 주차 안내 서비스</p>
                <dl className="cp-facts">
                  <div><dt>대상</dt><dd>교내 주차장을 이용하는 운전자</dd></div>
                  <div><dt>핵심</dt><dd>YOLO + Raspberry Pi 카메라로 빈자리 감지</dd></div>
                  <div><dt>역할</dt><dd>아이디어 제안 · 시스템·DB 설계 · 테스트로 팀 설득</dd></div>
                  <div><dt>결과</dt><dd>정확도 98% · 최우수상 · 우수상</dd></div>
                </dl>
                <div className="cp-prob-list">
                  <div className="cp-prob-item">
                    <span className="cp-prob-dot">●</span>
                    <div>
                      <strong>반복되는 순환 운전</strong>
                      <p>만차 여부를 몰라 주차장을 직접 돌며 확인 (본인 경험)</p>
                    </div>
                  </div>
                  <div className="cp-prob-item">
                    <span className="cp-prob-dot">●</span>
                    <div>
                      <strong>실시간 정보 부재</strong>
                      <p>빈자리 수·위치 정보 없음 → 진입 전 상황 파악 불가</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="cp-hero-landscape">
                <img src={`${PUB}/images/parking.png`} alt="스마트 주차 안내 시스템" />
              </div>
            </div>
          </div>
        </div>

        {/* Planning Process */}
        <div className="cs-band white">
          <div className="cs-wrap">
            <div className="cp-section-head">
              <div className="cp-label">Planning · 기획 과정</div>
              <h3>4주 일정에 맞춰 범위를 줄였습니다</h3>
            </div>
            <div className="pl-grid">
              <div className="pl-card">
                <div className="pl-card-top">
                  <span className="pl-tag">MVP 범위</span>
                  <span className="pl-src">노션 기획 노트</span>
                </div>
                <h4>올라가기 전에 빈자리만 알면 된다</h4>
                <div className="pl-scope">
                  <div className="pl-scope-col in">
                    <h5>MVP에 넣음</h5>
                    <ul>
                      <li>자리별 실시간 현황 (빈자리 초록 · 사용 중 빨강)</li>
                      <li>전체 자리 수 · 남은 자리 수</li>
                    </ul>
                  </div>
                  <div className="pl-scope-col out">
                    <h5>다음 단계로 미룸</h5>
                    <ul>
                      <li>예약 · 요금 결제</li>
                      <li>시간대별 혼잡도 예측</li>
                      <li>여러 주차장 비교</li>
                    </ul>
                  </div>
                </div>
                <div className="pl-criteria">
                  <span><b>1</b>사용자 가치: 7분 걸어 올라오는 불편</span>
                  <span><b>2</b>기술 난이도</span>
                  <span><b>3</b>팀 역량 · 4주 일정</span>
                </div>
              </div>

              <div className="pl-card">
                <div className="pl-card-top">
                  <span className="pl-tag">구조 결정</span>
                  <span className="pl-src">테스트 결과</span>
                </div>
                <h4>인식률이 아니라 촬영 구조의 문제였습니다</h4>
                <div className="pl-flow">
                  <div className="pl-flow-box before">
                    <strong>카메라 1대</strong>
                    주차장 전체를 한 번에 촬영. 멀고 각도가 낮은 구역은 차가 겹쳐 보여 계속 틀림
                  </div>
                  <div className="pl-flow-arrow">→</div>
                  <div className="pl-flow-box after">
                    <strong>3구역 · 카메라 3대</strong>
                    대당 촬영 범위를 좁혀 사각지대를 없앰
                  </div>
                </div>
                <div className="pl-decision">
                  <b>결과</b>팀원 의견은 2구역 → 3구역 테스트 결과로 설득 → 정확도 98% 달성
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Screenshot Gallery */}
        <div className="cs-band cream">
          <div className="cs-wrap">
            <div className="cp-section-head">
              <div className="cp-label">Screenshots</div>
              <h3>서비스 화면</h3>
            </div>
            <div className="cp-gallery" onClick={openLightbox}>
              <figure className="cp-shot"><img src={`${PUB}/images/parking1.png`} alt="구역별 주차 현황 지도" /><figcaption>구역별 주차 현황 지도</figcaption></figure>
              <figure className="cp-shot"><img src={`${PUB}/images/parking3.png`} alt="무인 파킹 앱 요금 안내" /><figcaption>무인 파킹 앱 요금 안내</figcaption></figure>
              <figure className="cp-shot"><img src={`${PUB}/images/parking4.png`} alt="주차 공간 모니터링 웹 대시보드" /><figcaption>주차 공간 모니터링 웹 대시보드</figcaption></figure>
              <figure className="cp-shot"><img src={`${PUB}/images/parking5.png`} alt="통계 및 분석 대시보드" /><figcaption>통계 및 분석 대시보드</figcaption></figure>
              <figure className="cp-shot"><img src={`${PUB}/images/parking6.png`} alt="관리자 대시보드 메인" /><figcaption>관리자 대시보드 메인</figcaption></figure>
              <figure className="cp-shot"><img src={`${PUB}/images/parking7.png`} alt="IoT 트래픽 모니터링" /><figcaption>IoT 트래픽 모니터링</figcaption></figure>
            </div>
          </div>
        </div>

        {/* Crisis */}
        <div className="cs-band navy">
          <div className="cs-wrap">
            <div className="cp-section-head">
              <div className="cp-label">Crisis &amp; Response</div>
              <h3>제출 1주 전, 폭설로 감지율이 떨어졌습니다</h3>
            </div>
            <div className="cp-challenge-row">
              <div className="cp-ch-card problem">
                <div className="cp-ch-label">문제</div>
                <h4>주차라인이 보이지 않는다</h4>
                <p>폭설로 주차선이 눈에 덮임<br />AI 감지율 급락 (제출 1주 전)</p>
              </div>
              <div className="cp-ch-arrow">→</div>
              <div className="cp-ch-card action">
                <div className="cp-ch-label">대응</div>
                <h4>방수 케이스 + 모델 재학습</h4>
                <p>방수 케이스 직접 제작<br />악천후 데이터 추가 수집 → YOLO 재학습</p>
              </div>
              <div className="cp-ch-arrow">→</div>
              <div className="cp-ch-card result">
                <div className="cp-ch-label">결과</div>
                <h4>4주 내 완성 · 수상</h4>
                <p>기한 내 안정적인 시스템 완성<br />P-학기제 최우수상 · 학생경진대회 우수상</p>
              </div>
            </div>

            {/* Awards */}
            <div className="cp-award-row">
              <div className="cp-award-card">
                <div className="trophy">🏆</div>
                <div className="cp-award-title">P-학기제 최우수상</div>
                <div className="cp-award-org">가천대학교 · 2024.12</div>
              </div>
              <div className="cp-award-card">
                <div className="trophy">🏆</div>
                <div className="cp-award-title">학생경진대회 우수상</div>
                <div className="cp-award-org">가천대학교 · 2025.01</div>
              </div>
              <div className="cp-award-card">
                <div className="trophy">💡</div>
                <div className="cp-award-title">PM 사이클 체득</div>
                <div className="cp-award-org">현장 관찰 → 문제 정의 → 솔루션 → 재기획</div>
              </div>
            </div>
          </div>
        </div>

        {/* My Role */}
        <div className="cs-band navy role-band">
          <div className="cs-wrap">
            <div className="cp-section-head">
              <div className="cp-label">My Role · PM</div>
              <h3>제가 맡은 일</h3>
            </div>
            <div className="cp-role-grid">
              <div className="cp-role-card">
                <div className="cp-role-num">01 Discovery</div>
                <h4>문제 발견 · 아이디어 발의</h4>
                <p>직접 겪은 불편 → 서비스 아이디어로 구체화<br />팀에 제안해 프로젝트 방향 정의</p>
              </div>
              <div className="cp-role-card">
                <div className="cp-role-num">02 Architecture</div>
                <h4>시스템 구조 설계 · DB 설계</h4>
                <p>IoT → AI → 앱 → 관리자 웹 전체 구조 설계<br />DB 설계 · ERD 직접 작성</p>
              </div>
              <div className="cp-role-card">
                <div className="cp-role-num">03 Adaptability</div>
                <h4>돌발 변수 대응 · 완성</h4>
                <p>폭설 · 프론트 공백, 두 번의 위기 대응<br />4주 안에 완성</p>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* ================================================================
          03 · Farm2you — 농산물 직거래 플랫폼
      ================================================================ */}
      <section id="farm2you" className="cp-project">

        {/* Header */}
        <div className="cp-proj-hd">
          <div className="cs-wrap" data-tab="03 · Farm2you">
            <div className="cp-proj-num">PROJECT 03</div>
            <div className="cp-proj-overline">농산물 직거래 플랫폼 · 구름톤 유니브 4기</div>
            <h2>
              농부에게 직접 사고,<br />
              <em>채팅으로 묻는</em> 직거래 장터
            </h2>
            <div className="cp-proj-meta">
              <span className="cp-tag blue">기획 파트 리드</span>
              <span className="cp-tag">6인 팀</span>
              <span className="cp-tag green">2025.05</span>
              <span className="cp-tag">구름톤 유니브</span>
            </div>
          </div>
        </div>

        {/* Overview + Landscape Hero */}
        <div className="cs-band cream">
          <div className="cs-wrap">
            <div className="cp-hero-cols">
              <div>
                <p className="cp-lede">농부와 소비자를 직접 잇는 농산물 직거래 플랫폼</p>
                <dl className="cp-facts">
                  <div><dt>대상</dt><dd>농부(판매자) · 소비자(구매자)</dd></div>
                  <div><dt>핵심</dt><dd>생산자 직접 등록·가격 설정 · 카카오 채널 문의</dd></div>
                  <div><dt>역할</dt><dd>팀장 · 기획서 · Figma · API 명세 작성</dd></div>
                  <div><dt>결과</dt><dd>구름톤 유니브 4기 팀 대표 발표</dd></div>
                </dl>
                <div className="cp-prob-list">
                  <div className="cp-prob-item">
                    <span className="cp-prob-dot">●</span>
                    <div>
                      <strong>복잡한 유통 구조</strong>
                      <p>유통 단계↑ → 농부 수익↓ · 소비자 가격↑</p>
                    </div>
                  </div>
                  <div className="cp-prob-item">
                    <span className="cp-prob-dot">●</span>
                    <div>
                      <strong>생산자-소비자 간 정보 단절</strong>
                      <p>소비자: 생산지 정보 부족 · 농부: 소비자 니즈 파악 불가</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="cp-hero-landscape">
                <img src={`${PUB}/images/farm2you.webp`} alt="Farm2you 메인 화면" />
              </div>
            </div>
          </div>
        </div>

        {/* Dual Market */}
        <div className="cs-band white">
          <div className="cs-wrap">
            <div className="cp-section-head">
              <div className="cp-label">Market Problem</div>
              <h3>농부와 소비자가 각각 겪는 문제</h3>
            </div>
            <div className="cp-dual-market">
              <div className="cp-market-card farmer">
                <div className="cp-market-label">농부 side</div>
                <h4>열심히 키워도 남는 게 없다</h4>
                <p>중간 단계마다 마진 누적<br />생산자는 낮은 가격에 판매</p>
              </div>
              <div className="cp-bridge-arrow">↔</div>
              <div className="cp-market-card consumer">
                <div className="cp-market-label">소비자 side</div>
                <h4>신선한 농산물이 왜 이렇게 비쌀까</h4>
                <p>유통 마진이 소매가에 반영<br />생산지를 몰라 신뢰도 낮음</p>
              </div>
            </div>
          </div>
        </div>

        {/* Screenshot Gallery */}
        <div className="cs-band cream">
          <div className="cs-wrap">
            <div className="cp-section-head">
              <div className="cp-label">Screenshots</div>
              <h3>서비스 화면</h3>
            </div>
            <div className="cp-gallery" onClick={openLightbox}>
              <figure className="cp-shot"><img src={`${PUB}/images/farm2you.webp`} alt="메인 화면" /><figcaption>메인 화면</figcaption></figure>
              <figure className="cp-shot"><img src={`${PUB}/images/farm2you1.webp`} alt="상품 상세 화면" /><figcaption>상품 상세 화면</figcaption></figure>
              <figure className="cp-shot"><img src={`${PUB}/images/farm2you2.webp`} alt="농장 리스트 화면" /><figcaption>농장 리스트 화면</figcaption></figure>
              <figure className="cp-shot"><img src={`${PUB}/images/farm2you3.webp`} alt="상품 등록 화면" /><figcaption>상품 등록 화면</figcaption></figure>
              <figure className="cp-shot"><img src={`${PUB}/images/farm2you4.webp`} alt="내 농작물 수정·삭제 화면" /><figcaption>내 농작물 수정·삭제 화면</figcaption></figure>
            </div>
          </div>
        </div>

        {/* Bridge Solution */}
        <div className="cs-band navy">
          <div className="cs-wrap">
            <div className="cp-section-head">
              <div className="cp-label">Solution Bridge</div>
              <h3>해결 방법 2가지</h3>
            </div>
            <div className="cp-bridge-grid">
              <div className="cp-bridge-card">
                <div className="cp-bc-num">01</div>
                <h4>농부가 직접 올리는 마켓</h4>
                <p>생산자가 상품 등록·가격 직접 설정<br />중간 단계 제거 → 농부 수익↑ · 소비자 가격↓</p>
              </div>
              <div className="cp-bridge-card">
                <div className="cp-bc-num">02</div>
                <h4>농장 문의 → 카카오 채팅</h4>
                <p>카카오 채널 연동<br />소비자 ↔ 농장 직접 문의</p>
              </div>
            </div>
          </div>
        </div>

        {/* Planning Process */}
        <div className="cs-band cream">
          <div className="cs-wrap">
            <div className="cp-section-head">
              <div className="cp-label">Planning · 기획 과정</div>
              <h3>경쟁 서비스와 비교해, 채팅 문의까지만 만들기로 했습니다</h3>
            </div>
            <div className="pl-grid">
              <div className="pl-card">
                <div className="pl-card-top">
                  <span className="pl-tag">경쟁 분석</span>
                  <span className="pl-src">Farm2you 기획서 2.2</span>
                </div>
                <h4>비슷한 서비스는 있었지만, 농부와 대화할 곳은 없었습니다</h4>
                <div className="pl-compare">
                  <div className="pl-compare-row"><b>마켓컬리 · 헬로네이처</b><span>프리미엄 식자재 중심, 가격대가 높음</span></div>
                  <div className="pl-compare-row"><b>오아시스</b><span>못난이 농산물도 팔지만 채팅이 없고 가격이 정해져 있음</span></div>
                  <div className="pl-compare-row"><b>당근마켓</b><span>지역 기반 거래지만 농산물 전문이 아님</span></div>
                  <div className="pl-compare-row ours"><b>Farm2you</b><span>농부와 1:1 채팅으로 상품 상태를 묻고 가격을 협상</span></div>
                </div>
              </div>

              <div className="pl-card">
                <div className="pl-card-top">
                  <span className="pl-tag">MVP 범위</span>
                  <span className="pl-src">Farm2you 기획서 3.2</span>
                </div>
                <h4>사용자 흐름을 그리고, 이번에 만들 구간을 잘랐습니다</h4>
                <div className="pl-scope">
                  <div className="pl-scope-col in">
                    <h5>이번에 구현</h5>
                    <ul>
                      <li><b>판매자</b> 가입 → 농장 프로필 → 상품 등록 → 채팅 답변</li>
                      <li><b>구매자</b> 가입 → 상품 구경 → 채팅 문의</li>
                    </ul>
                  </div>
                  <div className="pl-scope-col out">
                    <h5>다음 단계로 미룸</h5>
                    <ul>
                      <li>주문 확인 · 배송</li>
                      <li>결제 · 수령</li>
                      <li>리뷰 관리</li>
                    </ul>
                  </div>
                </div>
                <div className="pl-decision">
                  <b>내가 정한 것</b>결제·배송은 기간 내 구현 어려움 → 차별점인 채팅 문의까지만 범위로 확정
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* My Role */}
        <div className="cs-band navy role-band">
          <div className="cs-wrap">
            <div className="cp-section-head">
              <div className="cp-label">My Role · Planning Lead</div>
              <h3>제가 맡은 일</h3>
            </div>
            <div className="cp-role-grid">
              <div className="cp-role-card">
                <div className="cp-role-num">01 Market Design</div>
                <h4>양면 시장 구조 설계</h4>
                <p>농부·소비자 니즈 각각 분석<br />양쪽 모두 이득인 구조 설계</p>
              </div>
              <div className="cp-role-card">
                <div className="cp-role-num">02 Scope Management</div>
                <h4>현실적인 기능 범위 조율</h4>
                <p>팀원 역량에 맞춰 범위 축소<br />개발이 막히는 지점마다 대안 제안</p>
              </div>
              <div className="cp-role-card">
                <div className="cp-role-num">03 Full Deliverables</div>
                <h4>기획 산출물 전체 작성</h4>
                <p>기획서 · Figma 프로토타입 · API 명세서 직접 작성</p>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* ================================================================
          04 · GrowMe — 자기성장 멘탈헬스 앱
      ================================================================ */}
      <section id="growme" className="cp-project">

        {/* Header */}
        <div className="cp-proj-hd">
          <div className="cs-wrap" data-tab="04 · GrowMe">
            <div className="cp-proj-num">PROJECT 04</div>
            <div className="cp-proj-overline">자기성장 멘탈헬스 앱 · 구름톤 유니브 해커톤</div>
            <h2>
              프론트 담당이 빠진 해커톤,<br />
              <em>기획자가 화면을 만들었습니다</em>
            </h2>
            <div className="cp-proj-meta">
              <span className="cp-tag blue">팀장 · 기획 · 프론트엔드 (돌발 겸임)</span>
              <span className="cp-tag">5인 팀</span>
              <span className="cp-tag green">2025.09</span>
              <span className="cp-tag red">⚡ 돌발 역할 확장</span>
            </div>
          </div>
        </div>

        {/* Overview + Hero */}
        <div className="cs-band cream">
          <div className="cs-wrap">
            <div className="cp-hero-cols">
              <div>
                <p className="cp-lede">AI 상담사 '그루'와 함께하는 자기성장·멘탈헬스 앱</p>
                <dl className="cp-facts">
                  <div><dt>핵심</dt><dd>AI 상담사 '그루' · 위험 상황 대응 플로우</dd></div>
                  <div><dt>역할</dt><dd>팀장 · 서비스 기획 · 사용자 플로우 설계</dd></div>
                  <div><dt>이슈</dt><dd>해커톤 2일 차 프론트엔드 담당자 이탈</dd></div>
                  <div><dt>대응</dt><dd>기획 문서로 React 화면 직접 구현 → 발표 완료</dd></div>
                </dl>
                <div className="cp-prob-list">
                  <div className="cp-prob-item">
                    <span className="cp-prob-dot">●</span>
                    <div>
                      <strong>원래 역할: 팀장 · 서비스 기획</strong>
                      <p>팀 운영 · 사용자 플로우 설계 · 핵심 기능 정의 · AI 상담사 '그루' 기획</p>
                    </div>
                  </div>
                  <div className="cp-prob-item">
                    <span className="cp-prob-dot">●</span>
                    <div>
                      <strong>Day 2: 프론트엔드 담당자 연락 두절</strong>
                      <p>화면 담당자 연락 두절 → 팀 전체 중단 위기</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="cp-hero-portrait">
                <img src={`${PUB}/images/growme.webp`} alt="GrowMe 앱 화면" />
              </div>
            </div>
          </div>
        </div>

        {/* Planning Process */}
        <div className="cs-band white">
          <div className="cs-wrap">
            <div className="cp-section-head">
              <div className="cp-label">Planning · 기획 과정</div>
              <h3>48시간 안에 만들 기능만 남기고, 위험 상황 흐름부터 그렸습니다</h3>
            </div>
            <div className="pl-grid">
              <div className="pl-card">
                <div className="pl-card-top">
                  <span className="pl-tag">아이디어 → MVP</span>
                  <span className="pl-src">그로우미 아이디어 문서</span>
                </div>
                <h4>처음 아이디어를 해커톤 크기로 줄였습니다</h4>
                <ul className="pl-merge">
                  <li>식물 성장 6단계 <em>→</em> 4단계 (씨앗 · 새싹 · 꽃 · 열매)</li>
                  <li>요일별 자기탐구 퀴즈 7종 <em>→</em> 감정에 맞춘 미션 하루 1개</li>
                  <li>성향 매칭 커뮤니티 <em>→</em> 익명 응원 글 + 하트</li>
                  <li>감정 표현 <em>→</em> 기쁨 · 보통 · 슬픔 · 피곤 4가지로 고정</li>
                </ul>
                <div className="pl-decision">
                  <b>남긴 핵심</b>감정 기록 → 식물 반응 → 작은 미션 → 익명 응원. “치료가 아닌 성장, 혼자가 아닌 함께”
                </div>
              </div>

              <div className="pl-card">
                <div className="pl-card-top">
                  <span className="pl-tag">유저 플로우</span>
                  <span className="pl-src">USER FLOW 문서</span>
                </div>
                <h4>화면마다 사용자 행동과 시스템 반응을 표로 정리했습니다</h4>
                <div className="pl-chips">
                  <span>온보딩</span><span>감정 체크</span><span>AI 채팅</span><span>미션</span>
                  <span>커뮤니티</span><span>마이페이지</span><span className="hl">위험 상황 대응</span>
                </div>
                <ol className="pl-seq">
                  <li>채팅·게시글에서 위험 키워드 감지</li>
                  <li><span>전문 상담 안내 <em>· 강제하지 않게</em></span></li>
                  <li>원하면 상담 연결 정보 제공</li>
                  <li><span>이후 사용 패턴 확인 <em>· 지나치지 않게</em></span></li>
                </ol>
                <div className="pl-decision">
                  <b>결과</b>이 플로우 표가 프론트 공백 때 직접 화면을 만드는 가이드로 활용
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Crisis Timeline */}
        <div className="cs-band navy">
          <div className="cs-wrap">
            <div className="cp-section-head">
              <div className="cp-label">What Happened</div>
              <h3>해커톤 2일 차, 프론트 담당자 연락 두절</h3>
            </div>
            <div className="cp-timeline">
              <div className="cp-tl-event">
                <div className="cp-tl-day">Day 0</div>
                <div className="cp-tl-line">
                  <div className="cp-tl-dot"></div>
                  <div className="cp-tl-connector"></div>
                </div>
                <div className="cp-tl-body">
                  <h4>해커톤 시작 · 팀장 겸 기획</h4>
                  <p>팀장 · 서비스 기획 담당<br />사용자 플로우 · 기능 정의 시작</p>
                </div>
              </div>
              <div className="cp-tl-event">
                <div className="cp-tl-day crisis">Day 2</div>
                <div className="cp-tl-line">
                  <div className="cp-tl-dot crisis"></div>
                  <div className="cp-tl-connector"></div>
                </div>
                <div className="cp-tl-body">
                  <h4>프론트엔드 담당자 연락 두절</h4>
                  <p>화면 담당자 연락 두절<br />팀 전체 중단 위기</p>
                </div>
              </div>
              <div className="cp-tl-event">
                <div className="cp-tl-day">Day 2</div>
                <div className="cp-tl-line">
                  <div className="cp-tl-dot action"></div>
                  <div className="cp-tl-connector"></div>
                </div>
                <div className="cp-tl-body">
                  <h4>결정: 내가 직접 한다</h4>
                  <p>기획 문서 기반 직접 구현 결정<br />React 화면 개발 착수</p>
                </div>
              </div>
              <div className="cp-tl-event">
                <div className="cp-tl-day">최종</div>
                <div className="cp-tl-line">
                  <div className="cp-tl-dot success"></div>
                  <div className="cp-tl-connector"></div>
                </div>
                <div className="cp-tl-body">
                  <h4>기획 + 프론트엔드 동시에 완성</h4>
                  <p>데모데이 서비스 완성·발표<br />기획부터 화면까지 end-to-end 경험</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Response */}
        <div className="cs-band white">
          <div className="cs-wrap">
            <div className="cp-section-head">
              <div className="cp-label">How I Responded</div>
              <h3>미리 써 둔 플로우 표로 화면을 만들었습니다</h3>
            </div>
            <div className="cp-steps">
              <div className="cp-step">
                <div className="cp-step-num">01</div>
                <div>
                  <h4>기획 문서 → 화면 구현</h4>
                  <p>미리 쓴 사용자 플로우·기능 정의를 그대로 코드로 구현<br />명확한 기획 → 빠른 구현 방향 설정</p>
                </div>
              </div>
              <div className="cp-step">
                <div className="cp-step-num">02</div>
                <div>
                  <h4>백엔드 팀과 API 연동 협업</h4>
                  <p>화면 개발과 동시에 백엔드와 API 스펙·데이터 흐름 조율<br />기획 ↔ 개발 사이 통역 역할</p>
                </div>
              </div>
              <div className="cp-step">
                <div className="cp-step-num">03</div>
                <div>
                  <h4>기술 구현 난이도 사전 검토의 중요성 인식</h4>
                  <p>기획 단계에서 구현 가능성을 함께 검토해야 함을 체득</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Screenshot Gallery */}
        <div className="cs-band cream">
          <div className="cs-wrap">
            <div className="cp-section-head">
              <div className="cp-label">Screenshots</div>
              <h3>앱 화면</h3>
            </div>
            <div className="cp-gallery" onClick={openLightbox}>
              <figure className="cp-shot"><img src={`${PUB}/images/growme.webp`} alt="메인 화면" /><figcaption>메인 화면</figcaption></figure>
              <figure className="cp-shot"><img src={`${PUB}/images/growme1.webp`} alt="그루와 채팅 화면" /><figcaption>그루와 채팅 화면</figcaption></figure>
              <figure className="cp-shot"><img src={`${PUB}/images/growme2.webp`} alt="일일 미션 답변 화면" /><figcaption>일일 미션 답변 화면</figcaption></figure>
              <figure className="cp-shot"><img src={`${PUB}/images/growme3.webp`} alt="전문가 상담 연결 화면" /><figcaption>전문가 상담 연결 화면</figcaption></figure>
              <figure className="cp-shot"><img src={`${PUB}/images/growme4.webp`} alt="성장 완료 홈 화면" /><figcaption>성장 완료 홈 화면</figcaption></figure>
              <figure className="cp-shot"><img src={`${PUB}/images/growme5.webp`} alt="일일 미션 선택 화면" /><figcaption>일일 미션 선택 화면</figcaption></figure>
              <figure className="cp-shot"><img src={`${PUB}/images/growme6.webp`} alt="일일 미션 답변 화면 2" /><figcaption>일일 미션 답변 화면 2</figcaption></figure>
              <figure className="cp-shot"><img src={`${PUB}/images/growme7.webp`} alt="커뮤니티 게시글 화면" /><figcaption>커뮤니티 게시글 화면</figcaption></figure>
            </div>
          </div>
        </div>

        {/* My Role */}
        <div className="cs-band navy role-band">
          <div className="cs-wrap">
            <div className="cp-section-head">
              <div className="cp-label">My Role · Adaptability</div>
              <h3>제가 맡은 일</h3>
            </div>
            <div className="cp-role-grid">
              <div className="cp-role-card">
                <div className="cp-role-num">01 Planning</div>
                <h4>서비스 기획 · 플로우 설계</h4>
                <p>사용자 니즈 분석 → 핵심 기능 정의 → 플로우 설계</p>
              </div>
              <div className="cp-role-card">
                <div className="cp-role-num">02 Execution</div>
                <h4>프론트엔드 화면 개발</h4>
                <p>기획 문서 기반 React 화면 구현<br />백엔드 팀과 API 연동 조율</p>
              </div>
              <div className="cp-role-card">
                <div className="cp-role-num">03 Growth</div>
                <h4>End-to-end PM 역량 확인</h4>
                <p>기획부터 개발까지 전 과정 경험<br />개발을 이해하는 기획의 필요성 체득</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {lightbox && (
        <div className="cp-lightbox" onClick={() => setLightbox(null)}>
          <button
            className="cp-lightbox-close"
            onClick={() => setLightbox(null)}
            aria-label="닫기"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
          <img
            src={lightbox.src}
            alt={lightbox.alt}
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

    </div>
  );
}
