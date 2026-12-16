# Google Apps Script lead notification relay

This relay sends a Gmail notification only after the Sites Worker has durably stored the lead in D1.

## Deployment

1. Create a standalone Apps Script owned by `shaisystems5@gmail.com` and paste `Code.gs`.
2. In **Project settings → Script properties**, add:
   - `WEBHOOK_TOKEN` = a long random secret shared only with the Sites runtime.
3. Deploy as a Web app (this is the only publicly reachable component):
   - Execute as: **Me**
   - Who has access: **Anyone**
4. Configure these Sites runtime values without committing them:
   - `LEAD_NOTIFICATION_WEBHOOK_URL` = the `/exec` deployment URL
   - `LEAD_NOTIFICATION_WEBHOOK_TOKEN` = the same random secret
5. Deploy a new Sites version and send a marked staging lead.

The endpoint accepts only HTTPS JSON requests with the matching token. It returns JSON to the Worker. A relay or Gmail failure is recorded on the D1 row and does not remove the saved lead or turn a successful form submission into an error. Do not put the token, deployment URL or script-property values in Git, screenshots or migration reports.

Formspree remains enabled on the Netlify production copy for rollback, but the Sites Worker does not call it.
