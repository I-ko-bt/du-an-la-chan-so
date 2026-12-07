(function (root) {
    'use strict';
    const VERSION = 1, KEY = 'lcs_ao_xanh';
    const fresh = () => ({ v: VERSION, ...profile(), large: false, save: true });
    function profile() { return { xp: 0, shield: 3, completed: [], first: [], quiz: [], badges: [], daily: [], family: false, final: null, events: [], draft: null, certificate: null }; }
    function getMission(data, id) { return data.missions.find(x => x.id === id) || null; }
    const level = (d, xp) => [...d.levels].reverse().find(x => xp >= x.min_xp) || d.levels[0];
    const open = (d, p, id) => d.missions.findIndex(m => m.id === id) >= 0;
    const ready = (d, p) => d.missions.every(m => p.completed.includes(m.id) && p.quiz.includes(m.quiz.id));
    const unique = (a) => [...new Set(a)];
    function dateKey(date = new Date()) { return new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Ho_Chi_Minh', year: 'numeric', month: '2-digit', day: '2-digit' }).format(date); }
    function badges(p) {
        const nDone = p.completed.length;
        if (nDone >= 1) p.badges = unique([...p.badges, 'BDG_3KHONG']);
        if (nDone >= 5) p.badges = unique([...p.badges, 'BDG_LINK_HUNTER']);
        if (p.first.filter(x => p.completed.includes(x)).length >= 5) p.badges = unique([...p.badges, 'BDG_GRANDPARENT_GUARD']);
        if (nDone >= 10 && !p.badges.includes('BDG_STREAK_7')) { p.badges.push('BDG_STREAK_7'); p.xp += 100; }
    }
    function start(d, p, id) { if (!open(d, p, id)) return false; if (p.draft?.id === id) return true; p.draft = { id, stage: 'choice', attempts: 0, first: false, activity: null }; return true; }
    function answer(d, p, choice) { let a = p.draft, m = a && getMission(d, a.id); if (!m || a.stage !== 'choice' || !m.choices.some(x => x.id === choice)) return false; a.attempts++; a.choice = choice; a.first = a.attempts === 1 && choice === m.correct; a.stage = 'feedback'; if (choice !== m.correct) p.shield = Math.max(0, p.shield - 1); return true; }
    function recover(p) { let a = p.draft; if (!a || a.stage !== 'feedback') return false; p.shield = Math.min(3, p.shield + 1); a.stage = 'activity'; return true; }
    function activity(d, p, selected) { let a = p.draft, m = a && getMission(d, a.id); if (!m || a.stage !== 'activity' || !Array.isArray(selected)) return false; let valid = selected.length === m.activity.correct.length && new Set(selected).size === selected.length && (m.type === 'order' ? selected.every((x, i) => x === m.activity.correct[i]) : selected.every(x => m.activity.correct.includes(x))); if (!valid) return false; a.activity = selected.slice(); a.stage = 'quiz'; return true; }
    function quiz(d, p, choice, guided = false) { let a = p.draft, m = a && getMission(d, a.id); if (!m || a.stage !== 'quiz' || !m.quiz.options.some(x => x.id === choice)) return { valid: false }; if (guided && (!a.quizGuide || !a.quizMiss || a.quizMiss === m.quiz.correct || !m.quiz.options.some(x => x.id === a.quizMiss) || choice !== m.quiz.correct)) return { valid: false }; if (!guided && a.quizGuide) return { valid: false }; if (choice !== m.quiz.correct) return { valid: true, correct: false }; let earned = 0; if (!p.completed.includes(m.id)) { p.completed.push(m.id); earned += m.xp; if (a.first) { earned += d.config.first; p.first.push(m.id); } p.events.push({ id: m.id, choice: a.choice, activity: a.activity, quiz: choice, first: a.first, ...(guided ? { quiz_assisted: true, quiz_first: a.quizMiss } : {}), ...(a.practiceAssisted ? { practice_assisted: true } : {}) }); } if (!p.quiz.includes(m.quiz.id)) { p.quiz.push(m.quiz.id); earned += d.config.quiz; } p.xp += earned; p.shield = 3; a.stage = 'done'; a.earned = earned; a.quizAssisted = guided; delete a.quizGuide; delete a.quizMiss; delete a.practiceGuide; badges(p); return { valid: true, correct: true, earned }; }
    function finish(d, p, answers) { if (!ready(d, p) || p.final?.passed || !Array.isArray(answers) || answers.length !== d.missions.length) return null; let items = d.missions.map((m, i) => ({ q: getMission(d, m.id).final, a: answers[i] })); if (items.some(x => !x.q.options.some(y => y.id === x.a))) return null; let score = items.filter(x => x.a === x.q.correct).length; let critical = items.every(x => !x.q.critical || x.a === x.q.correct); let passed = score >= d.config.final_min && critical; p.final = { score, critical, passed, answers: answers.slice(), date: dateKey(), missed: items.filter(x => x.a !== x.q.correct).map(x => x.q.id) }; if (passed) p.xp += d.config.final_bonus; return p.final; }
    function validState(d, s) { return !!s && s.v === VERSION && Number.isFinite(s.xp) && s.xp >= 0 && Number.isInteger(s.shield) && s.shield >= 0 && s.shield <= 3 && ['completed', 'first', 'quiz', 'badges', 'events'].every(a => Array.isArray(s[a])) && s.completed.every(id => d.missions.some(m => m.id === id)) && (!s.draft || d.missions.some(m => m.id === s.draft.id)); }
    const api = { VERSION, KEY, fresh, profile, getMission, level, open, ready, dateKey, start, answer, recover, activity, quiz, finish, validState };
    if (typeof module !== 'undefined') module.exports = api; else root.Engine = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);