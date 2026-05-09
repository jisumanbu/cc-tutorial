/* quiz.js — Round 9 Phase E B6b · Chapter quiz engine
 *
 * 18 题 quiz(9 章 × 2)— retrieval + evaluate / analyze / metacognitive 双层
 * 数据源:quiz-data.json(73KB,fixer-B6a 出题)
 * 评分:每题 0 / 1 / 2 分;total = 36
 * 持久化:cc.quiz.<chapter>.<qid> = { attempts, lastScore, lastAt, lastChoice }
 *        cc.quiz.<chapter>.attempted = '1'(用于 mark-read 旁的小标)
 *
 * 协调:
 *   - 不 gate mark-read(critique-pedagogist 警示:平行 ritual)
 *   - quiz 显示在 mark-read button 之前(同 chap-foot scope)
 *   - 多 tab 同步:storage event + cc:quiz-changed CustomEvent
 *
 * 兼容:
 *   - i18n 跟随 html[data-lang]({zh, en} 字典 by v2-terminal.js applyLang)
 *   - 难度层:beginner 仅显 retrieval(1 题/章);intermediate / advanced 显两题
 *     由 <aside data-level-only="..."> 控制,quiz.js 内部按当前 level 选题
 *   - cc:lang-changed event 触发已渲染题目的文本重绘
 */
