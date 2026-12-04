<!-- Follow docs/pr-review-package.md and the in-repo create-pr-description skill. A Linear brief does not go here. -->

## Summary

<!-- One to three plain sentences on the user-facing outcome. -->

Linear: [KEY-123 Title](https://linear.app/danielwirtz/issue/KEY-123/slug)

## Testing

<!-- Deep links on the stable -git- preview alias, checked headless for page content. Drop links that hit a Vercel login, a cancelled deploy, or a 404. Extension-only: say how to load the local build, and still include the checklist. -->

- [Case](https://<stable-branch-alias>/exact/path?state=here) - what to look for

QA checklist:

- [ ] Step and expected result

## Visuals

<!-- Attach files with `gh pr create/edit --attach`. Do not commit screenshots into the repo. UI changes need both the Desktop (~1440px) and Mobile (~390px) rows; a PR missing the Mobile row is not ready. Backend-only or docs-only: delete this section and say why in Details. -->

|         | Before                                    | After                                   |
| ------- | ----------------------------------------- | --------------------------------------- |
| Desktop | ![Before, desktop: …](before-desktop.png) | ![After, desktop: …](after-desktop.png) |
| Mobile  | ![Before, mobile: …](before-mobile.png)   | ![After, mobile: …](after-mobile.png)   |

![](demo.mp4)

<details>
<summary>Full details and changelog</summary>

<!-- Changelog, implementation notes, local checks, follow-ups. Leave a blank line after the summary tag. -->

</details>
