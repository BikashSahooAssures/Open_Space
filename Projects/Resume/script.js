/* HTML rendering and native Word formatting use the same resumeData object.
   This is a regular browser script: no server, package manager, or build step. */
"use strict";

// A rich-text value is either a string or an array of strings/formatted pieces.
function getTextPieces(value) {
    if (value === undefined || value === null) return [];
    const pieces = Array.isArray(value) ? value : [value];
    return pieces.map(piece => typeof piece === "string" ? { text: piece } : piece);
}

function createElement(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
}

function appendFormattedText(element, value) {
    getTextPieces(value).forEach(piece => {
        let node = document.createTextNode(piece.text);
        if (piece.italics) {
            const emphasis = document.createElement("em");
            emphasis.append(node);
            node = emphasis;
        }
        if (piece.bold) {
            const strong = document.createElement("strong");
            strong.append(node);
            node = strong;
        }
        element.append(node);
    });
}

// Allow web/contact links only. Resume data never becomes HTML markup.
function safeLink(value) {
    try {
        const url = new URL(value);
        return ["http:", "https:", "mailto:", "tel:"].includes(url.protocol) ? url.href : "";
    } catch {
        return "";
    }
}

function getContacts() {
    const personal = resumeData.personal;
    return [
        { text: personal.phone, url: personal.phone ? "tel:" + personal.phone : "", plain: true },
        { text: personal.email, url: personal.email ? "mailto:" + personal.email : "", plain: true },
        { text: personal.location },
        personal.linkedin,
        personal.github
    ].filter(contact => contact && contact.text);
}

function renderHeader() {
    const header = createElement("header", "resume-header");
    header.append(createElement("h1", "", resumeData.personal.name));
    if (resumeData.personal.jobTitle) {
        header.append(createElement("p", "job-title", resumeData.personal.jobTitle));
    }
    const contacts = createElement("p", "contacts");
    getContacts().forEach((contact, index) => {
        if (index) contacts.append(createElement("span", "contact-separator", " | "));
        const url = safeLink(contact.url);
        const element = createElement(url ? "a" : "span", contact.plain ? "contact-plain" : "", contact.text);
        if (url) element.href = url;
        contacts.append(element);
    });
    header.append(contacts);
    return header;
}

function createSection(key) {
    const section = createElement("section", "section-" + key);
    section.setAttribute("aria-labelledby", key + "-heading");
    const heading = createElement("h2", "", resumeData.headings[key]);
    heading.id = key + "-heading";
    section.append(heading);
    return section;
}

function createEntry(className, entry) {
    return createElement("div", className + (entry.pageBreakBefore ? " page-break-before" : ""));
}

function createEntryHeading(title, details, className, location) {
    const paragraph = createElement("p", "entry-heading " + className);
    const left = createElement("span");
    left.append(createElement("strong", "entry-title", title));
    if (location) left.append(createElement("span", "entry-location", "   " + location + "  "));
    paragraph.append(left);
    if (details) paragraph.append(createElement("span", "entry-date", details));
    return paragraph;
}

function renderSummary(section) {
    const paragraph = createElement("p", "summary-text");
    appendFormattedText(paragraph, resumeData.summary);
    section.append(paragraph);
}

function renderSkills(section) {
    resumeData.skills.forEach(skill => {
        const paragraph = createElement("p", "skill-row");
        paragraph.append(createElement("strong", "", skill.category + ": "));
        paragraph.append(document.createTextNode(skill.items.join(" · ")));
        section.append(paragraph);
    });
}

function renderExperience(section) {
    resumeData.experience.forEach(job => {
        const entry = createEntry("experience-entry", job);
        entry.append(createEntryHeading(job.company, job.dates, "experience-heading", job.location));
        if (job.overview && job.overview.length) {
            const overview = createElement("p", "experience-overview");
            appendFormattedText(overview, job.overview);
            entry.append(overview);
        }
        if (job.bullets && job.bullets.length) {
            const list = createElement("ul", "experience-bullets");
            job.bullets.forEach(bullet => {
                const item = createElement("li");
                appendFormattedText(item, bullet);
                list.append(item);
            });
            entry.append(list);
        }
        section.append(entry);
    });
}

