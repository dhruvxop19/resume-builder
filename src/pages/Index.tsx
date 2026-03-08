import { useState, useEffect, useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { defaultResumeData, ResumeData } from "@/types/resume";
import ResumePreview from "@/components/ResumePreview";
import FormEditor from "@/components/FormEditor";
import ImportModal from "@/components/ImportModal";
import { Download, FileText, Eye, Edit3 } from "lucide-react";

const Index = () => {
  const [data, setData] = useState<ResumeData>(defaultResumeData);
  const navigate = useNavigate();
  const [importOpen, setImportOpen] = useState(false);
  const [mobileView, setMobileView] = useState<"editor" | "preview">("editor");
  const containerRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const scaleResume = useCallback(() => {
    const container = containerRef.current;
    const wrapper = wrapperRef.current;
    if (!container || !wrapper) return;
    const pad = 32;
    const containerH = container.clientHeight - pad;
    const containerW = container.clientWidth - pad;
    const resumeH = wrapper.scrollHeight || 1056;
    const resumeW = 816;
    const scale = Math.min(containerH / resumeH, containerW / resumeW, 1);
    wrapper.style.transform = `scale(${scale})`;
    wrapper.style.transformOrigin = "top center";
    // Set container's inner div height to match scaled content so it centers properly
    const scaledH = resumeH * scale;
    const parent = wrapper.parentElement;
    if (parent) {
      parent.style.height = `${scaledH}px`;
    }
  }, []);

  useEffect(() => {
    scaleResume();
    window.addEventListener("resize", scaleResume);
    return () => window.removeEventListener("resize", scaleResume);
  }, [scaleResume, data]);

  const handlePrint = () => window.print();

  return (
    <div className="flex flex-col h-screen font-barlow bg-black text-white">
      {/* Navbar */}
      <nav className="no-print flex items-center justify-between px-3 sm:px-5 py-3 border-b border-white/10 bg-black shrink-0">
        <h1 onClick={() => navigate("/")} className="text-lg font-bold text-white tracking-tight cursor-pointer">
          Resume<span className="font-instrument italic font-normal">Forge</span>
        </h1>
        <div className="flex items-center gap-2">
          <div className="flex md:hidden border border-white/15 rounded-[2px] overflow-hidden">
            <button
              onClick={() => setMobileView("editor")}
              className={`flex items-center gap-1 px-2.5 py-1.5 text-xs transition-colors ${
                mobileView === "editor" ? "bg-white text-[#171717]" : "text-white/50"
              }`}
            >
              <Edit3 className="w-3.5 h-3.5" /> Edit
            </button>
            <button
              onClick={() => setMobileView("preview")}
              className={`flex items-center gap-1 px-2.5 py-1.5 text-xs transition-colors ${
                mobileView === "preview" ? "bg-white text-[#171717]" : "text-white/50"
              }`}
            >
              <Eye className="w-3.5 h-3.5" /> Preview
            </button>
          </div>
          <button
            onClick={() => setImportOpen(true)}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-sm text-white/50 hover:text-white border border-white/15 rounded-[2px] transition-colors"
          >
            <FileText className="w-4 h-4" /> Paste Resume
          </button>
          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 px-3 sm:px-4 py-1.5 text-sm font-medium bg-[#f8f8f8] text-[#171717] rounded-[2px] hover:bg-white transition-colors"
          >
            <Download className="w-4 h-4" /> <span className="hidden sm:inline">Download</span> PDF
          </button>
        </div>
      </nav>

      {/* Split layout */}
      <div className="flex flex-1 overflow-hidden">
        <div className={`no-print w-full md:w-[420px] shrink-0 bg-[#0a0a0a] md:border-r border-white/10 overflow-hidden ${
          mobileView === "editor" ? "block" : "hidden md:block"
        }`}>
          <FormEditor data={data} onChange={setData} />
        </div>

        <div ref={containerRef} className={`print-container flex-1 bg-[#111] overflow-hidden flex items-center justify-center p-4 ${
          mobileView === "preview" ? "block" : "hidden md:flex"
        }`}>
          <div className="shadow-2xl flex items-start justify-center" style={{ width: 816 }}>
            <div ref={wrapperRef} style={{ width: 816 }}>
              <ResumePreview data={data} />
            </div>
          </div>
        </div>
      </div>

      <ImportModal
        open={importOpen}
        onClose={() => setImportOpen(false)}
        onImport={setData}
      />
    </div>
  );
};

export default Index;
