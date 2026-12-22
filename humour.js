// Répliques originales, bilingues ; aucun auteur réel attribué.
const HUMOUR={
win:[
['{n}, le cerveau a démarré avant le Wi-Fi !','{n}, mózg wystartował szybciej niż Wi-Fi!'],
['{n} marque ! Quelqu’un a pensé à vérifier ses oreillettes ?','{n} zdobywa punkty! Czy ktoś sprawdził słuchawki?'],
['Bravo {n} ! Même le Père Noël n’a pas été aussi rapide.','Brawo, {n}! Nawet Święty Mikołaj nie był tak szybki.'],
['{n}, une réponse servie plus vite que l’apéritif !','{n}, odpowiedź szybsza niż przystawka!'],
['{n} prend les points. Les autres prennent des notes.','{n} zdobywa punkty. Reszta robi notatki.'],
['{n} ! On applaudit, même si ça nous coûte un peu.','{n}! Bijemy brawo, nawet jeśli trochę boli.'],
['{n}, c’est du très haut niveau de fin de repas !','{n}, to poziom mistrzowski jak na koniec kolacji!'],
['{n} vient de faire chauffer le classement !','{n} właśnie rozgrzewa tabelę wyników!'],
['Bravo {n} ! Le jury, composé de moi-même, est impressionné.','Brawo, {n}! Jury, czyli ja, jest pod wrażeniem.'],
['{n}, le mode turbo est manifestement activé.','{n}, tryb turbo najwyraźniej włączony.'],
['{n} remporte la manche. Le dessert attendra !','{n} wygrywa rundę. Deser może poczekać!'],
['{n}, ça mérite une standing ovation assise.','{n}, to zasługuje na owację na siedząco.'] ],
streak:[
['{n}, {k} victoires de suite ! On a le droit de respirer entre deux réponses ?','{n}, {k} zwycięstw z rzędu! Można złapać oddech między odpowiedziami?'],
['{n} enchaîne : {k} manches gagnées ! Le dictionnaire demande sa démission.','{n} wygrywa {k} rund z rzędu! Słownik składa wypowiedzenie.'],
['Alerte au classement : {n}, {k} victoires consécutives. La concurrence cherche le mode d’emploi.','Alarm w tabeli: {n}, {k} wygranych z rzędu. Konkurencja szuka instrukcji.'],
['{n}, {k} d’affilée ! L’Académie du réveillon te surveille.','{n}, {k} z rzędu! Świąteczna akademia ma cię na oku.'],
['{n}, {k} manches de suite : tu vas finir par négocier un contrat de présentateur.','{n}, {k} wygranych z rzędu: zaraz wynegocjujesz kontrakt prowadzącego.'] ],
none:[
['Personne ? C’était une question, pas une décoration de Noël.','Nikt? To było pytanie, nie ozdoba świąteczna.'],
['Le cerveau collectif est parti chercher du pain.','Zbiorowy mózg poszedł po chleb.'],
['Zéro gagnant. Même les points sont en vacances.','Zero zwycięzców. Nawet punkty są na urlopie.'],
['On va dire que c’était une répétition générale.','Powiedzmy, że to była próba generalna.'],
['Une minute de silence pour cette occasion manquée. Enfin, plutôt deux secondes.','Minuta ciszy dla straconej okazji. A właściwie dwie sekundy.'],
['La bonne nouvelle : personne ne peut accuser son voisin de tricher.','Dobra wiadomość: nikt nie może oskarżyć sąsiada o ściąganie.'],
['Le savoir est en chemin. Il a juste raté la sortie.','Wiedza jest w drodze. Tylko przegapiła zjazd.'],
['Le Père Noël garde les points pour l’instant.','Święty Mikołaj na razie zatrzymuje punkty.'] ],
wrong:[
['{n}, belle tentative ! Le GPS du savoir recalcule.','{n}, dobra próba! GPS wiedzy przelicza trasę.'],
['On était à deux doigts du génie. Deux très grands doigts.','Było o włos od geniuszu. O bardzo gruby włos.'],
['Le bouton fonctionne. Pour la réponse, on poursuit les recherches.','Przycisk działa. Odpowiedzi szukamy dalej.'],
['Une erreur de plus vers la sagesse. Ça se fête !','Kolejny błąd na drodze do mądrości. Czas świętować!'],
['Réponse audacieuse. La réalité n’a pas suivi.','Odważna odpowiedź. Rzeczywistość nie nadążyła.'],
['Le panache est là, les points arriveront.','Styl jest, punkty przyjdą.'],
['Ce n’est pas faux dans un univers parallèle.','W równoległym wszechświecie może to być prawda.'],
['La prochaine est pour toi. Enfin, c’est le plan.','Następne pytanie jest twoje. Taki jest plan.'],
['Le cerveau faisait une petite pause digestive.','Mózg zrobił krótką przerwę na trawienie.'],
['Tu as tenté le coup. Même les grands chefs ratent une crêpe.','Próba była. Nawet najlepsi kucharze przypalają naleśniki.'] ],
wrongStreak:[
['{n}, {k} erreurs de suite parmi tes réponses : bientôt la remontada !','{n}, {k} błędnych odpowiedzi z rzędu: czas na wielki powrót!'],
['{k} erreurs ? Le suspense est parfaitement entretenu.','{k} błędów? Napięcie rośnie idealnie.'],
['{n}, {k} erreurs d’affilée. Le scénario du retour héroïque est prêt.','{n}, {k} błędów z rzędu. Scenariusz bohaterskiego powrotu gotowy.'],
['{k} erreurs. Courage : même les guirlandes finissent par s’allumer !','{k} błędów. Odwagi: nawet lampki w końcu się zapalają!'],
['{n}, {k} réponses manquées : tu laisses du suspense, quel esprit sportif !','{n}, {k} nieudanych odpowiedzi: budujesz napięcie, co za duch sportowy!'] ],
comeback:[
['{n} est de retour ! Le scénario du film était bien écrit.','{n} wraca! Scenariusz filmu był świetnie napisany.'],
['{n}, quelle remontée ! Le suspense était volontaire, évidemment.','{n}, co za powrót! Napięcie było oczywiście zamierzone.'],
['{n} sort du tunnel avec les points sous le bras !','{n} wychodzi z tunelu z punktami pod pachą!'] ],
numeric:[
['Joli pronostic ! La calculatrice prend des notes.','Niezłe oszacowanie! Kalkulator robi notatki.'],
['Un chiffre plein de personnalité.','Liczba z charakterem.'],
['Le nombre était ambitieux. On adore l’ambition.','Liczba była ambitna. Lubimy ambicję.'],
['Au moins, personne ne peut dire que tu n’as pas essayé.','Przynajmniej nikt nie powie, że nie było próby.'] ],
missed:[
['Pas le temps ? Les points ne sont pas partis très loin.','Nie było czasu? Punkty nie uciekły daleko.'],
['Le prochain buzzer sera peut-être le bon.','Następna runda może być twoja.'],
['Une bouchée de dessert vaut parfois une question.','Czasem kęs deseru jest wart pytania.'] ],
quote:[
['Pensée du jour : mieux vaut une bonne réponse tardive qu’une mauvaise très rapide.','Myśl dnia: lepsza dobra odpowiedź późno niż zła błyskawicznie.'],
['Proverbe maison : qui veut gagner des points doit parfois poser sa fourchette.','Domowe przysłowie: kto chce zdobyć punkty, czasem odkłada widelec.'],
['Blague du jour : pourquoi le livre de maths est-il triste ? Parce qu’il a trop de problèmes.','Żart dnia: czemu podręcznik matematyki jest smutny? Bo ma za dużo problemów.'],
['Pensée du réveillon : la culture, c’est comme le fromage, ça se partage.','Świąteczna myśl: wiedza jest jak ser, warto się nią dzielić.'],
['Blague du jour : quel est le comble pour un électricien ? Ne pas être au courant.','Żart dnia: co jest najgorsze dla elektryka? Nie być na bieżąco.'],
['Proverbe maison : le dernier du classement est le premier à pouvoir surprendre.','Domowe przysłowie: ostatni w tabeli może zaskoczyć jako pierwszy.'],
['Pensée du jour : les points s’oublient, les fous rires restent.','Myśl dnia: punkty się zapomina, śmiech zostaje.'],
['Blague du jour : que dit un sapin qui arrive en retard ? Désolé, j’étais dans les branches.','Żart dnia: co mówi spóźniona choinka? Przepraszam, zaplątałam się w gałęzie.'],
['Conseil du jury : le téléphone dans une main, la dignité dans l’autre.','Rada jury: telefon w jednej ręce, godność w drugiej.'],
['Pensée du jour : à Noël, la seule compétition obligatoire concerne les restes du dessert.','Myśl dnia: w święta jedyne obowiązkowe zawody dotyczą resztek deseru.'] ],
end:[
['{n} remporte le show ! Les autres ont gagné le droit de réclamer une revanche.','{n} wygrywa show! Reszta zdobywa prawo do rewanżu.'],
['{n}, champion du jour ! Le trophée est virtuel, mais la frime est bien réelle.','{n}, mistrz dnia! Puchar wirtualny, ale duma prawdziwa.'] ]};

