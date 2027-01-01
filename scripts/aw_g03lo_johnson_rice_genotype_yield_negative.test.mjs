import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03lo_johnson_rice_genotype_yield_negative.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03LO");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1111/jac.12649");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.cultivars*d.regimes*d.replicates,d.plots_per_season);near(d.plots_per_season*d.plot_area_m2,d.conditional_plot_area_m2);near((d.mean_cf_t_ha-d.mean_awd_t_ha)/d.mean_cf_t_ha,d.rounded_ratio_loss);near((d.genotype_cf_awd_t_ha.GKG35[0]-d.genotype_cf_awd_t_ha.GKG35[1])/d.genotype_cf_awd_t_ha.GKG35[0],d.conditional_genotype_loss[0]);near((d.genotype_cf_awd_t_ha.OM4900[0]-d.genotype_cf_awd_t_ha.OM4900[1])/d.genotype_cf_awd_t_ha.OM4900[0],d.conditional_genotype_loss[1]);assert.equal(d.actual_qualified_awg_l,null)});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
