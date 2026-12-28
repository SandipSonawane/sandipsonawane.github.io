import React, { useState } from "react";
import DemoCard from "./DemoCard";

// The whole US healthcare system as one graph: ten players (including the
// patient) and the four kinds of things that move between them — money,
// care, data, and rules. Same nodes, four different sets of edges.

const NODES = [
  {
    id: "funders",
    label: "Employers & Taxpayers",
    sub: "the actual funders",
    cx: 112,
    cy: 44,
    w: 158,
    h: 50,
    color: "#64748b",
    role: "Where every healthcare dollar starts: wages diverted into benefits, and payroll and income taxes.",
    money:
      "They don't earn here — they spend. ~154M Americans get coverage at work (KFF); an average family premium ran $25,572 in KFF's 2024 survey, most of it employer-paid and all of it ultimately wages.",
    margin:
      "Health benefits are the second-largest line item after payroll for most large employers, growing faster than wages nearly every year.",
    data: "Eligibility files (X12 834) — who is covered, from when, under which plan. The denominator under every rate you will ever compute.",
    pressure:
      "Trend. Benefits teams are judged on next year's cost increase, which is why they keep buying new vendors from player 4.",
    chapters: "Chapters 1–2",
  },
  {
    id: "gov",
    label: "Government (CMS & States)",
    sub: "funder, payer, and rule-maker",
    cx: 648,
    cy: 44,
    w: 168,
    h: 50,
    color: "#475569",
    role: "Medicare (~67M), Medicaid (~72M at its 2023 peak), the ACA marketplaces — and the rulebook the private market copies.",
    money:
      "Collects payroll taxes and general revenue; pays plans a risk-adjusted PMPM (Medicare Advantage, managed Medicaid) or pays providers directly (traditional fee-for-service).",
    margin:
      "No margin — but its administered prices anchor everything: RAND's studies put commercial hospital rates near 2.5× Medicare for the same service.",
    data: "The country's largest publisher of health data: the NHE accounts, Medicare FFS research files, and AHRQ's HCUP and MEPS.",
    pressure:
      "Congress, the trust-fund solvency date, and a permanent argument about whether Medicare Advantage overpays.",
    chapters: "Chapters 2, 10",
  },
  {
    id: "payer",
    label: "Payers / Insurers",
    sub: "pool risk, price it, pay claims",
    cx: 380,
    cy: 128,
    w: 168,
    h: 50,
    color: "#2563eb",
    role: "UnitedHealthcare, Elevance, Aetna, Cigna, Humana, Centene, the Blues. Risk pooling, network contracting, adjudication, utilization management, care management.",
    money:
      "Premiums minus claims minus admin. On self-funded business they don't take the risk at all — they rent out the network and the claims system for an ASO fee.",
    margin:
      "Thin and capped: the ACA's MLR rule forces 85% of large-group premium out the door as care, and net margins at the big public carriers run in the low single digits.",
    data: "The richest longitudinal dataset in healthcare: every paid medical and pharmacy claim, per member, for years — wide across providers, shallow on clinical detail.",
    pressure:
      "The MLR cap is why the modern payer is really a holding company: growth has to come from the uncapped businesses it owns.",
    chapters: "Chapters 2, 9, 10",
  },
  {
    id: "healthsvc",
    label: "Health Services Cos.",
    sub: "the uncapped layer",
    cx: 112,
    cy: 172,
    w: 158,
    h: 50,
    color: "#7c3aed",
    role: "Optum, Evernorth Health Services, CVS Health Services, plus independents: care delivery, care and utilization management, behavioral health, specialty pharmacy, home-based assessments, analytics.",
    money:
      "Per-member-per-month fees, per-case fees, capitation for owned clinics, dispensing margin on specialty drugs, and software and data subscriptions — sold to sibling insurers, rival payers, and employers directly.",
    margin:
      "The whole point of the category: no MLR cap. UnitedHealth's Optum segment now earns more operating income than UnitedHealthcare does.",
    data: "Both a consumer and a vendor of data: it buys claims to build models and sells the models back — groupers, risk scores, chart-review NLP, de-identified real-world evidence.",
    pressure:
      "Nobody regulates 'health services' as a category; the insurer, provider, and pharmacy pieces are each regulated separately and the seams are where policy attention is heading.",
    chapters: "Chapters 1, 2, 5",
  },
  {
    id: "provider",
    label: "Providers",
    sub: "hospitals, physicians, labs",
    cx: 112,
    cy: 302,
    w: 158,
    h: 50,
    color: "#059669",
    role: "~6,100 hospitals, ~1M licensed physicians, plus ASCs, labs, imaging, home health, skilled nursing, hospice. They deliver care and bill it in codes.",
    money:
      "Fee-for-service: one DRG payment per inpatient stay, RVU-priced fees per physician service, plus value-based bonuses and, increasingly, capitation.",
    margin:
      "Operating margins run in the low single digits for most systems (Kaufman Hall's flash reports), which is why payer mix — commercial vs Medicare vs Medicaid — decides who survives.",
    data: "EHR clinical data: notes, labs, vitals, images. Deep on everything that happened inside their walls, blind to everything outside them.",
    pressure:
      "Denials, prior auth, labor costs, and consolidation. MedPAC's evidence is consistent: merging raises commercial prices without measurably raising quality.",
    chapters: "Chapters 3, 7",
  },
  {
    id: "pbm",
    label: "PBMs",
    sub: "run the pharmacy benefit",
    cx: 648,
    cy: 172,
    w: 158,
    h: 50,
    color: "#db2777",
    role: "CVS Caremark, Express Scripts, OptumRx — roughly 80% of US prescriptions between them (Drug Channels Institute). Formularies, rebates, pharmacy networks, real-time adjudication.",
    money:
      "Admin fees per claim, retained rebates (being legislated away for 2028), spread on generic reimbursement (shrinking), GPO fees (converting to flat fees), and — the real engine now, and the one no reform touches — dispensing margin from their own mail and specialty pharmacies.",
    margin:
      "A few dollars of gross profit per adjusted script, at billions of scripts. Drug Channels' analyses consistently put the majority of big-PBM gross profit in the owned-pharmacy line.",
    data: "Every fill in near-real time over NCPDP — days old, not months. The freshest, cleanest signal in healthcare data.",
    pressure:
      "Delinking in Part D and mandatory pass-through in the commercial market from 2028, FTC consent orders requiring net-based patient cost sharing, dozens of state PBM laws, and employers who now say in surveys that they want the rebate gone entirely.",
    chapters: "Chapters 5, 8",
  },
  {
    id: "pharmacy",
    label: "Pharmacies & Wholesalers",
    sub: "move the physical product",
    cx: 648,
    cy: 302,
    w: 168,
    h: 50,
    color: "#0891b2",
    role: "CVS, Walgreens, grocery and independent pharmacies at the counter; McKesson, Cencora, and Cardinal Health moving ~90% of drug volume behind them.",
    money:
      "Pharmacies: reimbursement per fill plus a dispensing fee, minus DIR/performance fees clawed back later. Wholesalers: a distribution margin measured in fractions of a percent, on enormous volume.",
    margin:
      "Among the thinnest in the system — which is why retail pharmacies chase front-of-store sales, vaccines, and clinical services, and why independents keep closing.",
    data: "The NCPDP transaction is born here, at the register. Dispense records, inventory, and days-supply — the raw material of every adherence measure.",
    pressure:
      "Reimbursement below acquisition cost on some generics, and PBM-owned mail and specialty pharmacies taking the profitable scripts.",
    chapters: "Chapters 5, 8",
  },
  {
    id: "manufacturer",
    label: "Drug Manufacturers",
    sub: "discover, make, price",
    cx: 648,
    cy: 428,
    w: 158,
    h: 50,
    color: "#ea580c",
    role: "Pfizer, Merck, Lilly, Novartis, and the generic makers. They set list prices, pay rebates, and live or die on the patent cliff.",
    money:
      "Sales to wholesalers at WAC, minus rebates, 340B discounts, and Medicaid best price. For competitive brand categories, net price is a fraction of list.",
    margin:
      "The highest in the system — big-cap pharma net margins commonly run 15–25% — against R&D costs Tufts CSDD has estimated near $2.6B per approved drug and a ~90% clinical failure rate.",
    data: "Trial data they generate, plus real-world evidence they buy: de-identified claims from IQVIA, Komodo, Optum, Merative.",
    pressure:
      "The IRA's Medicare price negotiation, biosimilar entry, and a rebate system that pushes list prices up even when net prices fall.",
    chapters: "Chapter 4",
  },
  {
    id: "referee",
    label: "Referees",
    sub: "FDA, state DOIs, NCQA, courts",
    cx: 330,
    cy: 442,
    w: 158,
    h: 50,
    color: "#57534e",
    role: "The FDA, state insurance and pharmacy boards, the FTC, the Joint Commission, NCQA, and — increasingly — plaintiffs' lawyers.",
    money:
      "Funded by appropriations, user fees (PDUFA), and accreditation fees. They earn nothing from the flows they govern, which is the point.",
    margin:
      "Their leverage isn't money, it's permission: market authorization, licensure, accreditation, and the ability to make a practice illegal.",
    data: "They compel it: FAERS adverse events, HEDIS submissions, quality reporting, price-transparency files, and the audit trails behind all of it.",
    pressure:
      "They regulate by silo — insurer, provider, pharmacy, device — while the industry has reorganized itself across those silos.",
    chapters: "Chapters 4, 9, 12",
  },
  {
    id: "patient",
    label: "Patient / Member",
    sub: "the only node that gets sick",
    cx: 380,
    cy: 276,
    w: 152,
    h: 62,
    color: "#e11d48",
    role: "The person the whole machine is nominally for — and the only participant who is simultaneously the funder, the product, the data subject, and the risk.",
    money:
      "Pays four different ways: forgone wages, payroll deduction, cost sharing at the point of care, and taxes. Roughly 10% of national health spending is out-of-pocket — the visible tenth of what they actually fund.",
    margin:
      "No leverage in any negotiation on this map. Prices are set between institutions; the patient arrives after the contract is signed.",
    data: "Generates every record in the system and, until recently, could see almost none of it. Information blocking rules and FHIR patient APIs are slowly changing that.",
    pressure:
      "In any year, ~5% of people account for ~50% of spending (KFF, AHRQ's MEPS). Insurance exists because nobody knows in advance which group they're in.",
    chapters: "Every chapter",
  },
];

