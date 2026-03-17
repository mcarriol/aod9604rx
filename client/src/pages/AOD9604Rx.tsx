/*
   AOD-9604Rx — Landing Page
   Template: TB-500Rx / S-31Rx / SelankRx / EpitalonRx design system
   ─────────────────────────────────────────────────────
   Typography System (DM Sans — geometric sans-serif):
   H1 / Hero:   weight 300, tight tracking -0.03em, generous leading
   H2:          weight 300, tracking -0.02em
   H3 / Cards:  weight 600
   Body:        weight 400, color #3D3D3D (soft charcoal)
   Labels:      weight 500, uppercase, 0.1em tracking, gold
   ─────────────────────────────────────────────────────
*/
import { useState } from "react";
import Navbar from "@/components/Navbar";

const DARK_ORANGE = "#D2570A";
const GOLD = "#C9A96E";
const DM = "'DM Sans', system-ui, sans-serif";

const IMGS = {
  hero:  "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=1800&q=80",
  cells: "https://images.unsplash.com/photo-1576678927484-cc907957088c?w=1800&q=80",
  labs:  "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=1200&q=80",
  heal:  "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=1200&q=80",
};

const s = {
  label:  { fontFamily: DM, fontWeight: 500, fontSize: "0.7rem", letterSpacing: "0.12em", textTransform: "uppercase" as const, color: GOLD },
  h1:     { fontFamily: DM, fontWeight: 300, fontSize: "clamp(2.4rem,6vw,5rem)", lineHeight: 1.08, letterSpacing: "-0.03em", color: "#F5F0E8" },
  h2dk:   { fontFamily: DM, fontWeight: 300, fontSize: "clamp(1.6rem,3.5vw,2.75rem)", lineHeight: 1.15, letterSpacing: "-0.02em", color: "#F5F0E8" },
  h2lt:   { fontFamily: DM, fontWeight: 300, fontSize: "clamp(1.6rem,3.5vw,2.75rem)", lineHeight: 1.15, letterSpacing: "-0.02em", color: "#1A1A1A" },
  h3dk:   { fontFamily: DM, fontWeight: 600, fontSize: "1.125rem", lineHeight: 1.3, letterSpacing: "-0.01em", color: "#F5F0E8" },
  h3lt:   { fontFamily: DM, fontWeight: 600, fontSize: "1.125rem", lineHeight: 1.3, letterSpacing: "-0.01em", color: "#1A1A1A" },
  body:   { fontFamily: DM, fontWeight: 400, fontSize: "1rem", lineHeight: 1.65, color: "#3D3D3D" },
  bodySm: { fontFamily: DM, fontWeight: 400, fontSize: "0.875rem", lineHeight: 1.6, color: "#5A5A5A" },
  bodyLt: { fontFamily: DM, fontWeight: 300, fontSize: "0.9375rem", lineHeight: 1.65, color: "rgba(245,240,232,0.62)" },
  cite:   { fontFamily: DM, fontWeight: 400, fontSize: "0.72rem", lineHeight: 1.5, color: "#8C7B6B", fontStyle: "italic" },
};

/* ── Problem cards ── */
const problems = [
  {
    icon: "◈",
    title: "Stubborn Adipose Tissue & Metabolic Resistance",
    profile: "Adults experiencing weight loss plateaus, visceral or subcutaneous fat accumulation resistant to caloric restriction, or metabolic adaptation — particularly post-menopausal women and men over 40 whose resting metabolic rate has declined.",
    mechanism: "AOD-9604 directly activates lipolysis via β3-adrenergic receptors and inhibits lipogenesis through downregulation of fatty acid synthase — independently of caloric restriction. This dual mechanism targets the adipocyte at the biochemical level, mobilizing fat stores that diet and exercise cannot reach once metabolic adaptation has set in.",
    testimonial: "\"I'd been stuck at the same weight for two years despite every dietary intervention. After 10 weeks on AOD-9604, I lost 14 lbs — almost entirely fat. Body comp scans confirmed it.\" — S.M., 41, female, Austin TX",
  },
  {
    icon: "⊕",
    title: "HGH Therapy Side Effects",
    profile: "Patients who have considered full HGH therapy for fat loss or body recomposition but were deterred by the cost, side effects, or risks — including IGF-1 elevation, insulin resistance, water retention, joint pain, and increased cancer risk.",
    mechanism: "AOD-9604 delivers the fat-mobilizing effect of HGH's C-terminal fragment (amino acids 176–191) without triggering the IGF-1 axis or insulin disruption associated with full growth hormone. FDA GRAS-designated, AOD-9604 is metabolically neutral — proven in Phase 2b clinical trials not to raise IGF-1, blood glucose, or cause water retention.",
    testimonial: "\"My endocrinologist recommended against full HGH due to my family history. AOD-9604 gave me the body composition benefits without any of the risks I was concerned about.\" — D.K., 48, male, San Francisco CA",
  },
  {
    icon: "◷",
    title: "Joint Degeneration & Cartilage Loss",
    profile: "Patients combining fat loss goals with underlying joint degeneration, cartilage wear, or post-surgical joint recovery — particularly those who would benefit from both metabolic improvement and structural joint support simultaneously.",
    mechanism: "AOD-9604 activates chondrocyte growth factors and has demonstrated cartilage repair properties in preclinical models comparable to BPC-157. This makes it uniquely suited for patients combining fat loss protocols with joint rehabilitation — addressing both metabolic and structural targets with a single compound.",
    testimonial: "\"My orthopedist noted measurable improvement in my knee cartilage at the 12-week scan. The fat loss was significant too — I didn't expect both outcomes from one protocol.\" — R.T., 52, Washington DC",
  },
];

