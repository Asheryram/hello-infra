# hello-infra

Test app for the infra control plane: a single Node server with no dependencies.

- Open a pull request → a preview is deployed and the PR gets a comment with its link.
- Close the PR → the preview is removed.
- Push to `main` → prod.

Setup: add a project in the dashboard for this repo, then set the repository variables
`INFRA_CONTROL_PLANE` and `INFRA_PROJECT_ID` (Settings → Secrets and variables → Actions → Variables).
