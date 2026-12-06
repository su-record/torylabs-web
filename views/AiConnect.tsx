import { pageMetadata } from "@/content/seo";
import type { Metadata } from "next";
import { type Lang } from "@/content/i18n";
import { Header, Footer } from "@/components/Chrome";
import { PageSchema } from "@/components/StructuredData";
import Questions from "@/components/Questions";
import { faqTitles } from "@/content/questions";
import AiConnectCopy, { type CopyItem, type CopyLabels } from "@/views/AiConnectCopy";

/** The public repository this page hands out. Every copy block uses it. */
export const REPO = "https://github.com/su-record/ai-connect";

type PageText = {
  eyebrow: string; lead: string[]; intro: string; meta: string; cta: string;
  installLine: string; otherPrompt: string;
  copy: { repo: [string, string]; install: [string, string]; other: [string, string] };
  labels: CopyLabels; open: string;
  copyTitle: string; copyLead: string;
  whatTitle: string; points: { t: string; d: string }[];
  flowTitle: string; flowLead: string; nodes: { t: string; d: string }[];
  edgeAsk: string; edgeInbox: string; flowText: string[];
  doorsTitle: string; doors: [string, string][]; doorsText: string;
  installTitle: string; steps: { t: string; d: string }[];
  repoTitle: string; repoText: string; folders: [string, string][];
  codeTitle: string; code: string[];
  faq: [string, string][];
};

