---
slug: "personal-tutor"
title: "Personal Tutor - Trường học thế hệ mới"
summary: "Với một ứng dụng học IELTS, học viên có thể nhận bài, đặt câu hỏi, gửi bài làm và nhận phản hồi ngay trong cùng một cuộc hội thoại."
author: "Tam Pham"
cowriter: "@aethery"
category: "forge"
status: "published"
cover: "./cover.png"
date: "2027-01-02"
lang: "vn"
---

## 1. Tại sao chọn Discord thay vì build một mobile app riêng để đưa lên Google Play?

Mình nghĩ trong tương lai, nhắn tin sẽ là một trong những cách chính để người dùng tương tác với ứng dụng. Với một ứng dụng học IELTS, học viên có thể nhận bài, đặt câu hỏi, gửi bài làm và nhận phản hồi ngay trong cùng một cuộc hội thoại.

Nếu build mobile app riêng, mình sẽ phải dành thời gian phát triển và duy trì giao diện nhắn tin, đồng bộ hội thoại giữa các thiết bị, xử lý thông báo, gửi nhận file và hỗ trợ trò chuyện bằng giọng nói. Discord đã có sẵn những phần này, cùng với hệ thống tài khoản, channel và phân quyền.

Với cách tiếp cận này, Discord là nơi phân phối và tương tác với tri thức. Mình kết nối Discord với hệ thống học tập phía sau thông qua bot và API. Khi đó, phần lớn thời gian phát triển có thể tập trung vào hai vấn đề cốt lõi của sản phẩm.

- **Phân phối tri thức cho từng học viên vào đúng thời điểm.** Dựa trên curriculum của giáo viên, hệ thống xác định mỗi người cần học gì, khi nào nên học tiếp và khi nào cần ôn lại.
- **Theo dõi lộ trình học tập của từng học viên.** Hệ thống ghi nhận quá trình làm bài, mức độ tiến bộ ở từng kỹ năng và những vấn đề còn tồn tại để giáo viên có cơ sở điều chỉnh lộ trình.

```mermaid
flowchart TD
    S["Học viên"] <--> D["Discord"]
    D <--> B["Bot và API"]
    B <--> T["Personal Tutor"]
    G["Giáo viên"] --> K["Curriculum và phương pháp dạy"]
    K --> T
    T <--> P["Hồ sơ và tiến độ từng học viên"]
    P --> G
```

## 2. Phân phối tri thức cho từng học viên

Giáo viên xây dựng curriculum, chuẩn bị học liệu, xác định tiêu chí đánh giá và định hướng cách agent hướng dẫn học viên. Từ cùng một curriculum, hệ thống có thể xây dựng lộ trình riêng cho từng học viên.

Ở mỗi lượt tương tác, agent cần truy xuất ba nhóm thông tin để quyết định bước tiếp theo.

| Phạm vi | Context cần truy xuất |
|---|---|
| Khóa học | Mục tiêu, trình tự kiến thức, học liệu và tiêu chí để chuyển sang nội dung tiếp theo |
| Học viên | Band mục tiêu, ngày thi, năng lực từng kỹ năng, lịch ôn tập và chỉ dẫn riêng của giáo viên |
| Buổi học | Bài đang làm, các lần chỉnh sửa, phản hồi trước đó và phần còn dang dở |

Agent có thể phản hồi khi học viên nhắn tin hoặc chủ động gửi bài theo lịch học của từng người. Trước khi gửi bài, agent kiểm tra lại tiến độ mới nhất để tránh giao lại phần học viên vừa hoàn thành.

```mermaid
flowchart TD
    A["Học viên nhắn tin"] --> C["Truy xuất context hiện tại"]
    B["Đến lịch học hoặc ôn tập"] --> C
    C --> D["Đối chiếu tiến độ với curriculum"]
    D --> E["Tiếp tục bài đang làm"]
    D --> F["Ôn lại kiến thức"]
    D --> G["Chuyển sang nội dung mới"]
    E --> H["Gửi nội dung qua Discord"]
    F --> H
    G --> H
```

