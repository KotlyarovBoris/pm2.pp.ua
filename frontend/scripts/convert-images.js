import sharp from "sharp";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

// Определяем __dirname для ES-модулей
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(process.cwd()); // корень вашего проекта

// Настройки
const IMAGE_DIR = path.join(PROJECT_ROOT, "public/assets");
const EXCLUDED_PATHS = [
  path.join(IMAGE_DIR, "15Puzzle/icon.png"),
  path.join(IMAGE_DIR, "blue-potato"),
  path.join(IMAGE_DIR, "speedometr"),
  // path.join(PROJECT_ROOT, "public/images/backgrounds/banner.jpg"),
  // Добавьте другие полные пути
];

console.log(PROJECT_ROOT, EXCLUDED_PATHS);
// process.exit(0);

// Асинхронная функция конвертации
async function convertImages(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);

    if (stat.isDirectory()) {
      await convertImages(filePath); // рекурсивно обрабатываем подпапки
      continue;
    }

    // Проверка на исключение по полному пути
    if (EXCLUDED_PATHS.includes(filePath)) {
      console.log(`⏭️ Пропускаем (исключение): ${filePath}`);
      continue;
    }

    const ext = path.extname(file).toLowerCase();
    if (![".png", ".jpg", ".jpeg"].includes(ext)) continue;

    const outputPath = filePath.replace(/\.[^.]+$/, ".webp");
    console.log(`🔄 Конвертируем: ${filePath}`);
    await sharp(filePath).webp({ quality: 80 }).toFile(outputPath);
    console.log(`✅ Сохранён: ${outputPath}`);
  }
}

// Запуск
(async () => {
  try {
    console.log(`📁 Обрабатываем папку: ${IMAGE_DIR}`);
    await convertImages(IMAGE_DIR);
    console.log("🎉 Готово!");
  } catch (err) {
    console.error("❌ Ошибка:", err);
    process.exit(1);
  }
})();
