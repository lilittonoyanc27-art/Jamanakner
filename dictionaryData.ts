import { Lesson, MoodCategory, Example, QuizQuestion } from "./types";

export const LESSONS: Lesson[] = [
  {
    id: 1,
    category: MoodCategory.Indicativo,
    titleEs: "Presente de Indicativo",
    titleHy: "Ներկա ժամանակ",
    explanationHy: "Օգտագործում ենք, երբ խոսում ենք ներկայի, սովորության կամ փաստի մասին։",
    structureEs: "hablar — խոսել (կանոնավոր բայերի խոնարհում)",
    conjugationTables: [
      {
        title: "hablar (խոսել) խոնարհումը Presente-ում",
        headers: ["Անձ", "Ձև / Բերված օրինակ"],
        rows: [
          ["yo", "hablo"],
          ["tú", "hablas"],
          ["él/ella/usted", "habla"],
          ["nosotros/as", "hablamos"],
          ["vosotros/as", "habláis"],
          ["ellos/ellas/ustedes", "hablan"]
        ]
      }
    ],
    examples: [
      { es: "Estudio español todos los días.", hy: "Ես ամեն օր իսպաներեն եմ սովորում։" },
      { es: "Carlos vive en Madrid.", hy: "Կառլոսը ապրում է Մադրիդում։" },
      { es: "Lucía trabaja en una tienda.", hy: "Լուսիան աշխատում է խանութում։" },
      { es: "Nosotros hablamos español en clase.", hy: "Մենք դասարանում իսպաներեն ենք խոսում։" },
      { es: "Ellos comen en casa.", hy: "Նրանք տանը են ուտում։" },
      { es: "Yo tengo una maleta azul.", hy: "Ես կապույտ ճամպրուկ ունեմ։" },
      { es: "Tú vas al colegio por la mañana.", hy: "Դու առավոտյան դպրոց ես գնում։" },
      { es: "Ella lee un libro interesante.", hy: "Նա հետաքրքիր գիրք է կարդում։" }
    ]
  },
  {
    id: 2,
    category: MoodCategory.Indicativo,
    titleEs: "Estar + gerundio",
    titleHy: "Ներկա շարունակական",
    explanationHy: "Օգտագործում ենք, երբ գործողությունը հենց հիմա կատարվում է։",
    structureEs: "estar (ներկա) + gerundio",
    conjugationTables: [
      {
        title: "estar բայի խոնարհումը ներկայում",
        headers: ["Անձ", "estar"],
        rows: [
          ["yo", "estoy"],
          ["tú", "estás"],
          ["él/ella/usted", "está"],
          ["nosotros/as", "estamos"],
          ["vosotros/as", "estáis"],
          ["ellos/ellas/ustedes", "están"]
        ]
      },
      {
        title: "Gerundio-ի կազմությունը",
        headers: ["Վերջավորություն", "Կանոն", "Օրինակ"],
        rows: [
          ["-AR", "-ando", "hablar → hablando"],
          ["-ER / -IR", "-iendo", "comer → comiendo / vivir → viviendo"]
        ]
      }
    ],
    examples: [
      { es: "Estoy estudiando español.", hy: "Ես հիմա իսպաներեն եմ սովորում։" },
      { es: "Carlos está preparando la maleta.", hy: "Կառլոսը հիմա ճամպրուկն է պատրաստում։" },
      { es: "Lucía está leyendo un mensaje.", hy: "Լուսիան հիմա հաղորդագրություն է կարդում։" },
      { es: "Estamos comiendo en un restaurante.", hy: "Մենք հիմա ռեստորանում ենք ուտում։" },
      { es: "Los niños están jugando en the parque / Los niños están jugando en el parque.", hy: "Երեխաները հիմա այգում են խաղում։" },
      { es: "Estoy buscando mi pasaporte.", hy: "Ես հիմա փնտրում եմ իմ անձնագիրը։" },
      { es: "Estamos aprendiendo palabras nuevas.", hy: "Մենք հիմա նոր բառեր ենք սովորում։" }
    ]
  },
  {
    id: 3,
    category: MoodCategory.Indicativo,
    titleEs: "Pretérito Perfecto Compuesto",
    titleHy: "Ներկային կապված անցյալ",
    explanationHy: "Օգտագործում ենք, երբ գործողությունը կատարվել է, բայց կապ ունի ներկայի հետ (այսօր, այս շաբաթ և այլն)։",
    structureEs: "haber (ներկա) + participio",
    conjugationTables: [
      {
        title: "haber բայի խոնարհումը",
        headers: ["Անձ", "haber"],
        rows: [
          ["yo", "he"],
          ["tú", "has"],
          ["él/ella/usted", "ha"],
          ["nosotros/as", "hemos"],
          ["vosotros/as", "habéis"],
          ["ellos/ellas/ustedes", "han"]
        ]
      },
      {
        title: "Participio-ի կազմությունը",
        headers: ["Վերջավորություն", "Կանոն", "Օրինակ"],
        rows: [
          ["-AR", "-ado", "hablar → hablado"],
          ["-ER / -IR", "-ido", "comer → comido / vivir → vivido"]
        ]
      }
    ],
    clues: ["hoy", "esta semana", "este mes", "este año", "ya", "todavía no"],
    examples: [
      { es: "Hoy he estudiado mucho.", hy: "Այսօր ես շատ եմ սովորել։" },
      { es: "Esta semana hemos aprendido palabras nuevas.", hy: "Այս շաբաթ մենք նոր բառեր ենք սովորել։" },
      { es: "Carlos ha comprado una camisa.", hy: "Կառլոսը վերնաշապիկ է գնել։" },
      { es: "Lucía ha preparado la maleta.", hy: "Լուսիան ճամպրուկը պատրաստել է։" },
      { es: "Ya he comido.", hy: "Ես արդեն կերել եմ։" },
      { es: "Todavía no he terminado la tarea.", hy: "Ես դեռ տնայինը չեմ ավարտել։" },
      { es: "¿Has visto mi teléfono?", hy: "Դու տեսե՞լ ես իմ հեռախոսը։" },
      { es: "Hemos visitado un museo.", hy: "Մենք թանգարան ենք այցելել։" }
    ]
  },
  {
    id: 4,
    category: MoodCategory.Indicativo,
    titleEs: "Pretérito Indefinido",
    titleHy: "Ավարտված անցյալ",
    explanationHy: "Օգտագործում ենք, երբ գործողությունը ավարտվել է կոնկրետ անցյալ պահին (երեկ, անցյալ տարի, 2020թ․ և այլն)։",
    structureEs: "hablar / comer / vivir (կանոնավոր բայերի վերջավորությունները)",
    conjugationTables: [
      {
        title: "hablar (-AR) խոնարհումը",
        headers: ["Անձ", "Ձև"],
        rows: [
          ["yo", "hablé"],
          ["tú", "hablaste"],
          ["él/ella/usted", "habló"],
          ["nosotros/as", "hablamos"],
          ["vosotros/as", "hablasteis"],
          ["ellos/ellas/ustedes", "hablaron"]
        ]
      },
      {
        title: "comer / vivir (-ER / -IR) խոնարհումը",
        headers: ["Անձ", "Comer (-ER)", "Vivir (-IR)"],
        rows: [
          ["yo", "comí", "viví"],
          ["tú", "comiste", "viviste"],
          ["él/ella/usted", "comió", "vivió"],
          ["nosotros/as", "comimos", "vivimos"],
          ["vosotros/as", "comisteis", "vivisteis"],
          ["ellos/ellas/ustedes", "comieron", "vivieron"]
        ]
      }
    ],
    clues: ["ayer", "anteayer", "la semana pasada", "el año pasado", "en 2020"],
    examples: [
      { es: "Ayer estudié español.", hy: "Երեկ ես իսպաներեն սովորեցի։" },
      { es: "Carlos compró un billete.", hy: "Կառլոսը տոմս գնեց։" },
      { es: "Lucía visitó un museo.", hy: "Լուսիան թանգարան այցելեց։" },
      { es: "Nosotros viajamos a Valencia el año pasado.", hy: "Մենք անցյալ տարի Վալենսիա ճանապարհորդեցինք։" },
      { es: "Ellos comieron paella ayer.", hy: "Նրանք երեկ պաեյա կերան։" },
      { es: "Yo fui al aeropuerto por la mañana.", hy: "Ես առավոտյան գնացի օդանավակայան։" },
      { es: "Tú escribiste un message / Tú escribiste un mensaje.", hy: "Դու հաղորդագրություն գրեցիր։" },
      { es: "El lunes vimos una película.", hy: "Երկուշաբթի մենք ֆիլմ նայեցինք։" }
    ]
  },
  {
    id: 5,
    category: MoodCategory.Indicativo,
    titleEs: "Pretérito Imperfecto",
    titleHy: "Անցյալ սովորություն / ընթացք",
    explanationHy: "Օգտագործում ենք, երբ խոսում ենք անցյալում սովորության, վիճակի կամ ընթացքի մասին։",
    structureEs: "hablar / comer / vivir (կանոնավոր բայերի վերջավորությունները)",
    conjugationTables: [
      {
        title: "hablar (-AR) խոնարհումը Pretérito Imperfecto-ում",
        headers: ["Անձ", "hablaba"],
        rows: [
          ["yo", "hablaba"],
          ["tú", "hablabas"],
          ["él/ella/usted", "hablaba"],
          ["nosotros/as", "hablábamos"],
          ["vosotros/as", "hablabais"],
          ["ellos/ellas/ustedes", "hablaban"]
        ]
      },
      {
        title: "comer / vivir (-ER / -IR) խոնարհումը Pretérito Imperfecto-ում",
        headers: ["Անձ", "Comer (-ER)", "Vivir (-IR)"],
        rows: [
          ["yo", "comía", "vivía"],
          ["tú", "comías", "vivías"],
          ["él/ella/usted", "comía", "vivía"],
          ["nosotros/as", "comíamos", "vivíamos"],
          ["vosotros/as", "comíais", "vivíais"],
          ["ellos/ellas/ustedes", "comían", "vivían"]
        ]
      }
    ],
    clues: ["antes", "always / siempre", "normalmente", "cada día", "cuando era niño/a"],
    examples: [
      { es: "Cuando era niña, estudiaba inglés.", hy: "Երբ փոքր էի, անգլերեն էի սովորում։" },
      { es: "Antes vivíamos en otra ciudad.", hy: "Առաջ մենք ուրիշ քաղաքում էինք ապրում։" },
      { es: "Carlos siempre jugaba al fútbol los sábados.", hy: "Կառլոսը միշտ շաբաթ օրերին ֆուտբոլ էր խաղում։" },
      { es: "Lucía leía mucho por la noche.", hy: "Լուսիան գիշերը շատ էր կարդում։" },
      { es: "El hotel era pequeño, pero bonito.", hy: "Հյուրանոցը փոքր էր, բայց գեղեցիկ։" },
      { es: "Hacía buen tiempo.", hy: "Լավ եղանակ էր։" },
      { es: "Yo tenía diez años.", hy: "Ես տասը տարեկան էի։" },
      { es: "Todos los días íbamos al parque.", hy: "Մենք ամեն օր գնում էինք այգի։" }
    ]
  },
  {
    id: 6,
    category: MoodCategory.Indicativo,
    titleEs: "Estaba + gerundio",
    titleHy: "Անցյալ շարունակական",
    explanationHy: "Օգտագործում ենք, երբ անցյալում մի գործողություն ընթացքի մեջ էր (օրինակ, երբ մեկ այլ գործողություն ընդհատեց այն)։",
    structureEs: "estar (imperfecto) + gerundio",
    conjugationTables: [
      {
        title: "estar բայի Imperfecto ձևերը",
        headers: ["Անձ", "estar imperfecto"],
        rows: [
          ["yo", "estaba"],
          ["tú", "estabas"],
          ["él/ella/usted", "estaba"],
          ["nosotros/as", "estábamos"],
          ["vosotros/as", "estabais"],
          ["ellos/ellas/ustedes", "estaban"]
        ]
      }
    ],
    examples: [
      { es: "Estaba estudiando cuando me llamaste.", hy: "Ես սովորում էի, երբ դու զանգեցիր։" },
      { es: "Carlos estaba preparando la maleta.", hy: "Կառլոսը ճամպրուկն էր պատրաստում։" },
      { es: "Lucía estaba hablando con la recepcionista.", hy: "Լուսիան խոսում էր ընդունարանի աշխատակցի հետ։" },
      { es: "Estábamos comiendo cuando empezó a llover.", hy: "Մենք ուտում էինք, երբ անձրև սկսվեց։" },
      { es: "Ellos estaban esperando el autobús.", hy: "Նրանք սպասում էին ավտոբուսին։" },
      { es: "Yo estaba buscando mi pasaporte.", hy: "Ես փնտրում էի իմ անձնագիրը։" }
    ]
  },
  {
    id: 7,
    category: MoodCategory.Indicativo,
    titleEs: "Pretérito Pluscuamperfecto",
    titleHy: "Վաղ անցյալ",
    explanationHy: "Օգտագործում ենք, երբ մի գործողություն կատարվել էր մեկ այլ անցյալ գործողությունից առաջ։",
    structureEs: "haber (imperfecto) + participio",
    conjugationTables: [
      {
        title: "haber բայի Imperfecto ձևերը",
        headers: ["Անձ", "haber imperfecto"],
        rows: [
          ["yo", "había"],
          ["tú", "habías"],
          ["él/ella/usted", "había"],
          ["nosotros/as", "habíamos"],
          ["vosotros/as", "habíais"],
          ["ellos/ellas/ustedes", "habían"]
        ]
      }
    ],
    examples: [
      { es: "Cuando llegué, Carlos ya había salido.", hy: "Երբ ես հասա, Կառլոսը արդեն դուրս էր եկել։" },
      { es: "Lucía había preparado la maleta antes del viaje.", hy: "Լուսիան ճանապարհորդությունից առաջ արդեն պատրաստել էր ճամպրուկը։" },
      { es: "Nosotros ya habíamos comprado los billetes.", hy: "Մենք արդեն գնել էինք տոմսերը։" },
      { es: "Cuando empezó la clase, yo ya había leído el texto.", hy: "Երբ դասը սկսվեց, ես արդեն կարդացել էի տեքստը։" },
      { es: "Ellos habían reservado el hotel.", hy: "Նրանք արդեն ամրագրել էին հյուրանոցը։" },
      { es: "Yo no había visto esa película antes.", hy: "Ես այդ ֆիլմը նախկինում չէի տեսել։" }
    ]
  },
  {
    id: 8,
    category: MoodCategory.Indicativo,
    titleEs: "Futuro Simple",
    titleHy: "Ապառնի ժամանակ",
    explanationHy: "Օգտագործում ենք, երբ ասում ենք՝ կանեմ, կգնամ, կուտեմ (հետագա պլաններ, կանխատեսումներ)։",
    structureEs: "infinitivo + ending (լրացուցիչ վերջավորություններ)",
    conjugationTables: [
      {
        title: "կանոնավոր բայերի Futuro Simple խոնարհումը",
        headers: ["Անձ", "Hablar (-AR)", "Comer (-ER)", "Vivir (-IR)"],
        rows: [
          ["yo", "hablaré", "comeré", "viviré"],
          ["tú", "hablarás", "comerás", "vivirás"],
          ["él/ella/usted", "hablará", "comerá", "vivirá"],
          ["nosotros/as", "hablaremos", "comeremos", "viviremos"],
          ["vosotros/as", "hablaréis", "comeréis", "viviréis"],
          ["ellos/ellas/ustedes", "hablarán", "comerán", "vivirán"]
        ]
      }
    ],
    examples: [
      { es: "Mañana estudiaré español.", hy: "Վաղը ես իսպաներեն կսովորեմ։" },
      { es: "Carlos viajará a España este mes.", hy: "Կառլոսը այս ամիս կճանապարհորդի Իսպանիա։" },
      { es: "Lucía comprará recuerdos para su familia.", hy: "Լուսիան հուշանվերներ կգնի իր ընտանիքի համար։" },
      { es: "Nosotros iremos al aeropuerto temprano.", hy: "Մենք շուտ կգնանք օդանավակայան։" },
      { es: "Ellos comerán en un restaurante español.", hy: "Նրանք կուտեն իսպանական ռեստորանում։" },
      { es: "Yo te llamaré mañana.", hy: "Ես վաղը քեզ կզանգեմ։" },
      { es: "Tú aprenderás muchas palabras nuevas.", hy: "Դու շատ նոր բառեր կսովորես։" },
      { es: "Visitaremos Madrid y Valencia.", hy: "Մենք կայցելենք Մադրիդ և Վալենսիա։" }
    ]
  },
  {
    id: 9,
    category: MoodCategory.Indicativo,
    titleEs: "Ir a + infinitivo",
    titleHy: "Մոտ ապագա / պլան",
    explanationHy: "Սա առանձին ժամանակ չէ, բայց շատ կարևոր ապագայի ձև է, որը ցույց է տալիս մտադրություն կամ պլանավորված գործողություն։",
    structureEs: "ir + a + infinitivo",
    conjugationTables: [
      {
        title: "ir բայի խոնարհումը ներկայում",
        headers: ["Անձ", "ir"],
        rows: [
          ["yo", "voy"],
          ["tú", "vas"],
          ["él/ella/usted", "va"],
          ["nosotros/as", "vamos"],
          ["vosotros/as", "vais"],
          ["ellos/ellas/ustedes", "van"]
        ]
      }
    ],
    examples: [
      { es: "Voy a estudiar español esta tarde.", hy: "Ես այսօր կեսօրից հետո պատրաստվում եմ իսպաներեն սովորել։" },
      { es: "Carlos va a comprar una camisa.", hy: "Կառլոսը պատրաստվում է վերնաշապիկ գնել։" },
      { es: "Lucía va a preparar la maleta.", hy: "Լուսիան պատրաստվում է ճամպրուկը պատրաստել։" },
      { es: "Vamos a viajar a España.", hy: "Մենք պատրաստվում ենք ճանապարհորդել Իսպանիա։" },
      { es: "Ellos van a visitar un museo.", hy: "Նրանք պատրաստվում են թանգարան այցելել։" },
      { es: "Voy a llamar a mi madre.", hy: "Ես պատրաստվում եմ զանգել մայրիկիս։" },
      { es: "Vamos a escribir un diálogo.", hy: "Մենք պատրաստվում ենք գրել դիալոգ։" }
    ]
  },
  {
    id: 10,
    category: MoodCategory.Indicativo,
    titleEs: "Pensar + infinitivo",
    titleHy: "Մտադրություն",
    explanationHy: "Սա նույնպես առանձին ժամանակ չէ, բայց ապագայի պլանավորում կամ մտադրություն է ցույց տալիս։",
    structureEs: "pensar (ներկա) + infinitivo",
    examples: [
      { es: "Pienso viajar a España.", hy: "Ես մտադիր եմ ճանապարհորդել Իսպանիա։" },
      { es: "Carlos piensa estudiar más español.", hy: "Կառլոսը մտադիր է ավելի շատ իսպաներեն սովորել։" },
      { es: "Lucía piensa comprar ropa nueva.", hy: "Լուսիան մտադիր է նոր հագուստ գնել։" },
      { es: "Pensamos visitar Madrid.", hy: "Մենք մտադիր ենք այցելել Մադրիդ։" },
      { es: "Ellos piensan comer paella.", hy: "Նրանք մտադիր են պաեյա ուտել։" },
      { es: "Pienso llamar al hotel.", hy: "Ես մտադիր եմ զանգել հյուրանոց։" }
    ]
  },
  {
    id: 11,
    category: MoodCategory.Indicativo,
    titleEs: "Tener intención de + infinitivo",
    titleHy: "Մտադրություն ունենալ",
    explanationHy: "Ավելի հստակ նշանակում է՝ որոշակի մտադրություն ունենալ ինչ-որ բան անելու։",
    structureEs: "tener intención de + infinitivo",
    examples: [
      { es: "Tengo intención de aprender español.", hy: "Ես մտադրություն ունեմ իսպաներեն սովորելու։" },
      { es: "Carlos tiene intención de viajar este verano.", hy: "Կառլոսը մտադրություն ունի այս ամառ ճանապարհորդելու։" },
      { es: "Lucía tiene intención de comprar un vestido.", hy: "Լուսիան մտադրություն ունի զգեստ գնելու։" },
      { es: "Tenemos intención de visitar el museo.", hy: "Մենք մտադրություն ունենք այցելելու թանգարան։" },
      { es: "Ellos tienen intención de quedarse en un hotel.", hy: "Նրանք մտադրություն ունեն մնալու հյուրանոցում։" }
    ]
  },
  {
    id: 12,
    category: MoodCategory.Indicativo,
    titleEs: "Futuro Perfecto",
    titleHy: "Ապագայում արդեն արված կլինի",
    explanationHy: "Օգտագործում ենք, երբ ապագայում ինչ-որ պահի գործողությունն արդեն ավարտված կլինի։",
    structureEs: "haber (futuro) + participio",
    conjugationTables: [
      {
        title: "Futuro Perfecto-ի ցուցադրական խոնարհումը",
        headers: ["Անձ", "Ձև / Օրինակ"],
        rows: [
          ["yo", "habré hablado"],
          ["tú", "habrás hablado"],
          ["él/ella/usted", "habrá hablado"],
          ["nosotros/as", "habremos hablado"],
          ["vosotros/as", "habréis hablado"],
          ["ellos/ellas/ustedes", "habrán hablado"]
        ]
      }
    ],
    examples: [
      { es: "Para mañana habré terminado la tarea.", hy: "Մինչև վաղը ես տնայինը ավարտած կլինեմ։" },
      { es: "Para el viernes habremos preparado la maleta.", hy: "Մինչև ուրբաթ մենք ճամպրուկը պատրաստած կլինենք։" },
      { es: "Carlos habrá comprado los billetes antes del viaje.", hy: "Կառլոսը ճանապարհորդությունից առաջ արդեն գնած կլինի տոմսերը։" },
      { es: "Lucía habrá aprendido frases útiles.", hy: "Լուսիան արդեն սովորած կլինի օգտակար արտահայտություններ։" },
      { es: "Ellos habrán llegado al hotel por la noche.", hy: "Նրանք գիշերը արդեն հասած կլինեն հյուրանոց։" },
      { es: "Para las ocho ya habré comido.", hy: "Ժամը ութին ես արդեն կերած կլինեմ։" }
    ]
  },
  {
    id: 13,
    category: MoodCategory.Condicional,
    titleEs: "Condicional Simple",
    titleHy: "Պայմանական",
    explanationHy: "Նշանակում է՝ կանեի, կգնայի, կասեի (ցանկություններ, քաղաքավարի խնդրանքներ)։",
    structureEs: "infinitivo + -ía, -ías, -ía, -íamos, -íais, -ían",
    conjugationTables: [
      {
        title: "Condicional Simple խոնարհումը",
        headers: ["Անձ", "Hablar (-AR)", "Comer (-ER)", "Vivir (-IR)"],
        rows: [
          ["yo", "hablaría", "comería", "viviría"],
          ["tú", "hablarías", "comerías", "vivirías"],
          ["él/ella/usted", "hablaría", "comería", "viviría"],
          ["nosotros/as", "hablaríamos", "comeríamos", "viviríamos"],
          ["vosotros/as", "hablaríais", "comeríais", "viviríais"],
          ["ellos/ellas/ustedes", "hablarían", "comerían", "vivirían"]
        ]
      }
    ],
    examples: [
      { es: "Me gustaría viajar a España.", hy: "Ես կցանկանայի ճանապարհորդել Իսպանիա։" },
      { es: "Carlos compraría esta camisa.", hy: "Կառլոսը այս վերնաշապիկը կգներ։" },
      { es: "Lucía viviría cerca del mar.", hy: "Լուսիան կապրեր ծովի մոտ։" },
      { es: "Yo hablaría con el profesor.", hy: "Ես կխոսեի ուսուցչի հետ։" },
      { es: "Nosotros iríamos al museo.", hy: "Մենք կգնայինք թանգարան։" },
      { es: "¿Podrías ayudarme?", hy: "Կկարողանայի՞ր ինձ օգնել։" },
      { es: "Querría un café, por favor.", hy: "Ես սուրճ կցանկանայի, խնդրում եմ։" }
    ]
  },
  {
    id: 14,
    category: MoodCategory.Condicional,
    titleEs: "Condicional Perfecto",
    titleHy: "Արած կլինեի",
    explanationHy: "Օգտագործում ենք անցյալի չիրականացված գործողությունները կամ ենթադրությունները նկարագրելու համար։",
    structureEs: "haber (condicional) + participio",
    conjugationTables: [
      {
        title: "Condicional Perfecto խոնարհումը",
        headers: ["Անձ", "Ձև / Օրինակ"],
        rows: [
          ["yo", "habría hablado"],
          ["tú", "habrías hablado"],
          ["él/ella/usted", "habría hablado"],
          ["nosotros/as", "habríamos hablado"],
          ["vosotros/as", "habríais hablado"],
          ["ellos/ellas/ustedes", "habrían hablado"]
        ]
      }
    ],
    examples: [
      { es: "Habría comprado el billete, pero era caro.", hy: "Ես տոմսը գնած կլինեի, բայց այն թանկ էր։" },
      { es: "Carlos habría viajado, pero no tenía tiempo.", hy: "Կառլոսը ճանապարհորդած կլիներ, բայց ժամանակ չուներ։" },
      { es: "Lucía habría comprado el vestido, pero no tenía dinero.", hy: "Լուսիան զգեստը գնած կլիներ, բայց փող չուներ։" },
      { es: "Habríamos visitado el museo, pero estaba cerrado.", hy: "Մենք թանգարան այցելած կլինեինք, բայց այն փակ էր։" },
      { es: "Yo te habría llamado, pero perdí mi teléfono.", hy: "Ես քեզ զանգած կլինեի, բայց հեռախոսս կորցրի։" },
      { es: "Ellos habrían llegado antes, pero el tren llegó tarde.", hy: "Նրանք ավելի շուտ հասած կլինեին, բայց գնացքը ուշացավ։" }
    ]
  },
  {
    id: 15,
    category: MoodCategory.Subjuntivo,
    titleEs: "Presente de Subjuntivo",
    titleHy: "Subjuntivo ներկա",
    explanationHy: "Օգտագործում ենք ցանկության, կասկածի, զգացմունքի, անհրաժեշտության կամ հույսի դեպքում (Quiero que... / Espero que...)։",
    structureEs: "բայի վերջավորությունների հակադարձում (առաջին խումբը ստանում է երկրորդի վերջավորությունները և հակառակը)",
    conjugationTables: [
      {
        title: "Կանոնավոր բայերի վերջավորությունները Subjuntivo-ում",
        headers: ["Խումբ", "Վերջավորություն", "Օրինակներ"],
        rows: [
          ["-AR (օրինակ` Hablar)", "e, es, e, emos, éis, en", "hable, hables, hable, hablemos, habléis, hablen"],
          ["-ER / -IR (օրինակ` Comer / Vivir)", "a, as, a, amamos / amamos? ոչ` a, as, a, amos (սխալ), ճիշտը` a, as, a, amos... amos չէ, amos-ը սովորական ներկան է, Subjuntivo-ում: a, as, a, amamos չէ, comamos, comáis, coman", "coma, comas, coma, comamos, comáis, coman / viva, vivas, viva, vivamos, viváis, vivan"]
        ]
      }
    ],
    examples: [
      { es: "Quiero que estudies español.", hy: "Ուզում եմ, որ դու իսպաներեն սովորես։" },
      { es: "Espero que Carlos venga mañana.", hy: "Հուսով եմ, որ Կառլոսը վաղը կգա։" },
      { es: "Es importante que Lucía prepare la maleta.", hy: "Կարևոր է, որ Լուսիան պատրաստի ճամպրուկը։" },
      { es: "No creo que él tenga tiempo.", hy: "Չեմ կարծում, որ նա ժամանակ ունի։" },
      { es: "Me alegra que estés aquí.", hy: "Ուրախ եմ, որ դու այստեղ ես։" },
      { es: "Ojalá haga buen tiempo.", hy: "Երանի լավ եղանակ լինի։" },
      { es: "Es necesario que aprendamos estas frases.", hy: "Անհրաժեշտ է, որ մենք սովորենք այս արտահայտությունները։" }
    ]
  },
  {
    id: 16,
    category: MoodCategory.Subjuntivo,
    titleEs: "Pretérito Perfecto de Subjuntivo",
    titleHy: "Subjuntivo անցյալ կատարյալ",
    explanationHy: "Օգտագործում ենք, երբ ցանկությունը կամ կասկածը վերաբերում է արդեն ավարտված գործողությանը։",
    structureEs: "haber (subjuntivo) + participio",
    conjugationTables: [
      {
        title: "haya + participio խոնարհումը",
        headers: ["Անձ", "Ձև / Օրինակ"],
        rows: [
          ["yo", "haya hablado"],
          ["tú", "hayas hablado"],
          ["él/ella/usted", "haya hablado"],
          ["nosotros/as", "hayamos hablado"],
          ["vosotros/as", "hayáis hablado"],
          ["ellos/ellas/ustedes", "hayan hablado"]
        ]
      }
    ],
    examples: [
      { es: "Espero que hayas entendido la regla.", hy: "Հուսով եմ, որ կանոնը հասկացել ես։" },
      { es: "Me alegra que hayas venido.", hy: "Ուրախ եմ, որ եկել ես։" },
      { es: "No creo que Carlos haya comprado los billetes.", hy: "Չեմ կարծում, որ Կառլոսը գնել է տոմսերը։" },
      { es: "Es posible que Lucía haya preparado la maleta.", hy: "Հնարավոր է, որ Լուսիան պատրաստել է ճամպրուկը։" },
      { es: "Me sorprende que hayan llegado tan temprano.", hy: "Ինձ զարմացնում է, որ նրանք այդքան շուտ են հասել։" },
      { es: "Espero que hayamos aprendido bien el tema.", hy: "Հուսով եմ, որ մենք լավ ենք սովորել թեման։" }
    ]
  },
  {
    id: 17,
    category: MoodCategory.Subjuntivo,
    titleEs: "Imperfecto de Subjuntivo",
    titleHy: "Subjuntivo անցյալ անկատար",
    explanationHy: "Օգտագործում ենք անցյալ ցանկության, կասկածի կամ պայմանական նախադասությունների մեջ (Si tuviera...)։",
    structureEs: "hablara / hablase, comiera / comiese, viviera / viviese (առօրյայում ավելի տարածված է -ra ձևը)",
    examples: [
      { es: "Quería que vinieras.", hy: "Ուզում էի, որ դու գայիր։" },
      { es: "Carlos esperaba que Lucía llamara.", hy: "Կառլոսը հույս ուներ, որ Լուսիան կզանգեր։" },
      { es: "No creía que fuera verdad.", hy: "Չէի կարծում, որ դա ճիշտ էր։" },
      { es: "Era importante que estudiáramos más.", hy: "Կարևոր էր, որ մենք ավելի շատ սովորեինք։" },
      { es: "Si tuviera dinero, viajaría a España.", hy: "Եթե փող ունենայի, կճանապարհորդեի Իսպանիա։" },
      { es: "Si pudiera, te ayudaría.", hy: "Եթե կարողանայի, քեզ կօգնեի։" }
    ]
  },
  {
    id: 18,
    category: MoodCategory.Subjuntivo,
    titleEs: "Pluscuamperfecto de Subjuntivo",
    titleHy: "Subjuntivo վաղ անցյալ",
    explanationHy: "Օգտագործում ենք անցյալի չիրականացված պայմանների կամ ափսոսանքի համար (Si hubiera tenido...)։",
    structureEs: "hubiera + participio",
    conjugationTables: [
      {
        title: "hubiera + participio խոնարհումը",
        headers: ["Անձ", "Ձև / Օրինակ"],
        rows: [
          ["yo", "hubiera hablado"],
          ["tú", "hubieras hablado"],
          ["él/ella/usted", "hubiera hablado"],
          ["nosotros/as", "hubiéramos hablado"],
          ["vosotros/as", "hubierais hablado"],
          ["ellos/ellas/ustedes", "hubieran hablado"]
        ]
      }
    ],
    examples: [
      { es: "Si hubiera tenido dinero, habría viajado.", hy: "Եթե փող ունեցած լինեի, ճանապարհորդած կլինեի։" },
      { es: "Si Carlos hubiera comprado los billetes, habríamos viajado.", hy: "Եթե Կառլոսը գնած լիներ տոմսերը, մենք ճանապարհորդած կլինեինք։" },
      { es: "Me habría gustado que hubieras venido.", hy: "Ես կցանկանայի, որ դու եկած լինեիր։" },
      { es: "No creía que ellos hubieran salido.", hy: "Չէի կարծում, որ նրանք դուրս եկած լինեին։" },
      { es: "Si hubiéramos estudiado más, habríamos aprobado.", hy: "Եթե ավելի շատ սովորած լինեինք, քննությունը հանձնած կլինեինք։" },
      { es: "Si Lucía hubiera preparado la maleta, no habría llegado tarde.", hy: "Եթե Լուսիան պատրաստած լիներ ճամպրուկը, ուշ չէր հասնի։" }
    ]
  },
  {
    id: 19,
    category: MoodCategory.Imperativo,
    titleEs: "Imperativo",
    titleHy: "Հրամայական",
    explanationHy: "Օգտագործում ենք հրաման, խնդրանք, խորհուրդ կամ արգելք տալու համար։",
    structureEs: "Դրական և Ժխտական ձևերը տարբերվում են",
    conjugationTables: [
      {
        title: "Դրական հրամայական (Imperativo Afirmativo)",
        headers: ["Անձ", "Hablar (-AR)", "Comer (-ER)", "Vivir (-IR)"],
        rows: [
          ["tú", "habla", "come", "vive"],
          ["usted", "hable", "coma", "viva"],
          ["nosotros/as", "hablemos", "comamos", "vivamos"],
          ["vosotros/as", "hablad", "comed", "vivid"],
          ["ustedes", "hablen", "coman", "vivan"]
        ]
      },
      {
        title: "Ժխտական հրամայական (Imperativo Negativo)",
        headers: ["Անձ", "Hablar (-AR)", "Comer (-ER)", "Vivir (-IR)"],
        rows: [
          ["tú", "no hables", "no comas", "no vivas"],
          ["usted", "no hable", "no coma", "no viva"],
          ["nosotros/as", "no hablemos", "no comamos", "no vivamos"],
          ["vosotros/as", "no habléis", "no comáis", "no viváis"],
          ["ustedes", "no hablen", "no coman", "no vivan"]
        ]
      }
    ],
    examples: [
      { es: "Habla más despacio.", hy: "Խոսիր ավելի դանդաղ։" },
      { es: "Come la sopa.", hy: "Կեր ապուրը։" },
      { es: "Escribe la respuesta.", hy: "Գրիր պատասխանը։" },
      { es: "Ven aquí.", hy: "Արի այստեղ։" },
      { es: "Haz la tarea.", hy: "Արա տնայինը։" },
      { es: "Di la verdad.", hy: "Ասա ճշմարտությունը։" },
      { es: "Abra la puerta, por favor.", hy: "Բացեք դուռը, խնդրում եմ։" },
      { es: "No hables tan rápido.", hy: "Այդքան արագ մի խոսիր։" },
      { es: "No comas mucho chocolate.", hy: "Շատ շոկոլադ մի կեր։" },
      { es: "No digas eso.", hy: "Դա մի ասա։" },
      { es: "No hables.", hy: "Մի խոսիր։" },
      { es: "No comas.", hy: "Մի կեր։" }
    ]
  },
  {
    id: 20,
    category: MoodCategory.FormasNoPersonales,
    titleEs: "Formas no personales",
    titleHy: "Անդեմ ձևեր",
    explanationHy: "Սրանք առանձին ժամանակներ չեն, բայց չափազանց կարևոր են տարբեր բայական կառույցներում (Infinitivo, Gerundio, Participio)։",
    structureEs: "Infinitivo, Gerundio, Participio",
    conjugationTables: [
      {
        title: "Անդեմ ձևերի համառոտ ամփոփում",
        headers: ["Ձև", "Օրինակ", "Նշանակություն / Կիրառում"],
        rows: [
          ["Infinitivo", "hablar, comer, vivir", "խոսել, ուտել, ապրել (Quero estudiar / Me gusta leer)"],
          ["Gerundio", "hablando, comiendo, viviendo", "խոսելիս / խոսելով (Estoy estudiando / Estoy leyendo)"],
          ["Participio", "hablado, comido, vivido", "խոսած / կերած (He terminado la tarea / La puerta está cerrada)"]
        ]
      }
    ],
    examples: [
      { es: "Quiero estudiar español.", hy: "Ուզում եմ իսպաներեն սովորել։" },
      { es: "Vamos a viajar mañana.", hy: "Մենք վաղը պատրաստվում ենք ճանապարհորդել։" },
      { es: "Me gusta leer.", hy: "Ինձ դուր է գալիս կարդալ։" },
      { es: "Estoy leyendo.", hy: "Ես հիմա կարդում եմ։" },
      { es: "Carlos está comiendo.", hy: "Կառլոսը հիմա ուտում է։" },
      { es: "Lucía está escribiendo un mensaje.", hy: "Լուսիան հիմա հաղորդագրություն է գրում։" },
      { es: "He terminado la tarea.", hy: "Ես ավարտել եմ տնայինը։" },
      { es: "Carlos ha comprado una camisa.", hy: "Կառլոսը վերնաշապիկ է գնել։" },
      { es: "La puerta está cerrada.", hy: "Դուռը փակ է։" }
    ]
  }
];

