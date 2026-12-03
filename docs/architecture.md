# バイクメンテナンス管理サイト 設計書

個人開発を通して、責務分離・保守性・拡張性・TypeScript の型安全性を学ぶための設計。画面が動くことよりも、あとから PostgreSQL + Prisma へ載せ替えられる境界を先に決めておく。

## 前提

- Next.js（App Router）
- TypeScript
- Tailwind CSS
- データベースは使わない。モックデータを使う
- 車両は今は1台。履歴は最初から `bikeId` で車両に紐づける

## 方針

- `page.tsx` は画面構成だけを書く。距離の計算も配列の絞り込みも書かない
- モックデータは `data/` に置く
- 型は `types/` に置く
- 計算は `utils/` に置く。引数と戻り値だけで完結させ、ファイルの外のデータを読まない
- UI は `components/` に置く。コンポーネントはモック配列を import せず、渡された props だけを描画する
- 画面が触るデータの入口は `getDashboard` ひとつにする
- 画面に渡すのは生の配列ではなく、計算済みの表示用モデルにする
- ボタンや入力が無いあいだは Server Component のままにし、`"use client"` は付けない
- 再エクスポート用の `index.ts` は置かない。import 先を見れば定義場所が分かるようにする

## ディレクトリ構成

```
src/
├─ app/
│  ├─ layout.tsx
│  ├─ page.tsx
│  └─ globals.css
├─ components/
│  ├─ bike/
│  │  └─ bike-summary.tsx
│  ├─ dashboard/
│  │  ├─ interval-list.tsx
│  │  └─ interval-card.tsx
│  └─ maintenance/
│     ├─ history-list.tsx
│     └─ history-item.tsx
├─ data/
│  ├─ bikes.ts
│  ├─ maintenance-records.ts
│  ├─ work-types.ts
│  ├─ dashboard-metrics.ts
│  └─ get-dashboard.ts
├─ types/
│  ├─ bike.ts
│  ├─ maintenance-record.ts
│  ├─ work-type.ts
│  └─ dashboard.ts
└─ utils/
   ├─ distance.ts
   └─ maintenance-interval.ts
```

## 画面構成

トップページ1枚に、車両・交換後の走行距離・整備履歴を並べる。

```
page.tsx
├─ BikeSummary          車両情報と総走行距離
├─ IntervalList
│  └─ IntervalCard × 4  オイル / チェーン / スプロケット / バッテリー
└─ HistoryList
   └─ HistoryItem × n   整備履歴
```

`page.tsx` は `getDashboard` の結果を各コンポーネントへ渡すだけにする。

## データモデル

作業種別は表示用の日本語ではなく、コードで固定する。表示名は別データに分ける。

```ts
type WorkType =
  | "oil_change"
  | "oil_filter"
  | "chain"
  | "sprocket"
  | "battery"
  | "tire"
  | "brake_pad";

type Bike = {
  id: string;
  modelName: string;
  deliveredOn: string; // "YYYY-MM-DD"
  odometerAtDeliveryKm: number;
  currentOdometerKm: number;
};

type MaintenanceRecord = {
  id: string;
  bikeId: string;
  performedOn: string; // "YYYY-MM-DD"
  odometerKm: number;
  workType: WorkType;
  note: string;
};
```

画面へ渡す表示用モデルは次のとおり。

```ts
type BikeSummary = {
  id: string;
  modelName: string;
  deliveredOn: string;
  odometerAtDeliveryKm: number;
  currentOdometerKm: number;
  totalDistanceKm: number; // current - delivery
};

type IntervalStatus = {
  workType: WorkType;
  label: string;
  distanceSinceKm: number | null; // 未実施なら null
  lastPerformedOn: string | null;
  lastOdometerKm: number | null;
};

type DashboardView = {
  bike: BikeSummary;
  intervals: IntervalStatus[];
  history: MaintenanceRecord[];
};
```

作業種別と日本語ラベルの対応は `data/work-types.ts` に置く。

| コード | 表示名 |
|---|---|
| `oil_change` | オイル交換 |
| `oil_filter` | オイルフィルター交換 |
| `chain` | チェーン交換 |
| `sprocket` | スプロケット交換 |
| `battery` | バッテリー交換 |
| `tire` | タイヤ交換 |
| `brake_pad` | ブレーキパッド交換 |

## 距離のルール

