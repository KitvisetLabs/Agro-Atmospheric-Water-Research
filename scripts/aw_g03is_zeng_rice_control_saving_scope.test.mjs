import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03is_zeng_rice_control_saving_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03IS");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.agwat.2023.108216");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.synthetic_baseline_L*d.dry_saving_pct[0]/100,29);near(d.synthetic_baseline_L*d.dry_saving_pct[1]/100,65);near(d.synthetic_baseline_L*d.wet_saving_pct[0]/100,88);near(d.synthetic_baseline_L*d.wet_saving_pct[1]/100,193);assert.equal(d.actual_AWG_L,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
