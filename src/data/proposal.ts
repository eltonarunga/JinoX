import { Database, ShieldCheck, Smartphone, type LucideIcon } from "lucide-react";

export const MVP_URL = "https://jinox-v1.vercel.app/";
export const MEDIUM_URL =
  "https://medium.com/@earunga/africa-has-3-5-billion-reasons-to-build-a-new-kind-of-ai-we-started-with-your-teeth-7cd3cff867e4";

export interface ProposalSection {
  readonly id: string;
  readonly navLabel: string;
  readonly tocNum: string;
  readonly tocLabel: string;
}

export interface CoverTag {
  readonly label: string;
  readonly active: boolean;
}

export interface StatItem {
  readonly num: string;
  readonly label: string;
}

export interface ProblemCell {
  readonly title: string;
  readonly stat: string;
  readonly desc: string;
}

export interface SolutionLayer {
  readonly num: string;
  readonly title: string;
  readonly desc: string;
  readonly outcome: string;
}

export interface FlywheelStep {
  readonly label: string;
  readonly highlight: boolean;
}

export interface MvpFeature {
  readonly icon: LucideIcon;
  readonly title: string;
  readonly desc: string;
}

export interface ImpactMetric {
  readonly domain: string;
  readonly area: string;
  readonly target: string;
  readonly category: string;
}

export interface EthicsItem {
  readonly title: string;
  readonly body: string;
}

export const SECTIONS: readonly ProposalSection[] = [
  { id: "executive-summary", navLabel: "Summary", tocNum: "01", tocLabel: "Executive Summary" },
  { id: "problem", navLabel: "Problem", tocNum: "02", tocLabel: "The Problem" },
  { id: "solution", navLabel: "Architecture", tocNum: "03", tocLabel: "Solution Architecture" },
  { id: "mvp", navLabel: "Live MVP", tocNum: "★", tocLabel: "Interactive Live MVP Prototype" },
  { id: "innovation", navLabel: "Innovation", tocNum: "04", tocLabel: "Scientific & Technical Innovation" },
  { id: "impact", navLabel: "Impact", tocNum: "05", tocLabel: "Expected Impact" },
  { id: "ethics", navLabel: "Ethics", tocNum: "06", tocLabel: "Responsible AI & Ethics Framework" }
];

export const COVER_TAGS: readonly CoverTag[] = [
  { label: "Foundational AI Model", active: true },
  { label: "Open Dataset", active: true },
  { label: "Digital Twin", active: true },
  { label: "Genomics", active: false },
  { label: "Low-Resource Deployment", active: false },
  { label: "Climate-Health Intelligence", active: false }
];

export const COVER_STATS: readonly StatItem[] = [
  { num: "3.5B", label: "People with oral disease" },
  { num: "1:50k", label: "Dentist ratio in Kenya" },
  { num: "$2M", label: "Requested budget" },
  { num: "24mo", label: "Implementation window" }
];

export const PROBLEM_CELLS: readonly ProblemCell[] = [
  {
    title: "Global Scale",
    stat: "3.5B",
    desc: "People affected by oral diseases, representing the most prevalent non-communicable disease cluster globally, yet remaining one of the least AI-resourced research domains."
  },
  {
    title: "Research Gap",
    stat: "0",
    desc: "Publicly available foundational AI models trained on African oral health data. Global models reflect Western patient demographics and clinical contexts."
  },
  {
    title: "Kenya Dentist Ratio",
    stat: "1:50k",
    desc: "One dentist per 50,000 people in Kenya vs. 1:1,500 globally recommended. AI-powered diagnostic tools are not a convenience; they are a necessity."
  },
  {
    title: "Dataset Inequality",
    stat: "<2%",
    desc: "Estimated proportion of global medical imaging datasets from Sub-Saharan Africa, creating systematic AI bias in any model applied to this population."
  }
];

export const KENYA_FACTS: readonly StatItem[] = [
  { num: "54M", label: "Kenya population: large, diverse, and understudied" },
  { num: "47", label: "Counties: geographic and environmental diversity for dataset breadth" },
  { num: "High", label: "Endemic fluorosis risk in Rift Valley, presenting a unique research signal" }
];

