import { FiPlus, FiTrash2 } from "react-icons/fi";

function Input({ label, value, onChange, placeholder, type = "text" }) {
  return (
    <div className="flex flex-col gap-1 w-full">
      <label className="text-sm font-semibold text-black/70 uppercase tracking-wider">
        {label}
      </label>

      <input
        type={type}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        value={value}
        className="w-full bg-white border-2 border-[#1B2A4A] text-[#0A0A0A] text-xs rounded-lg px-3 py-2.5 outline-none focus:border-black/60 transition-colors placeholder-black/30 shadow-[0_2px_8px_rgba(0,0,0,0.04)]"
      />
    </div>
  );
}

function TextArea({ label, value, onChange, placeholder, rows = 3 }) {
  return (
    <div className="flex flex-col gap-1 w-full">
      <label className="text-sm font-semibold text-black/70 uppercase tracking-wider">
        {label}
      </label>

      <textarea
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        value={value}
        rows={rows}
        className="w-full bg-white border-2 border-[#1B2A4A] text-[#0A0A0A] text-xs rounded-lg px-3 py-2.5 outline-none focus:border-black/60 transition-colors placeholder-black/30 resize-none shadow-[0_2px_8px_rgba(0,0,0,0.04)]"
      />
    </div>
  );
}

function EntryCard({ children, onRemove }) {
  return (
    <div className="relative overflow-hidden bg-[#F8F9FA] border-2 border-black/15 rounded-xl p-3 shadow-[0_2px_10px_rgba(0,0,0,0.05)]">
      <button
        type="button"
        onClick={onRemove}
        className="absolute top-2.5 right-2.5 z-10 text-black/35 hover:text-red-500 transition-colors"
      >
        <FiTrash2 size={14} />
      </button>

      <div className="relative flex flex-col gap-3 pr-6">{children}</div>
    </div>
  );
}

