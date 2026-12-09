// Lerninhalte Lesen und Deutsch, Klasse 1 bis 4 (nur Daten)
const INHALT_LESEN = {
  raetsel: [
    { wort: 'Maus', t: 'Ich bin klein und grau. Ich mag Käse gern. Die Katze jagt mich. Wer bin ich?' },
    { wort: 'Mond', t: 'Ich leuchte in der Nacht. Mal bin ich rund, mal schmal. Wer bin ich?' },
    { wort: 'Milch', t: 'Ich bin weiß. Die Kuh gibt mich. Man trinkt mich zum Frühstück. Was bin ich?' },
    { wort: 'Sonne', t: 'Ich bin gelb und heiß. Ich scheine am Tag. Ohne mich wird es dunkel. Was bin ich?' },
    { wort: 'Socke', t: 'Ich wärme deinen Fuß. Du ziehst mich vor dem Schuh an. Was bin ich?' },
    { wort: 'Sofa', t: 'Ich stehe im Wohnzimmer. Auf mir sitzt man gemütlich. Papa schläft oft auf mir. Was bin ich?' },
    { wort: 'Fisch', t: 'Ich lebe im Wasser. Ich habe Flossen und Schuppen. Ich kann nicht bellen. Was bin ich?' },
    { wort: 'Fuchs', t: 'Ich habe rotes Fell. Mein Schwanz ist buschig. Ich lebe im Wald. Wer bin ich?' },
    { wort: 'Feder', t: 'Ich bin sehr leicht. Vögel haben viele von mir. Damit können sie fliegen. Was bin ich?' },
    { wort: 'Bär', t: 'Ich bin groß und stark. Ich esse gern Honig. Im Winter schlafe ich lange. Wer bin ich?' },
    { wort: 'Ball', t: 'Ich bin rund. Du kannst mich werfen und fangen. Ich rolle weit. Was bin ich?' },
    { wort: 'Banane', t: 'Ich bin gelb und krumm. Affen essen mich gern. Was bin ich?' },
    { wort: 'Apfel', t: 'Ich wachse am Baum. Ich bin rot oder grün. Ich bin rund und knackig. Was bin ich?' },
    { wort: 'Affe', t: 'Ich klettere gut. Ich esse gern Bananen. Ich lebe im Dschungel. Wer bin ich?' },
    { wort: 'Ampel', t: 'Ich stehe an der Straße. Ich habe drei Lichter. Bei Rot musst du warten. Was bin ich?' },
    { wort: 'Tiger', t: 'Ich bin eine große Raubkatze. Ich habe Streifen. Ich lebe in Asien. Wer bin ich?' },
    { wort: 'Tomate', t: 'Ich bin rot und saftig. Man isst mich im Salat. Aus mir macht man Ketchup. Was bin ich?' },
    { wort: 'Tür', t: 'Man öffnet und schließt mich. Ich habe eine Klinke. Du gehst durch mich ins Zimmer. Was bin ich?' },
    { wort: 'Löwe', t: 'Ich bin ein großes Tier. Ich habe eine Mähne. Ich brülle laut. Wer bin ich?' },
    { wort: 'Lampe', t: 'Ich mache Licht. Du schaltest mich an. Ich stehe auf dem Tisch. Was bin ich?' },
    { wort: 'Leiter', t: 'Ich habe viele Sprossen. Man steigt auf mir nach oben. Der Maler braucht mich. Was bin ich?' },
    { wort: 'Hund', t: 'Ich belle laut. Ich wedle mit dem Schwanz. Ich gehe gern spazieren. Wer bin ich?' },
    { wort: 'Haus', t: 'Ich habe ein Dach und Wände. Menschen wohnen in mir. Ich habe Fenster. Was bin ich?' },
    { wort: 'Hut', t: 'Ich sitze auf dem Kopf. Ich schütze vor der Sonne. Der Zauberer trägt mich. Was bin ich?' },
    { wort: 'Katze', t: 'Ich miaue leise. Ich fange Mäuse. Ich schnurre gern. Wer bin ich?' },
    { wort: 'Kerze', t: 'Ich bin aus Wachs. Oben habe ich eine kleine Flamme. Ich werde immer kürzer. Was bin ich?' },
    { wort: 'Kiwi', t: 'Ich bin außen braun und haarig. Innen bin ich grün mit kleinen Kernen. Was bin ich?' },
    { wort: 'Elefant', t: 'Ich bin sehr groß und grau. Ich habe einen langen Rüssel. Meine Ohren sind riesig. Wer bin ich?' },
    { wort: 'Ente', t: 'Ich schwimme auf dem Teich. Ich sage „Quak“. Ich habe einen Schnabel. Wer bin ich?' },
    { wort: 'Esel', t: 'Ich habe lange Ohren. Ich sage „I-A“. Ich trage schwere Lasten. Wer bin ich?' }
  ],

  unsinn: [
    { id: 'sonne-tag', t: 'Die Sonne scheint am Tag.', ja: true, e: 'Am Tag ist es hell, weil die Sonne scheint.' },
    { id: 'fisch-fliegt', t: 'Ein Fisch kann fliegen.', ja: false, e: 'Fische schwimmen im Wasser.' },
    { id: 'kuh-milch', t: 'Kühe geben Milch.', ja: true, e: 'Aus der Milch der Kuh macht man auch Käse.' },
    { id: 'sonne-nacht', t: 'Die Sonne scheint mitten in der Nacht.', ja: false, e: 'Nachts ist es dunkel, dann scheint der Mond.' },
    { id: 'winter-kalt', t: 'Im Winter ist es oft kalt.', ja: true, e: 'Im Winter sinken die Temperaturen.' },
    { id: 'hund-spricht', t: 'Ein Hund kann sprechen wie ein Mensch.', ja: false, e: 'Hunde bellen, aber sie sprechen nicht.' },
    { id: 'auto-raeder', t: 'Ein Auto hat vier Räder.', ja: true, e: 'Die meisten Autos fahren auf vier Rädern.' },
    { id: 'schnee-heiss', t: 'Schnee ist ganz heiß.', ja: false, e: 'Schnee besteht aus gefrorenem Wasser und ist kalt.' },
    { id: 'woche-tage', t: 'Eine Woche hat sieben Tage.', ja: true, e: 'Montag bis Sonntag sind sieben Tage.' },
    { id: 'katze-eier', t: 'Katzen legen Eier.', ja: false, e: 'Katzen bekommen lebende Junge, die Kätzchen.' },
    { id: 'vogel-eier', t: 'Vögel legen Eier.', ja: true, e: 'Aus den Eiern schlüpfen die jungen Vögel.' },
    { id: 'tisch-schule', t: 'Der Tisch läuft allein zur Schule.', ja: false, e: 'Ein Tisch kann nicht laufen, er steht still.' },
    { id: 'eis-sonne', t: 'Eis schmilzt in der Sonne.', ja: true, e: 'Wärme macht aus Eis Wasser.' },
    { id: 'jahr-monate', t: 'Ein Jahr hat nur zwei Monate.', ja: false, e: 'Ein Jahr hat zwölf Monate.' },
    { id: 'stift-schreiben', t: 'Mit einem Stift kann man schreiben.', ja: true, e: 'Mit Stiften schreibt und malt man.' },
    { id: 'zaehne-besen', t: 'Man putzt die Zähne mit einem Besen.', ja: false, e: 'Zähne putzt man mit der Zahnbürste.' },
    { id: 'frosch-teich', t: 'Der Frosch lebt gern am Teich.', ja: true, e: 'Frösche brauchen Wasser zum Leben.' },
    { id: 'kuh-nest', t: 'Die Kuh baut ein Nest im Baum.', ja: false, e: 'Kühe leben auf der Weide und im Stall.' },
    { id: 'biene-honig', t: 'Bienen machen Honig.', ja: true, e: 'Sie sammeln Nektar und machen daraus Honig.' },
    { id: 'sommer-schnee', t: 'Im Sommer fällt meistens Schnee.', ja: false, e: 'Im Sommer ist es warm, Schnee fällt im Winter.' },
    { id: 'fahrrad-raeder', t: 'Ein Fahrrad hat zwei Räder.', ja: true, e: 'Zwei Räder, deshalb muss man das Gleichgewicht halten.' },
    { id: 'schnecke-hase', t: 'Die Schnecke ist schneller als ein Hase.', ja: false, e: 'Schnecken sind sehr langsam, Hasen sind schnell.' },
    { id: 'sommer-see', t: 'Im Sommer baden wir gern im See.', ja: true, e: 'Bei Wärme erfrischt das Wasser.' },
    { id: 'regen-oben', t: 'Der Regen fällt von unten nach oben.', ja: false, e: 'Regen fällt aus den Wolken nach unten.' }
  ],

  texte: [
    {
      id: 'der-ausflug', titel: 'Der Ausflug',
      t: 'Die Klasse 3b fährt heute in den Zoo. Alle Kinder haben Rucksäcke mit Brot und Äpfeln dabei. Der Bus kommt um acht Uhr. Mia sitzt neben Ben am Fenster. Plötzlich fängt es an zu regnen. Frau Kaya holt kleine Regenmäntel aus ihrer Tasche und verteilt sie an alle.',
      fragen: [
        { f: 'Wohin fährt die Klasse?', o: ['In den Zoo', 'Ins Kino', 'An den See'] },
        { f: 'Wer sitzt neben Ben?', o: ['Mia', 'Frau Kaya', 'Emil'] },
        { f: 'Was ist Frau Kaya wahrscheinlich?', o: ['Die Lehrerin der Klasse', 'Die Busfahrerin', 'Mias Schwester'] }
      ]
    },
    {
      id: 'im-schwimmbad', titel: 'Im Schwimmbad',
      t: 'Leon freut sich auf den Samstag. Mit Papa geht er ins Schwimmbad. Er packt Badehose, Handtuch und Shampoo in seine Tasche. Am Eingang steht eine lange Schlange. Leon zieht sich schnell um und springt ins Becken. Das Wasser ist so kalt, dass er kurz quietscht. Nach einer Stunde hat er Hunger und isst eine Brezel.',
      fragen: [
        { f: 'Mit wem geht Leon ins Schwimmbad?', o: ['Mit Papa', 'Mit Oma', 'Mit seinem Freund'] },
        { f: 'Was isst Leon nach dem Schwimmen?', o: ['Eine Brezel', 'Ein Eis', 'Pommes'] },
        { f: 'Wie ist das Schwimmbad am Samstag?', o: ['Es sind viele Leute da', 'Es ist ganz leer', 'Es ist geschlossen'] }
      ]
    },
    {
      id: 'der-schluessel', titel: 'Der Schlüssel',
      t: 'Lina findet auf dem Spielplatz einen Schlüssel. Er hat einen roten Anhänger mit einem Fußball darauf. Lina bringt ihn zu ihrer Mutter. Gemeinsam hängen sie einen Zettel an den Zaun. Am nächsten Tag kommt ein Junge und fragt nach dem Schlüssel. Er strahlt und sagt mehrmals Danke. Lina freut sich, dass sie helfen konnte.',
      fragen: [
        { f: 'Wo findet Lina den Schlüssel?', o: ['Auf dem Spielplatz', 'In der Schule', 'Im Bus'] },
        { f: 'Was hängt am Schlüssel?', o: ['Ein roter Anhänger mit Fußball', 'Ein blaues Band', 'Ein kleines Herz'] },
        { f: 'Warum ist der Junge wohl so froh?', o: ['Er hatte seinen Schlüssel verloren', 'Er hat Geburtstag', 'Er mag Lina nicht'] }
      ]
    },
    {
      id: 'der-geburtstagskuchen', titel: 'Der Geburtstagskuchen',
      t: 'Am Sonntag hat Oma Geburtstag. Jonas und seine Schwester Amira backen einen Schokoladenkuchen. Jonas rührt den Teig, und Amira heizt den Ofen vor. Dann vergessen sie die Zeit und spielen im Kinderzimmer. Plötzlich riecht es in der ganzen Wohnung komisch. Der Kuchen ist ganz schwarz geworden. Die beiden lachen und kaufen schnell einen neuen beim Bäcker.',
      fragen: [
        { f: 'Wer hat Geburtstag?', o: ['Oma', 'Amira', 'Jonas'] },
        { f: 'Was macht Amira beim Backen?', o: ['Sie heizt den Ofen vor', 'Sie rührt den Teig', 'Sie kauft Eier'] },
        { f: 'Was ist schiefgegangen?', o: ['Der Kuchen ist verbrannt', 'Der Teig war zu salzig', 'Der Ofen war kaputt'] }
      ]
    },
    {
      id: 'das-neue-fahrrad', titel: 'Das neue Fahrrad',
      t: 'Emil bekommt zum Geburtstag ein Fahrrad. Es ist blau und hat eine laute Klingel. Papa hält am Anfang den Sattel fest. Emil wackelt und fällt zweimal hin. Beim dritten Versuch fährt er ganz allein bis zur Ecke. Stolz ruft er: „Schau mal, Papa!“ Papa steht weit hinten und klatscht.',
      fragen: [
        { f: 'Welche Farbe hat das Fahrrad?', o: ['Blau', 'Rot', 'Grün'] },
        { f: 'Wie oft fällt Emil hin?', o: ['Zweimal', 'Einmal', 'Dreimal'] },
        { f: 'Was konnte Emil vorher wohl noch nicht?', o: ['Fahrrad fahren', 'Schwimmen', 'Lesen'] }
      ]
    },
    {
      id: 'der-regentag', titel: 'Der Regentag',
      t: 'Es regnet seit dem Morgen. Nele kann nicht auf den Spielplatz gehen. Sie holt Papier und Buntstifte und malt ein Bild. Dann baut sie mit ihrem Bruder Ole eine Höhle aus Decken. Am Nachmittag hört der Regen auf. Ein Regenbogen steht am Himmel, und die beiden laufen nach draußen.',
      fragen: [
        { f: 'Was macht Nele zuerst?', o: ['Sie malt ein Bild', 'Sie baut eine Höhle', 'Sie geht auf den Spielplatz'] },
        { f: 'Wer baut mit Nele die Höhle?', o: ['Ole', 'Papa', 'Eine Freundin'] },
        { f: 'Warum laufen die beiden nach draußen?', o: ['Das Wetter ist besser geworden', 'Sie müssen zur Schule', 'Sie wollen nass werden'] }
      ]
    },
    {
      id: 'der-hamster', titel: 'Der Hamster',
      t: 'Tim hat sich lange einen Hamster gewünscht. Heute holt er mit Mama einen aus dem Tierheim. Er nennt ihn Nuss. Zu Hause richtet Tim den Käfig ein. Er legt Heu, ein Laufrad und ein kleines Häuschen hinein. Am Abend ist Nuss noch nicht zu sehen. Tim ist enttäuscht, aber Mama sagt: „Hamster sind nachts wach.“',
      fragen: [
        { f: 'Wie heißt der Hamster?', o: ['Nuss', 'Heu', 'Rad'] },
        { f: 'Woher kommt der Hamster?', o: ['Aus dem Tierheim', 'Aus dem Garten', 'Von Oma'] },
        { f: 'Warum ist Nuss am Abend nicht zu sehen?', o: ['Er schläft noch, denn er ist nachts wach', 'Er ist weggelaufen', 'Er ist krank'] }
      ]
    },
    {
      id: 'das-pausenbrot', titel: 'Das Pausenbrot',
      t: 'In der großen Pause packt Sara ihre Dose aus. Heute hat sie nur eine Banane dabei. Ihr Freund Yusuf sieht das und gibt ihr die Hälfte von seinem Käsebrot. Sara teilt dafür ihre Banane mit ihm. Beide essen und lachen. Als es klingelt, räumen sie zusammen die Dosen weg.',
      fragen: [
        { f: 'Was hat Sara dabei?', o: ['Eine Banane', 'Ein Käsebrot', 'Einen Apfel'] },
        { f: 'Was gibt Yusuf ab?', o: ['Die Hälfte seines Käsebrots', 'Sein ganzes Brot', 'Seinen Saft'] },
        { f: 'Was zeigt die Geschichte?', o: ['Freunde teilen miteinander', 'Bananen sind besser als Brot', 'Pausen sind sehr kurz'] }
      ]
    }
  ],

  sachtexte: [
    {
      id: 'igel-im-winter', titel: 'Igel im Winter',
      t: 'Im Winter finden Igel kaum noch Futter. Käfer, Würmer und Schnecken verkriechen sich in der Erde. Deshalb halten Igel Winterschlaf. Im Herbst fressen sie sich ein dickes Fettpolster an. Dann bauen sie ein Nest aus Laub und Moos, zum Beispiel unter einem Reisighaufen. Im Winterschlaf schlägt das Herz nur noch sehr langsam. Auch die Körpertemperatur sinkt stark. Erst im Frühling wachen die Igel wieder auf.',
      fragen: [
        { f: 'Warum halten Igel Winterschlaf?', o: ['Sie finden im Winter kaum Futter', 'Sie mögen den Schnee nicht', 'Sie sind im Winter krank'] },
        { f: 'Was tun Igel im Herbst?', o: ['Sie fressen sich ein Fettpolster an', 'Sie fliegen in den Süden', 'Sie graben Vorratskammern'] },
        { f: 'Wozu brauchen Igel das Fettpolster?', o: ['Es gibt ihnen im Winter Energie', 'Es macht sie schneller', 'Es hält das Nest warm'] }
      ]
    },
    {
      id: 'wie-bienen-honig-machen', titel: 'Wie Bienen Honig machen',
      t: 'Bienen sammeln Nektar aus Blüten. Mit ihrem Rüssel saugen sie den süßen Saft auf und speichern ihn in einem Honigmagen. Im Bienenstock geben sie ihn an andere Bienen weiter, die ihn in die Waben füllen. Aus dem Nektar verdunstet Wasser, und er wird dicker. So entsteht Honig. Die Bienen verschließen die Waben mit Wachs. Der Honig ist ihr Vorrat für den Winter. Imker nehmen ihnen nur einen Teil davon weg.',
      fragen: [
        { f: 'Was sammeln Bienen in den Blüten?', o: ['Nektar', 'Wachs', 'Wasser'] },
        { f: 'Womit verschließen die Bienen die Waben?', o: ['Mit Wachs', 'Mit Honig', 'Mit Blättern'] },
        { f: 'Warum nehmen Imker nur einen Teil des Honigs?', o: ['Die Bienen brauchen den Rest als Wintervorrat', 'Der Rest ist zu dünn', 'Sie haben Angst vor den Bienen'] }
      ]
    },
    {
      id: 'der-wasserkreislauf', titel: 'Der Wasserkreislauf',
      t: 'Die Sonne wärmt das Wasser in Meeren, Seen und Flüssen. Ein Teil davon verdunstet und steigt als unsichtbarer Wasserdampf nach oben. In der Höhe ist es kalt. Dort wird der Dampf zu winzigen Wassertropfen, und es entstehen Wolken. Wenn die Tropfen schwer werden, fallen sie als Regen, Schnee oder Hagel zur Erde. Das Wasser versickert im Boden oder fließt in Bäche und Flüsse. Von dort gelangt es wieder ins Meer. Dann beginnt der Kreislauf von vorn.',
      fragen: [
        { f: 'Was bringt das Wasser zum Verdunsten?', o: ['Die Wärme der Sonne', 'Der Wind', 'Der Mond'] },
        { f: 'Was entsteht in der Höhe aus den Wassertropfen?', o: ['Wolken', 'Flüsse', 'Seen'] },
        { f: 'Warum sagt man Kreislauf?', o: ['Das Wasser kommt immer wieder zum Anfang zurück', 'Das Wasser fließt im Kreis um die Sonne', 'Das Wasser bleibt immer im Meer'] }
      ]
    },
    {
      id: 'wie-ein-fahrrad-bremst', titel: 'Wie ein Fahrrad bremst',
      t: 'Bei vielen Fahrrädern zieht man zum Bremsen am Hebel am Lenker. Dadurch wird ein Seil gespannt. Das Seil drückt zwei Bremsklötze aus Gummi gegen die Felge. Die Felge ist der Metallring des Rades. Die Klötze reiben stark an ihr, und das Rad wird langsamer. Bei dieser Reibung entsteht Wärme. Bei Regen ist die Felge nass, und die Klötze rutschen mehr. Dann wird der Bremsweg länger, deshalb sollte man bei Nässe früher bremsen.',
      fragen: [
        { f: 'Woran drücken die Bremsklötze?', o: ['An die Felge', 'An die Kette', 'An den Sattel'] },
        { f: 'Was entsteht beim Bremsen durch die Reibung?', o: ['Wärme', 'Kälte', 'Wasser'] },
        { f: 'Warum sollte man bei Regen früher bremsen?', o: ['Der Bremsweg wird länger', 'Die Bremsen sind dann lauter', 'Das Rad wird schneller'] }
      ]
    },
    {
      id: 'vom-ei-zum-schmetterling', titel: 'Vom Ei zum Schmetterling',
      t: 'Ein Schmetterling beginnt sein Leben als winziges Ei auf einem Blatt. Daraus schlüpft eine Raupe. Die Raupe frisst fast den ganzen Tag Blätter und wächst schnell. Dabei wird ihre Haut zu eng, und sie häutet sich mehrmals. Wenn sie groß genug ist, hängt sie sich auf und wird zur Puppe. In der Puppe verwandelt sich ihr Körper. Nach einigen Wochen schlüpft ein Schmetterling. Er trocknet seine Flügel und fliegt davon.',
      fragen: [
        { f: 'Was schlüpft aus dem Ei?', o: ['Eine Raupe', 'Eine Puppe', 'Ein Schmetterling'] },
        { f: 'Was macht die Raupe fast den ganzen Tag?', o: ['Sie frisst Blätter', 'Sie schläft in der Puppe', 'Sie fliegt von Blüte zu Blüte'] },
        { f: 'Welche Reihenfolge stimmt?', o: ['Ei, Raupe, Puppe, Schmetterling', 'Ei, Puppe, Raupe, Schmetterling', 'Raupe, Ei, Schmetterling, Puppe'] }
      ]
    },
    {
      id: 'der-regenwurm', titel: 'Der Regenwurm',
      t: 'Regenwürmer leben in der Erde. Sie haben keine Augen, aber sie spüren mit der Haut Licht und Erschütterungen. Nachts kommen sie oft an die Oberfläche und ziehen Laub in ihre Gänge. Sie fressen Blätter und Erde. Was sie ausscheiden, ist ein sehr guter Dünger für Pflanzen. Mit ihren Gängen lockern sie außerdem den Boden. So kommen Luft und Wasser leichter zu den Wurzeln. Gärtner freuen sich deshalb über Regenwürmer.',
      fragen: [
        { f: 'Womit spüren Regenwürmer das Licht?', o: ['Mit der Haut', 'Mit den Augen', 'Mit den Ohren'] },
        { f: 'Was lockert den Boden auf?', o: ['Die Gänge der Würmer', 'Die Blätter', 'Der Dünger'] },
        { f: 'Warum freuen sich Gärtner über Regenwürmer?', o: ['Pflanzen wachsen dadurch besser', 'Die Würmer fressen die Blumen', 'Die Würmer machen den Boden hart'] }
      ]
    }
  ],

  schreibung: [
    { id: 'fahrrad', o: ['Fahrrad', 'Farrad', 'Fahrad'], h: 'Fahr und Rad: Fahrrad.' },
    { id: 'wiese', o: ['Wiese', 'Wise', 'Wiehse'], h: 'Das lange i in Wiese schreibt man mit ie.' },
    { id: 'muecke', o: ['Mücke', 'Mükke', 'Müke'], h: 'Nach kurzem Selbstlaut kommt ck: Mücke.' },
    { id: 'katze', o: ['Katze', 'Kaze', 'Katse'], h: 'Nach kurzem Selbstlaut schreibt man tz: Katze.' },
    { id: 'hammer', o: ['Hammer', 'Hamer', 'Hammär'], h: 'Hammer hat ein kurzes a, darum zwei m.' },
    { id: 'strasse', o: ['Straße', 'Strasse', 'Strase'], h: 'Nach langem a schreibt man ß: Straße.' },
    { id: 'fuss', o: ['Fuß', 'Fus', 'Fuss'], h: 'Nach langem u schreibt man ß: Fuß.' },
    { id: 'kaefer', o: ['Käfer', 'Kefer', 'Käfa'], h: 'Käfer schreibt man mit ä. Das ist ein Merkwort.' },
    { id: 'raeuber', o: ['Räuber', 'Reuber', 'Räubär'], h: 'Raub gehört dazu, darum äu: Räuber.' },
    { id: 'baeume', o: ['Bäume', 'Beume', 'Bäme'], h: 'Ein Baum, viele Bäume. Aus au wird äu.' },
    { id: 'hund', o: ['Hund', 'Hunt', 'Hundt'], h: 'Verlängere: Hunde. Also mit d.' },
    { id: 'berg', o: ['Berg', 'Berk', 'Perg'], h: 'Verlängere: Berge. Also mit g.' },
    { id: 'zahn', o: ['Zahn', 'Zan', 'Zaan'], h: 'Zahn hat ein stummes h nach dem langen a.' },
    { id: 'uhr', o: ['Uhr', 'Uhrr', 'Uuhr'], h: 'Uhr schreibt man mit h, das merkt man sich einfach.' },
    { id: 'nummer', o: ['Nummer', 'Numer', 'Nummar'], h: 'Nach kurzem u kommt hier mm: Nummer.' },
    { id: 'stuhl', o: ['Stuhl', 'Stul', 'Stuhel'], h: 'Stuhl hat ein Dehnungs-h: das u klingt lang.' },
    { id: 'schnee', o: ['Schnee', 'Schne', 'Schnehe'], h: 'Das lange e in Schnee schreibt man doppelt: ee.' },
    { id: 'blume', o: ['Blume', 'Blumme', 'Bluhme'], h: 'Blume hat ein langes u und nur ein m.' },
    { id: 'lied', o: ['Lied', 'Lihd', 'Liet'], h: 'Verlängere: Lieder. Das lange i schreibt man ie.' },
    { id: 'ziege', o: ['Ziege', 'Zige', 'Zieke'], h: 'Verlängere: Ziegen. Also ie und g.' },
    { id: 'bruecke', o: ['Brücke', 'Brükke', 'Brüke'], h: 'Nach kurzem ü kommt ck: Brücke.' },
    { id: 'mittag', o: ['Mittag', 'Mitag', 'Mitach'], h: 'Mitte und Tag: Mittag mit tt, am Ende g.' },
    { id: 'kissen', o: ['Kissen', 'Kisen', 'Kießen'], h: 'Kurzes i, darum ss: Kissen.' },
    { id: 'fleisch', o: ['Fleisch', 'Fleich', 'Flaisch'], h: 'Fleisch schreibt man mit ei, nicht mit ai.' },
    { id: 'lehrer', o: ['Lehrer', 'Lerer', 'Lehrär'], h: 'Lehren und Lehrer haben ein Dehnungs-h.' },
    { id: 'geld', o: ['Geld', 'Gelt', 'Geldt'], h: 'Verlängere: Gelder. Also mit d.' },
    { id: 'wald', o: ['Wald', 'Walt', 'Waldt'], h: 'Verlängere: Wälder. Also mit d.' },
    { id: 'tag', o: ['Tag', 'Tak', 'Taag'], h: 'Verlängere: Tage. Also mit g.' },
    { id: 'bett', o: ['Bett', 'Bet', 'Bätt'], h: 'Bett hat ein kurzes e, darum tt. Mehrzahl: Betten.' },
    { id: 'stern', o: ['Stern', 'Schtern', 'Stärn'], h: 'Am Wortanfang schreibt man st, auch wenn man sch spricht.' },
    { id: 'pferd', o: ['Pferd', 'Pfert', 'Ferd'], h: 'Verlängere: Pferde. Also mit d.' },
    { id: 'schere', o: ['Schere', 'Schehre', 'Schäre'], h: 'Schere hat ein langes e, aber ohne h und ohne ee.' },
    { id: 'muetze', o: ['Mütze', 'Müze', 'Mütse'], h: 'Nach kurzem Selbstlaut schreibt man tz: Mütze.' },
    { id: 'vogel', o: ['Vogel', 'Fogel', 'Vokel'], h: 'Vogel schreibt man mit V. Das ist ein Merkwort, wie Vater und viel.' },
    { id: 'spass', o: ['Spaß', 'Spas', 'Spass'], h: 'Nach langem a schreibt man ß: Spaß.' },
    { id: 'freund', o: ['Freund', 'Freunt', 'Froind'], h: 'Verlängere: Freunde. Also mit d und eu.' }
  ],

  wortarten: [
    { id: 'hund-bellt', satz: 'Der Hund bellt laut.', wort: 'bellt', art: 'Verb' },
    { id: 'kinder-lachen', satz: 'Die Kinder lachen viel.', wort: 'lachen', art: 'Verb' },
    { id: 'lena-singt', satz: 'Lena singt ein Lied.', wort: 'singt', art: 'Verb' },
    { id: 'junge-rennt', satz: 'Der Junge rennt zum Tor.', wort: 'rennt', art: 'Verb' },
    { id: 'wir-backen', satz: 'Wir backen einen Kuchen.', wort: 'backen', art: 'Verb' },
    { id: 'sonne-scheint', satz: 'Die Sonne scheint am Morgen.', wort: 'scheint', art: 'Verb' },
    { id: 'mama-liest', satz: 'Mama liest ein Buch.', wort: 'liest', art: 'Verb' },
    { id: 'zug-faehrt', satz: 'Der Zug fährt schnell.', wort: 'fährt', art: 'Verb' },
    { id: 'ich-schreibe', satz: 'Ich schreibe einen Brief.', wort: 'schreibe', art: 'Verb' },
    { id: 'katze-springt', satz: 'Die Katze springt auf den Zaun.', wort: 'springt', art: 'Verb' },
    { id: 'ben-trinkt', satz: 'Ben trinkt ein Glas Milch.', wort: 'trinkt', art: 'Verb' },
    { id: 'voegel-fliegen', satz: 'Die Vögel fliegen nach Süden.', wort: 'fliegen', art: 'Verb' },
    { id: 'katze-sofa', satz: 'Die Katze schläft auf dem Sofa.', wort: 'Katze', art: 'Nomen' },
    { id: 'apfel-tisch', satz: 'Der Apfel liegt auf dem Tisch.', wort: 'Apfel', art: 'Nomen' },
    { id: 'schwester-bild', satz: 'Meine Schwester malt ein Bild.', wort: 'Schwester', art: 'Nomen' },
    { id: 'garten-blume', satz: 'Im Garten blüht eine Blume.', wort: 'Blume', art: 'Nomen' },
    { id: 'bus-schule', satz: 'Der Bus fährt zur Schule.', wort: 'Bus', art: 'Nomen' },
    { id: 'himmel-regenbogen', satz: 'Am Himmel steht ein Regenbogen.', wort: 'Regenbogen', art: 'Nomen' },
    { id: 'papa-suppe', satz: 'Papa kocht heute eine Suppe.', wort: 'Suppe', art: 'Nomen' },
    { id: 'kind-ball', satz: 'Das Kind spielt mit dem Ball.', wort: 'Ball', art: 'Nomen' },
    { id: 'vogel-dach', satz: 'Ein Vogel sitzt auf dem Dach.', wort: 'Vogel', art: 'Nomen' },
    { id: 'eis-sommer', satz: 'Wir essen Eis im Sommer.', wort: 'Sommer', art: 'Nomen' },
    { id: 'lehrerin-geschichte', satz: 'Die Lehrerin liest eine Geschichte vor.', wort: 'Geschichte', art: 'Nomen' },
    { id: 'mond-scheint', satz: 'Der Mond scheint hell.', wort: 'Mond', art: 'Nomen' },
    { id: 'wasser-kalt', satz: 'Das Wasser ist kalt.', wort: 'kalt', art: 'Adjektiv' },
    { id: 'roter-ball', satz: 'Der rote Ball rollt weg.', wort: 'rote', art: 'Adjektiv' },
    { id: 'suppe-heiss', satz: 'Die Suppe ist heiß.', wort: 'heiß', art: 'Adjektiv' },
    { id: 'kleiner-hund', satz: 'Ein kleiner Hund läuft vorbei.', wort: 'kleiner', art: 'Adjektiv' },
    { id: 'turm-hoch', satz: 'Der Turm ist hoch.', wort: 'hoch', art: 'Adjektiv' },
    { id: 'banane-gelb', satz: 'Die Banane ist gelb.', wort: 'gelb', art: 'Adjektiv' },
    { id: 'warme-jacke', satz: 'Das Mädchen trägt eine warme Jacke.', wort: 'warme', art: 'Adjektiv' },
    { id: 'elefant-gross', satz: 'Der Elefant ist sehr groß.', wort: 'groß', art: 'Adjektiv' },
    { id: 'nacht-dunkel', satz: 'Die Nacht ist dunkel.', wort: 'dunkel', art: 'Adjektiv' },
    { id: 'neuer-lehrer', satz: 'Wir haben einen neuen Lehrer.', wort: 'neuen', art: 'Adjektiv' },
    { id: 'kuchen-suess', satz: 'Der Kuchen ist süß.', wort: 'süß', art: 'Adjektiv' },
    { id: 'eis-lecker', satz: 'Das Eis ist lecker.', wort: 'lecker', art: 'Adjektiv' }
  ]
};
