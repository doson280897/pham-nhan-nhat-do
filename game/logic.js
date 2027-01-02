// Luật chơi: không đụng tới giao diện, chạy được cả trong trình duyệt lẫn Node.
(function (root) {
  const SLOTS = [
    { id: 'binh', name: 'Binh khí', items: ['Binh khí sắt nguội', 'Binh khí tinh thiết', 'Binh khí huyền thiết', 'Sương Nguyệt'] },
    { id: 'giap', name: 'Áo giáp', items: ['Đạo bào vải thô', 'Áo da yêu lang', 'Giáp thanh đồng', 'Pháp y tơ băng'] },
    { id: 'non', name: 'Mũ nón', items: ['Khăn vải', 'Nón tre', 'Mũ đồng', 'Tử kim quan'] },
    { id: 'giay', name: 'Giày', items: ['Giày cỏ', 'Giày vải', 'Ủng da yêu thú', 'Hài đạp vân'] },
    { id: 'bao', name: 'Bảo vật', items: ['Bảo vật', 'Bảo vật', 'Bảo vật', 'Bảo vật'] },
  ];
  // Bốn loại vũ khí, mỗi loại đổi hẳn đòn đánh thường. R: tầm, cd: giây một đòn. Tay không thì theo lối riêng của nhân vật.
  const WEAPS = [
    { id: 'kiem', name: 'Kiếm', R: 112, cd: 0.56, mul: 0.98, wide: 1.5, note: 'Ra đòn nhanh nhất, chém vòng cung rộng, mặt nào cũng ổn', items: ['Trường kiếm sắt', 'Thanh Cương Kiếm', 'Huyền Thiết Kiếm', 'Sương Nguyệt Kiếm'] },
    { id: 'cung', name: 'Cung', R: 320, cd: 0.8, mul: 1.22, p: 3, near: 0.8, note: 'Bắn rất xa, xuyên 3 quái, yếu khi quái áp sát', items: ['Cung gỗ dâu', 'Cung sừng thú', 'Lạc Nhật Cung', 'Thiên Nhai Cung'] },
    { id: 'thuong', name: 'Thương', R: 185, cd: 0.8, mul: 1.5, note: 'Mỗi nhát nặng nhất, đâm xuyên cả hàng nhưng vệt hẹp', items: ['Giáo tre', 'Tinh Thiết Thương', 'Phá Quân Thương', 'Bàn Long Thương'] },
    { id: 'quat', name: 'Quạt', R: 126, cd: 0.74, mul: 0.98, wide: 2.4, note: 'Quét rộng gần kín vòng, đẩy lùi quái', items: ['Quạt lá', 'Quạt ngọc', 'Thiết Phiến', 'Phượng Vũ Phiến'] },
  ];
  // Bộ trang bị: mỗi map một bộ, chỉ rớt ở map đó. Đủ 2 và 3 món cộng chỉ số, đủ 5 món đổi cách đánh.
  const SETS = {
    tn: { name: 'Bộ Thất Huyền', w: 0, c: '#8fd18a', two: ['Máu +8%', { ph: 8 }], three: ['Thủ +18%', { pd: 18 }], five: 'Phản chấn: bị đánh thì dội lại quái quanh mình và hồi 2% máu' },
    hs: { name: 'Bộ Mặc Giao', w: 2, c: '#c0485a', two: ['Công +7%', { pa: 7 }], three: ['Hút máu +2,5%', { ls: 2.5 }], five: 'Giao độc: mọi đòn đánh thường làm quái trúng độc' },
    lt: { name: 'Bộ Phong Vân', w: 0, c: '#6fd6c0', two: ['Chí mạng +6%', { crit: 6 }], three: ['Tốc đánh +12%', { spd: 12 }], five: 'Kiếm trận: rút được Phi kiếm thì thêm 3 thanh, phi kiếm mạnh thêm 60%' },
    ml: { name: 'Bộ Thần Phong', w: 1, c: '#e8b05a', two: ['Tốc chạy +8%', { mv: 8 }], three: ['Công +10%', { pa: 10 }], five: 'Phong nhận: cứ 4 đòn đánh thường lại phóng 8 lưỡi gió ra quanh mình' },
    tm: { name: 'Bộ Phần Ma', w: 3, c: '#ff7a4d', two: ['Công +8%', { pa: 8 }], three: ['Hồi chiêu +8%', { cdr: 8 }], five: 'Phần ma: quái chết nổ lửa, thiêu quái đứng gần' },
    dt: { name: 'Bộ Âm La', w: 1, c: '#8affc0', two: ['Hút máu +2%', { ls: 2 }], three: ['Công +10%', { pa: 10 }], five: 'Quỷ La Phiên: quái chết có thể hóa oan hồn, bay đi cắn con gần nhất' },
    cn: { name: 'Bộ Côn Ngô', w: 2, c: '#cfd8e6', two: ['Máu +10%', { ph: 10 }], three: ['Công +8%, thủ +12%', { pa: 8, pd: 12 }], five: 'Trùng triều: đàn Phệ Kim Trùng liên tục cắn 5 quái gần nhất' },
    tc: { name: 'Bộ Băng Phách', w: 3, c: '#8fdcff', two: ['Hồi chiêu +6%', { cdr: 6 }], three: ['Công +10%, máu +8%', { pa: 10, ph: 8 }], five: 'Càn Lam Băng Diễm: đòn thường có thể đóng băng quái, quái đang choáng chịu thêm 30% sát thương' },
  };
  // Hệ vũ khí: chọn một trong bốn, chỉ cầm được vũ khí hệ đó. Đổi hệ tốn Canh Tinh, món đang cầm được luyện lại thành hệ mới nên không mất gì.
  const PATHCOST = 3, setW = (st, b) => st.path >= 0 ? st.path : SETS[b].w, fits = (st, it) => it.s !== 0 || st.path < 0 || it.w === st.path;
  function setPath(st, w) {
    if (!WEAPS[w] || w === st.path) return false;
    if (st.path >= 0 && st.pf) st.pf = 0; else if (st.path >= 0) { if (st.ct < PATHCOST) return false; st.ct -= PATHCOST; }
    st.path = w; for (const it of [st.eq[0], ...st.bag.filter(x => x.x)]) if (it && it.s === 0) it.w = w;
    return true;
  }
  const SETDROP = { mob: 0.02, elite: 0.04, chief: 0.06, boss: 0.15 };
  const setCount = eq => eq.reduce((o, it) => { if (it?.b) o[it.b] = (o[it.b] || 0) + 1; return o; }, {});
  const styleOf = st => st.path >= 0 ? st.path : st.eq[0] ? st.eq[0].w : st.hero ? -1 : 0;
  // Bảo vật chỉ rớt trong Tàng Bảo Động, mỗi món tăng mạnh một chỉ số.
  const TREAS = [
    { name: 'Lôi Phiên', st: 'pa', label: 'Công kích', v: 9 },
    { name: 'Huyền Thuẫn', st: 'pd', label: 'Thủ', v: 13 },
    { name: 'Xích Ngọc', st: 'ph', label: 'Máu', v: 10 },
    { name: 'Thất Sát Châu', st: 'crit', label: 'Chí mạng', v: 6 },
  ];
  const RARITY = [
    { name: 'Pháp khí', mul: 1 },
    { name: 'Linh khí', mul: 1.2 },
    { name: 'Pháp bảo', mul: 1.45 },
    { name: 'Linh bảo', mul: 1.75 },
  ];
  const DROP = { mob: 0.008, elite: 0.25, skin: { mob: 0.0002, chief: 0.01, boss: 0.05 } };
  // Dòng phụ. at: những ô đồ có thể ra dòng này (0 binh khí, 1 giáp, 2 mũ, 3 giày, 4 bảo vật); to: chỉ số nó cộng vào
  const AFFIX = {
    atk: { name: 'Sát thương', max: 9, to: 'pa', at: [0, 4] },
    hp: { name: 'Máu', max: 9, to: 'ph', at: [1, 2, 3, 4] },
    thu: { name: 'Thủ', max: 12, to: 'pd', at: [1, 2, 3] },
    crit: { name: 'Chí mạng', max: 7, at: [0, 2, 4] },
    cm: { name: 'Lực chí mạng', max: 18, at: [0, 2, 4] },
    spd: { name: 'Tốc đánh', max: 7, at: [0, 3] },
    ls: { name: 'Hút máu', max: 4, at: [0, 1] },
    cdr: { name: 'Hồi chiêu', max: 7, at: [2, 3, 4] },
    mv: { name: 'Tốc chạy', max: 5, at: [3] },
    bs: { name: 'Đánh trùm', max: 14, at: [0, 1, 4] },
    dh: { name: 'Sức đồng hành', max: 10, at: [1, 2, 4] },
  };
  // Phẩm chất: cùng một món có bốn phẩm, khác lực gốc (mul) và khoảng ra của dòng phụ (so với mức cao nhất)
  const PHAM = [
    { name: 'Hạ phẩm', mul: 0.9, lo: 0.35, hi: 0.6 }, { name: 'Trung phẩm', mul: 1, lo: 0.5, hi: 0.8 },
    { name: 'Thượng phẩm', mul: 1.12, lo: 0.7, hi: 0.95 }, { name: 'Cực phẩm', mul: 1.26, lo: 0.9, hi: 1 },
  ], PHRA = [[48, 34, 15, 3], [30, 39, 24, 7], [12, 38, 36, 14]]; // tỉ lệ ra từng phẩm: quái thường, trùm và bốc bảo vừa, bốc bảo cao
  // Dung luyện: Pháp bảo, Linh bảo nuốt món cùng ô, cùng loại. Sao thứ n cần DSN[n] món, mỗi sao lực gốc +6%; bậc món nuốt cao hơn thì nhận luôn bậc đó. it.sn: số món đã nuốt cho sao kế
  const DSAO = 5, DSK = 0.06, DSN = [1, 2, 3, 5, 8];
  // Cường hóa tính theo Ô ĐỒ nên thay món khác vẫn còn. Mỗi cấp lực gốc +6%, cứ bốn cấp dòng phụ mạnh thêm 10%. Hụt chỉ mất vật liệu và lần sau dễ hơn
  const CUONG = 12, CUK = 0.06, CUD = 0.1, CUTL = [100, 100, 100, 100, 85, 75, 65, 55, 50, 42, 36, 30], CUTH = [3, 5, 8, 12, 24, 36, 55, 80, 130, 210, 330, 500], CUB = 12;
  // Tám vùng đất, mỗi vùng một map vô tận riêng. lv: cảnh giới mở map. z: độ khó lúc mới vào (quà theo z), h: quái khó thêm so với z, bù phần trang bị mạnh lên. gear: khoảng cấp trang bị rớt.
  const MAPS = [
    { id: 'tn', name: 'Thiên Nam', lv: 0, z: 1, step: 1, tier: 0, bg: 0, foes: ['tac', 'soi'], boss: 'loi', books: ['moc', 'kim'], gear: [1, 8], say: 'Thôn nghèo ven sông, Dã Lang Bang và sói hoang' },
    { id: 'hs', name: 'Huyết Sắc Cấm Địa', lv: 14, z: 10, step: 1, tier: 1, bg: 2, foes: ['trung', 'thi'], boss: 'vkl', books: ['tho', 'linh'], gear: [8, 14], say: 'Cấm địa đầy độc trùng, khôi lỗi và Mặc Giao' },
    { id: 'lt', name: 'Loạn Tinh Hải', lv: 18, z: 14, h: 1, step: 1, tier: 2, bg: 5, foes: ['cua', 'xa'], boss: 'chu', books: ['thuy', 'loi'], gear: [14, 18], say: 'Biển đảo mênh mông, yêu thú và ma đạo' },
    { id: 'ml', name: 'Mộ Lan Thảo Nguyên', lv: 22, z: 18, h: 2.5, step: 1, tier: 3, bg: 9, foes: ['ky', 'phap'], boss: 'dtt', books: ['phong', 'moc'], gear: [18, 22], say: 'Quân Mộ Lan cưỡi sói và pháp sĩ các bộ lạc' },
    { id: 'tm', name: 'Trụy Ma Cốc', lv: 24, z: 20.5, h: 4, step: 1, tier: 3, bg: 1, foes: ['ma', 'thiem'], boss: 'mth', books: ['hoa', 'huyet'], gear: [22, 26], say: 'Vết nứt không gian, dung nham và cổ ma' },
    { id: 'dt', name: 'Đại Tấn', lv: 25, z: 21.8, h: 4.5, step: 1, tier: 3, bg: 6, foes: ['ala', 'sat'], boss: 'su', books: ['huyet', 'linh'], gear: [24, 28], say: 'Địa bàn Âm La Tông, oan hồn và phướn quỷ' },
    { id: 'cn', name: 'Côn Ngô Sơn', lv: 26, z: 23, h: 5, step: 1, tier: 4, bg: 8, foes: ['thach', 'dxa'], boss: 'tst', books: ['tam', 'kim'], gear: [26, 30], say: 'Tiên sơn bị phong ấn, thạch thú và dạ xoa' },
    { id: 'tc', name: 'Tiểu Cực Cung', lv: 28, z: 25, h: 5, step: 1, tier: 4, bg: 3, foes: ['tuyet', 'yeu'], boss: 'bp', books: ['thuy', 'tam'], gear: [28, 30], say: 'Cung điện băng phương bắc, bị yêu tu vây đánh' },
  ];
  const BOSSAT = 3; // cứ 3 đợt thì trùm của vùng đất ra một lần, lần sau mạnh hơn lần trước
  const mapOpen = (st, i) => !!MAPS[i] && st.lv >= MAPS[i].lv;
  const rec = (st, id) => st.rec[id] || (st.rec[id] = { k: 0, b: 0, h: 0, t: 0 }); // k: đợt xa nhất đã qua, b: số lần hạ trùm
  const FOES = {
    tac: { name: 'Bang chúng Dã Lang', hp: 1.1, atk: 0.9, cd: 1.9, sp: 62, r: 17 },
    soi: { name: 'Sói hoang', hp: 0.85, atk: 1.05, cd: 1.5, sp: 86, r: 18 },
    sat: { name: 'Oan hồn Âm La', hp: 0.8, atk: 1.25, cd: 1.7, sp: 76, r: 15 },
    thi: { name: 'Khôi lỗi cấm địa', hp: 1.35, atk: 0.95, cd: 2.1, sp: 48, r: 19 },
    tuyet: { name: 'Tuyết lang', hp: 1, atk: 1.15, cd: 1.4, sp: 94, r: 18 },
    loi: { name: 'Giả Thiên Long', hp: 8, atk: 1.7, cd: 1.8, boss: true, sp: 66, r: 34 },
    trung: { name: 'Độc trùng', hp: 0.8, atk: 0.95, cd: 1.5, sp: 80, r: 17 },
    xa: { name: 'Hải xà', hp: 0.95, atk: 1.15, cd: 1.6, sp: 78, r: 18 },
    ky: { name: 'Kỵ binh Mộ Lan', hp: 1.05, atk: 1.15, cd: 1.5, sp: 96, r: 20 },
    phap: { name: 'Pháp sĩ Mộ Lan', hp: 0.8, atk: 1.05, cd: 1.8, sp: 56, r: 16, shoot: 3.4 },
    thiem: { name: 'Hỏa thiềm', hp: 1.35, atk: 1.1, cd: 1.9, sp: 54, r: 19, shoot: 4.2 },
    thach: { name: 'Thạch thú', hp: 1.5, atk: 1.1, cd: 1.8, sp: 60, r: 19 },
    dxa: { name: 'Dạ xoa', hp: 0.9, atk: 1.25, cd: 1.4, sp: 92, r: 17 },
    dtt: { name: 'Trọng Thần Sư', hp: 9, atk: 1.8, cd: 1.5, boss: true, sp: 62, r: 34 },
    tst: { name: 'Ngân Sí Dạ Xoa', hp: 11, atk: 1.9, cd: 1.5, boss: true, sp: 52, r: 38 },
    ma: { name: 'Ma tu Quỷ Linh Môn', hp: 0.95, atk: 1.2, cd: 1.5, sp: 72, r: 16 },
    cua: { name: 'Hải giải', hp: 1.3, atk: 1, cd: 1.7, sp: 64, r: 19 },
    tien: { name: 'Thiên binh', hp: 1.15, atk: 1.15, cd: 1.5, sp: 78, r: 16 },
    su: { name: 'Phòng Tông Chủ', hp: 9, atk: 1.7, cd: 1.5, boss: true, sp: 70, r: 32 },
    vkl: { name: 'Mặc Giao', hp: 10, atk: 1.8, cd: 1.5, boss: true, sp: 50, r: 36 },
    mth: { name: 'Vương Thiền', hp: 8.5, atk: 1.9, cd: 1.5, boss: true, sp: 72, r: 32 },
    cgv: { name: 'Cự Giải Vương', hp: 11, atk: 1.8, cd: 1.5, boss: true, sp: 58, r: 40 },
    ttg: { name: 'Thiên Tướng', hp: 9.5, atk: 1.9, cd: 1.5, boss: true, sp: 70, r: 34 },
    ala: { name: 'Đệ tử Âm La Tông', hp: 1.1, atk: 1.15, cd: 1.5, sp: 74, r: 16 },
    yeu: { name: 'Yêu tu Vạn Yêu Cốc', hp: 1.1, atk: 1.2, cd: 1.5, sp: 84, r: 17, shoot: 4.4 },
    bp: { name: 'Băng Phượng', hp: 11, atk: 1.9, cd: 1.5, boss: true, sp: 70, r: 38 },
    chu: { name: 'Cực Âm Tổ Sư', hp: 9.5, atk: 1.8, cd: 1.5, boss: true, sp: 60, r: 34 },
  };
  // Chiêu 1 luôn phá được đòn gồng. mul: lực đánh, brk: lực khi phá gồng, heal: phần máu hồi,
  // stun: giây choáng, psn: lực độc trong 4 giây, buff: [loại, giây].
  // Tên hai nhân vật chính chỉ đặt ở đây (mượn từ truyện, cần đổi nếu phát hành công khai).
  const HEROES = [
    { id: 'kiem', name: 'Hàn Lập', job: 'Kiếm tu', need: 1, atk: 1, hp: 1, spd: 0, crit: 0, say: 'Cân bằng, dễ dùng', skills: [
      { name: 'Phá Phong', cd: 5, mul: 2.4, brk: 4, stun: 2, note: 'Đâm xuyên một đường, phá gồng' },
      { name: 'Vạn Kiếm', cd: 9, all: 1, mul: 1.7, note: 'Kiếm rơi quanh người' },
      { name: 'Hộ Thể', cd: 15, self: 1, heal: 0.25, buff: ['thu', 5], note: 'Hồi máu, giảm nửa đòn' },
      { name: 'Kiếm Vực', cd: 14, all: 1, mul: 1.3, stun: 1.6, note: 'Choáng quái quanh người' },
      { name: 'Khai Thiên', cd: 22, one: 1, mul: 6, note: 'Bổ thẳng con mạnh nhất' },
      { name: 'Tích Tà Thần Lôi', cd: 12, kn: 'loi', mul: 3.2, stun: 0.7, n: 10, note: 'Sét vàng nhảy qua 10 con' },
      { name: 'Thanh Trúc Kiếm Trận', cd: 24, kn: 'tran', mul: 0.9, t: 6, note: 'Vòng kiếm theo người chém 6 giây' }] },
    { id: 'van', name: 'Nam Cung Uyển', job: 'Châm tu', need: 1, atk: 0.92, hp: 0.86, spd: 25, crit: 12, say: 'Đánh nhanh, máu mỏng', skills: [
      { name: 'Phi Châm', cd: 3.6, mul: 2, brk: 3.2, stun: 1.6, note: 'Phóng xuyên một đường, phá gồng' },
      { name: 'Mưa Hoa', cd: 9, all: 1, mul: 0.9, psn: 1.5, note: 'Quái quanh người trúng độc' },
      { name: 'Ảnh Bộ', cd: 14, self: 1, heal: 0.12, buff: ['ne', 3.5], note: 'Né mọi đòn 3,5 giây' },
      { name: 'Thiên La', cd: 13, all: 1, mul: 0.9, stun: 1.3, psn: 1, note: 'Choáng và độc quanh người' },
      { name: 'Đoạt Mệnh', cd: 19, one: 1, mul: 5, note: 'Nhắm con mạnh nhất' },
      { name: 'Nguyệt Luân', cd: 11, kn: 'trang', mul: 2.5, t: 1.5, note: 'Trăng khuyết bay ra rồi quay về' },
      { name: 'Tố Nữ Luân Hồi', cd: 23, kn: 'hut', mul: 7, heal: 0.15, t: 1.2, note: 'Hút quái lại rồi nổ, hồi máu' }] },
  ];
  // Thang tu vi: Luyện Khí có 13 tầng, mỗi đại cảnh giới sau có 4 tiểu cảnh giới.
  const REALMS = ['Luyện Khí', 'Trúc Cơ', 'Kết Đan', 'Nguyên Anh', 'Hóa Thần', 'Luyện Hư', 'Hợp Thể', 'Đại Thừa', 'Chân Tiên', 'Kim Tiên', 'Thái Ất', 'Đại La', 'Đạo Tổ'];
  // Đột phá đại cảnh giới: mỗi lần mở thêm một chiêu, tới Hóa Thần đủ bảy; từ Nguyên Anh mọi chiêu còn mạnh thêm 8%.
  const SKN = lv => lv ? Math.min(7, 3 + realm(lv)) : 1, SKP = lv => 1 + 0.08 * Math.max(0, realm(lv) - 2);
  const SUBS = ['sơ kỳ', 'trung kỳ', 'hậu kỳ', 'đại viên mãn'];
  const QI = 13, LASTLV = QI + (REALMS.length - 1) * SUBS.length, MAXLV = QI + 4 * SUBS.length; // phần hạ giới dừng ở Hóa Thần đại viên mãn; LASTLV để dành cho Linh Giới
  const realm = lv => lv <= QI ? 0 : 1 + Math.floor((lv - QI - 1) / 4);
  const lvName = lv => !lv ? 'Phàm nhân' : lv <= QI ? 'Luyện Khí tầng ' + lv : REALMS[realm(lv)] + ' ' + SUBS[(lv - QI - 1) % 4];
  const isGate = lv => !lv || lv < MAXLV && realm(lv + 1) > realm(lv); // bình cảnh: phải tự đột phá
  // Các hệ tu luyện đã chơi được: luyện thể và thần thức tốn linh thạch, luyện đan tốn linh thảo.
  const ARTS = {
    the: { name: 'Luyện thể', per: 'Mỗi tầng: máu +4%, thủ +2', max: 30 },
    than: { name: 'Thần thức', per: 'Mỗi tầng: công +3%, tầm hút +3%, đột phá +1%', max: 30 },
  };
  // tầng luyện thể, thần thức mở dần theo từng tiểu cảnh giới; st.am giữ nguyên tầng của bản lưu cũ
  const artMax = st => Math.max(st.am || 0, st.lv <= QI ? 10 : Math.min(30, 10 + Math.ceil((st.lv - QI) * 1.25)));
  /* nguyên liệu: linh thạch dùng chung, còn mỗi loại nâng cấp có đúng một nguyên liệu riêng. st.nl = { cot, hon, dan } */
  const NL = {
    cot: { name: 'Yêu cốt', use: 'Luyện thể', at: 'tinh anh ở mọi vùng' },
    hon: { name: 'Dưỡng Hồn Mộc', use: 'Thần thức', at: 'thủ lĩnh cuối mỗi đợt' },
    dan: { name: 'Hoàng Long Đan', use: 'Đồng hành lên cấp', at: 'thủ lĩnh, trùm và nhiệm vụ ngày' },
  }, nlArt = n => Math.round(2.9 * Math.pow(1.2, n)), nlComp = c => Math.round(1.8 * Math.pow(1.15, c.lv)), nlNgay = st => 4 + 3 * Math.max(0, realm(st.lv)), ARTNL = { the: 'cot', than: 'hon' };
  const artCost = n => Math.round(24 * Math.pow(1.3, n)), artOk = (st, k) => st[k] < artMax(st) && st.stone >= artCost(st[k]) && st.nl[ARTNL[k]] >= nlArt(st[k]), compOk = (st, c) => c.lv < CLV && st.stone >= compCost(c) && st.nl.dan >= nlComp(c);
  const PILLS = {
    khi: { name: 'Tụ Linh Đan', herb: 12, stone: 0 },
    dot: { name: 'Phá Cảnh Đan', herb: 30, stone: 60 },
  };
  // Linh căn: chỉ số cộng cho nhân vật chính ở cấp 1, và skill hỗ trợ tự thi triển.
  const ROOTS = [
    { id: 'kim', name: 'Kim', st: 'pa', v: 5, label: 'Sát thương', sk: 'Kim Nhận', fx: 'hit', p: 1.5, cd: 8, note: 'chém quái ở gần' },
    { id: 'moc', name: 'Mộc', st: 'ph', v: 6, label: 'Máu', sk: 'Hồi Xuân', fx: 'heal', p: 0.06, cd: 11, note: 'hồi máu' },
    { id: 'thuy', name: 'Thủy', st: 'cdr', v: 3, label: 'Hồi chiêu', sk: 'Thủy Kính', fx: 'cd', p: 1, cd: 10, note: 'giảm thời gian chờ chiêu' },
    { id: 'hoa', name: 'Hỏa', st: 'crit', v: 2.5, label: 'Chí mạng', sk: 'Liệt Hỏa', fx: 'burn', p: 0.8, cd: 10, note: 'đốt một đám quái' },
    { id: 'tho', name: 'Thổ', st: 'pd', v: 8, label: 'Thủ', sk: 'Thạch Thuẫn', fx: 'shield', p: 0.08, cd: 12, note: 'tạo khiên đỡ đòn' },
  ];
  const QUAL = ['Đơn linh căn', 'Nhị linh căn', 'Tam linh căn', 'Tứ linh căn', 'Ngũ linh căn'];
  const ROLL = [45, 30, 16, 7, 2], PITY = 40, COMPS = 27, CLV = 30;
  // Đồng hành: nhân vật phụ trong Phàm Nhân Tu Tiên, mỗi người chỉ có một. at: map phải mở thì mới gặp. Càng nhiều linh căn càng hiếm.
  const MEN = {
    truong: { name: 'Trương Thiết', g: 0, roots: [4], at: 'tn', say: 'Bạn đồng môn ở Thần Thủ Cốc, luyện Tượng Giáp Công nên da thịt cứng như sắt.' },
    hoan: { name: 'Mặc Thải Hoàn', g: 1, roots: [1], at: 'tn', say: 'Con gái Mặc Đại Phu, lanh lợi hay cười, từng gọi Hàn Lập là sư huynh.' },
    chung: { name: 'Chung Vệ Nương', g: 1, roots: [2], at: 'tn', say: 'Sư tỷ cùng thầy ở Hoàng Phong Cốc, nhanh nhẹn và thẳng tính.' },
    mong: { name: 'Tống Mông', g: 0, roots: [0], at: 'tn', say: 'Sư huynh cùng thầy, mê đánh nhau hơn mê ăn.' },
    tinh: { name: 'Lưu Tĩnh', g: 0, roots: [3], at: 'tn', say: 'Sư huynh chính trực, thấy chuyện bất bình là ra tay.' },
    le: { name: 'Lệ Phi Vũ', g: 0, roots: [0, 2], at: 'tn', say: 'Người bạn thật lòng duy nhất ở Thất Huyền Môn, đao pháp nhanh như gió.' },
    te: { name: 'Tề Vân Tiêu', g: 0, roots: [0, 4], at: 'tn', say: 'Thợ luyện khí tài hoa, một lòng với Tân Như Âm.' },
    hac: { name: 'Lôi Vạn Hạc', g: 0, roots: [0, 3], at: 'tn', say: 'Sư bá ở Hoàng Phong Cốc, giỏi lôi pháp, tính nóng mà tốt bụng.' },
    lyhn: { name: 'Lý Hóa Nguyên', g: 0, roots: [3, 4], at: 'tn', say: 'Sư phụ ở Hoàng Phong Cốc, nghiêm mà thương học trò.' },
    huyen: { name: 'Đổng Huyên Nhi', g: 1, roots: [2, 3], at: 'tn', say: 'Sư tỷ kiêu kỳ, giỏi mị thuật, về sau vào Hợp Hoan Tông.' },
    ham: { name: 'Hạm Vân Chi', g: 1, roots: [1, 4], at: 'tn', say: 'Nữ tu Ngự Linh Tông hiền lành, nuôi linh thú rất khéo.' },
    am: { name: 'Tân Như Âm', g: 1, roots: [1, 2, 4], at: 'tn', say: 'Thân thể yếu ớt nhưng là thiên tài trận pháp.' },
    lenh: { name: 'Lệnh Hồ Lão Tổ', g: 0, roots: [0, 1, 3, 4], at: 'tn', say: 'Nguyên Anh lão tổ của Hoàng Phong Cốc, cáo già nhìn xa.' },
    huong: { name: 'Hướng Chi Lễ', g: 0, roots: [0, 1, 2, 3, 4], at: 'tn', say: 'Giả làm ông lão xuề xòa, thật ra là cao nhân Hóa Thần.' },
    yen: { name: 'Trần Xảo Thiến', g: 1, roots: [1, 3], at: 'hs', say: 'Sư tỷ dịu dàng ở Hoàng Phong Cốc, giữ tình cảm trong lòng rất lâu.' },
    luc: { name: 'Khúc Hồn', g: 0, roots: [4], at: 'tn', say: 'Thân xác Trương Thiết được luyện thành, lầm lì đi theo che chở.' },
    nguyet: { name: 'Nguyên Dao', g: 1, roots: [0, 1, 2], at: 'lt', say: 'Nữ tán tu ở Loạn Tinh Hải, xinh đẹp mà cứng cỏi.' },
    tu: { name: 'Văn Tư Nguyệt', g: 1, roots: [1, 2], at: 'lt', say: 'Nữ đệ tử Diệu Âm Môn, dịu dàng, giỏi âm luật.' },
    mai: { name: 'Mai Ngưng', g: 1, roots: [1, 2, 4], at: 'lt', say: 'Cô gái nhỏ mang thể chất hiếm, trầm lặng và kiên nhẫn.' },
    linh: { name: 'Tử Linh', g: 1, roots: [0, 1, 2, 3], at: 'lt', say: 'Con gái môn chủ Diệu Âm Môn, đẹp nhất Loạn Tinh Hải, thông minh tuyệt đỉnh.' },
    lang: { name: 'Lăng Ngọc Linh', g: 1, roots: [0, 2, 3, 4], at: 'lt', say: 'Thiếu chủ Tinh Cung, hay cải trang nam, phong thái hơn người.' },
    ngan: { name: 'Ngân Nguyệt', g: 1, roots: [0, 1, 2, 3, 4], at: 'lt', say: 'Linh hồn hồ ly trong pháp bảo, tinh nghịch mà trung thành.' },
    phai: { name: 'Mộ Phái Linh', g: 1, roots: [1, 2, 3], at: 'ml', say: 'Nữ tu Lạc Vân Tông trông coi dược viên, ôn hòa mà bền chí.' },
    lac: { name: 'Lữ Lạc', g: 0, roots: [0, 1, 4], at: 'ml', say: 'Trưởng lão Lạc Vân Tông, điềm đạm, luôn đỡ lời cho bạn.' },
    ngoc: { name: 'Tống Ngọc', g: 1, roots: [0, 1, 2, 4], at: 'ml', say: 'Thiên tài Lạc Vân Tông, lạnh lùng, kiêu hãnh.' },
    nguy: { name: 'Ngụy Vô Nhai', g: 0, roots: [0, 1, 3, 4], at: 'ml', say: 'Đại tu sĩ đứng đầu Cửu Quốc Minh, dùng độc xuất thần.' },
    daidien: { name: 'Đại Diễn Thần Quân', g: 0, roots: [0, 1, 2, 3, 4], at: 'ml', say: 'Tổ sư khôi lỗi, miệng độc nhưng dạy hết những gì mình biết.' },
    bach: { name: 'Bạch Dao Di', g: 1, roots: [0, 1, 2, 4], at: 'dt', say: 'Trưởng lão Tiểu Cực Cung, băng pháp tinh thuần.' },
  };
  const UPM = 15, NPC = { yen: { at: ['hs', 'k', 1] }, luc: { at: ['tn', 'k', 5] }, nguyet: { at: ['lt', 'k', 1] } }; // ba người tự tới theo cốt truyện; UPM: số lần gặp lại tối đa, đủ cho 5 sao tối đa
  const men = st => Object.keys(MEN).filter(k => mapOpen(st, MAPS.findIndex(m => m.id === MEN[k].at)) && (!NPC[k] || st.comp.some(c => c.look === k)) && (k !== 'truong' || !st.npc.includes('luc'))); // Khúc Hồn là thân xác Trương Thiết: có người này thì thôi người kia
  // Linh trùng và linh thú, loài do game tự đặt. Dị bản mạnh gấp 1,6.
  const PETS = [
    { id: 'nghi', name: 'Phệ Kim Trùng', di: 'Tam Sắc Phệ Kim Trùng', kind: 'Linh trùng', st: 'pa', v: 6, label: 'Sát thương', fx: 'hit', p: 1.6, cd: 6, note: 'cắn quái ở gần' },
    { id: 'diep', name: 'Lôi Văn Điệp', di: 'Thiên Lôi Điệp', kind: 'Linh trùng', st: 'crit', v: 4, label: 'Chí mạng', fx: 'stun', p: 1.1, cd: 9, note: 'làm choáng một đám, phá gồng' },
    { id: 'tam', name: 'Bích Tơ Tằm', di: 'Nguyệt Tơ Tằm', kind: 'Linh trùng', st: 'ph', v: 7, label: 'Máu', fx: 'heal', p: 0.06, cd: 9, note: 'hồi máu' },
    { id: 'hat', name: 'Xích Vĩ Hạt', di: 'Minh Hỏa Hạt', kind: 'Linh trùng', st: 'pa', v: 5, label: 'Sát thương', fx: 'burn', p: 0.9, cd: 9, note: 'đốt độc một đám quái' },
    { id: 'ho', name: 'Song Vĩ Hồ', di: 'Ngân Nguyệt Hồ', kind: 'Linh thú', st: 'cdr', v: 5, label: 'Hồi chiêu', fx: 'cd', p: 1.2, cd: 9, note: 'giảm thời gian chờ chiêu' },
    { id: 'quy', name: 'Thạch Giáp Quy', di: 'Huyền Băng Quy', kind: 'Linh thú', st: 'pd', v: 12, label: 'Thủ', fx: 'shield', p: 0.09, cd: 11, note: 'tạo khiên đỡ đòn' },
  ];
  const PLV = 20, PETCAP = 40, MUT = 1.6, TRU = 1.25, GOP = 4; // linh thú ba bậc: thường, trung (tr), dị bản (mut). Gộp GOP con cùng loại cùng bậc thì lên một bậc
  // Trong một map, hạ đủ quái là qua một đợt. Ba loại đợt thay phiên: nhiều đan, nhiều trang bị, rồi tới trùm (có trứng, linh nhục).
  // Cấp trang bị rớt không vượt quá sức của cảnh giới đang có, dù đánh sâu tới đâu.
  const gearCap = lv => lv <= QI ? 1 + Math.floor(lv * 0.55) : [9, 11, 12, 14, 15, 16, 17, 18, 19, 21, 23, 26, 27, 28, 29, 30][lv - QI - 1] || 30;
  const KN6 = 1.06, KN7 = 1.14; // quái vùng Nguyên Anh, Hóa Thần dày máu hơn để cân với hai chiêu lớn
  function stage(i, k, h = MAPS[i].h || 0) {
    const M = MAPS[i], z = M.z + (k - 1) * M.step, q = (z - 11) / 4, low = z < 10.5, qh = (z + h - 11) / 4;
    return { i, k, kind: (k - 1) % 3, tier: M.tier, name: M.name, bg: M.bg, foes: [M.foes[(k - 1) % 2], M.foes[(k - 1) % 2], M.foes[k % 2]], boss: k % BOSSAT ? null : M.boss,
      H: (low ? 32 * Math.pow(1.5, z - 1) : 2300 * Math.pow(2.42, qh)) * (1 + 0.85 * i / 7) * (i > 5 ? KN7 : i > 2 ? KN6 : 1), A: low ? 5.5 * Math.pow(1.43, z - 1) : 300 * Math.pow(2.4, qh),
      xp: low ? 5 * (1 + 0.35 * (z - 1)) : 17 * Math.pow(1.32, q), st: low ? 2 + z : 10 * Math.pow(1.6, q), lv: Math.min(M.gear[1], M.gear[0] + Math.floor((k - 1) / 2)) };
  }
  // Trấn Yêu Tháp: năm tầng một khu, mỗi khu là một vùng đất, tầng thứ năm là trùm. Qua tầng nào ghi tầng đó (st.thap), hết 40 tầng thì quay lại vùng đầu và mạnh dần mãi
  const thapMap = F => Math.floor((F - 1) / 5) % MAPS.length;
  function thapTang(F) {
    const i = thapMap(F), M = MAPS[i], j = (F - 1) % 5, z = F > 40 ? 29.4 + (F - 41) * 0.45 : M.z + 1 + j * ((MAPS[i + 1]?.z ?? M.z + 3.5) - M.z) / 5, T = MAPS[F > 40 ? 7 : i], D = stage(i, z - M.z + 1, T.h); if (F > 40) D.H *= 1.85 / (1 + 0.85 * i / 7); // trên tầng 40 mọi khu dày máu như vùng cuối, để tầng sau luôn khó hơn tầng trước
    return Object.assign(D, { k: F, kind: j % 3, name: 'Trấn Yêu Tháp', foes: M.foes, boss: j === 4 ? M.boss : null, tier: T.tier, lv: Math.min(T.gear[1], T.gear[0] + j) });
  }
  // Đại yêu của tuần: mỗi thứ hai đổi một trùm và một luật. Chỉ có trùm, ba phút, máu và công theo cảnh giới người chơi. Thắng lần đầu trong tuần mới có thưởng
  const TUANL = [{ k: 'nhanh', name: 'Cuồng Phong', note: 'Lao nhanh hơn, ra đòn liên tục' }, { k: 'vong', name: 'Song Hoàn', note: 'Sau mỗi đòn bắn thêm hai vòng đạn' }, { k: 'goi', name: 'Triệu Hoán', note: 'Cứ vài đòn lại gọi bầy quái' }, { k: 'hut', name: 'Phệ Huyết', note: 'Đánh trúng ngươi thì hồi máu' }, { k: 'khien', name: 'Hộ Thể', note: 'Mỗi chặng máu có thêm một lớp khiên' }];
  const TUANR = 2, TUANG = 180, TUANH = { 2: 4.6e7, 3: 2.15e8, 4: 8.3e8 }, TUANA = { 2: 1500, 3: 4300, 4: 13500 }, TUANK = { nhanh: 1.5, vong: 1.42, goi: 0.56, hut: 0.96, khien: 1.27 };
  const tuanSo = t => { const d = new Date(t); return Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5 + 3) / 7); }; // tuần bắt đầu từ thứ hai, theo giờ của máy
  const tuanMo = st => realm(st.lv) >= TUANR, tuanNay = t => { const w = tuanSo(t), L = TUANL[w % 5]; return { w, map: w % MAPS.length, k: L.k, name: L.name, note: L.note }; }, tuanCo = (st, t) => tuanMo(st) && st.tw < tuanSo(t);
  function tuanTang(st, T) { const M = MAPS[T.map], F = FOES[M.boss], R = Math.min(4, realm(st.lv)), D = stage(T.map, 3); return Object.assign(D, { kind: 2, name: 'Đại yêu', boss: M.boss, tier: R, lv: gearCap(st.lv), H: TUANH[R] * TUANK[T.k] / F.hp, A: TUANA[R] / F.atk }); }
  const thapQua = (st, F) => ({ stone: Math.round(rollCost(st) * (F % 5 ? 5 : 12)), ...(F % 5 ? { khi: 1 } : { lenh: 3, ct: 2, manh: baoMo(st) ? 3 : 0 }) });
  // Công pháp: rớt từ thủ lĩnh, giữ mãi, trùng thì thành tàn quyển để lên tầng.
  const ARTBOOK = {
    moc: { name: 'Trường Xuân Công', note: n => `Mỗi giây hồi ${dec(0.25 * n)}% máu` },
    hoa: { name: 'Liệt Dương Kinh', note: n => `Thiêu quái đứng sát người, ${20 + 12 * n}% công mỗi giây` },
    thuy: { name: 'Huyền Thủy Công', note: n => `Hồi chiêu +${3 * n}%` },
    kim: { name: 'Canh Kim Kiếm Điển', note: n => `Rút được Phi kiếm thì thêm ${1 + Math.floor(n / 4)} thanh, phi kiếm mạnh thêm ${15 * n}%` },
    tho: { name: 'Hậu Thổ Chân Kinh', note: n => `Thủ +${10 * n}%` },
    phong: { name: 'Truy Phong Bộ', note: n => `Chạy nhanh hơn ${4 * n}%` },
    linh: { name: 'Thôn Linh Pháp', note: n => `Linh khí hút được +${10 * n}%` },
    loi: { name: 'Lôi Đình Chú', note: n => `Rút được Lôi quyết thì thêm một tia, sét mạnh thêm ${15 * n}%` },
    huyet: { name: 'Phệ Huyết Quyết', note: n => `Hút máu +${dec(1.5 * n)}%` },
    tam: { name: 'Phân Tâm Quyết', note: n => `Nhân vật phụ và linh thú mạnh thêm ${10 * n}%` },
  };
  // Ngoại trang: chỉ đổi diện mạo, không cộng chỉ số. Hình vẽ nằm trong art.js.
  const SKINS = { lien: 'Hồng Liên Y', loan: 'Thanh Loan Vũ Y', da: 'Dạ Hành Phục', ho: 'Tuyết Hồ Cừu', long: 'Kim Long Bào', dien: 'Tử Điện Chiến Giáp', truc: 'Trúc Ảnh Y', nguyet: 'Huyết Nguyệt Y' };
  // Mỗi bộ chỉ có một nơi rớt: đúng con đó, trong đúng map đó. Hoàn toàn hên xui, không đếm lượt, không bảo đảm. Hai bộ chưa có map sẽ rớt ở đợt map sau.
  const SKINFROM = { da: { map: 'tn', foe: 'tac' }, truc: { map: 'hs', foe: 'vkl' }, loan: { map: 'lt', foe: 'chu' }, dien: { map: 'ml', foe: 'dtt' }, lien: { map: 'tm', foe: 'mth' }, long: { map: 'cn', foe: 'tst' }, ho: { map: 'tc', foe: 'bp' }, nguyet: { map: 'dt', foe: 'su' } };
  const skinOf = (i, foe) => Object.keys(SKINFROM).find(k => SKINFROM[k].foe === foe && SKINFROM[k].map === MAPS[i].id);
  const EVO = {
    kiem: { with: 'toc', name: 'Vạn Kiếm Quy Tông', note: 'Vòng kiếm rộng gấp rưỡi, sát thương gấp 2,5' },
    set: { with: 'chieu', name: 'Cửu Thiên Lôi Kiếp', note: 'Sét nhiều gấp đôi và nổ lan' },
    hoa: { with: 'tam', name: 'Phần Thiên Hỏa', note: 'Cầu lửa nổ rộng gấp rưỡi, mạnh gấp đôi' },
    bang: { with: 'mau', name: 'Băng Phong Thiên Lý', note: 'Đóng băng cả màn hình, sát thương gấp 4' },
  };
  const dec = v => String(Math.round(v * 100) / 100).replace('.', ',');
  const ALV = 9, bookNeed = n => 1 + n, bookSeats = st => Math.min(5, 2 + realm(st.lv));
  const book = (st, k) => st.bookOn.slice(0, bookSeats(st)).includes(k) && st.book[k] ? st.book[k].lv : 0;
  function gainBook(st, k) { if (st.book[k]) st.book[k].n++; else { st.book[k] = { lv: 1, n: 0 }; if (st.bookOn.length < bookSeats(st)) st.bookOn.push(k); } }
  function upBook(st, k) { const b = st.book[k]; if (!b || b.lv >= ALV || b.n < bookNeed(b.lv)) return false; b.n -= bookNeed(b.lv); b.lv++; return true; }
  function useBook(st, k) { const i = st.bookOn.indexOf(k); if (i >= 0) st.bookOn.splice(i, 1); else if (st.book[k]) { st.bookOn = st.bookOn.slice(0, bookSeats(st) - 1); st.bookOn.push(k); } }
  const rarityAt = (t, boss) => { const g = Math.max(0, t - 1) + (boss && t ? 1 : 0), p = 4 + t + (boss ? 6 : 0), b = 20 + t + (boss ? 12 : 0); return [100 - b - p - g, b, p, g]; }; // Luyện Khí chưa rớt Linh bảo
  const dropAt = t => ({ khi: Math.min(98, 50 + 4 * t), dot: 10 + 1.5 * t, bao: 25 + 3 * t, egg: 40 + 3 * t, mut: 0.2 + 0.15 * t, tr: 4 + t, lenh: 15 + t, book: 30 + t });
  const BAG = 60, MERGE = 3;
  let rnd = Math.random;
  const pick = a => a[Math.floor(rnd() * a.length)];
  const between = (a, b) => a + (b - a) * rnd();

  function rollRarity(rates) {
    let x = rnd() * 100;
    for (let i = 0; i < 4; i++) if ((x -= rates[i]) < 0) return i;
    return 0;
  }
  function makeItem(st, lv, r, slot, set, luck = 0) {
    if (set) { slot = slot ?? Math.floor(rnd() * 5); r = Math.max(1, r); }
    const s = slot ?? Math.floor(rnd() * 4), p = rollRarity(PHRA[luck]), Q = PHAM[p], af = [], keys = Object.keys(AFFIX).filter(k => AFFIX[k].at.includes(s));
    while (af.length < r) {
      const k = keys.splice(Math.floor(rnd() * keys.length), 1)[0];
      af.push([k, Math.max(1, Math.round(AFFIX[k].max * between(Q.lo, Q.hi)))]);
    }
    const it = { id: st.nextId++, s, r, lv, k: s === 4 ? Math.floor(rnd() * 4) : 0, p, af };
    if (s === 0) it.w = set ? setW(st, set) : st.path >= 0 && rnd() < 0.85 ? st.path : Math.floor(rnd() * 4); // phần lớn rớt đúng hệ đang theo
    if (set) it.b = set;
    return it;
  }
  const phamK = it => PHAM[it.p].mul * (1 + DSK * (it.sa || 0)) * (it.x ? 1.05 : 1);
  function itemBase(it, c = 0) { // c: cấp cường hóa của ô đang mặc món này
    const P = phamK(it) * (1 + CUK * c), k = (1 + 0.26 * (it.lv - 1)) * RARITY[it.r].mul * P;
    if (it.s === 4) return { [TREAS[it.k].st]: Math.round(TREAS[it.k].v * RARITY[it.r].mul * P * (1 + 0.02 * (it.lv - 1))) };
    if (it.s === 0) return { atk: Math.round((6 + 0.16 * it.lv) * k * 10) / 10 };
    if (it.s === 1) return { hp: Math.round((34 + 0.5 * it.lv) * k), def: Math.round(3.4 * k) };
    if (it.s === 2) return { hp: Math.round((18 + 0.3 * it.lv) * k), def: Math.round(5.6 * k) };
    return { hp: Math.round(14 * k), spd: Math.round(3 + 2.4 * RARITY[it.r].mul * P), mv: Math.round(1 + 2 * RARITY[it.r].mul * PHAM[it.p].mul) };
  }
  const dongPhu = (it, c = 0) => it.af.map(([k, v]) => [k, Math.round(v * (1 + CUD * Math.floor(c / 4)) * 10) / 10]);
  /* cường hóa: st.cu = cấp từng ô, st.cf = số lần hụt liền của ô, st.thiet = Huyền Thiết (bán đồ thừa, hạ trùm) */
  const cuMax = st => st.lv <= QI ? 4 : Math.min(CUONG, 4 + Math.ceil((st.lv - QI) / 2)), thietOf = it => [1, 2, 6, 18][it.r] + (it.p > 1 ? it.r : 0);
  const cuGia = (st, s) => { const c = st.cu[s]; return c >= CUONG ? null : { thiet: CUTH[c], stone: Math.round(rollCost(st) * (0.25 + 0.15 * c)), tl: Math.min(100, CUTL[c] + CUB * st.cf[s]) }; };
  const cuOk = (st, s) => { const g = cuGia(st, s); return !!g && !!st.eq[s] && st.cu[s] < cuMax(st) && st.thiet >= g.thiet && st.stone >= g.stone; };
  function cuongHoa(st, s) { if (!cuOk(st, s)) return null; const g = cuGia(st, s), ok = rnd() * 100 < g.tl; st.thiet -= g.thiet; st.stone -= g.stone; if (ok) { st.cu[s]++; st.cf[s] = 0; } else st.cf[s]++; return ok; }
  /* dung luyện: món chính phải từ Pháp bảo, món nuốt cùng ô và không thấp loại hơn; ưu tiên nuốt món kém nhất mà vẫn nâng được */
  const moi = (st, it) => it.r < 2 ? [] : st.bag.filter(x => x !== it && x.s === it.s && x.r === it.r && !x.x && !x.tu && (x.s || x.w === it.w) && ((it.sa || 0) < DSAO || x.lv > it.lv)).sort((a, b) => !!a.b - !!b.b || a.p - b.p || (a.sa || 0) - (b.sa || 0) || b.lv - a.lv);
  function dungLuyen(st, it, x = moi(st, it)[0]) { if (!x || !moi(st, it).includes(x)) return false; st.bag = st.bag.filter(y => y !== x); let n = (it.sn || 0) + 1 + DSN.slice(0, x.sa || 0).reduce((a, b) => a + b, 0) + (x.sn || 0); it.sa ||= 0; while (it.sa < DSAO && n >= DSN[it.sa]) n -= DSN[it.sa++]; it.sn = it.sa < DSAO ? n : 0; it.lv = Math.max(it.lv, x.lv); return true; }
  /* sao: hai người cùng sao thành một người hơn một sao, nên 5 sao cần 16 người giống nhau. up = số người trùng đã gặp */
  const SAOM = 5, SAOK = [1, 1.15, 1.35, 1.6, 2], saoOf = up => Math.min(SAOM, Math.floor(Math.log2((up || 0) + 1) + 1e-9) + 1), sao = c => c.sa || 1;
  const saoCan = c => sao(c) >= SAOM ? null : { n: (c.up || 0) + 1 - 2 ** (sao(c) - 1), q: 2 ** (sao(c) - 1) }, saoOk = c => { const x = saoCan(c); return !!x && x.n >= x.q; };
  function saoUp(c) { if (!saoOk(c)) return false; c.sa = sao(c) + 1; return true; }
  const cPow = c => (1 + 0.12 * (Math.min(20, c.lv) - 1) + 0.06 * Math.max(0, c.lv - 20)) * SAOK[sao(c) - 1];
  const thuDon = p => 1 + 0.7 * (p.lv - 1); // nuôi càng cao, mỗi cú cắn càng đau: cấp 20 gấp 14 lần cấp 1
  const pPow = p => (1 + 0.12 * (p.lv - 1)) * (p.mut ? MUT : p.tr ? TRU : 1);
  const SEATAT = ['Luyện Khí tầng 1', 'Luyện Khí tầng 7', 'Trúc Cơ', 'Kết Đan', 'Nguyên Anh', 'Hóa Thần']; // mốc mở từng chỗ đi theo
  const seats = st => st.lv < 7 ? 1 : Math.min(6, 2 + realm(st.lv));
  const team = st => st.team.slice(0, seats(st)).map(id => st.comp.find(c => c.id === id)).filter(Boolean);
  const petOf = st => st.pets.find(p => p.id === st.pet) || null;
  // Lưu phái: đủ 2 dấu ấn cùng phái thì mở, càng nhiều càng mạnh. Dấu ấn đến từ vũ khí, công pháp, linh căn đồng hành, linh thú, bộ trang bị.
  const SCHOOL = {
    kiem: { name: 'Kiếm trận', c: '#cfe8ff', fx: n => `Rút được Phi kiếm thì thêm ${n} thanh, phi kiếm mạnh thêm ${20 * n}%` },
    nuoi: { name: 'Nuôi trùng', c: '#8fd18a', fx: n => `Đồng hành và linh thú đánh mạnh thêm ${[20, 45, 80][n - 1]}%` },
    hoa: { name: 'Hỏa thiêu', c: '#ff8a5c', fx: n => `Đòn đánh thường có ${[12, 22, 35][n - 1]}% châm lửa quái` },
    phan: { name: 'Phản đòn', c: '#d9b06a', fx: n => `Bị đánh thì dội ${[80, 160, 300][n - 1]}% công lên quái quanh mình` },
    loi: { name: 'Lôi vũ', c: '#a9b8ff', fx: n => `Đòn đánh thường có ${[8, 14, 22][n - 1]}% gọi sét` },
    huyet: { name: 'Huyết sát', c: '#ff6a7a', fx: n => `Quái dưới 40% máu chịu thêm ${[20, 40, 70][n - 1]}% sát thương` },
  };
  function schools(st, eq = st.eq) {
    const w = eq[0] ? eq[0].w : st.hero ? -1 : 0, sc = setCount(eq), T = team(st), P = petOf(st), B = k => [`Vận ${ARTBOOK[k].name}`, book(st, k) > 0], R = i => [`Đồng hành có ${ROOTS[i].name} linh căn`, T.some(c => c.roots.includes(i))], S = k => [`Mặc 3 món ${SETS[k].name}`, (sc[k] || 0) >= 3, k], W = i => [`Dùng ${WEAPS[i].name.toLowerCase()}`, w === i], N = i => [`Nuôi ${PETS[i].name}`, P?.k === i];
    const T4 = { kiem: [W(0), B('kim'), R(0), S('lt')], nuoi: [['Nuôi một con linh trùng', !!P && PETS[P.k].kind === 'Linh trùng'], B('tam'), R(1), S('cn')], hoa: [W(3), B('hoa'), R(3), S('tm')], phan: [N(5), B('tho'), R(4), S('tn')], loi: [W(1), B('loi'), R(2), S('ml')], huyet: [W(2), B('huyet'), N(3), S('hs')] };
    return Object.keys(SCHOOL).map(id => { const n = T4[id].filter(t => t[1]).length; return { id, ...SCHOOL[id], tags: T4[id], n, lvl: Math.max(0, n - 1) }; });
  }
  // đột phá đại cảnh giới nhảy một bước nhỏ, phần còn lại chia đều cho ba tiểu cảnh giới sau đó
  const realmMul = lv => realm(lv) ? 1.3 * Math.pow(1.7, realm(lv) - 1 + (lv - QI - 1) % 4 * 0.25) : 1;
  const KY = { kim: { name: 'Kim kỳ', st: 'pa', v: 1 }, moc: { name: 'Mộc kỳ', st: 'ph', v: 1 }, thuy: { name: 'Thủy kỳ', st: 'spd', v: 1 }, hoa: { name: 'Hỏa kỳ', st: 'cm', v: 2 }, tho: { name: 'Thổ kỳ', st: 'pd', v: 2 } }, KYMAX = 24;
  const kyMo = st => realm(st.lv) > 2, kyTran = st => kyMo(st) ? realm(st.lv) > 3 ? KYMAX : 8 : 0;
  const kyGia = (st, k) => { const n = st.ky[k]; return { stone: Math.round(rollCost(st) * (4 + 1.2 * n)), ct: 3 + Math.floor(n * 0.75) }; };
  const kyOk = (st, k) => { const g = kyGia(st, k); return !!KY[k] && st.ky[k] < kyTran(st) && st.stone >= g.stone && st.ct >= g.ct; };
  function kyUp(st, k) { if (!kyOk(st, k)) return false; const g = kyGia(st, k); st.stone -= g.stone; st.ct -= g.ct; st.ky[k]++; return true; }
  function heroStats(st, eq = st.eq, so) { // so(nguồn, chỉ số, lượng): ghi từng khoản cộng, chỉ bảng chỉ số dùng
    const H = HEROES[st.hero];
    const t = { atk: 10 + 0.8 * (st.lv - 1) + 0.4 * (st.cl - 1), hp: 110 + 5 * (st.lv - 1) + 3.2 * (st.cl - 1), def: 2 * st.the + 0.6 * (st.cl - 1), spd: H.spd, crit: 5 + H.crit, ls: 0, cdr: 0, mv: 0, cm: 0, bs: 0, dh: 0, mag: 3 * st.than, pa: 0, ph: 0, pd: 0 };
    const c9 = (g, k, v) => { t[k] += v; if (so) so(g, k, v); };
    for (const it of eq) {
      if (!it) continue;
      const b = itemBase(it, st.cu[it.s]);
      for (const k in b) c9('do' + it.s, k, b[k]);
      for (const [k, v] of dongPhu(it, st.cu[it.s])) c9('do' + it.s, AFFIX[k].to || k, v);
    }
    let help = 0; const sc = setCount(eq);
    for (const k in sc) { for (const [n, b] of [[2, SETS[k].two], [3, SETS[k].three]]) if (sc[k] >= n) for (const x in b[1]) c9('bo', x, b[1][x]); if (sc[k] >= 5) help += 0.08; }
    for (const k in ALBUM) c9('so', ALBUM[k].st, ALBUM[k].v * page(st, k).tier);
    for (const x of schools(st, eq)) help += 0.03 * x.lvl;
    for (const c of team(st)) for (const i of c.roots) { c9('nguoi', ROOTS[i].st, ROOTS[i].v * cPow(c) ** 0.75); help += 0.025 * cPow(c); }
    const p = petOf(st);
    if (p) { c9('thu', PETS[p.k].st, PETS[p.k].v * pPow(p)); help += 0.03 * pPow(p); }
    c9('phap', 'pd', 10 * book(st, 'tho')); c9('phap', 'ls', 1.5 * book(st, 'huyet')); c9('phap', 'cdr', 3 * book(st, 'thuy')); c9('phap', 'mv', 4 * book(st, 'phong'));
    help += 0.03 * st.bookOn.reduce((a, k) => a + book(st, k), 0);
    for (const k in KY) c9('ky', KY[k].st, KY[k].v * (st.ky?.[k] || 0));
    help *= 1 + t.dh / 100; const m = realmMul(st.lv);
    t.atk = Math.round(t.atk * H.atk * (1 + 0.03 * st.than) * m * (1 + t.pa / 100));
    t.hp = Math.round(t.hp * H.hp * (1 + 0.04 * st.the) * m * (1 + t.ph / 100));
    t.def = Math.round(t.def * (1 + t.pd / 100));
    t.crit = Math.min(75, Math.round(t.crit > 40 ? 40 + (t.crit - 40) * 0.5 : t.crit)); t.cm = Math.round(t.cm); t.cdr = Math.min(40, Math.round(t.cdr)); t.ls = Math.min(20, Math.round(t.ls * 10) / 10); t.mv = Math.min(60, Math.round(t.mv));
    const dps = t.atk * (1 + t.spd / 100) * (1 + t.crit / 100 * (0.8 + t.cm / 100)) * (1 + t.bs * 0.003) * (1 + t.cdr * 0.005);
    const ehp = t.hp * (1 + t.def / 70) * (1 + t.ls * 0.03);
    t.power = Math.round(Math.sqrt(dps * ehp) * 3 * (1 + help));
    return t;
  }
  // Một chỉ số được cộng từ đâu: lấy đúng các khoản của heroStats, nhân dần theo đúng thứ tự, nên cộng lại bằng số đang hiện.
  const NGUON = { goc: 'Gốc nhân vật', canh: 'Cảnh giới', chien: 'Cấp chiến đấu', the: 'Luyện thể', than: 'Thần thức', bo: 'Hiệu ứng bộ', so: 'Sổ sưu tập', nguoi: 'Đồng hành', thu: 'Linh thú', phap: 'Công pháp', ky: 'Trận kỳ', qua: 'Vượt mức' };
  function chiTiet(st, k) {
    const H = HEROES[st.hero], m = {}, pt = {}, phan = {}, add = (g, v) => { if (v) m[g] = (m[g] || 0) + v; }, P = { atk: 'pa', hp: 'ph', def: 'pd' }[k];
    const G = { atk: [10, 0.8, 0.4], hp: [110, 5, 3.2], def: [0, 0, 0.6], spd: [H.spd, 0, 0], crit: [5 + H.crit, 0, 0] }[k] || [0, 0, 0];
    add('goc', G[0]); add('canh', G[1] * (st.lv - 1)); add('chien', G[2] * (st.cl - 1));
    if (k === 'def') add('the', 2 * st.the); if (k === 'mag') add('than', 3 * st.than);
    const now = heroStats(st, st.eq, (g, x, v) => { if (x === k) add(g, v); else if (x === P) pt[g] = (pt[g] || 0) + v; })[k], tong = () => Object.values(m).reduce((a, b) => a + b, 0);
    if (H[k] && (k === 'atk' || k === 'hp')) for (const g in m) m[g] *= H[k];
    const nhan = (g, v) => { if (v) { const q = tong() * v / 100; phan[g] = v; add(g, q); } };
    if (k === 'atk') nhan('than', 3 * st.than); if (k === 'hp') nhan('the', 4 * st.the);
    if (k === 'atk' || k === 'hp') nhan('canh', (realmMul(st.lv) - 1) * 100);
    const T = tong(); for (const g in pt) if (pt[g]) { phan[g] = pt[g]; add(g, T * pt[g] / 100); }
    const le = now - tong(); if (le < -0.9) add('qua', le);
    const a = Object.keys(m).map(g => ({ id: g, name: NGUON[g] || SLOTS[+g[2]].name, v: m[g], phan: phan[g] || 0 })).filter(x => Math.abs(x.v) > 0.04).sort((x, y) => (x.id === 'qua') - (y.id === 'qua') || y.v - x.v);
    return { now, a };
  }
  function gain(st, it, p0 = heroStats(st).power) { // chênh lệch sức mạnh nếu mặc món này; p0: sức mạnh đang có, xem nhiều món một lúc thì tính sẵn một lần
    const eq = st.eq.slice(); eq[it.s] = it;
    return heroStats(st, eq).power - p0;
  }
  function equip(st, id) {
    const i = st.bag.findIndex(x => x.id === id);
    if (i < 0 || !fits(st, st.bag[i])) return;
    const it = st.bag.splice(i, 1)[0], old = st.eq[it.s];
    st.eq[it.s] = it;
    if (old) st.bag.push(old);
  }
  // Mặc nhanh không tự đổi loại vũ khí, vì mỗi loại là một lối đánh.
  // cởi đồ: món cởi ra luôn về túi, kể cả khi túi đầy
  function strip(st, s) { const it = st.eq[s]; if (!it) return 0; st.eq[s] = null; st.bag.push(it); return 1; }
  const better = (st, it, p0) => fits(st, it) && !(it.s === 0 && st.eq[0] && st.eq[0].w !== it.w) && gain(st, it, p0) > 0;
  function equipBest(st) {
    let n = 0;
    for (let s = 0; s < 5; s++) {
      let best = null, g = 0; const p0 = heroStats(st).power;
      for (const it of st.bag) if (it.s === s && better(st, it, p0)) { const v = gain(st, it, p0); if (v > g) { g = v; best = it; } }
      if (best) { equip(st, best.id); n++; }
    }
    return n;
  }
  const mates = (st, it) => st.bag.filter(x => x.s === it.s && x.r === it.r && x.b === it.b && !x.x && !it.x && !x.tu && !it.tu); // món có dấu tuần không bị ghép, luyện, tự bán; muốn bỏ thì tự tay bán
  const ghepOk = (st, r) => r < 1 || r === 1 && realm(st.lv) >= 2; // ghép ra Pháp bảo phải từ Kết Đan
  function merge(st, it) {
    const g = mates(st, it);
    if (!ghepOk(st, it.r) || g.length < MERGE) return null;
    g.sort((a, b) => (b.id === it.id) - (a.id === it.id) || a.lv - b.lv);
    const use = g.slice(0, MERGE);
    st.bag = st.bag.filter(x => !use.includes(x));
    const made = makeItem(st, Math.max(...use.map(x => x.lv)), it.r + 1, it.s); if (it.s === 0) made.w = it.w; if (it.b) made.b = it.b; const pm = Math.min(...use.map(x => x.p)); if (made.p < pm) { made.p = pm; made.af = made.af.map(([k, v]) => [k, Math.max(v, Math.round(AFFIX[k].max * PHAM[pm].lo))]); }
    st.bag.push(made);
    return made;
  }
  const ghepDuoc = st => st.bag.some(x => ghepOk(st, x.r) && mates(st, x).length >= MERGE); // còn bộ ba nào ghép được thật không: nút và gợi ý chỉ hỏi ở đây
  function mergeAll(st) {
    const made = [];
    for (let r = 0; r < 2; r++) if (ghepOk(st, r)) for (const b of [undefined, ...Object.keys(SETS)]) for (let s = 0; s < 5; s++) { // Linh bảo chỉ có thể nhặt được, không ghép ra
      let m;
      while ((m = st.bag.find(x => x.s === s && x.r === r && x.b === b && !x.x && !x.tu)) && (m = merge(st, m))) made.push(m);
    }
    return made.filter(m => st.bag.includes(m));
  }
  function addItem(st, it) { // túi đầy thì món yếu nhất trong túi bị bỏ
    st.bag.push(it); if (it.b && !st.col.includes(it.b + it.s)) st.col.push(it.b + it.s);
    if (st.bag.length <= BAG) return null;
    const v = x => x.x || x.tu ? 99 : x.r + (x.b ? 2 : 0), w = st.bag.reduce((a, b) => (v(a) - v(b) || a.lv - b.lv) <= 0 ? a : b);
    st.bag = st.bag.filter(x => x !== w);
    return w;
  }
  // Dọn túi: giá theo phẩm, bậc, loại; đồ bộ được giá gấp rưỡi
  /* cơ duyên mỗi ngày: linh thạch, linh thảo, Tụ Linh Đan nhặt trong trận và bán đồ có mức, từ Trúc Cơ trở lên. Quà (nhiệm vụ, điểm danh, thành tựu, tháp, bế quan) không tính.
     st.hn = { d: ngày, stone, herb, khi }; ngày do main.js ghi qua homNay. st.gio: giờ muộn nhất từng thấy, lui đồng hồ thì mọi thứ đứng yên */
  const HAN = { stone: [90000, 220000, 500000, 600000], herb: [3500, 3500, 3500, 3500], khi: [100, 100, 100, 100] };
  const hanMuc = (st, k) => realm(st.lv) < 1 ? Infinity : HAN[k][Math.min(3, realm(st.lv) - 1)], hanCon = (st, k) => Math.max(0, hanMuc(st, k) - st.hn[k]);
  function homNay(st, d) { if (!st.hn.d || d > st.hn.d) st.hn = { d, stone: 0, herb: 0, khi: 0 }; return st.hn; }
  function nhat(st, k, n) { if (!st.hn.d || realm(st.lv) < 1) return n; n = Math.min(n, hanCon(st, k)); st.hn[k] += n; return n; } // phần thật sự được nhận
  const gio = (st, now) => st.gio = Math.max(st.gio || 0, now);
  function gioThat(st, now, d) { // có giờ mạng mà bản lưu đang ở tương lai: kéo về, để người lỡ chỉnh đồng hồ không bị kẹt
    if (st.gio <= now + 6e5) return false; st.gio = now; st.gt = Math.min(st.gt, now); st.t = Math.min(st.t, now);
    for (const k of ['day', 'cho', 'dd', 'hn']) if (st[k]?.d > d) st[k].d = d; return true;
  }
  const price = it => Math.max(1, Math.round((4 + it.lv * 0.9) * [1, 3, 10, 30][it.r] * [1.3, 1.2, 0.9, 0.9, 1.6][it.s] * (it.b ? 1.5 : 1) * [0.9, 1, 1.3, 1.8][it.p]));
  function sell(st, ids) { const s = new Set(ids), out = st.bag.filter(x => s.has(x.id)), n = nhat(st, 'stone', out.reduce((a, x) => a + price(x), 0)); const th = out.reduce((a, x) => a + thietOf(x), 0); st.bag = st.bag.filter(x => !s.has(x.id)); st.stone += n; st.thiet += th; return { n: out.length, stone: n, thiet: th }; }
  const sell0 = (st, w) => { st.stone += nhat(st, 'stone', price(w)); st.thiet += thietOf(w); };
  const xpNeed = lv => !lv ? 22 : Math.round(12 * Math.pow(lv, 1.3) * Math.pow(1.6, realm(lv)));
  // Kinh nghiệm chiến đấu (cl, cx) tăng công, máu, thủ. Dược lực (lv, xp) chỉ có từ đan, tăng cảnh giới.
  const CMAX = 300, cNeed = n => Math.round(14 * Math.pow(n, 1.35) * Math.max(1, (n / 130) ** 2.2));
  function addFight(st, n) { let up = 0; st.cx += n; while (st.cl < CMAX && st.cx >= cNeed(st.cl)) { st.cx -= cNeed(st.cl); st.cl++; up++; } if (st.cl === CMAX) st.cx = 0; return up; }
  /* bế quan: rời game từ 15 phút trở lên thì có tu vi và linh thạch, dồn tối đa 8 giờ. Ít hơn hẳn so với đi đánh, đủ để ngày nào mở lại cũng có quà */
  const QUAN = 8;
  function beQuan(st, now) {
    const g = (now - st.t) / 36e5; if (!st.t || !st.chosen || st.path < 0 || !st.wins || !(g >= 0.25)) return null;
    const h = Math.min(QUAN, g), xp = st.lv < MAXLV ? Math.max(0, Math.min(xpNeed(st.lv) - st.xp, Math.round(xpNeed(st.lv) * 0.022 * h))) : 0;
    return { h, day: g >= QUAN, xp, p: Math.round(xp / xpNeed(st.lv) * 100), stone: Math.max(1, Math.round(rollCost(st) * 0.13 * h)), herb: Math.floor(h * 1.5) };
  }
  function xuatQuan(st, q) { if (q.xp) addXp(st, q.xp); st.stone += q.stone; st.herb += q.herb; }
  function addXp(st, n) { // tới bình cảnh thì tu vi dừng ở mức đầy
    let up = 0;
    st.xp += n;
    while (st.lv < MAXLV && st.xp >= xpNeed(st.lv)) {
      if (isGate(st.lv)) { st.xp = xpNeed(st.lv); break; }
      st.xp -= xpNeed(st.lv); st.lv++; up++;
    }
    if (st.lv >= MAXLV) st.xp = 0;
    return up;
  }
  // Phàm nhân phải có một công pháp mới nhập đạo được; các bình cảnh sau chỉ cần đủ dược lực.
  const ripe = st => isGate(st.lv) && st.xp >= xpNeed(st.lv), kiepOk = st => st.kl.every(n => n > 0), canBreak = st => ripe(st) && (st.lv > 0 ? kiepOk(st) : Object.keys(st.book).length > 0);
  /* chí bảo: gom mảnh ở Loạn Tinh Hải và Mộ Lan, sáu bậc, vào trận tự phát huy. st.bao[k] = [bậc, mảnh] */
  const VUKHI = [1, 1.3, 1.8, 2.5, 3.3]; // đòn đánh thường và đòn lớn của vũ khí: Luyện Khí, Trúc Cơ, Kết Đan, Nguyên Anh, Hóa Thần
  const BAO = {
    kiem: { name: 'Đại Canh Kiếm Trận', map: 'lt', cd: n => 9.5 - 0.6 * n, sl: n => 4 + 2 * n, mul: n => (0.7 + 0.16 * n) * (1 + 1.8 * n), note: n => `${4 + 2 * n} kiếm giáng, mỗi kiếm ${Math.round(BAO.kiem.mul(n) * 100)}% công, mỗi ${dec(9.5 - 0.6 * n)} giây` },
    si: { name: 'Phong Lôi Sí', map: 'ml', cd: n => 13 - 0.8 * n, sl: n => 2 + n, mul: n => (1 + 0.2 * n) * (1 + 1.8 * n), note: n => `Lướt nhanh 45%, sét đánh ${2 + n} con, ${Math.round(BAO.si.mul(n) * 100)}% công, mỗi ${dec(13 - 0.8 * n)} giây` },
    dinh: { name: 'Hư Thiên Đỉnh', map: 'lt', cd: n => 50 - 4 * n, sl: n => 0.15 + 0.075 * n, mul: n => (1 + 0.35 * n) * (1 + 1.8 * n), note: n => `Máu dưới 45%: khiên ${dec(15 + 7.5 * n)}% máu, đóng băng quái, chờ ${50 - 4 * n} giây` },
  }, BAOMAX = 6, baoCan = n => [4, 8, 14, 22, 32, 45][n], baoGia = (st, k) => Math.round(rollCost(st) * (2 + 2 * st.bao[k][0])), baoMo = st => MAPS.some((m, i) => m.id === 'lt' && mapOpen(st, i)) || Object.values(st.bao).some(x => x[0] || x[1]);
  const baoDon = (st, k, n = Math.max(1, st.bao[k][0])) => Math.round(heroStats(st).atk * BAO[k].mul(n)), thuCan = (st, p) => Math.round(heroStats({ ...st, pet: p.id }).atk * 0.22 * pPow(p) * thuDon(p)); // sát thương một đòn, chưa tính chí mạng và thuộc tính trong trận
  const baoOk = (st, k) => st.bao[k][0] < BAOMAX && st.bao[k][1] >= baoCan(st.bao[k][0]) && st.stone >= baoGia(st, k);
  function luyenBao(st, k) { if (!BAO[k] || !baoOk(st, k)) return false; const b = st.bao[k]; st.stone -= baoGia(st, k); b[1] -= baoCan(b[0]); b[0]++; return true; }
  /* phù lục: thủ lĩnh và trùm rớt, vào trận chạm để dùng; mỗi loại hai tấm một trận. ngan: chữ dưới nút trong trận */
  /* trận pháp: bày ngay dưới chân, đứng trong trận càng lâu đòn càng mạnh (hi tới hi + them sau `lau` giây), rời trận thì nguội dần; trúng đòn nặng trong trận thì trận vỡ */
  const TRAN = { name: 'Ngũ Hành Trận', r: 105, t: 12, cd: 18, hi: 0.15, them: 0.3, lau: 6 }, tranMo = st => realm(st.lv) > 0, tranGia = st => Math.round(rollCost(st) * 0.5);
  const PHU = { hoa: { name: 'Hỏa Long Phù', ngan: 'Thiêu', note: 'Lửa thiêu mọi quái quanh người' }, kim: { name: 'Kim Cang Phù', ngan: 'Khiên', note: 'Khiên bằng 45% máu, giảm nửa đòn 4 giây' }, dinh: { name: 'Định Thân Phù', ngan: 'Giữ chân', note: 'Quái quanh người đứng yên 3 giây' }, tu: { name: 'Tụ Linh Phù', ngan: 'Hồi máu', note: 'Hút hết linh khí, hồi 25% máu' } }, PHUMAX = 9, PHUDUNG = 2;
  const KIEP = ['Tị Lôi Châu', 'Hộ Mạch Đan', 'Thiên Lôi Phù'], KLMAX = 6; // vật liệu độ kiếp: mỗi lần dùng mỗi thứ một, qua hay hỏng đều hết
  const breakRate = (st, pills = 0) => !st.lv ? 100 : Math.min(100, 45 - 2 * realm(st.lv) + st.than + 25 * pills + 10 * st.fail);
  function breakUp(st, pills, won) { // won: kết quả độ kiếp người chơi vừa đánh; bỏ trống (mô phỏng) thì tung theo tỉ lệ. Hỏng chỉ mất vật liệu
    if (!canBreak(st)) return null;
    const r = realm(st.lv);
    pills = Math.min(pills, st.dot[r], 3);
    const ok = !st.lv || (won ?? rnd() * 100 < 72); if (st.lv) st.kl = st.kl.map(n => n - 1);
    st.dot[r] -= pills;
    if (ok) { st.lv++; st.xp = 0; st.fail = 0; } else st.fail++;
    return ok;
  }
  // Đan mỗi phẩm có lượng tu vi cố định, nên đan cấp thấp gần như vô dụng ở cảnh giới cao.
  // Số viên cần cho một đại cảnh giới tăng dần, để cảnh giới sau luôn lâu hơn cảnh giới trước (đo bằng sim4.js).
  const PILLN = [0, 450, 1100, 2000, 5000, 2300, 3800, 6300, 10500, 17500, 29000, 48000, 80000];
  const pillXp = t => t ? Math.max(1, Math.round(xpNeed(QI + 4 * t - 2) * 4.3 / PILLN[t])) : 8;
  function takePill(st, t) {
    if (!st.khi[t] || ripe(st) || st.lv >= MAXLV) return false;
    st.khi[t]--; addXp(st, pillXp(t));
    return true;
  }
  function train(st, k) {
    if (!artOk(st, k)) return false;
    st.stone -= artCost(st[k]); st.nl[ARTNL[k]] -= nlArt(st[k]); st[k]++;
    return true;
  }
  const brewCost = (st, k) => ({ herb: PILLS[k].herb, stone: Math.round(PILLS[k].stone * Math.pow(1.7, realm(st.lv))) });
  function brew(st, k) { // luyện ra đan hợp với cảnh giới hiện tại
    const p = brewCost(st, k);
    if (st.herb < p.herb || st.stone < p.stone) return false;
    st.herb -= p.herb; st.stone -= p.stone; st[k][realm(st.lv)]++; bump(st, 'brew');
    return true;
  }
  /* ---------- nhân vật phụ ---------- */
  const rollCost = st => Math.round(60 * Math.pow(2.2, Math.max(0, realm(st.lv))));
  function roll(st) {
    if (st.lenh > 0) st.lenh--; else if (st.stone >= rollCost(st)) st.stone -= rollCost(st); else return null;
    let x = rnd() * 100, n = 0;
    while (n < 4 && (x -= ROLL[n]) >= 0) n++;
    if (++st.pity >= PITY) n = 4;
    if (n === 4) st.pity = 0;
    const all = men(st).filter(k => MEN[k].roots.length === n + 1), con = all.filter(k => !(st.comp.find(c => c.look === k)?.up >= UPM)), who = pick(con.length ? con : all); return meetMan(st, who);
  }
  // gặp lại người đã có thì góp vào nâng sao; đủ 5 sao rồi thì nhận tài nguyên theo phẩm. Người đủ rồi chỉ ra lại khi cả phẩm đó đã đủ
  const THACH = 0.33; // linh thạch nhặt trong trận; quà theo giá lượt thì giữ nguyên
  const TANG = [['thiet', 1], ['thiet', 2], ['thiet', 4], ['thiet', 8], ['ct', 1]]; // không trả linh thảo hay đan: linh thạch thừa không được đổi ra tu vi
  function meetMan(st, look) {
    const c = st.comp.find(x => x.look === look); if (!c) { const n = { id: st.nextId++, name: MEN[look].name, look, roots: MEN[look].roots.slice(), lv: 1, up: 0, sa: 1 }; st.comp.push(n); fillTeam(st, n); return { c: n, neu: 1 }; }
    if (c.up < UPM) { c.up++; return { c }; } const pay = Math.round(leaveGain(st, c) * .25), [k, n] = TANG[c.roots.length - 1], r = realm(st.lv); st.stone += pay; if (k === 'khi') st.khi[r] += n; else if (k === 'egg') st.egg[Math.min(r, st.egg.length - 1)] += n; else st[k] += n; return { c, pay, k, n };
  }
  function fillTeam(st, c) { const i = st.team.findIndex(id => !st.comp.some(x => x.id === id)); if (i >= 0 && i < seats(st)) st.team[i] = c.id; }
  function joinNpc(st) {
    const got = [];
    for (const k in NPC) if ((st.rec[NPC[k].at[0]]?.[NPC[k].at[1]] || 0) >= NPC[k].at[2] && !st.npc.includes(k)) {
      st.npc.push(k); const t = k === 'luc' && st.comp.find(c => c.look === 'truong'); if (t) { t.look = 'luc'; t.name = MEN.luc.name; t.up = Math.min(UPM, t.up + 1); got.push(t); } else got.push(meetMan(st, k).c);
    }
    return got;
  }
  const compCost = c => Math.round(20 * Math.pow(1.35, c.lv) * (0.7 + 0.3 * c.roots.length));
  function trainComp(st, c) { if (!compOk(st, c)) return false; st.stone -= compCost(c); st.nl.dan -= nlComp(c); c.lv++; return true; }
  function setTeam(st, id) {
    const i = st.team.indexOf(id);
    if (i >= 0) st.team[i] = 0; else { const e = st.team.findIndex(x => !st.comp.some(c => c.id === x)); st.team[e < 0 || e >= seats(st) ? seats(st) - 1 : e] = id; }
  }
  // đội mạnh nhất: sức mỗi người là sức nhân số linh căn. Ai đang đứng mà vẫn trong nhóm mạnh nhất thì giữ nguyên chỗ
  function bestTeam(st) {
    const n = seats(st), f = c => cPow(c) * c.roots.length, cur = Array.from({ length: 6 }, (_, i) => st.team[i] || 0), at = c => { const i = cur.indexOf(c.id); return i >= 0 && i < n; };
    const top = st.comp.slice().sort((a, b) => f(b) - f(a) || at(b) - at(a)).slice(0, n), out = cur.map((id, i) => i < n && top.some(c => c.id === id) ? id : 0), rest = top.filter(c => !out.includes(c.id));
    for (let i = 0; i < n && rest.length; i++) if (!out[i]) out[i] = rest.shift().id;
    return out;
  }
  function setSeat(st, i, id) { // đặt một người vào đúng ô i; đang đứng ô khác thì hai ô đổi chỗ
    if (i < 0 || i >= seats(st) || !st.comp.some(c => c.id === id)) return false; while (st.team.length < 6) st.team.push(0);
    const j = st.team.indexOf(id); if (j >= 0) st.team[j] = st.team[i]; st.team[i] = id; return true;
  }
  /* ---------- phường thị ---------- */
  // sạp mỗi ngày bày sáu món, bán hết thì thôi. Quầy bốc bảo ba bậc, tỉ lệ công khai; không có trang phục
  const BOC = [{ name: 'Hạ phẩm', c: 1.5, r: [78, 20, 2, 0] }, { name: 'Trung phẩm', c: 6, r: [35, 50, 15, 0] }, { name: 'Thượng phẩm', c: 25, r: [0, 52, 44, 4] }];
  const marketOpen = st => st.wins > 0 || st.lv > 0;
  function market(st, d) {
    if (st.cho && !(d > st.cho.d)) return st.cho; const R = rollCost(st), h = k => hashS(d + k) % 1000 / 1000, lv = gearCap(Math.max(1, st.lv));
    const a = [['ct', 9 * R], ['khi', 3 * R], ['lenh', 1.2 * R], ['herb', 1.5 * R], ['egg', 5 * R]]; if (gardenOpen(st)) a.push(['dew', 2 * R]);
    const g = makeItem(st, lv, h('r') < .25 ? 2 : 1), o = a.sort((x, y) => (x[0] === 'ct' ? -1 : y[0] === 'ct' ? 1 : h(x[0]) - h(y[0]))).slice(0, 5).map(([k, c]) => ({ k, c: Math.round(c * (.9 + .3 * h(k + 'c'))), s: 0 }));
    o.push({ k: 'do', c: Math.max(Math.round(g.r > 1 ? 14 * R : 4 * R), price(g) * 3), s: 0, it: g }); return st.cho = { d, o };
  }
  function buyMarket(st, i) {
    const x = st.cho?.o[i]; if (!x || x.s || st.stone < x.c || x.k === 'dew' && st.dew >= DEWMAX) return false; st.stone -= x.c; x.s = 1; const r = realm(st.lv);
    if (x.k === 'ct') st.ct++; else if (x.k === 'khi') st.khi[r]++; else if (x.k === 'lenh') st.lenh++; else if (x.k === 'herb') st.herb += 12; else if (x.k === 'egg') st.egg[Math.min(r, st.egg.length - 1)]++; else if (x.k === 'dew') st.dew = Math.min(DEWMAX, st.dew + 3);
    else { const w = addItem(st, x.it); if (w) sell0(st, w); } return x;
  }
  const bocCost = (st, t) => Math.round(BOC[t].c * rollCost(st));
  /* vòng quay: mỗi bậc 12 ô, mỗi ô một món có thật, xem được trước. VONG: phẩm của từng ô, phẩm hiếm vẽ nhiều chỗ hơn tỉ lệ thật; kim dừng ở phẩm nào vẫn theo BOC.r, rồi các ô cùng phẩm chia đều.
     Trúng ô nào thì riêng ô đó thay món mới, mười một ô kia giữ nguyên; cả bánh chỉ thay khi sang ngày, lên cảnh giới hoặc đổi hệ, nên đóng mở lại không đổi được món */
  const VONG = [[2, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0], [2, 1, 0, 1, 1, 0, 2, 1, 0, 1, 1, 0], [3, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1]];
  const vongCo = st => gearCap(Math.max(1, st.lv)), vongMon = (st, t, i, s = Math.floor(rnd() * 5)) => makeItem(st, vongCo(st), VONG[t][i], s, null, t);
  function vong(st, d) {
    const q = st.quay, g = vongCo(st); if (q && !(d > q.d) && q.g === g && q.w === st.path) return q.o;
    const o = VONG.map((V, t) => { const n = {}; return V.map((r, i) => vongMon(st, t, i, (n[r] = (n[r] ?? Math.floor(rnd() * 5)) + 1) % 5)); }); st.quay = { d: d || q?.d || '', g, w: st.path, o }; return o; // trong một phẩm thì năm ô đồ lần lượt có mặt
  }
  const vongTl = (t, i) => BOC[t].r[VONG[t][i]] / VONG[t].filter(r => r === VONG[t][i]).length; // phần trăm trúng đúng ô i
  function boc(st, t, d) { // tỉ lệ không hiện ra màn hình (chủ game muốn ẩn). Trả về ô trúng, món trúng, và món phải đổi ra linh thạch vì túi đầy (có thể chính là món trúng)
    const c = bocCost(st, t); if (st.stone < c) return null; const o = vong(st, d)[t]; st.stone -= c; const r = rollRarity(BOC[t].r), i = pick(VONG[t].map((x, i) => x === r ? i : -1).filter(i => i >= 0)), it = o[i];
    it.id = st.nextId++; o[i] = vongMon(st, t, i); const w = addItem(st, it); if (w) sell0(st, w); return { i, it, w };
  }
  const leaveGain = (st, c) => Math.round(rollCost(st) * 0.4 * c.roots.length);
  /* ---------- linh trùng, linh thú ---------- */
  const eggT = st => { let t = 12; while (t >= 0 && !st.egg[t]) t--; return t; };
  function hatch(st) { // ấp quả trứng phẩm cao nhất trước
    const t = eggT(st); if (t < 0 || st.pets.length >= PETCAP) return null;
    st.egg[t]--;
    const p = { id: st.nextId++, k: Math.floor(rnd() * PETS.length), lv: 1, mut: false }, q = rnd() * 100, O = dropAt(t); if (q < O.mut) p.mut = true; else if (q < O.mut + O.tr) p.tr = true;
    st.pets.push(p); if (!petOf(st)) st.pet = p.id; jot(st);
    return p;
  }
  const feedCost = p => Math.round(3 * Math.pow(1.22, p.lv - 1));
  const lenBac = p => { if (p.tr) { delete p.tr; p.mut = true; return 'mut'; } p.tr = true; return 'tr'; };
  const petBac = p => p.mut ? 2 : p.tr ? 1 : 0, petDong = (st, p) => st.pets.filter(x => x.k === p.k && petBac(x) === petBac(p));
  // gộp: con đang xem lên bậc và giữ cấp cao nhất trong bốn con, ba con kia (ưu tiên con ở nhà, cấp thấp) mất đi, linh nhục từng nuôi chúng trả lại đủ
  function gopThu(st, p, thu) {
    if (!p || p.mut) return null; const a = petDong(st, p).filter(x => x !== p).sort((x, y) => (x.id === st.pet) - (y.id === st.pet) || x.lv - y.lv).slice(0, GOP - 1); if (a.length < GOP - 1) return null;
    const A = [p, ...a], lv = Math.max(...A.map(x => x.lv)), an = n => { let s = 0; for (let i = 1; i < n; i++) s += feedCost({ lv: i }); return s; }, meat = A.reduce((s, x) => s + an(x.lv), 0) - an(lv); if (thu) return { lv, meat };
    p.top = Math.max(...A.map(x => Math.max(x.top || 0, x.lv))); p.lv = lv; st.meat += meat; st.pets = st.pets.filter(x => !a.includes(x)); if (a.some(x => x.id === st.pet)) st.pet = p.id; lenBac(p); jot(st); return { lv, meat };
  }
  function feed(st, p) { // cứ 5 cấp có một cơ hội lên bậc: thường lên trung 10%, trung lên dị bản 3%
    if (p.lv >= PLV || st.meat < feedCost(p)) return null;
    st.meat -= feedCost(p); p.lv++;
    const first = p.lv > (p.top || 0); p.top = Math.max(p.top || 0, p.lv); // reset rồi nuôi lại thì không được thử hóa dị bản thêm lần nữa
    if (first && !p.mut && p.lv % 5 === 0 && rnd() < (p.tr ? 0.03 : 0.1)) return lenBac(p);
    return 'up';
  }
  const petName = p => p.mut ? PETS[p.k].di : PETS[p.k].name;
  function release(st, id) { const p = st.pets.find(x => x.id === id); if (!p) return; st.meat += 3 + 2 * p.lv; st.pets = st.pets.filter(x => x !== p); if (st.pet === id) st.pet = 0; }

  // Reset: tính lại từ cấp hiện có nên bản lưu cũ cũng được hoàn đủ. Cảnh giới, đan đã uống và trang bị giữ nguyên.
  function spent(st) {
    const sum = (a, b, f) => { let n = 0; for (let i = a; i < b; i++) n += f(i); return n; };
    return {
      art: sum(0, st.the, artCost) + sum(0, st.than, artCost), comp: st.comp.reduce((n, c) => n + sum(1, c.lv, i => compCost({ ...c, lv: i })), 0),
      cot: sum(0, st.the, nlArt), hon: sum(0, st.than, nlArt), dan: st.comp.reduce((n, c) => n + sum(1, c.lv, i => nlComp({ lv: i })), 0),
      book: Object.values(st.book).reduce((n, b) => n + sum(1, b.lv, bookNeed), 0), meat: st.pets.reduce((n, p) => n + sum(1, p.lv, i => feedCost({ lv: i })), 0),
    };
  }
  function reset(st) {
    const g = spent(st);
    st.stone += g.art + g.comp; for (const k of ['cot', 'hon', 'dan']) st.nl[k] += g[k]; st.meat += g.meat; st.the = st.than = 0;
    for (const c of st.comp) c.lv = 1;
    for (const b of Object.values(st.book)) { for (let i = 1; i < b.lv; i++) b.n += bookNeed(i); b.lv = 1; }
    for (const p of st.pets) { p.top = Math.max(p.top || 0, p.lv); p.lv = 1; }
    return g;
  }

  const newState = () => ({ v: 2, qn: 1, av: [-1, ''], nl: { cot: 0, hon: 0, dan: 0 }, tw: 0, dau: [], ky: { kim: 0, moc: 0, thuy: 0, hoa: 0, tho: 0 }, gio: 0, hn: { d: '', stone: 0, herb: 0, khi: 0 }, am: 0, phu: { hoa: 2, kim: 2, dinh: 2, tu: 2 }, thap: 0, path: -1, ct: 0, thiet: 0, cu: [0, 0, 0, 0, 0], cf: [0, 0, 0, 0, 0], kl: [0, 0, 0], pf: 0, t: 0, hero: 0, cl: 1, cx: 0, stone: 0, chosen: false, npc: [], comp: [], team: [0, 0, 0, 0, 0, 0], pets: [], pet: 0, lenh: 1, pity: 0, best: 0, book: {}, bookOn: [], skins: [], skin: '', meat: 0, egg: Array(13).fill(0), khi: Array(13).fill(0), herb: 0, dot: Array(13).fill(0), the: 0, than: 0, fail: 0, seen: [], ks: 1, pn: 1, plot: [null, null, null, null, null, null], seed: { thao: 1, lt: 0, ml: 0, tm: 0, cn: 0 }, dew: 3, gt: 0, wood: { lt: [0, 0], ml: [0, 0], tm: [0, 0], cn: [0, 0] }, mat: { lt: 0, ml: 0, tm: 0, cn: 0 }, van: 0, na: 0, col: [], bao: { kiem: [0, 0], si: [0, 0], dinh: [0, 0] }, dd: { d: '', n: 0 }, dem: { kill: 0, boss: 0, lien: 0, cay: 0 }, tt: {}, day: null, lv: 0, xp: 0, open: 1, rec: {}, eq: [null, null, null, null, null], bag: [], nextId: 1, wins: 0, mute: false, auto: true, tip: 0 });

  function clean(o) { // bản lưu hỏng hoặc bị sửa thì chỉ giữ phần hợp lệ
    const s = newState(), int = (v, a, b, d) => Number.isFinite(v) ? Math.min(b, Math.max(a, Math.floor(v))) : d;
    if (!o || typeof o !== 'object') return s;
    const item = x => { const it = item0(x); if (!it) return null; if (it.s === 0) it.w = WEAPS[x.w] ? x.w : o.hero === 1 ? 1 : 0; if (typeof x.b === 'string' && Object.hasOwn(SETS, x.b)) it.b = x.b; if (x.x && it.s === 0 && it.b) it.x = 1; return it; };
    const item0 = x => x && Number.isInteger(x.s) && SLOTS[x.s] && RARITY[x.r] ? {
      id: s.nextId++, s: x.s, r: x.r, lv: int(x.lv, 1, 99, 1), k: int(x.k, 0, 3, 0), p: Number.isInteger(x.p) ? int(x.p, 0, 3, 1) : x.x ? 3 : x.q < 0.96 ? 0 : x.q > 1.04 ? 2 : 1, ...(x.r > 1 && x.sa > 0 ? { sa: int(x.sa, 1, DSAO, 1) } : {}), ...(x.r > 1 && x.sn > 0 ? { sn: int(x.sn, 0, 9, 0) } : {}), ...(x.tu ? { tu: 1 } : {}),
      af: (Array.isArray(x.af) ? x.af : []).filter(a => Array.isArray(a) && Object.hasOwn(AFFIX, a[0]) && Number.isFinite(a[1])).slice(0, 3).map(a => [a[0], int(a[1], 1, AFFIX[a[0]].max, 1)]),
    } : null;
    s.path = int(o.path, -1, 3, -1); s.ct = int(o.ct, 0, 9999, 0); s.pf = o.pf === undefined && s.path >= 0 ? 1 : int(o.pf, 0, 1, 0); s.t = int(o.t, 0, 9e15, 0); s.lv = int(o.lv, 0, LASTLV, 0); if (s.lv === 1 && !o.pn) s.lv = 0; // trước đây ván mới bắt đầu ở Luyện Khí tầng 1
    for (const [k, m] of [['stone', 1e9], ['herb', 1e6], ['lenh', 1e4], ['pity', PITY], ['meat', 1e7], ['the', 30], ['than', 30], ['fail', 9]]) s[k] = int(o[k], 0, m, k === 'lenh' ? 3 : 0);
    for (const k of ['egg', 'khi', 'dot']) if (Array.isArray(o[k])) s[k] = s[k].map((_, i) => int(o[k][i], 0, 1e4, 0));
    if (Number.isFinite(o.dot)) s.dot[0] = int(o.dot, 0, 1e4, 0); // bản lưu của bản đầu
    s.xp = int(o.xp, 0, 1e9, 0); s.kl = [0, 1, 2].map(i => Array.isArray(o.kl) ? int(o.kl[i], 0, KLMAX, 0) : s.lv >= 8 ? 1 : 0);
    if (Array.isArray(o.av)) s.av = [int(o.av[0], -1, 5, -1), KHUNG.includes(o.av[1]) ? o.av[1] : ''];
    for (const k in NL) s.nl[k] = int(o.nl?.[k], 0, 1e7, 0);
    for (const k in PHU) s.phu[k] = int(o.phu?.[k], 0, PHUMAX, 2);
    s.am = int(o.am, 0, 30, Math.max(int(o.the, 0, 30, 0), int(o.than, 0, 30, 0)));
    s.tw = int(o.tw, 0, 99999, 0); if (Array.isArray(o.dau)) s.dau = MAPS.map(m => m.id).filter(k => o.dau.includes(k));
    s.thap = int(o.thap, 0, 9999, 0); s.thiet = int(o.thiet, 0, 1e7, s.lv || o.wins ? 140 + 25 * s.lv : 0); for (let i = 0; i < 5; i++) { s.cu[i] = int(o.cu?.[i], 0, CUONG, 0); s.cf[i] = int(o.cf?.[i], 0, 9, 0); } // save trước khi có cường hóa: tặng ít Huyền Thiết để dùng ngay
    for (const k in KY) s.ky[k] = int(o.ky?.[k], 0, KYMAX, 0);
    s.gio = int(o.gio, 0, 9e15, 0); if (/^\d{4}-\d\d-\d\d$/.test(o.hn?.d)) s.hn = { d: o.hn.d, stone: int(o.hn.stone, 0, 1e9, 0), herb: int(o.hn.herb, 0, 1e9, 0), khi: int(o.hn.khi, 0, 1e9, 0) };
    s.dd = { d: /^\d{4}-\d\d-\d\d$/.test(o.dd?.d) ? o.dd.d : '', n: int(o.dd?.n, 0, 1e6, 0) };
    for (const k in s.bao) s.bao[k] = [int(o.bao?.[k]?.[0], 0, BAOMAX, 0), int(o.bao?.[k]?.[1], 0, 9999, 0)];
    for (const k in s.dem) s.dem[k] = int(o.dem?.[k], 0, 1e9, 0); for (const k in TTUU) { const n = int(o.tt?.[k], 0, 5, 0); if (n) s.tt[k] = n; }
    s.cl = int(o.cl, 1, CMAX, Math.max(1, s.lv)); s.cx = int(o.cx, 0, 1e9, 0);
    s.open = int(o.open, 1, 9999, 1); s.best = int(o.best, 0, 9999, 0);
    if (o.rec && typeof o.rec === 'object') { for (const M of MAPS) if (o.rec[M.id]) s.rec[M.id] = { k: int(o.rec[M.id].k, 0, 999, 0), b: int(o.rec[M.id].b, 0, 1e6, 0), h: int(o.rec[M.id].h, 0, 999, 0), t: int(o.rec[M.id].t, 0, 999, 0) }; }
    else if (s.best) s.rec.tn = { k: Math.min(9, s.best), b: s.open > 5 ? 1 : 0 }; // bản lưu của map nối vùng
    if (!o.dem) s.dem.boss = MAPS.reduce((a, m) => a + (s.rec[m.id]?.b || 0), 0); // bản lưu trước khi có thành tựu
    for (const k in ARTBOOK) if (o.book?.[k]) s.book[k] = { lv: int(o.book[k].lv, 1, ALV, 1), n: int(o.book[k].n, 0, 9999, 0) };
    if (Array.isArray(o.skins)) s.skins = Object.keys(SKINS).filter(k => o.skins.includes(k));
    s.skin = s.skins.includes(o.skin) ? o.skin : ''; s.hide = !!o.hide && !!s.skin; // hide: không hiện trang phục, hiện từng món trang bị
    if (Array.isArray(o.bookOn)) s.bookOn = [...new Set(o.bookOn)].filter(k => typeof k === 'string' && Object.hasOwn(s.book, k)).slice(0, 5); s.wins = int(o.wins, 0, 1e9, 0); s.tip = int(o.tip, 0, 9, 0);
    s.hero = o.hero === 1 ? 1 : 0; s.chosen = !!o.chosen;
    s.ks = o.ks ? 1 : 0; if (Array.isArray(o.seen)) s.seen = o.seen.filter(x => typeof x === 'string' && /^[1-9]\d\d[cd]$/.test(x)).slice(0, 99);
    if (Array.isArray(o.plot)) s.plot = s.plot.map((_, i) => { const p = o.plot[i]; return p && Object.hasOwn(PLANT, p.k) && Number.isFinite(p.y) ? { k: p.k, y: Math.min(20000, Math.max(0, p.y)) } : null; });
    for (const k in s.seed) if (o.seed) s.seed[k] = int(o.seed[k], 0, 9999, 0);
    for (const k in s.mat) { if (o.mat) s.mat[k] = int(o.mat[k], 0, 9999, 0); if (Array.isArray(o.wood?.[k])) s.wood[k] = [0, 1].map(i => int(o.wood[k][i], 0, 999, 0)); }
    if (Number.isFinite(o.dew)) s.dew = Math.min(DEWMAX, Math.max(0, o.dew)); s.gt = int(o.gt, 0, 9e15, 0); s.van = int(o.van, 0, 9999, 0); s.na = int(o.na, 0, SOULMAX, 0);
    if (Array.isArray(o.col)) { const ok = new Set([...ALBUM.bo.all(), ...ALBUM.thu.all()]); s.col = [...new Set(o.col)].filter(k => ok.has(k)); }
    if (o.day && typeof o.day.d === 'string' && Array.isArray(o.day.t) && MAPS.some(m => m.id === o.day.map)) { const t = o.day.t.slice(0, 3).filter(x => Object.hasOwn(TASKS, x?.k)).map(x => ({ k: x.k, n: int(x.n, 0, TASKS[x.k].n, 0), got: x.got ? 1 : 0 })); if (t.length === 3) s.day = { d: o.day.d.slice(0, 10), map: o.day.map, t, all: o.day.all ? 1 : 0 }; }
    s.mute = !!o.mute; s.auto = o.auto !== false;
    if (Array.isArray(o.eq)) o.eq.slice(0, 5).forEach((x, i) => { const it = item(x); if (it && it.s === i) s.eq[i] = it; });
    if (Array.isArray(o.bag)) s.bag = o.bag.slice(0, BAG + 20).map(item).filter(Boolean);
    const ids = {}; // giữ đội hình khi đánh số lại
    if (Array.isArray(o.npc)) s.npc = Object.keys(NPC).filter(k => o.npc.includes(k));
    if (Array.isArray(o.comp)) for (const c of o.comp.slice(0, 40).sort((a, b) => !MEN[a?.look] - !MEN[b?.look])) {
      const rs = [...new Set(Array.isArray(c?.roots) ? c.roots.filter(i => ROOTS[i]) : [])].sort(); let look = String(c?.look), lv = int(c?.lv, 1, CLV, 1), up = int(c?.up, 0, UPM, 0), sa = int(c?.sa, 1, saoOf(up), saoOf(up));
      if (!Object.hasOwn(MEN, look)) { // người do bản cũ đặt tên: đổi sang nhân vật cùng số linh căn, ưu tiên cùng giới; hết người thì cộng vào duyên của người đã có
        if (!rs.length || !/^c[01][0-3]$/.test(look)) continue;
        const all = Object.keys(MEN).filter(k => !NPC[k] && MEN[k].roots.length === rs.length), free = all.filter(k => !s.comp.some(x => x.look === k)); look = free.find(k => MEN[k].g === +look[1]) || free[0] || all[c.id % all.length] || all[0];
      }
      if (look === 'truong' && s.npc.includes('luc')) look = 'luc';
      const had = s.comp.find(x => x.look === look); if (had) { for (let i = 1; i < Math.min(lv, had.lv); i++) { s.stone += compCost({ ...had, lv: i }); s.nl.dan += nlComp({ lv: i }); } had.lv = Math.max(had.lv, lv); had.up = Math.min(UPM, had.up + up + 1); had.sa = Math.max(had.sa, sa); ids[c.id] = had.id; continue; }
      const n = { id: s.nextId++, name: MEN[look].name, look, roots: MEN[look].roots.slice(), lv, up, sa }; ids[c.id] = n.id; s.comp.push(n);
    }
    if (Array.isArray(o.team)) s.team = [0, 1, 2, 3, 4, 5].map(i => ids[o.team[i]] || 0).map((x, i, a) => a.indexOf(x) === i ? x : 0);
    s.qn = 1; if (o.nl && !o.qn && !s.the && !s.than && !Object.values(s.nl).some(Boolean) && (s.wins || s.comp.length)) Object.assign(s.nl, { cot: 9, hon: 9, dan: 20 }); // ván còn ở Phàm Nhân chưa kịp nhận quà của bản 117
    if (!o.nl && (s.lv || s.wins || s.comp.length)) { s.nl.cot += 3 * nlArt(s.the); s.nl.hon += 3 * nlArt(s.than); s.nl.dan += 20 + 3 * team(s).reduce((a, c) => a + nlComp(c), 0); } // bản lưu trước khi có nguyên liệu riêng: tặng đủ nâng tiếp vài cấp
    { let n = int(o.nl?.phu, 0, 300, 0); while (n > 2) { const k = Object.keys(PHU).reduce((a, b) => s.phu[b] < s.phu[a] ? b : a); if (s.phu[k] >= PHUMAX) break; s.phu[k]++; n -= 3; } s.stone += n * Math.round(rollCost(s) * 0.08); } // phù chỉ đã bỏ: ba tờ thành một tấm phù, dư thì ra linh thạch
    if (Array.isArray(o.pets)) for (const p of o.pets.slice(0, PETCAP)) if (PETS[p?.k]) { const n = { id: s.nextId++, k: p.k, lv: int(p.lv, 1, PLV, 1), mut: !!p.mut }; if (!n.mut && p.tr) n.tr = true; n.top = int(p.top, n.lv, PLV, n.lv); if (o.pet === p.id) s.pet = n.id; s.pets.push(n); }
    if (o.cho && typeof o.cho.d === 'string' && Array.isArray(o.cho.o)) { const a = o.cho.o.slice(0, 6).filter(x => x && ['ct', 'khi', 'lenh', 'herb', 'egg', 'dew', 'do'].includes(x.k)).map(x => ({ k: x.k, c: int(x.c, 1, 1e9, 1e9), s: x.s ? 1 : 0, ...(x.k === 'do' ? { it: item(x.it) } : {}) })).filter(x => x.k !== 'do' || x.it); if (a.length) s.cho = { d: o.cho.d.slice(0, 10), o: a }; }
    if (o.quay && typeof o.quay.d === 'string' && Array.isArray(o.quay.o)) { const a = VONG.map((V, t) => V.map((r, i) => { const x = item(o.quay.o[t]?.[i]); return x && x.r === r ? x : null; })); if (a.every(b => b.every(Boolean))) s.quay = { d: o.quay.d.slice(0, 10), g: int(o.quay.g, 1, 99, 1), w: int(o.quay.w, -1, 3, -1), o: a }; }
    joinNpc(s);
    return s;
  }

  // Cơ duyên: sức mạnh tạm trong một trận, chọn khi hút đủ linh khí.
  // Sổ sưu tập: đã từng có thì ghi mãi, bán hay ghép đi vẫn còn. Mỗi trang ba mốc, qua mốc nào cộng chỉ số mốc đó.
  const ALBUM = {
    bo: { name: 'Đồ bộ', st: 'pa', v: 4, label: 'Công', all: () => MAPS.flatMap(m => [0, 1, 2, 3, 4].map(s => m.id + s)), has: (st, k) => st.col.includes(k) },
    thu: { name: 'Linh thú', st: 'crit', v: 2, label: 'Chí mạng', all: () => PETS.flatMap((p, i) => ['p' + i, 'm' + i]), has: (st, k) => st.col.includes(k) },
    phap: { name: 'Công pháp', st: 'cdr', v: 2, label: 'Hồi chiêu', all: () => Object.keys(ARTBOOK), has: (st, k) => !!st.book[k] },
    trum: { name: 'Trùm', st: 'pd', v: 4, label: 'Thủ', all: () => MAPS.map(m => m.boss), has: (st, k) => (st.rec[MAPS.find(m => m.boss === k).id]?.b || 0) > 0 },
    phuc: { name: 'Trang phục', st: 'ph', v: 4, label: 'Máu', all: () => Object.keys(SKINFROM).filter(k => SKINFROM[k].map), has: (st, k) => st.skins.includes(k) },
  };
  function jot(st) { for (const x of [...st.eq, ...st.bag]) if (x?.b && !st.col.includes(x.b + x.s)) st.col.push(x.b + x.s); for (const p of st.pets) { const k = (p.mut ? 'm' : 'p') + p.k; if (!st.col.includes(k)) st.col.push(k); } }
  function page(st, k) { const a = ALBUM[k].all(), n = a.filter(x => ALBUM[k].has(st, x)).length, at = [1, 2, 3].map(i => Math.ceil(a.length * i / 3)); return { n, all: a.length, at, tier: at.filter(x => n >= x).length }; }
  // Nhiệm vụ ngày: ba việc theo ngày, thêm một map rớt đồ gấp rưỡi. Qua ngày thì đổi.
  const TASKS = {
    kill: { n: 500, name: 'Diệt 500 quái' }, zone: { n: 8, name: 'Qua 8 đợt' }, boss: { n: 3, name: 'Hạ 3 trùm' }, meet: { n: 2, name: 'Gặp 2 kỳ ngộ' },
    brew: { n: 2, name: 'Luyện 2 viên đan' }, water: { n: 4, name: 'Nhỏ 4 giọt lục dịch', g: 1 }, gear: { n: 8, name: 'Nhặt 8 món trang bị' },
  }, DAYDROP = 1.5;
  const hashS = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); h ^= h >>> 15; h = Math.imul(h, 2246822519); return (h ^ h >>> 13) >>> 0; };
  function today(st, d) {
    if (st.day && !(d > st.day.d)) return st.day;
    const a = Object.keys(TASKS).filter(k => !TASKS[k].g || gardenOpen(st)).sort((x, y) => hashS(d + x) - hashS(d + y)).slice(0, 3), m = MAPS.filter((_, i) => mapOpen(st, i));
    return st.day = { d, map: m[hashS(d) % m.length].id, t: a.map(k => ({ k, n: 0, got: 0 })), all: 0 };
  }
  const bump = (st, k, n = 1) => { if (k in st.dem) st.dem[k] += n; for (const t of st.day?.t || []) if (t.k === k) t.n = Math.min(TASKS[k].n, t.n + n); };
  const dayPay = st => Math.round(rollCost(st) * 1.5);
  // điểm danh: bảy ngày một vòng, nghỉ ngày nào cũng không mất chuỗi. st.dd = { d: ngày nhận gần nhất, n: đã nhận mấy lần }
  const DD = [['stone', 3], ['khi', 2], ['lenh', 1], ['stone', 6], ['ct', 1], ['egg', 1], ['lenh', 3]], ddOk = (st, d) => d > st.dd.d;
  const ddQua = (st, i) => [DD[i][0], DD[i][0] === 'stone' ? DD[i][1] * dayPay(st) : DD[i][1]];
  function diemDanh(st, d) {
    if (!ddOk(st, d)) return null; const [k, n] = ddQua(st, st.dd.n % 7), r = Math.max(0, realm(st.lv)); st.dd = { d, n: st.dd.n + 1 };
    if (k === 'khi' || k === 'egg') st[k][Math.min(r, st[k].length - 1)] += n; else st[k] += n; return [k, n];
  }
  /* thành tựu: tám đường, mỗi đường năm bậc, tới bậc nào nhận quà bậc đó. st.dem: bộ đếm, st.tt: bậc đã nhận */
  const TTUU = {
    kill: { name: 'Sát phạt', note: n => `Diệt ${n} quái`, at: [100, 1000, 5000, 20000, 100000], v: st => st.dem.kill },
    boss: { name: 'Đồ ma', note: n => `Hạ ${n} trùm`, at: [1, 10, 50, 200, 1000], v: st => st.dem.boss },
    lien: { name: 'Liên trảm', note: n => `Giết liền tay ${n} quái`, at: [500, 1500, 3000, 6000, 10000], v: st => st.dem.lien },
    xa: { name: 'Viễn chinh', note: n => `Vượt tổng ${n} đợt ở các map`, at: [5, 15, 35, 70, 120], v: st => MAPS.reduce((a, m) => a + (st.rec[m.id]?.k || 0), 0) },
    canh: { name: 'Vấn đạo', note: (n, i) => `Đạt ${['Luyện Khí', 'Trúc Cơ', 'Kết Đan', 'Nguyên Anh', 'Hóa Thần'][i]}`, at: [1, 14, 18, 22, 26], v: st => st.lv },
    ban: { name: 'Kết giao', note: n => `Có ${n} đồng hành`, at: [1, 5, 12, 20, 27], v: st => st.comp.length },
    bo: { name: 'Tàng bảo', note: n => `Tìm thấy ${n} món đồ bộ`, at: [3, 10, 20, 30, 40], v: st => page(st, 'bo').n },
    cay: { name: 'Dược nông', note: n => `Thu hoạch dược viên ${n} lần`, at: [1, 10, 40, 120, 300], v: st => st.dem.cay },
  };
  function tuu(st, k) { const T = TTUU[k], b = st.tt[k] || 0, n = T.v(st), at = T.at[Math.min(4, b)]; return { b, n, at, xong: b > 4, ok: b < 5 && n >= at, thach: Math.round(rollCost(st) * (1.5 + b * 1.5)), lenh: b > 1 ? b - 1 : 0, note: T.note(at, Math.min(4, b)) }; }
  function nhanTuu(st, k) { const t = tuu(st, k); if (!t.ok) return null; st.tt[k] = t.b + 1; st.stone += t.thach; st.lenh += t.lenh; return t; }
  /* avatar và khung ở góc trái: chỉ để ngắm. Sáu cái theo cảnh giới, tám khung theo thành tựu đã nhận hết năm bậc */
  const KHUNG = [0, 1, 2, 3, 4, 5].map(i => 'c' + i).concat(Object.keys(TTUU)), bacAv = st => st.lv < 1 ? 0 : Math.min(5, realm(st.lv) + 1);
  const khungCo = (st, k) => /^c\d$/.test(k) ? +k[1] <= bacAv(st) : (st.tt[k] || 0) > 4, avDang = st => { const b = bacAv(st), [a, k] = st.av; return { a: a < 0 || a > b ? b : a, k: k && khungCo(st, k) ? k : 'c' + b }; };
  const tuuHot = st => Object.keys(TTUU).some(k => tuu(st, k).ok);
  function claim(st, i) {
    const D = st.day; if (!D) return false;
    if (i > 2) { if (D.all || D.t.some(t => !t.got)) return false; D.all = 1; st.khi[Math.max(0, realm(st.lv))]++; st.lenh++; if (gardenOpen(st)) st.dew = Math.min(DEWMAX, st.dew + 3); return true; }
    const t = D.t[i]; if (!t || t.got || t.n < TASKS[t.k].n) return false; t.got = 1; st.stone += dayPay(st); st.nl.dan += nlNgay(st); return true;
  }
  // Độ khó tự chọn cho từng map. Mở bậc sau bằng cách qua đợt 9 ở bậc trước.
  const HARD = [{ name: 'Thường', H: 1, A: 1, gain: 1, drop: 1 }, { name: 'Hiểm địa', H: 1.7, A: 1.35, gain: 1.6, drop: 1.6, lv: 1 }, { name: 'Tuyệt địa', H: 2.9, A: 1.8, gain: 2.4, drop: 2.4, lv: 2 }], HARDAT = 9;
  const hardOpen = (st, i, d) => mapOpen(st, i) && (!d || (st.rec[MAPS[i].id]?.[d === 1 ? 'k' : 'h'] || 0) >= HARDAT);
  // Kỳ ngộ: tới giữa đợt có thể gặp một trong bốn chuyện lạ
  const MEET = { dong: 'Động phủ ẩn', thuong: 'Thương nhân lạ', hiem: 'Dị chủng', kiep: 'Lôi kiếp' }, MEETP = 0.32;
  // Dược viên: hạt và gốc rớt trong trận, trồng ở sảnh. Cây già đi theo giờ thật, lục dịch của Chưởng Thiên Bình thúc nhanh hơn nhiều.
  const PLANT = {
    thao: { name: 'Huyết Linh Thảo', seed: 'Hạt Huyết Linh Thảo', i: 0 },
    lt: { name: 'Thiên Lôi Trúc', old: 'Kim Lôi Trúc', seed: 'Gốc Thiên Lôi Trúc', mat: 'Lôi Tinh', arm: 'Thanh Trúc Phong Vân Kiếm', i: 1 },
    ml: { name: 'Phong Linh Mộc', seed: 'Gốc Phong Linh Mộc', mat: 'Phong Linh Ngọc', arm: 'Phong Linh Cung', i: 2 },
    tm: { name: 'Hỏa Đồng Mộc', seed: 'Gốc Hỏa Đồng Mộc', mat: 'Ma Diễm Tinh', arm: 'Thất Diễm Phiến', i: 3 },
    cn: { name: 'Ngân Tinh Mộc', seed: 'Gốc Ngân Tinh Mộc', mat: 'Ngân Sí Vũ', arm: 'Côn Ngô Thương', i: 4 },
  };
  const AGES = [0, 100, 1000, 10000], AGEN = ['cây non', 'trăm năm', 'ngàn năm', 'vạn năm'], HERB = [0, 10, 28, 80], YPM = 4, DEWMAX = 20;
  const ageOf = y => y >= 10000 ? 3 : y >= 1000 ? 2 : y >= 100 ? 1 : 0;
  const plots = st => Math.min(6, 3 + realm(st.lv)), gardenOpen = st => (st.rec.tn?.k || 0) >= 2 || st.lv > 0;
  function grow(st, now) { // tính bù thời gian đã trôi qua, kể cả lúc tắt game
    const dt = Math.max(0, Math.min(now - (st.gt || now), 30 * 864e5)) / 6e4; st.gt = now;
    for (const p of st.plot) if (p) p.y = Math.min(20000, p.y + dt * YPM);
    if (st.dew < 5) st.dew = Math.min(5, st.dew + dt / 30);
  }
  function plant(st, i, k) { if (st.plot[i] || i >= plots(st) || !st.seed[k]) return false; st.seed[k]--; st.plot[i] = { k, y: 0 }; return true; }
  function water(st, i) { const p = st.plot[i]; if (!p || st.dew < 1 || p.y >= 10000) return false; st.dew--; bump(st, 'water'); p.y = Math.min(20000, Math.max(p.y + 25, p.y * (p.k === 'thao' ? 1.5 : 1.3))); return true; }
  function reap(st, i) { // thảo thì ra linh thảo, cây linh mộc thì ra gỗ để luyện vũ khí
    const p = st.plot[i], a = p ? ageOf(p.y) : 0; if (!a || (p.k !== 'thao' && a < 2)) return null;
    st.plot[i] = null; bump(st, 'cay'); const o = { k: p.k, a };
    if (p.k === 'thao') { st.herb += o.herb = HERB[a]; if (a === 3) st.van += o.van = 1; } else st.wood[p.k][a - 2]++;
    return o;
  }
  // Vũ khí bản mệnh: gỗ ngàn năm ra Pháp bảo, vạn năm ra Linh bảo. Nó tính là món vũ khí của bộ trang bị cùng map.
  const forgeCost = (st, a) => ({ mat: a ? 12 : 6, stone: Math.round(rollCost(st) * (a ? 14 : 6)) });
  function forge(st, k, a) {
    const c = forgeCost(st, a); if (!st.wood[k][a] || (a && realm(st.lv) < 3) || st.mat[k] < c.mat || st.stone < c.stone) return null;
    st.wood[k][a]--; st.mat[k] -= c.mat; st.stone -= c.stone;
    const it = makeItem(st, gearCap(st.lv), 2 + a, 0, k); it.r = 2 + a; it.p = 3; it.x = 1; it.af = it.af.map(([n]) => [n, AFFIX[n].max]); st.bag.push(it); return it;
  }
  const temperCost = st => ({ mat: 3, stone: Math.round(rollCost(st) * 3) });
  function temper(st, it) { const c = temperCost(st), n = gearCap(st.lv); if (!it?.x || it.lv >= n || st.mat[it.b] < c.mat || st.stone < c.stone) return false; st.mat[it.b] -= c.mat; st.stone -= c.stone; it.lv = n; return true; }
  // Đệ Nhị Nguyên Anh: mạng thứ hai, một lần mỗi lượt.
  const SOULMAX = 5, SOULB = 5, soulCost = st => ({ van: 3 + 2 * st.na, stone: Math.round(4000 * Math.pow(2, st.na)) }), soulHp = n => 42 + 8 * n;
  const soulReady = st => realm(st.lv) >= 3 && (st.na > 0 || (st.rec.ml?.b || 0) >= SOULB);
  function soulUp(st) { const c = soulCost(st); if (!soulReady(st) || st.na >= SOULMAX || st.van < c.van || st.stone < c.stone) return false; st.van -= c.van; st.stone -= c.stone; st.na++; return true; }

  const BOONS = {
    cong: { name: 'Sát ý', note: 'Công +18%' }, toc: { name: 'Khoái thủ', note: 'Tốc đánh +15%' }, tam: { name: 'Khí trường', note: 'Tầm đánh và tầm chiêu +15%' },
    chay: { name: 'Khinh thân', note: 'Chạy nhanh hơn 10%' }, hut: { name: 'Tụ linh', note: 'Hút linh khí từ xa hơn 60%' }, mau: { name: 'Hồi nguyên', note: 'Máu tối đa +10%, hồi 30% máu' },
    hoa: { name: 'Hỏa cầu', note: 'Bắn cầu lửa nổ lan, thêm một quả' }, bang: { name: 'Băng hoàn', note: 'Định kỳ đóng băng quái quanh người' },
    kiem: { name: 'Phi kiếm hộ thân', note: 'Thêm một thanh kiếm bay quanh người' }, set: { name: 'Lôi quyết', note: 'Sét đánh quái ở gần, thêm một tia' }, chieu: { name: 'Thông mạch', note: 'Chiêu hồi nhanh hơn 12%' },
  };
  const BMAX = 5, QUOTA = 42; // hạ đủ quái thì thủ lĩnh của đợt xuất hiện
  const d2 = (a, b) => (a.x - b.x) ** 2 + (a.y - b.y) ** 2;

  // Vài mốc gần nhất để người chơi thấy lượt sau sẽ được gì.
  function goals(st, a) {
    const g = [], nx = Math.ceil((st.xp >= xpNeed(st.lv) ? 0 : xpNeed(st.lv) - st.xp) / xpNeed(st.lv) * 100);
    if (canBreak(st)) g.push([0, 'Đang ở bình cảnh, có thể đột phá ngay']);
    else if (st.khi.some(Boolean)) g.push([1, 'Có Tụ Linh Đan chưa uống']);
    else if (st.lv < MAXLV) g.push([nx, `Còn ${nx}% dược lực là lên ${lvName(st.lv + 1)}`]);
    if (a.chief) { const q = Math.ceil(a.chief.hp / a.chief.max * 100); g.push([q / 2, `${a.chief.f.boss ? a.chief.f.name : 'Thủ lĩnh ' + a.chief.f.name} chỉ còn ${q}% máu`]); }
    for (const k in st.book) { const b = st.book[k], n = bookNeed(b.lv) - b.n; if (b.lv < ALV && n <= 1) g.push([n * 25, n > 0 ? `Thiếu 1 tàn quyển để lên tầng ${b.lv + 1} ${ARTBOOK[k].name}` : `${ARTBOOK[k].name} đủ tàn quyển để lên tầng ${b.lv + 1}`]); }
    if (st.lenh) g.push([5, `Có ${st.lenh} Chiêu Hiền Lệnh để chiêu mộ`]);
    return g.sort((x, y) => x[0] - y[0]).slice(0, 3).map(x => x[1]);
  }

  // Địa hình: sinh theo từng ô lớn, mỗi lượt một kiểu. Vật cản là hình tròn hoặc đoạn thẳng có bề dày; chiều dọc bị ép vì nhìn chéo từ trên.
  const CH = 520, SQ = 1.7, FLY = { dxa: 1, tst: 1, yeu: 1, bp: 1 };
  // r: bề dày của ba vật trang trí (theo đúng thứ tự hình), mix: tỉ lệ kiểu ô [thoáng, cụm, tường, sân, hồ, công trình]
  const LAND = {
    tn: { r: [40, 27, 30], mix: [5, 4, 1, 1, 2, 1] }, hs: { r: [18, 12, 11], mix: [2, 3, 2, 2, 2, 1] }, lt: { r: [10, 30, 22], mix: [2, 2, 1, 1, 5, 1] }, ml: { r: [42, 30, 7], mix: [5, 2, 1, 2, 1, 1] },
    tm: { r: [7, 30, 14], mix: [2, 2, 3, 1, 4, 1] }, dt: { r: [7, 30, 12], mix: [2, 2, 3, 3, 1, 1] }, cn: { r: [17, 34, 12], mix: [2, 2, 2, 4, 1, 2] }, tc: { r: [12, 30, 12], mix: [2, 3, 2, 2, 3, 1] },
  };
  const POI = { ruong: 'Rương cổ', tuyen: 'Linh tuyền', bia: 'Bia cổ', thao: 'Bụi linh thảo' };
  class World {
    constructor(id, seed) { this.L = LAND[id]; this.seed = seed; this.m = new Map(); this.used = new Set(); }
    chunk(i, j) {
      const key = (i + 5e4) * 1e5 + j + 5e4; let c = this.m.get(key); if (c) return c;
      if (this.m.size > 400) this.m.clear();
      let s = Math.imul(i, 374761393) + Math.imul(j, 668265263) + this.seed | 0;
      const R = () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }, B = (a, b) => a + (b - a) * R();
      const X = i * CH, Y = j * CH, T = this.L; c = { d: [], o: [], g: Array.from({ length: 25 }, () => []), poi: null };
      const solid = (x, y, r, x2 = x, y2 = y, flat) => { const q = { x, y, x2, y2, r, flat }; c.o.push(q); const p = r + 24, a = v => Math.max(0, Math.min(4, Math.floor(v / (CH / 5)))); for (let u = a(Math.min(x, x2) - p - X); u <= a(Math.max(x, x2) + p - X); u++) for (let v = a(Math.min(y, y2) - p - Y); v <= a(Math.max(y, y2) + p - Y); v++) c.g[v * 5 + u].push(q); };
      const deco = (x, y, k = Math.floor(R() * 3)) => { c.d.push({ k: 'd', i: k, x: X + x, y: Y + y }); solid(X + x, Y + y - 3, T.r[k]); };
      const wall = (x, y, x2, y2) => { const n = Math.max(1, Math.round(x === x2 ? Math.abs(y2 - y) / 24 : Math.abs(x2 - x) / 38)); for (let q = 0; q <= n; q++) c.d.push({ k: 'b', x: X + x + (x2 - x) * q / n, y: Y + y + (y2 - y) * q / n }); solid(X + x, Y + y - 3, 15, X + x2, Y + y2 - 3); };
      const poi = (x, y) => { const id = i + ',' + j; if (!this.used.has(id)) c.d.push(c.poi = { k: 'poi', t: ['ruong', 'tuyen', 'bia', 'thao'][Math.floor(R() * 4)], id, x: X + x, y: Y + y }); };
      const near0 = !i && !j || (i === -1 || !i) && (j === -1 || !j); let w = T.mix.reduce((a, b) => a + b, 0) * R(), t = 0; while ((w -= T.mix[t]) > 0 && t < 5) t++;
      if (near0) t = 0;
      if (t === 0) { const n = 1 + Math.floor(R() * 2); for (let q = 0; q < n; q++) deco(q ? B(300, 440) : B(100, 240), B(160, 430)); if (!near0 && R() < 0.3) poi(270, 90); }
      else if (t === 1) { const k = Math.floor(R() * 3), a = R() * 6.28; for (let q = 0; q < 5; q++) if (q < 3 || R() < 0.6) deco(260 + Math.cos(a + q * 1.257) * B(130, 185), 270 + Math.sin(a + q * 1.257) * B(105, 165), R() < 0.7 ? k : undefined); if (R() < 0.4) poi(260, 270); }
      else if (t === 2) { const f = R() < 0.5, g = R() < 0.5, x = f ? 100 : 420, y = g ? 130 : 400; wall(x, y, f ? x + B(150, 250) : x - B(150, 250), y); wall(x, y, x, g ? y + B(70, 140) : y - B(70, 140)); deco(f ? B(300, 420) : B(100, 220), g ? B(330, 420) : B(110, 200)); if (R() < 0.3) poi(f ? 200 : 320, g ? 230 : 300); }
      else if (t === 3) { for (const [a, b, u, v] of [[80, 110, 1, 1], [440, 110, -1, 1], [80, 430, 1, -1], [440, 430, -1, -1]]) { wall(a, b, a + u * 110, b); if (R() < 0.75) wall(a, b, a, b + v * 85); } if (R() < 0.35) { c.d.push({ k: 'm', x: X + 260, y: Y + 280 }); solid(X + 260, Y + 272, 50); } else if (R() < 0.6) poi(260, 270); }
      else if (t === 4) { const x = B(190, 330), y = B(200, 340); c.d.push({ k: 'p', x: X + x, y: Y + y }); solid(X + x - 40, Y + y, 62, X + x + 40, Y + y, 1); deco(x > 260 ? 80 : 440, B(110, 430)); if (R() < 0.35) poi(x > 260 ? 90 : 430, 80); }
      else { c.d.push({ k: 'm', x: X + 260, y: Y + 270 }); solid(X + 260, Y + 262, 50); deco(100, B(120, 200)); deco(420, B(340, 430)); if (R() < 0.3) poi(260, 370); }
      this.m.set(key, c); return c;
    }
    at(x, y) { const i = Math.floor(x / CH), j = Math.floor(y / CH); return this.chunk(i, j).g[Math.floor((y - j * CH) / (CH / 5)) * 5 + Math.floor((x - i * CH) / (CH / 5))] || []; }
    push(e, rad, air) { // đẩy ra khỏi vật cản, trả về hướng pháp tuyến
      let n = null;
      for (const o of this.at(e.x, e.y)) {
        if (air && o.flat) continue;
        const vx = o.x2 - o.x, vy = (o.y2 - o.y) * SQ, l2 = vx * vx + vy * vy, t = l2 ? Math.max(0, Math.min(1, ((e.x - o.x) * vx + (e.y - o.y) * SQ * vy) / l2)) : 0;
        const dx = e.x - o.x - vx * t, dy = (e.y - o.y) * SQ - vy * t, R = o.r + rad, q = dx * dx + dy * dy;
        if (q < R * R) { const l = Math.sqrt(q) || 0.01, a = q ? dx / l : 1, b = q ? dy / l : 0; if (air) return o; e.x += a * (R - l); e.y += b * (R - l) / SQ; const m = Math.hypot(a, b * SQ) || 1; n = { x: a / m, y: b * SQ / m, o }; }
      }
      return n;
    }
    view(x0, y0, x1, y1) { const a = []; for (let j = Math.floor(y0 / CH); j <= Math.floor(y1 / CH); j++) for (let i = Math.floor(x0 / CH); i <= Math.floor(x1 / CH); i++) for (const d of this.chunk(i, j).d) if (d.x > x0 && d.x < x1 && d.y > y0 && d.y < y1 && !d.off) a.push(d); return a; }
  }

  // chiêu của quái thường: khoảng cách ra chiêu, giây hồi, giây báo trước
  const MOVES = { soi: { k: 'nhay', min: 80, max: 210, cd: 6, wind: 0.6 }, tuyet: { k: 'nhay', min: 80, max: 220, cd: 5.5, wind: 0.55 }, dxa: { k: 'nhay', min: 90, max: 240, cd: 5, wind: 0.5 }, tac: { k: 'dao', min: 110, max: 270, cd: 7, wind: 0.5 }, ala: { k: 'phuon', min: 110, max: 270, cd: 7.5, wind: 0.6 }, thi: { k: 'dap', min: 0, max: 78, cd: 5.5, wind: 0.85 }, cua: { k: 'huc', min: 80, max: 240, cd: 6.5, wind: 0.75 }, ky: { k: 'huc', min: 110, max: 290, cd: 6, wind: 0.65 }, thach: { k: 'huc', min: 80, max: 260, cd: 6.5, wind: 0.8 }, xa: { k: 'don', min: 90, max: 280, cd: 7, wind: 0.95 }, ma: { k: 'don', min: 90, max: 260, cd: 6.5, wind: 0.8 }, thiem: { k: 'phun', min: 90, max: 280, cd: 7, wind: 0.5 }, sat: { k: 'ao', min: 0, max: 320, cd: 7, wind: 0.3 } };
  // nhao: nhảy bổ, quat: quạt đạn, goi: gọi đàn, vach: vệt chém, thap: chữ thập, mua: mưa, vong: vòng đạn, xoay: xoáy đạn. Giai đoạn đầu dùng hai chiêu đầu, mỗi giai đoạn sau thêm một
  const BOSS = { loi: ['nhao', 'quat', 'goi', 'vach'], vkl: ['vach', 'nhao', 'mua', 'goi'], chu: ['vong', 'mua', 'xoay', 'goi'], dtt: ['thap', 'goi', 'vong', 'mua'], mth: ['quat', 'nhao', 'vach', 'xoay'], su: ['goi', 'mua', 'xoay', 'thap'], tst: ['nhao', 'vach', 'quat', 'mua'], bp: ['xoay', 'nhao', 'mua', 'thap'] };
  const TAI = { hs: 'suong', lt: 'song', ml: 'loc', tm: 'nham', dt: 'hon', cn: 'da', tc: 'tuyet' }; // mỗi vùng một mối nguy của trời đất; Thiên Nam để yên cho người mới
  class Arena {
    constructor(st, map = 0, hard = 0, thap = 0, tuan = null) { this.tuan = tuan; this.thap = thap; if (tuan) { map = tuan.map; hard = 0; } else if (thap) { map = thapMap(thap); hard = 0; } // thap: tầng bắt đầu của lượt leo tháp
      else if (!mapOpen(st, map)) map = 0;
      this.hard = hardOpen(st, map, hard) ? hard : 0; this.hd = { ...HARD[this.hard] }; if (!thap && st.day?.map === MAPS[map].id) this.hd.drop *= DAYDROP; this.meet = null; this.met = {}; this.world = new World(MAPS[map].id, Math.floor(rnd() * 1e9));
      this.map = map;
      this.st = st; this.s = heroStats(st); this.K = HEROES[st.hero]; this.buff = { thu: 0, ne: 0, no: 0, si: 0 }; this.bao = Object.fromEntries(Object.keys(BAO).map(k => [k, st.bao[k][0]])); this.tran = null; this.tranCd = 0; this.baoT = { kiem: 4, si: 6, dinh: 0 }; this.giang = [];
      this.hero = { x: 0, y: 0, hp: this.s.hp, max: this.s.hp, cd: 0.4, sh: 0, face: 1, move: 0, safe: 0 };
      this.n = SKN(st.lv); this.sp = SKP(st.lv); this.cd = Array(this.n).fill(0); this.has = []; this.kns = []; // vào trận chỉ có đánh thường; chiêu rút được khi lên cấp trong trận
      this.time = 0; this.over = null; this.ev = []; this.loot = []; this.dmg = {}; this.src = ''; this.lt = 0; this.ltT = 0; this.ltM = 0; this.sum = { xp: 0, stone: 0, herb: 0, meat: 0, lenh: 0, up: 0, book: [], skin: [], pills: {}, join: [], lost: 0, seed: {}, mat: {}, dew: 0 }; this.soul = st.na;
      for (const k of ['xp', 'stone', 'herb', 'meat', 'lenh', 'kills']) this[k] = 0;
      this.foes = []; this.orbs = []; this.shots = []; this.bolts = []; this.zones = []; this.pools = []; this.chests = []; this.far = 290; this.rong = this.cao = 0; this.acts = 0; this.slow = 0; this.mq = []; this.fid = 0; this.spT = 0.3; this.rush = 8; this.chief = null; this.chiefT = 0;
      this.orb = 0; this.rank = 1; this.need = 2; this.boon = {}; this.evo = {}; this.choice = null; this.spin = 0; this.setT = 2; this.hoaT = 1; this.bangT = 3; this.auraT = 0;
      this.help = []; const tm = 1 + 0.1 * book(st, 'tam');
      team(st).forEach((c, i) => c.roots.forEach((x, j) => this.help.push({ who: i, name: ROOTS[x].sk, fx: ROOTS[x].fx, p: ROOTS[x].p * cPow(c) * tm, cd: ROOTS[x].cd, t: 3 + j * 1.7 + i })));
      const p = petOf(st);
      if (p) { const P = PETS[p.k]; this.help.push({ who: 9, name: petName(p), fx: P.fx, p: P.p * pPow(p) * tm * (P.fx === 'hit' || P.fx === 'burn' ? thuDon(p) : P.fx === 'heal' || P.fx === 'shield' ? 1 + 0.025 * (p.lv - 1) : 1), cd: P.cd, t: 4 }); }
      const B = k => book(st, k); this.bk = { moc: B('moc'), hoa: B('hoa'), kim: B('kim'), phong: B('phong'), linh: B('linh'), loi: B('loi') };
      const F = this.five = {}, sc = setCount(st.eq); for (const k in sc) if (sc[k] >= 5) F[k] = 1;
      const G = this.sch = Object.fromEntries(schools(st).map(x => [x.id, x.lvl])); this.w = styleOf(st); this.swings = 0; this.heavy = 4; this.refT = 0; this.trT = 1.5; this.booms = [];
      this.bladeN = G.kiem + (F.lt ? 3 : 0) + (this.bk.kim ? 1 + Math.floor(this.bk.kim / 4) : 0); // chỉ hiện ra sau khi rút được Phi kiếm trong trận
      this.bladeM = (1 + 0.2 * G.kiem) * (F.lt ? 1.6 : 1); this.ally = [1, 1.2, 1.45, 1.8][G.nuoi] * (1 + this.s.dh / 100); for (const x of this.help) if (x.fx === 'hit' || x.fx === 'burn') x.p *= this.ally;
      this.trail = [];
      this.mates = team(st).map((c, i) => ({ c, i, x: -30 - i * 12, y: 20, cd: 0.6 + i * 0.17, face: 1, sw: 0, mul: 0.17 * cPow(c) * (1 + 0.2 * (c.roots.length - 1)) * tm * this.ally, col: c.roots[0] }));
      if (p) this.mates.push({ pet: p, i: 6, x: 30, y: 20, cd: 1, face: 1, sw: 0, mul: 0.22 * pPow(p) * thuDon(p) * tm * this.ally, col: 5 });
      this.enter(1); if (tuan) this.orb = 66; if (thap) this.orb = 22; // vào tháp được chọn ngay ba cơ duyên
    }
    enter(k) { const D = this.def = this.tuan ? tuanTang(this.st, this.tuan) : this.thap ? thapTang(this.thap + k - 1) : stage(this.map, k), X = this.hd; D.H *= X.H; D.A *= X.A; D.xp *= X.gain; D.st *= X.gain; D.lv += X.lv || 0;
      this.meetAt = k > 1 && !this.thap && rnd() < MEETP ? between(0.12, 0.35) : 0; this.z = k; this.got = 0; this.quota = this.thap ? 16 + 2 * k : QUOTA + 3 * Math.min(12, k);
      this.mid = false; this.chief = null; this.chiefT = 0; this.emit('zone', { z: k }); }
    emit(type, o = {}) { if (this.ev.length < 400) this.ev.push({ type, ...o }); }
    get ease() { return this.tuan || this.thap || this.map || this.hard ? 1 : this.z === 1 ? 0.5 : this.z === 2 ? 0.75 : 1; } // hai đợt đầu ở Thiên Nam nhẹ tay cho người mới
    b(k) { return this.boon[k] || 0; }
    get nk() { const n = this.b('kiem'); return n && n + this.bladeN; }
    get ns() { const n = this.b('set'); return n && n + (this.bk.loi ? 1 : 0); }
    get blade() { return 84 * this.area * (this.evo.kiem ? 1.5 : 1); }
    canEvo(k) { return EVO[k] && !this.evo[k] && this.b(k) >= 4 && this.b(EVO[k].with) >= 2; }
    get area() { return 1 + 0.15 * this.b('tam'); }
    near(x, y, rad) { return this.foes.filter(f => !f.dead && (f.x - x) ** 2 + (f.y - y) ** 2 < (rad + f.r) ** 2); }
    closest(rad = 1e9) { let b = null, m = rad * rad; for (const f of this.foes) if (!f.dead) { const d = d2(f, this.hero); if (d < m) { m = d; b = f; } } return b; }
    // chỗ quái bước vào: vòng tròn ngoài mép trên dưới. Màn rộng (rong: nửa bề ngang thấy được, 0 là màn dọc) thì đẩy ra hẳn ngoài mép, phần lớn về phía trên dưới, số ít từ hai bên
    cua(a, d = this.far) { const X = Math.cos(a), Y = Math.sin(a), R = this.rong; if (!R || d < this.far - 60 || Math.abs(X) * d > R + 30 || Math.abs(Y) * d > this.cao + 20) return [X * d, Y * d]; return Math.abs(X) > 0.9 ? [Math.sign(X) * (R + 40 + d - this.far), Y * d] : [X * d, (Y < 0 ? -1 : 1) * (this.cao + 30 + Math.max(0, d - this.far))]; }
    add(k, o = {}) { // quái vào từ ngoài màn hình
      const f = FOES[k], h = this.hero; let x, y; const a = o.a ?? rnd() * 6.283;
      [x, y] = this.cua(a, o.d); x += h.x; y += h.y;
      const hp = Math.round(this.def.H * f.hp * (o.hp || 0.5) * (this.tuan && !o.chief ? 0.1 : 1)), e = { id: this.fid++, k, f, x, y, hp, max: hp, atk: this.def.A * f.atk * (o.atk || 0.62) * this.ease, sp: f.sp * between(0.9, 1.12) * (o.sp || 1), r: f.r * (o.big || 1), big: o.big || 1, chief: !!o.chief, elite: !!o.elite, hc: 0, stun: 0, wind: 0, act: 2.5, n: 0, psn: 0, pd: 0, pt: 0, face: 1, dead: false };
      this.foes.push(e); return e;
    }
    spawnTuan(dt) { if (this.chief || this.time < 1) return; const T = this.tuan, f = this.chief = this.add(this.def.boss, { hp: 1, atk: 1, chief: true, d: 300, sp: T.k === 'nhanh' ? 1.35 : 1 }); if (T.k === 'khien') f.kh = f.khM = Math.round(f.max * 0.08); this.emit('chief', { f }); }
    spawn(dt) { if (this.tuan) return this.spawnTuan(dt); if (this.far < 440 && this.time > 1.6) this.far = 440; // mấy con đầu ra sát hơn để có đánh ngay
      // người chơi diệt nhanh thì quái cũng ra nhanh, nên vùng dễ trôi qua mau
      const p = Math.min(1, this.z / 12), E = this.ease, few = this.foes.length < 14 * E, lim = 48 + 44 * p, soft = this.chief ? 0.5 : 1;
      this.spT -= dt;
      if (this.spT <= 0 && this.foes.length < lim) { this.spT = (few ? 0.14 : 0.44) / soft / E; const n = 1 + Math.round(p * 1.5 * rnd() + 0.2); for (let i = 0; i < n; i++) this.add(pick(this.def.foes)); }
      if ((this.rush -= dt) <= 0 && !this.chief) { // cả đàn ùa vào
        this.rush = 11; const n = Math.round((12 + 14 * p) * E), side = rnd() * 6.283, ring = rnd() < 0.5;
        for (let i = 0; i < n; i++) this.add(pick(this.def.foes), { a: ring ? i / n * 6.283 : side + (i / n - 0.5) * 1.1, d: this.far - 10 + rnd() * 70 });
        this.emit('rush');
      }
      if (!this.mid && this.got > this.quota * 0.5) { this.mid = true; this.add(pick(this.def.foes), { hp: 4, atk: 0.9, big: 1.45, elite: true }); }
      if (!this.chief && this.got >= this.quota) {
        const bk = this.def.boss;
        this.chief = this.add(bk || pick(this.def.foes), bk ? { hp: 2.6, atk: 0.8, chief: true, d: 330 } : { hp: 9, atk: 1.1, big: 1.8, chief: true, d: 330 });
        this.emit('chief', { f: this.chief });
      }
      if (this.chief && (this.chiefT += dt) > 40) { this.chiefT -= 3; this.chief.atk *= 1.12; this.chief.sp *= 1.04; } // kéo dài quá thì nổi điên
    }
    hit(f, mul, kind, push = 0) {
      if (f.dead || f.inv > 0) return; if (f.ghost > 0) mul *= 0.35;
      if (this.sch.huyet && f.hp < f.max * 0.4) mul *= [1, 1.2, 1.4, 1.7][this.sch.huyet];
      if (this.five.tc && f.stun > 0) mul *= 1.3; if (this.tran?.in) mul *= 1 + TRAN.hi + TRAN.them * this.tran.u;
      if (kind === 'danh' || kind === 'dai') mul *= VUKHI[Math.min(4, realm(this.st.lv))];
      const crit = kind !== 'doc' && rnd() * 100 < this.s.crit;
      const d = Math.max(1, Math.round(this.s.atk * (1 + 0.18 * this.b('cong')) * mul * (this.buff.no > 0 ? 1.5 : 1) * between(0.9, 1.1) * (crit ? 1.8 + this.s.cm / 100 : 1) * (f.f.boss || f.chief ? 1 + this.s.bs / 100 : 1)));
      { const k = this.src || (kind === 'danh' ? 'danh' : kind); this.dmg[k] = (this.dmg[k] || 0) + Math.min(d, Math.max(0, f.hp)); } // sổ sát thương cuối trận, không tính phần đánh thừa
      const ai = this.src === 'm6' ? 1 : /^m\d/.test(this.src) ? 2 : 0; // ai đánh: 0 nhân vật, 1 linh thú, 2 đồng hành
      if (f.kh > 0) { f.kh -= d; this.emit('hit', { f, d, crit, kind, ai }); if (f.kh <= 0) { f.kh = 0; this.emit('vokh', { f }); } return; } // khiên của đại yêu: đòn phá khiên không vào máu
      f.hp -= d;
      if (push && !f.f.boss) { const a = Math.atan2(f.y - this.hero.y, f.x - this.hero.x), q = push / f.big; f.x += Math.cos(a) * q; f.y += Math.sin(a) * q; }
      this.emit('hit', { f, d, crit, kind, ai });
      if (this.s.ls) { const M = this.hero.max, Q = Math.min(M * 0.06, (this.lsQ ?? M * 0.06) + (this.time - (this.lsT || 0)) * M * 0.03), n = Math.min(Q, Math.min(d, f.max) * this.s.ls / 100 * 0.28); this.lsT = this.time; this.lsQ = this.hero.hp < M ? Q - n : Q; this.heal(n, true); } // hút máu nhiều nhất 3% máu tối đa mỗi giây
      if (kind === 'danh') { // hiệu ứng gắn vào đòn đánh thường
        const g = this.sch;
        if (this.five.tc && rnd() < 0.16) this.stun(f, 0.9);
        if (this.five.hs) { f.psn = 3; f.pd = Math.max(f.pd, 0.14); f.pt = f.pt > 0 ? f.pt : 0.5; }
        if (g.hoa && rnd() < [0, 0.12, 0.22, 0.35][g.hoa]) { f.psn = 4; f.pd = Math.max(f.pd, 0.3); f.pt = f.pt > 0 ? f.pt : 0.5; f.lua = 1; }
        if (g.loi && rnd() < [0, 0.08, 0.14, 0.22][g.loi]) { this.emit('bolt', { x: f.x, y: f.y }); if (f.hp > 0) f.hp -= this.s.atk * 1.2; }
      }
      if (f.hp <= 0) this.kill(f, kind);
    }
    heal(n, quiet) {
      const h = this.hero; if (this.sc?.lau) n *= 0.35; n = Math.min(h.max - h.hp, n);
      if (n > 0) { h.hp += n; if (!quiet && n >= 1) this.emit('heal', { d: Math.round(n) }); }
    }
    kill(f, kind) {
      if (f.dead) return;
      if (this.five.tm && kind !== 'no') this.booms.push([f.x, f.y]);
      if (this.five.dt && this.shots.length < 60 && rnd() < 0.35) { let t = null, m = 260 * 260; for (const o of this.foes) if (!o.dead && o !== f) { const q = d2(o, f); if (q < m) { m = q; t = o; } } if (t) { const a = Math.atan2(t.y - f.y, t.x - f.x); this.shots.push({ x: f.x, y: f.y - 14, vx: Math.cos(a) * 300, vy: Math.sin(a) * 300, a, t: 1, p: 2, hit: [f.id], mul: 1.3, col: 6 }); } }
      if (f.k === 'trung' && this.pools.length < 8 && rnd() < 0.22) this.pools.push({ x: f.x, y: f.y, r: 34, t: 3, T: 3, k: 'doc', d: f.atk * 0.45, n: 0.5, by: f });
      f.dead = true; f.hp = 0; this.breakOff(f); this.kills++; if (this.tuan) { this.emit('die', { f }); return; } this.got++; bump(this.st, 'kill'); this.ltT = 2.6; if (++this.lt > this.ltM) this.ltM = this.lt; if (this.lt === 25 || this.lt % 50 === 0) { const n = Math.max(1, Math.round(THACH * this.def.st * Math.min(12, 2 + this.lt / 25))); this.stone += n; this.emit('lien', { n: this.lt, st: n }); } // liên trảm: giết liền tay không ngắt quá 2,6 giây
      const big = f.chief ? 14 : f.elite ? 7 : 1, u = 0.24 * big, D = this.def;
      this.xp += D.xp * u; this.stone += D.st * u * THACH;
      if (rnd() < (D.kind === 0 ? 0.6 : 0.25) * u) this.herb += Math.ceil(big / 6) * this.boi();
      if (f.f.boss) this.herb += Math.round(6 * this.hd.gain);
      this.meat += (D.kind === 2 ? 1.5 + Math.floor(D.tier / 2) : 0.3) * u;
      this.emit('die', { f });
      if (f.chief) { this.nl('hon', 1, f); this.nl('dan', f.f.boss ? 3 : 1, f); } else if (f.elite) this.nl('cot', 1, f);
      if (!f.chief && rnd() < (f.elite ? DROP.elite : DROP.mob) * this.hd.drop) this.drop(rarityAt(D.tier), f);
      const sk = skinOf(this.map, f.k); if (sk && !this.st.skins.includes(sk) && rnd() < this.hd.drop * (f.f.boss ? DROP.skin.boss : f.chief ? DROP.skin.chief : DROP.skin.mob)) this.dress(f, sk);
      const go = gardenOpen(this.st), wk = MAPS[this.map].id;
      if (go && rnd() < (f.chief ? 0.15 : f.elite ? 0.05 : 0.0003)) this.sow('seed', 'thao', f);
      if (PLANT[wk]) { if (rnd() < (f.f.boss ? 0.14 : f.chief ? 0.03 : f.elite ? 0.01 : 0)) this.sow('seed', wk, f); if (f.f.boss && rnd() < 0.7) this.sow('mat', wk, f); }
      if (f.f.boss && go && this.st.dew < DEWMAX) { this.st.dew = Math.min(DEWMAX, this.st.dew + 1); this.sum.dew++; this.emit('dew', { f }); }
      if (f.rare) { this.drop(rarityAt(D.tier), f, undefined, 1); this.drop(rarityAt(D.tier), f); if (PLANT[wk] && rnd() < 0.3) this.sow('seed', wk, f); this.meet = null; }
      if (f === this.chief) return;
      if (f.elite) for (let i = 0; i < 8; i++) this.orbs.push({ x: f.x + between(-34, 34), y: f.y + between(-34, 34), v: 1, t: 0 });
      else this.orbs.push({ x: f.x, y: f.y, v: 1, t: rnd() < 0.014 ? 1 : 0 }); // t = 1: linh quả hồi máu
    }
    sow(t, k, f) { this.st[t][k]++; this.sum[t][k] = (this.sum[t][k] || 0) + 1; this.emit(t, { k, f }); }
    box(f, o) { // đồ rớt nằm trong rương, chạy tới mới mở
      const a = rnd() * 6.283, d = f === this.hero ? 60 : 16 + rnd() * 22, c = { x: f.x + Math.cos(a) * d, y: f.y + Math.sin(a) * d, x0: f.x, y0: f.y, t: 0, ...o }; this.world.push(c, 14); this.chests.push(c); this.emit('box', { c });
      if (this.chests.length > 26) this.unbox(this.chests.reduce((p, q) => q.r < p.r ? q : p), 1);
    }
    unbox(c, quiet) { // quiet: 1 = nền đất quá nhiều rương nên tự thu, chỉ báo tên; true = lúc ra khỏi trận, màn kết quả đã kể
      this.chests.splice(this.chests.indexOf(c), 1);
      if (c.k) { this.sum.skin.push(c.k); this.emit('skin', { k: c.k, f: c }); return; }
      this.loot.push(c.it); bump(this.st, 'gear'); const w = addItem(this.st, c.it); if (w) { this.sum.lost++; this.stone += price(w); this.thiet(thietOf(w)); } // túi đầy thì món yếu nhất tự đổi ra linh thạch
      if (quiet !== true) this.emit('loot', { it: c.it, f: c, xa: quiet, doi: w === c.it });
    }
    nl(k, n, f) { n = Math.floor(n) + (rnd() < n % 1 ? 1 : 0); if (!n) return; this.st.nl[k] += n; (this.sum.nl ||= {})[k] = (this.sum.nl[k] || 0) + n; this.emit('nl', { k, n, f }); }
    thiet(n) { this.st.thiet += n; this.sum.thiet = (this.sum.thiet || 0) + n; }
    dress(f, k) {
      this.st.skins.push(k); this.box(f, { k, r: 4 });
    }
    drop(rates, f, slot, set) {
      const sd = !f ? 0 : f.f.boss ? SETDROP.boss : f.chief ? SETDROP.chief : f.elite ? SETDROP.elite : SETDROP.mob;
      const it = makeItem(this.st, Math.min(this.def.lv, gearCap(this.st.lv)), rollRarity(rates), slot, set || (slot === undefined && rnd() < sd * this.hd.drop) ? MAPS[this.map].id : null, f?.f?.boss || f?.rare ? 1 : 0);
      this.box(f || this.hero, { it, r: it.r });
    }
    breakOff(f) { if (f.mv && !f.f.boss && !f.mv.go) { f.mv = null; f.hid = 0; this.zones = this.zones.filter(z => z.by !== f); return true; } if (f.wind > 0) { f.wind = 0; this.mq = this.mq.filter(q => q.by !== f); this.zones = this.zones.filter(z => z.by !== f); return true; } return false; }
    stun(f, t) { if (this.breakOff(f)) this.emit('break', { f }); f.stun = Math.max(f.stun, t * (f.f.boss ? 0.5 : 1)); }
    bay() { // bày trận
      const h = this.hero, g = tranGia(this.st); if (this.over || this.choice || !tranMo(this.st) || this.tranCd > 0 || this.st.stone < g) return false;
      this.st.stone -= g; this.tranCd = TRAN.cd; this.tran = { x: h.x, y: h.y, r: TRAN.r, t: TRAN.t, a: 0, u: 0, in: 1 }; this.emit('tran'); return true;
    }
    tranTick(dt) {
      if (this.tranCd > 0) this.tranCd -= dt; const T = this.tran; if (!T) return;
      T.a += dt; T.in = d2(T, this.hero) < T.r ** 2 ? 1 : 0; T.u = Math.max(0, Math.min(1, T.u + (T.in ? dt / TRAN.lau : -dt / 2))); if ((T.t -= dt) <= 0) this.tran = null;
    }
    rotPhu(n) { // phù rớt: ưu tiên loại đang ít nhất, đầy chín tấm thì thôi
      for (; n-- > 0;) { const P = this.st.phu, it = Math.min(...Object.values(P)); if (it >= PHUMAX) return; const k = pick(Object.keys(PHU).filter(k => P[k] === it)); P[k]++; (this.sum.phu ||= {})[k] = (this.sum.phu[k] || 0) + 1; this.emit('nhatphu', { k }); }
    }
    phu(k) { // dùng một tấm phù
      const h = this.hero, D = this.phuD ||= {}; if (this.over || this.choice || !PHU[k] || !gardenOpen(this.st) || !(this.st.phu[k] > 0) || (D[k] || 0) >= PHUDUNG || this.phuT > this.time) return false;
      if (k === 'hoa' && !this.near(h.x, h.y, 300).length) return false;
      this.st.phu[k]--; D[k] = (D[k] || 0) + 1; this.phuT = this.time + 1.2; this.emit('phu', { k }); this.src = 'phu';
      if (k === 'hoa') for (const f of this.near(h.x, h.y, 300)) this.hit(f, 5 * this.sp, 'no', 30);
      else if (k === 'kim') { h.sh += Math.round(h.max * 0.45); this.buff.thu = Math.max(this.buff.thu, 4); }
      else if (k === 'dinh') { this.bolts = []; for (const f of this.near(h.x, h.y, 430)) this.stun(f, 3); }
      else { for (const o of this.orbs) o.go = true; this.heal(h.max * 0.25); }
      this.src = ''; return true;
    }
    cast(i) {
      if (this.over || this.choice || !this.has[i] || this.cd[i] > 0) return false;
      const k = this.K.skills[i], h = this.hero, foe = this.closest(420);
      if (!foe && !k.self) return false;
      this.cd[i] = k.cd * (1 - Math.min(40, this.s.cdr) / 100) * Math.pow(0.88, this.b('chieu'));
      if (k.heal) this.heal(h.max * k.heal);
      if (k.buff) this.buff[k.buff[0]] = k.buff[1];
      const ar = this.area; if (k.kn) return this.kyNang(i, k, h, foe, ar); this.src = 's' + i;
      if (i === 0) { // đâm xuyên một đường, ưu tiên kẻ đang gồng
        const t = this.foes.find(f => !f.dead && f.wind > 0 && d2(f, h) < 380 * 380) || foe, a = Math.atan2(t.y - h.y, t.x - h.x), len = 330 * ar, w = 34 * ar;
        this.emit('cast', { i, k, a, len });
        for (const f of this.foes) if (!f.dead) {
          const dx = f.x - h.x, dy = f.y - h.y, u = dx * Math.cos(a) + dy * Math.sin(a), v = Math.abs(dy * Math.cos(a) - dx * Math.sin(a));
          if (u > -20 && u < len + f.r && v < w + f.r) { const g = f.wind > 0; if (g) this.stun(f, k.stun); this.hit(f, (g ? k.brk : k.mul) * this.sp, 'don', 14); }
        }
      } else if (k.one) {
        const t = this.near(h.x, h.y, 400).reduce((a, b) => b.max > a.max ? b : a, foe);
        this.emit('cast', { i, k, x: t.x, y: t.y, r: 120 * ar });
        for (const f of this.near(t.x, t.y, 120 * ar)) this.hit(f, k.mul * this.sp * (f === t ? 1 : 0.5), 'don', 10);
      } else {
        const R = (k.self ? 150 : 215) * ar;
        this.emit('cast', { i, k, x: h.x, y: h.y, r: R });
        if (!k.self) for (const f of this.near(h.x, h.y, R)) {
          if (k.stun) this.stun(f, k.stun);
          if (k.psn) { f.psn = 4; f.pd = k.psn / 8 * this.sp; f.pt = 0.5; }
          if (k.mul) this.hit(f, k.mul * this.sp, 'lan', 18);
        }
      }
      this.src = '';
      return true;
    }
    /* bốn chiêu lớn. Sét nhảy tính ngay; ba chiêu còn lại sống vài giây trong this.kns, mỗi bước tính một lần ở knTick */
    kyNang(i, k, h, foe, ar) {
      const o = { i, k, kn: k.kn, x: h.x, y: h.y, t: 0, d: k.t || 0, ar };
      if (k.kn === 'loi') { const P = [], da = new Set(); let t = foe; while (t && P.length < k.n) { P.push(t); da.add(t); let b = null, m = (190 * ar) ** 2; for (const f of this.foes) if (!f.dead && !da.has(f)) { const d = d2(f, t); if (d < m) { m = d; b = f; } } t = b; } o.p = P.map(f => [f.x, f.y]); this.emit('cast', o); this.src = 's' + i; P.forEach((f, j) => { this.stun(f, k.stun); this.hit(f, k.mul * 0.95 ** j * this.sp, 'lan', 6); }); this.src = ''; return true; }
      if (k.kn === 'tran') { o.r = 150 * ar; o.n = 0; }
      if (k.kn === 'trang') { o.a = Math.atan2(foe.y - h.y, foe.x - h.x); o.L = 310 * ar; o.r = 52 * ar; o.da = [new Set(), new Set()]; }
      if (k.kn === 'hut') { const c = this.near(h.x, h.y, 300).slice(0, 24); let b = foe, m = -1; for (const f of c) { let n = 0; for (const g of c) if (d2(f, g) < 14400) n++; if (n > m) { m = n; b = f; } } o.x = b.x; o.y = b.y; o.r = 200 * ar; }
      this.kns.push(o); this.emit('cast', o); return true;
    }
    knTick(dt) {
      const h = this.hero; if (!this.kns.length) return;
      for (const o of this.kns) { o.t += dt; this.src = 's' + o.i; const k = o.k;
        if (o.kn === 'tran') { o.x = h.x; o.y = h.y; if (o.t >= (o.n + 1) * 0.3) { o.n++; for (const f of this.near(h.x, h.y, o.r)) this.hit(f, k.mul * this.sp, 'lan', 2); } }
        else if (o.kn === 'trang') { // đi thẳng ra rồi bay về chỗ nhân vật đang đứng, mỗi lượt trúng mỗi con một lần
          const u = Math.min(1, o.t / o.d), v = u > 0.5 ? 1 : 0, q = Math.sin(u * Math.PI), bx = o.x0 ??= o.x, by = o.y0 ??= o.y, ox = v ? h.x + (bx - h.x) * (1 - u) * 2 : bx, oy = v ? h.y + (by - h.y) * (1 - u) * 2 : by, w = Math.sin(u * Math.PI * 2) * 46;
          o.x = ox + Math.cos(o.a) * o.L * q - Math.sin(o.a) * w; o.y = oy + Math.sin(o.a) * o.L * q + Math.cos(o.a) * w;
          for (const f of this.near(o.x, o.y, o.r)) if (!o.da[v].has(f)) { o.da[v].add(f); this.hit(f, k.mul * this.sp, 'lan', 8); } }
        else { for (const f of this.near(o.x, o.y, o.r * 1.25)) if (!f.f.boss) { const dx = o.x - f.x, dy = o.y - f.y, l = Math.hypot(dx, dy) || 1, m = Math.min(Math.max(0, l - 12), (f.chief ? 90 : 230) * dt); f.x += dx / l * m; f.y += dy / l * m; }
          if (o.t >= o.d) { this.emit('hutno', { x: o.x, y: o.y, r: o.r }); for (const f of this.near(o.x, o.y, o.r)) this.hit(f, k.mul * this.sp, 'no', 26); } } }
      this.src = ''; this.kns = this.kns.filter(o => o.t < o.d);
    }
    escort(dt) { // đồng hành và linh thú: có quái trong vòng quanh nhân vật thì tự chạy tới đánh, mỗi người một con; hết quái hoặc đi quá xa thì về đội hình
      const h = this.hero, T = this.trail, RA = 330, XA = 380, OFF = [[-96, 6], [96, 6], [-60, 68], [60, 68], [-78, -62], [78, -62], [0, 92]];
      if (!T.length || (T[0].x - h.x) ** 2 + (T[0].y - h.y) ** 2 > 80) { T.unshift({ x: h.x, y: h.y }); if (T.length > 30) T.pop(); }
      for (const m of this.mates) {
        if (m.pet) { this.fetch(m, dt, T, OFF); continue; }
        const far = d2(m, h), keep = m.pet ? 24 : 40 + m.i * 5; m.sw = Math.max(0, m.sw - dt); m.look = (m.look || 0) - dt; m.vx ||= 0; m.vy ||= 0;
        if (far > XA * XA) { m.back = 1; m.foe = null; } else if (m.back && far < 110 * 110) m.back = 0;
        if (m.foe && (m.foe.dead || d2(m.foe, h) > (RA + 30) ** 2)) { m.foe = null; m.look = 0; }
        if (!m.back && m.look <= 0) { // chọn con gần mình, né con đã có người đánh; đang đánh con nào thì ưu tiên giữ
          m.look = 0.45 + m.i * 0.02; let b = null, d = 1e9;
          for (const f of this.foes) if (!f.dead && d2(f, h) < RA * RA) { let e = Math.sqrt(d2(f, m)) - (f === m.foe ? 45 : 0); for (const o of this.mates) if (o !== m && o.foe === f) e += 70; if (e < d) { d = e; b = f; } }
          if (b !== m.foe) m.go = 1; m.foe = b;
        }
        let dx, dy, cap; const f = m.foe;
        if (f) {
          const l = Math.sqrt(d2(f, m)) || 1, want = keep + f.r; if (l > want + 22) m.go = 1; else if (l < want + 4) m.go = 0;
          const k = m.go ? (l - want) / l : 0; dx = (f.x - m.x) * k; dy = (f.y - m.y) * k; cap = m.pet ? 250 : 215;
        } else { const p = T[Math.min(T.length - 1, 3)]; dx = p.x + OFF[m.i][0] - m.x; dy = p.y + OFF[m.i][1] - m.y; cap = far > 420 * 420 ? 1e4 : 330; }
        const l = Math.hypot(dx, dy), sp = l > 1.5 ? Math.min(cap, l * 5) : 0, q = Math.min(1, dt * 12), ux = l ? dx / l : 0, uy = l ? dy / l : 0;
        let ax = 0, ay = 0; for (const o of this.mates) if (o !== m) { const u = m.x - o.x, v = m.y - o.y, g = Math.hypot(u, v); if (g < 58 && (sp > 20 || g < 38)) { ax += (g ? u / g : m.i - o.i) * (58 - g) * 4; ay += (g ? v / g : 1) * (58 - g) * 4; } }
        m.vx += (ux * sp + ax - m.vx) * q; m.vy += (uy * sp + ay - m.vy) * q; m.x += m.vx * dt; m.y += m.vy * dt;
        if (!m.pet) { const n = this.world.push(m, 7); if (n && sp > 20) { m.side ||= ux * -n.y + uy * n.x < 0 ? -1 : 1; m.x += -n.y * m.side * sp * 0.7 * dt; m.y += n.x * m.side * sp * 0.7 * dt; } else if (!n) m.side = 0; }
        if ((m.cd -= dt) > 0) continue;
        let b = f && !f.dead && d2(f, m) < 230 * 230 ? f : null, d = 230 * 230; if (!b) for (const f of this.foes) if (!f.dead) { const e = d2(f, m); if (e < d) { d = e; b = f; } }
        if (!b) { m.cd = 0.15; continue; }
        m.cd = 1.05; m.sw = 0.2; m.face = b.x < m.x ? -1 : 1; const a = Math.atan2(b.y - 14 - m.y + 16, b.x - m.x);
        this.shots.push({ who: m.i, x: m.x, y: m.y - 16, vx: Math.cos(a) * 430, vy: Math.sin(a) * 430, a, t: 0.6, p: 1, hit: [], mul: m.mul, col: m.c.roots[m.n = ((m.n ?? -1) + 1) % m.c.roots.length] });
      }
    }
    fetch(m, dt, T, OFF) { // linh thú: việc chính là đi cõng rương về cho nhân vật mở, mỗi chuyến tối đa ba rương; rảnh thì lao vào cắn quái
      const h = this.hero; m.bag = (m.bag || []).filter(c => this.chests.includes(c)); m.sw = Math.max(0, m.sw - dt); m.lu = Math.max(0, (m.lu || 0) - dt); m.vx ||= 0; m.vy ||= 0;
      let c = null, d = 1e9; if (m.bag.length < 3) for (const o of this.chests) if (!o.car && o.t > 0.6) { const e = d2(o, m), g = d2(o, h); if (g > 4900 && g < 193600 && e < d && (!m.bag.length || e < 22500)) { d = e; c = o; } }
      m.want = c; let gx, gy, cap = 300, stop = 0, f = null;
      if (c) { gx = c.x; gy = c.y; if (d < 340) { c.car = 1; m.bag.push(c); this.emit('cap', { c }); } }
      else if (m.bag.length) { gx = h.x; gy = h.y; }
      else {
        let b = 330 * 330; if (m.foe && (m.foe.dead || d2(m.foe, h) > 360 * 360)) m.foe = null;
        if (!m.foe) for (const o of this.foes) if (!o.dead && d2(o, h) < 330 * 330) { const e = d2(o, m); if (e < b) { b = e; m.foe = o; } }
        f = m.foe; if (f) { gx = f.x; gy = f.y; stop = 20 + f.r; cap = 260; } else { const p = T[Math.min(T.length - 1, 2 + m.i * 3)]; gx = p.x + OFF[m.i][0]; gy = p.y + OFF[m.i][1]; }
      }
      if (d2(m, h) > 520 * 520) cap = 1e4;
      const dx = gx - m.x, dy = gy - m.y, l = Math.hypot(dx, dy) || 1, sp = l - stop > 1.5 ? Math.min(cap, (l - stop) * (c ? 9 : 5)) : 0, q = Math.min(1, dt * 11);
      m.vx += (dx / l * sp - m.vx) * q; m.vy += (dy / l * sp - m.vy) * q; m.x += m.vx * dt; m.y += m.vy * dt;
      for (const o of m.bag) { o.x = m.x; o.y = m.y; }
      if ((m.cd -= dt) > 0) return;
      let b = null, e = 1e9; for (const o of this.foes) if (!o.dead) { const g = Math.sqrt(d2(o, m)) - o.r; if (g < 40 && g < e) { e = g; b = o; } }
      if (!b) { m.cd = 0.1; return; }
      m.cd = 0.85; m.sw = 0.2; m.lu = 0.3; m.la = Math.atan2(b.y - m.y, b.x - m.x); m.face = b.x < m.x ? -1 : 1; this.emit('sh', { el: 5, x: b.x, y: b.y, a: m.la });
      this.src = 'm6'; for (const o of this.near(b.x, b.y, 38)) { o.el = 5; o.ka = m.la; this.hit(o, m.mul * (o === b ? 1 : 0.5), 'phu', o === b ? 8 : 0); } this.src = '';
    }
    aid(x) { // nhân vật phụ và linh thú tự thi triển
      const h = this.hero, t = this.closest(380);
      if (!t && x.fx !== 'heal' && x.fx !== 'shield') { x.t = 0.5; return; }
      this.emit('help', { h: x, f: t });
      if (x.fx === 'heal') this.heal(h.max * x.p);
      else if (x.fx === 'shield') h.sh = Math.max(h.sh, Math.round(h.max * x.p));
      else if (x.fx === 'cd') this.cd = this.cd.map(c => Math.max(0, c - x.p));
      else if (x.fx === 'burn') for (const f of this.near(t.x, t.y, 130)) { f.lua = 1; f.psn = 4; f.pd = Math.max(f.pd, x.p / 8); f.pt = 0.5; }
      else if (x.fx === 'hit') for (const f of this.near(t.x, t.y, 62)) { f.el = 0; f.ka = null; this.src = x.who === 9 ? 'm6' : 'm' + x.who; this.hit(f, x.p, 'phu'); this.src = ''; }
      else if (x.fx === 'stun') for (const f of this.near(t.x, t.y, 95)) this.stun(f, x.p);
    }
    look(h, x, dt) { // quay mặt: chạy thì theo hướng chạy khi đẩy ngang rõ ràng; đứng thì chỉ quay khi quái dồn hẳn về phía sau lưng một lúc
      let d = 0, w = 0.05; h.fc = (h.fc || 0) + dt;
      if (h.move) { if (Math.abs(x) > 0.34) { d = x < 0 ? -1 : 1; if (h.fc < 0.22) w = 0.22; } }
      else { let a = 0, b = 0; for (const f of this.foes) { if (f.dead) continue; const u = (f.x - h.x) * h.face; if (Math.abs(u) > 12 && Math.abs(u) < 230 && Math.abs(f.y - h.y) < 230) u > 0 ? a++ : b++; } if (b && b >= a * 3 + 1) { d = -h.face; w = 0.5; } }
      if (d && d !== h.face) { if ((h.ft = (h.ft || 0) + dt) >= w) { h.face = d; h.ft = h.fc = 0; } } else h.ft = 0;
    }
    attack() { // mỗi loại vũ khí một kiểu; w = -1 là phi châm, lối riêng của nữ khi tay không
      const h = this.hero, w = this.w, W = WEAPS[w], R = (W ? W.R : 290) * this.area, t = this.closest(R + 20);
      if (!t) { h.cd = 0.08; return; }
      h.cd = (W ? W.cd : 0.72) / (1 + this.s.spd / 100) / (1 + 0.15 * this.b('toc'));
      const a = Math.atan2(t.y - h.y, t.x - h.x), C = Math.cos(a), S = Math.sin(a);
      const shot = (o, mul, p, v) => this.shots.push({ x: h.x, y: h.y - 12, vx: Math.cos(a + o) * v, vy: Math.sin(a + o) * v, a: a + o, t: R / v + 0.1, p, hit: [], q: mul, w });
      this.emit('swing', { a, r: R, w });
      if (w === 0 || w === 3) { const wide = W.wide; for (const f of this.near(h.x, h.y, R)) { let q = Math.abs(Math.atan2(f.y - h.y, f.x - h.x) - a); if (q > Math.PI) q = 6.283 - q; if (q < wide || d2(f, h) < 900) this.hit(f, W.mul, 'danh', w ? 18 : 10); } }
      else if (w === 1) shot(0, W.mul * (d2(t, h) < 90 * 90 ? W.near : 1), W.p, 640);
      else if (w === 2) for (const f of this.near(h.x, h.y, R)) { const dx = f.x - h.x, dy = f.y - h.y, u = dx * C + dy * S, v = Math.abs(dy * C - dx * S); if (d2(f, h) < 900 || (u > -10 && v < 24 + f.r)) this.hit(f, W.mul, 'danh', 14); }
      else for (const o of [-0.13, 0, 0.13]) shot(o, 0.62, 3, 540);
      const rk = this.st.lv ? realm(this.st.lv) + 1 : 0; // từ Trúc Cơ: cứ tám nhát thì tung một đòn lớn quanh người, cảnh giới càng cao càng rộng
      if (rk > 1 && ++this.heavy % 8 === 0) { const r = (135 + 22 * rk) * this.area; this.emit('great', { a, r, w }); for (const f of this.near(h.x, h.y, r)) this.hit(f, 0.45 + 0.1 * rk, 'dai', 18); }
      if (this.five.ml && ++this.swings % 4 === 0) for (let i = 0; i < 8; i++) { const b = i * 0.785; this.shots.push({ x: h.x, y: h.y - 12, vx: Math.cos(b) * 380, vy: Math.sin(b) * 380, a: b, t: 0.6, p: 4, hit: [], q: 0.9, w: 9 }); }
    }
    /* đòn có báo trước: từ Trúc Cơ, mất ít nhất một phần máu tối đa (thủ giảm nhiều nhất một nửa), nên lúc nào cũng phải né */
    nang(f) { return f?.f?.boss ? 0.24 : f?.chief || f?.elite ? 0.15 : 0.09; }
    strike(d0, big, f, by = f, pc = 0) {
      const h = this.hero; this.by = by?.k ? by : this.chief && !this.chief.dead ? this.chief : this.by;
      if (this.buff.ne > 0) { if (h.safe <= 0) { h.safe = 0.4; this.emit('miss'); } return; }
      if (!big && h.safe > 0) return;
      h.safe = big ? 0.35 : 0.16; if (big && this.tran?.in) { this.emit('tranvo', { x: this.tran.x, y: this.tran.y, r: this.tran.r }); this.tran = null; }
      const gt = 70 / (70 + this.s.def); let d = d0 * between(0.9, 1.1) * gt; if (pc && realm(this.st.lv) > 0 && !(this.pcT > this.time)) { const n = this.pcN = this.time < (this.pcH || 0) ? Math.min(5, this.pcN + 1) : 0; this.pcH = this.time + 6; d = Math.max(d, h.max * pc * (0.8 + 0.2 * realm(this.st.lv)) * (0.5 + 0.5 * gt)) * (1 + 0.5 * n); this.pcT = this.time + 0.45; if (n === 3) this.emit('trung'); } if (this.im > 4) d *= 1.8; /* đại yêu: đứng yên quá 4 giây thì đòn nào cũng đau hơn */ d = Math.max(1, Math.round(d * (this.buff.thu > 0 ? 0.5 : 1)));
      const ab = Math.min(h.sh, pc && this.pcN > 2 ? Math.round(d / 2) : d); h.sh -= ab; h.hp -= d - ab;
      this.emit('hurt', { d, big, f });
      if (this.tuan?.k === 'hut' && big && this.chief && !this.chief.dead) { const c = this.chief, n = Math.min(c.max - c.hp, Math.round(c.max * 0.01)); if (n > 0) { c.hp += n; this.emit('hutc', { f: c, d: n }); } }
      const rf = (this.five.tn ? 2 : 0) + [0, 0.8, 1.6, 3][this.sch.phan];
      if (rf && this.refT <= this.time) { this.refT = this.time + 0.5; this.emit('ref', { r: 100 }); if (this.five.tn) this.heal(h.max * 0.02, true); for (const o of this.near(h.x, h.y, 100)) this.hit(o, rf, 'no', 10); }
      if (h.hp <= 0 && !this.over && this.soul) { const n = this.soul; this.soul = 0; h.hp = Math.round(h.max * soulHp(n) / 100); this.buff.ne = 1.8 + 0.3 * n; this.bolts = []; for (const o of this.near(h.x, h.y, 230)) { this.stun(o, 1.6); this.hit(o, 1.5 + 0.5 * n, 'no', 40); } this.emit('soul'); return; }
      if (h.hp <= 0 && !this.over) { h.hp = 0; this.over = 'lose'; this.emit('lose'); }
    }
    walk(h, ux, uy, len) { // chạm vật cản thì trượt theo cạnh; đâm thẳng vào gốc cây, tảng đá thì tự lách sang bên gần hơn
      const n = this.world.push(h, 9);
      if (n && len) { // giữ tốc độ trượt đều quanh vật cản, và nhớ bên đang lách để không giật qua giật lại
        const k = ux * -n.y + uy * n.x, round = n.o.x === n.o.x2 && n.o.y === n.o.y2;
        if (!(h.sl > this.time) || Math.abs(k) > 0.35) h.sd = k < 0 ? -1 : 1; h.sl = this.time + 0.25;
        const add = round || Math.abs(k) > 0.25 ? Math.max(0, 0.85 - k * h.sd) * len : 0; h.x += -n.y * h.sd * add; h.y += n.x * h.sd * add; this.world.push(h, 9);
      }
      const P = this.world.chunk(Math.floor(h.x / CH), Math.floor(h.y / CH)).poi;
      if (P && !P.off && d2(P, h) < 40 * 40) { P.off = 1; this.world.used.add(P.id); this.find(P); }
    }
    find(P) { // vật nhặt được trên đường đi
      const D = this.def, f = { x: P.x, y: P.y, f: {} };
      if (P.t === 'ruong') { this.stone += D.st * 1.2 * THACH; if (rnd() < 0.22) this.drop(rarityAt(D.tier), f); }
      else if (P.t === 'tuyen') this.heal(this.hero.max * 0.35);
      else if (P.t === 'bia') this.buff.no = Math.max(this.buff.no, 8);
      else { this.herb += 2 + Math.floor(D.tier / 2); if (gardenOpen(this.st) && rnd() < 0.12) this.sow('seed', 'thao', f); }
      this.emit('poi', { t: P.t, x: P.x, y: P.y });
    }
    /* ---- chiêu riêng của từng loài: luôn báo trước, mỗi lúc chỉ vài con ra chiêu ---- */
    fan(f, n, gap, v, m, a0) { const h = this.hero, a = a0 ?? Math.atan2(h.y - f.y, h.x - f.x); for (let i = 0; i < n && this.bolts.length < 60; i++) { const b = a + (i - (n - 1) / 2) * gap; this.bolts.push({ x: f.x, y: f.y - 14, vx: Math.cos(b) * v, vy: Math.sin(b) * v, t: 380 / v, d: f.atk * m, k: f.k, by: f }); } }
    warn(f, x, y, r, T, m, o = {}) { this.zones.push({ by: f, x, y, r, T, w: T, m, ...o }); }
    line(f, a, len, hw, T, m, o = {}) { const x1 = o.x1 ?? f.x, y1 = o.y1 ?? f.y, x2 = x1 + Math.cos(a) * len, y2 = y1 + Math.sin(a) * len, h = this.hero, u = Math.max(0, Math.min(1, ((h.x - x1) * (x2 - x1) + (h.y - y1) * (y2 - y1)) / len / len)); this.zones.push({ by: f, ln: [x1, y1, x2, y2, hw], x: x1 + (x2 - x1) * u, y: y1 + (y2 - y1) * u, r: hw + 8, T, w: T, m, ...o }); }
    inside(z, h) { if (!z.ln) return d2(z, h) < (z.r + 8) ** 2; const [a, b, c, d, w] = z.ln, L = (c - a) ** 2 + (d - b) ** 2, u = Math.max(0, Math.min(1, ((h.x - a) * (c - a) + (h.y - b) * (d - b)) / L)); return (h.x - a - (c - a) * u) ** 2 + (h.y - b - (d - b) * u) ** 2 < (w + 8) ** 2; }
    trick(f, dt) {
      const M = MOVES[f.k]; if (!M) return false; f.mt = (f.mt ?? between(1.5, M.cd + 2)) - dt; if (f.mt > 0) return false;
      const h = this.hero, d = Math.hypot(h.x - f.x, h.y - f.y); if (d < M.min || d > M.max) { f.mt = 0.4; return false; }
      if (this.acts >= Math.min(6, 2 + Math.floor(this.z / 3))) { f.mt = between(0.3, 1.2); return false; }
      f.mt = M.cd * between(0.8, 1.3); const a = Math.atan2(h.y - f.y, h.x - f.x), v = f.mv = { k: M.k, t: M.wind, T: M.wind, a }; f.face = h.x < f.x ? -1 : 1;
      if (M.k === 'nhay') { const q = Math.min(d, 210); v.x = f.x + Math.cos(a) * q; v.y = f.y + Math.sin(a) * q; this.warn(f, v.x, v.y, 36, M.wind + 0.26, 1.5, { cold: f.k === 'tuyet' }); }
      if (M.k === 'huc') this.line(f, a, 280, 20, M.wind, 0, { soft: 1 });
      if (M.k === 'dap') this.warn(f, f.x, f.y, 66, M.wind, 1.9);
      if (M.k === 'don') this.warn(f, v.x = h.x, v.y = h.y, 44, M.wind, 1.7);
      if (M.k === 'phun') this.warn(null, h.x, h.y, 48, 1, 1.3, { pool: 'lua', d: f.atk });
      return true;
    }
    moving(f, dt) { // true: đang ra chiêu nên không đuổi theo
      const v = f.mv, h = this.hero; v.t -= dt;
      if (v.go) { // đang lao đi
        if (v.k === 'nhay') { const q = Math.min(1, dt / Math.max(dt, v.t + dt)); f.x += (v.x - f.x) * q; f.y += (v.y - f.y) * q; f.air = Math.max(0, v.t / 0.26); }
        else { f.x += Math.cos(v.a) * 520 * dt; f.y += Math.sin(v.a) * 520 * dt; if (!v.hit && d2(f, h) < (f.r + 14) ** 2) { v.hit = 1; this.strike(f.atk * 1.8, true, f, f, this.nang(f)); } if (!FLY[f.k] && this.world.push(f, Math.min(18, f.r * 0.75))) v.t = 0; }
        if (v.t <= 0) { f.mv = null; f.air = 0; f.hid = 0; }
        return true;
      }
      if (v.k === 'don') f.hid = 1;
      if (v.t > 0) return true;
      if (v.k === 'nhay') { v.go = 1; v.t = 0.26; return true; }
      if (v.k === 'huc') { v.go = 1; v.t = 0.52; return true; }
      f.mv = null; f.hid = 0;
      if (v.k === 'dao') this.fan(f, 1, 0, 250, 1.1); else if (v.k === 'phuon') this.fan(f, 3, 0.3, 140, 1); else if (v.k === 'don') { f.x = v.x + 6; f.y = v.y - 4; f.gh = 1; }
      else if (v.k === 'ao') f.ghost = 2.2;
      return true;
    }
    sat(dt) { // sát cơ: từ Trúc Cơ, đứng mãi một chỗ thì khí huyết ngưng trệ và bị khóa vị trí
      const h = this.hero; if (realm(this.st.lv) < 1 || !this.foes.length) return; const s = this.sc ||= { x: h.x, y: h.y, t: 0, lau: 0 };
      if (d2(s, h) > 4900) { s.x = h.x; s.y = h.y; s.t = s.lau = 0; return; }
      if ((s.t += dt) > 4) { s.t = 1.8; if (!s.lau) this.emit('sat'); s.lau = 1; this.warn(null, h.x, h.y, 60, 1.1, 1.6, { d: this.def.A }); }
    }
    tai(dt) { // từ đợt hai, khoảng hai mươi giây một lần, luôn báo trước; đang đánh trùm hay gặp kỳ ngộ thì thôi
      const h = this.hero, k = TAI[MAPS[this.map].id], A = this.def.A, o = this.tro; if (!k || this.tuan) return;
      if (o) {
        o.t -= dt;
        if (o.k === 'song') { // tường sóng quét dọc theo vệt báo trước, cuốn cả người lẫn quái
          if ((o.w -= dt) <= 0) { const v = 540, ux = Math.cos(o.a), uy = Math.sin(o.a); o.x += ux * v * dt; o.y += uy * v * dt; const trong = (p, r) => { const a = (p.x - o.x) * ux + (p.y - o.y) * uy, b = (p.y - o.y) * ux - (p.x - o.x) * uy; return Math.abs(a) < 40 + r && Math.abs(b) < 104; };
            for (const f of this.foes) if (!f.dead && trong(f, 0)) { f.x += ux * v * 0.6 * dt; f.y += uy * v * 0.6 * dt; if (!o.hit.includes(f.id)) { o.hit.push(f.id); this.hit(f, 0.9, 'no', 0); } }
            if (trong(h, 0)) { h.x += ux * v * 0.5 * dt; h.y += uy * v * 0.5 * dt; if (!o.me) { o.me = 1; this.strike(A * 1.5, true, null, null, 0.14); if (this.over) return; } } }
        } else if (o.k === 'loc') { // lốc đuổi theo chậm hơn người chạy, hút quái vào giữa
          const d = Math.sqrt(d2(o, h)) || 1, s = this.time * 1.7; o.x += ((h.x - o.x) / d * 92 + Math.cos(s) * 46) * dt; o.y += ((h.y - o.y) / d * 92 + Math.sin(s) * 46) * dt; o.n -= dt;
          for (const f of this.near(o.x, o.y, 120)) { const e = Math.sqrt(d2(f, o)) || 1; f.x += (o.x - f.x) / e * 70 * dt; f.y += (o.y - f.y) / e * 70 * dt; if (o.n <= 0 && e < 70) this.hit(f, 0.4, 'no', 0); }
          if (d < 150) { h.x += (o.x - h.x) / d * 34 * dt; h.y += (o.y - h.y) / d * 34 * dt; } if (o.n <= 0) { o.n = 0.5; if (d < 48 && o.t < 6.4) { this.strike(A * 0.8, true, null, null, 0.07); if (this.over) return; } }
        } else if ((o.n -= dt) <= 0 && o.c-- > 0) { // rải dần quanh chỗ đang đứng
          const r = o.i++ ? 170 : 0, x = h.x + between(-r, r), y = h.y + between(-r, r); o.n = o.g;
          if (k === 'suong') this.warn(null, x, y, 56, 1.3, 0, { soft: 1, pool: 'doc', d: A * 0.8 });
          else if (k === 'nham') this.warn(null, x, y, 52, 1.35, 1.2, { pool: 'lua', d: A });
          else if (k === 'da') this.warn(null, x, y, 50, 1.2, 1.6, { d: A, da: 1 });
          else if (k === 'tuyet') this.warn(null, x, y, 62, 1.25, 1, { d: A, cold: 1 });
        }
        if (o.t <= 0) this.tro = null; return;
      }
      if (this.thap || this.z < 2 || (this.chief && !this.chief.dead) || this.meet || (this.troT = (this.troT ?? 9) - dt) > 0) return;
      this.troT = between(17, 23); this.emit('tai', { k });
      if (k === 'song') { const a = pick([0, 1, 2, 3]) * 1.5708 + between(-0.35, 0.35), x1 = h.x - Math.cos(a) * 430, y1 = h.y - Math.sin(a) * 430; this.line(null, a, 860, 104, 1.5, 0, { x1, y1, soft: 1 }); this.tro = { k, a, x: x1, y: y1, w: 1.5, t: 3.1, hit: [] }; }
      else if (k === 'loc') { const a = rnd() * 6.283; this.tro = { k, x: h.x + Math.cos(a) * 250, y: h.y + Math.sin(a) * 250, t: 7.5, n: 1 }; }
      else if (k === 'hon') { for (let i = 0; i < 6; i++) { const a = i * 1.047 + rnd() * 0.5; this.bolts.push({ x: h.x + Math.cos(a) * 300, y: h.y + Math.sin(a) * 300, vx: -Math.cos(a) * 60, vy: -Math.sin(a) * 60, t: 5, d: A * 1.1, k: 'hon', hm: 1 }); } }
      else { const [c, g] = { suong: [5, 0.25], nham: [6, 0.45], da: [9, 0.4], tuyet: [6, 0.95] }[k]; this.tro = { k, c, g, i: 0, n: 0, t: k === 'tuyet' ? 6.5 : c * g + 1.4 }; }
    }
    hazard(dt) { // vòng, vệt báo trước và vũng độc, lửa
      const h = this.hero; this.acts = 0; for (const f of this.foes) { if (f.mv) this.acts++; if (f.ghost > 0) f.ghost -= dt; if (f.inv > 0) f.inv -= dt; }
      for (const z of this.zones) if (z.w !== undefined && !z.off) { if (z.by?.dead) { z.off = 1; continue; } if (z.wait > 0) { z.wait -= dt; continue; } if ((z.w -= dt) > 0) continue; z.off = 1; if (!z.soft) this.emit(z.ln ? 'slam' : 'boom', { x: z.x, y: z.y, r: z.r, ln: z.ln, small: !z.by?.f.boss, cold: z.cold }); if (z.da) for (const f of this.near(z.x, z.y, z.r)) this.hit(f, 1, 'no', 16); if (z.pool) this.pools.push({ x: z.x, y: z.y, r: z.r, t: 3.2, T: 3.2, k: z.pool, d: z.d * 0.5, n: 0.4 }); if (z.m && this.inside(z, h)) { this.strike((z.d ?? z.by.atk) * z.m, true, z.by, z.by, z.by ? this.nang(z.by) : 0.13); if (z.cold) this.slow = 1.3; if (this.over) return; } }
      if (this.zones.some(z => z.off)) this.zones = this.zones.filter(z => !z.off);
      for (const p of this.pools) { p.t -= dt; if ((p.n -= dt) <= 0) { p.n = 0.5; if (d2(p, h) < (p.r + 4) ** 2) { this.strike(p.d, true, null, p.by, 0.05); if (this.over) return; } } } if (this.pools.length) this.pools = this.pools.filter(p => p.t > 0);
      for (const q of this.mq) if ((q.t -= dt) <= 0) { q.off = 1; if (!q.by.dead) q.f(); } if (this.mq.length) this.mq = this.mq.filter(q => !q.off);
    }
    /* ---- trùm: mỗi trùm một chuỗi chiêu, mất một phần ba máu thì sang giai đoạn mới ---- */
    boss(f, dt) {
      const h = this.hero, B = BOSS[f.k] || BOSS.loi, ph = f.hp < f.max * 0.33 ? 2 : f.hp < f.max * 0.66 ? 1 : 0;
      if (f.roar > 0) { f.roar -= dt; return true; }
      if (ph > (f.ph || 0)) { f.ph = ph; this.breakOff(f); if (f.mv) { f.mv = null; f.air = 0; this.zones = this.zones.filter(z => z.by !== f); } f.inv = f.roar = 0.9; f.act = 0.5; this.bolts = []; this.emit('phase', { f, ph }); if (this.tuan) { if (this.tuan.k === 'khien') f.kh = f.khM = Math.round(f.max * 0.08); this.offer('gift'); } if (!this.tuan || this.tuan.k === 'goi') for (let i = 0; i < 5; i++) this.add(pick(this.def.foes)); return true; }
      if (f.mv) { const v = f.mv; v.t -= dt; f.air = Math.max(0, Math.sin(Math.min(1, v.t / v.T) * 3.14)); f.x += (v.x - f.x) * Math.min(1, dt / Math.max(dt, v.t + dt)); f.y += (v.y - f.y) * Math.min(1, dt / Math.max(dt, v.t + dt)); if (v.t <= 0) { f.mv = null; f.air = 0; } return true; }
      if (f.wind > 0) { if ((f.wind -= dt) <= 0) f.act = [2, 1.6, 1.2][ph]; return true; }
      const tk = this.tuan?.k; if ((f.act -= tk === 'nhanh' ? dt * 1.8 : dt) > 0 || d2(f, h) > 440 * 440) return false;
      const S = (tk && tk !== 'goi' ? B.filter(x => x !== 'goi') : B).slice(0, 2 + ph), k = S[f.n++ % S.length], a = Math.atan2(h.y - f.y, h.x - f.x), T = [1.1, 1, 0.9][ph]; this.emit('wind', { f, k }); f.face = h.x < f.x ? -1 : 1;
      const after = (t, g) => this.mq.push({ t, by: f, f: g });
      if (tk === 'vong') for (const j of [0, 1]) after(T + 0.55 + j * 0.5, () => { for (let i = 0; i < 12; i++) this.fan(f, 1, 0, 150, 1.2, (i + j / 2) / 12 * 6.283); this.emit('ring', { f }); });
      if (tk === 'goi' && f.n % 3 === 0) for (let i = 0; i < 6; i++) this.add(pick(this.def.foes), { a: i / 6 * 6.283, d: 280 });
      if (k === 'vong') { f.wind = 0.7; const n = 14 + ph * 4; for (let j = 0; j <= ph; j++) after(0.7 + j * 0.55, () => { for (let i = 0; i < n; i++) this.fan(f, 1, 0, 165, 1.4, (i + j / 2) / n * 6.283); this.emit('ring', { f }); }); }
      else if (k === 'xoay') { f.wind = 2.2; const s = f.n % 2 ? 1 : -1; for (let i = 0; i < 22 + ph * 6; i++) after(0.5 + i * 0.07, () => { this.fan(f, 1, 0, 175, 1.2, a + s * i * 0.42); this.fan(f, 1, 0, 175, 1.2, a + s * i * 0.42 + 3.14); }); }
      else if (k === 'quat') { f.wind = 0.6; for (let j = 0; j <= ph; j++) after(0.6 + j * 0.45, () => this.fan(f, 5 + ph, 0.22, 215, 1.4)); }
      else if (k === 'vach') { f.wind = T; const n = 3 + ph; for (let i = 0; i < n; i++) this.line(f, a + (i - (n - 1) / 2) * 0.42, 460, 24, T, 2.6); }
      else if (k === 'thap') { f.wind = T; for (let i = 0; i < 2 + (ph > 1); i++) { const b = a + i * 3.1416 / (2 + (ph > 1)); this.line(f, b, 700, 24, T, 2.6, { x1: h.x - Math.cos(b) * 350, y1: h.y - Math.sin(b) * 350 }); } }
      else if (k === 'mua') { f.wind = 1.4; for (let i = 0; i < 7 + ph * 3; i++) this.warn(f, i % 4 ? h.x + between(-190, 190) : h.x + this.ix * 60, i % 4 ? h.y + between(-190, 190) : h.y + this.iy * 60, 58, 0.95, 2.3, { wait: i * 0.13 }); }
      else if (k === 'nhao') { const q = 0.95; f.mv = { x: h.x, y: h.y, t: q, T: q }; this.warn(f, h.x, h.y, 100, q, 3.2); if (ph > 1) after(q + 0.05, () => { for (let i = 0; i < 10; i++) this.fan(f, 1, 0, 190, 1.2, i * 0.628); }); }
      else if (k === 'goi') { f.wind = 0.8; for (let i = 0; i < 8 + ph * 3; i++) this.add(pick(this.def.foes), { a: i / (8 + ph * 3) * 6.283, d: 300 }); }
      return true;
    }
    brain(f, dt) { // đòn đặc biệt của tinh anh, thủ lĩnh và trùm
      const h = this.hero;
      if (f.wind > 0) {
        if ((f.wind -= dt) <= 0) { for (const z of this.zones) if (z.by === f) { this.emit('boom', { x: z.x, y: z.y, r: z.r }); if ((z.x - h.x) ** 2 + (z.y - h.y) ** 2 < (z.r + 8) ** 2) this.strike(f.atk * 3.4, true, f, f, this.nang(f)); } this.zones = this.zones.filter(z => z.by !== f); f.act = f.f.boss ? 2.1 : 3; }
        return true;
      }
      if ((f.act -= dt) > 0 || d2(f, h) > 420 * 420) return false;
      f.n++;
      if ((f.k === 'chu' || f.k === 'dtt' || f.k === 'su' || f.k === 'bp') && f.n % 3 === 0) { for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283 + f.n; this.bolts.push({ x: f.x, y: f.y, vx: Math.cos(a) * 170, vy: Math.sin(a) * 170, t: 3.4, d: f.atk * 1.4, by: f }); } this.emit('ring', { f }); f.act = 1.8; return false; }
      if (f.f.boss && f.n % 4 === 1) { for (let i = 0; i < 7; i++) this.add(pick(this.def.foes)); }
      f.wind = 1.15; const far = f.f.boss ? 3 : 1;
      for (let i = 0; i < far; i++) this.zones.push({ by: f, x: i ? h.x + between(-170, 170) : h.x, y: i ? h.y + between(-170, 170) : h.y, r: f.f.boss ? 82 : 72, T: 1.15 });
      this.emit('wind', { f });
      return true;
    }
    step(dt, mx = 0, my = 0) {
      if (this.over || this.choice) return;
      const h = this.hero; this.time += dt; if (this.tuan) this.im = Math.hypot(mx, my) > 0.1 ? 0 : (this.im || 0) + dt; if (this.tuan && this.time > TUANG) { this.het = 1; this.over = 'lose'; this.emit('lose'); return; }
      for (let i = 0; i < this.n; i++) this.cd[i] = Math.max(0, this.cd[i] - dt);
      this.tranTick(dt); this.knTick(dt); for (const k in this.buff) this.buff[k] = Math.max(0, this.buff[k] - dt);
      h.safe -= dt;
      // tay điều khiển được làm mềm: tăng tốc và dừng trong khoảng một phần mười giây, đổi hướng không giật
      { const q = Math.min(1, dt * (mx || my ? 60 : 30)); this.ix = (this.ix || 0) + (mx - (this.ix || 0)) * q; this.iy = (this.iy || 0) + (my - (this.iy || 0)) * q; if (!mx && !my && Math.hypot(this.ix, this.iy) < 0.12) this.ix = this.iy = 0; mx = this.ix; my = this.iy; }
      const m = Math.hypot(mx, my), v = 148 * (1 + this.s.mv / 100) * (1 + 0.1 * this.b('chay')) * (this.buff.si > 0 ? 1.45 : 1) * (this.slow > 0 ? 0.62 : 1); if (this.slow > 0) this.slow -= dt;
      h.move = m > 0.12 ? Math.min(1, m) : 0;
      if (h.move) { h.x += mx / m * h.move * v * dt; h.y += my / m * h.move * v * dt; }
      this.look(h, h.move ? mx / m : 0, dt);
      this.walk(h, h.move ? mx / m : 0, h.move ? my / m : 0, h.move * v * dt);
      if (this.bk.moc) this.heal(h.max * 0.0025 * this.bk.moc * dt, true);
      this.spawn(dt); this.meetStep(dt); if (this.over) return; this.sat(dt); this.tai(dt); if (this.over) return;
      // quái: đuổi theo, tách nhau, chạm thì đánh
      const G = new Map(), C = 44, key = (x, y) => (Math.floor(x / C) + 1e5) * 1e6 + Math.floor(y / C) + 1e5;
      for (const f of this.foes) { const k = key(f.x, f.y), a = G.get(k); a ? a.push(f) : G.set(k, [f]); }
      for (const f of this.foes) {
        if (f.dead) continue;
        if (f.psn > 0) { f.psn -= dt; if ((f.pt -= dt) <= 0) { f.pt += 0.5; this.hit(f, f.pd, 'doc'); if (f.dead) continue; } } else f.pd = 0;
        f.hc -= dt;
        if (f.stun > 0) { f.stun -= dt; continue; }
        if (f.f.boss ? this.boss(f, dt) : (f.chief || f.elite) && this.brain(f, dt)) continue;
        if (f.mv ? this.moving(f, dt) : !f.chief && !f.elite && this.trick(f, dt)) { if (this.over) return; continue; }
        let dx = h.x - f.x, dy = h.y - f.y; const d = Math.hypot(dx, dy) || 1;
        if (d > Math.max(this.far, this.rong) + 380) { const [x, y] = this.cua(rnd() * 6.283); f.x = h.x + x; f.y = h.y + y; continue; }
        if (Math.abs(dx) > 10) f.face = dx < 0 ? -1 : 1;
        if (!f.f.boss && f.f.shoot && d < 300 && d > 60 && this.bolts.length < 14 && (f.sh = (f.sh ?? f.f.shoot * rnd()) - dt) <= 0) { f.sh = f.f.shoot; this.fan(f, f.k === 'yeu' ? 3 : 1, 0.26, 150, 1.2); } // quái đánh xa, bắn chậm để né được
        if (d < f.r + 21) { if (f.hc <= 0) { f.hc = 0.8; this.strike(f.atk, false, f); if (this.over) return; } }
        else {
          let ux = dx / d, uy = dy / d;
          if (f.av > 0) { f.av -= dt; ux = ux * 0.35 - f.ny * f.side; uy = uy * 0.35 + f.nx * f.side; const l = Math.hypot(ux, uy) || 1; ux /= l; uy /= l; }
          const sp = f.sp * (f.ghost > 0 ? 1.7 : 1) * (this.rong && d > this.far + 40 ? 2 : 1); f.x += ux * sp * dt; f.y += uy * sp * dt;
        }
        const cx = Math.floor(f.x / C) + 1e5, cy = Math.floor(f.y / C) + 1e5; let c = 0;
        for (let i = -1; i < 2 && c < 6; i++) for (let j = -1; j < 2 && c < 6; j++) { const a = G.get((cx + i) * 1e6 + cy + j); if (a) for (const o of a) if (o !== f && !o.dead) { const ex = f.x - o.x, ey = f.y - o.y, q = ex * ex + ey * ey, R = (f.r + o.r) * 0.85; if (q < R * R) { const l = Math.sqrt(q) || 1, p = (R - l) * (f.big > o.big ? 0.05 : 0.3); f.x += (ex || 0.5) / l * p; f.y += ey / l * p; if (++c > 5) break; } } }
        if (f.gh > 0) f.gh -= dt;
        else if (!FLY[f.k]) { // bị chặn thì men theo cạnh, kẹt quá lâu thì cho lách qua
          const n = this.world.push(f, Math.min(18, f.r * 0.75));
          if (n && (dx * n.x + dy * n.y) / d < -0.1) { if (!(f.av > 0)) { const q = dx * -n.y + dy * n.x; f.side = Math.abs(q) > d * 0.12 ? Math.sign(q) : f.id % 2 ? 1 : -1; } f.nx = n.x; f.ny = n.y; f.av = 0.35; if ((f.hold = (f.hold || 0) + dt) > 5) { f.hold = 0; f.gh = 1.5; } }
          else if (!(f.av > 0)) f.hold = 0;
        }
      }
      if (this.lt && (this.ltT -= dt) <= 0) this.lt = 0;
      this.hazard(dt); if (this.over) return;
      this.escort(dt);
      if ((h.cd -= dt) <= 0) this.attack();
      for (const s of this.shots) { s.x += s.vx * dt; s.y += s.vy * dt; s.t -= dt; for (const f of this.foes) if (!f.dead && s.p > 0 && !s.hit.includes(f.id) && (f.x - s.x) ** 2 + (f.y - 14 - s.y) ** 2 < (f.r + 9) ** 2) { s.hit.push(f.id); s.p--; if (s.mul) { f.el = s.col; f.ka = s.a; this.emit('sh', { el: s.col, x: f.x, y: f.y, a: s.a }); } this.src = s.who != null ? 'm' + s.who : ''; this.hit(f, s.mul || s.q, s.mul ? 'phu' : s.w === 9 ? 'gio' : 'danh', s.mul ? 0 : s.w === 1 ? 12 : 4); this.src = ''; } }
      this.shots = this.shots.filter(s => s.t > 0 && s.p > 0);
      for (const b of this.bolts) { if (b.hm) { const s = Math.min(128, Math.hypot(b.vx, b.vy) + 60 * dt), a = Math.atan2(b.vy, b.vx), t = Math.atan2(h.y - b.y, h.x - b.x); let e = t - a; e -= Math.round(e / 6.283) * 6.283; const n = a + Math.max(-1.5 * dt, Math.min(1.5 * dt, e)); b.vx = Math.cos(n) * s; b.vy = Math.sin(n) * s; } b.x += b.vx * dt; b.y += b.vy * dt; b.t -= dt; if ((b.x - h.x) ** 2 + (b.y - h.y + 14) ** 2 < 400) { b.t = 0; this.strike(b.d, true, null, b.by, b.by?.f?.boss ? 0.1 : b.hm ? 0.08 : 0); } else if (b.t > 0 && !b.hm && this.world.push({ x: b.x, y: b.y }, 2, true)) { b.t = 0; this.emit('chip', { x: b.x, y: b.y }); } }
      this.bolts = this.bolts.filter(b => b.t > 0); if (this.over) return;
      if (this.booms.length) for (const [x, y] of this.booms.splice(0, 10)) { this.emit('fire', { x, y, r: 66 }); for (const f of this.near(x, y, 66)) this.hit(f, 0.55, 'no'); }
      for (const k in this.bao) { // chí bảo tự phát huy
        const n = this.bao[k]; if (!n || (this.baoT[k] = Math.max(0, this.baoT[k] - dt)) > 0) continue; const C = BAO[k];
        if (k === 'dinh') { if (h.hp > h.max * 0.45) continue; h.sh = Math.max(h.sh, Math.round(h.max * C.sl(n))); this.emit('bao', { k, n }); this.src = 'bao_dinh'; for (const f of this.near(h.x, h.y, 210)) { this.stun(f, 1.2); this.hit(f, C.mul(n), 'bang', 26); } this.src = ''; }
        else {
          if (k === 'si' && !h.move) continue; const a = this.near(h.x, h.y, k === 'si' ? 260 : 330).sort((p, q) => d2(p, h) - d2(q, h)); if (!a.length) { this.baoT[k] = 0.5; continue; }
          const to = Array.from({ length: C.sl(n) }, (_, i) => a[i % a.length]); if (k === 'si') this.buff.si = 2.4;
          to.forEach((f, i) => this.giang.push({ f, t: k === 'si' ? 0.05 + i * 0.09 : 0.3 + i * 0.05, k, m: C.mul(n) })); this.emit('bao', { k, n, to: to.map(f => ({ x: f.x, y: f.y })) });
        }
        this.baoT[k] = C.cd(n);
      }
      if (this.giang.length) { for (const g of this.giang) if ((g.t -= dt) <= 0 && !g.f.dead) { this.src = 'bao_' + g.k; if (g.k === 'si') this.emit('bolt', { x: g.f.x, y: g.f.y }); this.hit(g.f, g.m, g.k === 'si' ? 'set' : 'kiem', 6); this.src = ''; } this.giang = this.giang.filter(g => g.t > 0 && !g.f.dead); }
      if (this.five.cn && (this.trT -= dt) <= 0) { this.trT = 1.4; for (const f of this.near(h.x, h.y, 260).sort((a, b) => d2(a, h) - d2(b, h)).slice(0, 5)) { this.emit('bug', { x: f.x, y: f.y }); this.hit(f, 1.1, 'phu'); } }
      const nk = this.nk;
      if (nk) { this.spin += dt * 3.2; if ((this.bladeT = (this.bladeT || 0) - dt) <= 0) { this.bladeT = 0.16; for (let i = 0; i < nk; i++) { const a = this.spin + i / nk * 6.283, ev = this.evo.kiem, R = this.blade; for (const f of this.near(h.x + Math.cos(a) * R, h.y + Math.sin(a) * R, ev ? 32 : 20)) if (!(f.bt > this.time)) { f.bt = this.time + 0.45; this.hit(f, 0.7 * this.bladeM * (ev ? 2.5 : 1) * (1 + 0.15 * this.bk.kim), 'kiem', 8); } } } }
      if (this.ns && (this.setT -= dt) <= 0) { this.setT = 2.4; const a = this.near(h.x, h.y, 300); for (let i = 0; i <= this.ns * (this.evo.set ? 2 : 1) && a.length; i++) { const f = a.splice(Math.floor(rnd() * a.length), 1)[0]; this.emit('bolt', { x: f.x, y: f.y }); const q = 1.5 * (1 + 0.15 * this.bk.loi); if (this.evo.set) for (const g of this.near(f.x, f.y, 60)) this.hit(g, q, 'set'); else this.hit(f, q, 'set'); } }
      if (this.b('hoa') && (this.hoaT -= dt) <= 0) { this.hoaT = 2.8; const a = this.near(h.x, h.y, 330); for (let i = 0; i < this.b('hoa') && a.length; i++) { const f = a.splice(Math.floor(rnd() * a.length), 1)[0], ev = this.evo.hoa, R = (ev ? 95 : 62) * this.area; this.emit('fire', { x: f.x, y: f.y, r: R }); for (const g of this.near(f.x, f.y, R)) this.hit(g, ev ? 2.2 : 1.1, 'hoa', 6); } }
      if (this.b('bang') && (this.bangT -= dt) <= 0) { this.bangT = 6.5 - 0.6 * this.b('bang'); const ev = this.evo.bang, R = ev ? 420 : 135 * this.area; this.emit('ice', { x: h.x, y: h.y, r: R }); for (const f of this.near(h.x, h.y, R)) { this.stun(f, 1 + 0.15 * this.b('bang')); this.hit(f, ev ? 2.8 : 0.7, 'bang'); } }
      if (this.bk.hoa && (this.auraT -= dt) <= 0) { this.auraT = 0.5; for (const f of this.near(h.x, h.y, 78 * this.area)) this.hit(f, (0.2 + 0.12 * this.bk.hoa) / 2, 'doc'); }
      for (const x of this.help) if ((x.t -= dt) <= 0) { x.t = x.cd; this.aid(x); }
      for (const c of this.chests.slice()) if ((c.t += dt) > 0.6 && (h.x - c.x) ** 2 + (h.y - c.y) ** 2 < 2300) this.unbox(c);
      // linh khí
      const mag = 78 * (1 + this.s.mag / 100) * (1 + 0.6 * this.b('hut'));
      for (const o of this.orbs) { const dx = h.x - o.x, dy = h.y - o.y, d = Math.hypot(dx, dy); if (o.go || d < mag) { o.go = true; const q = 430 * dt; if (d < q + 14) { o.v = 0; if (o.t) this.heal(h.max * 0.15); else this.orb += 1 + 0.1 * this.bk.linh; } else { o.x += dx / d * q; o.y += dy / d * q; } } }
      this.orbs = this.orbs.filter(o => o.v); if (this.orbs.length > 220) this.orbs.splice(0, this.orbs.length - 220);
      this.foes = this.foes.filter(f => !f.dead);
      if (this.chief?.dead) return this.clear();
      if (this.orb >= this.need) { this.orb -= this.need; this.rank++; this.need += this.rank === 2 ? 5 : 6; this.offer('rank'); }
    }
    // kỳ ngộ
    startMeet(k) {
      const ks = Object.keys(MEET).filter(x => !this.met[x] || this.met[x] < this.z - 2); k = k || pick(ks.length ? ks : ['dong']); this.met[k] = this.z; bump(this.st, 'meet');
      const h = this.hero, a = rnd() * 6.283, m = this.meet = { k, t: 40, x: h.x + Math.cos(a) * 330, y: h.y + Math.sin(a) * 330 };
      for (let i = 0; i < 12 && [[0, 0], [40, 0], [-40, 0], [0, 34]].some(([p, q]) => this.world.push({ x: m.x + p, y: m.y + q }, 24, true) || this.world.push({ x: m.x + p, y: m.y + q }, 24)); i++) { const b = a + i * 0.55; m.x = h.x + Math.cos(b) * (300 + i * 8); m.y = h.y + Math.sin(b) * (300 + i * 8); }
      if (k === 'hiem') { m.f = this.add(pick(this.def.foes), { hp: 11, atk: 1, big: 1.75, elite: true, d: 330, sp: 1.1 }); m.f.rare = 1; m.t = 45; }
      if (k === 'kiep') { m.n = 0; m.cd = 1.6; }
      if (k === 'thuong') m.shop = this.stock();
      this.emit('meet', { k, f: m.f });
    }
    stock() { // ba món, giá theo linh thạch đang có ở cảnh giới này
      const st = this.st, R = rollCost(st), id = MAPS[this.map].id, a = [['bo', 5 * R], ['khi', 3 * R], ['lenh', Math.round(0.8 * R)]];
      if (gardenOpen(st)) { a.push(['dew', 2 * R]); if (PLANT[id]) a.push(['seed', 4 * R]); }
      const o = []; while (o.length < 3) { const [k, c] = a.splice(Math.floor(rnd() * a.length), 1)[0]; o.push({ k, c: Math.round(c), sold: 0 }); } return o;
    }
    buy(i) {
      const st = this.st, x = this.meet?.shop?.[i], id = MAPS[this.map].id; if (!x || x.sold || st.stone < x.c || x.k === 'dew' && st.dew >= DEWMAX) return false;
      st.stone -= x.c; x.sold = 1; const f = { x: this.hero.x, y: this.hero.y, f: {} };
      if (x.k === 'bo') this.drop(rarityAt(this.def.tier), f, undefined, 1); else if (x.k === 'khi') this.pill('khi', 1, 1); else if (x.k === 'lenh') { st.lenh++; this.sum.lenh++; this.emit('dan', { k: 'lenh', n: 1 }); }
      else if (x.k === 'dew') { st.dew = Math.min(DEWMAX, st.dew + 3); this.sum.dew += 3; this.emit('dan', { k: 'dew', n: 3 }); } else this.sow('seed', id, f);
      return true;
    }
    meetStep(dt) {
      const h = this.hero, m = this.meet, D = this.def;
      if (!m) { if (this.meetAt && !this.chief && this.got > this.quota * this.meetAt) { this.meetAt = 0; this.startMeet(); } return; }
      if ((m.t -= dt) <= 0) { if (m.f) { this.breakOff(m.f); m.f.dead = true; } this.meet = null; this.emit('gone', { k: m.k }); return; }
      if (m.k === 'dong' && d2(m, h) < 46 * 46) {
        const f = { x: m.x, y: m.y, f: {} }, id = MAPS[this.map].id; this.meet = null; this.stone += D.st * 7; this.herb += 5; this.drop(rarityAt(D.tier), f); this.drop(rarityAt(D.tier), f, undefined, rnd() < 0.3 ? 1 : undefined);
        if (gardenOpen(this.st)) this.sow('seed', PLANT[id] && rnd() < 0.35 ? id : 'thao', f);
        for (let i = 0; i < 14; i++) this.add(pick(D.foes), { a: i / 14 * 6.283, d: 300 }); this.emit('cave', { x: m.x, y: m.y });
      } else if (m.k === 'thuong' && d2(m, h) < 50 * 50 && !m.seen) { m.seen = 1; m.t = Math.min(m.t, 8); this.emit('shop'); }
      else if (m.k === 'thuong' && m.seen && d2(m, h) > 90 * 90) m.seen = 0;
      else if (m.k === 'kiep') {
        m.x = h.x; m.y = h.y;
        for (const z of this.zones) if (z.by?.sky && (z.by.wind -= dt) <= 0) { z.off = 1; this.emit('sky', { x: z.x, y: z.y, r: z.r }); for (const f of this.near(z.x, z.y, z.r)) this.hit(f, 1.5, 'set'); if (d2(z, h) < (z.r + 6) ** 2) { m.bad = (m.bad || 0) + 1; this.strike(D.A * 2.6, true, null, null, 0.13); if (this.over) return; } }
        this.zones = this.zones.filter(z => !z.off);
        if ((m.cd -= dt) <= 0 && m.n < 9) { m.n++; m.cd = 1.05; for (let i = 0; i < 3; i++) this.zones.push({ by: { sky: 1, wind: 1.1 }, x: i ? h.x + between(-150, 150) : h.x, y: i ? h.y + between(-150, 150) : h.y, r: 62, T: 1.1 }); }
        if (m.n >= 9 && !this.zones.some(z => z.by?.sky)) { this.meet = null; const g = m.bad ? m.bad > 2 ? 0.5 : 1 : 1.6; this.xp += D.xp * 9 * g; if (rnd() < 0.35 * g) this.pill('khi'); this.heal(this.hero.max * 0.3); this.emit('pass', { bad: m.bad || 0 }); }
      }
    }
    offer(why) { const got = this.has.some(Boolean), a = Object.keys(BOONS).filter(k => this.b(k) < BMAX && (k !== 'chieu' || got)), sk = []; this.choice = Object.keys(EVO).filter(k => this.canEvo(k)).map(k => '+' + k).slice(0, 2); for (let i = 0; i < this.n; i++) if (!this.has[i]) sk.push('*' + i); if (sk.length && this.choice.length < 2 && (!got || rnd() < 0.6)) this.choice.push(got ? pick(sk) : sk[0]); if (!got) for (const [k, on] of [['kiem', this.bladeN], ['set', this.bk.loi]]) if (on && !this.b(k) && this.choice.length < 3) this.choice.push(a.splice(a.indexOf(k), 1)[0]); while (this.choice.length < 3 && a.length) this.choice.push(a.splice(Math.floor(rnd() * a.length), 1)[0]); if (!this.choice.length) { this.choice = null; this.heal(this.hero.max * 0.4); } else this.emit(why); }
    take(k) { // nhận cơ duyên
      if (!this.choice?.includes(k)) return;
      this.choice = null;
      if (k[0] === '*') { this.has[+k[1]] = true; return; }
      if (k[0] === '+') { this.evo[k.slice(1)] = true; this.emit('evo', { k: k.slice(1) }); return; }
      this.boon[k] = this.b(k) + 1;
      if (k === 'mau') { const a = Math.round(this.s.hp * 0.1); this.hero.max += a; this.hero.hp += a; this.heal(this.hero.max * 0.3); }
    }
    boi() { const g = this.hd.gain; return Math.floor(g) + (rnd() < g % 1 ? 1 : 0); } // phần thưởng nhân theo độ khó
    themLenh(n) { this.lenh += n; this.emit('dan', { k: 'lenh', n }); }
    pill(k, n = 1, qua = 0) { const t = this.def.tier; if (k === 'khi' && !qua) { const q = nhat(this.st, k, n); if (q < n) this.sum.han = 1; if (!(n = q)) return; } this.st[k][t] += n; const q = k + t; this.sum.pills[q] = (this.sum.pills[q] || 0) + n; this.emit('dan', { k, n }); }
    leo() { // qua một tầng tháp: nhận quà lần đầu, hết khu thì ra ngoài
      const st = this.st, F = this.thap + this.z - 1, Q = thapQua(st, F), R = rarityAt(this.def.tier, this.def.boss); st.thap = Math.max(st.thap, F); bump(st, 'zone'); if (this.def.boss) bump(st, 'boss');
      { const n = Math.round(Q.stone); st.stone += n; this.sum.stone += n; } if (Q.khi) this.pill('khi', 1, 1); if (Q.lenh) this.themLenh(Q.lenh); if (Q.ct) { st.ct += Q.ct; this.sum.ct = (this.sum.ct || 0) + Q.ct; this.emit('ct', { f: this.chief, n: Q.ct }); }
      const a = Object.keys(BAO).filter(k => st.bao[k][0] < BAOMAX); if (Q.manh && a.length) { const k = pick(a); st.bao[k][1] += Q.manh; (this.sum.manh ||= {})[k] = (this.sum.manh[k] || 0) + Q.manh; this.emit('manh', { f: this.chief, k, n: Q.manh }); }
      this.drop(R, this.chief, undefined, this.def.boss ? 1 : undefined); this.heal(this.hero.max * 0.35); this.bank(); this.emit('clear', { z: this.z, first: true, thap: F });
      if (F % 5 === 0) { this.over = 'win'; return; }
      this.enter(this.z + 1); this.offer('gift');
    }
    xongTuan() { // hạ đại yêu: dấu ấn vào Sổ sưu tập, thưởng mỗi tuần một lần
      const st = this.st, T = this.tuan, id = MAPS[T.map].id; if (!st.dau.includes(id)) { st.dau.push(id); this.sum.dau = id; }
      if (st.tw < T.w) { st.tw = T.w; const it = makeItem(st, gearCap(st.lv), 2, undefined, null, 1); it.tu = 1; if (it.s === 0 && st.path >= 0) it.w = st.path; this.box(this.chief, { it, r: 3 }); st.ct += 5; this.sum.ct = (this.sum.ct || 0) + 5; this.emit('ct', { f: this.chief, n: 5 }); }
      this.over = 'win'; this.emit('clear', { z: 1, first: true });
    }
    clear() { // hạ thủ lĩnh: nhận rương, qua vùng kế
      if (this.tuan) return this.xongTuan();
      if (this.thap) return this.leo();
      const st = this.st, D = this.def, O = dropAt(D.tier), R = rarityAt(D.tier, D.boss), p = x => rnd() * 100 < x, Q = rec(st, MAPS[this.map].id), first = this.z > Q.k;
      bump(st, 'zone'); if (D.boss) { Q.b++; bump(st, 'boss'); } if (first) Q.k = this.z; if (this.hard) { const k = this.hard > 1 ? 't' : 'h'; Q[k] = Math.max(Q[k] || 0, this.z); }
      this.drop(R, this.chief, undefined, this.hard > 1 && D.boss ? 1 : undefined); if (D.kind === 1) { this.drop(R, this.chief); if (p(O.bao)) this.drop(R, this.chief, 4); }
      if (p(D.kind ? O.khi / 3 : O.khi)) this.pill('khi', this.boi()); else if (this.hard && p((D.kind ? O.khi / 3 : O.khi) * (this.hd.gain - 1))) this.pill('khi');
      if (D.boss) { if (p(O.dot)) this.pill('dot'); if (p(O.egg)) this.pill('egg'); }
      { const n = (D.boss ? 5 : 2) + D.tier; this.thiet(n); this.emit('thiet', { f: this.chief, n }); }
      if (gardenOpen(st) && (D.boss || rnd() < 0.35)) this.rotPhu(D.boss && rnd() < 0.5 ? 2 : 1);
      if (p(D.boss ? 100 : D.kind === 1 ? 24 : 10)) { st.ct++; this.sum.ct = (this.sum.ct || 0) + 1; this.emit('ct', { f: this.chief }); }
      { const id = MAPS[this.map].id, a = Object.keys(BAO).filter(k => BAO[k].map === id && st.bao[k][0] < BAOMAX); // mảnh chí bảo: trùm chắc chắn có, thủ lĩnh thì hên xui
        if (a.length && (D.boss || rnd() < 0.25)) { const k = pick(a), n = (D.boss ? 2 : 1) + (rnd() < (this.hd.drop - 1) / 2 ? 1 : 0); st.bao[k][1] += n; (this.sum.manh ||= {})[k] = (this.sum.manh[k] || 0) + n; this.emit('manh', { f: this.chief, k, n }); } }
      if (st.lv >= 8 && st.lv < MAXLV && (D.boss || this.z > 2 && p(25))) { const m = Math.min(...st.kl), i = st.kl.indexOf(m); if (m < KLMAX) { st.kl[i]++; (this.sum.kl ||= [0, 0, 0])[i]++; this.emit('kl', { f: this.chief, i }); } }
      if (p(O.lenh)) this.themLenh(1);
      if (first && this.z <= 12) { this.pill('khi'); if (this.z % 3 === 0) this.themLenh(1); } // mốc mới của map
      if (p(D.boss ? 60 : O.book / 3) || (this.z === 2 && !Object.keys(st.book).length)) { const k = Object.keys(st.book).length ? pick(MAPS[this.map].books) : 'moc'; gainBook(st, k); this.sum.book.push(k); this.emit('book', { k }); }
      this.heal(this.hero.max * 0.25);
      this.bank(); this.emit('clear', { z: this.z, first });
      if (this.meet) { if (this.meet.f) { this.breakOff(this.meet.f); this.meet.f.dead = true; } this.zones = this.zones.filter(z => !z.by?.sky); this.meet = null; }
      this.enter(this.z + 1); this.offer('gift'); // thủ lĩnh rớt một kĩ năng
    }
    bank() { // cất phần thưởng ngay, thua hay thoát giữa chừng cũng không mất
      const st = this.st, m = this.sum;
      for (const k of ['xp', 'stone', 'herb', 'meat', 'lenh']) { let n = Math.floor(this[k]); this[k] -= n; if (k === 'stone' || k === 'herb') { const q = nhat(st, k, n); if (q < n) m.han = 1; n = q; } m[k] += n; if (k === 'xp') m.up += addFight(st, n); else st[k] += n; }
      m.join.push(...joinNpc(st));
    }
    cat() { // bản lưu lúc trang bị ẩn hay đóng giữa trận: cộng cả rương còn trên đất như khi rút lui. Trận đang chơi không đổi, quay lại đánh tiếp thì lần lưu sau ghi đè nên không nhận trùng
      this.bank(); const st = JSON.parse(JSON.stringify(this.st)); let n = this.stone;
      for (const c of this.chests) if (c.it) { bump(st, 'gear'); const w = addItem(st, JSON.parse(JSON.stringify(c.it))); if (w) { n += price(w); st.thiet += thietOf(w); } }
      st.stone += nhat(st, 'stone', Math.floor(n)); st.wins++; st.dem.lien = Math.max(st.dem.lien, this.ltM); if (st.skin && !st.skins.includes(st.skin)) st.skin = ''; return st;
    }
    finish() { // gọi một lần khi thua hoặc rút lui
      while (this.chests.length) this.unbox(this.chests[0], true); // rương chưa kịp mở vẫn mang về
      this.bank(); this.st.wins++; this.st.dem.lien = Math.max(this.st.dem.lien, this.ltM); if (this.st.skin && !this.st.skins.includes(this.st.skin)) this.st.skin = '';
      return { near: goals(this.st, this) };
    }
  }
  // Bản lưu thử: mở mọi thứ hợp với cảnh giới lv, để người chơi xem thử. Nằm riêng, không dính tới bản chơi thật.
  function testSave(lv = MAXLV, hero = 0) {
    const s = newState(), f = lv / MAXLV, R = realm(lv), G = gearCap(Math.max(1, lv)), id = Object.keys(SETS), open = MAPS.filter((_, i) => { s.lv = lv; return mapOpen(s, i); }).map(m => m.id);
    Object.assign(s, { lv, hero, path: 0, nl: { cot: 999, hon: 999, dan: 9999 }, ct: 300, thiet: lv ? 3000 : 0, cu: lv ? [0, 1, 2, 3, 4].map(i => Math.max(0, 2 + 2 * R - (i > 2 ? 1 : 0))) : [0, 0, 0, 0, 0], kl: [6, 6, 6], chosen: true, wins: 99, cl: 4 + Math.round(0.24 * lv * lv), the: Math.round(30 * f), than: Math.round(30 * f), stone: 5e8, herb: 1e5, meat: 1e5, lenh: 200, van: 99, na: lv && R >= 3 ? SOULMAX : 0, dew: DEWMAX, seed: { thao: 99, lt: 99, ml: 99, tm: 99, cn: 99 } });
    s.xp = lv < MAXLV ? xpNeed(lv) : 0; for (const k of ['egg', 'khi', 'dot']) s[k] = s[k].map((_, i) => i <= Math.max(R, 0) && i < 5 ? 30 : 0);
    for (const k in s.mat) { s.mat[k] = 99; s.wood[k] = [20, 20]; }
    for (const m of open) s.rec[m] = { k: 20, b: 9, h: 12, t: 12 };
    for (const k in ARTBOOK) s.book[k] = { lv: Math.max(1, Math.round(ALV * f)), n: 200 }; s.bookOn = Object.keys(s.book).slice(0, 5); s.skins = Object.keys(SKINS);
    const best = open[open.length - 1] || id[0]; for (const b of id) for (let i = 0; i < 5; i++) { const it = makeItem(s, G, 3, i, b); b === best ? s.eq[i] = it : s.bag.push(it); }
    for (let w = 0; w < 4; w++) { const it = makeItem(s, G, 3, 0); it.w = w; s.bag.push(it); } for (let r = 0; r < 3; r++) for (let i = 0; i < 4; i++) s.bag.push(makeItem(s, Math.max(1, G - 2), r, i));
    joinNpc(s); for (const k of men(s)) meetMan(s, k); s.lenh = 50; for (const c of s.comp) c.lv = Math.max(1, Math.round(CLV * f)); s.team = s.comp.slice().sort((a, b) => cPow(b) - cPow(a)).slice(0, 6).map(c => c.id);
    for (let k = 0; k < PETS.length; k++) for (const mut of [false, true]) s.pets.push({ id: s.nextId++, k, lv: Math.max(1, Math.round(PLV * f)), mut, top: Math.max(1, Math.round(PLV * f)) }); for (let k = 0; k < 4; k++) s.pets.push({ id: s.nextId++, k: 0, lv: 1, mut: false, tr: true, top: 1 }); s.pet = s.pets[1].id;
    s.dd = { d: '9999-12-31', n: 3 }; s.thap = Math.max(0, Math.round(36 * f) - 3);
    if (open.includes('lt')) for (const k in s.bao) s.bao[k] = [Math.min(5, Math.max(1, Math.round(6 * f))), 60];
    jot(s); return clean(JSON.parse(JSON.stringify(s)));
  }
  const api = { TUANH, TUANA, TUANK, TUANL, TUANG, tuanMo, tuanNay, tuanCo, tuanSo, baoDon, thuCan, KY, KYMAX, kyMo, kyTran, kyGia, kyOk, kyUp, TRAN, tranMo, tranGia, HAN, hanMuc, hanCon, homNay, gio, gioThat, artMax, PHU, PHUMAX, PHUDUNG, makeItem, PHAM, DSAO, DSK, DSN, ghepOk, ghepDuoc, CUONG, CUK, CUD, cuMax, cuGia, cuOk, cuongHoa, thietOf, moi, dungLuyen, dongPhu, phamK, thapMap, thapTang, thapQua, ddOk, ddQua, diemDanh, BAO, NL, nlArt, nlComp, nlNgay, artOk, compOk, BAOMAX, baoCan, baoGia, baoMo, baoOk, luyenBao, TTUU, tuu, nhanTuu, tuuHot, beQuan, xuatQuan, SAOM, SAOK, sao, saoCan, saoOk, saoUp, KIEP, kiepOk, PATHCOST, setW, setPath, fits, strip, price, sell, testSave, MEN, UPM, men, CH, LAND, POI, World, ALBUM, jot, page, TASKS, DAYDROP, today, claim, dayPay, HARD, HARDAT, hardOpen, MEET, PLANT, AGES, AGEN, HERB, DEWMAX, ageOf, plots, gardenOpen, grow, plant, water, reap, forgeCost, forge, temperCost, temper, SOULMAX, SOULB, soulCost, soulHp, soulReady, soulUp, WEAPS, SETS, SETDROP, SCHOOL, schools, setCount, styleOf, better, SLOTS, RARITY, DROP, AFFIX, MAPS, BOSSAT, mapOpen, gearCap, stage, FOES, TREAS, ROOTS, QUAL, ROLL, PITY, COMPS, CLV, PETS, PLV, PETCAP, GOP, eggT, petBac, petDong, gopThu, rarityAt, dropAt, seats, SEATAT, chiTiet, KHUNG, bacAv, khungCo, avDang, team, petOf, bestTeam, cPow, pPow, thuDon, petName, SKN, SKP, ARTBOOK, ALV, bookNeed, bookSeats, book, upBook, useBook, CMAX, cNeed, pillXp, takePill, brewCost, rollCost, roll, compCost, trainComp, setTeam, setSeat, BOC, marketOpen, market, buyMarket, bocCost, boc, vong, vongTl, VONG, hatch, feedCost, feed, release, HEROES, REALMS, SUBS, QI, MAXLV, realm, lvName, isGate, ARTS, artCost, PILLS, canBreak, ripe, breakRate, breakUp, train, brew, BAG, MERGE, BOONS, BMAX, EVO, SKINS, SKINFROM, skinOf, Arena, heroStats, itemBase, gain, equip, equipBest, mates, merge, mergeAll, xpNeed, newState, clean, spent, reset };
  if (typeof module !== 'undefined') module.exports = api; else root.Luat = api;
})(this);
