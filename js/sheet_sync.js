// Google Sheet sync, student session (class/name/dialect), and teacher config for Escaping_qavay.
(function (global) {
  'use strict';

  const DIALECTS = ['南排灣', '北排灣', '東排灣', '中排灣'];
  const DEFAULT_TEACHER_PW = 'qavay2026';

  const KEYS = {
    student: 'qavay_student_v1',
    sheetUrl: 'qavay_sheet_url_v1',
    teacherPw: 'qavay_teacher_pw_v1',
    customBank: 'qavay_custom_bank_v1',
    localScores: 'qavay_local_scores_v1',
  };

  function readJson(k, fallback) {
    try {
      const raw = global.localStorage && global.localStorage.getItem(k);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function writeJson(k, val) {
    try {
      if (global.localStorage) global.localStorage.setItem(k, JSON.stringify(val));
    } catch (e) { /* ignore */ }
  }

  function getStudent() {
    const s = readJson(KEYS.student, null);
    if (s && s.className && s.studentName) {
      if (DIALECTS.indexOf(s.dialect) === -1) s.dialect = '南排灣';
      return s;
    }
    return { className: '', studentName: '', dialect: '南排灣' };
  }

  function setStudent(info) {
    const clean = {
      className: String((info && info.className) || '').trim(),
      studentName: String((info && info.studentName) || '').trim(),
      dialect: DIALECTS.indexOf(info && info.dialect) !== -1 ? info.dialect : '南排灣',
    };
    writeJson(KEYS.student, clean);
    return clean;
  }

  function hasStudentLogin() {
    const s = getStudent();
    return Boolean(s.className && s.studentName);
  }

  function getSheetUrl() {
    try {
      return (global.localStorage && global.localStorage.getItem(KEYS.sheetUrl)) || '';
    } catch (e) {
      return '';
    }
  }

  function setSheetUrl(url) {
    try {
      if (global.localStorage) global.localStorage.setItem(KEYS.sheetUrl, String(url || '').trim());
    } catch (e) { /* ignore */ }
  }

  function getTeacherPassword() {
    try {
      return (global.localStorage && global.localStorage.getItem(KEYS.teacherPw)) || DEFAULT_TEACHER_PW;
    } catch (e) {
      return DEFAULT_TEACHER_PW;
    }
  }

  function verifyTeacherPassword(pw) {
    return String(pw || '') === getTeacherPassword();
  }

  function setTeacherPassword(newPw) {
    const p = String(newPw || '').trim();
    if (!p) return false;
    try {
      if (global.localStorage) global.localStorage.setItem(KEYS.teacherPw, p);
      return true;
    } catch (e) {
      return false;
    }
  }

  function getCustomBank() {
    return readJson(KEYS.customBank, {});
  }

  function setCustomBankForDialect(dialect, items) {
    const bank = getCustomBank();
    bank[dialect] = Array.isArray(items) ? items : [];
    writeJson(KEYS.customBank, bank);
    if (global.PAIWAN_DATA && global.PAIWAN_DATA.setDialectOverride) {
      global.PAIWAN_DATA.setDialectOverride(dialect, bank[dialect]);
    }
  }

  // Load questions from Google Sheet (if configured) and apply to PAIWAN_DATA.
  async function syncQuestionsFromSheet(dialect) {
    const url = getSheetUrl();
    if (!url) return { ok: false, source: 'local' };
    try {
      const sep = url.indexOf('?') === -1 ? '?' : '&';
      const reqUrl = `${url}${sep}action=questions&dialect=${encodeURIComponent(dialect || '')}`;
      const res = await fetch(reqUrl, { method: 'GET' });
      const data = await res.json();
      if (data && data.ok && Array.isArray(data.items)) {
        // Group by dialect
        const grouped = {};
        data.items.forEach((it) => {
          const d = it.dialect || dialect || '南排灣';
          if (!grouped[d]) grouped[d] = [];
          grouped[d].push(it);
        });
        Object.keys(grouped).forEach((d) => setCustomBankForDialect(d, grouped[d]));
        return { ok: true, source: 'sheet', count: data.items.length };
      }
      return { ok: false, error: (data && data.error) || 'Invalid response' };
    } catch (e) {
      return { ok: false, error: e.message };
    }
  }

  // Save teacher question bank to Google Sheet (also saved locally).
  async function saveQuestionsToSheet(dialect, items, password) {
    setCustomBankForDialect(dialect, items);
    const url = getSheetUrl();
    if (!url) return { ok: true, source: 'local', message: '已儲存於本機瀏覽器（尚未設定 Google Sheet 網址）' };
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          action: 'saveQuestions',
          password: password || getTeacherPassword(),
          dialect: dialect,
          items: items,
        }),
      });
      const data = await res.json();
      if (data && data.ok) {
        return { ok: true, source: 'sheet', count: items.length };
      }
      return { ok: false, error: (data && data.error) || '儲存失敗' };
    } catch (e) {
      return { ok: false, error: e.message };
    }
  }

  // Compute local fallback ranking when Google Sheet is not configured.
  function recordLocalScore(payload) {
    const list = readJson(KEYS.localScores, []);
    list.push(payload);
    // Keep top/recent 200
    if (list.length > 200) list.splice(0, list.length - 200);
    writeJson(KEYS.localScores, list);

    const sameDialect = list
      .filter((x) => x.dialect === payload.dialect)
      .sort((a, b) => (b.score - a.score) || (a.timeSec - b.timeSec));
    const rank = sameDialect.findIndex((x) => x.ts === payload.ts) + 1;
    return {
      ok: true,
      source: 'local',
      rank: rank > 0 ? rank : 1,
      total: sameDialect.length || 1,
      top: sameDialect.slice(0, 5),
    };
  }

  async function submitScore(stats) {
    const student = getStudent();
    const payload = {
      action: 'submitScore',
      ts: Date.now(),
      className: student.className || '未填班級',
      studentName: student.studentName || '匿名學生',
      dialect: student.dialect || '南排灣',
      level: stats.level || 'Level1',
      correctCount: stats.correctCount || 0,
      wrongCount: stats.wrongCount || 0,
      stars: stats.stars || 0,
      timeSec: Math.round((stats.timeSec || 0) * 10) / 10,
      score: Math.max(0, (stats.correctCount || 0) * 100 - (stats.wrongCount || 0) * 25 + (stats.stars || 0) * 50),
    };

    const url = getSheetUrl();
    if (!url) return recordLocalScore(payload);

    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (data && data.ok) {
        return {
          ok: true,
          source: 'sheet',
          score: payload.score,
          rank: data.rank || 1,
          total: data.total || 1,
          top: Array.isArray(data.top) ? data.top : [],
        };
      }
      return recordLocalScore(payload);
    } catch (e) {
      return recordLocalScore(payload);
    }
  }

  // Apply any locally cached custom banks on load.
  function init() {
    const bank = getCustomBank();
    if (global.PAIWAN_DATA && global.PAIWAN_DATA.setDialectOverride) {
      Object.keys(bank).forEach((d) => {
        if (Array.isArray(bank[d]) && bank[d].length) {
          global.PAIWAN_DATA.setDialectOverride(d, bank[d]);
        }
      });
    }
    if (getSheetUrl()) {
      syncQuestionsFromSheet(getStudent().dialect);
    }
  }

  global.SheetSync = {
    DIALECTS: DIALECTS,
    DEFAULT_TEACHER_PW: DEFAULT_TEACHER_PW,
    getStudent: getStudent,
    setStudent: setStudent,
    hasStudentLogin: hasStudentLogin,
    getSheetUrl: getSheetUrl,
    setSheetUrl: setSheetUrl,
    getTeacherPassword: getTeacherPassword,
    verifyTeacherPassword: verifyTeacherPassword,
    setTeacherPassword: setTeacherPassword,
    getCustomBank: getCustomBank,
    setCustomBankForDialect: setCustomBankForDialect,
    syncQuestionsFromSheet: syncQuestionsFromSheet,
    saveQuestionsToSheet: saveQuestionsToSheet,
    submitScore: submitScore,
    init: init,
  };
})(typeof window !== 'undefined' ? window : globalThis);
