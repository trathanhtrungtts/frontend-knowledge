# FORMAT — quy ước nội dung Frontend Pool

Đọc file này **trước mỗi lần viết hoặc sửa một topic**. Nó rút từ site mẫu
[backend-knowledge](https://dinhson143.github.io/backend-knowledge/) (mã nguồn: `CLAUDE.md`, `docs/content-system.md`,
`content/_TEMPLATE.js`, `docs/writing-slim.md`, `docs/writing-flow.md`, `docs/terminology.md` và cách `app.js` render),
áp vào dự án Frontend. Bài mẫu chuẩn để so: topic `auth` của site gốc (`content/topics/sd/auth.js`).

Cuối file có **checklist trước khi xong một topic** — đi hết checklist, không bỏ mục nào.

---

## 1. Bố cục dự án

```text
index.html                   một <script>: content/manifest.js
content/manifest.js          registry BK (topic/problem/sim/track/section, trùng id thì throw) + danh sách FILES
content/glossary.js          GLOSSARY — từ viết tắt, app.js tự gắn tooltip
content/tracks.js            BK.track("fe") + BK.section("fe-<stage id>")
content/topics/fe/<id>.js    mỗi topic một file, tên file = id
content/problems/<id>.js     (chưa có) mỗi bài luyện một file
content/sims/<id>.js         (chưa có) kịch bản mô phỏng
content/svg/<tên>.svg        (chưa có) sơ đồ tĩnh cho `diagrams`
content/roadmap.js           ROADMAP (giai đoạn → chặng → topic id) + SOURCE_MAP
engine/diagrams.js           window.mountSim — engine mô phỏng, giữ nguyên bản gốc
app.js                       router + render, KHÔNG chứa nội dung
```

- Không build, không package.json. Chạy: `python -m http.server 8765 --directory D:/frontend-pool` rồi mở http://localhost:8765.
- **Thêm topic** = tạo `content/topics/fe/<id>.js` + thêm 1 dòng vào `FILES` trong `content/manifest.js` + thêm id vào một chặng trong `content/roadmap.js`. Không sửa `app.js` hay `index.html`.
- **Id là hợp đồng**: id nằm trong URL `#/t/<id>` và tiến độ `localStorage` `ip.done`. Không đổi tên id đã có; chỉ thêm id mới.
- **Title giữ đúng nhãn roadmap.sh** (ví dụ "Auth Strategies", không đổi thành "Authentication Strategies"). Muốn tìm được bằng tên đầy đủ thì viết tên đầy đủ trong `tldr`.

---

## 2. Trang topic hiển thị gì, theo thứ tự nào

`app.js › viewTopic` render cố định thứ tự dưới đây. Mục nào thiếu dữ liệu thì tự ẩn (trừ "Kiến thức cốt lõi").
Các mục được đánh số 1, 2, 3… theo thứ tự xuất hiện; trang có ≥ 4 mục thì hiện thanh "Trên trang này".

| # | Khối trên trang | Trường dữ liệu | Ghi chú |
|---|---|---|---|
| – | Crumb "Giai đoạn N: … / Chặng, bài x/y" | lấy từ `roadmap.js` | tự sinh |
| – | `h1` | `title` | |
| – | "**Làm được:** …" | `goal` | tuỳ chọn |
| – | "Cần trước:" + chip | `needs` | tuỳ chọn |
| – | Panel **Nói trong 30 giây** | `tldr: { t, why? }` | **bắt buộc** |
| 1 | **Vì sao cần biết** (3 panel: Vấn đề / Ý tưởng / Đánh đổi) | `story: { problem, idea, tradeoff }` | tuỳ chọn, có thì đủ cả 3 |
| 2 | **Hình dung** | `diagrams: [{ src, caption, source? }]` | tuỳ chọn |
| 3 | **Kiến thức cốt lõi** (+ nút "Giải thích Vì sao") | `table` → `points` → `table2` (gập, tiêu đề `table2Title`) → `sections[]` | luôn hiện |
| 4 | **Mô phỏng tương tác** | sim nào có `topics` chứa id này | tự sinh từ `content/sims/` |
| 5 | **Mẹo khi phỏng vấn** | `tips` | tuỳ chọn |
| 6 | **Tự kiểm tra** ("Trả lời thành tiếng trước…") | `cards: [[hỏi, đáp]]` | tuỳ chọn, đáp án gập |
| 7 | **Áp dụng** ("Dùng trong bài:", "Mô phỏng liên quan:") | problem có `topics` chứa id; `related` (id sim) | tự sinh |
| – | Khối **Tiếp theo** + nút "Đánh dấu đã nắm" + pager Bài trước/Bài sau | | tự sinh |
| – | **Nguồn tham khảo** `[n]` | mọi URL viết trong câu + `diagrams[].source` | tự sinh |