## 3. Personal Tutor và agent pool

Mỗi học viên tương tác với một Personal Tutor. Về mặt triển khai, mình có thể áp dụng mô hình agent pool tương tự Megapunk Support.

### Kiến trúc Agent Pool

```mermaid
flowchart TD
    D["Discord"] <--> G["Discord Gateway"]
    G <--> Q["Request Queue"]

    subgraph Pool["Agent Pool"]
        A1["Agent 01"]
        A2["Agent 02"]
        A3["Agent 03"]
        AN["Agent N"]
    end

    Q <--> Pool
    Pool <--> C["Context Service"]

    C <--> M[("Student Memory")]
    C <--> H[("Conversation History")]
    C <--> K[("Curriculum & Knowledge")]
    C <--> P[("Learning Progress")]

    T["Teacher Workspace"] <--> C
    T --> S["Teaching Skills & Instructions"]
    S --> Pool
```

Mỗi request được đưa vào hàng đợi. Agent nào đang rảnh sẽ nhận request, truy xuất context theo đúng học viên và xử lý. Hai tin nhắn liên tiếp của cùng một học viên có thể do hai agent khác nhau trả lời. Hệ thống xử lý tuần tự các request trong cùng một phiên học để agent sau nhận được kết quả của lượt trước.

Với kiến trúc này, mình có thể tăng giảm số agent theo lượng request cần xử lý đồng thời. Hồ sơ học tập và lịch sử hội thoại được lưu độc lập với agent, nên học viên vẫn tiếp tục được buổi học từ đúng chỗ đã dừng.

### Luồng xử lý một request

```mermaid
sequenceDiagram
    participant D as Bot Discord
    participant Q as Hàng đợi
    participant A as Agent trong pool
    participant C as Dịch vụ dữ liệu
    D->>C: Xác định học viên và lưu tin nhắn
    D->>Q: Gửi request theo phiên học
    Q->>A: Giao request
    A->>C: Yêu cầu context của học viên
    C-->>A: Trả về dữ liệu theo quyền truy cập
    A->>C: Lưu phản hồi và cập nhật tiến độ
    A-->>D: Trả lời học viên
```

## 4. Lưu toàn bộ lịch sử tương tác giữa học viên và agent

Tương tự cách Megapunk Engage quản lý hội thoại, mình sẽ persist toàn bộ trao đổi hai chiều giữa học viên và agent vào hệ thống của mình. Dù request được xử lý bởi agent nào trong pool, toàn bộ lịch sử vẫn gắn với đúng học viên, khóa học và phiên học.

Khi đó, mình có thể đối chiếu **agent đã hướng dẫn gì, học viên đã làm gì sau khi nhận hướng dẫn và kết quả ở những lần học tiếp theo thay đổi ra sao**. Đây là dữ liệu để hệ thống tự động audit cả quá trình học của từng người lẫn chất lượng hướng dẫn của agent.

| Dữ liệu | Nội dung cần lưu |
|---|---|
| Lịch sử tương tác | Tin nhắn hai chiều, file, bài làm, từng lần chỉnh sửa, phản hồi của agent và thời điểm gửi nhận |
| Context tại thời điểm xử lý | Mục tiêu bài học, tiến độ lúc đó, học liệu đã dùng và phiên bản curriculum, model, skills, instructions |
| Tiến độ theo kỹ năng | Kết quả đánh giá, lỗi lặp lại, mức độ tự hoàn thành bài, số lần cần gợi ý và lịch ôn tập |

Lịch sử tương tác được lưu theo từng lượt. Hồ sơ tiến độ được cập nhật từ lịch sử đó để agent có thể lấy nhanh context cần thiết cho lần học tiếp theo. Mỗi đánh giá đều tham chiếu đến bài làm và đoạn hội thoại liên quan để giáo viên có thể kiểm tra lại.

Học viên được thông báo về phạm vi dữ liệu được lưu, thời hạn lưu và quyền truy cập của giáo viên phụ trách. Với các buổi luyện nói, hệ thống chỉ lưu bản ghi âm khi học viên đồng ý.

