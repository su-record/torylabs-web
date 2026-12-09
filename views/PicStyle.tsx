import { pageMetadata } from "@/content/seo";
import type { Metadata } from "next";
import { type Lang } from "@/content/i18n";
import { Header, Footer } from "@/components/Chrome";
import { PageSchema } from "@/components/StructuredData";
import Questions from "@/components/Questions";
import { faqTitles } from "@/content/questions";
import PicStyleCopy, { type CopyItem, type CopyLabels } from "@/views/PicStyleCopy";

/** The public repository this page hands out. Both copy blocks use it. */
export const REPO = "https://github.com/su-record/pic-style";

type PageText = {
  eyebrow: string; lead: string[]; intro: string; meta: string;
  copyTitle: string; copyLead: string;
  copy: { install: [string, string]; repo: [string, string] };
  labels: CopyLabels; installLine: string; open: string;
  whatTitle: string; points: { t: string; d: string }[];
  dayTitle: string; dayLead: string; day: { time: string; t: string; d: string }[];
  installTitle: string; steps: { t: string; d: string }[];
  needsTitle: string; needs: [string, string][]; needsText: string;
  faq: [string, string][];
};

const text = {
  en: {
    eyebrow: "Pickle mini-app · daily outfit",
    lead: ["What to wear today,", "settled before the alarm."],
    intro: "Pic Style is a Pickle mini-app that builds a full-body outfit from your own face and your own wardrobe. It reads the day's weather and plans, and how yesterday's outfit actually felt, then shows a new look every morning.",
    meta: "Pickle mini-app · one line to copy · refreshed daily at 05:55",
    copyTitle: "Copy the line, paste it into a Pickle chat",
    copyLead: "That one line is all it takes to start every morning with an outfit. If you would rather read the code first, copy the repository address instead.",
    copy: {
      install: ["Install line for a Pickle chat", "Paste it into a Pickle chat as it is. Pickle reads the repository, creates the mini-app and pulls the first outfit for today's weather."],
      repo: ["GitHub repository", "The public repository with the code and the setup notes. Read it yourself, or hand it to another Pickle to install the same way."],
    },
    labels: { copy: "Copy", copied: "Copied", failed: "Could not copy. Select the text above and copy it manually." },
    installLine: "Make my daily outfit mini-app from this link https://github.com/su-record/pic-style",
    open: "Open on GitHub",
    whatTitle: "What it does",
    points: [
      { t: "Your face, today's weather", d: "One face photo is the base. The look comes out full-body, down to the shoes, chosen against temperature, rain, air quality and what is on your calendar." },
      { t: "Clothes you actually own", d: "Upload pieces from your album or camera. The app reads colour, fit and material, so an outfit starts from your wardrobe instead of a catalogue." },
      { t: "Every morning at 5:55", d: "Set the schedule once. A new look is made for that day's weather and plans, and the chat receives a one-line summary with the mini-app card." },
      { t: "One tap that carries over", d: "Say whether it felt too cold, just right or too warm, and the next morning's layers move to match what you actually felt." },
    ],
    dayTitle: "How a day runs",
    dayLead: "One image in the morning settles the day, and one tap in the evening shapes the next.",
    day: [
      { time: "05:55", t: "A new look arrives", d: "A full-body image is drawn for the day's weather, schedule and yesterday's feedback." },
      { time: "Morning", t: "A line and a card", d: "The summary and the mini-app card land in the chat. One tap opens the outfit." },
      { time: "Evening", t: "One tap of feedback", d: "Too cold, just right, too warm. The next outfit's thickness follows it." },
    ],
    installTitle: "Install in three steps",
    steps: [
      { t: "Have one face photo", d: "A straight-on photo of your face is enough. Keep it in the Pickle album or send it in the chat, and the first outfit uses it." },
      { t: "Paste the install line", d: "Paste the line above into a Pickle chat. Pickle reads the repository, creates the mini-app and draws today's outfit. Because it is someone else's code, confirm it once in the app." },
      { t: "Set the morning schedule", d: "Ask Pickle to refresh it at 5:55 every morning and to send the summary with the card. The time can change later." },
    ],
    needsTitle: "What you need",
    needs: [
      ["Pickle app", "The mini-app and its schedule run inside Pickle."],
      ["One face photo", "A clear, straight-on face photo."],
      ["Clothes photos (optional)", "Pieces from your wardrobe make the match far more accurate."],
    ],
    needsText: "Weather and schedule come from the sources connected to your Pickle. On a day with nothing scheduled it dresses for the weather alone; with an empty wardrobe it proposes a combination for the day.",
    faq: [
      ["What is Pic Style?", "A Pickle mini-app that builds a full-body outfit for today's weather and plans from one face photo. It makes a new one every morning and puts it in the mini-app."],
      ["How do I install it?", "Paste the install line into a Pickle chat. Pickle reads the public repository, creates the mini-app and draws the first outfit from your face photo."],
      ["What happens to my face photo?", "It is used to keep your face in the outfit images. Those images are made with Pickle's image editing, so the photo is passed to that feature; it is not uploaded to this page or to the repository."],
      ["Does it refresh on its own every morning?", "Yes, once the schedule is set. At 5:55 it builds a new look from the day's weather, schedule and yesterday's feedback. The app does not need to be open."],
      ["Do I have to upload my clothes?", "No. One face photo is enough to start. Clothes you add are matched first by colour and fit; without them the app proposes a combination for the weather."],
      ["Is it free?", "The mini-app and the repository are free and open. Drawing a new outfit each day uses Pickle's image generation, so it adds to your Pickle usage."],
    ],
  },
  ja: {
    eyebrow: "Pickleミニアプリ · 今日のコーデ",
    lead: ["今日は何を着るか、", "目覚ましより先に決めておきます。"],
    intro: "Pic Styleは、自分の顔写真と手持ちの服から全身コーデを仕立てるPickleミニアプリです。その日の天気と予定、前日に着てみた感想まで見て、毎朝新しいコーデを一枚用意します。",
    meta: "Pickleミニアプリ · 一文をコピーするだけ · 毎朝05:55に自動更新",
    copyTitle: "一文をコピーしてPickleのチャットに貼る",
    copyLead: "毎朝コーデを受け取るのに必要なのはこの一文だけです。先にコードを見たいときは、リポジトリのアドレスをコピーしてください。",
    copy: {
      install: ["Pickleのチャットに貼るインストール用の一文", "そのままPickleのチャットに貼り付けると、Pickleがリポジトリを読んでミニアプリを作り、今日の天気に合わせた最初のコーデまで仕立てます。"],
      repo: ["GitHubリポジトリ", "コードと設定手順がある公開リポジトリです。自分で開いて確かめても、ほかのPickleに渡して同じように入れてもらってもかまいません。"],
    },
    labels: { copy: "コピー", copied: "コピーしました", failed: "コピーできませんでした。上の文を選択してコピーしてください。" },
    installLine: "このリンクで今日のコーデのミニアプリを作って https://github.com/su-record/pic-style",
    open: "GitHubで開く",
    whatTitle: "できること",
    points: [
      { t: "自分の顔で、その日の天気に合わせて", d: "顔写真一枚が基準です。靴先まで入る全身のコーデを、気温・雨・空気の状態とその日の予定を見て選びます。" },
      { t: "実際に持っている服から", d: "アルバムやカメラから服の写真を上げておくと、色・シルエット・素材を読んで、手持ちの服を中心に組み立てます。" },
      { t: "毎朝5時55分に、ひとりでに", d: "予約を一度かければ、その日の天気と予定でコーデを作り直し、チャットに一行のまとめとミニアプリのカードを送ります。" },
      { t: "一度押すだけで翌日に", d: "寒かった・ちょうどいい・暑かったのどれかを押すと、翌朝の重ね着がそれに合わせて変わります。" },
    ],
    dayTitle: "一日の流れ",
    dayLead: "朝の一枚が一日を整え、夜の一度のタップが翌日を変えます。",
    day: [
      { time: "05:55", t: "新しいコーデが届く", d: "その日の天気・予定・前日の感想から全身の画像を作ります。" },
      { time: "朝", t: "一行とカード", d: "まとめとミニアプリのカードがチャットに届きます。タップすればすぐ開きます。" },
      { time: "夜", t: "一度のフィードバック", d: "寒かった・ちょうどいい・暑かった。翌日の厚みがそれに合わせて変わります。" },
    ],
    installTitle: "インストールは三ステップ",
    steps: [
      { t: "顔写真を一枚用意する", d: "正面から撮った顔写真で十分です。Pickleのアルバムに入れておくかチャットに送れば、最初のコーデに使われます。" },
      { t: "インストール用の一文を貼る", d: "上の一文をPickleのチャットに貼り付けます。Pickleがリポジトリを読んでミニアプリを作り、今日のコーデまで仕立てます。ほかの人が作ったコードなので、アプリで一度だけ信頼の確認をします。" },
      { t: "毎朝の予約をかける", d: "毎朝5時55分に更新し、まとめとカードを送るようPickleに頼めば完了です。時間はあとから変えられます。" },
    ],
    needsTitle: "用意するもの",
    needs: [
      ["Pickleアプリ", "ミニアプリと予約はPickleの中で動きます。"],
      ["顔写真1枚", "正面の顔がはっきり写った写真。"],
      ["服の写真（任意）", "手持ちの服を上げておくと、組み合わせの精度が上がります。"],
    ],
    needsText: "天気と予定はPickleにつないだ情報源から確認します。予定が空の日は天気だけを見て選び、クローゼットが空ならその日の天気に合う組み合わせを提案します。",
    faq: [
      ["Pic Styleとは何ですか？", "顔写真一枚から、その日の天気と予定に合わせた全身コーデを作るPickleミニアプリです。毎朝新しく作り、ミニアプリに置いておきます。"],
      ["どうやって入れますか？", "インストール用の一文をPickleのチャットに貼るだけです。Pickleが公開リポジトリを読んでミニアプリを作り、顔写真から最初のコーデまで仕立てます。"],
      ["顔写真はどこで使われますか？", "コーデの画像で顔をそのまま残すために使います。画像はPickleの画像編集機能で作るため、写真はその機能に渡ります。このページやリポジトリに写真を上げることはありません。"],
      ["毎朝ひとりでに更新されますか？", "予約をかければ毎朝5時55分に、その日の天気・予定・前日の感想から新しいコーデを作ります。アプリを開いていなくても動きます。"],
      ["服の写真は必ず要りますか？", "いいえ。顔写真一枚で始められます。クローゼットに上げた服があれば色とシルエットを見て優先して組み、なければ天気に合う組み合わせを新しく提案します。"],
      ["無料ですか？", "ミニアプリとリポジトリは無料で公開しています。毎日のコーデ画像はPickleの画像生成機能で作るため、その分だけPickleの使用量が増えます。"],
    ],
  },
  ko: {
    eyebrow: "피클 미니앱 · 오늘의 코디",
    lead: ["오늘 뭐 입지,", "아침 5시 55분이면 끝납니다."],
    intro: "Pic Style은 내 얼굴과 내 옷장으로 오늘의 전신 코디를 만들어 주는 피클 미니앱입니다. 그날의 날씨와 일정, 어제 입고 다닌 느낌까지 반영해 매일 아침 새 코디 한 장을 보여 줍니다.",
    meta: "피클 미니앱 · 설치 문구 복사 한 번 · 매일 05:55 자동 갱신",
    copyTitle: "설치 문구를 복사해 피클에 붙여넣으면 끝",
    copyLead: "매일 아침 코디를 받아 보는 데 필요한 것은 이 한 줄입니다. 코드를 먼저 보고 싶다면 저장소 주소를 복사하세요.",
    copy: {
      install: ["피클 채팅에 붙여넣는 설치 문구", "피클 채팅방에 그대로 붙여 넣으면 피클이 저장소를 읽고 미니앱을 만들고, 오늘 날씨에 맞춘 첫 코디까지 뽑아 줍니다."],
      repo: ["GitHub 저장소 주소", "코드와 설치 안내가 있는 공개 저장소입니다. 직접 열어 확인하거나, 다른 피클에게 넘겨 같은 방식으로 설치하게 할 수 있습니다."],
    },
    labels: { copy: "복사", copied: "복사했습니다", failed: "복사하지 못했습니다. 위 문구를 직접 선택해 복사해 주세요." },
    installLine: "https://github.com/su-record/pic-style 이걸로 내 오늘의 코디 미니앱 만들어 줘",
    open: "GitHub에서 열기",
    whatTitle: "무엇을 해 주나",
    points: [
      { t: "내 얼굴로, 오늘 날씨에 맞춰", d: "얼굴 사진 한 장이 기준입니다. 발끝까지 나오는 전신 코디를 기온·비·미세먼지와 오늘 일정을 함께 보고 고릅니다." },
      { t: "내 옷장에 있는 옷으로", d: "앨범이나 카메라로 옷 사진을 올려 두면 색·핏·소재를 읽고, 실제로 가진 옷을 먼저 맞춥니다." },
      { t: "매일 아침 5시 55분, 알아서", d: "예약을 한 번 걸어 두면 그날 날씨와 일정으로 코디를 새로 만들고, 채팅으로 한 줄 요약과 미니앱 카드를 보냅니다." },
      { t: "입어 본 느낌이 다음 날로", d: "추웠어요·딱 좋아요·더웠어요 중 하나만 눌러도 다음 날 코디의 두께와 겹침이 달라집니다." },
    ],
    dayTitle: "하루가 이렇게 돌아갑니다",
    dayLead: "아침 한 장이 하루를 정리하고, 저녁 한 번의 탭이 다음 날을 바꿉니다.",
    day: [
      { time: "05:55", t: "새 코디 도착", d: "그날 날씨와 일정, 어제의 피드백으로 전신 이미지 한 장을 새로 만듭니다." },
      { time: "아침", t: "한 줄과 카드", d: "요약과 미니앱 카드가 채팅으로 옵니다. 탭하면 코디가 바로 열립니다." },
      { time: "저녁", t: "한 번의 피드백", d: "추웠어요·딱 좋아요·더웠어요. 다음 코디의 두께가 여기에 맞춰 바뀝니다." },
    ],
    installTitle: "설치 3단계",
    steps: [
      { t: "얼굴 사진 한 장 준비", d: "정면에서 찍은 얼굴 사진이면 충분합니다. 피클 앨범에 두거나 채팅에 올려 두면 첫 코디에 그대로 씁니다." },
      { t: "설치 문구를 피클에 붙여넣기", d: "위 문구를 피클 채팅방에 붙여 넣습니다. 피클이 저장소를 읽어 미니앱을 만들고 오늘 코디를 뽑아 줍니다. 다른 사람이 만든 코드이므로 앱에서 신뢰 확인을 한 번 합니다." },
      { t: "매일 아침 예약 걸기", d: "5시 55분 자동 갱신과 아침 알림을 예약으로 걸어 달라고 하면 끝입니다. 시간은 나중에 말해서 바꿀 수 있습니다." },
    ],
    needsTitle: "준비물",
    needs: [
      ["피클 앱", "미니앱과 예약은 피클 안에서 돕니다."],
      ["얼굴 사진 1장", "정면 얼굴이 잘 나온 사진이면 됩니다."],
      ["옷 사진 (선택)", "가진 옷을 올려 두면 매칭이 훨씬 정확해집니다."],
    ],
    needsText: "날씨와 일정은 피클에 연결된 소스에서 확인합니다. 일정이 비어 있는 날은 날씨만 보고 고르고, 옷장이 비어 있으면 그날 날씨에 맞는 조합을 새로 제안합니다.",
    faq: [
      ["Pic Style은 무엇인가요?", "내 얼굴 사진을 기준으로 오늘 날씨와 일정에 맞춘 전신 코디를 만들어 주는 피클 미니앱입니다. 매일 아침 새로 만들어 미니앱에 올려 둡니다."],
      ["설치는 어떻게 하나요?", "설치 문구를 피클 채팅방에 그대로 붙여 넣으면 됩니다. 피클이 공개 저장소를 읽고 미니앱을 만든 뒤 얼굴 사진으로 첫 코디까지 뽑아 줍니다."],
      ["얼굴 사진은 어디에 쓰이나요?", "코디 이미지에서 얼굴을 그대로 유지하는 데 씁니다. 이미지는 피클의 이미지 편집 기능으로 만들기 때문에 사진이 그 기능으로 전달되고, 이 페이지나 저장소에 사진을 올리지는 않습니다."],
      ["매일 아침 알아서 갱신되나요?", "예약을 걸어 두면 매일 5시 55분에 그날 날씨·일정과 전날 피드백으로 새 코디를 만듭니다. 앱을 켜 두지 않아도 됩니다."],
      ["옷 사진을 꼭 올려야 하나요?", "아니요. 얼굴 사진 한 장이면 시작합니다. 옷장에 올린 옷이 있으면 색과 핏을 보고 먼저 맞추고, 없으면 날씨에 맞는 조합을 새로 제안합니다."],
      ["무료인가요?", "미니앱과 저장소는 무료로 열려 있습니다. 다만 매일 코디 이미지를 만드는 데는 피클의 이미지 생성 기능을 쓰므로 피클 사용량은 그만큼 늘어납니다."],
    ],
  },
} satisfies Record<Lang, PageText>;

