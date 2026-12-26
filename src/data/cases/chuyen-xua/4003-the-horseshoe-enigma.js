export default {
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
      '- … Kệ tôi - hắn giật mình đáp. - Tôi chỉ thích giật thôi!',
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
      '- Alex này, móng ngựa để xuôi thì miệng quay lên hay quay xuống? - Thám tử hỏi.',
      '- Móng ngựa đóng dưới chân ngựa, nên theo con ngựa mà nói thì xuôi là quay xuống chứ.',
      '- Nhưng người ta nhìn vào thì thấy miệng nó quay lên, đón may mắn vào nhà.',
      '- Quay lên á? Khoan đã… vậy mấy cái móng ngựa tôi vẽ… trong mắt người ta lại đều là xuôi hết sao!? - Alex ngẩn ra. - Khỉ thật… Tôi định dạy cho lũ ngốc ấy một bài học! Giờ ai cũng tưởng tôi là thánh chắc!?',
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
};