const extraLines={
 "win": [
  [
   "{n} a dégainé si vite que je n’avais pas fini de douter.",
   "{n} odpowiada, a ja jeszcze się zastanawiam."
  ],
  [
   "Bravo, {n} ! On vient de perdre trois experts qui avaient exactement la même réponse après coup.",
   "Brawo, {n}! Trzech ekspertów znało odpowiedź chwilę później."
  ],
  [
   "{n} marque ! J’entends déjà le fameux « j’allais le dire ».",
   "Punkt dla {n}! Już słyszę „właśnie miałem to powiedzieć”."
  ],
  [
   "{n}, tu as révisé en cachette ou tu vis dans le téléphone ?",
   "{n}, tajne lekcje czy mieszkasz w telefonie?"
  ],
  [
   "{n} prend les points. Pour les autres, il reste les chips au paprika.",
   "Punkty dla {n}. Reszcie zostały chipsy paprykowe."
  ],
  [
   "{n}, on avait dit une soirée tranquille. Regarde ce que tu as fait.",
   "{n}, miał być spokojny wieczór. I co teraz?"
  ],
  [
   "Le jury félicite {n}. Le jury aimerait aussi savoir comment.",
   "Jury gratuluje {n}. Chce też wiedzieć, jak to możliwe."
  ],
  [
   "{n}, ton pouce vient de passer professionnel.",
   "{n}, twój kciuk właśnie przeszedł na zawodowstwo."
  ],
  [
   "Point pour {n} ! Le canapé d’en face réclame la vidéo.",
   "Punkt dla {n}! Druga kanapa prosi o powtórkę."
  ],
  [
   "{n}, garde ce regard modeste. Voilà, ça a duré assez longtemps.",
   "{n}, zachowaj tę skromną minę. Dobra, wystarczy."
  ],
  [
   "{n} marque. J’ai vu quelqu’un vérifier si son écran était tactile.",
   "Punkt dla {n}. Ktoś sprawdza, czy ekran jest dotykowy."
  ],
  [
   "{n} a trouvé ! Pour les réclamations, prenez un ticket derrière le sapin.",
   "Brawo, {n}! Reklamacje przyjmujemy za choinką."
  ],
  [
   "{n}, tu viens de gagner le droit de dire « facile » à table.",
   "{n}, teraz możesz powiedzieć przy stole „łatwizna”."
  ],
  [
   "{n} marque ! Le silence des autres est une très jolie forme d’applaudissement.",
   "Punkt dla {n}! Cisza innych to też piękne brawa."
  ],
  [
   "{n}, ton téléphone mérite une place à table.",
   "{n}, twój telefon zasłużył na miejsce przy stole."
  ],
  [
   "On cherchait la réponse. {n} est déjà en train de choisir sa musique d’entrée.",
   "My szukamy odpowiedzi, a {n} już wybiera muzykę na wejście."
  ],
  [
   "{n}, le premier rang te va bien. Attention, il y a beaucoup de candidats.",
   "{n}, pierwszy rząd ci pasuje. Uwaga, chętnych jest wielu."
  ],
  [
   "{n} gagne la manche. Les spécialistes du sujet peuvent rouvrir les yeux.",
   "Rundę wygrywa {n}. Eksperci mogą otworzyć oczy."
  ],
  [
   "{n}, merci de laisser une petite seconde de suspense la prochaine fois.",
   "{n}, następnym razem daj nam sekundę emocji."
  ],
  [
   "Le point va à {n}. L’excuse du téléphone trop lent est déjà réservée.",
   "Punkt dla {n}. Wymówka z wolnym telefonem już zajęta."
  ]
 ],
 "streak": [
  [
   "{n}, {k} de suite ! Le reste de la famille envisage une réunion sans toi.",
   "{n}, już {k} z rzędu! Rodzina planuje naradę bez ciebie."
  ],
  [
   "Encore {n} ! Si ça continue, je vais enregistrer ton prénom en raccourci.",
   "Znowu {n}! Chyba ustawię skrót do twojego imienia."
  ],
  [
   "{n}, {k} victoires de suite. On peut savoir où tu as caché le corrigé ?",
   "{n}, seria {k} zwycięstw. Gdzie jest klucz odpowiedzi?"
  ],
  [
   "{n}, à ce rythme, même le podium va demander une pause.",
   "{n}, w tym tempie nawet podium poprosi o przerwę."
  ],
  [
   "{n} recommence ! Quelqu’un peut changer les piles des autres joueurs ?",
   "Znowu {n}! Kto wymieni baterie u pozostałych?"
  ],
  [
   "{n}, {k} d’affilée. On va finir par te faire jouer avec des moufles.",
   "{n}, już {k} z rzędu. Czas na grube rękawiczki."
  ],
  [
   "Encore {n}. J’ai changé de phrase, j’aimerais bien changer de prénom.",
   "Znowu {n}. Zmieniam zdania, a imię ciągle to samo."
  ],
  [
   "{n}, tu comptes partager les points ou on appelle le notaire ?",
   "{n}, podzielisz się punktami czy wzywamy notariusza?"
  ],
  [
   "{n} poursuit la série. La concurrence poursuit son apéro.",
   "{n} kontynuuje serię. Rywale kontynuują przekąski."
  ],
  [
   "{n}, {k} de suite. Tu vas avoir du mal à expliquer que tu débutes.",
   "{n}, seria {k}. Trudno będzie udawać debiut."
  ],
  [
   "{n}, la prochaine fois, on te donne la télécommande à la place du téléphone.",
   "{n}, następnym razem dostaniesz pilota zamiast telefonu."
  ],
  [
   "Encore {n} ! On a retrouvé le favori. Il est assis sur tous les points.",
   "Znowu {n}! Faworyt siedzi na wszystkich punktach."
  ],
  [
   "{n}, tu peux cligner des yeux. Les autres ont besoin de cette avance.",
   "{n}, możesz mrugnąć. Rywale potrzebują przewagi."
  ],
  [
   "{n}, {k} victoires à la suite. Les négociations pour la deuxième place commencent.",
   "{n}, seria {k} zwycięstw. Czas walczyć o drugie miejsce."
  ],
  [
   "{n}, tu viens de transformer le quiz en spectacle solo.",
   "{n}, quiz właśnie zmienił się w solowy występ."
  ],
  [
   "Encore {n}. Même mon écho commence à trouver ça répétitif.",
   "Znowu {n}. Nawet moje echo ma dość powtórek."
  ]
 ],
 "none": [
  [
   "Personne ? C’est beau, une famille qui se serre les coudes dans l’erreur.",
   "Nikt? Piękna rodzinna solidarność w błędzie."
  ],
  [
   "Pas de gagnant. Le point repart avec moi, je lui avais promis une sortie.",
   "Nikt nie wygrał. Zabieram punkt na spacer."
  ],
  [
   "La bonne réponse était là. Elle a passé une excellente soirée toute seule.",
   "Dobra odpowiedź świetnie bawiła się sama."
  ],
  [
   "J’ai consulté le jury. Il préfère qu’on passe discrètement à la suite.",
   "Jury proponuje dyskretnie przejść dalej."
  ],
  [
   "Tout le monde sèche. On va pouvoir ranger le sèche-cheveux.",
   "Wszystkim zaschło w ustach. Czas na łyk wody."
  ],
  [
   "À cet instant précis, les téléphones sont tous devenus des dessous de verre.",
   "Właśnie wszystkie telefony zmieniły się w podstawki."
  ],
  [
   "La réponse est affichée. Faites tous semblant de la reconnaître.",
   "Odpowiedź na ekranie. Udawajcie, że brzmi znajomo."
  ],
  [
   "Personne ne marque. Au moins, le classement n’a pas eu le vertige.",
   "Bez punktów. Przynajmniej ranking nie dostał zawrotów głowy."
  ],
  [
   "Je garde cette question pour le prochain repas. On verra qui écoute.",
   "Zachowam to pytanie na następny obiad. Zobaczymy, kto słucha."
  ],
  [
   "Là, même avec la mauvaise foi, ça va être compliqué de réclamer le point.",
   "Teraz nawet dobry negocjator nie wywalczy punktu."
  ],
  [
   "J’avais préparé des applaudissements. Je les remets au frais.",
   "Brawa były gotowe. Wracają do lodówki."
  ],
  [
   "Zéro point distribué. La comptabilité vous remercie.",
   "Zero punktów. Księgowość dziękuje."
  ]
 ],
 "comeback": [
  [
   "{n} revient ! On commençait à chercher ton avis de disparition.",
   "{n} wraca! Już szykowaliśmy ogłoszenie o zaginięciu."
  ],
  [
   "{n}, cette fois le doigt et le cerveau étaient sur la même fréquence.",
   "{n}, palec i mózg wreszcie na tej samej fali."
  ],
  [
   "{n} marque ! Le canapé vient de retrouver son capitaine.",
   "Punkt dla {n}! Kanapa odzyskała kapitana."
  ],
  [
   "Retour de {n} ! Ceux qui rigolaient, gardez un peu de souffle.",
   "Wraca {n}! Kto się śmiał, niech oszczędza oddech."
  ],
  [
   "{n}, on appelle ça une remontée. Dans ta version, c’était un échauffement.",
   "{n}, to się nazywa powrót. Podobno wcześniej była rozgrzewka."
  ],
  [
   "{n}, le mode économie d’énergie est enfin désactivé.",
   "{n}, tryb oszczędzania energii wyłączony."
  ]
 ],
 "wrong": [
  [
   "{n}, belle assurance. On attend maintenant la bonne réponse.",
   "{n}, świetna pewność siebie. Teraz czas na dobrą odpowiedź."
  ],
  [
   "Ton pouce a pris une initiative. Reprends la direction.",
   "Kciuk przejął inicjatywę. Odzyskaj kontrolę."
  ],
  [
   "C’était audacieux. Le corrigé est moins aventureux.",
   "Odważnie. Klucz odpowiedzi jest mniej ryzykowny."
  ],
  [
   "La mauvaise case a vraiment un bon service commercial.",
   "Zła odpowiedź ma świetny marketing."
  ],
  [
   "{n}, on va dire que tu testais les autres boutons.",
   "{n}, uznajmy, że to był test przycisków."
  ],
  [
   "Tu étais à une bonne réponse de réussir.",
   "Do sukcesu zabrakło jednej dobrej odpowiedzi."
  ]
 ],
 "wrongStreak": [
  [
   "{n}, on change de stratégie ? Essaie avec l’autre pouce.",
   "{n}, zmiana strategii? Spróbuj drugim kciukiem."
  ],
  [
   "La prochaine bonne réponse va faire un bruit terrible.",
   "Następna dobra odpowiedź narobi hałasu."
  ],
  [
   "{n}, série de {k}. Le suspense a assez duré.",
   "{n}, seria {k}. Wystarczy tych emocji."
  ],
  [
   "Les cases fausses sont toutes cochées dans ton album.",
   "Masz już kolekcję błędnych odpowiedzi."
  ]
 ],
 "missed": [
  [
   "Le temps est passé. Ton doigt attendait un faire-part ?",
   "Czas minął. Palec czekał na zaproszenie?"
  ],
  [
   "Tu peux répondre même si tu mâches.",
   "Możesz odpowiadać nawet podczas jedzenia."
  ],
  [
   "On a perdu le signal entre le canapé et le pouce.",
   "Brak sygnału między kanapą a kciukiem."
  ],
  [
   "Un silence très élégant. Zéro point, mais très élégant.",
   "Elegancka cisza. Zero punktów, ale z klasą."
  ]
 ],
 "numeric": [
  [
   "Joli chiffre. On le garde pour le loto.",
   "Ładna liczba. Zostawmy ją na loterię."
  ],
  [
   "Ton estimation vient de changer de fuseau horaire.",
   "Twój wynik trafił do innej strefy czasowej."
  ],
  [
   "La virgule a pris des vacances ?",
   "Przecinek pojechał na urlop?"
  ],
  [
   "Je vois l’idée. La calculatrice, beaucoup moins.",
   "Rozumiem pomysł. Kalkulator mniej."
  ]
 ],
 "quote": [
  [
   "Petit rappel, « je savais » ne rapporte toujours aucun point.",
   "Przypomnienie, „wiedziałem” nadal nie daje punktów."
  ],
  [
   "Les alliances sont autorisées. Les coups de coude sous la table se voient.",
   "Sojusze są dozwolone. Łokcie pod stołem widać."
  ],
  [
   "À la fin, on comparera les scores et les excuses. Deux podiums différents.",
   "Na koniec porównamy wyniki i wymówki. Dwa różne podia."
  ],
  [
   "Conseil du soir, méfiez-vous de celui qui dit qu’il joue juste pour participer.",
   "Uwaga na tych, którzy grają tylko dla zabawy."
  ],
  [
   "Le jury accepte les réclamations écrites sur un billet de cinquante.",
   "Jury przyjmuje skargi na banknotach pięćdziesięciozłotowych."
  ],
  [
   "On applaudit les premiers. Pour les derniers, on garde une part de gâteau.",
   "Brawa dla najlepszych. Dla ostatnich kawałek ciasta."
  ]
 ],
 "end": [
  [
   "{n} gagne ! Le discours de victoire est limité à la durée du générique.",
   "Wygrywa {n}! Przemowa tylko do końca napisów."
  ],
  [
   "Bravo {n} ! Tu as jusqu’à la prochaine partie pour en parler à tout le monde.",
   "Brawo, {n}! Możesz się chwalić aż do kolejnej gry."
  ],
  [
   "{n} monte sur le podium. Doucement, c’est la table basse.",
   "{n} wchodzi na podium. Ostrożnie, to stolik."
  ],
  [
   "Victoire de {n} ! Les demandes de revanche ont déjà saturé le standard.",
   "Wygrywa {n}! Linia rewanżów jest zajęta."
  ],
  [
   "{n}, profite du titre. Dans cinq minutes tout le monde dira que c’était facile.",
   "{n}, ciesz się tytułem. Za pięć minut wszyscy powiedzą, że było łatwo."
  ],
  [
   "{n}, la coupe est à toi. Pour la remplir, vois avec la cuisine.",
   "{n}, puchar jest twój. O zawartość zapytaj w kuchni."
  ]
 ],
 "road": [
  [
   "Le moniteur a demandé une deuxième pédale de frein. Sur le canapé.",
   "Instruktor poprosił o drugi hamulec. Na kanapie."
  ],
  [
   "Le GPS vient de dire « faites demi-tour ». Il parlait du classement.",
   "GPS mówi „zawróć”. Chodziło o ranking."
  ],
  [
   "Le permis à points, c’est le seul jeu où on préfère ne rien perdre.",
   "Prawo jazdy to gra, w której lepiej nie tracić punktów."
  ],
  [
   "L’inspecteur descend ici. Il dit qu’il préfère finir à pied.",
   "Egzaminator wysiada. Dalej idzie pieszo."
  ],
  [
   "On a vérifié les angles morts. Il y avait trois bonnes réponses dedans.",
   "Sprawdziliśmy martwe pola. Były tam trzy dobre odpowiedzi."
  ],
  [
   "Clignotant à gauche, réponse à droite. Très difficile à suivre.",
   "Kierunkowskaz w lewo, odpowiedź w prawo. Trudno nadążyć."
  ],
  [
   "Le seul bouchon prévu ce soir est entre la cuisine et le canapé.",
   "Jedyny korek dziś jest między kuchnią a kanapą."
  ],
  [
   "Le radar a pris une photo. Tout le monde regardait la réponse du voisin.",
   "Radar zrobił zdjęcie. Wszyscy patrzyli na odpowiedź sąsiada."
  ]
 ]
};
for(const [kind,lines] of Object.entries(extraLines))(HUMOUR[kind]??=[]).push(...lines);
const humourHistory=new Map();
function humourPick(kind,n='',k=0){
 const list=HUMOUR[kind],key='fs-lines-v2-'+kind;
 let recent=humourHistory.get(kind);
 if(!recent){
  try{const saved=JSON.parse(localStorage.getItem(key));if(Array.isArray(saved))recent=saved.filter(i=>Number.isInteger(i)&&list[i])}catch{}
  recent??=[];
 }
 let pool=list.map((_,i)=>i).filter(i=>!recent.includes(i));
 if(!pool.length){
  const last=recent.at(-1);recent=[];
  pool=list.map((_,i)=>i).filter(i=>i!==last||list.length===1);
 }
 const idx=pool[Math.floor(Math.random()*pool.length)];
 recent.push(idx);humourHistory.set(kind,recent);
 try{localStorage.setItem(key,JSON.stringify(recent))}catch{}
 return list[idx].map(s=>s.replace(/\{[nk]\}/g,m=>m==='{n}'?n:String(k)));
}
