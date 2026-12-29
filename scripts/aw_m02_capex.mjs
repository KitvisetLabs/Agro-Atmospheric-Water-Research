import {evaluateAWG} from './aw_m02_lcow.mjs';
// Original inversion of AW-M02A discounted water/cost equation; research screen only.
function capexCeiling(input,targetThbPerL){
 if(targetThbPerL===null||targetThbPerL===undefined)return {status:"BLOCKED_TARGET",capex_ceiling_thb:null};
 if(typeof targetThbPerL!=="number"||!Number.isFinite(targetThbPerL)||targetThbPerL<0)throw Error("invalid LCOW target");
 const r=evaluateAWG(input);
 if(r.status!=="MODEL_ONLY")return {status:r.status,capex_ceiling_thb:null};
 const pvNonCapital=r.discounted_cost_thb-input.installed_capex_thb;
 const ceiling=targetThbPerL*r.discounted_usable_L-pvNonCapital;
 if(!Number.isFinite(ceiling))throw Error("unrepresentable ceiling");
 return {status:ceiling<0?"OPERATING_COST_EXCEEDS_TARGET":"CAPEX_CEILING_MODEL_ONLY",capex_ceiling_thb:ceiling<0?null:ceiling,signed_headroom_thb:ceiling,discounted_usable_L:r.discounted_usable_L,pv_noncapital_thb:pvNonCapital,assumed_target_thb_per_L:targetThbPerL,installed_capex_margin_thb:ceiling-input.installed_capex_thb};
}
export {capexCeiling};
