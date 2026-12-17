import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
  "slug": "ai-viral-content-generator",
  "title": "AI Viral Content Generator - Ideate high-shareability posts, carousels, and threads built on viral psychology | Sáng tạo ý tưởng bài đăng, carousel và chuỗi bài viết dễ lan truyền",
  "description": "Ideate high-shareability posts, carousels, and threads built on viral psychology. Sáng tạo ý tưởng bài đăng, carousel và chuỗi bài viết dễ lan truyền. Target: Creators, Social Managers / Nhà sáng tạo, Quản trị Fanpage.",
  "prompts": [
    "English:",
    "Brainstorming viral post angles, contrarian takes, or educational listicles for Facebook, Instagram, LinkedIn, Threads, or X",
    "Structuring slide-by-slide carousel scripts with hook slides, tension-building body slides, and save-worthy summaries"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
