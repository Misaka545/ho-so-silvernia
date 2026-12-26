// Gom các vụ và đánh số. Mỗi vụ một file: cases/<mục>/<mã vụ>-<id>.js.
// Thêm vụ: tạo file, import ở đây, rồi thêm id vào collections.js.
import { collections, legacyIds } from './collections.js';
import c1001 from './cases/vu-an-chinh/1001-the-nameless-ashes-case.js';
import c1003 from './cases/vu-an-chinh/1003-case-of-the-journalists-death.js';
import c1004 from './cases/vu-an-chinh/1004-theft-at-the-royal-bank.js';
import c1005 from './cases/vu-an-chinh/1005-case-of-the-rising-detectives-death.js';
import c1006 from './cases/vu-an-chinh/1006-cinderellas-case.js';
import c1002 from './cases/vu-an-chinh/1002-the-stolen-silver-mystery.js';
import c2001 from './cases/ky-an-ben-le/2001-lorins-troubles.js';
import c2002 from './cases/ky-an-ben-le/2002-death-of-a-writer.js';
import c2003 from './cases/ky-an-ben-le/2003-one-pot-parted-fates.js';
import c2004 from './cases/ky-an-ben-le/2004-in-the-name-of-love.js';
import c2005 from './cases/ky-an-ben-le/2005-out-of-the-downpour.js';
import c2006 from './cases/ky-an-ben-le/2006-between-meals.js';
import c2007 from './cases/ky-an-ben-le/2007-the-scarlet-poison.js';
import c2008 from './cases/ky-an-ben-le/2008-the-macabre-soiree.js';
import c2009 from './cases/ky-an-ben-le/2009-between-breaths.js';
import c2010 from './cases/ky-an-ben-le/2010-miracle-of-the-waterways.js';
import c2011 from './cases/ky-an-ben-le/2011-death-of-an-artist.js';
import c2012 from './cases/ky-an-ben-le/2012-the-gutter-wraith.js';
import c2013 from './cases/ky-an-ben-le/2013-the-perfect-blend.js';
import c2014 from './cases/ky-an-ben-le/2014-kith-kin-and-craftsmanship.js';
import c2015 from './cases/ky-an-ben-le/2015-descriptive-notation.js';
import c2016 from './cases/ky-an-ben-le/2016-where-theres-a-will.js';
import c2017 from './cases/ky-an-ben-le/2017-the-potted-rose.js';
import c2018 from './cases/ky-an-ben-le/2018-the-vanishing-silhouette.js';
import c3001 from './cases/suy-luan-ky-thu/3001-the-resurrection-mystery.js';
import c4001 from './cases/chuyen-xua/4001-legend-of-the-werehound.js';
import c4002 from './cases/chuyen-xua/4002-extraterrestrial-tales.js';
import c4003 from './cases/chuyen-xua/4003-the-horseshoe-enigma.js';

const files = [
  c1001, c1003, c1004, c1005, c1006, c1002,
  c2001, c2002, c2003, c2004, c2005, c2006, c2007, c2008, c2009, c2010, c2011, c2012, c2013, c2014, c2015, c2016, c2017, c2018,
  c3001,
  c4001, c4002, c4003
];
export const cases = [];

// Mỗi mục đánh số riêng từ 01 theo thứ tự trong collections. id (đường dẫn) và code (tên ảnh) là cố định.
const roman = n => ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'][n] || String(n);
{
  for (const col of collections) if (col.chapters) col.cases = col.chapters.flatMap(ch => ch.cases);
  const byId = new Map(files.map(c => [c.id, c]));
  for (const col of collections) col.cases.forEach((id, i) => {
    const c = byId.get(id);
    if (!c) throw new Error(`collections.js có vụ "${id}" nhưng cases.js chưa import file của vụ đó.`);
    cases.push(c);
    c.no = i + 1;
    c.col = col;
    // label: số hiện trên tem và danh mục, là số Hồi nếu mục chia theo Chương.
    const ch = col.chapters?.find(x => x.cases.includes(id));
    c.label = String(ch ? c.act : c.no).padStart(2, '0');
    if (ch) {
      ch.vn = `Chương ${roman(ch.no)}`;
      c.acts = `Hồi ${roman(c.act)} · ${c.scenes}`;
      c.sub = `${ch.vn} · ${c.acts}`;
      c.chain = `${ch.vn} · ${ch.en}`;
    }
  });
}

export { collections, legacyIds };
