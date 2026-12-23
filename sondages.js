// Sondages d'intentions de vote, 1er tour — état au 3 décembre 2026
// Chaque sondage : mentions légales (institut, commanditaire, terrain, échantillon, marge) + scores [min,max] par candidat
const POLLS=[
 {id:"ifop",inst:"Ifop-Fiducial",client:"LCI, Le Figaro, Sud Radio",field:"27-30 nov. 2026",pub:"1er déc. 2026",
  sample:"1 694 inscrits sur les listes électorales, issus d'un échantillon de 1 820 personnes représentatif des 18 ans et plus",
  method:"En ligne, méthode des quotas (sexe, âge, profession), stratifié par région et taille de commune",margin:"Environ ±1 à ±2,4 points selon le score (grille Ifop entre 1 500 et 2 000 personnes)",
  hyp:"7 configurations : offre large, 4 candidats de droite et du centre, Philippe + Lisnard, puis un seul candidat (Attal, Philippe, Retailleau ou Lisnard)",
  src:X("Ifop, résultats complets (PDF)","https://www.ifopgroup.com/wp-content/uploads/2026/12/122961-resultats-ensemble.pdf"),
  srcM:X("Présentation Ifop","https://www.ifopgroup.com/article/barometre-de-lelection-presidentielle-vague-8-2/"),
  s:{arthaud:[0.5,1.5],melenchon:[17,21],roussel:[1.5,3.5],tondelier:[2,2.5],glucksmann:[8,17],attal:[3,13],philippe:[8,19],villepin:[2,2],retailleau:[3,13],lisnard:[15,22],"dupont-aignan":[1.5,3.5],lepen:[34,39],zemmour:[2,4.5],polony:[1,1],riner:[1.5,1.5]},
  notes:"Dans l'offre la plus large : Le Pen 34, Mélenchon 17, Lisnard 15, Glucksmann 8, Philippe 8, Attal 3, Retailleau 3. Les scores hauts d'Attal, Philippe, Retailleau et Lisnard correspondent aux hypothèses où chacun est le seul candidat de la droite et du centre."},
 {id:"toluna",inst:"Toluna Harris Interactive",client:"RTL, M6, L'Express",field:"18-19 nov. 2026",pub:"23 nov. 2026",
  sample:"Non précisé dans nos sources (vague précédente : 2 436 personnes)",method:"En ligne, panel Toluna, méthode des quotas",
  margin:"Non précisée dans nos sources",hyp:"Plusieurs configurations (10e vague du baromètre)",
  src:X("Anews / AA","https://anews.com.tr/sport/2026/11/23/marine-le-pen-maintains-strong-lead-in-2027-french-presidential-race-poll"),
  srcM:X("Morandini","https://www.jeanmarcmorandini.com/node/658073"),
  s:{lepen:[30,31],melenchon:[18,19],lisnard:[11,12],philippe:[10,10]},
  notes:"Le Pen recule de 5 points par rapport à la vague précédente (36 %). Philippe : 10 % dans l'hypothèse sans Gabriel Attal."},
 {id:"opinionway",inst:"OpinionWay",client:"CNews",field:"Fin nov. 2026",pub:"26 nov. 2026",
  sample:"912 inscrits sur les listes électorales",method:"En ligne",
  margin:"De ±1,7 à ±3,8 points selon le score",hyp:"Hypothèse principale",
  src:X("Kurs (d'après Le Figaro)","https://kurs.com.ua/en/novost/1490356-u-franciyi-zminilisja-reitingi-pretendentiv-na-post-prezidenta-rezultati-opituvannja"),
  srcM:X("Stéphane Larue","https://stephanelarue.com/david-lisnard-monte-a-12-dans-le-sondage-opinionway-cnews-devant-edouard-philippe/"),
  s:{lepen:[33,33],melenchon:[16,16],lisnard:[12,12],glucksmann:[10,10],philippe:[8,8],attal:[4,4],retailleau:[4,4]},
  notes:"Philippe passe de 12 % à 8 % et Lisnard de 9 % à 12 % en deux semaines."},
 {id:"elabe",inst:"Elabe",client:"BFMTV, La Tribune Dimanche",field:"12-13 nov. 2026",pub:"14 nov. 2026",
  sample:"1 500 personnes",method:"Six configurations de premier tour testées",
  margin:"Non précisée dans nos sources",hyp:"6 configurations (avec ou sans Tondelier, Philippe, Villepin, Lisnard…)",
  src:X("Breizh-info","https://www.breizh-info.com/2026/11/16/265548/sondages-a-5-mois-du-1er-tour-le-duel-le-pen-melenchon-se-dessine/"),
  srcM:X("Toute l'Europe","https://www.touteleurope.eu/?p=330034"),
  s:{lepen:[31,33],melenchon:[17,18.5],glucksmann:[10.5,14],philippe:[9.5,15],lisnard:[8,10.5],riner:[4.5,4.5],retailleau:[4,4],attal:[4,4],zemmour:[3,4.5]},
  low:["arthaud","roussel","tondelier","polony","villepin","dupont-aignan"],
  notes:"Riner testé dans une seule configuration. Arthaud, Roussel, Tondelier, Polony, Villepin et Dupont-Aignan : moins de 4 % chacun."},
 {id:"cluster17",inst:"Cluster17",client:"Politico",field:"9-10 nov. 2026",pub:"Nov. 2026",
  sample:"1 164 personnes",method:"En ligne",margin:"Non précisée dans nos sources",hyp:"Hypothèse principale",
  src:X("i24NEWS","https://www.i24news.tv/fr/actu/france/artc-presidentielle-2027-marine-le-pen-toujours-en-tete-des-sondages-jean-luc-melenchon-progresse"),
  srcM:X("Breizh-info","https://www.breizh-info.com/2026/11/16/265548/sondages-a-5-mois-du-1er-tour-le-duel-le-pen-melenchon-se-dessine/"),
  s:{lepen:[30.5,30.5],melenchon:[20,20],philippe:[13.5,13.5],glucksmann:[11,11],lisnard:[10,10],riner:[2,2]},
  notes:""}
];

