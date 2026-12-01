// Version du site et nouveautés affichées dans la fenêtre « Nouveautés » (la plus récente en premier).
// Règle de version :
//  - petit changement ou correction : seulement +0.0.1 sur TIER_VERSION (aucune entrée, aucun pop-up) ;
//  - vraie nouveauté : nouvelle version x.y.0 + une entrée en HAUT de TIER_NEWS (le pop-up s'ouvre alors une fois pour chaque membre).
window.TIER_VERSION = "1.20.0";
window.TIER_NEWS = [
  {
    v: "1.20.0", date: "01/12/2026", title: "Les meilleurs enchantements",
    items: [
      { t: "✨ Enchantements dans l'onglet BiS", d: "Sous chaque emplacement, « ＋ Meilleurs enchantements » : jusqu'à trois choix pour ta spécialisation, avec leur effet (d'après les guides Wowhead Forever), derniers renforts d'armure compris." },
    ],
  },
  {
    v: "1.19.0", date: "01/12/2026", title: "BiS et consommables par spé, d'après Wowhead",
    items: [
      { t: "🎯 Listes BiS refaites", d: "Elles suivent maintenant les guides Wowhead Forever (Féral DPS et Shockadin gardent l'ancienne liste). Les objets avec des statistiques inutiles à la spé (de l'intelligence pour un tank druide, par exemple) sont retirés. Quand le BiS d'un emplacement change, sa case repart de zéro : recoche-la si tu possèdes la nouvelle pièce." },
      { t: "🧪 Consommables par spécialisation", d: "Dans l'onglet Consommables : flacon, élixirs, nourriture et arme conseillés pour chaque spé. La section Nourriture ne garde que les plats de raid." },
    ],
  },
  {
    v: "1.18.0", date: "01/12/2026", title: "Farm réputation pour l'Alliance",
    items: [
      { t: "🦁 Administration commerciale d'Azeroth", d: "Dans l'onglet Farm réputation : les commissions d'artisan côté Alliance, les tournées au départ d'Auberdine et de Hurlevent et les points de vol Alliance." },
    ],
  },
  {
    v: "1.17.0", date: "30/11/2026", title: "T0.5 par rôle et lien avec l'addon",
    items: [
      { t: "🛡 Les bons sets T0.5 de Forever", d: "Un set de 8 pièces par rôle (le druide en a quatre : équilibre, soins, félin, ours). Choisis le tien en haut de l'onglet T0.5 ; il suit ta spécialisation par défaut." },
      { t: "🔗 Coche tes pièces depuis le jeu", d: "L'addon MasterDungeonsForever (Arsenal > Ensembles T0 ou T0.5) donne un lien à coller dans ton navigateur : les pièces que tu possèdes sont cochées ici." },
    ],
  },
  {
    v: "1.16.0", date: "27/11/2026", title: "Nouvel onglet : Consommables",
    items: [
      { t: "🧪 Les consommables de la phase 1", d: "Flacons, potions, élixirs, nourriture et pêche, avec leurs composants : ce qu'il faut avoir dans la banque de guilde. On en ajoutera au fur et à mesure." },
    ],
  },
  {
    v: "1.15.0", date: "26/11/2026", title: "Farm réputation : ta tournée de rendu la plus courte",
    items: [
      { t: "💰 Tri par prix", d: "Choisis un continent, puis classe les commissions de la moins chère à la plus chère (ou l'inverse), avec le dernier prix vu à l'hôtel des ventes." },
      { t: "🧭 Tournée de rendu optimisée", d: "Coche « J'ai » sur tes commissions complètes : le site calcule l'ordre de passage le plus court, vols compris. Coche « Rendue » et la suite repart de là." },
    ],
  },
  {
    v: "1.14.0", date: "26/11/2026", title: "Le site existe en anglais",
    items: [
      { t: "🌍 Menu de langue FR / ENG", d: "En haut de la page : bascule tout le site entre le français et l'anglais. Ta progression est la même dans les deux langues." },
      { t: "👀 Visiter sans personnage", d: "Depuis l'accueil, parcours tout le site en choisissant simplement une classe et une faction. Rien n'est enregistré." },
    ],
  },
  {
    v: "1.13.0", date: "26/11/2026", title: "Farm réputation : les commissions d'artisan",
    items: [
      { t: "⭐ Nouvel onglet « Farm réputation »", d: "Pour les Transports Logistiques de Durotar : chaque commission d'artisan, l'objet à acheter à l'hôtel des ventes, la réputation gagnée et le PNJ à qui la rendre." },
      { t: "🗺 Tournée par continent", d: "Les PNJ sont classés par continent et par zone, dans un ordre de passage. Coche « J'ai » sur tes commissions pour n'afficher que tes arrêts du jour." },
    ],
  },
  {
    v: "1.12.0", date: "25/11/2026", title: "Historique des mises à jour de WoW",
    items: [
      { t: "📰 Nouvel onglet « Maj WoW »", d: "Toutes les mises à jour et correctifs de WoW: Forever depuis le lancement (4 novembre), classés par date en menus déroulants, avec le détail par catégorie (classes, donjons, objets, métiers, quêtes…)." },
    ],
  },
  {
    v: "1.11.0", date: "23/11/2026", title: "BroForever devient TierTrack",
    items: [
      { t: "🌍 Ouvert à tous les joueurs", d: "Le site s'appelle maintenant TierTrack et s'adresse à tous les joueurs de WoW Forever, sans notion de guilde. Le classement compare désormais tous les joueurs du site." },
    ],
  },
  {
    v: "1.10.0", date: "23/11/2026", title: "Où trouver chaque objet BiS",
    items: [
      { t: "🗺 Comment obtenir chaque objet (onglet BiS)", d: "Chaque BiS et chaque alternative indique maintenant comment l'obtenir : boss et donjon avec le % de drop, quête, métier, réputation, JcJ, drop en monde ou set de tier. Les sources viennent des données du jeu Forever." },
    ],
  },
  {
    v: "1.9.0", date: "23/11/2026", title: "Le Profil en page d'accueil",
    items: [
      { t: "🏠 Le Profil devient la page d'accueil", d: "Il est maintenant en haut du menu et s'ouvre en premier." },
    ],
  },
  {
    v: "1.8.0", date: "23/11/2026", title: "Préparations de raids : Onyxia",
    items: [
      { t: "🐉 Nouvel onglet « Préparations raids »", d: "Suis ta chaîne d'attunement pour entrer dans le repaire d'Onyxia : toutes les quêtes jusqu'à l'Amulette drakefeu, adaptées à ta faction (Alliance ou Horde)." },
      { t: "📖 Détail de chaque quête", d: "Clique sur une étape pour voir le texte officiel (Wowhead Forever, en français), le lieu, le donjon à prévoir et des astuces. Coche les étapes au fur et à mesure : elles sont sauvegardées avec ton personnage." },
      { t: "➕ D'autres raids bientôt", d: "On ajoutera les préparations des prochains raids au même endroit." },
    ],
  },
  {
    v: "1.7.0", date: "22/11/2026", title: "Chaîne de quêtes détaillée",
    items: [
      { t: "📖 Clique sur une étape pour la dérouler", d: "Texte officiel de la quête (Wowhead Forever, en français) adapté à ta classe et à ta faction, objets à apporter, lieu, échange des pièces T0 → T0.5 et astuces." },
      { t: "☑ Case à cocher séparée", d: "La case à gauche marque l'étape comme terminée ; un clic ailleurs sur l'étape déroule ou replie son détail." },
      { t: "✅ 3e seigneur du feu confirmé", d: "L'étape « Les trois rois des flammes » demande la Cendre d'Asharell : la contradiction entre les guides est levée." },
    ],
  },
  {
    v: "1.6.0", date: "22/11/2026", title: "Alerte de mise à jour",
    items: [
      { t: "🔔 Nouvelle version disponible", d: "Si tu gardes le site ouvert, une petite bulle te prévient dès qu'une mise à jour est en ligne, avec un bouton pour recharger (ta progression est sauvegardée avant)." },
      { t: "✨ Nouveautés et version", d: "Cette fenêtre s'ouvre à chaque mise à jour. Le numéro de version et le lien « Nouveautés » sont en bas de page." },
    ],
  },
  {
    v: "1.5.0", date: "22/11/2026", title: "Profil, BiS et nouveau look",
    items: [
      { t: "👤 Nouvelle page Profil", d: "Gère tous tes personnages au même endroit : ajoute-en, passe de l'un à l'autre et indique la spécialisation de chacun (les BiS en dépendent)." },
      { t: "⚔ Page BiS", d: "Les meilleurs objets de chaque emplacement selon ta spécialisation, avec leurs alternatives. Coche-les au fur et à mesure." },
      { t: "🎭 Portraits de classe", d: "L'icône de ta classe s'affiche à côté de ton nom, dans le classement et sur les fiches." },
      { t: "🧭 Menu à gauche", d: "Navigation en colonne avec icônes, et un design plus clair et plus lisible." },
      { t: "🏆 Fiches du classement", d: "Clique sur un pseudo du classement pour voir la progression d'un membre." },
    ],
  },
];
