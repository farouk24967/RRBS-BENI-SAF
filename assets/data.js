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
    { j: 2,  adv: "J.U. Reliz",      dom: true,  date: null, score: [21, 22] },
    { j: 3,  adv: "R.A. Mosta",      dom: false, date: null, score: [25, 27] },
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
    { j: 1, a: "M.C. Sebd",   b: "R.A. Mosta",  score: [44, 26] },
    { j: 2, a: "RAJA S. Ali", b: "R.A. Mosta",  score: [29, 17] },
    { j: 2, a: "A.C.S. Ali",  b: "M.C. Sebd",   score: [34, 32] },
    { j: 3, a: "RAJA S. Ali", b: "A.C.S. Ali",  score: [26, 24] },
    { j: 3, a: "J.U. Reliz",  b: "J.S.B. Senia",   score: [23, 24] }
    
  ],

  /* Logos des équipes (ajouter les autres quand disponibles) */
  logos: {
    "R.R.B.S": "photos/logo.webp",
    "J.U. Reliz": "photos/equipes/reliz.webp", "RAJA S. Ali": "photos/equipes/raja.webp",
    "M.C. Sebd": "photos/equipes/sebd.webp", "A.C.S. Ali": "photos/equipes/acs.webp", "J.S.B. Senia": "photos/equipes/senia.webp",   "R.A. Mosta": "photos/equipes/mosta.webp"
  },

  /* Fiches des équipes (carte 3D).
     facebook : lien direct de la page (sinon le site propose une recherche Facebook).
     sure:false = ville déduite du nom du club, à confirmer.
     couleur / couleur2 : couleurs de la carte.                                        */
  equipes: {
    "R.R.B.S":      { nom: "R.R.B.S Handball Club", nomAr: "الرائد الرياضي بني صاف", ville: "Béni Saf", villeAr: "بني صاف", wilaya: "Aïn Témouchent", lat: 35.3005, lon: -1.3839, fonde: 2016, salle: "Salle Yousfi Said", facebook: "https://www.facebook.com/profile.php?id=100042410003067", couleur: "#0b4a9e", couleur2: "#021a40", sure: true },
    "J.S.B. Senia": { nom: "JSBS Senia", facebook: "https://www.facebook.com/share/g/1E1ERcPbET/", ville: "Es Sénia", villeAr: "السانية", wilaya: "Oran", lat: 35.6469, lon: -0.6192, fonde: 2004, couleur: "#13306b", couleur2: "#050d22", sure: true },
    "J.U. Reliz":   { facebook: "https://www.facebook.com/share/17j4VfgBKf/", nom: "C.S.A. J.U. Relizane", nomAr: "شباب جامعة غليزان", ville: "Relizane", villeAr: "غليزان", wilaya: "Relizane", lat: 35.7373, lon: 0.5558, couleur: "#3a3a3a", couleur2: "#0a0a0a", sure: true },
    "R.A. Mosta":   { facebook: "https://www.facebook.com/share/19yhqnTsYS/", nom: "Rapid Athletic Mostaganem", ville: "Mostaganem", villeAr: "مستغانم", wilaya: "Mostaganem", lat: 35.9315, lon: 0.0891, fonde: 2008, couleur: "#1649b5", couleur2: "#06173f", sure: true },
    "A.C.S. Ali":   { facebook: "https://www.facebook.com/share/19qwYZewt1/", nom: "A.C. Sidi-Ali Hand Ball (ACSA)", nomAr: "أمل شباب سيدي علي", ville: "Sidi Ali", villeAr: "سيدي علي", wilaya: "Mostaganem", lat: 36.0961, lon: 0.4196, fonde: 2022, couleur: "#d79a14", couleur2: "#0d2f94", sure: true },
    "M.C. Sebd":    { facebook: "https://www.facebook.com/share/19QAvQ3mUZ/", nom: "MCS Sebdou Handball Club", nomAr: "مولودية سبدو", ville: "Sebdou", villeAr: "سبدو", wilaya: "Tlemcen", lat: 34.6389, lon: -1.3303, fonde: 1996, couleur: "#1f8a3a", couleur2: "#06260f", sure: true },
    "RAJA S. Ali":  { facebook: "https://www.facebook.com/share/1CrExeDddR/", nom: "Raja Sidiali", ville: "Sidi Ali", villeAr: "سيدي علي", wilaya: "Mostaganem", lat: 36.0961, lon: 0.4196, fonde: 1999, couleur: "#d9a800", couleur2: "#2a2000", sure: true }
  },

  /* Ex. { num: 7, nom: "Prénom Nom", poste: "ag", photo: "photos/x.jpg" }
     postes : gb, ag, arg, dc, ard, ad, pv                                    */
  joueurs: [],

  /* Ex. { date: "2026-12-05", titre: "...", texte: "...", lien: "https://..." } */
  actus: [],

  /* Ex. { src: "photos/match1.jpg", legende: "..." } */
  galerie: []
};
