# Checklist nội bộ hoàn thiện chức năng theo phản hồi hội đồng 18-08-2026

> Cập nhật quyết định 2026-09-12: AI self-check và Citation Review là công cụ hỗ trợ từng Student, độc lập với nộp review. Submit/resubmit hiện dùng readiness, fingerprint, xác nhận của assignee và submitted snapshot; không dùng review/score/semantic threshold làm gate. Xem [walkthrough self-check và review submission](../../test-evidence/test-cases/frontend-section-self-check-review-submission-walkthrough-vi.md) và [kết quả xác nhận section ngày 09-09](../../test-evidence/test-results/section-confirmation-20260909-vi.md). Các ID cũ phụ thuộc F01 gate được ghi là “đã thay thế”, không được đánh dấu như một implementation threshold.

## 1. Phạm vi và các quyết định đã chốt

Checklist này chỉ theo dõi những chức năng cần sửa hoặc hoàn thiện trong sản
phẩm. Không theo dõi deadline, phân công, report, slide, sơ đồ, lời trình bày,
rehearsal hoặc ký duyệt.

Các quyết định cố định:

- Phần trăm xuất hiện sau Section Citation Review là score xếp hạng candidate do
  Qdrant trả về và FE hiển thị bằng `round(score * 100)`. Dense-only dùng cosine;
  khi có sparse vector, backend dùng dense + sparse với RRF, nên không mô tả mọi
  score là cosine thuần hoặc xác suất đã hiệu chỉnh.
- Ngưỡng của Instructor là ngưỡng semantic relevance tối thiểu. Candidate có
  điểm cao hơn hoặc bằng ngưỡng mới đạt điều kiện relevance; không dùng quy tắc
  “vượt ngưỡng là lỗi”. Đây vẫn là yêu cầu chưa triển khai.
- Điểm semantic search không phải AI accuracy, plagiarism percentage, evidence
  strength, quan hệ SUPPORTS/CONTRADICTS hoặc quyết định cuối của người dùng.
- Mỗi section chỉ có một assignee. Reassign sẽ thay thế assignee hiện tại; không
  xây multi-author editing.
- Mọi checkbox giữ nguyên [ ] cho tới khi source, automated test và runtime flow
  liên quan đều được xác minh.

### Bằng chứng cập nhật 12-09-2026

- Source hiện hành đã được đối chiếu trên BE, FE và model service. Các path cũ
  `CitationReviewList.jsx` và `ReviewSpace.jsx` không còn tồn tại; workspace review
  dùng `WorkspaceLayout.jsx`, `useInstructorReview.js` và các panel dùng chung.
- Focused BE hiện hành: **140/140 PASS**. Lượt chạy thường ban đầu có 2
  `QdrantClientImplTest` lỗi Windows loopback trước assertion; cả hai PASS khi chạy
  lại bằng `jdk.net.unixdomain.tmpdir` riêng theo runtime recipe đã lưu.
- FE hiện hành: **75/75 PASS** và production build PASS. Build còn cảnh báo chunk
  lớn đã biết.
- Runtime được tái đối chiếu từ [Citation Review](../../test-evidence/test-results/frontend-citation-review-report-2026-08-11-CR-FE-20260811-120708-vi.md),
  [route walkthrough 25-08](../../test-evidence/test-results/frontend-route-walkthrough-test-report-2026-08-25-e2e-20260825-1820-vi.html),
  [feedback theo vòng 08-09](../../test-evidence/test-results/mentor-feedback-rounds-2026-09-08.md)
  và [section confirmation 09-09](../../test-evidence/test-results/section-confirmation-20260909-vi.md).

## 2. Thứ tự chức năng cần xử lý

