import { pageMetadata } from "@/content/seo";
import type { Metadata } from "next";
import { type Lang } from "@/content/i18n";
import { LegalPage } from "@/components/Chrome";
import { company } from "@/content/company";

const UPDATED = { en: "December 10, 2026", ja: "2026年12月10日", ko: "2026년 12월 10일" };
const title = { en: "Privacy Policy", ja: "プライバシーポリシー", ko: "개인정보처리방침" };
const mail = <a href={`mailto:${company.email}`}>{company.email}</a>;
const paddlePolicy = <a href="https://www.paddle.com/legal/privacy" target="_blank" rel="noopener noreferrer">Paddle Privacy Policy</a>;
const googlePolicy = <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noopener noreferrer">Google API Services User Data Policy</a>;
const googlePermissions = <a href="https://myaccount.google.com/permissions" target="_blank" rel="noopener noreferrer">https://myaccount.google.com/permissions</a>;

const body: Record<Lang, React.ReactNode> = {
  en: (
    <>
      <p>This Privacy Policy explains how Tory Labs (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;), operated by Suwon Ham (함수원), handles personal information across our website, products, and services. This policy complies with the EU General Data Protection Regulation (GDPR), California Consumer Privacy Act (CCPA/CPRA), and Korea&apos;s Personal Information Protection Act (PIPA, 개인정보 보호법).</p>

      <h2>1. Who We Are</h2>
      <p>Tory Labs is a sole proprietorship operated by Suwon Ham (함수원). We provide software products (Vica terminal app, Voin dictation/summary app) and a Google OAuth application (&quot;bymin&quot;, operated by Tory Labs) that enables users to sign in and access Google services through our web and desktop clients.</p>
      <p><strong>Contact:</strong> {mail}</p>

      <h2>2. Information We Collect</h2>

      <h3>2.1 This Website</h3>
      <p>torylabs.dev does not collect personal data. It uses no cookies, no analytics, and no tracking. If you email us, we use your message and address only to reply.</p>

      <h3>2.2 Account Information</h3>
      <p>When you sign in with Google through our OAuth app, we collect:</p>
      <ul>
        <li>Your email address</li>
        <li>Your name and profile information</li>
        <li>Google account user ID</li>
      </ul>
      <p>We use Firebase Authentication to manage sign-in sessions.</p>

      <h3>2.3 Google User Data (bymin OAuth App)</h3>
      <p>Our Google OAuth app (&quot;bymin&quot;, operated by Tory Labs) requests access to the following scopes <strong>solely for account identification and sign-in:</strong></p>

      <p><strong>Basic Identity and Profile (openid, userinfo.email, userinfo.profile):</strong> Used to sign you in, display your name and profile picture in the app, and identify your account.</p>

      <p>The &quot;bymin&quot; app does not request access to Gmail, Drive, Calendar, Sheets, Docs, YouTube, or any other Google service data.</p>

      <h3>2.4 Optional User-Configured Integrations</h3>
      <p>Our products allow you to optionally connect Google services (such as Gmail, Google Drive, Google Calendar) using <strong>your own Google Cloud OAuth client</strong> that you create and control. When you configure such an integration:</p>
      <ul>
        <li><strong>You are the OAuth app owner.</strong> You create your own OAuth 2.0 client ID in your Google Cloud Console and provide it to our app. We do not control or have access to your OAuth client.</li>
        <li><strong>Your credentials are stored encrypted.</strong> OAuth tokens and credentials are stored encrypted on a per-user basis and are never shared between users.</li>
        <li><strong>Used only for features you request.</strong> We access data from the Google services you connect only to provide the specific features you explicitly request (e.g., reading your Gmail to display it, accessing Drive files you open).</li>
        <li><strong>Not sold, not for ads, not for training AI.</strong> We do not sell your data, do not use it for advertising or cross-context behavioral advertising, and do not use it to train generalized AI or machine learning models.</li>
        <li><strong>You control revocation.</strong> You can revoke access at any time via {googlePermissions} or by deleting the integration in our app.</li>
      </ul>

      <p className="font-semibold">Tory Labs&apos; use and transfer of information received from Google APIs will adhere to the {googlePolicy}, including the Limited Use requirements.</p>

      <p><strong>No human access:</strong> We do not read your Google data with human eyes except when necessary for security (e.g., investigating abuse), legal compliance, or with your explicit consent (e.g., customer support you initiate).</p>

      <h3>2.5 Usage and Device Data</h3>
      <ul>
        <li><strong>vica</strong> sends its platform, CPU architecture, and version to vica.torylabs.dev to check for updates. It reads agent CLI sign-in tokens stored locally on your computer and sends each token only to that agent&apos;s provider (e.g., Anthropic, OpenAI, Google, xAI, Meta) to show plan usage; tokens are not stored on our servers.</li>
        <li><strong>voin</strong> processes audio and transcription locally. We do not receive your audio or transcript data unless you enable a third-party service, in which case that provider&apos;s terms apply.</li>
        <li>We may collect technical information such as IP address, browser type, operating system, and error logs to maintain and improve our services.</li>
      </ul>

      <h3>2.6 Cookies</h3>
      <p>Our website does not use cookies. Our authentication service (Firebase) may use session cookies necessary for sign-in functionality.</p>

      <h2>3. How We Use Your Information</h2>
      <p>We use collected information to:</p>
      <ul>
        <li>Provide and operate our products and services</li>
        <li>Authenticate your identity and manage your session</li>
        <li>Perform actions you request through optional user-configured integrations (e.g., accessing Google services you connect to display data or perform operations on your behalf)</li>
        <li>Send service-related communications (e.g., subscription keys, updates)</li>
        <li>Ensure security and prevent fraud or abuse</li>
        <li>Comply with legal obligations</li>
      </ul>
      <p>We do not use your personal information for advertising, marketing to third parties, or training generalized AI/ML models.</p>

      <h2>4. Legal Bases for Processing (GDPR)</h2>
      <p>For users in the European Economic Area (EEA), UK, and Switzerland, our legal bases are:</p>
      <ul>
        <li><strong>Consent:</strong> You explicitly consent when you authorize our app to access your Google account.</li>
        <li><strong>Contract:</strong> Processing is necessary to provide the services you request.</li>
        <li><strong>Legitimate interests:</strong> We process technical data (e.g., error logs, update checks) to maintain and improve our services, balanced against your rights.</li>
        <li><strong>Legal obligation:</strong> We process data when required by law (e.g., responding to lawful requests).</li>
      </ul>

      <h2>5. Sharing and Third-Party Services</h2>
      <p>We share data only as described below. We do not sell personal information.</p>
      <ul>
        <li><strong>Google / Firebase:</strong> We use Firebase Authentication (a Google service) to manage sign-in. Google receives your email and profile as part of the OAuth flow and authentication.</li>
        <li><strong>Cloudflare:</strong> Our website and services are hosted on Cloudflare. Cloudflare may process technical data (e.g., IP addresses) as part of hosting and security services. See <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener noreferrer">Cloudflare Privacy Policy</a>.</li>
        <li><strong>AI and Agent Providers:</strong> When you use vica, your prompts and code are sent directly from your computer to the providers you select (e.g., Anthropic, OpenAI, Google, xAI, Meta) under their respective terms. We do not intermediate this data.</li>
        <li><strong>Social Media Platforms:</strong> When you use our publishing tools, we access and post to platforms (LinkedIn, Instagram, YouTube, X, Threads) you connect, only to perform actions you authorize.</li>
        <li><strong>Paddle.com:</strong> For subscription payments (future), Paddle acts as Merchant of Record and collects payment information under the {paddlePolicy}. We receive subscription status but never see your card details.</li>
        <li><strong>Law Enforcement and Legal Requirements:</strong> We may disclose information if required by law, court order, or to protect our rights or others&apos; safety.</li>
      </ul>

      <h2>6. International Data Transfers</h2>
      <p>Your data may be transferred to and processed in countries outside your own, including the United States and other jurisdictions where our service providers operate. When we transfer data from the EEA, UK, or Switzerland, we rely on appropriate safeguards such as Standard Contractual Clauses or the EU-U.S. Data Privacy Framework (where applicable).</p>

      <h2>7. Data Retention and Deletion</h2>
      <p>We retain your data only as long as necessary to provide our services or comply with legal obligations.</p>
      <ul>
        <li><strong>Account and Google Access Tokens:</strong> Retained while you remain signed in and have authorized our app. You may revoke access at any time via {googlePermissions}.</li>
        <li><strong>Subscription Records (future):</strong> Retained while your subscription is active. After cancellation, you may request deletion by emailing {mail}.</li>
        <li><strong>Technical Logs:</strong> Typically retained for a limited period (e.g., 90 days) for security and troubleshooting.</li>
      </ul>
      <p><strong>How to delete your data:</strong> To request deletion of your personal information, email {mail}. After verification, we will delete your data within 30 days, except where retention is required by law.</p>

      <h2>8. Security</h2>
      <p>We implement industry-standard technical and organizational measures to protect your data, including encryption in transit (TLS/HTTPS), secure token storage, access controls, and regular security reviews. However, no method of transmission or storage is 100% secure. You are responsible for keeping your account credentials confidential.</p>

      <h2>9. Your Rights</h2>
      
      <h3>9.1 GDPR Rights (EEA, UK, Switzerland)</h3>
      <p>You have the right to:</p>
      <ul>
        <li><strong>Access:</strong> Request a copy of your personal data.</li>
        <li><strong>Rectification:</strong> Correct inaccurate or incomplete data.</li>
        <li><strong>Erasure:</strong> Request deletion of your data (&quot;right to be forgotten&quot;).</li>
        <li><strong>Restriction:</strong> Request limited processing of your data.</li>
        <li><strong>Data Portability:</strong> Receive your data in a structured, commonly used format.</li>
        <li><strong>Object:</strong> Object to processing based on legitimate interests.</li>
        <li><strong>Withdraw Consent:</strong> Withdraw consent at any time (e.g., revoke Google OAuth access via {googlePermissions}).</li>
        <li><strong>Lodge a Complaint:</strong> Contact your local data protection authority if you believe your rights have been violated.</li>
      </ul>

      <h3>9.2 CCPA/CPRA Rights (California)</h3>
      <p>California residents have the right to:</p>
      <ul>
        <li><strong>Know:</strong> Request disclosure of personal information collected, used, shared, or sold in the past 12 months.</li>
        <li><strong>Delete:</strong> Request deletion of your personal information.</li>
        <li><strong>Correct:</strong> Request correction of inaccurate personal information.</li>
        <li><strong>Opt-Out:</strong> We do not sell or share personal information for cross-context behavioral advertising.</li>
        <li><strong>Non-Discrimination:</strong> You will not be discriminated against for exercising your rights.</li>
        <li><strong>Limit Use of Sensitive Personal Information:</strong> We do not use sensitive personal information beyond what is necessary to provide our services.</li>
      </ul>

      <h3>9.3 PIPA Rights (Korea, 개인정보 보호법)</h3>
      <p>Korean users (대한민국 이용자) have the right to:</p>
      <ul>
        <li>Access and obtain a copy of your personal information (개인정보 열람 및 제공 요구)</li>
        <li>Correct or update inaccurate personal information (개인정보 정정 요구)</li>
        <li>Request deletion of your personal information (개인정보 삭제 요구)</li>
        <li>Request suspension of processing (개인정보 처리정지 요구)</li>
        <li>Withdraw consent at any time (동의 철회)</li>
      </ul>
      <p>To exercise your rights under GDPR, CCPA/CPRA, or PIPA, email {mail}. We will respond within the timeframes required by applicable law (typically within 30 days).</p>

      <h2>10. Children&apos;s Privacy</h2>
      <p>Our services are not directed to children under 13 (or under 16 in the EEA). We do not knowingly collect personal information from children. If we learn we have collected such information, we will delete it promptly. If you believe we have collected information from a child, contact {mail}.</p>

      <h2>11. Changes to This Policy</h2>
      <p>We may update this Privacy Policy from time to time to reflect changes in our practices, legal requirements, or service features. Changes take effect when posted on this page, with the &quot;Last updated&quot; date revised. If we make material changes, we will provide notice (e.g., via email or a prominent notice on our website) as required by applicable law. Continued use of our services after changes constitutes acceptance.</p>

      <h2>12. Contact Us</h2>
      <p>For questions about this Privacy Policy, to exercise your rights, or to request data deletion, contact us at:</p>
      <p><strong>Email:</strong> {mail}<br />
      <strong>Data Protection Contact:</strong> {mail}</p>
      <p>We will respond to your inquiry within the timeframes required by applicable law.</p>
    </>
  ),
  ja: (
    <>
      <p>本プライバシーポリシーは、Suwon Ham（함수원）が運営するTory Labs（以下「当社」）が、ウェブサイト、製品、サービスで個人情報をどう扱うかを説明します。本ポリシーはEU一般データ保護規則（GDPR）、カリフォルニア州消費者プライバシー法（CCPA/CPRA）、韓国個人情報保護法（PIPA, 개인정보 보호법）に準拠します。翻訳と英語版が異なる場合は英語版が優先します。</p>

      <h2>1. 当社について</h2>
      <p>Tory Labsは、Suwon Ham（함수원）が運営する個人事業です。ソフトウェア製品（Vicaターミナルアプリ、Voin音声文字起こし・要約アプリ）と、ユーザーがGoogleサービスにサインインしアクセスできるGoogleアプリ（&quot;bymin&quot;、Tory Labs運営）をウェブ版とデスクトップ版で提供しています。</p>
      <p><strong>お問い合わせ:</strong> {mail}</p>

      <h2>2. 収集する情報</h2>

      <h3>2.1 このウェブサイト</h3>
      <p>torylabs.devは個人データを収集しません。Cookie、アクセス解析、トラッキングは使いません。メールをいただいた場合、その内容とアドレスは返信のためだけに使います。</p>

      <h3>2.2 アカウント情報</h3>
      <p>当社のOAuthアプリでGoogleサインインを利用すると、次を収集します：</p>
      <ul>
        <li>メールアドレス</li>
        <li>氏名とプロフィール情報</li>
        <li>GoogleアカウントユーザーID</li>
      </ul>
      <p>サインインセッションの管理にはFirebase Authenticationを使います。</p>

      <h3>2.3 Googleユーザーデータ（bymin OAuthアプリ）</h3>
      <p>当社のGoogleアプリ（&quot;bymin&quot;、Tory Labs運営）は、<strong>アカウント識別とサインインのみを目的として</strong>次のスコープへのアクセスを要求します：</p>

      <p><strong>基本ID・プロフィール（openid、userinfo.email、userinfo.profile）:</strong> サインイン、アプリ内での氏名とプロフィール画像の表示、アカウント識別に使います。</p>

      <p>&quot;bymin&quot;アプリは、Gmail、Drive、Calendar、Sheets、Docs、YouTubeその他のGoogleサービスデータへのアクセスを要求しません。</p>

      <h3>2.4 任意のユーザー設定統合</h3>
      <p>当社の製品では、<strong>ユーザー自身が作成し管理するGoogle Cloud OAuthクライアント</strong>を使って、Googleサービス（Gmail、Google Drive、Google Calendarなど）を任意で連携できます。このような統合を設定した場合：</p>
      <ul>
        <li><strong>ユーザーがOAuthアプリの所有者です。</strong>ユーザー自身がGoogle Cloud Consoleで独自のOAuth 2.0クライアントIDを作成し、当社アプリに提供します。当社はそのOAuthクライアントを管理・アクセスしません。</li>
        <li><strong>認証情報は暗号化して保存します。</strong>OAuthトークンと認証情報はユーザーごとに暗号化して保存され、ユーザー間で共有されません。</li>
        <li><strong>リクエストされた機能のみに使います。</strong>連携したGoogleサービスのデータは、明示的にリクエストされた特定の機能を提供するためのみアクセスします（例：Gmailを読んで表示する、開いたDriveファイルにアクセスする）。</li>
        <li><strong>販売しない、広告に使わない、AI学習に使わない。</strong>データを販売したり、広告やクロスコンテキストの行動広告に使ったり、汎用的なAI・機械学習モデルの学習に使ったりしません。</li>
        <li><strong>ユーザーが取り消しを管理します。</strong>{googlePermissions}から、または当社アプリ内で統合を削除することで、いつでもアクセスを取り消せます。</li>
      </ul>

      <p className="font-semibold">Tory LabsによるGoogle APIから受信した情報の利用と転送は、{googlePolicy}（Limited Use要件を含む）に準拠します。</p>

      <p><strong>人間によるアクセスなし:</strong> セキュリティ（不正利用調査など）、法令遵守、またはユーザーの明示的同意（開始したカスタマーサポートなど）が必要な場合を除き、当社はGoogleデータを人間が読むことはしません。</p>

      <h3>2.5 利用・デバイスデータ</h3>
      <ul>
        <li><strong>vica</strong>は、更新確認のためプラットフォーム・CPUアーキテクチャ・バージョンをvica.torylabs.devに送ります。プラン使用量を表示するため、各エージェントCLIがローカルに保管したサインイントークンを読み取り、そのエージェント提供元（Anthropic、OpenAI、Google、xAI、Metaなど）にのみ送信します。トークンはサーバーに保存されません。</li>
        <li><strong>voin</strong>は音声・文字起こしをローカルで処理します。第三者サービスを有効にしない限り、音声・文字起こしデータは当社に送られません。有効にした場合、その提供元の規約が適用されます。</li>
        <li>サービスの維持・改善のため、IPアドレス、ブラウザ種別、OS、エラーログなどの技術情報を収集することがあります。</li>
      </ul>

      <h3>2.6 Cookie</h3>
      <p>当社ウェブサイトはCookieを使いません。認証サービス（Firebase）はサインイン機能に必要なセッションCookieを使うことがあります。</p>

      <h2>3. 情報の利用方法</h2>
      <p>収集した情報は次の目的で使います：</p>
      <ul>
        <li>製品・サービスの提供と運営</li>
        <li>本人確認とセッション管理</li>
        <li>任意のユーザー設定統合を通じてリクエストされた操作（連携したGoogleサービスのデータを表示したり、ユーザーに代わって操作したりする）の実行</li>
        <li>サービス関連連絡の送信（サブスクリプションキー、更新情報など）</li>
        <li>セキュリティ確保、不正・悪用の防止</li>
        <li>法的義務の履行</li>
      </ul>
      <p>個人情報を広告、第三者へのマーケティング、汎用的なAI/MLモデルの学習に使うことはありません。</p>

      <h2>4. 処理の法的根拠（GDPR）</h2>
      <p>欧州経済領域（EEA）・英国・スイスのユーザーに対し、当社の法的根拠は：</p>
      <ul>
        <li><strong>同意:</strong> Googleアカウントへのアクセスを承認するとき、明示的に同意いただきます。</li>
        <li><strong>契約:</strong> リクエストされたサービスの提供に処理が必要です。</li>
        <li><strong>正当な利益:</strong> サービスの維持・改善のため技術データ（エラーログ、更新確認など）を処理します。ユーザーの権利とのバランスを考慮します。</li>
        <li><strong>法的義務:</strong> 法令で求められる場合（適法な要請への対応など）に処理します。</li>
      </ul>

      <h2>5. 共有と第三者サービス</h2>
      <p>データは以下の通りのみ共有します。個人情報を販売しません。</p>
      <ul>
        <li><strong>Google / Firebase:</strong> サインイン管理にFirebase Authentication（Googleサービス）を使います。OAuthフローと認証の一環として、Googleはメールとプロフィールを受け取ります。</li>
        <li><strong>Cloudflare:</strong> ウェブサイトとサービスはCloudflareでホストされています。Cloudflareはホスティングとセキュリティサービスの一環として技術データ（IPアドレスなど）を処理することがあります。<a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener noreferrer">Cloudflareプライバシーポリシー</a>を参照。</li>
        <li><strong>AIとエージェント提供元:</strong> vicaの利用時、プロンプトとコードは選択した提供元（Anthropic、OpenAI、Google、xAI、Metaなど）に、それぞれの規約のもとで直接送られます。当社は仲介しません。</li>
        <li><strong>ソーシャルメディアプラットフォーム:</strong> 投稿ツール利用時、連携したプラットフォーム（LinkedIn、Instagram、YouTube、X、Threads）に、承認された操作のみアクセス・投稿します。</li>
        <li><strong>Paddle.com:</strong> サブスクリプション決済（将来）では、PaddleがMerchant of Recordとして{paddlePolicy}のもと支払い情報を収集します。当社は購読状態を受け取りますが、カード情報は見ません。</li>
        <li><strong>法執行機関・法的要件:</strong> 法令、裁判所命令、当社または他者の安全を守るために必要な場合、情報を開示することがあります。</li>
      </ul>

      <h2>6. 国際データ転送</h2>
      <p>データは、当社のサービス提供者が運営する米国その他の国を含む、ユーザー所在国外で転送・処理されることがあります。EEA・英国・スイスからデータを転送する場合、標準契約条項やEU-米国データプライバシーフレームワーク（該当する場合）などの適切な保護措置を講じます。</p>

      <h2>7. データ保存と削除</h2>
      <p>データはサービス提供または法的義務履行に必要な期間のみ保存します。</p>
      <ul>
        <li><strong>アカウントとGoogleアクセストークン:</strong> サインイン状態でアプリを承認している間は保存します。いつでも{googlePermissions}から取り消せます。</li>
        <li><strong>サブスクリプション記録（将来）:</strong> 購読が有効な間は保存します。解約後は{mail}にリクエストすることで削除できます。</li>
        <li><strong>技術ログ:</strong> 通常はセキュリティとトラブルシューティングのため限られた期間（例：90日）保存します。</li>
      </ul>
      <p><strong>データ削除方法:</strong> 個人情報の削除をリクエストするには{mail}にメールしてください。確認後、法令で保存が義務付けられている場合を除き30日以内に削除します。</p>

      <h2>8. セキュリティ</h2>
      <p>データを保護するため、転送時の暗号化（TLS/HTTPS）、安全なトークン保存、アクセス制御、定期的なセキュリティレビューなど、業界標準の技術的・組織的対策を実施しています。ただし、どの転送・保存方法も100%安全ではありません。アカウント認証情報の機密保持はユーザーの責任です。</p>

      <h2>9. ユーザーの権利</h2>
      
      <h3>9.1 GDPR権利（EEA・英国・スイス）</h3>
      <p>以下の権利があります：</p>
      <ul>
        <li><strong>アクセス:</strong> 個人データのコピーをリクエスト。</li>
        <li><strong>訂正:</strong> 不正確または不完全なデータの修正。</li>
        <li><strong>削除:</strong> データの削除をリクエスト（&quot;忘れられる権利&quot;）。</li>
        <li><strong>制限:</strong> データ処理の制限をリクエスト。</li>
        <li><strong>データポータビリティ:</strong> 構造化され一般的に使われる形式でデータを受け取る。</li>
        <li><strong>異議申立:</strong> 正当な利益に基づく処理に異議を唱える。</li>
        <li><strong>同意の撤回:</strong> いつでも同意を撤回（例：{googlePermissions}からGoogleアクセスを取り消す）。</li>
        <li><strong>苦情申立:</strong> 権利が侵害されたと思う場合、現地のデータ保護機関に申し立て。</li>
      </ul>

      <h3>9.2 CCPA/CPRA権利（カリフォルニア）</h3>
      <p>カリフォルニア州居住者は以下の権利があります：</p>
      <ul>
        <li><strong>知る権利:</strong> 過去12か月に収集・利用・共有・販売された個人情報の開示をリクエスト。</li>
        <li><strong>削除:</strong> 個人情報の削除をリクエスト。</li>
        <li><strong>訂正:</strong> 不正確な個人情報の訂正をリクエスト。</li>
        <li><strong>オプトアウト:</strong> 当社は個人情報をクロスコンテキストでの行動広告のために販売・共有しません。</li>
        <li><strong>差別禁止:</strong> 権利行使によって差別されません。</li>
        <li><strong>機密個人情報の利用制限:</strong> サービス提供に必要な範囲を超えて機密個人情報を使いません。</li>
      </ul>

      <h3>9.3 PIPA権利（韓国、개인정보 보호법）</h3>
      <p>韓国ユーザー（대한민국 이용자）は以下の権利があります：</p>
      <ul>
        <li>個人情報へのアクセスとコピー取得（개인정보 열람 및 제공 요구）</li>
        <li>不正確な個人情報の訂正・更新（개인정보 정정 요구）</li>
        <li>個人情報の削除リクエスト（개인정보 삭제 요구）</li>
        <li>処理の停止リクエスト（개인정보 처리정지 요구）</li>
        <li>いつでも同意の撤回（동의 철회）</li>
      </ul>
      <p>GDPR、CCPA/CPRA、またはPIPAに基づく権利を行使するには、{mail}にメールしてください。適用法で求められる期限（通常30日以内）に対応します。</p>

      <h2>10. 子どものプライバシー</h2>
      <p>当社のサービスは13歳未満（EEAでは16歳未満）の子どもを対象としていません。子どもの個人情報を意図的に収集しません。収集したことがわかった場合は速やかに削除します。子どもの情報を収集したと思われる場合は{mail}までご連絡ください。</p>

      <h2>11. 本ポリシーの変更</h2>
      <p>実務、法的要件、サービス機能の変化を反映するため、本プライバシーポリシーを随時更新することがあります。変更はこのページに掲載し「最終更新」日を改めた時点で効力を持ちます。重要な変更を行う場合、適用法で求められる通知（メールまたはウェブサイトの目立つ通知など）を行います。変更後も引き続きサービスを利用することで、変更を受諾したものとみなします。</p>

      <h2>12. お問い合わせ</h2>
      <p>本プライバシーポリシーに関する質問、権利行使、データ削除リクエストは、以下までご連絡ください：</p>
      <p><strong>メール:</strong> {mail}<br />
      <strong>データ保護担当:</strong> {mail}</p>
      <p>適用法で求められる期限内にお問い合わせに対応します。</p>
    </>
  ),
  ko: (
    <>
      <p>이 개인정보처리방침은 Suwon Ham (함수원)이 운영하는 Tory Labs(&quot;저희&quot;, &quot;당사&quot;)가 웹사이트, 제품, 서비스에서 개인정보를 어떻게 처리하는지 설명합니다. 본 방침은 EU 일반 데이터 보호 규정(GDPR), 캘리포니아 소비자 개인정보 보호법(CCPA/CPRA), 대한민국 개인정보 보호법(PIPA)을 준수합니다. 번역본과 영문본이 다르면 영문본을 따릅니다.</p>

      <h2>1. 사업자 정보</h2>
      <p>Tory Labs는 Suwon Ham (함수원)이 운영하는 개인사업자입니다. 소프트웨어 제품(Vica 터미널 앱, Voin 음성인식·요약 앱)과 웹 및 데스크톱 클라이언트에서 Google 서비스 로그인 및 접근을 가능하게 하는 Google OAuth 애플리케이션(&quot;bymin&quot;, Tory Labs 운영)을 제공합니다.</p>
      <p><strong>연락처:</strong> {mail}</p>

      <h2>2. 수집하는 정보</h2>

      <h3>2.1 이 웹사이트</h3>
      <p>torylabs.dev는 개인정보를 수집하지 않습니다. 쿠키, 분석 도구, 추적을 사용하지 않습니다. 이메일을 보내시면 그 내용과 주소는 답장 목적으로만 사용합니다.</p>

      <h3>2.2 계정 정보</h3>
      <p>Google OAuth 앱으로 로그인하시면 다음 정보를 수집합니다:</p>
      <ul>
        <li>이메일 주소</li>
        <li>이름 및 프로필 정보</li>
        <li>Google 계정 사용자 ID</li>
      </ul>
      <p>로그인 세션 관리에는 Firebase Authentication을 사용합니다.</p>

      <h3>2.3 Google 사용자 데이터 (bymin OAuth 앱)</h3>
      <p>저희 Google OAuth 앱(&quot;bymin&quot;, Tory Labs 운영)은 <strong>계정 식별 및 로그인만을 목적으로</strong> 다음 범위(scope)에 대한 접근을 요청합니다:</p>

      <p><strong>기본 신원 및 프로필 (openid, userinfo.email, userinfo.profile):</strong> 로그인, 앱 내 이름 및 프로필 사진 표시, 계정 식별에 사용합니다.</p>

      <p>&quot;bymin&quot; 앱은 Gmail, Drive, Calendar, Sheets, Docs, YouTube 또는 기타 Google 서비스 데이터에 대한 접근을 요청하지 않습니다.</p>

      <h3>2.4 선택적 사용자 구성 통합</h3>
      <p>저희 제품은 <strong>사용자 본인이 생성하고 관리하는 Google Cloud OAuth 클라이언트</strong>를 사용하여 Google 서비스(예: Gmail, Google Drive, Google Calendar)를 선택적으로 연결할 수 있도록 합니다. 이러한 통합을 구성하는 경우:</p>
      <ul>
        <li><strong>사용자가 OAuth 앱 소유자입니다.</strong> 사용자가 본인의 Google Cloud Console에서 직접 OAuth 2.0 클라이언트 ID를 생성하고 저희 앱에 제공합니다. 저희는 해당 OAuth 클라이언트를 제어하거나 접근하지 않습니다.</li>
        <li><strong>자격 증명은 암호화되어 저장됩니다.</strong> OAuth 토큰 및 자격 증명은 사용자별로 암호화되어 저장되며, 사용자 간에 공유되지 않습니다.</li>
        <li><strong>요청한 기능에만 사용됩니다.</strong> 연결한 Google 서비스의 데이터는 명시적으로 요청한 특정 기능을 제공하기 위해서만 접근합니다(예: Gmail을 읽어 표시, 사용자가 여는 Drive 파일에 접근).</li>
        <li><strong>판매 안함, 광고 사용 안함, AI 학습 안함.</strong> 데이터를 판매하거나, 광고 또는 크로스 컨텍스트 행동 광고에 사용하거나, 범용 AI 또는 머신러닝 모델 학습에 사용하지 않습니다.</li>
        <li><strong>사용자가 취소를 제어합니다.</strong> {googlePermissions}에서 또는 저희 앱에서 통합을 삭제하여 언제든지 접근을 취소할 수 있습니다.</li>
      </ul>

      <p className="font-semibold">Tory Labs가 Google API로부터 받은 정보의 사용 및 전송은 {googlePolicy}(제한적 사용 요건 포함)를 준수합니다.</p>

      <p><strong>사람의 접근 금지:</strong> 보안(악용 조사 등), 법적 준수, 또는 사용자의 명시적 동의(고객 지원 요청 등)가 필요한 경우를 제외하고, 사람이 직접 Google 데이터를 열람하지 않습니다.</p>

      <h3>2.5 사용 및 기기 데이터</h3>
      <ul>
        <li><strong>vica</strong>는 업데이트 확인을 위해 플랫폼, CPU 아키텍처, 버전을 vica.torylabs.dev로 보냅니다. 요금제 사용량 표시를 위해 각 에이전트 CLI가 로컬 컴퓨터에 저장한 로그인 토큰을 읽어, 해당 에이전트 제공사(Anthropic, OpenAI, Google, xAI, Meta 등)로만 전송합니다. 토큰은 저희 서버에 저장되지 않습니다.</li>
        <li><strong>voin</strong>은 음성 및 문자 변환을 로컬에서 처리합니다. 제3자 서비스를 활성화하지 않는 한 음성 또는 문자 변환 데이터를 받지 않습니다. 활성화한 경우 해당 제공사의 약관이 적용됩니다.</li>
        <li>서비스 유지 및 개선을 위해 IP 주소, 브라우저 종류, 운영체제, 오류 로그 등의 기술 정보를 수집할 수 있습니다.</li>
      </ul>

      <h3>2.6 쿠키</h3>
      <p>저희 웹사이트는 쿠키를 사용하지 않습니다. 인증 서비스(Firebase)는 로그인 기능에 필요한 세션 쿠키를 사용할 수 있습니다.</p>

      <h2>3. 정보 사용 목적</h2>
      <p>수집한 정보는 다음 목적으로 사용합니다:</p>
      <ul>
        <li>제품 및 서비스 제공 및 운영</li>
        <li>사용자 본인 확인 및 세션 관리</li>
        <li>선택적 사용자 구성 통합을 통해 요청한 작업 수행(연결한 Google 서비스의 데이터를 표시하거나 사용자를 대신하여 작업 수행)</li>
        <li>서비스 관련 통신 전송(구독 키, 업데이트 등)</li>
        <li>보안 보장 및 사기·악용 방지</li>
        <li>법적 의무 이행</li>
      </ul>
      <p>개인정보를 광고, 제3자 마케팅, 범용 AI/ML 모델 학습에 사용하지 않습니다.</p>

      <h2>4. 처리의 법적 근거 (GDPR)</h2>
      <p>유럽 경제 지역(EEA), 영국, 스위스 사용자에 대한 법적 근거:</p>
      <ul>
        <li><strong>동의:</strong> Google 계정 접근을 승인할 때 명시적으로 동의합니다.</li>
        <li><strong>계약:</strong> 사용자가 요청한 서비스 제공에 처리가 필요합니다.</li>
        <li><strong>정당한 이익:</strong> 서비스 유지 및 개선을 위해 기술 데이터(오류 로그, 업데이트 확인 등)를 처리하며, 사용자의 권리와 균형을 맞춥니다.</li>
        <li><strong>법적 의무:</strong> 법률에 따라 요구될 때(합법적 요청 대응 등) 처리합니다.</li>
      </ul>

      <h2>5. 공유 및 제3자 서비스</h2>
      <p>데이터는 아래와 같이만 공유합니다. 개인정보를 판매하지 않습니다.</p>
      <ul>
        <li><strong>Google / Firebase:</strong> 로그인 관리에 Firebase Authentication(Google 서비스)을 사용합니다. OAuth 흐름 및 인증의 일환으로 Google이 이메일과 프로필을 받습니다.</li>
        <li><strong>Cloudflare:</strong> 웹사이트 및 서비스는 Cloudflare에서 호스팅됩니다. Cloudflare는 호스팅 및 보안 서비스의 일환으로 기술 데이터(IP 주소 등)를 처리할 수 있습니다. <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener noreferrer">Cloudflare 개인정보처리방침</a> 참조.</li>
        <li><strong>AI 및 에이전트 제공사:</strong> vica 사용 시 프롬프트와 코드는 선택한 제공사(Anthropic, OpenAI, Google, xAI, Meta 등)로 각각의 약관에 따라 직접 전송됩니다. 저희는 중개하지 않습니다.</li>
        <li><strong>소셜 미디어 플랫폼:</strong> 게시 도구 사용 시 연결한 플랫폼(LinkedIn, Instagram, YouTube, X, Threads)에 승인한 작업만 접근 및 게시합니다.</li>
        <li><strong>Paddle.com:</strong> 구독 결제(향후)에서는 Paddle이 Merchant of Record로서 {paddlePolicy}에 따라 결제 정보를 수집합니다. 저희는 구독 상태를 받지만 카드 정보는 보지 않습니다.</li>
        <li><strong>법 집행 기관 및 법적 요구사항:</strong> 법률, 법원 명령, 또는 당사 또는 타인의 안전을 보호하기 위해 필요한 경우 정보를 공개할 수 있습니다.</li>
      </ul>

      <h2>6. 국제 데이터 전송</h2>
      <p>데이터는 사용자의 거주 국가 외, 미국 및 저희 서비스 제공업체가 운영하는 기타 국가로 전송 및 처리될 수 있습니다. EEA, 영국, 스위스에서 데이터를 전송할 때는 표준 계약 조항 또는 EU-미국 데이터 프라이버시 프레임워크(해당되는 경우) 등의 적절한 보호 조치를 사용합니다.</p>

      <h2>7. 데이터 보관 및 삭제</h2>
      <p>데이터는 서비스 제공 또는 법적 의무 이행에 필요한 기간 동안만 보관합니다.</p>
      <ul>
        <li><strong>계정 및 Google 액세스 토큰:</strong> 로그인 상태로 앱을 승인하는 동안 보관합니다. {googlePermissions}에서 언제든 취소할 수 있습니다.</li>
        <li><strong>구독 기록(향후):</strong> 구독이 활성화된 동안 보관합니다. 해지 후 {mail}로 삭제를 요청할 수 있습니다.</li>
        <li><strong>기술 로그:</strong> 보안 및 문제 해결을 위해 일반적으로 제한된 기간(예: 90일) 동안 보관합니다.</li>
      </ul>
      <p><strong>데이터 삭제 방법:</strong> 개인정보 삭제를 요청하려면 {mail}로 이메일을 보내세요. 확인 후 법률에서 보관을 요구하는 경우를 제외하고 30일 이내에 삭제합니다.</p>

      <h2>8. 보안</h2>
      <p>데이터를 보호하기 위해 전송 시 암호화(TLS/HTTPS), 안전한 토큰 저장, 접근 제어, 정기 보안 검토 등 업계 표준 기술적·조직적 조치를 시행합니다. 그러나 어떤 전송 또는 저장 방법도 100% 안전하지 않습니다. 계정 인증 정보의 기밀 유지는 사용자의 책임입니다.</p>

      <h2>9. 사용자의 권리</h2>
      
      <h3>9.1 GDPR 권리 (EEA, 영국, 스위스)</h3>
      <p>다음 권리가 있습니다:</p>
      <ul>
        <li><strong>열람권:</strong> 개인정보 사본 요청.</li>
        <li><strong>정정권:</strong> 부정확하거나 불완전한 데이터 수정.</li>
        <li><strong>삭제권:</strong> 데이터 삭제 요청(&quot;잊혀질 권리&quot;).</li>
        <li><strong>제한권:</strong> 데이터 처리 제한 요청.</li>
        <li><strong>이동권:</strong> 구조화되고 일반적으로 사용되는 형식으로 데이터 수신.</li>
        <li><strong>반대권:</strong> 정당한 이익에 기반한 처리에 반대.</li>
        <li><strong>동의 철회:</strong> 언제든 동의 철회(예: {googlePermissions}에서 Google 접근 취소).</li>
        <li><strong>불만 제기:</strong> 권리 침해 시 현지 데이터 보호 기관에 불만 제기.</li>
      </ul>

      <h3>9.2 CCPA/CPRA 권리 (캘리포니아)</h3>
      <p>캘리포니아 거주자는 다음 권리가 있습니다:</p>
      <ul>
        <li><strong>알 권리:</strong> 지난 12개월간 수집·사용·공유·판매된 개인정보 공개 요청.</li>
        <li><strong>삭제권:</strong> 개인정보 삭제 요청.</li>
        <li><strong>정정권:</strong> 부정확한 개인정보 정정 요청.</li>
        <li><strong>거부권:</strong> 저희는 크로스 컨텍스트 행동 광고를 위해 개인정보를 판매하거나 공유하지 않습니다.</li>
        <li><strong>차별 금지:</strong> 권리 행사로 인한 차별을 받지 않습니다.</li>
        <li><strong>민감 정보 사용 제한:</strong> 서비스 제공에 필요한 범위를 넘어 민감 정보를 사용하지 않습니다.</li>
      </ul>

      <h3>9.3 PIPA 권리 (대한민국, 개인정보 보호법)</h3>
      <p>대한민국 이용자는 다음 권리가 있습니다:</p>
      <ul>
        <li>개인정보 열람 및 사본 제공 요구</li>
        <li>부정확한 개인정보 정정 또는 갱신 요구</li>
        <li>개인정보 삭제 요구</li>
        <li>개인정보 처리정지 요구</li>
        <li>언제든 동의 철회</li>
      </ul>
      <p>GDPR, CCPA/CPRA 또는 PIPA에 따른 권리를 행사하려면 {mail}로 이메일을 보내세요. 관련 법령에서 요구하는 기한(일반적으로 30일) 이내에 응답합니다.</p>

      <h2>10. 아동의 개인정보</h2>
      <p>저희 서비스는 만 13세 미만(EEA의 경우 만 16세 미만) 아동을 대상으로 하지 않습니다. 고의로 아동의 개인정보를 수집하지 않습니다. 수집한 사실을 알게 되면 즉시 삭제합니다. 아동의 정보를 수집했다고 생각되면 {mail}로 연락해 주세요.</p>

      <h2>11. 본 방침의 변경</h2>
      <p>저희 관행, 법적 요구사항, 서비스 기능의 변화를 반영하기 위해 본 개인정보처리방침을 수시로 업데이트할 수 있습니다. 변경은 이 페이지에 게시되고 &quot;최종 수정&quot; 날짜가 갱신된 시점에 효력이 발생합니다. 중요한 변경이 있을 경우 관련 법령에서 요구하는 대로 통지(이메일 또는 웹사이트의 눈에 띄는 공지)를 제공합니다. 변경 후 계속 서비스를 사용하면 변경 사항을 수락한 것으로 간주합니다.</p>

      <h2>12. 문의</h2>
      <p>본 개인정보처리방침에 대한 질문, 권리 행사, 데이터 삭제 요청은 아래로 연락해 주세요:</p>
      <p><strong>이메일:</strong> {mail}<br />
      <strong>개인정보 보호 담당:</strong> {mail}</p>
      <p>관련 법령에서 요구하는 기한 내에 문의에 응답합니다.</p>
    </>
  ),
};

const description = {
  "en": "Tory Labs Privacy Policy: How we handle personal data, Google OAuth access, GDPR/CCPA/PIPA compliance, user rights, and data protection.",
  "ko": "Tory Labs 개인정보처리방침: 개인정보 처리, Google OAuth 접근, GDPR/CCPA/PIPA 준수, 사용자 권리 및 데이터 보호 방식.",
  "ja": "Tory Labsプライバシーポリシー：個人情報の取り扱い、Google OAuthアクセス、GDPR/CCPA/PIPA準拠、ユーザー権利とデータ保護。"
};

export function privacyMetadata(lang: Lang): Metadata {
  return pageMetadata(lang, "/privacy", `${title[lang]} | Tory Labs`, description[lang]);
}

export default function Privacy({ lang }: { lang: Lang }) {
  return <LegalPage lang={lang} path="/privacy" title={title[lang]} description={description[lang]} updated={UPDATED[lang]}>{body[lang]}</LegalPage>;
}
