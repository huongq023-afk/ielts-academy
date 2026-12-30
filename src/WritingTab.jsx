import React, { useState, useEffect } from 'react';

const TEMPLATES = [
  {
    id: 'agree',
    title: 'Agree / Disagree',
    type: 'Task 2',
    content: `Introduction: In recent years, [topic] has become a subject of heated debate. While some people argue that [opposite view], I completely agree/disagree that [your stance].\n\nBody 1: The primary reason why I support this view is that [reason 1]. In other words, [explanation]. For instance, [example].\n\nBody 2: Furthermore, [reason 2]. This is largely because [explanation]. As a result, [result].\n\nConclusion: In conclusion, for the reasons mentioned above, I firmly believe that [restate thesis].`
  },
  {
    id: 'discuss',
    title: 'Discuss Both Views',
    type: 'Task 2',
    content: `Introduction: People hold different views regarding [topic]. While some believe that [view A], others argue that [view B]. From my perspective, [your opinion].\n\nBody 1 (View A): On the one hand, proponents of [view A] point out that [reason]. For example, [example].\n\nBody 2 (View B): On the other hand, I am inclined to agree with those who claim that [view B]. This is because [reason].\n\nConclusion: In conclusion, although both viewpoints have merit, I believe that [your opinion].`
  },
  {
    id: 'pos-neg',
    title: 'Positive / Negative',
    type: 'Task 2',
    content: `Introduction: Nowadays, [trend] has become increasingly common. In my opinion, this is a largely positive/negative development.\n\nBody 1: Firstly, [main benefit/drawback 1]. Specifically, [explanation]. For example, [example].\n\nBody 2: Secondly, [main benefit/drawback 2]. Consequently, [result].\n\nConclusion: In conclusion, I maintain that [trend] brings more benefits than drawbacks (or vice versa).`
  },
  {
    id: 'adv-dis',
    title: 'Advantages & Disadvantages',
    type: 'Task 2',
    content: `Introduction: In modern society, [topic] is gaining popularity. While this trend offers several advantages, it also poses notable disadvantages.\n\nBody 1 (Advantages): One major advantage is that [benefit]. Moreover, [benefit 2].\n\nBody 2 (Disadvantages): However, there are also drawbacks to consider. The most serious issue is [drawback].\n\nConclusion: In conclusion, despite certain drawbacks, [topic] still offers significant benefits when managed properly.`
  },
  {
    id: 'cps',
    title: 'Causes – Problems – Solutions',
    type: 'Task 2',
    content: `Introduction: In recent decades, [issue] has become a serious concern. This essay will explore its main causes/problems and propose viable solutions.\n\nBody 1 (Causes/Problems): The primary cause/problem of [issue] is [point 1]. Furthermore, [point 2].\n\nBody 2 (Solutions): To address this issue, several measures should be taken. Firstly, governments should [solution 1]. Secondly, individuals need to [solution 2].\n\nConclusion: In conclusion, although [issue] is challenging, coordinated efforts from both authorities and citizens can resolve it.`
  },
  {
    id: 'cause-effect',
    title: 'Causes & Effects',
    type: 'Task 2',
    content: `Introduction: Today, [phenomenon] is increasingly prevalent. This essay will examine the primary reasons behind this trend and its resulting impacts.\n\nBody 1 (Causes): There are two main drivers of [phenomenon]. First, [cause 1]. Second, [cause 2].\n\nBody 2 (Effects): Consequently, this trend leads to significant effects. Most notably, [effect 1].\n\nConclusion: In conclusion, [phenomenon] stems from [causes] and results in [effects].`
  },
  {
    id: 'task1',
    title: 'Task 1 Overview Frame',
    type: 'Task 1',
    content: `Introduction: The [chart type] illustrates [what is shown] in [place] between [year] and [year].\n\nOverview: Overall, it is clear that [main trend 1]. Additionally, [highest/lowest or notable feature].\n\nBody 1: Looking at the details, [category A] started at [figure] in [year] and [trend] to [figure] by [year].\n\nBody 2: By contrast, [category B] [trend], reaching a peak/low of [figure] in [year].`
  }
];

const CHECKLIST = [
  'Task Achievement / Response: Trả lời đủ yêu cầu đề bài & nêu rõ quan điểm.',
  'Coherence & Cohesion: Chia đoạn rõ ràng, dùng từ nối tự nhiên (However, Furthermore, Consequently).',
  'Lexical Resource: Tránh lặp từ, có ít nhất 4–5 collocations/từ vựng học thuật.',
  'Grammatical Range & Accuracy: Kết hợp câu đơn & câu phức, kiểm tra lỗi chia thì & mạo từ.'
];