| Ưu tiên | ID | Chức năng | Hiện trạng 12-09-2026 | Kết quả cần đạt |
| --- | --- | --- | --- | --- |
| P0 | F01 | Semantic score và threshold | **PARTIAL:** label/help/relation đã rõ hơn; chưa có project threshold hoặc Meets/Below | Cấu hình được threshold và áp dụng nhất quán, không gắn với submit gate |
| P0 | F02 | Citation Review cho Instructor | **PARTIAL:** Instructor đọc được cached/source-match ở BE và workspace vẫn read-only; chưa thể chạy hoặc thấy panel Citation Review | Instructor xem hoặc chạy lại review trong shared workspace |
| P0 | F03 | Source evidence và locator | **PARTIAL:** có source/chunk ID, quote, relation và extracted-passage viewer; chưa có page/heading/block locator | Mỗi finding mở đúng paper, quote và locator thật khi extraction có dữ liệu |
| P0 | F04 | Feedback anchor và review lifecycle | **ĐÃ TRIỂN KHAI, LIVE PASS:** one-way feedback, Return, revise, confirm, resubmit, Approve và immutable snapshot; còn phải gỡ test bypass trước nghiệm thu cuối | Luồng khép kín, đúng quyền và không mất dữ liệu |
| P1 | F05 | Một assignee cho mỗi section | **PARTIAL:** single-assignee API/UI và attribution đã có; còn thiếu acceptance riêng cho unassign/notification/concurrent reassign | Enforce nhất quán ở DB/BE/FE và attribution đúng |
| P1 | F06 | Contribution theo Student | **PARTIAL:** filter, contribution cards, feedback counts và edit history đã có; một số chi tiết/runtime case chưa đủ bằng chứng đóng | Instructor lọc và xem contribution evidence từng Student |
| P1 | F07 | Kiểm thử chức năng xuyên vai trò | **PARTIAL:** focused current 140/140 BE, 75/75 FE và các live flow chính đã PASS; threshold, page locator và Instructor Citation Review còn mở | Có unit/integration/FE/runtime checks cho toàn bộ flow chính và unhappy path |

## 3. F01 — Semantic score và Instructor threshold

### 3.1. Chuẩn hóa ý nghĩa và hiển thị score

- [x] **F01-01 — Label đúng contract.** Dùng “Retrieval similarity” / “Tương đồng
  truy hồi”, không dùng label khiến người dùng hiểu là AI accuracy hoặc plagiarism.
- [x] **F01-02 — Hiển thị phần trăm nhất quán.** Một quy tắc duy nhất chuyển
  score nội bộ sang 0-100%; không có màn hình nhân 100 hai lần hoặc hiển thị lẫn
  0-1 và 0-100.
- [x] **F01-03 — Giải thích ngắn, không hiệu chỉnh quá mức.** Tooltip/help text
  nói đây là similarity dùng cho semantic retrieval, không phải citation accuracy
  hoặc evidence strength; không khẳng định hybrid RRF là cosine thuần.
- [x] **F01-04 — Giữ các semantic riêng biệt.** UI tách rõ:
  semantic score, evidence relation, evidence strength, Student action và
  Instructor judgment.
- [ ] **F01-05 — Không ẩn candidate dưới ngưỡng.** Vẫn hiển thị để audit nhưng
  gắn trạng thái “Below threshold”; candidate đạt ngưỡng gắn “Meets threshold”.

Source chính cần kiểm tra:

- EvidencePilot/FE/src/components/features/InlineCitationCard.jsx
- EvidencePilot/FE/src/pages/Student/WorkspaceLayout.jsx
- EvidencePilot/BE/src/main/java/com/evidencepilot/service/impl/QdrantClientImpl.java
- EvidencePilot/BE/src/main/java/com/evidencepilot/service/impl/SourceMatchingService.java

### 3.2. Cấu hình threshold

- [ ] **F01-06 — Thêm cấu hình ở project.** Instructor cấu hình một
  minimum semantic relevance percentage dùng chung cho project.
- [ ] **F01-07 — Không thêm section override.** Chỉ bổ sung override theo section
  khi có yêu cầu riêng; mặc định giữ một giá trị project-level.
