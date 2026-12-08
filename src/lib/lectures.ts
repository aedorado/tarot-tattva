import fs from 'fs';
import path from 'path';

export interface Lecture {
  id: string;
  title: string;
  filename: string;
  content: string;
}

export function getAllLectures(): Lecture[] {
  try {
    const notesDir = path.join(process.cwd(), 'notes');
    if (!fs.existsSync(notesDir)) return [];

    const files = fs.readdirSync(notesDir).filter((f) => f.endsWith('.md'));
    const lectures: Lecture[] = [];

    for (const file of files) {
      const filePath = path.join(notesDir, file);
      const rawContent = fs.readFileSync(filePath, 'utf-8');
      const content = rawContent.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n*/, '');

      // Extract title from first Markdown heading (# Title)
      const headingMatch = content.match(/^#\s+(.+)$/m);
      const title = headingMatch?.[1]?.trim() || file.replace(/\.md$/, '');

      lectures.push({
        id: file.replace(/\.md$/, ''),
        title,
        filename: file,
        content
      });
    }

    return lectures.sort((a, b) => a.id.localeCompare(b.id));
  } catch (err) {
    console.error('Error reading lectures:', err);
    return [];
  }
}
