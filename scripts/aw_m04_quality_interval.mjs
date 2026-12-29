// Original AW-M04B interval-based analytical screen. Does not certify water or specify limits.
// Site/crop-specific criteria and qualified review required; all bundled tests synthetic.
const nonneg=x=>typeof x==="number"&&Number.isFinite(x)&&x>=0;
const txt=x=>typeof x==="string"&&x.trim().length>0;
function analyteScreen(record,criterion){
 if(!record||!criterion||!txt(criterion.unit)||!txt(criterion.standard_locator)||!nonneg(criterion.upper_limit))return {status:"BLOCKED_CRITERION"};
 if(record.unit!==criterion.unit)return {status:"BLOCKED_UNIT"};
 if(!txt(record.source_locator))return {status:"BLOCKED_SOURCE"};
 let lower,upper;
 if(record.result_kind==="MEASURED_INTERVAL"){
  if(!nonneg(record.value)||!nonneg(record.absolute_uncertainty))return {status:"BLOCKED_RESULT"};
  lower=Math.max(0,record.value-record.absolute_uncertainty);upper=record.value+record.absolute_uncertainty;
 }else if(record.result_kind==="CENSORED_UPPER"){
  if(!nonneg(record.reporting_upper)||record.reporting_upper===0)return {status:"BLOCKED_RESULT"};
  lower=0;upper=record.reporting_upper; // conservative: nondetect is not zero
 }else return {status:"BLOCKED_RESULT"};
 const status=lower>criterion.upper_limit?"EXCEEDS_LIMIT_INTERVAL":upper<=criterion.upper_limit?"WITHIN_DECLARED_LIMIT_INTERVAL":"UNRESOLVED_INTERVAL";
 return {status,lower,upper,unit:criterion.unit,upper_limit:criterion.upper_limit};
}
function packetScreen(packet){
 const blockers=[],rows=[];
 if(!["irrigation-food-crop","irrigation-nonfood","irrigation-nursery"].includes(packet.intended_use))blockers.push("unsupported intended use");
 for(const k of ["site_id","sampling_point","time_window","lab_locator","review_plan_locator"])if(!txt(packet[k]))blockers.push("missing "+k);
 if(packet.sampling_point!=="point_of_use")blockers.push("wrong sampling boundary");
 if(!["SYNTHETIC","DECLARED_SITE_LAB"].includes(packet.evidence_mode))blockers.push("invalid evidence mode");
 if(!Array.isArray(packet.required_analytes)||!packet.required_analytes.length||new Set(packet.required_analytes).size!==packet.required_analytes.length)blockers.push("no unique qualified analyte list");
 for(const name of packet.required_analytes??[]){
  const record=packet.results?.[name],criterion=packet.criteria?.[name];const out=analyteScreen(record,criterion);
  if(record&&((packet.evidence_mode==="SYNTHETIC"&&record.source_class!=="SYNTHETIC_TEST")||(packet.evidence_mode==="DECLARED_SITE_LAB"&&record.source_class!=="SITE_LAB_RECORD")))blockers.push("wrong evidence class "+name);
  if(criterion&&((packet.evidence_mode==="SYNTHETIC"&&criterion.source_class!=="SYNTHETIC_TEST")||(packet.evidence_mode==="DECLARED_SITE_LAB"&&criterion.source_class!=="QUALIFIED_SITE_CRITERION")))blockers.push("wrong criterion class "+name);
  if(out.status!=="WITHIN_DECLARED_LIMIT_INTERVAL")blockers.push(name+": "+out.status);
  rows.push({analyte:name,...out});
 }
 return {status:blockers.length?"HOLD_FOR_QUALIFIED_REVIEW":packet.evidence_mode==="SYNTHETIC"?"SYNTHETIC_SCHEMA_PASS_ONLY":"DECLARED_PACKET_REVIEW_ONLY",blockers,rows,water_use_authorized:false,actual_usable_L:null};
}
export {analyteScreen,packetScreen};
