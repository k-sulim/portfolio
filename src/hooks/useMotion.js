import { useEffect } from "react";

// 스크롤하면 요소가 아래에서 부드럽게 올라오도록 .rv 클래스를 붙인다.
// 이미 자체 애니메이션이 있는 요소(타임라인·스킬 카드·About 섹션)는 제외.
const REVEAL_SELECTORS = [
  ".featured-section-header", ".featured-list-item",
  ".why-card", ".value-card", ".education-card", ".memorable-section",
  ".cp-section-head", ".cp-hero-cols", ".pl-card", ".cp-role-card",
  ".cp-ch-card", ".cp-admin-feat", ".cp-bridge-card", ".cp-feature",
  ".cp-gallery", ".cp-award-card", ".cp-step", ".cp-tl-event",
  ".cp-dual-card", ".method-item",
].join(",");

const reduced = () =>
  window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function useMotion() {
  // 스크롤 등장
  useEffect(() => {
    if (reduced()) return;
    const els = [...document.querySelectorAll(REVEAL_SELECTORS)];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("rv-in");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    els.forEach((el) => {
      // 같은 부모 안의 형제끼리 순서대로 조금씩 늦게 등장
      const sibs = [...el.parentElement.children].filter((c) => c.matches(REVEAL_SELECTORS));
      const i = Math.max(0, sibs.indexOf(el));
      el.style.setProperty("--rv-d", `${Math.min(i, 5) * 0.08}s`);
      el.classList.add("rv");
      io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  // 형광펜: 강조 문구가 화면에 들어오면 밑줄을 긋는다
  useEffect(() => {
    const marks = [...document.querySelectorAll("main strong, .hero-giant-title em, .intro-name em")];
    if (!marks.length) return;
    if (reduced()) { marks.forEach((m) => m.classList.add("hl-on")); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target;
        // 제목의 형광펜은 글자가 올라온 뒤에 긋기
        const delay = el.closest(".hero-giant-title") ? 700 : 150;
        setTimeout(() => el.classList.add("hl-on"), delay);
        io.unobserve(el);
      });
    }, { rootMargin: "0px 0px -12% 0px", threshold: 0 });
    marks.forEach((m) => io.observe(m));
    return () => io.disconnect();
  }, []);

  // 상단 스크롤 진행 막대
  useEffect(() => {
    const bar = document.querySelector(".scroll-progress");
    if (!bar) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const h = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.setProperty("--p", h > 0 ? (window.scrollY / h).toFixed(4) : 0);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // 숫자 카운트업
  useEffect(() => {
    const nums = [...document.querySelectorAll(".stat-number")];
    if (reduced() || !nums.length) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        const el = e.target;
        const m = el.textContent.match(/^(\d+)(.*)$/);
        if (!m) return;
        const end = +m[1], suffix = m[2];
        const t0 = performance.now(), dur = 1100;
        const step = (t) => {
          const k = Math.min(1, (t - t0) / dur);
          const eased = 1 - Math.pow(1 - k, 3);
          el.textContent = Math.round(end * eased) + suffix;
          if (k < 1) requestAnimationFrame(step);
        };
        el.textContent = "0" + suffix;
        requestAnimationFrame(step);
      });
    }, { threshold: 0.6 });
    nums.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);
}
