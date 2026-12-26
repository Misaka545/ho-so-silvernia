// Nội dung các vụ án. Lời dẫn và lời thoại do dự án viết lại bằng tiếng Việt, bám theo diễn biến trong game,
// không chép nguyên văn kịch bản. Tên gọi dịch từ bản tiếng Anh, có đối chiếu bản tiếng Trung để chọn nghĩa.
// Nguồn, ghi chú biên soạn và thuật ngữ nằm ở docs/devlog.md.
// Đoạn văn có thể chứa <span class="clue"> và <em>: nội dung tĩnh của dự án, không phải dữ liệu từ ngoài.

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
    cloth: '#221915', foil: '#ecd8bd', accent: '#c8642f',
    deck: 'Một nhà kho cháy rụi ở ngoại ô, mấy cái xác không ai nhận. Trên xác có một dấu hiệu Thám tử đã tìm suốt ba năm.',
    brief: 'Chánh thanh tra Lorin trao cho Thám tử một vụ án khó hiểu, tạm gọi là “Vụ tro tàn vô danh”. Trong một tòa nhà bỏ hoang ở ngoại ô, nhiều nạn nhân bị thiêu thành than. Chưa ai biết họ là ai, và hầu như không còn manh mối nào.',
    story: [
      { scene: 'Cảnh I · The Return', h: 'Trở về Silvernia', p: [
        'Ba năm trước, khinh khí cầu Evermore gặp nạn. Hugin, em trai và cũng là cộng sự của nữ Thám tử Munin, đã chết trong vụ ấy. Khí cầu rơi, chứng cứ mất sạch, đến Hoàng gia cũng đành thôi điều tra. Thứ duy nhất còn lại là viên đạn đã giết Hugin. Trên đó khắc một dấu hiệu lạ, và suốt ba năm Munin vẫn chưa tìm ra ý nghĩa của nó.',
        'Giờ cô trở về Silvernia, đúng lúc thành phố mở hội mừng nữ hoàng mới, Feliana, chính thức nắm quyền. Cờ hoa giăng khắp quảng trường, vậy mà đi giữa đám đông, Munin chỉ nghe toàn tiếng than thở. Sở Cảnh sát lập ra theo đạo luật an ninh của nữ hoàng quá cố chẳng ăn thua gì, người sói và băng đảng thì vẫn ở khắp nơi. Rồi có người nhận ra cô, và lời bàn tán đổi hướng. Đó chẳng phải người trên báo ba năm trước, “sao chổi khinh khí cầu” đấy ư?',
        'Cô tránh đám đông, ghé Memoir Bar. Người pha chế Argos pha cho cô một ly “City Wanderer”, vừa mạnh vừa ngọt, hợp để xoa dịu một tâm trí rối bời, rồi nhất định không lấy tiền. Theo ông, cả thành phố vẫn chờ ngày Thám tử quay lại.',
        'Một lúc sau thì Lorin tới. Nghe cô gọi mình là Chánh thanh tra, ông xua tay. Bù nhìn thì có. Sở Cảnh sát do quân đội chắp vá lên để thay các hiệp sĩ giữ trật tự, lúc nào cũng kẹt giữa lời phàn nàn của dân và ý muốn của người có quyền, mà vụ nghiêm trọng nào cũng thiếu người.',
        'Đã thế, giờ lại thêm một vụ lớn. Mấy người chết chỉ còn là tro, không tên tuổi, tới nay vẫn chưa ai đến nhận xác. Lorin muốn cô nhận vụ này, vì theo ông, cả Silvernia không ai phá án giỏi hơn cô.',
        'Munin chưa nhận lời ngay. Cô nói thật lý do mình quay về. Cô muốn lần theo dấu hiệu trên viên đạn, tìm ra kẻ đã giết em trai.',
        'Một tiếng thét ngoài phố cắt ngang câu chuyện. Trong đám đông dự hội có một tên người sói. Thám tử vạch mặt rồi đánh gục hắn ngay giữa phố, và trong lúc hỗn loạn còn kịp đỡ một vật đang rơi xuống đầu Pixy, đứa trẻ bán báo. Xong việc, Lorin hẹn cô ở nhà hàng phố bên để bàn tiếp.'
      ] },
      { scene: 'Cảnh II · Case File', h: 'Hồ sơ không tên', p: [
        'Tập hồ sơ Lorin đặt lên bàn nhà hàng rất mỏng. Sở Cảnh sát gọi nó là <span class="clue" data-clue="file">“Vụ tro tàn vô danh”</span>, và dù đã thử đủ hướng, họ vẫn chẳng tiến thêm được bước nào.',
        'Mấy tháng trước, ông kể, một tòa nhà bỏ hoang ở ngoại ô bốc cháy giữa đêm khuya. Một người sống gần đó thấy khói nên báo tin, lúc ấy ông vẫn còn tăng ca ở Sở. Điều duy nhất họ nắm được là hiện trường, và tất cả đều nằm trong này.',
        'Thám tử đọc xong rồi bước vào cung điện ký ức. Ở đó, những dòng ghi chép đủ để dựng lại hiện trường như thể cô đang đứng giữa nó.',
        'Vùng ngoại ô vắng vẻ của High Peers. Mái cao gấp mấy lần nhà ở, bên trong là khoảng không mênh mông. Vậy đây là <span class="clue" data-clue="warehouse">một nhà kho</span>.',
        'Vài vật bằng sắt có dấu hiệu chảy ra. Cô dừng lại ở chỗ này. Lửa thường chỉ nóng chừng sáu trăm độ, còn sắt phải tới khoảng một nghìn rưỡi độ mới chảy, mức mà ngay cả một Reactor nhiệt độ cao, cỗ máy chạy bằng kim loại lỏng Silverium, cũng không đạt nổi. <span class="clue" data-clue="iron">Thứ gì đã đốt nóng nơi này?</span>',
        'Mấy cái xác bên trong bị hủy hoại tới mức không thể biết tuổi hay danh tính, nhưng vị trí của chúng thì vẫn nói được đôi điều. Các thi thể <span class="clue" data-clue="bodies">nằm dồn vào nhau</span>, như thể lúc còn sống họ đã ngồi sát cạnh nhau. Giữa họ hẳn có liên hệ. Họ ở đó vì một lý do, chỉ là chưa biết có tự nguyện hay không.',
        'Cô cúi xuống gần hơn. Trên vài thi thể có những vết khắc lạ, vết nào cũng sâu hơn ba milimét. Và Munin nhận ra ngay thứ mình đang nhìn. <span class="clue" data-clue="mark">Đó là dấu hiệu trên viên đạn.</span>',
        'Vậy là không phải cô tìm tới vụ án này. Nó đã tìm tới cô. Những người nằm đây dính líu tới những kẻ đứng sau vụ tấn công khinh khí cầu.',
        'Cô xem tiếp. Lửa bắt đầu từ trong nhà, ngay cạnh các nạn nhân, nơi còn sót <span class="clue" data-clue="reactor">mấy mảnh Reactor</span>. Lửa bén sát bên mà không ai tìm cách dập. Nếu không phải tự tay phóng hỏa thì họ đã không còn cử động được từ trước khi nó bùng lên.',
        'Những chỗ quan trọng khác đều ngập trong gạch vụn, tưởng chẳng còn gì để khai thác. Nhưng khi nhìn mặt sàn nhạt màu ngay dưới mũi giày mình, cô thấy <span class="clue" data-clue="ash">lớp tro trông có gì đó không đúng</span>.',
        'Không đúng ở chỗ nào? Cô chưa kịp nghĩ cho ra thì cơn đau đầu ập tới. Munin khuỵu xuống giữa nhà kho dựng lại từ ký ức, bên tai văng vẳng giọng Hugin.',
        '– Sẽ ổn thôi.'
      ] },
      { h: 'Quy tắc hai người', p: [
        'Cô nhận vụ án. Trong đó có manh mối cô đang tìm, thế là đủ. Nhưng thấy cô vừa lên cơn đau, Lorin lại lo cho vết thương từ ba năm trước.',
        'Cô cam đoan đã nhận vụ nào thì theo tới cùng. Ông vẫn đưa ra quy tắc của Sở. Nhiệm vụ phải do một nhóm hai người đảm nhận, vì đi một mình mà gặp chuyện thì chẳng có ai yểm trợ. Nói cách khác, Thám tử cần một trợ lý.',
        'Được thôi, cô bèn đặt yêu cầu. Người ấy phải tự dẫn dắt được một cuộc điều tra, tốt nhất là đã góp sức trong vài vụ lớn, có thêm chứng nhận của Học viện Hoàng gia thì càng hay. Lorin than rằng người cỡ ấy ông chỉ biết có hai: chị em Munin và Hugin.',
        'Mặc cả một hồi, yêu cầu hạ xuống chỉ còn “biết đọc biết viết”. Lorin hứa sáng mai sẽ có người.',
        'Trên đường về, Pixy chạy tới cảm ơn cô đã cứu mình ở lễ hội. Đứa trẻ bán báo từng đọc chuyện của cô, và cho rằng cô chẳng phải “sao chổi khinh khí cầu” gì hết, mà là người hùng của lũ trẻ đường phố. Pixy dúi cho cô một món quà nhỏ, dặn dạo này phố xá không yên.',
        'Lời dặn ấy ứng nghiệm rất nhanh. Lát sau, trong hẻm có tiếng kêu cứu. Một băng côn đồ chặn đường, bảo Thám tử phải học xem ai mới là kẻ cầm trịch ở khu này. Kết cục, người dạy bài học ấy lại là cô.',
        'Về tới văn phòng thì đêm đã khuya, mọi thứ vẫn y như ngày cô đi. Chiếc bàn nơi hai chị em từng thi suy luận với nhau, ai thua thì phải tưới cây, vẫn còn đó. Ba năm không ai thua, cũng chẳng ai tưới. Cái cây đã héo khô từ lâu.'
      ] },
      { h: 'Giấc mơ trong biển lửa', p: [
        'Đêm ấy, Thám tử mơ thấy mình đứng trong chính văn phòng này, chỉ có điều không gian cứ xô lệch rồi kéo dài ra thành một mê cung. Hugin đi phía trước, gọi chị theo. Cô đuổi theo em giữa những cánh cửa hiện ra rồi biến mất.',
        '– Dù ngặt nghèo tới đâu, chị cũng sẽ tìm được em.',
        '– Em tin chị sẽ tìm được – Hugin đáp. – Vì đó là con đường duy nhất dẫn tới sự thật.',
        'Rồi mê cung sụp đổ. Những bóng hình lù lù hiện ra chặn đường, và khi đánh bật được chúng, Munin thấy mình đã đứng trong một nhà kho đang cháy rực. Giữa biển lửa, Hugin đỡ lấy chị. Chị đã tới được đây, cậu nói, nghĩa là chị đã nhận ra vụ án này nối liền với vụ khinh khí cầu ba năm trước.',
        'Cô níu áo choàng của em, xin em khoan đi. Cậu chỉ hẹn hai chị em sẽ gặp lại khi chị tìm ra toàn bộ sự thật, rồi quay lưng chạy, mất hút trong làn sương xanh bên ngoài cánh cửa đổ nát.',
        'Thám tử nhìn theo, và ánh mắt cô dừng lại ở mặt đất. Từ giữa nhà kho đang cháy, một hàng dấu chân sáng rực chạy thẳng ra phía cửa.',
        'Dấu chân, in trên tro. Mà tro thì chỉ có sau khi lửa đã cháy. Cuối cùng cô cũng hiểu lớp tro trong hồ sơ không đúng ở chỗ nào.',
        '<span class="clue" data-clue="escape">Có người đã thoát khỏi đám cháy.</span>'
      ] },
      { h: 'Ba ứng viên', p: [
        'Câu ấy bật ra khỏi miệng đúng lúc cô tỉnh dậy, và trước mặt là một cô gái lạ đang cuống quýt xin lỗi.',
        'Lorin cũng đã tới. Ông khen văn phòng sạch như mới, rồi giới thiệu ba ứng viên trợ lý. Người đầu tiên chính là cô gái ấy. Cô tên Alf, mang số 49 của MISS, viện chuyên đào tạo và cung cấp hầu gái lẫn quản gia cho giới quý tộc và nhà khá giả. Alf biết nấu ăn, dọn dẹp, đánh nhau, cần là có mặt ngay.',
        'Thám tử quan sát một lượt. Bảng tên ghi “MISS Maid 49”, chiếc Reactor còn mới tinh, bàn tay trắng mịn không một vết chai. Cô gái này chưa từng làm việc nặng. Hỏi chữ “miss” đánh vần ra sao thì Alf chịu, hỏi pha trà cần nước nóng bao nhiêu thì cũng chịu nốt. Alf khó mà hợp với vị trí trợ lý, nhưng cô vẫn xin thêm một cơ hội.',
        'Ứng viên thứ hai, theo lời Lorin, là một thư ký công ty mười năm kinh nghiệm. Vậy mà người đợi ở văn phòng lầu một lại là một cô gái tự xưng Red Rose, “bông hồng đỏ”, đã nghĩ sẵn cả mấy cái tên cho bộ đôi của hai người. Munin nhìn ra một Reactor nhỏ giấu dưới dạng đồ trang sức, đai súng dưới váy, thêm một món vũ khí sắc bén nữa. Đây là một mối nguy hơn là một trợ lý.',
        'Quả nhiên, Red Rose đã mượn quần áo của người thư ký thật rồi theo chân Lorin tới đây, chỉ để hỏi về vụ án đã kéo Thám tử trở về. Lorin vừa bước vào thì cô ta đã biến mất.',
        'Ứng viên cuối cùng đợi ở tầng trệt, nơi cửa sổ đã được lau sạch bóng. Chính cô lau, từ lúc Thám tử còn ngủ. Cô tên Ashley. Tóc chải gọn cho buổi phỏng vấn, người không mang Reactor, hai bàn tay quấn băng và có vết chai, chiếc váy thì sờn cũ. Một người quen làm việc nặng, và rất tằn tiện. Lorin buột miệng bảo cô trông không giống dân High Peers.',
        'Thám tử ra đề. Có một tập hồ sơ một trăm trang, mà một giờ nữa đã phải đi khám nghiệm hiện trường, cô sẽ sắp xếp thế nào?',
        'Ashley tính ra tốc độ đọc của mình đủ để lướt hết một trăm trang trong một giờ, và cô sẽ đọc hết. Khi sự thật còn chưa lộ ra thì chẳng ai biết chứng cứ nào vô ích để mà bỏ qua. Cô đã đoán trước câu hỏi này, bởi việc của trợ lý vốn là điều tra sơ bộ, ghi chép trong lúc điều tra và sắp xếp tư liệu sau đó.',
        'Lorin yên tâm ra về, thầm công nhận cô gái ở Gravelkin này không vô dụng như ông tưởng mà còn khá đáng tin. Ashley thì hẹn Thám tử nói tiếp ở quán cà phê phố bên.'
      ] },
      { scene: 'Cảnh III · Assistant', h: 'Câu đố của Ashley', p: [
        'Voicepipe Café mới mở mà đã đông khách, nghe nói vì giới quý tộc High Peers hay tụ tập ở đây bàn chuyện quốc gia lẫn chuyện riêng tư. Để Thám tử nắm lại tình hình sau ba năm xa cách, Ashley kể những gì đọc được trên báo.',
        'Lễ hội vừa rồi là để mừng nữ hoàng Feliana chính thức trị vì, sau khi tể tướng thôi nhiếp chính. Việc đúc tiền và các mạch Silverium vẫn nằm trong tay hoàng gia và quý tộc, nhưng từ khi United Mining Industry sản xuất Reactor hàng loạt, UMI đã thành đối thủ đáng gờm của giới quý tộc cũ. Còn về phần mình, Ashley mới tốt nghiệp nên không đòi lương. Cô chỉ mong Thám tử giúp gỡ một bí ẩn.',
        'Cô chưa kịp nói đó là bí ẩn gì thì một cậu thanh niên chen vào. Đó là Grimm, phóng viên ảnh từng bám theo các vụ của Thám tử, giờ tới trách cô đã bỏ đi biệt ba năm, ngay khi trong tay cậu đang có vụ án lớn nhất đời. Rồi cậu quay sang khuyên Ashley tìm việc khác, kẻo cũng chết thảm như người trợ lý trước, rơi cùng khí cầu, nổ tung, cháy thành tro.',
        '– Đừng đem người chết ra đùa – Ashley gắt.',
        'Grimm chẳng bận tâm. Cậu sắp ghi tên mình vào lịch sử bằng một bản tin thật sự, chứ không phải chuyện phiếm hay bài quảng cáo cho UMI.',
        'Đợi Grimm đi khỏi, Ashley mới kể câu đố của mình, thứ cô gọi là “Bí ẩn bạc bị trộm”. Một người giàu cất bạc trong một chiếc két kiên cố, còn chiếc chìa duy nhất thì lúc nào cũng để cạnh gối. Vậy mà tới khi mở két, bên trong chỉ còn ít vụn bạc, dù không ai đụng vào chìa khóa. Câu đố có lời giải, nhưng cô muốn nghe lời giải của Thám tử. Thế là người được phỏng vấn đã thành người phỏng vấn.',
        'Về tới văn phòng, Alf khoe mình mới đuổi một thằng nhóc dám đụng vào đồ của cô, rồi mời một tách trà tự pha. Trà mặn chát, vì Alf nhầm muối với đường. Hugin cũng từng pha trà y như thế. Có lẽ vì vậy mà Thám tử cho Alf ở lại trông văn phòng, tuy vẫn nói rõ như thế chưa phải là trợ lý.',
        'Trên lầu, cô thử ba hướng cho câu đố. Có thể người giàu nói dối, két vốn trống trơn và chuyện mất bạc chỉ để đổ tội cho người hầu. Có thể ai đó đã đánh chìa khóa giả trước khi chiếc chìa được đặt cạnh gối. Cũng có thể số bạc vốn ở thể lỏng nên đã chảy ra qua khe hở. Hướng nào cũng thiếu một chút để thành đáp án, và cô ngờ rằng câu đố đang ám chỉ một chuyện khác.',
        'Hôm sau, Ashley tới trễ. Cô mang theo tin Grimm đã chết.',
        'Có người báo thấy một cảnh kinh hoàng, cảnh sát tới con hẻm thì gặp xác của chính người mới hôm qua còn nói chuyện với họ. Và cậu chết giống hệt những người trong Vụ tro tàn vô danh.',
        'Thám tử nhận Ashley làm trợ lý ngay lúc ấy. Hai người cùng tới hiện trường.'
      ] }
    ],
    deduction: {
      intro: 'Trong tay chỉ có một tập hồ sơ mỏng về một hiện trường đã cháy rụi. Thám tử bước vào cung điện ký ức và dựng lại tất cả từ những dòng chữ của Sở Cảnh sát.',
      steps: [
        { q: 'Đây là nơi nào?', uses: ['file', 'warehouse'],
          p: [
            'Vùng ngoại ô vắng vẻ của High Peers, mái cao gấp mấy lần nhà ở, bên trong rộng mênh mông. Đây là một nhà kho.'
          ] },
        { q: 'Ngọn lửa ấy có bình thường không?', uses: ['iron'],
          p: [
            'Không, vì sắt đã chảy. Lửa thường chỉ chừng sáu trăm độ, còn sắt cần khoảng một nghìn rưỡi độ, mức mà ngay cả Reactor nhiệt độ cao cũng không đạt tới.',
            'Thứ đã thiêu nhà kho không phải một đám cháy thông thường.'
          ] },
        { q: 'Các nạn nhân có quan hệ gì với nhau?', uses: ['bodies'],
          p: [
            'Tuổi tác, tên họ, lửa đã xóa hết. Nhưng nó không xóa được chỗ họ ngồi. Các thi thể nằm dồn sát nhau, cho thấy họ có liên hệ, và họ ở đó vì một lý do.'
          ] },
        { q: 'Dấu vết trên thi thể nói gì?', uses: ['mark'],
          p: [
            'Những vết khắc sâu hơn ba milimét, trùng với dấu hiệu trên viên đạn đã giết Hugin. Vụ án này dính tới những kẻ đứng sau vụ tấn công khinh khí cầu.'
          ] },
        { q: 'Vì sao không ai dập lửa?', uses: ['reactor'],
          p: [
            'Lửa bắt đầu ngay cạnh các nạn nhân, gần mấy mảnh Reactor, mà không ai tìm cách dập. Nếu không tự phóng hỏa thì họ đã bất lực từ trước khi lửa bùng lên.'
          ] },
        { q: 'Còn ai khác ở đó?', uses: ['ash', 'escape'],
          p: [
            'Trên lớp tro có dấu chân hướng ra cửa. Tro chỉ có sau khi lửa đã cháy, vậy người để lại dấu chân ấy đã đứng dậy từ giữa đám cháy và bước ra ngoài.'
          ] }
      ]
    },
    // open: vụ chưa có lời giải ở thời điểm này của mạch truyện, nên không đóng dấu "Case Closed".
    ending: { h: 'Hồ sơ còn để ngỏ', img: 'escape', open: true,
      line: 'Tro tàn không có tên, nhưng có dấu chân.',
      p: [
        'Bảng bằng chứng của vụ này chưa thể khép lại. Các nạn nhân là ai, thứ gì đã làm chảy cả sắt, kẻ nào đã bước ra khỏi đám cháy, tất cả vẫn còn là câu hỏi. Chỉ một điều đã rõ. Dấu hiệu trên xác cũng là dấu hiệu trên viên đạn ba năm trước.',
        'Rồi Grimm chết, theo đúng cách của những cái xác không tên, và Vụ tro tàn vô danh không còn là chuyện của mấy tháng trước nữa. Nó vừa đốt thêm một người.'
      ] },
    clues: [
      { k: 'file', vn: 'Hồ sơ vụ án', en: 'Case File', d: 'Sở Cảnh sát gọi đây là Vụ tro tàn vô danh. Mấy tháng trước, một tòa nhà bỏ hoang ở ngoại ô bốc cháy giữa đêm, một người sống gần đó thấy khói nên báo tin. Hồ sơ chỉ ghi lại hiện trường.' },
      { k: 'warehouse', vn: 'Nhà kho bỏ hoang', en: 'Abandoned Warehouse', d: 'Tòa nhà nằm ở vùng ngoại ô vắng vẻ của High Peers. Mái cao gấp mấy lần nhà ở, bên trong rộng mênh mông: một nhà kho.' },
      { k: 'iron', vn: 'Sắt chảy', en: 'Melted Iron', d: 'Vài vật bằng sắt đã chảy ra. Lửa thường chừng sáu trăm độ, sắt cần khoảng một nghìn rưỡi độ, ngay cả Reactor nhiệt độ cao cũng không làm được.' },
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
    cloth: '#1c1828', foil: '#ddd5ec', accent: '#a48ee0',
    deck: 'Grimm bốc cháy giữa con hẻm, có người tận mắt thấy. Nhưng cái xác cháy đen ấy không chịu khớp với Grimm.',
    brief: 'Grimm, cậu phóng viên ảnh mới hôm qua còn chặn đường Thám tử, được tìm thấy chết cháy trong một con hẻm, đúng kiểu những cái xác không tên. Có nhân chứng nói đã thấy Grimm gào thét giữa biển lửa. Munin cần biết điều gì thật sự đã xảy ra.',
    story: [
      { scene: 'Cảnh I · Crime', h: 'Con hẻm lúc chạng vạng', p: [
        'Trên đường tới hiện trường, Ashley cứ nhớ lại những lời Grimm khoe hôm trước. Một bài phóng sự lớn, cậu bảo thế. Phải chăng cậu đã đắc tội với ai? Lorin cũng nghĩ có thể Grimm đã đụng tới chuyện của kẻ có quyền, và nhân đó cho Munin biết nhiều bài báo về cô ngày trước là do chính cậu viết. Ông còn giao cho cô một con ngựa máy bằng bạc do các hiệp sĩ chế tạo, vì người lúc nào cũng chạy khắp nơi điều tra như cô hẳn sẽ cần tới.',
        'Có một khả năng loại được ngay. Sở Cảnh sát chưa từng công bố gì về Vụ tro tàn vô danh, vậy đây không phải trò của kẻ bắt chước.',
        'Người duy nhất chứng kiến là một ông sống gần đó, chiều nào cũng ra con hẻm bên cạnh tưới hoa trước khi trời tối. Vẫn còn lắp bắp, ông kể mình đã thấy <span class="clue" data-clue="witness">cậu phóng viên tóc vàng mắt tím gào thét</span>, lửa trùm kín người. Ông hoảng quá nên quay đầu chạy đi báo cảnh sát.',
        'Lời của một người hoảng sợ chưa chứng minh được gì. Munin bước vào con hẻm.',
        'Ở góc hẻm là <span class="clue" data-clue="hat">chiếc mũ rộng vành và chiếc máy ảnh</span> Grimm luôn mang theo. Cuộn phim trong máy vẫn còn trắng. <span class="clue" data-clue="corpse">Cái xác đã cháy thành than</span>, không còn nhận ra, trên người dính một thứ chất sệt như bùn. Và khác với các xác trong Vụ tro tàn vô danh, nó không mang dấu khắc nào.',
        'Khu này nằm ngoài tầm với của luật pháp, đám côn đồ lui tới thường xuyên, bằng chứng là mấy vỏ chai rỗng nằm lăn lóc. Khi Munin soi đèn, mặt đất đổi màu, để lộ <span class="clue" data-clue="residue">cặn Silverium của một chiếc Reactor</span>. Có người đã kích hoạt Reactor ở đây rồi mang nó đi. Dấu chân còn mới thì có hai cỡ khác nhau. Hơn một người đã vào con hẻm này.',
        'Cô nhìn lại cái xác. Người ta phá hủy nó tới mức ấy, có khi không chỉ để giết người. Có khi là để không ai nhận ra người chết là ai.'
      ] },
      { h: 'Gã côn đồ và chiếc giày', p: [
        'Một gã thanh niên đứng gần đó bỗng lao vụt đi. Munin lần theo dấu chân tới tận hang ổ của băng đảng, đánh gục cả bọn rồi tóm được gã. Gã khăng khăng mình chỉ đứng xem, còn chạy là vì gã vừa ẩu đả với một người đàn bà xong, ngoảnh lại đã thấy cảnh sát bám đuôi.',
        'Theo <span class="clue" data-clue="punk">lời gã côn đồ</span>, trời vừa sẩm tối thì gã nghe tiếng nói chuyện trong con hẻm vốn là địa bàn của mình. Gã vào xem thì một ả ăn mặc sang trọng đâm sầm vào, rồi chẳng nói chẳng rằng xông vào đánh. Trời tối nên gã không nhìn rõ mặt, chỉ biết ả giàu có. Bằng chứng ư? Ả đánh rơi một chiếc giày giữa trận ẩu đả, gã nhặt lên xem rồi ném sang một bên. Còn cái xác thì gã chẳng hề thấy. Lorin vẫn cho tống gã vào khám.',
        '<span class="clue" data-clue="shoe">Chiếc giày cao gót</span> quả nhiên nằm đúng chỗ gã nói. Giày bằng da thật, được giữ gìn kỹ nhưng lót trong đã sờn vì đi nhiều, cỡ lại nhỏ ít gặp. Trên da dính một chất lạ giống hệt thứ trên cái xác.',
        'Vậy người đàn bà bí ẩn đã thiêu Grimm bằng Reactor nhiệt độ cao, rồi đánh rơi giày khi tháo chạy. Ashley nhận xét nghe như chuyện cổ tích, nhưng cũng có lý, vì Grimm vẫn hay viết bài bóc chuyện xấu của giới quý tộc. Chỉ có điều <span class="clue" data-clue="substance">thứ chất lạ</span> trên giày và trên xác thì vẫn chưa ai gọi được tên. Munin quay lại để khám xác lần nữa.',
        'Cái xác đã biến mất.',
        'Rex, vị Cảnh sát trưởng được Hải quân phái xuống quản Sở Cảnh sát, vừa cho chuyển nó về Sở. Ông tuyên bố tự mình giám sát vụ này, ai không liên quan phải rời hiện trường. Lorin đành đỡ lời, bảo hai người kia chỉ là dân thường tình cờ đi ngang.',
        'Về tới văn phòng, Ashley khuyên cứ chờ, rồi nhân tiện hỏi về câu đố bạc bị trộm. Munin đưa ra mấy hướng, có người đánh chìa khóa giả, người giàu tự dựng chuyện để đổ tội cho gia nhân, hay két chưa từng chứa đồng bạc nào mà chỉ có Silverium rỉ ra qua khe hở. Ashley bác từng hướng một, bởi chẳng hướng nào giải thích được bạc đã mất bằng cách nào.',
        'Munin đành gác câu đố lại. Còn chờ thì cô không chờ được, vì cách chết của Grimm quá giống Vụ tro tàn vô danh. Cô sẽ tới Sở Cảnh sát, và nếu Cảnh sát trưởng phản đối, cô sẽ làm ông ta đổi ý.'
      ] },
      { scene: 'Cảnh II · Constabulary', h: 'Sở Cảnh sát River', p: [
        'Sở Cảnh sát River nằm ở phía nam thành phố, trong tòa nhà lớn trước kia của Hải quân. Đây là một bộ máy còn mới, do Hải quân dẫn dắt, Hoàng gia phê chuẩn và các công ty bỏ tiền. Biết vậy nên Ashley lo cho Lorin, khi lực lượng vốn đã chông chênh nay lại bị Hải quân siết chặt.',
        'Lorin đang đứng trước cửa Sở. Hải quân coi cảnh sát là lũ vụng về, ông than, còn việc ông nhờ Thám tử giúp thì bị xem là vượt quyền.',
        '– Dù thế nào tôi cũng phải khám lại cái xác đó – Munin nói thẳng.',
        'Ông chưa kịp đáp thì Rex bước tới, nhắc ông giữ phép tắc khi giao du với “dân thường”. Lorin quay sang cằn nhằn như để xả giận. Chuyện lớn thì chẳng ai lo! Cửa sổ lầu một phía đông bị dột, người ta lẻn vào phòng tang vật mà cũng chẳng ai quan tâm. Rex gạt đi, bảo ông đem chuyện đó lên phòng hậu cần.',
        'Cửa sổ lầu một, phía đông. Lời cằn nhằn ấy hóa ra là một lời chỉ đường.',
        'Quả thật có một cánh cửa sổ để mở. Ashley hỏi cô có thật định làm vậy không, và cô bảo Ashley ở ngoài canh chừng. Bên trong, Munin lách qua mấy viên cảnh sát đang than thở về đám người sói, tìm tới tủ tang vật, nơi có cả ảnh cảnh sát chụp cái xác để lưu hồ sơ. Thi thể đã vỡ thành nhiều mảnh nên không thể mang đi hết, nhưng cánh tay trái có vẻ có gì đó bên trong. Cô lấy nó cùng mấy tấm ảnh. Cửa chính bị chặn, cô đành thoát ra bằng cửa sau, nơi Ashley đã vòng tới chờ sẵn vì thấy Rex đi tuần ở cửa trước.',
        'Ashley vừa đỡ lấy tang vật thì Rex chặn đường. Bắt kẻ đột nhập là bổn phận của ông.',
        '– Chúng ta không cần phải là kẻ thù – Munin nói.',
        '– E là muộn quá rồi. Cô đã phạm luật!',
        'Hai bên lao vào nhau dưới màn mưa. Khi trận đấu ngã ngũ, Munin dừng tay và nhận xét rằng Rex mạnh, nhưng món vũ khí nặng đang cản chân ông, một lối đánh linh hoạt hơn sẽ hợp với ông hơn. Đúng lúc ấy có người chạy tới báo tên người sói tấn công xe diễu hành đã trốn thoát, bộ ổn định không có tác dụng, và Rex buộc phải bỏ đi.',
        'Thoát được Rex rồi, Ashley lại xin lỗi rối rít. Cô vốn chẳng biết đánh nhau, lúc vội chạy thì trượt chân vào vũng nước, làm phần hài cốt rơi xuống vỡ vụn, mấy tấm ảnh cũng ướt sũng. Munin không trách. Dẫu chẳng còn bao nhiêu thứ để xem, cô vẫn quen một người đủ giỏi để moi ra điều gì đó.',
        'Trên đường, họ gặp lại Red Rose, người từng giả làm ứng viên trợ lý. Cô ta khen Munin đánh với gã Hải quân rất đẹp mắt, rồi nhận luôn rằng chính mình đã thả mấy tên người sói ở lễ hội ra để đánh lạc hướng. Cô ta làm vậy vì một bản hợp đồng, còn thân chủ là ai thì phải giữ kín. Muốn biết, sao không nhờ cô trợ lý thông minh của Thám tử tìm thử? Trước khi đi, Red Rose còn để ngỏ một lời mời. Nếu một ngày Munin muốn hợp tác, cứ ghé qua.'
      ] },
      { scene: 'Cảnh III · All Becomes Clear', h: 'Phòng khám The Corner', p: [
        'Người quen ấy tên Firtho, mở một phòng khám ở góc phố. Cô là bác sĩ giỏi nhất về giải phẫu, biết cách bắt người chết lên tiếng, và vì hai người quen nhau từ nhỏ nên chưa bao giờ từ chối giúp Munin. Munin định nhân tiện nhờ thay băng cho Ashley, nhưng Ashley từ chối. Cô vốn sợ phòng khám, chỉ nghĩ tới bác sĩ là đã bồn chồn, nên xin về văn phòng đợi.',
        'Phòng khám sạch bong, nồng mùi thuốc sát trùng.',
        '– Đừng đụng vào đồ của tôi, và tự tìm chỗ mà ngồi – Firtho nói ngay khi vừa thấy Munin.',
        'Rồi cô trách. Biến mất ba năm, quay về mà câu đầu tiên lại là “tôi đang có một vụ án”, thì Munin có còn nhớ tên bạn mình không? Munin đành gọi tên Firtho và hỏi thăm cho phải phép. Lúc ấy Firtho mới ra giá. Một băng côn đồ đã lấy trộm thùng hàng của cô, mang nó về thì cô sẽ khám nghiệm. Dù vậy, cô vẫn dặn Munin cẩn thận và đưa thêm chất xúc tác cho Reactor.',
        'Ở ngã tư Dayfair Way, nơi băng đảng hay lảng vảng, hễ nghe tới tên Firtho là người ta tái mặt. Munin bám theo một kẻ bỏ chạy tới tận sào huyệt, đánh tới khi cả bọn xin hàng. Đêm nào bác sĩ cũng tới bắt một đứa về làm thí nghiệm, chúng khai, ai trở về cũng gào thét, ác mộng không dứt. Chúng lấy trộm hàng chỉ để dằn mặt. Giờ thì chúng biết mình đã chọc nhầm người.'
      ] },
      { h: 'Người chết lên tiếng', p: [
        'Khi Munin mang thùng hàng về, Firtho đã khám xong từ trước.',
        'Hài cốt chỉ còn một đoạn cánh tay và vài tấm ảnh ngấm nước, khó lòng xác định danh tính. Nhưng khung chậu trong ảnh là của đàn ông, còn răng mòn thì cho thấy <span class="clue" data-clue="age">người này đã ngoài ba mươi</span>. Trong cánh tay lại có đinh phẫu thuật, nghĩa là ông ta từng gãy tay trái. Nhưng điều Firtho nghĩ Munin sẽ quan tâm nhất là tư thế. Tay chân nạn nhân trong ảnh buông lỏng, không co quắp che chắn như người bị thiêu sống.',
        '<span class="clue" data-clue="cause">Người này đã chết trước khi lửa bén tới.</span>',
        'Một người đàn ông ngoài ba mươi. Grimm thì trẻ hơn thế nhiều. Firtho tin vào kết luận của mình, trừ phi cả Học viện Hoàng gia cùng mấy trăm năm tri thức đều sai. Phần còn lại là việc của thám tử. Cô còn tìm thấy trên hài cốt một chất sệt không chứa mô người, nhưng phòng khám không có bàn thí nghiệm để phân tích, còn văn phòng của Munin thì có.',
        'Trước khi Munin đi, Firtho đưa một lọ thuốc ổn định cô tự pha, giúp tâm trí yên lại và chặn những cơn ác mộng tái diễn. Munin chưa từng kể về ác mộng của mình. Firtho chỉ cần nhìn mặt là biết.',
        'Còn chuyện thí nghiệm trên người sống mà đám côn đồ kêu ca? Firtho bảo mình không rảnh đến thế. Bọn chúng nhiễm một chủng thủy đậu lây rất mạnh, cô thì đang cùng Học viện làm một loại huyết thanh mới chỉ tiêm được dưới da, nên đành bắt vài đứa trói lên giường mà tiêm. Đợt gần nhất thành công tám mươi phần trăm, và dịch đã chặn được.',
        'Vừa rời phòng khám, Munin gặp Pixy giữa phố. Đứa trẻ bán báo đã tới Sở tìm Lorin không được, tới văn phòng cũng không thấy cô, nên mừng quýnh. Pixy muốn hỏi về một người quen, một phóng viên cỡ tuổi mình, dáng thấp, đội mũ nâu, tóc màu rơm. Có thật Grimm đã chết không?',
        'Munin ngập ngừng, rồi trả lời bằng một cử chỉ thay vì bằng lời.',
        'Pixy thở phào. Biết ngay kẻ lém lỉnh như Grimm đâu dễ chết! Rồi Pixy kể hôm qua Grimm nói nhỏ rằng cậu đang một mình điều tra một vụ án cực kỳ quan trọng, đã tìm ra bằng chứng then chốt và giấu nó ở nơi an toàn nhất, không ai ngờ tới. Đổi lại, Pixy chỉ xin một điều, tìm ra sự thật thì hãy cho đăng báo.',
        'Ở văn phòng, Lorin cũng đã ghé qua, nhân lúc Cảnh sát trưởng đang bận lùng người sói khắp thành phố. Munin đem chất sệt lên bàn thí nghiệm. Nó màu xám, không mùi, khá đặc. Cô dùng bộ thử màu do Hugin chế tạo, so màu phản ứng với các lọ mẫu để khoanh vùng cho nhanh, và tìm ra bùn, nước cùng một chất làm đặc. Trộn cả ba lại, cô có <span class="clue" data-clue="fireproof">chất chống cháy</span>, thứ hút nhiệt và ngăn lửa lan.',
        'Rồi cô đưa tay thẳng vào lửa.',
        'Alf hoảng hốt kêu lên rằng chủ nhân sẽ bị bỏng mất. Nhưng nước trong lớp bùn bốc hơi đã mang nhiệt đi, lớp da bên dưới không hề hấn gì. Lorin nhìn mà bảo thứ này cứ như phép màu.',
        'Phép màu của ai, và để làm gì?'
      ] }
    ],
    deduction: {
      intro: 'Có người tận mắt nhìn thấy, có cái xác cháy đen, lại có cả chiếc giày cao gót rơi lại. Munin xếp từng thứ lên bảng để xem chúng có thật sự kể cùng một câu chuyện.',
      steps: [
        { q: 'Lời nhân chứng có đủ để kết luận?', uses: ['witness'],
          p: [
            'Chưa đủ. Ông hàng xóm nói đã thấy Grimm gào thét trong biển lửa, và ông nói thật. Nhưng một người đang hoảng loạn chỉ biết mình thấy gì, chứ không biết chuyện gì đang xảy ra.'
          ] },
        { q: 'Chuyện gì đã xảy ra trong con hẻm?', uses: ['corpse', 'hat', 'residue', 'punk', 'shoe'],
          p: [
            'Thoạt nhìn, một người phụ nữ bí ẩn đã vào hẻm cùng Grimm, thiêu cậu bằng một chiếc Reactor, rồi va phải gã côn đồ khi bỏ chạy. Mọi thứ khớp nhau, chỉ trừ một điểm.'
          ] },
        { q: 'Thứ chất lạ ấy là gì?', uses: ['substance'],
          p: [
            'Điểm ấy là thứ chất xuất hiện trên cả cái xác lẫn chiếc giày. Hung thủ và nạn nhân cùng dính một thứ mà chẳng ai gọi được tên. Muốn hiểu chuyện gì đã xảy ra thì phải tìm cho ra nó là gì.'
          ] },
        { q: 'Grimm có thật đã chết?', uses: ['cause', 'age', 'fireproof'],
          p: [
            'Người chết là đàn ông ngoài ba mươi, lại chết trước khi bị đốt. Cái xác không thể là Grimm.',
            'Còn chất lạ là chất chống cháy, thứ mà chỉ người muốn đứng trong lửa rồi sống sót mới cần tới. Ông hàng xóm đã xem một màn kịch, và ông là khán giả được chọn sẵn.'
          ] }
      ]
    },
    ending: { h: 'Màn kịch trong con hẻm', img: 'true',
      line: 'Grimm không chết trong con hẻm. Cậu đã thoát đi trong bóng tối.',
      p: [
        'Chiều muộn hôm ấy, Grimm và một người phụ nữ tới con hẻm theo hẹn. Grimm đặt mũ và máy ảnh sang một bên rồi bôi chất chống cháy lên khắp người, trong lúc người đi cùng chuẩn bị nhiên liệu và mồi lửa. Rượu là thứ dễ cháy dễ kiếm nhất, còn Reactor loại lửa thì để lại cặn Silverium trên mặt đất. Từ trước đó, họ đã kiếm sẵn một cái xác thay thế, một người đàn ông ngoài ba mươi đã chết từ trước, để đốt tới mức không ai nhận ra.',
        'Họ canh đúng giờ ông hàng xóm ra tưới hoa mới châm lửa. Nhân chứng hoàn hảo ấy quả nhiên thấy Grimm bốc cháy rồi bỏ chạy. Nhưng hẻm vắng không có nghĩa là không ai lạc vào. Gã côn đồ nghe tiếng động nên bước tới, và nếu gã thấy Grimm còn đi lại sau “cái chết” thì mọi công sức sẽ đổ sông đổ biển. Người phụ nữ lao thẳng vào gã, lấy thân mình che tầm nhìn cho Grimm lẻn ra phía bên kia, và đánh rơi một chiếc giày trong trận ẩu đả. Sau đó có người vội xóa dấu chân, nhưng không kịp xóa hết.',
        'Không ai làm giả cái chết của mình chỉ để nổi tiếng hay thử tài Sở Cảnh sát. Việc ấy chỉ có nghĩa khi cái chết đã thành điều bắt buộc. Grimm đã đụng phải mối nguy quá sức mình. Vậy có phải cậu đã giết người để lấy xác? Chưa có bằng chứng nào cho thấy thế, mà Munin thì không đi tìm bằng chứng cho một phán quyết có sẵn.',
        'Còn người phụ nữ thì chỉ để lại chiếc giày. Chiều cao người ta xấp xỉ bảy lần bàn chân, nên cô ta hẳn thấp hơn một mét sáu một chút. Ashley hỏi chẳng lẽ phải cho mọi phụ nữ trong thành phố thử giày, như trong truyện cổ tích.',
        'Nơi an toàn nhất, không ai ngờ tới. Munin nhớ lại lời Pixy, rồi nhớ ra Alf từng đuổi một thằng nhóc dám đụng vào đồ trong văn phòng. Hôm ấy Grimm đã lẻn vào lục lọi khu bếp. Cô lần lượt loại chiếc tủ ẩm mốc, ống đèn nóng và mấy thùng rỗng, cho tới khi tìm thấy cuốn sổ tay của cậu. Trong sổ có một tấm ảnh chụp hiện trường Vụ tro tàn vô danh, vụ án mà Sở Cảnh sát chưa từng công bố.',
        'Và giờ thì vụ án ấy đã có một cái tên.'
      ] },
    clues: [
      { k: 'witness', vn: 'Lời nhân chứng', en: 'Witness\'s Testimony', d: 'Một người hoảng loạn khai đã thấy Grimm gào thét giữa biển lửa trong con hẻm lúc chiều muộn. Cảnh tượng ấy ám ảnh ông không thôi.' },
      { k: 'corpse', vn: 'Cái xác cháy đen', en: 'A Charred Corpse', d: 'Thi thể bị nhiệt độ cao thiêu thành than, hư hại hoàn toàn, không mang dấu khắc từng thấy trên các xác vô danh. Trên xác dính một chất sệt như bùn, khó đoán là gì.' },
      { k: 'hat', vn: 'Mũ và máy ảnh của Grimm', en: 'Grimm\'s Hat and Camera', d: 'Chiếc mũ và máy ảnh Grimm luôn mang theo. Tất cả đã hỏng, cuộn phim còn trắng, chưa từng dùng.' },
      { k: 'residue', vn: 'Cặn Reactor', en: 'Reactor Residue', d: 'Trên mặt đất còn cặn và Silverium sót lại sau khi dùng Reactor. Nhưng chiếc Reactor thì không có ở đây.' },
      { k: 'punk', vn: 'Lời gã côn đồ', en: 'Street Punkster\'s Testimony', d: 'Một gã côn đồ bỏ chạy khỏi hiện trường bị bắt. Gã nói chưa từng thấy cái xác, chỉ ẩu đả với một quý bà trong hẻm.' },
      { k: 'shoe', vn: 'Một chiếc giày cao gót', en: 'One High-Heeled Shoe', d: 'Quý bà đánh rơi sau trận ẩu đả. Cỡ hiếm gặp, đi nhiều nhưng được giữ gìn kỹ. Trên giày có một chất lạ, giống thứ trên cái xác.' },
      { k: 'substance', vn: 'Chất lạ?', en: 'Special Substance?', d: 'Một chất chưa rõ thành phần, tìm thấy cả trên cái xác lẫn chiếc giày cao gót.' },
      { k: 'cause', vn: 'Khám nghiệm: nguyên nhân tử vong', en: 'Forensics Data: Cause of Death', d: 'Firtho khám nghiệm hài cốt: người này đã chết trước khi bị đốt, khó là nạn nhân của lửa. Có kẻ đã đốt một cái xác.' },
      { k: 'age', vn: 'Khám nghiệm: giới tính và tuổi', en: 'Forensics Data: Gender and Age', d: 'Firtho khám nghiệm hài cốt: người chết là đàn ông ngoài ba mươi tuổi.' },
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
    cloth: '#151a2b', foil: '#d4dcef', accent: '#86a0e2',
    deck: 'Siêu trộm báo trước sẽ ghé Ngân hàng Hoàng gia đêm nay. Nhưng con dấu trên lá thư đã đánh số sai.',
    brief: 'Ngân hàng Hoàng gia mất một khoản lớn đồng bạc cổ. Mọi dấu hiệu đều chỉ về tên Siêu trộm bí ẩn, vậy mà hiện trường vẫn đầy những điểm đáng ngờ. Lần theo tấm ảnh trong sổ của Grimm, Munin gặp người đứng sau mọi khoản đầu tư ở ngân hàng ấy.',
    story: [
      { scene: 'Cảnh I · Going Deeper', h: 'Ba tấm ảnh', p: [
        'Tấm ảnh trong sổ của Grimm chụp đúng cái nhà kho trong hồ sơ cảnh sát, nhưng từ một góc khác. Sở Cảnh sát chưa từng công bố vụ ấy. Vậy là Grimm đã tự mình theo dấu nó, và tính trước cả việc giả chết lẫn chỗ giấu sổ. Thứ đã đẩy cậu vào nguy hiểm nằm ngay trong tay Munin lúc này.',
        'Theo ghi chép, một người phụ nữ trang điểm đậm, đi giày cao gót đã đưa manh mối cho Grimm. Nhiều khả năng đó cũng là người giúp cậu dựng màn chết giả. Tập hồ sơ mang tên “Họ là những Cinderella”, và suốt cuốn sổ Grimm luôn dùng số nhiều.',
        'Kèm theo là ảnh ba người. Người thứ nhất là một bác sĩ, có ống nghe và chiếc áo blouse vải lanh hồ cứng. Người thứ hai đội mũ lưỡi trai, không có nét gì nổi bật, mà chính điều đó cho thấy hắn cảnh giác và từng trải. Người cuối cùng ăn vận cắt may tinh tươm, ngồi trong một quán cà phê.',
        'Nhìn tấm ảnh những cái xác, Ashley tái mặt rồi xin lỗi Munin, vì nó quá tàn khốc với cô. Lorin an ủi rằng chính ông đã giao vụ này và đưa cô vào làm trợ lý cho nhanh việc, nên cô cứ cố hết sức là được.',
        'Còn cái tên Cinderella thì ai cũng biết. Cô gái suốt ngày lấm lem tro bếp được bà tiên giúp đi dự vũ hội, đánh rơi chiếc giày thủy tinh khi chuông điểm nửa đêm, để hoàng tử phải cho mọi cô gái trong thành phố thử giày đi tìm. Giờ họ có một vụ án tên Cinderella, và một người phụ nữ đánh rơi giày khi bỏ chạy. Đó là trùng hợp, hay có kẻ đang dựng tội ác theo truyện cổ tích?',
        'Ba tấm ảnh, ba người, nên họ chia nhau ra tìm. Lorin thấy gương mặt người đội mũ quen quen trên báo, ông sẽ về lục kho hồ sơ của Sở. Munin sẽ nhờ người bạn bác sĩ dò về vị bác sĩ trong ảnh. Tấm cuối cùng ít manh mối nhất thì để Ashley và Alf nghiên cứu.',
        'Thoạt đầu họ chỉ đoán được người này quen ăn vận sang trọng, chắc là một người giàu, khiến Munin lại nhớ tới người giàu trong câu đố bạc bị trộm. Rồi Alf nhận ra ổ bánh mì trong ảnh. Alf từng thấy nó bày bán ở khu Felix, ngay phía nam văn phòng.'
      ] },
      { h: 'Tiệm bánh khu Felix', p: [
        'Trên đường tới đó, Ashley hỏi Grimm có thể trốn ở đâu, vì tìm được cậu thì sẽ gỡ được mọi bí ẩn. Munin thấy lùng Grimm ra chưa chắc đã hay.',
        '– Hiểm nguy lớn tới mức cậu ấy phải giả chết. Giờ mà tìm ra thì chỉ kéo cậu ấy ra chỗ sáng thêm lần nữa.',
        'Họ lần theo lá cờ tam giác sọc đỏ vàng trong ảnh và tới đúng tiệm bánh. Bà chủ tiệm, bà Comos, nhận ra Thám tử từ trên báo nên mời hai người chọn bánh miễn phí. Bà bảo người trong ảnh là khách quen của tiệm. Bà nhớ rõ, vì mới đây có một cậu tóc vàng dáng thấp, hẳn là Grimm, tới tìm ông ta, rồi hai người cãi nhau ngay trước cửa, làm đổ cả bánh của bà. Từ đó ông ta không tới nữa mà chỉ sai cô hầu gái tới mua thay.',
        'Đúng lúc ấy, cô hầu bước vào với bảng tên “MISS Maid 306”. Con số cho biết cô đã qua hơn ba trăm kỳ sát hạch của MISS, và Ashley nhận ra nó cao hơn số của Alf nhiều.',
        'Cô hầu lịch sự nhưng kín kẽ, chỉ nói chủ mình rất bận, không tiếp khách không hẹn trước. Munin bèn quan sát. Trang sức trên người cô chẳng hề rẻ, nên thuê được cô ắt tốn bộn tiền. Cô có vũ khí, và được huấn luyện để đánh nhau. Trong giỏ thì có một tấm séc của Ngân hàng Hoàng gia.',
        'Thế là Munin đổi giọng.',
        '– Tôi nghe đồn chủ cô lo những khoản đầu tư lớn ở Ngân hàng Hoàng gia, loại lãi rất cao.',
        'Ashley đỡ lời, bảo Thám tử vừa có một món tiền bất ngờ và đang tìm chỗ đầu tư. Munin nói thêm rằng để không một khoản lớn như thế thì cô chẳng yên tâm.',
        'Quả nhiên cô hầu nhận lời sắp xếp. Chủ cô là Daniel Boulden, đang làm việc ở Ngân hàng Hoàng gia trên phố Four Crowns, khu Tài chính.'
      ] },
      { h: 'Ngân hàng Hoàng gia', p: [
        'Phố Four Crowns là nơi mọi món mới nhất ra mắt đầu tiên, từ thời trang, sách tới đồ Silverium. Ashley kể về nó rành rẽ như người trong nghề, rồi thú thật đây là lần đầu cô tận mắt thấy. Người qua đường thì xì xào về Siêu trộm. Kẻ lần nào cũng gửi thư báo trước ấy, nghe đâu, đang nhắm vào Ngân hàng Hoàng gia.',
        'Tới cửa ngân hàng, người gác chặn Ashley lại, vì quần áo của cô không hợp quy định mà cô lại chẳng phải khách. Ashley bảo Munin cứ vào trước, cô sẽ đợi gần đó.',
        'Nhưng cô không đứng yên mà đợi. Munin từng dặn cô đừng chịu thua, hãy tìm cách đặt được một chân qua cửa. Ashley dò hỏi đám nhà đầu tư và biết được dự án ở nước ngoài của Boulden hứa lãi bốn mươi phần trăm chỉ sau gần ba tháng. Phải được giới thiệu mới góp vốn được, nên toàn người trong giới quý tộc, và sau vụ tấn công xe diễu hành thì ai cũng trông vào Boulden.',
        'Khi một quý ông đọc báo xua cô đi như đuổi kẻ ăn mày, Ashley điềm tĩnh nói trúng chuyện của ông. Ông đã đổ tiền vào chiếc xe diễu hành của nữ hoàng rồi mất trắng, dồn phần còn lại vào dự án của Boulden, để rồi tin đồn Siêu trộm nổi lên. Ông đành đưa cô tờ báo. Trên đó có ảnh lá thư báo trước của Siêu trộm, cùng một vụ chưa từng được báo cáo. Siêu trộm đã lấy đồng bạc cổ của Boulden.',
        'Trong lúc ấy, người gác đã gọi cảnh sát tới bắt Ashley vì tội gây phiền. Người tới lại là Rex. Ông chỉ ra luật không coi việc ấy là gây rối trật tự, rồi quay sang tay gác.',
        '– Còn anh thì đang làm mất thời gian của cảnh sát bằng mấy chuyện vớ vẩn.',
        'Cảnh sát cũng đã nhận tin Siêu trộm nhắm vào Ngân hàng Hoàng gia, ông cho biết, lần này nhất định sẽ bắt được hắn. Ashley liếc thấy hồ sơ những vụ cũ của Siêu trộm trong tay ông, và trước khi ông gạt đi vì đó là tài liệu mật, cô đã kịp nhìn ra con dấu sáp.',
        'Bên trong ngân hàng, Munin bị đẩy từ quầy này sang quầy khác, hết điền thông tin, xếp hàng, đăng ký tín dụng lại tới nộp giấy tờ gia phả. Cuối cùng cô cắt ngang, đòi gặp thẳng Daniel Boulden ở phòng khách VIP số hai, và cô hầu MISS số 306 dẫn đường.',
        'Boulden, một người cao gầy, đang tiễn một đối tác. Đó là ông Vorsch, chủ United Vormentum Works, xưởng máy được gọi là cỗ máy kiếm tiền thật sự của United Mining Industry. Bàn giấy của Boulden ngập giấy tờ tràn cả xuống sàn, đến bàn khách cũng chất đầy.',
        'Với một thám tử đang phải ngồi chờ thì không gì hay bằng. Munin để ý được <span class="clue" data-clue="rail">một lá thư khiếu nại công ty đường sắt</span>, đề ngày hôm nay, nhắc tới chuyến tàu tăng cường đêm nay. Rồi tới bản quy định dành cho <span class="clue" data-clue="maids">những cô hầu phải phục tùng vô điều kiện</span>, nghe như lính đánh thuê hơn là người hầu.',
        '– E rằng đó là thư riêng của tôi – Boulden giật lại lá thư.',
        '– Nhân tiện, Grimm đã mất tích sau khi phỏng vấn ông – Munin nói.',
        'Tới lúc ấy ông mới hiểu cô là thám tử. Cậu phóng viên tới hỏi chuyện sau khi đồng bạc cổ của ông bị trộm, nghe nói là do Siêu trộm lấy, và chỉ có thế. Ông có cách riêng của mình, không cần tới thám tử.',
        'Đúng lúc ấy, con trai ông là Jerry chạy vào.',
        '– Cha ơi, thư của Siêu trộm! Hắn sẽ ra tay với ngân hàng ngay đêm nay!',
        '<span class="clue" data-clue="card">Lá thư trắng, dấu sáp đỏ in hình hai nét gạch chéo.</span> Mặt cậu ấm rạng rỡ như sắp được phiêu lưu, còn Boulden thì vội trấn an khách. Các cô hầu ba chữ số của ông có mặt khắp ngân hàng, sẽ ở lại canh suốt đêm. Jerry xin ở lại cùng thì lại <span class="clue" data-clue="dismiss">bị cha quát về nhà</span>.',
        '– Thôi ngay! Đây không phải chỗ của con. Về nhà đi.',
        'Khi Munin ra ngoài, Ashley kể những gì cô thấy. Lá thư in trên báo một tuần trước mang dấu sáp hình chữ X, khớp với lá ngân hàng vừa nhận. Nhưng lá thư cảnh sát giữ làm tang vật trong <span class="clue" data-clue="file">hồ sơ về Siêu trộm</span> thì không phải chữ X.',
        'Nó mang con dấu “VI”.'
      ] }
    ],
    deduction: {
      intro: 'Ngân hàng đang chờ kẻ trộm, tay đầu tư thì không muốn ai điều tra, mà mấy con dấu sáp lại không khớp nhau. Munin xếp chúng lên bảng để xem ai mới là kẻ sắp ra tay đêm nay.',
      steps: [
        { q: 'Boulden đang chuẩn bị gì cho đêm nay?', uses: ['rail', 'maids', 'dismiss'],
          p: [
            'Đám hầu gái canh ngân hàng do Boulden tự thuê và chỉ nghe lệnh ông. Muốn đuổi theo Siêu trộm thì cần người tin được, vậy mà ông gạt cả con trai mình đi. Cũng chính ông bắt công ty đường sắt thêm một chuyến tàu rời thành phố đêm nay.',
            'Đó không phải cách người ta chờ một tên trộm. Đó là cách người ta chuẩn bị chuyển hàng.'
          ] },
        { q: 'Có thật là Siêu trộm?', uses: ['card', 'file'],
          p: [
            'Con dấu sáp không phải hình vẽ mà là số La Mã, đánh theo thứ tự những lá thư Siêu trộm đã gửi. Lá trong hồ sơ cảnh sát mang số VI. Lá in trên báo tuần trước mang số X, tức là lá thứ mười. Vậy lá mới ít ra cũng phải mang số XI.',
            'Đằng này nó vẫn là chữ X. Kẻ viết thư tưởng con dấu chỉ là hoa văn nên chép lại y nguyên. Lá thư là giả.'
          ] }
      ]
    },
    ending: { h: 'Lá thư giả danh', img: 'true',
      line: 'Kẻ trộm giả thư của Siêu trộm để đổ tội. Và vụ trộm ấy sẽ diễn ra đêm nay.',
      p: [
        'Munin và Ashley thức canh gần ngân hàng.',
        '– Ashley, câu đố của em giống vụ ngân hàng này đến lạ – Munin nói trong lúc chờ. – Em cố ý à?',
        '– Đâu có, chỉ là trùng hợp thôi. Bí ẩn bạc bị trộm chỉ là một câu đố mà.',
        'Rồi họ thấy đám hầu gái khiêng két của Ngân hàng Hoàng gia ra ngoài trong đêm. Các cô chỉ có một bổn phận là tuân lệnh, nên khi Munin chặn lại, hai bên đành đánh nhau.',
        'Thấy hầu gái thất thế, Boulden hiện ra, cuống quýt mặc cả.',
        '– Năm mươi phần trăm! Tôi chia cho cô một nửa mẻ đêm nay, toàn tiền mặt, lấy được ngay. Cảnh sát tôi đã điều đi rồi, đám hầu gái là người của tôi. Chuyện này chỉ hai ta biết.',
        'Munin không đáp. Ông tưởng cô chê ít nên nhường luôn cả mẻ, miễn cô cứ coi như chưa thấy gì.',
        '– Tôi chỉ cần một thứ thôi – Munin bảo. – Là ông, để giải về đồn.',
        '– Đừng để kẻ phạm tội dẻo miệng dụ dỗ, Thám tử – Rex bước ra từ bóng tối. – Cô đã chọn đúng.',
        'Boulden tung ra con át chủ bài là MISS số 8345, cô hầu bốn chữ số với một lối kiếm cổ xưa. Cô cũng thua, và chịu thua. Hết đường, ông vẫn cãi rằng đó là tài sản của ông, ông chỉ chuyển cho một dự án ở nước ngoài.',
        '– Dự án của ông đâu cần chở hàng Silverium liên tục như thế – Munin nói. – Mà cũng chẳng doanh nhân nghiêm túc nào ngồi chơi trong phòng khách riêng cả ngày.',
        'Lợi nhuận Boulden trả cho nhà đầu tư chỉ là tiền của người góp sau. Chừng nào tiền mới còn đổ vào thì ảo ảnh còn đứng vững, nhưng bong bóng nào rồi cũng vỡ. Vì vậy ông bày ra chuyện Siêu trộm để ôm tiền chạy trước.',
        'Một nhà đầu tư nghe xong đòi rút vốn ngay. Còn Rex tuyên bố buôn lậu hàng Silverium là trọng tội, Boulden sẽ phải trả giá. Ông thay mặt Sở Cảnh sát River cảm ơn Munin, rồi quay sang hai con chó săn đã cùng ông vây Boulden.',
        '– Giỏi lắm, Radar, Chalky. Tối nay cả hai có xương.',
        'Lorin trêu rằng khiến được người mặt lạnh như tiền ấy gật đầu cảm ơn thì phải là thám tử cỡ nào, chắc từ giờ ông ta chẳng cản Munin điều tra vụ Cinderella nữa. Ông còn mang tin mới. Người đội mũ lưỡi trai là Evan King, một thám tử đang lên, nổi danh trong mấy năm Munin vắng mặt nhưng đã lâu không ai thấy, nên ông đã cho người đi tìm. Còn chiếc giày cao gót là kiểu từ mấy năm trước, làm tay hoàn toàn. Cảnh sát đã tìm ra tiệm giày và đang dò sổ bán hàng.'
      ] },
    after: [
      { scene: 'Cảnh II · Trust', h: 'Hai thế giới', p: [
        'Ashley phấn chấn hẳn lên. Kẻ lắm tiền đã bị còng, họ lại đang lần theo vị thám tử đang lên, coi như sắp nối được với vụ Cinderella, nên cô hỏi tiếp theo điều tra gì. Munin bảo khoan đã, còn một việc quan trọng hơn, rồi gọi xe ngựa.',
        'Trên xe, Ashley hỏi phần nào của cuộc điều tra khiến Munin bận tâm nhất, và Munin đáp là Siêu trộm. Boulden chỉ mượn danh, Ashley nói, nên hắn chắc không dính tới vụ Cinderella. Nhưng một tên trộm chưa từng thất bại thì quả là thú vị, như ảo thuật vậy. Cô chỉ biết ảo thuật qua sách, nơi thỏ chui ra từ mũ và hoa mọc ra từ hư không.',
        '– Lúc này thì chị tò mò về em hơn – Munin nói. – Em có năng khiếu điều tra, lại quen việc trợ lý nhanh đến lạ.',
        'Ashley bảo mình chẳng có kinh nghiệm gì, chỉ quen việc nhà. Munin hỏi có phải tay cô chai sạn vì việc tay chân không. Ashley gạt đi, bảo chẳng có gì đáng kể, rồi lái câu chuyện sang câu đố bạc bị trộm.',
        'Munin đưa ra một giả thuyết mới, gợi từ chính vụ Boulden. Két có một ngăn bí mật, và người giàu chỉ giả vờ cất bạc vào két. Ashley khen hay, nhưng nếu bạc nằm trong ngăn bí mật suốt từ đầu thì vụn bạc trong két lại không có lý.',
        '– Ý tưởng tuyệt lắm, Thám tử đại tài, nhưng chị còn thiếu một bước nữa thôi.',
        'Munin bảo rõ ràng đây không chỉ là một trò chơi chữ, và hỏi câu đố ấy có ý nghĩa gì. Ashley im lặng một lúc.',
        '– Em nói thẳng được không, Thám tử đại tài? Là vì em muốn bảo vệ chính mình… và cả Thám tử nữa.',
        '– Ashley, chị là cộng sự của em. Chúng ta phải tin nhau tuyệt đối.',
        '– Giá như em gặp chị sớm hơn… thì có lẽ em đã không thành ra con người bây giờ. Chúng ta là người của hai thế giới, Thám tử.',
        'Munin hỏi tới những dải băng không bao giờ rời tay cô.',
        '– À, cái này ấy ạ? Em bị bỏng từ nhỏ. Sẹo xấu lắm, em không muốn làm người ta sợ nên cứ quấn lại.',
        'Nghe vậy, Munin nhớ ra từ khi điều tra vụ Cinderella, Ashley chủ động hơn hẳn. Bí mật Ashley giấu có liên quan đến vụ án này không?'
      ] },
      { h: 'Một ngày ở phố Four Crowns', p: [
        'Xe dừng trước Quadric Emporium. Ashley như đang mơ, vì bạn cô từng bảo đây là nơi tuyệt nhất thế giới. Cô định đứng ngoài chờ, nhưng Munin bảo cần cô vào cùng, rồi nhờ người bán chọn những bộ đẹp nhất theo số đo của cô.',
        'Ashley thấy bộ nào cũng không ổn. Bộ này đắt quá, bộ kia lòe loẹt, bộ nọ thì sợ làm bẩn nơ khi đi điều tra. Cô chỉ dừng mắt ở một bộ đã lỗi mốt từ lâu, vì nó giống thứ một người bạn của cô từng may, và Munin chọn đúng bộ ấy.',
        '– Thám tử đại tài, sao chị lại làm tất cả những điều này?',
        '– Em đã là một trợ lý giỏi rồi. Nhưng muốn điều tra trong giới High Peers thì cũng phải ăn mặc cho ra dáng.',
        'Trong lúc Ashley thay đồ, Munin sang Hearts and Arrows chọn trang sức. Cô bỏ qua chiếc vòng ngọc trai vì tay Ashley còn quấn băng, thay vào đó chọn một món có màu hợp với cô ấy. Sau đó cô ghé Hypnos Garden, tiệm hoa ngay đối diện văn phòng, nơi cô bán hoa Bryony nhận ra và chào mừng cô về.',
        'Bryony đoán cô mua hoa đi hẹn hò. Munin chỉ bảo đây là món quà bất ngờ cho một người tốt bụng, biết cảm thông. Nghe vậy, Bryony chọn hoa trà, loài hoa của sự khiêm nhường, lý tưởng và ý chí không lay chuyển, rồi biếu không, coi như quà mừng cô trở lại.',
        'Ashley bước ra, ngượng ngùng trong bộ váy mới. Cô chưa từng nghĩ giấc mơ đến đây mua quần áo lại thành sự thật, nên cảm ơn Munin mãi. Rời tiệm, họ ghé hội chợ thương mại dưới chân Toroid Spine, cỗ Reactor khổng lồ hút các dòng Argent Strand. Nhà Luna vừa công khai mẫu Pegasus Silverium, tuấn mã máy có thể bay, và Munin bảo mình cũng có một con như thế. Ngay bên cạnh lại là một mẫu ngựa cũ thất bại, sắp bị đem đi phá dỡ.',
        'Rồi dòng Argent dâng lên đỉnh, đàn Silverillia bừng sáng quanh Toroid Spine. Ashley ngẩn người nhìn. Cô chưa từng biết Silverium có thể đẹp đến vậy.',
        'Cô cảm ơn lần nữa, rồi ngập ngừng.',
        '– Thật ra, về bí ẩn bạc bị trộm… sự thật đằng sau nó là…',
        'Munin không nghe được hết câu. Cây gậy tuột khỏi tay, cô ngã gục.',
        'Qua đôi mắt của ai đó, cô thấy một nơi tối tăm, những gã áo đen đang kéo lê từng cái xác về phía ánh lửa lò. Rồi cảnh ấy tan đi, chỉ còn cô nằm giữa một vùng ngổn ngang mảnh gương vỡ, và Hugin quỳ xuống bên cạnh.',
        '– Kẹt trong giấc mơ của người khác là nguy hiểm đấy – cậu bảo. – Sự thật chị tìm cũng như tấm gương vỡ này, mảnh nào cũng sắc. Vươn tay quá vội, chị sẽ tự làm mình đau.',
        'Rồi cậu nói thêm một câu.',
        '– Em sẽ đợi chị ở tận cùng sự thật.'
      ] },
      { h: 'Giấc mơ của người khác', p: [
        'Munin tỉnh dậy ở phòng khám của Firtho, nơi Ashley đưa cô tới vì gọi mãi không dậy. Còn điều Ashley định nói lúc nãy, giờ cô ấy lại chưa muốn nói tiếp.',
        'Munin kể mình gặp ác mộng, nhưng nói cho đúng thì đó không phải ác mộng của cô. Cô đã sống lại trải nghiệm của một người khác, rối mù, không nhìn rõ được gì. Firtho đoán cơ thể cô đã nhờn thuốc ổn định và sinh tác dụng phụ, nên sẽ tìm cách. Munin bảo ngủ thế đủ rồi, và hỏi ngay về vị bác sĩ trong ảnh.',
        'Firtho đã dò ra. Ông ta tên Romme, làm ca ngày ở bệnh viện tư Skea trong khu Meadow, phụ trách phẫu thuật và điều trị bệnh truyền nhiễm.',
        'Trước khi để Munin đi, Firtho giữ cô lại một mình.',
        '– Cậu có biết rõ cô ấy không? Lai lịch, kinh nghiệm, vì sao muốn làm trợ lý cho cậu? Đôi tay quấn băng kia, lúc thì bảo bị thương vì làm lụng, lúc thì bảo là sẹo cũ. Nói năng chẳng khớp nhau mà lại không cho tôi xem. Cậu không thấy lạ à?',
        '– Tôi hiểu cậu định nói gì – Munin đáp. – Nhưng tôi tin em ấy.',
        '– Tôi thừa biết trợ lý để làm gì. Nhưng sao không dùng người cậu đã quen?',
        'Munin bèn kể từng người. Lorin bận việc cảnh sát, Grimm quá nổi tiếng, cô pha chế ở Voicepipe thì thiếu kỹ năng. Cô kể hết mọi người, trừ chính người đang hỏi.',
        '– Không, cậu không thấy tôi đang… Thôi, bỏ đi! Đi đi!',
        'Ra ngoài, Ashley hỏi Munin đã nói gì mà Firtho giận thế. Munin chỉ bảo cô ấy vẫn vậy, rồi Ashley sẽ quen.'
      ] },
      { scene: 'Cảnh III · Gambit', h: 'Bệnh viện Skea', p: [
        'Tới bệnh viện, Ashley ôm ngực dựa vào tường. Cô bảo chắc do ăn phải thứ gì, rồi mới thú nhận mình vẫn không ưa bệnh viện.',
        'Phòng chờ chật kín. Người bệnh ở đây kể bác sĩ Romme nổi tiếng chữa cho người nghèo, ưu tiên thợ thuyền từ ngoại ô, nhưng dạo này hay biến mất, để đồng nghiệp gánh việc. Lễ tân bảo lịch hôm nay đã kín, song khi Ashley nhận mình là thợ từ nơi khác tới, cần ông giúp, thì hai người được cho lên lầu đợi.',
        'Trên lầu, họ gặp đúng người trong ảnh đang vội vã rời đi, bỏ mặc cả phòng chờ lẫn cô y tá chạy theo bên cạnh. Vừa thấy Ashley, ông ta hoảng hốt bỏ chạy. Ashley trong người không khỏe nên bảo Munin cứ đuổi theo.',
        'Munin tìm thấy Romme trong văn phòng, mặt tái mét, đang cuống cuồng gom đồ quý như sắp bỏ trốn. Trên bàn ông có một tấm ảnh chụp căn nhà cũ, ô cửa sổ thứ ba ở giữa được khoanh tròn, cùng cuốn sổ ghi các lần khám tại nhà cho United Vormentum Works.',
        'Romme giãy khỏi tay cô.',
        '– Buông ra, không thì tôi chết mất! Ả đang săn tôi! Người đàn bà đi giày cao gót ấy, ả sẽ giết hết bọn tôi!',
        'Ông phải tới chỗ trú ẩn ở Bridgehead ngay. Munin trấn an rằng mình là thám tử, ở đây ông sẽ an toàn, nhưng ông vẫn lắng tai.',
        '– Có tiếng bước chân. Nghe kìa! Tiếng giày cao gót!',
        'Đúng lúc ấy Ashley xuất hiện ở cửa. Romme chỉ tay vào cô.',
        '– Cô… cô…',
        'Một phát súng bắn trúng ông trước khi ông kịp nói hết. Munin kéo Ashley nấp sau ghế dài, trong khi đám sát thủ ập vào.',
        'Cô vừa chống đỡ vừa len qua những lối hẹp ra tới ngoài phố, nơi Red Rose xuất hiện đúng lúc, hạ gọn cả bọn giữa một cơn mưa cánh hoa.',
        '– Xong cả rồi. Chà, cô cứ khiến tôi bận rộn mãi.',
        'Ashley chạy tới hỏi Munin có sao không, và Red Rose quay sang nói với Ashley.',
        '– Tôi giúp nhiều lần như thế rồi… chẳng phải đã đến lúc ta chính thức hợp tác sao?',
        'Nói rồi cô ta vẫy tay đi mất.',
        '– Em dẫn cô ta tới đây à? – Munin hỏi Ashley.',
        '– Em đã báo cảnh sát, nhưng sợ họ tới không kịp, nên…',
        '– Nếu hai người chưa từng nói chuyện, sao em biết đường tìm cô ta?',
        'Ashley im lặng. Cảnh sát tới phong tỏa khu vực, Munin báo có người bị thương nặng trên lầu hai, rồi hẹn Lorin, người đang cần gặp cô gấp, ở văn phòng.',
        'Trên đường về, Munin choáng váng, nhưng cô vẫn hỏi lại.',
        '– Vậy là em quen Red Rose từ trước. Em đã nhờ cô ta tới giúp chị à?',
        '– Em không muốn trả lời. Em xin lỗi.',
        'Munin đề nghị đưa cô tới chỗ Firtho, cô cũng từ chối, và lần này cô nói lý do. Cô có một người bạn nhà nghèo, ốm nặng, nghe nói có bác sĩ chịu chữa miễn phí nên tìm đến, rồi không bao giờ trở về.',
        '– Bác sĩ chịu chữa cho người nghèo, nghe giống Romme lắm – Munin nói. – Em từng gặp Romme rồi phải không? Em vừa xuất hiện là ông ta hoảng hốt chỉ thẳng vào em.',
        'Vậy mà ông cứ khăng khăng nghe thấy tiếng giày cao gót, trong khi Ashley đi giày đế bằng.',
        'Ashley run lên, không trả lời.'
      ] },
      { h: 'Chiếc giày không vừa', p: [
        'Romme đã chết. Lorin đợi sẵn ở văn phòng để báo tin ấy, bên cạnh Alf đang lo sốt vó. Phần lớn sát thủ trốn thoát, khám xác những kẻ ở lại cũng chẳng được gì.',
        'Nhưng ông có tin khác về người đàn bà đi giày cao gót. Theo lời một nhân viên tiệm giày, người phụ nữ mua đôi giày ấy có mái tóc xanh dày, như tóc Ashley. Sau khi người đó đi, một gã mặc vest, đi giày da tới hỏi tung tích cô ta, đúng kiểu trang phục của đám sát thủ đã giết Romme. Từ đó ông kết luận vụ ở bệnh viện là do Ashley dàn dựng để bịt miệng Romme.',
        'Munin phản bác. Nếu Ashley là chủ đôi giày và là kẻ chủ mưu thì đám sát thủ đâu phải đi hỏi tung tích cô. Chúng còn tấn công cô ở bệnh viện, khiến cô suýt mất mạng. Là chủ mưu thì cứ để sát thủ làm việc, chẳng cần quay lại báo cho Munin rồi tự đặt mình vào nguy hiểm. Lời Romme cũng khó mà tin. Ông chờ người đàn bà giày cao gót tới giết từ lâu, vậy mà lại chết dưới tay một nhóm cũng đang truy tìm cô ta.',
        'Lorin tạm chấp nhận, nhưng ông quay sang hỏi thẳng Ashley.',
        '– Ashley, nói tôi nghe, rốt cuộc cô là ai? Tôi đã tới ngôi trường ghi trong giấy giới thiệu của cô. Hồ sơ ở đó chẳng có chỗ nào ghi tên cô cả.',
        'Ashley xin lỗi, nhận rằng mình đã nói dối về học vấn.',
        '– Nhưng em thật lòng muốn làm trợ lý cho Thám tử.',
        'Lorin chưa buông tha. Hôm ấy Ashley bảo trượt chân làm hài cốt và ảnh rơi xuống nước, trong khi ông đang ở lầu một và thấy rõ chỗ cô ngã bằng phẳng.',
        '– Cô có chắc là mình trượt chân không? Hay cô chính là kẻ giết người đằng sau cái xác cháy ấy?',
        'Theo ông, cô sợ Thám tử nhận ra danh tính nạn nhân nên hủy chứng cứ, rồi giấu thân phận, xin làm trợ lý để ở gần Thám tử. Ông đòi bắt cô ngay.',
        'Munin nhắc ông nguyên tắc thẩm vấn. Nhân chứng chỉ nói hết sự thật khi thấy an toàn, còn giọng buộc tội chỉ khiến người ta nói dối. Dù vậy, những điều ông nói thì cô cũng đã nghĩ tới. Ở bệnh viện, cô bảo Ashley báo cảnh sát mà Red Rose lại tới trước, dù cô chưa từng thấy Ashley có cách liên lạc với cô ta. Ngày Grimm biến mất, Ashley đến trễ, trong khi hôm phỏng vấn thì tới sớm và còn dọn dẹp văn phòng. Nếu Ashley đã giúp Grimm rồi vướng phải gã côn đồ thì mọi thứ đều có lời giải.',
        '– Ashley, chị hỏi không phải vì nghi ngờ, mà vì muốn chúng ta cùng làm việc. Nói cho chị biết em đang giấu điều gì đi.',
        '– Thám tử đại tài, chính chị đã dạy em nguyên tắc suy đoán vô tội – Ashley đáp. – Nghi ngờ không phải bằng chứng, và em không có nghĩa vụ tự chứng minh mình vô tội.',
        'Thấy Lorin vẫn không chịu, Munin đưa ra một cách thử. Gã côn đồ không nhận ra Ashley dù cô có mặt lúc thẩm vấn, vì gã bảo trời quá tối. Quần áo sang trọng thì không có bằng chứng, mà tiệm may lại ở khắp nơi. Vậy chỉ còn chiếc giày, cỡ hiếm và đóng riêng theo số đo chân. Như trong chuyện Cinderella, nếu nó vừa thì Ashley chính là người phụ nữ bí ẩn.',
        'Ashley ngập ngừng, rồi xỏ chân vào.',
        'Chiếc giày không vừa. Nó quá nhỏ.',
        'Lorin bối rối, không hiểu mình sai ở đâu. Nhưng thay vì nhẹ nhõm, Ashley lại xin thôi làm trợ lý.',
        '– Chánh thanh tra nói không sai. Em là người nguy hiểm, chị nên tránh xa em. Còn nhiều điều em đã giấu mà chưa thể nói với chị. Chắc thời gian thử việc của em đã hết, và em không đạt.',
        '– Nhưng em sẽ đi đâu?',
        '– Tới những nơi em nên đến. Từ giờ em nên đi con đường của riêng mình. Chị càng khám phá nhiều thì càng nguy hiểm, nên chị dừng điều tra đi. Còn câu đố thì lúc nào rảnh, chị hãy nghĩ thêm.',
        'Nói rồi cô đi, khuất hẳn.',
        'Lorin xin lỗi, bảo có lẽ ông đã sai ngay từ khi giục Munin tìm trợ lý. Vụ này lớn hơn ông tưởng, nên ông rút lại yêu cầu điều tra. Munin đáp ông cứ rút, nhưng cô sẽ theo tới cùng, dù chỉ cho riêng mình. Lorin tính cho người bám theo Ashley, cô cũng gạt đi, vì Ashley nhạy bén, biết bị theo thì sẽ giấu kỹ hơn.',
        'Lối vào duy nhất còn lại là Red Rose, người phụ nữ kỳ lạ mà Ashley từng nhờ được ra tay giúp. Trong tay Munin đang có tấm thiệp mời tới vũ hội ở khu Boutique, lời gợi ý của một người cung cấp tin bí ẩn. Đã đến lúc làm rõ chuyện với cô ta.'
      ] }
    ],
    clues: [
      { k: 'rail', vn: 'Thư khiếu nại công ty đường sắt', en: 'Complaint Letter Against The Railway Company', d: 'Lá thư khiếu nại gay gắt nằm lẫn trong giấy tờ trên bàn Boulden. Công nhân kiệt sức vì liên tục bị thêm ca, nghiệp đoàn gửi lời kêu cứu tới đúng người đang quất roi. Thư cũng nhắc một chuyến tàu tăng cường rời thành phố đêm nay.' },
      { k: 'maids', vn: 'Những cô hầu có vũ khí', en: 'Armed Maids', d: 'Boulden thuê một đội hầu gái giỏi giang của MISS, được huấn luyện để giết và tuyệt đối nghe lệnh ông.' },
      { k: 'dismiss', vn: 'Đuổi người không phận sự', en: 'Removal of Unauthorised Personnel', d: 'Boulden cho các cô hầu canh ngân hàng suốt đêm và đuổi mọi người không phận sự. Đến con trai ông, cậu Jerry, xin ở lại canh cũng bị quát đuổi về.' },
      { k: 'card', vn: 'Thư báo trước của Siêu trộm', en: 'Rogue\'s Calling Card', d: 'Lá thư của Siêu trộm báo sẽ trộm Ngân hàng Hoàng gia đêm nay, dấu sáp in chữ X. Xem kỹ thì phong bì và nét chữ giống hệt lá in trên báo.' },
      { k: 'file', vn: 'Hồ sơ về Siêu trộm', en: 'Rogue Case File', d: 'Hồ sơ của Sở Cảnh sát về Siêu trộm Picatrix: kẻ thích phô diễn, chưa từng ra tay mà không báo trước. Dấu sáp trên lá thư lưu trong hồ sơ in số “VI”.' }
    ]
  },
  {
    id: 'case-of-the-rising-detectives-death',
    code: 1005,
    act: 4, scenes: 'Cảnh I–IV',
    title: 'Cái chết của thám tử đang lên',
    orig: 'Case of the Rising Detective\'s Death',
    place: 'Khu Bridgehead · Silvernia',
    cloth: '#22141b', foil: '#eed8de', accent: '#d47c8e',
    deck: 'Căn phòng bí mật của một thám tử nổi danh, bỏ không cả tuần, bụi đã phủ. Mùi tử khí vẫn chưa tan.',
    brief: 'Lời Red Rose dẫn Munin tới khu Bridgehead, nơi Ashley và cô ta gặp nhau lần đầu. Trên tầng bốn một tòa văn phòng cũ, Munin tìm thấy văn phòng bí mật của Evan King, vị thám tử đang lên đã biến mất, cùng dấu vết của một cuộc ẩu đả đẫm máu.',
    story: [
      { scene: 'Cảnh I · Informant', h: 'Vũ hội đêm hạ chí', p: [
        'Tấm thiệp mời dẫn Munin tới vũ hội đêm hạ chí, Midsummer Night’s Ballroom, nơi giới quyền quý của Silvernia tụ về. Red Rose vừa ở đây nên chắc chưa đi xa. Munin đi dọc phòng khiêu vũ, dỏng tai nghe.',
        'Hai phu nhân đang hả hê vì những kẻ mới phất lục đục với nhau, chỉ chờ cổ phiếu của họ sụt giá để vào gom. Một cặp nam nữ bàn cách moi gia tài của một gã quý tộc góa vợ, thấy bị nhìn thì im bặt, và Munin ghi nhớ để cảnh báo nạn nhân sau. Gần đó, một người phụ nữ say khướt hỏi người tình có còn nhớ điệu nhạc của lần đầu họ khiêu vũ.',
        'Nghe lén từng người một thì chẳng bao giờ xong, mà Red Rose đâu phải người chịu ngồi yên chờ được tìm thấy. Nhưng câu nói về khúc nhạc lại gợi cho Munin một ý, đúng lúc người nghệ sĩ dương cầm vừa đánh sai một nốt.',
        'Anh ta đã chơi cả buổi tối, ngón tay tê dại mà người thay ca vẫn chưa tới. Munin đề nghị ngồi thay vài bài. Cô không chơi nổi suốt buổi như anh, nhưng vài khúc quen thì không thành vấn đề.',
        'Tiếng đàn vừa vang lên thì Red Rose bước tới. Một khúc nhạc mê hoặc thế này mà không khiêu vũ, cô ta bảo, thì đúng là có tội.',
        '– Ứng viên, sát thủ, hay viện binh phút chót? – Munin hỏi. – Nói tôi nghe, tôi đang khiêu vũ với Red Rose nào đây?',
        'Red Rose bảo đừng làm hỏng khoảnh khắc này. Điều Munin nên bận tâm là điệu nhảy của họ sẽ kết thúc ra sao.'
      ] },
      { h: 'Bông hồng đỏ', p: [
        'Nhảy xong, Red Rose bảo cô ta vui rồi nên Munin xứng được thưởng. Muốn hỏi gì thì cứ hỏi, trước khi nhịp tim họ dịu lại.',
        'Vậy người phụ nữ nhiều gương mặt này thật ra là ai? Tất cả đều là cô ta, Red Rose đáp, hoặc chẳng cái nào cả.',
        'Munin bèn đoán. Một quý tộc có địa vị và thế lực, vì dáng điệu, y phục và thái độ trịch thượng ấy, lại làm gì tùy thích giữa một phòng đầy kẻ quyền thế mà chẳng ai dám ho he. Có lời đồn Nhà Flora ban cho thành viên những danh hiệu mang tên hoa, như Red Rose. Hiếm gia tộc nào dung nạp một người liều lĩnh và buông thả như cô ta, nhưng Flora thì có thể.',
        'Red Rose bật cười, bảo vẻ nghiêm nghị trong mắt Munin khi trình bày làm cô ta nhớ tới một điều. Không, cô ta chẳng ghét người nghiêm túc, trái lại còn thấy họ dễ thương.',
        'Còn Ashley? Red Rose chẳng biết gì về lai lịch cô bé, vì với cô ta thân phận chỉ là công cụ, dùng khi tiện. Nhưng cô ta nhớ lần đầu họ gặp nhau.',
        'Đó là một đêm mưa. Một cô gái ướt sũng, người dính máu, rõ ràng lần đầu tay nhuốm máu nên còn vụng về, bị lũ côn đồ đầu ngõ định lôi đi. Red Rose đã ra tay trước. Cô gái không sợ. Cô nhận ra người trước mặt mình là kẻ giết người, rồi hỏi cô ta có giúp mình giết một người được không, một người quan trọng, dính tới United Mining Industry.',
        'Làm được, nhưng không rẻ. Cô gái chẳng có tiền, chỉ hứa sẽ trả bằng bất cứ thứ gì, mà Red Rose thì không lấy tiền của người cùng đường, cũng không tin lời hứa của họ. Vì vậy cô ta dặn khi nào có tiền, hay muốn theo nghề này, thì hãy tới đây tìm.',
        'Ashley có quay lại, nhưng từ chối lời mời gia nhập. Cô dành dụm được một ít, không đủ cho một vụ lớn nhưng đủ cho vài việc lặt vặt, bắt một người thư ký vô danh, hay tới cứu một thám tử nào đó khi cần. Vì sao thì Red Rose không hỏi, bởi trong nghề của cô ta, tò mò là chết. Họ gặp nhau ba lần cả thảy, hai lần ở đây, còn lần đầu là ở Bridgehead. Và chính Ashley đã dặn, nếu có ngày Thám tử tới hỏi về cô thì hãy kể hết.',
        'Munin ngẫm lại câu chuyện. Giữa trận mưa lớn mà vết máu trên người cô gái còn rõ, nghĩa là chuyện đổ máu xảy ra rất gần. Ở Bridgehead. Cũng là nơi Romme, trong cơn hoảng loạn trước khi chết, nhất quyết đòi tới trú ẩn.',
        'Red Rose trao cho cô một chiếc chìa khóa vạn năng chỉ dùng được một lần, coi như phần thưởng cho điệu nhảy, kèm lời cảnh báo rằng kẻ đang nhắm vào đầu Thám tử không phải hạng tầm thường. Hiếm ai dám dấn vào vũng nước sâu tới mức này, mà càng đi sẽ càng sâu, muốn giữ mạng thì phải chuẩn bị cho kỹ. Dù Ashley có ý gì, cô bé cũng thật lòng quan tâm tới Munin, nên đừng làm cô bé thất vọng.',
        'Munin cảm ơn. Đây là một khoản đầu tư, Red Rose bảo, vì biết đâu có ngày cô ta lại cần Munin giúp.'
      ] },
      { scene: 'Cảnh II · Lion’s Den', h: 'Khu Bridgehead', p: [
        'Lùng một chỗ trú ẩn trong cả khu Bridgehead chỉ với một tấm ảnh thì quá lâu, mà Munin lại không rành nơi này. Nhưng cô nhớ phía đông có một tháp đồng hồ. Đứng trên đó sẽ nhìn được khắp nơi, và ba năm rồi khu này cũng chẳng thay đổi mấy.',
        'Dọc đường, cô gặp một nhóm côn đồ đang đòi tiền bảo kê một người phụ nữ bán hàng rong. Chồng chị gặp tai nạn ở xưởng, không tự dậy nổi khỏi giường, nên chị xin khất vài ngày. Chị vừa qua buổi phỏng vấn ở UVW, ngày làm xưởng, tối bán hàng, thế nào cũng trả đủ. Chúng không nghe mà hất đổ hàng của chị, và Munin đành ra tay dẹp cả bọn.',
        'Người phụ nữ cảm ơn rối rít, bảo có việc mới rồi thì chị sẽ dời chỗ bán ra ngoại ô, rồi hỏi một quý cô như Munin tới Bridgehead làm gì. Lên tháp Hobble ư? Tháp đã bỏ không nhiều năm, nhưng cô hỏi đúng người, vì chị quen ông Phil, người gác cũ. Nhờ chị chỉ cho một lối tắt, Munin tìm được thiết bị đưa người lên đỉnh ở phía sau tháp.',
        'Từ trên cao, cô khoanh vùng dần. Phía nam là xưởng máy, không cần tìm. Có một con phố buôn bán nhỏ kẹp giữa hai trục đường chính, phía bắc lại là đầu mối giao thông, người qua lại đông. Nếu phải lập chỗ trú ẩn ở Bridgehead thì cô cũng chọn đây, vì lỡ bị phát hiện vẫn dễ cắt đuôi trong đám đông.',
        'Trong khu ấy, những dãy tiệm thấp tầng không khớp với ảnh. Có chỗ thoáng quá, có chỗ lại sát bãi rác, nơi một bác sĩ ăn mặc chỉn chu sẽ lộ ngay. Cuối cùng cô thấy một tòa văn phòng có tầm nhìn tốt, đủ gần chỗ đông người, lại có giàn giáo bên ngoài làm lối thoát nếu bị vây.',
        'Tầng bốn, ô cửa sổ thứ ba. Đúng như tấm ảnh Romme khoanh tròn.'
      ] },
      { h: 'Văn phòng bí mật', p: [
        'Trên tầng bốn có ba căn. Căn đầu có gậy chống, giày phụ nữ và mùi súp hầm, chắc là nhà một bà cụ, nên Munin để yên. Căn thứ hai tay nắm phủ bụi dày, hộp thư không có hóa đơn, hẳn bỏ không đã lâu.',
        'Căn còn lại thì tay nắm chỉ phủ một lớp bụi mỏng, trước cửa đầy dấu giày cả nam lẫn nữ. Dưới chân cửa có một mẩu giấy. Chủ nhà kẹp nó vào bản lề, cửa mở là giấy rơi, để biết có kẻ đột nhập. Một người cẩn thận, nhưng chiếc chìa khóa của Red Rose vẫn mở được cửa.',
        'Bên trong, mùi tù đọng nặng nề. Tường dán kín những mẩu báo về một thám tử trẻ phá vụ án cũ, một người hùng chiến đấu dù tay bị thương, và gương mặt trong ảnh chính là người đội mũ lưỡi trai trong sổ của Grimm. Vậy ra chỗ trú ẩn của Romme lại là căn cứ bí mật của vị thám tử đang lên. Hai người không chỉ quen biết sơ sơ.',
        'Munin thầm chào ông Evan King, rồi lấy tư cách đồng nghiệp mà xin phép xem qua văn phòng ông. Giờ thì ông chẳng phản đối được nữa.',
        'Trên tường là <span class="clue" data-clue="board">một tấm bảng bằng chứng</span> rối rắm, đề chữ “Cinderella”. Họ đang điều tra cùng một vụ. Bảng gắn những tấm ảnh phụ nữ mặc đồ thợ trước một xưởng máy bỏ hoang, phần lớn bị gạch chéo, chú thích rằng hài cốt đã xử lý, người nhà đã bịt miệng. Vài tấm ghi “Bỏ trốn”, rồi bị sửa thành “Thiêu hủy, xóa danh tính”. Chỉ một tấm ở cuối bảng khác hẳn. Đó là <span class="clue" data-clue="photo">một gương mặt cháy đen</span>, kèm dòng chú thích “Bỏ trốn, có lẽ đã chết cháy, không tìm thấy xác”.',
        'Munin đọc lại một lượt. Cùng một vụ, nhưng việc mà King nhận thì khác hẳn việc của cô.',
        'Trên bàn có một lá thư bác sĩ Romme gửi King. Có người đang theo dõi ông, ông viết, chắc chắn là người đàn bà đi giày cao gót, và ông không hiểu sao cô ta không buông tha, dù ông đã cắt đứt với Vorsch rồi. King cũng nên coi chừng, vì cô ta sẽ không để ai trong hai người sống. Thư trả lời của King thì chưa từng được gửi đi. Theo ông, Romme chỉ làm việc quá sức nên sinh hoang tưởng, bởi đám thợ đã được xử lý xong, mà nữ công nhân nào lại đi giày cao gót. Nhưng nếu vẫn không yên thì cứ tới văn phòng này lánh một thời gian.',
        'Nữ công nhân đi giày cao gót? Phải chăng người phụ nữ quý phái bí ẩn kia chỉ là cải trang? Dù sao, kẻ giết Romme chắc chắn không phải người ấy, nên vẫn còn phải tìm xem ai đã sai đám sát thủ mặc vest.',
        'Bữa ăn bỏ dở vẫn nằm trên bàn. Chiếc bánh kẹp mới cắn một miếng đã mốc tới mức chẳng còn ra cái bánh, cốc cà phê chỉ còn cặn, để đây ít nhất đã một tuần. Người tới lần ấy hẳn là một vị khách không ai ngờ.',
        'Chủ nhà còn có một chiếc két sắt. <span class="clue" data-clue="safe">Trong két</span> là những lá thư đóng dấu UVW, hai bên mặc cả qua lại về giá của những thông tin nhạy cảm, và lá thư cuối kẹp một tấm séc Ngân hàng Hoàng gia với số tiền lớn. Cả séc lẫn thư đều đứng tên United Vormentum Works.',
        'Đến lúc này Munin mới nhìn kỹ căn phòng. <span class="clue" data-clue="fight">Đồ đạc xô lệch, tường và đồ gỗ đầy vết cào.</span> Ở đây đã có một trận vật lộn dữ dội. Một người bị xô vào tường, đầu đập mạnh, và xét theo chiều cao thì đó không phải Evan, mà là người Evan đã định bóp cổ.',
        'Nhưng rồi trên sàn loang <span class="clue" data-clue="blood">một vệt máu lớn hình rẻ quạt</span>. Hình dạng và độ lớn của nó cho biết động mạch cảnh của Evan đã bị đâm đứt. Hung khí nằm dưới gầm tủ, bị vứt lại mà không ai động tới. Đó là <span class="clue" data-clue="dagger">một con dao găm dính máu</span> đã khô từ lâu, trên chuôi khắc chữ EK, giống hệt con dao Evan King vẫn mang trong ảnh báo.'
      ] }
    ],
    deduction: {
      intro: 'Căn phòng đã phủ bụi cả tuần, trên tấm bảng những gương mặt phụ nữ bị gạch chéo, còn dưới sàn là vết máu hình rẻ quạt. Munin xếp chúng lên bảng để dựng lại điều đã xảy ra với chủ nhân căn phòng.',
      steps: [
        { q: 'Đây là hiện trường một vụ giết người, nơi vị thám tử đang lên từng dùng làm văn phòng bí mật. Ông ta đã chết thế nào?', uses: ['blood', 'dagger', 'fight'],
          p: [
            'Trong một trận vật lộn dữ dội. Tay ông từng bị thương, nên bị một người nhỏ con hơn tước vũ khí là điều có thể. Kẻ kia giật được dao găm của ông, đâm đứt động mạch cảnh, và ông chết vì mất máu.',
            'Nhưng chính Evan ra tay trước. Người kia chống trả rồi hoảng loạn bỏ chạy, chẳng kịp lau hung khí. Đây không phải một vụ mưu sát, mà là lỡ tay giết người trong lúc tự vệ.'
          ] },
        { q: 'Ở Silvernia, một thám tử chuyên nghiệp bị giết là chuyện hiếm. Điều gì khiến kẻ kia ra tay với chính vị thám tử đang lên này?', uses: ['board', 'safe'],
          p: [
            'Evan King đã bắt tay với UVW, giúp họ dọn sạch những đầu mối còn sót lại để đổi lấy những khoản thù lao hậu hĩnh. Phần việc của ông trong vụ Cinderella là săn lùng những nữ công nhân bỏ trốn.',
            'Người đi săn đã gặp con mồi của mình. Động cơ như thế là đủ rõ.'
          ] },
        { q: 'Vậy ai đã giết ông ta?', uses: ['photo'],
          p: [
            'Hầu hết những người trên tấm bảng đã được xác nhận là chết. Chỉ người trong tấm ảnh cháy được ghi là bỏ trốn, không tìm thấy xác. Người nữ công nhân mất tích ấy rất có thể chính là kẻ đã giết Evan King.'
          ] }
      ]
    },
    ending: { h: 'Người duy nhất bỏ trốn', img: 'true',
      line: 'Evan King chết trong văn phòng bí mật của chính mình, dưới lưỡi dao của chính mình.',
      p: [
        'Một ngày nọ, vị thám tử đang lên có một vị khách không mời. Chính ông ra tay trước. Trong lúc giằng co, người kia đã lỡ tay giết ông rồi bỏ chạy.',
        'Tấm ảnh duy nhất có thể nói kẻ ấy là ai thì đã cháy sém, không nhìn ra mặt. Đó có phải là cố ý, và người trong ảnh gắn với vụ Cinderella tới mức nào? Thi thể của Evan cũng không thấy đâu. Nhưng Munin nhớ ra một điều. Bộ hài cốt trong màn chết giả của Grimm có đinh phẫu thuật ở khớp khuỷu tay, mà Evan King thì từng nổi tiếng vì chiến đấu với cánh tay bị thương.',
        'Vậy là cả ba người trong ảnh giờ đã có tên. Người giàu có là nhà đầu tư Daniel Boulden. Ông ta thân thiết với Vorsch của UVW, và đã dùng công ty đường sắt buôn lậu đồng bạc cổ rồi đổ tội cho Siêu trộm. Người thứ hai là bác sĩ Romme của bệnh viện Skea, thường khám tại nhà cho UVW, bị sát thủ truy đuổi tới chết. Người thứ ba là Evan King, ăn lương UVW để săn những nữ công nhân bỏ trốn, và cuối cùng chết dưới tay một người trong số họ.',
        'Ba người, một đầu mối chung. Nó dẫn về United Vormentum Works.'
      ] },
    after: [
      { h: 'Ông chủ xưởng', p: [
        'Munin còn đang nghĩ thì có tiếng người ở cửa. Vorsch bước vào, tươi cười bảo hình như hai bên có chút hiểu lầm, rồi hỏi sao cô tìm được chỗ này. Munin hỏi lại đúng câu ấy.',
        'Vorsch than Boulden làm bao người mất trắng, ông từng giao du với hắn nên bị kéo vào. Chỉ vì giúp một người bạn cũ mà giờ ông phải chạy vạy gỡ tiếng xấu, và cực nhọc lắm mới moi được địa chỉ này từ thư từ của Boulden. Cô có tìm được gì không?',
        '– Tôi tìm mà chẳng được manh mối nào hữu ích – Munin bảo.',
        'Vorsch biết rõ cô là ai. Hôm ở Ngân hàng Hoàng gia ông tưởng cô chỉ là một quý tộc muốn đầu tư, nào ngờ là vị thám tử được nữ hoàng vinh danh, người đã tống Boulden vào tù. Munin hỏi gì ông cũng trả lời trơn tru. Công ty vận tải của Boulden chở hàng cho xưởng ông từ lâu. Romme thì được ông thuê làm ở phòng y tế của xưởng, tay nghề giỏi, khám cho thợ khi họ đau đầu sốt nhẹ, nên nghe tin ông ấy chết, Vorsch tỏ ra tiếc thương.',
        'Còn chủ căn phòng này là Evan King, một thám tử mấy năm nay nổi tiếng. Giới làm ăn vốn đục, có vài người bạn thám tử thì đỡ bị bôi nhọ, mà dạo này lại có tin đồn vô căn cứ khiến cấp trên ở UMI lo, nên ông nhờ King dò nguồn.',
        'Munin nói thẳng rằng cô giỏi hơn Evan King nhiều. Dù là tin đồn gì, chỉ cần được tới xưởng, cô bảo đảm tìm đủ chứng cứ để nó tự sụp. Vorsch hiểu ý, mừng rỡ hứa hậu tạ khi thanh danh của ông được rửa sạch. Cũng đúng dịp ngày mai xưởng mở cửa đón khách, vì UMI coi đây là xưởng kiểu mẫu, đối tác các xưởng khác và cấp trên UMI đều tới. Xưởng ở ngoại ô, nên ông sẽ cho xe ngựa đợi sẵn trước nhà cô từ sáng sớm.',
        'Cùng lúc ấy, ở một con hẻm tối, Ashley tựa vào con ngựa máy của mình, trên mặt có vết máu. Cô thì thầm với nó. Nửa đêm sắp điểm rồi, khi chuông điểm, giấc mơ đẹp này sẽ tan chăng? Nhưng cô chưa xong việc, và cô muốn ở lại trong giấc mơ thêm một chút nữa.',
        '– Ngươi sẽ ở bên ta tới cùng, phải không?'
      ] },
      { scene: 'Cảnh III · All Aboard', h: 'Xưởng kiểu mẫu', p: [
        'Hôm sau, cổng xưởng kiểm tra gắt hơn thường lệ. Người ta xì xào rằng hàm lượng Silverium trong thành phẩm không khớp với nguyên liệu, nên tổng công ty phái người xuống kiểm tra. Trưởng ban an ninh UVW nhận ra Munin nhưng không cho vào, vì ai vào cũng phải đăng ký hồ sơ, còn khách của ông Vorsch thì đợi ông rảnh sẽ được đích thân đón. Munin tranh thủ đi quanh bên ngoài.',
        'Trên chiếc ghế ven đường, một người phụ nữ tóc sáng, mặc vest xám, tự nhận là thư ký, bắt chuyện với cô như tình cờ. UVW hoạt động mười lăm năm, cô ta kể, hội đồng quản trị UMI đổi ba lần mà tầng trên của UVW không hề suy chuyển, và nhiều việc ở đây đến người của tổng công ty cũng không hay.',
        '– Vậy ý cô là chuyện trộm Silverium có thật?',
        'Tò mò là thứ nguy hiểm, cô ta chỉ bảo thế. Nhưng cô ta đã thấy Munin đi vòng quanh, chú ý tới máy soi an ninh và băng chuyền phân loại, nên đoán cô là thám tử tư, rồi ngỏ lời. Nếu Munin chia sẻ kết quả điều tra, cô ta sẽ trả hậu, kèm cả tình bạn. Munin cứ suy nghĩ đi.',
        'Rồi Vorsch tới, xin lỗi vì để khách đợi và tự dẫn Munin đi xem. Mọi thứ bằng Silverium phải để lại trước khi vào, nếu không chuông sẽ réo, vì hệ thống soi chạy suốt ngày đêm, đến ông cũng không được miễn. Ông khoe dây chuyền thế hệ thứ năm, át chủ bài của nhà sản xuất lớn nhất Silvernia. Khâu nào cũng có thiết bị lọc, thợ mới được đào tạo và khám sức khỏe miễn phí, còn thành phẩm thì vào kho, cửa xuất chỉ mở khi có người của tổng công ty. Đang nói dở, ông bị gọi đi có việc.',
        'Nhờ vậy Munin gặp lại người phụ nữ bán hàng rong, nay là thợ dây chuyền, ngày làm đầu tiên. Chị giới thiệu Emily, hàng xóm cũ, một cô gái hiền, làm ở đây chừng nửa năm. Emily lảng tránh, mắt đảo liên hồi. Cô đeo huy hiệu tổ trưởng, nghĩa là đã làm ở đây lâu hơn thế, và một bên tay áo kéo xuống che kín cả cánh tay.',
        'Munin vừa hỏi tay cô bị sao thì Vorsch quay lại, quát cô vô lễ với khách, cắt lương tuần này rồi đẩy cô sang ca đêm. Munin phải nhận chính mình làm cô khó xử, Vorsch mới tha, và chỉ lần này thôi.',
        'Trên đường tiễn khách, Munin nhắc tin đồn trộm Silverium. Vorsch bảo chỉ là đồn nhảm, vì an ninh chặt thế thì thợ không làm nổi.',
        '– Trừ phi kẻ trộm không phải thợ, mà là người đứng đầu – Munin tiếp lời.',
        'Vorsch cười, nhắc lại hệ thống soi do tổng công ty điều khiển, đến tổng giám đốc cũng phải quẹt thẻ qua cổng. Nhưng khi hiểu cô không tới để nhận tiền bịt miệng, ông mất kiên nhẫn ngay. Thế là đủ. Xưởng này chôn giấu bí mật, và lần tới quay lại, cô sẽ không đi tham quan nữa.'
      ] },
      { h: 'Đường hàng hóa', p: [
        'Về gặp Lorin, Munin kể rằng thợ trong xưởng gần như toàn người mới. Người lâu năm duy nhất cô gặp thì có vết bỏng trên tay, có thể bị ngược đãi, nên bằng chứng hẳn nằm trong khu cấm phía sau chỗ xử lý phế liệu.',
        'Khó ở chỗ làm sao vào được đó. Cô không có thẻ nhân viên UMI, bảo vệ đã nhớ mặt, mà có lọt vào cũng không mang được vũ khí hay Reactor vào một xưởng đầy robot chiến đấu. Rồi Munin nghĩ ra. Người không vào được thì đi theo đường hàng hóa. Alf góp công, được giao đi mua đồ. Đợi đêm xuống, khi an ninh lỏng một chút, Munin chui vào xưởng giữa những thùng hàng.',
        'Bên trong, đám gác đang càu nhàu rằng có một công nhân ngất ở lầu một. Lại là Emily, cô gái ngoan nhất bọn, gánh cả gia đình nên không dám hé răng. Ai vào phòng y tế ra cũng ốm hơn, chúng nói, nhưng sống hay chết thì cô vẫn là của UVW.',
        'Munin bám theo, và ghé qua văn phòng của Vorsch. Ở đó có một lá thư dang dở gửi một “ngài” nào đó mà cô không đoán ra là ai. Ngoài ra còn tờ duyệt lập phòng y tế đề ngày hai năm trước, nghĩa là hẳn từ hồi ấy Vorsch đã liên lạc với Romme, và hồ sơ sản xuất. Theo hồ sơ, từ khi Vorsch tiếp quản xưởng năm năm trước, cỗ Reactor khổng lồ đã đẩy độ tinh khiết của Silverium lên chín mươi mốt phần trăm. Đó là cấp quân dụng, bị lệnh hoàng gia cấm, đem bán ở chợ đen ngoài tường thành Silvernia thì giá cắt cổ. Linh kiện của cỗ máy ấy, Munin dám chắc đã gặp ở vụ Cinderella.',
        'Xưởng này là địa ngục.',
        'Nhưng Vorsch không nói dối về hệ thống an ninh suốt ngày đêm. Vậy Silverium bị trộm đã ra ngoài bằng đường nào? Munin chưa kịp nghĩ ra thì bị phát hiện, robot và đám gác vây lại. Giữa trận, một người phụ nữ tóc đen, mắt đỏ, thân thể bằng máy với tay chân là những lưỡi kiếm, nhảy vào đánh cùng cô.',
        'Hạ xong hai cỗ máy gác, cô ta bảo mình đã không tin nhầm người, rồi hỏi mới gặp nhau chưa đầy một ngày mà Munin đã quên rồi sao. Munin sững ra. Người thư ký ở chiếc ghế ven đường, chỉ là trông khác hẳn. Giờ không phải lúc bàn chuyện ấy, người phụ nữ bảo. Cô ta đã tắt chuông báo động, nhưng không được lâu, bảo vệ sẽ sớm biết có chuyện, nên Munin hãy điều tra cho xong trước khi chúng kéo tới.',
        'Phòng y tế quen lạ lùng, vì Munin đã thấy cánh cửa kia trong một ảo ảnh. Ở đây có những bộ vest giống hệt của đám sát thủ ở bệnh viện Skea, vậy chính chúng làm mọi việc bẩn của xưởng. Trên người một tên tay sai có tờ vận đơn cho biết hàng được bốc ở bến cảng Bridgehead, tức là Boulden đã vào tù mà công ty đường sắt của ông vẫn chở hàng cho xưởng. Những lọ thuốc thì dán nhãn khác nhau mà dung dịch bên trong y hệt nhau, đều là thuốc tiêm. Bên cạnh là một ống tiêm kỳ quặc, mũi kim chẳng ra mũi kim, tiêm vào hẳn đau đớn khôn cùng.',
        'Rồi ảo ảnh lại ập tới. Qua đôi mắt của một nữ công nhân, Munin thấy mình bị ghì trên bàn mổ, dưới ánh đèn chói. Romme bảo đám đang ghì cô nhẹ tay thôi, không được để cô ta chết trong xưởng, rồi cắm ống tiêm vào mu bàn tay cô. Vorsch bước vào khen Romme tài giỏi, từ khi ông tới năng suất tăng vọt, và gọi người nằm đó là món hàng tuyệt vời. Sau cùng là cảnh ai đó khiêng xác những nữ công nhân, giữa thùng hàng và giàn cẩu, như ở bến cảng.',
        'Munin đưa Emily về chỗ Firtho. Cô gái rất yếu nhưng còn cứu được. Điều cô vừa thấy, Munin kể, là ký ức của một công nhân, quá sống động để chỉ là mơ, giống lần cô ngã gục ở hội chợ Toroid Spine. Vụ trộm Silverium là có thật, và bến cảng Bridgehead là lối duy nhất để đưa hàng ra.',
        'Firtho cản cô, vì thứ ấy đang hủy hoại cơ thể cô, còn chuyện nhờn thuốc ổn định thì vẫn chưa có cách giải. Munin bảo mình biết. Firtho thở dài. Trước mỗi ca mổ, cô vẫn dặn bệnh nhân chuẩn bị tinh thần cho cả hồi phục lẫn cái chết. Munin luôn đủ sức đối diện sự thật, nhưng đang ở gần nó đến thế thì hãy chuẩn bị hết mức có thể.',
        '– Tôi sẵn sàng rồi.',
        '– Vậy thì đi đi, và đừng chết.'
      ] },
      { scene: 'Cảnh IV · Off the Rails', h: 'Bến cảng Bridgehead', p: [
        'Trên đường tới bến cảng, Munin ghép lại những gì đã biết. Boulden làm ăn với Vorsch. Romme mang tiếng chăm sóc nữ công nhân, nhưng đằng sau còn sâu hơn. Vị thám tử đang lên thì săn những người tìm cách trốn, không để lại nhân chứng. Còn những cảnh khủng khiếp cô thấy, có phải là điều những người thợ ấy đã chịu? Ký ức dừng ở bến cảng, và câu trả lời hẳn cũng nằm ở đó.',
        'Một giọng quen cất lên giữa những thùng hàng. Là Ashley.',
        'Cô đã mong Munin bỏ cuộc, nhưng Munin chẳng phải người biết bỏ cuộc, mà tới được đây thì hẳn đã biết chuyện những người thợ. Lúc này Munin mới hiểu. Ashley đã sắp đặt tất cả, khéo léo trở thành trợ lý của cô để chính cô lần ra sự thật.',
        '– Em đã chọn chị để điều tra tất cả, vậy… sao em không thành thật ngay từ đầu?',
        'Ashley xin lỗi, bảo mình có lý do. Cô chưa bao giờ giỏi chuyện với người khác. Thật hay giả, tử tế hay lừa lọc, cô không biết phân biệt ra sao, nên đã nghĩ mình sẽ không bao giờ tin ai nữa. Cho tới khi gặp Munin. Những ngày bên Munin là những ngày hạnh phúc nhất đời cô.',
        'Cô cảm ơn Munin đã điều tra tới tận đây, và đã cứu Emily, người từng là tổ trưởng của cô mà cũng là một nạn nhân. Cô cảm ơn thay cho tất cả những người thợ, những con kiến đáng thương. Munin bảo cô quay về, họ sẽ cùng nhau phá xong vụ này.',
        'Nhưng Ashley gọi Munin là hoàng tử của mình, ôm lấy cô rồi xin lỗi, vì cô không chịu nổi việc thấy Munin gặp nguy thêm nữa. Phải chi cô chỉ là một cô gái bình thường.',
        'Cơn buồn ngủ ập tới. Munin khuỵu xuống bên đống thùng, tay còn với về phía Ashley. Cứ nhắm mắt nghỉ một chút, Ashley bảo. Munin và Sở Cảnh sát đã có đủ chứng cứ để phơi bày tội ác của chúng, còn cô phải báo thù, phải tự tay kết thúc mọi chuyện. Cô xin lỗi vì đã không thành thật tới phút cuối, và dặn Munin giữ gìn.',
        'Khi Munin gượng dậy được thì Ashley đã đi. Những thùng hàng đám tay sai của Vorsch đang chuyển đi hẳn sẽ tới cùng một nơi với cô ấy, và Munin chỉ mong còn kịp ngăn cô lại.',
        'Nhưng mắt cô lại tối sầm, và Munin thấy mình ngồi trước một bàn cờ trong một thư phòng đầy nắng. Hugin ngồi đối diện, trách chị liều lĩnh, chẳng giống chị chút nào. Càng nguy hiểm thì càng gần sự thật, cô đáp. Giờ là lúc chịu thua, Hugin bảo, vì sai một nước nữa là hết, rồi chiếu vua.',
        'Tới đây Munin hiểu mình đang mơ. Ngoài đời, Hugin chưa từng thắng cô ván nào.',
        'Cậu hứa sẽ luôn ở đó khi chị cần. Sự thật ở ngay phía trước, và dẫu có lúc chị phải đối diện một mình, chị chưa bao giờ thật sự đơn độc.',
        '– Giờ thì tỉnh dậy đi.'
      ] }
    ],
    clues: [
      { k: 'blood', vn: 'Vết máu trên sàn', en: 'Bloodstained Floor', d: 'Một vệt máu lớn hình rẻ quạt, mất chừng ấy máu thì không ai sống nổi. Theo hình dạng của nó, động mạch cảnh của nạn nhân đã bị một vật rất sắc đâm đứt.' },
      { k: 'dagger', vn: 'Con dao dưới gầm tủ', en: 'Dagger Beneath the Cabinet', d: 'Một con dao găm dính máu bị vứt dưới gầm tủ, kiểu chạm trổ đàn ông ưa chuộng. Nó giống hệt con dao vị thám tử đang lên mang theo trong ảnh báo, trên chuôi khắc chữ EK.' },
      { k: 'fight', vn: 'Dấu vết ẩu đả', en: 'Signs of a Fight', d: 'Đồ đạc xô lệch, tường bắn đầy máu. Rõ ràng ở đây đã có một trận giằng co dữ dội.' },
      { k: 'board', vn: 'Tấm bảng bằng chứng cũ nát', en: 'Shabby Evidence Board', d: 'Một tấm bảng bằng chứng lộn xộn, đề “Cinderella”. Hơn chục tấm ảnh phụ nữ mặc đồ thợ, phần lớn bị gạch chéo, chú thích: hài cốt đã xử lý, người nhà đã bịt miệng. Bốn tấm ghi “Bỏ trốn”, sau sửa thành “Thiêu hủy, xóa danh tính”. Tấm cuối cùng cháy sém mất mặt, ghi “Bỏ trốn, có lẽ đã chết cháy, không tìm thấy xác”.' },
      { k: 'safe', vn: 'Giấy tờ trong két', en: 'Documents in the Safe', d: 'Những lá thư đóng dấu UVW trong két của vị thám tử, hai bên mặc cả về giá của những thông tin nhạy cảm. Kẹp trong lá thư cuối là một tấm séc Ngân hàng Hoàng gia với số tiền lớn.' },
      { k: 'photo', vn: 'Tấm ảnh cháy', en: 'Burned Photo', d: 'Một gương mặt bị lửa thiêu đen, phồng rộp. Dòng chú thích: “Bỏ trốn, có lẽ đã chết cháy, không tìm thấy xác.”' }
    ]
  },
  {
    id: 'cinderellas-case',
    code: 1006,
    act: 5, scenes: 'Cảnh I–II',
    title: 'Vụ án những Cinderella',
    orig: 'Cinderellas Case',
    place: 'Chuyến tàu đêm của Boulden · ngoại ô Silvernia',
    cloth: '#18152a', foil: '#e6dff4', accent: '#d08a4e',
    deck: 'Một chuyến tàu đêm chở đầy thùng gỗ ra khỏi thành phố. Trong mỗi thùng là một cô gái từng tự bước ra khỏi cổng xưởng.',
    brief: 'Munin tỉnh dậy trong một thùng hàng trên chuyến tàu đêm của công ty đường sắt Boulden. Cùng phóng viên Grimm, cô mở những thùng hàng ấy, và câu đố “Bí ẩn bạc bị trộm” Ashley kể hôm phỏng vấn cuối cùng cũng có lời giải. Không có hoàng tử, không có vũ hội, chỉ có lửa, những cái xác cháy đen và những vết sẹo không bao giờ lành. Vậy sao Grimm lại đặt cho vụ này cái tên của một câu chuyện cổ tích?',
    story: [
      { scene: 'Cảnh I · Off the Rails', h: 'Toa hàng', p: [
        'Munin tỉnh dậy trong bóng tối, đầu đau như búa bổ, bên tai là tiếng bánh sắt lăn qua các mối nối đường ray. Đều đặn, chừng hai tiếng mỗi giây. Mỗi đoạn ray dài khoảng bảy thước Anh, vậy đoàn tàu đang chạy gần ba mươi dặm một giờ. Mà trong nội thành tàu không được chạy quá hai mươi, nên lúc này hẳn đã ra xa khỏi thành phố. Hồi điều tra Boulden, cô biết công ty đường sắt của ông ta có thêm những chuyến chạy ngoài thành phố. Có lẽ đây là một chuyến như thế.',
        'Một giọng quen vọng vào.',
        '– Thám tử, cô có ở trong không? Không phải tôi đang nói chuyện với một cái xác đấy chứ?',
        'Đó là Grimm. Cậu phóng viên được cho là đã chết cháy giờ lại đang cạy nắp thùng, còn trách Munin làm cậu sợ mất mật.',
        '– Cậu vẫn còn sống. Chứng tỏ cảnh trong con hẻm chỉ là một màn kịch công phu.',
        'Trong lúc đi trốn, Grimm kể, cậu nghe tin tay sai của Vorsch sẽ có mặt ở bến cảng nên định tới chụp vài tấm, ai ngờ lại thấy Munin ngã gục vào một thùng hàng. Đám kia quay lại trước khi cậu kịp cứu. Cậu chỉ đánh dấu được lên thùng rồi chuồn, và khi chúng chất cái thùng ấy lên tàu thì cậu đành nhảy theo.',
        'Trên vách toa in dấu của công ty đường sắt Boulden. Chuyện làm ăn giữa Boulden với Vorsch như vậy là đã rõ. Thấy Munin đã lần ra Daniel Boulden, Grimm đoán cô đã theo hết các manh mối trong sổ của cậu. Ba tấm ảnh trong đó giờ đều đã có tên, <span class="clue" data-clue="rich">người giàu có</span>, <span class="clue" data-clue="doctor">vị bác sĩ</span> và <span class="clue" data-clue="man">người đàn ông bí ẩn</span>.',
        '– Biết ngay tôi chọn cô là đúng mà! Cô thấy sao? Câu chuyện chấn động đấy chứ?',
        '– Chuyện chết người thì có – Munin đáp. – Nếu không, cậu đâu cần tự châm lửa đốt mình rồi tìm một cái xác cháy đóng thế.',
        'Còn đống thùng trong toa thì Grimm nhất quyết không lại gần.',
        '– Mấy cái thùng kia làm tôi rợn cả người. Cô hăng thế thì cô đi mà mở. Tôi đứng yên đây.'
      ] },
      { h: 'Thùng hàng', p: [
        'Những thùng hàng xếp ngay ngắn y như ở bến cảng. Munin cạy một thùng.',
        'Bên trong là một cái xác. Cả toa toàn là xác.',
        '– UVW đang làm cái quái gì thế này? – Grimm lắp bắp. – Chẳng lẽ họ là bình phong cho một hội sát nhân?',
        'Munin ngạc nhiên, hóa ra cậu cũng không biết mình đang điều tra cái gì. Cậu bèn kể đầu đuôi. Cậu nhận được tin báo nặc danh của một người phụ nữ bí ẩn, rằng United Vormentum Works có chuyện rất không ổn. Nhưng vừa bắt đầu điều tra thì đám côn đồ hung hãn đã kéo tới, cậu thoát chết trong gang tấc.',
        '– Người phụ nữ bí ẩn đã giúp cậu giả chết là ai?',
        '– Buồn cười lắm. Bọn tôi cùng nhau qua cửa tử, vậy mà tới giờ tôi vẫn không biết cô ta là ai.',
        'Munin nhắc rằng trong màn diễn của cậu, cô ta không chỉ giúp dựng cảnh mà còn đánh lạc hướng vị khán giả không mời sắp nhòm vào hậu trường, để rồi rơi mất một chiếc giày.',
        '– Cô nói không sai, nhưng lúc nào cô ta cũng trang điểm kỹ, lại không chịu nói gì về mình… À, có một chuyện! Cô ta từng đố tôi một câu rất hay. Tên nó là…',
        '– “Bí ẩn bạc bị trộm”.',
        '– Sao cô biết?!',
        '– Tôi biết đó là em ấy, vậy mà vẫn để em ấy đi – Munin nói. – Tất cả chỉ vì chiếc giày không vừa.',
        'Rồi giọng Ashley vang lên trong đầu cô.',
        '– Thám tử đại tài, chị đã giải được bí ẩn bạc bị trộm chưa?',
        '– Ngay từ đầu, câu đố này đã là em phỏng vấn chị.',
        '– Em không có ý đó. Em hiểu niềm tin là mối quan hệ khó xây nhất.',
        '– Vậy ta làm nốt buổi phỏng vấn nhé?',
        'Người giàu khóa bạc trong chiếc két chắc chắn, không ai đụng tới chìa khóa, vậy mà mở két ra chỉ còn lại ít vụn bạc. Câu đố hỏi ai đã lấy, và lấy bằng cách nào.'
      ] },
      { h: 'Bí ẩn bạc bị trộm', p: [
        'Munin thử lại từng lời giải. Muốn làm chìa giả thì phải có chìa thật trong tay, mà người giàu giữ nó không rời. Nếu người giàu chưa từng cất bạc vào két mà chỉ muốn vu cho gia nhân thì ông ta lại chẳng có lý do, vì chủ tớ không thù oán gì. Nếu trong két không phải đồng bạc mà là Silverium rỉ ra qua các khe hở thì cũng vô lý, bởi chẳng ai chọn một cái két để của cải chảy mất. Còn nếu két có ngăn bí mật và bạc vẫn nằm trong đó thì đống vụn bạc ở đâu ra?',
        'Cô thử cả trò hộp ảo thuật, rằng gã quản gia lén lắp một tấm gương một chiều khi người giàu mở két.',
        '– Em chưa từng xem ảo thuật – Ashley nói. – Là người ra câu đố, em phải thú thật trò này vượt ngoài trí tưởng tượng của em.',
        'Câu đố là hư cấu, cô bảo, nhưng nó được dựng nên để giúp Munin giải câu đố có thật trước mặt.',
        '– Chị biết em mượn câu đố này để nói với chị một điều quan trọng – Munin nói. – Em muốn chị hỏi, mong chị tự tìm ra, để em khỏi phải tự mình nói. Vì sao?',
        '– Thám tử đại tài, nếu mở được chiếc két này, chị sẽ mở được lòng em.',
        'Mà mở lòng một người thì khó lắm, Ashley nói thêm, phải gác lại sự công bằng và khách quan mà mọi phép suy luận thông thường cần tới. Rồi cô đưa ra manh mối cuối cùng.',
        '– Chiếc két rất lớn, cao ít nhất ba thước Anh. Khéo tay tới đâu cũng không ai lén lắp nổi một tấm gương lớn chừng ấy.',
        'Một chi tiết quan trọng như thế mà giờ Ashley mới nói, và Munin hiểu vì sao. Nó lật đổ toàn bộ nền móng các suy luận của cô.',
        'Người giàu giữ chìa khóa không rời, không ai làm giả được. Vậy kẻ trộm vào bằng lối nào?',
        'Ở bến cảng, Ashley đã cảm ơn cô thay cho những người thợ. “Những con kiến đáng thương”, Ashley gọi họ như thế.',
        'Là kiến.',
        'Két chắc tới đâu thì cửa vẫn có khe. Kiến bò qua kẽ cửa, tiết ra thứ axit hòa tan bạc, nuốt vào, rồi bò ra.',
        '– Quả đúng như danh tiếng của chị – Ashley công nhận. – Đó là lời giải cho bí ẩn của em.',
        'Có kẻ đã lợi dụng những con kiến nhỏ bé, yếu ớt, không ai đoái hoài, làm công cụ cho phi vụ bí mật. Mà nếu câu đố là tấm gương của hiện thực thì chiếc két chính là United Vormentum Works.',
        'Hóa ra mảnh nào cũng đã có sẵn trên bảng của Munin. Trước hết là <span class="clue" data-clue="allegory">câu đố bạc bị trộm</span> Ashley đưa ra hôm phỏng vấn. Rồi tới Bentham, cô thư ký của United Mining Industry ngồi ghế đá ngoài xưởng, người đã báo cho Munin <span class="clue" data-clue="accounts">sổ sách của công ty có chỗ không khớp</span> và ngờ có kẻ biển thủ. Lời đồn ở cổng xưởng cũng nói như thế, <span class="clue" data-clue="raw">lượng Silverium thô</span> đưa vào không khớp với lượng ra. <span class="clue" data-clue="high">Hồ sơ sản xuất</span> trong văn phòng Vorsch thì cho biết cỗ Reactor khổng lồ tinh luyện Silverium tới chín mươi mốt phần trăm, cấp quân dụng mà Hoàng gia nghiêm cấm. Vậy mà <span class="clue" data-clue="gate">máy soi ở cổng xưởng</span> réo chuông với bất kỳ chút Silverium nào, đến tổng giám đốc cũng không được miễn.',
        'Ở <span class="clue" data-clue="infirmary">phòng y tế</span>, nơi chưa ai chữa xong bệnh, có <span class="clue" data-clue="injector">chiếc ống tiêm kỳ quặc</span> chẳng dùng được vào việc chữa trị nào. Lật lại hồ sơ Vụ tro tàn vô danh, những vết sẹo trên các nạn nhân khớp đúng hình mũi kim của nó. Sau cùng là <span class="clue" data-clue="worker">những nữ công nhân</span> như Emily, thân thể tàn tạ sau nhiều năm trong xưởng độc.',
        'Và <span class="clue" data-clue="train">những thùng hàng</span> quanh Munin lúc này.'
      ] }
    ],
    deduction: {
      intro: 'Trên toa tàu đầy xác, Munin cùng giọng nói của Ashley trong đầu đi nốt buổi phỏng vấn. Câu đố là tấm gương, vậy mỗi phần của nó phải khớp với một phần của hiện thực.',
      steps: [
        { q: 'Grimm đang điều tra vụ Cinderella. Ba người trong sổ của cậu là ai?', uses: ['rich', 'doctor', 'man'],
          p: [
            'Người giàu có là Daniel Boulden, nhà đầu tư của Ngân hàng Hoàng gia, kẻ định đổ cho Siêu trộm để lấy kho đồng bạc cổ. Vị bác sĩ là Romme của bệnh viện tư Skea, nhiều lần tới UVW khám sức khỏe trước khi bị sát thủ truy sát tới chết. Người đàn ông bí ẩn là Evan King, vị thám tử đang lên làm tay sai cho UVW, săn những nữ công nhân bỏ trốn cho tới khi một người trong số họ quay mũi dao về phía ông.',
            'Cả ba đều từng làm việc với UVW. Vụ Cinderella gắn chặt với xưởng ấy.'
          ] },
        { q: 'Điều tra UVW gặp trở ngại chồng chất. Họ đang giấu điều gì?', uses: ['allegory'],
          p: [
            'Câu trả lời nằm trong câu đố bạc bị trộm, một ngụ ngôn rợn người về chính những gì đang diễn ra ở UVW. Chiếc két là xưởng. Chỉ cần nối được câu chuyện với hiện thực, những toan tính đen tối của công ty sẽ lộ ra.'
          ] },
        { q: 'Trong câu đố, thứ bị trộm là bạc của người giàu. Ngoài đời, đó là thứ gì?', uses: ['accounts', 'high', 'raw'],
          p: [
            'Sổ sách lệch, lượng Silverium thô vào không khớp lượng ra. Trong khi đó, cỗ Reactor khổng lồ tinh luyện Silverium tới chín mươi mốt phần trăm, độ tinh khiết mà không món hàng dân dụng nào cần tới.',
            'Thứ bị trộm chính là Silverium độ tinh khiết cao, món hàng lậu đắt giá ở tâm vụ án.'
          ] },
        { q: 'Silverium độ tinh khiết cao cực khó tuồn ra ngoài. Xưởng dùng thứ gì để chứa nó?', uses: ['worker', 'injector', 'infirmary'],
          p: [
            'Những nữ công nhân ngày ngày tinh luyện Silverium thô gần như không có gì bảo hộ, chẳng bao lâu chứng nhiễm độc kim loại nặng khiến họ ốm tới không làm nổi. Vorsch không muốn trả tiền chữa, bèn bắt tay với bác sĩ Romme mở phòng y tế. Nhưng bệnh nhân của Romme không khá lên mà ngày một nặng thêm, vì thứ ông tiêm cho họ không phải thuốc mà là Silverium độ tinh khiết cao. Vật chứa chính là cơ thể còn sống của họ.',
            'Những con kiến biết mình ốm, nhưng chúng tưởng ăn bạc vào sẽ khỏi. Ashley cũng là một con kiến như thế. Phù chân tay là triệu chứng điển hình của nhiễm độc kim loại nặng giai đoạn cuối, nên đôi giày từng là của cô giờ không còn vừa chân cô. Lúc thử giày, cô không thấy nhẹ nhõm vì thoát tội. Cô thấy tuyệt vọng, vì biết bệnh mình đã tới hồi cuối, và thời gian không còn nhiều.'
          ] },
        { q: 'Xưởng như chiếc két trong câu đố, một căn phòng kín với hết lớp an ninh này tới lớp khác. Hàng lậu ra ngoài bằng cách nào?', uses: ['gate', 'train'],
          p: [
            'Silverium đã hòa vào máu thịt các cô gái, nằm sâu tới mức không máy soi nào phát hiện được. Những nữ công nhân kiệt sức vì nhiễm độc cứ thế đi qua cổng an ninh, như đàn kiến bò ngược qua khe cửa két.',
            'Xưởng vốn thay người liên tục, thợ cáo ốm rồi không bao giờ quay lại mà chẳng ai hỏi họ đi đâu. Họ chết ở nhà. Vorsch tìm cách thu xác về, gom lại, rồi chất lên những chuyến tàu của Daniel Boulden.'
          ] },
        { q: 'Chỉ còn một câu hỏi: Silverium được lấy ra khỏi xác bằng cách nào?', uses: ['train', 'injector'],
          p: [
            'Bác sĩ nào khám một cái xác như thế cũng sẽ thấy nạn nhân nhiễm Silverium rất nặng, nên Vorsch đưa xác ra ngoại ô thiêu đi, để mọi dấu vết thành tro và chỉ còn lại Silverium. Đó là phần tàn nhẫn nhất của câu đố. Kiến phải bị đốt thì mới lấy được bạc ra.',
            'Ngoài đời, kiến chính là Ashley và những người như cô. Còn chuyến tàu này thì đang chạy tới lò thiêu.'
          ] }
      ]
    },
    ending: { h: 'Lọ Lem tái sinh từ tro', img: 'true',
      line: 'Cô Lọ Lem trong cổ tích đã chết trong lửa. Từ đống tro tàn, “Cinderella” được sinh ra lần nữa.',
      p: [
        'Cổ tích nào? Với những người ở đáy, đến một giấc mơ đẹp cũng là quá xa xỉ.',
        'Vì vậy, khi chuông nửa đêm điểm, một kẻ báo thù được rèn trong lò lửa sẽ chôn vùi cái ác ở cuối đường ray.'
      ] },
    after: [
      { h: 'Chuyến tàu tới lò thiêu', p: [
        'Nghe Munin kể xong, Grimm lặng người. Cậu cứ tưởng chỉ là tai nạn lao động hay tham nhũng gì đó.',
        '– Thảo nào trông Ashley quen thế. Cô ấy chính là người báo tin cho tôi từ đầu. Nhưng sao cô ấy không nói thật? Có thế thì tôi đã phơi bày cái xưởng ấy cùng tội ác của chúng rồi.',
        'Munin cũng từng tự hỏi như thế, và giờ thì cô hiểu. Ashley tin bác sĩ Romme, để rồi ông đáp lại bằng những mũi tiêm Silverium. Cô tin Evan King, và ông ta bán đứng cô cho Vorsch. Rồi cô tin Grimm, và dù chưa kể hết, lòng tin ấy đã suýt làm cậu mất mạng. Trải qua chừng ấy chuyện, khó ai còn dám tin thêm lần nữa. Cô đã quyết báo thù một mình, và hẳn đang ở trên chuyến tàu này.',
        'Phải dừng tàu, đưa chứng cứ ra ánh sáng và tống Vorsch vào tù. Grimm đồng ý, vì đưa được sự thật ra ánh sáng là chôn được lũ khốn ấy, mà thu thập chứng cứ lại là nghề của cậu. Hai người lên đường tới đầu tàu.',
        'Dọc đường, Munin thấy trên tàu chất đầy đạn dược, từ đạn xuyên giáp cho súng nòng xoắn đời mới tới đạn tròn cho đại bác nòng trơn kiểu cũ. Tờ vận đơn ghi người gửi là United Vormentum Works, giám đốc Vorsch, hàng là vũ khí và đạn dược theo mẫu tiêu chuẩn, mười hai thùng gỗ, có người vũ trang áp tải, cấm mở thùng dọc đường. Một xưởng dân dụng lấy đâu ra quân khí cỡ ấy? Cô càng lo hơn khi nghĩ tới Ashley. Cô ấy định kéo Vorsch chết cùng mình, nhưng sẽ đi xa tới đâu?',
        'Rồi đám gác phát hiện ra họ. Hai người chạy, nhảy qua nóc toa mới thoát được một phen, nhưng vào tới toa khách thì một tên tay sai ôm súng lớn xông qua cửa. Munin giơ găng Reactor lên đón hắn bằng một “món quà cảm ơn”, rồi cùng Grimm đẩy tủ chặn cửa lại.',
        'Đầu tàu ở ngay phía trước, song đám tay sai đã chặn đường.',
        '– Hình như có hai con chuột lẻn lên tàu – một tên chế giễu. – Vội tới lò thiêu lắm hả? Để bọn ta tiễn cho một đoạn nhé!',
        '– Cậu tìm cách hãm tàu đi – Munin bảo Grimm. – Đám này để tôi lo!'
      ] },
      { h: 'Toa của giám đốc', p: [
        'Ở toa hạng sang gần đầu tàu, Vorsch đón Munin bằng nụ cười.',
        '– Thám tử đại tài! Ngọn gió nào đưa cô tới đây? Biết cô tới thì tôi đã gửi sẵn vé rồi.',
        'Đám tay sai kêu rằng cô ta mạnh quá, và bị Vorsch quát ngay.',
        '– Trong này có những thứ đủ nổ tung cả đoàn tàu đấy! Chúng mày muốn giết hết mọi người à? Lũ ngu vô dụng! Ra ngoài!',
        'Đuổi chúng ra xong, ông quay sang Munin.',
        '– Thám tử, cả hai ta chẳng ai muốn thấy đoàn tàu này bốc cháy. Hay là tất cả cùng bình tĩnh, rồi cô với tôi bàn chuyện làm ăn?',
        'Ông đang lấy cả đoàn tàu ra để dọa cô.',
        '– Chúng ta chẳng có gì để bàn – Munin đáp.',
        'Vorsch vẫn chào mời. Văn phòng thám tử của cô đóng cửa mấy năm, không có vụ thì hẳn túng tiền, mà trên tàu có thứ Silverium tinh khiết đáng nể, chỉ một giọt cũng đủ sửa sang văn phòng cho lộng lẫy. Thấy cô không động lòng, ông đổi giọng. Cô có phơi bày tất cả cũng vô ích, vì số người dính vào chuyện này nhiều hơn cô tưởng, đâu chỉ Boulden và Romme.',
        '– Cô có tống tôi vào tù thì tôi cũng cam đoan mình sẽ bước ra thong dong, không sứt mẻ gì…',
        'Một phát súng vào đầu gối cắt ngang lời ông.',
        '– E là giờ ông chẳng bước đi đâu được nữa – Munin bảo. – Thong dong hay không cũng vậy.',
        'Vorsch rên rỉ mà vẫn mỉa.',
        '– Thì ra Thám tử tưởng mình là sứ giả công lý. Cô thật sự nghĩ một mình cô thay đổi được Silvernia ư? Silvernia mục ruỗng từ bên trong rồi. Đến nữ hoàng đời trước còn không thoát khỏi lưỡi dao của chúng.',
        '– Tôi chỉ làm đúng luật thôi. Khai hết những gì ông biết đi, nếu không viên đạn sau sẽ không nhắm vào đầu gối nữa đâu.',
        'Đến nước ấy, Vorsch van xin.',
        '– Xin cô tha cho! Tôi biết cô tìm gì. Hứa để tôi đi an toàn, tôi sẽ nói… tôi sẽ nói ai đã giết em trai cô trên khinh khí cầu ba năm trước.',
        'Munin chưa trả lời thì có động ở phía sau. Hẳn là Ashley đã ra tay.',
        '– Đàn kiến này cứ lũ lượt kéo tới, phiền thật – Vorsch than. – Chắc cô cũng hiểu, tôi mà chết thì cô sẽ không bao giờ biết sự thật. Vậy cô chọn đằng nào?',
        'Ashley xuất hiện ở cửa toa, sững lại khi thấy Munin, rồi lao vào Vorsch. Cô tới đây để giết hắn.',
        'Một tiếng súng vang lên.',
        'Ashley ngã xuống sàn toa, bả vai đẫm máu. Cô ngước nhìn khẩu súng còn trong tay Munin.',
        '– Vì sao?',
        '– Làm tốt lắm, Thám tử – Vorsch khen. – Vậy là hai ta đã hiểu nhau rồi.',
        '– Chuyện phiền phức của ông đã xong – Munin bảo. – Giờ kể về khinh khí cầu đi.',
        'Trong tai Ashley, những giọng nói cũ vọng lại chồng lên nhau. “Không được giết Vorsch!” “Giết ông ta thì vụ kiện của các cô cũng chết theo.” “Ông ta là chủ xưởng, các cô chỉ là thợ.” “Giải thích với cô cũng vô ích. Người có danh tiếng như tôi lại đi nói dối sao?”',
        'Cô vừa khóc vừa cười.',
        '– Em cứ tưởng chị là người duy nhất sẽ không phản bội em. Hắn hứa cho chị cái gì? Tiền? Quyền lực? Vũ khí? Hay chỉ vì đó là em? Vì em là Cinderella, cô gái chẳng ai cần?… Lại một lần nữa, em đặt niềm tin sai người.',
        'Lửa bén lên áo khoác cô, rồi nuốt trọn cả toa tàu.'
      ] },
      { scene: 'Cảnh II · Her Heart', h: 'Ký ức của Ashley', p: [
        'Khi mở mắt ra, Munin thấy mình đứng giữa một khoảng tối tím ngắt, dưới chân là những dấu chân phát sáng. Đây là cung điện ký ức của Ashley, và nó kể chuyện như một câu chuyện cổ tích.',
        'Ngày xửa ngày xưa, có một cô gái tên là Cinderella, sinh ra trong bùn đất nhưng được cha mẹ nâng niu như một viên ngọc không tì vết. Rồi mẹ cô đổ bệnh, cô phải thôi học, vào xưởng làm việc dưới cùng một cái ách đã trói buộc cha mẹ cô. Trong xưởng, cô van xin đừng đánh nữa, còn Vorsch thì mắng con kiến bẩn thỉu làm dính bụi lên giày ông, và tay sai của ông dọa không ngoan thì còn ăn nhiều hơn một trận đòn. Các cỗ Reactor cháy ngày đêm, đòn roi và kiệt sức thiêu cô từ bên trong, cho tới khi cô sắp gục.',
        'Nhưng trước khi thế giới của cô chìm hẳn vào bóng tối, họ đã xuất hiện. Những cô gái cùng xưởng chúc mừng sinh nhật Ashley, ngày mà chính cô cũng quên. Cô biết đọc biết viết nên vẫn giúp họ viết thư về nhà, và để cảm ơn, họ góp tiền tặng cô một đôi giày đẹp tới mức cô không dám nhận.',
        '– Cậu không có quyền chọn đâu. Bọn mình đặt đóng riêng đấy, chẳng ai khác đi vừa. Bọn mình mong một ngày cậu mang đôi giày này mà bước ra khỏi chốn khủng khiếp này. Ai cũng nghĩ cậu là người có nhiều cơ hội thoát ra nhất.',
        'Những cô gái lấm lem ấy mơ được mang giày thủy tinh, dự một vũ hội không có thật. Họ khâu những mảnh vải vụn thành váy dạ hội, từng mũi kim như đính ánh sao. Váy đẹp như trong tạp chí, chỉ tiếc vải bông thô quá, và họ thèm biết lụa sờ vào ra sao. Miya rủ cả bọn thứ Bảy này trốn ra Quadric Emporium xem hàng thật cho dễ may theo.',
        '– Cậu biết bị bắt thì chúng bẻ gãy ngón tay chứ? – Florina hỏi.',
        '– Đừng lo, mình che cho – Rachel nói.'
      ] },
      { h: 'Những Cinderella', p: [
        'Nhưng những Cinderella ấy không bao giờ gặp được bà tiên đỡ đầu. Lao lực không dứt giữa khói độc của xưởng bào mòn thân thể họ, và khi xưởng mở phòng y tế, ai đi chữa lại càng héo hon nhanh hơn. Đến Rachel, người khỏe nhất bọn, cũng đổ bệnh.',
        'Lúc ấy Ashley nghĩ mình đã hiểu. Những mũi tiêm ấy từ đầu đã là Silverium. Họ không còn đường khỏi.',
        '– Mình không muốn chết… – ai đó khóc bên cạnh cô. – Mặt mình, tay chân mình…',
        'Dù vậy, họ không muốn chết trong im lặng. Họ gom chứng cứ, tin rằng thắng kiện trước tòa thì sẽ lấy lại được tự do. Rồi Miya và Rachel chết.',
        '– Chẳng ai quan tâm vài con kiến chết đâu – Ashley nói. – Bọn mình phải tìm một người mà thiên hạ chịu nghe.',
        'Một cô gái thấy quảng cáo của một thám tử tự xưng thông minh nhất Silvernia, và họ giao hết chứng cứ cùng tiền dành dụm cho người lạ ấy, vị thám tử đang lên.',
        'Ông hứa sẽ đòi công lý cho họ. Khi có người hỏi liệu họ có thật sự được bồi thường không, ông chỉ hỏi ngược lại.',
        '– Người có danh tiếng như tôi lại đi nói dối sao?',
        '– Vorsch có bị treo cổ không? – Ashley hỏi. – Ông ta đã giết bạn tôi. Nếu luật pháp không làm được thì tôi sẽ tự tay làm.',
        '– Ông ta là chủ xưởng, các cô chỉ là thợ. Giết ông ta rồi thì vụ kiện đi đâu? Cô nghĩ có quan tòa nào đứng về phía kẻ giết người à?',
        'Thân thể họ đã bên bờ sụp đổ, và hồi chuông định mệnh lại vang lên. Họ chỉ còn cách đánh liều, một là tin ông ta, hai là chết. Hóa ra tin ông ta cũng là chết, vì sau đó họ bị săn đuổi.',
        '– Ashley, đau quá… Mình không chạy nổi nữa – một cô gái thều thào. – Có phải giám đốc Vorsch biết chuyện vụ kiện nên muốn giết bọn mình không?',
        '– Ráng thêm chút nữa. Phía trước có một nhà kho, bọn mình trốn vào đó.',
        'Trong nhà kho bỏ hoang, một người bị thương nặng giục Ashley chạy đi. Một người khác nhận hết lỗi về mình.',
        '– Đáng lẽ mình không nên tin gã thám tử ấy. Mình đã hại cả bọn.',
        '– Không được tự trách mình! – Ashley nói. – Chính lũ khốn ấy đã làm ra chuyện này. Chúng lấy hết tiền của bọn mình rồi bán đứng bọn mình cho Vorsch. Ra khỏi đây, mình sẽ bắt hắn trả giá.'
      ] },
      { h: 'Ngọn lửa trong nhà kho', p: [
        'Nhưng họ đã tới đường cùng, và các cô gái lặng lẽ khởi động cỗ Reactor trong kho.',
        '– Đằng nào cũng chết thì chết cho đáng.',
        'Nhà kho bốc cháy, họ bảo, thì dân quanh đó sẽ thấy lửa, báo cảnh sát, báo nhà báo, và thiên hạ sẽ phải để ý. Lửa sẽ che mặt họ, thiêu rụi da thịt, để bọn kia tưởng Ashley cũng đã chết mà thôi truy lùng.',
        '– Các cậu điên à? – Ashley gào lên. – Tự sát thì làm sao đòi được công lý!',
        '– Cách nào bọn mình cũng thử rồi mà chẳng ai quan tâm. Ít nhất cách này buộc người ta phải nhìn. Cậu từng bảo người bọn mình đầy Silverium còn gì, vậy thì thừa sức làm nhiên liệu cho cỗ Reactor này. Vả lại, bọn mình quen làm bánh răng trong cỗ máy rồi.',
        'Họ cảm ơn cô vì những chiếc váy cô may cho họ, dù cô bảo là Florina dạy cô. Họ cảm ơn cả những món quà sinh nhật, những cuốn sách, những con chữ cô đã dạy. Ngoài cửa đã có tiếng bọn truy đuổi hô nhau rằng chúng trốn trong này.',
        '– Xin các cậu đừng làm thế! Đừng bỏ mình lại một mình!',
        '– Đừng khóc, Ashley… Bọn mình vẫn luôn biết… cậu là người có nhiều cơ hội thoát khỏi đây nhất.',
        'Lửa nuốt chửng nhà kho. Ashley thấy mình quá yếu, một mình không gánh nổi, và nghĩ ít ra chết cùng các bạn thì cô sẽ không cô độc. “Miya, Rachel, mọi người… mình tới đây.”',
        'Nhưng cô không chết.',
        '– Vì sao… vì sao mình không chết? Vì sao chỉ mình sống sót?',
        'Cô xin lỗi họ trong nỗi nhục nhã, vì cô đã làm hỏng tất cả. Rồi cô hiểu rằng sự sống này, sức mạnh này, các bạn đã hiến mình cho ngọn lửa để cô có được. Từ nay, mục đích duy nhất của cô là đem lại cho họ công lý mà họ đáng được nhận.',
        'Đó là bi kịch của kiếp kiến, Ashley nói. Chúng rèn ra những vũ khí tốt nhất, nhưng chẳng bao giờ nghĩ tới việc chĩa chúng vào kẻ hành hạ mình.',
        '– Giờ đường phía trước đã bị cắt đứt rồi. Em, chị, mọi kẻ phản bội, mọi kẻ dối trá, mọi kẻ lừa lọc, tất cả sẽ cùng cháy thành tro. Vĩnh biệt, Thám tử.',
        'Munin nhìn xuống những dấu chân trên nền tro. Cô đã thấy chúng rồi, trong hồ sơ Vụ tro tàn vô danh. Người bước ra khỏi nhà kho cháy rụi hôm ấy là Ashley.'
      ] },
      { h: 'Cinderella', p: [
        'Munin đẩy cánh cửa có vết nứt đỏ rực. Ashley đợi cô ở đó, giờ là Cinderella, trên cỗ xe ngựa bánh lửa.',
        '– Chị là người duy nhất thật sự biết tội của em, vậy sao chị lại phản bội em? Em đã trả một cái giá quá đắt vì chuyện này. Giờ tới lượt chị trả, Thám tử!',
        'Trận đấu dời lên một bệ đúc giữa biển kim loại nóng chảy.',
        '– Sách nói kẻ lừa đảo phải chịu lửa thiêu… Và chị sẽ cháy cùng em!',
        'Ngọn lửa đã lấy đi của cô rất nhiều, Ashley nói, nhưng thứ thật sự hủy hoại cô là lòng tham của con người, và cô hẹn gặp Thám tử dưới địa ngục. Đến khi đã kiệt sức, cô vẫn gượng.',
        '– Em chưa được ngã… Em phải giết từng kẻ một…',
        'Munin bước tới ôm lấy cô, mặc cho lửa vẫn cháy trên người Ashley.',
        '– Ashley, em đã làm đủ rồi. Em không cần một mình chống lại cả thế giới. Phần còn lại, để chị lo.',
        'Ashley lịm đi trong tay cô.'
      ] },
      { h: 'Paraffin', p: [
        'Munin vừa đặt Ashley nằm xuống thì “Vorsch” bước ra.',
        '– Màn diễn tuyệt vời. Phản kháng tới tuyệt vọng, tình cảm tới vô nghĩa. Lũ kiến này suýt làm hỏng kế hoạch của bọn ta! Nhưng giờ đã dẹp xong, ông chủ của ta sẽ hài lòng lắm.',
        '– Khéo đấy, nhưng đầu gối của Vorsch làm gì lành nhanh thế – Munin đáp.',
        'Lớp vỏ Vorsch tan chảy, để lộ một kẻ thân thể như kim loại lỏng, trên đỉnh đầu cháy ngọn lửa tím như một cây nến.',
        '– Cuối cùng cũng gặp nhau. Kẻ sống sót sau vụ khinh khí cầu… Ta không ngờ ngươi sống nổi qua vụ nổ khủng khiếp ấy.',
        '– Ta sống tới tận giờ là để tìm ra ngươi – Munin đáp – và chấm dứt kế hoạch của ngươi.',
        '– Ồ? Vậy nói ta nghe xem, Thám tử. Ngươi biết gì về bọn ta?',
        'Munin nói ra những gì mình đã ghép được. Buôn lậu Silverium là chuyện quá liều với một kẻ hèn như Vorsch. Muốn hại thợ, trộm Silverium, đối đầu cả tổng công ty, hắn phải có người chống lưng rất mạnh. Lần đầu thấy lá thư nhắc tới “thông tin tuyệt mật”, cô mới chỉ ngờ ngợ. Nhưng khi cận kề cái chết, Vorsch đã lỡ miệng để lộ một điều đáng lẽ hắn không thể biết, đó là hắn biết kẻ nào đứng sau vụ khinh khí cầu.',
        '– Tên ngu bất tài – gã kia rít lên.',
        'Khinh khí cầu rơi, Munin nói tiếp, mọi chứng cứ bị hủy, đến các gia tộc hoàng gia cũng bó tay, vậy mà Vorsch, người không hề có mặt, lại biết hết. Chỉ có thể là hắn quen kẻ đứng sau, và có lẽ chính kẻ chủ mưu ấy là chỗ dựa của hắn. Trước khi lên tàu, cô đã gom đủ chứng cứ ở ngân hàng và ở xưởng. Vorsch sắp bị bắt, nên đừng mơ hại thêm người thợ nào vì Silverium nữa.',
        '– Ngươi ghép được vài mảnh đấy, nhưng lại nhầm bề ngoài của bức tranh với bản chất của nó.',
        'Vorsch sống hay chết, xưởng đóng hay mở, hắn bảo, đều chẳng quan trọng, chỉ kẻ ngu mới chăm chăm vào kết quả. Thứ hắn theo đuổi là sự chuyển hóa thật sự, nâng thứ bùn đất phàm trần thành vàng vĩnh cửu, mà thứ quý giá thì phải trả bằng sự hy sinh của nhiều người.',
        'Tiêm Silverium vào, phần lớn chỉ một tuần là kiệt sức mà chết. Nhưng Ashley thì khác. Giữa sức nóng, tuyệt vọng và vật lộn ấy, cô đã làm được điều gần như không thể, làm chủ hoàn toàn món quà của Silverium. Hắn còn phải cảm ơn Munin, vì chính sự phản bội và nỗi đau cô gây ra đã giúp Ashley lột bỏ lớp vỏ phàm trần, chạm tới ngưỡng bất tử, như cô Lọ Lem lấm lem tro bụi hóa thành nàng công chúa lộng lẫy. Với hắn, đó là chân lý và sự thuần khiết hiện hình, thiêng liêng và cao cả, là tấm gương soi chính bản chất của hắn.',
        '– Cổ tích, bất tử gì chứ – Munin gạt đi. – Ngươi chỉ là một kẻ điên.',
        '– Cứ nhớ lấy điều này giữa cơn kinh hoàng của ngươi. Ta là Paraffin, Kẻ Thuần khiết vĩ đại và bất tử! Đến đây, đón lấy cái chết của ngươi!'
      ] },
      { h: 'Lấy lửa trị lửa', p: [
        'Paraffin vươn cánh tay kim loại siết cổ Munin, nhấc bổng cô lên. Mắt cô tối dần, và những câu nói cũ trở lại trong đầu. “Tôi có kể gì về ác mộng của mình đâu.” “Dù phải đối diện một mình.” Rồi tới giọng Hugin. “Em sẽ đợi chị ở tận cùng sự thật. Chị chưa bao giờ thật sự đơn độc.”',
        'Có tiếng giày bước lên bệ đúc. Một luồng sáng tím lóe qua, cánh tay của Paraffin đứt lìa, rơi xuống sàn. Munin khuỵu xuống, và đứng chắn bên cạnh cô là một người đội mũ chóp cao.',
        'Hugin.',
        '– Silverium giữ cho ngươi sống – Hugin nói với Paraffin – nhưng thân thể ngươi cần thời gian để hồi phục.',
        '– Đáng lẽ ngươi phải chết rồi! – Paraffin thốt lên.',
        '– Thám tử đâu có dễ giết thế! – Hugin nói.',
        '– Cỗ Reactor đó, em vẫn còn dùng à? – Munin hỏi.',
        '– Nó hoạt động y như cỗ nữ hoàng đã trao cho chị em mình – Hugin đáp. – Vả lại, nó còn giúp được chị.',
        'Hai chị em cùng lao vào trận.',
        '– Không gì thật sự bị hủy diệt cả! – Paraffin gào lên. – Chỉ lũ ngu trên đời này mới nhầm sự biến đổi với cái chết và mục rữa. Trở về với ta, các con!',
        'Những đứa con bằng bạc lỏng của hắn kéo về, nhưng Munin nhận ra sức hắn đang yếu đi.',
        '– Bọn Thuần khiết đều điên cả thế này à?',
        '– Chúng là những con quái vật bị sự bất tử làm cho phát điên – Hugin đáp.',
        'Paraffin mất quá nhiều chất cô đặc trong người, thét lên đau đớn, nhưng vẫn không chết. Không có cách nào giết được thứ này, trừ phi…',
        'Trừ phi lấy lửa trị lửa.',
        'Hai chị em lấy đà cho nhau, lao thẳng vào Paraffin giữa những xúc tu bạc đang quất tới. Một lõi Reactor đỏ rực kẹt lại giữa vòng bạc lỏng ấy, bùng cháy, và tất cả nổ tung.'
      ] }
    ],
    clues: [
      { k: 'rich', vn: 'Kết quả điều tra người giàu có', en: 'Results of the Investigation Into the Rich Man', d: 'Người trong ảnh là Daniel Boulden, một nhà đầu tư chủ chốt của Ngân hàng Hoàng gia. Ông ta định đổ cho Siêu trộm để lấy kho đồng bạc cổ của ngân hàng, và bị Munin bắt quả tang. Boulden thân thiết với Vorsch, một giám đốc của UVW, và mối quan hệ ấy cần được xem xét.' },
      { k: 'doctor', vn: 'Kết quả điều tra vị bác sĩ', en: 'Results of the Investigation Into the Doctor', d: 'Người trong ảnh là bác sĩ Romme của bệnh viện tư Skea. Khi Munin tìm thấy, ông đang bị sát thủ truy đuổi. Cô không cứu được ông, nhưng biết trước khi chết, ông đã nhiều lần tới UVW khám sức khỏe. Khó mà là trùng hợp.' },
      { k: 'man', vn: 'Kết quả điều tra người đàn ông bí ẩn', en: 'Results of the Investigation Into the Mysterious Man', d: 'Người trong ảnh là vị thám tử đang lên. Ông ta là tay sát thủ UVW thuê để săn những nữ công nhân “đi lạc”, cho tới khi một người trong số họ quay lưỡi dao lại đâm ông rồi bỏ trốn. Muốn tìm sự thật, phải bắt đầu từ UVW.' },
      { k: 'allegory', vn: 'Ngụ ngôn bạc bị trộm', en: 'The Allegory of the Stolen Silver', d: 'Hôm phỏng vấn, Ashley đưa ra một câu đố lạ: bạc của một người giàu bị trộm khỏi chiếc két. Giờ mới thấy câu đố ấy là một ngụ ngôn rợn người về những gì đang diễn ra ở UVW. Nối được câu chuyện với hiện thực, những toan tính đen tối của công ty sẽ lộ ra.' },
      { k: 'accounts', vn: 'Sổ sách công ty không khớp', en: 'Discrepancies in the Company Accounts', d: 'Bentham, một cô thư ký của United Mining Industry, cũng đang điều tra UVW. Cô báo cho Munin vài chỗ không khớp trong sổ sách của công ty, và có vẻ ngờ có kẻ biển thủ.' },
      { k: 'high', vn: 'Silverium độ tinh khiết cao', en: 'High-Purity Silverium', d: 'Lẫn trong giấy tờ ở văn phòng Vorsch là hồ sơ sản xuất của xưởng. Xưởng dùng Reactor cỡ công nghiệp tinh luyện Silverium tới chín mươi mốt phần trăm, cấp vũ khí mà Hoàng gia nghiêm cấm. Không món hàng dân dụng nào cần tới nồng độ ấy, nên hẳn có kẻ dùng nó vào việc khác.' },
      { k: 'raw', vn: 'Silverium thô', en: 'Raw Silverium', d: 'Dạo này an ninh ở UVW bị siết chặt. Người ta đồn lượng Silverium thô đưa vào xưởng không khớp với lượng lẽ ra phải ra.' },
      { k: 'worker', vn: 'Nữ công nhân nhiễm độc', en: 'Afflicted Worker', d: 'Một người phụ nữ làm việc cho UVW. Nhiều năm trong môi trường độc hại đã biến cơ thể chị thành tấm bản đồ ghi lại sự coi rẻ mạng người của xưởng.' },
      { k: 'injector', vn: 'Ống tiêm Silverium', en: 'Silverium Injector', d: 'Một ống tiêm Silverium kỳ quặc tìm thấy trong phòng y tế của UVW, khó nghĩ ra công dụng chữa bệnh chính đáng nào. Lật lại hồ sơ Vụ tro tàn vô danh, những vết sẹo trên các nạn nhân khớp đúng hình mũi kim đặc biệt của nó.' },
      { k: 'infirmary', vn: 'Phòng y tế UVW', en: 'UVW Infirmary', d: 'UVW mở phòng y tế để chăm sóc công nhân đau ốm. Có vẻ chưa ai được chữa khỏi.' },
      { k: 'train', vn: 'Đoàn tàu', en: 'Train', d: 'Tay sai của Vorsch đóng xác những người phụ nữ vào thùng gỗ, rồi chất lên những chuyến tàu chạy ra khỏi thành phố.' },
      { k: 'gate', vn: 'Cổng an ninh UVW', en: 'UVW Security Gate', d: 'UVW nổi tiếng giữ an ninh nghiêm ngặt nhất cho các xưởng của mình. Ai ra vào cũng phải qua kiểm tra, máy soi sẽ réo chuông nếu phát hiện bất kỳ chút Silverium nào.' }
    ]
  },
  {
    id: 'the-stolen-silver-mystery',
    code: 1002,
    act: 6, scenes: 'Cảnh I',
    title: 'Bí ẩn bạc bị trộm',
    orig: 'The Stolen Silver Mystery',
    place: 'Phòng khám của Firtho · văn phòng thám tử · trạm tàu treo',
    cloth: '#15132a', foil: '#e2ddf6', accent: '#d9a441',
    deck: 'Câu đố Ashley đặt ra hôm phỏng vấn đã có lời giải. Nhưng Munin không muốn câu chuyện kết thúc ở đó.',
    brief: 'Đám cháy dưới lò thiêu đã tắt, Vorsch nằm trong phòng giam, bài báo của Grimm làm cả Silvernia sôi sục. Vụ Cinderella tưởng đã khép lại, nhưng Ashley thì vẫn kẹt trong câu đố của chính mình: một con kiến bò ra khỏi chiếc két chỉ để bị đốt thành tro. Trước khi Ashley rời thành phố, Munin muốn viết lại cái kết ấy.',
    story: [
      { scene: 'Cảnh I · Farewell', h: 'Phòng khám của Firtho', p: [
        'Munin tỉnh dậy ở phòng khám của Firtho. Cô chỉ nhớ tới lúc đứng ngắm thành quả của mình giữa lò thiêu, sau đó là khoảng trống.',
        '– Không nhớ là phải – Firtho bảo. – Em trai cậu phải đào cậu với Ashley ra khỏi đống đổ nát đấy.',
        'Lúc Firtho tới nơi, Munin bê bết máu, gãy ba xương sườn, trông chẳng khác gì người chết. Hugin đã cho cô rất nhiều máu, nhiều tới mức Firtho sợ cậu mất nốt chút sự sống còn lại.',
        '– Cậu ấy không muốn tôi kể, nhưng tôi nghĩ cậu nên biết. Coi như một hình phạt.',
        'Ashley vẫn đang ngủ. Firtho vừa thay băng cho cô, và mặc cho cô bộ quần áo Munin mua hôm trước. Munin nhìn vết đạn trên vai Ashley và lặng đi.',
        '– Giờ mới hối hận sao? – Firtho hỏi. – Lúc bóp cò đâu thấy cậu bận tâm.',
        'Như Emily, Ashley đã bị tiêm một liều Silverium chết người, mà bệnh còn nặng hơn. Sau ngần ấy năm bị hành hạ cả thể xác lẫn tinh thần, cô còn sống đã là chuyện lạ.',
        '– Có chữa được không?',
        'Firtho lắc đầu. Tác động của Silverium lên cơ thể là không thể đảo ngược. Nhưng lúc thay băng, cô thấy vết thương của Ashley lành nhanh lạ thường. Một dạng Silverium ổn định đã hàn lại phần cơ bị rách, còn các mạch máu đứt thì có dấu hiệu kim loại hóa nên không chảy máu thêm. Silverium đã hủy hoại Ashley, rồi dựng lại cô, tới mức xét về sinh lý, cô không còn là con người theo nghĩa thông thường.',
        'Bao giờ Ashley tỉnh thì Firtho không biết. Cô ấy cần thời gian để quen với cơ thể mới, để giành lại ý thức của chính mình. Với tình trạng ấy, lẽ ra cô ấy phải chết, và không lời giải thích y học nào cho chuyện này. Munin cảm ơn, nhưng Firtho gạt đi.',
        '– Tôi có làm gì đâu. Cô ấy đang tự cứu mình.',
        'Munin nhớ lời Paraffin về một nàng công chúa chạm tới ngưỡng bất tử nhờ món quà của Silverium.',
        '– Cô ấy giống hệt cậu, dốc hết sức chống lại cái chết – Firtho nói. – Cái giá của việc ấy thì cậu hiểu rồi đấy.',
        '– Giá nào cũng đáng… – một giọng khác đáp thay Munin. – Miễn là còn có bác sĩ Firtho đây thì chúng ta vẫn còn cơ hội, phải không?',
        'Firtho không vui.',
        '– Ba năm trước tôi nhận ca phẫu thuật ấy đâu phải để hai người đem mạng ra đánh cược. Hai người tưởng vận may không bao giờ cạn sao? Không phải lần nào tôi cũng tới kịp để cứu đâu.'
      ] },
      { h: 'Một mạng cho hai người', p: [
        'Câu nói ấy kéo Munin về ba năm trước. Khi đó cô ôm em trai trên tay, còn Hugin thì đã lịm đi vì viên đạn vốn nhắm vào cô. Firtho tuyên bố mọi dấu hiệu sinh tồn đã mất.',
        '– Tôi không làm gì được nữa. Cậu ấy chết rồi.',
        '– Vẫn còn một việc cậu làm được – Munin bảo.',
        'Firtho hiểu ngay cô muốn nói gì.',
        '– Không. Đó là điều cấm tuyệt đối.',
        '– Giá nào tôi cũng chịu. Tôi cần em ấy sống.',
        'Đó là một mạng sống chia cho hai người, mà dù là chị em sinh đôi, muốn thành công cũng phải có phép màu.',
        'Và giờ, trong phòng khám, Hugin đang đứng tựa tường, đầu đội mũ chóp cao.',
        'Từ ngày ấy, hai chị em sống như thế. Một người sống, một người chết. Một người đứng trong ánh sáng, một người ẩn trong bóng tối, vì chỉ người “chết” mới ở lại được trong đó để gỡ từng sợi trong mạng lưới của bọn Thuần khiết.',
        '– Đuổi theo những cái bóng thì không ai hợp bằng một cái bóng khác – Hugin nói.',
        '– Nói nghe dễ nhỉ – Firtho bảo. – Một mạng sống chia cho hai người thì cháy nhanh hơn người thường. Sau ca mổ, tôi cho hai người năm năm. Từ ngày khinh khí cầu nổ đến nay đã ba năm rồi.',
        'Munin đưa ra viên đạn năm ấy. Lần theo dấu hiệu trên đó, hai chị em cuối cùng đã thấy được ý đồ thật của bọn Thuần khiết. Chúng theo đuổi sự “bất tử”, nên ép người ta chịu biến đổi bằng Silverium. Lần này họ phá được một sào huyệt, Hugin nói, nhưng Paraffin đã tan chảy mà trốn thoát, và hắn sẽ đi tìm một “Vorsch” mới, một lứa Cinderella mới. Vì thế họ phải bám sát gót hắn.',
        'Firtho nhắc lại rằng hai người chỉ còn hai năm, tâm trí thì không ngừng suy kiệt, không có thuốc ổn định thì đã chẳng trụ nổi.',
        '– Hai người thật muốn tiêu hai năm cuối đời đuổi theo lũ giả kim điên rồ trong một câu chuyện cổ tích sao?',
        'Ba năm trước, Munin đáp, chúng giết nữ hoàng trên khinh khí cầu, còn giờ chúng tạo ra những Cinderella. Dấu hiệu này nối máu hoàng tộc với những cái xác thường dân, và cô phải biết “sự thật” nào khiến chúng chà đạp cả luật pháp lẫn nhân tính.',
        '– Chính sự thật là đích đến. Với tôi, đó là nơi duy nhất đáng tới.',
        '– Em sẽ lần theo manh mối bên cạnh chị. Nhưng mà… – Hugin bảo. – Mạng sống của chị quan trọng hơn tất cả. Đừng bao giờ quên điều đó.',
        'Firtho thôi khuyên, vì biết có nói cũng vô ích. Cô chỉ dặn một điều. Không ai được biết Hugin còn sống, nhất là mấy người bạn ở Sở Cảnh sát và tòa báo.',
        '– Sao tôi để ai thấy được? – Hugin đáp. – Tôi là cái bóng của chị mình. Chị ấy bước trong ánh sáng, còn tôi ẩn trong bóng tối. Cái bóng không bao giờ phản bội ánh sáng.',
        'Trước khi chia tay, Munin vẫn lo về cỗ Reactor của em trai. Cỗ Reactor găng tay của cô là món quà nữ hoàng ban, độc nhất, không thể làm lại. Vậy mà Hugin lại nhận được một chiếc giống thế, tới giờ vẫn chưa biết ai gửi, gửi để làm gì. Cô nghĩ tốt nhất cậu đừng dùng nó nữa.',
        '– Lý do gì thì nó vẫn là một vũ khí tốt.',
        '– Nữ hoàng ban cỗ Reactor này để vinh danh cả hai chị em mình, ai nhận từ tay người cũng vậy – Munin nói. – Chị sẵn lòng nhường nó cho em.',
        '– Chuyện này mình bàn xong rồi mà.',
        'Munin đành dặn cậu cẩn thận, vì Paraffin đã biết cậu còn sống. Cậu bảo đừng lo, hắn bị thương nặng, đường tiếp tế cũng đã bị cắt, sẽ còn phải liếm vết thương một thời gian.',
        '– Chị sống cho tốt, giữ gìn sức khỏe nhé.',
        'Khi Hugin đi rồi, Firtho bảo cậu đã thay đổi nhiều.',
        '– Ngày trước hai người cãi nhau, chẳng ai chịu nhường ai nửa bước. Giờ thì thế giới của cậu ấy như chỉ còn chỗ cho cậu.',
        'Hồi Munin chìm trong ác mộng, chính Hugin đã năn nỉ Firtho pha thuốc ổn định. Thuốc chưa thử bao giờ, Firtho sợ tác dụng phụ quá nặng. Thế là cậu tự uống thử suốt một tháng trong lúc cô chỉnh công thức, rồi mới đưa cho Munin. Nếu Munin có mệnh hệ gì, Firtho không dám nghĩ cậu sẽ làm gì, và chỉ mong là mình lo xa.',
        'Rồi cô nhớ ra Lorin và Grimm có tới thăm, chắc có nhiều chuyện muốn nói về vụ nổ lò thiêu. Grimm hẹn lát nữa quay lại phỏng vấn dân quanh đây, nên Munin hãy gặp cậu trước.'
      ] },
      { h: 'Tin giật gân của Grimm', p: [
        'Ngoài phố, Pixy đang rao báo.',
        '– Tin mới đây, tin mới đây! Bí mật động trời của United Vormentum Works bị phơi bày! Lò thiêu ngầm phát nổ! Đường dây buôn người lớn nhất Silvernia bị lật tẩy! Sự thật về những nữ công nhân bị giết!',
        'Người qua đường xôn xao.',
        '– Thật thế à? UMI dùng người sống để buôn lậu Silverium rồi đốt xác?',
        '– UMI nào? Chưa kết tội thì Vorsch vẫn vô tội. Tôi cá là chuyện này còn uẩn khúc.',
        '– Chứng cứ rành rành ra đấy, uẩn khúc gì nữa? À, tôi hiểu rồi. UMI cất nhắc Vorsch nên các người mới bênh hắn chứ gì!',
        '– Nhảm nhí! Chúng tôi tin vào luật pháp.',
        'Thấy Munin, Pixy reo lên.',
        '– Thám tử đại tài! Thám tử khỏi chưa? Cả thành phố đang nói về Thám tử đấy! Nghe nói Thám tử lẻn vào xưởng, gom chứng cứ, nhảy lên tàu, rồi một mình đánh gục hàng trăm tay sai của Vorsch. Có thật không?',
        '– Đầu đuôi cũng đại khái như thế – Munin bảo.',
        'Pixy biết ngay mà. Đứa trẻ đã kể với mọi người chuyện Munin cứu mình, vì Thám tử là người hùng của lũ trẻ đường phố. Nói rồi Pixy đưa cô một tờ báo mới in sáng nay.',
        'Đúng lúc ấy Grimm tới, hồ hởi khoe sáng nay in thêm năm nghìn bản, tới trưa gần như bán sạch. Cậu đã phơi bày mọi bí mật bẩn thỉu của Vorsch. Xưởng bị đình chỉ, Vorsch nằm trong phòng giam, công nhân được giải cứu, mọi thứ như mong ước, tất cả nhờ <span class="clue" data-clue="grimm">bài báo của Grimm</span>.',
        '– Sổ của cậu đây, chắc cậu muốn lấy lại – Munin nói. – Vụ Cinderella đã xong, nhân vật chính của vở diễn cũng nên về với chủ.',
        'Nhận lại cuốn sổ, Grimm trầm xuống. Cậu từng nghĩ nó sẽ giúp mình ghi tên vào lịch sử, tin càng lớn, càng giật gân càng tốt, nên cậu luôn bám theo Munin, vì nơi nào có cô là có vụ lớn. Khi cô đi, cậu tự nhủ một mình cũng đào được những tin chấn động.',
        '– Nhưng giờ tôi chẳng muốn viết về nó nữa. Đêm đêm nhắm mắt lại, tôi chỉ thấy mặt những người thợ ấy. Nếu không bao giờ phải viết thêm một tin chấn động nào nữa, tôi cũng mừng.',
        '– Giờ cậu đã là một nhà báo có tầm rồi – Munin bảo.',
        '– Hừ. Câu đó là để an ủi tôi đấy à?',
        '– Đó là sự thật.',
        '– Vậy thì cảm ơn. Tôi chưa vứt cây bút đi đâu. Nhưng không phải vì danh tiếng hay để bán báo. Tôi muốn dùng nó để phanh phui sự thật. Những góc tối nơi phép màu không bao giờ xảy ra, tôi muốn rọi sáng chúng.',
        '– Tôi chờ đọc những dòng tít ấy.',
        'Nhưng Grimm vẫn chưa biết chuyện gì đã xảy ra sau khi tàu đâm, và vì sao lại nổ. Munin không thể để ai biết về em trai mình, mà mạng lưới của bọn Thuần khiết còn quá rối, chưa phải lúc công khai. Cô chỉ kể rằng tàu đâm, họ rơi xuống lò thiêu ngầm nơi Vorsch xử lý xác công nhân, đúng lúc bọn chúng định hủy chứng cứ. Giữa làn đạn, có lẽ một viên trúng cỗ Reactor, gây nổ dây chuyền làm sập cả nơi ấy.',
        '– Có thế thôi à? – Grimm hỏi.',
        '– Chuyện xảy ra là vậy.',
        '– Hừ, đúng là thám tử, tin tức lúc nào cũng nhỏ giọt từng tí. Bài báo của tôi dừng ở đó, nhưng tôi biết câu chuyện không chỉ có vậy. Tôi sẽ đào tiếp. Rồi sẽ có ngày tôi biết những gì cô biết, và vượt qua cô.',
        'Pixy chạy theo cậu về tòa báo, nhắc cậu còn hứa trả công, nhưng trước khi đi vẫn ngoái lại.',
        '– Thám tử vẫn là người hùng như xưa, chưa bao giờ dừng lại cả.'
      ] },
      { h: 'Ở Sở Cảnh sát', p: [
        'Firtho mà lại có mặt ở Sở Cảnh sát thì tình hình hẳn không ổn. Munin tới để xem vụ án đi tới đâu, và gặp bạn mình ở đó. Hóa ra chính Lorin đã mời Firtho tới.',
        'Romme, Daniel Boulden, Evan King và vụ buôn lậu Silverium của UVW, theo lời ông, như một cơn ác mộng giữa đời thực. Dân chúng phẫn nộ, còn Hoàng cung thì gây sức ép, cho rằng vụ Cinderella là hậu quả của nhiều năm buông lỏng giám sát UMI và đòi điều tra. Đây là dịp tốt để hạ uy tín UMI, họ sẽ không bỏ qua.',
        'Nhưng UMI cũng không ngồi chờ công lý. Họ đã thuê luật sư, định đổ hết cho bác sĩ Romme. Ông tham tiền, tiêm cho công nhân, giết họ, rồi liên lạc với Daniel Boulden để chở xác tới lò thiêu, còn Vorsch chỉ lơ là trách nhiệm giám đốc xưởng chứ không biết gì. Đổ được tội cho một người đã chết thì còn cứu vãn được danh tiếng. UMI và Vorsch đang xin tại ngoại, và Lorin sợ nếu được, ông ta sẽ bị đưa ra khỏi Silvernia ngay khi có dịp.',
        '– Chúng ta biết bọn chúng đã làm gì, làm thế nào – Munin nói. – Chỉ còn thiếu chứng cứ.',
        'Romme và Evan King đã chết, Daniel Boulden không biết chi tiết, lò thiêu thành đống đổ nát, còn ở xưởng thì mọi dấu vết của Vorsch đều đã bị xóa. Chỉ còn những công nhân biết Vorsch đã làm gì, mà ai được hỏi cũng từ chối ra tòa. Điều tra ra mới biết họ đều đã bị “thăm hỏi”. Có người tới dọa nạt, đưa tiền bịt miệng. “Anh sắp chết rồi. Không muốn để lại chút gì cho gia đình sao?”',
        'Vì thế Lorin mới mời Firtho. Chỉ cần chữa được cho họ, họ sẽ chịu nói. Firtho bảo trong người họ có Silverium, không chữa ngay thì nhiều khả năng sẽ chết. Nhưng thuốc ổn định có thể kìm không cho nó ăn mòn cơ thể, đổi công thức một chút, có lẽ sẽ giảm được độc tính. Đó là hy vọng duy nhất lúc này, <span class="clue" data-clue="firtho">phương thuốc của Firtho</span>.',
        '– Bệnh nhân nào có cậu làm bác sĩ cũng là may mắn – Munin nói.',
        '– Thôi ngay đi. Chẳng có gì chắc chắn trăm phần trăm cả, tôi chỉ có thể thử. Mà thời gian thì không còn nữa, tôi phải về chỉnh công thức đây.',
        'Firtho đi rồi, Lorin bảo cô ấy không nói ra, nhưng lo cho những người thợ chẳng kém ai. Rồi ông cảm ơn Munin đã giúp vụ Cinderella.',
        '– Đâu phải công của mình tôi. Chính Ashley đã dẫn tôi tới sự thật, từng bước một.',
        'Nhắc tới Ashley, Lorin vẫn áy náy chuyện bắt cô thử giày, khi ông suýt còng tay cô đưa về đồn. Giá tìm được cô lúc này thì tốt, vì cô là nhân chứng quan trọng. Chỉ tiếc là Rex…',
        'Ông chưa nói hết thì Cảnh sát trưởng Rex bước vào. Rex vốn không ưa người ngoài nhúng tay vào việc của cảnh sát, nhưng ở vụ Cinderella, Thám tử có vẻ đã giúp được đôi chút, nên các lần can thiệp trước đây của cô sẽ được bỏ qua. Còn cô trợ lý Ashley, dù là nạn nhân trong vụ xưởng, vẫn là nghi phạm trong vụ giết Evan King. Thám tử mà biết cô ta ở đâu thì phải báo ngay.',
        '– Ashley đã thôi làm trợ lý – Munin đáp. – Tôi không biết em ấy đi đâu.',
        '– Có hợp tác hay không thì chúng tôi vẫn có trách nhiệm điều tra.',
        'Đúng lúc ấy Lorin bước vào giữa hai người.',
        '– Cảnh sát trưởng Rex, tôi vừa nảy ra một ý cho vụ buôn lậu Silverium. Hay là ta tung tin đã tìm được chứng cứ mới, chỉ về phía người trong nội bộ UMI?',
        'Ông vừa nói vừa đưa Rex đi, một tay phẩy ra sau lưng.',
        'Munin nhìn theo mà mỉm cười. Đó là <span class="clue" data-clue="lorin">sự che chở của Lorin</span>.'
      ] },
      { h: 'Chiếc giường trống', p: [
        'Cảnh sát đang truy tìm Ashley, không lâu nữa sẽ lần ra phòng khám. Munin quay về xem tình hình cô, và thấy một chiếc giường trống.',
        'Giường đã được dọn gọn, chăn gấp ngay ngắn. Ống truyền dịch được rút ra, quấn cẩn thận rồi đặt sẵn một bên.',
        'Firtho về tới, cho biết Ashley đã tỉnh dậy rồi đi không một lời từ biệt. Lúc ấy Firtho không có ở đây, nhưng có người thấy Ashley đi một mình.',
        '– Chưa khỏi đã chạy khắp thành phố. Đúng là chủ nào tớ nấy.',
        '– Em ấy có để lại lời nhắn gì không?',
        '– Không có gì cả. Cô ấy xưa nay vẫn bướng, chắc không muốn bị tìm thấy đâu.'
      ] },
      { h: 'Nhà tù Hải quân', p: [
        '“Em không cần một mình chống lại cả thế giới. Phần còn lại, để chị lo.” Lúc Ashley tỉnh dậy, giọng nói ấy vẫn còn vọng trong đầu. Cô vẫn sống, và trên người là bộ quần áo Thám tử mua cho cô. Nhưng ngoài kia, người ta đang bàn tán rằng Vorsch định rửa sạch tên tuổi.',
        'Trong nhà tù Hải quân, một người mặc đồng phục cai ngục bước vào phòng giam. Vorsch mừng rỡ.',
        '– Cuối cùng cũng tới rồi! UMI cử tới đưa tôi ra phải không? Ấy, tôi quên cả phép tắc. Xin thứ lỗi, tôi ở trong này lâu quá rồi. Ngoài những gì UMI trả, tôi còn bảy tám biệt thự ở quê, và một khoản tiết kiệm lớn… Đưa tôi ra khỏi đây thì tôi xin biếu hết. Biếu hết…',
        'Rồi ông nhận ra người đứng trước mặt.',
        '– Là… là cô! Xin tha cho tôi, tôi van cô!',
        'Tóc Ashley hóa vàng. Lửa bùng lên khắp phòng giam, và tiếng thét của Vorsch tắt trong biển lửa. Giữa đám cháy, cô khẽ gọi Rachel, Miya, mọi người, trong lúc lính gác cầm dùi cui ùa tới, hô nhau đừng để kẻ giết người thoát.',
        'May mà Munin đuổi kịp cô. Vừa biết Ashley rời phòng khám, Munin đã đoán ngay cô sẽ đi tìm Vorsch, mà vào nhà tù Hải quân thì đừng mong ra được mà sống.',
        '– Em vốn không định ra – Ashley bảo.',
        'Cô đã đọc bài báo của Grimm. Thám tử đã làm cho cô nhiều hơn cô từng dám nghĩ, nhưng cũng là người cản đường cô. Vì vậy, màn cuối này cô phải tự mình làm.'
      ] },
      { h: 'Những cảnh sát giả', p: [
        'Munin chợt thấy xung quanh im ắng quá. Một nhóm người mặc đồng phục cảnh sát vây lại, tuyên bố cô Ashley bị bắt vì tình nghi giết ông Vorsch, nghi phạm đang bị tạm giam.',
        '– Đây là nơi chúng ta chia tay, Thám tử. Chị không cần phải… – Ashley nói.',
        '– Chị nói rồi. Từ giờ phần còn lại để chị lo.',
        '– Thám tử, hẳn cô biết che giấu tội phạm bị truy nã thì sẽ ra sao.',
        'Munin không trả lời câu ấy.',
        '– Quy trình của cảnh sát là vây hình quạt, súng chĩa vào giữa, người đứng người quỳ. Các người đứng thế này thì dễ bắn nhầm nhau, vậy mà chẳng ai bận tâm. Vì các người đâu phải cảnh sát.',
        '– Lộ rồi! Giết Thám tử, bắt lấy nàng công chúa!',
        'Sức mạnh của chúng là của những kẻ đã qua biến đổi Silverium. Chúng là người của bọn Thuần khiết.',
        'Munin và Ashley đánh bật từng đợt một. Khi Munin hỏi có phải Paraffin phái chúng tới không, một tên hấp hối mới cất tiếng.',
        '– Sự thuần khiết là con sóng lên xuống. Các ngươi đẩy lùi được một đợt sóng, nhưng không ngăn nổi biển cả. Kế hoạch của bọn ta chỉ mới bắt đầu. Đến ngày ấy, mọi thứ không thuần khiết sẽ bị xóa sạch.'
      ] },
      { h: 'Nàng công chúa', p: [
        '– Chúng chết cả rồi, cứ để cảnh sát dọn dẹp – Munin bảo. – Lên xe đi. Mình phải về văn phòng ngay, quanh đây có thể còn nữa.',
        'Trên đường, cô kể hết. Đó là bọn Thuần khiết, và một trong những kẻ cầm đầu, Paraffin, đứng sau mọi chuyện ở xưởng. Vorsch dùng công nhân buôn lậu Silverium chỉ để kiếm lời. Bọn Thuần khiết hợp tác với hắn vì một mục đích sâu xa hơn, dùng Silverium biến đổi con người, vượt khỏi giới hạn của xác thịt để đạt tới sự bất tử.',
        '– Bất tử? Silverium là độc dược. Rachel, Miya, ai cũng chết cả!',
        'Ashley cũng bị tiêm, cũng đổ bệnh như họ. Đêm ấy ở nhà kho bỏ hoang, cô đã bò trở vào trong, giữa ngọn lửa thiêu rụi các bạn.',
        '– Sao em không chết cùng họ?',
        'Munin nhắc lại lời Firtho, rằng vết thương của cô tự lành, rồi tới khả năng điều khiển lửa của cô. Silverium đã nhào nặn lại cô hoàn toàn. Ashley là vật thí nghiệm thành công duy nhất của chúng, là nàng công chúa mà chúng nhắc tới.',
        '– Ra là vậy. Chúng coi bọn em như kiến. Chúng tiêm Silverium, đứng nhìn bọn em chết, đốt xác bọn em, chỉ để tạo ra một con quái vật như em.',
        'Bọn Thuần khiết là lũ điên ám ảnh sự bất tử, Munin nói, ẩn trong bóng tối mà tay chân len lỏi khắp nơi. Chặn chúng lại chính là lý do cô quay về Silvernia. Nghe thế, Ashley hiểu ra lý do thật Munin điều tra vụ Cinderella, và cũng hiểu vì sao Munin bắn mình. Đó là để moi được tin về bọn Thuần khiết từ Vorsch.',
        '– Chị xin lỗi.',
        '– Không sao – Ashley bảo. – Hai chúng ta giống nhau, đều có mục tiêu không thể buông bỏ. Với lại em cũng từng tấn công chị bằng thuốc mê. Coi như hòa.',
        'Nhưng chuyện trước mắt thì chưa hòa được. Ashley vốn đã là nghi phạm số một vụ giết Evan King, giờ Vorsch chết, cảnh sát sẽ dốc toàn lực truy tìm cô, còn bọn Thuần khiết cũng đã nhắm vào cô. Cô đã nghĩ kỹ. Ngày mai cô sẽ rời Silvernia, lần theo dấu Paraffin từ lò thiêu, vì không thể để bọn Thuần khiết sống.',
        'Munin bảo như thế là tự đẩy mình vào chỗ trơ trọi. Bọn Thuần khiết không phải Vorsch, chúng có tổ chức, có nhiều sào huyệt, sát thủ của chúng đã qua biến đổi Silverium, một mình Ashley không địch nổi.',
        '– Em biết. Chính vì thế mới phải là em. Vì em không chết được. Em là quái vật, chị nhớ chứ?',
        '– Ashley, em có thể ở lại với chị. Chị sẽ gom chứng cứ, giúp em ẩn náu, rồi chúng ta cùng đối đầu bọn Thuần khiết.',
        '– Chị đã giúp em quá nhiều rồi, Thám tử. Đi tìm sự thật, giữ gìn công lý, đó là việc cả đời của chị. Em từng cầu có một người hùng như chị tới cứu bọn em, từng mỏi mòn chờ ngày công lý tới. Nhưng giờ em chọn đi tìm công lý theo cách của mình.',
        '– Còn nếu chị thử ngăn em thì sao?',
        '– Chị không ngăn được đâu, Thám tử.',
        '– Vậy ít ra hãy để chị vạch đường đi, để không ai bám theo em được. Ngày mai chị sẽ tiễn em ra khỏi thành phố.',
        'Văn phòng có đủ thứ Ashley cần, cô cứ thu xếp đồ đạc, thiếu gì thì bảo Alf.'
      ] },
      { h: 'Câu đố còn dang dở', p: [
        '– Chủ nhân, tóc Ashley hóa vàng rồi… mà người cô ấy như đang bốc lửa ấy – Alf chạy tới báo. – À, Alf hiểu rồi! Là phép thuật! Ashley biến thành Cinderella phải không?',
        'Munin bảo Ashley muốn đi.',
        '– Ồ… Nhưng lần trước đi, trông cô ấy buồn lắm. Chủ nhân ơi, Alf không biết Ashley có thích làm trợ lý cho chủ nhân hay không nữa.',
        'Munin nghĩ là có.',
        '– Alf không hiểu sao người ta lại chọn không làm điều mình thích.',
        'Alf nói đúng. Ashley chưa bao giờ dám theo đuổi điều mình muốn, và cô vẫn bị nhốt trong chính câu đố cô từng đố Munin. Muốn gỡ gánh nặng ấy, có lẽ phải đi vào từ Bí ẩn bạc bị trộm.',
        'Munin ôn lại từng chi tiết. Một <span class="clue" data-clue="rich">người giàu có</span> cất bạc vào két. <span class="clue" data-clue="key">Chiếc chìa khóa</span> ông ta giữ không rời, chưa ai đụng tới. <span class="clue" data-clue="coins">Số đồng bạc</span> trong két, tới lúc mở ra chỉ còn lại ít vụn. Và sau cùng là <span class="clue" data-clue="ants">những con kiến bị hiến tế</span>, ăn bạc xong, vừa bò ra khỏi két đã bị đốt thành tro.'
      ] }
    ],
    deduction: {
      intro: 'Trong cung điện ký ức, Munin bày lại câu đố của Ashley. Lời giải thì đã có từ trên chuyến tàu. Điều cô cần bây giờ là một cái kết khác.',
      steps: [
        { q: 'Chủ của chiếc két là ai?', uses: ['rich'],
          p: [
            'Người giàu có, đầu mối đầu tiên. Có thể ông ta nói dối, trong két vốn chẳng có bạc, chỉ để vu cho gia nhân? Nhưng chủ tớ không thù oán, ông ta chẳng có lý do. Bạc đã thật sự nằm trong két.'
          ] },
        { q: 'Mở két bằng cách nào?', uses: ['key'],
          p: [
            'Chiếc chìa khóa chưa ai đụng tới. Kẻ trộm muốn làm chìa giả thì phải có chìa thật trong tay, mà người giàu giữ nó không rời.',
            'Vậy không ai mở cửa két cả.'
          ] },
        { q: 'Trong két có gì?', uses: ['coins'],
          p: [
            'Những đồng bạc. Có thể bạc ở thể lỏng nên rỉ ra qua các khe? Nhưng người ta cất bạc vào két là để giữ nó, chẳng ai chọn một cái két để của cải chảy mất.',
            'Câu hỏi này ám chỉ một điều sâu xa hơn, và có lẽ còn một lời giải khác.'
          ] },
        { q: 'Vậy bạc đã bị trộm bằng cách nào?', uses: ['ants'],
          p: [
            'Kiến ăn bạc. Chúng bò qua khe cửa, tiết axit hòa tan bạc rồi nuốt vào. Khi chúng rời khỏi két, người ta đốt chúng để lấy lại bạc từ đống xác cháy đen. Đó là lời giải của câu đố, cũng là một ngụ ngôn tàn nhẫn về vụ Cinderella, về những năm tháng cay đắng Ashley đã sống qua.',
            'Ashley khóa chặt lòng mình để sự tàn nhẫn của người khác không chạm tới được nữa. Nhưng Munin không chịu cúi đầu trước một thế giới lạnh lùng, vô cảm. Vì họ, vì cô ấy, cô sẽ giành lấy cho bằng được cái kết cổ tích đang trôi xa khỏi tầm mắt.'
          ] },
        { q: 'Munin không để câu chuyện kết thúc ở đây. Những người bị vùi dưới các trang sách ấy thì sao?', uses: ['lorin', 'grimm', 'firtho'],
          p: [
            'Firtho đang nghiên cứu một phương thuốc giảm độc Silverium, và với tài y thuật của cô, sớm muộn gì những người thợ cũng sẽ được chữa. Grimm đã xé tấm màn che UVW, mà sự thật một khi đã được nhìn thấy thì không giấu đi được nữa. Còn cảnh sát tuy đã nhận diện Ashley trong vụ Evan King, nhưng Munin vẫn nhớ ánh mắt hiểu ý Lorin nhìn cô. Công lý vốn lạnh lùng, nhưng cũng có lúc biết động lòng.',
            'Vậy thì theo Munin, cái kết của câu chuyện nên viết thế này. Gã quản gia trong trò hộp ảo thuật dạo nọ mới là thủ phạm thật sự của vụ bạc bị trộm, còn con kiến nhỏ bé, nhờ có bạn bè giúp sức, đã giành được tự do.'
          ] }
      ]
    },
    ending: { h: 'Con kiến bước ra khỏi két', img: 'true',
      line: 'Con kiến vội vã bò ra khỏi chiếc két.',
      p: [
        'Những ngày sống dưới cái bóng ấy sắp qua rồi.',
        'Từ nay, cô chỉ sống cho chính mình.'
      ] },
    after: [
      { h: 'Chiếc váy vải rèm', p: [
        'Trong lúc ấy, Ashley đã thay đồ. Chiếc váy cô mặc là quà Rachel và Miya tặng hồi còn ở xưởng, may từ rèm vải hoa in, theo một mẫu họ thấy trên tạp chí thời trang. Cô chưa bao giờ nghĩ sẽ có dịp mặc nó. Họ từng định cùng nhau tới Quadric Emporium, mỗi người mặc chiếc váy của mình. Cô chỉ ước…'
      ] },
      { h: 'Lời giải mới', p: [
        'Sắp tới giờ, Munin tới hỏi Ashley đã thu xếp xong chưa.',
        '– Ashley, em có nhớ câu đố em ra cho chị hôm phỏng vấn đầu tiên không? Bí ẩn bạc bị trộm ấy.',
        '– Chị biết lời giải rồi mà. Câu đố chẳng còn ý nghĩa gì nữa.',
        '– Em đã viết lại nó. Giờ nó có một lời giải mới.',
        'Bí ẩn bạc bị trộm đã được giải, Munin kể. Nhà báo đã đưa sự thật lên mặt báo. Viên chánh thanh tra biết đó không phải lỗi của con kiến, nên để nó lọt qua khe cửa, còn bác sĩ thì đang cứu những con kiến đổ bệnh vì ăn bạc. Một con kiến rời khỏi dinh thự của người giàu. Nó không còn là công cụ của ai nữa. Hôm nay nó bắt đầu lại từ đầu, và từ nay, nó sống cho chính mình.',
        '– Bắt đầu lại sao được? – Ashley hỏi. – Rachel, Miya đáng được hạnh phúc, vậy mà họ đã chết để bảo vệ em. Chị nghĩ em có thể gạt họ đi mà sống vô tư sao?',
        '– Đời chẳng bao giờ vô tư cả. Lời giải mới không làm vơi đi nỗi day dứt và đau đớn của em. Đó là gánh nặng em phải mang, là cái giá của người sống sót.',
        'Con đường Ashley đã chọn, Munin nói tiếp, là con đường khó nhất, mang trên lưng hy vọng của những người đã khuất, lưu lạc, không tên, không nơi gọi là nhà. Nhưng đó là cuộc chiến cô đã chọn.',
        '– Em nên làm gì đây?',
        '– Em đã biết câu trả lời rồi.'
      ] },
      { h: 'Những người tới tiễn', p: [
        'Alf chạy vào báo có người tới gặp Ashley, chính Alf đã bảo họ tới.',
        '– Alf làm bánh mì đấy. Lần này Alf không bỏ muối vào nữa. Alf nếm thử rồi, ngọt lắm.',
        'Firtho đưa Ashley thuốc trung hòa độc Silverium, dặn băng không được quấn lâu kẻo nhiễm trùng, phải thay thường xuyên. Lorin chuyển lời rằng Cảnh sát trưởng Rex không tới được, nhưng mong cô bảo trọng.',
        'Rồi có tiếng gọi mọi người đứng vào chụp chung một tấm, và Ashley cảm ơn họ, cảm ơn rất nhiều. Đã đến giờ đi, chậm nữa là lỡ chuyến tàu treo.'
      ] },
      { h: 'Trạm tàu treo', p: [
        'Trên đường ra trạm, Munin dặn lại lộ trình một lần nữa. Ashley sẽ đi tàu treo lên phía bắc, trước rạng sáng sẽ tới ga cuối của tàu hàng ở Thượng Flocculent. Từ đó cô đổi sang tàu đi về phía đông, chuyến này ban đêm không soát vé, rồi xuống ở bến cảng Hạ Flocculent. Munin đã thu xếp sẵn một chuyến phà đợi ở đó để đưa cô ra khỏi Silvernia. Tàu treo, tàu hỏa, phà, ba chặng đường khác nhau, ai muốn bám theo cũng chẳng dễ. Munin còn đánh dấu lộ trình trên bản đồ, kèm mấy phương án dự phòng. Ra khỏi thành phố là Ashley phải tự lo cho mình, mà đường thì còn dài và khó mà bằng phẳng.',
        'Khi tàu sắp tới, Ashley gọi cô lại.',
        '– Thám tử, em thật sự, thật sự rất thích cùng chị phá án.',
        'Phá vụ này cùng Munin là lần đầu cô thấy muốn ở lại, không muốn rời bỏ thế giới này, không muốn chết, cũng không muốn mãi đuổi theo báo thù. Cô không biết đó là tình yêu, hay chỉ là người sắp chết đuối bám lấy thứ duy nhất giữ mình nổi. Hồi ở xưởng, Rachel và Miya vẫn bảo ai đưa được họ ra khỏi chốn ấy sẽ là hoàng tử của họ. Nhưng Ashley không chắc, vì biết ơn không phải là yêu.',
        'Cô muốn chứng minh cảm giác này hơn cả lòng biết ơn vì được cứu, rằng đó là một sợi dây giữa hai người ngang hàng, dù cô ở đâu, là ai. Vì thế cô phải đi. Đợi tới khi cô học được cách tự tin đứng bên cạnh Munin, khi cô có thể đứng thẳng mà nói chắc chắn rằng…',
        'Ashley không nói hết câu. Cô bước tới thật gần, giữa những cánh hoa bay, và đúng lúc ấy một chiếc xe chạy ngang, che khuất cả hai, chỉ còn thấy hai đôi giày đứng sát vào nhau.',
        'Khi xe qua, Ashley đã quay lưng đi. Munin đứng sững, mắt mở to.',
        '– Ashley, chị…',
        'Từ trên bậc thềm nhà ga, Ashley ngoái lại.',
        '– Một ngày nào đó em sẽ quay về.',
        'Munin chần chừ một thoáng rồi chạy theo. Cô ra tới sân ga thì Ashley đã bước lên chiếc tàu treo màu đỏ, mỉm cười nhìn cô qua khung cửa. Tàu chuyển bánh. Munin đặt tay lên lan can nhìn theo, khẽ dặn cô bảo trọng, cho tới khi đường ray chỉ còn trống trơn giữa trời chiều.'
      ] },
      { h: 'Thư của Ashley', p: [
        'Vài ngày sau, có một lá thư gửi “Thám tử thân mến”. Ashley viết rằng vụ Cinderella đã khép lại, và cô không còn bị cảnh sát truy nã. Cô không ngờ ngài Cảnh sát trưởng lại khoan dung đến thế, nên đoán chính Munin và Chánh thanh tra Lorin đã thuyết phục được ông. Dù vậy, khi mọi chuyện đã yên, cô định ra đầu thú để nhận hình phạt mình đáng chịu.',
        'Cô đoán Alf đã thành trợ lý mới của Munin. Chắc chữ Alf vẫn như gà bới, nhưng cô nghĩ Alf sẽ làm tốt, và nếu Alf có viết tên cô, xin Munin nhìn kỹ giùm cô một chút.',
        'Cô cũng nghe tin bác sĩ Firtho đã tìm ra cách chữa nhiễm độc Silverium. Firtho hẳn sẽ lại bảo chẳng gì chắc chắn trăm phần trăm, chỉ có thể thử. Nhưng Ashley tin cô ấy sẽ thử mãi cho tới khi mọi người đều được về nhà bình an, nên nhờ Munin cảm ơn cô ấy giùm.',
        'Còn nhờ bài báo của Grimm, UMI chịu sức ép dư luận chưa từng có, và một nữ công nhân đã được đề bạt làm trưởng bộ phận sản xuất. Ashley mong xưởng đã hoạt động trở lại, và sau ngần ấy nỗ lực, những người thợ cuối cùng cũng có một tương lai tốt hơn.',
        'Nhưng điều cô thật sự muốn nói là cô vẫn ổn. Cô chưa quên những gì Munin đã dạy, và sẽ không bao giờ quên, nên cô sẽ cố hết sức cho tới ngày hai người gặp lại. Cuối thư, cô chỉ ký một chữ: Ashley.'
      ] },
      { h: 'Người giữ mộ', p: [
        'Khép lá thư lại, Munin tìm về một nơi đã lâu không ghé, khu nghĩa trang yên tĩnh trong cung điện ký ức của người giữ mộ Morgane. Morgane nhận xét cô có vẻ khá hơn lần trước. Munin kể mình vừa phá xong một vụ và đang tập một việc mới, hình như gọi là nghỉ ngơi.',
        'Morgane bèn thử cô vài câu.',
        '– Cô là ai?',
        '– Tôi là Munin.',
        '– Ta đang ở đâu?',
        '– Trong cung điện ký ức của cô.',
        '– Đúng vậy. Nghĩa trang này chỉ là hình chiếu thôi. Câu cuối cùng, tôi là ai?',
        '– Cô là người giữ mộ.',
        '– Tốt lắm.',
        'Hai người gặp nhau ba năm trước, khi tâm trí Munin còn rối bời vì ác mộng, và chính Morgane đã dạy cô cách làm chủ nó, cách cất đi những ký ức cô chưa chịu nổi.',
        'Sức mạnh của cô đang lớn dần, Morgane nói, vì cô đã chạm được vào cung điện ký ức của người khác. Munin vẫn tưởng những ảo ảnh kia là tác dụng phụ của thuốc ổn định.',
        '– Không. Đó là ký ức thật của người khác. Lòng mỗi người là một tảng băng trôi, phần họ cho thấy chỉ là phần chóp, còn cô nhìn được cả thứ nằm dưới mặt nước.',
        'Có điều Munin chưa kiểm soát được sức mạnh ấy, và lúc này cũng chưa chịu nổi nó.',
        '– Mỗi ngôi mộ ở đây là một ký ức tôi không muốn quên – Morgane nói. – Nhưng đây là lần đầu tôi dựng bia cho người còn sống. Munin, cô trả lời tôi đi. Vì sao cô muốn đặt một ngôi mộ cho mình và Hugin?',
        '– Nơi này đánh dấu điểm cuối của tôi và Hugin… mà cũng là khởi đầu của chúng tôi. Tôi muốn nhắc mình đừng từ bỏ sự thật, cứ tìm tiếp, và rồi… không mang bí ẩn này xuống mồ.',
        '– …Tôi hiểu rồi. Tôi sẽ giữ ngôi mộ này giúp cô, cho tới ngày cô thật sự cần đến nó.'
      ] }
    ],
    clues: [
      { k: 'rich', vn: 'Người giàu có', en: 'Rich Man', d: 'Người giàu có nhắc tới trong “Bí ẩn bạc bị trộm”. Có thể là một đầu mối để bắt đầu.' },
      { k: 'key', vn: 'Chìa khóa', en: 'Key', d: 'Chiếc chìa khóa nhắc tới trong “Bí ẩn bạc bị trộm”. Có thể là một đầu mối để bắt đầu.' },
      { k: 'coins', vn: 'Đồng bạc', en: 'Silver Coins', d: 'Những đồng bạc nhắc tới trong “Bí ẩn bạc bị trộm”. Có thể là một đầu mối để bắt đầu.' },
      { k: 'ants', vn: 'Những con kiến bị hiến tế', en: 'Sacrificial Ants', d: 'Kiến ăn bạc, bị đốt khi rời khỏi két để lấy lại bạc từ xác cháy của chúng. Đó cũng là một ngụ ngôn tàn nhẫn về vụ Cinderella, về những năm tháng cay đắng Ashley đã sống qua.' },
      { k: 'lorin', vn: 'Sự che chở của Lorin', en: 'Lorin\'s Protection', d: 'Là nghi phạm trong vụ cái chết của vị thám tử đang lên, Ashley giờ đã bị để mắt. Munin vẫn nhớ ánh mắt hiểu ý Lorin nhìn cô. Công lý vốn lạnh lùng, nhưng cũng có lúc biết động lòng. Có lẽ Lorin sẽ có cách.' },
      { k: 'grimm', vn: 'Bài báo của Grimm', en: 'Grimm\'s Report', d: 'Grimm đã xé tấm màn che UVW, phơi bày chuyện bóc lột công nhân có hệ thống và đường dây buôn lậu Silverium. Chính ngòi bút của cậu đã lay động một công chúng vốn thờ ơ. Trước cơn phẫn nộ của dân chúng, Vorsch buộc phải đối mặt công lý.' },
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
    cloth: '#2b2d33', foil: '#d6d2c4', accent: '#c9a45c',
    deck: 'Chánh thanh tra Lorin bó tay trước một băng côn đồ. Một người như ông, lẽ ra phải dẹp chúng dễ dàng.',
    brief: 'Một băng côn đồ quấy phá dân phố, và Chánh thanh tra Lorin lại không trị nổi chúng. Mặt ông còn mang vết thương. Đằng sau rắc rối ấy là gì?',
    story: [
      { h: 'Bàn làm việc của Chánh thanh tra', p: [
        'Trước cổng Sở Cảnh sát River, một viên cảnh sát đi tới rồi lại đi lui, tay cầm bản báo cáo về vụ người sói ở xe diễu hành. Anh ta biết chắc Chánh thanh tra sẽ không ưng, mà đã không ưng thì thế nào cũng giảng cho cả buổi. Thám tử cầm lấy tập giấy, bảo để cô mang vào giúp.',
        'Chẳng ai giảng bài cho cô cả. Lorin đang ngủ gục trên bàn.',
        'Chính ông đã gọi cô quay lại Silvernia. Người này lúc nào cũng vùi đầu vào việc, giờ thì vùi đầu vào giấy tờ theo đúng nghĩa đen. Cốc cà phê cạnh tay ông chưa vơi giọt nào và vẫn còn bốc chút hơi. Ông chỉ vừa mới thiếp đi thôi.',
        'Hiếm khi có dịp ngắm kỹ bàn làm việc của một Chánh thanh tra. Nằm chỏng chơ bên cốc cà phê là <span class="clue" data-clue="glove">đôi găng đấm bốc</span> ông vẫn quý, dùng bao nhiêu năm tới sờn da, rách chỉ, thủng mấy lỗ.',
        'Kế đó là chồng hồ sơ chờ xử lý, tờ nào cũng có ghi chú và chữ ký của ông. Thám tử rút ra <span class="clue" data-clue="complaints">một lá đơn khiếu nại</span>. Người dân kêu có băng côn đồ gây rối, làm ồn, phá hoại của công. Cảnh sát đã nhắc nhở bằng lời mà đâu vẫn hoàn đấy, cần theo dõi thêm. Dưới cùng là lời phê của Lorin, nét chữ đẹp như in.',
        'Ghế kêu đánh két. Lorin choàng dậy, xin lỗi vì đã ngủ quên rồi vội vã đi họp. Lúc ông quay mặt lại, Thám tử mới thấy <span class="clue" data-clue="wound">miếng băng trên mặt</span>. Vết bầm nhỏ, không người sói nào đánh nhẹ tay đến thế.',
        'Một viên cảnh sát đứng gần đấy nói hộ: có đám côn đồ ăn mặc quái gở quậy trong phố, Chánh thanh tra ra đuổi thì bị chúng quay lại đánh.',
        '– Không có gì đâu. Tôi sẽ giải quyết. Không cần cô dính vào đâu – Lorin gạt đi.',
        'Nhưng cô thừa biết ông có thể đánh cả bọn bầm dập mà chưa kịp toát mồ hôi. Vậy sao ông không ra tay? Lorin há miệng, rồi lại ngậm miệng. Chưa bao giờ cô thấy ông lúng túng như thế.',
        '– Ông mời tôi về, lại còn vất vả mãi để tìm trợ lý cho tôi – cô nói. – Tôi nghĩ mình đang mắc nợ ông. Đừng lo, chuyện này cứ để tôi, loáng cái là xong thôi.'
      ] },
      { h: 'Bộ ba rắc rối', p: [
        'Dẹp mấy đứa ngỗ nghịch thì khó gì. Thám tử lần theo lá đơn khiếu nại, và người viết đơn hạ giọng kể rằng hôm qua cảnh sát có tới, mà bọn chúng nào có sợ. Giờ ông chỉ lo chúng quay lại trả thù. Muốn tìm thì cứ ngó quanh tòa nhà bên phải.',
        '– Chúng chạy lối kia. Mỗi đứa một màu tóc – một người qua đường chỉ thêm. – Không lẫn vào đâu được!',
        'Quả là không lẫn vào đâu được. Thám tử bước tới hỏi thẳng, có phải hôm qua chúng đã đánh một cảnh sát.',
        '– Hả? Tôi làm đấy thì sao nào?',
        'Ba cái bóng ba màu vụt chạy, vừa chạy vừa thách cô đuổi. Chúng nhanh thật, có điều chúng không biết khu này còn một lối tắt.',
        'Trong hang ổ, Alex, Bobo và Caesar cố làm ra vẻ hung tợn hết mức. Vẻ hung tợn ấy kéo dài được đúng một trận. Đánh xong, một đứa lao tới chắn trước bức vẽ trên tường, van cô đừng xóa. Đó là Chúa tể Silverfist! Bẻ gãy thân này thì được, chứ tinh thần thì đừng hòng!',
        'Với một tên du côn đầu đường, câu ấy sâu sắc đến lạ. Thám tử nhìn lại chúng lần nữa, và lần này cô thấy trên áo mỗi đứa nửa cái huy hiệu, trông như của Trường Luyện kim.',
        '– Thủ lĩnh của các cậu đấy à? Vậy nói xem tìm Silverfist ở đâu, rồi các cậu sẽ khỏi phải đau thêm.',
        '– Cô sẽ chẳng bao giờ tìm được ông ấy. Bọn tôi cũng chẳng ai tìm được! Vì… vì ông ấy đi rồi! Đi mãi rồi!',
        'Có đánh thêm cũng chỉ đến thế. Thám tử đổi cách.',
        '– Này, tôi là thám tử tư, không phải người của cảnh sát. Các cậu hứa đừng gây rối nữa, tôi sẽ giúp tìm vị Chúa tể Silverfist này. Thấy sao?',
        'Muốn biết “Silverfist” là ai thì phải bắt đầu từ <span class="clue" data-clue="wall">bức graffiti</span> kia. Trên tường là một người đàn ông che mặt, một tay đeo găng đấm bốc. Dáng người ấy, cánh tay ấy, cô cứ thấy quen quen.',
        'Nhưng thứ ba đứa quý nhất lại là <span class="clue" data-clue="tag">chữ ký của “Silverfist”</span> ở góc tranh. Nó xiêu vẹo, chữ nọ xọ chữ kia, như thể người ký phải dùng tay không thuận.'
      ] }
    ],
    deduction: {
      intro: 'Một băng côn đồ quấy phá dân phố, và người lẽ ra dẹp được chúng dễ như trở bàn tay thì lại lãnh một cú đấm. Phải có lý do.',
      steps: [
        { q: 'Vì sao Lorin không dẹp nổi mấy tên côn đồ?', uses: ['wound', 'complaints'],
          p: [
            'Lorin không thể nói mình không biết chuyện. Chính tay ông đã phê và ký vào đơn khiếu nại, nét chữ đẹp như in. Ông tới tận nơi khuyên răn, rồi đứng yên cho người ta đánh.',
            'Mấy cậu thiếu niên thì không đủ sức làm khó ông. Vậy thứ giữ tay ông lại không nằm ở nắm đấm của chúng.'
          ] },
        { q: '“Silverfist” là ai?', uses: ['glove', 'wall', 'tag'],
          p: [
            'Chữ ký trên tường gần như không đọc nổi. Thế nhưng nhìn riêng từng chữ, nhất là chữ S và chữ R, thì lại giống một nét bút cô vừa thấy sáng nay. Và chiếc găng trong bức vẽ kia, cô cũng đã thấy, nằm cạnh một cốc cà phê chưa uống.',
            'Đám nhóc đã vẽ thần tượng của mình lên tường. Rất có thể thần tượng ấy đang ngồi trong Sở Cảnh sát, mặt dán băng.'
          ] }
      ]
    },
    ending: { h: 'Sự thật sau rắc rối', img: 'wall',
      line: 'Một bóng người quen thuộc trên tường, và một nét chữ quen thuộc.',
      p: [
        'Thám tử đặt hai hình ảnh chồng lên nhau trong đầu: chiếc găng trên bàn Lorin, chiếc găng trên bức tường. Khớp hoàn toàn, tới cả dòng chữ khắc ở cổ găng. Người mà lũ trẻ thề sống thề chết tôn thờ cũng chính là người chúng vừa đấm cho một cú.',
        'Bảo sao ông không đỡ đòn.',
        'Nghe cô nói xong, Lorin thở dài. Bí mật này ông vốn định mang theo xuống mồ. Thám tử không cười ông. Cô chỉ nhận xét rằng đánh bao nhiêu trận thì lũ trẻ ấy cũng chẳng chừa, muốn trị chúng phải nhờ tới chính thần tượng của chúng.'
      ] },
    after: [
      { h: 'Lời nhắn của Silverfist', p: [
        'Lorin nhất quyết không làm Silverfist nữa. Ông đã thề bỏ hẳn chuyện ấy, mà Lorin bây giờ cũng khác xa Lorin của mười năm trước.',
        '– Thật ra bọn chúng chỉ là học trò, cần có người đưa về đường ngay – Thám tử nói. – Mà có ai bảo ông phải lộ mặt đâu? Mang chiếc găng theo rồi đi với tôi.',
        'Ba đứa đã chờ sẵn. Vừa thấy Lorin, chúng la lên rằng biết ngay mà, cô về phe cớm, rồi xông vào. Lại thêm một trận nữa, và kết quả thì vẫn như trận trước.',
        'Đợi chúng nằm yên, Thám tử mới bảo cô đã liên lạc được với Silverfist. Ông không tới được vì nhiều lẽ, chỉ nhờ cảnh sát chuyển lại món đồ này cùng một lời nhắn. Bộ ba nhìn chiếc găng, rồi nhìn Lorin đầy ngờ vực.',
        '– Khoan, bọn tôi cũng có một câu hỏi. Nói xem, trong trận cuối cùng Silverfist dùng găng hiệu gì, hả?',
        '– Ha, tưởng mình ranh lắm à? Tôi già hơn cậu chứ chưa lẩn thẩn đâu, nhóc. Ông ấy đánh tay không! – Lorin đáp ngay.',
        'Ba đôi mắt mở to. Chúa tể Silverfist còn sống!',
        'Lời nhắn là hãy quay lại trường. Kèm theo đó có một mật mã chỉ chỗ Silverfist đang ở, mà muốn giải được thì cần đủ thứ kiến thức học trên lớp. Bộ ba lập tức đoán ông đang bị giam ở đâu đó. Lorin dặn còn gặp chúng gây rối là ông bắt, rồi buông thêm một câu, rằng chắc bọn chúng cũng chẳng đủ sáng dạ mà giải nổi. Chúng tức tối thề sẽ giải cho bằng được, cứu Silverfist ra, rồi quay lại cho cớm một trận.',
        '– Thế à? Chà, vậy tôi xin nín thở chờ ngày đó – Lorin nói.',
        'Khi chỉ còn hai người, ông quay sang hỏi cô thấy ông dỗ trẻ con có khéo không.',
        '– Khéo đến bất ngờ.',
        'Ông kể ngày xưa mình cũng y như chúng, mê phá án, giải đố, làm anh hùng, đi tìm kho báu. Mấy chữ trên cổ găng là khắc từ hồi đó. Giờ găng đã trao, Silverfist đã sống lại, ông chỉ mong chúng tin mà sống cho tử tế, và nhờ Thám tử thỉnh thoảng ghé ngó chừng giúp.',
        'Cô ghé thật. Ba đứa xin lỗi vì đã coi thường cô, hứa từ mai không trốn học nữa, dù một đứa có vé xem nhạc tuần sau, còn một đứa quen thức khuya nên sáng không dậy nổi. Hứa xong, chúng chụm đầu bàn bạc. Trong lúc Chúa tể còn bị giam thì phải có thủ lĩnh mới, một người thầy đúng nghĩa, vừa mạnh vừa nhanh, lại có cánh tay bạc…',
        '– Quý cô Silverarm!',
        'Chúng còn đòi cuối tuần tới nhà cô liên hoan. Thám tử bảo mình phải đi rồi và rảo bước thật nhanh. Sau lưng cô, ba cái bóng ba màu lũ lượt chạy theo.'
      ] }
    ],
    clues: [
      { k: 'wound', vn: 'Vết thương của Lorin', en: 'Lorin\'s Wound', d: 'Lorin dán băng lên một vết thương trên mặt. Vết thương nhỏ, khó mà do người sói gây ra. Có vẻ ông bị bầm khi cố bắt một tên côn đồ.' },
      { k: 'complaints', vn: 'Đơn khiếu nại của dân phố', en: 'Citizen\'s Complaints', d: 'Một người dân phản ánh có băng côn đồ gây rối, làm ồn và phá hoại. Đã nhắc nhở bằng lời nhưng vẫn bị quấy phá, cần theo dõi thêm. Cuối hồ sơ có lời phê và chữ ký của Lorin.' },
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
    cloth: '#1c2440', foil: '#d8c08a', accent: '#8aa1d6',
    deck: 'Một quý ông chết trong phòng khách sạn, và hai nghi phạm đều có điều cần giấu.',
    brief: 'Hội Red Herring mở thử thách suy luận đầu tiên: một nhà văn chết trong phòng khách sạn lúc chín giờ tối, nhưng một tiếng sau vẫn có người thấy ông bước ra khỏi phòng.',
    story: [
      { h: 'Lời rao trên phố', p: [
        'Một căn phòng, một thi thể, hai nghi phạm, còn công lý thì vẫn treo lơ lửng! Tiếng rao vang khắp khu Boutique trên phố Four Crowns.',
        'Thám tử dừng bước. Khách sạn Viola Tricolor vừa có án mạng sao? Người dẫn trò tươi cười giải thích rằng đây là thử thách suy luận hằng tháng của hội Red Herring, rồi dúi cho cô một cuốn Sổ tay vụ án, thứ ai tham gia cũng được phát.',
        'Trang đầu là <span class="clue" data-clue="particulars">biên bản khám nghiệm</span>. Người chết là nam giới trưởng thành, một nhà văn viết tiểu thuyết, đã ở khách sạn được một thời gian. Ông chết vào khoảng chín giờ tối qua vì một cú đánh mạnh sau đầu. Lúc được phát hiện, trên người ông không còn một mảnh vải.',
        'Nghi phạm đã khoanh lại còn hai. Việc của người chơi là chỉ ra ai trong hai người ấy đã ra tay. Cuối sổ có một dòng chữ nhỏ: đây là lần đầu hội tổ chức phá án, diễn viên có quên lời hay đạo cụ có sai sót thì mong quý vị bỏ qua.'
      ] },
      { h: 'Căn phòng dựng sẵn', p: [
        'Nằm thay cho nạn nhân là một ma-nơ-canh gỗ, mượn từ tiệm quần áo. Ban tổ chức cẩn thận tới mức <span class="clue" data-clue="naked">lột nó trần trụi</span>: áo quần, giày, tất, thứ gì của người chết cũng biến mất. Cạnh đó có một nhân viên khách sạn đứng lúng túng ra mặt, chẳng rõ anh ta đóng vai gì trong vở này.',
        'Thám tử soi đèn dọc khung giường. Ở mặt trong thanh gỗ cuối giường in <span class="clue" data-clue="bootprints">một đôi dấu giày</span>. Ai lại đi cả giày lên giường nằm?',
        'Trong phòng còn một cánh cửa khóa. Khóa mở, và sau cửa là một cuốn sổ có tựa “Nhật ký của người chết”. Người viết than thân trách phận từ đầu đến cuối: sao chỉ mình ông phải sống thế này, khổ từ nhỏ, uống sữa ăn thịt bao nhiêu cũng chẳng khá hơn. Ông <span class="clue" data-clue="secret">ôm một bí mật</span> trong lòng và sợ ngày nó lộ ra. Ông tin rằng cả gã vệ sĩ cũng đang cười sau lưng mình.',
        'Trang cuối kết bằng một quyết tâm. Ông không chịu sống thế nữa, phải thay đổi thôi, và việc đầu tiên là <span class="clue" data-clue="dismissal">đuổi gã vệ sĩ</span>.',
        'Bên dưới còn sót lại mấy dòng góp ý của ban tổ chức, chê cái tựa có vấn đề, vì có ai đặt tên nhật ký như thể biết trước mình sắp chết bao giờ. Người trả lời hứa sẽ sửa ngay. Nhìn trang bìa thì biết lời hứa ấy đi tới đâu.'
      ] },
      { h: 'Những người trong cuộc', p: [
        'Nhà văn chết lúc chín giờ. Thế mà mười giờ, <span class="clue" data-clue="sighting">có người thấy ông</span> ăn mặc chỉnh tề bước ra khỏi phòng.',
        'Nhân chứng còn nhớ thêm rằng người ấy <span class="clue" data-clue="stature">cao đúng bằng tấm bìa</span> dựng gần đó. <span class="clue" data-clue="mcbarley">Tấm bìa ấy</span> là hình quảng cáo cỡ người thật của ông McBarley, và nghe đồn ai nhìn vào mắt ông thì được thần Suy luận ban cho cảm hứng. Thám tử nhìn thử. Ông McBarley nhìn lại cô, không nói gì.',
        'Người phục vụ thì kể rằng nhà văn <span class="clue" data-clue="shoes">hầu như chẳng bao giờ cởi giày</span>, mà đôi giày da ấy ông cũng không cho ai đụng tới.',
        'Còn lại hai nghi phạm, khác nhau một trời một vực. <span class="clue" data-clue="bodyguard">Gã vệ sĩ</span> to cao vạm vỡ, đứng cạnh ông McBarley thì ông phải ngước lên. <span class="clue" data-clue="girlfriend">Cô người yêu</span> nhỏ nhắn, đứng cạnh ông thì thấp hơn thấy rõ.',
        'Kẻ thừa, người thiếu, chẳng ai vừa với tấm bìa.'
      ] }
    ],
    deduction: {
      intro: 'Người chết không đi lại được. Vậy mà theo lời khai, ông chết lúc chín giờ và ra ngoài lúc mười giờ.',
      steps: [
        { q: 'Chết lúc chín giờ, sao mười giờ còn có người thấy?', uses: ['particulars', 'sighting'],
          p: [
            'Nhân chứng không nhìn thấy nạn nhân. Nhân chứng chỉ nhìn thấy quần áo của nạn nhân, và một người ở bên trong.'
          ] },
        { q: 'Vì sao thi thể không còn mảnh vải nào?', uses: ['naked'],
          p: [
            'Quần áo biến mất vì có người cần tới chúng. Hung thủ khoác đồ của nhà văn lên mình rồi đường hoàng bước ra cửa.',
            'Màn cải trang ấy lại vô tình để lộ một con số không giả được, đó là chiều cao. Ai cao vừa đúng chừng ấy?'
          ] },
        { q: 'Người bước ra cao đúng bằng tấm bìa. Đó là ai?', uses: ['girlfriend', 'stature'],
          p: [
            'Gã vệ sĩ cao hơn hẳn, mà một người vạm vỡ thì không thể co lại trong một đêm. Loại hắn ra, chỉ còn cô người yêu.',
            'Cô thấp hơn tấm bìa, nhưng thấp thì vẫn có cách. Người ta không thể tự làm mình lùn đi, còn cao lên thì được, miễn là có đúng món đồ.'
          ] },
        { q: 'Cô người yêu cao lên bằng cách nào?', uses: ['bootprints', 'shoes', 'secret'],
          p: [
            'Nhà văn nằm mà vẫn đi giày, nên dấu giày cuối giường là của ông. Nhưng thi thể thì đang để chân trần, và với đôi chân trần ấy, ông quá thấp để chạm tới chỗ có dấu giày.',
            'Có giày thì chạm tới, không giày thì không. Đôi giày đặt riêng ấy đã cho ông thêm mấy phân mà cả đời ông không có, và đó là điều ông giấu suốt bao năm.'
          ] }
      ]
    },
    ending: { h: 'Đôi giày giữ bí mật', orig: 'Death Shod in Secrets', img: 'true',
      line: 'Một bí mật giấu vì xấu hổ, một nhà văn bị giết trong đêm.',
      p: [
        'Người dẫn trò thấy cô ngẩng lên thì hỏi ngay: vậy ai mới là hung thủ thật sự?',
        'Thám tử bắt đầu từ đôi giày. Vì mặc cảm với dáng người thấp bé, nhà văn đi giày độn đế đã nhiều năm. Thế nên ông nhất quyết không cởi, cũng không để ai chạm vào.',
        'Chỉ người gần gũi nhất mới biết chuyện ấy, và cô người yêu đã dùng nó để dựng nên vụ giết người. Đêm đó, ra tay xong, cô mặc quần áo của ông rồi xỏ chân vào đôi giày độn. Nhân chứng thấy một dáng người cao đúng bằng ông McBarley đi ngang qua. Trong phòng, thi thể trần truồng nằm lại cùng bí mật của mình.',
        'Câu đố đầu tiên của hội Red Herring khép lại ở đó.'
      ] },
    alt: { h: 'Ác ý của kẻ thân cận', orig: 'A Kin\'s Malice', img: 'alt', p: [
      'Ghép <span class="clue">Gã vệ sĩ cao lớn</span> với <span class="clue">Quyết định cho thôi việc</span>, ngón tay buộc tội sẽ chỉ sang gã vệ sĩ. Hắn cùng là đàn ông với nạn nhân, vậy kẻ cải trang đêm ấy phải là hắn.',
      'Động cơ cũng có sẵn. Biết mình sắp bị đuổi, hắn ôm hận và lạnh lùng ra tay với nhà văn. Nghe trọn vẹn lắm, chỉ có điều hắn vẫn cao hơn tấm bìa cả một khúc.'
    ] },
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
    title: 'Hai số phận',
    orig: 'One Pot, Parted Fates',
    chain: 'Án mạng giới thượng lưu',
    place: 'Voicepipe Café · Riverside, phố Morgue',
    cloth: '#3b2a2c', foil: '#d9c08a', accent: '#a8687c',
    deck: 'Cùng một bữa, hai kết cục. Sự thật nào nằm dưới mùi hạnh nhân đắng?',
    brief: 'Hai quý bà ngồi chung bàn ở Voicepipe Café, uống chung một bình cà phê, gọi hai miếng bánh hạnh nhân giống hệt nhau. Chỉ một người gục xuống.',
    story: [
      { h: 'Khách chạy ra đường', p: [
        'Cửa Voicepipe Café bật tung. Khách trong quán ùa ra phố Morgue, người còn nắm khăn ăn trong tay, người quên cả mũ.',
        'Thám tử đang đi ngang qua, và cô bước vào đúng chỗ mọi người vừa chạy ra.',
        'Bên trong chỉ còn hai vị khách. Một quý bà nằm trên sàn gỗ cạnh chiếc bàn tròn. Một quý bà khác đứng bên cạnh, vẻ mặt hoảng hốt.',
        '– Là cô… cô Thám tử…',
        'Thám tử quỳ xuống. Người nằm dưới sàn nhắm nghiền mắt, trước mũi và miệng không cảm thấy hơi thở nào. Thế nhưng mí mắt bà thỉnh thoảng lại giật khẽ, và dưới lớp váy, ngực bà vẫn phập phồng, rất nhẹ, như của một người đang cố nín.',
        'Vậy là người “chết” này đang thức. Nằm yên trên sàn gỗ lâu đến thế cũng cần không ít quyết tâm. Thám tử đứng dậy, không nói gì cả. Bà ấy muốn bày trò gì, cứ để xem đã.'
      ] },
      { h: 'Người bạn đi cùng', p: [
        'Quý bà đang đứng là phu nhân Catherine. Quý bà đang nằm là nữ bá tước Eleanor, bạn thân của bà. Hai người hẹn nhau uống cà phê chiều, chung một bình cà phê, mỗi người một miếng bánh hạnh nhân. Đang trò chuyện thì Eleanor kêu khó chịu, nôn, rồi ngã xuống.',
        'Cùng một bình, cùng một thứ bánh, chỉ một người gục. Dù là kịch hay thật, người bày ra chuyện này cũng khéo chọn đề bài.'
      ] },
      { h: 'Những gì còn lại trên bàn', p: [
        'Sàn cạnh ghế có dấu lau vội, hẳn là chỗ Eleanor nôn, nếu quả thật bà có nôn. Thám tử cúi xuống gần hơn. Quanh miệng và mũi bà vẫn phảng phất <span class="clue" data-clue="almonds">mùi hạnh nhân đắng</span>.',
        'Trên bàn là <span class="clue" data-clue="cups">hai tách cà phê</span>, tách nào cũng in một vệt son mờ. Một vệt nằm bên trái quai, một vệt nằm bên phải.',
        '<span class="clue" data-clue="pot">Bình cà phê chung</span> vẫn còn, loại cà phê đen làm nên tên tuổi của Voicepipe, và hai người đã uống khá nhiều. Trong khi đó, khay <span class="clue" data-clue="milk">đường viên và sữa</span> thì chưa ai đụng tới. <span class="clue" data-clue="cake">Hai miếng bánh</span> giống hệt nhau, miếng nào cũng mới bị cắn một chút.',
        'Trên cổ tay Eleanor là một chiếc đồng hồ trông đắt tiền, kim vẫn chạy đều. Người ta thường đeo đồng hồ ở tay không thuận. Bà lại <span class="clue" data-clue="watch">đeo ở tay phải</span>.'
      ] },
      { h: 'Hỏi Ginkgo', p: [
        'Ginkgo, người pha chế, thuộc lòng thói quen của hai vị khách này. Cả hai <span class="clue" data-clue="black">chỉ uống cà phê đen</span>, cô nói. Với họ, cho sữa hay đường vào cà phê là chuyện không thể tha thứ.',
        'Vậy là khay đường sữa vô can. Độc, nếu có, phải nằm ở chỗ khác. Thám tử nhìn lại hai tách cà phê, một vệt son bên trái, một vệt son bên phải, và bắt đầu thấy đường đi của nó.'
      ] }
    ],
    deduction: {
      intro: 'Hai quý bà uống cà phê chiều, rồi một người đột ngột ngã xuống. Cứ cho đây là án mạng, thì nó đã được thực hiện thế nào?',
      steps: [
        { q: 'Chuyện gì đã xảy ra với nạn nhân?', uses: ['almonds', 'cups'],
          p: [
            'Hạnh nhân đắng là mùi của xyanua. Chất độc theo cà phê vào người nạn nhân, và đây là một vụ đầu độc có tính toán.',
            'Chỉ có điều cà phê rót từ cùng một bình, tách nào của ai là chuyện ngẫu nhiên. Làm sao hung thủ chắc được nạn nhân sẽ cầm đúng tách có độc?'
          ] },
        { q: 'Hai người ngồi chung bàn. Làm sao hung thủ chắc nạn nhân sẽ uống phần có độc?', uses: ['watch'],
          p: [
            'Hắn không cần chắc. Đồng hồ ở tay phải nghĩa là nạn nhân thuận tay trái. Người thuận tay phải nâng tách lên thì môi chạm một phía, người thuận tay trái thì chạm phía bên kia. Hai vệt son nằm ngược nhau là vì thế.',
            'Vậy hung thủ chỉ việc quét độc lên đúng phía ấy của <em>cả hai</em> tách. Ai cầm tách nào cũng được, người thuận tay phải sẽ không bao giờ chạm môi tới.',
            'Biết tường tận thói quen của nạn nhân đến vậy thì phải là người rất thân. Đã tới lúc nói chuyện lại với “người bạn thân nhất”.'
          ] }
      ]
    },
    ending: { h: 'Cái bẫy tay trái', orig: 'The Southpaw\'s Trap', img: 'true',
      line: 'Bí mật nằm trên mép tách: một bên là thuốc độc, một bên là đường sống.',
      p: [
        'Thám tử kể lại từng bước cho Catherine nghe: mùi hạnh nhân đắng, hai vệt son ngược phía, chiếc đồng hồ ở tay phải, rồi mép tách mà chỉ người thuận tay trái mới đặt môi vào.',
        'Đến đó thì người chết lên tiếng. Eleanor chậm rãi ngồi dậy khỏi sàn và chỉnh lại váy áo.',
        'Tất cả là một màn kịch trinh thám do hai quý bà tự dàn dựng. Trong vở ấy, thói quen thuận tay trái của Eleanor bị lợi dụng, độc quét lên đúng một phía của mép tách. Nhìn từ ngoài vào, hai người uống cùng một thứ, và “hung thủ” cứ thế thoát khỏi mọi nghi ngờ. Một bình, hai số phận.',
        'Thám tử còn đứng nói chuyện với họ thêm một lúc trước cửa quán. Vài hôm sau, trên báo có một mục nhỏ với dòng tít “Câu đố ẩm thực (kèm ưu đãi đặc biệt)”.'
      ] },
    alt: { h: 'Bi kịch chiếc bánh', orig: 'Tragedy of the Cake', img: 'alt', p: [
      'Nếu bỏ qua hai tách cà phê mà ghép <span class="clue">Mùi hạnh nhân đắng</span> với <span class="clue">Bánh đã ăn dở</span>, thủ phạm sẽ là cái bánh. Nhân hạnh nhân đắng tới mức gần như không nuốt nổi, và quý bà đáng thương bàng hoàng trước chất lượng tệ hại của Voicepipe Café, bàng hoàng tới ngừng cả tim. Một tai nạn đáng tiếc.',
      'Nghe chính mình nói ra, Thám tử cũng thấy không ổn. Cô đành gạt đi và suy luận lại từ đầu.'
    ] },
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
    cloth: '#3a2a22', foil: '#e2c48e', accent: '#c4703f',
    deck: 'Tưởng là tai nạn, nhưng hiện trường vương một mùi lạ. Dưới lớp vỏ tình yêu, sự thật còn ngột ngạt hơn cả khí than.',
    brief: 'Một người đàn ông chết trong giấc ngủ vì ngộ độc khí than, cửa sổ đóng kín, lò sưởi cháy suốt đêm. Mấy ngày trước, anh vừa cãi nhau to với em gái về chuyện cô sắp lấy chồng.',
    story: [
      { h: 'Người đàn ông bồn chồn', p: [
        'Báo cảnh sát chỉ làm mọi chuyện tệ thêm thôi. Người đàn ông cứ lẩm bẩm câu ấy trước một căn nhà ở Riverside, trên phố Morgue, đi qua rồi lại đi lại.',
        'Nghe tới hai chữ cảnh sát, Thám tử dừng bước hỏi có chuyện gì. Chuyện trong nhà thôi, anh ta gạt đi. Nhưng cô gái đang khóc bên cạnh đã nhận ra cô.',
        '– Có Thám tử ở đây thì mình đâu còn gì phải lo nữa.',
        '– Em muốn thuê Thám tử sao? – người đàn ông nói. – Thám tử thì cũng chỉ là cảnh sát có tiếng hơn chút thôi. Marsha, em có anh đây rồi. Anh sẽ giúp em…',
        '– Em biết, anh à. Nhưng nếu mình không thử, em sẽ ân hận cả đời – cô gái đáp, rồi quay sang Thám tử. – Xin Thám tử giúp chúng tôi! Tốn bao nhiêu tôi cũng trả!',
        'Thám tử nhận lời, và tới lúc này anh ta mới chịu kể. Anh ta tên Henry, Marsha là vợ chưa cưới của anh ta. Người sống ở đây là Martin, anh trai cô. Sáng sớm nay họ thấy Martin chết trên giường, chắc vì quên mở ống khói lò sưởi nên ngạt khí. Dạo này bao nhiêu chuyện lạ rồi cũng được gọi là tai nạn, Henry nói, nên chuyện nhà họ chắc cũng thế thôi.',
        'Marsha chỉ sợ một điều. Đã thành vụ án thì người ta sẽ động tới thi thể anh cô, mà cô thì không muốn ai làm phiền anh nữa. Điều tra mà không được khám người chết thì khó, nhưng Thám tử hứa sẽ giữ lời. Đổi lại, hai người phải báo cho Sở Cảnh sát.',
        '– Hả? Cô vẫn muốn chúng tôi báo sao? – Henry hỏi.',
        '– Đây có thể là án mạng, mà lời đồn thì lan nhanh lắm. Sở Cảnh sát có đủ khả năng để giúp người dân Silvernia.'
      ] },
      { h: 'Phòng ngủ khép kín', p: [
        'Căn hộ của Martin thuộc kiểu nhà thường thấy, phòng ngoài thông thẳng vào một phòng ngủ nhỏ. Cả nhà chỉ có một lò sưởi bé ở phòng ngoài. Thám tử đưa tay lại gần, vẫn còn ấm.',
        'Martin nằm trên giường như người đang ngủ. Cửa sổ nào cũng đóng chặt. Mọi thứ đều đúng kiểu ngộ độc khí than, trừ một điều. Khí than không màu, không mùi, còn căn phòng này thì <span class="clue" data-clue="odour">sực mùi băng phiến</span>. May mà chưa ai nghĩ tới chuyện mở cửa sổ cho thoáng.',
        'Có tiếng rì rì rất khẽ. Trong một góc khuất, <span class="clue" data-clue="reactor">một cỗ Glacies Reactor</span> đang chạy, đặt kín tới mức suýt nữa cô bỏ qua. Lò sưởi đỏ lửa suốt đêm, máy làm lạnh cũng chạy suốt đêm. Thảo nào phòng không thấy bí.',
        'Thám tử quay ra lò sưởi. <span class="clue" data-clue="flue">Lá chắn ống khói</span> đóng kín, khói không có đường thoát, và đó là thứ đã giết Martin. Nhưng dưới lớp tro lại có <span class="clue" data-clue="residue">một mảnh dẹt màu xanh lục</span> cỡ móng tay cái, không phải than, cũng chẳng phải gỗ. Trên gạch lót lò, thứ gì đó đã chảy ra rồi đông lại thành giọt, trông như <span class="clue" data-clue="wax">sáp</span>. Lá chắn ống khói cũng dính đúng thứ sáp ấy.',
        'Người ta quên mở ống khói thì không ai cần tới sáp.'
      ] },
      { h: 'Ba người ở phòng ngoài', p: [
        'Trong nhà còn một người đàn ông lạ, vừa thấy cô đã reo lên rằng đang định đi tìm cô. Ông ta sống gần đây, sáng nay thấy có chuyện nên chạy sang. Hai người kia rối tới mức đứng còn không vững, chính ông đã dập cái lò sưởi.',
        '– Cô phụ trách vụ này phải không? Nghe tôi nói này, đây là án mạng! Mấy hôm trước Martin vừa cãi nhau to với em gái, hôm nay người ta đã thấy cậu ấy chết. Trùng hợp sao được?',
        'Anh em trong nhà cãi nhau, mấy khi thành án mạng. Thám tử hỏi ông có nghe được họ cãi vì chuyện gì không. Bình thường thì không, vì tường nhà dày lắm. Nhưng hôm ấy to tiếng đến nỗi ông nghe rõ mồn một. <span class="clue" data-clue="objection">Martin không cho Marsha lấy chồng.</span> Cô mà cưới thì đừng hòng có một xu hồi môn, anh ta còn dọa sẽ tới xưởng làm ầm lên cho cô mất việc.',
        'Thám tử cảm ơn và khuyên ông về nhà cho an toàn.',
        'Bên kia phòng, Henry đang dỗ dành Marsha rằng anh ta sẽ không bao giờ bỏ cô. Hỏi tới thì anh ta chẳng biết gì. Sáng nay anh ta đi tập với ban nhạc như thường lệ, nghe người trong xóm bảo khu này có chuyện, nhớ ra nhà Martin ở gần đấy nên ghé xem, rồi cũng chỉ biết đứng an ủi cô mà thôi.',
        'Marsha vẫn chưa nguôi. Sao những lời cuối cùng cô nghe từ anh lại là mấy lời ấy? Váy cô bám đầy xơ vải. <span class="clue" data-clue="sister">Cô làm ở xưởng dệt</span>, phủi mãi vẫn bám lại, riết thành quen. Từ hôm cãi nhau, cô chưa gặp anh lần nào. Sáng nay tan ca đêm, cô đi dạo, rồi không hiểu sao lại đứng trước cửa nhà anh. Cô còn đang nghĩ xem phải nói gì. Gõ mãi không ai ra, cô lấy chìa khóa dự phòng mở cửa, vì thỉnh thoảng cô vẫn tới dọn nhà giúp anh.',
        'Cô không kể tiếp được nữa.'
      ] }
    ],
    deduction: {
      intro: 'Lá chắn ống khói đóng lại và Martin chết. Câu hỏi là ai, hay cái gì, đã đóng nó.',
      steps: [
        { q: 'Vì sao người chết đốt lò mà vẫn đóng kín cửa sổ?', uses: ['wax', 'reactor'],
          p: [
            'Trời chưa lạnh tới mức phải đốt lò rừng rực và chốt kín cửa. Martin thấy lạnh là vì cỗ Glacies Reactor giấu trong góc muốn anh thấy lạnh.',
            'Lá chắn ống khói thì được chèn bằng sáp cho mở sẵn. Lò cháy một lúc, sáp chảy, lá chắn sập xuống, khói ứ lại trong phòng. Khi ấy Martin đã ngủ. Đây không phải sơ ý, đây là một cái bẫy hẹn giờ.'
          ] },
        { q: 'Ai có lý do giết người anh?', uses: ['objection'],
          p: [
            'Trận cãi nhau hôm trước vang tới tận nhà bên. Martin chặn đường đám cưới, tức là chặn đường cả hai người, nên Marsha có động cơ mà Henry cũng có.',
            'Người gài bẫy phải để lại thứ gì đó của riêng mình.'
          ] },
        { q: 'Mùi băng phiến từ đâu ra?', uses: ['residue', 'odour'],
          p: [
            'Thứ ấy là mùi băng phiến. Trong lúc gài bẫy, hung thủ đánh rơi một vật nhỏ xuống lò, dẹt, màu xanh lục, cỡ móng tay cái.',
            'Một miếng gảy đàn guitar. Khi cháy, nó bốc mùi long não hắc, ngửi chẳng khác gì băng phiến.'
          ] }
      ]
    },
    ending: { h: 'Tình yêu không lối thoát', orig: 'Inescapable Love', img: 'true',
      line: 'Sự thật và tàn nhẫn nấp dưới tấm áo tình yêu.',
      p: [
        'Miếng gảy đàn thường làm bằng celluloid, thứ rất dễ bắt lửa, cháy lên thì sặc mùi long não. Trong mấy người đứng ở đây, chỉ có một người chơi guitar, và sáng nay anh ta còn đi tập với ban nhạc.',
        'Khi viên cảnh sát tới, Thám tử gọi cả Marsha lẫn Henry lại và báo trước rằng điều cô sắp nói sẽ rất khó nghe. Rồi cô kể. Cỗ máy làm lạnh giấu trong góc để Martin phải đốt lò, đóng cửa. Miếng sáp giữ lá chắn, chờ lửa làm nó chảy ra. Marsha nghe tới đâu, mặt tái đi tới đó. Vậy là có người sắp đặt, nhưng làm sao biết được là ai?',
        '– Trong phòng vẫn còn mùi băng phiến – Thám tử nói. – Mùi ấy bốc ra từ miếng gảy đàn này khi nó cháy.',
        'Chỉ chừng ấy là Marsha đã hiểu. Cô quay sang Henry. Thám tử bảo có lẽ chính anh nên nói ra, với vợ chưa cưới của mình.',
        '– … Tôi thiếu mất một miếng gảy – Henry lẩm bẩm. – Vậy ra tôi để rơi nó ở đây…',
        'Marsha gào lên. Martin là người thân duy nhất cô còn lại, sao anh nỡ? Henry nói mình không thể để Martin làm hại cô. Thứ tình cảm Martin dành cho em gái đã méo mó từ lâu mà cô không nhận ra. Anh ta tính chuyện này không phải ngày một ngày hai, cũng biết sẽ có lúc bị phát hiện, nhưng chưa từng thấy sợ. Vì anh ta yêu cô. Vì Martin còn sống thì hai người không bao giờ cưới được nhau.',
        '– Em có thể khuyên được anh ấy mà… nói chuyện với anh ấy mà… Còn việc anh làm…',
        'Cô không nói hết câu. Viên cảnh sát cảm ơn Thám tử rồi giải Henry đi.'
      ] },
    alt: { h: 'Tình yêu tìm đường thoát', orig: 'Love Seeking Flight', img: 'alt', p: [
      'Chọn <span class="clue">Danh tính người em gái</span> và <span class="clue">Mùi lạ ở hiện trường</span>, nghi ngờ sẽ đổ lên Marsha. Xưởng dệt dùng rất nhiều băng phiến để giữ vải. Khi tới gài bẫy sáp, cô mang theo mùi ấy vào phòng mà không hay, rồi căn phòng đóng kín giữ nó lại tới sáng.',
      'Marsha chết lặng. Người ta đang nói cô giết chính anh trai mình.',
      'Henry thì phản bác ngay. Theo chính lời Thám tử, hung thủ phải gài bẫy xong rồi đi trước khi Martin về. Suốt lúc ấy cửa sổ vẫn mở, mùi nào bám trên áo cô mà chẳng bay hết từ lâu? Viên cảnh sát nghe cả hai bên rồi thừa nhận chưa đủ bằng chứng để buộc tội.',
      '– Hừ, tôi đã nói rồi mà – Henry lên tiếng. – Đến thám tử cũng đâu phải lúc nào cũng tin được.',
      'Anh ta dịu giọng khuyên Marsha rằng cái chết của Martin là một tai nạn đáng buồn, còn hai người vẫn có cả cuộc đời phía trước. Marsha xin lỗi Thám tử, và xin khép vụ này lại ở đây.'
    ] },
    clues: [
      { k: 'wax', vn: 'Giọt sáp', en: 'Droplet-Shaped Wax', d: 'Những giọt sáp bắn trên gạch lò sưởi, lá chắn ống khói cũng dính đúng thứ sáp ấy.' },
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
    cloth: '#24262b', foil: '#e3dcd6', accent: '#a8333e',
    deck: 'Người chết đeo mặt nạ bạc, vết thương trên xác tự biến mất, và kẻ nằm dưới mộ dường như đã sống lại.',
    brief: 'Bác sĩ Firtho biến mất khỏi phòng khám của chính mình, mang theo một chiếc túi đựng xác. Lần theo dấu cô, Thám tử tới nghĩa trang nhà Williams giữa đêm, nơi một học giả nghiên cứu ma cà rồng vừa được chôn, và vết thương trên xác ông đã không còn.',
    story: [
      { h: 'Phòng khám vắng chủ', p: [
        'Mùi vani và sô-cô-la bay khắp Văn phòng Thám tử, lẫn trong đó là một mùi gì khác nữa. Alf lại bày trò trong bếp. Không cháy, cũng không khói. Thám tử khen một câu rồi định đi pha trà, vì tưởng bánh là phần mình.',
        'Bánh không phải phần mình. Đó là <span class="clue" data-clue="apology">bánh tạ lỗi</span>, có thả mấy viên kẹo cam thảo hình sao mới ra. Alf đã lỡ lấy con dao mổ Firtho để quên ở đây đem chặt gà quay, mà món gà ấy thì cả nhà vừa ăn hôm kia.',
        'Thám tử quá hiểu Firtho nên biết một chiếc bánh chưa chắc đã đủ, đành nhận lời đi cùng. Dọc đường cô cứ thấy có gì là lạ. Alf làm hỏng đồ thì dễ hiểu. Nhưng Firtho mà bỏ quên dao mổ, lại còn không nhận ra mình thiếu một con, thì chẳng giống Firtho chút nào.',
        'Phòng khám The Corner khóa cửa dù chưa tới giờ nghỉ. Hai người vào được bên trong thì không thấy ai, chỉ có một lọ thuốc nằm chỏng chơ trên bàn, như thể chủ nhân vội tới mức chẳng kịp cất.',
        'Trên sàn có <span class="clue" data-clue="liquid">một vũng chất lỏng đổ</span>, và một vật to, hẳn là khá nặng, đã bị kéo lê qua đó về phía cửa. Tấm thảm chùi chân thì dính <span class="clue" data-clue="debris">thứ bùn sẫm màu</span>, lẫn rêu và phân bón. Bùn ấy chỉ có ở nghĩa trang, hoặc công viên được chăm sóc kỹ.',
        'Dưới sàn còn một lá thư bị vò thành cục. Thư đề ba ngày trước, do một người tên Sidney viết, báo rằng ông Williams đang ốm rất nặng và xin Firtho tới nhà càng sớm càng tốt. Firtho vốn không phải người để cảm xúc dắt đi, vậy mà đã vò nát nó.',
        '<span class="clue" data-clue="williams">Williams.</span> Thám tử từng thấy cái họ này rồi, khắc trên một tấm bia trong nghĩa trang của Nhà thờ Ánh Sáng.'
      ] },
      { h: 'Đêm ở nghĩa trang', p: [
        'Nghĩa trang dày đặc dấu chân, hẳn vừa có rất nhiều người qua lại. Nhìn kỹ thì có một đôi là của Firtho. Thám tử cứ lần theo nó, và tìm thấy cô bên một ngôi mộ mới.',
        '– Tôi mới ở đây chưa bao lâu mà cậu đã tìm ra rồi. Đang theo dõi tôi đấy à? – Firtho nhướng mày.',
        '– Theo dõi à? Ha, để lại chừng ấy manh mối thì cứ như cậu muốn người ta đi theo vậy.',
        'Người nằm dưới mộ là Howard Williams, một học giả ngành dược, bạn đồng môn rồi thành bệnh nhân của cha Firtho. Cha mất, Firtho nhận chăm sóc ông. Gan ông yếu đã lâu, nhưng cô vẫn giữ được cho ông khỏe mạnh. Rồi chừng nửa năm trước, một cô hầu gái viết thư báo rằng ông không cần cô nữa, cũng không muốn gặp cô. Firtho tìm cách hỏi cho ra lẽ, ông nhất định không tiếp.',
        'Mãi tới hai hôm trước mới có thư của Sidney. Firtho vội tới thì người nhà đã khiêng thi thể ra, bảo ông chết vì đau tim. Nửa năm trước, ông không hề có triệu chứng nào như thế. Cô xin khám, người hầu giữ cô lại rồi đẩy ra ngoài. Cô chỉ kịp thấy một cánh tay thò ra khỏi tấm vải phủ. Trên ống tay áo có một vết rách dài đẫm máu, và vùng da quanh vết thương bầm tím bất thường.',
        'Vì vậy đêm nay cô định đào mộ lên khám nghiệm.',
        '– Việc tôi sắp làm là phạm pháp đấy, Thám tử – Firtho nói. – Nên trừ phi muốn thành đồng phạm… tôi khuyên cậu rời đi.',
        'Thám tử ở lại, chỉ dặn Alf đừng nhìn.',
        'Nắp quan tài mở ra. Mặt người chết hơi nhăn vì đau, hai mắt nhắm. Da mặt, môi, tai và chân móng tay đều tím, lưỡi có vết tự cắn, mặt và mí mắt trong lấm tấm những đốm xuất huyết. Ông chết vì ngạt, hoặc vì dị ứng làm nghẽn thanh quản, mà cũng có thể vì đau tim thật.',
        'Nhưng vết thương trên cánh tay phải thì không còn.',
        'Firtho nhớ rõ nó mảnh, dài chừng bốn phân, và không thứ màu vẽ nào đánh lừa được cô. Hay đây không phải Howard? Không, cô quen ông từ lâu, chắc chắn là ông. Vậy chỉ còn một khả năng: vết thương đã tự lành sau khi ông chết. Y học chưa từng ghi nhận chuyện nào như thế.',
        'Họ chưa kịp nghĩ tiếp thì một bầy người sói lao ra, ngay cạnh Nhà thờ Ánh Sáng vốn có người canh gác. Chúng đông quá, cả ba đành vừa đánh vừa chạy, và trong lúc hỗn loạn, chiếc bánh Alf kỳ công nướng rơi mất. Bù lại, Firtho đã kịp mang theo một cánh tay của người chết.',
        'Về tới nơi, nghĩ kỹ lại, Thám tử thấy bầy sói xuất hiện quá đúng lúc, như thể có kẻ muốn đuổi họ khỏi cái xác. Firtho hỏi cô có cùng mình đi tới cùng không. Cô nhận vụ này.',
        'Sáng hôm sau, Thám tử còn ngỡ mình vừa qua một cơn ác mộng, cho tới khi nhớ ra Firtho đang đợi ở tầng dưới, mắt thâm quầng. Cô hứa chắc rằng kẻ giết người sẽ bị tìm ra.',
        '– Ba năm rồi mà chẳng thay đổi gì – Firtho nhận xét. – Có chăng là cái tài mạnh miệng của cậu đã lên hàng nghệ thuật.'
      ] },
      { h: 'Dinh thự nhà Williams', p: [
        'Howard chết ở nhà, nên họ bắt đầu từ đó. Dinh thự nằm ở phía tây bắc Dayfair Way, không xa phòng khám, biển ngoài cổng khắc tên ông. Hai cô hầu gác cổng nhận ra Firtho và xông vào đuổi khách, tới khi bị hạ mới chịu nói chuyện tử tế. Lệnh của cậu chủ là không cho ai vào, nhưng nếu Sở Cảnh sát cử người tới thì có lẽ cậu sẽ hợp tác.',
        'Ở Sở, người ra tiếp không phải Lorin mà là Rex, và thứ họ nhận về là một bản cáo buộc. Đêm qua mộ của Howard Williams bị phá, thi thể vừa chôn bị lấy mất, tới giờ vẫn chưa tìm thấy. Nhân chứng thấy hai kẻ khả nghi. Một phụ nữ tóc nâu mặc áo blouse trắng, và một phụ nữ tóc bạc mặc đồ bạc pha tím, đội chiếc mũ chóp rất dễ nhận.',
        'Hai người phụ nữ ấy đang đứng ngay trước mặt ông, và cả hai cùng sững người. Firtho chỉ lấy một cánh tay. Vậy phần còn lại đâu?',
        'Họ thay nhau nói lảng, nào là nổi tiếng thì có kẻ bắt chước cách ăn mặc để gây án, nào là khỉ cũng biết mặc quần áo người. Rex không cười. Thám tử đành thú nhận đêm qua họ có đào mộ, và ông tuyên bố từ giờ họ là nghi phạm chính, không được cảnh sát giúp, bị cấm tới Nhà thờ Ánh Sáng.',
        '– Nhưng Rex, tôi khuyên ông đừng để cơn giận che mờ phán đoán mà hãy tập trung vào chính cuộc điều tra – cô nói. – Đó là bổn phận của một người thi hành luật pháp.',
        '– Ồ, tôi biết rõ bổn phận của mình. Đừng lo, nghi phạm – Rex đáp.',
        'Vừa ra khỏi Sở thì có người gọi tên Firtho. Đó là Madeline, trợ lý của Nam tước Edgar. Ông đang trên đường tới viếng nhà Williams, thấy hai người cãi nhau với cảnh sát nên cho xe dừng lại, và có ý mời họ đi cùng.',
        'Trên xe, Edgar mừng rỡ nhận ra Firtho, vẫn dáng vẻ trầm mặc và chiếc áo bác sĩ thùng thình ấy, vẫn là “Miss Mortis”. Cái tên đó có từ hồi cha Firtho để lộ chuyện con gái lén mổ xác, khi cô còn là một đứa trẻ ít nói, chỉ thích đứng trong góc tối nghe người lớn bàn luận. Còn Edgar thì ngần ấy năm trông vẫn trẻ y như xưa.',
        'Thám tử kể qua chuyện bị cản đường, nhưng chưa nhắc tới vết thương biến mất và bầy sói ở nhà thờ. Edgar chưa từng thấy thám tử làm việc bao giờ, nên thách cô đoán xem ngoài tước hiệu quý tộc, ông còn là ai.',
        'Cô nhìn cặp kính vàng khắc tên Học viện Hoàng gia, rồi chiếc vòng cổ hoa diên vĩ tráng men nạm kim cương nhỏ mà nhà Flora ưa chuộng. Dáng ngồi thì thẳng tắp, chẳng giống ai suốt ngày còng lưng bên bàn sách. Một người của Học viện mà không phải học giả, vậy hẳn là người làm việc với tiền bạc.',
        'Edgar thích thú xác nhận. Ông là quản sự của Học viện, chuyên bảo trợ những học giả trẻ có triển vọng. Cả Howard lẫn Erwing, cha của Firtho, đều từng được ông nâng đỡ. Có ông đi cùng, ông hứa, thì không ai dám từ chối cô.',
        'Quả nhiên lần này cửa mở. Bên trong mùi bụi nồng, đèn lại tối khác thường.',
        'Sidney, cô hầu đã viết thư, mừng vì không chỉ mình thấy chuyện này có gì không ổn. Theo cô, chỉ trong sáu tháng cuối, sức khỏe ông chủ mới sa sút hẳn, và cậu chủ Boris thì chẳng có vẻ gì là đau buồn. Hôm ấy ăn sáng xong, ông về phòng làm nghiên cứu và dặn không ai được quấy rầy. Khoảng ba giờ chiều, <span class="clue" data-clue="sidney">một tiếng hét vọng ra</span> từ phòng ông. Mọi người chạy tới thì cửa đã khóa trái từ bên trong, phải đợi Boris mang đồ tới cạy khóa. Lúc cửa mở, Howard đã nằm bất động dưới sàn.',
        'Boris bắt mạch, sai lấy vải phủ lên rồi cho làm tang lễ ngay trong chiều. Cả nhà đều dự, và ông được chôn lúc chập tối. Không ai được lại gần thi thể, nên cô cũng không thấy vết thương nào.',
        'Quản gia Jekyll, nét mặt lo lắng vì không biết rồi mình có giữ được việc không, cũng trả lời đến nơi đến chốn. Sau bữa sáng, ông vào phòng bàn chuyện nghiên cứu với chủ. Từ trưa thì ông cùng Grant và cô hầu gác cổng Hannah <span class="clue" data-clue="jekyll">ra ngoài mua đồ</span>, mỗi người một nơi, tới gần tám giờ tối mới về và nghe tin. Ông còn đưa cả bảng phân công ra làm chứng.',
        'Hỏi về Edgar, Jekyll kể mọi khoản tiền nghiên cứu của Howard đều do Nam tước cấp. Howard từng đem tiền ấy trả lương người làm, sau tự thú, và kể từ đó Edgar giữ một bộ chìa khóa nhà để tới xem tiến độ bất cứ lúc nào, gồm cả chìa phòng ngủ. Boris trước kia cũng có, nhưng bị cha thu lại vì sa vào rượu chè cờ bạc. Cậu ta đốt sạch tiền dành dụm của cha, khiến những bức tranh quý trong nhà phải bán đi, thay bằng tranh chép, rồi còn định trộm thuốc của ông đem bán. Bị bắt quả tang, cậu ta nói thẳng rằng cha chết thì của cha cũng thành của con.',
        'Còn đèn trong nhà tối là vì nửa năm nay ông chủ không chịu nổi ánh sáng, lại ăn ít dần và chỉ thích bít tết thật tái. Firtho lắc đầu. Đó hoàn toàn không phải triệu chứng của bệnh cũ.',
        'Người hầu Grant, trông như một cậu nhóc mà cứ khăng khăng mình đã ngoài ba mươi, thì thào thêm một chuyện khác. Chiếc mặt dây chuyền rơi trong nhà là của Jekyll, bên trong có ảnh phu nhân Maria. Jekyll thầm thương bà đã lâu, chỉ là bà chưa từng đáp lại. Vậy có thể nào ông ta giết chủ để được gần bà? Khả năng ấy không thể loại trừ, dù trông Jekyll chẳng có vẻ gì là vui.'
      ] },
      { h: 'Căn phòng khóa trái', p: [
        'Boris say khướt, ngồi chắn trước cửa phòng cha mình và đuổi Thám tử đi. Edgar bước lại bảo cậu ta đứng dậy thì Boris chỉ thẳng vào ông.',
        '– Cha tôi chết rồi, ở đây ông chẳng còn quyền gì nữa… Tất cả là lỗi của ông! Ông chẳng là gì cả!',
        'Gào xong, cậu ta đổ gục xuống. Edgar mời Thám tử vào phòng, còn mình thì cáo bận. Nếu gặp ngõ cụt, cô cứ tới Sunday Lounge tìm ông. Ông giúp nhiệt tình tới mức hơi đáng ngại.',
        'Căn phòng không có cửa sổ, và ổ khóa kiểu cũ một khi đã khóa từ bên trong thì phải có chìa mới mở được từ bên ngoài. Dưới khung giường có một vết lõm, như thể Howard từng giấu thứ gì ở đó. Cuốn sổ của ông toàn những ghi chép nguệch ngoạc về máu, về bốn thể dịch, về bột đất son, phẩm yên chi và si-rô. Đó là công thức máu giả trên sân khấu. Lẫn trong đó là một dòng về Boris, viết rằng đứa con ấy muốn ông chết.',
        'Trong lò sưởi là <span class="clue" data-clue="ashes">đống tro của rất nhiều quần áo</span>, còn sót những sợi len chưa cháy hết và vài chiếc khóa kim loại. Thám tử gạt tro ra, và thấy lưỡi một con dao rọc giấy bị hun đen. Nó đúng kích cỡ của vết thương Firtho đã thấy.',
        'Trên bàn có một cuộn băng dính vừa mới dùng, vì đầu băng vẫn còn dính, cạnh đó là <span class="clue" data-clue="syringe">một ống tiêm</span>. Nó từng chứa huyết thanh ma cà rồng hoặc thuốc mê đặc chế, nhưng giờ không còn một giọt. Người dùng đã cố ý rửa sạch.',
        'Tủ áo thì trống trơn, bên trong có <span class="clue" data-clue="closet">những vệt trắng dài</span>, mảnh, nằm lộn xộn, như thể thứ gì dán ở đó đã bị giật ra. Không muốn đụng vào vật chứng, Thám tử xin Sidney một cuộn băng khác, rồi nhờ Firtho giúp làm thí nghiệm. Firtho vốn mê thí nghiệm nên gật đầu ngay, và chỉ hiểu ra khi đã bị dán chặt trong tủ.',
        'Thử vài tư thế thì vị trí của các vệt hiện rõ, có lẽ là cổ chân, đầu gối và vai. Nhưng cũng rõ rằng không ai tự dán mình trong đó lâu mà không chết ngạt. Mải nghĩ, Thám tử quên cả gỡ Firtho ra.',
        '– Đó chẳng phải thí nghiệm gì hết – Firtho nói khi đã thoát được.',
        '– Tôi mới trói cậu có một tí thôi mà. Là Alf hay ai khác thì chắc họ chẳng kêu ca gì đâu… – Thám tử lỡ miệng.',
        'Firtho bỏ đi.',
        'Boris lúc này đã tỉnh rượu phần nào, nhưng vẫn khó chịu ra mặt vì người ngoài cứ <span class="clue" data-clue="boris">xen vào chuyện nhà mình</span>. Hỏi tới nợ nần, cậu ta bảo đã trả hết rồi, mà trả bằng tiền ở đâu ra thì lại lảng mắt đi. Cậu ta nhớ lúc cửa bật mở có mùi khét, còn cha thì nằm trên sàn, mắt trợn ngược, lưỡi thè ra, môi dính máu, mặt trắng bệch.',
        'Đó không phải khuôn mặt cô đã thấy dưới mộ.',
        'Để không ai kịp mớm lời cho ai, Thám tử và Firtho chia nhau hỏi riêng hai cô hầu có mặt hôm ấy, Sidney và Annie. Lần này là một khuôn mặt khác nữa, mắt nhắm nghiền, môi mím chặt, đầy vẻ sợ chết. Cùng một người chết mà <span class="clue" data-clue="accounts">mỗi người kể một khuôn mặt</span>. Hoặc tất cả đều nói dối, hoặc chẳng ai trong số họ thật sự nhìn thấy gì.',
        'Vết thương biến mất, chỗ nấp của hung thủ, những lời khai trái ngược. Thám tử nghĩ mãi mà vẫn thiếu một mảnh. Giá có em trai ở bên thì có bị kẹt thế này không? Cuối cùng cô quyết định tới gặp Edgar. Firtho không đi cùng, viện cớ phòng khám đã đóng cửa gần hai ngày. Vả lại Alf hay ai khác cũng làm trợ lý thay mình được kia mà.'
      ] },
      { h: 'Chiếc mặt nạ thứ bảy', p: [
        'Ở Sunday Lounge, Edgar không vội trả lời. Ngày xưa, ông kể, người ta trữ lúa trong những căn lều sơ sài, gặp đủ nắng, gió và mưa thì lúa hóa thành rượu. Chuyện của Howard cũng thế. Nghiên cứu đưa ông ấy tới một ngã rẽ, để ông ấy hóa thành một thứ khác.',
        'Người chết trong căn phòng kia không còn là người nữa mà đã thành ma cà rồng. Vì vậy mới sợ ánh sáng, vết thương mới tự lành, và mới tự chui ra khỏi mộ. Đó vốn là đề tài Howard theo đuổi dưới sự bảo trợ của ông. Vụ này chẳng có hung thủ nào hết, còn người hầu khai vênh nhau chỉ vì Boris bắt họ giấu chuyện ấy.',
        '– Đừng nghe ông ta.',
        'Firtho bước vào, mang theo cánh tay của Howard mà cô vừa <span class="clue" data-clue="firtho">khám nghiệm xong</span>. Theo độ phân hủy, ông chết vào khoảng giữa trưa hôm ấy, và mô chết của ông y hệt mọi xác chết bình thường. Nếu đã hóa ma cà rồng, sao lại như thế?',
        'Edgar chỉ nhún vai, bảo mình đâu phải học giả, rồi đưa cho Thám tử một chiếc chìa khóa. Câu trả lời cô tìm nằm ở chi nhánh High Peers của Viện Nghiên cứu.',
        'Một học giả ở đó nhận ra chìa khóa và dẫn họ vào phòng thí nghiệm của Howard. Trên giá, ống nghiệm trống mất hai chỗ. Trong hồ sơ, chính Howard cũng hoài nghi chuyện ma cà rồng có thật, vậy mà các bản báo cáo gửi Nam tước lại viết nắn nót về những biến đổi trên cơ thể mình. Nào da tái đi, nào sợ ánh sáng, có lúc còn mất hẳn dấu hiệu sống. Firtho gạt đi, mấy thứ đó bác sĩ nào cũng tạo ra được. Có điều Howard hẳn rất muốn Edgar tin là mình sắp thành công.',
        'Theo ghi chép, muốn hóa ma cà rồng thì phải làm <span class="clue" data-clue="rites">một nghi thức</span>, tiêm loại huyết thanh đỏ rồi úp Mặt nạ bạc lên mặt, và xong nghi thức, mặt nạ sẽ thành khuôn mặt mới. Một tập khác nói về thứ thuốc mê đặc chế màu vàng, làm từ độc tố, có thể tạm thời che đi mọi dấu hiệu sống, và tẩm lên đồ vật thì đồ vật ấy cũng mang dược tính.',
        'Trên giá có chỗ cho bảy <span class="clue" data-clue="mask">chiếc mặt nạ</span>, nhưng chỉ còn sáu. Người học giả nhớ rằng mới đây Howard đã mang về nhà một chiếc mặt nạ cùng hai lọ thuốc, một đỏ một vàng, nói là để tự vệ, và để dạy cho ai đó một bài học.',
        'Thám tử nhìn chỗ trống thứ bảy, và những lời khai vênh nhau bỗng có lời giải. Lúc được tìm thấy, <span class="clue" data-clue="masked">xác chết đeo mặt nạ</span>. Không ai thật sự nhìn thấy mặt ông. Boris muốn giấu nhẹm mọi thứ dính tới ma cà rồng nên bắt mọi người ngậm miệng, và mỗi người đành bịa ra một khuôn mặt.',
        'Dù vậy, Thám tử thú nhận, cô bắt đầu thấy có thể ma cà rồng là thật. Firtho đã nhận ra từ trước, vì cả ngày nay cứ nghĩ tới đâu là Thám tử lại thẫn thờ tới đó.',
        '– Tôi là bác sĩ. Tinh ý là bổn phận của tôi – Firtho nói, rồi ngập ngừng.',
        'Với Firtho, Thám tử là người đặc biệt. Và có lẽ Firtho cũng đặc biệt với Thám tử, dù chỉ một chút, nên mới được giao cho những việc không giao cho ai khác.',
        '– Tất nhiên rồi. Không ai thay thế được cậu, và với tôi cậu là người đặc biệt nhất.',
        'Firtho thở dài mắng một tiếng ngốc, rồi giục Thám tử về dinh thự nghỉ và trông chừng Boris. Mình sẽ ở lại đọc hết đống tài liệu.',
        'Sáng hôm sau, Thám tử tỉnh dậy trên sofa vì tiếng cãi vã. Boris đòi bỏ đi, vì sợ “thứ đó” sẽ quay lại trả thù. Jekyll giữ cậu ta lại theo lệnh của Nam tước, và Boris mắng ông không phải quản gia mà là chó săn của Edgar. Thám tử tuyên bố hôm nay cô sẽ khép lại vụ này, từ giờ tới lúc đó không ai được rời dinh thự. Chính Edgar là người nhắc cô rằng Miss Mortis vẫn chưa tới.',
        'Firtho nằm trên sàn phòng thí nghiệm, không thở, tim không đập.',
        'Trên cánh tay có một vết kim tiêm, <span class="clue" data-clue="bruising">da xung quanh bầm tím</span>, giống hệt vết bầm trên tay Howard. Thám tử gọi tên cô, gọi mãi trong tuyệt vọng. Rồi Firtho mở mắt và bắt đầu đọc số liệu.',
        'Cô tìm được cả hai lọ thuốc, không kịp thử cách nào khác nên tiêm luôn vào mình lúc nửa đêm, còn đeo cả mặt nạ. Huyết thanh ma cà rồng chẳng có tác dụng gì. Thuốc mê thì gần ba tiếng sau mới ngấm, rồi suốt bốn tiếng liền cô không thể tự tỉnh. Tỉnh rồi, <span class="clue" data-clue="state">tay chân vẫn rã rời</span>.',
        '– Đồ ngốc! Có cần kết quả tới đâu đi nữa, sao cậu lại lấy mình ra thử!?',
        '– Tìm hiểu những thứ thuốc chưa ai biết là một trong những bổn phận của bác sĩ – Firtho đáp. – Đó là trách nhiệm của tôi, nếu muốn làm một bác sĩ xứng đáng sát cánh cùng thám tử giỏi nhất Silvernia.',
        'Thám tử ôm chầm lấy cô, dìu cô tới giường, và hứa sẽ nhớ từng chi tiết. Ba năm rồi, đây là lần đầu Firtho được làm trợ lý duy nhất. Trước khi thiếp đi, cô chỉ hỏi mình làm có tốt không.',
        'Trong phòng ngủ của Howard còn một thứ khiến Thám tử nghĩ mãi: chiếc áo khoác dài và đôi giày da ông hay mang. Người hầu giặt đồ của ông gần như mỗi ngày, vậy mà trên da giày vẫn thoang thoảng <span class="clue" data-clue="scent">một mùi ngọt lẫn đắng</span>, như sô-cô-la hay cam thảo. Mùi này cô mới gặp gần đây thôi. Nhưng là ở đâu?',
        'Sau cùng, cô lập một danh sách ngắn, xem ai <span class="clue" data-clue="key">có chìa khóa</span> vào được những đâu. Cả Howard lẫn Nam tước Edgar đều có chìa cổng chính và chìa phòng ngủ. Jekyll chỉ giữ chìa cổng. Còn Boris thì cạy khóa rất thạo.'
      ] }
    ],
    deduction: {
      intro: 'Mọi chuyện bắt đầu từ một bác sĩ mất tích, còn đáp án thì nằm trong căn phòng khóa trái, nơi Howard Williams đã chết rồi dường như “sống lại”.',
      steps: [
        { q: 'Firtho đã đi đâu?', uses: ['liquid', 'debris'],
          p: [
            'Thứ bị kéo ra cửa vừa to vừa nặng, lại dính bùn nghĩa trang. Firtho mang nó từ ngoài về, cất trong phòng khám, và lần này lại mang đi. Biết tính Firtho thì đó chỉ có thể là chiếc túi đựng xác.',
            'Cô đang chờ một cái xác. Vậy đã có người chết.'
          ] },
        { q: 'Firtho định đón ai?', uses: ['williams'],
          p: [
            'Người trong thư họ Williams, đang ốm nặng, và có lẽ đã chết trước khi Firtho kịp tới. Gia tộc này có phần mộ sau Nhà thờ Ánh Sáng. Muốn tìm Firtho thì phải tới đó.'
          ] },
        { q: 'Howard chết lúc nào?', uses: ['sidney', 'firtho'],
          p: [
            'Sidney nghe tiếng hét lúc ba giờ chiều, và ai cũng nghĩ đó là tiếng kêu cuối cùng của Howard. Nhưng theo kết quả khám nghiệm, ông đã chết từ khoảng giữa trưa.',
            'Người chết không hét được. Nếu cả hai điều đều đúng thì <span class="clue" data-clue="scream">tiếng hét kia là của người khác</span>, và người ấy muốn được nghe thấy.'
          ] },
        { q: 'Vì sao các lời khai vênh nhau?', uses: ['accounts', 'mask'],
          p: [
            'Ai cũng nói dối, nhưng lại nói dối không khớp nhau, vì chính họ cũng không biết mình đang che điều gì. Lúc được tìm thấy, người chết đeo mặt nạ. Boris muốn giấu mọi dấu hiệu ma cà rồng, còn những người khác đành khai theo ý cậu, mỗi người một kiểu.'
          ] },
        { q: 'Vì sao vết bầm biến mất?', uses: ['masked', 'bruising'],
          p: [
            'Đây là điểm kỳ lạ nhất, mà cũng là chỗ dễ gỡ nhất. Trên tay người được khiêng đi có vết bầm, còn trên cái xác dưới mộ thì không. Firtho đã chứng minh bằng chính cánh tay mình, rằng thuốc mê đặc chế để lại đúng những vết bầm ấy trên người còn sống.',
            'Vậy thì chẳng có “hồi sinh” nào hết, mà có hai người. Dưới tấm vải liệm hôm ấy là <span class="clue" data-clue="body">một thân thể khác</span>, còn Mặt nạ bạc và quần áo của người chết lo nốt phần còn lại.'
          ] },
        { q: 'Kẻ giết người thoát khỏi căn phòng khóa trái bằng cách nào?', uses: ['body', 'closet'],
          p: [
            'Phòng khóa trái từ bên trong, người ta xông vào thì chỉ thấy xác chứ không thấy hung thủ. Nhưng trong tủ áo có vệt băng dính. Ở đó đã dán một thứ, và nó không phải hung khí.',
            'Đó là xác Howard. Hung thủ giấu ông vào tủ, đeo mặt nạ, rồi để thuốc mê biến mình thành cái xác, thế là được người ta khiêng thẳng ra khỏi phòng. Thoát khỏi căn phòng kín, trỗi dậy từ nấm mồ… tất cả hóa ra đơn giản vậy.'
          ] },
        { q: 'Tới đêm, cái xác thật đã nằm dưới mộ. Ai đưa nó về đó?', uses: ['state', 'scent'],
          p: [
            'Muốn đổi “thi thể” dưới mộ lấy xác thật, chỉ có thể làm khi nhà vắng người. Kẻ thế chỗ cái xác phải vắng mặt ở đám tang mà không ai thấy lạ, tức là một trong ba người ra ngoài mua đồ. Trong ba người ấy, chỉ quản gia Jekyll có vóc dáng giống Howard, lại giúp chủ làm nghiên cứu nên hiểu rõ thứ thuốc kia.',
            'Nhưng Firtho mê man nhiều giờ, tỉnh lại vẫn yếu rã rời. Jekyll cũng thế, làm sao tự đào mình lên rồi vác xác đi? Phải có thêm người nữa.',
            'Thám tử nhớ ra mùi trên đôi giày. Đó là chiếc bánh sô-cô-la Alf đánh rơi ở nghĩa trang đêm ấy. Sidney xác nhận lúc khiêng đi, cái xác vẫn mang giày. Vậy đôi giày trong phòng ngủ đã đi tới nghĩa trang trên chân một kẻ khác, kẻ đã vào phòng lấy áo và giày của Howard khi cả nhà đi đưa tang.'
          ] },
        { q: 'Jekyll có hành động một mình?', uses: ['key'],
          p: [
            'Kẻ ấy biết rõ tác dụng của thuốc mê, được Jekyll tin cậy, không có mặt ở đám tang. Và hắn mở được cả cổng dinh thự lẫn phòng ngủ để lấy cái xác trong tủ ra.',
            'Thám tử nhìn lại danh sách chìa khóa. Gạch đi người đã chết, chỉ còn một cái tên.'
          ] }
      ]
    },
    ending: { h: 'Kẻ giật dây sau tấm màn', orig: 'The Shadow Lurking Behind the Scenes', img: 'true',
      line: 'Howard Williams không hóa thành ma cà rồng. Xác chết sống lại chỉ là ảo ảnh do hai kẻ cùng dựng lên trong bóng tối.',
      p: [
        'Nam tước Edgar. Người đã cho họ đi nhờ xe, mở cửa dinh thự cho họ, rồi đưa tận tay cô chiếc chìa khóa phòng thí nghiệm.',
        'Howard Williams theo đuổi phép hóa thân ma cà rồng, nhưng lại rút bớt kinh phí nghiên cứu để lo cho gia đình. Edgar phát hiện, và quyết trả đũa bằng một âm mưu giết người. Ông ta tìm tới Jekyll và hứa rằng nếu trừ khử được Howard, Học viện sẽ hậu đãi người vợ góa của ông ấy. Thế là hai kẻ bắt tay nhau.',
        'Hôm ấy, ai cũng tưởng Jekyll ra ngoài mua đồ. Thật ra ông ta ở lại phòng Howard bàn chuyện thí nghiệm như thường lệ, và chính Howard khóa trái cửa từ bên trong. Đợi ông chợp mắt, Jekyll úp gối làm ông chết ngạt. Nhưng Howard đã đề phòng Boris từ lâu, giấu sẵn con dao rọc giấy dưới nệm, nên kịp chém trúng tay kẻ giết mình.',
        'Lưỡi dao đã tẩm thuốc mê. Jekyll biết chừng ba tiếng nữa mình sẽ lịm đi như chết. Trong ba tiếng ấy, ông ta đổi quần áo với Howard, dán xác ông vào tủ, đốt quần áo trong tủ cùng con dao, đeo mặt nạ lên, rồi hét lên một tiếng ngay trước khi thuốc ngấm.',
        'Boris khiếp đảm khi thấy chiếc mặt nạ, tin cha mình đã hóa thành ma cà rồng nên vội vàng lo tang lễ. Còn Edgar nhân lúc nhà vắng đem xác Howard ra nghĩa trang, đánh thức Jekyll dưới mộ rồi trả cái xác thật về chỗ. Thấy Firtho và Thám tử tới đào mộ, ông ta sai bầy người sói đuổi họ đi.',
        'Mọi thứ đã khớp, chỉ có điều chưa thứ nào đủ để kết tội một Nam tước. Muốn hắn hạ mặt nạ thì phải có một cái bẫy.'
      ] },
    after: [
      { h: 'Lột mặt nạ quản gia', p: [
        'Trước khi trở lại dinh thự, Thám tử đã biết mình phải diễn. Cô tập hợp mọi người lại. Ngày hôm ấy, cô nói, khi phá cửa xông vào, họ không tìm thấy nạn nhân. Họ tìm thấy chính kẻ giết người.',
        'Rồi cô quay sang Jekyll.',
        'Chuyến đi mua đồ chỉ để ai cũng tưởng ông ta vắng nhà. Thật ra ông ta vẫn ở trong phòng với Howard, và kẻ đeo mặt nạ hét lên hôm ấy chính là ông ta. Boris vốn sợ cha, lại càng sợ ma cà rồng, nên chẳng ai dám gỡ mặt nạ ra xem.',
        '– Quả là một suy luận khéo léo. Nhưng bằng chứng đâu, Thám tử thân mến? – Nam tước Edgar hỏi.',
        '– Phiền ông xắn tay áo lên, rồi chùi sạch thứ ông dùng để che vết thương – Thám tử bảo Jekyll.',
        'Jekyll im lặng một lúc rồi nhận hết. Ông ta không hề định dùng tới thứ thuốc ấy, chính chủ ông ta đã tẩm nó lên lưỡi dao. Khi thấy nó bắt đầu ngấm, ông ta hiểu mình chỉ còn một con đường.',
        'Edgar vỗ tay khen một màn trình diễn tuyệt vời, rồi vội về ghi lại. Đợi ông đi khuất, Thám tử mới nói với Sidney rằng vụ án đã phá, nhưng cô còn cần người giúp dụ một kẻ ra mặt. Cô khuyên đưa Boris vào bệnh viện, và nhờ Sidney nhắn Firtho tỉnh dậy thì tới gặp mình.'
      ] },
      { h: 'Lửa trong phòng sách', p: [
        'Lửa bốc lên trong phòng sách nhà Williams. Edgar và Madeline đứng ngoài cửa nhìn vào. Bên bàn, một người đàn bà mặc đồ tang gục đầu bất động.',
        'Phu nhân vốn yếu đuối, Edgar nói, mất chồng rồi mất con thì sao chịu nổi. Howard đã xuống mồ, con trai ông ta cũng vậy, và ngọn lửa này sẽ khép lại câu chuyện. Madeline kêu nóng. Ông xin lỗi vì hay quên giống loài của cô khác con người tới đâu, với bộ lông giấu bên dưới thì hẳn là nóng lắm.',
        '– Chà, chà, chà! Câu chuyện kết thúc rồi ư? – Thám tử bước ra. – Chúng ta không thể để nó kết thúc ở đây, khi sự thật vẫn còn bị che giấu!',
        'Trong phòng ngủ của Howard có một đôi giày ám mùi bánh sô-cô-la của Alf, cô nói, chiếc bánh rơi ở nghĩa trang đêm đó. Lúc ấy Jekyll đang mặc đồ của Howard nằm dưới mộ, nên người mang đôi giày này phải là kẻ khác, có chìa khóa, và vào được dinh thự khi cả nhà đi đưa tang.',
        '– Mùi của một miếng bánh ư? Chẳng chứng minh được gì cả – Edgar đáp.',
        '– Tôi cũng nghĩ đúng như vậy! Tất nhiên, đó mới chỉ là khởi đầu.',
        'Firtho đã đánh cược cả tính mạng để cho thấy người tiêm thuốc tỉnh lại cũng không nhấc nổi tay chân, nên Jekyll không thể tự chui khỏi quan tài. Phải có người lấy áo khoác và đôi giày của Howard để cải trang, mang xác ông tới nghĩa trang, đánh thức Jekyll rồi trả xác thật về mộ. Người ấy là Edgar. Jekyll nghe theo vì si mê phu nhân, hoặc vì một lời hứa nào đó. Edgar chỉ không ngờ Firtho lại tới với chiếc túi đựng xác, nên sai bầy người sói đuổi họ đi, để cái chết này mãi mãi là một truyền thuyết về ma cà rồng.',
        'Edgar khen cô suy luận tuyệt đẹp, chỉ tiếc đã muộn. Tội đã đổ lên đầu Jekyll, cậu chủ chết trong bệnh viện, còn phu nhân đang cháy trong kia.',
        '– Nam tước thân mến, ông khéo đùa. Đâu phải chỉ mình ông biết trò cải trang – Thám tử nói. – Ông có tận mắt thấy xác Boris không?',
        '– Không thể nào! Bọn người sói có thể ngu đần, nhưng mũi của chúng thì không lừa được! Làm sao cô kiếm nổi một cái xác giống cả mùi lẫn hình dáng trong thời gian gấp như thế…',
        '– Nhưng tôi thì kiếm được.',
        'Người đàn bà trong phòng cháy đứng dậy, cầm tờ báo đang bén lửa bước ra và trút bỏ lớp cải trang. Đó là Firtho, người mà chính Edgar từng nói là suốt ngày chỉ nghiên cứu xác chết.',
        'Edgar gọi Madeline. Cô trợ lý hóa thành người sói, đuổi họ ra tận ngoài phố, và phải vất vả lắm hai người mới hạ được cô ta.',
        'Tới lúc ấy Edgar mới chịu thua. Đứng trên bậc thềm trước ngôi nhà đang cháy, ông nói về các học giả của Học viện, những người đã đạt tới thành tựu không ai dám mơ dưới sự nâng đỡ của ông. Trong số ấy có cả cha của Firtho. Nhưng ánh sáng nào cũng có bóng. Howard không phải kẻ đầu tiên biển thủ tiền nghiên cứu, và xóa đi những vết nhơ như thế là bổn phận của ông.',
        '– Đồ súc sinh hèn hạ! – Firtho nói thẳng.',
        'Howard có làm giả kết quả thật, nhưng gia đình ông ấy nào hay biết. Vậy mà Edgar vẫn định giết cả Boris lẫn phu nhân Maria. Đó là thù riêng, đâu phải vì danh dự của Học viện.',
        'Edgar bật cười. Miss Mortis bé nhỏ mà cũng biết đứng ra bênh vực người khác. Cha cô hẳn sẽ vui lắm khi thấy cô không còn là đứa trẻ lủi thủi chỉ có con dao mổ làm bạn.',
        'Ông cảm ơn Thám tử vì màn trình diễn, nói đã tới lúc mình phải trả giá, rồi quay lưng bước vào biển lửa. Thám tử lao theo. Nhưng Madeline nằm dưới đất đã dùng chút sức cuối cùng túm chặt lấy chân cô, và cô chỉ còn biết với tay ra mà nhìn ngọn lửa khép lại.'
      ] },
      { h: 'Năm ngày sau', p: [
        'Báo đưa tin nhà Williams cháy rụi, sau được dựng lại nhờ Sở Cảnh sát giúp sức. Phu nhân Maria gom bản thảo của chồng thành bộ Di cảo Williams, trưng bày ngay tại dinh thự. Phần viết về ma cà rồng kéo tới rất đông người mê chuyện huyền bí, tuy chẳng mấy ai tin là thật. Có người còn bảo đem viết thành tiểu thuyết thì hợp.',
        'Trên bàn Thám tử còn hai lá thư. Lá thứ nhất của Học viện Hoàng gia, ca ngợi tài phá án và trân trọng mời cô làm thành viên chính thức. Nếu ở đó ai cũng điên như ông Nam tước, cô nghĩ, thì tốt nhất nên tránh cho xa.',
        'Lá thứ hai của Firtho. Mấy hôm nay phòng khám bận quá, giờ cô mới nhớ ra chính mình là người thuê Thám tử, nên muốn hỏi thù lao thế nào. Mặt khác, Thám tử cũng còn nợ cô tiền công trợ lý, nhất là cho cái vụ trong tủ áo. Hãy ghé qua mà bàn trực tiếp, kẻo lại vùi đầu vào vụ mới rồi quên mất.',
        'À, Alf có hứa làm cho cô một chiếc bánh sô-cô-la khác mà tới giờ chưa thấy đâu. Không phải Thám tử đang ăn bánh của cô đấy chứ? Cô cho một ngày để mang tới, nguyên vẹn, không sứt mẻ, bằng không sẽ tính là ăn cắp của khách hàng. Cuối thư ký tên “trợ lý (không ai thay được) của cô, Firtho”.',
        'Đúng lúc ấy, Alf bưng ra một chiếc bánh sô-cô-la còn nguyên.'
      ] }
    ],
    alt: [
      { h: 'Nước cờ liều lĩnh', orig: 'A Daring Ploy', img: 'alt2', p: [
      'Nếu đi tới cùng con đường “thi thể khác” nhưng ghép <span class="clue">Lời khai của Jekyll</span>, <span class="clue">Ống tiêm đã dùng</span>, <span class="clue">Hóa thành tro</span> và <span class="clue">Tiếng hét từ người khác</span>, thì Jekyll đã làm tất cả một mình.',
      'Hắn ở lại phòng ngủ từ trước mười hai giờ trưa, đợi Howard cài then cửa từ bên trong rồi mới ra tay. Để thoát thân, hắn đổi quần áo với nạn nhân, đeo Mặt nạ bạc, và nằm im trong căn phòng lặng ngắt gần ba tiếng. Ngay trước lúc thuốc mê ngấm, hắn hét lên một tiếng thất thanh để mọi người chạy tới “phát hiện” ra mình.',
      'Sợ hãi tột độ, Boris không dám gỡ mặt nạ khỏi “cái xác”, chỉ ra lệnh khiêng ngay tới nghĩa trang chôn cất. Kẻ giết người được khiêng thẳng qua cửa chính, tới tối thì tự chui lên khỏi mộ, quay về lấy xác thật trả vào quan tài.',
      'Jekyll nhận tội, Boris được đưa vào bệnh viện, và vụ án coi như đã xong. Nhưng về tới văn phòng, Thám tử cứ thấy mình còn bỏ sót điều gì. Alf an ủi cô bằng một chiếc bánh sô-cô-la mới. Mùi này, sao mà quen đến thế?'
    ] },
      { h: 'Tâm địa đa nghi', orig: 'The Paranoid Heart of Evil', img: 'alt', p: [
      'Nếu chọn <span class="clue">Xác chết đeo mặt nạ</span> và <span class="clue">Nghi thức ma cà rồng</span>, rồi <span class="clue">Người giữ chìa khóa</span> và <span class="clue">Boris cản trở</span>, thì Howard đã hóa thành ma cà rồng thật. Ông bị đâm đúng lúc đang đeo mặt nạ làm phép hóa thân, và trong đêm, thể chất phi thường đã chữa lành vết thương.',
      'Căn phòng khóa trái chỉ là chuyện bịa để che giấu các thí nghiệm. Trong những người có mặt ở dinh thự, chỉ Boris có gan xông vào phòng cha để tấn công ông, rồi bắt cả nhà nói dối theo mình.',
      'Người hầu hoảng hốt hỏi có phải ông chủ sẽ quay về giết hết mọi người không. Boris thì cười sằng sặc, gào rằng đáng lẽ phải băm nhỏ cái xác ra mà đốt. Vì chẳng còn ai chết nên cũng chẳng có án mạng nào, Thám tử chỉ khuyên đưa cậu ta vào bệnh viện, phần còn lại là việc của hiệp sĩ và nữ tu.',
      'Rex rút lại lời buộc tội, bảo để xảy ra chuyện siêu nhiên là gánh nặng của phía ông.',
      '– Vậy ra ông thật sự tin có ma cà rồng? – Thám tử hỏi. – Tôi đã tưởng là mình tin. Giờ thì không chắc nữa.',
      'Báo chí nói về nó không ngớt, vậy mà chưa một ai tận mắt thấy con ma cà rồng ấy.'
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
      { k: 'bruising', vn: 'Nguyên nhân vết bầm', en: 'Cause of Bruising', d: 'Firtho tự tiêm thuốc mê, trên người cô hiện ra những vết bầm giống trên “cái xác” bị khiêng đi. Theo sổ ghi chép, thuốc này che được mọi dấu hiệu của sự sống.' },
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
    cloth: '#1d2a33', foil: '#c8d0d6', accent: '#7f9fb4',
    deck: 'Bí mật chôn giấu cả trăm năm, rồi bóng ma hiện ra giữa cơn mưa như trút. Người chết đã thật sự trở về?',
    brief: 'Phu nhân Maria viết thư báo dinh thự nhà Williams có hồn ma không yên. Đêm qua, giữa cơn mưa, người hầu thấy một bóng đen và phu nhân nghe tiếng đàn ông trong ngôi nhà mà mọi cửa đều đã khóa.',
    story: [
      { h: 'Lá thư của phu nhân Maria', p: [
        'Phân loại báo cáo tội phạm hải quân với sổ bảo trì thiết bị mới, theo lời Chánh thanh tra Lorin, là việc đau đầu nhất trần đời. Ông đang than thở với Thám tử, cốt để trốn đống giấy tờ ấy thêm chút nữa, thì cô nhận được một lá thư.',
        'Thư của phu nhân Maria. Bà viết rằng trong dinh thự nhà Williams có một hồn ma không yên. Thám tử đọc lại lần thứ hai, thấy có gì đó không ổn, và lên đường.',
        'Sidney ra đón cô ở cửa. Cô hầu gái mừng thấy rõ, chỉ không ngờ lại gặp nhau trong hoàn cảnh này. Từ sau chuyện đêm qua, phu nhân cứ ở lì trong phòng làm việc, còn cô thì chẳng biết phải làm sao.',
        '– Tôi thật mạo muội khi đột ngột làm phiền cô thế này – phu nhân Maria nói. – Nhưng cô là người duy nhất tôi có thể tin cậy.',
        '– Có gì đâu, thưa phu nhân. Đó là một phần công việc của tôi. Ta bắt đầu từ chuyện đêm qua nhé.',
        'Khoảng tám giờ tối qua, bà đang ngồi trong phòng làm việc đọc tờ báo chiều thì trời bỗng trở. Bà linh cảm có điều chẳng lành, bảo Sidney khóa hết cửa nẻo rồi về phòng ngủ. Từ ngày chồng mất, cuốn nhật ký ông để lại là thứ duy nhất khiến bà còn thấy ông ở gần. Chín giờ, mưa đổ xuống, bà vẫn đang đọc nó. Tim đập nhanh, lòng bồn chồn, nhưng bà cố thức.',
        'Chừng một tiếng sau, ngoài cửa sổ có giọng một người đàn ông.',
        'Bà xuống xem. Trong phòng làm việc chỉ có Sidney, mặt cắt không còn giọt máu. Cô vừa thấy một bóng người đi vào đây, mà bước theo thì bóng ấy đã tan mất. Hai người soát lại từng chỗ. Cửa sổ vẫn đóng, bàn viết và sàn nhà sạch bong, cả dinh thự không một dấu vết.',
        '– Tôi đã nghĩ… đã mong đó là Howard trở về – phu nhân ngập ngừng, rồi ho rũ xuống.',
        'Sức khỏe bà vốn yếu. Từ lúc ấy, bà cấm Sidney bước vào hay dời bất cứ thứ gì trong phòng. Thám tử cứ việc xem, cần biết thêm thì hỏi Sidney.'
      ] },
      { h: 'Phòng làm việc', p: [
        'Một hiện trường gần như chưa ai đụng tới. Hiếm khi cô được may mắn thế này.',
        '<span class="clue" data-clue="paper">Tờ báo chiều hôm qua</span> nằm trên bàn viết, mép phía gần cửa sổ lốm đốm vệt nước. Nhưng phu nhân đã nói rõ, <span class="clue" data-clue="study">cửa sổ lẫn cửa phòng</span> đều đóng chặt từ lúc bà rời đi. Mà ngoài tờ báo ra, <span class="clue" data-clue="desk">mặt bàn khô ráo</span>, sạch bong, không một giọt nước, không một dấu chân. Trời thì mãi tới <span class="clue" data-clue="rain">chín giờ mới mưa</span>.',
        'Nước ở đâu ra, mà chỉ rơi đúng lên tờ báo?',
        'Thám tử lần sang các kệ sách. Kẹt giữa hai kệ là <span class="clue" data-clue="cloak">một tấm áo choàng</span> thêu hoa diên vĩ, huy hiệu của nhà Flora, nhét sâu như thể không muốn ai tìm thấy. Cô giở ra. Bên trong bọc một con dao găm chế tác tinh xảo. Trên chuôi khắc <span class="clue" data-clue="dagger">hai chữ E. W.</span>'
      ] },
      { h: 'Người thứ ba', p: [
        'Tấm thảm ở sảnh vào dính <span class="clue" data-clue="tracks">đất ẩm</span>. Hôm nay lúc cô ra ngoài, mặt đường đã khô. Dấu này không phải do giày của cô.',
        'Sidney hỏi ngay phu nhân có sao không. Thám tử bảo muốn phu nhân khỏe lại thì phải tìm ra sự thật cho sớm, và cô cần Sidney xác nhận vài điều.',
        'Giờ trong nhà chỉ còn hai người, Sidney kể. Ông Howard mất chưa lâu thì Grant xin nghỉ, đi tìm chủ mới. Phu nhân như quyết tâm nối tiếp nghiên cứu của chồng, cả ngày đóng cửa không tiếp ai. Cậu Boris vẫn ở viện điều dưỡng, thỉnh thoảng mới về, lần gần nhất cũng đã hai tuần.',
        'Tám giờ tối qua, phu nhân dặn cô soát lại mọi cửa nẻo, và <span class="clue" data-clue="door">cô đã khóa hết</span>.',
        '– Cô nghĩ có người đã lẻn vào nhà rồi trốn trong phòng suốt từ lúc ấy sao? Khó lắm ạ. Chúng tôi đã xem từng góc rồi.',
        'Cửa sổ không mở được từ bên ngoài. Còn cửa chính, từ sau cái chết của ông Howard, phu nhân đã cho thay <span class="clue" data-clue="lock">ổ khóa mới</span>, không cạy được, chìa duy nhất luôn nằm trong tay bà. Cô thật không hiểu sao có người vào được.',
        'Khóa cửa xong, phu nhân về phòng, còn Sidney ở lại dọn sảnh và trải <span class="clue" data-clue="rug">một tấm thảm mới</span> ở lối vào. Chín giờ trời mưa, cô soát cả nhà thêm lần nữa rồi mới ngồi nghỉ, và ngủ quên lúc nào không hay. Khi mở mắt ra, cô thấy một bóng đen vụt chạy.',
        'Cái bóng trông thế nào? Tới đây thì cô lắp bắp. Khó nhìn lắm, nó biến mất cũng nhanh như lúc hiện ra.',
        'Một người thấy bóng, một người nghe tiếng. Đêm qua trong dinh thự này có ba người, và một trong ba đã giẫm bùn lên thảm.'
      ] }
    ],
    deduction: {
      intro: 'Ma đi không để lại dấu, còn giày của người sống thì có. Người hay ma, kẻ ấy cũng đã để quên bằng chứng.',
      steps: [
        { q: 'Đêm qua có ai thật sự bước vào sảnh?', uses: ['rug', 'tracks'],
          p: [
            'Tấm thảm được trải trong khoảng tám tới chín giờ. Đất trên thảm thì ẩm. Vậy kẻ ấy đi vào bằng lối chính, sau khi trời đổ mưa.',
            'Đêm qua đã có người thứ ba đứng ở sảnh. Hắn vào cách nào, và ra cách nào?'
          ] },
        { q: 'Kẻ ấy vào bằng cách nào?', uses: ['lock', 'door'],
          p: [
            'Mọi cửa đều khóa. Ổ khóa không cạy được, chìa chỉ có một, phu nhân giữ bên mình.',
            'Cửa không mở được từ bên ngoài thì chỉ còn một cách. Có người đã mở nó từ bên trong.'
          ] },
        { q: 'Kẻ ấy ra bằng cách nào?', uses: ['rain', 'study', 'paper'],
          p: [
            'Vệt nước trên tờ báo là những chấm tròn nhỏ, lớn bé không đều, dồn về phía cửa sổ. Đó là nước mưa.',
            'Vậy sau chín giờ, cửa sổ phòng làm việc đã mở ra, và người thứ ba đi bằng lối ấy. Nhưng rồi cửa lại đóng, bàn lại được lau khô. Người vừa trèo ra ngoài không thể quay lại làm những việc đó. Trong nhà có kẻ giúp hắn.'
          ] },
        { q: 'Ai là kẻ đồng lõa?', uses: ['desk', 'cloak'],
          p: [
            'Mưa đã hắt vào thì không thể chỉ ướt mỗi tờ báo. Có người đã lau hết chỗ còn lại, bằng tấm áo choàng, trước khi phu nhân Maria xuống tới nơi. Mà khi bà xuống, trong phòng chỉ có một mình Sidney.',
            'Thám tử đặt tấm áo choàng trước mặt cô hầu gái và nói ra điều mình nghĩ. Kẻ kia vào bằng cửa chính vì có người mở. Phu nhân tỉnh giấc, hắn trốn qua cửa sổ, người mở cửa ở lại lau nước mưa, và thế là có một hồn ma tan biến. Riêng con dao găm thì cô để Sidney tự kể.',
            'Sidney không chối. Cô không dám trái lời người ấy, bổn phận của người hầu là nghe lệnh chủ. Đêm qua có tiếng gõ cửa rất khẽ. Cô mở ra, và thấy một người trùm áo choàng kín mặt. Giọng nói ấy cô chắc chắn chưa nghe bao giờ, vậy mà cách nói năng lại quen đến lạ. Người ấy tự xưng là tổ tiên nhà Williams, rồi chẳng ngần ngại kể ra đủ thứ chuyện trong nhà, cả những chi tiết về cuộc nghiên cứu ma cà rồng hai năm trước. Vào tới sảnh, người ấy chùi bùn dưới đế giày, cởi áo choàng đưa cho cô vì vải bắt đầu phai màu, rồi đi thẳng tới phòng làm việc, như thể thuộc từng ngóc ngách.',
            'Ở đó, người ấy chỉ nhìn ngó một vòng, rồi đưa cô con dao. Quà cưới cho cậu Boris và cô. Lỡ sau này cậu Boris đối xử tệ với cô, thì cô có thể… Sidney không dám nói tiếp. Hồi lâu sau cô mới đủ can đảm hỏi người ấy là ai.',
            '– Cô biết tôi rồi mà – người ấy chỉ cười. – Nếu thật sự không nhớ ra thì cứ xem cuốn kinh của gia tộc trên kệ sách.',
            'Chắc vì tiếng nói chuyện mà phu nhân thức giấc. Người ấy trèo qua cửa sổ đi mất, để cô lại với những vệt nước mưa trong phòng. Cô cuống lên, vớ ngay áo choàng mà lau, bọc con dao lại, nhét vào giữa hai kệ sách.'
          ] },
        { q: 'Nếu Sidney nói thật, vị khách bí ẩn là ai?', uses: ['scripture', 'dagger'],
          p: [
            'Cuốn kinh vẫn nằm trên kệ. Mặt trong bìa trước ghi tên các thế hệ của dòng họ, và giữa những cái tên ấy có <span class="clue" data-clue="scripture">Edgar và Madeline</span>. Sidney từng nghe ông chủ nhắc tới nó một lần, hình như bên trong có gia phả nhà Williams. Người khách đêm qua còn hứa sẽ ghi cả tên cô vào đó.',
            'Edgar và Madeline. Trùng hợp chăng? Nhưng chuôi dao khắc E. W., mà Firtho từng nói Nam tước Edgar không hề già đi.',
            'Nếu đúng là ông ta, thì Nam tước không chỉ là tổ tiên của nhà này. Ông ta đã sống từ thời Nữ hoàng Mary tới tận bây giờ. Đến thời gian còn không giết nổi, e rằng lửa cũng vậy.'
          ] }
      ]
    },
    ending: { h: 'Trở về trong đêm mưa', img: 'dagger',
      line: 'Chia lìa vì lửa, trở về dưới màn đêm mưa bão.',
      p: [
        'Nam tước Edgar, người ai cũng tưởng đã chết trong đám cháy, chính là hồn ma đã gõ cửa dinh thự đêm qua. Tên thật của ông ta là Edgar Williams.',
        'Edgar Williams, rốt cuộc ông là ai? Hay phải hỏi, ông là cái gì?',
        'Phu nhân Maria đang chờ câu trả lời. Đêm qua đúng là có người vào nhà, Thám tử nói, không phải ma, mà là một con người, tạm gọi như thế. Phu nhân ngạc nhiên. Đột nhập mà không lấy gì thì người ấy muốn gì?',
        'Nói rằng kẻ giết chồng bà vẫn còn tự do, lại chẳng phải con người, thì chỉ gây thêm náo loạn. Thám tử lái sang chuyện khác, rằng nghe Sidney kể thì Boris đã lâu không về.',
        '– Chính tôi bảo nó rời khỏi đây – phu nhân đáp. – Một đứa như thế không xứng với Sidney.',
        'Thám tử khuyên bà hãy để chuyện cũ qua đi, còn Sidney thì có lẽ cũng có suy nghĩ của riêng mình. Phu nhân cảm ơn và gửi cô chút quà.',
        'Ra tới cổng, Sidney vẫn rối bời. Nào tổ tiên, nào hồn ma, cô chẳng biết phải nghĩ sao nữa. Thám tử bảo cô đừng nghĩ nhiều, cứ giữ gìn sức khỏe, chăm sóc phu nhân, và lần sau đừng mở cửa cho người lạ.',
        '– Vâng ạ! Nhưng trước khi cô đi, tôi có một chuyện muốn hỏi. Theo cô… tôi có nên lấy cậu Boris không?',
        'Hai người qua lại từ trước khi cậu rời nhà, nhưng cô chưa từng nghĩ cậu muốn cưới mình. Mỗi lần từ viện điều dưỡng về, cậu lại mang cho cô một món quà nhỏ tự tay làm, nói rằng mình đã thay đổi. Cô hầu hạ nhà này đã lâu nên hiểu cậu, cũng thích ở bên cậu. Cậu có nhiều điểm tốt lắm. Chỉ là những lúc cậu không khỏe thì…',
        'Chuyện ấy thì phải nghe theo lòng mình, Thám tử nói. Sidney nghĩ một lúc. Có lẽ vị khách đêm qua chỉ muốn cô biết rằng mình vẫn còn một con đường khác. Nhưng chắc chắn không phải con đường phải dùng tới dao.',
        '– Tôi sẽ không cần tới nó nữa đâu… – cô đưa con dao găm cho Thám tử.',
        'Cánh cổng khép lại. Bí ẩn vẫn còn nguyên đó, và người chết sẽ còn trỗi dậy thêm lần nữa trước khi trời sáng.'
      ] },
    clues: [
      { k: 'rug', vn: 'Tấm thảm mới', en: 'New Rug', d: 'Lời Sidney: trong khoảng tám đến chín giờ tối qua, cô trải một tấm thảm mới ở lối vào dinh thự.' },
      { k: 'tracks', vn: 'Dấu bùn trên thảm', en: 'Muddy Tracks on Entryway Rug', d: 'Đất ẩm dính trên tấm thảm ở sảnh vào. Đã kiểm tra: không phải do giày của Thám tử.' },
      { k: 'lock', vn: 'Ổ khóa chắc chắn', en: 'Secure Lock', d: 'Sau thảm kịch của Howard, dinh thự đã thay ổ khóa kiểu mới không thể cạy. Chìa duy nhất luôn nằm trong tay phu nhân.' },
      { k: 'door', vn: 'Cửa đã khóa', en: 'Closed Door', d: 'Lời Sidney: khoảng tám giờ tối qua, dưới sự giám sát của phu nhân, cô kiểm tra và khóa mọi cửa ra vào và cửa sổ trong dinh thự.' },
      { k: 'rain', vn: 'Giờ trời mưa', en: 'Time of the Rain', d: 'Lời phu nhân Maria: tối qua trời bắt đầu mưa trên dinh thự vào khoảng chín giờ.' },
      { k: 'study', vn: 'Phòng làm việc đóng kín', en: 'Shuttered Study', d: 'Phu nhân Maria thấy đêm qua cửa sổ và cửa phòng làm việc đều đóng chặt, đúng như lúc để lại sau bữa tối.' },
      { k: 'paper', vn: 'Tờ báo dính nước', en: 'Water-Stained Newspaper', d: 'Tờ báo chiều trên bàn viết, mép phía cửa sổ có rõ những vệt nước mưa bắn vào.' },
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
    cloth: '#2e3326', foil: '#d9cfa8', accent: '#a7b06a',
    deck: 'Một người sống, một con chó chết, và một chiếc bánh mì kẹp chia đôi giữa hai kẻ ấy.',
    brief: 'Một kẻ lang thang và con chó của ông cùng ăn chung một chiếc bánh mì kẹp. Con chó chết vì trúng độc, còn ông thì không sao. Một viên cảnh sát mới vào nghề nhờ Thám tử giúp phá vụ đầu độc tưởng chừng đơn giản này.',
    story: [
      { h: 'Viên cảnh sát bối rối', p: [
        'Giá mà hỏi được nó thì tốt. Viên cảnh sát trẻ đứng bên một con chó chết ở Felix, trên phố Morgue, và tiếc rẻ như vậy. Mà nói cho cùng, nó còn sống thì cũng có biết nói đâu.',
        'Thấy Thám tử, cậu ta mừng ra mặt và nói liền một hơi, nào là có một con chó chết, một người không chịu nói gì, và một chiếc bánh mì kẹp… Rồi cậu ngừng lại lấy hơi, xin lỗi vì hơi cuống. Cậu phụ trách khu này, và coi như hôm nay cậu đã tận mắt chứng kiến một vụ án mạng.',
        'Con chó là của người đàn ông trông khả nghi đằng kia. Hai kẻ ăn cạnh nhau, ngủ cạnh nhau, gắn bó lắm. Hôm nay chẳng biết ông ta kiếm đâu ra một chiếc bánh mì kẹp, định chia cho con chó. Cậu không để ý mấy, quay đi ngắm chim. Rồi có tiếng hét.',
        'Lúc cậu quay lại, <span class="clue" data-clue="hound">con chó đang co giật và nôn</span>. Chẳng bao lâu thì nó nằm im. Còn người đàn ông vừa khóc vừa gào vào chiếc bánh mì kẹp, nhổ vào nó không ngớt.',
        '– Bánh mì kẹp tẩm độc… – Thám tử nói. – Nghe đúng là có án mạng.',
        '– Cũng không hẳn. Tôi thấy nó chỉ là bánh mì kẹp bình thường, có điều nhân bên trong thì nguy hiểm. Trông y như loại bán ngoài phố.',
        'Hỏi người đàn ông cũng vô ích. Gặp ông ta ở đây bao nhiêu năm, cậu chưa từng nghe ông nói trọn một câu. Cậu hết cách rồi, chỉ còn biết nhờ Thám tử, thù lao như thường lệ.'
      ] },
      { h: 'Người lang thang và con chó', p: [
        'Ông ngồi bên xác con chó mà khóc nức nở. <span class="clue" data-clue="vagrant">Khắp tay chân ông đầy vết cắn</span>, đầu óc thì nửa tỉnh nửa mê. Hỏi gì lúc này cũng là tàn nhẫn, nên Thám tử quay lại với viên cảnh sát.',
        'Người không nhà thì phải xoay xở mà sống, cậu nói. Ông ấy thấy gì lấy nấy, nên cặp đôi này đã “ghé thăm” gần hết các cửa tiệm quanh đây. Con chó lại ăn rất nhiều và sủa rất to. Người ta than phiền suốt, cậu còn nghe mấy người định tụ lại để làm gì đó. Nói chung chẳng ai ở đây ưa họ cả, cô cứ hỏi thử là biết.',
        'Trên bức tường gần đấy có một tờ cáo thị:',
        '“Chó hoang? Không, ma chó săn! Hãy diệt sạch chó hoang để giữ phố phường an toàn.”',
        'Ma chó săn. Thám tử ghi nhớ hai chữ ấy, xong việc này cô sẽ hỏi tới.',
        'Chiếc bánh mì kẹp vẫn nằm đó. Nó bị <span class="clue" data-clue="sandwich">cắn đúng một miếng</span>, và dấu răng là của người. Chính ông đã cắn, chứ không phải con chó. Thám tử tách hai lát bánh ra. Bên trong <span class="clue" data-clue="filling">rỗng không</span>, chẳng còn chút nhân nào.',
        'Rồi cô cúi xuống con chó. Giữa hai hàm nó còn dính <span class="clue" data-clue="meat">vụn thịt sống</span>.'
      ] }
    ],
    deduction: {
      intro: 'Người và chó cùng ăn một chiếc bánh mì kẹp. Kẻ cắn bánh thì sống, kẻ không cắn thì chết.',
      steps: [
        { q: 'Chất độc nằm ở đâu?', uses: ['meat'],
          p: [
            'Theo lời viên cảnh sát, chất độc phát tác gần như tức thì. Vậy thứ cuối cùng con chó nuốt chính là thứ đã giết nó, và một phần của thứ ấy vẫn còn kẹt trong hàm.',
            'Thịt sống. Nhưng ở đâu ra thịt sống?'
          ] },
        { q: 'Miếng thịt sống từ đâu ra?', uses: ['filling'],
          p: [
            'Đời nào người ta bán bánh mì kẹp mà bên trong chẳng kẹp gì. Chiếc bánh này vốn có nhân, chỉ là phần nhân đã đi chỗ khác.',
            'Nó nằm trong miệng con chó.'
          ] }
      ]
    },
    ending: { h: 'Miếng ăn nhiễm độc', orig: 'The Tainted Morsel', img: 'true',
      line: 'Chết vì ác ý và ngờ vực, một sinh mạng vô tội bị cắt ngang bởi thuốc độc.',
      p: [
        'Hung thủ làm sẵn một chiếc bánh mì kẹp thịt sống tẩm độc. Người lang thang cắn một miếng, thấy thịt còn sống, bèn giữ lại phần bánh và đút phần thịt cho bạn mình. Mọi chuyện diễn ra đúng như kẻ kia tính. Cái bẫy này ngay từ đầu đã nhắm vào con chó.',
        'Dân quanh đây đang sợ những đợt bùng phát chứng hóa thú. Họ nhìn con chó, tưởng nó mang bệnh, và muốn nó chết. Nhưng nó chỉ ăn thứ gì chủ đưa tận tay. Vậy thì để chính tay chủ nó đưa.',
        'Người lang thang vẫn ngồi đó khóc. Thám tử để ông yên, và đi tìm viên cảnh sát.'
      ] },
    after: [
      { h: 'Lời đồn về ma chó săn', p: [
        '– Rõ ràng đây là một vụ đầu độc có tính toán, nhưng mục tiêu có vẻ là con chó – Thám tử nói. – Người thì đâu có ăn bánh mì kẹp thịt sống.',
        'Viên cảnh sát ngẩn ra một thoáng rồi vỡ lẽ. Con chó khôn lắm, chỉ ăn thứ gì chủ đưa, nên kẻ hạ độc mới phải dùng tới cách này! Vậy giờ cậu nên điều tra gì tiếp?',
        'Các cửa tiệm gần đây bị mất trộm nhiều lần, Thám tử nhắc. Nhưng tờ cáo thị kia không nói gì tới trộm cắp, nó nói tới “ma chó săn”. Có lẽ đó mới là lý do dân ở đây ghét con chó đến vậy.',
        '– Giết con chó chỉ vì ma chó săn sao!? Vô lý quá!',
        '– Nghe như cậu rành chuyện ma chó săn lắm. Cậu là chuyên gia à?',
        'Còn xa mới tới, cậu xua tay. Nhưng hẳn cô cũng đã nghe ở Riverside dạo này xảy ra một loạt vụ dính tới thứ quái vật nửa người nửa chó. Sở vẫn đang điều tra, lời đồn thì cứ lan. Có điều những thứ ấy chắc chắn không phải chó. Theo Sở, đó là người, người bình thường, đã biến đổi theo cách nào đó.',
        'Nói tới đây thì cậu khựng lại.',
        'Thám tử dặn cậu mấy ngày tới hãy để ý mọi chuyện bất thường. Nếu kẻ đầu độc đúng là một người dân đang hoảng sợ, thì nỗi sợ ấy chưa hết đâu, và người đó sẽ còn ra tay. Viên cảnh sát nhận lời. Cậu sẽ bắt đầu từ những người than phiền về con chó nhiều nhất, xong mới tới các chủ tiệm. Lần này, cậu sẽ cố tự mình giải quyết.'
      ] }
    ],
    alt: { h: 'Khúc ai ca cho con chó dại', orig: 'Dirge for a Mad Hound', img: 'alt', p: [
      'Chọn <span class="clue">Người lang thang bị thương</span> thì câu chuyện thành ra khác. Tay chân ông đầy vết cắn, mà ở cạnh ông chỉ có một con chó. Biết đâu miếng thịt sống trong miệng nó cũng là từ người ông mà ra.',
      '– Không phải… trúng độc? Vậy con chó chết vì sao? – viên cảnh sát ngạc nhiên.',
      'Thám tử kể một câu chuyện cũ. Ban đầu người và chó sống hòa thuận, nhưng lâu dần sinh hiềm khích, cho tới một ngày con chó cắn người. Ai cũng thương cho người ấy, nghĩ ông chẳng sống được bao lâu. Thế rồi vết thương của người lành lại, còn con chó thì chết. Vết cắn trên người ông lang thang này, rất có thể cũng từ một câu chuyện như thế.',
      'Sao dạo này lắm chuyện lạ dính tới chó đến vậy, viên cảnh sát chỉ biết than.'
    ] },
    clues: [
      { k: 'meat', vn: 'Thịt trong miệng con chó', en: 'Meat in the Hound\'s Jaws', d: 'Vụn thịt sống kẹt giữa hai hàm con chó chết.' },
      { k: 'filling', vn: 'Phần nhân biến mất', en: 'Missing Filling', d: 'Một chiếc bánh mì kẹp tìm thấy ở hiện trường, phần nhân bên trong biến mất hoàn toàn.' },
      { k: 'vagrant', vn: 'Người lang thang bị thương', en: 'Injured Vagrant', d: 'Một kẻ lang thang nửa tỉnh nửa mê, tay chân đầy vết cào, vết cắn. Đang khóc nức nở vì con chó trung thành chết, gần như không hỏi được gì.' },
      { k: 'hound', vn: 'Con chó trúng độc', en: 'Poisoned Hound', d: 'Con chó đã chết, từng là bạn đồng hành trung thành của người lang thang. Theo viên cảnh sát, nó chết vì trúng độc. Không có ô nào trên bảng dùng manh mối này.' },
      { k: 'sandwich', vn: 'Chiếc bánh mì kẹp cắn dở', en: 'Half-Eaten Sandwich', d: 'Một chiếc bánh mì kẹp bị cắn đúng một miếng. Dấu răng cho thấy đó là của người lang thang. Không có ô nào trên bảng dùng manh mối này.' }
    ]
  },
  {
    id: 'legend-of-the-werehound',
    code: 4001,
    title: 'Truyền thuyết ma chó săn',
    orig: 'Legend of the Werehound',
    chain: 'Vụ lẻ',
    place: 'Riverside · Phố Morgue',
    cloth: '#1f1d22', foil: '#ece3c4', accent: '#b83a2c',
    deck: 'Vuốt dài, đuôi còn dài hơn. Thứ quái vật mặc áo người ấy từng là người thật.',
    brief: 'Lời đồn về một sinh vật nửa người nửa chó lan khắp phố Morgue, nhiều người quả quyết đã tận mắt thấy. Thứ ấy có thật không, và nó từ đâu tới? Thám tử đi khắp Riverside để tìm câu trả lời.',
    story: [
      { h: 'Lời đồn ở phố Morgue', p: [
        'Vụ con chó bị đầu độc ở Felix vừa khép lại, nhưng tờ cáo thị thì vẫn còn trên tường, kêu gọi diệt sạch chó hoang vì chó sẽ thành ma chó săn. Thám tử đã tự hứa xong việc sẽ hỏi cho ra lẽ, nên cô quay sang các viên cảnh sát.',
        'Dạo gần đây, họ kể, khắp Riverside liên tiếp có những vụ quái vật nửa người nửa chó tấn công. Nhưng đó không phải chó. Theo Sở Cảnh sát, tất cả <span class="clue" data-clue="encounter">từng là người bình thường</span>, rồi vì lý do nào đó mà biến dạng.',
        'Riverside trải rộng, ngóc ngách nào cũng có thể giấu manh mối. Con hẻm cạnh Willie’s Teas and Coffees nghe nói hay có chuyện lạ. Rồi còn con phố chính chạy dọc bờ sông từ Văn phòng Thám tử, Quảng trường Đài phun nước phía tây cầu và những con phố tách ra từ Meadow ở phía bắc. Dân thạo tin thì hay lui tới mấy con hẻm phía bắc quán Memoir Bar. Thám tử quyết định đi một vòng.'
      ] },
      { h: 'Bốn góc Riverside', p: [
        'Con ma chó săn đầu tiên chờ cô ở mấy con hẻm phía bắc Memoir Bar. Hạ được nó, cô nhặt được <span class="clue" data-clue="notes">một cuốn nhật ký</span> chữ nguệch ngoạc, khó đọc. Người viết đang nằm viện.',
        'Ngày mùng chín, mẹ mang tới một thứ đồ uống tanh như cá chết. Cậu cố nhấp một ngụm mà suýt nôn, nhưng thấy mẹ vui thì cậu cũng cười theo, vì mẹ cười đẹp lắm. Ngày mười hai, cậu uống một hơi hết nửa cốc, mùi đã bớt khó chịu, và mẹ bảo cứ thế này là sắp được xuất viện. Tới ngày mười tám, đuôi và đầu cậu ngứa không chịu nổi, mà mẹ không cho gãi, sợ móng vuốt cào rách da đầu. Nhưng vô lý quá, người thì làm gì có đuôi, chắc đêm qua cậu ngủ ít. Trong miệng cậu cứ vương một vị ngọt kỳ lạ.',
        'Trang cuối đề ngày hai mươi sáu. Cơn ngứa làm cậu phát điên. Sao mẹ không tới thăm nữa? Cậu muốn gặp mẹ, không biết hôm nay mẹ có mặc chiếc váy đỏ ấy không, màu đỏ thẫm nhìn mà khát. Hay là uống mẹ, như uống thứ nước kia, thì sẽ bớt ngứa…',
        'Thám tử gấp cuốn sổ lại. Phải chấm dứt chuyện này trước khi có thêm nạn nhân.',
        'Ở Quảng trường Đài phun nước, nơi chỉ một mồi lửa nhỏ cũng đủ bùng thành hỗn loạn, một tên trong băng đảng lao vào đánh cô. Trên người hắn có <span class="clue" data-clue="fountain">một túi đồ uống đã cạn</span>, dưới đáy còn vài giọt chất lỏng đỏ, nồng mùi tanh của máu. Gần đó là tờ lệnh của tên trùm, bảo đàn em canh chừng khu trước cầu, vì có kẻ đã cuỗm hai chuyến Botilin. Phải bắt cho bằng được, sống hay chết hắn không cần biết. Hóa ra Botilin là mánh kiếm tiền nhanh mới nhất của các băng đảng.',
        'Cái tên ấy lại hiện ra ở con phố chính, trên <span class="clue" data-clue="ad">một tờ quảng cáo</span> in rẻ tiền dán vào cây cột đá dưới vòm cổng. Nó hứa hẹn những cái đuôi mềm như nhung và những đôi tai run run chờ được vuốt ve, một khoái cảm vượt xa mọi trải nghiệm của con người. Chỉ cần uống Botilin. Đuôi với tai…? Thôi thì mỗi người một sở thích.',
        'Phía bắc, cạnh hòm thư đỏ, một người đàn ông giật thót khi cô tới gần. Anh ta yếu lắm, dọa thêm lần nữa là anh ta đi đời. Vốn là thợ điện, anh ta nhìn cô rồi bảo người khỏe như cô thì cần gì tới thứ đó, trừ phi đang giấu bệnh.',
        '– Nếu nó đặc biệt như anh nghĩ thì anh kể thêm cho tôi nghe đi – Thám tử nói.',
        'Anh ta thì thào. Gần Meadow có bán <span class="clue" data-clue="north">một thứ đồ uống đặc biệt</span>. Chỉ một ngụm là bắp thịt cuồn cuộn, chạy nhanh hơn, mũi cũng thính hơn. Với người ốm yếu như anh ta, nghe chẳng khác gì giấc mơ thành sự thật.',
        'Còn với Thám tử, những điều ấy nghe giống một con thú hơn là một con người.'
      ] },
      { h: 'Lá thư của Faen', p: [
        'Botilin đã được bán ra ngoài, vậy hẳn phải có người từng gặp kẻ bán. Thám tử quay lại chỗ hòm thư đỏ, và thấy một người đàn ông mặc cùng bộ quần áo, đứng cùng một dáng, cũng quay lưng ra đường, nhưng lại vui vẻ hồ hởi.',
        'Đó là người làm thay. Anh ta đoán ngay cô tìm Faen, cái anh chàng ốm yếu cứ bị ai dọa là cáu ấy, giờ đang xin nghỉ. Faen vừa tìm được người bán và hẹn gặp ở ven sông. Cứ tới bãi cỏ hình chữ Z mà xem, may ra gặp.',
        'Ở bãi cỏ chỉ có một con ma chó săn.',
        'Hạ được nó rồi, cô tìm thấy <span class="clue" data-clue="letter">một lá thư chưa kịp gửi</span>, viết cho một người bạn cũ. Trong thư, Faen khoe thứ đồ uống đặc biệt kia là có thật, tên là Botilin, và công hiệu hơn cả mong đợi. Anh ta còn quen được người sói. Đừng lo, người sói bán hàng cho anh ta tốt lắm, còn giảm giá nữa. Giờ anh ta khỏe mạnh và vui vẻ, chỉ phiền là thuốc không giữ được lâu, nên phải uống mỗi lúc một nhiều. Lá thư dừng ở chỗ có người bạn sói gọi. Dưới ký tên “Người bạn khỏe hơn, vui hơn xưa của cậu”.',
        'Faen, chính là người vẫn lảng vảng tìm mua đồ uống gần Văn phòng Thám tử dạo trước. Giá cô tới sớm hơn một chút, có lẽ anh ta vẫn còn chút tỉnh táo. Khốn thật.',
        'Băng đảng dọc bờ sông thì chắc chắn dính líu tới vụ này. Thám tử tìm vào một nhà kho của chúng và lấy được <span class="clue" data-clue="manifest">cuốn sổ kê hàng</span>. Bọn chúng dùng tên màu sắc làm mật danh, chẳng sáng tạo gì cho lắm. Món mang tên màu đỏ được nhập hai lần, hai mươi thùng rồi bốn mươi thùng, lần nào cũng từ phía bắc khu Felix.',
        'Đỏ thì chỉ có thể là Botilin. Và sáu mươi thùng thì đủ cho rất nhiều Faen.'
      ] },
      { h: 'Kẻ tên là Glutton', p: [
        'Trước khi ra tay, Thám tử muốn gặp Lorin. Chập tối, cô tới quán cà phê Voicepipe như đã hẹn, nhưng chỉ có một viên cảnh sát trẻ chờ sẵn, thay mặt Lorin xin lỗi. Chánh thanh tra muốn gặp ở đây cho đàng hoàng, đúng tư cách một người tận tụy với công việc… nên mới mời cà phê trong giờ làm. Khổ nỗi Sở có việc gấp, Cảnh sát trưởng Rex kéo ông đi mất.',
        '– Tôi hiểu rồi. Chắc Lorin không sai cậu tới đây chỉ để xin lỗi chứ? – Thám tử hỏi, và cậu ta phục lăn.',
        'Chắc cô còn nhớ tên người sói tấn công xe diễu hành. Từ đó hắn quậy phá suốt, mãi mới bị tóm gần Chợ Gourmet, và lúc ấy người hắn đầy vết thương, vì một đám người mắc chứng hóa thú đã xông vào hắn. Người hóa thú mà lại tấn công người sói. Thám tử đoán Lorin cho rằng chuyện này dính tới nguồn gốc của Botilin. Đúng thế, Chánh thanh tra tin rằng gốc rễ nằm quanh Chợ Gourmet. Cô nhờ cậu nhắn lại, từ đây cô sẽ lo.',
        'Trên đường, cô cứu được một người đàn ông đang bị một đám người vây đánh. Anh ta bị thương nặng mà cứ bảo chỉ xây xát, quen rồi. Cô giục anh ta tới phòng khám The Corner, rồi hỏi vì sao chúng lại nhằm vào anh ta.',
        '– Tôi, ờ… tôi không biết. Chắc tại dạo này khu này vắng, chúng thấy tôi dễ bắt nạt… – anh ta ấp úng.',
        '– Người sói có thể chất hơn hẳn người thường. Bị thương như anh thế này… người khác thì gần như đứng không nổi.',
        'Biết không giấu được nữa, anh ta thở dài. Cô đã nghe tới kẻ tên là Glutton chưa? Hắn tin vào sức mạnh của máu người sói tới mức sẵn sàng ăn thịt cả đồng loại. Anh ta tìm tới hắn vì không còn nơi nào để đi, vì tưởng theo một kẻ mạnh thì sẽ rũ bỏ được nỗi nhục, thậm chí cũng mạnh lên. Nhưng với hắn, một kẻ yếu như anh ta chỉ đáng giá ở chỗ có máu. Hắn dùng máu ấy để tạo ra bọn hóa thú, vì chúng khát máu nên có ích cho hắn hơn nhiều.',
        '– Yếu đâu phải lúc nào cũng xấu – Thám tử nói. – Ít ra anh sẽ khó làm hại người khác hơn.',
        'Cô dặn anh ta đi khám, và đừng tập quen với việc mang thương tích.'
      ] },
      { h: 'Hang ổ ở ngõ North Felix', p: [
        'Gần ngõ North Felix, cô gặp một viên cảnh sát bị thương. Cảnh sát trưởng Rex gọi cô tới phải không? Có tin báo kẻ đứng sau nạn Botilin đang ở Felix, nên Rex chia người đi tìm. Tổ của anh ta vừa tới nơi thì đụng phải một đám người hóa thú chống trả dữ dội, như thể không biết đau là gì. Họ đành phải xin chi viện.',
        'Thám tử vào thẳng hang ổ và đánh bại Glutton, thủ lĩnh bầy người sói. Bên trong có một túi Botilin rỗng, chỉ cần đổ máu người sói vào là thành hàng. Và có <span class="clue" data-clue="blood">cả một kho máu</span>. Mùi tanh ấy, cô đã ngửi thấy dưới đáy cái túi ở Quảng trường Đài phun nước.',
        'Ra tới ngoài thì Rex đã chờ sẵn.',
        '– Lại là cô.',
        '– Tôi có thể coi đó là cách ông cảm ơn không?',
        'Cảm ơn thì cũng đáng, vì cô đã giữ an toàn cho người của ông.',
        'Kẻ nào để lộ chi tiết mật của một cuộc điều tra, Rex nói, ông sẽ xử lý hết sức công bằng. Công bằng sinh ra từ luật lệ, chỉ khi ai cũng làm đúng phận sự thì thành phố mới vận hành trật tự. Vì vậy, ông yêu cầu cô đừng dính vào bất cứ vụ nào liên quan tới Botilin nữa. Chuyện người sói phức tạp hơn người ta tưởng nhiều, và hẳn cô đã nghe lời đồn về Crag Edgers.',
        '– Glutton là người của Crag Edgers sao?',
        'Rex không trả lời thẳng. Mấy năm nay chúng tái tổ chức, ông chỉ nói vậy, mớ hỗn loạn ấy tràn ra phố và đã đe dọa tới an ninh của khu High Peers. Nhiệm vụ của cảnh sát là quét sạch những phần tử như thế.',
        'Vậy ra vụ Botilin chỉ là phần nổi của tảng băng. Cảnh sát muốn lần theo nó tới tận nguồn, và không muốn ai làm động. Rex bảo ở đây còn nhiều việc, trời đã muộn, cô nên về.'
      ] }
    ],
    deduction: {
      intro: 'Người mắc chứng hóa thú hay ma chó săn, gọi thế nào thì những sinh vật ấy cũng từng là người. Vậy chuyện gì đã xảy ra với họ?',
      steps: [
        { q: 'Ma chó săn từ đâu ra?', uses: ['encounter', 'notes'],
          p: [
            'Cảnh sát nói vậy, còn cuốn nhật ký thì kể lại từng ngày một. Một người bình thường, sau vài lần uống một thứ nước tanh tưởi, đã mọc đuôi rồi mất dần lý trí.',
            'Bi kịch bắt đầu từ một cái cốc.'
          ] },
        { q: 'Thứ đồ uống ấy là gì?', uses: ['ad', 'fountain', 'north'],
          p: [
            'Tờ quảng cáo hứa hẹn đuôi và tai. Túi đồ uống của tên côn đồ thì còn vương mùi máu. Lời đồn tả một cơ thể khỏe hơn, nhanh hơn, mũi thính hơn, giống thú hơn người. Đi tới góc phố nào cũng gặp đúng một cái tên, Botilin.',
            'Vậy ai làm ra nó?'
          ] },
        { q: 'Ai đang cung cấp Botilin?', uses: ['manifest', 'letter'],
          p: [
            'Sổ kê hàng của băng đảng cho thấy hàng tới từ phía bắc khu Felix. Lá thư của Faen thì khoe anh ta mua Botilin từ một người sói.',
            'Cả hai cùng chỉ về bầy người sói ở ngõ North Felix. Tìm ra chúng là chấm dứt được chuyện này.'
          ] },
        { q: 'Botilin làm từ gì?', uses: ['blood'],
          p: [
            'Kho máu trong hang ổ có cùng một mùi với Botilin. Thành phần chính của thứ đồ uống ấy là máu người sói.',
            'Người uống vào thì hóa thú, rồi quay ra cắn xé người. Nhìn từ một phía, cả câu chuyện này có lẽ là một cuộc trả thù.'
          ] }
      ]
    },
    ending: { h: 'Thức uống của bầy sói', img: 'blood',
      line: 'Vuốt sắc, đuôi xù, những hiểm họa kỳ quái thỉnh thoảng lại trồi lên trên phố và trong hẻm tối. Vết máu được lặng lẽ lau sạch, mọi thứ lại yên. Chỉ là tạm thời.',
      p: [
        'Botilin là máu người sói khoác lốt một thứ đồ uống, để dụ con người tự nguyện uống vào. Một cậu bé muốn mẹ vui, một người thợ điện muốn khỏe lên. Chẳng ai trong số họ biết mình đang nuốt thứ sẽ kích hoạt một cuộc biến đổi ghê rợn.',
        'Với gã người sói cực đoan đứng sau tất cả, đây là một nước đi hiệu quả đến lạnh người. Biến con người thành ma chó săn không chỉ loại bỏ được kẻ yếu, mà còn là bước đầu để xóa sổ cả loài người.'
      ] },
    clues: [
      { k: 'encounter', vn: 'Cuộc chạm trán của Thám tử', en: 'Detective\'s Encounter', d: 'Trong lúc lo vụ con chó bị đầu độc, Thám tử nghe lời đồn về ma chó săn. Cảnh sát cho biết gần đây khắp Riverside có nhiều vụ ma chó săn tấn công, và có vẻ tất cả chúng từng là người.' },
      { k: 'ad', vn: 'Quảng cáo trên phố chính', en: 'Ad on Main Street', d: 'Tờ quảng cáo tìm thấy trong một con hẻm, in rẻ tiền, vẽ cẩu thả. Nó rao bán thứ đồ uống màu đỏ tên Botilin, uống vào sẽ mọc tạm thời một cái đuôi và thêm một đôi tai.' },
      { k: 'fountain', vn: 'Phát hiện ở Quảng trường Đài phun nước', en: 'Discovery at Fountain Square', d: 'Vỏ túi đồ uống đã cạn, còn vài giọt chất lỏng màu đỏ, nồng mùi tanh của máu.' },
      { k: 'north', vn: 'Lời đồn từ phía bắc', en: 'Rumours From the North', d: 'Một người thợ điện kể ở phố Morgue có bán một thứ đồ uống làm cơ thể khỏe lên: cơ bắp to ra, đi lại nhanh hơn, mũi thính hơn. Nghe giống thú hơn là người.' },
      { k: 'notes', vn: 'Ghi chép gần quán rượu', en: 'Notes Near the Pub', d: 'Cuốn nhật ký một con ma chó săn để lại, chữ nguệch ngoạc khó đọc. Nó ghi lại những gì xảy ra sau khi người viết uống Botilin, từng trang là từng bước trượt dần vào điên loạn.' },
      { k: 'manifest', vn: 'Sổ kê hàng trong kho', en: 'Warehouse Manifest', d: 'Sổ kê hàng tìm thấy trong nhà kho của băng đảng. Có nhiều chuyến Botilin, địa chỉ nhà cung cấp nằm ở ngõ North Felix.' },
      { k: 'letter', vn: 'Thư giới thiệu chưa gửi', en: 'Unsent Recommendation Letter', d: 'Lá thư Faen viết cho một người bạn cũ từ hồi còn là người, kể chuyện đã mua được một liều Botilin từ một người sói.' },
      { k: 'blood', vn: 'Kho máu người sói', en: 'Stockpile of Werewolf Blood', d: 'Sau khi hạ thủ lĩnh bầy người sói ở ngõ North Felix, Thám tử lục soát hang ổ và thấy cả một kho máu người sói, mùi gần như giống hệt Botilin.' }
    ]
  },
  {
    id: 'the-scarlet-poison',
    code: 2007,
    title: 'Chất độc màu son',
    orig: 'The Scarlet Poison',
    chain: 'Án mạng giới thượng lưu',
    place: 'Dinh thự nữ bá tước · Phố Four Crowns, khu Boutique',
    cloth: '#6e1620', foil: '#e8c98f', accent: '#d2483d',
    deck: 'Lớp son trên môi người chết có độc. Thứ độc ấy từ đâu mà ra?',
    brief: 'Một quý bà được phát hiện đã chết trong phòng ngủ, tay còn nắm chặt hộp son. Lớp son trên môi bà có độc, nhưng hộp son thì không.',
    story: [
      { h: 'Viên cảnh sát bối rối', p: [
        'Thám tử đang ở khu Boutique trên phố Four Crowns thì có người vừa chạy vừa gọi. Một viên cảnh sát trẻ dừng lại trước mặt cô, mặt mày bối rối mà nhẹ nhõm thấy rõ.',
        '– May quá! Tôi đang định tới văn phòng tìm cô, ai ngờ gặp ngay ở đây. Đúng là có duyên.',
        'Duyên hay không thì cũng có người chết. Sáng nay, một quý bà được phát hiện trong phòng ngủ của mình, chết vì trúng độc. Nạn nhân là nữ bá tước Eleanor.',
        'Lại là bà ấy. Thám tử không nói gì, chỉ ra hiệu cho cậu ta kể tiếp.',
        'Cảnh sát đã khoanh được nghi phạm, nhưng chưa có bằng chứng nào quyết định. Theo báo cáo của Học viện Hoàng gia, lớp son trên môi nạn nhân có độc. Cả ngày hôm ấy bà chưa ăn gì, nên độc không thể tới từ thức ăn. Còn trong tay bà, lúc được tìm thấy, là một hộp son nắm chặt.',
        'Nghe thì đơn giản. Những vụ nghe đơn giản thường không đơn giản, nên Thám tử quyết định tới xem tận nơi.'
      ] },
      { h: 'Căn phòng của nữ bá tước', p: [
        'Trên bàn viết có <span class="clue" data-clue="paper">một lá thư</span> gửi cho người thương, lời lẽ khó mà nhầm được. Cuối thư, chỗ người ta thường ký tên, là một dấu môi đỏ.',
        'Thi thể lại nằm ở đầu kia, cạnh bàn trang điểm. Thám tử nhìn hướng ngã, rồi nhìn chiếc ghế. Bà không ngã từ ghế xuống. Bà đã đi từ đâu đó trong phòng tới tận đây rồi mới gục.',
        'Trên bàn trang điểm có <span class="clue" data-clue="brush">một cây cọ lạ</span>, hai đầu đều có lông, đầu nào cũng dính son đỏ, cùng màu với thỏi son trong hộp. Lông ở một đầu ngắn và cứng hơn hẳn, hợp để lấy son.',
        'Còn hộp son trong tay nạn nhân? <span class="clue" data-clue="lipstick">Hoàn toàn sạch</span>, cả vỏ lẫn thỏi son bên trong. Bà đã dùng chút sức cuối cùng để nắm lấy một thứ vô hại.'
      ] },
      { h: 'Hai người trong nhà', p: [
        '– Tôi là thám tử hỗ trợ vụ này – cô nói. – Tôi có vài câu muốn hỏi.',
        '<span class="clue" data-clue="butler">Ông quản gia</span> đã phục vụ ở đây hơn hai mươi năm. Mọi việc trong nhà đều qua tay ông, từ là phẳng tờ báo buổi sáng cho tới thư từ. Riêng thư riêng của nữ bá tước thì phải hẹn trước để người đưa thư tới tận nơi nhận. Lúc sự việc xảy ra, ông đang ở phòng khách soạn danh sách mua sắm.',
        '<span class="clue" data-clue="maid">Cô hầu gái</span> mới vào làm trong tháng này. Cô hầu hạ riêng bà chủ, giặt giũ, giữ gìn mọi đồ dùng trong phòng bà, kể cả đồ trang điểm. Lúc ấy cô đang lau tranh ngoài hành lang, không nghe thấy gì.',
        'Hôm đó còn ai tới không? <span class="clue" data-clue="nobody">Không ai cả</span>, ngoài cảnh sát, và bây giờ là Thám tử.',
        'Không ai cả. Câu trả lời ấy nghe thì vô thưởng vô phạt, nhưng nó cứ vướng lại trong đầu cô.'
      ] }
    ],
    deduction: {
      intro: 'Cả ngày bà không ăn gì, vậy mà độc lại nằm trên môi. Nó phải tới từ một thứ bà đã chạm môi vào.',
      steps: [
        { q: 'Ngoài báo cáo xét nghiệm, manh mối quan trọng nhất là gì?', uses: ['lipstick'],
          p: [
            'Trong những giây cuối, nạn nhân hiểu ra lớp son có vấn đề. Bà rời chỗ đang đứng, gắng gượng tới bàn trang điểm, nắm lấy hộp son đã dùng hôm ấy. Bà muốn chỉ cho mọi người thấy thứ đã giết mình.',
            'Đáng tiếc là bà chỉ nhầm. Hộp son không có độc. Hung thủ đã dùng thứ khác.'
          ] },
        { q: 'Nếu không phải hộp son thì là gì?', uses: ['paper', 'butler'],
          p: [
            'Trước khi tới bàn trang điểm, bà đứng ở đâu? Ở bàn viết. Bà vừa in dấu môi lên lá thư.',
            'Độc nằm trên giấy, nên son trên môi bà có độc còn son trong hộp thì không. Người bày được kế này phải biết bà luôn ký thư bằng một nụ hôn, và phải đụng được vào giấy viết thư. Đó là ông quản gia. Xong việc, ông chỉ cần cầm lá thư đi như thể mang gửi, rồi hủy nó, và chẳng còn dấu vết nào.',
            'Chỉ có một người lẽ ra phải tới hôm nay mà không tới.'
          ] },
        { q: 'Ngoài Thám tử và cảnh sát, không ai tới dinh thự. Vì sao?', uses: ['nobody'],
          p: [
            'Thư riêng của nữ bá tước phải hẹn người đưa thư tới nhận. Hôm nay có thư, vậy mà không ai tới cả. Anh ta là người ngoài, không thể biết trước người gửi đã chết mà tự hủy hẹn. Ông quản gia thì đang là nghi phạm, cảnh sát nào để ông lại gần điện thoại mà báo?',
            'Vậy là chưa từng có cuộc hẹn nào. Ông biết sẽ chẳng có lá thư nào được gửi đi, vì ông biết người viết nó sẽ chết trước.'
          ] }
      ]
    },
    ending: { h: 'Nụ hôn chí mạng', orig: 'A Fatal Kiss', img: 'paper',
      line: 'Tờ giấy viết thư tẩm độc chết người, và một niềm ham mê cảm giác mạnh chẳng biết thế nào là đủ.',
      p: [
        'Tờ giấy viết thư, Thám tử nói với viên cảnh sát. Dấu môi trên lá thư gửi người tình chính là đường đưa chất độc lên môi nữ bá tước.',
        'Câu chuyện khớp từng mảnh. Đã từ lâu, Eleanor bí mật thư từ với một người tình tự xưng “ngài Casanova”. Ông quản gia thì coi thể diện quý tộc và danh dự gia tộc hơn hết thảy, làm sao dung thứ nổi chuyện ấy? Ông tẩm độc vào giấy, rồi chờ bà chủ tự đặt môi lên cái chết của mình.',
        'Vụ án coi như xong. Hôm sau, một vị khách không báo trước tìm tới gặp Thám tử. Người đứng ở cửa là nữ bá tước Eleanor, sống sờ sờ.',
        'Lại một màn kịch nữa. Cái chết, bức thư, chất độc, tất cả đều nằm trong kịch bản của các quý bà. Cũng ngày ấy, báo đăng tin với dòng tít “Học viện Hoàng gia giúp Sở Cảnh sát phá án”.'
      ] },
    alt: { h: 'Độc dược hai đầu', orig: 'Double-Sided Poison', img: 'alt', p: [
      'Chọn <span class="clue">Cọ môi dính son</span> và <span class="clue">Hồ sơ nghi phạm: hầu gái</span>, nguồn độc sẽ là cây cọ. Một đầu để lấy son, đầu kia để tán cho đều, và chỉ đầu tán bị tẩm độc, nên son trong hộp vẫn sạch. Ngày nào cũng hầu bà chủ trang điểm, cô hầu gái thuộc từng bước. Xong việc, cô chỉ cần dọn bàn, lấy lại cây cọ và rửa đi.',
      'Cô hầu gái bị tạm giữ, cây cọ được gửi đi xét nghiệm. Nếu suôn sẻ, kết quả sẽ có trước khi hết hạn tạm giữ.',
      'Kết quả về thật. Trên cọ không có lấy một dấu vết chất độc. Cô hầu gái vô tội, còn Thám tử thì đã bỏ sót điều gì đó.'
    ] },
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
    cloth: '#1f2a2e', foil: '#c9ccd1', accent: '#6f9aa4',
    deck: 'Với các quý bà, cái chết chỉ là chất liệu cho những vở kịch ly kỳ. Nhưng lần này, có người gục xuống thật.',
    brief: 'Nữ bá tước Eleanor gục xuống một mình trong phòng làm việc giữa buổi tiệc bà tự tổ chức. Bạn thân của bà, phu nhân Catherine, bị nghi là hung thủ. Bà khăng khăng đây chỉ là một màn kịch.',
    story: [
      { h: 'Cô hầu gái ở cửa', p: [
        'Nữ bá tước Eleanor đã chết hai lần, một lần ở quán cà phê, một lần trong phòng ngủ của chính bà. Cả hai lần đều là kịch. Nhưng hôm nay, trước căn hộ của bà ở Toroid Spine, trên phố Four Crowns, cảnh sát đang canh cửa.',
        'Một cô hầu gái đứng ngồi không yên ở lối vào. Vừa thấy Thám tử, cô đã run run hỏi:',
        '– Chẳng lẽ bà bá tước bị chính bạn mình giết thật…',
        'Người bạn ấy là phu nhân Catherine. Hôm nay nữ bá tước mở tiệc, Catherine là khách mời, và giờ bà là nghi phạm số một. Bà một mực nói mình chỉ dựng một vụ án mạng để chơi, như những lần trước.',
        'Thám tử chưa trả lời được cô hầu gái. Phải xem cảnh sát tìm được gì đã. Rồi phải xem thi thể.'
      ] },
      { h: 'Căn phòng ấm', p: [
        'Lần này, chẳng có ai ngồi dậy chỉnh lại váy áo. Nữ bá tước nằm trong phòng làm việc, và kết luận ban đầu là chết vì trúng độc.',
        'Căn phòng ấm hơn hẳn những phòng khác. Lò sưởi đã tắt mà vẫn còn tỏa hơi, tro bên dưới khá nhiều. Phòng này chắc vẫn thường được đốt lò.',
        'Bà <span class="clue" data-clue="affliction">bị hen suyễn</span> đã lâu, người thân cận đều biết. Trên người bà có một lọ thuốc trị hen, nhãn ghi rõ phải uống đúng giờ và luôn pha loãng với nước. Bây giờ thì chỉ còn <span class="clue" data-clue="phial">cái lọ rỗng</span>.',
        'Trên bàn là <span class="clue" data-clue="cup">một chiếc cốc</span>, đáy còn chút chất lỏng, trông như đồ uống chứ không phải nước lọc. Bên ngoài thành cốc <span class="clue" data-clue="watermarks">đọng một lớp hạt nước li ti</span>. Gần đó, chiếc khăn choàng bị vứt hờ. Bà chỉ mới bỏ nó ra thôi, chứ lâu hơn thì người hầu đã nhặt đi rồi.'
      ] },
      { h: 'Bữa tiệc dưới nhà', p: [
        'Phòng ăn thì mát. Lò sưởi ở đây được dọn sạch tro, như thể lâu rồi không đốt.',
        'Đồ ăn đã dọn ra, phần nào cũng giống hệt phần nào. Đồ uống cũng thế, <span class="clue" data-clue="drinks">những cốc có đá</span> bày sẵn trên bàn để khách tự lấy. Thám tử đếm cốc, rồi đếm ghế. Thiếu mất một cốc. Nó đang nằm trên kia, trong căn phòng ấm.',
        'Ngoài sảnh có cuốn <span class="clue" data-clue="log">lịch để bàn</span>, đặt ngay chỗ cả nhà đều thấy. Dòng ghi cho ngày hôm nay là: “Mời Catherine! Cuối cùng cũng có vụ án mạng hoàn hảo!”',
        'Vậy là Catherine không nói dối về vở kịch. Chỉ có điều những lần trước, tới đoạn này thì người chết đã ngồi dậy rồi.'
      ] }
    ],
    deduction: {
      intro: 'Catherine nói mình chỉ dựng một trò chơi. Muốn biết bà có nói dối không, trước hết phải dựng lại trò chơi ấy.',
      steps: [
        { q: 'Nữ bá tước ở một mình trong phòng. Làm sao Catherine ra tay được?', uses: ['phial', 'cup'],
          p: [
            'Nữ bá tước phải uống thuốc đúng giờ, thuốc phải pha loãng, mà trong phòng không có nước. Bà chỉ có thể dùng cốc đồ uống mang lên từ bàn tiệc. Nếu có độc, nó nằm trong chiếc cốc ấy.',
            'Nhưng khách khứa đều uống cùng một thứ. Làm sao hung thủ chắc được bà sẽ cầm đúng cốc có độc? Hay phải hỏi ngược lại, vì sao những người khác không sao?'
          ] },
        { q: 'Cùng một thứ đồ uống, vì sao chỉ một người trúng độc?', uses: ['watermarks', 'drinks'],
          p: [
            'Hơi nước đọng ngoài thành cốc vì đồ uống lạnh hơn căn phòng. Dưới kia phòng mát, đá trong cốc của khách tới giờ vẫn chưa tan. Trên này lò đã được đốt sẵn, đúng giờ nữ bá tước lên uống thuốc.',
            '“Độc” không nằm trong đồ uống mà nằm trong đá. Cốc nào cũng có, nhưng chỉ ở căn phòng ấm này nó mới kịp tan ra. Catherine chỉ cần tính đúng thời gian.'
          ] },
        { q: 'Catherine nhai cả đá mà không hề hấn gì. Vậy thứ gì đã giết nạn nhân?', uses: [],
          p: [
            'Thám tử báo với viên cảnh sát rằng đây là vụ án mạng dàn dựng. Vừa nghe thế, Catherine đã vùng khỏi tay anh ta, chạy thẳng xuống phòng ăn, nâng một cốc lên uống cạn, rồi dốc chỗ đá còn lại vào miệng nhai sạch.',
            'Bà không sao cả. “Chất độc” trong đá chỉ là đạo cụ, hoàn toàn vô hại. Vở kịch là thật, còn chuyện nữ bá tước gục xuống rồi mãi không ngồi dậy thì không có trong kịch bản.',
            'Thám tử quay lại từ đầu. Lần này, khi soi kỹ cái lọ thuốc, cô thấy dưới đáy dính <span class="clue" data-clue="sediment">một ít bột tinh thể</span> mà mắt thường khó nhận ra. Thuốc nước, không có lời dặn phải lắc trước khi dùng. Vậy chất rắn này ở đâu ra?',
            'Trên bàn làm việc có bút, có mực vừa dùng, mà không có tờ giấy nào. Lớp bụi thì vẫn in hình giấy tờ và một cuốn sổ. Còn một căn phòng cô chưa vào: phòng ngủ của nữ bá tước. Cảnh sát cho rằng nó không liên quan, nhưng cũng gỡ dây chắn cho cô.',
            'Ở đó có <span class="clue" data-clue="prescription">đơn thuốc</span> cho một liệu trình mười ngày, kèm lời dặn quay lại tái khám. Tờ <span class="clue" data-clue="manual">hướng dẫn dùng thuốc</span> thì ghi rõ: không được uống nếu trong lọ có kết tủa. Bên cạnh là một cuốn sổ giấy rời để trống, trang đầu còn hằn vết bút của trang trước. Cô đọc được vài chữ, “chia tài sản”, “chuyển giao”, “Catherine”, “Oliver”, chữ nào cũng bị sửa, bị gạch.'
          ] },
        { q: 'Nếu không phải nước, thứ giết người nằm ở đâu?', uses: ['manual', 'sediment'],
          p: [
            'Thứ chết người không nằm trong nước, nó nằm trong thuốc. Tờ hướng dẫn cảnh báo bằng chữ in đậm rằng hoạt chất chiết từ thảo dược này có tác dụng phụ nặng, quá liều là chết.',
            'Thuốc có tính kiềm. Thêm đúng loại axit vào, hoạt chất sẽ kết tủa, không tan trong nước nữa mà lắng dần xuống đáy lọ. Ngày nào nữ bá tước cũng uống phần nước loãng ở trên, nên thuốc như mất tác dụng, bệnh hen nặng dần. Tới ngày cuối, trong lọ chỉ còn lại đáy. Bà uống trọn chỗ hoạt chất đã dồn lại suốt mười ngày.',
            'Kẻ này không chỉ chọn cách giết. Hắn chọn được cả ngày.'
          ] },
        { q: 'Ai biết cả lịch uống thuốc lẫn vở kịch hôm nay?', uses: ['prescription', 'log'],
          p: [
            'Người ký nhận đơn thuốc là Oliver, cháu trai của nữ bá tước, ký từ mười một ngày trước. Liệu trình mười ngày. Hôm nay đúng là ngày bà uống liều cuối.',
            'Hắn là người trong nhà, rành đơn thuốc, lại nhìn thấy cuốn lịch ngoài sảnh như mọi người. Hắn biết hôm nay Catherine sẽ “giết” Eleanor. Còn gì tiện hơn là giết bà đúng hôm ấy, rồi để người khác nhận tội thay?'
          ] }
      ]
    },
    ending: { h: 'Lời chào hạ màn', orig: 'The Macabre\'s Final Bow', img: 'true',
      line: 'Ngoài vai hung thủ và nạn nhân, các quý bà tìm ra một vai còn hấp dẫn hơn.',
      p: [
        'Viên cảnh sát hỏi cô đã tìm ra sự thật chưa. Đã, Thám tử đáp. Catherine chỉ dựng một vụ đầu độc bằng đá lạnh, và nó vô hại. Thứ thật sự hạ gục nữ bá tước là lọ thuốc mà Oliver đã động tay vào.',
        'Nghe tới đó, Catherine và cô hầu gái chạy vội lên phòng làm việc lo cứu chữa. Viên cảnh sát cho khách khứa ra về, trừ một người. Oliver bị bắt giữ.',
        'Lần sau Thám tử gặp nữ bá tước Eleanor thì bà đã tỉnh.',
        '– Phu nhân Eleanor… Thuốc giải có tác dụng rồi sao? Bà thấy trong người thế nào?',
        'Những vở án mạng bất tận của hai quý bà suýt nữa thành bi kịch. Không phải vì họ diễn dở, mà vì trong số khán giả có một kẻ giết người thật.'
      ] },
    alt: { h: 'Nốt lặng hạnh phúc', orig: 'A Caesura in Bliss', img: 'alt', p: [
      'Chọn <span class="clue">Bệnh của người chết</span> và <span class="clue">Lịch hẹn</span> thì chẳng có hung thủ nào cả. Nữ bá tước bị hen suyễn từ lâu, uống thuốc theo giờ, và gần đây thuốc như dần mất tác dụng.',
      'Bà mê suy luận, háo hức chờ vở kịch hôm nay. Khi nếm thấy vị đắng trong cốc, bà thán phục tài dàn dựng của bạn mình. Cơn phấn khích đến quá đột ngột, kéo theo một cơn hen, và bà ngạt thở mà ra đi, trong niềm vui trọn vẹn.'
    ] },
    clues: [
      { k: 'phial', vn: 'Lọ thuốc rỗng', en: 'Empty Phial', d: 'Lọ thuốc nữ bá tước mang theo người, không ai khác đụng vào. Nhãn ghi rõ: uống đúng giờ, pha loãng với nước trước khi uống.' },
      { k: 'cup', vn: 'Chiếc cốc lẻ loi', en: 'Lone Cup', d: 'Chiếc cốc duy nhất trong phòng, cùng bộ với cốc ở bàn tiệc. Nạn nhân tự mang lên khi rời bàn. Đồ uống bên trong gần như đã cạn.' },
      { k: 'watermarks', vn: 'Hơi nước đọng trên cốc', en: 'Watermarks on the Cup', d: 'Những hạt nước li ti đọng bên ngoài thành cốc.' },
      { k: 'drinks', vn: 'Đồ uống như nhau', en: 'Matching Drinks', d: 'Những cốc đồ uống có đá giống hệt nhau, bày sẵn trên bàn tiệc cho khách tự lấy.' },
      { k: 'affliction', vn: 'Bệnh của người chết', en: 'The Deceased\'s Affliction', d: 'Nạn nhân bị hen suyễn lâu năm, phải uống thuốc theo giờ, người thân cận đều biết. Gần đây bệnh có vẻ nặng hơn, thuốc như mất dần tác dụng.' },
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
    cloth: '#33282b', foil: '#e2c9b8', accent: '#d08f78',
    deck: 'Ngôi nhà sạch không hạt bụi, đĩa đào đã rửa sẵn trên bàn, vậy mà chiếc bình xịt không cứu được ai.',
    brief: 'Một người đàn ông mắc bệnh hen lên cơn ngay tại nhà, và bình xịt quen thuộc chẳng giúp gì được. Trong một ngôi nhà giữ gìn sạch sẽ đến thế, điều gì đã gây ra cơn hen?',
    story: [
      { h: 'Người nằm trên giường', p: [
        'Một cô hầu gái nét mặt nghiêm nghị thở phào khi gặp Thám tử.',
        '– Gặp cô ở đây đúng là may quá! Cô có thể giúp chúng tôi làm rõ chuyện này.',
        'Cô là người của phu nhân Eleanor, được phu nhân cử tới chăm sóc Dersey, cháu ruột của bà. Anh vừa lên cơn hen nặng, đang thập tử nhất sinh.',
        'Mẹ Dersey và phu nhân là chị em ruột, nhưng hơn mười năm trước mẹ anh đã cắt đứt với gia đình. Phu nhân không được phép liên lạc thẳng với cháu, nên bao năm nay chỉ dõi theo anh từ xa.',
        'Đứng cạnh đó, Celine, vợ của Dersey, sụt sùi.',
        '– Tôi là vợ anh ấy, vậy mà chẳng hề hay biết trong nhà có chuyện rạn nứt ấy… Tôi làm vợ mà tệ quá.',
        '– Cô Celine, xin đừng quá khắt khe với mình – cô hầu gái an ủi. – Chỉ nhìn qua ngôi nhà xinh đẹp này cũng đủ thấy cô chăm sóc cậu ấy tận tụy tới đâu.',
        'Celine kể lúc cô về tới nhà thì chồng đã thở không ra hơi, tay nắm chặt bình xịt mà chẳng đỡ được chút nào. Rồi cô đưa Thám tử vào nhà, ngay trên mấy bậc thang này, nơi bác sĩ riêng của phu nhân Eleanor đang chăm sóc chồng cô.',
        'Dersey nằm trên giường, vẫn chưa qua cơn nguy kịch. Vị bác sĩ do phu nhân cử tới là người lành nghề, và ông đã nhận ra một điều lạ. Giữa các ngón tay, dưới cả móng tay người bệnh, còn vướng <span class="clue" data-clue="fibres">những sợi thực vật</span> không rõ từ đâu.',
        'Thám tử nhìn quanh căn nhà sạch tinh tươm. Thứ sợi ấy phải từ đâu đó mà ra.'
      ] },
      { h: 'Căn nhà sạch bong', p: [
        'Tờ báo hôm nay đã bị lật giở. <span class="clue" data-clue="news">Tít lớn trang đầu</span> đưa tin cổ phiếu ngành hóa chất lao dốc ngày thứ ba liên tiếp. Celine liếc thấy thì thảng thốt. Phần lớn tiền tiết kiệm của hai vợ chồng nằm cả trong số cổ phiếu ấy.',
        'Trên bàn có một đĩa đào đã rửa. Đào chưa gọt, mà <span class="clue" data-clue="peaches">vỏ quả nào cũng đầy vết cạo</span>, như ai lấy dao miết lên.',
        'Bên cạnh, mấy chiếc bình xịt đã dùng hết được rửa sạch, xếp ngay hàng thẳng lối. Riêng <span class="clue" data-clue="inhaler">chiếc ngoài cùng bên phải</span> trông như đã bị cạy ra. Thám tử cứ tưởng loại này dùng xong là bỏ, hay phải gửi trả để tái chế? Celine chỉ nói mọi việc chăm sóc chồng hằng ngày đều một tay cô lo.',
        'Còn một lá thư đã bóc. <span class="clue" data-clue="apology">Công ty dược xin lỗi khách hàng</span>, hoàn tiền toàn bộ và thu hồi mọi bình xịt thuộc lô FB-0632. Celine ngạc nhiên hỏi có phải thư của hãng cung cấp bình xịt cho chồng cô không. Cô còn chưa kịp đọc hết.',
        'Một lá thư đã bóc mà chưa đọc hết, trong một căn nhà không thứ gì bị bỏ dở.'
      ] }
    ],
    deduction: {
      intro: 'Dersey lên cơn hen, và thứ lẽ ra phải cứu anh lại không cứu. Hai chuyện ấy có phải là một?',
      steps: [
        { q: 'Điều gì gây ra cơn hen của Dersey?', uses: ['fibres', 'apology'],
          p: [
            'Bình xịt lỗi thì vô dụng thật, nhưng nó không gây ra cơn hen. Những sợi thực vật dưới móng tay thì có thể, nếu người ta hít vào đủ nhiều.',
            'Vậy có hai điều xấu xảy ra cùng một lúc với cùng một người. Trước hết phải tìm xem những sợi ấy từ đâu ra.'
          ] },
        { q: 'Những sợi thực vật từ đâu ra?', uses: ['peaches'],
          p: [
            'Những quả đào. Ai lại cạo vỏ đào mà không gọt? Chỉ người cần lớp lông tơ chứ không cần quả.',
            'Lông đào có thể gây ra cơn hen chết người. Nhưng thứ lông mịn như thế, làm sao vào được phổi Dersey nhiều tới mức nguy hiểm?'
          ] },
        { q: 'Vì sao Dersey hít phải nhiều lông đào đến thế?', uses: ['inhaler'],
          p: [
            'Nó đi bằng con đường mà chính tay anh mở ra. Chiếc bình xịt bị cạy nằm ngay hàng với những chiếc khác, rửa sạch. Dersey khó thở, anh vớ lấy bình, và hít vào thật sâu.',
            'Nhà này không có người hầu. Mọi việc chăm sóc chồng, cô ấy đã nói rồi, đều do một tay cô lo.'
          ] }
      ]
    },
    ending: { h: 'Tận tụy chết người', orig: 'Lethal Devotion', img: 'true',
      line: 'Một cơn hen bình thường, hay ác ý chết người khoác áo tận tụy?',
      p: [
        'Celine gom lông đào nhồi vào bình xịt của chồng. Trong nhà không còn chiếc bình dự phòng nào dùng được, nên khi cơn hen kéo tới, chẳng gì chặn nó lại, và Dersey rơi vào nguy kịch. Xong việc, cô lấy chiếc bình khỏi người anh, rửa sạch từng sợi lông đào, rồi xếp nó về chỗ.',
        'Cái nghèo đã đẩy đôi vợ chồng trẻ xa nhau từ lâu. Hãng dược nhận lỗi về lô bình xịt hỏng, thị trường chứng khoán lại sụp đổ, chưa bao giờ có nhiều thứ để đổ tội đến thế. Celine chọn đúng ngày hôm nay.'
      ] },
    after: [
      { h: 'Lời thú nhận của Celine', p: [
        '– Cô điều tra xong rồi sao, Thám tử? – cô hầu gái hỏi. – Nhìn nét mặt cô thì… chẳng lẽ cô không tìm được gì?',
        '– Ngược lại là khác. Tôi đã có kết luận chắc chắn.',
        'Thám tử nói về lá thư thu hồi trước. Bình xịt trong nhà là hàng lỗi, nên khi cơn hen đã kéo tới, nó chẳng giúp được gì cho Dersey. Cô hầu gái giật mình, vì bình xịt của phu nhân Eleanor cũng do cô mua của chính hãng ấy.',
        '– Thế còn nguyên nhân thì sao? Điều gì đã khiến cậu Dersey lên cơn, trước cả khi cậu ấy với lấy bình xịt?',
        '– Vậy thì phải nói tới những sợi thực vật kỳ lạ vướng giữa các ngón tay Dersey. – Thám tử quay sang người vợ. – Cô Celine…',
        '– Thám tử cứ nói thẳng, đừng rào đón. Tôi chỉ là một người đàn bà bình thường, xuất thân nghèo hèn. Sự thật ra sao xin cứ kể ra, tôi chịu được.',
        '– Cô bình tĩnh thật đấy, ngay cả khi tôi sắp vạch trần tội ác của cô.',
        '– Tội… gì cơ!? – cô hầu gái thốt lên.',
        '– Cô cạo lớp lông tơ trên vỏ đào rồi nhồi thẳng vào bình xịt của anh ấy – Thám tử nói với Celine. – Cô biết một cú sốc như tin chứng khoán lao dốc sẽ làm anh ấy lên cơn, nên cứ để anh ấy với lấy chiếc bình chứa sẵn thứ lông tơ chết người ấy. Hung khí làm hoàn toàn từ những món đồ bình thường trong nhà. Tính toán thật thâm hiểm.',
        'Celine bật ra một tiếng cười khẽ.',
        '– Tôi vẫn nhớ ánh mắt anh ấy lúc tôi bước qua cửa. Mắt đỏ ngầu, hoảng loạn, nhìn tôi trân trân, không sao tin nổi. Trước khi kêu lên gọi hàng xóm, tôi đã giấu chiếc bình ấy vào túi, tráo bằng một chiếc bình xịt thường. Không biết lúc đó anh ấy nghĩ gì nhỉ? Anh ấy tưởng tôi đang cố cứu mình, hay đã nhận ra tôi chỉ đang dọn sạch chứng cứ?',
        'Rồi cô nhắc tới phu nhân Eleanor.',
        '– Giờ thì còn quan trọng gì nữa, phải không…? Tôi nào hay anh ấy có một người dì thương mình đến thế. Mà lại còn là một người dì giàu có. Nghĩ mà xem… Những món nợ đè nặng, ngày một đầu độc cuộc hôn nhân của chúng tôi, có khi đã chẳng thành chuyện. Giá mà tôi biết…',
        'Cô hầu gái lặng đi một lúc, rồi mới cảm ơn Thám tử đã giúp.',
        '– Cô Celine… Mời cô đi cùng tôi. Cô còn phải giải thích với phu nhân.',
        '– Tất nhiên rồi. Có bác sĩ của bà Eleanor chăm sóc, chắc chẳng bao lâu nữa Dersey sẽ qua khỏi. Vậy thì tôi chẳng còn gì phải lo nữa… Cô dẫn đường đi.'
      ] }
    ],
    alt: { h: 'Sức mạnh của tin dữ', orig: 'The Power of Bad News', img: 'alt', p: [
      'Ghép <span class="clue">Tin thị trường sụp đổ</span> với <span class="clue">Thư xin lỗi của công ty dược</span>, chẳng ai có tội ngoài thị trường. Phần lớn tiền tiết kiệm tan trong ba ngày, cú sốc ấy thừa sức gây ra một cơn hen.',
      'Nỗi sợ trắng tay khiến Dersey ngã xuống, còn bình xịt trong tay anh lại đúng là hàng lỗi. Mọi thứ khớp nhau, và câu trả lời có vẻ đã rõ, một tai nạn đau lòng vì cổ phiếu sụp đổ.'
    ] },
    clues: [
      { k: 'news', vn: 'Tin thị trường sụp đổ', en: 'News of the Stock Crash', d: 'Trước khi gục xuống, Dersey đã đọc báo hôm nay: giá cổ phiếu lao dốc thảm hại ba ngày liền. Vợ anh xác nhận anh đã đầu tư vào chính những cổ phiếu ấy.' },
      { k: 'apology', vn: 'Thư xin lỗi của công ty dược', en: 'Pharmaceutical Company\'s Apology', d: 'Thư một công ty dược gửi lời xin lỗi bệnh nhân, hoàn tiền và thông báo thu hồi lô bình xịt lỗi trước đó.' },
      { k: 'fibres', vn: 'Sợi vướng dưới móng tay', en: 'Fibres Under Nails', d: 'Một bác sĩ lành nghề do phu nhân Eleanor cử tới chăm sóc anh. Bác sĩ thấy giữa các ngón tay, dưới cả móng tay Dersey vướng những sợi thực vật không rõ nguồn gốc.' },
      { k: 'peaches', vn: 'Đào bị cạo vỏ', en: 'Scratched Peaches', d: 'Nhà Dersey có một đĩa đào đã rửa. Đào chưa gọt, nhưng vỏ đầy vết cạo, có vẻ bằng dao.' },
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
    cloth: '#202b2a', foil: '#c9d6cf', accent: '#7fae9c',
    deck: 'Tường kho cao là thế, vậy mà gã “tín đồ” bị nhốt bên trong vẫn biến mất. Phép màu của thần linh, hay trò bịp của kẻ gian?',
    brief: 'Trong một nhà kho cũ bao quanh bởi tường cao, một “tín đồ của Thủy Thần” lập dị bị nhốt lại rồi biến mất không dấu vết. Đây là phép màu của thần linh, hay một mánh khóe mờ ám?',
    story: [
      { h: 'Căn kho trống', p: [
        'Ở Meadow, trên phố Morgue, một nhà quý tộc đang mắng người của mình giữa thanh thiên bạch nhật.',
        '– Vô lý! Cả bọn các người thông đồng với nhau để lừa ta!',
        '– Thưa ngài, chúng tôi nào dám lừa ngài! – người quản gia bực bội thanh minh. – Gã đó đúng là đã bị nhốt trong kho từ hôm qua, tôi xin thề!',
        '– Vớ vẩn! Chẳng lẽ ta phải tin đây là việc của cái vị “Thủy Thần” kia sao!?',
        '– Không, không… Thưa ngài, ý tôi là… ờ, gã lươn lẹo ấy hẳn đã giở trò gì đó…',
        'Một người bị nhốt trong kho rồi biến mất. Thám tử xin lỗi vì chen ngang và hỏi thăm. Nhà quý tộc nhận ra ngay vị thám tử lừng danh, mừng rỡ bảo cô đến thật đúng lúc, rồi giục Dorian, tên người quản gia, kể lại đầu đuôi.',
        'Hôm qua, một gã tự xưng là tín đồ của Thủy Thần xông vào chi nhánh của họ bên kênh cống. Gã đi dọc các lối, sờ hết kệ này tới kệ khác, tay múa may như diễn kịch, rồi trơ tráo phán rằng cửa tiệm này được thần ưu ái. Muốn được thần che chở tiếp thì phải nộp một khoản lớn. Dorian không tin lấy một chữ. Ông sai người bắt gã, nhốt vào căn kho bỏ hoang dưới cống, chờ chủ tới xử. Vừa rồi quay lại thì trong kho không còn ai.',
        'Thám tử chưa vội vào xem. Hiện trường không đi đâu mất, còn trí nhớ của người ta thì có, nên cô hỏi chuyện từng người trước.',
        'Nhà quý tộc nói đêm qua ông dự tiệc, chìa khóa nằm trong chùm chìa của ông suốt đêm. Sáng nay người làm đi cùng ông xuống đây, và họ đã nhìn qua lỗ cửa. Căn kho có đúng một cửa ra vào, mà <span class="clue" data-clue="door">cánh cửa ấy chưa hề mở</span>, ổ khóa cũng không có dấu bị cạy.',
        'Dorian cho biết kho bỏ hoang nên trước giờ chẳng ai khóa, mãi hôm qua tống gã kia vào mới cài chốt. Trong kho không có gì mới, ngoài mấy dòng thách thức hỗn xược gã để lại trên bàn. Cuốn sổ gã viết lên, cả mực lẫn ngòi bút, đều là đồ có sẵn.',
        'Riêng một gã tay chân thì sợ chết khiếp.',
        '– Hết thật rồi… Chúng ta đã chọc giận một vị thần… Hôm qua chính mắt tôi thấy hắn lấy mấy dải ruy băng trong tiệm, chớp mắt đã kết thành một ký hiệu huyền bí. Hỏi gì hắn cũng đáp ngay, như biết trước chúng tôi định nói gì. Cô không ở đó, làm sao cô hiểu được!',
        'Thám tử cảm ơn gã. Lời khai nào cũng có ích, kể cả lời khai của người đang run. Giờ thì đến lượt hiện trường.'
      ] },
      { h: 'Dấu vết của một vị thần', p: [
        'Hàng thép gai chạy trên đỉnh tường, cao tới mức suýt nữa cô bỏ qua. Nhìn gần mới thấy trên ngạnh thép có <span class="clue" data-clue="snagged">những sợi xơ màu nhạt</span> vướng lại. Thép ấy rất sắc, chạm tay vào chắc chắn chảy máu. Vậy mà trên đó không có lấy một giọt.',
        'Bên dưới là một thanh sắt bỏ đi từ lâu, gỉ sét phủ dày vì ẩm. Riêng một đầu thì <span class="clue" data-clue="rust">lớp gỉ đã bị mài mất</span>, như từng có bàn tay nắm chặt.',
        'Trên sàn, giữa những vết rượu cũ, vương vãi mảnh vỡ của <span class="clue" data-clue="shattered">một chai rượu</span>. Cổ chai còn nguyên, và nó không thuôn trơn như chai rượu thường mà có <span class="clue" data-clue="neck">một gờ nổi</span> rất rõ. Nếu chính nhà ảo thuật đào tẩu đã đập vỡ nó thì để làm gì?',
        'Lẫn trong đống bừa bộn là một tấm chăn bông. Nó có <span class="clue" data-clue="fabric">những vết rạch và rách</span>, không thủng hẳn, tập trung ở một bên, bông lòi ra từng nhúm. Ở một góc chăn, ai đó đã luồn sợi dây gai qua lỗ khoen, đầu kia thắt thành <span class="clue" data-clue="rope">một vòng tròn</span>. Cái vòng trống không. Thứ từng buộc vào đó không còn nữa.',
        'Mấy thùng hàng nằm ngổn ngang, thành thùng in rõ <span class="clue" data-clue="crates">dấu giày</span>. Đế mỏng, kiểu giày vải buộc dây, chẳng phải loại bán ở những cửa tiệm sang trọng, mà cỡ giày cũng không khớp với ai ở đây.',
        'Sau cùng là mẩu giấy trên bàn, chữ xiêu vẹo, giọng thì khoác lác. Giờ các người đã nếm sức mạnh của ta, hãy để tiền ở ngã ba cống thứ hai trong vòng ba ngày, kẻ nào trái ý sẽ chịu <span class="clue" data-clue="note">cơn thịnh nộ của Thủy Thần</span>!',
        'Một vị thần đi giày vải, và cần tiền trong vòng ba ngày.'
      ] }
    ],
    deduction: {
      intro: 'Theo lời quản gia, căn kho chỉ có một lối vào. Kẻ biến mất có thể nào cứ thế đi ra bằng cửa trước?',
      steps: [
        { q: 'Kẻ trốn có ra bằng cửa trước không?', uses: ['door'],
          p: [
            'Không. Đứng bên trong thì không mở được chốt, còn ổ khóa không hề có dấu bị cạy.',
            'Cửa trước đã khóa suốt đêm. Hắn phải có một con đường khác.'
          ] },
        { q: 'Hắn còn đường nào khác?', uses: ['snagged', 'fabric'],
          p: [
            'Con đường ấy ở trên đầu. Sợi xơ vướng trên thép gai cho biết có thứ bằng vải đã đi qua đỉnh tường. Tấm chăn thì rách một bên, bông lòi ra.',
            'Trùm chăn dày lên thép gai là trèo qua được, không mất một giọt máu. Nhưng trước hết hắn phải lên được tới đó đã.'
          ] },
        { q: 'Hắn leo lên bức tường cao bằng cách nào?', uses: ['crates', 'rust'],
          p: [
            'Dấu giày mới trên thùng hàng cho thấy hắn đã giẫm lên chúng để lấy độ cao. Thanh sắt bị mài sạch gỉ ở một đầu, vì có người đã cầm nó, để gạt đổ đống thùng khi không cần tới nữa.',
            'Còn một chỗ chưa ổn. Nếu hắn đã trèo ra ngoài, sao tấm chăn lại nằm trong kho?'
          ] },
        { q: 'Tấm chăn quay vào trong bằng cách nào?', uses: ['rope', 'neck', 'shattered'],
          p: [
            'Cái gờ lạ trên cổ chai là chỗ rất tốt để giữ một nút dây. Chai rượu từng nằm trong chiếc vòng trống kia.',
            'Một cái chai buộc vào một tấm chăn, thế là đủ vừa để thoát ra, vừa để dựng nên phép màu. Mọi thứ đã khớp.'
          ] }
      ]
    },
    ending: { h: 'Mánh khóe của kẻ bịp', orig: 'A Charlatan\'s Trick', img: 'true',
      line: 'Cống ngầm tối om, một “tín đồ” biến mất, và một phép màu lớn lao mà đáng ngờ.',
      p: [
        'Gã tay chân vẫn chưa chịu tin.',
        '– Thế… thế còn cảnh tan hoang khắp sàn kia!? Không phải cơn thịnh nộ của thần thì là gì!',
        '– Tay không thì đúng là khó mà thoát khỏi đây – Thám tử công nhận. – Nhưng dấu vết để lại cho thấy hắn đã tự chế đồ nghề từ đống phế liệu trong kho.',
        'Hắn buộc dây vào một góc tấm chăn, đầu kia buộc chai rượu, chính cái chai giờ đã vỡ tan trên sàn. Dorian nhớ ra rượu đó chua quá nên họ vứt ở đây, nhưng ông không hiểu buộc nó vào chăn thì được ích gì. Cứ từ từ, cô bảo. Chuẩn bị xong, hắn chồng thùng hàng sát tường làm bậc thang rồi trèo lên.',
        '– Nghe cũng có lý – nhà quý tộc nói. – Nhưng nếu vậy thì mấy cái thùng phải còn chồng ngay ngắn chứ, sao lại đổ lăn lóc như ky bowling thế kia?',
        'Đó là chỗ của thanh sắt. Đứng trên thùng, hắn quăng góc chăn có buộc chai rượu qua bên kia tường, để sức nặng của chai giữ cho chăn phủ kín thép gai, rồi chống thanh sắt trèo qua. Lúc ấy hắn đi luôn cũng được. Nhưng đã làm phép màu thì phải làm cho trọn. Từ trên đỉnh tường, hắn gạt đổ đống thùng bên dưới, ném trả thanh sắt vào kho rồi nhảy xuống phía ngoài. Sau cùng, hắn ném ngược cái chai đang lủng lẳng qua tường. Chai rơi xuống vỡ tan, kéo theo tấm chăn rách vào trong. Thêm một mẩu giấy khiêu khích, thế là có một vụ biến mất “thần thánh”.',
        'Nhà quý tộc tấm tắc rằng tài trí của Thám tử đúng như báo chí viết, rồi gọi Dorian. Người quản gia cảm ơn cô và hứa thù lao sẽ sớm được gửi tới.',
        'Một kẻ bịp bị đối xử nhục nhã đã dựng phép màu bằng chính đồ bỏ đi trong kho của người ta. Nghĩ cho cùng, đó cũng là một thứ tài.'
      ] },
    alt: { h: 'Phép màu thần thánh', orig: 'A Divine Miracle', img: 'alt', p: [
      'Nếu chọn <span class="clue">Cơn thịnh nộ của Thủy Thần</span> và <span class="clue">Vải chăn bị rạch</span>, thì Thủy Thần là có thật. Tín đồ trung thành bị nhốt, vị thần toàn năng bèn hiện thân, đập phá căn phòng, xé nát tấm chăn và đưa người của mình đi.',
      'Dorian sững sờ, chẳng lẽ ý cô là kẻ kia không hề bịp bợm. Thám tử chỉ nói rằng căn kho có mỗi một lối vào, và trước khi cô tra chìa vào ổ thì nó kín như bưng.',
      '– Tôi biết ngay mà! – gã tay chân rên lên. – Trong thâm tâm tôi biết ngay mà! Chúng ta đã xúc phạm sứ giả của Thủy Thần… Trời ơi, tôi đã đánh ngài ấy! Chính tay tôi đánh…',
      'Dorian gượng hỏi chắc phải có cách giải thích khác chứ. Cô đáp rằng trèo tường thì được, nhưng còn hàng thép gai phía trên, ai quệt phải nó thì sàn bên dưới hẳn đã đẫm máu.',
      'Vậy là thật rồi. Dorian nhận hết lỗi về mình, đòi đi bảo các cô hầu xếp hành lý cho một chuyến đi xa, bởi ông chủ không thể ở lại đây một mình chịu phạt. Nhà quý tộc thì trấn an mọi người. Mẩu giấy đã ghi rõ điều kiện, cứ làm theo là tránh được tai họa. Rồi ông quay sang giục Dorian.'
    ] },
    clues: [
      { k: 'door', vn: 'Cánh cửa chưa mở', en: 'Unopened Door', d: 'Theo lời nhà quý tộc và quản gia, căn kho bỏ hoang chỉ có một cửa. Chìa duy nhất luôn trong tay chủ, ổ khóa không có dấu bị cạy.' },
      { k: 'snagged', vn: 'Sợi vướng trên thép gai', en: 'Snagged Fibres', d: 'Nhìn gần, trên ngạnh hàng thép gai đầu tường cao vướng những sợi xơ mảnh màu nhạt.' },
      { k: 'fabric', vn: 'Vải chăn bị rạch', en: 'Slashed and Torn Fabric', d: 'Một bên tấm chăn có những vết rạch và rách, bông bên trong lòi ra từng nhúm.' },
      { k: 'note', vn: 'Cơn thịnh nộ của Thủy Thần', en: 'Wrath of the Waterway God', d: 'Một mẩu giấy chữ xiêu vẹo, giọng khoác lác, như muốn nói mọi chuyện là phép màu của Thủy Thần.' },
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
    cloth: '#3a2818', foil: '#e3c27a', accent: '#d79a4a',
    deck: 'Bộ đá quý biến mất không dấu vết, và một họa sĩ gặp nạn bất ngờ.',
    brief: 'Thử thách tháng này của hội Red Herring: trong hai mươi phút cả tiệm Solferino chạy ra cứu người họa sĩ bị dị ứng, những viên đá quý trên bộ trang sức trong phòng vẽ biến mất.',
    story: [
      { h: 'Thử thách tháng này', p: [
        'Hội Red Herring lại mở thử thách hằng tháng. Ở khu Boutique trên phố Four Crowns, người dẫn trò đang rao về một họa sĩ rơi vào cảnh thập tử nhất sinh, chẳng biết vì tai nạn tình cờ hay vì một mưu kế tinh quái. Vẫn là những diễn viên quen mặt. Thám tử ghé lại, phần vì tò mò không biết lần này họ diễn có khá hơn không.',
        'Lần này họ vào vai ba nhân viên của tiệm Solferino. Theo Sổ tay vụ án, để quảng cáo dòng quần áo mới, Solferino thuê một họa sĩ và người mẫu vẽ tranh bộ sưu tập, đồng thời mượn trang sức quý để phối cùng váy áo. Trong <span class="clue" data-clue="employees">bốn người liên quan</span>, người mẫu, người quản lý và bảo vệ đều đã gắn bó với tiệm từ lâu. Chỉ có họa sĩ là được mời từ nước ngoài sang.',
        'Hôm vẽ tranh, họa sĩ gặp nạn và công việc phải dừng chừng hai mươi phút. Đúng trong hai mươi phút ấy, những viên đá quý gắn trên bộ trang sức biến mất. Mãi nhiều năm sau, chúng mới xuất hiện lại khi một người bán giấu tên đem ra đấu giá.',
        'Vậy đây là một vụ trộm, và kẻ trộm đã có mặt ở Solferino hôm đó. Việc của người chơi là chỉ ra kẻ ấy, và giải thích hắn đã làm cách nào.'
      ] },
      { h: 'Phòng vẽ', p: [
        'Hồ sơ mở đầu bằng một tin chẳng vui gì cho kẻ trộm. Trang sức vừa lấy ra khỏi két là ai rời tiệm cũng <span class="clue" data-clue="searched">bị khám xét kỹ</span>, muốn lén mang đá quý ra ngoài là chuyện không thể.',
        'Người ngoài cũng không nhúng tay vào được. Từ lúc bắt đầu vẽ, <span class="clue" data-clue="noone">không ai khác lại gần phòng vẽ</span> ngoài họa sĩ, người quản lý, người mẫu và bảo vệ. Còn vài khách đang chờ được phục vụ thì lần lượt ra về.',
        'Dưới gầm giường, chỗ ánh sáng mờ gần như không soi tới, có <span class="clue" data-clue="threads">mấy sợi chỉ vàng</span> rối vào nhau. Sợi nào cũng mảnh, dài chừng hai mươi phân, hai đầu cắt gọn.',
        'Kế đến là hồ sơ bệnh án của <span class="clue" data-clue="allergy">người họa sĩ bị dị ứng</span>. Bệnh nhân nam, được đưa vào phòng cấp cứu vì toàn thân sưng phù sau khi uống một thức uống làm từ xoài, mặt đỏ, sưng, khó thở. Tiêm thuốc kháng dị ứng xong, ông qua cơn nguy kịch và nằm viện ba ngày cho khỏi hẳn. Ông kể đây là lần đầu tới Silvernia, và đã vô tình uống phải đồ có xoài.',
        'Vậy là họa sĩ có chết đâu. Sự kiện đặt tên “Cái chết của họa sĩ” chắc để nghe cho kịch tính, cho xứng với lần trước. Cuối hồ sơ còn sót nguyên mấy dòng ban tổ chức góp ý qua lại xem ông có nên chết hay không.'
      ] },
      { h: 'Những thứ họa sĩ để lại', p: [
        'Đạo cụ còn qua loa hơn cả lần trước. Có chỗ chỉ đặt một tấm thẻ viết vội vài dòng mô tả, rằng trên mặt bàn có <span class="clue" data-clue="pigment">mấy vệt màu khô</span> đủ mọi sắc, nổi gồ lên, chạm vào thấy cứng.',
        'Hai chiếc hộp đựng cọ và đồ nghề nằm trống trơn, vì họa sĩ đã bắt tay vào vẽ. Thế nhưng <span class="clue" data-clue="tubes">các tuýp màu vẫn căng phồng</span> như còn đầy, mà sờ vào thì cứng lạ thường.',
        'Trên giá là <span class="clue" data-clue="painting">bức chân dung dang dở</span>. Người mẫu mới xong đường nét, màu dùng rất mạnh tay, còn bộ trang sức chỉ phác sơ, chưa vẽ chi tiết.',
        'Cuối cùng là lời khai của người mẫu. Trong giờ nghỉ, cô nhìn qua cửa sổ và thấy <span class="clue" data-clue="drink">họa sĩ đang mua nước</span> bên kia đường. Vừa nhấp một ngụm, ông ngã vật xuống nền đá, co giật, khiến người qua đường hoảng loạn. Trước cửa quán đông nghịt người, cô chỉ thấy ông từ phía sau, nhưng mái tóc vàng óng ấy, dáng người nhỏ thó ấy thì không thể nhầm được.',
        'Tóc và dáng người.'
      ] }
    ],
    deduction: {
      intro: 'Đá quý biến mất khỏi một cửa tiệm canh gác cẩn mật. Nhưng chúng đã thật sự ra khỏi đó chưa?',
      steps: [
        { q: 'Không ai mang được đá quý ra ngoài. Vậy chúng ở đâu?', uses: ['noone', 'searched'],
          p: [
            'Ai ra cửa cũng bị khám, không ai lọt qua được với đá quý trong người. Vậy lúc ấy chúng vẫn nằm đâu đó trong phòng vẽ.',
            'Người quản lý đã lục soát căn phòng từ trên xuống dưới mà không thấy. Kẻ trộm phải giấu chúng ở chỗ ai cũng nhìn mà không ai để tâm.'
          ] },
        { q: 'Giấu ở đâu mà lục soát không ra?', uses: ['pigment', 'tubes'],
          p: [
            'Bức tranh đã lên khá nhiều màu, vậy mà tuýp nào cũng vẫn căng đầy. Mấy vệt khô trên bàn thì không phải do cọ quệt ra. Màu đã bị nặn bỏ, nhường chỗ cho thứ khác.',
            'Kẻ trộm nhét đá quý vào tuýp màu. Nhưng việc đó chỉ làm được khi mọi người đã chạy ra xem họa sĩ, mà lúc ấy thì trong phòng không còn ai.'
          ] },
        { q: 'Không ai trong phòng, ai đã ra tay?', uses: ['drink', 'allergy', 'threads'],
          p: [
            'Hay là vẫn còn? Người mẫu chỉ nhận ra họa sĩ từ phía sau, qua mái tóc vàng và dáng người thấp. Cơn dị ứng lại làm khuôn mặt ông sưng tới không nhận ra.',
            'Vậy là có hai người, đội hai bộ tóc giả vàng giống hệt nhau. Một người ngã xuống ngoài phố để kéo mọi ánh mắt đi. Người kia ở lại trong phòng.'
          ] }
      ]
    },
    ending: { h: 'Sáng và tối', orig: 'Chiaroscuro', img: 'true',
      line: 'Một kẻ đóng thế đồng lõa, và những viên đá quý giấu trong tuýp màu.',
      p: [
        'Người dẫn trò reo lên rằng xem ra vị thám tử đại tài của chúng ta đã phá được bí ẩn. Vậy ai đã lấy trộm đá quý khỏi căn phòng trống ấy?',
        'Căn phòng chưa bao giờ trống cả, Thám tử đáp, vì có tới hai họa sĩ. Tóc giả giống nhau, dáng người như nhau, còn khuôn mặt sưng phù thì chẳng ai so được nét. Kẻ đóng thế ra ngoài và kéo hết sự chú ý theo mình. Họa sĩ thật nấp lại bên trong.',
        'Đợi mọi người chạy đi hết, ông nhét đá quý vào tuýp màu, để ai cũng tưởng chúng đã bị mang ra khỏi phòng. Rồi ông thay bộ đồ cải trang giấu sẵn trong hộp giá vẽ, lẫn vào đám khách đang chờ mà ra về. Có khám cũng chẳng thấy gì trên người ông. Vài ngày sau, ông quay lại lấy đồ nghề và mang theo cả số đá quý nằm bên trong.',
        'Thêm một câu đố của hội Red Herring khép lại. Lần này, ít ra không ai phải chết.'
      ] },
    alt: { h: 'Bộ trang sức mới của hoàng đế', orig: 'The Emperor\'s New Jewellery', img: 'alt', p: [
      'Nếu chọn <span class="clue">Bức tranh dang dở</span> và <span class="clue">Danh tính những người liên quan</span>, câu chuyện sẽ xoay sang ba người của tiệm. Trên bức chân dung không thấy viên đá quý nào. Người mẫu, bảo vệ và người quản lý là đồng nghiệp lâu năm, vậy mà họ lại mất công mời một họa sĩ nước ngoài.',
      'Biết đâu đá quý chưa từng có trong phòng. Trước khi bắt đầu vẽ, ba người kia đã lấy chúng đi rồi cùng nhau làm như mọi thứ vẫn bình thường. Người họa sĩ từ xa tới chẳng hay biết gì, chỉ vẽ đúng những gì mình thấy.',
      'Nhưng một bức tranh vẽ bộ trang sức thiếu đá quý thì sẽ thành bằng chứng. Để nó không bao giờ được vẽ xong, họ lừa họa sĩ uống thứ có chất gây dị ứng, rồi nói rằng đá quý đã biến mất khỏi một căn phòng trống.'
    ] },
    clues: [
      { k: 'noone', vn: 'Không ai khác vào phòng', en: 'No One Else Entered', d: 'Từ lúc bắt đầu vẽ, ngoài họa sĩ, người quản lý, người mẫu và bảo vệ, không ai lại gần phòng vẽ. Vài khách đang chờ thì lần lượt ra về.' },
      { k: 'searched', vn: 'Khám xét khi ra vào', en: 'Searched Upon Entry and Exit', d: 'Trang sức gắn đá quý được mượn để phối với trang phục trong tranh quảng cáo. Từ lúc lấy ra khỏi két, ai rời tiệm cũng bị khám kỹ, lén mang đá quý ra ngoài là không thể.' },
      { k: 'painting', vn: 'Bức tranh dang dở', en: 'Unfinished Painting', d: 'Chân dung người mẫu còn dang dở: mới xong đường nét, màu dùng mạnh tay. Nhìn rõ bộ trang sức, nhưng đá quý chưa được vẽ vào.' },
      { k: 'employees', vn: 'Danh tính những người liên quan', en: 'Employee Identities', d: 'Theo Sổ tay vụ án: người quản lý, người mẫu và bảo vệ đều là nhân viên lâu năm của tiệm, còn họa sĩ là khách mời từ nước ngoài.' },
      { k: 'pigment', vn: 'Vệt màu trên bàn', en: 'Traces of Pigment', d: 'Những mảng màu khô quệt trên mặt bàn, nổi gồ lên và cứng khi chạm vào.' },
      { k: 'tubes', vn: 'Tuýp màu căng phồng', en: 'Bulging Paint Tubes', d: 'Đồ nghề của họa sĩ. Các tuýp màu căng phồng như còn đầy, nhưng sờ vào cứng lạ thường.' },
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
    cloth: '#2a2333', foil: '#d0c6dc', accent: '#9a86b8',
    deck: 'Một người chết đuối trong chiếc thùng khô ráo, dưới lòng thành phố đầy lời đồn về quái vật.',
    brief: 'Từ sâu trong hệ thống cống ngầm vọng lên những tiếng gầm rợn người, và lời đồn về một sinh vật kỳ dị lan khắp Silvernia. Cái chết dưới cống là việc của một con quái vật chưa ai biết mặt, hay của một ác ý gần gũi hơn nhiều?',
    story: [
      { h: 'Tiếng gầm dưới lòng phố', p: [
        'Người bán hàng ở Meadow, trên phố Morgue, mặt mày thất thần, nói năng lắp bắp.',
        '– Kh-không… Thảm… thảm họa! Đúng là một thảm họa chết tiệt!',
        'Ông hỏi Thám tử có nghe tiếng gầm không. Nó vừa bò lên từ dưới kênh, Bóng ma dưới cống đang đi tìm thịt người! Ông còn nhờ cô, có quen ai biết trừ tà thì làm ơn chỉ giúp.',
        '– “Bóng ma dưới cống” là cái quái gì vậy? Một loại oan hồn trong cống thoát nước à?',
        '– Cô giễu tôi đấy à!? Người sói gặp Bóng ma dưới cống thì cũng chỉ biết run thôi!',
        'Nó rình rập dưới lòng Silvernia, ông kể, nhồi đầy bụng bằng linh hồn người sống. Một khi nó đã ngửi thấy hơi ai thì tường gạch dày nó cũng đi xuyên qua.',
        '– Mà nó có giết ngay cho đâu. Nó bám theo từng tấc một, dồn người ta vào bóng tối, uống cạn nỗi sợ rồi mới ăn…',
        'Trước đây ông cũng coi mấy chuyện ấy là nhảm nhí. Nhưng hôm nay, khi xuống kênh vì công việc, ông tận mắt thấy một người đàn ông chết trong cái thùng bên bờ, cả người ướt sũng.',
        '– Anh ta bị nhét vào đó… Vậy mà trong thùng không có lấy một giọt nước!',
        'Người thì ướt, thùng thì khô. Chỉ nghe kể mà đã đổ cho ma quỷ thì vội quá, Thám tử muốn tới tận nơi xem. Có điều cống ngầm như mê cung, cô cần người dẫn đường.',
        '– Quay lại chỗ có thứ đó sao? Cô muốn chết à! Thích chết thảm thì cứ việc, nhưng đi một mình nhé!',
        '– Thật ra tôi cũng biết đôi chút nghi thức huyền bí, chắc là lo được – Thám tử nói. – Với lại, như lời ông kể thì nó đã ngửi thấy hơi ông rồi. Muốn gỡ lời nguyền, chỉ có cách trị tận gốc.',
        'Người bán hàng nghe vậy mới chịu dẫn đi, sau khi bắt cô thề không để ông gặp chuyện gì.'
      ] },
      { h: 'Hang ổ dưới cống', p: [
        'Dưới ấy đã có người, mà không phải người lương thiện. Thám tử còn đang tự hỏi một băng đảng làm gì ở chỗ này thì người bán hàng đã chỉ tay vào kẻ xấu số bị bóng ma giết.',
        '– Ông dám dắt người ngoài xuống đây à!? – tay trùm nổi giận. – Lại còn là thám tử… Đồ ngu, bọn này mất mấy tuần mới giữ được chỗ ẩn náu này đấy!',
        'Rồi hắn quay sang Thám tử.',
        '– Cô muốn gì, hả? Định báo cảnh sát sao? Nghe đây, người của bọn này có ngoẻo thì bọn này tự lo. Còn chõ mũi vào chuyện không phải của mình thì chôn cô chung với hắn luôn!',
        '– Tôi chỉ nhận việc về Bóng ma dưới cống. Các anh buôn lậu thứ gì dưới này, tôi không quan tâm.',
        '– Thám tử mà kiêm cả thầy trừ tà cơ à? – tay trùm hừ một tiếng.',
        'Nhưng một gã đàn em nhát gan xin hắn cứ để cô xem.',
        '– Lỡ cái xác dính lời nguyền thì sao, sếp? Em không đụng vào đâu, chịu thôi…',
        'Gã đàn em trung thành cũng nói đỡ.',
        '– Sếp, thầy tu thì chẳng thèm tiếp bọn mình, mà gọi Sở Cảnh sát với hiệp sĩ sao được! Giờ chỉ còn trông vào Thám tử thôi.',
        'Không trừ được con ma, gã nói, thì chẳng còn mối nào dám xuống đây xem hàng.',
        'Lý lẽ sau cùng xem ra có sức nặng. Tay trùm gật đầu, với điều kiện cô chỉ được làm mấy trò cúng bái của mình, và hai gã đàn em phải canh chừng cô.',
        'Dùng cống ngầm làm kho giấu hàng lậu, kể cũng là một ý hay. Thám tử ghi nhớ đường đi lối lại. Việc báo cho Sở Cảnh sát thì để sau, trước hết phải xem thi thể đã.'
      ] },
      { h: 'Cái xác trong thùng hàng', p: [
        'Người chết là Simon, một tên trong băng. Anh ta chết đứng, kẹt trong một thùng hàng. <span class="clue" data-clue="crate">Thùng ấy không cài được từ bên trong</span>, vậy mà phải hai người đàn ông cùng gồng sức mới cạy ra nổi. Lúc cửa bật mở, tay Simon còn nắm chặt tay nắm phía trong, như cố tình nhốt mình lại.',
        'Quần áo anh ta ướt sũng, da nhăn nheo <span class="clue" data-clue="body">như ngâm nước lâu</span>. Quanh mũi miệng bám <span class="clue" data-clue="foam">một lớp bọt trắng li ti</span>, thoáng chút sắc hồng.',
        'Thùng thì đúng là khô ráo như lời người bán hàng. Nhưng mép cửa được quấn kín bằng <span class="clue" data-clue="cloth">những dải vải</span>, dải nào cũng ướt đẫm, còn đáy thùng, vách trong và cả mặt hàng hóa đều in vệt nước. Trong thùng toàn hàng lậu đủ loại, chẳng có gì lạ. Vậy vải quấn quanh cửa để làm gì, để giảm tiếng động chăng?',
        'Trên chồng hàng có một hộp nến để mở. Vài cây còn dựng đứng và <span class="clue" data-clue="candles">rõ ràng đã được thắp</span>. Ai lại đốt nến trong một chiếc thùng đóng kín?',
        'Cả chiếc thùng kín mít, chỉ có <span class="clue" data-clue="hole">một lỗ thủng gần đáy</span>, chắc do bị đánh rơi hay va đập, không to hơn chiếc đồng hồ bỏ túi. Một bên thành còn có khe nứt, vừa đủ cho không khí lọt vào. Thám tử sờ quanh khe và thấy <span class="clue" data-clue="residue">một lớp nhầy mờ</span>, dinh dính.',
        'Thùng đặt sát mép nước, ẩm nhưng nằm chắc trên nền đá, không hề xê dịch. Dòng chảy ở đây chẳng khác gì các đoạn cống còn lại. Nước chỉ ngang gối, <span class="clue" data-clue="water">mỗi sáng dâng lên một chút</span>, vừa đủ tràn qua bờ.',
        'Ngang gối thì dìm sao được một người đang đứng.'
      ] },
      { h: 'Lời kể của băng đảng', p: [
        'Gã đàn em trung thành tên Harry. Cần gì cứ hỏi, gã bảo, miễn đừng đụng tới hàng.',
        'Hôm nay tới lượt Simon đi nhận hàng. Bình thường họ đi theo cặp, nhưng Simon rất được việc, và sếp có lý do riêng nên cử anh ta đi một mình. Tới giờ hẹn mà không thấy Simon đâu, sếp dẫn Luke đi tìm, dặn Harry ở lại tiếp khách mua. Rồi bỗng Luke la toáng lên. Gã chạy tới giúp một tay, hai người cạy cái thùng ra, và Simon ở trong đó.',
        'Harry chưa tận mắt thấy bóng ma, trước giờ cũng chẳng để tâm tới lời đồn. Giờ thì gã nghĩ chắc phải có thật.',
        '– Simon khỏe nhất cả bọn. Làm gì có ai một mình dìm được anh ta xuống nước, kéo lên rồi nhét vào thùng? Mà anh ta cũng đâu thể tự dưng ướt sũng thế kia được!',
        'Nước dưới này nông lắm, gã nói thêm, sáng nào dâng lên như thủy triều cũng chẳng bao giờ quá đầu gối, đi giày da thường là đủ.',
        'Tới lượt tay trùm. Hắn khen Thám tử sắc sảo, nhanh tay, lại còn có tài trừ tà nữa.',
        '– Anh bình tĩnh thật – cô nhận xét. – Trong khi có một con ma báo oán lởn vởn quanh đây.',
        '– Run rẩy khóc lóc thì ích gì? Tôi từng gặp thứ còn tệ hơn ma quỷ.',
        'Vả lại hắn ham học hơn mấy đứa cục súc làm cho mình, hắn nói, chuyện ma không dọa nổi hắn.',
        '– Nhưng này, Thám tử, trông cô chẳng giống thầy trừ tà. Giống người đang phá một vụ giết người hơn.',
        'Hắn đã cho xem xác rồi, cô đừng hòng soi sổ sách hay đụng vào mấy cái thùng niêm phong. Muốn hỏi gì nữa thì đi mà làm phiền người khác.',
        'Người khác ấy là Luke, gã nhát gan.',
        '– Bọn tôi chỉ muốn kiếm chút tiền, sao lại rơi vào cơn ác mộng này chứ…? Simon trốn vào tận cái thùng sắt mà vẫn bị nó bắt. Con ma mạnh đến thế thì trừ tà cứu được ai?',
        '– Sao anh biết Simon trốn vào thùng?',
        '– Vì thùng chỉ khóa được từ bên ngoài, mà lúc ấy có khóa đâu, nhìn là biết! Vậy mà cái nắp chết tiệt không chịu nhúc nhích. Cả bọn toát mồ hôi mới bẩy lên được một chút, rồi thấy Simon ở trong, chết rồi mà tay vẫn ghì chặt then cửa. Không thấy con quái vật thì sao anh ta sợ đến thế? Tôi với Harry nhìn thấy thì đứng chết trân, chính sếp phải thò tay vào gỡ từng ngón ra.',
        '– Nếu thùng đóng kín, sao các anh lại nghĩ Simon ở trong?',
        '– Sếp nhanh trí lắm. Chính sếp nghĩ ra chuyện xem mấy cái thùng, thấy cái này kẹt cứng nên gọi tôi tới giúp. Tôi cũng không mở nổi, đành gào gọi Harry, dù đáng lẽ gã phải trông khách mua.',
        'Lại là sếp. Thám tử chưa kịp hỏi thêm thì người bán hàng thề mình vừa nghe <span class="clue" data-clue="growls">tiếng gầm</span>. Cô lắng tai, và chỉ nghe tiếng nước chảy.',
        '– Nhưng lúc nãy tôi có nghe mà! Trưa nay, rõ mồn một! – ông cãi.',
        'Lúc ấy ông tới lấy hàng, còn cả bọn đang đi tìm Simon. Tiếng ầm ì trầm đục vọng ra từ sâu trong lòng cống, đường hầm thì chằng chịt, chẳng ai đoán được nó từ đâu tới. Đó là tiếng bóng ma tru, ông nói cấm có sai.',
        'Thám tử thì không chắc ma biết tru, nhưng cô tin là ông đã nghe thấy một thứ gì đó.'
      ] }
    ],
    deduction: {
      intro: 'Nạn nhân có thật sự chết dưới tay Bóng ma dưới cống? Nếu không, anh ta chết vì đâu?',
      steps: [
        { q: 'Simon chết vì đâu?', uses: ['body', 'foam'],
          p: [
            'Người ướt sũng, da ngấm nước, bọt trắng mịn ở mũi và miệng. Chẳng ai cướp mất linh hồn anh ta cả. Đó là những dấu hiệu điển hình của chết đuối.',
            'Nhưng thùng hàng nằm trên mực nước, bên trong lại khô ráo. Chết đuối ở đâu được?'
          ] },
        { q: 'Nước từ đâu vào thùng?', uses: ['cloth'],
          p: [
            'Ở ngay trong thùng. Vệt nước khắp vách cho thấy nó từng ngập tới miệng. Những dải vải quanh cửa ngấm nước rồi nở ra, chèn chặt cánh cửa, nên mới phải hai người cạy.',
            'Vấn đề là làm cách nào đẩy được ngần ấy nước vào trong.'
          ] },
        { q: 'Làm sao nước ngập được chiếc thùng?', uses: ['hole', 'candles', 'water'],
          p: [
            'Không đẩy vào được thì hút vào. Nến cháy trong không gian kín sẽ đốt hết dưỡng khí, khiến áp suất bên trong tụt mạnh. Sáng ra nước cống dâng, vừa đủ ngập lỗ thủng dưới đáy, và cứ thế bị hút lên, tràn ngập thùng.',
            'Vậy sao lúc mở ra, thùng lại khô?'
          ] },
        { q: 'Vì sao thùng khô khi được mở ra?', uses: ['residue'],
          p: [
            'Lớp nhầy quanh khe nứt là vết keo. Hung thủ đã dán băng keo cho thùng kín hơi, đợi nạn nhân chết đuối thì bóc đi. Áp suất cân bằng, nước theo lỗ đáy rút hết ra ngoài.',
            'Một người còn tỉnh thì không đứng yên chờ nước dâng, nên Simon đã bị đánh thuốc mê, còn đôi tay ghì cửa chỉ là dàn dựng. Kẻ làm việc này phải thông thuộc hang ổ, đưa thuốc mà không bị ngờ, và phải là người đầu tiên chạy tới chiếc thùng.'
          ] }
      ]
    },
    ending: { h: 'Kẻ đội lốt quái vật', orig: 'Man Posing As Monster', img: 'true',
      line: 'Một vụ giết người ghê rợn dưới cống ngầm, khuất sau những lời đồn thì thầm về con quái vật rình rập.',
      p: [
        'Ai nghĩ ra chuyện đi xem mấy cái thùng? Ai thấy cái này kẹt cứng rồi mới gọi người tới? Câu trả lời nằm sẵn trong lời khen của Luke.',
        'Tay trùm đã lợi dụng nỗi hoảng loạn quanh “Bóng ma dưới cống” để che một vụ giết người. Đàn em tin hắn tuyệt đối, nên hắn đánh thuốc mê được Simon, dựng anh ta đứng thẳng trong thùng rồi thắp nến. Sáng ra nước cống dâng lên, bị hút vào, ngập qua miệng mũi nạn nhân. Sau đó, nhân danh dẫn người đi tìm, hắn quay lại bóc lớp băng keo. Nước lặng lẽ rút về cống, để lại một người chết đuối trên cạn.',
        'Nhưng vì sao hắn lại giết người của mình? Thám tử chưa biết. Mà đứng giữa hang ổ của hắn, một mình, thì cũng chưa phải lúc để hỏi. Cô cần một kế để câu giờ.'
      ] },
    after: [
      { h: 'Chỗ làm phép', p: [
        '– Nhiều năm trước, Silvernia từng có một bóng ma như thế, chỉ khác tên gọi – Thám tử nói với cả bọn. – Sách cũ có ghi một nghi thức trừ được nó. Khổ nỗi hơi của nó đã ám vào tất cả mọi người. Ai cũng phải theo tôi đi thanh tẩy, bằng không lời nguyền sẽ còn mãi.',
        '– Phiền phức thật – tay trùm bảo đàn em. – Dẫn mấy đứa còn lại đi theo Thám tử đi. Tao ở lại canh mấy cái thùng.',
        '– Đừng, sếp! Ở một mình dưới này là tự chuốc họa đấy! – Harry can.',
        '– Hàng để đó nãy giờ có ai trông đâu, sếp. Nó có mọc chân chạy đâu mà! – Luke nói thêm.',
        'Có mất thứ gì, Harry thề sẽ làm gấp đôi để lấy lại, còn lỡ sếp mang con ma về theo thì cả bọn cũng toi. Tay trùm hết đường thoái thác.',
        '– Thôi được. Để xem Thám tử bày ra phép thuật ghê gớm gì nào.',
        'Họ ra khỏi đường cống tối tăm, đi qua những con hẻm ngoằn ngoèo tới chỗ hẹn.',
        '– Ở đây sao? Cô làm phép ở đây à? – Tay trùm nhìn quanh. – Trông có gì ghê gớm đâu…',
        'Cảnh sát mai phục từ bốn phía ập ra, quật ngã và còng tay từng đứa trước khi chúng kịp trở tay.',
        '– Này! Tôi chỉ đùa với Thám tử thôi mà! Bắt tôi vì chuyện đó sao được! – tay trùm kêu.',
        '– Các anh buôn lậu nửa số hàng của khu này mà tưởng Sở Cảnh sát không biết sao? – viên cảnh sát tuần tra đáp. – Chúng tôi theo dõi mấy tuần rồi, chỉ chờ xem các anh giấu hàng ở đâu thôi.',
        'Rồi anh quay sang hỏi Thám tử đang làm gì với đám này.'
      ] },
      { h: 'Lời thú nhận của tay trùm', p: [
        '– Kho hàng các anh tìm nằm dưới cống – Thám tử đáp. – Còn vụ của tôi thì… Hắn đã giết chính đàn em của mình, rồi dựng lên như thể Bóng ma dưới cống gây ra.',
        '– Cô đổ cái chết của Simon cho tôi à!? Thế cô giải thích cái thùng đi! – tay trùm gào lên. – Người phàm nào làm nổi việc ấy!',
        'Cô giải thích chuyện cây nến, rồi dừng lại ở dải băng keo. Muốn đổ cho bóng ma thì phải rút cạn nước trước khi có người tìm thấy xác, nghĩa là phải bóc băng keo ở khe nứt ngay khi có dịp. Mà kẻ chạy tới xem thùng đầu tiên chính là hắn.',
        '– Thế mà gọi là bằng chứng à!? – tay trùm cãi. – Tôi lo cho đống hàng của mình, tất nhiên phải xem mấy cái thùng trước!',
        '– Còn nhiều nữa. Muốn dựng kế ấy, phải đánh thuốc cho nạn nhân bất tỉnh rồi đặt anh ta đứng trong thùng. Simon chỉ chịu uống ly rượu do người mình tin tuyệt đối đưa cho, chẳng hạn như sếp của anh ta. Hơn nữa, muốn hiểu chuyện áp suất thì phải có học, mà cả băng chỉ mình anh như thế.',
        'Và còn một điều quyết định. Từ lúc tìm thấy xác tới giờ, hắn chưa được ở một mình giây nào. Dải băng keo vừa bóc hẳn vẫn còn trên người hắn. Mà có nhét nó vào cái thùng gần đó thì trên đấy cũng chỉ có dấu tay của hắn thôi, điều ấy hắn biết rõ hơn ai hết.',
        'Tay trùm thôi cười.',
        '– Hừ… Tôi đúng là thằng ngu mới để cô nhúng mũi vào. Nực cười thật… Rốt cuộc lại chính Simon hạ tôi! Đúng nó chứ không phải ai khác!',
        '– Sao lại giết người giỏi nhất của mình? Vì anh ta biết bí mật của anh à?',
        'Thám tử đoán chuyện này liên quan tới thứ thuốc đã đánh mê Simon. Tay trùm chẳng buồn chối nữa.',
        '– Simon bắt gặp tôi giấu ma túy trong đống hàng ăn cắp. Nó không chịu ngậm miệng, nên tôi hết cách.',
        'Viên cảnh sát khinh bỉ ra mặt, sai người giải hắn về Sở.',
        'Riêng đoạn áp suất thì anh chẳng hiểu gì, nên Thám tử phải kể lại từ đầu, từ lời đồn bóng ma tới mưu kế của tay trùm. Anh nói ở Sở người ta bàn chuyện ấy mấy tuần nay rồi. Lính mới sợ tới mức không dám xuống cống tuần tra, người thì thiếu, nên mãi chưa tìm ra kho hàng.',
        '– Mà cô bịa ra một “chỗ làm phép” để lùa cả bọn vào tay chúng tôi, ý ấy hay quá!',
        '– Có gì đâu – Thám tử đáp. – Tôi chỉ để nỗi sợ và lương tâm cắn rứt của chúng làm thay phần mình.',
        'Anh bảo cô đừng khiêm tốn, tiền thưởng sẽ được chuyển ngay. Chỉ còn một điều anh băn khoăn. Vụ này phá rồi, người ta vẫn sẽ thề là có quái vật dưới cống.',
        '– Sao chuyện Bóng ma dưới cống lại lan nhanh đến thế nhỉ? Hay là có kẻ cố tình đổ thêm dầu vào lửa?'
      ] }
    ],
    alt: { h: 'Bóng ma dưới cống', orig: 'Gutter Wraith', img: 'alt', p: [
      'Nếu chọn <span class="clue">Tiếng gầm quái dị</span> và <span class="clue">Thùng hàng đóng kín</span>, thì Bóng ma dưới cống không phải chuyện kể trong quán rượu. Đang một mình đi nhận hàng, Simon chạm trán con quái vật, cuống cuồng trốn vào thùng và dồn hết sức giữ chặt cửa. Nhưng nó đi xuyên qua lớp thùng chắc chắn, chỉ để lại một cái xác lạnh bị rút cạn linh hồn.',
      'Nghe Thám tử tuyên bố như vậy, người bán hàng ngơ ngác, vì ông tưởng cô tới trừ tà chứ đâu phải tuyên bố.',
      '– Hứa đuổi quỷ mà giờ lại đi giảng đạo! – tay trùm nổi khùng. – Cô định giỡn mặt tôi à!?',
      '– Cứ bình tĩnh – Thám tử bảo. – Tôi đã hứa thì sẽ theo chuyện này tới cùng. Loại ma này luôn có thói quen riêng. Nó gầm từ sâu trong lòng cống, nhờ thế mà lần ra được ổ của nó. Tôi sẽ ở lại đây để dò theo.',
      'Nghe nói nó còn quay lại, người bán hàng bỏ chạy mất.',
      '– Chuyện cổ tích hay đấy, Thám tử, nhưng cô chưa hiểu cách làm ăn ở dưới này rồi – tay trùm nói. – Nào! Bắt lấy cô ta, anh em!',
      'Chỉ một loáng sau, cả ba gã đã nằm đo ván.',
      'Cô còn đang tính xem nên xử trí bọn này thế nào thì trong đường hầm vang lên tiếng giày dồn dập. Một toán cảnh sát kéo tới, còng tay cả ba rồi kiểm đếm mấy thùng hàng lậu. Họ theo dõi băng này mấy tuần mà không lần ra chỗ bán hàng, cho tới vừa rồi, khi thấy một gã lấm lét chui lên từ nắp cống. Còng tay lại thì hắn khai ngay mình là khách mua.',
      '– Mà cơn gió nào đưa Thám tử tới chốn bùn lầy này vậy? – một viên cảnh sát hỏi.'
    ] },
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
    cloth: '#1f3427', foil: '#e0d2b0', accent: '#9cbf6e',
    deck: 'Ba cốc espresso, hai phần kem, và một vị khách nổi giận vì được cho thêm.',
    brief: 'Ba cốc Cylinder Espresso, hai phần kem Sweet Repose. Kem và cà phê, một sự kết hợp đơn giản. Vậy vì sao một vị khách lại nổi trận lôi đình khi được cho nhiều hơn số tiền mình trả?',
    story: [
      { h: 'Vị khách khó hiểu', p: [
        'Trước tiệm kem Gelato & Chill ở Felix, trên phố Morgue, một viên cảnh sát đang đứng gãi đầu.',
        '– Lạ thật. Phải tôi thì tôi đã nhảy cẫng lên vì vui rồi! – anh lẩm bẩm. – Sao lại làm ầm lên thế chứ? Ông này kỳ quặc thật…',
        'Thám tử hỏi có chuyện gì sao. Cũng không hẳn, anh đáp, chỉ là có một vị khách khiến họ không tài nào hiểu nổi.',
        'Cô bán kem kể cho Thám tử nghe. Giả sử mình mê kem, vài ngày lại ghé mua một lần, rồi được tiệm quen mặt tặng thêm một phần, thì phải vui chứ? Vậy mà có một ông khách lạ lắm. Thỉnh thoảng ông lại tới, tay cầm ba cốc cà phê, mua hai hộp kem Sweet Repose. Hiếm ai ăn một lúc nhiều đến thế, nên cô nghĩ ông mê đồ ngọt, và lần vừa rồi tặng thêm một phần thật đầy. Ai ngờ <span class="clue" data-clue="angry">ông nổi trận lôi đình</span>.',
        'Viên cảnh sát phải ra mặt mới dàn xếp được. Lúc ấy ông khách đang bốc hỏa, chẳng hỏi han gì được, thành ra càng nghĩ lại càng thấy vô lý. Anh biết lời nhờ này hơi kỳ, nhưng Thám tử giúp cho với, cứ coi như giải trí! Lát nữa anh đi tuần ở ngã tư phía đông, cần gì cứ ra đó tìm.',
        'Không án mạng, không mất trộm, chỉ có một người nổi giận vì được cho thêm kem. Thám tử nhận lời.'
      ] },
      { h: 'Hỏi quanh khu phố', p: [
        'Cô bắt đầu từ chính cô bán kem. Có khách nào khác cũng mua hai hộp Sweet Repose một lần không?',
        '– Hiếm lắm. Ăn chừng ấy một mình thì đau bụng mất, trừ khi chia với ai.',
        'Mà thời tiết này, nếu không có máy Glacies Reactor thì chừng mười lăm phút là kem chảy thành nước. Ngoài ba cốc Cylinder Espresso, cô không thấy ông mang gì khác, tay nào cầm thêm cho nổi. Lúc nổi giận, ông nói rất rõ là đừng bao giờ đổi lượng kem. Cứ đúng phần như mọi khi, không hơn không kém một thìa.',
        '– Tôi chỉ có ý tốt thôi mà…',
        'Ở ngã tư phía đông, viên cảnh sát tả ông khách là người đứng tuổi, tính tình điềm đạm. Suốt thời gian đi tuần ở đây, đây mới là lần thứ hai anh thấy ông nổi nóng. Lần đầu là khi mấy đứa trẻ trong xóm bắt nạt <span class="clue" data-clue="son">con trai ông</span>. Thằng bé hơi chậm, gần mười tuổi rồi mà vẫn còn mút ngón tay. Hai cha con sống ở dãy nhà liền kề phía đông, ngay trên con phố này.',
        'Trước khi tới đó, Thám tử ghé Voicepipe Café, nơi chuyên đựng cà phê trong đồ thủy tinh phòng thí nghiệm. Ginkgo, cô pha chế, cam đoan chúng chưa từng đụng tới hóa chất, cứ uống thoải mái! Hỏi tới vị khách hay mua ba cốc mang đi thì cô nhận ra ngay, vì cô bạn bên Gelato & Chill nhắc ông suốt. Cứ vài hôm ông lại ghé, lần nào cũng <span class="clue" data-clue="purchases">ba cốc Cylinder Espresso</span>, không bao giờ ngồi lại hay gọi món khác.',
        'Còn vì sao cứ phải ba cốc ấy thì Ginkgo chịu. Quán còn món Flask Drip Coffee, cà phê nhỏ giọt đựng trong bình, cũng hạt ấy, rang y như thế, vị giống tới giọt cuối cùng, mà ba cốc thì vừa bằng một bình. Cô còn khuyên ông đổi sang bình cho rẻ, mang đi cũng dễ hơn nhiều. Ông nhất định không nghe, <span class="clue" data-clue="espresso">cứ phải là những chiếc cốc hình ống đong ấy</span>.'
      ] },
      { h: 'Những thứ bị vứt đi', p: [
        'Muốn hiểu một người, đôi khi xem rác của họ còn nhanh hơn hỏi chuyện. Trong đống rác bên dãy nhà liền kề có cốc cà phê hình trụ và hộp kem, hẳn là của ông khách. Cốc khắc rõ vạch đo thể tích. Hai cốc cạn sạch, cốc thứ ba <span class="clue" data-clue="leftover">còn đúng một phần ba</span>.',
        'Hai hộp kem cũng hết nhẵn. Nhưng dưới đáy, lẫn trong phần kem chảy, còn <span class="clue" data-clue="stains">mấy vệt nước nâu</span> ngửi ra mùi cà phê.',
        'Và ông còn vứt cả đống giẻ với vải bố vụn, mảnh nào cũng dính <span class="clue" data-clue="rubbish">những vệt xanh lục thẫm</span>. Thoạt nhìn thì tưởng thuốc nhuộm. Thám tử đưa lên mũi, và mùi nó lại ngọt.'
      ] }
    ],
    deduction: {
      intro: 'Ba cốc cà phê, hai phần kem, một người cha điềm đạm bỗng nổi giận. Ông mua những thứ ấy để làm gì?',
      steps: [
        { q: 'Đơn hàng có gì vô lý?', uses: ['purchases'],
          p: [
            'Nếu để tự mình ăn uống thì đơn hàng này vô lý từ đầu tới cuối. Chừng ấy kem một mình ông không ăn hết, mà để mười lăm phút là chảy.',
            'Vô lý nhất vẫn là mấy cốc cà phê.'
          ] },
        { q: 'Vì sao lại là Cylinder Espresso?', uses: ['espresso'],
          p: [
            'Một bình Flask Drip Coffee vừa rẻ vừa dễ mang, vị lại y hệt. Ông vẫn ôm ba chiếc cốc cồng kềnh, tức là thứ ông cần không phải hương vị.',
            'Thứ duy nhất chiếc cốc có mà cái bình không có là những vạch đo.'
          ] },
        { q: 'Ông cần những chiếc cốc ấy để làm gì?', uses: ['leftover'],
          p: [
            'Ông cần đong. Mỗi lần ông dùng đúng hai cốc và hai phần ba cốc cà phê, một bình thường thì không đong được chính xác như thế.',
            'Khắt khe tới từng vạch, giống người pha chế hơn là người uống. Ông đang pha thứ gì?'
          ] },
        { q: 'Cà phê được dùng vào việc gì?', uses: ['stains', 'rubbish'],
          p: [
            'Trong hộp kem còn vết cà phê, vậy ông đã đổ thẳng espresso vào kem. Màu xanh lục của kem pha với màu nâu của cà phê thành thứ nước xanh lục thẫm, đúng màu trên giẻ và vải bố.',
            'Ông pha không phải để ăn, mà để vẽ. Nhưng màu vẽ thì mua ở đâu cũng có, sao phải nhọc công đến thế?'
          ] },
        { q: 'Sao không dùng màu vẽ bình thường?', uses: ['son'],
          p: [
            'Vì người vẽ là cậu con trai. Cậu bé hay ngậm ngón tay, nên sơn dầu hay màu nước thông thường chẳng mấy chốc sẽ làm cậu ngộ độc.',
            'Một người cha đã tự nghĩ ra thứ màu mà con mình có lỡ nuốt vào cũng không sao.'
          ] },
        { q: 'Vì sao ông nổi giận?', uses: ['angry'],
          p: [
            'Hai hộp kem với đúng hai cốc và hai phần ba cốc cà phê thì ra đúng màu xanh lá rừng mà cậu bé yêu thích. Thêm một muỗng kem, màu sẽ lệch đi.',
            'Với người bán, đó là món quà. Với hai cha con, đó là một bức tranh hỏng.'
          ] }
      ]
    },
    ending: { h: 'Sắc màu hoàn hảo', orig: 'A Perfect Hue', img: 'true',
      line: 'Kem mát lạnh và espresso đậm đặc, lặng lẽ hóa thành một tác phẩm nghệ thuật không ai hay biết.',
      p: [
        'Khi Thám tử quay lại, viên cảnh sát và cô bán kem đã chờ sẵn.',
        '– Ông ấy giận vì màu bị hỏng – cô nói.',
        'Cô bán kem ngẩn ra. Kem thì màu nào chẳng có, nhưng để ăn chứ ai để ý màu, mà thêm một phần thì màu kem có đổi đâu!',
        '– Không phải màu kem, mà là màu ông ấy có được khi trộn kem với cà phê. Ông ấy mua đâu phải để ăn. Ông trộn chúng lên để có màu xanh lục thẫm cho con trai vẽ.',
        'Viên cảnh sát chợt nhớ thằng bé đúng là mê vẽ, anh từng thấy nó ôm giá vẽ đi ngang. Nhưng sao không dùng màu vẽ hẳn hoi? Thám tử nhắc tới tật mút ngón tay. Màu bán ngoài tiệm có thể khiến cậu ngộ độc, còn hai hộp kem với đúng hai cốc và hai phần ba cốc cà phê thì vừa an toàn, vừa ra đúng màu xanh lá rừng cậu thích. Họa sĩ nào cũng có bảng màu ưa thích của mình, cậu bé cũng thế. Mà trẻ như cậu lại rất nhạy cảm, màu chỉ lệch một chút cũng đủ làm cậu khó chịu.',
        'Cô bán kem thở dài. Nuôi một đứa trẻ như thế hẳn vất vả lắm. Từ nay cô sẽ bán cho ông đúng phần, không sai một giọt.',
        'Viên cảnh sát thì nhẹ cả người, vì cuối cùng cũng biết được sự thật.'
      ] },
    alt: { h: 'Khẩu vị khắt khe', orig: 'A Precise Palate', img: 'alt', p: [
      'Nếu chọn <span class="clue">Vết bẩn trong hộp kem</span> và <span class="clue">Vị khách nổi giận</span>, lời giải sẽ dừng ở cái lưỡi. Ông khách đổ Cylinder Espresso vào kem để ăn, và coi hai phần kem với hai cốc và hai phần ba cốc espresso là sự kết hợp lý tưởng. Được cho thêm kem, hương vị tinh tế ấy bị phá hỏng, nên ông nổi giận.',
      '– Ơ… chỉ có thế thôi à? – Cô bán kem lắc đầu. – Uống cà phê trộn với kem, người đâu lạ vậy…',
      'Viên cảnh sát thấy có chỗ nào đó chưa ổn mà không nói ra được. Thôi thì, cô bảo, Silvernia rộng thế này chắc còn khối người khẩu vị lạ hơn. Dù sao cô cũng sẽ không đổi phần kem của ông nữa.'
    ] },
    clues: [
      { k: 'purchases', vn: 'Đơn hàng kỳ lạ', en: 'Particular Purchases', d: 'Cứ vài hôm vị khách lại ghé mua ba cốc Cylinder Espresso mang đi. Ông không bao giờ uống tại quán, và lần nào cũng gọi y như thế.' },
      { k: 'espresso', vn: 'Cylinder Espresso', en: 'Cylinder Espressos', d: 'Ba cốc Cylinder Espresso bằng một bình Flask Drip Coffee cả về lượng lẫn vị. Bình kia rẻ hơn, mang đi cũng dễ hơn nhiều.' },
      { k: 'leftover', vn: 'Cà phê còn thừa', en: 'Leftover Coffee', d: 'Mấy chiếc cốc cà phê vị khách vừa vứt, khắc rõ vạch đo thể tích. Hai cốc đã cạn sạch, cốc thứ ba còn đúng một phần ba.' },
      { k: 'stains', vn: 'Vết bẩn trong hộp kem', en: 'Stains on the Ice Cream Tub', d: 'Hai hộp kem vị khách vừa vứt, vét sạch, chỉ còn vệt kem tan và chút cà phê dưới đáy mỗi hộp.' },
      { k: 'rubbish', vn: 'Rác dính màu xanh lục', en: 'Dark Green Rubbish', d: 'Cạnh đống hộp, ông còn vứt mấy mảnh giẻ và vụn vải bố, dính những vệt xanh lục thẫm và thoảng mùi ngọt rõ rệt.' },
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
    cloth: '#4a1f26', foil: '#e6c7a4', accent: '#c9705a',
    deck: 'Hai cha con cãi nhau một trận, rồi người cha qua đời, trông như một cái chết tự nhiên.',
    brief: 'Một người cha và con trai cãi nhau nảy lửa, rồi người cha đột ngột qua đời. Cái chết trông như một cơn đau tim. Đằng sau nó là sự thật gì?',
    story: [
      { h: 'Lời nhờ vả gấp gáp', p: [
        'Viên cảnh sát hớt hải chặn Thám tử lại ngay giữa phố Morgue, ở Riverside, mừng vì mình không nhìn nhầm người. Cô ghé giúp anh một lát được không? Rồi anh hạ giọng.',
        '– Chuyện này chỉ cô với tôi biết thôi, xin cô đừng nói ra ngoài… Nhà này vừa có người chết.',
        'Chủ nhà là hai cha con, dòng dõi quý tộc làm nghề chế tác Silverium. Sáng nay người con, Albert, tới báo cha mình là ông Ernest đột ngột qua đời. Đau tim, anh ta nói, có lẽ mất từ đêm qua. Mọi thứ đều nghe xuôi tai, và chính vì thế mà viên cảnh sát khó xử. Linh tính mách anh còn có gì đó nên anh chưa muốn khép hồ sơ, nhưng lại không tìm ra bằng chứng nào.',
        '– Khi lý lẽ không giải thích nổi sự việc thì linh tính cũng là một công cụ quan trọng – Thám tử nói.',
        '– Cô lúc nào cũng đúng – anh cười, rồi dẫn cô vào.',
        'Bên trong, Albert đang sốt ruột hỏi cảnh sát tìm ra gì chưa.',
        '– Anh làm nhanh lên được không? Đâu thể cứ để xác cha tôi nằm phơi ra đó mãi… – Nói tới đó, anh ta mới thấy trong nhà có người lạ. – Hả? Khoan đã… Cô là ai?'
      ] },
      { h: 'Hai cha con', p: [
        'Margo, người hầu gái, sẵn lòng giúp. Từ khi bà chủ mất, trong nhà chỉ còn ông Ernest, cậu Albert và cô. Ông Ernest vốn không chịu nổi tiếng ồn của trẻ con, còn cậu Albert thì chưa từng lấy vợ, cũng chẳng muốn có con.',
        '– Ngày nào cũng phải lo cho hai người đàn ông, hẳn mệt lắm nhỉ?',
        '– Không mệt như cô nghĩ đâu… Cả hai luôn rất tử tế với tôi – Margo đáp. Chỉ tiếc là hai cha con chẳng mấy khi hòa thuận, chuyện làm ăn cũng hay bất đồng. Tới đây cô xin lỗi, phận người làm không tiện nói thêm.',
        'Nhưng còn chuyện đêm qua thì phải nói. Khoảng chín giờ, ông Ernest bảo cô gọi Albert vào phòng làm việc. Hai người nói chuyện khá lâu, tới chừng mười giờ thì <span class="clue" data-clue="quarrel">to tiếng với nhau</span>. Hình như có lúc ông đánh con, mà cũng có thể ngược lại… Albert xưa nay chưa từng lớn tiếng với cha như thế, nói gì tới động tay.',
        '– Nhưng cô không loại trừ được chuyện Albert đánh cha mình?',
        'Margo ngập ngừng. Đúng là không. Cô nghe rõ ông Ernest hít mạnh một hơi, như vừa bị đánh bất ngờ. Rồi họ gay gắt thêm mấy câu nữa, và ông đuổi Albert ra ngoài.',
        'Tim ông vốn yếu, mỗi lần giận phải lâu lắm mới nguôi, nên cô để ông một mình cho bình tâm lại. Chừng mười phút sau cô quay lại định dọn phòng. Từ ngoài cửa đã nghe <span class="clue" data-clue="snoring">tiếng ông ngáy</span>, khá to, từng quãng một, kèm những tiếng rên trầm đục. Không muốn đánh thức ông, cô đi ngủ. Sáng nay cô vào dọn phòng thì <span class="clue" data-clue="rigor">người ông đã lạnh và cứng</span>.',
        'Ngáy từng quãng, rên trầm đục. Thám tử nhận xét đó là dấu hiệu của huyết áp cao và bệnh mạch vành. Đúng là thế, Margo gật đầu.',
        'Albert thì chẳng có gì nhiều để kể.',
        '– Giúp điều tra à? Anh cảnh sát kia không tìm ra gì sao? – anh ta mỉa. – Nghe nói là lính mới. Mà lính cũ thì cũng chẳng hơn là bao…',
        'Ông già lên cơn đau tim, thế thôi. Đêm qua chừng mười giờ hai cha con cãi nhau, anh ta bị đuổi ra, và chắc ông còn đau lòng vì chuyện đó nên… mà thôi. Sau đó anh ta không quay lại phòng làm việc, Margo làm chứng được. Hai cha con không hợp nhau, nhưng vẫn là người một nhà. Xin cho anh ta được yên mà chịu tang.',
        'Thám tử để anh ta yên. Viên cảnh sát cho biết hiện trường gần như vẫn nguyên như lúc phát hiện, cô cứ thong thả.'
      ] },
      { h: 'Phòng làm việc', p: [
        'Bên cửa sổ có <span class="clue" data-clue="blood">mấy vết máu</span>. Không nhiều, nhưng rõ ràng là máu bắn. May mà Margo chưa kịp lau.',
        'Đau tim thì lấy đâu ra máu bắn?',
        'Trên bàn, ngay trước mặt người chết, <span class="clue" data-clue="pills">thuốc trợ tim vương vãi</span> như thể ông đã cố tự cứu mình mà không kịp. Đó là nitroglycerin, loại thường dùng cho người bệnh tim. Có điều nếu tim suy vì mất máu do một vết thương thì huyết áp lại tụt xuống, và đây là thứ tuyệt đối không nên uống.',
        'Ống cắm bút nằm ở tận đầu bàn bên kia, muốn lấy thì phải với người ra. Trong đó có <span class="clue" data-clue="opener">một con dao rọc giấy</span> mảnh và sắc, làm riêng, dài chừng hai mươi phân. Gần đấy là một phong bì được rọc gọn bằng lưỡi dao, bên trong là <span class="clue" data-clue="letter">thư của UMI</span>. Họ gọi đó là “đề nghị mua lại”. Xưởng Silverium bán với giá rẻ mạt, toàn bộ thợ phải nghỉ việc, tài sản phải bán hết. Đọc xong, Thám tử hiểu vì sao đêm qua trong phòng này có người to tiếng.',
        'Sau cùng, cô tới bên người chết. Đúng như Margo nói, thi thể đã cứng, vậy là ông mất từ đêm qua. Không có vết bầm hay dấu giằng co, <span class="clue" data-clue="posture">tư thế ngồi thả lỏng</span>, có lẽ tay chân đã tê dại từ trước khi mất ý thức. Tất cả đều khớp với một cơn đau tim.',
        'Rồi cô xem tới lưng. Ở đó có <span class="clue" data-clue="wound">một vết thương</span> nhỏ tới mức gần như không thấy được. Nó sâu mà hầu như không chảy máu, như bị đâm bằng một vật dài, mảnh và sắc.',
        'Linh tính của viên cảnh sát trẻ đã đúng.'
      ] }
    ],
    deduction: {
      intro: 'Nạn nhân có vẻ chết vì một cơn đau tim đột ngột. Nhưng đau tim không để lại máu bên cửa sổ, cũng không để lại lỗ thủng sau lưng.',
      steps: [
        { q: 'Ông Ernest chết vì đâu?', uses: ['wound', 'posture'],
          p: [
            'Ông bị giết, bằng một lưỡi dao mảnh như kim. Vết thương kiểu ấy giết người rất chậm, nên nơi ông nằm lại chưa chắc là nơi ông bị đâm.'
          ] },
        { q: 'Nạn nhân bị đâm ở đâu?', uses: ['blood'],
          p: [
            'Bên cửa sổ. Mấy vết máu nhỏ ấy bắn ra khi hung thủ rút hung khí khỏi lưng ông.',
            'Ông đã quay lưng về phía người này mà không hề cảnh giác. Vậy hung khí hẳn là thứ có sẵn trong phòng, cầm lên cũng chẳng ai thấy lạ.'
          ] },
        { q: 'Hung khí là gì?', uses: ['letter', 'opener'],
          p: [
            'Phong bì được rọc gọn, tức là ông Ernest vừa mới dùng dao rọc giấy. Vậy mà con dao lại nằm tận đầu bàn bên kia, ngoài tầm tay ông.',
            'Hung khí chính là con dao rọc giấy của ông. Dài chừng hai mươi phân, nó vừa đủ lách qua khe sườn từ phía sau và cắt đứt một động mạch chính. Lau sạch xong, có người đã cắm nó trở lại ống bút.'
          ] },
        { q: 'Ai đã ra tay?', uses: ['quarrel', 'snoring', 'rigor'],
          p: [
            'Sau mười giờ không còn ai vào phòng. Nếu thứ Margo nghe qua cánh cửa không phải tiếng ngáy, mà là tiếng một người đang chết dần, thì nhát dao đã xảy ra từ trước đó.',
            'Trước đó, trong phòng chỉ có hai cha con.'
          ] }
      ]
    },
    ending: { h: 'Cái ôm của bọ cạp', orig: 'A Scorpion\'s Embrace', img: 'true',
      line: 'Từng chỉ là một món đồ nhỏ trên bàn viết, giờ lại nằm giữa một câu chuyện u tối và hiểm nghèo…',
      p: [
        'Cái hơi hít mạnh mà Margo nghe được không phải vì một cái tát.',
        'Hai cha con cãi nhau gay gắt vì lời đề nghị của UMI. Trong cơn nóng giận, người con chộp lấy con dao rọc giấy, đâm vào lưng cha, cắt đứt một động mạch lớn. Vết thương bên ngoài quá nhỏ. Người cha không biết mình bị thương nặng đến đâu, còn đủ sức đuổi con ra khỏi phòng.',
        'Rồi ông lịm dần trong đêm, triệu chứng giống hệt một cơn đau tim. Suýt nữa thì chẳng ai biết.',
        'Thám tử khép cửa phòng làm việc lại. Đã đến lúc hỏi chuyện Albert thêm lần nữa.'
      ] },
    after: [
      { h: 'Người thừa kế', p: [
        '– Ông Ernest bị giết – Thám tử nói trước mặt cả nhà. – Người giết ông là Albert.',
        'Albert bảo giờ không phải lúc đùa. Margo cũng không tin, vì ông là cha cậu, sao cậu lại làm thế? Viên cảnh sát thì ngơ ngác, ai cũng biết ông Ernest bị bệnh tim kia mà.',
        '– Nhìn qua thì đúng là giống đau tim… Nhưng đau tim đâu có để lại vết đâm sau lưng.',
        'Vết thương quá nhỏ nên máu gần như không chảy ra ngoài, mà ứ lại quanh tim. Thấy đau y như mọi lần, ông tìm thuốc uống. Khổ nỗi nitroglycerin làm giãn mạch máu, khiến huyết áp tụt hẳn, và ông chết càng nhanh.',
        '– Tôi hiểu rồi… Cô tìm thấy hung khí chưa? – viên cảnh sát hỏi. – Vật nhọn dài cỡ ấy thì khó giấu lắm. Ông Ernest phải nhận ra chứ?',
        '– Không cần giấu. Con dao rọc giấy trong ống bút ở phòng làm việc khớp hoàn toàn với vết thương trên lưng ông ấy.',
        'Đâm xong, hung thủ rút ra thật nhanh, lau sạch rồi cắm về chỗ cũ. Có lẽ lúc ấy nạn nhân còn chưa biết cơn đau từ đâu tới, nói gì tới để ý hung thủ làm gì.',
        'Tới đó Albert lên tiếng.',
        '– Tôi đâm cha từ sau lưng. Ông đẩy tôi ra rồi đi tìm thuốc tim trong ngăn bàn, nên không thấy tôi cắm trả con dao rọc giấy.',
        'Margo sững sờ. Cậu nói gì vậy? Thám tử thì cảm ơn anh ta, vì đó đúng là điều cô còn thắc mắc.',
        'Nhưng Margo thề mình có nghe tiếng ngáy, lúc ấy ông chủ hẳn còn sống. Đúng là còn sống, Thám tử nói. Chỉ có điều ngáy từng quãng và rên trầm như thế là dấu hiệu tim đang suy, và ông đã kề cái chết.',
        '– Vậy giá mà tôi không chần chừ… giá mà tôi bước vào phòng như đã định…',
        '– Không. Cô không cứu được ông ấy đâu. Khi cô tới thì đã quá muộn rồi.',
        'Rồi Thám tử quay sang Albert, hỏi mình có bỏ sót điều gì không. Không sót gì cả. Vậy chỉ còn một câu: vì sao?',
        '– Hẳn Thám tử đã thấy thư của UMI – Albert nói.',
        'Cha anh ta định bán xưởng cho lũ đỉa mới phất ấy với giá rẻ mạt. Thế là hết nghề gia truyền. Kỹ thuật truyền qua bao đời sẽ bị máy móc thay thế, còn thợ trong xưởng lần lượt mất kế sinh nhai. Cha già yếu, tim lại bệnh, không muốn đấu nữa thì anh ta hiểu, nhưng sao có thể vứt bỏ những gì tổ tiên gây dựng cho lũ ký sinh ấy?',
        '– Tôi là người thừa kế của ông. Bảo vệ gia nghiệp là bổn phận của tôi, dù có phải…',
        '– Không còn nữa – Thám tử cắt lời. – Anh đã mất quyền thừa kế từ lúc giết cha mình.',
        'Viên cảnh sát cảm ơn cô và đưa anh ta về Sở.'
      ] }
    ],
    alt: { h: 'Trái đắng của cơn giận', orig: 'The Fruits of Wrath', img: 'alt', p: [
      'Nếu chọn <span class="clue">Thuốc vương trên bàn</span> và <span class="clue">Tư thế thả lỏng</span>, thì cái chết của ông Ernest chẳng có gì mờ ám. Ông lên cơn đau tim sau trận cãi vã, cố lấy thuốc nhưng tay chân tê dại, làm đổ lọ rồi mất ý thức. Tiếng “ngáy” Margo nghe thấy là những hơi thở sau chót. Không ai có lỗi cả.',
      '– Suy luận tuyệt vời – Albert khen. – Tôi rất tiếc vì Thám tử mất nhiều thời gian như vậy cho chuyện không đâu. Bi kịch này… thật sự quá đột ngột.',
      'Viên cảnh sát thì vẫn thấy vài chi tiết chưa ổn, và gợi ý cô thử nghĩ lại về mấy bằng chứng. Nghe vậy Albert nổi cáu, bảo anh ta đã kiên nhẫn với tay cảnh sát này lắm rồi! Nể mặt Thám tử, anh ta cho thêm một cơ hội cuối, nhưng đừng mơ được mời ở lại ăn tối.'
    ] },
    clues: [
      { k: 'wound', vn: 'Vết thương sau lưng', en: 'Wound on the Deceased\'s Back', d: 'Trên lưng ông có một vết thương gần như không thấy được. Vết thương sâu mà hầu như không chảy máu, như bị đâm bằng một vật dài, mảnh và sắc.' },
      { k: 'posture', vn: 'Tư thế thả lỏng', en: 'Deceased\'s Relaxed Posture', d: 'Người chết được tìm thấy trong tư thế thả lỏng, không có dấu giằng co. Có lẽ ông đã không cử động nổi từ trước khi mất ý thức.' },
      { k: 'pills', vn: 'Thuốc vương trên bàn', en: 'Spilt Pills on the Desk', d: 'Thuốc trợ tim vương vãi trên bàn trước mặt người chết, như thể ông đã cố tự cứu mà không thành.' },
      { k: 'blood', vn: 'Vệt máu bên cửa sổ', en: 'Faint Blood Spatter by the Window', d: 'Những vết máu li ti cạnh cửa sổ phòng làm việc, có dạng máu bắn.' },
      { k: 'letter', vn: 'Thư của UMI', en: 'UMI Letter', d: 'Một bản “đề nghị mua lại” của UMI, điều khoản nhục nhã. Phong bì được rọc gọn bằng lưỡi dao.' },
      { k: 'opener', vn: 'Dao rọc giấy mảnh', en: 'Slender Letter Opener', d: 'Một con dao rọc giấy mảnh và sắc, dài chừng hai mươi phân. Đủ để đâm từ sau lưng xuyên tới ngực nạn nhân, gây vết thương chí mạng.' },
      { k: 'quarrel', vn: 'Albert cãi nhau với người chết', en: 'Albert\'s Quarrel with the Deceased', d: 'Đêm qua Albert cãi nhau dữ dội với người chết trong phòng làm việc, có vẻ đã tới mức xô xát.' },
      { k: 'snoring', vn: 'Tiếng ngáy đêm qua', en: 'The Deceased\'s Snoring', d: 'Sau trận cãi vã, ông Ernest nhanh chóng ngủ say, ngáy những tiếng nghe rất lạ.' },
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
    cloth: '#332e1e', foil: '#e5d9b0', accent: '#c2a45a',
    deck: 'Một đêm đánh cờ, hai người bạn già, và một tài liệu “quan trọng” không cánh mà bay.',
    brief: 'Sau một đêm đánh cờ, hai người bạn già trở mặt. Một người bị tố là gian giảo, người kia bị bảo là lẩm cẩm đa nghi. Đây là một vụ trộm tính toán kỹ, hay chỉ là một màn hài kịch vô lý?',
    story: [
      { h: 'Hai người bạn cờ', p: [
        'Giữa phố Morgue, ở Riverside, hai ông già đang túm áo nhau.',
        '– Ông làm ầm đủ chưa? – ông Barnet gắt. – Tôi chẳng lấy thứ gì của ông hết. Để tôi yên!',
        '– Hà! Đồ cáo già, đừng hòng chạy! – ông Eckhart túm chặt không buông. – Cứu với! Có ai giúp tôi bắt tên trộm bỉ ổi này không!',
        '– Buông ra ngay! Không thả thì tôi buộc phải cho ông một trận nhớ đời!',
        'Thám tử tới hỏi hai ông có chuyện gì, và bị Eckhart nhại lại luôn.',
        '– “Xin lỗi, hai ông có chuyện gì vậy?” Hừ! Mở mắt ra mà xem! Thanh niên bây giờ cái gì cũng đòi bưng tận miệng! Tôi đang cố bắt một tên tội phạm nguy hiểm mà cô cứ đứng trơ ra đó!',
        '– Ông không nhận ra cô ấy à, đồ mọi rợ ngu ngốc? – Barnet kêu lên. – Đây là vị thám tử lừng danh đấy!',
        'Rồi ông xin lỗi Thám tử vì để cô phải chứng kiến cảnh này. Nói ra thì đau lòng, nhưng Eckhart là… bạn lâu năm của ông, và chuyện giữa hai người, họ tự giải quyết được.',
        '– Hắn lấy trộm của tôi mà còn không chịu nhận! Xin Thám tử giúp tôi đưa tên này ra trước pháp luật!',
        'Ông Barnet thở dài.',
        '– Tuyệt thật… Ông đã không chịu thôi thì tôi cũng đành nhờ cô ấy như thế. Thám tử, xin cô chứng minh tôi vô tội, và giải thích đầu đuôi cho ông bạn quá đỗi sáng suốt này của tôi.',
        'Thế là Thám tử có hai thân chủ trong cùng một vụ, bên nguyên và bên bị.'
      ] },
      { h: 'Đêm đánh cờ', p: [
        'Thám tử hỏi vụ trộm xảy ra lúc nào.',
        '– Lúc nào ấy à? Hừm, lúc nào nhỉ… Đêm qua! Tài liệu quan trọng của tôi biến mất đêm qua!',
        '– Chắc ông lại quên mình để đâu rồi – Barnet nói. – Y như cái ví hồi trước, ông còn đổ cho Minnie là “kẻ móc túi xấu xa”.',
        '– Im đi! Nghi phạm không được lên tiếng!',
        'Đêm qua ông Eckhart hẹn Barnet tới đánh cờ. Ông khoe mình bất bại, và Barnet mỉa lại rằng vâng, nhà vô địch lừng danh thế giới. Vậy mà đêm qua Barnet ăn may thắng liền ba ván, nên ông chắc mẩm hắn chơi gian.',
        '– Thật không chịu nổi ông. Bất bại hay không thì tôi không biết, chứ đánh cờ mà cứ chốc chốc ông lại quên mất tới lượt ai!',
        'Theo lời ông Eckhart, đúng lúc ông nghiền ngẫm một nước đi tuyệt diệu thì con cáo già ấy đứng dậy bỏ bàn cờ. Hẳn hắn trộm tài liệu chính lúc ấy!',
        '– Nước đi hiển nhiên ra đấy mà ông nghĩ lâu tới mức tôi tê cả mông, phải đứng dậy cho nó tỉnh lại! – Barnet cãi. – Vả lại tới hôm nay tôi mới nghe nói có “tài liệu mật”. Không biết nó tồn tại thì tôi trộm kiểu gì!?',
        '– Hà! Nói cho ông biết thì còn gì là “mật” nữa!',
        'Thám tử xin hai ông bình tĩnh. Ít ra cũng có một điều cả hai cùng công nhận: trong lúc ông Eckhart tập trung vào bàn cờ, <span class="clue" data-clue="left">ông Barnet đã đứng dậy</span> đi quanh phòng.',
        'Eckhart nhớ ra thêm rằng sau đó ông đã lục người Barnet từ đầu tới chân mà <span class="clue" data-clue="nodoc">không thấy gì</span>. Cửa sổ không bị cạy, chìa khóa vẫn trong túi áo khoác, nghĩa là không có ai khác vào.',
        '– Vậy tức là tên gian manh này đã giấu tài liệu ngay trong nhà tôi!',
        '– Trời đất ơi – Barnet kêu. – Tôi để cho ông lục là để khỏi phải nghe mấy chuyện nhảm này. Ông có tìm thấy gì đâu. Còn lại toàn là ông tưởng tượng ra cả!',
        'Thám tử xin hỏi một câu cuối, rằng tài liệu ấy trông thế nào. Barnet chịu, ông có biết gì về nó đâu. Eckhart thì nhớ, đó là giấy tờ chính thức của chính phủ, mặt sau ông viết một điều hệ trọng.',
        '– Tôi không nhớ chính xác là gì, nhưng mà… Không, thật ra tôi nhớ, có điều tôi không nói cho cô được! Nó hệ trọng lắm!',
        '– “Một điều hệ trọng” – Barnet nhại. – Thư tình của nữ hoàng chắc?',
        '– Im đi! Phép lịch sự của ông để đâu rồi!?',
        'Bị ngắt lời, Eckhart phải nghĩ lại xem mình nói tới đâu, rồi sực nhớ ra <span class="clue" data-clue="rosin">mùi nhựa thông</span>. Vậy là phong bì được dán bằng hỗn hợp nhựa thông và sáp ong, Thám tử đoán. Một ông già không nhớ mình viết gì, nhưng lại nhớ nó có mùi gì.'
      ] },
      { h: 'Phòng làm việc', p: [
        'Trong phòng làm việc có một chiếc tủ cổ nặng trịch. Ngăn kéo dán nhãn “Tài liệu quan trọng” <span class="clue" data-clue="lock">vẫn nguyên vẹn</span>, ổ khóa không có dấu bị cạy. Cửa ra vào và cửa sổ cũng thế. Không ai khác đã vào đây cả.',
        '<span class="clue" data-clue="key">Chìa khóa ngăn kéo</span> thì vẫn nằm yên trong túi áo khoác của ông Eckhart. Túi dày, lại có nắp. Muốn móc chìa mà ông không hay thì gần như không thể, chưa kể còn phải trả lại.',
        'Gần tủ là một lọ trông như thuốc bổ cho đầu óc, nhãn ghi “Mariani Brain Booster”. Thám tử biết thứ này. <span class="clue" data-clue="booster">Bên trong có chất gây nghiện và hóa chất độc hại</span>, và xem ra ông Eckhart uống nó đều đặn. Bộ đồ trà cũng <span class="clue" data-clue="teaware">vừa được dùng</span>, chắc ông quên rửa và cất đi.',
        'Rồi cô mở một cuốn sách cũ sờn. Kẹp giữa các trang là một tờ giấy chính phủ hẳn hoi, chỉ có điều trông giống… một tờ hóa đơn quá hạn? Giấy nhàu, dính vệt trà, và <span class="clue" data-clue="pine">thơm mùi nhựa thông</span> không lẫn đi đâu được.',
        'Mặt sau có một dãy chữ và số: 1. P-K4 P-K4 2. N-KB3 N-QB3 3. B-QN5 P-QR3 4. B-QR4… Mật mã chăng? Không, đây là cờ vua, khai cuộc Ruy López. Có điều <span class="clue" data-clue="moves">vẫn mấy nước đi ấy</span> được chép đi chép lại bằng nhiều màu mực, chẳng giúp ích gì cho một ván cờ thật.',
        'Thám tử nhìn những hàng chữ lặp lại ấy khá lâu. Mỗi màu mực là một lần có người ngồi xuống viết lại từ đầu, vì không nhớ mình đã viết rồi.'
      ] }
    ],
    deduction: {
      intro: 'Ông Eckhart chắc chắn mình bị mất trộm. Việc đầu tiên là xem ông có mất gì không đã.',
      steps: [
        { q: 'Tài liệu có thật sự bị lấy đi?', uses: ['lock', 'nodoc'],
          p: [
            'Ông Barnet bị lục khắp người mà không có gì. Cũng không có dấu vết ai khác ra vào.',
            'Nếu vậy tài liệu chưa hề ra khỏi căn phòng. Nó vẫn ở đâu đó trong này.'
          ] },
        { q: 'Tài liệu đang nằm ở đâu?', uses: ['rosin', 'pine'],
          p: [
            'Giấy tờ chính phủ, mặt sau có chữ viết tay, mùi nhựa thông. Lời ông Eckhart tả khớp từng điểm với tờ giấy kẹp trong cuốn sách cũ.',
            '“Tài liệu quan trọng” chưa từng bị lấy đi. Vậy lời tố cáo ông Barnet còn đứng vững không?'
          ] },
        { q: 'Ông Barnet có thể là kẻ trộm?', uses: ['left', 'key'],
          p: [
            'Muốn chuyển được tờ giấy từ ngăn kéo sang cuốn sách, ông Barnet phải móc chìa từ cái túi có nắp, mở ngăn kéo, rồi nhét chìa trả lại, tất cả trong lúc đi lại cho đỡ tê mông. Không kẻ móc túi nào làm nổi.',
            'Kẻ trộm không phải ông Barnet. Vậy câu chuyện của ông Eckhart đáng tin được bao nhiêu?'
          ] },
        { q: 'Lời kể của ông Eckhart đáng tin đến đâu?', uses: ['moves', 'booster'],
          p: [
            'Những nước đi chép đi chép lại là của một người trí nhớ đang mất dần. “Mariani Brain Booster” lại đầy chất gây nghiện, hóa chất độc hại và kim loại nặng, dùng lâu sẽ hại não, khiến người ta dễ cáu bẳn.',
            'Không ai khác vào phòng. Hoặc thủ phạm là chính ông Eckhart, hoặc ngay từ đầu chẳng có vụ trộm nào. Đến lúc nói chuyện với ông.'
          ] }
      ]
    },
    ending: { h: 'Một trò hề chóng quên', orig: 'A Wholly Forgettable Farce', img: 'true',
      line: 'Hóa ra chưa từng có tên gián điệp tính toán nào. Thủ phạm thật sự khiến bản ghi lý thuyết biến mất là một mớ ký ức nhầm lẫn đến nực cười…',
      p: [
        'Chẳng có gián điệp nào cả, cũng chẳng có âm mưu nào. Thứ “tài liệu quan trọng” mà ông lão nâng niu chỉ là vài nước cờ do chính ông ghi lại. Càng cất giấu kỹ, ông càng quên thêm nhiều chi tiết.',
        'Ông đã tự tay giấu nó đi, quên mất mình giấu, rồi quay sang người bạn lâu năm nhất và gọi bạn là kẻ trộm. Bắt được thủ phạm trong vụ này thì dễ. Nói cho ông nghe mới khó.'
      ] },
    after: [
      { h: 'Hai ông bạn già', p: [
        '– Thế nào, Thám tử, tới lúc gọi cảnh sát bắt tên khốn này chưa? – ông Eckhart nóng ruột hỏi.',
        '– Để tôi giải thích. Ông Barnet không hề trộm “tài liệu quan trọng” của ông. Có vẻ mọi chuyện chỉ là hiểu lầm.',
        'Barnet đắc ý, bảo thám tử thứ thiệt là phải thế. Còn Eckhart thì ngơ ngác, vì đêm qua trong phòng chỉ có hai người.',
        '– Chẳng lẽ cô bảo tôi tự trộm tài liệu của mình? Xin đừng đùa với tôi, Thám tử. Tôi chỉ là một ông già tội nghiệp…',
        'Thám tử đưa mấy trang giấy ra, hỏi đây có phải “tài liệu quan trọng” không, biết đâu trong đó giấu thông tin gì đặc biệt. Eckhart nhận đúng là nó. Chẳng có gì đặc biệt, chỉ là lý thuyết cờ, nhưng với ông thì rất quan trọng.',
        '– Không có gì đặc biệt? Thế thì tôi trộm nó làm gì!? – Barnet kêu lên.',
        'Thám tử đoán Eckhart sợ bạn mình chép được rồi chiếm lợi thế trên bàn cờ, nên mới cứ gọi nó là “tài liệu quan trọng”.',
        '– Cái tính đa nghi vặt vãnh ấy thì đúng là của hắn rồi – Barnet lầm bầm.',
        'Eckhart thấy cũng có lý, và bắt đầu nhớ ra. Đêm qua trước khi Barnet tới, hình như ông có lấy mấy trang ấy khỏi ngăn kéo đem giấu chỗ khác.',
        '– Ông giấu nó vào một cuốn sách cũ – Thám tử tiếp lời. – Có lẽ lúc ấy ông còn làm đổ trà lên.',
        '– Cái đó… chắc là tôi cố ý. Để tôi nghĩ đã… Phải rồi… Tôi đổ trà cho nó trông cũ đi. Như thế ai cũng tưởng là giấy cũ bỏ đi, chẳng thèm để mắt.',
        'Tiếc rằng mấy trang ghi chép ấy chẳng có giá trị tham khảo, cô nói, ông Barnet có đọc cũng không lợi thêm gì. Nghe tới đó, Eckhart nổi giận.',
        '– Hừ! Vậy là lỗi của tôi chứ gì? Cô nghĩ tôi ngu ngốc, vô dụng, đồ của mình còn không giữ nổi à?',
        '– Tôi đâu có nói thế. Không ai có lỗi cả. Mọi chuyện chỉ là một hiểu lầm đáng tiếc.',
        '– Cả cô cũng thế à? Y như con gái tôi! Đi đâu cũng có người bảo tôi đó chỉ là “một hiểu lầm đáng tiếc”! Đến cả việc thua con cáo già này cũng là lỗi của tôi! Ai cũng xúm lại cười lão già ngốc!',
        'Đến huân chương của ông cũng chẳng ai nể, ông than, càng nói càng tủi.',
        '– Đưa thuốc cho tôi! Đầu tôi sắp nổ tung rồi!',
        '– Đủ rồi! – Barnet can. – Thứ ấy đang đầu độc ông đấy. Để tôi pha trà cho ông.',
        'Rồi ông xin lỗi Thám tử.',
        '– Tính ông ấy là vậy, lát nữa sẽ nguôi. Cô cầm lấy cái này đi. Vứt đi hay giữ làm kỷ niệm thì tùy cô.',
        'Ông dúi lọ thuốc cho cô. Phần thưởng này không giống lắm với những gì cô mong, nhưng cô nhận, vì ông Eckhart nên tránh xa nó thì hơn.',
        '– Đừng bỏ nhiều đường thế, ông định giết tôi à! – bên kia Eckhart vẫn la. – Lúc nào ông cũng tìm cách hại tôi!',
        'Thám tử hỏi ông định tính sao với lời tố cáo của Eckhart. Barnet bảo đừng lo, ngủ một giấc là ông ấy quên hết. Mấy trò của Eckhart chẳng làm ông phiền lòng, thật ra còn vui. Hai người đều già, thành phố này bắt đầu quên họ rồi. Ngày nào cũng như ngày nào, không có ký ức mới đáng giữ, cũng chẳng có niềm vui mới đáng nhớ, mà cả hai thì quên mỗi ngày một nhiều, như thể bị rút cạn từng chút một.',
        '– Nhưng ít ra tôi còn một người bạn chịu nhớ tới mình. Thật lòng, tôi chỉ mong có thế.',
        '– Người bạn ấy vừa tìm cách tống ông vào tù đấy… – Thám tử nhắc.',
        '– Ha! Cô khỏi lo chuyện đó! Tôi mà bị nhốt thì ông ấy biết quát ai? Chẳng lẽ vào nhà dưỡng lão chỉ để mắng y tá!',
        'Rồi ông xin lỗi vì đã làm mất thời giờ của cô, cảm ơn cô đã chứng minh ông vô tội, và biết đâu họ còn gặp lại.'
      ] }
    ],
    alt: { h: 'Bóng tối trên bàn cờ', orig: 'Shadows Over the Chessboard', img: 'alt', p: [
      'Nếu chọn <span class="clue">Ông Barnet rời bàn cờ</span> và <span class="clue">Bộ đồ trà vừa dùng</span>, kẻ trộm sẽ là ông Barnet. Ông đứng dậy khỏi bàn cờ, có đủ thời gian lấy chìa và lục ngăn kéo, còn tài liệu thì dính vệt trà.',
      '– Tuyệt vời. Cuối cùng cũng xong vụ án. Bắt tôi đi, Thám tử! – Ông Barnet nhận tội cái rụp, chỉ xin Thám tử nhắc lại xem mình đã gây án thế nào.',
      '– Đây rõ ràng là một vụ gián điệp cực kỳ nghiêm trọng!',
      'Ông Eckhart hồi trẻ là sĩ quan, cô nói, quen nhận tin quân sự tuyệt mật, nên mấy trang “lý thuyết” này thật ra là mật mã.',
      '– Ờ… thật sự chỉ là nước cờ thôi mà – Eckhart ngập ngừng.',
      '– Tôi hiểu mà, ông Eckhart. Đúng là “chỉ nước cờ thôi”.',
      'Còn ông Barnet, theo cô, là một đại kiện tướng, khai cuộc tài tình tới mức bạn mình phải vắt óc nghĩ rất lâu. Nhân lúc ấy ông móc chìa khóa, mở ngăn kéo lấy tài liệu, rồi trả chìa về chỗ cũ.',
      '– Ha ha! Cô khen quá lời rồi, Thám tử.',
      '– Ông tự hào cái gì chứ!? – Eckhart hậm hực.',
      '– Nhưng ông Barnet sớm nhận ra mang tài liệu ra khỏi phòng là rất khó – cô nói tiếp. – Vì thế ông ấy quyết định ngụy trang nó.',
      '– À, tôi biết! Tôi dùng trà cho nó trông cũ đi, như giấy bỏ chẳng ai để ý. Phải không?',
      '– Đó là lời thú tội à?',
      '– Tôi thì gọi là phỏng đoán thôi. Nói thật, tôi đang vui lắm.',
      '– Không. Ông còn ranh ma hơn thế. Ông tin chất chua trong trà sẽ làm hiện mực vô hình trên tài liệu!',
      'Chẳng hiện ra gì, ông bèn kẹp nó vào cuốn sách cũ, chờ dịp quay lại lấy.',
      '– Xem ra tôi bị cô nhìn thấu cả rồi, Thám tử.',
      'Ông Eckhart cũng khen suy luận xuất thần, chỉ có một chuyện nho nhỏ, nói ra hơi ngượng.',
      '– Cái “tài liệu quan trọng” ấy… thật sự chỉ là lý thuyết khai cuộc thôi. Tôi không muốn Barnet thấy mấy nước cờ tôi dày công chuẩn bị.',
      'Được tưởng là nhân vật quân sự quan trọng thì ông thích lắm, Barnet cũng rất hãnh diện vì được coi là gián điệp hạng nhất, nhưng có lẽ Thám tử đã bỏ sót vài manh mối.',
      '– Cô cứ thong thả – Barnet bảo. – Hai chúng tôi đều già rồi, có việc gì làm đâu.'
    ] },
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
    place: 'Dayfair Way · Khu North Church',
    cloth: '#2b3035', foil: '#d9e2ea', accent: '#8fb3cf',
    deck: 'Ông chủ nhà bị đánh chết, mà lục cả nhà không ra lấy một món hung khí.',
    brief: 'Một thi thể nằm trong căn phòng chẳng có lấy một món hung khí. Những con đường còn lại của ông cứ thế khép dần từng cái một… Nhưng rốt cuộc, thứ gì đã giết ông?',
    story: [
      { h: 'Hai viên cảnh sát', p: [
        'Trước một ngôi nhà ở Dayfair Way, khu North Church, hai viên cảnh sát đang cãi nhau. Một người chắc như đinh đóng cột rằng không còn gì phải nghi ngờ. Người kia thận trọng hơn, cho rằng vẫn còn những khả năng chưa loại trừ được. Thấy Thám tử, người tự tin reo lên:',
        '– Đại thám tử! Chúng tôi cần cô giúp! Có vụ án đây!',
        'Để tôi giải thích thì hơn, người thận trọng nói. Họ đi tuần quanh khu này, gõ cửa nhà này thì cô hầu gái ra mở, trông như vừa ngủ dậy. Cô dẫn họ vào phòng ông chủ, và họ thấy ông đã chết trong một vũng máu. Trong nhà không còn ai khác ở, cũng không có dấu hiệu người ngoài đột nhập.',
        'Nghe đơn giản thế thì sao lại cần tới cô? Viên cảnh sát tự tin thở ra. Họ cũng tưởng thế, cho tới lúc cãi nhau xem ai là hung thủ.',
        '– Trong nhà chỉ cô hầu gái có điều kiện và cơ hội gây án. Dĩ nhiên cô ta là hung thủ – người thận trọng nói.',
        '– Thế hung khí đâu? Không có nó thì sao anh dám chắc như vậy?',
        'Câu hỏi hay. Thám tử bước vào nhà.'
      ] },
      { h: 'Căn phòng gần như trống trơn', p: [
        'Phòng ông chủ ở phía sau. Một người có tiền thuê hầu gái mà sống như trong tu viện, <span class="clue" data-clue="furnishings">đồ đạc chẳng có gì</span> ngoài một cái bàn ọp ẹp, một chiếc giường, một lò sưởi và vài đồ dọn dẹp như khăn lau và chậu gỗ.',
        '<span class="clue" data-clue="corpse">Người chết nằm ngửa</span>, đầu có nhiều vết trầy rách và bầm tím, như bị đánh nhiều lần. Vậy mà cổ áo vẫn ngay ngắn, cổ tay áo phẳng phiu. Ông đã không chống cự.',
        'Trên bệ lò sưởi có <span class="clue" data-clue="fireplace">một vệt máu kéo ngang</span>, nhưng lò thì không có dấu hiệu vừa được đốt. Cửa sổ cài từ bên trong, kính và khung không hề hư hại. Trên bàn có vài chai rượu rỗng, chai nào cũng còn nguyên.',
        'Thám tử nhìn quanh lần nữa để tìm một thứ đủ cứng và đủ nặng. Không có thứ nào cả. Muốn thấy nó, có lẽ cô phải tìm ở chỗ khác.'
      ] },
      { h: 'Cô hầu gái', p: [
        'Phòng cô hầu gái cũng đơn sơ, một chiếc giường và một chậu gỗ, trong chậu có chiếc khăn lau còn ẩm. Lạc lõng giữa những thứ ấy là một máy Glacies Reactor đã dùng, mà dùng vào việc gì thì chưa rõ. Theo <span class="clue" data-clue="list">danh sách mua sắm</span>, ông chủ đã dặn cô mua đồ uống và chiếc máy này.',
        'Bản thân cô thì mắt đỏ ngầu, nhưng thở đều, không có vệt nước mắt, trông khá bình tĩnh. Lòng bàn tay phải <span class="clue" data-clue="palm">hơi sưng đỏ</span>, rõ nhất ở chỗ giữa ngón cái và ngón trỏ.',
        '– Chiếc máy trong phòng cô dùng làm gì vậy?',
        'Dạo này có một quý ông hay tới thăm ông chủ, cô đáp, nên ông sai cô mua đồ uống lạnh để tiếp khách. Cô dùng máy giữ lạnh cho chúng, nhưng chưa quen, cứ bị cóng tay hoài. Vị khách ấy là ai thì cô không rõ, chỉ nghe ông chủ nói là một người làm ăn chung.',
        '– Chẳng phải ông chủ cô đang làm ăn sa sút sao?',
        '– Hầu gái không hỏi tới những chuyện ấy.',
        'Cô cũng không biết ông chết lúc nào. Tối qua vị khách tới, lúc khách về thì ông chủ vẫn khỏe mạnh. Rồi ông ngồi uống một mình, còn cô về phòng, vì ông không thích bị quấy rầy, cần gì thì ông sẽ gọi. Nhà cửa trống hoác thế này, sao còn thuê hầu gái? Cô kể trước kia ông có nhiều đồ lắm, nhưng làm ăn không được nên bán gần hết, dạo này tiền thuê nhà còn chật vật. Ông giữ cô lại, cô nghĩ, chủ yếu là để giữ thể diện.',
        'Cả nhà chỉ có hai người, cô bị nghi là lẽ thường.',
        '– Tôi xin thề với Thám tử, tôi không giết ông ấy! Cảnh sát lục tung cả nhà mà còn chẳng thấy hung khí đâu! Tôi chỉ là hầu gái, tay lại đang đau, sức đâu mà giết người?',
        'Thám tử bảo cô cứ bình tĩnh. Nếu cô vô tội thì sự thật sẽ chứng minh.'
      ] },
      { h: 'Vị khách tối qua', p: [
        'Đúng lúc ấy, viên cảnh sát tự tin hối hả chạy tới. Họ vừa bắt gặp một quý ông lảng vảng gần nhà, ông ta nói mình vừa ghé thăm nạn nhân.',
        'Vị khách thở dài. Nói thật thì ông chủ nhà này gần như đã khánh kiệt, và cô hầu gái là “tài sản” gần như duy nhất còn lại. Ông ta sẵn lòng trả giá cao để ông chủ nhượng cô lại, có tiền thì còn cầm cự được một thời gian.',
        '– Ông ấy chịu một cuộc mua bán như thế sao?',
        '– Trong túi chẳng còn mấy đồng mà chỉ lo giữ thể diện! – ông khách bực dọc.',
        'Lần đầu gặp, trông ông chủ <span class="clue" data-clue="straits">suy sụp hẳn</span>, cứ lẩm bẩm “thà chết còn hơn”. Hôm nay ông ta tới để nghe câu trả lời, và xem ra ông chủ đã thấy không đáng sống nữa. Quý tộc cũ ai cũng vậy, thà chết trong nghèo khó chứ không chịu mất chút danh giá.',
        'Còn tối qua lúc về, ông ta không thấy có gì lạ. Cứ hỏi hàng xóm, họ thấy ông ta ra về trong khi ông chủ vẫn bình thường, còn đóng cửa và khóa trái từ bên trong. Viên cảnh sát thận trọng đã hỏi quanh đây. Cả hàng xóm lẫn người vô gia cư đều xác nhận.',
        'Cửa khóa từ bên trong, và bên trong chỉ có hai người. Một người đã chết. Người kia sắp bị đem bán.'
      ] }
    ],
    deduction: {
      intro: 'Một người chết nằm giữa vũng máu, trong căn phòng không có món hung khí nào. Thứ gì đã kết liễu ông?',
      steps: [
        { q: 'Ông chủ chết vì đâu?', uses: ['corpse'],
          p: [
            'Nhiều cú đánh vào đầu. Điều ấy thì nhìn là thấy.',
            'Nhưng cửa sổ còn nguyên, không dấu đột nhập, mà lục khắp nhà cũng không ra hung khí. Vậy hung thủ đã dùng gì?'
          ] },
        { q: 'Hung khí từ đâu ra?', uses: ['list', 'furnishings'],
          p: [
            'Người ta không tìm thấy hung khí, có lẽ vì họ đã nhìn thấy nó mà không nhận ra. Hung thủ ở trong nhà thì dùng đồ có sẵn trong nhà, mà ở đây chỉ có khăn lau, chậu gỗ, và một chiếc máy làm lạnh.',
            'Nhúng ướt một chiếc khăn lau rồi đông cứng nó bằng Glacies Reactor, thế là có ngay một thứ đủ cứng để giết người.'
          ] },
        { q: 'Manh mối nào chứng minh?', uses: ['palm'],
          p: [
            'Bàn tay sưng đỏ. Cô hầu gái không nói dối khi bảo đó là do chiếc máy. Nhưng cóng vì dùng máy chưa quen thì không tập trung ở đúng chỗ giữa ngón cái và ngón trỏ.',
            'Đó là chỗ người ta nắm một cán dùi, và cô đã nắm nó rất chặt.'
          ] }
      ]
    },
    ending: { h: 'Từ hư không mà thành', orig: 'Conjured from Nothing', img: 'true',
      line: 'Cô đã thử mọi cách để sống sót, cho tới khi chỉ còn lại con đường tàn nhẫn nhất… Trong tay không có gì, trong cơn tuyệt vọng, cô vẫn làm ra được một món hung khí chết người chỉ từ cái lạnh buốt.',
      p: [
        'Mất sạch tiền bạc, vị quý tộc sa cơ sống lay lắt trong căn nhà xập xệ, gia sản đã hết nhưng thói quen cũ thì vẫn còn. Thứ tài sản duy nhất ông còn lại là… cô hầu gái.',
        'Cô biết mình sắp bị bán đi. Đợi chủ say mềm, cô dùng Glacies Reactor đông cứng một chiếc khăn lau ướt rồi đánh ông tới chết. Xong việc, cô quệt máu ông lên bệ lò sưởi, dựng hiện trường như một vụ tự sát lúc say rượu, còn món hung khí thì để cho nó tan ra.',
        'Chiếc khăn lau vẫn còn đó, trong chậu gỗ, ẩm và mềm như mọi chiếc khăn khác.'
      ] },
    after: [
      { h: 'Lối thoát duy nhất', p: [
        '– Tối qua khách vừa về, ông chủ đã khóa trái cửa – Thám tử nói. – Cửa ra vào lẫn cửa sổ đều đóng, không ai vào thêm. Người giết ông chỉ có thể ở trong nhà này.',
        '– … Nhưng thưa Thám tử, ở đây làm gì có thứ gì giết được ông ấy! – cô hầu gái cãi.',
        '– Điều đó chỉ đúng một phần. Giờ nó đã biến mất, nhưng hung khí đúng là từng ở trong nhà này.',
        'Ghép chiếc máy Glacies Reactor với một chiếc khăn lau ướt là có ngay một cây dùi cui, xong việc chỉ cần để băng tan. Mà người làm được chuyện đó chỉ có cô.',
        '– Tôi nói đúng mà! – viên cảnh sát thận trọng reo lên. Người kia thì nhắc vẫn cần bằng chứng, vì giờ họ chỉ có một cái khăn bình thường.',
        'Bằng chứng là bàn tay cô. Cóng tay vì dùng máy chưa quen thì thường bị cả một mảng rộng, không chỉ ở chỗ giữa ngón cái và ngón trỏ. Còn vết máu trên bệ lò sưởi là do cô bôi lên. Nếu ông tự đập đầu vào bệ lò, máu phải bắn khắp phòng, chứ không quệt thành một đường.',
        'Cô hầu gái không cãi nữa.',
        '– … Một đứa hầu gái không xu dính túi thì trốn đi đâu? – cô nói khẽ. – Vừa thấy Thám tử tới, tôi đã biết thế là hết. Cô nói đúng. Tôi đã giết ông chủ.',
        'Thám tử còn một điều muốn hỏi. Chỉ cầm cái khăn đông cứng thì tay không thể nặng tới vậy. Thật ra vì sao?',
        'Cô đáp chắc Thám tử đã thấy nhiều kẻ gây án xong tìm cách chạy trốn, còn cô thì không biết phải làm gì. Nhìn máu chảy ra, cô không biết điều nào tệ hơn, bị bán đi hay thành kẻ giết người. Và trong cơn tuyệt vọng, cô cứ thế siết chặt chiếc khăn…',
        'Hôm qua lúc báo sẽ bán cô, ông chủ vui lắm.',
        '– Tôi không hối hận. Tôi chỉ chọn con đường duy nhất còn lại để cứu mình.',
        'Thám tử bảo phần còn lại hãy để dành nói với cảnh sát. Viên cảnh sát thận trọng cảm ơn cô rối rít, không có cô thì cảnh sát ở đây biết làm sao!',
        'Cô e rằng anh nói đúng, tiếc là vậy.'
      ] }
    ],
    alt: { h: 'Nhặt nhạnh tài tình', orig: 'Ingenious Scavenging', img: 'alt', p: [
      'Nếu chọn <span class="clue">Vệt máu trên lò sưởi</span> và <span class="clue">Cảnh túng quẫn</span>, đây sẽ là một vụ tự sát. Cả đời ông chủ giữ thể diện, giờ lại phải bán cả cô hầu gái để sống qua ngày, mà với ông, như thế còn tệ hơn cái chết.',
      'Không chấp nhận nổi số phận, ông dùng món đồ sang trọng nhất còn lại trong nhà để tự kết liễu mình. Thám tử giải thích rằng vết đập vào vật cứng gần như không khác gì vết do hung khí cùn gây ra. Căn phòng không ai đột nhập, máu lại quệt dọc bệ lò sưởi, ngoài nó ra thì chẳng có thứ gì gây được những vết thương ấy.',
      '– Thấy chưa! Tôi đã nói đúng như thế mà! – Viên cảnh sát tự tin hớn hở, bảo mình cũng nên làm thám tử mới phải.',
      '– Thật sự không còn khả năng nào khác sao? – người thận trọng hỏi.',
      'Vị khách lắc đầu. Bỏ cả mạng sống chỉ để giữ thể diện, ông ta chưa từng thấy chuyện như thế. Cô hầu gái thì cảm ơn Thám tử đã chứng minh mình vô tội, và hứa sẽ không phí hoài sự tự do vừa có được. Vụ án khép lại, nhưng viên cảnh sát thận trọng vẫn muốn xem xét hiện trường thêm một lúc.'
    ] },
    clues: [
      { k: 'corpse', vn: 'Tình trạng thi thể', en: 'State of the Corpse', d: 'Đầu nạn nhân có nhiều vết trầy xước và bầm tím.' },
      { k: 'list', vn: 'Danh sách mua sắm', en: 'Shopping List', d: 'Ông chủ dặn cô hầu gái mua đồ uống và một máy Glacies Reactor.' },
      { k: 'furnishings', vn: 'Đồ đạc sơ sài', en: 'Sparse Furnishings', d: 'Phòng ngủ trống trơn, chỉ có lò sưởi, một cái bàn ọp ẹp, một chiếc giường và vài đồ dọn dẹp như khăn lau và chậu gỗ.' },
      { k: 'fireplace', vn: 'Vệt máu trên lò sưởi', en: 'Stain on the Fireplace', d: 'Một vệt đỏ thẫm quệt ngang trên bệ lò sưởi.' },
      { k: 'straits', vn: 'Cảnh túng quẫn', en: 'Financial Straits', d: 'Đứng trước cảnh khánh kiệt, gần đây ông chủ có những dấu hiệu tuyệt vọng đáng lo, tới mức muốn tìm đến cái chết.' },
      { k: 'palm', vn: 'Lòng bàn tay sưng đỏ', en: 'Condition of the Palm', d: 'Lòng bàn tay cô hầu gái sưng đỏ, rõ nhất ở chỗ giữa ngón cái và ngón trỏ.' }
    ]
  },
  {
    id: 'the-potted-rose',
    code: 2017,
    title: 'Chậu hoa hồng',
    orig: 'The Potted Rose',
    chain: 'Vụ lẻ',
    place: 'Felix · Phố Morgue',
    cloth: '#3b2430', foil: '#f0d3d9', accent: '#e08aa0',
    deck: 'Chậu hoa rơi trúng ông lão ngồi xe lăn, nhưng trong đất trồng lại có thứ không nên có.',
    brief: 'Có vẻ như một chậu hoa đã tự dưng rơi xuống, trúng ngay đầu ông Harold. Nhưng liệu sự thật có đơn giản như vậy?',
    story: [
      { h: 'Tai nạn dưới cửa sổ', p: [
        'Viên cảnh sát đang đi tuần ở Felix, trên phố Morgue, thì nghe tiếng gì đó vỡ. Anh chạy tới. Mảnh chậu hoa vương vãi khắp sân, còn ông lão tên Harold đã bất tỉnh trên xe lăn. May mà anh ở gần nên ông đã được đưa vào bệnh viện.',
        'Anh kể lại chuyện ấy với Thám tử, mừng rỡ vì cô tới đúng lúc. Đứng gần đó là một người đàn ông sốt ruột và một phụ nữ gầy yếu.',
        '– Này, anh cảnh sát. Anh định giữ chúng tôi ở đây tới bao giờ? – người đàn ông hỏi.',
        '– Xin anh thông cảm… Hai anh em tôi đang lo cho cha – người phụ nữ năn nỉ. – Đáng lẽ giờ này chúng tôi phải ở bên ông trong bệnh viện.',
        'Họ là con của ông Harold, viên cảnh sát giải thích, ba cha con sống chung trong nhà này. Lúc xảy ra chuyện, trong nhà chỉ có hai người họ, cô con gái ở trên lầu, còn anh trai ở dưới nhà.',
        'Có khi nào người ngoài vào sân, tấn công ông Harold rồi mang hung khí đi không? Cô con gái e là không. Dạo này cô buồn bực trong người nên ngồi bên cửa sổ nhìn ra phố. Từ chỗ đó không thấy cha, nhưng cô chắc chắn không ai vào sân.',
        '– Bị chính chậu hoa của mình rơi trúng, ngay trong sân nhà mình – viên cảnh sát lẩm bẩm. – Trông thì đúng là tai nạn. Thám tử nghĩ sao?',
        'Trông thì đúng. Còn có phải hay không thì để hiện trường trả lời.',
        'Lúc viên cảnh sát tới, đầu ông Harold gục sang một bên, hai mắt nhắm nghiền, gọi không thấy phản ứng. <span class="clue" data-clue="trauma">Sau đầu</span> có dấu vết rõ ràng của một cú đánh mạnh. Chiếc xe lăn đặt quay lưng vào tường, cửa sổ lầu một ở ngay trên đầu. Mảnh chậu vỡ nằm <span class="clue" data-clue="windowsill">ngay dưới bệ cửa sổ ấy</span>, mà trên lầu khi đó chỉ có con gái ông.',
        'Thám tử ước chừng cái chậu. Hơn mười pao, tức hơn bốn cân rưỡi. Rơi từ trên kia xuống thì một cú là đủ.'
      ] },
      { h: 'Đất, cát và sỏi', p: [
        'Quanh những mảnh chậu, trên nền sân là <span class="clue" data-clue="markings">đất, cát mịn và sỏi</span>. Và một bông hoa.',
        'Cô con gái nhận ra nó. Cách đây ít lâu cha cô mua một cây hoa hồng trà ở phiên đấu giá, chắc là cây này. Đó là <span class="clue" data-clue="rose">giống hiếm, đắt tiền và rất khó chiều</span>, ngày nào ông cũng phải chăm. Đất phải trộn đúng lượng xơ dừa, lá thông và than bùn, tuyệt đối không có cát, lại phải che gió, che mưa, tránh nắng gắt chiếu thẳng. Rơi thế này thì cây không sống nổi. Cha cô mà biết sẽ đau lòng lắm.',
        'Tuyệt đối không có cát. Thám tử nhìn xuống nền sân, rồi hỏi tiếp về cái cửa sổ.',
        'Phòng ngủ của cô con gái cũng ở lầu một, nhưng ô cửa ngay phía trên kia là của phòng làm việc của cha. Chậu hoa vốn để ở đâu, ai dời nó và dời lúc nào thì cô không chắc. Cha cô mê hoa, trong nhà chỗ nào cũng có, ông lại hay đổi chỗ. Dạo này cô ốm, hiếm khi ra khỏi phòng. Sáng nay ăn xong cô về phòng ngay, tới khi viên cảnh sát báo tin mới biết chuyện.',
        'Người con trai thì chỉ muốn cho xong. Cha anh ta ra sân từ mấy tiếng trước. Ông thích hóng gió ngoài đó, <span class="clue" data-clue="routine">hôm nào đẹp trời</span> như hôm nay thì ngủ một giấc ngoài nắng.',
        '– Hết chưa? Giờ tôi đi được chưa?',
        '– Khoan đã. Tôi còn một câu hỏi cuối. Trông anh căng thẳng quá, tay trái cứ giật mãi. Trong túi anh có giấu gì không?',
        '– Cái gì? Nực cười! Trong túi tôi chỉ có cục giấy nhàu này thôi!',
        'Đó là <span class="clue" data-clue="newspaper">một tờ báo vo tròn</span>, giấy ẩm, mực nhòe hết không đọc nổi. Thám tử sờ vào, thấy hơi ráp. Là cát sao?',
        'Ai lại giữ thứ này trong túi? Anh ta miễn cưỡng giải thích. Đọc tin về phiên đấu giá trên báo, anh ta mới biết cha đã phí bao nhiêu tiền cho bông hoa này. Không chịu cho con vay mở cửa hàng, vậy mà vung cả gia tài mua đúng một bông hoa! Anh ta tức quá, vo tờ báo vứt đi, lúc nguôi thì nhặt lại, định đem ra hỏi cho ra lẽ, nhưng chưa kịp thì… chuyện sau đó cô biết rồi.',
        '– Sao trên tờ báo lại có cát?',
        '– Cát? Làm quái nào tôi biết được. Chắc dính vào lúc nào không hay.',
        'Thám tử không hỏi thêm.'
      ] }
    ],
    deduction: {
      intro: 'Chậu hoa rơi xuống, ông lão ngồi ngay bên dưới. Câu chuyện ấy trọn vẹn, chỉ trừ thứ đang nằm trên nền sân.',
      steps: [
        { q: 'Ông Harold bị thương ra sao?', uses: ['routine', 'trauma'],
          p: [
            'Ngày nào ông Harold cũng tới cùng một chỗ để hóng gió. Đang thư thả ở đó, ông bị một vật cứng đánh vào sau đầu. Khi người ta tìm thấy ông, quanh ông là chậu hoa vỡ và cây hoa hồng.',
            'Tai nạn chăng? Muốn biết thì phải hỏi chính cây hồng.'
          ] },
        { q: 'Manh mối nào không khớp?', uses: ['markings', 'rose'],
          p: [
            'Giống hồng này không chịu được cát, mà trên nền sân lại lẫn cả cát và sỏi. Một người ngày nào cũng chăm nó như ông Harold không đời nào bỏ hai thứ ấy vào chậu.',
            'Vậy chúng tới đây bằng đường khác.'
          ] },
        { q: 'Cát và sỏi từ đâu ra?', uses: ['newspaper'],
          p: [
            'Tờ báo trong túi người con trai vừa ướt vừa dính cát. Gói cát sỏi vào giấy báo, thấm nước cho chắc lại, là có một thứ đủ nặng để đánh ngất một ông lão đang ngủ.',
            'Chậu hoa vỡ chỉ là màn che. Nó được đập ra để cát lẫn vào đất, và để ai nấy cùng nhìn lên cửa sổ.'
          ] }
      ]
    },
    ending: { h: 'Một nắm cát', orig: 'A Handful of Sand', img: 'true',
      line: 'Hạt mầm oán hận vùi sâu trong đất, âm thầm bén rễ trong bóng tối. Cuối cùng, đóa hồng cũng đã nở.',
      p: [
        'Ông Harold không chịu cho con trai vay vốn mở cửa hàng, mà lại bỏ cả một khoản lớn ở phiên đấu giá để mua một cây hồng. Người con nuốt không trôi chuyện ấy.',
        'Anh ta biết những hôm đẹp trời cha mình ngủ ở đâu. Đợi ông ngủ say, anh ta đánh vào sau đầu ông bằng gói giấy báo nhồi sỏi và cát, rồi bê một chậu cây trong nhà ra, đập vỡ ngay dưới cửa sổ. Trông như một chậu hoa rơi từ trên cao trúng người.',
        'Anh ta đã chọn đúng món đồ mình căm ghét nhất để che tội cho mình. Khổ nỗi, đất trồng món đồ ấy lại tuyệt đối không được có cát.'
      ] },
    after: [
      { h: 'Đất không có cát', p: [
        '– Ông Harold không hề bị chậu hoa rơi trúng – Thám tử nói với viên cảnh sát. – Đó chỉ là mánh khóe để che giấu chuyện đã thật sự xảy ra.',
        'Bọc cát trong giấy báo rồi thấm đủ nước là có ngay một món hung khí, và tờ báo ấy vẫn đang nằm trong túi người con trai.',
        '– Cô có nghe mình đang nói gì không? – anh ta kêu lên. – Có mỗi mẩu giấy báo! Rồi cô còn bịa ra chuyện gì nữa đây?',
        '– Anh nói đúng. Không có bằng chứng thì chỉ là đoán mò… Vậy sao không nhờ anh cảnh sát đây mang mẩu báo về Sở xét nghiệm? Như thế ta sẽ biết mấy vết ố đó có dính máu của cha anh không.',
        '– Đánh cha xong, anh đổ cát ra đất rồi đập vỡ chậu hoa để che dấu vết – cô nói tiếp. – Chậu hoa ấy chưa từng nằm trên bệ cửa sổ tầng trên, anh lấy nó từ dưới nhà. Còn cát và sỏi trên mặt đất không phải từ trong chậu mà ra. Chúng là phần còn lại của món hung khí anh dùng để đánh cha mình.',
        '– Cô thì biết gì! Nhà này mở tiệm hoa, đất trồng nào chẳng có cát với sỏi! – Rồi anh ta quay sang em gái. – Nói với họ đi! Nói là anh đúng đi!',
        '– Không, anh à. Anh sai rồi – cô đáp.',
        'Đất trồng tulip thì cần cát thô để thoát nước cho rễ khỏi úng, còn giống hồng này phải có đất ẩm, nhiều cát như thế nó sẽ héo rồi chết.',
        '– Anh giận cha không cho vay tiền mở cửa hàng, nhưng anh có đủ kinh nghiệm để làm nên chuyện đâu. Anh giận cha không giao tiệm cho mình, vậy mà cả những điều cơ bản nhất về trồng hoa trong chậu, anh cũng chưa bao giờ chịu học…',
        '– Đủ rồi! Im đi!',
        'Anh ta gào lên rằng nếu tay cảnh sát kia không xía vào thì mình đã kịp bảo đảm lão già ngừng thở rồi. Rằng ai cũng như lão, phán xét anh ta, coi thường anh ta!',
        '– Thế đủ rồi – viên cảnh sát ngắt lời. – Về Sở mà than tiếp.',
        'Khi chỉ còn hai người, cô con gái vẫn không tin nổi anh mình oán cha tới vậy. Nếu Thám tử không tìm ra sự thật, dù cha cô có hồi phục thì sớm muộn gì anh cô cũng ra tay lần nữa. Thám tử cầu mong ông Harold sẽ tỉnh lại. Cô cảm ơn, bảo mình cũng mong thế, rồi vội chào để kịp chuyến xe vào bệnh viện.'
      ] }
    ],
    alt: { h: 'Tai họa từ chậu hoa', orig: 'Flowerpot Misfortune', img: 'alt', p: [
      'Nếu chọn <span class="clue">Chậu hoa ngay dưới bệ cửa sổ</span> và <span class="clue">Cây hồng khó chiều</span>, nghi ngờ sẽ đi lên lầu. Bệ cửa sổ phơi ra nắng gió, mà ông Harold thì cưng bông hoa ấy, không đời nào ông đặt nó ở đó. Vậy có người cố tình đặt nó lên để dựng một vụ tai nạn, và lúc ấy người duy nhất có thể tới bên cửa sổ là con gái ông.',
      '– Tôi có làm gì đâu… – cô con gái kêu lên.',
      'Đừng chối nữa, Thám tử nói, rồi bảo viên cảnh sát đưa cô ấy đi. Nhưng anh thắc mắc. Cô con gái đang ốm, phải nằm nghỉ, trông yếu lắm.',
      '– Cô thật sự nghĩ cô ấy đủ sức dời một chậu hoa nặng như thế, rồi thả xuống chính xác tới vậy sao?',
      'Thám tử đành nhận là không, trông cô ấy thế kia thì chậu rỗng cũng khó mà bê được xa. Hay là mình đã bỏ sót điều gì? Người anh sốt ruột chen vào rằng cha mình già lẫn rồi, có lúc quên cả nhà mình ở đâu, quên chỗ để chậu hoa thì có gì lạ.',
      'Vậy đành coi là một tai nạn đáng tiếc, viên cảnh sát nói, mong ông Harold tỉnh lại để kể rõ hơn. Anh ta gật ngay, rồi giục em gái đi nhanh, chậm nữa là lỡ chuyến xe cuối tới bệnh viện.'
    ] },
    clues: [
      { k: 'routine', vn: 'Thói quen mỗi ngày', en: 'Established Routine', d: 'Ngày nào ông Harold cũng tự lăn xe lăn xuống tầng dưới hóng gió, thỉnh thoảng lại ngủ gật một lúc.' },
      { k: 'trauma', vn: 'Chấn thương sau đầu', en: 'Blunt Force Trauma to the Back of the Head', d: 'Ông Harold bị một cú đánh mạnh vào sau đầu, bị thương nặng, đang nguy kịch và hôn mê.' },
      { k: 'windowsill', vn: 'Chậu hoa ngay dưới bệ cửa sổ', en: 'Flowerpot Aligned With the Window Sill', d: 'Chỗ chậu hoa vỡ nằm ngay dưới cửa sổ lầu một. Lúc sự việc xảy ra, trên lầu chỉ có con gái ông Harold.' },
      { k: 'rose', vn: 'Cây hồng khó chiều', en: 'High-Maintenance Tea Rose', d: 'Hoa hồng trà nổi tiếng khó chiều: cần đất trộn xơ dừa, lá thông và than bùn, tuyệt đối không có cát, cần ánh sáng vừa phải và phải tránh nắng gắt.' },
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
    cloth: '#1e2233', foil: '#e6cfc8', accent: '#c8424f',
    deck: 'Một bóng áo đỏ treo trên xà nhà, chưa đầy mười phút sau đã biến mất.',
    brief: 'Một bà cụ thấy bóng một người phụ nữ treo cổ, nhưng chưa đầy mười phút sau bóng ấy đã biến mất. Ngôi nhà đó chỉ có hai anh em trai sống. Vậy người phụ nữ ấy đã đi đâu?',
    story: [
      { h: 'Lời thề của bà cụ', p: [
        'Bà cụ thề rằng mình đã tận mắt thấy một người đàn bà treo cổ. Ở Bridgehead, trên phố Morgue, người ta đang cãi nhau ầm ĩ, mà ai nói gì bà cũng không đổi lời.',
        'Cái khó là trong ngôi nhà bà chỉ có hai anh em trai sinh sống. Cảnh sát đã xác nhận ở đó không có người phụ nữ nào.',
        'Thám tử nghe viên cảnh sát đang bối rối kể lại từ đầu. <span class="clue" data-clue="testimony">Theo lời bà cụ</span>, lúc rạng sáng bà nhìn qua ô cửa sổ để mở của phòng chứa bên ấy, thấy bóng mờ một người phụ nữ mặc đồ đỏ đung đưa trên xà nhà. Bà vào nhà gọi điện báo Sở Cảnh sát. Khi bà quay ra, cái bóng đã biến mất.',
        'Chưa đầy mười phút. Muốn gỡ một người xuống và giấu đi trong chừng ấy thời gian mà không ai hay, kể cũng khó.',
        'Cô nói chuyện với từng người. Trong hai anh em, chỉ người anh từng cãi nhau với bà cụ. Nhưng hôm qua <span class="clue" data-clue="elder">anh đi công việc cả ngày</span>, về nhà là đi ngủ ngay, và người đánh xe chở anh về xác nhận anh về một mình.',
        'Anh mở <span class="clue" data-clue="shop">một tiệm may</span> nhận sửa và vá quần áo. Khách gửi đồ ở tiệm, anh làm xong thì tới lấy. Hôm qua tiệm đóng cửa, hôm nay vẫn mở như thường.',
        '<span class="clue" data-clue="younger">Người em</span> là sinh viên, gần như không quen bà cụ. Hôm qua cậu đi dự một bữa tiệc ở trường đại học và về nhà trước anh, bạn học xác nhận cậu rời tiệc một mình. Vậy là hai anh em, hai chuyến về nhà một mình, và không một bóng phụ nữ.',
        'Hai anh em, hai chuyến về nhà một mình, và không một bóng phụ nữ.'
      ] },
      { h: 'Hai ô cửa sổ', p: [
        'Theo lời khuyên của viên cảnh sát, Thám tử ra con hẻm bên ngoài để xem mấy ô cửa sổ trước. Thứ cô thấy lại nằm dưới chân. <span class="clue" data-clue="papers">Giấy tờ vương vãi</span> trên đá lát đường, trông như sổ sách của tiệm may.',
        'Sao chúng lại ra tận ngoài này? Cô mang trả cho người anh, và anh xác nhận chúng vốn được cất trong phòng chứa.',
        'Phòng chứa nằm ngoài cùng bên phải trên lầu một. Cô lên xem. Khung cửa sổ khá hẹp, người lớn không lách qua được, vậy là chẳng ai đưa ai ra bằng lối ấy. Nhưng căn phòng có <span class="clue" data-clue="windows">hai cửa sổ đối diện nhau</span>, mở cả hai thì gió lùa qua rất mạnh.',
        'Gió. Thám tử đứng giữa phòng, nhìn từ ô cửa này sang ô cửa kia.'
      ] }
    ],
    deduction: {
      intro: 'Trong nhà không có người phụ nữ nào. Vậy bà cụ đã thấy ai?',
      steps: [
        { q: 'Bà cụ đã thấy gì?', uses: ['shop'],
          p: [
            'Có lẽ phải hỏi là thấy cái gì. Trời mới rạng sáng, cái bóng thì mờ, người ta rất dễ nhầm một vật có hình dáng tương tự thành một con người. Mà nhà của thợ may thì đâu thiếu những thứ như thế.',
            'Bà đã thấy một chiếc váy dài màu đỏ. Nhưng sao nó lại treo trong phòng chứa, và sao trông nó giống một cái xác đến vậy?'
          ] },
        { q: 'Vì sao chiếc váy trông như một cái xác?', uses: ['windows', 'testimony'],
          p: [
            'Vì nó đung đưa. Hai cửa sổ đối diện mở toang, gió lùa qua phòng, và chiếc váy treo trên xà cứ thế đong đưa giữa không trung.',
            'Bình thường chẳng ai mở cả hai cửa sổ. Hẳn có người cần phơi chiếc váy này thật kỹ. Và luồng gió ấy còn gây ra một chuyện khác nữa.'
          ] },
        { q: 'Luồng gió còn gây ra chuyện gì?', uses: ['papers'],
          p: [
            'Nó thổi bay sổ sách cất trong phòng xuống con hẻm.',
            'Mất sổ sách là tiệm may lụn bại, người anh không đời nào liều lĩnh với kế sinh nhai của mình như thế. Vậy người mở cửa sổ không phải là anh ta.'
          ] },
        { q: 'Ai cần mở cả hai cửa sổ?', uses: ['younger'],
          p: [
            'Còn lại người em, và tối qua cậu đi uống rượu ở một bữa tiệc.',
            'Một bữa tiệc, một chiếc váy cần phơi, và một người không muốn anh mình biết. Tới đây, mọi chuyện đã rõ.'
          ] }
      ]
    },
    ending: { h: 'Kẻ trộm trong nhà', orig: 'A Thief in the Family', img: 'true',
      line: 'Một người phụ nữ biến mất không dấu vết. Một tội ác chưa từng xảy ra. Sự thật ta đi tìm không ở tận chân trời, mà ở ngay trước mắt.',
      p: [
        'Viên cảnh sát báo rằng bà cụ thấy choáng váng nên đã về nhà nghỉ, rồi hỏi vụ án tới đâu rồi.',
        'Không có người chết nào cả, chỉ có một chiếc váy. Người cần phơi nó chính là người em. Nhân lúc anh trai đi công việc, cậu lén “mượn” chiếc váy của một vị khách trong tiệm để mặc đi dự tiệc, rồi để nó ám đầy mùi rượu.',
        'Khổ nỗi vị khách lại hẹn tới lấy váy ngay hôm nay. Cậu đành treo nó trong phòng chứa, mở cả hai cửa sổ suốt đêm cho bay hết mùi, rồi rạng sáng lén đưa về chỗ cũ trước khi anh trai mở tiệm. Đúng trong khoảng ấy, bà cụ hàng xóm nhìn sang.',
        'Còn vì sao cậu lại lấy một chiếc váy phụ nữ, thì chuyện đó người anh nên nghe chính miệng cậu kể.'
      ] },
    alt: { h: 'Trò đùa độc ác', orig: 'A Malicious Prank', img: 'alt', p: [
      'Nếu chọn <span class="clue">Hành tung của người anh</span> và <span class="clue">Lời khai của bà cụ</span>, chiếc váy vẫn là chiếc váy, chỉ có ý định là khác đi. Người thợ may và bà cụ có hiềm khích, anh để bụng bà từ lâu.',
      'Một chiếc váy dài màu đỏ treo trên cao rất dễ bị tưởng là cái xác, mà ở tuổi bà cụ, cú sốc như thế có thể lấy mạng người. Theo hướng này, người anh đã treo nó trong phòng chứa để dọa bà, thậm chí… dọa cho bà chết khiếp.'
    ] },
    clues: [
      { k: 'shop', vn: 'Tiệm may của người anh', en: 'Elder Brother\'s Tailor Shop', d: 'Tiệm may nhận sửa và vá quần áo. Khách gửi đồ ở tiệm để người anh làm, xong thì tới lấy. Hôm qua tiệm đóng cửa, hôm nay vẫn mở như thường.' },
      { k: 'windows', vn: 'Cửa sổ phòng chứa', en: 'Storage Room Windows', d: 'Phòng chứa có hai cửa sổ đối diện nhau, mở cả hai thì gió lùa rất mạnh. Không cửa nào đủ rộng cho người chui qua.' },
      { k: 'testimony', vn: 'Lời khai của bà cụ', en: 'Old Lady\'s Testimony', d: 'Lúc rạng sáng, qua ô cửa sổ để mở của phòng chứa nhà hai anh em, bà cụ thấy bóng mờ một người phụ nữ mặc đồ đỏ đung đưa trên xà nhà. Bà vào nhà gọi điện báo Sở Cảnh sát, quay ra thì cái bóng đã biến mất.' },
      { k: 'elder', vn: 'Hành tung của người anh', en: 'Elder Brother\'s Whereabouts', d: 'Người anh mở tiệm may, hôm qua đi công việc cả ngày, về nhà là đi ngủ ngay. Người đánh xe chở anh về xác nhận anh về một mình. Anh từng cãi nhau với bà cụ.' },
      { k: 'papers', vn: 'Giấy tờ ngoài cửa sổ', en: 'Documents Outside the Window', d: 'Giấy tờ sổ sách của tiệm may nằm vương vãi trên mặt đất bên ngoài cửa sổ phòng chứa. Người anh xác nhận chúng vốn được cất trong phòng ấy.' },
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
    cloth: '#1b1e2a', foil: '#dde2f0', accent: '#7b5fc6',
    deck: 'Ai cũng thề đã thấy chúng: những sinh vật đến từ ngoài vũ trụ, xuyên qua tường, biết hát. Chẳng ai hỏi chúng chui ra từ đâu.',
    brief: 'Trên phố Four Crowns, chuyện sự sống ngoài hành tinh lại được bàn tán sôi nổi. Nhiều người quả quyết đã tận mắt thấy những sinh vật từ ngoài vũ trụ, và lời đồn mỗi ngày một lan rộng. Người ngoài hành tinh có thật, hay chỉ là chuyện bịa? Chỉ có lần theo manh mối mới tìm ra câu trả lời.',
    story: [
      { h: 'Người bạn biết hát', p: [
        'Ở Quảng trường Đài phun nước, một người đàn ông đang cuống quýt can một cô bé. Cô bé định nửa đêm lẻn tới Central Toroid một mình.',
        '– Nhưng bạn cháu sẽ đợi cháu ở đó mà… Cháu đi đâu bạn cũng đi cùng, cháu có một mình đâu!',
        'Người đàn ông hiểu ngay “bạn” ấy là ai. Lại là mấy con “người ngoài hành tinh”, toàn chuyện đồn nhảm! Nhưng cô bé vẫn khăng khăng. Cô <span class="clue" data-clue="girl">chơi đàn cho bạn nghe</span> ở quảng trường Toroid, rồi bạn bước ra và cất tiếng hát. Bạn sẽ không bao giờ làm hại cô, vì đó là người bạn thân nhất trên đời của cô.',
        'Một thứ chẳng ai biết là gì, sống ở Central Toroid, và đáp lại tiếng đàn. Thám tử quyết định tới đó xem sao.'
      ] },
      { h: 'Bốn góc Central Toroid', p: [
        'Lời đồn lan nhanh thế này thì cánh phóng viên hẳn đã nhảy vào cuộc. Quả nhiên, ở ki-ốt tạp hóa phía tây nam Central Toroid có một tờ báo đăng <span class="clue" data-clue="kiosk">tấm ảnh của một nhóm thiếu niên</span> mê chuyện huyền bí, bắt đúng khoảnh khắc “thực thể” đi xuyên qua một bức tường đặc.',
        'Cạnh bức tường Silverium tương tác ở phía bắc lại có <span class="clue" data-clue="wall">một chuyên mục báo khác</span>, bàn về những lần người ta bắt gặp các sinh vật lạ. Tác giả tin chúng đến từ vũ trụ xa xôi, những tồn tại siêu việt từ bên ngoài Argent Strand.',
        'Báo chí thì viết gì chẳng được. Thám tử cần người tận mắt chứng kiến.',
        'Ở ngã tư phía nam, nơi giới quý tộc và người có tiếng hay tụ tập, cô gặp <span class="clue" data-clue="claimant">một người đàn ông đang làm đơn đòi bảo hiểm</span>. Vợ ông bị “thực thể” bắt cóc trong lúc đi mua sắm ở Toroid Spine. Vừa mất vợ mà nét mặt ông lại thảnh thơi đến lạ.',
        'Ở bãi thí nghiệm Fulmen phía bắc, một chàng trai kể rằng lúc ghé Central Toroid, anh bị một khối gì đó <span class="clue" data-clue="puddle">hình vũng nước</span> bám theo. Anh vừa dứt lời thì cái “vũng nước” ấy biến hình và lao tới. Hình dạng của nó khớp với những gì người ta tả về “thực thể”.',
        'Vậy là có thật. Không phải ảo giác, cũng không phải trò của trẻ con. Còn nó có phải từ trên trời xuống hay không thì lại là chuyện khác.'
      ] },
      { h: 'Tấm ảnh hai năm trước', p: [
        'Một quý bà ăn vận sang trọng gọi giật Thám tử lại ngay giữa Central Toroid. Cô cũng tới xem “thực thể” phải không? Bà có một món mà cô chắc chắn sẽ muốn mua, một bằng chứng có thể là chìa khóa của bí ẩn người ngoài hành tinh.',
        'Bà kể chuyện, giọng chẳng mấy ngượng ngùng. Hai năm trước, để có bằng chứng chồng ngoại tình, bà thuê thợ chụp ảnh rình chụp, và một trong những tấm ảnh ấy tình cờ bắt được cái gọi là “thực thể”. Gần đây lục lại đồ của chồng, bà mới nhớ ra nó. Chuyện xấu hổ thì đã qua lâu, nhưng nghĩ tới giá trị của tấm ảnh, tim bà lại đập rộn.',
        'Vậy là “thực thể” đã có mặt ở đây từ hai năm trước. Bà còn nhớ hồi đó điện cũng bị cắt để sửa chữa. Gã chồng bội bạc biết rõ bà sợ bóng tối mà vẫn bỏ bà một mình giữa lúc mất điện, bảo là đi “xem người ta sửa”, để rồi bị thợ chụp ảnh bắt quả tang.',
        '– Bà giữ phim gốc, nên về lý thì muốn in bao nhiêu bản “bằng chứng” này cũng được – Thám tử chỉ ra. – Tiền của kẻ cuồng tín vốn dễ moi mà. Tôi đoán trong túi xách của bà có cả xấp ảnh như thế.',
        '– Có thì đã sao? Một tấm hay một trăm tấm thì đây vẫn là ảnh thật, giá trị của nó cũng là thật.',
        'Cuối cùng bà dúi <span class="clue" data-clue="photo">tấm ảnh cũ</span> cho cô rồi đuổi đi, dặn đừng bao giờ quay lại.',
        'Central Toroid, mất điện, người ngoài hành tinh. Nghĩ theo hướng ấy, không lâu sau Thám tử tìm được <span class="clue" data-clue="outage">một tờ thông báo</span>. Vì van xả áp và đường ống đã cũ, Central Toroid sẽ được bảo trì và thử áp suất trong bảy ngày, bắt đầu từ ngày mùng ba. Trong thời gian đó, khu Toroid Spine bị cắt điện từ 23 giờ đến 3 giờ sáng. Central Toroid cấp phần lớn điện cho khu High Peers, nên hiếm khi nó phải ngừng như vậy.',
        'Tờ thông báo có từ đầu tháng, trước khi lời đồn rộ lên, và không quên khen UMI chăm chút cho công trình biểu tượng của Silvernia.'
      ] },
      { h: 'Đêm mất điện', p: [
        'Trên phố, một người đàn ông đang đi xin chữ ký đòi bồi thường cho cư dân, vì vụ mất điện ở Toroid Spine gây ra đủ thứ phiền toái. Ông ghi tên Thám tử vào bản kiến nghị rồi kể tiếp. Hàng hóa liên tục biến mất, còn khách khứa thì vãn hẳn. Đèn mà còn sáng thì ai dám lấy đồ? Có một chủ tiệm ngay cạnh tòa nhà UMI chán tới mức định bán tiệm bỏ đi.',
        'Người ngoài hành tinh thì lấy hàng tạp hóa làm gì? Ban ngày, cửa tiệm ấy trông chẳng có gì khác thường. Thám tử chờ tới đêm.',
        'Một tiếng kêu thất thanh vang lên trong bóng tối. Một người phụ nữ đang lóng ngóng bò dưới đất, vụng về, chẳng giống người quen làm việc chân tay, quanh cô là bánh mì, rau xà lách, sữa sắp hết hạn, toàn hàng của tiệm. Trên tay cô là một chiếc nhẫn cưới trông quen quen.',
        'Thám tử lại gần hỏi có cần giúp không. Người phụ nữ mừng rỡ, nhờ nhặt hết chỗ đồ lên và xếp theo hạn dùng, than rằng mình đã phải làm việc này suốt nửa tháng nay. Rồi chưa nói hết câu, cô hét lên, đập vỡ thứ gì đó xuống đất và quay đầu bỏ chạy. Chỉ khoảnh khắc sau, mấy “thực thể” hiện ra như từ hư không.',
        'Đuổi theo người phụ nữ, Thám tử chạm mặt một người đàn ông lắp bắp bảo đừng lại gần. Đó là ông Bell, chính người đã đi đòi bảo hiểm cho người vợ “bị bắt cóc”.',
        'Thám tử chưa vạch trần ngay. Cô làm như đã hiểu ra, rằng người phụ nữ này hẳn là nhân tình ông Bell lén lút qua lại bấy lâu.',
        'Người phụ nữ nổi đóa. Hóa ra ông dám đi trăng hoa trong khi cô ở đây nhịn đói! Ông Bell cuống lên thề thốt với vợ rằng không hề có chuyện đó. Thế là khỏi phải hỏi thêm, cô chính là bà Bell.',
        'Hai vợ chồng đã dựng chuyện người ngoài hành tinh bắt cóc để lừa tiền công ty bảo hiểm. Bà Bell đề nghị chia tiền bảo hiểm sáu bốn. Ông Bell thì van xin, vì hễ chuyện này lộ ra là ông mất việc. Thám tử chẳng màng tiền bất chính, cô chỉ muốn hỏi vài câu.',
        'Cô hỏi lúc nãy bà Bell làm cách nào gọi ra mấy “thực thể” ấy. Bà đáp mình chỉ làm theo lời chồng dặn, gặp chuyện thì cứ đập vỡ một cỗ Reactor. Ông Bell đành nói nốt. Đọc báo thấy tin về chúng, ông nảy ra ý dùng Silverillia, một dạng Silverium biết bắt chước hình dáng sinh vật quanh mình, để dựng một vụ bắt cóc rồi đổ cho người ngoài hành tinh. Làm ở UMI nên ông rất rành Reactor, hễ vỡ là Silverium chảy ra ngoài. Trước hôm “bị bắt cóc”, ông đưa cho vợ mấy cỗ Reactor thử nghiệm cũ, và những thứ Thám tử vừa thấy là từ đó mà ra.',
        'Ông Bell không hiểu những “thực thể” dính dáng gì tới việc bảo trì Toroid Spine, chúng đến từ Argent Strand cơ mà. Nhưng ông có biết một chuyện. Đúng khoảng thời gian chúng xuất hiện, UMI đã dỡ một số thiết bị cũ khỏi Toroid Spine và đem cất vào kho.',
        'Thám tử bắt hai vợ chồng sáng ra phải tới Sở Cảnh sát khai thật vụ bắt cóc, và trả lại từng đồng cho những cửa tiệm họ đã lấy đồ. Họ tưởng mấy cỗ Reactor đập vỡ chỉ giúp mình làm giả “thực thể”. Nhưng biết đâu những “thực thể” ấy từ đầu đã là Silverillia? Muốn biết thì phải ghé thăm nhà kho của UMI.'
      ] },
      { h: 'Nhà kho của UMI', p: [
        'Giữa đống thiết bị cũ, một khối vật chất Silverium loang ra như vũng nước, giống hệt thứ đã tấn công cô ở Central Toroid.',
        'Thám tử lục tìm thêm, và thấy <span class="clue" data-clue="statement">một văn bản của công ty</span>. Van xả áp ở Central Toroid bị vỡ khiến Silverillia tràn ra ngoài, và giai đoạn đầu của khủng hoảng đã được khống chế. Văn bản thừa nhận đây là một sự cố an toàn công nghiệp nghiêm trọng. Nhưng nhờ hợp tác với giới học thuật, báo chí văn hóa và các hội đoàn địa phương, UMI đã khéo lái sự chú ý của công chúng sang một câu chuyện ngoài hành tinh đầy lãng mạn. Kết quả là người dân đón nhận Silverillia rò rỉ như “thực thể” bí ẩn từ vũ trụ.',
        'Một cuộc khủng hoảng suýt hủy hoại danh tiếng công ty đã được xóa sạch, lại còn làm phong phú đời sống văn hóa của Silvernia. Văn bản tự khen đó là một nước đi đôi bên cùng có lợi, đúng tầm trách nhiệm của một doanh nghiệp đầu ngành.',
        'Đúng lúc ấy, “thực thể” lại trồi lên từ vũng loang. Hạ được nó, Thám tử nhìn lại tờ giấy trong tay. Thứ này có thể tấn công người thường bất cứ lúc nào, vậy mà UMI gọi nó là một “tác động tích cực”.',
        'Ở đâu đó ngoài kia, một cô bé vẫn định nửa đêm ra chơi đàn cho nó nghe. Đã tới lúc chấm dứt chuyện “người ngoài hành tinh” này.'
      ] }
    ],
    deduction: {
      intro: 'Có người coi chúng là bạn, có người coi là tai họa, lại có người coi là món hàng. Vậy những “thực thể” ở Central Toroid thật ra là gì?',
      steps: [
        { q: '“Thực thể” xuất hiện ở đâu?', uses: ['kiosk', 'claimant', 'wall', 'puddle', 'girl'],
          p: [
            'Tấm ảnh trên báo, bài chuyên mục, lời kể của chàng trai và của cô bé, tất cả đều quanh quẩn ở Central Toroid. Người chồng đòi bảo hiểm còn nói rõ vợ ông mất tích ở Toroid Spine.',
            'Khách từ vũ trụ mà chỉ ghé đúng một chỗ thì cũng lạ. Phải xem chỗ ấy có gì.'
          ] },
        { q: 'Toroid Spine có gì đặc biệt?', uses: ['outage', 'photo'],
          p: [
            'Tờ thông báo cho biết Toroid Spine bị cắt điện về đêm để bảo trì đường ống xả áp. Tấm ảnh cũ chụp được “thực thể” từ hai năm trước, cũng vào ban đêm và cũng giữa lúc mất điện.',
            'Chúng đã ở đây sớm hơn nhiều người tưởng, và chỉ xuất hiện mỗi khi điện tắt. Công ty hẳn phải lưu hồ sơ từng lần như thế.'
          ] },
        { q: 'Vì sao mất điện thì “thực thể” xuất hiện?', uses: ['statement'],
          p: [
            'Văn bản trong kho của UMI nói rõ. Đường ống xả áp bị vỡ nên Silverillia từ bên trong tràn ra, mà cấp quản lý lại chọn thêu dệt chuyện người ngoài hành tinh thay vì xử lý cho xong.',
            'Những vị khách từ vũ trụ thực chất chỉ là Silverium bất ổn, rò ra từ dưới lòng Toroid Spine.'
          ] }
      ]
    },
    ending: { h: 'Những vị khách từ đường ống', img: 'statement',
      line: 'Những sinh vật bí ẩn được đồn là đến từ hành tinh khác, hóa ra lại sinh ra từ lòng tham và bản tính con người.',
      p: [
        'Người ta nhìn thấy thứ rò ra từ đường ống trong bóng tối, và ngỡ là sinh vật có tri giác từ một thế giới xa xôi.',
        'Có người coi chúng là niềm tin, có người lại thấy ở chúng một con đường làm giàu, nên lời đồn cứ thế lan nhanh như lửa bén, cho tới khi màn hạ và sự thật lộ diện. Nhưng ở Silvernia, sự thật chỉ như một làn sương thoảng qua, để lại muôn vàn câu chuyện do muôn vàn con người mơ mộng thêu dệt nên.'
      ] },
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
    place: 'Dayfair Way · Khu South Church',
    cloth: '#2a2219', foil: '#efe2c2', accent: '#b8862f',
    deck: 'Người hùng Móng ngựa tặng ai cũng đúng món họ mong. Cả phố khen ngợi, chẳng ai để ý mình vừa mất gì.',
    brief: 'Dạo gần đây, phía nam Dayfair Way rộ lên chuyện những món quà kỳ lạ. Mỗi món đều mang biểu tượng móng ngựa cầu may, và món nào cũng hợp ý người nhận đến lạ. Người dân gọi vị ân nhân giấu mặt ấy là “Người hùng Móng ngựa”. Hắn là ai, và đang chơi trò gì?',
    story: [
      { h: 'Tờ báo bị giật', p: [
        'Một tên côn đồ giật tờ báo trên tay một đứa trẻ, ngay giữa khu South Church. Thám tử hỏi sao lại đi cướp báo của con nít.',
        '– … Kệ tôi – hắn giật mình đáp. – Tôi chỉ thích giật thôi!',
        'Hai tên đi cùng cũng vung ống sắt xông vào, nhưng chẳng tên nào trụ được lâu. May mà tờ báo không suy suyển gì. Trước khi trả lại cho đứa trẻ, cô kịp đọc <span class="clue" data-clue="column">một chuyên mục</span> kể về những việc làm của “Người hùng Móng ngựa”. Quà của vị ân nhân bí ẩn này chẳng đáng bao nhiêu tiền, nhưng món nào cũng đúng thứ người nhận đang cần, nên ai nấy đều hết lời khen ngợi.',
        'Một người biết rõ từng nhà đang thiếu gì, mà không nhà nào biết mặt. Thám tử tò mò. Cô quyết định đi dọc Dayfair Way, gõ cửa từng nhà, lục từng con hẻm ở phía nam để tìm hiểu thêm.'
      ] },
      { h: 'Những món quà mang dấu móng ngựa', p: [
        'Bà Mita bán hàng rong ở chợ khoe <span class="clue" data-clue="table">chiếc bàn mới</span>, trên mặt in một biểu tượng may mắn to tướng. Hình móng ngựa sắc nét, nổi bật tới mức bà chẳng buồn bận tâm tới chỗ gia vị vừa biến mất.',
        'Ông Nelson, một người đã có tuổi, thì nhận được <span class="clue" data-clue="salt">một lọ muối</span> vẽ hình móng ngựa, và tin chắc đó là quà của đứa cháu trai đang học trường nội trú gửi về.',
        'Còn nam diễn viên Torin có một hình móng ngựa <span class="clue" data-clue="hat">trên mũ</span>. Chi tiết ấy khéo kéo mắt khán giả về phía mình, nhờ thế che được một sự cố trên sân khấu: chiếc bàn đạo cụ đã biến mất.',
        'Một cái bàn, một lọ muối, một chiếc mũ. Toàn là đồ thường ngày, thứ người ta có thể nhặt được ngoài phố. Nhưng nghe kỹ thì câu chuyện nào cũng có thêm một vế nữa, nói ra rất nhỏ rồi bỏ qua. Người nhận quà cũng vừa mất một thứ gì đó.'
      ] },
      { h: 'Những kẻ dậy sớm ở Quảng trường Belfry', p: [
        'Thám tử tới Học viện hỏi thêm ông Nelson. Tới lúc được hỏi, ông mới để ý chiếc mũ của mình đã mất. Nghĩ lại, ông đoán nó biến mất vào hôm có <span class="clue" data-clue="lad">một cậu trai nhiệt tình</span> chạy việc vặt giúp ông. Lần cuối có người thấy, cậu ta đang đi về phía Quảng trường Belfry.',
        'Trên bức tường bên ngoài Quảng trường Belfry có dán <span class="clue" data-clue="warning">một tờ cảnh báo</span>, tố cáo đám côn đồ trong vùng hay gây gổ ngoài đường. Trong số những người chúng nhắm tới có cả mấy người đã nhận quà móng ngựa. Một cậu bán hàng, vốn sợ bị làm tiền nên lúc nào cũng để mắt, kể rằng dạo này đám ấy <span class="clue" data-clue="trail">lảng vảng ngoài phố từ lúc tờ mờ sáng</span>. Trước kia chưa tới trưa thì chẳng thấy mặt đứa nào.',
        'Lần theo đám ấy, Thám tử thấy quanh chỗ chúng có đủ thứ đồ trông chẳng phải của một chủ, lại thêm một tờ giấy viết về điềm báo. Móng ngựa ngửa lên thì giữ được may mắn, úp xuống thì may mắn đổ đi hết, thành ra một <span class="clue" data-clue="curse">lời nguyền</span>.',
        'Những người nhận quà sống cách nhau khá xa, vậy mà gần như cùng một giờ đều nhận được quà. Nếu “Người hùng Móng ngựa” chỉ có một người thì hắn phải phân thân mới làm nổi.',
        'Hoặc hắn chưa bao giờ là một người.'
      ] }
    ],
    deduction: {
      intro: 'Một biểu tượng cầu may, những món quà như đo ni đóng giày cho từng người. “Người hùng Móng ngựa” là ai, và hắn đang chơi trò gì?',
      steps: [
        { q: 'Người nhận quà có điểm gì chung?', uses: ['column', 'table', 'salt', 'hat'],
          p: [
            'Quà toàn là đồ thường ngày, nhặt ngoài phố cũng được. Và người nhận nào cũng mất một món khác, bà Mita mất gia vị, Torin mất chiếc bàn đạo cụ.',
            'Được và mất cùng một lúc thì khó mà là tình cờ. Phải hỏi chính những người đã mất đồ.'
          ] },
        { q: 'Ai thực sự đang trao quà?', uses: ['lad', 'warning', 'trail'],
          p: [
            'Hỏi ông Nelson thì vòng đổi đồ hiện ra. Bàn của Torin sang bà Mita, lọ muối của bà Mita sang ông Nelson, mũ của ông Nelson sang Torin. Chẳng ai tặng gì cả, chỉ có người chuyền đồ đi vòng quanh.',
            'Chiếc mũ mất vào hôm có một cậu trai giúp ông, và cậu ta đi về phía Quảng trường Belfry. Đám côn đồ ở đó bỗng dậy từ sáng sớm, trong khi quà được trao gần như cùng một giờ ở những nơi cách xa nhau, tức là phải có nhiều người cùng làm.',
            'Người hùng là một băng côn đồ. Nhưng côn đồ thì việc gì phải đi giúp người ta đổi quà?'
          ] },
        { q: 'Vì sao côn đồ lại thành người hùng?', uses: ['curse'],
          p: [
            'Chúng có định giúp ai đâu. Theo tờ giấy ấy, móng ngựa úp xuống là một lời nguyền, và đó mới là thứ chúng tưởng mình đã đánh dấu lên từng món đồ, để hàng xóm quay sang ngờ vực nhau. Nhưng trong mắt người nhận, móng ngựa nào cũng ngửa lên đón may mắn.',
            'Rốt cuộc chúng làm thay việc của một vị ân nhân. “Người hùng Móng ngựa” chẳng qua là một sự hiểu lầm sinh ra từ một chuỗi trùng hợp.'
          ] }
      ]
    },
    ending: { h: 'Móng ngựa úp ngược', img: 'curse',
      line: 'Khi móng ngựa lật ngược, đến ác ý cũng hóa ra phúc lành.',
      p: [
        'Trong đám côn đồ ở Quảng trường Belfry có một tên, Alex, cứ nghe nhắc tới Người hùng Móng ngựa là khó chịu.',
        '– Alex này, móng ngựa để xuôi thì miệng quay lên hay quay xuống? – Thám tử hỏi.',
        '– Móng ngựa đóng dưới chân ngựa, nên theo con ngựa mà nói thì xuôi là quay xuống chứ.',
        '– Nhưng người ta nhìn vào thì thấy miệng nó quay lên, đón may mắn vào nhà.',
        '– Quay lên á? Khoan đã… vậy mấy cái móng ngựa tôi vẽ… trong mắt người ta lại đều là xuôi hết sao!? – Alex ngẩn ra. – Khỉ thật… Tôi định dạy cho lũ ngốc ấy một bài học! Giờ ai cũng tưởng tôi là thánh chắc!?',
        'Đồng hồ ở quảng trường cứ nửa đêm lại vô cớ đổ chuông, hắn kể, mà ai cũng đổ cho bọn hắn, còn dán cả giấy cảnh báo. Thế là chúng lấy đồ của người này đem sang cho người kia, vẽ thêm cái móng ngựa mà hắn cứ ngỡ là ngược cho xui xẻo, mong cả khu phố quay ra ngờ vực nhau. Ai ngờ trò phá phách vụng về ấy lại mang tới cho mọi người đúng thứ họ mong muốn.',
        'Vị anh hùng hào hiệp được người người ca ngợi, hóa ra chỉ là một đám du côn nhỏ nhen làm hỏng chính trò phá hoại của mình. Còn người ta, khi đã có được thứ lòng mình thật sự mong, thì cũng chẳng mấy ai tiếc những món đồ vặt vãnh bị mất. Cơn sốt “Người hùng Móng ngựa” từng lan khắp khu phố, rồi cuối cùng cũng lắng xuống.'
      ] },
    clues: [
      { k: 'table', vn: 'Chiếc bàn bất ngờ', en: 'Surprise Table', d: 'Bà Mita bán hàng ở chợ khoe chiếc bàn mới, mặt bàn in một biểu tượng may mắn to tướng. Hình móng ngựa sắc nét, nổi bật tới mức bà chẳng bận tâm tới chỗ gia vị vừa mất.' },
      { k: 'column', vn: 'Người hùng chu đáo', en: 'The Considerate Hero', d: 'Một chuyên mục báo kể về những việc làm của Người hùng Móng ngựa. Quà của vị ân nhân bí ẩn chẳng đáng bao nhiêu, nhưng được khen hết lời vì món nào cũng đúng thứ người nhận cần.' },
      { k: 'salt', vn: 'Tấm lòng hiếu thảo', en: 'Proof of Filial Devotion', d: 'Một lọ muối vẽ hình móng ngựa. Ông Nelson, người nhận đã có tuổi, tin chắc đó là quà của đứa cháu trai đang học trường nội trú gửi về.' },
      { k: 'hat', vn: 'Chiếc mũ thời thượng nhất', en: 'Trendiest Hat', d: 'Trên mũ của nam diễn viên Torin có một hình móng ngựa. Chi tiết sân khấu ấy kéo sự chú ý của khán giả, che đi sự cố do chiếc bàn đạo cụ bị mất.' },
      { k: 'lad', vn: 'Chàng trai tốt bụng', en: 'Kindly Young Man', d: 'Tới lúc được hỏi, ông Nelson mới để ý mình mất chiếc mũ. Nghĩ lại, ông đoán nó mất vào hôm có một cậu trai nhiệt tình chạy việc vặt giúp ông. Lần cuối có người thấy, cậu ta đang đi về phía Quảng trường Belfry.' },
      { k: 'warning', vn: 'Tờ cảnh báo', en: 'Warning Letter', d: 'Tờ cảnh báo dán trên tường bên ngoài Quảng trường Belfry, tố cáo đám côn đồ trong vùng gây gổ ngoài đường. Theo những gì nó kể, mục tiêu của chúng có cả những người đã nhận quà móng ngựa.' },
      { k: 'trail', vn: 'Dấu vết đi lại', en: 'Trail of Movements', d: 'Một cậu bán hàng sợ bị làm tiền kể rằng dạo này đám côn đồ hay lảng vảng ngoài phố từ tờ mờ sáng. Trước kia, chưa tới trưa thì chúng hiếm khi ló mặt.' },
      { k: 'curse', vn: 'Lời nguyền móng ngựa', en: 'The Horseshoe Curse', d: 'Móng ngựa ngửa lên mang lại may mắn, úp xuống thì thành lời nguyền, và đám côn đồ đã hiểu ngược hoàn toàn. Chúng định đổ tội cho người vô can để gây hiềm khích, nhưng ăn may thế nào, trò phá phách vụng về lại mang tới cho mọi người đúng thứ họ mong.' }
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

