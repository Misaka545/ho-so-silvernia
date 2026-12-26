export default {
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
      '- Là cô… cô Thám tử…',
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
};
