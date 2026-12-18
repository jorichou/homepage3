# Astro Starter Kit: Basics

```sh
bun create astro@latest -- --template basics
```

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
│   └── favicon.svg
├── src
│   ├── assets
│   │   └── astro.svg
│   ├── components
│   │   └── Welcome.astro
│   ├── layouts
│   │   └── Layout.astro
│   └── pages
│       └── index.astro
└── package.json
```

To learn more about the folder structure of an Astro project, refer to [our guide on project structure](https://docs.astro.build/en/basics/project-structure/).

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `bun install`             | Installs dependencies                            |
| `bun dev`             | Starts local dev server at `localhost:4321`      |
| `bun build`           | Build your production site to `./dist/`          |
| `bun preview`         | Preview your build locally, before deploying     |
| `bun astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `bun astro -- --help` | Get help using the Astro CLI                     |

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).

## コミットルール

[jorichou/ryo-suke のコミットルール](https://github.com/jorichou/ryo-suke/blob/main/AGENTS.md) に合わせ、件名は `type: 日本語の要約` の形式で書きます。`type` は小文字にし、半角コロンの後に半角スペースを1つ入れます。

### 種別

| 種別       | 用途                                                                | 例                                          |
| ---------- | ------------------------------------------------------------------- | ------------------------------------------- |
| `feat`     | 新機能の追加や新しい形式への対応                                    | `feat: ブログに記事検索を追加`              |
| `fix`      | 既存機能の不具合修正                                                | `fix: スマホでメニューが開かない問題を修正` |
| `docs`     | 記事・作品・お知らせの作成、編集、公開・非公開化、README などの更新 | `docs: 新しい作品を公開`                    |
| `style`    | デザインやレイアウトの調整                                          | `style: 記事一覧の余白を調整`               |
| `refactor` | 機能や見た目を変えない実装の整理                                    | `refactor: 日付の表示処理を共通化`          |
| `format`   | 挙動を変えないコード整形のみ                                        | `format: トップページのコードを整形`        |
| `chore`    | 依存関係、開発ツール、設定などの保守                                | `chore: 開発用の依存関係を更新`             |

見た目の変更でも、表示崩れなどの不具合を直す場合は `fix`、デザインを調整する場合は `style` を使います。より具体的な種別が当てはまる場合は `chore` を使いません。

### 件名と本文

- 件名だけで「何をどう変えたか」が分かるように、50文字以内を目安に書きます。末尾に句点は付けません。
- 「修正しました」のような報告調を避け、「追加」「修正」「公開」などで簡潔に締めます。
- 「以下の変更を実施」のような曖昧な件名や、件名に箇条書きを詰め込む書き方は避けます。独立した変更はできるだけ別のコミットに分けます。
- 件名だけで伝わる場合、本文は不要です。背景や影響などを補足する場合のみ、件名の後に空行を1行入れ、本文は1行72文字以内を目安に書きます。

### テンプレート

GitHub の「New issue」から [Issue テンプレート](.github/ISSUE_TEMPLATE/task.yml) を選び、種別、背景・現状、完了条件を記入します。タイトルは選んだ種別に合わせて `type: 日本語の要約` の形式で入力します。

GitHub でプルリクエストを作成すると、[PR テンプレート](.github/pull_request_template.md) が説明欄に表示されます。

ローカルの `git commit` で[コミットテンプレート](.gitmessage)を使うには、リポジトリのルートで次のコマンドを一度実行します。

```sh
git config --local commit.template .gitmessage
```

`git commit` を `-m` なしで実行すると、エディタに書き方のガイドが表示されます。
