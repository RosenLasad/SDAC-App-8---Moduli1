// Cinema in azione - Regia / Storia della regia
// Per aggiungere nuove domande: copia un oggetto domanda, cambia id, question, answers, correct, explanation.
window.CIA_DATA = window.CIA_DATA || { modules: {}, categories: {} };

window.CIA_DATA.categories["storia-della-regia"] = {
  moduleId: "regia",
  id: "storia-della-regia",
  title: "Storia della regia",
  icon: "🎞️",
  description: "Pionieri, scuole, movimenti e passaggi fondamentali della regia cinematografica.",
  levels: {
    1: [
      {
        id: "regia-storia-l1-001",
        question: "Quale autore è spesso associato ai primi esperimenti di cinema fantastico e spettacolare delle origini?",
        answers: ["Sergio Leone", "Alfred Hitchcock", "Stanley Kubrick", "Georges Méliès"],
        correct: 3,
        explanation: "Georges Méliès fu uno dei grandi pionieri del cinema fantastico e degli effetti visivi delle origini."
      },
      {
        id: "regia-storia-l1-002",
        question: "Quale invenzione rese possibile proiettare immagini in movimento davanti a un pubblico?",
        answers: ["Il telegrafo", "La radio", "Il cinematografo", "Il grammofono"],
        correct: 2,
        explanation: "Il cinematografo dei fratelli Lumière permetteva di riprendere e proiettare immagini in movimento, favorendo la nascita dello spettacolo cinematografico."
      },
      {
        id: "regia-storia-l1-003",
        question: "Quale celebre personaggio interpretato da Charlie Chaplin è diventato un simbolo del cinema muto?",
        answers: ["Sherlock Jr.", "Don Chisciotte", "Il Monello", "Charlot"],
        correct: 3,
        explanation: "Charlot, conosciuto anche come The Tramp, è uno dei personaggi più celebri della storia del cinema muto."
      },
      {
        id: "regia-storia-l1-004",
        question: "Quale regista italiano è noto soprattutto per il film La dolce vita?",
        answers: ["Roberto Rossellini", "Luchino Visconti", "Federico Fellini", "Michelangelo Antonioni"],
        correct: 2,
        explanation: "Federico Fellini è uno dei maggiori registi italiani del Novecento e La dolce vita è una delle sue opere più celebri."
      },
      {
        id: "regia-storia-l1-005",
        question: "Quale coppia di fratelli è legata a una delle prime proiezioni pubbliche della storia del cinema, avvenuta a Parigi nel 1895?",
        answers: ["I fratelli Marx", "Paolo e Vittorio Taviani", "Joel ed Ethan Coen", "Auguste e Louis Lumière"],
        correct: 3,
        explanation: "Auguste e Louis Lumière sono associati alla storica proiezione pubblica del 1895, spesso indicata come uno dei momenti simbolici della nascita del cinema."
      },
      {
        id: "regia-storia-l1-006",
        question: "Quale regista italiano ha diretto Amarcord?",
        answers: ["Luchino Visconti", "Ettore Scola", "Roberto Rossellini", "Federico Fellini"],
        correct: 3,
        explanation: "Amarcord è uno dei capolavori di Federico Fellini e rappresenta perfettamente il suo stile autobiografico e visionario."
      },
      {
        id: "regia-storia-l1-007",
        question: "Quale regista è ricordato soprattutto per i film western della trilogia del dollaro?",
        answers: ["John Ford", "Sergio Corbucci", "Sergio Leone", "Sam Peckinpah"],
        correct: 2,
        explanation: "Sergio Leone rivoluzionò il western con uno stile personale, influenzando profondamente il cinema internazionale."
      },
      {
        id: "regia-storia-l1-008",
        question: "In quale Paese nacque il regista Akira Kurosawa?",
        answers: ["Cina", "India", "Giappone", "Corea del Sud"],
        correct: 2,
        explanation: "Akira Kurosawa è uno dei più importanti registi giapponesi e una figura fondamentale del cinema mondiale."
      },
      {
        id: "regia-storia-l1-009",
        question: "Quale regista ha diretto E.T. l'extra-terrestre (E.T. the Extra-Terrestrial)?",
        answers: ["Steven Spielberg", "Robert Zemeckis", "George Lucas", "James Cameron"],
        correct: 0,
        explanation: "Steven Spielberg è uno dei registi più influenti della storia del cinema moderno."
      },
      {
        id: "regia-storia-l1-010",
        question: "Quale regista italiano è famoso per il film Nuovo Cinema Paradiso?",
        answers: ["Dino Risi", "Ermanno Olmi", "Giuseppe Tornatore", "Bernardo Bertolucci"],
        correct: 2,
        explanation: "Giuseppe Tornatore ha conquistato il pubblico internazionale con Nuovo Cinema Paradiso, vincitore dell'Oscar come miglior film straniero."
      }
    ],
    2: [
      {
        id: "regia-storia-l2-001",
        question: "Quale movimento cinematografico italiano del dopoguerra mise al centro luoghi reali, attori non professionisti e storie sociali?",
        answers: ["Espressionismo tedesco", "Nouvelle Vague", "Dogma 95", "Neorealismo"],
        correct: 3,
        explanation: "Il Neorealismo italiano raccontò il dopoguerra con ambienti reali, attenzione sociale e spesso attori non professionisti."
      },
      {
        id: "regia-storia-l2-002",
        question: "Quale film di Roberto Rossellini è considerato una pietra miliare del cinema italiano del dopoguerra?",
        answers: ["Nuovo Cinema Paradiso", "Otto e mezzo", "La dolce vita", "Roma città aperta"],
        correct: 3,
        explanation: "Roma città aperta, realizzato nel 1945, è uno dei titoli fondamentali del cinema italiano del dopoguerra e del Neorealismo."
      },
      {
        id: "regia-storia-l2-003",
        question: "La Nouvelle Vague nacque principalmente in quale Paese?",
        answers: ["Stati Uniti", "Italia", "Francia", "Germania"],
        correct: 2,
        explanation: "La Nouvelle Vague nacque in Francia tra la fine degli anni Cinquanta e l'inizio degli anni Sessanta, rivoluzionando il modo di pensare la regia."
      },
      {
        id: "regia-storia-l2-004",
        question: "Quale film di Vittorio De Sica è uno dei simboli del Neorealismo?",
        answers: ["Otto e mezzo", "C'era una volta il West", "Amarcord", "Ladri di biciclette"],
        correct: 3,
        explanation: "Ladri di biciclette è uno dei film più rappresentativi del Neorealismo e della sua attenzione alla vita quotidiana delle persone comuni."
      },
      {
        id: "regia-storia-l2-005",
        question: "Quale movimento cinematografico tedesco influenzò profondamente l'estetica del cinema mondiale negli anni Venti?",
        answers: ["Espressionismo tedesco", "Realismo poetico", "Cinema Novo", "Free Cinema"],
        correct: 0,
        explanation: "L'Espressionismo tedesco introdusse scenografie deformate, ombre marcate e atmosfere visive che avrebbero influenzato molto cinema successivo."
      },
      {
        id: "regia-storia-l2-006",
        question: "Qual era uno degli obiettivi principali della Nouvelle Vague?",
        answers: ["Rinunciare al montaggio", "Rendere il cinema più personale e libero", "Girare esclusivamente in bianco e nero", "Eliminare completamente gli attori"],
        correct: 1,
        explanation: "I registi della Nouvelle Vague volevano rompere molte convenzioni del cinema tradizionale, privilegiando creatività e libertà espressiva."
      },
      {
        id: "regia-storia-l2-007",
        question: "Perché molti film neorealisti venivano girati in esterni?",
        answers: ["Per ridurre la durata dei film", "Per eliminare la fotografia", "Per evitare il montaggio", "Per mostrare luoghi reali e aumentare il realismo"],
        correct: 3,
        explanation: "Le ambientazioni reali contribuivano a raccontare con autenticità la società italiana del dopoguerra."
      },
      {
        id: "regia-storia-l2-008",
        question: "Quale caratteristica distingue l'Espressionismo tedesco?",
        answers: ["Lunghe scene musicali", "Riprese soltanto in esterni", "Scenografie stilizzate e forti contrasti di luce", "Uso esclusivo del colore"],
        correct: 2,
        explanation: "L'Espressionismo privilegiava immagini fortemente stilizzate per rappresentare emozioni e stati d'animo."
      },
      {
        id: "regia-storia-l2-009",
        question: "Perché il cinema giapponese del dopoguerra attirò l'attenzione internazionale?",
        answers: ["Per la produzione di soli documentari", "Per i musical", "Per l'uso esclusivo degli effetti speciali", "Per la qualità artistica e narrativa dei suoi registi"],
        correct: 3,
        explanation: "Autori come Kurosawa, Ozu e Mizoguchi contribuirono a far conoscere il cinema giapponese in tutto il mondo."
      },
      {
        id: "regia-storia-l2-010",
        question: "Quale movimento francese influenzò profondamente il cinema americano degli anni Sessanta e Settanta?",
        answers: ["Nouvelle Vague", "Espressionismo", "Neorealismo", "Dogma 95"],
        correct: 0,
        explanation: "Molti giovani registi statunitensi si ispirarono alla libertà narrativa della Nouvelle Vague."
      }
    ],
    3: [
      {
        id: "regia-storia-l3-001",
        question: "La Nouvelle Vague francese è nota soprattutto per quale atteggiamento verso il linguaggio cinematografico?",
        answers: ["Ricerca di libertà formale e rottura di molte convenzioni classiche", "Uso esclusivo di grandi studi e scenografie artificiali", "Rifiuto totale del montaggio", "Ritorno rigido al teatro filmato"],
        correct: 0,
        explanation: "La Nouvelle Vague cercò maggiore libertà produttiva e stilistica, rompendo spesso con le regole del cinema classico."
      },
      {
        id: "regia-storia-l3-002",
        question: "Quale regista ha diretto Quarto potere (Citizen Kane)?",
        answers: ["Orson Welles", "John Ford", "Stanley Kubrick", "Alfred Hitchcock"],
        correct: 0,
        explanation: "Orson Welles diresse Quarto potere, film considerato rivoluzionario per regia, fotografia, montaggio e costruzione narrativa."
      },
      {
        id: "regia-storia-l3-003",
        question: "Quale regista giapponese ha realizzato Rashomon (Rashōmon)?",
        answers: ["Yasujirō Ozu", "Hayao Miyazaki", "Kenji Mizoguchi", "Akira Kurosawa"],
        correct: 3,
        explanation: "Akira Kurosawa influenzò profondamente il cinema mondiale, e Rashomon rese celebre una struttura narrativa basata su punti di vista differenti."
      },
      {
        id: "regia-storia-l3-004",
        question: "Quale regista è famoso per la suspense in film come La donna che visse due volte (Vertigo)?",
        answers: ["Francis Ford Coppola", "David Lean", "Alfred Hitchcock", "Martin Scorsese"],
        correct: 2,
        explanation: "Alfred Hitchcock è considerato il maestro della suspense per il suo controllo del punto di vista, delle informazioni e della tensione narrativa."
      },
      {
        id: "regia-storia-l3-005",
        question: "Chi ha diretto 2001: Odissea nello spazio (2001: A Space Odyssey)?",
        answers: ["Ridley Scott", "Stanley Kubrick", "George Lucas", "Steven Spielberg"],
        correct: 1,
        explanation: "Stanley Kubrick rivoluzionò il cinema di fantascienza con un'opera visivamente e concettualmente innovativa."
      },
      {
        id: "regia-storia-l3-006",
        question: "Quale regista ha diretto Il settimo sigillo (Det sjunde inseglet)?",
        answers: ["Carl Theodor Dreyer", "Miloš Forman", "Ingmar Bergman", "Roman Polański"],
        correct: 2,
        explanation: "Ingmar Bergman diresse Il settimo sigillo, uno dei film più celebri del cinema svedese e mondiale."
      },
      {
        id: "regia-storia-l3-007",
        question: "Chi ha diretto Apocalypse Now?",
        answers: ["Brian De Palma", "Oliver Stone", "Martin Scorsese", "Francis Ford Coppola"],
        correct: 3,
        explanation: "Francis Ford Coppola firmò Apocalypse Now, rilettura visionaria e potente del tema della guerra."
      },
      {
        id: "regia-storia-l3-008",
        question: "Quale regista è autore di C'era una volta il West?",
        answers: ["Sergio Corbucci", "Clint Eastwood", "Sergio Leone", "John Sturges"],
        correct: 2,
        explanation: "C'era una volta il West è uno dei grandi western di Sergio Leone e una sintesi del suo stile registico."
      },
      {
        id: "regia-storia-l3-009",
        question: "Chi ha diretto Taxi Driver?",
        answers: ["Michael Cimino", "Woody Allen", "Martin Scorsese", "Sidney Lumet"],
        correct: 2,
        explanation: "Martin Scorsese diresse Taxi Driver, uno dei film simbolo della New Hollywood e del cinema urbano americano."
      },
      {
        id: "regia-storia-l3-010",
        question: "Quale regista ha diretto Il padrino (The Godfather)?",
        answers: ["Francis Ford Coppola", "Brian De Palma", "Stanley Kubrick", "William Friedkin"],
        correct: 0,
        explanation: "Francis Ford Coppola diresse Il padrino, opera fondamentale del cinema americano degli anni Settanta."
      }
    ],
    4: [
      {
        id: "regia-storia-l4-001",
        question: "Perché il cinema sovietico degli anni Venti è importante per la storia della regia?",
        answers: ["Per il ritorno al piano sequenza senza tagli", "Per lo sviluppo teorico e pratico del montaggio", "Per la nascita del cinema digitale", "Per l'invenzione del sonoro stereofonico"],
        correct: 1,
        explanation: "Autori come Ejzenštejn e Vertov contribuirono in modo decisivo alla riflessione sul montaggio come strumento espressivo."
      },
      {
        id: "regia-storia-l4-002",
        question: "Per quale motivo Orson Welles è considerato innovativo come regista?",
        answers: ["Per l'uso creativo della profondità di campo e della narrazione", "Per aver usato solo attori non professionisti", "Per aver creato il primo film a colori", "Per aver inventato il sonoro"],
        correct: 0,
        explanation: "In Quarto potere Welles sperimentò soluzioni visive e narrative che influenzarono profondamente il cinema moderno."
      },
      {
        id: "regia-storia-l4-003",
        question: "Quale caratteristica accomuna molti film di Federico Fellini?",
        answers: ["L'unione tra realtà, memoria e immaginazione", "L'uso esclusivo del bianco e nero", "L'assenza della colonna sonora", "La durata inferiore ai 60 minuti"],
        correct: 0,
        explanation: "Fellini ha sviluppato uno stile personale in cui ricordi, sogni, fantasia e realtà si mescolano in modo riconoscibile."
      },
      {
        id: "regia-storia-l4-004",
        question: "Perché Akira Kurosawa ha influenzato numerosi registi occidentali?",
        answers: ["Perché girava solo in Europa", "Perché lavorava senza sceneggiatura", "Per il linguaggio visivo e la costruzione narrativa", "Perché usava solo effetti digitali"],
        correct: 2,
        explanation: "La forza visiva, il ritmo narrativo e la costruzione dei conflitti nei film di Kurosawa hanno ispirato molti autori internazionali."
      },
      {
        id: "regia-storia-l4-005",
        question: "Quale innovazione rese particolarmente influente la regia di Alfred Hitchcock?",
        answers: ["L'invenzione del sonoro", "L'uso esclusivo dell'improvvisazione", "L'uso della suspense e del punto di vista dello spettatore", "L'eliminazione del montaggio"],
        correct: 2,
        explanation: "Hitchcock costruiva la tensione controllando con precisione ciò che lo spettatore sa, vede e immagina."
      },
      {
        id: "regia-storia-l4-006",
        question: "Perché Sergio Leone è considerato innovativo nella regia del western?",
        answers: ["Per aver eliminato la musica", "Per aver girato tutti i film in studio", "Per aver usato solo una macchina da presa", "Per il ritmo, i primi piani e l'uso espressivo del silenzio"],
        correct: 3,
        explanation: "Leone trasformò il western attraverso tempi dilatati, primi piani intensi, silenzi e un uso drammaturgico della musica."
      },
      {
        id: "regia-storia-l4-007",
        question: "Quale elemento caratterizza spesso la regia di Stanley Kubrick?",
        answers: ["Improvvisazione totale", "Grande controllo formale e precisione visiva", "Assenza di storyboard", "Riprese esclusivamente a mano"],
        correct: 1,
        explanation: "Kubrick è ricordato per il rigore della composizione, la cura della messa in scena e il controllo formale delle immagini."
      },
      {
        id: "regia-storia-l4-008",
        question: "Perché Ingmar Bergman è considerato uno dei grandi autori del cinema mondiale?",
        answers: ["Per la profondità psicologica dei suoi film", "Per aver diretto solo documentari", "Per aver inventato il sonoro", "Per aver girato esclusivamente commedie"],
        correct: 0,
        explanation: "Bergman ha esplorato con grande intensità temi interiori, morali e spirituali, rendendo il volto e il dialogo strumenti centrali della regia."
      },
      {
        id: "regia-storia-l4-009",
        question: "Quale aspetto della regia di Steven Spielberg è spesso apprezzato?",
        answers: ["L'assenza di movimenti di macchina", "La capacità di coinvolgere emotivamente lo spettatore", "Il rifiuto della musica", "L'uso esclusivo del bianco e nero"],
        correct: 1,
        explanation: "Spielberg ha saputo unire spettacolo, ritmo narrativo e forte coinvolgimento emotivo, raggiungendo pubblici molto diversi."
      },
      {
        id: "regia-storia-l4-010",
        question: "Perché Martin Scorsese è considerato uno dei grandi registi contemporanei?",
        answers: ["Per aver lavorato sempre senza sceneggiatura", "Per aver girato solo western", "Per aver eliminato il montaggio", "Per il linguaggio visivo dinamico e la profondità dei personaggi"],
        correct: 3,
        explanation: "Scorsese ha sviluppato uno stile energico e personale, unendo movimenti di macchina, montaggio, musica e personaggi complessi."
      }
    ],
    5: [
      {
        id: "regia-storia-l5-001",
        question: "Nel cinema moderno, cosa indica spesso il concetto di autore riferito al regista?",
        answers: ["L'obbligo di girare solo film autobiografici", "Il fatto che il regista scriva sempre tutte le musiche", "Una forte riconoscibilità dello sguardo, dei temi e delle scelte formali", "La rinuncia a ogni collaborazione con la troupe"],
        correct: 2,
        explanation: "La nozione di regista-autore indica uno sguardo riconoscibile e coerente, espresso attraverso temi, stile, messa in scena e scelte narrative."
      },
      {
        id: "regia-storia-l5-002",
        question: "Perché la politica degli autori è stata importante nella storia della regia?",
        answers: ["Ha imposto il bianco e nero", "Ha eliminato la sceneggiatura", "Ha valorizzato il regista come autore dell'opera", "Ha vietato gli adattamenti"],
        correct: 2,
        explanation: "La politica degli autori ha contribuito a leggere il film come espressione di una visione personale del regista, pur dentro un lavoro collettivo."
      },
      {
        id: "regia-storia-l5-003",
        question: "Perché Quarto potere (Citizen Kane) viene ancora studiato nelle scuole di cinema?",
        answers: ["Perché fu girato senza sceneggiatura", "Perché è stato il primo film a colori", "Perché è il maggior incasso della storia", "Perché ha innovato regia, fotografia, montaggio e narrazione"],
        correct: 3,
        explanation: "Il film è un riferimento fondamentale perché concentra molte innovazioni tecniche e narrative in un'opera coerente e ancora influente."
      },
      {
        id: "regia-storia-l5-004",
        question: "Quale affermazione descrive meglio l'evoluzione della regia nel Novecento?",
        answers: ["La regia riguarda solo gli effetti speciali", "La regia è diventata sempre più uno strumento espressivo e autoriale", "La regia è rimasta invariata fin dalle origini", "La regia ha perso importanza rispetto agli attori"],
        correct: 1,
        explanation: "Nel Novecento il regista è passato sempre più da coordinatore tecnico a figura capace di imprimere una visione personale all'opera."
      },
      {
        id: "regia-storia-l5-005",
        question: "Osservando la storia della regia, cosa accomuna molti grandi registi che hanno cambiato il cinema?",
        answers: ["Hanno sempre lavorato con grandi budget", "Hanno innovato il linguaggio cinematografico influenzando altri autori", "Hanno utilizzato sempre gli stessi attori", "Hanno diretto solo film storici"],
        correct: 1,
        explanation: "I grandi registi sono ricordati soprattutto per aver trasformato il linguaggio del cinema, aprendo possibilità nuove per altri autori."
      },
      {
        id: "regia-storia-l5-006",
        question: "Perché è importante conoscere la storia della regia quando si realizza un film oggi?",
        answers: ["Per evitare qualsiasi innovazione", "Per comprendere le tecniche sviluppate dai grandi autori e usarle consapevolmente", "Per girare solo film storici", "Per copiare i film del passato"],
        correct: 1,
        explanation: "Studiare la storia della regia permette di conoscere strumenti, soluzioni e idee già sperimentate, così da usarle in modo personale e consapevole."
      },
      {
        id: "regia-storia-l5-007",
        question: "Quale affermazione descrive meglio l'influenza dei grandi registi sulle generazioni successive?",
        answers: ["Hanno eliminato i generi cinematografici", "Sono rimaste isolate nel loro periodo storico", "Hanno impedito l'evoluzione del cinema", "Le loro innovazioni sono state reinterpretate e sviluppate da altri autori"],
        correct: 3,
        explanation: "Le innovazioni dei grandi registi diventano spesso materiale vivo: altri autori le studiano, le trasformano e le portano in nuove direzioni."
      },
      {
        id: "regia-storia-l5-008",
        question: "Quando un regista sviluppa uno stile riconoscibile, quale vantaggio offre al suo cinema?",
        answers: ["Garantisce automaticamente il successo commerciale", "Elimina il lavoro del direttore della fotografia", "Permette al pubblico di identificare una visione personale e coerente", "Riduce l'importanza della sceneggiatura"],
        correct: 2,
        explanation: "Uno stile riconoscibile aiuta a percepire il film come parte di un percorso autoriale, anche quando il regista cambia genere o storia."
      },
      {
        id: "regia-storia-l5-009",
        question: "Qual è uno degli obiettivi principali dello studio della storia della regia in una scuola di cinema?",
        answers: ["Imparare soltanto i nomi dei registi", "Comprendere come il linguaggio cinematografico si è evoluto nel tempo", "Memorizzare tutte le date di uscita dei film", "Conoscere esclusivamente il cinema nazionale"],
        correct: 1,
        explanation: "Studiare la storia della regia serve a capire come tecniche, stili e forme narrative siano cambiati e possano ancora essere riutilizzati."
      },
      {
        id: "regia-storia-l5-010",
        question: "Quale atteggiamento dovrebbe avere un futuro regista nei confronti dei grandi maestri del cinema?",
        answers: ["Riprodurre esattamente il loro stile", "Evitare completamente di guardarli", "Limitarsi ai film contemporanei", "Studiare le loro opere per sviluppare una propria visione personale"],
        correct: 3,
        explanation: "Un futuro regista dovrebbe studiare i maestri non per copiarli, ma per capire come hanno costruito il proprio linguaggio e trovare poi una voce personale."
      }
    ]
  }
};