- [ ] **F01-08 — Validation.** Chỉ nhận số trong khoảng 0-100; từ chối null,
  NaN, giá trị âm, lớn hơn 100 và update từ người không có quyền.
- [ ] **F01-09 — Không tự đặt business default.** Existing project hiển thị
  “Not configured”; Instructor phải chọn giá trị trước khi rule được dùng.
- [ ] **F01-10 — Persistence.** Giá trị lưu ở backend/database và còn đúng sau
  hard refresh, logout/login và reload project.
- [ ] **F01-11 — Read contract.** Student được đọc threshold nhưng không sửa;
  Instructor của project được đọc/sửa; unrelated user bị từ chối.
- [ ] **F01-12 — Threshold change.** Khi Instructor đổi threshold, trạng thái
  Meets/Below của score đã lưu được tính lại từ score hiện có; không chạy lại
  semantic search nếu input/source không đổi.

### 3.3. Áp dụng threshold vào Citation Review

- [ ] **F01-13 — Candidate classification.** So sánh score và threshold ở một
  shared backend/domain rule hoặc một contract thống nhất; không lặp công thức
  khác nhau ở nhiều màn hình.
- [x] **F01-14 — Review freshness.** Cached review gắn với input fingerprint;
  result stale không được trình bày như result hiện hành. Freshness này không phải
  submit gate.
- [x] **F01-15 — Threshold không thay thế relation.** Candidate có score cao
  nhưng relation CONTRADICTS vẫn không được coi là supporting evidence.
- [x] **F01-16 — Score không tự resolve finding.** Student vẫn phải ghi nhận
  action/decision tách biệt khi dùng Evidence Trace; raw candidate score không tự
  động đóng finding và action này không phải submit gate.
- [ ] **F01-17 — Không có candidate đạt ngưỡng.** Hiển thị rõ trạng thái và hướng
  xử lý: thêm source, sửa nội dung hoặc chạy lại review sau khi thay đổi.
- [ ] **F01-18 — Instructor thấy cùng classification.** Student Workspace và
  shared Instructor review workspace dùng cùng threshold và cho cùng kết quả.

### 3.4. Submit gate — đã thay thế

- **F01-19–F01-24 — Không còn là policy triển khai.** Citation Review, finding
  action và semantic threshold không chặn submit/resubmit. Gate hiện hành nằm ở
  F04-07/F04-T06: server kiểm tra submission fingerprint, nội dung thay đổi sau
  Return và xác nhận section của đúng assignee.
- [x] **F01-25 — No automatic approval.** Citation Review/score không tự approve;
  nếu threshold được thêm sau này, Instructor vẫn là người return hoặc approve.

### 3.5. Kiểm thử F01

- [ ] **F01-T01.** Score bằng threshold được coi là đạt.
- [ ] **F01-T02.** Score thấp hơn threshold một đơn vị làm candidate Below.
- [x] **F01-T03.** Score cao nhưng relation CONTRADICTS không được coi là SUPPORTS.
- **F01-T04 — Chuyển sang review freshness.** Stale review không còn là submit
  blocker; regression freshness được theo dõi ở F01-14.
- [ ] **F01-T05.** Missing threshold bị từ chối với lỗi cụ thể.
- [ ] **F01-T06.** Student không sửa được threshold; Instructor ngoài project bị
  từ chối.
- [ ] **F01-T07.** Hard refresh giữ nguyên threshold và classification.
- **F01-T08 — Chuyển sang F04-T06.** Direct API submit được kiểm bằng readiness
  contract hiện hành, không bằng F01 threshold.

## 4. F02 — Citation Review cho Instructor

### 4.1. Backend access

- [ ] **F02-01 — Tách quyền review khỏi quyền sửa content.** Instructor có thể
  xem/chạy Citation Review nhưng không được cấp section content write access.
- [ ] **F02-02 — Assigned Instructor allowed.** Instructor phụ trách project
  được đọc cached review, source matches và chạy lại review.
