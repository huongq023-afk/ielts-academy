import React, { useState, useEffect, useRef } from 'react';

const SPEAKING_TOPICS = [
  {
    part: 'Part 1',
    framework: 'A.R.E.A',
    question: 'Do you prefer studying in the morning or at night?',
    hint: 'A (Answer): I definitely prefer studying at night.\nR (Reason): It is much quieter and I can concentrate better.\nE (Example): For instance, I usually finish my English essays after 9 PM.\nA (Alternative): However, when I have an early exam, I try to review briefly in the morning.'
  },
  {
    part: 'Part 1',
    framework: 'A.R.E.R',
    question: 'What kind of music do you usually listen to?',
    hint: 'A (Answer): I am a big fan of upbeat pop music.\nR (Reason): It instantly boosts my mood after a tiring day.\nE (Example): For example, I often listen to it while riding my motorbike or relaxing at home.\nR (Result): As a result, I feel much more energetic.'
  },
  {
    part: 'Part 2',
    framework: 'Cue Card (1p chuẩn bị / 2p nói)',
    question: 'Describe a memorable trip you took recently.\nYou should say:\n• Where you went\n• Who you went with\n• What you did there\n• And explain why it was memorable.',
    hint: 'Gợi ý: Nêu bối cảnh chuyến đi -> Kể 2 hoạt động ấn tượng nhất -> Nói cảm xúc và lý do muốn quay lại.'
  },
  {
    part: 'Part 3',
    framework: 'A.R.E.A',
    question: 'Do you think technology has changed the way students learn languages?',
    hint: 'A (Answer): Yes, technology has completely transformed language learning.\nR (Reason): Learners now have instant access to apps, videos, and online practice.\nE (Example): For instance, students can practice speaking or track vocabulary directly on their iPad.\nA (Alternative): Still, face-to-face communication remains irreplaceable.'
  }
];

export default function SpeakingTab() {
  const [idx, setIdx] = useState(0);
  const [seconds, setSeconds] = useState(60);
  const [running, setRunning] = useState(false);
  const [recording, setRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState(null);
  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);

  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => {
      setSeconds((p) => (p > 0 ? p - 1 : 0));
    }, 1000);
    return () => clearInterval(t);
  }, [running]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mr = new MediaRecorder(stream);
      mediaRecorderRef.current = mr;
      chunksRef.current = [];
      mr.ondataavailable = (e) => chunksRef.current.push(e.data);
      mr.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        setAudioUrl(URL.createObjectURL(blob));
      };
      mr.start();
      setRecording(true);
    } catch {
      alert('Vui lòng cấp quyền Microphone trên trình duyệt để ghi âm.');
    }
  };

  const stopRecording = () => {
    mediaRecorderRef.current?.stop();
    setRecording(false);
  };

  const current = SPEAKING_TOPICS[idx];
  const mins = String(Math.floor(seconds / 60)).padStart(2, '0');
  const secs = String(seconds % 60).padStart(2, '0');

  return (
    <div className="space-y-6 text-slate-100">
      <div className="flex flex-wrap items-center justify-between gap-4 bg-[#0D1D35] border border-blue-900/50 rounded-2xl p-5">
        <div>
          <h2 className="text-2xl font-bold text-white">IELTS Speaking Studio</h2>
          <p className="text-sm text-slate-400">Khung trả lời A.R.E.A & A.R.E.R • Bấm giờ • Ghi âm nghe lại</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="px-4 py-2 rounded-xl bg-[#071426] border border-blue-500/30 font-mono text-xl text-[#258BFF] font-bold">
            {mins}:{secs}
          </div>
          <button
            onClick={() => setRunning(!running)}
            className="px-4 py-2 rounded-xl bg-[#258BFF] hover:bg-blue-500 text-white font-semibold"
          >
            {running ? 'Dừng' : 'Chạy'}
          </button>
          <button onClick={() => { setRunning(false); setSeconds(60); }} className="px-3 py-2 rounded-xl bg-slate-800 text-xs">1p</button>
          <button onClick={() => { setRunning(false); setSeconds(120); }} className="px-3 py-2 rounded-xl bg-slate-800 text-xs">2p</button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {SPEAKING_TOPICS.map((t, i) => (
          <button
            key={i}
            onClick={() => { setIdx(i); setAudioUrl(null); }}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition ${
              idx === i ? 'bg-[#258BFF] text-white' : 'bg-[#0D1D35] text-slate-300 border border-blue-900/40'
            }`}
          >
            {t.part} — {t.framework}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-[#0D1D35] border border-blue-900/50 rounded-2xl p-5 space-y-4">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-blue-500/20 text-blue-300">
            {current.part} • {current.framework}
          </span>
          <p className="text-lg font-semibold text-white whitespace-pre-line">{current.question}</p>

          <div className="pt-2 flex flex-wrap gap-3">
            {!recording ? (
              <button
                onClick={startRecording}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-sm font-semibold"
              >
                ● Bắt đầu ghi âm
              </button>
            ) : (
              <button
                onClick={stopRecording}
                className="px-4 py-2 rounded-xl bg-slate-700 hover:bg-slate-600 text-white text-sm font-semibold animate-pulse"
              >
                ■ Dừng ghi âm
              </button>
            )}
          </div>

          {audioUrl && (
            <div className="pt-2">
              <p className="text-xs text-slate-400 mb-1">Bản ghi âm của bạn:</p>
              <audio controls src={audioUrl} className="w-full" />
            </div>
          )}
        </div>

        <div className="bg-[#0D1D35] border border-blue-900/50 rounded-2xl p-5 space-y-3">
          <h3 className="font-semibold text-blue-300">Gợi ý cấu trúc trả lời</h3>
          <div className="p-4 rounded-xl bg-[#071426] border border-slate-800 text-sm text-slate-300 leading-relaxed whitespace-pre-line">
            {current.hint}
          </div>
        </div>
      </div>
    </div>
  );
}
