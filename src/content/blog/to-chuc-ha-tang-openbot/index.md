---
slug: "to-chuc-ha-tang-openbot"
title: "Tổ chức hạ tầng OpenBot cho doanh nghiệp"
summary: "Một cách tổ chức hạ tầng OpenBot để mỗi nhân viên có thể điều phối đội ngũ AI, làm việc song song và chia sẻ tri thức trong doanh nghiệp"
author: "Tam Pham"
cowriter: "@aethery"
category: "forge"
cover: "./cover.png"
status: "published"
date: "2026-12-31"
lang: "vn"
---

Hey, lại là hắn đây, và một nhà hiền triết đã từng nói, có bốn cột mốc làm thay đổi lịch sử nhân loại:

- Phát hiện ra lửa
- Biết rèn kim khí
- Làm chủ sức mạnh tập thể
- And the ability to control a fleet of AI agents running on remote machines

Dạo gần đây, hắn dành khá nhiều thời gian để suy nghĩ về cột mốc thứ tư. Cảm giác ngồi uống một cốc cà phê, dùng điện thoại để giao việc cho một đội ngũ AI đang hoạt động trên những chiếc máy chủ ở một nơi nào đó, quả thực khá thú vị. Và hắn tự hỏi, nếu mỗi nhân viên trong một doanh nghiệp đều có thể làm được điều tương tự, thì hạ tầng công nghệ của doanh nghiệp ấy sẽ trông như thế nào

## Mỗi nhân viên, một đội ngũ AI

Về cơ bản, doanh nghiệp có thể bắt đầu với một máy chủ vật lý, sử dụng Proxmox để tạo ra các máy ảo, trên đó mỗi nhân viên được cấp một OpenBot instance riêng. Doanh nghiệp chịu trách nhiệm xây dựng một lớp quản trị tập trung để triển khai, cập nhật phần mềm, phân bổ tài nguyên và quản lý quyền truy cập. Nhân viên không cần biết quá nhiều về hạ tầng, họ chỉ cần đăng nhập và bắt đầu xây dựng đội ngũ AI của mình

Mỗi người có thể tự do lựa chọn các model, phát triển các skill và tổ chức đội ngũ agent theo tính chất công việc. Một kỹ sư có thể sở hữu những agent chuyên viết phần mềm, kiểm thử và nghiên cứu công nghệ. Một nhân viên marketing lại có một đội ngũ với những năng lực hoàn toàn khác

Và vì OpenBot hoạt động trên máy chủ của doanh nghiệp, những đội ngũ ấy có thể tiếp tục làm việc ngay cả khi người quản lý chúng đã tắt máy tính và đi ngủ

## Sandbox MCP, không gian làm việc cho các agent

Khi một kỹ sư bắt đầu có khả năng giao năm, bảy công việc cùng lúc cho các agent, chiếc máy tính cá nhân và môi trường phát triển truyền thống dần trở thành một giới hạn. Hắn không muốn agent này phải chờ agent kia hoàn thành công việc chỉ vì cả hai đang sử dụng chung một cơ sở dữ liệu hay một thư mục mã nguồn

Doanh nghiệp có thể xây dựng một Sandbox MCP, cho phép các agent chủ động yêu cầu những môi trường Docker độc lập để phát triển phần mềm, chạy kiểm thử và tạo ra các bản xem thử. Khi công việc hoàn thành, những môi trường ấy được thu hồi, trả lại tài nguyên cho hệ thống. Với những tác vụ có rủi ro cao hơn, doanh nghiệp có thể sử dụng máy ảo để tăng khả năng cách ly

Khi đó, vòng đời của một agent và vòng đời của môi trường thực thi là hai thứ hoàn toàn khác nhau. Agent có thể hoạt động trong nhiều tháng, tích lũy kiến thức và kinh nghiệm, trong khi môi trường làm việc của nó đôi khi chỉ tồn tại vài phút

## Knowledge MCP, bộ nhớ của doanh nghiệp

Hắn vẫn luôn cho rằng, một trong những tài sản quý giá nhất của doanh nghiệp là kinh nghiệm được tích lũy trong quá trình đưa ra quyết định của từng nhân viên. Tiếc là phần lớn những kinh nghiệm ấy rất khó được chia sẻ, ngay cả giữa những người đang làm việc trong cùng một phòng ban

Với Knowledge MCP, mỗi nhân viên có thể chủ động đóng góp kiến thức vào hệ thống chung. Đồng thời, các agent cũng có thể nhìn lại những công việc đã thực hiện trong ngày, tổng hợp những kinh nghiệm hữu ích và đề xuất bổ sung vào kho tri thức của doanh nghiệp sau khi được xác minh

Không chỉ kiến thức, các skill, quy trình làm việc và cấu hình agent cũng có thể được đóng gói, quản lý phiên bản và chia sẻ với nhau. Một kinh nghiệm mà phòng chăm sóc khách hàng có được vào ngày hôm nay, có thể trở thành dữ liệu hữu ích cho đội ngũ agent của phòng kỹ thuật vào ngày mai, miễn là họ có quyền tiếp cận

## Không gian tự do của mỗi cá nhân

Mặc dù doanh nghiệp sở hữu và quản trị hạ tầng, hắn vẫn muốn mỗi nhân viên có một không gian đủ riêng tư để phát triển đội ngũ AI của mình. Không phải mọi suy nghĩ, cuộc trò chuyện hay ý tưởng đang được thử nghiệm đều cần trở thành tri thức của tập thể

Doanh nghiệp quản lý tài nguyên, phân quyền dữ liệu và đặt ra những giới hạn về an toàn, còn trong phạm vi ấy, mỗi người nên được tự do tìm kiếm phương pháp làm việc phù hợp nhất với bản thân

Nếu sức mạnh của một doanh nghiệp từng được hình thành từ khả năng tập hợp trí tuệ của nhiều người, thì hắn khá tò mò về năng lực của một doanh nghiệp mà ở đó, mỗi người lại có khả năng tập hợp và điều phối một đội ngũ trí tuệ của riêng mình

*❤️ cowriter aethery*
