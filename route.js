// Questions originales pour voiture particulière en France. Références vérifiées le 22/12/2026.
// Chaque ligne contient la bonne réponse en premier, avant le mélange par prepared().
const roadQuiz=(()=>{
 const raw=`#Vitesses · R413-2 à R413-5
Sur autoroute par temps sec, permis B confirmé, sans restriction locale, quel plafond ?|130 km/h|110 km/h|140 km/h
Il pleut sur une autoroute normalement limitée à 130. Quelle limite générale ?|110 km/h|120 km/h|130 km/h
Brouillard sur autoroute, visibilité de 40 m. Quelle vitesse ne dois-je pas dépasser ?|50 km/h|70 km/h|90 km/h
Je viens d’avoir mon permis. Sur autoroute limitée à 130 par temps sec, mon maximum ?|110 km/h|120 km/h|130 km/h
Sur route à deux chaussées séparées par un terre-plein, hors autoroute, limite générale par temps sec, permis confirmé ?|110 km/h|90 km/h|130 km/h
Il pleut sur une route à chaussées séparées normalement limitée à 110. Quel plafond ?|100 km/h|90 km/h|110 km/h
En ville, sans indication particulière, quelle limite générale en voiture ?|50 km/h|30 km/h|60 km/h
Sur une route à double sens sans séparateur, une voie par sens, hors ville sans autre signalisation, quelle limite générale ?|80 km/h|90 km/h|100 km/h
Je roule à 90 km/h. Combien de mètres environ en une seconde ?|25 m|9 m|45 m
À 50 km/h, une seconde d’inattention représente environ…|14 m|5 m|28 m
À 130 km/h, quelle distance est parcourue en deux secondes environ ?|72 m|36 m|130 m
Le panneau indique 70 mais un virage masque la route. Que faire ?|Réduire ma vitesse selon la visibilité|Maintenir exactement 70|Accélérer avant le virage
#Partage de la route · R110-2
J’entre dans une zone de rencontre. Quelle vitesse maximale ?|20 km/h|30 km/h|50 km/h
Dans une zone de rencontre, un piéton marche sur la chaussée. Qui est prioritaire ?|Le piéton|La voiture|Le véhicule le plus rapide
Dans une aire piétonne, à quelle allure roule un véhicule autorisé ?|Au pas|À 20 km/h systématiquement|À 30 km/h
Je reste dans une zone 30 sans limitation plus basse. Quelle vitesse maximale ?|30 km/h|50 km/h|70 km/h
#Priorités · R415-2 à R415-11
Deux voitures arrivent à un carrefour sans signalisation de priorité. L’autre arrive de droite. Qui passe en premier ?|L’autre voiture|Moi|La plus grosse voiture
Un stop sur une route déserte, avec excellente visibilité. Je dois…|Marquer un arrêt complet|Ralentir à 5 km/h|Passer sans ralentir
À un cédez-le-passage, personne en vue et bonne visibilité. L’arrêt est-il systématique ?|Non, si je peux passer sans danger|Oui, au moins 3 secondes|Oui, même à vélo dans tous les cas
Je sors d’un parking et un véhicule approche par ma gauche. Qui passe ?|Le véhicule sur la route|Moi, car je suis à droite|Celui qui klaxonne
Je débouche d’un chemin de terre sur une route. À qui dois-je céder le passage ?|À tous les autres véhicules|Seulement à ceux de droite|Seulement aux poids lourds
Un piéton indique clairement qu’il veut traverser au passage sans feu. Je dois…|Le laisser passer, en m’arrêtant si nécessaire|Attendre qu’il pose le pied sur la route|Faire un appel de phares et passer
Je tourne à gauche. Une voiture arrive en face et continue tout droit, sans feu ni panneau. Qui passe ?|La voiture en face|Moi si je mets le clignotant|Le premier qui tourne
Je quitte une cour privée en traversant le trottoir. Un vélo arrive sur la route. Je dois…|Le laisser passer|Passer avant lui si je viens de droite|M’engager pour le ralentir
À l’entrée d’un giratoire avec cédez-le-passage, qui est prioritaire ?|Les véhicules déjà sur l’anneau|Ceux qui entrent|Ceux qui roulent le plus vite
Je tourne à droite en coupant une piste cyclable parallèle. Un cycliste arrive sur cette piste. Je dois…|Le laisser passer|Passer avant lui|M’arrêter sur la piste
Le feu est vert mais la sortie du carrefour est bloquée. Où attendre ?|Avant de pénétrer dans le carrefour|Au milieu du carrefour|Sur le passage piéton
J’ai marqué le stop. Une voiture arrive sur la route que je veux traverser. L’arrêt me donne-t-il la priorité ?|Non, je dois encore céder le passage|Oui, au bout de 3 secondes|Oui, dès que les roues sont immobiles
#Feux · R412-30 à R412-33
Le feu passe au jaune fixe et je peux m’arrêter en sécurité. Je dois…|M’arrêter|Accélérer|Maintenir ma vitesse
Le jaune fixe s’allume trop tard pour m’arrêter sans danger. Puis-je continuer prudemment ?|Oui, dans cette situation|Non, même en cas de danger|Seulement si je klaxonne
Un feu jaune clignote au-dessus d’un cédez-le-passage. Quelle règle appliquer ?|Respecter le cédez-le-passage avec prudence|Passer en priorité|Attendre obligatoirement le vert
Un feu rouge clignotant s’allume. Pour une voiture ordinaire, il impose…|L’arrêt|Un simple ralentissement|Une priorité temporaire
Feu rouge fixe avec ligne d’arrêt au sol. Où immobiliser ma voiture ?|Avant la ligne|Sur le passage piéton|Après le feu
À un feu rouge, je tourne à droite en voiture sans indication spéciale. Puis-je passer si la rue est vide ?|Non, j’attends le vert|Oui après un stop|Oui si le clignotant est activé
#Distances et dépassement · R412-12 et R414-4 à R414-16
Deux voitures se suivent. Quel intervalle minimal de sécurité en temps ?|2 secondes|Une demi-seconde|1 seconde
À 90 km/h, quelle distance correspond à deux secondes ?|50 m|25 m|90 m
À 110 km/h, deux secondes représentent environ…|61 m|31 m|110 m
En ville, quel écart latéral minimal pour dépasser un cycliste ?|1 m|50 cm|75 cm
Hors agglomération, quel écart minimal pour doubler un vélo ?|1,50 m|1 m|80 cm
Hors agglomération, je dépasse un piéton. Quel espace latéral minimal laisser ?|1,50 m|50 cm|1 m
Un véhicule me dépasse. Quelle conduite adopter ?|Serrer à droite sans accélérer|Accélérer légèrement|Me déporter à gauche
Avant de doubler, je vois une voiture derrière déjà engagée pour me dépasser. Je dois…|La laisser terminer|Déboîter en premier|Accélérer pour la bloquer
En règle générale, de quel côté dépasse-t-on une voiture roulant tout droit en France ?|À gauche|À droite|Au choix
La voiture devant moi a signalé qu’elle tourne à gauche et se place pour le faire. Si l’espace est suffisant et sûr sur la chaussée, de quel côté la dépasser ?|À droite|À gauche|Par le trottoir
Un cycliste approche d’un virage. Je n’ai pas la place de garder l’écart légal. Que faire ?|Attendre derrière lui|Passer au ralenti tout près|Le contraindre à se ranger
Je veux doubler mais je n’ai aucune place pour me rabattre ensuite. Je dois…|Renoncer pour le moment|Me rabattre en force|Rester à gauche après le dépassement
#Éclairage et avertisseurs · R416-1 à R416-7
Sous une forte pluie, sans neige ni brouillard, puis-je utiliser les antibrouillards arrière ?|Non|Oui dès les premières gouttes|Oui uniquement sur autoroute
Sous une forte pluie, quels antibrouillards puis-je utiliser en complément des feux de croisement ?|Ceux de l’avant|Ceux de l’arrière seulement|Tous obligatoirement
Dans quelle situation puis-je utiliser le feu arrière de brouillard ?|Chute de neige|Pluie seule|Nuit claire
De nuit, mes pleins phares risquent d’éblouir une voiture en face. Je passe…|En feux de croisement|En feux de position seuls|En feux de détresse
De nuit, je suis une voiture de près sans la dépasser. Pour ne pas éblouir son conducteur, je choisis…|Les feux de croisement|Les feux de route|Les feux arrière de brouillard
En ville, dans quel cas puis-je klaxonner de jour ?|Danger immédiat|Pour saluer un ami|Pour faire avancer la file
De nuit, comment avertir normalement les autres usagers d’un danger, hors nécessité absolue de klaxonner ?|Par de brefs appels lumineux|Par un long coup de klaxon|En éteignant tous mes feux
Hors ville, de jour, quand utiliser l’avertisseur sonore ?|Pour un avertissement nécessaire aux autres usagers|Pour fêter une victoire|Pour demander la priorité
#Autoroute · R421-3 à R421-7
J’ai dépassé ma sortie d’autoroute. Je dois…|Continuer jusqu’à la prochaine sortie|Reculer sur la bande d’arrêt d’urgence|Faire demi-tour au péage le plus proche à contresens
Une ouverture dans le terre-plein central de l’autoroute permet-elle de faire demi-tour en voiture ordinaire ?|Non, jamais pour changer d’itinéraire|Oui si personne ne vient|Oui avec les feux de détresse
Je m’insère sur autoroute. Qui doit céder le passage ?|Moi, depuis la bretelle|Les véhicules déjà sur l’autoroute|Les camions uniquement
Mon téléphone sonne sur autoroute. Où m’arrêter pour rappeler ?|Sur une aire, à une place autorisée|Sur la bande d’arrêt d’urgence|Dans la voie de décélération
Bouchon sur autoroute. Puis-je rouler sur la bande d’arrêt d’urgence sans autorisation ?|Non|Oui à moins de 30 km/h|Oui si ma sortie est proche
Une panne m’oblige à m’immobiliser sur autoroute. Où placer la voiture si possible ?|Hors des voies de circulation|À cheval sur deux voies|Au milieu de ma voie
#Arrêt et stationnement · R417-11
Je gare ma voiture sur le trottoir sans autorisation, en laissant de la place. Ce stationnement est…|Très gênant|Autorisé si je laisse 1 m|Autorisé le dimanche
Je dépose un passager sur une bande cyclable. Même pour quelques secondes, cet arrêt est…|Interdit|Autorisé avec les warnings|Autorisé si aucun vélo n’arrive
En voiture, sans emplacement matérialisé, quelle distance en amont d’un passage piéton est protégée contre le stationnement ?|5 m|2 m|10 cm
Puis-je me garer sur un passage piéton la nuit ?|Non|Oui après minuit|Oui si je reste au volant
Une place réservée aux personnes handicapées est libre. Sans droit à cette place, je peux…|Chercher une autre place|M’y arrêter pour une course rapide|L’occuper avec mes feux de détresse
Puis-je arrêter ma voiture devant une bouche d’incendie pour décharger ?|Non|Oui en restant au volant|Oui si le moteur tourne
#Conducteur · Service Public, alcool et R412-6-1
Permis probatoire, à partir de quelle alcoolémie la conduite est-elle interdite ?|0,2 g/L de sang|0,5 g/L de sang|0,8 g/L de sang
Permis B confirmé, voiture personnelle, sans restriction particulière. À partir de quel taux sanguin la conduite est-elle interdite ?|0,5 g/L|0,8 g/L|1 g/L
En conduite accompagnée, quel seuil sanguin s’applique à l’élève ?|0,2 g/L|0,5 g/L|0,8 g/L
Le seuil de 0,2 g/L de sang correspond à combien dans l’air expiré ?|0,10 mg/L|0,20 mg/L|0,50 mg/L
En roulant, puis-je tenir mon téléphone pour lire un SMS au feu qui approche ?|Non|Oui si je roule au pas|Oui si je ne réponds pas
En voiture, puis-je conduire avec une seule oreillette pour téléphoner ?|Non, même une seule est interdite|Oui à droite|Oui à gauche
Je pédale en ville. Puis-je porter un casque audio pour écouter de la musique ?|Non|Oui sur une piste cyclable|Oui à faible volume
Quel retrait de points pour l’usage seul du téléphone tenu en main en conduisant ?|3 points|1 point|2 points
Pour suivre le GPS, je tiens mon téléphone en main en roulant. Est-ce permis ?|Non, même pour la navigation|Oui sans appel en cours|Oui en mode avion
#Passagers · Service Public, ceinture et siège auto
Passager adulte à l’arrière, ceinture disponible et aucune dispense. Dois-je m’attacher ?|Oui, même en ville|Non, seulement à l’avant|Seulement sur autoroute
Deux enfants peuvent-ils partager une seule ceinture sur une place ?|Non, une place par personne|Oui pour un court trajet|Oui si les deux ont moins de 10 ans
Un enfant de 5 ans de taille habituelle voyage en voiture familiale. Où l’installer en règle générale ?|À l’arrière dans un siège adapté|Sur les genoux d’un adulte|À l’avant avec la ceinture seule
Siège bébé homologué dos à la route installé devant. Que faire de l’airbag frontal passager ?|Le désactiver impérativement|Le laisser actif|Le régler selon la vitesse
Mon passager de 15 ans ne s’attache pas. Qui doit veiller à son attache en voiture particulière ?|Le conducteur|Le mineur seul|Le propriétaire de la voiture resté chez lui
Un passager majeur sans dispense oublie sa ceinture. Qui risque l’amende pour ce défaut ?|Le passager lui-même|Toujours le conducteur seul|Le titulaire de la carte grise uniquement
À partir de quel âge un enfant peut-il normalement s’asseoir devant avec une ceinture adaptée ?|10 ans|12 ans|14 ans
Pour choisir un siège enfant, quel critère prime ?|L’homologation et la morphologie de l’enfant|La longueur du trajet|Le nombre de portes de la voiture
#Équipement · Service Public, sécurité en voiture
Où garder le gilet de haute visibilité quand je conduis ?|À portée de main|Sous les valises au fond du coffre|Dans le garage
Hors autoroute, ma voiture immobilisée est dangereuse. Si je peux le faire sans risque, où mettre le triangle ?|À 30 m ou plus en amont|Sur le toit|À 2 m devant le capot
Poser le triangle me mettrait en danger. Dois-je quand même le faire ?|Non, je me mets à l’abri|Oui, systématiquement|Oui si je cours
De nuit, je dois sortir après un arrêt d’urgence sur la chaussée. Quand mettre le gilet ?|Avant de sortir|Après avoir posé le triangle|Seulement à l’arrivée des secours
Hors équipement saisonnier, quel duo doit se trouver dans une voiture particulière en circulation ?|Gilet haute visibilité et triangle|Extincteur et trousse de secours|Roue de secours et cric
Ma voiture en panne constitue un danger sur la chaussée. Quels feux utiliser pour la signaler ?|Feux de détresse|Pleins phares|Clignotant gauche seul
#Vélo · Service Public, équipements obligatoires
Combien de freins en état doit avoir un vélo ordinaire ?|Deux, un avant et un arrière|Un à l’arrière suffit|Aucun sur piste cyclable
À quelle distance minimum doit-on entendre la sonnette d’un vélo ?|50 m|10 m|20 m
Un enfant de 9 ans à vélo doit-il porter un casque attaché ?|Oui|Uniquement hors agglomération|Uniquement sur route nationale
Un enfant de 4 ans est passager sur un vélo. Son casque est-il obligatoire ?|Oui, même comme passager|Non, uniquement pour celui qui pédale|Non si le siège a un dossier
À vélo hors agglomération la nuit, quel vêtement est obligatoire ?|Un gilet haute visibilité conforme|Une veste blanche ordinaire|Un manteau noir
À vélo de nuit, quelle couleur pour le feu de position arrière ?|Rouge|Blanche|Verte
Quel éclairage avant utiliser à vélo de nuit ?|Blanc ou jaune non éblouissant|Rouge fixe|Bleu clignotant
À vélo hors agglomération en plein jour, le brouillard réduit fortement la visibilité. Le gilet haute visibilité est-il obligatoire ?|Oui|Non, seulement après le coucher du soleil|Uniquement pour les enfants
#Vigilance · Sécurité routière
Long trajet en voiture, quelle fréquence minimale de pause est recommandée ?|Toutes les 2 heures|Toutes les 4 heures|Uniquement à la moitié
Paupières lourdes et bâillements répétés, que faire ?|M’arrêter en lieu sûr pour me reposer|Augmenter le son de la radio|Ouvrir la vitre et continuer
Quelle plage nocturne est particulièrement propice à la somnolence ?|De 2 h à 5 h|De 19 h à 20 h|De 21 h à 22 h
#Permis · Service Public, période probatoire et points
Avec combien de points débute un premier permis B ?|6|8|12
Quel est le plafond habituel du permis à points français ?|12|15|20
Sans conduite accompagnée, formation complémentaire ni infraction, quelle durée probatoire habituelle ?|3 ans|2 ans|1 an
Après apprentissage anticipé de la conduite, sans formation complémentaire ni infraction, quelle durée probatoire ?|2 ans|3 ans|6 mois
Permis classique, sans infraction ni formation complémentaire. Quel solde à la fin de la première année ?|8 points|9 points|12 points
Je perds un seul point. Sans nouvelle infraction, quel délai normal de récupération de ce point à compter de la date de référence de l’infraction ?|6 mois|1 mois|3 ans
#Secours · Service Public, numéros d’urgence
Quel numéro européen permet d’appeler les secours après un accident ?|112|115|118
Quel numéro français joint directement les sapeurs-pompiers ?|18|17|15
Pour joindre le Samu en France, quel numéro composer ?|15|18|17
Quel numéro français appelle Police secours ?|17|15|19
#Assurance et contrôle · Service Public et Sécurité routière
Quelle garantie minimale est obligatoire pour conduire sa voiture sur route ?|Responsabilité civile|Tous risques|Vol et incendie
Je suis responsable d’un accrochage. Que couvre ma seule responsabilité civile automobile ?|Les dommages causés aux tiers|Toutes les réparations de ma voiture|Le remplacement de ma voiture
Quel est le délai minimal que le contrat doit laisser pour déclarer un accident de voiture ordinaire ?|5 jours ouvrés|24 heures|2 jours ouvrés
Un accident a fait un blessé, même léger. Puis-je me contenter du e-constat auto ?|Non, il est réservé aux dégâts matériels|Oui si les voitures roulent|Oui si le blessé est passager
Voiture particulière neuve classique, hors usage spécial. Avant quel anniversaire effectuer le premier contrôle technique périodique ?|Le 4e, dans les six mois précédents|Le 2e|Le 6e
Après un contrôle favorable, quelle est la périodicité habituelle pour une voiture particulière classique ?|2 ans|1 an|4 ans
#Autres usagers · R412-37, R414-3 et R422-3
À pied, un passage piéton est à 35 m dans une rue ordinaire. Où traverser ?|Sur ce passage|N’importe où si je cours|En diagonale entre deux voitures
Route de montagne très pentue, croisement difficile. Quel véhicule doit s’arrêter le premier ?|Celui qui descend|Celui qui monte|Le plus récent
À un passage à niveau, les barrières commencent à descendre. Je dois…|M’arrêter avant le passage|Passer tant qu’il reste de la place|Contourner la demi-barrière
Après le passage du train, le feu rouge clignote encore. Quand repartir ?|Après extinction et ouverture complète des barrières, si la voie est libre|Dès que le dernier wagon passe|Dès que la voiture derrière klaxonne`;
 const sets=[[],[],[]];
 let source='',n=0;
 for(const line of raw.split('\n')){
  if(line.startsWith('#')){source=line.slice(1);continue}
  const [fr,...answers]=line.split('|');
  sets[n%3].push({cat:'route',type:'quiz',level:'medium',fr,pl:fr,opts:answers.map(a=>[a,a]),correct:0,source,series:n%3});
  n++;
 }
 const key='fs-route-next-v1';
 let index=0,save=true;
 try{const x=Number(localStorage.getItem(key));if([0,1,2].includes(x))index=x}catch{save=false}
 function deck(){return shuffle([...sets[index]]).map(prepared)}
 function opened(q){
  if(q.cat!=='route'||room.round!==1)return;
  index=(q.series+1)%sets.length;
  try{localStorage.setItem(key,String(index))}catch{save=false}
 }
 function settings(){
  const field=$('length'),mode=$('mode'),box=$('roadInfo');
  if(!field||!mode||!box)return;
  const active=mode.value==='route';
  box.hidden=!active;field.disabled=active;
  if(!active)return;
  field.value='40';
  box.innerHTML='<strong>🚦 Série de 40 · France</strong><br>40 questions en français · Une seule réponse par question. Classement aux points et résultat sur 40. Objectif 35/40.<br><small>Entraînement familial, hors examen officiel. La série change à chaque partie.'+(save?'':' Mémoire locale indisponible.')+'</small>';
 }
 function result(ps){
  return '<div class="notice"><strong>🚦 Code de la route · Objectif 35/40</strong><br>Classement aux points · Bonnes réponses</div>'+ps.map((p,i)=>'<div class="score"><span class="rank">'+(i+1)+'</span><strong>'+esc(p.name)+'</strong><span>'+p.score+' pts</span><strong>'+(p.correctCount>=35?'✅ ':'')+p.correctCount+'/40</strong></div>').join('');
 }
 const jokes=['Le GPS demande si on veut éviter les mauvaises réponses.','Le moniteur vient de lâcher la poignée de la portière.','Qui a mis un rond-point dans le salon ?','Prochain arrêt, le contrôle technique des buzzers.','Même le radar a demandé le ralenti.','Le copilote avait la réponse. Après la correction, évidemment.','Le créneau était parfait. Il manquait juste la voiture.','Le GPS recalcule le classement.'];
 if(typeof HUMOUR!=='undefined')for(const line of jokes)HUMOUR.road.push([line,'🚦']);
 return {sets,deck,opened,settings,result,jokes};
})();
async function refreshFamily(btn){
 if(!navigator.onLine){alert('Connexion indisponible. Reconnecte cet appareil avant d’actualiser.');return}
 if(role==='host'&&room&&room.phase!=='end'&&!confirm('Actualiser fermera cette salle pour tout le monde. Continuer ?'))return;
 if(role==='player'&&view&&view.phase!=='end'&&!confirm('Tu devras rejoindre la salle à nouveau. Actualiser ?'))return;
 btn.disabled=true;btn.textContent='Actualisation…';
 if(role==='host'&&relay)await relayStop();
 try{
  const reg=await navigator.serviceWorker?.getRegistration();
  if(reg)await Promise.race([reg.update(),new Promise(resolve=>setTimeout(resolve,2500))]);
 }catch{}
 location.reload();
}