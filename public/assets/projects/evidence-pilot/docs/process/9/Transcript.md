# Transcript đã biên tập – Buổi góp ý ngày 05/08/2026

- Thời lượng: khoảng 30 phút 33 giây
- Thành phần: Giảng viên hướng dẫn và nhóm sinh viên
- Nội dung chính: xác định lại trọng tâm hệ thống, sửa chức năng Claim/AI Review, quản lý nguồn tham khảo và hoàn thiện các sơ đồ trong report

> Bản này được biên tập từ transcript nhận dạng giọng nói tự động. Các câu lặp, câu ngoài lề và đoạn không nhận dạng được rõ đã được lược bỏ; thuật ngữ được chuẩn hóa để giữ đúng ý chính của buổi trao đổi. Đây không phải bản chép nguyên văn từng câu.

## 1. Xác định lại trọng tâm của hệ thống [00:00:00–00:03:20]

**Giảng viên:** Nhóm cần xác định rõ hệ thống đang giải quyết vấn đề gì. Không cần đi sâu vào việc paper thuộc loại lý thuyết, phân tích, phương pháp hay một nhóm luận điểm nào khác nếu nội dung đó không phục vụ trực tiếp cho bài toán chính.

**Nhóm sinh viên:** Hướng hiện tại là người dùng tải paper lên, hệ thống đọc nội dung và xác định những phần đang thiếu reference.

**Giảng viên:** Đúng, cần tập trung vào điểm đó. Hệ thống phải hỗ trợ người viết nhận ra câu hoặc đoạn nào cần nguồn tham khảo, sau đó tìm nguồn phù hợp trong collection. Những chức năng ngoài luồng này có thể làm sau nếu thật sự cần.

**Nhóm sinh viên:** Hiện hệ thống đang tách tài liệu tham khảo và paper đang viết thành hai loại. Tài liệu tham khảo chủ yếu ở dạng PDF để AI đọc và truy xuất; paper là nội dung người dùng trực tiếp chỉnh sửa.

**Giảng viên:** Cần mô tả rõ vai trò của từng loại tài liệu, tránh tạo hai khái niệm trùng nhau hoặc khiến người dùng không hiểu vì sao phải tách. Nguồn tham khảo dùng để đọc, đối chiếu và trích dẫn; paper của dự án là nội dung sinh viên đang viết và chỉnh sửa.

## 2. Collection và quyền bổ sung nguồn [00:03:21–00:05:14]

**Giảng viên:** Collection ban đầu do ai tạo và cung cấp nguồn?

**Nhóm sinh viên:** Giảng viên tạo collection và đưa các paper liên quan vào.

**Giảng viên:** Nếu chỉ dùng nguồn do giảng viên cung cấp thì quy trình sẽ quá bị động. Giảng viên chỉ cần cung cấp những tài liệu nền tảng ban đầu. Trong quá trình viết, sinh viên là người biết mình đang thiếu thông tin hoặc cần thêm nguồn nào, vì vậy sinh viên phải được chủ động bổ sung tài liệu vào collection của dự án.

**Nhóm sinh viên:** Như vậy collection của dự án gồm nguồn do giảng viên chia sẻ và nguồn do sinh viên tự tải lên.

**Giảng viên:** Đúng. Việc “chỉnh sửa nguồn” ở đây nên được hiểu là thêm hoặc quản lý nguồn trong collection, không phải sửa nội dung của tài liệu gốc. Tài liệu nguồn chỉ dùng để tham khảo, truy xuất và đối chiếu.

## 3. Sửa lại chức năng Claim và AI Review [00:05:15–00:11:18]

**Nhóm sinh viên:** Thiết kế hiện tại cho AI review toàn bộ paper, xác định section nào thiếu claim hoặc thiếu dữ liệu. Hệ thống còn phân loại claim theo các nhóm như phân tích, phương pháp, lý thuyết và chấm điểm claim theo một số tiêu chí.

**Giảng viên:** Vấn đề không nằm ở việc AI có thể tạo ra một nhận xét hay không. Vấn đề là dựa vào đâu để biết nhận xét đó đúng. Nếu hệ thống nói một đoạn “thiếu căn cứ” hoặc “thiếu reference”, nhóm phải giải thích được:

