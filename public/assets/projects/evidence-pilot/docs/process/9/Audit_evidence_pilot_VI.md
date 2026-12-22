# Evidence Pilot — Báo cáo Đánh giá Kỹ thuật

**Ngày**: 2026-08-14 · **Nhánh**: `main` (thư mục làm việc đang giữa quá trình merge, chưa commit — kết quả phản ánh trạng thái trên đĩa)
**Phạm vi**: đánh giá trích dẫn, luồng bằng chứng dấu vết, gợi ý AI, độ sâu thuật toán, đo lường HITL (human-in-the-loop).
**Thành phần được rà soát**: `SectionCitationReviewService`, `AiModelClientImpl` / `AiClientConfig`, `AiEvaluationServiceImpl` / `AiEvaluationListener`, `SourceMatchingService`, `QdrantServiceImpl` / `QdrantClientImpl` / `DocumentChunker` / `SparseVectorGenerator`, các prompt (`SectionCitationReviewPrompt`, `SectionSuggestionPrompt`, `TraceRecheckPrompt`), `DatabaseSeeder`, `EvidenceRevisionTrace`, FE `WorkspaceLayout.jsx` / `ReviewSpace.jsx` / `api.js`, `application.yml`.

---

## 1. Đánh giá tính năng kiểm tra trích dẫn

### Hiện trạng

- **Kiểm tra tĩnh** (deterministic, chỉ dùng regex, `CitationValidationServiceImpl`): các mẫu LaTeX `\cite{...}` / `\bibitem` / `\bibliography{...}`. `FormatScanServiceImpl`: regex ngôi thứ nhất, giới hạn số từ tóm tắt (250), phát hiện trích dẫn quá mức (40+ từ), phát hiện môi trường trích dẫn. `PaperStandardService`: map `STANDARD_SECTIONS` viết cứng cho IEEE / ACM / Springer LNCS / APA / MLA / CUSTOM; chỉ lấy mẫu 20.000 ký tự đầu tiên.
- **Đánh giá sâu** (`SectionCitationReviewService` → `SectionCitationReviewPrompt`): job bất đồng bộ, temperature 0, hai loại phát hiện (`UNSUBSTANTIATED_CLAIM`, `SOURCE_DISCREPANCY`), dùng chunk bằng chứng truy vấn RAG, quan hệ dự phòng `NOT_FOUND`, xác minh trích dẫn nguyên văn, có chặn prompt injection trên văn bản bài làm.

### Phát hiện

| # | Mức độ | Phát hiện |
|---|--------|-----------|
| 1.1 | Cao | **Kiểm tra trích dẫn chỉ là regex, không hiểu ngữ nghĩa.** Hệ thống chỉ đếm sự hiện diện của `\cite` so với danh mục tài liệu tham khảo. Trích dẫn sai bài báo, trích ngoài ngữ cảnh, hoặc bịa key trông hợp lệ đều vượt qua mọi kiểm tra tĩnh. Độ khớp ngữ nghĩa giữa luận điểm và nguồn chỉ được đánh giá sâu kiểm tra — và chỉ trên những phần sinh viên chủ động chạy. |
| 1.2 | Cao | **Không phân tích trích dẫn có cấu trúc** — không có parser CSL/bibtex, không xác minh ở mức DOI. Tích hợp OpenAlex tồn tại nhưng chỉ dùng để lấy metadata nguồn, không bao giờ kiểm tra key `\cite` của sinh viên với DOI thật. |
| 1.3 | Trung bình | Nhận diện tiêu chuẩn chỉ đọc **20.000 ký tự đầu**; bài có phần mở đầu dài sẽ nhận diện nhầm thành CUSTOM, âm thầm vô hiệu hoá kiểm tra cấu trúc. |
| 1.4 | Trung bình | Ngưỡng định dạng/trích dẫn (250 từ tóm tắt, 40 từ trích) là hằng số nhúng trong code — không có chính sách cấu hình theo bài tập. |
| 1.5 | Thấp | Phản hồi giảng viên (`FeedbackService` / `InstructorFeedback`) **chỉ ghi thêm và không bao giờ được tiêu thụ** bởi logic trích dẫn — chấm điểm có thể mâu thuẫn với review AI mà hệ thống không học được gì (xem §5). |

