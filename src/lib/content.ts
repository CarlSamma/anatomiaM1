// Contenuti didattici basati sulla lezione della Professoressa Botti

import { Module, GlossaryTerm } from './types';

export const modules: Module[] = [
  {
    id: 'locomotore',
    title: 'Apparato Locomotore',
    description: 'Scheletro, articolazioni e muscoli degli arti del cavallo',
    icon: '🦴',
    color: '#2D6A4F',
    sections: [
      {
        id: 'locomotore-1-1',
        title: 'Scheletro e Articolazioni',
        content: `Lo scheletro del cavallo è costituito da ossa che formano la struttura portante del corpo. Le articolazioni permettono il movimento tra le ossa.

**Componenti principali:**
- Osso lungo (diatrele): parte centrale dell'osso con epifisi alle estremità
- Osso breve: forma cubica, presente nelle vertebre
- Osso piatto: protegge strutture vitali come il cranio
- Osso sesamoideo: incastonato nei tendini

**Tipi di articolazioni:**
- Sinartrosi: articolazioni immobili ( suture del cranio )
- Anfiartrosi: articolazioni semimobili ( sinfisi pubica )
- Diartrosi: articolazioni mobili sinoviali`,
        keyPoints: [
          'Diatrele = osso lungo con epifisi',
          'Sinartrosi = immobile',
          'Diartrosi = sinoviale mobile'
        ]
      },
      {
        id: 'locomotore-1-2',
        title: 'Muscoli del Tronco',
        content: `I muscoli del tronco si dividono in muscoli superficiali e profondi.

**Muscoli superficiali del dorso:**
- Trapezio
- Latissimo del dorso
- Gluteo superficiale

**Muscoli profondi:**
- Sopraspinoso
- Sottospinato
- Piccolo rotondo
- Grande rotondo
- Coracobrachiale

**Azioni:**
- Estensori della spalla: sottospinato, piccolo rotondo, grande rotondo, coracobrachiale
- Flessori della spalla: sopraspinato, deltoide`,
        keyPoints: [
          'Gluteo medio = muscolo più sviluppato della groppa',
          'Gli estensori sono laterali, i flessori sono mediali'
        ]
      },
      {
        id: 'locomotore-1-3',
        title: 'Arto Toracico (Anteriore)',
        content: `L'arto toracico del cavallo comprende braccio, avambraccio e mano.

**Parti dell'arto toracico:**
1. **Braccio**: parte prossimale, base scheletrica = omero (parallelo allo sterno)
2. **Gomito**: articolazione omero-radio-ulnare
3. **Avambraccio**: radio e ulna
4. **Mano**: carpo, metacarpo, dito (3 falangi)

**Punti di repere ossei:**
- Tubercolo maggiore dell'omero
- Tuberosità deltoidea dell'omero
- Epicondili laterale e mediale
- Tuberosità dell'olecrano (punta del gomito)
- Osso accessorio del carpo (caudalmente palpabile)
- Sesamoidi prossimali (nodello)

**Innervazione:** Plesso brachiale (C6-T2)`,
        keyPoints: [
          'Omero parallelo allo sterno',
          'Sesamoidi = nodello',
          'Plesso brachiale: C6, C7, T1, T2'
        ]
      },
      {
        id: 'locomotore-1-4',
        title: 'Arto Pelvico (Posteriore)',
        content: `L'arto pelvico è la parte propulsiva del cavallo, realmente articolato al tronco.

**Parti dell'arto pelvico:**
1. **Coscia**: femore
2. **Ginocchio**: patella/rotula (craniale), poplite (caudale)
3. **Gamba**: tibia e fibula
4. **Piede**: tarso, metatarso, dito

**Punti di repere:**
- Spina iliaca anteroventrale
- Gran trocantere
- Patella/rotula
- Condili femorali
- Cresta tibiale
- Tuberosità calcaneale

**Caratteristiche speciali del cavallo:**
- Duplice inserzione del bicipite femorale e semitendinoso (sacrale + ischiatica) = groppa rotonda
- Corda femorometatarsica: mantiene funzionalmente solidali femorotibiale e tibioastragalica

**Innervazione:** Plesso lombare (L4-L6) e plesso sacrale (L6-S2)`,
        keyPoints: [
          'Arto pelvico = parte propulsiva',
          'Groppa rotonda per duplice inserzione sacrale',
          'Corda femorometatarsica unisce articolazioni'
        ]
      },
      {
        id: 'locomotore-1-5',
        title: 'Biomeccanica e Andature',
        content: `Il cavallo presenta modificazioni evolutive importanti negli arti.

**Evoluzione dell'arto:**
- Unguligradi: appoggio sull'unghia (zoccolo)
- Nel cavallo è rimasto solo il 3° dito
- Metacarpale/metatarsale principale = terzo
- Secondo e quarto metacarpale = vestigiali (bottoncini ossei)

**Zoccolo:**
- Corrisponde all'unghia umana
- Protegge la terza falange
- Permette alte andature

**Andature del cavallo:**
- Passo: 4 tempi
- trotto: 2 tempi
- Galoppo: 3 tempi

**Briglia radiale (avambraccio):** struttura contenitiva che trattiene il tendine del flessore digitale superficiale`,
        keyPoints: [
          'Cavallo unguligrado = appoggio sullo zoccolo',
          'Zoccolo = unghia della terza falange',
          'Terzo dito = unico sviluppato'
        ]
      }
    ]
  },
  {
    id: 'cardiovascolare',
    title: 'Sistema Cardiovascolare',
    description: 'Arterie, vene e circolazione del sangue nel cavallo',
    icon: '❤️',
    color: '#8B7355',
    sections: [
      {
        id: 'cardio-2-1',
        title: 'Aorta e Rami Principali',
        content: `L'aorta è la principale arteria del corpo. Origina dal ventricolo sinistro del cuore.

**Decorso dell'aorta:**
1. Aorta ascendente → dà arterie coronarie (nutritizie del cuore)
2. Arco dell'aorta → Tronco brachio-cefalico + Arterie carotidi
3. Aorta discendente → toracica → addominale

**Tronco brachio-cefalico** origina:
- Arterie succlavie (dx e sx)
- Tronco bicarotico

**Arterie parietali** (pareti):
- Intercostali
- Lombari

**Arterie viscerali** (organi):
- Arterie gastriche
- Mesenterica craniale e caudale
- Renali
- Testicolari/Ovariche`,
        keyPoints: [
          'Arterie coronarie = uniche nutritizie del cuore',
          'Tronco brachio-cefalico: succlavie + bicarotico',
          'Parietali = pareti, Viscerali = organi'
        ]
      },
      {
        id: 'cardio-2-2',
        title: 'Arterie degli Arti',
        content: `L'irrorazione degli arti avviene attraverso un tronco arterioso quasi continuo.

**Arto toracico:**
- Arteria succlavia → ascellare → brachiale → radiale → digitale palmare
- Tronco assile dell'arto

**Arto pelvico:**
- Aorta addominale → iliaca esterna → femorale → poplitea → tibiale
- Arterie digitali plantari (equini) derivano principalmente dalla tibiale caudale

**Caratteristiche negli equini:**
- Tibiale caudale più sviluppata della safena
- Sistema digitale assicurato dalla tibiale caudale`,
        keyPoints: [
          'Tronco assile = quasi continuo',
          'Equini: tibiale caudale > safena',
          'Arterie digitali plantari = terzo dito'
        ]
      },
      {
        id: 'cardio-2-3',
        title: 'Vene e Ritorno Venoso',
        content: `Il sangue refluo torna al cuore attraverso il sistema venoso.

**Vena cava craniale:**
- Origina dalla confluenza delle vene giugulari e succlavie
- Forma le vene brachiocefaliche

**Vena cava caudale:**
- Riceve sangue da tutti i distretti corporei
- Formata dalla confluenza progressiva delle vene satellite delle arterie

**Vene degli arti:**
- Satellite dell'arteria omonima
- Formano reti venose profonde e superficiali

**Sistema della safena (arto pelvico):**
- Contribuisce al ritorno venoso distale
- Nei cavalli ha calibro minore rispetto ad altre specie`,
        keyPoints: [
          'Vena cava craniale: giugulari + succlavie',
          'Vene satellite delle arterie',
          'Safena: calibro minore negli equini'
        ]
      }
    ]
  },
  {
    id: 'nervoso',
    title: 'Sistema Nervoso',
    description: 'Neuroni, encefalo, midollo spinale e sistema nervoso autonomo',
    icon: '🧠',
    color: '#52796F',
    sections: [
      {
        id: 'nervoso-3-1',
        title: 'Tessuto Nervoso',
        content: `Il tessuto nervoso è formato da neuroni e cellule di nevroglia.

**Neurone:**
- Unità morfologica e funzionale
- Proprietà: irritabilità (percepisce stimoli) e conducibilità (trasmette impulsi)
- Cellula stabile: non si rigenera

**Parti del neurone:**
- Corpo cellulare (pirenoforo)
- Dendriti: ricevono stimoli (centripeti)
- Assone: trasmette (centrifugo)

**Tipi di neuroni:**
- Unipolari (solo assone, embrionali)
- Bipolari: orecchio interno, mucosa olfattiva
- Pseudo-unipolari: sensitivi spinali
- Multopolari: motori

**Neuroglia:**
- Funzione: sostegno, trofismo, protezione
- Non ha capacità irritativa/conducibile`,
        keyPoints: [
          'Neurone = unità funzionale del tessuto nervoso',
          'Dendriti = centripeti, Assone = centrifugo',
          'Neuroglia = sostegno, non si rigenera'
        ]
      },
      {
        id: 'nervoso-3-2',
        title: 'Encefalo e Midollo Spinale',
        content: `Il sistema nervoso centrale comprende encefalo e midollo spinale.

**Encefalo:**
- Cervello (telencefalo)
- Diencefalo (talamo, ipotalamo)
- Mesencefalo
- Cervelletto (metencefalo)
- Bulbo (mielencefalo)

**Midollo spinale:**
- Contenuto nel canale vertebrale
- In continuità con l'encefalo
- Presenta midollo cervicale allargato (intumescenza cervicale)
- Cono midollare = terminazione

**Sostanza grigia:**
- Corna dorsali (sensitive)
- Colonna intermedio-laterale (viscerale)
- Corne ventrale (motorie)`,
        keyPoints: [
          'Encefalo = contenuto nella cavità cranica',
          'Midollo nel canale vertebrale',
          'Sostanza grigia: dorsale=sensitiva, ventrale=motoria'
        ]
      },
      {
        id: 'nervoso-3-3',
        title: 'Meningi e Liquido Cerebrospinale',
        content: `Le meningi proteggono encefalo e midollo spinale.

**Le tre meningi (dall'esterno):**
1. **Dura madre**: fibrosa, esterna
   - Spinale: circondata da spazio epidurale (con grasso)
   - Encefalica: fusa con periostio cranico
   
2. **Aracnoide**: intermedia, con villi aracnoidei
   - Villi = riassorbono liquor nei seni venosi
   
3. **Pia madre**: intima, adesa alle strutture nervose

**Liquido cerebrospinale (liquor):**
- Riempie spazio subaracnoideo
- Prodotto dai plessi corioidei
- Protegge meccanicamente SNC
- Permette galleggiamento del SNC`,
        keyPoints: [
          'Dura madre: esterna, fibrosa',
          'Spazio epidurale = dove si inietta anestetico locale',
          'Liquor = protegge il SNC'
        ]
      },
      {
        id: 'nervoso-3-4',
        title: 'Nervi Spinali e Plessi',
        content: `I nervi spinali originano dal midollo spinale e innervano tutto il corpo.

**Nervi spinali:**
- 8 cervicali (C1-C8), 18 toracici (T1-T18), 6 lombari (L1-L6), 5 sacrali (S1-S5), coccigei
- Fuoriescono dai fori intervertebrali
- Ogni nervo ha radice dorsale (sensitiva + ganglio) e ventrale (motoria)

**Plessi principali:**
- Plesso brachiale (arto toracico): C6-T2
- Plesso lombare (arto pelvico craniale): L4-L6
- Plesso sacrale (arto pelvico caudale): L6-S2

**Nervo ischiatico:**
- Più voluminoso del corpo
- Si divide in peroneo comune e tibiale
- Innerva tutto l'arto pelvico`,
        keyPoints: [
          'Radice dorsale = sensitiva con ganglio',
          'Radice ventrale = motoria',
          'Nervo ischiatico: peroneo + tibiale'
        ]
      },
      {
        id: 'nervoso-3-5',
        title: 'Sistema Nervoso Autonomo',
        content: `Il sistema nervoso autonomo controlla le funzioni involontarie.

**Componenti:**
- Simpatico (toracolombare): fuga, reazione
- Parasimpatico (romboencefalico + sacrale): recupero

**Arco riflesso autonomo:**
- Sempre 2 neuroni (pregangliare + ganglio)
- Il secondo neurone nel ganglio
- Fibra post-gangliare raggiunge l'organo

**Organi bersaglio:**
- Muscolatura liscia
- Muscolo cardiaco
- Ghiandole

**Nervo vago (X):**
- Cranico più lungo
- Parasimpatico romboencefalico
- Dall testa all'ingresso della pelvi
- Innerva visceri toraco-addominali`,
        keyPoints: [
          'Autonomo: simpatico = reazione, parasimpatico = recupero',
          'Sempre 2 neuroni nel sistema autonomo',
          'Vago: parasimpatico-romboencefalico più lungo'
        ]
      }
    ]
  },
  {
    id: 'sensi',
    title: 'Organi di Senso',
    description: 'Occhio, orecchio, gusto e olfatto nel cavallo',
    icon: '👁️',
    color: '#1B4332',
    sections: [
      {
        id: 'sensi-4-1',
        title: 'L\'Occhio',
        content: `Il bulbo oculare presenta tre tonache e mezzi rifrangenti.

**Tonache (dall'esterno):**
1. **Tonaca fibrosa** (esterna):
   - Cornea (trasparente, anteriore)
   - Sclera (biancastra, posteriore)

2. **Tonaca vascolare** (media):
   - Corioidea (posterIore, pigmentata)
   - Corpo ciliare (con muscolo ciliare)
   - Iride (diaframma regolabile)

3. **Tonaca nervosa** (interna):
   - Retina: parte cieca + parte ottica
   - Neuroni a catena: bastoncelli (crepuscolo) + coni (colori)

**Contenuto del bulbo:**
- Umore acqueo (camere anteriore/posteriore)
- Cristallino (lente)
- Corpo vitreo (sostanza gelatinosa)

**Tappeto lucido:** area riflettente nella corioidea di cavalli, ruminanti, carnivori (assente nel maiale)`,
        keyPoints: [
          'Tonache: fibrosa → vascolare → nervosa',
          'Bastoncelli = visione crepuscolare',
          'Tappeto lucido = luminescenza notturna'
        ]
      },
      {
        id: 'sensi-4-2',
        title: 'L\'Orecchio - Apparato Vestibolococleare',
        content: `L'apparato vestibolo-cocleare presiede all'udito e all'equilibrio.

**Orecchio interno:**
- Labirinto osseo (chiocciola + vestibolo + canali semicircolari)
- Labirinto membranoso (continuazione del labirinto osseo)
- Endolinfa e perilinfa

**Coclea (udito):**
- Organo del Corti = recettore uditivo
- Cellule ciliate = neuroni bipolari

**Vestibolo (equilibrio):**
- Macule e otoliti
- Canali semicircolari (3, perpendicolari)

**Nervo vestibolococleare (VIII):**
- Fibre cocleari (udito)
- Fibre vestibolari (equilibrio)`,
        keyPoints: [
          'Coclea = udito',
          'Vestibolo = equilibrio',
          'VIII = vestibolococleare'
        ]
      },
      {
        id: 'sensi-4-3',
        title: 'Recettori Gustativi e Olfattivi',
        content: `Gli organi sensoriali secondari non hanno neuroni propri ma ricevono innervazione.

**Calici gustativi:**
- Nelle papille della cavità orale e faringea
- Cellule gustative con peli gustativi
- Innervati da: facciale (VII), glossofaringeo (IX), vago (X)
- Organi sensoriali secondari

**Mucosa olfattiva:**
- Riveste fondo delle cavità nasali
- Cellule olfattive = neuroni bipolari (primari!)
- Assoni passano attraverso lamina cribrosa dell'etmoide
- Nervo olfattivo (I) = tanti filuzzi nervosi`,
        keyPoints: [
          'Calici gustativi = secondari',
          'Neuroni olfattivi = bipolari, primari',
          'Etmoide: lamina cribrosa per nervo olfattivo'
        ]
      }
    ]
  }
];

