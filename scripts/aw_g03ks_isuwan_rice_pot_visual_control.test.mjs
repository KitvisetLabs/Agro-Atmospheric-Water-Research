import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03ks_isuwan_rice_pot_visual_control.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03KS");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://li01.tci-thaijo.org/index.php/MJUJN/article/download/255604/177338/1003663#page=6");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near((d.cf_l_pot-d.awd_l_pot)/d.cf_l_pot*100,d.recomputed_saving_pct);near((d.cf_l_kg-d.awd_l_kg)/d.cf_l_kg*100,d.recomputed_l_kg_reduction_pct);assert.ok(d.ocr_wrong_awd_l_pot>d.cf_l_pot&&d.awd_l_pot<d.cf_l_pot);assert.ok(d.ocr_wrong_awd_l_kg>d.cf_l_kg&&d.awd_l_kg<d.cf_l_kg);assert.equal(d.actual_field_water,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