1. Vì sao câu hoặc đoạn đó cần dẫn nguồn?
2. Tiêu chí đánh giá được lấy từ tài liệu hay nghiên cứu nào?
3. Tiêu chí có phù hợp với section đang được kiểm tra hay không?
4. Kết quả AI được trình bày là gợi ý hay là kết luận chắc chắn?

**Giảng viên:** Không thể chỉ nói rằng các tiêu chí được đưa vào prompt hoặc tìm thấy trên mạng. Vì đề tài liên quan đến nghiên cứu khoa học, mỗi tiêu chí quan trọng đều phải có cơ sở và nguồn chứng minh. Nhóm cần chỉ ra paper, hướng dẫn học thuật hoặc tài liệu đáng tin cậy đã được dùng để xây dựng tiêu chí.

**Nhóm sinh viên:** Nhóm dự kiến cho AI quét từng câu, tìm câu có khả năng cần reference và gợi ý nguồn liên quan.

**Giảng viên:** Đó mới là luồng cần tập trung. Sinh viên phải viết nội dung trước, sau đó chủ động bấm **Review/Scan**. Hệ thống kiểm tra nội dung của section, chỉ ra đúng câu nào cần căn cứ và giải thích lý do. Không có nội dung thì không có gì để scan.

**Giảng viên:** Phần “luận điểm/claim” mà nhóm đang phân loại và chấm điểm là dư thừa so với yêu cầu chính. Không cần bắt người dùng tạo một claim riêng rồi mới kiểm tra. Hãy dùng trực tiếp nội dung sinh viên đã viết để xác định câu nào chứa một phát biểu cần được hỗ trợ bằng nguồn.

**Nhóm sinh viên:** Ở lần sửa này, phần Claim cũ nên được xử lý đến mức nào?

**Nhóm thống nhất:** AI Review mới phải hoạt động độc lập, không yêu cầu người dùng tạo Claim và không tự sửa hoặc xóa Claim cũ.

### Kết luận sửa phần Claim

| Nội dung | Thiết kế cũ | Thiết kế sau khi sửa |
|---|---|---|
| Vai trò của Claim | Một đối tượng/chức năng riêng để người dùng tạo, phân loại và chấm điểm | Luồng mặc định không còn yêu cầu Claim; việc nhận diện phát biểu cần căn cứ được tích hợp vào AI Review |
| Phạm vi review | Review toàn bộ paper trong một lần | Review theo từng section mà sinh viên đang viết |
| Đơn vị phân tích | Claim do người dùng nhập hoặc AI tạo | Câu hoặc đoạn có thật trong nội dung section |
| Kết quả | Loại claim và điểm số theo nhiều tiêu chí | Vị trí câu cần nguồn, lý do cần nguồn và gợi ý reference liên quan |
| Cơ sở đánh giá | Tiêu chí tự đưa vào prompt | Tiêu chí có nguồn học thuật, được giải thích và áp dụng theo từng loại section |
| Cách trình bày | AI đưa ra kết luận chung | AI đưa ra gợi ý có căn cứ để người viết kiểm tra và quyết định |

### Luồng Claim/Reference Check sau khi sửa

1. Sinh viên viết hoặc cập nhật một section của paper.
2. Sinh viên bấm **AI Review/Scan** tại section đó.
3. Hệ thống phân tích từng câu hoặc từng đoạn trong section.
4. Hệ thống đánh dấu những phát biểu có khả năng cần căn cứ hoặc citation.
5. Với mỗi phát biểu, hệ thống giải thích vì sao cần nguồn và truy xuất các reference phù hợp từ collection của dự án.
6. Sinh viên xem lại gợi ý, chọn nguồn phù hợp và chỉnh nội dung; AI không tự quyết định thay người viết.

**Giảng viên:** Quy tắc phải phù hợp với từng section. Ví dụ, cách kiểm tra Introduction không thể áp dụng máy móc cho Abstract hoặc mọi phần khác. Nhóm cần nghiên cứu và trình bày rõ section nào thường cần citation, loại phát biểu nào cần evidence và các trường hợp nào không cần.

## 4. Cách chứng minh AI Review hoạt động hợp lý [00:07:50–00:10:05]

