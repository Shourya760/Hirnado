import { useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  Award,
  Briefcase,
  Eye,
  FileText,
  FolderGit2,
  GraduationCap,
  Plus,
  SlidersHorizontal,
  User,
  Wrench,
} from "lucide-react";
import { ResumeProvider } from "./context/ResumeContext.jsx";
import { useResume } from "./context/useResume.js";
import Navbar from "./components/Navbar";
import ImportDialog from "./components/ImportDialog";
import ResumeSheet from "./components/ResumeSheet";
import BasicsEditor from "./components/editor/BasicsEditor";
import EducationEditor from "./components/editor/EducationEditor";
import ProjectsEditor from "./components/editor/ProjectsEditor";
import ExperienceEditor from "./components/editor/ExperienceEditor";
import SkillsEditor from "./components/editor/SkillsEditor";
import CertificationsEditor from "./components/editor/CertificationsEditor";
import CustomSectionEditor from "./components/editor/CustomSectionEditor";
import FormatEditor from "./components/editor/FormatEditor";

const BUILTIN_META = {
  basics: { label: "Header & Summary", icon: User },
  education: { label: "Education", icon: GraduationCap },
  projects: { label: "Projects", icon: FolderGit2 },
  skills: { label: "Skills", icon: Wrench },
  certifications: { label: "Certifications", icon: Award },
  experience: { label: "Experience", icon: Briefcase },
  format: { label: "Order & Format", icon: SlidersHorizontal },
};