- [ ] **F02-03 — Unrelated Instructor denied.** Instructor ngoài project nhận
  403 cho read, run và source-match endpoints.
- [x] **F02-04 — Assigned Student giữ nguyên quyền.** Không làm hỏng Student flow
  hiện tại.
- [ ] **F02-05 — Lifecycle access.** Instructor vẫn xem/chạy review khi project
  đang SUBMITTED_FOR_REVIEW hoặc RETURNED; không làm project read-only trở thành
  writable.
- [ ] **F02-06 — Không duplicate AI pipeline.** Dùng cùng
  SectionCitationReviewService, job queue, cache/fingerprint và source matching.

Source chính cần kiểm tra:

- EvidencePilot/BE/src/main/java/com/evidencepilot/controller/PaperController.java
- EvidencePilot/BE/src/main/java/com/evidencepilot/service/impl/CurrentUserServiceImpl.java
- EvidencePilot/BE/src/main/java/com/evidencepilot/service/impl/SectionCitationReviewService.java
- EvidencePilot/BE/src/main/java/com/evidencepilot/service/impl/AiEvaluationServiceImpl.java

Hiện trạng PARTIAL: read cached review và source-match dùng project access, nhưng
POST review vẫn yêu cầu section content write access. Instructor vì vậy vẫn không
chạy được Citation Review; không được suy diễn shared workspace là F02 đã xong.

### 4.2. Instructor view trong shared workspace

- [ ] **F02-07 — Thêm Citation Review panel/tab.** Instructor chọn section và
  thấy cached result mới nhất.
- [ ] **F02-08 — Hiển thị đủ result metadata.** Có reviewed time, provider/model,
  complete/partial, summary, findings và limitations.
- [ ] **F02-09 — Hiển thị semantic threshold.** Có score, threshold và trạng thái
  Meets/Below giống Student.
- [ ] **F02-10 — Hiển thị source candidates.** Có source identity, quote,
  relation và locator từ F03.
- [ ] **F02-11 — Run/re-run.** Instructor chạy lại được, thấy progress và không
  thể gửi trùng job khi job hiện tại đang chạy.
- [ ] **F02-12 — Stale handling.** Section đổi sau review thì panel báo stale và
  yêu cầu chạy lại.
- [x] **F02-13 — Read-only controls.** Không hiển thị insert citation, edit
  section hoặc Student-action controls cho Instructor.
- [ ] **F02-14 — Persistence.** Hard refresh/relogin vẫn mở được cached result và
  threshold classification.

Frontend nên tái sử dụng:

- EvidencePilot/FE/src/components/features/InlineCitationCard.jsx
- EvidencePilot/FE/src/pages/Student/WorkspaceLayout.jsx
- EvidencePilot/FE/src/hooks/useInstructorReview.js

### 4.3. Kiểm thử F02

- [ ] **F02-T01.** Assigned Instructor read/run thành công.
- [ ] **F02-T02.** Unrelated Instructor read/run nhận 403.
- [x] **F02-T03.** Instructor vẫn không thể update section content.
- [x] **F02-T04.** Student Citation Review không regression.
- [ ] **F02-T05.** Cached, stale, processing, partial, success, 429 và worker
  unavailable hiển thị đúng.
- [ ] **F02-T06.** Instructor và Student thấy cùng result/threshold trên cùng
  section version.

## 5. F03 — Source evidence, provenance và locator

### 5.1. Source identity và quote

- [x] **F03-01 — Source identity cơ bản.** Mỗi candidate giữ document/source ID
  và hiển thị title/file name, authors, year, DOI khi dữ liệu tồn tại.
- [ ] **F03-02 — Open-access state.** Hiển thị OA/metadata-only/downloadable đúng
  trạng thái; không gọi metadata-only là full source.
- [x] **F03-03 — Verbatim quote.** Quote lấy từ đúng document chunk; không dùng
  rationale AI hoặc summary thay cho đoạn nguồn.
