import { Plus, Sparkles, Trash2 } from "lucide-react";
import { SUMMARY_EXAMPLES } from "../../utils/storage";
import { Field, INPUT_CLASS, TextAreaField } from "./ui";

export default function BasicsEditor({ resume, updateBasics }) {
  const b = resume.basics;
  const extraLinks = b.extraLinks || [];

  const addExtraLink = () => {
    updateBasics({
      extraLinks: [...extraLinks, { id: crypto.randomUUID(), label: "", url: "" }],
    });
  };

  const updateExtraLink = (id, fields) => {
    updateBasics({
      extraLinks: extraLinks.map((lnk) => (lnk.id === id ? { ...lnk, ...fields } : lnk)),
    });
  };

  const removeExtraLink = (id) => {
    updateBasics({ extraLinks: extraLinks.filter((lnk) => lnk.id !== id) });
  };

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <Field
          id="fullName"
          label="Full Name"
          type="text"
          autoComplete="name"
          value={b.fullName}
          onChange={(e) => updateBasics({ fullName: e.target.value })}
          placeholder="Shourya Verma"
        />
        <Field
          id="location"
          label="Location"
          type="text"
          autoComplete="address-level2"
          value={b.location}
          onChange={(e) => updateBasics({ location: e.target.value })}
          placeholder="Ghaziabad"
        />
        <Field
          id="email"
          label="Email"
          type="email"
          inputMode="email"
          autoComplete="email"
          autoCorrect="off"
          autoCapitalize="none"
          spellCheck={false}
          value={b.email}
          onChange={(e) => updateBasics({ email: e.target.value })}
          placeholder="you@example.com"
        />
        <Field
          id="phone"
          label="Phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          value={b.phone}
          onChange={(e) => updateBasics({ phone: e.target.value })}
          placeholder="9997175856"
        />
        <Field
          id="linkedin"
          label="LinkedIn"
          type="text"
          autoCorrect="off"
          autoCapitalize="none"
          spellCheck={false}
          value={b.linkedin}
          onChange={(e) => updateBasics({ linkedin: e.target.value })}
          placeholder="linkedin.com/in/yourname"
        />
        <Field
          id="github"
          label="GitHub"
          type="text"
          autoCorrect="off"
          autoCapitalize="none"
          spellCheck={false}
          value={b.github}
          onChange={(e) => updateBasics({ github: e.target.value })}
          placeholder="github.com/yourname"
        />
        <Field
          id="headline"
          label="Subtitle / Role (optional)"
          className="sm:col-span-2"
          type="text"
          value={b.headline}
          onChange={(e) => updateBasics({ headline: e.target.value })}
          placeholder="Leave blank for clean name-only header"
        />
      </div>

      {/* Extra Links */}
      <div className="rounded-xl border border-zinc-200/90 bg-zinc-50/70 p-2.5 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-semibold text-zinc-700">
            Extra Links <span className="font-normal text-zinc-400">(Portfolio, LeetCode, X…)</span>
          </span>
          <button
            type="button"
            onClick={addExtraLink}
            className="inline-flex items-center gap-1 rounded-lg bg-[#0F102B] text-white px-2 py-1 text-[10px] font-semibold hover:bg-zinc-800 cursor-pointer"
          >
            <Plus size={11} aria-hidden="true" />
            <span>Add Link</span>
          </button>
        </div>

        {extraLinks.length === 0 ? (
          <p className="text-[10px] text-zinc-400">No extra links added.</p>
        ) : (
          <div className="space-y-1.5">
            {extraLinks.map((lnk, idx) => (
              <div key={lnk.id} className="grid grid-cols-[1fr_1.3fr_auto] gap-1.5 items-center">
                <input
                  type="text"
                  aria-label={`Extra link ${idx + 1} label`}
                  value={lnk.label}
                  onChange={(e) => updateExtraLink(lnk.id, { label: e.target.value })}
                  placeholder="portfolio.dev"
                  className={INPUT_CLASS}
                />
                <input
                  type="url"
                  aria-label={`Extra link ${idx + 1} URL`}
                  value={lnk.url}
                  onChange={(e) => updateExtraLink(lnk.id, { url: e.target.value })}
                  placeholder="https://portfolio.dev"
                  className={INPUT_CLASS}
                />
                <button
                  type="button"
                  onClick={() => removeExtraLink(lnk.id)}
                  aria-label={`Remove extra link ${idx + 1}`}
                  className="mt-0.5 p-1.5 rounded-lg border border-zinc-200 bg-white text-zinc-500 hover:text-red-600 hover:bg-red-50 cursor-pointer"
                >
                  <Trash2 size={12} aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="space-y-1.5">
        <TextAreaField
          id="summary"
          label="Profile Summary"
          hint="(use **word** for bold)"
          rows={3}
          value={b.summary}
          onChange={(e) => updateBasics({ summary: e.target.value })}
          placeholder="Write a concise 2–3 line intro..."
        />

        <div className="flex flex-wrap items-center gap-1">
          <span className="inline-flex items-center gap-1 text-[10px] text-zinc-500">
            <Sparkles size={10} aria-hidden="true" />
            Templates:
          </span>
          {SUMMARY_EXAMPLES.map((ex) => (
            <button
              key={ex.label}
              type="button"
              onClick={() => updateBasics({ summary: ex.text })}
              className="px-2 py-0.5 rounded-full bg-zinc-100 hover:bg-zinc-200 text-[10px] font-medium text-zinc-700 cursor-pointer"
            >
              {ex.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
