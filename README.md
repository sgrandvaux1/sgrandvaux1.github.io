# French in Focus: GCSE French tutoring website

A free static website for GCSE French tutoring (AQA 8652 and Pearson Edexcel 1FR1), hosted on GitHub Pages at **https://sgrandvaux1.github.io**.

## Pages

| File | Page |
|---|---|
| `index.html` | Home |
| `about.html` | About me |
| `listening.html`, `speaking.html`, `reading.html`, `writing.html` | One page per skill, each with an AQA vs Edexcel note |
| `exam-boards.html` | AQA vs Edexcel differences and topic mapping |
| `placement-test.html` | Placement test hub, with links to official AQA and Edexcel papers |
| `listening-test.html`, `reading-test.html`, `writing-test.html` | The three online placement tests |
| `assets/test-engine.js`, `assets/tests/*.js` | Draws, marks and emails the tests; one question file per test |
| `assets/audio/` | Listening recordings (see `placement-tests/recording-scripts.md`) |
| `contact.html` | Contact and booking |
| `assets/style.css`, `assets/nav.js`, `assets/*.jpg` | Shared look (navy and crimson, Playfair Display and Inter, based on the Lovable draft), mobile menu and photos |
| `placement-tests/recording-scripts.md` | Scripts and file names for the listening recordings |

## Going live (one-time)

1. On GitHub, open this repository, then **Settings → General → Danger Zone → Change visibility → Public**. GitHub Pages is free only for public repositories.
2. **Settings → Pages**: under *Build and deployment*, choose **Deploy from a branch**, branch **main**, folder **/ (root)**, and **Save**.
3. After a minute or two the site is at https://sgrandvaux1.github.io.

## Filling in the placeholders

Placeholders show on the site with a **yellow highlight**, so they are easy to spot. To edit a page, open the file on GitHub, click the pencil icon, change the text and click **Commit changes**. The site updates within a minute or two.

- Text placeholders look like `<span class="todo">[£XX per lesson]</span>`. Replace the whole thing with your text, for example `£35 per lesson`.
- Yellow boxes look like `<div class="todo-block"> ... </div>`. Replace the whole box.

## Placement tests

- Answers are emailed to steph.grandvaux@gmail.com through FormSubmit (free, no account). **The very first submission sends an activation email: click "Activate Form" in it**, then submit the test again. After that, every test arrives as an email with the auto-marked score, a suggested tier and the answers to mark by hand.
- FormSubmit's activation email also gives a random address string. To hide your email from the page source, replace the email in `FORM_ENDPOINT` at the top of `assets/test-engine.js` with that string.
- To change a question, edit the matching file in `assets/tests/`. Each question has a type, the question text, the options and the correct answer.
- Listening recordings go in `assets/audio/` with the file names in `placement-tests/recording-scripts.md`. Until a file is there, the test shows "Recording coming soon".
