export default {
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
};
