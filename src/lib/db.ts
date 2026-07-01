import { promises as fs } from "fs";
import path from "path";
import { Database, Lead } from "./types";

const dbPath =
  process.env.DATA_FILE_PATH ||
  (process.env.VERCEL ? path.join("/tmp", "packaging-mvp-db.json") : path.join(process.cwd(), "data", "db.json"));

async function ensureDb() {
  await fs.mkdir(path.dirname(dbPath), { recursive: true });
  try {
    await fs.access(dbPath);
  } catch {
    const initial: Database = { leads: [] };
    await fs.writeFile(dbPath, JSON.stringify(initial, null, 2), "utf8");
  }
}

export async function readDb(): Promise<Database> {
  await ensureDb();
  const raw = await fs.readFile(dbPath, "utf8");
  return JSON.parse(raw) as Database;
}

export async function writeDb(db: Database) {
  await ensureDb();
  await fs.writeFile(dbPath, JSON.stringify(db, null, 2), "utf8");
}

export async function listLeads() {
  const db = await readDb();
  return db.leads.sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
}

export async function getLead(id: string) {
  const db = await readDb();
  return db.leads.find((lead) => lead.id === id) ?? null;
}

export async function createLead(lead: Lead) {
  const db = await readDb();
  db.leads.unshift(lead);
  await writeDb(db);
  return lead;
}

export async function updateLead(id: string, updater: (lead: Lead) => Lead) {
  const db = await readDb();
  const index = db.leads.findIndex((lead) => lead.id === id);
  if (index === -1) return null;

  const updated = updater({
    ...db.leads[index],
    updatedAt: new Date().toISOString()
  });
  db.leads[index] = updated;
  await writeDb(db);
  return updated;
}

export async function updateImageGeneration(imageId: string, updates: Partial<Lead["imageGenerations"][number]>) {
  const db = await readDb();
  let updatedLead: Lead | null = null;

  db.leads = db.leads.map((lead) => {
    const imageIndex = lead.imageGenerations.findIndex((image) => image.id === imageId);
    if (imageIndex === -1) return lead;

    const nextLead = {
      ...lead,
      updatedAt: new Date().toISOString(),
      imageGenerations: lead.imageGenerations.map((image) =>
        image.id === imageId ? { ...image, ...updates } : image
      )
    };
    updatedLead = nextLead;
    return nextLead;
  });

  await writeDb(db);
  return updatedLead;
}