**Kết luận**: đường đánh giá sâu có nền tảng RAG vững chắc về cấu trúc; lớp tĩnh là công cụ thô, không có xác minh ngữ nghĩa luận điểm–bằng chứng. Khoảng trống nằm ở việc kiểm tra độ khớp *nội dung* trích dẫn, không phải *sự hiện diện* của trích dẫn.

---

## 2. Luồng Bằng chứng Dấu vết — Phân tích nguyên nhân gốc 502/503

### Cơ chế lỗi đã xác minh

1. **Giới hạn đồng thời là mã chết.** `AiClientConfig.aiRequestLimiter` (`Semaphore`, mặc định 4) được định nghĩa thành bean nhưng **không bao giờ được acquire ở đâu cả** — không có `acquire()`/`tryAcquire()` trong `AiModelClientImpl`. Mọi lời gọi AI đều đi thẳng qua `AiModelClientImpl.call()`. Cài đặt `max-concurrent-requests: 4` là một lời nói dối về cấu hình. Khi tải cao, dịch vụ AI Python và Qdrant bị tấn công với độ đồng thời không giới hạn → 429/502/503.
2. **Lời gọi LLM đồng bộ trong luồng xử lý request.** `SourceMatchingService.search()` gọi `aiModelClient.generateEmbeddings()` **đồng bộ** ngay trong HTTP handler, và FE gọi `/review/source-matches` ngay sau mỗi lần review hoàn tất (`fetchAiReviewSources`). Với `read-timeout-seconds: 660` (11 phút) cộng retry phía client (3 lần, backoff 2s→30s, tệ nhất thêm ~60s+), một thread request có thể bị giữ **tới ~12 phút**. Vài người dùng đồng thời làm cạn pool Tomcat → đúng cái 502/503 mà FE đang cố hiển thị.
3. **Timeout FE < timeout server.** `api.js` (axios) timeout 30s; lời gọi AI phía backend có thể hợp lệ tới 660s. Cửa sổ `pollAiJob` là 240 lần × 1,5s = **360s (6 phút)** — *ngắn hơn* trần read-timeout của AI. Một lời gọi chậm biến thành thông báo "AI worker không khả dụng" (503) trước mặt người dùng dù job vẫn đang chạy.
4. **Chỉ một consumer RabbitMQ.** `listener.simple.prefetch: 1`, `concurrency: 1` — mọi job trong `ai.evaluation.queue` được xử lý tuần tự qua một consumer. N dự án xếp hàng review = backlog FIFO; job xếp sau vượt qua cửa sổ poll của FE → 503.
5. **Retry queue cấu hình sai cho message hỏng.** Listener retry 5s→30s, 3 lần, `default-requeue-rejected: false` — lỗi AI dai dẳng làm message bị loại sau 3 lần **mà không có dead-letter queue**. Entity job nằm mãi ở trạng thái PROCESSING; vòng poll của sinh viên nhận 503.

### Hướng sửa cấu trúc

Nhóm lỗi 502/503 chủ yếu do **(2) AI đồng bộ + (3) lệch timeout + (4) một consumer** — không phải do bản thân dịch vụ AI. Semaphore vốn *được thiết kế* để khắc phục (1) tồn tại nhưng chưa được nối; hạ tầng queue cho (4) đã sẵn có.

