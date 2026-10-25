. 'D:\Code\Python\.resume-qa\cdp.ps1'
Open-Cdp
try {
    Invoke-Cdp 'Emulation.setDeviceMetricsOverride' @{width=1000;height=1300;deviceScaleFactor=1;mobile=$false} | Out-Null
    Invoke-Cdp 'Network.enable' | Out-Null
    Invoke-Cdp 'Network.emulateNetworkConditions' @{offline=$true;latency=0;downloadThroughput=-1;uploadThroughput=-1} | Out-Null
    Invoke-Cdp 'Page.reload' @{ignoreCache=$true} | Out-Null
    Start-Sleep -Milliseconds 600
    $baseline = Get-BrowserValue @'
(() => {
    const main = document.querySelector('main');
    const selector = 'h1,.job-title,.contacts,h2,.summary-text,.skill-row,.experience-heading,.experience-overview,.experience-bullets li,.project-heading,.tech-stack,.project-description,.certification,.education-heading,.institution';
    return {
        status: document.querySelector('#status').textContent,
        paragraphs: [...main.querySelectorAll(selector)].map(e => e.classList.contains('entry-heading')
            ? e.children[0].textContent + '\t' + (e.children[1]?.textContent || '') : e.textContent),
        headings: [...main.querySelectorAll('h2')].map(e => e.textContent),
        overflow: main.scrollWidth > main.clientWidth,
        library: !!window.docx
    };
})()
'@
    $baseline | ConvertTo-Json -Depth 8 | Set-Content -LiteralPath 'D:\Code\Python\.resume-qa\browser-baseline.json' -Encoding UTF8
    $checks = Get-BrowserValue @'
(async () => {
    const snapshot = JSON.stringify(resumeData);
    const results = {};
    try {
        resumeData.personal.name = 'QA EDIT CHECK <img src=x onerror=alert(1)>';
        resumeData.skills[0].items.push('QA Skill Check');
        const job = JSON.parse(JSON.stringify(resumeData.experience[0]));
        job.company = 'QA Added Company';
        job.pageBreakBefore = true;
        job.bullets = ['QA Long Responsibility '.repeat(100)];
        resumeData.experience.push(job);
        resumeData.projects[0].description.push(' QA Updated Project Check.');
        resumeData.certifications = [];
        renderResume();
        results.nameChanged = document.querySelector('h1').textContent === resumeData.personal.name;
        results.safeText = !document.querySelector('main img');
        results.skillAdded = document.querySelector('.section-skills').textContent.includes('QA Skill Check');
        results.jobAdded = document.querySelectorAll('.experience-entry').length === 2;
        results.projectUpdated = document.querySelector('.section-projects').textContent.includes('QA Updated Project Check.');
        results.optionalRemoved = !document.querySelector('.section-certifications');
        results.pageBreakClass = !!document.querySelector('.experience-entry.page-break-before');
        const entries = [...document.querySelectorAll('main h2, .entry-heading, .experience-overview, .experience-bullets li, .tech-stack, .project-description, .institution')];
        results.noOverlap = entries.every((element, index) => !index || element.getBoundingClientRect().top >= entries[index - 1].getBoundingClientRect().bottom - 0.5);
        results.noHorizontalOverflow = document.querySelector('main').scrollWidth <= document.querySelector('main').clientWidth;
        const blob = await docx.Packer.toBlob(buildWordDocument());
        results.exportBase64 = await new Promise(resolve => { const reader = new FileReader(); reader.onload = () => resolve(reader.result.split(',')[1]); reader.readAsDataURL(blob); });
    } finally {
        Object.assign(resumeData, JSON.parse(snapshot));
        renderResume();
    }
    return results;
})()
'@
    [IO.File]::WriteAllBytes('D:\Code\Python\.resume-qa\edited-export.docx', [Convert]::FromBase64String($checks.exportBase64))
    $checks.PSObject.Properties.Remove('exportBase64')
    $checks | ConvertTo-Json | Set-Content -LiteralPath 'D:\Code\Python\.resume-qa\edit-checks.json' -Encoding UTF8
    $checks | ConvertTo-Json
    Invoke-Cdp 'Emulation.setEmulatedMedia' @{media='print'} | Out-Null
    Get-BrowserValue 'JSON.stringify({controlsHidden:getComputedStyle(document.querySelector(".toolbar")).display==="none",paper:document.querySelector("#print-page-settings").textContent})'
    $pdf = Invoke-Cdp 'Page.printToPDF' @{preferCSSPageSize=$true;printBackground=$true;displayHeaderFooter=$false}
    [IO.File]::WriteAllBytes('D:\Code\Python\.resume-qa\browser-print.pdf', [Convert]::FromBase64String($pdf.data))
    Invoke-Cdp 'Emulation.setEmulatedMedia' @{media='screen'} | Out-Null
    $rect = Get-BrowserValue '(()=>{const r=document.querySelector("main").getBoundingClientRect();return {x:r.x,y:r.y,width:r.width,height:r.height,scale:1}})()'
    $shot = Invoke-Cdp 'Page.captureScreenshot' @{format='png';captureBeyondViewport=$true;clip=$rect}
    [IO.File]::WriteAllBytes('D:\Code\Python\.resume-qa\html-final.png', [Convert]::FromBase64String($shot.data))
    Invoke-Cdp 'Emulation.setDeviceMetricsOverride' @{width=390;height=844;deviceScaleFactor=1;mobile=$true} | Out-Null
    Get-BrowserValue 'JSON.stringify({mobileNoOverflow:document.documentElement.scrollWidth<=390,sections:document.querySelectorAll("main h2").length})'
} finally { Close-Cdp }
