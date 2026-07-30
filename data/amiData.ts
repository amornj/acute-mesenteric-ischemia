// Data extracted from 4 articles on Acute Mesenteric Ischemia:
// 1. Bala et al. (2022) - WSES Updated Guidelines (World Journal of Emergency Surgery)
// 2. Tilsed et al. (2016) - ESTES Guidelines (European Journal of Trauma and Emergency Surgery)
// 3. Cui et al. (2025) - Tricky AMI Review (Gastroenterology Report)
// 4. Suzuki et al. (2020) - Recanalization via direct stenting before bowel resection (Int J Surgery Case Reports)
// 5. Jeevaratnam et al. (2024) - ROMS: Case Report and Literature Review (Annals of Vascular Surgery)

export const articles = [
  {
    id: "wses-2022",
    title: "Acute Mesenteric Ischemia: Updated Guidelines of the World Society of Emergency Surgery",
    shortTitle: "WSES 2022 Guidelines",
    authors: "Bala M, Catena F, Kashuk J, et al.",
    journal: "World Journal of Emergency Surgery",
    year: 2022,
    doi: "https://doi.org/10.1186/s13017-022-00443-x",
    type: "Guidelines (WSES)",
    summary:
      "Updated WSES guidelines providing practical recommendations for diagnosis and treatment of AMI, based on GRADE methodology. Covers pathophysiology, clinical presentation, imaging, surgical and endovascular management, and postoperative care across 18 recommendations.",
  },
  {
    id: "estes-2016",
    title: "ESTES Guidelines: Acute Mesenteric Ischaemia",
    shortTitle: "ESTES 2016 Guidelines",
    authors: "Tilsed JVT, Casamassima A, Kurihara H, et al.",
    journal: "European Journal of Trauma and Emergency Surgery",
    year: 2016,
    doi: "https://doi.org/10.1007/s00068-016-0634-0",
    type: "Guidelines (ESTES)",
    summary:
      "European Society for Trauma and Emergency Surgery guidelines for AMI management. Covers clinical presentation, imaging, laboratory workup, surgical and endovascular treatment with evidence-based recommendations using modified Delphi methodology.",
  },
  {
    id: "cui-2025",
    title: "Tricky Acute Mesenteric Ischemia: What Can We Do?",
    shortTitle: "Cui 2025 Review",
    authors: "Cui X, Chen Y, Guan G, Luo F, Zhang Z.",
    journal: "Gastroenterology Report",
    year: 2025,
    doi: "https://doi.org/10.1093/gastro/goaf067",
    type: "Review Article",
    summary:
      "Comprehensive review synthesizing current understanding of AMI pathogenesis, emphasizing four principal etiologies, diagnostic challenges, CTA as gold standard, and emerging endovascular therapies. Covers ischemia-reperfusion injury mechanisms and multi-disciplinary treatment approaches.",
  },
  {
    id: "suzuki-2020",
    title: "Recanalization Using Direct Stenting Before Bowel Resection for Acute-on-Chronic SMA Occlusion: A Case Report",
    shortTitle: "Suzuki 2020 — Endovascular-First",
    authors: "Suzuki T, Murata S, Tsunoyama T, Kitamura M.",
    journal: "International Journal of Surgery Case Reports",
    year: 2020,
    doi: "https://doi.org/10.1016/j.ijscr.2020.02.040",
    type: "Case Report",
    summary:
      "A 79-year-old man with acute-on-chronic mesenteric ischemia (ACMI) presented with periumbilical pain, portal venous gas, and complete SMA occlusion. Endovascular recanalization via direct stenting (6mm × 80mm LifeStent) was performed BEFORE laparotomy. Puncture-to-recanalization time was 59 minutes. Subsequent laparotomy revealed 60cm of ischemic bowel which was resected. Second-look operation at 48h required no further resection. Direct stenting without predilation saved time and reduced distal embolization risk. Demonstrates that revascularization-first strategy can minimize bowel resection extent in ACMI.",
  },
  {
    id: "jeevaratnam-2024",
    title: "Retrograde Open Mesenteric Stenting: A Case Report and Literature Review",
    shortTitle: "Jeevaratnam 2024 — ROMS Hybrid",
    authors: "Jeevaratnam S, Farres H, Polania-Sandoval C, Claudio-Medina Y, Morales-Arroyo H, Erben Y.",
    journal: "Annals of Vascular Surgery — Brief Reports and Innovations",
    year: 2024,
    doi: "https://doi.org/10.1016/j.avsurg.2024.100319",
    type: "Case Report + Literature Review",
    summary:
      "A 63-year-old woman with severe vascular occlusive disease and acute-on-chronic mesenteric ischemia underwent ROMS after antegrade approaches were anatomically impossible. Literature review of 6 studies (210 patients) showed 92.9% technical success, 4.3% conversion to bypass, and 29.5% 30-day mortality. ROMS is ideal when laparotomy is already required for bowel assessment, or when antegrade endovascular access is not feasible due to severe aortic/iliac disease.",
  },
];

