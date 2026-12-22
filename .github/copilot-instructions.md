# Dự án: Đối soát tài chính học đường bằng blockchain (Polygon)

## Kiến trúc
- /blockchain: Solidity + Hardhat + TypeScript + OpenZeppelin. Mạng: Polygon Amoy (chainId 80002).
- /backend: Node.js + NestJS + PostgreSQL. Có dịch vụ Oracle và Mock Bank.
- /mobile: Expo SDK 58 + TypeScript + Expo Router + viem (chỉ đọc).

## Quy tắc bắt buộc
1. App mobile KHÔNG giữ ví hay khóa riêng. Chỉ backend (Oracle) ký giao dịch.
2. KHÔNG đưa dữ liệu cá nhân học sinh lên chuỗi. Chỉ hash có muối, số tiền, trạng thái.
3. KHÔNG commit khóa riêng, mnemonic, file .env. Chỉ commit .env.example với giá trị giả.
4. TypeScript strict. Không dùng any nếu không có lý do ghi rõ trong comment.
5. Mỗi thay đổi có test đi kèm. Chạy test trước khi báo xong.
6. Chỉ sửa trong phạm vi task được giao. Không tự thêm tính năng, không đổi cấu trúc thư mục.
7. Tên biến, hàm, contract viết tiếng Anh. Comment viết tiếng Việt.
8. Ghi lại phiên bản chính xác của mọi thư viện đã cài.
9. Sau mỗi task, cập nhật PROGRESS.md: task chưa được duyệt ghi ở mục Task đang làm; chỉ sau khi được duyệt mới chuyển vào bảng Task đã đạt. Ghi quyết định kỹ thuật và việc tồn đọng nếu có. Giữ file ngắn gọn.