## 5. Tự động audit và điều chỉnh lộ trình học tập

Sau mỗi phiên học, một tác vụ chạy nền sẽ đối chiếu nội dung trao đổi với mục tiêu bài học, tiêu chí đánh giá của giáo viên và kết quả các phiên trước. Tách bước audit khỏi luồng trả lời trên Discord giúp học viên có thể tiếp tục trao đổi trong lúc hệ thống đánh giá.

Mình có thể thực hiện audit ở ba cấp độ.

| Phạm vi | Nội dung audit | Cách điều chỉnh |
|---|---|---|
| Từng học viên | Kỹ năng nào đang tiến bộ, lỗi nào vẫn lặp lại, học viên có tự làm được khi giảm gợi ý hay chưa | Tự động cập nhật lịch ôn, độ khó và mức gợi ý trong phạm vi giáo viên đã thiết lập |
| Từng agent | Phản hồi có đúng với học liệu, tiêu chí chấm và chỉ dẫn đang áp dụng hay không | Đánh dấu phản hồi cần xem lại, kèm căn cứ và phiên bản cấu hình để giáo viên kiểm tra |
| Cả lớp | Nhiều học viên có cùng gặp khó ở một nội dung hoặc sau một lần cập nhật phương pháp dạy hay không | Tổng hợp kết quả theo bài học và phiên bản, đề xuất thay đổi curriculum, skills hoặc instructions để giáo viên duyệt |

```mermaid
flowchart TD
    A["Học viên và agent trao đổi"] --> B["Lưu hội thoại, bài làm và context"]
    B --> C["Audit sau phiên học"]
    C --> D["Điều chỉnh cá nhân trong giới hạn đã duyệt"]
    C --> E["Phản hồi cần kiểm tra hoặc thay đổi cho cả lớp"]
    D --> F["Tự động cập nhật lộ trình"]
    E --> G["Giáo viên xem căn cứ và quyết định"]
    F --> H["Ghi nhận thay đổi và cập nhật context"]
    G -->|Duyệt hoặc chỉnh sửa| H
    H --> I["Đánh giá hiệu quả ở các phiên tiếp theo"]
    I --> C
```

Mỗi lần điều chỉnh, hệ thống lưu lại lý do, dữ liệu làm căn cứ, giá trị trước và sau khi thay đổi, cùng thời điểm áp dụng. Ở các phiên tiếp theo, hệ thống so sánh kết quả trên những bài có độ khó tương đương, đồng thời kiểm tra mức hỗ trợ mà học viên cần để hoàn thành bài.

Nếu kết quả chưa đủ để kết luận hoặc học viên có dấu hiệu đi lùi, hệ thống tạm dừng điều chỉnh tự động ở kỹ năng đó và chuyển cho giáo viên xem lại. Trong Teacher Workspace, giáo viên có thể đi từ báo cáo tổng hợp của cả lớp đến đúng lượt trao đổi dẫn tới một quyết định, sau đó giữ nguyên, chỉnh sửa hoặc hoàn tác thay đổi.

---

## Ghi chú để bàn sau · Adaptive UI và Adaptive Learning

*Hướng thử nghiệm, chưa chốt phạm vi hay cách triển khai.*

Mình có thể chia form thành từng lượt tương tác ngay trong cuộc trò chuyện trên Discord. Sau mỗi câu trả lời, agent có thể điều chỉnh bước tiếp theo dựa trên context của học viên và mục tiêu giáo viên đã đặt ra.

- **Adaptive UI** — Agent chọn cách nhận câu trả lời ở lượt tiếp theo, từ nút bấm hoặc menu chọn ngay trong tin nhắn đến form mở khi học viên bấm nút.
- **Adaptive Learning** — Agent điều chỉnh nội dung, độ khó và mức gợi ý ngay trong buổi học.

Nếu đi theo hướng này, mình có thể lưu cả hình thức tương tác và mức gợi ý cùng với câu trả lời để khi audit, giáo viên biết học viên đã hoàn thành bài trong điều kiện nào.
