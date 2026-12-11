# PRE-TEST E1 – REACT NATIVE (E1-A)

## 1. Thông tin sinh viên

- Sinh viên: Lê Hoàng Anh Tiên
- Mã sinh viên: CDCNTT18A26
- Lớp: CĐ - CNTT18A

## 2. Giới thiệu ứng dụng

Các chức năng chính:
- Nhập văn bản vào ô nhập liệu.
- Cập nhật nội dung khi người dùng thay đổi dữ liệu.
- Lưu nội dung và hiển thị kết quả trên màn hình.
- Tự động loại bỏ dấu cách thừa ở đầu và cuối nội dung.
- Bỏ qua thao tác lưu khi người dùng không nhập dữ liệu.
- Xóa nội dung nhập và đưa kết quả về trạng thái mặc định.

## 3. Các thành phần được sử dụng

- View: Bố trí giao diện.
- Text: Hiển thị chữ và kết quả.
- TextInput: Nhập nội dung.
- Button: Thực hiện Lưu và Xóa.
- useState: Quản lý trạng thái dữ liệu.

## 4. Cấu trúc dự án

```text
react-native-pretest/
│
├── App.js
├── TRA_LOI.md
├── README.md
│
└── evidence/
    ├── KetQua_Luu.png
    └── KetQua_Xoa.png
```

## 5. Hướng dẫn chạy ứng dụng

### Bước 1: Truy cập Expo Snack

Mở trình duyệt và truy cập:

https://snack.expo.dev/

### Bước 2: Tạo hoặc mở dự án

- Tạo một dự án React Native mới.
- Mở file App.js.
- Chép mã nguồn ứng dụng Ghi nhớ nhanh vào file App.js.

### Bước 3: Kiểm tra mã nguồn

- useState để quản lý dữ liệu.
- TextInput để nhập nội dung.
- Button để thực hiện chức năng Lưu và Xóa.
- Text để hiển thị kết quả.

### Bước 4: Chạy ứng dụng

- Chọn thiết bị xem trước trên Expo Snack.
- Chờ ứng dụng tải và hiển thị giao diện.
- Có thể chạy trên trình duyệt hoặc quét mã QR bằng Expo Go.

### Bước 5: Kiểm tra chức năng

1. Nhập nội dung vào ô văn bản.
2. Nhấn nút Lưu.
3. Kiểm tra kết quả hiển thị.
4. Nhập khoảng trắng và nhấn Lưu.
5. Kiểm tra kết quả cũ có được giữ nguyên không.
6. Nhấn nút Xóa.
7. Kiểm tra ô nhập và kết quả đã trở về trạng thái ban đầu.

## 6. Kiểm thử và ảnh minh chứng

- Minh chứng chức năng lưu nội dung.
<img src="evidence/KetQua_Luu.png" width="500">

- KetQua_Xoa.png: Minh chứng chức năng xóa nội dung.
<img src="evidence/KetQua_Xoa.png" width="500">

Các trường hợp kiểm thử:
- T1: Nhập dữ liệu.
- T2: Nhập chuỗi rỗng.
- T3: Nhập khoảng trắng.
- T4: Nhấn nút Xóa.
