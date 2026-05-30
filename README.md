# 🥗 Quản Lý Dinh Dưỡng Gia Đình

Ứng dụng web đơn giản để quản lý dinh dưỡng cho gia đình, theo dõi lượng calo và các chỉ số dinh dưỡng hàng ngày.

## 🎯 Tính Năng

✅ **Quản lý thành viên gia đình**
- Thêm/xóa thành viên
- Lựa chọn thành viên để nhập bữa ăn

✅ **Nhập bữa ăn hàng ngày**
- Chọn từ danh sách thực phẩm được xây dựng sẵn
- Nhập số lượng ăn (gram hoặc đơn vị khác)
- Tự động tính toán dinh dưỡng

✅ **Tính toán dinh dưỡng**
- Calo (kcal)
- Protein (g)
- Carbohydrate (g)
- Fat (g)
- Fiber (g)

✅ **Hiển thị dữ liệu**
- Danh sách bữa ăn theo thành viên
- Tổng dinh dưỡng hôm nay
- Biểu đồ theo tuần (3 chỉ số: Calo, Protein, Carbs)
- Chuyển sang tuần trước/sau để xem lịch sử

✅ **Lưu trữ dữ liệu**
- Dữ liệu được lưu vào LocalStorage (trình duyệt)
- Dữ liệu không mất khi tắt trình duyệt

## 📂 Cấu Trúc Thư Mục

```
wep-app-dinh-duong/
├── index.html          # Trang chính
├── css/
│   └── style.css       # Kiểu dáng (CSS)
├── js/
│   └── app.js          # Logic ứng dụng (JavaScript)
└── data/
    └── foods.js        # Danh sách thực phẩm
```

## 🚀 Cách Sử Dụng

1. **Mở file `index.html`** trong trình duyệt
2. **Thêm thành viên gia đình**
   - Nhập tên thành viên vào ô input
   - Nhấn "Thêm" hoặc Enter
3. **Nhập bữa ăn**
   - Chọn thành viên (sẽ highlight xanh khi được chọn)
   - Chọn ngày (mặc định là hôm nay)
   - Chọn thực phẩm từ danh sách
   - Nhập số lượng (gram)
   - Nhấn "➕ Thêm Bữa Ăn"
4. **Xem dữ liệu**
   - Tab "📋 Bữa Ăn": Xem danh sách bữa ăn
   - Tab "📊 Dinh Dưỡng Hôm Nay": Xem tổng chỉ số dinh dưỡng của ngày hôm nay
   - Tab "📈 Biểu Đồ Tuần": Xem biểu đồ 7 ngày gần đây

## 🍽️ Danh Sách Thực Phẩm

Ứng dụng có sẵn các thực phẩm thường dùng:
- **Cơm, mì, bánh**: Cơm trắng, mỳ sợi, bánh mì
- **Thịt**: Thịt gà, thịt heo, cá
- **Rau**: Rau cải xoăn, cà chua, bắp cải, cà rốt
- **Trái cây**: Táo, chuối, cam
- **Sữa**: Sữa, phô mai
- **Trứng**: Trứng gà
- **Khác**: Dầu ô liu, hạnh nhân

*Có thể mở `data/foods.js` để thêm thực phẩm mới*

## ⚙️ Tùy Chỉnh

### Thêm thực phẩm mới

Mở file `data/foods.js` và thêm vào `FOODS_DATABASE`:

```javascript
'Tên thực phẩm': {
  calories: 100,      // Calo trên 100g
  protein: 10,        // Protein (g)
  carbs: 20,          // Carbs (g)
  fat: 5,             // Fat (g)
  fiber: 2,           // Fiber (g)
  unit: 'g'
}
```

### Thay đổi màu sắc

Mở file `css/style.css` và tìm các màu:
- `#667eea` - Màu xanh chính
- `#764ba2` - Màu tím
- `#2ecc71` - Màu xanh lá
- `#e74c3c` - Màu đỏ

## 💾 Dữ Liệu

- Tất cả dữ liệu được lưu trong **LocalStorage** của trình duyệt
- Không có server hoặc database
- Dữ liệu sẽ mất nếu xóa cache trình duyệt

## 🌐 Yêu Cầu Hệ Thống

- Trình duyệt hiện đại (Chrome, Firefox, Safari, Edge)
- Hỗ trợ JavaScript
- Kết nối internet (để tải Chart.js từ CDN)

## 📝 Lưu Ý

- Thông tin dinh dưỡng là ước tính dựa trên dữ liệu chuẩn
- Để chính xác hơn, nên sử dụng cân thực phẩm
- Các số liệu nutritional có thể khác nhau tùy theo nguồn và cách chế biến

## 🔄 Cập Nhật Tương Lai

Những tính năng có thể thêm vào:
- 📱 Giao diện responsive tốt hơn
- 🎯 Đặt mục tiêu dinh dưỡng cho mỗi thành viên
- 💾 Export dữ liệu thành CSV
- 📧 Gửi báo cáo hàng tuần qua email
- 🔔 Thông báo khi vượt quá lượng calo
- 👥 Chia sẻ dữ liệu giữa các thiết bị

## 📞 Liên Hệ

Nếu có vấn đề hoặc đề xuất, vui lòng tạo issue hoặc liên hệ.

---

**Chúc bạn sử dụng ứng dụng vui vẻ! 🎉**
