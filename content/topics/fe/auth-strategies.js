BK.topic({
  id: "auth-strategies",
  track: "fe",
  section: "fe-s4",
  title: "Auth Strategies",
  goal: "Chọn cách đăng nhập cho web app và lưu credential an toàn trong trình duyệt",
  needs: ["what-is-http"],
  tldr: {
    t: "**Authentication Strategies** (chiến lược xác thực): Basic, session, token (JWT), OAuth, SSO. Chọn loại credential rồi chọn **nơi trình duyệt giữ nó**; với SPA, BFF giữ token và trình duyệt chỉ cầm cookie `HttpOnly`.",
    why: "Credential nằm ở chỗ JavaScript đọc được thì một lỗi XSS lấy được nó. RFC 10017 xếp BFF là kiến trúc an toàn nhất cho browser-based app và khuyên dùng cho ứng dụng doanh nghiệp (https://www.rfc-editor.org/rfc/rfc10017).",
  },
  story: {
    problem: "SPA lưu JWT trong `localStorage` cho tiện; một script bên thứ ba bị chèn mã là đọc được token của user.",
    idea: "Để server hoặc BFF giữ token, trình duyệt chỉ cầm session cookie `HttpOnly` mà JavaScript không đọc được.",
    tradeoff: "Cookie tự gửi theo request nên phải chống CSRF, và cần thêm một backend đứng giữa SPA với API.",
  },
  table: {
    head: ["Chiến lược", "Trình duyệt giữ gì", "Hợp với"],
    rows: [
      {
        cells: ["Basic auth", "Username và password, gửi lại trong header ở mọi request", "Công cụ nội bộ, API thử nghiệm"],
        why: "`Authorization: Basic` chỉ là base64 của `user:password`, đi dạng cleartext; RFC 7617 nói không nên dùng khi thiếu HTTPS (RFC 7617 §4 — https://www.rfc-editor.org/rfc/rfc7617#section-4). Trình duyệt được phép tự gửi lại credential cho cả protection space, nên app khó làm logout (RFC 9110 §11.5 — https://www.rfc-editor.org/rfc/rfc9110#section-11.5).",
      },
      {
        cells: ["Session cookie (stateful)", "Cookie chứa session id; dữ liệu phiên nằm ở server", "Web app cùng domain, SSR, BFF"],
        why: "Server lưu phiên nên thu hồi được bằng cách huỷ phiên ở server (https://roadmap.sh/guides/session-based-authentication-visually-explained). Xoá cookie ở client thì chưa đủ, phải huỷ ở server (https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html).",
      },
      {
        cells: ["Token (stateless)", "Access token, thường gắn vào header `Authorization: Bearer`", "Mobile, SPA gọi API, service gọi service"],
        why: "Token có hai loại: **opaque** (chuỗi ngẫu nhiên, phải hỏi server để kiểm) và **self-contained** như JWT (mang sẵn dữ liệu) (https://roadmap.sh/guides/token-authentication). RFC 6750 khuyên gửi token trong header `Authorization` (RFC 6750 §2.1 — https://www.rfc-editor.org/rfc/rfc6750#section-2.1).",
      },
      {
        cells: ["OAuth 2.0 / OIDC", "Token do authorization server cấp sau khi user đồng ý", "Đăng nhập bằng Google, cho app khác truy cập API"],
        why: "OAuth 2.0 là ủy quyền: app nhận token có `scope` mà không thấy password (https://roadmap.sh/guides/oauth). OIDC thêm ID Token (một JWT) để biết user là ai, xin bằng scope `openid` (https://openid.net/specs/openid-connect-core-1_0.html).",
      },
      {
        cells: ["SSO (SAML, OIDC)", "Phiên đăng nhập ở IdP, mỗi app nhận assertion hoặc token", "Nhiều app chung một tài khoản công ty"],
        why: "User đăng nhập một lần ở IdP; IdP gửi SAML assertion đã ký cho từng Service Provider. Luồng có thể bắt đầu từ IdP hoặc từ Service Provider (https://roadmap.sh/guides/sso).",
      },
      {
        cells: ["Passkey (WebAuthn)", "Không giữ bí mật nào; private key nằm trong authenticator", "Thay password cho app hướng người dùng"],
        why: "Credential gắn với RP ID (domain), nên chỉ đúng Relying Party đó dùng được: chống phishing. Server chỉ lưu public key. Synced passkey thì private key được đồng bộ giữa các thiết bị của user (https://w3c.github.io/webauthn/).",
      },
    ],
  },
  sections: [
    {
      title: "JWT gồm gì",
      intro: "JWT (RFC 7519) là ba phần base64url nối bằng dấu chấm: `header.payload.signature`. Bản ký (JWS) chống sửa nhưng không giấu nội dung.",
      table: {
        head: ["Phần", "Chứa gì"],
        rows: [
          {
            cells: ["Header", "Loại token và thuật toán ký, ví dụ `\"alg\": \"HS256\"`."],
            why: "Server tự chỉ định danh sách thuật toán chấp nhận và không dùng thuật toán nào khác, kể cả khi `alg` trong token gửi lên nói khác (RFC 8725 §3.1 — https://www.rfc-editor.org/rfc/rfc8725#section-3.1).",
          },
          {
            cells: ["Payload", "Claim: dữ liệu về user và token."],
            why: "Registered claim: `iss`, `sub`, `aud`, `exp`, `nbf`, `iat`, `jti` (RFC 7519 §4.1 — https://www.rfc-editor.org/rfc/rfc7519#section-4.1). Payload chỉ base64url nên ai cầm token cũng đọc được; muốn giấu nội dung thì phải dùng JWE.",
          },
          {
            cells: ["Signature", "Chữ ký trên header và payload bằng key của server."],
            why: "Sửa một ký tự trong payload là chữ ký không khớp, nên server tin được dữ liệu mà không cần tra DB (https://roadmap.sh/guides/jwt-authentication).",
          },
        ],
      },
    },
    {
      title: "Luồng đăng nhập OIDC cho SPA qua BFF",
      intro: "BFF (Backend for Frontend) là backend cùng domain với SPA, giữ token thay trình duyệt. RFC 10017 xếp ba kiến trúc theo độ an toàn giảm dần, BFF đứng đầu.",
      flow: true,
      points: [
        {
          t: "**Bấm Đăng nhập** — SPA chuyển trình duyệt tới `/login` của BFF, BFF redirect sang IdP.",
          why: "BFF là confidential client nên giữ được `client_secret`; code chạy trong trình duyệt thì không giữ được bí mật nào (RFC 10017 §6.1 — https://www.rfc-editor.org/rfc/rfc10017).",
        },
        {
          t: "**Gửi kèm PKCE** — BFF tạo `code_verifier`, gửi `code_challenge` lên IdP.",
          why: "`code` đi qua URL trình duyệt nên có thể lộ; không có `code_verifier` thì code vô dụng. RFC 9700: public client bắt buộc (MUST) dùng PKCE, confidential client như BFF thì được khuyến nghị (RECOMMENDED) (RFC 9700 §2.1.1 — https://www.rfc-editor.org/rfc/rfc9700#section-2.1.1).",
        },
        {
          t: "**User đăng nhập ở IdP** — password, MFA hay passkey đều nhập ở trang IdP.",
          why: "App không chạm vào password nên không phải lưu hay bảo vệ nó; đổi chính sách MFA chỉ sửa ở IdP.",
        },
        {
          t: "**IdP trả `code` về callback** — BFF đổi code lấy access token, refresh token và ID Token.",
          why: "Việc đổi code diễn ra giữa BFF và IdP, nên token không xuất hiện trong trình duyệt.",
        },
        {
          t: "**BFF đặt session cookie** — cookie `HttpOnly`, `Secure`, `SameSite`; token giữ ở server.",
          why: "RFC 10017 yêu cầu BFF bật `HttpOnly` cho cookie của nó. JavaScript không đọc được cookie này, nên XSS không lấy được credential mang đi nơi khác.",
        },
        {
          t: "**SPA gọi API qua BFF** — BFF gắn access token vào request, tự refresh khi hết hạn.",
          why: "Frontend chỉ gọi `fetch('/api/…')` cùng origin, nên không phải xử lý token hay CORS.",
        },
      ],
    },
    {
      title: "Grant type của OAuth 2.0: còn dùng được không?",
      intro: "Guide OAuth của roadmap.sh liệt kê 4 grant type. RFC 9700 (1/2025) đã loại bỏ hai trong số đó.",
      table: {
        head: ["Grant type", "Dùng khi", "Theo RFC 9700"],
        rows: [
          {
            cells: ["Authorization code (+ PKCE)", "Có user đăng nhập: web app, SPA, mobile", "Luồng mặc định nên dùng"],
            why: "PKCE bắt buộc với public client (SPA, mobile), khuyến nghị với confidential client (RFC 9700 §2.1.1 — https://www.rfc-editor.org/rfc/rfc9700#section-2.1.1).",
          },
          {
            cells: ["Client credentials", "Service gọi service, không có user", "Dùng được"],
            why: "Không có bước user đăng nhập; client tự xác thực bằng credential của nó (https://roadmap.sh/guides/oauth).",
          },
          {
            cells: ["Implicit", "Từng dùng cho SPA", "Không nên dùng (SHOULD NOT)"],
            why: "Token trả thẳng trên URL nên dễ lộ hoặc bị chèn token giả (RFC 9700 §2.1.2 — https://www.rfc-editor.org/rfc/rfc9700#section-2.1.2).",
          },
          {
            cells: ["Resource owner password", "App tự hỏi username và password", "Cấm dùng (MUST NOT)"],
            why: "User phải đưa password cho chính client, mất lợi ích cốt lõi của OAuth (RFC 9700 §2.4 — https://www.rfc-editor.org/rfc/rfc9700#section-2.4).",
          },
        ],
      },
    },
    {
      title: "Lưu credential ở đâu trong trình duyệt",
      table: {
        head: ["Nơi lưu", "JavaScript đọc được?", "Tự gửi theo request?", "Rủi ro chính"],
        rows: [
          {
            cells: ["Cookie `HttpOnly`", "Không", "Có, tới đúng domain", "CSRF"],
            why: "Trình duyệt tự gửi mọi cookie kèm request, kể cả request do trang khác gây ra. OWASP: trước hết dùng chống CSRF có sẵn của framework (synchronizer token, signed double-submit cookie); `SameSite` chỉ là lớp bổ sung (https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html).",
          },
          {
            cells: ["`localStorage` / `sessionStorage`", "Có", "Không", "XSS đọc và gửi token ra ngoài"],
            why: "OWASP: không lưu session identifier trong local storage vì JavaScript luôn đọc được; `sessionStorage` chỉ ngắn hạn hơn, không an toàn hơn trước XSS (https://cheatsheetseries.owasp.org/cheatsheets/HTML5_Security_Cheat_Sheet.html). Guide token của roadmap.sh vẫn nêu `localStorage` là một lựa chọn.",
          },
          {
            cells: ["Biến trong bộ nhớ (memory)", "Có, chỉ trong tab đó", "Không", "Mất khi reload; XSS vẫn gọi API được"],
            why: "Token biến mất khi tải lại trang nên cần cách lấy lại, thường là refresh token trong cookie `HttpOnly`. XSS khó lấy token mang đi nhưng vẫn gọi API ngay trong trang.",
          },
        ],
      },
    },
    {
      title: "Thuộc tính cookie cho session",
      table: {
        head: ["Thuộc tính", "Tác dụng"],
        rows: [
          {
            cells: ["`HttpOnly`", "JavaScript không đọc được cookie qua `document.cookie`."],
            why: "Chặn XSS lấy session id. Cookie vẫn đi kèm `fetch()` và XHR, nên XSS vẫn gọi API được trong lúc trang mở (https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie).",
          },
          {
            cells: ["`Secure`", "Chỉ gửi qua HTTPS (trừ `localhost`)."],
            why: "Không có `Secure` thì một request HTTP thường cũng làm lộ cookie trên mạng.",
          },
          {
            cells: ["`SameSite=Lax` / `Strict`", "Hạn chế gửi cookie trong request khởi tạo từ site khác."],
            why: "`Strict` chỉ gửi cho request cùng site; `Lax` gửi thêm khi user điều hướng cấp cao nhất bằng method an toàn, ví dụ bấm link. `SameSite=None` bắt buộc kèm `Secure`. Một số trình duyệt mặc định `Lax` khi không ghi.",
          },
          {
            cells: ["Tiền tố `__Host-`", "Cookie phải có `Secure`, `Path=/` và không có `Domain`."],
            why: "Cookie chỉ thuộc đúng host, subdomain khác không ghi đè được; OWASP nêu nó như cách chống ghi đè cookie từ subdomain.",
          },
          {
            cells: ["`Expires` / `Max-Age`", "Thời điểm cookie hết hạn; thiếu thì là session cookie."],
            why: "Trình duyệt có tính năng khôi phục phiên có thể giữ lại cả session cookie, nên hạn phiên phải kiểm ở server.",
          },
        ],
      },
    },
    {
      title: "Bẫy hay gặp",
      points: [
        {
          t: "Ẩn nút hoặc route ở frontend và coi đó là phân quyền.",
          why: "Ai cũng gọi thẳng API được. OWASP: không bao giờ dựa vào kiểm quyền ở client; phải kiểm ở server với mọi request (https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html).",
        },
        {
          t: "Không đổi session id sau khi đăng nhập.",
          why: "Kẻ tấn công cài sẵn một session id rồi chờ nạn nhân đăng nhập bằng nó (session fixation). OWASP yêu cầu đổi id sau mọi lần đổi mức quyền.",
        },
        {
          t: "Nhúng `client_secret` hoặc API key bí mật vào bundle JavaScript.",
          why: "Bundle tải về trình duyệt nên ai cũng đọc được. SPA là public client: dùng PKCE, bí mật để ở BFF.",
        },
        {
          t: "Logout chỉ xoá state hoặc cookie ở client.",
          why: "Phiên hoặc refresh token ở server vẫn sống, ai đã chép được cookie hay token vẫn dùng tiếp. Logout phải gọi server để huỷ.",
        },
        {
          t: "Gặp `401` thì refresh rồi gọi lại, không giới hạn số lần.",
          why: "Refresh token đã hết hạn thì vòng lặp gọi mãi. Refresh tối đa một lần, thất bại thì chuyển về trang đăng nhập.",
        },
      ],
    },
  ],
  tips: [
    "Trả lời theo thứ tự: **ai xác thực** (IdP), credential gì, **trình duyệt giữ ở đâu**, logout thu hồi thế nào.",
    {
      t: "`401` là thiếu credential hợp lệ; `403` là server hiểu request nhưng từ chối.",
      why: "Với `403`, client không nên tự gửi lại cùng credential, nhưng có thể thử credential khác; lý do từ chối cũng có thể không liên quan credential (RFC 9110 §15.5.4 — https://www.rfc-editor.org/rfc/rfc9110#section-15.5.4).",
    },
  ],
  cards: [
    [
      "Session cookie và JWT trong `localStorage` khác nhau ở rủi ro nào?",
      "Cookie `HttpOnly` thì XSS không đọc được nhưng tự gửi nên phải chống CSRF. Token trong `localStorage` thì XSS đọc được và mang đi.",
    ],
    [
      "Vì sao SPA phải dùng authorization code + PKCE?",
      "SPA là public client, không giữ được secret và `code` đi qua URL. RFC 9700 bắt buộc public client dùng PKCE.",
    ],
    [
      "BFF giải quyết vấn đề gì cho SPA?",
      "BFF giữ token ở server và chỉ đưa trình duyệt session cookie `HttpOnly`, nên token không nằm trong JavaScript.",
    ],
  ],
});
