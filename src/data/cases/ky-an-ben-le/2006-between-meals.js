export default {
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
      '- Bánh mì kẹp tẩm độc… - Thám tử nói. - Nghe đúng là có án mạng.',
      '- Cũng không hẳn. Tôi thấy nó chỉ là bánh mì kẹp bình thường, có điều nhân bên trong thì nguy hiểm. Trông y như loại bán ngoài phố.',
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
      '- Rõ ràng đây là một vụ đầu độc có tính toán, nhưng mục tiêu có vẻ là con chó - Thám tử nói. - Người thì đâu có ăn bánh mì kẹp thịt sống.',
      'Viên cảnh sát ngẩn ra một thoáng rồi vỡ lẽ. Con chó khôn lắm, chỉ ăn thứ gì chủ đưa, nên kẻ hạ độc mới phải dùng tới cách này! Vậy giờ cậu nên điều tra gì tiếp?',
      'Các cửa tiệm gần đây bị mất trộm nhiều lần, Thám tử nhắc. Nhưng tờ cáo thị kia không nói gì tới trộm cắp, nó nói tới “ma chó săn”. Có lẽ đó mới là lý do dân ở đây ghét con chó đến vậy.',
      '- Giết con chó chỉ vì ma chó săn sao!? Vô lý quá!',
      '- Nghe như cậu rành chuyện ma chó săn lắm. Cậu là chuyên gia à?',
      'Còn xa mới tới, cậu xua tay. Nhưng hẳn cô cũng đã nghe ở Riverside dạo này xảy ra một loạt vụ dính tới thứ quái vật nửa người nửa chó. Sở vẫn đang điều tra, lời đồn thì cứ lan. Có điều những thứ ấy chắc chắn không phải chó. Theo Sở, đó là người, người bình thường, đã biến đổi theo cách nào đó.',
      'Nói tới đây thì cậu khựng lại.',
      'Thám tử dặn cậu mấy ngày tới hãy để ý mọi chuyện bất thường. Nếu kẻ đầu độc đúng là một người dân đang hoảng sợ, thì nỗi sợ ấy chưa hết đâu, và người đó sẽ còn ra tay. Viên cảnh sát nhận lời. Cậu sẽ bắt đầu từ những người than phiền về con chó nhiều nhất, xong mới tới các chủ tiệm. Lần này, cậu sẽ cố tự mình giải quyết.'
    ] }
  ],
  alt: { h: 'Khúc ai ca cho con chó dại', orig: 'Dirge for a Mad Hound', img: 'alt', p: [
    'Chọn <span class="clue">Người lang thang bị thương</span> thì câu chuyện thành ra khác. Tay chân ông đầy vết cắn, mà ở cạnh ông chỉ có một con chó. Biết đâu miếng thịt sống trong miệng nó cũng là từ người ông mà ra.',
    '- Không phải… trúng độc? Vậy con chó chết vì sao? - viên cảnh sát ngạc nhiên.',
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
};
