```mermaid
stateDiagram-v2
state "詳細（/keiyo2/:number）" as detail
state "編集フォーム（/keiyo2/edit/:number）" as edit
START --> 一覧（/keiyo2）
一覧（/keiyo2） --> 新規登録フォーム（/public/keiyo2_new.html）:「追加」を押す（/keiyo2/create）
一覧（/keiyo2） --> detail:「駅名」を押す
一覧（/keiyo2） --> 一覧（/keiyo2）:「削除」を押す（/keiyo2/delete/:number）
新規登録フォーム（/public/keiyo2_new.html） --> 一覧（/keiyo2）:「登録」を押す（POST/keiyo2）
新規登録フォーム（/public/keiyo2_new.html） --> 一覧（/keiyo2）:「駅一覧に戻る」を押す
detail --> edit :「編集」押す
detail --> 一覧（/keiyo2）:「削除」を押す（/keiyo2/delete/:number）
detail --> 一覧（/keiyo2）:「駅一覧に戻る」を押す
edit --> 一覧（/keiyo2）:「登録」を押す（POST/keiyo2/update/:number）
edit --> 一覧（/keiyo2）:「削除」を押す（/keiyo2/delete/:number）
edit --> 一覧（/keiyo2）:「駅一覧に戻る」を押す
```