import { EmptyBox, Field, ItemCard, SectionTop } from "./ui";

export default function CertificationsEditor({
  resume,
  addListItem,
  updateListItem,
  removeListItem,
  moveListItem,
}) {
  const certs = resume.certifications || [];

  return (
    <div className="space-y-3">
      <SectionTop
        description="Certificates, issuers, dates, and optional links."
        addLabel="Add Cert"
        onAdd={() => addListItem("certifications", { title: "", issuer: "", year: "", url: "" })}
      />

      {certs.length === 0 ? (
        <EmptyBox text="No certifications yet." />
      ) : (
        certs.map((cert, idx) => (
          <ItemCard
            key={cert.id}
            title={cert.title || `Certification #${idx + 1}`}
            index={idx}
            total={certs.length}
            label={`certification ${idx + 1}`}
            onMoveUp={() => moveListItem("certifications", idx, -1)}
            onMoveDown={() => moveListItem("certifications", idx, 1)}
            onRemove={() => removeListItem("certifications", cert.id)}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <Field
                id={`cert-ti-${cert.id}`}
                label="Title"
                type="text"
                value={cert.title}
                onChange={(e) => updateListItem("certifications", cert.id, { title: e.target.value })}
                placeholder="Exploratory Data Analysis"
              />
              <Field
                id={`cert-is-${cert.id}`}
                label="Issuer"
                type="text"
                value={cert.issuer}
                onChange={(e) => updateListItem("certifications", cert.id, { issuer: e.target.value })}
                placeholder="nasscomfoundation"
              />
              <Field
                id={`cert-yr-${cert.id}`}
                label="Date / Year"
                type="text"
                value={cert.year}
                onChange={(e) => updateListItem("certifications", cert.id, { year: e.target.value })}
                placeholder="Aug 2026"
              />
              <Field
                id={`cert-url-${cert.id}`}
                label="Link URL (shows ↗ icon)"
                type="url"
                inputMode="url"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                value={cert.url || ""}
                onChange={(e) => updateListItem("certifications", cert.id, { url: e.target.value })}
                placeholder="https://..."
              />
            </div>
          </ItemCard>
        ))
      )}
    </div>
  );
}
