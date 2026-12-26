export default {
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
};
