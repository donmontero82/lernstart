/* Fremdsprachen für Lernstart: Portugiesisch (Portugal), Italienisch, Englisch (britisch).
   Alles wird gehört, nichts muss gelesen werden.
   Wortzeilen: [id, Bild, Deutsch, Portugiesisch, Italienisch, Englisch, Grad]
   Bild: "j:name" = Foto aus bilder/, "#rrggbb" = Farbklecks, "n:3" = drei Punkte, sonst ein Emoji.
   Grad 1 = häufig und leicht, 2 = etwas schwerer. Portugiesisch und Italienisch mit Artikel, damit das Geschlecht mitgelernt wird. */
var INHALT_SPRACHEN = {
  sprachen: {
    pt: { name: 'Portugiesisch', fl: '🇵🇹', wo: 'Onde está {x}?', zeig: 'Mostra-me {x}.' },
    it: { name: 'Italienisch', fl: '🇮🇹', wo: "Dov'è {x}?", zeig: 'Mostrami {x}.' },
    en: { name: 'Englisch', fl: '🇬🇧', wo: 'Where is the {x}?', zeig: 'Show me {x}.' }
  },
  /* Begrüßen: [id, Gruppe, Deutsch, pt, it, en, Grad]. Gleiche Gruppe = nie zusammen als Auswahl (Ciao heißt Hallo und Tschüss). */
  hallo: [
    ['hallo', 'gruss', 'Hallo', 'Olá', 'Ciao', 'Hello', 1],
    ['danke', 'danke', 'Danke', 'Obrigada', 'Grazie', 'Thank you', 1],
    ['bitte', 'bitte', 'Bitte', 'Por favor', 'Per favore', 'Please', 1],
    ['ja', 'ja', 'Ja', 'Sim', 'Sì', 'Yes', 1],
    ['nein', 'nein', 'Nein', 'Não', 'No', 'No', 1],
    ['morgen', 'morgen', 'Guten Morgen', 'Bom dia', 'Buongiorno', 'Good morning', 2],
    ['nacht', 'nacht', 'Gute Nacht', 'Boa noite', 'Buonanotte', 'Good night', 2],
    ['tschuess', 'gruss', 'Tschüss', 'Adeus', 'Arrivederci', 'Goodbye', 2],
    ['wiegehts', 'wiegehts', 'Wie geht es dir?', 'Como estás?', 'Come stai?', 'How are you?', 2],
    ['sorry', 'sorry', 'Entschuldigung', 'Desculpa', 'Scusa', 'Sorry', 2]
  ],
  tiere: [
    ['katze', 'j:katze', 'Katze', 'o gato', 'il gatto', 'cat', 1],
    ['hund', 'j:hund', 'Hund', 'o cão', 'il cane', 'dog', 1],
    ['fisch', 'j:fisch', 'Fisch', 'o peixe', 'il pesce', 'fish', 1],
    ['maus', 'j:maus', 'Maus', 'o rato', 'il topo', 'mouse', 1],
    ['ente', 'j:ente', 'Ente', 'o pato', "l'anatra", 'duck', 1],
    ['baer', 'j:baer', 'Bär', 'o urso', "l'orso", 'bear', 1],
    ['affe', 'j:affe', 'Affe', 'o macaco', 'la scimmia', 'monkey', 2],
    ['elefant', 'j:elefant', 'Elefant', 'o elefante', "l'elefante", 'elephant', 2],
    ['loewe', 'j:loewe', 'Löwe', 'o leão', 'il leone', 'lion', 2],
    ['tiger', 'j:tiger', 'Tiger', 'o tigre', 'la tigre', 'tiger', 2],
    ['fuchs', 'j:fuchs', 'Fuchs', 'a raposa', 'la volpe', 'fox', 2],
    ['esel', 'j:esel', 'Esel', 'o burro', "l'asino", 'donkey', 2]
  ],
  essen: [
    ['apfel', 'j:apfel', 'Apfel', 'a maçã', 'la mela', 'apple', 1],
    ['banane', 'j:banane', 'Banane', 'a banana', 'la banana', 'banana', 1],
    ['milch', 'j:milch', 'Milch', 'o leite', 'il latte', 'milk', 1],
    ['brot', '🍞', 'Brot', 'o pão', 'il pane', 'bread', 1],
    ['wasser', '💧', 'Wasser', 'a água', "l'acqua", 'water', 1],
    ['tomate', 'j:tomate', 'Tomate', 'o tomate', 'il pomodoro', 'tomato', 2],
    ['kiwi', 'j:kiwi', 'Kiwi', 'o kiwi', 'il kiwi', 'kiwi', 2],
    ['kaese', '🧀', 'Käse', 'o queijo', 'il formaggio', 'cheese', 2],
    ['ei', '🥚', 'Ei', 'o ovo', "l'uovo", 'egg', 2],
    ['erdbeere', '🍓', 'Erdbeere', 'o morango', 'la fragola', 'strawberry', 2]
  ],
  sachen: [
    ['ball', 'j:ball', 'Ball', 'a bola', 'la palla', 'ball', 1],
    ['haus', 'j:haus', 'Haus', 'a casa', 'la casa', 'house', 1],
    ['sonne', 'j:sonne', 'Sonne', 'o sol', 'il sole', 'sun', 1],
    ['mond', 'j:mond', 'Mond', 'a lua', 'la luna', 'moon', 1],
    ['hut', 'j:hut', 'Hut', 'o chapéu', 'il cappello', 'hat', 1],
    ['tuer', 'j:tuer', 'Tür', 'a porta', 'la porta', 'door', 2],
    ['socke', 'j:socke', 'Socke', 'a meia', 'il calzino', 'sock', 2],
    ['lampe', 'j:lampe', 'Lampe', 'o candeeiro', 'la lampada', 'lamp', 2],
    ['kerze', 'j:kerze', 'Kerze', 'a vela', 'la candela', 'candle', 2],
    ['sofa', 'j:sofa', 'Sofa', 'o sofá', 'il divano', 'sofa', 2],
    ['feder', 'j:feder', 'Feder', 'a pena', 'la piuma', 'feather', 2],
    ['leiter', 'j:leiter', 'Leiter', 'a escada', 'la scala', 'ladder', 2]
  ],
  farben: [
    ['rot', '#E53935', 'rot', 'vermelho', 'rosso', 'red', 1],
    ['blau', '#1E6FD9', 'blau', 'azul', 'blu', 'blue', 1],
    ['gelb', '#FDD835', 'gelb', 'amarelo', 'giallo', 'yellow', 1],
    ['gruen', '#43A047', 'grün', 'verde', 'verde', 'green', 1],
    ['schwarz', '#222222', 'schwarz', 'preto', 'nero', 'black', 2],
    ['weiss', '#FFFFFF', 'weiß', 'branco', 'bianco', 'white', 2],
    ['rosa', '#F48FB1', 'rosa', 'cor-de-rosa', 'rosa', 'pink', 2],
    ['orange', '#FB8C00', 'orange', 'laranja', 'arancione', 'orange', 2],
    ['lila', '#8E44AD', 'lila', 'roxo', 'viola', 'purple', 2],
    ['braun', '#795548', 'braun', 'castanho', 'marrone', 'brown', 2]
  ],
  /* Zahlen: [Zahl, pt, it, en] */
  zahlen: [
    [1, 'um', 'uno', 'one'], [2, 'dois', 'due', 'two'], [3, 'três', 'tre', 'three'],
    [4, 'quatro', 'quattro', 'four'], [5, 'cinco', 'cinque', 'five'], [6, 'seis', 'sei', 'six'],
    [7, 'sete', 'sette', 'seven'], [8, 'oito', 'otto', 'eight'], [9, 'nove', 'nove', 'nine'], [10, 'dez', 'dieci', 'ten']
  ],
  koerper: [
    ['nase', '👃', 'Nase', 'o nariz', 'il naso', 'nose', 1],
    ['ohr', '👂', 'Ohr', 'a orelha', "l'orecchio", 'ear', 1],
    ['auge', '👁️', 'Auge', 'o olho', "l'occhio", 'eye', 1],
    ['mund', '👄', 'Mund', 'a boca', 'la bocca', 'mouth', 1],
    ['hand', '✋', 'Hand', 'a mão', 'la mano', 'hand', 2],
    ['fuss', '🦶', 'Fuß', 'o pé', 'il piede', 'foot', 2],
    ['zahn', '🦷', 'Zahn', 'o dente', 'il dente', 'tooth', 2]
  ],
  familie: [
    ['mama', '👩', 'Mama', 'a mãe', 'la mamma', 'mum', 1],
    ['papa', '👨', 'Papa', 'o pai', 'il papà', 'dad', 1],
    ['baby', '👶', 'Baby', 'o bebé', 'il bebè', 'baby', 1],
    ['oma', '👵', 'Oma', 'a avó', 'la nonna', 'grandma', 2],
    ['opa', '👴', 'Opa', 'o avô', 'il nonno', 'grandpa', 2],
    ['maedchen', '👧', 'Mädchen', 'a menina', 'la bambina', 'girl', 2],
    ['junge', '👦', 'Junge', 'o menino', 'il bambino', 'boy', 2]
  ]
};
