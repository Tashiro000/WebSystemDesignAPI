# Task API

## GET /api/tasks

タスク一覧を取得する。

レスポンス

```json
[
  {
    "id": 1,
    "title": "レポートを提出する",
    "status": "todo",
    "created_at": "2026-06-30T06:12:09.547Z"
  }
]
```

---

## GET /api/tasks/:id

指定したIDのタスクを取得する。

---

## POST /api/tasks

リクエスト

```json
{
  "title": "レポートを提出する",
  "status": "todo"
}
```

レスポンス

```json
{
  "id": 1,
  "title": "レポートを提出する",
  "status": "todo",
  "created_at": "2026-06-30T06:12:09.547Z"
}
```

---

## PUT /api/tasks/:id

リクエスト

```json
{
  "title": "更新後のタイトル",
  "status": "done"
}
```

---

## DELETE /api/tasks/:id

指定したIDのタスクを削除する。