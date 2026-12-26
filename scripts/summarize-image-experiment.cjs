const fs = require('node:fs');
const path = require('node:path');

// Usage: node scripts/summarize-image-experiment.cjs report.json [...report.json]
const rows = [];
function visit(suite, report, source) {
  for (const spec of suite.specs || []) for (const test of spec.tests) for (const result of test.results) {
    const attachment = result.attachments.find(item => item.name === 'image-diagnostics');
    if (!attachment?.body) throw new Error(`Missing image diagnostics in ${source}`);
    const diagnostics = JSON.parse(Buffer.from(attachment.body, 'base64').toString());
    const image = diagnostics.images?.find(item => item.alt === 'Combination Pliers');
    rows.push({
      source: path.basename(source), startedAt: result.startTime,
      playwright: report.config.version, project: test.projectName,
      browser: diagnostics.browser, attempt: rows.filter(row => row.source === path.basename(source)).length + 1,
      status: result.status, image: image ?? null,
      imageResponses: diagnostics.responses.filter(item => item.url === image?.src),
      requestFailures: diagnostics.failures,
      errors: diagnostics.errors.map(message => message.replace(/\u001b\[[0-9;]*m/g, '')),
    });
  }
  for (const child of suite.suites || []) visit(child, report, source);
}
for (const source of process.argv.slice(2)) {
  const report = JSON.parse(fs.readFileSync(source, 'utf8'));
  for (const suite of report.suites) visit(suite, report, source);
}
process.stdout.write(JSON.stringify(rows, null, 2) + '\n');
