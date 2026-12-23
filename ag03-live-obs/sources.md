# Nguồn · AG03 cho live OBS

| Nguồn | Loại | Ngày kiểm tra | Dùng cho | Ý chính |
|---|---|---|---|---|
| [Trang sản phẩm AG03MK2](https://asia-oceania.yamaha.com/en/audio/streaming-gaming/products/mixers/ag/ag03mk2/) | chính thức | 2026-12-22 | Bài 01 | Trang sản phẩm, để xem thêm ảnh máy |
| [AG03MK2/AG06MK2 User Guide](https://data.yamaha.com/files/download/other_assets/2/1549762/AG06mk2_user_guide_En_C0.pdf) | chính thức | 2026-12-22 | Bài 01–03 | Tên và công dụng nút (tr. 11–16), cáp TRRS (tr. 20), nối Windows/Mac (tr. 21–24), cài đặt khi live (tr. 36–40), sự cố (tr. 65–66) |
| [AG Controller](https://usa.yamaha.com/audio/streaming-gaming/explore/guides/ag-controller.html) | chính thức | 2026-12-22 | Bài 03 | COMP, EQ, REVERB, AMP SIM; chế độ Simple và Detail; Mac không cần driver |
| [AG Controller V1.0.4 cho Mac](https://usa.yamaha.com/support/updates/ag-controller-mac.html) | chính thức | 2026-12-22 | Bài 03 | macOS 10.15 tới 26, Apple silicon cần Rosetta 2 |
| [OBS Audio Sources](https://obsproject.com/kb/audio-sources) | chính thức | 2026-12-22 | Bài 02 | Chọn cùng thiết bị ở source và Settings → Audio có thể gây vọng |
| [OBS Audio Mixer Guide](https://obsproject.com/kb/audio-mixer-guide) | chính thức | 2026-12-22 | Bài 03 | Giọng nằm ở phần trên vùng vàng, tối đa chạm đầu vùng đỏ |
| [OBS Gain Filter](https://obsproject.com/kb/gain-filter) | chính thức | 2026-12-22 | Bài 03 | Nên tăng mức ở nguồn trước khi vào OBS |
| [OBS Limiter Filter](https://obsproject.com/kb/limiter-filter) | chính thức | 2026-12-22 | Bài 03 | Limiter phải đứng cuối chuỗi filter |
| [OBS macOS Permissions](https://obsproject.com/kb/macos-permissions-guide) | chính thức | 2026-12-22 | Bài 02 | Review App Permissions, quyền Microphone |

Câu "khi live OBS, app không khuếch đại giọng" (bài 03) lấy từ kiểm tra thực tế, 2026-12-17.

## Điểm [Cần xác minh]

- Bài 02, bài tập mở rộng: nhạc từ AUX không đi qua nấc DRY CH 1-2G. User guide không liệt kê AUX ở nấc này nhưng cũng không nói thẳng. Cách kiểm: chỉ phát nhạc, gạt sang DRY, xem thanh AG03 trong OBS.
