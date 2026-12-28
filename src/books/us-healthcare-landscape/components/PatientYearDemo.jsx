import React, { useState } from "react";
import DemoCard from "./DemoCard";

// One member, one year, every player. Walk Maria's year and watch each
// institution from the system map take its turn — and its cut.

const STEPS = [
  {
    month: "January",
    title: "Enrollment",
    patient:
      "Maria, 58, a warehouse supervisor with type 2 diabetes and hypertension, picks the PPO at open enrollment: $2,000 deductible, 20% coinsurance, $6,000 out-of-pocket maximum. Her share of the premium is about $1,450 for the year, deducted from her paychecks.",
    players: ["Employer", "Payer (as ASO administrator)", "Health services"],
    money:
      "Her employer is self-funded: it pays its own claims and rents the insurer's network, claims system, and discounts for an administrative fee. The insurer bears none of Maria's risk — a distinction that changes whose incentives she is standing inside.",
    data: "An X12 834 eligibility file creates her coverage span. Every rate anyone computes about Maria for the rest of this year has that span as its denominator.",
    chapter: "Chapter 2",
  },
  {
    month: "February",
    title: "A primary care visit",
    patient:
      "Fifteen minutes with her PCP, a blood draw, and a printout she doesn't read. Two weeks later a bill arrives for $210 — the full amount, because her deductible hasn't been met.",
    players: ["Provider", "Payer", "Patient"],
    money:
      "Billed $340, allowed $210 under the contract, plan pays $0, Maria pays $210. The $130 difference is a contractual adjustment that never existed as money.",
    data: "An 837P claim carrying ICD-10 E11.9 (type 2 diabetes without complications) and I10 (hypertension), CPT 99214 for the visit, plus lab CPTs. Her A1c of 9.2 exists as a LOINC-coded value in the lab's system and the EHR — but not on the claim. The payer will know the test happened and never know the result.",
    chapter: "Chapters 6, 7, 9",
  },
  {
    month: "March",
    title: "The pharmacy counter",
    patient:
      "Metformin and lisinopril, $10 at the register, thirty seconds of waiting.",
    players: ["Pharmacy", "PBM", "Wholesaler", "Manufacturer"],
    money:
      "The PBM adjudicates in about two seconds, tells the pharmacy what to collect, and reimburses it later at an ingredient-cost benchmark plus a dispensing fee — minus performance fees clawed back months afterward. Generics are pennies of margin at enormous volume.",
    data: "An NCPDP transaction with an 11-digit NDC, days supply, and fill date. Roll those fill dates up and you have adherence; that is the whole basis of the PDC measure.",
    chapter: "Chapters 5, 8",
  },
  {
    month: "April",
    title: "Escalation and prior authorization",
    patient:
      "Her A1c hasn't moved. The endocrinologist prescribes a GLP-1. The pharmacy says it needs approval. Six days, two faxes, and one appeal later, it's approved.",
    players: ["Provider", "PBM", "Payer", "Manufacturer"],
    money:
      "Allowed $940 per fill. Tier 3, 25% coinsurance: Maria owes $235 a month. Behind the scenes the manufacturer will rebate roughly $420 of that $940 back to the PBM, which passes nearly all of it to her employer — one to two quarters later.",
    data: "A prior-auth transaction, a step-therapy rule fired against her claim history (metformin first, documented), and the rebate invoice that reconciles months later. The rebate is why the price on the claim is not the price anyone actually paid.",
    chapter: "Chapters 4, 5",
  },
  {
    month: "June",
    title: "Chest pain",
    patient:
      "Pressure in her chest at work. Ambulance, emergency department, troponin elevated, cardiac cath the next morning, a drug-eluting stent, two nights in the hospital.",
    players: ["Provider", "Payer", "Health services", "Patient"],
    money:
      "Billed $128,400. Allowed $38,600 under the commercial contract — for the same stay, traditional Medicare would have paid roughly $15,000, which is the 2.5× commercial-to-Medicare ratio RAND keeps finding. Maria hits her $6,000 out-of-pocket maximum here and pays nothing more all year. The out-of-network anesthesiologist can no longer balance-bill her; the No Surprises Act sends that fight to arbitration instead.",
    data: "An 837I institutional claim, grouped to an MS-DRG for a percutaneous cardiovascular procedure with a drug-eluting stent. The documented severity level — with MCC, with CC, or neither — swings the payment by tens of percent, which is why the hospital employs clinical documentation specialists.",
    chapter: "Chapters 3, 7",
  },
  {
    month: "July",
    title: "Discharge, and the handoff nobody sees",
    patient:
      "Home with seven new prescriptions, a follow-up in ten days, and cardiac rehab twice a week. A nurse she's never met calls on day three to ask if she filled everything.",
    players: ["Provider", "Health services", "Payer"],
    money:
      "Home health and cardiac rehab, $4,040 allowed, paid in full — she's past her out-of-pocket maximum. A utilization-management vendor decided how many home health visits were authorized. The hospital, meanwhile, is exposed to Medicare's readmission penalties on its Medicare patients, so its transitions-of-care program calls Maria too.",
    data: "A LACE-style readmission score computed at discharge from length of stay, acuity, comorbidities, and ED history. The score's only purpose is deciding who gets the phone call.",
    chapter: "Chapters 3, 11",
  },
  {
    month: "August",
    title: "She becomes a model output",
    patient:
      "A care manager is assigned. A blood-pressure cuff arrives that syncs to an app. Somebody is now paid to keep track of Maria.",
    players: ["Health services", "Payer", "Employer"],
    money:
      "The employer pays a per-member-per-month fee for the care management program and a separate one for the remote monitoring vendor. None of this is a claim; it never appears in claims data, which is why program evaluations are so hard to do honestly.",
    data: "A cost-prediction model ranked Maria in the top 2% and an impactability model decided she was worth calling. This is the moment a model in this book stops being an analysis and becomes something that happens to a person.",
    chapter: "Chapter 11",
  },
  {
    month: "September",
    title: "Adherence slips",
    patient:
      "The GLP-1 coinsurance is $235 a month and her deductible resets in January. She stretches the pen, skips a week, refills late.",
    players: ["PBM", "Pharmacy", "Health services"],
    money:
      "Her cost sharing is doing exactly what it was designed to do — suppress utilization — with no mechanism to distinguish the utilization worth suppressing from the utilization keeping her out of the cath lab.",
    data: "Her PDC falls below 0.80 and she flips from 'adherent' to 'non-adherent' in every downstream measure. If Maria were in a Medicare Advantage plan, that flip would touch triple-weighted Star Ratings measures and, through them, the plan's bonus revenue.",
    chapter: "Chapters 8, 10",
  },
  {
    month: "October",
    title: "Quality and risk, counted",
    patient:
      "Nothing happens to Maria this month. A great deal happens about her.",
    players: ["Payer", "Health services", "Government", "Provider"],
    money:
      "Because her employer is self-funded, none of her diagnoses generate risk-adjustment revenue — that machinery belongs to Medicare Advantage, managed Medicaid, and the ACA marketplaces. Had Maria been 65 and in an MA plan, the same documented conditions would raise her risk score, and at a benchmark near $1,000 PMPM every 0.10 of risk score is roughly $1,200 a year of plan revenue.",
    data: "HEDIS measures score her year as pass/fail: A1c control, statin therapy for diabetes, retinal exam, blood-pressure control. All of it computed from the codes on claims — not from whether she is well.",
    chapter: "Chapter 10",
  },
  {
    month: "December",
    title: "The ledger",
    patient:
      "Maria is alive, on six medications, and $7,450 poorer than she started. She could not tell you what any of it cost the system, and neither could most of the people who billed her.",
    players: ["Everyone"],
    money:
      "About $147,000 was billed, $52,700 was allowed, and $46,700 of that was paid by her employer's own money — less roughly $3,780 in drug rebates that arrive later. The gap between billed and allowed is the single clearest illustration in this book that list prices in US healthcare are not prices.",
    data: "One member-year: ~40 medical claims, ~30 pharmacy claims, one inpatient stay, four quality measures, one risk score, three model scores, and zero lab values visible to the payer who paid for the labs.",
    chapter: "The whole book",
    ledger: [
      ["Hospital & physicians", "$43,980", "The medical river: DRG for the stay, RVU-priced fees for the visits"],
      ["Drug manufacturers, net", "$3,900", "$8,724 allowed at the counter, less rebates flowing back upstream"],
      ["Pharmacies & wholesalers", "$700", "Dispensing margin and distribution, on ~30 fills"],
      ["PBM", "~$350", "Admin fees and pharmacy-network economics"],
      ["Health services vendors", "~$650", "Care management and remote monitoring PMPM fees — never a claim"],
      ["Insurer (as administrator)", "~$600", "ASO fee. It never took a dollar of Maria's risk"],
      ["Maria", "−$7,450", "$1,450 in premium share, $6,000 in cost sharing"],
      ["Her employer", "−$43,500", "Claims paid, net of rebates and admin — the real payer, invisible all year"],
    ],
  },
];

