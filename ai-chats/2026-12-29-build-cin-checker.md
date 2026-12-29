# Chat: Build a CIN & LLPIN Checker

- **Date:** 2026-12-29
- **Workspace:** `d:\CIN CHECKER`

## User Request

Build a CIN checker web page where someone pastes a list of CINs (21-character Corporate Identity Number, e.g., `L17110MH1973PLC019786`) and LLPINs (e.g., `AAA-1234`), one per line, and gets back what each one means:

- Valid or not (and if not, exactly what is wrong)
- Company or LLP
- Listed or unlisted
- State
- Year of incorporation
- Company type (public, private, one-person company, government company, …)

Also save each chat as a Markdown file (`.md`) in a folder named `ai-chats` in the repository.

## Summary of Work

1. Verified official MCA CIN state/UT codes (including current and legacy codes such as `TS`/`TG`, `UT`/`UR`, `OD`/`OR`, `CT`), company type codes (`PLC`, `PTC`, `OPC`, `GOI`, `SGC`, `FTC`, `NPL`, `NPF`, `GAP`, `GAT`, `ULL`, `ULT`), and LLPIN format (`AAA-1234`).
2. Built a zero-dependency, client-side web app in:
   - `index.html` — Layout with bulk input textarea, summary stats, filter controls, results table, CSV export / clipboard copy, and collapsible format reference.
   - `styles.css` — Clean responsive styling with color-coded badges and segmented CIN/LLPIN highlighting.
   - `app.js` — Validation and decoding engine with exact segment-by-segment error reporting, duplicate detection, case/whitespace normalization, NIC 2-digit industry hints, and warning checks (e.g., `OPC` before 2014, `000000` serial number).
3. Fixed a sample CIN state code typo (`GO` → `GA` for Goa) and ran Node.js syntax + unit tests (`node --check` and 17 test cases covering valid/invalid CINs, LLPINs, edge cases, and diagnostic messages) — all passed.
4. Saved this chat record to `ai-chats/2026-12-29-build-cin-checker.md`.

## Files Created

- `index.html`
- `styles.css`
- `app.js`
- `ai-chats/2026-12-29-build-cin-checker.md`
