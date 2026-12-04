# Bike Maintenance Log 環境構築手順

## 概要

本プロジェクトは以下の技術を使用する。

- Node.js
- Next.js
- TypeScript
- Tailwind CSS
- Git
- GitHub
- GitHub Desktop
- Vercel
- PostgreSQL (Neon)
- Prisma

---

# システム構成

```text
Browser
    ↓
Vercel
(Next.js)
    ↓
Prisma
(ORM)
    ↓
Neon
(PostgreSQL)
```

---

# 1. Node.js導入

## 確認

```bash
node -v
npm -v
```

表示例

```text
v22.18.0
10.9.3
```

## 未導入の場合

Node.js公式サイト

```text
https://nodejs.org
```

からLTS版をインストールする。

---

# 2. Git確認

## 確認

```bash
git --version
```

表示例

```text
git version 2.x.x
```

---

# 3. GitHubアカウント作成

GitHub

```text
https://github.com
```

でアカウント作成。

---

# 4. GitHub Desktop導入

公式サイト

```text
https://desktop.github.com
```

からダウンロード。

GitHubアカウントでログインする。

---

# 5. Next.jsプロジェクト作成

作業ディレクトリ作成

```bash
mkdir -p ~/Desktop/develop
cd ~/Desktop/develop
```

Next.js作成

```bash
npx create-next-app@latest bike-maintenance-log
```

推奨設定

```text
✔ TypeScript
✔ ESLint
✔ Tailwind CSS
✔ App Router
✔ src directory
✖ Import alias変更なし
```

プロジェクト移動

```bash
cd bike-maintenance-log
```

---

# 6. ローカル起動

```bash
npm run dev
```

ブラウザで確認

```text
http://localhost:3000
```

---

# 7. GitHubリポジトリ作成

GitHub上でリポジトリ作成

```text
bike-maintenance-log
```

GitHub Desktopへ追加

```text
Add Existing Repository
```

を選択。

初回コミット

```text
Initial commit
```

GitHubへPush

```text
Publish Repository
```

---

# 8. Vercel導入

## アカウント作成

```text
https://vercel.com
```

GitHubでログイン。

## Project作成

```text
Add New
↓
Project
↓
bike-maintenance-log
```

## デプロイ

```text
Deploy
```

実行。

## 公開URL確認

例

```text
https://bike-maintenance-log.vercel.app
```

---

# 9. GitHub自動デプロイ確認

仕組み

```text
修正
↓
Commit
↓
Push
↓
GitHub
↓
Vercel
↓
自動デプロイ
```

---

# 10. Neon導入

## アカウント作成

```text
https://neon.tech
```

GitHubでログイン。

## Project作成

Project Name

```text
bike-maintenance-log
```

Region

```text
AWS Asia Pacific 1 (Singapore)
```

## PostgreSQL作成

Project作成時に自動作成。

Database

```text
neondb
```

---

# 11. 接続文字列取得

Neon画面

```text
Connect
```

を選択。

表示される

```text
postgresql://...
```

形式の接続文字列をコピー。

---

# 12. Prisma導入

## インストール

最新版でエラーとなったため以下を実施。

```bash
npm install @prisma/client
```

```bash
npm install prisma@7 --save-dev
```

### 発生したエラー

```text
Cannot read properties of null (reading 'edgesOut')
```

原因

```text
Prisma最新版と npm 環境の相性問題
```

回避策

```text
Prisma 7 を利用
```

---

# 13. Prisma構成確認

生成ファイル

```text
prisma/
└ schema.prisma

prisma7.config.ts

.env
```

Prisma 7では接続情報を

```text
prisma7.config.ts
```

で管理する。

```ts
datasource: {
  url: process.env["DATABASE_URL"],
}
```

---

# 14. DATABASE_URL設定

`.env`

```env
DATABASE_URL="postgresql://..."
```

Neonから取得した接続文字列を設定。

---

# 15. Prisma接続確認

実行

```bash
npx prisma db pull
```

成功例

```text
Datasource "db": PostgreSQL database "neondb"
```

## 発生したメッセージ

```text
P4001
The introspected database was empty
```

意味

```text
DBにテーブルが存在しない
```

接続成功のため正常。

---

# 16. Prismaモデル作成

`prisma/schema.prisma`

```prisma
generator client {
  provider = "prisma-client"
  output   = "../src/generated/prisma"
}

datasource db {
  provider = "postgresql"
}

enum WorkType {
  oil_change
  oil_filter
  chain
  sprocket
  battery
  tire
  brake_pad
}

model Bike {
  id                   String   @id @default(cuid())
  modelName            String
  deliveredOn          DateTime
  odometerAtDeliveryKm Int
  currentOdometerKm    Int

  records MaintenanceRecord[]
}

model MaintenanceRecord {
  id          String   @id @default(cuid())
  bikeId      String
  performedOn DateTime
  odometerKm  Int
  workType    WorkType
  note        String

  bike Bike @relation(fields: [bikeId], references: [id])

  @@index([bikeId, workType, performedOn])
}
```

---

# 17. Prismaスキーマ検証

実行

```bash
npx prisma validate
```

結果

```text
The schema at prisma/schema.prisma is valid 🚀
```

