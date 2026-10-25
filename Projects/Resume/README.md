# Your editable resume project

Open `index.html` in a browser to view the resume. Edit the content in `resume-data.js`, save the file, and refresh the browser. Click **Download Word Resume** to create an editable Microsoft Word document from that same content.

This project uses plain HTML, CSS, and JavaScript. There is no installation, account, server, build command, or internet connection required. Keep the files and the `assets` folder together.

## Files and responsibilities

| File | What it does |
| --- | --- |
| `index.html` | Loads the files and provides the resume container and buttons. |
| `resume-data.js` | Contains all resume wording, contact details, dates, and section order. Edit this file for content changes. |
| `style.css` | Controls the page layout, fonts, colors, and spacing. Edit this file for formatting changes. |
| `script.js` | Displays the data, prepares printing, and creates the Word document. |
| `assets/docx-9.14.0.umd.js` | The bundled DOCX library used by the Word download button. |
| `assets/docx-LICENSE.txt` | The library's MIT license. |

The bundled library comes from the [docx project](https://github.com/dolanmiu/docx). Its [pinned browser bundle](https://cdn.jsdelivr.net/npm/docx@9.14.0/dist/index.umd.cjs) is saved locally as `assets/docx-9.14.0.umd.js`, with its MIT license beside it. It creates a genuine Office Open XML `.docx` file containing editable paragraphs, text, hyperlinks, and list items.

## Open the project

1. Extract the complete project if it arrived as a ZIP file.
2. Open the `Resume` folder in VS Code using **File > Open Folder**.
3. Double-click `index.html` in File Explorer, or choose **Open with** and select a modern browser such as Microsoft Edge, Chrome, or Firefox.
4. Keep the browser open while you edit the files in VS Code.

The preview keeps the original Letter page shape on a large screen. On a narrow screen, its width adapts so that you can read the content. Printing and Word export still use the configured paper dimensions.

## Change personal details

Find the `personal` object near the top of `resume-data.js`. Change the text between the quotation marks:

```javascript
personal: {
    name: "BIKASH CHANDRA SAHOO",
    jobTitle: "QA Engineer  |  Automation Test Engineer  |  Software Test Engineer",
    phone: "+91-8249073673",
    email: "bikashsahoo.qa@gmail.com",
    location: "Delhi, India",
    linkedin: {
        text: "linkedin.com/in/bikash-sahoo ",
        url: "http://www.linkedin.com/in/bikash-sahoo-57b0b6213"
    }
},
```

The LinkedIn display text and destination are different in the original document. Both are deliberately preserved. Change `text` to change what readers see; change `url` to change the link destination. Email and phone links are made from the corresponding personal fields.

Save with **Ctrl+S**, return to the browser, and refresh with **Ctrl+R**. The Word filename also uses your current `name`, replacing spaces with underscores.

## Change the summary or other formatted text

Text with selective bold formatting is stored as an array. Plain strings are ordinary text; an object applies formatting to a particular piece:

```javascript
summary: [
    "Results-driven ",
    { text: "QA Engineer with 2 years of experience", bold: true },
    " in end-to-end quality assurance for enterprise web applications."
],
```

Keep the spaces at the ends or beginnings of pieces so that adjacent words do not run together. You can use `{ text: "Your text", italics: true }` for italics, or both `bold: true` and `italics: true`. These properties work in the preview and Word document.

A simple paragraph can also be a plain string:

```javascript
summary: "Your own verified summary goes here.",
```

Use the same approach for job overviews, job bullets, project descriptions, and certification details. Enter text directly; do not put HTML such as `<strong>` inside the data.

## Add a skill

Find the relevant category in `skills`. Add another quoted item to its `items` array, separated by a comma. For example, the current Processes category is:

```javascript
{
    category: "Processes",
    items: ["Agile", "Scrum", "SDLC", "STLC", "Defect Life Cycle"]
}
```

Add your verified new skill after the last item. To add an entire category, copy one complete category object inside the `skills` array and change its `category` and `items`. The centered dots between skills are added automatically.

## Add or remove work experience

Each object inside the `experience` array represents one company. Copy the whole existing object, including its `overview` and `bullets`, and paste it after the existing object. Put a comma between the two objects.

The following shows the fields for a new entry. Replace these instructional values with your actual information:

```javascript
{
    company: "Your employer",
    location: "Your work location",
    dates: "Your employment dates",
    overview: "Your role overview.",
    bullets: [
        "Your first responsibility.",
        ["A responsibility with ", { text: "a bold phrase", bold: true }, "."]
    ]
}
```

Dates remain exactly what you enter; the project does not calculate experience or update employment dates automatically. To remove a company, delete that complete object and fix any remaining comma between objects. To remove just a responsibility, delete its item from `bullets`.

## Update projects

Each object in `projects` contains `name`, `dates`, `techStack`, and `description`. Edit the description's strings and formatted pieces without changing the surrounding brackets. Add or remove tools in `techStack` just as you would add or remove skills.

To add another project, copy a complete project object and separate it from the previous object with a comma. Descriptions wrap naturally; the dates align to the right when there is room. Very long headings can wrap to another line.

## Update education, certifications, and section order

- Add or edit objects in `education` to change the degree, graduation details, and institution.
- Add or edit objects in `certifications` to change awards and courses. Their star markers are added automatically.
- Change visible section labels in `headings`.
- Change `sectionOrder` only if you want to change the order of the supported sections.

To hide an optional section, leave its array empty. For example:

```javascript
certifications: [],
```

Use `summary: ""` to hide the summary. An empty section is omitted from the preview and Word export. You do not need to remove its heading or change another file.

## Change fonts and spacing

The `:root` block at the beginning of `style.css` contains the main settings:

```css
--font-family: "Calibri", "Carlito", Arial, sans-serif;
--font-size: 8.5pt;
--name-size: 15pt;
--heading-size: 9.5pt;
--section-spacing: 6.5pt;
--page-width: 8.5in;
--page-height: 11in;
--page-margin-top: 0.5in;
```

Change one value, save, and refresh to see the result. `pt` means points; there are 72 points in an inch. Keep the units when changing a value. Use inches for paper dimensions and margins, and points for font sizes and paragraph spacing. Colors use six-digit hexadecimal values such as `#1a3a5c`.

The export code explicitly reads the named font-size, color, paper, margin, indentation, and paragraph-spacing variables and maps them into Word settings. Word uses the **first** font listed in `--font-family` for the text; install that font on the computer opening the Word file. The separate `--bullet-font-family` and `--bullet-font-size` settings reproduce the original document's inherited Times New Roman 10 pt bullet markers. Browser fallback fonts do not get embedded in the document.

The browser's `--line-height` controls CSS line boxes. Word paragraphs use native automatic single spacing to reproduce the original document. These two layout systems measure lines differently, so a matching numerical line-height is not a guarantee of identical pagination. Changes to arbitrary CSS rules, screen backgrounds, button styles, or browser layout properties do not automatically change Word formatting; those require corresponding changes in `script.js`.

The supplied source is one Letter portrait page with half-inch margins, Calibri body text at 8.5 pt, 9.5 pt section headings, and a 15 pt name. Its section sequence, borders, dates, bullets, and emphasis are preserved in the project data and formatting. Font substitution and differences between browser and Word rendering can change wrapping. Pixel-perfect equivalence is not claimed.

## Download the editable Word resume

1. Save your edits and refresh the browser.
2. Check that the preview contains the updated information.
3. Click **Download Word Resume**.
4. Open the downloaded `.docx` file in Microsoft Word or a compatible viewer.
5. Check page count, the last education line, wrapping, and date alignment before sending it.

The initial filename is `BIKASH_CHANDRA_SAHOO_Resume.docx`. Your browser may ask where to save it or place it directly in Downloads. Repeated downloads may gain a number in their filenames.

The document contains editable text and native Word formatting. It is not a screenshot and is not an HTML file with a changed extension. The preview and download both read `resumeData`. If you later edit the downloaded file in Word, those edits do not flow back into the project; update `resume-data.js` to keep future exports consistent.

## Print or save a PDF

Click **Print / Save as PDF** to open the browser's print dialog. Choose Letter paper, portrait orientation, and 100% scale. Turn off the browser's headers and footers so that the date, webpage title, and URL are not added. Let the page's CSS provide the half-inch margins rather than adding extra custom margins. The buttons and help text are hidden in printed output.

The initial content is intended to fit the original one-page layout. Adding enough text will create more pages. Review print preview and Word separately after substantial edits; do not shrink text until it becomes hard to read. If a particular new experience, project, or education entry should start on a new page, add `pageBreakBefore: true` to its object. Remove that property or set it to `false` to restore normal flow.

## Validation performed for this version

The original document and the final browser-generated Word download were opened in Microsoft Word. Both contain one Letter page with half-inch margins. All 36 resume paragraphs retained their original text, order, and measured vertical positions, including the final college line. Rendered page previews were visually compared. The exported file contains native text with no inline images or document protection; a temporary text insertion in Word succeeded and was discarded without saving.

Browser checks covered displaying the original sections, changing the name, adding skills and work experience, hiding an empty optional section, long text, a narrow screen, offline loading, the Word download, and one-page printing. The browser preview closely follows the original; small differences in browser text measurement remain possible. Check the page count again after your own edits or when using a different font or document viewer.

## Troubleshooting

| Problem | What to check |
| --- | --- |
| The page is blank or shows “Unable to load resume.” | Check the last change in `resume-data.js` for missing quotation marks, commas, or brackets. VS Code usually underlines the error. Open the browser's Developer Tools Console for details. |
| My saved edits do not appear. | Save the correct file and refresh the matching `index.html` tab. Try Ctrl+F5 if the browser uses an older copy. |
| A quotation mark breaks the script. | Escape a double quotation mark inside a double-quoted string as `\"`, or use single quotes around that string. Save files as UTF-8 so that stars and punctuation remain correct. |
| Words run together near bold text. | Restore a space inside one of the adjacent text pieces. |
| The Word download button stays disabled. | Keep `assets/docx-9.14.0.umd.js` in its original location, enable JavaScript, and refresh. No CDN connection is needed. |
| Download fails. | Read the status message above the resume and check the Console. Confirm that the browser allows downloads and that all project files were extracted. |
| The font or page count differs in Word. | Confirm that Calibri, or your chosen first font, is installed. Check paper dimensions and margins, and inspect any newly added text. Different viewers can substitute fonts. |
| A heading or date wraps. | Check the length of the edited heading. Wrapping is allowed to prevent overlapping content. Preview again at desktop width and inspect the exported document. |
| Print preview shows two pages. | Select Letter, 100% scale, and disable browser headers/footers. Check whether added text exceeds the original page. Avoid adding custom margins on top of the CSS margins. |

After each substantial edit, check that every intended section appears, hyperlinks point to the right destinations, bullets are visible, and the last line is present in both print preview and the downloaded Word document.