export interface SummaryRow {
  tense: string;
  example: string;
  armenian: string;
}

export const SUMMARY_TABLE_1: SummaryRow[] = [
  { tense: "Presente", example: "hablo", armenian: "խոսում եմ" },
  { tense: "Estar + gerundio", example: "estoy hablando", armenian: "հիմա խոսում եմ" },
  { tense: "Pretérito Perfecto", example: "he hablando", armenian: "խոսել եմ" },
  { tense: "Pretérito Indefinido", example: "hablé", armenian: "խոսեցի" },
  { tense: "Pretérito Imperfecto", example: "hablaba", armenian: "խոսում էի" },
  { tense: "Estaba + gerundio", example: "estaba hablando", armenian: "խոսում էի այդ պահին" },
  { tense: "Pluscuamperfecto", example: "había hablando", armenian: "խոսել էի" },
  { tense: "Futuro Simple", example: "hablaré", armenian: "կխոսեմ" },
  { tense: "Ir a + infinitivo", example: "voy a hablar", armenian: "պատրաստվում եմ խոսել" },
  { tense: "Futuro Perfecto", example: "habré hablado", armenian: "խոսած կլինեմ" },
  { tense: "Condicional Simple", example: "hablaría", armenian: "կխոսեի" },
  { tense: "Condicional Perfecto", example: "habría hablado", armenian: "խոսած կլինեի" },
  { tense: "Presente Subjuntivo", example: "que hable", armenian: "որ խոսեմ / խոսի" },
  { tense: "Perfecto Subjuntivo", example: "que haya hablado", armenian: "որ խոսած լինի" },
  { tense: "Imperfecto Subjuntivo", example: "que hablara", armenian: "որ խոսեր" },
  { tense: "Pluscuamperfecto Subjuntivo", example: "que hubiera hablado", armenian: "որ խոսած լիներ" },
  { tense: "Imperativo", example: "habla", armenian: "խոսիր" },
  { tense: "Imperativo negativo", example: "no hables", armenian: "մի խոսիր" }
];