(function () {
  'use strict';

  // ── 命名空间常量 ─────────────────────────────────────
  const KEY_NS = 'cc.quiz';
  const FETCH_URL = 'quiz-data.json';
  const QID_TYPES = ['single-choice', 'evaluate-pair', 'analyze-rubric', 'metacognitive'];

  // ── 全局状态(模块作用域,所有章 quiz 共享 cache)──────
  let DATA = null; // 整个 quiz-data.json
  let dataPromise = null;
  const inited = new WeakSet(); // container 标记,防 double-init

  // ── i18n helper(读 html[data-lang] + STR,fallback 到内置文案)─
  function getLang() {
    const a = document.documentElement.getAttribute('data-lang');
    return a === 'en' ? 'en' : 'zh';
  }
  // 内置 fallback 文案(若 STR key 漏)— 与 v2-terminal.js STR 风格一致
  const FALLBACK = {
    'quiz-h':            { zh: '章末小测 · 2 题',    en: 'Chapter quiz · 2 questions' },
    'quiz-h-1':          { zh: '章末小测 · 1 题',    en: 'Chapter quiz · 1 question' },
    'quiz-submit':       { zh: '提交',                en: 'Submit' },
    'quiz-retry':        { zh: '再答一次',            en: 'Try again' },
    'quiz-correct':      { zh: '✓ 答对了 · {n}/{m}', en: 'Correct · {n}/{m}' },
    'quiz-partial':      { zh: '△ 部分正确 · {n}/{m} · 看下解释', en: 'Partial · {n}/{m} · see explain' },
    'quiz-wrong':        { zh: '✗ 没对 · {n}/{m} · 看下解释', en: 'Wrong · {n}/{m} · see explain' },
    'quiz-attempted':    { zh: '✓ quiz 已尝试',      en: '✓ quiz attempted' },
    'quiz-rubric':       { zh: '评分要素',            en: 'Rubric' },
    'quiz-explain':      { zh: '解释',                en: 'Explain' },
    'quiz-hint':         { zh: '回顾提示',            en: 'Review hint' },
    'quiz-context':      { zh: '场景',                en: 'Context' },
    'quiz-q-aria':       { zh: '题',                  en: 'Question' },
    'quiz-loading':      { zh: '加载题目中…',         en: 'Loading questions…' },
    'quiz-error':        { zh: '题目加载失败 · 请刷新重试', en: 'Failed to load questions · refresh to retry' },
  };
  function t(key) {
    const STR = (window.__QUIZ_STR_BRIDGE__ && window.__QUIZ_STR_BRIDGE__[key]) || null;
    const lang = getLang();
    if (STR && STR[lang]) return STR[lang];
    return (FALLBACK[key] && FALLBACK[key][lang]) || key;
  }

  // ── 数据加载(惰性,只 fetch 一次)─────────────────────
  async function loadQuizData() {
    if (DATA) return DATA;
    if (dataPromise) return dataPromise;
    dataPromise = fetch(FETCH_URL, { cache: 'force-cache' })
      .then(r => {
        if (!r.ok) throw new Error('fetch quiz-data.json: ' + r.status);
        return r.json();
      })
      .then(j => { DATA = j; return j; })
      .catch(err => { dataPromise = null; throw err; });
    return dataPromise;
  }

  function questionsForChapter(chapterId) {
    if (!DATA || !Array.isArray(DATA.questions)) return [];
    return DATA.questions.filter(q => q.chapter === chapterId);
  }

  // ── 难度层 → 应显题数(对齐 quiz-rubric §7)─────────────
  function getLevel() {
    const a = document.documentElement.getAttribute('data-level');
    if (a === 'intermediate' || a === 'advanced') return a;
    return 'beginner';
  }
  function questionsForLevel(allQs, level) {
    // beginner = 仅 retrieval;intermediate / advanced = retrieval + evaluate/analyze/metacog
    if (level === 'beginner') return allQs.filter(q => q.tier === 'retrieval');
    return allQs;
  }

  // ── localStorage 工具 ─────────────────────────────────
  function readQ(chapter, qid) {
    try {
      const raw = localStorage.getItem(`${KEY_NS}.${chapter}.${qid}`);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch (_) { return null; }
  }
  function writeQ(chapter, qid, payload) {
    try {
      localStorage.setItem(`${KEY_NS}.${chapter}.${qid}`, JSON.stringify(payload));
      // 章级 attempted 标(任意一题答过)
      localStorage.setItem(`${KEY_NS}.${chapter}.attempted`, '1');
    } catch (_) {}
    try {
      document.dispatchEvent(new CustomEvent('cc:quiz-changed', {
        detail: { chapter, qid, payload },
      }));
    } catch (_) {}
  }
  function chapterAttempted(chapter) {
    try {
      return localStorage.getItem(`${KEY_NS}.${chapter}.attempted`) === '1';
    } catch (_) { return false; }
  }

  // ── DOM 渲染 helpers ──────────────────────────────────
  function el(tag, attrs, children) {
    const e = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(k => {
        if (k === 'class') e.className = attrs[k];
        else if (k === 'html') e.innerHTML = attrs[k];
        else if (k === 'text') e.textContent = attrs[k];
        else if (k.startsWith('data-')) e.setAttribute(k, attrs[k]);
        else if (k === 'aria') {
          Object.keys(attrs.aria).forEach(ak =>
            e.setAttribute('aria-' + ak, attrs.aria[ak]));
        } else if (k === 'role') e.setAttribute('role', attrs[k]);
        else e[k] = attrs[k];
      });
    }
    if (children) (Array.isArray(children) ? children : [children]).forEach(c => {
      if (c == null) return;
      e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    });
    return e;
  }

  function bilingual(o) {
    if (!o) return '';
    const lang = getLang();
    return o[lang] || o.zh || o.en || '';
  }

  // ── 渲染单题(dispatcher by type)─────────────────────
  function renderQuestion(q, chapter, idx) {
    const lang = getLang();
    const qWrap = el('div', {
      class: 'quiz-q',
      'data-qid': q.id,
      'data-tier': q.tier,
      'data-type': q.type,
      role: 'group',
      aria: { labelledby: `quiz-${q.id}-stem` },
    });

    // 题号 + tier 徽章
    const tierLabel = {
      retrieval: { zh: '记忆', en: 'recall' },
      evaluate: { zh: '评估', en: 'evaluate' },
      analyze: { zh: '分析', en: 'analyze' },
      metacognitive: { zh: '元认知', en: 'metacog' },
    }[q.tier] || { zh: q.tier, en: q.tier };
    qWrap.appendChild(el('div', { class: 'quiz-q-head' }, [
      el('span', { class: 'quiz-q-num', text: `Q${idx + 1}` }),
      el('span', { class: 'quiz-q-tier', text: tierLabel[lang], 'data-tier': q.tier }),
    ]));

    // 题干
    const stem = el('div', {
      class: 'quiz-q-stem',
      id: `quiz-${q.id}-stem`,
      html: bilingual(q.question),
    });
    qWrap.appendChild(stem);

    // 上下文段(若有)— evaluate-pair / analyze-rubric / metacog 通常带
    if (q.context) {
      qWrap.appendChild(el('div', { class: 'quiz-q-context' }, [
        el('span', { class: 'quiz-q-context-lbl', text: t('quiz-context') + ': ' }),
        el('span', { html: bilingual(q.context) }),
      ]));
    }

    // rubric_inline(evaluate-pair / analyze-rubric)
    if (Array.isArray(q.rubric_inline) && q.rubric_inline.length) {
      const ruWrap = el('ul', { class: 'quiz-q-rubric', aria: { label: t('quiz-rubric') } });
      q.rubric_inline.forEach(r => ruWrap.appendChild(el('li', { html: bilingual(r) })));
      qWrap.appendChild(el('div', { class: 'quiz-q-rubric-wrap' }, [
        el('div', { class: 'quiz-q-rubric-lbl', text: t('quiz-rubric') }),
        ruWrap,
      ]));
    }

    // 选项(单选 / evaluate-pair / analyze-rubric / metacognitive 都用 radiogroup)
    const groupId = `quiz-${q.id}-opts`;
    const opts = el('div', {
      class: 'quiz-options',
      role: 'radiogroup',
      id: groupId,
      aria: { labelledby: `quiz-${q.id}-stem` },
    });

    q.options.forEach((opt, i) => {
      const optId = `quiz-${q.id}-opt-${i}`;
      const label = el('label', {
        class: 'quiz-option',
        'data-idx': String(i),
      });
      const input = el('input', {
        type: 'radio',
        name: `quiz-${q.id}`,
        value: String(i),
        id: optId,
        class: 'quiz-option-input',
      });
      input.setAttribute('aria-describedby', `quiz-${q.id}-opt-${i}-explain`);
      label.appendChild(input);
      label.appendChild(el('span', {
        class: 'quiz-option-text',
        html: bilingual(opt),
      }));
      // 解释段(初始 hidden)
      const explainBox = el('div', {
        class: 'quiz-explain',
        id: `quiz-${q.id}-opt-${i}-explain`,
        hidden: true,
        aria: { live: 'polite' },
      }, [
        el('div', { class: 'quiz-explain-body', html: bilingual(opt.explain) }),
      ]);
      label.appendChild(explainBox);
      opts.appendChild(label);
    });
    qWrap.appendChild(opts);

    // fallback hint(初始隐藏,提交后若得分 < max 显示)
    if (q.fallback_hint) {
      const hint = el('div', {
        class: 'quiz-hint',
        hidden: true,
        aria: { live: 'polite' },
      }, [
        el('span', { class: 'quiz-hint-lbl', text: t('quiz-hint') + ': ' }),
        el('span', { html: bilingual(q.fallback_hint) }),
      ]);
      qWrap.appendChild(hint);
    }

    // 单题反馈条(submit 后填)
    qWrap.appendChild(el('div', { class: 'quiz-q-feedback', hidden: true, aria: { live: 'polite' } }));

    // 恢复历史答题状态
    const prev = readQ(chapter, q.id);
    if (prev && typeof prev.lastChoice === 'number') {
      const radio = qWrap.querySelector(`input[value="${prev.lastChoice}"]`);
      if (radio) {
        radio.checked = true;
        // 答过的题:展示反馈 + 解释 + hint(若分数 < 2)
        applyQuestionFeedback(qWrap, q, prev.lastChoice);
      }
    }

    return qWrap;
  }

  // ── 单题打分 + 反馈 UI ────────────────────────────────
  function gradeAnswer(q, choiceIdx) {
    const max = 2;
    const opt = q.options[choiceIdx];
    if (!opt) return { score: 0, max, correct: false };
    const score = typeof opt.score === 'number' ? opt.score : (opt.correct ? 2 : 0);
    return {
      score,
      max,
      correct: !!opt.correct,
      partial: score > 0 && score < max,
      explain: opt.explain || null,
    };
  }

  function applyQuestionFeedback(qWrap, q, choiceIdx) {
    const result = gradeAnswer(q, choiceIdx);
    // 高亮所选选项 + 标记正确/错误
    qWrap.querySelectorAll('.quiz-option').forEach(lbl => {
      lbl.classList.remove('is-selected', 'is-correct', 'is-wrong', 'is-partial');
      const explain = lbl.querySelector('.quiz-explain');
      if (explain) explain.hidden = true;
    });
    qWrap.querySelectorAll('.quiz-option-input').forEach((inp, i) => {
      const lbl = inp.closest('.quiz-option');
      if (!lbl) return;
      // 提交后所有选项的 explain 都展开,让用户对比
      const explain = lbl.querySelector('.quiz-explain');
      if (explain) explain.hidden = false;
      if (i === choiceIdx) {
        lbl.classList.add('is-selected');
        if (result.correct) lbl.classList.add('is-correct');
        else if (result.partial) lbl.classList.add('is-partial');
        else lbl.classList.add('is-wrong');
      } else if (q.options[i] && q.options[i].correct) {
        lbl.classList.add('is-correct');
      }
    });
    // 反馈条
    const fb = qWrap.querySelector('.quiz-q-feedback');
    if (fb) {
      fb.hidden = false;
      let label;
      if (result.correct) label = t('quiz-correct');
      else if (result.partial) label = t('quiz-partial');
      else label = t('quiz-wrong');
      label = label.replace('{n}', String(result.score)).replace('{m}', String(result.max));
      fb.textContent = label;
      fb.dataset.kind = result.correct ? 'correct' : (result.partial ? 'partial' : 'wrong');
    }
    // hint(分数 < max 时显)
    const hint = qWrap.querySelector('.quiz-hint');
    if (hint) hint.hidden = result.score >= result.max;
    return result;
  }

  // ── 全章 quiz init ────────────────────────────────────
  async function initOne(container) {
    if (!container || inited.has(container)) return;
    inited.add(container);
    const chapter = container.dataset.chapter;
    if (!chapter) return;

    // 标题(若 markup 里没有 quiz-h slot,补一个)
    const headEl = container.querySelector('.chap-quiz-head');
    if (headEl && !headEl.dataset.qWired) {
      headEl.dataset.qWired = '1';
    }

    const slot = container.querySelector('.quiz-questions');
    const submit = container.querySelector('.quiz-submit');
    const feedback = container.querySelector('.quiz-feedback');
    if (!slot || !submit || !feedback) return;

    // 加载中态
    slot.innerHTML = `<div class="quiz-loading">${t('quiz-loading')}</div>`;
    let data;
    try {
      data = await loadQuizData();
    } catch (err) {
      slot.innerHTML = `<div class="quiz-error">${t('quiz-error')}</div>`;
      return;
    }
    if (!data || !Array.isArray(data.questions)) {
      slot.innerHTML = `<div class="quiz-error">${t('quiz-error')}</div>`;
      return;
    }

    // 选题 — 难度层 filter
    let allQs = questionsForChapter(chapter);
    let qs = questionsForLevel(allQs, getLevel());
    if (!qs.length) {
      slot.innerHTML = '';
      return;
    }

    // 渲染
    slot.innerHTML = '';
    qs.forEach((q, i) => slot.appendChild(renderQuestion(q, chapter, i)));

    // 标题文案根据题数
    const headTextEl = container.querySelector('.chap-quiz-head h4');
    if (headTextEl) {
      const key = qs.length === 1 ? 'quiz-h-1' : 'quiz-h';
      headTextEl.dataset.i18n = key;
      headTextEl.textContent = t(key);
    }

    // submit 启用规则:每题至少选一个
    function checkAllAnswered() {
      const allOk = qs.every(q => slot.querySelector(`input[name="quiz-${q.id}"]:checked`));
      submit.disabled = !allOk;
    }
    slot.addEventListener('change', e => {
      if (e.target && e.target.matches('.quiz-option-input')) checkAllAnswered();
    });
    checkAllAnswered();

    // submit 行为
    submit.addEventListener('click', () => {
      let total = 0;
      let totalMax = 0;
      let allCorrect = true;
      qs.forEach(q => {
        const qWrap = slot.querySelector(`.quiz-q[data-qid="${q.id}"]`);
        if (!qWrap) return;
        const checked = qWrap.querySelector('.quiz-option-input:checked');
        if (!checked) return;
        const choiceIdx = parseInt(checked.value, 10);
        const result = applyQuestionFeedback(qWrap, q, choiceIdx);
        total += result.score;
        totalMax += result.max;
        if (!result.correct) allCorrect = false;
        // 持久化
        const prev = readQ(chapter, q.id) || { attempts: 0 };
        writeQ(chapter, q.id, {
          attempts: (prev.attempts || 0) + 1,
          lastScore: result.score,
          lastMax: result.max,
          lastAt: Date.now(),
          lastChoice: choiceIdx,
          lastCorrect: result.correct,
        });
      });
      // 章级反馈
      feedback.hidden = false;
      const lang = getLang();
      let kind, msg;
      if (allCorrect) {
        kind = 'correct';
        msg = lang === 'en'
          ? `Nice — ${total}/${totalMax}. You've got this chapter.`
          : `不错 — ${total}/${totalMax} 分。这章你掌握了。`;
      } else if (total >= Math.ceil(totalMax * 0.6)) {
        kind = 'partial';
        msg = lang === 'en'
          ? `${total}/${totalMax}. Half there — read the explanations + hints below, then re-pick.`
          : `${total}/${totalMax} 分。差一点 — 看下面解释 + 提示,再选一次。`;
      } else {
        kind = 'wrong';
        msg = lang === 'en'
          ? `${total}/${totalMax}. Worth re-reading this chapter — hints below point at the exact paragraph.`
          : `${total}/${totalMax} 分。建议回头读这一章 — 下面提示指向具体段落。`;
      }
      feedback.textContent = msg;
      feedback.dataset.kind = kind;
      // submit -> retry
      submit.textContent = t('quiz-retry');
      submit.dataset.mode = 'retry';
    });

    // 已答题 retry 标
    if (qs.every(q => readQ(chapter, q.id))) {
      submit.textContent = t('quiz-retry');
      submit.dataset.mode = 'retry';
    }
  }

  function initAll() {
    document.querySelectorAll('.chap-quiz').forEach(initOne);
    refreshAttemptedMarks();
  }

  // ── mark-read 旁的 "✓ quiz 已尝试" 小标 ───────────────
  function refreshAttemptedMarks() {
    document.querySelectorAll('[data-mark-read]').forEach(btn => {
      const chapter = btn.dataset.markRead;
      let mark = btn.parentNode && btn.parentNode.querySelector(`.quiz-attempted-mark[data-chapter="${chapter}"]`);
      const attempted = chapterAttempted(chapter);
      if (attempted && !mark) {
        mark = el('span', {
          class: 'quiz-attempted-mark',
          'data-chapter': chapter,
          text: t('quiz-attempted'),
        });
        btn.insertAdjacentElement('afterend', mark);
      } else if (mark) {
        mark.textContent = t('quiz-attempted');
        mark.hidden = !attempted;
      }
    });
  }

  // ── 重渲染当前已渲染的 quiz(切语言 / 切难度时调用)──
  function rerender() {
    document.querySelectorAll('.chap-quiz').forEach(c => {
      // wipe inited 标,清 slot,再 init
      inited.delete(c);
      const slot = c.querySelector('.quiz-questions');
      if (slot) slot.innerHTML = '';
      const submit = c.querySelector('.quiz-submit');
      if (submit) {
        submit.disabled = true;
        submit.dataset.mode = '';
        submit.textContent = t('quiz-submit');
      }
      const fb = c.querySelector('.quiz-feedback');
      if (fb) { fb.hidden = true; fb.textContent = ''; }
      initOne(c);
    });
    refreshAttemptedMarks();
  }

  // ── i18n / level 同步事件 ─────────────────────────────
  window.addEventListener('cc:lang-changed', rerender);
  // 难度切换:监听 documentElement data-level 属性变化
  try {
    const mo = new MutationObserver(muts => {
      for (const m of muts) {
        if (m.attributeName === 'data-level') { rerender(); break; }
      }
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-level', 'data-lang'] });
  } catch (_) {}

  // cross-tab storage 同步(参考 mark-read 模式)
  window.addEventListener('storage', e => {
    if (!e.key || !e.key.startsWith(KEY_NS + '.')) return;
    refreshAttemptedMarks();
    // 若该题有 wrap,重应用反馈(用户在另一 tab 答了同一题)
    const m = e.key.match(/^cc\.quiz\.([^.]+)\.(.+)$/);
    if (!m) return;
    const chapter = m[1];
    const qid = m[2];
    if (qid === 'attempted') return;
    const wrap = document.querySelector(`.chap-quiz[data-chapter="${chapter}"] .quiz-q[data-qid="${qid}"]`);
    if (!wrap) return;
    const payload = readQ(chapter, qid);
    if (payload && typeof payload.lastChoice === 'number') {
      const radio = wrap.querySelector(`input[value="${payload.lastChoice}"]`);
      if (radio) radio.checked = true;
      // 找到该 q 数据
      const q = (DATA && DATA.questions || []).find(x => x.id === qid);
      if (q) applyQuestionFeedback(wrap, q, payload.lastChoice);
    }
  });
  document.addEventListener('cc:quiz-changed', refreshAttemptedMarks);

  // ── 启动 ──────────────────────────────────────────────
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
  } else {
    initAll();
  }

  // 测试 / debug hook(window 暴露,方便 devtools 手动重渲染)
  window.__quiz__ = { initAll, rerender, refreshAttemptedMarks, loadQuizData };
})();