**Giảng viên:** Khi bảo vệ, nhóm sẽ bị hỏi trực tiếp vì sao AI xác định một câu là thiếu reference. Vì vậy cần chuẩn bị phần giải thích nghiệp vụ, không chỉ trình diễn kỹ thuật gọi mô hình.

**Nhóm sinh viên cần làm rõ:**

- Nguồn hình thành bộ tiêu chí review.
- Quy tắc áp dụng cho từng section.
- Dữ liệu hoặc ví dụ dùng để kiểm tra quy tắc.
- Lý do một câu cụ thể được đánh dấu.
- Đoạn nội dung nào trong source được dùng làm căn cứ cho gợi ý.

**Giảng viên:** Nếu giải thích được các điểm trên thì mới chứng minh được hệ thống đang giải quyết đúng bài toán. Những phần cấu hình hoặc kỹ thuật phụ chỉ hỗ trợ cho luồng này, không phải trọng tâm để trình bày.

## 5. Tiến độ và minh chứng đóng góp [00:11:21–00:14:30]

**Giảng viên:** Đóng góp của từng thành viên chưa được thể hiện rõ. Nếu nhóm làm trên nhiều repository hoặc nhiều nhánh thì vẫn phải tập hợp được lịch sử công việc và cho thấy phần mỗi người đã thực hiện.

**Giảng viên:** Report đã được góp ý nhiều lần nhưng một số phần chưa thay đổi. Nhóm cần cập nhật đúng phiên bản mới nhất, nêu rõ ai phụ trách phần nào và bảo đảm các chỉnh sửa đã phản ánh vào tài liệu chung.

## 6. Hình ảnh, giao diện và mô hình dữ liệu [00:14:34–00:19:18]

**Giảng viên:** Các hình trong report phải có số hình, tiêu đề đúng định dạng và nội dung đủ rõ để đọc. Nếu hình lấy từ công cụ trực tuyến thì cần lưu hoặc đính kèm đường dẫn truy cập phù hợp, tránh để hình mờ hoặc không mở được.

**Giảng viên:** Những thành phần Claim không còn nằm trong luồng chính thì phải bỏ khỏi sơ đồ luồng mặc định. Nếu vẫn giữ implementation và dữ liệu legacy, report cần note rõ là đang tạm ẩn để tránh hiểu nhầm rằng dữ liệu đã bị xóa hoặc hệ thống vẫn bắt buộc người dùng thao tác với Claim.

**Giảng viên:** Phần giao diện đang phát triển đến đâu thì cập nhật ảnh đến đó. Phần User Guide mới cần ảnh giao diện hoàn chỉnh; các phần mô tả tiến độ có thể dùng giao diện hiện tại nhưng phải ghi rõ.

**Giảng viên:** Trước khi trình bày mô hình dữ liệu chi tiết, report cần có conceptual model để thể hiện các thực thể chính và quan hệ giữa chúng. Sau đó mới đi vào ERD hoặc mô hình chi tiết. Các hình phải được vẽ lại rõ ràng, không dùng sơ đồ AI sinh ra mà chưa kiểm tra.

## 7. Chốt lại AI Review theo section và việc lưu kết quả [00:19:23–00:21:08]

**Giảng viên:** AI Review không nên chạy cho toàn bộ paper trong một lần. Hãy cho người dùng review từng section để kết quả đúng ngữ cảnh, dễ đọc và dễ chỉnh sửa.

**Nhóm sinh viên:** Kết quả review hiện có thể bị mất khi tải lại trang.

**Giảng viên và nhóm thống nhất:** Kết quả review cần được lưu theo section. Khi nội dung section không đổi thì hiển thị lại kết quả đã có; khi nội dung thay đổi thì mới chạy review lại và lưu phiên bản mới. Có thể dùng dấu vết phiên bản hoặc hash nội dung để nhận biết thay đổi.

## 8. Tạo collection cho dự án [00:21:09–00:23:12]

**Nhóm sinh viên:** Hiện tại khi giảng viên chia sẻ collection cho dự án, toàn bộ nguồn trong collection được đưa vào dự án.

**Giảng viên:** Nên cho giảng viên chọn những source liên quan từ kho tài liệu của mình để tạo collection ban đầu cho nhóm. Sau khi sinh viên được gán vào dự án, sinh viên có quyền bổ sung thêm source khi phát hiện thiếu tài liệu trong quá trình viết.

