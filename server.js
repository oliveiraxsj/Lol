require("dotenv").config();

const express = require("express");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const Database = require("better-sqlite3");
const crypto = require("node:crypto");

const app = express();
const PORT = Number(process.env.PORT || 3000);
const ADMIN_TOKEN = process.env.ADMIN_TOKEN;
const DB_PATH = process.env.DB_PATH || "./data/keys.sqlite";
const KEY_TTL_MS = 24 * 60 * 60 * 1000;

if (!ADMIN_TOKEN || ADMIN_TOKEN.length < 32) {
  throw new Error("Defina ADMIN_TOKEN com pelo menos 32 caracteres aleatorios.");
}

const fs = require("node:fs");
const path = require("node:path");
fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });

const db = new Database(DB_PATH);
db.pragma("journal_mode = WAL");
db.pragma("foreign_keys = ON");

db.exec(`
  CREATE TABLE IF NOT EXISTS keys (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    key_hash TEXT NOT NULL UNIQUE,
    label TEXT,
    created_at INTEGER NOT NULL,
    activated_at INTEGER,
    expires_at INTEGER,
    bound_user_id TEXT,
    revoked_at INTEGER
  );
  CREATE INDEX IF NOT EXISTS idx_keys_hash ON keys(key_hash);
  CREATE INDEX IF NOT EXISTS idx_keys_user ON keys(bound_user_id);
`);

app.use(helmet());
app.use(express.json({ limit: "10kb" }));

const validateLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 12,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { valid: false, error: "Muitas tentativas. Aguarde um minuto." }
});

const adminLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 30,
  standardHeaders: "draft-7",
  legacyHeaders: false
});

function hashKey(key) {
  return crypto.createHash("sha256").update(key, "utf8").digest("hex");
}

function makeKey() {
  // Exibe uma Key em grupos para facilitar copiar/digitar.
  const raw = crypto.randomBytes(18).toString("hex").toUpperCase();
  return "HOLLOW-" + raw.match(/.{1,6}/g).join("-");
}

function requireAdmin(req, res, next) {
  const header = req.get("authorization") || "";
  const supplied = header.startsWith("Bearer ") ? header.slice(7) : "";
  const a = Buffer.from(supplied);
  const b = Buffer.from(ADMIN_TOKEN);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return res.status(401).json({ error: "Não autorizado." });
  }
  next();
}

app.get("/health", (_req, res) => {
  res.json({ ok: true, service: "Hollow Hub Key API" });
});

// A validade de 24 horas começa na primeira ativação.
// A primeira conta Roblox que ativar a Key fica vinculada a ela.
app.post("/v1/keys/validate", validateLimiter, (req, res) => {
  const key = typeof req.body?.key === "string" ? req.body.key.trim().toUpperCase() : "";
  const userId = String(req.body?.userId ?? "").trim();

  if (!/^HOLLOW-[A-F0-9]{6}(?:-[A-F0-9]{6}){2}$/.test(key)) {
    return res.status(400).json({ valid: false, error: "Formato de Key inválido." });
  }
  if (!/^[0-9]{1,20}$/.test(userId)) {
    return res.status(400).json({ valid: false, error: "UserId inválido." });
  }

  const row = db.prepare("SELECT * FROM keys WHERE key_hash = ?").get(hashKey(key));
  if (!row) return res.status(404).json({ valid: false, error: "Key não encontrada." });
  if (row.revoked_at) return res.status(403).json({ valid: false, error: "Key revogada." });

  const now = Date.now();

  if (row.bound_user_id && row.bound_user_id !== userId) {
    return res.status(403).json({ valid: false, error: "Esta Key já está vinculada a outra conta." });
  }

  if (row.expires_at && now >= row.expires_at) {
    return res.status(403).json({ valid: false, error: "Key expirada. Gere uma nova Key." });
  }

  if (!row.activated_at) {
    const expiresAt = now + KEY_TTL_MS;
    db.prepare(`
      UPDATE keys
      SET activated_at = ?, expires_at = ?, bound_user_id = ?
      WHERE id = ? AND activated_at IS NULL AND revoked_at IS NULL
    `).run(now, expiresAt, userId, row.id);
  }

  const updated = db.prepare("SELECT activated_at, expires_at, bound_user_id FROM keys WHERE id = ?").get(row.id);
  if (updated.bound_user_id !== userId) {
    return res.status(409).json({ valid: false, error: "Não foi possível vincular esta Key." });
  }
  if (Date.now() >= updated.expires_at) {
    return res.status(403).json({ valid: false, error: "Key expirada." });
  }

  return res.json({
    valid: true,
    message: "Key válida.",
    boundUserId: updated.bound_user_id,
    activatedAt: new Date(updated.activated_at).toISOString(),
    expiresAt: new Date(updated.expires_at).toISOString()
  });
});

// Cria uma ou mais Keys. A Key completa é mostrada somente nesta resposta.
// Guarde-a: o banco armazena apenas o hash.
app.post("/admin/keys", adminLimiter, requireAdmin, (req, res) => {
  const quantity = Number(req.body?.quantity ?? 1);
  const label = typeof req.body?.label === "string" ? req.body.label.slice(0, 80) : null;

  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 100) {
    return res.status(400).json({ error: "quantity deve ser um inteiro entre 1 e 100." });
  }

  const insert = db.prepare(`
    INSERT INTO keys (key_hash, label, created_at)
    VALUES (?, ?, ?)
  `);

  const created = [];
  const transaction = db.transaction(() => {
    for (let i = 0; i < quantity; i++) {
      const key = makeKey();
      insert.run(hashKey(key), label, Date.now());
      created.push(key);
    }
  });
  transaction();

  res.status(201).json({
    created: created.length,
    validity: "24 horas a partir da primeira ativação",
    usage: "individual; vinculada ao primeiro UserId Roblox que ativar",
    keys: created
  });
});

// Lista metadados; nunca retorna as Keys em texto puro.
app.get("/admin/keys", adminLimiter, requireAdmin, (_req, res) => {
  const rows = db.prepare(`
    SELECT id, label, created_at, activated_at, expires_at,
           bound_user_id, revoked_at
    FROM keys ORDER BY id DESC LIMIT 500
  `).all();

  res.json(rows.map(row => ({
    id: row.id,
    label: row.label,
    createdAt: row.created_at ? new Date(row.created_at).toISOString() : null,
    activatedAt: row.activated_at ? new Date(row.activated_at).toISOString() : null,
    expiresAt: row.expires_at ? new Date(row.expires_at).toISOString() : null,
    boundUserId: row.bound_user_id,
    revoked: Boolean(row.revoked_at),
    revokedAt: row.revoked_at ? new Date(row.revoked_at).toISOString() : null
  })));
});

// Revoga uma Key pelo ID retornado na listagem.
app.delete("/admin/keys/:id", adminLimiter, requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({ error: "ID inválido." });
  }

  const result = db.prepare(`
    UPDATE keys SET revoked_at = ?
    WHERE id = ? AND revoked_at IS NULL
  `).run(Date.now(), id);

  if (!result.changes) {
    return res.status(404).json({ error: "Key não encontrada ou já revogada." });
  }
  res.json({ ok: true, revokedId: id });
});

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: "Erro interno da API." });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Hollow Hub Key API ouvindo na porta ${PORT}`);
});