function renderProjects(section) {
    resumeData.projects.forEach(project => {
        const entry = createEntry("project-entry", project);
        entry.append(createEntryHeading(project.name, project.dates, "project-heading"));
        if (project.techStack && project.techStack.length) {
            const stack = createElement("p", "tech-stack");
            stack.append(createElement("strong", "", resumeData.headings.techStack));
            stack.append(document.createTextNode(project.techStack.join(" · ")));
            entry.append(stack);
        }
        const description = createElement("p", "project-description");
        appendFormattedText(description, project.description);
        entry.append(description);
        section.append(entry);
    });
}

function renderCertifications(section) {
    resumeData.certifications.forEach(certificate => {
        const paragraph = createElement("p", "certification");
        paragraph.append(createElement("span", "award-star", "★  "));
        paragraph.append(createElement("strong", "", certificate.title));
        appendFormattedText(paragraph, certificate.details);
        section.append(paragraph);
    });
}

function renderEducation(section) {
    resumeData.education.forEach(education => {
        const entry = createEntry("education-entry", education);
        entry.append(createEntryHeading(education.degree, education.details, "education-heading"));
        if (education.institution) entry.append(createElement("p", "institution", education.institution));
        section.append(entry);
    });
}

function getVisibleSections() {
    return resumeData.sectionOrder.filter(key => {
        const content = resumeData[key];
        return content && content.length > 0;
    });
}

function renderResume() {
    const container = document.getElementById("resume");
    container.replaceChildren(renderHeader());
    const renderers = {
        summary: renderSummary, skills: renderSkills, experience: renderExperience,
        projects: renderProjects, certifications: renderCertifications, education: renderEducation
    };
    getVisibleSections().forEach(key => {
        if (!renderers[key]) return;
        const section = createSection(key);
        renderers[key](section);
        container.append(section);
    });
    document.title = resumeData.personal.name + " — Resume";
    updatePrintPage();
}

/* Read the named CSS variables that have equivalent native Word settings.
   Word uses twips for distances (20 per point) and half-points for fonts. */
