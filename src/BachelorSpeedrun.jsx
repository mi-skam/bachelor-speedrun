import { useState } from "react";

const phases = [
  {
    id: "P0",
    name: "RECON & SETUP",
    weeks: "W1–W2",
    duration: "2 Wochen",
    color: "#dc2626",
    tasks: [
      {
        cat: "Strategie",
        items: [
          "Parallel-Bewerbung: IU Fernstudium (DE) + UK Top-Up Degree (z.B. University of Derby Online, Coventry University Online)",
          "IU: B.Sc. Informatik wählen (maximale Überlappung mit 10+ Jahren IT-Erfahrung)",
          "UK: BSc Computing Top-Up (Level 6 entry, nur 120 UK credits = 60 ECTS nötig)",
          "Anrechnung/RPL-Anträge SOFORT einreichen – beide Pfade parallel",
          "Commit zu dem Pfad, der schneller freigeschalten wird",
        ],
      },
      {
        cat: "Dokumente",
        items: [
          "Alle Arbeitszeugnisse (newObjects CTO, Freelance) beglaubigt kopieren",
          "FernUni Hagen: Transcript of Records + Modulhandbücher anfordern",
          "Lebenslauf auf Englisch + Deutsch (detailliert, modular pro Kompetenz)",
          "Arbeitgeberbestätigung(en) ausfüllen lassen",
          "IHK/Zertifikate: alle IT-Zertifikate zusammentragen",
        ],
      },
      {
        cat: "Team aufbauen",
        items: [
          "Ghostwriter/Tutor (Hausarbeiten-Support, Lektorat) – 2 Personen",
          "Statistik-Tutor (falls Mathe-Module)",
          "Wissenschaftliches-Arbeiten-Coach (Thesis-Vorbereitung ab Tag 1)",
          "LLM-Agent-Stack einrichten (Claude, GPT-4, Perplexity Pro)",
          "Persönlicher Assistent (Admin, Anmeldungen, Fristen-Tracking)",
        ],
      },
      {
        cat: "Infrastruktur",
        items: [
          "Linear-Board: Projekt 'BACHELOR' mit Milestones pro Modul",
          "Obsidian-Vault: Ordner /Studium/Bachelor-Speedrun/ mit Templates",
          "Anki installieren + Spaced-Repetition-Workflow",
          "Pomodoro-Timer + Focusmate-Account",
          "Zweiter Monitor nur für Lernmaterial",
        ],
      },
    ],
  },
  {
    id: "P1",
    name: "ANRECHNUNG MAXIMIEREN",
    weeks: "W2–W6",
    duration: "4 Wochen",
    color: "#ea580c",
    tasks: [
      {
        cat: "IU-Pfad (Ziel: 90 ECTS anrechnen = Maximum 50%)",
        items: [
          "Pauschale Anrechnung: IT-Ausbildungsäquivalent durch Berufserfahrung",
          "Individuelle Anrechnung: FernUni-Hagen-Module 1:1 mappen",
          "Berufserfahrung: Arbeitgeberbestätigung → max. 5 ECTS direkt",
          "Jedes Modul einzeln gegen Berufserfahrung + Zertifikate argumentieren",
          "Widerspruch einlegen bei jeder Ablehnung – sofort, nicht warten",
        ],
      },
      {
        cat: "UK-Pfad (Ziel: Level 5/6 Entry = 240 UK credits RPL)",
        items: [
          "Portfolio of Evidence erstellen: Projektdokumentation, Code-Samples, Lehrtätigkeit",
          "FernUni Hagen ECTS → UK Credit Conversion (1 ECTS ≈ 2 UK credits)",
          "NARIC/ENIC Äquivalenz-Bescheinigung beantragen",
          "RPL Assessment Interview vorbereiten",
          "Backup: HND-Äquivalenz durch WES/NARIC prüfen lassen",
        ],
      },
    ],
  },
  {
    id: "P2",
    name: "SPRINT-EXECUTION",
    weeks: "W6–W54",
    duration: "~12 Monate",
    color: "#2563eb",
    tasks: [
      {
        cat: "IU-Szenario: 90 ECTS in 3 Semestern (18 Monate worst case)",
        items: [
          "Semester 1: 30 ECTS – 6 Module parallel, Prüfung alle 2 Wochen",
          "Semester 2: 30 ECTS – 6 Module parallel, Prüfung alle 2 Wochen",
          "Semester 3: 30 ECTS – inkl. Bachelorarbeit (12 ECTS)",
          "Jedes Modul: 1 Woche Skript + LLM-Zusammenfassung, 1 Woche Prüfung",
          "10 ECTS Bonus freischalten lassen (einmalig möglich)",
        ],
      },
      {
        cat: "UK-Szenario: 60 ECTS in 12 Monaten (best case)",
        items: [
          "3 Trimester à 10 Wochen, 2 Module pro Trimester (accelerated plan)",
          "Assignments statt Klausuren → delegierbar an Tutor-Team",
          "Dissertation: Thema aus eigenem Fachgebiet (IaC, DevOps, Automation)",
          "Coursework parallel vorbereiten, nicht sequentiell",
        ],
      },
      {
        cat: "DRY-Prinzip für Module",
        items: [
          "Jedes Modul exakt einmal lernen, Output mehrfach nutzen",
          "Hausarbeit-Template: 1x erstellen, für alle Arbeiten adaptieren",
          "Literaturverzeichnis-Pool: Zotero mit Tag-System, einmal recherchiert → immer wiederverwendet",
          "LLM-generierte Zusammenfassungen → Anki-Karten → Prüfungsvorbereitung",
          "Wissenschaftliches Schreiben: Standardstruktur + Textbausteine",
        ],
      },
    ],
  },
  {
    id: "P3",
    name: "THESIS-SPRINT",
    weeks: "W48–W58",
    duration: "10 Wochen",
    color: "#7c3aed",
    tasks: [
      {
        cat: "Vorbereitung (läuft ab P0 mit)",
        items: [
          "Thema ab Tag 1 festlegen: z.B. 'Infrastructure as Code Adoption Patterns'",
          "Literaturrecherche durch LLM-Agent + Tutor parallel zu Modulen",
          "Gliederung + Exposé in Woche 4 des Studiums fertig haben",
          "Empirischer Teil: Eigene Daten aus Berufspraxis = kein Extra-Aufwand",
        ],
      },
      {
        cat: "Execution",
        items: [
          "Woche 1-2: Forschungsfrage + Methodik finalisieren",
          "Woche 3-6: Schreiben (4h/Tag), LLM für Rohentwürfe, Tutor für Review",
          "Woche 7-8: Revision + Lektorat durch 2 unabhängige Reviewer",
          "Woche 9: Formatierung + Plagiatsprüfung",
          "Woche 10: Abgabe + Kolloquium-Vorbereitung",
        ],
      },
    ],
  },
];

