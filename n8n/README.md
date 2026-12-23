# Origin Agency Lead Alert (n8n)

Import `origin-agency-lead-alert.json` into n8n (Workflows → Import from File).

Flow: **Website Brief Webhook** (POST) → **Format Kenyan Lead Brief** (Code) → **Gmail Owner Alert** (to kirongobusiness@gmail.com).

## Setup
1. Import the workflow and attach your Gmail credential to the **Gmail Owner Alert** node.
2. Activate the workflow and copy the **Production** webhook URL (ends in `/webhook/origin-agency-lead`).
3. In Vercel → origin-technologies → Settings → Environment Variables, add:
   - `N8N_AGENCY_WEBHOOK_URL` = the production webhook URL
   - `N8N_AGENCY_WEBHOOK_SECRET` (optional) = a shared secret; it is sent as the `X-Origin-Webhook-Secret` header if you want to verify it in n8n.
4. Redeploy. Each brief submitted on https://origin-technologies.vercel.app/#brief is saved to Supabase `public.agency_inquiries` and forwarded to this workflow.

Until the webhook env var is set, submissions are still stored in Supabase; only the instant Gmail alert is skipped.