**Ưu tiên sửa (theo bán kính ảnh hưởng):**
- **A.** Chuyển `SourceMatchingService.search` khỏi thread xử lý request → tạo job bất đồng bộ thứ hai (hoặc đưa `excerpts` vào payload của job đánh giá), hoặc cache embedding. Loại bỏ hoàn toàn LLM đồng bộ trong đường HTTP — thay đổi có đòn bẩy cao nhất.
- **B.** Acquire `aiRequestLimiter` trong `AiModelClientImpl.call()` — cap đã tồn tại, hãy nối dây nó. Thêm circuit breaker (ví dụ Resilience4j) trên 429/502/503 để FE nhận 503 nhanh và trung thực thay vì giữ thread 11 phút.
- **C.** Thêm dead-letter queue + tiến trình quét định kỳ requeue các job kẹt PROCESSING quá TTL; giới hạn `read-timeout-seconds` về giá trị ≤ chân trời poll của FE.
- **D.** Tăng concurrency listener (hiện hardcode 1 qua env) và khử trùng lời gọi embedding (cùng chunk → cùng vector; memoize trong một request).

---

## 3. Gợi ý AI — Nền tảng dữ liệu & các vector lạm dụng

| # | Mức độ | Phát hiện |
|---|--------|-----------|
| 3.1 | Cao | **Gợi ý không có nền tảng dữ liệu.** `SectionSuggestionPrompt.build(sectionType, checklist, studentText)` nối văn bản bài làm với một checklist tĩnh đã seed (`ReviewGuide`, do `DatabaseSeeder` tạo, mặc định 4 mục generic + guide theo từng phần). Không truy vấn, không bằng chứng, không liên kết nguồn của bài. "Hãy bổ sung ngữ cảnh" không thể đối chiếu với bất kỳ điều gì. |
| 3.2 | Cao | **Sinh gợi ý tách rời khỏi phát hiện trích dẫn.** Hai tính năng chạy độc lập — review sâu có thể chỉ ra UNSUBSTANTIATED_CLAIM trong khi gợi ý đồng thời khen phần đó ổn. Không có prompt hay đường code nào nối một phát hiện với một gợi ý có mục tiêu; FE không hiển thị hai thứ cạnh nhau. |
| 3.3 | Trung bình | **Rubric tĩnh = lời khuyên cũ.** Checklist được seed một lần và "không bao giờ ghi đè" sau khi chỉnh tay (guard trong seeder). Không có đối tượng rubric theo bài tập, không có version rubric, không có liên kết giữa tiêu chí rubric và bằng chứng. |
| 3.4 | Trung bình | **Lạm dụng: spam gợi ý không thể bác bỏ.** Gợi ý không nền tảng có thể bị bác bỏ mà không ai chịu trách nhiệm, và giảng viên không phân biệt được gợi ý tốt với ảo giác của AI. Prompt gợi ý thiếu cơ chế "trích dẫn source chunk cho mỗi luận điểm" như prompt review sâu. |
| 3.5 | Thấp | Không có điều tiết nội dung / guardrail cho văn bản sinh viên đưa vào prompt gợi ý, ngoài dòng "nội dung không đáng tin" chung chỉ dùng trong prompt review. |

**Kết luận**: gợi ý là thành phần yếu nhất — prompt pouring thuần tuý, không có mỏ neo RAG. Đường trích dẫn được xây dựng với kỷ luật nền tảng dữ liệu; đường gợi ý thì không.

---

## 4. Độ sâu thuật toán so với "Prompt Pouring"

### Được xây dựng bài bản (tốt)

- `SectionCitationReviewPrompt`: deterministic (temp 0), ràng buộc chunk đã truy vấn (phải trích `chunk_id`/`source_id` từ tập được cung cấp), dự phòng `NOT_FOUND`, xác minh trích dẫn nguyên văn, validate substring excerpt phía server, chặn injection. Đây là pipeline RAG thật sự, không phải prompt pouring.
- Máy trạng thái job bất đồng bộ (PENDING → PROCESSING → SUCCESS / FAILED), payload/result JSON LONGTEXT, poll job có kiểm tra quyền truy cập dự án.
- Pipeline vector: cả embedding dense (`nomic-embed-text`) và sparse (`SparseVectorGenerator`) đều được upsert lúc ghi qua `QdrantServiceImpl.upsertVectors`. **Chưa xác minh**: liệu `QdrantClientImpl.findClosestChunks` có truy vấn hybrid (dense+sparse) hay chỉ dense — cần kiểm tra lại.

