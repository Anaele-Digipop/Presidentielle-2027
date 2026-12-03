// Données de l'app Présidentielle 2027 — état au 3 décembre 2026
const U={
 lcpList:"https://www.lcp.fr/index%2ephp/actualites/presidentielle-2027-la-liste-des-candidats-declares-et-potentiels-444932",
 lcpRet:"https://lcp.fr/actualites/presidentielle-que-proposent-les-candidats-a-l-elysee-sur-les-retraites-441751",
 psGlFisc:"https://www.publicsenat.fr/actualites/politique/fiscalite-ecole-immigration-ce-que-propose-raphael-glucksmann",
 psGl200:"https://www.publicsenat.fr/actualites/politique/presidentielle-2027-raphael-glucksmann-met-200-milliards-sur-la-table-et-invite-le-senat-a-voter-en-faveur-dune-future-republique-ecologique",
 psPh:"https://www.publicsenat.fr/actualites/politique/capitalisation-suppression-de-250-000-postes-de-fonctionnaires-autonomie-des-ecoles-fin-des-35-heures-aides-pour-les-familles-edouard-philippe-presente-son-projet-massif-et",
 lcpMel:"https://lcp.fr/actualites/presidentielle-2027-ce-qui-change-dans-le-nouveau-programme-de-jean-luc-melenchon-444841",
 lcpVil:"https://lcp.fr/actualites/presidentielle-2027-que-retenir-des-258-propositions-du-programme-de-dominique-de",
 ecoLis:"https://lessentieldeleco.fr/9412-david-lisnard-un-programme-de-rupture-pour-la-droite/",
 infoAt:"https://info.fr/plan-attal-100000-postes-fonctionnaires-supprimes-zero-deficit/",
 psEcole:"https://www.publicsenat.fr/actualites/politique/presidentielle-2027-philippe-et-attal-font-de-lecole-un-nouveau-terrain-de-bataille-au-risque-dereinter-le-bilan-macron",
 lcpRiner:"https://lcp.fr/actualites/retraites-salaires-securite-que-propose-teddy-riner-pour-la-presidentielle-444935",
 lcpTonLfi:"https://lcp.fr/actualites/presidentielle-2027-marine-tondelier-annonce-un-accord-avec-lfi-pour-faire-gagner-jean",
 gazEco:"https://www.lagazettefrance.fr/article/2027-les-ecologistes-veulent-instaurer-la-premiere-republique-ecologique-et-citoyenne",
 ajZem:"https://aljazeera.com/news/2026/11/10/french-far-right-author-zemmour-launches-second-presidential-bid",
 lcpRet2:"https://lcp.fr/actualites/retraites-bruno-retailleau-veut-un-age-minimal-de-depart-a-63-ans-et-un-taux-plein-a-65"
};
const L=(u)=>({t:"LCP",u}),P=(u)=>({t:"Public Sénat",u}),E=(u)=>({t:"Europe 1",u});
const W=(n)=>({t:"Wikipédia",u:"https://fr.wikipedia.org/wiki/"+n});
const X=(t,u)=>({t,u});

const THEMES=[["eco","Économie & fiscalité"],["ret","Retraites"],["imm","Immigration"],["secu","Sécurité & justice"],["env","Écologie & énergie"],["inst","Institutions"],["int","Europe & international"],["edu","École & jeunesse"],["soc","Social, logement, numérique"]];