export const overview = {
  definition:
    "Acute mesenteric ischemia (AMI) is a life-threatening vascular emergency caused by sudden interruption of blood supply to the intestine, leading to ischemia, cellular damage, and potentially irreversible intestinal necrosis if untreated.",
  incidence: "0.09–0.2% of all acute surgical admissions; 2–8.7 cases per 100,000 population",
  mortality: "50–70% overall; near-total fatality when intervention exceeds 24 hours; 0–10% with prompt revascularization",
  keyMessage:
    "Early diagnosis and timely intervention are the cornerstones of modern treatment. Every 6 hours of delay in diagnosis doubles mortality.",
  ageTrend:
    "Incidence increases exponentially with age. In patients ≥75 years, AMI is a more prevalent cause of acute abdomen than appendicitis. An 80-year-old has roughly 10× the risk of a 60-year-old.",
};

export const etiologies = [
  {
    type: "Mesenteric Arterial Embolism (MAE)",
    percentage: "~25–50% of cases",
    mechanism:
      "Emboli originate from the left atrium (AF), left ventricle (poor EF), or cardiac valves (endocarditis). Emboli lodge 3–10 cm distal to SMA origin, sparing proximal jejunum and colon.",
    riskFactors: [
      "Atrial fibrillation",
      "Recent MI / cardiac thrombi",
      "Mitral valve disease",
      "Left ventricular aneurysm",
      "Endocarditis",
      "Previous embolic disease",
      "Prosthetic valve",
    ],
    clinicalOnset: "Sudden strong abdominal pain, vomiting",
    vascularInvolvement: "Main artery or branches of SMA",
    trend: "Decreasing proportion due to modern anticoagulation for AF",
  },
  {
    type: "Mesenteric Arterial Thrombosis (MAT)",
    percentage: "~15–40% of cases",
    mechanism:
      "Usually associated with pre-existing chronic atherosclerotic disease leading to critical stenosis. Thrombosis typically occurs at the origin of visceral arteries. Many patients have history of chronic mesenteric ischemia (postprandial pain, weight loss, food fear).",
    riskFactors: [
      "Diffuse atherosclerotic disease",
      "Vasculitis",
      "Mesenteric dissection",
      "Mycotic aneurysm",
      "Anticancer drugs (toremifene)",
      "Oral contraceptives and progestins",
      "Protein S deficiency",
    ],
    clinicalOnset: "Progressive or sudden abdominal pain, vomiting, diarrhea and/or melena",
    vascularInvolvement: "Celiac trunk, SMA, IMA origins",
    trend: "Increasing proportion, possibly due to aging population and atherosclerosis",
  },
  {
    type: "Non-Occlusive Mesenteric Ischemia (NOMI)",
    percentage: "~20–25% of cases",
    mechanism:
      "SMA vasoconstriction associated with low splanchnic blood flow. Typically occurs in critically ill patients with severe coexisting illness, commonly cardiac failure precipitated by sepsis. Hypovolemia and vasoconstrictive agents may precipitate NOMI.",
    riskFactors: [
      "Cardiac failure",
      "Low flow states",
      "Vasopressor use (norepinephrine, epinephrine)",
      "Hemodialysis",
      "Cardiac surgery (cardiopulmonary bypass)",
      "Burn",
      "Resuscitated cardiac arrest",
      "Abdominal compartment syndrome",
    ],
    clinicalOnset: "Progressive pain, mild; often undetectable in sedated/ventilated ICU patients (~25%)",
    vascularInvolvement: "Stenosis of SMA (vasoconstriction without occlusion)",
    trend: "Increasing due to more critically ill patients and improved ICU care",
  },
  {
    type: "Mesenteric Venous Thrombosis (MVT)",
    percentage: "~5–15% of cases",
    mechanism:
      "Attributed to Virchow's triad: stagnant blood flow, hypercoagulability, and endothelial damage. In young patients, 36% occur without obvious cause. Inflammatory processes (pancreatitis, IBD), surgical trauma (splenectomy, bariatric surgery), and hypercoagulability disorders contribute.",
    riskFactors: [
      "History of recent surgery",
      "Deep vein thrombosis",
      "Oral contraceptives and progestins",
      "Pregnancy",
      "Malignancy",
      "Pancreatitis, hepatitis, diverticulitis, cholecystitis",
      "Nephrotic syndrome, cirrhosis, portal hypertension",
      "Factor V Leiden, protein S/C deficiency, antithrombin deficiency",
      "Antiphospholipid syndrome",
    ],
    clinicalOnset: "Nonspecific GI symptoms, abdominal distension, worsening general condition",
    vascularInvolvement: "Superior mesenteric vein, progression to portal vein",
    trend: "Stable; inherited and acquired thrombophilias are major contributors",
  },
];

