import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02hx_ahmed_bahrain_month_rows.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02HX");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.iiste.org/Journals/index.php/JETP/article/download/49844/51507");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{const avg=a=>a.reduce((s,v)=>s+v,0)/a.length;near(avg(d.months_2017),14.25/7);near(avg(d.rows_2018_table1),14.47/7);near(avg([...d.rows_2018_table1.slice(0,-1),d.oct_2018_table3]),14.45/7);near(d.rows_2018_table1[6]-d.oct_2018_table3,.02);assert.equal(d.actual_runtime,null);assert.equal(d.wall_energy,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