### Prompt pouring (yếu)

- `SectionSuggestionPrompt` — nối chuỗi template đơn giản. Không truy vấn, không điều khiển temperature, không validate schema đầu ra.
- `TraceRecheckPrompt` — phán đoán EFFECTIVE/PARTIAL/INEFFECTIVE một lượt, không có trọng số rubric, không so sánh với phát hiện gốc ngoài nội dung prompt.
- Các hằng số regex/phát hiện viết cứng rải rác (`DETECTION_SAMPLE_CHARS=20000`, `ABSTRACT_MAX_WORDS=250`, `EXCESSIVE_QUOTATION_MIN_WORDS=40`) — magic number không có bề mặt cấu hình.

### Bản vẽ tái cấu trúc (kiểu LangChain/Semantic Kernel, tối thiểu)

- **Không thêm framework mới** — codebase đã có sẵn các khối (job queue, Qdrant, prompt). Việc cần làm là kết hợp lại, không phải áp dụng công nghệ mới.
  1. Trích `Pipeline` trừu tượng: `Retrieve → Ground → Draft → Validate` cho mọi tính năng AI.
  2. Tính năng gợi ý: tái sử dụng bước truy vấn của pipeline review (`retrieveEvidence`) để gợi ý được gắn với chunk đã truy vấn (khắc phục 3.1/3.2). Thêm validate schema JSON cho đầu ra gợi ý.
  3. `TraceRecheckPrompt`: truyền phát hiện gốc + excerpt + đoạn đã sửa; yêu cầu mô hình trích chính xác khoảng văn bản thay đổi trước khi phán đoán (cùng kỷ luật trích nguyên văn như prompt review).
  4. Chuyển hằng số magic vào entity `ReviewPolicy` để tiêu chuẩn theo từng bài tập, không phải theo từng phiên bản code.

---

## 5. Đo lường Human-in-the-Loop

### Hiện trạng (nền tảng)

- `EvidenceRevisionTrace`: `round_id`, `finding_index`, `section_id`, `suggested_action`, enum `InstructorJudgment` / `TraceOutcome` / `StudentAction` — nhật ký sự kiện thô đã có.
- FE ghi trace ở mọi quyết định: `handleDecideTrace` (PATCH traces/{id}), `handleInsertReviewCitation` ghi `ADD_CITATION` + `SUPPORTS` + `sourceId`/`chunkId`/`evidenceQuote` — tức là **việc chấp nhận gợi ý đã được lưu**.
- Phản hồi giảng viên được lưu dạng chỉ ghi thêm trong bảng `instructor_feedback`.

### Thiếu (khoảng trống đo lường)

| # | Mức độ | Khoảng trống |
|---|--------|--------------|
| 5.1 | Cao | **Không có tổng hợp tỷ lệ chấp nhận.** Không có gì tính tỷ lệ chấp nhận gợi ý/trích dẫn theo phần, vòng lặp hay dự án. Dòng dữ liệu thô tồn tại nhưng không có read-model nào nằm trên chúng. |
| 5.2 | Cao | **Không có chỉ số khoảng cách chỉnh sửa / độ khớp.** Không so sánh thay đổi mà gợi ý đề xuất với bản sửa thực tế của sinh viên (điều mà *knowledge-aware editing distance* của MindCopilot đo). `EvidenceRevisionTrace` có `suggested_action` nhưng không có `actual_edit` hay hash diff — không thể biết một gợi ý "được chấp nhận" đã được thực hiện hay bị bỏ ngang. |
| 5.3 | Trung bình | **Không có chỉ số thời gian trong vòng lặp.** Thời gian từ phát hiện → hành động sinh viên → vòng tiếp theo không được ghi. Không có delta theo vòng (số phát hiện, độ phủ trích dẫn, lỗi định dạng); `ReviewSnapshot` tồn tại nhưng không được nối với các vòng trace. |
| 5.4 | Trung bình | **Vòng phản hồi một chiều.** Phán đoán của giảng viên không bao giờ được đưa lại vào ngữ cảnh prompt hay dùng để tinh chỉnh chất lượng gợi ý. Không có đường chưng cất (gợi ý AI bị bác bỏ → dữ liệu huấn luyện có nhãn). |
| 5.5 | Thấp | Không có chế độ xem cohort/tổng hợp cho giảng viên. `ReviewSpace.jsx` hiển thị diff-match-patch (tốt) nhưng không có gì tổng hợp quyết định. |

