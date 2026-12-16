import { describe, expect, it } from "bun:test";
import { appendReadingEntry, currentReadingEntries } from "../src/lib/reading-cycle";
import { localDayKey } from "../src/lib/local-date";

const old = { id: "old", surah: 2, ayah: 141, at: "2026-12-15T10:00:00Z" };
const finish = { id: "finish", surah: 114, ayah: 6, at: "2026-12-16T10:00:00Z" };
const next = { id: "next", surah: 1, ayah: 7, at: "2026-12-16T11:00:00Z" };

describe("independent khatmah followup", () => {
  it("resets days, saves and position after completion without deleting history", () => {
    const result = appendReadingEntry([old], finish);
    const current = currentReadingEntries(result.entries);
    expect(result.completed).toBe(true);
    expect(current.length).toBe(0);
    expect(new Set(current.map(entry => localDayKey(entry.at))).size).toBe(0);
    expect(current[0] ?? null).toBeNull();
    expect(result.entries).toEqual([finish, old]);
  });
  it("does not count repeated saving of the final ayah as another khatmah", () => {
    const result = appendReadingEntry([finish, old], { ...finish, id: "repeat" });
    expect(result.completed).toBe(false);
    expect(result.entries).toEqual([finish, old]);
  });
  it("counts only the new cycle even when it starts on the completion day", () => {
    expect(currentReadingEntries([next, finish, old])).toEqual([next]);
  });
  it("records a second completion after new reading and retains both histories", () => {
    const result = appendReadingEntry([next, finish, old], { ...finish, id: "second" });
    expect(result.completed).toBe(true);
    expect(result.entries.length).toBe(4);
    expect(currentReadingEntries(result.entries)).toEqual([]);
  });
  it("preserves existing followup before any completion", () => {
    expect(currentReadingEntries([old])).toEqual([old]);
  });
  it("excludes a manual new-cycle marker from the saves and days", () => {
    expect(currentReadingEntries([{ ...next, ayah: 1, note: "بداية ختمة جديدة" }, old])).toEqual([]);
  });
});