const bioStack = [
  {
    category: "Schlaf",
    icon: "🛏️",
    protocol: [
      "22:00 Licht aus – 05:30 aufstehen (7.5h, 5 Zyklen à 90min)",
      "Kein Bildschirm ab 21:00 – Blaulichtfilter ab 19:00",
      "Schlafzimmer: 18°C, komplett dunkel, weißes Rauschen",
      "Magnesium Glycinat 400mg + L-Theanin 200mg vor dem Schlafen",
      "Kein Koffein nach 14:00",
    ],
  },
  {
    category: "Ernährung",
    icon: "🥗",
    protocol: [
      "Intermittierendes Fasten: 16:8 (Essensfenster 12:00–20:00)",
      "Morgens: Schwarzer Kaffee + MCT-Öl (Ketose für Fokus)",
      "Mittags: Protein-heavy (Lachs/Hähnchen + Gemüse + komplexe Carbs)",
      "Snack: Walnüsse, Blaubeeren, dunkle Schokolade (85%+)",
      "Abends: Leicht, kohlenhydratreich (fördert Serotonin → Schlaf)",
      "Supplements: Omega-3 (2g), Vitamin D3 (4000 IU), Kreatin (5g), Lion's Mane (1g)",
      "Meal Prep Sunday: gesamte Woche vorkochen → 0 Entscheidungen unter der Woche",
    ],
  },
  {
    category: "Sport",
    icon: "🏋️",
    protocol: [
      "Mo/Mi/Fr 06:00: 30min Krafttraining (Compound-Übungen → BDNF ↑)",
      "Di/Do 06:00: 20min HIIT oder Radfahren (Cardio → Hippocampus-Volumen ↑)",
      "Sa: 60min Zone-2-Cardio (langer Spaziergang/Radtour)",
      "So: Active Recovery (Yoga/Stretching, 30min)",
      "Nie >45min am Stück – diminishing returns für Kognition",
    ],
  },
  {
    category: "Meditation & Mindset",
    icon: "🧘",
    protocol: [
      "05:30–06:00: Vipassana Sitzmeditation (Anapanasati – Atembeobachtung)",
      "Keine App, kein Guided – stiller Timer, nur Atem",
      "Bodyscan abends 10min (parasympathische Aktivierung vor Schlaf)",
      "Wöchentlich 1h Gehmeditation (Kinhin) – kombiniert mit Spaziergang",
      "Kernprinzip: Anicca (Vergänglichkeit) – jedes Modul ist temporär, jede Prüfung geht vorbei",
      "Disziplin durch Gewohnheit, nicht Willenskraft – Systeme > Motivation",
    ],
  },
  {
    category: "Verzicht",
    icon: "🚫",
    protocol: [
      "Kein Alkohol (0 Toleranz – zerstört REM-Schlaf + nächsten Tag)",
      "Kein Social Media außer für MIZ-Inhalte (gebatchter 30min-Block)",
      "Keine Nachrichten/News (Informationsdiät)",
      "Kein Netflix/Streaming (Dopamin-Fasten)",
      "Keine neuen Projekte/Hobbies starten",
      "Maximal 1 soziales Event pro Woche",
      "Telefon auf DND 06:00–20:00, nur Whitelist",
    ],
  },
  {
    category: "Kognitive Enhancer (legal)",
    icon: "💊",
    protocol: [
      "Koffein + L-Theanin Stack (100mg + 200mg) – morgens + mittags",
      "Kreatin Monohydrat 5g/Tag (kognitive Funktion + Muskelaufbau)",
      "Lion's Mane Extrakt 1g/Tag (NGF-Stimulation)",
      "Rhodiola Rosea 400mg (Adaptogen gegen Stress/Burnout)",
      "Alpha-GPC 300mg vor intensiven Lernsessions",
      "Kalt duschen 2min morgens (Norepinephrin ↑ 200-300%)",
    ],
  },
];

