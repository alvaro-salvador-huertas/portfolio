/* Keep both languages and the English HTML fallback in sync.
   Translate only leaf text and explicitly declared attributes. */
(() => {
  const messages = {
    "orchestrator.caseStudy": {
      "en": "View case study",
      "es": "Ver caso técnico"
    },
    "orchestrator.caseStudyHref": {
      "en": "code-review-orchestrator/en.html",
      "es": "code-review-orchestrator/"
    },
    "page.title": {
      "en": "Álvaro Salvador Huertas - Software Engineering & Applied AI",
      "es": "Álvaro Salvador Huertas - Ingeniería de software e IA aplicada"
    },
    "page.description": {
      "en": "I’m a third-year Computer Engineering student at the University of Granada. I build developer tools and run reproducible experiments to evaluate AI systems.",
      "es": "Estudio tercero de Ingeniería Informática en la Universidad de Granada. Desarrollo herramientas para programadores y evalúo sistemas de IA con experimentos reproducibles."
    },
    "skip": {
      "en": "Skip to content",
      "es": "Saltar al contenido"
    },
    "home": {
      "en": "as. - Álvaro Salvador Huertas - home",
      "es": "as. - Álvaro Salvador Huertas - inicio"
    },
    "navigation": {
      "en": "Main navigation",
      "es": "Navegación principal"
    },
    "language.label": {
      "en": "Page language",
      "es": "Idioma de la página"
    },
    "language.es": {
      "en": "ES - Spanish",
      "es": "ES - Español"
    },
    "language.en": {
      "en": "EN - English",
      "es": "EN - Inglés"
    },
    "section.about": {
      "en": "About",
      "es": "Sobre mí"
    },
    "section.projects": {
      "en": "Projects",
      "es": "Proyectos"
    },
    "section.skills": {
      "en": "Skills",
      "es": "Competencias"
    },
    "section.contact": {
      "en": "Contact",
      "es": "Contacto"
    },
    "hero.description": {
      "en": "I’m a third-year Computer Engineering student at the University of Granada. I build developer tools and run reproducible experiments to evaluate AI systems.",
      "es": "Estudio tercero de Ingeniería Informática en la Universidad de Granada. Desarrollo herramientas para programadores y evalúo sistemas de IA con experimentos reproducibles."
    },
    "hero.projects": {
      "en": "View projects",
      "es": "Ver proyectos"
    },
    "about.intro": {
      "en": "I’m looking for a software engineering or applied AI internship where I can contribute to a team and learn from experienced engineers.",
      "es": "Busco prácticas en ingeniería de software o IA aplicada para contribuir al trabajo de un equipo y aprender de ingenieros con experiencia."
    },
    "about.focus": {
      "en": "I use Python to reproduce failures and independently test changes suggested by AI agents. In a code review experiment, I measured how often each method found every file the reviewer needed. The results didn’t justify adopting the new method.",
      "es": "Uso Python para reproducir fallos y comprobar con pruebas independientes los cambios que proponen los agentes de IA. En un experimento de revisión de código, medí con qué frecuencia cada método encontraba todos los archivos necesarios. Los resultados no justificaban adoptar el nuevo método."
    },
    "orchestrator.status": {
      "en": "Stable release · v2.3.0",
      "es": "Versión estable · v2.3.0"
    },
    "orchestrator.problem": {
      "en": "Which parts of a change will the AI reviewer see?",
      "es": "¿Qué código verá la IA y qué quedará fuera?"
    },
    "orchestrator.summary": {
      "en": "I built a desktop app for inspecting Git changes before sharing code with an AI reviewer. The Ubuntu demo lets you jump from a simulated finding to the exact line it cites, with no account required.",
      "es": "Creé una aplicación de escritorio para inspeccionar cambios de Git antes de compartirlos con la IA. La demo para Ubuntu permite saltar de un hallazgo simulado a la línea exacta del archivo sin crear una cuenta."
    },
    "orchestrator.release": {
      "en": "View Ubuntu download",
      "es": "Ver descarga para Ubuntu"
    },
    "orchestrator.research": {
      "en": "With a three-file limit, two methods found the complete set in just 2 of 48 synthetic cases each. I kept file selection manual in the guided preview.",
      "es": "Probé dos métodos para elegir tres archivos. Cada uno encontró los tres necesarios en solo 2 de 48 casos sintéticos. Mantuve la selección manual en la vista guiada."
    },
    "orchestrator.evaluation": {
      "en": "Explore the experiment",
      "es": "Ver experimento"
    },
    "orchestrator.caseLanguage": {
      "en": "en",
      "es": "es"
    },
    "orchestrator.technologies": {
      "en": "code-review-orchestrator technologies",
      "es": "Tecnologías de code-review-orchestrator"
    },
    "orchestrator.resources": {
      "en": "code-review-orchestrator resources",
      "es": "Recursos de code-review-orchestrator"
    },
    "orchestrator.developer": {
      "en": "Developer agent",
      "es": "Agente desarrollador"
    },
    "orchestrator.developerAction": {
      "en": "Proposes a code change",
      "es": "Propone un cambio de código"
    },
    "orchestrator.independentTests": {
      "en": "Independent tests",
      "es": "Pruebas independientes"
    },
    "orchestrator.testsAction": {
      "en": "Evaluate the candidate in rootless Podman",
      "es": "Evalúan el candidato en Podman rootless"
    },
    "orchestrator.reviewGate": {
      "en": "Only with passing tests and valid evidence",
      "es": "Solo con pruebas superadas y evidencia válida"
    },
    "orchestrator.reviewer": {
      "en": "Reviewer agent",
      "es": "Agente revisor"
    },
    "orchestrator.reviewerAction": {
      "en": "Inspects the code and evidence",
      "es": "Examina el código y la evidencia"
    },
    "orchestrator.controller": {
      "en": "Python controller’s decision",
      "es": "Decisión del controlador Python"
    },
    "orchestrator.decision": {
      "en": "Approve without integrating, request a correction or stop",
      "es": "Aprobar sin incorporar, pedir una corrección o detener"
    },
    "orchestrator.budget": {
      "en": "Up to 2 attempts in total. A correction needs remaining budget and valid evidence; technical errors stop the run.",
      "es": "Hasta 2 intentos en total. Una corrección requiere presupuesto disponible y evidencia válida; los errores técnicos detienen la ejecución."
    },
    "orchestrator.records": {
      "en": "Logs retained at each stage",
      "es": "Registros conservados en cada etapa"
    },
    "orchestrator.caption": {
      "en": "Python task · How an agent’s proposal is checked (illustration).",
      "es": "Tarea de Python · Cómo se comprueba la propuesta de un agente (esquema)."
    },
    "git.status": {
      "en": "AI agent prototype",
      "es": "Prototipo de agente de IA"
    },
    "git.summary": {
      "en": "I built this terminal assistant to answer Git questions using Codex CLI and local notes.",
      "es": "He creado este asistente para consultar dudas sobre Git desde la terminal, con Codex CLI y notas locales."
    },
    "git.technologies": {
      "en": "git-docs-agent technologies",
      "es": "Tecnologías de git-docs-agent"
    },
    "git.resources": {
      "en": "git-docs-agent resources",
      "es": "Recursos de git-docs-agent"
    },
    "repository": {
      "en": "View repository",
      "es": "Ver repositorio"
    },
    "evaluation.link": {
      "en": "Evaluation & limitations",
      "es": "Evaluación y límites"
    },
    "evaluation.language": {
      "en": "(in Spanish)",
      "es": "(en español)"
    },
    "git.question": {
      "en": "How do git add and git commit differ?",
      "es": "¿En qué se diferencian git add y git commit?"
    },
    "git.notes": {
      "en": "Local notes",
      "es": "Notas locales"
    },
    "git.agent": {
      "en": "Agent",
      "es": "Agente"
    },
    "git.answer": {
      "en": "Answer with sources",
      "es": "Respuesta con fuentes"
    },
    "development": {
      "en": "I use Codex to help develop these projects. I review the code and check how it behaves.",
      "es": "Uso Codex como apoyo para desarrollar estos proyectos. Reviso el código y compruebo cómo funciona."
    },
    "skills.title": {
      "en": "Skills",
      "es": "Competencias"
    },
    "skills.workspace": {
      "en": "Explore the methods, code and results behind my projects.",
      "es": "Consulta los métodos, el código y los resultados de mis proyectos."
    },
    "learning.title": {
      "en": "Currently learning",
      "es": "Formación en curso"
    },
    "learning.aws": {
      "en": "Introductory training.",
      "es": "Formación introductoria."
    },
    "languages.title": {
      "en": "Languages",
      "es": "Idiomas"
    },
    "languages.names": {
      "en": "Spanish & English",
      "es": "Español e inglés"
    },
    "languages.level": {
      "en": "Native proficiency in both",
      "es": "Dominio nativo de ambos"
    },
    "contact.title": {
      "en": "Let’s talk.",
      "es": "¿Hablamos?"
    },
    "contact.description": {
      "en": "Have an internship opportunity or a question about a project? Send me an email.",
      "es": "Si tienes una propuesta de prácticas o quieres hablar de algún proyecto, escríbeme."
    },
    "contact.profiles": {
      "en": "Contact profiles",
      "es": "Perfiles de contacto"
    },
    "footer.top": {
      "en": "Back to top",
      "es": "Volver arriba"
    },
    "git.questionLabel": {
      "en": "Question",
      "es": "Pregunta"
    },
    "git.addAnswer": {
      "en": "Stages changes in the index.",
      "es": "Prepara cambios en el índice."
    },
    "git.commitAnswer": {
      "en": "Creates a local commit from staged changes.",
      "es": "Crea un commit local con los cambios preparados."
    },
    "git.sources": {
      "en": "Sources",
      "es": "Fuentes"
    },
    "git.caption": {
      "en": "Illustrative workflow with an example answer.",
      "es": "Esquema ilustrativo con una respuesta de ejemplo."
    },
    "crime.caseStudy": {
      "en": "View case study",
      "es": "Ver caso técnico"
    },
    "crime.caseStudyHref": {
      "en": "data-crime-scene/en.html",
      "es": "data-crime-scene/"
    },
    "crime.status": {
      "en": "Public code and demo",
      "es": "Código y demo públicos"
    },
    "crime.problem": {
      "en": "An interactive machine learning lab for investigating data leakage and comparing evaluation procedures.",
      "es": "Laboratorio interactivo de machine learning para investigar fugas de información y comparar procedimientos de evaluación."
    },
    "crime.summary": {
      "en": "Guided, Laboratory and Detective modes combine real training on synthetic data, eight case files with evidence and interventions, and reproducible JSON reports. The project puts experimental design, model evaluation and automated testing into practice.",
      "es": "Los modos Guiado, Laboratorio y Detective combinan entrenamiento real sobre datos sintéticos, ocho expedientes con evidencias e intervenciones e informes JSON reproducibles. El proyecto aplica diseño experimental, evaluación de modelos y pruebas automatizadas."
    },
    "crime.technologies": {
      "en": "Data Crime Scene technologies",
      "es": "Tecnologías de Data Crime Scene"
    },
    "crime.resources": {
      "en": "Data Crime Scene resources",
      "es": "Recursos de Data Crime Scene"
    },
    "crime.code": {
      "en": "View code",
      "es": "Ver código"
    },
    "crime.demo": {
      "en": "Try demo",
      "es": "Probar demo"
    },
    "crime.methodology": {
      "en": "Methodology",
      "es": "Metodología"
    },
    "crime.tests": {
      "en": "276 automated tests",
      "es": "276 pruebas automatizadas"
    },
    "crime.imageAlt": {
      "en": "Data Crime Scene’s Guided Mode: mode selector and initial case brief, with the prediction objective and timing. Interface in Spanish.",
      "es": "Modo Guiado de Data Crime Scene: selector de modos e informe inicial del expediente, con el objetivo y el momento de predicción."
    },
    "crime.caption": {
      "en": "Guided Mode · real application screenshot, before running the experiment.",
      "es": "Recorrido guiado · captura real de la aplicación, antes de ejecutar el experimento."
    },
    "crime.imageLink": {
      "en": "View full-size screenshot (in Spanish)",
      "es": "Ver captura a tamaño completo"
    },
    "shift.status": {
      "en": "Public code · local application",
      "es": "Código público · aplicación local"
    },
    "shift.problem": {
      "en": "How do image classifiers behave when their inputs change?",
      "es": "¿Cómo se comportan los clasificadores cuando cambian sus imágenes de entrada?"
    },
    "shift.summary": {
      "en": "I built a robustness lab comparing five classifiers on handwritten digits under noise, blur and contrast changes, with and without training augmentation. It separates training, validation and test, and provides per-image predictions and reproducible JSON reports.",
      "es": "He creado un laboratorio de robustez que compara cinco clasificadores sobre dígitos manuscritos con ruido, desenfoque y cambios de contraste, con y sin aumentación del entrenamiento. Separa entrenamiento, validación y test, y conserva predicciones por imagen e informes JSON reproducibles."
    },
    "shift.limits": {
      "en": "A small benchmark with synthetic image corruptions; it does not establish production robustness or generalisation to unseen writers. The interface explores archived results without retraining.",
      "es": "Benchmark pequeño con degradaciones sintéticas: no acredita robustez en producción ni generalización a nuevos escritores. La interfaz permite explorar resultados archivados sin reentrenar."
    },
    "shift.technologies": {
      "en": "ShiftLab technologies",
      "es": "Tecnologías de ShiftLab"
    },
    "shift.resources": {
      "en": "ShiftLab resources",
      "es": "Recursos de ShiftLab"
    },
    "shift.code": {
      "en": "View code",
      "es": "Ver código"
    },
    "shift.protocol": {
      "en": "Protocol and data",
      "es": "Protocolo y datos"
    },
    "shift.tests": {
      "en": "42 automated tests",
      "es": "42 pruebas automatizadas"
    },
    "shift.imageAlt": {
      "en": "ShiftLab validation screen comparing five classifiers on clean and noisy digit images. Interface in Spanish; these are development results, not the final test.",
      "es": "Pantalla de validación de ShiftLab: comparación de cinco clasificadores sobre dígitos limpios y con ruido. Son resultados de desarrollo, no del test final."
    },
    "shift.caption": {
      "en": "Real validation screenshot, captured before the final test. Interface in Spanish.",
      "es": "Captura real de validación, realizada antes del test final. Interfaz en español."
    },
    "shift.imageLink": {
      "en": "View full-size screenshot",
      "es": "Ver captura a tamaño completo"
    },
    "orchestrator.evidenceTitle": {
      "en": "Intelligent Review Scope",
      "es": "Intelligent Review Scope"
    },
    "skills.reviewHref": {
      "en": "code-review-orchestrator/en.html#pr-review",
      "es": "code-review-orchestrator/#pr-review"
    },
    "skills.scopeHref": {
      "en": "code-review-orchestrator/en.html#scope",
      "es": "code-review-orchestrator/#scope"
    },
    "skills.failureHref": {
      "en": "code-review-orchestrator/en.html#story",
      "es": "code-review-orchestrator/#story"
    },
    "skills.isolationHref": {
      "en": "code-review-orchestrator/en.html#isolation",
      "es": "code-review-orchestrator/#isolation"
    },
    "skills.orchestration": {
      "en": "AI Agent Orchestration",
      "es": "Orquestación de agentes de IA"
    },
    "skills.orchestrationDetail": {
      "en": "I use Codex CLI to coordinate development and review agents. An independent evaluator checks Python changes against acceptance tests. I decide whether to merge.",
      "es": "Con Codex CLI coordino agentes de desarrollo y revisión. Un evaluador independiente ejecuta las pruebas de aceptación de los cambios en Python. Yo decido si los integro."
    },
    "skills.orchestrationLink1": {
      "en": "Review workflow",
      "es": "Flujo de revisión"
    },
    "skills.ml": {
      "en": "Machine Learning & Evaluation",
      "es": "Machine learning y evaluación"
    },
    "skills.mlDetail": {
      "en": "I trained and compared five classifier configurations on handwritten digits, testing how noise and blur affected predictions. I kept training, validation and test data separate.",
      "es": "Entrené y comparé cinco configuraciones de clasificación de dígitos manuscritos. Medí el efecto del ruido y el desenfoque. Separé los datos de entrenamiento, validación y prueba."
    },
    "skills.mlLink1": {
      "en": "ShiftLab protocol (Spanish)",
      "es": "Protocolo de ShiftLab"
    },
    "skills.mlLink2": {
      "en": "Data leakage in Data Crime Scene (Spanish)",
      "es": "Fugas en Data Crime Scene"
    },
    "skills.retrieval": {
      "en": "Information Retrieval & Ranking",
      "es": "Recuperación de información y ranking"
    },
    "skills.retrievalDetail": {
      "en": "I compared BM25 with a supervised ranker on synthetic review requests. The public evaluator recomputes metrics from frozen predictions and labels for selections of up to three files.",
      "es": "Comparé BM25 con un modelo de ranking supervisado en consultas sintéticas de revisión. El evaluador público recalcula métricas con predicciones y etiquetas congeladas, con un límite de tres archivos."
    },
    "skills.retrievalLink1": {
      "en": "File selection results",
      "es": "Selección de archivos"
    },
    "skills.retrievalLink2": {
      "en": "Offline evaluation",
      "es": "Evaluación sin conexión (inglés)"
    },
    "skills.statistics": {
      "en": "Experimental Design & Statistics",
      "es": "Diseño experimental y estadística"
    },
    "skills.statisticsDetail": {
      "en": "I compared two selectors on the same requests, resampling whole project families to estimate uncertainty. I counted complete file sets separately from average recall.",
      "es": "Comparé dos métodos de selección con las mismas consultas. Para estimar la incertidumbre, apliqué bootstrap por familias de proyectos. Medí por separado el recall medio y la proporción de selecciones completas."
    },
    "skills.statisticsLink1": {
      "en": "Paired comparisons",
      "es": "Comparaciones emparejadas (inglés)"
    },
    "skills.statisticsLink2": {
      "en": "Error analysis",
      "es": "Análisis de errores (inglés)"
    },
    "skills.quality": {
      "en": "Software Engineering & CI",
      "es": "Ingeniería de software e integración continua"
    },
    "skills.qualityDetail": {
      "en": "I reproduced a partial export failure in ShiftLab and added a regression test. GitHub Actions runs the test suite on pull requests.",
      "es": "Reproduje un fallo que dejaba una exportación incompleta en ShiftLab y añadí una prueba de regresión. GitHub Actions ejecuta las pruebas en cada pull request."
    },
    "skills.qualityLink1": {
      "en": "ShiftLab export failure",
      "es": "Fallo de exportación en ShiftLab"
    },
    "skills.qualityLink2": {
      "en": "ShiftLab CI workflow",
      "es": "CI de ShiftLab (inglés)"
    },
    "skills.programming": {
      "en": "Programming & Systems",
      "es": "Programación y sistemas"
    },
    "skills.programmingDetail": {
      "en": "I build Python command-line tools on Linux and use Git to compare changes. My coursework covers C++, SQL and relational databases.",
      "es": "Desarrollo herramientas de terminal en Python sobre Linux y uso Git para comparar cambios. En la carrera trabajo con C++, SQL y bases de datos relacionales."
    },
    "skills.programmingLink1": {
      "en": "Python CLI source",
      "es": "Código de la CLI en Python (inglés)"
    },
    "skills.programmingLink2": {
      "en": "Python tests with rootless Podman",
      "es": "Pruebas con Podman sin privilegios"
    }
  };
  const storageKey = 'portfolio-language';
  const picker = document.querySelector('.language-switch');
  if (!picker) return;

  const targets = [
    ['data-i18n', null],
    ['data-i18n-href', 'href'],
    ['data-i18n-hreflang', 'hreflang'],
    ['data-i18n-aria-label', 'aria-label'],
    ['data-i18n-content', 'content'],
    ['data-i18n-alt', 'alt'],
  ];
  const bindings = targets.flatMap(([marker, attribute]) =>
    [...document.querySelectorAll(`[${marker}]`)].map(element => ({
      element, attribute, key: element.getAttribute(marker),
    }))
  );
  // A missing entry leaves the complete English fallback and the picker hidden.
  if (bindings.some(({key}) => !messages[key]?.en || !messages[key]?.es)) return;

  const buttons = [...picker.querySelectorAll('[data-language]')];
  function setLanguage(language) {
    if (language !== 'en' && language !== 'es') return;
    bindings.forEach(({element, attribute, key}) => {
      const value = messages[key][language];
      if (attribute) element.setAttribute(attribute, value);
      else element.textContent = value;
    });
    document.documentElement.lang = language;
    document.dispatchEvent(new Event('portfolio:languagechange'));
    buttons.forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.language === language));
    });
  }

  let initialLanguage = 'en';
  try {
    const stored = window.localStorage.getItem(storageKey);
    if (stored === 'es' || stored === 'en') initialLanguage = stored;
  } catch {
    // Storage can be blocked; switching still works for the current visit.
  }
  setLanguage(initialLanguage);
  buttons.forEach(button => button.addEventListener('click', () => {
    const language = button.dataset.language;
    // Translated projects can move the Skills anchor. Preserve it only at arrival,
    // allowing for subpixel rounding of the browser's scroll position.
    const skills = document.querySelector('#skills:target');
    const atStart = skills && Math.abs(skills.getBoundingClientRect().top -
      parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)) <= 1;
    setLanguage(language);
    if (atStart) skills.scrollIntoView({ block: 'start', behavior: 'instant' });
    try {
      window.localStorage.setItem(storageKey, language);
    } catch {
      // No persistence is required to update the page.
    }
  }));
  // Reveal controls only after initialization and event binding have succeeded.
  picker.hidden = false;
})();