export const clinicalPresentation = {
  cardinalFeature:
    "Severe abdominal pain out of proportion to physical examination findings — the classic presentation of early AMI.",
  symptoms: [
    { symptom: "Abdominal pain", frequency: "95%" },
    { symptom: "Nausea", frequency: "44–93%" },
    { symptom: "Vomiting", frequency: "35–80%" },
    { symptom: "Diarrhea", frequency: "35–48%" },
    { symptom: "Blood per rectum", frequency: "16%" },
    { symptom: "Fever", frequency: "With progression" },
  ],
  triad: "Abdominal pain + fever + hemoccult-positive stool (approximately one-third of patients)",
  evolvingPresentation:
    "The classic 'pain out of proportion' is becoming less common. 'Acute on chronic' presentations are more typical and probably underdiagnosed. Patients with symptomatic chronic mesenteric ischemia are at high risk of in-hospital AMI.",
  covid19:
    "AMI should be suspected in COVID-19 patients with nausea, vomiting, diarrhea, abdominal pain, and distension due to hypercoagulability and hypoperfusion. COVID-associated AMI has poor prognosis with diagnostic delay.",
  peritonitisSign:
    "If physical examination demonstrates signs of peritonitis, there is likely irreversible intestinal ischemia with bowel necrosis. Ischemia starts from mucosa toward serosa — initially severe pain without clinical findings.",
  nomiPresentation:
    "In NOMI, unexplained abdominal distension or GI bleeding may be the only signs. Right-sided abdominal pain with maroon/bright red blood in stool is highly suggestive. In ICU patients, new organ failure, increased vasoactive support, or nutrition intolerance should raise suspicion.",
};

