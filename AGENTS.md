# ReadyOn

Use [ReadyOn Tasks](https://app.notion.com/p/430fe5f58cf581aebc11d9d8ab0980b2) for project work. Follow the [Hito workflow](https://github.com/ivan-nthng/hito-ds/blob/d76517723a11f4f08d76fe1c1226c1b99d834503/docs/agent-workflow.md).

## Tasks and handoffs

- Find the existing task or record a new one. Title execution chats with the RDY ID and the task name. Reuse that chat for follow-ups.
- Record scope and acceptance criteria in the task. Keep Status, Phase, Owner and Next action current.
- Assign one writer per artifact. Owner is the current executing role. Accountable role owns the outcome across handoffs.
- Product owns scope, priority and acceptance. Architect owns technical contracts. Designer owns visual decisions. Frontend owns React, tokens and Storybook. Design System Integration owns Figma and its mappings. QA verifies acceptance criteria. Integration Manager owns handoffs and release evidence.
- Record changed artifacts, verification evidence, open issues and the next owner in the same task. Mark Done when the acceptance criteria and any required release are complete.

## Hito

- Follow the visual language and existing component patterns in [ReadyOn WIP](https://www.figma.com/design/8XjptIvxep7LUKeKHTRnh2/readyon-library?node-id=15415-7937). Do not add eyebrows or overlines above headings. Reuse the library's typography, spacing, radii, colors, and components. Bring any missing pattern to Ivan for review before adding it.
- Get Ivan's explicit approval before creating any new design variable or token in Figma or code, without exceptions. Record each proposed name, value or alias, purpose, and why existing variables do not cover it in the ReadyOn task. Wait for approval before creating it, including in drafts or by automation.
- Keep each approved Figma change and its ReadyOn CSS, component behavior, and Storybook examples in the same task. Verify the currently supported light scheme with the existing Hito components before acceptance. Record differences that need an explicit adapter or a Hito upgrade.
- Leave Clip content disabled on Figma layout frames and control shells. Enable it only for an intentional viewport, mask or crop after verifying borders, focus outlines and shadows are visible.

Use the public exports of the locked `@hito-ds/react` package. The app and Storybook share `src/theme-config.ts`, `src/font-registration.ts`, `src/global.css` and the theme runtime. Keep the preset, light/dark scheme and brand choices independently configurable. Verify changes with `npm run typecheck`, `npm run build`, `npm run build-storybook` and the affected interaction in both hosts.

## Role chats

- Product Lead — `01a25624-74d0-7961-a84b-db61059bf93b`
- Architect — `01a25624-7ffc-7462-b2f1-37fa441bf3c1`
- Designer — `01a25624-7d8d-7470-9ac6-a1d4aca3a783`
- Frontend — `01a25624-7bc7-7b43-a1ba-eaf13438168a`
- Design System Integration — `01a25624-787e-78f3-85ca-db0640ba9b49`
- QA — `01a25624-7652-79a0-adae-81caba7fe45e`
- Integration Manager — `01a25624-7a11-7493-bc0d-682972268a38`