- 総走行距離は `currentOdometerKm - odometerAtDeliveryKm`
- 交換後の走行距離は `currentOdometerKm - その作業種別の最新レコードの odometerKm`
- 同じ種別が複数あるときは、実施日が最新の1件を使う
- その種別の履歴が無いときは `distanceSinceKm` を `null` にし、画面では「未実施」と出す
- ダッシュボードに出すのはオイル、チェーン、スプロケット、バッテリーの4つ
- オイルフィルター、タイヤ、ブレーキパッドは履歴に残し、カードには出さない
- カードの対象は `data/dashboard-metrics.ts` の並びで決める。種別を足せばカードが増え、計算とカードの JSX はそのまま使える

## ファイルの責務

| ファイル | 責務 |
|---|---|
| `types/work-type.ts` | `WorkType` を定義する |
| `types/bike.ts` | `Bike` を定義する |
| `types/maintenance-record.ts` | `MaintenanceRecord` を定義する |
| `types/dashboard.ts` | `BikeSummary`、`IntervalStatus`、`DashboardView` を定義する |
| `data/bikes.ts` | 車両のモック配列だけを持つ |
| `data/maintenance-records.ts` | 履歴のモック配列だけを持つ |
| `data/work-types.ts` | コードと日本語ラベルの対応表を持つ |
| `data/dashboard-metrics.ts` | ダッシュボードに出す `WorkType` の並びを持つ |
| `data/get-dashboard.ts` | モックを読み、utils を呼んで `DashboardView` を返す。画面が触る唯一の入口 |
| `utils/distance.ts` | 総走行距離を計算する |
| `utils/maintenance-interval.ts` | 種別ごとの最新履歴を選び、交換後の走行距離を計算する |
| `app/page.tsx` | `getDashboard` の結果を各コンポーネントへ渡す |
| `app/layout.tsx` | 言語、タイトル、共通の外枠 |
| `components/bike/bike-summary.tsx` | 車種、納車日、納車時・現在・総走行距離を表示する |
| `components/dashboard/interval-list.tsx` | 間隔カードを並べる |
| `components/dashboard/interval-card.tsx` | 1種別の交換後距離と最終実施日を表示する。数値が `null` のときは「未実施」と出す |
| `components/maintenance/history-list.tsx` | 履歴を実施日の新しい順に並べる |
| `components/maintenance/history-item.tsx` | 1件の実施日、距離、種別名、メモを表示する |

`IntervalCard` は、どの作業を対象にするかを知らない。並びと対象は `intervals` の中身で決まる。

## データの流れ

```
bikes.ts / maintenance-records.ts
        │
        ▼
get-dashboard.ts ── distance.ts
        │            maintenance-interval.ts
        │            work-types.ts
        │            dashboard-metrics.ts
        ▼
  DashboardView
        │
        ▼
    page.tsx
        │
        ├─ BikeSummary
        ├─ IntervalList → IntervalCard
        └─ HistoryList → HistoryItem
```

## 実装する順番

1. `types/`
2. `data/` のモック、ラベル、ダッシュボード対象
3. `utils/`
4. `get-dashboard.ts`
5. `components/`
6. `page.tsx`

## PostgreSQL + Prisma への拡張

移行後も残すもの:

- `types/` のドメイン型
- `utils/` の計算
- `components/` と `page.tsx` の構成
- `getDashboard(bikeId): Promise<DashboardView>` という関数の形

差し替えるもの:

- `data/bikes.ts` と `data/maintenance-records.ts`
- `get-dashboard.ts` の取得処理

Prisma のモデルはドメイン型と対応させる。

```prisma
model Bike {
  id                   String   @id @default(cuid())
  modelName            String
  deliveredOn          DateTime @db.Date
  odometerAtDeliveryKm Int
  currentOdometerKm    Int
  records              MaintenanceRecord[]
}

model MaintenanceRecord {
  id          String   @id @default(cuid())
  bikeId      String
  bike        Bike     @relation(fields: [bikeId], references: [id])
  performedOn DateTime @db.Date
  odometerKm  Int
  workType    WorkType
  note        String   @default("")

  @@index([bikeId, workType, performedOn])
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
```

`@@index` は「この車両の、この作業の、最新1件」を取るためのもの。

移行手順:

1. `prisma/schema.prisma` を追加し、モックと同じ内容を seed する
2. `get-dashboard.ts` の取得元を Prisma に変える。日付はここで `"YYYY-MM-DD"` の文字列へ変換する
3. コンポーネントには引き続き `DashboardView` だけを渡す。画面側の import は変えない
4. モック配列のファイルを削除する

総走行距離と交換後の走行距離は、移行後も `utils` で計算する。データベースには置かない。Prisma が生成する型は `get-dashboard.ts` の中だけに閉じ込め、画面と utils は `types/` の型を使い続ける。