export const diagnosis = {
  cta: {
    title: "CT Angiography (CTA) — Gold Standard",
    recommendation: "Strong recommendation based on high-quality evidence (1A)",
    sensitivity: "93%",
    specificity: "100%",
    ppv: "100%",
    npv: "94%",
    keyPoints: [
      "Delay in diagnosis is the dominant factor for high mortality (30–70%)",
      "Every 6 hours of delay in CTA doubles mortality",
      "Multi-detector CTA has replaced formal angiography as diagnostic study of choice",
      "Should be performed without delay in any patient with suspicion for AMI",
      "CTA should be performed despite acute kidney injury — consequences of missed diagnosis are far more detrimental",
      "Oral contrast is NOT indicated and may be harmful",
    ],
    protocol: [
      "Pre-contrast scans: detect vascular calcification, hyper-attenuating intravascular thrombus, intramural hemorrhage",
      "Arterial and venous phases: demonstrate thrombus in mesenteric arteries/veins, abnormal bowel wall enhancement, embolism/infarction of other organs",
      "Multiplanar reconstructions (MPR): assess origin of mesenteric arteries",
    ],
    necrosisPredictors: [
      "Bowel loop dilatation",
      "Pneumatosis intestinalis",
      "SMV thrombosis",
      "Free intraperitoneal fluid",
      "Portal vein thrombosis",
      "Splenic vein thrombosis",
    ],
  },
  laboratory: {
    title: "Laboratory Tests",
    recommendation: "Weak recommendation based on moderate-quality evidence (2B)",
    keyPoints: [
      "No laboratory parameters are sufficiently accurate to conclusively identify or exclude ischemic/necrotic bowel",
      "Elevated L-lactate, leukocytosis, and D-dimer may assist in corroborating clinical suspicion",
      ">90% of patients have elevated leukocyte count",
      "Metabolic acidosis with elevated lactate in 88%",
      "Lactate >2 mmol/L associated with irreversible ischemia (HR 4.1, 95% CI 1.4–11.5)",
      "D-dimer >0.9 mg/L: sensitivity 60%, specificity 82%, accuracy 79%",
      "Normal D-dimer effectively rules out intestinal ischemia",
    ],
    biomarkers: [
      { name: "L-lactate", sensitivity: "39–98%", specificity: "17–96%", notes: "Limited for early detection; rises in advanced ischemia" },
      { name: "D-dimer", sensitivity: "84.6–100%", specificity: "18–78.6%", notes: "Independent risk factor; reflects ongoing clot formation and fibrinolysis" },
      { name: "CRP", sensitivity: "92.86%", specificity: "69.23%", notes: "Cut-off 19.4 mg/L; effective for diagnosing AMI and predicting progression" },
      { name: "I-FABP (plasma)", sensitivity: "15–100%", specificity: "40–100%", notes: "Mucosal-derived; promising but conflicting data" },
      { name: "I-FABP (urinary)", sensitivity: "81.3–91.7%", specificity: "70–89%", notes: "More consistent performance than plasma" },
      { name: "Citrulline", sensitivity: "39–56%", specificity: "84–100%", notes: "Conflicting findings across studies" },
      { name: "Adropin", sensitivity: "65%", specificity: "70%", notes: "Cut-off 108 ng/L; higher in AMI vs non-AMI abdominal pain" },
      { name: "HIF-1α", sensitivity: "75%", specificity: "70%", notes: "Cut-off 28 ng/L; elevated in AMI patients" },
    ],
  },
  plainXray: {
    title: "Plain X-ray",
    recommendation: "Strong recommendation against — based on moderate-quality evidence (1B)",
    notes: "Not recommended. A negative radiograph does not exclude mesenteric ischemia. Only becomes positive when bowel infarction with perforation develops (free intraperitoneal air).",
  },
  other: {
    duplex: "Limited role in AMI but may help in chronic cases or monitoring bowel peristalsis/fluid",
    mra: "Established for chronic mesenteric ischemia and functional assessment; limited in emergency setting",
    angiography: "Can differentiate occlusive, embolic, thrombotic from non-occlusive AMI; largely replaced by CTA",
  },
};

