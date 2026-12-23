/* =========================================================
   TEESHA STUDIO — CONTENU DE LA PAGE
   ---------------------------------------------------------
   C'est le SEUL fichier à modifier au quotidien.
   - Remplace les liens "#" par tes vrais liens.
   - Ajoute / supprime des ressources ou des produits en
     copiant-collant un bloc { ... }, (sans oublier la virgule).
   - Pour masquer un élément sans le supprimer : visible: false
   ========================================================= */

// Ton numéro WhatsApp Business (indicatif 590 + numéro sans le 0)
const WHATSAPP = "590691244375";
// Crée un lien WhatsApp avec un message déjà écrit
const wa = (message) => "https://wa.me/" + WHATSAPP + (message ? "?text=" + encodeURIComponent(message) : "");

window.TEESHA = {
  profil: {
    nom: "Teesha Studio",
    accroche: "Le marketing", // affiché en gros, suivi du mot surligné
    accrocheSurlignee: "sans filtre",
    bio: "J'aide les entrepreneurs de Guadeloupe à se démarquer, avec des réseaux et une image qui leur ressemblent.",
  },

  reseaux: [
    { reseau: "instagram", lien: "https://www.instagram.com/teesha_studio/" },
    { reseau: "tiktok", lien: "https://www.tiktok.com/@teesha.studio" },
    { reseau: "whatsapp", lien: wa() },
    { reseau: "site", lien: "https://teeshastudio.pages.dev/" },
    // { reseau: "linkedin",  lien: "https://www.linkedin.com/in/..." },
    // { reseau: "email",     lien: "mailto:..." },
  ],

  // Gros boutons en haut de page
  // icone : "whatsapp" ou rien
  liensPrincipaux: [
    {
      titre: "Parlons de ton projet",
      sousTitre: "Réponse rapide sur WhatsApp",
      icone: "whatsapp",
      lien: wa("Coucou Liyah ! J'ai vu ton lien en bio et j'aimerais te parler de mon projet."),
    },
  ],

  // Offre mise en avant (carte verte). Mets visible: false pour la masquer.
  offre: {
    etiquette: "Offert",
    titre: "Ton mini-audit Instagram",
    texte: "Je regarde ta bio, tes visuels et tes posts, puis je t'envoie 3 recommandations à appliquer toi-même.",
    bouton: "Demander mon mini-audit",
    lien: wa("Coucou Liyah ! Je voudrais un mini-audit de mon Instagram. Mon compte : @"),
    visible: true,
  },

  // Bloc projets (aperçus = images déposées dans ce dossier)
  portfolio: {
    titre: "Des marques d'ici, des images qui parlent",
    description: "Karuk & Juice, OQUO, BNB Gagnant… Découvre les projets sur mon site.",
    bouton: "Voir mes projets",
    lien: "https://teeshastudio.pages.dev/#projets",
    apercus: ["projet-karuk.webp", "projet-oquo.webp", "projet-teesha.webp"],
  },

  // Boutons secondaires (plus discrets)
  liensSecondaires: [
    { icone: "🌐", titre: "Découvrir mon site et mes services", lien: "https://teeshastudio.pages.dev/" },
    { icone: "📝", titre: "Formulaire de premier contact", lien: "https://formulairets.netlify.app/" },
  ],

  // RESSOURCES GRATUITES (lead magnets)
  // lien = ta page d'inscription (Systeme.io, MailerLite, Brevo, Kit...)
  // ou directement le fichier si tu ne demandes pas l'email.
  ressourcesGratuites: [
    {
      // Avec "fichier" : on demande l'email (inscription Brevo), puis on affiche le bouton de téléchargement
      type: "Checklist",
      titre: "La checklist avant de poster",
      nomCourt: "la checklist",
      description: "Un post raté, c'est rarement une question de talent. C'est une case oubliée.",
      points: [
        "Visuel, légende, CTA, réglages finaux : tout y est",
        "À cocher avant chaque publication Insta ou TikTok",
        "3 pages à imprimer ou garder dans ton téléphone",
      ],
      couverture: "checklist-couverture.png",
      fichier: "checklist-avant-de-poster.pdf",
      bouton: "Je la reçois gratuitement",
      conseil: "Imprime-la ou garde-la dans ton téléphone.",
      visible: true,
    },
    {
      type: "Calendrier",
      titre: "30 jours pour arrêter de poster au hasard",
      nomCourt: "le calendrier",
      description: "Le calendrier Instagram des commerces de Guadeloupe.",
      points: [
        "Une fiche par jour, avec l'accroche prête à adapter",
        "4 semaines : se montrer, prouver, éduquer, vendre",
        "2 rythmes au choix : défi 30 jours ou 3 posts par semaine",
      ],
      couverture: "calendrier-couverture.png",
      fichier: "calendrier-30-jours.pdf",
      bouton: "Je le reçois gratuitement",
      conseil: "Garde-le dans ton téléphone et ouvre la fiche du jour.",
      visible: true,
    },
    // Lien simple (sans formulaire) : utilise "lien" au lieu de "fichier"
    // {
    //   emoji: "🗂️",
    //   type: "Template Notion",
    //   titre: "Mon calendrier éditorial Notion",
    //   description: "Planifie tes posts Insta & TikTok au même endroit.",
    //   bouton: "Je le récupère",
    //   lien: "#",
    // },
  ],

  // BOUTIQUE (produits payants)
  // lien = ton lien de paiement (Stripe Payment Link, Gumroad, Systeme.io...)
  // prixBarre et badge sont facultatifs (mets "" pour les masquer).
  boutique: [
    {
      emoji: "📓",
      type: "Template Notion",
      titre: "Le Studio Notion",
      description: "Ton espace complet : clients, contenus, calendrier et finances.",
      prix: "29 €",
      prixBarre: "",
      badge: "Best-seller",
      bouton: "Je le veux",
      lien: "#",
      visible: false, // exemple : passe à true une fois rempli
    },
    {
      emoji: "🎓",
      type: "Mini-formation",
      titre: "Ma com' en 7 jours",
      description: "Un plan simple, jour après jour, pour poser les bases de ta communication.",
      prix: "47 €",
      prixBarre: "67 €",
      badge: "Nouveau",
      bouton: "Je découvre",
      lien: "#",
      visible: false, // exemple : passe à true une fois rempli
    },
  ],

  // Bloc newsletter violet "Ta Safe Place Digitale"
  newsletter: {
    titre: "Ta Safe Place Digitale",
    texte: "Je t'envoie mes conseils, ressources et outils pour éviter les erreurs classiques en communication quand on débute.",
    bouton: "Je m'inscris !",
    // Brevo : colle ici l'URL "action" de ton formulaire Brevo
    // (elle ressemble à https://xxxx.sibforms.com/serve/...).
    // Tant que c'est vide, le formulaire affiche un message de test.
    actionFormulaire: "https://ddfb38ec.sibforms.com/serve/MUIFANEa05RAQaho1ocKrUSdUaDVFeYA_bbfaRzLZb_HEG0bbE6_o7o0s6hQEU1RlmLpf1kxjQPPy4LnZALpcErIrDptg0aMy-4okd0zrQILi3TaI4qs15FthVVhmcEBrIjDJ_rEvPquVuIoyR5Qxvun6yCzoGJgP29dvLxBRAY7k-eX1yX8PIc4joOTmot2m6a6YOMOlz6iYXBHnA==",
    champNom: "PRENOM", // nom de l'attribut prénom dans Brevo (ou FIRSTNAME)
    champEmail: "EMAIL",
    mentionRgpd: "Pas de spam, désinscription en 1 clic.",
  },

  // Mets "mentions-legales.html" une fois la rubrique "legal" complétée :
  // les liens apparaîtront en bas de page et sous le formulaire.
  pied: {
    mentionsLegales: "mentions-legales.html",
  },

  // Infos affichées sur la page mentions-legales.html
  legal: {
    nom: "Liyah Daubin",
    statut: "entrepreneuse individuelle (micro-entreprise)",
    adresse: "Les Abymes, 97139 Guadeloupe",
    siret: "immatriculation en cours",
    tva: "TVA non applicable, art. 293 B du CGI",
    email: "teeshastudio@gmail.com",
    date: "23 décembre 2026",
  },
};
