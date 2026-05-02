const mathLabels = {
  1: "Avoid it if possible",
  2: "Very uncomfortable",
  3: "Manage with effort",
  4: "Okay with basics",
  5: "Comfortable with the basics",
  6: "Fairly confident",
  7: "Strong when motivated",
  8: "One of my good areas",
  9: "A real strength",
  10: "One of my strongest assets",
};

const sources = {
  vdabKnelpuntList: {
    label: "S1",
    title: "VDAB Knelpuntberoepenlijst",
    url: "https://www.vdab.be/trends-en-cijfers/knelpuntberoepenlijst",
    summary:
      "Official Flemish shortage-occupation list. VDAB says 227 bottleneck occupations remained in 2026.",
  },
  vdabPress2026: {
    label: "S2",
    title: "VDAB press note on 2026 bottlenecks",
    url: "https://www.vdab.be/nieuws-voor-de-pers/algemeen/arbeidsmarkt-minder-krap-maar-knelpunten-zijn-hardnekkig",
    summary:
      "VDAB published this on February 5, 2026 and notes that nursing stays in the top ten bottlenecks while technical profiles remain hard to fill.",
  },
  vdabBeroepen: {
    label: "S3",
    title: "VDAB Beroepen in Cijfers",
    url: "https://www.vdab.be/trends-en-cijfers/beroepen",
    summary:
      "Occupation-level dashboard for vacancies, jobseekers, language expectations, and shortage pressure, updated monthly.",
  },
  studyInFlanders: {
    label: "S4",
    title: "Study in Flanders",
    url: "https://www.studyinflanders.be/",
    summary:
      "Official international-facing site for studying in Flanders and Brussels.",
  },
  studyProgrammes: {
    label: "S5",
    title: "Study in Flanders programme finder",
    url: "https://www.studyinflanders.be/programmes",
    summary:
      "Official programme directory for foreign-language programmes offered by Flemish higher education institutions.",
  },
  higherEducationRegister: {
    label: "S6",
    title: "Vlaanderen.be route to the Higher Education Register",
    url: "https://www.vlaanderen.be/onderwijs-en-vorming/een-onderwijsinstelling-of-opleiding-kiezen/op-zoek-naar-een-instelling-of-opleiding-in-het-hoger-onderwijs",
    summary:
      "Official page explaining how to find recognised graduaat, bachelor, and master programmes in Flanders.",
  },
  competent: {
    label: "S7",
    title: "VDAB Competent",
    url: "https://extranet.vdab.be/competent",
    summary:
      "Official Belgian occupation and competency database used by VDAB for skill-based labour-market matching.",
  },
  regulated: {
    label: "S8",
    title: "VDAB guidance on regulated professions",
    url: "https://www.vdab.be/orienteren/nieuwkomer/hoogopgeleid-en-anderstalig/gereglementeerde-beroepen",
    summary:
      "Official guidance for international students and workers on regulated professions and recognition steps in Belgium.",
  },
  nursingTraining: {
    label: "S9",
    title: "VDAB nursing training page",
    url: "https://www.vdab.be/vindeenopleiding/opleidingen/verpleegkunde",
    summary:
      "Official VDAB training page for nursing, presented as a strong-work-chance route for jobseekers.",
  },
  nursingSelfCheck: {
    label: "S10",
    title: "VDAB nursing self-assessment tool",
    url: "https://www.vdab.be/orienteren/beroepen-en-sectoren/zorg/inschatting",
    summary:
      "Official self-check that helps candidates judge whether nursing is a realistic fit before committing.",
  },
  socialWorkTraining: {
    label: "S11",
    title: "VDAB social work training page",
    url: "https://www.vdab.be/vindeenopleiding/opleidingen/maatschappelijk-werker",
    summary:
      "Official VDAB page for social work training. It is marked as a bottleneck occupation with a strong chance of work.",
  },
  cybersecurityTraining: {
    label: "S12",
    title: "VDAB cybersecurity training page",
    url: "https://www.vdab.be/vindeenopleiding/opleidingen/security",
    summary:
      "Official VDAB page for professional bachelor cybersecurity routes, listed as a bottleneck training path.",
  },
  architectureTraining: {
    label: "S13",
    title: "VDAB architecture / built-environment training page",
    url: "https://www.vdab.be/vindeenopleiding/opleidingen/architectuur",
    summary:
      "Official training page tying architecture-adjacent routes to shortage-linked construction opportunities.",
  },
  educationKnelpuntPdf: {
    label: "S14",
    title: "VDAB 2026 bottleneck study PDF",
    url: "https://www.vdab.be/sites/default/files/media/files/Knelpuntberoepen2026.pdf",
    summary:
      "Official PDF version of the 2026 bottleneck study. It lists multiple teaching roles as shortage occupations, with regional and subject differences.",
  },
  educationSector: {
    label: "S15",
    title: "VDAB education sector report",
    url: "https://www.vdab.be/trendsdoc/sectorrapporten/onderwijs.pdf",
    summary:
      "Official sector report for education in Flanders, useful for labour-market context around teaching.",
  },
  statbelWages: {
    label: "S16",
    title: "Statbel wages overview",
    url: "https://statbel.fgov.be/en/themes/work-training/wages-and-labourcost/overview-belgian-wages-and-salaries",
    summary:
      "Official Belgian wage overview. Useful for broad salary context, but the published page notes October 2022 reference data and sector coverage caveats.",
  },
  choiceInfo: {
    label: "S17",
    title: "Vlaanderen.be study-choice help",
    url: "https://onderwijs.vlaanderen.be/nl/studenten/vind-een-opleiding-of-instelling",
    summary:
      "Official page stating that Onderwijskiezer provides objective and independent information to support study choice.",
  },
};