export const management = [
  {
    number: 1,
    title: "Clinical Suspicion",
    recommendation:
      "Severe abdominal pain out of proportion to physical examination findings should be assumed to be AMI until disproven.",
    grade: "Strong (1C)",
    icon: "🔍",
  },
  {
    number: 2,
    title: "Risk Factor Assessment",
    recommendation:
      "Clinical scenario and risk factors differentiate AMI as embolic, thrombotic, NOMI, or venous thrombosis.",
    grade: "Weak (1C)",
    icon: "📋",
  },
  {
    number: 3,
    title: "CTA Without Delay",
    recommendation:
      "CTA should be performed without delay in any patient with suspicion for AMI. Sensitivity 93%, specificity 100%.",
    grade: "Strong (1A)",
    icon: "🖥️",
  },
  {
    number: 4,
    title: "Fluid Resuscitation",
    recommendation:
      "Fluid resuscitation should commence immediately to enhance visceral perfusion. Correct electrolyte abnormalities. Nasogastric decompression initiated.",
    grade: "Strong (1B)",
    icon: "💧",
  },
  {
    number: 5,
    title: "Broad-Spectrum Antibiotics",
    recommendation:
      "Broad-spectrum antibiotics should be immediately administered due to high risk of infection from mucosal barrier loss and bacterial translocation. Administer for at least 4 days in immunocompetent stable patients.",
    grade: "Strong (1C)",
    icon: "💊",
  },
  {
    number: 6,
    title: "Anticoagulation",
    recommendation:
      "Initiate anticoagulation with unfractionated heparin. Effective and easy to manage, especially in patients with acute kidney failure.",
    grade: "Strong (1B)",
    icon: "🩸",
  },
  {
    number: 7,
    title: "Surgical Intervention",
    recommendation:
      "Prompt laparoscopy/laparotomy for patients with overt peritonitis. Goals: re-establish blood supply, resect non-viable regions, preserve viable bowel.",
    grade: "Strong (1C)",
    icon: "🔪",
  },
  {
    number: 8,
    title: "Endovascular Revascularization",
    recommendation:
      "Endovascular procedures are the primary option for arterial occlusion when sufficient expertise is available. Associated with lower mortality (24.9% vs 39.3%) and lower bowel resection rates vs open surgery.",
    grade: "Strong (1C)",
    icon: "🧵",
  },
  {
    number: 9,
    title: "Damage Control Surgery",
    recommendation:
      "DCS with temporary abdominal closure is important for patients requiring intestinal resection, allowing reassessment of bowel viability. Planned second-look within 24–48 hours.",
    grade: "Strong (1B)",
    icon: "🚑",
  },
  {
    number: 10,
    title: "MVT Management",
    recommendation:
      "Mesenteric venous thrombosis can often be treated with continuous infusion of unfractionated heparin. Surgery only for peritonitis signs.",
    grade: "Strong (1B)",
    icon: "💉",
  },
  {
    number: 11,
    title: "NOMI Management",
    recommendation:
      "Focus on correcting underlying cause and improving mesenteric perfusion. Infarcted bowel should be resected promptly. Vasodilator therapy (papaverine, PGE1) may reduce mortality.",
    grade: "Strong (1C)",
    icon: "❤️",
  },
  {
    number: 12,
    title: "Postoperative ICU Care",
    recommendation:
      "Directed toward improved intestinal perfusion and prevention of multiple organ failure. Combination of noradrenaline and dobutamine preferred over vasopressin. Continue broad-spectrum antibiotics and anticoagulation.",
    grade: "Strong (1C)",
    icon: "🏥",
  },
  {
    number: 13,
    title: "Multidisciplinary Center",
    recommendation:
      "Treatment is optimal in a dedicated 'intestinal stroke center' using a focused care bundle and multidisciplinary team. 30-day survival of 95% reported in dedicated centers.",
    grade: "Strong (1C)",
    icon: "🤝",
  },
];

export const endovascularTechniques = [
  {
    technique: "Aspiration Embolectomy",
    advantages: "Lower mortality; repeat procedures possible",
    challenges: "Patients without peritonitis only",
  },
  {
    technique: "SMA Thrombolysis",
    advantages: "Thrombus dissolution",
    challenges: "Bleeding complications; laparotomy required in 38%; contraindicated with recent surgery, trauma, cerebrovascular/GI bleeding, uncontrolled hypertension",
  },
  {
    technique: "Antegrade Stenting",
    advantages: "Direct stent placement via femoral access",
    challenges: "Risk of dissection; unfavorable artery angulation",
  },
  {
    technique: "Retrograde Stenting (ROMS)",
    advantages: "Hybrid approach; shorter operative time; patency 76–88%; avoids bypass when necrotic bowel present",
    challenges: "Laparotomy necessary; success rate ~94%",
  },
];

export const outcomes = {
  endovascularVsOpen: {
    endovascularMortality: "24.9% (30-day)",
    openSurgeryMortality: "39.3% (30-day)",
    bowelResectionRate: "Significantly lower with endovascular (OR 0.45)",
    fiveYearSurvival: "40% endovascular vs 30% open vascular surgery",
    technicalSuccess: "94% for endovascular intervention",
    unplannedSurgeryRate: "40% after endovascular therapy",
  },
  nomiOutcomes: {
    mortality: "50–85% in patients requiring surgery for peritonitis",
    vasodilatorBenefit: "Papaverine/PGE1 associated with significantly lower in-hospital mortality and need for abdominal surgery",
  },
  shortBowelSyndrome: {
    prevalence: "Results from extensive bowel resection",
    management: "GLP-2 analog teduglutide reduces TPN dependence and improves quality of life",
    restorationSurgery: "Restoration of digestive continuity should be attempted when feasible",
    transplantation: "Early referral for intestinal transplantation if reconstruction not feasible",
  },
  surveillance: {
    imaging: "CTA or duplex ultrasound within 6 months, then at 1, 6, 12 months, and annually",
    anticoagulation: "6 months minimum; lifelong for hypercoagulability; clopidogrel 6 months + lifelong ASA after stenting",
    restenosisRisk: "AMI after revascularization accounts for 6–8% of late deaths",
  },
};

