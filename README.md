# Table Row Links

Table Row Links lets you copy a link to a data row in a Markdown table. It puts a small anchor comment in the first cell, then copies a Markdown link. Open that link to open the note with the cursor on the marked row.

Use it for an order, a project task or a review item that needs a precise reference. The free commands work without an account. Pro adds a search across vault notes, reading-view row links and anchor cleanup.

<img src="https://raw.githubusercontent.com/theluckystrike/table-row-links/HEAD/docs/table-row-links.gif" alt="Copy a row link, view the table, then find marked rows in a note and in the vault" width="720">

## Quick start

1. Paste this table into a note:

```markdown
| Task | Owner |
| --- | --- |
| Draft the plan | Ana |
| Check the budget | Ben |
```

2. In Source mode, put the cursor on the row "Check the budget".
3. Run "Copy link to this table row". It puts a small anchor comment in the first cell, then copies a Markdown link.
4. Paste the link into another note. Open that link to open the note with the cursor on the marked row.

## Features

### Copy a row link

Put the cursor in a data row and run "Copy link to this table row". A row such as `| Apples | 3 |` becomes `| Apples %%row:abc123%% | 3 |`. The id has six lowercase letters or digits. Copy from that row again to reuse the id. The command changes the row in the editor, so the edit is part of the note's undo history.

The link label comes from the first cell, with a limit of 40 characters. An empty first cell gets a label such as "Row 2". That number starts at 1 in each table. The editor context menu also has the copy action when the cursor is on a data row.

<img src="https://raw.githubusercontent.com/theluckystrike/table-row-links/HEAD/docs/copy-row.png" alt="An order table with an anchor added to the Oranges row and the copy notice" width="720">

### Open the marked row

The copied link uses `obsidian://table-row`, with the vault name, file path and row id. The plugin opens the note in Source mode, places the cursor on the row and scrolls to it. Paths with spaces and a hash character are encoded in the link. Reading view hides the anchor comments and shows the cell values.

If the row id is missing, the note opens at the top and a notice gives the missing id and path. If the file is missing, a notice gives the path. A link names one vault; it needs the same vault name and file path on the device that opens it.

<img src="https://raw.githubusercontent.com/theluckystrike/table-row-links/HEAD/docs/reading.png" alt="The Fruit orders table in reading view with cell values and no visible row comments" width="720">

### Copy all marked row links

Run "Copy all marked row links in this note" to put a Markdown bullet list of every marked table row in the current note onto your clipboard. Paste that list into a project dashboard, summary note, or message to keep a quick index of your marked rows. The command appears when the active note contains at least one marked row.

### Jump inside the current note

Run "Jump to table row..." in the editor to see the marked rows of the current note. Type part of a label or id to filter the list. Each item shows its label, line number and id. Select a result to move the cursor to that row. Rows without a marker do not appear until you copy a link from them.

<img src="https://raw.githubusercontent.com/theluckystrike/table-row-links/HEAD/docs/jump.png" alt="The local jump list with Apples, Pears, Plums and Berries and their line numbers" width="720">

### Search the vault (Pro)

Run "Jump to table row in vault (pro)" to read Markdown notes in the current vault and list their marked rows. A result includes the file path, so you can tell similar labels apart. Select a result to open its note at that row. The list is built when you run the command. Run it again after you change markers in another note.

<img src="https://raw.githubusercontent.com/theluckystrike/table-row-links/HEAD/docs/vault-search.png" alt="The Pro jump list with marked order and review rows from several notes" width="720">

### Reading-view row links (Pro)

In reading view, Pro handles a link such as `[[Fruit#^abc123|Open Apples]]` when `abc123` is a marker in the target table's first cell. Click it to open that row in editing mode. Ctrl-click, or Cmd-click on macOS, opens a new tab. A link to a normal block uses Obsidian's normal handler.

This feature is a navigation aid. It does not create native block ids for table rows. Row hover previews and row embeds are outside this version's scope. The free copy command makes a URI link; it does not make a wikilink.

<img src="https://raw.githubusercontent.com/theluckystrike/table-row-links/HEAD/docs/row-links.png" alt="A review note with reading-view links to the Apples and Pears rows" width="720">

### Remove unused anchors (Pro)

Run "Remove unused row anchors (pro)" in the editor. The plugin scans Markdown notes in the vault for row URI links, row-style wikilinks and Markdown links to the current note. A wikilink in a table cell with an escaped alias pipe also counts. It removes first-cell markers that have no such reference. It leaves the cell text in place and reports the number removed. Use Undo to restore an edit.

Links in email, messages, another vault or non-Markdown files are outside the scan. A copied link that you have not pasted into a vault note does not protect its anchor. Keep those markers if you need the external links. Cleanup stops if the current editor text changes during the scan.

<img src="https://raw.githubusercontent.com/theluckystrike/table-row-links/HEAD/docs/cleanup.png" alt="Cleanup keeps a linked row marker and removes the unused row marker" width="720">

## Install

Table Row Links needs Obsidian 1.13.4 or later. Open Settings, Community plugins, Browse, and search for "Table Row Links". Select Install and Enable.

To install a release by hand, put `main.js`, `manifest.json` and `styles.css` in `<vault>/.obsidian/plugins/table-row-links/`. Reload the community plugin list and enable Table Row Links. Install it in the vault where you want to open row links.

## Usage

