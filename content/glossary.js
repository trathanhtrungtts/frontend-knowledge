/*
 * Bảng thuật ngữ viết tắt. app.js tự gắn tooltip cho mọi lần xuất hiện (trừ trong `code`)
 * và liệt kê các viết tắt có trong từng trang.
 * Mỗi mục: [viết tắt, tên đầy đủ, nghĩa ngắn gọn, ví dụ (tuỳ chọn)]
 */
window.GLOSSARY = [
  { group: "Web nền tảng", items: [
    ["DOM", "Document Object Model", "Cây đối tượng trình duyệt dựng từ HTML; JavaScript đọc và sửa trang qua cây này."],
    ["DNS", "Domain Name System", "Hệ thống đổi tên miền thành địa chỉ IP."],
    ["URL", "Uniform Resource Locator", "Địa chỉ của một tài nguyên trên web."],
  ] },
  { group: "Rendering", items: [
    ["CSR", "Client-Side Rendering", "Trình duyệt tải JavaScript rồi tự dựng HTML."],
    ["SSR", "Server-Side Rendering", "Server dựng HTML cho mỗi request rồi gửi về trình duyệt."],
    ["SSG", "Static Site Generation", "Dựng HTML sẵn lúc build, phục vụ như file tĩnh."],
    ["PWA", "Progressive Web App", "Web app cài được, chạy offline nhờ service worker."],
  ] },
  { group: "Bảo mật", items: [
    ["CORS", "Cross-Origin Resource Sharing", "Cơ chế header cho phép trang ở origin này gọi API ở origin khác."],
    ["CSP", "Content Security Policy", "Header giới hạn nguồn script, style, ảnh mà trang được nạp."],
    ["XSS", "Cross-Site Scripting", "Lỗ hổng để kẻ tấn công chèn script chạy trong trang của nạn nhân."],
    ["CSRF", "Cross-Site Request Forgery", "Trang khác dụ trình duyệt gửi request kèm cookie của nạn nhân tới site của bạn."],
  ] },
  { group: "Xác thực", items: [
    ["SPA", "Single-Page Application", "App web tải một trang rồi đổi nội dung bằng JavaScript, không tải lại trang."],
    ["JWT", "JSON Web Token", "Token dạng JSON được ký; ai cũng đọc được payload, chỉ chữ ký chống sửa."],
    ["IdP", "Identity Provider", "Dịch vụ xác thực user và phát token, ví dụ Google, Microsoft Entra ID, Auth0."],
    ["SSO", "Single Sign-On", "Đăng nhập một lần ở IdP, dùng được nhiều app."],
    ["OIDC", "OpenID Connect", "Lớp đăng nhập trên OAuth 2.0, thêm ID Token cho biết user là ai."],
    ["PKCE", "Proof Key for Code Exchange", "Cơ chế buộc người đổi authorization code phải có `code_verifier` đã tạo từ đầu."],
    ["BFF", "Backend for Frontend", "Backend nhỏ phục vụ riêng một frontend; trong auth, nó giữ token thay trình duyệt."],
    ["SAML", "Security Assertion Markup Language", "Chuẩn XML để IdP gửi assertion đã ký cho Service Provider trong SSO."],
    ["MFA", "Multi-Factor Authentication", "Xác thực bằng từ hai yếu tố trở lên, ví dụ password và mã OTP."],
  ] },
  { group: "AI", items: [
    ["LLM", "Large Language Model", "Mô hình ngôn ngữ lớn sinh văn bản/code từ prompt."],
    ["MCP", "Model Context Protocol", "Giao thức chuẩn để AI agent gọi tool và đọc dữ liệu bên ngoài."],
  ] },
];
