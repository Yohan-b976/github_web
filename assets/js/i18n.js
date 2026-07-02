/* =========================================================
   i18n.js — Gestion du changement de langue FR / EN
   Ce fichier centralise toutes les traductions du site.
   Aucune modification visuelle : uniquement le contenu texte.
   ========================================================= */

const translations = {
  fr: {
    "nav.home": "Accueil",
    "nav.projects": "Projets",
    "nav.cv": "CV",
    "nav.contact": "Contact",

    "header.title": "Portfolio & Présentation",
    "header.title.cv": "Mon CV",
    "header.title.projects": "Projets",
    "header.title.contact": "Portfolio & Présentation",

    "index.welcome.title": "Bienvenue",
    "index.welcome.p1": "Bonjour, je suis heureux que vous ayez pris le temps de consulter mon site GitHub.",
    "index.welcome.p2.pre": "Je suis étudiant en 3ᵉ année à ",
    "index.welcome.p2.strong1": "AgroParisTech",
    "index.welcome.p2.mid": " avec une spécialisation en ",
    "index.welcome.p2.strong2": "bioinformatique",
    "index.welcome.p2.end": ".",
    "index.welcome.p3.pre": "Parcourez mes ",
    "index.welcome.p3.strong1": "Projets",
    "index.welcome.p3.mid": ", consultez mon ",
    "index.welcome.p3.strong2": "CV",
    "index.welcome.p3.end": " et n'hésitez pas à me contacter pour échanger sur mes travaux ou collaborations.",

    "cv.download": "Télécharger le CV (PDF)",

    "contact.title": "Me contacter",
    "contact.intro": "Vous pouvez me joindre par email ou via mon profil LinkedIn :",
    "contact.email": "Email",
    "contact.linkedin": "LinkedIn",

    "projects.p5.title": "Projet 5 : Détection de matricaires sur une parcelle à partir d'image UVA",
    "projects.p5.text": "Ce dépôt contient un pipeline complet de détection d'objets basé sur YOLOv8, appliqué à la détection de matricaires (Tripleurospermum inodorum) à partir d'images. Le projet est développé dans le cadre du fil rouge IODAA (3A) et vise à structurer de manière modulaire la préparation des images, l'annotation, l'entraînement du modèle, les tests préliminaires.",

    "projects.p4.title": "Projet 4 : RNA-seq Reproducibility Pipeline (Nextflow + Docker)",
    "projects.p4.text": "Ce dépôt contient un pipeline Nextflow DSL2 entièrement reproductible permettant de reproduire l'analyse RNA-seq décrite dans l'article : Nature Communications (2020) « Intracellular Staphylococcus aureus persisters upon antibiotic exposure. » Le pipeline suit les étapes : FASTQ → trimming → download du génome → indexation → alignement → comptage → analyse différentielle.",

    "projects.p3.title": "Projet 3 : Projet de ML sur des bases de données Kaggle",
    "projects.p3.text": "Ce dépôt contient deux notebooks Jupyter dédiés à des projets de machine learning utilisant des jeux de données Kaggle : classification d'objets géocroiseurs de la NASA (Near-Earth Objects), prédiction des coûts d'assurance médicale. Chaque projet couvre le prétraitement des données, l'entraînement de modèles, leur évaluation et la visualisation des résultats.",

    "projects.p2.title": "Projet 2 : Single cell Omics, traitement intégratif des données scRNA-seq et scProtéomiques",
    "projects.p2.text": "Conception de workflows pour le prétraitement, la normalisation et l'exploration de données transcriptomiques et protéomiques. Identification de signatures biologiques par intégration de données haute dimension. Utilisation d'outils de deep learning dont SCVI pour modéliser et analyser les données cellulaires.",
    "projects.p2.btn1": "Télécharger le diaporama pas disponible",
    "projects.p2.btn2": "🔗 Non visible sur GitHub",

    "projects.p1.title": "Projet 1 : Simulation d'infection du VIH au sein d'une population de cellules",
    "projects.p1.text": "Ce projet a pour objectif de simuler les dynamiques d'infection du VIH sauvage (WT) et de mutants au niveau de la protéine Gag, moins infectieux, dans une culture de cellules MT4. Il inclut également l'étude de l'impact potentiel de la transfection de LysRS portant une mutation compensatoire, pouvant moduler le pouvoir infectieux des mutants du VIH. Le projet a été réalisé en Python et vise à produire des prédictions sur la dynamique virale lorsque la mutation compensatoire influence la propagation du VIH mutant.",
    "projects.p1.btn1": "Télécharger le diaporama",

    "btn.github": "🔗 Voir sur GitHub",

    "footer.rights": "© 2025 Yohan Beaumatin – Tous droits réservés"
  },

  en: {
    "nav.home": "Home",
    "nav.projects": "Projects",
    "nav.cv": "CV",
    "nav.contact": "Contact",

    "header.title": "Portfolio & Introduction",
    "header.title.cv": "My CV",
    "header.title.projects": "Projects",
    "header.title.contact": "Portfolio & Introduction",

    "index.welcome.title": "Welcome",
    "index.welcome.p1": "Hello, I'm glad you took the time to visit my GitHub site.",
    "index.welcome.p2.pre": "I am a final-year (3rd year) student at ",
    "index.welcome.p2.strong1": "AgroParisTech",
    "index.welcome.p2.mid": " specializing in ",
    "index.welcome.p2.strong2": "bioinformatics",
    "index.welcome.p2.end": ".",
    "index.welcome.p3.pre": "Browse my ",
    "index.welcome.p3.strong1": "Projects",
    "index.welcome.p3.mid": ", check out my ",
    "index.welcome.p3.strong2": "CV",
    "index.welcome.p3.end": ", and feel free to contact me to discuss my work or potential collaborations.",

    "cv.download": "Download CV (PDF)",

    "contact.title": "Get in touch",
    "contact.intro": "You can reach me by email or via my LinkedIn profile:",
    "contact.email": "Email",
    "contact.linkedin": "LinkedIn",

    "projects.p5.title": "Project 5: Detecting Scentless Mayweed in a Field from UAV Images",
    "projects.p5.text": "This repository contains a complete object detection pipeline based on YOLOv8, applied to detecting scentless mayweed (Tripleurospermum inodorum) from images. The project was developed as part of the IODAA (3rd year) capstone project and aims to modularly structure image preparation, annotation, model training, and preliminary testing.",

    "projects.p4.title": "Project 4: RNA-seq Reproducibility Pipeline (Nextflow + Docker)",
    "projects.p4.text": "This repository contains a fully reproducible Nextflow DSL2 pipeline that reproduces the RNA-seq analysis described in the paper: Nature Communications (2020) \"Intracellular Staphylococcus aureus persisters upon antibiotic exposure.\" The pipeline follows these steps: FASTQ → trimming → genome download → indexing → alignment → counting → differential analysis.",

    "projects.p3.title": "Project 3: Machine Learning Project on Kaggle Datasets",
    "projects.p3.text": "This repository contains two Jupyter notebooks dedicated to machine learning projects using Kaggle datasets: classification of NASA Near-Earth Objects, and prediction of medical insurance costs. Each project covers data preprocessing, model training, evaluation, and visualization of results.",

    "projects.p2.title": "Project 2: Single-cell Omics, Integrative Processing of scRNA-seq and scProteomics Data",
    "projects.p2.text": "Design of workflows for preprocessing, normalization, and exploration of transcriptomic and proteomic data. Identification of biological signatures through high-dimensional data integration. Use of deep learning tools, including SCVI, to model and analyze cellular data.",
    "projects.p2.btn1": "Slide deck not available",
    "projects.p2.btn2": "🔗 Not available on GitHub",

    "projects.p1.title": "Project 1: Simulation of HIV Infection Within a Cell Population",
    "projects.p1.text": "This project aims to simulate the infection dynamics of wild-type (WT) HIV and less infectious Gag-protein mutants within a culture of MT4 cells. It also includes a study of the potential impact of transfecting LysRS carrying a compensatory mutation, which may modulate the infectivity of mutant HIV. The project was carried out in Python and aims to produce predictions on viral dynamics when the compensatory mutation affects the spread of mutant HIV.",
    "projects.p1.btn1": "Download slide deck",

    "btn.github": "🔗 View on GitHub",

    "footer.rights": "© 2025 Yohan Beaumatin – All rights reserved"
  }
};

/* Chemins du CV selon la langue */
const cvFiles = {
  fr: "assets/docs/CV_francais.pdf",
  en: "assets/docs/CV_english.pdf"
};

/* Applique la langue choisie à tous les éléments marqués data-i18n */
function applyLanguage(lang) {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (translations[lang] && translations[lang][key] !== undefined) {
      el.textContent = translations[lang][key];
    }
  });

  // Bascule le PDF du CV (page cv.html uniquement, si les éléments existent)
  const cvEmbed = document.getElementById("cv-embed");
  const cvLink = document.getElementById("cv-download-link");
  if (cvEmbed && cvLink && cvFiles[lang]) {
    cvEmbed.setAttribute("src", cvFiles[lang]);
    cvLink.setAttribute("href", cvFiles[lang]);
  }

  document.documentElement.setAttribute("lang", lang);
  localStorage.setItem("site-lang", lang);

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
  });
}

function initLanguage() {
  const savedLang = localStorage.getItem("site-lang") || "fr";
  applyLanguage(savedLang);

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.getAttribute("data-lang")));
  });
}

document.addEventListener("DOMContentLoaded", initLanguage);
