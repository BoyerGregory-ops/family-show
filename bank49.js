// Family Show 4.9 : questions rédactionnelles originales FR / PL.
// Les lignes de chaque groupe constituent des distracteurs de même nature.
{
function facts(cat,fr,pl,rows){
 const list=rows.trim().split('\n').map(l=>l.split('|'));
 list.forEach(([a,b,c,d],i)=>{
  const choices=[...list.slice(i+1),...list.slice(0,i)].filter(x=>x[2]!==c);
  const unique=[...new Map(choices.map(x=>[x[2],x])).values()];
  const alternatives=[unique[(i*3)%unique.length],unique[(i*3+1)%unique.length],unique[(i*3+2)%unique.length]];
  BANK.push({type:'quiz',cat,fr:fr.replace('%',a),pl:pl.replace('%',b||a),opts:[[c,d||c],...alternatives.map(x=>[x[2],x[3]||x[2]])],correct:0});
 });
}
facts('general','Quelle est la capitale de ce pays : % ?','Które miasto jest stolicą państwa: %?',`
Norvège|Norwegia|Oslo
Finlande|Finlandia|Helsinki
Islande|Islandia|Reykjavik
Portugal|Portugalia|Lisbonne|Lizbona
Autriche|Austria|Vienne|Wiedeń
Hongrie|Węgry|Budapest|Budapeszt
Irlande|Irlandia|Dublin
Croatie|Chorwacja|Zagreb|Zagrzeb
Grèce|Grecja|Athènes|Ateny
Roumanie|Rumunia|Bucarest|Bukareszt
Slovénie|Słowenia|Ljubljana|Lublana
Estonie|Estonia|Tallinn|Tallin
Lettonie|Łotwa|Riga|Ryga
Lituanie|Litwa|Vilnius|Wilno
Malte|Malta|La Valette|Valletta
Kenya|Kenia|Nairobi
Sénégal|Senegal|Dakar
Ghana|Ghana|Accra|Akra
Tunisie|Tunezja|Tunis
Éthiopie|Etiopia|Addis-Abeba|Addis Abeba
Madagascar|Madagaskar|Antananarivo
Colombie|Kolumbia|Bogota
Chili|Chile|Santiago
Équateur|Ekwador|Quito
Uruguay|Urugwaj|Montevideo
Paraguay|Paragwaj|Asuncion
Costa Rica|Kostaryka|San José
Jamaïque|Jamajka|Kingston
Thaïlande|Tajlandia|Bangkok
Vietnam|Wietnam|Hanoï|Hanoi
Cambodge|Kambodża|Phnom Penh
Laos|Laos|Vientiane
Mongolie|Mongolia|Oulan-Bator|Ułan Bator
Népal|Nepal|Katmandou|Katmandu
Ouzbékistan|Uzbekistan|Tachkent|Taszkent
Nouvelle-Zélande|Nowa Zelandia|Wellington
Fidji|Fidżi|Suva
`);
facts('general','Quel est le symbole chimique de cet élément : % ?','Jaki jest symbol chemiczny pierwiastka: %?',`
Cuivre|Miedź|Cu
Zinc|Cynk|Zn
Hélium|Hel|He
Néon|Neon|Ne
Potassium|Potas|K
Magnésium|Magnez|Mg
Calcium|Wapń|Ca
Phosphore|Fosfor|P
Soufre|Siarka|S
Argon|Argon|Ar
Iode|Jod|I
Silicium|Krzem|Si
Aluminium|Glin|Al
Mercure|Rtęć|Hg
Plomb|Ołów|Pb
Étain|Cyna|Sn
Chlore|Chlor|Cl
Fluor|Fluor|F
Lithium|Lit|Li
Nickel|Nikiel|Ni
Cobalt|Kobalt|Co
`);
facts('general','Dans quel pays peut-on visiter % ?','W którym kraju znajduje się %?',`
le château de Neuschwanstein|zamek Neuschwanstein|Allemagne|Niemcy
le site de Pétra|Petra|Jordanie|Jordania
Angkor Wat|Angkor Wat|Cambodge|Kambodża
la Sagrada Família|Sagrada Família|Espagne|Hiszpania
la cité de Dubrovnik|Dubrownik|Croatie|Chorwacja
le château de Bran|zamek w Branie|Roumanie|Rumunia
les chutes de Dettifoss|wodospad Dettifoss|Islande|Islandia
le site de Borobudur|Borobudur|Indonésie|Indonezja
les temples de Bagan|świątynie Bagan|Myanmar|Mjanma
le parc du Serengeti|Serengeti|Tanzanie|Tanzania
le site de Teotihuacán|Teotihuacán|Mexique|Meksyk
les temples d'Abou Simbel|Abu Simbel|Égypte|Egipt
le mont Sugarloaf de Rio|Głowa Cukru w Rio|Brésil|Brazylia
le site de Newgrange|Newgrange|Irlande|Irlandia
le pont Charles|most Karola|Tchéquie|Czechy
la citadelle de Machu Picchu||Pérou|Peru
le palais de Schönbrunn|pałac Schönbrunn|Autriche|Austria
le monastère de Rila|monastyr Rilski|Bulgarie|Bułgaria
la cité de Carthage|Kartagina|Tunisie|Tunezja
le fort d'Agra|fort Agra|Inde|Indie
`);
facts('general','Quel auteur a écrit % ?','Kto napisał %?',`
Les Misérables|Nędznicy|Victor Hugo
Les Trois Mousquetaires|Trzej muszkieterowie|Alexandre Dumas
Le Père Goriot|Ojciec Goriot|Honoré de Balzac
Madame Bovary|Pani Bovary|Gustave Flaubert
Germinal|Germinal|Émile Zola
L'Étranger|Obcy|Albert Camus
Le Tour du monde en quatre-vingts jours|W osiemdziesiąt dni dookoła świata|Jules Verne
Cyrano de Bergerac|Cyrano de Bergerac|Edmond Rostand
Les Fleurs du mal|Kwiaty zła|Charles Baudelaire
Notre-Dame de Paris|Katedra Marii Panny w Paryżu|Victor Hugo
Le Horla|Horla|Guy de Maupassant
Le Rouge et le Noir|Czerwone i czarne|Stendhal
Orgueil et Préjugés|Duma i uprzedzenie|Jane Austen
1984|Rok 1984|George Orwell
Le Hobbit|Hobbit|J. R. R. Tolkien
Don Quichotte|Don Kichot|Miguel de Cervantes
Crime et Châtiment|Zbrodnia i kara|Fiodor Dostoïevski|Fiodor Dostojewski
Frankenstein|Frankenstein|Mary Shelley
Les Aventures de Tom Sawyer|Przygody Tomka Sawyera|Mark Twain
Dracula|Dracula|Bram Stoker
`);
batch('quiz','general',`Quelle partie de la fleur produit le pollen ?|Która część kwiatu produkuje pyłek?|Étamine~Pręcik|Pétale~Płatek|Sépale~Działka kielicha|Racine~Korzeń
Comment appelle-t-on une roche issue d'une coulée de lave ?|Jak nazywa się skała powstała z lawy?|Roche volcanique~Skała wulkaniczna|Roche sédimentaire~Skała osadowa|Roche organique~Skała organiczna|Roche calcaire~Skała wapienna
Quel animal possède une trompe et de grandes oreilles ?|Które zwierzę ma trąbę i wielkie uszy?|Éléphant~Słoń|Tapir~Tapir|Rhinocéros~Nosorożec|Bison~Bizon
Quelle partie du corps humain contient le fémur ?|W której części ciała znajduje się kość udowa?|Cuisse~Udo|Avant-bras~Przedramię|Cou~Szyja|Pied~Stopa
Quel phénomène fait que la Lune masque le Soleil ?|Jak nazywa się zjawisko zasłaniania Słońca przez Księżyc?|Éclipse solaire~Zaćmienie Słońca|Marée~Pływ|Équinoxe~Równonoc|Solstice~Przesilenie
Quelle unité mesure la puissance électrique ?|Jaka jednostka mierzy moc elektryczną?|Watt~Wat|Volt~Wolt|Ampère~Amper|Ohm~Om
Quel arbre donne les glands ?|Jakie drzewo rodzi żołędzie?|Chêne~Dąb|Pin~Sosna|Hêtre~Buk|Érable~Klon
Quel gaz les plantes absorbent-elles pour la photosynthèse ?|Jaki gaz rośliny pobierają do fotosyntezy?|Dioxyde de carbone~Dwutlenek węgla|Hélium~Hel|Argon~Argon|Hydrogène~Wodór
Quel est le nom des globules rouges ?|Jak nazywają się czerwone krwinki?|Érythrocytes~Erytrocyty|Neurones~Neurony|Leucocytes~Leukocyty|Ostéocytes~Osteocyty
Quel continent accueille le désert d'Atacama ?|Na którym kontynencie leży pustynia Atakama?|Amérique du Sud~Ameryka Południowa|Afrique~Afryka|Océanie~Oceania|Asie~Azja
Quel matériau est fabriqué à partir de la bauxite ?|Jaki metal otrzymuje się z boksytu?|Aluminium~Aluminium|Cuivre~Miedź|Fer~Żelazo|Zinc~Cynk`);
facts('screen','Qui réalise le film % ?','Kto wyreżyserował film %?',`
Pulp Fiction|Pulp Fiction|Quentin Tarantino
Le Voyage de Chihiro|Spirited Away|Hayao Miyazaki
Gladiator|Gladiator|Ridley Scott
Inception|Incepcja|Christopher Nolan
Le Fabuleux Destin d'Amélie Poulain|Amelia|Jean-Pierre Jeunet
Le Grand Bleu|Wielki błękit|Luc Besson
La La Land|La La Land|Damien Chazelle
Get Out|Uciekaj!|Jordan Peele
Edward aux mains d'argent|Edward Nożycoręki|Tim Burton
Forrest Gump|Forrest Gump|Robert Zemeckis
Retour vers le futur|Powrót do przyszłości|Robert Zemeckis
Parasite|Parasite|Bong Joon-ho
Le Seigneur des anneaux : La Communauté de l'anneau|Władca Pierścieni: Drużyna Pierścienia|Peter Jackson
Avatar|Avatar|James Cameron
Le Pianiste|Pianista|Roman Polanski|Roman Polański
Les Choristes|Pan od muzyki|Christophe Barratier
The Grand Budapest Hotel|Grand Budapest Hotel|Wes Anderson
Whiplash|Whiplash|Damien Chazelle
Les Dents de la mer|Szczęki|Steven Spielberg
`);
facts('screen','Quel personnage principal apparaît dans % ?','Która postać występuje w %?',`
Le Roi Lion|Król Lew|Simba
Vaiana|Vaiana|Maui
Ratatouille|Ratatuj|Rémy|Remy
Le Monde de Nemo|Gdzie jest Nemo?|Marin|Marlin
Là-haut|Odlot|Carl Fredricksen
Monstres et Cie|Potwory i spółka|Bob Razowski|Mike Wazowski
Les Indestructibles|Iniemamocni|Violette Parr|Violet Parr
Shrek|Shrek|Fiona
Dragons|Jak wytresować smoka|Krokmou|Szczerbatek
`);
batch('quiz','screen',`Quel personnage Pixar est une princesse écossaise particulièrement douée à l’arc ?|Która bohaterka Pixara jest szkocką księżniczką świetnie władającą łukiem?|Mérida~Merida|Raiponce~Roszpunka|Elsa~Elsa|Belle~Bella`);
facts('sport','Dans quel sport utilise-t-on % ?','W jakim sporcie używa się %?',`
un sabre en compétition|szabli|Escrime|Szermierka
un volant|lotki|Badminton|Badminton
un palet sur glace|krążka na lodzie|Hockey sur glace|Hokej na lodzie
une pierre de granite à poignée|kamienia z uchwytem|Curling|Curling
un arc et une cible|łuku i tarczy|Tir à l'arc|Łucznictwo
une perche pour franchir une barre|tyczki|Saut à la perche|Skok o tyczce
un fleuret|floretu|Escrime|Szermierka
un cheval et un maillet|konia i kija|Polo|Polo
un javelot|oszczepu|Lancer du javelot|Rzut oszczepem
un disque à lancer|dysku|Lancer du disque|Rzut dyskiem
un kimono et un tatami|kimona i tatami|Judo|Judo
une table et un filet de 15,25 cm|stołu i siatki 15,25 cm|Tennis de table|Tenis stołowy
`);
batch('quiz','sport',`Quel tournoi du Grand Chelem se joue sur terre battue ?|Który turniej Wielkiego Szlema rozgrywany jest na mączce?|Roland-Garros~Roland Garros|Wimbledon~Wimbledon|US Open~US Open|Australian Open~Australian Open
Dans quel sport le score de 40-40 s'appelle égalité ?|W jakim sporcie wynik 40-40 oznacza równowagę?|Tennis~Tenis|Rugby~Rugby|Golf~Golf|Basket~Koszykówka
Dans quel sport réalise-t-on un ollie ?|W jakim sporcie wykonuje się ollie?|Skateboard~Skateboarding|Natation~Pływanie|Haltérophilie~Podnoszenie ciężarów|Volley~Siatkówka
Quel pays a inventé le judo ?|W którym kraju powstało judo?|Japon~Japonia|Chine~Chiny|Corée du Sud~Korea Południowa|Inde~Indie
Quel sport est associé au Super Bowl ?|Z jakim sportem związany jest Super Bowl?|Football américain~Futbol amerykański|Baseball~Baseball|Basket~Koszykówka|Hockey~Hokej
Quelle nage commence généralement un 400 m quatre nages ?|Jaki styl rozpoczyna indywidualny wyścig na 400 m stylem zmiennym?|Papillon~Motylkowy|Brasse~Klasyczny|Dos~Grzbietowy|Crawl~Dowolny
Quel sport distingue les catégories poids plume et poids lourd ?|W jakim sporcie występuje waga piórkowa i ciężka?|Boxe~Boks|Tennis~Tenis|Golf~Golf|Escrime~Szermierka
Quel sport utilise un panier placé à 3,05 m ?|W jakim sporcie kosz jest na wysokości 3,05 m?|Basket~Koszykówka|Handball~Piłka ręczna|Volley~Siatkówka|Rugby~Rugby
`);
facts('generations','De quel groupe ou artiste s’agit-il : % ?','O którym zespole lub artyście mowa: %?',`
Freddie Mercury était son chanteur|Freddie Mercury był wokalistą|Queen
Les membres s'appellent Bono, The Edge, Adam et Larry|Bono, The Edge, Adam i Larry|U2
Groupe de rock formé par les frères Gallagher|Zespół braci Gallagherów|Oasis
Artiste surnommée la reine de la pop|Królowa popu|Madonna
Duo casqué français composé de Thomas et Guy-Manuel|Francuski duet w hełmach: Thomas i Guy-Manuel|Daft Punk
Groupe suédois composé de deux couples à ses débuts|Szwedzki zespół złożony początkowo z dwóch par|ABBA
Groupe de rock dont le chanteur s'appelle Mick Jagger|Zespół Micka Jaggera|The Rolling Stones
Groupe de hard rock australien des frères Young|Australijski zespół braci Young|AC/DC
Trio grunge de Seattle mené par Kurt Cobain|Trio grunge z Seattle, Kurt Cobain|Nirvana
Artiste belge dont le nom de scène est un verlan de maestro|Belgijski artysta, pseudonim jest odwróceniem słowa maestro|Stromae
Chanteur français né Claude Moine|Francuski piosenkarz urodzony jako Claude Moine|Eddy Mitchell
Chanteur né Jean-Philippe Smet|Piosenkarz urodzony jako Jean-Philippe Smet|Johnny Hallyday
Artiste née Robyn Fenty|Artystka urodzona jako Robyn Fenty|Rihanna
Artiste née Stefani Germanotta|Artystka urodzona jako Stefani Germanotta|Lady Gaga
Artiste née Céline Marie Claudette Dion|Artystka urodzona jako Céline Marie Claudette Dion|Céline Dion
Duo français de DJ composé de Gaspard Augé et Xavier de Rosnay|Francuski duet DJ: Gaspard Augé i Xavier de Rosnay|Justice
Chanteur né Farrokh Bulsara|Piosenkarz urodzony jako Farrokh Bulsara|Freddie Mercury
Chanteur français né Ivo Livi|Francuski piosenkarz urodzony jako Ivo Livi|Yves Montand
Artiste née Mylène Gautier|Artystka urodzona jako Mylène Gautier|Mylène Farmer
Artiste né Abel Tesfaye|Artysta urodzony jako Abel Tesfaye|The Weeknd
Artiste née Alecia Moore|Artystka urodzona jako Alecia Moore|Pink
Artiste né Gordon Sumner|Artysta urodzony jako Gordon Sumner|Sting
Chanteur né David Robert Jones|Piosenkarz urodzony jako David Robert Jones|David Bowie
Chanteuse colombienne née à Barranquilla|Kolumbijska piosenkarka urodzona w Barranquilli|Shakira
`);
batch('quiz','noel',`Quelle plante à baies blanches est suspendue lors des fêtes ?|Jaką roślinę z białymi jagodami wiesza się podczas świąt?|Gui~Jemioła|Lierre~Bluszcz|Muguet~Konwalia|Lavande~Lawenda
Dans quel pays la tradition de Santa Lucia est-elle particulièrement célébrée le 13 décembre ?|Gdzie szczególnie obchodzi się święto św. Łucji 13 grudnia?|Suède~Szwecja|Brésil~Brazylia|Japon~Japonia|Canada~Kanada
Quelle épice donne souvent son parfum aux biscuits de pain d'épices ?|Jaka przyprawa nadaje aromat piernikom?|Cannelle~Cynamon|Basilic~Bazylia|Ciboulette~Szczypiorek|Aneth~Koper
Comment s'appelle le petit personnage provençal de la crèche ?|Jak nazywa się prowansalska figurka szopki?|Santon~Santon|Mousquetaire~Muszkieter|Gargouille~Gargulec|Gnome de jardin~Krasnal ogrodowy
Quel personnage dépose les cadeaux en Italie le jour de l'Épiphanie ?|Kto przynosi prezenty we Włoszech w święto Trzech Króli?|La Befana~Befana|Pinocchio~Pinokio|Arlequin~Arlekin|Polichinelle~Pulcinella
Quelle pâtisserie de fête est typiquement alsacienne ?|Które świąteczne ciastko jest typowe dla Alzacji?|Bredele~Bredele|Pastel de nata~Pastel de nata|Baklava~Baklawa|Cannoli~Cannoli
Comment s'appelle le réveillon de Noël en Pologne ?|Jak nazywa się wieczór przed Bożym Narodzeniem w Polsce?|Wigilia~Wigilia|Dożynki~Dożynki|Andrzejki~Andrzejki|Majówka~Majówka
Quel arbre est traditionnellement décoré à Noël ?|Jakie drzewo tradycyjnie ozdabia się w święta?|Sapin~Choinka|Palmier~Palma|Chêne~Dąb|Bouleau~Brzoza`);
// Varied football culture: no question repeats the city already in a club's name.
batch('quiz','football',`Quel stade mythique accueille les matchs à domicile du RC Lens ?|Na którym stadionie RC Lens rozgrywa mecze domowe?|Bollaert-Delelis~Bollaert-Delelis|Pierre-Mauroy~Pierre-Mauroy|Beaujoire~Beaujoire|Geoffroy-Guichard~Geoffroy-Guichard
Quel club a remporté la Ligue des champions en 1993 ?|Który klub wygrał Ligę Mistrzów w 1993 roku?|Olympique de Marseille~Olympique Marsylia|AC Milan~AC Milan|FC Barcelone~FC Barcelona|Ajax~Ajax
Quel défenseur a marqué l'unique but de la finale européenne de 1993 ?|Który obrońca strzelił jedynego gola w finale europejskim w 1993 roku?|Basile Boli~Basile Boli|Laurent Blanc~Laurent Blanc|Marcel Desailly~Marcel Desailly|Lilian Thuram~Lilian Thuram
Quel club était mené 3-0 à la mi-temps de la finale de Ligue des champions 2005, avant de gagner ?|Który klub przegrywał 0:3 do przerwy finału LM 2005, a potem wygrał?|Liverpool~Liverpool|Chelsea~Chelsea|Juventus~Juventus|FC Porto~FC Porto
Quel club a gagné la finale européenne de 1999 avec deux buts dans le temps additionnel ?|Który klub wygrał finał LM 1999, strzelając dwa gole w doliczonym czasie?|Manchester United~Manchester United|Bayern Munich~Bayern Monachium|Real Madrid~Real Madryt|Arsenal~Arsenal
Quel club portugais José Mourinho a-t-il conduit au titre européen en 2004 ?|Który portugalski klub José Mourinho poprowadził do triumfu w LM 2004?|FC Porto~FC Porto|Benfica~Benfica|Sporting CP~Sporting CP|Braga~Braga
Quel club anglais a remporté la finale de la Ligue des champions 2012 à Munich ?|Który angielski klub wygrał finał LM 2012 w Monachium?|Chelsea~Chelsea|Arsenal~Arsenal|Liverpool~Liverpool|Manchester United~Manchester United
Quel club a réalisé un triplé championnat, coupe nationale et Ligue des champions en 2023 ?|Który klub w 2023 roku zdobył mistrzostwo, krajowy puchar i Ligę Mistrzów?|Manchester City~Manchester City|Liverpool~Liverpool|Arsenal~Arsenal|Tottenham~Tottenham
Qui était l'entraîneur de l'équipe de France championne du monde en 1998 ?|Kto był trenerem mistrzów świata z Francji w 1998 roku?|Aimé Jacquet~Aimé Jacquet|Roger Lemerre~Roger Lemerre|Didier Deschamps~Didier Deschamps|Raymond Domenech~Raymond Domenech
Qui a inscrit le troisième but français lors de la finale du Mondial 1998 ?|Kto strzelił trzeciego gola Francji w finale mundialu 1998?|Emmanuel Petit~Emmanuel Petit|Youri Djorkaeff~Youri Djorkaeff|Thierry Henry~Thierry Henry|Christophe Dugarry~Christophe Dugarry
Quel pays a remporté la première Coupe du monde masculine, en 1930 ?|Który kraj wygrał pierwsze mistrzostwa świata w 1930 roku?|Uruguay~Urugwaj|Argentine~Argentyna|Brésil~Brazylia|Italie~Włochy
Quel pays a organisé la Coupe du monde masculine de 2010 ?|Który kraj zorganizował mundial 2010?|Afrique du Sud~Republika Południowej Afryki|Allemagne~Niemcy|Brésil~Brazylia|Russie~Rosja
Quel joueur a marqué le but décisif de la finale du Mondial 2010 ?|Kto strzelił zwycięskiego gola w finale mundialu 2010?|Andrés Iniesta~Andrés Iniesta|David Villa~David Villa|Xavi~Xavi|Fernando Torres~Fernando Torres
Quel joueur a inscrit le but décisif de la finale du Mondial 2014 ?|Kto strzelił zwycięskiego gola w finale mundialu 2014?|Mario Götze~Mario Götze|Thomas Müller~Thomas Müller|Miroslav Klose~Miroslav Klose|Mesut Özil~Mesut Özil
Quel pays a remporté l'Euro 2004 à la surprise générale ?|Który kraj niespodziewanie wygrał Euro 2004?|Grèce~Grecja|Portugal~Portugalia|France~Francja|Espagne~Hiszpania
Qui a marqué le but en or de la finale de l'Euro 2000 ?|Kto strzelił złotego gola w finale Euro 2000?|David Trezeguet~David Trezeguet|Sylvain Wiltord~Sylvain Wiltord|Zinédine Zidane~Zinédine Zidane|Thierry Henry~Thierry Henry
Quel pays a remporté l'Euro masculin 2016 ?|Który kraj wygrał Euro 2016?|Portugal~Portugalia|France~Francja|Allemagne~Niemcy|Belgique~Belgia
Quel club français a gagné la Coupe de France masculine en 2002 ?|Który francuski klub zdobył Puchar Francji w 2002 roku?|FC Lorient~FC Lorient|SC Bastia~SC Bastia|FC Nantes~FC Nantes|AS Monaco~AS Monaco
Quel club a gagné la Coupe de France 2014 en battant Rennes en finale ?|Który klub zdobył Puchar Francji 2014, pokonując Rennes?|En Avant Guingamp~En Avant Guingamp|FC Nantes~FC Nantes|RC Lens~RC Lens|FC Lorient~FC Lorient
Quel club a été champion de France de Ligue 1 en 2020-2021 ?|Który klub wygrał Ligue 1 w sezonie 2020-2021?|LOSC~LOSC|Paris Saint-Germain~Paris Saint-Germain|Olympique lyonnais~Olympique Lyon|AS Monaco~AS Monaco
Quel club surnomme-t-on les Verts dans le championnat français ?|Który francuski klub nazywany jest Zielonymi?|AS Saint-Étienne~AS Saint-Étienne|FC Nantes~FC Nantes|RC Lens~RC Lens|Toulouse FC~Toulouse FC
Quel club est surnommé les Gunners ?|Który klub nosi przydomek Kanonierzy?|Arsenal~Arsenal|Chelsea~Chelsea|Everton~Everton|Aston Villa~Aston Villa
Quel club est surnommé la Vieille Dame ?|Który klub nosi przydomek Stara Dama?|Juventus~Juventus|Inter Milan~Inter Mediolan|AS Rome~AS Roma|Naples~Napoli
Quel club espagnol joue historiquement au stade Santiago-Bernabéu ?|Który hiszpański klub gra na Santiago Bernabéu?|Real Madrid~Real Madryt|Atlético Madrid~Atlético Madryt|FC Barcelone~FC Barcelona|Séville FC~Sevilla FC
Quel club a pour stade historique Anfield ?|Który klub gra na historycznym stadionie Anfield?|Liverpool~Liverpool|Everton~Everton|Newcastle~Newcastle|Tottenham~Tottenham
Quel gardien français était titulaire lors de la finale du Mondial 2018 ?|Kto był bramkarzem Francji w finale mundialu 2018?|Hugo Lloris~Hugo Lloris|Steve Mandanda~Steve Mandanda|Alphonse Areola~Alphonse Areola|Fabien Barthez~Fabien Barthez
Quel joueur argentin était surnommé le Pibe de Oro ?|Który argentyński piłkarz był nazywany Pibe de Oro?|Diego Maradona~Diego Maradona|Gabriel Batistuta~Gabriel Batistuta|Lionel Messi~Lionel Messi|Sergio Agüero~Sergio Agüero
Quel joueur a remporté le Ballon d'Or 1998 ?|Kto zdobył Złotą Piłkę w 1998 roku?|Zinédine Zidane~Zinédine Zidane|Ronaldo~Ronaldo|Rivaldo~Rivaldo|Luis Figo~Luis Figo
Quel joueur a remporté le Ballon d'Or 2006 après le Mondial ?|Kto zdobył Złotą Piłkę w 2006 roku?|Fabio Cannavaro~Fabio Cannavaro|Gianluigi Buffon~Gianluigi Buffon|Andrea Pirlo~Andrea Pirlo|Francesco Totti~Francesco Totti
Quel joueur a inscrit trois buts pour la France en finale du Mondial 2022 ?|Który piłkarz strzelił trzy gole dla Francji w finale mundialu 2022?|Kylian Mbappé~Kylian Mbappé|Antoine Griezmann~Antoine Griezmann|Olivier Giroud~Olivier Giroud|Ousmane Dembélé~Ousmane Dembélé
Dans quelle compétition un club soulève-t-il le trophée surnommé La Coupe aux grandes oreilles ?|W jakich rozgrywkach klub zdobywa puchar zwany Wielkimi Uszami?|Ligue des champions~Liga Mistrzów|Ligue Europa~Liga Europy|Coupe du monde des clubs~Klubowe Mistrzostwa Świata|Supercoupe d'Europe~Superpuchar Europy
Quelle nation a gagné la Coupe du monde féminine 2023 ?|Który kraj wygrał mundial kobiet w 2023 roku?|Espagne~Hiszpania|Angleterre~Anglia|Suède~Szwecja|Australie~Australia`);
facts('football','Quelle sélection nationale représente ou représentait % ?','W której reprezentacji gra lub grał %?',`
Kylian Mbappé|Kylian Mbappé|France|Francja
Lionel Messi|Lionel Messi|Argentine|Argentyna
Cristiano Ronaldo|Cristiano Ronaldo|Portugal|Portugalia
Erling Haaland|Erling Haaland|Norvège|Norwegia
Robert Lewandowski|Robert Lewandowski|Pologne|Polska
Mohamed Salah|Mohamed Salah|Égypte|Egipt
Luka Modrić|Luka Modrić|Croatie|Chorwacja
Son Heung-min|Son Heung-min|Corée du Sud|Korea Południowa
Harry Kane|Harry Kane|Angleterre|Anglia
Kevin De Bruyne|Kevin De Bruyne|Belgique|Belgia
Virgil van Dijk|Virgil van Dijk|Pays-Bas|Holandia
Vinícius Júnior|Vinícius Júnior|Brésil|Brazylia
Achraf Hakimi|Achraf Hakimi|Maroc|Maroko
Sadio Mané|Sadio Mané|Sénégal|Senegal
Gianluigi Buffon|Gianluigi Buffon|Italie|Włochy
Andrés Iniesta|Andrés Iniesta|Espagne|Hiszpania
Thomas Müller|Thomas Müller|Allemagne|Niemcy
Didier Drogba|Didier Drogba|Côte d'Ivoire|Wybrzeże Kości Słoniowej
`);
facts('football','Quelle équipe a remporté la Coupe du monde masculine en % ?','Która reprezentacja wygrała mundial w %?',`
1958||Brésil|Brazylia
1966||Angleterre|Anglia
1978||Argentine|Argentyna
1982||Italie|Włochy
1990||Allemagne de l'Ouest|RFN
1998||France|Francja
2002||Brésil|Brazylia
2006||Italie|Włochy
2010||Espagne|Hiszpania
2014||Allemagne|Niemcy
2018||France|Francja
2022||Argentine|Argentyna
`);
batch('quiz','football',`Quelle est la couleur du carton signifiant une expulsion directe ?|Jaki kolor kartki oznacza bezpośrednie wykluczenie?|Rouge~Czerwona|Jaune~Żółta|Verte~Zielona|Bleue~Niebieska
À quelle distance du but se situe le point de penalty ?|Ile metrów od bramki znajduje się punkt karny?|11 m~11 m|9 m~9 m|15 m~15 m|18 m~18 m
Combien de mi-temps comporte un match ordinaire ?|Ile połów ma zwykły mecz?|2~2|3~3|4~4|1~1
Quel poste est autorisé à prendre le ballon à la main dans sa propre surface sous certaines conditions ?|Który zawodnik może łapać piłkę ręką we własnym polu karnym?|Gardien~Bramkarz|Défenseur central~Stoper|Ailier~Skrzydłowy|Buteur~Napastnik
Comment appelle-t-on trois buts d'un même joueur dans un match ?|Jak nazywa się trzy gole jednego zawodnika w meczu?|Triplé~Hat-trick|Doublé~Dublet|Petit pont~Siatka|Passe décisive~Asysta
Quel stade accueille habituellement le RC Lens ?|Na którym stadionie gra RC Lens?|Bollaert-Delelis~Bollaert-Delelis|Pierre-Mauroy~Pierre-Mauroy|Vélodrome~Vélodrome|Parc des Princes~Parc des Princes
Quelle équipe joue habituellement au Parc des Princes ?|Który klub gra na Parc des Princes?|PSG~PSG|OM~OM|LOSC~LOSC|OL~OL
Quel est le surnom historique du RC Lens ?|Jaki przydomek nosi RC Lens?|Les Sang et Or~Sang et Or|Les Canaris~Kanarki|Les Merlus~Merlus|Les Verts~Zieloni
Quel surnom porte le LOSC ?|Jaki przydomek ma LOSC?|Les Dogues~Dogi|Les Sang et Or~Sang et Or|Les Gones~Gones|Les Aiglons~Orlęta
Combien dure un match réglementaire sans arrêts de jeu ?|Ile trwa regulaminowy mecz bez doliczonego czasu?|90 min~90 min|80 min~80 min|60 min~60 min|120 min~120 min
Quels pays ont organisé ensemble le Mondial masculin 2026 ?|Jakie państwa wspólnie gościły mundial 2026?|Canada, Mexique, États-Unis~Kanada, Meksyk, USA|Espagne, Portugal, Maroc~Hiszpania, Portugalia, Maroko|France, Allemagne, Belgique~Francja, Niemcy, Belgia|Brésil, Argentine, Uruguay~Brazylia, Argentyna, Urugwaj
Quel pays a remporté l'Euro masculin 2024 ?|Kto wygrał Euro 2024?|Espagne~Hiszpania|Angleterre~Anglia|France~Francja|Allemagne~Niemcy
`);
// Test inspiré des sujets réels 2027, reformulations et questions originales.
// https://www.alouette.fr/miss-france-2027-questions-candidates-test-culture-generale
// https://www.rtl.fr/culture/medias-people/quiz-miss-france-2027-sauriez-vous-repondre-aux-80-questions-du-test-de-culture-generale-des-31-candidates-7900698679
batch('quiz','miss',`Quelle île antillaise a accueilli le séjour de préparation des candidates 2027 ?|Na której wyspie Antyli przygotowywały się kandydatki 2027?|Saint-Martin~Saint-Martin|Martinique~Martynika|Barbade~Barbados|Cuba~Kuba
Dans quelle ville était prévue la finale Miss France 2027 ?|W którym mieście zaplanowano finał Miss France 2027?|Poitiers~Poitiers|Dijon~Dijon|Caen~Caen|Lille~Lille
Quel nom donne-t-on à un contenu audiovisuel truqué grâce à l'intelligence artificielle ?|Jak nazywa się treść fałszowana z użyciem AI?|Deepfake~Deepfake|Podcast~Podcast|Blockchain~Blockchain|Captcha~Captcha
Quel domaine caractérise le Z Event ?|Z czym związany jest Z Event?|Collecte caritative en direct~Charytatywny streaming|Défilé de mode~Pokaz mody|Tournoi de tennis~Turniej tenisowy|Salon automobile~Targi motoryzacyjne
À quoi sert le verbe anglais « to borrow » ?|Co znaczy angielskie « to borrow »?|Emprunter~Pożyczać od kogoś|Prêter~Pożyczać komuś|Vendre~Sprzedawać|Perdre~Tracić
Quel est le féminin du mot « ambassadeur » ?|Jaka forma żeńska słowa « ambassadeur » jest poprawna?|Ambassadrice~Ambassadrice|Ambassadeure~Ambassadeure|Ambassadeuse~Ambassadeuse|Ambassadienne~Ambassadienne
Un vêtement fabriqué sur mesure par une grande maison relève de quelle spécialité ?|Ubrania szyte na miarę przez dom mody to jaka dziedzina?|Haute couture~Haute couture|Fast fashion~Fast fashion|Prêt-à-porter standard~Gotowa odzież|Friperie~Odzież używana
Quel mot complète la gamme : do ré mi fa sol ... si ?|Który dźwięk uzupełnia gamę: do re mi fa sol ... si?|La~La|Ré~Re|Do~Do|Mi~Mi
Quel nom désigne le journalisme consacré à la vie des célébrités ?|Jak nazywa się dziennikarstwo o życiu celebrytów?|Presse people~Prasa plotkarska|Presse sportive~Prasa sportowa|Presse scientifique~Prasa naukowa|Presse économique~Prasa gospodarcza
Quelle institution française adopte la Déclaration des droits de l'homme et du citoyen en 1789 ?|Jaki organ przyjął Deklarację Praw Człowieka i Obywatela w 1789 r.?|Assemblée nationale constituante~Konstytuanta|Conseil constitutionnel~Rada Konstytucyjna|Sénat impérial~Senat cesarski|Cour de cassation~Sąd Kasacyjny
Qui fut la première femme à recevoir un prix Nobel ?|Kto był pierwszą kobietą z Nagrodą Nobla?|Marie Curie~Maria Skłodowska-Curie|Simone Veil~Simone Veil|Rosa Parks~Rosa Parks|Jane Austen~Jane Austen
Quel est le contraire de « prolixe » ?|Co jest przeciwieństwem francuskiego « prolixe »?|Concis~Zwięzły|Bavard~Gadatliwy|Abondant~Obfity|Verbeux~Wielosłowny
Quel organe fabrique principalement la bile ?|Który organ wytwarza żółć?|Foie~Wątroba|Estomac~Żołądek|Poumon~Płuco|Cœur~Serce
À quelle famille de tissus appartient la soie ?|Do jakiej rodziny włókien należy jedwab?|Fibre naturelle animale~Naturalne włókno zwierzęce|Fibre minérale~Włókno mineralne|Fibre synthétique~Włókno syntetyczne|Fibre végétale~Włókno roślinne
Quel est le passé composé de « elle vient » ?|Jaka jest poprawna forma passé composé od « elle vient »?|Elle est venue~Elle est venue|Elle a venue~Elle a venue|Elle a venu~Elle a venu|Elle est venu~Elle est venu
Quel mot anglais correspond à « environnement » ?|Jak jest po angielsku « środowisko »?|Environment~Environment|Entertainment~Entertainment|Employment~Employment|Equipment~Equipment
Quel nom porte le palais où siège l'Assemblée nationale française ?|Jak nazywa się pałac francuskiego Zgromadzenia Narodowego?|Palais Bourbon~Pałac Burbonów|Palais du Luxembourg~Pałac Luksemburski|Palais de l'Élysée~Pałac Elizejski|Palais Garnier~Pałac Garnier
Quel nom désigne le point de l'orbite terrestre le plus proche du Soleil ?|Jak nazywa się punkt orbity Ziemi najbliżej Słońca?|Périhélie~Peryhelium|Apogée~Apogeum|Aphélie~Aphelium|Équateur~Równik
Suite logique : 3, 6, 12, 24, ... ?|Ciąg: 3, 6, 12, 24, ... ?|48~48|36~36|30~30|60~60
Une tenue coûte 80 €, remise de 25 %. Nouveau prix ?|Ubranie kosztuje 80 €, rabat 25%. Nowa cena?|60 €~60 €|55 €~55 €|65 €~65 €|40 €~40 €
Quel mot est correctement orthographié ?|Które słowo jest poprawnie zapisane po francusku?|Accueil~Accueil|Acceuil~Acceuil|Acueil~Acueil|Accueuil~Accueuil
Quel mot désigne un mot de sens opposé ?|Jak nazywa się słowo o przeciwnym znaczeniu?|Antonyme~Antonim|Synonyme~Synonim|Homonyme~Homonim|Acronyme~Akronim
Une rose des vents indique principalement quoi ?|Co wskazuje róża wiatrów?|Les directions~Kierunki|La température~Temperaturę|L'altitude~Wysokość|La durée~Czas
Quel est le résultat de 15 % de 200 ?|Ile to 15% z 200?|30~30|15~15|20~20|45~45
`);
facts('stars','Quel est le vrai nom de la célébrité % ?','Jak naprawdę nazywa się gwiazda %?',`
Patrick Bruel|Patrick Bruel|Patrick Benguigui
Dany Boon|Dany Boon|Daniel Hamidou
Vin Diesel|Vin Diesel|Mark Sinclair
Bruno Mars|Bruno Mars|Peter Gene Hernandez
P!nk|P!nk|Alecia Moore
Mika|Mika|Michael Holbrook Penniman Jr.
Katy Perry|Katy Perry|Katheryn Hudson
Elton John|Elton John|Reginald Dwight
Whoopi Goldberg|Whoopi Goldberg|Caryn Elaine Johnson
Jamie Foxx|Jamie Foxx|Eric Marlon Bishop
Natalie Portman|Natalie Portman|Neta-Lee Hershlag
Michael Caine|Michael Caine|Maurice Micklewhite
Ben Kingsley|Ben Kingsley|Krishna Bhanji
M. Pokora|M. Pokora|Matthieu Tota
Zazie|Zazie|Isabelle de Truchis de Varennes
Hoshi|Hoshi|Mathilde Gerner
Soprano|Soprano|Saïd M'Roumbaba
Booba|Booba|Élie Yaffa
Grand Corps Malade|Grand Corps Malade|Fabien Marsaud
Gims|Gims|Gandhi Djuna
`);
batch('quiz','stars',`Quel acteur français incarne Assane Diop dans la série Lupin ?|Który francuski aktor gra Assane'a Diopa w serialu Lupin?|Omar Sy~Omar Sy|Kad Merad~Kad Merad|Dany Boon~Dany Boon|Jean Dujardin~Jean Dujardin
Quel chanteur a interprété le titre Je m'en vais ?|Który piosenkarz wykonywał utwór Je m'en vais?|Vianney~Vianney|Kendji Girac~Kendji Girac|Soprano~Soprano|Slimane~Slimane
Quelle actrice a incarné Hermione Granger au cinéma ?|Która aktorka grała Hermionę Granger?|Emma Watson~Emma Watson|Emma Stone~Emma Stone|Jennifer Lawrence~Jennifer Lawrence|Keira Knightley~Keira Knightley
Quel acteur a joué le capitaine Jack Sparrow ?|Który aktor grał kapitana Jacka Sparrowa?|Johnny Depp~Johnny Depp|Orlando Bloom~Orlando Bloom|Brad Pitt~Brad Pitt|Tom Cruise~Tom Cruise
Quelle actrice américaine a joué dans Pretty Woman ?|Która amerykańska aktorka zagrała w Pretty Woman?|Julia Roberts~Julia Roberts|Sandra Bullock~Sandra Bullock|Nicole Kidman~Nicole Kidman|Cameron Diaz~Cameron Diaz
Quel acteur français joue Philippe Abrams dans Bienvenue chez les Ch'tis ?|Który aktor gra Philippe Abrams w Jeszcze dalej niż Północ?|Kad Merad~Kad Merad|Dany Boon~Dany Boon|Jean Dujardin~Jean Dujardin|Omar Sy~Omar Sy
Quel acteur a remporté l'Oscar du meilleur acteur pour The Artist ?|Kto zdobył Oscara za Artystę?|Jean Dujardin~Jean Dujardin|Omar Sy~Omar Sy|Guillaume Canet~Guillaume Canet|Vincent Cassel~Vincent Cassel
Quel acteur a interprété Mr Bean ?|Który aktor gra Jasia Fasolę?|Rowan Atkinson~Rowan Atkinson|Hugh Laurie~Hugh Laurie|John Cleese~John Cleese|Ricky Gervais~Ricky Gervais
Quelle chanteuse a joué dans le film A Star Is Born (2018) ?|Która piosenkarka zagrała w Narodzinach gwiazdy z 2018 r.?|Lady Gaga~Lady Gaga|Rihanna~Rihanna|Madonna~Madonna|Adele~Adele
Quel acteur joue Thor dans les films Marvel ?|Który aktor gra Thora?|Chris Hemsworth~Chris Hemsworth|Chris Evans~Chris Evans|Chris Pratt~Chris Pratt|Tom Hiddleston~Tom Hiddleston
`);
}
{
const truefalse=`1|La lumière du Soleil atteint la Terre en un peu plus de huit minutes.|Światło ze Słońca dociera do Ziemi po nieco ponad ośmiu minutach.
0|Le koala est un ours.|Koala jest niedźwiedziem.
1|La girafe possède sept vertèbres cervicales.|Żyrafa ma siedem kręgów szyjnych.
0|Le Groenland appartient à la Norvège.|Grenlandia należy do Norwegii.
1|Le détroit de Gibraltar sépare l'Europe de l'Afrique.|Cieśnina Gibraltarska oddziela Europę od Afryki.
0|La Terre est la plus grande planète du système solaire.|Ziemia jest największą planetą Układu Słonecznego.
1|Le globe oculaire humain possède une rétine.|Ludzkie oko ma siatkówkę.
0|La chauve-souris est un oiseau.|Nietoperz jest ptakiem.
1|L'hippopotame est un mammifère.|Hipopotam jest ssakiem.
0|Le bambou est un conifère.|Bambus jest drzewem iglastym.
1|Le virus de la grippe est un virus et non une bactérie.|Grypa jest wywoływana przez wirusa, a nie bakterię.
0|Un triangle possède quatre côtés.|Trójkąt ma cztery boki.
1|Une année bissextile ordinaire possède 366 jours.|Rok przestępny ma 366 dni.
0|La langue officielle de la Pologne est le tchèque.|Językiem urzędowym Polski jest czeski.
1|L'Islande possède des volcans actifs.|Islandia ma czynne wulkany.
0|Le Danube traverse Paris.|Dunaj przepływa przez Paryż.
1|Le bois peut flotter sur l'eau.|Drewno może unosić się na wodzie.
0|Le pôle Nord se situe sur le continent antarctique.|Biegun północny leży na Antarktydzie.
1|Le courant électrique s'exprime en ampères.|Natężenie prądu wyraża się w amperach.
0|Le symbole chimique du fer est F.|Symbolem chemicznym żelaza jest F.
1|Le vinaigre contient de l'acide acétique.|Ocet zawiera kwas octowy.
0|Le Sahara est en Amérique du Nord.|Sahara leży w Ameryce Północnej.
1|La tortue marine pond ses œufs à terre.|Żółw morski składa jaja na lądzie.
0|Le chocolat blanc contient des solides de cacao non gras comme le chocolat noir.|Biała czekolada zawiera beztłuszczową masę kakaową jak gorzka.
1|Le lactose est naturellement présent dans le lait.|Laktoza naturalnie występuje w mleku.
0|Un mille-pattes adulte possède nécessairement mille pattes.|Dorosły wij zawsze ma tysiąc nóg.
1|Les abeilles peuvent communiquer par une danse.|Pszczoły mogą komunikować się tańcem.
0|Un pentagone possède six angles.|Pięciokąt ma sześć kątów.
1|L'Antarctique est un continent.|Antarktyda jest kontynentem.
0|Le rugby à XV commence avec onze joueurs par équipe.|W rugby union mecz zaczyna jedenaście osób w każdej drużynie.
1|Les échecs se jouent sur un damier de huit cases sur huit.|Szachy rozgrywa się na planszy 8 na 8.
0|Le marathon réglementaire mesure exactement 40 km.|Maraton ma dokładnie 40 km.
1|L'otarie possède de petits pavillons auriculaires visibles.|Uchatka ma widoczne małżowiny uszne.
0|Le liège est extrait de la pierre.|Korek uzyskuje się z kamienia.
1|Les feuilles de thé proviennent du théier.|Liście herbaty pochodzą z krzewu herbacianego.
0|Un litre représente 100 millilitres.|Litr to 100 mililitrów.
1|Le Canada possède une côte sur l'océan Arctique.|Kanada ma wybrzeże Oceanu Arktycznego.
0|Un cercle possède des sommets.|Okrąg ma wierzchołki.`;
for(const l of truefalse.split('\n')){const [v,fr,pl]=l.split('|');tf(fr,pl,v==='1');}
const numbers=`1969||En quelle année les premiers humains ont-ils marché sur la Lune ?|W którym roku ludzie po raz pierwszy chodzili po Księżycu?
36||Combien de cases possède une grille de 6 sur 6 ?|Ile pól ma plansza 6 na 6?
120|min|Combien de minutes durent deux heures ?|Ile minut trwają dwie godziny?
1000|g|Combien de grammes dans un kilogramme ?|Ile gramów ma kilogram?
60||Combien de cases noires et blanches possède un échiquier si on retire quatre cases ?|Ile pól zostanie na szachownicy po usunięciu czterech?
206||Combien d'os possède généralement le squelette humain adulte ?|Ile kości ma zwykle szkielet dorosłego człowieka?
32||Combien de dents permanentes possède normalement un adulte avec ses dents de sagesse ?|Ile zębów stałych ma dorosły z ósemkami?
365||Combien de jours dans une année non bissextile ?|Ile dni ma rok nieprzestępny?
86400|m|Quel nombre de mètres parcourt-on à la vitesse constante de 1 m/s pendant 24 heures ?|Ile metrów pokonamy w 24 godziny z prędkością 1 m/s?
2000||En quelle année les Jeux olympiques ont-ils eu lieu à Sydney ?|W którym roku odbyły się igrzyska w Sydney?
1924||En quelle année se sont tenus les premiers Jeux olympiques d'hiver à Chamonix ?|W którym roku odbyły się pierwsze zimowe igrzyska w Chamonix?
1876||Quelle année Alexander Graham Bell a-t-il obtenu son brevet américain pour le téléphone ?|W którym roku Bell uzyskał amerykański patent na telefon?
12||Combien de signes traditionnels compte le zodiaque occidental ?|Ile znaków liczy tradycyjny zachodni zodiak?
50||Combien d'États compte les États-Unis ?|Ile stanów mają USA?
7||Combien de couleurs sont traditionnellement distinguées dans l'arc-en-ciel ?|Ile kolorów tradycyjnie wyróżnia się w tęczy?
11||Combien de joueurs une équipe de cricket aligne-t-elle normalement ?|Ilu graczy liczy drużyna krykieta?
42.195|km|Quelle distance exacte en kilomètres pour un marathon ?|Jaki jest dokładny dystans maratonu w kilometrach?
1957||En quelle année le premier Spoutnik a-t-il été lancé ?|W którym roku wystrzelono pierwszego Sputnika?
1792||En quelle année a été proclamée la Première République française ?|W którym roku proklamowano Pierwszą Republikę Francuską?
1863||En quelle année le métro de Londres a-t-il inauguré sa première ligne ?|W którym roku uruchomiono pierwszą linię londyńskiego metra?
1776||En quelle année est adoptée la déclaration d'indépendance américaine ?|W którym roku przyjęto Deklarację Niepodległości USA?
6||Combien de faces possède un cube ?|Ile ścian ma sześcian?
10||Combien de quilles faut-il renverser dans le bowling classique ?|Ile kręgli jest w klasycznym bowlingu?
4||Combien de joueurs au total sur le court en double au badminton ?|Ilu zawodników jest łącznie na korcie w deblu badmintona?
90|°|Quelle mesure fait un angle droit ?|Ile stopni ma kąt prosty?
28||Combien de dominos possède un jeu classique double-six ?|Ile kamieni ma klasyczny zestaw domina double-six?
144||Combien font douze fois douze ?|Ile to dwanaście razy dwanaście?
8||Combien de pattes a une araignée adulte ?|Ile nóg ma dorosły pająk?`;
for(const l of numbers.split('\n')){const [v,u,fr,pl]=l.split('|');estimate(fr,pl,Number(v),u);}
const visuals=`Eiffel_Tower|Tour Eiffel|Wieża Eiffla|Tour Eiffel,Big Ben,Tour de Pise,Burj Khalifa|Wieża Eiffla,Big Ben,Krzywa Wieża,Burdż Chalifa|Une tour métallique construite pour une exposition universelle.|Metalowa wieża zbudowana na wystawę światową.
Colosseum|Colisée|Koloseum|Colisée,Arènes de Nîmes,Panthéon,Taj Mahal|Koloseum,Arena w Nîmes,Panteon,Tadź Mahal|Un amphithéâtre romain.|Rzymski amfiteatr.
Taj_Mahal|Taj Mahal|Tadź Mahal|Taj Mahal,Alhambra,Palais des Doges,Mosquée bleue|Tadź Mahal,Alhambra,Pałac Dożów,Błękitny Meczet|Un mausolée de marbre blanc en Inde.|Mauzoleum z białego marmuru w Indiach.
Sydney_Opera_House|Opéra de Sydney|Opera w Sydney|Opéra de Sydney,Opéra Garnier,Musée Guggenheim Bilbao,Palais de Westminster|Opera w Sydney,Opera Garnier,Muzeum Guggenheima,Pałac Westminsterski|Des voiles blanches sur un port australien.|Białe żagle nad australijskim portem.
Statue_of_Liberty|Statue de la Liberté|Statua Wolności|Statue de la Liberté,Christ Rédempteur,David de Michel-Ange,Le Penseur|Statua Wolności,Chrystus Odkupiciel,Dawid,Myśliciel|Une torche brandie face à New York.|Pochodnia nad Nowym Jorkiem.
Golden_Gate_Bridge|Golden Gate|Golden Gate|Golden Gate,Viaduc de Millau,Pont du Gard,Tower Bridge|Golden Gate,Wiadukt Millau,Pont du Gard,Tower Bridge|Un pont rouge-orange à San Francisco.|Czerwono-pomarańczowy most w San Francisco.
Burj_Khalifa|Burj Khalifa|Burdż Chalifa|Burj Khalifa,Empire State Building,Tokyo Skytree,Tour Montparnasse|Burdż Chalifa,Empire State Building,Tokyo Skytree,Montparnasse|Un gratte-ciel à Dubaï.|Wieżowiec w Dubaju.
Mount_Rushmore|Mont Rushmore|Mount Rushmore|Mont Rushmore,Mont Fuji,Mont Blanc,Mont Olympe|Mount Rushmore, Fudżi,Mont Blanc,Olimp|Quatre visages sculptés dans la roche.|Cztery twarze wykute w skale.
Sagrada_Fam%C3%ADlia|Sagrada Família|Sagrada Família|Sagrada Família,Notre-Dame de Paris,Saint-Pierre de Rome,Westminster Abbey|Sagrada Família,Notre-Dame,Bazylika św. Piotra,Westminster Abbey|Une basilique conçue par Gaudí.|Bazylika zaprojektowana przez Gaudíego.
Tower_Bridge|Tower Bridge|Tower Bridge|Tower Bridge,Pont Charles,Pont du Gard,Golden Gate|Tower Bridge,Most Karola,Pont du Gard,Golden Gate|Un pont à deux tours sur la Tamise.|Most z dwiema wieżami nad Tamizą.
Christ_the_Redeemer_(statue)|Christ Rédempteur|Chrystus Odkupiciel|Christ Rédempteur,Statue de la Liberté,Moai,David|Chrystus Odkupiciel,Statua Wolności,Moai,Dawid|Une statue surplombant Rio de Janeiro.|Posąg górujący nad Rio de Janeiro.
Stonehenge|Stonehenge|Stonehenge|Stonehenge,Carnac,Moai,Pompéi|Stonehenge,Carnac,Moai,Pompeje|Un cercle de pierres en Angleterre.|Kamienny krąg w Anglii.
Machu_Picchu|Machu Picchu|Machu Picchu|Machu Picchu,Angkor Wat,Pétra,Pompéi|Machu Picchu,Angkor Wat,Petra,Pompeje|Une cité inca dans les Andes.|Miasto Inków w Andach.
Great_Wall_of_China|Grande Muraille de Chine|Wielki Mur Chiński|Grande Muraille de Chine,Mur d'Hadrien,Viaduc de Millau,Pont du Gard|Wielki Mur Chiński,Mur Hadriana,Wiadukt Millau,Pont du Gard|Un immense système de fortifications en Asie.|Wielki system fortyfikacji w Azji.
Niagara_Falls|Chutes du Niagara|Wodospad Niagara|Chutes du Niagara,Chutes Victoria,Chutes d'Iguazú,Yosemite|Niagara,Wodospady Wiktorii,Iguazú,Yosemite|À la frontière du Canada et des États-Unis.|Na granicy Kanady i USA.
Grand_Canyon|Grand Canyon|Wielki Kanion|Grand Canyon,Vallée de la Mort,Désert du Namib,Vallée du Nil|Wielki Kanion,Dolina Śmierci,Namib,Dolina Nilu|Une gorge creusée par le Colorado.|Wąwóz wyżłobiony przez Kolorado.
Mount_Fuji|Mont Fuji|Fudżi|Mont Fuji,Mont Blanc,Etna,Kilimandjaro|Fudżi,Mont Blanc,Etna,Kilimandżaro|Un volcan emblématique du Japon.|Symboliczny wulkan Japonii.
Omar_Sy|Omar Sy|Omar Sy|Omar Sy,Jean Dujardin,Kad Merad,Dany Boon|Omar Sy,Jean Dujardin,Kad Merad,Dany Boon|Il incarne Assane Diop dans Lupin.|Gra Assane'a Diopa w Lupinie.
Emma_Watson|Emma Watson|Emma Watson|Emma Watson,Emma Stone,Natalie Portman,Anne Hathaway|Emma Watson,Emma Stone,Natalie Portman,Anne Hathaway|Elle interprétait Hermione Granger.|Grała Hermionę Granger.
Kylian_Mbapp%C3%A9|Kylian Mbappé|Kylian Mbappé|Kylian Mbappé,Thierry Henry,Paul Pogba,Karim Benzema|Kylian Mbappé,Thierry Henry,Paul Pogba,Karim Benzema|Il a remporté le Mondial 2018 avec les Bleus.|Wygrał mundial 2018 z Francją.
Lionel_Messi|Lionel Messi|Lionel Messi|Lionel Messi,Cristiano Ronaldo,Luka Modrić,Harry Kane|Lionel Messi,Cristiano Ronaldo,Luka Modrić,Harry Kane|Il a soulevé la Coupe du monde 2022 avec l'Argentine.|Zdobył mistrzostwo świata 2022 z Argentyną.
Zinedine_Zidane|Zinédine Zidane|Zinédine Zidane|Zinédine Zidane,Didier Deschamps,Laurent Blanc,Patrick Vieira|Zinédine Zidane,Didier Deschamps,Laurent Blanc,Patrick Vieira|Auteur de deux buts en finale du Mondial 1998.|Strzelił dwa gole w finale mundialu 1998.
Taylor_Swift|Taylor Swift|Taylor Swift|Taylor Swift,Adele,Selena Gomez,Dua Lipa|Taylor Swift,Adele,Selena Gomez,Dua Lipa|Son immense tournée s'appelait The Eras Tour.|Jej trasa nazywała się The Eras Tour.
Shakira|Shakira|Shakira|Shakira,Rihanna,Beyoncé,Jennifer Lopez|Shakira,Rihanna,Beyoncé,Jennifer Lopez|Une chanteuse colombienne, née à Barranquilla.|Kolumbijska piosenkarka z Barranquilli.
Dwayne_Johnson|Dwayne Johnson|Dwayne Johnson|Dwayne Johnson,Vin Diesel,Jason Statham,John Cena|Dwayne Johnson,Vin Diesel,Jason Statham,John Cena|Il était surnommé The Rock dans le catch.|W wrestlingu nazywano go The Rock.
Leonardo_DiCaprio|Leonardo DiCaprio|Leonardo DiCaprio|Leonardo DiCaprio,Brad Pitt,Matt Damon,Tom Cruise|Leonardo DiCaprio,Brad Pitt,Matt Damon,Tom Cruise|Il incarnait Jack dans Titanic.|Grał Jacka w Titanicu.
Marion_Cotillard|Marion Cotillard|Marion Cotillard|Marion Cotillard,Audrey Tautou,Léa Seydoux,Eva Green|Marion Cotillard,Audrey Tautou,Léa Seydoux,Eva Green|Oscarisée pour son rôle d'Édith Piaf.|Zdobyła Oscara za rolę Édith Piaf.
Stromae|Stromae|Stromae|Stromae,Gims,Soprano,Vianney|Stromae,Gims,Soprano,Vianney|Son nom de scène est le verlan de maestro.|Pseudonim pochodzi od słowa maestro.
`;
for(const line of visuals.trim().split('\n')){
const [title,fr,pl,f,p,hf,hp]=line.split('|');
const opts=f.split(',').map((x,i)=>[x.trim(),p.split(',')[i].trim()]);
const verified=typeof MYSTERY_PHOTOS!=='undefined'&&MYSTERY_PHOTOS[decodeURIComponent(title)];
if(verified)BANK.push({type:'photo',cat:'photo',fr:'Qui ou quoi se cache sur cette photo ?',pl:'Kto lub co kryje się na zdjęciu?',photo:'photos/'+verified.file,hint:[hf,hp],opts:opts,correct:0,historyKey:'photo49|'+title});
}
}