export const quizData = [
  {
    id: 'quiz-locomotore',
    moduleId: 'locomotore',
    title: 'Quiz - Apparato Locomotore',
    questions: [
      {
        id: 'q1',
        type: 'multiple-choice' as const,
        question: 'Quale tra queste NON è una caratteristica del cavallo?',
        options: ['unguligrado', 'digitigrado', 'plantigrado', 'mammifero'],
        correctAnswer: 'digitigrado',
        explanation: 'Il cavallo è unguligrado, appoggia sullo zoccolo. I carnivori sono digitigradi, i primati sono plantigradi.'
      },
      {
        id: 'q2',
        type: 'multiple-choice' as const,
        question: 'Qual è la base scheletrica del braccio?',
        options: ['Femore', 'Omero', 'Radio', 'Ulna'],
        correctAnswer: 'Omero',
        explanation: 'Il braccio è la parte prossimale dell\'arto toracico con base scheletrica l\'omero, posizionato parallelamente allo sterno.'
      },
      {
        id: 'q3',
        type: 'multiple-choice' as const,
        question: 'Da quali nervi è formato il plesso brachiale?',
        options: ['C1-C3', 'C4-T1', 'C6-T2', 'L1-L4'],
        correctAnswer: 'C6-T2',
        explanation: 'Il plesso brachiale negli equini è dato dai rami ventrali di C6, C7, T1 e T2.'
      },
      {
        id: 'q4',
        type: 'multiple-choice' as const,
        question: 'Cosa determina la groppa rotonda del cavallo?',
        options: ['Muscolo gluteo medio', 'Duplice inserzione sacrale di bicipite femorale e semitendinoso', 'Struttura del sacro', 'Articolazione dell\'anca'],
        correctAnswer: 'Duplice inserzione sacrale di bicipite femorale e semitendinoso',
        explanation: 'La duplice inserzione (sacrale + ischiatica) dei muscoli glutei determina la caratteristica groppa rotonda del cavallo.'
      },
      {
        id: 'q5',
        type: 'multiple-choice' as const,
        question: 'I sesamoidi prossimali formano:',
        options: ['Il tarso', 'Il nodello', 'Il carpo', 'La patella'],
        correctAnswer: 'Il nodello',
        explanation: 'Le ossa sesamoidee prossimali formano il nodello, fungendo da puleggia per i tendini e permettendo alte andature.'
      }
    ]
  },
  {
    id: 'quiz-cardiovascolare',
    moduleId: 'cardiovascolare',
    title: 'Quiz - Sistema Cardiovascolare',
    questions: [
      {
        id: 'q1',
        type: 'multiple-choice' as const,
        question: 'Da dove origina l\'arteria succlavia?',
        options: ['Aorta ascendente', 'Tronco brachio-cefalico', 'Vena cava', 'Arterie coronarie'],
        correctAnswer: 'Tronco brachio-cefalico',
        explanation: 'L\'arteria succlavia sx origina dal tronco brachio-cefalico, che a sua volta origina dall\'arco dell\'aorta.'
      },
      {
        id: 'q2',
        type: 'multiple-choice' as const,
        question: 'Qual è la funzione delle arterie coronarie?',
        options: ['Irrorare i polmoni', 'Irrorare il cuore', 'Portare sangue al cervello', 'Drenare il sangue venoso'],
        correctAnswer: 'Irrorare il cuore',
        explanation: 'Le arterie coronarie, che originano dall\'aorta ascendente, sono le uniche arterie nutritizie del cuore.'
      },
      {
        id: 'q3',
        type: 'multiple-choice' as const,
        question: 'Negli equini, qual è l\'arteria più sviluppata per le arterie digitali?',
        options: ['Safena', 'Tibiale caudale', 'Femorale', ' iliaca esterna'],
        correctAnswer: 'Tibiale caudale',
        explanation: 'Negli equidi la tibiale caudale ha uno sviluppo maggiore della safena, assicurando il sistema delle arterie digitali.'
      }
    ]
  },
  {
    id: 'quiz-nervoso',
    moduleId: 'nervoso',
    title: 'Quiz - Sistema Nervoso',
    questions: [
      {
        id: 'q1',
        type: 'multiple-choice' as const,
        question: 'Quale NON è una proprietà del neurone?',
        options: ['Irritabilità', 'Conducibilità', 'Rigenerazione', 'Specializzazione'],
        correctAnswer: 'Rigenerazione',
        explanation: 'Il neurone è una cellula stabile, quindi non si rigenera. Le sue proprietà sono irritabilità e conducibilità.'
      },
      {
        id: 'q2',
        type: 'multiple-choice' as const,
        question: 'Qual è il nervo più voluminoso del corpo?',
        options: ['Nervo femorale', 'Nervo vago', 'Nervo ischiatico', 'Nervo sciatico'],
        correctAnswer: 'Nervo ischiatico',
        explanation: 'Il nervo ischiatico è il più voluminoso e si divide in peroneo comune e tibiale.'
      },
      {
        id: 'q3',
        type: 'multiple-choice' as const,
        question: 'Dove avviene l\'anestesia epidurale?',
        options: ['Spazio subaracnoideo', 'Spazio epidurale', 'Canale midollare', 'Foro intervertebrale'],
        correctAnswer: 'Spazio epidurale',
        explanation: 'L\'anestesia epidurale viene iniettata nello spazio epidurale tra la dura madre e il periostio del canale vertebrale.'
      },
      {
        id: 'q4',
        type: 'multiple-choice' as const,
        question: 'Il sistema parasimpatico origina da:',
        options: ['Solo segmento toracico', 'Segmento toracolombare', 'Romboencefalo + sacrale', 'Solo sacrale'],
        correctAnswer: 'Romboencefalo + sacrale',
        explanation: 'Il parasimpatico ha una componente romboencefalica (viaggia nel vago) e una componente sacrale.'
      }
    ]
  },
  {
    id: 'quiz-sensi',
    moduleId: 'sensi',
    title: 'Quiz - Organi di Senso',
    questions: [
      {
        id: 'q1',
        type: 'multiple-choice' as const,
        question: 'Qual è la funzione dei bastoncelli nella retina?',
        options: ['Percepiscono i colori', 'Visione crepuscolare e di insieme', 'Regolano l\'accomodamento', 'Producono liquido intraoculare'],
        correctAnswer: 'Visione crepuscolare e di insieme',
        explanation: 'I bastoncelli sono responsabili della visione crepuscolare e della visione d\'insieme, mentre i coni percepiscono i colori.'
      },
      {
        id: 'q2',
        type: 'multiple-choice' as const,
        question: 'Quale estructura manca nel maiale?',
        options: ['Sclera', 'Cornea', 'Tappeto lucido', 'Cristallino'],
        correctAnswer: 'Tappeto lucido',
        explanation: 'Il tappeto lucido è assente nel maiale (e nell\'uomo), ma presente in cavalli, ruminanti e carnivori.'
      },
      {
        id: 'q3',
        type: 'multiple-choice' as const,
        question: 'I calici gustativi sono innervati da:',
        options: ['Solo nervo olfattivo', 'Nervo trigemino', 'Facciale, glossofaringeo e vago', 'Nervo ipoglosso'],
        correctAnswer: 'Facciale, glossofaringeo e vago',
        explanation: 'I calici gustativi sono innervati da tre nervi cranici: facciale (VII), glossofaringeo (IX) e vago (X).'
      }
    ]
  }
];