export const ischemiaReperfusion = {
  title: "Intestinal Ischemia-Reperfusion (IIR) Injury",
  riskRate: "44% risk after arterial AMI revascularization",
  mechanism:
    "Reperfusion triggers inflammatory-oxidative cascades that disrupt mucosal barriers and enable bacterial translocation, progressing to SIRS and MODS.",
  keyPathways: [
    "Endothelial protease-activated receptor 1 (F2r) mediates leukocyte adhesion and NET formation",
    "Endothelial P-selectin interactions promote vascular remodeling and thrombosis",
    "Fibrinogen deposition in microvasculature activates inflammatory cascades via platelet-endothelial adhesion",
    "Platelet P-selectin amplifies inflammation via P-selectin glycoprotein ligand-1 on myeloid cells",
  ],
  microbiotaRole:
    "Gut microbiota modulates IIR through Toll-like receptor (TLR) signaling. TLR4 suppression reduces NETosis hyperreactivity. TLR4 knockout attenuates IIR and acute lung injury. TLR3 deletion similarly protects against IIR.",
};

export const anatomy = {
  bloodSupply:
    "GI system receives blood via three main arteries: celiac, superior mesenteric (SMA), and inferior mesenteric (IMA) arteries.",
  collaterals: [
    "CA-SMA connections via pancreaticoduodenal arteries",
    "SMA-IMA anastomoses through marginal colonic and Riolan arches",
    "Additional collaterals via Barkow and Buehler arcs",
  ],
  tolerance: "Small intestine tolerates 75% blood flow reduction for 12 hours; complete occlusion causes irreversible ischemia within 6 hours",
  stenosisThreshold: "Mesenteric artery stenosis >70% augments collateral circulation and flow rates",
  vulnerability: "Jejunal vasculature (fewer arcades, longer straight arteries) is more susceptible than ileal networks",
  colonicResistance: "Colonic mucosa shows greater ischemic resistance but limited regenerative capacity",
};

export const caseInsight = {
  title: "Endovascular-First Strategy: Recanalize Before Laparotomy",
  source: "Suzuki et al. (2020) — International Journal of Surgery Case Reports",
  approach: "Endovascular-First (Antegrade)",
  scenario:
    "A 79-year-old man presented with 6 hours of periumbilical pain, rigidity, guarding, and rebound tenderness. History of recurrent postprandial dull epigastric pain (chronic mesenteric ischemia symptoms). CT showed portal venous gas and complete SMA occlusion — acute-on-chronic mesenteric ischemia (ACMI) with suspected bowel necrosis.",
  keyDecision:
    "Endovascular recanalization was performed BEFORE laparotomy — reversing the traditional sequence of 'operate first, revascularize later'. The goal: restore blood flow to borderline ischemic bowel before surgical assessment, potentially reducing resection extent.",
  procedure: [
    { step: "Celiac angiography", detail: "Revealed collateral vessels from celiac artery to distal SMA (confirming chronic occlusion with collateral formation)" },
    { step: "Guidewire traversal", detail: "0.035-inch Terumo guidewire advanced through the chronic SMA occlusion" },
    { step: "Sheath placement", detail: "Destination guiding sheath placed via Amplatz Super Stiff exchange wire" },
    { step: "Direct stenting", detail: "6mm × 80mm LifeStent Solo deployed WITHOUT predilation — saves time and reduces distal embolization risk" },
    { step: "Recanalization achieved", detail: "Puncture-to-recanalization time: 59 minutes" },
    { step: "Laparotomy", detail: "60cm ischemic bowel (jejunum to ileum) resected without anastomosis; open abdomen management" },
    { step: "Second-look (48h)", detail: "No further resection needed — bowel anastomosis performed" },
  ],
  insights: [
    {
      title: "Revascularize before resecting",
      text: "Performing endovascular recanalization prior to laparotomy restores blood flow to borderline ischemic bowel, potentially reducing the extent of resection. In this case, only 60cm required resection and the second-look needed no additional bowel removal.",
    },
    {
      title: "Direct stenting > predilation",
      text: "Direct stenting without predilation saves critical time to recanalization and reduces the risk of distal embolization — a key concern when manipulating chronic occlusions where thrombus may be present.",
    },
    {
      title: "Differentiate acute vs acute-on-chronic",
      text: "ACMI patients have established collaterals from chronic occlusion, but symptomatic CMI means collaterals are insufficient. Revascularization is still necessary — the collateral supply alone cannot meet metabolic demands. The differential diagnosis between acute and acute-on-chronic occlusion determines the revascularization method (stenting/bypass vs embolectomy).",
    },
    {
      title: "Open abdomen for viability reassessment",
      text: "Temporary abdominal closure after initial resection allows second-look laparotomy at 24–48h to reassess bowel viability. Nearly 40% of second-look operations require further resection — but in this case, revascularization-first strategy meant no additional bowel was lost.",
    },
    {
      title: "Minimizing short bowel syndrome",
      text: "Every centimeter of bowel preserved matters. Extensive resection leads to short bowel syndrome requiring long-term TPN. By restoring perfusion first, borderline segments may recover — avoiding irreversible resection and preserving intestinal length.",
    },
  ],
  outcome:
    "Patient survived. 60cm resected at initial laparotomy. Second-look at 48h: no further resection needed, anastomosis performed. Discharged on dual antiplatelet therapy (aspirin + clopidogrel) for in-stent restenosis prevention.",
  protocol: {
    device: "6mm × 80mm LifeStent Solo (self-expanding stent)",
    timeToRecanalization: "59 minutes (puncture to recanalization)",
    anticoagulation: "Dual antiplatelet: aspirin 100mg daily + clopidogrel 75mg daily",
  },
};

