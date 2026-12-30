import React, { useState, useEffect, useRef, useMemo } from 'react';
import WritingTab from './WritingTab';
import SpeakingTab from './SpeakingTab';
import {
  BookOpen,
  Headphones,
  LayoutDashboard,
  Library,
  FileCheck2,
  Sparkles,
  BookMarked,
  TrendingUp,
  Sun,
  Moon,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Clock,
  Flag,
  CheckCircle2,
  XCircle,
  AlertCircle,
  ChevronRight,
  ChevronLeft,
  Search,
  Filter,
  Plus,
  Download,
  Upload,
  Highlighter,
  RotateCcw,
  Award,
  Target,
  User,
  Menu,
  X,
  Bookmark,
  FileText,
  HelpCircle,
  Check,
  ArrowRight,
  Database,
  ShieldCheck,
  Layers,
  List,
  Grid
} from 'lucide-react';

// ==========================================
// 1. DỮ LIỆU CHUẨN & BẢNG QUY ĐỔI ĐIỂM IELTS
// ==========================================

const convertReadingBand = (raw, total = 40) => {
  const scaled = Math.round((raw / total) * 40);
  if (scaled >= 39) return 9.0;
  if (scaled >= 37) return 8.5;
  if (scaled >= 35) return 8.0;
  if (scaled >= 33) return 7.5;
  if (scaled >= 30) return 7.0;
  if (scaled >= 27) return 6.5;
  if (scaled >= 23) return 6.0;
  if (scaled >= 19) return 5.5;
  if (scaled >= 15) return 5.0;
  if (scaled >= 13) return 4.5;
  if (scaled >= 10) return 4.0;
  if (scaled >= 8) return 3.5;
  if (scaled >= 6) return 3.0;
  return 2.5;
};

const convertListeningBand = (raw, total = 40) => {
  const scaled = Math.round((raw / total) * 40);
  if (scaled >= 39) return 9.0;
  if (scaled >= 37) return 8.5;
  if (scaled >= 35) return 8.0;
  if (scaled >= 32) return 7.5;
  if (scaled >= 30) return 7.0;
  if (scaled >= 26) return 6.5;
  if (scaled >= 23) return 6.0;
  if (scaled >= 18) return 5.5;
  if (scaled >= 16) return 5.0;
  if (scaled >= 13) return 4.5;
  if (scaled >= 11) return 4.0;
  if (scaled >= 8) return 3.5;
  if (scaled >= 6) return 3.0;
  return 2.5;
};

// ==========================================
// 2. DỮ LIỆU LỘ TRÌNH READING (BAND 4.0 - 9.0)
// ==========================================

const READING_ROADMAP = [
  {
    id: 'r-40-1',
    bandRange: '4.0–4.5',
    title: 'Skimming & Scanning - Nền tảng tìm kiếm thông tin',
    type: 'Skill Foundation',
    duration: '25 phút',
    summary: 'Kỹ thuật đọc lướt lấy ý chính và đọc quét tìm từ khóa (tên riêng, số liệu, năm).',
    theory: 'Skimming là kỹ thuật đọc nhanh để nắm bắt bố cục và ý chính của cả đoạn văn mà không cần hiểu từng từ. Scanning là kỹ thuật lia mắt theo đường zic-zac để tìm thông tin cụ thể như số liệu, ngày tháng, tên riêng hoặc thuật ngữ chuyên ngành.',
    identify: 'Áp dụng cho hầu hết các dạng bài trong Reading, đặc biệt là Matching Headings (dùng Skimming) và Short Answer / Sentence Completion (dùng Scanning).',
    steps: [
      'Đọc tiêu đề bài đọc và các câu hỏi trước khi đọc chi tiết bài viết.',
      'Gạch chân các Keywords khó thay thế (tên riêng, năm, con số) trong câu hỏi.',
      'Lia mắt thật nhanh (Scanning) qua văn bản để khoanh vùng vị trí chứa thông tin.',
      'Đọc kỹ câu trước, câu chứa từ khóa và câu sau để chắc chắn không rơi vào bẫy.'
    ],
    commonErrors: 'Đọc chậm từng chữ từ đầu đến cuối dẫn đến hết giờ; chọn đáp án chỉ vì thấy từ giống hệt trong câu hỏi mà không kiểm tra nghĩa cả câu.',
    tips: 'Đừng dừng lại ở từ vựng mới khi đang Skimming. Hãy tập đoán nghĩa từ vựng thông qua ngữ cảnh xung quanh.',
    example: {
      passage: 'In 2018, the City of Amsterdam launched a comprehensive urban greening initiative aimed at converting over 150 concrete rooftops into solar-powered gardens.',
      question: 'When did Amsterdam begin its rooftop garden project?',
      answer: '2018',
      explanation: 'Từ khóa "Amsterdam" và "rooftop" giúp quét nhanh ra câu đầu tiên, chỉ số năm rõ ràng là 2018.'
    }
  },
  {
    id: 'r-40-2',
    bandRange: '4.0–4.5',
    title: 'Sentence Completion & Short Answer Questions',
    type: 'Completion',
    duration: '30 phút',
    summary: 'Điền từ trực tiếp từ bài đọc với giới hạn số lượng từ nghiêm ngặt.',
    theory: 'Hai dạng bài này yêu cầu thí sinh điền từ lấy chính xác từ bài đọc (KHÔNG tự ý đổi dạng từ) vào chỗ trống hoặc trả lời câu hỏi ngắn.',
    identify: 'Có dòng chữ in hoa yêu cầu giới hạn từ ví dụ: NO MORE THAN TWO WORDS AND/OR A NUMBER.',
    steps: [
      'Kiểm tra kỹ giới hạn số từ được phép điền.',
      'Xác định loại từ cần điền (danh từ số ít/số nhiều, động từ, tính từ, hay con số).',
      'Xác định từ khóa và Scan vị trí trong bài đọc.',
      'Kiểm tra lại ngữ pháp của cả câu sau khi điền.'
    ],
    commonErrors: 'Viết quá số từ quy định; sai chính tả hoặc thiếu "s/es" ở danh từ số nhiều.',
    tips: 'Đáp án của dạng bài này hầu như luôn xuất hiện theo thứ tự từ trên xuống dưới trong bài đọc.',
    example: {
      passage: 'Modern vertical farms reduce water consumption by up to 95 percent compared to traditional outdoor agriculture.',
      question: 'Vertical farms can save up to _______ of water.',
      answer: '95 percent',
      explanation: '"reduce water consumption by" được paraphrase thành "save... of water".'
    }
  },
  {
    id: 'r-50-1',
    bandRange: '5.0–5.5',
    title: 'True / False / Not Given & Yes / No / Not Given',
    type: 'T/F/NG',
    duration: '35 phút',
    summary: 'Phân biệt chính xác thông tin sai lệch (False) và thông tin không được nhắc đến (Not Given).',
    theory: 'T/F/NG kiểm tra thông tin thực tế (facts), còn Y/N/NG kiểm tra quan điểm của tác giả (writer’s views/claims). Điểm cốt lõi là chỉ dựa vào văn bản, tuyệt đối không suy diễn kiến thức ngoài.',
    identify: 'Đề bài yêu cầu xác định các phát biểu là TRUE / FALSE / NOT GIVEN hoặc YES / NO / NOT GIVEN.',
    steps: [
      'Tách câu hỏi thành các thành phần: Chủ ngữ, Động từ, Tân ngữ, và các từ chỉ mức độ (all, only, never, most).',
      'Tìm đúng câu chứa thông tin liên quan trong bài đọc.',
      'So sánh từng vế một: Khớp hoàn toàn = TRUE; Mâu thuẫn trực tiếp = FALSE; Thiếu thông tin để kết luận = NOT GIVEN.'
    ],
    commonErrors: 'Nhầm lẫn giữa FALSE (bài nói ngược lại) và NOT GIVEN (bài không hề đề cập đến điểm đó).',
    tips: 'Hãy chú ý đặc biệt đến các từ tuyệt đối hóa (only, always, solely, completely) vì chúng rất dễ biến câu thành FALSE.',
    example: {
      passage: 'Most researchers agree that sleep improves memory consolidation, although the exact biological mechanism remains under debate.',
      question: 'Scientists completely understand how sleep improves memory.',
      answer: 'FALSE',
      explanation: 'Bài đọc nói "exact biological mechanism remains under debate" (cơ chế chính xác vẫn đang tranh cãi), trái ngược hoàn toàn với "completely understand".'
    }
  },
  {
    id: 'r-50-2',
    bandRange: '5.0–5.5',
    title: 'Matching Headings & Summary Completion',
    type: 'Matching Headings',
    duration: '40 phút',
    summary: 'Nắm bắt ý chính toàn đoạn văn và hoàn thành đoạn tóm tắt có/không có từ cho sẵn.',
    theory: 'Matching Headings kiểm tra khả năng tổng hợp ý chính (main idea) thay vì chi tiết lẻ tẻ. Summary Completion yêu cầu hiểu cấu trúc logic của cả đoạn tóm tắt.',
    identify: 'Danh sách các tiêu đề đánh số La Mã (i, ii, iii, iv...) phải ghép với các đoạn A, B, C...',
    steps: [
      'Đọc kỹ câu chủ đề (thường là câu 1-2) và câu kết của đoạn văn.',
      'Tự tóm tắt ý chính của đoạn trong đầu bằng 1 câu ngắn trước khi nhìn danh sách tiêu đề.',
      'Loại trừ các tiêu đề chỉ nhắc đến một chi tiết phụ hoặc ví dụ nhỏ trong đoạn.'
    ],
    commonErrors: 'Chọn tiêu đề có chứa từ vựng lặp lại giống hệt trong đoạn văn (bẫy từ khóa - Keyword Trap).',
    tips: 'Nên làm dạng Matching Headings sau cùng hoặc làm song song khi đã hiểu bố cục toàn bài.',
    example: {
      passage: 'Despite early skepticism from traditional publishers, digital audiobooks have seen exponential growth among commuters over the last decade.',
      question: 'Heading phù hợp nhất?',
      answer: 'The unexpected commercial success of digital audio',
      explanation: 'Toàn câu nhấn mạnh sự chuyển biến từ nghi ngờ ban đầu sang tăng trưởng bùng nổ.'
    }
  },
  {
    id: 'r-60-1',
    bandRange: '6.0–6.5',
    title: 'Multiple Choice & Matching Sentence Endings',
    type: 'Multiple Choice',
    duration: '35 phút',
    summary: 'Kỹ thuật loại trừ đáp án nhiễu (distractors) và kết nối ngữ nghĩa logic.',
    theory: 'Trong Multiple Choice, luôn có 1 đáp án đúng và 3 đáp án nhiễu (đúng một nửa, sai thì, ngược nghĩa, hoặc không nhắc đến).',
    identify: 'Câu hỏi có 4 lựa chọn A, B, C, D hoặc 2 danh sách nửa câu cần nối lại.',
    steps: [
      'Đọc kỹ câu dẫn (question stem) để biết chính xác câu hỏi đang hỏi về điều gì.',
      'Quay lại bài đọc tìm câu trả lời thật trước khi đọc 4 lựa chọn.',
      'Dùng phương pháp loại trừ để gạch bỏ 3 phương án nhiễu.'
    ],
    commonErrors: 'Đọc lướt qua 4 lựa chọn trước rồi bị dẫn dắt theo thông tin sai.',
    tips: 'Các đáp án đúng thường được paraphrase (viết lại bằng từ đồng nghĩa/cấu trúc khác) rất tinh tế.',
    example: {
      passage: 'The transition to renewable energy requires not only technological breakthroughs but also sustained policy incentives.',
      question: 'According to the author, what is needed for renewable energy?',
      answer: 'Both innovation and supportive government measures.',
      explanation: '"technological breakthroughs" = innovation; "sustained policy incentives" = supportive government measures.'
    }
  },
  {
    id: 'r-70-1',
    bandRange: '7.0–7.5',
    title: 'Complex Passages, Distractors & Time Management',
    type: 'Strategy',
    duration: '45 phút',
    summary: 'Chiến thuật phân bổ thời gian 15-20-25 và hóa giải các bẫy suy luận phức tạp.',
    theory: 'Ở Band 7.0+, bạn phải xử lý các bài học thuật dài, mật độ thông tin dày đặc và các câu hỏi đòi hỏi hiểu hàm ý (inference).',
    identify: 'Các từ khóa như "implies", "suggests", "the writer argues that".',
    steps: [
      'Áp dụng quy tắc thời gian nghiêm ngặt: Passage 1 (15 phút), Passage 2 (20 phút), Passage 3 (25 phút).',
      'Không dành quá 90 giây cho một câu hỏi khó — hãy Flag (đánh dấu) và chuyển tiếp.',
      'Luôn đọc kỹ cả mệnh đề nhượng bộ (although, whereas, despite) vì đáp án thường nằm ở vế chính.'
    ],
    commonErrors: 'Cố chấp giải bằng được một câu khó ở Passage 2 khiến không kịp làm 10 câu cuối của Passage 3.',
    tips: 'Gạch chân các từ nối chuyển hướng (however, nevertheless, conversely) — đó là tín hiệu của câu hỏi phân loại Band cao.',
    example: {
      passage: 'While the initial cost of desalination plants is prohibitive for many developing nations, long-term water security may outweigh the financial burden.',
      question: 'What does the writer imply about desalination?',
      answer: 'Its lasting benefits can justify the high starting expense.',
      explanation: 'Mệnh đề "while... prohibitive" bị đối lập bởi ý chính "long-term... may outweigh financial burden".'
    }
  },
  {
    id: 'r-80-1',
    bandRange: '8.0–9.0',
    title: 'Nuanced Arguments & Advanced Academic Analysis',
    type: 'Advanced',
    duration: '50 phút',
    summary: 'Phân tích lập luận tinh vi, sắc thái thái độ (tone/attitude) và cấu trúc câu đa tầng.',
    theory: 'Các văn bản Band 8.0–9.0 thường mang tính tranh luận khoa học hoặc triết học, trong đó tác giả sử dụng ngôn ngữ dè dặt (hedging language: arguably, appears to, tentatively, purportedly).',
    identify: 'Câu hỏi về mục đích tác giả (Writer’s purpose), thái độ (Attitude) và suy luận đa bước.',
    steps: [
      'Phân biệt rõ: Quan điểm của chính tác giả vs. Quan điểm tác giả trích dẫn từ người khác.',
      'Chú ý các trạng từ/tính từ mang sắc thái đánh giá (flawed, compelling, premature, unwarranted).',
      'Đối chiếu sắc thái câu trả lời với mức độ khẳng định của văn bản gốc.'
    ],
    commonErrors: 'Đánh đồng quan điểm được trích dẫn với lập trường thực sự của tác giả.',
    tips: 'Nâng cao vốn từ vựng học thuật thuộc nhóm C1-C2 (hedging & stance expressions).',
    example: {
      passage: 'The study’s methodology, though ambitious in scope, suffers from a self-selection bias that tempers the generalizability of its findings.',
      question: 'What is the author’s assessment of the study?',
      answer: 'It is broad in ambition but limited in how widely its results apply.',
      explanation: '"tempers the generalizability" nghĩa là làm giảm khả năng khái quát hóa kết quả.'
    }
  }
];

