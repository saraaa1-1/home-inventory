# HCI Principles & Accessibility Mapping

This mapping describes the implementation in the Home Inventory Add New Item flow. It is not a substitute for usability testing; the impact statements are design intentions to validate with users.

| Adaptive UX feature | Implementation logic | HCI / accessibility principle | Intended human-centred impact |
|---|---|---|---|
| Category suggestion | Suggests a category from keywords in the item name; the user can accept it or choose manually. | Hick's Law; user control and freedom; error prevention | Reduces the effort of choosing while preserving user control. |
| Stuck / hesitation detection | If an item name is present but no category is selected for 12 seconds, contextual guidance appears. | Cognitive Load Theory; recognition rather than recall | Offers help at a likely point of hesitation without blocking the task. |
| Repeated-error assistance | After two validation or save errors, a recovery guide appears and optional hints are reduced. | Nielsen's error recovery; error prevention; progressive disclosure | Makes the next corrective action clearer and reduces unnecessary information. |
| Automatic high contrast | High contrast is automatically enabled after three validation/save errors; it remains enabled until a successful save resets the error count. A manual toggle is also available. | WCAG contrast; Universal Design; inclusive design | Improves visual distinction when repeated errors indicate the user may need stronger visual cues. This trigger is a proxy, not a clinical fatigue detector. |
| Keyboard accessibility | Native form controls, associated labels, visible focus styles, Escape to cancel, and Ctrl/Command + Enter to save. | WCAG keyboard operability; focus visible; semantic HTML | Supports users who navigate without a mouse and makes focus location clear. |
| Quantity help | Plain-language explanation and minimum quantity validation (integer of at least 1). | Match between system and real world; error prevention | Explains the field in familiar terms and prevents invalid quantities. |
| Adaptive UX Monitor | Displays validation attempts, current category suggestion state, and contrast mode. | Visibility of system status; feedback | Makes the form's adaptive state visible during evaluation and testing. |

## Validation evidence to collect

- Screenshot/video showing a category suggestion and manual override.
- Screenshot/video showing the 12-second hesitation prompt.
- Screenshot/video showing assistance after two validation errors.
- Screenshot/video showing automatic high contrast after the third error.
- Keyboard-only walkthrough (Tab, Enter, Escape, Ctrl/Command + Enter).
- Quantity validation and help walkthrough.
- Supabase evidence showing a newly created row and the item visible after reloading the app.

Do not claim these checks passed until they have been performed against the configured Supabase project.
