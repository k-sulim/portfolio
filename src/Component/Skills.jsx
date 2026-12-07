import { useState, useRef, useEffect } from 'react';
import { useSkills } from '../hooks/useApi';

export default function Skills() {
  const { skills, loading } = useSkills();
  const skillsRef = useRef(null);
  const [visibleSkills, setVisibleSkills] = useState({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSkills((prev) => ({
              ...prev,
              [entry.target.dataset.id]: true,
            }));
          }
        });
      },
      { threshold: 0.1 }
    );
    const cards = document.querySelectorAll('.skill-card');
    cards.forEach((card) => observer.observe(card));
    return () => { cards.forEach((card) => observer.unobserve(card)); };
  }, [skills]);

  const getCategoryIcon = (category) => {
    const icons = {
      'Backend': (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
          <line x1="8" y1="21" x2="16" y2="21"/>
          <line x1="12" y1="17" x2="12" y2="21"/>
        </svg>
      ),
      '데이터 & 분석': (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="18" y1="20" x2="18" y2="10"/>
          <line x1="12" y1="20" x2="12" y2="4"/>
          <line x1="6" y1="20" x2="6" y2="14"/>
        </svg>
      ),
      '서비스 기획': (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
          <polyline points="14 2 14 8 20 8"/>
          <line x1="16" y1="13" x2="8" y2="13"/>
          <line x1="16" y1="17" x2="8" y2="17"/>
        </svg>
      ),
      'Database': (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <ellipse cx="12" cy="5" rx="9" ry="3"/>
          <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/>
          <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>
        </svg>
      ),
      'Frontend': (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
          <line x1="3" y1="9" x2="21" y2="9"/>
          <line x1="9" y1="21" x2="9" y2="9"/>
        </svg>
      ),
      'DevOps & Tools': (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="3"/>
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
        </svg>
      ),
      '협업 도구': (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
          <circle cx="9" cy="7" r="4"/>
          <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
          <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
        </svg>
      ),
    };
    return icons[category] || icons['협업 도구'];
  };

  if (loading) {
    return (
      <div className="skills-page">
        <div className="container">
          <div className="loading-state">
            <div className="loading-spinner"></div>
            <p>스킬 정보를 불러오는 중...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="skills-page">
      <div className="container">
        <header className="page-header">
          <h1>Skills</h1>
          <p className="page-subtitle">
            기획을 중심으로, 개발을 이해하는 데 쓰는 도구들입니다.
          </p>
        </header>

        <div ref={skillsRef} className="skills-grid">
          {skills.map((skill, index) => (
            <div
              key={skill.id}
              data-id={skill.id}
              className={`skill-card ${visibleSkills[skill.id] ? 'visible' : ''}`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="skill-header">
                <div className="skill-icon">{getCategoryIcon(skill.category)}</div>
                <h3 className="skill-category">{skill.category}</h3>
              </div>
              <ul className="skill-items skill-tags">
                {skill.items.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
              {skill.note && <p className="skill-note">{skill.note}</p>}
            </div>
          ))}
        </div>

        {/* 학습 방법 */}
        <section className="learning-method-section">
          <h2>나의 학습 방법</h2>
          <div className="learning-methods">
            <div className="method-item">
              <div className="method-number">01</div>
              <p>서비스를 직접 써 보고 "왜 이렇게 만들었을까"를 생각합니다.</p>
            </div>
            <div className="method-item">
              <div className="method-number">02</div>
              <p>개발자·디자이너와 일하며 각 직군의 언어를 익힙니다.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}