// ==========================================
// 3. DỮ LIỆU ĐỀ THI MẪU READING & LISTENING
// ==========================================

const SAMPLE_READING_TEST = {
  id: 'custom-r-01',
  title: 'Academic Reading Practice: Urban Vertical Farming & Sustainability',
  source: 'IELTS Academy Original Academic Test',
  band: '6.5–7.5',
  durationMinutes: 20,
  passageTitle: 'The Rise of Urban Vertical Farming',
  paragraphs: [
    {
      label: 'Paragraph A',
      text: 'As the global population approaches 10 billion by 2050, traditional agriculture faces unprecedented pressure from climate change, soil degradation, and dwindling freshwater reserves. In response, architects and agronomists have increasingly turned to vertical farming—the practice of cultivating crops in vertically stacked layers inside controlled urban environments such as warehouses, skyscrapers, and repurposed shipping containers.'
    },
    {
      label: 'Paragraph B',
      text: 'Unlike conventional open-field farming, which relies heavily on seasonal weather patterns and vast tracts of arable land, vertical farms utilize precision technologies such as hydroponics and aeroponics. In hydroponic systems, plant roots are submerged in nutrient-rich water solutions, while aeroponics suspends roots in air and mists them periodically. These closed-loop methods can reduce water consumption by up to 95 percent compared to traditional farming, because moisture lost through transpiration is captured, condensed, and recycled back into the system.'
    },
    {
      label: 'Paragraph C',
      text: 'Proponents argue that placing food production close to urban consumers drastically shortens supply chains, thereby cutting carbon emissions associated with long-distance refrigeration and freight transport. Furthermore, because indoor environments exclude most agricultural pests, vertical farms largely eliminate the need for chemical pesticides. However, critics remain cautious about the sector’s financial viability and energy footprint. Artificial LED lighting, climate control systems, and dehumidifiers consume substantial amounts of electricity.'
    },
    {
      label: 'Paragraph D',
      text: 'Dr. Elena Rostova, a sustainability economist at the Nordic Institute, notes that vertical farming is unlikely to replace staple crops such as wheat, rice, or corn in the foreseeable future. "The energy economics simply do not yet support high-calorie, low-margin grains," she explains. Nevertheless, when powered by renewable energy sources like solar or wind, urban farms offer a resilient supplement for leafy greens, herbs, and berries—especially in arid regions or densely populated megacities vulnerable to import disruptions.'
    }
  ],
  questions: [
    {
      id: 1,
      type: 'T/F/NG',
      prompt: 'Traditional agriculture will completely run out of freshwater by the year 2050.',
      options: ['TRUE', 'FALSE', 'NOT GIVEN'],
      answer: 'NOT GIVEN',
      location: 'Paragraph A, Câu 1',
      quote: 'traditional agriculture faces unprecedented pressure from climate change, soil degradation, and dwindling freshwater reserves.',
      explanation: 'Đoạn A chỉ đề cập đến "dwindling freshwater reserves" (nguồn nước ngọt đang suy giảm), KHÔNG hề khẳng định sẽ "completely run out" (cạn kiệt hoàn toàn) vào năm 2050.',
      distractorAnalysis: 'Nhiều thí sinh nhầm chọn TRUE vì thấy mốc 2050 và cụm từ về nước ngọt. Từ khóa tuyệt đối "completely" không có cơ sở trong bài.',
      paraphrase: 'dwindling freshwater reserves ≠ completely run out of freshwater',
      vocab: ['unprecedented (adj): chưa từng có tiền lệ', 'dwindling (adj): đang suy giảm dần']
    },
    {
      id: 2,
      type: 'T/F/NG',
      prompt: 'Vertical farms recycle moisture released by plants to save water.',
      options: ['TRUE', 'FALSE', 'NOT GIVEN'],
      answer: 'TRUE',
      location: 'Paragraph B, Câu 3',
      quote: 'moisture lost through transpiration is captured, condensed, and recycled back into the system.',
      explanation: 'Thông tin khớp hoàn toàn với câu 3 của đoạn B: hơi ẩm thoát ra từ cây được thu lại, ngưng tụ và tái chế vào hệ thống.',
      distractorAnalysis: 'Không có bẫy mâu thuẫn ở câu này.',
      paraphrase: 'moisture lost through transpiration → moisture released by plants; recycled back into the system → recycle',
      vocab: ['transpiration (n): sự thoát hơi nước ở thực vật', 'condense (v): ngưng tụ']
    },
    {
      id: 3,
      type: 'Sentence Completion',
      prompt: 'In aeroponic systems, plant roots are suspended in ______ and sprayed with mist.',
      options: null,
      answer: 'air',
      location: 'Paragraph B, Câu 2',
      quote: 'while aeroponics suspends roots in air and mists them periodically.',
      explanation: 'Đáp án cần điền là danh từ nằm ngay sau "in" và trước "and mists them". Từ chính xác trong bài là "air".',
      distractorAnalysis: 'Đừng điền "water" vì đó là của hệ thống hydroponic (thủy canh), không phải aeroponic (khí canh).',
      paraphrase: 'sprayed with mist → mists them periodically',
      vocab: ['suspend (v): treo lơ lửng', 'periodically (adv): định kỳ']
    },
    {
      id: 4,
      type: 'Multiple Choice',
      prompt: 'What is the main concern raised by critics of vertical farming in Paragraph C?',
      options: [
        'A. The widespread use of chemical pesticides inside cities.',
        'B. High electricity demand and economic profitability.',
        'C. The lack of suitable warehouses and shipping containers.',
        'D. Increased carbon emissions from long-distance transport.'
      ],
      answer: 'B. High electricity demand and economic profitability.',
      location: 'Paragraph C, Câu 3–4',
      quote: 'critics remain cautious about the sector’s financial viability and energy footprint. Artificial LED lighting... consume substantial amounts of electricity.',
      explanation: 'Các nhà phê bình lo ngại về tính khả thi tài chính (financial viability) và mức tiêu thụ năng lượng/điện năng lớn.',
      distractorAnalysis: 'A sai vì bài nói loại bỏ thuốc trừ sâu. D là lợi ích được giảm chứ không phải mối lo ngại. C không được nhắc đến.',
      paraphrase: 'financial viability → economic profitability; consume substantial amounts of electricity → high electricity demand',
      vocab: ['viability (n): tính khả thi', 'energy footprint (n): dấu chân năng lượng']
    },
    {
      id: 5,
      type: 'T/F/NG',
      prompt: 'Dr. Elena Rostova believes vertical farming will soon replace wheat and rice production.',
      options: ['TRUE', 'FALSE', 'NOT GIVEN'],
      answer: 'FALSE',
      location: 'Paragraph D, Câu 1–2',
      quote: 'vertical farming is unlikely to replace staple crops such as wheat, rice, or corn in the foreseeable future.',
      explanation: 'Câu hỏi nói "will soon replace" (sẽ sớm thay thế), trái ngược hoàn toàn với "unlikely to replace... in the foreseeable future" trong bài.',
      distractorAnalysis: 'Từ "unlikely" mang nghĩa phủ định khả năng xảy ra.',
      paraphrase: 'will soon replace ≠ unlikely to replace in the foreseeable future',
      vocab: ['staple crops (n): cây lương thực chính', 'foreseeable future (n): tương lai gần']
    }
  ]
};

