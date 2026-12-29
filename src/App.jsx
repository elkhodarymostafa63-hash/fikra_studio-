
import React, { useState } from "react";
import VideoEditor from "./editor/VideoEditor.jsx";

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

        {active === "استوديو الإنتاج" ? (
          <VideoEditor />
        ) : active === "الرئيسية" ? (
          <>
            <section className="hero">
              <div className="hero-content">
                <span className="eyebrow">YOUR CREATIVE WORKSPACE</span>
                <h1>
                  حوّل أفكارك إلى<br />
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
                  <h2>مساحة الإبداع</h2>
                  <p>كل الأدوات التي تحتاجها لصناعة محتوى احترافي.</p>
                </div>
              </div>

              <div className="feature-grid">
                {[
                  ["✍", "كتابة السيناريو", "جهّز فكرة الفيديو وحوّلها إلى سيناريو ومشاهد منظمة."],
                  ["◈", "تصميم المشاهد", "خطط المشاهد البصرية وحدد تفاصيل كل لقطة."],
                  ["▧", "رسوم متحركة 2D", "جهّز محتوى توضيحي برسوم ثنائية الأبعاد."],
                  ["◇", "رسوم ثلاثية 3D", "خطط لتصميمات ومشاهد ثلاثية الأبعاد."],
                  ["♫", "الصوت والتعليق", "جهّز نص التعليق الصوتي والمؤثرات المناسبة."],
                  ["▶", "تجهيز الفيديو", "نظّم المشاهد والصوت لتجهيز مشروع الفيديو."]
                ].map((item, index) => (
                  <article className="feature-card" key={index}>
                    <div className="feature-icon">{item[0]}</div>
                    <h3>{item[1]}</h3>
                    <p>{item[2]}</p>
                    <span>FIKRA STUDIO</span>
                  </article>
                ))}
              </div>
            </section>
          </>
        ) : (
          <section className="section">
            <div className="section-heading">
              <div>
                <h2>{active}</h2>
                <p>هذا القسم قيد التطوير.</p>
              </div>
            </div>
            <div className="feature-card">
              <h3>قريباً داخل FIKRA STUDIO</h3>
              <p>نعمل على تجهيز هذا القسم وإضافة وظائفه.</p>
              <button
                className="primary-btn"
                onClick={() => setActive("استوديو الإنتاج")}
              >
                فتح استوديو الإنتاج
              </button>
            </div>
          </section>
        )}

        <footer>
          FIKRA STUDIO © 2026 — من الفكرة إلى الفيديو
        </footer>
      </main>
    </div>
  );
}
