export default {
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
      '- Chẳng lẽ bà bá tước bị chính bạn mình giết thật…',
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
      '- Phu nhân Eleanor… Thuốc giải có tác dụng rồi sao? Bà thấy trong người thế nào?',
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
};
