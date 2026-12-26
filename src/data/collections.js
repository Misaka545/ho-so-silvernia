// Các mục và thứ tự vụ trong từng mục.
// chapters: mục chia theo Chương, danh sách cases suy ra trong cases.js.
export const collections = [
  { id: 'vu-an-chinh', vn: 'Vụ án chính', en: 'Main Cases', chapters: [
    { no: 1, en: 'Burned to Cinders', cases: ['the-nameless-ashes-case', 'case-of-the-journalists-death', 'theft-at-the-royal-bank', 'case-of-the-rising-detectives-death', 'cinderellas-case', 'the-stolen-silver-mystery'] }
  ] },
  { id: 'ky-an-ben-le', vn: 'Kỳ án bên lề', en: 'Untold Cases', cases: ['lorins-troubles', 'death-of-a-writer', 'one-pot-parted-fates', 'in-the-name-of-love', 'out-of-the-downpour', 'between-meals', 'the-scarlet-poison', 'the-macabre-soiree', 'between-breaths', 'miracle-of-the-waterways', 'death-of-an-artist', 'the-gutter-wraith', 'the-perfect-blend', 'kith-kin-and-craftsmanship', 'descriptive-notation', 'where-theres-a-will', 'the-potted-rose', 'the-vanishing-silhouette'] },
  { id: 'suy-luan-ky-thu', vn: 'Suy luận kỳ thú', en: 'Curious Deduction', cases: ['the-resurrection-mystery'] },
  { id: 'chuyen-xua', vn: 'Chuyện xưa', en: 'Old Tales', cases: ['legend-of-the-werehound', 'extraterrestrial-tales', 'the-horseshoe-enigma'] }
];

// Đường dẫn cũ #vu-N chuyển sang id mới.
export const legacyIds = { 'vu-1': 'lorins-troubles', 'vu-2': 'death-of-a-writer', 'vu-3': 'one-pot-parted-fates', 'vu-4': 'in-the-name-of-love', 'vu-5': 'the-resurrection-mystery', 'vu-6': 'out-of-the-downpour', 'vu-7': 'between-meals', 'vu-8': 'legend-of-the-werehound', 'vu-9': 'the-scarlet-poison', 'vu-10': 'the-macabre-soiree', 'vu-11': 'between-breaths', 'vu-12': 'miracle-of-the-waterways', 'vu-13': 'death-of-an-artist', 'vu-14': 'the-gutter-wraith', 'vu-15': 'the-perfect-blend', 'vu-16': 'kith-kin-and-craftsmanship', 'vu-17': 'descriptive-notation', 'vu-18': 'where-theres-a-will', 'vu-19': 'the-potted-rose', 'vu-20': 'the-vanishing-silhouette', 'vu-21': 'extraterrestrial-tales', 'vu-22': 'the-horseshoe-enigma' };
