(() => {
    'use strict';
    const ST = window.Stories, CS = window.Consequences, CINE = window.Cinematics;
    const D = window.Data, E = window.Engine, app = document.querySelector('#app'), nav = document.querySelector('#nav'), status = document.querySelector('#live');
    const icons = { shield: '<path d="M12 2l8 3v6c0 5-3 8-8 11-5-3-8-6-8-11V5z"/><path d="m8 12 3 3 5-6"/>', map: '<path d="m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2zm6-2v16m6-14v16"/>', award: '<circle cx="12" cy="8" r="5"/><path d="m9 13-2 9 5-3 5 3-2-9"/>', book: '<path d="M12 5v16M12 5C8 2 4 3 2 4v16c4-2 7-1 10 1 3-2 6-3 10-1V4c-3-1-6-2-10 1z"/>', user: '<circle cx="12" cy="8" r="4"/><path d="M4 22v-2a8 8 0 0 1 16 0v2"/>', lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>', phone: '<path d="M4 3h5l2 6-3 2a14 14 0 0 0 5 5l2-3 6 2v5c0 2-5 2-8 0A22 22 0 0 1 4 11C2 8 2 3 4 3z"/>', message: '<path d="M3 4h18v13H9l-6 4z"/><path d="M7 9h10m-10 4h6"/>', check: '<path d="m4 12 5 5L20 6"/>', arrow: '<path d="m9 5 7 7-7 7"/>', star: '<path d="m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z"/>', search: '<circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>', volume: '<path d="M3 9h4l5-4v14l-5-4H3zM16 8c2 2 2 6 0 8m3-11c4 4 4 10 0 14"/>', family: '<circle cx="8" cy="7" r="3"/><path d="M1 21v-2a7 7 0 0 1 14 0v2m2-17a3 3 0 0 1 0 6m0 4a6 6 0 0 1 6 6"/>', file: '<path d="M5 2h10l5 5v15H5zM15 2v6h5M8 13h9m-9 4h9"/>', game: '<rect x="2" y="7" width="20" height="12" rx="5"/><path d="M5 13h6m-3-3v6m7-3h1m3-2h1"/>', settings: '<path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="3" fill="white"/><circle cx="15" cy="17" r="3" fill="white"/>' };
    const ic = (n) => `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[n] || icons.shield}</svg>`;
    const art = () => `<svg class="hero-mark" viewBox="0 0 150 150" role="img" aria-label="Huy hiệu lá chắn có dấu kiểm"><circle cx="75" cy="75" r="68" fill="#00539C" opacity=".45"/><circle cx="75" cy="75" r="56" fill="#E3EEFA"/><path d="M75 20 119 38v38c0 24-17 41-44 55-27-14-44-31-44-55V38z" fill="#00539C" stroke="#fff" stroke-width="5"/><path d="M75 37 105 49v25c0 18-10 31-30 42-20-11-30-24-30-42V49z" fill="#1748AF"/><path d="m54 74 15 15 29-31" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="m122 12 4 8 9 1-6 6 1 9-8-4-8 4 1-9-6-6 9-1z" fill="#F59E0B"/></svg>`;
    const esc = (x) => String(x ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const btn = (action, label, cl = '', attrs = '') => `<button type="button" class="btn ${cl}" data-action="${action}" ${attrs}>${label}</button>`;
    const back = (to = 'world3d') => `<button type="button" class="back" data-action="${to}">← Quay lại</button>`;
    const source = (ids) => `<div class="source"><details><summary>Nguồn kiến thức (${new Set(ids).size})</summary><ul>${[...new Set(ids)].map(id => { const x = D.sources[id]; return x ? `<li><strong>${esc(x.org)}</strong><br><a href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">${esc(x.title)}</a><br><span class="small">${esc(x.published || 'Không ghi ngày trong bản đối chiếu')} · ${esc(x.scope)}</span></li>` : '' }).join('')}</ul><p class="small">Đối chiếu tài liệu công khai 25/11/2026. Nội dung minh họa đã biên tập, chưa có phê duyệt chuyên môn của đơn vị triển khai.</p></details></div>`;
    let storageError = false; let S = E.fresh(); S.save = true; try { localStorage.removeItem('lcs_game_nosave'); const saved = JSON.parse(localStorage.getItem(E.KEY) || 'null'); if (E.validState(D, saved)) { S = { ...saved, save: true }; } else if (saved) storageError = true; } catch { storageError = true; }
    const p = () => S, m = () => p().draft && E.getMission(D, p().draft.id); let screen = 'world3d', selection = [], choice = null, error = '', qOrder = [], activityOrder = [], finalAnswers = [], finalIndex = 0, finalOrder = [], certName = 'Người học', busy = false, onlineMode = false, issued = null, toastTimer; const integrated = (location.protocol === 'http:' || location.protocol === 'https:') && location.pathname.endsWith('/game.html');
    let SYNC = 'device', gameTimer = 0; const GAME_API = '/api/lcs/game/progress';
    const gameScore = st => (st.completed.length * 1000) + st.xp;
    const gameWire = () => { const c = JSON.parse(JSON.stringify(S)); c.events = c.events.slice(-50); return c; };
    function saveLocal() { try { localStorage.setItem(E.KEY, JSON.stringify({ ...S, save: true })); storageError = false; } catch { storageError = true; } }
    function toDevice() { if (SYNC !== 'account') return; SYNC = 'device'; S.save = true; try { localStorage.removeItem('lcs_game_nosave') } catch { } saveLocal(); if (screen === 'profile' || screen === 'paths') render(); }
    function flushGame(keep) { clearTimeout(gameTimer); gameTimer = 0; if (SYNC !== 'account') return; fetch(GAME_API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, credentials: 'same-origin', keepalive: !!keep, body: JSON.stringify({ state: gameWire() }) }).then(r => { if (!r.ok) toDevice() }).catch(() => { if (!keep) toDevice() }); }
    function save() { if (SYNC === 'account') { clearTimeout(gameTimer); gameTimer = setTimeout(flushGame, 600); return; } saveLocal(); }
    function syncGame() {
        if (!integrated) return; fetch(GAME_API, { cache: 'no-store', credentials: 'same-origin' }).then(r => r.status === 200 ? r.json() : null).then(j => {
            if (!j) return; const remote = j.state && E.validState(D, j.state) ? j.state : null, hasLocal = gameScore(S) > 0; SYNC = 'account';
            if (remote && screen === 'world3d' && (!hasLocal || gameScore(remote) >= gameScore(S))) { S = remote; S.save = true; } else if (hasLocal || !remote) flushGame();
            try { localStorage.removeItem(E.KEY); localStorage.removeItem('lcs_game_nosave') } catch { } render();
        }).catch(() => { });
    }
    window.addEventListener('pagehide', () => { if (gameTimer) flushGame(true) });
    function notify(t) { status.textContent = t; const e = document.querySelector('#toast'); e.textContent = t; e.hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(() => e.hidden = true, 2600); }
    function go(x) { cutStop(); screen = x; selection = []; choice = null; error = ''; qOrder = []; activityOrder = []; save(); render(); window.scrollTo({ top: 0, behavior: 'instant' }); app.focus({ preventScroll: true }); }
    function progress(val, max) { return `<div class="progress" role="progressbar" aria-valuenow="${Math.min(val, max)}" aria-valuemax="${max}" aria-valuemin="0" aria-label="Tiến độ"><div style="width:${Math.min(100, val / max * 100)}%"></div></div>`; }
    function shuffle(a) { let b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[b[i], b[j]] = [b[j], b[i]] } return b; }
    function optList(opts, selected, act = 'select', mode = 'single') { const tip = mode === 'order' ? '<p class="opt-tip">Chạm lần lượt theo thứ tự: thẻ chạm đầu tiên là bước 1. Chạm lại để bỏ.</p>' : mode === 'check' ? '<p class="opt-tip">Chọn tất cả ý đúng. Chạm lại để bỏ chọn.</p>' : ''; return `${tip}<div class="stack">${opts.map((x, i) => { const on = selected.includes(x.id), n = selected.indexOf(x.id) + 1; const mark = mode === 'order' ? `<span class="letter num${on ? '' : ' empty'}" aria-hidden="true">${on ? n : ''}</span>` : mode === 'check' ? `<span class="letter box${on ? '' : ' empty'}" aria-hidden="true">${on ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>' : ''}</span>` : `<span class="letter">${String.fromCharCode(65 + i)}</span>`; const lab = mode === 'order' ? (on ? `Bước ${n}: ` : 'Chưa xếp: ') : mode === 'check' ? (on ? 'Đã chọn: ' : 'Chưa chọn: ') : ''; return `<button type="button" class="choice ${mode !== 'single' ? 'm-' + mode : ''} ${on ? 'selected' : ''}" data-action="${act}" data-id="${esc(x.id)}" aria-pressed="${on}"${lab ? ` aria-label="${esc(lab + x.text)}"` : ''}>${mark}<span>${esc(x.text)}</span></button>`; }).join('')}</div>`; }
    function shieldBar() { return `<div class="mini" aria-label="${p().shield} trên 3 khiên">${[0, 1, 2].map(i => `<span style="color:${i < p().shield ? '#16A34A' : '#9CA3AF'}">${ic('shield')}</span>`).join('')}<span class="small">${p().shield}/3 khiên</span></div>`; }
    let cutTimer = 0, cutAuto = false;
    function cutStop() { clearTimeout(cutTimer); cutTimer = 0; cutAuto = false; }
    function clip() { return CINE.scene(CS, m(), p().draft?.cut); }
    function beginClip(kind, option, selected = []) { cutStop(); p().draft.cut = CINE.make(kind, option, selected); choice = null; selection = []; error = ''; save(); render(); app.scrollTop = 0; }
    function comicIcon(effect) { const code = { safe: 'shield', money: 'wallet', privacy: 'file', lock: 'lock', share: 'message', mismatch: 'search', qr: 'scan', isolate: 'family', pause: 'clock' }[effect] || 'shield'; let path = { wallet: '<rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 9V6l14-3v3M16 11h5v5h-5a2.5 2.5 0 0 1 0-5z"/>', scan: '<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6M8 8h3v3H8zm5 5h3v3h-3z"/>' }[code]; return path ? `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${path}</svg>` : ic(code); }
    function cutView() { let a = p().draft, x = clip(), N = ST[m().id]; if (!x) return ''; let b = x.beats[x.beat], accent = x.good || x.beat === 2 ? 'safe' : x.effect === 'isolate' ? 'serious' : 'warn'; return `<section class="cut-view ${accent}" aria-label="Hoạt cảnh hệ quả"><div class="cut-nav"><button class="back" data-action="world3d">← Về học viện</button><span class="cut-id">Trạm ${D.missions.findIndex(x => x.id === m().id) + 1} · Câu chuyện</span></div><div class="film-header"><span class="film-kicker">HOẠT CẢNH MINH HỌA</span><span class="small">Cảnh ${x.beat + 1}/3</span></div><div class="film-track" aria-label="Cảnh ${x.beat + 1} trên 3">${x.beats.map((_, i) => `<i class="${i <= x.beat ? 'on' : ''}"></i>`).join('')}</div><div class="cut-illustration ${esc(x.effect)}" aria-hidden="true"><span class="comic-symbol">${comicIcon(x.beat === 2 ? 'safe' : x.effect)}</span><span class="comic-caption">${esc(x.beat === 2 ? 'Đã có cách xử lý' : x.tag)}</span></div><h1>${esc(b.title)}</h1><p class="cut-narration" aria-live="polite">${esc(b.text)}</p>${x.beat === 0 ? `<div class="cut-selected"><small>Hành động đã chọn</small><p>${esc(x.chosen)}</p></div>` : x.beat === 1 ? speechCard(N.npc, N.role, x.reaction) : speechCard(x.coachName || N.mentor, x.coachRole || N.mentorRole, x.coachLine || 'Hãy ghi nhớ cách an toàn này. Em vẫn có thể tiếp tục học, không mất tiến độ.')}${x.effect === 'isolate' ? '<p class="small cut-care">Cảnh được giản lược, không mô tả bạo lực. Khi có chuyện khiến em lo lắng, hãy tìm người lớn tin cậy. Em không có lỗi khi bị lừa hoặc đe dọa.</p>' : '<p class="small cut-care">Tình huống minh họa, không có thiệt hại thật.</p>'}<div class="cut-controls">${btn(x.beat < 2 ? 'cut-next' : 'cut-finish', x.beat < 2 ? 'Tiếp tục cảnh →' : a.cut.kind === 'choice' ? 'Cùng xử lý tiếp →' : a.cut.kind === 'practice' ? 'Thực hành có hướng dẫn →' : x.good ? 'Nhận kết quả →' : 'Thực hiện cách an toàn →', 'full')}<div class="cut-subcontrols">${btn('cut-replay', '↶ Xem lại', 'secondary')}${btn('cut-auto', cutAuto ? 'Tạm dừng' : 'Tự chạy cảnh', 'secondary', x.beat === 2 ? 'disabled' : '')}${btn('cut-skip', 'Bỏ qua hoạt ảnh', 'quiet', x.beat === 2 ? 'disabled' : '')}${btn('cut-motion', a.cut.motionOff ? 'Bật chuyển động' : 'Giảm chuyển động', 'quiet')}</div></div>${source(a.cut.kind === 'quiz' ? m().quiz.sources : m().sources)}</section>`; }
    function armCut() { clearTimeout(cutTimer); cutTimer = 0; let a = p().draft; if (screen !== 'mission' || !a?.cut || !cutAuto || a.cut.beat >= 2) { cutAuto = false; return; } cutTimer = setTimeout(() => { if (screen === 'mission' && p().draft === a && a.cut) { CINE.advance(a.cut); if (a.cut.beat >= 2) cutAuto = false; save(); render(); } }, 4800); }
    function guidedView() {
        let a = p().draft, M = m(), N = ST[M.id];
        let practice = a.stage === 'activity' && Number.isInteger(a.practiceGuide);
        let idx = practice ? a.practiceGuide : 0;
        let steps = practice
            ? M.activity.correct.map(id => M.activity.options.find(x => x.id === id))
            : [{ text: M.quiz.explanation }];
        let item = steps[Math.min(idx, steps.length - 1)];
        let guideDone = practice ? idx === steps.length : !!a.quizGuideReady;
        return `<section class="guide-view stack"><div class="story-top"><button class="back" data-action="world3d">← Học viện</button><span class="pill">Học có hướng dẫn</span></div><p class="section-label">Trạm ${D.missions.findIndex(x => x.id === M.id) + 1} · Khắc phục tình huống</p><h1>${practice ? 'Cùng thực hiện từng bước' : 'Áp dụng điều vừa học'}</h1>${speechCard(N.mentor, N.mentorRole, practice ? 'Mình sẽ làm từng hành động an toàn, không cần chọn lại bài trước.' : 'Câu vừa rồi chưa đúng. Mình cùng ghi nhớ và áp dụng cách an toàn; bài đánh giá cuối khóa vẫn là độc lập.')}<div class="guide-action"><span class="section-label">${guideDone ? 'Đã thực hiện' : practice ? `Bước ${idx + 1}/${steps.length}` : 'Hành động cần ghi nhớ'}</span><h2>${esc(guideDone ? 'Hoàn thành phần hướng dẫn' : item.text)}</h2>${!practice ? `<p>${esc(M.quiz.explanation)}</p>` : ''}${guideDone ? '<p>Em đã thực hiện phần hướng dẫn. Không tính đây là trả lời đúng ngay lần đầu.</p>' : ''}</div>${btn(practice ? (guideDone ? 'guided-practice-finish' : 'guided-practice-step') : (guideDone ? 'guided-quiz-finish' : 'guided-quiz-do'), guideDone ? 'Tiếp tục nhiệm vụ →' : practice ? 'Thực hiện bước này ✓' : 'Thực hiện / ghi nhớ cách an toàn ✓', 'full')}${source(practice ? M.sources : M.quiz.sources)}</section>`;
    }

    function storyEnabled() { return !!window.World?.isEnabled() && !!ST[m()?.id]; }
    function speechCard(name, role, text) { return `<section class="story-speech"><div class="story-speaker"><strong>${esc(name)}</strong><span>${esc(role)}</span></div><p>${esc(text)}</p></section>`; }
    function storyMission() {
        const P = p(), a = P.draft, M = m(), N = ST[M.id], intro = N.intro; const step = Math.min(2, Math.max(0, Number.isInteger(a.storyStep) ? a.storyStep : 0)); const stages = ['choice', 'feedback', 'activity', 'quiz', 'done']; let stage = stages.indexOf(a.stage);
        let top = `<div class="story-top"><button type="button" class="back" data-action="world3d">← Học viện</button><div class="mini"><span class="pill">${P.xp} EXP</span></div></div><div class="story-title"><p class="section-label">Nhiệm vụ ${D.missions.findIndex(x => x.id === M.id) + 1}/10</p><h1>${esc(N.title)}</h1><div class="between"><span class="small">${['Hội thoại', 'Hệ quả & hướng dẫn', 'Thực hành', 'Câu hỏi củng cố', 'Hoàn thành'][stage]}</span>${shieldBar()}</div><div class="trackbar" aria-label="Tiến trình nhiệm vụ">${stages.map((_, i) => `<span class="${i <= stage ? 'on' : ''}"></span>`).join('')}</div></div>`;
        if (a.stage === 'choice') {
            if (step === 0) return `${top}<p class="story-setting">${esc(N.setting)}</p>${speechCard(N.npc, N.role, intro[0])}${btn('story-next', 'Tiếp tục hội thoại →', 'full')}`;
            if (step === 1) return `${top}${speechCard(N.npc, N.role, intro[1])}${btn('story-next', 'Nhận nhiệm vụ', 'full')}`;
            if (!qOrder.length) qOrder = shuffle(M.choices);
            return `${top}<div class="story-evidence"><p class="section-label">Thông tin tình huống</p><p>${esc(N.situation || M.message)}</p></div>${speechCard(N.npc, N.role, N.ask || 'Cậu nghĩ tớ nên làm gì?')}<h2 class="story-question">Chọn lời đáp của em</h2>${optList(qOrder, choice === null ? [] : [choice])}${btn('answer', 'Nói với ' + esc(N.npc), 'full', choice === null ? 'disabled' : '')}`;
        }
        if (a.stage === 'feedback') { const correct = a.choice === M.correct; return `${top}<div class="story-player"><small>Lời đáp của em</small><p>${esc(M.choices.find(x => x.id === a.choice)?.text)}</p></div>${speechCard(N.npc, N.role, correct ? N.good : N.bad)}<div class="notice ${correct ? 'good' : 'warn'}"><strong>${correct ? 'Hành động phù hợp' : 'Cùng khắc phục tình huống'}</strong><p>${correct ? 'Nhân vật đã chọn dừng và xác minh trong câu chuyện minh họa.' : 'Không có thiệt hại thật. Khiên sẽ hồi sau phần giải thích; em không bị trừ EXP.'}</p></div>${speechCard(N.mentor, N.mentorRole, N.closing)}<details class="story-evidence" open><summary><strong>3 dấu hiệu & cách xử lý</strong></summary><ol class="steps">${M.flags.map(x => `<li>${esc(x)}</li>`).join('')}</ol><ol class="steps">${M.actions.map(x => `<li>${esc(x)}</li>`).join('')}</ol></details>${source(M.sources)}${btn('recover', 'Đã hiểu · Cùng thực hành', 'full')}`; }
        if (a.stage === 'activity') { if (!activityOrder.length) activityOrder = shuffle(M.activity.options); const order = M.type === 'order'; return `${top}${speechCard(N.mentor, N.mentorRole, 'Bây giờ em giúp ' + N.npc + ' luyện cách xử lý an toàn nhé.')}<h2 class="story-question">${esc(M.activity.prompt)}</h2>${optList(activityOrder, selection, 'multi', order ? 'order' : M.type === 'dialogue' ? 'single' : 'check')}${btn('activity-check', 'Thực hiện hành động', 'full', selection.length ? '' : 'disabled')}${btn('clear', 'Chọn lại', 'quiet full')}`; }
        if (a.stage === 'quiz') { if (!qOrder.length) qOrder = shuffle(M.quiz.options); return `${top}${speechCard(N.npc, N.role, 'Mình thử một câu cuối để chắc rằng đã hiểu nhé!')}<h2 class="story-question">${esc(M.quiz.question)}</h2>${optList(qOrder, choice === null ? [] : [choice])}${btn('quiz-answer', 'Trả lời', 'full', choice === null ? 'disabled' : '')}${source(M.quiz.sources)}`; }
        return `${top}${speechCard(N.npc, N.role, 'Cảm ơn em đã giúp mình biết cách xử lý an toàn!')}<section class="story-finish"><span class="section-label">Nhiệm vụ hoàn thành</span><h2>${a.earned ? `+${a.earned} EXP` : 'Đã ôn tập'}</h2><p>${esc(M.quiz.explanation)}</p>${a.quizAssisted || a.practiceAssisted ? '<p class="small">Đã hoàn thành với hướng dẫn. Kết quả cuối khóa được đánh giá riêng.</p>' : ''}<p>Cấp ${E.level(D, P.xp).level} · ${esc(E.level(D, P.xp).title)}</p></section>${speechCard(N.mentor, N.mentorRole, 'Hãy mang kỹ năng vừa học sang tình huống tiếp theo.')} ${source(M.sources)}${btn('next', E.ready(D, P) ? 'Trở về · Mở thử thách cuối' : 'Trở về học viện →', 'full')}`;
    }
    function mission() {
        let draft = p().draft;
        if (draft?.cut && clip()) return cutView();
        if (draft && (draft.stage === 'activity' && Number.isInteger(draft.practiceGuide) || draft.stage === 'quiz' && draft.quizGuide)) return guidedView();
        return storyMission();
    }
    function finalView() { const P = p(); if (!E.ready(D, P)) return `${back()}<section class="notice warn">Hoàn thành cả 10 nhiệm vụ và quiz trước khi đánh giá cuối khóa.</section>`; if (P.final?.passed) return result(); if (screen === 'final-intro') return `${back()}<section class="card reward stack">${art()}<p class="section-label">Thử thách cuối · Bảo vệ thành phố số</p><h1>Sẵn sàng kiểm tra kỹ năng?</h1><p>10 tình huống mới, không gợi ý trong lượt đánh giá. Đạt ít nhất 8/10 và cả 4 câu trọng yếu (xác minh, nhờ hỗ trợ, mã xác thực, bảo vệ tài khoản).</p><div class="notice">Không giới hạn thời gian; nếu chưa đạt, có thể ôn tập và thực hiện lại.</div>${btn('begin-final', 'Bắt đầu thử thách', 'full')}</section>`; const q = E.getMission(D, D.missions[finalIndex].id).final; if (!finalOrder.length) finalOrder = shuffle(q.options); return `<div class="layout"><section class="stack">${back('exit-final')}<div class="between"><span class="pill">Câu ${finalIndex + 1}/10</span><span class="small">Không gợi ý</span></div>${progress(finalIndex, 10)}<section class="card stack"><h1>${esc(q.question)}</h1>${optList(finalOrder, choice === null ? [] : [choice])}${btn('final-answer', finalIndex === 9 ? 'Nộp bài đánh giá' : 'Câu tiếp theo →', 'full', choice === null ? 'disabled' : '')}</section></section><aside class="card"><h3>Hãy chọn hành động an toàn nhất.</h3><p class="small">Sau khi nộp bài, em sẽ nhận giải thích và được ôn lại nếu cần.</p></aside></div>`; }
    function result() { const f = p().final; if (!f) return finalView(); return `${back()}<section class="card reward stack">${art()}<p class="section-label">Kết quả đánh giá</p><div class="score">${f.score}/10</div><h1>${f.passed ? 'Chúc mừng em đã hoàn thành!' : 'Cùng củng cố thêm kỹ năng'}</h1><p>${f.critical ? 'Đã đạt các câu trọng yếu.' : 'Cần trả lời đúng tất cả câu trọng yếu.'}</p><div class="notice ${f.passed ? 'good' : 'warn'}">${f.passed ? `Đã hoàn thành 10 nhiệm vụ · +${D.config.final_bonus} EXP cuối khóa. Em đủ điều kiện nhận phiếu ghi nhận học tập.` : 'Chưa đủ điều kiện cấp phiếu ghi nhận. Không sao, em có thể thử lại.'}</div>${f.passed ? btn('certificate', 'Nhận giấy ghi nhận', 'full') : btn('retry-final', 'Ôn tập và làm lại', 'full')}<section class="card" style="text-align:left"><h3>Ôn lại kiến thức</h3>${D.missions.map((M, i) => { let q = E.getMission(D, M.id).final; return `<details><summary style="min-height:44px;display:list-item;padding:9px 0;color:${f.answers[i] === q.correct ? '#166534' : '#92400E'};font-weight:700">${f.answers[i] === q.correct ? 'Đúng' : 'Cần ôn lại'} · ${esc(M.title)}</summary><p>${esc(q.question)}</p><p><strong>Hành động phù hợp:</strong> ${esc(q.options.find(o => o.id === q.correct).text)}</p>${source(q.sources)}</details>` }).join('')}</section>${btn('world3d', 'Về học viện', 'secondary full')}</section>`; }
    function familyView() { let done = p().family; return `${back()}<section class="card stack"><p class="section-label">Nhiệm vụ liên thế hệ</p><h1>Cháu cùng ông bà dựng Lá Chắn</h1><p>Rủ một người lớn tin cậy cùng xem bài học an toàn số.</p><ol class="steps"><li>Thảo luận cách dừng và xác minh cuộc gọi lạ.</li><li>Tập tìm nút Hỏi người thân của Lá Chắn Số nếu đang sử dụng website tích hợp.</li><li>Đọc hoặc nghe một tình huống cùng nhau; thống nhất cách nhờ giúp đỡ.</li></ol>${integrated ? '<a class="btn secondary full" href="ask-family.html">Mở Hỏi người thân</a>' : ''}${done ? '<div class="notice good">Đã ghi nhận tự khai. +120 EXP một lần.</div>' : `<label class="setting"><input type="checkbox" id="family-confirm">Em đã thực hành cùng một người lớn tin cậy.</label>${btn('family-claim', 'Ghi nhận nhiệm vụ +120 EXP', 'full', E.level(D, p().xp).level >= 3 ? '' : 'disabled')}`}<p class="small">Không yêu cầu nhập số điện thoại, không đọc danh bạ, không xác nhận tự động. Nhiệm vụ tùy chọn không ảnh hưởng chứng nhận.</p>${source(['PRIV', 'CHILD'])}</section>`; }
    function awards() { const own = p().badges, n = own.length, tot = D.badges.length, cur = E.level(D, p().xp).level, IC = { BDG_3KHONG: 'star', BDG_LINK_HUNTER: 'award', BDG_GRANDPARENT_GUARD: 'search', BDG_STREAK_7: 'shield' }, TX = { BDG_3KHONG: 'Hoàn thành trạm đầu tiên của em.', BDG_LINK_HUNTER: 'Hoàn thành 5 trạm bất kỳ.', BDG_GRANDPARENT_GUARD: 'Chọn đúng ngay lần đầu ở 5 trạm.', BDG_STREAK_7: 'Hoàn thành cả 10 trạm của học viện.' }; return `<section class="card stack"><p class="section-label">Thành tích</p><div class="bd-head"><div><h1 style="margin:0">Bộ sưu tập huy hiệu</h1></div><div class="bd-count">${n}<small>/${tot} huy hiệu</small></div></div><div class="bd-bar" role="progressbar" aria-valuenow="${n}" aria-valuemin="0" aria-valuemax="${tot}" aria-label="Số huy hiệu đã mở"><i style="width:${tot ? Math.round(n / tot * 100) : 0}%"></i></div><div class="bd-grid">${D.badges.map(b => { const on = own.includes(b.id); return `<div class="bd ${on ? '' : 'locked'}"><div class="medal" aria-hidden="true">${ic(on ? (IC[b.id] || 'award') : 'lock')}</div><strong>${esc(b.name)}</strong><p>${esc(TX[b.id] || '')}</p><span class="chip">${on ? '✓ Đã mở khóa' : 'Chưa mở khóa'}</span></div>` }).join('')}</div></section><section class="card panel stack"><h2>Các cấp bậc</h2><ol class="lv-list">${D.levels.map(l => `<li class="${l.level < cur ? 'done' : l.level === cur ? 'cur' : ''}"><span class="n">${l.level < cur ? '✓' : l.level}</span><span class="t">${esc(l.title)}${l.level === cur ? ' <span class="small">(cấp hiện tại)</span>' : ''}</span><span class="pill">${l.min_xp} EXP</span></li>`).join('')}</ol></section>${p().final?.passed ? `<section class="card panel">${btn('certificate', 'Xem giấy ghi nhận', 'full')}</section>` : ''}`; }
    function profileView() { return `<section class="card stack"><p class="section-label">Hồ sơ cá nhân</p><h1>Cài đặt học tập</h1>${integrated && SYNC !== 'account' ? '<p class="small"><a href="account.html">Đăng nhập</a> để lưu tiến độ theo tài khoản, xem được trên mọi thiết bị.</p>' : ''}<p class="small">Không bắt buộc tài khoản, không lưu họ tên thật, ngày sinh, số điện thoại, không có bảng xếp hạng trẻ em. Phiếu ghi nhận cục bộ không xác minh được trên Internet.</p>${storageError ? '<div class="notice warn">Trình duyệt không đọc được dữ liệu đã lưu. Có thể tiếp tục trong phiên hiện tại.</div>' : ''}<button type="button" class="btn secondary full" onclick="window._lcsReplayTut()">▶ Xem lại hướng dẫn chơi</button>${btn('sources', 'Xem nguồn kiến thức', 'secondary full')}${btn('reset', 'Xóa tiến độ học', 'danger full')}</section>`; }
    function sources() { return `${back('profile')}<section class="card stack"><h1>Thư viện nguồn chính thống</h1><p>11 tài liệu công khai đối chiếu ngày 25/11/2026. Không phải nội dung được các đơn vị này chứng nhận hay đồng phát hành.</p>${Object.values(D.sources).map(x => `<div class="divider"></div><p class="section-label">${esc(x.org)}</p><h3><a href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">${esc(x.title)}</a></h3><p>${esc(x.scope)}</p><p class="small">Ngày công bố: ${esc(x.published || 'Chưa xác định')} · Chờ duyệt chuyên môn.</p>`).join('')}</section>`; }
    function certificate() { if (!p().final?.passed) return `${back()}<section class="notice warn">Chưa đủ điều kiện nhận phiếu ghi nhận.</section>`; const f = p().final, server = issued || p().certificate; return `${back()}<section class="certificate-tools card stack no-print"><h2>Ghi nhận thành tích</h2><label for="cert-name">Tên hiển thị (tùy chọn; chỉ dùng tên gọi hoặc biệt danh)</label><input class="field" id="cert-name" maxlength="50" value="${esc(certName)}" autocomplete="off"><p class="small">Tên hiển thị chỉ dùng trên bản in, không gửi lên server. Không dùng họ tên thật của trẻ trên thiết bị công cộng.</p>${onlineMode ? btn('issue', busy ? 'Đang kiểm tra…' : server ? 'Kiểm tra mã ghi nhận' : 'Tạo mã ghi nhận nội bộ', 'secondary full', busy ? 'disabled' : '') : ''}${error ? `<div class="notice warn">${esc(error)}</div>` : ''}${btn('print', 'In / Lưu PDF', 'full')}</section><section class="cert panel" id="certificate-paper">${art()}<p class="section-label">LÁ CHẮN SỐ · HỌC VIỆN ÁO XANH SỐ</p><h2>PHIẾU GHI NHẬN<br>HOÀN THÀNH</h2><p>Ghi nhận quá trình học tập của</p><div class="name" id="print-name">${esc(certName)}</div><h3>Kỹ năng tự bảo vệ và xử lý tình huống trên không gian mạng</h3><p>· 10/10 nhiệm vụ · Đánh giá cuối khóa ${f.score * 10}/100</p><p><strong>${esc(E.level(D, p().xp).title)}</strong></p><p>Ngày hoàn thành: ${esc(f.date)} · Chương trình Lá Chắn Số v1.0</p>${server ? `<p>Mã ghi nhận nội bộ: <strong>${esc(server.code)}</strong></p>${onlineMode ? `<img src="/api/qr/${esc(server.code)}" alt="QR chứa mã ghi nhận nội bộ" width="92" height="92" style="margin:6px auto">` : ''}<p class="fine">Mã chỉ xác minh kết quả được máy chủ ghi nhận. Không xác minh danh tính. ${server.revoked ? 'MÃ ĐÃ THU HỒI.' : ''}</p>` : '<p class="fine">Bản ghi nhận cục bộ trên thiết bị · Không có mã xác minh trực tuyến.</p>'}<div class="divider"></div><p class="fine">Chứng nhận hoàn thành do Lá Chắn Số cấp, không phải văn bằng/chứng chỉ chuyên môn hoặc giấy chứng nhận chính thức của Đoàn Thanh niên hay cơ quan nhà nước.</p></section>`; }
    let storyRenderKey = "";
    function render() {
        const prevScroll = app.scrollTop; window._lcsFont?.setIndex(window._lcsFont.i, false);
        let content = screen === 'world3d' ? '' : screen === 'mission' ? mission() : screen.startsWith('final') ? finalView() : screen === 'family' ? familyView() : screen === 'awards' ? awards() : screen === 'profile' ? profileView() : screen === 'sources' ? sources() : screen === 'certificate' ? certificate() : '';
        app.innerHTML = content;
        nav.innerHTML = [['world3d', 'game', 'Về học viện'], ['awards', 'award', 'Huy hiệu'], ['profile', 'user', 'Hồ sơ']].map(([s, i, l]) => {
            const on = s === screen || (s === 'world3d' && (['mission', 'certificate', 'family'].includes(screen) || screen.startsWith('final'))) || (s === 'profile' && s === 'sources');
            return `<button type="button" data-action="${s}" class="${on ? 'active' : ''}"${on ? ' aria-current="page"' : ''}>${ic(i)}<span>${l}</span></button>`;
        }).join('') + `<a class="nav-exit" href="study.html"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/><path d="M9 12h11"/></svg><span>Về Học tập</span></a>`;
        document.querySelector('#offline').hidden = navigator.onLine;
        if (window.World) {
            window.World.sync({
                state: S, screen, act: onAction, integrated
            });
        } const k = screen + ":" + (p().draft?.id || "") + ":" + (p().draft?.stage || "") + ":" + (p().draft?.storyStep || 0) + ":" + (p().draft?.cut?.kind || "") + ":" + (p().draft?.cut?.beat ?? "") + ":" + (p().draft?.practiceGuide ?? "") + ":" + (p().draft?.quizGuideReady ?? "");
        app.scrollTop = k === storyRenderKey ? prevScroll : 0; storyRenderKey = k;
        armCut();
    }

    async function issue() { if (busy) return; busy = true; error = ''; render(); try { if (p().certificate?.code) { const r = await fetch('/api/receipt/' + encodeURIComponent(p().certificate.code)); const x = await r.json(); if (!r.ok) throw Error(x.message || 'Không tìm thấy mã.'); p().certificate = x; issued = x; save(); notify(x.revoked ? 'Mã đã bị thu hồi.' : 'Mã ghi nhận hợp lệ.'); return; } if (!p().request_id) { p().request_id = Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2, '0')).join(''); save(); } let response = await fetch('/api/receipt', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ events: p().events, answers: p().final.answers, request_id: p().request_id }) }); let out = await response.json(); if (!response.ok) throw Error(out.message || 'Không thể ghi nhận.'); p().certificate = out; issued = out; save(); notify('Đã tạo mã ghi nhận.'); } catch (e) { error = e.message || 'Mất kết nối. Có thể tiếp tục in phiếu cục bộ.'; } finally { busy = false; render(); } }
    function onAction(a, id) {
        if (busy) { notify('Đang kiểm tra mã ghi nhận.'); return; }
        if (['world3d', 'awards', 'profile', 'sources', 'family', 'certificate'].includes(a)) {
            if (a === 'family' && E.level(D, p().xp).level < 3) {
                notify('Nhiệm vụ mở khóa ở cấp 3.');
                return;
            } if (screen === 'final-quiz') { if (!confirm('Thoát lượt đánh giá chưa nộp? Các nhiệm vụ đã học vẫn được giữ.')) return; } if (a === 'certificate') issued = null; go(a); return;
        } if (screen === 'mission' && p().draft?.cut && !['large', 'cut-next', 'cut-auto', 'cut-replay', 'cut-skip', 'cut-motion', 'cut-finish'].includes(a)) return;
        if (screen === 'mission' && p().draft?.practiceGuide !== undefined && !['large', 'guided-practice-step', 'guided-practice-finish'].includes(a)) return;
        switch (a) {
            case 'cut-next':
                if (screen === 'mission' && p().draft?.cut) {
                    CINE.advance(p().draft.cut);
                    if (p().draft.cut.beat >= 2) cutStop(); save(); render();
                } break;
            case 'cut-auto':
                if (screen === 'mission' && p().draft?.cut && p().draft.cut.beat < 2) {
                    cutAuto = !cutAuto; render();
                }
                break;
            case 'cut-replay':
                if (screen === 'mission' && p().draft?.cut) {
                    cutStop();
                    p().draft.cut.beat = 0;
                    save();
                    render();
                } break;
            case 'cut-motion':
                if (screen === 'mission' && p().draft?.cut) {
                    p().draft.cut.motionOff = !p().draft.cut.motionOff;
                    save();
                    render();
                } break;
            case 'cut-skip':
                if (screen === 'mission' && p().draft?.cut) {
                    cutStop();
                    p().draft.cut.beat = 2;
                    p().draft.cut.motionOff = true;
                    save();
                    render();
                }
                break;
            case 'cut-finish': {
                let d = p().draft, c = d?.cut;
                if (screen !== 'mission' || !c || c.beat !== 2) break;
                cutStop();
                delete d.cut;
                if (c.kind === 'practice' && d.stage === 'activity') {
                    d.practiceGuide = 0;
                    d.practiceAssisted = true;
                }
                if (c.kind === 'quiz' && d.stage === 'quiz' && CINE.validRepair(m(), c)) {
                    d.quizGuide = true;
                    d.quizGuideReady = false;
                    d.quizMiss = c.option;
                }
                save();
                render();
                break;
            }
            case 'guided-practice-step': {
                let d = p().draft;
                if (screen === 'mission' && d?.stage === 'activity' && !d.cut && Number.isInteger(d.practiceGuide) && d.practiceGuide < m().activity.correct.length) {
                    d.practiceGuide++;
                    save();
                    render();
                }
                break;
            } case 'guided-practice-finish': {
                let d = p().draft; if (screen === 'mission' && d?.stage === 'activity' && !d.cut && d.practiceGuide === m().activity.correct.length && E.activity(D, p(), m().activity.correct)) {
                    delete d.practiceGuide;
                    choice = null;
                    qOrder = [];
                    selection = [];
                    save();
                    render();
                }
                break;
            }
            case 'guided-quiz-do': {
                let d = p().draft;
                if (screen === 'mission' && d?.stage === 'quiz' && !d.cut && d.quizGuide) {
                    d.quizGuideReady = true;
                    save();
                    render();
                } break;
            } case 'guided-quiz-finish': {
                let d = p().draft;
                if (screen === 'mission' && d?.stage === 'quiz' && !d.cut && d.quizGuide && d.quizGuideReady) {
                    let r = E.quiz(D, p(), m().quiz.correct, true);
                    if (r.correct) {
                        delete d.quizGuideReady;
                        beginClip('quiz', m().quiz.correct);
                    }
                }
                break;
            }
            case 'story-next':
                if (screen === 'mission' && p().draft?.stage === 'choice') {
                    p().draft.storyStep = Math.min(2, (Number.isInteger(p().draft.storyStep) ? p().draft.storyStep : 0) + 1);
                    save();
                    render();
                    app.scrollTop = 0;
                } break;
            case 'resume':
                if (E.start(D, p(), id)) {
                    if (p().draft.stage === 'done' && !p().draft.cut) {
                        p().draft = null;
                        E.start(D, p(), id);
                    }
                    go('mission');
                }
                else
                    notify('Hoàn thành nhiệm vụ trước để mở khóa.');
                break; case
                'select': choice = id;
                error = '';
                render();
                break;
            case 'answer':
                if (storyEnabled() && (p().draft.storyStep || 0) < 2)
                    break;
                if (!p().draft?.cut && E.answer(D, p(), choice)) {
                    beginClip('choice', p().draft.choice);
                }
                break;
            case 'recover':
                if (E.recover(p())) {
                    selection = [];
                    activityOrder = [];
                    save();
                    render();
                    window.scrollTo(0, 0);
                }
                break;
            case 'multi': { const M = m(); if (M.type === 'dialogue') selection = [id]; else selection = selection.includes(id) ? selection.filter(x => x !== id) : [...selection, id]; error = ''; render(); break; } case 'clear': selection = []; error = ''; render(); break;
            case 'activity-check':
                if (E.activity(D, p(), selection)) {
                    const curMission = m();
                    choice = null;
                    qOrder = curMission ? shuffle(curMission.quiz.options) : [];
                    selection = [];
                    error = '';
                    save();
                    render();
                    window.scrollTo(0, 0);
                }
                else if (p().draft?.stage === 'activity' && !p().draft.cut && selection.length) { beginClip('practice', null, selection); } break; case 'quiz-answer': { if (p().draft?.cut || p().draft?.quizGuide) break; let given = choice, r = E.quiz(D, p(), given); if (r.valid) { if (!r.correct) p().draft.quizMiss = given; beginClip('quiz', given); } break; } case 'next': { let n = D.missions.find(x => !p().completed.includes(x.id)); p().draft = null; if (window.World?.isEnabled()) { go('world3d'); break; } if (n) { E.start(D, p(), n.id); go('mission'); } else go('final-intro'); break; } case 'final': if (E.ready(D, p())) go(p().final?.passed ? 'final-result' : 'final-intro'); else notify('Hoàn thành 10 nhiệm vụ và quiz trước.'); break; case 'begin-final': finalAnswers = []; finalIndex = 0; finalOrder = []; go('final-quiz'); break; case 'final-answer': if (choice === null || screen !== 'final-quiz') break; finalAnswers.push(choice); if (finalIndex === 9) { E.finish(D, p(), finalAnswers); go('final-result'); } else { finalIndex++; choice = null; finalOrder = []; render(); window.scrollTo(0, 0); } break; case 'exit-final': if (confirm('Thoát bài đánh giá hiện tại?')) go('world3d'); break; case 'retry-final': go('world3d'); break;
            case 'reset': if (confirm(SYNC === 'account' ? 'Xóa toàn bộ tiến độ trong tài khoản? Không thể hoàn tác.' : 'Xóa toàn bộ tiến độ trên thiết bị? Không thể hoàn tác.')) { S = E.fresh(); S.save = SYNC === 'account'; try { localStorage.removeItem('lcs_3d_outfit') } catch { } window.World?.resetOutfit(); issued = null; certName = 'Người học'; save(); go('world3d'); } break; case 'print': window.print(); break; case 'issue': issue(); break;
        }
    }
    document.addEventListener('click', e => {
        const b = e.target.closest('[data-action]');
        if (!b || b.disabled) return;
        const action = b.dataset.action;
        const id = b.dataset.id;
        onAction(action, id);
        if (['select', 'multi', 'clear'].includes(action)) {
            const next = [...document.querySelectorAll('[data-action]')].find(
                n => n.dataset.action === action && n.dataset.id === id
            );
            next?.focus({ preventScroll: true });
        }
    });
    document.addEventListener('input', e => {
        if (e.target.id !== 'cert-name') return;
        certName = e.target.value.trim().slice(0, 50) || 'Người học';
        const el = document.querySelector('#print-name');
        if (el) el.textContent = certName;
    });

    window.addEventListener('online', render);
    window.addEventListener('offline', render);
    render();
    syncGame();
})();