const C=[
/* ---------------- ARTHAUD ---------------- */
{id:"arthaud",name:"Nathalie Arthaud",ini:"NA",party:"Lutte ouvrière",born:"Née le 23 février 1970 à Peyrins (Drôme)",tag:"Déclarée",
 status:"Candidate de Lutte ouvrière, désignée lors du congrès du parti en décembre 2025. Ce serait sa quatrième candidature depuis 2012.",
 statusSrc:X("Slate","https://www.slate.fr/politique/election-presidentielle-2027-liste-candidats-declares-interesses-primaire-gauche-droite-extreme-lfi-rn-lr-ps-macron"),
 prog:{
  int:[["Refuse les appels au « vote utile » à gauche en faveur de Jean-Luc Mélenchon, qu'elle accuse de « désarmer » les travailleurs (premier meeting, 26 septembre 2026).",X("La Gazette France / AFP","https://www.lagazettefrance.fr/article/plus-leon-trotski-que-leon-xiv-premier-meeting-de-campagne-pour-arthaud-et-lo")]]
 },
 bio:[["Professeure d'économie, elle succède en décembre 2008 à Arlette Laguiller comme porte-parole et visage de Lutte ouvrière.",X("La Gazette France / AFP","https://www.lagazettefrance.fr/article/plus-leon-trotski-que-leon-xiv-premier-meeting-de-campagne-pour-arthaud-et-lo")],
  ["Candidate en 2012, 2017 et 2022.",W("Nathalie_Arthaud")],
  ["Tête de liste LO aux européennes de 2019 (0,78 %).",X("Votons 2027","https://votons-2027.fr/candidats/arthaud")]],
 team:[],justice:[],polem:[],
 news:[["26 sept. 2026","Premier meeting de campagne à Paris.",X("La Gazette France / AFP","https://www.lagazettefrance.fr/article/plus-leon-trotski-que-leon-xiv-premier-meeting-de-campagne-pour-arthaud-et-lo")]]},

/* ---------------- ATTAL ---------------- */
{id:"attal",name:"Gabriel Attal",ini:"GA",party:"Renaissance",born:"Né en 1989 à Clamart",tag:"Déclaré",
 status:"Candidat déclaré le 22 mai 2026 depuis l'Aveyron. Propose une « primaire des démocrates » pour éviter un second tour LFI–RN.",
 statusSrc:X("Le Temps","https://www.letemps.ch/monde/en-france-gabriel-attal-propose-d-organiser-une-primaire-des-democrates"),
 prog:{
  eco:[["Plan présenté le 2 juillet 2026 : 100 000 postes de fonctionnaires d'État en moins (hors Éducation, Intérieur, Justice et Armées), effort de 120 à 150 Md€ sur dix ans, zéro déficit en 2037 sans hausse d'impôts.",X("Info.fr","https://info.fr/plan-attal-100000-postes-fonctionnaires-supprimes-zero-deficit/")],
       ["« Année blanche » en 2028 : gel des prestations sociales, sauf pour les petites retraites.",X("Info.fr",U.infoAt)]],
  ret:[["Supprimer l'âge légal et fonder le système sur la durée de cotisation, avec une dose de capitalisation.",L(U.lcpRet)]],
  imm:[["Accueillir moins d'immigrés, donner la priorité à l'immigration de travail et durcir les conditions du regroupement familial.",X("La Gazette France / AFP","https://www.lagazettefrance.fr/article/attal-veut-une-immigration-plus-faible-et-axee-sur-le-travail")]],
  inst:[["Une règle d'or budgétaire inscrite dans la Constitution par référendum, espéré au premier semestre 2027.",X("Info.fr",U.infoAt)]],
  edu:[["Certificat d'études à l'entrée en 6e, année passerelle pour les élèves en difficulté, brevet obligatoire pour entrer en seconde.",P(U.psEcole)],
       ["Enseignants : +200 € nets par mois, jusqu'à +500 € en milieu de carrière ; loi de programmation pilotée par un ministre en poste cinq ans.",P(U.psEcole)]]
 },
 bio:[["Ancien ministre de l'Éducation nationale (2023), puis Premier ministre de janvier à septembre 2024, le plus jeune de la Ve République.",W("Gabriel_Attal")],
  ["Secrétaire général de Renaissance, député des Hauts-de-Seine.",W("Gabriel_Attal")],
  ["En froid avec Emmanuel Macron depuis la dissolution de 2024.",E("https://www.europe1.fr/node/937421")]],
 team:[["Maxime Cordier, Fanny Anor, Franck Riester","Triumvirat qui dirige la campagne (directeur général de Renaissance, ex-préfète, député).",L("https://lcp.fr/index%2ephp/actualites/presidentielle-gabriel-attal-presente-son-equipe-de-campagne-et-promet-de-ne-pas-faire")],
  ["Céline Géraud","Journaliste et ex-judokate, responsable de la communication et du porte-parolat.",L("https://lcp.fr/index%2ephp/actualites/presidentielle-gabriel-attal-presente-son-equipe-de-campagne-et-promet-de-ne-pas-faire")]],
 justice:[],
 polem:[],
 news:[["19 nov. 2026","Reconnaît ne pas avoir « convaincu » les Français « à ce stade » et cherche des « solutions » pour éviter un second tour Le Pen–Mélenchon.",X("La Gazette France / AFP","https://www.lagazettefrance.fr/article/attal-admet-qu-il-n-a-pas-convaincu-a-ce-stade-de-la-campagne")],
  ["10 oct. 2026","Premier meeting régional à Lyon, devant environ 2 000 personnes.",X("Institut Montaigne","https://institutmontaigne.org/expressions/paroles-de-candidats-gabriel-attal-joue-la-jeunesse")],
  ["21 août 2026","De nouveau ciblé par des campagnes de désinformation russes.",L("https://lcp.fr/index%2ephp/motcle/gabriel-attal-574")]]},

/* ---------------- DUPONT-AIGNAN ---------------- */
{id:"dupont-aignan",name:"Nicolas Dupont-Aignan",ini:"NDA",party:"Debout la France",born:"Né le 7 mars 1961 à Paris",tag:"Déclaré",
 status:"Candidature annoncée le 8 mars 2025. Ce serait sa quatrième présidentielle.",
 statusSrc:X("Sud Radio","https://www.sudradio.fr/la-biographie-et-le-cv-de-nicolas-dupont-aignan"),
 prog:{
  int:[["Campagne très critique envers l'Union européenne et l'euro ; veut rassembler un « bloc souverainiste ».",X("Slate","https://www.slate.fr/politique/election-presidentielle-2027-liste-candidats-declares-interesses-primaire-gauche-droite-extreme-lfi-rn-lr-ps-macron")]],
  imm:[["Critique des politiques migratoires, en cherchant à se distinguer du RN.",X("Slate","https://www.slate.fr/politique/election-presidentielle-2027-liste-candidats-declares-interesses-primaire-gauche-droite-extreme-lfi-rn-lr-ps-macron")]]
 },
 bio:[["Fondateur de Debout la France, ancien maire de Yerres et député de l'Essonne.",W("Nicolas_Dupont-Aignan")],
  ["Candidat en 2012 (1,79 %), 2017 et 2022.",P("https://www.publicsenat.fr/actualites/politique/dupont-aignan-le-souverainiste-entre-droite-et-fn-58791")],
  ["A mené avec Florian Philippot la contestation du passe sanitaire pendant la crise du Covid.",X("Sud Radio","https://www.sudradio.fr/la-biographie-et-le-cv-de-nicolas-dupont-aignan")]],
 team:[],justice:[],polem:[],news:[]},

/* ---------------- GLUCKSMANN ---------------- */
{id:"glucksmann",name:"Raphaël Glucksmann",ini:"RG",party:"Place publique, candidat soutenu par le PS",born:"Né le 15 octobre 1979 à Boulogne-Billancourt",tag:"Déclaré",
 status:"Candidat déclaré le 23 août 2026. Vainqueur de la primaire sociale-démocrate (PS et Place publique) dès le premier tour, en octobre 2026.",
 statusSrc:P("https://www.publicsenat.fr/actualites/politique/ce-soir-la-bataille-de-france-commence-apres-sa-victoire-a-la-primaire-de-la-gauche-raphael-glucksmann-assure-que-rien-ne-le-fera-l"),
 prog:{
  eco:[["Augmenter les salaires nets d'environ 15 Md€, financés par une taxe sur le 1 % des plus gros héritages.",P(U.psGlFisc)],
       ["Contribution exceptionnelle de 5 %, une seule année, sur les patrimoines de plus de 100 M€ (50 Md€ attendus), taxe européenne sur les superprofits pétroliers et gaziers.",P(U.psGl200)],
       ["Livret de souveraineté écologique et sociale : fusion du livret A et du LDDS, plafond doublé, taux de 2,5 %.",P(U.psGl200)]],
  ret:[["Abroger la réforme de 2023 sans revenir à 60 ans : départ plus tôt pour les carrières hachées ou pénibles, plus tard pour les personnes en bonne santé.",L(U.lcpRet)]],
  imm:[["Convention citoyenne tirée au sort sur l'immigration, dont les propositions seraient débattues et votées par le Parlement.",P(U.psGlFisc)]],
  secu:[["Veut faire de la sécurité un axe majeur de la gauche. Mesures détaillées à venir.",L("https://lcp.fr/actualites/presidentielle-raphael-glucksmann-devoile-les-premieres-lignes-de-son-possible-programme")]],
  env:[["Plan des « 100 premiers jours » (9 novembre 2026) : 200 Md€ d'investissements engagés dès le début du quinquennat pour sortir des énergies fossiles.",P(U.psGl200)],
       ["Leasing social : 1 million de voitures électriques à 100 €/mois sur cinq ans pour les actifs sous 2 000 € net ; chèque énergie de 500 € pour 6 millions de familles et de 200 € pour 10 millions d'autres.",P(U.psGl200)],
       ["Un million de pompes à chaleur à tarif social, Pass mobilité à 1 €/jour pour les moins de 25 ans.",P(U.psGl200)]],
  inst:[["Inscrire la « République écologique » à l'article 1er de la Constitution et voter une loi de programmation écologique.",P(U.psGl200)]],
  int:[["Pro-européen. A déclaré en février 2026 que les États-Unis de Donald Trump ne sont pas un allié de la France.",X("Reuters","https://www.internazionale.it/ultime-notizie-reuters/2026/02/24/trump-s-us-is-not-an-ally-of-france-says-french-presidential-hopeful")]],
  edu:[["Plan de 5 ans pour l'école publique (salaires des enseignants, classes moins chargées en primaire, rénovation) et service civique obligatoire de 10 mois.",P(U.psGlFisc)]]
 },
 bio:[["Essayiste et réalisateur de documentaires, fils du philosophe André Glucksmann.",X("Sud Radio","https://www.sudradio.fr/sud-radio/presidentielle-2027-raphael-glucksmann-un-candidat-aux-mille-parcours")],
  ["Conseiller du président géorgien Mikheïl Saakachvili au début des années 2010.",W("Raphaël_Glucksmann")],
  ["Cofondateur de Place publique en 2018, député européen depuis 2019.",W("Raphaël_Glucksmann")],
  ["Tête de liste PS–Place publique aux européennes de 2024 : 13,8 %, troisième derrière Jordan Bardella et Valérie Hayer.",X("Sud Radio","https://www.sudradio.fr/sud-radio/presidentielle-2027-raphael-glucksmann-un-candidat-aux-mille-parcours")]],
 team:[["Yannick Jadot","Sénateur, a présenté à ses côtés le plan des 100 premiers jours.",P(U.psGl200)],
  ["Olivier Faure","Premier secrétaire du PS, battu à la primaire (14 %).",P("https://www.publicsenat.fr/actualites/politique/ce-soir-la-bataille-de-france-commence-apres-sa-victoire-a-la-primaire-de-la-gauche-raphael-glucksmann-assure-que-rien-ne-le-fera-l")],
  ["Boris Vallaud","Président du groupe socialiste à l'Assemblée nationale.",E("https://www.europe1.fr/politique/en-direct-marine-le-pen-condamnee-la-campagne-pour-la-presidentielle-de-la-cheffe-de-file-du-rn-commence-des-ce-soir-967578")]],
 justice:[],
 polem:[["Octobre 2026","Pendant la primaire, des propos sur Ségolène Royal (« danse du ventre à Macron ») sont jugés sexistes. Il se dit « désolé » tout en contestant tout sexisme.",L("https://lcp.fr/actualites/danse-du-ventre-a-macron-glucksmann-se-dit-desole-face-a-royal-mais-conteste-tout")],
  ["Mai 2026","Fuite d'une note interne de son équipe décrivant des « personas » d'électeurs. Il la récuse, la qualifiant de note volée sans valeur politique.",X("Sud Radio","https://www.sudradio.fr/la-biographie-et-le-cv-de-raphael-glucksmann")]],
 news:[["20 nov. 2026","Meeting de campagne à Bordeaux.",X("Sud Radio / AFP","https://www.sudradio.fr/societe/presidentielle-ruffin-renonce-le-paysage-se-clarifie-a-gauche")],
  ["9 nov. 2026","Présente avec Yannick Jadot son plan des 100 premiers jours (200 Md€).",P(U.psGl200)],
  ["26 oct. 2026","Se dit victime d'une « campagne de harcèlement » de LFI.",L("https://www.lcp.fr/index%2Ephp/actualites/absence-dans-les-manifestations-raphael-glucksmann-dit-etre-victime-d-une-campagne-de")],
  ["Été 2026","Dénonce une opération de désinformation russe le visant, avec des deepfakes.",X("Sud Radio / AFP","https://www.sudradio.fr/societe/glucksmann-vise-par-une-operation-russe-de-destabilisation-a-huit-mois-de-la-presidentielle")]]},

/* ---------------- LE PEN ---------------- */
{id:"lepen",name:"Marine Le Pen",ini:"MLP",party:"Rassemblement national",born:"Née le 5 août 1968 à Neuilly-sur-Seine",tag:"Déclarée (sous condition judiciaire)",
 status:"Candidate déclarée le 7 juillet 2026, le soir de sa condamnation en appel. Jordan Bardella, président du RN, serait son Premier ministre ; il la remplacerait si elle était empêchée.",
 statusSrc:E("https://www.europe1.fr/node/968340"),
 prog:{
  eco:[["140 Md€ d'économies nettes d'ici 2032, déficit ramené à 3 % en 2030 et 30 Md€ de baisses d'impôts (présenté le 6 octobre 2026).",X("AFP / Le Petit Journal","https://lepetitjournal.com/fil-afp/140-milliards-deconomies-ce-quil-faut-retenir-de-lintervention-de-marine-le-pen-455533")],
       ["TVA sur l'énergie ramenée de 20 % à 5,5 %.",X("France Budget","https://francebudget.fr/scenarios/rn-2027")]],
  ret:[["Âge légal ramené à 62 ans, voire 60 ans pour ceux qui ont commencé avant 20 ans, avec 40 à 42 annuités selon les cas.",L(U.lcpRet)],
       ["Un pilier de capitalisation et des règles d'acquisition des droits plus strictes ; abrogation de la réforme de 2023 au 1er janvier 2028.",P("https://www.publicsenat.fr/actualites/politique/presidentielle-2027-que-contient-la-reforme-des-retraites-presentee-par-marine-le-pen")]],
  imm:[["Forte réduction de l'immigration légale, fin du droit du sol, « priorité nationale ». Économies attendues : 15 Md€ la première année, puis 29 Md€ par an.",X("Sud Radio / AFP","https://www.sudradio.fr/societe/presidentielle-en-quete-de-credibilite-budgetaire-le-pen-promet-un-effort-radical-de-140-milliards-net")],
       ["Traiter les demandes d'asile uniquement à l'étranger.",X("Votons 2027","https://votons-2027.fr/candidats/le-pen/programme")]],
  env:[["Sortie du marché européen de l'électricité.",X("Votons 2027","https://votons-2027.fr/candidats/le-pen/programme")]],
  inst:[["Proportionnelle intégrale aux législatives, référendums plus fréquents, et une « règle d'or » budgétaire adoptée par référendum.",L("https://lcp.fr/actualites/budget-comment-fonctionnerait-la-regle-d-or-que-marine-le-pen-veut-faire-adopter-par")]],
  int:[["Réduire de 9 Md€ la contribution française à l'Union européenne.",P("https://www.publicsenat.fr/actualites/politique/140-milliards-deuros-deconomies-dici-2032-leffort-radical-propose-par-marine-le-pen-pour-redresser-les-f")]],
  edu:[["Pour les jeunes : permis de conduire gratuit, exonération d'impôt sur le revenu jusqu'à 30 ans, suppression de la CVEC.",L("https://lcp.fr/actualites/permis-de-conduire-gratuit-exoneration-d-impot-jusqu-a-30-ans-comment-le-rn-veut")]],
  soc:[["Priorité nationale pour le logement étudiant.",L("https://lcp.fr/actualites/permis-de-conduire-gratuit-exoneration-d-impot-jusqu-a-30-ans-comment-le-rn-veut")]]
 },
 bio:[["Avocate de formation. Fille de Jean-Marie Le Pen, elle rejoint le Front national en 1986.",W("Marine_Le_Pen")],
  ["Présidente du FN, devenu RN, de 2011 à 2022.",W("Marine_Le_Pen")],
  ["Candidate en 2012, 2017 et 2022, qualifiée au second tour en 2017 et 2022.",W("Marine_Le_Pen")],
  ["Députée du Pas-de-Calais, présidente du groupe RN à l'Assemblée nationale.",W("Marine_Le_Pen")]],
 team:[["Jordan Bardella","Président du RN, Premier ministre annoncé en cas de victoire ; supervise le programme économique.",E("https://www.europe1.fr/node/968340")],
  ["Jean-Philippe Tanguy","Député, a présenté le programme budgétaire à ses côtés.",P("https://www.publicsenat.fr/actualites/politique/140-milliards-deuros-deconomies-dici-2032-leffort-radical-propose-par-marine-le-pen-pour-redresser-les-f")],
  ["Laurent Jacobelli","Député de Moselle, porte-parole de campagne depuis le 6 juillet 2026.",X("Info.fr","https://info.fr/tag/presidentielle-2027/")],
  ["Éric Ciotti","Allié (UDR), présent lors de la présentation budgétaire.",P("https://www.publicsenat.fr/actualites/politique/140-milliards-deuros-deconomies-dici-2032-leffort-radical-propose-par-marine-le-pen-pour-redresser-les-f")]],
 justice:[["Assistants parlementaires européens du FN","Condamnée en appel le 7 juillet 2026 pour détournement de fonds publics : 3 ans de prison dont 2 avec sursis (1 an ferme sous bracelet électronique), 100 000 € d'amende et 15 mois d'inéligibilité, ce qui lui permet d'être candidate. Elle s'est pourvue en cassation : la condamnation n'est pas définitive et la peine est suspendue.",X("Actu-Juridique","https://www.actu-juridique.fr/professions/situation-judiciaire-de-marine-le-pen-lorsque-les-avis-des-plus-hauts-magistrats-divergent/")],
  ["Calendrier de la Cour de cassation","Audience sur les QPC le 16 décembre 2026 ; une décision sur le pourvoi est annoncée possible « au plus tard début avril 2027 ». Des magistrats divergent sur son éligibilité pendant le pourvoi.",L("https://lcp.fr/actualites/pourvoi-de-marine-le-pen-la-cour-de-cassation-pourrait-etre-en-mesure-de-se-prononcer")],
  ["Diffamation envers la Cimade","Condamnation rendue définitive par la Cour de cassation, pour avoir accusé l'association d'organiser une filière d'immigration clandestine à Mayotte.",X("La Gazette France / AFP","https://www.lagazettefrance.fr/article/marine-le-pen-definitivement-condamnee-pour-diffamation-envers-la-cimade")]],
 polem:[["Juillet 2026","Gabriel Attal l'accuse de « faire pression » sur la Cour de cassation pour retarder sa décision. Son avocat répond que la Cour n'a pas à statuer plus vite que d'habitude.",E("https://www.europe1.fr/node/968340")],
  ["2026","Divergences internes sur les retraites : elle défend un retour vers 62 ans, Jordan Bardella insistait sur la durée de cotisation.",X("France Vote","https://www.france-vote.fr/actualites/programme-rn-2027")]],
 news:[["16 déc. 2026","À venir : audience de la Cour de cassation sur les QPC de son dossier.",X("24matins","https://www.24matins.fr/le-pen-face-a-une-echeance-judiciaire-cle-avant-la-presidentielle-1422589")],
  ["17 nov. 2026","Présente sa réforme des retraites avec Jordan Bardella.",P("https://www.publicsenat.fr/actualites/politique/presidentielle-2027-que-contient-la-reforme-des-retraites-presentee-par-marine-le-pen")],
  ["6 oct. 2026","Présente son programme budgétaire : 140 Md€ d'économies d'ici 2032.",L("https://lcp.fr/actualites/permis-de-conduire-gratuit-exoneration-d-impot-jusqu-a-30-ans-comment-le-rn-veut")]]},

/* ---------------- LISNARD ---------------- */
{id:"lisnard",name:"David Lisnard",ini:"DL",party:"Nouvelle Énergie",born:"Né en 1969 à Limoges",tag:"Déclaré",
 status:"Candidat sous l'étiquette de son mouvement Nouvelle Énergie, après avoir quitté Les Républicains le 31 mars 2026. Campagne lancée le 3 juillet 2026 à Saint-Raphaël.",
 statusSrc:X("L'Essentiel de l'éco",U.ecoLis),
 prog:{
  eco:[["80 Md€ d'économies la première année, puis au moins 200 Md€ par an en fin de quinquennat. Sur 100 € économisés : 60 € pour le salaire net, 20 € pour baisser les impôts de production, 20 € pour la dette ou la modernisation de l'État.",X("L'Essentiel de l'éco",U.ecoLis)],
       ["Baisse des cotisations : gain annoncé d'environ 200 € nets par mois, puis plus de 400 €. Ne plus remplacer les agents partants, en commençant par les fonctions administratives.",X("L'Essentiel de l'éco",U.ecoLis)]],
  ret:[["Pas de nouvel âge légal ; capitalisation collective obligatoire visant un tiers des pensions ; désindexation des pensions supérieures à 2 000 € par mois pendant la transition.",X("L'Essentiel de l'éco",U.ecoLis)]],
  imm:[["Suppression des prestations non contributives pour les étrangers ; AME remplacée par une aide limitée aux urgences vitales.",X("L'Essentiel de l'éco",U.ecoLis)],
       ["Révision de l'article 55 de la Constitution, dérogation aux règles européennes d'asile par référendum, fin de la primauté du droit de l'UE en restant dans l'Union.",X("L'Essentiel de l'éco",U.ecoLis)]],
  secu:[["20 000 places de prison, perpétuité réelle, exécution intégrale des peines, levée de l'excuse de minorité pour les crimes de sang ; parents de mineurs délinquants financièrement responsables.",X("L'Essentiel de l'éco",U.ecoLis)]],
  inst:[["Retour du septennat, article 11 élargi (immigration, école, justice, dépense publique), référendum d'initiative populaire effectif.",X("L'Essentiel de l'éco",U.ecoLis)],
        ["Conseil constitutionnel limité à la lettre de la Constitution ; carte administrative réduite à trois niveaux (État, une cinquantaine de provinces, communes).",X("L'Essentiel de l'éco",U.ecoLis)]],
  edu:[["Fin de la carte scolaire au moins en ville, remise en cause du collège unique, nouveaux enseignants recrutés comme contractuels.",X("L'Essentiel de l'éco",U.ecoLis)]],
  soc:[["Fusion des aides en une allocation sociale unique, plafonnée à un pourcentage du Smic.",X("L'Essentiel de l'éco",U.ecoLis)]]
 },
 bio:[["Maire de Cannes depuis 2014.",X("ÉlyséeScope","https://www.elyseescope.com/candidat/david-lisnard")],
  ["Président de l'Association des maires de France depuis 2021, réélu fin novembre 2026.",X("L'Essentiel de l'éco",U.ecoLis)],
  ["Fondateur de Nouvelle Énergie (2021), qu'il préside.",X("Votons 2027","https://votons-2027.fr/candidats/lisnard")]],
 team:[["Alexandra Martin","Députée des Alpes-Maritimes, secrétaire générale de Nouvelle Énergie.",W("Alexandra_Martin")]],
 justice:[],polem:[],
 news:[["13 déc. 2026","À venir : rassemblement des militants de Nouvelle Énergie à Lyon.",X("L'Essentiel de l'éco",U.ecoLis)],
  ["23-25 nov. 2026","Réélu à la présidence de l'AMF.",X("L'Essentiel de l'éco",U.ecoLis)],
  ["12 nov. 2026","Crédité de 10 à 12 % d'intentions de vote par OpinionWay.",X("L'Essentiel de l'éco",U.ecoLis)],
  ["17 juin 2026","Présente sa réforme institutionnelle à Bayeux.",X("L'Essentiel de l'éco",U.ecoLis)]]},

/* ---------------- MÉLENCHON ---------------- */
{id:"melenchon",name:"Jean-Luc Mélenchon",ini:"JLM",party:"La France insoumise",born:"Né le 19 août 1951 à Tanger (Maroc)",tag:"Déclaré",
 status:"Candidat déclaré le 3 mai 2026 sur TF1, après validation par les élus LFI. Les Écologistes ont annoncé le 30 novembre un accord pour le soutenir, soumis au vote de leurs adhérents du 10 au 13 décembre.",
 statusSrc:L(U.lcpTonLfi),
 prog:{
  eco:[["Smic à 1 700 € net, retour de l'ISF avec volet climatique, impôt sur le revenu à 14 tranches, suppression de la flat tax, héritage plafonné à 12 M€, écart de salaires limité de 1 à 20.",L(U.lcpMel)],
       ["Aides publiques aux entreprises conditionnées ; point d'indice et APL revalorisés de 10 % ; « garantie d'autonomie » au seuil de pauvreté (1 337 €).",L(U.lcpMel)]],
  ret:[["Retour à terme de la retraite à 60 ans à taux plein après 40 annuités ; fin des avantages fiscaux de la capitalisation.",L(U.lcpMel)]],
  imm:[["Selon LCP, pas de mesures spécifiques détaillées, au-delà du cadre général de la « Nouvelle France ».",L(U.lcpMel)]],
  secu:[["Brevet de lutte contre les discriminations obligatoire pour les policiers.",L(U.lcpMel)]],
  env:[["Sortie progressive du nucléaire, –65 % d'émissions d'ici 2033, 100 % d'énergies renouvelables en 2060.",L(U.lcpMel)],
       ["Conscription écologique obligatoire, payée au Smic, pour les moins de 25 ans ; interdiction des vols de nuit entre 23 h et 6 h.",L(U.lcpMel)]],
  inst:[["6e République par référendum (article 11), proportionnelle aux législatives, suppression du 49.3, pétitions de plus de 500 000 signatures débattues à l'Assemblée.",L(U.lcpMel)]],
  int:[["Sortie du commandement intégré de l'Otan puis de l'Otan, refus des 5 % du PIB pour la défense, « désobéissance » aux règles européennes jugées bloquantes.",L(U.lcpMel)],
       ["Ukraine : cessez-le-feu, retrait des troupes russes et négociations de paix.",L(U.lcpMel)]],
  soc:[["IA : interdire les IA qui simulent une relation affective, autorité de contrôle des IA « à haut risque ».",L(U.lcpMel)]]
 },
 bio:[["Professeur, puis élu socialiste : sénateur de l'Essonne, ministre délégué à l'Enseignement professionnel (2000-2002) dans le gouvernement Jospin.",W("Jean-Luc_Mélenchon")],
  ["Quitte le PS en 2008, fonde le Parti de gauche puis La France insoumise en 2016.",W("Jean-Luc_Mélenchon")],
  ["Député européen (2009-2017), puis député des Bouches-du-Rhône (2017-2022).",W("Jean-Luc_Mélenchon")],
  ["Candidat en 2012, 2017 et 2022. Troisième en 2022 avec 21,9 %, à environ 420 000 voix du second tour.",E("https://www.europe1.fr/politique/presidentielle-2027-jean-luc-melenchon-officialise-sa-candidature-930947")]],
 team:[["Manuel Bompard","Coordinateur de LFI, directeur de sa campagne de 2017.",E("https://www.europe1.fr/node/941060")],
  ["Clémence Guetté et Hadrien Clouet","Députés, chargés de la mise à jour du programme « L'Avenir en commun ».",X("Politis","https://www.politis.fr/articles/2026/11/politique-gauche-avec-son-nouveau-programme-lfi-melenchon-veut-plier-le-match-des-idees/")],
  ["Marine Tondelier","Secrétaire nationale des Écologistes, a annoncé un accord pour le soutenir (vote des adhérents écologistes du 10 au 13 décembre).",L(U.lcpTonLfi)]],
 justice:[["Perquisition au siège de LFI (2018)","Condamné en décembre 2019 à 3 mois de prison avec sursis pour les incidents survenus lors de la perquisition. Condamnation définitive.",P("https://www.publicsenat.fr/actualites/non-classe/perquisition-a-lfi-jean-luc-melenchon-condamne-a-trois-mois-de-prison-avec-sursis")],
  ["Comptes de campagne 2017","Instruction close en mai 2026 avec quatre mises en examen, dont le trésorier de LFI et Sophia Chikirou (soupçons de surfacturation). Selon Europe 1, Jean-Luc Mélenchon n'a été ni entendu ni mis en examen.",E("https://www.europe1.fr/node/941060")],
  ["Assistants au Parlement européen","Un rapport de l'Olaf (2021) a relevé des « manquements » dans la gestion de ses assistants. Deux anciens assistants ont été placés sous le statut de témoin assisté.",E("https://www.europe1.fr/node/670455")]],
 polem:[["Février-mars 2026","Accusé d'antisémitisme après un jeu de mots sur le nom d'Epstein, puis sur celui de Raphaël Glucksmann. Il nie ces accusations et s'est excusé d'avoir « déformé par erreur » le nom de son rival.",X("La Libre / AFP","https://www.lalibre.be/dernieres-depeches/2026/03/02/melenchon-compare-a-jean-marie-le-pen-sexcuse-davoir-deforme-par-erreur-le-nom-de-glucksmann-JGXG3MHL5JGQ5NWZRCV3M4LLTY/")],
  ["Décembre 2026","L'accord avec les Écologistes est dénoncé par Yannick Jadot comme une « allégeance » ; LFI parle d'un « projet d'accord historique ».",L(U.lcpTonLfi)]],
 news:[["30 nov. 2026","Les Écologistes annoncent une coalition « gouvernementale, programmatique, législative » avec LFI et des candidatures communes aux législatives (« Union populaire pour la 6ème République »).",L(U.lcpTonLfi)],
  ["6-7 nov. 2026","Publie la 5e édition de « L'Avenir en commun » (1 069 mesures, dont 238 nouvelles) et tient une convention au Bourget.",P("https://www.publicsenat.fr/actualites/politique/presidentielle-2027-avec-la-nouvelle-france-jean-luc-melenchon-fait-de-lecologie-la-cle-de-voute-de-son-programme")],
  ["Début 2027","Chiffrage du programme annoncé.",X("24matins","https://www.24matins.fr/melenchon-devoile-un-programme-massif-sans-chiffrage-a-ce-stade-1423789")]]},

/* ---------------- PHILIPPE ---------------- */
{id:"philippe",name:"Édouard Philippe",ini:"EP",party:"Horizons",born:"Né le 28 novembre 1970 à Rouen",tag:"Déclaré",
 status:"Candidat déclaré le 3 septembre 2024 (entretien au Point). Seul candidat déclaré de son camp à s'opposer à une primaire de la droite et du centre.",
 statusSrc:X("DH / AFP","https://www.dhnet.be/dernieres-depeches/2026/11/04/primaire-a-droite-et-au-centre-retailleau-remet-la-pression-sur-philippe-C25CTRDLU5AMRJLJ2B5SM5QT6Q/"),
 prog:{
  eco:[["Baisse de 50 Md€ des impôts de production, financée par moins d'aides aux entreprises ; « double règle d'or » et déficit à 2-2,5 % ; défiscalisation des heures supplémentaires.",P(U.psPh)],
       ["Retour sur les 35 heures ; 250 000 postes de fonctionnaires en moins sur le quinquennat ; chômage indemnisé 12 mois maximum (sauf seniors) ; 3 jours de carence public et privé ; –30 % d'allocataires du RSA.",P(U.psPh)]],
  ret:[["Départ à 65 ans et 45 ans de cotisation, une dose de capitalisation, puis un pilotage confié aux partenaires sociaux avec une règle d'équilibre.",P(U.psPh)]],
  imm:[["Quotas et immigration choisie pour certains métiers, titres de séjour divisés par deux, moratoire sur le regroupement familial, durcissement de l'asile.",P(U.psPh)]],
  secu:[["Peines planchers, 30 000 places de prison, reconnaissance faciale ciblée et encadrée, vidéoprotection avec IA, interdiction du syndicalisme pour les magistrats.",P(U.psPh)]],
  env:[["8 réacteurs nucléaires supplémentaires (14 au total), suppression du « zéro artificialisation nette ».",P(U.psPh)]],
  inst:[["Volet annoncé pour janvier 2027.",P(U.psPh)]],
  int:[["Renforcer la défense européenne et renouveler le soutien à l'Ukraine ; accuse Marine Le Pen et Jean-Luc Mélenchon de « fascination malsaine » pour Vladimir Poutine.",X("Euronews","https://fr.euronews.com/2026/11/18/immigration-retraites-ukraine-edouard-philippe-devoile-les-grandes-lignes-de-son-programme")]],
  edu:[["Autonomie des établissements (horaires, recrutement, uniforme), évaluations publiées, +20 % de salaire pour les enseignants, classes réduites en maternelle et primaire, retour des écoles normales.",P(U.psPh)],
       ["Universités libres de choisir leur sélection ; fermeture des formations à faible insertion.",P(U.psPh)]],
  soc:[["Allocation familiale de 350 €/mois dès le premier enfant (dégressive), exonération d'impôt les trois premières années de l'enfant pour les classes moyennes, frais de notaire supprimés pour un premier achat avant 35 ans.",P(U.psPh)]]
 },
 bio:[["Énarque, membre du Conseil d'État, issu de la droite (UMP puis LR).",W("Édouard_Philippe")],
  ["Maire du Havre, réélu en mars 2026 ; député de Seine-Maritime de 2012 à 2017.",X("ÉlyséeScope","https://www.elyseescope.com/le-radar/edouard-philippe-programme-presidentielle-2027")],
  ["Premier ministre d'Emmanuel Macron de 2017 à 2020.",W("Édouard_Philippe")],
  ["Fonde Horizons en 2021, avec la présidentielle de 2027 pour objectif affiché.",X("ÉlyséeScope","https://www.elyseescope.com/le-radar/edouard-philippe-programme-presidentielle-2027")]],
 team:[["Gérald Darmanin","Ministre de la Justice, a renoncé à se présenter et officialisé son soutien le 17 août 2026.",X("Les Nouvelles Calédoniennes / AFP","https://www.lnc.nc/print/1431968")],
  ["Nathalie Loiseau","Députée européenne Horizons.",P("https://www.publicsenat.fr/actualites/politique/presidentielle-pourquoi-edouard-philippe-nest-pas-la-pour-beurrer-les-tartines")]],
 justice:[["Cité numérique du Havre (information judiciaire, Paris)","Enquête pour détournement de fonds publics, favoritisme et harcèlement moral, partie d'une lanceuse d'alerte. Entendu le 29 octobre 2026 sous le statut de témoin assisté, moins incriminant qu'une mise en examen. Il conteste toute infraction.",L("https://lcp.fr/actualites/soupcons-de-detournement-de-fonds-publics-edouard-philippe-place-sous-le-statut-de")],
  ["Nouvelle enquête préliminaire (parquet du Havre)","Confirmée le 24 novembre 2026 après un signalement pour détournement de fonds publics à la communauté urbaine du Havre. Distincte de la précédente. Il se dit « pas du tout inquiet ».",X("Euronews","https://fr.euronews.com/2026/11/24/france-edouard-philippe-vise-par-de-nouveaux-soupcons-de-detournement-de-fonds-de-publics")]],
 polem:[["Novembre 2026","Bruno Retailleau et d'autres relancent l'idée d'une primaire de la droite et du centre, à laquelle il reste opposé.",X("DH / AFP","https://www.dhnet.be/dernieres-depeches/2026/11/04/primaire-a-droite-et-au-centre-retailleau-remet-la-pression-sur-philippe-C25CTRDLU5AMRJLJ2B5SM5QT6Q/")]],
 news:[["24 janv. 2027","À venir : grande réunion publique de campagne à Arras.",L("https://www.lcp.fr/index%2Ephp/actualites/presidentielle-2027-edouard-philippe-promet-des-reformes-radicales-pour-relancer-sa")],
  ["18 nov. 2026","Présente le « volume 1 » de son programme (142 propositions). Plan de finances publiques annoncé, volume 2 début 2027.",L("https://www.lcp.fr/index%2Ephp/actualites/presidentielle-2027-edouard-philippe-promet-des-reformes-radicales-pour-relancer-sa")],
  ["5 juil. 2026","Premier grand meeting à l'Adidas Arena de Paris, devant 5 000 personnes.",E("https://www.europe1.fr/node/966771")]]},

/* ---------------- POLONY ---------------- */
{id:"polony",name:"Natacha Polony",ini:"NP",party:"Société civile (mouvement lancé en 2026)",born:"Journaliste et essayiste",tag:"Déclarée",
 status:"Candidature annoncée le 14 octobre 2026 sur France Inter, « pour rassembler les orphelins de la politique ».",
 statusSrc:X("Paris Match Belgique","https://www.parismatch.be/actualites/monde/2026/10/14/france-natacha-polony-annonce-sa-candidature-a-lelection-presidentielle-OUVKQKV6MBFQZCJKLBGST2N4CY/"),
 prog:{
  eco:[["Décréter un « état d'urgence de la production » pour réduire le déficit commercial, avec une priorité aux entreprises françaises dans la commande publique.",X("Le Tribunal du Net","https://www.letribunaldunet.fr/politique/natacha-polony-politique-entre-soi.html")]],
  edu:[["Revoir entièrement la formation des professeurs et augmenter le nombre d'enseignants.",X("Le Tribunal du Net","https://www.letribunaldunet.fr/politique/natacha-polony-politique-entre-soi.html")]]
 },
 bio:[["Ancienne directrice de l'hebdomadaire Marianne ; dirige la revue L'Audace !.",X("Le Tribunal du Net","https://www.letribunaldunet.fr/politique/natacha-polony-politique-entre-soi.html")],
  ["Connue comme chroniqueuse de l'émission « On n'est pas couché » (France 2) entre 2011 et 2014.",X("Le Temps","https://www.letemps.ch/en/world/france/essayist-natacha-polony-runs-for-president-to-propose-a-production-policy-on-french-soil")],
  ["Se réclame du « gaullisme social ».",X("Le Tribunal du Net","https://www.letribunaldunet.fr/politique/natacha-polony-politique-entre-soi.html")]],
 team:[],justice:[],polem:[],
 news:[["14 oct. 2026","Annonce sa candidature sur France Inter.",X("Paris Match Belgique","https://www.parismatch.be/actualites/monde/2026/10/14/france-natacha-polony-annonce-sa-candidature-a-lelection-presidentielle-OUVKQKV6MBFQZCJKLBGST2N4CY/")],
  ["Fin août 2026","Lance un mouvement politique « pour tous les orphelins de la politique ».",X("Le Tribunal du Net","https://www.letribunaldunet.fr/politique/natacha-polony-politique-entre-soi.html")]]},

/* ---------------- RETAILLEAU ---------------- */
{id:"retailleau",name:"Bruno Retailleau",ini:"BR",party:"Les Républicains",born:"Né le 20 novembre 1960 à Cholet",tag:"Déclaré",
 status:"Candidat déclaré le 12 février 2026, puis désigné candidat de LR par les adhérents (73,8 %), sans primaire interne. Plaide pour une primaire de toute la droite et du centre.",
 statusSrc:X("Le Temps","https://www.letemps.ch/monde/france-les-adherents-lr-propulsent-bruno-retailleau-comme-candidat-pour-la-presidentielle"),
 prog:{
  eco:[["197 Md€ d'économies, dont 56 Md€ rendus en baisses d'impôts aux entreprises et aux ménages, en grande partie conditionnées à sa révision constitutionnelle.",P("https://www.publicsenat.fr/actualites/politique/presidentielle-2027-bruno-retailleau-sengage-sur-un-plan-deconomies-de-pres-de-200-milliards-deuros-sil-est-elu")],
       ["Allocations plafonnées à 70 % du Smic, 15 heures d'activité par semaine en contrepartie du RSA.",E("https://www.europe1.fr/node/877862")]],
  ret:[["Âge minimal de départ à 63 ans, taux plein à 65 ans, et une part de capitalisation « pour les jeunes » avec un rendement d'au moins 4 %.",L(U.lcpRet2)]],
  imm:[["Référendum sur l'immigration, extension de l'article 11 de la Constitution aux questions migratoires, primauté du droit national.",P("https://www.publicsenat.fr/actualites/politique/referendum-sur-limmigration-primaute-du-droit-national-le-projet-de-bruno-retailleau-est-il-faisable")]],
  secu:[["Peines planchers plus sévères pour les infractions sexuelles, peines courtes mais fermes pour les mineurs, référendum sur la politique pénale.",X("Votons 2027","https://votons-2027.fr/candidats/retailleau")]],
  inst:[["Un « pacte constitutionnel » présenté au Parlement dès le début du mandat puis soumis à référendum à la rentrée 2027. Dernier mot au référendum ou au Parlement face au Conseil constitutionnel.",P("https://www.publicsenat.fr/actualites/politique/presidentielle-2027-bruno-retailleau-veut-renverser-la-table-avec-une-profonde-reforme-constitutionnelle")]],
  soc:[["Logement : « libérer la construction » et favoriser l'accession à la propriété.",E("https://www.europe1.fr/immobilier/exclu-europe-1-immobilier-bruno-retailleau-veut-renverser-la-table-en-2027-939395")]]
 },
 bio:[["Sénateur de la Vendée, longtemps président du groupe LR au Sénat.",W("Bruno_Retailleau")],
  ["Bras droit de François Fillon lors de la présidentielle de 2017.",P("https://www.publicsenat.fr/actualites/politique/https-www-publicsenat-fr-actualites-politique-je-serai-le-president-de-lordre-de-la-justice-et-de-la-fierte-francaise-bruno-retailleau-se-declare-candidat-a-la-presidentielle-de-2027")],
  ["Ministre de l'Intérieur du 21 septembre 2024 au 12 octobre 2025 (gouvernements Barnier, Bayrou et Lecornu I).",X("Votons 2027","https://votons-2027.fr/candidats/retailleau")],
  ["Président des Républicains depuis mai 2025, élu face à Laurent Wauquiez.",E("https://www.europe1.fr/politique/apres-sa-victoire-a-la-presidence-des-republicains-quel-programme-pour-bruno-retailleau-753030")]],
 team:[["Céline Imart","Députée européenne, l'une des huit porte-parole de sa campagne (septembre 2026).",X("France 3","https://france3-regions.franceinfo.fr/politique/bruno-retailleau")]],
 justice:[],
 polem:[["Avril 2026","Lettre ouverte à Emmanuel Macron, qui avait qualifié de « mabouls » les partisans de la fermeté envers l'Algérie. Il dit avoir été empêché d'agir sur ce dossier.",E("https://www.europe1.fr/node/929705")],
  ["2026","Critique une justice qu'il juge « politisée » et « très syndicale », qu'il veut réformer par référendum.",P("https://www.publicsenat.fr/actualites/politique/affaire-lyhanna-bruno-retailleau-juge-que-gerald-darmanin-a-fait-son-travail-et-met-en-cause-une-forme-de-laxisme-dans-linstitution-judiciaire")]],
 news:[["4 nov. 2026","Relance l'idée d'une primaire pour un candidat unique de la droite et du centre.",X("DH / AFP","https://www.dhnet.be/dernieres-depeches/2026/11/04/primaire-a-droite-et-au-centre-retailleau-remet-la-pression-sur-philippe-C25CTRDLU5AMRJLJ2B5SM5QT6Q/")],
  ["15 oct. 2026","Propose un débat à Édouard Philippe pour « confronter nos projets ».",X("La Gazette France / AFP","https://www.lagazettefrance.fr/tag/presidentielle-2027")],
  ["12 oct. 2026","Présente un plan d'économies de 197 Md€.",L("https://lcp.fr/actualites/face-a-une-france-quasiment-en-faillite-bruno-retailleau-presente-un-plan-d-economies-de")]]},

/* ---------------- RINER ---------------- */
{id:"riner",name:"Teddy Riner",ini:"TR",party:"Société civile (« La France qu'on veut »)",born:"37 ans, Guadeloupéen",tag:"Déclaré",
 status:"Candidature annoncée le 9 novembre 2026 dans Le Parisien et sur les réseaux sociaux. Se dit « ni de droite, ni de gauche ».",
 statusSrc:L("https://lcp.fr/actualites/le-judoka-teddy-riner-annonce-sa-candidature-a-l-election-presidentielle-de-2027-444920"),
 prog:{
  eco:[["Réduire l'écart entre salaire brut et net, alléger les charges des entreprises, sortir du cadre rigide des 35 heures sans les supprimer. Dépenser moins et mieux plutôt que créer des impôts.",L(U.lcpRiner)]],
  ret:[["Juge une réforme « incontournable », veut garder la répartition et n'exclut pas une part de capitalisation.",L(U.lcpRiner)]],
  secu:[["Rétablir l'autorité de l'État et lutter contre l'insécurité dans la rue.",L(U.lcpRiner)]],
  soc:[["Défend le vivre-ensemble ; a soutenu en 2024 le mouvement contre la vie chère dans les Outre-mer.",L(U.lcpRiner)]]
 },
 bio:[["Quintuple champion olympique de judo.",X("Brut / AFP","https://brut.media/fr/articles/france/politique/presidentielle-teddy-riner-annonce-sa-candidature")],
  ["N'exclut pas de participer aux JO de Los Angeles 2028 même s'il était élu, « si la fonction le permet ».",L("https://lcp.fr/index%2ephp/actualites/le-judoka-teddy-riner-annonce-sa-candidature-a-l-election-presidentielle-de-2027-444920")],
  ["Avait exprimé en septembre 2026 son « angoisse » face à la montée de l'extrême droite.",X("Le Temps","https://www.letemps.ch/en/world/judoka-teddy-riner-icon-of-french-sport-enters-the-race-for-the-elysee")]],
 team:[],justice:[],polem:[],
 news:[["9 nov. 2026","Annonce sa candidature et met en ligne son site « La France qu'on veut ».",X("Mediaterranee","https://www.mediaterranee.com/0912026-presidentielle-2027-teddy-riner-candidat-pour-relever-la-france.html")]]},

/* ---------------- ROUSSEL ---------------- */
{id:"roussel",name:"Fabien Roussel",ini:"FR",party:"Parti communiste français",born:"Né en 1969",tag:"Déclaré",
 status:"Candidature validée par les adhérents du PCF et officialisée le 6 septembre 2026. Assume une ligne d'autonomie vis-à-vis de LFI.",
 statusSrc:L("https://lcp.fr/actualites/fabien-roussel-officiellement-candidat-du-pcf-a-l-election-presidentielle-de-2027-441389"),
 prog:{
  eco:[["Programme 2027 pas encore publié. En 2022, il proposait la hausse des salaires et du Smic, la semaine de 32 heures, la retraite à 60 ans et un impôt sur le revenu à 15 tranches.",P("https://www.publicsenat.fr/actualites/politique/presidentielle-fabien-roussel-presente-180-propositions-pour-une-france-des-jours")]],
  env:[["Défend le nucléaire dans le mix énergétique, une « différence majeure » avec le reste de la gauche (position de sa campagne 2022).",P("https://www.publicsenat.fr/article/politique/presidentielle-fabien-roussel-presente-180-propositions-pour-une-france-des-jours")]]
 },
 bio:[["Secrétaire national du PCF depuis 2018.",W("Fabien_Roussel")],
  ["Candidat en 2022 : 2,28 %, un peu plus de 800 000 voix. LFI lui reproche d'avoir contribué à priver Jean-Luc Mélenchon du second tour.",L("https://lcp.fr/actualites/fabien-roussel-officiellement-candidat-du-pcf-a-l-election-presidentielle-de-2027-441389")]],
 team:[],justice:[],polem:[],
 news:[["11 sept. 2026","Lance sa campagne à la Fête de l'Humanité.",L("https://lcp.fr/actualites/presidentielle-a-la-fete-de-l-huma-fabien-roussel-au-defi-de-prouver-l-utilite-d-une")]]},

/* ---------------- TONDELIER ---------------- */
{id:"tondelier",name:"Marine Tondelier",ini:"MT",party:"Les Écologistes",born:"Secrétaire nationale des Écologistes",tag:"En suspens (vote 10-13 déc.)",
 status:"Candidate depuis octobre 2025. Le 30 novembre 2026, elle a annoncé un accord avec LFI pour soutenir Jean-Luc Mélenchon. Les adhérents écologistes tranchent du 10 au 13 décembre.",
 statusSrc:L(U.lcpTonLfi),
 prog:{
  eco:[["Impôt de solidarité sur la fortune « climatique » et TVA verte (programme dévoilé le 13 juillet 2026).",X("La Gazette France / AFP",U.gazEco)]],
  env:[["Billets d'avion plus chers, train moins cher.",X("La Gazette France / AFP",U.gazEco)]],
  inst:[["Une « Première République écologique et citoyenne » : fin du présidentialisme, justice plus indépendante.",X("La Gazette France / AFP",U.gazEco)]],
  int:[["Haut conseil militaire intégré rattaché au Conseil européen ; ligne fédéraliste européenne.",X("La Gazette France / AFP",U.gazEco)]]
 },
 bio:[["Secrétaire nationale des Écologistes depuis 2022, reconduite en avril 2025 avec 73 %.",X("Universalis","https://www.universalis.fr/encyclopedie/france-l-annee-politique-2025/3-la-vie-des-partis-politiques/")],
  ["Désignée en décembre 2025 (86 %) pour représenter son parti à une primaire de la gauche, qui n'a finalement pas eu lieu.",X("Reporterre","https://reporterre.net/Presidentielle-2027-Marine-Tondelier-representera-Les-Ecologistes-a-la-primaire-de-la-gauche")]],
 team:[],justice:[],
 polem:[["Décembre 2026","Yannick Jadot et Jérémie Iordanoff dénoncent une « allégeance » à Mélenchon ; Delphine Batho y voit une « longue dérive » et appelle les électeurs écologistes à la soutenir.",L(U.lcpTonLfi)]],
 news:[["10-13 déc. 2026","À venir : vote des adhérents écologistes sur l'accord avec LFI.",L(U.lcpTonLfi)],
  ["30 nov. 2026","Annonce l'accord avec LFI sur France 2.",L(U.lcpTonLfi)],
  ["Sept. 2026","Annonce la naissance de son fils, en pleine campagne.",X("Paris Match Belgique","https://www.parismatch.be/actualites/monde/2026/09/23/presidentielle-francaise-la-candidate-des-ecologistes-marine-tondelier-annonce-avoir-accouche-dun-garcon-LWTVYJU77ZFOVGWA7GAN2DW72U/")]]},

/* ---------------- VILLEPIN ---------------- */
{id:"villepin",name:"Dominique de Villepin",ini:"DV",party:"La France humaniste",born:"73 ans, ancien Premier ministre",tag:"Déclaré",
 status:"Candidat déclaré le 20 novembre 2026 à la Maison de l'Amérique latine, à Paris, avec un programme de 258 propositions. Écarte la primaire de la droite et du centre.",
 statusSrc:L("https://lcp.fr/index%2Ephp/actualites/presidentielle-2027-dominique-de-villepin-officiellement-candidat-a-l-elysee-445372"),
 prog:{
  eco:[["Première mesure : une loi organique fixant une trajectoire de réduction des déficits, pour repasser sous 3 % en 2031 ; ouvrir les « boîtes noires » des niches fiscales.",L(U.lcpVil)],
       ["Successions en ligne directe exonérées jusqu'à 1 M€ ; facture d'électricité réduite de 15 %.",X("Mediaterranee","https://www.mediaterranee.com/2272026-salaires-carburant-retraites-les-propositions-de-villepin.html")]],
  ret:[["Pas de réforme imposée : commission d'experts et de citoyens, conférence sociale, convention citoyenne, puis débat parlementaire jusqu'en avril 2028 et référendum.",L(U.lcpVil)]],
  imm:[["Un « livre blanc de l'immigration » aboutissant à une loi de programmation pluriannuelle.",L(U.lcpVil)]],
  inst:[["Référendums réguliers, droit de vote à 16 ans, vote obligatoire sans sanction avec reconnaissance du vote blanc, autonomie fiscale des collectivités.",L(U.lcpVil)]],
  soc:[["Plan pour les 11 millions d'aidants, loi-cadre contre la pauvreté, renforcement de l'aide sociale à l'enfance, accessibilité de tous les bâtiments publics d'ici 2035.",L(U.lcpVil)],
       ["Commission des sages contre l'antisémitisme, le racisme et l'islamophobie ; audit des lignes éditoriales de l'audiovisuel public.",L(U.lcpVil)]]
 },
 bio:[["Diplomate, secrétaire général de l'Élysée sous Jacques Chirac, puis ministre des Affaires étrangères, de l'Intérieur et Premier ministre (2005-2007).",W("Dominique_de_Villepin")],
  ["Connu à l'étranger pour son discours à l'ONU en 2003 contre la guerre en Irak.",X("Noovo / AP","https://www.noovo.info/nouvelles/international/article/election-presidentielle-en-france-lex-premier-ministre-dominique-de-villepin-annonce-sa-candidature/")],
  ["Avait envisagé de se présenter en 2012, sans réunir les parrainages.",X("Bénin Web TV","https://beninwebtv.bj/france-presidentielle-2027-dominique-de-villepin-candidature-20-novembre/")],
  ["Fonde La France humaniste en juin 2025 (devise : « justice sociale et ordre républicain »).",X("Afrique sur 7","https://www.afrique-sur7.fr/la-france-humaniste-parti-villepin-programme")]],
 team:[],justice:[],
 polem:[["Novembre 2026","Qualifie le RN et LFI de « deux ennemis complémentaires », tout en précisant ne pas les mettre « sur la même ligne ».",L("https://lcp.fr/index%2Ephp/actualites/presidentielle-2027-dominique-de-villepin-officiellement-candidat-a-l-elysee-445372")]],
 news:[["20 nov. 2026","Déclare sa candidature et publie 258 propositions.",L(U.lcpVil)],
  ["Oct. 2026","45 % de bonnes opinions dans le baromètre Ifop-Fiducial, mais environ 1,5 % d'intentions de vote.",X("L'Essentiel de l'éco","https://lessentieldeleco.fr/9698-dominique-de-villepin-nouveau-candidat-du-en-meme-temps/")]]},

/* ---------------- ZEMMOUR ---------------- */
{id:"zemmour",name:"Éric Zemmour",ini:"EZ",party:"Reconquête",born:"Né le 31 août 1958 à Montreuil",tag:"Déclaré",
 status:"Candidature confirmée le 17 septembre 2026 sur BFMTV, puis officialisée sur TF1 en novembre. A annoncé que 2027 serait sa « dernière campagne ».",
 statusSrc:P("https://www.publicsenat.fr/actualites/politique/eric-zemmour-officialise-sa-candidature-a-la-presidentielle-2027"),
 prog:{
  imm:[["Expulser les étrangers condamnés et incarcérés, ainsi que les étrangers sans emploi depuis plus de six mois, même en situation régulière ; réduire de deux millions le nombre d'immigrés.",X("Al Jazeera",U.ajZem)]],
  env:[["Relance du nucléaire : six EPR d'ici 2035 et quatorze d'ici 2045 ; investissements massifs dans l'IA.",X("Techniques de l'ingénieur / AFP","https://www.techniques-ingenieur.fr/actualite/breves-afp/eric-zemmour-prepare-sa-candidature-et-appelle-a-un-vote-du-sursaut-163638/")]],
  eco:[["Promet une forte réduction des dépenses publiques et des baisses d'impôts (détail chiffré à venir).",X("i24NEWS","https://www.i24news.tv/fr/actu/france/artc-eric-zemmour-officialise-sa-candidature-a-l-election-presidentielle-2027")]]
 },
 bio:[["Journaliste, essayiste et chroniqueur ; fonde Reconquête en 2021.",X("Votons 2027","https://votons-2027.fr/candidats/zemmour")],
  ["Candidat en 2022 : quatrième du premier tour (7 %).",W("Éric_Zemmour")]],
 team:[["Sarah Knafo","Eurodéputée et vice-présidente de Reconquête ; il la présente comme sa possible successeure en 2032.",X("La Gazette France / AFP","https://www.lagazettefrance.fr/article/presidentielle-c-est-ma-derniere-campagne-annonce-zemmour")]],
 justice:[["Propos sur Pétain (2019)","Condamnation définitive pour contestation de crime contre l'humanité : la Cour de cassation a rejeté son pourvoi le 24 novembre 2026 (10 000 € d'amende).",X("i24NEWS","https://www.i24news.tv/fr/actu/france/artc-affaire-petain-la-condamnation-definitive-d-eric-zemmour")],
  ["Propos sur les mineurs isolés (2020)","Condamnation définitive pour complicité d'injure publique et provocation à la haine (pourvoi rejeté le 2 décembre 2025), ainsi que pour diffamation envers l'avocat Patrick Klugman.",X("Le Club des juristes","https://www.leclubdesjuristes.com/?p=13229")],
  ["Convention de la droite (2019)","Condamnation définitive à 15 000 € d'amende pour provocation à la haine raciale et injures racistes (pourvoi rejeté en septembre 2025).",X("La Libre","https://www.lalibre.be/international/europe/2025/09/17/zemmour-definitivement-condamne-pour-racisme-les-lois-nadmettent-pas-que-la-haine-puisse-servir-de-fondement-a-notre-societe-2UQ2WKE7W5HYXJ3SKA2BHBG4YQ/")],
  ["Condamnations plus anciennes","Provocation à la haine raciale (2011) et provocation à la haine religieuse (définitive en 2019).",X("Ozap","https://www.ozap.com/actu/eric-zemmour-definitivement-condamne-a-3-000-euros-d-amende-pour-provocation-a-la-haine-religieuse/583655")]],
 polem:[],
 news:[["21 nov. 2026","Meeting au Zénith de Toulon avec Sarah Knafo.",X("La Gazette France / AFP","https://www.lagazettefrance.fr/article/presidentielle-c-est-ma-derniere-campagne-annonce-zemmour")],
  ["Nov. 2026","Officialise sa candidature sur TF1, après les manifestations violentes d'octobre.",X("Al Jazeera",U.ajZem)]]}
];

