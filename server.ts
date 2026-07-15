import express from "express";
import path from "path";
import multer from "multer";
import cors from "cors";
import { createServer as createViteServer } from "vite";
import fs from "fs";
import Database from "better-sqlite3";

const app = express();
const PORT = 3000;

// Initialize Database
const dbPath = path.join(process.cwd(), "database.sqlite");
const db = new Database(dbPath);

db.exec(`
  CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    reference TEXT,
    category TEXT,
    price REAL,
    image_url TEXT,
    page INTEGER,
    description TEXT
  );
  
  CREATE TABLE IF NOT EXISTS posts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    type TEXT,
    image_url TEXT,
    caption TEXT,
    hashtags TEXT,
    status TEXT DEFAULT 'pending',
    scheduled_time TEXT
  );
`);

// Middleware
app.use(cors());
app.use(express.json());

// Set up storage for uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const dir = path.join(process.cwd(), 'uploads');
    if (!fs.existsSync(dir)){
        fs.mkdirSync(dir);
    }
    cb(null, dir)
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname)
  }
})
const upload = multer({ storage: storage })

// --- API ENDPOINTS ---

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.post("/api/upload-catalog", upload.single('catalog'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: "No file uploaded" });
  }
  // Simulate extraction
  res.json({ 
    message: "Catálogo recebido e em processamento.", 
    file: req.file.filename,
    pages_extracted: 10,
    status: "processing"
  });
});

app.post("/api/enhance-images", (req, res) => {
  const { aiModel, prompt } = req.body;
  // Simulate AI enhancement
  res.json({
    message: `Iniciando aprimoramento de imagens usando ${aiModel}...`,
    status: "processing"
  });
});

app.get("/api/products", (req, res) => {
  const products = db.prepare('SELECT * FROM products').all();
  res.json(products);
});

app.post("/api/generate-content", (req, res) => {
  // Simulate content generation
  res.json({
    message: "Conteúdo gerado com sucesso.",
    posts_created: 5
  });
});

app.get("/api/posts", (req, res) => {
  const posts = db.prepare('SELECT * FROM posts').all();
  res.json(posts);
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
