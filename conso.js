// Onglet « Consommables » : ce qu'il faut avoir dans la banque de guilde. On ajoute des consommables au fur et à mesure.
// Chaque texte est en français puis en anglais. Objet : [id Wowhead (0 = pas de lien), nom FR, nom EN] ;
// n = le ou les objets de la ligne, d = composants ou effet, tag = précision entre parenthèses.
(function () {
  "use strict";
  const box = document.getElementById("consoBox");
  if (!box) return;
  const L = window.L, EN = window.TIER_LANG === "en";
  const WH = "https://www.wowhead.com/forever/" + (EN ? "" : "fr/") + "item=";
  const t = p => L(p[0], p[1]);
  const one = (id, fr, en, d, tag) => ({ n: [[id, fr, en]], d, tag });

  const DATA = [
    { title: ["🧪 Pour tout le monde", "🧪 For everyone"], items: [
      one(13510, "Flacon des Titans", "Flask of the Titans", ["30 Gromsang, 10 Huiles de pierre-écaille, 1 Lotus noir", "30 Gromsblood, 10 Stonescale Oil, 1 Black Lotus"]),
      one(13513, "Flacon de résistance chromatique", "Flask of Chromatic Resistance", ["30 Calots de glace, 10 Sauges-argent des montagnes, 1 Lotus noir", "30 Icecap, 10 Mountain Silversage, 1 Black Lotus"]),
      one(13457, "Potion de protection contre le Feu supérieure", "Greater Fire Protection Potion", ["Feu élémentaire, Feuillerêve", "Elemental Fire, Dreamfoil"]),
      one(13444, "Potion de mana majeure", "Major Mana Potion", ["3 Feuillerêves, 2 Calots de glace", "3 Dreamfoil, 2 Icecap"]),
      one(13446, "Potion de soins majeure", "Major Healing Potion", ["3 Épices apaisantes, 1 Sansam doré", "3 Soothing Spices, 1 Golden Sansam"], ["secourisme", "First Aid"]),
      one(14530, "Bandage épais en étoffe runique", "Heavy Runecloth Bandage", ["2 Étoffes runiques", "2 Runecloth"]),
      one(5634, "Potion de libre action", "Free Action Potion", ["2 Huiles de bouche-noire, 1 Étouffante", "2 Blackmouth Oil, 1 Stranglekelp"]),
      one(3387, "Potion d'invulnérabilité limitée", "Limited Invulnerability Potion", ["2 Aveuglettes, 1 Champignon fantôme", "2 Blindweed, 1 Ghost Mushroom"]),
    ] },
    { title: ["⚔️ Corps à corps", "⚔️ Melee"], items: [
      one(13452, "Élixir de la Mangouste", "Elixir of the Mongoose", ["2 Sauges-argent des montagnes, 2 Fleurs de peste", "2 Mountain Silversage, 2 Plaguebloom"]),
      one(13453, "Élixir de Force de brute", "Elixir of Brute Force", ["2 Gromsang, 2 Fleurs de peste", "2 Gromsblood, 2 Plaguebloom"]),
      one(9187, "Élixir d'Agilité supérieure", "Elixir of Greater Agility", ["Soleillette, Dorépine", "Sungrass, Goldthorn"]),
      one(13442, "Potion de rage puissante", "Mighty Rage Potion", ["3 Gromsang", "3 Gromsblood"], ["guerriers et druides", "warriors and druids"]),
      { n: [[12404, "Pierre à aiguiser dense", "Dense Sharpening Stone"], [12643, "Caillou dense", "Dense Weightstone"]], d: ["Pierre dense", "Dense Stone"] },
      one(12820, "Eau de feu des Tombe-hiver", "Winterfall Firewater", ["Sur les furbolgs Tombe-hiver du Berceau-de-l'Hiver", "From Winterfall furbolgs in Winterspring"]),
      one(8410, "R.O.I.D.S.", "R.O.I.D.S.", ["3 Joues de Raillecroc, 2 Poumons de sanglier éclatés, 1 Pince de scorpok, au Mage de sang Drazial", "3 Snickerfang Jowl, 2 Blasted Boar Lung, 1 Scorpok Pincer, at Bloodmage Drazial"], ["lié", "soulbound"]),
    ] },
    { title: ["🔮 Lanceurs de sorts", "🔮 Casters"], items: [
      one(13512, "Flacon de pouvoir suprême", "Flask of Supreme Power", ["30 Feuillerêves, 10 Sauges-argent des montagnes, 1 Lotus noir", "30 Dreamfoil, 10 Mountain Silversage, 1 Black Lotus"]),
      one(13511, "Flacon de sagesse distillée", "Flask of Distilled Wisdom", ["30 Feuillerêves, 10 Calots de glace, 1 Lotus noir", "30 Dreamfoil, 10 Icecap, 1 Black Lotus"]),
      one(13454, "Élixir des arcanes supérieur", "Greater Arcane Elixir", ["3 Feuillerêves, 1 Sauge-argent des montagnes", "3 Dreamfoil, 1 Mountain Silversage"]),
      one(13447, "Élixir des sages", "Elixir of the Sages", ["4 Feuillerêves, 2 Sansams dorés", "4 Dreamfoil, 2 Golden Sansam"]),
      one(9264, "Élixir de Puissance de l'ombre", "Elixir of Shadow Power", ["3 Champignons fantômes", "3 Ghost Mushroom"]),
    ] },
    { title: ["🛡️ Tanks", "🛡️ Tanks"], items: [
      one(250334, "Élixir de robustesse", "Elixir of Fortitude", ["4 Dorépines", "4 Goldthorn"]),
      one(13455, "Potion de Bouclier de pierre supérieure", "Greater Stoneshield Potion", ["3 Huiles de pierre-écaille, 1 Minerai de thorium", "3 Stonescale Oil, 1 Thorium Ore"]),
    ] },
    { title: ["🗡️ Voleurs et druides", "🗡️ Rogues and druids"], items: [
      one(7676, "Thé de chardon", "Thistle Tea", ["Chardonnier, Eau de source", "Swiftthistle, Refreshing Spring Water"]),
    ] },
    { title: ["🍖 Nourriture de raid", "🍖 Raid food"], items: [
      one(238637, "Prowler Steak", "Prowler Steak", ["25 de Force, 10 d'Endurance", "25 Strength, 10 Stamina"]),
      one(238638, "Filet o' Flank", "Filet o' Flank", ["25 d'Agilité, 10 d'Endurance", "25 Agility, 10 Stamina"]),
      one(238639, "Sunrise Omelette", "Sunrise Omelette", ["10 d'Endurance, 25 aux dégâts des sorts, 55 aux soins", "10 Stamina, 25 spell damage, 55 healing"]),
      one(21023, "Pyro-côtelettes de chimaerok", "Dirge's Kickin' Chimaerok Chops", ["25 d'Endurance", "25 Stamina"]),
    ] },
    { title: ["🎣 Pêche utile aux raids", "🎣 Fishing for raids"], items: [
      one(13422, "Anguille pierre-écaille", "Stonescale Eel", ["Huile de pierre-écaille (Titans, Bouclier de pierre)", "Stonescale Oil (Titans, Stoneshield)"]),
      one(6358, "Bouche-noire huileux", "Oily Blackmouth", ["Huile de bouche-noire (libre action)", "Blackmouth Oil (Free Action)"]),
    ] },
  ];

  const name = ([id, fr, en]) => (id ? `<a href="${WH}${id}" target="_blank" rel="noopener">${L(fr, en)}</a>` : L(fr, en));
  const line = i => `<li><b>${i.n.map(name).join(L(" et ", " and "))}</b>${i.tag ? ` <small>(${t(i.tag)})</small>` : ""}<span>${t(i.d)}</span></li>`;
  // par spé (conso-spec.js, les listes de l'addon) : repliées au départ
  const specLine = i => `<li><b>${t(i.spec)}</b><span>${i.n.map(name).join(" · ")}</span></li>`;
  const SPEC = window.TIER_CONSO_SPEC || [];

  box.innerHTML = `<div class="panel"><h2>${L("Consommables", "Consumables")} <small>${L("les consommables de la phase 1 et leurs composants", "phase 1 consumables and their materials")}</small></h2>
    <div class="chk warn">🏦 <b>${L("À avoir dans la banque de guilde", "To keep in the guild bank")}</b> · ${L("on ajoutera des consommables au fur et à mesure.", "more consumables will be added over time.")}</div>
    ${DATA.map(s => `<details class="maj" open><summary><b>${t(s.title)}</b><span class="maj-tag">${s.items.length}</span></summary>
      <div class="maj-body"><ul class="conso">${s.items.map(line).join("")}</ul></div></details>`).join("")}
    <div class="chk info">${L("Consommables conseillés par spécialisation (flacon, élixirs, nourriture, arme), d'après les guides Wowhead Forever. Mêmes listes que l'addon MasterDungeonsForever, à confirmer en jeu.", "Suggested consumables by specialization (flask, elixirs, food, weapon), from the Wowhead Forever guides. Same lists as the MasterDungeonsForever addon, to be confirmed in game.")}</div>
    ${SPEC.map(s => `<details class="maj"><summary><b>${t(s.title)}</b><span class="maj-tag">${s.items.length}</span></summary>
      <div class="maj-body"><ul class="conso">${s.items.map(specLine).join("")}</ul></div></details>`).join("")}</div>`;
})();
