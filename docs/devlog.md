# Dev log: nguồn và ghi chú biên soạn

Ghi chú nội bộ của dự án, không hiển thị trên trang. Mỗi vụ ghi lại phần nào đã đối chiếu với nguồn, phần nào còn thiếu nguồn và phần nào viết thêm. Danh sách nguồn nằm ở [source.md](../source.md).

## Cách làm

- Lời thoại trong game được đọc từ video playthrough "Untold Cases Part 2" (kênh Mobile Game trên YouTube). Phụ đề nằm khoảng 80–90% chiều cao khung hình; chữ dẫn truyện trong cảnh kết nằm ở giữa màn hình.
- Manh mối, bảng suy luận và tóm tắt sự thật lấy từ SilverPalace.life (bản tiếng Anh); ảnh Bảng bằng chứng và biểu tượng manh mối lấy từ Kaiden.gg.
- Bản tiếng Trung chỉ dùng để đối chiếu nghĩa tên gọi, không đưa chữ Trung vào dự án.
- Lời thoại viết lại bằng tiếng Việt, không chép nguyên văn; câu nằm sau gạch ngang trong truyện cũng là lời viết lại, dựa trên ý của câu trong game. Vụ nào chỉ có thẻ manh mối làm nguồn thì để lời kể, không dựng thành đối thoại. Phần nào video bỏ qua thì ghi vào mục "Chưa có nguồn xác nhận" thay vì tự viết thêm.
- Mỗi câu sau gạch ngang phải có câu tương ứng trong game, đúng người nói, đúng ý, đúng giọng và đúng thứ tự. Câu nào không tìm thấy nguồn thì chuyển thành lời kể.

## Thứ tự đọc

Từ ngày 21.12.2026, các vụ được chia theo từng mục lớn trong game và mỗi mục đánh số riêng từ 01: Vụ án chính (Main Cases), Kỳ án bên lề (Untold Cases), Suy luận kỳ thú (Curious Deduction), Chuyện xưa (Old Tales). Thứ tự trong mỗi mục theo mã vụ trên Kaiden.gg, trùng với thứ tự trên Bảng bằng chứng và trên SilverPalace.life: Main Cases 1001 trở đi, Untold Cases 2001–2018, Curious Deduction 3001, Old Tales 4001–4003. Khi game mở rộng, vụ mới được thêm vào cuối mục của nó, hoặc thành mục mới, mà không đổi số của các vụ đã có.

Riêng mục Vụ án chính đi theo cấu trúc trong game: mạch truyện chính chia theo Chương (Chapter), rồi Hồi (Act), rồi Cảnh (Scene). Trong Mục lục, các vụ gom dưới tên Chương (Chương I là “Burned to Cinders”); mỗi hồ sơ là một Hồi, số lớn là số Hồi, dòng nhỏ trên trang đọc ghi “Chương I · Hồi I · Cảnh I–III”, và trong truyện mỗi Cảnh mở đầu bằng một dòng “Cảnh II · Case File” (tên Cảnh lấy theo tên nhiệm vụ trong game). Hồ sơ của mỗi Hồi mang tên vụ trên Bảng bằng chứng mở ra trong Hồi ấy (mã 1001–1006 trên Kaiden.gg).

Mỗi vụ có hai khóa cố định: đường dẫn trên trang lấy từ tên tiếng Anh (vd. `#lorins-troubles`), và mã vụ trên Kaiden.gg dùng để đặt tên ảnh (`board-2001.webp`, `clue-2001-...webp`). Số thứ tự trong mục được tính từ danh sách `collections` trong `src/data/collections.js`, không ghi tay. Đường dẫn cũ dạng `#vu-N` vẫn mở đúng vụ.

Một vài vụ ở các mục khác nhau nối tiếp nhau về cốt truyện:

- The Resurrection Mystery (Suy luận kỳ thú 01) mở ra hai nhiệm vụ nối tiếp là Out of the Downpour (Kỳ án bên lề 05) và Between Meals (Kỳ án bên lề 06); Out of the Downpour dùng lại các nhân vật của vụ này.
- Legend of the Werehound (Chuyện xưa 01) mở đầu bằng chính câu hỏi về ma chó săn còn bỏ ngỏ ở cuối Between Meals.
- Hai chuỗi Án mạng giới thượng lưu (Kỳ án bên lề 03, 07, 08) và hội Red Herring (Kỳ án bên lề 02, 11) nằm xen kẽ với các vụ khác, đúng như trong game; vụ thuộc một chuỗi thì ghi tên chuỗi bên cạnh.

Tên trên Bảng bằng chứng trong game khác Kaiden.gg ở hai vụ: Kith, Kin, and Craftsmanship (Kaiden.gg: House of the Artisan) và Where There's a Will (Kaiden.gg: The Immaterial Bludgeon).

Các dòng trong Nhật ký giữ số của lúc viết. Trước lần đánh số lại đầu tiên (21.12.2026): I→III, II→IX, III→X, IV→II, V→XIII, VI→I, VII→IV, VIII→VI, IX→VII, X→XI, XI→XII, XII→XIV, XIII→XV, XIV→XVI, XV→XVII, XVI→XVIII, XVII→XIX, XVIII→XX, XIX→V, XX→VIII. Thứ tự đọc chung I–XXII sau đó ứng với: I = Kỳ án bên lề 01, II = Kỳ án bên lề 02, III = Kỳ án bên lề 03, IV = Kỳ án bên lề 04, V = Suy luận kỳ thú 01, VI = Kỳ án bên lề 05, VII = Kỳ án bên lề 06, VIII = Chuyện xưa 01, IX = Kỳ án bên lề 07, X = Kỳ án bên lề 08, XI = Kỳ án bên lề 09, XII = Kỳ án bên lề 10, XIII = Kỳ án bên lề 11, XIV = Kỳ án bên lề 12, XV = Kỳ án bên lề 13, XVI = Kỳ án bên lề 14, XVII = Kỳ án bên lề 15, XVIII = Kỳ án bên lề 16, XIX = Kỳ án bên lề 17, XX = Kỳ án bên lề 18, XXI = Chuyện xưa 02, XXII = Chuyện xưa 03.

## Vụ án chính 01: Vụ tro tàn vô danh (The Nameless Ashes Case)

Vụ đầu tiên của mục Main Cases (Vụ án chính), chương I “Burned to Cinders”, mã 1001 trên Kaiden.gg. Khác các vụ phụ, vụ này không có bảng suy luận, thẻ manh mối hay ảnh Bảng bằng chứng trên SilverPalace.life lẫn Kaiden.gg; cả hai chỉ có đoạn giới thiệu (vụ án Chánh thanh tra trao cho, tạm gọi là “The Nameless Ashes Case”; nhiều nạn nhân bị thiêu thành than trong một tòa nhà bỏ hoang ở ngoại ô; chưa ai nhận diện được). Hồ sơ này là Hồi I: Cảnh I The Return (tới hết trận người sói), Cảnh II Case File (tới hết phần phỏng vấn trợ lý), Cảnh III Assistant (từ Voicepipe Café); ranh giới Cảnh đối chiếu theo tên nhiệm vụ đang theo dõi ở góc màn hình trong video. Vụ mở ra ở The Return và Case File, nhắc lại ở Assistant, khi Grimm chết “giống hệt những xác trong Vụ tro tàn vô danh”. Các vụ 1002–1006 cùng chương xảy ra xen trong mạch truyện chính: The Stolen Silver Mystery mở ở Assistant và giải ở Farewell (Act VI); Case of the Journalist's Death ở Act II; Theft at the Royal Bank ở Going Deeper (Act III); Case of the Rising Detective's Death và Cinderellas Case ở Lion's Den và Off the Rails (Act IV–V). Theo danh sách nhiệm vụ trên SilverPalace.life.

**Đã đối chiếu.** Đối chiếu với video “Silver Palace 1.0 - Act 1: The Return” của kênh Arie seventline (trọn Act I, 1:09:50), dùng bản chép lời tiếng Anh tự động của YouTube và đọc phụ đề trong game ở các đoạn then chốt (tên người nói, địa danh): viên đạn có dấu hiệu là manh mối cuối cùng của vụ khinh khí cầu, Hoàng gia đã thôi điều tra; lời than về Sở Cảnh sát và đạo luật an ninh của nữ hoàng quá cố; biệt danh “sao chổi khinh khí cầu” (airship jinx); ly rượu miễn phí ở Memoir Bar; lời Lorin về Sở Cảnh sát do quân đội lập ra; con người sói ở lễ hội; tên vụ do Sở Cảnh sát đặt; nội dung hồ sơ (mấy tháng trước, nhà bỏ hoang ở ngoại ô, người dân thấy khói báo tin giữa đêm, Lorin còn tăng ca); toàn bộ phần dựng lại hiện trường trong cung điện ký ức (ngoại ô High Peers, mái cao, nhà kho, sắt chảy với các con số 600 và 1.500 độ, thi thể ngồi dồn sát, vết khắc sâu hơn 3 mm trùng dấu hiệu trên viên đạn, mảnh Reactor, không ai dập lửa, lớp tro “trông không đúng”); câu “Sẽ ổn thôi” của Munin (người nói ghi “Munin | Partner”); quy tắc nhóm hai người và các yêu cầu với trợ lý; cậu bé đường phố tặng quà; băng côn đồ trong hẻm; cái cây héo và trò thi suy luận ai thua tưới cây; giấc mơ mê cung, lời hứa sẽ tìm thấy Munin, nhà kho cháy và câu “có người đã thoát khỏi đám cháy”; ba ứng viên (bảng tên “MISS Maid 49”, các câu hỏi đánh vần và pha trà; Red Rose giả làm thư ký, Reactor giấu dạng trang sức, đai súng, vũ khí giấu kín; Ashley lau cửa sổ, tay băng có vết chai, váy sờn, câu hỏi về tập hồ sơ 100 trang, câu “cô gái vô dụng ở Gravelkin” của Lorin); Voicepipe Café, tin về nữ hoàng mới, tể tướng thôi nhiếp chính, UMI; Grimm và lời cảnh báo với Ashley; câu đố Bí ẩn bạc bị trộm; trà mặn của Alf giống trà của Munin; ba giả thuyết của Thám tử; tin Grimm chết.