function BuilderWorkspace() {
  const {
    resume,
    updateBasics,
    updateTheme,
    addListItem,
    updateListItem,
    removeListItem,
    moveListItem,
    addCustomSection,
    updateCustomSection,
    removeCustomSection,
    moveSectionOrder,
    loadRandomSample,
    resetToEmpty,
    importResumeData,
  } = useResume();

  const [activeSection, setActiveSection] = useState("basics");
  const [mobileTab, setMobileTab] = useState("resume");
  const importDialogRef = useRef(null);

  const sectionOrder = resume.theme?.sectionOrder || [];
  const customSections = resume.customSections || [];
  const customMap = Object.fromEntries(customSections.map((s) => [s.id, s]));

  const orderedTabs = [
    { id: "basics", ...BUILTIN_META.basics },
    ...sectionOrder
      .filter((id) => id !== "summary")
      .map((id) =>
        BUILTIN_META[id]
          ? { id, ...BUILTIN_META[id] }
          : customMap[id]
            ? { id, label: customMap[id].title || "Custom", icon: FileText }
            : null
      )
      .filter(Boolean),
    { id: "format", ...BUILTIN_META.format },
  ];

  const handleSelectSection = (sectionId) => {
    setActiveSection(sectionId);
    setMobileTab("editor");
  };

  const handleAddSection = () => {
    const id = addCustomSection("Achievements");
    setActiveSection(id);
    setMobileTab("editor");
  };

  const handleRemoveCustomSection = (id) => {
    removeCustomSection(id);
    setActiveSection("basics");
  };

  const handleExportPdf = () => {
    const prevTitle = document.title;
    const userName = (resume.basics?.fullName || "Resume").trim();
    document.title = `${userName} by hirnado`;

    const restoreTitle = () => {
      document.title = prevTitle;
      window.removeEventListener("afterprint", restoreTitle);
    };

    window.addEventListener("afterprint", restoreTitle);
    window.print();
    setTimeout(restoreTitle, 1500);
  };

  const currentTab = orderedTabs.find((t) => t.id === activeSection) || orderedTabs[0];
  const activeOrderIdx = sectionOrder.indexOf(activeSection);
  const canReorderActive = activeOrderIdx !== -1;

  return (
    <div className="print-shell min-h-screen bg-[#f6f7fb] text-[#0F102B] pb-8">
      <Navbar
        theme={resume.theme}
        onUpdateTheme={updateTheme}
        onAddSection={handleAddSection}
        onRandomSample={loadRandomSample}
        onOpenImport={() => importDialogRef.current?.showModal()}
        onExportPdf={handleExportPdf}
      />

      <main className="print-main max-w-7xl mx-auto px-4 sm:px-6 py-4">
        <div className="no-print flex lg:hidden mb-3 p-1 bg-white border border-zinc-200 rounded-xl">
          <button
            type="button"
            onClick={() => setMobileTab("resume")}
            className={`flex-1 py-1.5 text-xs font-bold rounded-lg flex items-center justify-center gap-1.5 cursor-pointer ${
              mobileTab === "resume" ? "bg-[#0F102B] text-white" : "text-zinc-600"
            }`}
          >
            <Eye size={13} aria-hidden="true" />
            <span>Resume</span>
          </button>
          <button
            type="button"
            onClick={() => setMobileTab("editor")}
            className={`flex-1 py-1.5 text-xs font-bold rounded-lg cursor-pointer ${
              mobileTab === "editor" ? "bg-[#0F102B] text-white" : "text-zinc-600"
            }`}
          >
            Edit: {currentTab.label}
          </button>
        </div>

        <div className="print-grid grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* LEFT: Clickable Resume (sole content when printing/exporting PDF) */}
          <div className={`print-col lg:col-span-7 ${mobileTab === "editor" ? "hidden lg:block" : ""}`}>
            <p className="no-print text-[11px] font-medium text-zinc-500 mb-2 px-1">
              Click any section on your resume to edit it on the right.
            </p>
            <ResumeSheet
              resume={resume}
              activeSection={activeSection}
              onSelectSection={handleSelectSection}
            />
          </div>

          {/* RIGHT: Compact Contextual Section Editor */}
          <aside
            aria-label="Resume section editor"
            className={`no-print lg:col-span-5 lg:sticky lg:top-20 bg-white border border-zinc-200/90 rounded-2xl shadow-sm overflow-hidden ${
              mobileTab === "resume" ? "hidden lg:block" : ""
            }`}
          >
            <div className="border-b border-zinc-100 bg-zinc-50/70 p-2 flex flex-wrap gap-1">
              {orderedTabs.map(({ id, label, icon: Icon }) => {
                const selected = activeSection === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setActiveSection(id)}
                    className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold transition cursor-pointer ${
                      selected
                        ? "bg-[#4639C9] text-white shadow-2xs"
                        : "bg-white border border-zinc-200 text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100"
                    }`}
                  >
                    <Icon size={11} aria-hidden="true" />
                    <span>{label}</span>
                  </button>
                );
              })}

              <button
                type="button"
                onClick={handleAddSection}
                className="inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-dashed border-[#4639C9]/50 bg-[#4639C9]/5 text-[#4639C9] text-[11px] font-semibold hover:bg-[#4639C9]/10 cursor-pointer"
              >
                <Plus size={11} aria-hidden="true" />
                <span>New Section</span>
              </button>
            </div>

            <div className="p-3.5 max-h-[calc(100dvh-10rem)] overflow-y-auto overscroll-contain space-y-3">
              <div className="flex items-center justify-between gap-2 border-b border-zinc-100 pb-2">
                <h1 className="text-xs font-bold text-[#0F102B] truncate">{currentTab.label}</h1>

                <div className="flex items-center gap-1 shrink-0">
                  {canReorderActive && (
                    <>
                      <button
                        type="button"
                        disabled={activeOrderIdx === 0}
                        onClick={() => moveSectionOrder(activeSection, -1)}
                        aria-label="Move section up"
                        className="p-1 rounded border border-zinc-200 text-zinc-600 hover:bg-zinc-100 disabled:opacity-35 cursor-pointer"
                      >
                        <ArrowUp size={11} aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        disabled={activeOrderIdx === sectionOrder.length - 1}
                        onClick={() => moveSectionOrder(activeSection, 1)}
                        aria-label="Move section down"
                        className="p-1 rounded border border-zinc-200 text-zinc-600 hover:bg-zinc-100 disabled:opacity-35 cursor-pointer"
                      >
                        <ArrowDown size={11} aria-hidden="true" />
                      </button>
                    </>
                  )}
                  <span className="text-[10px] font-medium text-zinc-400 ml-1">Auto-saved</span>
                </div>
              </div>

              {activeSection === "basics" && (
                <BasicsEditor
                  resume={resume}
                  updateBasics={updateBasics}
                  updateTheme={updateTheme}
                />
              )}
              {activeSection === "education" && (
                <EducationEditor
                  resume={resume}
                  addListItem={addListItem}
                  updateListItem={updateListItem}
                  removeListItem={removeListItem}
                  moveListItem={moveListItem}
                />
              )}
              {activeSection === "projects" && (
                <ProjectsEditor
                  resume={resume}
                  addListItem={addListItem}
                  updateListItem={updateListItem}
                  removeListItem={removeListItem}
                  moveListItem={moveListItem}
                />
              )}
              {activeSection === "skills" && (
                <SkillsEditor
                  resume={resume}
                  addListItem={addListItem}
                  updateListItem={updateListItem}
                  removeListItem={removeListItem}
                  moveListItem={moveListItem}
                />
              )}
              {activeSection === "certifications" && (
                <CertificationsEditor
                  resume={resume}
                  addListItem={addListItem}
                  updateListItem={updateListItem}
                  removeListItem={removeListItem}
                  moveListItem={moveListItem}
                />
              )}
              {activeSection === "experience" && (
                <ExperienceEditor
                  resume={resume}
                  addListItem={addListItem}
                  updateListItem={updateListItem}
                  removeListItem={removeListItem}
                  moveListItem={moveListItem}
                />
              )}
              {customMap[activeSection] && (
                <CustomSectionEditor
                  section={customMap[activeSection]}
                  onUpdateSection={updateCustomSection}
                  onRemoveSection={handleRemoveCustomSection}
                />
              )}
              {activeSection === "format" && (
                <FormatEditor
                  resume={resume}
                  updateTheme={updateTheme}
                  moveSectionOrder={moveSectionOrder}
                  onAddCustomSection={handleAddSection}
                  loadRandomSample={loadRandomSample}
                  resetToEmpty={resetToEmpty}
                />
              )}
            </div>
          </aside>
        </div>
      </main>

      <ImportDialog
        dialogRef={importDialogRef}
        resume={resume}
        onImport={(parsed) => {
          importResumeData(parsed);
          setActiveSection("basics");
        }}
      />
    </div>
  );
}

export default function App() {
  return (
    <ResumeProvider>
      <BuilderWorkspace />
    </ResumeProvider>
  );
}
