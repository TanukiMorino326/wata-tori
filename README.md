# わたしの取り扱いメーカー
ホーム画面の表示：わたとり。10問からAIに渡す希望メモを作るウェブアプリです。割合は選択回答の傾向を示す目安で、性格・能力の診断ではありません。

ログイン・分析タグ・回答の送信・永続保存はありません。再読み込みすると回答は消えます。コピーや共有は利用者の操作で行います。アプリ本体のファイルのみオフライン用のキャッシュに保存します。

## ローカルで試す
index.htmlはブラウザで開けます。インストールとオフラインを試すには、親フォルダで `python -m http.server 8000` を実行し、`http://localhost:8000/wata-tori/` を開きます。

## 公開
GitHub Pagesのmainブランチ、ルートを配信元にします。公開URLでは各OSのインストール方法を確認してください。

### フォント
Zen Maru Gothic（500・700）は画面内の文字とかな等を含むサブセットとして、Quicksandは配布元の可変TTFをそのまま同梱しています。自由記述など同梱範囲外の文字は端末のフォントで表示します。外部フォント配信への通信は行いません。
- https://github.com/google/fonts/tree/main/ofl/zenmarugothic （SIL OFL 1.1、fonts/OFL-Zen-Maru-Gothic.txt）
- https://github.com/google/fonts/tree/main/ofl/quicksand （SIL OFL 1.1、fonts/OFL-Quicksand.txt）
