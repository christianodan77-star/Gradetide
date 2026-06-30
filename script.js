const resources = [
  {
    grade: "7",
    pathway: "junior",
    type: "Exam paper",
    subject: "Integrated Science",
    title: "Matter, mixtures, and everyday investigation",
    detail: "Includes structured questions, practical prompts, and a four-level competency rubric.",
  },
  {
    grade: "8",
    pathway: "junior",
    type: "Revision guide",
    subject: "Social Studies",
    title: "Citizenship, county government, and resources",
    detail: "Condensed notes with formative checks mapped to strands and sub-strands.",
  },
  {
    grade: "9",
    pathway: "junior",
    type: "Reference sheet",
    subject: "Mathematics",
    title: "Algebra, geometry, and data handling quick sheet",
    detail: "One-page concepts with examples designed for pre-Senior School transition.",
  },
  {
    grade: "10",
    pathway: "stem",
    type: "Exam paper",
    subject: "Biology",
    title: "Cell processes and ecological relationships",
    detail: "Pathway paper with investigation tasks and criterion-linked marking notes.",
  },
  {
    grade: "11",
    pathway: "social",
    type: "Revision guide",
    subject: "History & Citizenship",
    title: "Governance, identity, and regional interaction",
    detail: "Long-answer practice supported by evidence, reasoning, and communication bands.",
  },
  {
    grade: "12",
    pathway: "arts",
    type: "Exam paper",
    subject: "Creative Arts",
    title: "Portfolio critique and performance reflection",
    detail: "Assessment tasks centered on process, originality, technical control, and values.",
  },
];

const grid = document.querySelector("#resourceGrid");
const resourceStatus = document.querySelector("#resourceStatus");
const gradeFilter = document.querySelector("#gradeFilter");
const pathwayFilter = document.querySelector("#pathwayFilter");

function pathwayName(pathway) {
  return {
    junior: "Junior School",
    stem: "STEM",
    social: "Social Sciences",
    arts: "Arts & Sports",
  }[pathway];
}

function renderResources() {
  const grade = gradeFilter.value;
  const pathway = pathwayFilter.value;
  const filtered = resources.filter((resource) => {
    const gradeMatch = grade === "all" || resource.grade === grade;
    const pathwayMatch = pathway === "all" || resource.pathway === pathway;
    return gradeMatch && pathwayMatch;
  });

  if (!filtered.length) {
    resourceStatus.textContent = "No resources match the selected filters.";
    grid.innerHTML = `
      <article class="resource-card" role="listitem">
        <div class="resource-meta">
          <span class="pill">No match</span>
        </div>
        <h3>Try a broader grade or pathway.</h3>
        <p>The full Gradetide catalog can combine resource types across Junior School and Senior School tracks.</p>
        <div class="card-footer">Reset filters to continue</div>
      </article>
    `;
    return;
  }

  resourceStatus.textContent = `${filtered.length} resource${filtered.length === 1 ? "" : "s"} shown.`;
  grid.innerHTML = filtered
    .map(
      (resource) => `
        <article class="resource-card" role="listitem">
          <div class="resource-meta">
            <span class="pill">Grade ${resource.grade}</span>
            <span class="pill">${pathwayName(resource.pathway)}</span>
            <span class="pill">${resource.type}</span>
          </div>
          <h3>${resource.title}</h3>
          <p><strong>${resource.subject}</strong></p>
          <p>${resource.detail}</p>
          <div class="card-footer">KICD design mapped</div>
        </article>
      `,
    )
    .join("");
}

gradeFilter.addEventListener("change", renderResources);
pathwayFilter.addEventListener("change", renderResources);
renderResources();
