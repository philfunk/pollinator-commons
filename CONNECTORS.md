# Connector and approval guide

External publishing is **not connected**. No repository or social post is created by this launch kit alone.

## Required connections

- **GitHub:** a scoped token or GitHub App permission for repository creation and commits.
- **Hugging Face:** a write token and permission to create/update Spaces.
- **LinkedIn:** an approved app and permission to publish as the intended member or organization.
- **Instagram + Facebook:** a Meta app, linked professional accounts, and the required publishing permissions.
- **Substack:** use an approved integration or publish the prepared article manually; do not automate a browser session.
- **YouTube:** a Google/YouTube publishing integration with upload permission and verified ownership.

## Before enabling automation

1. Store credentials in a server-side secret manager, never in this browser or repository.
2. Require your approval immediately before each public commit, upload, or social post.
3. Validate scientific claims, citations, licensing, accessibility, and outbound links.
4. Add rate limits, idempotency, an audit log, and a rollback/unpublish procedure.
5. Test with private repositories and draft/unlisted destinations before choosing public outputs.