const OTHERS=[
 ["Florian Philippot","Les Patriotes","Ancien vice-président du FN, déclaré le 9 mai 2026 sur France 2.",X("Info.fr","https://info.fr/philippot-candidat-presidentielle-2027-parrainages-villiers/")],
 ["François Asselineau","Union populaire républicaine","Candidat en 2017, empêché en 2022 faute de parrainages ; défend le Frexit et la sortie de l'Otan.",X("Slate","https://www.slate.fr/politique/election-presidentielle-2027-liste-candidats-declares-interesses-primaire-gauche-droite-extreme-lfi-rn-lr-ps-macron")],
 ["Jean Lassalle","Résistons","Candidat déclaré selon le décompte de LCP.",L(U.lcpList)],
 ["Anasse Kazib","Révolution permanente","Candidat déclaré selon le décompte de LCP.",L(U.lcpList)],
 ["Selma Labib","NPA-Révolutionnaires","Candidate déclarée selon le décompte de LCP.",L(U.lcpList)],
 ["Mira Markovic","Parti animaliste","Candidate déclarée selon le décompte de LCP.",L(U.lcpList)],
 ["Francis Lalanne","France Libre","Candidat déclaré selon le décompte de LCP.",L(U.lcpList)],
 ["Delphine Batho","Génération écologie","Candidate ; appelle les électeurs écologistes à la soutenir après l'accord Tondelier–LFI.",L(U.lcpTonLfi)],
 ["Karim Bouamrane, Gilles Platret, Olivier Becht","PS / ex-LR / Ensemble","Ambitions exprimées, non confirmées.",L(U.lcpList)],
 ["Clara Egger, Juan Branco, Antoine Mikolajczak…","Divers","Une dizaine d'autres candidatures annoncées, moins médiatisées.",L(U.lcpList)]
];
const MAYBE=[
 ["Xavier Bertrand","Président LR des Hauts-de-France, doit se prononcer d'ici la fin de l'année.",L(U.lcpList)],
 ["François Hollande","Ancien président, attend l'évolution de la candidature Glucksmann et prévoit de décider en janvier.",L(U.lcpList)],
 ["Bruno Le Maire","A présenté 50 propositions le 12 novembre.",L(U.lcpList)],
 ["Élisabeth Borne","Dit avoir « des idées à porter au débat ».",L(U.lcpList)],
 ["Thierry Breton","« Je ne ferme pas la porte. »",L(U.lcpList)],
 ["Christine Lagarde, Matthieu Pigasse","Évoqués, sans décision.",L(U.lcpList)],
 ["Bernard Cazeneuve","A dit au printemps 2026 vouloir être candidat (mouvement La Convention) ; absent de la liste des déclarés de LCP au 1er décembre.",L("https://lcp.fr/index%2Ephp/actualites/presidentielle-2027-l-objectif-de-bernard-cazeneuve-est-de-devenir-president-de-la")]
];
const OUT=[
 ["François Ruffin","Retire sa candidature le 21 novembre 2026, faute de primaire de toute la gauche, sans soutenir aucun candidat.",L("https://lcp.fr/actualites/francois-ruffin-se-retire-de-la-presidentielle-2027-sans-soutenir-aucun-des-candidats-de")],
 ["Gérald Darmanin","Renonce le 17 août 2026 et soutient Édouard Philippe.",X("Les Nouvelles Calédoniennes / AFP","https://www.lnc.nc/print/1431968")]
];

