import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03ju_poncheewin_phichit_yield_emission_denominators.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03JU");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://events.thailandricehub.org/icrf2026/abstract-poster-session?id=94&layout=abstract&view=program");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.area_rai*.16,d.area_ha);near(d.sites[0].awd_kg_rai/d.sites[0].cf_kg_rai,.9801783944499505);near(d.sites[1].awd_kg_rai/d.sites[1].cf_kg_rai,.9656903765690377);near(1-d.sites[0].awd_co2e_kg_paddy/d.sites[0].cf_co2e_kg_paddy,.44660194174757284);near(1-d.sites[1].awd_co2e_kg_paddy/d.sites[1].cf_co2e_kg_paddy,.6703910614525139);assert.equal(d.water_volume,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
