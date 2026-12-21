# French in Focus: GCSE French tutoring website

A free static website for GCSE French tutoring (AQA 8652 and Pearson Edexcel 1FR1), hosted on GitHub Pages at **https://sgrandvaux1.github.io**.

## Pages

| File | Page |
|---|---|
| `index.html` | Home |
| `about.html` | About me |
| `listening.html`, `speaking.html`, `reading.html`, `writing.html` | One page per skill, each with an AQA vs Edexcel note |
| `exam-boards.html` | AQA vs Edexcel differences and topic mapping |
| `placement-test.html` | Placement tests (Google Forms embeds) |
| `contact.html` | Contact and booking |
| `assets/style.css`, `assets/nav.js`, `assets/*.jpg` | Shared look (navy and crimson, Playfair Display and Inter, based on the Lovable draft), mobile menu and photos |
| `placement-tests/placement-test-questions.md` | Draft questions for the Google Forms and the speaking call |

## Going live (one-time)

1. On GitHub, open this repository, then **Settings → General → Danger Zone → Change visibility → Public**. GitHub Pages is free only for public repositories.
2. **Settings → Pages**: under *Build and deployment*, choose **Deploy from a branch**, branch **main**, folder **/ (root)**, and **Save**.
3. After a minute or two the site is at https://sgrandvaux1.github.io.

## Filling in the placeholders

Placeholders show on the site with a **yellow highlight**, so they are easy to spot. To edit a page, open the file on GitHub, click the pencil icon, change the text and click **Commit changes**. The site updates within a minute or two.

- Text placeholders look like `<span class="todo">[£XX per lesson]</span>`. Replace the whole thing with your text, for example `£35 per lesson`.
- Yellow boxes look like `<div class="todo-block"> ... </div>`. Replace the whole box.

Still to fill in:

- `index.html`: lesson format, length and price ("At a glance" table)
- `about.html`: your bio, and optional testimonials
- `contact.html`: email, phone, lesson format, availability, price; optional enquiry form
- `placement-test.html`: the three Google Forms embeds

## Embedding a Google Form

1. In the form, click **Send**, then the **<>** tab, and copy the address inside `src="..."`.
2. In `placement-test.html`, find the line starting `<!-- <div class="embed">` for that test.
3. Replace `PASTE_..._FORM_URL_HERE` with the copied address, and remove the `<!--` at the start and `-->` at the end of that line.
4. Delete the yellow `todo-block` box just above it.