function readResumeStyles() {
    const css = getComputedStyle(document.documentElement);
    const value = name => css.getPropertyValue("--" + name).trim();
    const points = name => {
        const text = value(name);
        const number = parseFloat(text);
        if (!Number.isFinite(number)) throw new Error("Check --" + name + " in style.css.");
        if (text.endsWith("in")) return number * 72;
        if (text.endsWith("mm")) return number * 72 / 25.4;
        if (text.endsWith("cm")) return number * 72 / 2.54;
        if (text.endsWith("px")) return number * 0.75;
        return number; // The documented default unit is pt.
    };
    return {
        value,
        twips: name => Math.round(points(name) * 20),
        halfPoints: name => Math.round(points(name) * 2),
        color: name => value(name).replace("#", ""),
        font: value("font-family").split(",")[0].replace(/["']/g, "").trim()
    };
}

function updatePrintPage() {
    const styles = readResumeStyles();
    let rule = document.getElementById("print-page-settings");
    if (!rule) {
        rule = createElement("style");
        rule.id = "print-page-settings";
        document.head.append(rule);
    }
    rule.textContent = "@page { size: " + styles.value("page-width") + " " + styles.value("page-height") +
        "; margin: " + ["top", "right", "bottom", "left"].map(side => styles.value("page-margin-" + side)).join(" ") + "; }";
}

/* ===== Editable Word document =====
   Explicit native paragraphs/runs/lists keep every word editable in Word.
   These functions mirror the HTML layout because CSS is not a DOCX format. */
function buildWordDocument() {
    const word = window.docx;
    if (!word) throw new Error("The Word library is missing. Restore assets/docx-9.14.0.umd.js, then refresh.");
    const styles = readResumeStyles();
    const bodySize = styles.halfPoints("font-size");
    const textColor = styles.color("text-color");
    const mutedColor = styles.color("muted-color");
    const headingColor = styles.color("heading-color");
    const usableWidth = styles.twips("page-width") - styles.twips("page-margin-left") - styles.twips("page-margin-right");

    function textRuns(value, options = {}) {
        return getTextPieces(value).map(piece => new word.TextRun({
            text: piece.text, font: styles.font, size: bodySize, color: textColor,
            ...options, bold: piece.bold === undefined ? options.bold : piece.bold,
            italics: piece.italics === undefined ? options.italics : piece.italics
        }));
    }

    function paragraph(value, options = {}, runOptions = {}) {
        return new word.Paragraph({
            children: textRuns(value, runOptions),
            spacing: { before: 0, after: 0, line: 240, lineRule: word.LineRuleType.AUTO },
            ...options
        });
    }

    function spacing(before, after) {
        return { before: before ? styles.twips(before) : 0, after: after ? styles.twips(after) : 0, line: 240, lineRule: word.LineRuleType.AUTO };
    }

    function sectionHeading(key) {
        return paragraph(resumeData.headings[key], {
            spacing: spacing("section-spacing", "heading-after"), keepNext: true,
            border: { bottom: { style: word.BorderStyle.SINGLE, color: styles.color("border-color"),
                size: Math.round(styles.twips("border-width") / 2.5), space: styles.twips("border-gap") / 20 } }
        }, { bold: true, size: styles.halfPoints("heading-size"), color: headingColor });
    }

    function entryHeading(title, details, before, after, entry, titleSize = "entry-title-size", location = "") {
        const children = textRuns(title, { bold: true, size: styles.halfPoints(titleSize) });
        if (location) children.push(...textRuns("   " + location + "  ", { color: mutedColor }));
        if (details) children.push(...textRuns("\t" + details, { color: mutedColor }));
        return new word.Paragraph({ children, tabStops: [{ type: word.TabStopType.RIGHT, position: usableWidth }],
            spacing: spacing(before, after), keepNext: true, pageBreakBefore: Boolean(entry.pageBreakBefore) });
    }

    const children = [
        paragraph(resumeData.personal.name, { alignment: word.AlignmentType.CENTER, spacing: spacing(null, "name-after") },
            { bold: true, color: headingColor, size: styles.halfPoints("name-size") })
    ];
    if (resumeData.personal.jobTitle) children.push(paragraph(resumeData.personal.jobTitle,
        { alignment: word.AlignmentType.CENTER, spacing: spacing(null, "subtitle-after") },
        { bold: true, color: mutedColor, size: styles.halfPoints("subtitle-size") }));

    const contactRuns = [];
    getContacts().forEach((contact, index) => {
        if (index) contactRuns.push(...textRuns(" | ", { color: mutedColor }));
        const url = safeLink(contact.url);
        const runs = textRuns(contact.text, url && !contact.plain ? {
            color: styles.color("link-color"), underline: { type: word.UnderlineType.SINGLE }
        } : {});
        if (url) contactRuns.push(new word.ExternalHyperlink({ link: url, children: runs }));
        else contactRuns.push(...runs);
    });
    children.push(new word.Paragraph({ children: contactRuns, alignment: word.AlignmentType.CENTER,
        spacing: spacing(null, "contact-after") }));

    getVisibleSections().forEach(key => {
        children.push(sectionHeading(key));
        switch (key) {
            case "summary":
                children.push(paragraph(resumeData.summary, { spacing: spacing(null, "summary-after") }));
                break;
            case "skills":
                resumeData.skills.forEach(skill => children.push(paragraph([
                    { text: skill.category + ": ", bold: true }, skill.items.join(" · ")
                ], { spacing: spacing("skill-spacing", "skill-spacing") })));
                break;
            case "experience":
                resumeData.experience.forEach(job => {
                    children.push(entryHeading(job.company, job.dates, "company-before", "company-after", job, "entry-title-size", job.location));
                    if (job.overview && job.overview.length) children.push(paragraph(job.overview,
                        { spacing: spacing(null, "overview-after"), keepNext: Boolean(job.bullets && job.bullets.length) }));
                    (job.bullets || []).forEach(bullet => children.push(paragraph(bullet, {
                        numbering: { reference: "resume-bullets", level: 0 },
                        spacing: spacing("bullet-spacing", "bullet-spacing"), keepLines: true
                    })));
                });
                break;
            case "projects":
                resumeData.projects.forEach(project => {
                    children.push(entryHeading(project.name, project.dates, "project-before", "project-after", project));
                    if (project.techStack && project.techStack.length) {
                        children.push(new word.Paragraph({ children: [
                            ...textRuns(resumeData.headings.techStack, { bold: true, color: headingColor, size: styles.halfPoints("tech-stack-size") }),
                            ...textRuns(project.techStack.join(" · "), { size: styles.halfPoints("tech-stack-size") })
                        ], spacing: spacing(null, "tech-stack-after"), keepNext: true }));
                    }
                    children.push(paragraph(project.description, { spacing: spacing(null, "project-description-after"), keepLines: true }));
                });
                break;
            case "certifications":
                resumeData.certifications.forEach(certificate => children.push(new word.Paragraph({ children: [
                    ...textRuns("★  ", { color: styles.color("award-color"), bold: true }),
                    ...textRuns(certificate.title, { bold: true }), ...textRuns(certificate.details)
                ], spacing: spacing("skill-spacing", "skill-spacing"), keepLines: true })));
                break;
            case "education":
                resumeData.education.forEach(education => {
                    children.push(entryHeading(education.degree, education.details, "education-before", null, education, "education-title-size"));
                    if (education.institution) children.push(paragraph(education.institution, {}, { color: mutedColor, italics: true }));
                });
                break;
        }
    });

    return new word.Document({
        creator: resumeData.personal.name,
        title: resumeData.personal.name + " — Resume",
        styles: { default: { document: {
            run: { font: styles.font, size: bodySize, color: textColor },
            paragraph: { spacing: { before: 0, after: 0, line: 240, lineRule: word.LineRuleType.AUTO } }
        } } },
        numbering: { config: [{ reference: "resume-bullets", levels: [{
            level: 0, format: word.LevelFormat.BULLET, text: "•", alignment: word.AlignmentType.LEFT,
            style: { paragraph: { indent: { left: styles.twips("bullet-indent"), hanging: styles.twips("bullet-hanging") } },
                run: { font: styles.value("bullet-font-family").replace(/["']/g, ""), size: styles.halfPoints("bullet-font-size") } }
        }] }] },
        sections: [{ properties: { page: {
            size: { width: styles.twips("page-width"), height: styles.twips("page-height") },
            margin: { top: styles.twips("page-margin-top"), right: styles.twips("page-margin-right"),
                bottom: styles.twips("page-margin-bottom"), left: styles.twips("page-margin-left"),
                header: 708, footer: 708, gutter: 0 }
        } }, children }]
    });
}

function getDownloadFilename() {
    const name = resumeData.personal.name.trim().replace(/[^\p{L}\p{N}]+/gu, "_").replace(/^_+|_+$/g, "");
    return (name || "Resume") + "_Resume.docx";
}

async function downloadWordResume() {
    const button = document.getElementById("download-word");
    const status = document.getElementById("status");
    button.disabled = true;
    status.textContent = "Preparing your editable Word document…";
    try {
        const blob = await window.docx.Packer.toBlob(buildWordDocument());
        const url = URL.createObjectURL(blob);
        const link = createElement("a");
        link.href = url;
        link.download = getDownloadFilename();
        document.body.append(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(url), 60000);
        status.textContent = "Word document downloaded. Find it in your browser’s Downloads folder.";
    } catch (error) {
        console.error(error);
        status.textContent = "Word export failed: " + error.message;
    } finally {
        button.disabled = false;
    }
}

document.getElementById("print-resume").addEventListener("click", () => {
    updatePrintPage();
    window.print();
});
document.getElementById("download-word").addEventListener("click", downloadWordResume);

try {
    if (typeof resumeData === "undefined") throw new Error("Check resume-data.js for a missing comma or quotation mark.");
    renderResume();
    document.getElementById("download-word").disabled = !window.docx;
    document.getElementById("status").textContent = window.docx
        ? "Edit resume-data.js, save, then refresh this page."
        : "Resume loaded. Restore the local library in assets to enable Word downloads.";
} catch (error) {
    console.error(error);
    document.getElementById("status").textContent = "Unable to load resume: " + error.message;
}
