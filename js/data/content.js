// Contenu pédagogique de l'app — vocabulaire, grammaire et quiz par niveau CECRL.
// window.CONTENT = { levels: [...], vocabulary: [...], grammar: [...], quiz: [...] }

window.CONTENT = {
  levels: [
    { id: "A1", name: "Débutant", color: "#4ade80" },
    { id: "A2", name: "Élémentaire", color: "#38bdf8" },
    { id: "B1", name: "Intermédiaire", color: "#818cf8" },
    { id: "B2", name: "Avancé", color: "#f472b6" },
    { id: "C1", name: "Autonome", color: "#fbbf24" }
  ],

  vocabulary: [
    // A1
    { en: "hello", fr: "bonjour", level: "A1" },
    { en: "goodbye", fr: "au revoir", level: "A1" },
    { en: "please", fr: "s'il te plaît", level: "A1" },
    { en: "thank you", fr: "merci", level: "A1" },
    { en: "house", fr: "maison", level: "A1" },
    { en: "water", fr: "eau", level: "A1" },
    { en: "friend", fr: "ami", level: "A1" },
    { en: "school", fr: "école", level: "A1" },
    { en: "dog", fr: "chien", level: "A1" },
    { en: "cat", fr: "chat", level: "A1" },
    { en: "food", fr: "nourriture", level: "A1" },
    { en: "book", fr: "livre", level: "A1" },
    { en: "family", fr: "famille", level: "A1" },
    { en: "morning", fr: "matin", level: "A1" },
    { en: "night", fr: "nuit", level: "A1" },
    { en: "big", fr: "grand", level: "A1" },
    { en: "small", fr: "petit", level: "A1" },
    { en: "to eat", fr: "manger", level: "A1" },
    { en: "to drink", fr: "boire", level: "A1" },
    { en: "to work", fr: "travailler", level: "A1" },
    // A2
    { en: "however", fr: "cependant", level: "A2" },
    { en: "weather", fr: "météo", level: "A2" },
    { en: "journey", fr: "voyage", level: "A2" },
    { en: "to borrow", fr: "emprunter", level: "A2" },
    { en: "to lend", fr: "prêter", level: "A2" },
    { en: "crowded", fr: "bondé", level: "A2" },
    { en: "cheap", fr: "pas cher", level: "A2" },
    { en: "expensive", fr: "cher", level: "A2" },
    { en: "healthy", fr: "en bonne santé", level: "A2" },
    { en: "to complain", fr: "se plaindre", level: "A2" },
    { en: "advice", fr: "conseil", level: "A2" },
    { en: "appointment", fr: "rendez-vous", level: "A2" },
    { en: "neighbour", fr: "voisin", level: "A2" },
    { en: "kitchen", fr: "cuisine", level: "A2" },
    { en: "to arrive", fr: "arriver", level: "A2" },
    { en: "hobby", fr: "loisir", level: "A2" },
    // B1
    { en: "achieve", fr: "accomplir, atteindre", level: "B1" },
    { en: "improve", fr: "améliorer", level: "B1" },
    { en: "though", fr: "bien que / pourtant", level: "B1" },
    { en: "reliable", fr: "fiable", level: "B1" },
    { en: "to afford", fr: "se permettre (financièrement)", level: "B1" },
    { en: "achievement", fr: "réussite", level: "B1" },
    { en: "environment", fr: "environnement", level: "B1" },
    { en: "to suggest", fr: "suggérer", level: "B1" },
    { en: "awkward", fr: "gênant, maladroit", level: "B1" },
    { en: "deadline", fr: "date limite", level: "B1" },
    { en: "to emphasise", fr: "mettre l'accent sur", level: "B1" },
    { en: "pressure", fr: "pression", level: "B1" },
    { en: "skilful", fr: "habile", level: "B1" },
    { en: "waste", fr: "gaspillage / déchets", level: "B1" },
    // B2
    { en: "nevertheless", fr: "néanmoins", level: "B2" },
    { en: "to acknowledge", fr: "reconnaître", level: "B2" },
    { en: "widespread", fr: "répandu", level: "B2" },
    { en: "drawback", fr: "inconvénient", level: "B2" },
    { en: "to undermine", fr: "saper, affaiblir", level: "B2" },
    { en: "compelling", fr: "convaincant", level: "B2" },
    { en: "scrutiny", fr: "examen attentif", level: "B2" },
    { en: "to outweigh", fr: "l'emporter sur", level: "B2" },
    { en: "cumbersome", fr: "lourd, encombrant", level: "B2" },
    { en: "insight", fr: "perspicacité", level: "B2" },
    { en: "to foster", fr: "favoriser, encourager", level: "B2" },
    { en: "threshold", fr: "seuil", level: "B2" },
    // C1
    { en: "ubiquitous", fr: "omniprésent", level: "C1" },
    { en: "to exacerbate", fr: "exacerber, aggraver", level: "C1" },
    { en: "nuance", fr: "nuance", level: "C1" },
    { en: "to encapsulate", fr: "encapsuler, résumer", level: "C1" },
    { en: "pragmatic", fr: "pragmatique", level: "C1" },
    { en: "serendipity", fr: "heureux hasard", level: "C1" },
    { en: "to mitigate", fr: "atténuer", level: "C1" },
    { en: "stringent", fr: "strict, rigoureux", level: "C1" },
    { en: "candid", fr: "franc, sincère", level: "C1" },
    { en: "to substantiate", fr: "étayer, justifier", level: "C1" },
    { en: "ephemeral", fr: "éphémère", level: "C1" },
    { en: "to galvanise", fr: "galvaniser, stimuler", level: "C1" }
  ],

  grammar: [
    {
      level: "A1",
      title: "Le présent simple (Simple Present)",
      explanation:
        "On utilise le présent simple pour parler d'habitudes et de faits généraux. " +
        "À la 3e personne du singulier (he/she/it), on ajoute -s au verbe : he works. " +
        "Aux formes négatives et interrogatives, on utilise do/does : I don't work, Does she work?",
      examples: [
        "I work in a bank. — Je travaille dans une banque.",
        "She lives in Paris. — Elle vit à Paris.",
        "Do you like coffee? — Aimes-tu le café ?",
        "He doesn't watch TV. — Il ne regarde pas la télé."
      ],
      exercises: [
        {
          type: "blank",
          question: "She ___ (to work) in a hospital.",
          answer: "works",
          hint: "3e personne du singulier : ajoute -s."
        },
        {
          type: "mcq",
          question: "___ they speak English?",
          options: ["Do", "Does", "Is", "Are"],
          answer: "Do",
          hint: "« they » n'est pas à la 3e personne du singulier."
        },
        {
          type: "blank",
          question: "I ___ (not / to like) fish.",
          answer: "don't like",
          hint: "Négation : do not = don't + verbe à l'infinitif."
        }
      ]
    },
    {
      level: "A1",
      title: "Les articles a, an, the",
      explanation:
        "« a » et « an » sont indéfinis (une chose non précisée). On utilise « an » devant un son voyelle : an apple. " +
        "« the » est défini : on parle d'une chose précise, déjà connue.",
      examples: [
        "I have a dog. — J'ai un chien.",
        "She ate an apple. — Elle a mangé une pomme.",
        "The sun is bright. — Le soleil est brillant."
      ],
      exercises: [
        { type: "mcq", question: "This is ___ umbrella.", options: ["a", "an", "the", "—"], answer: "an", hint: "Umbrella commence par un son voyelle." },
        { type: "blank", question: "___ moon is beautiful tonight.", answer: "the", hint: "Il n'y en a qu'une, elle est unique." }
      ]
    },
    {
      level: "A2",
      title: "Le prétérit (Past Simple)",
      explanation:
        "Le prétérit décrit une action terminée dans le passé. Verbes réguliers : verbe + -ed (worked). " +
        "Verbes irréguliers à mémoriser : go → went, have → had, see → saw, be → was/were. " +
        "Négation et question avec did : I didn't go, Did you see?",
      examples: [
        "I visited London last year. — J'ai visité Londres l'an dernier.",
        "We went to the cinema. — Nous sommes allés au cinéma.",
        "Did you finish your homework? — As-tu fini tes devoirs ?"
      ],
      exercises: [
        { type: "blank", question: "Yesterday, I ___ (to go) to the market.", answer: "went", hint: "Verbe irrégulier : go → ?" },
        { type: "mcq", question: "She ___ TV last night.", options: ["watch", "watched", "watches", "watching"], answer: "watched", hint: "Verbe régulier + -ed." },
        { type: "blank", question: "They ___ (not / to come) to the party.", answer: "didn't come", hint: "Négation au prétérit : didn't + base verbale." }
      ]
    },
    {
      level: "A2",
      title: "Le présent continu (Present Continuous)",
      explanation:
        "Le présent continu exprime une action en cours au moment où l'on parle : be + verbe-ing. " +
        "I am eating, you are eating, he is eating…",
      examples: [
        "I am reading a book. — Je suis en train de lire un livre.",
        "They are playing football. — Ils jouent au foot (en ce moment).",
        "It isn't raining. — Il ne pleut pas (maintenant)."
      ],
      exercises: [
        { type: "blank", question: "Look! The baby ___ (to sleep).", answer: "is sleeping", hint: "3e personne du singulier : is + -ing." },
        { type: "mcq", question: "What ___ you doing?", options: ["is", "am", "are", "do"], answer: "are", hint: "Avec « you », on utilise… ?" }
      ]
    },
    {
      level: "B1",
      title: "Le present perfect (have + participe passé)",
      explanation:
        "Le present perfect relie le passé au présent : une action passée avec un résultat présent, ou une expérience de vie. " +
        "Formation : have/has + participe passé. Marqueurs typiques : already, yet, just, ever, never, since, for.",
      examples: [
        "I have finished my work. — J'ai fini mon travail (résultat : il est fait).",
        "She has lived here since 2010. — Elle vit ici depuis 2010.",
        "Have you ever been to Japan? — As-tu déjà été au Japon ?"
      ],
      exercises: [
        { type: "blank", question: "I ___ (to see) this film three times.", answer: "have seen", hint: "have + participe passé de see (seen)." },
        { type: "mcq", question: "He has lived here ___ ten years.", options: ["since", "for", "during", "from"], answer: "for", hint: "for = pendant (durée), since = depuis (point de départ)." },
        { type: "blank", question: "___ you ever ___ (to eat) sushi?", answer: "have eaten", hint: "Question : Have + sujet + ever + participe passé." }
      ]
    },
    {
      level: "B1",
      title: "Le conditionnel avec would",
      explanation:
        "Pour parler d'une hypothèse, on utilise le conditionnel : would + base verbale, souvent avec une clause en if + prétérit (2e conditionnelle). " +
        "If I had money, I would travel. — Si j'avais de l'argent, je voyagerais.",
      examples: [
        "If I were you, I would accept. — Si j'étais toi, j'accepterais.",
        "I would help you if I could. — Je t'aiderais si je pouvais.",
        "Would you like some tea? — Voudriez-vous du thé ?"
      ],
      exercises: [
        { type: "blank", question: "If I ___ (to be) rich, I would buy a boat.", answer: "were", hint: "Au subjonctif, on dit « if I were »." },
        { type: "mcq", question: "If she studied more, she ___ pass the exam.", options: ["will", "would", "wants", "shall"], answer: "would", hint: "Hypothèse irréelle du présent : would + base verbale." }
      ]
    },
    {
      level: "B2",
      title: "La voix passive (Passive Voice)",
      explanation:
        "La voix passive met l'accent sur l'action plutôt que sur l'agent : be + participe passé (+ by). " +
        "Active : Shakespeare wrote Hamlet. Passive : Hamlet was written by Shakespeare. " +
        "Elle est fréquente dans les textes formels, scientifiques et journalistiques.",
      examples: [
        "The bridge was built in 1900. — Le pont a été construit en 1900.",
        "English is spoken all over the world. — L'anglais est parlé dans le monde entier.",
        "The results will be published soon. — Les résultats seront publiés bientôt."
      ],
      exercises: [
        { type: "blank", question: "This house ___ (to build) in 1920.", answer: "was built", hint: "Prétérit passif : was/were + participe passé." },
        { type: "mcq", question: "The report ___ being reviewed right now.", options: ["is", "was", "has", "be"], answer: "is", hint: "Passif progressif : is being + participe passé." },
        { type: "blank", question: "Mistakes were ___ (to make).", answer: "made", hint: "Participe passé irrégulier de make." }
      ]
    },
    {
      level: "B2",
      title: "Les discours indirects (Reported Speech)",
      explanation:
        "Au discours indirect, les temps « reculent » d'un cran : présent → prétérit, prétérit → past perfect. " +
        "Les pronoms et marqueurs de temps changent aussi : now → then, tomorrow → the next day, this → that.",
      examples: [
        "« I am tired », he said. → He said he was tired.",
        "« I will call you », she said. → She said she would call me.",
        "« I saw him yesterday », they said. → They said they had seen him the day before."
      ],
      exercises: [
        { type: "mcq", question: "« I like tea », she said. → She said she ___ tea.", options: ["likes", "liked", "like", "has liked"], answer: "liked", hint: "Le présent recule au prétérit." },
        { type: "mcq", question: "« I will help », he said. → He said he ___ help.", options: ["will", "would", "had", "is going to"], answer: "would", hint: "will devient would au discours indirect." }
      ]
    },
    {
      level: "C1",
      title: "Les inversions emphatiques (Emphatic Inversion)",
      explanation:
        "En anglais soutenu, on inverse le sujet et l'auxiliaire pour insister, surtout après des adverbes négatifs ou restrictifs. " +
        "Never have I seen such a mess. Hardly had she arrived when the phone rang. " +
        "Cette structure est fréquente dans un registre formel, littéraire ou oratoire.",
      examples: [
        "Never have I felt so happy. — Je ne me suis jamais senti si heureux.",
        "Not only did he apologise, but he also offered to pay. — Non seulement il s'est excusé, mais il a aussi proposé de payer.",
        "Rarely does she complain. — Elle se plaint rarement."
      ],
      exercises: [
        { type: "mcq", question: "Never ___ such a beautiful sunset.", options: ["I have seen", "have I seen", "I saw", "did I saw"], answer: "have I seen", hint: "Adverbe négatif en tête : inversion auxiliaire + sujet." },
        { type: "blank", question: "Not only ___ she sing, but she also dances.", answer: "does", hint: "Inversion avec do/does au présent." }
      ]
    },
    {
      level: "C1",
      title: "Les verbes à particule avancés et registres",
      explanation:
        "Au niveau C1, la nuance compte : certains verbes à particule ont un registre formel équivalent. " +
        "put off ↔ postpone, look into ↔ investigate, cut down on ↔ reduce. " +
        "Savoir alterner entre les deux enrichit et précise le style.",
      examples: [
        "The meeting was put off until Friday. (familier) — La réunion a été reportée à vendredi.",
        "The committee postponed the meeting. (formel)",
        "We are looking into the issue. (courant) — Nous examinons le problème."
      ],
      exercises: [
        { type: "mcq", question: "Choose the formal equivalent of « put off »:", options: ["postpone", "drop", "throw", "delay off"], answer: "postpone", hint: "Registre formel = latinate verb." },
        { type: "mcq", question: "« Look into » means:", options: ["ignore", "investigate", "enter", "overlook"], answer: "investigate", hint: "On examine en profondeur." }
      ]
    }
  ],

  quiz: [
    // A1 — QCM
    { level: "A1", type: "mcq", question: "Comment dit-on « bonjour » en anglais ?", options: ["Goodbye", "Hello", "Please", "Sorry"], answer: "Hello" },
    { level: "A1", type: "mcq", question: "Choisis la bonne forme : « She ___ a teacher. »", options: ["am", "is", "are", "be"], answer: "is" },
    { level: "A1", type: "blank", question: "Complète : « I have two ___ (chat → cats au pluriel). »", answer: "cats", hint: "Pluriel régulier en -s." },
    { level: "A1", type: "match", pairs: [["apple", "pomme"], ["bread", "pain"], ["milk", "lait"], ["cheese", "fromage"]] },
    { level: "A1", type: "mcq", question: "« What time is it? » sert à demander…", options: ["le chemin", "l'heure", "le prix", "la météo"], answer: "l'heure" },
    { level: "A1", type: "blank", question: "Complète : « My sister ___ (avoir) a car. »", answer: "has", hint: "have à la 3e personne du singulier." },
    // A2
    { level: "A2", type: "mcq", question: "Hier, c'était… « yesterday ». Et demain ?", options: ["tomorrow", "today", "next week", "last night"], answer: "tomorrow" },
    { level: "A2", type: "blank", question: "Complète : « We ___ (to visit) Rome two years ago. »", answer: "visited", hint: "Prétérit régulier : -ed." },
    { level: "A2", type: "mcq", question: "« Could you help me? » est…", options: ["un ordre", "une requête polie", "une question sur le passé", "une interdiction"], answer: "une requête polie" },
    { level: "A2", type: "match", pairs: [["airport", "aéroport"], ["station", "gare"], ["ticket", "billet"], ["luggage", "bagages"]] },
    { level: "A2", type: "blank", question: "Complète : « She is ___ (plus grande) than me. »", answer: "taller", hint: "Comparatif de tall = tall + -er." },
    { level: "A2", type: "mcq", question: "Complète : « There ___ a lot of people here. »", options: ["is", "are", "was", "be"], answer: "are" },
    // B1
    { level: "B1", type: "blank", question: "Complète : « I have ___ (déjà) finished my essay. »", answer: "already", hint: "Marqueur du present perfect." },
    { level: "B1", type: "mcq", question: "« If it rains, we ___ stay at home. »", options: ["would", "will", "would have", "had"], answer: "will", hint: "1re conditionnelle : if + présent → will." },
    { level: "B1", type: "match", pairs: [["to achieve", "accomplir"], ["to suggest", "suggérer"], ["deadline", "date limite"], ["reliable", "fiable"]] },
    { level: "B1", type: "blank", question: "Complète : « She is good ___ maths. »", answer: "at", hint: "Préposition fixe : good ___ quelque chose." },
    { level: "B1", type: "mcq", question: "« Although he was tired, he kept working. » — « although » exprime…", options: ["la cause", "la conséquence", "la concession", "le but"], answer: "la concession" },
    // B2
    { level: "B2", type: "blank", question: "Passe à la voix passive : « They built the bridge in 1900. → The bridge ___ in 1900. »", answer: "was built", hint: "Prétérit passif." },
    { level: "B2", type: "mcq", question: "Quel mot est un synonyme de « nevertheless » ?", options: ["therefore", "however", "moreover", "because"], answer: "however" },
    { level: "B2", type: "match", pairs: [["drawback", "inconvénient"], ["scrutiny", "examen attentif"], ["to outweigh", "l'emporter sur"], ["insight", "perspicacité"]] },
    { level: "B2", type: "mcq", question: "« Had I known, I would have called. » est une inversion de…", options: ["If I knew", "If I had known", "When I knew", "I knew"], answer: "If I had known" },
    { level: "B2", type: "blank", question: "Complète : « She insisted ___ paying the bill. »", answer: "on", hint: "Verbe à particule fixe : insist ___ + -ing." },
    // C1
    { level: "C1", type: "mcq", question: "« Ubiquitous » signifie :", options: ["rare", "omniprésent", "inutile", "mystérieux"], answer: "omniprésent" },
    { level: "C1", type: "mcq", question: "Complète : « The new measures may ___ the crisis. » (aggraver)", options: ["mitigate", "exacerbate", "encapsulate", "substantiate"], answer: "exacerbate" },
    { level: "C1", type: "match", pairs: [["stringent", "strict"], ["candid", "franc"], ["ephemeral", "éphémère"], ["pragmatic", "pragmatique"]] },
    { level: "C1", type: "mcq", question: "« Hardly had he entered when the alarm went off. » — la structure utilisée est…", options: ["une question", "une inversion emphatique", "une voix passive", "un discours indirect"], answer: "une inversion emphatique" },
    { level: "C1", type: "blank", question: "Complète : « Her claims were not ___ (étayées) by evidence. »", answer: "substantiated", hint: "Passif : were + participe passé de substantiate." }
  ],

  listening: [
    { level: "A1", sentence: "My name is Anna and I live in London.", fr: "Je m'appelle Anna et je vis à Londres." },
    { level: "A1", sentence: "I have a brother and a sister.", fr: "J'ai un frère et une sœur." },
    { level: "A1", sentence: "The cat is sleeping on the sofa.", fr: "Le chat dort sur le canapé." },
    { level: "A2", sentence: "What time does the train leave tomorrow?", fr: "À quelle heure part le train demain ?" },
    { level: "A2", sentence: "I would like to book a table for two.", fr: "Je voudrais réserver une table pour deux." },
    { level: "A2", sentence: "It was raining when we left the house.", fr: "Il pleuvait quand nous avons quitté la maison." },
    { level: "B1", sentence: "I've been learning English for three years now.", fr: "J'apprends l'anglais depuis trois ans maintenant." },
    { level: "B1", sentence: "If I had more time, I would volunteer at the shelter.", fr: "Si j'avais plus de temps, je ferais du bénévolat au refuge." },
    { level: "B2", sentence: "The report highlights several drawbacks of the current system.", fr: "Le rapport souligne plusieurs inconvénients du système actuel." },
    { level: "B2", sentence: "Had the company acted sooner, the losses would have been smaller.", fr: "Si l'entreprise avait agi plus tôt, les pertes auraient été moindres." },
    { level: "C1", sentence: "Not only did the policy fail, it actually exacerbated the problem.", fr: "Non seulement la politique a échoué, elle a en réalité aggravé le problème." },
    { level: "C1", sentence: "The minister's remarks were widely construed as a veiled criticism.", fr: "Les remarques du ministre ont été largement interprétées comme une critique voilée." }
  ]
};