---

## 3. Khuôn một topic (đủ mọi trường)

```js
BK.topic({
  id: "auth-strategies",              // bắt buộc · chữ thường-gạch-ngang, = tên file
  track: "fe",                        // bắt buộc
  section: "fe-s4",                   // bắt buộc · "fe-" + id giai đoạn chứa topic
  title: "Auth Strategies",           // bắt buộc · ≤ 40 ký tự · đúng nhãn roadmap.sh
  goal: "Chọn …",                     // tuỳ chọn · ≤ 90 ký tự · bắt đầu bằng ĐỘNG TỪ · khác title
  needs: ["what-is-http"],            // tuỳ chọn · ≤ 3 topic id tiên quyết trực tiếp, không vòng
  tldr: { t: "…", why: "…" },         // bắt buộc · t 1–3 câu (≤ 35 từ) · why tuỳ chọn
  story: { problem: "…", idea: "…", tradeoff: "…" },   // mỗi trường 1 câu ≤ 25 từ
  diagrams: [{ src: "content/svg/x.svg", caption: "1 câu.", source: "https://…" }],
  table: { head: ["…", "…"], rows: [["…", "…"], { cells: ["…", "…"], why: "…" }] },
  points: ["…", { t: "**Tiêu đề** — thân.", why: "…", note: "…" }],   // ≤ 7 ý
  table2Title: "…",
  table2: { head: [], rows: [] },
  sections: [
    { title: "…", intro: "…", points: [], flow: true },          // danh sách / flow
    { title: "…", table: { head: [], rows: [] }, as: "flow", flow: true },  // bảng các bước
    { title: "…", code: { lang: "js", lines: ["…", ["dòng code", "chú thích"]] } },
  ],
  tips: ["…", { t: "…", why: "…" }],  // ≤ 2
  cards: [["Câu hỏi?", "Đáp án."]],   // ≤ 3
  related: ["sim-id"],                // tuỳ chọn · id sim
});
```

### Kiểu dữ liệu cơ bản
- **Một ý** (`tldr`, `points`, `tips`): chuỗi, hoặc `{ t, why }` khi có "Vì sao". Trong `points` của section còn có `note` (dòng ghi chú nhỏ).
- **Một dòng bảng**: mảng ô, hoặc `{ cells, why }`. `head` là mảng tiêu đề cột; cột đầu để `""` khi bảng so sánh (xem `auth.js` gốc).
- `why` hiện thành dòng "**Vì sao** …" ngay dưới ý/dòng, ẩn/hiện bằng nút "Giải thích Vì sao".

### Markup inline (chỉ 2 loại)
- `**đậm**` — tối đa 3 chỗ mỗi ý, chỉ cho từ khoá quyết định.
- `` `code` `` — tên hàm, header, giá trị, thuộc tính (`HttpOnly`, `401`, `localStorage`). Không đặt URL trong backtick.
- `t` có dạng `**Tiêu đề** — thân` thì app tách thành tiêu đề + thân (dùng cho `points` và flow).
- Tiền tố `"+ "` / `"! "` đầu ý: di sản site gốc, **không dùng** ở dự án này.

### Section — chọn layout bằng 1 câu hỏi: "bước sau có phụ thuộc bước trước không?"

| Layout | Khi nào | Dữ liệu |
|---|---|---|
| **Flow** (node đánh số) | Có thứ tự thật: luồng đăng nhập, vòng đời token, request đi qua các tầng | `points` + `flow: true` (≥ 2, ≤ 7 bước); bước có ≥ 4 thuộc tính thì `table` + `as: "flow"` + `flow: true` |
| **Bảng** | Ý ngang hàng để tra cứu: khái niệm, tham số, header | `table` thường |
| **Bảng so sánh** | Chọn A/B/C theo cùng tiêu chí | `table` thường, cột là phương án hoặc có cột "Hợp với" |
| **Danh sách** | Ý ngang hàng không chung tiêu chí: bẫy, ngoại lệ, nguyên lý | `points` không `flow` |

- Sắp theo mức độ (yếu → mạnh) **không** phải flow. "Ba loại…" là đếm, không phải trình tự.
- Thứ tự trong topic: **flow (cơ chế) → bảng so sánh (chọn cái nào) → danh sách (bẫy, câu hay hỏi)**.
- `table`/`table2` cấp topic không có tuỳ chọn flow; nội dung là các bước thì đưa vào `sections`.
- Code nhiều dòng: section có `code: { lang, lines }`, mỗi dòng là chuỗi hoặc `[dòng, chú thích]`, thụt lề bằng dấu cách thật.