const BY_ID = Object.fromEntries(NODES.map((n) => [n.id, n]));

const LENSES = [
  {
    id: "money",
    label: "Money",
    color: "#16a34a",
    blurb:
      "Follow the arrows and you have the business model of every player. Note how much of it flows between companies that share a parent.",
  },
  {
    id: "care",
    label: "Care",
    color: "#3b82f6",
    blurb:
      "What the patient actually receives — and how many of these arrows come from institutions the patient never chose.",
  },
  {
    id: "data",
    label: "Data",
    color: "#a855f7",
    blurb:
      "Almost none of this data was created to be analyzed. It is billing exhaust, and every model in this book is trained on it.",
  },
  {
    id: "rules",
    label: "Rules",
    color: "#f59e0b",
    blurb:
      "Regulation follows the old silos — insurer, provider, pharmacy, device. The gaps between them are exactly where the industry reorganized.",
  },
];

const EDGES = [
  // ---- money -------------------------------------------------------------
  {
    lens: "money",
    from: "funders",
    to: "payer",
    bend: 0,
    label: "Premiums & ASO fees",
    detail:
      "Fully-insured employers buy coverage; self-funded employers pay their own claims and rent the network, claims system, and provider discounts for an administrative fee.",
  },
  {
    lens: "money",
    from: "funders",
    to: "gov",
    bend: -34,
    label: "Payroll & income taxes",
    detail:
      "Medicare's 2.9% payroll tax, plus general federal revenue and state budgets for Medicaid. Taxpayers are the single largest funder of American healthcare.",
  },
  {
    lens: "money",
    from: "gov",
    to: "payer",
    bend: 0,
    label: "Risk-adjusted capitation (PMPM)",
    detail:
      "CMS pays Medicare Advantage plans a county benchmark multiplied by each member's risk score; states pay Medicaid managed-care plans the same way. Documented sickness is revenue.",
  },
  {
    lens: "money",
    from: "gov",
    to: "provider",
    bend: -46,
    label: "Traditional Medicare & Medicaid FFS",
    detail:
      "For the roughly half of Medicare still in traditional fee-for-service, CMS pays providers directly — DRGs for stays, the RVU fee schedule for physician services.",
  },
  {
    lens: "money",
    from: "patient",
    to: "payer",
    bend: 0,
    label: "Premium share",
    detail:
      "The payroll deduction — about a quarter of the family premium in KFF's survey — plus the full premium, net of subsidies, for marketplace and individual coverage.",
  },
  {
    lens: "money",
    from: "patient",
    to: "provider",
    bend: 0,
    label: "Deductible & coinsurance",
    detail:
      "Cost sharing at the point of care. Average single deductibles now run near $1,800, and below that line the plan pays nothing at all.",
  },
  {
    lens: "money",
    from: "patient",
    to: "pharmacy",
    bend: 0,
    label: "Copays at the register",
    detail:
      "Computed by the PBM in the two seconds between the pharmacist hitting enter and the price appearing — the fastest adjudication in healthcare. The FTC's 2026 consent orders require that arithmetic to run on net cost rather than list by 2028, which is the reform patients will actually feel.",
  },
  {
    lens: "money",
    from: "payer",
    to: "provider",
    bend: 0,
    label: "Allowed amounts",
    detail:
      "The negotiated price, never the charge: billed $28,000 → allowed $9,400 is the ordinary ritual. RAND's transparency work puts commercial rates near 2.5× Medicare.",
  },
  {
    lens: "money",
    from: "payer",
    to: "pbm",
    bend: 0,
    label: "Drug spend + admin fees",
    detail:
      "The plan sponsor funds the drug cost and pays the PBM per-claim administrative fees. Historically the PBM also kept spread between what the plan paid and the pharmacy received. From 2028 this arrow carries the whole relationship — a flat per-member fee that moves with neither list price nor script volume.",
  },
  {
    lens: "money",
    from: "payer",
    to: "healthsvc",
    bend: 0,
    label: "Care management, UM, analytics fees",
    detail:
      "Money an insurer cannot keep as profit under the MLR rule becomes revenue at a sibling services company that has no such cap. This single arrow explains a decade of M&A.",
  },
  {
    lens: "money",
    from: "funders",
    to: "healthsvc",
    bend: 48,
    label: "Direct-to-employer contracts",
    detail:
      "Employers buy navigation, virtual care, musculoskeletal and diabetes programs, and behavioral carve-outs without routing through the insurer at all.",
  },
  {
    lens: "money",
    from: "pbm",
    to: "pharmacy",
    bend: 0,
    label: "Reimbursement per fill",
    detail:
      "An ingredient-cost benchmark plus a dispensing fee, minus DIR and performance fees clawed back months later — which is why a pharmacy often can't tell at the counter what a fill will finally earn. Cost-plus models (CVS CostVantage, Optum's cost-based PSAO terms) are replacing the benchmark with acquisition cost plus a defined markup.",
  },
  {
    lens: "money",
    from: "pharmacy",
    to: "manufacturer",
    bend: 0,
    label: "Drug purchases at list (WAC)",
    detail:
      "Through the wholesalers, who move ~90% of volume on a distribution margin measured in fractions of a percent.",
  },
  {
    lens: "money",
    from: "manufacturer",
    to: "pbm",
    bend: -190,
    label: "Rebates — flowing backward",
    detail:
      "The defining oddity of US drug pricing: to win formulary position, manufacturers raise list price and pay a bigger rebate, so gross prices rise while net prices flatten or fall. This is the one arrow on the map with an expiry date — the 2026 reform law delinks Part D pay from it in 2028, and the big three have all announced rebate-free or fee-based models (Chapter 5).",
  },
  {
    lens: "money",
    from: "pbm",
    to: "payer",
    bend: 46,
    label: "Rebate pass-through",
    detail:
      "Most large contracts already pass through nearly all rebates; from 2028 the reform law makes 100% mandatory within 90 days, auditable, with PBMs treated as ERISA service providers. Which is precisely why PBM economics had already moved to fees, owned pharmacies, and group purchasing organizations.",
  },
  {
    lens: "money",
    from: "healthsvc",
    to: "provider",
    bend: 0,
    label: "Salaries & capitation to owned clinics",
    detail:
      "UnitedHealth discloses roughly 90,000 employed or affiliated physicians. Money leaves the insurer as a medical cost and returns to the parent as services profit.",
  },

  // ---- care --------------------------------------------------------------
  {
    lens: "care",
    from: "provider",
    to: "patient",
    bend: 0,
    label: "Visits, procedures, admissions",
    detail:
      "The only arrow on this entire map that most patients think the system is made of.",
  },
  {
    lens: "care",
    from: "pharmacy",
    to: "patient",
    bend: 0,
    label: "Dispensed prescriptions",
    detail:
      "Around 6.7 billion prescriptions a year by IQVIA's count. The counter is where most people meet the pharmacy benefit for the first time.",
  },
  {
    lens: "care",
    from: "healthsvc",
    to: "patient",
    bend: 0,
    label: "Care management, home & virtual care",
    detail:
      "The nurse who calls after a discharge, the in-home assessment, the specialty-pharmacy coordinator, the app for back pain — usually employed by neither your insurer nor your hospital.",
  },
  {
    lens: "care",
    from: "payer",
    to: "patient",
    bend: 0,
    label: "Coverage, network, prior auth",
    detail:
      "The payer's actual product is a rulebook: who is in network, what is covered, what needs approval before it happens.",
  },
  {
    lens: "care",
    from: "pbm",
    to: "patient",
    bend: 0,
    label: "Formulary tier & step therapy",
    detail:
      "Which drug you get, and what it costs you, was decided months earlier in a formulary committee you will never hear about.",
  },
  {
    lens: "care",
    from: "gov",
    to: "patient",
    bend: 0,
    label: "Eligibility & entitlement",
    detail:
      "Medicare at 65 or by disability, Medicaid by income, marketplace subsidies by income band. Eligibility rules decide who is in the risk pool at all.",
  },
  {
    lens: "care",
    from: "manufacturer",
    to: "pharmacy",
    bend: 0,
    label: "Product, via wholesalers",
    detail: "The only flow on this map that moves atoms rather than promises.",
  },
  {
    lens: "care",
    from: "healthsvc",
    to: "provider",
    bend: 0,
    label: "Prior-auth decisions & post-acute placement",
    detail:
      "When a services company sits between payer and hospital, its criteria decide length of stay and where a patient goes next — the exact edge the naviHealth litigation is about.",
  },
  {
    lens: "care",
    from: "funders",
    to: "patient",
    bend: 0,
    label: "The menu you get to choose from",
    detail:
      "Your employer already picked the carrier, the networks, the number of plan options, and the deductible before open enrollment opened.",
  },

  // ---- data --------------------------------------------------------------
  {
    lens: "data",
    from: "provider",
    to: "payer",
    bend: 0,
    label: "837 claims: ICD-10, CPT/HCPCS, DRG",
    detail:
      "The most valuable dataset in the industry is a byproduct of billing. Nobody designed it for analysis; everybody analyzes it.",
  },
  {
    lens: "data",
    from: "pharmacy",
    to: "pbm",
    bend: 0,
    label: "NCPDP claims (NDC), in ~2 seconds",
    detail:
      "Real-time adjudication means pharmacy data lands in a warehouse in days, while medical claims take weeks to arrive and months to mature.",
  },
  {
    lens: "data",
    from: "pbm",
    to: "payer",
    bend: 46,
    label: "Pharmacy claim feed",
    detail:
      "Which is how a payer can see a diagnosis it was never billed for: the drug implies the condition long before the medical claim shows up.",
  },
  {
    lens: "data",
    from: "payer",
    to: "gov",
    bend: 0,
    label: "Encounters, HCC risk scores, HEDIS & Stars",
    detail:
      "How a plan documents its members' sickness sets its revenue, and how it scores on quality sets its bonus. Both are submitted as data files.",
  },
  {
    lens: "data",
    from: "provider",
    to: "patient",
    bend: 0,
    label: "Chart, portal, FHIR patient API",
    detail:
      "Information-blocking rules and the patient-access API mean the record is finally, legally, partly yours — a change whose consequences are still unfolding.",
  },
  {
    lens: "data",
    from: "healthsvc",
    to: "payer",
    bend: 0,
    label: "Risk scores, groupers, chart-review NLP",
    detail:
      "The groupers everyone runs (Optum's ERGs, Johns Hopkins ACG, 3M CRG) and the NLP that mines charts for risk-adjustable diagnoses are products sold by this layer.",
  },
  {
    lens: "data",
    from: "payer",
    to: "healthsvc",
    bend: 46,
    label: "Claims history for model building",
    detail:
      "The raw material flows one way and the model flows back — often between two subsidiaries of the same parent company.",
  },
  {
    lens: "data",
    from: "healthsvc",
    to: "manufacturer",
    bend: 100,
    label: "De-identified claims as real-world evidence",
    detail:
      "IQVIA, Komodo, Optum, Merative/MarketScan — de-identified under HIPAA's Expert Determination path and linked across sources by tokenization vendors.",
  },
  {
    lens: "data",
    from: "gov",
    to: "payer",
    bend: 0,
    label: "Payment files & published models",
    detail:
      "CMS publishes the risk-adjustment models, the benchmarks, and the research files — which is why so much of healthcare analytics is reimplementing government arithmetic.",
  },
  {
    lens: "data",
    from: "patient",
    to: "healthsvc",
    bend: 0,
    label: "Apps, devices, surveys, consent",
    detail:
      "Wearables, remote blood-pressure cuffs, and health apps mostly sit outside HIPAA entirely — a fact almost no patient realizes when they tap Accept.",
  },

  // ---- rules -------------------------------------------------------------
  {
    lens: "rules",
    from: "referee",
    to: "payer",
    bend: -120,
    label: "Solvency, MLR, network adequacy, parity",
    detail:
      "State insurance departments license and examine carriers; the ACA's MLR rule caps the margin; MHPAEA requires behavioral health coverage on par with medical.",
  },
  {
    lens: "rules",
    from: "referee",
    to: "provider",
    bend: 0,
    label: "Licensure, accreditation, EMTALA",
    detail:
      "State boards license clinicians, the Joint Commission accredits hospitals, and EMTALA obliges emergency departments to screen and stabilize regardless of ability to pay.",
  },
  {
    lens: "rules",
    from: "referee",
    to: "manufacturer",
    bend: 0,
    label: "FDA approval, labeling, pharmacovigilance",
    detail:
      "Approval and labeling, manufacturing inspections, REMS programs, and mandatory adverse-event reporting into FAERS.",
  },
  {
    lens: "rules",
    from: "referee",
    to: "pharmacy",
    bend: 0,
    label: "Boards of pharmacy, DEA",
    detail:
      "Dispensing standards, controlled-substance registration, and state prescription-drug monitoring programs.",
  },
  {
    lens: "rules",
    from: "referee",
    to: "pbm",
    bend: 0,
    label: "State PBM laws & FTC scrutiny",
    detail:
      "Dozens of states now license and regulate PBMs directly, and the FTC's 6(b) inquiry into the big three's rebate and pricing practices is ongoing.",
  },
  {
    lens: "rules",
    from: "referee",
    to: "healthsvc",
    bend: 0,
    label: "The unsettled frontier",
    detail:
      "No regulator supervises 'health services' as a category. Its insurer, provider, and pharmacy pieces are each regulated separately — and the seams are exactly where the profit sits.",
  },
  {
    lens: "rules",
    from: "gov",
    to: "payer",
    bend: 0,
    label: "Bids, Stars, RADV audits, prior-auth timelines",
    detail:
      "CMS is a customer that also writes the rulebook: bid rules, Star Ratings cut points, risk-adjustment audits, and the 2024 interoperability and prior-authorization rule.",
  },
  {
    lens: "rules",
    from: "gov",
    to: "provider",
    bend: -46,
    label: "Conditions of participation & the False Claims Act",
    detail:
      "Participation in Medicare comes with the rulebook every other payer copies — and the False Claims Act turns a documentation pattern into a treble-damages problem.",
  },
  {
    lens: "rules",
    from: "referee",
    to: "patient",
    bend: 0,
    label: "HIPAA rights, ACA protections, No Surprises Act",
    detail:
      "Guaranteed issue, no pre-existing-condition exclusions, an out-of-pocket maximum, and since 2022 protection from most surprise out-of-network bills.",
  },
];

