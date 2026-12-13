/**
 * Nhận kết quả học tập từ trang "C++ Vừa học vừa chơi" và ghi vào Google Sheet.
 * Tác giả: Nguyễn Thanh Lương — GV Trường THCS Nhơn Mỹ.
 * Cách cài: xem HUONG_DAN_GOOGLE_SHEET.md
 */

// MÃ GIÁO VIÊN: đổi thành mã riêng. Nhập mã này ở Trang giáo viên để đăng nhập xem thống kê.
const MAT_KHAU = 'doi-mat-khau-nay';
const TEN_TRANG = 'KetQua';
const TIEU_DE = ['Mã HS', 'Họ tên', 'Lớp', 'Trường', 'Cập nhật lúc', 'Số ngày học',
  '7 ngày qua', 'Tổng thời gian (phút)', 'Lượt trả lời', 'Đúng lần đầu (%)',
  'Bài học xong', 'Bài code đạt', 'Kết quả', 'Dữ liệu (không sửa)'];

function layTrang_() {
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName(TEN_TRANG);
  if (!sh) sh = ss.insertSheet(TEN_TRANG);
  if (sh.getLastRow() === 0) {
    sh.appendRow(TIEU_DE);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, TIEU_DE.length).setFontWeight('bold');
  }
  return sh;
}

function doPost(e) {
  const khoa = LockService.getScriptLock();
  khoa.waitLock(20000);
  try {
    const d = JSON.parse(e.postData.contents);
    if (!d || !d.p || !d.p.id) return ContentService.createTextOutput('bad');
    const sh = layTrang_();
    const s = d.s || {};
    const dong = [d.p.id, d.p.ten, d.p.lop, d.p.truong || '', new Date(), s.days || 0,
      s.last7 || 0, Math.round((s.sec || 0) / 60), s.ans || 0, s.qs ? s.facc : '',
      s.lessons || 0, s.ex || 0, s.status || '', JSON.stringify(d)];
    const n = sh.getLastRow() - 1;
    let viTri = -1;
    if (n > 0) {
      const ma = sh.getRange(2, 1, n, 1).getValues();
      for (let i = 0; i < n; i++) if (ma[i][0] === d.p.id) { viTri = i + 2; break; }
    }
    if (viTri > 0) sh.getRange(viTri, 1, 1, dong.length).setValues([dong]);
    else sh.appendRow(dong);
    return ContentService.createTextOutput('ok');
  } finally {
    khoa.releaseLock();
  }
}

function doGet(e) {
  const ra = obj => ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
  if (!e.parameter || e.parameter.key !== MAT_KHAU) return ra({ error: 'Sai mật khẩu' });
  const sh = layTrang_();
  // Xoá một học sinh: ?xoa=<mã HS>
  if (e.parameter.xoa) {
    const m = sh.getLastRow() - 1;
    if (m > 0) {
      const ma = sh.getRange(2, 1, m, 1).getValues();
      for (let i = m - 1; i >= 0; i--) if (ma[i][0] === e.parameter.xoa) sh.deleteRow(i + 2);
    }
    return ra({ ok: 1 });
  }
  // Kết thúc năm học: chép sang trang lưu trữ rồi xoá hết
  if (e.parameter.xoahet) {
    if (sh.getLastRow() > 1) {
      const luu = sh.copyTo(SpreadsheetApp.getActive());
      luu.setName('LuuTru ' + Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'yyyy-MM-dd HH.mm'));
      sh.deleteRows(2, sh.getLastRow() - 1);
    }
    return ra({ ok: 1 });
  }
  const n = sh.getLastRow() - 1;
  if (n <= 0) return ra([]);
  const cot = sh.getRange(2, TIEU_DE.length, n, 1).getValues();
  return ra(cot.map(r => r[0]).filter(String));
}
