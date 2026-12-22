# Tiến độ dự án

## Bối cảnh ngắn
Đề tài NCKH ứng dụng blockchain (Polygon Amoy) trong đối soát tài chính học đường; kiến trúc gồm `/blockchain` (Hardhat), `/backend` (NestJS), `/mobile` (Expo SDK 58); quyết định cố định: app không giữ khóa, dữ liệu cá nhân không lên chuỗi, chỉ Oracle ghi giao dịch.

## Task đã đạt
| Task | Nội dung | PR | Ngày |
|------|----------|----|------|

## Task đang làm
| Task | Nội dung | PR | Ngày |
|------|----------|----|------|
| Khởi tạo `/blockchain` | Tạo project Hardhat + TypeScript, cấu hình local/Amoy, cài OpenZeppelin và thêm Placeholder; compile/test thành công, chờ duyệt. | Chờ PR | 2026-12-21 |
| Tạo file tiến độ và bổ sung quy tắc | Tạo PROGRESS.md, bổ sung quy tắc cập nhật tiến độ và .gitignore gốc; chờ duyệt. | Chờ PR | 2026-12-21 |
| Chuyển thư mục Hardhat sang `/blockchain` | Dùng `git mv` để đổi tên project, cập nhật tham chiếu và tài liệu; chạy compile/test; chờ duyệt. | Chờ PR | 2026-12-22 |

## Quyết định kỹ thuật đã chốt
- Polygon Amoy dùng chainId 80002; RPC và khóa deploy lấy từ biến môi trường.
- Hardhat 3.25.0, OpenZeppelin Contracts 5.6.1; chỉ backend Oracle ký giao dịch.
- Thư mục project Hardhat đổi tên thành `/blockchain`.

## Việc tồn đọng / lưu ý
- `npm install` báo 18 cảnh báo audit trong dependency tree (5 moderate, 13 high); cần xem xét trước khi triển khai thực tế.