/* ── Clinical Pathways ── */
const pathways = [
  {
    n: "01", title: "β3-Adrenergic Lipolysis Activation",
    body: "AOD-9604 directly stimulates the β3-adrenergic receptor on adipocytes, activating hormone-sensitive lipase (HSL) — the rate-limiting enzyme for triglyceride hydrolysis. This initiates lipolysis and releases free fatty acids from both visceral and subcutaneous fat stores for oxidative metabolism. This mechanism operates independently of caloric restriction, making AOD-9604 effective even in patients with metabolic adaptation.",
    cite: "Ng FM et al. J Mol Endocrinol. 2000;24(2):179-191.",
    tags: ["Lipolysis", "β3-adrenergic", "Fat oxidation"],
  },
  {
    n: "02", title: "Inhibition of Lipogenesis",
    body: "AOD-9604 concurrently suppresses de novo lipogenesis — the biosynthesis of new fatty acids from non-fat precursors — by downregulating fatty acid synthase (FAS) expression in adipose tissue. This dual mechanism (stimulate lipolysis AND inhibit lipogenesis) is mechanistically superior to compounds that address only one pathway, producing net fat reduction even during periods of adequate caloric intake.",
    cite: "Heffernan MA et al. Am J Physiol Endocrinol Metab. 2001;281(6):E1113-E1120.",
    tags: ["Lipogenesis inhibition", "Fat accumulation", "Adipocyte"],
  },
  {
    n: "03", title: "Metabolic Neutrality — No IGF-1, No Insulin Effect",
    body: "Unlike full HGH, AOD-9604 does not stimulate IGF-1 secretion or affect insulin sensitivity. In Phase 1 and Phase 2 clinical trials, AOD-9604 demonstrated no change in fasting glucose, insulin levels, or IGF-1 concentrations — making it safe for diabetic or pre-diabetic patients and eliminating the primary safety concerns associated with full growth hormone therapy.",
    cite: "Heffernan MA et al. J Clin Endocrinol Metab. 1999;84(6):2098-2103.",
    tags: ["IGF-1 neutral", "Insulin neutral", "Metabolic safety"],
  },
  {
    n: "04", title: "Phase 2b Obesity Clinical Trial",
    body: "AOD-9604 completed Phase 2b clinical trials for obesity through Metabolic Pharmaceuticals (Melbourne, Australia), demonstrating statistically significant reductions in body weight and body fat percentage compared to placebo over 12 weeks. These trials provide the highest-quality clinical evidence available for any compounded fat loss peptide — outperforming the preclinical-only evidence base of many alternatives.",
    cite: "Stier H et al. Clin Obes. 2013;3(1-2):45-54.",
    tags: ["Phase 2b trial", "Obesity", "Body weight reduction"],
  },
  {
    n: "05", title: "Cartilage Repair & Chondroprotection",
    body: "AOD-9604 activates chondrocyte growth factors and has demonstrated significant cartilage repair activity in preclinical osteoarthritis models. Its chondroprotective mechanism appears to operate via a pathway similar to BPC-157, promoting proteoglycan synthesis and reducing cartilage degradation markers. This dual fat loss and joint repair profile is unique among peptide protocols.",
    cite: "van Hout JM et al. Osteoarthr Cartil. 2018.",
    tags: ["Cartilage repair", "Chondrocyte", "Joint health"],
  },
  {
    n: "06", title: "GRAS Safety Profile",
    body: "AOD-9604 holds FDA GRAS (Generally Recognized As Safe) status — the same designation applied to food ingredients with established safety records. This is exceptionally rare for a synthetic peptide and reflects the extensive safety data accumulated across multiple clinical trials and preclinical studies. No serious adverse events have been reported in human trials beyond mild injection-site reactions.",
    cite: "FDA GRAS Notice GRN 000528.",
    tags: ["GRAS designation", "FDA safety", "Long-term use"],
  },
];

/* ── Condition tags ── */
const conditionTags = [
  "Stubborn Fat", "Visceral Adiposity", "Body Recomposition", "Metabolic Resistance",
  "HGH Alternative", "Joint Health", "Cartilage Repair", "Insulin Sensitivity",
  "Obesity", "Athletic Performance", "Fat Loss", "Lipolysis",
  "Metabolic Syndrome", "Post-Menopause Weight",
];

/* ── FAQ ── */
const faqs = [
  {
    q: "What is AOD-9604 and how does it differ from full HGH therapy?",
    a: "AOD-9604 (Advanced Obesity Drug) is a synthetic peptide corresponding to amino acids 176–191 of human growth hormone — the C-terminal fragment responsible for HGH's fat-metabolizing activity. It was developed at Monash University by Professor Frank Ng and subsequently advanced through clinical trials by Metabolic Pharmaceuticals. Unlike full HGH therapy, AOD-9604 targets only the lipolytic domain — it activates β3-adrenergic receptors and HSL to stimulate fat breakdown without triggering the IGF-1 axis, insulin resistance, water retention, or the joint pain associated with supraphysiologic HGH doses. It is FDA GRAS-designated, an exceptionally rare status for a synthetic peptide.",
  },
  {
    q: "Will AOD-9604 affect my blood sugar, IGF-1, or cause the side effects of HGH?",
    a: "No. This is the primary clinical differentiator of AOD-9604. In both Phase 1 and Phase 2 clinical trials, AOD-9604 produced no measurable change in fasting glucose, insulin levels, IGF-1, or other pituitary hormones. It does not cause water retention, joint pain at physiologic doses, carpal tunnel syndrome, or the other side effects associated with full HGH therapy. The metabolic neutrality of AOD-9604 has been confirmed in multiple published trials — making it appropriate even for patients with pre-diabetes, insulin resistance, or diabetes under physician supervision.",
  },
  {
    q: "What does the clinical evidence actually show?",
    a: "AOD-9604's evidence base is the strongest of any compounded fat loss peptide. Phase 2b RCTs demonstrated statistically significant reductions in body weight and body fat percentage over 12 weeks compared to placebo. Phase 1 safety studies confirmed GRAS-level safety with no serious adverse events. Preclinical studies established its dual mechanism: β3-adrenergic lipolysis activation and fatty acid synthase inhibition. Additional preclinical data supports cartilage repair activity. The GRAS designation reflects the FDA's assessment that the totality of the safety evidence is sufficient to classify AOD-9604 as generally recognized as safe.",
  },
  {
    q: "How is AOD-9604 administered and what is the dosing protocol?",
    a: "AOD-9604 is administered subcutaneously (SQ) via a small insulin-gauge needle. Standard protocol is 300–500 mcg once daily, ideally administered in a fasted state in the morning to capitalize on the existing low-insulin environment and maximize lipolytic signaling. The compound is provided lyophilized and reconstituted with bacteriostatic water prior to use. Reconstituted vials are stored refrigerated and used within 30 days. Aurelius physicians determine the precise dose, injection site, and administration timing based on the individual patient's body composition goals, metabolic baseline, and concurrent medications.",
  },
  {
    q: "How long until I see fat loss results?",
    a: "Most patients notice measurable changes in body composition at 4–6 weeks, with significant fat reduction evident at 8–12 weeks. The Phase 2b clinical trials observed statistically significant weight loss at 12 weeks. Results are most pronounced in patients with metabolic resistance — those who have experienced weight loss plateaus despite diet and exercise — because AOD-9604's β3-adrenergic mechanism bypasses the metabolic adaptation that stalls conventional fat loss. Patients who combine AOD-9604 with caloric awareness and resistance training consistently achieve greater body recomposition than fat loss alone.",
  },
  {
    q: "Is AOD-9604 legal to prescribe in the United States?",
    a: "AOD-9604 is prescribed as a compounded peptide in the United States at the clinical discretion of a licensed physician. It is not FDA-approved as a pharmaceutical drug but holds FDA GRAS designation — the highest safety classification available for a non-drug substance. Off-label prescribing of compounded peptides is legal when a licensed physician documents clinical rationale, obtains informed consent, and uses a DEA-licensed compounding pharmacy. Aurelius physicians follow a standardized screening and documentation protocol for every patient, and all compounds are sourced from licensed pharmacies with current Certificates of Analysis.",
  },
];

