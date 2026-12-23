<p align="center">
  <img src="assets/branding/dsh-pua-banner.png" alt="DSH PUA" width="100%">
</p>

<div align="center">

# DSH PUA Expert

**作業の進み具合に応じてスキルを探し、終了時に不足していたスキルを提案します。**

[简体中文](README.zh-CN.md) · [English](README.en.md) · [日本語](README.ja.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Português](README.pt.md)

[更新履歴](CHANGELOG.md) · [Apache-2.0](LICENSE)

[![CI](https://github.com/YitianYu69/dsh-pua-expert/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/YitianYu69/dsh-pua-expert/actions/workflows/ci.yml)
[![ライセンス: Apache-2.0](https://img.shields.io/badge/License-Apache--2.0-blue.svg)](LICENSE)
[![DSH Web Plugin](https://img.shields.io/badge/DSH%20Web-Plugin-0f766e.svg)](https://github.com/deepseek-ai/deepseek-harness)
[![Node.js 22.19+](https://img.shields.io/badge/Node.js-22.19%2B-339933.svg?logo=node.js&logoColor=white)](https://nodejs.org/)

</div>

このフォークは [DSH PUA](https://github.com/MichengAI/dsh-pua) のペルソナ、検証ループ、不正防止機能を引き継いでいます。Expert は初期状態で有効で、PUA とは個別に切り替えられます。

## Expert の仕組み

タスクの開始時やツールの失敗時に、ローカルの SKILL.md とプラグインの資料を検索し、既定では 1 ターンにつき最大 4 件の異なる抜粋を追加します。依頼文とエラーは検索の手がかりに使います。ウェブ検索やプロジェクトの索引作成は行いません。

既定では一致する資料に応じて自動挿入量が増えます。抜粋は 1 件あたり最大 8,192 文字です。カードにはこのターンの使用文字数が表示されます。詳細設定で固定上限を指定できます。モデルのコンテキスト長はホストが管理します。

エージェントは `expert_search` で検索し、`expert_read` で ID を指定して本文を読み、`expert_gap` で不足を記録できます。キーワード検索なので、具体的な命令名も試してください。

ターンが正常に終了したとき、不足があれば最大 3 件のスキル候補を提案します。自動インストールは行いません。次のターンの前に確認してください。

| セッションコマンド | Expert |
| --- | --- |
| `/expert status` | 状態と文書数を確認 |
| `/expert search WGMMA TMA` | トピックを検索 |
| `/expert reload` | 一覧を更新 |
| `/expert gaps` | 直前のターンの提案を確認 |
| `/expert on` · `/expert off` | このセッションで Expert を切り替え |

信頼できる資料だけを使用してください。抜粋はモデルのコンテキストや履歴に含まれることがあります。 [参照元の設定と制限](EXPERT.md) · `DSH_EXPERT=0` · `DSH_EXPERT_SKILLS` · `DSH_EXPERT_PLUGINS`

## Expert の設定

**プラグイン → DSH PUA → Expert** で既定値を設定します。PUA が無効でも入力欄の **Expert** から 6 つの画面を開けます。PUA の画面とカードは独立しています。変更は保存してください。セッションの上書きは読み込み中のみ有効です。

**一般** では Expert、自動検索、失敗時の検索、展開できるライブカードを切り替えます。**参照元** では設定済みのスキルディレクトリやプラグインの文書数を確認し、利用する項目を選んで更新できます。プロファイルで除外した項目は利用できません。

**使用中のスキル** に現在または直近のターンで読み込んだ資料と理由、**履歴** に検索語、スコア、選択結果、**不足スキル** に提案と回数が表示されます。履歴と提案は一緒に消去できます。

**詳細** では最低スコア、自動挿入の文字数、ターンごとの抜粋数、更新間隔を設定します。最低スコアを上げると候補が絞られます。

## インストール

> 上流と同じパッケージ名 `@michengai/dsh-pua` を使います。別のプロファイルを使うか、既存のパッケージを置き換えてください。上流の npm 版および旧版 1.0.12、0.3.28 に Expert は含まれません。

Git、Node.js 22.19 以上、npm、pnpm、DSH CLI を用意し、ソースを保存するディレクトリで実行してください。例では desktop プロファイルを使用します。 [DSH CLI](https://github.com/deepseek-ai/deepseek-harness/blob/master/apps/cli/reference/README.md)

```sh
git clone https://github.com/YitianYu69/dsh-pua-expert.git
cd dsh-pua-expert
dsh plugin --profile desktop add .
```

作業の終了後に DSH を再読み込みし、次のコマンドを確認します。別のプロファイルでは `desktop` を置き換え、`DSH_PROFILE` にも同じ名前を設定してください。

```text
/expert status
/pua help
```

テスト済みの DSH バージョン (`>=0.2.2-rc.1 <0.4.0-0`) — `0.2.2-rc.1`, `0.2.2-rc.5`, `0.3.0-rc.1`, `0.3.0-rc.2`, `0.3.0-rc.3`, `0.3.0-rc.4`.

## 機能概要

- **困難に直面した時のアプローチ変更**: 無駄な試行の繰り返しを防ぎ、思考手順の再検討を促します。
- **完了前の証拠チェック**: 「完了と報告したのに未検証」という状態を防ぎ、検証と証拠の提示を求めます。
- **好みのスタイルの選択**: 15 種類の大手テック企業風スタイルに加え、P7、P9、P10、称賛、母親などのペルソナモードに対応。
- **UI による柔軟な調整**: プラグイン設定からグローバル設定を保存し、チャット入力欄から現在のセッションのみを個別に調整可能。
- **検証結果に基づく継続実行**: 検証が成功するか、上限周回数に達するか、キャンセルされるまで修正を継続する Loop を起動可能。
- **不正防止ゲート (Integrity Guard)**: ベンチマークの隠し解答の読み取り（Web 検索を含む）を遮断し、テスト・評価・CI 資産の編集時に注意喚起を注入。
- **Markdown テーブル表示**: ステータス表、進捗表、KPI カードは Unicode 罫線ではなく DSH でレンダリング可能な GFM パイプテーブルを採用。

実際の効果は使用するモデルやタスクに依存し、常に解決を保証するものではありません。

## スクリーンショット

### グローバル設定

サイドバーの「プラグイン」から `@michengai/dsh-pua` を開き、デフォルトの有効化、スタイル、ペルソナ、サブエージェント設定を調整して保存します。旧バージョンの DSH では「設定 → プラグイン」の「PUA 設定」から展開します。

![PUA グローバル設定：有効化、スタイル、ペルソナ、サブエージェント設定](assets/screenshots/pua-global-settings.png)

### 現在のセッション設定

チャット入力欄のエキスパート入口右側にある **PUA** をクリックして、現在のセッションを個別に調整します。変更項目はデフォルトに戻すことができ、パネル内から Loop の開始やキャンセルも行えます。

![チャット内の PUA 入口とセッション設定パネル](assets/screenshots/pua-session-settings.png)

## DSH 製品エコシステム

デスクトップワークベンチをご希望の場合は [DSH Codex Desktop](https://github.com/MichengAI/dsh-codex-desktop/releases) をダウンロードしてください。すでに [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) 環境をお持ちの場合は、各プロジェクトの README に従って個別にインストールできます。以下は 11 種類の自社開発プラグイン一覧です。実際の同梱状況は各バージョンのリリースノートおよび内蔵カタログをご確認ください。

| プラグイン | 主な用途 |
| --- | --- |
| [Codex UI](https://github.com/MichengAI/dsh-codex-ui) | プロジェクトとセッションの整理、タスク検索、会話履歴の切り替え |
| [Agency Agents](https://github.com/MichengAI/dsh-agency-agents) | タスクに応じた専門エージェントの選定と呼び出し |
| [Skills Manager](https://github.com/MichengAI/dsh-skills-manager) | ローカルスキルの検索、有効化/無効化、新規作成、インポート |
| [Archive Manager](https://github.com/MichengAI/dsh-archive-manager) | アーカイブされたセッションの検索、復元、整理 |
| [IM Connect](https://github.com/MichengAI/dsh-im-connect) | メッセージングプラットフォームからのタスク投入と返信受信 |
| [Automation](https://github.com/MichengAI/dsh-automation) | スケジュールに基づくタスクの実行と実行ログの確認 |
| [BTW](https://github.com/MichengAI/dsh-btw) | メインタスクを中断せずに現在のコンテキストで一時的な質問を行う |
| [Simplify](https://github.com/MichengAI/dsh-simplify) | `/simplify` コマンドで Git 変更範囲のコードを整理・簡素化 |
| [PUA](https://github.com/MichengAI/dsh-pua) | 失敗時のアプローチ変更、原因究明、完了前の検証実施をエージェントに促す |
| [Code Review](https://github.com/MichengAI/dsh-code-review) | `/review` で独立エージェントによるコードレビューを実行し現在の会話で結果を受信 |
| [Codex Pet](https://github.com/MichengAI/dsh-codex-pet) | デスクトップペットを通じてセッション通知を確認し、ツール承認や質問に回答 |

## 使い方

1. サイドバーの「プラグイン」から `@michengai/dsh-pua` を開き、パッケージ詳細または `michengai-pua` 行の設定を開きます（旧 DSH では「設定 → プラグイン」の「PUA 設定」）。
2. 「PUA の使用を許可」をオンにし、スタイルやペルソナを選択して保存します（この段階では `/pua` とチャット入口が表示されるだけで、自動注入はされません）。
3. チャットに戻り、`/pua` または入力欄入口で現在のセッションを有効にしてからタスクを送信します。

入力欄のエキスパート入口右側に **PUA** が表示されます。現在のセッションでオフのときは電源アイコンになり、テキストに取り消し線は付きません。グローバルで無効化されると入口全体が非表示になります。

## 設定

**グローバルスイッチは `/pua` コマンドおよびチャット入口の表示可否のみを制御します。チャット操作やコマンドは現在のセッションにのみ影響し、デフォルトはオフです。**

アップグレード後、明示的にオン/オフを設定していなかった古いセッションはオフに戻り、自動注入は継続しません。`/pua on`、`/pua off`、またはチャット入口で変更したセッションは保存された状態を維持します。

変更されていない項目はグローバル設定を継承します。設定を変更するとその項目のみがオーバーライドされます。「デフォルトに戻す」でグローバル値に再追従させるか、すべての項目を一括リセットできます。

| 項目 | 説明 |
| --- | --- |
| PUA の使用を許可 | コマンドとチャット入口を制御。デフォルトで許可。オフにすると両方が非表示になり、個別セッションでの有効化もブロック（自動注入は行われません） |
| セッションスイッチ | デフォルトはオフ。`/pua` またはチャット入口で現在のセッションのみ有効化 |
| スタイルとペルソナ | 自動選定、または特定の企業スタイルとペルソナモードを指定 |
| UI 言語 | ホストの言語に自動追従、または中国語 / 英語 / 日本語 / スペイン語 / フランス語 / ドイツ語 / ロシア語 / ポルトガル語に固定 |
| サブエージェントでの有効化 | デフォルトはオフ。エキスパートなどのサブエージェントにも PUA を適用する場合に有効化 |
| 修正リマインダー | ターミナル異常検知、失敗エスカレーション、品質是正リマインダーの調整 |
| 不正防止ゲート | デフォルトはオフ。有効時、ベンチマークの隠し解答の読み取りを拒否し、テスト・評価・CI 資産編集時に注意喚起を注入 |
| フィードバックリマインダー | リマインダー頻度の変更または無効化。フィードバックデータは外部送信されません |
| Loop デフォルト設定 | 検証コマンド、タイムアウト秒数、周回上限の設定 |

`0.3.0` 以降、コマンドによるグローバル設定の変更は廃止されました。サブエージェントの有効化も親セッションの PUA スイッチに依存します。

### 検証が通過するまでタスクを継続

チャットの PUA パネルで、Loop タスク、検証コマンド、周回上限を入力して開始します。たとえば、エージェントにテストの失敗を修正させ、`npm test` で検証し、最大 10 回で停止するよう指定できます。

コマンドからも入力可能です：

```text
/pua loop "テストの失敗を修正し回帰テストを追加してください" --verify "npm test" --max-iterations 10
```

停止するには `/pua-cancel-loop` または `/pua cancel-loop` を入力します。現在のセッションで PUA を無効化した場合も Loop はキャンセルされます（すでに実行された操作は取り消されません）。

Loop 使用時は検証コマンドと周回上限を設定してください。検証コマンドが空の場合、完了判定はモデルの報告に委ねられます。周回上限 0 は無制限を意味します。

## 主なコマンド

日常的な切り替えやスタイル選択は UI から操作可能なため、コマンドの暗記は必須ではありません。

| 目的 | コマンド |
| --- | --- |
| このセッションで PUA を有効化 / 無効化 | `/pua on`, `/pua off` |
| スタイルの指定 | `/pua flavor huawei` |
| 別の方法での再試行を要求 | `/pua again` |
| タスク完了状態の検証を要求 | `/pua done-check` |
| 納品証拠の提示を要求 | `/pua evidence` |
| コードを変更せずに差分レビューを依頼 | `/pua review` |
| このセッションの設定をグローバルデフォルトに戻す | `/pua reset` |
| 検証 Loop をキャンセル | `/pua-cancel-loop`, `/pua cancel-loop` |
| 状態確認または詳細ヘルプの表示 | `/pua status`, `/pua help` |

## セッションイベント

抜粋の送信元は `plugin:dsh-pua-expert` です。提案はコマンドの結果として表示され、新たなモデル呼び出しは発生しません。

本プラグインは独自のイベントタイプを追加しません。ホストは再生時に未知の必須イベントを拒否し、append には無視フラグが存在しないためです。プラグインが記録するメモは、通常の `role: "user"` を持つ `user/message` イベントとして記録されます。`type` 単体でユーザーの発言回数をカウントしないでください。

判別には `data.source` を使用します：

| 発生源 | 現行ホスト (フォーマット v4 以降) | 旧ホスト |
| --- | --- | --- |
| ランタイムメモと保存された観察記録 | `kind` は `plugin:@michengai/dsh-pua/runtime` | `kind` は `plugin`、`plugin` は `@michengai/dsh-pua/runtime` |
| `/pua` で送信されキューに入ったテキスト | `kind` は `plugin:@michengai/dsh-pua` | `kind` は `plugin`、`plugin` は `@michengai/dsh-pua` |

正規のユーザーメッセージは `source.kind === "user"` となります。

新しい記録には短い説明だけが表示されます。復元データはログの `data.puaRuntimeV3` に保存され、モデル向けメッセージからは削除されます。旧形式の `PUA_RUNTIME_V1` / `source.puaRuntimeV2` も読み込めます。過去の会話には元の記録が表示される場合があります。

## アンインストール

```powershell
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$OutputEncoding = [System.Text.Encoding]::UTF8
dsh plugin --profile desktop remove @michengai/dsh-pua
```

変更を反映するには DSH を再読み込みしてください。プロジェクトファイルと会話履歴はそのまま保持されます。

## ライセンスと帰属表示

[tanweai/pua](https://github.com/tanweai/pua) 3.5.1 から移植されています。ペルソナおよび協調機能は DSH の対応状況に準じます。

本プロジェクトのオリジナルコードは [Apache License 2.0](LICENSE) の下で公開されています。同梱の PUA アセットはアップストリームの MIT ライセンスおよび帰属表示を継承しています。詳細は [NOTICE](NOTICE) をご覧ください。
