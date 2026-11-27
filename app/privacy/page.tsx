import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "プライバシーポリシー｜今週の晩ご飯どうする？",
  description:
    "「今週の晩ご飯どうする？」のプライバシーポリシー。入力データの扱い、広告配信（Google AdSense）、アフィリエイトプログラム、アクセス解析について記載しています。",
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-gray-100 p-6 text-gray-900">
      <div className="mx-auto max-w-2xl rounded-lg bg-white p-6 shadow">
        <h1 className="mb-6 text-2xl font-bold">プライバシーポリシー</h1>

        <section className="mb-6">
          <h2 className="mb-2 text-lg font-bold">入力した情報の扱いについて</h2>
          <p className="text-sm leading-relaxed text-gray-700">
            本サービスで入力された食材・人数などの情報は、献立提案のためにのみ使用します。お気に入り、献立履歴、冷蔵庫の在庫、各種設定は、利用者の端末内（ブラウザのローカルストレージ）に保存され、運営者が取得・閲覧することはありません。サーバーへの送信も行いません。
          </p>
        </section>

        <section className="mb-6">
          <h2 className="mb-2 text-lg font-bold">広告配信について（Google AdSense）</h2>
          <p className="text-sm leading-relaxed text-gray-700">
            当サイトでは、第三者配信の広告サービス「Google
            AdSense」を利用しています。Googleなどの第三者広告配信事業者は、Cookieを使用して、利用者が当サイトや他のウェブサイトに過去にアクセスした際の情報に基づき広告を配信することがあります。利用者は、Googleの広告設定からパーソナライズ広告を無効にできます。また、
            <a
              href="https://www.aboutads.info"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              www.aboutads.info
            </a>
            から第三者配信事業者のCookieを無効にできます。
          </p>
        </section>

        <section className="mb-6">
          <h2 className="mb-2 text-lg font-bold">アフィリエイトプログラムについて</h2>
          <p className="text-sm leading-relaxed text-gray-700">
            当サイトは、A8.netなどのアフィリエイトプログラムに参加しています。ページ内には広告リンク（「PR」と表記）を含む場合があり、リンクを経由して商品・サービスの申込や購入が行われた場合、運営者に報酬が支払われることがあります。紹介する商品・サービスの内容や価格は、各提供事業者のページでご確認ください。
          </p>
        </section>

        <section className="mb-6">
          <h2 className="mb-2 text-lg font-bold">アクセス解析について</h2>
          <p className="text-sm leading-relaxed text-gray-700">
            当サイトでは、Googleアナリティクス（GA4）を利用してアクセス情報を収集しています。この情報は匿名で収集されており、個人を特定するものではありません。Cookieを無効にすることで収集を拒否できます。収集された情報の取り扱いについては、Googleのプライバシーポリシーをご確認ください。
          </p>
        </section>

        <section className="mb-6">
          <h2 className="mb-2 text-lg font-bold">免責事項</h2>
          <p className="text-sm leading-relaxed text-gray-700">
            本サービスが提案する献立・材料の分量は目安です。食物アレルギーや健康上の配慮が必要な場合は、利用者ご自身で内容をご確認のうえご利用ください。当サイトの情報を利用して生じた損害について、運営者は責任を負いかねます。
          </p>
        </section>

        <p className="mt-8 border-t pt-4">
          <Link href="/" className="font-semibold text-orange-600 underline">
            ← トップページに戻る
          </Link>
        </p>
      </div>
    </main>
  );
}