**Giảng viên:** Paper đang viết và source tham khảo là hai đối tượng khác nhau. Người dùng chỉnh sửa paper; đối với source, người dùng chỉ thêm, chọn, xem hoặc loại khỏi collection theo quyền phù hợp, không sửa nội dung tài liệu gốc.

## 9. Use Case Diagram và ERD [00:23:13–00:26:22]

**Giảng viên:** Use Case Diagram cần thể hiện đúng chức năng và quan hệ. Các thao tác cơ bản như create, view, update và delete phải được đặt đúng chỗ. Nếu một use case tổng quát như “Manage Workspace” gồm nhiều use case con thì cần dùng quan hệ tổng quát hóa phù hợp; không nối tất cả use case bằng các đường không có ý nghĩa.

**Giảng viên:** Quan hệ giữa các thao tác phải phản ánh đúng thứ tự hoặc điều kiện nghiệp vụ. Ví dụ, phải tạo đối tượng trước rồi mới có thể thêm sinh viên vào. Chỉ dùng `include` hoặc `extend` khi đúng bản chất của quan hệ.

**Giảng viên:** Nhóm cần đối chiếu với report mẫu đã được gửi, tự hoàn thiện sơ đồ và bảo đảm Use Case Diagram khớp với chức năng thực tế. Đồng thời bổ sung conceptual model và cập nhật ERD cho nhất quán.

## 10. System Architecture và Class Diagram [00:26:56–00:30:33]

**Giảng viên:** System Architecture hiện tại chưa thể hiện được kiến trúc của hệ thống. Sơ đồ cần nhóm rõ các khối như front end, back end, AI service, cơ sở dữ liệu và dịch vụ bên thứ ba; sau đó thể hiện thành phần trong mỗi khối, cách chúng giao tiếp, dữ liệu đi như thế nào và phản hồi trở về đâu.

**Giảng viên:** Nhóm phải nêu rõ hệ thống đang theo mô hình monolith, microservices hay cách tổ chức nào khác. Sơ đồ phải khớp với code và hạ tầng đang chạy, không chỉ là một quy trình chức năng.

**Giảng viên:** Các mô hình dữ liệu và class diagram phải đối chiếu với ERD và implementation. Trước hết cần giới thiệu các entity chính của hệ thống, sau đó mới trình bày class theo từng nhóm chức năng. Sơ đồ hiện tại còn thiếu entity và thiếu phần giải thích, vì vậy cần kiểm tra lại với những thành viên đang phụ trách code rồi bổ sung đầy đủ.

## 11. Danh sách việc cần làm sau buổi góp ý

2. Tích hợp việc nhận diện phát biểu cần căn cứ vào **AI Review theo từng section**.
3. Với mỗi kết quả review, hiển thị câu/đoạn bị đánh dấu, lý do và reference gợi ý.
4. Tìm và trích dẫn nguồn học thuật cho bộ tiêu chí xác định câu cần evidence/citation.
5. Làm rõ quy tắc review khác nhau giữa các section của paper.
6. Lưu kết quả review theo section và chỉ chạy lại khi nội dung section thay đổi.
7. Cho phép giảng viên chọn source để tạo collection ban đầu và cho phép sinh viên bổ sung source trong quá trình viết.
8. Cập nhật report để loại bỏ mô tả Claim cũ và đồng bộ với luồng mới.
9. Chuẩn hóa tiêu đề, số thứ tự, độ rõ và phần giải thích của toàn bộ hình.
10. Sửa Use Case Diagram, bổ sung conceptual model, đối chiếu ERD, vẽ lại System Architecture và hoàn thiện Class Diagram theo code thực tế.

## Kết luận buổi trao đổi

Trọng tâm của đề tài không phải là tạo hoặc phân loại claim bằng AI. Trọng tâm là hỗ trợ sinh viên kiểm tra nội dung đã viết, xác định đúng phát biểu nào đang thiếu căn cứ, giải thích được vì sao cần citation và gợi ý nguồn phù hợp từ collection. Phần AI chỉ có giá trị khi nhóm chứng minh được cơ sở của tiêu chí review, áp dụng đúng theo từng section và để người viết kiểm soát quyết định cuối cùng.
