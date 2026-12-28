// Paiwan language audio quiz ("聽音找詞彙" for pickups & "族語辨音" for exit gate) for Escaping_qavay.
// Rendered as a crisp, responsive DOM overlay above the Phaser/3D canvas.
(function (global) {
  'use strict';

  function pickRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function ensureStyles() {
    if (document.getElementById('paiwan-quiz-style')) return;
    const style = document.createElement('style');
    style.id = 'paiwan-quiz-style';
    style.textContent = `
      #paiwan-quiz-overlay {
        position: fixed;
        inset: 0;
        z-index: 9999;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 16px;
        background: rgba(26, 16, 16, 0.72);
        font-family: 'Arial Rounded MT Bold', 'Trebuchet MS', system-ui, -apple-system, sans-serif;
        pointer-events: auto;
        touch-action: manipulation;
      }
      .pq-card {
        width: min(92vw, 540px);
        background: #fff6e9;
        border: 5px solid #8b5a3c;
        border-radius: 26px;
        box-shadow: 0 14px 36px rgba(20, 10, 8, 0.48);
        padding: 22px 22px 18px;
        text-align: center;
        color: #4a2e20;
        box-sizing: border-box;
        animation: pqPop 0.2s ease-out;
      }
      @keyframes pqPop {
        from { transform: scale(0.88); opacity: 0; }
        to { transform: scale(1); opacity: 1; }
      }
      @keyframes pqShake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-8px); }
        50% { transform: translateX(8px); }
        75% { transform: translateX(-6px); }
      }
      .pq-shake { animation: pqShake 0.26s ease-in-out; }
      .pq-badge {
        display: inline-block;
        padding: 4px 12px;
        border-radius: 999px;
        background: #f3dfbf;
        border: 2px solid #c99a62;
        font-size: 13px;
        font-weight: 800;
        color: #6b4125;
        margin-bottom: 8px;
      }
      .pq-title {
        font-size: 25px;
        font-weight: 800;
        margin: 0 0 6px;
        color: #4a2e20;
      }
      .pq-sub {
        font-size: 15px;
        color: #7a5442;
        margin: 0 0 16px;
        line-height: 1.4;
      }
      .pq-btn {
        display: block;
        width: 100%;
        border: 3px solid #2e1a14;
        border-radius: 16px;
        padding: 11px 16px;
        font-family: inherit;
        font-weight: 800;
        cursor: pointer;
        color: #fff8ee;
        text-shadow: 0 2px 0 rgba(0, 0, 0, 0.35);
        transition: transform 0.08s ease, filter 0.12s ease;
        -webkit-tap-highlight-color: transparent;
      }
      .pq-btn:hover { filter: brightness(1.06); transform: translateY(-2px); }
      .pq-btn:active { transform: translateY(2px); }
      .pq-replay {
        width: auto;
        min-width: 190px;
        margin: 0 auto 16px;
        background: linear-gradient(180deg, #f0a848, #d48324);
        box-shadow: 0 5px 0 #8f5310;
        font-size: 17px;
      }
      .pq-choices {
        display: flex;
        flex-direction: column;
        gap: 10px;
        margin-bottom: 14px;
      }
      .pq-choice {
        background: linear-gradient(180deg, #71b578, #4d8f55);
        box-shadow: 0 5px 0 #2d5932;
        font-size: 20px;
        letter-spacing: 0.5px;
      }
      .pq-feedback {
        min-height: 24px;
        font-size: 15px;
        font-weight: 700;
        color: #8a6b58;
      }
      .pq-feedback.ok { color: #2e7d32; }
      .pq-feedback.err { color: #c0392b; }
    `;
    document.head.appendChild(style);
  }

  function openQuiz(scene, opts, onPass) {
    if (!scene || !global.PAIWAN_DATA || scene._paiwanQuizOpen) return;
    scene._paiwanQuizOpen = true;
    scene.state = 'quiz';
    if (global.MochiAudio) global.MochiAudio.setChaseIntensity(0);

    const kind = (opts && opts.kind) || 'gate';
    const levelNum = (scene.levelNum && Number(scene.levelNum)) || 1;
    const pool = kind === 'pickup'
      ? global.PAIWAN_DATA.getPickupPool(levelNum)
      : global.PAIWAN_DATA.getGatePool(levelNum);
    const choiceCount = (opts && opts.choiceCount) || global.PAIWAN_DATA.getChoiceCount(levelNum);

    const targetItem = pickRandom(pool);
    const question = global.PAIWAN_DATA.buildQuestion(targetItem, choiceCount);
    if (!question) {
      scene._paiwanQuizOpen = false;
      if (onPass) onPass();
      return;
    }

    ensureStyles();
    const target = question.target;
    const choices = question.choices;

    const existing = document.getElementById('paiwan-quiz-overlay');
    if (existing) existing.remove();

    const overlay = document.createElement('div');
    overlay.id = 'paiwan-quiz-overlay';

    const card = document.createElement('div');
    card.className = 'pq-card';
    overlay.appendChild(card);

    const badge = document.createElement('div');
    badge.className = 'pq-badge';
    const heartsLeft = typeof scene.lives === 'number' ? scene.lives : 5;
    const dialectName = (global.SheetSync && global.SheetSync.getStudent().dialect) || '南排灣';
    badge.textContent = `${dialectName} · 第 ${levelNum} 關 · ${choices.length} 選 1 · ❤️ ${heartsLeft}`;
    card.appendChild(badge);

    const title = document.createElement('h2');
    title.className = 'pq-title';
    if (kind === 'pickup') {
      const itemLabel = opts && opts.pickupType === 'fill' ? 'qavay 內餡' : 'qavay 外皮';
      title.textContent = `🔊 聽音找詞彙（${itemLabel}）`;
    } else {
      title.textContent = '🔊 族語辨音大門密碼';
    }
    card.appendChild(title);

    const sub = document.createElement('p');
    sub.className = 'pq-sub';
    sub.textContent = kind === 'pickup'
      ? '聽發音選出正確的排灣語詞彙即可帶走食材（答錯扣 1 顆心）'
      : '聽發音辨別正確的排灣字母，才能解鎖出口大門（答錯扣 1 顆心）';
    card.appendChild(sub);

    const playWord = () => {
      if (!target.audio) {
        if (feedback) {
          feedback.className = 'pq-feedback err';
          feedback.textContent = `⚠️ 此題（${target.word}）未設定音檔網址`;
        }
        return;
      }
      if (global.MochiAudio && global.MochiAudio.playExternal) {
        global.MochiAudio.playExternal(target.audio, { volume: 0.96 });
      }
    };

    const replayBtn = document.createElement('button');
    replayBtn.type = 'button';
    replayBtn.className = 'pq-btn pq-replay';
    replayBtn.textContent = '🔊 再聽一次';
    replayBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      playWord();
    });
    card.appendChild(replayBtn);

    const choicesBox = document.createElement('div');
    choicesBox.className = 'pq-choices';
    card.appendChild(choicesBox);

    const feedback = document.createElement('div');
    feedback.className = 'pq-feedback';
    feedback.textContent = `提示：可按空白鍵重聽，或按 1～${choices.length} 作答`;
    card.appendChild(feedback);

    let locked = false;
    let closed = false;

    const cleanup = () => {
      if (closed) return;
      closed = true;
      scene._paiwanQuizOpen = false;
      window.removeEventListener('keydown', onKey, true);
      if (global.MochiAudio && global.MochiAudio.stopExternal) {
        global.MochiAudio.stopExternal();
      }
      if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
    };

    const handleChoice = (choice) => {
      if (locked || closed) return;
      if (choice.word === target.word) {
        locked = true;
        scene._quizCorrect = (scene._quizCorrect || 0) + 1;
        if (global.MochiAudio) {
          global.MochiAudio.play(kind === 'pickup' ? 'rescue' : 'door_unlock', { volume: 0.9 });
        }
        const meaning = target.mode === 'vocab' ? `（${target.zh}）` : '';
        feedback.className = 'pq-feedback ok';
        feedback.textContent = `✓ 正確！ ${target.word}${meaning}`;
        setTimeout(() => {
          cleanup();
          if (onPass) onPass();
        }, 650);
      } else {
        let alive = true;
        scene._quizWrong = (scene._quizWrong || 0) + 1;
        if (scene.loseHeartFromQuiz) {
          alive = scene.loseHeartFromQuiz();
        }
        const nextHearts = typeof scene.lives === 'number' ? scene.lives : 0;
        badge.textContent = `${dialectName} · 第 ${levelNum} 關 · ${choices.length} 選 1 · ❤️ ${Math.max(0, nextHearts)}`;

        if (!alive) {
          locked = true;
          feedback.className = 'pq-feedback err';
          feedback.textContent = '💔 愛心歸零了！遊戲結束…';
          setTimeout(cleanup, 650);
          return;
        }

        if (global.MochiAudio) global.MochiAudio.play('door_locked', { volume: 0.8 });
        feedback.className = 'pq-feedback err';
        feedback.textContent = target.mode === 'vocab'
          ? `✗ 答錯扣 1 顆心！（提示：中文是「${target.zh}」）`
          : '✗ 答錯扣 1 顆心！再聽一次看看！';
        card.classList.remove('pq-shake');
        void card.offsetWidth;
        card.classList.add('pq-shake');
        setTimeout(() => {
          if (!closed && !locked) playWord();
        }, 320);
      }
    };

    choices.forEach((ch, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pq-btn pq-choice';
      btn.textContent = `${idx + 1}.  ${ch.word}`;
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        handleChoice(ch);
      });
      choicesBox.appendChild(btn);
    });

    const onKey = (ev) => {
      if (closed || locked) return;
      if (ev.code === 'Space') {
        ev.preventDefault();
        ev.stopPropagation();
        playWord();
      } else {
        const idx = Number(ev.key) - 1;
        if (idx >= 0 && idx < choices.length) {
          ev.preventDefault();
          handleChoice(choices[idx]);
        }
      }
    };

    window.addEventListener('keydown', onKey, true);
    if (scene.events) scene.events.once('shutdown', cleanup);

    document.body.appendChild(overlay);
    playWord();
  }

  function openGateQuiz(scene, onPass) {
    openQuiz(scene, { kind: 'gate' }, onPass);
  }

  function openPickupQuiz(scene, pickupType, onPass) {
    openQuiz(scene, { kind: 'pickup', pickupType: pickupType }, onPass);
  }

  global.PaiwanQuiz = {
    openGateQuiz: openGateQuiz,
    openPickupQuiz: openPickupQuiz,
  };
})(typeof window !== 'undefined' ? window : globalThis);
