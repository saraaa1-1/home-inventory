# Home Inventory — Adaptive UX update

This update adds Adaptive UX behaviors to the existing React Add New Item flow while retaining the current Supabase `items` table contract: `item_name`, `category`, `quantity`, and `status`.

## Adaptive UX behaviors in the Add New Item flow

- **Category suggestion:** keyword-based suggestion from the item name; user can accept it or select a category manually.
- **Hesitation detection:** contextual help appears after 12 seconds when an item name has been entered but no category is selected.
- **Repeated-error assistance:** a recovery guide appears after two validation/save errors; optional hints are reduced to simplify the form.
- **Automatic high contrast:** high contrast is automatically enabled after three validation/save errors. A manual toggle is also available. A successful save resets the error count.
- **Keyboard accessibility:** semantic labels, visible focus indicators, Tab navigation, Escape to cancel, and Ctrl/Command + Enter to save.
- **Quantity help:** plain-language explanation and validation requiring a whole number of at least 1.
- **Adaptive UX Monitor:** shows validation attempts, category suggestion state, and contrast state.

The automatic contrast trigger uses repeated errors as an observable proxy for possible user difficulty; it does not claim to detect medical or physiological visual fatigue.

## HCI and accessibility mapping

See [`HCI-ACCESSIBILITY-MAPPING.md`](./HCI-ACCESSIBILITY-MAPPING.md) for the mapping of each feature to HCI/accessibility principles and the evidence that should be collected.

## Run locally

1. Install Node.js (LTS) and npm.
2. Install dependencies: `npm install`.
3. Copy `.env.example` to `.env`.
4. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` to the values for your own Supabase project. Do not share or commit the `.env` file.
5. Run `npm run dev` and open the local URL printed in the terminal.
6. Run `npm run build` before deployment.

## Supabase requirements

The app expects an `items` table with the columns `id`, `item_name`, `category`, `quantity`, `status`, and `created_at` (the last two system fields should match the existing project schema). Ensure your Row Level Security policies permit the intended signed-in user to select, insert, update, and delete rows. Confirm the schema and policies in the actual Supabase project; this ZIP cannot verify remote credentials or database permissions.

## Submission items still requiring the student’s real evidence

- Complete [`PROMPT-LOG-TEMPLATE.md`](./PROMPT-LOG-TEMPLATE.md) using the exact prompts from the AI conversation history. Do not invent a prompt log.
- Add the actual live deployment URL and GitHub repository URL to the final report.
- Capture real screenshots/video for the adaptive behaviors and a Supabase row after saving an item.
- Run the keyboard and form tests listed in `HCI-ACCESSIBILITY-MAPPING.md`.

## Security and packaging

- The real `.env` file is intentionally not included. Never commit Supabase credentials to GitHub.
- `node_modules` is not included; run `npm install` on the target computer.
- The ZIP preserves the existing project source and package lockfile. A successful local build and live database test must still be recorded on the configured machine.
