import { toIssue, verifySlack } from "@/lib/slack";

const reply = (text: string) => Response.json({ response_type: "ephemeral", text });

/** Slack slash command: an approved person's request becomes a GitHub issue. */
export async function POST(request: Request) {
  const { SLACK_SIGNING_SECRET, SLACK_ALLOWED_USERS, GITHUB_ISSUE_TOKEN, GITHUB_REPO } = process.env;
  if (!SLACK_SIGNING_SECRET || !GITHUB_ISSUE_TOKEN || !GITHUB_REPO) return new Response("Intake is not configured.", { status: 503 });
  const body = await request.text();
  if (!verifySlack(body, request.headers.get("x-slack-request-timestamp"), request.headers.get("x-slack-signature"), SLACK_SIGNING_SECRET)) {
    return new Response("Invalid signature.", { status: 401 });
  }
  const form = new URLSearchParams(body);
  const user = form.get("user_id") ?? "";
  if (!(SLACK_ALLOWED_USERS ?? "").split(",").map((s) => s.trim()).filter(Boolean).includes(user)) return reply("You are not on the list of people who can request changes.");
  const text = (form.get("text") ?? "").trim();
  if (text.length < 10) return reply("Describe the change in a sentence or more.");
  const response = await fetch(`https://api.github.com/repos/${GITHUB_REPO}/issues`, {
    method: "POST",
    headers: { Authorization: `Bearer ${GITHUB_ISSUE_TOKEN}`, Accept: "application/vnd.github+json" },
    body: JSON.stringify(toIssue(text, user)),
  });
  if (!response.ok) return reply("The request could not be logged. Please tell a developer.");
  const issue = (await response.json()) as { html_url: string; number: number };
  return reply(`Request #${issue.number} logged: ${issue.html_url}\nYou will get a preview link when the checks pass.`);
}
