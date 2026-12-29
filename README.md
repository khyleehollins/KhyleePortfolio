> **Note about this version:** every file sits in one flat folder (no `css`, `js`, `assets`, `img`, or `video` folders). Wherever the instructions below mention `assets/img/`, `assets/video/`, `css/style.css`, or `js/main.js`, just use the file name on its own, for example `style.css` or `lab-setup.jpg`.

# Khylee's portfolio website: how to publish and edit it

This is a plain website: one page (`index.html`), one style file, one tiny script, and your images. There is nothing to install and no coding tools required. You can do everything in your web browser.

---

## Part 1. Put it online with GitHub Pages (about 15 minutes)

1. **Make a GitHub account** at github.com if you don't have one. Pick a username you'd be happy to have on a resume, because it becomes part of your web address.
2. **Create a new repository.** Click the **+** in the top right, then **New repository**.
   - Name it `YOUR-USERNAME.github.io` (replace with your real username, all lowercase). Your site will then live at `https://YOUR-USERNAME.github.io`.
   - Set it to **Public**.
   - Check **Add a README file**, then click **Create repository**.
3. **Upload the files.** In your new repository click **Add file**, then **Upload files**.
   - Unzip the folder I gave you on your computer first.
   - Drag the **contents** of the folder into the browser: `index.html`, the `css` folder, the `js` folder, and the `assets` folder. Drag the folders themselves, not a zip file.
   - Scroll down and click **Commit changes**.
   - GitHub may ask you to replace the README. That's fine.
4. **Turn on Pages.** Go to **Settings**, then **Pages** (left sidebar). Under **Build and deployment**, set **Source** to **Deploy from a branch**. Set the branch to **main** and the folder to **/ (root)**, then click **Save**.
5. **Wait 1 to 3 minutes**, refresh the Pages settings screen, and your link will appear at the top. Open it. That's your site.

If you named the repository something else, such as `portfolio`, your link will be `https://YOUR-USERNAME.github.io/portfolio/`. That works too. All the file paths in this site are relative, so it doesn't matter.

---

## Part 2. How to edit things

**The basic edit loop on GitHub:**
1. Open your repository and click the file you want to change (for example `index.html`).
2. Click the **pencil icon** (Edit this file).
3. Make your change, then click **Commit changes** and **Commit changes** again.
4. Wait about a minute and refresh your website.

**Preview before you publish (optional but recommended):** on your computer, double-click `index.html` and it opens in your browser. Edit the files with any text editor (VS Code is free and good), save, and refresh the browser tab.

### Change text
Open `index.html` and use your browser's find (Ctrl+F or Cmd+F) to search for the words you want to change. Change only the words between the `>` and `<` symbols. Lines that start with `<!-- EDIT` are comments that point to the most common things to change.

### Swap the logo
Your logo is already in. The files are in the `assets` folder:
- `logo-mark.png`: the small KH mark in the top-left of the header
- `favicon.png`: the tiny icon in the browser tab
- `logo.png`: the full logo with your name, shown in the About section

To change the logo later, replace those files with new ones that have **the same names**. Keep `logo-mark.png` wide and short (about 2:1) so it fits the header, and keep `favicon.png` square.

### Change the colors
Open `css/style.css`. At the very top is a block called `:root`. Change the hex codes (the `#` followed by six characters). The colors now come from your logo: lavender, olive, blush pink, plus maroon for links and small accents.

