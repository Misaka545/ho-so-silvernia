export default {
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
      '- Gặp cô ở đây đúng là may quá! Cô có thể giúp chúng tôi làm rõ chuyện này.',
      'Cô là người của phu nhân Eleanor, được phu nhân cử tới chăm sóc Dersey, cháu ruột của bà. Anh vừa lên cơn hen nặng, đang thập tử nhất sinh.',
      'Mẹ Dersey và phu nhân là chị em ruột, nhưng hơn mười năm trước mẹ anh đã cắt đứt với gia đình. Phu nhân không được phép liên lạc thẳng với cháu, nên bao năm nay chỉ dõi theo anh từ xa.',
      'Đứng cạnh đó, Celine, vợ của Dersey, sụt sùi.',
      '- Tôi là vợ anh ấy, vậy mà chẳng hề hay biết trong nhà có chuyện rạn nứt ấy… Tôi làm vợ mà tệ quá.',
      '- Cô Celine, xin đừng quá khắt khe với mình - cô hầu gái an ủi. - Chỉ nhìn qua ngôi nhà xinh đẹp này cũng đủ thấy cô chăm sóc cậu ấy tận tụy tới đâu.',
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
      '- Cô điều tra xong rồi sao, Thám tử? - cô hầu gái hỏi. - Nhìn nét mặt cô thì… chẳng lẽ cô không tìm được gì?',
      '- Ngược lại là khác. Tôi đã có kết luận chắc chắn.',
      'Thám tử nói về lá thư thu hồi trước. Bình xịt trong nhà là hàng lỗi, nên khi cơn hen đã kéo tới, nó chẳng giúp được gì cho Dersey. Cô hầu gái giật mình, vì bình xịt của phu nhân Eleanor cũng do cô mua của chính hãng ấy.',
      '- Thế còn nguyên nhân thì sao? Điều gì đã khiến cậu Dersey lên cơn, trước cả khi cậu ấy với lấy bình xịt?',
      '- Vậy thì phải nói tới những sợi thực vật kỳ lạ vướng giữa các ngón tay Dersey. - Thám tử quay sang người vợ. - Cô Celine…',
      '- Thám tử cứ nói thẳng, đừng rào đón. Tôi chỉ là một người đàn bà bình thường, xuất thân nghèo hèn. Sự thật ra sao xin cứ kể ra, tôi chịu được.',
      '- Cô bình tĩnh thật đấy, ngay cả khi tôi sắp vạch trần tội ác của cô.',
      '- Tội… gì cơ!? - cô hầu gái thốt lên.',
      '- Cô cạo lớp lông tơ trên vỏ đào rồi nhồi thẳng vào bình xịt của anh ấy - Thám tử nói với Celine. - Cô biết một cú sốc như tin chứng khoán lao dốc sẽ làm anh ấy lên cơn, nên cứ để anh ấy với lấy chiếc bình chứa sẵn thứ lông tơ chết người ấy. Hung khí làm hoàn toàn từ những món đồ bình thường trong nhà. Tính toán thật thâm hiểm.',
      'Celine bật ra một tiếng cười khẽ.',
      '- Tôi vẫn nhớ ánh mắt anh ấy lúc tôi bước qua cửa. Mắt đỏ ngầu, hoảng loạn, nhìn tôi trân trân, không sao tin nổi. Trước khi kêu lên gọi hàng xóm, tôi đã giấu chiếc bình ấy vào túi, tráo bằng một chiếc bình xịt thường. Không biết lúc đó anh ấy nghĩ gì nhỉ? Anh ấy tưởng tôi đang cố cứu mình, hay đã nhận ra tôi chỉ đang dọn sạch chứng cứ?',
      'Rồi cô nhắc tới phu nhân Eleanor.',
      '- Giờ thì còn quan trọng gì nữa, phải không…? Tôi nào hay anh ấy có một người dì thương mình đến thế. Mà lại còn là một người dì giàu có. Nghĩ mà xem… Những món nợ đè nặng, ngày một đầu độc cuộc hôn nhân của chúng tôi, có khi đã chẳng thành chuyện. Giá mà tôi biết…',
      'Cô hầu gái lặng đi một lúc, rồi mới cảm ơn Thám tử đã giúp.',
      '- Cô Celine… Mời cô đi cùng tôi. Cô còn phải giải thích với phu nhân.',
      '- Tất nhiên rồi. Có bác sĩ của bà Eleanor chăm sóc, chắc chẳng bao lâu nữa Dersey sẽ qua khỏi. Vậy thì tôi chẳng còn gì phải lo nữa… Cô dẫn đường đi.'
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
};
