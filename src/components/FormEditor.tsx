import { useState } from "react";
import { ResumeData, EducationEntry, ExperienceEntry, ProjectEntry, SkillRow } from "@/types/resume";
import { ChevronDown, Plus, Trash2, GripVertical } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

interface FormEditorProps {
  data: ResumeData;
  onChange: (data: ResumeData) => void;
}

const genId = () => crypto.randomUUID();

const Section = ({ title, children, defaultOpen = false }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) => {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-border">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-3.5 text-sm font-semibold text-foreground hover:bg-secondary/50 transition-colors"
      >
        {title}
        <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>
      <div className={`overflow-hidden transition-all duration-200 ${open ? "max-h-[5000px] opacity-100" : "max-h-0 opacity-0"}`}>
        <div className="px-5 pb-4 space-y-3">{children}</div>
      </div>
    </div>
  );
};

const Field = ({ label, value, onChange, placeholder }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string }) => (
  <div>
    <label className="block text-xs text-muted-foreground mb-1">{label}</label>
    <Input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="bg-secondary border-border text-foreground text-sm h-8"
    />
  </div>
);

const AddButton = ({ onClick, label }: { onClick: () => void; label: string }) => (
  <button onClick={onClick} className="flex items-center gap-1.5 text-xs text-primary hover:text-primary/80 mt-2 transition-colors">
    <Plus className="w-3.5 h-3.5" /> {label}
  </button>
);

const RemoveButton = ({ onClick }: { onClick: () => void }) => (
  <button onClick={onClick} className="text-muted-foreground hover:text-destructive transition-colors p-1">
    <Trash2 className="w-3.5 h-3.5" />
  </button>
);

const DragHandle = () => (
  <button className="cursor-grab active:cursor-grabbing text-muted-foreground hover:text-foreground transition-colors p-1 touch-none">
    <GripVertical className="w-4 h-4" />
  </button>
);

function SortableItem({ id, children }: { id: string; children: (dragHandleProps: React.ReactNode) => React.ReactNode }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    zIndex: isDragging ? 10 : undefined,
  };

  const handle = (
    <span {...attributes} {...listeners}>
      <DragHandle />
    </span>
  );

  return (
    <div ref={setNodeRef} style={style}>
      {children(handle)}
    </div>
  );
}