// R5 : classement éditorial des questions supplémentaires. Les autres restent classiques.
{
 const levels={
  "Combien de minutes dure un match réglementaire de rugby à XV senior, hors arrêts ?": "easy",
  "Combien de cases comporte une grille classique de sudoku ?": "easy",
  "Combien de joueurs sont sur le terrain en début de match de rugby à XV, deux équipes réunies ?": "easy",
  "Combien de cases possède une grille de 6 sur 6 ?": "easy",
  "Combien de minutes durent deux heures ?": "easy",
  "Combien de grammes dans un kilogramme ?": "easy",
  "Combien de cases noires et blanches possède un échiquier si on retire quatre cases ?": "easy",
  "Combien de jours dans une année non bissextile ?": "easy",
  "Combien de signes traditionnels compte le zodiaque occidental ?": "easy",
  "Combien de couleurs sont traditionnellement distinguées dans l'arc-en-ciel ?": "easy",
  "Combien de faces possède un cube ?": "easy",
  "Combien de quilles faut-il renverser dans le bowling classique ?": "easy",
  "Combien de joueurs au total sur le court en double au badminton ?": "easy",
  "Quelle mesure fait un angle droit ?": "easy",
  "Combien font douze fois douze ?": "easy",
  "Combien de pattes a une araignée adulte ?": "easy",
  "Combien de kilomètres séparent en moyenne la Terre et la Lune ?": "hard",
  "Combien de mètres mesure environ le mont Everest au-dessus du niveau de la mer (arrondi au mètre) ?": "hard",
  "Combien de secondes dure une journée de 24 heures ?": "hard",
  "Combien de touches noires possède un piano standard de 88 touches ?": "hard",
  "En quelle année a eu lieu le premier vol motorisé contrôlé des frères Wright ?": "hard",
  "Combien de kilomètres mesure la circonférence équatoriale de la Terre, environ ?": "hard",
  "Quel nombre de mètres parcourt-on à la vitesse constante de 1 m/s pendant 24 heures ?": "hard",
  "En quelle année se sont tenus les premiers Jeux olympiques d'hiver à Chamonix ?": "hard",
  "Quelle année Alexander Graham Bell a-t-il obtenu son brevet américain pour le téléphone ?": "hard",
  "Combien de joueurs une équipe de cricket aligne-t-elle normalement ?": "hard",
  "Quelle distance exacte en kilomètres pour un marathon ?": "hard",
  "En quelle année le premier Spoutnik a-t-il été lancé ?": "hard",
  "En quelle année a été proclamée la Première République française ?": "hard",
  "En quelle année le métro de Londres a-t-il inauguré sa première ligne ?": "hard",
  "Combien de dominos possède un jeu classique double-six ?": "hard",
  "Quelle est la capitale de ce pays : Portugal ?": "easy",
  "Quelle est la capitale de ce pays : Grèce ?": "easy",
  "Quel est le symbole chimique de cet élément : Hélium ?": "easy",
  "Quel est le symbole chimique de cet élément : Néon ?": "easy",
  "Quel est le symbole chimique de cet élément : Calcium ?": "easy",
  "Quel auteur a écrit Les Misérables ?": "easy",
  "Quel auteur a écrit Les Trois Mousquetaires ?": "easy",
  "Quel auteur a écrit Le Tour du monde en quatre-vingts jours ?": "easy",
  "Quel auteur a écrit Notre-Dame de Paris ?": "easy",
  "Quel animal possède une trompe et de grandes oreilles ?": "easy",
  "Quel phénomène fait que la Lune masque le Soleil ?": "easy",
  "Quel arbre donne les glands ?": "easy",
  "Quelle est la capitale de ce pays : Slovénie ?": "hard",
  "Quelle est la capitale de ce pays : Estonie ?": "hard",
  "Quelle est la capitale de ce pays : Lettonie ?": "hard",
  "Quelle est la capitale de ce pays : Lituanie ?": "hard",
  "Quelle est la capitale de ce pays : Ghana ?": "hard",
  "Quelle est la capitale de ce pays : Éthiopie ?": "hard",
  "Quelle est la capitale de ce pays : Équateur ?": "hard",
  "Quelle est la capitale de ce pays : Uruguay ?": "hard",
  "Quelle est la capitale de ce pays : Paraguay ?": "hard",
  "Quelle est la capitale de ce pays : Costa Rica ?": "hard",
  "Quelle est la capitale de ce pays : Cambodge ?": "hard",
  "Quelle est la capitale de ce pays : Laos ?": "hard",
  "Quelle est la capitale de ce pays : Mongolie ?": "hard",
  "Quelle est la capitale de ce pays : Népal ?": "hard",
  "Quelle est la capitale de ce pays : Ouzbékistan ?": "hard",
  "Quelle est la capitale de ce pays : Fidji ?": "hard",
  "Quel est le symbole chimique de cet élément : Potassium ?": "hard",
  "Quel est le symbole chimique de cet élément : Phosphore ?": "hard",
  "Quel est le symbole chimique de cet élément : Argon ?": "hard",
  "Quel est le symbole chimique de cet élément : Silicium ?": "hard",
  "Quel est le symbole chimique de cet élément : Mercure ?": "hard",
  "Quel est le symbole chimique de cet élément : Plomb ?": "hard",
  "Quel est le symbole chimique de cet élément : Étain ?": "hard",
  "Quel est le symbole chimique de cet élément : Fluor ?": "hard",
  "Quel est le symbole chimique de cet élément : Lithium ?": "hard",
  "Quel est le symbole chimique de cet élément : Cobalt ?": "hard",
  "Dans quel pays peut-on visiter le château de Neuschwanstein ?": "hard",
  "Dans quel pays peut-on visiter les chutes de Dettifoss ?": "hard",
  "Dans quel pays peut-on visiter le site de Borobudur ?": "hard",
  "Dans quel pays peut-on visiter les temples de Bagan ?": "hard",
  "Dans quel pays peut-on visiter le parc du Serengeti ?": "hard",
  "Dans quel pays peut-on visiter le site de Teotihuacán ?": "hard",
  "Dans quel pays peut-on visiter le site de Newgrange ?": "hard",
  "Dans quel pays peut-on visiter le monastère de Rila ?": "hard",
  "Dans quel pays peut-on visiter le fort d'Agra ?": "hard",
  "Quel auteur a écrit Le Père Goriot ?": "hard",
  "Quel auteur a écrit Cyrano de Bergerac ?": "hard",
  "Quel auteur a écrit Le Horla ?": "hard",
  "Quel auteur a écrit Le Rouge et le Noir ?": "hard",
  "Quel auteur a écrit Orgueil et Préjugés ?": "hard",
  "Quel auteur a écrit Crime et Châtiment ?": "hard",
  "Quel auteur a écrit Frankenstein ?": "hard",
  "Quel auteur a écrit Les Aventures de Tom Sawyer ?": "hard",
  "Quelle partie de la fleur produit le pollen ?": "hard",
  "Quel est le nom des globules rouges ?": "hard",
  "Quel matériau est fabriqué à partir de la bauxite ?": "hard",
  "Qui réalise le film Avatar ?": "easy",
  "Quel personnage principal apparaît dans Le Roi Lion ?": "easy",
  "Quel personnage principal apparaît dans Ratatouille ?": "easy",
  "Quel personnage principal apparaît dans Monstres et Cie ?": "easy",
  "Quel personnage principal apparaît dans Shrek ?": "easy",
  "Quel personnage principal apparaît dans Dragons ?": "easy",
  "Qui réalise le film Le Voyage de Chihiro ?": "hard",
  "Qui réalise le film La La Land ?": "hard",
  "Qui réalise le film Get Out ?": "hard",
  "Qui réalise le film Parasite ?": "hard",
  "Qui réalise le film Le Pianiste ?": "hard",
  "Qui réalise le film Les Choristes ?": "hard",
  "Qui réalise le film The Grand Budapest Hotel ?": "hard",
  "Qui réalise le film Whiplash ?": "hard",
  "Dans quel sport utilise-t-on un volant ?": "easy",
  "Dans quel sport utilise-t-on un palet sur glace ?": "easy",
  "Dans quel sport utilise-t-on un arc et une cible ?": "easy",
  "Dans quel sport utilise-t-on une perche pour franchir une barre ?": "easy",
  "Dans quel sport utilise-t-on un javelot ?": "easy",
  "Dans quel sport utilise-t-on un kimono et un tatami ?": "easy",
  "Quel tournoi du Grand Chelem se joue sur terre battue ?": "easy",
  "Quel sport est associé au Super Bowl ?": "easy",
  "Quel sport distingue les catégories poids plume et poids lourd ?": "easy",
  "Quel sport utilise un panier placé à 3,05 m ?": "easy",
  "Dans quel sport utilise-t-on une pierre de granite à poignée ?": "hard",
  "Dans quel sport utilise-t-on un cheval et un maillet ?": "hard",
  "Dans quel sport utilise-t-on une table et un filet de 15,25 cm ?": "hard",
  "Dans quel sport réalise-t-on un ollie ?": "hard",
  "Quelle nage commence généralement un 400 m quatre nages ?": "hard",
  "De quel groupe ou artiste s’agit-il : Freddie Mercury était son chanteur ?": "easy",
  "De quel groupe ou artiste s’agit-il : Artiste surnommée la reine de la pop ?": "easy",
  "De quel groupe ou artiste s’agit-il : Duo casqué français composé de Thomas et Guy-Manuel ?": "easy",
  "De quel groupe ou artiste s’agit-il : Groupe suédois composé de deux couples à ses débuts ?": "easy",
  "De quel groupe ou artiste s’agit-il : Groupe de rock dont le chanteur s'appelle Mick Jagger ?": "easy",
  "De quel groupe ou artiste s’agit-il : Artiste belge dont le nom de scène est un verlan de maestro ?": "easy",
  "De quel groupe ou artiste s’agit-il : Chanteur né Jean-Philippe Smet ?": "easy",
  "De quel groupe ou artiste s’agit-il : Artiste née Céline Marie Claudette Dion ?": "easy",
  "De quel groupe ou artiste s’agit-il : Les membres s'appellent Bono, The Edge, Adam et Larry ?": "hard",
  "De quel groupe ou artiste s’agit-il : Chanteur français né Claude Moine ?": "hard",
  "De quel groupe ou artiste s’agit-il : Duo français de DJ composé de Gaspard Augé et Xavier de Rosnay ?": "hard",
  "De quel groupe ou artiste s’agit-il : Chanteur né Farrokh Bulsara ?": "hard",
  "De quel groupe ou artiste s’agit-il : Chanteur français né Ivo Livi ?": "hard",
  "De quel groupe ou artiste s’agit-il : Artiste née Mylène Gautier ?": "hard",
  "De quel groupe ou artiste s’agit-il : Artiste née Alecia Moore ?": "hard",
  "De quel groupe ou artiste s’agit-il : Artiste né Gordon Sumner ?": "hard",
  "De quel groupe ou artiste s’agit-il : Chanteur né David Robert Jones ?": "hard",
  "Quelle plante à baies blanches est suspendue lors des fêtes ?": "easy",
  "Quelle épice donne souvent son parfum aux biscuits de pain d'épices ?": "easy",
  "Quel arbre est traditionnellement décoré à Noël ?": "easy",
  "Dans quel pays la tradition de Santa Lucia est-elle particulièrement célébrée le 13 décembre ?": "hard",
  "Quel personnage dépose les cadeaux en Italie le jour de l'Épiphanie ?": "hard",
  "Quelle pâtisserie de fête est typiquement alsacienne ?": "hard",
  "Quel stade mythique accueille les matchs à domicile du RC Lens ?": "easy",
  "Qui était l'entraîneur de l'équipe de France championne du monde en 1998 ?": "easy",
  "Quel pays a remporté l'Euro masculin 2016 ?": "easy",
  "Quel club surnomme-t-on les Verts dans le championnat français ?": "easy",
  "Quel club est surnommé les Gunners ?": "easy",
  "Quel club espagnol joue historiquement au stade Santiago-Bernabéu ?": "easy",
  "Quel club a pour stade historique Anfield ?": "easy",
  "Quel joueur a inscrit trois buts pour la France en finale du Mondial 2022 ?": "easy",
  "Dans quelle compétition un club soulève-t-il le trophée surnommé La Coupe aux grandes oreilles ?": "easy",
  "Quelle sélection nationale représente ou représentait Kylian Mbappé ?": "easy",
  "Quelle sélection nationale représente ou représentait Lionel Messi ?": "easy",
  "Quelle sélection nationale représente ou représentait Cristiano Ronaldo ?": "easy",
  "Quelle sélection nationale représente ou représentait Erling Haaland ?": "easy",
  "Quelle sélection nationale représente ou représentait Robert Lewandowski ?": "easy",
  "Quelle équipe a remporté la Coupe du monde masculine en 1998 ?": "easy",
  "Quelle équipe a remporté la Coupe du monde masculine en 2018 ?": "easy",
  "Quelle équipe a remporté la Coupe du monde masculine en 2022 ?": "easy",
  "Quelle est la couleur du carton signifiant une expulsion directe ?": "easy",
  "Combien de mi-temps comporte un match ordinaire ?": "easy",
  "Quel poste est autorisé à prendre le ballon à la main dans sa propre surface sous certaines conditions ?": "easy",
  "Comment appelle-t-on trois buts d'un même joueur dans un match ?": "easy",
  "Quel stade accueille habituellement le RC Lens ?": "easy",
  "Quelle équipe joue habituellement au Parc des Princes ?": "easy",
  "Quel est le surnom historique du RC Lens ?": "easy",
  "Quel surnom porte le LOSC ?": "easy",
  "Combien dure un match réglementaire sans arrêts de jeu ?": "easy",
  "Quel défenseur a marqué l'unique but de la finale européenne de 1993 ?": "hard",
  "Quel club était mené 3-0 à la mi-temps de la finale de Ligue des champions 2005, avant de gagner ?": "hard",
  "Quel club a gagné la finale européenne de 1999 avec deux buts dans le temps additionnel ?": "hard",
  "Quel club portugais José Mourinho a-t-il conduit au titre européen en 2004 ?": "hard",
  "Quel club anglais a remporté la finale de la Ligue des champions 2012 à Munich ?": "hard",
  "Quel club a réalisé un triplé championnat, coupe nationale et Ligue des champions en 2023 ?": "hard",
  "Qui a inscrit le troisième but français lors de la finale du Mondial 1998 ?": "hard",
  "Quel pays a remporté la première Coupe du monde masculine, en 1930 ?": "hard",
  "Quel joueur a marqué le but décisif de la finale du Mondial 2010 ?": "hard",
  "Quel joueur a inscrit le but décisif de la finale du Mondial 2014 ?": "hard",
  "Qui a marqué le but en or de la finale de l'Euro 2000 ?": "hard",
  "Quel club français a gagné la Coupe de France masculine en 2002 ?": "hard",
  "Quel club a gagné la Coupe de France 2014 en battant Rennes en finale ?": "hard",
  "Quel joueur a remporté le Ballon d'Or 2006 après le Mondial ?": "hard",
  "Quelle nation a gagné la Coupe du monde féminine 2023 ?": "hard",
  "Quelle sélection nationale représente ou représentait Virgil van Dijk ?": "hard",
  "Quelle sélection nationale représente ou représentait Achraf Hakimi ?": "hard",
  "Quelle sélection nationale représente ou représentait Sadio Mané ?": "hard",
  "Quelle sélection nationale représente ou représentait Didier Drogba ?": "hard",
  "Quelle équipe a remporté la Coupe du monde masculine en 1958 ?": "hard",
  "Quelle équipe a remporté la Coupe du monde masculine en 1966 ?": "hard",
  "Quelle équipe a remporté la Coupe du monde masculine en 1978 ?": "hard",
  "Quelle équipe a remporté la Coupe du monde masculine en 1982 ?": "hard",
  "Quelle équipe a remporté la Coupe du monde masculine en 1990 ?": "hard",
  "Quelle équipe a remporté la Coupe du monde masculine en 2002 ?": "hard",
  "Quelle équipe a remporté la Coupe du monde masculine en 2006 ?": "hard",
  "Quel nom donne-t-on à un contenu audiovisuel truqué grâce à l'intelligence artificielle ?": "easy",
  "À quoi sert le verbe anglais « to borrow » ?": "easy",
  "Quel est le féminin du mot « ambassadeur » ?": "easy",
  "Quel mot complète la gamme : do ré mi fa sol ... si ?": "easy",
  "Quel est le passé composé de « elle vient » ?": "easy",
  "Quel mot anglais correspond à « environnement » ?": "easy",
  "Suite logique : 3, 6, 12, 24, ... ?": "easy",
  "Quel mot est correctement orthographié ?": "easy",
  "Quel mot désigne un mot de sens opposé ?": "easy",
  "Une rose des vents indique principalement quoi ?": "easy",
  "Quelle île antillaise a accueilli le séjour de préparation des candidates 2027 ?": "hard",
  "Dans quelle ville était prévue la finale Miss France 2027 ?": "hard",
  "Quelle institution française adopte la Déclaration des droits de l'homme et du citoyen en 1789 ?": "hard",
  "Quel est le contraire de « prolixe » ?": "hard",
  "Quel organe fabrique principalement la bile ?": "hard",
  "Quel nom porte le palais où siège l'Assemblée nationale française ?": "hard",
  "Quel nom désigne le point de l'orbite terrestre le plus proche du Soleil ?": "hard",
  "Quel acteur français incarne Assane Diop dans la série Lupin ?": "easy",
  "Quelle actrice a incarné Hermione Granger au cinéma ?": "easy",
  "Quel acteur a joué le capitaine Jack Sparrow ?": "easy",
  "Quelle actrice américaine a joué dans Pretty Woman ?": "easy",
  "Quel acteur français joue Philippe Abrams dans Bienvenue chez les Ch'tis ?": "easy",
  "Quel acteur a interprété Mr Bean ?": "easy",
  "Quelle chanteuse a joué dans le film A Star Is Born (2018) ?": "easy",
  "Quel acteur joue Thor dans les films Marvel ?": "easy",
  "Quel est le vrai nom de la célébrité Vin Diesel ?": "hard",
  "Quel est le vrai nom de la célébrité P!nk ?": "hard",
  "Quel est le vrai nom de la célébrité Mika ?": "hard",
  "Quel est le vrai nom de la célébrité Katy Perry ?": "hard",
  "Quel est le vrai nom de la célébrité Whoopi Goldberg ?": "hard",
  "Quel est le vrai nom de la célébrité Jamie Foxx ?": "hard",
  "Quel est le vrai nom de la célébrité Natalie Portman ?": "hard",
  "Quel est le vrai nom de la célébrité Michael Caine ?": "hard",
  "Quel est le vrai nom de la célébrité Ben Kingsley ?": "hard",
  "Quel est le vrai nom de la célébrité Zazie ?": "hard",
  "Quel est le vrai nom de la célébrité Hoshi ?": "hard",
  "Quel est le vrai nom de la célébrité Soprano ?": "hard",
  "Quel est le vrai nom de la célébrité Booba ?": "hard",
  "Quel est le vrai nom de la célébrité Gims ?": "hard",
  "La Terre est la plus grande planète du système solaire.": "easy",
  "La chauve-souris est un oiseau.": "easy",
  "L'hippopotame est un mammifère.": "easy",
  "Un triangle possède quatre côtés.": "easy",
  "Une année bissextile ordinaire possède 366 jours.": "easy",
  "La langue officielle de la Pologne est le tchèque.": "easy",
  "Le Danube traverse Paris.": "easy",
  "Le bois peut flotter sur l'eau.": "easy",
  "Le pôle Nord se situe sur le continent antarctique.": "easy",
  "Le Sahara est en Amérique du Nord.": "easy",
  "Un pentagone possède six angles.": "easy",
  "L'Antarctique est un continent.": "easy",
  "Les échecs se jouent sur un damier de huit cases sur huit.": "easy",
  "Le liège est extrait de la pierre.": "easy",
  "Un litre représente 100 millilitres.": "easy",
  "Un cercle possède des sommets.": "easy",
  "La girafe possède sept vertèbres cervicales.": "hard",
  "Le globe oculaire humain possède une rétine.": "hard",
  "Le bambou est un conifère.": "hard",
  "Le courant électrique s'exprime en ampères.": "hard",
  "Le symbole chimique du fer est F.": "hard",
  "Le vinaigre contient de l'acide acétique.": "hard",
  "Le chocolat blanc contient des solides de cacao non gras comme le chocolat noir.": "hard",
  "Un mille-pattes adulte possède nécessairement mille pattes.": "hard",
  "L'otarie possède de petits pavillons auriculaires visibles.": "hard",
  "Les feuilles de thé proviennent du théier.": "hard",
  "photo49|Eiffel_Tower": "easy",
  "photo49|Statue_of_Liberty": "easy",
  "photo49|Great_Wall_of_China": "easy",
  "photo49|Omar_Sy": "easy",
  "photo49|Emma_Watson": "easy",
  "photo49|Kylian_Mbapp%C3%A9": "easy",
  "photo49|Lionel_Messi": "easy",
  "photo49|Zinedine_Zidane": "easy",
  "photo49|Taylor_Swift": "easy",
  "photo49|Shakira": "easy",
  "photo49|Dwayne_Johnson": "easy",
  "photo49|Leonardo_DiCaprio": "easy",
  "photo49|Golden_Gate_Bridge": "hard",
  "photo49|Mount_Rushmore": "hard",
  "photo49|Sagrada_Fam%C3%ADlia": "hard",
  "photo49|Tower_Bridge": "hard",
  "photo49|Machu_Picchu": "hard",
  "photo49|Mount_Fuji": "hard",
  "photo49|Marion_Cotillard": "hard"
};
 for(const q of BANK)if(!q.level)q.difficulty=levels[q.historyKey||q.fr]||'medium';
}
