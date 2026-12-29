// AW-M04A original evidence contract. Paṭṭhāna is an interpretive lens, never a measurement source.
// See docs/AW_M04A_ABHIDHAMMA_EVIDENCE_GATE_2026-12-29.md for exact textual sources.
const isText=x=>typeof x==="string"&&x.trim().length>0;
function requiredMetrics(reg,lane){const row=reg.rows.find(x=>x.lane===lane);if(!row)throw Error("unknown lane");return [...reg.common_requirements,...row.engineering_requirements]}
function evidenceGate(reg,packet){
 if(!packet||!["SYNTHETIC_TEST","DECLARED_OBSERVED_RECORD"].includes(packet.evidence_mode))return {status:"BLOCKED_MODE",issues:["evidence_mode"]};
 const synthetic=packet.evidence_mode==="SYNTHETIC_TEST",issues=[];
 for(const k of ["packet_id","lane","ambient_condition_id","system_boundary_id","time_window_id","intended_use"])if(!isText(packet[k]))issues.push("missing "+k);
 if(!["irrigation-food-crop","irrigation-nonfood","irrigation-nursery"].includes(packet.intended_use))issues.push("unsupported intended use");
 const unitPairs=requiredMetrics(reg,packet.lane);
 for(const [key,unit] of unitPairs){
  const metric=packet.metrics?.[key];if(!metric||metric.value===null||metric.value===undefined){issues.push("missing "+key);continue}
  if(metric.unit!==unit)issues.push("unit "+key);
  if(unit==="boolean"){if(metric.value!==true)issues.push("review/control not confirmed "+key)}
  else if(typeof metric.value!=="number"||!Number.isFinite(metric.value)||((key!=="stored_energy_delta")&&metric.value<0)||(unit==="fraction"&&metric.value>1)||(unit==="count"&&(!Number.isInteger(metric.value)||metric.value<1)))issues.push("value "+key);
  if(!isText(metric.source_locator))issues.push("source "+key);
  if(synthetic){if(metric.source_class!=="SYNTHETIC_TEST")issues.push("source class "+key)}
  else {
   const permitted=unit==="boolean"?["OBSERVED_RECORD","QUALIFIED_REVIEW"]:["OBSERVED_RECORD","TRACEABLE_CALCULATION"];
   if(!permitted.includes(metric.source_class))issues.push("source class "+key);
   // A doctrinal/source register can motivate a question, not satisfy a measurement slot.
   if(metric.source_locator&&/suttacentral|dhammatalks|patthana|abhidhamma|dhammasangani/i.test(metric.source_locator))issues.push("doctrinal locator "+key);
   if(!isText(metric.condition_id)||metric.condition_id!==packet.ambient_condition_id)issues.push("condition provenance "+key);
  }
 }
 const v=k=>packet.metrics?.[k]?.value;
 if(typeof v("net_usable")==="number"&&typeof v("gross_collected")==="number"&&v("net_usable")>v("gross_collected"))issues.push("net exceeds gross");
 if(typeof v("net_usable")==="number"&&v("net_usable")===0)issues.push("zero usable water, no LCOW");
 if(packet.lane==="L6"&&typeof v("total_claimed_new_capture")==="number"&&typeof v("fresh_input_water_vapor")==="number"&&v("total_claimed_new_capture")>v("fresh_input_water_vapor"))issues.push("shared fresh vapor exceeded");
 return {status:issues.length?"BLOCKED_EVIDENCE":synthetic?"SYNTHETIC_SCHEMA_TEST_ONLY":"DECLARED_PACKET_READY_FOR_HUMAN_REVIEW_ONLY",issues};
}
function matchedReview(reg,left,right){
 const a=evidenceGate(reg,left),b=evidenceGate(reg,right);if(a.status!==b.status||!["SYNTHETIC_SCHEMA_TEST_ONLY","DECLARED_PACKET_READY_FOR_HUMAN_REVIEW_ONLY"].includes(a.status))return {status:"BLOCKED_COMPARISON",reason:"incomplete or incompatible evidence mode"};
 for(const k of ["ambient_condition_id","system_boundary_id","time_window_id","intended_use"])if(left[k]!==right[k])return {status:"BLOCKED_COMPARISON",reason:"unmatched "+k};
 return {status:"MATCHED_PACKET_SCHEMA_ONLY",reason:"no ranking, authenticity or safety authorization"};
}
export {requiredMetrics,evidenceGate,matchedReview};