const FormEditor = ({ data, onChange }: FormEditorProps) => {
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const update = <K extends keyof ResumeData>(key: K, value: ResumeData[K]) => {
    onChange({ ...data, [key]: value });
  };

  const updateHeading = (field: keyof ResumeData["heading"], value: string) => {
    update("heading", { ...data.heading, [field]: value });
  };

  // Education
  const updateEdu = (id: string, field: keyof EducationEntry, value: string) => {
    update("education", data.education.map((e) => (e.id === id ? { ...e, [field]: value } : e)));
  };
  const addEdu = () => {
    update("education", [...data.education, { id: genId(), school: "", location: "", degree: "", dateRange: "" }]);
  };
  const removeEdu = (id: string) => update("education", data.education.filter((e) => e.id !== id));

  // Experience
  const updateExp = (id: string, field: keyof ExperienceEntry, value: string | string[]) => {
    update("experience", data.experience.map((e) => (e.id === id ? { ...e, [field]: value } : e)));
  };
  const addExp = () => {
    update("experience", [...data.experience, { id: genId(), title: "", dateRange: "", company: "", location: "", bullets: [""] }]);
  };
  const removeExp = (id: string) => update("experience", data.experience.filter((e) => e.id !== id));

  // Projects
  const updateProj = (id: string, field: keyof ProjectEntry, value: string | string[]) => {
    update("projects", data.projects.map((p) => (p.id === id ? { ...p, [field]: value } : p)));
  };
  const addProj = () => {
    update("projects", [...data.projects, { id: genId(), name: "", techStack: "", dateRange: "", bullets: [""] }]);
  };
  const removeProj = (id: string) => update("projects", data.projects.filter((p) => p.id !== id));

  // Skills
  const updateSkill = (id: string, field: keyof SkillRow, value: string) => {
    update("skills", data.skills.map((s) => (s.id === id ? { ...s, [field]: value } : s)));
  };
  const addSkill = () => {
    update("skills", [...data.skills, { id: genId(), category: "", values: "" }]);
  };
  const removeSkill = (id: string) => update("skills", data.skills.filter((s) => s.id !== id));

  const updateBullet = (
    section: "experience" | "projects",
    entryId: string,
    bulletIndex: number,
    value: string
  ) => {
    if (section === "experience") {
      update("experience", data.experience.map((e) => {
        if (e.id !== entryId) return e;
        const bullets = [...e.bullets];
        bullets[bulletIndex] = value;
        return { ...e, bullets };
      }));
    } else {
      update("projects", data.projects.map((p) => {
        if (p.id !== entryId) return p;
        const bullets = [...p.bullets];
        bullets[bulletIndex] = value;
        return { ...p, bullets };
      }));
    }
  };

  const addBullet = (section: "experience" | "projects", entryId: string) => {
    if (section === "experience") {
      update("experience", data.experience.map((e) => (e.id === entryId ? { ...e, bullets: [...e.bullets, ""] } : e)));
    } else {
      update("projects", data.projects.map((p) => (p.id === entryId ? { ...p, bullets: [...p.bullets, ""] } : p)));
    }
  };

  const removeBullet = (section: "experience" | "projects", entryId: string, index: number) => {
    if (section === "experience") {
      update("experience", data.experience.map((e) => (e.id === entryId ? { ...e, bullets: e.bullets.filter((_, i) => i !== index) } : e)));
    } else {
      update("projects", data.projects.map((p) => (p.id === entryId ? { ...p, bullets: p.bullets.filter((_, i) => i !== index) } : p)));
    }
  };

  const handleDragEnd = <T extends { id: string }>(items: T[], key: keyof ResumeData) => (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      const oldIndex = items.findIndex((i) => i.id === active.id);
      const newIndex = items.findIndex((i) => i.id === over.id);
      update(key, arrayMove(items, oldIndex, newIndex) as unknown as ResumeData[typeof key]);
    }
  };

  return (
    <div className="h-full overflow-y-auto">
      <Section title="Heading" defaultOpen>
        <Field label="Full Name" value={data.heading.fullName} onChange={(v) => updateHeading("fullName", v)} />
        <Field label="Phone" value={data.heading.phone} onChange={(v) => updateHeading("phone", v)} />
        <Field label="Email" value={data.heading.email} onChange={(v) => updateHeading("email", v)} />
        <Field label="LinkedIn URL" value={data.heading.linkedin} onChange={(v) => updateHeading("linkedin", v)} placeholder="linkedin.com/in/..." />
        <Field label="GitHub URL" value={data.heading.github} onChange={(v) => updateHeading("github", v)} placeholder="github.com/..." />
      </Section>

      <Section title="Education">
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd(data.education, "education")}>
          <SortableContext items={data.education.map((e) => e.id)} strategy={verticalListSortingStrategy}>
            {data.education.map((edu) => (
              <SortableItem key={edu.id} id={edu.id}>
                {(handle) => (
                  <div className="bg-secondary/30 rounded-md p-3 space-y-2">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-1">
                        {handle}
                        <span className="text-xs font-medium text-muted-foreground">Entry</span>
                      </div>
                      <RemoveButton onClick={() => removeEdu(edu.id)} />
                    </div>
                    <Field label="School" value={edu.school} onChange={(v) => updateEdu(edu.id, "school", v)} />
                    <Field label="Location" value={edu.location} onChange={(v) => updateEdu(edu.id, "location", v)} />
                    <Field label="Degree / Major" value={edu.degree} onChange={(v) => updateEdu(edu.id, "degree", v)} />
                    <Field label="Date Range" value={edu.dateRange} onChange={(v) => updateEdu(edu.id, "dateRange", v)} placeholder="Aug. 2018 -- May 2021" />
                  </div>
                )}
              </SortableItem>
            ))}
          </SortableContext>
        </DndContext>
        <AddButton onClick={addEdu} label="Add Education" />
      </Section>

      <Section title="Experience">
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd(data.experience, "experience")}>
          <SortableContext items={data.experience.map((e) => e.id)} strategy={verticalListSortingStrategy}>
            {data.experience.map((exp) => (
              <SortableItem key={exp.id} id={exp.id}>
                {(handle) => (
                  <div className="bg-secondary/30 rounded-md p-3 space-y-2">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-1">
                        {handle}
                        <span className="text-xs font-medium text-muted-foreground">Entry</span>
                      </div>
                      <RemoveButton onClick={() => removeExp(exp.id)} />
                    </div>
                    <Field label="Company" value={exp.company} onChange={(v) => updateExp(exp.id, "company", v)} />
                    <Field label="Job Title" value={exp.title} onChange={(v) => updateExp(exp.id, "title", v)} />
                    <Field label="Location" value={exp.location} onChange={(v) => updateExp(exp.id, "location", v)} />
                    <Field label="Date Range" value={exp.dateRange} onChange={(v) => updateExp(exp.id, "dateRange", v)} />
                    <div>
                      <label className="block text-xs text-muted-foreground mb-1">Bullet Points</label>
                      {exp.bullets.map((b, i) => (
                        <div key={i} className="flex gap-1.5 mb-1.5">
                          <Input
                            value={b}
                            onChange={(e) => updateBullet("experience", exp.id, i, e.target.value)}
                            className="bg-secondary border-border text-foreground text-sm h-8 flex-1"
                            placeholder="Describe achievement..."
                          />
                          <button onClick={() => removeBullet("experience", exp.id, i)} className="text-muted-foreground hover:text-destructive p-1">
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                      <AddButton onClick={() => addBullet("experience", exp.id)} label="Add Bullet" />
                    </div>
                  </div>
                )}
              </SortableItem>
            ))}
          </SortableContext>
        </DndContext>
        <AddButton onClick={addExp} label="Add Experience" />
      </Section>

      <Section title="Projects">
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd(data.projects, "projects")}>
          <SortableContext items={data.projects.map((p) => p.id)} strategy={verticalListSortingStrategy}>
            {data.projects.map((proj) => (
              <SortableItem key={proj.id} id={proj.id}>
                {(handle) => (
                  <div className="bg-secondary/30 rounded-md p-3 space-y-2">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-1">
                        {handle}
                        <span className="text-xs font-medium text-muted-foreground">Entry</span>
                      </div>
                      <RemoveButton onClick={() => removeProj(proj.id)} />
                    </div>
                    <Field label="Project Name" value={proj.name} onChange={(v) => updateProj(proj.id, "name", v)} />
                    <Field label="Tech Stack" value={proj.techStack} onChange={(v) => updateProj(proj.id, "techStack", v)} />
                    <Field label="Date Range" value={proj.dateRange} onChange={(v) => updateProj(proj.id, "dateRange", v)} />
                    <div>
                      <label className="block text-xs text-muted-foreground mb-1">Bullet Points</label>
                      {proj.bullets.map((b, i) => (
                        <div key={i} className="flex gap-1.5 mb-1.5">
                          <Input
                            value={b}
                            onChange={(e) => updateBullet("projects", proj.id, i, e.target.value)}
                            className="bg-secondary border-border text-foreground text-sm h-8 flex-1"
                            placeholder="Describe feature..."
                          />
                          <button onClick={() => removeBullet("projects", proj.id, i)} className="text-muted-foreground hover:text-destructive p-1">
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                      <AddButton onClick={() => addBullet("projects", proj.id)} label="Add Bullet" />
                    </div>
                  </div>
                )}
              </SortableItem>
            ))}
          </SortableContext>
        </DndContext>
        <AddButton onClick={addProj} label="Add Project" />
      </Section>

      <Section title="Technical Skills">
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd(data.skills, "skills")}>
          <SortableContext items={data.skills.map((s) => s.id)} strategy={verticalListSortingStrategy}>
            {data.skills.map((skill) => (
              <SortableItem key={skill.id} id={skill.id}>
                {(handle) => (
                  <div className="flex gap-2 items-center">
                    {handle}
                    <div className="w-1/3">
                      <Input
                        value={skill.category}
                        onChange={(e) => updateSkill(skill.id, "category", e.target.value)}
                        className="bg-secondary border-border text-foreground text-sm h-8"
                        placeholder="Category"
                      />
                    </div>
                    <div className="flex-1">
                      <Input
                        value={skill.values}
                        onChange={(e) => updateSkill(skill.id, "values", e.target.value)}
                        className="bg-secondary border-border text-foreground text-sm h-8"
                        placeholder="Comma-separated values"
                      />
                    </div>
                    <RemoveButton onClick={() => removeSkill(skill.id)} />
                  </div>
                )}
              </SortableItem>
            ))}
          </SortableContext>
        </DndContext>
        <AddButton onClick={addSkill} label="Add Skill Category" />
      </Section>
    </div>
  );
};

export default FormEditor;