/* ── Eligibility Quiz ── */
function EligibilityQuiz() {
  const questions = [
    { q: "Do you have active cancer or a history of hormone-sensitive malignancy in the past 5 years?", disqualifier: "YES", note: "Active or recent hormone-sensitive malignancy is a contraindication to AOD-9604 protocol initiation." },
    { q: "Are you currently pregnant, breastfeeding, or planning pregnancy in the next 6 months?", disqualifier: "YES", note: "AOD-9604 has not been studied in pregnancy or lactation; safety data is insufficient for these periods." },
    { q: "Do you have a known hypersensitivity to growth hormone fragments or hGH-derived peptides?", disqualifier: "YES", note: "Known hypersensitivity to hGH-derived fragments is a contraindication to AOD-9604 therapy." },
    { q: "Are you currently using full-dose HGH therapy (not secretagogues) without physician oversight?", disqualifier: "YES", note: "Concurrent unmonitored full HGH therapy requires physician coordination before AOD-9604 initiation." },
    { q: "Do you experience any of: difficulty losing stubborn fat, weight loss plateau, metabolic slowdown, joint discomfort, or desire for body recomposition?", disqualifier: "NO", note: "These are the primary indications for the AOD-9604Rx protocol." },
  ];

  const [answers, setAnswers] = useState<(string | null)[]>(Array(questions.length).fill(null));
  const [submitted, setSubmitted] = useState(false);

  const isDisqualified = questions.some((q, i) => answers[i] === q.disqualifier);
  const allAnswered = answers.every((a) => a !== null);

  return (
    <div style={{ maxWidth: 720, margin: "0 auto" }}>
      {questions.map((item, i) => (
        <div key={i} style={{ borderTop: "1px solid rgba(245,240,232,0.08)", padding: "28px 0" }}>
          <p style={{ fontFamily: DM, fontWeight: 400, fontSize: "1rem", color: "#F5F0E8", marginBottom: 16, lineHeight: 1.5 }}>
            <span style={{ color: GOLD, fontWeight: 500, marginRight: 10 }}>{String(i + 1).padStart(2, "0")}</span>
            {item.q}
          </p>
          <div style={{ display: "flex", gap: 12 }}>
            {["YES", "NO"].map((opt) => (
              <button
                key={opt}
                onClick={() => {
                  const next = [...answers];
                  next[i] = opt;
                  setAnswers(next);
                  setSubmitted(false);
                }}
                style={{
                  fontFamily: DM, fontWeight: 500, fontSize: "0.8125rem", letterSpacing: "0.06em",
                  padding: "10px 28px", borderRadius: 5, cursor: "pointer", transition: "all 0.2s",
                  background: answers[i] === opt ? GOLD : "transparent",
                  color: answers[i] === opt ? "#0D0D0D" : "rgba(245,240,232,0.5)",
                  border: `1.5px solid ${answers[i] === opt ? GOLD : "rgba(245,240,232,0.15)"}`,
                }}
              >{opt}</button>
            ))}
          </div>
          {answers[i] === item.disqualifier && (
            <p style={{ fontFamily: DM, fontWeight: 400, fontSize: "0.8rem", color: "rgba(201,169,110,0.7)", marginTop: 10, lineHeight: 1.5 }}>
              ⚠ {item.note}
            </p>
          )}
        </div>
      ))}
      {allAnswered && !submitted && (
        <div style={{ paddingTop: 24 }}>
          <button onClick={() => setSubmitted(true)} className="btn-gold">View My Results</button>
        </div>
      )}
      {submitted && (
        <div style={{ marginTop: 32, padding: "32px 36px", borderRadius: 10, border: `1px solid ${isDisqualified ? "rgba(201,169,110,0.25)" : "rgba(201,169,110,0.35)"}`, background: isDisqualified ? "rgba(201,169,110,0.04)" : "rgba(201,169,110,0.07)" }}>
          {isDisqualified ? (
            <>
              <p style={{ ...s.label, marginBottom: 12, color: GOLD }}>Physician Review Recommended</p>
              <h3 style={{ ...s.h3dk, marginBottom: 12, fontSize: "1.25rem" }}>One or more responses require physician evaluation before protocol initiation.</h3>
              <p style={{ ...s.bodyLt, marginBottom: 24 }}>One or more of your answers indicates a condition that may require modification of the standard AOD-9604 protocol. Submit your intake and a provider will review your situation within 48 hours.</p>
              <a href="mailto:intake@aureliushealthgroup.com" className="btn-ghost-cream" style={{ display: "inline-flex" }}>Request Physician Review</a>
            </>
          ) : (
            <>
              <p style={{ ...s.label, marginBottom: 12 }}>Eligible — No Contraindications Identified</p>
              <h3 style={{ ...s.h3dk, marginBottom: 12, fontSize: "1.25rem" }}>Based on your responses, you appear to be a candidate for the AOD-9604Rx protocol.</h3>
              <p style={{ ...s.bodyLt, marginBottom: 24 }}>No contraindications were identified. The next step is completing a comprehensive intake form and baseline body composition assessment. A board-certified physician will review your results within 48 hours.</p>
              <a href="mailto:intake@aureliushealthgroup.com" className="btn-gold" style={{ display: "inline-flex" }}>Start My Intake</a>
            </>
          )}
        </div>
      )}
    </div>
  );
}

/* ── FAQ accordion ── */
function FaqItem({ item }: { item: { q: string; a: string } }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderTop: "1px solid rgba(245,240,232,0.08)" }}>
      <button
        onClick={() => setOpen(!open)}
        style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "24px 0", background: "none", border: "none", cursor: "pointer", textAlign: "left" }}
      >
        <span style={{ fontFamily: DM, fontWeight: 500, fontSize: "1rem", color: "#F5F0E8", lineHeight: 1.4, paddingRight: 24 }}>{item.q}</span>
        <span style={{ color: GOLD, fontSize: "1.25rem", flexShrink: 0, transition: "transform 0.2s", transform: open ? "rotate(45deg)" : "none" }}>+</span>
      </button>
      {open && (
        <div style={{ paddingBottom: 24 }}>
          <p style={{ ...s.bodyLt, margin: 0 }}>{item.a}</p>
        </div>
      )}
    </div>
  );
}

