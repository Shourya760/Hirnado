import { useState } from "react";
import ResumeContext from "./context.js";
import {
  EMPTY_RESUME,
  getRandomSampleResume,
  getStoredResume,
  normalizeResume,
  saveStoredResume,
} from "../utils/storage";

const moveItem = (list, index, direction) => {
  const target = index + direction;
  if (target < 0 || target >= list.length) return list;
  const copy = [...list];
  [copy[index], copy[target]] = [copy[target], copy[index]];
  return copy;
};

export function ResumeProvider({ children }) {
  const [resume, setResume] = useState(getStoredResume);

  const commit = (nextData) => {
    const next = normalizeResume(nextData);
    setResume(next);
    saveStoredResume(next);
    return next;
  };

  const updateResume = (fields) => commit({ ...resume, ...fields });
  const updateBasics = (fields) => updateResume({ basics: { ...resume.basics, ...fields } });
  const updateTheme = (fields) => updateResume({ theme: { ...resume.theme, ...fields } });

  const addListItem = (key, item) =>
    updateResume({ [key]: [...(resume[key] || []), { id: crypto.randomUUID(), ...item }] });

  const updateListItem = (key, id, fields) =>
    updateResume({
      [key]: (resume[key] || []).map((item) => (item.id === id ? { ...item, ...fields } : item)),
    });

  const removeListItem = (key, id) =>
    updateResume({ [key]: (resume[key] || []).filter((item) => item.id !== id) });

  const moveListItem = (key, index, direction) =>
    updateResume({ [key]: moveItem(resume[key] || [], index, direction) });

  const addCustomSection = (title = "Achievements") => {
    const id = `custom-${crypto.randomUUID().slice(0, 8)}`;
    const newSection = {
      id,
      title,
      items: [{ id: crypto.randomUUID(), heading: "", subheading: "", date: "", url: "", bullets: [""] }],
    };
    commit({
      ...resume,
      customSections: [...(resume.customSections || []), newSection],
      theme: {
        ...resume.theme,
        sectionOrder: [...(resume.theme?.sectionOrder || []), id],
      },
    });
    return id;
  };

  const updateCustomSection = (id, fields) =>
    updateResume({
      customSections: (resume.customSections || []).map((sec) =>
        sec.id === id ? { ...sec, ...fields } : sec
      ),
    });

  const removeCustomSection = (id) =>
    commit({
      ...resume,
      customSections: (resume.customSections || []).filter((sec) => sec.id !== id),
      theme: {
        ...resume.theme,
        sectionOrder: (resume.theme?.sectionOrder || []).filter((sid) => sid !== id),
        hiddenSections: (resume.theme?.hiddenSections || []).filter((sid) => sid !== id),
      },
    });

  const moveSectionOrder = (sectionId, direction) => {
    const order = [...(resume.theme?.sectionOrder || [])];
    const idx = order.indexOf(sectionId);
    if (idx === -1) return;
    updateTheme({ sectionOrder: moveItem(order, idx, direction) });
  };

  const loadRandomSample = () => commit(getRandomSampleResume());
  const resetToEmpty = () => commit(EMPTY_RESUME);
  const importResumeData = (parsed) => commit(parsed);

  return (
    <ResumeContext.Provider
      value={{
        resume,
        updateResume,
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
      }}
    >
      {children}
    </ResumeContext.Provider>
  );
}
