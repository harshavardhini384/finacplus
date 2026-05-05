import fs from "node:fs";
import path from "node:path";

export function writeBookDetails(filePath: string, title: string, author: string, publisher: string): void {
  const dirPath = path.dirname(filePath);
  fs.mkdirSync(dirPath, { recursive: true });

  const content = `Title: ${title}\nAuthor: ${author}\nPublisher: ${publisher}\n`;
  fs.writeFileSync(filePath, content, "utf-8");
}
