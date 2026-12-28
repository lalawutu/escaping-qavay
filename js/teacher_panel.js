// Student login (Class/Name/Dialect), Teacher Question-Bank Panel, and Instant Ranking UI.
(function (global) {
  'use strict';

  function ensureStyles() {
    if (document.getElementById('qavay-portal-style')) return;
    const style = document.createElement('style');
    style.id = 'qavay-portal-style';
    style.textContent = `
      #qavay-corner-bar {
        position: fixed;
        left: 12px;
        bottom: 12px;
        z-index: 9000;
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        pointer-events: auto;
        font-family: 'Arial Rounded MT Bold', 'Trebuchet MS', system-ui, -apple-system, sans-serif;
      }
      .qp-pill {
        border: 2.5px solid #6b4125;
        border-radius: 999px;
        background: rgba(255, 246, 233, 0.94);
        color: #4a2e20;
        padding: 7px 14px;
        font-size: 13px;
        font-weight: 800;
        cursor: pointer;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
      }
      .qp-pill:hover { filter: brightness(1.04); transform: translateY(-1px); }
      .qp-overlay {
        position: fixed;
        inset: 0;
        z-index: 10000;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 14px;
        background: rgba(22, 13, 12, 0.76);
        font-family: 'Arial Rounded MT Bold', 'Trebuchet MS', system-ui, -apple-system, sans-serif;
        pointer-events: auto;
      }
      .qp-modal {
        width: min(94vw, 580px);
        max-height: 90vh;
        overflow-y: auto;
        background: #fff6e9;
        border: 5px solid #8b5a3c;
        border-radius: 24px;
        box-shadow: 0 16px 40px rgba(15, 8, 6, 0.55);
        padding: 22px 22px 18px;
        color: #4a2e20;
        box-sizing: border-box;
      }
      .qp-modal h2 { margin: 0 0 8px; font-size: 22px; }
      .qp-modal p { margin: 0 0 14px; font-size: 14px; color: #7a5442; line-height: 1.45; }
      .qp-field { margin-bottom: 12px; text-align: left; }
      .qp-field label { display: block; font-size: 13px; font-weight: 800; margin-bottom: 4px; color: #5c3a28; }
      .qp-input, .qp-select, .qp-textarea {
        width: 100%;
        box-sizing: border-box;
        border: 2.5px solid #c99a62;
        border-radius: 12px;
        padding: 9px 12px;
        font-size: 15px;
        font-family: inherit;
        background: #fffdf9;
        color: #3a2318;
        user-select: text;
        -webkit-user-select: text;
        touch-action: auto;
      }
      .qp-textarea { min-height: 150px; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 12.5px; line-height: 1.45; }
      .qp-row { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 12px; }
      .qp-btn {
        flex: 1;
        min-width: 120px;
        border: 3px solid #2e1a14;
        border-radius: 14px;
        padding: 10px 14px;
        font-family: inherit;
        font-size: 15px;
        font-weight: 800;
        color: #fff8ee;
        background: linear-gradient(180deg, #71b578, #4d8f55);
        box-shadow: 0 4px 0 #2d5932;
        cursor: pointer;
      }
      .qp-btn.warn { background: linear-gradient(180deg, #f0a848, #d48324); box-shadow: 0 4px 0 #8f5310; }
      .qp-btn.sec { background: linear-gradient(180deg, #9d8578, #786054); box-shadow: 0 4px 0 #4a3930; }
      .qp-status { margin-top: 10px; font-size: 13px; font-weight: 700; min-height: 18px; color: #5c3a28; }
      .qp-rank-box {
        background: #fffdf8;
        border: 2.5px solid #d6b280;
        border-radius: 16px;
        padding: 12px 14px;
        margin: 12px 0;
        text-align: left;
      }
      .qp-rank-hero { font-size: 20px; font-weight: 800; color: #b85d19; text-align: center; margin-bottom: 8px; }
      .qp-rank-list { margin: 0; padding-left: 20px; font-size: 13.5px; line-height: 1.6; }
    `;
    document.head.appendChild(style);
  }

  function blockKeyPropagation(el) {
    ['keydown', 'keyup', 'keypress'].forEach((ev) => {
      el.addEventListener(ev, (e) => e.stopPropagation());
    });
  }

  function updateCornerBar() {
    ensureStyles();
    let bar = document.getElementById('qavay-corner-bar');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'qavay-corner-bar';
      document.body.appendChild(bar);
    }
    const st = global.SheetSync ? global.SheetSync.getStudent() : { className: '', studentName: '', dialect: '南排灣' };
    const who = st.studentName ? `${st.className} ${st.studentName}` : '未登入學生';
    bar.innerHTML = '';

    const stuBtn = document.createElement('button');
    stuBtn.type = 'button';
    stuBtn.className = 'qp-pill';
    stuBtn.textContent = `👤 ${who} · ${st.dialect}`;
    stuBtn.onclick = () => openStudentLogin();

    const teaBtn = document.createElement('button');
    teaBtn.type = 'button';
    teaBtn.className = 'qp-pill';
    teaBtn.textContent = '🔐 教師管理';
    teaBtn.onclick = () => openTeacherAuth();

    bar.appendChild(stuBtn);
    bar.appendChild(teaBtn);
  }

  function setCornerVisible(visible) {
    const bar = document.getElementById('qavay-corner-bar');
    if (bar) bar.style.display = visible ? 'flex' : 'none';
  }

  function openStudentLogin(onDone) {
    if (document.getElementById('qavay-student-modal')) return;
    ensureStyles();
    const st = global.SheetSync.getStudent();

    const overlay = document.createElement('div');
    overlay.id = 'qavay-student-modal';
    overlay.className = 'qp-overlay';
    blockKeyPropagation(overlay);

    const modal = document.createElement('div');
    modal.className = 'qp-modal';
    overlay.appendChild(modal);

    modal.innerHTML = `
      <h2>👤 學生登入與方言選擇</h2>
      <p>請輸入班級與姓名，並選擇要練習的排灣語方言別，過關後將自動上傳成績與計算排名。</p>
      <div class="qp-field">
        <label>班級（例如：五年甲班）</label>
        <input id="qp-class" class="qp-input" type="text" placeholder="請輸入班級" value="${escapeAttr(st.className)}">
      </div>
      <div class="qp-field">
        <label>姓名（例如：巴拉）</label>
        <input id="qp-name" class="qp-input" type="text" placeholder="請輸入姓名" value="${escapeAttr(st.studentName)}">
      </div>
      <div class="qp-field">
        <label>排灣語方言別</label>
        <select id="qp-dialect" class="qp-select">
          ${global.SheetSync.DIALECTS.map((d) => `<option value="${d}" ${d === st.dialect ? 'selected' : ''}>${d}</option>`).join('')}
        </select>
      </div>
      <div class="qp-row">
        <button id="qp-stu-save" type="button" class="qp-btn">開始冒險</button>
      </div>
      <div id="qp-stu-msg" class="qp-status"></div>
    `;

    document.body.appendChild(overlay);
    const clsEl = modal.querySelector('#qp-class');
    const nameEl = modal.querySelector('#qp-name');
    const diaEl = modal.querySelector('#qp-dialect');
    const msgEl = modal.querySelector('#qp-stu-msg');

    modal.querySelector('#qp-stu-save').onclick = async () => {
      const c = clsEl.value.trim();
      const n = nameEl.value.trim();
      const d = diaEl.value;
      if (!c || !n) {
        msgEl.style.color = '#c0392b';
        msgEl.textContent = '請填寫班級與姓名再開始喔！';
        return;
      }
      global.SheetSync.setStudent({ className: c, studentName: n, dialect: d });
      msgEl.style.color = '#2e7d32';
      msgEl.textContent = '正在同步方言題庫…';
      await global.SheetSync.syncQuestionsFromSheet(d);
      updateCornerBar();
      overlay.remove();
      if (onDone) onDone();
    };
  }

  function openTeacherAuth() {
    if (document.getElementById('qavay-teacher-modal')) return;
    ensureStyles();

    const overlay = document.createElement('div');
    overlay.id = 'qavay-teacher-modal';
    overlay.className = 'qp-overlay';
    blockKeyPropagation(overlay);

    const modal = document.createElement('div');
    modal.className = 'qp-modal';
    overlay.appendChild(modal);

    modal.innerHTML = `
      <h2>🔐 教師題庫管理登入</h2>
      <p>只有教師憑密碼可置換題庫、設定 Google Sheet 網址與更改密碼。<br>（系統預設密碼：<code>qavay2026</code>，登入後可自行修改）</p>
      <div class="qp-field">
        <label>教師密碼</label>
        <input id="qp-tea-pw" class="qp-input" type="password" placeholder="請輸入教師密碼">
      </div>
      <div class="qp-row">
        <button id="qp-tea-login" type="button" class="qp-btn">驗證登入</button>
        <button id="qp-tea-cancel" type="button" class="qp-btn sec">取消</button>
      </div>
      <div id="qp-tea-msg" class="qp-status"></div>
    `;

    document.body.appendChild(overlay);
    const pwEl = modal.querySelector('#qp-tea-pw');
    const msgEl = modal.querySelector('#qp-tea-msg');

    modal.querySelector('#qp-tea-cancel').onclick = () => overlay.remove();
    modal.querySelector('#qp-tea-login').onclick = () => {
      const pw = pwEl.value;
      if (!global.SheetSync.verifyTeacherPassword(pw)) {
        msgEl.style.color = '#c0392b';
        msgEl.textContent = '密碼錯誤，請重新輸入！';
        return;
      }
      renderTeacherDashboard(overlay, modal, pw);
    };
  }

  function itemsToCsvText(items) {
    return (items || []).map((it) => {
      const dist = Array.isArray(it.distractors) ? it.distractors.join('|') : (it.distractors || '');
      return [it.mode || 'vocab', it.word || '', it.zh || '', it.audio || '', dist].join(', ');
    }).join('\n');
  }

  function parseCsvText(text, dialect) {
    const lines = String(text || '').split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    const out = [];
    lines.forEach((line, idx) => {
      const parts = line.split(',').map((s) => s.trim());
      if (parts.length < 2) return;
      const mode = parts[0] === 'alphabet' ? 'alphabet' : 'vocab';
      const word = parts[1];
      if (!word || word === '排灣詞彙' || word === 'word') return;
      const zh = parts[2] || word;
      const audio = parts[3] || '';
      const distractors = (parts[4] || '').split('|').map((s) => s.trim()).filter(Boolean);
      out.push({
        id: `sheet_${dialect}_${idx + 1}`,
        dialect: dialect,
        mode: mode,
        word: word,
        zh: zh,
        audio: audio,
        distractors: distractors,
      });
    });
    return out;
  }

  function renderTeacherDashboard(overlay, modal, currentPw) {
    const sheetUrl = global.SheetSync.getSheetUrl();
    const activeDialect = global.SheetSync.getStudent().dialect || '南排灣';

    modal.innerHTML = `
      <h2>🛠️ 教師題庫與系統設定</h2>
      <div class="qp-field">
        <label>Google Apps Script 網頁應用程式網址（用於同步題庫與上傳成績）</label>
        <input id="qp-sheet-url" class="qp-input" type="url" placeholder="https://script.google.com/macros/s/.../exec" value="${escapeAttr(sheetUrl)}">
      </div>
      <div class="qp-field">
        <label>更改教師密碼（留空表示不更改）</label>
        <input id="qp-new-pw" class="qp-input" type="password" placeholder="輸入新密碼">
      </div>
      <div class="qp-field">
        <label>選擇要編輯／置換題庫的方言別</label>
        <select id="qp-edit-dialect" class="qp-select">
          ${global.SheetSync.DIALECTS.map((d) => `<option value="${d}" ${d === activeDialect ? 'selected' : ''}>${d}</option>`).join('')}
        </select>
      </div>
      <div class="qp-field">
        <label>題庫內容（每行一題：<code>vocab或alphabet, 詞彙, 中文, 音檔網址, 干擾詞1|干擾詞2</code>）</label>
        <textarea id="qp-bank-text" class="qp-textarea"></textarea>
      </div>
      <div class="qp-row">
        <button id="qp-save-all" type="button" class="qp-btn">💾 儲存並同步</button>
        <button id="qp-pull-sheet" type="button" class="qp-btn warn">☁️ 從 Sheet 載入</button>
        <button id="qp-reset-bank" type="button" class="qp-btn sec">↺ 清除覆寫</button>
        <button id="qp-close-tea" type="button" class="qp-btn sec">關閉</button>
      </div>
      <div id="qp-dash-msg" class="qp-status"></div>
    `;

    const urlEl = modal.querySelector('#qp-sheet-url');
    const newPwEl = modal.querySelector('#qp-new-pw');
    const diaEl = modal.querySelector('#qp-edit-dialect');
    const textEl = modal.querySelector('#qp-bank-text');
    const msgEl = modal.querySelector('#qp-dash-msg');

    const loadDialectIntoBox = () => {
      const d = diaEl.value;
      const bank = global.SheetSync.getCustomBank();
      const list = (bank[d] && bank[d].length)
        ? bank[d]
        : (global.PAIWAN_DATA ? global.PAIWAN_DATA.getActiveItems(d) : []);
      textEl.value = itemsToCsvText(list);
    };
    loadDialectIntoBox();
    diaEl.onchange = loadDialectIntoBox;

    modal.querySelector('#qp-close-tea').onclick = () => overlay.remove();

    modal.querySelector('#qp-pull-sheet').onclick = async () => {
      global.SheetSync.setSheetUrl(urlEl.value);
      msgEl.style.color = '#5c3a28';
      msgEl.textContent = '正在從 Google Sheet 讀取題庫…';
      const r = await global.SheetSync.syncQuestionsFromSheet(diaEl.value);
      if (r.ok) {
        loadDialectIntoBox();
        msgEl.style.color = '#2e7d32';
        msgEl.textContent = `✓ 已從 Google Sheet 同步 ${r.count} 筆題目！`;
      } else {
        msgEl.style.color = '#c0392b';
        msgEl.textContent = `讀取失敗：${r.error || '請確認網址是否正確'}`;
      }
    };

    modal.querySelector('#qp-reset-bank').onclick = () => {
      global.SheetSync.setCustomBankForDialect(diaEl.value, []);
      loadDialectIntoBox();
      msgEl.style.color = '#2e7d32';
      msgEl.textContent = `已還原「${diaEl.value}」為內建預設題庫。`;
    };

    modal.querySelector('#qp-save-all').onclick = async () => {
      global.SheetSync.setSheetUrl(urlEl.value);
      let activePw = currentPw;
      if (newPwEl.value.trim()) {
        global.SheetSync.setTeacherPassword(newPwEl.value.trim());
        activePw = newPwEl.value.trim();
        newPwEl.value = '';
      }
      const items = parseCsvText(textEl.value, diaEl.value);
      if (!items.length) {
        msgEl.style.color = '#c0392b';
        msgEl.textContent = '題庫不能為空，請至少輸入 1 題！';
        return;
      }
      msgEl.style.color = '#5c3a28';
      msgEl.textContent = '儲存中…';
      const res = await global.SheetSync.saveQuestionsToSheet(diaEl.value, items, activePw);
      if (res.ok) {
        msgEl.style.color = '#2e7d32';
        msgEl.textContent = res.source === 'sheet'
          ? `✓ 已更新「${diaEl.value}」共 ${items.length} 題並同步至 Google Sheet！`
          : `✓ 已更新「${diaEl.value}」共 ${items.length} 題（本機模式；填入 Sheet 網址後即可雲端同步）`;
      } else {
        msgEl.style.color = '#c0392b';
        msgEl.textContent = `同步失敗：${res.error}`;
      }
    };
  }

  function showRankingModal(stats, onClose) {
    ensureStyles();
    const existing = document.getElementById('qavay-rank-modal');
    if (existing) existing.remove();

    const overlay = document.createElement('div');
    overlay.id = 'qavay-rank-modal';
    overlay.className = 'qp-overlay';
    blockKeyPropagation(overlay);

    const modal = document.createElement('div');
    modal.className = 'qp-modal';
    overlay.appendChild(modal);

    const st = global.SheetSync.getStudent();
    modal.innerHTML = `
      <h2>🏆 測驗成績與即時排名</h2>
      <p>${escapeHtml(st.className || '未填班級')} · ${escapeHtml(st.studentName || '匿名')}（${escapeHtml(st.dialect)}）</p>
      <div class="qp-rank-box">
        <div id="qp-rank-hero" class="qp-rank-hero">正在上傳成績至 Google Sheet…</div>
        <div id="qp-rank-detail" style="font-size:14px; text-align:center; margin-bottom:8px;">
          答對 ${stats.correctCount || 0} 題 · 答錯 ${stats.wrongCount || 0} 題 · 時間 ${Math.round(stats.timeSec || 0)} 秒
        </div>
        <ol id="qp-rank-top" class="qp-rank-list"></ol>
      </div>
      <div class="qp-row">
        <button id="qp-rank-ok" type="button" class="qp-btn">繼續</button>
      </div>
    `;
    document.body.appendChild(overlay);
    modal.querySelector('#qp-rank-ok').onclick = () => {
      overlay.remove();
      if (onClose) onClose();
    };

    global.SheetSync.submitScore(stats).then((res) => {
      const hero = modal.querySelector('#qp-rank-hero');
      const topEl = modal.querySelector('#qp-rank-top');
      if (!hero || !topEl) return;
      const srcTag = res.source === 'sheet' ? '☁️ Google Sheet 即時排名' : '📱 本機排名（未設 Sheet 網址）';
      hero.textContent = `第 ${res.rank} 名 / 共 ${res.total} 人（${srcTag}）`;
      topEl.innerHTML = (res.top || []).map((r, i) =>
        `<li><strong>${escapeHtml(r.className)} ${escapeHtml(r.studentName)}</strong> — ${r.score} 分（${r.timeSec}s）</li>`
      ).join('');
    });
  }

  function escapeAttr(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  }
  function escapeHtml(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  global.PortalUI = {
    updateCornerBar: updateCornerBar,
    setCornerVisible: setCornerVisible,
    openStudentLogin: openStudentLogin,
    openTeacherAuth: openTeacherAuth,
    showRankingModal: showRankingModal,
  };
})(typeof window !== 'undefined' ? window : globalThis);
