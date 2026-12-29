
import React, { useState } from "react";
import { FolderOpen, Film, Clock3, Plus, RefreshCw } from "lucide-react";

export default function Projects() {
  const [project, setProject] = useState(() => {
    try {
      const saved = localStorage.getItem("fikra-studio-project-v1");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const refreshProject = () => {
    try {
      const saved = localStorage.getItem("fikra-studio-project-v1");
      setProject(saved ? JSON.parse(saved) : null);
    } catch {
      setProject(null);
    }
  };

  const scenes = project?.scenes || [];
  const duration = scenes.reduce(
    (total, scene) => total + Number(scene.duration || 0),
    0
  );

  return (
    <div dir="rtl" style={{ color: "#fff" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 15, marginBottom: 25 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 28 }}>مشاريعي</h1>
          <p style={{ color: "#aa98b8" }}>مكتبة أعمالك ومشاريع الفيديو.</p>
        </div>

        <button onClick={refreshProject} style={{ padding: "11px 17px", borderRadius: 10, border: "1px solid #75439a", background: "#21132e", color: "white", display: "flex", gap: 8, alignItems: "center" }}>
          <RefreshCw size={16} />
          تحديث المشاريع
        </button>
      </div>

      {project ? (
        <div style={{ padding: 22, borderRadius: 18, border: "1px solid #583574", background: "linear-gradient(135deg,#21132f,#100b18)", maxWidth: 650 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
            <div style={{ padding: 15, borderRadius: 13, background: "#7c3bb533", color: "#d8aaff" }}>
              <Film size={28} />
            </div>
            <div>
              <h2 style={{ margin: 0 }}>{project.projectName || "مشروع بدون اسم"}</h2>
              <span style={{ color: "#a995b7", fontSize: 12 }}>مشروع محفوظ على هذا الجهاز</span>
            </div>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 20, color: "#d3c2df", fontSize: 13 }}>
            <span><FolderOpen size={15} /> {scenes.length} مشاهد</span>
            <span><Clock3 size={15} /> {duration} ثانية</span>
            <span>{project.style || "2D"} Animation</span>
          </div>

          <p style={{ color: "#a995b7", fontSize: 12, marginTop: 18 }}>
            آخر تحديث: {project.updatedAt ? new Date(project.updatedAt).toLocaleString("ar-EG") : "غير متاح"}
          </p>
        </div>
      ) : (
        <div style={{ padding: 45, textAlign: "center", border: "1px dashed #67417e", borderRadius: 18, background: "#15101d" }}>
          <FolderOpen size={42} color="#b76aff" />
          <h2>لا توجد مشاريع محفوظة</h2>
          <p style={{ color: "#a995b7" }}>ابدأ مشروعًا من استوديو الإنتاج وسيظهر هنا بعد حفظه.</p>
        </div>
      )}
    </div>
  );
}
