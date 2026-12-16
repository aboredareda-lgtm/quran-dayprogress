import type { ReadingEntry } from "@/hooks/useReadingLog";

export function finishesQuran(entry: Pick<ReadingEntry, "surah" | "ayah">): boolean {
  return entry.surah === 114 && entry.ayah === 6;
}

/** Entries are newest first; completed cycles remain in the full history. */
export function currentReadingEntries(entries: ReadingEntry[]): ReadingEntry[] {
  const boundary = entries.findIndex(entry => finishesQuran(entry) ||
    (entry.surah === 1 && entry.ayah === 1 && entry.note === "بداية ختمة جديدة"));
  return boundary < 0 ? entries : entries.slice(0, boundary);
}

export function appendReadingEntry(entries: ReadingEntry[], entry: ReadingEntry) {
  const duplicateFinish = finishesQuran(entry) && !!entries[0] && finishesQuran(entries[0]);
  return {
    entries: duplicateFinish ? entries : [entry, ...entries],
    completed: !duplicateFinish && finishesQuran(entry),
  };
}