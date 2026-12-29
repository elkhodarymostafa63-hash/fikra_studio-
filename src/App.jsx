
import React, { useState } from "react";

export default function App() {
  const [active, setActive] = useState("الرئيسية");

  const menu = [
    "الرئيسية",
    "استوديو الإنتاج",
    "مشاريعي",
    "مكتبة المشاهد",
    "الإعدادات"
  ];

  return (
    <div className="app">

      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">F</div>
          <div>
            <h2>FIKRA</h2>
            <span>CREATIVE STUDIO</span>
          </div>
        </div>

        <div className="menu-title">القائمة الرئيسية</div>

        <nav>
          {menu.map((item) => (
            <button
              key={item}
              className={active === item ? "menu-item active" : "menu-item"}
              onClick={() => setActive(item)}
            >
              {item === "الرئيسية" ? "⌂" :
               item === "استوديو الإنتاج" ? "✦" :
               item === "مشاريعي" ? "▣" :
               item === "مكتبة المشاهد" ? "▤" : "⚙"}
              <span>{item}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <span>FIKRA STUDIO</span>
          <small>من الفكرة تبدأ الحكاية</small>
          <small>Version 1.0</small>
        </div>
      </aside>

      <main className="main-content">

        <header className="topbar">
          <div>
            <span className="welcome">مرحباً بك في</span>
            <h2>FIKRA STUDIO</h2>
          </div>
          <div className="profile">F</div>
        </header>

        <section className="hero">
          <div className="hero-content">
            <span className="eyebrow">YOUR CREATIVE WORKSPACE</span>
            <h1>حوّل أفكارك إلى<br />
              <span>فيديوهات مذهلة.</span>
            </h1>
            <p>
              استوديو إبداعي لصناعة الفيديوهات التعليمية
              والرسوم المتحركة بتقنيات 2D و3D.
            </p>
            <button
              className="primary-btn"
              onClick={() => setActive("استوديو الإنتاج")}
            >
              ✦ ابدأ مشروع جديد
            </button>
          </div>
          <div className="hero-art">
            <div className="orbit orbit-one"></div>
            <div className="orbit orbit-two"></div>
            <div className="core">F</div>
            <span className="floating f1">2D</span>
            <span className="floating f2">3D</span>
            <span className="floating f3">AI</span>
          </div>
        </section>

        <section className="section">
          <div className="section-heading">
            <div>
              <h2>{active === "الرئيسية" ? "مساحة الإبداع" : active}</h2>
              <p>كل الأدوات التي تحتاجها لصناعة محتوى احترافي.</p>
            </div>
          </div>

          <div className="feature-grid">
            <article className="feature-card">
              <div className="feature-icon">✍</div>
              <h3>كتابة السيناريو</h3>
              <p>جهّز فكرة الفيديو وحوّلها إلى سيناريو ومشاهد منظمة.</p>
              <span>SCRIPT STUDIO</span>
            </article>

            <article className="feature-card">
              <div className="feature-icon">◈</div>
              <h3>تصميم المشاهد</h3>
              <p>خطط المشاهد البصرية وحدد تفاصيل كل لقطة.</p>
              <span>SCENE DESIGN</span>
            </article>

            <article className="feature-card">
              <div className="feature-icon">▧</div>
              <h3>رسوم متحركة 2D</h3>
              <p>جهّز محتوى توضيحي برسوم ثنائية الأبعاد.</p>
              <span>2D ANIMATION</span>
            </article>

            <article className="feature-card">
              <div className="feature-icon">◇</div>
              <h3>رسوم ثلاثية 3D</h3>
              <p>خطط لتصميمات ومشاهد ثلاثية الأبعاد.</p>
              <span>3D ANIMATION</span>
            </article>

            <article className="feature-card">
              <div className="feature-icon">♫</div>
              <h3>الصوت والتعليق</h3>
              <p>جهّز نص التعليق الصوتي والمؤثرات المناسبة.</p>
              <span>VOICE STUDIO</span>
            </article>

            <article className="feature-card">
              <div className="feature-icon">▶</div>
              <h3>تجهيز الفيديو</h3>
              <p>نظّم المشاهد والصوت لتجهيز مشروع الفيديو.</p>
              <span>VIDEO PRODUCTION</span>
            </article>
          </div>
        </section>

        <footer>
          FIKRA STUDIO © 2026 — من الفكرة إلى الفيديو
        </footer>

      </main>
    </div>
  );
}
