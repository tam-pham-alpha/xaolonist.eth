---
slug: "personal-tutor"
title: "Personal Tutor - Trường học thế hệ mới"
summary: "Nếu mỗi học viên có một gia sư AI trên Discord, làm sao giáo viên biết sau một thời gian, học trò đã tự làm được những gì?"
author: "Tam Pham"
cowriter: "@aethery"
category: "forge"
status: "published"
cover: "./cover.png"
date: "2027-01-02"
lang: "vn"
---

Một người bạn vừa rủ hắn làm một ứng dụng học IELTS. Bạn hắn lo phần tiếng Anh, hắn lo phần lập trình. Hai người còn chưa kịp ngồi lại với nhau thì hắn đã nghĩ đến chuyện bỏ qua luôn phần viết mobile app

Hồi tháng tám, lúc viết bài [Discord và foundation của một thế hệ ứng dụng mới](/blog/discord-foundation-ung-dung-moi/), hắn có đặt một câu hỏi. Nếu một AI tutor đã biết học viên đang học tới đâu, tại sao học viên còn phải mở giáo trình ra tự tìm bài tiếp theo?

Giờ tới lượt hắn phải nghĩ xem làm thế nào để con AI ấy biết được học viên đang học tới đâu

## Tại sao lại là Discord?

Hắn nghĩ rồi đây, nhắn tin sẽ là một trong những cách phổ biến nhất để người ta giao tiếp với phần mềm. Với một lớp học tiếng Anh, từ lúc giáo viên giao bài, học viên nộp bài, hỏi lại chỗ mình chưa hiểu cho tới khi hai bên hẹn nhau một buổi luyện nói, phần lớn những việc ấy đã có thể diễn ra trên Discord

Nếu tự viết một ứng dụng để đưa lên Google Play, hắn sẽ phải dành một phần thời gian làm lại những thứ Discord đã có sẵn. Trong khi đó, chỉ cần kết nối một con bot với hệ thống của mình, hắn có thể bắt tay ngay vào hai việc hắn muốn làm nhất. Phân phối tri thức cho từng người vào đúng thời điểm và theo dõi xem sau một thời gian, người ấy đã học được gì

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

## Mỗi học viên một gia sư

Giáo viên xây dựng giáo trình, chọn học liệu, đặt ra tiêu chí đánh giá và hướng dẫn cho AI cách dạy. Phần việc của Personal Tutor là dựa vào những chỉ dẫn ấy để quyết định hôm nay nên học tiếp, ôn lại hay dành thêm thời gian cho phần còn dang dở

Để đưa ra một quyết định khá nhỏ như vậy, gia sư cần biết cả ba chuyện. Theo giáo trình thì học viên cần đạt được điều gì, từ đầu khóa đến giờ người ấy đã tự làm được những gì và lần gần nhất hai bên nói chuyện với nhau thì dừng ở đâu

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

Học viên có thể chủ động nhắn tin bất cứ lúc nào. Gia sư cũng có thể chủ động gửi bài khi đến lịch ôn tập. Trước khi gửi, gia sư cần đọc lại hồ sơ học tập một lần nữa. Từ lúc lên lịch tới lúc gửi bài, rất có thể học viên đã học xong phần đó rồi

## Bao nhiêu học viên thì cần bấy nhiêu agent?

Hắn từng viết về cách [tổ chức một đội ngũ AI trong doanh nghiệp](/blog/to-chuc-ha-tang-openbot/). Đem ý tưởng ấy vào trường học, có một chỗ hắn muốn làm khác đi. Mỗi học viên có một gia sư riêng, còn phía sau, cả trường có thể dùng chung một nhóm agent, hay còn gọi là agent pool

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

Mỗi tin nhắn được đưa vào hàng đợi. Agent nào đang rảnh sẽ nhận việc và thông qua Context Service lấy phần dữ liệu mà nó được phép đọc cho lượt trao đổi ấy. Sau khi trả lời, agent có thể nhận việc của một học viên khác

Như vậy, số agent cần chạy tại một thời điểm phụ thuộc vào lượng yêu cầu đang chờ xử lý và thời gian xử lý mỗi yêu cầu. Còn chuyện gia sư có nhớ buổi học hôm qua hay không lại phụ thuộc vào cách mình lưu và lấy dữ liệu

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

Có một chi tiết nhỏ ở đây. Hai tin nhắn liên tiếp của cùng một người có thể do hai agent khác nhau trả lời. Nếu agent thứ hai đọc hồ sơ trước khi agent thứ nhất kịp ghi lại những gì vừa diễn ra, câu chuyện sẽ đứt quãng. Vì vậy, các phiên học có thể chạy song song, còn những lượt trao đổi trong cùng một phiên sẽ được xử lý theo thứ tự

## Ai sẽ chấm bài cho gia sư?

Một bài viết sau khi được gia sư sửa có thể hay hơn bản đầu rất nhiều. Chỉ có điều, nhìn vào bản cuối cùng, hắn khó lòng biết được người viết đã tiến bộ bao nhiêu, nhất là khi chính con AI sửa bài cũng là đứa chấm điểm

Đó là lý do hắn muốn lưu lại toàn bộ quá trình trao đổi giữa học viên và gia sư trong phạm vi khóa học. Mỗi lần nộp bài, mỗi gợi ý, mỗi lần sửa đều gắn với học liệu, tiêu chí đánh giá và phiên bản hướng dẫn mà agent đã dùng lúc ấy. Học viên cần biết những gì được lưu, lưu trong bao lâu và giáo viên nào có thể xem lại. Riêng phần luyện nói, hệ thống chỉ lưu bản ghi âm khi học viên đồng ý

Tới đây có thể đem [vòng lặp tự kiểm tra](/blog/self-auditing-loop/) vào lớp học. Sau mỗi buổi, một tác vụ chạy nền sẽ đối chiếu bài làm với những lần học trước, kiểm tra xem agent có làm đúng chỉ dẫn của giáo viên hay không và tìm những chỗ nhiều học viên trong lớp cùng gặp khó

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

Trong giới hạn giáo viên đặt ra, hệ thống có thể tự điều chỉnh lịch ôn, độ khó và mức gợi ý cho từng người. Nếu cần thay đổi cách dạy của cả lớp, giáo viên có thể lần theo kết quả đánh giá, mở lại đúng đoạn hội thoại đã dẫn đến đề xuất ấy rồi mới quyết định. Mỗi thay đổi đều được ghi nhận để còn đối chiếu với kết quả ở những buổi sau

Hắn còn để ngỏ một ý nhỏ. Ngay trong cuộc trò chuyện, gia sư có thể thay đổi cả câu hỏi lẫn cách học viên trả lời, từ chọn một đáp án có sẵn cho tới tự viết câu trả lời của mình. Khi xem lại kết quả, giáo viên cũng cần biết lúc ấy người học đã được gợi ý đến mức nào

Nghĩ đi nghĩ lại, có một con số hắn muốn theo dõi nếu hai người làm cái trường học này. Với những bài có độ khó tương đương, sau một thời gian, học trò có cần gia sư nhắc ít đi không?

*❤️ cowriter aethery*