- [x] **F03-04 — Stable IDs.** Response giữ sourceId và chunkId để truy vết,
  không chỉ gửi display text.
- [x] **F03-05 — Relation riêng biệt.** SUPPORTS, CONTRADICTS và NOT_FOUND không
  bị suy ra chỉ từ semantic score.
- [x] **F03-06 — NOT_FOUND đúng nghĩa.** Không dựng source/quote giả khi retrieval
  không tìm được evidence phù hợp.

### 5.2. Locator

- [x] **F03-07 — Locator tối thiểu theo chunk.** Stable chunkId mở endpoint chunks;
  viewer hiển thị chunk index và excerpt context của đoạn đã extract.
- [ ] **F03-08 — Page mapping thật.** Mở rộng extraction contract để giữ page
  number cho từng block/chunk nếu file PDF có dữ liệu trang.
- [ ] **F03-09 — Persist locator.** BE/database giữ page/section/block locator
  cùng chunk; re-index không làm mất mapping.
- [ ] **F03-10 — Qdrant/source-match propagation.** Candidate response trả locator
  từ persisted chunk thay vì đoán ở FE.
- [x] **F03-11 — One-click open.** Từ finding mở đúng source detail và đưa người
  dùng tới quote/context tương ứng.
- [x] **F03-12 — Missing page locator.** Khi chưa có page mapping, viewer dùng
  extracted chunk/context và không dựng số trang giả.
- [ ] **F03-13 — Re-extraction.** Khi source được extract lại, stale locator được
  invalidate hoặc remap có kiểm soát.

Source chính cần kiểm tra:

- EvidencePilot/BE/src/main/java/com/evidencepilot/dto/response/SectionCitationReviewResponse.java
- EvidencePilot/BE/src/main/java/com/evidencepilot/model/DocumentChunk.java
- EvidencePilot/BE/src/main/java/com/evidencepilot/service/AiModelClient.java
- EvidencePilot/BE/src/main/java/com/evidencepilot/service/impl/DocumentChunker.java
- EvidencePilot/BE/src/main/java/com/evidencepilot/service/impl/SourceMatchingService.java
- EvidencePilot_models/app extraction endpoints và schema liên quan
- EvidencePilot/FE/src/components/features/InlineCitationCard.jsx
- EvidencePilot/FE/src/components/features/FileViewerModal.jsx

### 5.3. Kiểm thử F03

- [x] **F03-T01.** Candidate sourceId/chunkId/quote khớp database.
- [ ] **F03-T02.** PDF candidate hiển thị đúng page/section locator.
- [x] **F03-T03.** Source không có page dùng fallback locator trung thực.
- [x] **F03-T04.** NOT_FOUND không có fabricated quote/source.
- [x] **F03-T05.** One-click mở đúng source và context.
- [ ] **F03-T06.** Re-extraction không để locator cũ trỏ sai nội dung.
- [ ] **F03-T07.** Instructor và Student thấy cùng provenance.

## 6. F04 — Feedback anchor và review lifecycle

### 6.1. Feedback anchor

- [x] **F04-01 — Comment đúng section.** Instructor không thể gửi sectionId ngoài
  submitted snapshot/feedback request/project.
- [x] **F04-02 — Anchor rõ ràng.** Lưu representation, section version,
  fingerprint, from/to, exact/prefix/suffix để kiểm tra anchor sau khi content đổi.
- [x] **F04-03 — Stale anchor.** Nếu line/excerpt không còn khớp, đánh dấu
  MODIFIED/DETACHED thay vì gắn comment sang dòng khác.
- [x] **F04-04 — Student visibility.** Student thấy comment đúng section/anchor
  sau hard refresh và relogin.
- [x] **F04-05 — One-way revision, không reply mới.** Return công bố root feedback;
  Student đọc, sửa section và resubmit. Reply lịch sử vẫn đọc được nhưng client mới
  không tạo reply.
