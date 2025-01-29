# Next.js 学習課題

## はじめに

### このリポジトリについて

このリポジトリは、bootcamp の Next.js の課題として使用します。
用意されている issue を順番に解決かたちで課題を進めてください。

### 初期設定

次のコマンドを順番に実行してください。

```bash
pnpm run setup
pnpm run build
pnpm lefthook install
```

### 起動方法

```bash
pnpm run dev
```

Next.js のアプリケーションが `http://localhost:3000` 上で起動します。

### commit / push ができる条件

このプロジェクトでは lefthook というライブラリを利用しており、commit, push の際は次の条件を満たしている必要があります。

- commit: `pnpm run lint` コマンドでエラーが出ない状態であること
  - `pnpm run lint:fix` を実行すると自動でエラーを解決してくれます。
- push: 現在のブランチが `main` でないこと
  - もし `main` ブランチで作業してしまった場合は新しくブランチを生やしましょう。

## API について

### 前置き

バックエンド課題にて設計からデータベースを作成してもらう予定なので、デフォルトの実装はあえて実運用に耐えかねるものとなっています。バックエンド課題の際は基本的な記法などを参考にしてください。

### API 仕様書

API 仕様書は次の URL から確認することができます。

http://localhost:3000/api/swagger/ui