---

## 4. Văn phong (writing-slim, D590/D660)

**Đủ nghĩa trước, gọn sau.** Site dùng để ôn nhanh: dòng chính cô đọng và tự đọc hiểu; chi tiết nằm ở "Vì sao".

1. **Dòng chính** (tldr, thân ý, ô bảng, tip, card) = kết luận hoặc định nghĩa, một ý một câu, câu đủ chủ–vị, câu chủ động. Không "như trên", "bảng dưới"; không mảnh câu.
2. **Dòng chính không chứa** lý do ("vì", "nên"), cơ chế, ví dụ, ngoại lệ, số liệu phụ. Những thứ đó vào `why`. **Giữ** điều kiện làm câu đúng ("chỉ khi `SameSite=None`").
3. **"Vì sao" nói về cơ chế**: "X xảy ra vì Y; nếu không có Y thì Z". Tự hỏi: "bỏ đi thì hỏng gì?". Thứ tự: cơ chế → điều kiện → hệ quả/ngoại lệ → số liệu. Không nhắc lại dòng chính. Không có gì thêm thì bỏ `why`.
4. Không từ đệm ("việc", "sự", "một cách", "nhằm"), không dạo đầu.
5. Không tách một mạch "nên / vì / nhưng" thành nhiều ý vụn.

### Trần độ dài (cảnh báo, không phải chỉ tiêu)

| Trường | Trần |
|---|---|
| `title` | ≤ 40 ký tự |
| `goal` | ≤ 90 ký tự, bắt đầu bằng động từ |
| `tldr.t` | ≤ 35 từ, ≤ 3 câu, ≤ 3 cụm đậm |
| `story.*` | 1 câu, ≤ 25 từ |
| Tiêu đề node (`**…**`) | ≤ 6 từ |
| Thân ý | ≤ 22 từ (ý không tiêu đề ≤ 25) |
| Ô bảng | ≤ 15 từ; ô mô tả 1–3 từ là "ô cụt" |
| `intro` | ≤ 30 từ |
| `why` | ≤ 5 câu, mỗi câu ≤ 35 từ |
| `points` | **≤ 7 ý** (cứng) |
| `tips` | **≤ 2** (cứng), ≤ 24 từ |
| `cards` | **≤ 3** (cứng); hỏi 1 dòng, đáp ≤ 30 từ |
| `diagrams[].caption` | 1 câu |

### Ký tự
- Tiếng Việt **đủ dấu**. Không emoji, không ★ ✓ ✗ ⚠.
- `→` chỉ cho luồng thật, tối đa 1 chuỗi mỗi câu. Không chuỗi "A · B · C".
- `—` tối đa 1 lần mỗi câu; ưu tiên dấu chấm hoặc hai chấm.

---

## 5. Thuật ngữ (terminology)

- **Key term giữ tiếng Anh** (từ người phỏng vấn nói và người học gõ tìm): session, token, cookie, JWT, OAuth 2.0, refresh token…
- Lần đầu xuất hiện trong topic (thường ở `tldr`): key term + giải nghĩa tiếng Việt **một lần**: "**Authentication** (xác thực: bạn là ai)".
- `title` của giai đoạn/chặng/topic dùng key term; tiếng Việt chỉ cho phần nối hoặc nhãn điều hướng ("Đào sâu", "Ứng dụng AI khi code").
- `goal` là câu tiếng Việt bắt đầu bằng động từ, khái niệm viết bằng key term.
- **Từ viết tắt** (CSRF, XSS, JWT, OIDC, PKCE…) thêm vào `content/glossary.js` (`[viết tắt, tên đầy đủ, nghĩa, ví dụ?]`), không giải thích lại trong từng topic. App tự gắn tooltip.

---

## 6. Nguồn và chú thích `[n]`

- Sự thật, con số, hành vi lấy từ **tài liệu chính thức** (MDN, RFC, OWASP, spec, docs của framework). Ghi URL **ngay trong câu**; không có trường `src` riêng. Không ghi giá tiền.
- App bỏ URL khỏi câu, đặt `[n]` vào chỗ đó, gom vào "Nguồn tham khảo" cuối trang. Viết sao cho câu còn trôi khi URL biến mất:
  - Tốt: `… bị chặn (https://…).` · `(RFC 6265 §4.1 — https://…)` · `Nguồn: https://… · https://…` ở cuối câu.
  - Tránh: "xem https://… để biết" (câu cụt); URL trong `` `code` ``; `http://`.
- Sơ đồ: URL nguồn đặt ở `diagrams[].source`.

---

### Quy trình nghiên cứu (bắt buộc, trước khi viết)