const careers = [
  {
    id: "nursing",
    title: "Nursing & Patient Care",
    subtitle: "High-trust route with strong public-demand signals",
    track: "Professionally oriented and regulated",
    evidenceStrength: "Strong",
    overview:
      "This path fits students who want meaningful human contact, a clearer route into work, and labour-market demand that is explicitly visible in official Flemish sources.",
    backgroundWeights: {
      science_health: 24,
      care_education: 20,
      humanities_social: 7,
      fresh_start: 8,
    },
    environmentWeights: {
      people: 22,
      organized_operations: 7,
      lab_technical: 6,
    },
    priorityWeights: {
      job_security: 18,
      meaning_impact: 19,
      work_life_balance: 4,
      promotion_growth: 8,
    },
    durationWeights: { practical: 14, long_university: 6, open: 11 },
    mathRange: [4, 7],
    penalties: {
      avoid_shift_work: 18,
      avoid_regulated_professions: 18,
      need_english_friendly_start: 14,
      prefer_predictable_schedule: 10,
    },
    signals: [
      {
        text: "VDAB still flags nursing as one of the hardest profiles to fill in Flanders in 2026.",
        sources: ["vdabKnelpuntList", "vdabPress2026"],
      },
      {
        text: "VDAB offers both a nursing training route and a self-assessment tool, which makes this path more checkable than many generic quiz suggestions.",
        sources: ["nursingTraining", "nursingSelfCheck"],
      },
    ],
    routes: [
      {
        text: "Use the Higher Education Register to compare recognised nursing programmes in Flanders.",
        sources: ["higherEducationRegister"],
      },
      {
        text: "Use Study in Flanders to verify institution profiles and the teaching language before applying.",
        sources: ["studyInFlanders", "studyProgrammes"],
      },
    ],
    watchouts: [
      "Dutch matters heavily in placements and patient-facing work.",
      "This is a regulated profession, so recognition and access rules matter.",
      "Shift work and emotional intensity are real tradeoffs, not side notes.",
    ],
  },
  {
    id: "teaching",
    title: "Teaching & Education",
    subtitle: "Meaningful work with clear shortage signals, but route details matter",
    track: "Public-service and often regulated",
    evidenceStrength: "Strong",
    overview:
      "This path rises when the student prefers people-facing work, impact, structure, and patience for a route that depends on subject choice and local language readiness.",
    backgroundWeights: {
      care_education: 22,
      humanities_social: 16,
      science_health: 7,
      design_creative: 6,
    },
    environmentWeights: {
      people: 20,
      organized_operations: 10,
      creative_spatial: 5,
      desk_digital: 5,
    },
    priorityWeights: {
      meaning_impact: 19,
      job_security: 15,
      work_life_balance: 8,
      creativity: 8,
    },
    durationWeights: { practical: 8, long_university: 14, open: 12 },
    mathRange: [3, 7],
    penalties: {
      avoid_regulated_professions: 15,
      need_english_friendly_start: 15,
      prefer_predictable_schedule: 4,
    },
    signals: [
      {
        text: "VDAB's 2026 bottleneck study lists multiple teaching roles as shortage occupations, with differences by region and subject.",
        sources: ["educationKnelpuntPdf", "vdabKnelpuntList"],
      },
      {
        text: "Official Flemish study-choice guidance points students to objective programme and preparation information before committing.",
        sources: ["choiceInfo", "higherEducationRegister"],
      },
    ],
    routes: [
      {
        text: "Use the Higher Education Register and Onderwijskiezer-linked guidance to compare recognised teaching routes and readiness tests.",
        sources: ["higherEducationRegister", "choiceInfo"],
      },
      {
        text: "Check regulated-profession and language expectations early if your diploma route is international.",
        sources: ["regulated"],
      },
    ],
    watchouts: [
      "The shortage picture is real, but not identical for every subject or city.",
      "Dutch and classroom communication matter a lot in real school settings.",
      "A stable timetable is not guaranteed in the earliest years of teaching.",
    ],
  },
  {
    id: "social-work",
    title: "Social Work & Community Support",
    subtitle: "Human-centered route with clear job-entry evidence",
    track: "Professional bachelor with service-facing labour-market logic",
    evidenceStrength: "Strong",
    overview:
      "This path suits students who want direct social impact, strong interpersonal work, and a route that official VDAB guidance already presents as a high-work-chance option.",
    backgroundWeights: {
      care_education: 20,
      humanities_social: 18,
      fresh_start: 9,
      business_admin: 5,
    },
    environmentWeights: {
      people: 20,
      organized_operations: 10,
      desk_digital: 4,
    },
    priorityWeights: {
      meaning_impact: 20,
      job_security: 14,
      work_life_balance: 6,
    },
    durationWeights: { practical: 15, long_university: 8, open: 12 },
    mathRange: [2, 5],
    penalties: {
      need_english_friendly_start: 12,
      prefer_predictable_schedule: 3,
    },
    signals: [
      {
        text: "VDAB marks its social-work training route as a bottleneck occupation with a strong chance of work.",
        sources: ["socialWorkTraining"],
      },
      {
        text: "VDAB's competency framework is useful here because service roles depend on interpersonal and organisational skills, not just diploma labels.",
        sources: ["competent"],
      },
    ],
    routes: [
      {
        text: "Use the Higher Education Register to compare recognised social-work programmes.",
        sources: ["higherEducationRegister"],
      },
      {
        text: "Use Study in Flanders to verify institution profiles and language realities before shortlisting.",
        sources: ["studyInFlanders", "studyProgrammes"],
      },
    ],
    watchouts: [
      "Much of the value comes from people work, paperwork, and sustained empathy together.",
      "Dutch often matters in municipal, care, and welfare settings.",
      "Emotional load can be high even when the labour-market fit is good.",
    ],
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity",
    subtitle: "Higher-technical route with medium evidence and strong skill logic",
    track: "Digital route with ongoing upskilling",
    evidenceStrength: "Medium",
    overview:
      "This path suits students who enjoy digital systems, technical depth, and continuous skill-building. The evidence is solid enough for an MVP, but less direct than nursing or teaching.",
    backgroundWeights: {
      it_digital: 24,
      engineering_math: 12,
      science_health: 6,
      fresh_start: 4,
    },
    environmentWeights: {
      desk_digital: 20,
      lab_technical: 11,
      organized_operations: 5,
    },
    priorityWeights: {
      intellectual_challenge: 18,
      promotion_growth: 15,
      earning_growth: 13,
      job_security: 10,
    },
    durationWeights: { practical: 9, long_university: 14, open: 12 },
    mathRange: [7, 10],
    penalties: {
      need_english_friendly_start: 3,
      avoid_outdoor_physical: 0,
      prefer_predictable_schedule: 2,
    },
    signals: [
      {
        text: "VDAB presents cybersecurity as a recognised training route and marks the training page as bottleneck-linked.",
        sources: ["cybersecurityTraining"],
      },
      {
        text: "VDAB's Competent database is especially relevant here because digital roles move fast and skill profiles matter as much as labels.",
        sources: ["competent"],
      },
    ],
    routes: [
      {
        text: "Use Study in Flanders and the Higher Education Register to compare recognised digital-security programmes and teaching language.",
        sources: ["studyProgrammes", "higherEducationRegister"],
      },
      {
        text: "Use Beroepen in Cijfers to inspect vacancy pressure and role labels before you assume the market is simple.",
        sources: ["vdabBeroepen"],
      },
    ],
    watchouts: [
      "This route rewards sustained technical learning, not just general interest in computers.",
      "Job titles vary a lot; check actual skill expectations before you commit.",
      "The evidence base is more indirect than the strongest care and teaching paths.",
    ],
  },
  {
    id: "engineering",
    title: "Applied Engineering & Industrial Technology",
    subtitle: "Technical route for strong maths and systems thinkers",
    track: "University or applied route with strong technical-demand logic",
    evidenceStrength: "Medium",
    overview:
      "This path rises when the student has stronger technical confidence and wants problem-solving depth tied to real shortage pressure in technical sectors.",
    backgroundWeights: {
      engineering_math: 24,
      it_digital: 11,
      science_health: 10,
      fresh_start: 3,
    },
    environmentWeights: {
      lab_technical: 15,
      desk_digital: 13,
      outdoors_site: 6,
      organized_operations: 4,
    },
    priorityWeights: {
      intellectual_challenge: 18,
      promotion_growth: 14,
      earning_growth: 12,
      job_security: 12,
    },
    durationWeights: { practical: 11, long_university: 15, open: 13 },
    mathRange: [7, 10],
    penalties: {
      need_english_friendly_start: 9,
      prefer_predictable_schedule: 1,
    },
    signals: [
      {
        text: "VDAB's 2026 bottleneck communication says technical profiles remain very difficult to fill even in a less tight labour market.",
        sources: ["vdabPress2026", "vdabKnelpuntList"],
      },
      {
        text: "Beroepen in Cijfers lets students inspect vacancy pressure and occupation-level signals instead of trusting a generic STEM promise.",
        sources: ["vdabBeroepen"],
      },
    ],
    routes: [
      {
        text: "Use the Higher Education Register to compare recognised engineering and technology programmes.",
        sources: ["higherEducationRegister"],
      },
      {
        text: "Use Study in Flanders to review institution types, programme language, and admission structure.",
        sources: ["studyInFlanders", "studyProgrammes"],
      },
    ],
    watchouts: [
      "This route is much harder to fake if maths and technical reasoning are not truly okay for you.",
      "Evidence is strong for technical demand overall, but the exact occupation route still needs verification.",
      "Programmes vary sharply between applied and research-oriented tracks.",
    ],
  },
  {
    id: "construction",
    title: "Construction & Site Coordination",
    subtitle: "Strong shortage logic for students open to site-based work",
    track: "Applied built-environment route",
    evidenceStrength: "Strong",
    overview:
      "This path is strongest for students who are comfortable with practical settings, coordination, and a labour market where multiple construction profiles stay in shortage.",
    backgroundWeights: {
      engineering_math: 16,
      business_admin: 9,
      design_creative: 6,
      fresh_start: 6,
    },
    environmentWeights: {
      outdoors_site: 21,
      organized_operations: 12,
      desk_digital: 5,
      lab_technical: 4,
    },
    priorityWeights: {
      job_security: 15,
      promotion_growth: 12,
      earning_growth: 8,
      intellectual_challenge: 7,
    },
    durationWeights: { practical: 15, long_university: 8, open: 12 },
    mathRange: [5, 8],
    penalties: {
      avoid_outdoor_physical: 18,
      need_english_friendly_start: 10,
      prefer_predictable_schedule: 5,
    },
    signals: [
      {
        text: "VDAB's February 5, 2026 update says multiple technical and building profiles remain among the most persistent bottlenecks.",
        sources: ["vdabPress2026", "vdabKnelpuntList"],
      },
      {
        text: "VDAB's architecture and built-environment training pages explicitly tie these routes to shortage-linked jobs like site coordination and technical drawing.",
        sources: ["architectureTraining"],
      },
    ],
    routes: [
      {
        text: "Use the Higher Education Register for recognised construction, built-environment, and site-management routes.",
        sources: ["higherEducationRegister"],
      },
      {
        text: "Use Beroepen in Cijfers before deciding which construction role is actually your target, not just the broad sector.",
        sources: ["vdabBeroepen"],
      },
    ],
    watchouts: [
      "A lot of the opportunity here assumes you are okay with site realities, logistics, or physical environments.",
      "Dutch can matter quickly on site and in coordination roles.",
      "The route is strong, but the day-to-day work is less polished than the title can sound.",
    ],
  },
  {
    id: "architecture",
    title: "Architecture & Spatial Design",
    subtitle: "Creative and structured, but longer and more regulated",
    track: "Longer design route with professional-access considerations",
    evidenceStrength: "Medium",
    overview:
      "This path suits students who want design plus structure, but it needs more caution because it is longer, more selective, and less simple to rank than shortage-heavy care routes.",
    backgroundWeights: {
      design_creative: 23,
      engineering_math: 9,
      humanities_social: 4,
      fresh_start: 2,
    },
    environmentWeights: {
      creative_spatial: 19,
      desk_digital: 10,
      outdoors_site: 4,
      organized_operations: 5,
    },
    priorityWeights: {
      creativity: 20,
      intellectual_challenge: 13,
      meaning_impact: 5,
      promotion_growth: 6,
    },
    durationWeights: { practical: 4, long_university: 18, open: 10 },
    mathRange: [5, 8],
    penalties: {
      avoid_regulated_professions: 15,
      need_english_friendly_start: 9,
      prefer_predictable_schedule: 3,
    },
    signals: [
      {
        text: "Architecture is a regulated profession in Belgium, which makes verification steps especially important for international students.",
        sources: ["regulated"],
      },
      {
        text: "VDAB's architecture-adjacent training pages point to shortage-linked built-environment roles, which is useful market context even when the route is longer than construction coordination.",
        sources: ["architectureTraining", "vdabPress2026"],
      },
    ],
    routes: [
      {
        text: "Use the Higher Education Register to confirm recognised architecture routes and institution details.",
        sources: ["higherEducationRegister"],
      },
      {
        text: "Use Study in Flanders to verify programme language, institution profile, and admission expectations.",
        sources: ["studyInFlanders", "studyProgrammes"],
      },
    ],
    watchouts: [
      "This route is longer and more selective than many of the other paths in this MVP.",
      "Professional access and recognition rules matter if your background is international.",
      "Aesthetic interest alone is not enough; the route still needs stamina, structure, and technical discipline.",
    ],
  },
];