export const romsData = {
  title: "Hybrid Approach: Retrograde Open Mesenteric Stenting (ROMS)",
  source: "Jeevaratnam et al. (2024) — Annals of Vascular Surgery",
  approach: "Hybrid (Open + Retrograde Endovascular)",
  scenario:
    "A 63-year-old woman with severe vascular occlusive disease (45-year smoking history, CAD, PAD, diabetes, hypertension) presented with acute-on-chronic mesenteric ischemia. Prior surgeries included CERAB with occluded right iliac limb, left-to-right fem-fem bypass, and left external iliac stenting. CT showed pneumoperitoneum, severe SMA stenosis with celiac and IMA occlusion, and severe aortic calcification. Antegrade approaches were anatomically impossible.",
  keyDecision:
    "ROMS was performed during a second-look laparotomy — combining open abdominal exploration for bowel assessment with retrograde endovascular stenting through the exposed SMA. This hybrid approach is ideal when laparotomy is already required AND antegrade endovascular access is not feasible.",
  procedure: [
    { step: "Exploratory laparotomy", detail: "General Surgery found adhesion bands which were released; no bowel perforation. Temporary closure for second-look within 24h." },
    { step: "Second-look laparotomy", detail: "No bowel discontinuity found. Vascular Surgery team proceeded with ROMS." },
    { step: "SMA exposure", detail: "SMA exposed and vessel loops placed around its branches" },
    { step: "Bovine pericardium patch", detail: "SMA patched with bovine pericardium due to very small caliber (rather than great saphenous vein harvest)" },
    { step: "Retrograde stenting", detail: "6mm Viabahn VBX stent (Gore Medical) deployed via micro-puncture access through the patched SMA, over a V18 wire. Stent placed proximal to replaced hepatic artery." },
    { step: "Doppler confirmation", detail: "Doppler ultrasound confirmed patency of all distal SMA branches" },
    { step: "Postoperative course", detail: "Tube feeds started POD1, extubated POD3, discharged POD8. Post-op CTA showed patent stent." },
  ],
  insights: [
    {
      title: "Laparotomy + stenting in one operation",
      text: "ROMS combines the advantage of direct bowel viability assessment with endovascular revascularization — no need for a separate endovascular procedure or aortic clamping. Operative time is shorter than open bypass (281 vs 332 minutes).",
    },
    {
      title: "When antegrade access fails",
      text: "ROMS is the fallback when femoral, brachial, or subclavian approaches are blocked by severe aortic/iliac calcification or occlusion. In this case, right arm access risked neurovascular embolic stroke, femoral access was blocked by iliac occlusion and severe aortic calcium, and left subclavian was occluded.",
    },
    {
      title: "Avoids prosthetic bypass in contaminated field",
      text: "When bowel is compromised, the surgical field may be contaminated. ROMS avoids placing prosthetic bypass grafts in this setting — a significant advantage over open surgical bypass.",
    },
    {
      title: "Bovine pericardium patch for small-caliber SMA",
      text: "When the SMA is very small, a bovine pericardium patch angioplasty can enlarge the vessel before retrograde stent access — a technical innovation for challenging anatomy.",
    },
    {
      title: "Literature review evidence",
      text: "Across 6 studies and 210 patients: technical success 90.7–92.9%, conversion to bypass 4.3–7.2%, 30-day mortality 23.7–29.5% (34.2% for AMI specifically). Primary patency at 1 year: 51.4–92%. One-year survival: 50–70%.",
    },
  ],
  outcome:
    "No in-hospital complications. Tube feeds POD1, extubated POD3, discharged POD8. Post-op CTA confirmed patent stent. Patient survived.",
  protocol: {
    device: "6mm Viabahn VBX stent (Gore Medical) + bovine pericardium patch angioplasty",
    access: "Retrograde via exposed SMA at laparotomy",
    anticoagulation: "Systemic heparinization intraoperatively; post-discharge antiplatelet regimen",
  },
  literatureReview: {
    totalPatients: 210,
    studies: 6,
    technicalSuccessSMA: "90.7%",
    technicalSuccessCeliacSMA: "92.9%",
    conversionToBypassSMA: "7.2%",
    conversionToBypassCeliacSMA: "4.3%",
    mortality30DaySMA: "23.7%",
    mortality30DayCeliacSMA: "29.5%",
    mortalityAMI: "34.2%",
    primaryPatency1Year: "51.4–92%",
    oneYearSurvival: "50–70%",
  },
};

