window.CONTENT = {
  levels: [
    { id: "A1", name: "Débutant", color: "#45C98B" },
    { id: "A2", name: "Élémentaire", color: "#9CCBF2" },
    { id: "B1", name: "Intermédiaire", color: "#CBB3E6" },
    { id: "B2", name: "Avancé", color: "#F5882E" },
    { id: "C1", name: "Autonome", color: "#FFCB1F" }
  ],

  units: {
    A1: [
      { title: "Commencer à se présenter", lessons: [1, 2, 3, 4] },
      { title: "Décrire le quotidien", lessons: [5, 6, 7, 8] },
      { title: "Demander et s'exprimer", lessons: [9, 10, 11] }
    ],
    A2: [
      { title: "Raconter le passé", lessons: [1, 2] },
      { title: "Quantités et habitudes", lessons: [3, 4] },
      { title: "Parler du futur", lessons: [5, 6] },
      { title: "Conseils, comparaisons", lessons: [7, 8, 9] },
      { title: "Le present perfect", lessons: [10] }
    ],
    B1: [
      { title: "Present perfect en profondeur", lessons: [1, 2] },
      { title: "Les conditionnels", lessons: [3, 4] },
      { title: "Complexifier les phrases", lessons: [5, 6, 7] },
      { title: "Nuancer et relier", lessons: [8, 9, 10, 11] }
    ],
    B2: [
      { title: "Hypothèses et temps parfaits", lessons: [1, 2, 3] },
      { title: "Style et structures", lessons: [4, 5, 6] },
      { title: "Registres et idiomes", lessons: [7, 8] }
    ],
    C1: [
      { title: "Structures emphatiques", lessons: [1, 2, 3] },
      { title: "Économie de langue", lessons: [4, 5] },
      { title: "Nuances lexicales", lessons: [6, 7] }
    ]
  },

  vocabulary: [
    // A1 — essentials
    { en: "hello", fr: "bonjour", level: "A1", ipa: "/həˈləʊ/", ex: "Hello, my name is Ben.", exfr: "Bonjour, je m'appelle Ben.", syn: ["hi", "hey"], collo: ["say hello", "hello everyone"] },
    { en: "goodbye", fr: "au revoir", level: "A1", ipa: "/ˌɡʊdˈbaɪ/", ex: "She said goodbye and left.", exfr: "Elle a dit au revoir et est partie.", syn: ["bye", "farewell"], collo: ["say goodbye", "kiss goodbye"] },
    { en: "please", fr: "s'il te plaît", level: "A1", ipa: "/pliːz/", ex: "Can you help me, please?", exfr: "Peux-tu m'aider, s'il te plaît ?", syn: [], collo: ["yes please", "please sit down"] },
    { en: "thank you", fr: "merci", level: "A1", ipa: "/ˈθæŋk juː/", ex: "Thank you for your help.", exfr: "Merci pour ton aide.", syn: ["thanks", "cheers"], collo: ["thank you so much", "thank you very much"] },
    { en: "house", fr: "maison", level: "A1", ipa: "/haʊs/", ex: "Their house has a red door.", exfr: "Leur maison a une porte rouge.", syn: ["home"], collo: ["move house", "at my house"] },
    { en: "water", fr: "eau", level: "A1", ipa: "/ˈwɔːtə/", ex: "I drink two litres of water a day.", exfr: "Je bois deux litres d'eau par jour.", syn: [], collo: ["a glass of water", "drinking water"] },
    { en: "friend", fr: "ami", level: "A1", ipa: "/frend/", ex: "Tom is my best friend.", exfr: "Tom est mon meilleur ami.", syn: ["mate", "buddy"], collo: ["best friend", "make friends"] },
    { en: "school", fr: "école", level: "A1", ipa: "/skuːl/", ex: "The children walk to school.", exfr: "Les enfants vont à l'école à pied.", syn: [], collo: ["go to school", "primary school"] },
    { en: "dog", fr: "chien", level: "A1", ipa: "/dɒɡ/", ex: "My dog loves running in the park.", exfr: "Mon chien adore courir dans le parc.", syn: [], collo: ["walk the dog", "guide dog"] },
    { en: "cat", fr: "chat", level: "A1", ipa: "/kæt/", ex: "The cat is sleeping on the sofa.", exfr: "Le chat dort sur le canapé.", syn: [], collo: ["cat lover", "stray cat"] },
    { en: "food", fr: "nourriture", level: "A1", ipa: "/fuːd/", ex: "Italian food is delicious.", exfr: "La cuisine italienne est délicieuse.", syn: [], collo: ["fast food", "food market"] },
    { en: "book", fr: "livre", level: "A1", ipa: "/bʊk/", ex: "I'm reading a great book.", exfr: "Je lis un super livre.", syn: [], collo: ["read a book", "book club"] },
    { en: "family", fr: "famille", level: "A1", ipa: "/ˈfæməli/", ex: "My family lives in Manchester.", exfr: "Ma famille habite à Manchester.", syn: ["relatives"], collo: ["close family", "family tree"] },
    { en: "morning", fr: "matin", level: "A1", ipa: "/ˈmɔːnɪŋ/", ex: "I go running every morning.", exfr: "Je cours tous les matins.", syn: [], collo: ["good morning", "in the morning"] },
    { en: "night", fr: "nuit", level: "A1", ipa: "/naɪt/", ex: "The streets are quiet at night.", exfr: "Les rues sont calmes la nuit.", syn: ["evening"], collo: ["good night", "at night"] },
    { en: "big", fr: "grand", level: "A1", ipa: "/bɪɡ/", ex: "London is a big city.", exfr: "Londres est une grande ville.", syn: ["large", "huge"], collo: ["big city", "big decision"] },
    { en: "small", fr: "petit", level: "A1", ipa: "/smɔːl/", ex: "We live in a small flat.", exfr: "Nous vivons dans un petit appartement.", syn: ["little", "tiny"], collo: ["small town", "small details"] },
    { en: "to eat", fr: "manger", level: "A1", ipa: "/iːt/", ex: "We usually eat at seven.", exfr: "Nous mangeons d'habitude à sept heures.", syn: ["to have"], collo: ["eat out", "eat well"] },
    { en: "to drink", fr: "boire", level: "A1", ipa: "/drɪŋk/", ex: "Would you like something to drink?", exfr: "Tu voudrais quelque chose à boire ?", syn: [], collo: ["drink water", "something to drink"] },
    { en: "to work", fr: "travailler", level: "A1", ipa: "/wɜːk/", ex: "She works in a hospital.", exfr: "Elle travaille dans un hôpital.", syn: [], collo: ["go to work", "work from home"] },
    { en: "bread", fr: "pain", level: "A1", ipa: "/bred/", ex: "I bought fresh bread this morning.", exfr: "J'ai acheté du pain frais ce matin.", syn: ["loaf"], collo: ["a slice of bread", "brown bread"] },
    { en: "apple", fr: "pomme", level: "A1", ipa: "/ˈæpl/", ex: "An apple a day keeps the doctor away.", exfr: "Une pomme par jour éloigne le médecin.", syn: [], collo: ["apple juice", "apple tree"] },
    { en: "car", fr: "voiture", level: "A1", ipa: "/kɑː/", ex: "My car is ten years old.", exfr: "Ma voiture a dix ans.", syn: [], collo: ["by car", "car park"] },
    { en: "city", fr: "ville", level: "A1", ipa: "/ˈsɪti/", ex: "York is a beautiful city.", exfr: "York est une belle ville.", syn: ["town"], collo: ["city centre", "capital city"] },
    { en: "money", fr: "argent", level: "A1", ipa: "/ˈmʌni/", ex: "This jacket costs a lot of money.", exfr: "Cette veste coûte très cher.", syn: ["cash"], collo: ["spend money", "save money"] },
    { en: "door", fr: "porte", level: "A1", ipa: "/dɔː/", ex: "Can you close the door, please?", exfr: "Peux-tu fermer la porte, s'il te plaît ?", syn: [], collo: ["front door", "open the door"] },
    { en: "table", fr: "table", level: "A1", ipa: "/ˈteɪbl/", ex: "Your keys are on the table.", exfr: "Tes clés sont sur la table.", syn: [], collo: ["kitchen table", "set the table"] },
    { en: "happy", fr: "heureux", level: "A1", ipa: "/ˈhæpi/", ex: "She looks really happy today.", exfr: "Elle a l'air vraiment heureuse aujourd'hui.", syn: ["glad", "cheerful"], collo: ["happy birthday", "happy ending"] },
    { en: "sad", fr: "triste", level: "A1", ipa: "/sæd/", ex: "The film's ending is really sad.", exfr: "La fin du film est vraiment triste.", syn: ["unhappy"], collo: ["sad news", "feel sad"] },
    { en: "cold", fr: "froid", level: "A1", ipa: "/kəʊld/", ex: "It's cold outside — wear a coat.", exfr: "Il fait froid dehors — mets un manteau.", syn: ["chilly"], collo: ["catch a cold", "freezing cold"] },
    { en: "hot", fr: "chaud", level: "A1", ipa: "/hɒt/", ex: "This tea is too hot to drink.", exfr: "Ce thé est trop chaud pour boire.", syn: ["warm"], collo: ["hot weather", "boiling hot"] },
    { en: "to speak", fr: "parler", level: "A1", ipa: "/spiːk/", ex: "Do you speak English?", exfr: "Parlez-vous anglais ?", syn: ["to talk"], collo: ["speak up", "speak a language"] },
    { en: "to sleep", fr: "dormir", level: "A1", ipa: "/sliːp/", ex: "I slept eight hours last night.", exfr: "J'ai dormi huit heures cette nuit.", syn: [], collo: ["go to sleep", "sleep well"] },
    { en: "today", fr: "aujourd'hui", level: "A1", ipa: "/təˈdeɪ/", ex: "Today is my first day at work.", exfr: "Aujourd'hui, c'est mon premier jour de travail.", syn: [], collo: ["earlier today", "today only"] },
    { en: "week", fr: "semaine", level: "A1", ipa: "/wiːk/", ex: "I'll finish the report this week.", exfr: "Je finirai le rapport cette semaine.", syn: [], collo: ["next week", "once a week"] },
    // A2 — daily life
    { en: "however", fr: "cependant", level: "A2", ipa: "/haʊˈevə/", ex: "The plan is good; however, it costs a lot.", exfr: "Le plan est bon ; cependant, il coûte cher.", syn: ["nevertheless"], collo: ["however small", "however difficult"] },
    { en: "weather", fr: "météo", level: "A2", ipa: "/ˈweðə/", ex: "The weather is lovely this week.", exfr: "Il fait très beau cette semaine.", syn: [], collo: ["weather forecast", "bad weather"] },
    { en: "journey", fr: "voyage", level: "A2", ipa: "/ˈdʒɜːni/", ex: "The journey takes about three hours.", exfr: "Le voyage dure environ trois heures.", syn: ["trip"], collo: ["safe journey", "long journey"] },
    { en: "to borrow", fr: "emprunter", level: "A2", ipa: "/ˈbɒrəʊ/", ex: "Can I borrow your pen?", exfr: "Puis-je emprunter ton stylo ?", syn: [], collo: ["borrow money", "borrow a book"] },
    { en: "to lend", fr: "prêter", level: "A2", ipa: "/lend/", ex: "She lent me her umbrella.", exfr: "Elle m'a prêté son parapluie.", syn: [], collo: ["lend a hand", "lend money"] },
    { en: "crowded", fr: "bondé", level: "A2", ipa: "/ˈkraʊdɪd/", ex: "The train was crowded this morning.", exfr: "Le train était bondé ce matin.", syn: ["packed", "busy"], collo: ["crowded street", "too crowded"] },
    { en: "cheap", fr: "pas cher", level: "A2", ipa: "/tʃiːp/", ex: "These shoes were really cheap.", exfr: "Ces chaussures étaient vraiment pas chères.", syn: ["inexpensive"], collo: ["dirt cheap", "cheap flights"] },
    { en: "expensive", fr: "cher", level: "A2", ipa: "/ɪkˈspensɪv/", ex: "Restaurants here are expensive.", exfr: "Les restaurants ici sont chers.", syn: ["costly", "pricey"], collo: ["too expensive", "expensive taste"] },
    { en: "healthy", fr: "en bonne santé", level: "A2", ipa: "/ˈhelθi/", ex: "She eats healthy food every day.", exfr: "Elle mange sainement tous les jours.", syn: ["fit", "wholesome"], collo: ["healthy lifestyle", "stay healthy"] },
    { en: "to complain", fr: "se plaindre", level: "A2", ipa: "/kəmˈpleɪn/", ex: "He complained about the noise.", exfr: "Il s'est plaint du bruit.", syn: ["to grumble", "to moan"], collo: ["complain about", "complain to"] },
    { en: "advice", fr: "conseil", level: "A2", ipa: "/ədˈvaɪs/", ex: "Let me give you some advice.", exfr: "Laisse-moi te donner un conseil.", syn: ["tips", "guidance"], collo: ["a piece of advice", "take my advice"] },
    { en: "appointment", fr: "rendez-vous", level: "A2", ipa: "/əˈpɔɪntmənt/", ex: "I have a dentist appointment at four.", exfr: "J'ai un rendez-vous chez le dentiste à 16 h.", syn: ["meeting"], collo: ["make an appointment", "keep an appointment"] },
    { en: "neighbour", fr: "voisin", level: "A2", ipa: "/ˈneɪbə/", ex: "Our neighbour has three cats.", exfr: "Notre voisin a trois chats.", syn: [], collo: ["next-door neighbour", "friendly neighbour"] },
    { en: "kitchen", fr: "cuisine", level: "A2", ipa: "/ˈkɪtʃɪn/", ex: "We renovated the kitchen last year.", exfr: "Nous avons rénové la cuisine l'an dernier.", syn: [], collo: ["kitchen sink", "in the kitchen"] },
    { en: "to arrive", fr: "arriver", level: "A2", ipa: "/əˈraɪv/", ex: "The bus arrived ten minutes late.", exfr: "Le bus est arrivé avec dix minutes de retard.", syn: ["to reach", "to get there"], collo: ["arrive on time", "arrive late"] },
    { en: "hobby", fr: "loisir", level: "A2", ipa: "/ˈhɒbi/", ex: "My hobby is photography.", exfr: "Mon loisir, c'est la photographie.", syn: ["pastime"], collo: ["take up a hobby", "favourite hobby"] },
    { en: "airport", fr: "aéroport", level: "A2", ipa: "/ˈeəpɔːt/", ex: "We got to the airport two hours early.", exfr: "Nous sommes arrivés à l'aéroport deux heures en avance.", syn: [], collo: ["airport security", "get to the airport"] },
    { en: "luggage", fr: "bagages", level: "A2", ipa: "/ˈlʌɡɪdʒ/", ex: "My luggage didn't arrive with my flight.", exfr: "Mes bagages ne sont pas arrivés avec mon vol.", syn: ["baggage"], collo: ["hand luggage", "luggage rack"] },
    { en: "traffic", fr: "circulation", level: "A2", ipa: "/ˈtræfɪk/", ex: "We were stuck in traffic for an hour.", exfr: "Nous sommes restés bloqués dans la circulation une heure.", syn: [], collo: ["traffic jam", "heavy traffic"] },
    { en: "recipe", fr: "recette", level: "A2", ipa: "/ˈresəpi/", ex: "This soup recipe is my grandmother's.", exfr: "Cette recette de soupe vient de ma grand-mère.", syn: [], collo: ["follow a recipe", "family recipe"] },
    { en: "bill", fr: "addition / facture", level: "A2", ipa: "/bɪl/", ex: "Could we have the bill, please?", exfr: "Pourrions-nous avoir l'addition, s'il vous plaît ?", syn: ["check", "invoice"], collo: ["pay the bill", "electricity bill"] },
    { en: "crowd", fr: "foule", level: "A2", ipa: "/kraʊd/", ex: "A huge crowd watched the match.", exfr: "Une foule immense a regardé le match.", syn: ["mass"], collo: ["a crowd of people", "draw a crowd"] },
    { en: "to miss", fr: "manquer / rater", level: "A2", ipa: "/mɪs/", ex: "I missed the last train home.", exfr: "J'ai raté le dernier train pour rentrer.", syn: ["to skip"], collo: ["miss the bus", "miss someone"] },
    { en: "to reach", fr: "atteindre", level: "A2", ipa: "/riːtʃ/", ex: "We reached the summit at noon.", exfr: "Nous avons atteint le sommet à midi.", syn: ["to arrive at", "to get to"], collo: ["reach a decision", "reach an agreement"] },
    { en: "suddenly", fr: "soudain", level: "A2", ipa: "/ˈsʌdənli/", ex: "Suddenly, all the lights went out.", exfr: "Soudain, toutes les lumières se sont éteintes.", syn: ["all of a sudden"], collo: ["suddenly appear", "quite suddenly"] },
    { en: "slowly", fr: "lentement", level: "A2", ipa: "/ˈsləʊli/", ex: "Please speak more slowly.", exfr: "Parle plus lentement, s'il te plaît.", syn: ["gently"], collo: ["slowly but surely", "drive slowly"] },
    { en: "loud", fr: "bruyant", level: "A2", ipa: "/laʊd/", ex: "The music was too loud.", exfr: "La musique était trop forte.", syn: ["noisy"], collo: ["out loud", "loud music"] },
    { en: "quiet", fr: "calme / silencieux", level: "A2", ipa: "/ˈkwaɪət/", ex: "The library is nice and quiet.", exfr: "La bibliothèque est agréable et silencieuse.", syn: ["silent", "calm"], collo: ["keep quiet", "peace and quiet"] },
    // B1 — opinions & society
    { en: "achieve", fr: "accomplir, atteindre", level: "B1", ipa: "/əˈtʃiːv/", ex: "She achieved her goal of running a marathon.", exfr: "Elle a atteint son objectif de courir un marathon.", syn: ["to accomplish", "to attain"], collo: ["achieve a goal", "achieve success"] },
    { en: "improve", fr: "améliorer", level: "B1", ipa: "/ɪmˈpruːv/", ex: "My English improved a lot last year.", exfr: "Mon anglais s'est beaucoup amélioré l'an dernier.", syn: ["to get better", "to enhance"], collo: ["improve skills", "room for improvement"] },
    { en: "though", fr: "bien que / pourtant", level: "B1", ipa: "/ðəʊ/", ex: "I liked the film, though the ending was strange.", exfr: "J'ai aimé le film, pourtant la fin était étrange.", syn: ["although", "however"], collo: ["even though", "as though"] },
    { en: "reliable", fr: "fiable", level: "B1", ipa: "/rɪˈlaɪəbl/", ex: "He's a reliable colleague — he never misses a deadline.", exfr: "C'est un collègue fiable — il ne rate jamais une échéance.", syn: ["dependable", "trustworthy"], collo: ["reliable source", "reliable car"] },
    { en: "to afford", fr: "se permettre (financièrement)", level: "B1", ipa: "/əˈfɔːd/", ex: "We can't afford a new car right now.", exfr: "Nous ne pouvons pas nous permettre une nouvelle voiture en ce moment.", syn: [], collo: ["can't afford", "afford to buy"] },
    { en: "achievement", fr: "réussite", level: "B1", ipa: "/əˈtʃiːvmənt/", ex: "Winning the prize was a great achievement.", exfr: "Gagner le prix fut une grande réussite.", syn: ["accomplishment", "success"], collo: ["a sense of achievement", "remarkable achievement"] },
    { en: "environment", fr: "environnement", level: "B1", ipa: "/ɪnˈvaɪrənmənt/", ex: "We must protect the environment.", exfr: "Nous devons protéger l'environnement.", syn: ["surroundings"], collo: ["protect the environment", "working environment"] },
    { en: "to suggest", fr: "suggérer", level: "B1", ipa: "/səˈdʒest/", ex: "I suggest taking an earlier train.", exfr: "Je suggère de prendre un train plus tôt.", syn: ["to propose", "to recommend"], collo: ["suggest an idea", "strongly suggest"] },
    { en: "awkward", fr: "gênant, maladroit", level: "B1", ipa: "/ˈɔːkwəd/", ex: "There was an awkward silence after his joke.", exfr: "Il y a eu un silence gênant après sa blague.", syn: ["uncomfortable", "embarrassing"], collo: ["awkward silence", "feel awkward"] },
    { en: "deadline", fr: "date limite", level: "B1", ipa: "/ˈdedlaɪn/", ex: "The deadline for the project is Friday.", exfr: "La date limite du projet est vendredi.", syn: ["due date"], collo: ["meet a deadline", "tight deadline"] },
    { en: "to emphasise", fr: "mettre l'accent sur", level: "B1", ipa: "/ˈemfəsaɪz/", ex: "She emphasised the importance of practice.", exfr: "Elle a mis l'accent sur l'importance de la pratique.", syn: ["to stress", "to highlight"], collo: ["emphasise the need", "strongly emphasise"] },
    { en: "pressure", fr: "pression", level: "B1", ipa: "/ˈpreʃə/", ex: "He works well under pressure.", exfr: "Il travaille bien sous pression.", syn: ["stress", "strain"], collo: ["under pressure", "put pressure on"] },
    { en: "skilful", fr: "habile", level: "B1", ipa: "/ˈskɪlfl/", ex: "The skilful waiter handled every complaint calmly.", exfr: "Le serveur habile a géré chaque plainte calmement.", syn: ["skilled", "adept"], collo: ["skilful player", "highly skilful"] },
    { en: "waste", fr: "gaspillage / déchets", level: "B1", ipa: "/weɪst/", ex: "Throwing away that food is a waste.", exfr: "Jeter cette nourriture est un gaspillage.", syn: ["rubbish"], collo: ["a waste of time", "waste money"] },
    { en: "to apply", fr: "postuler", level: "B1", ipa: "/əˈplaɪ/", ex: "I applied for three jobs this week.", exfr: "J'ai postulé à trois emplois cette semaine.", syn: [], collo: ["apply for a job", "apply online"] },
    { en: "salary", fr: "salaire", level: "B1", ipa: "/ˈsæləri/", ex: "The job comes with a good salary.", exfr: "L'emploi offre un bon salaire.", syn: ["pay", "wage"], collo: ["annual salary", "salary rise"] },
    { en: "experience", fr: "expérience", level: "B1", ipa: "/ɪkˈspɪəriəns/", ex: "She has ten years of experience in marketing.", exfr: "Elle a dix ans d'expérience en marketing.", syn: ["background", "expertise"], collo: ["work experience", "hands-on experience"] },
    { en: "to hire", fr: "embaucher", level: "B1", ipa: "/ˈhaɪə/", ex: "The company hired five new engineers.", exfr: "L'entreprise a embauché cinq nouveaux ingénieurs.", syn: ["to recruit", "to employ"], collo: ["hire staff", "newly hired"] },
    { en: "to quit", fr: "démissionner / arrêter", level: "B1", ipa: "/kwɪt/", ex: "He quit his job to travel.", exfr: "Il a quitté son travail pour voyager.", syn: ["to resign", "to leave"], collo: ["quit smoking", "quit a job"] },
    { en: "knowledge", fr: "savoir, connaissances", level: "B1", ipa: "/ˈnɒlɪdʒ/", ex: "Her knowledge of history is impressive.", exfr: "Sa connaissance de l'histoire est impressionnante.", syn: ["understanding", "know-how"], collo: ["general knowledge", "to my knowledge"] },
    { en: "to realise", fr: "se rendre compte", level: "B1", ipa: "/ˈriːəlaɪz/", ex: "I didn't realise how late it was.", exfr: "Je ne me rendais pas compte qu'il était si tard.", syn: ["to understand", "to become aware"], collo: ["suddenly realise", "make someone realise"] },
    { en: "eventually", fr: "finalement", level: "B1", ipa: "/ɪˈventʃuəli/", ex: "Eventually, the traffic cleared and we drove home.", exfr: "Finalement, la circulation s'est dégagée et nous sommes rentrés.", syn: ["finally", "in the end"], collo: ["but eventually", "eventually agreed"] },
    { en: "accurate", fr: "précis, exact", level: "B1", ipa: "/ˈækjərət/", ex: "The weather forecast was surprisingly accurate.", exfr: "La prévision météo était étonnamment précise.", syn: ["precise", "exact"], collo: ["accurate information", "highly accurate"] },
    { en: "to reduce", fr: "réduire", level: "B1", ipa: "/rɪˈdjuːs/", ex: "The city reduced speed limits in the centre.", exfr: "La ville a réduit les limites de vitesse dans le centre.", syn: ["to cut", "to lower", "to decrease"], collo: ["reduce costs", "reduce the risk"] },
    { en: "to increase", fr: "augmenter", level: "B1", ipa: "/ɪnˈkriːs/", ex: "Prices increased by 5% this year.", exfr: "Les prix ont augmenté de 5 % cette année.", syn: ["to rise", "to grow", "to go up"], collo: ["increase sharply", "on the increase"] },
    { en: "survey", fr: "sondage, enquête", level: "B1", ipa: "/ˈsɜːveɪ/", ex: "The survey showed that most people work from home on Fridays.", exfr: "Le sondage a montré que la plupart des gens télétravaillent le vendredi.", syn: ["poll", "study"], collo: ["carry out a survey", "survey results"] },
    // B2 — argumentation
    { en: "nevertheless", fr: "néanmoins", level: "B2", ipa: "/ˌnevəðəˈles/", ex: "The task was hard; nevertheless, she finished it on time.", exfr: "La tâche était difficile ; néanmoins, elle l'a terminée à temps.", syn: ["nonetheless", "even so"], collo: ["but nevertheless", "nevertheless remain"] },
    { en: "to acknowledge", fr: "reconnaître", level: "B2", ipa: "/əkˈnɒlɪdʒ/", ex: "He acknowledged that he had made a mistake.", exfr: "Il a reconnu qu'il avait fait une erreur.", syn: ["to admit", "to concede"], collo: ["acknowledge the problem", "widely acknowledged"] },
    { en: "widespread", fr: "répandu", level: "B2", ipa: "/ˈwaɪdspræd/", ex: "The storm caused widespread damage.", exfr: "La tempête a causé des dégâts étendus.", syn: ["common", "extensive", "prevalent"], collo: ["widespread support", "widespread use"] },
    { en: "drawback", fr: "inconvénient", level: "B2", ipa: "/ˈdrɔːbæk/", ex: "The main drawback of the plan is its cost.", exfr: "Le principal inconvénient du plan est son coût.", syn: ["disadvantage", "downside"], collo: ["main drawback", "major drawback"] },
    { en: "to undermine", fr: "saper, affaiblir", level: "B2", ipa: "/ˌʌndəˈmaɪn/", ex: "Constant criticism can undermine someone's confidence.", exfr: "Les critiques constantes peuvent saper la confiance de quelqu'un.", syn: ["to weaken", "to sabotage"], collo: ["undermine confidence", "undermine efforts"] },
    { en: "compelling", fr: "convaincant", level: "B2", ipa: "/kəmˈpelɪŋ/", ex: "She made a compelling argument for change.", exfr: "Elle a présenté un argument convaincant en faveur du changement.", syn: ["persuasive", "convincing"], collo: ["compelling evidence", "compelling reason"] },
    { en: "scrutiny", fr: "examen attentif", level: "B2", ipa: "/ˈskruːtəni/", ex: "The deal came under close scrutiny from regulators.", exfr: "L'accord a fait l'objet d'un examen attentif des régulateurs.", syn: ["examination", "inspection"], collo: ["under scrutiny", "close scrutiny"] },
    { en: "to outweigh", fr: "l'emporter sur", level: "B2", ipa: "/ˌaʊtˈweɪ/", ex: "The benefits outweigh the risks.", exfr: "Les avantages l'emportent sur les risques.", syn: ["to exceed", "to prevail over"], collo: ["outweigh the risks", "outweigh the costs"] },
    { en: "cumbersome", fr: "lourd, encombrant", level: "B2", ipa: "/ˈkʌmbəsəm/", ex: "The old filing system was slow and cumbersome.", exfr: "L'ancien système de classement était lent et lourd.", syn: ["unwieldy", "bulky"], collo: ["cumbersome process", "cumbersome equipment"] },
    { en: "insight", fr: "perspicacité", level: "B2", ipa: "/ˈɪnsaɪt/", ex: "The book offers real insight into rural life.", exfr: "Le livre offre une véritable perspective sur la vie rurale.", syn: ["understanding", "perception"], collo: ["gain insight", "valuable insight"] },
    { en: "to foster", fr: "favoriser, encourager", level: "B2", ipa: "/ˈfɒstə/", ex: "Good managers foster teamwork.", exfr: "Les bons managers favorisent le travail d'équipe.", syn: ["to encourage", "to promote", "to nurture"], collo: ["foster relationships", "foster growth"] },
    { en: "threshold", fr: "seuil", level: "B2", ipa: "/ˈθreʃhəʊld/", ex: "The noise level is just below the legal threshold.", exfr: "Le niveau de bruit est juste en dessous du seuil légal.", syn: ["limit", "boundary"], collo: ["cross the threshold", "on the threshold of"] },
    { en: "outcome", fr: "résultat, issue", level: "B2", ipa: "/ˈaʊtkʌm/", ex: "We are waiting for the outcome of the talks.", exfr: "Nous attendons l'issue des négociations.", syn: ["result", "consequence"], collo: ["final outcome", "possible outcomes"] },
    { en: "to assess", fr: "évaluer", level: "B2", ipa: "/əˈses/", ex: "Teachers assess students' progress each term.", exfr: "Les enseignants évaluent les progrès des élèves chaque trimestre.", syn: ["to evaluate", "to judge", "to estimate"], collo: ["assess the impact", "assess the situation"] },
    { en: "bias", fr: "parti pris, biais", level: "B2", ipa: "/ˈbaɪəs/", ex: "The study was criticised for its political bias.", exfr: "L'étude a été critiquée pour son biais politique.", syn: ["prejudice", "partiality"], collo: ["media bias", "unconscious bias"] },
    { en: "to encounter", fr: "rencontrer (une difficulté)", level: "B2", ipa: "/ɪnˈkaʊntə/", ex: "You may encounter some resistance at first.", exfr: "Vous pouvez rencontrer de la résistance au début.", syn: ["to come across", "to face"], collo: ["encounter problems", "encounter opposition"] },
    { en: "genuine", fr: "authentique, sincère", level: "B2", ipa: "/ˈdʒenjuɪn/", ex: "She showed genuine concern for the patients.", exfr: "Elle a montré une réelle préoccupation pour les patients.", syn: ["authentic", "sincere", "real"], collo: ["genuine interest", "genuine concern"] },
    { en: "to distort", fr: "déformer", level: "B2", ipa: "/dɪˈstɔːt/", ex: "The media distorted his words.", exfr: "Les médias ont déformé ses paroles.", syn: ["to misrepresent", "to twist"], collo: ["distort the truth", "distort reality"] },
    { en: "feasible", fr: "réalisable", level: "B2", ipa: "/ˈfiːzəbl/", ex: "Is the project feasible within six months?", exfr: "Le projet est-il réalisable en six mois ?", syn: ["possible", "workable", "viable"], collo: ["feasible plan", "financially feasible"] },
    { en: "reluctant", fr: "réticent", level: "B2", ipa: "/rɪˈlʌktənt/", ex: "He was reluctant to admit his error.", exfr: "Il était réticent à admettre son erreur.", syn: ["unwilling", "hesitant"], collo: ["reluctant to", "reluctant agreement"] },
    { en: "to trigger", fr: "déclencher", level: "B2", ipa: "/ˈtrɪɡə/", ex: "The news triggered a wave of protests.", exfr: "La nouvelle a déclenché une vague de manifestations.", syn: ["to spark", "to set off", "to provoke"], collo: ["trigger a reaction", "trigger a debate"] },
    { en: "subtle", fr: "subtil", level: "B2", ipa: "/ˈsʌtl/", ex: "There's a subtle difference between the two words.", exfr: "Il y a une différence subtile entre les deux mots.", syn: ["delicate", "faint", "understated"], collo: ["subtle difference", "subtle change"] },
    // C1 — nuance & register
    { en: "ubiquitous", fr: "omniprésent", level: "C1", ipa: "/juːˈbɪkwɪtəs/", ex: "Smartphones are now ubiquitous in schools.", exfr: "Les smartphones sont désormais omniprésents dans les écoles.", syn: ["omnipresent", "pervasive"], collo: ["ubiquitous presence", "now ubiquitous"] },
    { en: "to exacerbate", fr: "exacerber, aggraver", level: "C1", ipa: "/ɪɡˈzæsəbeɪt/", ex: "Cutting the budget will only exacerbate the problem.", exfr: "Réduire le budget ne fera qu'aggraver le problème.", syn: ["to worsen", "to aggravate", "to intensify"], collo: ["exacerbate tensions", "exacerbate the situation"] },
    { en: "nuance", fr: "nuance", level: "C1", ipa: "/ˈnjuːɑːns/", ex: "The translator captured every nuance of the poem.", exfr: "Le traducteur a capturé chaque nuance du poème.", syn: ["subtlety", "shade", "distinction"], collo: ["nuances of meaning", "a subtle nuance"] },
    { en: "to encapsulate", fr: "encapsuler, résumer", level: "C1", ipa: "/ɪnˈkæpsjuleɪt/", ex: "One sentence encapsulates the whole book.", exfr: "Une phrase résume tout le livre.", syn: ["to summarise", "to capture", "to embody"], collo: ["perfectly encapsulates", "encapsulate the idea"] },
    { en: "pragmatic", fr: "pragmatique", level: "C1", ipa: "/præɡˈmætɪk/", ex: "We need a pragmatic approach to the crisis.", exfr: "Nous avons besoin d'une approche pragmatique de la crise.", syn: ["practical", "realistic", "sensible"], collo: ["pragmatic approach", "pragmatic solution"] },
    { en: "serendipity", fr: "heureux hasard", level: "C1", ipa: "/ˌserənˈdɪpəti/", ex: "Meeting her on that train was pure serendipity.", exfr: "La rencontrer dans ce train fut un pur heureux hasard.", syn: ["fluke", "happy accident", "luck"], collo: ["pure serendipity", "by serendipity"] },
    { en: "to mitigate", fr: "atténuer", level: "C1", ipa: "/ˈmɪtɪɡeɪt/", ex: "Planting trees helps mitigate flooding.", exfr: "Planter des arbres aide à atténuer les inondations.", syn: ["to alleviate", "to reduce", "to soften"], collo: ["mitigate the effects", "mitigate risk"] },
    { en: "stringent", fr: "strict, rigoureux", level: "C1", ipa: "/ˈstrɪndʒənt/", ex: "The lab follows stringent safety rules.", exfr: "Le laboratoire suit des règles de sécurité strictes.", syn: ["strict", "rigorous", "tight"], collo: ["stringent regulations", "stringent standards"] },
    { en: "candid", fr: "franc, sincère", level: "C1", ipa: "/ˈkændɪd/", ex: "She gave a candid account of her failure.", exfr: "Elle a donné un récit franc de son échec.", syn: ["frank", "honest", "straightforward"], collo: ["candid conversation", "to be candid"] },
    { en: "to substantiate", fr: "étayer, justifier", level: "C1", ipa: "/səbˈstænʃieɪt/", ex: "Can you substantiate your claim with data?", exfr: "Peux-tu étayer ton affirmation avec des données ?", syn: ["to justify", "to support", "to validate"], collo: ["substantiate a claim", "fully substantiated"] },
    { en: "ephemeral", fr: "éphémère", level: "C1", ipa: "/ɪˈfemərəl/", ex: "Fame on social media is often ephemeral.", exfr: "La célébrité sur les réseaux sociaux est souvent éphémère.", syn: ["fleeting", "short-lived", "transient"], collo: ["ephemeral nature", "ephemeral success"] },
    { en: "to galvanise", fr: "galvaniser, stimuler", level: "C1", ipa: "/ˈɡælvənaɪz/", ex: "The crisis galvanised the community into action.", exfr: "La crise a galvanisé la communauté et l'a poussée à agir.", syn: ["to spur", "to rouse", "to stimulate"], collo: ["galvanise into action", "galvanise public opinion"] },
    { en: "poignant", fr: "poignant, touchant", level: "C1", ipa: "/ˈpɔɪnjənt/", ex: "The film's final scene is deeply poignant.", exfr: "La scène finale du film est profondément poignante.", syn: ["touching", "moving", "heartfelt"], collo: ["poignant reminder", "deeply poignant"] },
    { en: "to undermine", fr: "saper, miner", level: "C1", ipa: "/ˌʌndəˈmaɪn/", ex: "Constant criticism can undermine someone's confidence.", exfr: "Les critiques constantes peuvent saper la confiance de quelqu'un.", syn: ["to weaken", "to sabotage"], collo: ["undermine confidence", "undermine efforts"] },
    { en: "conspicuous", fr: "voyant, remarquable", level: "C1", ipa: "/kənˈspɪkjuəs/", ex: "His red coat made him conspicuous in the crowd.", exfr: "Son manteau rouge le rendait voyant dans la foule.", syn: ["noticeable", "striking", "obvious"], collo: ["conspicuous by its absence", "highly conspicuous"] },
    { en: "to vilify", fr: "diaboliser", level: "C1", ipa: "/ˈvɪlɪfaɪ/", ex: "The press vilified the referee after the match.", exfr: "La presse a diabolisé l'arbitre après le match.", syn: ["to condemn", "to denigrate", "to slander"], collo: ["vilified by the press", "unfairly vilified"] },
    { en: "myriad", fr: "une myriade, d'innombrables", level: "C1", ipa: "/ˈmɪriəd/", ex: "The report highlights a myriad of obstacles.", exfr: "Le rapport souligne une myriade d'obstacles.", syn: ["countless", "innumerable", "endless"], collo: ["a myriad of", "myriad options"] },
    { en: "precarious", fr: "précaire", level: "C1", ipa: "/prɪˈkeəriəs/", ex: "Many freelancers live in a precarious financial situation.", exfr: "Beaucoup de freelances vivent dans une situation financière précaire.", syn: ["uncertain", "insecure", "unstable"], collo: ["precarious situation", "precarious existence"] }
  ],

  grammar: [
    {
      level: "A1",
      order: 1,
      title: "Le verbe be (am / is / are)",
      explanation: "Le verbe be (être) est le premier verbe à connaître. On utilise am avec I, is avec he/she/it et are avec you/we/they. À la négation, on ajoute not : I am not, she isn't, they aren't.",
      examples: [
   "I am a student. — Je suis étudiant.",
   "She is my sister. — C'est ma sœur.",
   "We are tired. — Nous sommes fatigués.",
   "He isn't at home. — Il n'est pas à la maison."
      ],
      exercises: [
   { "type": "blank", "question": "She ___ my best friend.", "answer": "is", "hint": "3e personne du singulier : is." },
   { "type": "mcq", "question": "___ you from England?", "options": ["Am", "Is", "Are", "Be"], "answer": "Are", "hint": "Avec you, on utilise always are." },
   { "type": "blank", "question": "They ___ not ready.", "answer": "are", "hint": "Avec they : are not = aren't." }
      ]
    },
    {
      level: "A1",
      order: 2,
      title: "Les pronoms personnels sujets",
      explanation: "Les pronoms sujets remplacent les noms : I, you, he, she, it, we, they. It sert pour les objets, les animaux et les idées. On les utilise avant le verbe.",
      examples: [
   "Tom is here. He is my cousin. — Tom est là. C'est mon cousin.",
   "The cat is sleeping. It is tired. — Le chat dort. Il est fatigué.",
   "Anna and I are friends. We are neighbours. — Anna et moi sommes amies. Nous sommes voisines.",
   "You and John are late. You are slow! — Vous et John êtes en retard. Vous êtes lents !"
      ],
      exercises: [
   { "type": "mcq", "question": "The dog is big. ___ is black.", "options": ["He", "She", "It", "They"], "answer": "It", "hint": "Un objet ou un animal : it." },
   { "type": "mcq", "question": "Maria and Paul ___ my friends.", "options": ["is", "am", "are", "be"], "answer": "are", "hint": "Deux personnes = they = are." },
   { "type": "blank", "question": "My parents live in Rome. ___ work in a hospital.", "answer": "They", "hint": "Remplace my parents : they." }
      ]
    },
    {
      level: "A1",
      order: 3,
      title: "Have / have got",
      explanation: "Have (avoir) exprime la possession. On peut dire I have a car ou I have got a car. À la négation : I don't have / I haven't got. À la question : Do you have...? / Have you got...?",
      examples: [
   "I have two brothers. — J'ai deux frères.",
   "She has a new phone. — Elle a un nouveau téléphone.",
   "We haven't got a garden. — Nous n'avons pas de jardin.",
   "Do you have a pen? — As-tu un stylo ?"
      ],
      exercises: [
   { "type": "blank", "question": "He ___ a bike.", "answer": "has", "hint": "Avec he/she/it : has." },
   { "type": "mcq", "question": "___ you got a minute?", "options": ["Do", "Does", "Have", "Has"], "answer": "Have", "hint": "Have you got...? = question avec have." },
   { "type": "blank", "question": "We ___ not have a dog.", "answer": "do", "hint": "Négation : do not have." }
      ]
    },
    {
      level: "A1",
      order: 4,
      title: "Les possessifs",
      explanation: "Les adjectifs possessifs sont my, your, his, her, its, our, their. Ils s'accordent avec le possesseur, pas avec l'objet. Pour les noms, on ajoute 's : Tom's car.",
      examples: [
   "This is my house. — C'est ma maison.",
   "Her name is Ana. — Son nom (à elle) est Ana.",
   "The children love their school. — Les enfants aiment leur école.",
   "This is Ben's pen. — C'est le stylo de Ben."
      ],
      exercises: [
   { "type": "mcq", "question": "Tom has a sister. ___ name is Lucy.", "options": ["His", "Her", "Its", "Their"], "answer": "Her", "hint": "La sœur de Tom : possesseur féminin → her." },
   { "type": "blank", "question": "We love ___ city.", "answer": "our", "hint": "Possesseur = we → our." },
   { "type": "blank", "question": "That is ___ book (à elle).", "answer": "her", "hint": "À elle : her book." }
      ]
    },
    {
      level: "A1",
      order: 5,
      title: "Les pluriels",
      explanation: "Pour la plupart des noms, on ajoute -s : two cats. Après -s, -sh, -ch, -x, -o, on ajoute -es : boxes, watches. Les noms en consonne + y deviennent -ies : city → cities. Attention aux irréguliers : man → men, child → children, foot → feet.",
      examples: [
   "I have three cats. — J'ai trois chats.",
   "She reads two books a month. — Elle lit deux livres par mois.",
   "There are five children in the park. — Il y a cinq enfants dans le parc.",
   "My feet hurt. — J'ai mal aux pieds."
      ],
      exercises: [
   { "type": "blank", "question": "one city → two ___", "answer": "cities", "hint": "Consonne + y → -ies." },
   { "type": "mcq", "question": "three ___ (child)", "options": ["childs", "children", "childrens", "childes"], "answer": "children", "hint": "Irrégulier : child → children." },
   { "type": "blank", "question": "one box → two ___", "answer": "boxes", "hint": "Après -x : -es." }
      ]
    },
    {
      level: "A1",
      order: 6,
      title: "Le présent simple",
      explanation: "Le présent simple parle des habitudes et des faits généraux. À la 3e personne du singulier (he/she/it), on ajoute -s : he works. Avec les formes négatives et interrogatives, on utilise do/does.",
      examples: [
   "I work in a bank. — Je travaille dans une banque.",
   "She lives in Paris. — Elle vit à Paris.",
   "Do you like coffee? — Aimes-tu le café ?",
   "He doesn't watch TV. — Il ne regarde pas la télévision."
      ],
      exercises: [
   { "type": "blank", "question": "She ___ (to work) in a hospital.", "answer": "works", "hint": "3e personne du singulier : ajoute -s." },
   { "type": "mcq", "question": "___ they speak English?", "options": ["Do", "Does", "Is", "Are"], "answer": "Do", "hint": "« they » n'est pas à la 3e personne du singulier." },
   { "type": "blank", "question": "I ___ (not / to like) fish.", "answer": "don't like", "hint": "Négation : do not = don't + verbe à l'infinitif." }
      ]
    },
    {
      level: "A1",
      order: 7,
      title: "Le présent continu",
      explanation: "Le présent continu (be + verbe-ing) décrit une action en train de se passer maintenant : I am reading. On utilise be + -ing. Attention : les verbes d'état (like, know, want) ne prennent normalement pas la forme -ing.",
      examples: [
   "I am reading a book. — Je suis en train de lire un livre.",
   "She is cooking dinner. — Elle prépare le dîner.",
   "They aren't sleeping. — Ils ne dorment pas.",
   "What are you doing? — Que fais-tu ?"
      ],
      exercises: [
   { "type": "blank", "question": "Look! It ___ (to rain).", "answer": "is raining", "hint": "Action en cours : be + -ing." },
   { "type": "mcq", "question": "They ___ football now.", "options": ["play", "plays", "are playing", "playing"], "answer": "are playing", "hint": "Maintenant + they : are playing." },
   { "type": "blank", "question": "I ___ (not / to listen) to you.", "answer": "am not listening", "hint": "be not + -ing." }
      ]
    },
    {
      level: "A1",
      order: 8,
      title: "Il y a : there is / there are",
      explanation: "There is + singulier et there are + pluriel expriment l'existence. À la négation : there isn't / there aren't. À la question : Is there...? / Are there...?",
      examples: [
   "There is a bank near here. — Il y a une banque près d'ici.",
   "There are two chairs in the room. — Il y a deux chaises dans la pièce.",
   "There isn't any milk. — Il n'y a pas de lait.",
   "Are there any shops? — Y a-t-il des magasins ?"
      ],
      exercises: [
   { "type": "mcq", "question": "___ a cinema in this street?", "options": ["There is", "Is there", "Are there", "There are"], "answer": "Is there", "hint": "Singulier : is there...?" },
   { "type": "blank", "question": "There ___ three rooms upstairs.", "answer": "are", "hint": "Pluriel : there are." },
   { "type": "blank", "question": "There ___ not any bread left.", "answer": "is", "hint": "Bread est indénomable : there is not." }
      ]
    },
    {
      level: "A1",
      order: 9,
      title: "Les prépositions : in, on, at",
      explanation: "In s'emploie pour les espaces fermés, les mois et les années (in a box, in July). On s'emploie pour les surfaces, les jours et les dates (on the table, on Monday). At s'emploie pour les points précis, les heures et les lieux (at 8 o'clock, at school).",
      examples: [
   "The keys are in my bag. — Les clés sont dans mon sac.",
   "The book is on the table. — Le livre est sur la table.",
   "I get up at seven. — Je me lève à sept heures.",
   "We meet on Friday. — Nous nous voyons vendredi."
      ],
      exercises: [
   { "type": "mcq", "question": "The meeting is ___ Monday.", "options": ["in", "on", "at", "to"], "answer": "on", "hint": "Les jours : on." },
   { "type": "blank", "question": "She was born ___ 2004.", "answer": "in", "hint": "Les années : in." },
   { "type": "blank", "question": "I'll see you ___ 6 o'clock.", "answer": "at", "hint": "Les heures : at." }
      ]
    },
    {
      level: "A1",
      order: 10,
      title: "Can / can't",
      explanation: "Can exprime la capacité (je sais faire) et la permission. Il est invariable : I can, she can. À la négation : cannot / can't. À la question, on inverse : Can you swim?",
      examples: [
   "I can swim very well. — Je sais très bien nager.",
   "She can't drive yet. — Elle ne sait pas encore conduire.",
   "Can you help me? — Peux-tu m'aider ?",
   "You can sit here. — Tu peux t'asseoir ici."
      ],
      exercises: [
   { "type": "blank", "question": "She ___ (can / not) come tonight.", "answer": "can't", "hint": "Négation de can : can't." },
   { "type": "mcq", "question": "___ he play the guitar?", "options": ["Do", "Does", "Can", "Is"], "answer": "Can", "hint": "Question avec can : inversion." },
   { "type": "blank", "question": "I can speak English, but I ___ speak Japanese.", "answer": "can't", "hint": "Contraste avec but : can't." }
      ]
    },
    {
      level: "A1",
      order: 11,
      title: "Les questions et mots interrogatifs",
      explanation: "Pour poser une question, on utilise un mot interrogatif + auxiliaire + sujet : Where do you live? Les mots de base : what (quoi), where (où), when (quand), who (qui), why (pourquoi), how (comment).",
      examples: [
   "Where do you live? — Où habites-tu ?",
   "What is this? — Qu'est-ce que c'est ?",
   "When does the train leave? — Quand part le train ?",
   "Who is she? — Qui est-elle ?"
      ],
      exercises: [
   { "type": "mcq", "question": "___ do you go to school? By bus.", "options": ["What", "Where", "How", "Who"], "answer": "How", "hint": "Comment = how." },
   { "type": "blank", "question": "___ does the film start? At 8 pm.", "answer": "When", "hint": "Une heure : when." },
   { "type": "mcq", "question": "___ is your best friend? Tom.", "options": ["What", "Who", "Where", "Why"], "answer": "Who", "hint": "Une personne : who." }
      ]
    },
    {
      level: "A2",
      order: 1,
      title: "Le prétérit (réguliers et irréguliers)",
      explanation: "Le prétérit (Past Simple) raconte une action finie dans le passé. Les verbes réguliers prennent -ed : worked, played. Beaucoup de verbes sont irréguliers : go → went, see → saw, have → had. À la négation et à la question : did + verbe à l'infinitif.",
      examples: [
   "I visited Rome two years ago. — J'ai visité Rome il y a deux ans.",
   "She went home early. — Elle est rentrée tôt.",
   "We didn't see him yesterday. — Nous ne l'avons pas vu hier.",
   "Did you like the film? — As-tu aimé le film ?"
      ],
      exercises: [
   { "type": "blank", "question": "Yesterday, we ___ (to walk) to school.", "answer": "walked", "hint": "Régulier : -ed." },
   { "type": "blank", "question": "He ___ (to go) to London last week.", "answer": "went", "hint": "Irrégulier : go → went." },
   { "type": "mcq", "question": "___ she call you?", "options": ["Do", "Does", "Did", "Was"], "answer": "Did", "hint": "Question au passé : did + sujet + infinitif." }
      ]
    },
    {
      level: "A2",
      order: 2,
      title: "Le présent continu vs le présent simple",
      explanation: "On utilise le présent simple pour les habitudes (usually, every day) et le présent continu pour l'instant présent (now, at the moment). Certains mots-clés aident : always, often pour le simple ; now, today pour le continu.",
      examples: [
   "I usually walk, but today I am taking the bus. — D'habitude je marche, mais aujourd'hui je prends le bus.",
   "She works in a hospital, but this week she is on holiday. — Elle travaille à l'hôpital, mais cette semaine elle est en vacances.",
   "He never drinks coffee. — Il ne boit jamais de café.",
   "Listen! The birds are singing. — Écoute ! Les oiseaux chantent."
      ],
      exercises: [
   { "type": "mcq", "question": "Look! The children ___ in the garden.", "options": ["play", "are playing", "plays", "played"], "answer": "are playing", "hint": "Look! = maintenant : continu." },
   { "type": "blank", "question": "We ___ (to go) to the gym every Tuesday.", "answer": "go", "hint": "Habitude : présent simple." },
   { "type": "blank", "question": "Right now, she ___ (to talk) to the boss.", "answer": "is talking", "hint": "Right now : continu." }
      ]
    },
    {
      level: "A2",
      order: 3,
      title: "Much, many, a lot of",
      explanation: "Many s'emploie avec les noms dénombrables pluriels (many books), much avec les indénombrables (much water). A lot of fonctionne avec les deux, surtout à l'affirmatif. How many / how much pour les questions.",
      examples: [
   "How many brothers have you got? — Combien de frères as-tu ?",
   "How much sugar do you take? — Combien de sucre prends-tu ?",
   "We don't have much time. — Nous n'avons pas beaucoup de temps.",
   "There are a lot of tourists in summer. — Il y a beaucoup de touristes en été."
      ],
      exercises: [
   { "type": "mcq", "question": "How ___ money do you need?", "options": ["many", "much", "a lot", "some"], "answer": "much", "hint": "Money est indénomable : much." },
   { "type": "blank", "question": "There aren't ___ chairs for everyone.", "answer": "many", "hint": "Chairs est dénombrable : many." },
   { "type": "blank", "question": "I drink ___ of water every day.", "answer": "a lot", "hint": "A lot of water." }
      ]
    },
    {
      level: "A2",
      order: 4,
      title: "Les adverbes de fréquence",
      explanation: "Always (100 %), usually, often, sometimes, rarely, never (0 %). Ils se placent avant le verbe principal mais après be : She always arrives early. He is never late.",
      examples: [
   "I always have breakfast. — Je prends toujours le petit-déjeuner.",
   "She is usually on time. — Elle est généralement à l'heure.",
   "We sometimes eat out. — Nous sortons parfois au restaurant.",
   "He never listens to me. — Il ne m'écoute jamais."
      ],
      exercises: [
   { "type": "blank", "question": "She ___ (always / to be) polite.", "answer": "is always", "hint": "Après be : is always." },
   { "type": "mcq", "question": "They ___ go to the cinema on Sundays.", "options": ["sometimes", "sometimes go", "go sometimes the", "the sometimes"], "answer": "sometimes", "hint": "Avant le verbe principal." },
   { "type": "blank", "question": "I ___ (never / to smoke).", "answer": "never smoke", "hint": "Never + verbe." }
      ]
    },
    {
      level: "A2",
      order: 5,
      title: "Le futur avec will",
      explanation: "Will exprime une décision immédiate, une promesse ou une prédiction. Structure : will + verbe à l'infinitif, invariable. Négation : will not / won't.",
      examples: [
   "I'll help you with your bags. — Je vais t'aider avec tes sacs.",
   "It will rain tomorrow. — Il pleuvra demain.",
   "We won't be late. — Nous ne serons pas en retard.",
   "Will you marry me? — M'épouseras-tu ?"
      ],
      exercises: [
   { "type": "blank", "question": "I think she ___ (to win) the race.", "answer": "will win", "hint": "Prédiction : will + infinitif." },
   { "type": "mcq", "question": "Don't worry, I ___ be careful.", "options": ["will", "am", "going", "was"], "answer": "will", "hint": "Promesse immédiate : will." },
   { "type": "blank", "question": "They ___ not come tonight. (forme contractée)", "answer": "won't", "hint": "Will not = won't." }
      ]
    },
    {
      level: "A2",
      order: 6,
      title: "Le futur avec going to",
      explanation: "Going to + verbe exprime une intention décidée à l'avance ou une prédiction basée sur des indices visibles. Structure : be + going to + infinitif.",
      examples: [
   "I'm going to study medicine. — Je vais étudier la médecine (décision prise).",
   "Look at those clouds! It's going to rain. — Regarde ces nuages ! Il va pleuvoir.",
   "We're going to move house next month. — Nous allons déménager le mois prochain.",
   "She isn't going to accept. — Elle ne va pas accepter."
      ],
      exercises: [
   { "type": "mcq", "question": "I ___ to visit my grandmother this weekend.", "options": ["will go", "am going", "go", "went"], "answer": "am going", "hint": "Intention : be + going to." },
   { "type": "blank", "question": "Watch out! You ___ (to fall)!", "answer": "are going to fall", "hint": "Prédiction avec indice visible." },
   { "type": "blank", "question": "They ___ (not / to sell) their car.", "answer": "aren't going to sell", "hint": "Négation : be not going to." }
      ]
    },
    {
      level: "A2",
      order: 7,
      title: "Should, must, have to",
      explanation: "Should donne un conseil : You should rest. Must exprime une obligation forte ou une règle : You must wear a seatbelt. Have to exprime une obligation extérieure : I have to work on Saturdays.",
      examples: [
   "You should see a doctor. — Tu devrais consulter un médecin.",
   "Students must be quiet in the library. — Les élèves doivent se taire à la bibliothèque.",
   "I have to get up at 6. — Je dois me lever à 6 heures.",
   "You shouldn't eat so fast. — Tu ne devrais pas manger si vite."
      ],
      exercises: [
   { "type": "mcq", "question": "You look tired. You ___ take a break.", "options": ["should", "must", "have", "can"], "answer": "should", "hint": "Conseil : should." },
   { "type": "blank", "question": "I ___ to wear a uniform at work.", "answer": "have", "hint": "Obligation extérieure : have to." },
   { "type": "blank", "question": "Passengers ___ fasten their seatbelts. (obligation, règle)", "answer": "must", "hint": "Règle stricte : must." }
      ]
    },
    {
      level: "A2",
      order: 8,
      title: "Les pronoms objets",
      explanation: "Les pronoms objets remplacent le complément : me, you, him, her, it, us, them. Ils se placent après le verbe ou après une préposition : I love him, talk to her.",
      examples: [
   "She knows me well. — Elle me connaît bien.",
   "I saw him yesterday. — Je l'ai vu hier.",
   "Can you help us? — Peux-tu nous aider ?",
   "Give it to them. — Donne-le-leur."
      ],
      exercises: [
   { "type": "blank", "question": "I like Anna. I see ___ every day.", "answer": "her", "hint": "Anna = elle → her." },
   { "type": "mcq", "question": "The books? I read ___ last week.", "options": ["it", "them", "their", "they"], "answer": "them", "hint": "Books au pluriel : them." },
   { "type": "blank", "question": "We invited ___ (eux) to the party.", "answer": "them", "hint": "Eux : them." }
      ]
    },
    {
      level: "A2",
      order: 9,
      title: "Les comparatifs et superlatifs",
      explanation: "Comparatif : adjectif + -er + than pour les courts (bigger than), more + adjectif + than pour les longs (more expensive than). Superlatif : the + -est (the biggest) ou the most + adjectif (the most beautiful). Irréguliers : good → better → the best, bad → worse → the worst.",
      examples: [
   "This book is more interesting than that one. — Ce livre est plus intéressant que celui-là.",
   "She is the youngest in the class. — Elle est la plus jeune de la classe.",
   "Today is hotter than yesterday. — Aujourd'hui est plus chaud qu'hier.",
   "It was the worst day of my life. — C'était le pire jour de ma vie."
      ],
      exercises: [
   { "type": "blank", "question": "This film is ___ (good) than the book.", "answer": "better", "hint": "Irrégulier : good → better." },
   { "type": "blank", "question": "She is the ___ (tall) girl in the class.", "answer": "tallest", "hint": "Court : the + -est." },
   { "type": "mcq", "question": "Travelling by train is ___ than by car.", "options": ["relaxing", "more relaxing", "most relaxing", "the most relaxing"], "answer": "more relaxing", "hint": "Adjectif long : more + adj + than." }
      ]
    },
    {
      level: "A2",
      order: 10,
      title: "Introduction au present perfect",
      explanation: "Le present perfect (have/has + participe passé) relie le passé au présent : expériences (ever, never), résultats présents (just, already, yet). Irréguliers : be → been, see → seen, do → done, eat → eaten.",
      examples: [
   "I have just finished my homework. — Je viens de finir mes devoirs.",
   "She has never been to Japan. — Elle n'est jamais allée au Japon.",
   "Have you ever eaten sushi? — As-tu déjà mangé des sushis ?",
   "We haven't seen the report yet. — Nous n'avons pas encore vu le rapport."
      ],
      exercises: [
   { "type": "blank", "question": "I have ___ (to see) this film twice.", "answer": "seen", "hint": "Participe passé irrégulier : see → seen." },
   { "type": "mcq", "question": "Have you ___ been to Ireland?", "options": ["yet", "ever", "just", "since"], "answer": "ever", "hint": "Expérience : ever." },
   { "type": "blank", "question": "She has ___ (to finish) already.", "answer": "finished", "hint": "Has + participe passé : finished." }
      ]
    },
    {
      level: "B1",
      order: 1,
      title: "Present perfect : for, since, just, already, yet",
      explanation: "Le present perfect avec for (durée) et since (point de départ) exprime une situation qui continue : I have lived here for ten years. Just = venir de, already = déjà, yet (négation et question) = encore/pas encore.",
      examples: [
   "I have known him since 2015. — Je le connais depuis 2015.",
   "We have lived here for six months. — Nous habitons ici depuis six mois.",
   "She has already left. — Elle est déjà partie.",
   "Have you finished yet? — As-tu enfin fini ?"
      ],
      exercises: [
   { "type": "blank", "question": "They have been married ___ 2010.", "answer": "since", "hint": "Point de départ : since." },
   { "type": "blank", "question": "I haven't called her ___.", "answer": "yet", "hint": "Fin de phrase négative : yet." },
   { "type": "mcq", "question": "We've ___ seen this film. Don't show it again!", "options": ["yet", "just", "ever", "since"], "answer": "just", "hint": "Venir de faire : just." }
      ]
    },
    {
      level: "B1",
      order: 2,
      title: "Present perfect ou prétérit ?",
      explanation: "On utilise le prétérit pour une action datée et terminée (yesterday, in 2019, last week) et le present perfect quand le moment n'est pas précisé ou que le résultat compte maintenant : I have lost my keys (je ne les ai toujours pas).",
      examples: [
   "I saw him yesterday. (daté) — Je l'ai vu hier.",
   "I have seen this film. (expérience) — J'ai vu ce film.",
   "She has worked here since May. (continue) — Elle travaille ici depuis mai.",
   "She worked there in 2020. (terminé) — Elle y travaillait en 2020."
      ],
      exercises: [
   { "type": "mcq", "question": "I ___ him last Friday.", "options": ["have seen", "saw", "see", "had seen"], "answer": "saw", "hint": "Date précise : prétérit." },
   { "type": "blank", "question": "___ you ever ___ (to eat) oysters?", "answer": "have / eaten", "hint": "Ever + expérience : present perfect. (have eaten)" },
   { "type": "blank", "question": "We ___ (to live) in Lyon since 2018.", "answer": "have lived", "hint": "Since + present perfect." }
      ]
    },
    {
      level: "B1",
      order: 3,
      title: "Conditionnel : zero et first conditional",
      explanation: "Zero conditional pour les vérités générales : If you heat water, it boils. First conditional pour le futur possible : If it rains, we will stay home. Structure : if + présent → présent (zero) ou will (first).",
      examples: [
   "If you press this button, the light turns on. — Si tu appuies, la lumière s'allume.",
   "If it rains tomorrow, we will cancel the picnic. — S'il pleut demain, nous annulerons le pique-nique.",
   "If you don't hurry, you'll miss the train. — Si tu ne te dépêches pas, tu rateras le train.",
   "I'll call you if I need help. — Je t'appellerai si j'ai besoin d'aide."
      ],
      exercises: [
   { "type": "mcq", "question": "If you ___ me, I will help you.", "options": ["will ask", "ask", "asked", "asks"], "answer": "ask", "hint": "Après if : présent, pas will." },
   { "type": "blank", "question": "If ice ___ (to melt), it becomes water.", "answer": "melts", "hint": "Vérité générale : zero conditional, -s." },
   { "type": "blank", "question": "If she ___ (to study), she will pass.", "answer": "studies", "hint": "If + présent simple." }
      ]
    },
    {
      level: "B1",
      order: 4,
      title: "Le second conditional",
      explanation: "Le second conditional exprime une hypothèse irréelle ou peu probable au présent/futur : If + prétérit → would + infinitif. Avec be, on utilise souvent were à toutes les personnes : If I were you...",
      examples: [
   "If I had more time, I would learn the piano. — Si j'avais plus de temps, j'apprendrais le piano.",
   "If I were you, I would accept. — À ta place, j'accepterais.",
   "She would travel more if she didn't work so much. — Elle voyagerait plus si elle ne travaillait pas tant.",
   "Would you come if I invited you? — Viendrais-tu si je t'invitais ?"
      ],
      exercises: [
   { "type": "blank", "question": "If I ___ (to be) rich, I would buy a boat.", "answer": "were", "hint": "Hypothèse irréelle : if I were." },
   { "type": "mcq", "question": "If he ran faster, he ___ the race.", "options": ["wins", "would win", "will win", "won"], "answer": "would win", "hint": "If + prétérit → would + infinitif." },
   { "type": "blank", "question": "We ___ (to go) to the beach if the weather were better.", "answer": "would go", "hint": "Hypothèse : would + infinitif." }
      ]
    },
    {
      level: "B1",
      order: 5,
      title: "Les propositions relatives",
      explanation: "Who pour les personnes, which pour les choses, that pour les deux, where pour les lieux. Elles précisent ou ajoutent une information sur un nom : The man who called is my doctor.",
      examples: [
   "The woman who lives next door is a pilot. — La femme qui habite à côté est pilote.",
   "This is the book which won the prize. — Voici le livre qui a gagné le prix.",
   "That's the café where we first met. — C'est le café où nous nous sommes rencontrés.",
   "The film that we watched was boring. — Le film que nous avons vu était ennuyeux."
      ],
      exercises: [
   { "type": "mcq", "question": "The man ___ helped me was a stranger.", "options": ["which", "who", "where", "whose"], "answer": "who", "hint": "Personne : who." },
   { "type": "blank", "question": "This is the house ___ I was born.", "answer": "where", "hint": "Lieu : where." },
   { "type": "blank", "question": "I lost the keys ___ open the garage.", "answer": "which/that", "hint": "Objet : which ou that." }
      ]
    },
    {
      level: "B1",
      order: 6,
      title: "La voix passive — première approche",
      explanation: "La voix passive met l'accent sur l'action, pas sur l'auteur : be + participe passé. Au présent : is built ; au prétérit : was built. On précise l'auteur avec by si nécessaire.",
      examples: [
   "This bridge was built in 1900. — Ce pont a été construit en 1900.",
   "English is spoken here. — On parle anglais ici.",
   "The window was broken last night. — La vitre a été cassée hier soir.",
   "These shoes are made in Portugal. — Ces chaussures sont fabriquées au Portugal."
      ],
      exercises: [
   { "type": "blank", "question": "The Eiffel Tower ___ (to build) in 1889.", "answer": "was built", "hint": "Prétérit passif : was + participe passé." },
   { "type": "mcq", "question": "Pizza ___ in Italy.", "options": ["is made", "makes", "made", "is making"], "answer": "is made", "hint": "Présent passif : is + participe passé." },
   { "type": "blank", "question": "The letters ___ (to send) every morning.", "answer": "are sent", "hint": "Pluriel au passif : are sent." }
      ]
    },
    {
      level: "B1",
      order: 7,
      title: "Le discours indirect — premières phrases",
      explanation: "Pour rapporter des paroles, on recule le temps d'un cran : présent → prétérit. I am tired → He said (that) he was tired. Les marqueurs changent : now → then, today → that day, tomorrow → the next day.",
      examples: [
   "'I am busy,' he said. → He said he was busy. — Il a dit qu'il était occupé.",
   "'We are leaving tomorrow,' they said. → They said they were leaving the next day. — Ils ont dit qu'ils partaient le lendemain.",
   "'I don't like it,' she said. → She said she didn't like it. — Elle a dit qu'elle n'aimait pas ça.",
   "'I will call you,' he said. → He said he would call me. — Il a dit qu'il m'appellerait."
      ],
      exercises: [
   { "type": "mcq", "question": "'I am hungry,' he said. → He said he ___ hungry.", "options": ["is", "was", "were", "has been"], "answer": "was", "hint": "Présent → prétérit au discours indirect." },
   { "type": "blank", "question": "'I will help,' she said. → She said she ___ help.", "answer": "would", "hint": "Will → would." },
   { "type": "blank", "question": "'We live here,' they said. → They said they ___ there.", "answer": "lived", "hint": "Présent → prétérit." }
      ]
    },
    {
      level: "B1",
      order: 8,
      title: "Modaux de déduction : must be, can't be, might be",
      explanation: "Must be exprime une déduction presque certaine : He must be tired (il a travaillé 12 heures). Can't be exprime l'impossibilité : It can't be true! Might/could be exprime le possible.",
      examples: [
   "She must be at work; her car is here. — Elle doit être au travail ; sa voiture est là.",
   "That can't be Tom — Tom is in Spain. — Ça ne peut pas être Tom — Tom est en Espagne.",
   "He might be stuck in traffic. — Il est peut-être bloqué dans les embouteillages.",
   "You must be exhausted after that trip! — Tu dois être épuisé après ce voyage !"
      ],
      exercises: [
   { "type": "mcq", "question": "The lights are off. They ___ be home.", "options": ["must", "can't", "should", "have to"], "answer": "can't", "hint": "Contradiction avec les faits : can't be." },
   { "type": "blank", "question": "He ___ be ill — he has a fever.", "answer": "must", "hint": "Déduction logique : must be." },
   { "type": "mcq", "question": "She's not answering. She ___ be in a meeting.", "options": ["might", "must", "can", "will"], "answer": "might", "hint": "Hypothèse possible : might be." }
      ]
    },
    {
      level: "B1",
      order: 9,
      title: "Gerund ou infinitif ?",
      explanation: "Certains verbes sont suivis de -ing : enjoy, avoid, finish, suggest (I enjoy reading). D'autres de l'infinitif avec to : want, decide, hope, promise (I want to leave). Après les prépositions, toujours -ing : interested in learning.",
      examples: [
   "I enjoy walking in the rain. — J'aime marcher sous la pluie.",
   "She decided to stay. — Elle a décidé de rester.",
   "He's good at solving problems. — Il est doué pour résoudre les problèmes.",
   "We hope to see you soon. — Nous espérons te voir bientôt."
      ],
      exercises: [
   { "type": "mcq", "question": "I don't mind ___ early.", "options": ["to get up", "getting up", "get up", "got up"], "answer": "getting up", "hint": "Mind + -ing." },
   { "type": "blank", "question": "They agreed ___ (to help) us.", "answer": "to help", "hint": "Agree + infinitif." },
   { "type": "blank", "question": "She's interested in ___ (to learn) Chinese.", "answer": "learning", "hint": "Après une préposition : -ing." }
      ]
    },
    {
      level: "B1",
      order: 10,
      title: "Les connecteurs logiques",
      explanation: "Les connecteurs structurent le discours : however (cependant), although (bien que), because (parce que), so (donc), despite (malgré), moreover (de plus). Attention : although + sujet + verbe, despite + nom.",
      examples: [
   "It was raining; however, we went out. — Il pleuvait ; cependant, nous sommes sortis.",
   "Although he was tired, he kept working. — Bien qu'il fût fatigué, il a continué.",
   "She was late because the bus broke down. — Elle était en retard parce que le bus est tombé en panne.",
   "Despite the rain, the match took place. — Malgré la pluie, le match a eu lieu."
      ],
      exercises: [
   { "type": "mcq", "question": "___ it was late, she called me.", "options": ["Despite", "Although", "However", "Because"], "answer": "Although", "hint": "Although + proposition complète." },
   { "type": "blank", "question": "The shop was closed, ___ we went home.", "answer": "so", "hint": "Conséquence : so." },
   { "type": "blank", "question": "___ the noise, he slept well.", "answer": "Despite", "hint": "Despite + nom." }
      ]
    },
    {
      level: "B1",
      order: 11,
      title: "Les phrasal verbs courants",
      explanation: "Un phrasal verb = verbe + particule avec un sens souvent idiomatique : get up (se lever), look for (chercher), give up (abandonner), find out (découvrir), turn on/off (allumer/éteindre), come back (revenir), put on (enfiler).",
      examples: [
   "I get up at six every day. — Je me lève à six heures chaque jour.",
   "She's looking for her keys. — Elle cherche ses clés.",
   "Don't give up! — N'abandonne pas !",
   "Please turn off the lights. — Éteins les lumières, s'il te plaît."
      ],
      exercises: [
   { "type": "mcq", "question": "I can't ___ with this noise!", "options": ["put up", "put off", "put on", "put away"], "answer": "put up", "hint": "Put up with = supporter." },
   { "type": "blank", "question": "Did you ___ out (découvrir) the truth?", "answer": "find", "hint": "Find out = découvrir." },
   { "type": "blank", "question": "He ___ (abandonner) smoking last year.", "answer": "gave up", "hint": "Give up = abandonner." }
      ]
    },
    {
      level: "B2",
      order: 1,
      title: "Le third conditional",
      explanation: "Le third conditional exprime une hypothèse irréelle sur le passé : If + had + participe passé → would have + participe passé. Il sert aux regrets et aux reconstitutions.",
      examples: [
   "If I had known, I would have come. — Si j'avais su, je serais venu.",
   "She would have passed if she had revised. — Elle aurait réussi si elle avait révisé.",
   "If they had left earlier, they wouldn't have missed the flight. — S'ils étaient partis plus tôt, ils n'auraient pas raté l'avion.",
   "I wouldn't have noticed if you hadn't told me. — Je ne l'aurais pas remarqué si tu ne me l'avais pas dit."
      ],
      exercises: [
   { "type": "blank", "question": "If you ___ (to ask) me, I would have helped.", "answer": "had asked", "hint": "If + had + participe passé." },
   { "type": "mcq", "question": "If we had booked, we ___ a table.", "options": ["would have", "will have", "had", "would has"], "answer": "would have", "hint": "Would have + participe passé." },
   { "type": "blank", "question": "She ___ (not / to cry) if she had known.", "answer": "wouldn't have cried", "hint": "Négation : wouldn't have + pp." }
      ]
    },
    {
      level: "B2",
      order: 2,
      title: "Les temps continus parfaits",
      explanation: "Present perfect continuous (have been + -ing) : action commencée dans le passé qui dure encore, souvent avec for/since : I have been waiting for an hour. Past perfect continuous (had been + -ing) : action qui durait avant un autre moment du passé.",
      examples: [
   "I have been working here for five years. — Je travaille ici depuis cinq ans (et j'y suis encore).",
   "It has been raining all day. — Il pleut depuis toute la journée.",
   "She had been driving for hours when she stopped. — Elle conduisait depuis des heures quand elle s'est arrêtée.",
   "They had been living there before the war. — Ils vivaient là avant la guerre."
      ],
      exercises: [
   { "type": "blank", "question": "I ___ (to wait) for you since 3 pm!", "answer": "have been waiting", "hint": "Depuis 15h, toujours là : present perfect continuous." },
   { "type": "mcq", "question": "He was tired because he ___ all night.", "options": ["worked", "had been working", "has been working", "works"], "answer": "had been working", "hint": "Avant un moment passé : past perfect continuous." },
   { "type": "blank", "question": "How long ___ you been learning English?", "answer": "have", "hint": "Question : how long have you been + -ing." }
      ]
    },
    {
      level: "B2",
      order: 3,
      title: "Les modaux parfaits (modal perfects)",
      explanation: "Modal + have + participe passé fait une déduction ou un regret sur le passé : must have (certain), can't have (impossible), should have (regret), might have (possible).",
      examples: [
   "She must have left her phone at home. — Elle a dû laisser son téléphone chez elle.",
   "He can't have finished already! — Il ne peut pas avoir déjà fini !",
   "You should have told me. — Tu aurais dû me le dire.",
   "They might have missed the train. — Ils ont peut-être raté le train."
      ],
      exercises: [
   { "type": "mcq", "question": "The ground is wet. It ___ rained during the night.", "options": ["must have", "must", "should have", "can have"], "answer": "must have", "hint": "Déduction certaine sur le passé." },
   { "type": "blank", "question": "You ___ (should / to call) earlier. (regret)", "answer": "should have called", "hint": "Regret : should have + pp." },
   { "type": "blank", "question": "He ___ have stolen it — he was with me all day. (impossible)", "answer": "can't", "hint": "Impossibilité passée : can't have." }
      ]
    },
    {
      level: "B2",
      order: 4,
      title: "Les propositions participiales",
      explanation: "Une clause participiale (-ing, -ed, having + participe passé) raccourcit une phrase : Walking home, I saw an accident (= While I was walking...). Having finished, she left (= After she had finished...).",
      examples: [
   "Walking down the street, I met an old friend. — En descendant la rue, j'ai rencontré un vieil ami.",
   "Exhausted by the trip, he went straight to bed. — Épuisé par le voyage, il est allé directement au lit.",
   "Having read the report, she changed her mind. — Après avoir lu le rapport, elle a changé d'avis.",
   "Built in 1850, the house is protected. — Construite en 1850, la maison est protégée."
      ],
      exercises: [
   { "type": "blank", "question": "___ (to finish) her work, she went home. (Having...)", "answer": "Having finished", "hint": "Antériorité : having + participe passé." },
   { "type": "mcq", "question": "___ in 1920, the stadium is historic.", "options": ["Building", "Built", "Build", "To build"], "answer": "Built", "hint": "Passé passif : built." },
   { "type": "blank", "question": "___ (to wait) for an hour, I finally left.", "answer": "Having waited", "hint": "Antériorité : having + pp." }
      ]
    },
    {
      level: "B2",
      order: 5,
      title: "Le discours indirect avancé",
      explanation: "Au discours indirect, les questions perdent leur structure interrogative : Where do you live? → He asked where I lived. Les ordres passent à told/asked + to + infinitif : Sit down! → He told me to sit down.",
      examples: [
   "'Where are you going?' → She asked where I was going. — Elle m'a demandé où j'allais.",
   "'Do you like it?' → He asked if/whether I liked it. — Il m'a demandé si j'aimais ça.",
   "'Don't touch it!' → She told me not to touch it. — Elle m'a dit de ne pas y toucher.",
   "'Could you open the window?' → He asked me to open the window. — Il m'a demandé d'ouvrir la fenêtre."
      ],
      exercises: [
   { "type": "mcq", "question": "He asked me where I ___.", "options": ["live", "lived", "do live", "am living"], "answer": "lived", "hint": "Recul d'un temps : présent → prétérit." },
   { "type": "blank", "question": "She told me ___ (not / to worry).", "answer": "not to worry", "hint": "Ordre négatif : told + not to." },
   { "type": "blank", "question": "They asked ___ I had seen the film. (si)", "answer": "if/whether", "hint": "Question oui/non : if/whether." }
      ]
    },
    {
      level: "B2",
      order: 6,
      title: "Les collocations",
      explanation: "Une collocation est une association de mots naturelle en anglais : make a decision (pas do a decision), take a risk, pay attention, heavy rain, fast food. Les connaître donne un anglais fluide et naturel.",
      examples: [
   "We need to make a decision today. — Nous devons prendre une décision aujourd'hui.",
   "She took a big risk. — Elle a pris un grand risque.",
   "Pay attention to the details. — Fais attention aux détails.",
   "There was heavy traffic all morning. — Il y avait des embouteillages toute la matinée."
      ],
      exercises: [
   { "type": "mcq", "question": "We must ___ a decision soon.", "options": ["do", "make", "take", "give"], "answer": "make", "hint": "Make a decision (jamais do)." },
   { "type": "blank", "question": "It's raining ___ — take an umbrella. (fort)", "answer": "heavily", "hint": "Heavy rain / to rain heavily." },
   { "type": "blank", "question": "I need to ___ a break.", "answer": "take", "hint": "Take a break." }
      ]
    },
    {
      level: "B2",
      order: 7,
      title: "Registres : formel et informel",
      explanation: "Le registre varie selon le contexte : buy (neutre) vs purchase (formel), kids (informel) vs children (neutre), thanks (informel) vs thank you very much (formel). Le formel évite les contractions : I am instead of I'm.",
      examples: [
   "I'm sorry / I apologise for the delay. (informel / formel) — Désolé / Je présente mes excuses pour le retard.",
   "Can you help? / Could you possibly assist me? — Peux-tu aider ? / Pourriez-vous m'aider ?",
   "The results were really good. / The results were highly satisfactory. — Les résultats étaient vraiment bons / très satisfaisants.",
   "Get in touch soon. / I look forward to hearing from you. — Fais signe bientôt. / Dans l'attente de votre réponse."
      ],
      exercises: [
   { "type": "mcq", "question": "Dans un e-mail formel, on écrit…", "options": ["I wanna", "I would like", "I'm gonna", "Gimme"], "answer": "I would like", "hint": "Formel : pas de contractions ni d'argot." },
   { "type": "blank", "question": "Formel : ___ (buy) a ticket in advance.", "answer": "purchase", "hint": "Formel de buy : purchase." },
   { "type": "blank", "question": "Informel : Thanks ___! (= a lot)", "answer": "a lot", "hint": "Thanks a lot, informel." }
      ]
    },
    {
      level: "B2",
      order: 8,
      title: "Les expressions idiomatiques courantes",
      explanation: "Les idiomes ont un sens figuré qu'il faut connaître : break the ice (briser la glace), once in a blue moon (très rarement), under the weather (patraque), hit the books (se mettre à étudier), piece of cake (jeu d'enfant).",
      examples: [
   "He told a joke to break the ice. — Il a raconté une blague pour briser la glace.",
   "We go to the theatre once in a blue moon. — Nous allons au théâtre une fois par an au plus.",
   "I'm feeling a bit under the weather. — Je ne me sens pas très bien.",
   "The exam was a piece of cake. — L'examen était un jeu d'enfant."
      ],
      exercises: [
   { "type": "mcq", "question": "\"Piece of cake\" signifie…", "options": ["un dessert", "très facile", "très cher", "impossible"], "answer": "très facile", "hint": "A piece of cake = facile." },
   { "type": "blank", "question": "She's ___ the weather. (patraque)", "answer": "under", "hint": "Under the weather = indisposé." },
   { "type": "blank", "question": "Don't ___ the ice — just say hello. (briser)", "answer": "break", "hint": "Break the ice." }
      ]
    },
    {
      level: "C1",
      order: 1,
      title: "Les conditionnels mixtes",
      explanation: "Les conditionnels mixtes croisent les temps : passé irréel avec conséquence présente (If I had studied, I would be a doctor) ou présent irréel avec résultat passé (If she were brave, she would have spoken).",
      examples: [
   "If I had taken that job, I would be in Berlin now. — Si j'avais pris ce poste, je serais à Berlin aujourd'hui.",
   "If he weren't so shy, he would have asked her out. — S'il n'était pas si timide, il l'aurait invitée.",
   "If we had bought the flat, we wouldn't be renting now. — Si nous avions acheté l'appartement, nous ne serions pas en location aujourd'hui.",
   "If I spoke Japanese, I would have got the job. — Si je parlais japonais, j'aurais eu le poste."
      ],
      exercises: [
   { "type": "blank", "question": "If I had saved money, I ___ (to be) on holiday now.", "answer": "would be", "hint": "Passé → présent : would + infinitif." },
   { "type": "mcq", "question": "If she ___ more confident, she would have applied.", "options": ["is", "was", "were", "had been"], "answer": "were", "hint": "Présent irréel : were." },
   { "type": "blank", "question": "If I ___ (to know) the language, I would have translated it.", "answer": "knew/spoke", "hint": "Compétence présente : prétérit. (knew ou spoke)" }
      ]
    },
    {
      level: "C1",
      order: 2,
      title: "Les phrases clivées (cleft sentences)",
      explanation: "Les cleft sentences mettent un élément en relief : It was John who called (c'est John qui a appelé), What I need is time (ce qu'il me faut, c'est du temps), The reason why... is... Elles corrigent, contrastent ou insistent.",
      examples: [
   "It was in 1998 that we first met. — C'est en 1998 que nous nous sommes rencontrés.",
   "What surprises me is his patience. — Ce qui me surprend, c'est sa patience.",
   "The reason why he left is still unclear. — La raison de son départ reste floue.",
   "All I want is a quiet weekend. — Tout ce que je veux, c'est un week-end tranquille."
      ],
      exercises: [
   { "type": "mcq", "question": "___ surprised me was the price.", "options": ["That", "What", "Which", "It"], "answer": "What", "hint": "What + verbe : what surprised me." },
   { "type": "blank", "question": "It ___ the noise that woke me, not the light.", "answer": "was", "hint": "It was + élément + that." },
   { "type": "blank", "question": "All ___ need is a chance.", "answer": "I", "hint": "All + sujet + need." }
      ]
    },
    {
      level: "C1",
      order: 3,
      title: "La nominalisation",
      explanation: "La nominalisation transforme verbes et adjectifs en noms : decide → decision, fail → failure, important → importance. Elle est typique des textes académiques : They decided quickly → The quickness of their decision.",
      examples: [
   "The government implemented the reform. → The implementation of the reform… — La mise en œuvre de la réforme…",
   "Prices increased sharply. → The sharp increase in prices… — La forte hausse des prix…",
   "The city grew fast. → The rapid growth of the city… — La croissance rapide de la ville…",
   "They failed to act. → Their failure to act… — Leur incapacité à agir…"
      ],
      exercises: [
   { "type": "blank", "question": "Nom : to decide → a ___", "answer": "decision", "hint": "Verbe → nom : decision." },
   { "type": "blank", "question": "Nom : important → ___", "answer": "importance", "hint": "Adjectif → nom : importance." },
   { "type": "mcq", "question": "« The ___ of the company surprised everyone. » (to grow)", "options": ["grow", "growing", "growth", "grown"], "answer": "growth", "hint": "Nom de to grow : growth." }
      ]
    },
    {
      level: "C1",
      order: 4,
      title: "Ellipsis et substitution",
      explanation: "L'ellipsis supprime les mots répétés et compris : She can help and I can (help) too. La substitution remplace par do/so/one : I think so, I'll do it later, this one rather than that one.",
      examples: [
   "I'll come if I can. — Je viendrai si je peux.",
   "She said she would call, and she did. — Elle a dit qu'elle appellerait, et elle l'a fait.",
   "Would you like tea? — I'd love some. — Du thé ? — Volontiers.",
   "This laptop is better than that one. — Ce portable est meilleur que celui-là."
      ],
      exercises: [
   { "type": "mcq", "question": "Will it rain? I hope ___.", "options": ["it", "so", "that", "this"], "answer": "so", "hint": "Substitution : I hope so." },
   { "type": "blank", "question": "She wanted to leave and he did ___.", "answer": "too", "hint": "Ellipsis : did too." },
   { "type": "blank", "question": "I'll get the blue ___. (= laptop)", "answer": "one", "hint": "Substitution de nom : one." }
      ]
    },
    {
      level: "C1",
      order: 5,
      title: "Le fronting et l'inversion emphatique",
      explanation: "Placer en tête de phrase un élément habituellement en fin crée l'emphase : Never have I seen such a mess. Rarely does he complain. After the storm came the silence. L'inversion (auxiliaire avant le sujet) suit les adverbes négatifs.",
      examples: [
   "Never have I heard such a beautiful voice. — Je n'ai jamais entendu une si belle voix.",
   "Rarely does she raise her voice. — Rarement élève-t-elle la voix.",
   "Not only did he apologise, but he also paid. — Non seulement il s'est excusé, mais il a aussi payé.",
   "Hardly had we sat down when the phone rang. — À peine étions-nous assis que le téléphone a sonné."
      ],
      exercises: [
   { "type": "mcq", "question": "Never ___ such chaos.", "options": ["I have seen", "have I seen", "I saw", "did I saw"], "answer": "have I seen", "hint": "Never en tête : inversion have I." },
   { "type": "blank", "question": "Not only ___ he lie, but he also ran away.", "answer": "did", "hint": "Not only + auxiliaire + sujet." },
   { "type": "blank", "question": "Hardly ___ we arrived when it started to rain.", "answer": "had", "hint": "Hardly had + sujet + participe passé." }
      ]
    },
    {
      level: "C1",
      order: 6,
      title: "Connotations et nuance lexicale",
      explanation: "Les mots proches ne sont pas interchangeables : slim (flatteur), thin (neutre), skinny (péjoratif). Petite (cute) vs tiny (technique), stubborn (négatif) vs determined (positif). Le bon registre dépend du contexte et de l'intention.",
      examples: [
   "She is slim. (compliment) — Elle est svelte.",
   "He is stubborn. (critique) — Il est têtu.",
   "The plan is risky. (neutre) / reckless. (blâme) — Le plan est risqué. / téméraire.",
   "The room was tiny but cosy. — La pièce était minuscule mais douillette."
      ],
      exercises: [
   { "type": "mcq", "question": "Pour dire « mince » avec gentillesse : ", "options": ["skinny", "slim", "bony", "scrawny"], "answer": "slim", "hint": "Slim est le terme flatteur." },
   { "type": "blank", "question": "Positif : determined / Négatif : ___", "answer": "stubborn", "hint": "Stubborn = têtu, péjoratif." },
   { "type": "mcq", "question": "« Economical » a une connotation…", "options": ["négative", "positive", "agressive", "poétique"], "answer": "positive", "hint": "Économe = qualifié positivement ; « stingy » = radin, négatif." }
      ]
    },
    {
      level: "C1",
      order: 7,
      title: "Vocabulaire académique et spécialisé",
      explanation: "L'anglais académique préfère les verbes latins et les structures impersonnelles : demonstrate rather than show, endeavour rather than try, It is widely acknowledged that... Les connecteurs : furthermore, nonetheless, consequently, with regard to.",
      examples: [
   "The study demonstrates a clear correlation. — L'étude démontre une corrélation claire.",
   "It is widely acknowledged that urbanisation is accelerating. — Il est largement admis que l'urbanisation s'accélère.",
   "Furthermore, the data remain inconclusive. — De plus, les données restent non concluantes.",
   "This endeavour requires stringent criteria. — Cette entreprise exige des critères stricts."
      ],
      exercises: [
   { "type": "mcq", "question": "Registre académique de « show » : ", "options": ["display", "demonstrate", "point", "tell"], "answer": "demonstrate", "hint": "Demonstrate = montrer, registre savant." },
   { "type": "blank", "question": "Synonyme académique de « try » : ___", "answer": "endeavour", "hint": "Endeavour = s'efforcer." },
   { "type": "blank", "question": "Connecteur : « ___, the results are conclusive. » (de plus)", "answer": "Furthermore/Moreover", "hint": "Furthermore ou Moreover." }
      ]
    }
  ],

  quiz: [
    // A1
    { level: "A1", type: "mcq", question: "Comment dit-on « bonjour » en anglais ?", options: ["Goodbye", "Hello", "Please", "Sorry"], answer: "Hello" },
    { level: "A1", type: "mcq", question: "Choisis la bonne forme : « She ___ a teacher. »", options: ["am", "is", "are", "be"], answer: "is" },
    { level: "A1", type: "blank", question: "Complète : « I have two ___ » (chat, au pluriel).", answer: "cats", hint: "Pluriel régulier en -s." },
    { level: "A1", type: "match", pairs: [["apple", "pomme"], ["bread", "pain"], ["milk", "lait"], ["cheese", "fromage"]] },
    { level: "A1", type: "mcq", question: "« What time is it? » sert à demander…", options: ["le chemin", "l'heure", "le prix", "la météo"], answer: "l'heure" },
    { level: "A1", type: "blank", question: "Complète : « My sister ___ (avoir) a car. »", answer: "has", hint: "have à la 3e personne du singulier." },
    { level: "A1", type: "mcq", question: "Le contraire de « hot » est…", options: ["warm", "cold", "cool", "wet"], answer: "cold" },
    { level: "A1", type: "match", pairs: [["happy", "heureux"], ["sad", "triste"], ["tired", "fatigué"], ["angry", "fâché"]] },
    // A2
    { level: "A2", type: "mcq", question: "Hier, c'était… « yesterday ». Et demain ?", options: ["tomorrow", "today", "next week", "last night"], answer: "tomorrow" },
    { level: "A2", type: "blank", question: "Complète : « We ___ (to visit) Rome two years ago. »", answer: "visited", hint: "Prétérit régulier : -ed." },
    { level: "A2", type: "mcq", question: "« Could you help me? » est…", options: ["un ordre", "une requête polie", "une question sur le passé", "une interdiction"], answer: "une requête polie" },
    { level: "A2", type: "match", pairs: [["airport", "aéroport"], ["station", "gare"], ["ticket", "billet"], ["luggage", "bagages"]] },
    { level: "A2", type: "blank", question: "Complète : « She is ___ (plus grande) than me. »", answer: "taller", hint: "Comparatif de tall = tall + -er." },
    { level: "A2", type: "mcq", question: "Complète : « There ___ a lot of people here. »", options: ["is", "are", "was", "be"], answer: "are" },
    { level: "A2", type: "mcq", question: "« How much » s'emploie avec…", options: ["les dénombrables", "les indénombrables", "les verbes", "les adjectifs"], answer: "les indénombrables" },
    // B1
    { level: "B1", type: "blank", question: "Complète : « I have ___ (déjà) finished my essay. »", answer: "already", hint: "Marqueur du present perfect." },
    { level: "B1", type: "mcq", question: "« If it rains, we ___ stay at home. »", options: ["would", "will", "would have", "had"], answer: "will", hint: "1re conditionnelle : if + présent → will." },
    { level: "B1", type: "match", pairs: [["to achieve", "accomplir"], ["to suggest", "suggérer"], ["deadline", "date limite"], ["reliable", "fiable"]] },
    { level: "B1", type: "blank", question: "Complète : « She is good ___ maths. »", answer: "at", hint: "Préposition fixe : good ___ quelque chose." },
    { level: "B1", type: "mcq", question: "« Although he was tired, he kept working. » — « although » exprime…", options: ["la cause", "la conséquence", "la concession", "le but"], answer: "la concession" },
    { level: "B1", type: "mcq", question: "« To apply for a job » signifie :", options: ["refuser un travail", "postuler à un emploi", "quitter son travail", "créer une entreprise"], answer: "postuler à un emploi" },
    { level: "B1", type: "blank", question: "Complète : « Paris is ___ (la plus belle) city in Europe. »", answer: "the most beautiful", hint: "Superlatif d'un adjectif long." },
    // B2
    { level: "B2", type: "blank", question: "Passe à la voix passive : « They built the bridge in 1900. → The bridge ___ in 1900. »", answer: "was built", hint: "Prétérit passif." },
    { level: "B2", type: "mcq", question: "Quel mot est un synonyme de « nevertheless » ?", options: ["therefore", "however", "moreover", "because"], answer: "however" },
    { level: "B2", type: "match", pairs: [["drawback", "inconvénient"], ["scrutiny", "examen attentif"], ["to outweigh", "l'emporter sur"], ["insight", "perspicacité"]] },
    { level: "B2", type: "mcq", question: "« Had I known, I would have called. » est une inversion de…", options: ["If I knew", "If I had known", "When I knew", "I knew"], answer: "If I had known" },
    { level: "B2", type: "blank", question: "Complète : « She insisted ___ paying the bill. »", answer: "on", hint: "Verbe à particule fixe : insist ___ + -ing." },
    { level: "B2", type: "mcq", question: "« The benefits outweigh the risks » signifie :", options: ["les risques sont plus forts", "les bénéfices l'emportent sur les risques", "les deux sont égaux", "il n'y a aucun risque"], answer: "les bénéfices l'emportent sur les risques" },
    { level: "B2", type: "mcq", question: "« A feasible plan » est un plan…", options: ["coûteux", "réalisable", "secret", "annulé"], answer: "réalisable" },
    // C1
    { level: "C1", type: "mcq", question: "« Ubiquitous » signifie :", options: ["rare", "omniprésent", "inutile", "mystérieux"], answer: "omniprésent" },
    { level: "C1", type: "mcq", question: "Complète : « The new measures may ___ the crisis. » (aggraver)", options: ["mitigate", "exacerbate", "encapsulate", "substantiate"], answer: "exacerbate" },
    { level: "C1", type: "match", pairs: [["stringent", "strict"], ["candid", "franc"], ["ephemeral", "éphémère"], ["pragmatic", "pragmatique"]] },
    { level: "C1", type: "mcq", question: "« Hardly had he entered when the alarm went off. » — la structure utilisée est…", options: ["une question", "une inversion emphatique", "une voix passive", "un discours indirect"], answer: "une inversion emphatique" },
    { level: "C1", type: "blank", question: "Complète : « Her claims were not ___ (étayées) by evidence. »", answer: "substantiated", hint: "Passif : were + participe passé de substantiate." },
    { level: "C1", type: "mcq", question: "« A poignant story » est une histoire…", options: ["ennuyeuse", "touchante, poignante", "inventée", "complexe"], answer: "touchante, poignante" },
    { level: "C1", type: "mcq", question: "« Myriad » s'emploie ainsi :", options: ["a myriad of reasons", "myriads reason", "many myriad", "myriad of a reasons"], answer: "a myriad of reasons" }
  ],

  listening: [
    { level: "A1", sentence: "My name is Anna and I live in London.", fr: "Je m'appelle Anna et je vis à Londres." },
    { level: "A1", sentence: "I have a brother and a sister.", fr: "J'ai un frère et une sœur." },
    { level: "A1", sentence: "The cat is sleeping on the sofa.", fr: "Le chat dort sur le canapé." },
    { level: "A2", sentence: "What time does the train leave tomorrow?", fr: "À quelle heure part le train demain ?" },
    { level: "A2", sentence: "I would like to book a table for two.", fr: "Je voudrais réserver une table pour deux." },
    { level: "A2", sentence: "It was raining when we left the house.", fr: "Il pleuvait quand nous avons quitté la maison." },
    { level: "A2", sentence: "Could you tell me where the nearest bank is?", fr: "Pourriez-vous me dire où se trouve la banque la plus proche ?" },
    { level: "B1", sentence: "I've been learning English for three years now.", fr: "J'apprends l'anglais depuis trois ans maintenant." },
    { level: "B1", sentence: "If I had more time, I would volunteer at the shelter.", fr: "Si j'avais plus de temps, je ferais du bénévolat au refuge." },
    { level: "B1", sentence: "She applied for a job at a small company in Bristol.", fr: "Elle a postulé à un emploi dans une petite entreprise à Bristol." },
    { level: "B2", sentence: "The report highlights several drawbacks of the current system.", fr: "Le rapport souligne plusieurs inconvénients du système actuel." },
    { level: "B2", sentence: "Had the company acted sooner, the losses would have been smaller.", fr: "Si l'entreprise avait agi plus tôt, les pertes auraient été moindres." },
    { level: "B2", sentence: "The survey revealed a widespread bias against remote working.", fr: "L'enquête a révélé un préjugé répandu contre le télétravail." },
    { level: "C1", sentence: "Not only did the policy fail, it actually exacerbated the problem.", fr: "Non seulement la politique a échoué, elle a en réalité aggravé le problème." },
    { level: "C1", sentence: "The minister's remarks were widely construed as a veiled criticism.", fr: "Les remarques du ministre ont été largement interprétées comme une critique voilée." },
    { level: "C1", sentence: "Despite stringent regulations, emissions continued to rise unabated.", fr: "Malgré des réglementations strictes, les émissions ont continué d'augmenter sans relâche." },
    { level: "A1", sentence: "I have two cats and a dog.", fr: "J'ai deux chats et un chien." },
    { level: "A1", sentence: "The supermarket is next to the bank.", fr: "Le supermarché est à côté de la banque." },
    { level: "A1", sentence: "My favourite colour is blue.", fr: "Ma couleur préférée est le bleu." },
    { level: "A1", sentence: "We eat dinner at seven o'clock.", fr: "Nous dînons à sept heures." },
    { level: "A2", sentence: "I went to the cinema with my friends last Saturday.", fr: "Je suis allé au cinéma avec mes amis samedi dernier." },
    { level: "A2", sentence: "She is going to start a new job in September.", fr: "Elle va commencer un nouveau travail en septembre." },
    { level: "A2", sentence: "You shouldn't drink coffee so late at night.", fr: "Tu ne devrais pas boire de café si tard le soir." },
    { level: "A2", sentence: "London is bigger than Manchester, but it is more expensive.", fr: "Londres est plus grande que Manchester, mais c'est plus cher." },
    { level: "B1", sentence: "I have been learning English for three years.", fr: "J'apprends l'anglais depuis trois ans." },
    { level: "B1", sentence: "If I won the lottery, I would travel around the world.", fr: "Si je gagnais au loto, je ferais le tour du monde." },
    { level: "B1", sentence: "The man who lives upstairs is a jazz musician.", fr: "L'homme qui habite au-dessus est musicien de jazz." },
    { level: "B1", sentence: "Although it was raining, they decided to go hiking.", fr: "Bien qu'il pleuvât, ils ont décidé de partir en randonnée." },
    { level: "B2", sentence: "The project, which had been delayed twice, was finally completed in June.", fr: "Le projet, qui avait été retardé deux fois, a finalement été achevé en juin." },
    { level: "B2", sentence: "You should have told me about the change of plan.", fr: "Tu aurais dû me parler du changement de programme." },
    { level: "B2", sentence: "There has been a significant increase in online sales this year.", fr: "Il y a eu une augmentation significative des ventes en ligne cette année." },
    { level: "B2", sentence: "Had I known about the traffic, I would have taken the train.", fr: "Si j'avais su pour les embouteillages, j'aurais pris le train." },
    { level: "C1", sentence: "The findings suggest that further research is warranted before any policy change.", fr: "Les conclusions suggèrent que des recherches supplémentaires sont nécessaires avant tout changement de politique." },
    { level: "C1", sentence: "So compelling was the evidence that the committee unanimously approved the proposal.", fr: "Si convaincantes étaient les preuves que le comité a approuvé la proposition à l'unanimité." },
    { level: "C1", sentence: "What remains unclear is whether the measures will be implemented in the near future.", fr: "Ce qui reste flou, c'est de savoir si les mesures seront mises en œuvre prochainement." },
    { level: "C1", sentence: "The company's decision to downsize was met with fierce opposition from the unions.", fr: "La décision de l'entreprise de réduire ses effectifs s'est heurtée à une vive opposition des syndicats." },
    { level: "A1", type: "dialogue", title: "At the café", lines: [
        { sp: "Waiter", en: "Good morning! What can I get you?", fr: "Bonjour ! Que puis-je vous servir ?" },
        { sp: "Ben", en: "Hi! A black coffee, please.", fr: "Bonjour ! Un café noir, s'il vous plaît." },
        { sp: "Waiter", en: "Anything to eat? Our croissants are fresh.", fr: "Quelque chose à manger ? Nos croissants sont frais." },
        { sp: "Ben", en: "Yes, one croissant. How much is it?", fr: "Oui, un croissant. Ça fait combien ?" },
        { sp: "Waiter", en: "That's four pounds fifty, please.", fr: "Quatre livres cinquante, s'il vous plaît." },
        { sp: "Ben", en: "Here you are. Thank you!", fr: "Voilà. Merci !" }
      ] },
    { level: "A1", type: "dialogue", title: "The new neighbour", lines: [
        { sp: "Martha", en: "Hello! Are you the new neighbour?", fr: "Bonjour ! Vous êtes le nouveau voisin ?" },
        { sp: "Tom", en: "Yes, I'm Tom. I live in flat 3.", fr: "Oui, je suis Tom. J'habite à l'appartement 3." },
        { sp: "Martha", en: "Welcome! I'm Martha, from flat 1.", fr: "Bienvenue ! Je suis Martha, de l'appartement 1." },
        { sp: "Tom", en: "Nice to meet you. Is there a supermarket near here?", fr: "Enchanté. Y a-t-il un supermarché près d'ici ?" },
        { sp: "Martha", en: "Yes, two streets away, next to the bakery.", fr: "Oui, à deux rues, à côté de la boulangerie." },
        { sp: "Tom", en: "Great! See you soon, Martha.", fr: "Parfait ! À bientôt, Martha." }
      ] },
    { level: "A2", type: "dialogue", title: "Weekend plans", lines: [
        { sp: "Anna", en: "What are you doing this weekend?", fr: "Qu'est-ce que tu fais ce week-end ?" },
        { sp: "Leo", en: "Nothing special. Why?", fr: "Rien de spécial. Pourquoi ?" },
        { sp: "Anna", en: "We're going to the lake on Saturday. Do you want to come?", fr: "On va au lac samedi. Tu veux venir ?" },
        { sp: "Leo", en: "I'd love to! What should I bring?", fr: "Avec plaisir ! Qu'est-ce que je dois apporter ?" },
        { sp: "Anna", en: "Just a swimsuit and something to eat.", fr: "Juste un maillot et de quoi manger." },
        { sp: "Leo", en: "Perfect. What time are we leaving?", fr: "Parfait. On part à quelle heure ?" },
        { sp: "Anna", en: "At nine, in front of the station.", fr: "À neuf heures, devant la gare." }
      ] },
    { level: "A2", type: "dialogue", title: "At the train station", lines: [
        { sp: "Passenger", en: "Good afternoon. A ticket to Manchester, please.", fr: "Bonjour. Un billet pour Manchester, s'il vous plaît." },
        { sp: "Clerk", en: "Single or return?", fr: "Aller simple ou aller-retour ?" },
        { sp: "Passenger", en: "Return, please. When is the next train?", fr: "Aller-retour. Quand part le prochain train ?" },
        { sp: "Clerk", en: "At 2:15, from platform 4.", fr: "À 14h15, voie 4." },
        { sp: "Passenger", en: "How long does the journey take?", fr: "Combien de temps dure le trajet ?" },
        { sp: "Clerk", en: "About two hours. It arrives at 4:20.", fr: "Environ deux heures. Arrivée à 16h20." }
      ] },
    { level: "B1", type: "dialogue", title: "Job interview", lines: [
        { sp: "Interviewer", en: "So, tell me a little about yourself.", fr: "Alors, parlez-moi un peu de vous." },
        { sp: "Candidate", en: "I've been working in marketing for three years.", fr: "Je travaille dans le marketing depuis trois ans." },
        { sp: "Interviewer", en: "Why do you want to change jobs?", fr: "Pourquoi voulez-vous changer d'emploi ?" },
        { sp: "Candidate", en: "I'm looking for new challenges and more responsibility.", fr: "Je cherche de nouveaux défis et plus de responsabilités." },
        { sp: "Interviewer", en: "What are your strengths?", fr: "Quelles sont vos forces ?" },
        { sp: "Candidate", en: "I'm organised, and I work well under pressure.", fr: "Je suis organisée et je travaille bien sous pression." },
        { sp: "Interviewer", en: "Great. We'll call you next week.", fr: "Très bien. Nous vous appellerons la semaine prochaine." }
      ] },
    { level: "B1", type: "dialogue", title: "Booking a hotel", lines: [
        { sp: "Guest", en: "Good evening. Do you have a double room for two nights?", fr: "Bonsoir. Avez-vous une chambre double pour deux nuits ?" },
        { sp: "Receptionist", en: "Yes, we do. It's eighty pounds a night, breakfast included.", fr: "Oui. C'est quatre-vingts livres par nuit, petit-déjeuner inclus." },
        { sp: "Guest", en: "Does the room have Wi-Fi?", fr: "La chambre a-t-elle le Wi-Fi ?" },
        { sp: "Receptionist", en: "Of course, and a view of the garden.", fr: "Bien sûr, et une vue sur le jardin." },
        { sp: "Guest", en: "Perfect, I'll take it.", fr: "Parfait, je la prends." },
        { sp: "Receptionist", en: "Excellent. Could I have a card, please?", fr: "Très bien. Puis-je avoir une carte, s'il vous plaît ?" }
      ] },
    { level: "B2", type: "dialogue", title: "Podcast — the future of remote work", lines: [
        { sp: "Host", en: "Welcome back to Work Matters. Today: remote work.", fr: "Bienvenue à Work Matters. Aujourd'hui : le télétravail." },
        { sp: "Guest", en: "Thanks for having me. It's a topic I've been studying for years.", fr: "Merci de m'accueillir. C'est un sujet que j'étudie depuis des années." },
        { sp: "Host", en: "Is working from home really more productive?", fr: "Le télétravail est-il vraiment plus productif ?" },
        { sp: "Guest", en: "It depends. Focus improves, but collaboration can suffer.", fr: "Cela dépend. La concentration s'améliore, mais la collaboration peut en pâtir." },
        { sp: "Host", en: "So what would you recommend to companies?", fr: "Alors que recommanderiez-vous aux entreprises ?" },
        { sp: "Guest", en: "A hybrid model, with clear rules and regular team days.", fr: "Un modèle hybride, avec des règles claires et des journées d'équipe régulières." },
        { sp: "Host", en: "Fascinating. We'll be right back after the break.", fr: "Passionnant. Nous revenons juste après la pause." }
      ] },
    { level: "C1", type: "dialogue", title: "Radio interview — social media and public debate", lines: [
        { sp: "Journalist", en: "Your latest book argues that social media reshaped public debate. How so?", fr: "Votre dernier livre soutient que les réseaux sociaux ont transformé le débat public. En quoi ?" },
        { sp: "Author", en: "Fundamentally, they have redefined who gets heard.", fr: "Fondamentalement, ils ont redéfini qui est écouté." },
        { sp: "Author", en: "Algorithms reward outrage, not nuance, and public discourse follows.", fr: "Les algorithmes récompensent l'outrage, pas la nuance, et le discours public suit." },
        { sp: "Journalist", en: "Critics call that view pessimistic. Are you?", fr: "Les critiques trouvent ce point de vue pessimiste. L'êtes-vous ?" },
        { sp: "Author", en: "I'd say realistic. Regulation is catching up, albeit slowly.", fr: "Je dirais réaliste. La régulation rattrape son retard, fût-ce lentement." },
        { sp: "Journalist", en: "And what should individual users do?", fr: "Et que devraient faire les utilisateurs ?" },
        { sp: "Author", en: "Diversify their sources — and log off occasionally.", fr: "Diversifier leurs sources — et déconnecter de temps en temps." }
      ] },
  ],
  reading: [
    {
      level: "A1",
      title: "My Day with Oscar",
      text: "Hello! My name is Leo. I have a dog. His name is Oscar. Oscar is small and white. Every morning, we walk in the park. Oscar runs and plays with his ball. He likes the park very much. After the park, we go home. Oscar drinks water and sleeps. He is a happy dog.",
      questions: [
        { question: "What animal does Leo have?", options: ["A cat", "A dog", "A bird", "A horse"], answer: "A dog" },
        { question: "What is Oscar like?", options: ["Big and black", "Small and white", "Old and slow", "Small and brown"], answer: "Small and white" },
        { question: "Where do Leo and Oscar go every morning?", options: ["To school", "To the park", "To the shop", "To the beach"], answer: "To the park" },
        { question: "What does Oscar do after the park?", options: ["He eats bread", "He drinks water and sleeps", "He plays with a cat", "He runs again"], answer: "He drinks water and sleeps" }
      ]
    },
    {
      level: "A2",
      title: "A Trip to Brighton",
      text: "Last Saturday, Emma and her brother Tom decided to visit Brighton. They took the early train from London and arrived at nine o'clock. The weather was sunny, so they walked along the beach and ate fish and chips on the pier. In the afternoon, they visited the Royal Pavilion, a beautiful palace built for King George IV. Tom wanted to swim, but the water was too cold! They caught the evening train back home, tired but happy. \"We should come again in summer,\" Emma said.",
      questions: [
        { question: "How did Emma and Tom travel to Brighton?", options: ["By car", "By train", "By bus", "By plane"], answer: "By train" },
        { question: "What did they eat on the pier?", options: ["Pizza", "Fish and chips", "Sandwiches", "Ice cream"], answer: "Fish and chips" },
        { question: "Why didn't Tom swim?", options: ["He was tired", "The water was too cold", "He can't swim", "There was no time"], answer: "The water was too cold" },
        { question: "Who was the Royal Pavilion built for?", options: ["Queen Victoria", "King George IV", "Prince Charles", "The mayor of Brighton"], answer: "King George IV" }
      ]
    },
    {
      level: "B1",
      title: "The Rise of Remote Work",
      text: "Ten years ago, working from home was rare. Most employees spent five days a week in an office, and managers believed that people were only productive when supervised. Today, the situation has completely changed. Since the pandemic, millions of workers have discovered that they can do their jobs just as well from their living rooms. Companies have noticed unexpected benefits: office costs have fallen, and employees save hours of commuting every week. However, remote work also has drawbacks. Some workers feel isolated, and young employees miss the opportunity to learn from experienced colleagues. Many companies now offer a hybrid model: two or three days at the office, and the rest at home. Whether this balance will last remains to be seen.",
      questions: [
        { question: "What did managers use to believe?", options: ["Home work was cheaper", "People needed supervision to be productive", "Offices were too small", "Commuting was useful"], answer: "People needed supervision to be productive" },
        { question: "Which benefit of remote work is NOT mentioned?", options: ["Lower office costs", "Less commuting", "Happier families", "Saved hours each week"], answer: "Happier families" },
        { question: "What is a drawback of remote work for young employees?", options: ["They earn less", "They feel isolated", "They learn less from experienced colleagues", "They work longer hours"], answer: "They learn less from experienced colleagues" },
        { question: "What is the \"hybrid model\"?", options: ["Working only from home", "Working only at the office", "Splitting the week between office and home", "Choosing your own salary"], answer: "Splitting the week between office and home" }
      ]
    },
    {
      level: "B2",
      title: "The Paradox of Choice",
      text: "Conventional wisdom holds that the more options we have, the better off we are. Supermarkets stock forty kinds of jam, streaming platforms offer thousands of films, and dating apps present an endless parade of potential partners. Yet psychologists have begun to question this assumption. Barry Schwartz, in his influential book, argues that an overabundance of choice can actually undermine our wellbeing. When faced with too many options, people procrastinate, fearing they will choose wrongly. Worse still, having chosen, they tend to regret their decision, tormented by the thought that another option might have been better. Schwartz calls this the \"paradox of choice\": freedom, taken to its extreme, becomes a burden. Some retailers have drawn the obvious conclusion — fewer products, carefully curated, often sell better than vast, undifferentiated ranges.",
      questions: [
        { question: "What does conventional wisdom say about choice?", options: ["Choice causes stress", "More options make us better off", "Choice should be limited", "Options confuse shoppers"], answer: "More options make us better off" },
        { question: "According to Schwartz, what do people do when facing too many options?", options: ["They decide instantly", "They procrastinate", "They ask for advice", "They buy everything"], answer: "They procrastinate" },
        { question: "What does \"tormented by the thought\" suggest about choosers?", options: ["They are confident", "They regret their decision", "They are happy", "They forget their choice"], answer: "They regret their decision" },
        { question: "How have some retailers responded?", options: ["By expanding their ranges", "By raising prices", "By offering fewer, curated products", "By banning returns"], answer: "By offering fewer, curated products" }
      ]
    },
    {
      level: "C1",
      title: "The Economy of Attention",
      text: "Few commodities are as hotly contested as human attention. In an era of information abundance, platforms no longer sell content; they sell our gaze to advertisers, meticulously optimised through opaque algorithms. Critics argue that this economy corrodes deliberation: headlines are engineered to provoke rather than inform, and outrage travels faster than nuance. Defenders counter that attention-driven models have democratised access to information, subsidising services that consumers would otherwise pay for. What is seldom disputed is the asymmetry of power: individuals yield their attention with scant awareness of its worth, while intermediaries reap considerable profits. Whether regulation, collective bargaining, or technological remedies will redress this imbalance remains one of the defining questions of the digital age.",
      questions: [
        { question: "According to the text, what do platforms ultimately sell?", options: ["Content", "Subscriptions", "Users' attention to advertisers", "Advertising space to users"], answer: "Users' attention to advertisers" },
        { question: "What criticism is levelled at attention-driven media?", options: ["It is too expensive", "It prioritises provocation over information", "It lacks technological innovation", "It appeals only to specialists"], answer: "It prioritises provocation over information" },
        { question: "What do defenders of the model argue?", options: ["It should be banned", "It has made information freely accessible", "Algorithms are fully transparent", "Attention has no value"], answer: "It has made information freely accessible" },
        { question: "What asymmetry does the author highlight?", options: ["Advertisers pay users directly", "Individuals undervalue their attention while platforms profit", "Platforms cannot profit from attention", "Users know the exact worth of their data"], answer: "Individuals undervalue their attention while platforms profit" }
      ]
    },
    {
      level: "A1",
      title: "The Red Suitcase",
      text: "Mia is at the train station. It is Monday morning. She has a small red suitcase. In the suitcase, there is a present for her grandmother. Today is her grandmother's birthday.\n\nMia buys a coffee. Then she takes her suitcase and gets on the train. She sits next to the window. She is happy.\n\nAfter one hour, Mia opens the suitcase. There is no present! There are three big shoes, a yellow hat and a red nose. \"This is not my suitcase!\" she says.\n\nHer phone rings. It is a man. \"Hello! My name is Leo. I am a clown. I have your suitcase. There is a beautiful blue scarf in it.\"\n\n\"Yes! That is my present!\" says Mia. \"Where are you?\"\n\n\"I am on your train,\" says Leo. \"I am in car number five.\"\n\nMia walks to car five. Leo is there. He is tall and he has a big smile. They change suitcases.\n\n\"Where are you going?\" asks Mia.\n\n\"To a birthday party,\" says Leo. \"An old lady wants a clown. Her name is Rose.\"\n\nMia laughs. \"Rose is my grandmother! Let's go together!\"",
      questions: [
        { question: "Who is the present for?", options: ["Her grandmother", "Her mother", "Leo"], answer: "Her grandmother" },
        { question: "What is Leo's job?", options: ["He sells hats", "He is a clown", "He drives the train"], answer: "He is a clown" },
        { question: "What is the present?", options: ["A yellow hat", "Big shoes", "A blue scarf"], answer: "A blue scarf" },
        { question: "Where is Leo?", options: ["In car number five", "At the station", "At home"], answer: "In car number five" },
        { question: "Why do they go together?", options: ["Leo has no ticket", "Leo is going to Rose's party", "Mia is lost"], answer: "Leo is going to Rose's party" }
      ]
    },
    {
      level: "A2",
      title: "The Night Bus",
      text: "Sam finished work very late last Friday. It was raining, his phone was almost dead and the last bus was already gone. Or so he thought.\n\nAt half past midnight, an old green bus stopped in front of him. The number on it was 0. The driver was a small woman with silver glasses. \"Get in,\" she said. \"You look cold.\" Sam did not have much money, but she smiled. \"On this bus, you don't pay with money. You pay with a story.\"\n\nThere were only three passengers: a baker, a young girl with a violin and a very large dog. Sam sat down and thought for a moment. Then he told them about the day he learned to swim. He was seven, he was very scared, and his father stayed in the cold water with him for two hours.\n\nEverybody listened. The dog listened too. When Sam finished, the girl played a short, soft song, and the baker gave him a warm piece of bread.\n\nSam suddenly realised something. He had not called his father for almost a year.\n\nThe bus stopped. Sam was in front of his building. \"How did you know my address?\" he asked. The driver only laughed. \"Call him,\" she said, and closed the door.\n\nThe bus disappeared into the rain. Sam looked at his phone. The battery was at one hundred percent. It was very late, but he pressed the green button. His father answered after two rings. \"Sam? I was just thinking about you,\" he said.",
      questions: [
        { question: "How did Sam pay for the bus?", options: ["With bread", "With a story", "With a song"], answer: "With a story" },
        { question: "What was Sam's story about?", options: ["His job", "A lost dog", "Learning to swim"], answer: "Learning to swim" },
        { question: "What did the girl do?", options: ["She played a song", "She gave him bread", "She drove the bus"], answer: "She played a song" },
        { question: "What did Sam realise?", options: ["He had lost his phone", "He had not called his father for a long time", "He was on the wrong bus"], answer: "He had not called his father for a long time" },
        { question: "What was strange at the end?", options: ["His father did not answer", "It stopped being night", "His phone battery was full"], answer: "His phone battery was full" }
      ]
    },
    {
      level: "B1",
      title: "The Lighthouse Message",
      text: "When Nora took the job at the lighthouse, everyone told her it would be boring. The light had been automatic for years, so all she had to do was welcome the few tourists and keep the place clean. For the first two weeks, they were right.\n\nThen, one evening in October, she noticed a light blinking from the small island across the bay. As far as she knew, nobody had lived there since the 1970s. Three short flashes, three long ones, three short ones. Even Nora knew what that meant.\n\nShe called the coastguard, but a storm was coming and their boat was busy further north. \"It's probably a broken lamp,\" the officer said. \"We'll check tomorrow.\" Nora looked through her binoculars. The signal came again, weaker this time.\n\nThere was an old rowing boat under the stairs. Taking it out alone was a terrible idea, and she knew it. Instead, she climbed to the top of the tower, where the previous keeper had left a powerful hand lamp. Using a guide she found in a drawer, she slowly sent a question: WHO ARE YOU?\n\nThe answer took ten minutes to read. BIRD STUDENT. FELL. LEG. COLD.\n\nNora called the coastguard again and read them every word. This time, they didn't argue. While the rescue team was on its way, she kept flashing messages so that the student would stay awake. She sent bad jokes, football results and the recipe for her mother's soup. Each time, a tiny light answered: MORE.\n\nThe next spring, a young man arrived at the lighthouse on crutches, carrying a large pot. \"I tried the recipe,\" he said. \"I think you forgot the salt.\"",
      questions: [
        { question: "Why did people think the job would be boring?", options: ["The lighthouse was closed", "Nora hated the sea", "There was little to do"], answer: "There was little to do" },
        { question: "What did the three short, long, short flashes mean?", options: ["A call for help", "A greeting", "A weather warning"], answer: "A call for help" },
        { question: "Why didn't Nora use the rowing boat?", options: ["The officer had taken it", "It was too dangerous alone", "It was broken"], answer: "It was too dangerous alone" },
        { question: "Why did she keep sending messages?", options: ["To practise the code", "To call the tourists", "To keep the student awake"], answer: "To keep the student awake" },
        { question: "What does the young man's last sentence show?", options: ["He remembered her messages and is joking", "He is angry with her", "He did not get any messages"], answer: "He remembered her messages and is joking" }
      ]
    },
    {
      level: "B2",
      title: "The Museum of Lost Things",
      text: "Officially, the basement of the Central Station was a lost property office. Unofficially, Mr. Abernathy called it his museum. In thirty-one years he had catalogued 14,000 umbrellas, a stuffed owl, two wedding dresses and a set of false teeth that nobody, unsurprisingly, had ever come to claim.\n\nPriya, who had been hired to replace him after his retirement, found the whole thing absurd. Company policy was clear: anything unclaimed after ninety days had to be thrown away or sold. \"You've kept a child's drawing since 1998,\" she pointed out. \"What for?\" Abernathy shrugged. \"Somebody might want it back.\" \"Nobody wants it back.\" \"Then it won't hurt them to wait.\"\n\nOn his last Friday, an elderly woman came down the stairs, holding on to the rail. She explained, rather apologetically, that she was looking for a notebook she had left on a train. It had happened a long time ago, she admitted. Twenty-two years, to be precise.\n\nPriya was about to tell her, as gently as possible, that this was out of the question, but Abernathy had already disappeared between the shelves. He came back with a blue notebook, its corners softened by damp. The woman didn't open it straight away. She held it against her coat for a long while. Her husband had written down the recipes and songs of his village in it, she said, during the last year he could still remember them. She had never forgiven herself for losing it.\n\nAfter she had gone, neither of them spoke. Eventually, Priya picked up the ninety-day policy, read it once more and slid it into a drawer. \"The drawing,\" she said. \"Where was it found?\" Abernathy smiled and handed her his keys.",
      questions: [
        { question: "What was Priya's first opinion of the \"museum\"?", options: ["It was ridiculous", "It was impressive", "It was too small"], answer: "It was ridiculous" },
        { question: "What should happen to items after ninety days?", options: ["They are sent to the owners", "They should be thrown away or sold", "They go to a museum"], answer: "They should be thrown away or sold" },
        { question: "Why was the notebook so precious?", options: ["It contained money", "It was her childhood diary", "It held her husband's memories of his village"], answer: "It held her husband's memories of his village" },
        { question: "Why does Priya put the policy in a drawer?", options: ["She now understands why he kept things", "She wants to apply it later", "She has lost interest in the job"], answer: "She now understands why he kept things" },
        { question: "What does handing over the keys suggest?", options: ["He wants her to leave", "He trusts her to continue his work", "He is locking the office forever"], answer: "He trusts her to continue his work" }
      ]
    },
    {
      level: "C1",
      title: "The Weather Forecaster",
      text: "For eighteen years, Tom\u00e1s Ferreira had delivered the evening forecast on a regional channel that few people watched and fewer still took seriously. He was accurate, meticulous and, by his producer's account, excruciatingly dull. \"Nobody,\" she told him, \"wants to hear about atmospheric pressure. They want to know whether to hang out their washing.\"\n\nThe turning point came one August. His models pointed to a flood of a magnitude the valley had not seen in living memory, although the national service rated the risk as moderate. Tom\u00e1s checked his figures until dawn. If he sounded the alarm and nothing happened, he would be ridiculed, and the next warning, perhaps a vital one, would be shrugged off. If he hedged, as was customary, no one could ever accuse him of anything.\n\nAt eight o'clock he stood in front of the map, put down his remote control and did something he had never done before. He stopped talking about millimetres. \"My mother lives on Mill Street,\" he said. \"I have just rung her and told her to sleep upstairs at her neighbour's. I would ask you to do the same for anyone you love who lives near the river. I may be wrong. I sincerely hope I am.\"\n\nThe station's phone lines were jammed within minutes. Some callers were furious. A local councillor accused him of scaremongering, and his producer, ashen, informed him that they would be having a conversation on Monday.\n\nThe water arrived shortly after three in the morning. It reached the second step of his mother's staircase and filled most of Mill Street to the height of a man's chest. Not a single life was lost.\n\nOn Monday, the conversation did take place. His producer wanted to know whether he could bring his mother into the forecast on a regular basis, since audiences had evidently taken to her. Tom\u00e1s declined. Some things, he explained, you only get to say once if you want to be believed, and he returned, with visible relief, to atmospheric pressure.",
      questions: [
        { question: "How was Tom\u00e1s generally perceived?", options: ["Young and ambitious", "Precise but boring", "Popular but careless"], answer: "Precise but boring" },
        { question: "What was his dilemma?", options: ["His producer had forbidden forecasts", "His models had stopped working", "A false alarm could make people ignore future warnings"], answer: "A false alarm could make people ignore future warnings" },
        { question: "What made his warning effective?", options: ["He made it personal", "He showed more figures", "He quoted the national service"], answer: "He made it personal" },
        { question: "What is meant by \u00ab scaremongering \u00bb?", options: ["Refusing to speak", "Spreading fear without good reason", "Giving accurate data"], answer: "Spreading fear without good reason" },
        { question: "Why does he refuse the producer's idea?", options: ["His mother has moved away", "He wants to leave television", "Repeating it would weaken its credibility"], answer: "Repeating it would weaken its credibility" }
      ]
    },
    {
      level: "A1",
      title: "The Cat Next Door",
      text: "Ben lives in a small flat. He lives alone. Every evening, at seven o'clock, a fat orange cat comes to his window.\n\n\"Hello, Pumpkin,\" says Ben. He gives the cat some fish. The cat eats the fish, sleeps on the sofa and goes home at nine.\n\nOne day, the cat has a little paper on its neck. Ben opens it. It says: \"Please do not give my cat fish. He is too fat! From Ana, flat 6.\"\n\nBen takes a pen. He writes: \"Sorry! Is chicken OK? From Ben, flat 5.\" The next evening, the cat brings the answer: \"No chicken! No food!\"\n\nBen writes again: \"But he looks so sad!\" Ana answers: \"He is a very good actor.\"\n\nEvery day, the cat carries a new paper. Ben and Ana talk about food, films, music and work. Ben waits for seven o'clock all day.\n\nThen, one evening, the cat does not come. Ben is worried. Someone knocks at the door. It is a young woman with the orange cat in her arms.\n\n\"Pumpkin is on a diet,\" she says. \"He is too tired to walk. Do you want to have dinner with us?\"",
      questions: [
        { question: "When does the cat usually arrive?", options: ["At nine o'clock", "In the morning", "At seven o'clock"], answer: "At seven o'clock" },
        { question: "Who is Ana?", options: ["The cat's owner", "Ben's sister", "A doctor"], answer: "The cat's owner" },
        { question: "How do Ben and Ana first talk?", options: ["At work", "With papers on the cat", "On the phone"], answer: "With papers on the cat" },
        { question: "Why is Ben worried?", options: ["The cat is angry", "He has no fish", "The cat does not come"], answer: "The cat does not come" },
        { question: "What does Ana ask at the end?", options: ["To have dinner together", "To keep the cat", "To buy some fish"], answer: "To have dinner together" }
      ]
    },
    {
      level: "A2",
      title: "The Wrong Number",
      text: "Last winter, Jade received a strange message on her phone. \"Grandpa, I passed my driving test!\" Jade was not a grandpa. She was a twenty-five-year-old nurse.\n\nShe answered politely: \"Congratulations! But I think you have the wrong number.\" A minute later, the phone rang again. \"Sorry,\" wrote the stranger. \"My name is Tom. My grandfather changed his number last month and I wrote it badly.\"\n\nJade smiled and put her phone away. But that evening, she had another message. \"I found him,\" Tom wrote. \"He says thank you. He also says you must come and eat cake, because you were the first person to congratulate me.\" Jade laughed. She did not go, of course. You do not visit strangers for cake.\n\nTwo weeks later, a new patient arrived at the hospital. He was eighty years old, with a broken arm and a very loud voice. He talked all night about his grandson, who had just passed his driving test. \"The boy sent the news to a nurse by mistake!\" he said. Jade stopped writing. She looked at the old man, then at her phone.\n\n\"Did she ever come for the cake?\" she asked. \"No,\" said the man sadly. \"Well,\" said Jade, \"she is here now. But your grandson will have to bring it.\"\n\nTom arrived one hour later, with a chocolate cake and a very red face. He had driven there himself. He parked very badly.",
      questions: [
        { question: "What was Tom's news?", options: ["He passed his driving test", "He found a job", "He broke his arm"], answer: "He passed his driving test" },
        { question: "What is Jade's job?", options: ["Cook", "Nurse", "Driving teacher"], answer: "Nurse" },
        { question: "Why did the message go to Jade?", options: ["Grandpa gave it to him", "Jade knew Tom", "Tom wrote the number badly"], answer: "Tom wrote the number badly" },
        { question: "How did Jade discover who the patient was?", options: ["He told the story of the message", "She knew his face", "Tom phoned the hospital"], answer: "He told the story of the message" },
        { question: "What do we learn about Tom at the end?", options: ["He cannot drive", "He is not good at parking yet", "He is angry"], answer: "He is not good at parking yet" }
      ]
    },
    {
      level: "B1",
      title: "Room 214",
      text: "The night before her final exam, Lucy couldn't sleep, so she did the only sensible thing: she went to the school library. It was supposed to be closed, but the window by the bicycle racks had been broken for months and everybody knew it.\n\nShe was looking for a quiet place when she heard someone talking in room 214. The door was slightly open. Inside, Mr. Okafor, the cleaner, was standing in front of an empty class, holding a piece of chalk. He was explaining a maths problem, patiently and clearly, to thirty chairs.\n\nLucy tried to leave, but the floor creaked. Mr. Okafor turned round and his smile disappeared. \"You shouldn't be here,\" he said. \"Neither should you,\" she answered, and immediately felt rude. He sighed and put down the chalk. Before moving to this country, he explained, he had taught maths for twelve years. His diploma wasn't recognised here. He practised at night so that he wouldn't lose the language of his job.\n\nLucy looked at the board. It was the exact type of problem she had failed three times. \"Could you explain that again?\" she asked. \"To someone who is actually in a chair?\"\n\nHe taught until one in the morning. He drew, he joked, he made her go to the board and try. For the first time all year, the numbers stopped looking like a foreign alphabet.\n\nShe got the best mark of her class. When the headteacher asked how she had done it, Lucy told him the truth, including the part about the window. She was given two hours of detention. Mr. Okafor was given a meeting, then an application form, and in September, room 214.",
      questions: [
        { question: "How did Lucy get into the school?", options: ["Through the main door", "Through a broken window", "With the cleaner's key"], answer: "Through a broken window" },
        { question: "What was Mr. Okafor doing?", options: ["Cleaning the board", "Taking an exam", "Teaching an empty class"], answer: "Teaching an empty class" },
        { question: "Why wasn't he working as a teacher?", options: ["His diploma wasn't recognised", "He didn't like children", "He had failed his exams"], answer: "His diploma wasn't recognised" },
        { question: "What happened to Lucy afterwards?", options: ["She left the school", "She succeeded but was punished", "She failed the exam"], answer: "She succeeded but was punished" },
        { question: "What does the last sentence suggest?", options: ["He lost his job", "He cleans room 214", "He became a teacher there"], answer: "He became a teacher there" }
      ]
    },
    {
      level: "B2",
      title: "The Interpreter",
      text: "My grandmother spoke no English, and my new boyfriend spoke nothing else. So when I brought Daniel to her house in the mountains for the first time, I appointed myself interpreter, which turned out to be an enormous amount of power for one person to have.\n\nI didn't intend to abuse it. But the first thing she said, after inspecting him from his shoes to his haircut, was that he looked like a man who had never carried anything heavy. \"She says you're very welcome,\" I told him. Daniel beamed and thanked her. She replied that at least he had teeth. \"She admires your smile.\"\n\nFor two days I ran this peaceful and entirely fictional conversation. In my version, she was warm and he was fascinating. In reality, she was asking whether he earned enough to feed himself, and he was telling her at great length about his job in marketing, which I reduced to \"he works with paper.\"\n\nOn the third morning I slept late. I woke up to the sound of laughter and rushed downstairs in a panic. They were in the garden, splitting wood. He was doing it badly, she was correcting him by moving his elbows, and neither of them appeared to need me in the slightest.\n\n\"What did you talk about?\" I asked him later, as casually as I could. He had no idea, he admitted. But she had given him three kinds of cheese and, as far as he could tell, a warning.\n\nI asked my grandmother what she had told him. She didn't look up from her knitting. \"I told him you've been lying to both of us since Friday,\" she said. \"He nodded very politely.\" She counted a few stitches. \"I like him. He agrees with everything.\"",
      questions: [
        { question: "Why does the narrator act as interpreter?", options: ["Daniel asked for a professional", "Her grandmother is deaf", "Her grandmother and boyfriend share no language"], answer: "Her grandmother and boyfriend share no language" },
        { question: "How does she translate the criticisms?", options: ["She turns them into compliments", "She repeats them exactly", "She refuses to translate"], answer: "She turns them into compliments" },
        { question: "What happens on the third morning?", options: ["Daniel leaves early", "They get on without her", "They have an argument"], answer: "They get on without her" },
        { question: "What did Daniel understand?", options: ["Every word", "Only the criticisms", "Very little"], answer: "Very little" },
        { question: "What had the grandmother noticed?", options: ["The narrator was not translating honestly", "Daniel spoke her language", "Daniel disliked cheese"], answer: "The narrator was not translating honestly" }
      ]
    },
    {
      level: "C1",
      title: "The Unfinished Game",
      text: "Every Thursday for twenty-six years, Henrik and Aurelio played chess at the same table of the same café, and for twenty-six years they disagreed about absolutely everything else. Henrik, a retired judge, believed that rules were what separated people from weather. Aurelio, who had been arrested twice as a young printer for ignoring some of them, held that a rule was merely an opinion with a uniform.\n\nWhen Aurelio moved into a care home on the other side of the country, neither man proposed anything as sentimental as keeping in touch. Henrik simply sent a postcard bearing a single move. A week later another arrived in reply, accompanied by an unflattering remark about his bishop.\n\nThe game crawled on through two winters. Somewhere in the second, Aurelio's handwriting began to wander. Then he moved a rook diagonally. Henrik, who had once halted a match over a sleeve brushing against a pawn, studied the card for most of an afternoon. He could point out the error, which would be correct. He could ignore it, which would be a lie of the kind he had spent his career condemning. In the end he wrote back: \"An unorthodox move. I shall need to think about my answer.\"\n\nThe illegal moves multiplied. Knights travelled in straight lines; a captured queen quietly returned to the board. Henrik answered each one gravely, adjusting his own pieces to a game whose laws now changed from week to week, and discovered, to his considerable annoyance, that he was rather good at it.\n\nThe last card contained no move at all, only the words, \"Your turn, whoever you are.\" Henrik kept it on his desk for three days. Then he took the train, carrying the board, and set it up beside a man who regarded him with polite suspicion. \"Do you play?\" Henrik asked. \"I'm not sure,\" said Aurelio. \"What are the rules?\" Henrik considered the question for a long moment. \"Whatever you like,\" he said, and pushed the pieces across.",
      questions: [
        { question: "How would you describe the two men's friendship?", options: ["Loyal despite constant disagreement", "Formal and distant", "Peaceful and like-minded"], answer: "Loyal despite constant disagreement" },
        { question: "How did they continue the game?", options: ["Through a nurse", "By postcard", "By telephone"], answer: "By postcard" },
        { question: "Why was the diagonal rook a dilemma for Henrik?", options: ["He had never learnt that rule", "It meant he would lose", "Both correcting and ignoring it troubled him"], answer: "Both correcting and ignoring it troubled him" },
        { question: "What did Henrik discover about himself?", options: ["He could adapt remarkably well", "He had forgotten how to play", "He disliked postcards"], answer: "He could adapt remarkably well" },
        { question: "What does his final answer show?", options: ["He wants to win at last", "He puts his friend above the rules", "He no longer cares about chess"], answer: "He puts his friend above the rules" }
      ]
    }
  ],

  dictation: [
    { level: "A1", sentence: "I like tea with milk.", fr: "J'aime le thé avec du lait." },
    { level: "A1", sentence: "The school is near my house.", fr: "L'école est près de chez moi." },
    { level: "A1", sentence: "We go to the park every Sunday.", fr: "Nous allons au parc chaque dimanche." },
    { level: "A2", sentence: "She bought a new dress for the party.", fr: "Elle a acheté une nouvelle robe pour la fête." },
    { level: "A2", sentence: "The bus usually arrives at half past eight.", fr: "Le bus arrive généralement à huit heures et demie." },
    { level: "B1", sentence: "He has been working here since January.", fr: "Il travaille ici depuis janvier." },
    { level: "B1", sentence: "If I had known about the meeting, I would have come.", fr: "Si j'avais su pour la réunion, je serais venu." },
    { level: "B2", sentence: "The committee will publish its findings next month.", fr: "Le comité publiera ses conclusions le mois prochain." },
    { level: "B2", sentence: "Despite the criticism, the project remained feasible.", fr: "Malgré les critiques, le projet restait réalisable." },
    { level: "C1", sentence: "The evidence substantiates the claim that the policy was counterproductive.", fr: "Les preuves étayent l'affirmation selon laquelle la politique était contre-productive." },
    { level: "C1", sentence: "Rarely has a scientific discovery galvanised public opinion so swiftly.", fr: "Rarement une découverte scientifique a galvanisé l'opinion publique si rapidement." },
    { level: "A1", sentence: "My brother is ten years old.", fr: "Mon frère a dix ans." },
    { level: "A1", sentence: "There is a big park near my house.", fr: "Il y a un grand parc près de chez moi." },
    { level: "A1", sentence: "She can play the piano very well.", fr: "Elle sait très bien jouer du piano." },
    { level: "A2", sentence: "We are going to visit Spain next summer.", fr: "Nous allons visiter l'Espagne l'été prochain." },
    { level: "A2", sentence: "You should take an umbrella; it might rain.", fr: "Tu devrais prendre un parapluie ; il pourrait pleuvoir." },
    { level: "A2", sentence: "This restaurant is cheaper than the one near the station.", fr: "Ce restaurant est moins cher que celui près de la gare." },
    { level: "B1", sentence: "If I were you, I would apologise immediately.", fr: "À ta place, je m'excuserais immédiatement." },
    { level: "B1", sentence: "The report which she wrote last month was excellent.", fr: "Le rapport qu'elle a rédigé le mois dernier était excellent." },
    { level: "B1", sentence: "He has been working on this project since March.", fr: "Il travaille sur ce projet depuis mars." },
    { level: "B2", sentence: "The results, which were published last Tuesday, contradict the government's official statement.", fr: "Les résultats, publiés mardi dernier, contredisent la déclaration officielle du gouvernement." },
    { level: "B2", sentence: "She must have forgotten about the meeting, since she didn't even reply to the invitation.", fr: "Elle a dû oublier la réunion, puisqu'elle n'a même pas répondu à l'invitation." },
    { level: "B2", sentence: "If the negotiations had continued, both parties would have reached an agreement.", fr: "Si les négociations avaient continué, les deux parties seraient parvenues à un accord." },
    { level: "C1", sentence: "Rarely has a technological innovation transformed daily life as profoundly as the smartphone has.", fr: "Rarement une innovation technologique a-t-elle transformé la vie quotidienne aussi profondément que le smartphone." },
    { level: "C1", sentence: "The report highlights that, despite considerable investment, the policy's long-term impact remains negligible.", fr: "Le rapport souligne que, malgré des investissements considérables, l'impact à long terme de la politique reste négligeable." },
    { level: "C1", sentence: "What the committee failed to acknowledge was the extent to which public trust had eroded.", fr: "Ce que le comité n'a pas reconnu, c'est à quel point la confiance du public s'était érodée." }
  ]
};
