import "dotenv/config";
import express from "express";
import cors from "cors";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { v2 as cloudinary } from "cloudinary";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.join(__dirname, "../client/dist");
const COUNT = 100;
const CACHE_MS = 30 * 60 * 1000;
const TAG = process.env.CLOUDINARY_TAG || "birthday";
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

let cache = { at: 0, media: [] };

const SQUARE = { width: 300, height: 300, crop: "fill", gravity: "auto", quality: "auto" };
const VIDEO_SQUARE = { width: 300, height: 300, crop: "fill", gravity: "center", quality: "auto" };

async function loadMedia() {
  if (Date.now() - cache.at < CACHE_MS && cache.media.length) return cache.media;

  // ดึงรูปและวิดีโอที่ติด tag พร้อมกัน
  const [imgs, vids] = await Promise.all([
    cloudinary.api.resources_by_tag(TAG, { resource_type: "image", max_results: COUNT }),
    cloudinary.api.resources_by_tag(TAG, { resource_type: "video", max_results: COUNT }),
  ]);

  const items = [
    ...imgs.resources.map((r) => ({
      id: r.public_id,
      type: "image",
      url: cloudinary.url(r.public_id, { ...SQUARE, version: r.version, fetch_format: "auto" }),
      full: cloudinary.url(r.public_id, { version: r.version, width: 1200, crop: "limit", quality: "auto", fetch_format: "auto" }),
    })),
    ...vids.resources.map((r) => ({
      id: r.public_id,
      type: "video",
      url: cloudinary.url(r.public_id, { ...VIDEO_SQUARE, version: r.version, resource_type: "video", format: "mp4" }),
      poster: cloudinary.url(r.public_id, { ...VIDEO_SQUARE, version: r.version, resource_type: "video", format: "jpg" }),
      full: cloudinary.url(r.public_id, { version: r.version, resource_type: "video", format: "mp4", width: 1000, crop: "limit", quality: "auto", video_codec: "h264" }),
    })),
  ].sort((a, b) => a.id.localeCompare(b.id));

  if (items.length === 0) return [];

  // ถ้ามีน้อยกว่า 100 ชิ้น จะวนซ้ำให้ครบ
  const media = Array.from({ length: COUNT }, (_, i) => items[i % items.length]);
  cache = { at: Date.now(), media };
  return media;
}

const app = express();
app.use(cors());

app.get("/api/photos", async (_req, res) => {
  try {
    res.json({ media: await loadMedia() });
  } catch (err) {
    console.error("Cloudinary error:", err.message || err);
    res.status(500).json({ media: [], error: "โหลดรูปจาก Cloudinary ไม่สำเร็จ" });
  }
});

if (fs.existsSync(DIST)) {
  app.use(express.static(DIST));
  app.get("*", (_req, res) => res.sendFile(path.join(DIST, "index.html")));
}

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Server running: http://localhost:${PORT}`));