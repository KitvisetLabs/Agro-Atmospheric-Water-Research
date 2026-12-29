import {evaluateAWG} from './aw_m02_lcow.mjs';
// AW-M03F hypothetical equal-horizon candidates; field/budget decision not actual.
function buildMaterialFixture(p){
 const keys=["gross_annual_L","material_initial_thb","nonmaterial_capex_thb","replacement_every_years","annual_electric_kWh","electric_thb_per_kWh","annual_fixed_om_thb","internal_loss_fraction","quality_reject_fraction","delivery_loss_fraction","lifetime_years"];
 if(keys.some(k=>p[k]==null))return {status:"BLOCKED_DATA",input:null};
 if(keys.some(k=>!Number.isFinite(p[k])||p[k]<0)||!Number.isInteger(p.lifetime_years)||p.lifetime_years<1||p.lifetime_years>30||!Number.isInteger(p.replacement_every_years)||p.replacement_every_years<1)throw Error("invalid fixture");
 const totalLoss=p.internal_loss_fraction+p.quality_reject_fraction+p.delivery_loss_fraction;
 if(totalLoss>1)throw Error("mutually exclusive losses exceed gross");
 const years=Array.from({length:p.lifetime_years},(_,i)=>({gross_collected_L:p.gross_annual_L,internal_process_L:p.gross_annual_L*p.internal_loss_fraction,quality_rejected_L:p.gross_annual_L*p.quality_reject_fraction,delivery_loss_L:p.gross_annual_L*p.delivery_loss_fraction,electric_kWh:p.annual_electric_kWh,electric_thb_per_kWh:p.electric_thb_per_kWh,thermal_kWh:0,thermal_thb_per_kWh:0,fixed_om_thb:p.annual_fixed_om_thb,labor_thb:200,consumables_thb:100,replacement_thb:((i+1)%p.replacement_every_years===0&&i+1<p.lifetime_years)?p.material_initial_thb:0,treatment_storage_thb:100,other_cost_thb:0,end_of_life_thb:0,salvage_thb:0}));
 return {status:"SYNTHETIC_ONLY",input:{scenario_id:p.scenario_id,ambient_scenario_id:"SYNTH_MATCHED",boundary_id:"NET_FIELD_INLET",intended_use:"irrigation",evidence_label:"SYNTHETIC",discount_rate:.05,installed_capex_thb:p.material_initial_thb+p.nonmaterial_capex_thb,years}};
}
function evaluateFixture(p){const b=buildMaterialFixture(p);return b.input?{...evaluateAWG(b.input),fixture_status:b.status,actual_lcow:null}: {status:b.status,lcow_thb_per_L:null,actual_lcow:null}}
function compareFixtures(a,b){
 if(a.lifetime_years!==b.lifetime_years||a.gross_annual_L!==b.gross_annual_L)return {status:"BLOCKED_COMPARISON",reason:"unmatched capacity/horizon"};
 const x=evaluateFixture(a),y=evaluateFixture(b);if(x.status!=="MODEL_ONLY"||y.status!=="MODEL_ONLY")return {status:"BLOCKED_COMPARISON",reason:"missing/no usable water"};
 return {status:"SYNTHETIC_COMPARISON_ONLY",lower_numerical_LCOW:x.lcow_thb_per_L<y.lcow_thb_per_L?"A":x.lcow_thb_per_L>y.lcow_thb_per_L?"B":"TIE",a_lcow:x.lcow_thb_per_L,b_lcow:y.lcow_thb_per_L,actual_ranking:null};
}
export {buildMaterialFixture,evaluateFixture,compareFixtures};