export const glossaryTerms: GlossaryTerm[] = [
  // Termini apparato locomotore
  { term: 'Diatrele', definition: 'Osso lungo con due epifisi alle estremità e una diafisi centrale.', category: 'Scheletro' },
  { term: 'Diartrosi', definition: 'Articolazione sinoviale mobile, come il ginocchio o il gomito.', category: 'Articolazioni' },
  { term: 'Sinartrosi', definition: 'Articolazione immobile, come le suture del cranio.', category: 'Articolazioni' },
  { term: 'Anfiartrosi', definition: 'Articolazione semimobile, come la sinfisi pubica.', category: 'Articolazioni' },
  { term: 'Omero', definition: 'Osso del braccio, parallelo allo sterno.', category: 'Arto Toracico' },
  { term: 'Sesamoidi', definition: 'Ossa incastrate nei tendini, formano il nodello nel cavallo.', category: 'Arto Toracico' },
  { term: 'Nodello', definition: 'Articolazione metacarpo-falangea con sesamoidi prossimali.', category: 'Arto Toracico' },
  { term: 'Femore', definition: 'Osso della coscia, base scheletrica dell\'arto pelvico.', category: 'Arto Pelvico' },
  { term: 'Patella', definition: 'Osso triangolare del ginocchio, articolazione femoro-tibio-rotulea.', category: 'Arto Pelvico' },
  { term: 'Zoccolo', definition: 'Struttura cornea che corrisponde all\'unghia della terza falange.', category: 'Evoluzione' },
  { term: 'Unguligrado', definition: 'Animale che appoggia sullo zoccolo/unghia.', category: 'Andatura' },
  { term: 'Briglia radiale', definition: 'Struttura contenitiva che trattiene il tendine del flessore digitale superficiale.', category: 'Anatomia Funzionale' },

  // Termini sistema cardiovascolare
  { term: 'Aorta', definition: 'Principale arteria del corpo, origina dal ventricolo sinistro.', category: 'Arterie' },
  { term: 'Tronco brachio-cefalico', definition: 'Vaso che origina dall\'arco dell\'aorta, dà arterie succlavie e bicarotico.', category: 'Arterie' },
  { term: 'Arteria succlavia', definition: 'Arteria che irrora l\'arto toracico.', category: 'Arterie' },
  { term: 'Vena cava', definition: 'Vena principale che riporta il sangue al cuore (craniale e caudale).', category: 'Vene' },
  { term: 'Tronco assile', definition: 'Serie quasi continua di arterie lungo l\'arto.', category: 'Arterie' },

  // Termini sistema nervoso
  { term: 'Neurone', definition: 'Cellula nervosa, unità funzionale del tessuto nervoso.', category: 'Cellule' },
  { term: 'Neuroglia', definition: 'Cellule di sostegno del sistema nervoso, non conducono.', category: 'Cellule' },
  { term: 'Dendrite', definition: 'Prolungamento neuronale che riceve stimoli (centripeto).', category: 'Neurone' },
  { term: 'Assone', definition: 'Prolungamento neuronale che trasmette impulsi (centrifugo).', category: 'Neurone' },
  { term: 'Midollo spinale', definition: 'Struttura nervosa nel canale vertebrale, in continuità con l\'encefalo.', category: 'SNC' },
  { term: 'Encefalo', definition: 'Cervello, diencefalo, mesencefalo, cervelletto e bulbo.', category: 'SNC' },
  { term: 'Dura madre', definition: 'Meninge più esterna, fibrosa.', category: 'Meningi' },
  { term: 'Aracnoide', definition: 'Meninge intermedia con villi per riassorbimento del liquor.', category: 'Meningi' },
  { term: 'Pia madre', definition: 'Meninge più intima, aderente alle strutture nervose.', category: 'Meningi' },
  { term: 'Spazio epidurale', definition: 'Spazio tra dura madre e periostio vertebrale, contiene grasso.', category: 'Anatomia' },
  { term: 'Liquor', definition: 'Liquido cerebrospinale, protegge il SNC.', category: 'Fisiologia' },
  { term: 'Plesso brachiale', definition: 'Plesso nervoso per l\'arto toracico (C6-T2).', category: 'Nervi' },
  { term: 'Plesso sacrale', definition: 'Plesso nervoso per l\'arto pelvico (L6-S2).', category: 'Nervi' },
  { term: 'Nervo ischiatico', definition: 'Nervo più voluminoso del corpo, si divide in peroneo e tibiale.', category: 'Nervi' },
  { term: 'Sistema nervoso autonomo', definition: 'Controlla funzioni involontarie (simpatico + parasimpatico).', category: 'Fisiologia' },
  { term: 'Nervo vago', definition: 'Nervo cranico X, parasimpatico, dall\'testa alla pelvi.', category: 'Nervi' },

  // Termini organi di senso
  { term: 'Cornea', definition: 'Parte anteriore trasparente della tonaca fibrosa dell\'occhio.', category: 'Occhio' },
  { term: 'Sclera', definition: 'Parte posteriore biancastra della tonaca fibrosa dell\'occhio.', category: 'Occhio' },
  { term: 'Iride', definition: 'Diaframma colorato dell\'occhio che regola la luce.', category: 'Occhio' },
  { term: 'Retina', definition: 'Tonaca nervosa, parte ottica con bastoncelli e coni.', category: 'Occhio' },
  { term: 'Bastoncelli', definition: 'Recettori retinici per visione crepuscolare e d\'insieme.', category: 'Occhio' },
  { term: 'Coni', definition: 'Recettori retinici per percezione dei colori e dettagli.', category: 'Occhio' },
  { term: 'Cristallino', definition: 'Lente del bulbo oculare per accomodamento.', category: 'Occhio' },
  { term: 'Tappeto lucido', definition: 'Area riflettente della corioidea per visione notturna.', category: 'Occhio' },
  { term: 'Coclea', definition: 'Struttura dell\'orecchio interno per l\'udito.', category: 'Orecchio' },
  { term: 'Vestibolo', definition: 'Struttura dell\'orecchio interno per l\'equilibrio.', category: 'Orecchio' },
  { term: 'Nervo vestibolococleare', definition: 'VIII nervo cranico, udito ed equilibrio.', category: 'Orecchio' },
  { term: 'Calici gustativi', definition: 'Recettori del gusto, organi sensoriali secondari.', category: 'Gusto' },
  { term: 'Nervo olfattivo', definition: 'I nervo cranico, formato da tanti filuzzi nervosi.', category: 'Olfatto' },
  { term: 'Lamina cribrosa', definition: 'Parte dell\'etmoide con forellini per il nervo olfattivo.', category: 'Olfatto' }
];

export function getModuleById(id: string): Module | undefined {
  return modules.find(m => m.id === id);
}

export function getQuizById(id: string) {
  return quizData.find(q => q.id === id);
}

export function getGlossaryByCategory() {
  const categories: Record<string, GlossaryTerm[]> = {};
  glossaryTerms.forEach(term => {
    if (!categories[term.category]) {
      categories[term.category] = [];
    }
    categories[term.category].push(term);
  });
  return categories;
}