// Ancien Ifop (13-16 nov.), conservé pour ses quelques chiffres par âge et profession
const IFOP_NOV={id:"ifop1116",inst:"Ifop-Fiducial",client:"TF1, LCI, Le Figaro, Sud Radio",field:"13-16 nov. 2026",pub:"18 nov. 2026",
  sample:"1 690 inscrits sur les listes électorales, issus d'un échantillon de 1 823 personnes représentatif des 18 ans et plus",
  method:"En ligne, méthode des quotas",margin:"De ±1,1 à ±2,5 points selon le score (grille Ifop pour 1 500 personnes)",
  hyp:"Plusieurs configurations de premier tour ; détail par hypothèse non publié dans nos sources",
  src:X("Sud Radio","https://www.sudradio.fr/sud-radio/presidentielle-2027-le-pen-et-melenchon-qualifies-dans-tous-les-scenarios-la-droite-et-le-centre-disperses"),
  srcM:X("Notice Ifop (Commission des sondages)","https://www.commission-des-sondages.fr/notices/medias/fichiers/add/2194"),
  s:{lepen:[32,36],melenchon:[17,19.5],philippe:[10,15],lisnard:[null,12],attal:[4,9],retailleau:[4,7]},
  notes:"Attal monte à 9 % dans l'hypothèse sans Édouard Philippe. Lisnard : « jusqu'à 12 % » (minimum non publié). Glucksmann : score non communiqué dans l'article."};

// Ipsos bva / Cevipof : seul sondage publiant le tableau complet par âge et par profession
const IPSOS={inst:"Ipsos bva / Cevipof",client:"Le Monde, avec la Fondation Jean Jaurès et l'Institut Montaigne",pub:"15 sept. 2026",
 sample:"13 060 inscrits ; intentions de vote calculées sur 9 445 personnes certaines d'aller voter et ayant exprimé un choix",field:"3-9 sept. 2026, en ligne, méthode des quotas",
 hyp:"Hypothèse avec Glucksmann, Attal et Philippe (David Lisnard et Teddy Riner n'étaient pas testés)",
 src:X("Rapport complet (Institut Montaigne, PDF)","https://institutmontaigne.org/ressources/pdfs/publications/ops-presidentielle-2027-la-radicalite-en-tete.pdf"),
 s:{lepen:[33,35],melenchon:[15.5,17],philippe:[14,14],glucksmann:[11.5,13.5],attal:[6,7],retailleau:[7,10.5],tondelier:[4,5.5],roussel:[2.5,3.5],zemmour:[4,4],"dupont-aignan":[2,2]}};

// Groupes : [clé, libellé, poids approximatif dans l'échantillon (pour estimer la marge), définition]
const AGE_GROUPS=[["a18","18-24 ans",0.10],["a25","25-34 ans",0.15],["a35","35-49 ans",0.24],["a50","50-59 ans",0.17],["a60","60-69 ans",0.16],["a70","70 ans et plus",0.18]];
const JOB_GROUPS=[
 ["indep","Indépendants",0.06,"Agriculteurs, artisans, commerçants et chefs d'entreprise (de 10 salariés ou plus inclus)."],
 ["cadres","Cadres",0.10,"Cadres et professions intellectuelles supérieures : managers, cadres du privé et de la fonction publique, ingénieurs, professions libérales (médecins, avocats…), professeurs. « Manager » n'est pas une catégorie de sondage : un manager est compté ici s'il a le statut cadre."],
 ["pi","Professions intermédiaires",0.15,"Techniciens, agents de maîtrise, contremaîtres, infirmiers, instituteurs, commerciaux et administratifs non cadres. Un chef d'équipe sans statut cadre est ici."],
 ["employes","Employés",0.17,"Employés de bureau, de commerce, des services aux particuliers, agents de la fonction publique (catégorie C), policiers, militaires du rang."],
 ["ouvriers","Ouvriers",0.12,"Ouvriers qualifiés et non qualifiés de l'industrie, du bâtiment, de la logistique, chauffeurs, ouvriers agricoles."],
 ["retraites","Retraités",0.28,"Toutes les personnes retraitées, quelle que soit leur ancienne profession."]];
