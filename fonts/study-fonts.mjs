// Shared by Verbs, Stories, and Phrases. Keep these IDs stable for saved preferences.
export const studyFonts = [
  { id: "NotoSerif", name: "Noto Serif", family: '"Noto Serif Hebrew", "Times New Roman", serif' },
  { id: "NotoSans", name: "Noto Sans", family: '"Noto Sans Hebrew", Arial, sans-serif' },
  { id: "Dorian", name: "Dorian", family: 'Dorian, "Noto Serif Hebrew", serif' },
  { id: "DanaYad", name: "Dana Yad", family: '"Dana Yad", "Noto Serif Hebrew", cursive' },
  { id: "GveretLevin", name: "Gveret Levin", family: '"Gveret Levin", "Noto Serif Hebrew", cursive' },
];

export function setupStudyFont(select, storageKey) {
  let saved;
  try { saved = localStorage.getItem(storageKey); } catch { /* Storage can be disabled. */ }
  const font = studyFonts.find(item => item.id === saved) || studyFonts[0];
  select.replaceChildren(...studyFonts.map(item => new Option(item.name, item.id)));
  select.value = font.id;
  document.documentElement.style.setProperty("--hebrew-font", font.family);

  select.addEventListener("change", () => {
    const chosen = studyFonts[select.selectedIndex];
    document.documentElement.style.setProperty("--hebrew-font", chosen.family);
    try { localStorage.setItem(storageKey, chosen.id); } catch { /* Keep this session's selection. */ }
  });
}
