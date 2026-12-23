# Bài tập mở rộng (Tự làm độc lập trước khi mở Lời giải mẫu)

Đề bài: Chọn một việc thuộc UI trong app của bạn. Viết `verification` và `evidence` mẫu cho ba tình huống: chưa bắt đầu, thiếu runtime và đã kiểm đạt.

Chọn việc UI: `highlight-matches` ("Kết quả tìm kiếm tô đậm chữ khớp trong đoạn trích" trên `NotesLab` / `NotesLabUITests`).

## 1. Tình huống `not_started` (Chưa bắt đầu)
```json
{
  "id": "highlight-matches",
  "priority": 3,
  "user_visible_behavior": "Nhập query 'simctl' vào thanh tìm kiếm sẽ tô đậm đúng phần 'simctl' trong đoạn trích kết quả.",
  "status": "not_started",
  "verification": [
    "xcodebuild test -project NotesLab.xcodeproj -scheme NotesLab -destination 'platform=iOS Simulator,name=iPhone 17 Pro Max,OS=26.4' -only-testing:NotesLabUITests/HighlightMatchesTests/testSearchResultHighlightsMatchedTerm",
    "Quan sát trong result bundle / test log: testSearchResultHighlightsMatchedTerm passed (1 test, 0 failures), xác nhận phần text khớp 'simctl' có thuộc tính bold/highlight phân biệt với phần không khớp."
  ],
  "evidence": []
}
```

## 2. Tình huống `blocked` (Thiếu runtime)
```json
{
  "id": "highlight-matches",
  "priority": 3,
  "user_visible_behavior": "Nhập query 'simctl' vào thanh tìm kiếm sẽ tô đậm đúng phần 'simctl' trong đoạn trích kết quả.",
  "status": "blocked",
  "verification": [
    "xcodebuild test -project NotesLab.xcodeproj -scheme NotesLab -destination 'platform=iOS Simulator,name=iPhone 17 Pro Max,OS=26.4' -only-testing:NotesLabUITests/HighlightMatchesTests/testSearchResultHighlightsMatchedTerm",
    "Quan sát trong result bundle / test log: testSearchResultHighlightsMatchedTerm passed (1 test, 0 failures), xác nhận phần text khớp 'simctl' có thuộc tính bold/highlight phân biệt với phần không khớp."
  ],
  "evidence": [],
  "notes": "Blocked: máy chạy phiên hiện tại thiếu iOS 26.4 Simulator runtime (xcodebuild exit 70 / unable to find a destination matching iPhone 17 Pro Max OS 26.4). Điều kiện gỡ chặn: cài đặt iOS 26.4 Simulator runtime qua Xcode hoặc chọn destination iOS 18+ khả dụng và chạy lại lệnh verification."
}
```
*(Ghi chú: Không đưa trạng thái về `passing`, giữ `verification` ổn định, ghi rõ điều kiện gỡ chặn ở `notes` hoặc trường blocker.)*

## 3. Tình huống `passing` (Đã kiểm đạt)
```json
{
  "id": "highlight-matches",
  "priority": 3,
  "user_visible_behavior": "Nhập query 'simctl' vào thanh tìm kiếm sẽ tô đậm đúng phần 'simctl' trong đoạn trích kết quả.",
  "status": "passing",
  "verification": [
    "xcodebuild test -project NotesLab.xcodeproj -scheme NotesLab -destination 'platform=iOS Simulator,name=iPhone 17 Pro Max,OS=26.4' -only-testing:NotesLabUITests/HighlightMatchesTests/testSearchResultHighlightsMatchedTerm",
    "Quan sát trong result bundle / test log: testSearchResultHighlightsMatchedTerm passed (1 test, 0 failures), xác nhận phần text khớp 'simctl' có thuộc tính bold/highlight phân biệt với phần không khớp."
  ],
  "evidence": [
    "Checkout <commit-hash>, iPhone 17 Pro Max / iOS 26.4, exit 0, TEST SUCCEEDED: HighlightMatchesTests/testSearchResultHighlightsMatchedTerm passed (1 test in NotesLabUITests, result bundle: build/HighlightMatches.xcresult)."
  ]
}
```
