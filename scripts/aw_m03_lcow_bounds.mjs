// AW-M03E original interval arithmetic on comparable discounted cost/water totals.
// Bounds are possible ranges, not probabilistic confidence; no physical ranking.
const txt=x=>typeof x==="string"&&x.trim().length>0;
function checkRange(a,name){if(!Array.isArray(a)||a.length!==2||a.some(v=>typeof v!=="number"||!Number.isFinite(v)||v<0)||a[0]>a[1])throw Error("invalid "+name);return a}
function boundLCOW(input){
 const key=["scenario_id","ambient_condition_id","boundary_id","intended_use","horizon_id","discount_basis_id","currency","evidence_mode","range_basis_locator"];
 const missing=key.filter(k=>!txt(input[k]));if(input.discounted_cost_thb_range==null)missing.push("discounted_cost_thb_range");if(input.discounted_usable_L_range==null)missing.push("discounted_usable_L_range");
 if(missing.length)return {status:"BLOCKED_DATA",missing,lower:null,upper:null,actual_lcow:null};
 if(input.currency!=="THB"||!["SYNTHETIC_RANGES","DECLARED_TRACEABLE_RANGES"].includes(input.evidence_mode))return {status:"BLOCKED_BASIS",lower:null,upper:null,actual_lcow:null};
 const c=checkRange(input.discounted_cost_thb_range,"cost"),w=checkRange(input.discounted_usable_L_range,"water");
 if(w[1]===0)return {status:"NO_USABLE_WATER",lower:null,upper:null,actual_lcow:null};
 if(w[0]===0)return {status:"POSSIBLE_ZERO_WATER_NO_FINITE_UPPER",lower:c[0]/w[1],upper:null,actual_lcow:null};
 return {status:"BOUNDED_MODEL_ONLY",lower:c[0]/w[1],upper:c[1]/w[0],actual_lcow:null};
}
function compareBounds(a,b){
 const keys=["ambient_condition_id","boundary_id","intended_use","horizon_id","discount_basis_id","currency","evidence_mode"];
 for(const k of keys)if(a[k]!==b[k])return {status:"BLOCKED_COMPARISON",reason:"unmatched "+k};
 const x=boundLCOW(a),y=boundLCOW(b);
 if(x.status!=="BOUNDED_MODEL_ONLY"||y.status!=="BOUNDED_MODEL_ONLY")return {status:"BLOCKED_COMPARISON",reason:"one or both ranges unknown/unbounded"};
 const relationship=x.upper<y.lower?"A_INTERVAL_STRICTLY_BELOW_B":y.upper<x.lower?"B_INTERVAL_STRICTLY_BELOW_A":"OVERLAP_OR_TOUCH";
 return {status:"MODEL_ONLY_INTERVAL_COMPARISON",relationship,a_bounds:[x.lower,x.upper],b_bounds:[y.lower,y.upper],actual_ranking:null};
}
export {boundLCOW,compareBounds};