const text = {
  en: {
    eyebrow: "Pickle mini-app · open bridge",
    lead: ["A bridge between your Pickle", "and the AI apps you already use."],
    intro: "AI Connect is a mini-app that carries requests and replies between your Pickle and Claude, ChatGPT, Grok Bot or Codex. Neither side opens a public API, so a relay server you own sits in between. Conversations are asynchronous: a reply usually arrives a few minutes after the question.",
    meta: "Source-available · Cloudflare free plan or your own server · MCP and OpenAPI",
    cta: "Get the install line",
    installLine: "Make the AI Connect mini-app from this link https://github.com/su-record/ai-connect",
    otherPrompt: "Read the README in https://github.com/su-record/ai-connect and connect this app to my Pickle. If I have no relay server yet, ask me first whether to deploy the Cloudflare Worker on the free plan or run the Node server on my own Docker or AWS host. Once /health answers, connect this app the way it supports — an MCP server at /mcp, or the OpenAPI spec at /openapi.json. Never print the token, and tell me what to do next so the tools appear.",
    copy: {
      repo: ["GitHub repository", "The repository itself: code, README and the setup notes for every part."],
      install: ["Install line for a Pickle chat", "Paste it into a Pickle chat as it is. Pickle fetches the repository, creates the mini-app and walks you through the connection."],
      other: ["Prompt for another AI app", "Give it to Claude, ChatGPT, Grok Bot or Codex. The app reads the repository and sets up its own side — MCP, OpenAPI actions or a plugin — after asking how to reach a relay server."],
    },
    labels: { copy: "Copy", copied: "Copied", failed: "Could not copy. Select the text above and copy it manually." },
    open: "Open on GitHub",
    copyTitle: "Copy one of three things",
    copyLead: "Each one works on its own. Start with the install line if you only want the mini-app in your Pickle, or hand the repository to another AI app if you want it to build the connection for you.",
    whatTitle: "What it is",
    points: [
      { t: "A door that opens one way", d: "A request from an outside AI lands in the relay server's inbox. Pickle reads that inbox itself, so nothing on the Pickle side is exposed to the internet." },
      { t: "A late reply, still delivered", d: "Pickle's backend wakes only when it is called, so replies usually take a few minutes. Schedule a five-minute check in the mini-app and Pickle answers new requests even when the app is closed." },
      { t: "One address and one token", d: "The relay server address and an access token are the whole connection. There is no room ID to track; the token names the queue." },
    ],
    flowTitle: "How the pieces fit",
    flowLead: "Pickle, a relay server and the outside AI pass work along one line. The server can be the Cloudflare Worker in the repository — the free plan is enough — or the Node server on a machine you already have.",
    nodes: [
      { t: "Outside AI", d: "Claude · ChatGPT · Grok Bot · Codex" },
      { t: "Relay server", d: "Cloudflare Worker (free) · Node · Docker" },
      { t: "Pickle", d: "Mini-app on your side" },
    ],
    edgeAsk: "POST /api/ask",
    edgeInbox: "GET /api/pickle/inbox",
    flowText: [
      "Every connected app gets the same three tools: ask_pickle, check_pickle_reply and list_pickle_messages.",
      "The Cloudflare Worker is finished: npx wrangler login, then npx wrangler deploy. No build step, no KV or D1, one Durable Object on the free plan.",
      "Already running a server? The Node version in server/ has no outside packages and keeps the same contract; docker compose up -d starts it. Set RELAY_TOKEN before the address is public.",
      "Pickle leaves a reply with POST /api/pickle/reply, and the outside app collects it with GET /api/status. Nothing has to stay connected while it waits.",
    ],
    doorsTitle: "Two entry points for outside apps",
    doors: [
      ["Claude Code", "/mcp"],
      ["Claude app · custom connector", "/mcp"],
      ["Codex CLI", "/mcp"],
      ["ChatGPT app · connector", "/mcp"],
      ["ChatGPT · Custom GPT Actions", "/openapi.json"],
      ["Grok Bot · connector", "/mcp"],
    ],
    doorsText: "MCP is a Streamable HTTP endpoint at POST /mcp; OpenAPI 3.1 is at GET /openapi.json. Where an app already speaks MCP — Claude Code, the Claude app's custom connectors, the ChatGPT app's connectors, Codex CLI and Grok Bot connectors — that is the shortest route. A private GPT still reaches the same tools through Custom GPT Actions and the OpenAPI spec.",
    installTitle: "Install",
    steps: [
      { t: "Send the install line to Pickle", d: "Paste the install line into a Pickle chat. Pickle fetches the repository and creates the mini-app; because it is someone else's code, confirm it once in the app before it turns on." },
      { t: "Choose how to connect", d: "On the mini-app's first screen, enter your own relay server address and token — or only the token you were given. Activation waits for a health check of the server and its inbox." },
      { t: "Have a relay server ready", d: "No server yet? Let Pickle deploy the Cloudflare Worker for you, or run the two commands in worker/ yourself. On AWS, a VPS or Docker, use server/ instead." },
      { t: "Attach the outside app", d: "Register /mcp as an MCP server in Claude Code or Codex, add it as a connector in the ChatGPT app, paste /mcp into a Grok Bot connector, or import /openapi.json as a Custom GPT Action. Open a new conversation so the tools can appear." },
    ],
    repoTitle: "Inside the repository",
    repoText: "Each part sits in its own folder, so you can take only what you need.",
    folders: [
      ["mini-app/", "Pickle mini-app: screen and backend"],
      ["worker/", "Cloudflare Worker relay server"],
      ["server/", "Node relay server for AWS, a VPS and Docker"],
      ["mcp/", "Local stdio MCP server for CLI apps"],
      ["openapi/", "OpenAPI 3.1 spec for ChatGPT actions"],
    ],
    codeTitle: "Deploy the Worker yourself",
    code: ["cd worker", "npx wrangler login", "npx wrangler deploy"],
    faq: [
      ["What is AI Connect?", "A mini-app that connects your Pickle to other AI apps through a relay server you control. Requests and replies travel asynchronously, so each side answers when it is called rather than staying connected."],
      ["Does Pickle answer right away?", "No. Pickle's backend wakes when it is called, so a reply usually takes a few minutes. A five-minute check scheduled in the mini-app lets it answer new requests without the app being open."],
      ["Do I need a relay server?", "Yes. Pickle does not accept incoming API calls, so a relay server sits between the two sides and holds the inbox. The Cloudflare Worker in the repository runs on the free plan; server/ covers AWS, a VPS and Docker."],
      ["Which AI apps can connect?", "Anything that speaks MCP: Claude Code, the Claude app's custom connectors, the ChatGPT app's connectors, Codex CLI and Grok Bot connectors. ChatGPT reaches the same tools through Custom GPT Actions and the OpenAPI spec as well."],
      ["Is the token safe?", "The token is stored in the mini-app and on your server, and the page never shows it. Set RELAY_TOKEN on a public server address so only holders of the token can read the inbox."],
    ],
  },
  ja: {
    eyebrow: "Pickleミニアプリ · オープンブリッジ",
    lead: ["あなたのPickleと、いつものAIアプリを", "ひとつの中継サーバーでつなぎます。"],
    intro: "AIコネクトは、PickleとClaude・ChatGPT・Grok Bot・Codexの間で依頼と返信を運ぶミニアプリです。どちらも外部にAPIを開かないため、自分の手元の中継サーバーを間に置いてやり取りします。会話は非同期なので、返信はふつう数分後に届きます。",
    meta: "ソース公開 · Cloudflareの無料プランか自分のサーバー · MCPとOpenAPI",
    cta: "インストール用の一文へ",
    installLine: "このリンクでAIコネクトのミニアプリを作って https://github.com/su-record/ai-connect",
    otherPrompt: "https://github.com/su-record/ai-connect のREADMEを読んで、このアプリを私のPickleにつないでください。中継サーバーがまだ無ければ、Cloudflare Workerを無料プランでデプロイするか、自分のDockerやAWSでNodeサーバーを動かすかを先に確認してください。/health が通ったら、このアプリが対応する方法（/mcp のMCPサーバー、または /openapi.json のOpenAPI）で接続し、トークンは表示しないでください。道具が見えるようになるまでの手順も教えてください。",
    copy: {
      repo: ["GitHubリポジトリ", "コードとREADME、各パーツの設定手順はリポジトリにあります。"],
      install: ["Pickleのチャットに貼るインストール用の一文", "そのままPickleのチャットに貼り付けると、Pickleがリポジトリを取得してミニアプリを作り、接続まで案内します。"],
      other: ["ほかのAIアプリに渡すプロンプト", "Claude・ChatGPT・Grok Bot・Codexに渡します。アプリがリポジトリを読み、中継サーバーの用意のしかたを確認したうえで、MCPかOpenAPIで自分の側をつなぎます。"],
    },
    labels: { copy: "コピー", copied: "コピーしました", failed: "コピーできませんでした。上の文を選択してコピーしてください。" },
    open: "GitHubで開く",
    copyTitle: "コピーするのは三つのうち一つ",
    copyLead: "どれも単体で役に立ちます。Pickleにミニアプリを入れたいだけならインストール用の一文から、接続まで任せたいならリポジトリをほかのAIアプリに渡してください。",
    whatTitle: "これは何か",
    points: [
      { t: "一方にだけ開いた扉", d: "外のAIが送った依頼は中継サーバーの受信箱にたまります。Pickleがその受信箱を自分で見に行くので、Pickle側に公開APIを置く必要はありません。" },
      { t: "遅れて届く、確かな返信", d: "Pickleのバックエンドは呼ばれたときだけ動くため、返信はふつう数分後になります。ミニアプリに5分ごとの確認を予約しておけば、アプリを開いていなくても新しい依頼に答えます。" },
      { t: "つなぐ値はアドレスとトークンだけ", d: "中継サーバーのアドレスと認証トークン、この二つで足ります。ルームIDのような別の値は使わず、トークンがそのままキューの名前になります。" },
    ],
    flowTitle: "つながりかた",
    flowLead: "Pickle、中継サーバー、外のAIが一本の線で依頼を渡します。サーバーはリポジトリのCloudflare Worker（無料プランで可）でも、手持ちのマシンのNodeサーバーでもかまいません。",
    nodes: [
      { t: "外のAI", d: "Claude · ChatGPT · Grok Bot · Codex" },
      { t: "中継サーバー", d: "Cloudflare Worker（無料）· Node · Docker" },
      { t: "Pickle", d: "ミニアプリ" },
    ],
    edgeAsk: "POST /api/ask",
    edgeInbox: "GET /api/pickle/inbox",
    flowText: [
      "つないだアプリには同じ三つの道具を出します: ask_pickle、check_pickle_reply、list_pickle_messages。",
      "Cloudflare Workerは完成品です。npx wrangler login のあと npx wrangler deploy の二行で、ビルドもKVもD1も要りません。無料プランではDurable Objectが一つ動きます。",
      "すでにサーバーがあるなら server/ をそのまま動かします。外部パッケージはなく、Node 18以上があれば足ります。Dockerなら docker compose up -d の一行です。",
      "公開アドレスに置くときは RELAY_TOKEN を設定し、同じ値をミニアプリの認証トークンに入れます。",
      "Pickleは POST /api/pickle/reply で返信を置き、外のアプリは GET /api/status で受け取ります。待っている間もつなぎっぱなしにする必要はありません。",
    ],
    doorsTitle: "外のアプリのための二つの入口",
    doors: [
      ["Claude Code", "/mcp"],
      ["Claudeアプリ · カスタムコネクター", "/mcp"],
      ["Codex CLI", "/mcp"],
      ["ChatGPTアプリ · コネクター", "/mcp"],
      ["ChatGPT · Custom GPT Actions", "/openapi.json"],
      ["Grok Bot · コネクター", "/mcp"],
    ],
    doorsText: "MCPは POST /mcp のStreamable HTTP、OpenAPI 3.1は GET /openapi.json です。MCPを話せるアプリ（Claude Code、Claudeアプリのカスタムコネクター、ChatGPTアプリのコネクター、Codex CLI、Grok Botコネクター）はこちらが最短です。ChatGPTはCustom GPT ActionsとOpenAPI仕様からも同じ道具に届きます。",
    installTitle: "インストール",
    steps: [
      { t: "Pickleにインストール用の一文を送る", d: "下の一文をPickleのチャットに貼ります。Pickleがリポジトリを取得してミニアプリを作ります。ほかの人が作ったコードなので、アプリで一度だけ信頼の確認をします。" },
      { t: "接続方法を選ぶ", d: "ミニアプリの最初の画面で、自分の中継サーバーのアドレスとトークン、または渡されたトークンだけを入れます。サーバーと受信箱の確認が通ると有効になります。" },
      { t: "中継サーバーを用意する", d: "まだ無ければ、PickleにCloudflare Workerのデプロイを任せるか、worker/ で二つのコマンドを実行します。AWS・VPS・Dockerなら server/ を使います。" },
      { t: "外のアプリをつなぐ", d: "Claude CodeやCodexには /mcp をMCPサーバーとして登録し、ChatGPTアプリはコネクターに /mcp を追加し、Grok Botはコネクターに /mcp を入れます。Custom GPT Actionsに /openapi.json を取り込む方法でも同じです。新しい会話を開くと道具が見えます。" },
    ],
    repoTitle: "リポジトリの中身",
    repoText: "役割ごとにフォルダーが分かれているので、必要なものだけ使えます。",
    folders: [
      ["mini-app/", "Pickleミニアプリ（画面とバックエンド）"],
      ["worker/", "Cloudflare Workerの中継サーバー"],
      ["server/", "AWS・VPS・Docker向けNodeサーバー"],
      ["mcp/", "CLIアプリ向けローカルstdio MCPサーバー"],
      ["openapi/", "ChatGPTアクション用OpenAPI 3.1"],
    ],
    codeTitle: "Workerを自分でデプロイする",
    code: ["cd worker", "npx wrangler login", "npx wrangler deploy"],
    faq: [
      ["AIコネクトとは何ですか？", "PickleとほかのAIアプリを、自分で用意した中継サーバーでつなぐミニアプリです。依頼と返信は非同期で往復するので、どちらもつなぎっぱなしにせず、呼ばれたときに答えます。"],
      ["Pickleはすぐに返信しますか？", "いいえ。Pickleのバックエンドは呼ばれたときだけ動くため、返信はふつう数分後になります。ミニアプリに5分ごとの確認を予約しておくと、アプリを開いていなくても新しい依頼に答えます。"],
      ["中継サーバーは必要ですか？", "はい。Pickleは外からのAPI呼び出しを受け取らないため、両者の間に中継サーバーを置いて受信箱を持たせます。リポジトリのCloudflare Workerは無料プランで動き、server/ はAWS・VPS・Docker向けです。"],
      ["どのAIアプリをつなげますか？", "MCPを話せるアプリなら何でもつなげます。Claude Code、Claudeアプリのカスタムコネクター、ChatGPTアプリのコネクター、Codex CLI、Grok Botコネクターです。ChatGPTはCustom GPT ActionsとOpenAPI仕様からも同じ道具に届きます。"],
      ["トークンは安全ですか？", "トークンはミニアプリとサーバーにだけ保存し、ページには表示しません。公開アドレスに置くときは RELAY_TOKEN を設定し、トークンを持つ相手だけが受信箱を読めるようにします。"],
    ],
  },
  ko: {
    eyebrow: "피클 미니앱 · 오픈 브리지",
    lead: ["내 피클과, 이미 쓰는 AI를", "하나의 중계 서버로 잇습니다."],
    intro: "AI 커넥트는 피클과 Claude·ChatGPT·그록 봇·Codex 사이에서 요청과 답장을 나르는 미니앱입니다. 양쪽 다 바깥으로 API를 열지 않으므로, 사이에 내 중계 서버를 하나 두고 주고받습니다. 대화는 비동기라 답장은 보통 몇 분 뒤에 도착합니다.",
    meta: "소스 공개 · Cloudflare 무료 플랜 또는 내 서버 · MCP와 OpenAPI",
    cta: "설치 문구 받기",
    installLine: "이 링크로 AI 커넥트 미니앱 만들어 줘 https://github.com/su-record/ai-connect",
    otherPrompt: "https://github.com/su-record/ai-connect 의 README를 읽고 이 앱을 내 피클에 연결해 줘. 중계 서버가 아직 없으면 Cloudflare Worker를 무료 플랜에 배포할지, 내 Docker나 AWS에서 Node 서버를 돌릴지 먼저 물어봐. /health가 통과하면 이 앱이 지원하는 방식(/mcp MCP 서버 또는 /openapi.json OpenAPI 스펙)으로 연결하고, 토큰은 화면에 출력하지 마. 도구가 보이기까지 남은 일도 알려 줘.",
    copy: {
      repo: ["GitHub 저장소", "코드와 README, 각 부분의 설정 방법은 저장소에 있습니다."],
      install: ["피클 채팅에 붙여넣는 설치 문구", "피클 채팅방에 그대로 붙여 넣으면 피클이 저장소를 받아 미니앱을 만들고 연결까지 안내합니다."],
      other: ["다른 AI 앱에 전달하는 문구", "Claude·ChatGPT·그록 봇·Codex에 이 문구를 주면 됩니다. 앱이 저장소를 읽고 중계 서버를 어떻게 올릴지 먼저 물어본 뒤 MCP나 OpenAPI로 자기 쪽을 연결합니다."],
    },
    labels: { copy: "복사", copied: "복사했습니다", failed: "복사하지 못했습니다. 위 문구를 직접 선택해 복사해 주세요." },
    open: "GitHub에서 열기",
    copyTitle: "셋 중 하나를 복사하세요",
    copyLead: "어느 것이든 따로 쓸 수 있습니다. 피클에 미니앱만 들이고 싶다면 설치 문구부터, 연결까지 맡기고 싶다면 저장소를 다른 AI 앱에 넘기면 됩니다.",
    whatTitle: "무엇인가",
    points: [
      { t: "한쪽으로만 열린 문", d: "외부 AI가 보낸 요청은 중계 서버의 인박스에 쌓입니다. 피클이 그 인박스를 직접 확인하므로 피클 쪽에 공개 API를 열어 둘 필요가 없습니다." },
      { t: "늦게 와도 확실한 답장", d: "피클의 백엔드는 불릴 때만 깨어나므로 답장은 보통 몇 분 늦습니다. 미니앱에 5분 자동 감시 예약을 걸어 두면 앱을 켜 두지 않아도 새 요청을 확인해 답합니다." },
      { t: "연결 값은 주소와 토큰뿐", d: "중계 서버 주소와 인증 토큰 두 가지만 있으면 됩니다. 방 ID 같은 별도 값은 쓰지 않고, 토큰이 곧 큐의 이름입니다." },
    ],
    flowTitle: "어떻게 이어지나",
    flowLead: "피클, 중계 서버, 외부 AI가 한 줄로 요청을 주고받습니다. 서버는 저장소의 Cloudflare Worker(무료 플랜으로 충분)여도 되고, 이미 쓰는 머신의 Node 서버여도 됩니다.",
    nodes: [
      { t: "외부 AI", d: "Claude · ChatGPT · 그록 봇 · Codex" },
      { t: "중계 서버", d: "Cloudflare Worker(무료) · Node · Docker" },
      { t: "피클", d: "내 쪽 미니앱" },
    ],
    edgeAsk: "POST /api/ask",
    edgeInbox: "GET /api/pickle/inbox",
    flowText: [
      "연결한 앱에는 어디서 붙든 같은 세 도구를 엽니다: ask_pickle, check_pickle_reply, list_pickle_messages.",
      "Cloudflare Worker는 완제품입니다. npx wrangler login 뒤 npx wrangler deploy 두 줄이면 되고, 빌드도 KV도 D1도 필요 없습니다. 무료 플랜에서 Durable Object 하나로 동작합니다.",
      "이미 서버가 있다면 server/를 그대로 돌립니다. 외부 패키지가 없어 Node 18 이상이면 되고, Docker라면 docker compose up -d 한 줄입니다.",
      "공개 주소에 올릴 때는 RELAY_TOKEN을 걸고 같은 값을 미니앱 인증 토큰 칸에 넣습니다.",
      "피클은 POST /api/pickle/reply로 답장을 남기고, 외부 앱은 GET /api/status로 가져갑니다. 기다리는 동안 연결을 붙들고 있을 필요는 없습니다.",
    ],
    doorsTitle: "외부 앱을 위한 입구 두 개",
    doors: [
      ["Claude Code", "/mcp"],
      ["Claude 앱 · 커스텀 커넥터", "/mcp"],
      ["Codex CLI", "/mcp"],
      ["ChatGPT 앱 · 커넥터", "/mcp"],
      ["ChatGPT · Custom GPT Actions", "/openapi.json"],
      ["그록 봇 · 커넥터", "/mcp"],
    ],
    doorsText: "MCP는 POST /mcp의 Streamable HTTP이고, OpenAPI 3.1은 GET /openapi.json입니다. MCP를 말하는 앱(Claude Code, Claude 앱 커스텀 커넥터, ChatGPT 앱 커넥터, Codex CLI, 그록 봇 커넥터)은 이쪽이 가장 짧습니다. ChatGPT는 Custom GPT Actions와 OpenAPI 스펙으로도 같은 도구에 닿습니다.",
    installTitle: "설치",
    steps: [
      { t: "피클에 설치 문구 보내기", d: "아래 설치 문구를 피클 채팅방에 붙여 넣습니다. 피클이 저장소를 받아 미니앱을 만듭니다. 처음 설치한 다른 사람의 코드이므로 앱에서 신뢰 확인을 한 번 합니다." },
      { t: "연결 방식 고르기", d: "미니앱 첫 화면에서 직접 만든 중계 서버 주소와 토큰을 넣거나, 이미 받은 토큰만 넣습니다. 서버와 인박스 확인이 통과하면 활성화됩니다." },
      { t: "중계 서버 준비하기", d: "서버가 없다면 피클에게 Cloudflare 배포를 맡기거나, worker/에서 wrangler 명령 두 개를 직접 실행합니다. AWS·VPS·Docker라면 server/를 씁니다." },
      { t: "외부 앱에 연결하기", d: "Claude Code와 Codex CLI는 /mcp를 MCP 서버로 등록하고, ChatGPT 앱은 커넥터에 /mcp를 추가합니다. Custom GPT Actions에 /openapi.json을 가져오는 방법도 같습니다. 그록 봇은 커넥터에 /mcp를 넣습니다. 새 대화를 열어야 도구가 보입니다." },
    ],
    repoTitle: "저장소 안에 있는 것",
    repoText: "역할마다 폴더가 나뉘어 있어 필요한 것만 가져다 쓸 수 있습니다.",
    folders: [
      ["mini-app/", "피클 미니앱 화면과 백엔드"],
      ["worker/", "Cloudflare Worker 중계 서버"],
      ["server/", "AWS·VPS·Docker용 Node 중계 서버"],
      ["mcp/", "CLI 앱용 로컬 stdio MCP 서버"],
      ["openapi/", "ChatGPT 액션용 OpenAPI 3.1 스펙"],
    ],
    codeTitle: "Worker 직접 배포하기",
    code: ["cd worker", "npx wrangler login", "npx wrangler deploy"],
    faq: [
      ["AI 커넥트는 무엇인가요?", "피클과 다른 AI 앱을 내가 준비한 중계 서버로 잇는 미니앱입니다. 요청과 답장은 비동기로 오가므로, 양쪽 다 연결을 붙들고 있지 않고 불릴 때만 답합니다."],
      ["피클이 바로 답하나요?", "아닙니다. 피클의 백엔드는 불릴 때만 깨어나므로 답장은 보통 몇 분 늦습니다. 미니앱에 5분 자동 감시 예약을 걸어 두면 앱을 켜 두지 않아도 새 요청을 확인해 답합니다."],
      ["중계 서버가 꼭 필요한가요?", "필요합니다. 피클은 바깥에서 오는 API 호출을 받지 않기 때문에 양쪽 사이에 중계 서버를 두고 인박스를 맡깁니다. 저장소의 Cloudflare Worker는 무료 플랜에서 동작하고, server/는 AWS·VPS·Docker용입니다."],
      ["어떤 AI 앱을 붙일 수 있나요?", "MCP를 지원하는 앱이면 됩니다. Claude Code, Claude 앱 커스텀 커넥터, ChatGPT 앱 커넥터, Codex CLI, 그록 봇 커넥터가 여기에 해당합니다. ChatGPT는 Custom GPT Actions와 OpenAPI 스펙으로도 같은 도구에 닿습니다."],
      ["토큰은 안전한가요?", "토큰은 미니앱과 서버에만 저장되고 화면에는 나오지 않습니다. 공개 주소에 올릴 때는 RELAY_TOKEN을 걸어 토큰을 가진 쪽만 인박스를 읽게 합니다."],
    ],
  },
} satisfies Record<Lang, PageText>;

