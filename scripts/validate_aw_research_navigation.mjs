// Original navigation validator, no external dependencies. Run from any cwd with Node.
import { existsSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
function validate(m,exists,readJson,blobId){const fail=[];const seen=new Set();const referenced=new Set();for(const e of m.entries){if(seen.has(e.id)||!/^AW-(M0[1-4]|G03)[A-Z]+$/.test(e.id)||e.program!==e.id.match(/^AW-(M0[1-4]|G03)/)?.[0])fail.push("id "+e.id);seen.add(e.id);if(!e.records.length||!e.document.endsWith(".md"))fail.push("record "+e.id);for(const p of [e.document,...e.records,...e.scripts]){referenced.add(p);if(!exists(p)||!/^[0-9a-f]{40}$/.test(m.snapshot_blob_index[p]||""))fail.push("path "+p);else if(blobId(p)!==m.snapshot_blob_index[p])fail.push("snapshot bytes "+p)}}for(const r of m.record_index){let actual;try{actual=readJson(r.path)}catch{fail.push("JSON "+r.path);continue;}if(JSON.stringify(Object.keys(actual))!==JSON.stringify(r.top_level_fields))fail.push("fields "+r.path);if(m.snapshot_blob_index[r.path]!==r.blob)fail.push("blob "+r.path)}if(new Set(m.record_index.map(r=>r.path)).size!==new Set(m.entries.flatMap(e=>e.records)).size||m.entries.some(e=>e.records.some(p=>!m.record_index.some(r=>r.path===p))))fail.push("record coverage");return {entries:seen.size,paths:referenced.size,records:m.record_index.length,fail};}
const root=new URL('../',import.meta.url);
const safe=p=>{if(!/^(docs|models|scripts)\/[A-Za-z0-9_.-]+$/.test(p))throw Error('unsafe path '+p);return new URL(p,root)};
const m=JSON.parse(readFileSync(new URL('docs/AW_RESEARCH_NAVIGATION_2026-12-29.json',root),'utf8'));
const blobId=p=>{const bytes=readFileSync(safe(p));return createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex');};
const result=validate(m,p=>existsSync(safe(p)),p=>JSON.parse(readFileSync(safe(p),'utf8')),blobId);
console.log(JSON.stringify(result,null,2));if(result.fail.length)process.exitCode=1;