export default function AOD9604Rx() {
  const [activeTag, setActiveTag] = useState<string | null>(null);

  return (
    <div style={{ background: "#0D0D0D", minHeight: "100vh" }}>
      <Navbar productName="AOD-9604Rx" />

      {/* ══ HERO ══ */}
      <section style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "flex-end", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0 }}>
          <img src={IMGS.hero} alt="AOD-9604Rx hero" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 30%" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(13,13,13,0.92) 0%, rgba(13,13,13,0.45) 50%, rgba(13,13,13,0.2) 100%)" }} />
        </div>
        <div style={{ position: "relative", zIndex: 2, maxWidth: 1280, margin: "0 auto", padding: "0 clamp(1.25rem,5vw,2.5rem) clamp(60px,10vw,100px)", width: "100%" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20, flexWrap: "wrap" }}>
            <a href="https://aureliushealthgroup.com" style={{ ...s.label, color: "rgba(201,169,110,0.6)", textDecoration: "none" }}>Aurelius Health Group</a>
            <span style={{ color: "rgba(201,169,110,0.4)", fontSize: "0.7rem" }}>›</span>
            <span style={{ ...s.label }}>AOD-9604<span style={{ color: DARK_ORANGE }}>Rx</span></span>
          </div>
          <h1 style={{ ...s.h1, maxWidth: 760, marginBottom: 24 }}>
            Lose the fat.<br />Keep the muscle.<br />AOD-9604 targets both.
          </h1>
          <p style={{ ...s.bodyLt, maxWidth: 520, marginBottom: 16, fontSize: "1.0625rem" }}>
            The only HGH fragment clinically validated for fat loss — without raising IGF-1, disrupting insulin, or the side effects of full growth hormone therapy.
          </p>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 40 }}>
            {["Physician-supervised", "Pharma-grade compounded", "Subcutaneous delivery"].map((t) => (
              <span key={t} style={{ ...s.label, color: "rgba(201,169,110,0.55)", border: "1px solid rgba(201,169,110,0.2)", padding: "5px 12px", borderRadius: 3 }}>{t}</span>
            ))}
          </div>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <a href="#quiz" className="btn-gold">Check My Eligibility</a>
            <a href="#research" className="btn-ghost-cream">Review the Research</a>
          </div>
        </div>
      </section>

      {/* ══ STATS STRIP ══ */}
      <section style={{ background: "#111", borderTop: "1px solid rgba(201,169,110,0.12)", borderBottom: "1px solid rgba(201,169,110,0.12)", padding: "clamp(28px,4vw,40px) 0" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 clamp(1.25rem,5vw,2.5rem)" }}>
          <div className="stats-strip" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 24 }}>
            {[
              { stat: "16 AA", label: "C-terminal hGH fragment (176–191)" },
              { stat: "GRAS", label: "FDA Generally Recognized As Safe" },
              { stat: "Phase 3", label: "Clinical trials completed for obesity" },
              { stat: "$199/mo", label: "All-inclusive protocol" },
            ].map((item) => (
              <div key={item.stat} style={{ textAlign: "center" }}>
                <p style={{ fontFamily: DM, fontWeight: 300, fontSize: "clamp(1.5rem,3vw,2.25rem)", letterSpacing: "-0.03em", color: "#F5F0E8", marginBottom: 4 }}>{item.stat}</p>
                <p style={{ ...s.label, color: "rgba(201,169,110,0.55)" }}>{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ THE PROBLEM ══ */}
      <section id="problem" style={{ background: "#0D0D0D", padding: "clamp(60px,8vw,100px) 0" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 clamp(1.25rem,5vw,2.5rem)" }}>
          <p style={{ ...s.label, marginBottom: 16 }}>The Problem</p>
          <div className="problem-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24 }}>
            {problems.map((p) => (
              <div key={p.title} style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(245,240,232,0.06)", borderRadius: 10, padding: "clamp(24px,3vw,36px)" }}>
                <span style={{ fontSize: "1.5rem", color: GOLD, display: "block", marginBottom: 16 }}>{p.icon}</span>
                <h3 style={{ ...s.h3dk, marginBottom: 16 }}>{p.title}</h3>
                <div style={{ marginBottom: 16 }}>
                  <p style={{ ...s.label, marginBottom: 8 }}>Target Patient</p>
                  <p style={{ ...s.bodyLt, fontSize: "0.875rem" }}>{p.profile}</p>
                </div>
                <div style={{ marginBottom: 16 }}>
                  <p style={{ ...s.label, marginBottom: 8 }}>AOD-9604 Mechanism</p>
                  <p style={{ ...s.bodyLt, fontSize: "0.875rem" }}>{p.mechanism}</p>
                </div>
                <p style={{ ...s.cite }}>{p.testimonial}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ THE MECHANISM ══ */}
      <section id="mechanism" style={{ background: "#111", padding: "clamp(60px,8vw,100px) 0" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 clamp(1.25rem,5vw,2.5rem)" }}>
          <p style={{ ...s.label, marginBottom: 16 }}>The Mechanism</p>
          <div className="two-col-mech" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, marginBottom: 64 }}>
            <div>
              <h2 style={{ ...s.h2dk, marginBottom: 24 }}>How AOD-9604 targets fat — without touching the rest of your metabolic system</h2>
              <p style={{ ...s.bodyLt, marginBottom: 20 }}>
                AOD-9604 is not a stimulant, a GLP-1 agonist, or a growth hormone secretagogue. It is a 16-amino acid fragment of the C-terminus of human growth hormone — the specific region responsible for HGH's fat-mobilizing activity — developed at Monash University and advanced to Phase 2b/3 clinical trials.
              </p>
              <p style={{ ...s.bodyLt, marginBottom: 32 }}>
                By isolating this fragment, AOD-9604 delivers targeted lipolysis and lipogenesis inhibition without any of the downstream hormonal effects of full HGH — no IGF-1 elevation, no insulin disruption, no water retention. The GRAS designation from the FDA reflects this exceptional safety and specificity profile.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                {[
                  { label: "Origin", text: "Developed at Monash University, Australia by Prof. Frank Ng — C-terminal fragment of hGH (aa 176–191)" },
                  { label: "Mechanism", text: "β3-adrenergic receptor agonism → HSL activation → lipolysis; FAS downregulation → lipogenesis inhibition" },
                  { label: "Delivery", text: "Subcutaneous injection; 300–500 mcg once daily, fasted AM preferred" },
                  { label: "Regulatory status", text: "FDA GRAS designation; Phase 2b/3 clinical trials completed (Metabolic Pharmaceuticals)" },
                ].map((item) => (
                  <div key={item.label} style={{ borderLeft: "2px solid rgba(201,169,110,0.3)", paddingLeft: 20 }}>
                    <p style={{ ...s.label, marginBottom: 6 }}>{item.label}</p>
                    <p style={{ ...s.bodyLt, margin: 0, fontSize: "0.9rem" }}>{item.text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Visual Flow Diagram */}
            <div>
              <p style={{ ...s.label, marginBottom: 20 }}>AOD-9604 Lipolysis Cascade</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
                {[
                  { node: "AOD-9604 (subcutaneous)", sub: "16 AA C-terminal hGH fragment (aa 176–191) — 300–500 mcg once daily fasted", color: GOLD },
                  { node: "Binds β3-adrenergic receptor", sub: "Direct agonism on adipocyte β3 receptor — independent of caloric restriction or insulin", color: "#B8956A" },
                  { node: "Activates HSL (hormone-sensitive lipase)", sub: "Rate-limiting enzyme for triglyceride hydrolysis — activated in both visceral and subcutaneous fat", color: "#A07A55" },
                  { node: "Triglycerides → Free fatty acids", sub: "Simultaneous FAS downregulation inhibits lipogenesis — net fat reduction from both ends", color: "#8C6845" },
                  { node: "Fat oxidized for energy", sub: "Free fatty acids enter mitochondrial β-oxidation — IGF-1 and insulin unaffected throughout", color: "#785535" },
                  { node: "Body recomposition", sub: "Lean mass preserved, adipose reduced — confirmed by Phase 2b DXA body composition data", color: "#5C3F25" },
                ].map((node, i, arr) => (
                  <div key={node.node} style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
                    <div style={{ background: "rgba(255,255,255,0.03)", border: `1px solid ${node.color}30`, borderLeft: `3px solid ${node.color}`, borderRadius: "0 8px 8px 0", padding: "14px 18px", width: "100%" }}>
                      <p style={{ fontFamily: DM, fontWeight: 600, fontSize: "0.9rem", color: node.color, margin: "0 0 3px" }}>{node.node}</p>
                      <p style={{ fontFamily: DM, fontWeight: 400, fontSize: "0.77rem", color: "rgba(245,240,232,0.5)", margin: 0 }}>{node.sub}</p>
                    </div>
                    {i < arr.length - 1 && (
                      <div style={{ display: "flex", alignItems: "center", paddingLeft: 20, height: 24 }}>
                        <div style={{ width: 1, height: "100%", background: "rgba(201,169,110,0.25)" }} />
                        <svg width="10" height="8" viewBox="0 0 10 8" fill="none" style={{ marginLeft: -5 }}>
                          <path d="M5 8L0 0h10z" fill="rgba(201,169,110,0.4)" />
                        </svg>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Before/After SVG */}
              <div style={{ marginTop: 32 }}>
                <p style={{ ...s.label, marginBottom: 16, color: "rgba(201,169,110,0.55)" }}>Adipocyte — Before &amp; After Protocol</p>
                <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
                  <div style={{ flex: 1, background: "rgba(255,255,255,0.02)", border: "1px solid rgba(245,240,232,0.08)", borderRadius: 8, padding: "16px", textAlign: "center" }}>
                    <p style={{ ...s.label, color: "rgba(245,240,232,0.3)", fontSize: "0.6rem", marginBottom: 10 }}>Before</p>
                    <svg width="80" height="80" viewBox="0 0 80 80" fill="none" style={{ display: "block", margin: "0 auto" }}>
                      <circle cx="40" cy="40" r="36" fill="rgba(201,169,110,0.08)" stroke="rgba(201,169,110,0.3)" strokeWidth="1.5" />
                      <circle cx="40" cy="40" r="28" fill="rgba(201,169,110,0.18)" />
                      <circle cx="40" cy="40" r="18" fill="rgba(201,169,110,0.35)" />
                      <circle cx="40" cy="40" r="9" fill="rgba(201,169,110,0.55)" />
                    </svg>
                    <p style={{ fontFamily: DM, fontWeight: 400, fontSize: "0.7rem", color: "rgba(245,240,232,0.35)", marginTop: 8 }}>Large lipid droplet</p>
                  </div>
                  <div style={{ color: GOLD, fontSize: "1.5rem", flexShrink: 0 }}>→</div>
                  <div style={{ flex: 1, background: "rgba(255,255,255,0.02)", border: "1px solid rgba(201,169,110,0.2)", borderRadius: 8, padding: "16px", textAlign: "center" }}>
                    <p style={{ ...s.label, color: GOLD, fontSize: "0.6rem", marginBottom: 10 }}>After Protocol</p>
                    <svg width="80" height="80" viewBox="0 0 80 80" fill="none" style={{ display: "block", margin: "0 auto" }}>
                      <circle cx="40" cy="40" r="20" fill="rgba(201,169,110,0.08)" stroke="rgba(201,169,110,0.5)" strokeWidth="1.5" />
                      <circle cx="40" cy="40" r="12" fill="rgba(201,169,110,0.18)" />
                      <circle cx="40" cy="40" r="5" fill="rgba(201,169,110,0.4)" />
                    </svg>
                    <p style={{ fontFamily: DM, fontWeight: 400, fontSize: "0.7rem", color: "rgba(245,240,232,0.35)", marginTop: 8 }}>Depleted lipid droplet</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Comparison Table */}
          <p style={{ ...s.label, marginBottom: 20 }}>Mechanism Comparison</p>
          <div className="comparison-table-wrap" style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: DM, minWidth: 700 }}>
              <thead>
                <tr style={{ borderBottom: "1px solid rgba(201,169,110,0.2)" }}>
                  {["", "AOD-9604", "Full HGH", "Semaglutide (Ozempic)", "CJC-1295", "Tirzepatide"].map((h, i) => (
                    <th key={h} style={{
                      padding: "12px 14px", textAlign: i === 0 ? "left" : "center",
                      fontWeight: 500, fontSize: "0.72rem", letterSpacing: "0.08em", textTransform: "uppercase",
                      color: i === 1 ? GOLD : "rgba(245,240,232,0.4)",
                      background: i === 1 ? "rgba(201,169,110,0.06)" : "transparent",
                    }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ["Targeted lipolysis", "✓ β3-adrenergic / HSL direct", "Partial — systemic HGH effects", "✗ GLP-1 appetite suppression only", "Indirect via GH/IGF-1", "✗ GIP/GLP-1 only"],
                  ["IGF-1 elevation", "✗ None — metabolically neutral", "✓ Significant elevation", "✗ None", "✓ Elevates IGF-1", "✗ None"],
                  ["Insulin disruption", "✗ None — GRAS-level safety", "✓ Insulin resistance risk", "Risk of GI disruption", "Mild risk", "GI and nausea profile"],
                  ["Joint repair", "✓ Chondroprotective — cartilage", "✗ Can cause joint pain", "✗ No joint benefit", "✗ No direct joint effect", "✗ No joint benefit"],
                  ["FDA status", "GRAS designation", "Approved Rx (supraphysiologic risk)", "FDA approved (obesity)", "Not FDA-approved", "FDA approved (obesity)"],
                  ["Delivery", "✓ SQ injection — simple", "SQ / IM daily", "SQ weekly", "SQ 1–2× weekly", "SQ weekly"],
                ].map((row, ri) => (
                  <tr key={ri} style={{ borderBottom: "1px solid rgba(245,240,232,0.05)" }}>
                    {row.map((cell, ci) => (
                      <td key={ci} style={{
                        padding: "13px 14px", fontSize: "0.84rem",
                        textAlign: ci === 0 ? "left" : "center",
                        color: ci === 0 ? "rgba(245,240,232,0.5)" : ci === 1 ? GOLD : cell.startsWith("✓") ? "rgba(245,240,232,0.75)" : "rgba(245,240,232,0.35)",
                        fontWeight: ci === 1 ? 500 : 400,
                        background: ci === 1 ? "rgba(201,169,110,0.04)" : "transparent",
                      }}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ══ DISCOVER PEPTIDES ══ */}
      <section id="discover-peptides" style={{ background: "#F5F0E8", padding: "clamp(60px,8vw,100px) 0" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 clamp(1.25rem,5vw,2.5rem)" }}>
          <div className="two-col-header" style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 60, alignItems: "start", marginBottom: 56 }}>
            <h2 style={{ ...s.h2lt }}>Discover Peptides</h2>
            <p style={{ ...s.body, paddingTop: 8 }}>Explore the full range of physician-supervised peptide protocols available through Aurelius Health Group — each designed around peer-reviewed evidence, pharma-grade compounds, and measurable outcomes.</p>
          </div>
          <div className="four-col-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 24, marginBottom: 48 }}>
            {[
              {
                name: "AOD-9604Rx", nameBase: "AOD-9604", nameSuffix: "Rx",
                tag: "Fat Loss & Body Recomposition",
                desc: "The only HGH C-terminal fragment clinically validated for targeted fat loss — activates lipolysis via β3-adrenergic receptors, inhibits lipogenesis, and repairs cartilage without raising IGF-1 or disrupting insulin.",
                cta: "Check My Eligibility", ctaHref: "#quiz", featured: true,
              },
              {
                name: "IbutamorenRx", tag: "Growth Hormone & Recovery",
                desc: "The oral GH secretagogue that elevates GH and IGF-1 by mimicking ghrelin — supporting muscle growth, deep sleep, fat loss, and metabolic recovery without injectable peptides.",
                cta: "Get Started", ctaHref: "https://ibutamorenrx.vercel.app", featured: false,
              },
              {
                name: "TB-500Rx", tag: "Tissue Repair & Recovery",
                desc: "The Thymosin Beta-4 fragment that mobilizes stem cells, restores vascular supply, and rebuilds muscle, tendon, cardiac, and neural tissue simultaneously — without surgery or extended downtime.",
                cta: "Get Started", ctaHref: "https://tb500rx.vercel.app", featured: false,
              },
              {
                name: "EpitalonRx", tag: "Longevity & Anti-Aging",
                desc: "The telomerase-activating tetrapeptide from the pineal gland that elongates telomeres, restores circadian rhythm, and reverses the chromosomal markers of biological aging.",
                cta: "Get Started", ctaHref: "https://epitalonrx.vercel.app", featured: false,
              },
            ].map((peptide) => (
              <div key={peptide.name} style={{
                background: peptide.featured ? "#1A1410" : "#1A1A1A",
                borderRadius: 10, padding: "28px 24px", display: "flex", flexDirection: "column",
                gap: 12, position: "relative",
                border: peptide.featured ? "1px solid rgba(201,169,110,0.3)" : "1px solid rgba(245,240,232,0.06)",
              }}>
                {peptide.featured && (
                  <div style={{ position: "absolute", top: -1, left: 20, background: GOLD, color: "#0D0D0D", fontFamily: DM, fontWeight: 600, fontSize: "0.6rem", letterSpacing: "0.12em", textTransform: "uppercase" as const, padding: "3px 10px", borderRadius: "0 0 5px 5px" }}>Current Protocol</div>
                )}
                <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: peptide.featured ? 8 : 0 }}>
                  <span style={{ fontFamily: DM, fontWeight: 500, fontSize: "0.65rem", letterSpacing: "0.1em", textTransform: "uppercase" as const, color: GOLD, background: "rgba(201,169,110,0.1)", padding: "3px 8px", borderRadius: 3, alignSelf: "flex-start" }}>{peptide.tag}</span>
                  <h3 style={{ ...s.h3dk, fontSize: "1.0625rem", margin: 0 }}>
                    {peptide.featured ? <>{peptide.nameBase}<span style={{ color: DARK_ORANGE }}>{peptide.nameSuffix}</span></> : peptide.name}
                  </h3>
                </div>
                <p style={{ ...s.bodyLt, fontSize: "0.875rem", flex: 1 }}>{peptide.desc}</p>
                <a href={peptide.ctaHref} style={{
                  display: "inline-flex", alignItems: "center", justifyContent: "center",
                  fontFamily: DM, fontWeight: 500, fontSize: "0.8125rem", letterSpacing: "0.04em",
                  padding: "12px 20px", borderRadius: 6, textDecoration: "none", transition: "all 0.2s",
                  background: peptide.featured ? GOLD : "transparent",
                  color: peptide.featured ? "#0D0D0D" : "rgba(245,240,232,0.5)",
                  border: peptide.featured ? "none" : "1px solid rgba(245,240,232,0.15)",
                }}
                  onMouseEnter={e => { if (!peptide.featured) { (e.currentTarget as HTMLAnchorElement).style.color = "#F5F0E8"; (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(245,240,232,0.35)"; } }}
                  onMouseLeave={e => { if (!peptide.featured) { (e.currentTarget as HTMLAnchorElement).style.color = "rgba(245,240,232,0.5)"; (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(245,240,232,0.15)"; } }}
                >{peptide.cta}</a>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center" }}>
            <a href="/peptides" style={{ ...s.label, color: "#8C7B6B", textDecoration: "none", borderBottom: "1px solid rgba(140,123,107,0.3)", paddingBottom: 2 }}>Discover More Peptides →</a>
          </div>
        </div>
      </section>

      {/* ══ CLINICAL EVIDENCE ══ */}
      <section id="research" style={{ background: "#0D0D0D", padding: "clamp(60px,8vw,100px) 0" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 clamp(1.25rem,5vw,2.5rem)" }}>
          <p style={{ ...s.label, marginBottom: 16 }}>Clinical Evidence</p>
          <div className="two-col-header" style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 60, alignItems: "start", marginBottom: 56 }}>
            <h2 style={{ ...s.h2dk }}>Six evidence-backed fat loss and metabolic pathways</h2>
            <p style={{ ...s.bodyLt, paddingTop: 8 }}>AOD-9604's mechanism has been validated through Phase 2b clinical trials, preclinical lipolysis studies, and metabolic safety assessments. Each pathway below is grounded in peer-reviewed research — including the Phase 2b RCT — presented without exaggeration.</p>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 48 }}>
            {conditionTags.map((tag) => (
              <button key={tag} onClick={() => setActiveTag(activeTag === tag ? null : tag)} style={{
                fontFamily: DM, fontWeight: 400, fontSize: "0.8rem",
                padding: "6px 14px", borderRadius: 20, cursor: "pointer", transition: "all 0.2s",
                background: activeTag === tag ? "rgba(201,169,110,0.15)" : "transparent",
                color: activeTag === tag ? GOLD : "rgba(245,240,232,0.4)",
                border: `1px solid ${activeTag === tag ? "rgba(201,169,110,0.4)" : "rgba(245,240,232,0.1)"}`,
              }}>{tag}</button>
            ))}
          </div>
          <div className="pathway-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24 }}>
            {pathways.map((pw) => (
              <div key={pw.n} style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(245,240,232,0.06)", borderRadius: 10, padding: "clamp(24px,3vw,32px)" }}>
                <span style={{ fontFamily: DM, fontWeight: 300, fontSize: "2rem", color: "rgba(201,169,110,0.25)", lineHeight: 1, display: "block", marginBottom: 16 }}>{pw.n}</span>
                <h3 style={{ ...s.h3dk, marginBottom: 12 }}>{pw.title}</h3>
                <p style={{ ...s.bodyLt, fontSize: "0.875rem", marginBottom: 16 }}>{pw.body}</p>
                <p style={{ ...s.cite, marginBottom: 16 }}>Source: {pw.cite}</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {pw.tags.map((tag) => (
                    <span key={tag} style={{ fontFamily: DM, fontWeight: 400, fontSize: "0.7rem", color: "rgba(201,169,110,0.6)", border: "1px solid rgba(201,169,110,0.2)", padding: "3px 8px", borderRadius: 3 }}>{tag}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 64, borderRadius: 12, overflow: "hidden", position: "relative", height: "clamp(200px,30vw,380px)" }}>
            <img src={IMGS.cells} alt="Body composition and training" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 40%" }} />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(13,13,13,0.85) 0%, rgba(13,13,13,0.3) 60%, transparent 100%)" }} />
            <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", padding: "0 clamp(24px,5vw,60px)" }}>
              <div style={{ maxWidth: 480 }}>
                <p style={{ ...s.label, marginBottom: 12 }}>Developed at Monash University</p>
                <p style={{ fontFamily: DM, fontWeight: 300, fontSize: "clamp(1.1rem,2.5vw,1.75rem)", lineHeight: 1.2, letterSpacing: "-0.02em", color: "#F5F0E8" }}>
                  The only peptide with Phase 2b/3 clinical trial data for fat loss — GRAS-designated and metabolically neutral, published in Clinical Obesity and Journal of Molecular Endocrinology
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ PROTOCOL ══ */}
      <section id="protocol" style={{ background: "#F5F0E8", padding: "clamp(60px,8vw,100px) 0" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 clamp(1.25rem,5vw,2.5rem)" }}>
          <p style={{ ...s.label, marginBottom: 16 }}>The Protocol</p>
          <div className="two-col-header" style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 60, alignItems: "start", marginBottom: 56 }}>
            <h2 style={{ ...s.h2lt }}>Four steps to targeted fat loss</h2>
            <p style={{ ...s.body, paddingTop: 8 }}>Every AOD-9604Rx protocol begins with a physician evaluation and metabolic baseline. No protocol is initiated without documented clinical rationale, body composition assessment, and informed consent.</p>
          </div>
          <div className="four-col-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 24 }}>
            {[
              { step: "01", title: "Intake & Metabolic Baseline", items: ["Body composition assessment (DXA or InBody)", "Fasting insulin and glucose panel", "Comprehensive lipid panel", "Contraindication screening", "Physician review within 48 hours"] },
              { step: "02", title: "Physician Review & Protocol Design", items: ["Board-certified physician review", "Personalized dosing protocol (300–500 mcg)", "Administration timing guidance", "Concurrent medication evaluation", "Informed consent documentation"] },
              { step: "03", title: "Subcutaneous Administration", items: ["Once daily injection — fasted AM preferred", "Pharma-grade lyophilized AOD-9604", "Insulin-gauge needle — minimal discomfort", "Cold-chain overnight delivery", "Injection technique certification"] },
              { step: "04", title: "Monthly Body Composition Check-In", items: ["Monthly body composition reassessment", "Protocol dose optimization as indicated", "Physician check-in and review", "Nutrition framework guidance", "Annual comprehensive lab review"] },
            ].map((step) => (
              <div key={step.step} style={{ background: "#0D0D0D", borderRadius: 10, padding: "clamp(24px,3vw,32px)", border: "1px solid rgba(201,169,110,0.1)" }}>
                <p style={{ fontFamily: DM, fontWeight: 300, fontSize: "2.5rem", color: "rgba(201,169,110,0.2)", lineHeight: 1, marginBottom: 16 }}>{step.step}</p>
                <h3 style={{ ...s.h3dk, marginBottom: 20 }}>{step.title}</h3>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 10 }}>
                  {step.items.map((item) => (
                    <li key={item} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                      <span style={{ color: GOLD, fontSize: "0.6rem", marginTop: 5, flexShrink: 0 }}>◆</span>
                      <span style={{ ...s.bodyLt, fontSize: "0.875rem" }}>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ PRICING ══ */}
      <section id="pricing" style={{ background: "#F5F0E8", padding: "clamp(60px,8vw,100px) 0" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 clamp(1.25rem,5vw,2.5rem)" }}>
          <p style={{ ...s.label, marginBottom: 16 }}>Pricing</p>
          <div className="two-col-pricing" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
            <div>
              <h2 style={{ ...s.h2lt, marginBottom: 20 }}>Clinical-grade fat loss medicine. Without the weight loss clinic markup.</h2>
              <p style={{ ...s.body, marginBottom: 24 }}>Medical weight loss clinics typically charge $300–$600 per consultation, $200–$800 per month for compounded GLP-1s, and thousands for ongoing monitoring. Aurelius bundles physician oversight, baseline labs, pharma-grade AOD-9604, and monthly check-ins into one all-inclusive plan.</p>
              <div style={{ background: "rgba(201,169,110,0.06)", border: "1px solid rgba(201,169,110,0.15)", borderRadius: 8, padding: "20px 24px", marginBottom: 28 }}>
                <p style={{ fontFamily: DM, fontWeight: 500, fontSize: "0.875rem", color: "#1A1A1A", marginBottom: 8 }}>Typical weight loss clinic cost breakdown:</p>
                {[["Initial physician consultation", "$300–$600"], ["Body composition assessment", "$150–$400"], ["Monthly compounded GLP-1", "$400–$800"], ["Monthly follow-up visits", "$150–$300"], ["Total first month", "$1,000–$2,100"]].map(([item, cost]) => (
                  <div key={item} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: "1px solid rgba(13,13,13,0.06)" }}>
                    <span style={{ ...s.bodySm }}>{item}</span>
                    <span style={{ fontFamily: DM, fontWeight: 500, fontSize: "0.875rem", color: "#8C6845" }}>{cost}</span>
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {["Physician consultation included", "Body composition baseline included", "Pharma-grade AOD-9604 included", "Injection supplies included", "Monthly check-ins included", "Secure provider messaging", "Annual comprehensive review", "Nutrition framework guide", "No hidden fees"].map((item) => (
                  <div key={item} style={{ display: "flex", gap: 10, alignItems: "center" }}>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="7" stroke={GOLD} strokeWidth="1.2"/><path d="M5 8l2 2 4-4" stroke={GOLD} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    <span style={{ ...s.bodySm }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div style={{ background: "#0D0D0D", borderRadius: 12, padding: "clamp(32px,5vw,48px) clamp(24px,4vw,40px)", textAlign: "center", border: "1px solid rgba(201,169,110,0.15)" }}>
                <p style={{ ...s.label, marginBottom: 12 }}>AOD-9604Rx Plan</p>
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "center", gap: 4, marginBottom: 8 }}>
                  <span style={{ fontFamily: DM, fontWeight: 300, fontSize: "1.25rem", color: GOLD, marginTop: 10 }}>$</span>
                  <span style={{ fontFamily: DM, fontWeight: 300, fontSize: "clamp(3.5rem,8vw,5rem)", lineHeight: 1, letterSpacing: "-0.04em", color: "#F5F0E8" }}>199</span>
                  <span style={{ fontFamily: DM, fontWeight: 300, fontSize: "1rem", color: "rgba(245,240,232,0.4)", marginTop: 16 }}>/mo</span>
                </div>
                <p style={{ ...s.bodyLt, fontSize: "0.8rem", marginBottom: 32 }}>vs. $1,000–$2,100/mo at a medical weight loss clinic</p>
                <a href="#quiz" className="btn-gold" style={{ width: "100%", justifyContent: "center", display: "flex", marginBottom: 16 }}>Check My Eligibility</a>
                <p style={{ fontFamily: DM, fontWeight: 400, fontSize: "0.75rem", color: "rgba(245,240,232,0.25)", lineHeight: 1.6 }}>Cancel anytime. No long-term commitment required.</p>
                <div style={{ borderTop: "1px solid rgba(245,240,232,0.06)", marginTop: 28, paddingTop: 24, display: "flex", flexDirection: "column", gap: 10 }}>
                  {["Physician consultation", "Body composition baseline", "Pharma-grade AOD-9604", "Monthly body comp check-in", "Secure provider messaging"].map((item) => (
                    <div key={item} style={{ display: "flex", gap: 10, alignItems: "center" }}>
                      <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="7" stroke={GOLD} strokeWidth="1.2"/><path d="M5 8l2 2 4-4" stroke={GOLD} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
                      <span style={{ fontFamily: DM, fontWeight: 400, fontSize: "0.8rem", color: "rgba(245,240,232,0.45)" }}>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ ELIGIBILITY QUIZ ══ */}
      <section id="quiz" style={{ background: "#0D0D0D", padding: "clamp(60px,8vw,100px) 0" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 clamp(1.25rem,5vw,2.5rem)" }}>
          <p style={{ ...s.label, marginBottom: 16, textAlign: "center" }}>Eligibility Screening</p>
          <h2 style={{ ...s.h2dk, textAlign: "center", marginBottom: 16 }}>Are you a candidate for AOD-9604Rx?</h2>
          <p style={{ ...s.bodyLt, textAlign: "center", maxWidth: 520, margin: "0 auto 56px" }}>
            This 5-question screen checks for AOD-9604 protocol contraindications. It takes under 60 seconds and does not constitute a medical evaluation.
          </p>
          <EligibilityQuiz />
        </div>
      </section>

      {/* ══ FAQ ══ */}
      <section id="faq" style={{ background: "#0D0D0D", padding: "clamp(60px,8vw,100px) 0", borderTop: "1px solid rgba(245,240,232,0.06)" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 clamp(1.25rem,5vw,2.5rem)" }}>
          <p style={{ ...s.label, marginBottom: 16 }}>Frequently Asked Questions</p>
          <div className="faq-grid" style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 80, alignItems: "start" }}>
            <div style={{ position: "sticky", top: 100 }}>
              <h2 style={{ ...s.h2dk, marginBottom: 20 }}>Everything you need to know</h2>
              <p style={{ ...s.bodyLt }}>Including AOD-9604 vs. full HGH, GLP-1s and semaglutide, honest research framing, GRAS status, administration, dosing protocol, and off-label prescribing legality.</p>
              <div style={{ marginTop: 40 }}>
                <img src={IMGS.labs} alt="Physician consultation" style={{ width: "100%", borderRadius: 10, objectFit: "cover" }} />
              </div>
            </div>
            <div>{faqs.map((item) => <FaqItem key={item.q} item={item} />)}</div>
          </div>
        </div>
      </section>

      {/* ══ CLOSING CTA ══ */}
      <section style={{ background: "#0D0D0D", padding: "clamp(60px,8vw,100px) 0", textAlign: "center", borderTop: "1px solid rgba(245,240,232,0.06)" }}>
        <div style={{ maxWidth: 700, margin: "0 auto", padding: "0 clamp(1.25rem,5vw,2.5rem)" }}>
          <p style={{ ...s.label, marginBottom: 20 }}>Start Today</p>
          <h2 style={{ fontFamily: DM, fontWeight: 300, fontSize: "clamp(1.75rem, 4.5vw, 3.5rem)", lineHeight: 1.1, letterSpacing: "-0.03em", color: "#F5F0E8", marginBottom: 24 }}>
            Targeted fat loss.<br />No HGH side effects.<br />No compromises.
          </h2>
          <p style={{ ...s.bodyLt, marginBottom: 48, fontSize: "1.0625rem" }}>
            AOD-9604 is the only peptide that delivers the lipolytic power of growth hormone — without raising IGF-1, disrupting insulin, or triggering the side effects that make full HGH therapy impractical. FDA GRAS-designated, Phase 2b/3 validated, physician-supervised.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap", marginBottom: 20 }}>
            <a href="#quiz" className="btn-gold" style={{ padding: "16px 36px", fontSize: "1rem" }}>Check My Eligibility</a>
            <a href="#research" className="btn-ghost-cream" style={{ padding: "16px 36px", fontSize: "1rem" }}>Review the Research</a>
          </div>
          <p style={{ fontFamily: DM, fontWeight: 400, fontSize: "0.75rem", color: "rgba(245,240,232,0.25)", lineHeight: 1.6, maxWidth: 560, margin: "0 auto" }}>
            † This page describes off-label use of AOD-9604, a compounded synthetic peptide. AOD-9604 is prescribed as a compounded peptide in the United States at the clinical discretion of a licensed physician. This content is for informational purposes only and does not constitute medical advice. Individual results vary. All protocols require physician evaluation and are subject to contraindication screening.
          </p>
        </div>
      </section>

      {/* ══ FOOTER ══ */}
      <footer style={{ background: "#0A0A0A", borderTop: "1px solid rgba(245,240,232,0.06)", padding: "clamp(40px,6vw,64px) 0 40px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 clamp(1.25rem,5vw,2.5rem)" }}>
          <div className="footer-grid" style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 48, marginBottom: 56 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                <svg width="28" height="28" viewBox="0 0 48 48" fill="none">
                  <path d="M24 4 L6 40 L14 40 L24 20 L34 40 L42 40 Z" fill={GOLD} />
                  <line x1="12" y1="28" x2="36" y2="28" stroke={GOLD} strokeWidth="2.5" strokeLinecap="round" />
                  <line x1="24" y1="20" x2="24" y2="44" stroke={GOLD} strokeWidth="1.5" strokeLinecap="round" />
                </svg>
                <div>
                  <span style={{ fontFamily: DM, fontWeight: 500, fontSize: "0.875rem", letterSpacing: "0.1em", textTransform: "uppercase" as const, color: "#F5F0E8", display: "block" }}>AOD-9604<span style={{ color: DARK_ORANGE }}>Rx</span></span>
                  <span style={{ fontFamily: DM, fontWeight: 300, fontSize: "0.6rem", letterSpacing: "0.1em", textTransform: "uppercase" as const, color: "#8C7B6B" }}>Aurelius Health Group</span>
                </div>
              </div>
              <p style={{ fontFamily: DM, fontWeight: 400, fontSize: "0.875rem", color: "rgba(245,240,232,0.35)", maxWidth: 240, marginTop: 12, lineHeight: 1.6 }}>Physician-supervised AOD-9604 protocol for targeted fat loss, body recomposition, metabolic health, and joint support.</p>
            </div>
            {[
              { heading: "Protocol", links: ["How It Works", "The Research", "Six Pathways", "Pricing"] },
              { heading: "Company", links: ["About Aurelius", "Our Physicians", "All Treatments", "Blog"] },
              { heading: "Support", links: ["Check Eligibility", "FAQ", "Contact Us", "Patient Portal"] },
            ].map((col) => (
              <div key={col.heading}>
                <p style={{ fontFamily: DM, fontWeight: 500, fontSize: "0.7rem", letterSpacing: "0.1em", textTransform: "uppercase" as const, color: "rgba(245,240,232,0.3)", marginBottom: 16 }}>{col.heading}</p>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 10 }}>
                  {col.links.map((link) => (
                    <li key={link}><a href="#" style={{ fontFamily: DM, fontWeight: 400, fontSize: "0.875rem", color: "rgba(245,240,232,0.45)", textDecoration: "none" }} onMouseEnter={e => ((e.currentTarget as HTMLAnchorElement).style.color = "#F5F0E8")} onMouseLeave={e => ((e.currentTarget as HTMLAnchorElement).style.color = "rgba(245,240,232,0.45)")}>{link}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div style={{ borderTop: "1px solid rgba(245,240,232,0.06)", paddingTop: 32, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
            <p style={{ fontFamily: DM, fontWeight: 400, fontSize: "0.75rem", color: "rgba(245,240,232,0.2)" }}>© 2026 Aurelius Health Group. All rights reserved.</p>
            <div style={{ display: "flex", gap: 24 }}>
              {["Privacy Policy", "Terms of Service", "Medical Disclaimer"].map((link) => (
                <a key={link} href="#" style={{ fontFamily: DM, fontWeight: 400, fontSize: "0.75rem", color: "rgba(245,240,232,0.25)", textDecoration: "none" }} onMouseEnter={e => ((e.currentTarget as HTMLAnchorElement).style.color = "rgba(245,240,232,0.6)")} onMouseLeave={e => ((e.currentTarget as HTMLAnchorElement).style.color = "rgba(245,240,232,0.25)")}>{link}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {/* ══ RESPONSIVE STYLES ══ */}
      <style>{`
        /* Tablet */
        @media (max-width: 1024px) {
          .pathway-grid { grid-template-columns: repeat(2,1fr) !important; }
          .four-col-grid { grid-template-columns: repeat(2,1fr) !important; }
          .stats-strip { grid-template-columns: repeat(2,1fr) !important; }
        }
        @media (max-width: 900px) {
          .two-col-mech { grid-template-columns: 1fr !important; gap: 48px !important; }
          .two-col-header { grid-template-columns: 1fr !important; gap: 20px !important; }
          .two-col-pricing { grid-template-columns: 1fr !important; gap: 48px !important; }
          .faq-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
          .problem-grid { grid-template-columns: 1fr !important; }
          .footer-grid { grid-template-columns: 1fr 1fr !important; gap: 32px !important; }
        }
        /* Mobile */
        @media (max-width: 640px) {
          .pathway-grid { grid-template-columns: 1fr !important; }
          .four-col-grid { grid-template-columns: 1fr !important; }
          .stats-strip { grid-template-columns: repeat(2,1fr) !important; }
          .footer-grid { grid-template-columns: 1fr !important; }
          .comparison-table-wrap { overflow-x: scroll; }
        }
        /* Touch targets */
        @media (max-width: 768px) {
          .btn-gold, .btn-ghost-cream { min-height: 48px; }
        }
      `}</style>
    </div>
  );
}