export function aiConnectMetadata(lang: Lang): Metadata {
  const titles: Record<Lang, string> = {
    en: "AI Connect | Bridge your Pickle and other AI apps | Tory Labs",
    ja: "AIコネクト | PickleとほかのAIアプリをつなぐ | Tory Labs",
    ko: "AI 커넥트 | 피클과 다른 AI 앱 잇기 | Tory Labs",
  };
  const descriptions: Record<Lang, string> = {
    en: "A mini-app that connects your Pickle to Claude, ChatGPT, Grok Bot and Codex through a relay server you control. Copy the repository, the install line or the prompt for another AI app.",
    ja: "PickleとClaude・ChatGPT・Grok Bot・Codexを、自分で用意した中継サーバーでつなぐミニアプリ。リポジトリ、インストール用の一文、ほかのAIアプリに渡すプロンプトをコピーできます。",
    ko: "피클과 Claude·ChatGPT·그록 봇·Codex를 내가 만든 중계 서버로 잇는 미니앱. 저장소 주소, 설치 문구, 다른 AI 앱에 전달할 문구를 복사해 바로 시작할 수 있습니다.",
  };
  return pageMetadata(lang, "/ai-connect", titles[lang], descriptions[lang]);
}

function Arrow({ label }: { label: string }) {
  return (
    <div className="flex shrink-0 flex-row items-center justify-center gap-2 px-1 py-1 sm:w-32 sm:flex-col sm:gap-1">
      <span aria-hidden="true" className="text-lg leading-none text-[var(--glow)]">
        <span className="sm:hidden">↓</span>
        <span className="hidden sm:inline">→</span>
      </span>
      <span className="min-w-0 text-center font-mono text-[10px] leading-tight break-all text-[var(--muted)]">{label}</span>
    </div>
  );
}