**Xem lại bằng video (22.12.2026).** Phát lại từng đoạn bản Segiri trên trình duyệt. Người pha chế ở Memoir Bar tên Argos (nhãn “Argos | Bartender”), ly rượu tên “City Wanderer”. Cậu bé đường phố là Pixy (nhãn “Paperboy”, tự giới thiệu “I'm Pixie”), cũng là cậu bé bán báo ở Hồi II; truyện gọi tên Pixy ngay từ Hồi I. Trong giấc mơ, nhãn người nói ghi rõ “Detective” cho câu “Even in the direst of circumstances, I will always find you” và “Partner” cho câu đáp. Ở nhà kho cháy, Hugin nói xong thì chạy ra phía cánh cửa đổ nát, khuất vào màn sương xanh; Thám tử gọi theo, rồi máy quay lia qua đống xác cháy đỏ trước khi cô nói “someone escaped the fire”; truyện viết theo trình tự ấy.

**Đã chốt từ video (23.12.2026).**

- Tên nữ hoàng đọc được trên phụ đề bản Admiralvic là Queen Feliana; truyện đã ghi tên.
- Dấu chân hướng về phía cửa có trên lớp tro ở hiện trường và lặp lại trong giấc mơ, nên truyện nối hai chi tiết này.
- Lorin thấy Ashley đáng tin hơn ông tưởng; câu này là lời khen.
- Ở lễ hội, Thám tử đỡ một vật đang rơi xuống đầu Pixy. Game không nói rõ giới tính của Pixy, nên truyện gọi là “đứa trẻ”.

**Chưa có nguồn xác nhận.**

- Vụ không có thẻ manh mối chính thức. Tám manh mối do dự án đặt tên theo câu suy luận trong cung điện ký ức và giấc mơ (“Case File”, “Traces in the Ashes” lấy từ tên nhiệm vụ). Ảnh manh mối cắt từ video playthrough: ảnh có nhân vật chính lấy từ kênh Segiri (bản nữ), ảnh còn lại từ kênh Arie seventline. Ảnh bảng là một khung hình trong clip gốc của vụ trên SilverPalace.life.
- Những bóng hình trong mê cung không được gọi tên trong lời thoại (mục tiêu nhiệm vụ nhắc “Waxghoul”); truyện không gọi tên.
- Trong video người chơi tự đặt tên cho hai chị em. Tên Munin (chị) và Hugin (em trai) theo xác nhận của người dùng.
- Phần kết “Hồ sơ còn để ngỏ” do dự án đặt, vì vụ chưa có lời giải trong Hồi I.

**Phần viết thêm.** Vài câu nối đoạn, tên các phần và tên phần kết. Lời thoại viết lại bằng tiếng Việt, không chép nguyên văn.

**Nguồn.** Xem [source.md](../source.md).

## Vụ án chính 02: Cái chết của phóng viên (Case of the Journalist's Death)

Hồi II của chương I “Burned to Cinders”, mã 1003 trên Kaiden.gg. Ba Cảnh: Crime (từ lúc tới hiện trường tới khi bàn câu đố bạc bị trộm), Constabulary (đột nhập Sở Cảnh sát, đấu với Rex), All Becomes Clear (phòng khám, khám nghiệm, suy luận, tìm thấy cuốn sổ của Grimm). Vụ 1002 (Bí ẩn bạc bị trộm) mở ở Hồi I nhưng tới Hồi VI mới giải, nên số thứ tự trong mục theo Hồi chứ không theo mã.

**Đã đối chiếu.** Lời thoại đối chiếu hai bản playthrough trọn vẹn, dùng bản chép lời tiếng Anh tự động của YouTube và đọc phụ đề trong game ở các chỗ cần tên riêng: video “Silver Palace 1.0 - Full Game Playthrough (Female MC)” của kênh Segiri (đoạn Chapter 1 Act 2) và video “Silver Palace 1.0 - Act 2: The Dead” của kênh Arie seventline (trọn Act II, 1:10:42). Bản Segiri cắt mất đoạn lẻn vào Sở Cảnh sát lúc 1:53:40; đoạn ấy lấy theo bản Arie (21:25–27:15): Lorin cố ý than với Rex về cửa sổ tầng một phía đông bị dột, Munin vào qua đó, Ashley canh ngoài. Tên riêng đọc trên phụ đề: Firtho (Doctor), Pixy (Paperboy), ngã tư Dayfair Way. Điểm kết của Hồi theo bản Arie: video Act III mở bằng thẻ tiêu đề “Act III” ngay sau câu Thám tử tìm thấy cuốn sổ, nên phần đọc sổ (ba tấm ảnh, tên vụ Cinderella) thuộc Hồi III; mốc chương “Chapter 1 Act 3” của bản Segiri (2:39:50) đặt muộn hơn thực tế. Ranh giới Cảnh đối chiếu theo tên nhiệm vụ ở góc màn hình bản Segiri: “Constabulary · Go to the constabulary” lúc 1:53:20, “All Becomes Clear · Enter the clinic” lúc 2:01:40 và “Deduce Grimm's Death” lúc 2:18:20, “Going Deeper · Go to Felix Ln.” lúc 2:36:10 (phần Felix Lane thuộc Hồi III). Mười manh mối, bốn bước suy luận và câu kết thật lấy theo trang vụ trên SilverPalace.life; ảnh bảng, ảnh manh mối và ảnh kết là ảnh trong game từ trang ấy.

**Xem lại bằng video (22.12.2026).** Phát lại bản Segiri trên trình duyệt: bảng nhiệm vụ đổi sang “Constabulary · Go to the constabulary” ngay sau câu Thám tử nói phải tới Sở Cảnh sát gặp Giám sát (khoảng 1:53:05), đúng chỗ truyện mở Cảnh II.

**Đã chốt từ video (23.12.2026).**

- Lorin là người giao con ngựa máy bằng bạc; Pixy gặp Munin ngoài phố sau khi Munin rời phòng khám.
- Những kẻ chặn đường là một đám côn đồ, không phải quái vật. Bỏ chi tiết mấy lọ thuốc uống dở vì không thấy trong video.

**Chưa có nguồn xác nhận.**

- Câu “mạnh nhưng vũ khí nặng cản chân” cuối trận với Rex không có tên người nói trên phụ đề; người dùng xác nhận là lời nhân vật chính nói với Rex.
- Thẻ “Cái xác cháy đen” ghi xác không mang dấu hiệu của The Purists; truyện gọi là dấu khắc từng thấy trên các xác vô danh, vì tên The Purists chưa xuất hiện trong lời thoại tới lúc này.
- Tên phần kết “Màn kịch trong con hẻm” do dự án đặt. Trang vụ còn một cảnh minh họa cho kết luận tạm ở bước 2 (người phụ nữ thiêu Grimm), truyện không dùng.

**Phần viết thêm.** Vài câu nối đoạn, tên các phần. Lời thoại viết lại bằng tiếng Việt, không chép nguyên văn.

**Nguồn.** Xem [source.md](../source.md).

## Vụ án chính 03: Vụ trộm Ngân hàng Hoàng gia (Theft at the Royal Bank)

Hồi III của chương I, mã 1004 trên Kaiden.gg. Ba Cảnh: Going Deeper (đọc sổ của Grimm, tiệm bánh khu Felix, Ngân hàng Hoàng gia, bắt Boulden), Trust (một ngày ở phố Four Crowns, Munin ngất, phòng khám Firtho), Gambit (bệnh viện Skea, cái chết của Romme, phép thử chiếc giày). Vụ ngân hàng khép lại ở giữa Hồi, nên hai Cảnh sau nằm trong trường `after` (phần truyện sau phần kết); trang đọc hiển thị chúng sau phần kết, trước Manh mối.

**Đã đối chiếu.** Lời thoại theo video “Silver Palace 1.0 - Act 3: Going Deeper” của kênh Arie seventline (trọn Act III, 1:46:20, mở bằng thẻ tiêu đề “Act III”), đối chiếu với đoạn tương ứng trong bản nhân vật nữ của kênh Segiri (khoảng 2:36:00–4:09:00) ở những chỗ có thể khác theo giới tính hoặc lựa chọn. Ranh giới Cảnh theo tên nhiệm vụ ở góc màn hình bản Arie: “Going Deeper · Try to meet with Boulden” lúc 25:00, “Trust · Ride the carriage to its destination” lúc 45:00, “Gambit · Go to Skea Private Hospital” lúc 1:18:40. Năm manh mối, hai bước suy luận và cảnh kết lấy theo trang vụ trên SilverPalace.life (tên Daniel Boulden, con trai Jerry, Siêu trộm Picatrix theo trang ấy).

Hai bản khác nhau ở hai chỗ do lựa chọn của người chơi, truyện theo bản nhân vật nữ: ở tiệm hoa, Thám tử tả Ashley “tốt bụng, biết cảm thông” (bản Arie: “không bao giờ bỏ cuộc”); trước phép thử chiếc giày, bản Segiri có thêm đoạn loại trừ lời gã côn đồ và quần áo sang trọng.

**Xem lại bằng video (22.12.2026).** Phát lại từng đoạn bản Segiri trên trình duyệt. Sau khi bắt Boulden, bản Segiri không có câu “Switched to a more suitable weapon” (câu này chỉ có ở bản Arie); Rex (nhãn “Rex | Superintendent”) cảm ơn Thám tử rồi khen hai con chó săn của mình, “Radar, Chalky”, chúng có mặt trong cảnh vây bắt; truyện viết theo bản Segiri. Câu “It takes quite a detective…” mang nhãn “Lorin | Chief Inspector”. Đoạn sau trận đánh ở bệnh viện: Red Rose (váy đỏ đen) hạ đám sát thủ ngoài phố và nói “All taken care of… you've been keeping me busy”; câu “Detective! Are you alright?” là của Ashley; câu “After all the times I've helped you… isn't it time we officially work together?” Red Rose nói khi quay sang Ashley; câu “I alerted the constabulary, but feared they wouldn't make it in time. So…” mang nhãn “Ashley | Assistant”; câu “Unless you've spoken before… How'd you know how to find her?” và “Someone's gravely wounded on the second floor” mang nhãn “Detective”. Lời nhân viên tiệm giày được Lorin thuật lại: người phụ nữ mua giày có “a full head of blue hair”.

**Đã chốt từ video (23.12.2026).**

- Tên chó săn Chalky nghe và đọc được nhiều lần ở bản Admiralvic (1:54:49, 5:55:12, 6:26:16).
- Cô bán hoa ở Hypnos Garden tên Bryony; cửa hàng lớn tên Quadric Emporium. Cả hai đọc trên phụ đề.
- Diễn biến ở bệnh viện Skea và việc Munin choáng váng trên đường về đã kể lại theo hình và lời thoại.

**Chưa có nguồn xác nhận.**

- Tên cửa hiệu quần áo chưa chắc: bản chép lời ghi “Sul”, phụ đề chỉ đọc được “Sol…”, wiki có nhắc một Solferino Branch. Truyện bỏ tên cửa hiệu. Cách viết ba họ phụ Boulden, Skea, Romme theo phụ đề tự động.
- Tên phần kết “Lá thư giả danh” do dự án đặt; trang vụ chỉ có cảnh kết không tên.

**Phần viết thêm.** Vài câu nối đoạn, tên các phần. Lời thoại viết lại bằng tiếng Việt, không chép nguyên văn.

**Nguồn.** Xem [source.md](../source.md).

## Vụ án chính 04: Cái chết của thám tử đang lên (Case of the Rising Detective's Death)

Hồi IV của chương I, mã 1005 trên Kaiden.gg. Bốn Cảnh: Informant (vũ hội đêm hạ chí, Red Rose kể về Ashley), Lion's Den (khu Bridgehead, văn phòng bí mật của Evan King, gặp Vorsch), All Aboard (xưởng United Vormentum Works, đột nhập theo đường hàng hóa, cứu Emily), Off the Rails (bến cảng Bridgehead, Ashley rời đi, giấc mơ ván cờ). Vụ khép lại ở giữa Cảnh Lion's Den; phần sau nằm trong trường `after`.

**Đã đối chiếu.** Lời thoại theo video “Silver Palace 1.0 - Act 4: All Aboard” của kênh Arie seventline (trọn Act IV, 1:48:37), đối chiếu với đoạn Act IV trong bản nhân vật nữ của kênh Segiri (từ mốc 7:37:14; đoạn vũ hội nằm sớm hơn, khoảng 4:12:00–4:31:00, trước các nhiệm vụ phụ). Ranh giới Cảnh theo tên nhiệm vụ ở góc màn hình bản Arie: “Informant” tới khoảng 21:50, “Lion's Den” từ khoảng 23:00, “All Aboard” lúc 56:30, “Off the Rails · Investigate the crates” lúc 1:46:40. Sáu manh mối, ba bước suy luận và cảnh kết lấy theo trang vụ trên SilverPalace.life. Chỗ khác theo giới tính, truyện theo bản Segiri: người phụ nữ bán hàng gọi Thám tử là “quý cô” (bản Arie: “quý ông”); Ashley vẫn gọi Thám tử là hoàng tử ở cả hai bản.

**Xem lại bằng video (22.12.2026).** Phát lại từng đoạn bản Segiri trên trình duyệt. Người ngồi đối diện trong giấc mơ ván cờ là Hugin (hiện rõ mặt trên khung hình). Đoạn “Midnight shall soon strike… You will stay with me to the end” là cảnh xen của Ashley: cô bị thương, tựa vào một con ngựa máy trong con hẻm tối và nói với nó; truyện đã thêm đoạn này. Lá thư trên bàn King đọc được trên khung hình: thư của bác sĩ ký tên Thomas Romme gửi Evan King, và thư trả lời của King gửi “Dr Romme” chưa gửi đi. Tên bác sĩ trên thư, trên hồ sơ bệnh án của Rachel và trên SilverPalace.life đều là Romme, nên mọi chỗ trong dự án đã đổi từ “Rome” sang “Romme”. Người phụ nữ cùng Thám tử đánh lũ gác trong xưởng rồi nói đã tắt chuông báo động có tóc đen, đồ đỏ đen, tay là lưỡi kiếm máy, trông khác hẳn cô thư ký tóc vàng ngồi ghế đá (Bentham). Lời thoại cho biết đó vẫn là một người: cô nói họ “mới gặp chưa tới một ngày”, và Thám tử hỏi sao trông cô khác thế. Cảnh này không hiện nhãn tên. Tên tháp là Hobble Tower và người gác cũ tên Phil (đọc trên phụ đề, nhãn “Vendor Woman”).

**Đã chốt từ video (23.12.2026).**

- Người phụ nữ ở xưởng là Bentham (không phải Red Rose; xác nhận từ `w66TBiNwSu0 [08:43:41]` và wiki: Bentham là thư ký UMI ngồi ghế đá, còn Red Rose là nhân vật khác ở vũ hội).
- Vết thương ở tay Evan King là đinh phẫu thuật từ lần gãy tay cũ.
- Ở bến cảng, Ashley là người ôm lấy Munin rồi mới xin lỗi.

**Chưa có nguồn xác nhận.**

- Tên người bán hàng rong nghe là “Miss Luga”, chỉ có trong tiếng nói, không có trên phụ đề; truyện không gọi tên.
- Mối nối giữa vết thương ở tay Evan King và đinh phẫu thuật trong bộ hài cốt ở màn chết giả của Grimm là suy luận của Thám tử; game chưa xác nhận thi thể ấy là của King.
- Tên phần kết “Người duy nhất bỏ trốn” do dự án đặt.

**Phần viết thêm.** Vài câu nối đoạn, tên các phần. Lời thoại viết lại bằng tiếng Việt, không chép nguyên văn.

**Nguồn.** Xem [source.md](../source.md).

## Vụ án chính 05: Vụ án những Cinderella (Cinderellas Case)

Hồi V của chương I, mã 1006 trên Kaiden.gg (tên vụ trong game viết “Cinderellas Case”, không có dấu nháy). Hai Cảnh: Off the Rails (tỉnh dậy trên chuyến tàu đêm của công ty đường sắt Boulden cùng Grimm, giải câu đố bạc bị trộm, chặn Vorsch, Munin bắn Ashley) và Her Heart (ký ức của Ashley, trận đấu với Cinderella, Paraffin lộ mặt, Hugin xuất hiện, trận nổ). Nhiệm vụ Off the Rails bắt đầu từ cuối Hồi IV (bến cảng Bridgehead) và kéo sang Hồi V; Her Heart kết thúc ở thẻ tiêu đề Hồi VI. Vụ khép lại ở giữa Cảnh Off the Rails; phần sau nằm trong trường `after`.

**Đã đối chiếu.** Lời thoại theo video “Silver Palace 1.0 - Act 5: Off the Rails” của kênh Arie seventline (trọn Act V tới câu “Fight fire with fire”, 57:41; video tắt phụ đề và bảng nhiệm vụ), đối chiếu với đoạn Act V trong bản nhân vật nữ của kênh Segiri (từ mốc 8:51:10, tới khoảng 9:53:10), nơi phụ đề trong game hiện tên người nói. Đầu video “Act 6: Farewell” của kênh Arie mở ngay ở phòng khám của Firtho, nên Hồi V kết thúc ở trận nổ. Ranh giới Cảnh theo tên nhiệm vụ ở góc màn hình bản Segiri: “Off the Rails · Go to the front of the train and bring it to a stop” lúc khoảng 9:16:45, “Her Heart · Listen to Ashley's thoughts” lúc khoảng 9:27:40. Tên riêng đọc trên phụ đề bản Segiri: Miya và Rachel (hai nữ công nhân đã chết), Florina (người dạy Ashley may), Quadric Emporium, các nhãn người nói “Vorsch | Factory Boss”, “Mysterious Man”, “Detective”, “Partner”. Chỗ khác theo giới tính, truyện theo bản Segiri: Vorsch hứa nói ra kẻ đã giết “em trai” Thám tử trên khinh khí cầu (bản Arie: “chị gái”); người cùng chiến đấu ở trận cuối là cộng sự Hugin, nhãn “Partner” (bản Arie là người chị). Mười hai manh mối, sáu bước suy luận và cảnh mở, cảnh kết lấy theo trang vụ trên SilverPalace.life; ảnh bảng, ảnh manh mối và ảnh kết (cảnh kết của vụ) là ảnh trong game từ trang ấy.

**Xem lại bằng video (22.12.2026).** Phát lại từng đoạn bản Segiri trên trình duyệt: phụ đề ghi rõ “Bentham, a company secretary” và việc cô ngờ có kẻ biển thủ; câu bị cắt trong ký ức của Ashley là “When my mother fell ill, my school days ended…”; người mắng “Filthy ant! You got dirt on my shoe!” mang nhãn “Vorsch | Factory Boss”, lời dọa sau đó là của tay sai; câu “Here, a token of my appreciation!” đi cùng cảnh Munin giơ găng Reactor chặn một tên tay sai ôm súng xông qua cửa toa khách; ở trận cuối, câu “You are never truly alone” đi cùng cảnh một bàn tay đeo găng Reactor đỡ lấy Thám tử. Truyện đã sửa theo các chỗ này.

**Đã chốt từ video (23.12.2026).**

- Người phụ nữ đánh cùng Munin ở cuối Hồi là cô thư ký ngồi ở ghế đá đầu vụ, tên Bentham, làm ở UMI (tên theo wiki).
- Diễn biến trận với Paraffin xem lại bằng hình: hắn bóp cổ Munin, Hugin chém đứt cánh tay kim loại của hắn, lò Reactor nóng đỏ rồi nổ.

**Chưa có nguồn xác nhận.**

- Vài câu trong cảnh phim không có nhãn người nói (“I never mentioned my nightmares”, “You are never truly alone”, “Detectives aren't so easy to kill”). Truyện viết theo mạch cảnh và không gán chắc người nói.
- Vorsch nói biết kẻ đã giết em trai Munin; tới hết Hồi VI game chưa cho biết hắn có thật sự biết hay không.
- Tên trang kết “Lọ Lem tái sinh từ tro” do dự án đặt.

**Phần viết thêm.** Vài câu nối đoạn, tên các phần. Lời thoại viết lại bằng tiếng Việt, không chép nguyên văn.

**Nguồn.** Xem [source.md](../source.md).

## Vụ án chính 06: Bí ẩn bạc bị trộm (The Stolen Silver Mystery)

Hồi VI, Hồi cuối của chương I, mã 1002. Câu đố được Ashley đặt ra ở Hồi I (Cảnh Assistant), lời giải đã có trong Hồi V, nhưng bảng của vụ chỉ khép lại ở Hồi VI khi Thám tử thêm ba manh mối về bạn bè. Bảng nhiệm vụ bản Segiri ghi một tên Cảnh duy nhất, “Farewell”, ở cả ba bước đã xem (đi tìm Grimm, quay lại phòng khám, tìm Ashley trước lúc lên đường), nên Hồi VI viết thành một Cảnh. Vụ khép lại ở cung điện ký ức của Thám tử; phần tiễn Ashley và bức thư nằm trong trường `after`.

**Đã đối chiếu.** Lời thoại theo video “Silver Palace 1.0 - Act 6: Farewell (Ending)” của kênh Arie seventline (từ phòng khám Firtho tới bức thư của Ashley), đối chiếu với đoạn Act VI trong bản nhân vật nữ của kênh Segiri. Chỗ khác theo giới tính, truyện theo bản Segiri: Hugin là người đã chết trên khinh khí cầu và sống lại nhờ chia chung mạng sống với chị; Hugin đào Munin ra khỏi đống đổ nát, cho máu, tự thử thuốc ổn định một tháng; câu “Tôi là cái bóng của chị mình”. Bản Segiri có thêm hai đoạn bản Arie không có: Ashley nói ở cổng nhà tù rằng Thám tử đã làm cho cô nhiều hơn cô dám nghĩ nhưng cũng là người cản đường cô, và cảnh chiếc váy may từ rèm vải mà Rachel, Miya tặng. Bảy manh mối, năm giả thuyết và cảnh kết lấy theo trang vụ trên SilverPalace.life; ảnh bảng, ảnh manh mối và ảnh kết là ảnh trong game từ trang ấy. yt-dlp không tải được video Segiri (YouTube trả 403), nên tên Cảnh được đọc bằng cách phóng to khung hình trên trình duyệt. Các đoạn mơ hồ (cảnh ba năm trước và cuộc nói chuyện trong phòng khám, nhà tù Hải quân, lộ trình, trạm tàu treo) được xem lại bằng cách phát video từng đoạn trên trình duyệt: nhãn người nói trên phụ đề cho thấy chính Munin đưa viên đạn ra và nói câu về sự thật, Hugin nói câu phá sào huyệt, câu “mạng sống của chị quý hơn tất cả” và lời chào; cảnh ba năm trước là Munin ôm Hugin trên ghế; cỗ Reactor do nữ hoàng ban là của Munin, cỗ không rõ ai gửi là của Hugin; Ashley vào phòng giam trong đồng phục cai ngục và thiêu Vorsch trong lửa; tên hai nơi trên lộ trình là Upper và Lower Flocculent.

**Đã chốt từ video (23.12.2026).**

- Cảnh nghĩa địa trong cung điện ký ức sau bức thư của Ashley thuộc phần khép lại chương; người giữ mộ tên Morgane. Truyện thêm phần “Người giữ mộ” theo bản Admiralvic, từ 10:11:12. Đọc lại phụ đề bản Segiri (10:44:21–10:47:04): cung điện ký ức ấy là của Morgane, chính Morgane nói mỗi ngôi mộ là một ký ức mình không muốn quên, và Munin dựng mộ để nhắc mình đừng mang bí ẩn xuống mồ.
- Munin là người trả cuốn sổ cho Grimm (10:05:51), không phải ngược lại.

**Chưa có nguồn xác nhận.**

- Lời cuối của Ashley ở trạm tàu treo bị bỏ dở, tiếp theo là gần hai mươi giây không lời: tàu treo tới, cánh hoa bay, máy quay lia xuống chân hai người rồi lên gương mặt sững sờ của Thám tử. Game không cho thấy chuyện gì xảy ra; truyện kể đó là một nụ hôn.
- Thẻ “Sự che chở của Lorin” nhắc ánh mắt hiểu ý Lorin nhìn Munin nhưng không nói vào lúc nào; truyện đặt ở cảnh Rex hỏi về Ashley và Lorin chuyển đề tài.
- Tên trang kết “Con kiến bước ra khỏi két” do dự án đặt.

## Kỳ án bên lề 01: Rắc rối của Lorin (Lorin's Troubles)

**Đã đối chiếu.** Đối chiếu với playthrough nhiệm vụ “A Terrible Role Model” (kênh Mobile Game): Lorin ngủ gục ở bàn, chính ông gọi Thám tử quay lại Silvernia; găng đấm bốc sờn rách; cốc cà phê còn bốc hơi; chồng hồ sơ có ghi chú và chữ ký của Lorin; Thám tử lần theo đơn khiếu nại, đuổi theo và đánh bại bộ ba côn đồ; nửa huy hiệu Trường Luyện kim; bức graffiti và chữ ký “Silverfist”; các câu suy luận trên bảng (chữ S và R quen thuộc); câu cuối định tìm lại đám côn đồ.

**Xem lại bằng video (22.12.2026).** Bản Segiri (Full Game Playthrough, Female MC) có trọn nhiệm vụ, khoảng 4:31:48–5:00:54. Truyện bổ sung theo video: viên cảnh sát đi tới đi lui trước Sở với bản báo cáo vụ người sói, Thám tử nhận mang giúp; một viên cảnh sát kể chuyện Lorin bị đám côn đồ đánh; lời người viết đơn và người qua đường; tên bộ ba Alex, Bobo, Caesar; cảnh bộ ba nói về Silverfist “đi mãi rồi” và lời hứa của Thám tử; lời Thám tử vạch Lorin là Silverfist (dòng chữ khắc ở cổ găng, lý do ông không đỡ đòn); phần sau lời giải: chiếc găng và lời nhắn “quay lại trường học”, câu hỏi thử “găng gì” và câu đáp “tay không”, mật mã, cuộc trò chuyện của Lorin, cái tên “Lady Silverarm”. Mật mã trong lời nhắn chỉ được kể lại đại ý.

**Chưa có nguồn xác nhận.**

- Vụ chỉ có một cái kết, không có tên; tiêu đề “Sự thật sau rắc rối” do dự án đặt. Vết thương của Lorin dính tới người sói, chuyện này nối sang Chuyện xưa 01.

## Kỳ án bên lề 02: Cái chết của nhà văn (Death of a Writer)

**Đã đối chiếu.** Đối chiếu với playthrough từ 0:00 đến 6:15: người dẫn trò rao “một căn phòng, một thi thể, hai nghi phạm”; Thám tử hỏi về án mạng ở khách sạn Viola Tricolor; Sổ tay vụ án (biên bản khám nghiệm, nhiệm vụ của Thám tử, ghi chú về lần đầu hội tổ chức sự kiện); ma-nơ-canh gỗ thay thi thể; nhân viên khách sạn lúng túng; đèn soi thấy dấu giày ở mặt trong khung giường; mở khóa cánh cửa trong phòng; “Nhật ký của người chết” cùng dòng góp ý về tựa đề và lời Thám tử chê đạo cụ làm ẩu; các câu suy luận trên bảng; câu hỏi của người dẫn trò ở cuối. Chuỗi hai vụ theo SilverPalace.life: Death of a Writer mở Death of an Artist, cả hai đều là thử thách hằng tháng của hội Red Herring.

**Xem lại bằng video (22.12.2026).** Phát lại trọn đoạn trong video Untold Cases Part 2: truyện khớp với phụ đề, không phải sửa. Đã tìm thêm bản chơi trọn vụ trên YouTube (kênh Ese_Uri ES, CGInferno, GrayFiend, Shirrako và tìm theo tên vụ bằng nhiều thứ tiếng) nhưng không thấy bản nào có đủ lời thoại của vụ này.

**Chưa có nguồn xác nhận.**

- Không tìm được video nào giữ lại phần hỏi chuyện nhân chứng, người phục vụ và hai nghi phạm, cũng như đoạn báo đáp án cho cảnh sát. Lời khai trong truyện lấy từ thẻ manh mối trên SilverPalace.life, không thêm lời thoại.
- Nhà văn, vệ sĩ và cô người yêu không có tên trong nguồn.

**Phần viết thêm.** Vài câu nối đoạn. Lời thoại viết lại bằng tiếng Việt, không chép nguyên văn. Tên hội giữ nguyên “Red Herring” (nghĩa: mồi nhử đánh lạc hướng).

**Nguồn.** Xem [source.md](../source.md).

## Kỳ án bên lề 03: Hai số phận (One Pot, Parted Fates)

**Đã đối chiếu.** Đối chiếu với playthrough: Thám tử nhận ra ngay từ đầu “nạn nhân” còn thở và vẫn tỉnh; người bạn đi cùng là người kể chuyện nạn nhân nôn; sau lời giải, Eleanor ngồi dậy chỉnh lại váy áo; sau đó Thám tử nói chuyện với hai quý bà trước cửa quán. Người chơi cũng đã xác nhận phần kết là màn kịch dàn dựng.

**Xem lại bằng video (22.12.2026).** Phát lại trọn đoạn trong video Untold Cases Part 2: truyện khớp với phụ đề, không phải sửa. Đã tìm thêm bản chơi trọn vụ trên YouTube (kênh Ese_Uri ES, CGInferno, GrayFiend, Shirrako và tìm theo tên vụ bằng nhiều thứ tiếng) nhưng không thấy bản nào có đủ lời thoại của vụ này.

**Phần viết thêm.** Chỉ thêm vài câu tả cảnh và nối đoạn. Lời thoại viết lại bằng tiếng Việt, không chép nguyên văn. Video bỏ qua đoạn hội thoại trước cửa quán nên truyện không viết nội dung cuộc trò chuyện ấy.

**Nguồn.** Xem [source.md](../source.md).

## Kỳ án bên lề 04: Nhân danh tình yêu (In the Name of Love)

**Đã đối chiếu.** Đối chiếu với playthrough riêng của vụ: người đàn ông bồn chồn sợ báo cảnh sát; căn hộ có phòng ngoài thông vào phòng ngủ nhỏ; lò sưởi còn ấm; dấu hiệu ngộ độc khí than; máy Glacies Reactor ở góc phòng; cửa sổ chưa mở; ống khói đóng; mảnh dẹt màu xanh lục trong tro; giọt sáp trên gạch; các câu suy luận trên bảng; tên người em gái là Marsha. Kết thật đối chiếu với video Untold Cases Part 1 (0:00–0:51): miếng gảy đàn rơi trong ống khói, cháy ra mùi long não như băng phiến.

**Xem lại bằng video (22.12.2026).** Đối chiếu với bản chơi trọn vụ của kênh Ese_Uri ES (phụ đề tiếng Tây Ban Nha): người đàn ông bồn chồn mặc áo đỏ là Henry, chồng chưa cưới của Marsha và là tay chơi guitar; người anh tên Martin; Marsha muốn thuê Thám tử, Henry thì ngăn; Thám tử vẫn yêu cầu báo Sở Cảnh sát. Thêm lời khai của người hàng xóm nhiều chuyện (chính ông dập lò sưởi), của Henry và của Marsha (váy bám xơ vải, dùng chìa khóa dự phòng). Thêm cảnh đối chất sau cả hai kết: kết thật Henry nhận tội vì yêu; kết khác Henry bác lời buộc tội, viên cảnh sát nói chưa đủ bằng chứng và Marsha xin khép vụ. Bản cũ viết cuộc gặp Marsha trong căn hộ; trong game họ gặp nhau ngoài phố.

**Đã chốt từ video (23.12.2026).**

- Lò sưởi nhỏ nằm ở phòng ngoài: lời thoại nói rõ, còn thẻ “Closed Flue” ghi phòng ngủ là lệch. Truyện theo lời thoại.

**Chưa có nguồn xác nhận.**

- Chỉ có lời Henry nói tình cảm Martin dành cho em gái là “méo mó”; truyện ghi là lời Henry.

**Phần viết thêm.** Vài câu nối đoạn. Lời thoại viết lại bằng tiếng Việt, không chép nguyên văn.

**Nguồn.** Xem [source.md](../source.md).

## Kỳ án bên lề 05: Từ trong cơn mưa (Out of the Downpour)

**Đã đối chiếu.** Đối chiếu với playthrough riêng của vụ: Lorin than chuyện giấy tờ; lá thư của phu nhân Maria về hồn ma ở dinh thự nhà Williams; Sidney nói phu nhân ở lì trong phòng làm việc; lời phu nhân và Thám tử khi gặp nhau; tờ báo dính nước, cửa sổ đóng, bàn sạch; áo choàng thêu diên vĩ bọc dao găm khắc E. W.; dấu đất không phải của Thám tử; Sidney thấy bóng đen, phu nhân nghe giọng đàn ông; các câu suy luận trên bảng; cuốn kinh gia truyền nhà Williams có tên Edgar và Madeline; câu hỏi về Nam tước và Nữ hoàng Mary; lời chào cuối.

**Xem lại bằng video (22.12.2026).** Đối chiếu với bản chơi trọn vụ của kênh Ese_Uri ES (phụ đề tiếng Tây Ban Nha): thêm lời kể của phu nhân Maria về đêm hôm trước; lời khai đầy đủ của Sidney (Grant đã nghỉ, Boris ở viện điều dưỡng, thảm mới, ngủ quên); lời thú nhận của Sidney giữa hai lần suy luận (người khách trùm áo choàng, con dao găm là quà cưới, cuốn kinh gia truyền); Thám tử giấu phu nhân Maria sự thật về kẻ giết chồng bà; cuộc nói chuyện cuối với Sidney về Boris. Cuốn kinh gia truyền chuyển sang bước suy luận cuối vì trong game chỉ xem được sau lời thú nhận. Bản tiếng Anh của kênh CGInferno (1:26:55–1:40) xác nhận hoa văn trên áo choàng là hoa diên vĩ; bản Tây Ban Nha gọi là hoa hồng.

**Đã chốt từ video (23.12.2026).**

- Xem trọn bản Ese_Uri ES: Thám tử vào phòng làm việc lúc tám giờ tối, có tờ báo buổi chiều; căn phòng bị lục và khóa cửa từng được gia cố; Sidney đã kể chi tiết về vị khách từ hai năm trước. Truyện đã bổ sung.

**Chưa có nguồn xác nhận.**

- Vụ chỉ có một cái kết, không có tên; tiêu đề “Trở về trong đêm mưa” do dự án đặt.

**Phần viết thêm.** Vài câu nối đoạn. Lời thoại viết lại bằng tiếng Việt, không chép nguyên văn.

**Nguồn.** Xem [source.md](../source.md).

## Kỳ án bên lề 06: Giữa hai bữa ăn (Between Meals)

**Đã đối chiếu.** Đối chiếu với playthrough của kênh Sneaky Crayon: viên cảnh sát trẻ bối rối (một con chó chết, một người đàn ông không nói được, một chiếc bánh mì); chủ con chó quá đau lòng, người đầy vết cắn; chẳng ai quanh đó ưa hai kẻ ấy; tờ cáo thị “chó hoang hay ma chó săn”; các câu suy luận trên bảng (vết cắn là của chính con chó; chiếc bánh có nhân nhưng nhân nằm chỗ khác; miếng thịt từ đó mà ra). Manh mối, kết và tóm tắt sự thật lấy từ SilverPalace.life.

**Xem lại bằng video (22.12.2026).** Video “Silver Palace - Exploration Part 2 | Between Meals Quest” của kênh Senifler (19:20–20:40) có đoạn sau khi trình bày kết luận, đọc trên khung hình (lời thoại không lồng tiếng): Thám tử nói với viên cảnh sát đây là vụ đầu độc nhắm vào con chó, nhắc tờ cáo thị về “werehound”; viên cảnh sát kể về loạt vụ quái vật nửa người nửa chó ở Riverside và nói theo Sở thì đó là người thường bị biến đổi; cậu sẽ bắt đầu từ những người dân phản đối con chó gay gắt nhất. Truyện thêm đoạn “Lời đồn về ma chó săn”.

**Đã chốt từ video (23.12.2026).**

- Xem trọn vụ ở bản Ese_Uri ES và bản tiếng Anh của Ren & Ryl (từ 0:12 tới 4:25): lời của các chủ tiệm, vết cắn và câu chuyện ngụ ngôn ở kết khác đều đã khớp và được bổ sung.

**Phần viết thêm.** Vài câu nối đoạn. Lời thoại viết lại bằng tiếng Việt, không chép nguyên văn.

**Nguồn.** Xem [source.md](../source.md).

## Kỳ án bên lề 07: Chất độc màu son (The Scarlet Poison)

**Đã đối chiếu.** Đối chiếu với playthrough: viên cảnh sát định tới văn phòng tìm Thám tử thì gặp ngoài phố; nạn nhân đi từ chỗ khác trong phòng tới bàn trang điểm rồi mới gục; trong kết khác, cô hầu gái bị tạm giữ và kết quả xét nghiệm cho thấy cây cọ không có độc; sau kết thật, hôm sau có một vị khách không báo trước và báo đăng tin Học viện Hoàng gia giúp Sở Cảnh sát phá án. Người chơi xác nhận vị khách ấy là Eleanor.

**Xem lại bằng video (22.12.2026).** Phát lại trọn đoạn trong video Untold Cases Part 2: truyện khớp với phụ đề, không phải sửa. Đã tìm thêm bản chơi trọn vụ trên YouTube (kênh Ese_Uri ES, CGInferno, GrayFiend, Shirrako và tìm theo tên vụ bằng nhiều thứ tiếng) nhưng không thấy bản nào có đủ lời thoại của vụ này.

**Chưa có nguồn xác nhận.**

- Không tìm được video nào giữ lại cuộc nói chuyện với Eleanor hôm sau; truyện không viết hai người nói gì và không nói rõ ai trong nhà tham gia vở kịch.

**Phần viết thêm.** Chỉ thêm vài câu tả cảnh và nối đoạn. Lời thoại viết lại bằng tiếng Việt, không chép nguyên văn. Nguồn không nêu tên viên cảnh sát, ông quản gia hay cô hầu gái.

**Nguồn.** Xem [source.md](../source.md).

## Kỳ án bên lề 08: Dạ tiệc rùng rợn (The Macabre Soirée)

**Đã đối chiếu.** Đối chiếu với playthrough từ 15:25 đến 24:55: cô hầu gái ở lối vào lo bà chủ bị chính bạn mình giết; phòng làm việc ấm, lò không còn cháy nhưng vẫn tỏa hơi ấm, nhiều tro; lọ thuốc hen rỗng, nhãn dặn uống đúng giờ và pha loãng; cốc còn chút đồ uống, hơi nước đọng ngoài thành; khăn choàng vứt hờ; lò sưởi phòng ăn sạch tro; đồ ăn, đồ uống như nhau, thiếu một cốc; lịch để bàn ghi lời mời Catherine. Sau lời giải thứ nhất, Catherine vùng khỏi viên cảnh sát, uống cạn một cốc và nhai hết đá. Thám tử xem lại lọ thuốc (bột tinh thể dưới đáy), bàn có bút mực nhưng không có giấy, vết bụi của giấy tờ và cuốn sổ; viên cảnh sát gỡ dây chắn phòng ngủ; trong phòng ngủ có đơn thuốc mười ngày, hướng dẫn cấm uống khi có kết tủa, cuốn sổ hằn chữ “chia tài sản”, “chuyển giao”, “Catherine”, “Oliver”. Cơ chế axit trung hòa thuốc kiềm tạo kết tủa, quá liều ở lần uống cuối. Kết thật: Catherine và cô hầu gái chạy lên cứu nữ bá tước, cảnh sát bắt Oliver, sau đó Thám tử hỏi Eleanor đã tỉnh rằng thuốc giải có tác dụng không. Kết khác (theo bảng trong video): vị đắng làm bà phấn khích, lên cơn hen và ngạt thở.

**Xem lại bằng video (22.12.2026).** Phát lại trọn đoạn trong video Untold Cases Part 2: truyện khớp với phụ đề; chỉ gắn thêm manh mối “Bệnh của người chết” vào đoạn xem thi thể vì trước đó truyện bỏ sót. Đã tìm thêm bản chơi trọn vụ trên YouTube (kênh Ese_Uri ES, CGInferno, GrayFiend, Shirrako và tìm theo tên vụ bằng nhiều thứ tiếng) nhưng không thấy bản nào có đủ lời thoại của vụ này.

**Đã chốt từ video (23.12.2026).**

- Nữ bá tước còn sống: trong game có bước nói chuyện với Eleanor đã tỉnh và câu hỏi về thuốc giải. Truyện theo game, không theo tóm tắt trên SilverPalace.life. Lý do ở kết khác (lên cơn hen rồi ngạt thở) cũng theo bảng trong game.

**Chưa có nguồn xác nhận.**

- Không tìm được video nào giữ lại cuộc nói chuyện với viên cảnh sát lúc mới tới, cảnh cho dùng thuốc giải và câu trả lời của nữ bá tước; truyện không viết.
- SilverPalace.life nói Oliver là cháu trai nữ bá tước; video không nhắc quan hệ này.

**Phần viết thêm.** Câu mở đầu nhắc lại hai vụ trước và vài câu nối đoạn. Lời thoại viết lại bằng tiếng Việt, không chép nguyên văn. Phần điều tra lần hai nằm trong bước 3 của Bảng bằng chứng vì trong game nó diễn ra giữa hai lần suy luận.

**Nguồn.** Xem [source.md](../source.md).

## Kỳ án bên lề 09: Giữa hai hơi thở (Between Breaths)

**Đã đối chiếu.** Đối chiếu với video Untold Cases Part 2 (24:54–28:59): cô hầu gái nghiêm nghị nhờ Thám tử; Celine dẫn đường, bác sĩ của phu nhân Eleanor đang chăm Dersey; tít báo cổ phiếu ngành hóa chất lao dốc ngày thứ ba; Celine nói phần lớn tiền tiết kiệm nằm trong cổ phiếu ấy; đào rửa sạch mà vỏ có vết cạo; bình xịt rửa sạch xếp hàng, chiếc ngoài cùng bị cạy; thư thu hồi lô FB-0632; các câu suy luận trên bảng của cả hai kết.

**Xem lại bằng video (22.12.2026).** Phát lại trọn đoạn trong video Untold Cases Part 2: thêm câu của cô hầu gái nghiêm nghị khi Thám tử tới trình bày kết luận (28:30). Bản của kênh CGInferno (1:20:41) cũng bỏ qua lời thoại của các nhân vật. Đã tìm thêm bản chơi trọn vụ trên YouTube (kênh Ese_Uri ES, CGInferno, GrayFiend, Shirrako và tìm theo tên vụ bằng nhiều thứ tiếng) nhưng không thấy bản nào có đủ lời thoại của vụ này.

**Đã chốt từ lời thoại (26.12.2026).** Theo kịch bản nhiệm vụ 80461 trên SilverPalace.life:

- Cô hầu gái nghiêm nghị là người của phu nhân Eleanor, được bà cử tới chăm sóc Dersey. Mẹ Dersey là em hoặc chị của phu nhân, đã cắt đứt với gia đình hơn mười năm.
- Có bác sĩ của phu nhân chăm sóc, Dersey sẽ sớm qua khỏi.
- Phần “Lời thú nhận của Celine” theo đúng đoạn cuối của kịch bản (80461-2), Antigravity so lại từng câu với lời gốc. Đầu truyện thêm chuyện mẹ Dersey cắt đứt với gia đình và Celine không hề biết anh có người dì (80461-0), vì lời thú nhận nhắc tới.
- Lời bác sĩ có trong kịch bản (80461-1): sợi thực vật chỉ có rất ít, và chỉ ở đầu ngón tay, không có ở miệng hay mũi.

**Phần viết thêm.** Vài câu nối đoạn. Lời thoại viết lại bằng tiếng Việt, không chép nguyên văn.

**Nguồn.** Xem [source.md](../source.md).

## Kỳ án bên lề 10: Phép màu đường thủy (Miracle of the Waterways)

**Đã đối chiếu.** Đối chiếu với video Untold Cases Part 2 (28:59–32:58): quản gia bực bội thề gã kia bị nhốt từ hôm qua; nhà quý tộc lo âu đưa chìa khóa; kho trống mà bừa bộn; gã tay chân sợ đã chọc giận thần linh; thép gai trên cao; thanh sắt gỉ; vết rượu và mảnh thủy tinh; vết rạch trên chăn; cổ chai có gờ; dấu giày vải đế mỏng; mẩu giấy đòi để tiền ở ngã ba cống thứ hai; các câu suy luận trên bảng của cả hai kết.

**Xem lại bằng video (22.12.2026).** Đối chiếu với bản chơi trọn vụ của kênh Ese_Uri ES: thêm lời kể của quản gia Dorian (gã bịp vào chi nhánh bên kênh cống, sờ các kệ, đòi tiền che chở), chuyện chìa khóa trong bữa tiệc, lời gã tay chân về ký hiệu bằng ruy băng, chi tiết thép gai không dính máu và cỡ giày của người ngoài; viết lại phần trình bày lời giải thành cuộc đối đáp ở cả hai kết.

**Đã chốt từ video (23.12.2026).**

- Đoạn trước đây không đọc được phụ đề đã xem lại ở bản Ese_Uri ES (9:45 tới 13:55). Cách dùng thanh sắt, tấm chăn và cái chai, cùng câu nói về vết máu trên thép gai ở kết khác, đã sửa theo lời Thám tử trong game.

**Chưa có nguồn xác nhận.**

- “Thủy Thần” là tên dịch của Waterway God; game không giải thích thêm về giáo phái này. Mô tả “Vòng dây thừng” lấy từ thẻ manh mối.

**Phần viết thêm.** Vài câu nối đoạn. Lời thoại viết lại bằng tiếng Việt, không chép nguyên văn.

**Nguồn.** Xem [source.md](../source.md).

## Kỳ án bên lề 11: Cái chết của họa sĩ (Death of an Artist)

**Đã đối chiếu.** Đối chiếu với playthrough từ 32:58 đến 36:58: “vẫn là những diễn viên quen mặt”; diễn viên vào vai ba nhân viên tiệm; Sổ tay vụ án (chi tiết vụ án và nhiệm vụ của Thám tử); sợi chỉ vàng; lời Thám tử về đạo cụ sơ sài và họa sĩ không bị gì lâu dài; tên sự kiện “Death of a Painter” chỉ để kịch tính; hồ sơ bệnh án (dị ứng xoài, lần đầu tới Silvernia, nằm viện ba ngày) cùng dòng góp ý của ban tổ chức; tấm thẻ thay đạo cụ; vệt sơn khô; hộp đồ nghề trống; bức tranh dang dở; các câu suy luận trên bảng (kể cả nhánh kết khác); câu hỏi của người dẫn trò.

**Xem lại bằng video (22.12.2026).** Phát lại trọn đoạn trong video Untold Cases Part 2: thêm lời rao của người dẫn trò về người họa sĩ (14:42, nghe được lúc người chơi còn đang làm vụ khác). Đã tìm thêm bản chơi trọn vụ trên YouTube (kênh Ese_Uri ES, CGInferno, GrayFiend, Shirrako và tìm theo tên vụ bằng nhiều thứ tiếng) nhưng không thấy bản nào có đủ lời thoại của vụ này.

**Chưa có nguồn xác nhận.**

- Không tìm được video nào giữ lại lời khai của người mẫu và đoạn nói chuyện sau câu hỏi của người dẫn trò; truyện dùng thẻ manh mối “Drink-Buying Painter”, kết luận trên bảng và tóm tắt sự thật.
- Không rõ “giường” trong thẻ “Golden Threads” nằm ở phòng nào; truyện giữ nguyên như thẻ.

**Phần viết thêm.** Vài câu nối đoạn. Lời thoại viết lại bằng tiếng Việt, không chép nguyên văn. Tên tiệm Solferino lấy từ Sổ tay vụ án.

**Nguồn.** Xem [source.md](../source.md).

## Kỳ án bên lề 12: Bóng ma dưới cống (The Gutter Wraith)

**Đã đối chiếu.** Đối chiếu với playthrough riêng của vụ (kênh Mobile Game) và video Untold Cases Part 1 (2:12–4:53): băng đảng dùng cống ngầm làm kho giấu hàng lậu; Thám tử định xem thi thể trước rồi mới báo Sở Cảnh sát; dòng chảy và mực nước ổn định; người chết là Simon, kẹt đứng trong thùng hàng; hộp nến đã thắp; lỗ thủng gần đáy; thùng nằm sát mép nước; gã đàn em hỏi chuyện trừ tà; các câu suy luận trên bảng của cả hai kết; câu cuối của kết thật (kẻ giết là tay trùm, chưa phải lúc vạch mặt, cần câu giờ).

**Xem lại bằng video (22.12.2026).** Đối chiếu với bản chơi trọn vụ của kênh Ese_Uri ES: thêm lời người bán hàng về Bóng ma dưới cống, cuộc chạm mặt với tay trùm, lời kể của Harry, Luke và tay trùm; thêm hai đoạn sau kết thật (Thám tử lừa cả băng ra “chỗ làm phép” cho cảnh sát mai phục, tay trùm thú nhận giết Simon vì anh ta phát hiện hắn giấu ma túy trong hàng ăn cắp); thêm cuộc đối đầu sau kết khác. Lời khen “sắc sảo, nhanh tay” của tay trùm là lúc hỏi chuyện, không phải sau kết khác như bản trước, nên đã chuyển chỗ.

**Đã chốt từ video (23.12.2026).**

- Tên hai đàn em: mỗi người nhắc tới người kia bằng tên, nên chỉ có một cách ghép là Harry trung thành và Luke nhát gan.

**Phần viết thêm.** Vài câu nối đoạn. Lời thoại viết lại bằng tiếng Việt, không chép nguyên văn.

**Nguồn.** Xem [source.md](../source.md).

## Kỳ án bên lề 13: Pha trộn hoàn hảo (The Perfect Blend)

**Đã đối chiếu.** Đối chiếu với video Untold Cases Part 1 (4:53–6:00): các câu suy luận trên bảng (giẻ và vải bố mùi ngọt chứ không hắc như thuốc nhuộm; cà phê đổ vào kem để vẽ; cậu con trai hay ngậm ngón tay; hai hộp kem với hai cốc và hai phần ba cốc cà phê ra đúng sắc xanh rừng); viên cảnh sát hiếu kỳ chào Thám tử quay lại.

**Xem lại bằng video (22.12.2026).** Đối chiếu với bản chơi trọn vụ của kênh Ese_Uri ES: viết lại phần điều tra theo lời thoại (cô bán kem, viên cảnh sát hiếu kỳ, Ginkgo ở Voicepipe Café, đống rác bên dãy nhà liền kề) và thêm cuộc nói chuyện sau cả hai kết. Viên cảnh sát hiếu kỳ đúng là người đã dàn xếp vụ cãi nhau.

**Đã chốt từ video (23.12.2026).**

- Bản Ese_Uri ES cho biết cậu bé gần mười tuổi và lớp kem tan trong khoảng mười lăm phút; truyện đã bổ sung.

**Chưa có nguồn xác nhận.**

- Tên đồ uống giữ nguyên tiếng Anh (Cylinder Espresso, Flask Drip Coffee, Sweet Repose). Màu xanh của Sweet Repose suy ra từ tóm tắt (xanh pha nâu thành xanh thẫm).

**Phần viết thêm.** Vài câu nối đoạn. Lời thoại viết lại bằng tiếng Việt, không chép nguyên văn.

**Nguồn.** Xem [source.md](../source.md).

## Kỳ án bên lề 14: Máu mủ và tay nghề (Kith, Kin, and Craftsmanship)

**Đã đối chiếu.** Đối chiếu với playthrough kết “The Fruits of Wrath” (kênh Mobile Game) và video Untold Cases Part 1 (6:00–7:35): viên cảnh sát gấp gáp nhờ giúp; Albert giục làm nhanh vì xác cha còn nằm đó; hiện trường còn gần như nguyên; vệt máu bên cửa sổ, may mà Margo chưa lau; thuốc nitroglycerin; ống cắm bút ở đầu bàn bên kia; dao rọc giấy làm riêng dài chừng 8 inch; lá thư đã mở; xác đã cứng, không vết bầm, không giằng co; Albert cãi nhau với người chết và sau đó không ai vào phòng; các câu suy luận trên bảng của cả hai kết; tên người chết là Ernest.

**Xem lại bằng video (22.12.2026).** Đối chiếu với bản chơi trọn vụ của kênh Ese_Uri ES: thêm lời viên cảnh sát về hai cha con (quý tộc làm nghề chế tác Silverium, Albert tự tới báo tin), lời khai của Margo và Albert, đoạn đối chất và lý do giết người sau kết thật (Ernest định bán xưởng cho UMI giá rẻ), đoạn Albert giục khép vụ sau kết khác.

**Đã chốt từ video (23.12.2026).**

- Hiện trường là phòng làm việc ở lầu một. Hai cha con cãi nhau lúc mười giờ rồi Albert bị đuổi ra ngoài. Đối chiếu bản trọn vụ và wiki.

**Phần viết thêm.** Vài câu nối đoạn. Lời thoại viết lại bằng tiếng Việt, không chép nguyên văn.

**Nguồn.** Xem [source.md](../source.md).

## Kỳ án bên lề 15: Ký hiệu nước cờ (Descriptive Notation)

**Đã đối chiếu.** Đối chiếu với playthrough riêng của vụ (kênh Mobile Game) và video Untold Cases Part 1 (7:35–8:30): ông Eckhart quát đòi “tài liệu”, ông Barnet bảo mình không lấy gì; tủ cổ khóa còn nguyên, cửa và cửa sổ không bị phá; thuốc bổ cho đầu óc; chìa khóa trong túi áo khoác ông Eckhart; tờ giấy trong sách cũ trông như hóa đơn quá hạn, dính vệt trà; dãy nước cờ ở mặt sau là khai cuộc Ruy López; các câu suy luận trên bảng của cả hai kết.

**Xem lại bằng video (22.12.2026).** Đối chiếu với bản chơi trọn vụ của kênh Ese_Uri ES: thêm cảnh gặp hai ông ngoài phố, phần hỏi chuyện về ván cờ đêm qua, đoạn kết sau kết thật (ông Eckhart nhớ ra mình đã tự giấu, ông Barnet nói về tuổi già) và màn “gián điệp” hài hước sau kết khác.

**Chưa có nguồn xác nhận.**

- Minnie, người từng bị ông Eckhart đổ oan lấy ví, chỉ được nhắc một lần; mọi bản chơi và wiki đều không cho biết là ai.

**Phần viết thêm.** Vài câu nối đoạn. Lời thoại viết lại bằng tiếng Việt, không chép nguyên văn.

**Nguồn.** Xem [source.md](../source.md).

## Kỳ án bên lề 16: Có chí thì nên (Where There's a Will)

**Đã đối chiếu.** Đối chiếu với video Untold Cases Part 2 (36:58–40:50): viên cảnh sát thận trọng chỉ phòng ông chủ ở phía sau; căn phòng trống như tu viện; vệt máu ngang trên bệ lò sưởi, lò chưa đốt; người chết nằm ngửa, đầu nhiều vết rách, quần áo không dấu giằng co; cửa sổ cài trong; bàn ọp ẹp với chai rượu rỗng còn nguyên; phòng cô hầu gái có chậu gỗ, khăn ẩm và máy Glacies Reactor đã dùng; cô hầu gái mắt đỏ, bình tĩnh, lòng bàn tay phải sưng; viên cảnh sát tự tin báo bắt gặp một quý ông vừa ghé thăm nạn nhân; tên trên bảng là Where There's a Will; các câu suy luận trên bảng của cả hai kết.

**Xem lại bằng video (22.12.2026).** Đối chiếu với bản chơi trọn vụ của kênh Ese_Uri ES: thêm cảnh hai viên cảnh sát cãi nhau, lời khai của cô hầu gái và vị khách, màn vạch trần và lời thú tội sau kết thật, đoạn nói chuyện sau kết khác. Vị khách là người muốn mua lại cô hầu gái; game chỉ gọi ông ta là “người đàn ông bối rối”.

**Đã chốt từ video (23.12.2026).**

- Vết sưng nằm ở lòng bàn tay phải, giữa ngón cái và ngón trỏ; mắt cô hầu đỏ ngầu. Đối chiếu lời thoại tiếng Anh ở bản CGInferno (1:52:30 tới 1:58:46).

**Chưa có nguồn xác nhận.**

- Câu về “tự do” ở kết khác không rõ là do ông chủ hay do Thám tử mang lại; truyện viết trung tính “sự tự do mình vừa có được”.

**Phần viết thêm.** Vài câu nối đoạn. Lời thoại viết lại bằng tiếng Việt, không chép nguyên văn.

**Nguồn.** Xem [source.md](../source.md).

## Kỳ án bên lề 17: Chậu hoa hồng (The Potted Rose)

**Đã đối chiếu.** Đối chiếu với playthrough riêng của vụ (kênh Mobile Game) và video Untold Cases Part 1 (8:30–hết): viên cảnh sát không tin ông Harold có thể chết vì một chậu hoa; xe lăn quay lưng vào tường, cửa sổ tầng một ngay trên; chậu nặng hơn mười pao; chỗ chậu vỡ ngay trước cửa sổ; tờ báo vo tròn, ẩm, mực nhòe, sờ thấy cát; viên cảnh sát nghe tiếng gốm vỡ rồi chạy tới; các câu suy luận trên bảng của cả hai kết; câu khép vụ.

**Xem lại bằng video (22.12.2026).** Đối chiếu với bản chơi trọn vụ của kênh Ese_Uri ES: thêm lời khai của viên cảnh sát, cô con gái và người con trai, màn đối chất và lời thú tội sau kết thật, đoạn nghi ngờ của viên cảnh sát sau kết khác. Sửa chi tiết chậu hoa: Thám tử nói người con lấy chậu từ dưới nhà, không phải từ tầng một.

**Đã chốt từ video (23.12.2026).**

- Viên cảnh sát là người nghe thấy tiếng chậu vỡ; chậu hoa nặng hơn mười pao; chậu rơi từ cửa sổ phòng làm việc ở lầu một; mẩu báo được đưa về Sở xét nghiệm. Đối chiếu bản Pk-Gaming (5:30 tới 20:45) và bản Ese_Uri ES.

**Chưa có nguồn xác nhận.**

- Câu cuối của cô con gái bị anh trai cắt ngang ngay trong game. Truyện không nói ông Harold qua đời: theo thẻ manh mối, ông đang hôn mê.

**Phần viết thêm.** Vài câu nối đoạn. Lời thoại viết lại bằng tiếng Việt, không chép nguyên văn.

**Nguồn.** Xem [source.md](../source.md).

## Kỳ án bên lề 18: Bóng người biến mất (The Vanishing Silhouette)

**Đã đối chiếu.** Đối chiếu với video Untold Cases Part 2 (40:50–hết): bà cụ thề tận mắt thấy người đàn bà treo cổ; Thám tử nghe viên cảnh sát bối rối kể trước rồi hỏi ba người trong cuộc; xem cửa sổ từ con hẻm theo lời khuyên của viên cảnh sát; sổ sách tiệm may vương trên đá lát, mang trả người anh; phòng ngoài cùng bên phải tầng một, khung cửa hẹp; các câu suy luận trên bảng của cả hai kết; tên vụ và tên kết thật trên bảng.

**Xem lại bằng video (22.12.2026).** Phát lại trọn đoạn trong video Untold Cases Part 2: thêm câu của viên cảnh sát báo bà cụ choáng váng đã về nghỉ (44:32); “first floor” đổi thành “lầu một” cho khỏi nhầm với tầng trệt, vì tiệm may nằm bên dưới nhà kho. Đã tìm thêm bản chơi trọn vụ trên YouTube (kênh Ese_Uri ES, CGInferno, GrayFiend, Shirrako và tìm theo tên vụ bằng nhiều thứ tiếng) nhưng không thấy bản nào có đủ lời thoại của vụ này.

**Đã chốt từ video (23.12.2026).**

- Khung cửa sổ hẹp là chi tiết có trong lời thoại tiếng Anh ở bản CGInferno (2:14:24 tới 2:18:30); truyện đã thêm.

**Chưa có nguồn xác nhận.**

- Không tìm được video nào giữ lại đoạn hỏi bà cụ, hai anh em và viên cảnh sát, cũng như đoạn sau kết luận; lời khai lấy từ thẻ manh mối.
- Câu trên bảng nói người em làm ám mùi rượu nên treo váy cho bay mùi, tóm tắt lại nói cậu giặt váy rồi treo cho khô. Truyện theo câu trên bảng.

**Phần viết thêm.** Vài câu nối đoạn. Lời thoại viết lại bằng tiếng Việt, không chép nguyên văn.

**Nguồn.** Xem [source.md](../source.md).

## Suy luận kỳ thú 01: Bí ẩn hồi sinh (The Resurrection Mystery)

Vụ đầu tiên của mục Curious Deduction (Suy luận kỳ thú) trên SilverPalace.life, mã 3001 trên Kaiden.gg, không thuộc Untold Cases. Nhiệm vụ cần All Becomes Clear Act II, Scene III và Danh tiếng cấp 16; các nhiệm vụ nối tiếp là Out of the Downpour (Kỳ án bên lề 05) và Between Meals (Kỳ án bên lề 06). Vì thế phu nhân Maria, cô hầu Sidney, Nam tước Edgar và trợ lý Madeline ở Kỳ án bên lề 05 là cùng những nhân vật trong vụ này, và chuyện ở Kỳ án bên lề 05 xảy ra sau khi Howard chết. Vụ tiếp theo trong mục là Legend of the Werehound.

**Đã đối chiếu.** Đối chiếu với playthrough riêng của vụ (kênh Mobile Game, trọn vụ tới kết A Daring Ploy) và video hai kết còn lại: Alf làm bánh sô-cô-la có hạnh nhân và dâu ngâm đường; lọ thuốc rơi cạnh bàn ở phòng khám The Corner; bùn nghĩa trang hay công viên; lá thư nhắc người họ Williams ốm nặng; nghĩa trang đầy dấu chân, lần theo dấu chân Firtho; người sói ngay cạnh Nhà thờ Ánh Sáng; sáng hôm sau Thám tử tưởng mình gặp ác mộng, đã nhận lời ủy thác của Firtho; dinh thự ở tây bắc Dayfair Way, biển khắc tên; cô hầu gác cổng chặn đường; gặp Nam tước Edgar và trợ lý Madeline, chiếc vòng hoa diên vĩ tráng men của nhà Flora, dáng ngồi thẳng; Jekyll nói Nam tước đã giải thích; triệu chứng khác bệnh cũ; Grant kể về ảnh phu nhân Maria trong mặt dây chuyền của Jekyll; sợi len và khóa kim loại trong tro; cuộn băng dính xé gọn; vệt dài mảnh trong tủ áo; thử giả thuyết bằng đồ Sidney chuẩn bị; nhờ Firtho hỏi riêng từng người; Boris hỏi sao họ còn ở đây; tập hồ sơ truyền thuyết ma cà rồng; mặt nạ thiếu trên giá; Firtho tự tiêm thuốc và ngã gục; các câu suy luận trên bảng và phần dựng lại diễn biến của kết A Daring Ploy (đốt quần áo trong tủ cùng dao rọc giấy vào lò sưởi). Tên ba kết, chứng cứ của từng kết và tóm tắt sự thật lấy từ SilverPalace.life.

**Xem lại bằng video (22.12.2026).** Bản “Firtho Curious Deduction Story Quest - The Resurrection Mystery (Full Playthrough)” của kênh Streetwise Rhapsody (2:20:43, nhân vật chính nam) có lồng tiếng trọn vụ, đọc qua phụ đề tự động. Truyện sửa theo video: bánh của Alf thơm vani, sô-cô-la, có kẹo cam thảo hình sao (thay cho hạnh nhân và dâu ngâm đường ở bản viết trước, không thấy trong video này); Thám tử đi cùng Alf mang bánh tới xin lỗi Firtho, và thấy lạ vì Firtho không phải người bỏ quên dao mổ (0:01:31–0:03:56). Đoạn ở Sở Cảnh sát (0:27:01–0:33:04): Rex báo mộ Howard bị phá, xác mất hẳn, nhân chứng tả hai kẻ giống Firtho và Thám tử; hai người thành nghi phạm, bị cấm tới Nhà thờ; Madeline gọi Firtho, Nam tước Edgar thấy họ từ xe ngựa và mời đi cùng tới nhà Williams; Edgar gọi Firtho là “Miss Mortis”. Mùi đắng ngọt (1:56:04–1:56:29, 2:08:15–2:08:56): mùi chiếc bánh của Alf; xác vẫn mang giày khi bị khiêng đi, nên có người đã lấy áo khoác và giày da của Williams trong phòng ngủ lúc đám tang rồi tới nghĩa trang đêm ấy.

**Đã chốt từ video (23.12.2026).**

- Đọc trọn lời thoại và xem lại các cảnh phim ở bản Admiralvic (nhân vật chính nữ, 2:54 tới 5:14). Truyện trước đây thiếu hẳn phần sau Bảng bằng chứng, nay thêm ba phần: Lột mặt nạ quản gia (4:55:52), Lửa trong phòng sách (5:02:48), Năm ngày sau (5:12:50).
- Phòng thí nghiệm thuộc Viện Nghiên cứu (Research Academy), chi nhánh High Peers, không phải Học viện Hoàng gia. Edgar là quản sự của Học viện Hoàng gia.
- Nhân chứng ở bản nhân vật chính nữ tả một phụ nữ tóc bạc mặc đồ bạc pha tím, đội mũ chóp.
- Bầy người sói ở nghĩa trang là của Edgar; trợ lý Madeline của ông ta cũng là người sói (5:07:11, 5:09:09). Không có lời nào nối bầy này với bầy ở Chuyện xưa 01.
- Firtho tiêm thuốc lúc nửa đêm, gần ba giờ thì lịm, và hơn bốn tiếng không thể tỉnh (4:33:46). Con số “hơn sáu giờ” trên thẻ manh mối tính từ lúc tiêm.
- Con dao rọc giấy giấu dưới nệm là để đề phòng Boris; Jekyll không tự tiêm thuốc mà trúng thuốc tẩm trên lưỡi dao; vết thương che bằng phấn (4:57:49, 5:00:36).
- Boris không chết: Thám tử tráo cậu ta bằng một cái xác do Firtho chuẩn bị (5:08:11).

**Chưa có nguồn xác nhận.**

- Game gọi thuốc là “nerve agent”, SilverPalace.life gọi là “specialised anaesthetic”. Truyện dùng “thuốc mê đặc chế” cho dễ hiểu.
- Game không cho biết số phận của Edgar sau khi ông ta bước vào biển lửa, và không nói Madeline ra sao.
- Tên cha của Firtho theo phụ đề là Erwing (3:24:22).

**Phần viết thêm.** Vài câu nối đoạn. Lời thoại viết lại bằng tiếng Việt, không chép nguyên văn. Trang đọc giờ hiển thị được nhiều kết khác trong một vụ (vụ này có ba kết).

**Nguồn.** Xem [source.md](../source.md).

## Chuyện xưa 01: Truyền thuyết ma chó săn (Legend of the Werehound)

Vụ đầu tiên của mục Old Tales (Chuyện xưa) trên SilverPalace.life, mã 4001 trên Kaiden.gg. Vụ bắt đầu ngay sau Between Meals (Kỳ án bên lề 06): tờ cáo thị về ma chó săn và câu Thám tử định hỏi viên cảnh sát ở Kỳ án bên lề 06 được trả lời ở đây. Vụ chỉ có một kết luận, không có kết khác; SilverPalace.life không ghi tên kết, nên tên “Thức uống của bầy sói” là do dự án đặt, và ảnh phần kết dùng ảnh manh mối Kho máu người sói.

**Đã đối chiếu.** Đối chiếu với playthrough của kênh Mobile Game (từ cuối Between Meals tới khi xong bảng 8/8) và playthrough của kênh Gachahub: Thám tử định hỏi viên cảnh sát về ma chó săn sau khi điều tra; đụng độ ma chó săn gần Memoir Bar và nhặt được nhật ký (người viết nằm viện, mẹ mang tới thứ đồ uống tanh như cá chết, đuôi và đầu ngứa, vị ngọt lạ trong miệng); túi đồ uống lấy từ tên côn đồ đánh Thám tử gần Quảng trường Đài phun nước; tờ quảng cáo Botilin trên cây cột đá dưới vòm cổng, câu “đuôi với tai” của Thám tử; người đàn ông cạnh hòm thư đỏ bảo mình yếu tim, nói Thám tử khỏe thế thì cần gì thứ đó; được chỉ tới bãi cỏ hình chữ Z; con ma chó săn là gã từng tìm đồ uống gần Văn phòng Thám tử, câu “giá tới sớm hơn”; sổ kê hàng trong nhà kho băng đảng; định gặp Lorin trước khi ra tay, chờ tới chập tối, tới quán cà phê chỉ gặp một viên cảnh sát của Lorin; đánh bại thủ lĩnh “Glutton” (tên trận đánh: The Devourer); túi Botilin rỗng và mùi máu giống Botilin trong hang ổ. Các câu suy luận trên bảng và cảnh kết lấy từ SilverPalace.life.

**Xem lại bằng video (22.12.2026).** Video “Silver Palace - Exploration Part 7 | Legend of the Werehound Quest” của kênh Senifler đọc được phụ đề trên khung hình. Đoạn ở quán cà phê Voicepipe (13:20–14:25): viên cảnh sát của Lorin giải thích ông bị Giám đốc cảnh sát Rex kéo về Sở vì việc gấp; con người sói ở xe diễu hành bị tóm gần Chợ Gourmet; Thám tử đoán Lorin cho rằng đám người mắc chứng hóa thú (Theriomania) liên quan tới nguồn Botilin; cô nhờ nhắn Lorin rằng cô sẽ lo tiếp. Sau hang ổ (19:25–20:10), Rex chờ Thám tử: yêu cầu cô không dính vào các vụ Botilin nữa, nhắc lời đồn về Crag Edgers và việc chúng đe dọa giới High Peers. Truyện thêm hai đoạn này.

**Đã chốt từ video (23.12.2026).**

- Đọc trọn bản Ese_Uri ES (21:28) và đối chiếu bản tiếng Anh của Ren & Ryl (20:58).
- Người thợ điện cạnh hòm thư đỏ (Odd Man) tên Faen. Người vui vẻ (Cheerful Man) là người làm thay khi Faen xin nghỉ, nên đây là hai người. Con ma chó săn ở bãi cỏ chữ Z chính là Faen.
- Lá thư Faen viết cho một người bạn cũ để khoe Botilin, không phải thư giới thiệu cho một nơi nào.
- “Chủ nhân” trong câu thoại khi nhặt nhật ký là chủ của cuốn nhật ký, một cậu bệnh nhân; bốn trang nhật ký đề ngày 9, 12, 18 và 26.
- Thêm cảnh cứu người sói bị thương, người kể rõ về Glutton (bản tiếng Anh, 16:33 tới 17:37), viên cảnh sát bị thương ở gần Felix, và trọn lời Rex sau trận cuối.
- Cảnh ông Eckhart và ông Barnet cãi nhau trong video Gachahub là nhiệm vụ khác, không thuộc vụ này.

**Chưa có nguồn xác nhận.**

- “Crag Edgers” để nguyên tiếng Anh. Rex không trả lời thẳng Glutton có thuộc nhóm này hay không; truyện ghi đúng như vậy.
- Đám người đánh người sói bị thương trông như người thường, lời thoại chỉ gọi là “they”; truyện không gọi tên.

**Phần viết thêm.** Vài câu nối đoạn và tên phần kết. Lời thoại viết lại bằng tiếng Việt, không chép nguyên văn. Thêm bộ sưu tập Chuyện xưa; script ảnh cắt viền mờ của bảng cỡ 1148×608.

**Nguồn.** Xem [source.md](../source.md).

## Chuyện xưa 02: Giai thoại người ngoài hành tinh (Extraterrestrial Tales)

Vụ thứ hai của mục Old Tales (Chuyện xưa) trên SilverPalace.life, mã 4002 trên Kaiden.gg. Trong game, Bảng bằng chứng xếp vụ này vào nhóm “Curiosities”. Vụ chỉ có một kết luận, không có kết khác; SilverPalace.life không ghi tên kết, nên tên “Những vị khách từ đường ống” là do dự án đặt, và ảnh phần kết dùng ảnh manh mối Văn bản của cấp quản lý UMI.

**Đã đối chiếu.** Đối chiếu với video của kênh Dandruff (cách kích hoạt vụ) và playthrough của kênh Khye (từ lúc bảng có 4/8 manh mối tới hết): cảnh mở đầu ở Quảng trường Đài phun nước, người đàn ông can cô bé lẻn tới Central Toroid giữa đêm, cô bé chơi đàn ở quảng trường Toroid và bạn cô ra hát, câu “thực thể biết đáp lại tiếng đàn” của Thám tử; tên trong game của bốn manh mối đầu (Wonder Squad's Magnum Opus, Husband Files Claim, The Creeping Stain, Young Lady's Testimony); quý bà bán ảnh (thuê thợ chụp để bắt quả tang chồng ngoại tình, điện cũng bị cắt hồi đó, chồng bỏ bà một mình để “xem sửa chữa”, bà giữ phim gốc, đuổi Thám tử đi); nội dung Thông báo cắt điện (bảo trì và thử áp suất bảy ngày từ mùng ba, cắt điện 23:00–03:00 ở Toroid Spine); người đàn ông xin chữ ký đòi bồi thường, hàng hóa mất, chủ tiệm cạnh tòa nhà UMI định bỏ đi; người phụ nữ nhặt hàng trong đêm (vụng về, bánh mì, xà lách, sữa sắp hết hạn, nhẫn cưới quen quen), cô đập vỡ thứ gì đó rồi bỏ chạy và “thực thể” hiện ra; vợ chồng Bell, đề nghị chia sáu bốn, ông Bell sợ mất việc; UMI dỡ thiết bị cũ khỏi Toroid Spine đem cất kho; Thám tử bắt hai người ra sở cảnh sát và trả tiền cho các cửa tiệm; khối Silverium hình vũng nước trong kho; nội dung văn bản của UMI; câu “tác động tích cực”. Các câu suy luận trên bảng, thẻ manh mối và cảnh kết lấy từ SilverPalace.life và Kaiden.gg.

**Xem lại bằng video (22.12.2026).** Phát lại trọn video của kênh Khye: thêm mẹo của Thám tử gọi người phụ nữ là nhân tình để vợ chồng Bell tự lộ, lời cô than đã làm việc này nửa tháng, và nhận xét Central Toroid cấp phần lớn điện cho High Peers. Tiêu đề video ghi CBT2, tức là bản thử nghiệm, nên lời thoại ở bản chính thức có thể khác.

**Đã chốt từ video (23.12.2026).**

- Đã tìm lại trên YouTube bằng tiếng Anh và tiếng Tây Ban Nha: chưa có bản chơi trọn vụ. Bản hướng dẫn của Takamine Sho (4:03) chỉ thêm được vị trí kích hoạt vụ.

**Chưa có nguồn xác nhận.**

- Playthrough bắt đầu khi bảng đã có 4/8 manh mối, còn video kích hoạt vụ dừng ở lúc mở bảng. Vì vậy đoạn tìm bốn manh mối đầu (ki-ốt, ngã tư, bãi thí nghiệm Fulmen) và Bài báo cạnh bức tường tương tác chỉ viết theo thẻ manh mối và câu suy luận trên bảng, không có lời thoại.
- Truyện coi cô bé ở cảnh mở đầu là người kể trong thẻ “Lời kể của cô bé”. Cảnh mở đầu diễn ra ở một đài phun nước và Thám tử nhắc lại lời cô, nhưng video không cho thấy cảnh lấy lời khai.
- Bảng trong game ghi Quảng trường Đài phun nước nằm cạnh “Central Toroid số 5”, còn SilverPalace.life ghi là trước Phòng triển lãm Ribot Motors. Truyện không ghi địa điểm cụ thể.
- Thẻ “Người chồng đòi bảo hiểm” ghi gặp ông ở ngã tư, nhưng trong video Thám tử nhắc lại là gặp ông Bell “bên ngoài công ty bảo hiểm”.
- Người chơi bỏ qua hai câu “Strange phenomena” và “Means of escape” khi hỏi vợ chồng Bell. Lời giải thích về Reactor (gặp chuyện thì đập vỡ một cỗ, Silverium chảy ra, mấy cỗ thử nghiệm cũ) lấy từ mục thoại của SilverPalace.life, chưa thấy trên video.
- Trong nhà kho, Thám tử hỏi ai đó “Rốt cuộc anh là ai? Đâu phải ai cũng biết soạn một bản kiến nghị như thế”. Chưa rõ câu này nói với ai (có thể liên quan tới người xin chữ ký và “các tổ chức cơ sở” trong văn bản của UMI), nên truyện không viết.
- Thông báo cắt điện ghi “từ ngày mùng ba tháng này”, còn thẻ manh mối nói nó có từ trước khi “thực thể” xuất hiện. Truyện giữ cả hai chi tiết, không suy ra mốc thời gian.

**Phần viết thêm.** Vài câu nối đoạn và tên phần kết. Lời thoại viết lại bằng tiếng Việt, không chép nguyên văn.

**Nguồn.** Xem [source.md](../source.md).

## Chuyện xưa 03: Bí ẩn móng ngựa (The Horseshoe Enigma)

Vụ thứ ba và cuối cùng của mục Old Tales (Chuyện xưa) trên SilverPalace.life, mã 4003 trên Kaiden.gg, diễn ra ở South Church Quarter, Dayfair Way. Vụ chỉ có một kết luận, không có kết khác; SilverPalace.life không ghi tên kết, nên tên “Móng ngựa úp ngược” là do dự án đặt, và ảnh phần kết dùng ảnh manh mối Lời nguyền móng ngựa.

**Đã đối chiếu.** Chưa tìm được playthrough trọn vụ. Chỉ đối chiếu được cảnh mở đầu với video hướng dẫn kích hoạt vụ của kênh Takamine Sho (giao diện tiếng Nhật, đoạn 4:21): tên côn đồ giật tờ báo của một đứa trẻ, Thám tử hỏi vì sao và hắn bảo kệ hắn, hắn chỉ thích giật thôi; ba tên xông vào đánh (hai tên cầm ống sắt) rồi bị hạ; Thám tử đem trả tờ báo; câu nhận xét quà của Người hùng Móng ngựa không đắt nhưng đúng thứ người ta cần; manh mối đầu tiên (1/8) là Người hùng chu đáo. Phần còn lại lấy từ thẻ manh mối, các câu suy luận trên bảng và cảnh kết trên SilverPalace.life và Kaiden.gg.

**Xem lại bằng video (22.12.2026).** Vẫn chưa tìm được bản chơi trọn vụ, kể cả khi tìm theo tên vụ bằng nhiều thứ tiếng. Truyện giữ nguyên.

**Đã chốt từ video (23.12.2026).**

- Đã tìm lại trên YouTube bằng tiếng Anh và tiếng Tây Ban Nha, và xem lướt bản chơi 15 giờ của Shirrako: chưa có bản chơi vụ này.
- Nơi gặp ông Nelson là Viện Nghiên cứu (Research Academy), cùng cơ quan với phòng thí nghiệm ở Suy luận kỳ thú 01.

**Chưa có nguồn xác nhận.**

- Không có video nào cho thấy cảnh Thám tử gặp bà Mita, ông Nelson, Torin, cậu bán hàng, hay cảnh ở Quảng trường Belfry. Bốn cảnh đầu chỉ kể lại nội dung thẻ manh mối, không thêm lời thoại.
- Đoạn thoại với Alex ở Quảng trường Belfry (đám côn đồ hiểu ngược móng ngựa, và vì sao chúng làm vậy) lấy từ mục thoại của SilverPalace.life (nhiệm vụ Good Deeds Need No Acclaim), chưa thấy trên video.
- Không rõ tên côn đồ giật báo ở cảnh mở đầu có thuộc đám ở Quảng trường Belfry hay không, và Thám tử xử lý hắn thế nào.
- Bảng trong game chỉ nói có “mối liên hệ lạ lùng” giữa thứ được và thứ mất, rồi hỏi vì sao côn đồ lại giúp người ta “đổi quà”; không câu nào nói thẳng món nào là của ai. Vòng đổi đồ trong truyện (bàn của Torin sang bà Mita, lọ muối của bà Mita sang ông Nelson, mũ của ông Nelson sang Torin) theo bài hướng dẫn của ShowGamer (20.12.2026) và khớp với ba cặp được, mất trên thẻ manh mối, nên truyện viết thành suy luận của Thám tử.

**Phần viết thêm.** Vài câu nối đoạn và tên phần kết. Lời thoại và nội dung thẻ viết lại bằng tiếng Việt, không chép nguyên văn.

**Nguồn.** Xem [source.md](../source.md).

## Thuật ngữ

| Tiếng Việt | English |
|---|---|
| Bảng bằng chứng | Evidence Board |
| Kết thật | True Ending |
| Kỳ án bên lề | Untold Cases |
| Vụ án chính | Main Cases |
| Vụ tro tàn vô danh | The Nameless Ashes Case |
| Cái chết của phóng viên | Case of the Journalist's Death |
| Vụ trộm Ngân hàng Hoàng gia | Theft at the Royal Bank |
| Siêu trộm | Rogue |
| Thư báo trước | Calling Card |
| MISS (giữ nguyên) | Maid Institute, Society, and Services |
| Bệnh viện tư Skea | Skea Private Hospital |
| Chất chống cháy | Fireproofing Agent |
| Cảnh sát trưởng (Rex) | Superintendent |
| Cung điện ký ức | Mind Palace |
| Hồ sơ vụ án | Case File |
| Dấu vết trong tro | Traces in the Ashes |
| Ngoại ô High Peers | High Peers suburbs |
| Khinh khí cầu Evermore | the Evermore (airship) |
| Cộng sự (Hugin, trong bản nhân vật nữ) | Partner |
| Suy luận kỳ thú | Curious Deduction |
| Chuyện xưa | Old Tales |
| Thám tử | the Detective |
| Nữ bá tước | Countess |
| Phu nhân | Madam |
| Học viện Hoàng gia | Royal Academy |
| Toroid Spine | Toroid Spine |
| Lời chào hạ màn | The Macabre's Final Bow |
| Nốt lặng hạnh phúc | A Caesura in Bliss |
| Thử thách của hội Red Herring | The Red Herring Society |
| Sổ tay vụ án | Case Handbook |
| Đôi giày giữ bí mật | Death Shod in Secrets |
| Ác ý của kẻ thân cận | A Kin's Malice |
| Sáng và tối | Chiaroscuro |
| Bộ trang sức mới của hoàng đế | The Emperor's New Jewellery |
| Giày độn đế | elevator boots |
| Vụ lẻ | Standalone Cases |
| Chánh thanh tra | Chief Inspector |
| Trường Luyện kim | School of Metallurgy |
| Tình yêu không lối thoát | Inescapable Love |
| Tình yêu tìm đường thoát | Love Seeking Flight |
| Máy Glacies Reactor | Glacies Reactor |
| Cuốn kinh của gia tộc | (family) scripture |
| Chứng hóa thú | Theriomania |
| Tận tụy chết người | Lethal Devotion |
| Sức mạnh của tin dữ | The Power of Bad News |
| Miếng ăn nhiễm độc | The Tainted Morsel |
| Khúc ai ca cho con chó dại | Dirge for a Mad Hound |
| Thủy Thần | Waterway God |
| Mánh khóe của kẻ bịp | A Charlatan's Trick |
| Phép màu thần thánh | A Divine Miracle |
| Sở Cảnh sát | Constabulary |
| Thuận tay trái | Southpaw |
| Bóng ma dưới cống | Gutter Wraith |
| Kẻ đội lốt quái vật | Man Posing As Monster |
| Sắc màu hoàn hảo | A Perfect Hue |
| Khẩu vị khắt khe | A Precise Palate |
| Cái ôm của bọ cạp | A Scorpion's Embrace |
| Trái đắng của cơn giận | The Fruits of Wrath |
| Ký hiệu nước cờ | Descriptive Notation |
| Một trò hề chóng quên | A Wholly Forgettable Farce |
| Bóng tối trên bàn cờ | Shadows Over the Chessboard |
| Có chí thì nên | Where There's a Will |
| Từ hư không mà thành | Conjured from Nothing |
| Nhặt nhạnh tài tình | Ingenious Scavenging |
| Hoa hồng trà (không gọi tắt là “hồng trà”) | tea rose |
| Tàu treo | rail bus |
| Một nắm cát | A Handful of Sand |
| Tai họa từ chậu hoa | Flowerpot Misfortune |
| Bóng người biến mất | The Vanishing Silhouette |
| Kẻ trộm trong nhà | A Thief in the Family |
| Trò đùa độc ác | A Malicious Prank |
| Bí ẩn hồi sinh | The Resurrection Mystery |
| Kẻ giật dây sau tấm màn | The Shadow Lurking Behind the Scenes |
| Nước cờ liều lĩnh | A Daring Ploy |
| Tâm địa đa nghi | The Paranoid Heart of Evil |
| Nhà thờ Ánh Sáng | Cathedral of Illumination |
| Phòng khám The Corner | The Corner Clinic |
| Quản sự | Steward |
| Quản gia | Butler |
| Mặt nạ bạc | Silver Mask |
| Thuốc mê đặc chế | Specialised Anaesthetic |
| Huyết thanh ma cà rồng | Vampiric Serum |
| Nghi thức hóa thân ma cà rồng | Rite of Vampiric Metamorphosis |
| Truyền thuyết ma chó săn | Legend of the Werehound |
| Ma chó săn | Werehound |
| Người sói | Werewolf |
| Quảng trường Đài phun nước | Fountain Square |
| Sổ kê hàng | Manifest |
| Giai thoại người ngoài hành tinh | Extraterrestrial Tales |
| Thực thể | Entity |
| Thông báo cắt điện theo kế hoạch | Planned Outage Notice |
| Văn bản của cấp quản lý UMI | Statement From Middle Management |
| Bãi thí nghiệm Fulmen | Fulmen experimentation site |
| Bí ẩn móng ngựa | The Horseshoe Enigma |
| Người hùng Móng ngựa | Horseshoe Hero |
| Lời nguyền móng ngựa | The Horseshoe Curse |
| Quảng trường Belfry | Belfry Square |
| Thám tử đang lên | Rising Detective |
| Vụ án những Cinderella (lời kể gọi tắt “vụ Cinderella”) | Cinderellas Case |
| Kẻ Thuần khiết | Purist |
| Paraffin | Paraffin |
| Đoàn tàu | Train |
| Cổng an ninh | Security Gate |
| Vũ hội đêm hạ chí | Midsummer Night's Ballroom |
| Nhà Flora | House Flora |
| Văn phòng bí mật | Secret Office |
| Vết máu trên sàn | Bloodstained Floor |
| Tấm ảnh cháy | Burned Photo |

## Nhật ký

- 21.12.2026: đối chiếu Vụ I và II với playthrough, bỏ các tình tiết tự thêm; đổi tên gọi (Cùng bình, khác phận; Chất độc màu son; Cái bẫy tay trái; Độc dược hai đầu; Dạ tiệc rùng rợn; Học viện Hoàng gia; Eleanor là nữ bá tước). Người chơi xác nhận vị khách hôm sau trong kết Vụ II là Eleanor.
- 21.12.2026: chuyển từ artifact sang web Vite; trang chủ đổi thành carousel tem thư; chuyển trang bằng View Transitions; mục nguồn và ghi chú chuyển từ trang đọc sang file này.
- 21.12.2026: viết Vụ III theo playthrough (15:25–24:55) và SilverPalace.life.
- 21.12.2026: thêm chuỗi “Thử thách của hội Red Herring” (Vụ IV, V) theo playthrough và SilverPalace.life.
- 21.12.2026: bắt đầu các vụ lẻ theo thứ tự trên Bảng bằng chứng: Vụ VI–VIII. Trang đọc hỗ trợ vụ chỉ có một kết; script ảnh xử lý được khung bảng 1204×676.
- 21.12.2026: Vụ IX–XI (Between Meals, Between Breaths, Miracle of the Waterways). Danh sách nguồn chuyển sang source.md; footer trang chỉ còn một link tới file đó trên GitHub.
- 21.12.2026: Vụ XII–XIV (The Gutter Wraith, The Perfect Blend, Kith, Kin, and Craftsmanship).
- 21.12.2026: Vụ XV–XVII (Descriptive Notation, Where There's a Will, The Potted Rose).
- 21.12.2026: Vụ XVIII (The Vanishing Silhouette). Xong toàn bộ vụ lẻ trong Untold Cases.
- 21.12.2026: Vụ XIX (The Resurrection Mystery), vụ đầu tiên của mục Curious Deduction. Thêm bộ sưu tập mới; trang đọc hỗ trợ nhiều kết khác; script ảnh xử lý bảng không khung (1008×540).
- 21.12.2026: Vụ XX (Legend of the Werehound), vụ đầu tiên của mục Old Tales. Thêm bộ sưu tập Chuyện xưa.
- 21.12.2026: Vụ XXI (Extraterrestrial Tales), vụ thứ hai của mục Old Tales.
- 21.12.2026: Vụ XXII (The Horseshoe Enigma). Xong mục Old Tales.
- 21.12.2026: đánh số lại toàn bộ theo thứ tự đọc chung (xem mục Thứ tự đọc); bỏ cách gom chuỗi trong Mục lục.
- 21.12.2026: carousel kéo ổn định hơn (không bị Ctrl+A làm kẹt, vuốt nhanh đi xa hơn, bấm ←/→ liên tục không bị dồn); nút Mục lục ở trang chủ cuộn tới danh mục, lớp Mục lục chỉ còn trong trang đọc và đánh dấu vụ đang đọc; thêm icon trang (tem có kính lúp).
- 21.12.2026: icon trang dùng kính lúp `magnifying-glass` (bold) của Phosphor Icons 2.1.1 (MIT) thay cho hình tự vẽ; màu lấy từ bảng màu của trang: giấy tem #efe7d8, nền #120d0a, mặt kính màu nhấn #a8687c.
- 21.12.2026: bỏ thứ tự đọc chung; mỗi mục lớn đánh số riêng từ 01 (xem "Thứ tự đọc"). Đường dẫn đổi sang tên tiếng Anh (`#lorins-troubles`), ảnh đổi tên theo mã Kaiden.gg (`board-2001.webp`); link `#vu-N` cũ tự chuyển. Danh mục giãn cách giữa các mục lớn theo cùng thang với các phần trong trang đọc; đầu mục dùng lại component .mark (số mục, đường kẻ, tổng số mục), số vụ ghi cạnh tên tiếng Anh. Carousel: bỏ transition trên tem, tính vị trí từ offsetLeft thay cho getBoundingClientRect, đặt transform trực tiếp thay cho biến CSS, để lướt không giật.
- 21.12.2026: thêm mục Vụ án chính; viết Vụ án chính 01 (The Nameless Ashes Case) theo playthrough Act I của mạch truyện chính. Vụ không có thẻ manh mối chính thức: manh mối do dự án đặt theo các câu suy luận trong game, ảnh cắt từ video, ảnh bảng dựng từ ảnh vụ trên SilverPalace.life.
- 21.12.2026: mục Vụ án chính xếp theo Hồi/Cảnh như trong game (số lớn là số Hồi, dòng nhỏ ghi Hồi và Cảnh, mỗi Cảnh có dòng đánh dấu trong truyện); ảnh có nhân vật chính của Vụ án chính 01 đổi sang bản nhân vật chính nữ.
- 21.12.2026: viết Vụ án chính 02 (Case of the Journalist's Death, Hồi II) theo bản nhân vật chính nữ. Sửa Hồi I theo nhân vật chính: Thám tử là Munin (chị), cộng sự đã mất là Hugin (em trai). Ảnh vụ Main Cases trên SilverPalace.life (1280×720) được cắt giữa khi chuẩn bị ảnh.
- 21.12.2026: viết Vụ án chính 03 (Theft at the Royal Bank, Hồi III). Trang đọc thêm trường `after`: các phần truyện diễn ra sau khi vụ đã khép nhưng vẫn thuộc Hồi, hiển thị sau phần kết, có dòng Cảnh như phần truyện chính.
- 21.12.2026: carousel tem mượt hơn, theo cách của dự án ayame: tem co, nghiêng, mờ dần bằng CSS scroll-driven animation (`animation-timeline: view(inline)`), chạy trên compositor; JS chỉ còn tính tem gần giữa (trình duyệt chưa hỗ trợ thì vẫn đặt transform bằng JS). Chữ bên trái chỉ đổi khi carousel dừng, chấm chỉ vị trí vẫn đổi ngay. Cú vuốt ngang bằng touchpad không còn bị Lenis chặn. Hiệu ứng đổi chữ bỏ clip-path, chỉ còn opacity và transform.
- 21.12.2026: sửa carousel nảy ngược khi thả chuột sau lượt kéo: scroll-snap bật lại ngay lúc thả làm khung nhảy tức thì tới điểm snap gần nhất (có khi lùi) trước khi trượt tới tem đích. Giờ snap chỉ bật lại khi tem đã trượt tới nơi.
- 21.12.2026: viết Vụ án chính 04 (Case of the Rising Detective's Death, Hồi IV, bốn Cảnh). Hồi III: lời Romme “chỗ trú ẩn ở đầu cầu” đổi thành “ở Bridgehead”, tên khu phố mà Hồi IV xác nhận.
- 21.12.2026: thêm đoạn mở đầu (khoảng 11 giây, bỏ qua được bằng nút, Esc hoặc Enter; tự chạy một lần mỗi phiên khi vào trang chủ, không tự chạy khi người dùng chọn giảm chuyển động; xem lại ở chân trang). Phong cách tham khảo title sequence của các phim truyền hình về hồ sơ, văn khố: màn hình tra cứu số LED, cảnh cận cắt nhanh, vạch bôi đen, chỉ đỏ, con dấu, tiêu đề nhấp nháy đổi kiểu chữ. Dựng bằng GSAP 3 (timeline, SplitText, ScrambleText, DrawSVG, CustomEase; miễn phí cả cho dự án thương mại theo GSAP Standard License từ 30.4.2025), module tải riêng khi chạy. Hình ảnh chỉ dùng tranh của game đã có trong dự án (ảnh bảng vụ án, tranh kết vụ); tranh kết vụ chỉ rộng 416–640px nên được trình bày như ảnh in trên bàn, giữ gần kích thước gốc, không phóng kín màn hình. Con dấu tái dùng từ trang đọc. Hạt phim tạo bằng bộ lọc SVG thay vì tệp video stock, để không phát tán lại tệp có giấy phép trong repo công khai.
- 22.12.2026: rút gọn đoạn mở đầu theo yêu cầu: chỉ còn tiêu đề “Hồ sơ Silvernia” nhấp nháy đổi kiểu chữ rồi khóa lại (khoảng 2,4 giây), nền đen phẳng không quầng sáng; thêm kiểu chữ cắt từ báo, tạp chí (mẩu giấy màu, mép cắt răng cưa, nghiêng ngẫu nhiên). Bỏ màn hình tra cứu, các cảnh cận, dòng chữ nhỏ dưới tiêu đề, nút bỏ qua và nút xem lại ở chân trang. Chỉ chạy một lần mỗi phiên khi vào trang chủ.
- 22.12.2026: đoạn mở đầu chậm lại (đổi kiểu chữ mỗi 0,12 giây, giữ tiêu đề lâu hơn, tổng khoảng 5 giây), bỏ quầng sáng quanh chữ, thêm viền tối (vignette) trên nền xám đen, hạt phim đậm hơn một chút.
- 22.12.2026: bỏ viền tối (vignette) ở đoạn mở đầu, nền trở lại đen phẳng #0b0a08; giữ hạt phim.
- 22.12.2026: viết Vụ án chính 05 (Cinderellas Case, Hồi V, hai Cảnh Off the Rails và Her Heart).
- 22.12.2026: tối ưu cho điện thoại: dãy vạch chỉ vị trí carousel co giãn theo bề ngang (27 vạch cố định trước đây tràn khỏi màn hình); nhảy tới một phần từ dải Mục lục ngang chừa đủ chỗ cho dải ấy, và mục đang đọc tự cuộn vào tầm nhìn; thẻ manh mối xếp ảnh nhỏ bên trái, chữ bên phải; dấu Case Closed nhỏ lại; hàng trong danh mục gọn hơn; hiệu ứng hover chỉ bật trên thiết bị có chuột để không bị dính sau khi chạm.
- 22.12.2026: đổi danh xưng của Grimm từ “gã” sang “cậu” trong Vụ án chính 01, 02, 03 và 05 theo yêu cầu.
- 22.12.2026: viết Vụ án chính 06 (The Stolen Silver Mystery, Hồi VI, Cảnh Farewell), khép lại chương I.
- 22.12.2026: rà xong các vụ bằng cách phát lại video (trừ Chuyện xưa 03 chưa có bản chơi trọn vụ). Viết lại hoặc bổ sung Kỳ án bên lề 04, 05, 10, 12–17 theo bản chơi trọn vụ của kênh Ese_Uri ES; thêm vài câu cho 08, 09, 11, 18 và Chuyện xưa 02; 02, 03, 07 giữ nguyên.
- 22.12.2026: đọc lại toàn bộ 28 vụ để biên tập lời văn. Sửa các câu dịch gượng hoặc thiếu chủ ngữ; thống nhất tên gọi (Giám sát Rex, phòng khám The Corner, cuốn kinh gia truyền, tên người sói, bọn Thuần khiết), xưng hô của phu nhân Catherine (bà), cách gọi tầng (tầng trệt, lầu một, lầu hai; “first floor” là lầu một) và dấu ba chấm. Sửa chỗ truyện lệch với thẻ manh mối hoặc lệch giữa các vụ: số La Mã trên thư giả của Siêu trộm (Vụ án chính 03), nhà kho nơi Ashley thoát chết (Vụ án chính 05, 06), người quản lý ở tiệm Solferino (Kỳ án bên lề 11). Câu mở suy luận của Kỳ án bên lề 16 trên SilverPalace.life ghi người khách và cô hầu gái phát hiện xác, trái với lời thoại trong game (hai viên cảnh sát tìm thấy); truyện theo lời thoại. Lời Red Rose ở xưởng UVW (Vụ án chính 04) bản gốc nói hai người mới gặp “chưa tới một ngày”; truyện giữ “chưa đầy một ngày” (đính chính 25.12.2026: người nói là Bentham, không phải Red Rose).
- 22.12.2026: đổi cách gọi Werehound từ “chó sói người” thành “ma chó săn” theo lựa chọn của người dùng (Kỳ án bên lề 06, Chuyện xưa 01).
- 23.12.2026: rà các chỗ bỏ sót. Vụ án chính 06: đánh dấu bảy manh mối trong truyện và thêm đoạn Munin ôn lại câu đố. Chuyện xưa 03: viết rõ vòng đổi đồ giữa Torin, bà Mita và ông Nelson.
- 23.12.2026: Vụ án chính chia theo Chương, Chương đứng trước Hồi và Cảnh (trường `chapters` trong `collections`). Bỏ số vụ ở tiêu đề các mục và ở nút Mục lục. Trên điện thoại, dải mục của trang đọc dính suốt trang thay vì mất đi từ Bảng bằng chứng trở xuống.
- 23.12.2026: xem lại video để chốt các mục còn ngờ (mỗi vụ có thêm mục “Đã chốt từ video”). Bí ẩn hồi sinh thêm ba phần cuối, Truyền thuyết ma chó săn thêm cảnh người sói bị thương và viên cảnh sát ở Felix. Viết lại lời kể của cả 28 vụ cho liền mạch: nối các câu cụt, thêm quan hệ nhân quả và thời gian, không thêm tình tiết.
- 23.12.2026: viết lại lời văn của cả 28 vụ theo lối truyện ngắn trinh thám: lời thoại tách dòng bằng gạch ngang ở những chỗ nguồn có lời thoại, lời kể bám theo mắt nhìn của Thám tử, manh mối nằm trong câu văn, các bước trên bảng viết gọn và không kể lại truyện. Không thêm tình tiết; vài câu nghĩ và câu dí dỏm của người kể là phần viết thêm. Thẻ manh mối trên trang đọc mở ở cuối đoạn thay vì chen giữa câu.
- 23.12.2026: đối chiếu mọi câu sau gạch ngang của 28 vụ với phụ đề và bản chép lời. Sửa ý hoặc giọng ở Vụ án chính 04, 05, 06, Kỳ án bên lề 12, Suy luận kỳ thú 01 và Chuyện xưa 01. Sửa người nói: ở Kỳ án bên lề 05, câu hỏi có ai trốn sẵn trong nhà là của Sidney; ở kết khác “Tâm địa đa nghi” của Suy luận kỳ thú 01, cả hai câu về ma cà rồng đều là của Thám tử (bản Admiralvic, 4:41:31–4:41:36); ở Kỳ án bên lề 04, tách câu Marsha nói với Henry và câu nói với Thám tử. Ở kết khác của Kỳ án bên lề 10, câu về “thế lực vô hình” không có trong nguồn nên đã bỏ, thay bằng lời kể theo câu hỏi của Dorian. Xác nhận câu Rex khen Radar và Chalky (bản Admiralvic, 5:55:15) và câu gọi Ashley bỏ dở ở nhà ga (bản Arie, 47:18). Các câu này vẫn là lời viết lại.
- 23.12.2026: đoạn mở đầu phủ sẵn từ khung hình đầu tiên, mỗi phiên một lần, kể cả khi mở thẳng một hồ sơ. Thêm khung chờ cho trang và cho từng ảnh. Ảnh dùng nguyên file gốc và cắt khung bằng CSS thay vì nén lại (9,6 MB còn 5,9 MB); trang chủ chỉ tải ảnh của tem đang xem và vài tem kế bên. Đã thử AVIF: ở cùng chất lượng thì không nhẹ hơn WebP.
- 23.12.2026: rà cả 28 vụ để tìm các chỗ dịch sát từng chữ, sửa hơn 50 chỗ. Có ba câu trước đây dịch sai ý: lời Red Rose cảnh báo (Vụ án chính 04, “It's not just anyone who's after your head”: kẻ nhắm vào Thám tử không phải hạng tầm thường), lời Ashley lúc rời đi (Vụ án chính 03, “I should walk my own path”: chỉ nói về mình) và câu tóm tắt Kỳ án bên lề 16 (“options” là đường xoay xở, không phải lối thoát). “Hồng trà” đổi thành “hoa hồng trà” vì dễ hiểu nhầm thành trà đen; “xe ray” đổi thành “tàu treo”; “airship jinx” là “sao chổi khinh khí cầu”.
- 23.12.2026: ảnh động cho sáu Vụ án chính, lấy từ các clip gốc 2560×1440 của game đăng trên SilverPalace.life (mục “Case scenes” của từng vụ, có cả vụ 1001), thay cho bản quay màn hình thử lúc đầu vì bản đó mờ và có bóng ở điểm nối. Cắt bỏ khung tranh, thu về 1280×686, giữ 30 khung/giây. Vụ 1001 và 1004 có đoạn lặp khớp sẵn trong clip (6 giây và 2 giây); bốn vụ còn lại chạy trọn đoạn phim, tối dần ở cuối rồi lặp lại. Vụ 1003 dùng đoạn lời nhân chứng, vụ 1006 dùng đoạn phim thứ hai. Phim bắt đầu đúng ở khung làm ảnh tĩnh nên không bị nhảy hình. Mỗi vụ có hai bản, AV1 và H.264. Cloudflare Pages không trả video theo từng đoạn (Range) như Safari cần, nên trang tải trọn đoạn phim rồi phát từ bộ nhớ (`src/motion.js`). Bảng bằng chứng trên trang giữ cách trình bày của trang, không dựng theo sơ đồ trong game.
- 23.12.2026: thay tám ảnh manh mối của Vụ án chính 01. Bộ tranh manh mối của mục này trên SilverPalace.life (Main_000–039) đều thuộc các vụ 02–06, vụ 01 không có tranh riêng, nên ảnh vẫn là cảnh trong game: lấy lại từ bản Segiri ở cỡ 3440×1440 (38:45–42:14 và 59:37), tránh phụ đề và nút bấm, đặt trong viền giấy ghim, cỡ 748×422.
- 25.12.2026: đối chiếu nguyên văn tiếng Anh toàn bộ 106 dòng thoại trực tiếp của 8 vụ có lồng tiếng (6 Vụ án chính, Kỳ án bên lề 01, Suy luận kỳ thú 01) với phụ đề `en-orig` trên YouTube. Chuẩn hóa canon `Vorsch`, `United Vormentum Works (UVW)` và đính chính nhân thân Bentham ở xưởng UVW (lời gốc `We met less than a day ago`). Sửa câu dịch lệch nghĩa ở `1002` L779, `2001` L982, `3001` L1374 và sửa người nói ở `3001` L1446 (Nam tước Edgar, không phải Jekyll). 20 vụ còn lại không lồng tiếng nên chưa có phụ đề giọng nói YouTube, cần đọc trực tiếp khung hình video.
- 25.12.2026: sửa văn phong theo bản đánh giá biên tập: bỏ lối “, là…”, tách câu dài, gỡ các chỗ đại từ dễ nhầm người, thống nhất vài cặp từ (lúc ấy, thật ra, tới mức). Không theo bản đánh giá ở ba chỗ: câu “chưa đầy một ngày” ở xưởng UVW (đúng lời gốc), “thưa ngài” của quản gia Dorian (nói với chủ, không phải với Thám tử), và hai thẻ manh mối “người giàu có” (đúng chữ trên thẻ trong game).
- 25.12.2026: đọc lại 106 dòng thoại ở trên bằng phụ đề hiện trên khung hình (Antigravity chép, soi lại các câu lệch), vì phụ đề tự động nghe sai vài chỗ. Sửa người nói ở ba câu: Munin là người ở lại chặn đám tay sai trên tàu (không phải Grimm), Hugin nói câu “Giá nào cũng được” ở phòng khám, Munin nói câu “Chúng ta biết bọn chúng đã làm gì” ở Sở Cảnh sát. Sửa nghĩa: ba tên côn đồ khác màu tóc (“barnet”), không phải màu áo hay màu khăn; Ashley mới là người viết lại câu đố (“You rewrote it”). Câu của Hugin ở vụ 06 có hai nhánh theo lựa chọn của người chơi, truyện theo nhánh của Segiri (“I will follow the clues beside you”). Còn bốn dòng chưa đọc được phụ đề trên khung hình.
- 25.12.2026: đối chiếu 158 dòng thoại của 20 vụ không lồng tiếng với phụ đề trên khung hình (Antigravity chép nguyên văn, so lại từng dòng), sửa khoảng 120 chỗ cho sát lời gốc. 51 dòng có bản tiếng Anh (6 dòng bị cắt giữa câu), 101 dòng chỉ thấy bản tiếng Tây Ban Nha chính thức (4 dòng bị cắt), năm dòng chưa thấy khung hình, một dòng (Chuyện xưa 03) chỉ có bản giao diện tiếng Nhật. Sửa ý ở vài chỗ: vị khách đêm mưa tự xưng là tổ tiên nhà Williams (Kỳ án bên lề 05); lệnh “dẫn mấy đứa còn lại đi” là tay trùm nói với đàn em, không phải với Thám tử (12); Rex nói “fairness”, tức công bằng, không phải công lý (Chuyện xưa 01).
- 26.12.2026: tìm được sáu dòng thoại còn thiếu bằng cách lấy khung hình dày hơn ở đúng đoạn. Năm dòng (Kỳ án bên lề 15, 16, 17) có bản tiếng Tây Ban Nha, một dòng (Chuyện xưa 03) có bản giao diện tiếng Nhật. Các bản chơi tiếng Anh đã xem đều bấm lướt qua mấy câu này, và chưa có bản tiếng Anh nào quay vụ móng ngựa. Sửa lời theo khung hình ở Kỳ án bên lề 16, 17 và Chuyện xưa 03; vụ móng ngựa thêm trận đánh ngắn với ba tên côn đồ trước khi lấy lại tờ báo.
- 26.12.2026: rà dịch thuật và bản địa hóa cả 28 vụ, sửa khoảng 170 chỗ: câu lệch nghĩa, chỗ dễ đọc nhầm người, từ lạc thời, thoại còn mùi dịch, thuật ngữ (Thủy Thần, Cảnh sát trưởng Rex, vụ “Hai số phận”). MISS, Belfry, Reactor, Silverium là tên riêng nên giữ nguyên, có chú giải ngắn ở lần đầu.
- 26.12.2026: xem lại video ở các chỗ truyện tự vênh. Sửa nghĩa ở Vụ án chính 03 (306 là số kỳ sát hạch của MISS, và Ashley là người so với Alf), 05 (ảo ảnh ở phòng y tế gồm bàn mổ rồi mới tới bến cảng), 06 (câu “thân thể cần thời gian để hồi phục” là Hugin nói với Paraffin, người nói suy ra từ hình và giọng vì phụ đề không ghi tên). Thống nhất con dao dài hai mươi phân ở Kỳ án bên lề 14 (câu suy luận trong game ghi 21, lúc khám ghi 8 inch) và mực nước ở 12.
- 26.12.2026: viết lại lời kể theo bản góp ý văn phong. Vụ án chính 03, 05, 06 và Kỳ án bên lề 12, 15: trả các câu then chốt đang lẫn trong lời kể về lời thoại, dịch sát lời gốc (Antigravity chép từ bản chép lời và phụ đề trên khung hình). Bớt chỗ kể lại lời giải nhiều lần, đổi khuôn câu mở và câu kết lặp ở nhiều vụ, viết gọn Kỳ án bên lề 18 và Chuyện xưa 03. Sửa chỗ kể sai so với phụ đề: ở Vụ án chính 05, người hứa che cho cả bọn là Rachel, và câu Ashley nói giữa trận là “kẻ lừa đảo phải chịu lửa thiêu”; ở Vụ án chính 06, cuốn sổ, cung điện ký ức và ngôi mộ (xem mục của vụ).
- 26.12.2026: Kỳ án bên lề 09 thêm phần “Lời thú nhận của Celine”.
- 26.12.2026: giảm giật và tải ảnh sớm hơn, giữ nguyên hình ảnh. Trước đây trang chủ đứng yên vẫn bận gần hết luồng chính, vì vệt sáng chờ của ảnh chưa tải chạy mãi, vòng lặp cuộn mượt không nghỉ và lớp hạt phim phủ cả trang phải hòa màu liên tục (lớp này chỉ làm lệch chưa tới 1/255 nên bỏ, đoạn mở đầu vẫn có hạt phim). Bóng của tem đổi từ `filter: drop-shadow` sang `box-shadow`, thanh tiến độ Mục lục đo vị trí sẵn thay vì đo lúc cuộn, trang đọc dàn chữ phần đang thấy trước. Ảnh của cả kệ, ảnh manh mối và ảnh của vụ kế tiếp tải dần lúc rảnh; ảnh lớn đầu tiên tải cùng lúc với script. Phim lặp chỉ tải từng đoạn một, và máy không có phần cứng giải mã AV1 thì dùng bản H.264. Đo trên Chrome ở màn 165 Hz: khung hình chậm nhất khi lướt carousel từ 291 xuống 6 mili giây, khi mở hồ sơ từ 164 xuống 49.
- 26.12.2026: tách `cases.js` thành mỗi vụ một file trong `src/data/cases/`, chia thư mục theo mục; thứ tự các mục nằm ở `collections.js`. Nội dung không đổi. Tên trang trên điện thoại hiện đủ “Hồ sơ Silvernia”. Đoạn truyện dài hiện ngay khi cuộn tới, không để khoảng trống dưới tiêu đề. Rút gọn chú thích trong mã, bỏ trạng thái “Đang viết” không vụ nào còn dùng. Dấu gạch của lời thoại đổi sang “-”. Vụ án chính 06: viết rõ nụ hôn của Ashley ở trạm tàu treo.