export interface DifferenceRow {
  tense: string;
  example: string;
  armenian: string;
}

export const DIFFERENCE_TABLE: DifferenceRow[] = [
  { tense: "Presente — անում եմ", example: "Estudio.", armenian: "սովորում եմ" },
  { tense: "Pretérito Perfecto — արել եմ", example: "He estudiado.", armenian: "սովորել եմ" },
  { tense: "Indefinido — արեցի", example: "Estudié.", armenian: "սովորեցի" },
  { tense: "Imperfecto — անում էի", example: "Estudiaba.", armenian: "սովորում էի" },
  { tense: "Pluscuamperfecto — արել էի", example: "Había estudiado.", armenian: "սովորել էի" },
  { tense: "Futuro Simple — կանեմ", example: "Estudiaré.", armenian: "կսովորեմ" },
  { tense: "Futuro Perfecto — արած կլինեմ", example: "Habré estudiado.", armenian: "սովորած կլինեմ" },
  { tense: "Condicional — կանեի", example: "Estudiaría.", armenian: "կսովորեի" },
  { tense: "Subjuntivo — որ անեմ / անի", example: "Quiero que estudies.", armenian: "ուզում եմ, որ սովորես" },
  { tense: "Imperativo — արա / մի արա", example: "Estudia. / No estudies.", armenian: "սովորիր / մի սովորիր" }
];

