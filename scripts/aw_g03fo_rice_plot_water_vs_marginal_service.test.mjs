import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03fo_rice_plot_water_vs_marginal_service.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03FO");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://li01.tci-thaijo.org/index.php/anres/article/download/266209/179679/1074116");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.plot_m[0]*d.plot_m[1],15);assert.equal(d.levels*d.varieties*d.replicates,16);const a=1-d.water_reduction_pct/100,b=1+d.wue_increase_pct/100;near(a,.7217);near(a*b,0.94853031);assert.equal(d.refill_below_cm+d.refill_above_cm,30);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