export const approachComparison = {
  title: "When to Choose: Endovascular-First vs ROMS",
  intro:
    "Both approaches address the same problem — restoring SMA blood flow in AMI — but they differ fundamentally in sequence, access, and indication. The choice depends on anatomy, disease severity, and whether laparotomy is required.",
  approaches: [
    {
      name: "Endovascular-First (Antegrade)",
      source: "Suzuki et al. 2020",
      bestFor: [
        "ACMI with chronic SMA occlusion where collaterals are insufficient",
        "No peritonitis (or early peritonitis) — bowel viability not yet lost",
        "Feasible femoral or brachial antegrade access",
        "Goal: restore flow BEFORE laparotomy to minimize resection",
      ],
      advantages: [
        "Recanalization before laparotomy may salvage borderline bowel",
        "Minimally invasive — no laparotomy for recanalization step",
        "Direct stenting without predilation saves time (59 min in case)",
        "Less distal embolization risk with direct stenting",
      ],
      disadvantages: [
        "Cannot assess bowel viability during revascularization",
        "Requires feasible antegrade vascular access (femoral/brachial)",
        "If bowel is already necrotic, time spent on endovascular may delay resection",
        "Chronic occlusions may be difficult to cross antegrade",
      ],
      keyMetric: "59 min puncture-to-recanalization; 0cm additional resection at second-look",
    },
    {
      name: "ROMS (Hybrid Retrograde)",
      source: "Jeevaratnam et al. 2024",
      bestFor: [
        "Laparotomy already required for peritonitis or bowel assessment",
        "Antegrade access impossible (severe aortic/iliac calcification, subclavian occlusion)",
        "Need to visually confirm bowel viability during revascularization",
        "Contaminated field where prosthetic bypass is contraindicated",
      ],
      advantages: [
        "Direct bowel assessment in the same operation",
        "No aortic clamping needed — shorter operative time than bypass",
        "Avoids prosthetic bypass in contaminated field",
        "Works when all antegrade approaches are blocked",
        "Can patch small-caliber SMA before stenting",
      ],
      disadvantages: [
        "Requires laparotomy (open abdomen)",
        "Bowel already exposed — revascularization happens after visual assessment, not before",
        "Stent complications: migration, occlusion, kinking, SMA dissection",
        "Primary patency variable (51.4–92% at 1 year)",
      ],
      keyMetric: "90.7–92.9% technical success; 23.7–29.5% 30-day mortality; 50–70% 1-year survival",
    },
  ],
  decisionGuide:
    "Choose Endovascular-First when the patient does NOT have overt peritonitis and antegrade access is feasible — the goal is to restore flow before surgery to minimize resection. Choose ROMS when laparotomy is already mandated by peritonitis or when antegrade endovascular access is anatomically impossible — the hybrid approach lets you assess bowel and revascularize in one operation. In centers with hybrid OR capability, ROMS may be preferred for AMI with peritonitis, while endovascular-first suits ACMI without established necrosis.",
};