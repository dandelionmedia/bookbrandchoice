/**
 * 작가의 창 로고 투표 — 구글 Apps Script 서버
 * 구글 스프레드시트 > 확장 프로그램 > Apps Script 에 이 코드를 통째로 붙여넣으세요.
 */

// ▼ 강사 전용 비밀번호 (결과 초기화에 사용). 꼭 바꿔 주세요.
const ADMIN_KEY = '여기에-강사-비밀번호';

const SHEET_NAME = '투표';
const CANDIDATES = 10;

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
    sh.appendRow(['투표 시간', '후보 번호', '이름', '기기 ID']);
    sh.setFrozenRows(1);
  }
  return sh;
}

function rows_() {
  const sh = sheet_();
  const n = sh.getLastRow();
  return n > 1 ? sh.getRange(2, 1, n - 1, 4).getValues() : [];
}

function tally_(rows, device) {
  const counts = new Array(CANDIDATES).fill(0);
  let mine = null;
  rows.forEach(function (r) {
    const v = Number(r[1]) - 1;
    if (v >= 0 && v < CANDIDATES) {
      counts[v]++;
      if (device && String(r[3]) === String(device)) mine = v;
    }
  });
  return { counts: counts, mine: mine };
}

function out_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function normName_(s) {
  return String(s || '').replace(/\s+/g, '').toLowerCase();
}

// 결과 조회 (페이지가 5초마다 호출)
function doGet(e) {
  const p = (e && e.parameter) || {};
  const t = tally_(rows_(), p.device);
  return out_({ ok: true, counts: t.counts, mine: t.mine });
}

// 투표 / 초기화
function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const b = JSON.parse((e && e.postData && e.postData.contents) || '{}');

    if (b.action === 'reset') {
      if (b.key !== ADMIN_KEY) return out_({ ok: false, reason: 'key' });
      const sh = sheet_();
      if (sh.getLastRow() > 1) sh.deleteRows(2, sh.getLastRow() - 1);
      return out_({ ok: true, counts: new Array(CANDIDATES).fill(0), mine: null });
    }

    if (b.action === 'vote') {
      const logo = Number(b.logo);
      const name = String(b.name || '').trim().slice(0, 30);
      const device = String(b.device || '').slice(0, 80);
      if (!(logo >= 0 && logo < CANDIDATES) || !name || !device) {
        return out_({ ok: false, reason: 'bad' });
      }
      const rows = rows_();
      const t = tally_(rows, device);
      if (t.mine !== null) return out_({ ok: false, reason: 'device', counts: t.counts, mine: t.mine });
      const key = normName_(name);
      if (rows.some(function (r) { return normName_(r[2]) === key; })) {
        return out_({ ok: false, reason: 'name', counts: t.counts, mine: null });
      }
      sheet_().appendRow([new Date(), logo + 1, name, device]);
      t.counts[logo]++;
      return out_({ ok: true, counts: t.counts, mine: logo });
    }

    return out_({ ok: false, reason: 'bad' });
  } finally {
    lock.releaseLock();
  }
}