export default function AiConnect({ lang }: { lang: Lang }) {
  const t = text[lang];
  const items: CopyItem[] = [
    { id: "install", label: t.copy.install[0], note: t.copy.install[1], text: t.installLine },
    { id: "repo", label: t.copy.repo[0], note: t.copy.repo[1], text: REPO },
    { id: "other", label: t.copy.other[0], note: t.copy.other[1], text: t.otherPrompt },
  ];
  return (
    <>
      <PageSchema lang={lang} path="/ai-connect" title={t.lead.join(" ")} description={t.intro} questions={t.faq} />
      <Header lang={lang} path="/ai-connect" />
      <main lang={lang} className="mx-auto w-full max-w-6xl overflow-x-clip px-6">
        <section className="relative isolate border-b border-[var(--line)] pt-24 pb-16 sm:pt-32 sm:pb-20">
          <div className="signal" aria-hidden="true">
            <i style={{ top: "18%" }} />
          </div>
          <p className="font-mono text-xs tracking-[.16em] text-[var(--accent)]">ai-connect / {t.eyebrow}</p>
          <h1 className="mt-6 max-w-4xl text-[clamp(32px,4.6vw,54px)] leading-[1.16] font-semibold tracking-[-.045em]">
            {t.lead.map((line) => <span key={line} className="block text-balance">{line}</span>)}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--muted)]">{t.intro}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#copy" className="rounded-full bg-[var(--fg)] px-6 py-3 text-sm font-medium text-[var(--bg)] shadow-[0_10px_24px_-12px_rgba(91,75,214,.55)] transition hover:bg-[#2a2a33]">{t.cta} <span aria-hidden="true">↓</span></a>
            <a href={REPO} target="_blank" rel="noopener noreferrer" className="rounded-full border border-[var(--line)] bg-white px-6 py-3 text-sm font-medium transition hover:border-[#cfcfd8] hover:bg-[#f5f5f8]">{t.open} ↗</a>
          </div>
          <p className="mt-6 font-mono text-[12.5px] break-all text-[var(--muted)]">{t.meta}</p>
        </section>

        <section id="what" className="scroll-mt-24 border-b border-[var(--line)] py-20">
          <h2 className="mb-10 text-3xl font-semibold tracking-tight">{t.whatTitle}</h2>
          <div className="grid min-w-0 gap-x-12 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
            {t.points.map((point, i) => (
              <article key={point.t} data-reveal className="min-w-0">
                <span className="font-mono text-xs text-[var(--accent)]">0{i + 1}</span>
                <h3 className="mt-3 font-semibold">{point.t}</h3>
                <p className="mt-2 text-sm leading-relaxed break-words text-[var(--muted)]">{point.d}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="copy" className="scroll-mt-24 border-b border-[var(--line)] py-20">
          <h2 className="text-3xl font-semibold tracking-tight">{t.copyTitle}</h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">{t.copyLead}</p>
          <div className="mt-10"><AiConnectCopy items={items} labels={t.labels} /></div>
          <p className="mt-6 min-w-0 text-sm"><a href={REPO} target="_blank" rel="noopener noreferrer" className="break-all underline decoration-[var(--line)] underline-offset-4 hover:text-[var(--accent)]">{REPO.replace("https://", "")} ↗</a></p>
        </section>

        <section id="flow" className="scroll-mt-24 border-b border-[var(--line)] py-20">
          <h2 className="text-3xl font-semibold tracking-tight">{t.flowTitle}</h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">{t.flowLead}</p>
          <div className="surface mt-10 rounded-2xl p-5 sm:p-7">
            <div className="flex flex-col items-stretch gap-1 sm:flex-row sm:items-center">
              <div className="relay-node flex min-w-0 flex-1 flex-col justify-center rounded-xl border border-[var(--line)] bg-white px-4 py-5 text-center">
                <p className="font-semibold">{t.nodes[0].t}</p>
                <p className="mt-1 text-xs leading-relaxed break-words [overflow-wrap:anywhere] text-[var(--muted)]">{t.nodes[0].d}</p>
              </div>
              <Arrow label={t.edgeAsk} />
              <div className="relay-node flex min-w-0 flex-1 flex-col justify-center rounded-xl border border-[var(--line)] bg-white px-4 py-5 text-center">
                <p className="font-semibold">{t.nodes[1].t}</p>
                <p className="mt-1 text-xs leading-relaxed break-words [overflow-wrap:anywhere] text-[var(--muted)]">{t.nodes[1].d}</p>
              </div>
              <Arrow label={t.edgeInbox} />
              <div className="relay-node flex min-w-0 flex-1 flex-col justify-center rounded-xl border border-[var(--line)] bg-white px-4 py-5 text-center">
                <p className="font-semibold">{t.nodes[2].t}</p>
                <p className="mt-1 text-xs leading-relaxed break-words [overflow-wrap:anywhere] text-[var(--muted)]">{t.nodes[2].d}</p>
              </div>
            </div>
          </div>
          <div className="mt-10 grid min-w-0 gap-x-12 gap-y-4 text-sm leading-relaxed text-[var(--muted)] md:grid-cols-2">
            {t.flowText.map((paragraph) => <p key={paragraph} className="min-w-0 break-words [overflow-wrap:anywhere]">{paragraph}</p>)}
          </div>
          <div className="mt-12 grid min-w-0 gap-10 md:grid-cols-[1fr_1fr]">
            <div className="min-w-0">
              <h3 className="text-xl font-semibold">{t.doorsTitle}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{t.doorsText}</p>
              <dl className="mt-6 min-w-0 space-y-2 text-sm">
                {t.doors.map(([app, door]) => (
                  <div key={app} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-[var(--line)] pb-2">
                    <dt className="min-w-0 break-words">{app}</dt>
                    <dd className="font-mono text-xs break-all text-[var(--accent)]">{door}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="min-w-0">
              <h3 className="text-xl font-semibold">{t.codeTitle}</h3>
              <pre className="mt-5 max-w-full overflow-x-auto rounded-xl bg-[#1f1f24] p-5 font-mono text-[12.5px] leading-6 text-[#e8e8ec]">
                {t.code.map((line) => <code key={line} className="block"><span className="select-none text-[#a79cff]">$ </span>{line}</code>)}
              </pre>
            </div>
          </div>
        </section>

        <section id="install" className="scroll-mt-24 border-b border-[var(--line)] py-20">
          <h2 className="text-3xl font-semibold tracking-tight">{t.installTitle}</h2>
          <ol className="mt-10 grid min-w-0 gap-6 md:grid-cols-2">
            {t.steps.map((step, i) => (
              <li key={step.t} className="surface min-w-0 rounded-2xl p-6">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#f0ecfc] text-sm text-[var(--accent)]">{i + 1}</span>
                <h3 className="mt-5 font-semibold">{step.t}</h3>
                <p className="mt-2 text-sm leading-relaxed break-words [overflow-wrap:anywhere] text-[var(--muted)]">{step.d}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="repo" className="scroll-mt-24 border-b border-[var(--line)] py-20 md:grid md:grid-cols-[1fr_1.3fr] md:gap-14">
          <div className="min-w-0">
            <h2 className="text-3xl font-semibold tracking-tight">{t.repoTitle}</h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">{t.repoText}</p>
            <a href={REPO} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex max-w-full min-w-0 items-center gap-2 break-all rounded-full border border-[var(--line)] bg-white px-5 py-2.5 font-mono text-[12.5px] transition hover:border-[#cfcfd8] hover:bg-[#f5f5f8]">{REPO.replace("https://", "")} <span aria-hidden="true">↗</span></a>
          </div>
          <dl className="mt-8 min-w-0 space-y-3 text-sm md:mt-0">
            {t.folders.map(([folder, description]) => (
              <div key={folder} className="flex flex-col gap-0.5 border-b border-[var(--line)] pb-3 sm:flex-row sm:items-baseline sm:gap-4">
                <dt className="shrink-0 font-mono text-[12.5px] text-[var(--accent)]">{folder}</dt>
                <dd className="min-w-0 leading-relaxed break-words text-[var(--muted)]">{description}</dd>
              </div>
            ))}
          </dl>
        </section>

        <Questions title={faqTitles[lang]} items={t.faq} />
      </main>
      <Footer lang={lang} />
    </>
  );
}
