// AW-M03C material-only sensitivity; not lifecycle cost, not a machine design.
// Cited source facts in docs/AW_M03C_SORBENT_BOUNDARY_2026-12-29.md.
function materialCostScreen(input){
 const required=["material_USD_per_kg","collected_water_kg_per_kg_material_per_cycle","hypothetical_completed_cycles","hypothetical_usable_fraction"];
 const missing=required.filter(k=>input[k]===null||input[k]===undefined);if(missing.length)return {status:"BLOCKED_DATA",missing,material_only_USD_per_usable_kg:null,actual_lcow:null};
 for(const k of required)if(typeof input[k]!=="number"||!Number.isFinite(input[k])||input[k]<0)throw Error("invalid "+k);
 const y=input.collected_water_kg_per_kg_material_per_cycle,n=input.hypothetical_completed_cycles,f=input.hypothetical_usable_fraction;
 if(!Number.isInteger(n)||n<1||f>1)throw Error("invalid hypothetical lifetime or fraction");
 if(input.evidence_boundary!=="collected_not_capacity")return {status:"BLOCKED_CAPTURE_ONLY",material_only_USD_per_usable_kg:null,actual_lcow:null};
 const projected=y*n*f;
 if(!Number.isFinite(projected))throw Error("invalid projected mass");
 return {status:projected>0?"MODEL_ONLY_MATERIAL_COST":"NO_HYPOTHETICAL_USABLE_WATER",material_only_USD_per_usable_kg:projected>0?input.material_USD_per_kg/projected:null,hypothetical_usable_kg_per_kg_material:projected,actual_lcow:null,actual_cycles:null,actual_usable_fraction:null};
}
export {materialCostScreen};
