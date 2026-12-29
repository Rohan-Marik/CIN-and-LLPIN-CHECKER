# CIN & LLPIN Checker

A fast, zero-dependency, client-side web app to validate and decode Indian **Corporate Identity Numbers (CIN)** and **Limited Liability Partnership Identification Numbers (LLPIN)** in bulk.

Open [`index.html`](index.html) directly in any browser — no build step, backend, or internet connection required.

## Features

- **Bulk Validation:** Paste any number of CINs and LLPINs (one per line) and check them all at once (`Ctrl+Enter` / `Cmd+Enter` shortcut supported).
- **Exact Error Diagnostics:** Instead of just saying "Invalid," the checker pinpoints what is wrong — wrong length, illegal characters, missing hyphen in an LLPIN, invalid listing code, non-numeric NIC/year/serial segments, unrecognized MCA state/UT code, out-of-range incorporation year, or unrecognized company type.
- **Full Segment Decoding:** Color-coded visual breakdown of every CIN and LLPIN showing:
  - **Valid / Invalid** status + duplicate detection
  - **Company** (`CIN`) vs. **LLP** (`LLPIN`)
  - **Listed** (`L`), **Unlisted** (`U`), or **N/A** (LLP)
  - **State / UT** (current and legacy MCA ROC codes such as `TS`/`TG`, `UT`/`UR`, `OD`/`OR`, `CT`)
  - **Year of Incorporation** (validated between `1850` and the current year)
  - **Company Type** (`PLC`, `PTC`, `OPC`, `GOI`, `SGC`, `FTC`, `NPL`, `NPF`, `GAP`, `GAT`, `ULL`, `ULT`)
  - **NIC 2-digit Industry Hints** & sanity warnings (e.g., `OPC` incorporated before 2014, serial `000000`)
- **Modern UI:** Light and dark mode toggle (saved in `localStorage`), summary stat cards, filter pills (`All`, `Valid`, `Invalid`, `Companies`, `LLPs`), one-click identifier copy, and print-friendly styling.
- **Export:** Copy the results table as TSV or download a formula-safe CSV file.

## Identifier Formats

### CIN (21 characters)

```text
L 17110 MH 1973 PLC 019786
│ │     │  │    │   └─ Chars 16–21: 6-digit ROC registration number
│ │     │  │    └───── Chars 13–15: Company type code (PLC, PTC, OPC, GOI, ...)
│ │     │  └────────── Chars 9–12:  4-digit year of incorporation
│ │     └───────────── Chars 7–8:   2-letter MCA state / UT code
│ └─────────────────── Chars 2–6:   5-digit NIC industry code
└───────────────────── Char 1:      L (Listed) or U (Unlisted)
```

### LLPIN (8 characters)

```text
AAA-1234
│  │└─ Last 4 digits (0–9)
│  └── Mandatory hyphen separator
└───── First 3 uppercase letters (A–Z)
```

Unlike a CIN, an LLPIN does not encode listing status, state, year, or industry.

## Project Structure

```text
├── index.html   # App layout, header, input form, results table & format guide
├── styles.css   # Light/dark theme variables, glassmorphic header, responsive UI
├── app.js       # Validation, decoding, filtering, copy & CSV export logic
├── ai-chats/    # Markdown logs of AI chats for this repository
└── README.md    # Documentation
```

## Disclaimer

This tool validates identifier structure and decodes standard Ministry of Corporate Affairs (MCA) codes offline. It does **not** query the live MCA master database to confirm whether a company or LLP is currently registered or active.
