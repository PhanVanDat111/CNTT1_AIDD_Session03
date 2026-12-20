// Bài N3 - tự kiểm.  Chạy trong thư mục N3:  node kiem_tra.js
// Kiểm tệp khác:  node kiem_tra.js duong/dan/script.js
'use strict';
const path = require('path');
let K, M;
try {
  K = require(path.join(__dirname, '..', 'cong_cu', 'kiem.js'));
  M = require(path.join(__dirname, '..', 'cong_cu', 'du_an_mau.js'));
} catch (e) {
  console.log('Không thấy thư mục cong_cu. Giữ nguyên thư mục cong_cu nằm cạnh thư mục bài tập.'); process.exit(2);
}

const tep = K.tepBaiLam(__dirname, path.join('starter', 'script.js'));
const k = K.taoBaiKiem('N3', 'Hàm so với bản lưu - kiểm ' + path.basename(tep));
K.kiemMaNen(k, K.docTep(tep), '403643e9bba2da53');
const { mod, loi } = K.napModule(tep);
if (!k.muc('Tệp chạy được và xuất hàm compareReport', mod && typeof mod.compareReport === 'function',
  loi ? K.tenLoi(loi) : 'module.exports chưa có compareReport.')) { k.ketLuan(); return; }

const LUU = M.BAN_LUU;
const D = LUU.replace(/\n$/, '').split('\n');
const ghep = (ds, cuoi = '\n') => ds.join(cuoi) + cuoi;
const doiCho = [...D]; [doiCho[5], doiCho[6]] = [doiCho[6], doiCho[5]];
const doiGach = D.map(d => d.replace('thứ Bảy – thứ Hai', 'thứ Bảy - thứ Hai'));
const SAP = 'Sắp đến hạn (thứ Bảy – thứ Hai):';
const KHONG = '- Không có việc nào';
const haLuu = ['Báo cáo tuần của Hà đến 11/12/2026', 'Quá hạn: 0', KHONG, SAP, KHONG];
const haMoi = ['Báo cáo tuần của Hà đến 11/12/2026', 'Quá hạn: 0', SAP, KHONG];
const ca = [
  ['Hai mẫu trong mã nền (bản mới có \\r\\n, mất hai dòng)', mod.savedSample, mod.currentSample, { same: false, firstDiff: 8, missing: ['- Bình: 0', '- Hà: 0'], extra: [] }],
  ['Hai bản giống hệt', LUU, LUU, { same: true, firstDiff: null, missing: [], extra: [] }],
  ['Chỉ khác \\r\\n và dòng trống ở cuối', LUU, ghep(D, '\r\n') + '\r\n\r\n', { same: true, firstDiff: null, missing: [], extra: [] }],
  ['Bản lưu có BOM ở đầu (ghi bằng PowerShell)', '\uFEFF' + LUU, LUU, { same: true, firstDiff: null, missing: [], extra: [] }],
  ['Hai dòng đổi chỗ: không thiếu, không thừa mà vẫn khác', LUU, ghep(doiCho), { same: false, firstDiff: 6, missing: [], extra: [] }],
  ['Một dòng đổi dấu gạch', LUU, ghep(doiGach), { same: false, firstDiff: 11, missing: [SAP], extra: ['Sắp đến hạn (thứ Bảy - thứ Hai):'] }],
  ['Dòng lặp: bản lưu có hai dòng "- Không có việc nào", bản mới còn một', ghep(haLuu), ghep(haMoi), { same: false, firstDiff: 3, missing: [KHONG], extra: [] }],
  ['Bản mới thêm hai dòng ở cuối', LUU, LUU + 'Việc chưa giao:\n- Cập nhật thư viện · 10/12\n', { same: false, firstDiff: 13, missing: [], extra: ['Việc chưa giao:', '- Cập nhật thư viện · 10/12'] }],
  ['Bản mới rỗng (lệnh lỗi, không in gì)', LUU, '', { same: false, firstDiff: 1, missing: D, extra: [] }],
  ['Dòng chỉ khác một khoảng trắng ở cuối vẫn là dòng khác', LUU, LUU.replace('Quá hạn: 4\n', 'Quá hạn: 4 \n'), { same: false, firstDiff: 4, missing: ['Quá hạn: 4'], extra: ['Quá hạn: 4 '] }],
  ['Dòng trống ở giữa vẫn được so', 'Quá hạn: 2\n\nSắp đến hạn\n', 'Quá hạn: 2\nSắp đến hạn\n', { same: false, firstDiff: 2, missing: [''], extra: [] }],
];
for (const [ten, a, b, mong] of ca) {
  const r = K.goi(mod.compareReport, a, b);
  const thuc = r.kq && { same: r.kq.same, firstDiff: r.kq.firstDiff, missing: r.kq.missing, extra: r.kq.extra };
  const dat = !r.loi && JSON.stringify(thuc) === JSON.stringify(mong);
  k.muc(ten, dat, r.loi ? K.tenLoi(r.loi) : `Mong đợi ${JSON.stringify(mong)}\nThực tế  ${JSON.stringify(thuc)}`);
}
k.ketLuan();
