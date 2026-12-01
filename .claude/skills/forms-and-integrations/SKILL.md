---
name: forms-and-integrations
description: Use for contact or quote forms, email delivery or any third-party connection.
---
- Validation is in `lib/forms.ts`, email in `lib/mail.ts`, the action in `app/actions.ts`.
- Never report success when nothing was sent. Never log message content or secrets.
- A new third-party script or service needs a person's decision. Stop and ask.