const dailySchedule = [
  { time: "05:30", activity: "Aufstehen, kalte Dusche", type: "routine" },
  { time: "05:45", activity: "Vipassana Meditation (30min)", type: "mind" },
  { time: "06:15", activity: "Sport (30min)", type: "body" },
  { time: "06:45", activity: "Kaffee + MCT, Tagesplanung (15min)", type: "routine" },
  { time: "07:00", activity: "DEEP WORK Block 1 – Lernmaterial (2.5h)", type: "study" },
  { time: "09:30", activity: "Pause – Spaziergang 15min", type: "break" },
  { time: "09:45", activity: "DEEP WORK Block 2 – Übungen/Assignments (2h)", type: "study" },
  { time: "11:45", activity: "Pause + leichtes Stretching", type: "break" },
  { time: "12:00", activity: "Mittagessen (Meal Prep)", type: "routine" },
  { time: "12:30", activity: "DEEP WORK Block 3 – Prüfungsvorbereitung/Anki (2h)", type: "study" },
  { time: "14:30", activity: "Pause – Spaziergang/frische Luft 20min", type: "break" },
  { time: "14:50", activity: "DEEP WORK Block 4 – Hausarbeiten/Thesis (2h)", type: "study" },
  { time: "16:50", activity: "Admin-Block: Emails, Fristen, Team-Sync (40min)", type: "admin" },
  { time: "17:30", activity: "Freelance-Arbeit / MIZ (wenn nötig, max 2h)", type: "work" },
  { time: "19:30", activity: "Abendessen", type: "routine" },
  { time: "20:00", activity: "Freie Zeit: Lesen, Spaziergang, Gespräche", type: "free" },
  { time: "21:00", activity: "Bildschirm aus, Bodyscan, Journaling", type: "mind" },
  { time: "22:00", activity: "Schlaf", type: "routine" },
];

const typeColors = {
  study: "#2563eb",
  mind: "#7c3aed",
  body: "#059669",
  routine: "#64748b",
  break: "#84cc16",
  admin: "#f59e0b",
  work: "#dc2626",
  free: "#06b6d4",
};

const delegationMatrix = [
  { task: "Skript lesen & verstehen", who: "DU", reason: "Prüfungswissen muss im Kopf sein" },
  { task: "Skript-Zusammenfassung", who: "LLM-AGENT", reason: "Claude/GPT → Bullet Points in 10min" },
  { task: "Anki-Karten erstellen", who: "LLM-AGENT", reason: "Automatisiert aus Zusammenfassungen" },
  { task: "Literaturrecherche", who: "LLM + TUTOR", reason: "Perplexity Pro + Scholar-Zugang" },
  { task: "Hausarbeit Rohentwurf", who: "DU + LLM", reason: "Struktur von dir, Textblöcke LLM-assisted" },
  { task: "Hausarbeit Lektorat", who: "TUTOR/GHOSTWRITER", reason: "Professionelles Review + Korrektur" },
  { task: "Formatierung/Layout", who: "ASSISTENT", reason: "Templates + Automatisierung" },
  { task: "Prüfungsanmeldung", who: "ASSISTENT", reason: "Fristen tracken, anmelden" },
  { task: "Plagiatsprüfung", who: "ASSISTENT + TOOL", reason: "Turnitin/iThenticate" },
  { task: "Thesis Datenerhebung", who: "DU + ASSISTENT", reason: "Eigene Berufsdaten + Aufbereitung" },
  { task: "Thesis Schreiben", who: "DU", reason: "Muss deine Stimme sein" },
  { task: "Thesis Review", who: "2x EXTERNE REVIEWER", reason: "Unabhängiges Feedback" },
  { task: "Admin/Bürokratie", who: "ASSISTENT", reason: "0 kognitive Last für dich" },
  { task: "Widersprüche/Anträge", who: "ASSISTENT + DU", reason: "Vorlage: Assistent, Sign-off: du" },
];

const costEstimate = [
  { item: "IU Studiengebühren (Vollzeit, 18 Mo.)", cost: "~7.200€", note: "399€/Mo × 18" },
  { item: "UK Alternative (Top-Up, 12 Mo.)", cost: "~6.000-9.000£", note: "Je nach Uni" },
  { item: "Tutor/Ghostwriter (2 Personen, 12 Mo.)", cost: "~6.000€", note: "500€/Mo gesamt" },
  { item: "Wissenschafts-Coach", cost: "~2.400€", note: "200€/Mo × 12" },
  { item: "Persönlicher Assistent (Teilzeit)", cost: "~4.800€", note: "400€/Mo × 12" },
  { item: "LLM-Subscriptions (Claude Pro, GPT Plus, Perplexity)", cost: "~720€", note: "60€/Mo × 12" },
  { item: "Supplements & Biohacking", cost: "~1.200€", note: "100€/Mo × 12" },
  { item: "NARIC-Bewertung (UK-Pfad)", cost: "~200€", note: "Einmalig" },
  { item: "Beglaubigungen/Porto/Gebühren", cost: "~500€", note: "Diverse" },
  { item: "Anki + Tools + Bücher", cost: "~300€", note: "Einmalig" },
];

