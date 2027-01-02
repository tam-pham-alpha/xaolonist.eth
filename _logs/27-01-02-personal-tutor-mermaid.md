# Personal Tutor và khả năng đọc sơ đồ Mermaid

Bài Forge tiếng Việt ở trạng thái draft. Giữ năm khối Mermaid từ v6 và để phần tương tác thích ứng như một ý mở. Dựng bản xem thử bằng bản sao cục bộ của site, không đổi bộ lọc bài đã đăng trong repo.

Trên viewport 390 px, sơ đồ Agent Pool và sequence diagram trong khung 316 px có nhãn tương đương 6,3 và 4,9 px. Giữ chế độ tổng quan mặc định và thêm nút phóng to khi SVG bị thu nhỏ. Khi phóng to, chỉ khung sơ đồ cuộn ngang, có thể dùng bàn phím. Nút dùng theo ngôn ngữ của trang. Kiểm tra ở 320, 390, 768 và 1280 px, bao gồm bài Self-Auditing Loop và trang không có Mermaid.

Đã kiểm tra bằng Chromium ở bốn chiều rộng trên. Cả năm sơ đồ hiển thị được ở khung bài và phóng to tới cỡ chữ 16 px khi cần. Cuộn ngang bằng bàn phím hoạt động. Hai phiên bản Self-Auditing Loop đều có 2 SVG, bài Discord không phát sinh nút. Build bản xem thử có 262 trang. Build từ repo với trạng thái draft có 261 trang, vắng bài ở route, trang chủ, Forge và sitemap.

## Bản song ngữ trong PR

Đặt cả hai bản ở trạng thái published trên nhánh bài viết để Astro tạo hai route khi build. Ảnh gốc 1536 × 1024 dùng chung, WebP 960 × 640 trong bài và JPEG 1200 × 800 khi chia sẻ. Bản Anh giữ cấu trúc của năm sơ đồ và liên kết đến ba bài tiếng Anh. Build 263 trang. Kiểm tra bằng Chromium ở bốn chiều rộng trên cho cả hai ngôn ngữ, gồm chuyển ngôn ngữ, hiển thị sơ đồ, phóng to, thu gọn và cuộn ngang.
