"""Generate a public DOCX summary from the same data used by the website.

Uses Python's standard library only. Never copies the original private resume.
Run from any directory: python scripts/generate_resume.py
"""
import json
from pathlib import Path
from xml.sax.saxutils import escape
from zipfile import ZipFile, ZIP_DEFLATED

ROOT = Path(__file__).resolve().parents[1]
profile = json.loads((ROOT / "frontend/src/data/portfolio.json").read_text(encoding="utf-8"))
paragraphs = []


def paragraph(text, bold=False, size=22):
    properties = f'<w:rPr><w:sz w:val="{size}"/>' + ("<w:b/>" if bold else "") + "</w:rPr>"
    paragraphs.append(f'<w:p><w:pPr><w:spacing w:after="120"/></w:pPr><w:r>{properties}<w:t xml:space="preserve">{escape(text)}</w:t></w:r></w:p>')


def heading(text):
    paragraph(text.upper(), True, 24)


paragraph(profile["name"], True, 36)
paragraph(profile["role"] + " | " + profile["location"])
contact = profile["contact"]
for value in [contact["email"], contact["linkedin"], contact["github"]]:
    if value:
        paragraph(value, size=20)
for phone in contact["phoneNumbers"]:
    paragraph(f'{phone["label"]}: {phone["number"]}', size=20)
heading("Professional summary")
paragraph(f'{profile["experience"]} of end-to-end QA experience. {profile["about"]} {profile["approach"]}')
heading("Technical skills")
for skill in profile["skills"]:
    paragraph(skill["title"] + ": " + ", ".join(skill["items"]))
paragraph("Working knowledge: " + ", ".join(profile["workingKnowledge"]))
paragraph("Currently learning: " + ", ".join(profile["learning"]))
heading("Professional experience")
for item in profile["experienceItems"]:
    paragraph(f'{item["title"]} | {item["company"]} | {item["dates"]}', True)
    for point in item["highlights"] + item["details"]:
        paragraph("• " + point)
heading("Selected projects")
for project in profile["projects"]:
    paragraph(project["title"] + " | " + project["dates"], True)
    paragraph(project["contribution"])
    paragraph(project["verification"])
    paragraph(project["outcome"])
heading("Education")
education = profile["education"]
paragraph(f'{education["degree"]} | {education["institution"]}, {education["location"]} | {education["year"]} | {education["grade"]}')
heading("Training and recognition")
paragraph(f'{profile["training"]["title"]} | {profile["training"]["institution"]}')
paragraph(f'{profile["award"]["title"]} | {profile["award"]["issuer"]} | {profile["award"]["year"]}')
paragraph(profile["award"]["description"])
paragraph("Public portfolio summary. Employer project names are generalized.", size=18)

document = ('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
            '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>'
            + "".join(paragraphs) +
            '<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1000" w:right="1100" w:bottom="1000" w:left="1100"/></w:sectPr></w:body></w:document>')
target = ROOT / "frontend/public/resume/Bikash_Chandra_Sahoo_Resume.docx"
target.parent.mkdir(parents=True, exist_ok=True)
with ZipFile(target, "w", ZIP_DEFLATED) as archive:
    archive.writestr("[Content_Types].xml", '<?xml version="1.0"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>')
    archive.writestr("_rels/.rels", '<?xml version="1.0"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>')
    archive.writestr("word/document.xml", document)
print(f"Generated public resume: {target}")