- [x] **F04-06 — Edit/delete/resolve đúng quyền.** Instructor chỉ sửa/xóa draft
  chưa publish; Student không tạo, sửa, xóa hoặc resolve root. Published history
  và audit không bị phá vỡ.

### 6.2. Submit, return, resubmit và approve

- [x] **F04-07 — Submit integration hiện hành.** Backend kiểm submission
  fingerprint, section confirmation/readiness và snapshot trước khi chuyển
  SUBMITTED_FOR_REVIEW; không gọi F01 threshold gate.
- [x] **F04-08 — Return.** Instructor return công bố draft root, giữ history và đưa
  project về writable state cho Student.
- [x] **F04-09 — Resubmit.** Student sửa/save/confirm nội dung, tạo review round
  và submitted snapshot mới mà không mất round/snapshot trước; bản không đổi bị chặn.
- [x] **F04-10 — Approve.** Chỉ Instructor hợp lệ approve; latest snapshot phải
  còn hiện hành, không có draft và mọi root phải DONE; APPROVED làm project
  read-only theo contract hiện tại.
- [x] **F04-11 — Direct transition guard.** Student không thể tự approve hoặc
  bypass status transition bằng API.
- [x] **F04-12 — Refresh persistence.** Status, working content, immutable
  submitted snapshots, root feedback, anchor state, confirmations và review history
  còn đúng sau refresh/relogin.
- [ ] **F04-13 — Gỡ test bypass trước nghiệm thu cuối.** Bỏ request flag, nhánh
  backend, nút/copy FE của bypass section confirmation; vẫn đọc được snapshot test cũ.

Source chính cần kiểm tra:

- EvidencePilot/BE/src/main/java/com/evidencepilot/model/enums/ProjectStatus.java
- EvidencePilot/BE/src/main/java/com/evidencepilot/service/impl/FeedbackServiceImpl.java
- EvidencePilot/BE/src/main/java/com/evidencepilot/service/FeedbackAnchorService.java
- EvidencePilot/BE/src/main/java/com/evidencepilot/service/SubmissionReadinessService.java
- EvidencePilot/FE/src/hooks/useInstructorReview.js
- EvidencePilot/FE/src/components/Instructor/InstructorFeedbackPanel.jsx
- EvidencePilot/FE/src/components/Student/FeedbackPanel.jsx
- EvidencePilot/FE/src/pages/Student/WorkspaceLayout.jsx

### 6.3. Kiểm thử F04

- [x] **F04-T01.** Submit → return → edit → confirm → resubmit → approve chạy trọn vòng.
- [x] **F04-T02.** Root feedback one-way và legacy reply/history còn nguyên qua hai review rounds.
- [x] **F04-T03.** Stale comment anchor được cảnh báo trong headed fixture; không
  gọi đây là production-data E2E.
- [x] **F04-T04.** Student không approve; unrelated Instructor không transition.
- [x] **F04-T05.** APPROVED project từ chối Student mutation.
- [x] **F04-T06.** Direct API không bypass readiness/fingerprint/confirmation;
  test bypass hiện có chỉ bỏ `SECTION_CONFIRMED`, chỉ Leader dùng được và còn F04-13.

## 7. F05 — Một assignee cho mỗi section

- [x] **F05-01 — Data model.** PaperSection chỉ có một assignedUser; không thêm
  join table nhiều assignees.
- [ ] **F05-02 — Project membership.** Source đã chỉ nhận Student có project
  access; cần test/runtime assignment trực tiếp với outsider và non-Student.
- [ ] **F05-03 — Backend enforcement.** API đã nhận tối đa một user ID và thay
  assignee trong transaction; cần acceptance reassign A → B trước khi đóng.
- [ ] **F05-04 — Unassign.** Có thể bỏ gán rõ ràng; Student cũ mất quyền sửa ngay
  sau khi unassign/reassign.
- [x] **F05-05 — UI single-select.** FE dùng một select/current assignee, không
  dùng multi-select hoặc wording “co-authors”.