const form = document.getElementById("advisorForm");
const mathInput = document.getElementById("mathLevel");
const mathOutput = document.getElementById("mathOutput");
const resultsPanel = document.getElementById("resultsPanel");
const summaryText = document.getElementById("summaryText");
const generatedTime = document.getElementById("generatedTime");
const scoreboard = document.getElementById("scoreboard");
const topResults = document.getElementById("topResults");
const lowerRankedList = document.getElementById("lowerRankedList");
const sourceLibrary = document.getElementById("sourceLibrary");
const printReportButton = document.getElementById("printReport");

mathInput.addEventListener("input", () => {
  mathOutput.textContent = mathLabels[Number(mathInput.value)];
});

document.querySelectorAll(".choice-card input").forEach((input) => {
  syncSelectedState(input);
  input.addEventListener("change", () => {
    const limit = input.closest("[data-limit]")?.dataset.limit;
    if (limit && input.checked) {
      enforceLimit(input.name, Number(limit), input);
    }
    syncSelectedState(input);
    if (input.type === "radio") {
      document
        .querySelectorAll(`input[name="${input.name}"]`)
        .forEach((peer) => syncSelectedState(peer));
    }
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const state = readFormState();
  const ranked = careers
    .map((career) => scoreCareer(career, state))
    .sort((a, b) => b.total - a.total);

  renderResults(ranked, state);
  resultsPanel.hidden = false;
  resultsPanel.scrollIntoView({ behavior: "smooth", block: "start" });
});

printReportButton.addEventListener("click", () => {
  if (resultsPanel.hidden) {
    form.requestSubmit();
    return;
  }
  window.print();
});

renderSourceLibrary();

function readFormState() {
  const formData = new FormData(form);
  return {
    background: formData.get("background"),
    environments: formData.getAll("environment"),
    mathLevel: Number(formData.get("mathLevel") || 5),
    duration: formData.get("duration"),
    priorities: formData.getAll("priority"),
    constraints: formData.getAll("constraint"),
  };
}

function scoreCareer(career, state) {
  const breakdown = {
    background: career.backgroundWeights[state.background] || 0,
    environment: 0,
    priorities: 0,
    academics: scoreMath(career.mathRange, state.mathLevel),
    route: career.durationWeights[state.duration] || 0,
    constraints: 0,
  };

  const positives = [];
  const negatives = [];

  if (breakdown.background > 0) {
    positives.push({
      weight: breakdown.background,
      text: `Your background lines up with the core entry logic for this path.`,
    });
  }

  state.environments.forEach((env) => {
    const hit = career.environmentWeights[env] || 0;
    breakdown.environment += hit;
    if (hit > 0) {
      positives.push({
        weight: hit,
        text: `${labelForEnvironment(env)} matches the day-to-day environment of this path.`,
      });
    }
  });

  state.priorities.forEach((priority) => {
    const hit = career.priorityWeights[priority] || 0;
    breakdown.priorities += hit;
    if (hit > 0) {
      positives.push({
        weight: hit,
        text: `${labelForPriority(priority)} is one of the stronger reasons this path moved up.`,
      });
    }
  });

  positives.push({
    weight: breakdown.academics,
    text:
      breakdown.academics >= 12
        ? `Your maths and technical comfort are realistic for this route.`
        : `Your maths comfort is usable here, but not a major advantage.`,
  });

  if (breakdown.route > 0) {
    positives.push({
      weight: breakdown.route,
      text: `Your preferred route length fits the usual study shape of this path.`,
    });
  }

  state.constraints.forEach((constraint) => {
    const penalty = career.penalties[constraint] || 0;
    breakdown.constraints += penalty;
    if (penalty > 0) {
      negatives.push({
        weight: penalty,
        text: `${labelForConstraint(constraint)} directly lowers the fit here.`,
      });
    }
  });

  if (breakdown.background === 0) {
    negatives.push({
      weight: 8,
      text: `Your selected background does not give this route a natural head start.`,
    });
  }

  if (breakdown.environment < 7) {
    negatives.push({
      weight: 7,
      text: `Your preferred work environment does not align strongly with this path.`,
    });
  }

  if (breakdown.priorities < 8) {
    negatives.push({
      weight: 6,
      text: `Your top priorities do not map especially well to the payoffs of this route.`,
    });
  }

  if (breakdown.academics <= 6) {
    negatives.push({
      weight: 10,
      text: `Your current maths/technical comfort is a watchout for this path.`,
    });
  }

  if (breakdown.route <= 4) {
    negatives.push({
      weight: 9,
      text: `The typical study length of this path clashes with what you said you want.`,
    });
  }

  const total =
    breakdown.background +
    breakdown.environment +
    breakdown.priorities +
    breakdown.academics +
    breakdown.route -
    breakdown.constraints;

  positives.sort((a, b) => b.weight - a.weight);
  negatives.sort((a, b) => b.weight - a.weight);

  return {
    ...career,
    total,
    breakdown,
    positives,
    negatives,
  };
}

function scoreMath(range, value) {
  const [min, max] = range;
  if (value >= min && value <= max) {
    return 18;
  }
  const distance = value < min ? min - value : value - max;
  return Math.max(2, 18 - distance * 4);
}

function renderResults(ranked, state) {
  const topThree = ranked.slice(0, 3);
  const lowerThree = ranked.slice(3);
  const winnerTitles = topThree.map((item) => item.title);
  const topEnvironments = state.environments.map(labelForEnvironment).join(", ");
  const topPriorities = state.priorities.map(labelForPriority).join(", ");

  summaryText.textContent =
    winnerTitles.length === 3
      ? `Based on your answers, this MVP sees the strongest support for ${winnerTitles[0]}, ${winnerTitles[1]}, and ${winnerTitles[2]}. Your strongest signals were ${topEnvironments || "your work-environment preferences"} and ${topPriorities || "your stated priorities"}.`
      : "Your results are ready.";

  generatedTime.textContent = new Date().toLocaleString("en-GB", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  renderScoreboard(ranked);

  topResults.innerHTML = topThree
    .map((career, index) => renderTopCard(career, index + 1))
    .join("");

  lowerRankedList.innerHTML = lowerThree
    .map((career) => {
      const reason = career.negatives.length
        ? career.negatives
            .slice(0, 2)
            .map((item) => item.text)
            .join(" ")
        : "The fit signals were weaker overall.";
      return `
        <div class="stack-item">
          <strong>${career.title}</strong>
          <p>${reason}</p>
        </div>
      `;
    })
    .join("");
}

function renderTopCard(career, rank) {
  const confidence = buildConfidence(career);
  const sourceIds = uniqueSourceIds(career);
  return `
    <article class="result-card">
      <div class="result-header">
        <div class="result-title-block">
          <div class="result-rank">0${rank}</div>
          <h3>${career.title}</h3>
          <p>${career.overview}</p>
        </div>
        <div class="result-side">
          <span class="confidence-chip">Confidence: ${confidence}</span>
          <span class="evidence-chip">Evidence: ${career.evidenceStrength}</span>
          <span class="badge badge-quiet">${career.track}</span>
        </div>
      </div>

      <div class="score-breakdown">
        ${renderBreakdownCell("Background match", career.breakdown.background, describePositiveScore(career.breakdown.background, 16, 8, "This path builds well on your earlier background.", "Your earlier background helps a bit here.", "Your earlier background is neutral for this path."))}
        ${renderBreakdownCell("Work environment", career.breakdown.environment, describePositiveScore(career.breakdown.environment, 18, 8, "Your preferred day-to-day work style fits strongly.", "Some of your preferred work settings fit here.", "Your preferred work setting is only a light match here."))}
        ${renderBreakdownCell("Priority match", career.breakdown.priorities, describePositiveScore(career.breakdown.priorities, 18, 8, "This path lines up strongly with what matters most to you.", "This path matches some of your priorities.", "This path only partly matches your top priorities."))}
        ${renderBreakdownCell("Study readiness", career.breakdown.academics, describePositiveScore(career.breakdown.academics, 15, 8, "Your current maths and technical comfort look strong for this route.", "Your current study readiness looks workable here.", "This route may stretch your current maths or technical comfort."))}
        ${renderBreakdownCell("Constraint penalties", career.breakdown.constraints, describePenaltyScore(career.breakdown.constraints), true)}
      </div>

      <div class="result-grid">
        <div class="note-card">
          <h4>Why it matched</h4>
          <ul class="plain-list">
            ${career.positives
              .slice(0, 4)
              .map((item) => `<li>${item.text}</li>`)
              .join("")}
          </ul>
        </div>
        <div class="note-card">
          <h4>Why it did not score even higher</h4>
          <ul class="plain-list">
            ${career.negatives
              .slice(0, 3)
              .map((item) => `<li>${item.text}</li>`)
              .join("")}
          </ul>
        </div>
        <div class="note-card">
          <h4>Official signals behind the recommendation</h4>
          <ul class="plain-list">
            ${career.signals
              .map(
                (signal) =>
                  `<li>${signal.text} ${signal.sources
                    .map((id) => sourceTag(id))
                    .join(" ")}</li>`
              )
              .join("")}
          </ul>
        </div>
        <div class="note-card">
          <h4>Official next-step links</h4>
          <ul class="plain-list">
            ${career.routes
              .map(
                (route) =>
                  `<li>${route.text} ${route.sources
                    .map((id) => sourceTag(id))
                    .join(" ")}</li>`
              )
              .join("")}
          </ul>
        </div>
        <div class="note-card">
          <h4>Tradeoffs to verify yourself</h4>
          <ul class="plain-list">
            ${career.watchouts.map((item) => `<li>${item}</li>`).join("")}
          </ul>
        </div>
        <div class="note-card">
          <h4>Sources for this card</h4>
          <div class="source-tags">
            ${sourceIds.map((id) => sourceTag(id)).join("")}
          </div>
        </div>
      </div>
    </article>
  `;
}

function renderScoreboard(ranked) {
  const highest = Math.max(...ranked.map((item) => item.total), 1);
  scoreboard.innerHTML = ranked
    .map(
      (career) => `
      <div class="score-row">
        <strong>${career.title}</strong>
        <div class="score-track">
          <div class="score-fill" style="width:${Math.max(6, (career.total / highest) * 100)}%"></div>
        </div>
        <div class="score-value">${career.total}</div>
      </div>
    `
    )
    .join("");
}

function renderBreakdownCell(label, value, description, isPenalty = false) {
  const scoreText = isPenalty ? `Penalty level: ${describePenaltyScore(value)}` : `Match level: ${describeMatchLevel(value)}`;
  return `
    <div class="breakdown-cell">
      <span>${label}</span>
      <strong>${description}</strong>
      <small>${scoreText}</small>
    </div>
  `;
}

function describePositiveScore(value, strongAt, mediumAt, strongText, mediumText, lowText) {
  if (value >= strongAt) {
    return strongText;
  }
  if (value >= mediumAt) {
    return mediumText;
  }
  return lowText;
}

function describePenaltyScore(value) {
  if (value === 0) {
    return "None";
  }
  if (value <= 8) {
    return "Small";
  }
  if (value <= 16) {
    return "Moderate";
  }
  return "Heavy";
}

function describeMatchLevel(value) {
  if (value >= 18) {
    return "Strong";
  }
  if (value >= 8) {
    return "Moderate";
  }
  return "Neutral";
}

function renderSourceLibrary() {
  sourceLibrary.innerHTML = Object.values(sources)
    .map(
      (source) => `
      <article class="source-card" id="${source.label}">
        <h3>${source.label} · ${source.title}</h3>
        <p>${source.summary}</p>
        <a href="${source.url}" target="_blank" rel="noreferrer">Open official source</a>
      </article>
    `
    )
    .join("");
}

function buildConfidence(career) {
  if (career.total >= 68 && career.breakdown.constraints <= 8) {
    return "High";
  }
  if (career.total >= 48) {
    return "Moderate";
  }
  return "Low";
}

function uniqueSourceIds(career) {
  const ids = [];
  career.signals.forEach((item) => ids.push(...item.sources));
  career.routes.forEach((item) => ids.push(...item.sources));
  return [...new Set(ids)];
}

function sourceTag(id) {
  const source = sources[id];
  return `<a class="source-tag" href="${source.url}" target="_blank" rel="noreferrer" title="${source.title}">${source.label}</a>`;
}

function labelForEnvironment(value) {
  return {
    people: "people-facing work",
    desk_digital: "desk and digital work",
    lab_technical: "technical or lab-style work",
    outdoors_site: "site-based or outdoor work",
    creative_spatial: "creative or spatial work",
    organized_operations: "structured operational work",
  }[value];
}

function labelForPriority(value) {
  return {
    job_security: "job security",
    meaning_impact: "meaning and impact",
    earning_growth: "earning growth",
    work_life_balance: "work-life balance",
    promotion_growth: "advancement",
    intellectual_challenge: "intellectual challenge",
    creativity: "creativity",
  }[value];
}

function labelForConstraint(value) {
  return {
    avoid_shift_work: "avoiding shift-heavy work",
    avoid_regulated_professions: "avoiding regulated professions",
    need_english_friendly_start: "needing an English-friendlier starting point",
    avoid_outdoor_physical: "avoiding outdoor or physical site work",
    prefer_predictable_schedule: "preferring a predictable schedule",
  }[value];
}

function enforceLimit(name, limit, changedInput) {
  const checked = Array.from(document.querySelectorAll(`input[name="${name}"]:checked`));
  if (checked.length > limit) {
    changedInput.checked = false;
    syncSelectedState(changedInput);
  }
  document
    .querySelectorAll(`input[name="${name}"]`)
    .forEach((peer) => syncSelectedState(peer));
}

function syncSelectedState(input) {
  const card = input.closest(".choice-card");
  if (!card) return;
  if (input.checked) {
    card.classList.add("selected");
  } else {
    card.classList.remove("selected");
  }
}
