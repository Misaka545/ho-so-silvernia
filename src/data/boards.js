// Bảng bằng chứng của mục Vụ án chính, dựng theo bảng trong game (đọc từ bản ghi màn hình ngày 23.12.2026).
// Khóa là mã vụ. Vụ tro tàn vô danh (1001) không có bảng trong game nên không có ở đây.
//
// films: lời dẫn của từng đoạn phim phát lại trên bảng, ứng với public/assets/motion/film-<mã vụ>-<số>.mp4.
// flow: các ô đi từ trái sang phải, mỗi ô là một trong ba kiểu:
//   { t, s }            tấm giấy ghi chú; t: chữ trên giấy, s: bước suy luận mà giấy dẫn tới (đếm từ 0)
//   ['key', …]          ảnh manh mối, nhiều ảnh thì xếp thành cột
//   { par: [flow, …] }  các nhánh chạy song song
const pair = (q, s, key, a) => [{ t: q, s }, [key], ...(a ? [{ t: a, s }] : [])];

export const boards = {
  1003: {
    films: [
      ['Danh tính cái xác không khớp với Grimm. Thứ chất đặc biệt kia hóa ra là chất chống cháy pha thành bùn.', 'Xem chừng có kẻ đã cố tình dàn dựng màn kịch này. Cái chết của Grimm cần một kết luận mới.'],
      ['Một nhân chứng nói đã tận mắt thấy Grimm toàn thân bốc cháy, gào thét trong đau đớn…']
    ],
    flow: [
      ['witness'],
      { t: 'Cần thu thập thêm bằng chứng ở hiện trường rồi mới có thể kết luận.', s: 0 },
      ['corpse', 'hat', 'residue', 'punk', 'shoe'],
      { t: 'Một người phụ nữ bí ẩn đã vào hẻm cùng Grimm rồi thiêu chết cậu bằng Reactor. Tuy nhiên, vẫn còn một điểm đáng ngờ…', s: 1 },
      ['substance'],
      { t: 'Thứ chất lạ không rõ thành phần này đáng để xem xét kỹ hơn. Phải điều tra thêm.', s: 2 },
      ['cause', 'age', 'fireproof'],
      { t: 'Kết quả khám nghiệm và chất chống cháy ở hiện trường cho thấy một điều: cái chết của Grimm rất đáng ngờ. Đã đến lúc dựng lại trình tự sự việc.', s: 3 },
      { t: 'Grimm không chết trong con hẻm ấy. Cậu đã trốn thoát nhờ bóng tối. Nhưng cậu trốn ai? Ai đã giúp cậu? Và nạn nhân thật sự là ai?', s: 3 }
    ]
  },
  1004: {
    films: [
      ['Kẻ trộm giả thư của Siêu trộm, hòng đổ tội cho người khác.', 'Vì thế Ngân hàng Hoàng gia đang canh phòng nghiêm ngặt, bởi vụ trộm nhắc tới trong thư sẽ diễn ra đêm nay.', 'Chẳng bao lâu nữa, danh tính thật của kẻ trộm sẽ phơi bày trước mọi người…']
    ],
    flow: [
      { par: [
        [
          { t: 'Daniel Boulden, một trong những nhà đầu tư chủ chốt của Ngân hàng Hoàng gia, từ chối hợp tác điều tra. Cách hành xử của ông có gì bất thường?', s: 0 },
          ['rail', 'maids', 'dismiss'],
          { t: 'Hẳn phải có lý do thật sự đằng sau mọi thứ Daniel Boulden chuẩn bị cho riêng đêm nay.', s: 0 }
        ],
        [
          { t: 'Dư luận nghi cho Siêu trộm thoắt ẩn thoắt hiện… nhưng hai manh mối mâu thuẫn nhau đã đánh đổ hẳn giả thuyết này.', s: 1 },
          ['card', 'file'],
          { t: 'Theo hồ sơ cảnh sát, dấu sáp trên thư là “VI”, số La Mã chỉ thứ tự những lá thư Siêu trộm đã gửi. Vậy lá mới nhất không thể vẫn mang chữ “X” từng in khắp các báo buổi sáng.', s: 1 }
        ]
      ] },
      { t: 'Siêu trộm không phải thủ phạm gây ra chuyện ở ngân hàng gần đây. Dù kẻ đứng sau là ai, lần ra tay tiếp theo có lẽ là đêm nay.', s: 1 }
    ]
  },
  1005: {
    films: [
      ['Căn phòng ứ đọng mùi thối rữa, dấu hiệu chắc chắn rằng nơi đây từng xảy ra án mạng.', 'Nạn nhân nhiều khả năng là vị thám tử đang lên, người mà Munin vẫn tìm bấy lâu nay. Nhưng hung thủ có thể là ai…?']
    ],
    flow: [
      { par: [
        [
          { t: 'Đây là hiện trường một vụ giết người, nơi vị thám tử đang lên từng dùng làm văn phòng bí mật. Ông ta đã chết thế nào?', s: 0 },
          ['fight', 'dagger', 'blood'],
          { t: 'Ông ta bị giết trong một trận vật lộn dữ dội. Hung thủ rút được dao găm của chính ông rồi đâm vào động mạch cảnh. Nguyên nhân cái chết là mất máu nhiều.', s: 0 }
        ],
        [
          { t: 'Ở Silvernia, một thám tử chuyên nghiệp bị giết là chuyện hiếm. Điều gì khiến kẻ kia ra tay?', s: 1 },
          ['board', 'safe'],
          { t: 'Ông ta đã thỏa thuận với UVW: giúp họ dọn sạch các đầu mối để đổi lấy thù lao hậu hĩnh. Chuyện làm ăn ấy lộ ra thì động cơ giết người cũng rõ.', s: 1 }
        ]
      ] },
      { t: 'Vậy ai là kẻ đứng sau cái chết của ông ta?', s: 2 },
      ['photo'],
      { t: 'Rất có thể người nữ công nhân mất tích chính là hung thủ.', s: 2 }
    ]
  },
  1006: {
    films: [
      ['Grimm, tay nhà báo giả chết, gọi đây là “vụ Cinderella”.', 'Không hoàng tử, không vũ hội, chỉ có một trận hỏa hoạn bi thảm, những thi thể cháy đen và những vết sẹo không bao giờ phai.', 'Một chuyện kinh hoàng đến thế, sao cậu lại gắn nó với truyện cổ tích?', 'Mà rốt cuộc “Cinderella” này là ai?'],
      ['Cô Lọ Lem trong cổ tích đã chết trong lửa. Từ đống tro tàn, “Cinderella” được sinh ra lần nữa.', 'Cổ tích nào? Với những người ở đáy, đến một giấc mơ đẹp cũng là quá xa xỉ.', 'Khi chuông nửa đêm điểm, một kẻ báo thù được rèn trong lò lửa sẽ chôn vùi cái ác ở cuối đường ray…']
    ],
    flow: [
      { t: 'Grimm đang điều tra vụ Cinderella, những người cần để mắt tới gồm có…', s: 0 },
      { par: [
        pair('Ảnh chụp người giàu có…', 0, 'rich'),
        pair('Ảnh chụp vị bác sĩ…', 0, 'doctor'),
        pair('Ảnh chụp một người đàn ông bí ẩn…', 0, 'man')
      ] },
      { t: 'Cả ba đều từng bắt tay với UVW theo cách nào đó. Rõ ràng “vụ Cinderella” gắn chặt với xưởng ấy. Đã đến lúc tới đó một chuyến.', s: 0 },
      ['allegory'],
      { t: 'Điều tra UVW gặp hết trở ngại này tới trở ngại khác. Rốt cuộc họ đang giấu điều gì?', s: 1 },
      ['accounts'],
      { t: 'Trong câu đố, thứ bị trộm là bạc của người giàu. Ngoài đời, câu chuyện ngụ ngôn ấy ám chỉ thứ gì?', s: 2 },
      ['high', 'raw'],
      { t: 'Xưởng lén tinh luyện Silverium độ tinh khiết cao, chính là món hàng lậu ở tâm vụ án.', s: 2 },
      { t: 'Silverium độ tinh khiết cao cực khó tuồn ra ngoài. Xưởng dùng thứ gì để chứa hàng lậu?', s: 3 },
      ['worker', 'injector', 'infirmary'],
      { t: 'Phòng y tế tiêm Silverium độ tinh khiết cao cho các nữ công nhân đau ốm, dùng cơ thể sống của họ làm vật chứa để tuồn hàng.', s: 3 },
      { t: 'Xưởng giống như chiếc két trong câu đố của Ashley, một căn phòng kín với hết lớp an ninh này tới lớp khác.', s: 4 },
      ['train', 'gate'],
      { t: 'Silverium đã ngấm vào máu thịt thì họ qua cổng an ninh mà không chuông nào reo. Khi họ chết ở nhà vì nhiễm độc, xưởng thu xác về rồi chất lên những chuyến tàu rời đi.', s: 4 },
      { t: 'Chỉ còn một câu hỏi: Silverium được lấy ra khỏi xác bằng cách nào?', s: 5 },
      { t: 'Một cách làm đê hèn, tàn bạo. Xác được đưa tới lò thiêu, đốt thành tro, chỉ còn lại Silverium nguyên vẹn.', s: 5 }
    ]
  },
  1002: {
    films: [
      ['Con kiến vội vã bò ra khỏi chiếc két.', 'Những ngày sống dưới cái bóng ấy sắp qua rồi.', 'Từ nay, cô chỉ sống cho chính mình.']
    ],
    flow: [
      { t: 'Những đồng bạc đã bị trộm bằng cách nào?', s: 0 },
      { par: [
        pair('Chủ của chiếc két là…', 0, 'rich', 'Có lẽ người giàu đã nói dối, trong két vốn chẳng có bạc?'),
        pair('Mở két bằng cách nào…?', 1, 'key', 'Liệu kẻ trộm có vào được bằng một chiếc chìa làm giả?'),
        pair('Trong két là…', 2, 'coins', 'Có lẽ những đồng bạc ở thể lỏng nên rỉ ra qua các khe?')
      ] },
      { t: 'Câu hỏi này dường như ám chỉ một điều sâu xa hơn. Biết đâu còn một lời giải khác?', s: 3 },
      ['ants'],
      { t: 'Không thể để câu chuyện kết thúc ở đây. Những người bị vùi dưới các trang sách ấy…', s: 4 },
      ['lorin', 'grimm', 'firtho'],
      { t: 'Có bạn bè giúp sức, đến một con “kiến” cũng nắm được tự do.', s: 4 }
    ]
  }
};
