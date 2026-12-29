import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m01ae_thai_evidence_readiness.json',import.meta.url),'utf8'));
test('no independent trial double count',()=>{const d=read(),idx=d.disjoint_families.flatMap(x=>x.records);assert(d.records.length===7&&d.disjoint_families.length===5);assert(new Set(idx).size===7&&idx.length===7);assert(d.disjoint_families[0].records.length===3);assert(new Set(d.records.map(x=>x.source)).size===5);assert(Object.values(d.local_actual).every(x=>x===null));assert(d.records.every(x=>/^[0-9a-f]{40}$/.test(x.blob)));});
test('referenced evidence records exact bytes and declared status',async()=>{const d=read(),{createHash}=await import('node:crypto');for(const r of d.records){assert.match(r.path,/^docs\/aw_[a-z0-9_]+\.json$/);const bytes=readFileSync(new URL('../'+r.path,import.meta.url));const sha=createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex');assert.equal(sha,r.blob);const obj=JSON.parse(bytes);assert.equal(obj.status,r.status);assert.equal(obj.source,r.source);}});
