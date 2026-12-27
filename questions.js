const BANK=[];
// Every option has a French and Polish equivalent, paired before shuffling.
const pair=s=>s.split('~');
function batch(type,cat,lines){for(const line of lines.trim().split('\n')){let [fr,pl,...opts]=line.split('|');BANK.push({type,cat,fr,pl,opts:opts.map(pair),correct:0});}}
batch('quiz','general',`Quelle est la capitale du Canada ?|Jaka jest stolica Kanady?|Ottawa~Ottawa|Toronto~Toronto|Montréal~Montreal|Vancouver~Vancouver
Quel est le plus grand océan ?|Który ocean jest największy?|Pacifique~Spokojny|Atlantique~Atlantycki|Indien~Indyjski|Arctique~Arktyczny
Qui a peint La Joconde ?|Kto namalował Mona Lisę?|Léonard de Vinci~Leonardo da Vinci|Claude Monet~Claude Monet|Van Gogh~Van Gogh|Picasso~Picasso
Quel animal est le plus grand mammifère vivant ?|Które zwierzę jest największym żyjącym ssakiem?|Baleine bleue~Płetwal błękitny|Éléphant~Słoń|Girafe~Żyrafa|Orque~Orka
Quel est le symbole chimique de l'or ?|Jaki jest symbol chemiczny złota?|Au~Au|Ag~Ag|Fe~Fe|O~O
Quelle planète est surnommée la planète rouge ?|Która planeta jest nazywana czerwoną planetą?|Mars~Mars|Vénus~Wenus|Jupiter~Jowisz|Mercure~Merkury
Dans quel pays se trouve le Machu Picchu ?|W którym kraju znajduje się Machu Picchu?|Pérou~Peru|Mexique~Meksyk|Chili~Chile|Brésil~Brazylia
Quel organe pompe le sang ?|Który narząd pompuje krew?|Cœur~Serce|Foie~Wątroba|Poumon~Płuco|Rein~Nerka
Quelle est la capitale de l'Australie ?|Jaka jest stolica Australii?|Canberra~Canberra|Sydney~Sydney|Melbourne~Melbourne|Perth~Perth
Dans quel pays se trouve le mont Fuji ?|W którym kraju znajduje się góra Fudżi?|Japon~Japonia|Chine~Chiny|Vietnam~Wietnam|Inde~Indie
Quel instrument possède normalement 88 touches ?|Który instrument ma zwykle 88 klawiszy?|Piano~Fortepian|Violon~Skrzypce|Guitare~Gitara|Flûte~Flet
Quelle langue parle-t-on officiellement au Brésil ?|Jaki jest język urzędowy Brazylii?|Portugais~Portugalski|Espagnol~Hiszpański|Anglais~Angielski|Français~Francuski
Quel animal figure sur le logo du WWF ?|Jakie zwierzę jest w logo WWF?|Panda géant~Panda wielka|Koala~Koala|Tigre~Tygrys|Ours polaire~Niedźwiedź polarny
Quel fromage entre traditionnellement dans la tartiflette ?|Jaki ser tradycyjnie dodaje się do tartiflette?|Reblochon~Reblochon|Camembert~Camembert|Roquefort~Roquefort|Mimolette~Mimolette
Quelle ville française est surnommée la Ville rose ?|Które francuskie miasto nazywa się różowym miastem?|Toulouse~Tuluza|Lille~Lille|Nantes~Nantes|Nice~Nicea
Quel fruit est utilisé dans le guacamole ?|Jakiego owocu używa się do guacamole?|Avocat~Awokado|Mangue~Mango|Kiwi~Kiwi|Citron~Cytryna
Quel est le plus grand désert chaud du monde ?|Jaka jest największa gorąca pustynia świata?|Sahara~Sahara|Gobi~Gobi|Atacama~Atakama|Kalahari~Kalahari
Quelle est la monnaie du Japon ?|Jaka jest waluta Japonii?|Yen~Jen|Won~Won|Dollar~Dolar|Yuan~Juan
Dans quel pays les pyramides de Gizeh se trouvent-elles ?|W którym kraju są piramidy w Gizie?|Égypte~Egipt|Grèce~Grecja|Maroc~Maroko|Italie~Włochy
Quelle ville accueille le musée du Louvre ?|W którym mieście jest Luwr?|Paris~Paryż|Lyon~Lyon|Bordeaux~Bordeaux|Marseille~Marsylia
Quel est le plus petit nombre premier ?|Jaka jest najmniejsza liczba pierwsza?|2~2|1~1|0~0|3~3
Quel gaz est le plus abondant dans l'air terrestre ?|Który gaz występuje najczęściej w atmosferze Ziemi?|Azote~Azot|Oxygène~Tlen|Hélium~Hel|CO₂~CO₂
Combien de pattes a une araignée ?|Ile nóg ma pająk?|8~8|6~6|10~10|12~12
Quel animal change de couleur pour communiquer ou se camoufler ?|Które zwierzę zmienia kolor, by się komunikować lub maskować?|Caméléon~Kameleon|Zèbre~Zebra|Panda~Panda|Dromadaire~Dromader
Quelle est la capitale de l'Italie ?|Jaka jest stolica Włoch?|Rome~Rzym|Milan~Mediolan|Venise~Wenecja|Naples~Neapol
Quel peintre a réalisé La Nuit étoilée ?|Kto namalował Gwieździstą noc?|Van Gogh~Van Gogh|Monet~Monet|Dalí~Dalí|Matisse~Matisse
Quel pays a offert la Statue de la Liberté aux États-Unis ?|Który kraj podarował USA Statuę Wolności?|France~Francja|Espagne~Hiszpania|Italie~Włochy|Canada~Kanada
Quel métal est liquide à température ambiante ordinaire ?|Który metal jest ciekły w zwykłej temperaturze pokojowej?|Mercure~Rtęć|Cuivre~Miedź|Fer~Żelazo|Aluminium~Aluminium
Quel est le nom de notre galaxie ?|Jak nazywa się nasza galaktyka?|Voie lactée~Droga Mleczna|Andromède~Andromeda|Orion~Orion|Cassiopée~Kasjopeja
Quel ingrédient donne sa couleur au chocolat noir ?|Który składnik nadaje kolor gorzkiej czekoladzie?|Cacao~Kakao|Café~Kawa|Cannelle~Cynamon|Vanille~Wanilia`);
batch('quiz','screen',`Dans quelle saga apparaît Dark Vador ?|W jakiej sadze pojawia się Darth Vader?|Star Wars~Gwiezdne wojny|Star Trek~Star Trek|Matrix~Matrix|Jurassic Park~Jurassic Park
Quel est le prénom du célèbre sorcier Potter ?|Jak ma na imię słynny czarodziej Potter?|Harry~Harry|Ron~Ron|Draco~Draco|Neville~Neville
Quel est le nom du bonhomme de neige de La Reine des neiges ?|Jak nazywa się bałwan z Krainy lodu?|Olaf~Olaf|Sven~Sven|Kristoff~Kristoff|Hans~Hans
De quelle couleur est Shrek ?|Jakiego koloru jest Shrek?|Vert~Zielony|Bleu~Niebieski|Rouge~Czerwony|Jaune~Żółty
Comment s'appelle le cow-boy de Toy Story ?|Jak nazywa się kowboj z Toy Story?|Woody~Woody|Buzz~Buzz|Rex~Rex|Andy~Andy
Quel animal est Simba ?|Jakim zwierzęciem jest Simba?|Lion~Lew|Tigre~Tygrys|Léopard~Lampart|Guépard~Gepard
Quel est le prénom de l'enfant dans Maman, j'ai raté l'avion ?|Jak ma na imię chłopiec przypadkowo zostawiony sam w domu na święta?|Kevin~Kevin|Michael~Michael|Peter~Peter|Daniel~Daniel
Dans quelle série trouve-t-on Eleven ?|W którym serialu występuje Jedenastka?|Stranger Things~Stranger Things|Friends~Przyjaciele|Mercredi~Wednesday|Lost~Lost
Dans quel film Jack Sparrow apparaît-il ?|W którym filmie występuje Jack Sparrow?|Pirates des Caraïbes~Piraci z Karaibów|Titanic~Titanic|Avatar~Avatar|Matrix~Matrix
Quel héros de BD vit dans un village gaulois ?|Który bohater komiksu mieszka w galijskiej wiosce?|Astérix~Asteriks|Tintin~Tintin|Lucky Luke~Lucky Luke|Gaston~Gaston
Quel animal est Dumbo ?|Jakim zwierzęciem jest Dumbo?|Éléphant~Słoń|Souris~Mysz|Lapin~Królik|Chien~Pies
Qui joue Jack dans Titanic (1997) ?|Kto gra Jacka w Titanicu z 1997 roku?|Leonardo DiCaprio~Leonardo DiCaprio|Brad Pitt~Brad Pitt|Tom Cruise~Tom Cruise|Matt Damon~Matt Damon
Quel film met en scène un parc peuplé de dinosaures ?|W którym filmie jest park pełen dinozaurów?|Jurassic Park~Park Jurajski|Avatar~Avatar|Rocky~Rocky|Jumanji~Jumanji
Dans quel dessin animé entend-on parler de poissons nommés Marin et Nemo ?|W którym filmie animowanym występują ryby Marlin i Nemo?|Le Monde de Nemo~Gdzie jest Nemo?|Ratatouille~Ratatuj|Cars~Auta|Coco~Coco
Quel acteur incarne Mr Bean ?|Który aktor gra Jasia Fasolę?|Rowan Atkinson~Rowan Atkinson|Jim Carrey~Jim Carrey|Hugh Grant~Hugh Grant|Ben Stiller~Ben Stiller`);
batch('quiz','sport',`Combien de joueurs par équipe sont sur le terrain au basketball ?|Ilu graczy jednej drużyny jest na boisku w koszykówce?|5~5|6~6|7~7|11~11
Combien d'anneaux compte le symbole olympique ?|Ile kół ma symbol olimpijski?|5~5|4~4|6~6|7~7
Dans quel sport utilise-t-on un volant ?|W którym sporcie używa się lotki?|Badminton~Badminton|Tennis~Tenis|Squash~Squash|Golf~Golf
Quel sport est associé au Tour de France ?|Z jakim sportem związany jest Tour de France?|Cyclisme~Kolarstwo|Athlétisme~Lekkoatletyka|Rallye~Rajdy|Équitation~Jeździectwo
Sur quelle surface joue-t-on à Roland-Garros ?|Na jakiej nawierzchni gra się na Roland Garros?|Terre battue~Mączka ceglana|Gazon~Trawa|Sable~Piasek|Parquet~Parkiet
Combien de points vaut un essai au rugby à XV ?|Ile punktów daje przyłożenie w rugby union?|5~5|3~3|6~6|7~7
Quel sport utilise une rondelle ?|W którym sporcie używa się krążka?|Hockey sur glace~Hokej na lodzie|Handball~Piłka ręczna|Volley-ball~Siatkówka|Baseball~Baseball
Combien de joueurs une équipe de football aligne-t-elle au début d'un match ?|Ilu zawodników jednej drużyny rozpoczyna mecz piłki nożnej?|11~11|9~9|10~10|12~12
Dans quel sport parle-t-on de strike ?|W którym sporcie mówi się strike?|Bowling~Kręgle|Tennis~Tenis|Rugby~Rugby|Natation~Pływanie
Combien de sets faut-il gagner en simple messieurs à Wimbledon ?|Ile setów trzeba wygrać w grze pojedynczej mężczyzn na Wimbledonie?|3~3|2~2|4~4|5~5`);
batch('quiz','generations',`En quelle année l'homme a-t-il marché pour la première fois sur la Lune ?|W którym roku człowiek po raz pierwszy stanął na Księżycu?|1969~1969|1965~1965|1972~1972|1980~1980
Quel appareil permettait d'écouter des cassettes en marchant ?|Jakie urządzenie pozwalało słuchać kaset podczas spaceru?|Walkman~Walkman|Minitel~Minitel|Discman~Discman|Game Boy~Game Boy
Quand les billets et pièces en euros sont-ils entrés en circulation en France ?|Kiedy we Francji wprowadzono banknoty i monety euro?|2002~2002|1999~1999|2000~2000|2005~2005
Quel jeu met en scène un plombier nommé Mario ?|W której grze występuje hydraulik Mario?|Super Mario~Super Mario|Sonic~Sonic|Tetris~Tetris|Pac-Man~Pac-Man
Quel objet permettait de rembobiner une cassette audio à la main ?|Czym można było ręcznie przewinąć kasetę magnetofonową?|Un crayon~Ołówkiem|Une cuillère~Łyżką|Une gomme~Gumką|Une règle~Linijką
Quel jeu consiste à empiler des blocs qui tombent ?|W której grze układa się spadające klocki?|Tetris~Tetris|Sonic~Sonic|FIFA~FIFA|Minecraft~Minecraft
Quelle entreprise a lancé le premier iPhone ?|Która firma wprowadziła pierwszego iPhone'a?|Apple~Apple|Nokia~Nokia|Sony~Sony|Samsung~Samsung
Quel appareil lisait les cassettes VHS ?|Które urządzenie odtwarzało kasety VHS?|Magnétoscope~Magnetowid|Tourne-disque~Gramofon|Radio~Radio|Minitel~Minitel
Quel groupe chantait Dancing Queen ?|Który zespół śpiewał Dancing Queen?|ABBA~ABBA|Queen~Queen|The Beatles~The Beatles|Boney M.~Boney M.
Quel artiste était surnommé le roi de la pop ?|Którego artystę nazywano królem popu?|Michael Jackson~Michael Jackson|Elvis Presley~Elvis Presley|Prince~Prince|David Bowie~David Bowie
Quel groupe a enregistré Bohemian Rhapsody ?|Który zespół nagrał Bohemian Rhapsody?|Queen~Queen|ABBA~ABBA|U2~U2|The Rolling Stones~The Rolling Stones
Quel groupe comptait John Lennon et Paul McCartney ?|Do którego zespołu należeli John Lennon i Paul McCartney?|The Beatles~The Beatles|Queen~Queen|Pink Floyd~Pink Floyd|Oasis~Oasis`);
batch('quiz','noel',`Quel renne a le nez rouge ?|Który renifer ma czerwony nos?|Rudolph~Rudolf|Comète~Kometa|Tornade~Tornado|Cupidon~Kupidyn
Quand a lieu le réveillon de Noël ?|Kiedy jest Wigilia Bożego Narodzenia?|24 décembre~24 grudnia|25 décembre~25 grudnia|31 décembre~31 grudnia|6 janvier~6 stycznia
Quel dessert est associé à Noël en France ?|Jaki deser jest tradycyjnie związany z Bożym Narodzeniem we Francji?|Bûche~Ciasto bûche|Galette des rois~Ciasto trzech króli|Crêpe~Naleśnik|Clafoutis~Clafoutis
Quel ballet de Tchaïkovski est associé à Noël ?|Który balet Czajkowskiego jest związany z Bożym Narodzeniem?|Casse-Noisette~Dziadek do orzechów|Giselle~Giselle|Le Lac des cygnes~Jezioro łabędzie|Don Quichotte~Don Kichot
Dans quel pays se trouve Rovaniemi ?|W którym kraju znajduje się Rovaniemi?|Finlande~Finlandia|Norvège~Norwegia|Suède~Szwecja|Islande~Islandia
Quel jour est la Saint-Nicolas ?|Kiedy są mikołajki?|6 décembre~6 grudnia|8 décembre~8 grudnia|13 décembre~13 grudnia|24 décembre~24 grudnia
Quel est le prénom de Scrooge dans Un chant de Noël ?|Jak ma na imię Scrooge z Opowieści wigilijnej?|Ebenezer~Ebenezer|Oliver~Oliver|Charles~Charles|Arthur~Arthur
Quel personnage vert déteste Noël dans le récit de Dr Seuss ?|Która zielona postać z książki Dr Seussa nie znosi świąt?|Grinch~Grinch|Shrek~Shrek|Hulk~Hulk|Yoda~Yoda`);
function tf(fr,pl,correct){BANK.push({type:'tf',cat:'tf',fr,pl,opts:[['Vrai','Prawda'],['Faux','Fałsz']],correct:correct?0:1});}
tf('Le Soleil est une étoile.','Słońce jest gwiazdą.',true);tf('Les chauves-souris sont aveugles.','Nietoperze są ślepe.',false);tf('Une pieuvre a trois cœurs.','Ośmiornica ma trzy serca.',true);tf('La capitale de la Suisse est Genève.','Stolicą Szwajcarii jest Genewa.',false);tf('Un carré possède quatre angles droits.','Kwadrat ma cztery kąty proste.',true);tf('Les autruches peuvent voler.','Strusie potrafią latać.',false);tf('La lumière voyage plus vite que le son.','Światło porusza się szybciej niż dźwięk.',true);tf('Le Nil traverse Paris.','Nil przepływa przez Paryż.',false);tf('Les dauphins sont des mammifères.','Delfiny są ssakami.',true);tf('Le chocolat blanc contient généralement du beurre de cacao.','Biała czekolada zwykle zawiera masło kakaowe.',true);tf('Une année bissextile a 365 jours.','Rok przestępny ma 365 dni.',false);tf('Le pingouin torda peut voler.','Alka zwyczajna potrafi latać.',true);tf('L’eau bout toujours à 100 °C, quelle que soit la pression.','Woda zawsze wrze w 100°C, niezależnie od ciśnienia.',false);tf('Vénus est plus chaude en surface que Mercure.','Powierzchnia Wenus jest gorętsza od powierzchni Merkurego.',true);tf('La tomate est un fruit au sens botanique.','Pomidor jest owocem w sensie botanicznym.',true);tf('Big Ben est le nom de la grande cloche.','Big Ben to nazwa wielkiego dzwonu.',true);tf('Une journée civile ordinaire dure 24 heures.','Zwykła doba cywilna ma 24 godziny.',true);tf('Les ours polaires vivent naturellement en Antarctique.','Niedźwiedzie polarne żyją naturalnie na Antarktydzie.',false);tf('Le symbole du sodium est S.','Symbolem sodu jest S.',false);tf('Le sang humain contient des globules rouges.','Ludzka krew zawiera czerwone krwinki.',true);
function estimate(fr,pl,value,unit=''){BANK.push({type:'estimate',cat:'estimate',fr,pl,value,unit,opts:[]});}
estimate('Combien de secondes dans une heure ?','Ile sekund ma godzina?',3600);estimate('Combien de cases sur un échiquier ?','Ile pól ma szachownica?',64);estimate('Combien de touches sur un piano standard ?','Ile klawiszy ma standardowy fortepian?',88);estimate('Combien de mètres fait un marathon officiel ?','Ile metrów liczy oficjalny maraton?',42195,'m');estimate('En quelle année est tombé le mur de Berlin ?','W którym roku upadł mur berliński?',1989);estimate('Combien de minutes dans une journée de 24 h ?','Ile minut ma doba 24-godzinna?',1440);estimate('Combien de cartes dans un jeu sans jokers ?','Ile kart ma talia bez jokerów?',52);estimate('En quelle année a eu lieu la prise de la Bastille ?','W którym roku zdobyto Bastylię?',1789);estimate('Combien de kilomètres mesure environ le rayon moyen de la Terre ?','Ile kilometrów wynosi w przybliżeniu średni promień Ziemi?',6371,'km');estimate('Combien de mètres dans un kilomètre ?','Ile metrów ma kilometr?',1000,'m');estimate('Combien de dents a normalement un adulte avec ses dents de sagesse ?','Ile zębów ma zwykle dorosły z zębami mądrości?',32);estimate('Combien de lettres dans l’alphabet français ?','Ile liter ma alfabet francuski?',26);estimate('Combien de jours en 2024 ?','Ile dni miał rok 2024?',366);estimate('Combien de kilogrammes dans une tonne métrique ?','Ile kilogramów ma tona metryczna?',1000,'kg');estimate('En quelle année a sombré le Titanic ?','W którym roku zatonął Titanic?',1912);estimate('Combien de degrés dans un tour complet ?','Ile stopni ma pełny obrót?',360,'°');estimate('Combien de joueurs sur le terrain au début d’un match de football (les deux équipes) ?','Ilu graczy jest na boisku na początku meczu piłki nożnej (obie drużyny)?',22);estimate('Combien de mois dans 7 ans ?','Ile miesięcy ma 7 lat?',84);
function visual(fr,pl,photo,options){BANK.push({type:'photo',cat:'photo',fr,pl,photo,opts:options.map(pair),correct:0});}
visual('Quelle boisson se cache dans ce gros plan ?','Jaki napój kryje się na tym zbliżeniu?','coffee.jpg',['Café~Kawa','Thé~Herbata','Chocolat~Czekolada','Jus d’orange~Sok pomarańczowy']);visual('Quel animal reconnais-tu ?','Jakie zwierzę rozpoznajesz?','cat.jpg',['Chat~Kot','Renard~Lis','Chien~Pies','Tigre~Tygrys']);visual('Quelle profession évoque cette photo ?','Jaki zawód przedstawia to zdjęcie?','astronaut.jpg',['Astronaute~Astronauta','Pilote automobile~Kierowca wyścigowy','Plongeur~Nurek','Chirurgien~Chirurg']);visual('Quel objet est en train de décoller ?','Jaki obiekt właśnie startuje?','rocket.jpg',['Fusée~Rakieta','Hélicoptère~Śmigłowiec','Montgolfière~Balon','Avion de ligne~Samolot pasażerski']);visual('Que voit-on dans cette photographie de Hubble ?','Co widać na tym zdjęciu teleskopu Hubble’a?','space.jpg',['Des galaxies~Galaktyki','Des bactéries~Bakterie','Des cristaux de sel~Kryształki soli','Des grains de sable~Ziarna piasku']);visual('Quel objet apparaît sur cette vieille photo en noir et blanc ?','Jaki przedmiot widać na tym czarno-białym zdjęciu?','camera.jpg',['Appareil photo~Aparat fotograficzny','Microscope~Mikroskop','Machine à écrire~Maszyna do pisania','Jumelles~Lornetka']);visual('Quel objet est volontairement flou ?','Jaki przedmiot jest celowo rozmazany?','clock.jpg',['Horloge~Zegar','Assiette~Talerz','Roue de vélo~Koło roweru','Miroir~Lustro']);
function music(name,pl,notes,others){BANK.push({type:'music',cat:'music',fr:'Quel air reconnais-tu ?',pl:'Jaką melodię rozpoznajesz?',opts:[[name,pl],...others.map(pair)],notes,correct:0});}
music('Frère Jacques','Panie Janie',[60,62,64,60,60,62,64,60,64,65,67,0,64,65,67,0],['Au clair de la lune~Au clair de la lune','Jingle Bells~Jingle Bells','Ode à la joie~Oda do radości']);music('Jingle Bells','Jingle Bells',[64,64,64,0,64,64,64,0,64,67,60,62,64,0,0],['Douce nuit~Cicha noc','Frère Jacques~Panie Janie','Ode à la joie~Oda do radości']);music('Au clair de la lune','Au clair de la lune',[60,60,60,62,64,0,62,0,60,64,62,62,60,0,0],['Frère Jacques~Panie Janie','Ah ! vous dirai-je, maman~Twinkle Twinkle Little Star','Jingle Bells~Jingle Bells']);music('Ode à la joie','Oda do radości',[64,64,65,67,67,65,64,62,60,60,62,64,64,62,62,0],['La Marseillaise~Marsylianka','Douce nuit~Cicha noc','Jingle Bells~Jingle Bells']);music('Ah ! vous dirai-je, maman','Twinkle Twinkle Little Star',[60,60,67,67,69,69,67,0,65,65,64,64,62,62,60,0],['Au clair de la lune~Au clair de la lune','Frère Jacques~Panie Janie','Ode à la joie~Oda do radości']);music('Douce nuit','Cicha noc',[67,69,67,64,0,0,67,69,67,64,0,0,74,74,71,0,72,72,67,0],['Jingle Bells~Jingle Bells','Ode à la joie~Oda do radości','Frère Jacques~Panie Janie']);music('Happy Birthday','Happy Birthday',[60,60,62,60,65,64,0,60,60,62,60,67,65,0],['Frère Jacques~Panie Janie','Jingle Bells~Jingle Bells','Ode à la joie~Oda do radości']);music('La Marseillaise','Marsylianka',[60,60,60,65,65,67,67,72,69,65,0,62,58,67,64,60,0],['Ode à la joie~Oda do radości','Jingle Bells~Jingle Bells','Douce nuit~Cicha noc']);music('Amazing Grace','Amazing Grace',[60,65,69,65,69,67,65,62,60,0,60,65,69,65,69,67,72,0],['Douce nuit~Cicha noc','Frère Jacques~Panie Janie','Happy Birthday~Happy Birthday']);music('When the Saints Go Marching In','When the Saints Go Marching In',[60,64,65,67,0,60,64,65,67,0,60,64,65,67,64,60,64,62,0],['Amazing Grace~Amazing Grace','Ode à la joie~Oda do radości','Jingle Bells~Jingle Bells']);
// Duels use a separate copy of general quiz questions, two players only.

