# Updating your site: a plain-language guide

You can change any words on morrisajohnson.com from your web browser. You don't need to install anything. Each change takes about five minutes, and the site updates itself 3 to 5 minutes after you save.

## How every change works

1. Go to **github.com/mjohnson-source/Portfolio** and sign in.
2. Click through the folders to the file you want (the table below says which).
3. Click the **pencil icon** (Edit this file) at the top right of the file.
4. Change the words. Keep everything else on the line as it is: the field name before the colon, the quotation marks, and the dashes and spaces at the start of lines.
5. Click **Commit changes…**, write a few words about what you changed, leave **Commit directly to the main branch** selected, and click **Commit changes**.
6. Wait 3 to 5 minutes, then reload morrisajohnson.com.

**If something goes wrong, the live site does not break.** Netlify only publishes a change if the site builds. If it can't (usually a missing quotation mark), it keeps the last good version live and shows the failed attempt under **Deploys** in Netlify. Open the file again, fix the line, and commit again. You can also undo a change in GitHub: open the commit and choose **Revert**.

## Where things live

| To change… | Open this file |
|---|---|
| Your availability, location, the "Now" line, email, LinkedIn | `src/content/site.yaml` |
| The opening line, your story, the contact heading | `src/content/site.yaml` |
| A job: title, dates, description, résumé bullets | `src/content/roles/` (one file per employer) |
| The three headline results | `src/content/results.yaml` |
| The career list in "One thread: care, at every scale" | `src/content/circle.yaml` |
| "How I lead" | `src/content/principles.yaml` |
| Skills, credentials | `src/content/expertise.yaml`, `src/content/credentials.yaml` |
| Quotes from others | `src/content/endorsements.yaml` |
| Case studies | `src/content/work/` |
| Lead Learner Letters | `src/content/writing/` |
| Photos | `src/assets/photos/` |

The résumé page and the downloadable résumé PDF are rebuilt from the `roles` files and `site.yaml` every time, so you never edit the PDF itself.

## Common changes, step by step

### Change your availability or the "Now" line
In `site.yaml`, edit the words inside the quotation marks after `availability:` or `now:`. For example, once you've accepted a role, you might change `availability: "Available now"` to `availability: "Open to conversations"`.

### Add a new Lead Learner Letter
1. Open the `src/content/writing/` folder and click **Add file → Create new file**.
2. Name it with the year, month and a short title: `2027-01-your-title.md`.
3. Paste this at the top, then write the letter underneath:
   ```
   ---
   title: Your Title
   dek: One sentence on what the letter is about.
   date: 2027-01-05
   privacyChecked: true
   ---
   ```
4. Only set `privacyChecked: true` after you've checked the letter has no student or teacher names, and nothing from a school's internal documents. The site won't publish a letter without it.

### Add or update a job
Each employer is one file in `src/content/roles/`. To add one, open an existing file, copy its contents, then **Add file → Create new file** in the same folder and paste. Change the words, and set `order:` so it sits where you want it (1 is the most recent).

### Add a quote from someone
In `endorsements.yaml`, copy an existing block (from `- id:` down to `permission: true`), paste it at the end, give it a new `id`, and change the words. Only add a quote you have, word for word, with the person's permission.

### Swap a photo
In `src/assets/photos/`, click **Add file → Upload files** and upload the new photo **with exactly the same file name** as the one it replaces (for example `portrait-suit.jpg`). It takes that photo's place everywhere. For a new spot on the page, ask Claude.

## The rules the site follows

These come from your brief. Keep them when you edit, and Claude will hold to them too.

- **Only true things.** No figures, dates, titles or quotes that aren't on your record. No rounding a number up.
- **No phone number and no home address**, anywhere, including the résumé.
- **No student names**, in words or visible in photos. Photos of you with students are fine (you have permission); names are not.
- **No teacher names**, no internal school documents, and nothing that suggests a past employer endorses the site.
- **Foster care is mentioned once**, as the first line of your story (and on the résumé). Not elsewhere.
- **The Zeta chapter** calls the school "a South Bronx charter middle school". Its figures are checked automatically on every build; if one no longer matches, the build stops and the live site stays as it was.

## When to ask Claude instead

Use a Claude session on this repository for anything beyond changing words: a new section, a new photo spot, a layout change, a new case study, or a new background video. Tell it to read `CLAUDE.md` and `DECISIONS.md` first; together with `FACTS.md`, they hold everything it needs about the site and your choices.