const LISTENING_SECTIONS = [
  {
    id: 'l-sec-1',
    section: 'Section 1',
    title: 'Everyday Conversation: Joining a Community Library',
    context: 'Cuộc hội thoại giữa nhân viên thư viện và một học viên mới muốn đăng ký thẻ thành viên.',
    duration: '03:15',
    questionTypes: ['Form Completion', 'Note Completion'],
    transcript: `Librarian: Good morning, welcome to Central City Library. How can I help you today?
Student: Hi, I’d like to register for a membership card. I just moved to the neighbourhood.
Librarian: Certainly! I just need to take down a few details. Could I have your full name, please?
Student: Yes, it’s Daniel Harper. H-A-R-P-E-R.
Librarian: Great. And what is your current residential address?
Student: I live at 42 Oakwood Avenue.
Librarian: Sorry, was that 24 or 42 Oakwood Avenue?
Student: 42 Oakwood Avenue.
Librarian: Thank you. Do you need access to the quiet study rooms on weekends?
Student: Yes, definitely. Especially on Saturday mornings to prepare for my IELTS exam.
Librarian: Alright. Our standard annual membership is 35 pounds, which includes borrowing up to eight books at a time and full digital archive access.`,
    questions: [
      {
        id: 1,
        type: 'Form Completion',
        prompt: 'Applicant Surname: Daniel ________',
        answer: 'Harper',
        timestamp: '00:22',
        transcriptLine: 'Yes, it’s Daniel Harper. H-A-R-P-E-R.',
        explanation: 'Người nói đánh vần rõ ràng từng chữ cái H-A-R-P-E-R.',
        distractor: 'Không có từ gây nhiễu ở câu này.',
        vocab: ['register (v): đăng ký', 'neighbourhood (n): khu dân cư']
      },
      {
        id: 2,
        type: 'Form Completion',
        prompt: 'Street Address: ________ Oakwood Avenue',
        answer: '42',
        timestamp: '00:36',
        transcriptLine: 'Sorry, was that 24 or 42 Oakwood Avenue? — 42 Oakwood Avenue.',
        explanation: 'Cẩn thận bẫy đảo số giữa 24 và 42. Người nói xác nhận lại là 42.',
        distractor: 'Số 24 được nhân viên hỏi nhầm (distractor kinh điển trong Section 1).',
        vocab: ['residential address (n): địa chỉ cư trú']
      },
      {
        id: 3,
        type: 'Note Completion',
        prompt: 'Standard annual membership fee: £________',
        answer: '35',
        timestamp: '00:54',
        transcriptLine: 'Our standard annual membership is 35 pounds...',
        explanation: 'Nghe rõ con số 35 pounds đi kèm với cụm từ "standard annual membership".',
        distractor: 'Số 8 ở phía sau là số lượng sách được mượn (eight books), không phải học phí.',
        vocab: ['annual membership (n): phí hội viên hằng năm', 'digital archive (n): kho lưu trữ số']
      }
    ]
  },
  {
    id: 'l-sec-2',
    section: 'Section 2',
    title: 'Everyday Monologue: Guided Tour of EcoTech Science Park',
    context: 'Bài thuyết minh của hướng dẫn viên giới thiệu các khu vực trong công viên khoa học sinh thái.',
    duration: '04:05',
    questionTypes: ['Multiple Choice', 'Map / Plan Labelling'],
    transcript: `Guide: Good afternoon everyone, and welcome to EcoTech Science Park. Before we begin our tour, I’d like to point out a few key facilities. Right behind the main entrance, you will see our Solar Pavilion, which powers over sixty percent of the park's lighting. If you walk straight north past the fountain, on your left is the Robotics Exhibition Hall. Please note that flash photography is not permitted inside the exhibition. For those who wish to grab lunch later, the Greenhouse Cafe is located on the eastern side, overlooking the botanical lake. Our final stop today is the Innovation Theatre, where a short documentary will begin at 2:30 PM.`,
    questions: [
      {
        id: 1,
        type: 'Multiple Choice',
        prompt: 'What percentage of the park’s lighting is powered by the Solar Pavilion?',
        options: ['A. Over 40%', 'B. Over 60%', 'C. Over 80%'],
        answer: 'B. Over 60%',
        timestamp: '00:18',
        transcriptLine: 'Solar Pavilion, which powers over sixty percent of the park’s lighting.',
        explanation: 'Người nói phát âm rõ cụm "over sixty percent".',
        distractor: 'Lắng nghe kỹ để không nhầm với 16% (sixteen) và 60% (sixty).',
        vocab: ['facility (n): cơ sở vật chất', 'pavilion (n): nhà triển lãm']
      },
      {
        id: 2,
        type: 'Sentence Completion',
        prompt: 'The Greenhouse Cafe is located on the ________ side of the park.',
        answer: 'eastern',
        timestamp: '00:44',
        transcriptLine: 'the Greenhouse Cafe is located on the eastern side, overlooking the botanical lake.',
        explanation: 'Từ chỉ phương hướng đi kèm trực tiếp với "side".',
        distractor: 'Chú ý không nhầm với "left" của Robotics Exhibition Hall.',
        vocab: ['overlook (v): hướng tầm nhìn ra', 'botanical (adj): thuộc về thực vật']
      }
    ]
  },
  {
    id: 'l-sec-3',
    section: 'Section 3',
    title: 'Academic Discussion: Renewable Energy Research Project',
    context: 'Hai sinh viên đại học thảo luận với giảng viên hướng dẫn về bài thuyết trình năng lượng tái tạo.',
    duration: '04:30',
    questionTypes: ['Multiple Choice', 'Matching'],
    transcript: `Tutor: So, how is your group presentation on offshore wind energy progressing, Maya and Liam?
Maya: It’s going well overall. We initially wanted to cover both solar and wind, but we realised that was far too broad for a fifteen-minute talk.
Liam: Right, so we narrowed it down specifically to floating offshore turbines in the North Sea.
Tutor: That’s a wise decision. Depth of analysis is always better than breadth. Have you divided the literature review yet?
Maya: Yes, I am analysing the environmental impact on marine ecosystems, while Liam is focusing on maintenance costs and grid integration.`,
    questions: [
      {
        id: 1,
        type: 'Multiple Choice',
        prompt: 'Why did the students decide not to include solar energy in their presentation?',
        options: [
          'A. There was insufficient research data available.',
          'B. The topic would be too broad for the time limit.',
          'C. Their tutor asked them to exclude it.'
        ],
        answer: 'B. The topic would be too broad for the time limit.',
        timestamp: '00:14',
        transcriptLine: 'we realised that was far too broad for a fifteen-minute talk.',
        explanation: 'Maya giải thích lý do thu hẹp đề tài vì thời lượng thuyết trình chỉ có 15 phút.',
        distractor: 'A và C không hề được đề cập trong cuộc hội thoại.',
        vocab: ['narrow down (phr.v): thu hẹp phạm vi', 'breadth (n): bề rộng']
      }
    ]
  },
  {
    id: 'l-sec-4',
    section: 'Section 4',
    title: 'Academic Lecture: The Evolution of Ancient Writing Systems',
    context: 'Bài giảng đại học về sự phát triển của chữ viết hình nêm (Cuneiform) và tác động đến thương mại.',
    duration: '05:10',
    questionTypes: ['Note Completion', 'Table Completion'],
    transcript: `Lecturer: Today we will examine the emergence of early writing systems in ancient Mesopotamia. Contrary to popular belief, writing did not originally develop for poetry or literature. Instead, archaeologists have demonstrated that cuneiform evolved primarily as an accounting tool around 3200 BCE. Merchants needed a reliable method to record transactions of grain, livestock, and textiles. Scribes pressed a wedge-shaped reed stylus into soft clay tablets, which were then baked in the sun to create permanent records.`,
    questions: [
      {
        id: 1,
        type: 'Note Completion',
        prompt: 'Early cuneiform writing originally served as an ________ tool.',
        answer: 'accounting',
        timestamp: '00:20',
        transcriptLine: 'archaeologists have demonstrated that cuneiform evolved primarily as an accounting tool around 3200 BCE.',
        explanation: 'Đáp án là tính từ/danh động từ "accounting" nằm ngay sau "an" và trước "tool".',
        distractor: 'Người nói phủ nhận "poetry or literature" ngay câu trước để tạo bẫy.',
        vocab: ['emergence (n): sự xuất hiện', 'accounting tool (n): công cụ kế toán']
      },
      {
        id: 2,
        type: 'Note Completion',
        prompt: 'Merchants used clay tablets to record transactions such as grain, ________, and textiles.',
        answer: 'livestock',
        timestamp: '00:31',
        transcriptLine: 'to record transactions of grain, livestock, and textiles.',
        explanation: 'Nằm ở giữa danh sách liệt kê 3 món hàng.',
        distractor: 'Chú ý nghe đúng chính tả từ "livestock" (gia súc).',
        vocab: ['livestock (n): gia súc', 'permanent record (n): hồ sơ lâu dài']
      }
    ]
  }
];

// ==========================================
// 4. THƯ VIỆN CAMBRIDGE IELTS 10 - 21
// ==========================================

const generateCambridgeBooks = () => {
  const books = [];
  for (let num = 21; num >= 10; num--) {
    books.push({
      book: `Cambridge IELTS ${num}`,
      number: num,
      year: 2004 + num,
      tests: [1, 2, 3, 4].map((t) => ({
        id: `cam-${num}-t${t}`,
        name: `Test ${t}`,
        readingStatus: num === 19 && t === 1 ? 'Completed' : num === 18 && t === 2 ? 'In Progress' : 'Not Started',
        readingScore: num === 19 && t === 1 ? '32/40 (7.5)' : null,
        listeningStatus: num === 19 && t === 1 ? 'Completed' : 'Not Started',
        listeningScore: num === 19 && t === 1 ? '30/40 (7.0)' : null,
        duration: '60 phút',
        difficulty: num >= 18 ? 'High (Band 6.5–8.5)' : 'Standard (Band 5.5–7.5)'
      }))
    });
  }
  return books;
};

// ==========================================
// 5. DỮ LIỆU TỪ VỰNG HỌC THUẬT THEO CHỦ ĐỀ
// ==========================================

const VOCABULARY_TOPICS = [
  'All', 'Education', 'Environment', 'Technology', 'Science', 'Health', 'Society', 'History', 'Business', 'Psychology', 'Culture'
];

const INITIAL_VOCAB = [
  {
    id: 'v1',
    word: 'Mitigate',
    ipa: '/ˈmɪt.ɪ.ɡeɪt/',
    pos: 'verb',
    topic: 'Environment',
    meaning: 'Làm giảm nhẹ, làm dịu bớt (tác động tiêu cực)',
    synonyms: 'alleviate, reduce, lessen, ease',
    collocations: 'mitigate climate change, mitigate the risk',
    wordForms: 'mitigation (n), mitigating (adj)',
    example: 'Governments must introduce stricter carbon taxes to mitigate the effects of global warming.',
    status: 'review'
  },
  {
    id: 'v2',
    word: 'Ubiquitous',
    ipa: '/juːˈbɪk.wɪ.təs/',
    pos: 'adj',
    topic: 'Technology',
    meaning: 'Có mặt ở khắp mọi nơi, phổ biến rộng rãi',
    synonyms: 'omnipresent, pervasive, universal',
    collocations: 'ubiquitous technology, become ubiquitous',
    wordForms: 'ubiquity (n)',
    example: 'Smartphones have become ubiquitous in modern urban education.',
    status: 'known'
  },
  {
    id: 'v3',
    word: 'Pedagogy',
    ipa: '/ˈped.ə.ɡɒdʒ.i/',
    pos: 'noun',
    topic: 'Education',
    meaning: 'Phương pháp sư phạm, khoa học giảng dạy',
    synonyms: 'teaching method, instructional approach',
    collocations: 'modern pedagogy, innovative pedagogy',
    wordForms: 'pedagogical (adj)',
    example: 'Digital classrooms are transforming traditional pedagogy around the world.',
    status: 'review'
  },
  {
    id: 'v4',
    word: 'Disparity',
    ipa: '/dɪˈspær.ə.ti/',
    pos: 'noun',
    topic: 'Society',
    meaning: 'Sự chênh lệch, bất bình đẳng rõ rệt',
    synonyms: 'inequality, gap, discrepancy, imbalance',
    collocations: 'economic disparity, wide disparity between',
    wordForms: 'disparate (adj)',
    example: 'There remains a stark disparity in healthcare access between rural and urban areas.',
    status: 'review'
  },
  {
    id: 'v5',
    word: 'Cognitive',
    ipa: '/ˈkɒɡ.nə.tɪv/',
    pos: 'adj',
    topic: 'Psychology',
    meaning: 'Thuộc về nhận thức, tư duy',
    synonyms: 'mental, intellectual, perceptual',
    collocations: 'cognitive development, cognitive bias',
    wordForms: 'cognition (n), cognitively (adv)',
    example: 'Regular physical exercise is strongly linked to improved cognitive function in older adults.',
    status: 'known'
  },
  {
    id: 'v6',
    word: 'Lucrative',
    ipa: '/ˈluː.krə.tɪv/',
    pos: 'adj',
    topic: 'Business',
    meaning: 'Sinh lợi cao, mang lại nhiều lợi nhuận',
    synonyms: 'profitable, rewarding, gainful',
    collocations: 'lucrative market, lucrative career',
    wordForms: 'lucratively (adv)',
    example: 'Renewable energy has emerged as a highly lucrative sector for institutional investors.',
    status: 'review'
  },
  {
    id: 'v7',
    word: 'Empirical',
    ipa: '/ɪmˈpɪr.ɪ.kəl/',
    pos: 'adj',
    topic: 'Science',
    meaning: 'Dựa trên thực nghiệm, quan sát thực tế',
    synonyms: 'experimental, observational, evidence-based',
    collocations: 'empirical evidence, empirical study',
    wordForms: 'empirically (adv)',
    example: 'The theory cannot be accepted until researchers provide sufficient empirical evidence.',
    status: 'review'
  },
  {
    id: 'v8',
    word: 'Sedentary',
    ipa: '/ˈsed.ən.tər.i/',
    pos: 'adj',
    topic: 'Health',
    meaning: 'Ít vận động, ngồi nhiều một chỗ',
    synonyms: 'inactive, stationary, desk-bound',
    collocations: 'sedentary lifestyle, sedentary job',
    wordForms: 'sedentariness (n)',
    example: 'A sedentary lifestyle significantly increases the risk of cardiovascular disease.',
    status: 'known'
  },
  {
    id: 'v9',
    word: 'Chronological',
    ipa: '/ˌkrɒn.əˈlɒdʒ.ɪ.kəl/',
    pos: 'adj',
    topic: 'History',
    meaning: 'Theo trình tự thời gian',
    synonyms: 'sequential, ordered in time',
    collocations: 'chronological order, chronological sequence',
    wordForms: 'chronology (n)',
    example: 'The museum presents European industrial artefacts in strict chronological order.',
    status: 'known'
  },
  {
    id: 'v10',
    word: 'Heritage',
    ipa: '/ˈher.ɪ.tɪdʒ/',
    pos: 'noun',
    topic: 'Culture',
    meaning: 'Di sản (văn hóa, lịch sử)',
    synonyms: 'legacy, tradition, cultural inheritance',
    collocations: 'cultural heritage, preserve heritage',
    wordForms: 'N/A',
    example: 'Tourism funding plays a vital role in preserving the region’s architectural heritage.',
    status: 'review'
  }
];

