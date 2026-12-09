// Boussole électorale — état au 9 décembre 2026.
// Chaque question est une proposition concrète. Pour chaque candidat : [position, thème, index de la mesure dans sa fiche]
// 4e élément facultatif : précision affichée (ex. position ancienne)
// position 1 = propose / soutient, -1 = s'y oppose. Aucune position n'est attribuée sans mesure publiée et sourcée.
// Un candidat absent d'une question = position non connue (jamais comptée).
const BQ=[
 ["ret23","Abroger la réforme des retraites de 2023","Retraites",{lepen:[1,"ret",1],melenchon:[1,"ret",0],glucksmann:[1,"ret",0],philippe:[-1,"ret",0],retailleau:[-1,"ret",0]}],
 ["imm","Réduire fortement l'immigration légale","Immigration",{lepen:[1,"imm",0],philippe:[1,"imm",0],attal:[1,"imm",0],zemmour:[1,"imm",0]}],
 ["isf","Rétablir un impôt sur la fortune","Économie",{melenchon:[1,"eco",0],tondelier:[1,"eco",0]}],
 ["capi","Introduire une part de retraite par capitalisation","Retraites",{attal:[1,"ret",0],lepen:[1,"ret",1],lisnard:[1,"ret",0],philippe:[1,"ret",0],retailleau:[1,"ret",0],melenchon:[-1,"ret",0]}],
 ["nuc","Construire de nouveaux réacteurs nucléaires","Écologie & énergie",{philippe:[1,"env",0],zemmour:[1,"env",0],roussel:[1,"env",0,"position de sa campagne 2022"],melenchon:[-1,"env",0]}],
 ["smic","Augmenter fortement le Smic","Économie",{melenchon:[1,"eco",0],roussel:[1,"eco",0,"programme 2022, celui de 2027 n'est pas publié"]}],
 ["fonct","Supprimer des postes de fonctionnaires pour réduire la dépense","Économie",{attal:[1,"eco",0],philippe:[1,"eco",1],lisnard:[1,"eco",1]}],
 ["prop","Élire les députés à la proportionnelle","Institutions",{lepen:[1,"inst",0],melenchon:[1,"inst",0],glucksmann:[1,"inst",1]}],
 ["prison","Plus de places de prison et des peines planchers","Sécurité & justice",{philippe:[1,"secu",0],lisnard:[1,"secu",0],retailleau:[1,"secu",0]}],
 ["herit","Taxer davantage les très gros héritages et patrimoines","Économie",{glucksmann:[1,"eco",0],melenchon:[1,"eco",0]}],
 ["35h","Assouplir ou dépasser les 35 heures","Économie",{philippe:[1,"eco",1],riner:[1,"eco",0]}],
 ["civ","Rendre obligatoire un service civique ou écologique pour les jeunes","École & jeunesse",{glucksmann:[1,"edu",0],melenchon:[1,"env",1]}],
 ["refimm","Organiser un référendum sur l'immigration","Immigration",{retailleau:[1,"imm",0],lisnard:[1,"imm",1]}],
 ["prof","Augmenter nettement le salaire des enseignants","École & jeunesse",{attal:[1,"edu",1],philippe:[1,"edu",0],glucksmann:[1,"edu",0]}],
 ["prod","Baisser les impôts et charges des entreprises","Économie",{philippe:[1,"eco",0],lisnard:[1,"eco",0],retailleau:[1,"eco",0],riner:[1,"eco",0]}],
 ["rep","Changer de République, avec une nouvelle Constitution","Institutions",{melenchon:[1,"inst",0],tondelier:[1,"inst",0]}],
 ["rsa","Durcir les conditions des minima sociaux (RSA, allocations)","Social",{retailleau:[1,"eco",1],lisnard:[1,"soc",0],philippe:[1,"eco",1]}],
 ["otan","Sortir de l'Otan","Europe & international",{melenchon:[1,"int",0]}],
 ["referendum","Recourir plus souvent au référendum","Institutions",{lepen:[1,"inst",0],villepin:[1,"inst",0],lisnard:[1,"inst",0],retailleau:[1,"inst",0]}],
 ["droitue","Faire primer le droit national sur certaines règles européennes","Europe & international",{lisnard:[1,"imm",1],retailleau:[1,"imm",0],melenchon:[1,"int",0]}],
 ["energie","Faire baisser la facture d'énergie des ménages","Écologie & énergie",{lepen:[1,"eco",1],villepin:[1,"eco",1]}]
];
const BMIN=3; // positions connues minimum pour figurer dans le classement