export const GENERAL_INTRO_AM = `Իսպաներենում բայերը հիմնականում բաժանվում են ըստ եղանակների.
1. Indicativo — փաստեր, իրական գործողություններ
2. Subjuntivo — ցանկություն, կասկած, զգացմունք, անորոշություն
3. Imperativo — հրամայական
4. Condicional — պայմանական
5. Formas no personales — infinitivo, gerundio, participio`;

// Generate random quizzes based on grammar examples
export function generateQuizzes(): QuizQuestion[] {
  const list: QuizQuestion[] = [];
  LESSONS.forEach((lesson) => {
    lesson.examples.forEach((ex, idx) => {
      // Type 1: Translate Spanish to Armenian
      list.push({
        id: `es-hy-${lesson.id}-${idx}`,
        lessonId: lesson.id,
        type: 'translate-es-hy',
        instruction: "Թարգմանեք հետևյալ նախադասությունը հայերեն",
        questionText: ex.es,
        correctAnswer: ex.hy,
        options: shuffle([
          ex.hy,
          ...getRandomArmenianTranslations(lesson.id, idx, 3)
        ]),
        explanation: `«${ex.es}» նախադասությունը պատկանում է «${lesson.titleEs}» (${lesson.titleHy}) բաժնին։`
      });

      // Type 2: Translate Armenian to Spanish
      list.push({
        id: `hy-es-${lesson.id}-${idx}`,
        lessonId: lesson.id,
        type: 'translate-hy-es',
        instruction: "Ինչպե՞ս կլինի իսպաներեն թարգմանությունը",
        questionText: ex.hy,
        correctAnswer: ex.es,
        options: shuffle([
          ex.es,
          ...getRandomSpanishSentences(lesson.id, idx, 3)
        ]),
        explanation: `«${ex.hy}» արտահայտությունը իսպաներենում կլինի՝ «${ex.es}»։`
      });

      // Type 3: Identify Tense
      list.push({
        id: `tense-${lesson.id}-${idx}`,
        lessonId: lesson.id,
        type: 'identify-tense',
        instruction: "Որոշեք, թե որ ժամանակաձևին է պատկանում նախադասությունը",
        questionText: ex.es,
        correctAnswer: `${lesson.titleEs} (${lesson.titleHy})`,
        options: shuffle([
          `${lesson.titleEs} (${lesson.titleHy})`,
          ...getRandomTenses(lesson.id, 3)
        ]),
        explanation: `«${ex.es}» նախադասությունը օգտագործվում է «${lesson.titleEs}» ժամանակաձևում։`
      });
    });
  });
  return list;
}