| Name | What it controls |
|---|---|
| `--accent` | blush pink: the contact band, chart bars, bullets, callout bars |
| `--accent-text` | maroon: links, small headings, button hover (must stay dark enough to read on the light background) |
| `--lavender` | the block behind the photo at the top of the page |
| `--paper` | the page background (your logo's blue, `#B4B7D3`) |
| `--paper-2` | the lighter blue bands (Skills and About) |
| `--card` | the pale panels and cards |
| `--ink` | main text and thin lines |
| `--dark`, `--dark-text`, `--dark-accent` | the olive Leadership and planning section |

**Want a green page instead?** Change `--paper` to a soft sage such as `#BFCDB4`, `--paper-2` to `#D5DFCB`, and `--card` to `#F0F4EB`. Save, then look at the page to check the text still reads clearly.

Want more maroon? Set `--accent-text` to a brighter maroon such as `#8C1D40`, or set `--accent` to a maroon and the contact band becomes maroon (change `.contact { color: ... }` to white if you do). To check readability, search "WebAIM contrast checker" and test your text color against its background. Aim for a ratio of 4.5 or higher.

### Change the fonts
Headings (page titles, project names, and section titles) use **Times New Roman**. That is set by `--font-heading` at the top of `css/style.css`. To change it, replace the font names on that line. The small labels, buttons, and captions use Archivo and the body text uses Source Serif 4, both loaded from Google Fonts (the `<link>` near the top of `index.html`). Offline, your browser uses a fallback font and everything still works.

### Replace or add a photo
1. Resize the photo to about 1400 pixels wide and under 500 KB. Free tool: squoosh.app.
2. Put it in `assets/img/`. **File names are case-sensitive on GitHub**, so `Rover.JPG` and `rover.jpg` are different files. Use lowercase and dashes.
3. In `index.html`, find an existing `<figure>` block and copy it. Change three things: the `src` file name, the `alt` text (describe what's in the photo for people who can't see it), and the caption inside `<figcaption>`.

Example:
```html
<figure>
  <button class="zoom r43" type="button"><img src="assets/img/my-new-photo.jpg" alt="Describe the photo here." loading="lazy"></button>
  <figcaption>Your caption here.</figcaption>
</figure>
```
The class after `zoom` sets the shape: `r43` is 4:3 landscape, `r32` is 3:2, `r11` is square, `r34` is tall, `r21` is wide. Add `contain` (like `zoom r43 contain`) to show the whole image without cropping.

### Add the microscope photos to your research section
In `index.html`, search for `ADD: microscope photos`. Just below it is a ready-made block inside a comment (between `<!--` and `-->`). Put your photos in `assets/img/`, copy the block outside the comment, fix the file names, alt text, and captions, and delete the comment markers. The section looks complete without photos, so nothing shows until you add them.

### Add or replace a video
Videos are short MP4 files in `assets/video/`, each with a matching poster picture (a `.jpg` with the same name) that shows before it plays. Find a `<figure class="vid">` block in `index.html`, copy it, and change the two file names. For fast loading, keep clips under about 20 seconds and 3 MB each. A free way to shrink one is HandBrake (use the "Fast 720p30" preset). GitHub's upload page accepts files up to 25 MB.

### Add the Pitt NSBE logo
Save the logo as `assets/img/pitt-nsbe-logo.png`. Then in `index.html`, search for `ADD THE PITT NSBE LOGO` and delete the `<!--` and `-->` lines around the `<img>` line below it. The logo then shows at the top of the Pitt NSBE Chapter Website project.

### Add film photos
Save your photos in `assets/img/` (for example `film-1.jpg`). In `index.html`, search for `ADD PHOTOS FROM SET` in the Film and Photography section. Copy the example block out of the comment, change the file name, the alt text (a short description for screen readers), and the caption, and delete the comment markers. Add one `<figure>` per photo.

### Add a screenshot of pittnsbe.org
Take a screenshot of the site's home page, save it as `assets/img/pittnsbe-home.jpg` (about 1400 pixels wide), then in `index.html` search for `ADD A SCREENSHOT`. Move the `<figure>` block out of the comment by deleting the `<!--` and `-->` lines around it. Also, in the same section there is an `EDIT` comment: add a sentence or two about how you built the site.

### How the dropdowns work
The Projects and Experience sections use dropdowns (HTML `<details>` and `<summary>` tags). A dropdown is open when its opening tag says `<details ... open>` and closed when it doesn't. To change which ones start open, add or remove the word `open`.

### Add a new project
Each project is one big block that starts with `<details class="acc project" id="...">` and ends with `</details>`, inside the Projects section. Copy a whole block, paste it after the last project, and change:
- `id="..."` to a short unique name (lowercase, no spaces)
- the title, the one-line description, and the skill chips at the top
- the summary sentence and the title block (the small table)
- each inner dropdown (`<details class="sub">`): rename it, rewrite its text, or delete the ones you don't need

### Add a job or activity to Experience
In the Experience section, copy one `<details class="acc dark"> ... </details>` block. Paste it under "Current" or "Past", and edit the role, organization, dates, and bullets.

### Update your resume
Replace `assets/Khylee_Hollins-Greene_Resume.pdf` with the new file, using the exact same name. The Download buttons will pick it up.

---

## Part 3. Check these before you share the link

- **Flywheel images:** the two CAD images in the "flywheel I redesigned" box come from your first logbook. Make sure they show your revised flywheel, and move the story to the right project if it belongs on the second rover.
- **Research end date:** it says "May 2026 to Nov 2026." Change it to "to present" if you're still doing the research.
- **Teammates:** the rover photos, sketches, and circuit diagram include teammates' work and handwriting. Tell your team you're using them, and remove any you or they aren't comfortable sharing.
- **Magazine spread:** the credit line names the article's author. Keep it, or ask the author if you'd rather show only the layout.
- **Your contact info is public.** I left your phone number off on purpose. Only add it if you want strangers to have it. Your Pitt email may stop working after you graduate, so switch to a personal one before then (search `khh24@pitt.edu` to find every spot).
- **Photos of people:** don't post photos of other students without their OK.
- **The pittnsbe.org section:** I described the site from what is on it today (pages, calendar, newsletter, sponsorship, merch). Check that "Designed and built the site and its logo" is how you want to say it, and tell me if you built it with a team or someone else did parts. Ask your chapter's officers if they're comfortable with it being featured.
- **Facts:** every number on the site (459.8 lbf, 22 of 54, 24 board members, 60+ cookout, about 15 students tutored, 50+ students a week) came from your documents or from you. Re-read each one once and fix anything that has changed.

---

## Troubleshooting

- **The site shows a 404:** wait a few minutes after turning on Pages, and make sure `index.html` is at the top level of the repository, not inside another folder.
- **Pictures are missing:** the file name in `index.html` doesn't match the file in `assets/img/`. Check spelling and capital letters.
- **Changes don't show up:** hard refresh (Ctrl+Shift+R or Cmd+Shift+R), and wait a minute after committing.
- **Layout looks broken:** you may have deleted a `<` or `>` while editing. Undo your last change, or in GitHub open the file's **History** and restore the previous version.

## What's in the folder

```
index.html            the whole page
css/style.css         colors, fonts, layout (edit the :root block at the top)
js/main.js            footer year and the click-to-enlarge photo viewer
assets/logo*.png      your logo (mark, full logo, and browser icon)
assets/img/           all photos
assets/*.pdf          your resume
```

The fonts load from Google Fonts, so the site needs an internet connection to show its intended typefaces. Offline, your browser uses a fallback font and everything still works.
