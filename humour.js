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
const humourHistory=new Map();
function humourPick(kind,n='',k=0){let a=HUMOUR[kind],recent=humourHistory.get(kind)||[];let pool=a.map((_,i)=>i).filter(i=>!recent.includes(i));if(!pool.length){recent=[];pool=a.map((_,i)=>i)}let idx=pool[Math.floor(Math.random()*pool.length)];humourHistory.set(kind,[...recent,idx]);return a[idx].map(s=>s.replace(/\{[nk]\}/g,m=>m==='{n}'?n:String(k)))}
