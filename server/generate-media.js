import dotenv from "dotenv";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { v2 as cloudinary } from "cloudinary";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, ".env") });

const COUNT = 100;
const TAG = process.env.CLOUDINARY_TAG || "birthday";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

const SQUARE = { width: 300, height: 300, crop: "fill", gravity: "auto", quality: "auto" };
const VIDEO_SQUARE = { width: 300, height: 300, crop: "fill", gravity: "center", quality: "auto" };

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
    url: cloudinary.url(r.public_id, { ...VIDEO_SQUARE, version: r.version, resource_type: "video", format: "mp4", video_codec: "h264" }),
    poster: cloudinary.url(r.public_id, { ...VIDEO_SQUARE, version: r.version, resource_type: "video", format: "jpg" }),
    full: cloudinary.url(r.public_id, { version: r.version, resource_type: "video", format: "mp4", width: 1000, crop: "limit", quality: "auto", video_codec: "h264" }),
  })),
].sort((a, b) => a.id.localeCompare(b.id));

if (items.length === 0) {
  console.error(`ไม่เจอไฟล์ที่ติด tag "${TAG}"`);
  process.exit(1);
}

const media = Array.from({ length: COUNT }, (_, i) => items[i % items.length]);
const out = path.join(__dirname, "../client/public/media.json");
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, JSON.stringify({ media }));
console.log(`สร้าง media.json สำเร็จ (${items.length} ไฟล์ → ${COUNT} ช่อง)`);