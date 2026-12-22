// Nội dung các vụ án. Lời dẫn và lời thoại do dự án viết lại bằng tiếng Việt, bám theo diễn biến trong game,
// không chép nguyên văn kịch bản. Tên gọi dịch từ bản tiếng Anh, có đối chiếu bản tiếng Trung để chọn nghĩa.
// Nguồn, ghi chú biên soạn và thuật ngữ nằm ở docs/devlog.md.
// Đoạn văn có thể chứa <span class="clue"> và <em>: nội dung tĩnh của dự án, không phải dữ liệu từ ngoài.

const A = './assets/';

// chapters: mục chia theo Chương (Vụ án chính). Thứ bậc: Chương, rồi Hồi (Act), rồi Cảnh (Scene).
// Danh sách cases của mục đó được suy ra từ các chương ở cuối file.
export const collections = [
  { id: 'vu-an-chinh', vn: 'Vụ án chính', en: 'Main Cases', chapters: [
    { no: 1, en: 'Burned to Cinders', cases: ['the-nameless-ashes-case', 'case-of-the-journalists-death', 'theft-at-the-royal-bank', 'case-of-the-rising-detectives-death', 'cinderellas-case', 'the-stolen-silver-mystery'] }
  ] },
  { id: 'ky-an-ben-le', vn: 'Kỳ án bên lề', en: 'Untold Cases', cases: ['lorins-troubles', 'death-of-a-writer', 'one-pot-parted-fates', 'in-the-name-of-love', 'out-of-the-downpour', 'between-meals', 'the-scarlet-poison', 'the-macabre-soiree', 'between-breaths', 'miracle-of-the-waterways', 'death-of-an-artist', 'the-gutter-wraith', 'the-perfect-blend', 'kith-kin-and-craftsmanship', 'descriptive-notation', 'where-theres-a-will', 'the-potted-rose', 'the-vanishing-silhouette'] },
  { id: 'suy-luan-ky-thu', vn: 'Suy luận kỳ thú', en: 'Curious Deduction', cases: ['the-resurrection-mystery'] },
  { id: 'chuyen-xua', vn: 'Chuyện xưa', en: 'Old Tales', cases: ['legend-of-the-werehound', 'extraterrestrial-tales', 'the-horseshoe-enigma'] }
];

export const cases = [
  {
    id: 'the-nameless-ashes-case',
    code: 1001,
    // Mục Vụ án chính theo cấu trúc trong game: mỗi Chương gồm nhiều Hồi (Act), mỗi hồ sơ là một Hồi, các phần truyện ghi Cảnh (Scene) tương ứng.
    act: 1, scenes: 'Cảnh I–III',
    title: 'Vụ tro tàn vô danh',
    orig: 'The Nameless Ashes Case',
    place: 'Ngoại ô High Peers · Silvernia',
    board: A + 'boards/board-1001.webp',
    lqip: A + 'boards/board-1001-lqip.webp',
    cloth: '#221915', foil: '#ecd8bd', accent: '#c8642f',
    deck: 'Một nhà kho cháy rụi ở ngoại ô, mấy cái xác không ai nhận. Trên xác có một dấu hiệu Thám tử đã tìm suốt ba năm.',
    brief: 'Chánh thanh tra Lorin trao cho Thám tử một vụ án khó hiểu, tạm gọi là “Vụ tro tàn vô danh”. Trong một tòa nhà bỏ hoang ở ngoại ô, nhiều nạn nhân bị thiêu thành than. Chưa ai biết họ là ai, và hầu như không còn manh mối nào.',
    story: [
      { scene: 'Cảnh I · The Return', h: 'Trở về Silvernia', p: [
        'Ba năm trước, khinh khí cầu Evermore gặp nạn, và Hugin, em trai cũng là cộng sự của nữ Thám tử Munin, đã chết trong vụ ấy. Khí cầu rơi, chứng cứ mất sạch, nên đến Hoàng gia cũng đành thôi điều tra. Thứ duy nhất còn lại là viên đạn đã giết Hugin, trên đó khắc một dấu hiệu lạ mà suốt ba năm qua Munin vẫn chưa tìm ra ý nghĩa.',
        'Thám tử trở về Silvernia đúng lúc thành phố mở hội mừng nữ hoàng mới, Feliana, chính thức nắm quyền. Cờ hoa giăng khắp quảng trường, vậy mà đi giữa đám đông, Munin chỉ nghe toàn tiếng than thở: Sở Cảnh sát lập ra theo đạo luật an ninh của nữ hoàng quá cố chẳng ăn thua gì, còn người sói và băng đảng thì vẫn ở khắp nơi. Rồi có người nhận ra cô, và lời bàn tán đổi hướng, bởi đó chính là “kẻ mang xui” của vụ khinh khí cầu trên báo ba năm trước.',
        'Tránh khỏi đám đông, cô ghé Memoir Bar. Người pha chế Argos pha cho cô một ly “City Wanderer”, vừa mạnh vừa ngọt, hợp để xoa dịu một tâm trí rối bời, rồi nhất định không lấy tiền, vì theo ông, cả thành phố vẫn chờ ngày Thám tử quay lại. Một lúc sau thì Chánh thanh tra Lorin tới. Nghe cô gọi chức danh ấy, ông xua tay, tự nhận mình chỉ là bù nhìn: Sở Cảnh sát do quân đội chắp vá lên để thay các hiệp sĩ giữ trật tự, nên lúc nào cũng kẹt giữa lời phàn nàn của dân và ý muốn của người có quyền, trong khi vụ nghiêm trọng nào cũng thiếu người.',
        'Đã thế, giờ lại thêm một vụ lớn: mấy người chết chỉ còn là tro, không tên tuổi, tới nay vẫn chưa ai đến nhận xác. Lorin muốn Thám tử nhận vụ này, vì theo ông, cả Silvernia không ai phá án giỏi hơn cô. Munin chưa nhận lời ngay mà nói thật lý do mình quay về: cô muốn lần theo dấu hiệu trên viên đạn để tìm ra kẻ đã giết em trai.',
        'Câu chuyện đang dở thì một tiếng thét ngoài phố cắt ngang, vì trong đám đông dự hội có một tên người sói. Thám tử vạch mặt rồi đánh gục hắn ngay giữa phố, và trong lúc hỗn loạn còn kịp đỡ một vật đang rơi xuống đầu Pixy, đứa trẻ bán báo. Xong việc, Lorin hẹn cô ở nhà hàng phố bên để bàn tiếp về vụ án.'
      ]},
      { scene: 'Cảnh II · Case File', h: 'Hồ sơ không tên', p: [
        'Ở nhà hàng, Thám tử muốn nghe rõ đầu đuôi rồi mới quyết định. Lorin kể rằng Sở Cảnh sát gọi đây là <span class="clue" data-clue="file">“Vụ tro tàn vô danh”</span>, và dù đã thử đủ hướng, họ vẫn chẳng tiến thêm được bước nào. Mấy tháng trước, một tòa nhà bỏ hoang ở ngoại ô bốc cháy giữa đêm khuya; một người sống gần đó thấy khói nên báo tin, khi ấy Lorin vẫn còn tăng ca ở sở. Điều duy nhất họ nắm được là hiện trường, và tất cả đều nằm trong tập hồ sơ ông đặt lên bàn.',
        'Thám tử đọc hồ sơ rồi bước vào cung điện ký ức, nơi những dòng ghi chép đủ để dựng lại hiện trường như thể cô đang đứng giữa nó. Tòa nhà nằm ở vùng ngoại ô vắng vẻ của High Peers. Nhìn mái cao gấp mấy lần nhà ở và khoảng không mênh mông bên trong, cô biết ngay đây là <span class="clue" data-clue="warehouse">một nhà kho</span>.',
        'Điều lạ đầu tiên là vài vật bằng sắt đã có dấu hiệu chảy ra. Lửa thường chỉ nóng chừng sáu trăm độ, trong khi sắt phải tới khoảng một nghìn rưỡi độ mới chảy, mức mà ngay cả một Reactor nhiệt độ cao cũng không đạt nổi. <span class="clue" data-clue="iron">Vậy thứ gì đã đốt nóng nơi này?</span>',
        'Mấy cái xác bên trong bị sức nóng hủy hoại tới mức không thể biết tuổi hay danh tính, nhưng vị trí của chúng lại nói được đôi điều. Các thi thể nằm dồn vào nhau, như thể lúc còn sống họ đã ngồi sát cạnh nhau, nên <span class="clue" data-clue="bodies">giữa họ hẳn có liên hệ</span>. Họ ở đó vì một lý do, chỉ là chưa biết có tự nguyện hay không.',
        'Khi nhìn kỹ hơn, Thám tử thấy trên vài thi thể có những vết khắc lạ, vết nào cũng sâu hơn ba milimét, và cô nhận ra ngay: <span class="clue" data-clue="mark">đó đúng là dấu hiệu trên viên đạn</span>. Như vậy, vụ án này dính líu tới những kẻ đứng sau vụ tấn công khinh khí cầu.',
        'Lửa lại bắt đầu từ trong nhà, ngay cạnh các nạn nhân, nơi còn sót <span class="clue" data-clue="reactor">mấy mảnh Reactor</span>. Lửa bén sát bên mà không ai tìm cách dập, cho nên nếu không phải tự tay phóng hỏa thì họ đã không còn cử động được từ trước khi lửa bùng lên.',
        'Hiện trường hư hại nặng, những chỗ quan trọng đều ngập trong gạch vụn và tro, tưởng chẳng còn gì để khai thác. Nhưng khi cúi nhìn mặt sàn nhạt màu ngay dưới mũi giày mình, Thám tử để ý <span class="clue" data-clue="ash">lớp tro trông có gì đó không đúng</span>. Cô chưa kịp nghĩ cho ra thì cơn đau đầu ập tới, khiến cô khuỵu xuống giữa nhà kho dựng lại từ ký ức, bên tai văng vẳng giọng Hugin: “Sẽ ổn thôi.”'
      ]},
      { h: 'Quy tắc hai người', p: [
        'Thám tử nhận vụ án, vì trong đó có manh mối cô đang tìm. Nhưng thấy cô vừa lên cơn đau, Lorin lại lo cho vết thương từ ba năm trước. Cô cam đoan đã nhận vụ nào thì theo tới cùng, song ông vẫn đưa ra quy tắc của sở, rằng nhiệm vụ phải do một nhóm hai người đảm nhận, bởi đi một mình mà gặp chuyện thì chẳng có ai yểm trợ. Nói cách khác, Thám tử cần một trợ lý.',
        'Thám tử bèn đặt yêu cầu: trợ lý phải tự dẫn dắt được một cuộc điều tra, tốt nhất là đã góp sức trong vài vụ lớn, có thêm chứng nhận của Học viện Hoàng gia thì càng hay. Lorin than rằng người cỡ ấy ông chỉ biết có hai, là chị em Munin và Hugin. Mặc cả một hồi, yêu cầu hạ xuống chỉ còn “biết đọc biết viết”, và Lorin hứa sáng mai sẽ có người.',
        'Trên đường về, Pixy chạy tới cảm ơn Thám tử đã cứu mình ở lễ hội. Đứa trẻ bán báo từng đọc chuyện của cô và cho rằng cô đâu phải “kẻ mang xui”, mà là người hùng của lũ trẻ đường phố; nói rồi Pixy dúi cho cô một món quà nhỏ, dặn dạo này phố xá không yên. Lời dặn ấy ứng nghiệm rất nhanh, vì lát sau trong hẻm đã có tiếng kêu cứu. Một băng côn đồ chặn đường, còn bảo Thám tử phải học xem ai mới là kẻ cầm trịch ở khu này, và cô đáp lại bằng một bài học cho cả bọn.',
        'Về tới văn phòng thì đêm đã khuya, mọi thứ vẫn y như ngày cô đi. Chiếc bàn nơi hai chị em từng thi suy luận với nhau, ai thua thì phải tưới cây, vẫn còn đó, nhưng ba năm không ai chăm nên cái cây đã héo khô từ lâu.'
      ]},
      { h: 'Giấc mơ trong biển lửa', p: [
        'Đêm ấy, Thám tử mơ thấy mình đứng trong chính văn phòng này, chỉ có điều không gian cứ xô lệch rồi kéo dài ra thành một mê cung. Hugin đi phía trước, gọi chị theo. Vừa đuổi theo em giữa những cánh cửa hiện ra rồi biến mất, cô vừa nói rằng dù hoàn cảnh có tệ đến đâu, mình cũng sẽ tìm thấy em. Hugin đáp cậu tin chị làm được, vì đó là con đường duy nhất dẫn tới sự thật.',
        'Rồi mê cung sụp đổ, những bóng hình lù lù hiện ra chặn đường, và khi đánh bật được chúng, Thám tử thấy mình đã đứng trong một nhà kho đang cháy rực. Giữa biển lửa, Hugin đỡ lấy chị và bảo: chị đã tới được đây, nghĩa là chị đã nhận ra vụ án này nối liền với vụ khinh khí cầu ba năm trước. Cô níu áo choàng của em, xin em khoan đi, nhưng cậu chỉ hẹn hai chị em sẽ gặp lại khi chị tìm ra toàn bộ sự thật.',
        'Nói rồi Hugin quay lưng chạy, mất hút trong làn sương xanh bên ngoài cánh cửa đổ nát. Thám tử nhìn theo, và ánh mắt cô dừng lại ở mặt đất: từ giữa nhà kho đang cháy, một hàng dấu chân sáng rực chạy thẳng ra phía cửa. Cô sững người, vì cuối cùng cũng hiểu lớp tro trong hồ sơ không đúng ở chỗ nào: <span class="clue" data-clue="escape">có người đã thoát khỏi đám cháy</span>.'
      ]},
      { h: 'Ba ứng viên', p: [
        'Câu ấy bật ra khỏi miệng đúng lúc cô tỉnh dậy, và trước mặt là một cô gái lạ đang cuống quýt xin lỗi. Lorin cũng đã tới; ông khen văn phòng sạch như mới, rồi giới thiệu ba ứng viên trợ lý. Người đầu tiên chính là cô gái ấy: Alf, MISS số 49, biết nấu ăn, dọn dẹp, đánh nhau, cần là có mặt ngay.',
        'Thám tử quan sát một lượt. Bảng tên ghi “MISS Maid 49”, chiếc Reactor còn mới tinh, bàn tay trắng mịn không một vết chai, đủ để biết cô gái này chưa từng làm việc nặng. Hỏi chữ “miss” đánh vần ra sao thì Alf chịu, hỏi pha trà cần nước nóng bao nhiêu thì cũng chịu nốt. Đã không làm được việc nặng lại không biết chữ, Alf khó mà hợp với vị trí trợ lý, nhưng cô vẫn xin thêm một cơ hội.',
        'Ứng viên thứ hai, theo lời Lorin, là một thư ký công ty mười năm kinh nghiệm. Vậy mà người đợi ở văn phòng lầu một lại là một cô gái tự xưng Red Rose, “bông hồng đỏ”, đã nghĩ sẵn cả mấy cái tên cho bộ đôi của hai người. Thám tử nhìn ra một Reactor nhỏ giấu dưới dạng đồ trang sức, đai súng dưới váy, thêm một món vũ khí sắc bén giấu kín, nên kết luận đây là một mối nguy hơn là một trợ lý. Quả nhiên, Red Rose đã mượn quần áo của người thư ký thật rồi theo chân Lorin tới đây, chỉ để hỏi về vụ án đã kéo Thám tử trở về. Lorin vừa bước vào thì cô ta đã biến mất.',
        'Ứng viên cuối cùng đợi ở tầng trệt, nơi cửa sổ đã được lau sạch bóng. Chính cô lau, từ lúc Thám tử còn ngủ. Cô tên Ashley. Tóc cô chải gọn cho buổi phỏng vấn, người không mang Reactor, hai bàn tay quấn băng và có vết chai, chứng tỏ đã làm nhiều việc nặng, còn chiếc váy sờn cũ thì cho thấy chủ nhân rất tằn tiện. Lorin buột miệng bảo cô trông không giống dân High Peers.',
        'Thám tử ra đề: có một tập hồ sơ một trăm trang, mà một giờ nữa đã phải đi khám nghiệm hiện trường, cô sẽ sắp xếp thế nào? Ashley tính ra tốc độ đọc của mình đủ để lướt hết một trăm trang trong một giờ, và cô sẽ đọc hết, vì khi sự thật còn chưa lộ ra thì chẳng ai biết chứng cứ nào có ích để mà bỏ qua. Cô đã đoán trước câu hỏi này, bởi việc của trợ lý vốn là điều tra sơ bộ, ghi chép trong lúc điều tra và sắp xếp tư liệu sau đó. Lorin yên tâm ra về, thầm công nhận cô gái ở Gravelkin này không vô dụng như ông tưởng mà còn khá đáng tin. Ashley thì hẹn Thám tử nói tiếp ở quán cà phê phố bên.'
      ]},
      { scene: 'Cảnh III · Assistant', h: 'Câu đố của Ashley', p: [
        'Voicepipe Café mới mở mà đã đông khách ở High Peers, nghe nói vì giới quý tộc hay tụ tập ở đây bàn chuyện quốc gia lẫn chuyện riêng tư. Để Thám tử nắm lại tình hình sau ba năm xa cách, Ashley kể những gì đọc được trên báo. Lễ hội vừa rồi là để mừng nữ hoàng Feliana chính thức trị vì, sau khi tể tướng thôi nhiếp chính. Việc đúc tiền và các mạch Silverium vẫn nằm trong tay hoàng gia và quý tộc, nhưng từ khi United Mining Industry sản xuất Reactor hàng loạt, UMI đã thành đối thủ đáng gờm của giới quý tộc cũ. Về phần mình, Ashley mới tốt nghiệp nên không đòi lương; cô chỉ mong Thám tử giúp gỡ một bí ẩn.',
        'Cô chưa kịp nói đó là bí ẩn gì thì một cậu thanh niên chen vào. Đó là Grimm, phóng viên ảnh từng bám theo các vụ của Thám tử, giờ tới trách cô đã bỏ đi biệt ba năm, ngay khi trong tay đang có vụ án lớn nhất đời. Rồi cậu quay sang khuyên Ashley tìm việc khác, kẻo cũng chết thảm như người trợ lý trước: rơi cùng khí cầu, nổ tung, cháy thành tro. Ashley gắt: “Đừng đem người chết ra đùa.” Nhưng Grimm chẳng bận tâm, vì theo lời cậu, cậu sắp ghi tên mình vào lịch sử bằng một bản tin thật sự, chứ không phải chuyện phiếm hay bài quảng cáo cho UMI.',
        'Đợi Grimm đi khỏi, Ashley mới kể câu đố của mình, thứ cô gọi là “Bí ẩn bạc bị trộm”. Một người giàu cất bạc trong một chiếc két kiên cố, còn chiếc chìa duy nhất thì lúc nào cũng để cạnh gối. Vậy mà tới khi mở két, bên trong chỉ còn ít vụn bạc, dù không ai đụng vào chìa khóa. Câu đố có lời giải, nhưng Ashley muốn nghe lời giải của Thám tử; thế là người được phỏng vấn đã thành người phỏng vấn.',
        'Thám tử vừa về tới văn phòng thì Alf khoe mình mới đuổi một thằng nhóc dám đụng vào đồ của cô, rồi mời một tách trà tự pha. Trà mặn chát, vì Alf nhầm muối với đường. Hugin cũng từng pha trà y như thế, và có lẽ vì vậy mà Thám tử cho Alf ở lại trông văn phòng, tuy vẫn nói rõ như thế chưa phải là trợ lý.',
        'Trên lầu, Thám tử thử ba hướng cho câu đố của Ashley. Có thể người giàu nói dối, két vốn trống trơn và chuyện mất bạc chỉ để đổ tội cho người hầu; có thể ai đó đã đánh chìa khóa giả trước khi chiếc chìa được đặt cạnh gối; cũng có thể số bạc vốn ở thể lỏng nên đã chảy ra qua khe hở. Nhưng câu đố quá mơ hồ, hướng nào cũng không đủ để thành một đáp án dứt khoát, khiến cô ngờ rằng nó đang ám chỉ một chuyện khác.',
        'Hôm sau, Ashley tới trễ, và cô mang theo tin Grimm đã chết. Có người báo thấy một cảnh kinh hoàng, cảnh sát tới con hẻm thì gặp xác của chính người mới hôm qua còn nói chuyện với họ. Điều đáng sợ hơn là Grimm chết giống hệt những người trong Vụ tro tàn vô danh. Thám tử lập tức nhận Ashley làm trợ lý, rồi hai người cùng tới hiện trường.'
      ]}
    ],
    deduction: {
      intro: 'Trong tay chỉ có một tập hồ sơ mỏng về một hiện trường đã cháy rụi, Thám tử bước vào cung điện ký ức và dựng lại nhà kho từ những dòng chữ của Sở Cảnh sát.',
      steps: [
        { q: 'Đây là nơi nào?', uses: ['file', 'warehouse'], p: [
          'Tòa nhà bỏ hoang nằm ở vùng ngoại ô vắng vẻ của High Peers. Mái cao gấp mấy lần nhà ở, bên trong lại rộng mênh mông, nên đây chỉ có thể là một nhà kho.'
        ]},
        { q: 'Ngọn lửa ấy có bình thường không?', uses: ['iron'], p: [
          'Không, vì sắt đã chảy. Lửa thường chỉ chừng sáu trăm độ, còn sắt cần khoảng một nghìn rưỡi độ, mức mà ngay cả Reactor nhiệt độ cao cũng không đạt tới. Thứ đã thiêu nhà kho không phải một đám cháy thông thường.'
        ]},
        { q: 'Các nạn nhân có quan hệ gì với nhau?', uses: ['bodies'], p: [
          'Không thể biết tuổi hay danh tính của họ. Nhưng các thi thể nằm dồn sát nhau như lúc còn ngồi cạnh nhau, cho thấy họ có liên hệ, và họ ở đó vì một lý do.'
        ]},
        { q: 'Dấu vết trên thi thể nói gì?', uses: ['mark'], p: [
          'Trên vài thi thể có những vết khắc sâu hơn ba milimét, trùng với dấu hiệu trên viên đạn đã giết Hugin. Vì vậy, vụ án này dính tới những kẻ đứng sau vụ tấn công khinh khí cầu.'
        ]},
        { q: 'Vì sao không ai dập lửa?', uses: ['reactor'], p: [
          'Lửa bắt đầu ngay cạnh các nạn nhân, gần mấy mảnh Reactor, mà không ai tìm cách dập. Nếu không tự phóng hỏa thì họ đã bất lực từ trước khi lửa bùng lên.'
        ]},
        { q: 'Còn ai khác ở đó?', uses: ['ash', 'escape'], p: [
          'Trên lớp tro có dấu chân hướng ra cửa. Mà tro chỉ có sau khi lửa đã cháy, nên người để lại dấu chân ấy đã thoát khỏi đám cháy.'
        ]}
      ]
    },
    // open: vụ chưa có lời giải ở thời điểm này của mạch truyện, nên không đóng dấu "Case Closed".
    ending: { h: 'Hồ sơ còn để ngỏ', img: 'escape', open: true,
      line: 'Tro tàn không có tên, nhưng có dấu chân.',
      p: [
        'Bảng bằng chứng của vụ này chưa thể khép lại, vì danh tính các nạn nhân, thứ đã làm chảy cả sắt và kẻ đã bước ra khỏi đám cháy đều vẫn là câu hỏi. Chỉ một điều đã rõ: dấu hiệu trên xác cũng là dấu hiệu trên viên đạn ba năm trước.',
        'Rồi Grimm chết, theo đúng cách của những cái xác không tên, và Vụ tro tàn vô danh không còn là chuyện của mấy tháng trước nữa. Nó vừa đốt thêm một người.'
      ]},
    clues: [
      { k: 'file', vn: 'Hồ sơ vụ án', en: 'Case File', d: 'Sở Cảnh sát gọi đây là Vụ tro tàn vô danh. Mấy tháng trước, một tòa nhà bỏ hoang ở ngoại ô bốc cháy giữa đêm; một người sống gần đó thấy khói nên báo tin. Hồ sơ chỉ ghi lại hiện trường.' },
      { k: 'warehouse', vn: 'Nhà kho bỏ hoang', en: 'Abandoned Warehouse', d: 'Tòa nhà nằm ở vùng ngoại ô vắng vẻ của High Peers. Mái cao gấp mấy lần nhà ở, bên trong rộng mênh mông: một nhà kho.' },
      { k: 'iron', vn: 'Sắt chảy', en: 'Melted Iron', d: 'Vài vật bằng sắt đã chảy ra. Lửa thường chừng sáu trăm độ, sắt cần khoảng một nghìn rưỡi độ; ngay cả Reactor nhiệt độ cao cũng không làm được.' },
      { k: 'bodies', vn: 'Những thi thể ngồi sát nhau', en: 'Clustered Bodies', d: 'Không thể biết tuổi hay danh tính. Các thi thể dồn vào nhau như lúc còn ngồi sát cạnh nhau: họ có liên hệ, và ở đó vì một lý do.' },
      { k: 'mark', vn: 'Dấu khắc lạ', en: 'Unusual Markings', d: 'Trên vài thi thể có vết khắc sâu hơn ba milimét, đúng dấu hiệu trên viên đạn đã giết Hugin trong vụ khinh khí cầu.' },
      { k: 'reactor', vn: 'Mảnh Reactor', en: 'Reactor Fragments', d: 'Lửa bắt đầu ngay cạnh các nạn nhân, gần đó có mảnh Reactor. Không ai tìm cách dập lửa: họ đã bất lực từ trước.' },
      { k: 'ash', vn: 'Dấu vết trong tro', en: 'Traces in the Ashes', d: 'Hiện trường ngập gạch vụn và tro, nhưng lớp tro trông không đúng: trên đó in mấy dấu chân hướng về phía cửa.' },
      { k: 'escape', vn: 'Kẻ thoát khỏi đám cháy', en: 'Escape from the Fire', d: 'Trong giấc mơ, Hugin bước qua một cánh cửa giữa biển lửa. Thám tử hiểu ra điều những dấu chân muốn nói: có người đã thoát khỏi đám cháy.' }
    ]
  },
  {
    id: 'case-of-the-journalists-death',
    code: 1003,
    act: 2, scenes: 'Cảnh I–III',
    title: 'Cái chết của phóng viên',
    orig: 'Case of the Journalist\'s Death',
    place: 'Một con hẻm ở High Peers · Silvernia',
    board: A + 'boards/board-1003.webp',
    lqip: A + 'boards/board-1003-lqip.webp',
    cloth: '#1c1828', foil: '#ddd5ec', accent: '#a48ee0',
    deck: 'Grimm bốc cháy giữa con hẻm, có người tận mắt thấy. Nhưng cái xác cháy đen ấy không chịu khớp với Grimm.',
    brief: 'Grimm, cậu phóng viên ảnh mới hôm qua còn chặn đường Thám tử, được tìm thấy chết cháy trong một con hẻm, đúng kiểu những cái xác không tên. Có nhân chứng nói đã thấy Grimm gào thét giữa biển lửa. Munin cần biết điều gì thật sự đã xảy ra.',
    story: [
      { scene: 'Cảnh I · Crime', h: 'Con hẻm lúc chạng vạng', p: [
        'Trước khi lên đường, Lorin giao cho Munin một con ngựa máy bằng bạc do các hiệp sĩ chế tạo, nghĩ rằng người lúc nào cũng chạy khắp nơi điều tra như cô hẳn sẽ cần tới. Munin không để phí thời gian. Trên đường, Ashley nhớ ra hôm trước Grimm có nhắc tới một bài phóng sự lớn, nên cô tự hỏi phải chăng cậu đã đắc tội với ai. Lorin cũng nghĩ có thể Grimm đã đụng tới chuyện của kẻ có quyền, và nhân đó cho Munin biết nhiều bài báo về cô ngày trước là do chính cậu viết.',
        'Khả năng có kẻ bắt chước thì loại được ngay, vì Sở Cảnh sát chưa từng công bố gì về Vụ tro tàn vô danh. Người duy nhất chứng kiến là một ông sống gần đó, chiều nào cũng ra con hẻm bên cạnh tưới hoa trước khi trời tối. Vẫn còn lắp bắp, ông kể mình <span class="clue" data-clue="witness">đã thấy cậu phóng viên tóc vàng mắt tím gào thét, lửa trùm kín người</span>, và ông hoảng quá nên quay đầu chạy đi báo cảnh sát.',
        'Nhưng lời của một người hoảng sợ chưa chứng minh được gì, nên Munin tự mình xem hiện trường. Ở góc hẻm là <span class="clue" data-clue="hat">chiếc mũ rộng vành và chiếc máy ảnh</span> mà Grimm luôn mang theo, có điều cuộn phim vẫn còn trắng. <span class="clue" data-clue="corpse">Cái xác đã cháy thành than</span>, không còn nhận ra, trên người dính một thứ chất sệt như bùn. Và khác với các xác trong Vụ tro tàn vô danh, nó không mang dấu khắc nào.',
        'Khu này nằm ngoài tầm với của luật pháp, đám côn đồ lui tới thường xuyên, bằng chứng là mấy vỏ chai rỗng nằm lăn lóc. Khi Munin soi đèn, mặt đất đổi màu, để lộ <span class="clue" data-clue="residue">cặn Silverium của một chiếc Reactor</span>: có người đã kích hoạt Reactor ở đây rồi mang nó đi. Dấu chân còn mới lại có hai cỡ khác nhau, tức là hơn một người đã vào con hẻm này. Nhìn lại cái xác, Munin nghĩ thêm một điều: người ta phá hủy nó đến mức ấy có khi không chỉ để giết người, mà còn để không ai nhận ra người chết là ai.'
      ]},
      { h: 'Gã côn đồ và chiếc giày', p: [
        'Đúng lúc ấy, một gã thanh niên đứng gần đó bỗng lao vụt đi. Munin lần theo dấu chân tới tận hang ổ của băng đảng, đánh gục cả bọn rồi tóm được gã. Gã khăng khăng mình chỉ đứng xem, còn chạy là vì gã vừa ẩu đả với một người đàn bà xong, ngoảnh lại đã thấy cảnh sát bám đuôi.',
        'Theo <span class="clue" data-clue="punk">lời gã côn đồ</span>, trời vừa sẩm tối thì gã nghe tiếng nói chuyện trong con hẻm vốn là địa bàn của mình. Gã vào xem thì một ả ăn mặc sang trọng đâm sầm vào, rồi chẳng nói chẳng rằng xông vào đánh. Vì trời tối nên gã không nhìn rõ mặt, chỉ biết ả giàu có. Bị hỏi bằng chứng, gã bảo ả đã đánh rơi một chiếc giày giữa trận ẩu đả, gã nhặt lên xem rồi ném sang một bên; còn cái xác thì gã chẳng hề thấy. Lorin vẫn cho tống gã vào khám.',
        '<span class="clue" data-clue="shoe">Chiếc giày cao gót</span> quả nhiên nằm đúng chỗ gã nói. Giày bằng da thật, được giữ gìn kỹ nhưng lót trong đã sờn vì đi nhiều, cỡ lại nhỏ ít gặp, và trên da dính một chất lạ giống hệt thứ trên cái xác. Mọi bằng chứng tới giờ đều chỉ về một hướng: người đàn bà bí ẩn đã thiêu Grimm bằng Reactor nhiệt độ cao, rồi đánh rơi giày khi tháo chạy. Ashley nhận xét nghe như chuyện cổ tích, nhưng cũng có lý, vì Grimm vẫn hay viết bài bóc chuyện xấu của giới quý tộc. Chỉ có điều <span class="clue" data-clue="substance">thứ chất lạ</span> trên giày và trên xác thì vẫn chưa ai gọi được tên, nên Munin quay lại để khám xác lần nữa.',
        'Nhưng cái xác đã biến mất. Rex, viên Giám sát được Hải quân phái xuống quản Sở Cảnh sát, vừa cho chuyển nó về Sở và tuyên bố tự mình giám sát vụ này, ai không liên quan phải rời hiện trường. Lorin đành đỡ lời, bảo hai người kia chỉ là dân thường tình cờ đi ngang. Xác đã bị giữ, Hải quân lại nhúng tay, nên ở lại cũng vô ích.',
        'Về tới văn phòng, Ashley khuyên cứ chờ, rồi nhân tiện hỏi về câu đố bạc bị trộm. Munin đưa ra mấy hướng: có người đánh chìa khóa giả, người giàu tự dựng chuyện để đổ tội cho gia nhân, hay két chưa từng chứa đồng bạc nào mà chỉ có Silverium rỉ ra qua khe hở. Ashley bác từng hướng một, bởi chẳng hướng nào giải thích được bạc đã mất bằng cách nào. Munin đành gác câu đố lại, vì cách chết của Grimm quá giống Vụ tro tàn vô danh nên cô không thể ngồi chờ. Cô sẽ tới Sở Cảnh sát, và nếu viên Giám sát phản đối, cô sẽ làm ông ta đổi ý.'
      ]},
      { scene: 'Cảnh II · Constabulary', h: 'Sở Cảnh sát River', p: [
        'Sở Cảnh sát River nằm ở phía nam thành phố, trong tòa nhà lớn trước kia của Hải quân. Đây là một bộ máy còn mới, do Hải quân dẫn dắt, Hoàng gia phê chuẩn và các công ty bỏ tiền. Biết vậy nên Ashley lo cho Lorin, khi lực lượng vốn đã chông chênh nay lại bị Hải quân siết chặt.',
        'Lorin đang đứng trước cửa Sở. Ông than với Munin rằng Hải quân coi cảnh sát là lũ vụng về, còn việc ông nhờ Thám tử giúp thì bị xem là vượt quyền. Munin nói thẳng: dù thế nào cô cũng phải khám lại cái xác. Lorin chưa kịp đáp thì Rex bước tới, nhắc ông giữ phép tắc khi giao du với “dân thường”. Thế là Lorin quay sang cằn nhằn như để xả giận, rằng chuyện lớn chẳng ai lo, cửa sổ lầu một phía đông bị dột, người ta lẻn vào phòng tang vật mà cũng chẳng ai quan tâm. Rex gạt đi, bảo ông đem chuyện đó lên phòng hậu cần.',
        'Lời cằn nhằn ấy hóa ra là một lời chỉ đường, vì quả thật có một cánh cửa sổ để mở. Ashley hỏi Munin có thật định làm vậy không, và Munin bảo cô ở ngoài canh chừng. Bên trong, Munin lách qua mấy viên cảnh sát đang than thở về đám người sói, tìm tới tủ tang vật, nơi có cả ảnh cảnh sát chụp cái xác để lưu hồ sơ. Thi thể cháy đen đã vỡ thành nhiều mảnh nên không thể mang đi hết, nhưng cánh tay trái có vẻ có gì đó bên trong, và cô lấy nó cùng mấy tấm ảnh. Cửa chính bị chặn, cô đành thoát ra bằng cửa sau, nơi Ashley đã vòng tới chờ sẵn vì thấy Rex đi tuần ở cửa trước.',
        'Ashley vừa đỡ lấy tang vật thì Rex chặn đường, bởi bắt kẻ đột nhập là bổn phận của ông. Munin nói họ không cần phải là kẻ thù, nhưng Rex đáp đã quá muộn, vì cô đã phạm luật. Hai bên lao vào nhau dưới màn mưa. Khi trận đấu ngã ngũ, Munin dừng tay và nhận xét rằng Rex mạnh, nhưng món vũ khí nặng đang cản chân ông, một lối đánh linh hoạt hơn sẽ hợp với ông hơn. Đúng lúc ấy có người chạy tới báo tên người sói tấn công xe diễu hành đã trốn thoát, bộ ổn định không có tác dụng, nên Rex buộc phải bỏ đi.',
        'Thoát được Rex rồi, Ashley lại xin lỗi rối rít. Cô vốn chẳng biết đánh nhau, lúc vội chạy thì trượt chân vào vũng nước, làm phần hài cốt rơi xuống vỡ vụn, mấy tấm ảnh cũng ướt sũng. Công sức coi như đổ sông đổ biển, nhưng Munin không trách. Dẫu chẳng còn bao nhiêu thứ để xem, cô vẫn quen một người đủ giỏi để moi ra điều gì đó.',
        'Trên đường, họ gặp lại Red Rose, người từng giả làm ứng viên trợ lý. Cô ta khen Munin đánh với gã Hải quân rất đẹp mắt, rồi nhận luôn rằng chính mình đã thả mấy tên người sói ở lễ hội ra để đánh lạc hướng. Cô ta làm vậy vì một bản hợp đồng, còn thân chủ là ai thì phải giữ kín; muốn biết, sao không nhờ cô trợ lý thông minh của Thám tử tìm thử? Trước khi đi, Red Rose còn để ngỏ một lời mời: nếu một ngày Munin muốn hợp tác, cứ ghé qua.'
      ]},
      { scene: 'Cảnh III · All Becomes Clear', h: 'Phòng khám The Corner', p: [
        'Người quen của Munin tên Firtho, mở một phòng khám ở góc phố. Là bác sĩ giỏi nhất về giải phẫu, cô ấy biết cách bắt người chết lên tiếng, và vì hai người quen nhau từ nhỏ nên chưa bao giờ cô ấy từ chối giúp Munin. Munin định nhân tiện nhờ thay băng cho Ashley, nhưng Ashley từ chối. Cô vốn sợ phòng khám, chỉ nghĩ tới bác sĩ là đã bồn chồn, nên xin về văn phòng đợi.',
        'Phòng khám sạch bong, nồng mùi thuốc sát trùng. Firtho vừa thấy Munin đã bảo đừng đụng vào đồ của mình, rồi trách: biến mất ba năm, quay về mà câu đầu tiên lại là “tôi đang có một vụ án”, thì Munin có còn nhớ tên bạn mình không? Munin đành gọi tên Firtho và hỏi thăm cho phải phép. Lúc ấy Firtho mới ra giá: một băng côn đồ đã lấy trộm thùng hàng của cô, mang nó về thì cô sẽ khám nghiệm. Dù vậy, cô vẫn dặn Munin cẩn thận và đưa thêm chất xúc tác cho Reactor.',
        'Ở ngã tư Dayfair Way, nơi băng đảng hay lảng vảng, hễ nghe tới tên Firtho là người ta tái mặt. Munin bám theo một kẻ bỏ chạy tới tận sào huyệt, đánh tới khi cả bọn xin hàng. Bấy giờ chúng mới khai rằng đêm nào bác sĩ cũng tới bắt một đứa về làm thí nghiệm, ai trở về cũng gào thét, ác mộng không dứt. Chúng lấy trộm hàng chỉ để dằn mặt, nhưng giờ thì biết mình đã chọc nhầm người.'
      ]},
      { h: 'Người chết lên tiếng', p: [
        'Khi Munin mang thùng hàng về, Firtho đã khám xong từ trước. Hài cốt chỉ còn một đoạn cánh tay và vài tấm ảnh ngấm nước, nên khó lòng xác định danh tính, nhưng <span class="clue" data-clue="age">khung chậu trong ảnh cho thấy đây là đàn ông, răng mòn cho thấy đã ngoài ba mươi</span>. Trong cánh tay lại có đinh phẫu thuật, nghĩa là người này từng gãy tay trái. Còn điều cô nghĩ Munin sẽ quan tâm nhất là tư thế: tay chân nạn nhân trong ảnh buông lỏng, không co quắp che chắn như người bị thiêu sống. <span class="clue" data-clue="cause">Người này đã chết trước khi lửa bén tới.</span>',
        'Một người đàn ông ngoài ba mươi, trong khi Grimm trẻ hơn thế nhiều. Firtho tin vào kết luận của mình, trừ phi cả Học viện Hoàng gia cùng mấy trăm năm tri thức đều sai; phần còn lại là việc của thám tử. Cô còn tìm thấy trên hài cốt một chất sệt không chứa mô người, nhưng phòng khám không có bàn thí nghiệm để phân tích, còn văn phòng của Munin thì có.',
        'Trước khi Munin đi, Firtho đưa một lọ thuốc ổn định cô tự pha, giúp tâm trí yên lại và chặn những cơn ác mộng tái diễn. Munin chưa từng kể về ác mộng của mình, nhưng Firtho chỉ cần nhìn mặt là biết. Munin hỏi lại chuyện thí nghiệm trên người sống mà đám côn đồ kêu ca. Firtho bảo mình không rảnh đến thế: bọn chúng nhiễm một chủng thủy đậu lây rất mạnh, cô thì đang cùng Học viện làm một loại huyết thanh mới chỉ tiêm được dưới da, nên đành bắt vài đứa trói lên giường mà tiêm. Đợt gần nhất thành công tám mươi phần trăm, và dịch đã chặn được.',
        'Vừa rời phòng khám, Munin gặp Pixy giữa phố. Đứa trẻ bán báo đã tới Sở tìm Lorin không được, tới văn phòng cũng không thấy Munin, nên mừng quýnh khi gặp cô ở đây. Pixy muốn hỏi về một người quen, một phóng viên cỡ tuổi mình, dáng thấp, đội mũ nâu, tóc màu rơm, và hỏi có thật Grimm đã chết không. Munin ngập ngừng, rồi trả lời bằng một cử chỉ thay vì bằng lời. Pixy thở phào, bảo mình biết ngay kẻ lém lỉnh như Grimm đâu dễ chết. Rồi Pixy kể hôm qua Grimm nói nhỏ rằng cậu đang một mình điều tra một vụ án cực kỳ quan trọng, đã tìm ra bằng chứng then chốt và giấu nó ở nơi an toàn nhất, không ai ngờ tới. Đổi lại, Pixy chỉ xin một điều: tìm ra sự thật thì hãy cho đăng báo.',
        'Ở văn phòng, Lorin cũng đã ghé qua, nhân lúc viên Giám sát đang bận lùng người sói khắp thành phố. Munin đem chất sệt lên bàn thí nghiệm: nó màu xám, không mùi, khá đặc. Cô dùng bộ thử màu do Hugin, em trai và cũng là cộng sự cũ, chế tạo, so màu phản ứng với các lọ mẫu để khoanh vùng cho nhanh, và tìm ra bùn, nước cùng một chất làm đặc. Khi trộn cả ba lại, thứ thu được là <span class="clue" data-clue="fireproof">chất chống cháy</span>, có tác dụng hút nhiệt và ngăn lửa lan. Để thử, Munin đưa tay thẳng vào lửa. Alf hoảng hốt kêu lên rằng chủ nhân sẽ bị bỏng mất, nhưng nước trong lớp bùn bốc hơi đã mang nhiệt đi, nên lớp da bên dưới không hề hấn gì. Lorin nhìn mà bảo thứ này cứ như phép màu.'
      ]}
    ],
    deduction: {
      intro: 'Một nhân chứng tận mắt, một cái xác cháy đen, một chiếc giày cao gót. Munin xếp từng thứ lên bảng để xem chúng có thật sự kể cùng một câu chuyện.',
      steps: [
        { q: 'Lời nhân chứng có đủ để kết luận?', uses: ['witness'], p: [
          'Chưa đủ. Ông hàng xóm nói đã thấy Grimm gào thét trong biển lửa, nhưng đó là lời của một người đang hoảng loạn, nên phải xem thêm hiện trường rồi mới kết luận được.'
        ]},
        { q: 'Chuyện gì đã xảy ra trong con hẻm?', uses: ['corpse', 'hat', 'residue', 'punk', 'shoe'], p: [
          'Thoạt nhìn, một người phụ nữ bí ẩn đã vào hẻm cùng Grimm, thiêu cậu bằng một chiếc Reactor, rồi va phải gã côn đồ khi bỏ chạy. Mọi thứ khớp nhau, chỉ trừ một điểm.'
        ]},
        { q: 'Thứ chất lạ ấy là gì?', uses: ['substance'], p: [
          'Điểm ấy là thứ chất xuất hiện trên cả cái xác lẫn chiếc giày, mà chưa ai rõ thành phần. Muốn hiểu chuyện gì đã xảy ra thì phải tìm cho ra nó là gì.'
        ]},
        { q: 'Grimm có thật đã chết?', uses: ['cause', 'age', 'fireproof'], p: [
          'Người chết là đàn ông ngoài ba mươi, lại chết trước khi bị đốt, nên cái xác không thể là Grimm. Còn chất lạ là chất chống cháy trộn từ nước, chất làm đặc và bùn, thứ mà chỉ người muốn đứng trong lửa rồi sống sót mới cần tới. Như vậy, có người đã dàn dựng màn kịch này.'
        ]}
      ]
    },
    ending: { h: 'Màn kịch trong con hẻm', img: 'true',
      line: 'Grimm không chết trong con hẻm. Cậu đã thoát đi trong bóng tối.',
      p: [
        'Chiều muộn hôm ấy, Grimm và một người phụ nữ tới con hẻm theo hẹn. Grimm đặt mũ và máy ảnh sang một bên rồi bôi chất chống cháy lên khắp người, trong lúc người đi cùng chuẩn bị nhiên liệu và mồi lửa. Rượu là thứ dễ cháy dễ kiếm nhất, còn Reactor loại lửa thì để lại cặn Silverium trên mặt đất. Từ trước đó, họ đã kiếm sẵn một cái xác thay thế, là một người đàn ông ngoài ba mươi đã chết từ trước, để đốt đến mức không ai nhận ra.',
        'Họ canh đúng giờ ông hàng xóm ra tưới hoa mới châm lửa, và nhân chứng hoàn hảo ấy quả nhiên thấy Grimm bốc cháy rồi bỏ chạy. Nhưng hẻm ở High Peers vắng người không có nghĩa là không ai lạc vào. Gã côn đồ nghe tiếng động nên bước tới, và nếu gã thấy Grimm còn đi lại sau “cái chết” thì mọi công sức sẽ đổ sông đổ biển. Vì thế người phụ nữ lao thẳng vào gã, lấy thân mình che tầm nhìn cho Grimm lẻn ra phía bên kia, để rồi đánh rơi một chiếc giày trong trận ẩu đả. Sau đó có người vội xóa dấu chân, nhưng không kịp xóa hết.',
        'Không ai làm giả cái chết của mình chỉ để nổi tiếng hay thử tài Sở Cảnh sát. Việc ấy chỉ có nghĩa khi cái chết đã thành điều bắt buộc, tức là Grimm đã đụng phải mối nguy quá sức mình. Vậy có phải cậu đã giết người để lấy xác? Chưa có bằng chứng nào cho thấy thế, mà Munin thì không suy đoán có tội, vì phán quyết phải dựng trên bằng chứng chứ không phải đi tìm bằng chứng cho một phán quyết có sẵn. Còn người phụ nữ thì chỉ để lại chiếc giày; chiều cao người ta xấp xỉ bảy lần bàn chân, nên cô ta hẳn thấp hơn một mét sáu một chút. Ashley hỏi chẳng lẽ phải cho mọi phụ nữ trong thành phố thử giày, như trong truyện cổ tích.',
        'Nhớ lại lời Pixy, Munin nhận ra nơi an toàn nhất của Grimm lại ở ngay văn phòng này, vì hôm trước cậu từng lẻn vào lục lọi khu bếp rồi bị Alf đuổi ra. Tủ bếp quả có dấu vết bị lục. Cô lần lượt loại chiếc tủ ẩm mốc, ống đèn nóng và mấy thùng rỗng, cho tới khi tìm thấy cuốn sổ tay của Grimm, đúng như câu nơi nguy hiểm nhất cũng là nơi an toàn nhất. Trong sổ có một tấm ảnh chụp hiện trường Vụ tro tàn vô danh, vụ án mà Sở Cảnh sát chưa từng công bố. Và giờ thì vụ án ấy đã có một cái tên.'
      ]},
    clues: [
      { k: 'witness', vn: 'Lời nhân chứng', en: 'Witness\'s Testimony', d: 'Một người hoảng loạn khai đã thấy Grimm gào thét giữa biển lửa trong con hẻm lúc chiều muộn. Cảnh tượng ấy ám ảnh ông không thôi.' },
      { k: 'corpse', vn: 'Cái xác cháy đen', en: 'A Charred Corpse', d: 'Thi thể bị nhiệt độ cao thiêu thành than, hư hại hoàn toàn, không mang dấu khắc từng thấy trên các xác vô danh. Trên xác dính một chất sệt như bùn, khó đoán là gì.' },
      { k: 'hat', vn: 'Mũ và máy ảnh của Grimm', en: 'Grimm\'s Hat and Camera', d: 'Chiếc mũ và máy ảnh Grimm luôn mang theo. Tất cả đã hỏng, cuộn phim còn trắng, chưa từng dùng.' },
      { k: 'residue', vn: 'Cặn Reactor', en: 'Reactor Residue', d: 'Trên mặt đất còn cặn và Silverium sót lại sau khi dùng Reactor. Nhưng chiếc Reactor thì không có ở đây.' },
      { k: 'punk', vn: 'Lời gã côn đồ', en: 'Street Punkster\'s Testimony', d: 'Một gã côn đồ bỏ chạy khỏi hiện trường bị bắt. Gã nói chưa từng thấy cái xác, chỉ ẩu đả với một quý bà trong hẻm.' },
      { k: 'shoe', vn: 'Một chiếc giày cao gót', en: 'One High-Heeled Shoe', d: 'Quý bà đánh rơi sau trận ẩu đả. Cỡ hiếm gặp, đi nhiều nhưng được giữ gìn kỹ. Trên giày có một chất lạ, giống thứ trên cái xác.' },
      { k: 'substance', vn: 'Chất lạ?', en: 'Special Substance?', d: 'Một chất chưa rõ thành phần, tìm thấy cả trên cái xác lẫn chiếc giày cao gót.' },
      { k: 'cause', vn: 'Khám nghiệm: nguyên nhân tử vong', en: 'Forensics Data: Cause of Death', d: 'Firtho khám nghiệm hài cốt: người này đã chết trước khi bị đốt, khó là nạn nhân của lửa. Có kẻ đã đốt một cái xác.' },
      { k: 'age', vn: 'Khám nghiệm: giới tính và tuổi', en: 'Forensics Data: Gender and Age', d: 'Firtho khám nghiệm hài cốt: người chết là đàn ông chừng ba mươi tuổi.' },
      { k: 'fireproof', vn: 'Khám nghiệm: chất chống cháy', en: 'Forensics Data: Fireproofing Agent', d: 'Chất lạ trên xác và trên giày là chất chống cháy, trộn từ nước, chất làm đặc và bùn. Bôi lên da sẽ không bị bỏng.' }
    ]
  },
  {
    id: 'theft-at-the-royal-bank',
    code: 1004,
    act: 3, scenes: 'Cảnh I–III',
    title: 'Vụ trộm Ngân hàng Hoàng gia',
    orig: 'Theft at the Royal Bank',
    place: 'Phố Four Crowns · Silvernia',
    board: A + 'boards/board-1004.webp',
    lqip: A + 'boards/board-1004-lqip.webp',
    cloth: '#151a2b', foil: '#d4dcef', accent: '#86a0e2',
    deck: 'Siêu trộm báo trước sẽ ghé Ngân hàng Hoàng gia đêm nay. Nhưng con dấu trên lá thư đã đánh số sai.',
    brief: 'Ngân hàng Hoàng gia mất một khoản lớn đồng bạc cổ. Mọi dấu hiệu đều chỉ về tên Siêu trộm bí ẩn, vậy mà hiện trường vẫn đầy những điểm đáng ngờ. Lần theo tấm ảnh trong sổ của Grimm, Munin gặp người đứng sau mọi khoản đầu tư ở ngân hàng ấy.',
    story: [
      { scene: 'Cảnh I · Going Deeper', h: 'Ba tấm ảnh', p: [
        'Tấm ảnh trong sổ của Grimm chụp hiện trường Vụ tro tàn vô danh, cùng khung cảnh với ảnh trong hồ sơ cảnh sát nhưng từ một góc khác. Vì Sở Cảnh sát chưa từng công bố vụ ấy, Grimm hẳn đã tự mình theo dấu nó, và tính trước cả việc giả chết lẫn chỗ giấu sổ. Thứ đã đẩy cậu vào nguy hiểm nằm ngay trong cuốn sổ này.',
        'Theo ghi chép, một người phụ nữ trang điểm đậm, đi giày cao gót đã đưa manh mối cho Grimm, nhiều khả năng cũng là người giúp cậu dựng màn chết giả. Tập hồ sơ mang tên “Họ là những Cinderella”, và suốt cuốn sổ Grimm luôn dùng số nhiều. Kèm theo là ảnh ba người. Người thứ nhất là một bác sĩ, có ống nghe và chiếc áo blouse vải lanh hồ cứng. Người thứ hai đội mũ lưỡi trai, không có nét gì nổi bật, mà chính điều đó cho thấy hắn cảnh giác và từng trải. Người cuối cùng ăn vận cắt may tinh tươm, ngồi trong một quán cà phê.',
        'Nhìn tấm ảnh những cái xác, Ashley tái mặt rồi xin lỗi Munin, vì nó quá tàn khốc với cô. Lorin an ủi rằng chính ông đã giao vụ này và đưa cô vào làm trợ lý cho nhanh việc, nên cô cứ cố hết sức là được. Còn cái tên Cinderella thì ai cũng biết: cô gái suốt ngày lấm lem tro bếp được bà tiên giúp đi dự vũ hội, đánh rơi chiếc giày thủy tinh khi chuông điểm nửa đêm, để hoàng tử phải cho mọi cô gái trong thành phố thử giày đi tìm. Giờ họ có một vụ án tên Cinderella, và một người phụ nữ đánh rơi giày khi bỏ chạy. Đó là trùng hợp, hay có kẻ đang dựng tội ác theo truyện cổ tích?',
        'Ba tấm ảnh, ba người, nên họ chia nhau ra tìm. Lorin thấy gương mặt người đội mũ quen quen trên báo, ông sẽ về lục kho hồ sơ của Sở; Munin sẽ nhờ người bạn bác sĩ dò về vị bác sĩ trong ảnh. Tấm cuối cùng ít manh mối nhất thì để Ashley và Alf nghiên cứu. Thoạt đầu họ chỉ đoán được người này quen ăn vận sang trọng, chắc là một người giàu, khiến Munin lại nhớ tới người giàu trong câu đố bạc bị trộm. Rồi Alf nhận ra ổ bánh mì trong ảnh, thứ cô từng thấy bày bán trên phố Felix, ngay phía nam văn phòng.'
      ]},
      { h: 'Tiệm bánh phố Felix', p: [
        'Trên đường tới đó, Ashley hỏi Grimm có thể trốn ở đâu. Munin thấy lùng Grimm ra chưa chắc đã hay, bởi chính mối nguy lớn đã buộc cậu phải giả chết, tìm ra cậu lúc này chỉ đẩy cậu ra chỗ sáng. Họ lần theo lá cờ tam giác sọc đỏ vàng trong ảnh và tới đúng tiệm bánh. Bà chủ tiệm, bà Comos, nhận ra Thám tử từ trên báo nên mời hai người chọn bánh miễn phí.',
        'Bà cho biết người trong ảnh từng là khách quen. Bà nhớ rõ, vì mới đây có một cậu tóc vàng dáng thấp, hẳn là Grimm, tới tìm ông ta, rồi hai người cãi nhau ngay trước cửa, làm đổ cả bánh của bà. Từ đó ông ta không tới nữa mà chỉ sai cô hầu gái tới mua thay. Đúng lúc ấy, cô hầu bước vào với bảng tên “MISS Maid 306”. Con số cho biết cô đã hoàn thành hơn ba trăm nhiệm vụ, và Alf nhận ra nó cao hơn số của mình nhiều.',
        'Cô hầu lịch sự nhưng kín kẽ, chỉ nói chủ mình rất bận, không tiếp khách không hẹn trước. Munin bèn quan sát. Trang sức trên người cô chẳng hề rẻ nên thuê được cô ắt tốn bộn tiền, cô lại có vũ khí và được huấn luyện để đánh nhau, còn trong giỏ thì có một tấm séc của Ngân hàng Hoàng gia. Từ đó Munin đổi giọng: nghe nói chủ cô lo những khoản đầu tư lớn ở Ngân hàng Hoàng gia, lãi rất cao, mà Thám tử vừa có một món tiền bất ngờ, để không thì không yên tâm. Quả nhiên cô hầu nhận lời sắp xếp. Chủ cô là Daniel Boulden, đang làm việc ở Ngân hàng Hoàng gia trên phố Four Crowns, khu Tài chính.'
      ]},
      { h: 'Ngân hàng Hoàng gia', p: [
        'Phố Four Crowns là nơi mọi món mới nhất ra mắt đầu tiên, từ thời trang, sách tới đồ Silverium. Ashley kể về nó rành rẽ như người trong nghề, rồi thú thật đây là lần đầu cô tận mắt thấy. Người qua đường thì xì xào rằng Siêu trộm, kẻ lần nào cũng gửi thư báo trước, đang nhắm vào Ngân hàng Hoàng gia. Tới cửa ngân hàng, người gác chặn Ashley lại, vì quần áo của cô không hợp quy định mà cô lại chẳng phải khách. Ashley bảo Munin cứ vào trước, cô sẽ đợi gần đó.',
        'Nhưng cô không đứng yên mà đợi. Nhớ lời Munin rằng đừng chịu thua mà hãy tìm cách lách vào, cô dò hỏi đám nhà đầu tư và biết được dự án ở nước ngoài của Boulden hứa lãi bốn mươi phần trăm chỉ sau gần ba tháng. Phải được giới thiệu mới góp vốn được, nên toàn người trong giới quý tộc, và sau vụ tấn công xe diễu hành thì ai cũng trông vào Boulden. Khi một quý ông đọc báo xua cô đi như đuổi kẻ ăn mày, Ashley điềm tĩnh nói trúng chuyện của ông: ông đã đổ tiền vào chiếc xe diễu hành của nữ hoàng rồi mất trắng, dồn phần còn lại vào dự án của Boulden, để rồi tin đồn Siêu trộm nổi lên. Ông đành đưa cô tờ báo, trên đó có ảnh lá thư báo trước của Siêu trộm, cùng một vụ chưa từng được báo cáo: Siêu trộm đã lấy đồng bạc cổ của Boulden.',
        'Trong lúc ấy, người gác đã gọi cảnh sát tới bắt Ashley vì tội gây phiền. Người tới lại là Rex, và ông chỉ ra luật không coi việc ấy là gây rối trật tự, rồi mắng tay gác làm mất thời gian của cảnh sát. Ông cho biết cảnh sát cũng đã nhận tin Siêu trộm nhắm vào Ngân hàng Hoàng gia, lần này nhất định sẽ bắt được hắn. Ashley liếc thấy hồ sơ những vụ cũ của Siêu trộm trong tay Rex, và trước khi ông gạt đi vì đó là tài liệu mật, cô đã kịp nhìn ra con dấu sáp.',
        'Bên trong ngân hàng, Munin bị đẩy từ quầy này sang quầy khác, hết điền thông tin, xếp hàng, đăng ký tín dụng lại tới nộp giấy tờ gia phả. Cuối cùng cô cắt ngang, đòi gặp thẳng Daniel Boulden ở phòng khách VIP số hai, và cô hầu 306 dẫn đường. Boulden, một người cao gầy, đang tiễn một đối tác là ông Vorch, chủ United Momentum Works, xưởng máy được gọi là cỗ máy kiếm tiền thật sự của United Mining Industry. Bàn giấy của ông ngập giấy tờ tràn cả xuống sàn, đến bàn khách cũng chất đầy. Nhờ vậy, trong lúc chờ, Munin để ý được <span class="clue" data-clue="rail">một lá thư khiếu nại của công ty đường sắt</span>, đề ngày hôm nay, nhắc tới chuyến tàu tăng cường đêm nay, và bản quy định của <span class="clue" data-clue="maids">những cô hầu phải phục tùng vô điều kiện</span>, nghe như lính đánh thuê hơn là người hầu.',
        'Boulden giật lại lá thư, bảo đó là thư riêng của ông. Tới khi Munin nhắc tên Grimm, ông mới hiểu cô là thám tử. Theo lời ông, cậu phóng viên tới hỏi chuyện sau khi đồng bạc cổ của ông bị trộm, nghe nói là do Siêu trộm lấy, và ông từ chối, chỉ có thế. Đúng lúc đó, con trai ông là Jerry chạy vào với một lá thư của Siêu trộm, báo rằng hắn sẽ ra tay ngay đêm nay. <span class="clue" data-clue="card">Lá thư trắng, dấu sáp đỏ in hình hai nét gạch chéo.</span> Mặt cậu ấm rạng rỡ như sắp được phiêu lưu, còn Boulden thì vội trấn an khách: các cô hầu ba chữ số của ông có mặt khắp ngân hàng, sẽ ở lại canh suốt đêm. Jerry xin ở lại cùng thì lại <span class="clue" data-clue="dismiss">bị cha quát về nhà</span>.',
        'Khi Munin ra ngoài, Ashley kể những gì cô thấy. Lá thư in trên báo một tuần trước mang dấu sáp hình chữ X, khớp với lá ngân hàng vừa nhận. Nhưng lá thư cảnh sát giữ làm tang vật trong <span class="clue" data-clue="file">hồ sơ về Siêu trộm</span> thì lại mang con dấu “VI”.'
      ]}
    ],
    deduction: {
      intro: 'Một ngân hàng chờ trộm, một tay đầu tư không muốn ai điều tra, và mấy con dấu sáp không khớp nhau. Munin xếp chúng lên bảng để xem ai mới là kẻ sắp ra tay đêm nay.',
      steps: [
        { q: 'Boulden đang chuẩn bị gì cho đêm nay?', uses: ['rail', 'maids', 'dismiss'], p: [
          'Đám hầu gái canh ngân hàng do Boulden tự thuê và chỉ nghe lệnh ông. Muốn đuổi theo Siêu trộm thì cần người tin được, vậy mà ông gạt cả con trai mình đi, trong khi lại bắt công ty đường sắt thêm chuyến tàu rời thành phố đêm nay. Mọi sự chuẩn bị ấy phải có một lý do thật.'
        ]},
        { q: 'Có thật là Siêu trộm?', uses: ['card', 'file'], p: [
          'Con dấu sáp không phải hình vẽ mà là số La Mã, đánh theo thứ tự những lá thư Siêu trộm đã gửi. Lá trong hồ sơ cảnh sát mang số VI, lá in trên báo tuần trước mang số X, tức là lá thứ mười, vậy lá mới ít ra cũng phải mang số XI. Đằng này nó vẫn là chữ X, bởi kẻ viết thư tưởng con dấu chỉ là hoa văn nên chép lại y nguyên. Lá thư là giả.'
        ]}
      ]
    },
    ending: { h: 'Lá thư giả danh', img: 'true',
      line: 'Kẻ trộm giả thư của Siêu trộm để đổ tội. Và vụ trộm ấy sẽ diễn ra đêm nay.',
      p: [
        'Biết vậy, Munin và Ashley thức canh gần ngân hàng. Trong lúc chờ, Munin hỏi sao câu đố bạc bị trộm lại giống vụ ngân hàng thế, có phải Ashley cố ý không, và Ashley bảo chỉ là trùng hợp. Rồi họ thấy đám hầu gái khiêng két của Ngân hàng Hoàng gia ra ngoài trong đêm. Các cô chỉ có một bổn phận là tuân lệnh, nên khi Munin chặn lại, hai bên đành đánh nhau.',
        'Thấy hầu gái thất thế, Boulden hiện ra, cuống quýt mặc cả. Ông hứa chia một nửa số tiền đêm nay, toàn tiền mặt; cảnh sát đã bị ông điều đi, đám hầu gái là người của ông, nên chuyện này chỉ hai bên biết. Munin không đáp, ông tưởng cô chê ít nên nhường luôn cả mẻ, miễn cô cứ coi như chưa thấy gì. Munin bảo cô chỉ cần một thứ, là chính ông, để giải về đồn. Lúc ấy Rex mới bước ra từ bóng tối: ông định nhắc Munin đừng để kẻ phạm tội dẻo miệng dụ dỗ, nhưng xem ra cô đã chọn đúng.',
        'Boulden tung ra con át chủ bài là Maid 8345, cô hầu bốn chữ số với một lối kiếm cổ xưa, nhưng cô cũng thua, và chịu thua. Hết đường, Boulden vẫn cãi rằng đó là tài sản của ông, ông chỉ chuyển cho một dự án ở nước ngoài. Munin liền vạch trần: dự án nào cần liên tục chở hàng Silverium, mà doanh nhân nghiêm túc nào lại ngồi chơi trong phòng khách riêng cả ngày? Lợi nhuận Boulden trả cho nhà đầu tư chỉ là tiền của người góp sau, nên chừng nào tiền mới còn đổ vào thì ảo ảnh còn đứng vững. Nhưng bong bóng nào rồi cũng vỡ, vì vậy ông bày ra chuyện Siêu trộm để ôm tiền chạy trước. Một nhà đầu tư nghe xong đòi rút vốn ngay, còn Rex tuyên bố buôn lậu hàng Silverium là trọng tội, Boulden sẽ phải trả giá.',
        'Rex thay mặt Sở Cảnh sát River cảm ơn Munin, rồi quay sang khen hai con chó săn đã cùng ông vây Boulden: giỏi lắm, Radar, Chalky, tối nay cả hai có xương. Lorin trêu rằng khiến được gã mặt đá ấy gật đầu cảm ơn thì phải là thám tử cỡ nào, và chắc từ giờ ông ta chẳng cản Munin điều tra vụ Cinderella nữa. Ông còn mang tin mới. Người đội mũ lưỡi trai là Evan King, một thám tử đang lên, nổi danh trong mấy năm Munin vắng mặt nhưng đã lâu không ai thấy, nên ông đã cho người đi tìm. Còn chiếc giày cao gót là kiểu từ mấy năm trước, làm tay hoàn toàn; cảnh sát đã tìm ra tiệm giày và đang dò sổ bán hàng.'
      ]},
    after: [
      { scene: 'Cảnh II · Trust', h: 'Hai thế giới', p: [
        'Ashley phấn chấn hẳn lên, vì kẻ lắm tiền đã bị còng, họ lại đang lần theo vị thám tử đang lên, coi như sắp nối được với vụ Cinderella. Cô hỏi tiếp theo điều tra gì. Munin bảo khoan đã, có một việc quan trọng hơn, rồi gọi xe ngựa.',
        'Trên xe, Ashley hỏi phần nào của cuộc điều tra khiến Munin bận tâm nhất, và Munin bảo là Siêu trộm. Boulden chỉ mượn danh nên hắn chắc không dính tới vụ Cinderella, nhưng một tên trộm chưa từng thất bại thì quả là thú vị, như ảo thuật vậy. Ashley chỉ biết ảo thuật qua sách, nơi thỏ chui ra từ mũ và hoa mọc ra từ hư không.',
        'Rồi Munin nói thật lòng: lúc này cô tò mò về Ashley hơn, vì Ashley có năng khiếu điều tra, lại quen việc trợ lý nhanh đến lạ. Ashley bảo mình chẳng có kinh nghiệm gì, chỉ quen việc nhà. Khi Munin hỏi có phải tay cô chai sạn vì việc tay chân không, cô gạt đi, bảo chẳng có gì đáng kể, rồi lái câu chuyện sang câu đố bạc bị trộm. Munin đưa ra một giả thuyết mới, gợi từ chính vụ Boulden, rằng két có một ngăn bí mật và người giàu chỉ giả vờ cất bạc vào két. Ashley khen hay, nhưng nếu bạc nằm trong ngăn bí mật suốt từ đầu thì vụn bạc trong két lại không có lý. Vẫn còn thiếu một bước.',
        'Im lặng một lúc, Ashley xin được nói thẳng: cô giữ kín vài chuyện là để bảo vệ chính mình, và cả Munin. Munin đáp hai người là cộng sự, phải tin nhau tuyệt đối. Ashley chỉ nói giá như gặp Munin sớm hơn thì có lẽ cô đã không là con người hiện tại, vì họ đến từ hai thế giới khác nhau. Munin hỏi tới những dải băng không bao giờ rời tay cô, và Ashley kể mình bị bỏng từ nhỏ, sẹo xấu, sợ làm người ta sợ nên quấn lại. Nghe vậy, Munin nhớ ra từ khi điều tra vụ Cinderella, Ashley chủ động hơn hẳn, và cô tự hỏi bí mật Ashley giấu có liên quan đến vụ án này không.'
      ]},
      { h: 'Một ngày ở phố Four Crowns', p: [
        'Xe dừng trước Quadric Emporium. Ashley như đang mơ, vì bạn cô từng bảo đây là nơi tuyệt nhất thế giới. Cô định đứng ngoài chờ, nhưng Munin bảo cần cô vào cùng, rồi nhờ người bán chọn những bộ đẹp nhất theo số đo của cô. Ashley chê bộ này đắt, bộ kia lòe loẹt, bộ nọ thì sợ làm bẩn nơ khi đi điều tra. Cô chỉ dừng mắt ở một bộ đã lỗi mốt từ lâu, vì nó giống thứ một người bạn của cô từng may, và Munin chọn đúng bộ ấy. Khi Ashley hỏi vì sao, Munin bảo cô đã là một trợ lý giỏi, nhưng muốn điều tra trong giới High Peers thì cũng phải ăn mặc cho ra dáng.',
        'Trong lúc Ashley thay đồ, Munin sang Hearts and Arrows chọn trang sức. Cô bỏ qua chiếc vòng ngọc trai vì tay Ashley còn quấn băng, thay vào đó chọn một món có màu hợp với cô ấy. Sau đó cô ghé Hypnos Garden, tiệm hoa ngay đối diện văn phòng, nơi cô bán hoa Bryony nhận ra và chào mừng cô về. Bryony đoán cô mua hoa đi hẹn hò, nhưng Munin chỉ bảo đây là món quà bất ngờ cho một người tốt bụng, biết cảm thông. Nghe vậy, Bryony chọn hoa trà, loài hoa của sự khiêm nhường, lý tưởng và ý chí không lay chuyển, rồi biếu không, coi như quà mừng cô trở lại.',
        'Ashley bước ra, ngượng ngùng trong bộ váy mới. Cô chưa từng nghĩ giấc mơ đến đây mua quần áo lại thành thật, nên cảm ơn Munin mãi. Rời tiệm, họ ghé hội chợ thương mại dưới chân Toroid Spine, cỗ Reactor khổng lồ hút các dòng Argent Strand. Nhà Luna vừa công khai mẫu Pegasus Silverium, tuấn mã máy có thể bay, và Munin bảo mình cũng có một con như thế; ngay bên cạnh lại là một mẫu ngựa cũ thất bại, sắp bị đem đi phá dỡ. Rồi dòng Argent dâng lên đỉnh, đàn Silverillia bừng sáng quanh Toroid Spine. Ashley ngẩn người nhìn, vì cô chưa từng biết Silverium có thể đẹp đến vậy.',
        'Ashley cảm ơn lần nữa, rồi ngập ngừng bảo rằng về câu đố bạc bị trộm, sự thật đằng sau nó là… Nhưng Munin không nghe được hết câu. Cây gậy tuột khỏi tay, cô ngã gục. Qua đôi mắt của ai đó, cô thấy một nơi tối tăm, những gã áo đen đang kéo lê từng cái xác về phía ánh lửa lò. Rồi cảnh ấy tan đi, chỉ còn cô nằm giữa một vùng ngổn ngang mảnh gương vỡ, và Hugin quỳ xuống bên cạnh. Cậu bảo kẹt trong giấc mơ của người khác là nguy hiểm. Sự thật chị tìm cũng như tấm gương vỡ này, mảnh nào cũng sắc, vươn tay quá vội sẽ tự làm mình chảy máu. Cậu sẽ đợi chị ở tận cùng sự thật.'
      ]},
      { h: 'Giấc mơ của người khác', p: [
        'Munin tỉnh dậy ở phòng khám của Firtho, nơi Ashley đưa cô tới vì gọi mãi không dậy. Điều Ashley định nói lúc nãy, giờ cô ấy lại chưa muốn nói tiếp. Munin kể đó là ác mộng, nhưng nói cho đúng thì không phải ác mộng của mình: cô đã sống lại trải nghiệm của một người khác, rối mù, không nhìn rõ được gì. Firtho đoán cơ thể cô đã nhờn thuốc ổn định và sinh tác dụng phụ, nên sẽ tìm cách. Munin bảo ngủ thế đủ rồi, và hỏi ngay về vị bác sĩ trong ảnh. Firtho đã dò ra: ông ta tên Romme, làm ca ngày ở bệnh viện tư Skea trong khu Meadow, phụ trách phẫu thuật và điều trị bệnh truyền nhiễm.',
        'Trước khi để Munin đi, Firtho giữ cô lại một mình, hỏi cô có biết gì về Ashley không: lai lịch, kinh nghiệm, vì sao muốn làm trợ lý. Đôi tay quấn băng kia khi thì bảo bị thương vì làm lụng, khi thì bảo là sẹo cũ, lại không cho ai xem. Munin đáp cô hiểu Firtho muốn nói gì, nhưng cô tin Ashley. Vậy sao phải đi tuyển trợ lý, sao không dùng người quen? Munin bèn kể từng người: Lorin bận việc cảnh sát, Grimm quá nổi tiếng, cô pha chế ở Voicepipe thì thiếu kỹ năng. Cô kể hết mọi người trừ chính người đang hỏi, và Firtho bực bội bỏ dở câu nói, đuổi cô ra ngoài. Ashley hỏi Munin đã nói gì mà cô ấy giận thế, Munin chỉ bảo Firtho vẫn vậy, rồi sẽ quen.'
      ]},
      { scene: 'Cảnh III · Gambit', h: 'Bệnh viện Skea', p: [
        'Tới bệnh viện, Ashley ôm ngực dựa vào tường. Cô bảo chắc do ăn phải thứ gì, rồi mới thú nhận mình vẫn không ưa bệnh viện. Phòng chờ chật kín. Người bệnh ở đây kể bác sĩ Romme nổi tiếng chữa cho người nghèo, ưu tiên thợ thuyền từ ngoại ô, nhưng dạo này hay biến mất, để đồng nghiệp gánh việc. Lễ tân bảo lịch hôm nay đã kín, song khi Ashley nhận mình là thợ từ nơi khác tới, cần ông giúp, thì hai người được cho lên lầu đợi.',
        'Trên lầu, họ gặp đúng người trong ảnh đang vội vã rời đi, bỏ mặc cả phòng chờ lẫn cô y tá chạy theo bên cạnh. Vừa thấy Ashley, ông ta hoảng hốt bỏ chạy. Ashley trong người không khỏe nên bảo Munin cứ đuổi theo. Munin tìm thấy Romme trong văn phòng, mặt tái mét, đang cuống cuồng gom đồ quý như sắp bỏ trốn. Trên bàn ông có một tấm ảnh chụp căn nhà cũ, ô cửa sổ thứ ba ở giữa được khoanh tròn, cùng cuốn sổ ghi các lần khám tại nhà cho United Momentum Works.',
        'Romme giãy khỏi tay Munin, kêu rằng người đàn bà đi giày cao gót đang săn ông, ả sẽ giết hết bọn họ, nên ông phải tới chỗ trú ẩn ở Bridgehead ngay. Munin trấn an rằng mình là thám tử, ông sẽ an toàn, nhưng Romme vẫn lắng tai, khăng khăng tiếng giày cao gót đang tới gần. Đúng lúc ấy Ashley xuất hiện ở cửa. Romme chỉ tay vào cô, lắp bắp “Cô… cô…”, và chưa kịp nói hết thì một phát súng đã bắn trúng ông. Munin kéo Ashley nấp sau ghế dài, trong khi đám sát thủ ập vào.',
        'Munin vừa chống đỡ vừa len qua những lối hẹp ra tới ngoài phố, nơi Red Rose xuất hiện đúng lúc, hạ gọn cả bọn giữa một cơn mưa cánh hoa. Xong cả rồi, cô ta bảo, Thám tử khiến mình bận rộn quá. Khi Ashley chạy tới hỏi Munin có sao không, Red Rose quay sang nói với Ashley rằng giúp nhiều lần như thế rồi, chẳng phải đã đến lúc chính thức hợp tác sao, rồi vẫy tay đi mất. Munin hỏi có phải Ashley dẫn cô ta tới. Ashley bảo đã báo cảnh sát nhưng sợ họ tới không kịp, nên… Nhưng nếu hai người chưa từng nói chuyện, sao Ashley biết đường tìm cô ta? Ashley im lặng. Cảnh sát tới phong tỏa khu vực, Munin báo có người bị thương nặng trên lầu hai, rồi hẹn Lorin, người đang cần gặp cô gấp, ở văn phòng.',
        'Trên đường về, Munin choáng váng. Cô hỏi có phải Ashley quen Red Rose từ trước và đã nhờ cô ta tới giúp, nhưng Ashley chỉ xin lỗi, không muốn trả lời. Munin đề nghị đưa cô tới chỗ Firtho, cô cũng từ chối, và lần này cô nói lý do. Cô có một người bạn nhà nghèo, ốm nặng, nghe nói có bác sĩ chịu chữa miễn phí nên tìm đến, rồi không bao giờ trở về. Một bác sĩ chịu chữa cho người nghèo thì giống Romme lắm. Munin nhắc rằng Romme đã chỉ thẳng vào Ashley khi cô xuất hiện, và ông cứ khăng khăng nghe thấy tiếng giày cao gót, trong khi Ashley đi giày đế bằng. Ashley run lên, không trả lời.'
      ]},
      { h: 'Chiếc giày không vừa', p: [
        'Ở văn phòng, Alf đang lo sốt vó, còn Lorin thì báo Romme đã chết. Phần lớn sát thủ trốn thoát, khám xác những kẻ ở lại cũng chẳng được gì, nhưng ông có tin khác về người đàn bà đi giày cao gót. Theo lời một nhân viên tiệm giày, người phụ nữ mua đôi giày ấy có mái tóc xanh dày, như tóc Ashley. Sau khi người đó đi, một gã mặc vest, đi giày da tới hỏi tung tích cô ta, đúng kiểu trang phục của đám sát thủ đã giết Romme. Từ đó Lorin kết luận vụ ở bệnh viện là do Ashley dàn dựng để bịt miệng Romme.',
        'Munin phản bác. Nếu Ashley là chủ đôi giày và là kẻ chủ mưu, sao đám sát thủ lại phải đi hỏi tung tích cô? Chúng còn tấn công cô ở bệnh viện, khiến cô suýt mất mạng. Là chủ mưu thì cứ để sát thủ làm việc, cần gì quay lại báo cho Munin rồi tự đặt mình vào nguy hiểm? Lời Romme cũng khó mà tin, vì ông chờ người đàn bà giày cao gót tới giết từ lâu, vậy mà lại chết dưới tay một nhóm cũng đang truy tìm cô ta. Có quá nhiều mâu thuẫn.',
        'Lorin tạm chấp nhận, nhưng ông quay sang hỏi thẳng Ashley là ai, bởi ông đã tới ngôi trường ghi trong giấy giới thiệu và ở đó không có tên cô. Ashley nhận đã nói dối về học vấn, song cô thật lòng muốn làm trợ lý. Lorin chưa buông tha. Hôm ấy Ashley bảo trượt chân làm hài cốt và ảnh rơi xuống nước, trong khi ông đang ở lầu một và thấy rõ chỗ cô ngã bằng phẳng. Có phải cô mới là người đã giết người đàn ông trong cái xác cháy, sợ Thám tử nhận ra danh tính nên hủy chứng cứ, rồi giấu thân phận, xin làm trợ lý để ở gần Thám tử? Ông đòi bắt Ashley ngay.',
        'Munin nhắc Lorin nguyên tắc thẩm vấn: nhân chứng chỉ nói hết sự thật khi thấy an toàn, còn giọng buộc tội chỉ khiến người ta nói dối. Dù vậy, những điều Lorin nói thì cô cũng đã nghĩ tới. Ở bệnh viện, cô bảo Ashley báo cảnh sát mà Red Rose lại tới trước, dù cô chưa từng thấy Ashley có cách liên lạc với cô ta. Ngày Grimm biến mất, Ashley đến trễ, trong khi buổi phỏng vấn cô tới sớm và còn dọn dẹp văn phòng; nếu cô giúp Grimm rồi gặp rắc rối với gã côn đồ thì mọi thứ đều có lời giải. Munin hỏi không phải vì nghi ngờ, mà vì muốn cùng nhau làm việc. Ashley đáp chính Thám tử đã dạy cô nguyên tắc suy đoán vô tội: nghi ngờ không phải bằng chứng, và cô không có nghĩa vụ phải tự chứng minh mình trong sạch.',
        'Thấy Lorin vẫn không chịu, Munin đưa ra một cách thử. Gã côn đồ không nhận ra Ashley dù cô có mặt lúc thẩm vấn, vì gã bảo trời quá tối. Quần áo sang trọng thì không có bằng chứng, mà tiệm may lại ở khắp nơi. Vậy chỉ còn chiếc giày, cỡ hiếm và đóng riêng theo số đo chân. Như trong chuyện Cinderella, nếu nó vừa thì Ashley chính là người phụ nữ bí ẩn. Ashley ngập ngừng, rồi xỏ chân vào. Chiếc giày không vừa, nó quá nhỏ.',
        'Lorin bối rối, không hiểu mình sai ở đâu. Nhưng thay vì nhẹ nhõm, Ashley lại xin thôi làm trợ lý. Cô bảo Chánh thanh tra không sai, cô là người nguy hiểm, còn nhiều điều đã giấu mà chưa thể nói, nên Munin nên tránh xa cô. Thời gian thử việc đã hết, và cô không đạt. Munin hỏi cô sẽ đi đâu, cô chỉ đáp sẽ tới những nơi cô nên đến, và từ giờ hai người nên tự bước đường riêng. Càng biết nhiều càng nguy hiểm, nên cô khuyên Munin dừng điều tra; còn câu đố thì lúc nào rảnh hãy nghĩ thêm. Nói rồi cô đi, khuất hẳn.',
        'Lorin xin lỗi, bảo có lẽ ông đã sai ngay từ khi giục Munin tìm trợ lý. Vụ này lớn hơn ông tưởng, nên ông rút lại yêu cầu điều tra. Munin bảo ông cứ rút, nhưng cô sẽ theo tới cùng, dù chỉ cho riêng mình. Lorin tính cho người bám theo Ashley, cô cũng gạt đi, vì Ashley nhạy bén, biết bị theo thì sẽ giấu kỹ hơn. Lối vào duy nhất còn lại là Red Rose, người phụ nữ kỳ lạ mà Ashley từng nhờ được ra tay giúp. Trong tay Munin đang có tấm thiệp mời tới vũ hội ở khu Boutique, lời gợi ý của một người cung cấp tin bí ẩn, và cô nghĩ đã đến lúc làm rõ chuyện với cô ta.'
      ]}
    ],
    clues: [
      { k: 'rail', vn: 'Thư khiếu nại của công ty đường sắt', en: 'Complaint Letter Against The Railway Company', d: 'Lá thư khiếu nại gay gắt nằm lẫn trong giấy tờ trên bàn Boulden. Công nhân kiệt sức vì liên tục bị thêm ca, nghiệp đoàn gửi lời kêu cứu tới đúng người đang quất roi. Thư cũng nhắc một chuyến tàu tăng cường rời thành phố đêm nay.' },
      { k: 'maids', vn: 'Những cô hầu có vũ khí', en: 'Armed Maids', d: 'Boulden thuê một đội hầu gái giỏi giang của MISS, được huấn luyện để giết và tuyệt đối nghe lệnh ông.' },
      { k: 'dismiss', vn: 'Đuổi người không phận sự', en: 'Removal of Unauthorised Personnel', d: 'Boulden cho các cô hầu canh ngân hàng suốt đêm và đuổi mọi người không phận sự. Đến con trai ông, cậu Jerry, xin ở lại canh cũng bị quát đuổi về.' },
      { k: 'card', vn: 'Thư báo trước của Siêu trộm', en: 'Rogue\'s Calling Card', d: 'Lá thư của Siêu trộm báo sẽ trộm Ngân hàng Hoàng gia đêm nay, dấu sáp in chữ X. Xem kỹ thì phong bì và nét chữ giống hệt lá in trên báo.' },
      { k: 'file', vn: 'Hồ sơ về Siêu trộm', en: 'Rogue Case File', d: 'Hồ sơ của Sở Cảnh sát về Siêu trộm Picatrix: kẻ thích phô diễn, chưa từng ra tay mà không báo trước. Dấu sáp trên những lá thư lưu trong hồ sơ in số “VI”.' }
    ]
  },
  {
    id: 'case-of-the-rising-detectives-death',
    code: 1005,
    act: 4, scenes: 'Cảnh I–IV',
    title: 'Cái chết của thám tử đang lên',
    orig: 'Case of the Rising Detective\'s Death',
    place: 'Khu Bridgehead · Silvernia',
    board: A + 'boards/board-1005.webp',
    lqip: A + 'boards/board-1005-lqip.webp',
    cloth: '#22141b', foil: '#eed8de', accent: '#d47c8e',
    deck: 'Căn phòng bí mật của một thám tử nổi danh, bỏ không cả tuần, bụi đã phủ. Mùi tử khí vẫn chưa tan.',
    brief: 'Lời Red Rose dẫn Munin tới khu Bridgehead, nơi Ashley và cô ta gặp nhau lần đầu. Trên tầng bốn một tòa văn phòng cũ, Munin tìm thấy văn phòng bí mật của Evan King, vị thám tử đang lên đã biến mất, cùng dấu vết của một cuộc ẩu đả đẫm máu.',
    story: [
      { scene: 'Cảnh I · Informant', h: 'Vũ hội đêm hạ chí', p: [
        'Tấm thiệp mời dẫn Munin tới vũ hội đêm hạ chí, Midsummer Night’s Ballroom, nơi giới quyền quý của Silvernia tụ về. Red Rose vừa ở đây nên chắc chưa đi xa, và Munin vừa đi dọc phòng khiêu vũ vừa dỏng tai nghe. Hai phu nhân đang hả hê vì những kẻ mới phất lục đục với nhau, chỉ chờ cổ phiếu của họ sụt giá để vào gom. Một cặp nam nữ bàn cách moi gia tài của một gã quý tộc góa vợ, thấy bị nhìn thì im bặt, và Munin ghi nhớ để cảnh báo nạn nhân sau. Gần đó, một người phụ nữ say khướt hỏi người tình có còn nhớ điệu nhạc của lần đầu họ khiêu vũ.',
        'Nghe lén từng người một thì chẳng bao giờ xong, mà Red Rose đâu phải người chịu ngồi yên chờ được tìm thấy. Nhưng câu nói về khúc nhạc lại gợi cho Munin một ý, đúng lúc người nghệ sĩ dương cầm vừa đánh sai một nốt. Anh ta đã chơi cả buổi tối, ngón tay tê dại mà người thay ca vẫn chưa tới, nên Munin đề nghị ngồi thay vài bài. Cô không chơi nổi suốt buổi như anh, nhưng vài khúc quen thì không thành vấn đề.',
        'Quả nhiên tiếng đàn vừa vang lên thì Red Rose bước tới, bảo rằng một khúc nhạc mê hoặc thế này mà không khiêu vũ thì đúng là có tội. Munin hỏi đêm nay cô ta là ai, ứng viên, sát thủ hay viện binh phút chót. Red Rose bảo đừng làm hỏng khoảnh khắc này, vì điều Munin nên bận tâm là điệu nhảy của họ sẽ kết thúc ra sao.'
      ]},
      { h: 'Bông hồng đỏ', p: [
        'Nhảy xong, Red Rose bảo cô ta vui rồi nên Munin xứng được thưởng: muốn hỏi gì thì cứ hỏi, trước khi nhịp tim họ dịu lại. Munin hỏi người phụ nữ nhiều gương mặt này thật ra là ai, và được đáp rằng tất cả đều là cô ta, hoặc chẳng cái nào cả. Munin bèn đoán đây là một quý tộc có địa vị và thế lực, vì dáng điệu, y phục và thái độ trịch thượng ấy, lại làm gì tùy thích giữa một phòng đầy kẻ quyền thế mà chẳng ai dám ho he. Có lời đồn Nhà Flora ban cho thành viên những danh hiệu mang tên hoa, như Red Rose; hiếm gia tộc nào dung nạp một người liều lĩnh và buông thả như cô ta, nhưng Flora thì có thể. Red Rose bật cười, bảo vẻ nghiêm nghị trong mắt Munin khi trình bày làm cô ta nhớ tới một điều. Không, cô ta chẳng ghét người nghiêm túc, trái lại còn thấy họ dễ thương.',
        'Munin hỏi về Ashley. Red Rose chẳng biết gì về lai lịch cô bé, vì với cô ta thân phận chỉ là công cụ, dùng khi tiện, nhưng cô ta kể lần đầu họ gặp nhau. Đó là một đêm mưa. Một cô gái ướt sũng, người dính máu, rõ ràng lần đầu tay nhuốm máu nên còn vụng về, bị lũ côn đồ đầu ngõ định lôi đi, và Red Rose đã ra tay trước. Cô gái không sợ, còn nhận ra cô ta là kẻ giết người, rồi hỏi cô ta có giúp mình giết một người được không, một người quan trọng, dính tới United Mining Industry. Red Rose bảo làm được, nhưng không rẻ. Cô gái chẳng có tiền, chỉ hứa sẽ trả bằng bất cứ thứ gì, mà Red Rose thì không lấy tiền của người cùng đường, cũng không tin lời hứa của họ. Vì vậy cô ta dặn khi nào có tiền, hay muốn theo nghề này, thì hãy tới đây tìm.',
        'Ashley có quay lại, nhưng từ chối lời mời gia nhập. Cô dành dụm được một ít, không đủ cho một vụ lớn nhưng đủ cho vài việc lặt vặt: bắt một người thư ký vô danh, hay tới cứu một thám tử nào đó khi cần. Vì sao thì Red Rose không hỏi, bởi trong nghề của cô ta, tò mò là chết. Họ gặp nhau ba lần cả thảy, hai lần ở đây, còn lần đầu là ở Bridgehead. Và chính Ashley đã dặn, nếu có ngày Thám tử tới hỏi về cô thì hãy kể hết.',
        'Munin ngẫm lại câu chuyện. Giữa trận mưa lớn mà vết máu trên người cô gái còn rõ, nghĩa là chuyện đổ máu xảy ra rất gần, và cô nhớ tới lời hoảng loạn của Romme trước khi chết, rằng ông phải tới chỗ trú ẩn ở Bridgehead. Red Rose trao cho cô một chiếc chìa khóa vạn năng chỉ dùng được một lần, coi như phần thưởng cho điệu nhảy, kèm lời cảnh báo rằng không phải ai cũng chỉ muốn lấy đầu Thám tử; nước ở đây sâu, và dòng chảy chỉ càng sâu thêm. Dù Ashley có ý gì, cô bé cũng thật lòng quan tâm tới Munin, nên đừng làm cô bé thất vọng. Munin cảm ơn, còn Red Rose bảo đây là một khoản đầu tư, vì biết đâu có ngày cô ta lại cần Munin giúp.'
      ]},
      { scene: 'Cảnh II · Lion’s Den', h: 'Khu Bridgehead', p: [
        'Munin không rành Bridgehead, mà lùng một chỗ trú ẩn trong cả khu chỉ với một tấm ảnh thì quá lâu. Nhưng cô nhớ phía đông có một tháp đồng hồ, đứng trên đó sẽ nhìn được khắp nơi, và ba năm rồi khu này cũng chẳng thay đổi mấy.',
        'Dọc đường, cô gặp một nhóm côn đồ đang đòi tiền bảo kê một người phụ nữ bán hàng rong. Chồng chị gặp tai nạn ở xưởng, không tự dậy nổi khỏi giường, nên chị xin khất vài ngày. Chị vừa qua buổi phỏng vấn ở UVW, ngày làm xưởng, tối bán hàng, thế nào cũng trả đủ. Chúng không nghe mà hất đổ hàng của chị, và Munin đành ra tay dẹp cả bọn. Người phụ nữ cảm ơn rối rít, bảo có việc mới rồi thì chị sẽ dời chỗ bán ra ngoại ô, rồi hỏi một quý cô như Munin tới Bridgehead làm gì. Nghe nói cô cần lên tháp Hobble, chị cho biết tháp đã bỏ không nhiều năm, nhưng cô hỏi đúng người, vì chị quen ông Phil, người gác cũ. Nhờ chị chỉ cho một lối tắt, Munin tìm được thiết bị đưa người lên đỉnh ở phía sau tháp.',
        'Từ trên cao, Munin khoanh vùng dần. Phía nam là xưởng máy, không cần tìm. Có một con phố buôn bán nhỏ kẹp giữa hai trục đường chính, phía bắc lại là đầu mối giao thông, người qua lại đông; nếu phải lập chỗ trú ẩn ở Bridgehead thì cô cũng chọn đây, vì lỡ bị phát hiện vẫn dễ cắt đuôi trong đám đông. Trong khu ấy, những dãy tiệm thấp tầng không khớp với ảnh, có chỗ thì thoáng quá, có chỗ lại sát bãi rác, nơi một bác sĩ ăn mặc chỉn chu sẽ lộ ngay. Cuối cùng cô thấy một tòa văn phòng có tầm nhìn tốt, đủ gần chỗ đông người, lại có giàn giáo bên ngoài làm lối thoát nếu bị vây. Tầng bốn, ô cửa sổ thứ ba, đúng như tấm ảnh Romme khoanh tròn.'
      ]},
      { h: 'Văn phòng bí mật', p: [
        'Trên tầng bốn có ba căn. Căn đầu có gậy chống, giày phụ nữ và mùi súp hầm, chắc là nhà một bà cụ, nên Munin để yên. Căn thứ hai tay nắm phủ bụi dày, hộp thư không có hóa đơn, hẳn bỏ không đã lâu. Chỉ căn còn lại là tay nắm phủ một lớp bụi mỏng, trước cửa đầy dấu giày cả nam lẫn nữ, chứng tỏ nhiều người ra vào. Dưới chân cửa còn có một mẩu giấy mà chủ nhà kẹp vào bản lề, cửa mở là giấy rơi, để biết có kẻ đột nhập. Đó là một người cẩn thận, nhưng chiếc chìa khóa của Red Rose vẫn mở được cửa.',
        'Bên trong, mùi tù đọng nặng nề. Tường dán kín những mẩu báo về một thám tử trẻ phá vụ án cũ, một người hùng chiến đấu dù tay bị thương, và gương mặt trong ảnh chính là người đội mũ lưỡi trai trong sổ của Grimm. Munin chưa từng nghĩ chỗ trú ẩn của Romme lại là căn cứ bí mật của vị thám tử đang lên, vậy thì hai người không chỉ quen biết sơ sơ. Cô thầm chào ông Evan King, rồi lấy tư cách đồng nghiệp mà xin phép xem qua văn phòng ông. Giờ thì ông chẳng phản đối được nữa.',
        'Trên tường là <span class="clue" data-clue="board">một tấm bảng chứng cứ</span> rối rắm, đề chữ “Cinderella”, tức là họ đang điều tra cùng một vụ. Bảng gắn những tấm ảnh phụ nữ mặc đồ thợ trước một xưởng máy bỏ hoang, phần lớn bị gạch chéo, chú thích rằng hài cốt đã xử lý, người nhà đã bịt miệng. Vài tấm ghi “Bỏ trốn”, rồi bị sửa thành “Thiêu hủy, xóa danh tính”. Chỉ một tấm ở cuối bảng khác hẳn, vì nó cho thấy <span class="clue" data-clue="photo">một gương mặt cháy đen</span>, kèm dòng chú thích “Bỏ trốn; có lẽ đã chết cháy; không tìm thấy xác”. Nhìn cả tấm bảng, Munin hiểu vụ mà King nhận là một việc hoàn toàn khác với việc của cô.',
        'Trên bàn có một lá thư bác sĩ Romme gửi King. Romme viết rằng có người đang theo dõi ông, chắc chắn là người đàn bà đi giày cao gót, và ông không hiểu sao cô ta không buông tha, dù ông đã cắt đứt với Vorch rồi. King cũng nên coi chừng, vì cô ta sẽ không để ai trong hai người sống. Thư trả lời của King thì chưa từng được gửi đi. Theo ông, Romme chỉ làm việc quá sức nên sinh hoang tưởng, bởi đám thợ đã được xử lý xong, mà nữ công nhân nào lại đi giày cao gót; nhưng nếu vẫn không yên thì cứ tới văn phòng này lánh một thời gian.',
        'Nữ công nhân đi giày cao gót? Munin tự hỏi phải chăng người phụ nữ quý phái bí ẩn kia chỉ là cải trang. Dù sao, kẻ giết Romme chắc chắn không phải người ấy, nên vẫn còn phải tìm xem ai đã sai đám sát thủ mặc vest. Cô nhìn sang bữa ăn bỏ dở trên bàn: chiếc bánh kẹp mốc nhiều hơn bánh mà mới cắn một miếng, cốc cà phê chỉ còn cặn, để đây ít nhất đã một tuần. Người tới lần ấy hẳn là một vị khách không ai ngờ.',
        'Chủ nhà còn có một chiếc két sắt. <span class="clue" data-clue="safe">Trong két</span> là những lá thư đóng dấu UVW, hai bên mặc cả qua lại về giá của những thông tin nhạy cảm, và lá thư cuối kẹp một tấm séc Ngân hàng Hoàng gia với số tiền lớn. Cả séc lẫn thư đều đứng tên United Momentum Works.',
        'Đến lúc này Munin mới nhìn kỹ căn phòng. <span class="clue" data-clue="fight">Đồ đạc xô lệch, tường và đồ gỗ đầy vết cào</span>, cho thấy ở đây đã có một trận vật lộn dữ dội. Một người bị xô vào tường, đầu đập mạnh, và xét theo chiều cao thì đó không phải Evan, mà là người Evan đã định bóp cổ. Nhưng rồi <span class="clue" data-clue="blood">một vệt máu lớn hình rẻ quạt</span> loang trên sàn, hình dạng và độ lớn của nó cho biết động mạch cảnh của Evan đã bị đâm đứt. Hung khí nằm dưới gầm tủ, là <span class="clue" data-clue="dagger">một con dao găm dính máu</span> đã khô từ lâu, bị vứt lại mà không ai động tới. Trên chuôi khắc chữ EK, giống hệt con dao Evan King vẫn mang trong ảnh báo.'
      ]}
    ],
    deduction: {
      intro: 'Một căn phòng phủ bụi cả tuần, một tấm bảng gạch chéo những gương mặt phụ nữ, một vết máu hình rẻ quạt. Munin xếp chúng lên bảng để dựng lại điều đã xảy ra với chủ nhân căn phòng.',
      steps: [
        { q: 'Đây là hiện trường một vụ giết người, nơi vị thám tử đang lên từng dùng làm văn phòng bí mật. Ông ta đã chết thế nào?', uses: ['blood', 'dagger', 'fight'], p: [
          'Evan King bị giết trong một trận vật lộn dữ dội. Tay ông từng bị thương, nên bị một người nhỏ con hơn tước vũ khí là điều có thể. Kẻ kia giật được dao găm của ông, đâm đứt động mạch cảnh, và ông chết vì mất máu. Nhưng chính Evan ra tay trước, còn người kia chống trả rồi hoảng loạn bỏ chạy, chẳng kịp lau hung khí. Vì vậy đây không phải một vụ mưu sát, mà là tự vệ dẫn tới chết người.'
        ]},
        { q: 'Ở Silvernia, một thám tử chuyên nghiệp bị giết là chuyện hiếm. Điều gì khiến kẻ kia ra tay với chính vị thám tử đang lên này?', uses: ['board', 'safe'], p: [
          'Evan King đã bắt tay với UVW, giúp họ dọn sạch những đầu mối còn sót lại để đổi lấy những khoản thù lao hậu hĩnh. Phần việc của ông trong vụ Cinderella là săn lùng những nữ công nhân bỏ trốn. Vụ làm ăn ấy đem lại giàu sang, và cả mối nguy chết người, nên khi nó lộ ra thì động cơ giết ông cũng rõ.'
        ]},
        { q: 'Vậy ai đã giết ông ta?', uses: ['photo'], p: [
          'Hầu hết những người trên tấm bảng đã được xác nhận là chết. Chỉ người trong tấm ảnh cháy được ghi là bỏ trốn, không tìm thấy xác, nên người nữ công nhân mất tích ấy rất có thể chính là kẻ đã giết Evan King.'
        ]}
      ]
    },
    ending: { h: 'Người duy nhất bỏ trốn', img: 'true',
      line: 'Evan King chết trong văn phòng bí mật của chính mình, dưới lưỡi dao của chính mình.',
      p: [
        'Căn phòng đặc mùi tử khí, dấu hiệu chắc chắn của một vụ giết người, và nạn nhân hẳn là vị thám tử đang lên mà Munin vẫn đi tìm. Một ngày nọ, ông có một vị khách không mời. Chính ông ra tay trước, còn người kia, trong lúc giằng co, đã lỡ tay giết ông rồi bỏ chạy.',
        'Tấm ảnh duy nhất có thể nói kẻ ấy là ai thì đã cháy sém, không nhìn ra mặt, khiến Munin tự hỏi đó có phải là cố ý, và người trong ảnh gắn với vụ Cinderella tới mức nào. Thi thể của Evan cũng không thấy đâu. Nhưng cô nhớ ra một điều: bộ hài cốt trong màn chết giả của Grimm có đinh phẫu thuật ở khớp khuỷu tay, mà Evan King thì từng nổi tiếng vì chiến đấu với cánh tay bị thương.',
        'Như vậy, cả ba người trong ảnh giờ đã có tên. Người giàu có là nhà đầu tư Daniel Boulden, thân thiết với Vorch của UVW, kẻ dùng công ty đường sắt buôn lậu đồng bạc cổ rồi đổ tội cho Siêu trộm. Người thứ hai là bác sĩ Romme của bệnh viện Skea, thường khám tại nhà cho UVW, bị sát thủ truy đuổi tới chết. Người thứ ba là Evan King, ăn lương UVW để săn những nữ công nhân bỏ trốn, và cuối cùng chết dưới tay một người trong số họ. Sợi chỉ nối họ lại đã rõ, vì mọi manh mối đều dẫn về United Momentum Works.'
      ]},
    after: [
      { h: 'Ông chủ xưởng', p: [
        'Munin còn đang nghĩ thì có tiếng người ở cửa. Vorch bước vào, tươi cười bảo hình như hai bên có chút hiểu lầm, rồi hỏi sao cô tìm được chỗ này. Munin hỏi lại đúng câu ấy. Vorch than Boulden làm bao người mất trắng, ông từng giao du với hắn nên bị kéo vào; chỉ vì giúp một người bạn cũ mà giờ ông phải chạy vạy gỡ tiếng xấu, và cực nhọc lắm mới moi được địa chỉ này từ thư từ của Boulden. Ông hỏi cô có tìm được gì không. Munin bảo không có gì.',
        'Vorch biết rõ Munin là ai. Hôm ở Ngân hàng Hoàng gia ông tưởng cô chỉ là một quý tộc muốn đầu tư, nào ngờ là vị thám tử được nữ hoàng vinh danh, người đã tống Boulden vào tù. Munin hỏi gì ông cũng trả lời trơn tru. Công ty vận tải của Boulden chở hàng cho xưởng ông từ lâu. Romme thì được ông thuê làm ở phòng y tế của xưởng, tay nghề giỏi, khám cho thợ khi họ đau đầu sốt nhẹ, nên nghe tin ông ấy chết, Vorch tỏ ra tiếc thương. Còn chủ căn phòng này là Evan King, một thám tử mấy năm nay nổi tiếng. Giới làm ăn vốn đục, có vài người bạn thám tử thì đỡ bị bôi nhọ, mà dạo này lại có tin đồn vô căn cứ khiến cấp trên ở UMI lo, nên ông nhờ King dò nguồn.',
        'Munin nói thẳng rằng cô giỏi hơn Evan King nhiều. Dù là tin đồn gì, chỉ cần được tới xưởng, cô bảo đảm tìm đủ chứng cứ để nó tự sụp. Vorch hiểu ý, mừng rỡ hứa hậu tạ khi thanh danh của ông được rửa sạch. Cũng đúng dịp ngày mai xưởng mở cửa đón khách, vì UMI coi đây là xưởng kiểu mẫu, đối tác các xưởng khác và cấp trên UMI đều tới. Xưởng ở ngoại ô, nên ông sẽ cho xe ngựa đợi sẵn trước nhà Munin từ sáng sớm.',
        'Cùng lúc ấy, ở một con hẻm tối, Ashley tựa vào con ngựa máy của mình, trên mặt có vết máu. Cô thì thầm với nó rằng nửa đêm sắp điểm rồi, khi chuông điểm, giấc mơ đẹp này sẽ tan chăng? Nhưng cô chưa xong việc, và cô muốn ở lại trong giấc mơ thêm một chút nữa. Ngươi sẽ ở bên ta tới cùng, phải không?'
      ]},
      { scene: 'Cảnh III · All Aboard', h: 'Xưởng kiểu mẫu', p: [
        'Hôm sau, cổng xưởng kiểm tra gắt hơn thường lệ. Người ta xì xào rằng hàm lượng Silverium trong thành phẩm không khớp với nguyên liệu, nên tổng công ty phái người xuống kiểm tra. Trưởng ban an ninh UVW nhận ra Munin nhưng không cho vào, vì ai vào cũng phải đăng ký hồ sơ, còn khách của ông Vorch thì đợi ông rảnh sẽ được đích thân đón. Munin tranh thủ đi quanh bên ngoài.',
        'Trên chiếc ghế ven đường, một người phụ nữ tóc sáng, mặc vest xám, tự nhận là thư ký, bắt chuyện với Munin như tình cờ. Theo lời cô ta, UVW hoạt động mười lăm năm, hội đồng quản trị UMI đổi ba lần mà tầng trên của UVW không hề suy chuyển, và nhiều việc ở đây đến người của tổng công ty cũng không hay. Munin hỏi vụ trộm Silverium có thật không, cô ta chỉ bảo tò mò là thứ nguy hiểm. Nhưng cô ta đã thấy Munin đi vòng quanh, chú ý tới máy soi an ninh và băng chuyền phân loại, nên đoán cô là thám tử tư, rồi ngỏ lời: nếu Munin chia sẻ kết quả điều tra, cô ta sẽ trả hậu, kèm cả tình bạn. Munin cứ suy nghĩ đi.',
        'Rồi Vorch tới, xin lỗi vì để khách đợi và tự dẫn Munin đi xem. Mọi thứ bằng Silverium phải để lại trước khi vào, nếu không chuông sẽ réo, vì hệ thống soi chạy suốt ngày đêm, đến ông cũng không được miễn. Ông khoe dây chuyền thế hệ thứ năm, át chủ bài của nhà sản xuất lớn nhất Silvernia. Khâu nào cũng có thiết bị lọc, thợ mới được đào tạo và khám sức khỏe miễn phí, còn thành phẩm thì vào kho, cửa xuất chỉ mở khi có người của tổng công ty. Đang nói dở, ông bị gọi đi có việc.',
        'Nhờ vậy Munin gặp lại người phụ nữ bán hàng rong, nay là thợ dây chuyền, ngày làm đầu tiên. Chị giới thiệu Emily, hàng xóm cũ, một cô gái hiền, làm ở đây chừng nửa năm. Emily lảng tránh, mắt đảo liên hồi, hẳn đang giấu điều gì. Munin còn để ý cô đeo huy hiệu tổ trưởng, nghĩa là đã làm ở đây lâu hơn thế, và một bên tay áo kéo xuống che kín cả cánh tay. Cô vừa hỏi tay Emily bị sao thì Vorch quay lại, quát Emily vô lễ với khách, cắt lương tuần này rồi đẩy cô sang ca đêm. Munin phải nhận chính mình làm cô khó xử, Vorch mới tha, và chỉ lần này thôi.',
        'Trên đường tiễn khách, Munin nhắc tin đồn trộm Silverium. Vorch bảo chỉ là đồn nhảm, vì an ninh chặt thế thì thợ không làm nổi. Munin đùa rằng trừ phi kẻ trộm không phải thợ, mà là người quản lý. Vorch cười, nhắc lại hệ thống soi do tổng công ty điều khiển, đến tổng giám đốc cũng phải quẹt thẻ qua cổng. Nhưng khi hiểu Munin không tới để nhận tiền bịt miệng, ông mất kiên nhẫn ngay, và chính điều đó cho cô biết xưởng này chôn giấu bí mật. Lần tới quay lại, cô sẽ không đi tham quan nữa.'
      ]},
      { h: 'Đường hàng hóa', p: [
        'Về gặp Lorin, Munin kể rằng thợ trong xưởng gần như toàn người mới, còn người lâu năm duy nhất cô gặp thì có vết bỏng trên tay, có thể bị ngược đãi, nên bằng chứng hẳn nằm trong khu cấm phía sau chỗ xử lý phế liệu. Khó ở chỗ làm sao vào được đó. Cô không có thẻ nhân viên UMI, bảo vệ đã nhớ mặt, mà có lọt vào cũng không mang được vũ khí hay Reactor vào một xưởng đầy rô bốt chiến đấu. Rồi Munin nghĩ ra: người không vào được thì đi theo đường hàng hóa. Alf góp công, được giao đi mua đồ. Đợi đêm xuống, khi an ninh lỏng một chút, Munin chui vào xưởng giữa những thùng hàng.',
        'Bên trong, cô nghe đám gác càu nhàu rằng có một công nhân ngất ở lầu một, lại là Emily, cô gái ngoan nhất bọn, gánh cả gia đình nên không dám hé răng. Theo chúng, ai vào phòng y tế ra cũng ốm hơn, nhưng sống hay chết thì cô vẫn là của UVW. Munin bám theo, và ghé qua văn phòng của Vorch. Ở đó có một lá thư dang dở gửi một “ngài” nào đó mà cô không đoán ra là ai, tờ duyệt lập phòng y tế đề ngày hai năm trước, khi Vorch hẳn đã liên lạc với Romme, và hồ sơ sản xuất. Theo hồ sơ, từ khi Vorch tiếp quản xưởng năm năm trước, cỗ Reactor khổng lồ đã đẩy độ tinh khiết của Silverium lên chín mươi mốt phần trăm. Đó là cấp quân dụng, bị lệnh hoàng gia cấm, đem bán ở chợ đen ngoài tường thành Silvernia thì giá cắt cổ. Linh kiện của cỗ máy ấy, Munin dám chắc đã gặp ở vụ Cinderella. Xưởng này là địa ngục.',
        'Nhưng Vorch không nói dối về hệ thống an ninh suốt ngày đêm, vậy Silverium bị trộm đã ra ngoài bằng đường nào? Munin chưa kịp nghĩ ra thì bị phát hiện, rô bốt và đám gác vây lại. Giữa trận, một người phụ nữ tóc đen, mắt đỏ, thân thể bằng máy với tay chân là những lưỡi kiếm, nhảy vào đánh cùng cô. Hạ xong hai cỗ máy gác, cô ta bảo mình đã không tin nhầm người, rồi hỏi mới gặp nhau chưa đầy một ngày mà Munin đã quên rồi sao. Munin sững ra: là người thư ký ở chiếc ghế ven đường, chỉ là trông khác hẳn. Người phụ nữ bảo giờ không phải lúc bàn chuyện ấy. Cô ta đã tắt chuông báo động, nhưng không được lâu, bảo vệ sẽ sớm biết có chuyện, nên Munin hãy điều tra cho xong trước khi chúng kéo tới.',
        'Munin vào phòng y tế. Căn phòng quen lạ lùng, vì cô đã thấy cánh cửa kia trong một ảo ảnh. Ở đây có những bộ vest giống hệt của đám sát thủ ở bệnh viện Skea, vậy chính chúng làm mọi việc bẩn của xưởng. Trên người một tên tay sai có tờ vận đơn cho biết hàng được bốc ở bến cảng Bridgehead, tức là Boulden đã vào tù mà công ty đường sắt của ông vẫn chở hàng cho xưởng. Những lọ thuốc thì dán nhãn khác nhau mà dung dịch bên trong y hệt nhau, đều là thuốc tiêm, bên cạnh là một ống tiêm kỳ quặc, mũi kim chẳng ra mũi kim, tiêm vào hẳn đau đớn khôn cùng. Rồi ảo ảnh lại ập tới. Ai đó khiêng xác những nữ công nhân, dặn nhau đừng để cô ta chết trong xưởng; Vorch khen Romme tài giỏi, từ khi ông tới năng suất tăng vọt; sau cùng là thùng hàng, giàn cẩu, như ở bến cảng.',
        'Munin đưa Emily về chỗ Firtho, và cô gái tuy rất yếu nhưng còn cứu được. Munin kể điều mình thấy là ký ức của một công nhân, quá sống động để chỉ là mơ, giống lần cô ngã gục ở hội chợ Toroid Spine. Vụ trộm Silverium là có thật, và bến cảng Bridgehead là lối duy nhất để đưa hàng ra. Firtho cản cô, vì thứ ấy đang hủy hoại cơ thể cô, còn chuyện nhờn thuốc ổn định thì vẫn chưa có cách giải. Munin bảo mình biết. Firtho thở dài. Trước mỗi ca mổ, cô vẫn dặn bệnh nhân chuẩn bị tinh thần cho cả hồi phục lẫn cái chết; Munin luôn đủ sức đối diện sự thật, nhưng đang ở gần nó đến thế thì hãy chuẩn bị hết mức có thể. Munin đáp mình sẵn sàng. “Vậy thì đi đi, và đừng chết.”'
      ]},
      { scene: 'Cảnh IV · Off the Rails', h: 'Bến cảng Bridgehead', p: [
        'Trên đường tới bến cảng, Munin ghép lại những gì đã biết. Boulden làm ăn với Vorch. Romme mang tiếng chăm sóc nữ công nhân, nhưng đằng sau còn sâu hơn. Vị thám tử đang lên thì săn những người tìm cách trốn, không để lại nhân chứng. Còn những cảnh khủng khiếp cô thấy, có phải là điều những người thợ ấy đã chịu? Ký ức dừng ở bến cảng nên câu trả lời hẳn cũng nằm ở đó, và Munin tìm tới chỗ Vorch xuất hàng.',
        'Một giọng quen cất lên giữa những thùng hàng. Là Ashley. Cô đã mong Munin bỏ cuộc, nhưng Munin chẳng phải người biết bỏ cuộc, mà tới được đây thì hẳn đã biết chuyện những người thợ. Lúc này Munin mới hiểu Ashley đã sắp đặt tất cả, khéo léo trở thành trợ lý của cô để chính cô lần ra sự thật. Cô hỏi sao Ashley không nói thật từ đầu. Ashley xin lỗi, bảo mình có lý do: cô chưa bao giờ giỏi chuyện với người khác, thật hay giả, tử tế hay lừa lọc, cô không biết phân biệt ra sao, nên đã nghĩ mình sẽ không bao giờ tin ai nữa. Cho tới khi gặp Munin. Những ngày bên Munin là những ngày hạnh phúc nhất đời cô.',
        'Ashley cảm ơn Munin đã điều tra tới tận đây, và đã cứu Emily, người từng là tổ trưởng của cô mà cũng là một nạn nhân. Cô cảm ơn thay cho tất cả những người thợ, những con kiến đáng thương. Munin bảo cô quay về, họ sẽ cùng nhau phá xong vụ này. Nhưng Ashley gọi Munin là hoàng tử của mình, ôm lấy cô rồi xin lỗi, vì cô không chịu nổi việc thấy Munin gặp nguy thêm nữa. Phải chi cô chỉ là một cô gái bình thường. Cơn buồn ngủ ập tới, Munin khuỵu xuống bên đống thùng, tay còn với về phía Ashley. Ashley bảo cô cứ nhắm mắt nghỉ một chút. Munin và Sở Cảnh sát đã có đủ chứng cứ để phơi bày tội ác của chúng, còn cô phải báo thù, phải tự tay kết thúc mọi chuyện. Cô xin lỗi vì đã không thành thật tới phút cuối, và dặn Munin giữ gìn.',
        'Khi Munin gượng dậy được thì Ashley đã đi. Những thùng hàng đám tay sai của Vorch đang chuyển đi hẳn sẽ tới cùng một nơi với cô ấy, và Munin chỉ mong còn kịp ngăn cô lại.',
        'Nhưng mắt cô lại tối sầm, và Munin thấy mình ngồi trước một bàn cờ trong một thư phòng đầy nắng. Hugin ngồi đối diện, trách chị liều lĩnh, chẳng giống chị chút nào. Munin đáp càng nguy hiểm thì càng gần sự thật. Hugin bảo giờ là lúc chịu thua, vì sai một nước nữa là hết, rồi chiếu vua. Tới đây Munin hiểu mình đang mơ, bởi ngoài đời Hugin chưa từng thắng cô ván nào. Cậu hứa sẽ luôn ở đó khi chị cần. Sự thật ở ngay phía trước, và dẫu có lúc chị phải đối diện một mình, chị chưa bao giờ thật sự đơn độc. Giờ thì tỉnh dậy đi.'
      ]}
    ],
    clues: [
      { k: 'blood', vn: 'Vết máu trên sàn', en: 'Bloodstained Floor', d: 'Một vệt máu lớn hình rẻ quạt, mất chừng ấy máu thì không ai sống nổi. Theo hình dạng của nó, động mạch cảnh của nạn nhân đã bị một vật rất sắc đâm đứt.' },
      { k: 'dagger', vn: 'Con dao dưới gầm tủ', en: 'Dagger Beneath the Cabinet', d: 'Một con dao găm dính máu bị vứt dưới gầm tủ, kiểu chạm trổ đàn ông ưa chuộng. Nó giống hệt con dao vị thám tử đang lên mang theo trong ảnh báo; trên chuôi khắc chữ EK.' },
      { k: 'fight', vn: 'Dấu vết ẩu đả', en: 'Signs of a Fight', d: 'Đồ đạc xô lệch, tường bắn đầy máu. Rõ ràng ở đây đã có một trận giằng co dữ dội.' },
      { k: 'board', vn: 'Tấm bảng chứng cứ cũ nát', en: 'Shabby Evidence Board', d: 'Một tấm bảng chứng cứ lộn xộn, đề “Cinderella”. Hơn chục tấm ảnh phụ nữ mặc đồ thợ, phần lớn bị gạch chéo, chú thích: hài cốt đã xử lý, người nhà đã bịt miệng. Bốn tấm ghi “Bỏ trốn”, sau sửa thành “Thiêu hủy, xóa danh tính”. Tấm cuối cùng cháy sém mất mặt, ghi “Bỏ trốn; có lẽ đã chết cháy; không tìm thấy xác”.' },
      { k: 'safe', vn: 'Giấy tờ trong két', en: 'Documents in the Safe', d: 'Những lá thư đóng dấu UVW trong két của vị thám tử, hai bên mặc cả về giá của những thông tin nhạy cảm. Kẹp trong lá thư cuối là một tấm séc Ngân hàng Hoàng gia với số tiền lớn.' },
      { k: 'photo', vn: 'Tấm ảnh cháy', en: 'Burned Photo', d: 'Một gương mặt bị lửa thiêu đen, phồng rộp. Dòng chú thích: “Bỏ trốn; có lẽ đã chết cháy; không tìm thấy xác.”' }
    ]
  },
  {
    id: 'cinderellas-case',
    code: 1006,
    act: 5, scenes: 'Cảnh I–II',
    title: 'Vụ án Cinderella',
    orig: 'Cinderellas Case',
    place: 'Chuyến tàu đêm của Boulden · ngoại ô Silvernia',
    board: A + 'boards/board-1006.webp',
    lqip: A + 'boards/board-1006-lqip.webp',
    cloth: '#18152a', foil: '#e6dff4', accent: '#d08a4e',
    deck: 'Một chuyến tàu đêm chở đầy thùng gỗ ra khỏi thành phố. Trong mỗi thùng là một cô gái từng tự bước ra khỏi cổng xưởng.',
    brief: 'Munin tỉnh dậy trong một thùng hàng trên chuyến tàu đêm của công ty đường sắt Boulden. Cùng phóng viên Grimm, cô mở những thùng hàng ấy, và câu đố “Bí ẩn bạc bị trộm” Ashley kể hôm phỏng vấn cuối cùng cũng có lời giải. Không có hoàng tử, không có vũ hội, chỉ có lửa, những cái xác cháy đen và những vết sẹo không bao giờ lành. Vậy sao Grimm lại đặt cho vụ này cái tên của một câu chuyện cổ tích?',
    story: [
      { scene: 'Cảnh I · Off the Rails', h: 'Toa hàng', p: [
        'Munin tỉnh dậy trong bóng tối, đầu đau như búa bổ, bên tai là tiếng bánh sắt lăn qua các mối nối đường ray, đều đặn chừng hai tiếng mỗi giây. Mỗi đoạn ray dài khoảng bảy thước Anh, vậy đoàn tàu đang chạy gần ba mươi dặm một giờ. Mà trong nội thành tàu không được chạy quá hai mươi, nên lúc này hẳn đã ra xa khỏi thành phố. Hồi điều tra Boulden, cô biết công ty đường sắt của ông ta có thêm những chuyến chạy ngoài thành phố, và có lẽ đây là một chuyến như thế.',
        'Một giọng quen vọng vào, hỏi Thám tử có ở trong không và mong là mình không đang nói chuyện với một cái xác. Đó là Grimm. Cậu phóng viên được cho là đã chết cháy giờ lại đang cạy nắp thùng, còn trách Munin làm cậu sợ mất mật, khiến cô đáp rằng lẽ ra câu ấy phải để cô nói mới đúng. Grimm kể trong lúc đi trốn, cậu nghe tin tay sai của Vorch sẽ có mặt ở bến cảng nên định tới chụp vài tấm, ai ngờ lại thấy Munin ngã gục vào một thùng hàng. Đám kia quay lại trước khi cậu kịp cứu, cậu chỉ đánh dấu được lên thùng rồi chuồn, và khi chúng chất cái thùng ấy lên tàu thì cậu đành nhảy theo.',
        'Trên vách toa in dấu của công ty đường sắt Boulden. Đây đúng là tàu của ông ta, và chuyện làm ăn giữa Boulden với Vorch như vậy là đã rõ. Thấy Munin đã lần ra Daniel Boulden, Grimm đoán cô đã theo hết các manh mối trong sổ của cậu, vì ba tấm ảnh trong đó giờ đều đã có tên: <span class="clue" data-clue="rich">người giàu có</span>, <span class="clue" data-clue="doctor">vị bác sĩ</span> và <span class="clue" data-clue="man">người đàn ông bí ẩn</span>. Cậu khoái chí, bảo mình chọn Munin là đúng, vì đây là một câu chuyện vừa chấn động vừa chết người. Munin nhắc rằng nếu không chết người thì cậu đâu cần tự châm lửa đốt mình rồi tìm một cái xác cháy đóng thế. Dẫu vậy, đống thùng trong toa thì Grimm nhất quyết không lại gần, vì chỉ nhìn cậu đã thấy rợn.'
      ]},
      { h: 'Thùng hàng', p: [
        'Những thùng hàng xếp ngay ngắn y như ở bến cảng. Munin cạy một thùng, và bên trong là một cái xác. Cả toa toàn là xác. Grimm lắp bắp hỏi UVW đang làm cái quái gì, chẳng lẽ là một hội sát nhân, khiến Munin ngạc nhiên vì cậu không biết mình đang điều tra cái gì. Grimm bèn kể đầu đuôi: cậu nhận được tin báo nặc danh của một người phụ nữ bí ẩn, rằng United Momentum Works có chuyện rất không ổn, nhưng vừa bắt đầu điều tra thì đám côn đồ hung hãn đã kéo tới, cậu thoát chết trong gang tấc.',
        'Munin hỏi người phụ nữ ấy là ai. Grimm bật cười, vì hai người đã cùng nhau qua cửa tử mà cậu vẫn không biết; cô ta luôn trang điểm kỹ và không chịu nói gì về mình. Munin nhắc rằng trong màn diễn của cậu, cô ta không chỉ giúp dựng cảnh mà còn chặn vị khán giả không mời sắp nhòm vào hậu trường, để rồi rơi mất một chiếc giày. Lúc ấy Grimm mới nhớ thêm một điều: cô ta từng đố cậu một câu rất hay, tên là “Bí ẩn bạc bị trộm”. Nghe tới đó, Munin hiểu ra. Cô đã ngờ đó là Ashley, vậy mà vẫn để Ashley đi, chỉ vì chiếc giày không vừa.',
        'Rồi giọng Ashley vang lên trong đầu cô, hỏi Thám tử đã giải được câu đố chưa. Giờ nghĩ lại, ngay từ đầu câu đố ấy đã là Ashley phỏng vấn Munin. Ashley bảo cô không có ý đó, cô chỉ hiểu rằng niềm tin là mối quan hệ khó xây nhất. Vậy thì hãy làm nốt buổi phỏng vấn, Munin nghĩ. Người giàu khóa bạc trong chiếc két chắc chắn, không ai đụng tới chìa khóa, vậy mà mở két ra chỉ còn lại ít vụn bạc. Ai đã lấy, và lấy bằng cách nào?'
      ]},
      { h: 'Bí ẩn bạc bị trộm', p: [
        'Munin thử lại từng lời giải. Muốn làm chìa giả thì phải có chìa thật trong tay, mà người giàu giữ nó không rời. Nếu người giàu chưa từng cất bạc vào két mà chỉ muốn vu cho gia nhân thì ông ta lại chẳng có lý do, vì chủ tớ không thù oán gì. Nếu trong két không phải đồng bạc mà là Silverium rỉ ra qua các khe hở thì cũng vô lý, bởi chẳng ai chọn một cái két để của cải chảy mất. Còn nếu két có ngăn bí mật và bạc vẫn nằm trong đó thì đống vụn bạc ở đâu ra? Cô thử cả trò hộp ảo thuật, rằng gã quản gia lén lắp một tấm gương một chiều khi người giàu mở két. Ashley bật cười, vì nhà ảo thuật đâu có lôi thỏ ra từ hư không, mà cô thì chưa từng xem ảo thuật, nên trò này vượt ngoài trí tưởng tượng của người ra đề.',
        'Câu đố là hư cấu, Ashley nói, nhưng nó được dựng nên để giúp Munin giải câu đố có thật trước mặt. Munin cũng biết vậy: Ashley mượn nó để nói một điều quan trọng, mong cô hỏi, mong cô tự tìm ra để Ashley không phải tự nói. Vì sao phải vòng vo đến thế? Ashley đáp rằng nếu mở được chiếc két này, Thám tử sẽ mở được lòng cô, mà mở lòng một người thì khó lắm, phải gác lại sự công bằng và khách quan mà mọi phép suy luận thông thường cần tới. Rồi để giúp Munin, cô đưa ra manh mối cuối cùng: chiếc két cao ít nhất ba thước Anh, không ai giấu nổi một tấm gương lớn chừng ấy. Một chi tiết quan trọng như thế mà giờ mới nói, và Munin hiểu vì sao, bởi nó lật đổ toàn bộ nền móng các suy luận của cô.',
        'Ashley nhắc lại rằng người giàu giữ chìa khóa không rời, không ai làm giả được. Vậy kẻ trộm vào bằng lối nào? Lúc này, câu cảm ơn Ashley nói ở bến cảng thay cho những người thợ, “những con kiến đáng thương”, trở lại trong đầu Munin, và lời đáp tự hiện ra. Là kiến. Két chắc tới đâu thì cửa vẫn có khe, nên kiến bò qua kẽ cửa, tiết ra thứ axit hòa tan bạc, nuốt vào, rồi bò ra. Ashley công nhận đó là lời giải, quả đúng như danh tiếng của Thám tử. Có kẻ đã lợi dụng những con kiến nhỏ bé, yếu ớt, không ai đoái hoài, làm công cụ cho phi vụ bí mật. Mà nếu câu đố là tấm gương của hiện thực thì chiếc két chính là United Momentum Works.',
        'Hóa ra mảnh nào cũng đã có sẵn trên bảng của Munin. Trước hết là <span class="clue" data-clue="allegory">câu đố bạc bị trộm</span> Ashley đưa ra hôm phỏng vấn. Rồi tới Bentham, cô thư ký của United Mining Industry ngồi ghế đá ngoài xưởng, người đã báo cho Munin <span class="clue" data-clue="accounts">sổ sách của công ty có chỗ không khớp</span> và ngờ có kẻ biển thủ. Lời đồn ở cổng xưởng cũng nói như thế: <span class="clue" data-clue="raw">lượng Silverium thô</span> đưa vào không khớp với lượng ra. <span class="clue" data-clue="high">Hồ sơ sản xuất</span> trong văn phòng Vorch thì cho biết cỗ Reactor khổng lồ tinh luyện Silverium tới chín mươi mốt phần trăm, cấp quân dụng mà Hoàng gia nghiêm cấm, trong khi <span class="clue" data-clue="gate">máy soi ở cổng xưởng</span> réo chuông với bất kỳ chút Silverium nào, đến tổng giám đốc cũng không được miễn.',
        'Ở <span class="clue" data-clue="infirmary">phòng y tế</span>, nơi chưa ai chữa xong bệnh, có <span class="clue" data-clue="injector">chiếc ống tiêm kỳ quặc</span> chẳng dùng được vào việc chữa trị nào; lật lại hồ sơ Vụ tro tàn vô danh, những vết sẹo trên các nạn nhân khớp đúng hình mũi kim của nó. Sau cùng là <span class="clue" data-clue="worker">những nữ công nhân</span> như Emily, thân thể tàn tạ sau nhiều năm trong xưởng độc, và <span class="clue" data-clue="train">những thùng hàng</span> quanh Munin lúc này.'
      ]}
    ],
    deduction: {
      intro: 'Trên toa tàu đầy xác, Munin cùng giọng nói của Ashley trong đầu đi nốt buổi phỏng vấn. Vì câu đố là tấm gương, mỗi phần của nó phải khớp với một phần của hiện thực.',
      steps: [
        { q: 'Grimm đang điều tra vụ Cinderella. Ba người trong sổ của cậu là ai?', uses: ['rich', 'doctor', 'man'], p: [
          'Người giàu có là Daniel Boulden, nhà đầu tư của Ngân hàng Hoàng gia, kẻ định đổ cho Siêu trộm để lấy kho đồng bạc cổ, thân thiết với Vorch của UVW. Vị bác sĩ là Romme của bệnh viện tư Skea, nhiều lần tới UVW khám sức khỏe trước khi bị sát thủ truy sát tới chết. Người đàn ông bí ẩn là Evan King, vị thám tử đang lên làm tay sai cho UVW, săn những nữ công nhân bỏ trốn cho tới khi một người trong số họ quay mũi dao về phía ông. Vì cả ba đều từng làm việc với UVW, vụ Cinderella gắn chặt với xưởng ấy.'
        ]},
        { q: 'Điều tra UVW gặp trở ngại chồng chất. Họ đang giấu điều gì?', uses: ['allegory'], p: [
          'Câu đố bạc bị trộm Ashley đưa ra hôm phỏng vấn là một ngụ ngôn rợn người về chính những gì đang diễn ra ở UVW, trong đó chiếc két là xưởng. Chỉ cần nối được câu chuyện với hiện thực, những toan tính đen tối của công ty sẽ lộ ra.'
        ]},
        { q: 'Trong câu đố, thứ bị trộm là bạc của người giàu. Ngoài đời, đó là thứ gì?', uses: ['accounts', 'high', 'raw'], p: [
          'Sổ sách lệch, lượng Silverium thô vào không khớp lượng ra, trong khi cỗ Reactor khổng lồ tinh luyện Silverium tới chín mươi mốt phần trăm, độ tinh khiết mà không món hàng dân dụng nào cần tới. Vậy thứ bị trộm chính là Silverium độ tinh khiết cao, món hàng lậu đắt giá ở tâm vụ án.'
        ]},
        { q: 'Silverium độ tinh khiết cao cực khó tuồn ra ngoài. Xưởng dùng thứ gì để chứa nó?', uses: ['worker', 'injector', 'infirmary'], p: [
          'Những nữ công nhân ngày ngày tinh luyện Silverium thô gần như không có gì bảo hộ, nên chẳng bao lâu chứng nhiễm độc kim loại nặng khiến họ ốm tới không làm nổi. Vorch không muốn trả tiền chữa, bèn bắt tay với bác sĩ Romme mở phòng y tế. Nhưng bệnh nhân của Romme không khá lên mà ngày một nặng thêm, vì thứ ông tiêm cho họ không phải thuốc mà là Silverium độ tinh khiết cao. Không hề hay biết, các cô gái mang Silverium chảy trong huyết quản, và chính cơ thể còn sống của họ là vật chứa.',
          'Những con kiến biết mình ốm, nhưng chúng tưởng ăn bạc vào sẽ khỏi. Ashley cũng là một con kiến như thế, và điều này giải thích cả chiếc giày: phù chân tay là triệu chứng điển hình của nhiễm độc kim loại nặng giai đoạn cuối, nên đôi giày từng là của Ashley giờ không còn vừa chân cô. Lúc thử giày, cô không thấy nhẹ nhõm vì thoát tội mà thấy tuyệt vọng, vì biết bệnh mình đã tới hồi cuối, cũng như đời mình. Thời gian không còn nhiều, nên cô phải hành động.'
        ]},
        { q: 'Xưởng như chiếc két trong câu đố, một căn phòng kín với hết lớp an ninh này tới lớp khác. Hàng lậu ra ngoài bằng cách nào?', uses: ['gate', 'train'], p: [
          'Silverium đã hòa vào máu thịt các cô gái, nằm sâu tới mức không máy soi nào phát hiện được, nên những nữ công nhân kiệt sức vì nhiễm độc cứ thế đi qua cổng an ninh như đàn kiến bò ngược qua khe cửa két. Xưởng tinh luyện Silverium vốn thay người liên tục, thợ cáo ốm rồi không bao giờ quay lại mà chẳng ai hỏi họ đi đâu. Họ chết ở nhà, Vorch tìm cách thu xác về, gom lại, rồi chất lên những chuyến tàu của Daniel Boulden.'
        ]},
        { q: 'Chỉ còn một câu hỏi: Silverium được lấy ra khỏi xác bằng cách nào?', uses: ['train', 'injector'], p: [
          'Bác sĩ nào khám một cái xác như thế cũng sẽ thấy Silverium nhiễm nặng, nhưng Vorch đã đưa xác ra ngoại ô thiêu đi, để mọi dấu vết thành tro và chỉ còn lại Silverium. Đó là phần tàn nhẫn nhất của câu đố: kiến phải bị đốt thì mới lấy được bạc ra. Mà ngoài đời, kiến chính là Ashley và những người như cô, còn chuyến tàu này thì đang chạy tới lò thiêu.'
        ]}
      ]
    },
    ending: { h: 'Lọ Lem tái sinh từ tro', img: 'true',
      line: 'Cô Lọ Lem trong cổ tích đã chết trong lửa. Từ đống tro tàn, “Cinderella” được sinh ra lần nữa.',
      p: [
        'Cổ tích nào? Với những người ở đáy, đến một giấc mơ đẹp cũng là quá xa xỉ.',
        'Vì vậy, khi chuông nửa đêm điểm, một kẻ báo thù được rèn trong lò lửa sẽ chôn vùi cái ác ở cuối đường ray.'
      ]},
    after: [
      { h: 'Chuyến tàu tới lò thiêu', p: [
        'Munin kể lại tất cả, và Grimm lặng người, vì cậu cứ tưởng chỉ là tai nạn lao động hay tham nhũng gì đó. Rồi cậu phục Munin nối được mọi đầu mối, và hiểu vì sao Ashley trông quen tới vậy: cô chính là người báo tin cho cậu từ đầu. Nhưng sao cô không nói thật? Có thế cậu đã phơi bày cái xưởng ấy từ lâu rồi.',
        'Munin cũng từng tự hỏi như thế, và giờ thì cô hiểu. Ashley tin bác sĩ Romme, để rồi ông đáp lại bằng những mũi tiêm Silverium. Cô tin Evan King, và ông ta bán đứng cô cho Vorch. Rồi cô tin Grimm, và dù chưa kể hết, lòng tin ấy đã suýt làm cậu mất mạng. Trải qua chừng ấy chuyện, khó ai còn dám tin thêm lần nữa, nên cô đã quyết báo thù một mình, và hẳn đang ở trên chuyến tàu này. Việc cần làm bây giờ là dừng tàu, đưa chứng cứ ra ánh sáng và tống Vorch vào tù. Grimm đồng ý, vì đưa được sự thật ra ánh sáng là chôn được lũ khốn ấy, mà thu thập chứng cứ lại là nghề của cậu. Không thể để chúng thiêu xác những người thợ, hai người phải lên đầu tàu.',
        'Dọc đường, Munin thấy trên tàu chất đầy đạn dược, từ đạn xuyên giáp cho súng nòng xoắn đời mới tới đạn tròn cho đại bác nòng trơn kiểu cũ. Tờ vận đơn ghi người gửi là United Momentum Works, giám đốc Vorch, hàng là quân trang theo mẫu tiêu chuẩn, mười hai thùng gỗ, có người vũ trang áp tải, cấm mở thùng dọc đường. Một xưởng dân dụng lấy đâu ra quân khí cỡ ấy? Munin càng lo hơn khi nghĩ tới Ashley. Cô ấy định kéo Vorch chết cùng mình, nhưng sẽ đi xa tới đâu?',
        'Rồi đám gác phát hiện ra họ. Hai người chạy, nhảy qua nóc toa mới thoát được một phen, nhưng vào tới toa khách thì một tên tay sai ôm súng lớn xông qua cửa. Munin giơ găng Reactor lên đón hắn bằng một “món quà cảm ơn”, rồi cùng Grimm đẩy tủ chặn cửa lại. Đầu tàu ở ngay phía trước, song đám tay sai đã chặn đường, chế giễu hai con chuột đang vội tới lò thiêu, để chúng tiễn cho một đoạn. Grimm bảo Munin cứ đi tìm cách hãm tàu, đám này để cậu lo.'
      ]},
      { h: 'Toa của giám đốc', p: [
        'Ở toa hạng sang gần đầu tàu, Vorch đón Munin bằng nụ cười, bảo nếu biết Thám tử đại tài tới thì ông đã gửi sẵn vé mời. Đám tay sai kêu rằng cô ta mạnh quá, và Vorch quát chúng: trên tàu có những thứ đủ nổ tung cả đoàn, chúng muốn giết hết mọi người à? Đuổi lũ ngu ấy ra xong, ông quay sang Munin, nói rằng chẳng ai muốn thấy đoàn tàu này nổ tung, vậy sao không bình tĩnh bàn chuyện làm ăn. Biết ông đang lấy đoàn tàu ra để dọa, Munin đáp chẳng có gì để bàn.',
        'Vorch vẫn chào mời. Văn phòng thám tử của cô đóng cửa mấy năm, không có vụ thì hẳn túng tiền, mà trên tàu có thứ Silverium tinh khiết đáng nể, chỉ một giọt cũng đủ sửa sang văn phòng cho lộng lẫy. Thấy cô không động lòng, ông đổi giọng. Ông hiểu Munin không vì tiền, nhưng phơi bày tất cả thì sao chứ? Số người dính vào chuyện này nhiều hơn cô tưởng, đâu chỉ Boulden và Romme, nên có vào tù ông cũng sẽ ra mà không sứt mẻ gì. Một phát súng vào đầu gối cắt ngang lời ông. Munin bảo giờ thì ông chẳng đi đâu được nữa, sứt mẻ hay không cũng vậy.',
        'Vorch rên rỉ mà vẫn mỉa, hỏi Thám tử tưởng mình là sứ giả công lý, một mình thay đổi được Silvernia ư. Silvernia mục từ bên trong, đến nữ hoàng đời trước còn không thoát khỏi lưỡi dao của chúng. Munin đáp cô chỉ làm đúng luật, và nếu ông không khai hết thì viên đạn sau sẽ không nhắm vào đầu gối nữa. Đến nước ấy, Vorch van xin rằng ông biết cô tìm gì: hứa cho ông đi an toàn, ông sẽ nói kẻ đã giết em trai cô trên khinh khí cầu ba năm trước.',
        'Munin chưa trả lời thì có động ở phía sau. Hẳn là Ashley, cô đã ra tay. Vorch than đàn kiến này cứ lũ lượt kéo tới, phiền thật, rồi nhắc Munin rằng nếu ông chết, cô sẽ không bao giờ biết sự thật. Cô chọn đi.',
        'Ashley xuất hiện ở cửa toa, sững lại khi thấy Munin, rồi lao vào Vorch, vì cô tới đây để giết hắn. Một tiếng súng vang lên. Ashley ngã xuống sàn toa, bả vai đẫm máu, ngước nhìn khẩu súng còn trong tay Munin mà hỏi vì sao. Vorch khen Thám tử làm tốt lắm, vậy là hai bên đã hiểu nhau. Munin bảo chuyện phiền phức của ông đã xong, giờ thì kể về khinh khí cầu đi.',
        'Trong tai Ashley, những giọng nói cũ vọng lại chồng lên nhau: không được giết Vorch, giết hắn thì vụ kiện cũng chết theo; tiêm xong là khỏe thôi; người có danh tiếng như ta lại đi nói dối sao. Cô vừa khóc vừa cười. Cô từng nghĩ Munin là người duy nhất sẽ không phản bội mình, vậy hắn đã hứa cho Munin thứ gì, tiền, quyền lực, vũ khí? Hay chỉ vì đó là cô, vì cô là Cinderella, cô gái chẳng ai cần? Lại một lần nữa, cô đã đặt niềm tin sai chỗ. Lửa bén lên áo khoác cô, rồi nuốt trọn cả toa tàu.'
      ]},
      { scene: 'Cảnh II · Her Heart', h: 'Ký ức của Ashley', p: [
        'Khi mở mắt ra, Munin thấy mình đứng giữa một khoảng tối tím ngắt, dưới chân là những dấu chân phát sáng. Đây là cung điện ký ức của Ashley, và nó kể chuyện như một câu chuyện cổ tích. Ngày xửa ngày xưa, có một cô gái tên là Cinderella, sinh ra trong bùn đất nhưng được cha mẹ nâng niu như một viên ngọc không tì vết. Rồi mẹ cô đổ bệnh, cô phải thôi học, vào xưởng làm việc dưới cùng một cái ách đã trói buộc cha mẹ cô. Trong xưởng, cô van xin đừng đánh nữa, còn Vorch thì mắng con kiến bẩn thỉu làm dính bụi lên giày ông, và tay sai của ông dọa không ngoan thì còn ăn nhiều hơn một trận đòn. Các cỗ Reactor cháy ngày đêm, đòn roi và kiệt sức thiêu cô từ bên trong, cho tới khi cô sắp gục.',
        'Nhưng trước khi thế giới của cô chìm hẳn vào bóng tối, họ đã xuất hiện. Những cô gái cùng xưởng chúc mừng sinh nhật Ashley, ngày mà chính cô cũng quên. Vì cô biết đọc biết viết nên vẫn giúp họ viết thư về nhà, và để cảm ơn, họ góp tiền tặng cô một đôi giày đẹp tới mức cô không dám nhận. Họ bảo cô không có quyền chọn, vì giày đóng riêng theo chân cô, chẳng ai khác đi vừa. Họ mong một ngày cô mang đôi giày ấy mà bước ra khỏi chốn khủng khiếp này, bởi cả bọn đều nghĩ cô là người có cơ hội ra đi nhất.',
        'Những cô gái lấm lem ấy mơ được mang giày thủy tinh, dự một vũ hội không có thật. Họ khâu những mảnh vải vụn thành váy dạ hội, từng mũi kim như đính ánh sao. Váy đẹp như trong tạp chí, chỉ tiếc vải bông thô quá, và họ thèm biết lụa sờ vào ra sao. Miya rủ cả bọn thứ Bảy này trốn ra Quadric Emporium xem hàng thật cho dễ may theo. Bị bắt là gãy tay đấy, có người lo, nhưng không sao, Ashley sẽ che cho.'
      ]},
      { h: 'Những Cinderella', p: [
        'Nhưng những Cinderella ấy không bao giờ gặp được bà tiên đỡ đầu. Lao lực không dứt giữa khói độc của xưởng bào mòn thân thể họ, và khi xưởng mở phòng y tế, ai đi chữa lại càng héo hon nhanh hơn. Đến Rachel, người khỏe nhất bọn, cũng đổ bệnh. Lúc ấy Ashley nghĩ mình đã hiểu: những mũi tiêm ấy từ đầu đã là Silverium, nên họ không còn đường khỏi. Bên cạnh cô, ai đó khóc rằng mình không muốn chết, rồi khóc cho gương mặt, cho tay chân mình.',
        'Dù vậy, họ không muốn chết trong im lặng. Họ gom chứng cứ, tin rằng thắng kiện trước tòa thì sẽ lấy lại được tự do. Rồi Miya và Rachel chết, và chẳng ai quan tâm vài con kiến chết, nên họ phải tìm một người mà thiên hạ chịu nghe. Một cô gái thấy quảng cáo của một thám tử tự xưng thông minh nhất Silvernia, và họ giao hết chứng cứ cùng tiền dành dụm cho người lạ ấy, vị thám tử đang lên. Ông hứa sẽ đòi công lý cho họ, còn chuyện có được bồi thường không thì người có danh tiếng như ông lại nói dối sao? Ashley muốn thấy Vorch lên giá treo cổ, nếu luật pháp không làm thì cô sẽ tự tay làm. Ông gạt đi, bảo Vorch là chủ xưởng, họ chỉ là thợ, giết hắn thì vụ kiện đi đâu, quan tòa nào đứng về phía kẻ giết người?',
        'Thân thể họ đã bên bờ sụp đổ, và chuông định mệnh lại điểm. Lựa chọn duy nhất là gieo xúc xắc: tin ông ta, hoặc bị hủy diệt. Nhưng hóa ra tin cũng chính là bị hủy diệt, vì sau đó họ bị săn đuổi. Một cô gái không chạy nổi nữa, thều thào hỏi có phải giám đốc Vorch đã biết chuyện vụ kiện nên muốn giết họ. Ashley bảo ráng thêm chút nữa, phía trước có một nhà kho, họ sẽ trốn vào đó. Trong nhà kho bỏ hoang, một người bị thương nặng giục Ashley chạy đi, còn một người khác nhận lỗi, rằng đáng lẽ không nên tin gã thám tử ấy, chính cô đã hại cả bọn. Ashley không cho ai tự trách mình, vì chính lũ khốn ấy làm chuyện này. Gã thám tử lấy hết tiền rồi bán đứng họ cho Vorch, nên ra khỏi đây, cô sẽ bắt hắn trả giá.'
      ]},
      { h: 'Ngọn lửa trong nhà kho', p: [
        'Nhưng họ đã tới đường cùng, và các cô gái lặng lẽ khởi động cỗ Reactor trong kho. Đằng nào cũng chết thì chết cho đáng. Nhà kho bốc cháy, dân quanh đó sẽ thấy lửa, báo cảnh sát, báo nhà báo, và thiên hạ sẽ phải để ý. Lửa sẽ che mặt họ, thiêu rụi da thịt, để bọn kia tưởng Ashley cũng đã chết mà thôi truy lùng, nhờ vậy cô sẽ thoát. Ashley gào lên rằng tự sát thì làm sao đòi được công lý. Họ đáp mọi cách khác đều đã thử mà chẳng ai quan tâm, ít nhất cách này buộc người ta phải nhìn. Thân thể họ đầy Silverium, như chính Ashley từng nói, thừa sức làm nhiên liệu cho cỗ Reactor. Vả lại, họ quen làm bánh răng trong cỗ máy rồi.',
        'Họ cảm ơn Ashley vì những chiếc váy cô may cho họ, dù cô bảo là Florina dạy cô. Họ cảm ơn cả những món quà sinh nhật, những cuốn sách, những con chữ cô đã dạy. Ngoài cửa đã có tiếng bọn truy đuổi hô nhau rằng chúng trốn trong này, và Ashley van xin đừng bỏ cô lại. Đừng khóc, Ashley, họ bảo. Cậu vẫn luôn biết mà, cậu là người có cơ hội ra đi nhất.',
        'Lửa nuốt chửng nhà kho. Ashley thấy mình quá yếu, một mình không gánh nổi, và nghĩ ít ra chết cùng các bạn thì cô sẽ không cô độc. Miya, Rachel, mọi người, cô tới đây. Nhưng cô không chết. Vì sao chỉ mình cô sống? Cô xin lỗi họ trong nỗi nhục nhã, vì cô đã làm hỏng tất cả. Rồi cô hiểu rằng sự sống này, sức mạnh này, các bạn đã hiến mình cho ngọn lửa để cô có được, nên từ nay, mục đích duy nhất của cô là đem lại cho họ công lý mà họ đáng được nhận.',
        'Đó là bi kịch của kiếp kiến, Ashley nói: chúng rèn ra những vũ khí tốt nhất, nhưng chẳng bao giờ nghĩ tới việc chĩa chúng vào kẻ hành hạ mình. Giờ đường phía trước đã bị cắt đứt, nên cô, Munin, mọi kẻ phản bội, dối trá và lừa lọc, tất cả sẽ cùng cháy thành tro. Vĩnh biệt, Thám tử.',
        'Munin nhìn xuống những dấu chân trên nền tro. Chúng chính là những dấu chân trong hồ sơ Vụ tro tàn vô danh. Người đã bước ra khỏi nhà kho cháy rụi hôm ấy là Ashley.'
      ]},
      { h: 'Cinderella', p: [
        'Munin đẩy cánh cửa có vết nứt đỏ rực. Ashley đợi cô ở đó, giờ là Cinderella, trên cỗ xe ngựa bánh lửa. Thám tử là người duy nhất thật sự biết tội của cô, vậy sao lại phản bội cô? Cô đã trả một cái giá quá đắt, và giờ tới lượt Thám tử trả. Bị một con kiến giẫm lên thì thấy thế nào? Những con quái vật trong chiếc hộp đã bị kết án phải cháy, và Thám tử sẽ cháy cùng cô.',
        'Trận đấu dời lên một bệ đúc giữa biển kim loại nóng chảy. Ngọn lửa đã lấy đi của cô rất nhiều, Ashley nói, nhưng thứ thật sự hủy hoại cô là lòng tham của con người, và cô hẹn gặp Thám tử dưới địa ngục. Đến khi đã kiệt sức, cô vẫn gượng, bảo mình chưa được ngã, vì còn phải giết từng kẻ một. Munin bước tới ôm lấy cô, mặc cho lửa vẫn cháy trên người Ashley. Ashley, đủ rồi. Em không cần một mình gánh cả thế giới. Phần còn lại, để chị lo. Nghe vậy, Ashley lịm đi trong tay cô.'
      ]},
      { h: 'Paraffin', p: [
        'Munin vừa đặt Ashley nằm xuống thì “Vorch” bước ra, khen màn phản kháng tuyệt vọng thật đẹp, thứ tình cảm vô nghĩa thật cảm động. Lũ kiến này suýt làm hỏng kế hoạch, nhưng giờ đã dẹp xong, ông chủ của hắn sẽ hài lòng lắm. Munin không mắc lừa, vì đầu gối của Vorch làm gì lành nhanh thế. Thế là lớp vỏ Vorch tan chảy, để lộ một kẻ thân thể như kim loại lỏng, trên đỉnh đầu cháy ngọn lửa tím như một cây nến. Cuối cùng cũng gặp nhau, hắn bảo, kẻ sống sót sau vụ khinh khí cầu; hắn không ngờ Munin sống nổi qua vụ nổ khủng khiếp ấy. Munin đáp cô sống tới giờ là để tìm ra hắn và chặn kế hoạch của hắn.',
        'Hắn hỏi vậy cô biết gì về bọn hắn, và Munin nói ra những gì mình đã ghép được. Buôn lậu Silverium là chuyện quá liều với một kẻ hèn như Vorch. Muốn hại thợ, trộm Silverium, đối đầu cả tổng công ty, hắn phải có người chống lưng rất mạnh. Lần đầu thấy lá thư nhắc tới “thông tin tuyệt mật”, cô mới chỉ ngờ ngợ, nhưng khi cận kề cái chết, Vorch đã lỡ miệng nói ra điều hắn không thể biết, là kẻ đứng sau vụ khinh khí cầu. “Đồ vô dụng”, gã kia rít lên. Munin nói tiếp: khinh khí cầu rơi, mọi chứng cứ bị hủy, đến các gia tộc hoàng gia cũng bó tay, vậy mà Vorch, người không hề có mặt, lại biết hết. Chỉ có thể là hắn quen kẻ đứng sau, và có lẽ chính kẻ chủ mưu ấy là chỗ dựa của hắn. Trước khi lên tàu, cô đã gom đủ chứng cứ ở ngân hàng và ở xưởng, Vorch sắp bị bắt, nên đừng mơ hại thêm người thợ nào vì Silverium nữa.',
        'Hắn bảo Munin ghép được vài mảnh, nhưng nhầm bề ngoài với bản chất. Vorch sống hay chết, xưởng đóng hay mở, đều chẳng quan trọng, chỉ kẻ ngu mới chăm chăm vào kết quả. Thứ hắn theo đuổi là sự chuyển hóa thật sự, nâng thứ bùn đất phàm trần thành vàng vĩnh cửu, mà thứ quý giá thì phải trả bằng sự hy sinh của nhiều người. Tiêm Silverium vào, phần lớn chỉ một tuần là kiệt sức mà chết. Nhưng Ashley thì khác. Giữa sức nóng, tuyệt vọng và vật lộn ấy, cô đã làm được điều gần như không thể: làm chủ hoàn toàn món quà của Silverium. Hắn còn phải cảm ơn Munin, vì chính sự phản bội và nỗi đau cô gây ra đã giúp Ashley lột bỏ lớp vỏ phàm trần, chạm tới ngưỡng bất tử, như cô Lọ Lem lấm lem tro bụi hóa thành nàng công chúa lộng lẫy. Với hắn, đó là sự hiển lộ thiêng liêng của chân lý và thuần khiết, là tấm gương phản chiếu chính bản chất của hắn.',
        'Munin gạt phăng cả cổ tích lẫn bất tử, vì với cô, hắn chỉ là một kẻ điên. Hắn cười, bảo hãy nhớ lấy giữa cơn kinh hoàng: hắn là Paraffin, Kẻ Thuần khiết vĩ đại và bất tử. Tới mà đón cái chết.'
      ]},
      { h: 'Lấy lửa trị lửa', p: [
        'Paraffin vươn cánh tay kim loại siết cổ Munin, nhấc bổng cô lên. Khi mắt cô tối dần, những câu nói cũ trở lại trong đầu: cô chưa từng kể về những cơn ác mộng của mình; dù phải đối diện một mình; sẽ có người đợi cô ở tận cùng sự thật; và câu sau cùng là của Hugin, rằng chị chưa bao giờ thật sự đơn độc. Đúng lúc ấy, có tiếng giày bước lên bệ đúc. Một luồng sáng tím lóe qua, cánh tay của Paraffin đứt lìa, rơi xuống sàn. Munin khuỵu xuống, và đứng chắn bên cạnh cô là một người đội mũ chóp cao. Hugin.',
        'Paraffin sững sờ. Silverium giữ được mạng, nhưng thân thể cần thời gian hồi phục, nên lẽ ra phải chết rồi mới đúng. Thám tử đâu dễ giết thế. Munin để ý em trai vẫn dùng cỗ Reactor ấy, và Hugin bảo nó vẫn hoạt động y như cỗ nữ hoàng đã trao cho hai chị em, vả lại nó còn giúp được chị. Rồi hai chị em cùng lao vào trận.',
        'Paraffin gào lên rằng không gì thật sự bị hủy diệt, chỉ kẻ ngu mới nhầm sự biến đổi với cái chết và mục rữa, rồi gọi những đứa con bằng bạc lỏng của hắn trở về. Munin nhận ra sức hắn đang yếu đi, và hỏi có phải bọn Thuần khiết đều điên cả thế không. Hugin đáp chúng là những con quái vật bị sự bất tử làm cho phát điên. Paraffin mất quá nhiều tinh chất, thét lên đau đớn, nhưng vẫn không chết. Không có cách nào giết được thứ này, trừ phi…',
        'Trừ phi lấy lửa trị lửa. Hai chị em lấy đà cho nhau, lao thẳng vào Paraffin giữa những xúc tu bạc đang quất tới. Một lõi Reactor đỏ rực kẹt lại giữa vòng bạc lỏng ấy, bùng cháy, và tất cả nổ tung.'
      ]}
    ],
    clues: [
      { k: 'rich', vn: 'Kết quả điều tra người giàu có', en: 'Results of the Investigation Into the Rich Man', d: 'Người trong ảnh là Daniel Boulden, một nhà đầu tư chủ chốt của Ngân hàng Hoàng gia. Ông ta định đổ cho Siêu trộm để lấy kho đồng bạc cổ của ngân hàng, và bị Munin bắt quả tang. Boulden thân thiết với Vorch, một giám đốc của UVW; mối quan hệ ấy cần được xem xét.' },
      { k: 'doctor', vn: 'Kết quả điều tra vị bác sĩ', en: 'Results of the Investigation Into the Doctor', d: 'Người trong ảnh là bác sĩ Romme của bệnh viện tư Skea. Khi Munin tìm thấy, ông đang bị sát thủ truy đuổi. Cô không cứu được ông, nhưng biết trước khi chết, ông đã nhiều lần tới UVW khám sức khỏe. Khó mà là trùng hợp.' },
      { k: 'man', vn: 'Kết quả điều tra người đàn ông bí ẩn', en: 'Results of the Investigation Into the Mysterious Man', d: 'Người trong ảnh là vị thám tử đang lên. Ông ta là con dao thuê của UVW, săn những nữ công nhân “đi lạc”, cho tới khi một người trong số họ trở lưỡi dao về phía ông rồi bỏ trốn. Muốn tìm sự thật, phải bắt đầu từ UVW.' },
      { k: 'allegory', vn: 'Ngụ ngôn bạc bị trộm', en: 'The Allegory of the Stolen Silver', d: 'Hôm phỏng vấn, Ashley đưa ra một câu đố lạ: bạc của một người giàu bị trộm khỏi chiếc két. Giờ mới thấy câu đố ấy là một ngụ ngôn rợn người về những gì đang diễn ra ở UVW. Nối được câu chuyện với hiện thực, những toan tính đen tối của công ty sẽ lộ ra.' },
      { k: 'accounts', vn: 'Sổ sách công ty không khớp', en: 'Discrepancies in the Company Accounts', d: 'Bentham, một cô thư ký của United Mining Industry, cũng đang điều tra UVW. Cô báo cho Munin vài chỗ không khớp trong sổ sách của công ty, và có vẻ ngờ có kẻ biển thủ.' },
      { k: 'high', vn: 'Silverium độ tinh khiết cao', en: 'High-Purity Silverium', d: 'Lẫn trong giấy tờ ở văn phòng Vorch là hồ sơ sản xuất của xưởng. Xưởng dùng Reactor cỡ công nghiệp tinh luyện Silverium tới chín mươi mốt phần trăm, cấp vũ khí mà Hoàng gia nghiêm cấm. Không món hàng dân dụng nào cần tới nồng độ ấy; hẳn có kẻ dùng nó vào việc khác.' },
      { k: 'raw', vn: 'Silverium thô', en: 'Raw Silverium', d: 'Dạo này an ninh ở UVW bị siết chặt. Người ta đồn lượng Silverium thô đưa vào xưởng không khớp với lượng lẽ ra phải ra.' },
      { k: 'worker', vn: 'Nữ công nhân nhiễm độc', en: 'Afflicted Worker', d: 'Một người phụ nữ làm việc cho UVW. Nhiều năm trong môi trường độc hại đã biến cơ thể chị thành tấm bản đồ ghi lại sự coi rẻ mạng người của xưởng.' },
      { k: 'injector', vn: 'Ống tiêm Silverium', en: 'Silverium Injector', d: 'Một ống tiêm Silverium kỳ quặc tìm thấy trong phòng y tế của UVW, khó nghĩ ra công dụng chữa bệnh chính đáng nào. Lật lại hồ sơ Vụ tro tàn vô danh, những vết sẹo trên các nạn nhân khớp đúng hình mũi kim đặc biệt của nó.' },
      { k: 'infirmary', vn: 'Phòng y tế UVW', en: 'UVW Infirmary', d: 'UVW mở phòng y tế để chăm sóc công nhân đau ốm. Có vẻ chưa ai được chữa khỏi.' },
      { k: 'train', vn: 'Đoàn tàu', en: 'Train', d: 'Tay sai của Vorch đóng xác những người phụ nữ vào thùng gỗ, rồi chất lên những chuyến tàu chạy ra khỏi thành phố.' },
      { k: 'gate', vn: 'Cổng an ninh UVW', en: 'UVW Security Gate', d: 'UVW nổi tiếng giữ an ninh nghiêm ngặt nhất cho các xưởng của mình. Ai ra vào cũng phải qua kiểm tra; máy soi sẽ réo chuông nếu phát hiện bất kỳ chút Silverium nào.' }
    ]
  },
  {
    id: 'the-stolen-silver-mystery',
    code: 1002,
    act: 6, scenes: 'Cảnh I',
    title: 'Bí ẩn bạc bị trộm',
    orig: 'The Stolen Silver Mystery',
    place: 'Phòng khám của Firtho · văn phòng thám tử · trạm xe ray',
    board: A + 'boards/board-1002.webp',
    lqip: A + 'boards/board-1002-lqip.webp',
    cloth: '#15132a', foil: '#e2ddf6', accent: '#d9a441',
    deck: 'Câu đố Ashley đặt ra hôm phỏng vấn đã có lời giải. Nhưng Munin không muốn câu chuyện kết thúc ở đó.',
    brief: 'Đám cháy dưới lò thiêu đã tắt, Vorch nằm trong phòng giam, bài báo của Grimm làm cả Silvernia sôi sục. Vụ Cinderella tưởng đã khép lại, nhưng Ashley thì vẫn kẹt trong câu đố của chính mình: một con kiến bò ra khỏi chiếc két chỉ để bị đốt thành tro. Trước khi Ashley rời thành phố, Munin muốn viết lại cái kết ấy.',
    story: [
      { scene: 'Cảnh I · Farewell', h: 'Phòng khám của Firtho', p: [
        'Munin tỉnh dậy ở phòng khám của Firtho. Cô chỉ nhớ tới lúc đứng ngắm thành quả của mình giữa lò thiêu, sau đó là khoảng trống. Firtho bảo không nhớ là phải, vì em trai cô đã phải đào cô và Ashley ra khỏi đống đổ nát. Lúc Firtho tới nơi, Munin bê bết máu, gãy ba xương sườn, trông chẳng khác gì người chết. Hugin đã cho cô rất nhiều máu, nhiều tới mức Firtho sợ cậu mất nốt chút sự sống còn lại. Cậu dặn đừng nói, nhưng Firtho nghĩ Munin nên biết, coi như một hình phạt.',
        'Còn Ashley thì vẫn đang ngủ. Firtho vừa thay băng cho cô, và mặc cho cô bộ quần áo Munin mua hôm trước. Nhìn vết đạn trên vai Ashley, Munin lặng đi, và Firtho hỏi giờ mới hối hận sao, lúc bóp cò đâu thấy cô bận tâm. Như Emily, Ashley đã bị tiêm một liều Silverium chết người, mà bệnh còn nặng hơn. Sau ngần ấy năm bị hành hạ cả thể xác lẫn tinh thần, cô còn sống đã là chuyện lạ.',
        'Munin hỏi có chữa được không, và Firtho lắc đầu, vì tác động của Silverium lên cơ thể là không thể đảo ngược. Nhưng lúc thay băng, cô thấy vết thương của Ashley lành nhanh lạ thường. Một dạng Silverium ổn định đã hàn lại phần cơ bị rách, còn các mạch máu đứt thì có dấu hiệu kim loại hóa nên không chảy máu thêm. Silverium đã hủy hoại Ashley, nhưng cũng dựng lại cô, tới mức xét về sinh lý, cô không còn là con người theo nghĩa thông thường. Bao giờ cô tỉnh thì Firtho không biết, vì cô cần thời gian để quen với cơ thể mới, để giành lại ý thức của chính mình. Munin cảm ơn, nhưng Firtho bảo mình chẳng làm gì cả, Ashley đang tự cứu mình. Với tình trạng ấy, lẽ ra cô phải chết, và không lời giải thích y học nào cho chuyện này.',
        'Munin nhớ lời Paraffin về một nàng công chúa chạm tới ngưỡng bất tử nhờ món quà của Silverium. Firtho bảo có lẽ Ashley cũng giống Munin, dốc hết sức chống lại cái chết, rồi hỏi cô có hiểu cái giá của việc ấy không. Bao nhiêu cũng được, Munin đáp, còn có bác sĩ Firtho thì vẫn còn cơ hội. Firtho không vui, vì ba năm trước cô nhận ca phẫu thuật ấy đâu phải để hai chị em đem mạng ra đánh cược. Vận may rồi sẽ có lúc cạn, và không phải lần nào cô cũng tới kịp.'
      ]},
      { h: 'Một mạng cho hai người', p: [
        'Câu nói ấy kéo Munin về ba năm trước. Khi đó cô ôm em trai trên tay, còn Hugin thì đã lịm đi vì viên đạn vốn nhắm vào cô. Firtho tuyên bố mọi dấu hiệu sinh tồn đã mất, cô không làm gì được nữa, Hugin đã chết. Munin bảo vẫn còn một việc Firtho có thể làm. Firtho hiểu ngay cô muốn nói gì, và từ chối, bởi đó là điều cấm tuyệt đối. Nhưng Munin không cần biết cái giá, cô chỉ cần em trai mình sống. Đó là một mạng sống chia cho hai người, mà dù là chị em sinh đôi, muốn thành công cũng phải có phép màu.',
        'Trở lại hiện tại, trong phòng khám, Hugin đang đứng tựa tường, đầu đội mũ chóp cao. Munin nói về cách hai chị em sống từ ngày ấy: một người sống, một người chết; một người đứng trong ánh sáng, một người ẩn trong bóng tối, vì chỉ người “chết” mới ở lại được trong đó để gỡ từng sợi trong mạng lưới của bọn Thuần khiết. Hugin tiếp lời, bảo bóng tối hợp nhất để đuổi theo những cái bóng khác. Firtho bảo nói thì dễ, nhưng một mạng sống chia đôi cháy nhanh hơn người thường. Sau ca mổ, cô cho hai chị em năm năm, mà từ ngày khinh khí cầu nổ đến nay đã ba năm rồi.',
        'Munin đưa ra viên đạn năm ấy, trên đó chỉ có mỗi dấu hiệu kia. Lần theo nó, hai chị em cuối cùng đã thấy được ý đồ thật của bọn Thuần khiết: chúng theo đuổi sự “bất tử”, nên ép người ta chịu biến đổi bằng Silverium. Hugin nói lần này họ phá được một sào huyệt, nhưng Paraffin đã tan chảy mà trốn thoát, và hắn sẽ đi tìm một “Vorch” mới, một lứa Cinderella mới. Vì thế họ phải tiếp tục, bám sát gót hắn. Firtho nhắc rằng vì sống chung một mạng, hai người chỉ còn hai năm, tâm trí thì không ngừng suy kiệt, không có thuốc ổn định thì đã chẳng trụ nổi. Họ thật muốn tiêu hai năm cuối đời đuổi theo lũ giả kim điên rồ trong một câu chuyện cổ tích sao?',
        'Munin đáp rằng ba năm trước, chúng giết nữ hoàng trên khinh khí cầu, còn giờ chúng tạo ra những Cinderella, và dấu hiệu này nối máu hoàng tộc với những cái xác thường dân. “Sự thật” nào khiến chúng chà đạp cả luật pháp lẫn nhân tính? Với cô, chính sự thật là đích đến, là nơi duy nhất đáng tới. Hugin bảo cậu sẽ đi theo manh mối bên cạnh chị, nhưng mạng sống của chị quý hơn tất cả, đừng bao giờ quên điều đó.',
        'Firtho thôi khuyên, vì biết có nói cũng vô ích. Cô chỉ dặn một điều: không ai được biết Hugin còn sống, nhất là mấy người bạn ở Sở Cảnh sát và tòa báo. Hugin bảo cậu là cái bóng của chị mình. Chị bước trong ánh sáng, cậu ẩn trong bóng tối, và bóng tối không bao giờ phản bội ánh sáng.',
        'Trước khi chia tay, Munin vẫn lo về cỗ Reactor của em trai, và nghĩ tốt nhất cậu đừng dùng nó nữa. Cỗ Reactor găng tay của cô là món quà nữ hoàng ban, độc nhất, không thể làm lại, vậy mà Hugin lại nhận được một chiếc giống thế, tới giờ vẫn chưa biết ai gửi, gửi để làm gì. Hugin bảo lý do gì cũng không đổi được chuyện nó là vũ khí tốt. Munin nói nữ hoàng ban nó để vinh danh cả hai chị em, ai nhận từ tay người cũng vậy, nên cô sẵn lòng nhường chiếc của mình cho cậu, nhưng Hugin đáp chuyện này họ bàn xong rồi. Munin đành dặn cậu cẩn thận, vì Paraffin đã biết cậu còn sống. Cậu bảo đừng lo, hắn bị thương nặng, đường tiếp tế cũng đã bị cắt, sẽ còn phải liếm vết thương một thời gian. Dù vậy, cậu sẽ cẩn thận, còn chị thì sống cho tốt, giữ gìn sức khỏe.',
        'Khi Hugin đi rồi, Firtho bảo cậu đã thay đổi nhiều. Ngày trước hai chị em cãi nhau, chẳng ai chịu nhường ai nửa bước, còn giờ thế giới của cậu như chỉ còn chỗ cho chị. Hồi Munin chìm trong ác mộng, chính Hugin đã năn nỉ Firtho pha thuốc ổn định. Thuốc chưa thử bao giờ, Firtho sợ tác dụng phụ quá nặng, nên cậu tự uống thử suốt một tháng trong lúc cô chỉnh công thức, rồi mới đưa cho Munin. Nếu Munin có mệnh hệ gì, Firtho không dám nghĩ cậu sẽ làm gì, và chỉ mong là mình lo xa. Rồi cô nhớ ra Lorin và Grimm có tới thăm, chắc có nhiều chuyện muốn nói về vụ nổ lò thiêu. Grimm hẹn lát nữa quay lại phỏng vấn dân quanh đây, nên Munin hãy gặp cậu trước.'
      ]},
      { h: 'Tin giật gân của Grimm', p: [
        'Ngoài phố, Pixy đang rao báo: bí mật động trời của United Momentum Works bị phơi bày, lò thiêu ngầm phát nổ, đường dây buôn người lớn nhất Silvernia bị lật tẩy, sự thật về những nữ công nhân bị giết. Người qua đường xôn xao. Có người hỏi UMI dùng người sống để buôn lậu Silverium rồi đốt xác thật sao, người khác thì cãi rằng Vorch còn chưa bị kết tội, câu chuyện hẳn còn uẩn khúc. Bên kia vặn lại rằng chứng cứ rành rành ra đấy, chắc vì Vorch là người của UMI nên họ mới bênh. Nhảm nhí, bên này đáp, chưa có bản án thì ai cũng vô tội như nhau.',
        'Thấy Munin, Pixy reo lên, hỏi Thám tử đại tài đã khỏi chưa, vì cả thành phố đang nói về cô. Người ta bảo không có cô thì Vorch chẳng bao giờ bị lật mặt, nào là cô lẻn vào xưởng, gom chứng cứ, nhảy lên tàu, một mình đánh gục hàng trăm tay sai, có thật không? Munin bảo đại khái là vậy. Pixy biết ngay mà. Thám tử mới về Silvernia đã phá được vụ động trời, và Pixy đã kể với mọi người chuyện Munin cứu mình, vì Thám tử là người hùng của lũ trẻ đường phố. Nói rồi Pixy đưa Munin một tờ báo mới in sáng nay.',
        'Đúng lúc ấy Grimm tới, hồ hởi khoe năm nghìn bản, chưa tới trưa đã gần hết. Cậu đã phơi bày mọi bí mật bẩn thỉu của Vorch, nên giờ cả thế giới đều biết: xưởng bị đình chỉ, Vorch nằm trong phòng giam, công nhân được giải cứu, mọi thứ như mong ước. Đó là <span class="clue" data-clue="grimm">bài báo của Grimm</span>. Cậu trả Munin cuốn sổ, bảo vụ Cinderella đã xong thì nhân vật chính của câu chuyện nên về nhà.',
        'Rồi Grimm trầm xuống. Cậu từng nghĩ cuốn sổ này sẽ giúp mình ghi tên vào lịch sử, tin càng lớn, càng giật gân càng tốt, nên cậu luôn bám theo Munin, vì nơi nào có cô là có vụ lớn. Khi cô đi, cậu tự nhủ một mình cũng đào được những tin chấn động. Nhưng giờ cậu chẳng muốn viết nữa, bởi cứ nhắm mắt lại là thấy mặt những người thợ. Nếu không bao giờ phải viết thêm một tin chấn động nào nữa, cậu cũng mừng. Munin bảo giờ cậu đã là một nhà báo có tầm. Cậu hỏi có phải cô định an ủi mình không, và cô đáp đó là sự thật. Vậy thì cảm ơn, Grimm nói. Cậu chưa vứt cây bút đi đâu, nhưng không phải vì danh tiếng hay để bán báo, mà để phanh phui sự thật, rọi sáng những góc tối nơi phép màu không bao giờ xảy ra. Munin bảo sẽ chờ đọc những dòng tít ấy.',
        'Grimm hỏi chuyện gì đã xảy ra sau khi tàu đâm, vì sao lại nổ. Munin không thể để ai biết về em trai mình, mà mạng lưới của bọn Thuần khiết còn quá rối, chưa phải lúc công khai. Vì vậy cô chỉ kể rằng tàu đâm, họ rơi xuống lò thiêu ngầm nơi Vorch xử lý xác công nhân, đúng lúc bọn chúng định hủy chứng cứ, và giữa làn đạn, có lẽ một viên trúng cỗ Reactor, gây nổ dây chuyền làm sập cả nơi ấy. Grimm hỏi có thế thôi à, sao Thám tử lúc nào cũng keo kiệt thông tin. Cậu kể sau vụ tàu đâm, mãi mới định thần được, chạy ngay tới hiện trường tưởng sắp có tin lớn, nhưng tới nơi chỉ còn đống đổ nát. Bài báo dừng ở đó, nhưng cậu biết câu chuyện không chỉ có vậy, nên sẽ đào tiếp, rồi sẽ có ngày cậu biết những gì Munin biết, và vượt qua cô. Pixy chạy theo Grimm về tòa báo, nhắc cậu còn hứa trả công, nhưng trước khi đi vẫn ngoái lại bảo Thám tử vẫn là người hùng như xưa, chưa bao giờ dừng lại.'
      ]},
      { h: 'Ở Sở Cảnh sát', p: [
        'Bài báo của Grimm gây chấn động, nên Munin tới Sở Cảnh sát xem vụ án đi tới đâu. Cô ngạc nhiên khi gặp Firtho ở đó, hóa ra do Lorin mời tới, vì tình hình đang khó. Theo lời ông, Romme, Daniel Boulden, Evan King và vụ buôn lậu Silverium của UVW như một cơn ác mộng giữa đời thực. Dân chúng phẫn nộ, còn Hoàng cung thì gây sức ép, cho rằng vụ Cinderella là hậu quả của nhiều năm buông lỏng giám sát UMI và đòi điều tra. Đây là dịp tốt để hạ uy tín UMI, nên Hoàng cung sẽ không bỏ qua.',
        'Nhưng UMI cũng không ngồi chờ công lý. Họ đã thuê luật sư, định đổ hết cho bác sĩ Romme: ông tham tiền, tiêm cho công nhân, giết họ, rồi liên lạc với Daniel Boulden để chở xác tới lò thiêu, còn Vorch chỉ lơ là trách nhiệm giám đốc xưởng chứ không biết gì. Vụ này dính líu quá rộng, họ sợ nó vượt tầm kiểm soát, mà đổ được tội cho một người đã chết thì còn cứu vãn được danh tiếng. UMI và Vorch đang xin tại ngoại, và Lorin sợ nếu được, ông ta sẽ bị đưa ra khỏi Silvernia ngay khi có dịp. Vì vậy họ không còn nhiều thời gian để gom đủ chứng cứ mà đưa vụ án ra tòa.',
        'Cái khó là họ biết bọn chúng đã làm gì và làm thế nào, chỉ thiếu chứng cứ. Romme và Evan King đã chết, Daniel Boulden không biết chi tiết, lò thiêu đã thành đống đổ nát, còn xưởng là ngõ cụt vì mọi dấu vết của Vorch đều đã bị xóa. Chứng cứ tốt nhất còn lại là những công nhân biết Vorch đã làm gì, và muốn Vorch đền tội thì phải có họ làm chứng. Nhưng ai được hỏi cũng từ chối ra tòa. Điều tra ra mới biết họ đều đã bị “thăm hỏi”: có người tới dọa nạt, đưa tiền bịt miệng, hỏi rằng đằng nào cũng sắp chết, không muốn để lại chút gì cho gia đình sao?',
        'Vì thế Lorin mới mời Firtho. Chỉ cần chữa được cho họ, họ sẽ chịu nói, và mọi chuyện sẽ được phơi bày. Firtho bảo trong người họ có Silverium, không chữa ngay thì nhiều khả năng sẽ chết, nhưng thuốc ổn định có thể kìm sự ăn mòn của nó, nên đổi công thức một chút, có lẽ sẽ giảm được độc tính. Munin bảo bệnh nhân nào có cô làm bác sĩ cũng là may mắn. Firtho gạt đi, vì không có gì chắc chắn trăm phần trăm, cô chỉ có thể thử, mà thời gian thì không còn, nên cô phải về chỉnh công thức ngay. Đó là <span class="clue" data-clue="firtho">phương thuốc của Firtho</span>.',
        'Firtho đi rồi, Lorin bảo cô ấy không nói ra, nhưng lo cho những người thợ chẳng kém ai. Ông cảm ơn Munin đã giúp vụ Cinderella, và Munin đáp đó không phải công của mình cô, vì chính Ashley đã dẫn cô tới sự thật, từng bước một. Nhắc tới Ashley, Lorin vẫn áy náy chuyện bắt cô thử giày, khi ông suýt còng tay cô đưa về đồn. Giá tìm được cô lúc này thì tốt, vì cô là nhân chứng quan trọng. Chỉ tiếc là Rex…',
        'Ông chưa nói hết thì Giám sát Rex bước vào. Rex vốn không ưa người ngoài nhúng tay vào việc của cảnh sát, nhưng ở vụ Cinderella, Thám tử có vẻ đã giúp được đôi chút, mà những người giữ luật cũng biết lẽ phải, nên các lần can thiệp trước đây của cô sẽ được bỏ qua. Còn cô trợ lý Ashley, dù là nạn nhân trong vụ xưởng, vẫn là nghi phạm trong vụ giết Evan King, biết cô ta ở đâu thì báo ngay. Munin đáp Ashley đã thôi làm trợ lý, cô không biết Ashley đi đâu. Rex bảo có hợp tác hay không thì cảnh sát vẫn có trách nhiệm điều tra. Đúng lúc ấy Lorin bước vào giữa hai người, bảo mình vừa nảy ra một ý cho vụ buôn lậu Silverium, hay là tung tin đã tìm được chứng cứ mới chỉ về phía người trong nội bộ UMI. Ông vừa nói vừa đưa Rex đi, một tay còn phẩy ra sau lưng, và Munin nhìn theo mà mỉm cười. Đó là <span class="clue" data-clue="lorin">sự che chở của Lorin</span>.'
      ]},
      { h: 'Chiếc giường trống', p: [
        'Cảnh sát đang truy tìm Ashley, không lâu nữa sẽ lần ra phòng khám, nên Munin quay về xem tình hình cô. Nhưng giường đã được dọn gọn, chăn gấp ngay ngắn, còn ống truyền dịch thì được rút ra, quấn cẩn thận rồi đặt sẵn một bên.',
        'Firtho về tới, cho biết Ashley tỉnh dậy rồi đi, không một lời từ biệt. Lúc ấy cô không có ở đây, nhưng có người thấy Ashley đi một mình. Chưa khỏi đã chạy khắp thành phố, đúng là chủ nào tớ nấy. Munin hỏi Ashley có để lại lời nhắn gì không, Firtho bảo không có gì cả; cô ấy xưa nay vẫn bướng, chắc không muốn bị tìm thấy.'
      ]},
      { h: 'Nhà tù Hải quân', p: [
        'Lúc tỉnh dậy, trong đầu Ashley còn vọng một giọng nói: em không cần một mình gánh cả thế giới, phần còn lại để chị lo. Cô vẫn còn sống, và trên người là bộ quần áo Thám tử mua cho cô. Nhưng ngoài kia, người ta đang bàn tán rằng Vorch định rửa sạch tên tuổi.',
        'Trong nhà tù Hải quân, Ashley vào phòng giam trong bộ đồng phục cai ngục. Vorch thấy có người tới thì mừng rỡ, tưởng UMI phái tới đưa mình ra, rồi xin lỗi vì quên phép tắc, bởi ở trong này lâu quá. Ngoài những gì UMI trả, ông còn bảy tám biệt thự ở quê và một khoản tiết kiệm lớn, đưa ông ra thì tất cả là của người ấy. Tới khi nhận ra người đứng trước mặt, ông mới van xin tha mạng. Tóc Ashley hóa vàng, lửa bùng lên khắp phòng giam, và tiếng thét của Vorch tắt trong biển lửa. Giữa đám cháy, Ashley khẽ gọi Rachel, Miya, mọi người, trong lúc lính gác cầm dùi cui ùa tới, hô nhau đừng để kẻ giết người thoát.',
        'May mà Munin đuổi kịp cô. Vừa biết Ashley rời phòng khám, Munin đã đoán ngay cô sẽ đi tìm Vorch, mà vào nhà tù Hải quân thì đừng mong ra được mà sống. Ashley bảo cô vốn không định ra. Cô đã đọc bài báo của Grimm, và biết Thám tử đã làm cho cô nhiều hơn cô từng dám nghĩ, nhưng Thám tử cũng là người cản đường cô. Vì vậy, màn cuối này cô phải tự mình làm.'
      ]},
      { h: 'Những cảnh sát giả', p: [
        'Munin chợt thấy xung quanh im ắng quá. Một nhóm người mặc đồng phục cảnh sát vây lại, tuyên bố cô Ashley bị bắt vì tình nghi giết ông Vorch, nghi phạm đang bị tạm giam. Ashley bảo Munin không cần phải… nhưng Munin nhắc rằng cô đã nói rồi, từ giờ phần còn lại để cô lo. Bọn kia bèn hỏi Thám tử có biết che giấu tội phạm bị truy nã thì sẽ ra sao không.',
        'Thay vì trả lời, Munin nhận xét rằng quy trình của cảnh sát là vây hình quạt, súng chĩa vào giữa, người đứng người quỳ. Cách bọn chúng đứng thì dễ bắn nhầm vào nhau, vậy mà chúng chẳng bận tâm, vì chúng đâu phải cảnh sát. Bị lật tẩy, bọn kia ra lệnh giết Thám tử, bắt lấy nàng công chúa. Sức mạnh của chúng là của những kẻ đã qua biến đổi Silverium. Chúng là Kẻ Thuần khiết.',
        'Munin và Ashley đánh bật từng đợt một. Khi Munin hỏi có phải Paraffin phái chúng tới không, một tên hấp hối đáp rằng sự thuần khiết là con sóng lên xuống, đẩy lùi được một đợt sóng chứ không ngăn nổi biển. Kế hoạch của chúng chỉ mới bắt đầu, và đến ngày ấy, mọi thứ không thuần khiết sẽ bị xóa sạch.'
      ]},
      { h: 'Nàng công chúa', p: [
        'Bọn chúng chết cả rồi, nhưng quanh đây có thể còn nữa, nên Munin bảo cứ để cảnh sát dọn dẹp, Ashley hãy lên xe về văn phòng ngay. Trên đường, cô kể đó là bọn Thuần khiết, và một trong những kẻ cầm đầu, Paraffin, đứng sau mọi chuyện ở xưởng. Vorch dùng công nhân buôn lậu Silverium chỉ để kiếm lời, còn bọn Thuần khiết hợp tác với hắn vì một mục đích sâu xa hơn: chúng muốn dùng Silverium biến đổi con người, vượt khỏi giới hạn của xác thịt để đạt tới sự bất tử.',
        'Ashley không hiểu nổi hai chữ ấy. Silverium là độc dược, Rachel, Miya, ai cũng chết cả, vậy mà cô cũng bị tiêm, cũng đổ bệnh như họ, sao cô vẫn sống? Đêm ấy ở nhà kho bỏ hoang, cô đã bò trở vào trong, ngọn lửa thiêu rụi họ, sao cô không chết cùng họ? Munin nhắc lại lời Firtho, rằng vết thương của Ashley tự lành, rồi tới khả năng điều khiển lửa của cô. Silverium đã nhào nặn lại cô hoàn toàn. Ashley là vật thí nghiệm thành công duy nhất của chúng, là nàng công chúa mà chúng nhắc tới.',
        'Ra là vậy. Chúng coi họ như kiến, tiêm Silverium, đứng nhìn họ chết, đốt xác họ, chỉ để tạo ra một con quái vật như cô. Munin bảo bọn Thuần khiết là lũ điên ám ảnh sự bất tử, ẩn trong bóng tối mà tay chân len lỏi khắp nơi, và chặn chúng lại chính là lý do cô quay về Silvernia. Nghe thế, Ashley hiểu ra lý do thật Munin điều tra vụ Cinderella, và cũng hiểu vì sao Munin bắn mình: để moi được tin về bọn Thuần khiết từ Vorch. Munin xin lỗi. Ashley bảo không sao, hai người giống nhau, đều có mục tiêu không thể buông bỏ, vả lại cô cũng từng tấn công Munin bằng thuốc mê. Coi như hòa.',
        'Nhưng chuyện trước mắt thì chưa hòa được. Ashley vốn đã là nghi phạm số một vụ giết Evan King, giờ Vorch chết, cảnh sát sẽ dốc toàn lực truy tìm cô, còn bọn Thuần khiết cũng đã nhắm vào cô. Ashley bảo cô đã nghĩ kỹ: ngày mai cô sẽ rời Silvernia, lần theo dấu Paraffin từ lò thiêu, vì không thể để bọn Thuần khiết sống. Munin bảo như thế là tự đẩy mình vào chỗ trơ trọi. Bọn Thuần khiết không phải Vorch, chúng có tổ chức, có nhiều sào huyệt, sát thủ của chúng đã qua biến đổi Silverium, một mình Ashley không địch nổi. Ashley biết, và chính vì thế mới phải là cô, vì cô không chết được. Cô là quái vật.',
        'Munin bảo Ashley có thể ở lại với cô, cô sẽ gom chứng cứ, giúp Ashley ẩn náu, rồi hai người cùng đối đầu bọn Thuần khiết. Ashley đáp Thám tử đã giúp cô quá nhiều rồi. Là thám tử giỏi nhất Silvernia, đi tìm sự thật và giữ công lý là việc cả đời của Munin. Ashley từng cầu một người hùng như thế tới cứu họ, từng mỏi mòn chờ ngày công lý tới, nhưng giờ cô chọn đi tìm công lý theo cách của mình. Munin hỏi nếu mình ngăn thì sao, và Ashley bảo Thám tử không ngăn được đâu. Vậy ít ra hãy để Munin vạch đường đi, để không ai bám theo được, và ngày mai cô sẽ tiễn Ashley ra khỏi thành phố. Văn phòng có đủ thứ Ashley cần, cứ thu xếp đồ đạc, thiếu gì thì bảo Alf.'
      ]},
      { h: 'Câu đố còn dang dở', p: [
        'Alf chạy tới báo rằng tóc Ashley hóa vàng, người cô ấy như đang bốc lửa. À, Alf hiểu rồi, là phép thuật, Ashley biến thành Cinderella phải không? Rồi Alf bảo mình nghe Ashley nói sắp đi, nhưng lần trước Ashley đi, trông cô ấy buồn lắm, nên Alf không biết Ashley có thích làm trợ lý cho chủ nhân hay không. Munin nghĩ là có. Vậy thì Alf càng không hiểu, sao người ta lại chọn không làm điều mình thích.',
        'Alf nói đúng. Ashley chưa bao giờ dám theo đuổi điều mình muốn, và cô vẫn bị nhốt trong chính câu đố cô từng đố Munin. Munin phải tìm cách gỡ gánh nặng đè lên lòng cô, mà Bí ẩn bạc bị trộm có lẽ chính là lối vào.',
        'Vì vậy cô ôn lại từng chi tiết của câu đố. Trước hết là <span class="clue" data-clue="rich">người giàu có</span> cất bạc vào két, rồi tới <span class="clue" data-clue="key">chiếc chìa khóa</span> ông ta giữ không rời, chưa ai đụng tới. Tiếp theo là <span class="clue" data-clue="coins">số đồng bạc</span> trong két, tới lúc mở ra chỉ còn lại ít vụn. Và sau cùng là <span class="clue" data-clue="ants">những con kiến bị hiến tế</span>, ăn bạc xong, vừa bò ra khỏi két đã bị đốt thành tro.'
      ]}
    ],
    deduction: {
      intro: 'Trong cung điện ký ức, Munin bày lại câu đố của Ashley. Lời giải thì đã có từ trên chuyến tàu, nhưng điều cô cần bây giờ là một cái kết khác.',
      steps: [
        { q: 'Chủ của chiếc két là ai?', uses: ['rich'], p: [
          'Người giàu có trong câu đố, đầu mối đầu tiên. Có thể ông ta nói dối, trong két vốn chẳng có bạc, chỉ để vu cho gia nhân? Nhưng chủ tớ không thù oán nên ông ta chẳng có lý do, vậy bạc đã thật sự nằm trong két.'
        ]},
        { q: 'Mở két bằng cách nào?', uses: ['key'], p: [
          'Chiếc chìa khóa chưa ai đụng tới. Kẻ trộm muốn làm chìa giả thì phải có chìa thật trong tay, mà người giàu giữ nó không rời. Như vậy, không ai mở cửa két cả.'
        ]},
        { q: 'Trong két có gì?', uses: ['coins'], p: [
          'Những đồng bạc. Có thể bạc ở thể lỏng nên rỉ ra qua các khe? Nhưng người ta cất bạc vào két là để giữ nó, chẳng ai chọn một cái két để của cải chảy mất. Câu hỏi này dường như ám chỉ một điều sâu xa hơn, và có lẽ còn một lời giải khác.'
        ]},
        { q: 'Vậy bạc đã bị trộm bằng cách nào?', uses: ['ants'], p: [
          'Kiến ăn bạc. Chúng bò qua khe cửa, tiết axit hòa tan bạc rồi nuốt vào, và khi chúng rời khỏi két, người ta đốt chúng để lấy lại bạc từ đống xác cháy đen. Đó là lời giải của câu đố, cũng là một ngụ ngôn tàn nhẫn về vụ Cinderella, về những năm tháng cay đắng Ashley đã sống qua. Ashley khóa chặt lòng mình để sự tàn nhẫn của người khác không chạm tới được nữa, nhưng Munin không chịu cúi đầu trước một thế giới lạnh lùng, vô cảm. Vì họ, vì cô ấy, Munin sẽ nắm lấy cái kết cổ tích đang trôi đi ngay ngoài tầm tay.'
        ]},
        { q: 'Munin không để câu chuyện kết thúc ở đây. Những người bị vùi dưới các trang sách ấy thì sao?', uses: ['lorin', 'grimm', 'firtho'], p: [
          'Firtho đang nghiên cứu một phương thuốc giảm độc Silverium, và với tài y thuật của cô, sớm muộn gì những người thợ cũng sẽ được chữa. Grimm đã xé tấm màn che UVW, bài báo của cậu là chiếc chìa mở cửa dư luận, mà sự thật một khi đã được nhìn thấy thì không giấu đi được nữa. Còn cảnh sát tuy đã nhận diện Ashley trong vụ Evan King, nhưng Munin vẫn nhớ ánh mắt hiểu ý Lorin nhìn cô. Công lý vốn lạnh lùng, nhưng cũng có lúc biết động lòng, nên có lẽ Lorin sẽ có cách.',
          'Vậy thì cái kết của câu chuyện nên là thế này: gã quản gia mới là thủ phạm thật sự của vụ bạc bị trộm. Có bạn bè giúp sức, đến một con kiến cũng có thể ngậm lấy tự do giữa hai hàm.'
        ]}
      ]
    },
    ending: { h: 'Con kiến bước ra khỏi két', img: 'true',
      line: 'Con kiến vội vã bò ra khỏi chiếc két.',
      p: [
        'Những ngày sống dưới cái bóng ấy sắp qua rồi.',
        'Từ nay, cô chỉ sống cho chính mình.'
      ]},
    after: [
      { h: 'Chiếc váy vải rèm', p: [
        'Trong lúc ấy, Ashley đã thay đồ. Chiếc váy cô mặc là quà Rachel và Miya tặng hồi còn ở xưởng, may từ rèm vải hoa in, theo một mẫu họ thấy trên tạp chí thời trang, và cô chưa bao giờ nghĩ sẽ có dịp mặc nó. Họ từng định cùng nhau tới Quadric Emporium, mỗi người mặc chiếc váy của mình. Cô chỉ ước…'
      ]},
      { h: 'Lời giải mới', p: [
        'Sắp tới giờ, Munin tới hỏi Ashley đã thu xếp xong chưa, rồi hỏi cô có nhớ câu đố hôm phỏng vấn đầu tiên không, Bí ẩn bạc bị trộm. Ashley bảo Thám tử đã biết lời giải rồi, câu đố chẳng còn ý nghĩa gì. Nhưng Munin nói mình đã viết lại nó, và giờ câu đố có một lời giải mới.',
        'Bí ẩn bạc bị trộm đã được giải. Nhà báo đã đưa sự thật lên mặt báo. Viên chánh thanh tra biết đó không phải lỗi của con kiến, nên để nó lọt qua khe cửa, còn bác sĩ thì đang cứu những con kiến đổ bệnh vì ăn bạc. Một con kiến rời khỏi dinh thự của người giàu. Nó không còn là công cụ của ai nữa. Hôm nay nó bắt đầu lại từ đầu, và từ nay, nó sống cho chính mình.',
        'Bắt đầu lại sao được, Ashley hỏi. Rachel, Miya đáng được hạnh phúc, vậy mà đã chết để bảo vệ cô, lẽ nào cô có thể gạt họ đi mà sống vô tư? Munin bảo đời chẳng bao giờ vô tư. Lời giải mới không làm vơi đi nỗi day dứt và đau đớn của cô, vì đó là thập giá cô phải mang, cái giá của người sống sót. Con đường cô chọn là con đường khó nhất, mang trên lưng hy vọng của những người đã khuất, lưu lạc, không tên, không nơi gọi là nhà. Nhưng đó là cuộc chiến cô đã chọn. Ashley hỏi cô nên làm gì. Munin đáp: em đã biết câu trả lời rồi.'
      ]},
      { h: 'Những người tới tiễn', p: [
        'Alf chạy vào báo có người tới gặp Ashley, chính Alf đã bảo họ tới. Alf còn làm bánh mì, lần này không bỏ muối, đã nếm thử rồi, ngọt lắm. Firtho đưa cô thuốc trung hòa độc Silverium, dặn băng không được quấn lâu kẻo nhiễm trùng, phải thay thường xuyên. Lorin chuyển lời rằng Giám sát Rex không tới được, nhưng mong cô bảo trọng. Rồi có tiếng gọi mọi người đứng vào chụp chung một tấm, và Ashley cảm ơn họ, cảm ơn rất nhiều. Đã đến giờ đi, chậm nữa là lỡ chuyến xe ray.'
      ]},
      { h: 'Trạm xe ray', p: [
        'Trên đường ra trạm, Munin nhắc rằng đường của Ashley còn dài và khó mà bằng phẳng, vì ra khỏi thành phố là cô phải tự lo cho mình. Rồi cô dặn lại lộ trình một lần nữa. Ashley sẽ đi xe ray lên phía bắc, trước rạng sáng tới ga cuối của tàu hàng ở Thượng Flocculent, đổi sang tàu đi về phía đông, ban đêm họ không soát vé, rồi xuống ở bến cảng Hạ Flocculent, nơi Munin đã thu xếp sẵn một chuyến phà đưa cô ra khỏi Silvernia. Xe ray, tàu hỏa, phà, ba chặng đường khác nhau, nên ai muốn bám theo cũng chẳng dễ. Munin còn đánh dấu lộ trình trên bản đồ, kèm mấy phương án dự phòng.',
        'Khi xe sắp tới, Ashley gọi Munin lại, bảo cô thật sự, thật sự rất thích cùng Thám tử phá án. Phá vụ này cùng Munin là lần đầu cô thấy muốn ở lại, không muốn rời bỏ thế giới này, không muốn chết, cũng không muốn mãi đuổi theo báo thù. Cô không biết đó là tình yêu, hay chỉ là người sắp chết đuối bám lấy thứ duy nhất giữ mình nổi. Hồi ở xưởng, Rachel và Miya vẫn bảo ai đưa được họ ra khỏi chốn ấy sẽ là hoàng tử của họ, nhưng Ashley không chắc, vì biết ơn không phải là yêu. Cô muốn chứng minh cảm giác này hơn cả lòng biết ơn vì được cứu, rằng đó là một sợi dây giữa hai người ngang hàng, dù cô ở đâu, là ai. Vì thế cô phải đi. Đợi tới khi cô học được cách tự tin đứng bên cạnh Munin, khi cô có thể đứng thẳng mà nói chắc chắn rằng…',
        'Ashley không nói hết câu. Cô bước tới thật gần, giữa những cánh hoa bay, và đúng lúc ấy một chiếc xe chạy ngang, che khuất cả hai, chỉ còn thấy hai đôi giày đứng sát vào nhau. Khi xe qua, Ashley đã quay lưng đi, còn Munin đứng sững, mắt mở to, chỉ thốt được “Ashley, chị…”. Từ trên bậc thềm nhà ga, Ashley ngoái lại, hứa một ngày nào đó sẽ quay về.',
        'Munin chần chừ một thoáng rồi chạy theo. Cô ra tới sân ga thì Ashley đã bước lên chiếc xe ray treo màu đỏ, mỉm cười nhìn cô qua khung cửa. Xe chuyển bánh. Munin đặt tay lên lan can nhìn theo, khẽ dặn cô bảo trọng, cho tới khi đường ray chỉ còn trống trơn giữa trời chiều.'
      ]},
      { h: 'Thư của Ashley', p: [
        'Vài ngày sau, có một lá thư gửi “Thám tử thân mến”. Ashley viết rằng vụ Cinderella đã khép lại, và cô không còn bị cảnh sát truy nã. Cô không ngờ ngài Giám sát lại khoan dung đến thế, nên đoán chính Munin và Chánh thanh tra Lorin đã thuyết phục được ông. Dù vậy, khi mọi chuyện đã yên, cô định ra đầu thú để nhận hình phạt mình đáng chịu.',
        'Cô đoán Alf đã thành trợ lý mới của Munin. Chắc chữ Alf vẫn rối như canh hẹ, nhưng cô nghĩ Alf sẽ làm tốt, và nếu Alf có viết tên cô, xin Munin nhìn kỹ giùm cô một chút.',
        'Cô cũng nghe tin bác sĩ Firtho đã tìm ra cách chữa nhiễm độc Silverium. Firtho hẳn sẽ lại bảo chẳng gì chắc chắn trăm phần trăm, chỉ có thể thử, nhưng Ashley tin cô ấy sẽ thử mãi cho tới khi mọi người đều được về nhà bình an, nên nhờ Munin cảm ơn cô ấy giùm.',
        'Còn nhờ bài báo của Grimm, UMI chịu sức ép dư luận chưa từng có, và một nữ công nhân đã được đề bạt làm trưởng bộ phận sản xuất. Ashley mong xưởng đã hoạt động trở lại, và sau ngần ấy nỗ lực, những người thợ cuối cùng cũng có một tương lai tốt hơn.',
        'Nhưng điều cô thật sự muốn nói là cô vẫn ổn. Cô chưa quên những gì Munin đã dạy, và sẽ không bao giờ quên, nên cô sẽ cố hết sức cho tới ngày hai người gặp lại. Cuối thư, cô chỉ ký một chữ: Ashley.'
      ]},
      { h: 'Người giữ mộ', p: [
        'Khép lá thư lại, Munin tìm về một nơi đã lâu không ghé: khu nghĩa trang yên tĩnh trong cung điện ký ức của mình. Người giữ mộ Morgane nhận xét cô có vẻ khá hơn lần trước. Munin kể mình vừa phá xong một vụ và đang tập một việc mới, hình như gọi là nghỉ ngơi. Morgane bèn thử cô vài câu: cô là ai, đây là đâu, tôi là ai. Hai người gặp nhau ba năm trước, khi tâm trí Munin còn rối bời vì ác mộng, và chính Morgane đã dạy cô cách làm chủ nó, cách cất đi những ký ức cô chưa chịu nổi.',
        'Morgane nói sức mạnh của Munin đang lớn dần, vì cô đã chạm được vào cung điện ký ức của người khác. Munin vẫn tưởng những ảo ảnh kia là tác dụng phụ của thuốc ổn định, nhưng Morgane bảo không, đó là ký ức thật của những người ấy, phần nằm dưới bề mặt mà họ không cho ai thấy. Có điều cô chưa kiểm soát được, và lúc này cũng chưa chịu nổi.',
        'Mỗi ngôi mộ ở đây là một ký ức Munin không muốn quên, và trong số đó có ngôi mộ cô dựng cho chính mình và em trai. Morgane hỏi vì sao. Munin đáp nơi này đánh dấu điểm cuối của hai chị em, để nhắc cô đừng bỏ cuộc trên đường tìm sự thật, rồi sau cùng mang bí ẩn ấy xuống mồ. Morgane hiểu, và hứa sẽ giữ ngôi mộ này cho tới ngày cô thật sự cần đến nó.'
      ]}
    ],
    clues: [
      { k: 'rich', vn: 'Người giàu có', en: 'Rich Man', d: 'Người giàu có nhắc tới trong “Bí ẩn bạc bị trộm”. Có thể là một đầu mối để bắt đầu.' },
      { k: 'key', vn: 'Chìa khóa', en: 'Key', d: 'Chiếc chìa khóa nhắc tới trong “Bí ẩn bạc bị trộm”. Có thể là một đầu mối để bắt đầu.' },
      { k: 'coins', vn: 'Đồng bạc', en: 'Silver Coins', d: 'Những đồng bạc nhắc tới trong “Bí ẩn bạc bị trộm”. Có thể là một đầu mối để bắt đầu.' },
      { k: 'ants', vn: 'Những con kiến bị hiến tế', en: 'Sacrificial Ants', d: 'Kiến ăn bạc, bị đốt khi rời khỏi két để lấy lại bạc từ xác cháy của chúng. Đó cũng là một ngụ ngôn tàn nhẫn về vụ Cinderella, về những năm tháng cay đắng Ashley đã sống qua.' },
      { k: 'lorin', vn: 'Sự che chở của Lorin', en: 'Lorin\'s Protection', d: 'Là nghi phạm trong vụ cái chết của vị thám tử đang lên, Ashley giờ đã bị để mắt. Munin vẫn nhớ ánh mắt hiểu ý Lorin nhìn cô. Công lý vốn lạnh lùng, nhưng cũng có lúc biết động lòng; có lẽ Lorin sẽ có cách.' },
      { k: 'grimm', vn: 'Bài báo của Grimm', en: 'Grimm\'s Report', d: 'Grimm đã xé tấm màn che UVW, phơi bày chuyện bóc lột công nhân có hệ thống và đường dây buôn lậu Silverium. Ngòi bút của cậu là chiếc chìa mở khóa sự thờ ơ của công chúng. Trước cơn phẫn nộ của dân chúng, Vorch buộc phải đối mặt công lý.' },
      { k: 'firtho', vn: 'Phương thuốc của Firtho', en: 'Firtho\'s Remedy', d: 'Firtho đang tìm một phương thuốc làm giảm nồng độ Silverium trong cơ thể. Tài y thuật của cô là ngọn đèn soi vào những vùng khoa học còn mù mờ. Cô đã làm dịu nỗi đau của những người thợ, nhưng chặng đường tới phương thuốc thật sự thì cô vẫn phải đi một mình.' }
    ]
  },
  {
    id: 'lorins-troubles',
    code: 2001,
    title: 'Rắc rối của Lorin',
    orig: 'Lorin\'s Troubles',
    chain: 'Vụ lẻ',
    place: 'Sở Cảnh sát River · Silvernia',
    board: A + 'boards/board-2001.webp',
    lqip: A + 'boards/board-2001-lqip.webp',
    cloth: '#2b2d33', foil: '#d6d2c4', accent: '#c9a45c',
    deck: 'Chánh thanh tra Lorin bó tay trước một băng côn đồ. Một người như ông, lẽ ra phải dẹp chúng dễ dàng.',
    brief: 'Một băng côn đồ quấy phá dân phố, và Chánh thanh tra Lorin lại không trị nổi chúng. Mặt ông còn mang vết thương. Đằng sau rắc rối ấy là gì?',
    story: [
      { h: 'Bàn làm việc của Chánh thanh tra', p: [
        'Trước cổng Sở Cảnh sát River, một viên cảnh sát cứ đi tới đi lui. Anh vừa viết xong bản báo cáo về vụ người sói ở xe diễu hành, nhưng biết chắc Chánh thanh tra sẽ không ưng, mà nộp vào thì thế nào cũng bị giảng cả buổi, nên Thám tử nhận mang giúp. Vào tới nơi, cô thấy Chánh thanh tra Lorin đã ngủ gục trên bàn. Chính ông là người gọi cô quay lại Silvernia để lo vụ án, và lúc nào cũng vùi đầu vào công việc, tới mức giờ ngủ luôn trên đống giấy tờ.',
        'Đây là dịp tốt để xem kỹ chỗ làm việc của ông. Cốc cà phê chưa đụng tới vẫn còn bốc chút hơi, nên hẳn ông chỉ vừa mới thiếp đi. Bên cạnh là đôi găng đấm bốc ông yêu thích, dùng nhiều năm đã sờn, rách và thủng mấy chỗ. <span class="clue" data-clue="glove">Găng đấm bốc của Lorin.</span>',
        'Cạnh đó là một chồng hồ sơ đang chờ xử lý, tờ nào cũng có ghi chú và chữ ký của Lorin. Trong số ấy có một đơn khiếu nại của người dân, nói rằng một băng côn đồ gây rối, làm ồn và phá hoại của công. Cảnh sát đã nhắc nhở bằng lời, nhưng dân vẫn tiếp tục báo bị quấy phá, nên vụ việc cần theo dõi thêm. Cuối đơn là lời phê và chữ ký của Lorin, nét chữ rất đẹp. <span class="clue" data-clue="complaints">Đơn khiếu nại của dân phố.</span>',
        'Lorin choàng tỉnh, xin lỗi vì ngủ quên rồi vội đi họp, và lúc ấy Thám tử mới thấy miếng băng trên mặt ông. Vết bầm nhỏ, chẳng phải do người sói nào gây ra. Một viên cảnh sát kể rằng dân báo có đám côn đồ ăn mặc lạ gây rối trong phố, Chánh thanh tra tới đuổi thì bị chúng quay lại đánh. Lorin gạt đi, bảo đó là chuyện vặt, Thám tử không cần dính vào. <span class="clue" data-clue="wound">Vết thương của Lorin.</span>',
        'Nhưng Thám tử biết rõ, nếu muốn thì ông thừa sức đánh cho bọn chúng bầm dập, vậy sao ông không ra tay? Ông lúng túng, không nói được. Thấy thế, cô bảo ông đã mời cô về, lại còn vất vả tìm trợ lý cho cô, nên coi như cô trả nợ, việc này cứ để cô lo.'
      ]},
      { h: 'Bộ ba rắc rối', p: [
        'Dẹp mấy tên côn đồ ngỗ nghịch thì có gì khó, Thám tử nghĩ, và cô bắt đầu lần theo thông tin trong đơn khiếu nại.',
        'Người viết đơn kể hôm qua cảnh sát có tới mà đám ấy chẳng sợ, nên giờ ông chỉ lo chúng quay lại trả thù; chúng hay tụ tập quanh tòa nhà bên phải. Một người qua đường thì chỉ hướng cho cô, bảo có ba đứa, mỗi đứa một màu áo, không lẫn vào đâu được. Tìm thấy chúng rồi, Thám tử hỏi có phải chúng đã đánh một cảnh sát hôm qua. Chúng hỏi lại thì sao nào, rồi chạy biến, thách cô đuổi theo. Chúng chạy nhanh thật, nhưng có đường tắt nên cô vẫn đuổi kịp.',
        'Trong hang ổ, cả bộ ba Alex, Bobo và Caesar ra vẻ ghê gớm hết mức, nhưng sau một trận đánh thì đứa nào cũng hết hung hăng. Một đứa còn gào lên trước bức vẽ trên tường, xin cô đừng xóa, vì đó là Chúa tể Silverfist: cứ bẻ gãy thân này, nhưng tinh thần thì đừng hòng. Với một tên côn đồ đường phố, câu ấy nghe sâu sắc đến lạ. Rồi Thám tử nhận ra trên áo chúng nửa cái huy hiệu, trông như của Trường Luyện kim.',
        'Khi cô hỏi Silverfist ở đâu, chúng bảo chẳng ai tìm được nữa, vì ông ấy đã đi mãi rồi. Thấy có đánh thêm cũng vô ích, Thám tử đổi cách. Cô nói mình là thám tử tư, không phải cảnh sát, nên nếu chúng hứa thôi gây rối, cô sẽ tìm Silverfist giúp, còn chúng thì lo học hành cho tử tế, đừng học thói đầu đường xó chợ.',
        'Muốn biết “Silverfist” thực ra là ai, manh mối đầu tiên nằm ở bức vẽ graffiti gần đó. Đám côn đồ đã vẽ lên tường một người đàn ông bị che mặt, và có vẻ người này mang ý nghĩa đặc biệt với chúng. Hình dáng ấy, nhất là cánh tay đeo găng đấm bốc, trông cứ quen quen. <span class="clue" data-clue="wall">Bức tường graffiti.</span>',
        'Chúng quý bức vẽ này nhất, bởi trên đó có chữ ký của “Silverfist”. Có điều chữ ký xiêu vẹo, như viết bằng tay không thuận. <span class="clue" data-clue="tag">Chữ ký trong hang ổ.</span>'
      ]}
    ],
    deduction: {
      intro: 'Một băng côn đồ đang quấy phá dân phố. Nhưng vì sao Chánh thanh tra Lorin lại không trị được chúng?',
      steps: [
        { q: 'Vì sao Lorin không dẹp nổi mấy tên côn đồ?', uses: ['wound', 'complaints'], p: [
          'Một đám du côn lập băng quấy nhiễu dân phố, và khi Lorin tới khuyên răn thì bị chúng đấm cho một cú. Việc này ông nắm rất rõ, vì chính tay ông đã phê và ký vào đơn khiếu nại, nét chữ rất đẹp.',
          'Với một người như Lorin, mấy cậu thiếu niên gây rối này lẽ ra chẳng làm khó được ông. Vậy điều gì đã ngăn ông lại?'
        ]},
        { q: '“Silverfist” là ai?', uses: ['glove', 'wall', 'tag'], p: [
          'Chữ ký trên bức vẽ gần như không đọc được, như thể viết bằng tay không thuận, vậy mà dáng mấy chữ, nhất là chữ S và R, lại quen đến lạ. Đôi găng đấm bốc cũ của Lorin thì giống hệt chiếc găng trên hình người vẽ trên tường hẻm.',
          'Đám côn đồ đã vẽ lên tường bóng dáng của người mà chúng gọi là “Silverfist”, nên rất có thể Silverfist chính là Lorin.'
        ]}
      ]
    },
    ending: { h: 'Sự thật sau rắc rối', img: 'wall',
      line: 'Một bóng người quen thuộc trên tường, và một nét chữ quen thuộc.',
      p: [
        'Bức graffiti ngoài phố vẽ một dáng người khá quen, còn chữ ký của Chánh thanh tra thì có nét na ná chữ ký của Silverfist. Ghép hai điều ấy lại, sự thật đằng sau những rắc rối của Lorin cuối cùng đã lộ ra.',
        'Khi Thám tử thử đặt chiếc găng cạnh bức vẽ trong tâm trí, hình dáng giống hệt nhau, đến dòng chữ khắc ở cổ găng cũng chính là dòng chữ ấy. Đó là lý do Lorin không đỡ đòn khi bị chúng đánh. Lorin thở dài, vì ông đã định mang bí mật này xuống mồ. Thám tử không cười ông. Cô chỉ bảo có đánh mãi thì đám trẻ ấy cũng không chừa, nên muốn trị chúng phải dùng chính thần tượng của chúng.'
      ]},
    after: [
      { h: 'Lời nhắn của Silverfist', p: [
        'Lorin nhất quyết không đóng vai Silverfist nữa, bởi ông đã thề bỏ hẳn chuyện ấy, mà ông bây giờ cũng khác xa Lorin của mười năm trước. Nhưng bọn chúng chỉ là học trò, cần một người chỉ đường, và có ai bảo ông phải lộ mặt đâu? Thám tử bảo ông cứ mang chiếc găng theo.',
        'Bộ ba đã chờ sẵn, vừa thấy Lorin liền la lên rằng biết ngay cô theo phe cớm, rồi lao vào đánh thêm một trận. Xong xuôi, Thám tử nói mình đã liên lạc được với Silverfist, nhưng vì nhiều lẽ ông không tới được, chỉ nhờ cảnh sát chuyển lại món đồ này và một lời nhắn. Chúng không tin, bèn thử bằng một câu hỏi: trận cuối, Silverfist dùng găng gì? Lorin đáp ngay là tay không. Thế là chúng tin, Chúa tể Silverfist còn sống thật.',
        'Lời nhắn là hãy quay lại trường học, kèm theo một mật mã để tìm ra chỗ Silverfist đang ở, mà muốn giải thì cần đủ thứ kiến thức trên lớp. Bộ ba đoán ông đang bị giam ở đâu đó. Lorin dặn nếu còn gặp chúng gây rối thì ông sẽ bắt, và nói thêm rằng chắc bọn chúng cũng chẳng đủ sáng dạ mà giải. Chúng hậm hực thề sẽ giải được, cứu Silverfist ra rồi quay lại đánh cho cớm một trận, còn Lorin thì bảo ông sẽ chờ.',
        'Khi chỉ còn hai người, Lorin hỏi Thám tử thấy ông dỗ trẻ con có khéo không, và cô đáp là khéo đến bất ngờ. Ông kể ngày xưa mình cũng mê phá án, giải đố, làm anh hùng, săn kho báu như chúng, và chính hồi ấy ông đã khắc mấy chữ lên găng. Giờ găng đã trao, Silverfist đã sống lại, ông chỉ mong chúng tin mà sống cho tử tế, nên nhờ Thám tử thỉnh thoảng ghé xem chúng.',
        'Sau đó Thám tử tìm lại đám côn đồ để nói chuyện một chút. Chúng xin lỗi vì đã coi thường cô, hứa từ mai không trốn học nữa, dù đứa thì có vé xem nhạc tuần sau, đứa thì thức khuya quen rồi không dậy nổi. Rồi chúng bàn nhau rằng trong lúc Chúa tể Silverfist còn bị giam thì cần một thủ lĩnh mới, một người thầy đúng nghĩa, vừa mạnh vừa nhanh, lại có cánh tay bạc: Quý cô Silverarm! Chúng còn đòi cuối tuần tới nhà cô liên hoan. Thám tử bảo mình phải đi rồi, nhưng chúng vẫn lũ lượt chạy theo sau.'
      ]}
    ],
    clues: [
      { k: 'wound', vn: 'Vết thương của Lorin', en: 'Lorin\'s Wound', d: 'Lorin dán băng lên một vết thương trên mặt. Vết thương nhỏ, khó mà do người sói gây ra. Có vẻ ông bị bầm khi cố bắt một tên côn đồ.' },
      { k: 'complaints', vn: 'Đơn khiếu nại của dân phố', en: 'Citizen\'s Complaints', d: 'Một người dân phản ánh có băng côn đồ gây rối, làm ồn và phá hoại. Đã nhắc nhở bằng lời nhưng vẫn bị quấy phá; cần theo dõi thêm. Cuối hồ sơ có lời phê và chữ ký của Lorin.' },
      { k: 'glove', vn: 'Găng đấm bốc của Lorin', en: 'Lorin\'s Weapon', d: 'Chiếc găng đấm bốc Lorin yêu thích, sờn cũ sau nhiều năm dùng.' },
      { k: 'wall', vn: 'Bức tường graffiti', en: 'Graffiti Wall', d: 'Tranh tường do đám côn đồ vẽ: một người đàn ông bị che mặt, như vật tổ tinh thần của chúng. Hình dáng, nhất là cánh tay đeo găng đấm bốc, trông khá quen.' },
      { k: 'tag', vn: 'Chữ ký trong hang ổ', en: 'Graffiti Tag in Hideout', d: 'Bức vẽ đám côn đồ quý nhất vì có chữ ký của “Silverfist”. Chữ ký xiêu vẹo, như viết bằng tay không thuận.' }
    ]
  },
  {
    id: 'death-of-a-writer',
    code: 2002,
    title: 'Cái chết của nhà văn',
    orig: 'Death of a Writer',
    chain: 'Thử thách của hội Red Herring',
    place: 'Khách sạn Viola Tricolor · Khu Boutique, phố Four Crowns',
    board: A + 'boards/board-2002.webp',
    lqip: A + 'boards/board-2002-lqip.webp',
    cloth: '#1c2440', foil: '#d8c08a', accent: '#8aa1d6',
    deck: 'Một quý ông chết trong phòng khách sạn, và hai nghi phạm đều có điều cần giấu.',
    brief: 'Hội Red Herring mở thử thách suy luận đầu tiên: một nhà văn chết trong phòng khách sạn lúc chín giờ tối, nhưng một tiếng sau vẫn có người thấy ông bước ra khỏi phòng.',
    story: [
      { h: 'Lời rao trên phố', p: [
        'Ở khu Boutique trên phố Four Crowns, một người dẫn trò đang rao lớn về một căn phòng, một thi thể và hai nghi phạm, trong khi công lý thì vẫn treo lơ lửng.',
        'Thám tử dừng lại hỏi có phải khách sạn Viola Tricolor vừa xảy ra án mạng không. Hóa ra đây là thử thách suy luận hằng tháng của hội Red Herring, và ai tham gia cũng được phát một cuốn Sổ tay vụ án.',
        'Theo biên bản khám nghiệm trong sổ, người chết là một nam giới trưởng thành, một nhà văn viết tiểu thuyết đã ở khách sạn Viola Tricolor được một thời gian. Ông chết vào khoảng chín giờ tối qua vì một cú đánh mạnh vào sau đầu, và lúc được phát hiện, trên người không còn mảnh vải nào. <span class="clue" data-clue="particulars">Hồ sơ người chết.</span>',
        'Cuộc điều tra đã khoanh vùng còn hai nghi phạm chính, nên việc của Thám tử là chỉ ra ai trong hai người đã giết nhà văn. Cuối sổ có thêm một dòng ghi chú rằng đây là lần đầu hội Red Herring tổ chức sự kiện phá án, mong người chơi bỏ qua nếu diễn viên quên lời hay đạo cụ có sai sót.'
      ]},
      { h: 'Căn phòng dựng sẵn', p: [
        'Hiện trường là một phòng trong khách sạn, và nằm thay cho người chết là một ma-nơ-canh gỗ mượn từ tiệm quần áo. Bộ quần áo, giày và tất của nạn nhân đều đã biến mất. <span class="clue" data-clue="naked">Thi thể trần truồng.</span> Gần đó, một nhân viên khách sạn trông lúng túng ra mặt, mà Thám tử vẫn chưa rõ anh ta đóng vai gì trong vụ này.',
        'Khi soi đèn lên khung giường, cô thấy một đôi dấu giày in ở mặt trong thanh cuối giường, nghĩa là có ai đó đã nằm đây mà vẫn đi giày. <span class="clue" data-clue="bootprints">Dấu giày cuối giường.</span>',
        'Trong phòng còn một cánh cửa khóa, và sau khi mở được khóa, Thám tử tìm thấy cuốn sổ có tựa “Nhật ký của người chết”. Người viết than vì sao chỉ mình ông phải sống như thế, mang nỗi khổ từ nhỏ, uống sữa ăn thịt mà chẳng khá hơn, rồi cứ ôm bí mật trong lòng vì sợ lộ ra thì không biết sẽ ra sao. Ông còn tin rằng cả gã vệ sĩ cũng cười sau lưng mình. <span class="clue" data-clue="secret">Bí mật của nạn nhân.</span>',
        'Vì thế, trang nhật ký kết bằng một quyết định: ông sẽ không sống như vậy nữa, phải thay đổi, và việc đầu tiên là đuổi gã vệ sĩ. <span class="clue" data-clue="dismissal">Quyết định cho thôi việc.</span>',
        'Bên dưới còn sót mấy dòng góp ý của ban tổ chức, chê tựa đề có vấn đề, vì chẳng ai đặt tên nhật ký của mình như thể biết trước mình sắp chết, nên hãy đổi về tựa cũ. Người trả lời hứa sẽ sửa ngay, nhưng rốt cuộc chẳng ai sửa. Đạo cụ đúng là làm khá ẩu.'
      ]},
      { h: 'Những người trong cuộc', p: [
        'Có nhân chứng khai rằng mười giờ tối qua đã thấy nạn nhân ăn mặc chỉnh tề bước ra khỏi phòng. <span class="clue" data-clue="sighting">Nhân chứng thấy người chết.</span> Theo lời khai ấy, người bước ra cao đúng bằng tấm bìa ông McBarley. <span class="clue" data-clue="stature">Chiều cao trùng khớp.</span>',
        'Tấm bìa này là hình quảng cáo cỡ người thật của ông McBarley, và người ta đồn ai nhìn vào mắt ông sẽ được thần Suy luận ban cho cảm hứng. <span class="clue" data-clue="mcbarley">Tấm bìa ông McBarley.</span>',
        'Người phục vụ thì kể rằng nhà văn hầu như chẳng bao giờ cởi giày, mà cũng không cho ai đụng vào đôi giày da của mình. <span class="clue" data-clue="shoes">Nhà văn không rời đôi giày.</span>',
        'Hai nghi phạm lại khác nhau một trời một vực. Gã vệ sĩ to cao, vạm vỡ, cao hơn hẳn tấm bìa ông McBarley. <span class="clue" data-clue="bodyguard">Gã vệ sĩ cao lớn.</span> Trong khi đó, cô người yêu của nhà văn nhỏ nhắn, thấp hơn tấm bìa thấy rõ. <span class="clue" data-clue="girlfriend">Cô người yêu nhỏ nhắn.</span>',
        'Với chừng ấy manh mối, mạch suy nghĩ đã rõ, và Thám tử bắt đầu suy luận.'
      ]}
    ],
    deduction: {
      intro: 'Khi đặt các manh mối cạnh nhau, thời điểm tử vong có một chỗ mâu thuẫn rất rõ.',
      steps: [
        { q: 'Chết lúc chín giờ, sao mười giờ còn có người thấy?', uses: ['particulars', 'sighting'], p: [
          'Người đã chết lúc chín giờ thì không thể bước ra khỏi phòng lúc mười giờ. Vậy người mà nhân chứng tưởng là nạn nhân thật ra là ai?'
        ]},
        { q: 'Vì sao thi thể không còn mảnh vải nào?', uses: ['naked'], p: [
          'Quần áo của người chết biến mất, có lẽ vì hung thủ đã mặc chúng. Người mà nhân chứng thấy chính là kẻ giết người, khoác đồ của nạn nhân để đường hoàng rời khỏi phòng.',
          'Lời khai ấy còn cho biết một chi tiết quan trọng về hung thủ, là chiều cao. Ai có thể giả trang như vậy?'
        ]},
        { q: 'Người bước ra cao đúng bằng tấm bìa. Đó là ai?', uses: ['girlfriend', 'stature'], p: [
          'Gã vệ sĩ cao hơn hẳn tấm bìa, mà một người vạm vỡ thì không thể thu nhỏ lại trong một đêm, nên kẻ cao đúng bằng tấm bìa ông McBarley không thể là hắn. Như vậy chỉ còn cô người yêu.',
          'Hung thủ phải cao ngang tấm bìa, trong khi cô lại thấp hơn. Có nhiều cách để tạm thời cao thêm, chỉ cần chọn đúng cách. Vậy cô gái nhỏ nhắn ấy đã “cao lên” bằng cách nào?'
        ]},
        { q: 'Cô người yêu cao lên bằng cách nào?', uses: ['bootprints', 'shoes', 'secret'], p: [
          'Nhà văn quen đi nguyên giày cả lúc nằm, nên dấu giày cuối giường là của ông. Nhưng khi đem chiều cao của ông so với chiều dài chiếc giường, phải nhớ rằng thi thể đang để chân trần, và với đôi chân trần ấy, ông quá thấp để chạm tới chỗ in dấu giày.',
          'Chỉ khi đi giày, ông mới đủ dài người để chân chạm tới đó. Vì vậy, đôi giày đặt làm riêng ấy hẳn được thiết kế để tăng chiều cao, và đó là bí mật ông giấu suốt bao năm.'
        ]}
      ]
    },
    ending: { h: 'Đôi giày giữ bí mật', orig: 'Death Shod in Secrets', img: 'true',
      line: 'Một bí mật giấu vì xấu hổ, một nhà văn bị giết trong đêm.',
      p: [
        'Thấy Thám tử có vẻ đã có câu trả lời, người dẫn trò hỏi ai mới là hung thủ thật sự trong vụ nhà văn bị sát hại.',
        'Thám tử trình bày rằng vì mặc cảm với dáng người thấp bé, nhà văn đã đi giày độn đế nhiều năm. Bởi thế ông nhất quyết không cởi giày và cũng không để ai chạm vào chúng.',
        'Cô người yêu biết rõ bí mật ấy và dùng nó để dàn dựng vụ giết người. Đêm đó, sau khi ra tay, cô mặc quần áo rồi xỏ đôi giày độn đế của nhà văn, nên trong mắt nhân chứng, người bước ra khỏi phòng cao đúng bằng tấm bìa ông McBarley, còn trong phòng thì chỉ còn lại một thi thể trần truồng.',
        'Câu đố đầu tiên của hội Red Herring nhờ thế khép lại trọn vẹn.'
      ]},
    alt: { h: 'Ác ý của kẻ thân cận', orig: 'A Kin\'s Malice', img: 'alt', p: [
      'Nếu chọn <span class="clue">Gã vệ sĩ cao lớn</span> và <span class="clue">Quyết định cho thôi việc</span>, lời giải sẽ nghiêng về gã vệ sĩ vạm vỡ. Hắn cùng là đàn ông với nạn nhân, nên hắn chính là kẻ đã cải trang đêm ấy.',
      'Hắn cũng có động cơ, vì nạn nhân đang tính cho hắn thôi việc. Ôm hận vì sắp bị đuổi, hắn đã lạnh lùng ra tay với nhà văn.'
    ]},
    clues: [
      { k: 'particulars', vn: 'Hồ sơ người chết', en: 'The Deceased\'s Particulars', d: 'Ghi chép về người chết trong Sổ tay vụ án. Nạn nhân chết vì một cú đánh mạnh vào sau đầu, khoảng chín giờ tối qua.' },
      { k: 'sighting', vn: 'Nhân chứng thấy người chết', en: 'Sighting of the Deceased', d: 'Lời khai nhân chứng: mười giờ tối qua, thấy nạn nhân ăn mặc chỉnh tề bước ra khỏi phòng.' },
      { k: 'naked', vn: 'Thi thể trần truồng', en: 'Naked Corpse', d: 'Thi thể không mặc gì. Quần áo, giày và tất đều biến mất không rõ lý do.' },
      { k: 'bodyguard', vn: 'Gã vệ sĩ cao lớn', en: 'Tall Bodyguard', d: 'Một trong hai nghi phạm chính: vệ sĩ của nạn nhân. To cao, vạm vỡ, cao hơn hẳn tấm bìa ông McBarley.' },
      { k: 'dismissal', vn: 'Quyết định cho thôi việc', en: 'Notice of Dismissal', d: 'Một đoạn trong nhật ký của nạn nhân, cho thấy ông đã quyết cho vệ sĩ thôi việc.' },
      { k: 'girlfriend', vn: 'Cô người yêu nhỏ nhắn', en: 'Petite Girlfriend', d: 'Một trong hai nghi phạm chính: người yêu của nạn nhân. Một cô gái nhỏ nhắn, thấp hơn tấm bìa ông McBarley thấy rõ.' },
      { k: 'stature', vn: 'Chiều cao trùng khớp', en: 'Identical Stature', d: 'Lời khai nhân chứng: người bước ra khỏi phòng cao đúng bằng tấm bìa ông McBarley.' },
      { k: 'bootprints', vn: 'Dấu giày cuối giường', en: 'Bootprints at the Foot of the Bed', d: 'Một đôi dấu giày đàn ông in trên thanh cuối giường. So ra, thi thể quá thấp, chân không thể với tới chỗ ấy.' },
      { k: 'shoes', vn: 'Nhà văn không rời đôi giày', en: 'The Writer Who Kept His Shoes On', d: 'Lời người phục vụ: nạn nhân hầu như không bao giờ cởi giày, và không cho ai đụng vào đôi giày da của mình.' },
      { k: 'secret', vn: 'Bí mật của nạn nhân', en: 'Victim\'s Secret', d: 'Lời tự thuật của nạn nhân về một bí mật giấu nhiều năm, đã dày vò ông từ thuở nhỏ.' },
      { k: 'mcbarley', vn: 'Tấm bìa ông McBarley', en: 'McBarley Likeness', d: 'Tấm bìa quảng cáo cỡ người thật của ông McBarley. Tương truyền nhìn vào mắt ông sẽ được thần Suy luận ban cảm hứng. Không có ô nào trên bảng dùng manh mối này.' }
    ]
  },
  {
    id: 'one-pot-parted-fates',
    code: 2003,
    title: 'Cùng bình, khác phận',
    orig: 'One Pot, Parted Fates',
    chain: 'Án mạng giới thượng lưu',
    place: 'Voicepipe Café · Riverside, phố Morgue',
    board: A + 'boards/board-2003.webp',
    lqip: A + 'boards/board-2003-lqip.webp',
    cloth: '#3b2a2c', foil: '#d9c08a', accent: '#a8687c',
    deck: 'Cùng một bữa, hai số phận. Sự thật nào nằm dưới mùi hạnh nhân đắng?',
    brief: 'Hai quý bà ngồi chung bàn ở Voicepipe Café, uống chung một bình cà phê, gọi hai miếng bánh hạnh nhân giống hệt nhau. Chỉ một người gục xuống.',
    story: [
      { h: 'Khách chạy ra đường', p: [
        'Chiều hôm ấy, Thám tử đang đi qua phố Morgue thì cửa Voicepipe Café bật mở, khách trong quán ùa ra mặt đường, người còn cầm khăn ăn, người quên cả mũ.',
        'Bên trong chỉ còn lại hai vị khách. Một quý bà nằm trên sàn gỗ cạnh chiếc bàn tròn, còn một quý bà khác đứng bên cạnh, vẻ mặt hoảng hốt.',
        'Vừa thấy Thám tử bước vào, người đứng cạnh đã kêu lên: “Là ngài… ngài Thám tử…”',
        'Thám tử quỳ xuống bên người nằm dưới sàn. Hai mắt bà nhắm chặt, nhưng mí mắt vẫn khẽ giật, và dù mũi miệng không thấy hơi thở, ngực và bụng bà vẫn phập phồng rất nhẹ.',
        'Vậy là người “chết” này chẳng hề nguy kịch, thậm chí rõ ràng vẫn tỉnh, mà nằm yên trên sàn lâu như vậy cũng cần không ít quyết tâm. Thám tử không vạch trần ngay, vì bà ấy muốn bày trò gì thì cứ để xem đã.'
      ]},
      { h: 'Người bạn đi cùng', p: [
        'Quý bà đứng cạnh là phu nhân Catherine, còn người nằm dưới sàn là nữ bá tước Eleanor, bạn thân của bà. Hai người hẹn nhau uống cà phê chiều ở đây, chung một bình cà phê, mỗi người một miếng bánh hạnh nhân. Đang trò chuyện thì Eleanor kêu khó chịu, nôn, rồi ngã xuống.',
        'Cùng ăn một thứ, cùng uống một bình, vậy mà chỉ một người gục xuống. Thấy điều ấy đáng để tâm, Thám tử bắt đầu xem xét hiện trường.'
      ]},
      { h: 'Những gì còn lại trên bàn', p: [
        'Sàn cạnh ghế có dấu lau dọn vội, hẳn là chỗ Eleanor nôn như Catherine kể, có điều chuyện nôn ấy là thật hay cũng chỉ là diễn thì chưa biết. Dù vậy, quanh miệng và mũi Eleanor vẫn còn phảng phất mùi hạnh nhân đắng. <span class="clue" data-clue="almonds">Mùi hạnh nhân đắng.</span>',
        'Trên bàn là hai tách cà phê của hai quý bà, mép tách nào cũng có vết son mờ, nhưng một tách có vết son bên trái quai, còn tách kia bên phải. <span class="clue" data-clue="cups">Tách cà phê đã dùng.</span>',
        'Bình cà phê họ dùng chung là loại cà phê đen đặc trưng của Voicepipe, và hai người đã uống khá nhiều. <span class="clue" data-clue="pot">Bình còn cà phê.</span>',
        'Trong khi đó, khay đường viên và sữa bày sẵn trên bàn vẫn còn nguyên. <span class="clue" data-clue="milk">Đường viên và sữa.</span>',
        'Hai miếng bánh ăn kèm cà phê thì giống hệt nhau, và miếng nào cũng chỉ mới bị cắn một chút. <span class="clue" data-clue="cake">Bánh đã ăn dở.</span>',
        'Eleanor đeo một chiếc đồng hồ trông đắt tiền, kim vẫn chạy bình thường. Điều đáng để ý là bà đeo nó ở cổ tay phải, trong khi người ta thường đeo đồng hồ ở tay không thuận. <span class="clue" data-clue="watch">Đồng hồ tay phải.</span>'
      ]},
      { h: 'Hỏi Ginkgo', p: [
        'Ginkgo, người pha chế của quán, biết rõ hai vị khách quen này. Theo lời cô, cả hai chỉ uống cà phê đen, và với họ, cho sữa hay đường vào cà phê là chuyện không thể chấp nhận. <span class="clue" data-clue="black">Chỉ uống cà phê đen.</span>',
        'Vậy khay đường sữa còn nguyên chỉ vì chẳng ai trong hai người từng đụng tới nó. Nhờ thế mạch suy luận đã rõ, và Thám tử ngồi xuống trước Bảng bằng chứng.'
      ]}
    ],
    deduction: {
      intro: 'Hai quý bà cùng uống cà phê chiều, rồi một người đột ngột ngã xuống. Chuyện gì đã xảy ra với “nạn nhân”?',
      steps: [
        { q: 'Chuyện gì đã xảy ra với nạn nhân?', uses: ['almonds', 'cups'], p: [
          'Mùi hạnh nhân đắng còn vương trong hơi thở là dấu hiệu của xyanua, và chất độc đã theo cà phê đi vào người nạn nhân. Đây là một vụ đầu độc có tính toán.',
          'Nhưng cà phê được rót ngẫu nhiên từ cùng một bình, vậy làm sao hung thủ chắc nạn nhân sẽ cầm đúng tách có độc?'
        ]},
        { q: 'Hai người ngồi chung bàn. Làm sao hung thủ chắc nạn nhân sẽ uống phần có độc?', uses: ['watch'], p: [
          'Đồng hồ đeo ở cổ tay phải cho thấy nạn nhân thuận tay trái. Với người thuận tay phải, một phía mép tách là “phía ngoài”, nơi môi không chạm tới, nhưng với người thuận tay trái thì đó lại chính là chỗ đặt môi. Hai vết son, một bên trái quai, một bên phải quai, chính là dấu vết của hai thói quen ấy.',
          'Vì vậy, hung thủ chỉ cần quét độc lên “phía ngoài” của <em>cả hai</em> tách là chắc chắn thành công.',
          'Muốn biết thói quen của nạn nhân tường tận đến vậy, hung thủ phải là người rất thân, nên đã đến lúc nói chuyện lại với “người bạn thân nhất” của bà.'
        ]}
      ]
    },
    ending: { h: 'Cái bẫy tay trái', orig: 'The Southpaw\'s Trap', img: 'true',
      line: 'Bí mật nằm trên mép tách: một bên là thuốc độc, một bên là đường sống.',
      p: [
        'Thám tử kể lại lời giải cho Catherine, từ mùi hạnh nhân đắng, hai vết son ở hai phía quai tách, chiếc đồng hồ đeo bên tay phải, cho tới mép tách mà chỉ người thuận tay trái mới đặt môi vào.',
        'Đến đó thì “người chết” lên tiếng. Eleanor chậm rãi ngồi dậy khỏi sàn và chỉnh lại váy áo.',
        'Hóa ra đây là một màn kịch trinh thám do hai quý bà tự dàn dựng. Trong vở kịch ấy, thói quen thuận tay trái của Eleanor bị lợi dụng, độc được quét lên đúng một phía của mép tách, nên nhìn bề ngoài hai người uống cùng một thứ, và “hung thủ” cứ thế thoát khỏi nghi ngờ. Câu đố “cùng bình, khác phận” là vậy.',
        'Ra đến trước cửa quán, Thám tử còn nói chuyện thêm với hai quý bà. Rồi vài hôm sau, trên báo có một mục nhỏ với dòng tít “Câu đố ẩm thực (kèm ưu đãi đặc biệt)”.'
      ]},
    alt: { h: 'Bi kịch chiếc bánh', orig: 'Tragedy of the Cake', img: 'alt', p: [
      'Nếu ghép <span class="clue">Mùi hạnh nhân đắng</span> với <span class="clue">Bánh đã ăn dở</span> thay vì với hai tách cà phê, lời giải sẽ thành ra thế này: nhân hạnh nhân đắng khiến chiếc bánh gần như không nuốt nổi, và quý bà đáng thương bàng hoàng trước chất lượng tệ hại của Voicepipe Café tới mức tim ngừng đập. Một tai nạn đáng tiếc, không còn nghi ngờ gì.',
      'Nhưng tới đây chính Thám tử cũng thấy lời giải không ổn, nên đành gạt đi và suy luận lại từ đầu.'
    ]},
    clues: [
      { k: 'almonds', vn: 'Mùi hạnh nhân đắng', en: 'Scent of Bitter Almonds', d: 'Sàn có dấu lau dọn vội, cho thấy nạn nhân đã nôn. Mùi hạnh nhân đắng còn phảng phất trong phòng và quanh miệng, mũi nạn nhân.' },
      { k: 'cups', vn: 'Tách cà phê đã dùng', en: 'Used Coffee Cups', d: 'Hai tách đã dùng, mép tách có vết son của hai quý bà. Tách thứ nhất có vết son bên trái quai, tách thứ hai bên phải.' },
      { k: 'cake', vn: 'Bánh đã ăn dở', en: 'Half-Eaten Cake', d: 'Hai miếng bánh trên bàn. Cả hai quý bà gọi cùng một loại bánh vị hạnh nhân, cái nào cũng mới bị cắn đúng một miếng.' },
      { k: 'watch', vn: 'Đồng hồ tay phải', en: 'Watch on the Right Wrist', d: 'Nạn nhân đeo đồng hồ ở cổ tay phải. Người ta thường đeo đồng hồ ở tay không thuận.' },
      { k: 'pot', vn: 'Bình còn cà phê', en: 'Pot With Coffee', d: 'Bình cà phê của Voicepipe Café, vẫn còn khá nhiều. Cà phê của cả hai quý bà đều rót từ bình này.' },
      { k: 'milk', vn: 'Đường viên và sữa', en: 'Milk and Sugar', d: 'Đường viên và sữa bày sẵn theo lệ trên bàn, vẫn còn nguyên.' },
      { k: 'black', vn: 'Chỉ uống cà phê đen', en: 'A Taste for Black Coffee', d: 'Theo Ginkgo, cả hai quý bà chỉ uống cà phê đen, không chịu nổi việc cho sữa hay đường vào cà phê.' }
    ],
  },
  {
    id: 'in-the-name-of-love',
    code: 2004,
    title: 'Nhân danh tình yêu',
    orig: 'In the Name of Love',
    chain: 'Vụ lẻ',
    place: 'Riverside · Phố Morgue',
    board: A + 'boards/board-2004.webp',
    lqip: A + 'boards/board-2004-lqip.webp',
    cloth: '#3a2a22', foil: '#e2c48e', accent: '#c4703f',
    deck: 'Tưởng là tai nạn, nhưng hiện trường vương một mùi lạ. Dưới lớp vỏ tình yêu, sự thật còn ngột ngạt hơn cả khí than.',
    brief: 'Một người đàn ông chết trong giấc ngủ vì ngộ độc khí than, cửa sổ đóng kín, lò sưởi cháy suốt đêm. Mấy ngày trước, anh vừa cãi nhau to với em gái về chuyện cô sắp lấy chồng.',
    story: [
      { h: 'Người đàn ông bồn chồn', p: [
        'Ở Riverside trên phố Morgue, một người đàn ông bồn chồn lẩm bẩm rằng báo cảnh sát chỉ làm mọi chuyện tệ thêm. Nghe nhắc tới cảnh sát, Thám tử dừng lại hỏi có chuyện gì. Anh ta gạt đi, bảo chỉ là chuyện trong nhà, nhưng cô gái đứng khóc bên cạnh nhận ra Thám tử, và nói nếu có thám tử thì họ chẳng còn gì phải lo nữa.',
        'Người đàn ông không vui. Theo anh ta, thám tử cũng chỉ là một viên cảnh sát có tiếng hơn chút thôi, thuê làm gì khi Marsha đã có anh ta đây rồi. Marsha đáp cô biết, nhưng nếu không thử, cô sẽ không bao giờ tha thứ cho mình, nên tốn bao nhiêu cô cũng trả.',
        'Thám tử nhận lời, và lúc này người đàn ông mới chịu kể. Anh ta tên Henry, Marsha là vợ chưa cưới của anh ta, còn người sống ở đây là Martin, anh trai Marsha. Sáng sớm nay họ thấy Martin chết trên giường, chắc vì quên mở ống khói lò sưởi nên ngạt khí. Marsha thì sợ một khi thành vụ án, người ta sẽ động tới thi thể anh mình. Henry nói thêm rằng dạo này bao nhiêu chuyện lạ rồi cũng bị gọi là tai nạn, nên chuyện của họ chắc cũng thế thôi.',
        'Marsha xin Thám tử đừng làm phiền tới anh cô. Điều tra mà không được khám người chết thì khó, nhưng Thám tử hứa sẽ giữ lời, và nhờ hai người báo cho Sở Cảnh sát. Henry ngạc nhiên hỏi vẫn phải báo sao, và cô đáp là phải, vì đây có thể là án mạng, mà tin đồn thì lan nhanh lắm. Cô vẫn lo phần điều tra, và khi cảnh sát tới sẽ nói cho cả hai biết mình tìm được gì.'
      ]},
      { h: 'Phòng ngủ khép kín', p: [
        'Căn hộ của Martin là kiểu nhà thường thấy, phòng ngoài thông thẳng vào một phòng ngủ nhỏ. Cả căn chỉ có một lò sưởi nhỏ ở phòng ngoài, giờ vẫn còn ấm, nên hẳn vừa tắt chưa lâu.',
        'Thi thể vẫn nằm trong phòng ngủ, nên Thám tử phải cẩn thận để không xáo trộn gì. Chỉ nhìn qua cũng thấy dấu hiệu điển hình của ngộ độc khí than: Martin ra đi trong giấc ngủ, mọi cửa sổ đóng chặt. Nhưng khí than vốn không màu, không mùi, vậy mà cả phòng ngủ lại sực mùi băng phiến. <span class="clue" data-clue="odour">Mùi lạ ở hiện trường.</span> May là chưa ai mở cửa sổ cho thoáng, nên mùi ấy vẫn còn nguyên.',
        'Ở một góc phòng ngủ, một cỗ máy làm lạnh Glacies Reactor đang chạy rì rì, đặt khuất nên rất dễ bỏ qua. <span class="clue" data-clue="reactor">Máy Glacies Reactor.</span> Thảo nào lò sưởi cháy suốt đêm mà phòng vẫn không thấy bí.',
        'Còn ở lò sưởi, lá chắn ống khói đóng kín khiến khói không thoát ra được, và đó là nguyên nhân chính sinh ra khói độc. <span class="clue" data-clue="flue">Ống khói bị đóng.</span>',
        'Lẫn trong đám tro là một mảnh dẹt màu xanh lục, to cỡ móng tay cái người lớn, không giống than củi hay gỗ. <span class="clue" data-clue="residue">Mảnh cháy trong lò sưởi.</span> Trên lớp gạch lót lò sưởi lại có thứ gì đó chảy thành giọt, trông như sáp, và lá chắn ống khói cũng dính đúng thứ sáp ấy. <span class="clue" data-clue="wax">Giọt sáp.</span>'
      ]},
      { h: 'Ba người ở phòng ngoài', p: [
        'Trong nhà còn một người đàn ông lạ, vừa thấy Thám tử đã reo lên rằng mình đang đi tìm cô. Ông ta ở gần đây, sáng nay thấy có chuyện nên sang giúp, và vì hai người kia rối tới mức đứng còn không vững, chính ông đã dập cái lò sưởi. Rồi ông quả quyết đây là án mạng, bởi mấy hôm trước Martin vừa cãi nhau to với em gái, hôm nay đã chết, trùng hợp sao được.',
        'Cãi nhau trong nhà mấy khi thành án mạng, nên Thám tử hỏi ông có nghe được họ cãi vì chuyện gì không. Ông bảo hai anh em lúc nào cũng cãi, mà tường nhà dày nên ông chẳng bao giờ nghe ra, nhưng hôm ấy to tiếng tới mức nghe rõ mồn một. Martin không cho Marsha lấy chồng, thề nếu cô cưới thì đừng hòng có một xu hồi môn, còn dọa sẽ làm ầm lên ở xưởng cho cô bị đuổi việc. <span class="clue" data-clue="objection">Người anh phản đối.</span> Thám tử cảm ơn và khuyên ông về nhà trước cho an toàn.',
        'Lúc ấy Henry đang dỗ dành Marsha rằng anh ta sẽ không bao giờ bỏ cô. Bị hỏi tới, anh ta nói mình chẳng biết gì. Sáng nay nghe người trong xóm bảo khu này xảy ra chuyện, anh ta nhớ ra anh trai Marsha ở gần đấy nên qua xem, mà cũng chẳng làm được gì nhiều, chỉ biết cố an ủi cô.',
        'Marsha vẫn chưa nguôi, cứ tự hỏi sao những lời cuối cùng anh nói với cô lại là mấy lời ấy. Thám tử để ý váy cô bám đầy xơ vải; cô làm ở xưởng dệt, phủi mãi vẫn bám lại nên quen rồi. Từ trận cãi nhau đến giờ, cô chưa gặp lại anh. Sáng nay tan ca đêm, cô đi dạo, rồi lúc nào không hay đã đứng trước cửa nhà anh. Cô còn đang nghĩ xem nên nói gì, nhưng gõ mãi không ai ra mở, nên cô lấy chìa khóa dự phòng mở cửa, và thấy anh mình nằm đó. <span class="clue" data-clue="sister">Danh tính người em gái.</span> Martin sống một mình, thỉnh thoảng cô vẫn tới dọn dẹp giúp anh.',
        'Nghe tới đây, Thám tử thấy đã đủ để bắt đầu suy luận.'
      ]}
    ],
    deduction: {
      intro: 'Ống khói bị đóng là nguyên nhân trực tiếp gây ngộ độc khí than. Nhưng vì sao nó lại đóng?',
      steps: [
        { q: 'Vì sao người chết đốt lò mà vẫn đóng kín cửa sổ?', uses: ['wax', 'reactor'], p: [
          'Trời chưa lạnh đến mức phải đóng kín cửa và đốt lò rừng rực. Chính cỗ Glacies Reactor giấu trong góc đã làm nạn nhân thấy lạnh bất thường, nên anh mới phải đốt lò và đóng cửa sổ.',
          'Còn lá chắn ống khói thì được hung thủ chèn sáp để giữ cho mở. Lò cháy được một lúc, sáp chảy ra, lá chắn sập xuống, và khói độc ứ lại trong phòng. Chuyện này không thể do nạn nhân sơ ý, mà là giết người có tính toán. Nhưng động cơ là gì?'
        ]},
        { q: 'Ai có lý do giết người anh?', uses: ['objection'], p: [
          'Không thể bỏ qua trận cãi nhau và những lời đe dọa ấy. Việc người anh phản đối đám cưới hẳn đã ảnh hưởng tới cả đôi trẻ, nên cả hai đều có đủ động cơ.',
          'Nhưng ai mới thật sự ra tay, và hiện trường còn manh mối nào khác không?'
        ]},
        { q: 'Mùi băng phiến từ đâu ra?', uses: ['residue', 'odour'], p: [
          'Mùi băng phiến là manh mối hung thủ bất cẩn để lại, vì có thứ gì đó của hắn đã rơi vào lò sưởi. Trong những người ở đây, ai mang theo một vật cỡ chừng ấy?',
          'Đó là một miếng gảy đàn guitar. Khi cháy, nó tỏa ra mùi long não hắc, giống hệt mùi băng phiến.'
        ]}
      ]
    },
    ending: { h: 'Tình yêu không lối thoát', orig: 'Inescapable Love', img: 'true',
      line: 'Sự thật và tàn nhẫn nấp dưới tấm áo tình yêu.',
      p: [
        'Miếng gảy đàn guitar thường làm bằng celluloid, một chất rất dễ cháy, khi cháy lại bốc mùi long não hắc. Như vậy rõ ràng đêm ấy đã có một miếng gảy rơi vào lò sưởi.',
        'Vị hôn phu của cô em vốn là một tay chơi guitar. Tức giận vì người anh một mực ngăn cản hôn sự, anh ta lên kế hoạch giết người, bắt đầu bằng việc giấu một cỗ Glacies Reactor trong phòng để buộc nạn nhân phải đốt lò cho ấm. Nạn nhân đóng cửa sổ, nhưng lẽ ra ống khói vẫn thoát khói an toàn, nếu trên lá chắn không có cái bẫy bằng sáp. Lò cháy lên, sáp chảy, lá chắn sập xuống bịt kín ống khói.',
        'Có điều trong lúc gài bẫy, anh ta lỡ đánh rơi miếng gảy đàn. Nó cháy trong lò, để lại thứ mùi đến sáng hôm sau vẫn còn, và vì thế chỉ ra hung thủ thật chính là hôn phu của cô em gái.',
        'Trước mặt Marsha, Henry và viên cảnh sát, Thám tử nói điều sắp kể sẽ rất khó nghe, rồi kể hết về cỗ máy làm lạnh, lò sưởi và lá chắn sập xuống. Marsha bàng hoàng hiểu ra có người sắp đặt, nhưng làm sao tìm ra kẻ ấy? Thám tử đáp mùi băng phiến trong phòng là từ một miếng gảy đàn bị cháy, và chỉ vậy là Marsha đã hiểu. Cô quay sang Henry, bảo có lẽ chính anh nên nói sự thật cho vợ chưa cưới của mình.',
        'Henry lẩm bẩm rằng mình thiếu mất một miếng gảy, hóa ra là rơi ở đây. Marsha gào lên, hỏi sao anh nỡ giết Martin, người thân duy nhất cô còn lại. Henry nói mình không thể để Martin làm hại cô, rằng thứ tình cảm Martin dành cho em gái đã méo mó từ lâu mà cô không nhận ra. Anh ta tính chuyện này đã lâu, biết có ngày bị phát hiện mà chưa từng sợ, vì yêu cô, và vì Martin còn sống thì hai người không bao giờ cưới được nhau.',
        'Marsha đáp cô có thể khuyên được anh ấy, có thể nói chuyện với anh ấy mà, còn việc Henry đã làm… Cô không nói hết câu. Việc được nhờ đã xong, hung thủ đã rõ, nên viên cảnh sát cảm ơn Thám tử rồi giải Henry đi.'
      ]},
    alt: { h: 'Tình yêu tìm đường thoát', orig: 'Love Seeking Flight', img: 'alt', p: [
      'Nếu chọn <span class="clue">Danh tính người em gái</span> và <span class="clue">Mùi lạ ở hiện trường</span>, lời giải sẽ nghiêng về cô em gái, vì cô làm ở xưởng dệt, nơi người ta dùng rất nhiều băng phiến để giữ vải.',
      'Khi tới gài bẫy sáp, Marsha đã mang theo mùi ấy vào phòng mà quên giũ đi, rồi căn phòng đóng kín suốt đêm nên đến sáng mùi vẫn còn. Theo hướng này, cô em gái là hung thủ.',
      'Nghe Thám tử buộc tội, Marsha chết lặng, không tin mình lại bị cho là giết chính anh trai. Henry phản bác ngay: theo chính lời Thám tử, nếu Marsha là hung thủ thì cô phải dựng bẫy xong rồi đi từ trước khi Martin về, mà suốt lúc ấy cửa sổ trong nhà vẫn mở, nên mùi gì bám trên áo cô cũng đã bay hết từ lâu.',
      'Viên cảnh sát nghe cả hai bên rồi thừa nhận chưa đủ bằng chứng để buộc tội cô. Henry hừ một tiếng, bảo thám tử cũng đâu phải lúc nào cũng tin được, rồi khuyên Marsha rằng cái chết của Martin là một tai nạn đáng buồn, còn hai người vẫn có cả cuộc đời phía trước. Marsha xin lỗi Thám tử, và xin khép vụ này lại ở đây.'
    ]},
    clues: [
      { k: 'wax', vn: 'Giọt sáp', en: 'Droplet-Shaped Wax', d: 'Những giọt sáp bắn trên gạch lò sưởi; lá chắn ống khói cũng dính đúng thứ sáp ấy.' },
      { k: 'reactor', vn: 'Máy Glacies Reactor', en: 'Glacies Reactor', d: 'Một cỗ Glacies Reactor đang chạy rì rì ở góc phòng ngủ, đặt khuất nên rất dễ bỏ qua.' },
      { k: 'objection', vn: 'Người anh phản đối', en: 'The Deceased\'s Objection', d: 'Vài hôm trước, hàng xóm nghe người chết cãi nhau dữ dội với em gái về chuyện cô đính hôn: anh thề không bỏ ra đồng hồi môn nào và dọa làm ầm lên ở xưởng để cô bị đuổi việc.' },
      { k: 'residue', vn: 'Mảnh cháy trong lò sưởi', en: 'Residue in the Fireplace', d: 'Một mảnh cháy trong đống tro lò sưởi, to cỡ móng tay cái người lớn. Nếu có ai quen mang theo một vật cỡ chừng ấy…' },
      { k: 'odour', vn: 'Mùi lạ ở hiện trường', en: 'Odour at the Scene', d: 'Người chết ra đi trong giấc ngủ, có dấu hiệu điển hình của ngộ độc khí than. Cửa sổ đóng chặt, phòng ngủ sực mùi băng phiến.' },
      { k: 'sister', vn: 'Danh tính người em gái', en: 'The Sister\'s True Identity', d: 'Người em gái chưa gặp anh từ sau trận cãi nhau. Sáng nay tan ca đêm ở xưởng dệt, cô ghé qua trên đường về và là người đầu tiên phát hiện thi thể.' },
      { k: 'flue', vn: 'Ống khói bị đóng', en: 'Closed Flue', d: 'Lá chắn ống khói của lò sưởi đóng kín, khói không thoát được: nguyên nhân chính sinh ra khói độc. Không có ô nào trên bảng dùng manh mối này.' }
    ]
  },
  {
    id: 'the-resurrection-mystery',
    code: 3001,
    title: 'Bí ẩn hồi sinh',
    orig: 'The Resurrection Mystery',
    chain: 'Vụ lẻ',
    place: 'Riverside · Phố Morgue',
    board: A + 'boards/board-3001.webp',
    lqip: A + 'boards/board-3001-lqip.webp',
    cloth: '#24262b', foil: '#e3dcd6', accent: '#a8333e',
    deck: 'Một xác chết đeo mặt nạ bạc, một vết thương tự biến mất, và một ngôi mộ mà người nằm dưới dường như đã sống lại.',
    brief: 'Bác sĩ Firtho biến mất khỏi phòng khám của chính mình, mang theo một chiếc túi đựng xác. Lần theo dấu cô, Thám tử tới nghĩa trang nhà Williams giữa đêm, nơi một học giả nghiên cứu ma cà rồng vừa được chôn, và vết thương trên xác ông đã không còn.',
    story: [
      { h: 'Phòng khám vắng chủ', p: [
        'Ở Văn phòng Thám tử, Alf lại bày trò trong bếp, và lần này mùi bay ra là vani, sô-cô-la, lẫn một mùi gì khác nữa. Cô đang nướng bánh sô-cô-la, còn thả vào mấy viên kẹo cam thảo hình sao mới ra. Thấy không cháy cũng không khói, Thám tử khen một câu rồi định đi pha trà, nhưng hóa ra bánh không phải để cho mình. Alf đã lỡ lấy con dao mổ Firtho để quên ở đây đem chặt gà quay, mà món gà ấy cả nhà vừa ăn hôm kia, nên giờ cô nướng bánh để tạ lỗi. <span class="clue" data-clue="apology">Lời xin lỗi của Alf.</span>',
        'Thám tử quá hiểu Firtho nên biết một chiếc bánh chưa chắc đã đủ, đành nhận lời đi cùng Alf mang bánh tới. Có điều cô thấy lạ. Alf làm mất đồ thì dễ hiểu, chứ Firtho mà bỏ quên dao mổ, lại còn không nhận ra mình thiếu một con, thì chẳng giống Firtho chút nào. Hay là đang có bệnh nhân khó nhằn nào khiến Firtho phân tâm?',
        'Phòng khám The Corner khóa cửa dù chưa tới giờ nghỉ. Khi hai người vào được thì bên trong không có ai, chỉ thấy một lọ thuốc nằm chỏng chơ trên bàn, như thể chủ nhân vội đến mức chẳng kịp cất.',
        'Trên sàn có vũng chất lỏng đổ, và một vật to, hẳn là khá nặng, đã bị kéo lê qua đó về phía cửa. <span class="clue" data-clue="liquid">Vệt chất lỏng.</span> Còn trên tấm thảm chùi chân là thứ bùn sẫm màu, lẫn rêu và phân bón, chỉ có ở nghĩa trang hay công viên được chăm sóc kỹ. <span class="clue" data-clue="debris">Đất vụn.</span>',
        'Dưới sàn còn một lá thư bị vò thành cục, đề ba ngày trước, do một người tên Sidney viết cho Firtho. Thư báo rằng ông Williams đang ốm rất nặng và xin Firtho tới nhà càng sớm càng tốt. Firtho vốn không phải người để cảm xúc dắt đi, vậy mà lá thư này khiến Firtho sững sờ đến mức vò nát nó. Riêng cái họ Williams thì Thám tử nhớ đã thấy trên một tấm bia trong nghĩa trang của Nhà thờ Ánh Sáng. <span class="clue" data-clue="williams">“Williams”.</span>'
      ] },
      { h: 'Đêm ở nghĩa trang', p: [
        'Nghĩa trang dày đặc dấu chân, hẳn vừa có rất nhiều người qua lại, nhưng nhìn kỹ thì có một đôi là của Firtho, và cứ lần theo nó, Thám tử tìm thấy cô bên một ngôi mộ mới. Firtho nhướng mày hỏi có phải mình đang bị theo dõi không. Để lại chừng ấy dấu vết, Thám tử đáp, thì chẳng khác nào muốn được theo dõi, vả lại Alf còn mang bánh tới đây này.',
        'Người nằm dưới mộ là Howard Williams, một học giả ngành dược, bạn đồng môn rồi thành bệnh nhân của cha Firtho. Cha mất, Firtho nhận chăm sóc ông, và dù gan ông yếu đã lâu, cô vẫn giữ được cho ông khỏe mạnh. Rồi chừng nửa năm trước, một cô hầu gái viết thư báo rằng ông không cần cô nữa, cũng không muốn gặp cô. Firtho tìm cách hỏi cho ra lẽ nhưng ông nhất định không tiếp.',
        'Mãi tới hai hôm trước mới có thư của Sidney. Firtho vội tới thì con trai, vợ và người nhà ông đã khiêng thi thể ra, bảo ông chết vì đau tim, trong khi nửa năm trước ông không hề có triệu chứng nào như thế. Cô xin khám nhưng bị người hầu giữ lại rồi đẩy ra, nên chỉ kịp thấy một cánh tay thò ra khỏi tấm vải phủ. Trên ống tay áo có một vết rách dài đẫm máu, và vùng da quanh vết thương bầm tím một cách khác thường.',
        'Vì vậy đêm nay Firtho định đào mộ lên khám nghiệm. Đây là việc phạm pháp, cô nói, ai không muốn thành đồng phạm thì nên đi ngay. Thám tử ở lại, chỉ dặn Alf đừng nhìn.',
        'Mặt người chết hơi nhăn vì đau, hai mắt nhắm. Da mặt, môi, tai và chân móng tay đều tím, lưỡi có vết tự cắn, mặt và mí mắt trong lấm tấm những đốm xuất huyết, tức là ông chết vì ngạt, vì dị ứng làm nghẽn thanh quản, hoặc cũng có thể vì đau tim. Nhưng vết thương trên cánh tay phải thì không còn. Firtho nhớ rõ nó mảnh, dài chừng bốn phân, và không thứ màu vẽ nào đánh lừa được cô. Thế thì hay đây không phải Howard? Không, cô quen ông từ lâu, chắc chắn là ông. Như vậy chỉ còn một khả năng, là vết thương đã tự lành sau khi ông chết, mà chuyện ấy thì y học chưa từng ghi nhận.',
        'Họ chưa kịp nghĩ tiếp thì một bầy người sói lao ra, ngay cạnh Nhà thờ Ánh Sáng vốn có người canh gác. Chúng đông quá nên cả ba đành vừa đánh vừa chạy, và trong lúc hỗn loạn, chiếc bánh Alf kỳ công nướng rơi mất. Bù lại, Firtho đã kịp mang theo một cánh tay của người chết. Nghĩ kỹ thì bầy sói xuất hiện quá đúng lúc, như thể có kẻ muốn đuổi họ khỏi cái xác. Firtho hỏi Thám tử có cùng mình đi tới cùng không, và Thám tử nhận vụ này.',
        'Sáng hôm sau tỉnh dậy, Thám tử còn ngỡ mình vừa qua một cơn ác mộng, cho tới khi nhớ ra Firtho đang đợi ở tầng dưới, mắt thâm quầng vì vẫn chưa hiểu nổi vết thương kia. Thám tử hứa chắc rằng kẻ giết người sẽ bị tìm ra. Ba năm rồi mà chẳng thay đổi gì, Firtho nhận xét, có chăng là tài hứa hẹn đã lên hàng nghệ thuật.'
      ] },
      { h: 'Dinh thự nhà Williams', p: [
        'Howard chết ở nhà, nên họ bắt đầu từ đó. Dinh thự nằm ở phía tây bắc Dayfair Way, không xa phòng khám, biển ngoài cổng khắc tên ông. Hai cô hầu gác cổng nhận ra Firtho và xông vào đuổi khách, tới khi bị hạ mới chịu nói chuyện tử tế. Lệnh của cậu chủ là không cho ai vào, nhưng nếu Sở Cảnh sát cử người tới thì có lẽ cậu sẽ hợp tác.',
        'Ở Sở, người ra tiếp không phải Lorin mà là Rex, và thứ họ nhận về là một bản cáo buộc. Đêm qua mộ của Howard Williams bị phá, thi thể vừa chôn bị lấy mất, tới giờ vẫn chưa tìm thấy. Nhân chứng thấy hai kẻ khả nghi, một phụ nữ tóc nâu mặc áo blouse trắng, và một phụ nữ tóc bạc mặc đồ bạc pha tím, đội chiếc mũ chóp rất dễ nhận. Cả hai sững người, vì Firtho chỉ lấy một cánh tay, vậy phần còn lại đâu?',
        'Hai người thay nhau nói lảng, nào là nổi tiếng thì có kẻ bắt chước cách ăn mặc để gây án, nào là khỉ cũng biết mặc quần áo người. Rex không cười, và Thám tử đành thú nhận đêm qua họ có đào mộ. Ông tuyên bố từ giờ họ là nghi phạm chính, không được cảnh sát giúp, và bị cấm tới Nhà thờ Ánh Sáng. Thám tử khuyên ông đừng để cơn giận che mắt, còn Rex đáp ông biết rõ bổn phận của mình.',
        'Vừa ra khỏi Sở thì có người gọi tên Firtho. Đó là Madeline, trợ lý của Nam tước Edgar. Ông đang trên đường tới viếng nhà Williams, thấy hai người cãi nhau với cảnh sát nên cho xe dừng lại, và có ý mời họ đi cùng. Trên xe, Edgar mừng rỡ nhận ra Firtho, vẫn dáng vẻ trầm mặc và chiếc áo bác sĩ thùng thình ấy, vẫn là “Miss Mortis”. Cái tên đó có từ hồi cha Firtho để lộ chuyện con gái lén mổ xác, khi cô còn là một đứa trẻ ít nói, chỉ thích đứng trong góc tối nghe người lớn bàn luận. Còn Edgar thì ngần ấy năm trông vẫn trẻ y như xưa.',
        'Thám tử kể qua chuyện bị cản đường, nhưng giữ lại hai điều chưa nói, là vết thương biến mất và bầy sói ở nhà thờ. Edgar chưa từng thấy thám tử làm việc bao giờ, nên thách cô đoán xem ngoài tước hiệu quý tộc, ông còn là ai. Cô nhìn cặp kính vàng khắc tên Học viện Hoàng gia, chiếc vòng cổ hoa diên vĩ tráng men nạm kim cương nhỏ mà nhà Flora ưa chuộng, và dáng ngồi thẳng tắp chẳng giống ai suốt ngày còng lưng bên bàn sách, rồi đoán ông là người làm việc với tiền bạc. Edgar thích thú xác nhận mình là quản sự của Học viện, chuyên bảo trợ những học giả trẻ có triển vọng. Cả Howard lẫn Erwing, cha của Firtho, đều từng được ông nâng đỡ. Ông hứa có ông đi cùng thì không ai dám từ chối cô.',
        'Quả nhiên lần này cửa mở. Bên trong mùi bụi nồng, đèn lại tối một cách khác thường. Sidney, cô hầu đã viết thư, mừng vì không chỉ mình thấy chuyện này có gì không ổn. Theo cô, chỉ trong sáu tháng cuối, sức khỏe ông chủ mới sa sút hẳn, và cậu chủ Boris thì chẳng có vẻ gì là đau buồn. Hôm ấy ăn sáng xong, ông về phòng làm nghiên cứu và dặn không ai được quấy rầy. Tới khoảng ba giờ chiều, một tiếng hét vọng ra từ phòng ông. Mọi người chạy tới thì cửa đã khóa trái từ bên trong, phải đợi Boris mang đồ tới cạy khóa mới vào được, và lúc đó Howard đã nằm bất động dưới sàn. <span class="clue" data-clue="sidney">Lời khai của Sidney.</span> Boris bắt mạch, sai lấy vải phủ lên rồi cho làm tang lễ ngay trong chiều, cả nhà đều dự, và ông được chôn lúc chập tối. Không ai được lại gần thi thể, nên cô cũng không thấy vết thương nào.',
        'Quản gia Jekyll, nét mặt lo lắng vì không biết rồi mình có giữ được việc không, cũng trả lời đến nơi đến chốn. Sau bữa sáng, ông vào phòng bàn chuyện nghiên cứu với chủ, rồi từ trưa thì cùng Grant và cô hầu gác cổng Hannah ra ngoài mua đồ, mỗi người một nơi, tới gần tám giờ tối mới về và nghe tin. Ông còn đưa cả bảng phân công ra làm chứng. <span class="clue" data-clue="jekyll">Lời khai của Jekyll.</span>',
        'Hỏi về Edgar, Jekyll kể mọi khoản tiền nghiên cứu của Howard đều do Nam tước cấp. Howard từng đem tiền ấy trả lương người làm, sau tự thú, và kể từ đó Edgar giữ một bộ chìa khóa nhà để tới xem tiến độ bất cứ lúc nào, gồm cả chìa phòng ngủ. Boris trước kia cũng có, nhưng bị cha thu lại vì sa vào rượu chè cờ bạc. Cậu ta đốt sạch tiền dành dụm của cha, khiến những bức tranh quý trong nhà phải bán đi, thay bằng tranh chép, rồi còn định trộm thuốc của ông đem bán. Bị bắt quả tang, cậu ta nói thẳng rằng cha chết thì của cha cũng thành của con. Còn đèn trong nhà tối là vì nửa năm nay ông chủ không chịu nổi ánh sáng, lại ăn ít dần và chỉ thích bít tết thật tái. Với Firtho, đó hoàn toàn không phải triệu chứng của bệnh cũ.',
        'Người hầu Grant, trông như một cậu nhóc mà cứ khăng khăng mình đã ngoài ba mươi, thì thào thêm một chuyện khác. Chiếc mặt dây chuyền rơi trong nhà là của Jekyll, bên trong có ảnh phu nhân Maria. Jekyll thầm thương bà đã lâu, chỉ là bà chưa từng đáp lại. Vậy có thể nào ông ta giết chủ để được gần bà? Khả năng ấy không thể loại trừ, dù trông Jekyll chẳng có vẻ gì là vui.'
      ] },
      { h: 'Căn phòng khóa trái', p: [
        'Chưa ai thấy Howard bị thương ở đâu, nên muốn gỡ mối nghi của Firtho thì phải xem tận nơi ông chết. Nhưng Boris, say khướt, ngồi chắn trước cửa và đuổi cô đi. Tới khi Edgar bước lại bảo cậu ta đứng dậy, Boris chỉ thẳng vào ông mà gào rằng cha tôi chết rồi, ở đây ông chẳng còn quyền gì nữa, tất cả là lỗi của ông, rồi đổ gục xuống. Edgar mời Thám tử vào phòng, còn mình thì cáo bận. Nếu gặp ngõ cụt, cô cứ tới Sunday Lounge tìm ông. Ông giúp nhiệt tình đến mức hơi đáng ngại.',
        'Căn phòng không có cửa sổ, và ổ khóa kiểu cũ một khi đã khóa từ bên trong thì phải có chìa mới mở được từ bên ngoài. Dưới khung giường có một vết lõm, như thể Howard từng giấu thứ gì ở đó. Cuốn sổ của ông toàn những ghi chép nguệch ngoạc về máu, về bốn thể dịch, về bột đất son, phẩm yên chi và si-rô, tức là công thức máu giả trên sân khấu. Lẫn trong đó là một dòng về Boris, viết rằng đứa con ấy muốn ông chết.',
        'Trong lò sưởi, giữa đống tro của rất nhiều quần áo, còn sót những sợi len chưa cháy hết, vài chiếc khóa kim loại, và lưỡi dao rọc giấy bị hun đen, đúng kích cỡ của vết thương Firtho đã thấy. <span class="clue" data-clue="ashes">Hóa thành tro.</span> Trên bàn có một cuộn băng dính vừa mới dùng, vì đầu băng vẫn còn dính, và một ống tiêm. Nó từng chứa huyết thanh ma cà rồng hoặc thuốc mê đặc chế, nhưng giờ không còn một giọt, vì người dùng đã cố ý rửa sạch. <span class="clue" data-clue="syringe">Ống tiêm đã dùng.</span>',
        'Tủ áo thì trống trơn, bên trong có những vệt trắng dài, mảnh, nằm lộn xộn, như thể thứ gì dán ở đó đã bị giật ra. Không muốn đụng vào vật chứng, Thám tử xin Sidney một cuộn băng khác, rồi nhờ Firtho giúp làm thí nghiệm. Firtho vốn mê thí nghiệm nên gật đầu ngay, và chỉ hiểu ra khi đã bị dán chặt trong tủ. Thử vài tư thế thì vị trí của các vệt hiện rõ, có lẽ băng dính ở cổ chân, đầu gối và vai. Nhưng cũng rõ rằng không ai tự dán mình trong đó lâu mà không chết ngạt. <span class="clue" data-clue="closet">Vệt trắng trong tủ áo.</span> Mải nghĩ, Thám tử quên cả gỡ Firtho ra. Lúc thoát được, Firtho bảo đó chẳng phải thí nghiệm gì hết, còn Thám tử lỡ miệng đáp rằng Alf hay ai khác cũng làm được, thế là Firtho bỏ đi.',
        'Boris lúc này đã tỉnh rượu phần nào, nhưng vẫn khó chịu ra mặt vì người ngoài cứ xen vào chuyện nhà mình. Hỏi tới nợ nần, cậu ta bảo đã trả hết rồi, mà trả bằng tiền ở đâu ra thì lại lảng mắt đi. <span class="clue" data-clue="boris">Boris cản trở.</span> Cậu ta nhớ lúc cửa bật mở có mùi khét, còn cha thì nằm trên sàn, mắt trợn ngược, lưỡi thè ra, môi dính máu, mặt trắng bệch.',
        'Như thế không khớp với cái xác họ đã thấy. Để không ai kịp mớm lời cho ai, Thám tử và Firtho chia nhau hỏi riêng hai cô hầu có mặt hôm ấy, Sidney và Annie, và lại được nghe thêm một khuôn mặt khác, lần này mắt nhắm nghiền, môi mím chặt, đầy vẻ sợ chết. <span class="clue" data-clue="accounts">Lời khai vênh nhau.</span> Hoặc tất cả đều nói dối, hoặc chẳng ai trong số họ thật sự nhìn thấy gì.',
        'Vết thương biến mất, chỗ nấp của hung thủ, những lời khai trái ngược, Thám tử nghĩ mãi mà vẫn thiếu một mảnh. Giá có em trai ở bên thì có bị kẹt thế này không? Cuối cùng cô quyết định tới gặp Edgar. Firtho không đi cùng, viện cớ phòng khám đã đóng cửa gần hai ngày, vả lại Alf hay ai khác cũng thay mình làm trợ lý được kia mà.'
      ] },
      { h: 'Chiếc mặt nạ thứ bảy', p: [
        'Ở Sunday Lounge, Edgar không vội trả lời. Ông kể ngày xưa người ta trữ lúa trong những căn lều sơ sài, gặp đủ nắng, gió và mưa thì lúa hóa thành rượu, và chuyện của Howard cũng thế, nghiên cứu đưa ông tới một ngã rẽ, để ông hóa thành một thứ khác. Người chết trong căn phòng kia không còn là người nữa mà đã thành ma cà rồng, nên mới sợ ánh sáng, vết thương mới tự lành, và mới tự chui ra khỏi mộ. Đó vốn là đề tài Howard theo đuổi dưới sự bảo trợ của ông. Theo ông, vụ này chẳng có hung thủ nào hết, còn người hầu khai vênh nhau chỉ vì Boris bắt họ giấu chuyện ấy.',
        'Đừng nghe ông ta, có tiếng nói cắt ngang. Firtho bước vào, mang theo cánh tay của Howard mà cô vừa khám nghiệm xong. Theo độ phân hủy, ông chết vào khoảng giữa trưa hôm trước, và mô chết của ông y hệt mọi xác chết bình thường. Nếu đã hóa ma cà rồng, sao lại như thế? <span class="clue" data-clue="firtho">Lời khai của Firtho.</span> Edgar chỉ nhún vai, bảo mình đâu phải học giả, rồi đưa cho Thám tử một chiếc chìa khóa. Câu trả lời cô tìm nằm ở chi nhánh High Peers của Viện Nghiên cứu.',
        'Một học giả ở đó nhận ra chìa khóa và dẫn họ vào phòng thí nghiệm của Howard. Trên giá ống nghiệm trống mất hai chỗ. Trong hồ sơ, chính Howard cũng hoài nghi chuyện ma cà rồng có thật, vậy mà các bản báo cáo gửi Nam tước lại viết nắn nót về những biến đổi trên cơ thể mình, nào da tái đi, nào sợ ánh sáng, có lúc còn mất hẳn dấu hiệu sống. Firtho gạt đi, vì mấy thứ đó bác sĩ nào cũng tạo ra được. Có điều qua đây có thể thấy Howard rất muốn Edgar tin là mình sắp thành công.',
        'Theo ghi chép, muốn hóa ma cà rồng thì phải tiêm một loại huyết thanh đỏ rồi úp Mặt nạ bạc lên mặt, và xong nghi thức, mặt nạ sẽ thành khuôn mặt mới. <span class="clue" data-clue="rites">Nghi thức ma cà rồng.</span> Một tập khác nói về thứ thuốc mê đặc chế màu vàng, làm từ độc tố, có thể tạm thời che đi mọi dấu hiệu sống, và tẩm lên đồ vật thì đồ vật ấy cũng mang dược tính. Trên giá có chỗ cho bảy chiếc mặt nạ, nhưng chỉ còn sáu. <span class="clue" data-clue="mask">Mặt nạ bạc.</span> Người học giả nhớ rằng mới đây Howard đã mang về nhà một chiếc mặt nạ cùng hai lọ thuốc, một đỏ một vàng, nói là để tự vệ, và để dạy cho ai đó một bài học.',
        'Vậy là lời khai vênh nhau đã có lời giải. Lúc được tìm thấy, Howard đeo mặt nạ, nên không ai thật sự nhìn thấy mặt ông. Boris muốn giấu nhẹm mọi thứ dính tới ma cà rồng nên bắt mọi người ngậm miệng, và mỗi người đành bịa ra một khuôn mặt. <span class="clue" data-clue="masked">Xác chết đeo mặt nạ.</span>',
        'Thám tử thú nhận cô bắt đầu thấy có thể ma cà rồng là thật. Firtho đã nhận ra từ trước, vì cả ngày nay cứ nghĩ tới đâu là Thám tử lại thẫn thờ tới đó. Bác sĩ thì phải để ý chứ, Firtho nói, rồi ngập ngừng thêm rằng với cô, Thám tử là người đặc biệt, và có lẽ cô cũng đặc biệt với Thám tử, dù chỉ một chút, nên mới được giao cho những việc không giao cho ai khác. Thám tử đáp tất nhiên rồi, vì họ là bạn, họ tin nhau. Firtho thở dài mắng một tiếng ngốc, rồi giục Thám tử về dinh thự nghỉ và trông chừng Boris, còn mình ở lại đọc hết đống tài liệu.',
        'Sáng hôm sau, Thám tử tỉnh dậy trên sofa vì tiếng cãi vã. Boris đòi bỏ đi, vì sợ “thứ đó” sẽ quay lại trả thù, còn Jekyll giữ cậu ta lại theo lệnh của Nam tước, khiến Boris mắng ông không phải quản gia mà là chó săn của Edgar. Thám tử tuyên bố hôm nay cô sẽ khép lại vụ này, và từ giờ tới lúc đó không ai được rời dinh thự. Chính Edgar là người nhắc cô rằng Miss Mortis vẫn chưa tới.',
        'Firtho nằm trên sàn phòng thí nghiệm, không thở, tim không đập. Trên cánh tay có một vết kim tiêm, da xung quanh bầm tím, giống hệt vết bầm trên tay Howard. <span class="clue" data-clue="bruising">Nguyên nhân vết bầm.</span> Thám tử còn đang gọi tên cô trong tuyệt vọng thì Firtho mở mắt và bắt đầu đọc số liệu. Cô tìm được cả hai lọ thuốc, không kịp thử cách nào khác nên tiêm luôn vào mình lúc nửa đêm, còn đeo cả mặt nạ. Huyết thanh ma cà rồng chẳng có tác dụng gì. Thuốc mê thì gần ba tiếng sau mới ngấm, rồi suốt bốn tiếng liền cô không thể tự tỉnh, và tỉnh rồi tay chân vẫn rã rời. <span class="clue" data-clue="state">Thể trạng của Firtho.</span>',
        'Thám tử mắng cô ngốc, cần kết quả tới đâu cũng không được lấy mình ra thử. Tìm hiểu thứ thuốc chưa ai biết là bổn phận của bác sĩ, Firtho đáp, nhất là khi muốn xứng với thám tử giỏi nhất Silvernia. Thám tử ôm chầm lấy cô, dìu cô tới giường, và hứa sẽ nhớ từng chi tiết. Ba năm rồi, đây là lần đầu Firtho được làm trợ lý duy nhất, nên trước khi thiếp đi, cô chỉ hỏi mình làm có tốt không.',
        'Trong phòng ngủ của Howard còn một thứ khiến Thám tử nghĩ mãi, là chiếc áo khoác dài và đôi giày da ông hay mang. Người hầu giặt đồ của ông gần như mỗi ngày, vậy mà trên da giày vẫn thoang thoảng một mùi ngọt lẫn đắng, như sô-cô-la hay cam thảo. Mùi này cô mới gặp gần đây thôi, nhưng là ở đâu? <span class="clue" data-clue="scent">Mùi đắng ngọt quen thuộc.</span>',
        'Cuối cùng là chuyện chìa khóa. Cả Howard lẫn Nam tước Edgar đều có chìa cổng chính và chìa phòng ngủ, Jekyll chỉ giữ chìa cổng, còn Boris thì cạy khóa rất thạo. <span class="clue" data-clue="key">Người giữ chìa khóa.</span>'
      ] }
    ],
    deduction: {
      intro: 'Mọi chuyện bắt đầu từ một bác sĩ mất tích, còn đáp án thì nằm trong căn phòng khóa trái, nơi Howard Williams đã chết rồi dường như “sống lại”.',
      steps: [
        { q: 'Firtho đã đi đâu?', uses: ['liquid', 'debris'], p: [
          'Thứ bị kéo ra cửa là một món đồ cồng kềnh Firtho mang từ ngoài về rồi cất trong phòng khám, và nó dính bùn nghĩa trang. Biết tính Firtho thì đó chỉ có thể là chiếc túi đựng xác. Cô đang chờ một cái xác, nên chuyến đi này hẳn có liên quan tới một cái chết.'
        ]},
        { q: 'Firtho định đón ai?', uses: ['williams'], p: [
          'Người trong thư họ Williams, đang ốm nặng, và có lẽ đã chết trước khi Firtho kịp tới. Gia tộc này có phần mộ sau Nhà thờ Ánh Sáng, nên phải tới đó xem.'
        ]},
        { q: 'Howard chết lúc nào?', uses: ['sidney', 'firtho'], p: [
          'Sidney nghe tiếng hét lúc ba giờ chiều, tới khi mở được cửa thì chủ đã chết, nên ai cũng nghĩ đó là tiếng kêu cuối cùng của Howard. Nhưng theo kết quả khám nghiệm của Firtho, ông chết từ khoảng giữa trưa.',
          'Nếu cả hai đều đúng thì tiếng hét kia không phải của Howard, mà của một người khác, và phải có lý do. <span class="clue" data-clue="scream">Tiếng hét từ người khác.</span>'
        ]},
        { q: 'Vì sao các lời khai vênh nhau?', uses: ['accounts', 'mask'], p: [
          'Ai cũng nói dối, nhưng lại nói dối không khớp nhau, như thể đang cố che một điều mà chính họ cũng không nhìn thấy. Vì người chết đeo mặt nạ khi được tìm thấy nên chẳng ai thấy mặt ông. Boris muốn giấu mọi dấu hiệu ma cà rồng, và những người khác đành khai theo ý cậu.'
        ]},
        { q: 'Vì sao vết bầm biến mất?', uses: ['masked', 'bruising'], p: [
          'Đây là điểm kỳ lạ nhất, mà cũng là chỗ dễ gỡ nhất. Firtho đã thấy vết bầm trên tay người được khiêng đi, còn trên cái xác dưới mộ thì không có. Và chính Firtho đã chứng minh rằng thuốc mê đặc chế để lại đúng những vết bầm ấy trên người còn sống.',
          'Vậy thì chẳng có “hồi sinh” nào hết. Dưới tấm vải liệm trắng hôm ấy là một thân thể khác, còn Mặt nạ bạc và quần áo của người chết lo nốt phần còn lại. <span class="clue" data-clue="body">“Thi thể” khác.</span>'
        ]},
        { q: 'Kẻ giết người thoát khỏi căn phòng khóa trái bằng cách nào?', uses: ['body', 'closet'], p: [
          'Phòng ngủ khóa trái từ bên trong, người làm vào thì chỉ thấy xác chứ không thấy hung thủ. Mà vệt băng dính trong tủ áo thì không tự dưng có, nghĩa là hung thủ đã giấu một thứ trong đó, và thứ ấy không phải hung khí.',
          'Hung thủ giấu xác Howard vào tủ, đeo mặt nạ, rồi để thuốc mê biến mình thành cái xác, thế là được khiêng thẳng ra khỏi phòng. Thoát khỏi căn phòng kín, trỗi dậy từ nấm mồ… tất cả hóa ra đơn giản vậy.'
        ]},
        { q: 'Ai đã trả cái xác thật về mộ trước khi trời tối?', uses: ['state', 'scent'], p: [
          'Muốn đổi “thi thể” dưới mộ lấy xác thật, chỉ có thể làm trong lúc mọi người còn ở nhà thờ. Người thế chỗ cái xác phải vắng mặt ở đám tang mà không ai thấy lạ, tức là một trong ba người ra ngoài mua đồ, và trong ba người chỉ quản gia Jekyll có vóc dáng giống Howard. Ông ta lại giúp chủ làm nghiên cứu nên hiểu rõ thứ thuốc kia.',
          'Nhưng Firtho mê man nhiều giờ, tỉnh lại vẫn yếu rã rời, nên Jekyll không thể tự đào mình lên rồi vác xác đi. Phải có thêm người nữa. Mùi đắng ngọt trên đôi giày chính là mùi chiếc bánh sô-cô-la Alf đánh rơi ở nghĩa trang đêm ấy.',
          'Sidney xác nhận lúc khiêng đi, cái xác vẫn mang giày. Vậy là trong lúc cả nhà đi đưa tang, một kẻ khác đã vào phòng ngủ, lấy áo khoác và đôi giày da của Howard mặc vào, rồi đi lại trong nghĩa trang đêm đó.'
        ]},
        { q: 'Jekyll có hành động một mình?', uses: ['key'], p: [
          'Kẻ đồng mưu này biết rõ tác dụng của thuốc mê, được Jekyll tin cậy, không có mặt ở đám tang, và mở được cửa dinh thự lẫn phòng ngủ để lấy cái xác trong tủ ra. Người có đủ chìa khóa thì chỉ còn một.'
        ]}
      ]
    },
    ending: { h: 'Kẻ giật dây sau tấm màn', orig: 'The Shadow Lurking Behind the Scenes', img: 'true',
      line: 'Howard Williams không hóa thành ma cà rồng. Xác chết sống lại chỉ là ảo ảnh do hai kẻ cùng dựng lên trong bóng tối.',
      p: [
        'Học giả Howard Williams theo đuổi phép hóa thân ma cà rồng, nhưng lại rút bớt kinh phí nghiên cứu để lo cho gia đình. Nam tước Edgar, quản sự của Học viện Hoàng gia, phát hiện chuyện ấy và quyết trả đũa bằng một âm mưu giết người.',
        'Ông ta tìm tới quản gia Jekyll và hứa rằng nếu trừ khử được Williams, Học viện sẽ hậu đãi người vợ góa của ông ấy. Thế là hai kẻ bắt tay nhau.',
        'Hôm ấy Jekyll dựng sẵn chứng cứ ngoại phạm để ai cũng tưởng ông ra ngoài mua đồ, trong khi thật ra ông ở lại phòng Williams bàn chuyện thí nghiệm như thường lệ, và chính Williams khóa trái cửa từ bên trong. Đợi ông chợp mắt, Jekyll úp gối làm ông chết ngạt, nhưng Williams kịp vung con dao rọc giấy giấu dưới nệm chém trúng tay kẻ giết mình.',
        'Lưỡi dao đã tẩm thuốc mê, và Jekyll biết chừng ba tiếng nữa mình sẽ lịm đi như chết. Trong khoảng thời gian ấy, ông đổi quần áo với Williams, dán xác ông vào tủ, đốt quần áo trong tủ cùng con dao, đeo mặt nạ lên, rồi hét lên một tiếng ngay trước khi thuốc ngấm.',
        'Boris khiếp đảm khi thấy cái xác, nhất là chiếc mặt nạ, và tin cha mình đã hóa thành ma cà rồng nên vội vàng lo tang lễ. Còn Edgar, kẻ giật dây, nhân lúc nhà vắng đem xác Williams ra nghĩa trang, đánh thức Jekyll dưới mộ rồi trả cái xác thật về chỗ. Thấy Firtho và Thám tử tới đào mộ, ông ta sai bầy người sói đuổi họ đi.',
        'Người duy nhất làm được tất cả những việc ấy là người vẫn còn giữ chìa khóa. Giờ chỉ còn thiếu một cái bẫy để bắt Nam tước Edgar tự hạ mặt nạ.'
      ]},
    after: [
      { h: 'Lột mặt nạ quản gia', p: [
        'Trước khi trở lại dinh thự, Thám tử đã biết mình phải diễn. Cô tập hợp mọi người và nói rằng ngày hôm ấy, khi phá cửa xông vào, họ không tìm thấy nạn nhân mà tìm thấy chính kẻ giết người. Rồi cô quay sang Jekyll.',
        'Ông ta đã sắp sẵn chuyến đi mua đồ để ai cũng tưởng mình vắng nhà, trong khi thật ra vẫn ở trong phòng với Howard. Đợi chủ ngủ trưa, ông ta úp gối lên mặt ông. Nhưng Howard đã đề phòng Boris từ lâu, giấu sẵn con dao rọc giấy tẩm thuốc dưới nệm, nên kịp vung nó chém vào tay kẻ giết mình. Thuốc mê ba tiếng sau mới ngấm, và Jekyll dùng ba tiếng ấy để đổi quần áo, dán xác chủ vào tủ, đốt hết những gì cần đốt, rồi đeo mặt nạ và hét lên. Boris vốn sợ cha, lại càng sợ ma cà rồng, nên chẳng ai dám gỡ mặt nạ ra xem.',
        'Jekyll hỏi vậy bằng chứng đâu. Thám tử bảo ông ta xắn tay áo lên, vì vết thương sâu như thế chưa thể lành, chỉ đang được che bằng phấn. Jekyll im lặng một lúc rồi nhận hết. Ông ta không hề muốn tiêm thứ thuốc ấy, là chủ đã tẩm nó lên lưỡi dao, và khi thấy nó bắt đầu ngấm, ông ta hiểu mình chỉ còn một con đường.',
        'Edgar vỗ tay khen một màn trình diễn tuyệt vời, rồi vội về ghi lại. Đợi ông đi khuất, Thám tử mới nói với Sidney rằng vụ án đã phá, nhưng cô còn cần người giúp dụ một kẻ ra mặt. Cô khuyên đưa Boris vào bệnh viện, và nhờ Sidney nhắn Firtho tỉnh dậy thì tới gặp mình.'
      ] },
      { h: 'Lửa trong phòng sách', p: [
        'Rồi lửa bốc lên trong phòng sách nhà Williams. Edgar và Madeline đứng ngoài cửa nhìn vào. Bên bàn, một người đàn bà mặc đồ tang gục đầu bất động. Phu nhân vốn yếu đuối, Edgar nói, mất chồng rồi mất con thì sao chịu nổi. Howard đã xuống mồ, con trai ông ta cũng vậy, và ngọn lửa này sẽ khép lại câu chuyện. Madeline kêu nóng, ông xin lỗi vì hay quên giống loài của cô khác con người tới đâu, với bộ lông giấu bên dưới thì hẳn là nóng lắm.',
        'Khép lại sao được khi sự thật còn bị giấu, Thám tử bước ra nói. Trong phòng ngủ của Howard có một đôi giày ám mùi bánh sô-cô-la của Alf, chiếc bánh rơi ở nghĩa trang đêm đó. Jekyll lúc ấy đang mặc đồ của Howard nằm dưới mộ, nên người mang đôi giày này phải là kẻ khác, có chìa khóa, và vào được dinh thự khi cả nhà đi đưa tang. Edgar cười, mùi bánh thì chứng minh được gì.',
        'Đó mới là khởi đầu thôi. Firtho đã đánh cược cả tính mạng để cho thấy người tiêm thuốc tỉnh lại cũng không nhấc nổi tay chân, vậy thì Jekyll không thể tự chui khỏi quan tài, càng không thể quay về lấy xác. Hai người đã bàn trước với nhau. Jekyll làm vì si mê phu nhân, hoặc vì một lời hứa nào đó. Trong lúc nhà vắng, Edgar vào lấy xác Howard cùng áo khoác và đôi giày để cải trang, mang tới nghĩa trang, đánh thức Jekyll rồi trả xác thật về mộ. Nhưng ông không ngờ Firtho lại tới với chiếc túi đựng xác. Sợ lộ chuyện, ông sai bầy người sói đuổi họ đi, để cái chết này mãi mãi là một truyền thuyết về ma cà rồng.',
        'Edgar khen cô suy luận tuyệt đẹp, chỉ tiếc đã muộn. Tội đã đổ lên đầu Jekyll, cậu chủ chết trong bệnh viện, còn phu nhân đang cháy trong kia. Thám tử hỏi ông có tận mắt thấy xác Boris không, vì đâu phải chỉ mình ông biết trò cải trang. Không thể nào, Edgar nói, mũi người sói đâu dễ lừa, làm sao cô kiếm được một cái xác giống cả hình dáng lẫn mùi. Nhưng tôi thì kiếm được, người đàn bà trong phòng cháy lên tiếng, rồi đứng dậy, cầm tờ báo đang bén lửa bước ra và trút bỏ lớp cải trang. Đó là Firtho, người mà chính Edgar từng nói là suốt ngày chỉ nghiên cứu xác chết.',
        'Edgar gọi Madeline. Cô trợ lý hóa thành người sói, đuổi họ ra tận ngoài phố, và phải vất vả lắm hai người mới hạ được cô ta.',
        'Tới lúc đó Edgar mới chịu thua. Đứng trên bậc thềm trước ngôi nhà đang cháy, ông nói về các học giả của Học viện, những người đã đạt tới thành tựu không ai dám mơ dưới sự nâng đỡ của ông, trong đó có cả cha của Firtho. Nhưng ánh sáng nào cũng có bóng. Howard không phải kẻ đầu tiên biển thủ tiền nghiên cứu, và xóa đi những vết nhơ như thế là bổn phận của ông.',
        'Firtho gọi thẳng ông là đồ hèn hạ. Howard có làm giả kết quả thật, nhưng gia đình ông ấy nào hay biết, vậy mà Edgar vẫn định giết cả Boris lẫn phu nhân Maria. Đó là thù riêng, đâu phải vì danh dự của Học viện. Edgar bật cười, Miss Mortis bé nhỏ mà cũng biết đứng ra bênh vực người khác. Cha cô hẳn sẽ vui lắm khi thấy cô không còn là đứa trẻ lủi thủi chỉ có con dao mổ làm bạn.',
        'Ông cảm ơn Thám tử vì màn trình diễn, nói đã tới lúc mình phải trả giá, rồi quay lưng bước vào biển lửa. Thám tử lao theo, nhưng Madeline nằm dưới đất đã dùng chút sức cuối cùng túm chặt lấy chân cô, và cô chỉ còn biết với tay ra mà nhìn ngọn lửa khép lại.'
      ] },
      { h: 'Năm ngày sau', p: [
        'Báo đưa tin nhà Williams cháy rụi, sau được dựng lại nhờ Sở Cảnh sát giúp sức. Phu nhân Maria gom bản thảo của chồng thành bộ Di cảo Williams, trưng bày ngay tại dinh thự. Phần viết về ma cà rồng kéo tới rất đông người mê chuyện huyền bí, tuy chẳng mấy ai tin là thật, có người còn bảo đem viết thành tiểu thuyết thì hợp.',
        'Trên bàn Thám tử còn hai lá thư. Lá thứ nhất của Học viện Hoàng gia, ca ngợi tài phá án và trân trọng mời cô làm thành viên chính thức. Nếu ở đó ai cũng điên như ông Nam tước, cô nghĩ, thì tốt nhất nên tránh cho xa.',
        'Lá thứ hai của Firtho. Cô viết rằng mấy hôm nay phòng khám bận quá, giờ mới nhớ ra chính mình là người thuê Thám tử, nên muốn hỏi thù lao thế nào. Mặt khác, Thám tử cũng còn nợ cô tiền công trợ lý, nhất là cho cái vụ trong tủ áo, nên hãy ghé qua mà bàn trực tiếp, kẻo lại vùi đầu vào vụ mới rồi quên mất. À, Alf có hứa làm cho cô một chiếc bánh sô-cô-la khác mà tới giờ chưa thấy đâu. Không phải Thám tử đang ăn bánh của cô đấy chứ? Cô cho một ngày để mang tới, nguyên vẹn, không sứt mẻ, bằng không sẽ tính là ăn cắp của khách hàng. Cuối thư ký tên “trợ lý (không ai thay được) của cô, Firtho”.',
        'Đúng lúc ấy, Alf bưng ra một chiếc bánh sô-cô-la còn nguyên.'
      ] }
    ],
    alt: [
      { h: 'Nước cờ liều lĩnh', orig: 'A Daring Ploy', img: 'alt2', p: [
        'Nếu đi tới cùng con đường “thi thể khác” nhưng ghép <span class="clue">Lời khai của Jekyll</span>, <span class="clue">Ống tiêm đã dùng</span>, <span class="clue">Hóa thành tro</span> và <span class="clue">Tiếng hét từ người khác</span>, lời giải sẽ là: Jekyll làm tất cả một mình.',
        'Hắn ở lại phòng ngủ từ trước mười hai giờ trưa, đợi Howard cài then cửa từ bên trong rồi mới ra tay. Để thoát thân, hắn đổi quần áo với nạn nhân, đeo Mặt nạ bạc, và nằm im trong căn phòng lặng ngắt gần ba tiếng. Ngay trước lúc thuốc mê ngấm, hắn hét lên một tiếng thất thanh để cậu chủ và mọi người chạy tới “phát hiện” ra mình, ai cũng tưởng hắn là Howard.',
        'Sợ hãi tột độ, Boris không dám gỡ mặt nạ khỏi “cái xác”, chỉ ra lệnh khiêng ngay tới nghĩa trang chôn cất. Bằng một canh bạc liều lĩnh như thế, kẻ giết người đã được khiêng thẳng qua cửa chính, tới tối thì tự chui lên khỏi mộ, quay về lấy xác thật trả vào quan tài.',
        'Jekyll nhận tội, Boris được đưa vào bệnh viện, và vụ án coi như đã xong. Nhưng về tới văn phòng, Thám tử cứ thấy mình còn bỏ sót điều gì. Alf an ủi cô bằng một chiếc bánh sô-cô-la mới. Mùi này, sao mà quen đến thế?'
      ] },
      { h: 'Tâm địa đa nghi', orig: 'The Paranoid Heart of Evil', img: 'alt', p: [
        'Nếu chọn <span class="clue">Xác chết đeo mặt nạ</span> và <span class="clue">Nghi thức ma cà rồng</span>, rồi <span class="clue">Người giữ chìa khóa</span> và <span class="clue">Boris cản trở</span>, lời giải sẽ là: chiếc mặt nạ, vết thương tự lành và ngôi mộ trống đều cho thấy Howard đã hoàn tất nghi thức. Ông bị đâm đúng lúc đang đeo mặt nạ làm phép hóa thân, và trong đêm, thể chất phi thường đã chữa lành vết thương.',
        'Căn phòng khóa trái chỉ là chuyện bịa để che giấu các thí nghiệm. Trong những người có mặt ở dinh thự, chỉ Boris có gan xông vào phòng cha để tấn công ông, rồi bắt cả nhà nói dối theo mình.',
        'Nghe Thám tử nói thế, người hầu hoảng hốt hỏi có phải ông chủ sẽ quay về giết hết mọi người không, còn Boris thì cười sằng sặc, gào rằng đáng lẽ phải băm nhỏ cái xác ra mà đốt. Vì chẳng còn ai chết nên cũng chẳng có án mạng nào, Thám tử chỉ khuyên đưa cậu ta vào bệnh viện, phần còn lại là việc của hiệp sĩ và nữ tu.',
        'Rex rút lại lời buộc tội, bảo để xảy ra chuyện siêu nhiên là gánh nặng của phía ông. Cô thật sự tin có ma cà rồng ư? Thám tử đáp cô đã tưởng là mình tin, nhưng giờ thì không chắc nữa. Báo chí nói về nó không ngớt, vậy mà chưa một ai tận mắt thấy con ma cà rồng ấy.'
      ] }
    ],
    clues: [
      { k: 'liquid', vn: 'Vệt chất lỏng', en: 'Trail of Liquid', d: 'Có thứ gì đó bị kéo lê qua vũng chất lỏng đổ trên sàn. Nhìn hướng các vệt, nó bị kéo về phía cửa.' },
      { k: 'debris', vn: 'Đất vụn', en: 'Loose Debris', d: 'Ít đất vụn còn sót trên sàn phòng khám, mềm và ẩm, có lẫn rêu.' },
      { k: 'williams', vn: '“Williams”', en: '"Williams"', d: 'Một lá thư bị vứt dưới đất nhắc tới một người họ Williams. Thám tử nhớ đã thấy họ này ở nghĩa trang của Nhà thờ Ánh Sáng.' },
      { k: 'sidney', vn: 'Lời khai của Sidney', en: 'Sidney\'s Testimony', d: 'Khoảng ba giờ chiều, một tiếng hét vang khắp dinh thự. Phòng ngủ khóa trái từ bên trong cho tới khi cậu chủ Boris cạy khóa. Trong phòng, Howard đã chết, người lạnh ngắt.' },
      { k: 'firtho', vn: 'Lời khai của Firtho', en: 'Firtho\'s Testimony', d: 'Firtho mang cánh tay của Howard về phòng khám khám nghiệm. Ông chết vào khoảng giữa trưa. Tử thi co cứng như xác chết bình thường, loại trừ khả năng nhiễm chứng ma cà rồng.' },
      { k: 'accounts', vn: 'Lời khai vênh nhau', en: 'Conflicting Accounts', d: 'Hỏi về vẻ mặt của Howard lúc chết, người hầu và cậu chủ Boris mỗi người tả một kiểu.' },
      { k: 'mask', vn: 'Mặt nạ bạc', en: 'Silver Mask', d: 'Mặt nạ tìm thấy trong phòng thí nghiệm của Howard. Giá có chỗ cho bảy chiếc, nhưng chỉ còn sáu.' },
      { k: 'masked', vn: 'Xác chết đeo mặt nạ', en: 'Masked Corpse', d: 'Lời khai về vẻ mặt người chết vênh nhau vì lúc được tìm thấy, mặt ông bị mặt nạ che kín. Theo ghi chép của Howard, chiếc mặt nạ giúp người đeo hóa thành ma cà rồng qua một nghi thức đặc biệt.' },
      { k: 'rites', vn: 'Nghi thức ma cà rồng', en: 'Vampire Rites', d: 'Theo ghi chép của Howard, người thường có thể hóa thành ma cà rồng trong một giờ, nếu tự tiêm thuốc chuyển hóa rồi úp Mặt nạ bạc lên mặt.' },
      { k: 'bruising', vn: 'Nguyên nhân vết bầm', en: 'Cause of Bruising', d: 'Firtho tự tiêm thuốc mê, trên người cô hiện ra những vết bầm giống trên xác Howard. Theo sổ ghi chép, thuốc này giấu được mọi dấu hiệu sống của người còn sống.' },
      { k: 'key', vn: 'Người giữ chìa khóa', en: 'Ownership of the Key', d: 'Cả Howard lẫn Nam tước Edgar đều có chìa cổng chính và chìa phòng ngủ. Ngoài ra, cậu chủ Boris cạy khóa rất thạo.' },
      { k: 'boris', vn: 'Boris cản trở', en: 'Boris\'s Interference', d: 'Cậu chủ Boris liên tục cản trở cuộc điều tra, khó chịu vì người ngoài xen vào nỗi đau của gia đình.' },
      { k: 'body', vn: '“Thi thể” khác', en: 'Another "Body"', d: '“Cái xác” Firtho thấy được khiêng khỏi dinh thự có thể là đồ giả: một người sống tự đưa mình vào giấc ngủ như chết.' },
      { k: 'closet', vn: 'Vệt trắng trong tủ áo', en: 'White Markings Inside the Closet', d: 'Vệt trong tủ áo là dấu băng dính còn sót, có lẽ để giữ thứ gì đó cố định. Vài lần thử cho thấy không ai tự dán mình vào tủ mà không chết ngạt.' },
      { k: 'syringe', vn: 'Ống tiêm đã dùng', en: 'Used Syringe', d: 'Ống tiêm tìm thấy trong phòng ngủ, từng chứa huyết thanh ma cà rồng hoặc thuốc mê đặc chế. Không còn một giọt nào, người dùng đã cố ý vét sạch.' },
      { k: 'ashes', vn: 'Hóa thành tro', en: 'Reduced to Ashes', d: 'Lò sưởi từng đốt một lượng lớn quần áo. Trong tro còn một con dao rọc giấy.' },
      { k: 'scream', vn: 'Tiếng hét từ người khác', en: 'A Scream From Elsewhere', d: 'Sidney nghe tiếng hét lúc khoảng ba giờ chiều, nhưng Howard chết khoảng giữa trưa. Tiếng hét ấy là của người khác.' },
      { k: 'jekyll', vn: 'Lời khai của Jekyll', en: 'Jekyll\'s Testimony', d: 'Theo lịch Jekyll đưa ra, chiều hôm xảy ra án mạng, ông cùng Grant và một cô hầu gác cổng ra ngoài mua đồ. Những người còn lại đều chứng kiến vụ việc và dự đám tang.' },
      { k: 'scent', vn: 'Mùi đắng ngọt quen thuộc', en: 'Familiar Bittersweet Scent', d: 'Bộ đồ người quá cố hay mặc, đã giặt sạch, kiểu dáng khác hẳn bộ ông mặc khi chôn. Cặn đen trong thớ da thuộc thoang thoảng mùi đắng ngọt, như sô-cô-la hay cam thảo.' },
      { k: 'state', vn: 'Thể trạng của Firtho', en: 'Firtho\'s Physical State', d: 'Từ lúc tiêm thuốc mê tới lúc Firtho tỉnh lại là hơn sáu giờ. Tỉnh rồi sức lực vẫn hồi lại rất chậm.' },
      { k: 'apology', vn: 'Lời xin lỗi của Alf', en: 'Alf\'s Apology', d: 'Alf lỡ “mượn” dao mổ của Firtho để làm gà quay, nên nướng một chiếc bánh để xin lỗi. Không có chỗ nào trên Bảng bằng chứng dùng tới manh mối này.' }
    ]
  },
  {
    id: 'out-of-the-downpour',
    code: 2005,
    title: 'Từ trong cơn mưa',
    orig: 'Out of the Downpour',
    chain: 'Vụ lẻ',
    place: 'Dinh thự nhà Williams · Felix, phố Morgue',
    board: A + 'boards/board-2005.webp',
    lqip: A + 'boards/board-2005-lqip.webp',
    cloth: '#1d2a33', foil: '#c8d0d6', accent: '#7f9fb4',
    deck: 'Một bí mật chôn giấu cả trăm năm, một bóng ma trong cơn mưa như trút. Người chết đã thật sự trở về?',
    brief: 'Phu nhân Maria viết thư báo dinh thự nhà Williams có hồn ma không yên. Đêm qua, giữa cơn mưa, người hầu thấy một bóng đen và phu nhân nghe tiếng đàn ông trong ngôi nhà mà mọi cửa đều đã khóa.',
    story: [
      { h: 'Lá thư của phu nhân Maria', p: [
        'Chánh thanh tra Lorin đang than thở với Thám tử rằng phân loại báo cáo tội phạm hải quân với sổ bảo trì thiết bị mới thật là đau đầu, và ông chỉ muốn trốn đống ấy thêm chút nữa.',
        'Giữa lúc đó, Thám tử nhận được một lá thư của phu nhân Maria, báo rằng trong dinh thự nhà Williams có một hồn ma không yên. Đọc xong cô thấy có gì đó không ổn, nên quyết định đến xem.',
        'Ở dinh thự, cô hầu gái Sidney ra đón, mừng vì Thám tử tới đúng lúc, chỉ không ngờ hai người lại gặp nhau trong hoàn cảnh này. Từ sau chuyện đêm qua, phu nhân cứ ở lì trong phòng làm việc, còn Sidney thì chẳng biết phải làm sao. Phu nhân Maria ngại ngần xin lỗi vì đã làm phiền đột ngột, nhưng Thám tử là người duy nhất bà tin được. Thám tử đáp đó là việc của mình, rồi đề nghị bà kể lại từ đầu.',
        'Khoảng tám giờ tối qua, phu nhân đang ngồi trong phòng làm việc đọc tờ báo chiều thì thời tiết bỗng thay đổi, và bà linh cảm có điều chẳng lành. Bà bảo Sidney khóa hết cửa nẻo rồi về phòng ngủ. Từ ngày chồng mất, cuốn nhật ký ông để lại là thứ duy nhất khiến bà còn thấy ông ở gần, nên khi trời đổ mưa lúc chín giờ, bà vẫn đang đọc nó. Tim đập nhanh, lòng bồn chồn, vậy mà bà vẫn cố thức để đọc tiếp.',
        'Khoảng một tiếng sau, ngoài cửa sổ vọng tới giọng một người đàn ông. Bà xuống xem thì trong phòng làm việc chỉ có Sidney, mặt cắt không còn giọt máu, nói rằng cô thấy một bóng người đi vào đây, nhưng khi cô bước theo thì bóng ấy đã tan mất. Hai người soát lại thì cửa sổ vẫn đóng, bàn viết và sàn nhà sạch bong, những chỗ khác trong dinh thự cũng không có dấu vết gì. Phu nhân ngập ngừng, bảo bà đã nghĩ, đã mong đó là Howard trở về, rồi lại ho. Sức khỏe bà vốn yếu. Từ lúc ấy bà cấm Sidney bước vào hay dời bất cứ thứ gì trong phòng làm việc, nên Thám tử cứ việc xem, còn cần biết thêm gì thì hỏi Sidney.'
      ]},
      { h: 'Phòng làm việc', p: [
        'Nhờ vậy mà hiện trường gần như chưa ai đụng tới, và Thám tử bắt đầu từ những thứ quanh mình.',
        'Tờ báo chiều hôm qua nằm trên bàn viết, mép phía gần cửa sổ in rõ vệt nước. <span class="clue" data-clue="paper">Tờ báo dính nước.</span> Thế nhưng theo phu nhân Maria, cửa sổ và cửa phòng làm việc đều đóng chặt suốt từ lúc bà rời phòng. <span class="clue" data-clue="study">Phòng làm việc đóng kín.</span> Lạ hơn nữa, ngoài tờ báo ra thì mặt bàn sạch bong, không một vệt nước hay dấu chân nào. <span class="clue" data-clue="desk">Bàn viết sạch bong.</span>',
        'Mà theo lời phu nhân, đêm qua trên dinh thự trời bắt đầu mưa vào khoảng chín giờ. <span class="clue" data-clue="rain">Giờ trời mưa.</span>',
        'Giữa các kệ sách, Thám tử còn tìm thấy một tấm áo choàng thêu hoa diên vĩ, huy hiệu của nhà Flora, như thể có ai cố tình giấu ở đây. Bên trong nó bọc một con dao găm chế tác tinh xảo, <span class="clue" data-clue="cloak">Áo choàng trên kệ sách.</span> và trên chuôi dao khắc hai chữ cái E. W. <span class="clue" data-clue="dagger">Dao găm khắc chữ.</span>'
      ]},
      { h: 'Người thứ ba', p: [
        'Ra tới sảnh vào, cô lại thấy tấm thảm dính đất ẩm. Hôm nay lúc cô ra ngoài thì mặt đất đã khô, nên dấu đất này không thể do giày của cô để lại. <span class="clue" data-clue="tracks">Dấu bùn trên thảm.</span>',
        'Sidney hỏi ngay phu nhân có sao không. Thám tử bảo mình chỉ muốn sớm tìm ra sự thật để phu nhân yên lòng mà khỏe lại, và nhờ cô giúp xác nhận vài điều. Theo lời Sidney, giờ trong nhà chỉ còn cô với phu nhân, vì ông Howard mất chưa lâu thì người hầu Grant cũng xin nghỉ đi tìm chủ mới. Phu nhân thì như quyết tâm nối tiếp công việc nghiên cứu của chồng, cả ngày đóng cửa, không tiếp ai. Còn cậu Boris vẫn ở viện điều dưỡng, thỉnh thoảng mới về thăm, lần gần nhất cũng đã hai tuần.',
        'Khoảng tám giờ tối qua, vì sợ đêm có mưa, phu nhân dặn Sidney xem lại từng cánh cửa ra vào và cửa sổ, và cô đã khóa hết. <span class="clue" data-clue="door">Cửa đã khóa.</span> Thám tử hỏi có khi nào ai đó đã trốn sẵn trong nhà không. Sidney thấy khó lắm, vì họ đã soát từng góc. Hơn nữa, sau cái chết của ông Howard, phu nhân đã cho thay ổ khóa chắc chắn hơn, không thể cạy, và chìa duy nhất luôn nằm trong tay bà. <span class="clue" data-clue="lock">Ổ khóa chắc chắn.</span> Cửa sổ thì không mở được từ bên ngoài, nên cô không hiểu sao có người vào được.',
        'Khóa cửa xong, phu nhân về phòng, còn Sidney ở lại dọn sảnh và thay một tấm thảm mới ở lối vào. <span class="clue" data-clue="rug">Tấm thảm mới.</span> Đến chín giờ trời mưa, cô soát cả nhà thêm lần nữa cho chắc rồi mới ngồi nghỉ, và ngủ quên lúc nào không hay. Khi mở mắt ra, cô thấy một bóng đen chạy vụt đi. Sau đó phu nhân xuống, hai người cùng xem khắp phòng làm việc mà chẳng thấy gì. Hỏi thêm về cái bóng, cô chỉ lắp bắp rằng khó nhìn rõ lắm, nó biến mất cũng nhanh như lúc hiện ra.',
        'Nhưng Sidney đã thấy một bóng đen, còn phu nhân Maria nghe thấy giọng đàn ông, nên chắc chắn đêm qua trong dinh thự có người thứ ba.'
      ]}
    ],
    deduction: {
      intro: 'Bóng ma đi lại không để dấu vết, nhưng giày của người sống thì có. Dù kẻ ấy là người hay ma, bằng chứng vật chất cũng đã nằm sẵn trong tay.',
      steps: [
        { q: 'Đêm qua có ai thật sự bước vào sảnh?', uses: ['rug', 'tracks'], p: [
          'Sidney trải thảm mới trong khoảng tám đến chín giờ tối qua. Vì vậy dấu chân bùn ẩm trên thảm cho thấy kẻ để lại nó đã vào qua lối chính, sau khi trời đổ mưa.',
          'Ma thì không để lại dấu chân, nên đất ẩm trên thảm chứng minh đêm qua đã có một người khác đi qua sảnh. Vậy kẻ ấy vào dinh thự bằng cách nào, và ra bằng cách nào?'
        ]},
        { q: 'Kẻ ấy vào bằng cách nào?', uses: ['lock', 'door'], p: [
          'Theo cả hai lời khai, mọi cửa ra vào và cửa sổ đều đã khóa, không có cách nào lọt vào. Chìa cửa chính chỉ có một, phu nhân luôn giữ bên mình, còn ổ khóa thì không thể cạy.',
          'Nếu cửa không thể mở từ bên ngoài thì chỉ còn một khả năng, là có người bên trong đã mở cho hắn.'
        ]},
        { q: 'Kẻ ấy ra bằng cách nào?', uses: ['rain', 'study', 'paper'], p: [
          'Theo cả hai lời khai, cửa sổ và cửa phòng làm việc đóng suốt đêm, và mọi cửa đều đã khóa khi trời bắt đầu mưa lúc chín giờ. Nhưng vết nước trên tờ báo lại nằm ở phía gần cửa sổ, lốm đốm những chấm tròn nhỏ không đều, tức là nước mưa.',
          'Vậy cửa sổ đã bị mở sau khi trời mưa, và người thứ ba thoát ra ngoài qua chính lối ấy. Nhưng sau đó cửa sổ lại đóng, mặt bàn lại được lau sạch, mà một người thì không thể làm hết chừng ấy việc. Trong nhà chắc chắn có kẻ đồng lõa.'
        ]},
        { q: 'Ai là kẻ đồng lõa?', uses: ['desk', 'cloak'], p: [
          'Khi phu nhân Maria xem phòng làm việc, trong phòng không có vết nước nào, mà nước mưa thì không thể chỉ rơi đúng lên tờ báo. Hẳn có người đã dùng tấm áo choàng lau nước mưa sau khi người thứ ba trốn thoát.',
          'Và người duy nhất có cơ hội lau sạch hiện trường trước khi phu nhân vào là Sidney.',
          'Thám tử cho Sidney xem tấm áo choàng và nói rõ suy luận của mình. Kẻ kia vào bằng cửa chính nhờ có người giúp, làm phu nhân tỉnh giấc thì trốn qua cửa sổ, còn người giúp hắn ở lại dùng áo choàng lau nước mưa, nên trông như hồn ma đã tan biến. Riêng con dao găm thì có chuyện khác, và cô để Sidney tự kể.',
          'Sidney thú nhận mình không dám trái lời người ấy, vì bổn phận của người hầu là phải nghe lệnh chủ. Đêm qua có tiếng gõ cửa rất khẽ, và khi mở ra, cô thấy một người trùm áo choàng kín mặt. Giọng nói ấy cô chắc chắn chưa nghe bao giờ, vậy mà cách nói năng lại quen đến lạ. Người ấy kể với cô đủ chuyện trong nhà, đến cả những chi tiết về cuộc nghiên cứu ma cà rồng ông Howard làm hai năm trước, nên cô không thể không cho vào. Vào sảnh, người ấy chùi bùn dưới đế giày, cởi áo choàng đưa cho cô vì vải bắt đầu phai màu, rồi đi thẳng tới phòng làm việc như thể đã thuộc từng ngóc ngách trong nhà.',
          'Ở đó, người ấy chỉ đi quanh phòng nhìn ngó, rồi đưa cô con dao găm, bảo là quà cưới cho cậu Boris và cô, và lỡ sau này cậu Boris đối xử tệ với cô, thì cô có thể… Sidney không dám nói tiếp. Lúc ấy cô sợ quá, đứng lặng một hồi mới đủ can đảm hỏi người ấy là ai. Người ấy chỉ cười, nói cô biết rồi đấy, nếu thật sự không nhớ ra thì cứ xem cuốn kinh gia truyền trên kệ. Chắc vì nói chuyện hơi to nên họ làm phu nhân thức giấc, và người ấy trèo qua cửa sổ đi mất. Cô cuống lên, vớ ngay áo choàng lau nước mưa, rồi bọc con dao lại nhét vào giữa các kệ sách.'
        ]},
        { q: 'Nếu Sidney nói thật, vị khách bí ẩn là ai?', uses: ['scripture', 'dagger'], p: [
          'Cuốn kinh gia truyền vẫn nằm trên kệ, và mặt trong bìa trước ghi tên các thế hệ trong dòng họ, trong đó có Edgar và Madeline. <span class="clue" data-clue="scripture">Tên trong cuốn kinh.</span> Sidney từng nghe ông chủ nhắc tới nó một lần, hình như bên trong có gia phả nhà Williams, và người khách đêm qua còn nói sẽ ghi cả tên cô vào đó.',
          'Edgar và Madeline, liệu có phải trùng hợp? Chuôi dao găm lại khắc E. W., mà Firtho thì từng nói Nam tước Edgar không hề già đi.',
          'Nếu đó thật sự là Nam tước, thì ông ta không chỉ là tổ tiên nhà Williams, mà còn đã sống từ thời Nữ hoàng Mary tới tận bây giờ. Và nếu đến thời gian cũng không giết được Nam tước, e rằng lửa cũng vậy.'
        ]}
      ]
    },
    ending: { h: 'Trở về trong đêm mưa', img: 'dagger',
      line: 'Chia lìa vì lửa, trở về dưới màn đêm mưa bão.',
      p: [
        'Nam tước Edgar, người tưởng đã chết trong đám cháy, chính là bóng ma đã vào dinh thự đêm ấy, và tên thật của ông ta là Edgar Williams.',
        'Edgar Williams, rốt cuộc ông là ai? Hay nên hỏi, ông là cái gì?',
        'Bí ẩn ấy vẫn còn đó, và người chết sẽ còn trỗi dậy thêm lần nữa trước khi trời sáng.',
        'Khi phu nhân Maria hỏi đã tìm được gì chưa, Thám tử đáp đêm qua đúng là có người vào dinh thự, nhưng không phải ma, mà là một con người, tạm gọi như thế. Phu nhân thắc mắc, đột nhập mà không lấy gì thì người ấy muốn gì? Thám tử biết nếu nói rằng kẻ giết chồng bà vẫn còn tự do, mà lại chẳng phải con người, thì chỉ gây thêm náo loạn, nên lái sang chuyện khác. Cô nhắc rằng theo lời Sidney, Boris đã lâu không về nhà. Phu nhân nói chính bà đã bảo Boris rời khỏi dinh thự, vì một đứa như thế không xứng với Sidney. Thám tử khuyên chuyện cũ hãy để nó qua đi, còn Sidney thì có lẽ có suy nghĩ của riêng mình. Phu nhân cảm ơn và gửi cô chút quà tạ ơn.',
        'Ra tới cổng, Sidney vẫn rối bời, nào tổ tiên, nào hồn ma, cô chẳng biết phải nghĩ sao nữa. Thám tử bảo cô đừng nghĩ nhiều, giữ gìn sức khỏe, chăm sóc phu nhân, và lần sau đừng mở cửa cho người lạ. Cô vâng dạ, rồi ngập ngừng hỏi mình có nên lấy cậu Boris không. Hai người qua lại từ trước khi cậu rời nhà, nhưng cô chưa từng nghĩ cậu muốn cưới mình. Mỗi lần từ viện điều dưỡng về, cậu lại mang cho cô một món quà nhỏ tự tay làm, nói rằng mình đã thay đổi. Cô hầu hạ nhà này đã lâu nên hiểu cậu, cũng thích ở bên cậu, vì cậu có nhiều điểm tốt, nhưng những lúc cậu không khỏe thì… Cô thật sự rối trí.',
        'Chuyện tình cảm thì phải nghe theo lòng mình, Thám tử khuyên. Nghĩ một lúc, Sidney nói có lẽ vị khách đêm qua chỉ muốn cô biết rằng mình vẫn còn một con đường khác, nhưng chắc chắn không phải con đường phải dùng tới dao. Rốt cuộc cô sẽ không cần đến nó, nên nhờ Thám tử mang con dao đi giúp.'
      ]},
    clues: [
      { k: 'rug', vn: 'Tấm thảm mới', en: 'New Rug', d: 'Lời Sidney: trong khoảng tám đến chín giờ tối qua, cô trải một tấm thảm mới ở lối vào dinh thự.' },
      { k: 'tracks', vn: 'Dấu bùn trên thảm', en: 'Muddy Tracks on Entryway Rug', d: 'Đất ẩm dính trên tấm thảm ở sảnh vào. Đã kiểm tra: không phải do giày của Thám tử.' },
      { k: 'lock', vn: 'Ổ khóa chắc chắn', en: 'Secure Lock', d: 'Sau thảm kịch của Howard, dinh thự đã thay ổ khóa kiểu mới không thể cạy. Chìa duy nhất luôn nằm trong tay phu nhân.' },
      { k: 'door', vn: 'Cửa đã khóa', en: 'Closed Door', d: 'Lời Sidney: khoảng tám giờ tối qua, dưới sự giám sát của phu nhân, cô kiểm tra và khóa mọi cửa ra vào và cửa sổ trong dinh thự.' },
      { k: 'rain', vn: 'Giờ trời mưa', en: 'Time of the Rain', d: 'Lời phu nhân Maria: tối qua trời bắt đầu mưa trên dinh thự vào khoảng chín giờ.' },
      { k: 'study', vn: 'Phòng làm việc đóng kín', en: 'Shuttered Study', d: 'Phu nhân Maria thấy đêm qua cửa sổ và cửa phòng làm việc đều đóng chặt, đúng như lúc để lại sau bữa tối.' },
      { k: 'paper', vn: 'Tờ báo dính nước', en: 'Water-Stained Newspaper', d: 'Tờ báo chiều trên bàn viết; mép phía cửa sổ có rõ những vệt nước mưa bắn vào.' },
      { k: 'desk', vn: 'Bàn viết sạch bong', en: 'Spotless Writing Desk', d: 'Phu nhân Maria thấy đêm qua bàn viết trong phòng làm việc sạch bong, không một vệt nước hay dấu vết nào.' },
      { k: 'cloak', vn: 'Áo choàng trên kệ sách', en: 'Cloak on the Bookshelf', d: 'Tấm áo choàng trên kệ sách, thêu hoa diên vĩ của nhà Flora. Bên trong bọc một con dao găm tinh xảo.' },
      { k: 'scripture', vn: 'Tên trong cuốn kinh', en: 'Name in the Scripture', d: 'Cuốn sách cổ ghi dòng dõi nhà Williams, trong đó có tên Edgar Williams và Madeline Williams.' },
      { k: 'dagger', vn: 'Dao găm khắc chữ', en: 'Monogrammed Dagger', d: 'Con dao găm tinh xảo bọc trong áo choàng. Chuôi khắc hai chữ cái “E.W.” kiểu cầu kỳ.' }
    ]
  },
  {
    id: 'between-meals',
    code: 2006,
    title: 'Giữa hai bữa ăn',
    orig: 'Between Meals',
    chain: 'Vụ lẻ',
    place: 'Felix · Phố Morgue',
    board: A + 'boards/board-2006.webp',
    lqip: A + 'boards/board-2006-lqip.webp',
    cloth: '#2e3326', foil: '#d9cfa8', accent: '#a7b06a',
    deck: 'Một người sống, một con chó chết, và một chiếc bánh mì chia đôi giữa hai kẻ ấy.',
    brief: 'Một kẻ lang thang và con chó của ông cùng ăn chung một chiếc bánh mì. Con chó chết vì trúng độc, còn ông thì không sao. Một viên cảnh sát mới vào nghề nhờ Thám tử giúp phá vụ đầu độc tưởng chừng đơn giản này.',
    story: [
      { h: 'Viên cảnh sát bối rối', p: [
        'Ở Felix trên phố Morgue, một viên cảnh sát trẻ đang loay hoay bên một con chó chết, lẩm bẩm tiếc là không hỏi được nó. Mà nói cho cùng, chó còn sống thì cũng có biết nói đâu.',
        'Thấy Thám tử, cậu ta mừng ra mặt và nói liền một hơi, nào là có một con chó chết, một người không chịu nói gì, và một chiếc bánh mì… Rồi cậu xin lỗi vì hơi cuống, vì cậu là người phụ trách khu này, và hôm nay coi như đã tận mắt chứng kiến một vụ giết hại. Con chó nằm kia là của người đàn ông trông khả nghi đằng ấy. Hai kẻ ăn cạnh nhau, ngủ cạnh nhau, gắn bó lắm. Hôm nay không biết ông ta kiếm đâu ra một chiếc bánh mì và định chia cho con chó. Cậu chẳng để ý mấy, quay đi ngắm chim, thì bỗng nghe tiếng hét.',
        'Khi cậu quay lại, con chó đang co giật và nôn, rồi chẳng bao lâu sau thì nằm im. <span class="clue" data-clue="hound">Con chó trúng độc.</span> Người đàn ông thì vừa khóc vừa gào trước chiếc bánh mì, nhổ vào nó không ngớt. Bánh mì tẩm độc nghe như có kẻ muốn giết người, Thám tử nhận xét. Nhưng cậu thấy nó chỉ là loại bánh bán ngoài phố, có điều nhân bên trong nguy hiểm. Hỏi người đàn ông cũng vô ích, vì bao nhiêu năm gặp ông ta ở đây, cậu chưa từng nghe ông ta nói trọn một câu. Đã hết cách, cậu nhờ Thám tử điều tra và hứa trả thù lao như thường lệ.'
      ]},
      { h: 'Người lang thang và con chó', p: [
        'Chủ con chó đau lòng quá nên chưa thể nói chuyện được. Ông là một kẻ lang thang nửa tỉnh nửa mê, khắp người đầy vết cắn, giờ chỉ biết khóc nức nở bên xác người bạn trung thành. <span class="clue" data-clue="vagrant">Người lang thang bị thương.</span>',
        'Nghe kể thì có vẻ ông rất quen khu này, nên Thám tử hỏi thêm viên cảnh sát. Cậu giải thích rằng người không nhà thì phải xoay xở mà sống, và vì đầu óc như thế, không tự lo được cho mình, ông thấy gì thì lấy nấy, nên hai kẻ ấy đã “ghé thăm” gần hết các cửa tiệm quanh đây. Con chó lại ăn rất nhiều và sủa rất to, khiến không ít người than phiền, thậm chí cậu còn nghe mấy người định tụ lại để làm gì đó. Nói chung chẳng ai ở đây ưa gì họ, cứ hỏi thử là biết.',
        'Trên tường gần đó có dán một tờ cáo thị: “Chó hoang? Không, ma chó săn! Hãy diệt sạch chó hoang để giữ phố phường an toàn.” Hai chữ “ma chó săn” làm Thám tử để ý, và cô định điều tra xong sẽ hỏi viên cảnh sát.',
        'Ở hiện trường có một chiếc bánh mì nướng bị cắn đúng một miếng, mà dấu răng là của người, nên chính người lang thang đã cắn. <span class="clue" data-clue="sandwich">Chiếc bánh mì cắn dở.</span> Lạ ở chỗ bên trong bánh rỗng không, chẳng còn chút nhân nào. <span class="clue" data-clue="filling">Phần nhân biến mất.</span>',
        'Trong khi đó, giữa hai hàm con chó lại còn dính vụn thịt sống. <span class="clue" data-clue="meat">Thịt trong miệng con chó.</span>',
        'Chừng ấy là đủ để Thám tử bắt đầu suy luận.'
      ]}
    ],
    deduction: {
      intro: 'Cùng ăn một chiếc bánh mì, con chó chết vì độc còn người thì vô sự. Vậy vì sao con chó lại trúng độc?',
      steps: [
        { q: 'Chất độc nằm ở đâu?', uses: ['meat'], p: [
          'Theo lời viên cảnh sát, chất độc phát tác gần như ngay lập tức, nên miếng thịt sống còn kẹt trong hàm hẳn là thứ cuối cùng con chó ăn, và rất có thể chính là nguồn độc.',
          'Nhưng miếng thịt sống ấy từ đâu ra?'
        ]},
        { q: 'Miếng thịt sống từ đâu ra?', uses: ['filling'], p: [
          'Bác bỏ những giả thuyết có sẵn cũng là tiến thêm một bước tới sự thật. Chiếc bánh mì thật ra có nhân, chỉ là phần nhân đã nằm ở chỗ khác.',
          'Nói cách khác, miếng thịt trong miệng con chó chính là phần nhân bị mất của chiếc bánh.'
        ]}
      ]
    },
    ending: { h: 'Miếng ăn nhiễm độc', orig: 'The Tainted Morsel', img: 'true',
      line: 'Chết vì ác ý và ngờ vực, một sinh mạng vô tội bị cắt ngang bởi thuốc độc.',
      p: [
        'Hung thủ đã làm sẵn một chiếc bánh mì kẹp thịt sống tẩm độc. Người lang thang cắn vào, thấy bên trong là thịt sống nên giữ lại phần bánh nướng và đút miếng thịt cho con chó. Vì thế đây là vụ đầu độc có tính toán, nhắm thẳng vào con chó.',
        'Người lang thang và con chó vốn gắn bó, cùng nhau đi khắp các ngõ hẻm. Dân quanh đó sợ những đợt bùng phát chứng hóa thú, tưởng con chó mang bệnh nên quyết đầu độc nó, và vì biết nó chỉ ăn thứ gì chủ đưa tận tay, họ giấu thịt sống tẩm độc vào bánh mì.',
        'Giờ người lang thang chỉ còn biết khóc thương người bạn thân nhất của mình, còn Thám tử thì đi báo kết luận cho viên cảnh sát.'
      ]},
    after: [
      { h: 'Lời đồn về ma chó săn', p: [
        'Thám tử nói với viên cảnh sát rằng người thì dĩ nhiên không ăn bánh mì kẹp thịt sống, và nghe tới đó cậu vỡ lẽ ngay. Con chó khôn lắm, chỉ ăn thứ gì chủ đưa, nên kẻ hạ độc mới phải làm cách này! Khi cậu hỏi giờ nên điều tra gì tiếp, Thám tử nhắc rằng các cửa tiệm gần đây bị mất trộm nhiều lần, nhưng tờ cáo thị kia lại nói tới “ma chó săn”, và có lẽ vì thế mà dân ở đây mới ghét con chó đến vậy.',
        'Giết chó chỉ vì ma chó săn thì thật vô lý, viên cảnh sát kêu lên. Thấy cậu có vẻ rành chuyện này, Thám tử hỏi có phải cậu là chuyên gia không. Cậu bảo còn xa mới tới, nhưng hẳn cô cũng đã nghe ở Riverside xảy ra một loạt vụ dính tới thứ quái vật nửa người nửa chó. Sở Cảnh sát vẫn đang điều tra, còn lời đồn thì cứ lan. Có điều những thứ ấy chắc chắn không phải chó, vì theo Sở, đó là người thường đã biến đổi theo cách nào đó.',
        'Nói tới đây cậu khựng lại, như vừa nghĩ ra điều gì. Thám tử dặn cậu mấy ngày tới để ý mọi chuyện bất thường, vì nếu kẻ đầu độc đúng là một người dân đang hoảng sợ, thì rất có thể người ấy sẽ còn ra tay. Viên cảnh sát nhận lời. Cậu sẽ bắt đầu từ những người dân than phiền về con chó nhiều nhất, xong rồi mới tới các chủ tiệm, và lần này cậu sẽ cố tự mình giải quyết.'
      ]}
    ],
    alt: { h: 'Khúc ai ca cho con chó dại', orig: 'Dirge for a Mad Hound', img: 'alt', p: [
      'Nếu chọn <span class="clue">Người lang thang bị thương</span>, lời giải sẽ là: tay chân người đàn ông đầy vết cắn, có lẽ do chính con chó gây ra, nên biết đâu miếng thịt sống trong miệng nó cũng là từ người ông mà ra.',
      'Theo hướng này, một con chó dại đã cắn chủ rồi chết trong đau đớn, và đó mới là sự thật đằng sau cái gọi là “đầu độc”. Viên cảnh sát ngạc nhiên hỏi nếu không phải trúng độc thì con chó chết vì sao. Thám tử kể rằng ban đầu người và chó sống hòa thuận, nhưng lâu dần thì sinh hiềm khích, cho tới một ngày con chó cắn người. Ai cũng thương cho người ấy, tưởng ông không còn sống được bao lâu, vậy mà cuối cùng vết thương của người mau lành, còn con chó thì chết. Người lang thang trong vụ này cũng đầy vết cắn trên tay chân, rất có thể là do con chó. Viên cảnh sát chỉ biết than sao dạo này lại lắm chuyện lạ dính tới chó đến thế.'
    ]},
    clues: [
      { k: 'meat', vn: 'Thịt trong miệng con chó', en: 'Meat in the Hound\'s Jaws', d: 'Vụn thịt sống kẹt giữa hai hàm con chó chết.' },
      { k: 'filling', vn: 'Phần nhân biến mất', en: 'Missing Filling', d: 'Một chiếc bánh mì nướng tìm thấy ở hiện trường, phần nhân bên trong biến mất hoàn toàn.' },
      { k: 'vagrant', vn: 'Người lang thang bị thương', en: 'Injured Vagrant', d: 'Một kẻ lang thang nửa tỉnh nửa mê, tay chân đầy vết cào, vết cắn. Đang khóc nức nở vì con chó trung thành chết, gần như không hỏi được gì.' },
      { k: 'hound', vn: 'Con chó trúng độc', en: 'Poisoned Hound', d: 'Con chó đã chết, từng là bạn đồng hành trung thành của người lang thang. Theo viên cảnh sát, nó chết vì trúng độc. Không có ô nào trên bảng dùng manh mối này.' },
      { k: 'sandwich', vn: 'Chiếc bánh mì cắn dở', en: 'Half-Eaten Sandwich', d: 'Một chiếc bánh mì nướng bị cắn đúng một miếng. Dấu răng cho thấy đó là của người lang thang. Không có ô nào trên bảng dùng manh mối này.' }
    ]
  },
  {
    id: 'legend-of-the-werehound',
    code: 4001,
    title: 'Truyền thuyết ma chó săn',
    orig: 'Legend of the Werehound',
    chain: 'Vụ lẻ',
    place: 'Riverside · Phố Morgue',
    board: A + 'boards/board-4001.webp',
    lqip: A + 'boards/board-4001-lqip.webp',
    cloth: '#1f1d22', foil: '#ece3c4', accent: '#b83a2c',
    deck: 'Vuốt dài, đuôi còn dài hơn. Thứ quái vật mặc áo người ấy từng là người thật.',
    brief: 'Lời đồn về một sinh vật nửa người nửa chó lan khắp phố Morgue, nhiều người quả quyết đã tận mắt thấy. Thứ ấy có thật không, và nó từ đâu tới? Thám tử đi khắp Riverside để tìm câu trả lời.',
    story: [
      { h: 'Lời đồn ở phố Morgue', p: [
        'Vụ con chó bị đầu độc ở Felix vừa khép lại, nhưng tờ cáo thị dán trên tường vẫn còn đó, kêu gọi diệt sạch chó hoang vì chó sẽ thành ma chó săn. Thám tử đã tự hứa xong việc sẽ hỏi cho ra lẽ, nên quay sang các viên cảnh sát.',
        'Họ kể dạo gần đây khắp Riverside liên tiếp có những vụ quái vật nửa người nửa chó tấn công. Nhưng đó không phải chó. Theo Sở Cảnh sát, tất cả từng là người bình thường, rồi vì lý do nào đó mà biến dạng. <span class="clue" data-clue="encounter">Cuộc chạm trán của Thám tử.</span>',
        'Riverside trải rộng, ngóc ngách nào cũng có thể giấu manh mối, nên Thám tử quyết định đi một vòng. Con hẻm cạnh Willie\'s Teas and Coffees nghe nói hay có chuyện lạ. Ngoài ra còn con phố chính chạy dọc bờ sông từ Văn phòng Thám tử, Quảng trường Đài phun nước phía tây cầu, những con phố tách ra từ Meadow ở phía bắc, và mấy con hẻm phía bắc quán Memoir Bar, nơi dân thạo tin hay lui tới.'
      ] },
      { h: 'Bốn góc Riverside', p: [
        'Ở mấy con hẻm phía bắc Memoir Bar, Thám tử đụng độ một con ma chó săn, và khi hạ được nó, cô nhặt được một cuốn nhật ký chữ nguệch ngoạc, khó đọc. Người viết đang nằm viện. Ngày mùng chín, mẹ mang tới một thứ đồ uống tanh như cá chết, cậu cố nhấp một ngụm mà suýt nôn, nhưng thấy mẹ vui thì cậu cũng cười theo, vì mẹ cười đẹp lắm. Ngày mười hai, cậu uống một hơi hết nửa cốc, mùi đã bớt khó chịu, và mẹ bảo cứ thế này là sắp được xuất viện. Tới ngày mười tám, đuôi và đầu cậu ngứa không chịu nổi, mà mẹ không cho gãi, sợ móng vuốt cào rách da đầu. Nhưng vô lý quá, người thì làm gì có đuôi, chắc đêm qua cậu ngủ ít. Trong miệng cậu cứ vương một vị ngọt kỳ lạ.',
        'Trang cuối đề ngày hai mươi sáu. Cơn ngứa làm cậu phát điên. Sao mẹ không tới thăm nữa? Cậu muốn gặp mẹ, không biết hôm nay mẹ có mặc chiếc váy đỏ ấy không, màu đỏ thẫm nhìn mà khát. Hay là uống mẹ, như uống thứ nước kia, thì sẽ bớt ngứa… Thám tử gấp cuốn sổ lại. Phải chấm dứt chuyện này trước khi có thêm nạn nhân. <span class="clue" data-clue="notes">Ghi chép gần quán rượu.</span>',
        'Gần Quảng trường Đài phun nước, nơi chỉ một mồi lửa nhỏ cũng đủ bùng thành hỗn loạn, một tên trong băng đảng lao vào đánh cô. Trên người hắn có một túi đồ uống đã cạn, dưới đáy còn vài giọt chất lỏng đỏ, nồng mùi tanh của máu. <span class="clue" data-clue="fountain">Phát hiện ở Quảng trường Đài phun nước.</span> Gần đó còn tờ lệnh của tên trùm, bảo đàn em canh chừng khu trước cầu, vì có kẻ đã cuỗm hai chuyến Botilin, phải bắt cho bằng được, sống hay chết hắn không cần biết. Hóa ra Botilin là mánh kiếm tiền nhanh mới nhất của các băng đảng.',
        'Trên cây cột đá dưới vòm cổng ở con phố chính, có ai đó dán một tờ quảng cáo in rẻ tiền, vẽ vời cẩu thả. Nó hứa hẹn những cái đuôi mềm như nhung và những đôi tai run run chờ được vuốt ve, một khoái cảm vượt xa mọi trải nghiệm của con người. Chỉ cần uống Botilin. <span class="clue" data-clue="ad">Quảng cáo trên phố chính.</span> Đuôi với tai…? Thôi thì mỗi người một sở thích.',
        'Ở phía bắc, cạnh hòm thư đỏ, một người đàn ông giật thót khi Thám tử tới gần, than rằng mình yếu lắm, dọa thêm lần nữa là anh ta đi đời. Vốn là thợ điện, anh ta nhìn cô rồi bảo người khỏe như cô thì cần gì tới thứ đó, trừ phi đang giấu bệnh. Cô phải gặng hỏi, anh ta mới thì thào rằng gần Meadow có bán một thứ đồ uống đặc biệt, chỉ một ngụm là tay chân to như khúc gỗ, chạy nhanh hơn, mũi cũng thính hơn. Với người ốm yếu như anh ta, nghe chẳng khác gì giấc mơ thành sự thật. <span class="clue" data-clue="north">Lời đồn từ phía bắc.</span> Còn với Thám tử, những điều ấy nghe giống một con thú hơn là một con người.'
      ] },
      { h: 'Lá thư của Faen', p: [
        'Botilin đã được bán ra ngoài, vậy hẳn phải có người từng gặp kẻ bán. Thám tử quay lại chỗ hòm thư đỏ, và thấy một người đàn ông mặc cùng bộ quần áo, đứng cùng một dáng, cũng quay lưng ra đường, nhưng lại vui vẻ hồ hởi. Đó là người làm thay. Anh ta đoán ngay cô tìm Faen, cái anh chàng ốm yếu cứ bị ai dọa là cáu ấy, giờ đang xin nghỉ. Faen vừa tìm được người bán và hẹn gặp ở ven sông. Cứ tới bãi cỏ hình chữ Z mà xem, may ra gặp.',
        'Ở bãi cỏ chỉ có một con ma chó săn. Hạ được nó rồi, cô tìm thấy một lá thư chưa kịp gửi, viết cho một người bạn cũ. Trong thư, Faen khoe thứ đồ uống đặc biệt kia là có thật, tên là Botilin, và công hiệu hơn cả mong đợi. Anh ta còn quen được người sói, đừng lo, người sói bán hàng cho anh ta tốt lắm, còn giảm giá nữa. Giờ anh ta khỏe mạnh và vui vẻ, chỉ phiền là thuốc không giữ được lâu, nên phải uống mỗi lúc một nhiều. Lá thư dừng ở chỗ có người bạn sói gọi, dưới ký tên “Người bạn khỏe hơn, vui hơn xưa của cậu”. <span class="clue" data-clue="letter">Thư giới thiệu chưa gửi.</span>',
        'Faen, chính là người vẫn lảng vảng tìm mua đồ uống gần Văn phòng Thám tử dạo trước. Giá cô tới sớm hơn một chút, có lẽ anh ta vẫn còn chút tỉnh táo. Khốn thật.',
        'Băng đảng dọc bờ sông thì chắc chắn dính líu tới vụ này, nên Thám tử tìm vào một nhà kho của chúng và lấy được cuốn sổ kê hàng. Bọn chúng dùng tên màu sắc làm mật danh, chẳng sáng tạo gì cho lắm. Món mang tên màu đỏ được nhập hai lần, hai mươi thùng rồi bốn mươi thùng, lần nào cũng từ phía bắc khu Felix. Đó hẳn là Botilin. <span class="clue" data-clue="manifest">Sổ kê hàng trong kho.</span>'
      ] },
      { h: 'Kẻ tên là Glutton', p: [
        'Trước khi ra tay, Thám tử muốn gặp Lorin. Chập tối, cô tới quán cà phê Voicepipe như đã hẹn, nhưng chỉ có một viên cảnh sát trẻ chờ sẵn, thay mặt Lorin xin lỗi. Chánh thanh tra muốn gặp ở đây cho đàng hoàng, đúng tư cách một người tận tụy với công việc… nên mới mời cà phê trong giờ làm. Khổ nỗi Sở có việc gấp, Giám sát Rex kéo ông đi mất.',
        'Hẳn Lorin không sai cậu tới chỉ để xin lỗi, Thám tử nói, khiến cậu ta phục lăn. Chắc cô còn nhớ tên người sói tấn công xe diễu hành. Từ đó hắn quậy phá suốt, mãi mới bị tóm gần Chợ Gourmet, và lúc ấy người hắn đầy vết thương, vì một đám người mắc chứng hóa thú đã xông vào hắn. Thám tử đoán Lorin cho rằng chuyện này dính tới nguồn gốc của Botilin. Đúng thế, cảnh sát vẫn theo dõi mọi rắc rối do Botilin gây ra, và Chánh thanh tra tin rằng gốc rễ nằm quanh Chợ Gourmet. Cô nhờ cậu nhắn Lorin, từ đây cô sẽ lo.',
        'Trên đường, cô cứu được một người đàn ông đang bị một đám người vây đánh. Anh ta bị thương nặng mà cứ bảo chỉ xây xát, quen rồi. Cô giục anh ta tới phòng khám The Corner, rồi hỏi vì sao chúng lại nhằm vào anh ta, bởi trận đòn ấy không giống chuyện tình cờ. Anh ta ấp úng bảo chắc tại khu này vắng. Thám tử chỉ ra rằng với những vết thương như thế, người thường còn không đứng nổi, chỉ có người sói mới khỏe đến vậy.',
        'Biết không giấu được nữa, anh ta thở dài. Cô đã nghe tới kẻ tên là Glutton chưa? Hắn tin vào sức mạnh của máu người sói tới mức sẵn sàng ăn thịt cả đồng loại. Anh ta tìm tới hắn vì không còn nơi nào để đi, vì tưởng theo một kẻ mạnh thì sẽ rũ bỏ được nỗi nhục, thậm chí cũng mạnh lên. Nhưng với hắn, một kẻ yếu như anh ta chỉ đáng giá ở chỗ có máu. Hắn dùng máu ấy để tạo ra bọn hóa thú, vì chúng khát máu nên có ích cho hắn hơn nhiều.',
        'Yếu đâu phải lúc nào cũng xấu, Thám tử nói, ít ra anh sẽ khó làm hại người khác hơn. Rồi cô dặn anh ta đi khám, đừng tập quen với việc mang thương tích.'
      ] },
      { h: 'Hang ổ ở North Felix Lane', p: [
        'Tới gần North Felix Lane, cô gặp một viên cảnh sát bị thương. Anh ta hỏi có phải Giám sát Rex gọi cô tới không. Có tin báo kẻ đứng sau nạn Botilin đang ở Felix, nên Rex chia người đi tìm, và tổ của anh ta vừa tới nơi thì đụng phải một đám người hóa thú chống trả dữ dội, như thể không biết đau là gì. Họ đành phải xin chi viện.',
        'Thám tử vào thẳng hang ổ và đánh bại Glutton, thủ lĩnh bầy người sói. Trong đó, cô thấy một túi Botilin rỗng, chỉ cần đổ máu người sói vào là thành hàng, và cả một kho máu người sói, mùi tanh quen thuộc ấy giống hệt mùi Botilin. <span class="clue" data-clue="blood">Kho máu người sói.</span>',
        'Ra tới ngoài thì Rex đã chờ sẵn. Lại là cô, ông nói. Đó là cách ông cảm ơn sao, Thám tử hỏi. Còn kẻ nào để lộ chi tiết mật của một cuộc điều tra, Rex nói tiếp, ông sẽ xử lý hết sức công bằng. Công lý sinh ra từ luật lệ, chỉ khi ai cũng làm đúng phận sự thì thành phố mới vận hành trật tự. Vì vậy, ông yêu cầu cô đừng dính vào bất cứ vụ nào liên quan tới Botilin nữa.',
        'Chuyện người sói phức tạp hơn người ta tưởng nhiều, và hẳn cô đã nghe lời đồn về Crag Edgers. Glutton là người của chúng sao, cô hỏi. Rex không trả lời thẳng, chỉ nói mấy năm nay chúng tái tổ chức, mớ hỗn loạn ấy tràn ra phố và đã đe dọa tới an ninh của khu High Peers. Nhiệm vụ của cảnh sát là quét sạch những phần tử như vậy. Vậy ra vụ Botilin chỉ là phần nổi của tảng băng, Thám tử hiểu, cảnh sát muốn lần theo nó tới tận nguồn nên mới không muốn cô can dự. Rex chỉ bảo ở đây còn nhiều việc, trời đã muộn, cô nên về.'
      ] }
    ],
    deduction: {
      intro: 'Người mắc chứng hóa thú hay ma chó săn, gọi thế nào thì những sinh vật kỳ dị ấy cũng từng là người. Vậy chúng từ đâu ra?',
      steps: [
        { q: 'Ma chó săn từ đâu ra?', uses: ['encounter', 'notes'], p: [
          'Cảnh sát nói ma chó săn từng là người, và cuốn nhật ký cho thấy điều đó còn rõ hơn. Một người bình thường, sau vài lần uống một thứ nước tanh tưởi, đã mọc đuôi rồi mất dần lý trí.',
          'Vậy thứ đồ uống ấy là gì?'
        ]},
        { q: 'Thứ đồ uống ấy là gì?', uses: ['ad', 'fountain', 'north'], p: [
          'Tờ quảng cáo hứa hẹn đuôi và tai, túi đồ uống của tên côn đồ thì còn vương mùi máu, trong khi lời đồn tả một cơ thể khỏe hơn, nhanh hơn, mũi thính hơn, giống thú hơn người. Điều tra tới đâu cũng gặp đúng một cái tên là Botilin.',
          'Ma chó săn xuất hiện là vì Botilin. Nhưng Botilin là gì, và ai làm ra nó?'
        ]},
        { q: 'Ai đang cung cấp Botilin?', uses: ['manifest', 'letter'], p: [
          'Sổ kê hàng của băng đảng cho thấy hàng tới từ North Felix Lane, còn lá thư của Faen cho biết anh ta mua Botilin từ một người sói.',
          'Cả hai cùng chỉ về bầy người sói ở North Felix Lane. Chúng là nguồn của Botilin, nên tìm ra chúng là chấm dứt được bi kịch này.'
        ]},
        { q: 'Botilin làm từ gì?', uses: ['blood'], p: [
          'Kho máu trong hang ổ có cùng một mùi với Botilin, nghĩa là thành phần chính của thứ đồ uống ấy là máu người sói. Nhìn từ một phía, cả câu chuyện này có lẽ là một cuộc trả thù.'
        ]}
      ]
    },
    ending: { h: 'Thức uống của bầy sói', img: 'blood',
      line: 'Vuốt sắc, đuôi xù, những hiểm họa kỳ quái thỉnh thoảng lại trồi lên trên phố và trong hẻm tối. Vết máu được lặng lẽ lau sạch, mọi thứ lại yên. Chỉ là tạm thời.',
      p: [
        'Botilin thực chất là máu người sói khoác lốt một thứ đồ uống, để dụ con người tự nguyện uống vào. Họ không hề biết mình đang nuốt thứ sẽ kích hoạt một cuộc biến đổi ghê rợn.',
        'Với kẻ người sói cực đoan đứng sau tất cả, đây là một nước đi hiệu quả đến lạnh người. Biến con người thành ma chó săn không chỉ loại bỏ được kẻ yếu, mà còn là bước đầu để xóa sổ cả loài người.'
      ]},
    clues: [
      { k: 'encounter', vn: 'Cuộc chạm trán của Thám tử', en: 'Detective\'s Encounter', d: 'Trong lúc lo vụ con chó bị đầu độc, Thám tử nghe lời đồn về ma chó săn. Cảnh sát cho biết gần đây khắp Riverside có nhiều vụ ma chó săn tấn công, và có vẻ tất cả chúng từng là người.' },
      { k: 'ad', vn: 'Quảng cáo trên phố chính', en: 'Ad on Main Street', d: 'Tờ quảng cáo tìm thấy trong một con hẻm, in rẻ tiền, vẽ cẩu thả. Nó rao bán thứ đồ uống màu đỏ tên Botilin, uống vào sẽ mọc tạm thời một cái đuôi và thêm một đôi tai.' },
      { k: 'fountain', vn: 'Phát hiện ở Quảng trường Đài phun nước', en: 'Discovery at Fountain Square', d: 'Vỏ túi đồ uống đã cạn, còn vài giọt chất lỏng màu đỏ, nồng mùi tanh của máu.' },
      { k: 'north', vn: 'Lời đồn từ phía bắc', en: 'Rumours From the North', d: 'Một người thợ điện kể ở phố Morgue có bán một thứ đồ uống làm cơ thể khỏe lên: cơ bắp to ra, đi lại nhanh hơn, mũi thính hơn. Nghe giống thú hơn là người.' },
      { k: 'notes', vn: 'Ghi chép gần quán rượu', en: 'Notes Near the Pub', d: 'Cuốn nhật ký một con ma chó săn để lại, chữ nguệch ngoạc khó đọc. Nó ghi lại những gì xảy ra sau khi người viết uống Botilin, từng trang là từng bước trượt dần vào điên loạn.' },
      { k: 'manifest', vn: 'Sổ kê hàng trong kho', en: 'Warehouse Manifest', d: 'Sổ kê hàng tìm thấy trong nhà kho của băng đảng. Có nhiều chuyến Botilin, địa chỉ nhà cung cấp nằm ở North Felix Lane.' },
      { k: 'letter', vn: 'Thư giới thiệu chưa gửi', en: 'Unsent Recommendation Letter', d: 'Lá thư Faen viết cho một người bạn cũ từ hồi còn là người, kể chuyện đã mua được một liều Botilin từ một người sói.' },
      { k: 'blood', vn: 'Kho máu người sói', en: 'Stockpile of Werewolf Blood', d: 'Sau khi hạ thủ lĩnh bầy người sói ở North Felix Lane, Thám tử lục soát hang ổ và thấy cả một kho máu người sói, mùi gần như giống hệt Botilin.' }
    ]
  },
  {
    id: 'the-scarlet-poison',
    code: 2007,
    title: 'Chất độc màu son',
    orig: 'The Scarlet Poison',
    chain: 'Án mạng giới thượng lưu',
    place: 'Dinh thự nữ bá tước · Phố Four Crowns, khu Boutique',
    board: A + 'boards/board-2007.webp',
    lqip: A + 'boards/board-2007-lqip.webp',
    cloth: '#6e1620', foil: '#e8c98f', accent: '#d2483d',
    deck: 'Lớp son trên môi người chết có độc. Thứ độc ấy từ đâu mà ra?',
    brief: 'Một quý bà được phát hiện đã chết trong phòng ngủ, tay còn nắm chặt hộp son. Lớp son trên môi bà có độc, nhưng hộp son thì không.',
    story: [
      { h: 'Viên cảnh sát bối rối', p: [
        'Thám tử đang ở khu Boutique trên phố Four Crowns thì một viên cảnh sát trẻ vội vã chạy tới, mặt mày bối rối nhưng nhẹ nhõm thấy rõ.',
        '“May quá! Tôi đang định tới văn phòng tìm ngài, ai ngờ gặp ngay ở đây. Đúng là có duyên.”',
        'Cậu ta kể rằng sáng nay, một quý bà được phát hiện đã chết vì trúng độc trong chính phòng ngủ của mình, và người chết là nữ bá tước Eleanor. Cảnh sát đã khoanh vùng được nghi phạm, nhưng tới giờ vẫn chưa tìm ra bằng chứng nào có tính quyết định.',
        'Theo báo cáo của Học viện Hoàng gia, lớp son trên môi nạn nhân có độc. Cả ngày hôm ấy bà chưa ăn gì, nên chất độc không thể đến từ đồ ăn, mà lúc được tìm thấy, bà lại đang nắm chặt một hộp son trong tay.',
        'Chừng ấy chưa đủ để kết luận, nên Thám tử quyết định xem hiện trường trước.'
      ]},
      { h: 'Căn phòng của nữ bá tước', p: [
        'Trên bàn viết có một lá thư, lời lẽ rõ là gửi cho người thương, và cuối thư in một dấu môi đỏ. <span class="clue" data-clue="paper">Lá thư in dấu môi.</span>',
        'Thi thể thì nằm cạnh bàn trang điểm. Nhưng nhìn hướng ngã và tư thế, bà không ngã thẳng từ ghế xuống, mà hẳn đã đi từ chỗ khác trong phòng tới đây rồi mới gục.',
        'Trên bàn trang điểm có một cây cọ lạ, hai đầu đều có lông, đầu nào cũng dính lớp son đỏ cùng màu với thỏi son trong hộp gần đó. Riêng lông ở một đầu ngắn và cứng hơn hẳn, hợp để lấy son. <span class="clue" data-clue="brush">Cọ môi dính son.</span>',
        'Còn hộp son nạn nhân nắm trong tay thì lại không có độc, cả vỏ hộp lẫn thỏi son bên trong. <span class="clue" data-clue="lipstick">Hộp son không độc.</span>',
        'Hiện trường đã xem xong, giờ là lúc nói chuyện với các nghi phạm.'
      ]},
      { h: 'Hai người trong nhà', p: [
        '“Tôi là thám tử hỗ trợ vụ này,” Thám tử nói. “Tôi có vài câu muốn hỏi.”',
        'Ông quản gia đã phục vụ trong dinh thự hơn hai mươi năm và lo toàn bộ việc nhà, từ là phẳng báo tới thư từ. Riêng thư riêng của nữ bá tước thì phải hẹn trước để người đưa thư tới tận nơi nhận. Lúc sự việc xảy ra, ông đang ở phòng khách soạn danh sách mua sắm. <span class="clue" data-clue="butler">Hồ sơ nghi phạm: quản gia.</span>',
        'Cô hầu gái thì mới vào làm trong tháng này, lo việc hầu hạ riêng bà chủ, giặt giũ và giữ gìn mọi đồ dùng trong phòng bà, kể cả đồ trang điểm. Lúc ấy cô đang lau tranh ngoài hành lang nên không nghe thấy gì. <span class="clue" data-clue="maid">Hồ sơ nghi phạm: hầu gái.</span>',
        'Hôm đó, ngoài hai người này, không ai khác tới dinh thự, trừ cảnh sát và Thám tử tới sau. <span class="clue" data-clue="nobody">Không có người thứ ba.</span>'
      ]}
    ],
    deduction: {
      intro: 'Nạn nhân chết vì trúng độc, và độc nằm trên lớp son. Nhưng vì bà chưa ăn gì cả ngày, chất độc phải đến từ chỗ khác.',
      steps: [
        { q: 'Ngoài báo cáo xét nghiệm, manh mối quan trọng nhất là gì?', uses: ['lipstick'], p: [
          'Trong những giây cuối, nạn nhân nhận ra lớp son có gì đó không ổn. Bà rời chỗ mình đang đứng, gắng tới bàn trang điểm và nắm lấy hộp son đã dùng hôm ấy, tin rằng nó sẽ chỉ ra kẻ giết mình.',
          'Đáng tiếc là bà đã nhầm, vì hộp son không có độc. Hung thủ không đụng tới nó mà dùng một thứ khác.'
        ]},
        { q: 'Nếu không phải hộp son thì là gì?', uses: ['paper', 'butler'], p: [
          'Nguồn độc là tờ giấy viết thư. Khi bà áp môi lên, chất độc trên giấy dính thẳng sang, nên son lấy từ môi bà mới có độc còn son trong hộp thì không.',
          'Chỉ ông quản gia mới bày được kế này. Ông biết bà chủ có thói quen in dấu môi lên mỗi lá thư gửi người tình, nên tẩm độc sẵn vào giấy. Xong việc, ông chỉ cần cầm lá thư đi như thể mang gửi rồi hủy nó, thế là không còn chút dấu vết nào.',
          'Điều đó cũng giải thích vì sao một người lẽ ra phải tới hôm nay lại không thấy đâu.'
        ]},
        { q: 'Ngoài Thám tử và cảnh sát, không ai tới dinh thự. Vì sao?', uses: ['nobody'], p: [
          'Người đưa thư hẹn tới nhận thư hôm nay đã không xuất hiện. Là người ngoài, anh ta không thể biết trước người gửi đã chết để tự hủy buổi nhận thư. Còn ông quản gia đang là nghi phạm, nên cảnh sát cũng không đời nào để ông lại gần điện thoại mà báo.',
          'Vậy chỉ còn một khả năng, là ông quản gia chưa bao giờ hẹn người đưa thư, vì ông biết sẽ chẳng có lá thư nào được gửi đi. Đến lúc báo kết luận cho viên cảnh sát.'
        ]}
      ]
    },
    ending: { h: 'Nụ hôn chí mạng', orig: 'A Fatal Kiss', img: 'paper',
      line: 'Tờ giấy viết thư tẩm độc chết người, và một cơn khát kích thích không bao giờ thỏa.',
      p: [
        'Thám tử trình bày lời giải với viên cảnh sát: nguồn độc là tờ giấy viết thư, và dấu môi trên lá thư gửi người tình chính là đường đưa chất độc lên môi nữ bá tước.',
        'Câu chuyện khớp từng mảnh. Nữ bá tước Eleanor từ lâu vẫn bí mật thư từ với một người tình tự xưng “ngài Casanova”, và ông quản gia, người coi trọng thể diện quý tộc và danh dự gia tộc hơn tất cả, không thể dung thứ chuyện ấy. Biết bà chủ luôn niêm thư bằng một nụ hôn, ông tẩm độc vào giấy viết thư, để rồi khi bà áp môi lên tờ giấy, chất độc theo đó vào người bà.',
        'Thế nhưng hôm sau, một vị khách không báo trước tìm đến, và người đứng ở cửa chính là nữ bá tước Eleanor, sống sờ sờ.',
        'Vậy là lần này cũng chỉ là một màn kịch, từ cái chết, bức thư cho tới chất độc đều nằm trong kịch bản của các quý bà. Cũng trong ngày ấy, báo đăng tin với dòng tít “Học viện Hoàng gia giúp Sở Cảnh sát phá án”.'
      ]},
    alt: { h: 'Độc dược hai đầu', orig: 'Double-Sided Poison', img: 'alt', p: [
      'Nếu chọn <span class="clue">Cọ môi dính son</span> và <span class="clue">Hồ sơ nghi phạm: hầu gái</span>, lời giải sẽ là: nguồn độc là cây cọ. Một đầu cọ dùng để lấy son, đầu kia để tán son cho đều, và chỉ đầu tán bị tẩm độc, nên son trong hộp vẫn sạch. Ngày nào cũng hầu bà chủ trang điểm nên cô hầu gái biết rõ từng bước, mà xong việc cô chỉ cần dọn đồ trang điểm, lấy lại cây cọ và rửa sạch chất độc.',
      'Theo hướng này, cô hầu gái bị tạm giữ còn cây cọ được gửi đi xét nghiệm, và nếu mọi việc suôn sẻ, kết quả sẽ có trước khi hết hạn tạm giữ.',
      'Nhưng khi kết quả về, cây cọ không có dấu vết chất độc nào. Vậy cô hầu gái không thể là hung thủ, và Thám tử đã bỏ sót điều gì đó.'
    ]},
    clues: [
      { k: 'lipstick', vn: 'Hộp son không độc', en: 'Untainted Lipstick Box', d: 'Hộp son nạn nhân nắm trong tay, cùng màu với son trên môi. Theo báo cáo của Học viện Hoàng gia, cả vỏ hộp lẫn thỏi son đều không có độc.' },
      { k: 'paper', vn: 'Lá thư in dấu môi', en: 'Paper With a Lip Print', d: 'Thư nạn nhân viết cho người tình bí mật, trên giấy in dấu môi của bà.' },
      { k: 'butler', vn: 'Hồ sơ nghi phạm: quản gia', en: 'The Butler\'s Particulars', d: 'Phục vụ hơn hai mươi năm, lo toàn bộ việc nhà, kể cả là báo và thư từ. Thư riêng phải hẹn trước để người đưa thư tới nhận. Lúc sự việc xảy ra đang ở phòng khách soạn danh sách mua sắm.' },
      { k: 'brush', vn: 'Cọ môi dính son', en: 'Lipstick-Stained Brush', d: 'Cọ hai đầu đều có lông: một đầu ngắn cứng, một đầu dài mềm. Cả hai đầu dính son cùng màu với hộp son.' },
      { k: 'maid', vn: 'Hồ sơ nghi phạm: hầu gái', en: 'The Maid\'s Particulars', d: 'Mới vào làm trong tháng, hầu hạ riêng bà chủ, giặt giũ và giữ gìn mọi đồ dùng trong phòng. Lúc sự việc xảy ra đang lau tranh ngoài hành lang, không nghe thấy gì.' },
      { k: 'nobody', vn: 'Không có người thứ ba', en: 'Absence of a Third Party', d: 'Hôm đó chỉ có quản gia và hầu gái trong dinh thự. Không ai khác tới, trừ cảnh sát và Thám tử tới sau.' }
    ],
  },
  {
    id: 'the-macabre-soiree',
    code: 2008,
    title: 'Dạ tiệc rùng rợn',
    orig: 'The Macabre Soirée',
    chain: 'Án mạng giới thượng lưu',
    place: 'Căn hộ nữ bá tước · Toroid Spine, phố Four Crowns',
    board: A + 'boards/board-2008.webp',
    lqip: A + 'boards/board-2008-lqip.webp',
    cloth: '#1f2a2e', foil: '#c9ccd1', accent: '#6f9aa4',
    deck: 'Với các quý bà, cái chết chỉ là chất liệu cho những vở kịch ly kỳ. Nhưng lần này, xác chết là thật.',
    brief: 'Nữ bá tước Eleanor gục chết một mình trong phòng làm việc giữa buổi tiệc bà tự tổ chức. Bạn thân của bà, quý bà Catherine, bị nghi là hung thủ. Bà khăng khăng đây chỉ là một màn kịch.',
    story: [
      { h: 'Cô hầu gái ở cửa', p: [
        'Hai lần trước, cái chết của nữ bá tước Eleanor đều là kịch, một lần ở quán cà phê, một lần trong phòng ngủ của chính bà. Nhưng lần này, căn hộ của bà ở Toroid Spine, trên phố Four Crowns, lại có cảnh sát canh cửa.',
        'Ở lối vào, một cô hầu gái đứng ngồi không yên, và vừa thấy Thám tử, cô đã run run hỏi chẳng lẽ bà chủ lại bị chính bạn mình giết thật sao.',
        'Người bạn ấy là quý bà Catherine. Hôm nay nữ bá tước mở tiệc trong căn hộ, Catherine là khách mời, và giờ bà thành nghi phạm số một, dù một mực nói mình chỉ đang dựng một vụ án mạng để chơi, như những lần trước.',
        'Thám tử chưa thể trả lời cô hầu gái. Trước hết phải biết cảnh sát đã tìm được những gì, rồi tới xem thi thể.'
      ]},
      { h: 'Căn phòng ấm', p: [
        'Nữ bá tước nằm trong phòng làm việc, và kết luận ban đầu là bà chết vì trúng độc.',
        'Căn phòng ấm hơn hẳn những phòng khác. Lò sưởi lúc này không cháy nữa nhưng vẫn còn tỏa hơi ấm, tro dưới lò cũng khá nhiều, nên có vẻ phòng này vẫn thường được đốt lò.',
        'Nữ bá tước bị hen suyễn đã lâu, người thân cận đều biết. <span class="clue" data-clue="affliction">Bệnh của người chết.</span> Trên người bà có một lọ thuốc trị hen, nhãn ghi rõ phải uống đúng giờ và luôn pha loãng với nước. Thuốc đã uống hết, chỉ còn cái lọ rỗng. <span class="clue" data-clue="phial">Lọ thuốc rỗng.</span>',
        'Trên bàn có một chiếc cốc, đáy còn chút chất lỏng, trông như đồ uống chứ không phải nước lọc, <span class="clue" data-clue="cup">Chiếc cốc lẻ loi.</span> và bên ngoài thành cốc đọng một lớp hạt nước li ti. <span class="clue" data-clue="watermarks">Hơi nước đọng trên cốc.</span>',
        'Gần đó, chiếc khăn choàng của nữ bá tước bị vứt hờ. Hẳn bà mới bỏ nó ra chưa lâu, nếu không người hầu đã nhặt đi rồi.'
      ]},
      { h: 'Bữa tiệc dưới nhà', p: [
        'Thám tử sang phòng ăn, nơi khách khứa dùng tiệc. Khác với phòng làm việc, lò sưởi ở đây được dọn sạch tro, trông như lâu rồi không đốt.',
        'Đồ ăn đã dọn ra, ai cũng được phần giống hệt nhau. Đồ uống cũng vậy, đều là những cốc có đá bày sẵn trên bàn để khách tự lấy. <span class="clue" data-clue="drinks">Đồ uống như nhau.</span> Nhưng đếm theo số chỗ ngồi thì thiếu mất một cốc, nên chiếc cốc nữ bá tước dùng để uống thuốc hẳn được bà mang từ bàn tiệc lên.',
        'Ngoài sảnh, cuốn lịch để bàn đặt ngay chỗ cả nhà đều thấy, và dòng ghi cho ngày hôm nay là: “Mời Catherine! Cuối cùng cũng có vụ án mạng hoàn hảo!” <span class="clue" data-clue="log">Lịch hẹn.</span>',
        'Vậy là hai quý bà lại bày một vở kịch án mạng cho buổi tiệc hôm nay, chỉ có điều lần này người nằm trong phòng làm việc chưa hề ngồi dậy.'
      ]}
    ],
    deduction: {
      intro: 'Dù Catherine nói mình chỉ dàn dựng một trò chơi, bà vẫn là nghi phạm chính. Muốn biết bà có nói dối không, trước hết phải dựng lại cách bà bày vở kịch.',
      steps: [
        { q: 'Nữ bá tước ở một mình trong phòng. Làm sao Catherine ra tay được?', uses: ['phial', 'cup'], p: [
          'Nữ bá tước phải uống thuốc đúng giờ, mà trong phòng không có sẵn nước, nên bà chỉ có thể pha thuốc bằng đồ uống mang lên từ bàn tiệc. Vì vậy nếu có độc, độc phải nằm trong chiếc cốc ấy.',
          'Nhưng mọi người đều uống cùng một thứ, làm sao hung thủ chắc được nạn nhân sẽ cầm đúng cốc có độc? Hay nên hỏi ngược lại, vì sao những người khác không sao?'
        ]},
        { q: 'Cùng một thứ đồ uống, vì sao chỉ một người trúng độc?', uses: ['watermarks', 'drinks'], p: [
          'Đồ uống trong cốc lạnh hơn hẳn không khí xung quanh nên hơi nước mới đọng ngoài thành cốc. Phòng ăn thì mát, đá trong cốc của khách chưa tan, còn phòng làm việc đã được đốt lò từ trước, đúng giờ nữ bá tước lên uống thuốc.',
          'Vì thế đá trong cốc của bà tan nhanh hơn nhiều, và thứ “độc” đông sẵn trong viên đá tan ra hòa vào đồ uống. Đó là cách Catherine dựng vở kịch, chỉ cần tính đúng thời gian đá tan.'
        ]},
        { q: 'Catherine nhai cả đá mà không hề hấn gì. Vậy thứ gì đã giết nạn nhân?', uses: [], p: [
          'Thám tử báo với viên cảnh sát rằng đây là vụ án mạng dàn dựng. Catherine liền vùng khỏi tay anh ta, chạy thẳng xuống phòng ăn, nâng một cốc trên bàn lên uống cạn, rồi dốc chỗ đá còn lại vào miệng nhai sạch.',
          'Vậy mà bà không sao cả. Viên đá chỉ là đạo cụ, “chất độc” trong đó vô hại, nghĩa là vở kịch của Catherine có thật, nhưng cái chết của nữ bá tước thì không nằm trong kịch bản.',
          'Thám tử phải đổi hướng và xem lại các manh mối. Lần này, khi soi kỹ cái lọ thuốc, cô thấy dưới đáy dính một ít bột tinh thể mà mắt thường rất khó nhận ra. <span class="clue" data-clue="sediment">Cặn trong lọ thuốc.</span> Thuốc ở dạng nước, hướng dẫn cũng không bảo phải lắc trước khi dùng, vậy chất rắn này từ đâu ra?',
          'Trên bàn phòng làm việc có bút và mực đã dùng mà không thấy tờ giấy nào, dù lớp bụi còn in hình giấy tờ và một cuốn sổ từng đặt ở đó. Vẫn còn một căn phòng khóa mà Thám tử chưa vào, là phòng ngủ của nữ bá tước. Theo cảnh sát, nó không liên quan gì tới vụ án, nhưng viên cảnh sát vẫn gỡ dây chắn ở cửa cho cô.',
          'Trong phòng ngủ có đơn thuốc của bác sĩ, ghi một liệu trình kéo dài mười ngày kèm lời dặn quay lại tái khám, <span class="clue" data-clue="prescription">Đơn thuốc.</span> còn tờ hướng dẫn thì ghi rõ không được uống nếu trong lọ có kết tủa. <span class="clue" data-clue="manual">Hướng dẫn dùng thuốc.</span> Bên cạnh là một cuốn sổ giấy rời để trống, nhưng trang đầu còn hằn vết bút của trang viết trước đó. Cô đọc được vài chữ như “chia tài sản”, “chuyển giao”, “Catherine” và “Oliver”, kèm rất nhiều chỗ sửa, gạch xóa.'
        ]},
        { q: 'Nếu không phải nước, thứ giết người nằm ở đâu?', uses: ['manual', 'sediment'], p: [
          'Thứ chết người không nằm trong nước mà nằm trong thuốc. Tờ hướng dẫn cảnh báo bằng chữ in đậm rằng hoạt chất chiết từ thảo dược này có tác dụng phụ nặng, quá liều thì gây chết.',
          'Thuốc có tính kiềm, nên khi thêm đúng loại axit vào, thuốc bị trung hòa và tạo thành kết tủa tinh thể không tan trong nước. Hoạt chất cứ thế lắng dần xuống đáy lọ, còn nữ bá tước ngày nào cũng chỉ uống phần thuốc loãng ở trên, nên thuốc như mất tác dụng và bệnh hen của bà nặng dần. Đến liều cuối cùng, bà uống trọn chỗ hoạt chất đã dồn lại, tức là một liều quá mức.',
          'Cách này còn bảo đảm nạn nhân chết đúng vào ngày cuối của liệu trình. Vậy ai có thể sắp đặt được tất cả?'
        ]},
        { q: 'Ai biết cả lịch uống thuốc lẫn vở kịch hôm nay?', uses: ['prescription', 'log'], p: [
          'Người ký nhận đơn thuốc là Oliver, cháu trai của nữ bá tước, và ngày ký là mười một ngày trước. Liệu trình kéo dài mười ngày, nên hôm nay là ngày bà uống liều cuối.',
          'Hung thủ là người trong nhà, rành đơn thuốc của bà và biết hôm nay có tiệc suy luận. Hắn biết Catherine đang chuẩn bị “giết người” cho vở kịch, nên lợi dụng chính trò chơi ấy để đầu độc nữ bá tước rồi đổ tội cho người vô tội. Đến lúc báo sự thật cho viên cảnh sát.'
        ]}
      ]
    },
    ending: { h: 'Lời chào màn cuối', orig: 'The Macabre\'s Final Bow', img: 'true',
      line: 'Ngoài vai hung thủ và nạn nhân, các quý bà tìm ra một vai còn hấp dẫn hơn.',
      p: [
        'Khi viên cảnh sát hỏi đã tìm ra sự thật chưa, Thám tử trình bày rằng Catherine chỉ dựng một vụ đầu độc bằng đá lạnh, còn thứ thật sự hạ gục nữ bá tước là lọ thuốc bị Oliver động tay vào.',
        'Nghe xong, Catherine và cô hầu gái chạy vội lên phòng làm việc lo cứu chữa cho nữ bá tước, còn viên cảnh sát cho các vị khách khác ra về và bắt giữ Oliver.',
        'Sau đó, Thám tử gặp lại nữ bá tước Eleanor, lúc này đã tỉnh, và hỏi thuốc giải có tác dụng không, bà thấy trong người thế nào.',
        'Những vở kịch án mạng bất tận của hai quý bà suýt nữa thành bi kịch, không phải vì một tai nạn, mà vì chúng đã lọt vào mắt một kẻ giết người thật sự.'
      ]},
    alt: { h: 'Nốt lặng hạnh phúc', orig: 'A Caesura in Bliss', img: 'alt', p: [
      'Nếu chọn <span class="clue">Bệnh của người chết</span> và <span class="clue">Lịch hẹn</span>, lời giải sẽ là: nữ bá tước bị hen suyễn từ lâu, phải uống thuốc theo giờ, và gần đây bệnh có vẻ nặng hơn, như thể thuốc dần mất tác dụng.',
      'Vốn mê suy luận, bà háo hức chờ buổi tiệc và vở kịch hôm nay, nên khi nếm thấy vị đắng trong cốc, bà thán phục tài dàn dựng của Catherine. Nhưng cơn phấn khích đột ngột ấy kéo theo một cơn hen, và bà ngạt thở mà ra đi trong niềm vui trọn vẹn.'
    ]},
    clues: [
      { k: 'phial', vn: 'Lọ thuốc rỗng', en: 'Empty Phial', d: 'Lọ thuốc nữ bá tước mang theo người, không ai khác đụng vào. Nhãn ghi rõ: uống đúng giờ, pha loãng với nước trước khi uống.' },
      { k: 'cup', vn: 'Chiếc cốc lẻ loi', en: 'Lone Cup', d: 'Chiếc cốc duy nhất trong phòng, cùng bộ với cốc ở bàn tiệc. Nạn nhân tự mang lên khi rời bàn. Đồ uống bên trong gần như đã cạn.' },
      { k: 'watermarks', vn: 'Hơi nước đọng trên cốc', en: 'Watermarks on the Cup', d: 'Những hạt nước li ti đọng bên ngoài thành cốc.' },
      { k: 'drinks', vn: 'Đồ uống như nhau', en: 'Matching Drinks', d: 'Những cốc đồ uống có đá giống hệt nhau, bày sẵn trên bàn tiệc cho khách tự lấy.' },
      { k: 'affliction', vn: 'Bệnh của người chết', en: 'The Deceased\'s Affliction', d: 'Nạn nhân bị hen suyễn lâu năm, phải uống thuốc theo giờ; người thân cận đều biết. Gần đây bệnh có vẻ nặng hơn, thuốc như mất dần tác dụng.' },
      { k: 'log', vn: 'Lịch hẹn', en: 'Appointment Log', d: 'Cuốn lịch để bàn đặt ở chỗ cả nhà đều thấy. Dòng ghi hôm nay: “Mời Catherine! Cuối cùng cũng có vụ án mạng hoàn hảo!”' },
      { k: 'manual', vn: 'Hướng dẫn dùng thuốc', en: 'Medicine Instructions', d: 'In đậm lời cảnh báo: hoạt chất chiết từ thảo dược có tác dụng phụ nặng, quá liều gây chết. Không được uống nếu trong lọ có kết tủa.' },
      { k: 'sediment', vn: 'Cặn trong lọ thuốc', en: 'Sediment in the Phial', d: 'Lọ đã cạn, nhưng đáy còn dính một ít bột tinh thể trắng, rất ít, mắt thường dễ bỏ sót.' },
      { k: 'prescription', vn: 'Đơn thuốc', en: 'Prescription', d: 'Đơn thuốc của bác sĩ: lọ thuốc đủ đúng mười ngày. Người ký nhận là Oliver, ngày ký là mười một ngày trước.' }
    ]
  },
  {
    id: 'between-breaths',
    code: 2009,
    title: 'Giữa hai hơi thở',
    orig: 'Between Breaths',
    chain: 'Vụ lẻ',
    place: 'Bridgehead · Phố Morgue',
    board: A + 'boards/board-2009.webp',
    lqip: A + 'boards/board-2009-lqip.webp',
    cloth: '#33282b', foil: '#e2c9b8', accent: '#d08f78',
    deck: 'Một ngôi nhà sạch không hạt bụi, một bình xịt không cứu được ai, và một đĩa đào rửa sạch.',
    brief: 'Một người đàn ông mắc bệnh hen lên cơn ngay tại nhà, và bình xịt quen thuộc chẳng giúp gì được. Trong một ngôi nhà giữ gìn sạch sẽ đến thế, điều gì đã gây ra cơn hen?',
    story: [
      { h: 'Người nằm trên giường', p: [
        'Một cô hầu gái nghiêm nghị mừng rỡ khi gặp Thám tử, bảo rằng may mắn quá, có Thám tử thì mọi chuyện sẽ được làm rõ.',
        'Celine dẫn đường về nhà mình, ở ngay trên mấy bậc thang này, nơi bác sĩ riêng của phu nhân Eleanor đang chăm sóc chồng cô.',
        'Người nằm trên giường hẳn là Dersey, chồng Celine. Thám tử quyết định hỏi bác sĩ trước. Vị bác sĩ lành nghề do bà cô của Dersey cử tới cho biết giữa các ngón tay, dưới cả móng tay bệnh nhân còn vướng những sợi thực vật không rõ từ đâu. <span class="clue" data-clue="fibres">Sợi vướng dưới móng tay.</span>',
        'Đã có hướng để tìm, Thám tử bắt đầu lục soát căn nhà theo những gì bác sĩ phát hiện.'
      ]},
      { h: 'Căn nhà sạch bong', p: [
        'Tờ báo hôm nay đã bị lật giở, và tít lớn đưa tin cổ phiếu ngành hóa chất lao dốc ngày thứ ba liên tiếp. <span class="clue" data-clue="news">Tin thị trường sụp đổ.</span> Thấy vậy, Celine thảng thốt, vì phần lớn tiền tiết kiệm của hai vợ chồng đều nằm trong số cổ phiếu ấy.',
        'Trên bàn có một bát đào đã rửa sạch. Đào chưa gọt, vậy mà vỏ lại đầy vết cạo, như ai lấy dao miết lên. <span class="clue" data-clue="peaches">Đào bị cạo vỏ.</span>',
        'Gần đó, mấy chiếc bình xịt đã dùng hết được rửa sạch, xếp ngay hàng, riêng chiếc ngoài cùng bên phải như đã bị cạy ra. Thám tử cứ tưởng loại này dùng xong là bỏ, hay là phải gửi trả để tái chế? Celine chỉ nói mọi việc chăm sóc chồng hằng ngày đều một tay cô lo. <span class="clue" data-clue="inhaler">Bình xịt bị tháo rời.</span>',
        'Còn một lá thư đã bóc, trong đó công ty dược gửi lời xin lỗi tới khách hàng, hoàn tiền toàn bộ và thu hồi mọi bình xịt thuộc lô FB-0632. <span class="clue" data-clue="apology">Thư xin lỗi của công ty dược.</span> Celine tỏ ra ngạc nhiên, hỏi có phải thư của hãng cung cấp bình xịt cho chồng cô không, vì cô còn chưa kịp đọc hết.',
        'Manh mối thế là đủ, đến lúc ghép chúng lại.'
      ]}
    ],
    deduction: {
      intro: 'Vì sao Dersey lên cơn hen, và vì sao bình xịt không làm anh dễ thở hơn?',
      steps: [
        { q: 'Điều gì gây ra cơn hen của Dersey?', uses: ['fibres', 'apology'], p: [
          'Một bình xịt thuốc bị lỗi thì gần như vô dụng khi người bệnh đang thở dốc. Nhưng chỉ vậy chưa đủ để gây ra cơn hen, còn những sợi thực vật đáng ngờ kia, nếu hít đủ nhiều, thì có thể.',
          'Vậy là Dersey đã tiếp xúc với thứ sợi dễ kích phát cơn hen, cộng thêm một chiếc bình xịt lỗi. Nhưng sợi ấy từ đâu ra?'
        ]},
        { q: 'Những sợi thực vật từ đâu ra?', uses: ['peaches'], p: [
          'Có người đã cạo bề mặt mấy quả đào mà vẫn để nguyên vỏ, và lông tơ cạo từ vỏ đào có thể gây ra cơn hen chết người.',
          'Nếu “hung thủ” chính là lông đào thì đây là việc cố ý. Nhưng làm sao thứ lông mịn như thế lọt vào miệng và phổi Dersey với số lượng đủ nguy hiểm?'
        ]},
        { q: 'Vì sao Dersey hít phải nhiều lông đào đến thế?', uses: ['inhaler'], p: [
          'Câu trả lời nằm ở chiếc bình xịt bị tháo rời. Chính thứ dụng cụ để giữ mạng anh lại trở thành công cụ hại anh.',
          'Mà nhà này không có người hầu, nên cô ấy là người duy nhất có thể sắp đặt chuyện này.'
        ]}
      ]
    },
    ending: { h: 'Tận tụy chết người', orig: 'Lethal Devotion', img: 'true',
      line: 'Một cơn hen bình thường, hay ác ý chết người khoác áo tận tụy?',
      p: [
        'Celine, vợ Dersey, gom lông đào nhồi vào bình xịt của chồng để gây ra cơn hen, và vì trong nhà không còn bình xịt dự phòng nào dùng được, bệnh tình anh trở nên nguy kịch. Sau đó cô lấy chiếc bình đã bị động tay ra khỏi người chồng và rửa sạch mọi vết lông đào.',
        'Cái nghèo đè nặng khiến đôi vợ chồng trẻ dần xa nhau. Để đổ tội cho lô bình xịt lỗi, Celine chọn đúng ngày thị trường chứng khoán sụp đổ, mong che giấu nguyên nhân thật khiến chồng gục ngã.',
        'Đó là một cuộc hôn nhân bên bờ vực, dưới sức nặng của cảnh nghèo sắp ập tới. Giờ Thám tử phải trình bày kết luận với người nhờ điều tra, và xem cô ấy đón nhận tin này ra sao.',
        'Cô hầu gái nghiêm nghị đã chờ sẵn. Nhìn vẻ mặt Thám tử, cô đoán hỏi han thì xong cả rồi, mà chắc ngài lại về tay không.'
      ]},
    alt: { h: 'Sức mạnh của tin dữ', orig: 'The Power of Bad News', img: 'alt', p: [
      'Nếu chọn <span class="clue">Tin thị trường sụp đổ</span> và <span class="clue">Thư xin lỗi của công ty dược</span>, lời giải sẽ là: danh mục cổ phiếu rớt giá thảm hại, và cú sốc tinh thần quá lớn dễ dàng gây ra cơn hen.',
      'Theo hướng này, cú sốc vì thị trường sụp đổ và nỗi sợ trắng tay khiến Dersey lên cơn hen đột ngột. Bình xịt lại là hàng lỗi, nên anh không cách nào dễ thở hơn và rơi vào nguy kịch. Câu trả lời có vẻ đã rõ, đó là một tai nạn đau lòng do cổ phiếu sụp đổ.'
    ]},
    clues: [
      { k: 'news', vn: 'Tin thị trường sụp đổ', en: 'News of the Stock Crash', d: 'Trước khi gục xuống, Dersey đã đọc báo hôm nay: giá cổ phiếu lao dốc thảm hại ba ngày liền. Vợ anh xác nhận anh đã đầu tư vào chính những cổ phiếu ấy.' },
      { k: 'apology', vn: 'Thư xin lỗi của công ty dược', en: 'Pharmaceutical Company\'s Apology', d: 'Thư một công ty dược gửi lời xin lỗi bệnh nhân, hoàn tiền và thông báo thu hồi lô bình xịt lỗi trước đó.' },
      { k: 'fibres', vn: 'Sợi vướng dưới móng tay', en: 'Fibres Under Nails', d: 'Một bác sĩ lành nghề do bà cô của Dersey cử tới chăm sóc anh. Bác sĩ thấy giữa các ngón tay, dưới cả móng tay Dersey vướng những sợi thực vật không rõ nguồn gốc.' },
      { k: 'peaches', vn: 'Đào bị cạo vỏ', en: 'Scratched Peaches', d: 'Nhà Dersey có một bát đào đã rửa. Đào chưa gọt, nhưng vỏ đầy vết cạo, có vẻ bằng dao.' },
      { k: 'inhaler', vn: 'Bình xịt bị tháo rời', en: 'Dismantled Inhaler', d: 'Nhà Dersey giữ một loạt bình xịt đã dùng, trong đó một chiếc bị vợ anh, Celine, tháo ra và cọ sạch. Cô nói mọi việc chăm sóc chồng hằng ngày đều do cô gánh.' }
    ]
  },
  {
    id: 'miracle-of-the-waterways',
    code: 2010,
    title: 'Phép màu đường thủy',
    orig: 'Miracle of the Waterways',
    chain: 'Vụ lẻ',
    place: 'Nhà kho cũ · Meadow, phố Morgue',
    board: A + 'boards/board-2010.webp',
    lqip: A + 'boards/board-2010-lqip.webp',
    cloth: '#202b2a', foil: '#c9d6cf', accent: '#7fae9c',
    deck: 'Một nhà kho tường cao, một “tín đồ” biến mất. Phép màu của thần linh, hay trò bịp của kẻ gian?',
    brief: 'Trong một nhà kho cũ bao quanh bởi tường cao, một “tín đồ của Thần Đường Thủy” lập dị bị nhốt lại rồi biến mất không dấu vết. Đây là phép màu của thần linh, hay một mánh khóe mờ ám?',
    story: [
      { h: 'Căn kho trống', p: [
        'Ở Meadow trên phố Morgue, một nhà quý tộc đang mắng người của mình, bảo rằng thật vô lý, cả bọn thông đồng với nhau để lừa ông chứ gì. Người quản gia bực bội thanh minh rằng họ nào dám, gã đó đúng là đã bị nhốt trong kho từ hôm qua, anh ta xin thề. Vậy chẳng lẽ ông phải tin đây là việc của cái vị “Thần Đường Thủy” kia? Không, ý quản gia là gã lươn lẹo ấy hẳn đã giở trò gì.',
        'Nghe nhắc tới chuyện có người “biến mất”, Thám tử xin lỗi vì chen ngang và hỏi thăm. Nhà quý tộc nhận ra vị thám tử lừng danh, mừng rỡ vì cô đến đúng lúc, liền bảo Dorian, tên người quản gia, kể lại đầu đuôi.',
        'Hôm qua, một gã bịp tự xưng là tín đồ của Thần Đường Thủy xông vào chi nhánh của họ bên kênh cống. Gã đi dọc các lối, sờ hết kệ này tới kệ khác, tay múa may như diễn kịch, rồi trơ tráo phán rằng cửa tiệm này được thần ưu ái, và đòi một khoản lớn để được thần che chở. Dorian không tin lấy một chữ, nên sai người bắt gã, nhốt vào căn kho bỏ hoang dưới cống chờ chủ tới xử. Vậy mà vừa rồi quay lại, gã đã biến mất không dấu vết.',
        'Bên trong giờ không một bóng người, chỉ có cảnh bừa bộn. Tuy vậy, Thám tử muốn nghe từng người liên quan kể lại trước rồi mới xem hiện trường.',
        'Nhà quý tộc nói đêm qua ông dự tiệc, chìa khóa nằm trong chùm chìa của ông suốt đêm. Sáng nay người làm đi cùng ông xuống đây, và họ đã nhìn qua lỗ cửa. Căn kho chỉ có đúng một cửa ra vào, ổ khóa cũng không có dấu bị cạy. <span class="clue" data-clue="door">Cánh cửa chưa mở.</span> Dorian thì cho biết kho bỏ hoang nên trước giờ chẳng ai khóa, mãi hôm qua tống gã kia vào mới cài chốt. Ngoài mấy dòng thách thức hỗn xược gã để lại trên bàn thì trong kho chẳng có gì mới, còn cuốn sổ gã viết lên, cả mực lẫn ngòi bút, đều là đồ có sẵn.',
        'Riêng một gã tay chân thì sợ chết khiếp, tin rằng họ đã chọc giận một vị thần. Hôm qua chính mắt gã thấy kẻ kia lấy mấy dải ruy băng trong tiệm, chớp mắt đã kết thành một ký hiệu huyền bí, mà hỏi gì hắn cũng đáp không chút do dự, như biết trước họ định nói gì. Thám tử không ở đó thì làm sao hiểu được! Cô vẫn cảm ơn gã, vì tới đây đã nắm khá rõ tình hình, và giờ đến lượt hiện trường.'
      ]},
      { h: 'Dấu vết của một vị thần', p: [
        'Hàng thép gai trên đỉnh tường cao gần như không với tới được, nên suýt nữa Thám tử bỏ qua. Nhưng nhìn gần thì trên ngạnh thép vướng những sợi xơ màu nhạt. Thép rất sắc, chạm tay vào chắc chắn chảy máu, vậy mà trên đó không có lấy một giọt. <span class="clue" data-clue="snagged">Sợi vướng trên thép gai.</span>',
        'Bên dưới có một thanh sắt bỏ đi từ lâu, gỉ sét phủ dày vì ẩm, nhưng một đầu đã bị mài mất lớp gỉ, như từng bị bàn tay nắm chặt. <span class="clue" data-clue="rust">Vệt gỉ bị mài.</span>',
        'Trên sàn là một mớ hỗn độn, nào vết rượu cũ, nào mảnh thủy tinh vương vãi. <span class="clue" data-clue="shattered">Chai rượu vỡ.</span> Riêng cổ chai thì đáng để ý, vì nó không thuôn trơn như chai rượu thường mà có một gờ nổi rõ. <span class="clue" data-clue="neck">Cổ chai có gờ.</span> Nếu chính nhà ảo thuật đào tẩu đã đập vỡ nó thì để làm gì?',
        'Lẫn trong đó là một tấm chăn bông có những vết rạch và rách rõ ràng, không thủng hẳn, tập trung ở một bên, bông lòi ra từng nhúm. <span class="clue" data-clue="fabric">Vải chăn bị rạch.</span> Ở một góc chăn, một sợi dây gai được buộc qua lỗ khoen, đầu kia thắt thành vòng tròn, nhưng thứ từng buộc vào đó thì không còn. <span class="clue" data-clue="rope">Vòng dây thừng.</span>',
        'Mấy thùng hàng thì nằm ngổn ngang, thành thùng in rõ dấu giày. Nhìn đế thì là giày vải buộc dây đế mỏng, chẳng phải loại giày bán ở những cửa tiệm sang trọng, mà cỡ giày cũng không khớp với ai ở đây, vậy là đã có người ngoài. <span class="clue" data-clue="crates">Dấu giày trên thùng hàng.</span>',
        'Cuối cùng là mẩu giấy chữ xiêu vẹo, giọng khoác lác, viết rằng giờ các người đã nếm sức mạnh của ta, hãy để tiền ở ngã ba cống thứ hai trong vòng ba ngày, kẻ nào trái ý sẽ chịu cơn thịnh nộ của Thần Đường Thủy! <span class="clue" data-clue="note">Cơn thịnh nộ của Thần Đường Thủy.</span>',
        'Trong đầu Thám tử đã có vài giả thuyết, giờ chỉ còn việc ghép tất cả lại.'
      ]}
    ],
    deduction: {
      intro: 'Theo lời quản gia, căn kho cũ này chỉ có một lối vào. Vậy kẻ biến mất có thể nào cứ thế đi ra bằng cửa trước?',
      steps: [
        { q: 'Kẻ trốn có ra bằng cửa trước không?', uses: ['door'], p: [
          'Không. Theo lời nhân chứng, từ bên trong không thể mở chốt, và ổ khóa cũng không hề có dấu bị cạy.',
          'Cửa trước đã khóa suốt thì hắn còn đường nào khác?'
        ]},
        { q: 'Hắn còn đường nào khác?', uses: ['snagged', 'fabric'], p: [
          'Có sợi xơ màu nhạt vướng trên thép gai đầu tường, nên gần như chắc chắn hắn đã trèo qua. Còn vết rạch, vết rách và nhúm bông vương ra cho thấy tấm chăn đã bị trùm lên thép gai.',
          'Phủ một tấm chăn dày lên thép gai thì trèo qua được. Nhưng ngay từ đầu, hắn dựa vào đâu để leo lên độ cao ấy?'
        ]},
        { q: 'Hắn leo lên bức tường cao bằng cách nào?', uses: ['crates', 'rust'], p: [
          'Trên thùng hàng có dấu giày mới, nghĩa là ai đó đã dùng chúng để lên cao. Gỉ ở một đầu thanh sắt lại bị mài sạch, nghĩa là ai đó đã cầm nó.',
          'Vậy thùng hàng cho hắn độ cao, còn thanh sắt dùng để gạt đổ chúng. Nhưng làm sao tấm chăn lại nằm trong kho, trên sàn?'
        ]},
        { q: 'Tấm chăn quay vào trong bằng cách nào?', uses: ['rope', 'neck', 'shattered'], p: [
          'Có lẽ cái gờ lạ trên cổ chai được dùng để giữ nút buộc, hoặc móc một vòng dây. Nếu thế thì chai rượu vỡ, ngoài việc dựng cảnh, còn có mục đích nào khác?',
          'Chai rượu buộc vào chăn chính là một cơ cấu chắp vá, vừa để thoát ra, vừa tạo ảo giác có thần linh can thiệp. Mọi thứ đã khớp.'
        ]}
      ]
    },
    ending: { h: 'Mánh khóe của kẻ bịp', orig: 'A Charlatan\'s Trick', img: 'true',
      line: 'Cống ngầm tối om, một “tín đồ” biến mất, và một phép màu lớn lao mà đáng ngờ.',
      p: [
        'Gã tay chân vẫn chưa chịu tin, hỏi vặn đống bừa bộn khắp sàn kia không phải thần nổi giận thì là cái gì. Thám tử công nhận tay không thì chẳng ai thoát nổi khỏi đây, nhưng kẻ kia có đồ nghề.',
        'Hắn buộc dây thừng vào một góc tấm chăn, đầu kia buộc chai rượu, chính cái chai giờ đã vỡ tan trên sàn. Dorian nhớ ra rượu đó chua quá nên họ vứt ở đây, nhưng không hiểu buộc nó vào chăn thì được ích gì. Thám tử bảo cứ từ từ. Chuẩn bị xong, hắn chồng thùng hàng sát tường làm bậc thang rồi trèo lên.',
        'Nhà quý tộc thấy cũng có lý, chỉ là nếu vậy thì mấy cái thùng phải còn chồng ngay ngắn, sao lại đổ lăn lóc như ky bowling? Đúng thế, và đó là chỗ của thanh sắt. Đứng trên thùng, hắn quăng góc chăn có buộc chai rượu qua bên kia tường, để sức nặng của chai giữ cho chăn phủ kín thép gai, rồi chống thanh sắt trèo qua. Lúc ấy hắn đi luôn cũng được. Nhưng để dựng cho trọn “phép màu”, hắn đứng trên đỉnh tường dùng thanh sắt gạt đổ đống thùng bên dưới, ném nó trở lại kho rồi nhảy xuống phía ngoài. Cuối cùng, hắn ném chai rượu đang lủng lẳng ngược qua tường, và chai rơi xuống vỡ tan, kéo theo tấm chăn rách vào trong. Thêm mẩu giấy khiêu khích nữa là thành một vụ biến mất “thần thánh”.',
        'Ra là thế! Nhà quý tộc tấm tắc rằng tài trí của Thám tử đúng như báo chí viết, rồi gọi Dorian. Quản gia cảm ơn cô đã giải được bí ẩn, và hứa thù lao sẽ sớm được gửi tới.',
        'Vậy là vì bị đối xử nhục nhã, kẻ bịp đã quyết dựng một “phép màu” giả bằng chính đồ bỏ đi trong kho. Và thế là một phép màu lớn lao mà đáng ngờ giáng xuống Silvernia.'
      ]},
    alt: { h: 'Phép màu thần thánh', orig: 'A Divine Miracle', img: 'alt', p: [
      'Nếu chọn <span class="clue">Cơn thịnh nộ của Thần Đường Thủy</span> và <span class="clue">Vải chăn bị rạch</span>, lời giải sẽ là: hiện trường hỗn loạn đến thế, có thể nào thật sự có Thần Đường Thủy nhúng tay?',
      'Theo hướng này, Thần Đường Thủy là có thật. Sau khi tín đồ bị nhốt, vị thần toàn năng đã hiện thân, đập phá căn phòng, xé nát tấm chăn và cứu tín đồ trung thành của mình đi.',
      'Thám tử nói có lẽ trên đời này đúng là có những thế lực vô hình. Căn kho chỉ có một lối vào, và trước khi cô tra chìa vào ổ thì nó kín như bưng. Nghe vậy, gã tay chân rên lên rằng gã biết ngay mà, gã còn tự tay đánh sứ giả của thần! Dorian gượng hỏi chắc phải có cách giải thích khác chứ. Cô đáp gã kia có thể trèo lên bất cứ bức tường nào trong bốn bức, nhưng còn hàng thép gai phía trên, ai quệt phải nó thì sàn bên dưới hẳn đã đẫm máu.',
      'Vậy là thật rồi, nhà quý tộc hỏi, họ chỉ còn cách trả tiền theo mẩu giấy sao? Gã tay chân càng hoảng, vì thần chỉ phẩy tay một cái mà đã tan hoang thế này. Dorian nhận lỗi về mình, đòi đi bảo các cô hầu xếp hành lý cho một chuyến đi xa, bởi ông chủ không thể ở lại đây một mình chịu phạt. Nhà quý tộc trấn an mọi người rằng mẩu giấy đã ghi rõ điều kiện, cứ làm theo là tránh được tai họa, rồi quay sang giục Dorian.'
    ]},
    clues: [
      { k: 'door', vn: 'Cánh cửa chưa mở', en: 'Unopened Door', d: 'Theo lời nhà quý tộc và quản gia, căn kho bỏ hoang chỉ có một cửa. Chìa duy nhất luôn trong tay chủ, ổ khóa không có dấu bị cạy.' },
      { k: 'snagged', vn: 'Sợi vướng trên thép gai', en: 'Snagged Fibres', d: 'Nhìn gần, trên ngạnh hàng thép gai đầu tường cao vướng những sợi xơ mảnh màu nhạt.' },
      { k: 'fabric', vn: 'Vải chăn bị rạch', en: 'Slashed and Torn Fabric', d: 'Một bên tấm chăn có những vết rạch và rách, bông bên trong lòi ra từng nhúm.' },
      { k: 'note', vn: 'Cơn thịnh nộ của Thần Đường Thủy', en: 'Wrath of the Waterway God', d: 'Một mẩu giấy chữ xiêu vẹo, giọng khoác lác, như muốn nói mọi chuyện là phép màu của Thần Đường Thủy.' },
      { k: 'crates', vn: 'Dấu giày trên thùng hàng', en: 'Footprints on Crates', d: 'Những thùng hàng nằm ngổn ngang, thành thùng in rõ dấu giày.' },
      { k: 'rust', vn: 'Vệt gỉ bị mài', en: 'Rubbed-Away Rust', d: 'Thanh sắt từ giá kho, gỉ nặng vì bỏ lâu năm. Một đầu bị mài mất lớp gỉ, như từng bị bàn tay nắm.' },
      { k: 'rope', vn: 'Vòng dây thừng', en: 'Looped Rope', d: 'Một đoạn dây gai buộc qua lỗ khoen ở góc tấm chăn. Đầu kia thắt thành vòng tròn, nhưng thứ từng buộc vào đã bị gỡ đi.' },
      { k: 'neck', vn: 'Cổ chai có gờ', en: 'Ridged Bottle Neck', d: 'Một chai rượu vỡ, chỉ còn cổ và miệng chai đủ nguyên để nhận ra hình dáng ban đầu.' },
      { k: 'shattered', vn: 'Chai rượu vỡ', en: 'Shattered Bottle', d: 'Vết rượu loang lớn và mảnh thủy tinh sắc vương khắp sàn: một chai rượu đã bị đập vỡ.' }
    ]
  },
  {
    id: 'death-of-an-artist',
    code: 2011,
    title: 'Cái chết của họa sĩ',
    orig: 'Death of an Artist',
    chain: 'Thử thách của hội Red Herring',
    place: 'Tiệm Solferino · Khu Boutique, phố Four Crowns',
    board: A + 'boards/board-2011.webp',
    lqip: A + 'boards/board-2011-lqip.webp',
    cloth: '#3a2818', foil: '#e3c27a', accent: '#d79a4a',
    deck: 'Bộ đá quý biến mất không dấu vết, và một họa sĩ gặp nạn bất ngờ.',
    brief: 'Thử thách tháng này của hội Red Herring: trong hai mươi phút cả tiệm Solferino chạy ra cứu người họa sĩ bị dị ứng, những viên đá quý trên bộ trang sức trong phòng vẽ biến mất.',
    story: [
      { h: 'Thử thách tháng này', p: [
        'Hội Red Herring lại mở thử thách hằng tháng, và Thám tử quay lại khu Boutique trên phố Four Crowns, nơi người dẫn trò đang rao về một họa sĩ rơi vào cảnh thập tử nhất sinh, không biết là tai nạn tình cờ hay một mưu kế tinh quái. Vẫn là những diễn viên quen mặt, chỉ không biết lần này họ diễn có khá hơn không.',
        'Lần này, các diễn viên vào vai ba nhân viên của tiệm Solferino. Theo Sổ tay vụ án, để quảng cáo dòng quần áo mới, Solferino thuê một họa sĩ và người mẫu vẽ tranh bộ sưu tập, đồng thời mượn trang sức quý để phối cùng váy áo.',
        'Người mẫu, người quản lý và bảo vệ của tiệm đều đã gắn bó với Solferino từ lâu, chỉ có họa sĩ là được mời từ nước ngoài sang. <span class="clue" data-clue="employees">Danh tính những người liên quan.</span>',
        'Hôm vẽ tranh, họa sĩ gặp nạn nên công việc phải dừng chừng hai mươi phút, và chính trong lúc ấy, những viên đá quý gắn trên bộ trang sức biến mất. Mãi nhiều năm sau, chúng mới xuất hiện lại khi một người bán giấu tên đem ra đấu giá. Vì thế đây chắc chắn là một vụ trộm, do một người có mặt ở sự kiện của Solferino hôm ấy gây ra.',
        'Việc của Thám tử là chỉ ra kẻ trộm, và giải thích vụ trộm tưởng như không thể này đã diễn ra thế nào.'
      ]},
      { h: 'Phòng vẽ', p: [
        'Theo hồ sơ, trang sức vừa lấy ra khỏi két sắt là ai rời tiệm cũng bị khám xét kỹ, nên lén mang đá quý ra ngoài là chuyện không thể. <span class="clue" data-clue="searched">Khám xét khi ra vào.</span> Từ lúc bắt đầu vẽ, ngoài họa sĩ, người quản lý, người mẫu và bảo vệ, cũng không ai lại gần phòng vẽ, còn vài khách đang chờ được phục vụ thì lần lượt ra về. <span class="clue" data-clue="noone">Không ai khác vào phòng.</span>',
        'Dưới gầm giường có mấy sợi chỉ vàng mảnh, rối vào nhau, gần như không thấy trong ánh sáng mờ. Sợi nào cũng dài chừng hai mươi phân, hai đầu cắt gọn. <span class="clue" data-clue="threads">Những sợi chỉ vàng.</span>',
        'Đạo cụ vẫn sơ sài như mọi lần, nhưng may là ngoài đời, người họa sĩ không bị gì lâu dài. Hồ sơ bệnh án ghi một bệnh nhân nam được đưa vào phòng cấp cứu vì toàn thân sưng phù sau khi uống một thức uống làm từ xoài, mặt đỏ, sưng, khó thở. Được tiêm thuốc kháng dị ứng, ông qua cơn nguy kịch và nằm viện ba ngày cho khỏi hẳn. Ông kể đây là lần đầu tới Silvernia, và đã vô tình uống phải đồ có xoài. <span class="clue" data-clue="allergy">Họa sĩ bị dị ứng.</span>',
        'Vậy mà sự kiện lại đặt tên là “Cái chết của họa sĩ”, chắc để nghe cho kịch tính, cho xứng với lần trước, dù thật ra chỉ là một cơn dị ứng. Cuối hồ sơ còn sót cả mấy dòng góp ý qua lại của ban tổ chức về chuyện họa sĩ có chết hay không.'
      ]},
      { h: 'Những thứ họa sĩ để lại', p: [
        'Chỗ lẽ ra đặt một đạo cụ thì chỉ có tấm thẻ viết vội vài dòng mô tả, còn qua loa hơn cả lần trước. Theo tấm thẻ, trên mặt bàn có mấy vệt sơn khô nhiều màu, nổi gồ lên và cứng lại khi chạm vào. <span class="clue" data-clue="pigment">Vệt sơn trên bàn.</span>',
        'Hai chiếc hộp đựng cọ và đồ nghề của họa sĩ nằm trống trơn, vì ông đã bắt tay vào vẽ. Thế nhưng các tuýp sơn vẫn căng phồng như còn đầy, mà sờ vào thì cứng một cách lạ. <span class="clue" data-clue="tubes">Tuýp sơn căng phồng.</span>',
        'Bức chân dung người mẫu mới vẽ xong đường nét, màu dùng rất mạnh tay, còn bộ trang sức chỉ phác sơ, chi tiết chưa được vẽ vào. <span class="clue" data-clue="painting">Bức tranh dang dở.</span>',
        'Người mẫu khai rằng trong giờ nghỉ, cô nhìn qua cửa sổ thì thấy họa sĩ đang mua nước bên kia đường. Vừa nhấp một ngụm, ông ngã vật xuống nền đá, co giật, khiến người qua đường hoảng loạn. Với mái tóc vàng óng và dáng người nhỏ thó ấy, cô không thể nhầm được, đó chính là họa sĩ. <span class="clue" data-clue="drink">Họa sĩ đi mua nước.</span>',
        'Vậy là đủ để lần ra manh mối, giờ chỉ còn việc ghép các mảnh lại.'
      ]}
    ],
    deduction: {
      intro: 'Đá quý biến mất khỏi một cửa tiệm canh gác cẩn mật. Vậy chúng thật sự biến mất vào lúc nào?',
      steps: [
        { q: 'Không ai mang được đá quý ra ngoài. Vậy chúng ở đâu?', uses: ['noone', 'searched'], p: [
          'Hôm ấy ai ra cửa cũng bị khám kỹ, nên không ai lọt qua được với đá quý trong người. Cũng không ai lại gần phòng vẽ ngoài những người có liên quan.',
          'Nếu kẻ trộm không thể đem đá quý ra ngoài thì chúng vẫn nằm đâu đó trong phòng vẽ. Có điều người quản lý đã lục soát căn phòng từ trên xuống dưới, vậy kẻ trộm giấu chúng ở đâu?'
        ]},
        { q: 'Giấu ở đâu mà lục soát không ra?', uses: ['pigment', 'tubes'], p: [
          'Tấm tranh đã lên khá nhiều màu, vậy mà các tuýp sơn vẫn căng đầy một cách đáng ngờ, còn mấy vệt sơn trên bàn lại không phải do cọ quệt ra.',
          'Như vậy, kẻ trộm đã nhét đá quý vào các tuýp sơn để qua mặt người lục soát. Nhưng việc đó chỉ làm được sau khi mọi người đã chạy ra xem họa sĩ, mà khi ấy trong phòng không còn ai. Vậy kẻ trộm chuyển đá quý vào tuýp sơn bằng cách nào?'
        ]},
        { q: 'Không ai trong phòng, ai đã ra tay?', uses: ['drink', 'allergy', 'threads'], p: [
          'Người mẫu chỉ nhận ra họa sĩ từ phía sau, qua mái tóc vàng và dáng người thấp, còn cơn dị ứng thì làm mặt họa sĩ sưng đến không nhận ra.',
          'Vậy là có hai người, đội hai bộ tóc giả vàng giống hệt nhau. Một người lên cơn dị ứng ngoài phố để kéo mọi ánh mắt đi, còn người kia ở lại bên trong để cất giấu đồ trộm.'
        ]}
      ]
    },
    ending: { h: 'Sáng và tối', orig: 'Chiaroscuro', img: 'true',
      line: 'Một kẻ đóng thế đồng lõa, và những viên đá quý giấu trong tuýp sơn.',
      p: [
        'Người dẫn trò reo lên rằng có vẻ vị thám tử đại tài của chúng ta đã phá được bí ẩn, vậy ai đã lấy trộm đá quý khỏi căn phòng trống ấy?',
        'Thám tử trình bày rằng có hai họa sĩ. Họ đội tóc giả vàng giống nhau, dáng người như nhau, và cơn dị ứng làm mặt sưng phù nên không ai so được nét mặt. Họa sĩ thật chưa từng rời phòng vẽ mà nấp bên trong, còn kẻ đóng thế giả vờ ra ngoài và kéo hết sự chú ý theo mình.',
        'Khi phòng không còn ai, ông nhét đá quý vào tuýp sơn, để ai cũng tưởng chúng đã bị mang ra khỏi phòng. Sau đó ông thay bộ đồ cải trang giấu sẵn trong hộp giá vẽ, lẫn vào đám khách đang chờ mà ra về, rồi vài ngày sau mới quay lại lấy đồ nghề, mang theo cả số đá quý giấu bên trong.',
        'Vậy là thêm một câu đố của hội Red Herring khép lại đầy thú vị.'
      ]},
    alt: { h: 'Bộ trang sức mới của hoàng đế', orig: 'The Emperor\'s New Jewellery', img: 'alt', p: [
      'Nếu chọn <span class="clue">Bức tranh dang dở</span> và <span class="clue">Danh tính những người liên quan</span>, lời giải sẽ là: trên bức chân dung không thấy viên đá quý nào. Người mẫu, bảo vệ và người quản lý đều là đồng nghiệp lâu năm, vậy mà họ lại mất công mời một họa sĩ nước ngoài.',
      'Biết đâu đá quý chưa từng có trong phòng. Trước khi bắt đầu vẽ, ba người kia đã lấy chúng đi rồi cùng nhau làm như mọi thứ vẫn bình thường, còn người họa sĩ từ xa tới không hay biết gì, chỉ vẽ đúng những gì mình thấy.',
      'Để bức tranh, với bộ trang sức thiếu đá quý đáng ngờ, không thành bằng chứng, họ lừa họa sĩ uống thứ đồ uống có chất gây dị ứng. Rồi họ nói đá quý biến mất khỏi một căn phòng trống, để lại một câu đố không lời giải.'
    ]},
    clues: [
      { k: 'noone', vn: 'Không ai khác vào phòng', en: 'No One Else Entered', d: 'Từ lúc bắt đầu vẽ, ngoài họa sĩ, người quản lý, người mẫu và bảo vệ, không ai lại gần phòng vẽ. Vài khách đang chờ thì lần lượt ra về.' },
      { k: 'searched', vn: 'Khám xét khi ra vào', en: 'Searched Upon Entry and Exit', d: 'Trang sức gắn đá quý được mượn để phối với trang phục trong tranh quảng cáo. Từ lúc lấy ra khỏi két, ai rời tiệm cũng bị khám kỹ; lén mang đá quý ra ngoài là không thể.' },
      { k: 'painting', vn: 'Bức tranh dang dở', en: 'Unfinished Painting', d: 'Chân dung người mẫu còn dang dở: mới xong đường nét, màu dùng mạnh tay. Nhìn rõ bộ trang sức, nhưng đá quý chưa được vẽ vào.' },
      { k: 'employees', vn: 'Danh tính những người liên quan', en: 'Employee Identities', d: 'Theo Sổ tay vụ án: người quản lý, người mẫu và bảo vệ đều là nhân viên lâu năm của tiệm, còn họa sĩ là khách mời từ nước ngoài.' },
      { k: 'pigment', vn: 'Vệt sơn trên bàn', en: 'Traces of Pigment', d: 'Những mảng sơn khô quệt trên mặt bàn, nổi gồ lên và cứng khi chạm vào.' },
      { k: 'tubes', vn: 'Tuýp sơn căng phồng', en: 'Bulging Paint Tubes', d: 'Đồ nghề của họa sĩ. Các tuýp sơn căng phồng như còn đầy, nhưng sờ vào cứng lạ thường.' },
      { k: 'drink', vn: 'Họa sĩ đi mua nước', en: 'Drink-Buying Painter', d: 'Lời người mẫu: trong giờ nghỉ, cô thấy họa sĩ mua nước bên kia đường, nhấp một ngụm thì ngã xuống co giật. Tóc vàng óng, dáng nhỏ thó, không thể nhầm là ai khác.' },
      { k: 'allergy', vn: 'Họa sĩ bị dị ứng', en: 'Painter\'s Allergy', d: 'Hồ sơ bệnh án sau khi họa sĩ vào viện: không nguy hiểm tính mạng, nhưng sốc dị ứng nặng làm toàn thân sưng phù, phải nằm nghỉ ba ngày.' },
      { k: 'threads', vn: 'Những sợi chỉ vàng', en: 'Golden Threads', d: 'Vài sợi chỉ vàng tìm thấy dưới gầm giường, rối vào nhau, dài chừng hai mươi phân, hai đầu cắt gọn.' }
    ]
  },
  {
    id: 'the-gutter-wraith',
    code: 2012,
    title: 'Bóng ma dưới cống',
    orig: 'The Gutter Wraith',
    chain: 'Vụ lẻ',
    place: 'Cống ngầm · Meadow, phố Morgue',
    board: A + 'boards/board-2012.webp',
    lqip: A + 'boards/board-2012-lqip.webp',
    cloth: '#2a2333', foil: '#d0c6dc', accent: '#9a86b8',
    deck: 'Một người chết đuối trong chiếc thùng khô ráo, dưới lòng thành phố đầy lời đồn về quái vật.',
    brief: 'Từ sâu trong hệ thống cống ngầm vọng lên những tiếng gầm rợn người, và lời đồn về một sinh vật kỳ dị lan khắp Silvernia. Cái chết dưới cống là việc của một con quái vật chưa ai biết mặt, hay của một ác ý gần gũi hơn nhiều?',
    story: [
      { h: 'Tiếng gầm dưới lòng phố', p: [
        'Ở Meadow trên phố Morgue, một người bán hàng mặt mày thất thần lắp bắp rằng đúng là một thảm họa. Ông hỏi Thám tử có nghe tiếng gầm không, vì nó vừa bò lên từ dưới kênh, Bóng ma dưới cống đang đi tìm thịt người! Rồi ông xin cô, nếu quen ai biết trừ tà thì làm ơn chỉ giúp.',
        'Bóng ma dưới cống là cái gì, một loại oan hồn trong ống thoát nước à? Người bán hàng tưởng cô giễu mình. Theo ông, người sói đã thấm vào đâu, gặp Bóng ma dưới cống thì cũng chỉ biết run! Đó là thứ gớm ghiếc rình rập dưới lòng Silvernia, nhồi đầy bụng bằng linh hồn người sống. Một khi nó đã ngửi thấy hơi ai thì hết đường trốn, tường gạch dày nó cũng đi xuyên qua. Nó còn không giết ngay, mà bám theo từng bước, dồn người ta vào bóng tối, uống cạn nỗi sợ rồi mới ăn.',
        'Trước đây ông cũng coi mấy chuyện ấy là nhảm nhí, cho tới hôm nay, khi phải xuống kênh vì công việc và tận mắt thấy một người đàn ông ướt sũng, chết trong cái thùng bên bờ. Anh ta bị nhét vào đó, vậy mà trong thùng không có lấy một giọt nước!',
        'Không thể chỉ nghe kể mà đổ cho ma quỷ, nên Thám tử muốn xem hiện trường. Có điều cống ngầm như mê cung, cô hỏi ông dẫn đường được không. Quay lại chỗ đó ư, muốn chết thì cứ đi một mình! Thám tử bèn nói mình cũng biết đôi chút nghi thức huyền bí, vả lại như lời ông kể thì con ma đã ngửi thấy hơi ông rồi, muốn gỡ lời nguyền chỉ có cách trị tận gốc. Người bán hàng nghe vậy mới chịu dẫn đi, với điều kiện cô phải thề không để ông gặp chuyện gì.'
      ]},
      { h: 'Hang ổ dưới cống', p: [
        'Dưới ấy lại có người của một băng đảng. Thám tử còn đang tự hỏi chúng làm gì ở chỗ này thì người bán hàng đã chỉ tay vào kẻ xấu số bị bóng ma giết. Tay trùm nổi giận, vì ông ta dám dắt người ngoài xuống, lại còn là thám tử, trong khi chúng phải mất mấy tuần mới giữ được chỗ ẩn náu này. Hắn hỏi Thám tử định báo cảnh sát sao. Người của chúng chết thì chúng tự lo, còn chõ mũi vào thì chôn chung luôn.',
        'Thám tử đáp cô chỉ nhận việc về Bóng ma dưới cống, còn chúng buôn lậu thứ gì dưới này thì cô không quan tâm. Thám tử mà kiêm cả thầy trừ tà cơ à, tay trùm hừ một tiếng. Nhưng một gã đàn em nhát gan xin hắn cứ để cô xem, lỡ cái xác dính lời nguyền thì gã không dám đụng vào đâu. Gã đàn em trung thành cũng nói đỡ rằng thầy tu thì chẳng ai chịu nghe, Sở Cảnh sát với hiệp sĩ lại không gọi được, nên chỉ còn trông vào Thám tử, chứ không trừ được con ma thì chẳng còn mối nào dám xuống đây xem hàng. Tay trùm đành gật đầu, nhưng cô chỉ được làm mấy trò cúng bái của mình thôi, và hai gã đàn em phải canh chừng cô.',
        'Hóa ra băng đảng dùng cống ngầm làm kho giấu hàng lậu, một ý hay mà lại kín đáo. Thám tử quyết định xem thi thể trước, nắm chắc sự việc rồi mới tính cách báo cho Sở Cảnh sát.'
      ]},
      { h: 'Cái xác trong thùng hàng', p: [
        'Dòng chảy và mực nước ở đây đều ổn định, chẳng có gì khác các đoạn cống còn lại. Nước chỉ ngang gối, mỗi sáng mới dâng lên một chút, vừa đủ tràn qua bờ. <span class="clue" data-clue="water">Mực nước dâng.</span>',
        'Người chết là Simon, một tên trong băng, chết đứng kẹt trong một thùng hàng. Thùng không cài được từ bên trong, vậy mà phải hai người đàn ông cùng gồng sức mới cạy ra nổi. Lúc ấy Simon nắm chặt tay nắm phía trong, như cố tình chặn cửa nhốt mình lại. <span class="clue" data-clue="crate">Thùng hàng đóng kín.</span>',
        'Thùng thì khô ráo, nhưng quần áo người chết lại ướt sũng, da nhăn nheo như ngâm nước lâu, <span class="clue" data-clue="body">Thi thể sũng nước.</span> và quanh mũi miệng anh ta bám một lớp bọt trắng li ti, thoáng chút sắc hồng. <span class="clue" data-clue="foam">Bọt ở miệng và mũi.</span>',
        'Mép cửa thùng được quấn kín bằng những dải vải, dải nào cũng ướt đẫm, còn đáy thùng, vách trong và cả mặt hàng hóa đều in vệt nước. <span class="clue" data-clue="cloth">Dải vải ướt.</span>',
        'Lạ hơn nữa, trên chồng hàng có một hộp nến để mở, vài cây đang dựng đứng và rõ ràng đã được thắp, như thể được đốt ngay trong chiếc thùng đóng kín. <span class="clue" data-clue="candles">Nến đã thắp.</span>',
        'Thùng kín mít, chỉ có một lỗ thủng gần đáy, có lẽ do bị đánh rơi hay va đập. Lỗ không to hơn chiếc đồng hồ bỏ túi, nên chẳng lọt được bao nhiêu thứ. <span class="clue" data-clue="hole">Lỗ thủng dưới đáy.</span> Bản thân chiếc thùng đặt sát mép nước, ẩm nhưng nằm chắc trên nền đá, không hề xê dịch.',
        'Một bên thùng còn có khe nứt vừa đủ cho không khí lọt vào, và quanh khe dính một lớp nhầy mờ, sờ vào thấy dinh dính. <span class="clue" data-clue="residue">Vết keo dính.</span>',
        'Trong thùng toàn hàng lậu đủ loại, chẳng có gì lạ. Vậy những dải vải quanh cửa dùng để làm gì, để giảm tiếng động chăng?'
      ]},
      { h: 'Lời kể của băng đảng', p: [
        'Gã đàn em trung thành, Harry, bảo cần gì cứ hỏi, miễn đừng đụng tới hàng. Hôm nay tới lượt Simon đi nhận hàng. Bình thường họ đi theo cặp, nhưng Simon rất được việc, và sếp có lý do riêng nên cử anh ta đi một mình. Tới giờ hẹn mà không thấy Simon đâu, sếp dẫn Luke đi tìm, dặn Harry ở lại tiếp khách mua. Rồi bỗng nghe Luke la toáng lên, gã chạy tới, và khi cả bọn cạy cái thùng ra thì thấy Simon ở trong.',
        'Harry chưa tận mắt thấy bóng ma, trước giờ cũng chẳng để tâm tới lời đồn, nhưng giờ thì gã nghĩ chắc phải có thật. Simon khỏe nhất cả bọn, một người thì không thể dìm anh ta xuống nước, kéo lên rồi nhét vào thùng. Mà cũng không thể tự dưng ướt sũng như thế, vì dòng nước dưới này chỉ tới mắt cá. Sáng nào nước cũng dâng đều đặn như thủy triều, tràn qua bờ một chút, để lại mấy vũng trên nền đá, nhưng chẳng bao giờ quá đầu gối, nên đi giày da thường là đủ.',
        'Tới lượt tay trùm, hắn khen Thám tử quả là sắc sảo, nhanh tay, lại còn có tài trừ tà nữa. Thám tử nhận xét hắn bình tĩnh thật, trong khi có một con ma báo oán lởn vởn quanh đây. Run rẩy khóc lóc thì ích gì, hắn đáp, hắn từng gặp thứ còn tệ hơn ma quỷ. Vả lại hắn ham học hơn mấy đứa cục súc làm cho mình, chuyện ma không dọa nổi hắn. Có điều trông cô chẳng giống đang trừ tà mà giống đang phá một vụ giết người. Hắn đã cho xem xác, nhưng đừng hòng soi sổ sách hay đụng vào mấy cái thùng niêm phong, còn muốn hỏi gì nữa thì đi làm phiền người khác.',
        'Luke, gã nhát gan, thì than rằng cả bọn chỉ muốn kiếm chút tiền, sao lại rơi vào cơn ác mộng này. Simon trốn vào tận cái thùng sắt mà vẫn bị nó bắt, thế thì trừ tà còn ích gì? Thám tử hỏi sao gã biết Simon trốn vào thùng. Vì thùng chỉ khóa được từ bên ngoài, mà lúc ấy rõ ràng không khóa. Simon chắc sợ lắm, chết rồi tay vẫn ghì chặt cửa. Harry với Luke nhìn thấy thì đứng chết trân, nên chính sếp thò tay vào gỡ từng ngón tay Simon ra khỏi tay nắm.',
        'Nhưng thùng đóng kín, sao họ lại nghĩ Simon ở trong? Luke đáp sếp nhanh trí lắm, chính sếp nghĩ ra chuyện xem mấy cái thùng, thấy cái này kẹt cứng nên gọi gã tới giúp. Gã cũng không mở nổi, đành gào gọi Harry.',
        'Người bán hàng thì thề mình lại vừa nghe tiếng gầm, trong khi Thám tử chỉ nghe tiếng nước chảy. Nhưng trưa nay rõ ràng có mà, ông cãi, lúc ông tới lấy hàng và cả bọn đang đi tìm Simon. Tiếng ầm ì trầm đục ấy vọng ra từ sâu trong lòng cống, mà các nhánh đường hầm chằng chịt khiến không ai đoán được nó từ đâu tới. Đó là tiếng bóng ma tru, ông nói cấm có sai. <span class="clue" data-clue="growls">Tiếng gầm quái dị.</span>',
        'Manh mối đã có, và đến lúc ghép chúng lại để tìm ra sự thật về Bóng ma dưới cống.'
      ]}
    ],
    deduction: {
      intro: 'Nạn nhân có thật sự chết dưới tay Bóng ma dưới cống? Nếu không, anh ta chết vì đâu?',
      steps: [
        { q: 'Simon chết vì đâu?', uses: ['body', 'foam'], p: [
          'Người ướt sũng, da ngấm nước, bọt trắng mịn ở mũi và miệng. Anh ta không bị ai cướp mất linh hồn, mà đó là những dấu hiệu điển hình của chết đuối.',
          'Nhưng thùng hàng nằm trên mực nước, bên trong lại khô ráo, vậy làm sao anh ta chết đuối được?'
        ]},
        { q: 'Nước từ đâu vào thùng?', uses: ['cloth'], p: [
          'Vệt nước khắp vách thùng cho thấy chiếc thùng từng ngập tới miệng, và Simon chết đuối ngay trong chiếc hộp kín ấy. Còn những dải vải quanh cửa thì ngấm nước rồi nở ra, chèn chặt cánh cửa.',
          'Vấn đề là làm cách nào đẩy được ngần ấy nước vào trong.'
        ]},
        { q: 'Làm sao nước ngập được chiếc thùng?', uses: ['hole', 'candles', 'water'], p: [
          'Nước cống dâng lên mỗi sáng, vừa đủ ngập lỗ thủng dưới đáy, và lỗ tuy hẹp nhưng chất lỏng vẫn chảy qua được. Trong khi đó, nến cháy trong không gian kín sẽ đốt hết dưỡng khí, khiến áp suất bên trong tụt mạnh.',
          'Vì áp suất trong thùng thấp đi, nước dâng ngoài kia bị hút qua lỗ đáy và tràn ngập thùng. Vậy sao lúc mở ra, thùng lại khô?'
        ]},
        { q: 'Vì sao thùng khô khi được mở ra?', uses: ['residue'], p: [
          'Quanh đường nứt bên ngoài thùng còn lớp keo nhầy. Hung thủ đã dán băng keo cho thùng kín hơi, đợi nạn nhân chết đuối thì bóc đi để áp suất cân bằng, nước theo đó rút hết qua lỗ đáy. Vì vậy, người đầu tiên chạy tới chiếc thùng sau khi sự việc xảy ra là người duy nhất có thể bóc lớp băng keo.',
          'Tư thế đứng thẳng và đôi tay nắm chặt cửa chỉ là dàn dựng, và chỉ làm được vì nạn nhân đã bị đánh thuốc mê. Kẻ ấy phải thông thuộc hang ổ này, có thể đánh thuốc mà không bị ngờ vực, lại ở đúng chỗ để bóc băng keo mà không ai hay.'
        ]}
      ]
    },
    ending: { h: 'Kẻ đội lốt quái vật', orig: 'Man Posing As Monster', img: 'true',
      line: 'Một vụ giết người ghê rợn dưới cống ngầm, khuất sau những lời đồn thì thầm về con quái vật rình rập.',
      p: [
        'Tay trùm băng đảng lợi dụng nỗi hoảng loạn quanh “Bóng ma dưới cống” để dựng nên một vụ giết người rùng rợn, nhuốm màu ma quái. Vì đàn em tin hắn tuyệt đối, hắn đánh thuốc mê được Simon rồi dựng anh ta đứng thẳng trong thùng hàng.',
        'Hắn thắp nến trong thùng để hạ áp suất, nên sáng ra, nước cống dâng lên bị hút vào thùng, ngập qua miệng mũi nạn nhân cho tới khi anh ta chết đuối. Sau đó, nhân danh dẫn người đi tìm, hắn quay lại bóc lớp băng keo trên vết nứt cho áp suất cân bằng. Nước lặng lẽ rút về cống, để lại câu đố không lời giải về một người chết đuối trên cạn.',
        'Kẻ giết người chính là tay trùm, nhưng vì sao hắn lại giết người của mình? Giờ chưa phải lúc vạch mặt hắn, nên Thám tử cần một kế để câu giờ.'
      ]},
    after: [
      { h: 'Chỗ làm phép', p: [
        'Thám tử nói với cả bọn rằng nhiều năm trước Silvernia từng có một bóng ma như thế, chỉ khác tên gọi, và sách cũ có ghi một nghi thức trừ được nó. Có điều hơi của con ma đã ám vào mọi người ở đây, nên ai cũng phải đi theo cô để thanh tẩy, bằng không lời nguyền sẽ còn mãi.',
        'Tay trùm kêu phiền phức, bảo cứ dẫn mấy đứa kia đi, hắn ở lại canh hàng. Đàn em can ngay, vì một mình ở dưới này là tự chuốc họa, mà hàng để đó nãy giờ có mọc chân chạy đâu! Mạng quý hơn của, có mất thứ gì thì Harry thề sẽ làm gấp đôi để lấy lại, còn lỡ hắn mang con ma về theo thì cả bọn cũng toi. Nghe thế, tay trùm đành chịu, để xem Thám tử có phép thuật gì.',
        'Cả bọn ra khỏi đường cống tối tăm, đi qua những con hẻm ngoằn ngoèo tới chỗ hẹn. Làm phép ở đây ư? Tay trùm nhìn quanh, thấy chẳng có gì ghê gớm. Đúng lúc ấy cảnh sát mai phục từ bốn phía ập ra, quật ngã và còng tay từng đứa trước khi chúng kịp trở tay.',
        'Tay trùm kêu oan, bảo hắn chỉ đùa với Thám tử thôi, làm sao bắt hắn vì chuyện đó được. Viên cảnh sát tuần tra hỏi lại, buôn lậu nửa số hàng của khu này mà tưởng Sở Cảnh sát không biết sao? Họ đã theo băng này mấy tuần, chỉ chờ xem chúng giấu hàng ở đâu. Rồi anh quay sang hỏi Thám tử làm gì với đám này.'
      ]},
      { h: 'Lời thú nhận của tay trùm', p: [
        'Thám tử đáp kho hàng nằm dưới cống, còn cô thì đang tìm kẻ giết Simon, và hắn đứng ngay đây. Tay trùm gào lên, thách cô giải thích chuyện cái thùng, người phàm nào làm nổi việc ấy!',
        'Chiếc thùng được bịt kín, nên một cây nến thắp bên trong là đủ để áp suất tụt xuống. Nước dâng ngoài kia bị hút vào qua lỗ đáy, ngập quá miệng mũi và dìm chết người đàn ông tội nghiệp. Nhưng muốn đổ cho bóng ma thì phải rút cạn nước trước khi có người tìm thấy xác, nghĩa là phải bóc băng keo ở khe nứt ngay khi có dịp, mà kẻ chạy tới xem thùng đầu tiên chính là hắn. Tay trùm cười, thế mà gọi là bằng chứng à? Hắn lo cho hàng của mình, tất nhiên phải xem thùng trước!',
        'Nhưng còn nhiều nữa. Muốn bày trò này phải đánh thuốc mê Simon rồi dựng anh ta đứng trong thùng, mà Simon chỉ chịu uống ly rượu do người mình tin tuyệt đối đưa cho, như chính sếp của anh ta. Muốn hiểu chuyện áp suất thì phải có học, mà cả băng chỉ mình hắn như thế. Còn bằng chứng quyết định là thứ khác. Từ lúc tìm thấy xác, hắn chưa được ở một mình giây nào, nên dải băng keo vừa bóc hẳn vẫn còn trên người hắn. Mà hắn cũng biết rõ, nếu nhét nó vào cái thùng gần đó thì trên đấy cũng chỉ có dấu tay của hắn.',
        'Tay trùm chửi mình ngu, đã để cô nhúng mũi vào, và rốt cuộc lại chính Simon hạ được hắn! Thám tử hỏi sao phải giết người giỏi nhất của mình, có phải vì anh ta biết bí mật gì, và đoán chuyện này liên quan tới thứ thuốc hắn đã dùng để đánh mê Simon. Tay trùm nhận rằng Simon bắt gặp hắn giấu ma túy trong đống hàng ăn cắp mà không chịu ngậm miệng, nên hắn hết cách. Viên cảnh sát khinh bỉ ra mặt, sai người giải hắn về Sở.',
        'Riêng phần giải thích vừa rồi thì viên cảnh sát chẳng hiểu gì, nên Thám tử phải kể lại từ đầu, từ lời đồn bóng ma tới mưu kế của tay trùm. Anh nói ở Sở người ta bàn chuyện ấy mấy tuần nay rồi. Lính mới sợ tới mức không dám xuống cống tuần tra, người thì thiếu, nên mãi chưa tìm ra kho hàng, vậy mà bịa ra một “chỗ làm phép” để lùa cả bọn vào tay cảnh sát thì hay quá! Thám tử đáp có gì đâu, cô chỉ để nỗi sợ và lương tâm cắn rứt của chúng làm thay phần mình.',
        'Anh bảo cô đừng khiêm tốn, tiền thưởng sẽ được chuyển ngay. Chỉ còn một điều anh băn khoăn, là sao chuyện Bóng ma dưới cống lại lan nhanh đến thế. Vụ này phá rồi, người ta vẫn sẽ thề là có quái vật dưới cống. Hay là có kẻ cố tình đổ thêm dầu vào lửa?'
      ]}
    ],
    alt: { h: 'Bóng ma dưới cống', orig: 'Gutter Wraith', img: 'alt', p: [
      'Nếu chọn <span class="clue">Tiếng gầm quái dị</span> và <span class="clue">Thùng hàng đóng kín</span>, lời giải sẽ là: Simon đã dồn hết sức giữ chặt nắp thùng, như đang chặn một cơn ác mộng sống. Một chiếc thùng đóng chặt, không lối vào cũng chẳng lối ra, vậy mà Simon chết trong đó, nên ngoài tà thuật ra thì không có lời giải thích nào khác.',
      'Theo hướng này, Bóng ma dưới cống không phải chuyện kể trong quán rượu, nó có thật. Đang một mình đi nhận hàng, nạn nhân chạm trán con quái vật và cuống cuồng trốn vào thùng. Nhưng nó đi xuyên qua lớp thùng chắc chắn, chỉ để lại một cái xác lạnh bị rút cạn linh hồn.',
      'Khi Thám tử tuyên bố Simon chết vì Bóng ma dưới cống, người bán hàng ngơ ngác, vì tưởng cô tới trừ tà chứ đâu phải tuyên bố. Tay trùm thì nổi khùng, hứa đuổi quỷ mà giờ lại đi giảng đạo, định giỡn mặt hắn à? Thám tử bảo cứ bình tĩnh, loại ma này luôn có thói quen riêng. Nó gầm từ sâu trong lòng cống, nhờ thế mà lần ra được ổ của nó, nên cô sẽ ở lại đây để dò theo.',
      'Nghe nói nó còn quay lại, người bán hàng bỏ chạy mất. Tay trùm khen câu chuyện cổ tích hay đấy, nhưng Thám tử chưa hiểu cách làm ăn ở dưới này, rồi ra lệnh cho đàn em bắt cô, và chỉ một loáng sau, ba gã đã bị cô hạ đo ván. Cô còn đang tính xem nên xử trí bọn này và đống manh mối về bóng ma thế nào thì có tiếng giày dồn dập trong đường hầm. Một toán cảnh sát kéo tới, còng tay cả ba rồi kiểm đếm mấy thùng hàng lậu. Họ theo dõi băng này mấy tuần mà không lần ra chỗ bán hàng ăn cắp, cho tới vừa rồi, khi thấy một gã lấm lét chui lên từ nắp cống và còng tay lại thì hắn khai ngay mình là khách mua. Chỉ có điều, một viên cảnh sát hỏi, cơn gió nào đưa Thám tử tới chốn bùn lầy này?'
    ]},
    clues: [
      { k: 'body', vn: 'Thi thể sũng nước', en: 'Soaked Body', d: 'Người chết đứng thẳng trong một thùng hàng khô ráo, nhưng quần áo ướt sũng, da nhăn vì ngâm nước lâu.' },
      { k: 'foam', vn: 'Bọt ở miệng và mũi', en: 'Foam at the Mouth and Nose', d: 'Quanh miệng và mũi nạn nhân có lớp bọt mịn li ti, màu trắng, thoáng chút đỏ.' },
      { k: 'growls', vn: 'Tiếng gầm quái dị', en: 'Monstrous Growls', d: 'Những tiếng gầm trầm đục vọng lên từ sâu trong cống, các nhánh đường hầm che mất hướng phát ra. Nghe như tiếng gào khát máu của Bóng ma dưới cống đang lảng vảng trong bóng tối.' },
      { k: 'crate', vn: 'Thùng hàng đóng kín', en: 'Sealed Crate', d: 'Thùng hàng chứa xác không cài được từ bên trong, nhưng phải hai người đàn ông cùng gồng sức mới mở ra. Người chết nắm chặt tay nắm phía trong, như cố tình tự chặn cửa.' },
      { k: 'cloth', vn: 'Dải vải ướt', en: 'Wet Cloth Strips', d: 'Mép cửa thùng quấn những dải vải, tất cả đều ướt đẫm. Đáy thùng, vách trong và mặt hàng hóa có nhiều vệt nước.' },
      { k: 'hole', vn: 'Lỗ thủng dưới đáy', en: 'Hole at the Base', d: 'Thùng kín mít, chỉ có một lỗ thủng ở đáy, có lẽ do va đập. Lỗ không to hơn chiếc đồng hồ bỏ túi, chẳng lọt được bao nhiêu thứ.' },
      { k: 'candles', vn: 'Nến đã thắp', en: 'Used Candles', d: 'Một hộp mở trên chồng hàng, đựng đủ loại nến. Vài cây đang dựng đứng, rõ ràng đã được thắp.' },
      { k: 'water', vn: 'Mực nước dâng', en: 'Rising Water', d: 'Nước ở đoạn cống này ổn định, chừng ngang gối. Chỉ buổi sáng mới dâng lên, vừa đủ tràn qua bờ.' },
      { k: 'residue', vn: 'Vết keo dính', en: 'Tacky Residue', d: 'Một bên thùng có khe nứt vừa đủ cho không khí lọt vào. Quanh khe dính một lớp nhầy mờ, hơi dính tay.' }
    ]
  },
  {
    id: 'the-perfect-blend',
    code: 2013,
    title: 'Pha trộn hoàn hảo',
    orig: 'The Perfect Blend',
    chain: 'Vụ lẻ',
    place: 'Felix · Phố Morgue',
    board: A + 'boards/board-2013.webp',
    lqip: A + 'boards/board-2013-lqip.webp',
    cloth: '#1f3427', foil: '#e0d2b0', accent: '#9cbf6e',
    deck: 'Ba cốc espresso, hai phần kem, và một vị khách nổi giận vì được cho thêm.',
    brief: 'Ba cốc Cylinder Espresso, hai phần kem Sweet Repose. Kem và cà phê, một sự kết hợp đơn giản. Vậy vì sao một vị khách lại nổi trận lôi đình khi được cho nhiều hơn số tiền mình trả?',
    story: [
      { h: 'Vị khách khó hiểu', p: [
        'Ở Felix trên phố Morgue, một viên cảnh sát hiếu kỳ đang đứng gãi đầu trước tiệm kem Gelato & Chill, lẩm bẩm rằng phải anh thì anh đã nhảy cẫng lên vì vui rồi, sao người ta lại làm ầm lên chứ. Thám tử hỏi có chuyện gì sao. Cũng không hẳn, chỉ là có một vị khách khiến họ không tài nào hiểu nổi.',
        'Cô bán kem kể cho Thám tử nghe. Giả sử mình mê kem, vài ngày lại ghé mua một lần, rồi được tiệm quen mặt tặng thêm một phần, thì phải vui chứ? Vậy mà có một ông khách lạ lắm, thỉnh thoảng lại tới, tay cầm ba cốc cà phê, mua hai hộp kem Sweet Repose. Hiếm ai ăn một lúc nhiều đến thế, nên cô nghĩ ông mê đồ ngọt và lần vừa rồi tặng thêm một phần thật đầy, ai ngờ ông nổi trận lôi đình. <span class="clue" data-clue="angry">Vị khách nổi giận.</span>',
        'Viên cảnh sát phải ra mặt mới dàn xếp được, mà lúc ấy ông khách đang bốc hỏa, chẳng hỏi han gì được, nên càng nghĩ lại càng thấy vô lý. Anh biết lời nhờ này hơi kỳ, nhưng vẫn mong Thám tử giúp, cứ coi như giải trí! Lát nữa anh đi tuần ở ngã tư phía đông, cần gì cứ ra đó tìm.'
      ]},
      { h: 'Hỏi quanh khu phố', p: [
        'Ba cốc cà phê và hai hộp kem đúng là một sự kết hợp lạ đời, nên Thám tử hỏi cô bán kem trước, xem có khách nào khác cũng mua hai hộp Sweet Repose một lần không. Hiếm lắm, cô đáp, ăn chừng ấy một mình thì đau bụng mất, trừ khi chia với ai. Mà thời tiết này nếu không có máy Glacies Reactor thì chừng mười lăm phút là kem chảy thành nước. Ngoài ba cốc Cylinder Espresso, cô không thấy ông mang gì khác, vì tay nào cầm thêm cho nổi. Lúc nổi giận, ông nói rất rõ là đừng bao giờ đổi lượng kem, cứ đúng phần như mọi khi, không hơn không kém một thìa. Cô chỉ có ý tốt thôi mà…',
        'Ở ngã tư phía đông, viên cảnh sát tả ông khách là người đứng tuổi, tính tình điềm đạm. Suốt thời gian đi tuần ở đây, đây mới là lần thứ hai anh thấy ông nổi nóng. Lần đầu là khi mấy đứa trẻ trong xóm bắt nạt con trai ông. Thằng bé hơi chậm, gần mười tuổi rồi mà vẫn còn mút ngón tay. <span class="clue" data-clue="son">Con trai vị khách.</span> Nghe như chậm phát triển, Thám tử nghĩ, rồi hỏi thêm và được biết nhà hai cha con ở dãy nhà liền kề phía đông, ngay trên con phố này.',
        'Trước khi tới đó, cô ghé Voicepipe Café, nơi chuyên đựng cà phê trong đồ thủy tinh phòng thí nghiệm. Cô pha chế Ginkgo hứa chắc chúng chưa từng đụng tới hóa chất, cứ uống thoải mái! Nghe hỏi tới vị khách hay mua ba cốc mang đi, Ginkgo nhận ra ngay, vì cô bạn bên Gelato & Chill nhắc ông suốt. Cứ vài hôm ông lại ghé, lần nào cũng ba cốc Cylinder Espresso, không bao giờ ngồi lại hay gọi món khác. <span class="clue" data-clue="purchases">Đơn hàng kỳ lạ.</span>',
        'Còn vì sao cứ phải ba cốc ấy thì Ginkgo chịu. Flask Drip Coffee của quán cũng hạt ấy, rang y như thế, vị giống tới giọt cuối cùng, mà ba cốc Cylinder Espresso thì vừa bằng một bình. Cô còn khuyên ông đổi sang bình cho rẻ, mang đi cũng dễ hơn nhiều, nhưng ông nhất định không nghe. <span class="clue" data-clue="espresso">Espresso ống đong.</span>'
      ]},
      { h: 'Những thứ bị vứt đi', p: [
        'Trong đống rác bên dãy nhà liền kề có cốc cà phê hình trụ và hộp kem, hẳn là của ông khách kỳ quặc. Cốc khắc rõ vạch đo thể tích, và nhìn theo vạch thì hai cốc cạn sạch, cốc thứ ba còn đúng một phần ba. <span class="clue" data-clue="leftover">Cà phê còn thừa.</span>',
        'Hai hộp kem cũng hết nhẵn, nhưng dưới đáy, lẫn trong phần kem chảy, còn mấy vệt nước nâu ngửi ra mùi cà phê. <span class="clue" data-clue="stains">Vết bẩn trong hộp kem.</span>',
        'Ông còn vứt cả đống giẻ và vải bố vụn, mảnh nào cũng dính những vệt xanh thẫm. Thoạt nhìn thì tưởng thuốc nhuộm, nhưng mùi lại ngọt, chẳng hắc như thuốc nhuộm vải. <span class="clue" data-clue="rubbish">Rác màu xanh thẫm.</span>',
        'Chừng ấy manh mối là đủ để bắt đầu ghép chúng lại.'
      ]}
    ],
    deduction: {
      intro: 'Thói quen mua hàng của người đàn ông này đúng là kỳ lạ. Vậy ông mua kem và cà phê để làm gì?',
      steps: [
        { q: 'Đơn hàng có gì vô lý?', uses: ['purchases'], p: [
          'Nếu ông mua ba cốc Cylinder Espresso và hai phần kem để tự mình dùng, thì đơn hàng này chẳng hợp lý chút nào.',
          'Vô lý ở chỗ nào?'
        ]},
        { q: 'Vì sao lại là Cylinder Espresso?', uses: ['espresso'], p: [
          'Một bình Flask Drip Coffee tiện hơn nhiều so với ba chiếc cốc cồng kềnh. Ông vẫn nhất quyết chọn Cylinder Espresso thì hẳn phải vì một mục đích rất cụ thể.',
          'Mục đích đó là gì?'
        ]},
        { q: 'Ông cần những chiếc cốc ấy để làm gì?', uses: ['leftover'], p: [
          'Ông dựa vào vạch đo trên cốc. Ông chỉ cần đúng hai cốc và hai phần ba cốc cà phê, mà một bình thường thì không đong được tỉ lệ chính xác như thế.',
          'Vì sao ông lại khắt khe với lượng cà phê đến vậy? Manh mối cho biết cà phê được dùng vào việc gì là…'
        ]},
        { q: 'Cà phê được dùng vào việc gì?', uses: ['stains', 'rubbish'], p: [
          'Trong hộp kem còn vết cà phê, tức là ông đã đổ thẳng espresso vào kem. Màu xanh lục của kem pha với màu nâu của cà phê thành thứ nước xanh thẫm, đúng màu đã nhuộm lên giẻ và vải bố. Vậy ông pha ra hỗn hợp ấy không phải để ăn, mà để vẽ.',
          'Nhưng màu vẽ thì mua ở đâu cũng có, sao phải nhọc công đến thế?'
        ]},
        { q: 'Sao không dùng màu vẽ bình thường?', uses: ['son'], p: [
          'Người vẽ không phải người cha, mà là cậu con trai. Với tật hay ngậm ngón tay, sơn dầu hay màu nước thông thường chẳng mấy chốc sẽ làm cậu bé ngộ độc, nên người cha pha màu từ kem và cà phê cho con vẽ.',
          'Điều đó giúp giải thích vì sao…'
        ]},
        { q: 'Vì sao ông nổi giận?', uses: ['angry'], p: [
          'Chỉ vì một muỗng kem tặng thêm mà ông nổi trận lôi đình, đòi phần kem phải đúng từng chút.',
          'Bởi hai hộp kem với đúng hai cốc và hai phần ba cốc cà phê mới ra được sắc xanh rừng mà cậu bé yêu thích.'
        ]}
      ]
    },
    ending: { h: 'Sắc màu hoàn hảo', orig: 'A Perfect Hue', img: 'true',
      line: 'Kem mát lạnh và espresso đậm đặc, lặng lẽ hóa thành một tác phẩm nghệ thuật không ai hay biết.',
      p: [
        'Một người dân trong vùng chăm sóc cậu con trai chậm phát triển. Cậu bé mê vẽ nhưng lại hay mút ngón tay, nên màu vẽ bán ngoài tiệm có thể khiến cậu ngộ độc.',
        'Để con được vẽ an toàn, người cha thường xuyên mua kem Sweet Repose và Cylinder Espresso, pha theo một tỉ lệ nghiêm ngặt để ra thứ màu xanh rừng không độc hại.',
        'Người bán ở Gelato & Chill không hề biết chuyện, chỉ vì tốt bụng mà cho ông thêm thật nhiều kem. Phần kem dư làm lệch màu, khiến cậu bé buồn bực, và vì thế người cha nổi giận.',
        'Khi Thám tử quay lại, viên cảnh sát và cô bán kem đã chờ sẵn. Cô nói ông ấy giận vì màu bị hỏng. Cô bán kem ngẩn ra, vì kem thì màu nào chẳng có, nhưng để ăn chứ ai để ý màu, mà thêm một phần thì màu kem có đổi đâu! Không phải màu kem, Thám tử giải thích, mà là màu ông có được khi trộn kem với cà phê. Ông mua về không phải để ăn mà để pha màu xanh thẫm cho con trai vẽ.',
        'Viên cảnh sát chợt nhớ thằng bé đúng là mê vẽ, anh từng thấy nó ôm giá vẽ đi ngang. Nhưng sao không dùng màu vẽ hẳn hoi? Vì cậu bé hay mút ngón tay, màu thường sẽ làm cậu ngộ độc, còn hai hộp kem với đúng hai cốc và hai phần ba cốc cà phê thì vừa an toàn vừa ra sắc xanh rừng cậu thích. Họa sĩ nào cũng có bảng màu ưa thích của mình, cậu bé cũng thế, mà trẻ như cậu lại rất nhạy cảm, màu chỉ lệch một chút cũng đủ làm cậu khó chịu.',
        'Cô bán kem thở dài, bảo nuôi một đứa trẻ như thế hẳn vất vả lắm, và từ nay cô sẽ bán cho ông đúng phần, không sai một giọt. Viên cảnh sát thì nhẹ cả người vì cuối cùng cũng biết được sự thật.'
      ]},
    alt: { h: 'Khẩu vị khắt khe', orig: 'A Precise Palate', img: 'alt', p: [
      'Nếu chọn <span class="clue">Vết bẩn trong hộp kem</span> và <span class="clue">Vị khách nổi giận</span>, lời giải sẽ là: vết cà phê trong hộp cho thấy ông đổ Cylinder Espresso vào kem.',
      'Ông là người có sở thích riêng, coi hai phần kem với hai cốc và hai phần ba cốc espresso là sự kết hợp lý tưởng, nên khi người bán ở Gelato & Chill cho thêm kem, hương vị tinh tế ấy bị phá hỏng và ông nổi giận.',
      'Chỉ có thế thôi à? Cô bán kem lắc đầu, đổ cà phê vào kem mà ăn, người đâu lạ vậy. Viên cảnh sát thấy có chỗ nào đó chưa ổn mà không nói ra được. Thôi thì, cô bảo, Silvernia rộng thế này chắc còn khối người khẩu vị lạ hơn, dù sao cô cũng sẽ không đổi phần kem của ông nữa.'
    ]},
    clues: [
      { k: 'purchases', vn: 'Đơn hàng kỳ lạ', en: 'Particular Purchases', d: 'Cứ vài hôm vị khách lại ghé mua ba cốc Cylinder Espresso mang đi. Ông không bao giờ uống tại quán, và lần nào cũng gọi y như thế.' },
      { k: 'espresso', vn: 'Espresso ống đong', en: 'Cylinder Espressos', d: 'Ba cốc Cylinder Espresso bằng một bình Flask Drip Coffee cả về lượng lẫn vị. Bình kia rẻ hơn, mang đi cũng dễ hơn nhiều.' },
      { k: 'leftover', vn: 'Cà phê còn thừa', en: 'Leftover Coffee', d: 'Mấy chiếc cốc cà phê vị khách vừa vứt, khắc rõ vạch đo thể tích. Hai cốc đã cạn sạch, cốc thứ ba còn đúng một phần ba.' },
      { k: 'stains', vn: 'Vết bẩn trong hộp kem', en: 'Stains on the Ice Cream Tub', d: 'Hai hộp kem vị khách vừa vứt, vét sạch, chỉ còn vệt kem tan và chút cà phê dưới đáy mỗi hộp.' },
      { k: 'rubbish', vn: 'Rác màu xanh thẫm', en: 'Dark Green Rubbish', d: 'Cạnh đống hộp, ông còn vứt mấy mảnh giẻ và vụn vải bố, dính những vệt xanh thẫm và thoảng mùi ngọt rõ rệt.' },
      { k: 'angry', vn: 'Vị khách nổi giận', en: 'Angry Customer', d: 'Mua cà phê xong, ông luôn mua kem. Có lần người bán ở Gelato & Chill tặng thêm một phần thật đầy, kết quả là ông nổi trận lôi đình.' },
      { k: 'son', vn: 'Con trai vị khách', en: 'Customer\'s Son', d: 'Viên cảnh sát hòa giải giữa vị khách và Gelato & Chill đã nói chuyện với gia đình ông, xác nhận ông có một cậu con trai chậm phát triển, có tật hay mút ngón tay.' }
    ]
  },
  {
    id: 'kith-kin-and-craftsmanship',
    code: 2014,
    title: 'Máu mủ và tay nghề',
    orig: 'Kith, Kin, and Craftsmanship',
    chain: 'Vụ lẻ',
    place: 'Riverside · Phố Morgue',
    board: A + 'boards/board-2014.webp',
    lqip: A + 'boards/board-2014-lqip.webp',
    cloth: '#4a1f26', foil: '#e6c7a4', accent: '#c9705a',
    deck: 'Một người cha, một người con, một trận cãi vã, rồi một cái chết tưởng như tự nhiên.',
    brief: 'Một người cha và con trai cãi nhau nảy lửa, rồi người cha đột ngột qua đời. Cái chết trông như một cơn đau tim. Đằng sau nó là sự thật gì?',
    story: [
      { h: 'Lời nhờ vả gấp gáp', p: [
        'Ở Riverside trên phố Morgue, một viên cảnh sát hớt hải chặn Thám tử lại, mừng vì mình không nhìn nhầm người, và xin cô ghé giúp một lát. Rồi anh hạ giọng dặn chuyện này đừng nói ra ngoài, vì trong nhà này vừa có người chết.',
        'Chủ nhà là hai cha con, dòng dõi quý tộc làm nghề chế tác Silverium. Sáng nay người con, Albert, tới báo cha mình là ông Ernest đột ngột qua đời, nói là đau tim, có lẽ mất từ đêm qua. Linh tính mách anh còn có gì đó, nhưng anh không tìm ra bằng chứng nào để nghi ngờ, nên đang khó xử, chưa muốn khép hồ sơ. Thám tử bảo khi lý lẽ không giải thích nổi sự việc thì linh tính cũng là một công cụ quan trọng. Anh cười, cô lúc nào cũng đúng, rồi dẫn cô vào.',
        'Bên trong, Albert đang sốt ruột hỏi viên cảnh sát tìm ra gì chưa, giục nhanh lên giùm, đâu thể cứ để xác cha mình nằm đó mãi… Nói tới đó anh ta mới thấy có người lạ, và khựng lại hỏi đây là ai.'
      ]},
      { h: 'Hai cha con', p: [
        'Margo, người hầu gái, sẵn lòng giúp. Từ khi bà chủ mất, trong nhà chỉ còn ông Ernest, cậu Albert và cô. Ông Ernest vốn không chịu nổi tiếng ồn của trẻ con, còn cậu Albert thì chưa từng lấy vợ, cũng chẳng muốn có con. Thám tử hỏi chăm lo cho hai người đàn ông hẳn mệt lắm. Không đâu, Margo đáp, cả hai luôn tử tế với cô, chỉ tiếc là hai cha con chẳng mấy khi hòa thuận, chuyện làm ăn của gia đình cũng hay bất đồng. Nói tới đây cô xin lỗi, vì phận người làm không tiện nói thêm.',
        'Đêm qua khoảng chín giờ, ông Ernest bỗng bảo cô gọi Albert vào phòng làm việc. Hai người nói chuyện khá lâu, tới chừng mười giờ thì to tiếng. Hình như có lúc ông Ernest đánh con, mà cũng có thể ngược lại… dù Albert xưa nay chưa từng lớn tiếng với cha như thế, nói gì tới động tay. Thám tử hỏi vậy là không loại trừ được chuyện Albert đánh cha mình? Margo thừa nhận đúng là không, vì cô nghe rõ ông Ernest hít mạnh một hơi, như vừa bị đánh bất ngờ. Rồi họ gay gắt thêm mấy câu nữa, và ông Ernest đuổi Albert ra ngoài. <span class="clue" data-clue="quarrel">Albert cãi nhau với người chết.</span>',
        'Tim ông Ernest vốn yếu, mỗi lần giận phải lâu lắm mới nguôi, nên cô không thấy gì khác mọi khi và để ông một mình cho bình tâm lại. Chừng mười phút sau, cô quay lại định dọn phòng thì từ ngoài cửa đã nghe ông ngủ rồi, ngáy khá to, từng quãng một, kèm những tiếng rên trầm đục. <span class="clue" data-clue="snoring">Tiếng ngáy đêm qua.</span> Thám tử nhận xét đó là dấu hiệu của huyết áp cao và bệnh mạch vành, và Margo gật đầu, đúng là thế. Vì không muốn đánh thức ông, cô đi ngủ, tới sáng nay vào dọn phòng thì ông đã mất, người lạnh và cứng lại. <span class="clue" data-clue="rigor">Xác cứng lúc sáng.</span>',
        'Albert thì chẳng có gì nhiều để kể. Nghe Thám tử tới giúp điều tra, anh ta mỉa rằng hẳn anh cảnh sát kia không tìm ra gì, nghe nói là lính mới, mà lính cũ chắc cũng chẳng hơn. Theo anh ta, ông già lên cơn đau tim, thế thôi. Đêm qua chừng mười giờ hai cha con cãi nhau, anh ta bị đuổi ra, và chắc ông còn đau lòng vì chuyện đó nên… mà thôi. Sau đó anh ta không quay lại phòng làm việc, Margo làm chứng được. Hai cha con không hợp nhau, nhưng vẫn là người một nhà, nên xin cho anh ta được yên mà chịu tang.',
        'Viên cảnh sát trấn an rằng hiện trường gần như vẫn nguyên như lúc phát hiện, Thám tử cứ thong thả.'
      ]},
      { h: 'Phòng làm việc', p: [
        'Trong phòng làm việc, thứ đầu tiên khiến cô dừng lại là mấy vết máu bên cửa sổ. Không nhiều, nhưng rõ ràng là máu bắn, và may mà Margo chưa lau sạch. <span class="clue" data-clue="blood">Vệt máu bên cửa sổ.</span>',
        'Trên bàn, ngay trước mặt người chết, thuốc trợ tim vương vãi như thể ông đã cố tự cứu mình mà không kịp. Đó là nitroglycerin, loại thuốc thường dùng cho người bệnh tim. Nhưng nếu tim suy vì mất máu do một vết thương thì huyết áp lại thường tụt xuống. <span class="clue" data-clue="pills">Thuốc vương trên bàn.</span>',
        'Ống cắm bút của ông lại nằm ở tận đầu bàn bên kia, muốn lấy thì phải với người ra. Trong đó có một con dao rọc giấy mảnh và sắc, làm riêng, dài chừng hai mươi phân, đủ để đâm từ sau lưng xuyên tới ngực người. <span class="clue" data-clue="opener">Dao rọc giấy mảnh.</span>',
        'Gần đó là một lá thư đã mở, phong bì được rọc gọn bằng lưỡi dao. Đó là “đề nghị mua lại” của UMI, đòi mua xưởng Silverium với giá rẻ mạt, kèm điều khoản nhục nhã là phải cho toàn bộ thợ nghỉ việc và bán hết tài sản. <span class="clue" data-clue="letter">Thư của UMI.</span>',
        'Đúng như Margo nói, thi thể đã cứng, vậy là ông mất từ đêm qua. Không có vết bầm hay dấu giằng co, khớp với chứng tê tay chân thường gặp khi lên cơn đau tim. Người chết ngồi trong tư thế thả lỏng, có lẽ đã không cử động nổi từ trước khi mất ý thức. <span class="clue" data-clue="posture">Tư thế thả lỏng.</span>',
        'Nhưng trên lưng ông lại có một vết thương gần như không thấy được. Nó sâu mà hầu như không chảy máu, như bị đâm bằng một vật dài, mảnh và sắc. <span class="clue" data-clue="wound">Vết thương sau lưng.</span>',
        'Đêm qua Albert và người chết cãi nhau, sau đó không ai khác vào phòng làm việc. Chưa phải lúc kết luận, nhưng manh mối đã đủ để dựng một chuỗi suy luận.'
      ]}
    ],
    deduction: {
      intro: 'Nạn nhân có vẻ chết vì một cơn đau tim đột ngột, nhưng hiện trường có quá nhiều điểm không khớp. Liệu có ghép được nguyên nhân thật từ những bằng chứng ẩn trong đó?',
      steps: [
        { q: 'Ông Ernest chết vì đâu?', uses: ['wound', 'posture'], p: [
          'Nạn nhân bị giết, bằng một lưỡi dao mảnh như kim. Vì ông chết rất chậm, rất có thể nơi ông nằm lại không phải nơi ông bị đâm.',
          'Vậy nhát dao chí mạng xảy ra ở đâu?'
        ]},
        { q: 'Nạn nhân bị đâm ở đâu?', uses: ['blood'], p: [
          'Những vết máu nhỏ bên cửa sổ có lẽ bắn ra khi hung thủ rút hung khí khỏi lưng ông Ernest, nghĩa là hung thủ ra tay bên cửa sổ. Mà để nạn nhân không cảnh giác, hung khí hẳn là thứ có sẵn ngay gần đó.',
          'Đó là thứ gì?'
        ]},
        { q: 'Hung khí là gì?', uses: ['letter', 'opener'], p: [
          'Phong bì được rọc gọn, tức là người chết vẫn dùng dao rọc giấy, vậy mà con dao lại nằm hơi xa tầm tay ông, đáng ngờ vô cùng. Hung khí chính là con dao ấy, dài chừng 21 phân, vừa đủ để lách qua khe sườn người lớn từ phía sau và cắt đứt một động mạch chính.',
          'Lau sạch xong, hung thủ cắm nó trở lại ống bút. Nhưng ai đã ra tay?'
        ]},
        { q: 'Ai đã ra tay?', uses: ['quarrel', 'snoring', 'rigor'], p: [
          'Theo lời Margo, đêm qua người chết ngáy rất to… Nhưng nếu thứ cô nghe thấy không phải tiếng ngáy thì sao? Điều tra sơ bộ đã xác nhận ông mất trong đêm.',
          'Nếu vậy, mọi manh mối đều chỉ về cùng một người.'
        ]}
      ]
    },
    ending: { h: 'Cái ôm của bọ cạp', orig: 'A Scorpion\'s Embrace', img: 'true',
      line: 'Từng chỉ là một món đồ nhỏ trên bàn viết, giờ lại nằm giữa một câu chuyện u tối và hiểm nghèo…',
      p: [
        'Hai cha con cãi nhau gay gắt vì lời đề nghị mua lại của UMI. Trong cơn nóng giận, người con chộp lấy con dao rọc giấy mảnh và sắc, đâm vào lưng cha, cắt đứt một động mạch lớn.',
        'Vì vết thương bên ngoài quá nhỏ, người cha không nhận ra mình bị thương nặng đến đâu và cũng không chết ngay. Ông lịm dần trong đêm khi máu tụ lại chèn ép tim, triệu chứng giống hệt một cơn đau tim, nên kẻ giết người suýt nữa đã thoát tội.',
        'Theo hướng này, nghi phạm số một là Albert, người có đủ cơ hội ra tay, và đến lúc hỏi chuyện anh ta.'
      ]},
    after: [
      { h: 'Người thừa kế', p: [
        'Trước mặt cả nhà, Thám tử nói ông Ernest bị giết, và kẻ giết ông là Albert. Albert bảo giờ không phải lúc đùa. Margo cũng không tin, vì ông là cha cậu, sao cậu lại làm thế? Cái đó có lẽ phải hỏi Albert. Viên cảnh sát thì ngơ ngác, ai cũng biết ông Ernest bị bệnh tim kia mà. Thám tử đáp nhìn qua thì đúng là đau tim thật, nhưng đau tim không để lại vết đâm sau lưng.',
        'Kẻ giết người dùng một vật mảnh và sắc đâm từ sau lưng xuyên vào lồng ngực, làm vỡ một động mạch phổi lớn. Vết thương quá nhỏ nên máu gần như không chảy ra ngoài, mà ứ lại quanh tim, ép tới lúc tim không đập nổi nữa. Việc ấy diễn ra rất chậm, nên nạn nhân vẫn tỉnh khá lâu, có khi còn chẳng biết cơn đau nhói kia từ đâu ra. Cảm giác giống hệt đau tim nên ông tìm thuốc uống cũng là lẽ thường, nhưng khổ nỗi nitroglycerin làm giãn mạch máu, khiến huyết áp tụt hẳn, và ông chết càng nhanh.',
        'Vậy hung khí đâu, viên cảnh sát hỏi, vật nhọn dài cỡ ấy thì khó giấu, ông Ernest phải nhận ra chứ? Không cần giấu, Thám tử đáp, nó là con dao rọc giấy trong ống bút. Đâm xong, hung thủ rút ra thật nhanh, lau sạch rồi cắm về chỗ cũ, mà có lẽ nạn nhân còn chưa biết cơn đau từ đâu tới, nói gì tới để ý hung thủ làm gì.',
        'Tới đó Albert lên tiếng. Sau khi bị đâm từ sau lưng, cha đẩy anh ta ra để tìm thuốc trong ngăn bàn, nên không thấy anh ta cắm trả con dao. Margo sững sờ, hỏi cậu nói gì vậy, còn Thám tử thì cảm ơn anh ta đã giải đáp nốt điều cô còn thắc mắc.',
        'Nhưng Margo thề mình có nghe tiếng ngáy, lúc ấy ông chủ hẳn còn sống. Đúng là còn sống, Thám tử nói, nhưng ngáy từng quãng và rên trầm như thế là dấu hiệu tim đang suy vì động mạch phổi bị thương, nghĩa là ông đã kề cái chết. Margo tự trách, giá mà cô không chần chừ, giá mà cô bước vào… Thám tử gạt đi, vì khi Margo tới cửa thì đã quá muộn, cô không cứu được ông đâu.',
        'Rồi cô hỏi Albert mình có bỏ sót điều gì không. Không sót gì cả. Vậy chỉ còn một câu, là vì sao anh ta giết cha. Albert nói hẳn cô đã thấy thư của UMI. Cha anh ta định bán xưởng cho lũ đỉa mới phất ấy với giá rẻ mạt, thế là hết nghề gia truyền, kỹ thuật truyền qua bao đời sẽ bị máy móc của chúng thay thế, còn thợ trong xưởng lần lượt mất kế sinh nhai. Cha già yếu, tim lại bệnh, không muốn đấu nữa thì anh ta hiểu, nhưng sao có thể vứt bỏ những gì tổ tiên gây dựng cho lũ ký sinh ấy! Anh ta là người thừa kế, bảo vệ gia nghiệp là bổn phận, dù có phải…',
        'Thám tử cắt lời, nhắc rằng ngay lúc giết cha, anh ta đã mất quyền thừa kế rồi. Viên cảnh sát cảm ơn cô và đưa Albert về Sở, và vụ này đến đây là khép lại.'
      ]}
    ],
    alt: { h: 'Trái đắng của cơn giận', orig: 'The Fruits of Wrath', img: 'alt', p: [
      'Nếu chọn <span class="clue">Thuốc vương trên bàn</span> và <span class="clue">Tư thế thả lỏng</span>, lời giải sẽ là: người chết đã cố tự cứu khi thấy có điều không ổn, nhưng lại làm đổ lọ thuốc rồi mất ý thức.',
      'Rõ ràng ông lên cơn đau tim, không tự cứu được mình và chết trong cơn sốc, một cái kết đau lòng sau trận cãi vã.',
      'Thám tử nói với viên cảnh sát rằng cái chết của ông Ernest chẳng có gì mờ ám, chỉ là đau tim. Tư thế thả lỏng, không giằng co, nghĩa là ông đã ngất trước khi mất, hoặc tay chân tê dại không cử động được. Có lẽ vì vậy mà thuốc đổ, mất luôn cơ hội cuối cùng, còn tiếng “ngáy” Margo nghe thấy là những hơi thở sau chót. Không ai có lỗi cả.',
      'Suy luận tuyệt vời, Albert khen, chỉ tiếc Thám tử mất công cho chuyện không đâu. Viên cảnh sát thì vẫn thấy vài chi tiết ở hiện trường chưa ổn, và gợi ý cô thử nghĩ lại về mấy bằng chứng. Nghe vậy Albert nổi cáu, bảo anh ta đã kiên nhẫn với tay cảnh sát này lắm rồi! Nể mặt Thám tử, anh ta cho thêm một cơ hội cuối, nhưng đừng mơ được mời ở lại ăn tối.'
    ]},
    clues: [
      { k: 'wound', vn: 'Vết thương sau lưng', en: 'Wound on the Deceased\'s Back', d: 'Trên lưng ông có một vết thương gần như không thấy được. Vết thương sâu mà hầu như không chảy máu, như bị đâm bằng một vật dài, mảnh và sắc.' },
      { k: 'posture', vn: 'Tư thế thả lỏng', en: 'Deceased\'s Relaxed Posture', d: 'Người chết được tìm thấy trong tư thế thả lỏng, không có dấu giằng co. Có lẽ ông đã không cử động nổi từ trước khi mất ý thức.' },
      { k: 'pills', vn: 'Thuốc vương trên bàn', en: 'Spilt Pills on the Desk', d: 'Thuốc trợ tim vương vãi trên bàn trước mặt người chết, như thể ông đã cố tự cứu mà không thành.' },
      { k: 'blood', vn: 'Vệt máu bên cửa sổ', en: 'Faint Blood Spatter by the Window', d: 'Những vết máu li ti cạnh cửa sổ phòng làm việc, có dạng máu bắn.' },
      { k: 'letter', vn: 'Thư của UMI', en: 'UMI Letter', d: 'Một bản “đề nghị mua lại” của UMI, điều khoản nhục nhã. Phong bì được rọc gọn bằng lưỡi dao.' },
      { k: 'opener', vn: 'Dao rọc giấy mảnh', en: 'Slender Letter Opener', d: 'Một con dao rọc giấy mảnh và sắc, dài chừng hai mươi phân. Đủ để đâm từ sau lưng xuyên tới ngực nạn nhân, gây vết thương chí mạng.' },
      { k: 'quarrel', vn: 'Albert cãi nhau với người chết', en: 'Albert\'s Quarrel with the Deceased', d: 'Đêm qua Albert cãi nhau dữ dội với người chết trong phòng làm việc, có vẻ đã tới mức xô xát.' },
      { k: 'snoring', vn: 'Tiếng ngáy đêm qua', en: 'The Deceased\'s Snoring', d: 'Sau trận cãi vã, người chết nhanh chóng ngủ say, ngáy những tiếng nghe rất lạ.' },
      { k: 'rigor', vn: 'Xác cứng lúc sáng', en: 'Rigor Mortis by Morning', d: 'Theo lời người hầu gái, sáng nay lúc cô dọn phòng thì thi thể đã lạnh và cứng lại, tức ông mất vào khoảng đêm qua.' }
    ]
  },
  {
    id: 'descriptive-notation',
    code: 2015,
    title: 'Ký hiệu nước cờ',
    orig: 'Descriptive Notation',
    chain: 'Vụ lẻ',
    place: 'Riverside · Phố Morgue',
    board: A + 'boards/board-2015.webp',
    lqip: A + 'boards/board-2015-lqip.webp',
    cloth: '#332e1e', foil: '#e5d9b0', accent: '#c2a45a',
    deck: 'Một ván cờ, hai người bạn già, và một tài liệu “quan trọng” không cánh mà bay.',
    brief: 'Sau một ván cờ, hai người bạn già trở mặt. Một người bị tố là gian giảo, người kia bị bảo là lẩm cẩm đa nghi. Đây là một vụ trộm tính toán kỹ, hay chỉ là một màn hài kịch vô lý?',
    story: [
      { h: 'Hai người bạn cờ', p: [
        'Ở Riverside trên phố Morgue, ông Barnet đang gắt lên rằng làm ầm đủ chưa, ông chẳng lấy gì hết, để ông yên! Ông Eckhart thì túm chặt không buông, gọi bạn là đồ cáo già, đừng hòng chạy, và hỏi có ai giúp giữ tên trộm này không. Barnet dọa không thả tay ra là ăn đòn. Thám tử tới hỏi có chuyện gì thì bị Eckhart mắng luôn, rằng thanh niên bây giờ cái gì cũng đòi bưng tận miệng, ông đang cố bắt một tên tội phạm nguy hiểm mà cô cứ đứng trơ ra đó!',
        'Ông Barnet giật mình, vì ông già mọi rợ này không nhận ra vị thám tử lừng danh. Ông xin lỗi vì để cô phải chứng kiến cảnh này. Nói ra thì đau lòng, nhưng Eckhart là… bạn lâu năm của ông, và chuyện giữa hai người, họ tự giải quyết được. Đừng nghe hắn, Eckhart chen vào, hắn ăn trộm mà còn chối, xin Thám tử giúp ông đưa tên này ra trước pháp luật! Ông Barnet thở dài, bảo nếu vậy thì ông cũng phải nhờ cô chứng minh mình vô tội, và giải thích đầu đuôi cho ông bạn quá đỗi sáng suốt này.'
      ]},
      { h: 'Ván cờ đêm qua', p: [
        'Thám tử hỏi vụ trộm xảy ra lúc nào. Ông Eckhart ngẫm nghĩ mãi mới nói đêm qua, tài liệu quan trọng của ông biến mất đêm qua. Chắc lại quên để đâu rồi, Barnet nói, y như lần mất ví rồi đổ cho Minnie. Nghi phạm không được lên tiếng! Eckhart quát.',
        'Đêm qua ông hẹn ông Barnet tới đánh cờ. Cô chắc chưa biết ông bất bại chứ? Vâng, nhà vô địch lừng danh thế giới, Barnet mỉa. Vậy mà đêm qua Barnet ăn may thắng liền ba ván, ba ván, nên hẳn hắn chơi gian! Bất bại hay không thì Barnet chịu, chứ một nửa thời gian ông bạn này còn chẳng nhớ tới lượt ai.',
        'Đúng lúc ông Eckhart nghiền ngẫm một nước đi tuyệt diệu, con chồn gian xảo ấy đứng dậy bỏ bàn cờ, và theo ông thì chính lúc đó hắn trộm tài liệu! Barnet cãi rằng có một nước đi hiển nhiên mà bạn mình nghĩ lâu tới mức ông tê cả mông, phải đứng dậy đi lại cho đỡ. Vả lại tới hôm nay ông mới nghe nói có “tài liệu mật”, không biết nó tồn tại thì trộm kiểu gì? Nói cho ông biết thì còn gì là mật nữa, Eckhart vặn lại. Thám tử xin hai ông bình tĩnh, rồi hỏi cho chắc, vậy cả hai đều xác nhận khi ông Eckhart tập trung vào bàn cờ, ông Barnet đã đứng dậy đi quanh phòng? Đúng thế. <span class="clue" data-clue="left">Ông Barnet rời bàn cờ.</span>',
        'Eckhart nhớ ra thêm rằng sau đó ông đã lục người Barnet từ đầu tới chân mà không thấy gì. <span class="clue" data-clue="nodoc">Ông Barnet không giữ tài liệu.</span> Cửa sổ không bị cạy, chìa khóa vẫn trong túi áo khoác, nghĩa là không có ai khác vào, nên tên gian manh này hẳn đã lấy tài liệu rồi giấu ngay trong nhà ông! Trời đất ơi, Barnet kêu, ông để cho lục là để khỏi nghe mấy chuyện nhảm này.',
        'Còn một câu cuối, Thám tử hỏi, tài liệu ấy trông thế nào? Barnet chịu. Eckhart thì nhớ chứ, đó là giấy tờ chính thức của chính phủ, mặt sau ông viết một điều hệ trọng. Điều gì thì ông không nhớ… à không, nhớ, mà không nói được! Thư tình của nữ hoàng chắc, Barnet chêm vào. Im đi, phép lịch sự của ông để đâu? Bị ngắt lời, Eckhart phải nghĩ lại xem mình nói tới đâu, rồi sực nhớ ra mùi nhựa thông. Nghe vậy, Thám tử đoán phong bì được dán bằng hỗn hợp nhựa thông và sáp ong. <span class="clue" data-clue="rosin">Tài liệu quan trọng có mùi nhựa thông.</span>'
      ]},
      { h: 'Phòng làm việc', p: [
        'Trong phòng làm việc có một chiếc tủ cổ nặng trịch, và ngăn kéo dán nhãn “Tài liệu quan trọng” vẫn nguyên vẹn, không có dấu bị cạy. Cửa ra vào và cửa sổ cũng không bị phá, nên không ai khác vào đây cả. <span class="clue" data-clue="lock">Ổ khóa còn nguyên.</span>',
        'Gần đó là một thứ trông như thuốc bổ cho đầu óc. Hóa ra ông Eckhart có thói quen dùng “Mariani Brain Booster”, thứ có chứa chất gây nghiện và hóa chất độc hại. <span class="clue" data-clue="booster">Thuốc bổ não độc hại.</span>',
        'Chìa khóa ngăn kéo cất “tài liệu quan trọng” thì vẫn nằm yên trong túi áo khoác của ông Eckhart. Túi dày, lại có nắp, nên muốn móc chìa mà ông không hay thì gần như không thể, chưa kể còn phải trả lại. <span class="clue" data-clue="key">Chìa khóa vẫn trong túi ông Eckhart.</span>',
        'Còn bộ đồ trà trong phòng có dấu vừa được dùng, như thể ông Eckhart quên rửa và cất đi. <span class="clue" data-clue="teaware">Bộ đồ trà vừa dùng.</span>',
        'Thú vị nhất là tờ giấy kẹp giữa các trang của một cuốn sách cũ sờn, có vẻ chính là tài liệu chính phủ ông Eckhart nhắc tới. Chỉ có điều nó trông giống… một tờ hóa đơn quá hạn? Giấy nhàu, dính vệt trà rõ ràng, và thơm mùi nhựa thông không lẫn đi đâu được. <span class="clue" data-clue="pine">Tài liệu chính phủ thơm mùi nhựa thông.</span>',
        'Mặt sau có một dãy chữ và số: 1. P-K4 P-K4 2. N-KB3 N-QB3 3. B-QN5 P-QR3 4. B-QR4… Đây là một khai cuộc cờ vua, chính xác là khai cuộc Ruy López, nên tờ giấy này là ghi chép lý thuyết cờ. Có điều vẫn mấy nước đi ấy được chép đi chép lại bằng nhiều màu mực, chẳng giúp ích gì cho một ván cờ thật. <span class="clue" data-clue="moves">Những nước đi lặp lại.</span>',
        'Ở đây chỉ tìm được chừng ấy, nên đến lúc bắt đầu suy luận.'
      ]}
    ],
    deduction: {
      intro: 'Tài liệu kia có thật sự bị đánh cắp?',
      steps: [
        { q: 'Tài liệu có thật sự bị lấy đi?', uses: ['lock', 'nodoc'], p: [
          'Trước hết phải xác định cái gọi là “tài liệu quan trọng” có thật đã bị đánh cắp hay không. Ông Barnet không mang nó trên người, nên có lẽ nó vẫn còn trong phòng.',
          'Lại không có dấu vết ai ra vào, nên tài liệu rất có thể vẫn còn đâu đó ở đây. Nếu vậy, nó nằm ở đâu?'
        ]},
        { q: 'Tài liệu đang nằm ở đâu?', uses: ['rosin', 'pine'], p: [
          'Tờ giấy kẹp trong cuốn sách cũ có mùi nhựa thông rõ rệt, mà theo lời khai, ông Eckhart nói đó là một “tài liệu chính phủ” có mùi nhựa thông.',
          'Vậy tờ giấy kẹp giữa trang sách cũ hẳn chính là “tài liệu quan trọng” kia, và hóa ra nó chưa hề bị lấy đi. Thế thì lời tố cáo ông Barnet còn đứng vững không?'
        ]},
        { q: 'Ông Barnet có thể là kẻ trộm?', uses: ['left', 'key'], p: [
          'Túi áo khoác của ông Eckhart có nắp dày che kín miệng túi, khó mà có kẻ móc túi nào qua được mắt ông. Vì vậy ông Barnet không thể vừa lấy chìa, mở ngăn kéo, lấy tài liệu rồi nhét chìa trả lại túi ông Eckhart.',
          'Chỉ riêng điều này cũng đủ thấy ông Barnet không phải kẻ trộm. Vậy câu chuyện của ông Eckhart đáng tin được bao nhiêu?'
        ]},
        { q: 'Lời kể của ông Eckhart đáng tin đến đâu?', uses: ['moves', 'booster'], p: [
          'Mấy trang ghi chép lý thuyết gần như vô dụng, vì quá nhiều nước đi lặp lại, và có lẽ việc này liên quan tới trí nhớ kém của ông Eckhart. Trong khi đó, “Mariani Brain Booster” chứa chất gây nghiện, hóa chất độc hại và kim loại nặng, dùng lâu sẽ hại não, có thể khiến người ta dễ cáu bẳn.',
          'Tuổi già hay quên cộng với “lạm dụng thuốc” đã làm đầu óc ông Eckhart suy giảm nặng, nên cách ông hiểu sự việc không đáng tin. Không ai khác vào phòng, ông Barnet cũng không trộm gì, vậy hoặc thủ phạm chính là ông Eckhart, hoặc ngay từ đầu chẳng có vụ trộm nào. Đến lúc nói chuyện với ông Eckhart.'
        ]}
      ]
    },
    ending: { h: 'Một trò hề chóng quên', orig: 'A Wholly Forgettable Farce', img: 'true',
      line: 'Hóa ra chưa từng có tên gián điệp tính toán nào. Thủ phạm thật sự khiến bản ghi lý thuyết biến mất là một mớ ký ức nhầm lẫn đến nực cười…',
      p: [
        'Thứ “tài liệu quan trọng” mà ông lão nâng niu hóa ra chỉ là vài nước cờ do chính ông ghi lại, và càng cất giấu kỹ, ông càng quên thêm nhiều chi tiết.',
        'Rốt cuộc, chính ký ức lệch lạc và trí tưởng tượng rối loạn của tuổi già đã khiến ông nhầm người bạn lâu năm nhất của mình là kẻ trộm.'
      ]},
    after: [
      { h: 'Hai ông bạn già', p: [
        'Tới lúc gọi cảnh sát bắt tên khốn này chưa, ông Eckhart nóng ruột hỏi. Thám tử đáp ông Barnet không trộm gì cả, chuyện này chỉ là hiểu lầm. Barnet đắc ý, thám tử thứ thiệt là phải thế chứ! Còn Eckhart thì ngơ ngác, vì đêm qua trong phòng chỉ có hai người, chẳng lẽ cô bảo ông tự trộm đồ của mình? Đừng đùa với một ông già tội nghiệp.',
        'Thám tử hỏi mấy trang ghi chép khai cuộc này có phải “tài liệu quan trọng” không, biết đâu trong đó giấu thông tin đặc biệt. Đúng là nó, Eckhart đáp, chẳng có thông tin gì đặc biệt, chỉ là lý thuyết cờ, nhưng với ông thì rất quan trọng! Không có gì thì Barnet trộm làm chi? Cô đoán ông Eckhart sợ bạn mình chép được rồi chiếm lợi thế trên bàn cờ, nên mới cứ gọi nó là “tài liệu quan trọng”. Nghe thế, Barnet lầm bầm rằng cái tính đa nghi vặt vãnh ấy đúng là của hắn rồi.',
        'Eckhart thấy cũng có lý, và bắt đầu nhớ ra. Đêm qua trước khi Barnet tới, hình như ông có lấy mấy trang ấy khỏi ngăn kéo đem giấu chỗ khác. Ông giấu trong cuốn sách cũ, Thám tử tiếp lời, có lẽ còn làm đổ trà lên. Cái đó… chắc là ông cố ý, để nó trông như giấy cũ bỏ đi, chẳng ai thèm để mắt.',
        'Tiếc rằng mấy trang ghi chép ấy chẳng có giá trị tham khảo, ông Barnet có đọc cũng không lợi thêm gì. Nghe tới đó Eckhart nổi giận, vậy là lỗi của ông hết chứ gì, cô cũng nghĩ ông ngu ngốc, vô dụng, đồ của mình còn không giữ nổi! Thám tử bảo không ai có lỗi, chỉ là một hiểu lầm đáng tiếc. Nhưng câu ấy càng làm ông tủi, vì y như con gái ông, đi đâu cũng có người nói với ông là “hiểu lầm đáng tiếc”! Đến cả việc thua con chồn này cũng là lỗi của ông! Người ta xúm lại cười lão già ngốc, huân chương của ông cũng chẳng ai nể. Đưa thuốc cho ông, đầu ông sắp nổ tung rồi!',
        'Đủ rồi, thứ ấy đang đầu độc ông đấy, Barnet can, để tôi pha trà cho. Ông xin lỗi Thám tử, tính Eckhart là vậy, lát nữa sẽ nguôi, rồi dúi lọ thuốc cho cô, vứt đi hay giữ làm kỷ niệm tùy ý. Bên kia Eckhart vẫn la đừng bỏ nhiều đường thế, ông định giết tôi à! Phần thưởng này không đúng lắm với những gì cô mong, nhưng cô nhận, vì ông Eckhart nên tránh xa nó thì hơn.',
        'Còn chuyện ông ấy định báo cảnh sát thì sao? Barnet bảo đừng lo, ngủ một giấc là quên hết. Mấy trò của Eckhart chẳng làm ông phiền lòng, thật ra còn vui. Hai người đều già, thành phố này bắt đầu quên họ rồi. Ngày nào cũng như ngày nào, không có ký ức mới đáng giữ, cũng chẳng có niềm vui mới đáng nhớ, trong khi cả hai quên mỗi ngày một nhiều, đánh mất dần những thứ từng nâng niu, như thể bị rút cạn từng chút một. Nhưng ít ra ông còn một người bạn chịu nhớ tới mình, và thật lòng ông chỉ mong có thế.',
        'Người bạn ấy vừa định tống ông vào tù đấy, Thám tử nhắc. Ông Barnet cười, khỏi lo, vì ông mà bị nhốt thì hắn biết quát ai, chẳng lẽ vào nhà dưỡng lão để mắng y tá. Rồi ông xin lỗi vì đã làm mất thời giờ của cô, cảm ơn cô đã chứng minh ông vô tội, và biết đâu họ còn gặp lại.'
      ]}
    ],
    alt: { h: 'Bóng tối trên bàn cờ', orig: 'Shadows Over the Chessboard', img: 'alt', p: [
      'Nếu chọn <span class="clue">Ông Barnet rời bàn cờ</span> và <span class="clue">Bộ đồ trà vừa dùng</span>, lời giải sẽ là: bộ đồ trà đã được dùng, tài liệu thì dính vệt trà, nên ông Barnet có thể đã lấy nó sau khi rời bàn cờ.',
      'Theo hướng này, ông Barnet rõ ràng là kẻ trộm. Ông đứng dậy khỏi bàn cờ, có đủ thời gian để lấy chìa và lục ngăn kéo, và dù chén trà bị đổ lên “tài liệu quan trọng” là vô tình hay cố ý, ông vẫn bị nghi ngờ nặng nề.',
      'Hay quá, xong vụ án rồi, bắt tôi đi! Ông Barnet nhận tội cái rụp, chỉ xin Thám tử nhắc lại xem mình đã gây án thế nào. Cô nói đây là một vụ gián điệp nghiêm trọng. Ông Eckhart hồi trẻ là sĩ quan, quen xử lý tin quân sự tuyệt mật, nên mấy trang “lý thuyết” này thực ra là mật mã! Ờ… thật sự chỉ là nước cờ thôi mà, Eckhart ngập ngừng. Cô hiểu mà, đúng là “chỉ nước cờ thôi”.',
      'Theo cô, ông Barnet là một đại kiện tướng, khai cuộc của ông tài tình tới mức ông Eckhart phải vắt óc nghĩ rất lâu, và nhân lúc ấy ông móc chìa khóa trong túi bạn, mở ngăn kéo lấy tài liệu rồi trả chìa về chỗ cũ. Barnet khoái chí, bảo cô khen quá lời, còn Eckhart thì hậm hực, tự hào cái gì chứ!',
      'Nhưng mang tài liệu ra khỏi phòng thì khó. À tôi biết, Barnet chen vào, tôi đổ trà lên cho nó giống giấy vụn, phải không? Thám tử hỏi đó là lời thú tội à. Là đoán thôi, nói thật ông đang vui lắm. Cô lắc đầu, ông còn ranh ma hơn thế, vì ông tin chất chua trong trà sẽ làm hiện mực vô hình. Chẳng hiện ra gì, ông bèn kẹp nó vào cuốn sách cũ, chờ dịp quay lại lấy, cho nên lúc ông Eckhart lục người mới không thấy. Thông minh thật, Barnet gật gù, ông bị cô nhìn thấu cả rồi.',
      'Ông Eckhart cũng khen suy luận xuất thần, chỉ có một chuyện nho nhỏ, nói ra hơi ngượng. “Tài liệu quan trọng” đúng là lý thuyết khai cuộc thôi, ông không muốn Barnet thấy mấy nước mình dày công chuẩn bị. Được tưởng là nhân vật quân sự quan trọng thì ông thích lắm, và Barnet cũng rất hãnh diện vì được coi là gián điệp hạng nhất, nhưng có lẽ cô đã bỏ sót vài manh mối. Cứ thong thả, Barnet bảo, hai ông già có việc gì làm đâu.'
    ]},
    clues: [
      { k: 'lock', vn: 'Ổ khóa còn nguyên', en: 'A Lock That Hasn\'t Been Tampered With', d: 'Ngăn kéo dán nhãn “Tài liệu quan trọng” vẫn nguyên vẹn, không có dấu bị cạy hay phá.' },
      { k: 'nodoc', vn: 'Ông Barnet không giữ tài liệu', en: 'No Document Was Found on Mr Barnet', d: 'Cả hai ông đều đồng ý rằng ông Barnet không mang tài liệu quan trọng trên người.' },
      { k: 'rosin', vn: 'Tài liệu quan trọng có mùi nhựa thông', en: 'Important Document\'s Rosin Scent', d: 'Theo lời khai, ông Eckhart nói đó là một tài liệu chính phủ, thơm nồng mùi nhựa thông.' },
      { k: 'pine', vn: 'Tài liệu chính phủ thơm mùi nhựa thông', en: 'Government Document\'s Pine Rosin Aroma', d: 'Một tài liệu chính phủ cũ tìm thấy trong cuốn sách cũ sờn, dính vệt trà và thơm mùi nhựa thông không lẫn đi đâu được.' },
      { k: 'left', vn: 'Ông Barnet rời bàn cờ', en: 'Mr Barnet Left the Table', d: 'Cả hai ông đều đồng ý rằng ông Barnet bồn chồn đứng dậy khỏi bàn cờ, đi lại quanh phòng.' },
      { k: 'key', vn: 'Chìa khóa vẫn trong túi ông Eckhart', en: 'Drawer Key Still in Mr Eckhart\'s Pocket', d: 'Chìa khóa ngăn kéo vẫn nằm yên trong túi áo khoác của ông Eckhart.' },
      { k: 'teaware', vn: 'Bộ đồ trà vừa dùng', en: 'Used Teaware', d: 'Bộ đồ trà trong phòng có dấu vừa được dùng, như thể ông Eckhart quên rửa và cất đi.' },
      { k: 'moves', vn: 'Những nước đi lặp lại', en: 'Repeated Moves', d: 'Mặt sau tài liệu chính phủ chi chít nước cờ. Vẫn mấy nước ấy được chép đi chép lại bằng nhiều màu mực, chẳng giúp gì cho việc đánh cờ thật.' },
      { k: 'booster', vn: 'Thuốc bổ não độc hại', en: 'Toxic Brain Booster', d: 'Ông Eckhart có thói quen dùng “Mariani Brain Booster”, thứ có chứa chất gây nghiện và hóa chất độc hại.' }
    ]
  },
  {
    id: 'where-theres-a-will',
    code: 2016,
    title: 'Có chí thì nên',
    orig: 'Where There\'s a Will',
    chain: 'Vụ lẻ',
    place: 'Dayfair Way · North Church Quarter',
    board: A + 'boards/board-2016.webp',
    lqip: A + 'boards/board-2016-lqip.webp',
    cloth: '#2b3035', foil: '#d9e2ea', accent: '#8fb3cf',
    deck: 'Một căn phòng không có hung khí, một cái xác, và một máy làm lạnh đã qua sử dụng.',
    brief: 'Một thi thể nằm trong căn phòng chẳng có lấy một món hung khí. Những lối thoát của ông cứ thế mất dần từng cái một… Nhưng rốt cuộc, thứ gì đã giết ông?',
    story: [
      { h: 'Hai viên cảnh sát', p: [
        'Ở Dayfair Way, khu North Church Quarter, hai viên cảnh sát đang cãi nhau trước một ngôi nhà. Một người chắc như đinh đóng cột, bảo không còn gì phải nghi ngờ, còn người kia thận trọng hơn, cho rằng vẫn còn những khả năng khác chưa loại trừ được. Thấy Thám tử, viên cảnh sát tự tin reo lên: “Đại thám tử, chúng tôi có vụ án đây!”',
        'Người thận trọng xin để mình giải thích thì hơn. Họ đi tuần quanh khu này, gõ cửa nhà này thì cô hầu gái ra mở, trông như vừa ngủ dậy. Cô dẫn họ vào phòng ông chủ, và họ thấy ông đã chết trong một vũng máu. Trong nhà không còn ai khác ở, cũng không có dấu hiệu người ngoài đột nhập.',
        'Nghe đơn giản thế thì sao lại cần tới cô? Viên cảnh sát tự tin thở ra, họ cũng tưởng thế, cho tới lúc cãi nhau xem ai là hung thủ. Theo người thận trọng, trong nhà chỉ cô hầu gái có điều kiện và cơ hội ra tay, nên dĩ nhiên là cô ta. Thế hung khí đâu, người kia vặn lại, không có nó thì sao dám chắc? Đã còn nghi vấn như vậy, Thám tử quyết định vào xem hiện trường.'
      ]},
      { h: 'Căn phòng gần như trống trơn', p: [
        'Theo lời viên cảnh sát, phòng ông chủ ở phía sau.',
        'Căn phòng gần như trống trơn, một người có tiền thuê hầu gái mà sống như trong tu viện. Ngoài lò sưởi chỉ có một cái bàn ọp ẹp, một chiếc giường và vài đồ lau dọn như giẻ và chậu gỗ. <span class="clue" data-clue="furnishings">Đồ đạc sơ sài.</span>',
        'Trên bệ lò sưởi có một vệt máu kéo ngang, nhưng không có dấu hiệu lò vừa được đốt. <span class="clue" data-clue="fireplace">Vệt máu trên lò sưởi.</span>',
        'Người chết nằm ngửa, đầu có nhiều vết trầy rách và bầm tím, như bị đánh nhiều lần. <span class="clue" data-clue="corpse">Tình trạng thi thể.</span> Vậy mà cổ áo vẫn ngay ngắn, cổ tay áo phẳng phiu, quần áo không có dấu giằng co.',
        'Cửa sổ cài từ bên trong, kính và khung không hề hư hại. Trên cái bàn cũ kỹ có vài chai rượu rỗng, chai nào cũng còn nguyên. Ở đây không còn gì để xem nữa, nên cô phải tìm chỗ khác.'
      ]},
      { h: 'Cô hầu gái', p: [
        'Thám tử quyết định xem phòng cô hầu gái trước. Đồ đạc ở đây cũng đơn sơ, một chiếc giường và một chậu gỗ, trong đó có chiếc khăn lau còn ẩm. Nhưng còn có một máy Glacies Reactor đã dùng, mà dùng vào việc gì thì chưa rõ.',
        'Theo danh sách mua sắm, ông chủ đã dặn cô hầu gái mua đồ uống và một máy Glacies Reactor. <span class="clue" data-clue="list">Danh sách mua sắm.</span>',
        'Bản thân cô hầu gái thì mắt đỏ ngầu, nhưng thở đều, không có vệt nước mắt, trông khá bình tĩnh. Lòng bàn tay phải của cô hơi sưng đỏ, rõ nhất ở chỗ giữa ngón cái và ngón trỏ. <span class="clue" data-clue="palm">Lòng bàn tay sưng đỏ.</span>',
        'Nghe hỏi chiếc máy trong phòng dùng làm gì, cô đáp dạo này có một quý ông hay tới thăm ông chủ, nên ông sai cô mua đồ uống lạnh để tiếp khách. Cô dùng máy giữ lạnh cho chúng, nhưng dùng chưa quen, cứ bị cóng tay hoài. Vị khách ấy là ai thì cô không rõ, chỉ nghe ông chủ nói là một người làm ăn chung. Thám tử nhắc rằng ông chủ đang làm ăn sa sút kia mà, nhưng cô chỉ nói hầu gái không hỏi tới những chuyện ấy.',
        'Cô cũng không biết ông chết lúc nào. Tối qua vị khách tới, lúc khách về thì ông chủ vẫn khỏe mạnh, rồi ông ngồi uống một mình, còn cô về phòng, vì ông không thích bị quấy rầy, cần gì thì ông sẽ gọi. Nhà cửa trống hoác thế này, sao còn thuê hầu gái? Cô kể trước kia ông chủ có nhiều đồ lắm, nhưng làm ăn không được nên bán gần hết, dạo này tiền thuê nhà còn chật vật. Cô nghĩ ông giữ cô lại chủ yếu là để giữ thể diện.',
        'Cả nhà chỉ có hai người nên cô bị nghi là lẽ thường. Cô thề với Thám tử rằng cô không giết ông! Cảnh sát lục tung cả nhà mà có thấy hung khí đâu, cô lại chỉ là hầu gái, tay đang đau, sức đâu mà giết người? Thám tử bảo cô cứ bình tĩnh, nếu cô vô tội thì sự thật sẽ chứng minh.'
      ]},
      { h: 'Vị khách tối qua', p: [
        'Đúng lúc ấy, viên cảnh sát tự tin hối hả chạy tới báo có chuyện mới. Họ vừa bắt gặp một quý ông lảng vảng gần nhà, ông ta nói mình vừa ghé thăm nạn nhân.',
        'Ông ta thở dài kể rằng nói thật thì ông chủ nhà này gần như đã khánh kiệt, cô hầu gái là “tài sản” gần như duy nhất còn lại, nên ông ta sẵn lòng trả giá cao để ông chủ nhượng cô lại, có tiền thì còn cầm cự được một thời gian. Thám tử hỏi ông chủ chịu một cuộc mua bán như thế sao. Ông khách bực dọc, trong túi chẳng còn mấy đồng mà chỉ lo giữ thể diện! Lần đầu gặp, trông ông ấy suy sụp hẳn, cứ lẩm bẩm “thà chết còn hơn”. <span class="clue" data-clue="straits">Cảnh túng quẫn.</span>',
        'Hôm nay ông ta tới để nghe câu trả lời, và xem ra ông chủ đã thấy không đáng sống nữa. Theo ông ta, quý tộc cũ ai cũng vậy, thà chết trong nghèo khó chứ không chịu mất chút danh giá. Còn tối qua lúc về, ông ta không thấy có gì lạ. Cứ hỏi hàng xóm, họ thấy ông ta ra về trong khi ông chủ vẫn bình thường, còn đóng cửa và khóa trái từ bên trong. Viên cảnh sát thận trọng đã hỏi quanh đây, và cả hàng xóm lẫn người vô gia cư đều xác nhận.',
        'Như vậy là đủ manh mối để Thám tử bắt đầu suy luận.'
      ]}
    ],
    deduction: {
      intro: 'Một người chết nằm giữa vũng máu, trong căn phòng không có món hung khí nào. Thứ gì đã kết liễu ông?',
      steps: [
        { q: 'Ông chủ chết vì đâu?', uses: ['corpse'], p: [
          'Rõ ràng nguyên nhân cái chết là nhiều cú đánh vào đầu.',
          'Thế nhưng cửa sổ còn nguyên, hiện trường không có hung khí, cũng không có dấu đột nhập. Vậy hung thủ đã dùng gì?'
        ]},
        { q: 'Hung khí từ đâu ra?', uses: ['list', 'furnishings'], p: [
          'Gạt bỏ những giả thuyết có sẵn là tiến thêm một bước tới sự thật. Để tiếp khách, cô hầu gái đã mua đồ uống lạnh và một máy Glacies Reactor. Nếu hung thủ ở trong nhà thì hung khí cũng từ trong nhà mà ra, và nếu không tìm thấy nó ở hiện trường, hẳn hung thủ đã dùng thứ có sẵn trong tầm tay.',
          'Chỉ cần nhúng ướt một chiếc giẻ rồi đông cứng nó bằng máy Glacies Reactor là có ngay một món hung khí đủ sức giết người. Manh mối nào chứng minh điều đó?'
        ]},
        { q: 'Manh mối nào chứng minh?', uses: ['palm'], p: [
          'Cô hầu gái không nói dối khi bảo chỗ sưng trên tay là do máy Glacies Reactor. Nhưng đó không phải vì chưa quen dùng máy, mà vì cô đã nắm chặt món hung khí.',
          'Tới đây mọi thứ đều khớp, cô hầu gái đã dùng chính những gì tìm được trong nhà để gây án.'
        ]}
      ]
    },
    ending: { h: 'Từ hư không mà thành', orig: 'Conjured from Nothing', img: 'true',
      line: 'Cô đã thử mọi cách để sống sót, cho tới khi chỉ còn lại con đường tàn nhẫn nhất… Trong tay không có gì, trong cơn tuyệt vọng, cô vẫn làm ra được một món hung khí chết người chỉ từ cái lạnh buốt.',
      p: [
        'Mất sạch tiền bạc, vị quý tộc sa cơ sống lay lắt trong căn nhà xập xệ, gia sản đã hết nhưng thói xa hoa thì vẫn còn. Không một xu dính túi, thứ tài sản duy nhất ông còn lại là… cô hầu gái.',
        'Biết mình sắp bị bán đi, cô hầu gái chỉ còn một lối thoát tuyệt vọng là giết người. Khi chủ say mềm, cô dùng máy Glacies Reactor đông cứng một chiếc giẻ ướt rồi đánh ông tới chết.',
        'Xong việc, cô để món hung khí bằng băng tan đi, rồi quệt máu ông lên bệ lò sưởi, dựng hiện trường như một vụ tự sát lúc say rượu.'
      ]},
    after: [
      { h: 'Lối thoát duy nhất', p: [
        'Thám tử nói tối qua khách vừa về, ông chủ đã khóa trái cửa. Cửa đóng kín, không ai vào thêm, vậy người giết ông chỉ có thể ở trong nhà này. Nhưng ở đây làm gì có thứ gì giết được ông ấy, cô hầu gái cãi. Điều đó chỉ đúng một nửa thôi, vì hung khí từng có mặt trong nhà, chỉ là giờ nó đã biến mất.',
        'Chỉ cần một máy Glacies Reactor và một chiếc khăn. Nhúng ướt khăn, làm đông nó lại là dùng được như dùi cui, xong việc thì lau sạch rồi để băng tan, chẳng còn dấu vết nào. Mà người làm được chuyện đó chỉ có cô hầu gái. Thấy chưa, viên cảnh sát thận trọng reo lên. Người kia thì nhắc vẫn cần bằng chứng, vì giờ họ chỉ có một cái khăn bình thường.',
        'Bằng chứng là bàn tay cô. Cóng tay vì dùng máy chưa quen thì thường bị cả một mảng rộng, không chỉ ở chỗ giữa ngón cái và ngón trỏ. Vết máu trên bệ lò sưởi cũng do cô bôi lên để giả một vụ tự sát, vì nếu ông tự đập đầu vào đá, máu phải bắn khắp phòng, chứ không quệt thành một đường.',
        'Một đứa hầu gái không xu dính túi thì trốn đi đâu, cô nói khẽ. Vừa thấy Thám tử tới, cô đã biết thế là hết. Đúng, cô đã giết ông chủ. Thám tử còn một điều muốn hỏi, là chỉ dùng cái khăn đông cứng làm hung khí thì tay cô không thể nặng tới vậy, thật ra vì sao? Cô đáp chắc Thám tử đã thấy nhiều kẻ gây án xong tìm cách chạy trốn, còn cô thì không biết phải làm gì. Nhìn máu chảy ra, cô không biết điều nào tệ hơn, bị bán đi hay thành kẻ giết người, và trong cơn tuyệt vọng, cô cứ thế siết chặt chiếc khăn…',
        'Hôm qua lúc báo sẽ bán cô, ông chủ vui lắm, còn với cô thì chỉ còn một lối thoát. Cô không hối hận, vì cô chỉ chọn con đường duy nhất còn lại để cứu mình. Thám tử bảo phần còn lại hãy để dành nói với cảnh sát. Viên cảnh sát thận trọng cảm ơn cô rối rít, không có cô thì cảnh sát ở đây biết làm sao! Thám tử e rằng anh nói đúng, tiếc là vậy.'
      ]}
    ],
    alt: { h: 'Nhặt nhạnh tài tình', orig: 'Ingenious Scavenging', img: 'alt', p: [
      'Nếu chọn <span class="clue">Vệt máu trên lò sưởi</span> và <span class="clue">Cảnh túng quẫn</span>, lời giải sẽ là: ngoài vũng máu quanh thi thể, máu chỉ còn dính trên bệ lò sưởi. Cả đời ông chủ giữ thể diện, giờ lại phải bán cả cô hầu gái để sống qua ngày, mà với ông, như thế còn tệ hơn cái chết.',
      'Không chấp nhận nổi số phận, ông dùng món đồ sang trọng nhất còn lại trong nhà để tự kết liễu mình. Thám tử giải thích rằng vết đập vào vật cứng gần như không khác gì vết do hung khí cùn gây ra. Căn phòng lại không ai đột nhập, máu thì quệt dọc bệ lò sưởi, nên tự sát là kết luận hiển nhiên.',
      'Thấy chưa, tôi nói rồi mà! Viên cảnh sát tự tin hớn hở, bảo mình cũng nên làm thám tử mới phải. Thật sự không còn khả năng nào khác sao, người thận trọng hỏi. Thám tử đáp không ai đột nhập, cũng không có thứ gì khác gây ra được những vết thương ấy, nên chỉ còn bệ lò sưởi. Vị khách lắc đầu, bỏ cả mạng sống chỉ để giữ thể diện, ông ta chưa từng thấy chuyện như thế.',
      'Cô hầu gái cảm ơn Thám tử đã chứng minh mình vô tội, và hứa sẽ không phí hoài sự tự do mình vừa có được. Vụ án khép lại, nhưng viên cảnh sát thận trọng vẫn muốn xem xét hiện trường thêm một lúc.'
    ]},
    clues: [
      { k: 'corpse', vn: 'Tình trạng thi thể', en: 'State of the Corpse', d: 'Đầu nạn nhân có nhiều vết trầy xước và bầm tím.' },
      { k: 'list', vn: 'Danh sách mua sắm', en: 'Shopping List', d: 'Ông chủ dặn cô hầu gái mua đồ uống và một máy Glacies Reactor.' },
      { k: 'furnishings', vn: 'Đồ đạc sơ sài', en: 'Sparse Furnishings', d: 'Phòng ngủ trống trơn, chỉ có lò sưởi, một cái bàn ọp ẹp, một chiếc giường và vài đồ lau dọn như giẻ và chậu gỗ.' },
      { k: 'fireplace', vn: 'Vệt máu trên lò sưởi', en: 'Stain on the Fireplace', d: 'Một vệt đỏ thẫm quệt ngang trên bệ lò sưởi.' },
      { k: 'straits', vn: 'Cảnh túng quẫn', en: 'Financial Straits', d: 'Đứng trước cảnh khánh kiệt, gần đây ông chủ có những dấu hiệu tuyệt vọng đáng lo, tới mức muốn tìm đến cái chết.' },
      { k: 'palm', vn: 'Lòng bàn tay sưng đỏ', en: 'Condition of the Palm', d: 'Lòng bàn tay cô hầu gái sưng đỏ, rõ nhất ở chỗ giữa ngón cái và ngón trỏ.' }
    ]
  },
  {
    id: 'the-potted-rose',
    code: 2017,
    title: 'Chậu hồng trà',
    orig: 'The Potted Rose',
    chain: 'Vụ lẻ',
    place: 'Felix · Phố Morgue',
    board: A + 'boards/board-2017.webp',
    lqip: A + 'boards/board-2017-lqip.webp',
    cloth: '#3b2430', foil: '#f0d3d9', accent: '#e08aa0',
    deck: 'Một chậu hoa rơi, một ông lão ngồi xe lăn, và một nắm cát không nên có trong chậu.',
    brief: 'Có vẻ như một chậu hoa đã tự dưng rơi xuống, trúng ngay đầu ông Harold. Nhưng liệu sự thật có đơn giản như vậy?',
    story: [
      { h: 'Tai nạn dưới cửa sổ', p: [
        'Ở Felix trên phố Morgue, một viên cảnh sát mừng rỡ khi thấy Thám tử, vì anh đang có một vụ khó cần cô giúp. Đang đi tuần gần đây, anh nghe tiếng gì đó vỡ nên chạy tới, thì thấy mảnh chậu hoa vương vãi khắp nơi, còn ông lão tên Harold đã bất tỉnh trên xe lăn. May mà anh ở gần nên ông đã được đưa vào bệnh viện.',
        'Một người đàn ông sốt ruột hỏi định giữ họ tới bao giờ, còn người phụ nữ gầy yếu bên cạnh thì năn nỉ rằng hai anh em cô đang lo cho cha, đáng lẽ giờ này phải ở bên ông trong bệnh viện. Viên cảnh sát giải thích họ là con của ông Harold, ba cha con sống chung trong nhà này. Lúc xảy ra chuyện, trong nhà chỉ có hai người họ, cô con gái ở trên lầu, còn anh trai ở dưới nhà.',
        'Thám tử hỏi có khi nào người ngoài vào sân, tấn công ông Harold rồi mang hung khí đi không. Cô con gái đáp e là không. Dạo này cô buồn bực trong người nên ngồi bên cửa sổ nhìn ra phố, và dù từ chỗ đó không thấy cha, cô chắc chắn không ai vào sân. Bị chính chậu hoa của mình rơi trúng, ngay trong sân nhà mình, viên cảnh sát lẩm bẩm, trông thì đúng là tai nạn. Nhưng Thám tử bảo hiện trường sẽ trả lời câu hỏi đó.',
        'Lúc viên cảnh sát tới, đầu ông Harold gục sang một bên, hai mắt nhắm nghiền, gọi không thấy phản ứng. Anh kiểm tra ngay và thấy sau gáy có dấu vết rõ ràng của một cú đánh mạnh. <span class="clue" data-clue="trauma">Chấn thương sau đầu.</span> Giờ cũng không biết ông có qua khỏi không…',
        'Xe lăn đặt ở đây, nên ông lão ngồi quay lưng vào tường, cửa sổ lầu một ở ngay trên đầu. Xét kích thước và chất liệu, chậu hoa này phải nặng hơn mười pao, tức hơn bốn cân rưỡi.',
        'Chỗ chậu hoa vỡ nằm ngay trước cửa sổ lầu một, mà lúc sự việc xảy ra, trên lầu chỉ có con gái ông. <span class="clue" data-clue="windowsill">Chậu hoa ngay dưới bệ cửa sổ.</span>'
      ]},
      { h: 'Đất, cát và sỏi', p: [
        'Hiện trường khá bừa bộn, đất, cát mịn và sỏi vương vãi cạnh những mảnh chậu vỡ. <span class="clue" data-clue="markings">Dấu vết trên mặt đất.</span>',
        'Thám tử hỏi cô con gái có nhận ra bông hoa này không. Cô nhớ cách đây ít lâu cha mua một cây hồng trà ở phiên đấu giá, chắc là cây này. Đó là giống hiếm, đắt tiền và rất khó chiều, ngày nào ông cũng phải chăm. Đất phải trộn đúng lượng xơ dừa, lá thông và than bùn, tuyệt đối không có cát, lại phải che gió, che mưa, tránh nắng gắt chiếu thẳng. <span class="clue" data-clue="rose">Hồng trà khó chiều.</span> Rơi thế này thì cây không sống nổi, cha cô mà biết sẽ đau lòng lắm.',
        'Phòng ngủ của cô cũng ở lầu một, nhưng ô cửa sổ ngay phía trên kia là của phòng làm việc của cha. Chậu hoa vốn để ở đâu, ai dời nó và dời lúc nào thì cô không chắc, vì cha cô mê hoa, trong nhà chỗ nào cũng có, ông lại hay đổi chỗ. Dạo này cô ốm, hiếm khi ra khỏi phòng. Sáng nay ăn xong cô về phòng ngay, tới khi viên cảnh sát báo tin mới biết chuyện.',
        'Người con trai thì chỉ muốn cho xong, có gì hỏi nhanh lên. Cha anh ta ra sân từ mấy tiếng trước, vì ông thích hóng gió ngoài đó, hôm nào đẹp trời như hôm nay thì ngủ một giấc ngoài nắng. <span class="clue" data-clue="routine">Thói quen mỗi ngày.</span> Xong chưa, tôi đi được chưa? Khoan đã, Thám tử nói, vì cô để ý tay trái anh ta cứ run mãi. Trong túi có giấu gì không? Vớ vẩn, anh ta gắt, trong túi chỉ có mẩu giấy nhàu này thôi!',
        'Đó là một tờ báo vo tròn, giấy ẩm, mực nhòe hết không đọc nổi, mà sờ vào lại thấy hơi ráp… là cát sao? <span class="clue" data-clue="newspaper">Tờ báo dính cát.</span> Thám tử hỏi ai lại giữ thứ này trong túi, và anh ta miễn cưỡng giải thích. Đọc tin về phiên đấu giá trên báo, anh ta mới biết cha đã phí bao nhiêu tiền cho bông hoa này. Không chịu cho con vay mở cửa hàng, vậy mà vung cả gia tài mua đúng một bông hoa! Anh ta tức quá, vo tờ báo vứt đi, lúc nguôi thì nhặt lại, định đem ra hỏi cho ra lẽ, nhưng chưa kịp thì… chuyện sau đó cô biết rồi. Còn hỏi tới cát thì anh ta bảo làm sao mình biết, chắc dính vào lúc nào không hay.',
        'Chậu hoa, ô cửa sổ, thói quen của ông lão, các manh mối đang dần khớp vào nhau.'
      ]}
    ],
    deduction: {
      intro: 'Ông Harold bị thương thế nào? Điều gì đưa ông tới chỗ đó, và chuyện gì khiến ông bất tỉnh?',
      steps: [
        { q: 'Ông Harold bị thương ra sao?', uses: ['routine', 'trauma'], p: [
          'Ngày nào ông Harold cũng tới cùng một chỗ để hóng gió. Đang thư thả ở đó, ông bị một vật cứng đánh vào sau đầu và bất tỉnh, quanh ông là chậu hoa vỡ và cây hồng trà từng trồng trong đó.',
          'Đây là tai nạn sao? Nếu xét tới những đòi hỏi khắt khe của cây hồng trà, có một manh mối không khớp…'
        ]},
        { q: 'Manh mối nào không khớp?', uses: ['markings', 'rose'], p: [
          'Trên mặt đất không chỉ có đất trồng, mà lẫn trong đó còn có cát và sỏi, hai thứ không nên có trong chậu hồng trà.',
          'Cát và sỏi không thể nằm sẵn trong chậu hoa, vậy chúng từ đâu ra?'
        ]},
        { q: 'Cát và sỏi từ đâu ra?', uses: ['newspaper'], p: [
          'Tờ báo trong túi người con trai vừa ướt vừa dính cát.',
          'Vậy chậu hoa vỡ chỉ là màn che mắt, dùng để che giấu hung khí thật, và thủ phạm trong vụ này là con trai ông Harold.'
        ]}
      ]
    },
    ending: { h: 'Một nắm cát', orig: 'A Handful of Sand', img: 'true',
      line: 'Hạt mầm oán hận vùi sâu trong đất, âm thầm bén rễ trong bóng tối. Cuối cùng, đóa hồng trà cũng đã nở.',
      p: [
        'Ông Harold không chịu cho con trai vay vốn mở cửa hàng, mà lại bỏ cả một khoản lớn ở phiên đấu giá để mua một cây hồng trà quý. Sự hoang phí ấy khiến người con oán hận cay đắng.',
        'Lòng hận thù cứ thế lớn dần, cho tới khi người con đợi lúc cha ngủ gật dưới nhà, rồi đánh vào sau đầu ông bằng một món hung khí làm từ giấy báo nhồi sỏi và cát.',
        'Để vụ tấn công trông như tai nạn, anh ta bê một chậu cây trong nhà ra, đập vỡ ngay dưới cửa sổ. Thế là hiện trường đã sẵn sàng, trông như một chậu hoa rơi từ trên cao trúng người cha.'
      ]},
    after: [
      { h: 'Đất không có cát', p: [
        'Thám tử nói với viên cảnh sát rằng chậu hoa không hề rơi trúng ông Harold, đó chỉ là trò che mắt. Bọc cát trong giấy báo rồi thấm đủ nước là có ngay một món hung khí đủ sức giết người, bởi thế tờ báo trong túi người con trai mới vừa ẩm vừa dính cát. Cô nói cái gì vậy, anh ta kêu lên, có mỗi mẩu giấy báo mà cũng bịa ra được!',
        'Cô đáp anh nói đúng, không có bằng chứng thì chỉ là đoán mò. Vậy nhờ viên cảnh sát mang mẩu báo về Sở xét nghiệm, xem vết ố trên đó có máu của ông Harold không nhé? Đánh cha xong, anh đổ cát ra đất rồi đập vỡ chậu hoa để che dấu vết. Chậu hoa chưa từng nằm trên bệ cửa sổ mà do anh lấy từ dưới nhà, còn cát và sỏi trên mặt đất là phần còn lại của món hung khí.',
        'Anh ta cãi rằng cô thì biết gì, nhà này mở tiệm hoa, đất trồng nào chẳng có cát với sỏi! Rồi anh ta quay sang em gái, bảo cô nói là anh đúng đi. Nhưng cô đáp anh sai rồi. Đất trồng tulip thì cần cát thô để thoát nước cho rễ khỏi úng, còn giống hồng này phải có đất ẩm, nhiều cát như thế nó sẽ héo rồi chết. Anh giận cha không cho vay tiền mở cửa hàng, giận cha không giao tiệm cho mình, vậy mà chưa bao giờ anh chịu…',
        'Đủ rồi, im đi! Anh ta gào lên rằng nếu tay cảnh sát kia không xía vào thì mình đã kịp bảo đảm lão già ngừng thở rồi, rằng ai cũng như lão, phán xét anh ta, coi thường anh ta! Viên cảnh sát ngắt lời, thế đủ rồi, về Sở mà than tiếp.',
        'Khi chỉ còn hai người, cô con gái vẫn không tin nổi anh mình oán cha tới vậy. Nếu Thám tử không tìm ra sự thật, dù cha cô có hồi phục thì sớm muộn gì anh cô cũng ra tay lần nữa. Thám tử cầu mong ông Harold sẽ tỉnh lại. Cô cảm ơn, bảo mình cũng mong thế, rồi vội chào Thám tử để kịp chuyến xe vào bệnh viện.'
      ]}
    ],
    alt: { h: 'Tai họa từ chậu hoa', orig: 'Flowerpot Misfortune', img: 'alt', p: [
      'Nếu chọn <span class="clue">Chậu hoa ngay dưới bệ cửa sổ</span> và <span class="clue">Hồng trà khó chiều</span>, lời giải sẽ là: bệ cửa sổ lầu một phơi ra nắng gió, mà ông Harold thì cưng bông hoa ấy, nên không đời nào ông lại đặt nó ở đó.',
      'Vậy chậu hoa rơi không phải tai nạn, mà có người cố tình đặt nó lên bệ cửa sổ để dựng một vụ tai nạn. Lúc sự việc xảy ra, người duy nhất có thể tới bên cửa sổ là con gái ông Harold.',
      'Tôi có làm gì đâu, cô con gái kêu lên. Đừng chối nữa, Thám tử nói, rồi bảo viên cảnh sát đưa cô ấy đi. Nhưng anh thắc mắc, cô con gái đang ốm, phải nằm nghỉ, trông yếu lắm. Cô thật sự tin cô ấy đủ sức bê một chậu hoa nặng như thế rồi thả cho trúng đến vậy sao?',
      'Thám tử đành nhận là không, vì trông cô ấy thế kia thì chậu rỗng cũng khó mà bê được xa. Nhưng nếu chậu hoa là hung khí thì phải có ai khác ngoài ông Harold đặt nó ở đó, hay là cô đã bỏ sót điều gì? Người anh sốt ruột chen vào rằng cha mình già lẫn rồi, có lúc quên cả nhà mình ở đâu, quên chỗ để chậu hoa thì có gì lạ. Vậy đành coi là một tai nạn đáng tiếc, viên cảnh sát nói, mong ông Harold tỉnh lại để kể rõ hơn. Anh ta gật ngay, rồi giục em gái đi nhanh, chậm nữa là lỡ chuyến xe cuối tới bệnh viện.'
    ]},
    clues: [
      { k: 'routine', vn: 'Thói quen mỗi ngày', en: 'Established Routine', d: 'Ngày nào ông Harold cũng tự lăn xe lăn xuống tầng dưới hóng gió, thỉnh thoảng lại ngủ gật một lúc.' },
      { k: 'trauma', vn: 'Chấn thương sau đầu', en: 'Blunt Force Trauma to the Back of the Head', d: 'Ông Harold bị một cú đánh mạnh vào sau gáy, bị thương nặng, đang nguy kịch và hôn mê.' },
      { k: 'windowsill', vn: 'Chậu hoa ngay dưới bệ cửa sổ', en: 'Flowerpot Aligned With the Window Sill', d: 'Chỗ chậu hoa vỡ nằm ngay dưới cửa sổ lầu một. Lúc sự việc xảy ra, trên lầu chỉ có con gái ông Harold.' },
      { k: 'rose', vn: 'Hồng trà khó chiều', en: 'High-Maintenance Tea Rose', d: 'Hồng trà nổi tiếng khó chiều: cần đất trộn xơ dừa, lá thông và than bùn, tuyệt đối không có cát, cần ánh sáng vừa phải và phải tránh nắng gắt.' },
      { k: 'markings', vn: 'Dấu vết trên mặt đất', en: 'Markings on the Ground', d: 'Hiện trường bừa bộn: đất, cát mịn và sỏi vương vãi cạnh những mảnh chậu vỡ.' },
      { k: 'newspaper', vn: 'Tờ báo dính cát', en: 'Sand-Covered Newspaper', d: 'Một cục giấy báo ẩm vo tròn thu được từ con trai ông Harold, bám đầy hạt cát mịn.' }
    ]
  },
  {
    id: 'the-vanishing-silhouette',
    code: 2018,
    title: 'Bóng người biến mất',
    orig: 'The Vanishing Silhouette',
    chain: 'Vụ lẻ',
    place: 'Bridgehead · Phố Morgue',
    board: A + 'boards/board-2018.webp',
    lqip: A + 'boards/board-2018-lqip.webp',
    cloth: '#1e2233', foil: '#e6cfc8', accent: '#c8424f',
    deck: 'Một bóng áo đỏ treo trên xà nhà, chưa đầy mười phút sau đã biến mất.',
    brief: 'Một bà cụ thấy bóng một người phụ nữ treo cổ, nhưng chưa đầy mười phút sau bóng ấy đã biến mất. Ngôi nhà đó chỉ có hai anh em trai sống. Vậy người phụ nữ ấy đã đi đâu?',
    story: [
      { h: 'Lời thề của bà cụ', p: [
        'Ở Bridgehead trên phố Morgue, người ta đang cãi nhau ầm ĩ, và một bà cụ khăng khăng thề rằng mình đã tận mắt thấy một người đàn bà treo cổ.',
        'Chừng ấy chưa đủ để kết luận gì, nhất là khi cảnh sát đã xác nhận trong nhà hai anh em kia không có người phụ nữ nào. Vì thế Thám tử nghe viên cảnh sát đang bối rối kể lại trước.',
        'Theo lời bà cụ, lúc rạng sáng bà nhìn qua ô cửa sổ để mở của nhà kho nhà hai anh em, thấy bóng mờ một người phụ nữ mặc đồ đỏ đung đưa trên xà nhà. Bà vào nhà gọi điện báo Sở Cảnh sát, nhưng đến khi quay ra thì cái bóng đã biến mất. <span class="clue" data-clue="testimony">Lời khai của bà cụ.</span>',
        'Nắm được đầu đuôi rồi, Thám tử tự mình nói chuyện với ba người trong cuộc.',
        'Người anh mở một tiệm may. Hôm qua anh đi công việc cả ngày, về nhà là đi ngủ ngay, và người đánh xe chở anh về xác nhận anh về một mình. Chỉ có điều, anh từng cãi nhau với bà cụ. <span class="clue" data-clue="elder">Hành tung của người anh.</span>',
        'Tiệm may ấy nhận sửa và vá quần áo, khách gửi đồ ở tiệm để người anh làm, xong thì tới lấy. Hôm qua tiệm đóng cửa, hôm nay vẫn mở như thường. <span class="clue" data-clue="shop">Tiệm may của người anh.</span>',
        'Còn người em là sinh viên. Hôm qua cậu đi dự một bữa tiệc ở trường đại học và về nhà trước anh, bạn học xác nhận cậu rời tiệc một mình. Cậu gần như không quen bà cụ. <span class="clue" data-clue="younger">Hành tung của người em.</span>'
      ]},
      { h: 'Hai ô cửa sổ', p: [
        'Hỏi chuyện xong thì đến lúc xem hiện trường. Theo lời khuyên của viên cảnh sát, Thám tử ra con hẻm bên ngoài xem mấy ô cửa sổ trước.',
        'Ở đó, giấy tờ vương vãi trên đá lát đường, trông như sổ sách của tiệm may. Sao chúng lại ra tận ngoài này? Cô mang trả cho người anh, và anh xác nhận chúng vốn được cất trong nhà kho. <span class="clue" data-clue="papers">Giấy tờ ngoài cửa sổ.</span>',
        'Nhà kho là căn phòng ngoài cùng bên phải trên lầu một, nên cô lên xem kỹ hơn. Khung cửa sổ khá hẹp, người lớn không lách qua được. Nhưng căn phòng có hai cửa sổ đối diện nhau, mở cả hai thì gió lùa qua rất mạnh. <span class="clue" data-clue="windows">Cửa sổ nhà kho.</span>',
        'Vậy là manh mối đã đủ, đến lúc ghép chúng lại.'
      ]}
    ],
    deduction: {
      intro: 'Đã rõ trong nhà hai anh em không có người phụ nữ nào. Vậy người phụ nữ treo cổ mà bà cụ nói mình thấy là ai?',
      steps: [
        { q: 'Bà cụ đã thấy gì?', uses: ['shop'], p: [
          'Bằng chứng cho thấy trong nhà không có phụ nữ, còn cái bóng bà cụ thấy thì mờ nhạt, nên rất có thể bà đã nhầm một vật có hình dáng tương tự thành một người phụ nữ. Mà vật như thế thì nhà này đâu thiếu, vì người anh mở tiệm may.',
          'Thứ bà cụ thật sự thấy là một chiếc váy dài màu đỏ của tiệm may dưới nhà. Nhưng sao bà lại nhầm một chiếc váy thành cái xác, và vì sao chiếc váy lại treo trong nhà kho?'
        ]},
        { q: 'Vì sao chiếc váy trông như một cái xác?', uses: ['windows', 'testimony'], p: [
          'Nhà kho có hai cửa sổ đối diện, mở toang cả hai sẽ tạo luồng gió lùa, mà theo lời bà cụ, cái bóng đỏ lơ lửng giữa không trung, đung đưa qua lại. Một chiếc váy treo thì chẳng có gì lạ, nhưng chính gió thổi qua phòng đã khiến bà tưởng mình thấy một cái xác đung đưa.',
          'Bình thường chẳng cần mở cả hai cửa sổ, nên có vẻ chiếc váy này cần được phơi thật kỹ. Và việc mở cả hai cửa sổ còn gây ra một chuyện khác…'
        ]},
        { q: 'Luồng gió còn gây ra chuyện gì?', uses: ['papers'], p: [
          'Sổ sách và giấy tờ của tiệm nằm vương vãi dưới cửa sổ nhà kho. Luồng gió đủ mạnh để làm chiếc váy nặng tung bay thì cũng thổi bay được giấy tờ cất trong phòng.',
          'Người mở cửa sổ có phải chính người thợ may không? Chắc chắn không, vì mất sổ sách là tiệm may lụn bại, anh ta không đời nào liều lĩnh với kế sinh nhai của mình như thế. Vậy vì sao cả hai cửa sổ lại bị mở toang?'
        ]},
        { q: 'Ai cần mở cả hai cửa sổ?', uses: ['younger'], p: [
          'Người còn lại trong nhà là người em, và tối qua cậu đi uống rượu ở một bữa tiệc.',
          'Tới đây, mọi chuyện đã rõ.'
        ]}
      ]
    },
    ending: { h: 'Kẻ trộm trong nhà', orig: 'A Thief in the Family', img: 'true',
      line: 'Một người phụ nữ biến mất không dấu vết. Một tội ác chưa từng xảy ra. Sự thật ta đi tìm không ở tận chân trời, mà ở ngay trước mắt.',
      p: [
        'Viên cảnh sát bối rối báo với Thám tử rằng bà cụ thấy choáng váng nên đã về nhà nghỉ, rồi hỏi vụ án tới đâu rồi.',
        'Người cần phơi chiếc váy chính là người em. Nhân lúc anh trai đi công việc, cậu lén “mượn” chiếc váy của một vị khách trong tiệm để mặc đi dự tiệc, rồi để nó ám đầy mùi rượu.',
        'Mà vị khách lại hẹn tới lấy váy ngay hôm nay. Vì vậy cậu treo nó trong nhà kho, mở cả hai cửa sổ suốt đêm cho bay hết mùi, rồi lúc rạng sáng lén đưa về chỗ cũ trước khi anh trai mở tiệm.',
        'Còn vì sao cậu lại lấy một chiếc váy phụ nữ thì người anh nên nghe chính miệng cậu kể. Có điều lúc rạng sáng, chiếc váy đỏ đung đưa trong gió sớm đã bị bà cụ hàng xóm tưởng là một người treo cổ.'
      ]},
    alt: { h: 'Trò đùa độc ác', orig: 'A Malicious Prank', img: 'alt', p: [
      'Nếu chọn <span class="clue">Hành tung của người anh</span> và <span class="clue">Lời khai của bà cụ</span>, lời giải sẽ là: nói chuyện với người thợ may thì thấy rõ anh và bà cụ có hiềm khích, anh để bụng bà từ lâu.',
      'Một chiếc váy dài màu đỏ treo trên cao rất dễ bị tưởng là cái xác, mà ở tuổi bà cụ, cú sốc như thế có thể lấy mạng người. Theo hướng này, người anh từng xung đột với bà cụ nên đã treo chiếc váy trong nhà kho để dọa bà, thậm chí… dọa cho bà chết khiếp.'
    ]},
    clues: [
      { k: 'shop', vn: 'Tiệm may của người anh', en: 'Elder Brother\'s Tailor Shop', d: 'Tiệm may nhận sửa và vá quần áo. Khách gửi đồ ở tiệm để người anh làm, xong thì tới lấy. Hôm qua tiệm đóng cửa, hôm nay vẫn mở như thường.' },
      { k: 'windows', vn: 'Cửa sổ nhà kho', en: 'Storage Room Windows', d: 'Nhà kho có hai cửa sổ đối diện nhau, mở cả hai thì gió lùa rất mạnh. Không cửa nào đủ rộng cho người chui qua.' },
      { k: 'testimony', vn: 'Lời khai của bà cụ', en: 'Old Lady\'s Testimony', d: 'Lúc rạng sáng, qua ô cửa sổ để mở của nhà kho nhà hai anh em, bà cụ thấy bóng mờ một người phụ nữ mặc đồ đỏ đung đưa trên xà nhà. Bà vào nhà gọi điện báo Sở Cảnh sát, quay ra thì cái bóng đã biến mất.' },
      { k: 'elder', vn: 'Hành tung của người anh', en: 'Elder Brother\'s Whereabouts', d: 'Người anh mở tiệm may, hôm qua đi công việc cả ngày, về nhà là đi ngủ ngay. Người đánh xe chở anh về xác nhận anh về một mình. Anh từng cãi nhau với bà cụ.' },
      { k: 'papers', vn: 'Giấy tờ ngoài cửa sổ', en: 'Documents Outside the Window', d: 'Giấy tờ sổ sách của tiệm may nằm vương vãi trên mặt đất bên ngoài cửa sổ nhà kho. Người anh xác nhận chúng vốn được cất trong phòng ấy.' },
      { k: 'younger', vn: 'Hành tung của người em', en: 'Younger Brother\'s Whereabouts', d: 'Người em là sinh viên. Hôm qua cậu đi dự một bữa tiệc ở trường đại học và về nhà trước anh. Bạn học xác nhận cậu rời tiệc một mình. Cậu gần như không quen bà cụ.' }
    ]
  },
  {
    id: 'extraterrestrial-tales',
    code: 4002,
    title: 'Giai thoại người ngoài hành tinh',
    orig: 'Extraterrestrial Tales',
    chain: 'Vụ lẻ',
    place: 'Central Toroid · Phố Four Crowns',
    board: A + 'boards/board-4002.webp',
    lqip: A + 'boards/board-4002-lqip.webp',
    cloth: '#1b1e2a', foil: '#dde2f0', accent: '#7b5fc6',
    deck: 'Ai cũng thề đã thấy chúng: những sinh vật đến từ ngoài kia, xuyên qua tường, biết hát. Chẳng ai hỏi chúng chui ra từ đâu.',
    brief: 'Trên phố Four Crowns, chuyện sự sống ngoài hành tinh lại được bàn tán sôi nổi. Nhiều người quả quyết đã tận mắt thấy những sinh vật từ ngoài kia, và lời đồn mỗi ngày một lan rộng. Người ngoài hành tinh có thật, hay chỉ là chuyện bịa? Chỉ có lần theo manh mối mới tìm ra câu trả lời.',
    story: [
      { h: 'Người bạn biết hát', p: [
        'Ở Quảng trường Đài phun nước, một người đàn ông đang cuống quýt can một cô bé, vì cô định nửa đêm lẻn tới Central Toroid một mình. Cô bé cãi rằng cô đâu có đi một mình, bạn cô sẽ ra đón, đi đâu bạn cũng theo.',
        'Người đàn ông hiểu ngay “bạn” ấy là ai, lại là mấy con “người ngoài hành tinh”, toàn chuyện đồn nhảm. Nhưng cô bé vẫn khăng khăng. Cô chơi đàn cho bạn nghe ở quảng trường Toroid, rồi bạn bước ra và cất tiếng hát, nên bạn sẽ không bao giờ làm hại cô, vì đó là người bạn thân nhất trên đời của cô. <span class="clue" data-clue="girl">Lời kể của cô bé.</span>',
        'Nếu cô bé nói thật thì cái “thực thể” kia biết đáp lại tiếng đàn. Nghe cũng lạ, nên Thám tử quyết định tìm hiểu xem ở Central Toroid đang có chuyện gì.'
      ]},
      { h: 'Bốn góc Central Toroid', p: [
        'Lời đồn lan nhanh thế này thì cánh phóng viên hẳn đã nhảy vào cuộc. Quả nhiên, ở ki-ốt tạp hóa phía tây nam Central Toroid, Thám tử tìm thấy một tờ báo đăng tấm ảnh do một nhóm thiếu niên mê chuyện huyền bí chụp được, bắt đúng khoảnh khắc “thực thể” đi xuyên qua một bức tường đặc. <span class="clue" data-clue="kiosk">Kiệt tác của Wonder Squad.</span>',
        'Cạnh bức tường Silverium tương tác ở phía bắc lại có một chuyên mục báo khác, bàn về những lần người ta bắt gặp các sinh vật lạ. Tác giả tin chúng là những “thực thể” đến từ vũ trụ xa xôi, những tồn tại siêu việt từ bên ngoài Argent Strand. <span class="clue" data-clue="wall">Bài báo cạnh bức tường tương tác.</span>',
        'Nhưng báo chí thì viết gì chẳng được, thứ Thám tử cần là người tận mắt chứng kiến. Ở ngã tư phía nam, nơi giới quý tộc và người có tiếng hay tụ tập, cô gặp một người đàn ông đang làm đơn đòi bảo hiểm, vì vợ ông bị “thực thể” bắt cóc trong lúc đi mua sắm ở Toroid Spine. Vừa mất vợ mà nét mặt ông lại thảnh thơi một cách lạ lùng. <span class="clue" data-clue="claimant">Người chồng đòi bảo hiểm.</span>',
        'Ở bãi thí nghiệm Fulmen phía bắc, một chàng trai kể rằng lúc ghé Central Toroid, anh bị một khối gì đó hình vũng nước bám theo. Anh vừa dứt lời thì Thám tử tận mắt thấy cái “vũng nước” ấy biến hình và lao tới, và hình dạng của nó khớp với những gì người ta tả về “thực thể”. <span class="clue" data-clue="puddle">Vệt loang biết bò.</span>'
      ]},
      { h: 'Tấm ảnh hai năm trước', p: [
        'Ở Central Toroid, một quý bà ăn vận sang trọng gọi giật Thám tử lại, hỏi có phải cũng tới xem “thực thể” không. Bà có một món mà cô chắc chắn sẽ muốn mua, một bằng chứng có thể là chìa khóa của bí ẩn người ngoài hành tinh.',
        'Bà kể chuyện, giọng chẳng mấy ngượng ngùng. Vài năm trước, để có bằng chứng chồng ngoại tình, bà thuê thợ chụp ảnh rình chụp, và một trong những tấm ảnh ấy tình cờ bắt được cái gọi là “thực thể”. Gần đây lục lại đồ của chồng, bà mới nhớ ra nó. Chuyện xấu hổ thì đã qua lâu, nhưng nghĩ tới giá trị của tấm ảnh, tim bà lại đập rộn.',
        'Vậy là “thực thể” đã xuất hiện ở Central Toroid từ hai năm trước. Bà còn nhớ hồi đó điện cũng bị cắt để sửa chữa. Gã chồng bội bạc biết rõ bà sợ bóng tối mà vẫn bỏ bà một mình giữa lúc mất điện, bảo là đi “xem người ta sửa”, để rồi bị thợ chụp ảnh bắt quả tang.',
        'Thám tử chỉ ra rằng bà giữ phim gốc, muốn in bao nhiêu bản “bằng chứng” để bán cho kẻ cuồng tín cũng được. Bà chẳng chối, một tấm hay một trăm tấm thì đó vẫn là ảnh thật. Cuối cùng bà dúi tấm ảnh cho Thám tử rồi đuổi đi, dặn đừng bao giờ quay lại. <span class="clue" data-clue="photo">Một tấm ảnh cũ.</span>',
        'Central Toroid, mất điện, người ngoài hành tinh… Nghĩ theo hướng ấy, không lâu sau Thám tử tìm được một tờ thông báo. Vì van xả áp và đường ống đã cũ, Central Toroid sẽ được bảo trì và thử áp suất trong bảy ngày, bắt đầu từ ngày mùng ba, và trong thời gian đó, khu Toroid Spine bị cắt điện từ 23 giờ đến 3 giờ sáng. Central Toroid cấp phần lớn điện cho khu High Peers, nên hiếm khi nó phải ngừng như vậy. Tờ thông báo có từ đầu tháng, trước khi lời đồn về “thực thể” rộ lên, và không quên khen UMI chăm chút cho công trình biểu tượng của Silvernia. <span class="clue" data-clue="outage">Thông báo cắt điện theo kế hoạch.</span>'
      ]},
      { h: 'Đêm mất điện', p: [
        'Trên phố, một người đàn ông đang đi xin chữ ký, vì theo ông, vụ mất điện ở Toroid Spine gây ra đủ thứ phiền toái, lẽ ra cư dân phải được bồi thường. Ông ghi tên Thám tử vào bản kiến nghị rồi kể tiếp rằng hàng hóa liên tục biến mất, còn khách khứa thì vãn hẳn. Đèn mà còn sáng thì ai dám lấy đồ? Có một chủ tiệm ngay cạnh tòa nhà UMI chán tới mức định bán tiệm bỏ đi.',
        'Ban ngày, cửa tiệm ấy trông chẳng có gì khác thường, nên Thám tử quyết định chờ tới đêm.',
        'Giữa đêm, trong bóng tối, một tiếng kêu thất thanh vang lên. Một người phụ nữ đang lóng ngóng bò dưới đất, vụng về, chẳng giống người quen làm việc chân tay, quanh cô là bánh mì, rau xà lách, sữa sắp hết hạn, toàn hàng của tiệm. Trên tay cô là một chiếc nhẫn cưới trông quen quen. Nửa đêm ôm hàng của tiệm mà chẳng phải người làm, có lẽ cô chính là lý do hàng hóa biến mất.',
        'Thám tử lại gần hỏi có cần giúp không. Người phụ nữ mừng rỡ, nhờ nhặt hết chỗ đồ lên và xếp theo hạn dùng, than rằng mình đã phải làm việc này suốt nửa tháng nay. Nhưng chưa nói hết câu, cô hét lên, đập vỡ thứ gì đó xuống đất rồi quay đầu bỏ chạy, và chỉ khoảnh khắc sau, mấy “thực thể” hiện ra như từ hư không.',
        'Đuổi theo người phụ nữ, Thám tử chạm mặt một người đàn ông lắp bắp bảo đừng lại gần. Đó là ông Bell, chính người đã đi đòi bảo hiểm cho người vợ “bị bắt cóc”.',
        'Thám tử chưa vạch trần ngay mà làm như đã hiểu ra, rằng người phụ nữ này hẳn là nhân tình ông Bell lén lút qua lại bấy lâu. Người phụ nữ nổi đóa, hóa ra ông dám đi trăng hoa trong khi cô ở đây nhịn đói! Ông Bell cuống lên thề thốt với vợ rằng không hề có chuyện đó, thế là khỏi phải hỏi thêm, cô chính là bà Bell. Hai vợ chồng đã dựng chuyện người ngoài hành tinh bắt cóc để lừa tiền công ty bảo hiểm. Bà Bell còn đề nghị chia tiền bảo hiểm sáu bốn, trong khi ông Bell van xin, vì lộ chuyện là ông mất việc.',
        'Thám tử chẳng màng tiền bất chính, chỉ muốn hỏi vài câu. Ông Bell không hiểu những “thực thể” dính dáng gì tới việc bảo trì Toroid Spine, chúng đến từ Argent Strand cơ mà. Nhưng ông có biết một chuyện, là đúng khoảng thời gian chúng xuất hiện, UMI đã dỡ một số thiết bị cũ khỏi Toroid Spine và đem cất vào kho.',
        'Thám tử bắt hai vợ chồng sáng ra phải tới Sở Cảnh sát khai thật vụ bắt cóc, và trả lại từng đồng cho những cửa tiệm họ đã lấy đồ. Vợ chồng Bell tưởng mình chỉ đang giả làm “thực thể” bằng một mánh khóe với Reactor, nhưng biết đâu những “thực thể” ấy từ đầu đã là Silverillia? Muốn biết thì phải ghé thăm nhà kho của UMI.'
      ]},
      { h: 'Nhà kho của UMI', p: [
        'Trong nhà kho chứa thiết bị cũ, Thám tử thấy một khối vật chất Silverium loang ra như vũng nước, giống hệt thứ đã tấn công cô ở Central Toroid.',
        'Lục tìm thêm, cô thấy một văn bản của công ty. Theo đó, van xả áp ở Central Toroid bị vỡ khiến Silverillia tràn ra ngoài, và giai đoạn đầu của khủng hoảng đã được khống chế. Văn bản thừa nhận đây là một sự cố an toàn công nghiệp nghiêm trọng, nhưng nhờ hợp tác với giới học thuật, báo chí văn hóa và các tổ chức cơ sở, UMI đã khéo lái sự chú ý của công chúng sang một câu chuyện ngoài hành tinh đầy lãng mạn, đến mức người dân đón nhận Silverillia rò rỉ như “thực thể” bí ẩn từ vũ trụ. Một cuộc khủng hoảng suýt hủy hoại danh tiếng công ty đã được xóa sạch, lại còn làm phong phú đời sống văn hóa của Silvernia. Văn bản tự khen đó là một nước đi đôi bên cùng có lợi, đúng tầm trách nhiệm của một doanh nghiệp đầu ngành. <span class="clue" data-clue="statement">Văn bản của cấp quản lý UMI.</span>',
        'Đúng lúc ấy, “thực thể” lại trồi lên từ vũng loang. Hạ được nó, Thám tử không khỏi nghĩ rằng thứ Silverillia nguy hiểm, có thể tấn công người thường bất cứ lúc nào như thế này, lại được UMI gọi là một “tác động tích cực”. Đã tới lúc chấm dứt chuyện “người ngoài hành tinh” vô lý này.'
      ]}
    ],
    deduction: {
      intro: 'Có người coi chúng là bạn, có người coi là tai họa, lại có người coi là món hàng. Vậy những “thực thể” ở Central Toroid thực ra là gì?',
      steps: [
        { q: '“Thực thể” xuất hiện ở đâu?', uses: ['kiosk', 'claimant', 'wall', 'puddle', 'girl'], p: [
          'Tấm ảnh trên báo, bài chuyên mục, lời kể của chàng trai ở bãi thí nghiệm và của cô bé ở quảng trường đều quanh quẩn ở Central Toroid. Người chồng đòi bảo hiểm còn nói rõ vợ ông mất tích ở Toroid Spine.',
          'Vì vậy, dù “thực thể” đến từ đâu, bước tiếp theo hợp lý nhất là tìm hiểu Toroid Spine.'
        ]},
        { q: 'Toroid Spine có gì đặc biệt?', uses: ['outage', 'photo'], p: [
          'Tờ thông báo cho biết Toroid Spine bị cắt điện về đêm để bảo trì đường ống xả áp. Còn tấm ảnh cũ chụp được “thực thể” từ hai năm trước, cũng vào ban đêm và cũng giữa lúc mất điện.',
          'Vậy “thực thể” đã có mặt sớm hơn nhiều người tưởng, và chỉ xuất hiện mỗi khi mất điện. Công ty hẳn phải lưu hồ sơ từng lần cắt điện như thế.'
        ]},
        { q: 'Vì sao mất điện thì “thực thể” xuất hiện?', uses: ['statement'], p: [
          'Văn bản trong kho của UMI nói rõ, đường ống xả áp bị vỡ nên Silverillia từ bên trong tràn ra. Thay vì xử lý đến nơi đến chốn, cấp quản lý của UMI lại làm ngơ, rồi còn đổ thêm dầu vào lửa bằng câu chuyện người ngoài hành tinh.',
          'Như vậy, những “thực thể” bị đồn là đến từ vũ trụ thực chất chỉ là Silverium bất ổn rò ra từ dưới lòng Toroid Spine.'
        ]}
      ]
    },
    ending: { h: 'Những vị khách từ đường ống', img: 'statement',
      line: 'Những sinh vật bí ẩn được đồn là đến từ hành tinh khác, hóa ra lại sinh ra từ lòng tham và bản tính con người.',
      p: [
        'Dưới lòng Toroid Spine, đường ống xả áp vỡ toác khiến chất thải công nghiệp lẫn Silverium bất ổn tuôn ra, rồi bị người ta nhầm tưởng là sinh vật có tri giác đến từ vũ trụ xa xôi.',
        'Có người coi chúng là niềm tin, có người lại thấy ở chúng một con đường làm giàu, nên lời đồn cứ thế lan nhanh như lửa bén, cho tới khi màn hạ và sự thật lộ diện. Nhưng ở Silvernia, sự thật chỉ như một làn sương thoảng qua, để lại sau lưng cả nghìn câu chuyện của cả nghìn tâm hồn khao khát.'
      ]},
    clues: [
      { k: 'kiosk', vn: 'Kiệt tác của Wonder Squad', en: 'Wonder Squad\'s Magnum Opus', d: 'Một nhóm thiếu niên mê chuyện huyền bí chụp tấm ảnh này gần Central Toroid. Tấm ảnh bắt được đúng khoảnh khắc “thực thể” đi xuyên qua một bức tường đặc.' },
      { k: 'claimant', vn: 'Người chồng đòi bảo hiểm', en: 'Husband Files Claim', d: 'Một người đàn ông làm đơn đòi bảo hiểm vì vợ bị “thực thể” bắt cóc trong lúc đi mua sắm ở Toroid Spine. Vừa mất vợ mà nét mặt ông lại thảnh thơi lạ lùng.' },
      { k: 'wall', vn: 'Bài báo cạnh bức tường tương tác', en: 'Article Near the Interactive Wall', d: 'Một chuyên mục báo bàn về những lần bắt gặp sinh vật lạ gần đây. Tác giả tin chúng là những “thực thể” đến từ vũ trụ, những tồn tại siêu việt từ bên ngoài Argent Strand.' },
      { k: 'puddle', vn: 'Vệt loang biết bò', en: 'The Creeping Stain', d: 'Một chàng trai kể lúc ghé Central Toroid đã bị một khối hình vũng nước bám theo. Thám tử tận mắt thấy cái “vũng nước” ấy biến hình, trông giống hệt những gì người ta tả về “thực thể”.' },
      { k: 'girl', vn: 'Lời kể của cô bé', en: 'Young Lady\'s Testimony', d: 'Một cô bé đáng yêu từng gặp một trong những “thực thể” kỳ lạ. Theo lời cô, nó hiền lành: cô chơi đàn cho nó nghe, và nó đáp lại bằng một khúc hát của riêng mình.' },
      { k: 'outage', vn: 'Thông báo cắt điện theo kế hoạch', en: 'Planned Outage Notice', d: 'Thông báo gửi cư dân Central Toroid về đợt cắt điện để sửa các đường ống xả áp bị hỏng. Nó có từ trước khi người ta bắt đầu thấy “thực thể”.' },
      { k: 'photo', vn: 'Một tấm ảnh cũ', en: 'An Old Photograph', d: 'Một quý bà cho Thám tử xem tấm ảnh chụp “thực thể” từ hai năm trước. Ảnh chụp ban đêm, giữa lúc mất điện, chứng tỏ “thực thể” đã xuất hiện sớm hơn nhiều người tưởng.' },
      { k: 'statement', vn: 'Văn bản của cấp quản lý UMI', en: 'Statement From Middle Management', d: 'Văn bản công ty tìm thấy trong nhà kho, hé lộ sự thật đằng sau “thực thể” và những lần mất điện ở Toroid Spine: đường ống xả áp vỡ, Silverillia tràn ra. Cấp quản lý của UMI chọn làm ngơ, và vì thế càng đổ thêm dầu vào lửa.' }
    ]
  },
  {
    id: 'the-horseshoe-enigma',
    code: 4003,
    title: 'Bí ẩn móng ngựa',
    orig: 'The Horseshoe Enigma',
    chain: 'Vụ lẻ',
    place: 'Dayfair Way · South Church Quarter',
    board: A + 'boards/board-4003.webp',
    lqip: A + 'boards/board-4003-lqip.webp',
    cloth: '#2a2219', foil: '#efe2c2', accent: '#b8862f',
    deck: 'Một biểu tượng móng ngựa, một món quà đúng y điều mong ước. Ai cũng khen người hùng, chẳng ai để ý mình vừa mất gì.',
    brief: 'Dạo gần đây, phía nam Dayfair Way rộ lên chuyện những món quà kỳ lạ. Mỗi món đều mang biểu tượng móng ngựa cầu may, và món nào cũng hợp ý người nhận đến lạ. Người dân gọi vị ân nhân giấu mặt ấy là “Người hùng Móng ngựa”. Hắn là ai, và đang chơi trò gì?',
    story: [
      { h: 'Tờ báo bị giật', p: [
        'Ở South Church Quarter, Thám tử bắt gặp một tên côn đồ giật tờ báo của một đứa trẻ. Cô hỏi sao lại đi cướp báo của con nít, hắn chỉ gắt lên bảo kệ hắn, hắn thích giật thì giật.',
        'May mà tờ báo không suy suyển gì, và Thám tử đem trả lại cho đứa trẻ. Trên đó có một chuyên mục kể về những việc làm của “Người hùng Móng ngựa”. Quà của vị ân nhân bí ẩn này chẳng đáng bao nhiêu tiền, nhưng món nào cũng đúng thứ người nhận đang cần, nên ai nấy đều hết lời khen ngợi. <span class="clue" data-clue="column">Người hùng chu đáo.</span>',
        'Tò mò về vị “người hùng” ấy, Thám tử quyết định đi dọc Dayfair Way, gõ cửa từng nhà, lục từng con hẻm ở phía nam để tìm hiểu thêm.'
      ]},
      { h: 'Những món quà mang dấu móng ngựa', p: [
        'Ở chợ, bà Mita bán hàng rong khoe chiếc bàn mới, trên mặt in một biểu tượng may mắn to tướng. Hình móng ngựa sắc nét, nổi bật đến mức bà chẳng buồn bận tâm tới chỗ gia vị vừa biến mất. <span class="clue" data-clue="table">Chiếc bàn bất ngờ.</span>',
        'Ông Nelson, một người đã có tuổi, thì nhận được một lọ muối vẽ hình móng ngựa, và tin chắc đó là quà của đứa cháu trai đang học trường nội trú gửi về. <span class="clue" data-clue="salt">Tấm lòng hiếu thảo.</span>',
        'Còn nam diễn viên Torin có một hình móng ngựa trên mũ. Chi tiết ấy khéo kéo mắt khán giả về phía mình, nhờ thế che được một sự cố trên sân khấu, là chiếc bàn đạo cụ đã biến mất. <span class="clue" data-clue="hat">Chiếc mũ thời thượng nhất.</span>',
        'Ghép lại thì quà của “Người hùng Móng ngựa” toàn là đồ thường ngày, thứ người ta có thể nhặt được ngoài phố. Và điều đáng nói hơn là ai nhận quà thì cũng mất một món đồ khác.'
      ]},
      { h: 'Những kẻ dậy sớm ở Quảng trường Belfry', p: [
        'Giữa thứ người ta được và thứ người ta mất dường như có một mối liên hệ lạ lùng, nên Thám tử tới Học viện hỏi thêm ông Nelson. Tới lúc được hỏi, ông mới để ý chiếc mũ của mình đã mất. Nghĩ lại, ông đoán nó biến mất vào hôm có một cậu trai nhiệt tình chạy việc vặt giúp ông, và lần cuối có người thấy, cậu ta đang đi về phía Quảng trường Belfry. <span class="clue" data-clue="lad">Chàng trai tốt bụng.</span>',
        'Thám tử bèn xếp những thứ đã mất cạnh những thứ được tặng. Torin mất chiếc bàn đạo cụ thì bà Mita có bàn mới, bà Mita mất gia vị thì ông Nelson có lọ muối, còn ông Nelson mất mũ thì Torin lại có chiếc mũ in hình móng ngựa. Có vẻ quà của người này chính là món đồ người kia vừa mất.',
        'Trên bức tường bên ngoài Quảng trường Belfry có dán một tờ cảnh báo, tố cáo đám côn đồ trong vùng hay gây gổ ngoài đường. Theo những gì tờ giấy kể, trong số những người chúng nhắm tới có cả mấy người đã nhận quà móng ngựa. <span class="clue" data-clue="warning">Tờ cảnh báo.</span>',
        'Một cậu bán hàng, vốn sợ bị chúng làm tiền nên lúc nào cũng để mắt, kể rằng dạo này đám côn đồ hay lảng vảng ngoài phố từ lúc tờ mờ sáng, trong khi trước kia chưa tới trưa thì chẳng thấy mặt đứa nào. <span class="clue" data-clue="trail">Dấu vết đi lại.</span>',
        'Những người nhận quà lại sống cách nhau khá xa, vậy mà gần như cùng một giờ đều nhận được quà. Nếu “Người hùng Móng ngựa” chỉ có một người thì hắn phải phân thân mới làm nổi.',
        'Lần theo đám côn đồ ở Quảng trường Belfry, Thám tử tìm ra lời giải. Móng ngựa ngửa lên thì mang lại may mắn, úp xuống thì thành lời nguyền, vậy mà chúng lại hiểu ngược. Chúng lấy đồ của người này đem sang cho người kia, định đổ tội cho người vô can để gây hiềm khích, ai ngờ trò phá phách vụng về ấy, nhờ may mắn hết sức ngớ ngẩn, lại mang tới cho mọi người đúng thứ họ mong muốn. <span class="clue" data-clue="curse">Lời nguyền móng ngựa.</span>'
      ]}
    ],
    deduction: {
      intro: 'Một biểu tượng cầu may đi kèm những món quà như đo ni đóng giày cho từng người. “Người hùng Móng ngựa” là ai, và hắn đang chơi trò gì?',
      steps: [
        { q: 'Người nhận quà có điểm gì chung?', uses: ['column', 'table', 'salt', 'hat'], p: [
          'Chiếc bàn của bà Mita, lọ muối của ông Nelson hay chiếc mũ của Torin đều là đồ thường ngày, nhặt ngoài phố cũng được. Đồng thời, người nhận quà nào cũng mất một món đồ khác, như gia vị của bà Mita hay chiếc bàn đạo cụ của Torin.',
          'Muốn gỡ mối liên hệ giữa những món đồ này thì phải hỏi chính những người đã mất chúng.'
        ]},
        { q: 'Ai thực sự đang trao quà?', uses: ['lad', 'warning', 'trail'], p: [
          'Hỏi thêm ông Nelson thì vòng đổi đồ hiện ra, bàn của Torin sang bà Mita, lọ muối của bà Mita sang ông Nelson, còn mũ của ông Nelson sang Torin. Vậy ai đã chuyền chúng đi?',
          'Chiếc mũ của ông Nelson mất vào hôm có một cậu trai giúp ông, và cậu ta đi về phía Quảng trường Belfry. Theo tờ cảnh báo, đám côn đồ ở đó lại nhắm vào đúng những người đã nhận quà. Chúng còn bỗng dậy từ sáng sớm, trong khi quà được trao gần như cùng một giờ ở những nơi cách xa nhau, tức là phải có nhiều người cùng làm.',
          'Mọi bằng chứng đều chỉ về đám côn đồ ở Quảng trường Belfry. Nhưng côn đồ thì việc gì phải đi giúp người ta đổi quà?'
        ]},
        { q: 'Vì sao côn đồ lại thành người hùng?', uses: ['curse'], p: [
          'Vì chúng hiểu ngược ý nghĩa của móng ngựa, và thứ chúng tưởng là lời nguyền lại là biểu tượng may mắn. Chúng định gieo hiềm khích giữa hàng xóm với nhau, rốt cuộc chỉ vô tình làm thay việc của một vị ân nhân.',
          '“Người hùng Móng ngựa” chẳng qua là một sự hiểu lầm sinh ra từ một chuỗi trùng hợp.'
        ]}
      ]
    },
    ending: { h: 'Móng ngựa úp ngược', img: 'curse',
      line: 'Khi móng ngựa lật ngược, đến ác ý cũng khoác lên nụ cười của phúc lành.',
      p: [
        'Vị anh hùng hào hiệp được người người ca ngợi, hóa ra chỉ là một đám du côn nhỏ nhen làm hỏng chính trò phá hoại của mình. Còn người ta, khi đã có được thứ lòng mình thật sự mong, thì cũng chẳng mấy ai tiếc những món đồ vặt vãnh bị mất.',
        'Bề ngoài của thế gian hiếm khi là sự thật nằm bên dưới, mà lòng người thì chỉ cân đo chuyện được mất. Cơn sốt “Người hùng Móng ngựa” từng lan khắp khu phố, rồi cuối cùng cũng lắng xuống.'
      ]},
    clues: [
      { k: 'table', vn: 'Chiếc bàn bất ngờ', en: 'Surprise Table', d: 'Bà Mita bán hàng ở chợ khoe chiếc bàn mới, mặt bàn in một biểu tượng may mắn to tướng. Hình móng ngựa sắc nét, nổi bật đến mức bà chẳng bận tâm tới chỗ gia vị vừa mất.' },
      { k: 'column', vn: 'Người hùng chu đáo', en: 'The Considerate Hero', d: 'Một chuyên mục báo kể về những việc làm của Người hùng Móng ngựa. Quà của vị ân nhân bí ẩn chẳng đáng bao nhiêu, nhưng được khen hết lời vì món nào cũng đúng thứ người nhận cần.' },
      { k: 'salt', vn: 'Tấm lòng hiếu thảo', en: 'Proof of Filial Devotion', d: 'Một lọ muối vẽ hình móng ngựa. Ông Nelson, người nhận đã có tuổi, tin chắc đó là quà của đứa cháu trai đang học trường nội trú gửi về.' },
      { k: 'hat', vn: 'Chiếc mũ thời thượng nhất', en: 'Trendiest Hat', d: 'Trên mũ của nam diễn viên Torin có một hình móng ngựa. Chi tiết sân khấu ấy kéo sự chú ý của khán giả, che đi sự cố do chiếc bàn đạo cụ bị mất.' },
      { k: 'lad', vn: 'Chàng trai tốt bụng', en: 'Kindly Young Man', d: 'Tới lúc được hỏi, ông Nelson mới để ý mình mất chiếc mũ. Nghĩ lại, ông đoán nó mất vào hôm có một cậu trai nhiệt tình chạy việc vặt giúp ông. Lần cuối có người thấy, cậu ta đang đi về phía Quảng trường Belfry.' },
      { k: 'warning', vn: 'Tờ cảnh báo', en: 'Warning Letter', d: 'Tờ cảnh báo dán trên tường bên ngoài Quảng trường Belfry, tố cáo đám côn đồ trong vùng gây gổ ngoài đường. Theo những gì nó kể, mục tiêu của chúng có cả những người đã nhận quà móng ngựa.' },
      { k: 'trail', vn: 'Dấu vết đi lại', en: 'Trail of Movements', d: 'Một cậu bán hàng sợ bị làm tiền kể rằng dạo này đám côn đồ hay lảng vảng ngoài phố từ tờ mờ sáng. Trước kia, chưa tới trưa thì chúng hiếm khi ló mặt.' },
      { k: 'curse', vn: 'Lời nguyền móng ngựa', en: 'The Horseshoe Curse', d: 'Móng ngựa ngửa lên mang lại may mắn, úp xuống thì thành lời nguyền, và đám côn đồ đã hiểu ngược hoàn toàn. Chúng định đổ tội cho người vô can để gây hiềm khích, nhưng nhờ may mắn ngớ ngẩn, trò phá phách vụng về lại mang tới cho mọi người đúng thứ họ mong.' }
    ]
  }
];

// Thứ tự và số vụ: suy ra từ collections. Mỗi mục đánh số riêng từ 01, nên thêm vụ hay thêm mục mới
// không làm đổi số của mục khác. id (đường dẫn #…) và code (mã vụ trên Kaiden.gg, dùng đặt tên ảnh) là cố định.
const roman = n => ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'][n] || String(n);
{
  for (const col of collections) if (col.chapters) col.cases = col.chapters.flatMap(ch => ch.cases);
  const order = collections.flatMap(col => col.cases);
  cases.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
  for (const col of collections) col.cases.forEach((id, i) => {
    const c = cases.find(x => x.id === id);
    c.no = i + 1;
    c.col = col;
    // label: số lớn hiển thị trên tem, danh mục, trang đọc. Mục chia theo Chương thì đó là số Hồi.
    // acts ghi Hồi và các Cảnh (dùng khi đã nằm dưới đầu đề Chương); sub thêm Chương đứng trước.
    const ch = col.chapters?.find(x => x.cases.includes(id));
    c.label = String(ch ? c.act : c.no).padStart(2, '0');
    if (ch) {
      ch.vn = `Chương ${roman(ch.no)}`;
      c.acts = `Hồi ${roman(c.act)} · ${c.scenes}`;
      c.sub = `${ch.vn} · ${c.acts}`;
      c.chain = `${ch.vn} · ${ch.en}`;
    }
  });
}

// Đường dẫn cũ #vu-N (thứ tự đọc chung trước đây) chuyển sang id mới.
export const legacyIds = { 'vu-1': 'lorins-troubles', 'vu-2': 'death-of-a-writer', 'vu-3': 'one-pot-parted-fates', 'vu-4': 'in-the-name-of-love', 'vu-5': 'the-resurrection-mystery', 'vu-6': 'out-of-the-downpour', 'vu-7': 'between-meals', 'vu-8': 'legend-of-the-werehound', 'vu-9': 'the-scarlet-poison', 'vu-10': 'the-macabre-soiree', 'vu-11': 'between-breaths', 'vu-12': 'miracle-of-the-waterways', 'vu-13': 'death-of-an-artist', 'vu-14': 'the-gutter-wraith', 'vu-15': 'the-perfect-blend', 'vu-16': 'kith-kin-and-craftsmanship', 'vu-17': 'descriptive-notation', 'vu-18': 'where-theres-a-will', 'vu-19': 'the-potted-rose', 'vu-20': 'the-vanishing-silhouette', 'vu-21': 'extraterrestrial-tales', 'vu-22': 'the-horseshoe-enigma' };

export const clueImg = (c, k) => `${A}clues/clue-${c.code}-${k}.webp`;
