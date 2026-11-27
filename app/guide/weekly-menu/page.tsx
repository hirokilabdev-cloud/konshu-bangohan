import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "一週間の献立の決め方｜共働き子育て家庭の時短テクニック",
  description:
    "共働き子育て家庭向けに、一週間の献立をまとめて決める手順を解説。食数の決め方、曜日の難易度配分、たんぱく質のローテーション、買い物を減らすコツ、冷蔵庫の在庫から逆算する方法まで。無料の献立提案ツールへのリンク付き。",
  alternates: {
    canonical: "/guide/weekly-menu",
  },
  openGraph: {
    type: "article",
    locale: "ja_JP",
    title: "一週間の献立の決め方｜共働き子育て家庭の時短テクニック",
    description:
      "一週間の献立をまとめて決める手順を解説。食数の決め方、曜日の難易度配分、買い物を減らすコツまで。",
  },
};

export default function WeeklyMenuGuidePage() {
  return (
    <main className="min-h-screen bg-gray-100 p-6 text-gray-900">
      <div className="mx-auto max-w-2xl rounded-lg bg-white p-6 shadow">
        <h1 className="mb-4 text-2xl font-bold">
          一週間の献立の決め方
        </h1>
        <p className="mb-6 text-sm leading-relaxed text-gray-700">
          共働きで子育て中だと、毎晩「今日何作ろう…」と考えるだけで疲れてしまいます。献立は1日ずつ悩むより、一週間分をまとめて決めてしまう方が、買い物も調理もずっとラクになります。このページでは、無理なく続く一週間の献立の決め方を手順にまとめました。
        </p>

        <section className="mb-6">
          <h2 className="mb-2 text-lg font-bold">1. まず「何食作るか」だけ決める</h2>
          <p className="text-sm leading-relaxed text-gray-700">
            一週間イコール7食とは限りません。外食やテイクアウト、実家ごはんの日を先に除いて、実際に作るのは4〜5食という家庭が多いです。作る食数を先に決めると、買いすぎも「決めなきゃ」というプレッシャーも減ります。
          </p>
        </section>

        <section className="mb-6">
          <h2 className="mb-2 text-lg font-bold">2. 曜日ごとに難易度を配分する</h2>
          <p className="text-sm leading-relaxed text-gray-700">
            平日の中でも余裕には差があります。帰りが遅い日は丼ものや麺類などの時短メニュー、少し余裕のある日に揚げ物や煮物、というように「頑張る日」と「手抜きでいい日」を先に割り振るのがコツです。毎日フルコースを目指すと続きません。
          </p>
        </section>

        <section className="mb-6">
          <h2 className="mb-2 text-lg font-bold">3. たんぱく質をローテーションする</h2>
          <p className="text-sm leading-relaxed text-gray-700">
            献立の軸は主菜のたんぱく質です。鶏肉、豚肉、魚、卵・豆腐というように種類を回していくと、自然とメニューがばらけて栄養も偏りにくくなります。「昨日は鶏だったから今日は魚」という決め方だけでも、悩む時間はぐっと減ります。
          </p>
        </section>

        <section className="mb-6">
          <h2 className="mb-2 text-lg font-bold">4. 買い物はリスト化して回数を減らす</h2>
          <p className="text-sm leading-relaxed text-gray-700">
            献立が決まれば、必要な材料は自動的に決まります。材料を合算して買い物リストにし、週1〜2回のまとめ買いに寄せるのが時短の本丸です。家族にリストを共有しておけば、買い出しの分担もできます。
          </p>
        </section>

        <section className="mb-6">
          <h2 className="mb-2 text-lg font-bold">5. 冷蔵庫の在庫から逆算する</h2>
          <p className="text-sm leading-relaxed text-gray-700">
            買い物に行く前に、冷蔵庫に残っている食材をチェック。在庫の食材を使う献立を優先すると、食品ロスが減って食費の節約にもなります。「余った野菜を使い切る」のが一週間の献立づくりで一番の節約ポイントです。
          </p>
        </section>

        <section className="mb-6">
          <h2 className="mb-2 text-lg font-bold">6. 忙しい週は「作らない選択肢」も入れておく</h2>
          <p className="text-sm leading-relaxed text-gray-700">
            繁忙期や体調が悪い週は、ミールキットや宅配弁当などの時短サービスを組み込むのも立派な献立計画です。全部を自炊で埋めようとしない方が、結果的に長く続きます。
          </p>
        </section>

        <div className="mb-6 rounded-xl border border-orange-200 bg-orange-50 p-4">
          <h2 className="mb-2 text-lg font-bold text-orange-800">
            この手順を自動でやってくれるツール
          </h2>
          <p className="mb-4 text-sm leading-relaxed text-gray-700">
            「今週の晩ご飯どうする？」は、このページの手順をそのままツールにした無料サービスです。人数と作りたい食数を選ぶと献立候補が出て、買い物リストまで自動で作られます。冷蔵庫の在庫に合わせた提案や、お気に入り・履歴の保存もできます。
          </p>
          <Link
            href="/"
            className="inline-block rounded-lg bg-orange-500 px-4 py-2 font-bold text-white hover:bg-orange-600"
          >
            今週の献立を作ってみる
          </Link>
        </div>

        <p className="mt-8 border-t pt-4 text-sm">
          <Link href="/privacy" className="text-gray-500 underline">
            プライバシーポリシー
          </Link>
        </p>
      </div>
    </main>
  );
}
