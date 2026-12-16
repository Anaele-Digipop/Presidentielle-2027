// Comparatifs « Entreprises & emploi » et « IA & formation » — état au 3 décembre 2026
// Niveau : 2 = mesure précise ou chiffrée ; 1 = orientation générale
const S2={
 ifrap:X("Fondation IFRAP","https://www.ifrap.org/comparateurs/presidentielles-2027"),
 psDeb:P("https://www.publicsenat.fr/actualites/politique/dette-retraites-fiscalite-que-retenir-du-premier-debat-des-candidats-a-lelection-presidentielle"),
 gazAt:X("La Gazette France / AFP","https://www.lagazettefrance.fr/article/attal-veut-une-immigration-plus-faible-et-axee-sur-le-travail"),
 acPh:X("Acteurs publics","https://acteurspublics.fr/articles/fonction-publique-edouard-philippe-veut-faire-du-statut-une-exception-plutot-que-la-regle/"),
 fortuneo:X("AFP / Fortuneo","https://bourse.fortuneo.fr/actualites/une-victoire-de-lfi-en-2027-ferait-fuir-le-president-du-medef-1860125"),
 swipe:X("Swipe ton vote","https://swipetonvote.fr/partis/rassemblement-national"),
 votonsLP:X("Votons 2027","https://votons-2027.fr/candidats/le-pen/programme"),
 tdn:X("Le Tribunal du Net","https://www.letribunaldunet.fr/politique/natacha-polony-politique-entre-soi.html"),
 medVil:X("Mediaterranee","https://www.mediaterranee.com/2272026-salaires-carburant-retraites-les-propositions-de-villepin.html"),
 techZem:X("Techniques de l'ingénieur / AFP","https://www.techniques-ingenieur.fr/actualite/breves-afp/eric-zemmour-prepare-sa-candidature-et-appelle-a-un-vote-du-sursaut-163638/"),
 ps2022:P("https://www.publicsenat.fr/actualites/politique/presidentielle-fabien-roussel-presente-180-propositions-pour-une-france-des-jours"),
 s75:X("75 secondes","https://www.75secondes.fr/tech/plan-a-200-milliards-100-000-ingenieurs-la-surenchere-des-candidats-sur-lia"),
 plat:X("Plateya","https://plateya.fr/blog/detail/presidentielle-2027-que-proposent-les-candidats-sur-lia"),
 actuia:X("ActuIA","https://www.actuia.com/acteur/gabriel-attal/"),
 nextRet:X("Next","https://next.ink/247354/pour-bruno-retailleau-lia-nattend-pas-notre-consentement/"),
 nextDeb:X("Next","https://next.ink/258927/presidentielle-2027-un-debat-sur-lia-entre-souverainete-et-clivages-rejoues/"),
 andrh:X("Culture RH","https://culture-rh.com/?p=253331"),
 armateurs:X("AFP / Bourse Direct","https://www.boursedirect.fr/fr/actualites/categorie/economie/transport-maritime-et-souverainete-les-armateurs-alertent-les-candidats-a-la-presidentielle-afp-7c0a3ee9ee0117f6207a1cc5668d1eba11aa7039"),
 assises:X("AFP / L'Info durable","https://www.linfodurable.fr/la-guerre-bouleverse-leconomie-de-la-mer-59840")
};

const BIZ_CRIT=[["travail","Coût du travail & salaires","Coût travail"],["temps","Temps de travail & chômage","Temps/chômage"],["fisc","Fiscalité des entreprises & État","Fiscalité"],["immt","Immigration de travail","Immig. travail"],["energ","Énergie & industrie","Énergie"]];
const IA_CRIT=[["form","Formation des actifs & reconversion","Formation"],["ecole","École & enseignement supérieur","École/sup"],["invest","Investissement & puissance de calcul","Invest."],["etat","IA dans l'État","État"],["regul","Régulation & souveraineté","Régulation"]];