const AG=[
 ["10-13 déc. 2026","Vote des adhérents écologistes : candidature Tondelier ou accord avec LFI pour soutenir Jean-Luc Mélenchon.",L(U.lcpTonLfi)],
 ["13 déc. 2026","Rassemblement des militants de Nouvelle Énergie (David Lisnard) à Lyon.",X("L'Essentiel de l'éco",U.ecoLis)],
 ["16 déc. 2026","Cour de cassation : audience sur les QPC dans le dossier de Marine Le Pen.",X("24matins","https://www.24matins.fr/le-pen-face-a-une-echeance-judiciaire-cle-avant-la-presidentielle-1422589")],
 ["Fin déc. 2026","Xavier Bertrand doit dire s'il est candidat.",L(U.lcpList)],
 ["Janv. 2027","Décision attendue de François Hollande ; volet institutions et volume 2 du programme d'Édouard Philippe.",L(U.lcpList)],
 ["24 janv. 2027","Réunion publique d'Édouard Philippe à Arras.",L("https://www.lcp.fr/index%2Ephp/actualites/presidentielle-2027-edouard-philippe-promet-des-reformes-radicales-pour-relancer-sa")],
 ["Fin janv. 2027","Un vote interne à la droite et au centre est en négociation, sans Édouard Philippe à ce stade.",X("Le Temps","https://www.letemps.ch/en/world/france/while-his-camp-talks-primaries-edouard-philippe-sticks-to-his-line-and-rolls-out-his-platform")],
 ["12 mars 2027","Date limite des 500 parrainages d'élus et d'inscription sur les listes électorales.",X("info.gouv.fr","https://www.info.gouv.fr/index.php/actualite/tout-ce-qu-il-faut-savoir-sur-l-election-presidentielle")],
 ["Printemps 2027","Le Conseil constitutionnel publie la liste officielle des candidats.",X("info.gouv.fr","https://www.info.gouv.fr/public/index.php/actualite/presidentielle-2027-date-a-retenir-et-informations-cles")],
 ["Début avr. 2027","Décision possible de la Cour de cassation sur le pourvoi de Marine Le Pen.",L("https://lcp.fr/actualites/pourvoi-de-marine-le-pen-la-cour-de-cassation-pourrait-etre-en-mesure-de-se-prononcer")],
 ["18 avr. 2027","Premier tour.",X("service-public.gouv.fr","https://www.service-public.gouv.fr/particuliers/actualites/A15053?lang=fr")],
 ["2 mai 2027","Second tour.",X("service-public.gouv.fr","https://www.service-public.gouv.fr/particuliers/actualites/A15053?lang=fr")]
];
