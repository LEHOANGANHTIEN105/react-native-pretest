# PRE-TEST E1 — REACT NATIVE (E1-A)

- Mã sinh viên: CDCNTT18A26
- Mã lớp: CĐ - CNTT18A
- Ngày thực hiện: 2026-12-02
- Môi trường: Expo Snack
- Hình thức: Open-book / No-AI; 45 phút; 100 điểm
- Giáo trình tham khảo: https://hoctructuyencntt.github.io/ltdd.html#bai-0
- Cam kết không dùng AI: Đã xác nhận

## PHẦN 1 — PHÂN TÍCH YÊU CẦU (20 ĐIỂM)

### 1.1. Đầu vào và kết quả hiển thị

Ứng dụng sử dụng dữ liệu văn bản đầu vào, xử lý nội dung bằng cách loại bỏ khoảng trắng ở đầu và cuối, sau đó cập nhật kết quả trên giao diện thông qua hai nút Lưu và Xóa.

### 1.2. Các state và vai trò

- inputText: Quản lý nội dung người dùng nhập vào ô văn bản. Giúp cập nhật nội dung mỗi khi người dùng nhập hoặc chỉnh sửa.
- savedText: Quản lý nội dung đã lưu. Dùng để hiển thị kết quả sau khi người dùng nhấn nút Lưu.

### 1.3. Luồng nhập / Lưu / Xóa

* Khi nhập nội dung:
- Người dùng nhập nội dung vào ô văn bản.
- state inputText cập nhật nội dung vừa nhập.
* Khi nhấn nút Lưu:
- Ứng dụng kiểm tra nội dung vừa nhập trong ô.
- Loại bỏ khoảng trắng ở đầu và ở cuối bằng hàm trim().
- Nếu nội dung rỗng chỉ có khoảng trắng thì sẽ không lưu và vẫn giữ nguyên kết quả cũ.
- Nếu nội dung hợp lệ thì sẽ cập nhật savedText và hiển thị nội dung đã lưu.
* Khi nhấn nút Xóa:
- Đặt inputText về trạng thái rỗng.
- Đặt savedText về trạng thái ban đầu "Chưa lưu nội dung".
- Ô nhập và vùng kết quả được đưa về trạng thái ban đầu.

### 1.4. Đầu vào không hợp lệ và cách xử lý

- Tình huống đầu vào không hợp lệ: Nếu để trống ô nhập hoặc chỉ nhập các khoảng trắng (ví dụ: "     ")
- Cách xử lý: Dùng hàm trim() để loại bỏ khoảng trắng ở đầu và cuối, sau đó sẽ kiểm tra nội dung. Nếu nội dung rỗng thì không lưu và không ghi đè và sẽ yêu cầu người dùng nhập nội dung hợp lệ.

## PHẦN 2 — LẬP TRÌNH (35 ĐIỂM)

- Mã nguồn React Native: xem `App.js` cùng repository
- Link Expo Snack (nếu có): snack.expo.dev/@anhtien_105/baikiemtra

### Ghi chú triển khai

[Chưa trả lời]

## PHẦN 3 — PHÁT HIỆN VÀ SỬA LỖI (25 ĐIỂM)

### 3.1. Dòng / biểu thức lỗi

<Button title="Tăng" onPress={increase()} />

### 3.2. Nguyên nhân và hiện tượng có thể xảy ra

- Hiện tượng có thể xảy ra: Khi chạy ứng dụng, số đếm có thể tự động tăng liên tục, giao diện bị render lặp lại hoặc ứng dụng bị treo.
- Nguyên nhân: Do sử dụng onPress={increase()}, hàm increase được gọi khi component render thay vì chờ người dùng nhấn nút. Việc cập nhật state làm conponent render lại và tiếp tục gọi hàm, gây ra việc cập nhật liên tục.

### 3.3. Cách sửa

<Button title="Tăng" onPress={increase} />

## PHẦN 4 — KIỂM THỬ (20 ĐIỂM)

### T1 — Dữ liệu hợp lệ

**Dữ liệu/trạng thái ban đầu:**

- Ô nhập nội dung đang trống.
- Kết quả hiển thị: "Chưa lưu nội dung".

**Hành động:**

Nhập Xin chào, rồi nhấn nút Lưu.

**Kết quả mong đợi:**

Hiện "Nội dung đã lưu: Xin chào".

**Kết quả quan sát:**

Hiện "Nội dung đã lưu: Xin chào".

**Kết luận:** Đạt — đã kiểm chứng

### T2 — Chuỗi rỗng

**Dữ liệu/trạng thái ban đầu:**

- Ô nhập để trống.
- Kết quả hiển thị "Chưa lưu nội dung".

**Hành động:**

Không nhập nội dung và nhấn nút Lưu.

**Kết quả mong đợi:**

- Kết quả vẫn hiển thị "Chưa lưu nội dung" không lưu dữ liệu.

**Kết quả quan sát:**

Kết quả vẫn hiển thị "Chưa lưu nội dung".

**Kết luận:** Đạt — đã kiểm chứng

### T3 — Chỉ có khoảng trắng

**Dữ liệu/trạng thái ban đầu:**

- Ô nhập để trống.
- Kết quả hiển thị "Chưa lưu nội dung".

**Hành động:**

Nhập 5 dấu cách ("     ") rồi nhấn nút Lưu.

**Kết quả mong đợi:**

Kết quả vẫn hiển thị "Chưa lưu nội dung" không lưu nội dung khoảng trắng.

**Kết quả quan sát:**

Kết quả vẫn hiển thị "Chưa lưu nội dung".

**Kết luận:** Đạt — đã kiểm chứng

### T4 — Xóa

**Dữ liệu/trạng thái ban đầu:**

- Ô nhập có nội dung Xin chào.
- Kết quả hiển thị "Nội dung đã lưu: Xin chào".

**Hành động:**

Nhấn nút Xóa

**Kết quả mong đợi:**

- Ô nhập trở về rỗng.
- Kết quả trở về "Chưa lưu nội dung".

**Kết quả quan sát:**

- Ô nhập được xóa.
- Kết quả trở về "Chưa lưu nội dung".

**Kết luận:** Đạt — đã kiểm chứng

## THÔNG TIN NỘP BÀI

- GitHub repository: https://github.com/LEHOANGANHTIEN105/react-native-pretest
- Commit khi hết giờ: [Chưa trả lời]
- Đã đưa App.js: Có
- Đã đưa TRA_LOI.md: Có
- Đã bổ sung README.md: Có

> Lưu ý: ghi rõ "Chưa kiểm chứng" nếu chưa thực hiện ca kiểm thử thực tế.