// Point where a straight line from a node's center toward (tx, ty) leaves
// the node's box, with a little breathing room.
const exitPoint = (n, tx, ty, pad = 7) => {
  const dx = tx - n.cx;
  const dy = ty - n.cy;
  const hw = n.w / 2 + pad;
  const hh = n.h / 2 + pad;
  const sx = dx === 0 ? Infinity : hw / Math.abs(dx);
  const sy = dy === 0 ? Infinity : hh / Math.abs(dy);
  const s = Math.min(sx, sy);
  return [n.cx + dx * s, n.cy + dy * s];
};

// Quadratic curve between two boxes; `bend` pushes the control point
// perpendicular to the straight line so parallel edges don't overlap.
const geometry = (a, b, bend = 0) => {
  const dx = b.cx - a.cx;
  const dy = b.cy - a.cy;
  const len = Math.hypot(dx, dy) || 1;
  const qx = (a.cx + b.cx) / 2 + (-dy / len) * bend;
  const qy = (a.cy + b.cy) / 2 + (dx / len) * bend;
  const [x1, y1] = exitPoint(a, qx, qy);
  const [x2, y2] = exitPoint(b, qx, qy);
  const mid = [(x1 + 2 * qx + x2) / 4, (y1 + 2 * qy + y2) / 4];
  const ang = Math.atan2(y2 - qy, x2 - qx);
  const head = [0.4, -0.4]
    .map(
      (a2) => `${x2 - 13 * Math.cos(ang - a2)},${y2 - 13 * Math.sin(ang - a2)}`,
    )
    .join(" ");
  return {
    path: `M ${x1} ${y1} Q ${qx} ${qy} ${x2} ${y2}`,
    head: `${x2},${y2} ${head}`,
    mid,
  };
};