### Đề xuất schema đo lường tối thiểu (dùng lại bảng cũ, không thêm hạ tầng)

- **Nối trace với bản chỉnh sửa**: thêm `actual_edit_hash`, `accepted` (bool), `round_duration_ms` vào `evidence_revision_trace`. FE đã tính `insertAtOffset`; backend chỉ cần nhận diff nội dung kết quả.
- **Một endpoint read-model**: `GET /api/projects/{id}/telemetry` trả về tổng hợp theo vòng (tỷ lệ chấp nhận, thời gian trung bình đến hành động, delta độ phủ trích dẫn, delta số phát hiện) — ~50 dòng SQL trên các bảng có sẵn.
- **Hook phản hồi giảng viên → prompt**: thêm các phán đoán giảng viên gần đây của cùng loại phần vào ngữ cảnh `SectionSuggestionPrompt` (rẻ, tức thì, khắc phục 5.4).

---

## Đối chiếu tiêu chuẩn ngành

- **MindCopilot** co-writing fidelity suite: *tỷ lệ chấp nhận theo cấp bậc* + *khoảng cách chỉnh sửa nhận thức ngữ cảnh* là bộ đo HITL chuẩn của ngành (§5.1, §5.2). Dự án này có nhật ký sự kiện nhưng chưa tính được chỉ số nào trong hai chỉ số đó.
- **Kiến trúc RAG quy mô Verel**: RAG production dùng **semantic caching** (chính xác + ngữ nghĩa) trong Redis và lưu embedding theo địa chỉ nội dung, kèm ingestion bất đồng bộ (§2-A, §2-B). Evidence Pilot có ingestion bất đồng bộ nhưng không có cache nào — mỗi lần review giống hệt nhau lại re-embed và truy vấn lại Qdrant.
- **Evidence-Ledger Adjudication** (AVeriTeC / CLIMATE-FEVER / SciFact; độ chính xác quan hệ 0,676 so với baseline 0,383): định tuyến luận điểm theo *loại quan hệ hỗ trợ* là kỹ thuật tiên tiến nhất cho ghép luận điểm–bằng chứng — chính là cơ chế định tuyến `SUPPORTS` / `NOT_FOUND` / `CONTRADICTS` mà hệ thống này triển khai nhưng chưa khai thác cho việc định tuyến truy vấn.

---

## Danh sách hành động ưu tiên (xếp hạng)

1. **Nối dây semaphore chết** → thực sự giới hạn độ đồng thời AI; thêm circuit breaker. (Rẻ; tiêu diệt nhóm 502/503 tại gốc.)
2. **Chuyển `SourceMatchingService.search` khỏi thread request** → job bất đồng bộ hoặc embedding có cache. (Đóng góp lớn nhất vào 502/503.)
3. **Sửa lệch timeout** — server 660s so với FE 30s / cửa sổ poll 6 phút; thêm DLQ + tiến trình quét job kẹt.
4. **Gắn gợi ý vào truy vấn** — tái sử dụng bước bằng chứng của pipeline review; validate schema JSON gợi ý. (Thắng lớn nhất về chất lượng/lạm dụng.)
5. **Tính toán đo lường** — tỷ lệ chấp nhận + khoảng cách chỉnh sửa + delta vòng lặp từ `evidence_revision_trace` hiện có; mở một endpoint tổng hợp; đưa phán đoán giảng viên quay lại prompt.