const BIZ={
 attal:{travail:[[1,"Baisser les charges sur le travail grâce à des économies, notamment sur l'assurance chômage.",S2.ifrap]],
  temps:[[1,"Économies sur l'assurance chômage, l'assurance maladie et les arrêts maladie ; veut « changer profondément » le système social.",S2.psDeb]],
  fisc:[[2,"Poursuite de l'allègement de la fiscalité des sociétés ; zéro déficit en 2037 sans hausse d'impôts ; 100 000 postes de fonctionnaires d'État en moins.",X("Info.fr",U.infoAt)]],
  immt:[[2,"Moins d'immigration au total mais priorité à l'immigration de travail ; regroupement familial durci.",S2.gazAt]]},
 philippe:{travail:[[2,"Heures supplémentaires défiscalisées ; trois jours de carence dans le public comme dans le privé.",P(U.psPh)]],
  temps:[[2,"Retour sur les 35 heures ; chômage indemnisé 12 mois maximum (sauf seniors) ; –30 % d'allocataires du RSA.",P(U.psPh)],[2,"Une trentaine d'agences et opérateurs à fusionner, supprimer ou privatiser, dont France Travail.",S2.acPh]],
  fisc:[[2,"–50 Md€ d'impôts de production, financés par –50 Md€ d'aides aux entreprises ; « double règle d'or ».",P(U.psPh)]],
  immt:[[2,"Quotas et immigration choisie pour certains métiers (restauration, hôpitaux, agriculture) ; titres de séjour divisés par deux.",P(U.psPh)]],
  energ:[[2,"Huit réacteurs nucléaires supplémentaires (14 au total) ; suppression du « zéro artificialisation nette ».",P(U.psPh)]]},
 retailleau:{travail:[[2,"Allocations plafonnées à 70 % du Smic ; 15 heures d'activité par semaine en contrepartie du RSA.",E("https://www.europe1.fr/node/877862")]],
  fisc:[[2,"56 Md€ de baisses d'impôts pour entreprises et ménages, sur 197 Md€ d'économies largement conditionnées à une révision constitutionnelle.",P("https://www.publicsenat.fr/actualites/politique/presidentielle-2027-bruno-retailleau-sengage-sur-un-plan-deconomies-de-pres-de-200-milliards-deuros-sil-est-elu")],[2,"Supprimer des agences de l'État ou leur imposer de justifier leur existence tous les trois ans ; 250 000 à 300 000 fonctionnaires en moins.",S2.psDeb]]},
 lepen:{fisc:[[2,"Baisse des impôts de production dans son plan budgétaire, saluée par le président du Medef ; 30 Md€ de baisses d'impôts au total.",S2.fortuneo]],
  immt:[[2,"« Priorité nationale » pour l'emploi ; forte réduction de l'immigration légale.",S2.swipe]],
  energ:[[2,"TVA sur l'énergie ramenée à 5,5 % ; sortie du marché européen de l'électricité.",S2.votonsLP]]},
 melenchon:{travail:[[2,"Smic à 1 700 € net ; cotisation sociale élargie aux revenus du capital ; écart de salaires limité de 1 à 20 dans les entreprises.",L(U.lcpMel)]],
  fisc:[[2,"Aides publiques aux entreprises conditionnées à des contreparties écologiques et sociales ; pôle public bancaire pour le « crédit facile ».",L(U.lcpMel)]],
  energ:[[2,"Sortie progressive du nucléaire, 100 % d'énergies renouvelables en 2060, planification écologique.",L(U.lcpMel)]]},
 glucksmann:{travail:[[2,"+15 Md€ sur les salaires nets, financés par une taxe sur le 1 % des plus gros héritages.",P(U.psGlFisc)]],
  fisc:[[1,"Réindustrialiser et protéger les producteurs de la « concurrence déloyale » ; taxe européenne sur les superprofits pétroliers et gaziers.",S2.psDeb]],
  immt:[[1,"Convention citoyenne tirée au sort sur l'immigration.",P(U.psGlFisc)]],
  energ:[[2,"200 Md€ pour sortir des énergies fossiles ; moratoire sur les hausses de taxes sur l'électricité.",P(U.psGl200)]]},
 lisnard:{travail:[[2,"Baisse des cotisations patronales et salariales : environ +200 € nets par mois, puis plus de 400 € ; 60 % des économies reversées au salaire net.",X("L'Essentiel de l'éco",U.ecoLis)]],
  fisc:[[2,"20 % des économies affectés à la baisse des impôts de production (environ 40 Md€) ; revue des 1 153 organismes publics nationaux.",X("L'Essentiel de l'éco",U.ecoLis)]]},
 riner:{travail:[[1,"Réduire l'écart entre salaire brut et net ; alléger les charges et taxes des entreprises.",L(U.lcpRiner)]],
  temps:[[1,"Assouplir les 35 heures sans les supprimer, pour permettre de travailler plus.",L(U.lcpRiner)]]},
 polony:{fisc:[[2,"« État d'urgence de la production » ; priorité aux entreprises françaises dans la commande publique.",S2.tdn]]},
 villepin:{fisc:[[2,"Déficit sous 3 % en 2031 par loi organique ; ouvrir les « boîtes noires » des niches fiscales ; successions en ligne directe exonérées jusqu'à 1 M€.",L(U.lcpVil)]],
  energ:[[2,"Facture d'électricité réduite de 15 %.",S2.medVil]]},
 zemmour:{immt:[[2,"Expulser les étrangers sans emploi depuis plus de six mois, même en situation régulière.",X("Al Jazeera",U.ajZem)],[1,"Présente l'IA et la robotique comme une alternative à l'immigration de travail.",S2.techZem]],
  energ:[[2,"Six EPR d'ici 2035, quatorze d'ici 2045.",S2.techZem]]},
 tondelier:{fisc:[[2,"ISF climatique et TVA verte.",X("La Gazette France / AFP",U.gazEco)]],
  energ:[[1,"Billets d'avion plus chers, train moins cher.",X("La Gazette France / AFP",U.gazEco)]]},
 roussel:{travail:[[2,"Smic à 2 200 € brut par mois et salaires indexés sur l'inflation.",X("Site de campagne, « En 20 mesures »",U.rousSite)]],
  energ:[[1,"Défend le nucléaire (position de sa campagne 2022).",S2.ps2022]]}
};

