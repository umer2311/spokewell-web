#!/bin/sh
# Posts one plain message to Slack. Usage: scripts/slack.sh "text" (links: <url|label>)
[ -n "$SLACK" ] || { echo "No Slack webhook set."; exit 0; }
jq -n --arg t "$1" '{text:$t, unfurl_links:false}' | curl -sf -m 20 -X POST -H 'Content-Type: application/json' -d @- "$SLACK" || echo "Slack message failed."