export function picStyleMetadata(lang: Lang): Metadata {
  const titles: Record<Lang, string> = {
    en: "Pic Style | A daily outfit mini-app for your Pickle | Tory Labs",
    ja: "Pic Style | Pickleで毎朝のコーデを | Tory Labs",
    ko: "Pic Style | 피클로 만드는 오늘의 코디 | Tory Labs",
  };
  const descriptions: Record<Lang, string> = {
    en: "A Pickle mini-app that builds a full-body outfit for today's weather and plans from your face photo and your wardrobe, refreshed every morning at 5:55. Copy the install line.",
    ja: "顔写真と手持ちの服から、その日の天気と予定に合わせた全身コーデを毎朝5時55分に用意するPickleミニアプリ。インストール用の一文をコピーして始められます。",
    ko: "내 얼굴 사진과 옷장으로 오늘 날씨·일정에 맞춘 전신 코디를 매일 아침 5시 55분에 만들어 주는 피클 미니앱. 설치 문구를 복사해 바로 시작하세요.",
  };
  return pageMetadata(lang, "/pic-style", titles[lang], descriptions[lang]);
}

export default function PicStyle({ lang }: { lang: Lang }) {
  const t = text[lang];
  const items: CopyItem[] = [
    { id: "install", label: t.copy.install[0], note: t.copy.install[1], text: t.installLine, variant: "primary" },
    { id: "repo", label: t.copy.repo[0], note: t.copy.repo[1], text: REPO, variant: "quiet" },
  ];
  return (
    <>
      <PageSchema lang={lang} path="/pic-style" title={t.lead.join(" ")} description={t.intro} questions={t.faq} />
      <Header lang={lang} path="/pic-style" />
      <main lang={lang} className="mx-auto w-full max-w-6xl overflow-x-clip px-6">
        <section className="relative isolate border-b border-[var(--line)] pt-24 pb-16 sm:pt-32 sm:pb-20">
          <div className="signal" aria-hidden="true">
            <i style={{ top: "18%" }} />
          </div>
          <p className="font-mono text-xs tracking-[.16em] text-[var(--accent)]">pic-style / {t.eyebrow}</p>
          <h1 className="mt-6 max-w-4xl text-[clamp(32px,4.6vw,54px)] leading-[1.16] font-semibold tracking-[-.045em]">
            {t.lead.map((line) => <span key={line} className="block text-balance">{line}</span>)}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--muted)]">{t.intro}</p>
          <p className="mt-6 font-mono text-[12.5px] break-all text-[var(--muted)]">{t.meta}</p>

          <div id="copy" className="mx-auto mt-12 w-full max-w-2xl scroll-mt-24">
            <h2 className="text-center text-2xl font-semibold tracking-tight">{t.copyTitle}</h2>
            <p className="mt-3 text-center text-sm leading-relaxed text-[var(--muted)]">{t.copyLead}</p>
            <div className="mt-7"><PicStyleCopy items={items} labels={t.labels} /></div>
            <p className="mt-4 text-center text-sm">
              <a href={REPO} target="_blank" rel="noopener noreferrer" className="inline-flex max-w-full min-w-0 items-center gap-1.5 break-all font-mono text-[12.5px] text-[var(--muted)] underline decoration-[var(--line)] underline-offset-4 transition-colors hover:text-[var(--accent)]">
                {REPO.replace("https://", "")} <span aria-hidden="true">↗</span>
              </a>
            </p>
          </div>
        </section>

        <section id="what" className="scroll-mt-24 border-b border-[var(--line)] py-20">
          <h2 className="mb-10 text-3xl font-semibold tracking-tight">{t.whatTitle}</h2>
          <div className="grid min-w-0 gap-4 sm:grid-cols-2">
            {t.points.map((point, i) => (
              <article key={point.t} data-reveal className="surface min-w-0 rounded-2xl p-7">
                <span className="font-mono text-xs text-[var(--accent)]">0{i + 1}</span>
                <h3 className="mt-3 font-semibold">{point.t}</h3>
                <p className="mt-2 text-sm leading-relaxed break-words text-[var(--muted)]">{point.d}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="day" className="scroll-mt-24 border-b border-[var(--line)] py-20">
          <h2 className="text-3xl font-semibold tracking-tight">{t.dayTitle}</h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">{t.dayLead}</p>
          <ol className="mt-10 grid min-w-0 gap-4 md:grid-cols-3">
            {t.day.map((moment) => (
              <li key={moment.time} data-reveal className="surface flex min-w-0 flex-col rounded-2xl p-6">
                <span className="inline-flex w-fit items-center rounded-full bg-[#f0ecfc] px-3 py-1 font-mono text-[11px] tracking-[.08em] text-[var(--accent)]">{moment.time}</span>
                <h3 className="mt-4 font-semibold">{moment.t}</h3>
                <p className="mt-2 text-sm leading-relaxed break-words text-[var(--muted)]">{moment.d}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="install" className="scroll-mt-24 border-b border-[var(--line)] py-20">
          <h2 className="text-3xl font-semibold tracking-tight">{t.installTitle}</h2>
          <ol className="mt-10 grid min-w-0 gap-4 md:grid-cols-3">
            {t.steps.map((step, i) => (
              <li key={step.t} className="surface min-w-0 rounded-2xl p-6">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#f0ecfc] text-sm text-[var(--accent)]">{i + 1}</span>
                <h3 className="mt-5 font-semibold">{step.t}</h3>
                <p className="mt-2 text-sm leading-relaxed break-words [overflow-wrap:anywhere] text-[var(--muted)]">{step.d}</p>
              </li>
            ))}
          </ol>

          <div className="mt-14 grid min-w-0 gap-10 md:grid-cols-[1fr_1.3fr] md:gap-14">
            <div className="min-w-0">
              <h3 className="text-xl font-semibold">{t.needsTitle}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{t.needsText}</p>
            </div>
            <dl className="min-w-0 space-y-3 text-sm">
              {t.needs.map(([need, description]) => (
                <div key={need} className="flex flex-col gap-0.5 border-b border-[var(--line)] pb-3 sm:flex-row sm:items-baseline sm:gap-4">
                  <dt className="shrink-0 font-medium">{need}</dt>
                  <dd className="min-w-0 leading-relaxed break-words text-[var(--muted)]">{description}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <Questions title={faqTitles[lang]} items={t.faq} />
      </main>
      <Footer lang={lang} />
    </>
  );
}
