// npm install lucide-react recharts firebase

import React, { useState, useEffect } from 'react';
import { 
  Check, X, Home, ChevronRight, AlertCircle, Play, 
  RotateCcw, BookOpen, LogOut, CheckSquare, Square, BarChart2 
} from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

import { initializeApp } from "firebase/app";
import { getFirestore, doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import { getAuth, signInAnonymously } from "firebase/auth";

// --- Firebase Configuration ---
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

const APP_ID = "QuizApp_001_CopyrightIP";

// --- Quiz Data ---
const quizData = [
  {
    id: 1,
    title: "問題 1 著作権：定義、種類",
    question: "著作権に関する次の文中の空欄Ａ～Ｃに入る語句の組み合わせとして、最も適切なものを下記の解答群から選べ。\n\n著作物は、思想又は感情を　Ａ　に表現したもので、著作権は、　Ｂ　の発展を目的にした知的財産権である。\nある著作物を基に、翻訳、編曲、変形、映画化などによって創作した著作物は　Ｃ　と呼ばれる。",
    options: [
      "Ａ：独創的　Ｂ：産業　Ｃ：二次的著作物",
      "Ａ：独創的　Ｂ：文化　Ｃ：編集著作物",
      "Ａ：創作的　Ｂ：産業　Ｃ：編集著作物",
      "Ａ：創作的　Ｂ：文化　Ｃ：二次的著作物"
    ],
    answer: 3,
    explanation: "Ａ：創作的\n著作物はある程度の創作性を持っている必要があります。よって、単に事実を並べただけのものは、著作権法で保護される著作物にはなりません。ただし、個性が認められる場合は著作物となります。\n\nＢ：文化\n著作物は「文芸、学術、美術又は音楽の範囲に属するもの」であり、法目的は文化の発展です。産業財産権には含まれません。\n\nＣ：二次的著作物\nある著作物を基に、翻訳、編曲、変形、映画化などによって創作した著作物を二次的著作物といいます。",
    importantTable: [
      ["著作権", "著作物を保護するための権利です。"],
      ["著作物", "著作権法では、「思想又は感情を創作的に表現したものであって、文芸、学術、美術又は音楽の範囲に属するもの」と定義されています。\n種類：「言語の著作物」「音楽の著作物」「写真の著作物」「プログラムの著作物」など。"]
    ]
  },
  {
    id: 2,
    title: "問題 2 著作権：著作者人格権1",
    question: "著作者人格権に関する説明として、最も適切なものはどれか。",
    options: [
      "著作者人格権には、公表権、氏名表示権、同一性使用権が含まれる",
      "氏名表示権は、著作物に著作者の氏名をどのように表示するか決定できる権利であり、氏名を表示しないという権利は含まない。",
      "著作者が著作物を創作すると、自動的に著作者人格権が発生する。",
      "著作者人格権は、著作者本人以外にも譲渡することや相続することができる。"
    ],
    answer: 2,
    explanation: "ア：× 著作者人格権に含まれるのは「同一性保持権」です。同一性使用権ではありません。\nイ：× 氏名を表示しないことを求めることも可能です。\nウ：○ 正しい記述です。自動的に付与されるため手続きは不要です。\nエ：× 著作者人格権は第三者に譲渡したり相続したりすることはできません。",
    importantTable: [
      ["著作者人格権", "著作者の人格的な権利。「公表権」「氏名表示権」「同一性保持権」が含まれる。"],
      ["公表権", "著作物を公開するかどうか、いつどのような方法で公開するかを決定できる権利。"],
      ["氏名表示権", "著作物に著作者の氏名を表示するか、どのような表示にするかを決定できる権利。"],
      ["同一性保持権", "著作物を改変せず、同一性を保つことを保証する権利。"]
    ]
  },
  {
    id: 3,
    title: "問題 3 著作権：著作人格権2",
    question: "著作者人格権に関する説明として、最も不適切なものはどれか。",
    options: [
      "著作物の表現の一部を改変したり、加筆したりすることは同一性保持権の侵害になる。",
      "著作者は、著作者名を本名で公開することを望んでいたが、出版社が匿名で著作物を出版した。この行為は著作者人格権の侵害となる。",
      "ある小説家の小説を出版社が出版するにあたり、小説の表現は改変せずにタイトルのみに変更を加えた場合、小説家が有する同一性保持権の侵害にはならない。",
      "契約により著作権を譲渡されても、本人に代わって著作者人格権の侵害を主張することはできない。"
    ],
    answer: 2,
    explanation: "ア：○ 適切な記述です。無断での改訂・加筆は同一性保持権の侵害になります。\nイ：○ 適切な記述です。氏名表示権の侵害となります。\nウ：× 同一性保持権は、著作物の内容のみならず、その題号（タイトル）にも及びます。タイトルの改変も侵害となります。\nエ：○ 適切な記述です。財産権としての著作権が譲渡されても、著作者人格権を主張できるのは著作者本人のみです。",
    importantTable: []
  },
  {
    id: 4,
    title: "問題 4 著作権：著作財産権",
    question: "著作財産権に関する説明として、最も不適切なものはどれか。",
    options: [
      "Aさんが創作した著作物を、Bさんが印刷して無料で不特定多数の人に配布することは、著作権の侵害にあたる可能性がある。",
      "Aさんが創作した著作物を基に、Bさんが脚色を加えた二次的著作物を創作する場合は、BさんはAさんの著作物についての譲渡権が必要になる。",
      "Aさんが創作した著作物を基に、Bさんが脚色を加えた二次的著作物を創作した。Cさんがその二次的著作物を利用する場合、Bさんの許諾に加えて、Aさんの許諾も必要になる。",
      "著作財産権は、著作者以外にも譲渡・相続できる権利である。"
    ],
    answer: 1,
    explanation: "ア：○ 無断で印刷・配布することは複製権・譲渡権などの侵害に該当する可能性があります。\nイ：× 二次的著作物を創作するには「翻訳権・翻案権等」が必要です。譲渡権ではありません。\nウ：○ 第三者が二次的著作物を利用する場合、二次的著作物の著作者に加えて、原作の著作者の許諾が必要になります。\nエ：○ 著作財産権は譲渡や相続が可能です。",
    importantTable: [
      ["「コピーを作る」権利", "複製権（印刷、写真撮影、録画、録音、コンピュータにコピーなど）"],
      ["「直接またはコピーを使って公衆に伝える」権利", "上演権・演奏権、上映権、公衆送信権・伝達権、口述権、展示権"],
      ["「コピーを使って公衆に伝える」権利", "譲渡権、貸与権、頒布権"],
      ["二次的著作物に関する権利", "翻訳権・翻案権等、二次的著作物の利用に関する原著作者の権利"]
    ]
  },
  {
    id: 5,
    title: "問題 5 著作権：著作隣接権",
    question: "著作隣接権に関する説明として、最も適切なものはどれか。",
    options: [
      "実演家には、歌手や演奏家などが含まれるが、指揮者は含まれない。",
      "実演家である俳優の許諾を得て録画されたDVDを譲渡するには、常に実演家の許可を得なければならない。",
      "市販されている音楽CDをコピーする行為は、レコード会社の権利を侵害することがある。",
      "実演家の実演を改変する行為は、実演家人格権の侵害にあたることはない。"
    ],
    answer: 2,
    explanation: "ア：× 実演家には指揮者や演出家なども含まれます。\nイ：× 実演家の許諾を得て録画されているものについては、実演家の譲渡権は及ばないとされています（ワンチャンス主義）。\nウ：○ レコード製作者は著作隣接権の「複製権」を持っています。許諾を得ずにコピーする行為は権利侵害にあたる可能性があります。\nエ：× 実演家の実演を改変する行為は、実演家の同一性保持権（実演家人格権）を侵害する可能性があります。",
    importantTable: [
      ["著作隣接権", "著作物を基に実演したり、レコードを製作したり、放送事業を行う人が持つ権利。"],
      ["実演家", "俳優、歌手、演奏家など実演を行う者。録音権・録画権などのほか、氏名表示権や同一性保持権などの人格権も有する。"]
    ]
  },
  {
    id: 6,
    title: "問題 6 著作権：効力",
    question: "著作権に関する説明として、最も不適切なものはどれか。",
    options: [
      "著作権の取得には登録を必要としない無方式主義を取るが、著作権登録制度も存在する。",
      "出版権者は、設定行為に定めがあれば、その出版権の目的である著作物について電子出版を行うことができる。",
      "私的使用のためであっても、著作物を複製して友人にプレゼントすることは、著作権侵害にあたる場合がある。",
      "著作権者とのライセンス契約による著作物の利用者は、著作権が譲渡された場合、登録していなければ利用を継続することができない。"
    ],
    answer: 3,
    explanation: "ア：○ 正しい記述です。第三者への対抗要件等として著作権登録制度が存在します。\nイ：○ 電子出版についても出版権を設定することが可能です。\nウ：○ 私的使用の範囲は狭く、個人的または家族内を超えて使用した場合は著作権侵害となりえます。\nエ：× 改正著作権法により当然対抗制度が導入されました。登録をしていなくても利用権を対抗でき、利用を継続できます。",
    importantTable: [
      ["無方式主義", "著作権を取得するためには取得手続きや登録は不要。"],
      ["存続期間", "著作財産権：原則、著作者の生存中および死後70年。\n著作者人格権：著作者の生存中のみ。"],
      ["当然対抗制度", "著作権が譲渡された場合でも、利用者は登録なしで利用権を対抗できる（令和2年施行）。"]
    ]
  },
  {
    id: 7,
    title: "問題 7 著作権：職務著作、共同著作物",
    question: "著作権に関する説明として、最も適切なものはどれか。",
    options: [
      "A社の従業員Bが職務上創作した著作物は、A社の名義で公表しても、A社が著作権を取得するには、従業員Bから著作権の譲渡を受けなければならない。",
      "C社の従業員Dが職務上作成したプログラムについて、従業員Dの名前で公表すれば、従業員Dが著作者となる。",
      "作詞家Eが作詞し、作曲家Fが作曲した楽曲は、共同著作物となる。",
      "画家Gと画家Hが作成した共同著作物の絵画について、画家Gと画家Hの双方の同意がなければ、著作権を行使することはできない。"
    ],
    answer: 3,
    explanation: "ア：× 職務著作の要件を満たせば、別段の定めがない限り使用者が著作者になります。譲渡は不要です。\nイ：× プログラムの著作物は、使用者の名義で公表しなくても、別段の定めがない限り使用者が著作者になります。\nウ：× 作詞と作曲は明確に分離して利用できるため、共同著作物にはなりません。\nエ：○ 共同著作物の著作権を行使するには、共同著作者全員の同意を得る必要があります。",
    importantTable: [
      ["職務著作", "従業員が職務上作成し、使用者の名義で公表する著作物。原則として使用者が著作者となる。\n※プログラムの著作物は使用者名義で公表しなくても職務著作となる。"],
      ["共同著作物", "2人以上が共同して創作した著作物（各人の担当部分を分離できないもの）。行使には全員の同意が必要。"]
    ]
  },
  {
    id: 8,
    title: "問題 8 著作権：侵害と対応策",
    question: "著作権に関する次の文中の空欄（ ）に入る語句として、最も不適切なものはどれか。\n\n著作者は、著作権を侵害する者または侵害しようとする者に対して、 （ ）を請求することができる。",
    options: [
      "侵害物品の廃棄",
      "先使用権の認定",
      "損害賠償",
      "謝罪広告の掲載"
    ],
    answer: 1,
    explanation: "ア：○ 差止請求が認められれば、侵害行為を止めさせ、侵害物品を廃棄させることができます。\nイ：× 著作権法には「先使用権」という概念はありません。全く同一の著作物を別々の人が偶然作成したとしても、それぞれに著作権が発生します。\nウ：○ 損害賠償請求を行うことができます。\nエ：○ 著作者人格権の侵害に対して、名誉回復措置請求（謝罪広告の掲載など）を求めることができます。",
    importantTable: [
      ["著作権侵害への対抗", "警告、差止請求、損害賠償請求、不当利得返還請求、名誉回復措置請求、刑事告訴"],
      ["先使用権", "著作権法には存在しない。（産業財産権には存在する）"]
    ]
  },
  {
    id: 9,
    title: "問題 9 不正競争防止法1",
    question: "不正競争行為に関する説明として、最も適切なものはどれか。",
    options: [
      "周知表示混同惹起行為では、商品のネーミングやパッケージは対象となるが、商品を宣伝する看板は対象とならない。",
      "著名表示冒用行為は、他人の著名な商品等表示を、自己の商品等表示として使用、譲渡等する行為であるが、業種が異なれば不正競争行為にあたることはない。",
      "他人の商品の形態を模倣した商品を販売しても、その当該商品が日本国内で最初に販売された日から3年を経過していれば、商品形態模倣行為とはならない。",
      "ドメイン名に係る不正行為では、他人の商品等表示と類似のドメイン名であっても、先にドメインを申請して買取を持ちかけた場合は、不正競争行為とはならない。"
    ],
    answer: 2,
    explanation: "ア：× 商品等表示には看板なども含まれます。\nイ：× 著名表示冒用行為は、競合しない商品やサービス（業種が異なる）であっても不正競争行為となる可能性があります。\nウ：○ 商品形態模倣行為は、日本国内で最初に販売した日から3年を過ぎた商品については適用されません。\nエ：× 先にドメインを取得して買取を持ちかける行為は、不正競争行為とみなされます。",
    importantTable: [
      ["周知表示混同惹起行為", "広く認知されている他人の商品等表示と同一・類似のものを使用し、混同を生じさせる行為。"],
      ["著名表示冒用行為", "他人の著名な商品等表示を自己のものとして使用等する行為。（混同の有無は問わない）"],
      ["商品形態模倣行為", "他人の商品の形態を模倣した商品の譲渡等をする行為。（販売開始から3年間のみ保護）"]
    ]
  },
  {
    id: 10,
    title: "問題 10 不正競争防止法2",
    question: "不正競争防止法に関する次の文中の空欄Ａ、Ｂ、Ｃのいずれにも、当てはまらないものはどれか。\n\n営業秘密不正行為とは、不正の手段により営業秘密を取得する行為などである。\nここで、「営業秘密」とは、Ａ、Ｂ、Ｃの3つの要件を満たす必要がある。",
    options: [
      "機密性",
      "非公知性",
      "秘密管理性",
      "有用性"
    ],
    answer: 0,
    explanation: "営業秘密不正行為での「営業秘密」の3要件は、「秘密管理性」「非公知性」「有用性」です。\n「機密性」は情報セキュリティの概念（正当な権限を持った者だけが情報に触れることができる状態）であり、営業秘密の法律上の要件名ではありません。",
    importantTable: [
      ["秘密管理性", "秘密として管理されていること。"],
      ["非公知性", "公然と知られていないこと。"],
      ["有用性", "事業活動に有用な技術上または営業上の情報であること。"]
    ]
  },
  {
    id: 11,
    title: "問題 11 不正競争防止法3",
    question: "不正競争防止法の営業秘密に関する説明として、最も適切なものはどれか。",
    options: [
      "「厳秘」の表示をして、社内の限られた人にだけしか閲覧することのできない社内不正に関する資料は営業秘密に該当する。",
      "市販の書籍の一部をコピーして、「社外秘」と表示してファイリングした資料は営業秘密に該当する。",
      "営業秘密は、条件を満たせば限定提供データにもなりうる。",
      "「strictly confidential」の表示をして、限られた社員の管理下にある公表していない技術資料は営業秘密に該当する。"
    ],
    answer: 3,
    explanation: "ア：× 社内不正に関する資料は「有用性」を満たさないため、営業秘密に該当しません。\nイ：× 市販の書籍の情報は「非公知性」を満たさないため、営業秘密に該当しません。\nウ：× 営業秘密として管理されているものは限定提供データから除外されています。重複・兼用することはありません。\nエ：○ 「strictly confidential（厳秘）」で管理（秘密管理性）、公表していない（非公知性）、技術資料（有用性）の3要件をすべて満たすため、営業秘密に該当します。",
    importantTable: []
  },
  {
    id: 12,
    title: "問題 12 知的財産権：存続期間",
    question: "特許権・実用新案権・意匠権・商標権・著作権の存続期間に関する説明として、最も適切なものはどれか。",
    options: [
      "特許権と実用新案権の存続期間の終期は、どちらも出願日から数えるが、実用新案権の方がその終期までの期間が長い。",
      "意匠権および商標権の存続期間の終期は出願日から数える。",
      "意匠権および商標権については、存続期間を更新することができる。",
      "ある著作物について、著作者人格権と著作権の存続期間を比べると、著作権の方が長い。"
    ],
    answer: 3,
    explanation: "ア：× 存続期間は特許権が出願日から20年、実用新案権が出願日から10年であり、特許権の方が長いです。\nイ：× 意匠権は出願日からですが、商標権の存続期間は「登録日」から数えます。\nウ：× 存続期間の更新制度があるのは商標権のみです。\nエ：○ 著作者人格権は著作者の生存中のみですが、著作権（財産権）は原則として生存中＋死後70年まで続くため、著作権の方が長いです。",
    importantTable: [
      ["特許権の存続期間", "出願日から20年"],
      ["実用新案権の存続期間", "出願日から10年"],
      ["意匠権の存続期間", "出願日から25年"],
      ["商標権の存続期間", "登録日から10年（更新可能）"],
      ["著作権の存続期間", "著作者の生存中および死後70年（人格権は生存中のみ）"]
    ]
  },
  {
    id: 13,
    title: "問題 13 知的財産権：取得手続き",
    question: "特許権・実用新案権・意匠権・商標権・著作権の取得に関する説明として、最も不適切なものはどれか。",
    options: [
      "特許出願・意匠登録出願・商標登録出願では、出願してから方式審査と実体審査が行われるが、実用新案登録出願では方式審査のみである。",
      "特許権と商標権には、審査請求制度がある。",
      "意匠登録出願・商標登録出願の審査では、方式審査を通過すると自動的に実体審査が行われる。",
      "著作者人格権および著作権はともに、取得手続きは必要なく、著作物を創作した時点で自動的に権利が発生する。"
    ],
    answer: 1,
    explanation: "ア：○ 実用新案登録出願は無審査主義であり、実体審査は行われません。\nイ：× 審査請求制度があるのは「特許権」のみです。商標権には審査請求制度はありません（自動的に実体審査が行われます）。\nウ：○ 意匠権と商標権は自動的に実体審査に移行します。\nエ：○ 著作権と著作者人格権は創作時に自動的に発生します（無方式主義）。",
    importantTable: [
      ["特許権", "方式審査・実体審査あり。審査請求制度あり（出願から3年以内）。"],
      ["実用新案権", "無審査（方式審査のみ）。"],
      ["意匠権・商標権", "方式審査・実体審査あり。審査請求は不要（自動審査）。"],
      ["著作権", "取得手続き不要（自動発生）。"]
    ]
  },
  {
    id: 14,
    title: "問題 14 知的財産権：権利侵害の対応等",
    question: "特許権・実用新案権・意匠権・商標権・著作権の権利侵害の対応等に関する説明として、最も適切なものはどれか。",
    options: [
      "特許権や実用新案権において、権利侵害に対抗して差止請求を行う場合、特許庁から「技術評価書」を取得して提示する必要がある。",
      "特許法・実用新案法・意匠法・商標法では、登録の無効を求める無効審判を請求することができるが、商標法にはさらに不使用取消審判制度がある。",
      "特許権・実用新案権・意匠権・商標権・著作権のいずれも、権利侵害に対して、差し止めや損害賠償を請求することができるが、著作権侵害に対して刑事告訴を行うことはできない。",
      "CDとして販売している歌謡曲について、作詞家や作曲家と違い、歌手は楽曲を創作していないため、無断でコピーして販売された場合、歌手は差止請求を行うことができない。"
    ],
    answer: 1,
    explanation: "ア：× 技術評価書が必要なのは無審査で登録される「実用新案権」のみです。特許権では不要です。\nイ：○ 商標法では、継続して3年以上使用されていない登録商標に対して「不使用取消審判」を請求できます。\nウ：× 著作権侵害に対しても刑事告訴を行うことが可能です。\nエ：× 歌手などの実演家には「著作隣接権」が認められているため、差止請求などの対抗措置を取ることができます。",
    importantTable: [
      ["実用新案技術評価書", "実用新案権は無審査のため、権利行使の前に特許庁からの技術評価書の提示が必要。"],
      ["不使用取消審判", "商標法特有の制度。3年以上使用されていない商標の登録を取り消すことができる。"]
    ]
  }
];

export default function App() {
  const [userId, setUserId] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState('home'); // 'home', 'quiz', 'history'
  const [quizMode, setQuizMode] = useState('all'); // 'all', 'wrong', 'review'
  
  const [userData, setUserData] = useState({ history: {}, progress: null });
  const [filteredQuestions, setFilteredQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [resumePromptVisible, setResumePromptVisible] = useState(false);

  // === Firebase Logic ===
  const login = async (e) => {
    e.preventDefault();
    if (!userId.trim()) return;
    setLoading(true);
    try {
      await signInAnonymously(auth);
      await loadUserData(userId);
      setIsLoggedIn(true);
    } catch (error) {
      console.error("Login Error:", error);
      alert("ログインに失敗しました。");
    } finally {
      setLoading(false);
    }
  };

  const loadUserData = async (uid) => {
    try {
      const docRef = doc(db, APP_ID, uid);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        const data = docSnap.data();
        setUserData({
          history: data.history || {},
          progress: data.progress || null
        });
        if (data.progress && data.progress.index > 0) {
          setResumePromptVisible(true);
        }
      } else {
        setUserData({ history: {}, progress: null });
      }
    } catch (error) {
      console.error("Load Data Error:", error);
      setUserData({ history: {}, progress: null });
    }
  };

  const saveUserDataToCloud = async (newData) => {
    try {
      const docRef = doc(db, APP_ID, userId);
      await setDoc(docRef, newData, { merge: true });
    } catch (error) {
      console.error("Save Data Error:", error);
    }
  };

  // === Quiz Logic ===
  const getFilteredQuestions = (targetMode) => {
    if (targetMode === 'wrong') {
      return quizData.filter(q => userData.history[q.id]?.isCorrect === false);
    }
    if (targetMode === 'review') {
      return quizData.filter(q => userData.history[q.id]?.needsReview === true);
    }
    return quizData;
  };

  const startQuiz = (selectedMode) => {
    const questions = getFilteredQuestions(selectedMode);
    if (questions.length === 0) {
      alert("該当する問題がありません。");
      return;
    }
    setQuizMode(selectedMode);
    setFilteredQuestions(questions);
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setShowExplanation(false);
    setMode('quiz');
    
    // reset progress if starting fresh
    const updatedData = { ...userData, progress: { index: 0, mode: selectedMode } };
    setUserData(updatedData);
    saveUserDataToCloud(updatedData);
  };

  const resumeQuiz = () => {
    const savedMode = userData.progress?.mode || 'all';
    const questions = getFilteredQuestions(savedMode);
    let targetIndex = userData.progress?.index || 0;
    
    if (questions.length === 0 || targetIndex >= questions.length) {
      alert("再開できる問題が見つかりませんでした。最初から開始します。");
      startQuiz('all');
      setResumePromptVisible(false);
      return;
    }

    setQuizMode(savedMode);
    setFilteredQuestions(questions);
    setCurrentQuestionIndex(targetIndex);
    setSelectedOption(null);
    setShowExplanation(false);
    setMode('quiz');
    setResumePromptVisible(false);
  };

  const discardProgress = () => {
    const updatedData = { ...userData, progress: null };
    setUserData(updatedData);
    saveUserDataToCloud(updatedData);
    setResumePromptVisible(false);
  };

  const handleAnswer = (index) => {
    if (selectedOption !== null) return; // Prevent multiple clicks
    
    setSelectedOption(index);
    setShowExplanation(true);
    
    const currentQ = filteredQuestions[currentQuestionIndex];
    const isCorrect = index === currentQ.answer;
    
    const newHistory = {
      ...userData.history,
      [currentQ.id]: {
        ...userData.history[currentQ.id],
        isCorrect,
        timestamp: new Date().toISOString()
      }
    };
    
    const newProgress = { index: currentQuestionIndex + 1, mode: quizMode };
    const updatedData = { ...userData, history: newHistory, progress: newProgress };
    
    setUserData(updatedData);
    saveUserDataToCloud(updatedData);
  };

  const toggleReviewFlag = (qId) => {
    const currentStatus = userData.history[qId]?.needsReview || false;
    const newHistory = {
      ...userData.history,
      [qId]: {
        ...userData.history[qId],
        needsReview: !currentStatus
      }
    };
    const updatedData = { ...userData, history: newHistory };
    setUserData(updatedData);
    saveUserDataToCloud(updatedData);
  };

  const nextQuestion = () => {
    if (currentQuestionIndex + 1 < filteredQuestions.length) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedOption(null);
      setShowExplanation(false);
    } else {
      // Finished
      alert("お疲れ様でした！全問終了しました。");
      const updatedData = { ...userData, progress: null };
      setUserData(updatedData);
      saveUserDataToCloud(updatedData);
      setMode('home');
    }
  };

  const exitQuiz = () => {
    // Progress is already saved during handleAnswer
    setMode('home');
  };

  const logout = () => {
    setUserId('');
    setIsLoggedIn(false);
    setUserData({ history: {}, progress: null });
    setMode('home');
  };

  // === Render Components ===
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-xl shadow-lg max-w-md w-full">
          <div className="flex justify-center mb-6">
            <div className="bg-blue-100 p-3 rounded-full">
              <BookOpen className="w-8 h-8 text-blue-600" />
            </div>
          </div>
          <h1 className="text-2xl font-bold text-center text-gray-800 mb-2">スマート問題集</h1>
          <p className="text-center text-gray-500 mb-8">著作権と不正競争防止法</p>
          
          <form onSubmit={login} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">合言葉 (ユーザーID)</label>
              <input 
                type="text" 
                value={userId}
                onChange={(e) => setUserId(e.target.value)}
                placeholder="任意の合言葉を入力"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                required
              />
              <p className="text-xs text-gray-400 mt-2">
                ※同じ合言葉を使えば、別の端末でも学習データを同期して続きから再開できます。
              </p>
            </div>
            <button 
              type="submit" 
              disabled={loading || !userId.trim()}
              className="w-full bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors disabled:bg-blue-300 flex justify-center items-center"
            >
              {loading ? <RotateCcw className="w-5 h-5 animate-spin" /> : "学習を始める"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <RotateCcw className="w-8 h-8 text-blue-600 animate-spin" />
      </div>
    );
  }

  if (mode === 'home') {
    const totalQuestions = quizData.length;
    const answeredCount = Object.keys(userData.history).filter(k => userData.history[k]?.isCorrect !== undefined).length;
    const correctCount = Object.values(userData.history).filter(h => h?.isCorrect).length;

    return (
      <div className="min-h-screen bg-gray-50 p-4 md:p-8">
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm">
            <div className="flex items-center space-x-2">
              <div className="bg-blue-100 p-2 rounded-lg"><BookOpen className="w-5 h-5 text-blue-600"/></div>
              <h1 className="text-xl font-bold text-gray-800">スマート問題集</h1>
            </div>
            <button onClick={logout} className="text-gray-500 hover:text-gray-700 flex items-center text-sm">
              <LogOut className="w-4 h-4 mr-1"/> ログアウト
            </button>
          </div>

          {resumePromptVisible && (
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 shadow-sm">
              <h2 className="text-lg font-bold text-blue-800 flex items-center mb-2">
                <RotateCcw className="w-5 h-5 mr-2"/>
                前回の続きから再開できます
              </h2>
              <p className="text-blue-600 mb-4">
                前回は <strong>{userData.progress?.mode === 'all' ? 'すべての問題' : userData.progress?.mode === 'wrong' ? '前回不正解のみ' : '要復習のみ'}</strong> の 
                <strong> {userData.progress?.index + 1}問目 </strong> から未解答です。
              </p>
              <div className="flex flex-wrap gap-3">
                <button onClick={resumeQuiz} className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition">
                  続きから再開する
                </button>
                <button onClick={discardProgress} className="bg-white text-blue-600 border border-blue-300 px-4 py-2 rounded-lg font-medium hover:bg-blue-50 transition">
                  最初から始める
                </button>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 space-y-4">
              <h2 className="text-lg font-bold text-gray-800 border-b pb-2">学習モード選択</h2>
              <button 
                onClick={() => startQuiz('all')}
                className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-blue-50 hover:border-blue-200 border border-transparent rounded-xl transition-all group"
              >
                <div className="flex items-center text-gray-700 group-hover:text-blue-700 font-medium">
                  <Play className="w-5 h-5 mr-3 text-gray-400 group-hover:text-blue-500"/>
                  すべての問題
                </div>
                <span className="text-sm text-gray-500 bg-white px-2 py-1 rounded shadow-sm">{totalQuestions}問</span>
              </button>
              
              <button 
                onClick={() => startQuiz('wrong')}
                className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-red-50 hover:border-red-200 border border-transparent rounded-xl transition-all group"
              >
                <div className="flex items-center text-gray-700 group-hover:text-red-700 font-medium">
                  <X className="w-5 h-5 mr-3 text-gray-400 group-hover:text-red-500"/>
                  前回不正解の問題
                </div>
                <span className="text-sm text-gray-500 bg-white px-2 py-1 rounded shadow-sm">
                  {quizData.filter(q => userData.history[q.id]?.isCorrect === false).length}問
                </span>
              </button>

              <button 
                onClick={() => startQuiz('review')}
                className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-yellow-50 hover:border-yellow-200 border border-transparent rounded-xl transition-all group"
              >
                <div className="flex items-center text-gray-700 group-hover:text-yellow-700 font-medium">
                  <CheckSquare className="w-5 h-5 mr-3 text-gray-400 group-hover:text-yellow-500"/>
                  要復習の問題
                </div>
                <span className="text-sm text-gray-500 bg-white px-2 py-1 rounded shadow-sm">
                  {quizData.filter(q => userData.history[q.id]?.needsReview === true).length}問
                </span>
              </button>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between">
              <div>
                <h2 className="text-lg font-bold text-gray-800 border-b pb-2 mb-4">学習の進捗</h2>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="bg-gray-50 p-4 rounded-lg text-center">
                    <p className="text-xs text-gray-500 font-medium mb-1">解答済</p>
                    <p className="text-2xl font-bold text-gray-800">{answeredCount}<span className="text-sm text-gray-400 ml-1">/ {totalQuestions}</span></p>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-lg text-center">
                    <p className="text-xs text-blue-600 font-medium mb-1">正解数</p>
                    <p className="text-2xl font-bold text-blue-700">{correctCount}</p>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setMode('history')}
                className="w-full py-3 bg-gray-800 text-white rounded-lg font-medium hover:bg-gray-700 transition flex justify-center items-center"
              >
                <BarChart2 className="w-5 h-5 mr-2" /> 学習履歴を見る
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (mode === 'history') {
    const pieData = [
      { name: '正解', value: Object.values(userData.history).filter(h => h?.isCorrect).length, color: '#3b82f6' },
      { name: '不正解', value: Object.values(userData.history).filter(h => h?.isCorrect === false).length, color: '#ef4444' },
      { name: '未解答', value: quizData.length - Object.values(userData.history).filter(h => h?.isCorrect !== undefined).length, color: '#e5e7eb' }
    ];

    return (
      <div className="min-h-screen bg-gray-50 p-4 md:p-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold text-gray-800 flex items-center">
              <BarChart2 className="w-6 h-6 mr-2 text-blue-600" /> 学習履歴
            </h1>
            <button onClick={() => setMode('home')} className="flex items-center px-4 py-2 bg-white border border-gray-300 rounded-lg shadow-sm hover:bg-gray-50 transition font-medium text-gray-700">
              <Home className="w-4 h-4 mr-2" /> ホームへ戻る
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="col-span-1 md:col-span-1 bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center justify-center">
              <h3 className="text-sm font-medium text-gray-500 mb-4 w-full text-left">正答状況</h3>
              <div className="w-full h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={pieData} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="col-span-1 md:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-xs text-gray-700 uppercase bg-gray-50 border-b">
                    <tr>
                      <th className="px-4 py-3">No.</th>
                      <th className="px-4 py-3">結果</th>
                      <th className="px-4 py-3">要復習</th>
                      <th className="px-4 py-3">問題概要</th>
                    </tr>
                  </thead>
                  <tbody>
                    {quizData.map((q) => {
                      const hist = userData.history[q.id];
                      return (
                        <tr key={q.id} className="border-b hover:bg-gray-50">
                          <td className="px-4 py-3 font-medium text-gray-900">{q.id}</td>
                          <td className="px-4 py-3">
                            {hist?.isCorrect === true ? (
                              <span className="text-blue-600 flex items-center font-bold"><Check className="w-4 h-4 mr-1"/> 正解</span>
                            ) : hist?.isCorrect === false ? (
                              <span className="text-red-500 flex items-center font-bold"><X className="w-4 h-4 mr-1"/> 不正解</span>
                            ) : (
                              <span className="text-gray-400">-</span>
                            )}
                          </td>
                          <td className="px-4 py-3">
                            <button 
                              onClick={() => toggleReviewFlag(q.id)}
                              className={`p-1 rounded ${hist?.needsReview ? 'text-yellow-500 bg-yellow-50' : 'text-gray-300 hover:text-gray-500'}`}
                            >
                              {hist?.needsReview ? <CheckSquare className="w-5 h-5" /> : <Square className="w-5 h-5" />}
                            </button>
                          </td>
                          <td className="px-4 py-3 truncate max-w-xs">{q.title}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // mode === 'quiz'
  const currentQ = filteredQuestions[currentQuestionIndex];
  if (!currentQ) return null;

  const isAnswered = selectedOption !== null;
  const isCorrectAnswer = isAnswered && selectedOption === currentQ.answer;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:py-8 md:px-4">
      <div className="max-w-3xl w-full mx-auto flex-1 flex flex-col bg-white md:rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b bg-white z-10">
          <div className="flex items-center space-x-4">
            <button onClick={exitQuiz} className="p-2 text-gray-500 hover:bg-gray-100 rounded-lg transition">
              <X className="w-5 h-5" />
            </button>
            <div className="text-sm font-medium text-gray-500">
              問題 {currentQuestionIndex + 1} / {filteredQuestions.length}
            </div>
          </div>
          <div className="flex space-x-1">
            {filteredQuestions.map((_, idx) => (
              <div 
                key={idx} 
                className={`h-2 w-2 rounded-full ${idx === currentQuestionIndex ? 'bg-blue-600' : idx < currentQuestionIndex ? 'bg-blue-200' : 'bg-gray-200'}`}
              />
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          
          {/* Question */}
          <div>
            <h2 className="text-xl font-bold text-gray-800 mb-4">{currentQ.title}</h2>
            <div className="text-gray-700 whitespace-pre-wrap leading-relaxed text-lg">
              {currentQ.question}
            </div>
          </div>

          {/* Options */}
          <div className="space-y-3">
            {currentQ.options.map((opt, idx) => {
              let btnClass = "w-full text-left p-4 rounded-xl border-2 transition-all flex items-start ";
              
              if (!isAnswered) {
                btnClass += "border-gray-200 hover:border-blue-400 hover:bg-blue-50 bg-white";
              } else {
                if (idx === currentQ.answer) {
                  btnClass += "border-blue-500 bg-blue-50 text-blue-800"; // Correct
                } else if (idx === selectedOption) {
                  btnClass += "border-red-500 bg-red-50 text-red-800"; // Wrong selected
                } else {
                  btnClass += "border-gray-200 bg-gray-50 opacity-50"; // Other
                }
              }

              return (
                <button 
                  key={idx}
                  onClick={() => handleAnswer(idx)}
                  disabled={isAnswered}
                  className={btnClass}
                >
                  <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full border border-current mr-4 font-bold font-mono">
                    {['ア','イ','ウ','エ'][idx]}
                  </span>
                  <span className="mt-1">{opt}</span>
                  {isAnswered && idx === currentQ.answer && (
                    <Check className="w-6 h-6 ml-auto text-blue-600" />
                  )}
                  {isAnswered && idx === selectedOption && idx !== currentQ.answer && (
                    <X className="w-6 h-6 ml-auto text-red-600" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Explanation */}
          {showExplanation && (
            <div className="mt-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className={`p-4 rounded-t-xl text-white font-bold flex items-center justify-between ${isCorrectAnswer ? 'bg-blue-600' : 'bg-red-500'}`}>
                <div className="flex items-center text-xl">
                  {isCorrectAnswer ? <><Check className="w-6 h-6 mr-2"/> 正解</> : <><X className="w-6 h-6 mr-2"/> 不正解</>}
                </div>
                <button 
                  onClick={() => toggleReviewFlag(currentQ.id)}
                  className="flex items-center bg-white/20 hover:bg-white/30 px-3 py-1.5 rounded-lg transition text-sm"
                >
                  {userData.history[currentQ.id]?.needsReview ? (
                    <><CheckSquare className="w-4 h-4 mr-1.5" /> 要復習(ON)</>
                  ) : (
                    <><Square className="w-4 h-4 mr-1.5" /> 要復習(OFF)</>
                  )}
                </button>
              </div>
              
              <div className="border border-t-0 border-gray-200 rounded-b-xl p-6 bg-gray-50 space-y-6">
                <div>
                  <h3 className="font-bold text-gray-800 border-b pb-2 mb-3">解説</h3>
                  <div className="text-gray-700 whitespace-pre-wrap leading-relaxed text-sm">
                    {currentQ.explanation}
                  </div>
                </div>

                {currentQ.importantTable && currentQ.importantTable.length > 0 && (
                  <div className="bg-white border border-yellow-200 rounded-lg overflow-hidden shadow-sm">
                    <div className="bg-yellow-50 px-4 py-2 border-b border-yellow-200 font-bold text-yellow-800 flex items-center">
                      <AlertCircle className="w-4 h-4 mr-2"/> ここが重要
                    </div>
                    <table className="w-full text-sm">
                      <tbody>
                        {currentQ.importantTable.map((row, idx) => (
                          <tr key={idx} className="border-b last:border-0 border-gray-100">
                            <td className="p-3 bg-gray-50 text-gray-700 font-semibold w-1/3 align-top">
                              {row[0]}
                            </td>
                            <td className="p-3 text-gray-600 whitespace-pre-wrap align-top">
                              {row[1]}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                <div className="pt-4">
                  <button 
                    onClick={nextQuestion}
                    className="w-full bg-gray-800 text-white font-bold py-4 rounded-xl hover:bg-gray-700 transition shadow-lg flex justify-center items-center"
                  >
                    {currentQuestionIndex + 1 < filteredQuestions.length ? (
                      <>次の問題へ <ChevronRight className="w-5 h-5 ml-2"/></>
                    ) : (
                      <>結果を見る</>
                    )}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}