const PatientYearDemo = () => {
  const [i, setI] = useState(0);
  const s = STEPS[i];

  return (
    <DemoCard
      title="A year in the life of one member"
      caption="Every player on the system map touches Maria at least once. She meets three of them knowingly."
    >
      <div className="flex flex-wrap items-center gap-1 mb-3">
        {STEPS.map((st, idx) => (
          <button
            key={st.month}
            onClick={() => setI(idx)}
            className={`px-2 py-1 rounded-lg border text-[11px] font-bold transition-all ${
              idx === i
                ? "bg-primary text-primary-content border-primary"
                : idx < i
                ? "bg-primary/15 border-primary/30"
                : "border-base-300 hover:border-primary"
            }`}
          >
            {st.month}
          </button>
        ))}
      </div>

      <div className="p-3 rounded-lg border border-base-300 bg-base-200/50">
        <div className="flex items-baseline justify-between gap-2 mb-1 flex-wrap">
          <span className="text-sm font-bold">
            {s.month} · {s.title}
          </span>
          <span className="text-[10px] text-base-content/50">{s.chapter}</span>
        </div>

        <p className="text-xs text-base-content/80 mb-2">{s.patient}</p>

        <div className="flex flex-wrap gap-1 mb-2">
          {s.players.map((p) => (
            <span
              key={p}
              className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-base-300/60"
            >
              {p}
            </span>
          ))}
        </div>

        <div className="mb-1.5">
          <span className="text-[10px] font-bold uppercase tracking-widest text-success">
            Money
          </span>
          <p className="text-xs text-base-content/80">{s.money}</p>
        </div>
        <div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-info">
            Data created
          </span>
          <p className="text-xs text-base-content/80">{s.data}</p>
        </div>

        {s.ledger && (
          <div className="mt-3 border-t border-base-300 pt-2">
            <div className="text-[10px] font-bold uppercase tracking-widest text-base-content/50 mb-1">
              {"Where Maria's year landed"}
            </div>
            <div className="space-y-0.5">
              {s.ledger.map(([who, amt, note]) => (
                <div
                  key={who}
                  className="flex items-baseline gap-2 text-xs py-0.5 border-b border-base-300/50 last:border-0"
                >
                  <span className="font-bold w-44 shrink-0">{who}</span>
                  <span
                    className={`font-mono w-20 shrink-0 ${
                      amt.startsWith("−") ? "text-error" : "text-success"
                    }`}
                  >
                    {amt}
                  </span>
                  <span className="text-base-content/60 text-[11px]">
                    {note}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="flex justify-between mt-2">
        <button
          onClick={() => setI(Math.max(0, i - 1))}
          disabled={i === 0}
          className="btn btn-xs btn-ghost disabled:opacity-30"
        >
          ← Back
        </button>
        <button
          onClick={() => setI(Math.min(STEPS.length - 1, i + 1))}
          disabled={i === STEPS.length - 1}
          className="btn btn-xs btn-primary disabled:opacity-30"
        >
          Next →
        </button>
      </div>
    </DemoCard>
  );
};

export default PatientYearDemo;