1. Open a Markdown note in editing mode. Use Source mode if the table editor does not place the cursor on the line you want.
2. Put the cursor on a data row, below the table header and separator.
3. Run the copy command from the command palette or editor context menu.
4. Paste the link into a note, task or message. Keep the anchor in the target row.

The parser supports tables with leading and trailing pipes, including single-cell rows and escaped pipes. It skips fenced code and indented code. Tables without outer pipes, HTML tables and generated tables are outside this parser's scope.

## Settings

After a minor or major update, this plugin opens one What's new tab in the background. The tab and settings card suggest other NoteMods plugins and Zovo Chat and link to notemods.com for feedback ([privacy](https://notemods.com/privacy/)). The tab sends no data. Turn the tab off in Settings.

"Editor context menu item" is on by default. Turn it off to hide the menu action; the commands remain available. Obsidian's Hotkeys settings lets you assign keys to the commands. The plugin sets no default hotkey.

## FAQ

### Does the link survive a moved row?

The plugin finds the marker, rather than a saved line number. Move the whole row with its comment to keep that reference. Renaming the note or vault does not rewrite copied URI links. Update the path or copy a new link after a rename. If two rows have the same id, the first matching data row is the target.

## NoteMods Pro

One sponsorship activates Pro in this plugin and across every NoteMods plugin. Pick [$29 once for lifetime Pro](https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690565&frequency=one-time) (next tier $49, then $79) or [$9/mo monthly](https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690564&frequency=recurring) with cancel anytime flexibility.

| Plan | Price | Included |
| --- | --- | --- |
| Free | $0 | Core features with no account required |
| NoteMods Pro | $29 once (lifetime) or $9/mo monthly (cancel anytime) | All Pro features in this plugin and every NoteMods plugin |

Explore the [NoteMods starter vault](https://notemods.com/starter-vault/), browse [free NoteMods tools](https://notemods.com/tools/), or use the [quick install guide](https://notemods.com/install-now/) to get set up in minutes.

## Payment, account and network

The core features are free. Pro features need a GitHub Sponsors sponsorship of theluckystrike: $9 a month or more, or $29 once. A total payment of $29 meets the payment requirement for Pro without further payment. Sign-in and the checks below still apply. Your notes stay readable and editable with or without Pro.

[One payment turns on Pro in every NoteMods plugin](https://notemods.com/pro/).

GitHub handles the payment. Sponsor at https://notemods.com/pro/go?p=table-row-links&s=readme. You need no account for the free features. Pro needs the GitHub account that sponsors.

Until you select "Sign in with GitHub" in the settings, Table Row Links makes no network requests. Sign in uses the GitHub device flow. Table Row Links sends its public client ID and the scope `read:user` to `https://github.com/login/device/code` and shows you a code. While you enter the code at https://github.com/login/device, it asks `https://github.com/login/oauth/access_token` every few seconds to check the sign-in status. The scope permits profile reads only. GitHub needs this access to show the sponsorship tier. It grants no repository scope and no write access.

After sign in, Table Row Links sends one query to `https://api.github.com/graphql`. It checks if the signed-in account sponsors theluckystrike. It asks for the tier and the total payment to theluckystrike. The plugin reuses a successful check for 7 days. Failed checks can retry after 6 hours. Select Refresh to request an earlier check. It sends no note content, file names or other vault data, and it has no telemetry.

After a successful check, Pro can work offline for up to 14 days. Sign out or a negative sponsorship answer turns Pro off. The plugin stores the GitHub token through the secret storage API of Obsidian. It does not put the token in its saved settings or its local sponsorship data. The local storage of this device keeps your GitHub login, the tier and the time of the last check. Sign out clears the token. You can also revoke the access in your GitHub settings, under Applications.

## Support

Report a bug in this repository's issue tracker. Include the Obsidian version, editing or reading mode, and a small table that shows the problem. Remove private note text before you share it. The plugin uses the MIT license.

## 30-second workflow quickstart

1. Open a note with a Markdown table in Source mode and place your cursor on any data row below the header separator.
2. Run "Copy link to this table row" from the command palette or right-click menu to insert a `%%row:id%%` anchor and copy the Markdown link.
3. Paste that link into another note and click it to jump straight back to that exact row, or run "Jump to table row..." to filter marked rows.

## Free and Pro comparison

| Feature | Free | NoteMods Pro ($29 once lifetime or $9/mo monthly, cancel anytime) |
| --- | --- | --- |
| Core plugin workflow | Included | Included |
| Saved presets and Pro options | Limited | Included across all 278+ NoteMods plugins |
| Activation method | None needed | Instant GitHub sign-in with no license keys |
| Obsidian Starter Vaults | [35 free Starter Vaults](https://notemods.com/starter-vault/) | [35 free Starter Vaults](https://notemods.com/starter-vault/) |

- [Get lifetime Pro ($29 once)](https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690565&frequency=one-time)
- [Try monthly Pro ($9/mo, cancel anytime)](https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690564&frequency=recurring)
- [Try 60 free Obsidian browser tools](https://notemods.com/tools/)
- [Download 35 Obsidian Starter Vaults](https://notemods.com/starter-vault/)

## Need a custom Obsidian plugin for work

If your team wants a workflow built for your vault, check [custom Obsidian plugin development](https://notemods.com/custom/) with a $199 tweak, a $999 sprint, or a $9,999 same-day dedicated build. For ready-made plugins, [NoteMods Pro](https://notemods.com/pro/) unlocks every Pro feature for $9/mo monthly or $29 lifetime.
