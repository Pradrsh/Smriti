import fs from "node:fs";
import path from "node:path";
import { AttackSchema, type Attack, type CasualtyCount } from "./schema";

const ATTACKS_DIR = path.join(process.cwd(), "src", "data", "attacks");

let cachedAttacks: Attack[] | null = null;

export function getAllAttacks(): Attack[] {
  if (cachedAttacks && process.env.NODE_ENV === "production") {
    return cachedAttacks;
  }

  if (!fs.existsSync(ATTACKS_DIR)) {
    return [];
  }

  const files = fs
    .readdirSync(ATTACKS_DIR)
    .filter((file) => file.endsWith(".json"))
    .sort();

  const attacks: Attack[] = files.map((file) => {
    const filePath = path.join(ATTACKS_DIR, file);
    const raw = fs.readFileSync(filePath, "utf-8");
    const parsed = JSON.parse(raw);
    const result = AttackSchema.safeParse(parsed);
    if (!result.success) {
      throw new Error(
        `Invalid attack JSON in ${file}: ${JSON.stringify(result.error.format())}`
      );
    }
    return result.data;
  });

  // Sort newest first by default
  attacks.sort((a, b) => b.date.localeCompare(a.date));
  cachedAttacks = attacks;
  return attacks;
}

export function getAttackBySlug(slug: string): Attack | undefined {
  return getAllAttacks().find((a) => a.slug === slug);
}

export function getAdjacentAttacks(slug: string): {
  prev: Attack | null;
  next: Attack | null;
} {
  const sortedAsc = [...getAllAttacks()].sort((a, b) =>
    a.date.localeCompare(b.date)
  );
  const idx = sortedAsc.findIndex((a) => a.slug === slug);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? sortedAsc[idx - 1] : null,
    next: idx < sortedAsc.length - 1 ? sortedAsc[idx + 1] : null,
  };
}

export function formatCasualtyCount(count?: CasualtyCount): string {
  if (!count) return "—";
  if (count.exact !== undefined) return count.exact.toLocaleString("en-IN");
  if (count.min !== undefined && count.max !== undefined) {
    return `${count.min.toLocaleString("en-IN")}–${count.max.toLocaleString("en-IN")}`;
  }
  return "—";
}

export function getTotalDeathsNumber(attack: Attack): number {
  const { totalVictimsKilled, civilians, securityPersonnel } = attack.casualties;
  if (totalVictimsKilled) {
    return totalVictimsKilled.exact ?? totalVictimsKilled.min ?? 0;
  }
  const civ = civilians ? (civilians.exact ?? civilians.min ?? 0) : 0;
  const sec = securityPersonnel
    ? (securityPersonnel.exact ?? securityPersonnel.min ?? 0)
    : 0;
  return civ + sec;
}

export function getTotalDeathsDisplay(attack: Attack): string {
  const { totalVictimsKilled, civilians, securityPersonnel } = attack.casualties;
  if (totalVictimsKilled) {
    return formatCasualtyCount(totalVictimsKilled);
  }
  if (civilians || securityPersonnel) {
    const min =
      (civilians?.exact ?? civilians?.min ?? 0) +
      (securityPersonnel?.exact ?? securityPersonnel?.min ?? 0);
    const max =
      (civilians?.exact ?? civilians?.max ?? 0) +
      (securityPersonnel?.exact ?? securityPersonnel?.max ?? 0);
    if (min === max) return min.toLocaleString("en-IN");
    return `${min.toLocaleString("en-IN")}–${max.toLocaleString("en-IN")}`;
  }
  return "—";
}

export function getArchiveStats() {
  const attacks = getAllAttacks();
  const verifiedCount = attacks.filter((a) => a.verified).length;
  const totalDeaths = attacks.reduce((sum, a) => sum + getTotalDeathsNumber(a), 0);
  const states = new Set(attacks.map((a) => a.location.state.en));
  return {
    totalIncidents: attacks.length,
    verifiedCount,
    totalDeaths,
    statesCount: states.size,
  };
}
