# [Ignite UI for Angular 10.2 新機能] igxSelectのリストコンテナへのaria-labelledby属性設定について

IgxSelect のドロップダウンのリストに、`igxLabel` のラベルを指す `aria-labelledby` 属性が自動で設定されることを確認するサンプルです。
Ignite UI for Angular 10.2.0 から、IgxSelect のリストコンテナ (`role="listbox"`) の `aria-labelledby` 属性に、`igxLabel` を付けた `label` 要素の ID が自動で設定されるようになりました。
このサンプルを実行してドロップダウンを開き、ブラウザーの開発者ツールで DOM を確認すると、設定された属性を見られます。

詳しい解説は、KB 記事「[[Ignite UI for Angular 10.2 新機能] igxSelectのリストコンテナへのaria-labelledby属性設定について](https://kb.jp.infragistics.com/?p=4492)」を参照してください。

## ポイント

- [src/app/home/home.html](src/app/home/home.html): `igx-select` の子要素に `igxLabel` を付けた `label` を置いています。ほかに `aria-labelledby` を指定するコードはありません。
- [src/app/home/home.ts](src/app/home/home.ts): 選択値を `ngModel` で双方向バインドするための値と、必要なコンポーネントのインポートです。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