// Ipsos : candidat -> scores dans l'ordre des groupes (0 = moins de 1 %)
const IPSOS_AGE={arthaud:[0,0,1,0,1,0],melenchon:[42,32,16,8,7,4],roussel:[1,2,2,2,5,3],tondelier:[7,6,6,4,2,1],glucksmann:[4,7,11,13,13,16],attal:[7,5,6,5,6,7],philippe:[9,10,12,13,15,20],retailleau:[6,4,4,5,7,13],"dupont-aignan":[1,1,2,3,2,2],lepen:[21,30,37,43,37,28],zemmour:[2,3,3,4,5,6]};
const IPSOS_JOB={arthaud:[0,0,0,1,0,0],melenchon:[17,20,18,21,13,5],roussel:[2,3,3,1,2,4],tondelier:[5,6,6,5,3,2],glucksmann:[8,15,11,7,6,15],attal:[7,7,6,6,3,6],philippe:[13,19,14,8,5,19],retailleau:[6,6,6,4,3,11],"dupont-aignan":[2,1,2,2,3,2],lepen:[34,19,31,43,58,30],zemmour:[6,4,3,2,4,6]};
const IPSOS_N=9445;
// Chiffres plus récents mais isolés (Ifop 13-16 nov., tranches Ifop)
const RECENT=[["melenchon","a18",41,"18-24 ans"],["lepen","a50",40,"50-64 ans"],["melenchon","cadres",26,"cadres et prof. intellectuelles sup."],["lepen","ouvriers",47,"ouvriers"]];

const POLL_METHOD=[
 ["Comment se fait un sondage d'intentions de vote","Un institut interroge, le plus souvent en ligne, un échantillon de 1 000 à 2 500 personnes inscrites sur les listes électorales. L'échantillon est construit par la méthode des quotas : il reproduit la population française par sexe, âge, profession, région et taille de commune.",X("Notice Ifop","https://www.commission-des-sondages.fr/notices/medias/fichiers/add/2110")],
 ["Le redressement","Les réponses brutes sont ensuite pondérées (« redressées ») pour corriger les écarts, notamment selon le vote passé des personnes interrogées. OpinionWay, par exemple, redresse sur les votes à la présidentielle 2022 et aux législatives 2024, et ne retient que les personnes certaines d'aller voter (note 9 ou 10 sur 10).",X("Notice OpinionWay","https://www.commission-des-sondages.fr/notices/medias/fichiers/add/2257")],
 ["Des « hypothèses » différentes","Les instituts testent plusieurs listes de candidats (avec ou sans Philippe, Attal, Tondelier…). Les scores changent selon la liste : c'est pourquoi l'app affiche des fourchettes plutôt qu'un chiffre unique.",X("Elabe","https://elabe.fr/fichier-pdf/13159-les-francais-et-lelection-presidentielle-2027/")],
 ["La marge d'erreur","Avec 1 000 personnes, la marge d'erreur est d'environ 3 points ; elle augmente quand l'échantillon diminue. Pour un sous-groupe (les 18-24 ans ne sont qu'environ 10 % de l'échantillon), elle peut dépasser 7 points.",X("Vie publique","https://www.vie-publique.fr/questions-reponses/269387-les-sondages-dopinion-foire-aux-questions-faq")],
 ["Une photographie, pas une prédiction","Les instituts eux-mêmes rappellent que les intentions de vote mesurent un rapport de force à un moment donné et ne prédisent pas le résultat du scrutin.",X("Notice Toluna Harris Interactive","https://commission-des-sondages.fr/notices/medias/fichiers/add/2181")],
 ["Le cadre légal","La loi du 19 juillet 1977 encadre la publication des sondages électoraux, sous le contrôle de la Commission des sondages. Toute publication doit mentionner l'institut, le commanditaire, l'échantillon, les dates, la marge d'erreur et le droit de consulter la notice. Aucun sondage ne peut être publié ni commenté la veille et le jour du scrutin : cet onglet est masqué les 10-11 avril et 24-25 avril 2027.",X("Vie publique","https://www.vie-publique.fr/eclairage/23927-sondages-dopinion-une-legislation-recemment-renovee")]
];
