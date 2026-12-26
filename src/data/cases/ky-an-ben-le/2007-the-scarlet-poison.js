export default {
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
      '- May quá! Tôi đang định tới văn phòng tìm cô, ai ngờ gặp ngay ở đây. Đúng là có duyên.',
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
      '- Tôi là thám tử hỗ trợ vụ này - cô nói. - Tôi có vài câu muốn hỏi.',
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
};
