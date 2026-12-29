import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
export function classifyRecord(obj,field){if(!obj||typeof obj!=="object"||Array.isArray(obj))return "invalid";if(!Object.prototype.hasOwnProperty.call(obj,field))return "missing";return obj[field]===null?"null":"defined";}
export function queryRecords(index,field,program,readChecked){
 if(typeof field!=="string"||!/^[A-Za-z_][A-Za-z0-9_]{0,99}$/.test(field))throw Error("invalid exact field");
 if(program!==null&&!/^AW-(M0[1-4]|G03)$/.test(program))throw Error("invalid program");
 if(!Array.isArray(index.entries)||!Array.isArray(index.record_index))throw Error("invalid index");
 const refs=new Map();for(const e of index.entries){if(program!==null&&e.program!==program)continue;for(const p of e.records){if(!refs.has(p))refs.set(p,[]);refs.get(p).push(e.id);}}
 const counts={null:0,missing:0,defined:0,invalid:0},rows=[];
 for(const [path,ids] of refs){if(!/^(docs|models)\/[A-Za-z0-9_.-]+\.json$/.test(path))throw Error("unsafe indexed path");const rec=index.record_index.find(r=>r.path===path);if(!rec||!Array.isArray(rec.top_level_fields)||!/^[0-9a-f]{40}$/.test(rec.blob||"")||index.snapshot_blob_index[path]!==rec.blob)throw Error("invalid indexed record "+path);const obj=readChecked(path,rec.blob);const status=classifyRecord(obj,field);if((status==="missing")===rec.top_level_fields.includes(field)||status==="invalid")throw Error("schema mismatch "+path);counts[status]++;if(status!=="missing")rows.push({path,packet_ids:ids,state:status});}
 return {snapshot_commit:index.snapshot_commit,field,program,scanned:refs.size,counts,rows,evidence_boundary:"Field presence/null/defined only; not a measured value, accepted evidence or complete corpus. New documents require a refreshed index."};
}
const root=new URL('../',import.meta.url);
export function readSnapshotRecord(path,expected){if(!/^(docs|models)\/[A-Za-z0-9_.-]+\.json$/.test(path))throw Error("unsafe indexed path");const bytes=readFileSync(new URL(path,root));const actual=createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex');if(actual!==expected)throw Error("snapshot bytes differ "+path);return JSON.parse(bytes.toString('utf8'));}
export function queryCurrent(field,program=null){const index=JSON.parse(readFileSync(new URL('docs/AW_RESEARCH_NAVIGATION_2026-12-29.json',root),'utf8'));return queryRecords(index,field,program,readSnapshotRecord);}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){try{const a=process.argv.slice(2);if(a.length<1||a.length>2)throw Error('usage: node scripts/query_aw_corpus.mjs <exact-field> [AW-M02]');console.log(JSON.stringify(queryCurrent(a[0],a[1]??null),null,2));}catch(e){console.error(String(e.message));process.exitCode=1;}}