export default function WritingTab() {
  const [selectedTpl, setSelectedTpl] = useState(TEMPLATES[0]);
  const [essay, setEssay] = useState('');
  const [secondsLeft, setSecondsLeft] = useState(40 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [checked, setChecked] = useState([false, false, false, false]);

  useEffect(() => {
    if (!isRunning) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [isRunning]);

  const wordCount = essay.trim() ? essay.trim().split(/\s+/).length : 0;
  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  const toggleCheck = (idx) => {
    setChecked((prev) => prev.map((v, i) => (i === idx ? !v : v)));
  };

  return (
    <div className="space-y-6 text-slate-100">
      <div className="flex flex-wrap items-center justify-between gap-4 bg-[#0D1D35] border border-blue-900/50 rounded-2xl p-5">
        <div>
          <h2 className="text-2xl font-bold text-white">IELTS Writing Lab</h2>
          <p className="text-sm text-slate-400">Template Band 6.0–6.5+ • Đồng hồ bấm giờ • Tự chấm 4 tiêu chí</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="px-4 py-2 rounded-xl bg-[#071426] border border-blue-500/30 font-mono text-xl text-[#258BFF] font-bold">
            {mins}:{secs}
          </div>
          <button
            onClick={() => setIsRunning(!isRunning)}
            className="px-4 py-2 rounded-xl bg-[#258BFF] hover:bg-blue-500 text-white font-semibold transition"
          >
            {isRunning ? 'Tạm dừng' : 'Bắt đầu'}
          </button>
          <button
            onClick={() => { setIsRunning(false); setSecondsLeft(20 * 60); }}
            className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs"
          >
            20p
          </button>
          <button
            onClick={() => { setIsRunning(false); setSecondsLeft(40 * 60); }}
            className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs"
          >
            40p
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Cột trái: Template */}
        <div className="bg-[#0D1D35] border border-blue-900/50 rounded-2xl p-4 space-y-3">
          <h3 className="font-semibold text-blue-300">Kho Template</h3>
          <div className="flex flex-wrap gap-2">
            {TEMPLATES.map((tpl) => (
              <button
                key={tpl.id}
                onClick={() => setSelectedTpl(tpl)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                  selectedTpl.id === tpl.id
                    ? 'bg-[#258BFF] text-white'
                    : 'bg-[#071426] text-slate-300 hover:bg-blue-900/40'
                }`}
              >
                {tpl.title}
              </button>
            ))}
          </div>
          <div className="mt-3 p-3 rounded-xl bg-[#071426] border border-slate-800 text-xs leading-relaxed text-slate-300 whitespace-pre-line">
            {selectedTpl.content}
          </div>
          <button
            onClick={() => setEssay(selectedTpl.content)}
            className="w-full py-2 rounded-xl bg-blue-600/20 hover:bg-blue-600/30 border border-blue-500/40 text-blue-300 text-xs font-semibold transition"
          >
            Chép template vào khung viết
          </button>
        </div>

        {/* Cột phải: Khung viết + Checklist */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-[#0D1D35] border border-blue-900/50 rounded-2xl p-4 space-y-3">
            <div className="flex justify-between items-center">
              <span className="font-semibold text-white">Bài viết của bạn</span>
              <span className={`text-xs font-bold px-3 py-1 rounded-full ${wordCount >= (selectedTpl.type === 'Task 1' ? 150 : 250) ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/20 text-amber-300'}`}>
                {wordCount} từ (mục tiêu: {selectedTpl.type === 'Task 1' ? '150+' : '250+'})
              </span>
            </div>
            <textarea
              value={essay}
              onChange={(e) => setEssay(e.target.value)}
              placeholder="Bắt đầu viết bài của bạn tại đây..."
              className="w-full h-72 p-4 rounded-xl bg-[#071426] border border-slate-800 focus:border-[#258BFF] focus:outline-none text-slate-100 text-sm leading-relaxed resize-none"
            />
          </div>

          <div className="bg-[#0D1D35] border border-blue-900/50 rounded-2xl p-4 space-y-2">
            <h4 className="font-semibold text-blue-300 text-sm">Checklist tự chấm 4 tiêu chí</h4>
            {CHECKLIST.map((item, idx) => (
              <label key={idx} className="flex items-start gap-2.5 text-xs text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={checked[idx]}
                  onChange={() => toggleCheck(idx)}
                  className="mt-0.5 accent-[#258BFF]"
                />
                <span className={checked[idx] ? 'line-through text-slate-500' : ''}>{item}</span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