// Prix de référence fictifs, annoncés comme tels, sans prétention de prix de marché.



;{
const remove=/Quel organe pompe|Combien de pattes a une araignée|De quelle couleur est Shrek|Quel animal est Simba|Quel animal est Dumbo|Quel est le prénom du célèbre sorcier|Quel est le nom du bonhomme de neige|Quel objet est en train de décoller|Quel animal reconnais-tu|Quelle boisson se cache|Un carré possède quatre angles droits|Le Nil traverse Paris|Une journée civile ordinaire|Combien de mètres dans un kilomètre|Combien de kilogrammes dans une tonne|Combien de mois dans 7 ans|Combien de lettres dans l.alphabet|Quand a lieu le réveillon de Noël|Quel sport est associé au Tour de France|Le sang humain contient des globules rouges/;
for(let i=BANK.length-1;i>=0;i--)if(remove.test(BANK[i].fr))BANK.splice(i,1);
const easy=/capitale de l.Italie|planète rouge|grand océan|pyramides de Gizeh|Tour de France|Dancing Queen|roi de la pop|symbole olympique|dauphins sont|lumière voyage|Harry Potter|nom de notre galaxie|guacamole|Renne|renne|Star Wars|Dark Vador|Jack Sparrow|Toy Story|Mario|Tetris|premier iPhone|piano|football aligne|année bissextile/;
const hard=/gaz est le plus abondant|Wimbledon|Machu Picchu|Scrooge|pingouin torda|Vénus est plus chaude|Big Ben|symbole du sodium|métal est liquide|Saint-Nicolas|Tchaïkovski|Rovaniemi|mont Fuji|capitale de l.Australie|symbole chimique de l.or|plus petit nombre premier/;
for(const item of BANK)item.level=hard.test(item.fr)?'hard':easy.test(item.fr)?'easy':'medium';
function add(level,type,cat,lines){let start=BANK.length;batch(type,cat,lines);for(let i=start;i<BANK.length;i++)BANK[i].level=level;}
add('easy','quiz','general',`Quelle ville abrite la Sagrada Família ?|W którym mieście znajduje się Sagrada Família?|Barcelone~Barcelona|Madrid~Madryt|Séville~Sewilla|Valence~Walencja
Quel pays a pour capitale Lisbonne ?|Którego kraju stolicą jest Lizbona?|Portugal~Portugalia|Espagne~Hiszpania|Italie~Włochy|Grèce~Grecja
Quel aliment est à la base du houmous ?|Co jest głównym składnikiem hummusu?|Pois chiches~Ciecierzyca|Lentilles~Soczewica|Haricots rouges~Czerwona fasola|Petits pois~Groszek
Quel pays est surnommé le pays du Soleil-Levant ?|Który kraj nazywany jest Krajem Wschodzącego Słońca?|Japon~Japonia|Chine~Chiny|Corée du Sud~Korea Południowa|Thaïlande~Tajlandia
Quel astre provoque principalement les marées terrestres ?|Które ciało niebieskie głównie wywołuje pływy na Ziemi?|La Lune~Księżyc|Mars~Mars|Vénus~Wenus|Jupiter~Jowisz`);
add('medium','quiz','general',`Quel détroit sépare l'Europe de l'Afrique au niveau de l'Espagne ?|Jaka cieśnina oddziela Europę od Afryki w pobliżu Hiszpanii?|Gibraltar~Gibraltarska|Bosphore~Bosfor|Béring~Beringa|Ormuz~Ormuz
Quel est le nom du processus par lequel une plante utilise la lumière pour produire des sucres ?|Jak nazywa się proces, w którym rośliny wykorzystują światło do wytwarzania cukrów?|Photosynthèse~Fotosynteza|Fermentation~Fermentacja|Condensation~Kondensacja|Évaporation~Parowanie
Quel pays possède la ville de Dubrovnik ?|W którym kraju leży Dubrownik?|Croatie~Chorwacja|Slovénie~Słowenia|Monténégro~Czarnogóra|Albanie~Albania
Qui a écrit Le Petit Prince ?|Kto napisał Małego Księcia?|Antoine de Saint-Exupéry~Antoine de Saint-Exupéry|Jules Verne~Jules Verne|Victor Hugo~Victor Hugo|Albert Camus~Albert Camus
Quel pays a remporté la Coupe du monde masculine de football en 2010 ?|Który kraj wygrał mistrzostwa świata w piłce nożnej mężczyzn w 2010 roku?|Espagne~Hiszpania|Pays-Bas~Holandia|Allemagne~Niemcy|Italie~Włochy
Quelle planète possède le jour sidéral le plus court du système solaire ?|Która planeta ma najkrótszą dobę gwiazdową w Układzie Słonecznym?|Jupiter~Jowisz|Saturne~Saturn|Mars~Mars|Mercure~Merkury
Quel cinéaste a réalisé Les Dents de la mer ?|Kto wyreżyserował Szczęki?|Steven Spielberg~Steven Spielberg|James Cameron~James Cameron|Ridley Scott~Ridley Scott|George Lucas~George Lucas
Quel instrument est associé à Louis Armstrong ?|Z jakim instrumentem kojarzy się Louis Armstrong?|Trompette~Trąbka|Saxophone~Saksofon|Clarinette~Klarnet|Trombone~Puzon
Quel compositeur a écrit Les Quatre Saisons ?|Kto skomponował Cztery pory roku?|Vivaldi~Vivaldi|Mozart~Mozart|Bach~Bach|Chopin~Chopin
Quel pays a pour capitale Ljubljana ?|Którego kraju stolicą jest Lublana?|Slovénie~Słowenia|Slovaquie~Słowacja|Croatie~Chorwacja|Autriche~Austria`);
add('hard','quiz','general',`Quel élément chimique a pour symbole W ?|Który pierwiastek chemiczny ma symbol W?|Tungstène~Wolfram|Titane~Tytan|Vanadium~Wanad|Étain~Cyna
Quel pays a le lac Baïkal sur son territoire ?|W którym kraju znajduje się jezioro Bajkał?|Russie~Rosja|Mongolie~Mongolia|Kazakhstan~Kazachstan|Chine~Chiny
En quelle année le Concorde a-t-il effectué son premier vol ?|W którym roku Concorde odbył pierwszy lot?|1969~1969|1965~1965|1973~1973|1976~1976
Quel est le plus long os du corps humain ?|Która kość jest najdłuższa w ciele człowieka?|Fémur~Kość udowa|Tibia~Kość piszczelowa|Humérus~Kość ramienna|Radius~Kość promieniowa
Quel écrivain a créé le détective Hercule Poirot ?|Kto stworzył postać detektywa Herkulesa Poirot?|Agatha Christie~Agatha Christie|Arthur Conan Doyle~Arthur Conan Doyle|Georges Simenon~Georges Simenon|Edgar Allan Poe~Edgar Allan Poe
Quel nombre est la racine carrée de 169 ?|Jaki jest pierwiastek kwadratowy z 169?|13~13|11~11|14~14|17~17
Quelle est la capitale de la Nouvelle-Zélande ?|Jaka jest stolica Nowej Zelandii?|Wellington~Wellington|Auckland~Auckland|Christchurch~Christchurch|Queenstown~Queenstown
Quel savant a formulé les lois du mouvement des planètes au début du XVIIe siècle ?|Który uczony sformułował prawa ruchu planet na początku XVII wieku?|Johannes Kepler~Johannes Kepler|Galilée~Galileusz|Isaac Newton~Isaac Newton|Nicolas Copernic~Mikołaj Kopernik
Quel artiste a peint Guernica ?|Kto namalował Guernikę?|Pablo Picasso~Pablo Picasso|Salvador Dalí~Salvador Dalí|Joan Miró~Joan Miró|Francisco Goya~Francisco Goya
Quelle unité mesure la résistance électrique ?|Jaka jednostka mierzy opór elektryczny?|Ohm~Om|Volt~Wolt|Ampère~Amper|Watt~Wat
Dans quel pays se trouve la ville de Samarcande ?|W którym kraju znajduje się Samarkanda?|Ouzbékistan~Uzbekistan|Tadjikistan~Tadżykistan|Kirghizistan~Kirgistan|Turkménistan~Turkmenistan
Quel détroit sépare l'Asie de l'Amérique du Nord ?|Jaka cieśnina oddziela Azję od Ameryki Północnej?|Béring~Beringa|Malacca~Malakka|Gibraltar~Gibraltarska|Magellan~Magellana`);
}
