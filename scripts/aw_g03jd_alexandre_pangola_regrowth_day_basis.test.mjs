import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03jd_alexandre_pangola_regrowth_day_basis.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03JD");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.doc-developpement-durable.org/file/Culture/Culture-fourrages/Digitaria/Age%20of%20regrowth%20of%20irrigated%20Digitaria%20decumbens%20pastures.pdf#page=7");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.herbage_kgDM_ha[1]/d.regrowth_days[1],141);near(d.herbage_kgDM_ha[0]/d.regrowth_days[0],2948/21);near(d.intermediate_season_daily-d.dry_season_daily,64);assert.equal(d.irrigated_both,true);assert.equal(d.water_depth,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
