const site_data = {
  "HowToUpdate":[
    "🛠 更新する人へ / How to update",
    "このサイトの内容は、ほぼ全部このJSON を書き換えるだけで更新できます。",
    "★2Gサイト用 JSON構造メモ★",
    "・meta        … サイト名・学年・バージョン",
    "・classes     … A/B/C/D 各クラスの情報（担任・カラー等）",
    "・today       … 学年共通の一日情報",
    " └ perClass  … クラス（A/B/C/D）　※ここは入力不要",
    "・thisWeek    … 今週の要点（学年共通）",
    "・deadlines   … 直近の締切（現在は未使用 / 表示セクションは廃止）",
    "・events      … 行事カウントダウン（体育祭・合唱コンなど）",
    "・upcoming    … 今後の予定",
    "・tests       … テスト範囲（教科ごと・4クラス分まとめ）",
    "・goals       … 各クラスの目標カレンダー（A/B/C/D）",
    "・surveys     … アンケート（Googleフォーム連携）",
    "・faqs        … FAQ",
    "・forms       … 意見箱・質問フォーム（クラス別）・新機能募集",
    "・others      … その他リンク",
    "・games       … 数学アーケード（Scratchゲーム。url を入れればカードが開く。comingSoon:true で“制作中”）",
    "・updates     … 更新履歴",
    "・policy      … サイトポリシー"
  ],
  "meta": {
    "siteName": "2年 学年サイト",
    "siteNameSub": "静岡大学教育学部附属静岡中学校 2年",
    "schoolName": "静岡大学教育学部附属静岡中学校",
    "grade": "2年",
    "version": "Ver.1.5,0",
    "updatedAt": "2026-12-30"
  },
  "classes": [
    { "id": "A", "name": "A組", "color": "#e5484d", "colorSoft": "#fdecec", "colorInk": "#a01e22", "teacher": "" },
    { "id": "B", "name": "B組", "color": "#2f6fed", "colorSoft": "#eaf1fe", "colorInk": "#1e46a3", "teacher": "" },
    { "id": "C", "name": "C組", "color": "#e8a400", "colorSoft": "#fdf4dd", "colorInk": "#8a5f00", "teacher": "" },
    { "id": "D", "name": "D組", "color": "#2f9e5c", "colorSoft": "#e6f5ec", "colorInk": "#1e7a44", "teacher": "" }
  ],
  "today": {
    "note": "夏休み中は時間割はお休みモードです。8月27日に更新します。",
    "dismissalTime": "—",
    "perClass": {
      "A": {},
      "B": {},
      "C": {},
      "D": {}
    }
  },
  "thisWeek": {
    "range": "12/13(日)〜12/19(土)",
    "highlights": [
      "奴ら（風邪とかインフルとか）が流行ってますぜ…。お気をつけて…"
    ]
  },
  "deadlines": [],
  "events": [
    {
      "date": "2027-01-14",
      "title": "実力テスト",
      "icon": "✏",
      "target": "all"
    },
    {
      "date": "2027-02-02",
      "title": "定期テスト",
      "icon": "📚",
      "target": "all"
    },
    {
      "date": "2027-02-10",
      "title": "学年旅行",
      "icon": "🦌",
      "target": "all"
    }
  ],
  "upcoming": [
    { "date": "01/14(木)", "title": "実力テスト", "target": "all" },
    { "date": "02/02(火)", "title": "定期テスト", "target": "all" },
    { "date": "02/10(水)", "title": "学年旅行出発", "target": "all" }
  ],
  "tests": {
    "name": "後期末テスト範囲",
    "period": "2026/2/2(火)",
    "subjects": [
      {
        "subject": "国語",
        "teacher": "井上先生",
        "range": "漢字の書き（小1〜中1）、漢字の読み（小1〜中2）、文学的文章、説明的文章、文法（自立語の活用まで）、条件作文",
        "tip": "身の回りの本や文章をたくさん読む",
        "perClass": {}
      },
      {
        "subject": "数学",
        "teacher": "斎藤先生、西谷先生",
        "range": "式の計算〜平行と合同(三角形の合同)、データの分布＋実力問題",
        "tip": "「なぜそうなるのか」「本当にそうなのか」を説明できるように",
        "perClass": {}
      },
      {
        "subject": "英語",
        "teacher": "小野先生",
        "range": "中1の全範囲、Unit1〜Unit8(第五文系まで、受け身はなし)、English songs、授業で取り組んだドリルプリント、附属三校に関する題材、その他授業内容",
        "tip": "授業の内容やプリントをよく復習",
        "perClass": {}
      },
      {
        "subject": "理科",
        "teacher": "糟屋先生(?)",
        "range": "生物分野すべて、化学分野すべて、実力問題",
        "tip": "回路図の作図、計算練習をしておく",
        "perClass": {}
      },
      {
        "subject": "社会",
        "teacher": "菅原先生、井村先生",
        "range": "歴史:江戸時代(幕藩体制の確立と対外政策)〜幕末（欧米の進出と日本の開国） / 地理:中国・四国地方〜中部地方",
        "tip": "文章で説明できるように",
        "perClass": {}
      }
    ]
  },
  "goals": {
    "monthLabel": "",
    "byClass": {}
  },
  "surveys": [],
  "faqs": [
    {
      "category": "サイト",
      "q": "この学年サイトはClassroomと何が違う？",
      "a": "Classroomは連絡・課題配布用。このサイトは『今日/今週の予定』『テスト範囲』『みんなの質問と答え』『意見・要望を送る場所』を学年（A/B/C/D組）でまとめた場所です。"
    },
    {
      "category": "サイト",
      "q": "自分のクラスを設定できる？",
      "a": "右下の歯車マーク（表示設定）から「自分のクラス」を選ぶと、開いた時に最初にそのクラスが表示されます。この端末にだけ保存されます。"
    },
    {
      "category": "サイト",
      "q": "スマホでも見られる？",
      "a": "はい。下のタブから予定・テスト・FAQ・送るにすぐ移動できます。スマホ最優先で作っています。"
    },
    {
      "category": "サイト",
      "q": "検索の使い方",
      "a": "サイト上部の検索欄に言葉を入れると、候補が下に表示されます。候補を押すとその場所へ移動します。「時間割」「テスト範囲」「文化祭」「ゲーム」など、1つの単語で探せます。上下キーで選んでEnterでも移動できます。"
    },
    {
      "category": "予定",
      "q": "他のクラスの時間割も見られる？",
      "a": "見られます。ヒーロー（一番上）のA/B/C/Dタブで切り替えてください。"
    },
    {
      "category": "予定",
      "q": "行事カウントダウンに後期末テストと学年旅行増やせば？",
      "a": "それぞれの日が分かり次第追加します。"
    },
    {
      "category": "学校生活",
      "q": "留年する方法はありますか？",
      "a": "ありません。"
    },
    {
      "category": "送る",
      "q": "意見箱ってどうやったら使えるん？",
      "a": "意見箱は現在2Bのみが対応しています。各クラスの学代からURLを入手し次第使えるようになります。"
    },
    {
      "category": "テスト",
      "q": "教科がまだ『不明』のところがある",
      "a": "情報待ちです。分かり次第このサイトに載せます。"
    },
    {
      "category": "その他",
      "q": "サイトを直したい / 機能追加してほしい",
      "a": "『送る → 新機能募集』からアイデアを送ってください。検討して、次のバージョンで反映します。"
    }
  ],
  "forms": {
    "opinion": {
      "title": "意見箱",
      "when": "サイトや学年への意見・要望を伝えたいとき（クラスごとの送信先）",
      "byClass": {
        "A": "",
        "B": "https://docs.google.com/forms/d/e/1FAIpQLSd5qkBAPiNX7OYXFAxGBEELP4qEMGAw58c2ybAV6kwWkO5htA/viewform?usp=header",
        "C": "",
        "D": ""
      }
    },
    "question": {
      "title": "質問フォーム",
      "when": "分からないこと・確認したいことを聞きたいとき（回答はFAQに載ります）",
      "url": "https://docs.google.com/forms/d/e/1FAIpQLSdNvyGR-xDc3Wj-JMW2fgsPdXv9-6yhcHymdujjnK2Pu2iBCw/viewform?usp=header"
    },
    "monitor": {
      "title": "学代監視ボックス",
      "when": "2Bの学代がサボってて叩きたいとき",
      "classes": ["B"],
      "url": "https://docs.google.com/forms/d/e/1FAIpQLSeagaMdfONGNLIPFiStCXsiKRJNhXR7HpdL7qMfGEunF5bGUQ/viewform?usp=publish-editor"
    },
    "feature": {
      "title": "新機能募集",
      "when": "サイトに欲しい機能・改善アイデアを送りたいとき",
      "url": "https://docs.google.com/forms/d/e/1FAIpQLScpDxm3ZAMroNrju-CbonK2S0lH0-hEsSvYQ2RzTn7W8grFTw/viewform?usp=header"
    }
  },
  "others": [
    {
      "title": "選挙管理委員会ポータル",
      "desc": "coming soon",
      "url": "#",
      "disabled": true
    },
    {
      "title": "サイトポリシー",
      "desc": "このサイトの使い方・書き込みルール",
      "url": "#site-policy"
    }
  ],
  "games": {
    "note": "数学係が作ったScratchのゲームです。カードを押すとScratchのページが別タブで開きます。",
    "items": [
      {
        "title": "15puzzle",
        "desc": "1〜15のタイルを1マスずつ動かして、番号順に並べるパズル。",
        "tag": "パズル",
        "icon": "🔢",
        "color": "#2f6fed",
        "url": "https://scratch.mit.edu/projects/1362334943/"
      },
      {
        "title": "Lights Out",
        "desc": "ライトを押すと、押した場所と上下左右が反転。全部消灯させよう。",
        "tag": "パズル",
        "icon": "💡",
        "color": "#e8a400",
        "url": "https://scratch.mit.edu/projects/1363802202/"
      },
      {
        "title": "Gate Number",
        "desc": "左右のゲートを選んで数字を変えながら進み、最後のボスを倒す。",
        "tag": "計算",
        "icon": "🚪",
        "color": "#2f9e5c",
        "url": "https://scratch.mit.edu/projects/1383076141/"
      },
      {
        "title": "Infinity Tower",
        "desc": "式の答えを入力して上の階へ。何階まで登れるか挑戦。",
        "tag": "計算",
        "icon": "🗼",
        "color": "#7c5cff",
        "url": "https://scratch.mit.edu/projects/1384116936/"
      },
      {
        "title": "3n or Not",
        "desc": "数学係が制作中。公開されたらここに追加します。",
        "tag": "制作中",
        "icon": "🧮",
        "color": "#8b93a6",
        "comingSoon": true
      }
    ]
  },
  "policy": [
    "このサイトは、静岡大学教育学部附属静岡中学校 2年の学年サイトです。掲載している情報は運営メンバーが管理・更新しています。",
    "掲載内容は確認して載せていますが、急な変更などで実際の予定と異なる場合があります。最終的な連絡は、学校や先生からの連絡で確認してください。",
    "個人が特定される情報（フルネーム・住所・電話番号など）は書き込まない・送らないでください。",
    "誹謗中傷や、他人を傷つける内容の書き込みは削除します。",
    "サイトの内容は予告なく変更・更新することがあります。最新のバージョンは、右上のバージョン表記と更新履歴で確認してください。",
    "困ったこと・問題を見つけたら『送る』のフォームから運営メンバーに連絡してください。"
  ],
  "updates": [
    {
      "ver":"Ver.1.5.0",
      "date":"2026-12-30",
      "text":"伝達事項を表示できるようにしました。また、伝達事項のユーザーによる投稿が可能になりました。"
    },
    {
      "ver": "Ver.1.4,0",
      "date": "2026-12-12",
      "text": "今週の時間割（月〜金）を追加しました。今日・明日だけでなく、その週の月曜から金曜までの時間割と一日情報（清掃・完全下校・連絡）をまとめて見られます。曜日のタブを押すと日ごとに切り替わり、A/B/C/Dのタブを切り替えるとそのクラスの週表示になります。"
    },
    {
      "ver": "Ver.1.3,1",
      "date": "2026-11-21",
      "text": "データベースにデータが存在しないときに不明と表示されるようになりました。また、演出に軽微な修正を加えました。"
    },
    {
      "ver": "Ver.1.3,0",
      "date": "2026-11-15",
      "text": "背景に雪の演出を設定できるようになりました。"
    },
    {
      "ver": "Ver.1,2,0",
      "date": "2026-10-25",
      "text": "数学アーケードを追加しました。数学係が作ったScratchのゲーム（15puzzle・Lights Out・Gate Number・Infinity Tower）をサイトから遊べます。3n or Notは制作中です。"
    },
    {
      "ver": "Ver.1,1,0",
      "date": "2026-10-18",
      "text": "2年学年サイトを学年向けに正式リリースしました。A/B/C/D組の皆様が使えるよう、今日・今週の予定、テスト範囲、各クラスの目標、委員会連絡、アンケートをひとつにまとめています。時間割と一日情報はデータベースから自動で読み込まれます。"
    },
    {
      "ver": "Ver.1,0,0",
      "date": "2026-10-06",
      "text": "2年学年サイトをプレリリースしました（まずは各クラス内のみ公開）。これから少しずつ使いやすいサイトにしていきます。"
    }
  ]
}
