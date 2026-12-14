// Lộ trình Frontend (ROADMAP: giai đoạn → chặng → topic id), dựng từ https://roadmap.sh/frontend (frontend.json, 37 topic + 83 subtopic).
// Quy ước map:
//   - roadmap.sh "topic"    → chặng (part) hoặc topic tổng quan đầu chặng
//   - roadmap.sh "subtopic" → topic (1 trang /#/t/<id>)
//   - "Personal Recommendation" → chặng chính; "Alternative Option" → chặng "Đào sâu: …" (optional: true)
//   - Title trùng ở nhiều nhánh (Next.js, Astro, Nuxt.js, Flutter…) → tách id theo ngữ cảnh (ssr-/ssg-/desktop-/mobile-)
// Tiêu đề hiển thị của từng topic nằm trong content/topics/fe/<id>.js (field title).

window.ROADMAP = [
  { id: "s1", title: "Nền móng Web", goal: "Học xong bạn giải thích được trình duyệt lấy và vẽ một trang thế nào, viết được trang tĩnh bằng HTML/CSS/JS, quản lý code bằng Git và cài package bằng npm.",
    parts: [
      { id: "s1.internet", title: "Internet", topics: ["internet", "how-internet-works", "what-is-http", "what-is-domain-name", "what-is-hosting", "dns", "browsers"] },
      { id: "s1.core", title: "HTML, CSS & JavaScript", topics: ["html", "css", "javascript"] },
      { id: "s1.vcs", title: "Version Control & Hosting", topics: ["version-control", "git", "vcs-hosting", "github"] },
      { id: "s1.vcs-alt", title: "Đào sâu: VCS Hosting khác", optional: true, topics: ["gitlab"] },
      { id: "s1.pkg", title: "Package Managers", topics: ["package-managers", "npm"] },
      { id: "s1.pkg-alt", title: "Đào sâu: Package Manager khác", optional: true, topics: ["yarn", "pnpm", "bun"] },
    ] },
  { id: "s2", title: "Framework & CSS Framework", goal: "Học xong bạn dựng được app nhiều component bằng React và style nhanh bằng Tailwind, biết khi nào chọn framework khác.",
    parts: [
      { id: "s2.framework", title: "Learn a Framework", topics: ["learn-a-framework", "react"] },
      { id: "s2.framework-alt", title: "Đào sâu: Framework khác", optional: true, topics: ["vue", "angular", "svelte", "solid-js"] },
      { id: "s2.cssfw", title: "CSS Frameworks", topics: ["css-frameworks", "tailwind"] },
    ] },
  { id: "ai", title: "AI trong phát triển", goal: "Học xong bạn hiểu LLM chạy thế nào, dùng AI để code, review, refactor, viết docs, và gắn được model AI vào sản phẩm.",
    parts: [
      { id: "ai.basics", title: "Learn the Basics", topics: ["ai-learn-the-basics", "how-llms-work", "ai-vs-traditional-coding"] },
      { id: "ai.apply", title: "Ứng dụng AI khi code", topics: ["ai-applications", "ai-code-reviews", "ai-refactoring", "ai-docs-generation"] },
      { id: "ai.tools", title: "AI Assisted Coding", topics: ["ai-assisted-coding", "claude-code"] },
      { id: "ai.tools-alt", title: "Đào sâu: công cụ AI khác", optional: true, topics: ["cursor", "copilot", "antigravity"] },
      { id: "ai.agentic", title: "Prompt, Agent & MCP", topics: ["prompting-techniques", "agents", "mcp", "skills"] },
      { id: "ai.impl", title: "Implementing AI", topics: ["implementing-ai", "gemini", "openai", "anthropic"] },
    ] },
  { id: "s3", title: "Tooling & chất lượng code", goal: "Học xong bạn cấu hình được bundler, linter, formatter, type checker và viết được unit test lẫn E2E test.",
    parts: [
      { id: "s3.bundler", title: "Module Bundlers", topics: ["module-bundlers", "vite", "esbuild"] },
      { id: "s3.bundler-alt", title: "Đào sâu: Bundler khác", optional: true, topics: ["swc", "rollup", "rolldown", "parcel"] },
      { id: "s3.lint", title: "Linters & Formatters", topics: ["linters-formatters", "eslint", "prettier"] },
      { id: "s3.lint-alt", title: "Đào sâu: Linter khác", optional: true, topics: ["biome"] },
      { id: "s3.types", title: "Type Checkers", topics: ["type-checkers", "typescript"] },
      { id: "s3.testing", title: "Testing", topics: ["testing", "vitest", "playwright"] },
      { id: "s3.testing-alt", title: "Đào sâu: Test tool khác", optional: true, topics: ["jest", "cypress"] },
    ] },
  { id: "s4", title: "Web API, Auth & Bảo mật", goal: "Học xong bạn dùng đúng Web API của trình duyệt, chọn chiến lược đăng nhập và chặn được các lỗ hổng web phổ biến.",
    parts: [
      { id: "s4.apis", title: "Web APIs", topics: ["web-apis"] },
      { id: "s4.auth", title: "Auth Strategies", topics: ["auth-strategies"] },
      { id: "s4.security", title: "Web Security", topics: ["web-security", "cors", "https", "csp", "owasp-risks"] },
    ] },
  { id: "s5", title: "Rendering & Deploy", goal: "Học xong bạn chọn được CSR, SSR hay SSG cho từng trang, dùng meta-framework tương ứng và deploy lên hosting phù hợp.",
    parts: [
      { id: "s5.ssr", title: "SSR", topics: ["ssr", "ssr-nextjs", "ssr-tanstack-start", "ssr-astro"] },
      { id: "s5.ssr-alt", title: "Đào sâu: SSR theo hệ sinh thái khác", optional: true, topics: ["ssr-react-router", "ssr-nuxt", "ssr-sveltekit", "ssr-angular"] },
      { id: "s5.ssg", title: "SSG", topics: ["ssg", "ssg-astro"] },
      { id: "s5.ssg-alt", title: "Đào sâu: SSG khác", optional: true, topics: ["ssg-nextjs", "ssg-vuepress", "ssg-eleventy", "ssg-nuxt"] },
      { id: "s5.deploy", title: "Deployment", topics: ["deployment", "github-pages", "cloudflare"] },
      { id: "s5.deploy-alt", title: "Đào sâu: Hosting khác", optional: true, topics: ["vercel", "netlify", "railway", "render"] },
    ] },
  { id: "s6", title: "Hiệu năng & kiến trúc UI", goal: "Học xong bạn đo và tối ưu được tốc độ trang, làm UI dùng được cho mọi người, dựng design system, web component và lấy dữ liệu qua GraphQL.",
    parts: [
      { id: "s6.perf", title: "Performance", topics: ["performance", "lighthouse", "devtools-usage", "service-workers", "cache-control", "streamed-responses"] },
      { id: "s6.a11y", title: "Accessibility", topics: ["accessibility"] },
      { id: "s6.ds", title: "Design Systems", topics: ["design-systems"] },
      { id: "s6.wc", title: "Web Components", topics: ["web-components", "html-templates", "custom-elements", "shadow-dom"] },
      { id: "s6.graphql", title: "GraphQL", topics: ["graphql", "apollo"] },
      { id: "s6.graphql-alt", title: "Đào sâu: GraphQL client khác", optional: true, topics: ["relay-modern"] },
    ] },
  { id: "s7", title: "Ngoài trình duyệt", goal: "Học xong bạn biến web app thành PWA, app desktop hoặc app mobile và chọn đúng công nghệ cho từng nền tảng.",
    parts: [
      { id: "s7.pwa", title: "PWAs", topics: ["pwas"] },
      { id: "s7.desktop", title: "Desktop Apps", topics: ["desktop-apps", "electron", "tauri"] },
      { id: "s7.desktop-alt", title: "Đào sâu: Desktop khác", optional: true, topics: ["desktop-flutter"] },
      { id: "s7.mobile", title: "Mobile Apps", topics: ["mobile-apps", "react-native"] },
      { id: "s7.mobile-alt", title: "Đào sâu: Mobile khác", optional: true, topics: ["mobile-flutter", "ionic"] },
    ] },
];

/* Bảng "Nguồn & phạm vi" ở trang chủ: cách map roadmap.sh vào site này */
window.SOURCE_MAP = [
  ["Topic (ô vàng)", "Chặng, kèm một bài tổng quan cùng tên ở đầu chặng"],
  ["Subtopic — Personal Recommendation", "Bài trong chặng chính"],
  ["Subtopic — Alternative Option", "Bài trong chặng “Đào sâu: …” (tuỳ chọn)"],
  ["Subtopic — Order not strict", "Bài trong chặng chính, thứ tự học tuỳ ý (Web Components)"],
  ["Tên trùng ở nhiều nhánh (Next.js, Astro, Nuxt.js, Flutter)", "Tách bài theo ngữ cảnh: SSR / SSG, Desktop / Mobile"],
];