const IA={
 attal:{form:[[2,"Former 20 millions de salariés à l'IA d'ici 2030 (« plan de formation massive », franceinfo, 18 juin 2026).",S2.actuia],[2,"Un autre décompte de ses annonces évoque 10 millions de salariés formés aux outils numériques en trois ans.",S2.s75]],
  ecole:[[1,"Diffuser l'IA à l'école.",S2.plat]],
  invest:[[2,"Plan « France 2040 » : 200 Md€ sur dix ans pour l'IA et l'innovation, moitié État, moitié entreprises.",S2.s75]],
  etat:[[1,"Automatiser des tâches administratives et aider les juridictions à étudier les dossiers.",S2.plat]]},
 philippe:{form:[[2,"Droit à la reconversion pour les métiers les plus menacés par l'automatisation.",S2.s75]],
  ecole:[[2,"Passer de 40 000 à 100 000 ingénieurs formés par an.",S2.s75],[2,"Soutien scolaire universel combinant un assistant IA personnalisé et d'anciens professeurs ou étudiants volontaires.",S2.plat]],
  invest:[[2,"Doubler la puissance de calcul française et européenne en cinq ans.",S2.s75]],
  etat:[[2,"Ne pas remplacer un départ sur trois dans les fonctions de bureau grâce aux gains de productivité de l'IA ; vidéoprotection avec IA.",P(U.psPh)]]},
 retailleau:{invest:[[2,"Environ 23 Md€ de dépenses publiques pour l'IA sur le quinquennat, dont 1 Md€ pour l'assistant « Marianne » (document de 56 pages, juillet 2026).",S2.nextRet]],
  etat:[[2,"Ministère de plein exercice consacré à l'IA.",S2.s75],[2,"Assistant administratif unique « Marianne » ; 125 000 départs non remplacés et 125 000 agents redéployés vers le soin, l'enquête et l'accompagnement.",S2.nextRet]],
  regul:[[2,"Régime expérimental de trois ans dérogeant au RGPD et à l'AI Act pour les projets stratégiques ; aucune règle nationale au-delà des textes européens.",S2.nextRet]]},
 melenchon:{form:[[1,"Partager les gains de productivité liés à l'IA (heures économisées), sans chiffrage.",S2.plat]],
  invest:[[2,"Pôle public du numérique et de l'IA, calcul haute performance national, modèles ouverts et souverains.",S2.plat]],
  regul:[[2,"Mission nationale de maîtrise de l'IA, autorité d'autorisation des IA « à haut risque », interdiction des IA simulant une relation affective.",L(U.lcpMel)]]},
 glucksmann:{invest:[[1,"Sursaut européen dans la recherche et le calcul industriel.",S2.s75]],
  etat:[[1,"L'IA comme outil d'accès aux services publics (santé, éducation, transition écologique).",S2.plat]],
  regul:[[1,"Protéger les droits d'auteur face aux plateformes d'IA générative.",S2.plat]]},
 tondelier:{regul:[[1,"Encadrer les data centers (électricité, eau), protéger les œuvres, transparence des acteurs numériques.",S2.plat]]},
 villepin:{regul:[[1,"Capacités souveraines, écoconception des algorithmes, récupération de la chaleur des data centers, consentement avant l'entraînement sur des œuvres.",S2.plat]]},
 zemmour:{invest:[[1,"Investissements massifs dans l'IA ; IA et robotique pour remplacer des emplois occupés par des immigrés.",S2.techZem]],
  regul:[[1,"Sa vice-présidente Sarah Knafo s'est dite opposée à toute régulation de l'IA.",S2.nextDeb]]},
 lepen:{regul:[[1,"Le représentant du RN au débat IA de septembre veut « maîtriser l'IA plutôt que la subir ». L'inventaire de Plateya ne recense pas de mesure précise.",S2.nextDeb]]},
 lisnard:{form:[[1,"Leviers d'innovation, de formation et de réforme administrative ; diffusion de la robotique dans les entreprises (détail non publié).",S2.plat]]},
 "dupont-aignan":{regul:[[1,"Autonomie technologique et maîtrise des données.",S2.plat]]}
};

const BIZ_NOTE=[["Ce que demandent les dirigeants","Dans la consultation du Medef auprès de 65 872 dirigeants, 83 % veulent moins de fiscalité et de charges, 81 % la réindustrialisation et 75 % la simplification.",X("Medef Gard","https://www.gard.territoriaux.medef.com/communiques-de-presse-download/presidentielle-2027-les-attentes-des-entreprises-au-coeur-du-debat")]];
const IA_NOTE=[["Ce que demandent les DRH","Selon l'ANDRH, 66 % des DRH placent l'IA et la transformation des métiers en tête des enjeux du quinquennat, devant le coût du travail (46 %). 89 % veulent que les entreprises pilotent tout ou partie de leurs budgets de formation.",S2.andrh]];
