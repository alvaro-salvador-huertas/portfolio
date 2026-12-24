/* Keep both languages and the English HTML fallback in sync.
   Translate only leaf text and explicitly declared attributes. */
(() => {
  const messages = {
    "orchestrator.caseStudy": {
      "en": "Read the case study",
      "es": "Leer el caso técnico"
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
      "en": "I’m a third-year Computer Engineering student at the University of Granada. I build code review tools and run reproducible experiments to understand where AI models go wrong.",
      "es": "Estudio tercero de Ingeniería Informática en la Universidad de Granada. Creo herramientas para revisar código y diseño experimentos reproducibles para entender cuándo fallan los modelos de IA."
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
      "en": "I’m a third-year Computer Engineering student at the University of Granada. I build code review tools and run reproducible experiments to understand where AI models go wrong.",
      "es": "Estudio tercero de Ingeniería Informática en la Universidad de Granada. Creo herramientas para revisar código y diseño experimentos reproducibles para entender cuándo fallan los modelos de IA."
    },
    "hero.projects": {
      "en": "View projects",
      "es": "Ver proyectos"
    },
    "about.intro": {
      "en": "I’m looking for an internship in software engineering or applied AI where I can contribute to a team and learn from experienced engineers.",
      "es": "Busco prácticas en ingeniería de software o IA aplicada. Quiero aportar lo que sé a un equipo y aprender de ingenieros con experiencia."
    },
    "about.focus": {
      "en": "When an AI agent suggests a fix, I use Python to reproduce the bug and test the change independently. I’m also interested in what the agent gets to see in the first place. I tested two ways to pick files for a code review. Neither found the full set often enough, so I still choose the files myself.",
      "es": "Cuando un agente de IA propone una corrección, uso Python para reproducir el fallo y probar el cambio por mi cuenta. También me interesa qué información recibe el agente. Probé dos métodos para elegir los archivos de una revisión, pero ambos dejaban fuera archivos importantes con demasiada frecuencia. Por eso sigo eligiéndolos a mano."
    },
    "orchestrator.status": {
      "en": "Stable release · v2.3.0",
      "es": "Versión estable · v2.3.0"
    },
    "orchestrator.problem": {
      "en": "Which parts of my commit will the AI reviewer see?",
      "es": "¿Qué parte de mi último commit verá el revisor de IA?"
    },
    "orchestrator.summary": {
      "en": "I built a desktop app that shows you which files a review would include before you share any code. In the Ubuntu demo, you can follow a simulated finding straight to the line it cites. You don’t need an account.",
      "es": "Creé una aplicación de escritorio para ver qué archivos entran en la revisión antes de compartir el código. En la demo para Ubuntu puedes ir del informe simulado a la línea exacta que cita, sin crear una cuenta."
    },
    "orchestrator.release": {
      "en": "Download for Ubuntu",
      "es": "Descargar para Ubuntu"
    },
    "orchestrator.research": {
      "en": "I tried two ways of choosing up to three files. Each found all three required files in just 2 of 48 synthetic cases, so I kept file selection manual in the guided preview.",
      "es": "Probé dos métodos con 48 consultas sintéticas que requerían tres archivos. Cada uno encontró los tres solo dos veces, así que mantuve la selección manual en la vista guiada."
    },
    "orchestrator.evaluation": {
      "en": "See the results",
      "es": "Ver resultados (inglés)"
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
      "en": "Check the change in rootless Podman",
      "es": "Comprueban el cambio en Podman sin privilegios"
    },
    "orchestrator.reviewGate": {
      "en": "Only if tests pass and the evidence is valid",
      "es": "Solo si pasan las pruebas y la evidencia es válida"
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
      "en": "Python controller",
      "es": "Controlador en Python"
    },
    "orchestrator.decision": {
      "en": "Approves without merging, requests a fix or stops the run",
      "es": "Aprueba sin integrar, pide una corrección o detiene el proceso"
    },
    "orchestrator.budget": {
      "en": "Up to 2 attempts. A retry requires valid evidence and enough budget. Technical errors stop the run.",
      "es": "Hay hasta 2 intentos. Para repetir hacen falta presupuesto y evidencia válida. Un error técnico detiene el proceso."
    },
    "orchestrator.records": {
      "en": "Each step is logged",
      "es": "Cada paso queda registrado"
    },
    "orchestrator.caption": {
      "en": "How CRO tests an agent’s Python changes separately from static review.",
      "es": "Cómo comprueba CRO los cambios en Python que propone un agente. Estas pruebas se ejecutan aparte de la revisión estática."
    },
    "git.status": {
      "en": "AI agent prototype",
      "es": "Prototipo de agente de IA"
    },
    "git.summary": {
      "en": "I built this terminal assistant to answer Git questions using Codex CLI and local notes.",
      "es": "Creé este asistente para resolver dudas sobre Git desde la terminal con Codex CLI y notas locales."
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
      "en": "I use Codex to help me develop these projects. I review the code and check how it works.",
      "es": "Desarrollo estos proyectos con ayuda de Codex. Reviso el código y compruebo cómo funciona."
    },
    "skills.title": {
      "en": "Skills",
      "es": "Competencias"
    },
    "skills.workspace": {
      "en": "See how I used these skills in my projects.",
      "es": "Así he aplicado estas competencias en mis proyectos."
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
      "en": "Native Spanish · C2 English",
      "es": "Español nativo · Inglés C2"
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
      "en": "An example answer and the notes it draws on.",
      "es": "Ejemplo de respuesta con las notas en las que se basa."
    },
    "crime.caseStudy": {
      "en": "How I tested a queue for simultaneous requests",
      "es": "Cómo probé una cola para solicitudes simultáneas"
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
      "en": "What if a model predicting returns can see what happened after checkout?",
      "es": "¿Qué pasa si un modelo que predice devoluciones ya sabe qué ocurrió después de la compra?"
    },
    "crime.summary": {
      "en": "I built a machine learning lab to explore data leakage. Guided Mode and Laboratory let you train models on synthetic data and compare ways of evaluating them. In Detective Mode, you can weigh the evidence in eight cases and test your diagnosis. You can save reproducible JSON reports.",
      "es": "Creé un laboratorio de aprendizaje automático para investigar fugas de información. En Guiado y Laboratorio puedes entrenar modelos con datos sintéticos y comparar formas de evaluarlos. En Detective analizas las pistas de ocho expedientes y pones a prueba tu diagnóstico. Puedes guardar informes reproducibles en JSON."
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
      "en": "The Spanish Guided Mode screen shows the mode selector and the first case. The model has to predict at checkout whether a customer will return an order.",
      "es": "El modo Guiado muestra el selector de modos y el primer expediente. El modelo debe predecir en el momento de la compra si el cliente devolverá el pedido."
    },
    "crime.caption": {
      "en": "Guided Mode before the first experiment runs.",
      "es": "Modo Guiado antes de ejecutar el primer experimento."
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
      "en": "Does training on altered images help a classifier recognize noisy digits?",
      "es": "¿Ayuda el aumento de datos a reconocer dígitos con ruido?"
    },
    "shift.summary": {
      "en": "I compared five classifiers on real handwritten digits, keeping training, validation and test images separate. I simulated noise, blur and changes in contrast. On 360 test images with added noise (σ = 0.05), logistic regression got 95.83% right without data augmentation during training and 97.78% with it.",
      "es": "Comparé cinco clasificadores con dígitos manuscritos reales y simulé ruido, desenfoque y cambios de contraste. Usé imágenes distintas para entrenar, validar y hacer la prueba final. En las 360 imágenes de prueba con ruido (σ = 0,05), la regresión logística acertó el 95,83 % de los dígitos. Al incluir versiones modificadas de las imágenes en el entrenamiento, acertó el 97,78 %."
    },
    "shift.limits": {
      "en": "You can explore saved predictions for each image and reproducible JSON reports without retraining. The sample is small and lacks usable writer IDs, so I couldn’t check performance on handwriting from people outside the training set. I haven’t tested these models in production.",
      "es": "Puedes consultar las predicciones por imagen y los informes JSON reproducibles sin volver a entrenar. La muestra es pequeña y no permite identificar quién escribió cada dígito. No pude comprobar qué tal leerían los modelos la letra de otras personas. Queda por ver cómo funcionarían en producción."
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
      "en": "42 automated tests at 85a87ab",
      "es": "42 pruebas automatizadas en 85a87ab"
    },
    "shift.imageAlt": {
      "en": "ShiftLab’s Spanish validation screen compares the accuracy of five classifiers on the original digits and on copies with added noise.",
      "es": "En la pantalla de validación de ShiftLab, un gráfico compara el porcentaje de aciertos de cinco clasificadores con las imágenes originales y con ruido."
    },
    "shift.caption": {
      "en": "Validation results before the final test. The interface is in Spanish.",
      "es": "Resultados de validación anteriores a la prueba final. Interfaz en español."
    },
    "shift.imageLink": {
      "en": "View full-size screenshot (in Spanish)",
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
      "en": "Static review in CRO",
      "es": "Revisión estática en CRO"
    },
    "skills.ml": {
      "en": "Machine Learning & Evaluation",
      "es": "Machine learning y evaluación"
    },
    "skills.mlDetail": {
      "en": "In ShiftLab I used a majority-class baseline and trained logistic regression and SVM models with and without data augmentation. I tested all five classifiers on the same images.",
      "es": "En ShiftLab usé como referencia un clasificador que siempre elige la clase más frecuente. Entrené modelos de regresión logística y SVM con y sin aumento de datos y comparé los cinco clasificadores con las mismas imágenes."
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
      "en": "I compared BM25 with a supervised ranker on synthetic code review requests. The public evaluator uses saved predictions and labels to recompute the metrics for selections of up to three files.",
      "es": "Comparé BM25 con un modelo de ranking supervisado en consultas sintéticas de revisión. El evaluador público usa las predicciones y etiquetas guardadas para recalcular las métricas de selecciones de hasta tres archivos."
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
      "en": "For each file selector, I measured average recall and how often it found the full set on the same requests. I resampled whole project families to estimate uncertainty.",
      "es": "Probé dos métodos de selección con las mismas consultas. Medí por separado el recall medio y la frecuencia con que cada método encontraba todos los archivos. Para estimar la incertidumbre apliqué bootstrap por familias de proyectos."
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
      "en": "I reproduced a bug that left ShiftLab exports incomplete and added a regression test. GitHub Actions runs the tests on pull requests.",
      "es": "Reproduje un fallo que dejaba a medias las exportaciones de ShiftLab y añadí una prueba de regresión. GitHub Actions ejecuta las pruebas en cada pull request."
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
