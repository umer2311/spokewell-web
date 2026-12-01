# From request to live
1. A named person asks in Slack (`/site-change ...`, or `code: ...` for code) or opens an issue with the `agent` label.
2. The agent pipeline edits files on its own branch. It has no shell, no web access and no production secrets.
3. A guard script rejects files the request type may not touch.
4. Types, lint, tests and build run. One retry, then a person takes over.
5. A pull request runs: guard, quality, browser (SEO, links, forms, speed, screenshots). Without `AGENT_PUSH_TOKEN`, a person first clicks "Approve workflows to run".
6. Vercel builds a private preview. When checks pass, Slack gets the preview link and the next step.
7. A person approves. Protected `main` refuses a merge without approval and green checks.
8. Production deploys and key pages are checked. Roll back with Vercel "Instant Rollback" or by reverting the merge.

## Limits per run
20 minutes, a turn limit and a spend limit.

## Switching the agent
Rules and skills are plain files. Only the two agent steps in `.github/workflows/agent.yml` change.

## Settings
GitHub secrets: `CLAUDE_CODE_OAUTH_TOKEN` (an API key can be used instead for a shared team), `SLACK_WEBHOOK_URL`, optionally `AGENT_PUSH_TOKEN` (fine-grained, this repository only, Contents read and write).
GitHub variables: `PRODUCTION_URL`, optionally `ALLOWED_REQUESTERS`.
Vercel environment: see `.env.example`.
