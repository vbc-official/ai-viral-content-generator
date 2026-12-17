#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
