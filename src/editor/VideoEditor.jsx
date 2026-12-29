
import React, { useState } from "react";
import {
  Film,
  Clapperboard,
  WandSparkles,
  Mic,
  Layers3,
  Plus,
  Trash2,
  Play,
  Settings2,
  Clock3
} from "lucide-react";

export default function VideoEditor() {
  const [title, setTitle] = useState("كيف تعمل إشارات المرور؟");

  const [script, setScript] = useState(
    "هل تساءلت يومًا كيف تنظم إشارات المرور حركة السيارات؟\n\nالإشارة الحمراء تعني التوقف، والصفراء تعني الاستعداد والتوقف إذا أمكن بأمان، والخضراء تعني السماح بالمرور.\n\nتوجد حساسات تراقب حركة السيارات وترسل المعلومات إلى وحدة التحكم لتنظيم الإشارات.\n\nوهكذا تساعد إشارات المرور في تنظيم الطرق وتقليل الحوادث."
  );

  const [style, setStyle] = useState("2D");
  const [voice, setVoice] = useState("صوت عربي احترافي");

  const [scenes, setScenes] = useState([
    {
      id: 1,
      title: "المقدمة",
      description: "سيارة تقترب من إشارة مرور في شارع مزدحم",
      duration: 8
    },
    {
      id: 2,
      title: "الإشارة الحمراء",
      description: "تتحول الإشارة إلى اللون الأحمر وتتوقف السيارات",
      duration: 10
    },
    {
      id: 3,
      title: "الإشارة الصفراء والخضراء",
      description: "شرح ألوان الإشارة الثلاثة وحركة السيارات",
      duration: 12
    },
    {
      id: 4,
      title: "حساسات الطريق",
      description: "عرض الحساسات وهي تراقب السيارات",
      duration: 12
    },
    {
      id: 5,
      title: "الخاتمة",
      description: "عرض الطريق بعد تنظيم حركة المرور",
      duration: 8
    }
  ]);

  const [activeScene, setActiveScene] = useState(1);

  const totalDuration = scenes.reduce(
    (sum, scene) => sum + Number(scene.duration || 0),
    0
  );

  function addScene() {
    const newId = Math.max(0, ...scenes.map(s => s.id)) + 1;

    setScenes([
      ...scenes,
      {
        id: newId,
        title: "مشهد جديد",
        description: "اكتب وصف المشهد هنا",
        duration: 8
      }
    ]);

    setActiveScene(newId);
  }

  function updateScene(id, field, value) {
    setScenes(prev =>
      prev.map(scene =>
        scene.id === id
          ? { ...scene, [field]: value }
          : scene
      )
    );
  }

  function deleteScene(id) {
    const updated = scenes.filter(scene => scene.id !== id);
    setScenes(updated);

    if (activeScene === id) {
      setActiveScene(updated[0]?.id || null);
    }
  }

  function splitScript() {
    const paragraphs = script
      .split(/\n+/)
      .map(item => item.trim())
      .filter(Boolean);

    if (!paragraphs.length) return;

    const newScenes = paragraphs.map((paragraph, index) => ({
      id: index + 1,
      title: `المشهد ${index + 1}`,
      description: paragraph,
      duration: 8
    }));

    setScenes(newScenes);
    setActiveScene(1);
  }

  const selected = scenes.find(
    scene => scene.id === activeScene
  );

  return (
    <div className="ve">

      <header className="ve-header">
        <div className="ve-brand">
          <div className="ve-logo">
            <Clapperboard />
          </div>

          <div>
            <h2>FIKRA <span>STUDIO</span></h2>
            <small>VIDEO PRODUCTION WORKSPACE</small>
          </div>
        </div>

        <div className="ve-status">
          <span className="ve-dot"></span>
          مساحة عمل جديدة
        </div>
      </header>

      <main className="ve-main">

        <section className="ve-heading">
          <div>
            <span className="ve-tag">VIDEO EDITOR</span>
            <h1>استوديو صناعة الفيديو</h1>
            <p>
              حوّل فكرتك إلى سيناريو ومشاهد جاهزة للإنتاج.
            </p>
          </div>

          <div className="ve-heading-icon">
            <Film />
          </div>
        </section>

        <section className="ve-project">
          <label>اسم المشروع</label>

          <input
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="اكتب اسم الفيديو"
          />

          <div className="ve-meta">
            <span>
              <Layers3 size={15} />
              {scenes.length} مشاهد
            </span>

            <span>
              <Clock3 size={15} />
              {totalDuration} ثانية
            </span>

            <span>
              <Film size={15} />
              عمودي 9:16
            </span>
          </div>
        </section>

        <div className="ve-columns">

          <section className="ve-panel">
            <div className="ve-panel-title">
              <div>
                <span className="ve-number">01</span>
                <h3>كتابة السيناريو</h3>
              </div>

              <WandSparkles size={20} />
            </div>

            <textarea
              value={script}
              onChange={e => setScript(e.target.value)}
              placeholder="اكتب سيناريو الفيديو هنا..."
              rows={10}
            />

            <button
              className="ve-primary"
              onClick={splitScript}
            >
              <WandSparkles size={17} />
              تقسيم السيناريو إلى مشاهد
            </button>
          </section>

          <section className="ve-panel">
            <div className="ve-panel-title">
              <div>
                <span className="ve-number">02</span>
                <h3>إعدادات الإنتاج</h3>
              </div>

              <Settings2 size={20} />
            </div>

            <label>نوع الرسوم المتحركة</label>

            <div className="ve-options">
              {["2D", "3D"].map(item => (
                <button
                  key={item}
                  className={
                    style === item
                      ? "ve-option active"
                      : "ve-option"
                  }
                  onClick={() => setStyle(item)}
                >
                  <Layers3 size={19} />
                  <strong>{item}</strong>
                  <small>
                    {item === "2D"
                      ? "رسوم ثنائية الأبعاد"
                      : "رسوم ثلاثية الأبعاد"}
                  </small>
                </button>
              ))}
            </div>

            <label>التعليق الصوتي</label>

            <select
              value={voice}
              onChange={e => setVoice(e.target.value)}
            >
              <option>صوت عربي احترافي</option>
              <option>صوت عربي رجالي عميق</option>
              <option>صوت عربي نسائي</option>
              <option>بدون تعليق صوتي</option>
            </select>

            <div className="ve-note">
              إعدادات الإنتاج محفوظة داخل المحرر.
              التوليد الصوتي والمرئي الفعلي يحتاج ربط خدمات خارجية.
            </div>
          </section>

        </div>

        <section className="ve-panel ve-scenes">

          <div className="ve-panel-title">
            <div>
              <span className="ve-number">03</span>
              <h3>مخطط المشاهد</h3>
            </div>

            <button
              className="ve-add"
              onClick={addScene}
            >
              <Plus size={17} />
              إضافة مشهد
            </button>
          </div>

          <div className="ve-scene-list">
            {scenes.map((scene, index) => (
              <button
                key={scene.id}
                className={
                  activeScene === scene.id
                    ? "ve-scene active"
                    : "ve-scene"
                }
                onClick={() => setActiveScene(scene.id)}
              >
                <div className="ve-scene-index">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div className="ve-scene-info">
                  <strong>{scene.title}</strong>
                  <small>{scene.description}</small>
                </div>

                <span className="ve-scene-time">
                  {scene.duration}s
                </span>
              </button>
            ))}
          </div>

          {selected && (
            <div className="ve-edit-scene">
              <h4>تعديل المشهد المحدد</h4>

              <label>عنوان المشهد</label>

              <input
                value={selected.title}
                onChange={e =>
                  updateScene(
                    selected.id,
                    "title",
                    e.target.value
                  )
                }
              />

              <label>وصف المشهد</label>

              <textarea
                rows={3}
                value={selected.description}
                onChange={e =>
                  updateScene(
                    selected.id,
                    "description",
                    e.target.value
                  )
                }
              />

              <label>المدة بالثواني</label>

              <input
                type="number"
                min="1"
                value={selected.duration}
                onChange={e =>
                  updateScene(
                    selected.id,
                    "duration",
                    e.target.value
                  )
                }
              />

              <button
                className="ve-delete"
                onClick={() => deleteScene(selected.id)}
              >
                <Trash2 size={16} />
                حذف المشهد
              </button>
            </div>
          )}

        </section>

        <section className="ve-preview">
          <div className="ve-preview-screen">
            <div className="ve-preview-symbol">
              <Play size={30} />
            </div>

            <strong>معاينة المشروع</strong>
            <span>{title}</span>

            <small>
              9:16 • {style} • {totalDuration} ثانية
            </small>
          </div>

          <div className="ve-preview-footer">
            <span>
              <Mic size={16} />
              {voice}
            </span>

            <span>{scenes.length} مشاهد</span>
          </div>
        </section>

        <div className="ve-footer">
          FIKRA STUDIO © 2026
          <span>من الفكرة تبدأ الحكاية</span>
        </div>

      </main>
    </div>
  );
}