// ==========================================
// 6. COMPONENT BIỂU ĐỒ SVG TIẾN ĐỘ HỌC TẬP
// ==========================================

const ProgressLineChart = ({ data, darkMode }) => {
  const width = 560;
  const height = 210;
  const padX = 42;
  const padY = 26;
  const chartW = width - padX * 2;
  const chartH = height - padY * 2;

  const getY = (band) => padY + chartH - ((band - 4) / 5) * chartH;
  const getX = (idx) => padX + (idx / Math.max(data.length - 1, 1)) * chartW;

  const readingPoints = data.map((d, i) => `${getX(i)},${getY(d.reading)}`).join(' ');
  const listeningPoints = data.map((d, i) => `${getX(i)},${getY(d.listening)}`).join(' ');

  return (
    <div className="w-full overflow-x-auto">
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto min-w-[320px]">
        {[4, 5, 6, 7, 8, 9].map((band) => {
          const y = getY(band);
          return (
            <g key={band}>
              <line
                x1={padX}
                y1={y}
                x2={width - padX}
                y2={y}
                stroke={darkMode ? 'rgba(255,255,255,0.08)' : 'rgba(7,20,38,0.08)'}
                strokeDasharray="4 4"
              />
              <text
                x={padX - 10}
                y={y + 4}
                textAnchor="end"
                fontSize="11"
                fill={darkMode ? '#94a3b8' : '#64748b'}
              >
                {band}.0
              </text>
            </g>
          );
        })}

        <polyline
          fill="none"
          stroke="#258BFF"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={readingPoints}
        />
        <polyline
          fill="none"
          stroke="#10b981"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={listeningPoints}
        />

        {data.map((d, i) => (
          <g key={i}>
            <circle cx={getX(i)} cy={getY(d.reading)} r="4.5" fill="#258BFF" />
            <circle cx={getX(i)} cy={getY(d.listening)} r="4.5" fill="#10b981" />
            <text
              x={getX(i)}
              y={height - 6}
              textAnchor="middle"
              fontSize="11"
              fill={darkMode ? '#94a3b8' : '#64748b'}
            >
              {d.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
};

// ==========================================
// 7. COMPONENT AUDIO PLAYER THỰC TẾ (WEB SPEECH API + CUSTOM AUDIO)
// ==========================================

const RealAudioPlayer = ({ transcript, title, strictMode = false, darkMode }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(0.9);
  const [isMuted, setIsMuted] = useState(false);
  const [customAudioUrl, setCustomAudioUrl] = useState('');
  const [hasPlayedOnce, setHasPlayedOnce] = useState(false);
  const audioRef = useRef(null);
  const intervalRef = useRef(null);

  const estimatedSeconds = Math.max(25, Math.round(transcript.split(' ').length * 0.42));

  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [transcript]);

  const stopPlayback = () => {
    if (customAudioUrl && audioRef.current) {
      audioRef.current.pause();
    } else if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    if (intervalRef.current) clearInterval(intervalRef.current);
    setIsPlaying(false);
  };

  const togglePlay = () => {
    if (isPlaying) {
      stopPlayback();
      return;
    }
    if (strictMode && hasPlayedOnce && progress >= 99) {
      return;
    }

    if (customAudioUrl && audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
      audioRef.current.play().catch(() => {});
      setIsPlaying(true);
      setHasPlayedOnce(true);
      return;
    }

    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(transcript);
      utterance.lang = 'en-GB';
      utterance.rate = 0.94;
      utterance.volume = isMuted ? 0 : volume;

      utterance.onend = () => {
        setIsPlaying(false);
        setProgress(100);
        if (intervalRef.current) clearInterval(intervalRef.current);
      };

      utterance.onerror = () => {
        setIsPlaying(false);
        if (intervalRef.current) clearInterval(intervalRef.current);
      };

      setProgress(0);
      setIsPlaying(true);
      setHasPlayedOnce(true);
      window.speechSynthesis.speak(utterance);

      const startTime = Date.now();
      intervalRef.current = setInterval(() => {
        const elapsed = (Date.now() - startTime) / 1000;
        const pct = Math.min(99, (elapsed / estimatedSeconds) * 100);
        setProgress(pct);
      }, 300);
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      stopPlayback();
      setCustomAudioUrl(url);
      setProgress(0);
    }
  };

  return (
    <div className={`rounded-2xl border p-4 sm:p-5 ${darkMode ? 'bg-[#0D1D35] border-slate-700/80' : 'bg-slate-50 border-slate-200'}`}>
      {customAudioUrl && (
        <audio
          ref={audioRef}
          src={customAudioUrl}
          onTimeUpdate={(e) => {
            const el = e.currentTarget;
            if (el.duration) setProgress((el.currentTime / el.duration) * 100);
          }}
          onEnded={() => {
            setIsPlaying(false);
            setProgress(100);
          }}
        />
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-3">
          <button
            onClick={togglePlay}
            className="w-12 h-12 rounded-xl bg-[#258BFF] hover:bg-blue-600 text-white flex items-center justify-center shadow-lg shadow-blue-500/25 transition-all shrink-0 active:scale-95"
            aria-label={isPlaying ? 'Tạm dừng audio' : 'Phát audio'}
          >
            {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
          </button>
          <div>
            <p className="text-sm font-semibold line-clamp-1">{title}</p>
            <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              {customAudioUrl ? 'Custom Audio File' : 'Live English Voice Engine (en-GB)'}
              {strictMode && ' • Chế độ thi thật (Không tua lại)'}
            </p>
          </div>
        </div>

        <label className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-lg border cursor-pointer transition-colors ${darkMode ? 'border-slate-700 hover:bg-slate-800 text-slate-300' : 'border-slate-300 hover:bg-white text-slate-600'}`}>
          <Upload className="w-3.5 h-3.5" />
          Tải Audio MP3 riêng
          <input type="file" accept="audio/*" onChange={handleFileUpload} className="hidden" />
        </label>
      </div>

      <div className="flex items-center gap-3">
        <div className={`relative flex-1 h-2.5 rounded-full overflow-hidden ${darkMode ? 'bg-slate-800' : 'bg-slate-200'}`}>
          <div
            className="absolute top-0 left-0 h-full bg-[#258BFF] transition-all duration-300 rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => setIsMuted(!isMuted)}
            className={`p-1.5 rounded-lg ${darkMode ? 'hover:bg-slate-800 text-slate-300' : 'hover:bg-slate-200 text-slate-600'}`}
          >
            {isMuted || volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={isMuted ? 0 : volume}
            onChange={(e) => {
              const v = parseFloat(e.target.value);
              setVolume(v);
              if (v > 0) setIsMuted(false);
              if (audioRef.current) audioRef.current.volume = v;
            }}
            className="w-20 accent-[#258BFF]"
          />
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 8. ỨNG DỤNG CHÍNH: IELTS ACADEMY
// ==========================================

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    try {
      const saved = localStorage.getItem('ielts_dark_mode');
      return saved ? JSON.parse(saved) : true;
    } catch {
      return true;
    }
  });

  const [activeTab, setActiveTab] = useState('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // User Profile & Persistence
  const [targetBand, setTargetBand] = useState(7.5);
  const [learnerName, setLearnerName] = useState('Minh Anh');
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [importModalOpen, setImportModalOpen] = useState(false);
  const [importJsonText, setImportJsonText] = useState('');
  const [importStatus, setImportStatus] = useState('');

  // History & Progress
  const [history, setHistory] = useState(() => {
    try {
      const saved = localStorage.getItem('ielts_history');
      if (saved) return JSON.parse(saved);
    } catch {}
    return [
      { id: 'h1', date: '28/12/2026', skill: 'Reading', title: 'Urban Vertical Farming', raw: '4/5', band: 7.0, status: 'Completed' },
      { id: 'h2', date: '26/12/2026', skill: 'Listening', title: 'Section 1 – Library Membership', raw: '3/3', band: 7.5, status: 'Completed' },
      { id: 'h3', date: '23/12/2026', skill: 'Reading', title: 'True / False / Not Given Drill', raw: '3/5', band: 6.0, status: 'Completed' }
    ];
  });

  // Reading State
  const [selectedBandFilter, setSelectedBandFilter] = useState('All');
  const [activeLesson, setActiveLesson] = useState(READING_ROADMAP[0]);
  const [readingMode, setReadingMode] = useState('roadmap'); // roadmap | practice
  const [readingAnswers, setReadingAnswers] = useState({});
  const [flaggedQuestions, setFlaggedQuestions] = useState({});
  const [highlightedParas, setHighlightedParas] = useState({});
  const [readingSubmitted, setReadingSubmitted] = useState(false);

  // Listening State
  const [activeListeningId, setActiveListeningId] = useState(LISTENING_SECTIONS[0].id);
  const [listeningAnswers, setListeningAnswers] = useState({});
  const [showTranscript, setShowTranscript] = useState(false);
  const [listeningSubmitted, setListeningSubmitted] = useState(false);
  const [strictListening, setStrictListening] = useState(false);

  // Cambridge Library State
  const [cambridgeBooks, setCambridgeBooks] = useState(generateCambridgeBooks);
  const [camSearch, setCamSearch] = useState('');
  const [camViewMode, setCamViewMode] = useState('grid');
  const [camSkillFilter, setCamSkillFilter] = useState('All');

  // Practice Mock Test State
  const [mockStarted, setMockStarted] = useState(false);
  const [mockTimeLeft, setMockTimeLeft] = useState(60 * 60);
  const [mockAnswers, setMockAnswers] = useState({});
  const [mockSubmitted, setMockSubmitted] = useState(false);

  // Vocabulary State
  const [vocabList, setVocabList] = useState(INITIAL_VOCAB);
  const [vocabTopic, setVocabTopic] = useState('All');
  const [flashcardMode, setFlashcardMode] = useState(false);
  const [cardIndex, setCardIndex] = useState(0);
  const [cardFlipped, setCardFlipped] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem('ielts_dark_mode', JSON.stringify(darkMode));
    } catch {}
  }, [darkMode]);

  useEffect(() => {
    try {
      localStorage.setItem('ielts_history', JSON.stringify(history));
    } catch {}
  }, [history]);

  // Timer for Practice Mock Test
  useEffect(() => {
    if (!mockStarted || mockSubmitted) return;
    const timer = setInterval(() => {
      setMockTimeLeft((prev) => {
        if (prev <= 1) {
          setMockSubmitted(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [mockStarted, mockSubmitted]);

  const formatTime = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const chartData = [
    { label: 'Tuần 1', reading: 5.5, listening: 5.5 },
    { label: 'Tuần 2', reading: 6.0, listening: 6.0 },
    { label: 'Tuần 3', reading: 6.0, listening: 6.5 },
    { label: 'Tuần 4', reading: 6.5, listening: 6.5 },
    { label: 'Hiện tại', reading: 7.0, listening: 7.5 }
  ];

  const avgReading = useMemo(() => {
    const items = history.filter((h) => h.skill === 'Reading');
    if (!items.length) return 0;
    return (items.reduce((a, b) => a + b.band, 0) / items.length).toFixed(1);
  }, [history]);

  const avgListening = useMemo(() => {
    const items = history.filter((h) => h.skill === 'Listening');
    if (!items.length) return 0;
    return (items.reduce((a, b) => a + b.band, 0) / items.length).toFixed(1);
  }, [history]);

  const activeListening = LISTENING_SECTIONS.find((s) => s.id === activeListeningId) || LISTENING_SECTIONS[0];

  const filteredVocab = vocabList.filter((v) => vocabTopic === 'All' || v.topic === vocabTopic);

  const handleSubmitReading = () => {
    let correct = 0;
    SAMPLE_READING_TEST.questions.forEach((q) => {
      const userAns = (readingAnswers[q.id] || '').trim().toLowerCase();
      if (userAns === q.answer.trim().toLowerCase()) correct++;
    });
    const band = convertReadingBand(correct, SAMPLE_READING_TEST.questions.length);
    setReadingSubmitted(true);
    setHistory((prev) => [
      {
        id: `h-${Date.now()}`,
        date: new Date().toLocaleDateString('vi-VN'),
        skill: 'Reading',
        title: 'Urban Vertical Farming (Practice)',
        raw: `${correct}/${SAMPLE_READING_TEST.questions.length}`,
        band,
        status: 'Completed'
      },
      ...prev
    ]);
  };

  const handleSubmitListening = () => {
    let correct = 0;
    activeListening.questions.forEach((q) => {
      const userAns = (listeningAnswers[`${activeListening.id}-${q.id}`] || '').trim().toLowerCase();
      if (userAns === q.answer.trim().toLowerCase()) correct++;
    });
    const band = convertListeningBand(correct, activeListening.questions.length);
    setListeningSubmitted(true);
    setHistory((prev) => [
      {
        id: `h-${Date.now()}`,
        date: new Date().toLocaleDateString('vi-VN'),
        skill: 'Listening',
        title: activeListening.title,
        raw: `${correct}/${activeListening.questions.length}`,
        band,
        status: 'Completed'
      },
      ...prev
    ]);
  };

  const handleImportCambridge = () => {
    try {
      const parsed = JSON.parse(importJsonText);
      const newEntry = {
        book: parsed.book || `Custom IELTS Book ${cambridgeBooks.length + 1}`,
        number: parsed.number || 22,
        year: 2026,
        tests: [
          {
            id: `custom-${Date.now()}`,
            name: parsed.testName || 'Imported Test 1',
            readingStatus: 'Not Started',
            readingScore: null,
            listeningStatus: 'Not Started',
            listeningScore: null,
            duration: '60 phút',
            difficulty: parsed.difficulty || 'Custom Imported'
          }
        ]
      };
      setCambridgeBooks((prev) => [newEntry, ...prev]);
      setImportStatus('Đã nhập dữ liệu đề thi thành công!');
      setImportJsonText('');
      setTimeout(() => {
        setImportStatus('');
        setImportModalOpen(false);
      }, 1200);
    } catch {
      setImportStatus('Lỗi định dạng JSON. Vui lòng kiểm tra lại cấu trúc.');
    }
  };

  const navItems = [
    { id: 'dashboard', label: 'Trang chủ', icon: LayoutDashboard },
    { id: 'reading', label: 'Reading', icon: BookOpen },
      { id: 'writing', label: 'Writing', icon: FileCheck2 },
  { id: 'speaking', label: 'Speaking', icon: Sparkles },
    { id: 'listening', label: 'Listening', icon: Headphones },
    { id: 'library', label: 'Thư viện Cambridge', icon: Library },
    { id: 'practice', label: 'Thi thử (Mock)', icon: FileCheck2 },
    { id: 'explanation', label: 'Phân tích đáp án', icon: Sparkles },
    { id: 'vocabulary', label: 'Từ vựng & Tiến độ', icon: BookMarked }
  ];

  // Theme helper classes
  const bgMain = darkMode ? 'bg-[#071426] text-white' : 'bg-[#F5F7FB] text-[#071426]';
  const cardCls = darkMode
    ? 'bg-[#0D1D35] border border-slate-800/90 shadow-xl shadow-black/20'
    : 'bg-white border border-slate-200/90 shadow-sm';
  const subText = darkMode ? 'text-slate-400' : 'text-slate-500';
  const borderCls = darkMode ? 'border-slate-800' : 'border-slate-200';

  return (
    <div className={`min-h-screen flex flex-col lg:flex-row transition-colors duration-200 font-sans ${bgMain}`}>
      {/* SIDEBAR NAVIGATION (DESKTOP) */}
      <aside className={`hidden lg:flex flex-col w-64 shrink-0 border-r ${darkMode ? 'bg-[#071426] border-slate-800' : 'bg-white border-slate-200'} sticky top-0 h-screen`}>
        <div className="p-6 flex items-center gap-3 border-b border-transparent">
          <div className="w-10 h-10 rounded-xl bg-[#258BFF] flex items-center justify-center text-white shadow-lg shadow-blue-500/30">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-bold tracking-tight text-base leading-none">IELTS ACADEMY</h1>
            <p className={`text-[11px] font-medium mt-1 ${subText}`}>Reading & Listening</p>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  active
                    ? 'bg-[#258BFF] text-white shadow-md shadow-blue-500/20'
                    : darkMode
                    ? 'text-slate-300 hover:bg-[#0D1D35]'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Icon className="w-4.5 h-4.5" />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className={`p-4 m-3 rounded-2xl border ${darkMode ? 'bg-[#0D1D35] border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-[#258BFF]">Mục tiêu Band</span>
            <span className="text-xs font-bold">{targetBand.toFixed(1)}</span>
          </div>
          <input
            type="range"
            min="5.0"
            max="9.0"
            step="0.5"
            value={targetBand}
            onChange={(e) => setTargetBand(parseFloat(e.target.value))}
            className="w-full accent-[#258BFF]"
          />
          <button
            onClick={() => setAuthModalOpen(true)}
            className="w-full mt-3 flex items-center justify-center gap-2 text-xs font-semibold py-2 rounded-lg bg-[#258BFF]/15 text-[#258BFF] hover:bg-[#258BFF]/25 transition-colors"
          >
            <Database className="w-3.5 h-3.5" />
            Đồng bộ Supabase
          </button>
        </div>
      </aside>

      {/* MOBILE / IPAD TOP BAR */}
      <header className={`lg:hidden sticky top-0 z-30 flex items-center justify-between px-4 py-3 border-b backdrop-blur-md ${darkMode ? 'bg-[#071426]/90 border-slate-800' : 'bg-white/90 border-slate-200'}`}>
        <div className="flex items-center gap-2.5">
          <button onClick={() => setMobileMenuOpen(true)} className="p-2 rounded-lg hover:bg-slate-500/10">
            <Menu className="w-5 h-5" />
          </button>
          <span className="font-bold text-sm tracking-tight">IELTS ACADEMY</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-lg border border-slate-500/20"
            aria-label="Đổi giao diện Sáng / Tối"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
          </button>
          <button onClick={() => setAuthModalOpen(true)} className="p-2 rounded-lg bg-[#258BFF] text-white">
            <User className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* MOBILE DRAWER */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-black/60" onClick={() => setMobileMenuOpen(false)} />
          <div className={`relative w-72 max-w-[85vw] h-full p-5 flex flex-col ${darkMode ? 'bg-[#071426]' : 'bg-white'}`}>
            <div className="flex items-center justify-between pb-4 border-b border-slate-500/20">
              <span className="font-bold">IELTS ACADEMY</span>
              <button onClick={() => setMobileMenuOpen(false)}><X className="w-5 h-5" /></button>
            </div>
            <nav className="mt-4 space-y-1.5 flex-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium ${
                      activeTab === item.id ? 'bg-[#258BFF] text-white' : darkMode ? 'text-slate-300' : 'text-slate-700'
                    }`}
                  >
                    <Icon className="w-4.5 h-4.5" />
                    {item.label}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      )}

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* DESKTOP TOP HEADER */}
        <header className={`hidden lg:flex items-center justify-between px-8 py-4 border-b sticky top-0 z-20 backdrop-blur-md ${darkMode ? 'bg-[#071426]/85 border-slate-800' : 'bg-white/85 border-slate-200'}`}>
          <div>
            <h2 className="text-lg font-bold">
              {navItems.find((n) => n.id === activeTab)?.label}
            </h2>
            <p className={`text-xs ${subText}`}>Academic Reading & Listening Platform • Band 4.0 – 9.0</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-medium transition-colors ${darkMode ? 'border-slate-700 hover:bg-[#0D1D35]' : 'border-slate-200 hover:bg-slate-100'}`}
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
              {darkMode ? 'Light Mode' : 'Dark Mode'}
            </button>
            <button
              onClick={() => setAuthModalOpen(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0D1D35] dark:bg-slate-800 text-white text-xs font-semibold border border-slate-700 hover:border-[#258BFF] transition-colors"
            >
              <User className="w-4 h-4 text-[#258BFF]" />
              {learnerName}
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-6">
          {/* ================= 1. DASHBOARD ================= */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              <div className={`rounded-3xl p-6 sm:p-8 text-white bg-gradient-to-br from-[#0D1D35] via-[#0E2A52] to-[#258BFF] relative overflow-hidden`}>
                <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold bg-white/15 px-3 py-1 rounded-full mb-3">
                      <Sparkles className="w-3.5 h-3.5" /> Chào mừng trở lại, {learnerName}
                    </span>
                    <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
                      Sẵn sàng chinh phục Band {targetBand.toFixed(1)} hôm nay?
                    </h1>
                    <p className="text-blue-100 text-sm mt-2 max-w-xl">
                      Lộ trình cá nhân hóa tập trung vào IELTS Academic Reading & Listening với giải thích chi tiết từng bằng chứng.
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setActiveTab('reading');
                      setReadingMode('practice');
                    }}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-white text-[#071426] font-bold text-sm shadow-xl hover:bg-blue-50 transition-all shrink-0"
                  >
                    Continue Learning
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* KPI CARDS */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: 'Mục tiêu Band', value: targetBand.toFixed(1), sub: 'Academic Target', icon: Target, color: 'text-[#258BFF]' },
                  { label: 'Reading Trung bình', value: avgReading, sub: 'Band Score', icon: BookOpen, color: 'text-blue-400' },
                  { label: 'Listening Trung bình', value: avgListening, sub: 'Band Score', icon: Headphones, color: 'text-emerald-400' },
                  { label: 'Bài đã hoàn thành', value: history.length, sub: 'Lessons & Tests', icon: CheckCircle2, color: 'text-amber-400' }
                ].map((stat, idx) => {
                  const Icon = stat.icon;
                  return (
                    <div key={idx} className={`rounded-2xl p-5 ${cardCls}`}>
                      <div className="flex items-center justify-between mb-3">
                        <span className={`text-xs font-medium ${subText}`}>{stat.label}</span>
                        <Icon className={`w-5 h-5 ${stat.color}`} />
                      </div>
                      <p className="text-2xl sm:text-3xl font-bold">{stat.value}</p>
                      <p className={`text-xs mt-1 ${subText}`}>{stat.sub}</p>
                    </div>
                  );
                })}
              </div>

              {/* CHART & RECOMMENDED */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className={`lg:col-span-2 rounded-2xl p-6 ${cardCls}`}>
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="font-bold text-base">Biểu đồ tiến độ học tập</h3>
                      <p className={`text-xs ${subText}`}>Theo dõi điểm Band Reading & Listening theo tuần</p>
                    </div>
                    <div className="flex items-center gap-4 text-xs font-medium">
                      <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#258BFF]" /> Reading</span>
                      <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Listening</span>
                    </div>
                  </div>
                  <ProgressLineChart data={chartData} darkMode={darkMode} />
                </div>

                <div className={`rounded-2xl p-6 flex flex-col justify-between ${cardCls}`}>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#258BFF]">Đề xuất tiếp theo</span>
                    <h3 className="font-bold text-lg mt-2">True / False / Not Given & Bẫy từ khóa</h3>
                    <p className={`text-sm mt-2 ${subText}`}>
                      Dựa trên lịch sử luyện tập, bạn nên củng cố kỹ năng phân biệt giữa FALSE và NOT GIVEN trong các đoạn văn Band 5.0–6.5.
                    </p>
                    <div className="mt-4 space-y-2 text-xs">
                      <div className="flex items-center gap-2"><Clock className="w-4 h-4 text-[#258BFF]" /> Thời lượng: 35 phút</div>
                      <div className="flex items-center gap-2"><Layers className="w-4 h-4 text-[#258BFF]" /> Bao gồm: Lý thuyết + 5 câu thực hành</div>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      setActiveLesson(READING_ROADMAP[2]);
                      setActiveTab('reading');
                      setReadingMode('roadmap');
                    }}
                    className="mt-6 w-full py-3 rounded-xl bg-[#258BFF] hover:bg-blue-600 text-white font-semibold text-sm transition-colors"
                  >
                    Bắt đầu bài học ngay
                  </button>
                </div>
              </div>

              {/* PRACTICE HISTORY */}
              <div className={`rounded-2xl p-6 ${cardCls}`}>
                <h3 className="font-bold text-base mb-4">Lịch sử luyện tập gần đây</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead>
                      <tr className={`border-b text-xs uppercase ${borderCls} ${subText}`}>
                        <th className="py-3 pr-4">Ngày</th>
                        <th className="py-3 pr-4">Kỹ năng</th>
                        <th className="py-3 pr-4">Bài học / Đề thi</th>
                        <th className="py-3 pr-4">Điểm thô</th>
                        <th className="py-3 pr-4">Band</th>
                        <th className="py-3">Trạng thái</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-500/10">
                      {history.map((item) => (
                        <tr key={item.id}>
                          <td className={`py-3.5 pr-4 whitespace-nowrap ${subText}`}>{item.date}</td>
                          <td className="py-3.5 pr-4">
                            <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${item.skill === 'Reading' ? 'bg-blue-500/15 text-[#258BFF]' : 'bg-emerald-500/15 text-emerald-500'}`}>
                              {item.skill}
                            </span>
                          </td>
                          <td className="py-3.5 pr-4 font-medium">{item.title}</td>
                          <td className="py-3.5 pr-4">{item.raw}</td>
                          <td className="py-3.5 pr-4 font-bold text-[#258BFF]">{item.band.toFixed(1)}</td>
                          <td className="py-3.5">
                            <span className="inline-flex items-center gap-1 text-xs text-emerald-500 font-medium">
                              <CheckCircle2 className="w-3.5 h-3.5" /> Hoàn thành
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
{activeTab === 'writing' && <WritingTab />}
{activeTab === 'speaking' && <SpeakingTab />}
          {/* ================= 2. READING ================= */}
          {activeTab === 'reading' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className={`inline-flex p-1 rounded-xl border ${darkMode ? 'bg-[#0D1D35] border-slate-800' : 'bg-white border-slate-200'}`}>
                  <button
                    onClick={() => setReadingMode('roadmap')}
                    className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${readingMode === 'roadmap' ? 'bg-[#258BFF] text-white' : subText}`}
                  >
                    Lộ trình Band 4.0–9.0
                  </button>
                  <button
                    onClick={() => setReadingMode('practice')}
                    className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${readingMode === 'practice' ? 'bg-[#258BFF] text-white' : subText}`}
                  >
                    Thực hành Split-Screen
                  </button>
                </div>

                {readingMode === 'roadmap' && (
                  <div className="flex flex-wrap gap-2">
                    {['All', '4.0–4.5', '5.0–5.5', '6.0–6.5', '7.0–7.5', '8.0–9.0'].map((b) => (
                      <button
                        key={b}
                        onClick={() => setSelectedBandFilter(b)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                          selectedBandFilter === b
                            ? 'bg-[#258BFF] text-white border-[#258BFF]'
                            : darkMode
                            ? 'border-slate-700 text-slate-300 hover:bg-[#0D1D35]'
                            : 'border-slate-200 text-slate-600 hover:bg-white'
                        }`}
                      >
                        {b === 'All' ? 'Tất cả Band' : `Band ${b}`}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {readingMode === 'roadmap' ? (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  <div className="lg:col-span-5 space-y-3">
                    {READING_ROADMAP.filter((l) => selectedBandFilter === 'All' || l.bandRange === selectedBandFilter).map((lesson) => (
                      <button
                        key={lesson.id}
                        onClick={() => setActiveLesson(lesson)}
                        className={`w-full text-left p-5 rounded-2xl border transition-all ${
                          activeLesson.id === lesson.id
                            ? 'border-[#258BFF] bg-[#258BFF]/10'
                            : darkMode
                            ? 'bg-[#0D1D35] border-slate-800 hover:border-slate-700'
                            : 'bg-white border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#258BFF]/15 text-[#258BFF]">
                            Band {lesson.bandRange}
                          </span>
                          <span className={`text-xs ${subText}`}>{lesson.duration}</span>
                        </div>
                        <h4 className="font-bold text-sm">{lesson.title}</h4>
                        <p className={`text-xs mt-1.5 line-clamp-2 ${subText}`}>{lesson.summary}</p>
                      </button>
                    ))}
                  </div>

                  <div className={`lg:col-span-7 rounded-2xl p-6 space-y-5 ${cardCls}`}>
                    <div>
                      <span className="text-xs font-bold text-[#258BFF]">Band {activeLesson.bandRange} • {activeLesson.type}</span>
                      <h3 className="text-xl font-bold mt-1">{activeLesson.title}</h3>
                    </div>

                    <div className="space-y-4 text-sm leading-relaxed">
                      <div>
                        <h4 className="font-bold text-[#258BFF] mb-1">1. Lý thuyết cốt lõi</h4>
                        <p className={darkMode ? 'text-slate-300' : 'text-slate-700'}>{activeLesson.theory}</p>
                      </div>
                      <div>
                        <h4 className="font-bold text-[#258BFF] mb-1">2. Cách nhận diện dạng câu hỏi</h4>
                        <p className={darkMode ? 'text-slate-300' : 'text-slate-700'}>{activeLesson.identify}</p>
                      </div>
                      <div>
                        <h4 className="font-bold text-[#258BFF] mb-1">3. Các bước giải chuẩn</h4>
                        <ol className="list-decimal pl-5 space-y-1.5">
                          {activeLesson.steps.map((s, i) => <li key={i}>{s}</li>)}
                        </ol>
                      </div>
                      <div className={`p-4 rounded-xl border ${darkMode ? 'bg-[#071426] border-slate-700' : 'bg-blue-50/70 border-blue-200'}`}>
                        <h4 className="font-bold mb-2">4. Ví dụ minh họa</h4>
                        <p className="italic mb-2">"{activeLesson.example.passage}"</p>
                        <p className="font-semibold">Câu hỏi: {activeLesson.example.question}</p>
                        <p className="text-emerald-500 font-bold mt-1">Đáp án: {activeLesson.example.answer}</p>
                        <p className={`text-xs mt-1 ${subText}`}>Giải thích: {activeLesson.example.explanation}</p>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20">
                          <h4 className="font-bold text-rose-500 text-xs uppercase mb-1">Lỗi thường gặp</h4>
                          <p className="text-xs">{activeLesson.commonErrors}</p>
                        </div>
                        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                          <h4 className="font-bold text-emerald-500 text-xs uppercase mb-1">Tips nâng Band</h4>
                          <p className="text-xs">{activeLesson.tips}</p>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => setReadingMode('practice')}
                      className="w-full py-3.5 rounded-xl bg-[#258BFF] hover:bg-blue-600 text-white font-bold text-sm transition-colors"
                    >
                      Chuyển sang thực hành bài đọc Split-Screen
                    </button>
                  </div>
                </div>
              ) : (
                /* SPLIT-SCREEN READING PRACTICE */
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* LEFT: PASSAGE */}
                  <div className={`rounded-2xl p-6 lg:max-h-[75vh] lg:overflow-y-auto space-y-4 ${cardCls}`}>
                    <div className="flex items-center justify-between border-b pb-3 border-slate-500/20">
                      <div>
                        <span className="text-xs font-bold text-[#258BFF]">{SAMPLE_READING_TEST.source}</span>
                        <h3 className="text-lg font-bold">{SAMPLE_READING_TEST.passageTitle}</h3>
                      </div>
                      <span className={`text-xs flex items-center gap-1 ${subText}`}>
                        <Highlighter className="w-4 h-4 text-amber-400" /> Chạm đoạn văn để Highlight
                      </span>
                    </div>
                    {SAMPLE_READING_TEST.paragraphs.map((p, idx) => (
                      <div
                        key={idx}
                        onClick={() =>
                          setHighlightedParas((prev) => ({ ...prev, [idx]: !prev[idx] }))
                        }
                        className={`p-3 rounded-xl cursor-pointer transition-colors leading-relaxed text-sm sm:text-base ${
                          highlightedParas[idx]
                            ? darkMode
                              ? 'bg-amber-500/20 border border-amber-400/40'
                              : 'bg-amber-100 border border-amber-300'
                            : 'hover:bg-slate-500/5'
                        }`}
                      >
                        <span className="font-bold text-xs text-[#258BFF] block mb-1">{p.label}</span>
                        {p.text}
                      </div>
                    ))}
                  </div>

                  {/* RIGHT: QUESTIONS */}
                  <div className={`rounded-2xl p-6 lg:max-h-[75vh] lg:overflow-y-auto space-y-5 ${cardCls}`}>
                    <div className="flex items-center justify-between border-b pb-3 border-slate-500/20">
                      <h3 className="font-bold text-base">Câu hỏi ({SAMPLE_READING_TEST.questions.length} câu)</h3>
                      {readingSubmitted && (
                        <button
                          onClick={() => {
                            setReadingSubmitted(false);
                            setReadingAnswers({});
                          }}
                          className="text-xs flex items-center gap-1 text-[#258BFF] font-semibold"
                        >
                          <RotateCcw className="w-3.5 h-3.5" /> Làm lại
                        </button>
                      )}
                    </div>

                    {SAMPLE_READING_TEST.questions.map((q) => {
                      const isCorrect =
                        readingSubmitted &&
                        (readingAnswers[q.id] || '').trim().toLowerCase() === q.answer.trim().toLowerCase();
                      return (
                        <div key={q.id} className={`p-4 rounded-xl border ${darkMode ? 'bg-[#071426] border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                          <div className="flex items-start justify-between gap-2 mb-2">
                            <span className="text-xs font-bold text-[#258BFF]">Câu {q.id} • {q.type}</span>
                            <button
                              onClick={() => setFlaggedQuestions((prev) => ({ ...prev, [q.id]: !prev[q.id] }))}
                              className={`p-1 rounded ${flaggedQuestions[q.id] ? 'text-amber-400' : subText}`}
                              title="Đánh dấu xem lại"
                            >
                              <Flag className="w-4 h-4" />
                            </button>
                          </div>
                          <p className="text-sm font-medium mb-3">{q.prompt}</p>

                          {q.options ? (
                            <div className="space-y-2">
                              {q.options.map((opt) => (
                                <button
                                  key={opt}
                                  disabled={readingSubmitted}
                                  onClick={() => setReadingAnswers((prev) => ({ ...prev, [q.id]: opt }))}
                                  className={`w-full text-left text-xs sm:text-sm px-3.5 py-2.5 rounded-lg border transition-all ${
                                    readingAnswers[q.id] === opt
                                      ? 'border-[#258BFF] bg-[#258BFF]/15 font-semibold'
                                      : darkMode
                                      ? 'border-slate-700 hover:border-slate-500'
                                      : 'border-slate-300 bg-white hover:border-[#258BFF]'
                                  }`}
                                >
                                  {opt}
                                </button>
                              ))}
                            </div>
                          ) : (
                            <input
                              type="text"
                              disabled={readingSubmitted}
                              value={readingAnswers[q.id] || ''}
                              onChange={(e) => setReadingAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))}
                              placeholder="Nhập đáp án (lấy từ bài đọc)..."
                              className={`w-full px-3.5 py-2.5 rounded-lg border text-sm ${darkMode ? 'bg-[#0D1D35] border-slate-700 text-white' : 'bg-white border-slate-300'}`}
                            />
                          )}

                          {readingSubmitted && (
                            <div className={`mt-3 p-3 rounded-lg text-xs ${isCorrect ? 'bg-emerald-500/15 text-emerald-500' : 'bg-rose-500/15 text-rose-500'}`}>
                              <p className="font-bold">
                                {isCorrect ? 'Chính xác!' : `Chưa đúng. Đáp án chuẩn: ${q.answer}`}
                              </p>
                              <p className="mt-1 opacity-90">{q.explanation}</p>
                            </div>
                          )}
                        </div>
                      );
                    })}

                    {!readingSubmitted ? (
                      <button
                        onClick={handleSubmitReading}
                        className="w-full py-3.5 rounded-xl bg-[#258BFF] hover:bg-blue-600 text-white font-bold text-sm shadow-lg shadow-blue-500/25"
                      >
                        Nộp bài & Chấm điểm tự động
                      </button>
                    ) : (
                      <button
                        onClick={() => setActiveTab('explanation')}
                        className="w-full py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm"
                      >
                        Xem Phân tích đáp án & Bằng chứng chi tiết
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ================= 3. LISTENING ================= */}
          {activeTab === 'listening' && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                {LISTENING_SECTIONS.map((sec) => (
                  <button
                    key={sec.id}
                    onClick={() => {
                      setActiveListeningId(sec.id);
                      setListeningSubmitted(false);
                      setShowTranscript(false);
                    }}
                    className={`p-4 rounded-2xl border text-left transition-all ${
                      activeListeningId === sec.id
                        ? 'border-[#258BFF] bg-[#258BFF]/10'
                        : darkMode
                        ? 'bg-[#0D1D35] border-slate-800 hover:border-slate-700'
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <span className="text-xs font-bold text-[#258BFF]">{sec.section}</span>
                    <p className="font-bold text-xs sm:text-sm mt-1 line-clamp-1">{sec.title.split(': ')[1]}</p>
                    <p className={`text-[11px] mt-1 ${subText}`}>{sec.duration}</p>
                  </button>
                ))}
              </div>

              <div className={`rounded-2xl p-6 space-y-6 ${cardCls}`}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-bold">{activeListening.title}</h3>
                    <p className={`text-sm mt-1 ${subText}`}>{activeListening.context}</p>
                  </div>
                  <label className="inline-flex items-center gap-2 text-xs font-semibold cursor-pointer">
                    <input
                      type="checkbox"
                      checked={strictListening}
                      onChange={(e) => setStrictListening(e.target.checked)}
                      className="accent-[#258BFF] w-4 h-4"
                    />
                    Chế độ thi thật (Khóa nghe lại)
                  </label>
                </div>

                <RealAudioPlayer
                  transcript={activeListening.transcript}
                  title={activeListening.title}
                  strictMode={strictListening}
                  darkMode={darkMode}
                />

                <div className="space-y-4">
                  <h4 className="font-bold text-sm">Câu hỏi Listening ({activeListening.questions.length} câu)</h4>
                  {activeListening.questions.map((q) => {
                    const key = `${activeListening.id}-${q.id}`;
                    const isCorrect =
                      listeningSubmitted &&
                      (listeningAnswers[key] || '').trim().toLowerCase() === q.answer.trim().toLowerCase();
                    return (
                      <div key={q.id} className={`p-4 rounded-xl border ${darkMode ? 'bg-[#071426] border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                        <p className="text-xs font-bold text-[#258BFF] mb-1">Câu {q.id} • {q.type}</p>
                        <p className="text-sm font-medium mb-3">{q.prompt}</p>
                        {q.options ? (
                          <div className="space-y-2">
                            {q.options.map((opt) => (
                              <button
                                key={opt}
                                disabled={listeningSubmitted}
                                onClick={() => setListeningAnswers((prev) => ({ ...prev, [key]: opt }))}
                                className={`w-full text-left text-xs sm:text-sm px-3.5 py-2.5 rounded-lg border ${
                                  listeningAnswers[key] === opt
                                    ? 'border-[#258BFF] bg-[#258BFF]/15 font-semibold'
                                    : darkMode
                                    ? 'border-slate-700'
                                    : 'border-slate-300 bg-white'
                                }`}
                              >
                                {opt}
                              </button>
                            ))}
                          </div>
                        ) : (
                          <input
                            type="text"
                            disabled={listeningSubmitted}
                            value={listeningAnswers[key] || ''}
                            onChange={(e) => setListeningAnswers((prev) => ({ ...prev, [key]: e.target.value }))}
                            placeholder="Nhập câu trả lời bạn nghe được..."
                            className={`w-full px-3.5 py-2.5 rounded-lg border text-sm ${darkMode ? 'bg-[#0D1D35] border-slate-700 text-white' : 'bg-white border-slate-300'}`}
                          />
                        )}
                        {listeningSubmitted && (
                          <div className={`mt-3 p-3 rounded-lg text-xs ${isCorrect ? 'bg-emerald-500/15 text-emerald-500' : 'bg-rose-500/15 text-rose-500'}`}>
                            <p className="font-bold">
                              {isCorrect ? 'Chính xác!' : `Chưa đúng. Đáp án: ${q.answer}`} (Timestamp: {q.timestamp})
                            </p>
                            <p className="mt-1 opacity-90">{q.explanation}</p>
                            <p className="mt-1 opacity-80"><strong>Phân tích bẫy (Distractor):</strong> {q.distractor}</p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={handleSubmitListening}
                    className="px-6 py-3 rounded-xl bg-[#258BFF] hover:bg-blue-600 text-white font-bold text-sm"
                  >
                    Nộp bài & Chấm điểm Listening
                  </button>
                  <button
                    onClick={() => setShowTranscript(!showTranscript)}
                    className={`px-5 py-3 rounded-xl border text-sm font-semibold ${darkMode ? 'border-slate-700 hover:bg-slate-800' : 'border-slate-300 hover:bg-slate-100'}`}
                  >
                    {showTranscript ? 'Ẩn Transcript' : 'Xem Transcript'}
                  </button>
                </div>

                {showTranscript && (
                  <div className={`p-5 rounded-xl border whitespace-pre-line text-sm leading-relaxed ${darkMode ? 'bg-[#071426] border-slate-700 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-700'}`}>
                    <h5 className="font-bold text-[#258BFF] mb-2">Transcript đầy đủ</h5>
                    {activeListening.transcript}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ================= 4. CAMBRIDGE LIBRARY ================= */}
          {activeTab === 'library' && (
            <div className="space-y-6">
              <div className={`p-4 rounded-2xl border flex items-start gap-3 ${darkMode ? 'bg-amber-500/10 border-amber-500/30 text-amber-200' : 'bg-amber-50 border-amber-200 text-amber-900'}`}>
                <ShieldCheck className="w-5 h-5 shrink-0 mt-0.5 text-amber-500" />
                <p className="text-xs leading-relaxed">
                  <strong>Lưu ý bản quyền:</strong> Hệ thống KHÔNG sao chép trái phép đề thi có bản quyền của Cambridge. Bạn có thể quản lý tiến độ từ Cambridge 10–21 và sử dụng nút <strong>Import JSON</strong> để tự nạp dữ liệu bài đọc, transcript, audio URL hợp pháp của riêng bạn.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 flex-1 min-w-[220px] max-w-md">
                  <div className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl border w-full ${darkMode ? 'bg-[#0D1D35] border-slate-800' : 'bg-white border-slate-200'}`}>
                    <Search className="w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      value={camSearch}
                      onChange={(e) => setCamSearch(e.target.value)}
                      placeholder="Tìm Cambridge 10–21..."
                      className="bg-transparent outline-none text-sm w-full"
                    />
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setCamViewMode(camViewMode === 'grid' ? 'list' : 'grid')}
                    className={`p-2.5 rounded-xl border ${darkMode ? 'border-slate-700 bg-[#0D1D35]' : 'border-slate-200 bg-white'}`}
                  >
                    {camViewMode === 'grid' ? <List className="w-4 h-4" /> : <Grid className="w-4 h-4" />}
                  </button>
                  <button
                    onClick={() => setImportModalOpen(true)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#258BFF] text-white text-xs font-bold hover:bg-blue-600"
                  >
                    <Plus className="w-4 h-4" /> Import JSON Đề thi
                  </button>
                </div>
              </div>

              <div className={camViewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4' : 'space-y-4'}>
                {cambridgeBooks
                  .filter((b) => b.book.toLowerCase().includes(camSearch.toLowerCase()))
                  .map((book) => (
                    <div key={book.book} className={`rounded-2xl p-5 ${cardCls}`}>
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h4 className="font-bold text-base">{book.book}</h4>
                          <p className={`text-xs ${subText}`}>Academic • {book.tests.length} Tests</p>
                        </div>
                        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#258BFF]/15 text-[#258BFF]">
                          {book.year}
                        </span>
                      </div>
                      <div className="space-y-2">
                        {book.tests.map((t) => (
                          <div key={t.id} className={`flex items-center justify-between p-3 rounded-xl text-xs ${darkMode ? 'bg-[#071426]' : 'bg-slate-50'}`}>
                            <span className="font-semibold">{t.name}</span>
                            <div className="flex items-center gap-2">
                              <span className={t.readingStatus === 'Completed' ? 'text-emerald-500 font-semibold' : subText}>
                                R: {t.readingScore || 'Chưa làm'}
                              </span>
                              <button
                                onClick={() => {
                                  setActiveTab('reading');
                                  setReadingMode('practice');
                                }}
                                className="px-2.5 py-1 rounded-lg bg-[#258BFF]/15 text-[#258BFF] font-semibold hover:bg-[#258BFF] hover:text-white transition-colors"
                              >
                                Mở
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          )}

          {/* ================= 5. PRACTICE MOCK TEST ================= */}
          {activeTab === 'practice' && (
            <div className={`rounded-2xl p-6 sm:p-8 ${cardCls}`}>
              {!mockStarted ? (
                <div className="max-w-2xl mx-auto text-center py-8 space-y-5">
                  <div className="w-16 h-16 rounded-2xl bg-[#258BFF]/15 text-[#258BFF] flex items-center justify-center mx-auto">
                    <FileCheck2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold">Phòng Thi Thử IELTS Reading (Mock Test)</h3>
                  <p className={`text-sm ${subText}`}>
                    Hệ thống đếm ngược 60 phút nghiêm ngặt, tự động nộp bài khi hết giờ, quy đổi điểm sang IELTS Band chuẩn học thuật và phân tích điểm mạnh/yếu theo từng dạng câu hỏi.
                  </p>
                  <button
                    onClick={() => {
                      setMockStarted(true);
                      setMockSubmitted(false);
                      setMockTimeLeft(60 * 60);
                    }}
                    className="px-8 py-3.5 rounded-2xl bg-[#258BFF] hover:bg-blue-600 text-white font-bold text-sm shadow-xl shadow-blue-500/25"
                  >
                    Bắt đầu tính giờ thi ngay
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-4 border-slate-500/20">
                    <div>
                      <h3 className="font-bold text-lg">{SAMPLE_READING_TEST.title}</h3>
                      <p className={`text-xs ${subText}`}>Tự động lưu đáp án khi làm bài</p>
                    </div>
                    <div className={`flex items-center gap-2 px-4 py-2 rounded-xl font-mono font-bold text-lg ${mockTimeLeft < 300 ? 'bg-rose-500/15 text-rose-500' : 'bg-[#258BFF]/15 text-[#258BFF]'}`}>
                      <Clock className="w-5 h-5" />
                      {formatTime(mockTimeLeft)}
                    </div>
                  </div>

                  {!mockSubmitted ? (
                    <div className="space-y-4">
                      {SAMPLE_READING_TEST.questions.map((q) => (
                        <div key={q.id} className={`p-4 rounded-xl border ${darkMode ? 'bg-[#071426] border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                          <p className="text-sm font-semibold mb-2">Câu {q.id}: {q.prompt}</p>
                          {q.options ? (
                            <div className="flex flex-wrap gap-2">
                              {q.options.map((opt) => (
                                <button
                                  key={opt}
                                  onClick={() => setMockAnswers((p) => ({ ...p, [q.id]: opt }))}
                                  className={`px-3.5 py-2 rounded-lg text-xs border ${mockAnswers[q.id] === opt ? 'bg-[#258BFF] text-white border-[#258BFF]' : darkMode ? 'border-slate-700' : 'bg-white border-slate-300'}`}
                                >
                                  {opt}
                                </button>
                              ))}
                            </div>
                          ) : (
                            <input
                              type="text"
                              value={mockAnswers[q.id] || ''}
                              onChange={(e) => setMockAnswers((p) => ({ ...p, [q.id]: e.target.value }))}
                              placeholder="Nhập đáp án..."
                              className={`w-full max-w-sm px-3.5 py-2 rounded-lg border text-sm ${darkMode ? 'bg-[#0D1D35] border-slate-700' : 'bg-white border-slate-300'}`}
                            />
                          )}
                        </div>
                      ))}
                      <button
                        onClick={() => setMockSubmitted(true)}
                        className="px-6 py-3 rounded-xl bg-[#258BFF] text-white font-bold text-sm"
                      >
                        Nộp bài thi thử
                      </button>
                    </div>
                  ) : (
                    (() => {
                      const correct = SAMPLE_READING_TEST.questions.filter(
                        (q) => (mockAnswers[q.id] || '').trim().toLowerCase() === q.answer.trim().toLowerCase()
                      ).length;
                      const band = convertReadingBand(correct, SAMPLE_READING_TEST.questions.length);
                      return (
                        <div className="text-center py-6 space-y-4">
                          <p className="text-sm uppercase tracking-wider font-bold text-[#258BFF]">Kết quả bài thi</p>
                          <p className="text-5xl font-extrabold text-[#258BFF]">Band {band.toFixed(1)}</p>
                          <p className="text-sm">Số câu đúng: <strong>{correct}/{SAMPLE_READING_TEST.questions.length}</strong></p>
                          <button
                            onClick={() => setActiveTab('explanation')}
                            className="px-6 py-3 rounded-xl bg-emerald-500 text-white font-bold text-sm"
                          >
                            Xem Phân tích chi tiết từng câu
                          </button>
                        </div>
                      );
                    })()
                  )}
                </div>
              )}
            </div>
          )}

          {/* ================= 6. ANSWER & EXPLANATION ================= */}
          {activeTab === 'explanation' && (
            <div className="space-y-5">
              <div className={`rounded-2xl p-6 ${cardCls}`}>
                <h3 className="text-lg font-bold mb-1">Phân tích đáp án & Bằng chứng Reading</h3>
                <p className={`text-xs mb-6 ${subText}`}>Trích dẫn trực tiếp từ bài đọc, phân tích paraphrasing và bẫy nhiễu (distractors).</p>

                <div className="space-y-4">
                  {SAMPLE_READING_TEST.questions.map((q) => (
                    <div key={q.id} className={`p-5 rounded-2xl border space-y-3 ${darkMode ? 'bg-[#071426] border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-bold text-sm">Câu {q.id}: {q.prompt}</span>
                        <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-500">
                          Đáp án: {q.answer}
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-[#258BFF]">Vị trí bằng chứng: {q.location}</p>
                      <blockquote className={`text-xs italic p-3 rounded-lg border-l-4 border-[#258BFF] ${darkMode ? 'bg-[#0D1D35]' : 'bg-white'}`}>
                        "{q.quote}"
                      </blockquote>
                      <p className="text-xs leading-relaxed"><strong>Giải thích:</strong> {q.explanation}</p>
                      <p className="text-xs leading-relaxed"><strong>Phân tích Distractors:</strong> {q.distractorAnalysis}</p>
                      <p className="text-xs"><strong>Paraphrasing:</strong> <span className="text-[#258BFF]">{q.paraphrase}</span></p>
                      <div className="flex flex-wrap gap-2 pt-1">
                        {q.vocab.map((v, i) => (
                          <span key={i} className={`text-[11px] px-2.5 py-1 rounded-md border ${darkMode ? 'border-slate-700 bg-[#0D1D35]' : 'border-slate-300 bg-white'}`}>
                            {v}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ================= 7. VOCABULARY & PROGRESS ================= */}
          {activeTab === 'vocabulary' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {VOCABULARY_TOPICS.map((t) => (
                    <button
                      key={t}
                      onClick={() => {
                        setVocabTopic(t);
                        setCardIndex(0);
                        setCardFlipped(false);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                        vocabTopic === t
                          ? 'bg-[#258BFF] text-white border-[#258BFF]'
                          : darkMode
                          ? 'border-slate-700 text-slate-300'
                          : 'border-slate-200 bg-white text-slate-600'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => setFlashcardMode(!flashcardMode)}
                  className="px-4 py-2 rounded-xl bg-[#258BFF] text-white text-xs font-bold"
                >
                  {flashcardMode ? 'Xem dạng danh sách' : 'Chế độ Flashcard'}
                </button>
              </div>

              {flashcardMode && filteredVocab.length > 0 ? (
                <div className="max-w-lg mx-auto space-y-4">
                  <div
                    onClick={() => setCardFlipped(!cardFlipped)}
                    className={`rounded-3xl p-8 min-h-[260px] flex flex-col items-center justify-center text-center cursor-pointer transition-all ${cardCls}`}
                  >
                    {!cardFlipped ? (
                      <>
                        <span className="text-xs font-bold text-[#258BFF] uppercase">{filteredVocab[cardIndex].topic} • {filteredVocab[cardIndex].pos}</span>
                        <h3 className="text-3xl font-extrabold mt-3">{filteredVocab[cardIndex].word}</h3>
                        <p className={`text-sm mt-2 ${subText}`}>{filteredVocab[cardIndex].ipa}</p>
                        <p className="text-xs mt-6 opacity-60">Chạm để lật xem nghĩa tiếng Việt</p>
                      </>
                    ) : (
                      <>
                        <p className="text-lg font-bold text-[#258BFF]">{filteredVocab[cardIndex].meaning}</p>
                        <p className="text-xs mt-3"><strong>Synonyms:</strong> {filteredVocab[cardIndex].synonyms}</p>
                        <p className="text-xs mt-2"><strong>Collocations:</strong> {filteredVocab[cardIndex].collocations}</p>
                        <p className={`text-xs italic mt-4 ${subText}`}>"{filteredVocab[cardIndex].example}"</p>
                      </>
                    )}
                  </div>
                  <div className="flex items-center justify-center gap-3">
                    <button
                      onClick={() => {
                        setCardIndex((prev) => (prev + 1) % filteredVocab.length);
                        setCardFlipped(false);
                      }}
                      className="px-5 py-2.5 rounded-xl bg-amber-500/15 text-amber-500 font-bold text-xs"
                    >
                      Chưa biết (Ôn lại)
                    </button>
                    <button
                      onClick={() => {
                        setCardIndex((prev) => (prev + 1) % filteredVocab.length);
                        setCardFlipped(false);
                      }}
                      className="px-5 py-2.5 rounded-xl bg-emerald-500/15 text-emerald-500 font-bold text-xs"
                    >
                      Đã biết ✓
                    </button>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredVocab.map((v) => (
                    <div key={v.id} className={`rounded-2xl p-5 space-y-2 ${cardCls}`}>
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-bold text-base">{v.word} <span className={`text-xs font-normal ${subText}`}>{v.ipa}</span></h4>
                          <span className="text-[11px] font-semibold text-[#258BFF]">{v.topic} • {v.pos}</span>
                        </div>
                        <span className={`text-[11px] px-2.5 py-1 rounded-full font-semibold ${v.status === 'known' ? 'bg-emerald-500/15 text-emerald-500' : 'bg-amber-500/15 text-amber-500'}`}>
                          {v.status === 'known' ? 'Đã biết' : 'Cần ôn'}
                        </span>
                      </div>
                      <p className="text-sm font-medium">{v.meaning}</p>
                      <p className={`text-xs ${subText}`}><strong>Synonyms:</strong> {v.synonyms}</p>
                      <p className={`text-xs ${subText}`}><strong>Collocations:</strong> {v.collocations}</p>
                      <p className="text-xs italic pt-1">"{v.example}"</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </main>
      </div>

      {/* MODAL: IMPORT CAMBRIDGE JSON */}
      {importModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65">
          <div className={`w-full max-w-lg rounded-2xl p-6 space-y-4 ${cardCls}`}>
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-base">Import JSON Đề thi hợp pháp</h3>
              <button onClick={() => setImportModalOpen(false)}><X className="w-5 h-5" /></button>
            </div>
            <p className={`text-xs ${subText}`}>
              Dán cấu trúc JSON đề thi (Reading hoặc Listening) của bạn vào đây để thêm vào Thư viện Cambridge.
            </p>
            <textarea
              rows={6}
              value={importJsonText}
              onChange={(e) => setImportJsonText(e.target.value)}
              placeholder='{"book": "Cambridge IELTS 21", "testName": "Academic Test 1", "difficulty": "Band 7.0+"}'
              className={`w-full p-3 rounded-xl border text-xs font-mono ${darkMode ? 'bg-[#071426] border-slate-700 text-white' : 'bg-slate-50 border-slate-300'}`}
            />
            {importStatus && <p className="text-xs font-semibold text-emerald-500">{importStatus}</p>}
            <button
              onClick={handleImportCambridge}
              className="w-full py-3 rounded-xl bg-[#258BFF] text-white font-bold text-sm"
            >
              Xác nhận Import
            </button>
          </div>
        </div>
      )}

      {/* MODAL: SUPABASE AUTH & SYNC PLACEHOLDER */}
      {authModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65">
          <div className={`w-full max-w-md rounded-2xl p-6 space-y-4 ${cardCls}`}>
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-base">Hồ sơ & Đồng bộ Cloud (Supabase)</h3>
              <button onClick={() => setAuthModalOpen(false)}><X className="w-5 h-5" /></button>
            </div>
            <p className={`text-xs leading-relaxed ${subText}`}>
              Hiện tại toàn bộ tiến độ, lịch sử làm bài và giao diện đang được tự động lưu trữ cục bộ (Local Persistence) để bạn sử dụng ngay trên iPad/điện thoại mà không cần cấu hình. Khi sẵn sàng Public lên Vercel, bạn chỉ cần gắn URL và Anon Key của Supabase vào biến môi trường.
            </p>
            <div className="space-y-3">
              <input
                type="text"
                value={learnerName}
                onChange={(e) => setLearnerName(e.target.value)}
                placeholder="Tên người học"
                className={`w-full px-3.5 py-2.5 rounded-xl border text-sm ${darkMode ? 'bg-[#071426] border-slate-700' : 'bg-slate-50 border-slate-300'}`}
              />
              <button
                onClick={() => setAuthModalOpen(false)}
                className="w-full py-3 rounded-xl bg-[#258BFF] text-white font-bold text-sm"
              >
                Lưu hồ sơ người học
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
