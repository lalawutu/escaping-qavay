// South Paiwan (南排灣) vocabulary & alphabet quiz dataset for "The Great Mochi Escape" / Escaping_qavay.
// Generated from curriculum CSV: Book 1 (alphabet, 27), Book 2 Lesson 5 (7), Book 5 Lesson 5 (11).

(function (global) {
  'use strict';

  const PAIWAN_CONFUSABLE_GROUPS = {
    // Book 1: Alphabet phonetic discrimination (族語辨音)
    vowel: {
      label: '母音 (Vowels)',
      items: ['a', 'e', 'i', 'u'],
    },
    dental_palatal_d: {
      label: '舌尖 / 捲舌 / 顎化塞音 (d / dj / dr)',
      items: ['d', 'dj', 'dr', 't', 'tj'],
    },
    dental_palatal_t: {
      label: '清塞音與顎化音 (t / tj / c)',
      items: ['t', 'tj', 'c', 'd', 'dj'],
    },
    lateral_l: {
      label: '邊音對比 (l / lj / r)',
      items: ['l', 'lj', 'r'],
    },
    velar_uvular: {
      label: '舌根 / 小舌 / 喉音 (q / k / g / h)',
      items: ['q', 'k', 'g', 'h'],
    },
    nasal: {
      label: '鼻音對比 (n / ng / m)',
      items: ['n', 'ng', 'm'],
    },
    sibilant: {
      label: '擦音與塞擦音 (c / s / z)',
      items: ['c', 's', 'z', 'tj'],
    },
    labial: {
      label: '雙唇 / 唇齒音 (b / p / v / w)',
      items: ['b', 'p', 'v', 'w'],
    },
    glide_r: {
      label: '顫音與半母音 (r / y / w / l)',
      items: ['r', 'y', 'w', 'l'],
    },

    // Book 5 Lesson 5: Vehicles (聽音找詞彙 - 交通工具)
    vehicle_wheeled: {
      label: '陸上車輛 (Wheeled Vehicles)',
      items: ['zidingsia', 'utubai', 'basu', 'haiya', 'turakku', 'giusia'],
    },
    vehicle_rail_carry: {
      label: '軌道與人力載具 (Rail & Sedan)',
      items: ['kisia', 'qalu', 'giusia', 'basu'],
    },
    vehicle_air_sea: {
      label: '海空載具 (Air & Sea)',
      items: ['hikuki', 'purupira', 'gungkang', 'kisia'],
    },

    // Book 2 Lesson 5: Time, Place & Motion (時間、地點與移動)
    place_name: {
      label: '地名 (Places)',
      items: ['sinvaudjan', 'kasuga'],
    },
    time_word: {
      label: '時間 (Time)',
      items: ['nutiyaw', 'sikatjelu'],
    },
    motion_phrase: {
      label: '移動與招呼 (Motion & Phrases)',
      items: ['kemasi', 'sema', 'igalju anga'],
    },
  };

  const PAIWAN_ITEMS = [
    // --- Book 5, Lesson 5 (Vehicles, 11 items) ---
    {
      id: 'b5_l5_01', dialect: '南排灣', book: 5, lesson: '5', num: '01',
      mode: 'vocab', category: 'vehicle', word: 'qalu', zh: '轎子',
      audio: 'https://storage.googleapis.com/pw_26/audio/26_s_b_s_05_04-qalu.mp3',
      group: 'vehicle_rail_carry', distractors: ['kisia', 'giusia', 'basu'],
    },
    {
      id: 'b5_l5_02', dialect: '南排灣', book: 5, lesson: '5', num: '02',
      mode: 'vocab', category: 'vehicle', word: 'hikuki', zh: '飛機',
      audio: 'https://storage.googleapis.com/pw_26/audio/26_sbs_05_05-hikuki.mp3',
      group: 'vehicle_air_sea', distractors: ['purupira', 'gungkang', 'kisia'],
    },
    {
      id: 'b5_l5_03', dialect: '南排灣', book: 5, lesson: '5', num: '03',
      mode: 'vocab', category: 'vehicle', word: 'zidingsia', zh: '腳踏車',
      audio: 'https://storage.googleapis.com/pw_26/audio/26_sbs_05_05-zidingsia.mp3',
      group: 'vehicle_wheeled', distractors: ['utubai', 'giusia', 'kisia'],
    },
    {
      id: 'b5_l5_04', dialect: '南排灣', book: 5, lesson: '5', num: '04',
      mode: 'vocab', category: 'vehicle', word: 'kisia', zh: '火車',
      audio: 'https://storage.googleapis.com/pw_26/audio/26_sbs_05_05-kisia.mp3',
      group: 'vehicle_rail_carry', distractors: ['giusia', 'zidingsia', 'basu'],
    },
    {
      id: 'b5_l5_05', dialect: '南排灣', book: 5, lesson: '5', num: '05',
      mode: 'vocab', category: 'vehicle', word: 'purupira', zh: '直升機',
      audio: 'https://storage.googleapis.com/pw_26/audio/26_sbs_05_05-purupira.mp3',
      group: 'vehicle_air_sea', distractors: ['hikuki', 'gungkang', 'turakku'],
    },
    {
      id: 'b5_l5_06', dialect: '南排灣', book: 5, lesson: '5', num: '06',
      mode: 'vocab', category: 'vehicle', word: 'basu', zh: '公車',
      audio: 'https://storage.googleapis.com/pw_26/audio/26_s_b_s_05_04-basu.mp3',
      group: 'vehicle_wheeled', distractors: ['turakku', 'haiya', 'utubai'],
    },
    {
      id: 'b5_l5_07', dialect: '南排灣', book: 5, lesson: '5', num: '07',
      mode: 'vocab', category: 'vehicle', word: 'turakku', zh: '卡車',
      audio: 'https://storage.googleapis.com/pw_26/audio/26_s_b_s_05_04-turaku.mp3',
      group: 'vehicle_wheeled', distractors: ['basu', 'haiya', 'qalu'],
    },
    {
      id: 'b5_l5_08', dialect: '南排灣', book: 5, lesson: '5', num: '08',
      mode: 'vocab', category: 'vehicle', word: 'haiya', zh: '計程車',
      audio: 'https://storage.googleapis.com/pw_26/audio/26_s_b_s_05_04-haiya.mp3',
      group: 'vehicle_wheeled', distractors: ['basu', 'utubai', 'turakku'],
    },
    {
      id: 'b5_l5_09', dialect: '南排灣', book: 5, lesson: '5', num: '09',
      mode: 'vocab', category: 'vehicle', word: 'giusia', zh: '牛車',
      audio: 'https://storage.googleapis.com/pw_26/audio/26_s_b_s_05_04-gusia.mp3',
      group: 'vehicle_rail_carry', distractors: ['kisia', 'qalu', 'zidingsia'],
    },
    {
      id: 'b5_l5_10', dialect: '南排灣', book: 5, lesson: '5', num: '10',
      mode: 'vocab', category: 'vehicle', word: 'utubai', zh: '機車',
      audio: 'https://storage.googleapis.com/pw_26/audio/26_s_b_s_05_04-utubai%20.mp3',
      group: 'vehicle_wheeled', distractors: ['zidingsia', 'haiya', 'basu'],
    },
    {
      id: 'b5_l5_11', dialect: '南排灣', book: 5, lesson: '5', num: '11',
      mode: 'vocab', category: 'vehicle', word: 'gungkang', zh: '船',
      audio: 'https://storage.googleapis.com/pw_26/audio/26_sbs_05_05-gungkang.mp3',
      group: 'vehicle_air_sea', distractors: ['hikuki', 'purupira', 'qalu'],
    },

    // --- Book 1, Alphabet (27 items) ---
    {
      id: 'b1_alpha_01', dialect: '南排灣', book: 1, lesson: 'alphabet', num: '01',
      mode: 'alphabet', category: 'vowel', word: 'a', zh: 'a',
      audio: 'https://storage.googleapis.com/pw_26/audio/26_alphabet_01_a.mp3',
      group: 'vowel', distractors: ['e', 'i', 'u'],
    },
    {
      id: 'b1_alpha_02', dialect: '南排灣', book: 1, lesson: 'alphabet', num: '02',
      mode: 'alphabet', category: 'vowel', word: 'e', zh: 'e',
      audio: 'https://storage.googleapis.com/pw_26/audio/26_alphabet_02_e.mp3',
      group: 'vowel', distractors: ['a', 'i', 'u'],
    },
    {
      id: 'b1_alpha_03', dialect: '南排灣', book: 1, lesson: 'alphabet', num: '03',
      mode: 'alphabet', category: 'vowel', word: 'i', zh: 'i',
      audio: 'https://storage.googleapis.com/pw_26/audio/26_alphabet_03_i.mp3',
      group: 'vowel', distractors: ['e', 'y', 'u'],
    },
    {
      id: 'b1_alpha_04', dialect: '南排灣', book: 1, lesson: 'alphabet', num: '04',
      mode: 'alphabet', category: 'vowel', word: 'u', zh: 'u',
      audio: 'https://storage.googleapis.com/pw_26/audio/26_alphabet_04_u.mp3',
      group: 'vowel', distractors: ['w', 'e', 'a'],
    },
    {
      id: 'b1_alpha_05', dialect: '南排灣', book: 1, lesson: 'alphabet', num: '05',
      mode: 'alphabet', category: 'consonant', word: 'b', zh: 'b',
      audio: 'https://storage.googleapis.com/pw_26/audio/26_alphabet_05_b.mp3',
      group: 'labial', distractors: ['p', 'v', 'd'],
    },
    {
      id: 'b1_alpha_06', dialect: '南排灣', book: 1, lesson: 'alphabet', num: '06',
      mode: 'alphabet', category: 'consonant', word: 'c', zh: 'c',
      audio: 'https://storage.googleapis.com/pw_26/audio/26_alphabet_06_c.mp3',
      group: 'sibilant', distractors: ['s', 'z', 'tj'],
    },
    {
      id: 'b1_alpha_07', dialect: '南排灣', book: 1, lesson: 'alphabet', num: '07',
      mode: 'alphabet', category: 'consonant', word: 'd', zh: 'd',
      audio: 'https://storage.googleapis.com/pw_26/audio/26_alphabet_07_d.mp3',
      group: 'dental_palatal_d', distractors: ['dj', 'dr', 't'],
    },
    {
      id: 'b1_alpha_08', dialect: '南排灣', book: 1, lesson: 'alphabet', num: '08',
      mode: 'alphabet', category: 'consonant', word: 'dj', zh: 'dj',
      audio: 'https://storage.googleapis.com/pw_26/audio/26_alphabet_08_dj.mp3',
      group: 'dental_palatal_d', distractors: ['d', 'dr', 'tj'],
    },
    {
      id: 'b1_alpha_09', dialect: '南排灣', book: 1, lesson: 'alphabet', num: '09',
      mode: 'alphabet', category: 'consonant', word: 'dr', zh: 'dr',
      audio: 'https://storage.googleapis.com/pw_26/audio/26_alphabet_09_dr.mp3',
      group: 'dental_palatal_d', distractors: ['d', 'dj', 'r'],
    },
    {
      id: 'b1_alpha_10', dialect: '南排灣', book: 1, lesson: 'alphabet', num: '10',
      mode: 'alphabet', category: 'consonant', word: 'g', zh: 'g',
      audio: 'https://storage.googleapis.com/pw_26/audio/26_alphabet_10_g.mp3',
      group: 'velar_uvular', distractors: ['k', 'q', 'ng'],
    },
    {
      id: 'b1_alpha_11', dialect: '南排灣', book: 1, lesson: 'alphabet', num: '11',
      mode: 'alphabet', category: 'consonant', word: 'h', zh: 'h',
      audio: 'https://storage.googleapis.com/pw_26/audio/26_alphabet_11_h.mp3',
      group: 'velar_uvular', distractors: ['q', 'k', 's'],
    },
    {
      id: 'b1_alpha_12', dialect: '南排灣', book: 1, lesson: 'alphabet', num: '12',
      mode: 'alphabet', category: 'consonant', word: 'k', zh: 'k',
      audio: 'https://storage.googleapis.com/pw_26/audio/26_alphabet_12_k.mp3',
      group: 'velar_uvular', distractors: ['q', 'g', 't'],
    },
    {
      id: 'b1_alpha_13', dialect: '南排灣', book: 1, lesson: 'alphabet', num: '13',
      mode: 'alphabet', category: 'consonant', word: 'l', zh: 'l',
      audio: 'https://storage.googleapis.com/pw_26/audio/26_alphabet_13_l.mp3',
      group: 'lateral_l', distractors: ['lj', 'r', 'n'],
    },
    {
      id: 'b1_alpha_14', dialect: '南排灣', book: 1, lesson: 'alphabet', num: '14',
      mode: 'alphabet', category: 'consonant', word: 'lj', zh: 'lj',
      audio: 'https://storage.googleapis.com/pw_26/audio/26_alphabet_14_lj.mp3',
      group: 'lateral_l', distractors: ['l', 'r', 'dj'],
    },
    {
      id: 'b1_alpha_15', dialect: '南排灣', book: 1, lesson: 'alphabet', num: '15',
      mode: 'alphabet', category: 'consonant', word: 'm', zh: 'm',
      audio: 'https://storage.googleapis.com/pw_26/audio/26_alphabet_15_m.mp3',
      group: 'nasal', distractors: ['n', 'ng', 'b'],
    },
    {
      id: 'b1_alpha_16', dialect: '南排灣', book: 1, lesson: 'alphabet', num: '16',
      mode: 'alphabet', category: 'consonant', word: 'n', zh: 'n',
      audio: 'https://storage.googleapis.com/pw_26/audio/26_alphabet_16_n.mp3',
      group: 'nasal', distractors: ['ng', 'm', 'l'],
    },
    {
      id: 'b1_alpha_17', dialect: '南排灣', book: 1, lesson: 'alphabet', num: '17',
      mode: 'alphabet', category: 'consonant', word: 'ng', zh: 'ng',
      audio: 'https://storage.googleapis.com/pw_26/audio/26_alphabet_17_ng.mp3',
      group: 'nasal', distractors: ['n', 'g', 'm'],
    },
    {
      id: 'b1_alpha_18', dialect: '南排灣', book: 1, lesson: 'alphabet', num: '18',
      mode: 'alphabet', category: 'consonant', word: 'p', zh: 'p',
      audio: 'https://storage.googleapis.com/pw_26/audio/26_alphabet_18_p.mp3',
      group: 'labial', distractors: ['b', 'v', 't'],
    },
    {
      id: 'b1_alpha_19', dialect: '南排灣', book: 1, lesson: 'alphabet', num: '19',
      mode: 'alphabet', category: 'consonant', word: 'q', zh: 'q',
      audio: 'https://storage.googleapis.com/pw_26/audio/26_alphabet_19_q.mp3',
      group: 'velar_uvular', distractors: ['k', 'g', 'h'],
    },
    {
      id: 'b1_alpha_20', dialect: '南排灣', book: 1, lesson: 'alphabet', num: '20',
      mode: 'alphabet', category: 'consonant', word: 'r', zh: 'r',
      audio: 'https://storage.googleapis.com/pw_26/audio/26_alphabet_20_r.mp3',
      group: 'glide_r', distractors: ['l', 'lj', 'dr'],
    },
    {
      id: 'b1_alpha_21', dialect: '南排灣', book: 1, lesson: 'alphabet', num: '21',
      mode: 'alphabet', category: 'consonant', word: 's', zh: 's',
      audio: 'https://storage.googleapis.com/pw_26/audio/26_alphabet_21_s.mp3',
      group: 'sibilant', distractors: ['c', 'z', 'h'],
    },
    {
      id: 'b1_alpha_22', dialect: '南排灣', book: 1, lesson: 'alphabet', num: '22',
      mode: 'alphabet', category: 'consonant', word: 't', zh: 't',
      audio: 'https://storage.googleapis.com/pw_26/audio/26_alphabet_22_t.mp3',
      group: 'dental_palatal_t', distractors: ['tj', 'd', 'c'],
    },
    {
      id: 'b1_alpha_23', dialect: '南排灣', book: 1, lesson: 'alphabet', num: '23',
      mode: 'alphabet', category: 'consonant', word: 'tj', zh: 'tj',
      audio: 'https://storage.googleapis.com/pw_26/audio/26_alphabet_23_tj.mp3',
      group: 'dental_palatal_t', distractors: ['t', 'dj', 'c'],
    },
    {
      id: 'b1_alpha_24', dialect: '南排灣', book: 1, lesson: 'alphabet', num: '24',
      mode: 'alphabet', category: 'consonant', word: 'v', zh: 'v',
      audio: 'https://storage.googleapis.com/pw_26/audio/26_alphabet_24_v.mp3',
      group: 'labial', distractors: ['b', 'w', 'p'],
    },
    {
      id: 'b1_alpha_25', dialect: '南排灣', book: 1, lesson: 'alphabet', num: '25',
      mode: 'alphabet', category: 'consonant', word: 'w', zh: 'w',
      audio: 'https://storage.googleapis.com/pw_26/audio/26_alphabet_25_w.mp3',
      group: 'labial', distractors: ['v', 'u', 'y'],
    },
    {
      id: 'b1_alpha_26', dialect: '南排灣', book: 1, lesson: 'alphabet', num: '26',
      mode: 'alphabet', category: 'consonant', word: 'y', zh: 'y',
      audio: 'https://storage.googleapis.com/pw_26/audio/26_alphabet_26_y.mp3',
      group: 'glide_r', distractors: ['i', 'w', 'dj'],
    },
    {
      id: 'b1_alpha_27', dialect: '南排灣', book: 1, lesson: 'alphabet', num: '27',
      mode: 'alphabet', category: 'consonant', word: 'z', zh: 'z',
      audio: 'https://storage.googleapis.com/pw_26/audio/26_alphabet_27_z.mp3',
      group: 'sibilant', distractors: ['s', 'c', 'dj'],
    },

    // --- Book 2, Lesson 5 (Time, Place & Motion, 7 items) ---
    {
      id: 'b2_l5_06', dialect: '南排灣', book: 2, lesson: '5', num: '6',
      mode: 'vocab', category: 'time_place', word: 'kemasi', zh: '從',
      audio: 'https://storage.googleapis.com/pw_26/audio/26_sbs_2_5_6_kemasi.mp3',
      group: 'motion_phrase', distractors: ['sema', 'igalju anga', 'kasuga'],
    },
    {
      id: 'b2_l5_08', dialect: '南排灣', book: 2, lesson: '5', num: '8',
      mode: 'vocab', category: 'time_place', word: 'sinvaudjan', zh: '牡丹（地名）',
      audio: 'https://storage.googleapis.com/pw_26/audio/26_sbs_2_5_8_sinvaudjan.mp3',
      group: 'place_name', distractors: ['kasuga', 'sikatjelu', 'nutiyaw'],
    },
    {
      id: 'b2_l5_09', dialect: '南排灣', book: 2, lesson: '5', num: '9',
      mode: 'vocab', category: 'time_place', word: 'nutiyaw', zh: '明天',
      audio: 'https://storage.googleapis.com/pw_26/audio/26_sbs_2_5_9_nu%20tiyaw.mp3',
      group: 'time_word', distractors: ['sikatjelu', 'sema', 'kemasi'],
    },
    {
      id: 'b2_l5_10', dialect: '南排灣', book: 2, lesson: '5', num: '10',
      mode: 'vocab', category: 'time_place', word: 'sikatjelu', zh: '後天',
      audio: 'https://storage.googleapis.com/pw_26/audio/26_sbs_2_5_10_sikatjelu.mp3',
      group: 'time_word', distractors: ['nutiyaw', 'sinvaudjan', 'kemasi'],
    },
    {
      id: 'b2_l5_11', dialect: '南排灣', book: 2, lesson: '5', num: '11',
      mode: 'vocab', category: 'time_place', word: 'kasuga', zh: '春日（地名）',
      audio: 'https://storage.googleapis.com/pw_26/audio/26_sbs_2_5_11_kasuga.mp3',
      group: 'place_name', distractors: ['sinvaudjan', 'kemasi', 'sema'],
    },
    {
      id: 'b2_l5_12', dialect: '南排灣', book: 2, lesson: '5', num: '12',
      mode: 'vocab', category: 'time_place', word: 'igalju anga', zh: '慢走',
      audio: 'https://storage.googleapis.com/pw_26/audio/26_sbs_2_5_12_igalju%20anga.mp3',
      group: 'motion_phrase', distractors: ['kemasi', 'sema', 'nutiyaw'],
    },
    {
      id: 'b2_l5_13', dialect: '南排灣', book: 2, lesson: '5', num: '13',
      mode: 'vocab', category: 'time_place', word: 'sema', zh: '去；往',
      audio: 'https://storage.googleapis.com/pw_26/audio/26_sbs_2_5_13_sema.mp3',
      group: 'motion_phrase', distractors: ['kemasi', 'igalju anga', 'kasuga'],
    },
  ];

  const dialectOverrides = Object.create(null);

  function getActiveDialect() {
    if (global.SheetSync && global.SheetSync.getStudent) {
      return global.SheetSync.getStudent().dialect || '南排灣';
    }
    return '南排灣';
  }

  function setDialectOverride(dialect, list) {
    if (!dialect) return;
    if (Array.isArray(list) && list.length) {
      dialectOverrides[dialect] = list.map(function (it, idx) {
        return {
          id: it.id || ('custom_' + dialect + '_' + idx),
          dialect: dialect,
          book: Number(it.book) || 1,
          lesson: String(it.lesson || '1'),
          num: String(it.num || (idx + 1)),
          mode: it.mode === 'alphabet' ? 'alphabet' : 'vocab',
          category: it.category || 'custom',
          word: String(it.word || '').trim(),
          zh: String(it.zh || '').trim(),
          audio: String(it.audio || '').trim(),
          group: it.group || 'custom',
          distractors: Array.isArray(it.distractors)
            ? it.distractors
            : String(it.distractors || '').split('|').map(function (s) { return s.trim(); }).filter(Boolean),
        };
      }).filter(function (it) { return it.word; });
    } else {
      delete dialectOverrides[dialect];
    }
  }

  function getActiveItems(dialect) {
    const d = dialect || getActiveDialect();
    if (dialectOverrides[d] && dialectOverrides[d].length) {
      return dialectOverrides[d];
    }
    return PAIWAN_ITEMS;
  }

  const byWord = Object.create(null);
  const byId = Object.create(null);
  for (let i = 0; i < PAIWAN_ITEMS.length; i++) {
    const it = PAIWAN_ITEMS[i];
    byWord[it.word] = it;
    byId[it.id] = it;
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = a[i];
      a[i] = a[j];
      a[j] = tmp;
    }
    return a;
  }

  function getItems(filter) {
    const source = getActiveItems(filter && filter.dialect);
    if (!filter) return source.slice();
    return source.filter(function (it) {
      if (filter.book != null && it.book !== filter.book) return false;
      if (filter.lesson != null && it.lesson !== String(filter.lesson)) return false;
      if (filter.mode != null && it.mode !== filter.mode) return false;
      if (filter.category != null && it.category !== filter.category) return false;
      if (filter.group != null && it.group !== filter.group) return false;
      return true;
    });
  }

  // Build a multiple-choice question with confusable distractors.
  function buildQuestion(itemOrWordOrId, choiceCount) {
    const count = choiceCount || 3;
    const active = getActiveItems();
    const activeByWord = Object.create(null);
    for (let i = 0; i < active.length; i++) activeByWord[active[i].word] = active[i];

    const target = typeof itemOrWordOrId === 'string'
      ? (byId[itemOrWordOrId] || activeByWord[itemOrWordOrId] || byWord[itemOrWordOrId])
      : itemOrWordOrId;
    if (!target) return null;

    const picked = [target];
    const seen = Object.create(null);
    seen[target.word] = true;

    const poolWords = shuffle(target.distractors || []);
    for (let i = 0; i < poolWords.length && picked.length < count; i++) {
      const w = poolWords[i];
      const cand = activeByWord[w] || byWord[w] || { word: w, zh: w, mode: target.mode };
      if (cand && !seen[cand.word]) {
        seen[cand.word] = true;
        picked.push(cand);
      }
    }

    if (picked.length < count) {
      const fallback = shuffle(getItems({ mode: target.mode }));
      for (let i = 0; i < fallback.length && picked.length < count; i++) {
        if (!seen[fallback[i].word]) {
          seen[fallback[i].word] = true;
          picked.push(fallback[i]);
        }
      }
    }

    if (picked.length < count) {
      const anyPool = shuffle(active);
      for (let i = 0; i < anyPool.length && picked.length < count; i++) {
        if (!seen[anyPool[i].word]) {
          seen[anyPool[i].word] = true;
          picked.push(anyPool[i]);
        }
      }
    }

    return {
      target: target,
      choices: shuffle(picked),
    };
  }

  // Progressive curriculum mapping for Levels 1-5.
  function getPickupPool(levelNum) {
    const d = getActiveDialect();
    if (dialectOverrides[d] && dialectOverrides[d].length) {
      const vocabs = dialectOverrides[d].filter(function (it) { return it.mode !== 'alphabet'; });
      if (vocabs.length) return vocabs;
      return dialectOverrides[d];
    }
    switch (levelNum) {
      case 1:
        return PAIWAN_ITEMS.filter(function (it) {
          return it.book === 5 && ['qalu', 'basu', 'utubai', 'kisia'].indexOf(it.word) !== -1;
        });
      case 2:
        return PAIWAN_ITEMS.filter(function (it) {
          return it.book === 5 && ['zidingsia', 'turakku', 'haiya', 'giusia', 'hikuki', 'purupira', 'gungkang'].indexOf(it.word) !== -1;
        });
      case 3:
        return getItems({ book: 5, lesson: '5' });
      case 4:
        return PAIWAN_ITEMS.filter(function (it) {
          return it.book === 2 || ['kisia', 'gungkang', 'hikuki', 'purupira'].indexOf(it.word) !== -1;
        });
      case 5:
      default:
        return PAIWAN_ITEMS.filter(function (it) { return it.mode === 'vocab'; });
    }
  }

  function getGatePool(levelNum) {
    const d = getActiveDialect();
    if (dialectOverrides[d] && dialectOverrides[d].length) {
      const alphas = dialectOverrides[d].filter(function (it) { return it.mode === 'alphabet'; });
      if (alphas.length) return alphas;
      return dialectOverrides[d];
    }
    switch (levelNum) {
      case 1:
        return PAIWAN_ITEMS.filter(function (it) {
          return it.mode === 'alphabet' && ['a', 'e', 'i', 'u', 'b', 'p', 'm', 'n'].indexOf(it.word) !== -1;
        });
      case 2:
        return PAIWAN_ITEMS.filter(function (it) {
          return it.mode === 'alphabet' && ['d', 'dj', 'dr', 't', 'tj', 'l', 'lj', 'q', 'k', 'n', 'ng'].indexOf(it.word) !== -1;
        });
      case 3:
        return PAIWAN_ITEMS.filter(function (it) {
          return it.mode === 'alphabet' && ['d', 'dj', 'dr', 't', 'tj', 'l', 'lj', 'q', 'k', 'n', 'ng', 'c', 's', 'z', 'r', 'h', 'g'].indexOf(it.word) !== -1;
        });
      case 4:
      case 5:
      default:
        return getItems({ mode: 'alphabet' });
    }
  }

  function getChoiceCount(levelNum) {
    if (levelNum <= 1) return 2;
    if (levelNum <= 3) return 3;
    return 4;
  }

  function getLevelPool(levelNum) {
    return getGatePool(levelNum);
  }

  global.PAIWAN_DATA = {
    items: PAIWAN_ITEMS,
    groups: PAIWAN_CONFUSABLE_GROUPS,
    byWord: byWord,
    byId: byId,
    getItems: getItems,
    getActiveItems: getActiveItems,
    setDialectOverride: setDialectOverride,
    buildQuestion: buildQuestion,
    getLevelPool: getLevelPool,
    getPickupPool: getPickupPool,
    getGatePool: getGatePool,
    getChoiceCount: getChoiceCount,
  };
})(typeof window !== 'undefined' ? window : globalThis);