const SystemMapDemo = () => {
  const [lensId, setLensId] = useState("money");
  const [sel, setSel] = useState("patient");
  const [hover, setHover] = useState(null);

  const lens = LENSES.find((l) => l.id === lensId);
  const node = BY_ID[sel];
  const visible = EDGES.filter((e) => e.lens === lensId);
  const touching = visible.filter((e) => e.from === sel || e.to === sel);
  const hovered = hover !== null ? visible[hover] : null;

  return (
    <DemoCard
      title="The whole machine: ten players, four kinds of flow"
      caption="Same ten nodes every time. Switch the lens and the system turns into a different diagram — which is why people who work in one lens rarely recognize the others' description of the industry."
    >
      <div className="flex flex-wrap items-center gap-1 mb-2">
        {LENSES.map((l) => (
          <button
            key={l.id}
            onClick={() => {
              setLensId(l.id);
              setHover(null);
            }}
            className={`px-3 py-1 rounded-full text-xs font-bold border transition-all ${
              l.id === lensId
                ? "text-white border-transparent"
                : "border-base-300 opacity-60 hover:opacity-100"
            }`}
            style={l.id === lensId ? { background: l.color } : undefined}
          >
            {l.label}
          </button>
        ))}
        <span className="text-[11px] text-base-content/60 ml-1">
          {lens.blurb}
        </span>
      </div>

      <div className="overflow-x-auto">
        <svg
          viewBox="0 0 760 490"
          className="w-full min-w-[620px] text-base-content"
        >
          {visible.map((e, i) => {
            const a = BY_ID[e.from];
            const b = BY_ID[e.to];
            const g = geometry(a, b, e.bend);
            const on = e.from === sel || e.to === sel;
            const hot = hover === i;
            const op = hot ? 1 : on ? 0.85 : sel ? 0.2 : 0.4;
            return (
              <g
                key={`${e.from}-${e.to}-${i}`}
                onMouseEnter={() => setHover(i)}
                onMouseLeave={() => setHover(null)}
                style={{ cursor: "pointer" }}
              >
                <path
                  d={g.path}
                  fill="none"
                  stroke="transparent"
                  strokeWidth="14"
                />
                <path
                  d={g.path}
                  fill="none"
                  stroke={lens.color}
                  strokeOpacity={op}
                  strokeWidth={hot ? 3 : on ? 2.1 : 1.3}
                />
                <polygon points={g.head} fill={lens.color} fillOpacity={op} />
              </g>
            );
          })}

          {NODES.map((n) => {
            const active = n.id === sel;
            const linked =
              active || touching.some((e) => e.from === n.id || e.to === n.id);
            return (
              <g
                key={n.id}
                onClick={() => setSel(n.id)}
                style={{ cursor: "pointer" }}
              >
                <rect
                  x={n.cx - n.w / 2}
                  y={n.cy - n.h / 2}
                  width={n.w}
                  height={n.h}
                  rx="9"
                  fill={n.color}
                  opacity={active ? 1 : linked ? 0.92 : 0.58}
                  stroke={active ? n.color : "none"}
                  strokeWidth="3"
                  strokeOpacity="0.35"
                />
                <text
                  x={n.cx}
                  y={n.cy - 3}
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="700"
                  fill="white"
                >
                  {n.label}
                </text>
                <text
                  x={n.cx}
                  y={n.cy + 11}
                  textAnchor="middle"
                  fontSize="8.5"
                  fill="white"
                  opacity="0.8"
                >
                  {n.sub}
                </text>
              </g>
            );
          })}

          {hovered &&
            (() => {
              const g = geometry(
                BY_ID[hovered.from],
                BY_ID[hovered.to],
                hovered.bend,
              );
              const w = hovered.label.length * 5.3 + 14;
              return (
                <g pointerEvents="none">
                  <rect
                    x={g.mid[0] - w / 2}
                    y={g.mid[1] - 10}
                    width={w}
                    height="20"
                    rx="5"
                    className="fill-base-100"
                    stroke={lens.color}
                    strokeOpacity="0.5"
                  />
                  <text
                    x={g.mid[0]}
                    y={g.mid[1] + 4}
                    textAnchor="middle"
                    fontSize="9.5"
                    fontWeight="600"
                    className="fill-current"
                  >
                    {hovered.label}
                  </text>
                </g>
              );
            })()}
        </svg>
      </div>

      <div className="mt-2 grid md:grid-cols-2 gap-3">
        <div className="p-3 rounded-lg border border-base-300 bg-base-200/50">
          <div className="flex items-baseline gap-2 mb-1">
            <span className="text-sm font-bold" style={{ color: node.color }}>
              {node.label}
            </span>
            <span className="text-[10px] text-base-content/50">
              {node.chapters}
            </span>
          </div>
          <p className="text-xs text-base-content/80 mb-2">{node.role}</p>
          {[
            ["How it makes money", node.money, "text-success"],
            ["Margin reality", node.margin, "text-warning"],
            ["Data it emits", node.data, "text-info"],
            ["What squeezes it", node.pressure, "text-error"],
          ].map(([head, body, cls]) => (
            <div key={head} className="mb-1.5">
              <span
                className={`text-[10px] font-bold uppercase tracking-widest ${cls}`}
              >
                {head}
              </span>
              <p className="text-xs text-base-content/80">{body}</p>
            </div>
          ))}
        </div>

        <div>
          <div className="text-[10px] font-bold uppercase tracking-widest text-base-content/50 mb-1">
            {touching.length} {lens.label.toLowerCase()} connection
            {touching.length === 1 ? "" : "s"} — click a partner to walk the map
          </div>
          <div className="space-y-1">
            {touching.map((e) => {
              const outbound = e.from === sel;
              const other = BY_ID[outbound ? e.to : e.from];
              const i = visible.indexOf(e);
              return (
                <button
                  key={`${e.from}-${e.to}`}
                  onClick={() => setSel(other.id)}
                  onMouseEnter={() => setHover(i)}
                  onMouseLeave={() => setHover(null)}
                  className={`w-full text-left p-2 rounded-lg border transition-all ${
                    hover === i
                      ? "border-base-content/30 bg-base-200"
                      : "border-base-300 hover:bg-base-200/60"
                  }`}
                >
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span
                      className="text-[10px] font-bold px-1.5 py-0.5 rounded"
                      style={{
                        background: `${lens.color}22`,
                        color: lens.color,
                      }}
                    >
                      {outbound ? "→ to" : "← from"} {other.label}
                    </span>
                    <span className="text-xs font-bold">{e.label}</span>
                  </div>
                  <p className="text-[11px] text-base-content/70 mt-0.5">
                    {e.detail}
                  </p>
                </button>
              );
            })}
            {touching.length === 0 && (
              <p className="text-xs text-base-content/60 p-2">
                Nothing flows to or from {node.label} in this lens — which is
                itself the lesson. Switch lenses to see where it participates.
              </p>
            )}
          </div>
        </div>
      </div>
    </DemoCard>
  );
};

export default SystemMapDemo;