function shuffle(array: any[]) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getRandomArmenianTranslations(excludeLessonId: number, excludeIdx: number, count: number): string[] {
  const result: string[] = [];
  const allExamples: Example[] = [];
  LESSONS.forEach((l) => {
    l.examples.forEach((ex) => {
      allExamples.push(ex);
    });
  });
  
  const filtered = allExamples.filter(ex => ex.hy !== LESSONS.find(l => l.id === excludeLessonId)?.examples[excludeIdx]?.hy);
  const shuffled = shuffle(filtered);
  for (let i = 0; i < Math.min(count, shuffled.length); i++) {
    result.push(shuffled[i].hy);
  }
  return result;
}

function getRandomSpanishSentences(excludeLessonId: number, excludeIdx: number, count: number): string[] {
  const result: string[] = [];
  const allExamples: Example[] = [];
  LESSONS.forEach((l) => {
    l.examples.forEach((ex) => {
      allExamples.push(ex);
    });
  });
  
  const filtered = allExamples.filter(ex => ex.es !== LESSONS.find(l => l.id === excludeLessonId)?.examples[excludeIdx]?.es);
  const shuffled = shuffle(filtered);
  for (let i = 0; i < Math.min(count, shuffled.length); i++) {
    result.push(shuffled[i].es);
  }
  return result;
}

function getRandomTenses(excludeLessonId: number, count: number): string[] {
  const tenses = LESSONS
    .filter(l => l.id !== excludeLessonId)
    .map(l => `${l.titleEs} (${l.titleHy})`);
  const unique = Array.from(new Set(tenses));
  const shuffled = shuffle(unique);
  return shuffled.slice(0, count);
}
