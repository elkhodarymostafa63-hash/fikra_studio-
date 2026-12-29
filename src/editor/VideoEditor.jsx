import Projects from "./pages/Projects.jsx";
import React, { useEffect, useMemo, useState } from "react";
import {
  Film, Clapperboard, WandSparkles, Mic, Layers3,
  Plus, Trash2, Play, Pause, Clock3, MonitorPlay,
  Download, Settings2, Save, CheckCircle2
} from "lucide-react";

const defaultScenes = [
  { id: 1, title: "المشهد الافتتاحي", description: "سيارة تقترب من إشارة المرور في شارع مزدحم.", duration: 8 },
  { id: 2, title: "الإشارة الحمراء", description: "توضيح معنى الضوء الأحمر وتوقف السيارات.", duration: 10 },
  { id: 3, title: "الإشارة الصفراء", description: "شرح الاستعداد والتوقف إذا كان ذلك آمنًا.", duration: 10 },
  { id: 4, title: "الإشارة الخضراء", description: "توضيح السماح بالمرور مع التأكد من خلو الطريق.", duration: 10 }
];

const STORAGE_KEY = "fikra-studio-project-v1";

function loadProject() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
}

export default function VideoEditor() {
  const [savedProject] = useState(loadProject);

  const [projectName, setProjectName] = useState(
    savedProject?.projectName || "كيف تعمل إشارات المرور؟"
  );

  const [style, setStyle] = useState(savedProject?.style || "2D");
  const [voice, setVoice] = useState(savedProject?.voice || "صوت عربي احترافي");
  const [scenes, setScenes] = useState(savedProject?.scenes || defaultScenes);
  const [selectedId, setSelectedId] = useState(
    savedProject?.selectedId || 1
  );
  const [playing, setPlaying] = useState(false);
  const [saveStatus, setSaveStatus] = useState("تم تحميل المشروع");

  const totalDuration = useMemo(
    () => scenes.reduce(
      (total, scene) => total + Number(scene.duration || 0),
      0
    ),
    [scenes]
  );

  const selectedScene = scenes.find(
    scene => scene.id === selectedId
  );

  useEffect(() => {
    setSaveStatus("جارٍ الحفظ...");

    const timer = setTimeout(() => {
      try {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({
            projectName,
            style,
            voice,
            scenes,
            selectedId,
            updatedAt: new Date().toISOString()
          })
        );

        setSaveStatus("تم الحفظ تلقائيًا");
      } catch {
        setSaveStatus("تعذر الحفظ على الجهاز");
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [projectName, style, voice, scenes, selectedId]);

  function updateScene(field, value) {
    setScenes(current =>
      current.map(scene =>
        scene.id === selectedId
          ? { ...scene, [field]: value }
          : scene
      )
    );
  }

  function addScene() {
    const newScene = {
      id: Date.now(),
      title: `المشهد ${scenes.length + 1}`,
      description: "اكتب وصف المشهد هنا...",
      duration: 8
    };

    setScenes(current => [...current, newScene]);
    setSelectedId(newScene.id);
  }

  function deleteScene(id) {
    if (scenes.length <= 1) return;

    const updated = scenes.filter(scene => scene.id !== id);
    setScenes(updated);

    if (selectedId === id) {
      setSelectedId(updated[0].id);
    }
  }

  function exportProject() {
    const data = {
      projectName,
      style,
      voice,
      scenes,
      totalDuration,
      exportedAt: new Date().toISOString()
    };

    const blob = new Blob(
      [JSON.stringify(data, null, 2)],
      { type: "application/json;charset=utf-8" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "fikra-studio-project.json";
    link.click();

    URL.revokeObjectURL(url);
  }

  return (
    <div className="ve-container" dir="rtl">

      <div className="ve-header">
        <div className="ve-heading">
          <h1>استوديو الإنتاج</h1>
          <p>مساحة صناعة الفيديوهات التعليمية والرسوم المتحركة.</p>
        </div>

        <div className="ve-save-status">
          <CheckCircle2 size={16} />
          {saveStatus}
        </div>
      </div>

      <div className="ve-project">
        <div className="ve-section-title">
          <Film size={19} />
          <h2>بيانات المشروع</h2>
        </div>

        <label>اسم الفيديو</label>
        <input
          value={projectName}
          onChange={e => setProjectName(e.target.value)}
          placeholder="اكتب اسم الفيديو..."
        />

        <div className="ve-settings-grid">
          <div>
            <label>نوع الأنيميشن</label>
            <div className="ve-choice-group">
              <button
                className={style === "2D" ? "ve-choice active" : "ve-choice"}
                onClick={() => setStyle("2D")}
              >
                2D Animation
              </button>

              <button
                className={style === "3D" ? "ve-choice active" : "ve-choice"}
                onClick={() => setStyle("3D")}
              >
                3D Animation
              </button>
            </div>
          </div>

          <div>
            <label>التعليق الصوتي</label>
            <select value={voice} onChange={e => setVoice(e.target.value)}>
              <option>صوت عربي احترافي</option>
              <option>صوت عربي هادئ</option>
              <option>صوت عربي حماسي</option>
              <option>بدون تعليق صوتي</option>
            </select>
          </div>
        </div>
      </div>

      <div className="ve-columns">
        <div className="ve-left-column">

          <div className="ve-panel">
            <div className="ve-section-title">
              <Clapperboard size={19} />
              <h2>قائمة المشاهد</h2>
              <span className="ve-count">{scenes.length}</span>
            </div>

            <div className="ve-scenes">
              {scenes.map((scene, index) => (
                <div
                  key={scene.id}
                  className={
                    selectedId === scene.id
                      ? "ve-scene selected"
                      : "ve-scene"
                  }
                  onClick={() => setSelectedId(scene.id)}
                >
                  <div className="ve-scene-number">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <div className="ve-scene-info">
                    <strong>{scene.title}</strong>
                    <small>{scene.duration} ثوانٍ</small>
                  </div>

                  <button
                    className="ve-icon-button ve-delete"
                    onClick={e => {
                      e.stopPropagation();
                      deleteScene(scene.id);
                    }}
                    title="حذف المشهد"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>

            <button className="ve-add-button" onClick={addScene}>
              <Plus size={17} />
              إضافة مشهد جديد
            </button>
          </div>

          <div className="ve-panel">
            <div className="ve-section-title">
              <Settings2 size={19} />
              <h2>إعداد المشهد</h2>
            </div>

            {selectedScene && (
              <>
                <label>عنوان المشهد</label>
                <input
                  value={selectedScene.title}
                  onChange={e => updateScene("title", e.target.value)}
                />

                <label>وصف المشهد</label>
                <textarea
                  value={selectedScene.description}
                  onChange={e => updateScene("description", e.target.value)}
                />

                <label>مدة المشهد بالثواني</label>
                <input
                  type="number"
                  min="1"
                  max="120"
                  value={selectedScene.duration}
                  onChange={e =>
                    updateScene("duration", Math.max(1, Number(e.target.value)))
                  }
                />
              </>
            )}
          </div>
        </div>

        <div className="ve-right-column">
          <div className="ve-preview">
            <div className="ve-section-title">
              <MonitorPlay size={19} />
              <h2>معاينة الفيديو</h2>
            </div>

            <div className="ve-preview-layout">
              <div className="ve-phone">
                <div className="ve-phone-screen">
                  <div className="ve-preview-top">FIKRA STUDIO</div>

                  <div className="ve-traffic">
                    <span className="ve-light red"></span>
                    <span className="ve-light yellow"></span>
                    <span className="ve-light green"></span>
                  </div>

                  <div className="ve-preview-text">
                    <strong>{selectedScene?.title}</strong>
                    <p>{selectedScene?.description}</p>
                  </div>

                  <div className="ve-preview-bottom">
                    من الفكرة تبدأ الحكاية
                  </div>
                </div>
              </div>
            </div>

            <div className="ve-play-controls">
              <button
                className="ve-play-button"
                onClick={() => setPlaying(!playing)}
              >
                {playing ? <Pause size={18} /> : <Play size={18} />}
                {playing ? "إيقاف المعاينة" : "تشغيل المعاينة"}
              </button>

              <span>
                <Clock3 size={15} />
                {totalDuration} ثانية
              </span>
            </div>

            <p className="ve-preview-note">
              معاينة تصميمية وليست فيديو MP4 نهائيًا.
            </p>
          </div>

          <div className="ve-panel">
            <div className="ve-section-title">
              <Layers3 size={19} />
              <h2>الجدول الزمني</h2>
            </div>

            <div className="ve-timeline">
              {scenes.map((scene, index) => (
                <button
                  key={scene.id}
                  className={
                    selectedId === scene.id
                      ? "ve-timeline-item active"
                      : "ve-timeline-item"
                  }
                  style={{ flexGrow: Math.max(1, Number(scene.duration)) }}
                  onClick={() => setSelectedId(scene.id)}
                >
                  <span>{index + 1}</span>
                  <small>{scene.duration}s</small>
                </button>
              ))}
            </div>

            <div className="ve-timeline-info">
              <span>بداية المشروع</span>
              <span>إجمالي المدة: {totalDuration} ثانية</span>
            </div>
          </div>
        </div>
      </div>

      <div className="ve-footer">
        <div>
          <WandSparkles size={16} />
          <span>FIKRA STUDIO</span>
        </div>

        <span>{style} Animation · {voice}</span>

        <button className="ve-export-button" onClick={exportProject}>
          <Download size={16} />
          تصدير ملف المشروع
        </button>
      </div>

    </div>
  );
}