---

# 18. Migration実行

実行

```bash
npx prisma migrate dev --name init
```

役割

```text
schema.prisma
↓
SQL生成
↓
PostgreSQL(Neon)
↓
テーブル作成
```

結果

```text
Your database is now in sync with your schema.
```

---

## 作成されたテーブル

```text
Bike

MaintenanceRecord
```

---

# 19. Seed（初期データ投入）

Seedとは

```text
初期データ投入
```

のこと。

例

```text
ZX-10R
オイル交換
チェーン交換
スプロケット交換
バッテリー交換
```

実務の流れ

```text
Migration
↓
Seed
↓
CRUD
```

---

# 20. Prisma Client生成

Prisma ClientはアプリケーションからDBを操作するためのライブラリ。

実行

```bash
npx prisma generate
```

成功例

```text
✔ Generated Prisma Client (7.10.1)
```

生成先

```text
src/generated/prisma
```

※生成物のためGit管理しない

```gitignore
/src/generated/prisma
```

---

# 21. PostgreSQL Adapter導入

Prisma 7では PostgreSQL 接続用 Adapter を利用する。

インストール

```bash
npm install @prisma/adapter-pg pg
```

役割

```text
Prisma Client
↓
Adapter
↓
PostgreSQL
```

---

# 22. Seed作成

Seedとは

```text
初期データ投入スクリプト
```

のこと。

作成ファイル

```text
prisma/seed.ts
```

---

## Seed実行

実行

```bash
npx tsx prisma/seed.ts
```

結果

```text
Bike
1件

MaintenanceRecord
4件
```

投入成功。

---

# 23. Prisma Studio確認

起動

```bash
npx prisma studio
```

ブラウザ

```text
http://localhost:5555
```

---

## 確認項目

```text
_prisma_migrations

Bike

MaintenanceRecord
```

---

## 確認結果

```text
✅ テーブル作成成功

✅ カラム作成成功

✅ Seedデータ確認成功
```

---

# 24. .gitignore更新

追加

```gitignore
# AI tools
.agents/
.claude/
.windsurf/
skills-lock.json
```

目的

```text
開発支援ツール固有ファイルの除外
```

---

# 25. Vercelデプロイ時の注意

発生したエラー

```text
Cannot find module '../src/generated/prisma/client'
```

原因

```text
src/generated/prisma
```

は生成物でありGit管理していないため。

---

## 解決策

生成物はコミットしない。

tsconfig.json に以下を追加する。

```json
{
  "exclude": [
    "node_modules",
    "prisma/seed.ts"
  ]
}
```

理由

```text
seed.ts は開発用スクリプト

本番ビルド対象ではない
```

---

## ビルド確認

ローカル確認

```bash
npm run build
```

成功例

```text
Compiled successfully
Finished TypeScript
Generating static pages
```

---

# CRUDとは

Create

```text
データ登録
```

Read

```text
データ参照
```

Update

```text
データ更新
```

Delete

```text
データ削除
```

---

# 現在の到達地点

```text
✅ Node.js

✅ Git
✅ GitHub
✅ GitHub Desktop

✅ Next.js
✅ TypeScript
✅ Tailwind CSS

✅ Vercel
✅ 自動デプロイ

✅ Neon
✅ PostgreSQL

✅ Prisma導入
✅ Prisma設定

✅ DATABASE_URL設定

✅ Prisma → Neon接続

✅ Prismaモデル作成

✅ Bikeテーブル作成
✅ MaintenanceRecordテーブル作成

✅ Prisma Generate

✅ PostgreSQL Adapter導入

✅ Seed作成
✅ Seed実行

✅ Prisma Studio確認

✅ 初期データ投入

✅ .gitignore整備

✅ Vercelビルド確認

⬜ Prisma経由Read

⬜ モックデータ撤去

⬜ Create
⬜ Update
⬜ Delete

⬜ 認証
```

---

# 次回やること

## Prisma経由Read

現在

```text
page.tsx
↓
getDashboard()
↓
bikes.ts
maintenance-records.ts
```

次回

```text
page.tsx
↓
getDashboard()
↓
Prisma
↓
Neon
```

へ変更する。

---

## モックデータ撤去

現在

```text
src/data/bikes.ts
src/data/maintenance-records.ts
```

を使用。

今後

```text
Prisma
↓
Neon
```

から取得するよう変更する。

---

## CRUD実装

Create

```text
整備履歴登録
```

Update

```text
整備履歴編集
```

Delete

```text
整備履歴削除
```

---

## 認証

CRUD完成後に着手する。

---

# 学習まとめ

今回の学習で、

```text
静的サイト
↓
DB付きWebアプリ
```

への移行基盤を構築した。

```text
Next.js
↓
Vercel
↓
Prisma
↓
PostgreSQL(Neon)
```

の基本構成を構築し、

```text
✅ Migration
✅ Prisma Client Generate
✅ Seed
✅ Prisma Studio
✅ 初期データ投入
```

まで完了した。

現在は

```text
環境構築フェーズ完了

次
↓
PrismaでDBから取得
↓
モックデータ卒業
↓
CRUD実装
```

の段階まで到達している。
