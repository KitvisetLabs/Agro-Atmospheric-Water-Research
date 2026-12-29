// AW-M02E original evidence linkage; source adsorption, release and delivered water distinct.
const txt=x=>typeof x==="string"&&x.trim().length>0;
function compareUptake(a,b){
 for(const k of ["source_id","comparison_group","condition_id","material_mass_basis","stage","metric_unit","time_basis"])if(!txt(a[k])||!txt(b[k])||a[k]!==b[k])return {status:"BLOCKED_UNMATCHED",reason:k,ratio:null,usable_water:null};
 if(a.stage!=="adsorption"||a.metric_unit!=="kg_water/kg_material"||a.operator!=="="||b.operator!=="="||!Number.isFinite(a.value)||!Number.isFinite(b.value)||a.value<0||b.value<=0)return {status:"BLOCKED_NONEXACT_OR_WRONG_STAGE",ratio:null,usable_water:null};
 return {status:"SOURCE_UPTAKE_RATIO_ONLY",ratio:a.value/b.value,usable_water:null};
}
function linkedRecovery(ads,release,collection){
 if(!ads||!release||!collection)return {status:"BLOCKED_MISSING_LINK",collected_kg_per_kg_material:null,net_usable_L:null};
 for(const k of ["source_id","cycle_id","material_id","material_mass_basis"]){if(!txt(ads[k])||!txt(release[k])||!txt(collection[k])||ads[k]!==release[k]||ads[k]!==collection[k])return {status:"BLOCKED_UNLINKED_RUN",reason:k,collected_kg_per_kg_material:null,net_usable_L:null};}
 if(ads.stage!=="adsorption"||release.stage!=="released_fraction_of_that_adsorbed_mass"||collection.stage!=="collected_fraction_of_that_released_mass"||ads.metric_unit!=="kg_water/kg_material"||release.metric_unit!=="fraction"||collection.metric_unit!=="fraction")return {status:"BLOCKED_STAGE_OR_UNIT",collected_kg_per_kg_material:null,net_usable_L:null};
 if([ads,release,collection].some(x=>x.operator!=="="||!Number.isFinite(x.value)||x.value<0)||release.value>1||collection.value>1)return {status:"BLOCKED_NONEXACT_OR_INVALID",collected_kg_per_kg_material:null,net_usable_L:null};
 return {status:"LINKED_COLLECTION_ARITHMETIC_ONLY",collected_kg_per_kg_material:ads.value*release.value*collection.value,net_usable_L:null};
}
export {compareUptake,linkedRecovery};