1. **Lấy nội dung gốc trên roadmap.sh**: mở node trên https://roadmap.sh/frontend, đọc đoạn mô tả và mọi link "Free Resources". Guide của roadmap.sh thường là ảnh infographic: tải ảnh về và đọc, không bỏ qua.
2. **Phạm vi topic phải phủ hết những gì node roadmap.sh liệt kê.** Thêm phần ngoài roadmap thì được, bỏ sót thì không.
3. **Kiểm từng câu khẳng định với nguồn chính thức** (RFC, MDN, OWASP, W3C/WHATWG, docs chính chủ): mở trang, tìm đúng đoạn, ghi số mục. Không viết từ trí nhớ rồi gắn link sau.
4. **Ghi đúng mức độ của nguồn**: MUST / SHOULD / RECOMMENDED khác nhau; "một số trình duyệt" khác "mọi trình duyệt"; draft có thể đã thành RFC (kiểm trạng thái mới nhất).
5. **Roadmap.sh mâu thuẫn với nguồn chính thức** (ví dụ guide OAuth còn liệt kê implicit/password grant): theo nguồn chính thức và nói rõ chỗ khác trong nội dung.
6. Câu nào là suy luận kỹ thuật, không có nguồn trực tiếp: viết thành lời khuyên thực hành, không gắn URL như thể nguồn nói vậy.

---

## 7. Sơ đồ SVG (`diagrams`)

- File `content/svg/<tên-chữ-thường>.svg`, có `xmlns` và `viewBox`; phần tử đầu là nền trắng bo góc `<rect … rx="14" fill="#ffffff"/>`, chữ màu tối, có `<title>`. Ảnh nằm trong `<img>` nên không nhận theme; nền trắng giữ đọc được ở dark mode.
- `caption` 1 câu nói sơ đồ cho thấy gì (cũng là `alt`).
- SVG không ai tham chiếu thì xoá.

---

## 8. Bài luyện và mô phỏng (khi cần)

- **Problem** `content/problems/<id>.js`: `BK.problem({ id, level: 1|2|3, title, source?, summary, topics, fr, nfr, capacity?, entities, api, hldWhy, hld: {…sim…}, deep: [{ q, bad, good, great, why?: { bad, good, great } }], sims? })`. `bad/good/great` = junior/mid/senior. (`source` thay cho `hi` của site gốc: link bản gốc.)
- **Sim** `content/sims/<id>.js`: `BK.sim({ id, title, topics, scenario, context?, nodes: [{ id, x, y, label, s? }], steps | variants: [{ name, steps }] })`. Step: `note` (1 câu), `msgs: [[from, to, label, kind]]` (`kind` ∈ req/ok/err/warn), `set`, `detail` (≤ 3 câu), `lesson`… xem đầu `engine/diagrams.js`. Thứ tự trong `FILES` = thứ tự hiển thị.
- Thêm file problem/sim cũng phải thêm vào `FILES`.

---

## 9. Checklist trước khi xong một topic

- [ ] `id`, `track: "fe"`, `section` đúng giai đoạn, `title` đúng nhãn roadmap.sh, không đổi id cũ.
- [ ] `goal` bắt đầu bằng động từ, ≤ 90 ký tự. `needs` ≤ 3, chỉ trỏ topic có thật.
- [ ] `tldr.t` có key term + giải nghĩa tiếng Việt một lần; ≤ 35 từ.
- [ ] `story` đủ 3 trường, mỗi trường 1 câu.
- [ ] Kiến thức cốt lõi: chọn đúng layout (flow / bảng / so sánh / danh sách); `points` ≤ 7; thứ tự flow → so sánh → danh sách.
- [ ] Mọi `why` nói cơ chế, không lặp dòng chính.
- [ ] Đã đọc node roadmap.sh và mọi resource của nó; topic phủ hết các ý node liệt kê.
- [ ] Mọi sự thật quan trọng đã được mở nguồn chính thức kiểm (đúng mục, đúng mức MUST/SHOULD), URL `https://` đặt cuối câu hoặc trong ngoặc.
- [ ] `tips` ≤ 2, `cards` ≤ 3.
- [ ] Chỉ dùng `**…**` và `` `…` ``; không backtick/`**` lẻ; tiếng Việt đủ dấu; không emoji.
- [ ] Từ viết tắt mới đã thêm vào `content/glossary.js`.
- [ ] File có trong `FILES` (manifest) và id có trong `roadmap.js`.
- [ ] Mở trang trên trình duyệt: không lỗi console, đủ các mục, nút "Giải thích Vì sao" hoạt động, "Nguồn tham khảo" đúng, dark mode và màn 375 px đọc được.
