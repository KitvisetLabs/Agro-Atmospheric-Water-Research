import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03fd_sotomayor_pangola_supplemental_event_depth.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03FD");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://revistas.upr.edu/index.php/jaupr/article/download/10741/9062#page=6");});
test('source arithmetic and negative controls',()=>{near(d.source_max_event_inch*25.4,d.conditional_mm);near(d.conditional_mm*1600,d.conditional_L_rai);near(d.reported_optimum_DM_ton_acre_year/d.reported_optimum_green_ton_acre_year,d.conditional_DM_fraction);assert.equal(d.actual_event_count_irrigation,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
