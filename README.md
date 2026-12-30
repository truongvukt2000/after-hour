# AFTER HOURS — Văn phòng vô tận

Game quan sát kinh dị tâm lý góc nhìn thứ nhất cho một người chơi. Bản 1.4.1, tiếng Việt. Văn phòng ở tầng **02** có **5 nhân viên** và **37 hiện tượng**, gồm 12 dễ, 10 vừa, 8 khó và 7 rất khó.

## Chơi ngay

[Chơi ngay trên GitHub Pages](https://truongvukt2000.github.io/after-hour/). Bản web và bản ngoại tuyến đều dùng đúng 5 khuôn mặt từ ảnh tham chiếu.

Mở **AFTER-HOURS.html** trong Edge hoặc Chrome có WebGL 2. Trong gói mã nguồn, tệp tương đương là **dist/index.html**. Không cần cài Node.js để chơi. Nếu trình xem tệp không cho khóa chuột, hãy mở bằng cửa sổ trình duyệt riêng. Khi trình duyệt chặn khóa chuột, có thể giữ và kéo chuột trên cảnh để nhìn quanh.

1. Bấm **Bắt đầu** hoặc Enter. Lượt đầu là văn phòng bình thường. Ghi nhớ đồ đạc, màn hình, vị trí và hành vi của các nhân viên. Đi hết tuyến đến B, lượt này không tính điểm. Nếu quay về A, lượt ghi nhớ sẽ lặp lại.
2. Rời sảnh A, đi chếch trái ở cuối lối ra để vào khoảng trống giữa D 08 và D 09. Đi hết lối giữa, rẽ phải theo biển B, qua các phòng họp và góc cây xanh.
3. Sau lượt ghi nhớ, **thấy bất thường thì quay về A**. **Bình thường thì đi qua B**. Đi sát cửa để chọn. Có thể quay lại ngay khi nhận ra bất thường.
4. Mỗi lượt tính điểm có **55% khả năng xuất hiện đúng một bất thường** và **45% khả năng bình thường**, kể cả lượt 8. Độ khó tăng theo số lần chọn đúng liên tiếp.
5. Đúng **8 lượt liên tiếp** để mở cửa thoát thật. Chọn sai sẽ đưa chuỗi về 0 và lượt tính điểm kế tiếp về mức dễ. Bấm **Chơi lại** để bắt đầu từ lượt ghi nhớ. Kỷ lục được giữ lại.

### Độ khó theo chuỗi

Lượt ghi nhớ luôn bình thường và không tính vào bảng. Trên màn hình, số bên trái là số lần đã chọn đúng liên tiếp. Ví dụ, **07 / 08** nghĩa là bạn đang ở lượt 8. Tỷ lệ ở cột cuối chỉ áp dụng khi lượt đó có bất thường.

| Lượt tính điểm | Chuỗi trước khi chọn | Độ khó nếu có bất thường |
| --- | --- | --- |
| 1–2 | 0–1 | 100% dễ |
| 3–4 | 2–3 | 100% vừa |
| 5 | 4 | 70% vừa, 30% khó |
| 6 | 5 | 40% vừa, 60% khó |
| 7 | 6 | 100% khó |
| 8 | 7 | 100% rất khó |

Ở lượt 8, nếu có bất thường thì trò chơi chọn một trong 7 hiện tượng rất khó và bạn phải quay về A. Nếu mọi thứ vẫn bình thường, đi qua B để thắng. Tỷ lệ 55% được xét riêng từng lượt, nên vẫn có thể gặp nhiều lượt bình thường liên tiếp.

Cổng A chỉ kích hoạt sau khi đi về phía trước hơn 1,76 m từ điểm xuất phát, qua biển tầng 02, rồi quay lại. Xoay người hoặc tì vào cửa không ghi thêm điểm. Cổng có chốt khóa trong suốt chuyển cảnh.

### Điều khiển

| Thao tác | Máy tính | Cảm ứng |
| --- | --- | --- |
| Di chuyển | W A S D | Cần ảo bên trái |
| Nhìn quanh | Chuột | Vuốt bên phải |
| Chạy | Giữ Shift | Chạm biểu tượng chạy để bật hoặc tắt |
| Tạm dừng | Esc | Nút ở góc trên phải |
| Chơi lại | Tạm dừng → Chơi lại | Tạm dừng → Chơi lại |

Khi đi bộ, tầm mắt giữ ở 1,62 m và máy quay không lắc. Tốc độ tăng dần khi bắt đầu di chuyển và giảm nhanh khi buông phím. Khi vừa di chuyển vừa giữ **Shift** trái hoặc phải, máy quay nhún nhẹ theo bước chạy. Nhả Shift là hết nhún. Giữ Shift lúc đứng yên hoặc tì vào tường không gây rung. Trên cảm ứng, nút chạy có tác dụng tương tự. Để luôn giữ máy quay ổn định, bỏ chọn **Cài đặt → Rung camera khi chạy**.

Nên dùng màn hình ngang và tai nghe. Hộp Cài đặt cho chỉnh độ nhạy, âm lượng và chất lượng Thấp/Vừa/Cao. Mức Thấp tắt phản chiếu và quầng sáng, giảm độ phân giải nội bộ. Thiết lập và kỷ lục lưu bằng LocalStorage trên trình duyệt hiện tại. Nếu trình duyệt chặn lưu, trò chơi vẫn chạy. Chuỗi đang chơi không được lưu qua lần tải lại.

### 5 nhân viên trong lượt ghi nhớ

- **Đầu dãy D 08, phía trái lối ra từ sảnh** có hai người. Người áo xanh ngồi gõ phím, người mặc polo nâu đeo kính đứng sau, cúi xuống và chỉ vào màn hình mã nguồn. Đi sang bên trái theo lối ngang để nhìn rõ bàn phím và màn hình.
- **D 12, bên phải sau chỗ rẽ về B**, trước phòng họp đầu tiên, có một nhân viên nữ vừa xem báo cáo vừa dùng chuột và bàn phím.
- **Áo polo đen, dây đeo đỏ** đứng cầm điện thoại ở cuối dãy D 08, bên trái ngay trước chỗ rẽ phải.
- **Áo sơ mi trắng** cầm bảng hồ sơ, đi sáu bước dọc cửa kính phòng Vân, dừng lại, quay người rồi đi ngược chiều. Hãy nhìn sang trái sau khi qua phòng Mộc. Việc anh ấy đi lại hoặc dừng một lát ở hai đầu là bình thường.

Khi sang lượt mới, trò chơi đưa cả 5 người về chỗ cũ trước khi chọn hiện tượng. Nếu có hai người đổi chỗ, họ vẫn giữ khuôn mặt, trang phục và phụ kiện của mình. Nhớ cả người ngồi, người đứng phía sau và người đi lại sau kính. Một số hành vi chỉ bắt đầu khi bạn tới gần. Tạm dừng cũng dừng chuyển động của các nhân viên.

Tiếng gõ phím, tiếng chuột và tiếng bước chân phía sau kính đi theo vị trí người thực hiện. Khi nhân viên dừng tay hoặc dừng đi, âm thanh tương ứng cũng ngừng.

Năm ảnh tham chiếu được ánh xạ lên các mô hình đầu 3D. Gáy và góc nghiêng được dựng ước lệ do mỗi người chỉ có một ảnh. Cổ áo và khớp gáy của người mặc áo đen và áo trắng được dựng riêng để giữ cằm nối với cổ khi nghiêng đầu. **Bản web công khai tải đủ năm ảnh từ GitHub Pages. Bản HTML và gói mã nguồn cũng chứa năm ảnh này.** Trò chơi không yêu cầu tài khoản hay quyền truy cập máy ảnh.

### Màn hình và cửa sổ

Màn hình trên bàn, hai màn hình phụ và năm laptop hiển thị bốn loại nội dung gồm mã nguồn, biểu đồ, bảng tính và sơ đồ mặt bằng. Đây là giao diện minh họa dựng tại chỗ, không sử dụng dữ liệu làm việc thật. Một số màn hình đã sáng từ lúc bắt đầu. Ghi nhớ trạng thái của từng máy trước khi quyết định.

Đi hết lối giữa D 08 và D 09, nhìn thẳng trước khi rẽ phải để thấy cửa sổ. Có thể đi thêm vài bước giữa hai bàn nhóm để ngắm các tòa nhà bên sông và ánh sáng trên cầu. Cảnh thành phố là cảnh hư cấu. Không cần đi tới cửa sổ để hoàn thành lượt.

## Mặt bằng

Hai sơ đồ được dùng để xác định vị trí và tuyến đi. Ảnh gốc 712 × 286 px, gốc tọa độ ở trên trái. Chọn 0,11 m/px theo độ sâu bàn 0,84 m và khoảng cách giữa ghế 1,65 m. Tầm mắt 1,62 m, trần 3,05 m, bán kính va chạm 0,265 m. Nhân vật đi 2,75 m/s hoặc chạy 5,1 m/s. Không có số đo thực địa. Xem thêm `docs/KE-HOACH.md` và `src/world/plan.ts`.

| Vị trí | Tọa độ ảnh X, Z |
| --- | --- |
| Sảnh nhô ra, cửa A | 307,8 và 276 |
| Xuất phát | 307,8 và 250 |
| Lối ngang dưới cụm bàn | 307,8 và 175,5 |
| Bắt đầu lối giữa | 296,5 và 175,5 |
| Rẽ phải ở hành lang trên | 296,5 và 81 |
| Phòng họp và góc cây | 512 và 81 |
| Cửa B bổ sung | 695 và 81 |

Cả tuyến dài khoảng 63 m từ điểm xuất phát đến ngưỡng chọn B. Các phòng họp đóng vách kính. Mọi hiện tượng đều có góc quan sát trên đường chính.

## Chạy mã nguồn

Dùng Node.js 22.12+ hoặc 24 và npm. Bản bàn giao đã kiểm tra trên Node 24.24.0. Từ thư mục có `package.json`, chạy trong PowerShell hoặc terminal.

```sh
npm ci
npm run dev
```

Mở địa chỉ Vite in ra, thường là `http://localhost:5173`. Trên Windows nếu PowerShell không cho chạy npm.ps1, dùng `npm.cmd` và `npx.cmd` tương ứng.

### Build và đưa lên hosting tĩnh

Để tự lưu trữ, giải nén **AFTER-HOURS-web.zip** rồi tải toàn bộ nội dung lên máy chủ tĩnh. GitHub Pages phục vụ các tệp từ thư mục gốc của nhánh **gh-pages**.

Tạo bản HTML ngoại tuyến trong `dist/` và chạy thử bằng các lệnh sau.

```sh
npm run build
npm run preview
```

Lệnh `npm run build` kiểm tra TypeScript rồi gói toàn bộ mã, ảnh, âm thanh tổng hợp và phông chữ trong `dist/index.html`. Chạy `npm run build:web` để tạo bản web trong `dist-web/` với tài nguyên riêng và không có bảng debug. Dùng đường dẫn tương đối để đặt trong thư mục con. Giữ nguyên thư mục `assets` cùng cấp với `index.html`.

### Chế độ kiểm thử

Dùng bản ngoại tuyến hoặc máy chủ phát triển. Thêm `?debug=1` vào cuối địa chỉ để mở bảng kiểm thử. Nếu mở tệp bằng cách nhấp đúp, thêm `#debug` rồi tải lại. Bấm F2 hoặc nút DEV để mở và đóng bảng. Chế độ này không ghi kỷ lục. Bản GitHub Pages đã loại bỏ bảng này.

- Chọn **Bình thường**, **Ngẫu nhiên** hoặc một ID. Đặt seed số nguyên, tỷ lệ phần trăm và chuỗi từ 0 đến 7.
- **Áp dụng** bắt đầu lượt thử tại sảnh. **Góc quan sát** đặt camera trên tuyến để nhìn thẳng vào hiện tượng. Chọn trực tiếp ID để xem một hiện tượng ở bất kỳ độ khó nào. Để thử lượt cuối theo luật chơi, chọn **Ngẫu nhiên**, đặt chuỗi **7** và tỷ lệ **55**. Đổi seed để thử tình huống khác. Dùng `seat-swap`, `guide-swap` hoặc `patrol-swap` để kiểm tra ba lần đổi chỗ. Bấm F2 để thử tiếp.
- **Khối xám** hiển thị hình khối kiểm tra bố cục, ghế và cổng. Bỏ chọn rồi Áp dụng để quay về cảnh đầy đủ.
- Bảng cho biết trạng thái lượt, khóa cổng A, thời gian, tọa độ, hướng, số tam giác và lệnh vẽ. Đường màu xanh là tuyến đi, chấm trắng là người chơi. Xóa tham số debug và tải lại để về chế độ thông thường.

### Cấu trúc

| Thư mục | Nội dung |
| --- | --- |
| `src/game` | Điều khiển, người chơi, cổng, trạng thái, bộ chọn hiện tượng, chuyển cảnh, âm thanh và lưu thiết lập |
| `src/world` | Bản đồ, va chạm theo ô, bố cục nội thất, nhân vật, lưới 3D, vật liệu, ánh sáng và hiệu ứng |
| `src/ui` | Menu, HUD, sơ đồ hướng dẫn và bảng debug |
| `src/art` | Năm ảnh chân dung, nền thành phố, hình menu và hình kết thúc |
| `tests` | Kiểm tra logic, va chạm, lưu trữ và Playwright |
| `tools` | Đo hiệu năng, xuất ảnh tuyến đi, lập bảng đối chiếu và đóng gói giấy phép |

Các chi tiết lặp dùng InstancedMesh, chia theo vùng để loại bỏ phần ngoài tầm nhìn. Sàn dùng ảnh phản chiếu thu nhỏ. Ánh sáng tĩnh và bóng tiếp xúc được tính sẵn lúc khởi tạo. Các nhân vật có khớp vai, khuỷu, cổ tay và đầu. Hai người ngồi tại D 08 và D 12 sử dụng cùng tọa độ với ghế và bàn phím. Các phản ứng khi tới gần dùng `src/world/attention.ts` và `src/world/coworkers.ts`. Mô-đun `src/world/patrol.ts` giải chuyển động của hai chân theo vị trí đặt chân, còn `src/world/staff.ts` quản lý người đi sau kính. `src/world/collar.ts` dựng cổ áo và xác định điểm xoay đầu. Nội dung màn hình trong `src/world/displays.ts`, cảnh ngoài cửa kính trong `src/world/skyline.ts`. Web Audio tự tổng hợp bước chân, điều hòa, quạt máy, âm phòng họp, máy in, tiếng gõ kính và chuyển cảnh. Không có nhạc hoặc tài sản lấy từ trò chơi tham chiếu. Nền menu, hình bình minh và ảnh toàn cảnh thành phố được tạo bằng ImageGen tích hợp. Các tòa tháp gần cửa sổ được dựng thành hình khối 3D để thay đổi góc nhìn khi di chuyển. Xem prompt trong `docs/KEY-ART.md`. Giấy phép Three.js và các phông chữ kèm trong `THIRD_PARTY_NOTICES.txt`.

### Mở rộng hiện tượng

`src/game/engine.ts` quản lý seed, xác suất và vòng đời. Tỷ lệ có hiện tượng mặc định 55%, còn lại là bình thường. Lượt ghi nhớ bỏ qua bộ chọn. Bộ chọn xét khả năng xuất hiện, chọn mức theo bảng `STAGES` dựa trên `progress` rồi mới chọn ID. Việc thêm bẫy vào một mức không làm thay đổi tỷ lệ giữa mức vừa và khó ở lượt 5 và 6. Mỗi lượt chơi chỉ chọn tối đa một ID, loại trừ ID bất thường gần nhất. Không đổi ID khi nhìn quanh. Hàm clear gọi reset trước khi áp dụng ID mới.

Trong mô-đun dựng khu vực, đăng ký qua `Events.add`, `Events.swap` hoặc `Events.transform`. Mỗi mục có ID duy nhất, khu vực, mức khó, mô tả, góc kiểm tra, điều kiện, apply, reset và tùy chọn tick. Góc kiểm tra dùng tọa độ ảnh của camera và mục tiêu, cộng chiều cao mục tiêu tính bằng mét. Hoàn nguyên cả vật thể, ánh sáng và va chạm thay đổi. Thêm tên hiển thị vào `tools/report.mjs` để xuất báo cáo.

## Kiểm tra và hiệu năng

```sh
npx playwright install chromium --only-shell
npm run check
```

Chạy riêng `npm test` cho unit test. Sau khi build, `npm run e2e` tự mở máy chủ preview cục bộ ở cổng 4295. Để kiểm tra bằng Edge có sẵn trên Windows và xuất bảng ảnh, chạy PowerShell như sau.

```powershell
$env:EDGE='1'
$env:EVIDENCE='1'
npm.cmd run check
node tools/report.mjs
node tools/bench.mjs 1440 900 high medium low
node tools/review.mjs
```

Bảng ảnh xuất ở `test-results/doi-chieu.html`. Bản trong kho Git là `docs/doi-chieu.html`. Mở tệp bằng trình duyệt, lọc theo độ khó rồi nhấn vào ảnh để so sánh trạng thái bình thường với bất thường. Tệp đối chiếu trong bản bàn giao là **Doi-chieu-37-hien-tuong.html** và có tiết lộ đáp án. Lưu lại trước khi chạy lần kiểm thử Playwright tiếp theo vì thư mục kết quả sẽ được tạo lại. Script đo hiệu năng yêu cầu Edge trên máy.

| Hạng mục đã kiểm tra | Kết quả |
| --- | --- |
| TypeScript và build Vite | Đạt. Một tệp HTML khoảng 10,4 MB |
| Unit test | 25/25. Kiểm tra giới hạn độ khó, chọn ngẫu nhiên, chuyển động, va chạm, trạng thái cổng, chuỗi thắng và lưu kỷ lục. |
| Kiểm thử trình duyệt | Edge 159 với GPU Intel Iris Xe và Chromium 161 dùng SwiftShader đều đạt 8/8 nhóm Playwright. Không ghi nhận lỗi console hoặc ngoại lệ trang trong các ca này. |
| Nhân viên và camera | Có đúng 5 người với 5 khuôn mặt khác nhau. Kiểm tra 5 hành vi, 3 cặp đổi chỗ, 2 thay đổi phụ kiện, khôi phục ghế và tuần tra. Camera đi bộ ổn định và chỉ nhún khi chạy. |
| Độ khó | 15.000 lần chọn ở mỗi lượt trong kiểm thử logic. Trên trình duyệt, kiểm tra 500 chuỗi đủ 8 lượt khi ép bất thường và 2.000 lần chọn ở lượt 8 với tỷ lệ mặc định. Chỉ ghi nhận bất thường rất khó hoặc lượt bình thường ở lượt cuối. |
| Bàn phím và chuột | Đi từ sảnh A qua đúng hai chỗ rẽ tới B, kiểm tra lượt ghi nhớ không tăng điểm và sau đó thực sự quay về A bằng phím |
| A khi có / không có bất thường | Tăng 1 / về 0 |
| B khi có / không có bất thường | Về 0 / tăng 1 |
| Thắng | Tám quyết định đúng liên tiếp, cổng mở, hiện cảnh bình minh và có thể chơi lại |
| Kiểm tra hình ảnh | 37/37 cặp ảnh có thay đổi. Edge ghi nhận 130–329.382 pixel thay đổi. Khi khôi phục, Edge và Chromium còn 0 pixel khác theo ngưỡng kiểm thử. |
| Mobile mô phỏng | 844 × 390 và 390 × 844, cần trái, vuốt phải đồng thời, chạy, tạm dừng, khởi động lại, trở về menu và hướng dẫn |
| Ngoại tuyến | Mở bằng file URL với các yêu cầu HTTP/HTTPS bị chặn. Đã kiểm tra thiết lập sau tải lại, tắt âm, khóa chuột, tạm dừng và chơi lại |
| Hiệu năng | Edge 159 headless, Intel Iris Xe, viewport 1440 × 900. 5 điểm xoay camera × 3 mức chất lượng, mỗi điểm 1,8 giây. Mẫu đạt xấp xỉ 60 FPS, phân vị 95 của thời gian khung 16,8–16,9 ms. |

Bài đi tuyến dùng phím và chuột từ sảnh. Bài xác minh ma trận bốn lựa chọn và chuỗi thắng đưa người chơi sát ngưỡng bằng công cụ thử rồi dùng phím để đi qua cổng. Kiểm tra hình ảnh so sánh canvas ở cùng góc, cùng thời điểm nhiễu. Ngưỡng số pixel tính theo tổng chênh lệch tuyệt đối ba kênh màu lớn hơn 54 khi bật, lớn hơn 6 khi khôi phục. Ảnh trong trang đối chiếu là ảnh JPEG để xem, số liệu đo trước bước nén.

Giới hạn kiểm chứng gồm chưa thử trên điện thoại vật lý, Safari/iOS hoặc Firefox. Bản GitHub Pages đã được mở bằng Edge trên máy tính và mô phỏng cảm ứng. Hiệu năng mẫu đo bằng requestAnimationFrame, không đảm bảo cùng tốc độ trên máy khác. Kiểm tra âm thanh xác nhận AudioContext chạy và điều khiển âm lượng hoạt động, chưa đo chất lượng âm học trên tai nghe người chơi.

## Danh sách hiện tượng

Phần này tiết lộ đáp án. Số thứ tự của các mục cũ được giữ để tiện đối chiếu. Bản 1.4 khôi phục mục 10 và 25, đồng thời bổ sung 10 mục từ 33 đến 42. Các mục 06–08 là ba cặp đổi chỗ giữa năm nhân viên. Bản 1.4.1 thêm mục 43, chỉ xuất hiện khi có bất thường rất khó ở lượt 8.

| Số | ID | Khu vực | Độ khó | Hiện tượng |
| --- | --- | --- | --- | --- |
| 01 | `wave` | Cuối dãy D 08 | Dễ | Người mặc áo đen nghiêng đầu và vẫy tay chậm, lặp đi lặp lại. |
| 02 | `knock` | Kính phòng Vân | Dễ | Người áo trắng dừng đi lại và gõ liên tục lên kính phòng Vân. |
| 03 | `stare` | Đầu dãy D 08 | Vừa | Người đang gõ phím đột ngột dừng tay, ngẩng đầu và nhìn theo bạn. |
| 04 | `point` | Đầu dãy D 08 | Dễ | Người đeo kính ngừng chỉ vào màn hình, đứng thẳng và chỉ tay theo bạn. |
| 05 | `hush` | Dãy D 12 | Vừa | Người xem báo cáo quay sang bạn và đưa ngón tay lên môi ra hiệu im lặng. |
| 06 | `seat-swap` | Dãy D 08 và D 12 | Khó | Người gõ phím và người xem báo cáo đổi ghế giữa D 08 và D 12. |
| 07 | `guide-swap` | Hai đầu dãy D 08 | Vừa | Người áo đen cầm điện thoại đứng sau ghế lập trình viên. Người đeo kính đứng ở cuối dãy D 08. |
| 08 | `patrol-swap` | Cuối dãy D 08 và phòng Vân | Vừa | Áo trắng đứng ở cuối dãy D 08. Người áo đen cầm điện thoại đi sau kính phòng Vân thay anh ấy. |
| 10 | `backwards` | Đầu dãy D 09 | Khó | Ghế xanh nhạt ở đầu dãy D 09 quay lưng về phía bàn. |
| 11 | `restless` | Cuối lối giữa | Dễ | Một ghế bên phải tự trượt ra sát hành lang rồi lùi vào. |
| 13 | `wrong-desk` | Đầu dãy bên phải | Khó | Mã bàn D 09 trên mặt trước đổi thành D 99. |
| 14 | `overtime` | Đầu dãy bên phải | Vừa | Máy ở đầu dãy D 09 tự sáng, hiện màn hình khóa. |
| 15 | `warning` | Hành lang trên | Dễ | Màn hình khóa bên cạnh lối giữa đổi sang thông báo đỏ QUAY LẠI. |
| 17 | `archive` | Dãy D 09 | Dễ | Chồng bìa hồ sơ cao quá đầu người giữa lối bàn. |
| 18 | `coffee` | Dãy D 08 | Vừa | Cốc cà phê lơ lửng trên mặt bàn, những giọt nước đứng yên. |
| 19 | `floor-zero` | Sảnh A | Vừa | Biển tầng 02 bên trái sảnh đổi thành tầng 00. |
| 20 | `stay` | Sảnh A | Dễ | Áp phích thứ hai bên phải chỉ còn dòng chữ ĐỪNG ĐI. |
| 21 | `print-job` | Khu in ấn | Dễ | Máy in trong sảnh tự quét, nhả giấy liên tục, giấy vương trên sàn. |
| 22 | `pulse` | Hành lang trên | Dễ | Ba đèn phía phòng Mộc đồng loạt tắt rồi sáng theo nhịp chậm. |
| 23 | `counterclock` | Cột cạnh lối rẽ | Vừa | Kim giây đỏ của đồng hồ ở chỗ rẽ phải chạy ngược rất nhanh. |
| 25 | `lost-name` | Phòng Mộc | Khó | Biển phòng 01 MỘC đổi thành 00 MẤT. |
| 27 | `eyes` | Phòng Vân | Dễ | Một đôi mắt mở to trên màn hình phòng Vân. |
| 28 | `scarlet` | Góc xanh | Dễ | Cây lớn trước vách kính chuyển thành màu đỏ thẫm. |
| 29 | `roots` | Góc xanh | Vừa | Chậu cây sát mặt kính mọc ngược từ trần. |
| 30 | `inverted` | Khu phía đông | Vừa | Biển tầng 02 ở khu phía đông bị treo ngược. |
| 32 | `lockdown` | Cổng B | Dễ | Cụm đèn báo đỏ xuất hiện ngay trước lối B. |
| 33 | `wrong-way` | Lối giữa D 08 và D 09 | Khó | Mũi tên tròn trên sàn đầu lối giữa quay ngược về sảnh A. |
| 34 | `screens-crossed` | Lối giữa D 08 và D 09 | Khó | Hai màn hình trên tay đỡ đổi nội dung. Bản vẽ sang D 09, mã nguồn sang D 08. |
| 35 | `quiet-printer` | Khu in ấn | Khó | Biển trên máy in đổi từ KHU IN ẤN thành KHU IM LẶNG. |
| 36 | `missing-pass` | Cuối dãy D 08 | Khó | Người áo đen vẫn cầm điện thoại nhưng không còn dây đỏ và thẻ nhân viên. |
| 37 | `paper-moon` | Sảnh A | Rất khó | Hình tròn sáng trên áp phích đầu tiên bên phải sảnh bị khuyết thành hình trăng lưỡi liềm. |
| 38 | `desk-swap` | Đầu dãy D 08 | Rất khó | Cốc cà phê và cuốn sổ xanh của lập trình viên đổi vị trí cho nhau. |
| 39 | `dial-swap` | Đồng hồ cạnh lối rẽ | Rất khó | Số 3 và số 9 đổi chỗ trên mặt đồng hồ. Kim vẫn chạy đúng chiều. |
| 40 | `low-handle` | Dãy tủ cạnh góc xanh | Rất khó | Tay nắm thứ ba từ trái sang trên dãy bốn cánh tủ nằm ở phần dưới cánh tủ thay vì sát mép trên. |
| 41 | `clip-down` | Kính phòng Vân | Rất khó | Người áo trắng vẫn đi lại nhưng cầm ngược bảng hồ sơ. Kẹp giấy nằm ở mép dưới. |
| 42 | `extra-reader` | Cổng B | Rất khó | Một đầu đọc thẻ thứ hai xuất hiện phía trên đầu đọc bên phải cổng B. |
| 43 | `wrong-file` | Màn hình trên tay đỡ ở D 09 | Rất khó | Tệp đang mở đổi từ office.ts sang board.ts ở cả tab và danh sách bên trái. Mã vẫn có 17 dòng, từ 14 đến 30. |

**Cách nhận biết mục 43.** Đi trong lối giữa D 08 và D 09, nhìn màn hình trên tay đỡ bên phải. Ở lượt ghi nhớ, thanh chọn màu xanh nằm trên `office.ts`, ngay dưới `timeline.ts`. Khi có bất thường, thanh chọn dịch xuống hai hàng tới `board.ts`, ngay dưới `colors.ts`. Tên tab thay đổi và dòng 20 chuyển từ `renderOffice(rooms)` sang `renderBoard(tasks)`. Hai dòng 16 và 19 vẫn trống, dòng 22 vẫn được tô sáng. Màn hình D 08 giữ nguyên.