function Section({ title, children, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div style={{ marginBottom: 16, border: "1px solid #334155", borderRadius: 8, overflow: "hidden" }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: "100%", padding: "12px 16px", background: "#1e293b", color: "#f1f5f9",
          border: "none", cursor: "pointer", display: "flex", justifyContent: "space-between",
          alignItems: "center", fontSize: 16, fontWeight: 700,
        }}
      >
        {title}
        <span style={{ fontSize: 20 }}>{open ? "▾" : "▸"}</span>
      </button>
      {open && <div style={{ padding: 16, background: "#0f172a" }}>{children}</div>}
    </div>
  );
}

export default function BachelorSpeedrun() {
  const [activePhase, setActivePhase] = useState("P0");

  return (
    <div style={{ fontFamily: "'Inter', system-ui, sans-serif", background: "#0f172a", color: "#e2e8f0", minHeight: "100vh", padding: 24 }}>
      <div style={{ maxWidth: 960, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 32, borderBottom: "2px solid #dc2626", paddingBottom: 24 }}>
          <h1 style={{ fontSize: 28, fontWeight: 800, color: "#f1f5f9", margin: 0, letterSpacing: "-0.5px" }}>
            OPERATION BACHELOR SPEEDRUN
          </h1>
          <p style={{ color: "#94a3b8", margin: "8px 0 0", fontSize: 14 }}>
            Ziel: Anerkannter Bachelor in minimaler Zeit · Kein Kompromiss · Volle Ressourcen
          </p>
        </div>

        {/* Critical Path Decision */}
        <Section title="⚡ KRITISCHER PFAD – DECISION MATRIX">
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr style={{ background: "#1e293b" }}>
                {["Kriterium", "IU Fernstudium (DE)", "UK Top-Up Online"].map(h => (
                  <th key={h} style={{ padding: "10px 12px", textAlign: "left", borderBottom: "2px solid #334155", color: "#94a3b8", fontWeight: 600 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ["Minimale Restzeit", "18 Monate (3 Semester)", "12 Monate (3 Trimester)"],
                ["Max. Anrechnung", "50% = 90 ECTS", "66% = 240 UK credits"],
                ["Prüfungsformat", "Online-Klausur 24/7", "Coursework/Assignments"],
                ["Sprache", "Deutsch", "Englisch"],
                ["Anerkennung in DE", "Direkt (staatlich)", "Bologna-konform (automatisch)"],
                ["Starttermin", "Jederzeit", "Jan/Sep (meist)"],
                ["Risiko", "Niedrig (bekanntes System)", "Mittel (RPL-Bewertung unsicher)"],
                ["Delegierbarkeit", "Gering (Klausuren = DU)", "Hoch (Assignments)"],
                ["Kosten", "~7.200€", "~7.000-10.000£"],
                ["EMPFEHLUNG", "🟡 BACKUP", "🟢 PRIMARY (wenn RPL klappt)"],
              ].map(([k, ...vals], i) => (
                <tr key={i} style={{ borderBottom: "1px solid #1e293b" }}>
                  <td style={{ padding: "8px 12px", fontWeight: i === 9 ? 700 : 500, color: i === 9 ? "#22c55e" : "#e2e8f0" }}>{k}</td>
                  {vals.map((v, j) => (
                    <td key={j} style={{ padding: "8px 12px", color: i === 9 ? (j === 1 ? "#22c55e" : "#eab308") : "#cbd5e1" }}>{v}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <div style={{ marginTop: 12, padding: 12, background: "#1e293b", borderRadius: 6, fontSize: 13, color: "#94a3b8", borderLeft: "3px solid #dc2626" }}>
            <strong style={{ color: "#f1f5f9" }}>Strategie:</strong> Beide Pfade in W1 parallel starten. IU-Einschreibung + UK-RPL-Antrag gleichzeitig. 
            In W4-6 liegt das RPL-Ergebnis vor → Commit auf den schnelleren Pfad. IU sofort beginnen (kein Zeitverlust), UK-Module starten sobald zugelassen.
            Falls UK-RPL scheitert → IU läuft bereits.
          </div>
        </Section>

        {/* Phase Timeline */}
        <Section title="📅 PHASEN-ÜBERSICHT (GANTT)">
          <div style={{ display: "flex", gap: 4, marginBottom: 16 }}>
            {phases.map(p => (
              <button key={p.id} onClick={() => setActivePhase(p.id)}
                style={{
                  padding: "8px 16px", borderRadius: 6, border: activePhase === p.id ? `2px solid ${p.color}` : "1px solid #334155",
                  background: activePhase === p.id ? p.color + "20" : "#1e293b",
                  color: activePhase === p.id ? p.color : "#94a3b8",
                  cursor: "pointer", fontSize: 12, fontWeight: 600,
                }}>
                {p.id}: {p.name}
              </button>
            ))}
          </div>
          {/* Gantt-like visualization */}
          <div style={{ position: "relative", marginBottom: 16 }}>
            {phases.map(p => {
              const starts = { P0: 0, P1: 3, P2: 10, P3: 83 };
              const widths = { P0: 3, P1: 7, P2: 73, P3: 17 };
              return (
                <div key={p.id} style={{ display: "flex", alignItems: "center", marginBottom: 6 }}>
                  <div style={{ width: 80, fontSize: 11, color: "#94a3b8", fontWeight: 600, flexShrink: 0 }}>{p.id}</div>
                  <div style={{ flex: 1, position: "relative", height: 28 }}>
                    <div style={{
                      position: "absolute", left: `${starts[p.id]}%`, width: `${widths[p.id]}%`,
                      height: "100%", background: p.color + "40", border: `1px solid ${p.color}`,
                      borderRadius: 4, display: "flex", alignItems: "center", paddingLeft: 8,
                      fontSize: 11, color: p.color, fontWeight: 600, cursor: "pointer",
                    }} onClick={() => setActivePhase(p.id)}>
                      {p.weeks} · {p.duration}
                    </div>
                  </div>
                </div>
              );
            })}
            <div style={{ display: "flex", marginTop: 4, marginLeft: 80 }}>
              {[0, 3, 6, 9, 12, 15, 18].map(m => (
                <div key={m} style={{ flex: 1, fontSize: 10, color: "#475569", textAlign: m === 0 ? "left" : "center" }}>
                  M{m}
                </div>
              ))}
            </div>
          </div>

          {/* Active Phase Detail */}
          {phases.filter(p => p.id === activePhase).map(p => (
            <div key={p.id}>
              <h3 style={{ color: p.color, fontSize: 16, margin: "0 0 12px", borderBottom: `1px solid ${p.color}40`, paddingBottom: 8 }}>
                {p.id}: {p.name} ({p.weeks})
              </h3>
              {p.tasks.map((t, i) => (
                <div key={i} style={{ marginBottom: 12 }}>
                  <h4 style={{ color: "#f1f5f9", fontSize: 13, margin: "0 0 6px", fontWeight: 600 }}>{t.cat}</h4>
                  <ul style={{ margin: 0, paddingLeft: 20 }}>
                    {t.items.map((item, j) => (
                      <li key={j} style={{ fontSize: 12, color: "#cbd5e1", marginBottom: 4, lineHeight: 1.5 }}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ))}
        </Section>

        {/* Delegation Matrix */}
        <Section title="👥 DELEGATION MATRIX (RACI-light)">
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
            <thead>
              <tr style={{ background: "#1e293b" }}>
                {["Aufgabe", "Wer", "Begründung"].map(h => (
                  <th key={h} style={{ padding: "8px 10px", textAlign: "left", borderBottom: "2px solid #334155", color: "#94a3b8", fontWeight: 600 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {delegationMatrix.map((row, i) => (
                <tr key={i} style={{ borderBottom: "1px solid #1e293b" }}>
                  <td style={{ padding: "6px 10px", color: "#e2e8f0" }}>{row.task}</td>
                  <td style={{ padding: "6px 10px", fontWeight: 700, color:
                    row.who === "DU" ? "#dc2626" :
                    row.who.includes("LLM") ? "#22c55e" :
                    row.who.includes("TUTOR") || row.who.includes("GHOSTWRITER") || row.who.includes("REVIEWER") ? "#3b82f6" :
                    "#eab308"
                  }}>{row.who}</td>
                  <td style={{ padding: "6px 10px", color: "#94a3b8" }}>{row.reason}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Section>

        {/* Daily Schedule */}
        <Section title="⏰ TAGESABLAUF (Mo–Fr)">
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 12 }}>
            {Object.entries(typeColors).map(([type, color]) => (
              <span key={type} style={{ fontSize: 11, padding: "2px 8px", borderRadius: 4, background: color + "20", color, border: `1px solid ${color}40` }}>
                {type.toUpperCase()}
              </span>
            ))}
          </div>
          <div>
            {dailySchedule.map((s, i) => (
              <div key={i} style={{
                display: "flex", alignItems: "center", padding: "6px 0",
                borderBottom: i < dailySchedule.length - 1 ? "1px solid #1e293b" : "none",
              }}>
                <span style={{ width: 50, fontSize: 12, color: "#94a3b8", fontWeight: 600, fontFamily: "monospace", flexShrink: 0 }}>{s.time}</span>
                <span style={{
                  width: 8, height: 8, borderRadius: "50%", background: typeColors[s.type],
                  marginRight: 10, flexShrink: 0,
                }} />
                <span style={{ fontSize: 13, color: s.type === "study" ? "#93c5fd" : "#cbd5e1", fontWeight: s.type === "study" ? 600 : 400 }}>
                  {s.activity}
                </span>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 12, padding: 10, background: "#1e293b", borderRadius: 6, fontSize: 12, color: "#94a3b8" }}>
            <strong style={{ color: "#f1f5f9" }}>Lernzeit:</strong> 8.5h Deep Work / Tag · 42.5h / Woche · 
            <strong style={{ color: "#f1f5f9" }}> Samstag:</strong> 4h Lernen + 4h Freizeit · 
            <strong style={{ color: "#f1f5f9" }}> Sonntag:</strong> Meal Prep + Wochenplanung + Erholung (kein Studium)
          </div>
        </Section>

        {/* Biohacking Stack */}
        <Section title="🧬 PERFORMANCE STACK (Bio/Mind/Body)" defaultOpen={false}>
          {bioStack.map((cat, i) => (
            <div key={i} style={{ marginBottom: 16 }}>
              <h4 style={{ color: "#f1f5f9", fontSize: 14, margin: "0 0 8px" }}>
                {cat.icon} {cat.category}
              </h4>
              <ul style={{ margin: 0, paddingLeft: 20 }}>
                {cat.protocol.map((item, j) => (
                  <li key={j} style={{ fontSize: 12, color: "#cbd5e1", marginBottom: 4, lineHeight: 1.5 }}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </Section>

        {/* Modul-Durchlauf-Methodik */}
        <Section title="🔄 MODUL-SPEEDRUN-METHODIK (pro Modul)" defaultOpen={false}>
          <div style={{ fontSize: 13, lineHeight: 1.7, color: "#cbd5e1" }}>
            {[
              { day: "Tag 1", title: "INTAKE", desc: "Skript komplett durch LLM zusammenfassen lassen. 20-Seiten-Summary erstellen. Kernkonzepte identifizieren. Anki-Deck generieren (50-100 Karten)." },
              { day: "Tag 2-3", title: "DEEP DIVE", desc: "Summary lesen, nicht das Skript. Verständnislücken identifizieren. Für Lücken: gezielt im Skript nachlesen. YouTube/Podcasts für schwierige Konzepte." },
              { day: "Tag 4-5", title: "ACTIVE RECALL", desc: "Anki-Karten durcharbeiten (3× täglich, je 15min). Probe-Klausuren durchrechnen (alte Prüfungen, LLM-generierte Fragen). Schwächen identifizieren → gezieltes Nachlernen." },
              { day: "Tag 6", title: "SIMULATION", desc: "Komplette Klausursimulation unter Zeitdruck. Ergebnis analysieren. Last-Minute-Lücken schließen." },
              { day: "Tag 7", title: "PRÜFUNG", desc: "Online-Klausur ablegen (IU: 24/7 verfügbar). Sofort danach: nächstes Modul starten. Kein 'Pause machen weil ich es mir verdient habe'." },
            ].map((d, i) => (
              <div key={i} style={{ display: "flex", marginBottom: 10, padding: 10, background: "#1e293b", borderRadius: 6 }}>
                <div style={{ width: 70, flexShrink: 0, fontWeight: 700, color: "#3b82f6", fontSize: 12 }}>{d.day}</div>
                <div>
                  <strong style={{ color: "#f1f5f9" }}>{d.title}: </strong>
                  {d.desc}
                </div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 8, padding: 10, background: "#dc262620", borderRadius: 6, borderLeft: "3px solid #dc2626", fontSize: 12, color: "#fca5a5" }}>
            7 Tage pro Modul × 18 Module (bei 90 ECTS Rest, à 5 ECTS) = 126 Tage = ~4.5 Monate reine Lernzeit. 
            Rest: Hausarbeiten, Thesis, Buffer. IU-Bottleneck ist das Semester-Cap (30 ECTS/6 Mo), nicht deine Lerngeschwindigkeit.
          </div>
        </Section>

        {/* LLM Agent Stack */}
        <Section title="🤖 LLM-AGENT-STACK" defaultOpen={false}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
            <thead>
              <tr style={{ background: "#1e293b" }}>
                {["Agent", "Tool", "Aufgabe", "Automatisierung"].map(h => (
                  <th key={h} style={{ padding: "8px 10px", textAlign: "left", borderBottom: "2px solid #334155", color: "#94a3b8" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ["Summarizer", "Claude Pro", "Skripte → 20-Seiten-Summaries", "Prompt-Template pro Modultyp"],
                ["Flashcard Gen", "Claude/GPT", "Summary → Anki-Karten (.apkg)", "Obsidian → Anki Plugin"],
                ["Exam Simulator", "GPT-4 / Claude", "Prüfungsfragen generieren + bewerten", "System-Prompt mit IU-Prüfungsstil"],
                ["Research Agent", "Perplexity Pro", "Literaturrecherche für Hausarbeiten", "Zotero-Integration"],
                ["Writing Assistant", "Claude", "Hausarbeiten-Rohfassung + Revision", "Style Guide als System-Prompt"],
                ["Thesis Co-Pilot", "Claude", "Gliederung, Argumentation, Gegencheck", "Iteratives Prompting"],
                ["Admin Bot", "Custom (n8n/Make)", "Fristen-Reminders, Anmeldungen tracken", "Linear → Slack/Email Alerts"],
                ["Anki Scheduler", "Anki + FSRS", "Optimaler Wiederholungszeitpunkt", "Built-in FSRS-Algorithmus"],
              ].map((row, i) => (
                <tr key={i} style={{ borderBottom: "1px solid #1e293b" }}>
                  {row.map((cell, j) => (
                    <td key={j} style={{ padding: "6px 10px", color: j === 0 ? "#22c55e" : "#cbd5e1" }}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Section>

        {/* Medien-Mix */}
        <Section title="📚 MEDIEN-MIX PRO MODUL" defaultOpen={false}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
            <thead>
              <tr style={{ background: "#1e293b" }}>
                {["Medium", "Einsatz", "Wann", "Zeitbudget"].map(h => (
                  <th key={h} style={{ padding: "8px 10px", textAlign: "left", borderBottom: "2px solid #334155", color: "#94a3b8" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ["IU-Skript (digital)", "Primärquelle, LLM-Input", "Tag 1", "1h"],
                ["LLM-Summary (PDF)", "Komprimiertes Lernmaterial", "Tag 1-6", "Hauptmedium"],
                ["IU-Lernvideos", "Visuelle Konzepte, schwierige Themen", "Tag 2-3", "1-2h"],
                ["YouTube (3Blue1Brown, etc.)", "Alternative Erklärungen", "Bei Verständnislücken", "30min"],
                ["Podcasts/Audiobooks", "Passive Wiederholung beim Sport/Pendeln", "Täglich", "30min"],
                ["Anki Flashcards", "Active Recall + Spaced Repetition", "Tag 2-7, 3×/Tag", "45min/Tag"],
                ["Lehrbücher (Springer, O'Reilly)", "Tiefgang bei Kernthemen", "Nur wenn nötig", "30min"],
                ["Probe-Klausuren", "Prüfungssimulation", "Tag 5-6", "2h"],
                ["Peer-Discussion (Discord/Slack)", "Verständnis validieren", "Einmal pro Modul", "30min"],
                ["Obsidian-Notizen", "Verknüpftes Wissen, Langzeitgedächtnis", "Fortlaufend", "15min/Tag"],
              ].map((row, i) => (
                <tr key={i} style={{ borderBottom: "1px solid #1e293b" }}>
                  {row.map((cell, j) => (
                    <td key={j} style={{ padding: "6px 10px", color: j === 0 ? "#f1f5f9" : "#cbd5e1", fontWeight: j === 0 ? 600 : 400 }}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Section>

        {/* Cost Estimate */}
        <Section title="💰 KOSTENÜBERSICHT" defaultOpen={false}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
            <thead>
              <tr style={{ background: "#1e293b" }}>
                {["Posten", "Kosten", "Anmerkung"].map(h => (
                  <th key={h} style={{ padding: "8px 10px", textAlign: "left", borderBottom: "2px solid #334155", color: "#94a3b8" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {costEstimate.map((row, i) => (
                <tr key={i} style={{ borderBottom: "1px solid #1e293b" }}>
                  <td style={{ padding: "6px 10px", color: "#e2e8f0" }}>{row.item}</td>
                  <td style={{ padding: "6px 10px", color: "#22c55e", fontWeight: 600, fontFamily: "monospace" }}>{row.cost}</td>
                  <td style={{ padding: "6px 10px", color: "#94a3b8" }}>{row.note}</td>
                </tr>
              ))}
              <tr style={{ background: "#1e293b" }}>
                <td style={{ padding: "8px 10px", fontWeight: 700, color: "#f1f5f9" }}>GESAMT (IU-Pfad)</td>
                <td style={{ padding: "8px 10px", fontWeight: 700, color: "#22c55e", fontFamily: "monospace" }}>~23.000€</td>
                <td style={{ padding: "8px 10px", color: "#94a3b8" }}>All-in, 18 Monate</td>
              </tr>
            </tbody>
          </table>
        </Section>

        {/* Risk Register */}
        <Section title="⚠️ RISIKO-REGISTER" defaultOpen={false}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
            <thead>
              <tr style={{ background: "#1e293b" }}>
                {["Risiko", "Impact", "Wahrsch.", "Mitigation"].map(h => (
                  <th key={h} style={{ padding: "8px 10px", textAlign: "left", borderBottom: "2px solid #334155", color: "#94a3b8" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ["Anrechnung unter 50%", "Hoch", "Mittel", "Widerspruch + individuelle Nachprüfung jedes Moduls"],
                ["UK RPL wird abgelehnt", "Hoch", "Mittel", "IU läuft parallel als Fallback"],
                ["Burnout / Überlastung", "Kritisch", "Hoch", "Strikte Ruhetage, Meditation, Sport non-negotiable"],
                ["Prüfung nicht bestanden", "Mittel", "Niedrig", "Wiederholung in 2 Wochen (IU erlaubt das)"],
                ["Freelance-Arbeit kollidiert", "Mittel", "Hoch", "Stunden reduzieren oder 3 Monate pausieren"],
                ["Technische Probleme (Proctor)", "Niedrig", "Niedrig", "Backup-Gerät, stabiles Internet, Prüfungszentrum als Plan B"],
                ["Thesis-Betreuer unresponsive", "Mittel", "Niedrig", "Zweiten Betreuer identifizieren, proaktiv Termine setzen"],
                ["Motivationsverlust", "Kritisch", "Mittel", "Accountability-Partner, tägliches Tracking, Meilenstein-Belohnungen"],
              ].map((row, i) => (
                <tr key={i} style={{ borderBottom: "1px solid #1e293b" }}>
                  <td style={{ padding: "6px 10px", color: "#e2e8f0" }}>{row[0]}</td>
                  <td style={{ padding: "6px 10px", color: row[1] === "Kritisch" ? "#dc2626" : row[1] === "Hoch" ? "#f59e0b" : "#22c55e", fontWeight: 600 }}>{row[1]}</td>
                  <td style={{ padding: "6px 10px", color: "#94a3b8" }}>{row[2]}</td>
                  <td style={{ padding: "6px 10px", color: "#cbd5e1" }}>{row[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Section>

        {/* KPIs */}
        <Section title="📊 KPIs & TRACKING" defaultOpen={false}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12 }}>
            {[
              { label: "Module/Woche", target: "1-2", unit: "abgeschlossen", color: "#3b82f6" },
              { label: "Anki-Retention", target: ">90%", unit: "Recall-Rate", color: "#22c55e" },
              { label: "Deep Work", target: "8h+", unit: "pro Tag (Mo-Fr)", color: "#7c3aed" },
              { label: "Prüfungsnote", target: "≥4.0", unit: "reicht, Bestehen > Perfektion", color: "#f59e0b" },
              { label: "Schlaf", target: "7-8h", unit: "pro Nacht, keine Ausnahmen", color: "#06b6d4" },
              { label: "Sport", target: "5×/Wo", unit: "nie ausfallen lassen", color: "#059669" },
            ].map((kpi, i) => (
              <div key={i} style={{ padding: 16, background: "#1e293b", borderRadius: 8, borderTop: `3px solid ${kpi.color}` }}>
                <div style={{ fontSize: 24, fontWeight: 800, color: kpi.color }}>{kpi.target}</div>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#f1f5f9", marginTop: 4 }}>{kpi.label}</div>
                <div style={{ fontSize: 11, color: "#94a3b8", marginTop: 2 }}>{kpi.unit}</div>
              </div>
            ))}
          </div>
        </Section>

        {/* Core Principles */}
        <Section title="🔥 OPERATIVE PRINZIPIEN" defaultOpen={false}>
          <div style={{ display: "grid", gap: 8 }}>
            {[
              { principle: "BESTEHEN > PERFEKTION", desc: "Eine 4.0 und eine 1.0 sind beide 'Bachelor'. Zeitoptimierung schlägt Notenoptimierung." },
              { principle: "DRY (Don't Repeat Yourself)", desc: "Jeder Output wird mehrfach genutzt: Hausarbeit-Recherche → Thesis-Literatur. Anki-Karten → Prüfung + spätere Module." },
              { principle: "PARETO (80/20)", desc: "80% des Prüfungsstoffs in 20% der Zeit lernen. Den Rest nur bei Bedarf vertiefen." },
              { principle: "TIMEBOXING", desc: "Jedes Modul hat exakt 7 Tage. Kein Modul bekommt mehr Zeit, egal wie interessant." },
              { principle: "DELEGATION FIRST", desc: "Jede Aufgabe wird zuerst auf Delegierbarkeit geprüft. Nur was NUR DU machen kannst, machst du selbst." },
              { principle: "ANICCA (Vergänglichkeit)", desc: "Jedes Modul geht vorbei. Jede schwere Prüfung geht vorbei. Kein Zustand ist permanent. Weiter." },
              { principle: "SYSTEMS > WILLPOWER", desc: "Tagesablauf, Meal Prep, Auto-Anmeldung – alles systemisch. Keine täglichen Entscheidungen." },
              { principle: "NO ZERO DAYS", desc: "Auch an schlechten Tagen: mindestens 1 Anki-Session + 1 Stunde Lesen. Momentum bewahren." },
            ].map((p, i) => (
              <div key={i} style={{ padding: 12, background: "#1e293b", borderRadius: 6, display: "flex", gap: 12 }}>
                <span style={{ fontWeight: 800, color: "#dc2626", fontSize: 13, minWidth: 200, flexShrink: 0 }}>{p.principle}</span>
                <span style={{ fontSize: 12, color: "#cbd5e1" }}>{p.desc}</span>
              </div>
            ))}
          </div>
        </Section>

        {/* Footer */}
        <div style={{ textAlign: "center", marginTop: 32, padding: 16, color: "#475569", fontSize: 11, borderTop: "1px solid #1e293b" }}>
          Best Case: 12 Monate (UK Top-Up + max RPL) · Realistic Case: 18 Monate (IU + 50% Anrechnung) · Worst Case: 24 Monate (weniger Anrechnung als erwartet)
        </div>
      </div>
    </div>
  );
}