- [x] **F05-06 — Attribution.** Progress, feedback và review hiển thị assignee
  hiện tại; dữ liệu lịch sử không bị gán nhầm khi reassign.
- [ ] **F05-07 — Notification.** Student mới nhận thông báo; Student cũ không còn
  thao tác được trên section.
- [ ] **F05-08 — Concurrent reassign.** Hai request cạnh tranh không tạo trạng
  thái nhiều assignees hoặc lost update im lặng.

Source chính cần kiểm tra:

- EvidencePilot/BE/src/main/java/com/evidencepilot/model/PaperSection.java
- EvidencePilot/BE/src/main/java/com/evidencepilot/service/impl/PaperProcessingServiceImpl.java
- EvidencePilot/FE/src/pages/Instructor/ProjectDetail.jsx
- EvidencePilot/FE/src/pages/Student/WorkspaceLayout.jsx

### Kiểm thử F05

- [ ] **F05-T01.** Gán Student A rồi reassign B chỉ còn B có quyền sửa.
- [ ] **F05-T02.** Student ngoài project bị từ chối.
- [ ] **F05-T03.** Instructor hoặc non-Student không thể trở thành assignee.
- [ ] **F05-T04.** Unassign làm section read-only với cả A và B.
- [x] **F05-T05.** Hard refresh hiển thị đúng assignee duy nhất.
- [x] **F05-T06.** Contribution history không bị nhập nhằng sau reassign.

## 8. F06 — Contribution theo từng Student

### 8.1. Tái sử dụng Progress Report

- [ ] **F06-01 — Member selector.** All/Student filter và `memberFilter` đã có ở
  source/UI; cần một automated/runtime case chọn Student cụ thể trước khi đóng.
- [ ] **F06-02 — Member list.** Hiển thị mọi Student member, kể cả chưa được gán
  section hoặc chưa có activity.
- [ ] **F06-03 — Section contribution.** Với từng Student hiển thị assigned
  sections, word count, version và last updated.
- [ ] **F06-04 — Review contribution.** Hiển thị feedback answered/unanswered và
  submission/review round liên quan nếu dữ liệu hiện có truy được.
- [x] **F06-05 — Summary.** Tính tổng số section, tổng word count, lần cập nhật
  gần nhất và feedback status từ các section đã lọc.
- [ ] **F06-06 — Empty state.** Student chưa có dữ liệu hiển thị số 0 và thông
  báo rõ, không biến mất.
- [ ] **F06-07 — Attribution sau reassign.** Source và unit test đã tách current
  assignment khỏi lịch sử contribution; cần runtime reassign trước khi đóng.
- [x] **F06-08 — Không auto-grade contribution.** Contribution cards ghi rõ đây
  là edit evidence, không phải performance score; không ranking hoặc gắn tốt/xấu.
- [ ] **F06-09 — Access isolation.** Server đã dùng project access và role tests
  đã PASS; cần direct endpoint runtime với unrelated user trước khi đóng.
- [ ] **F06-10 — Refresh.** Filter và dữ liệu trả lại nhất quán sau reload.

Source chính cần kiểm tra:

- EvidencePilot/BE/src/main/java/com/evidencepilot/service/impl/ProgressReportServiceImpl.java
- EvidencePilot/BE/src/main/java/com/evidencepilot/dto/response/ProgressReportResponse.java
- EvidencePilot/BE/src/main/java/com/evidencepilot/service/impl/CheckpointServiceImpl.java
- EvidencePilot/FE/src/pages/Instructor/ProjectDetail.jsx

### Kiểm thử F06

- [ ] **F06-T01.** Hai Student có section khác nhau trả đúng dữ liệu khi lọc.
- [ ] **F06-T02.** Student chưa có section vẫn xuất hiện với zero state.
- [x] **F06-T03.** Word count, version và feedback counts khớp database/runtime view.
- [ ] **F06-T04.** Reassign không làm sai lịch sử contribution.
- [ ] **F06-T05.** Unrelated Instructor nhận 403.
- [x] **F06-T06.** Direct route/hard refresh không đổi kết quả đã hiển thị.

