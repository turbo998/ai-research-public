const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const crypto=require('node:crypto');
const base=__dirname;
const root=path.resolve(base,'..','..','..','..');
const evidence=JSON.parse(fs.readFileSync(path.join(base,'evidence.json'),'utf8'));
const hash=data=>crypto.createHash('sha256').update(data).digest('hex');
for(const topic of evidence.topics) {
  assert.equal(hash(fs.readFileSync(path.join(base,topic.report))),topic.report_sha256,`${topic.topic}: sealed report hash`);
}
const report=JSON.parse(fs.readFileSync(path.join(base,'cinetic','report.json'),'utf8'));
assert.equal(report.top15.length,15);
assert.equal(report.fastest_rising_day_badge.length,8);
assert.ok(report.top15.every(row=>row.growth_24h_pct===null));
assert.equal(report.tco.provenance,'synthetic');
assert.equal(report.approval_demo.model_confidence,null);
const meeting=JSON.parse(fs.readFileSync(path.join(base,'anarlog','report.json'),'utf8'));
assert.equal(meeting.cases.length,6);
assert.ok(meeting.cases.every(item=>item.actual===item.expected&&item.actual===item.reversed));
assert.equal(meeting.model_confidence,null);
assert.equal(meeting.meeting_latency_ms,null);
assert.equal(meeting.actual_customer_roi,null);
assert.deepEqual(meeting.tco.paths.map(item=>item.monthly_total_usd),[6000,3260,2900]);
const gateway=JSON.parse(fs.readFileSync(path.join(base,'gateway','report.json'),'utf8'));
assert.equal(gateway.cases.length,6);
assert.ok(gateway.cases.every(item=>item.actual===item.expected&&item.actual===item.reversed));
assert.equal(gateway.product_latency_p95_ms,null);
assert.equal(gateway.actual_vendor_prices,null);
assert.equal(gateway.tco.complete_procurement_tco,false);
assert.deepEqual(gateway.tco.paths.map(item=>item.scoped_subtotal_usd),[4795,4135]);
const skills=JSON.parse(fs.readFileSync(path.join(base,'skills','report.json'),'utf8'));
assert.equal(skills.cases.length,6);
assert.equal(skills.model_called,false);
assert.equal(skills.model_latency_ms,null);
assert.equal(skills.tco.first_positive_integer_task_count,21);
assert.deepEqual(skills.tco.paths.map(item=>item.scoped_subtotal_usd),[3600,2920]);
let files=0,cards=0,links=0;
function walk(directory) {
  for(const entry of fs.readdirSync(directory,{withFileTypes:true})) {
    const file=path.join(directory,entry.name);
    if(entry.isDirectory()){walk(file);continue;}
    if(!/\.(?:html|md)$/.test(file))continue;
    const text=fs.readFileSync(file,'utf8');files++;
    if(file.endsWith('.html')) {
      assert.match(text,/Content-Security-Policy/,`${file}: offline policy`);
      assert.match(text,/default-src 'none'/,`${file}: offline policy`);
      if(/cards(?:\.en)?\.html$/.test(file)) {
        const containers=[...text.matchAll(/<(?:article|section)\b[^>]*>/g)].map(match=>match[0])
          .filter(tag=>tag.match(/\bclass=["']([^"']+)["']/)?.[1].split(/\s+/).includes('card'));
        assert.equal(containers.length,7,`${file}: seven actual card containers`);
        const numbers=containers.map(tag=>Number(tag.match(/(?:data-card=["']|id=["']card-)(\d+)/)?.[1])).sort((a,b)=>a-b);
        assert.deepEqual(numbers,[1,2,3,4,5,6,7],`${file}: unique card numbers`);
        assert.match(text,/900px/);
        assert.match(text,/1125px/);
        cards++;
      }
    }
    const matches=file.endsWith('.html')?[...text.matchAll(/(?:href|src)=["']([^"']+)["']/g)]:[...text.matchAll(/\[[^\]]*\]\(([^)]+)\)/g)];
    for(const match of matches) {
      const href=match[1].replace(/&amp;/g,'&');
      if(/^(?:[a-z][a-z\d+.-]*:|#)/i.test(href))continue;
      const relative=href.split(/[?#]/)[0];if(!relative)continue;
      const target=path.resolve(path.dirname(file),relative);
      assert.ok(target.startsWith(root+path.sep),`${file}: link escapes archive`);
      assert.ok(fs.existsSync(target),`${file}: missing ${href}`);links++;
    }
  }
}
walk(base);
console.log(JSON.stringify({result:'PUBLIC_ARCHIVE_PASS',topics:evidence.topics.length,files,cards,local_links:links,
  scope:'Sealed hashes, missing metrics, seven-card structure and local asset closure; not product/model validation'},null,2));