export default function ResumeForm({ step, data, setData }) {
  // Generic update function
  const updateField = (field, value) => {
    setData({ ...data, [field]: value });
  };

  // Generic entry functions
  const addEntry = (field, newEntry) => {
    setData({
      ...data,
      [field]: [...data[field], newEntry],
    });
  };

  const removeEntry = (field, index) => {
    setData({
      ...data,
      [field]: data[field].filter((_, i) => i !== index),
    });
  };

  const updateEntry = (field, index, key, value) => {
    const updated = data[field].map((entry, i) =>
      i === index ? { ...entry, [key]: value } : entry,
    );

    setData({ ...data, [field]: updated });
  };

  // STEP 1: Personal Information
  if (step === 1) {
    return (
      <div className="flex flex-col gap-3">
        <Input
          label="Full Name"
          placeholder="Your full name"
          value={data.name}
          onChange={(v) => updateField("name", v)}
        />

        <Input
          label="Email"
          placeholder="you@gmail.com"
          value={data.email}
          onChange={(v) => updateField("email", v)}
        />

        <Input
          label="Phone"
          placeholder="+91 9876543210"
          value={data.phone}
          onChange={(v) => updateField("phone", v)}
        />

        <Input
          label="Location"
          placeholder="West Bengal"
          value={data.location}
          onChange={(v) => updateField("location", v)}
        />

        <Input
          label="LinkedIn URL"
          placeholder="linkedin.com/in/username"
          value={data.linkedin}
          onChange={(v) => updateField("linkedin", v)}
        />

        <Input
          label="Github URL"
          placeholder="github.com/username"
          value={data.github}
          onChange={(v) => updateField("github", v)}
        />
      </div>
    );
  }

  // STEP 2: Skills
  if (step === 2) {
    return (
      <div className="flex flex-col gap-3">
        <TextArea
          label="Skills"
          placeholder="JavaScript, TypeScript, React, Node.js, Express, MongoDB, Redis, Docker..."
          rows={4}
          value={data.skills}
          onChange={(v) => updateField("skills", v)}
        />

        <p className="text-[10px] text-black/40">
          Separate each skill with a comma.
        </p>
      </div>
    );
  }

  // STEP 3: Professional Summary
  if (step === 3) {
    return (
      <div className="flex flex-col gap-3">
        <TextArea
          label="Professional Summary"
          placeholder="AI Engineer with experience building scalable applications..."
          rows={5}
          value={data.summary}
          onChange={(v) => updateField("summary", v)}
        />

        <p className="text-[10px] text-black/40">
          Leave empty to skip this section.
        </p>
      </div>
    );
  }

  // STEP 4: Experience
  if (step === 4) {
    return (
      <div className="flex flex-col gap-3">
        {data.experience.length === 0 && (
          <p className="text-xs text-black/40 text-center py-3">
            No experience added yet. Click below to add.
          </p>
        )}

        {data.experience.map((exp, index) => (
          <EntryCard
            key={index}
            onRemove={() => removeEntry("experience", index)}
          >
            <Input
              label="Company"
              placeholder="ABC Technologies"
              value={exp.company}
              onChange={(v) => updateEntry("experience", index, "company", v)}
            />

            <Input
              label="Role"
              placeholder="Full Stack Developer"
              value={exp.role}
              onChange={(v) => updateEntry("experience", index, "role", v)}
            />

            <Input
              label="Duration"
              placeholder="Jan 2026 - Dec 2026"
              value={exp.duration}
              onChange={(v) => updateEntry("experience", index, "duration", v)}
            />

            <TextArea
              label="Description"
              placeholder={"Built REST APIs\nImproved performance by 40%"}
              rows={4}
              value={exp.description}
              onChange={(v) =>
                updateEntry("experience", index, "description", v)
              }
            />
          </EntryCard>
        ))}

        <button
          type="button"
          onClick={() =>
            addEntry("experience", {
              company: "",
              role: "",
              duration: "",
              description: "",
            })
          }
          className="flex items-center justify-center gap-1.5 w-full py-2.5 bg-[#1B2A4A] text-white border border-[#1B2A4A] rounded-xl text-xs font-semibold hover:bg-[#263B63] hover:shadow-md active:scale-[0.98] transition-all duration-200"
        >
          <FiPlus size={13} /> Add Experience
        </button>
      </div>
    );
  }

  // STEP 5: Projects
  if (step === 5) {
    return (
      <div className="flex flex-col gap-3">
        {data.projects.length === 0 && (
          <p className="text-xs text-black/40 text-center py-3">
            No projects added yet. Click below to add.
          </p>
        )}

        {data.projects.map((project, index) => (
          <EntryCard
            key={index}
            onRemove={() => removeEntry("projects", index)}
          >
            <Input
              label="Project Name"
              placeholder="Intervexa"
              value={project.name}
              onChange={(v) => updateEntry("projects", index, "name", v)}
            />

            <Input
              label="Tech Stack"
              placeholder="React, Node.js, MongoDB, LangGraph"
              value={project.techStack}
              onChange={(v) => updateEntry("projects", index, "techStack", v)}
            />

            <Input
              label="Github URL"
              placeholder="github.com/username/project"
              value={project.github}
              onChange={(v) => updateEntry("projects", index, "github", v)}
            />

            <TextArea
              label="Description"
              placeholder={
                "Built a multi-agent AI platform\nImplemented scalable backend APIs"
              }
              rows={4}
              value={project.description}
              onChange={(v) => updateEntry("projects", index, "description", v)}
            />
          </EntryCard>
        ))}

        <button
          type="button"
          onClick={() =>
            addEntry("projects", {
              name: "",
              techStack: "",
              github: "",
              description: "",
            })
          }
          className="flex items-center justify-center gap-1.5 w-full py-2.5 bg-[#1B2A4A] text-white border border-[#1B2A4A] rounded-xl text-xs font-semibold hover:bg-[#263B63] hover:shadow-md active:scale-[0.98] transition-all duration-200"
        >
          <FiPlus size={13} /> Add Project
        </button>
      </div>
    );
  }

  // STEP 6: Education
  if (step === 6) {
    return (
      <div className="flex flex-col gap-3">
        {data.education.length === 0 && (
          <p className="text-xs text-black/40 text-center py-3">
            No education added yet. Click below to add.
          </p>
        )}

        {data.education.map((edu, index) => (
          <EntryCard
            key={index}
            onRemove={() => removeEntry("education", index)}
          >
            <Input
              label="College / University"
              placeholder="ABC Institute of Technology"
              value={edu.college}
              onChange={(v) => updateEntry("education", index, "college", v)}
            />

            <Input
              label="Degree"
              placeholder="B.Tech"
              value={edu.degree}
              onChange={(v) => updateEntry("education", index, "degree", v)}
            />

            <Input
              label="Branch / Specialization"
              placeholder="Computer Science and Engineering (AI & ML)"
              value={edu.branch}
              onChange={(v) => updateEntry("education", index, "branch", v)}
            />

            <Input
              label="CGPA / Percentage"
              placeholder="8.37 CGPA"
              value={edu.cgpa}
              onChange={(v) => updateEntry("education", index, "cgpa", v)}
            />

            <Input
              label="Year"
              placeholder="2023 - 2027"
              value={edu.year}
              onChange={(v) => updateEntry("education", index, "year", v)}
            />
          </EntryCard>
        ))}

        <button
          type="button"
          onClick={() =>
            addEntry("education", {
              college: "",
              degree: "",
              branch: "",
              cgpa: "",
              year: "",
            })
          }
          className="flex items-center justify-center gap-1.5 w-full py-2.5 bg-[#1B2A4A] text-white border border-[#1B2A4A] rounded-xl text-xs font-semibold hover:bg-[#263B63] hover:shadow-md active:scale-[0.98] transition-all duration-200"
        >
          <FiPlus size={13} /> Add Education
        </button>
      </div>
    );
  }

  return null;
}