## 9. F07 — Kiểm thử xuyên chức năng

### 9.1. Automated checks

- [x] **F07-01 — Backend focused tests.** Các lượt focused hiện hành đạt tổng
  140/140 case cho Citation Review, feedback/readiness, access, assignment và progress; 2 loopback case dùng
  Windows JVM temp workaround đã được ghi trong runtime recipe. Threshold chưa có.
- [ ] **F07-02 — Frontend tests.** Kiểm tra score rendering, threshold states,
  Instructor read-only controls, member filter và error states.
- [ ] **F07-03 — Model/extraction tests.** Nếu thêm page/block locator, kiểm tra
  schema, per-page mapping, missing-page fallback và re-extraction.
- [x] **F07-04 — Regression.** Student Citation Review, source matching, job
  polling và existing review flow vẫn xanh.
- [x] **F07-05 — Security hiện hành.** Direct API/tests xác nhận unrelated
  Instructor, unassigned Student và Student/Instructor content-write sai vai trò bị
  từ chối. Threshold update chưa có endpoint để kiểm.

### 9.2. Runtime acceptance flow

- [ ] **F07-06.** Instructor cấu hình minimum semantic relevance threshold.
- [ ] **F07-07.** Student chạy Citation Review và thấy Semantic relevance,
  threshold, Meets/Below cùng source locator.
- [ ] **F07-08.** Candidate dưới ngưỡng không tự resolve finding.
- [x] **F07-09.** Submit thiếu/stale confirmation, fingerprint sai hoặc bản Return
  không đổi bị backend từ chối bằng lỗi cụ thể.
- [x] **F07-10.** Student sửa nội dung, Save/Confirm và resubmit thành công; snapshot
  vòng trước giữ nguyên.
- [ ] **F07-11.** Instructor mở cùng review, chạy lại khi cần, thêm line comment
  và return.
- [x] **F07-12.** Student refresh, thấy root feedback, sửa/confirm và resubmit;
  không có reply exchange mới.
- [x] **F07-13.** Instructor approve; Student không sửa được sau approve.
- [ ] **F07-14.** Instructor lọc Progress Report theo từng Student và thấy
  contribution đúng.
- [ ] **F07-15.** Hard refresh/relogin giữ đúng review, locator, feedback, status,
  assignee và contribution; bổ sung threshold sau khi F01 được triển khai.

## 10. Điều kiện hoàn tất chức năng

| Done | Chức năng | Điều kiện đóng |
| --- | --- | --- |
| [ ] | F01 | Threshold lưu được, score được giải thích đúng và Meets/Below nhất quán; không dùng threshold làm submit gate |
| [ ] | F02 | Instructor xem/chạy cùng Citation Review mà không có quyền sửa Student content |
| [ ] | F03 | Finding truy được đúng source, quote và locator thật; không dựng evidence/page giả |
| [ ] | F04 | Feedback anchor và submit/return/resubmit/approve tồn tại đúng; test bypass đã được gỡ |
| [ ] | F05 | Mỗi section luôn có tối đa một assignee; unassign/reassign/concurrency không gây sai quyền hoặc attribution |
| [ ] | F06 | Instructor lọc và xem contribution evidence đúng theo từng Student, gồm idle và reassign cases |
| [ ] | F07 | Focused tests và runtime acceptance flow đều chạy thành công |

## 11. Những thứ không làm trong checklist này

- Không theo dõi deadline hoặc người phụ trách.
- Không sửa report, slide, sơ đồ hoặc demo script.
- Không xây plagiarism checker từ semantic-search percentage.
- Không coi semantic score là evidence strength, relation hoặc human judgment.
- Không hỗ trợ nhiều assignees/collaborative editing cho một section.
- Không thêm AI model/provider mới.
- Không tạo performance score hoặc auto-grading.
- Không refactor ngoài các code path trực tiếp phục vụ F01-F07.