export const SOLUTION_LAYERS: readonly SolutionLayer[] = [
  {
    num: "1",
    title: "Pan-African Multimodal Dataset",
    desc: "Dental X-rays, intraoral images, clinical records, environmental data (fluoride, water quality, climate zone), and genomic markers collected across Kenyan counties and partner African institutions.",
    outcome: "→ Largest open oral health dataset in the Global South"
  },
  {
    num: "2",
    title: "Foundational AI Model",
    desc: "A multimodal foundation model trained simultaneously on imaging, structured clinical data, environmental signals, and genetic markers, representing the first of its kind for oral health.",
    outcome: "→ Diagnosis · Risk prediction · Treatment recommendation"
  },
  {
    num: "3",
    title: "Digital Twin Simulation Engine",
    desc: "Virtual models of oral cavity biology: tooth structure, gingival tissue, oral microbiome, and biochemical environment. Enables disease progression modeling and treatment simulation without patient risk.",
    outcome: "→ Hypothesis testing · Pre-clinical simulation"
  },
  {
    num: "4",
    title: "Genetic Risk Prediction",
    desc: "AI-driven genomic analysis to identify susceptibility variants for dental caries, periodontal disease, fluorosis, and developmental anomalies to drive personalized prevention in Kenya's diverse ethnic populations.",
    outcome: "→ Precision oral health for African genomes"
  },
  {
    num: "5",
    title: "Low-Resource AI Diagnostics",
    desc: "On-device and low-bandwidth diagnostic tools deployable via smartphone cameras, designed for Community Health Promoters (CHPs), rural dispensaries, and mission hospitals across Kenya's 47 counties.",
    outcome: "→ Reaches the last mile of oral health access"
  },
  {
    num: "6",
    title: "Climate-Health Intelligence",
    desc: "Integration of water quality (fluoride concentration), climate pattern data, and agricultural land use to model regional oral disease risk, connecting environmental science to clinical predictions at the county level.",
    outcome: "→ Predictive disease mapping for public health planning"
  }
];

export const FLYWHEEL_STEPS: readonly FlywheelStep[] = [
  { label: "Real-World Data", highlight: true },
  { label: "AI Model Training", highlight: false },
  { label: "Simulation & Discovery", highlight: false },
  { label: "Validated Predictions", highlight: false },
  { label: "Clinical Deployment", highlight: false },
  { label: "New Data", highlight: true }
];

export const MVP_FEATURES: readonly MvpFeature[] = [
  {
    icon: Smartphone,
    title: "Mobile-Optimized Capture",
    desc: "Calibrated for low-cost Android cameras operated by Community Health Promoters (CHPs) with offline fallback."
  },
  {
    icon: Database,
    title: "Environmental Integration",
    desc: "Incorporates groundwater fluoride indicators across Kenyan rift counties (Nakuru, Baringo, Kiambu)."
  },
  {
    icon: ShieldCheck,
    title: "Clinical Decision Support",
    desc: "Generates assistive confidence probabilities adhering to KMPDC clinical oversight guidelines."
  }
];

export const IMPACT_METRICS: readonly ImpactMetric[] = [
  {
    domain: "Dataset",
    area: "Annotated patient records, images, genomic + environmental data",
    target: "50,000+ records",
    category: "Data Science"
  },
  {
    domain: "AI Accuracy",
    area: "Diagnostic accuracy on internal validation set",
    target: ">85% AUC",
    category: "AI Science"
  },
  {
    domain: "Publications",
    area: "Peer-reviewed scientific outputs from JinoX research",
    target: "6–10 papers",
    category: "Science Output"
  },
  {
    domain: "Clinical Deployment",
    area: "Kenyan facilities using JinoX diagnostic tools",
    target: "50+ facilities",
    category: "Health Equity"
  },
  {
    domain: "Patient Reach",
    area: "Patients screened using AI-assisted tools",
    target: "100,000+",
    category: "Clinical Impact"
  },
  {
    domain: "Open Access",
    area: "Researchers accessing open JinoX dataset + model via API",
    target: "200+ institutions",
    category: "Scientific Commons"
  },
  {
    domain: "Environmental",
    area: "Counties with fluorosis-climate risk maps generated",
    target: "20+ counties",
    category: "Climate-Health"
  }
];

export const ETHICS_SECTIONS: readonly EthicsItem[] = [
  {
    title: "Data Ethics",
    body: "All data collection will operate under Kenya Medical Research Institute (KEMRI) ethical approval and institutional IRB clearance. Patient consent is informed, opt-in, and multilingual (Swahili, English, relevant county languages). Data is pseudonymised at point of collection with strict access control tiers."
  },
  {
    title: "Bias Mitigation",
    body: "Dataset collection is stratified by county, age group, gender, and socioeconomic proxy to ensure representativeness across Kenya's demographic diversity. Model evaluation will include disaggregated performance metrics across these strata. No model will be deployed clinically until performance benchmarks are met across all demographic subgroups."
  },
  {
    title: "Clinical Oversight",
    body: "JinoX diagnostic tools are designed as clinical decision support instruments rather than autonomous diagnostic systems. Every AI output is presented as a probability score for clinician review. The system is designed in compliance with Kenya Medical Practitioners and Dentists Council (KMPDC) regulatory requirements."
  },
  {
    title: "Open Access",
    body: "All models, code, and de-identified datasets will be released under open licenses. Scientific outputs will be submitted to open-access journals. The Research API will be free for academic and non-commercial use globally to maximise the scientific commons value of the grant."
  }
];
