/* ===== Contenu du club : c'est le SEUL fichier à modifier ===== */
window.CLUB = {
  facebook: "https://www.facebook.com/profile.php?id=100042410003067",
  saison: "2026 / 2027",
  salle: "Salle Yousfi Said, Béni Saf",

  /* Calendrier (affiche officielle).
     date  : "2026-12-12T15:00" dès qu'elle est connue (active le compte à rebours)
     score : [buts RRBS, buts adversaire] après le match, ex. [28, 24]
     adv: null = RRBS exempt                                                  */
  matchs: [
    { j: 1,  adv: "J.S.B. Senia",    dom: false, date: null, score: [14, 22] },
    { j: 2,  adv: "J.U. Reliz",      dom: true,  date: null, score: null },
    { j: 3,  adv: "R.A. Mosta",      dom: false, date: null, score: null },
    { j: 4,  adv: "A.C.S. Ali",      dom: true,  date: null, score: null },
    { j: 5,  adv: "M.C. Sebd",       dom: false, date: null, score: null },
    { j: 6,  adv: "RAJA S. Ali",     dom: true,  date: null, score: null },
    { j: 7,  adv: null,              dom: false, date: null, score: null },
    { j: 8,  adv: "J.S.B. Senia",    dom: true,  date: null, score: null },
    { j: 9,  adv: "J.U. Reliz",      dom: false, date: null, score: null },
    { j: 10, adv: "R.A. Mosta",      dom: true,  date: null, score: null },
    { j: 11, adv: "A.C.S. Ali",      dom: false, date: null, score: null },
    { j: 12, adv: "M.C. Sebd",       dom: true,  date: null, score: null },
    { j: 13, adv: "RAJA S. Ali",     dom: false, date: null, score: null },
    { j: 14, adv: null,              dom: true,  date: null, score: null }
  ],

  /* Points du classement : victoire / nul / défaite (2 / 1 / 0 confirmé par le club) */
  points: { v: 2, n: 1, d: 0 },

  /* Résultats des matchs ENTRE les autres équipes (pour le classement).
     Ex. { j: 1, a: "R.A. Mosta", b: "J.U. Reliz", score: [25, 21] }   a = équipe à domicile */
  autres: [
    { j: 1, a: "J.U. Reliz",  b: "RAJA S. Ali", score: [24, 24] },
    { j: 1, a: "M.C. Sebd",   b: "R.A. Mosta",  score: [44, 26] }
  ],

  /* Logos des équipes (ajouter les autres quand disponibles) */
  logos: {
    "R.R.B.S": "photos/logo.webp",
    "J.U. Reliz": "photos/equipes/reliz.webp", "RAJA S. Ali": "photos/equipes/raja.webp",
    "M.C. Sebd": "photos/equipes/sebd.webp", "A.C.S. Ali": "photos/equipes/acs.webp", "J.S.B. Senia": "photos/equipes/senia.webp",   "R.A. Mosta": "photos/equipes/mosta.webp"
  },

  /* Ex. { num: 7, nom: "Prénom Nom", poste: "ag", photo: "photos/x.jpg" }
     postes : gb, ag, arg, dc, ard, ad, pv                                    */
  joueurs: [],

  /* Ex. { date: "2026-12-05", titre: "...", texte: "...", lien: "https://..." } */
  actus: [],

  /* Ex. { src: "photos/match1.jpg", legende: "..." } */
  galerie: []
};
