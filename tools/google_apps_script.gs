// Google Apps Script for Escaping_qavay (題庫管理 + 學生成績與即時排名)
// 使用方式：在 Google Sheet 中打開「擴充功能 -> Apps Script」，貼上此程式碼並部署為網頁應用程式。

const DEFAULT_TEACHER_PASSWORD = 'qavay2026'; // 建議部署前改成您自己的密碼，或由 PropertiesService 管理

function getTeacherPassword_() {
  const props = PropertiesService.getScriptProperties();
  return props.getProperty('TEACHER_PASSWORD') || DEFAULT_TEACHER_PASSWORD;
}

function getOrCreateSheet_(name, headers) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    if (headers && headers.length) sh.appendRow(headers);
  }
  return sh;
}

function jsonOut_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  const action = (e && e.parameter && e.parameter.action) || 'questions';
  const dialect = (e && e.parameter && e.parameter.dialect) || '';

  if (action === 'questions') {
    const sh = getOrCreateSheet_('題庫', ['方言別', '題型(vocab/alphabet)', '排灣詞彙', '中文語意', '音檔網址', '干擾選項(|分隔)']);
    const rows = sh.getDataRange().getValues();
    const items = [];
    for (let i = 1; i < rows.length; i++) {
      const [d, mode, word, zh, audio, dist] = rows[i];
      if (!word) continue;
      if (dialect && String(d).trim() !== dialect) continue;
      items.push({
        dialect: String(d || '南排灣').trim(),
        mode: String(mode || 'vocab').trim(),
        word: String(word).trim(),
        zh: String(zh || '').trim(),
        audio: String(audio || '').trim(),
        distractors: String(dist || '').split('|').map(s => s.trim()).filter(Boolean),
      });
    }
    return jsonOut_({ ok: true, items: items });
  }

  return jsonOut_({ ok: true, message: 'Escaping_qavay API ready' });
}

function doPost(e) {
  const body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
  const action = body.action;

  if (action === 'saveQuestions') {
    if (String(body.password || '') !== getTeacherPassword_()) {
      return jsonOut_({ ok: false, error: '教師密碼錯誤' });
    }
    const dialect = String(body.dialect || '南排灣').trim();
    const items = Array.isArray(body.items) ? body.items : [];
    const sh = getOrCreateSheet_('題庫', ['方言別', '題型(vocab/alphabet)', '排灣詞彙', '中文語意', '音檔網址', '干擾選項(|分隔)']);
    const rows = sh.getDataRange().getValues();
    const kept = [rows[0]];
    for (let i = 1; i < rows.length; i++) {
      if (String(rows[i][0]).trim() !== dialect) kept.push(rows[i]);
    }
    items.forEach((it) => {
      const dist = Array.isArray(it.distractors) ? it.distractors.join('|') : (it.distractors || '');
      kept.push([dialect, it.mode || 'vocab', it.word || '', it.zh || '', it.audio || '', dist]);
    });
    sh.clearContents();
    sh.getRange(1, 1, kept.length, 6).setValues(kept);
    return jsonOut_({ ok: true, count: items.length });
  }

  if (action === 'submitScore') {
    const sh = getOrCreateSheet_('成績', ['時間戳記', '班級', '姓名', '方言別', '關卡', '答對題數', '答錯題數', '星數', '秒數', '總分']);
    const nowStr = Utilities.formatDate(new Date(), 'Asia/Taipei', 'yyyy-MM-dd HH:mm:ss');
    const row = [
      nowStr,
      body.className || '',
      body.studentName || '',
      body.dialect || '南排灣',
      body.level || 'Level1',
      Number(body.correctCount) || 0,
      Number(body.wrongCount) || 0,
      Number(body.stars) || 0,
      Number(body.timeSec) || 0,
      Number(body.score) || 0,
    ];
    sh.appendRow(row);

    const all = sh.getDataRange().getValues();
    const targetDialect = String(body.dialect || '南排灣');
    const list = [];
    for (let i = 1; i < all.length; i++) {
      const r = all[i];
      if (String(r[3]) !== targetDialect) continue;
      list.push({
        rowIndex: i + 1,
        className: String(r[1]),
        studentName: String(r[2]),
        dialect: String(r[3]),
        level: String(r[4]),
        timeSec: Number(r[8]) || 0,
        score: Number(r[9]) || 0,
      });
    }
    list.sort((a, b) => (b.score - a.score) || (a.timeSec - b.timeSec));
    const lastRowIndex = sh.getLastRow();
    const rank = list.findIndex((x) => x.rowIndex === lastRowIndex) + 1;

    return jsonOut_({
      ok: true,
      rank: rank > 0 ? rank : 1,
      total: list.length || 1,
      top: list.slice(0, 5),
    });
  }

  return jsonOut_({ ok: false, error: 'Unknown action' });
}
