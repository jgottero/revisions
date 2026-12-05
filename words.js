/* =====================================================================
   VOCABULARY — this file holds every word. The code lives in
   index.html and rarely changes; this one grows all year.

   Add a word to an existing list:
     { fr: "Mot français", en: ["english word"] },

   Add a whole new list: copy one of the blocks below and change
   Add a whole new list: copy one of the blocks below and change its
   id, title and words. It shows up in the menu on its own.

   Optional keys on a word:
     en:    every accepted answer. The first one is the model
            pronunciation; the others count as synonyms.
     heard: extra spellings the voice recogniser tends to return
            for that word ("high" for hi). Speaking mode only.
     avoid: answers that must never be offered as a wrong choice
            here, because they would in fact be correct too.
            Applies to both quiz directions.
     traps: the mistakes a pupil makes on that word ("She doesn't
            has"). The French → English quiz offers one or two of
            them among its wrong choices, so that the choice is
            between the right form and the wrong one, not only
            between two words.
     answer: the figure a number is worth, for the list that is
            answered by writing one.

   Optional keys on a list:
     grade: who it is for. A list says nothing and it is the
            sixième's; "ce2" puts it among the younger one's
            exercises instead.
     ask:   the modes its questions are asked in, one drawn at
            random for each. A list says nothing and the pupil
            chooses in the menu, as they always have.
     forms: every word gives its answers in the same forms and
            the same order — "first", then "1st". A question draws
            one of them at random, and its wrong choices come in that
            same form, so the look of an answer never gives it away.
     noun:  what its items are called, when the subject's own word
            would be wrong — a CE2 works on calculs, but a list of
            English numbers is made of mots.
     clock: its words are times ("14 h" = "2 pm"). clock.js works
            out the wrong choices, the explanation and the
            sentences; see the "time" list below.
   ===================================================================== */
const VOCABULARY = {
  version: 1,
  lessons: [
    {
      id: "greetings",
      title: "Greetings",
      subtitle: "Saluer et remercier",
      words: [
        { fr: "Bonjour (le matin)", en: ["good morning"], heard: ["goodmorning"], avoid: ["hi", "hello", "hey"] },
        { fr: "Bonjour (l'après-midi)", en: ["good afternoon"], avoid: ["hi", "hello", "hey"] },
        { fr: "Bonsoir", en: ["good evening"] },
        { fr: "Bonne nuit", en: ["good night"], heard: ["goodnight"] },
        { fr: "Au revoir", en: ["goodbye", "bye"], heard: ["good bye", "by", "buy", "bye bye"] },
        { fr: "Salut", en: ["hi", "hello", "hey"], heard: ["high", "hallo", "hay"] },
        { fr: "S'il vous plaît", en: ["please"], heard: ["pleas", "plies"] },
        { fr: "Merci", en: ["thank you", "thanks"], heard: ["thankyou", "thank"] },
        { fr: "Bonne journée", en: ["have a nice day"], heard: ["have nice day"] },
        { fr: "Prenez soin de vous", en: ["take care"], heard: ["takecare"] },
        { fr: "À demain", en: ["see you tomorrow"], heard: ["c u tomorrow", "see u tomorrow"] },
        { fr: "À plus tard", en: ["see you later"], heard: ["c u later", "see u later"] }
      ]
    },
    {
      id: "classroom",
      title: "Classroom instructions",
      subtitle: "Les consignes du professeur",
      words: [
        { fr: "Écoutez-moi", en: ["listen to me"] },
        { fr: "Lisez", en: ["read"], heard: ["red", "reed"] },
        { fr: "Levez la main", en: ["raise your hand"], heard: ["raise you're hand", "raise hand"] },
        { fr: "Levez-vous", en: ["stand up"], heard: ["standup"] },
        { fr: "Fermez", en: ["close"], heard: ["clothes", "cloze"] },
        { fr: "Écrivez", en: ["write"], heard: ["right", "rite"] },
        { fr: "Ouvrez", en: ["open"], heard: ["opened"] },
        { fr: "Asseyez-vous", en: ["sit down"], heard: ["sitdown", "sat down"] },
        { fr: "Prenez votre crayon", en: ["take your pencil"], heard: ["take you're pencil"] },
        { fr: "Taisez-vous", en: ["be quiet"], heard: ["be quite", "bequiet"] }
      ]
    },
    {
      id: "school-supplies",
      title: "School supplies",
      subtitle: "Les fournitures scolaires — singulier et pluriel",
      words: [
        { fr: "Un sac à dos", en: ["a backpack"] },
        { fr: "Des sacs à dos", en: ["backpacks"] },
        { fr: "Une trousse", en: ["a pencil pouch"] },
        { fr: "Des trousses", en: ["pencil pouches"] },
        { fr: "Un bâton de colle", en: ["a glue stick"] },
        { fr: "Des bâtons de colle", en: ["glue sticks"] },
        { fr: "Un marqueur", en: ["a marker"] },
        { fr: "Des marqueurs", en: ["markers"] },
        { fr: "Un cahier", en: ["a notebook"] },
        { fr: "Des cahiers", en: ["notebooks"] },
        { fr: "Un surligneur", en: ["a highlighter"] },
        { fr: "Des surligneurs", en: ["highlighters"] },
        { fr: "Un crayon de couleur", en: ["a coloured pencil", "a colored pencil"] },
        { fr: "Des crayons de couleur", en: ["coloured pencils", "colored pencils"] },
        // Scissors has no singular form: count pairs instead.
        { fr: "Une paire de ciseaux", en: ["a pair of scissors"] },
        { fr: "Des paires de ciseaux", en: ["pairs of scissors"] },
        { fr: "Un écouteur", en: ["an earbud"] },
        { fr: "Des écouteurs", en: ["earbuds"] }
      ]
    },
    {
      id: "rules",
      title: "School rules",
      subtitle: "Ce qui est interdit",
      words: [
        { fr: "Ne cours pas !", en: ["don't run"] },
        { fr: "Ne mange pas en dehors de la cantine !", en: ["don't eat outside the cafeteria"] },
        { fr: "Ne bois pas !", en: ["don't drink"] },
        { fr: "Ne joue pas avec tes stylos !", en: ["don't play with your pens"], heard: ["don't play with you're pens"] },
        { fr: "Ne dessine pas sur ton bureau !", en: ["don't draw on your desk"], heard: ["don't draw on you're desk"] },
        { fr: "Ne te bats pas avec tes camarades !", en: ["don't fight with your classmates"], heard: ["don't fight with you're classmates", "don't fight with your class mates"] },
        { fr: "Ne mâche pas de chewing-gum !", en: ["don't chew gum"], heard: ["don't chewing gum", "don't shoe gum"] },
        { fr: "Ne sois pas en retard !", en: ["don't be late"] },
        { fr: "N'utilise pas ton téléphone !", en: ["don't use your smartphone"], heard: ["don't use you're smartphone", "don't use your smart phone"] },
        { fr: "Ne jette pas de détritus !", en: ["don't litter"], heard: ["don't liter", "don't little"] }
      ]
    },
    {
      id: "feelings",
      title: "Feelings",
      subtitle: "Dire comment on se sent",
      words: [
        { fr: "Effrayé", en: ["afraid", "scared"], heard: ["a fraid", "scarred"] },
        { fr: "Énervé", en: ["angry"], avoid: ["furious"] },
        { fr: "Furieux", en: ["furious"], avoid: ["angry"] },
        { fr: "Ennuyé", en: ["bored"], heard: ["board", "bord"] },
        { fr: "Triste", en: ["sad"], heard: ["said", "sat"] },
        { fr: "Enthousiaste", en: ["excited"], heard: ["exited"] },
        { fr: "Jaloux", en: ["jealous"], avoid: ["envious"] },
        { fr: "Envieux", en: ["envious"], avoid: ["jealous"] },
        { fr: "Malpoli", en: ["rude"], heard: ["rood"] },
        { fr: "Malade", en: ["sick"], heard: ["six", "sik"] },
        { fr: "Fatigué", en: ["tired"], heard: ["tyred", "tire"] }
      ]
    },
    {
      id: "be",
      title: "To be",
      subtitle: "Verbe être",
      words: [
        { fr: "Je suis", en: ["I am"] },
        { fr: "Tu es", en: ["You are"] },
        { fr: "Il est (garçon ou animal)", en: ["He is"] },
        { fr: "Elle est (fille ou animal)", en: ["She is"] },
        { fr: "C'est (chose ou animal)", en: ["It is"] },
        { fr: "Nous sommes", en: ["We are"] },
        { fr: "Vous êtes", en: ["You are"] },
        { fr: "Ils/Elles sont", en: ["They are"] }
      ]
    },
    {
      /* The notebook's table: affirmative, negative, interrogative.
         Every person says "have", except the third person singular,
         which says "has" — and in the negative and the question the
         s moves onto the auxiliary: doesn't have, Does she have?
         `traps` are the mistakes that rule invites, offered as wrong
         choices: "She doesn't has", "Does she has?", "I has". */
      id: "have",
      title: "To have",
      subtitle: "Verbe avoir : affirmative, négative, interrogative",
      words: [
        { fr: "J'ai", en: ["I have"], traps: ["I has"] },
        { fr: "Je n'ai pas", en: ["I don't have"], traps: ["I doesn't have", "I don't has"] },
        { fr: "Est-ce que j'ai ?", en: ["Do I have?"], traps: ["Does I have?", "Do I has?"] },

        { fr: "Tu as", en: ["You have"], traps: ["You has"] },
        { fr: "Tu n'as pas", en: ["You don't have"], traps: ["You doesn't have", "You don't has"] },
        { fr: "Est-ce que tu as ?", en: ["Do you have?"], traps: ["Does you have?", "Do you has?"] },

        { fr: "Il a (garçon ou animal)", en: ["He has"], traps: ["He have"] },
        { fr: "Il n'a pas (garçon ou animal)", en: ["He doesn't have"], traps: ["He doesn't has", "He don't have"] },
        { fr: "Est-ce qu'il a ? (garçon ou animal)", en: ["Does he have?"], traps: ["Does he has?", "Do he have?"] },

        { fr: "Elle a (fille ou animal)", en: ["She has"], traps: ["She have"] },
        { fr: "Elle n'a pas (fille ou animal)", en: ["She doesn't have"], traps: ["She doesn't has", "She don't have"] },
        { fr: "Est-ce qu'elle a ? (fille ou animal)", en: ["Does she have?"], traps: ["Does she has?", "Do she have?"] },

        { fr: "Il/Elle a (chose ou animal)", en: ["It has"], traps: ["It have"] },
        { fr: "Il/Elle n'a pas (chose ou animal)", en: ["It doesn't have"], traps: ["It doesn't has", "It don't have"] },
        { fr: "Est-ce qu'il/elle a ? (chose ou animal)", en: ["Does it have?"], traps: ["Does it has?", "Do it have?"] },

        { fr: "Nous avons", en: ["We have"], traps: ["We has"] },
        { fr: "Nous n'avons pas", en: ["We don't have"], traps: ["We doesn't have", "We don't has"] },
        { fr: "Est-ce que nous avons ?", en: ["Do we have?"], traps: ["Does we have?", "Do we has?"] },

        { fr: "Vous avez", en: ["You have"], traps: ["You has"] },
        { fr: "Vous n'avez pas", en: ["You don't have"], traps: ["You doesn't have", "You don't has"] },
        { fr: "Est-ce que vous avez ?", en: ["Do you have?"], traps: ["Does you have?", "Do you has?"] },

        { fr: "Ils/Elles ont", en: ["They have"], traps: ["They has"] },
        { fr: "Ils/Elles n'ont pas", en: ["They don't have"], traps: ["They doesn't have", "They don't has"] },
        { fr: "Est-ce qu'ils/elles ont ?", en: ["Do they have?"], traps: ["Does they have?", "Do they has?"] }
      ]
    },
    {
      id: "days",
      title: "The days",
      subtitle: "Les jours de la semaine",
      words: [
        { fr: "Lundi", en: ["Monday"], heard: ["munday", "mundy"] },
        { fr: "Mardi", en: ["Tuesday"], heard: ["tuesdays", "chewsday", "tiuesday"] },
        { fr: "Mercredi", en: ["Wednesday"], heard: ["wensday", "wendsday", "wednsday"] },
        { fr: "Jeudi", en: ["Thursday"], heard: ["thirsday", "thursdays", "thersday"] },
        { fr: "Vendredi", en: ["Friday"], heard: ["fry day", "fridays"] },
        { fr: "Samedi", en: ["Saturday"], heard: ["saturdays", "satur day", "saterday"] },
        { fr: "Dimanche", en: ["Sunday"], heard: ["sundae", "sundays", "sun day"] }
      ]
    },
    {
      id: "colours",
      title: "The colours",
      subtitle: "Les couleurs",
      words: [
        { fr: "Rouge", en: ["red"], heard: ["read", "rad"] },
        { fr: "Jaune", en: ["yellow"], heard: ["yello", "jello"] },
        { fr: "Vert", en: ["green"], heard: ["grin", "greene"] },
        { fr: "Bleu", en: ["blue"], heard: ["blew", "bloo"] },
        { fr: "Rose", en: ["pink"], heard: ["pinc", "ping"] },
        { fr: "Violet", en: ["purple"], heard: ["purpel", "people", "perple"] }
      ]
    },
    {
      id: "seasons",
      title: "The seasons and months",
      subtitle: "Les saisons et les mois",
      words: [
        /* Grouped by season, as the notebook has them. The months keep
           their capital letter and the seasons do not: that is the rule
           written in the margin of the lesson. */
        { fr: "L'hiver", en: ["winter"], heard: ["winther", "winner"] },
        { fr: "Décembre", en: ["December"], heard: ["desember", "dicember"] },
        { fr: "Janvier", en: ["January"], heard: ["janury", "janiary", "januray"] },
        { fr: "Février", en: ["February"], heard: ["febuary", "febury", "febyuary"] },

        { fr: "Le printemps", en: ["spring"], heard: ["sprint", "springs"] },
        { fr: "Mars", en: ["March"], heard: ["marsh", "mark"] },
        { fr: "Avril", en: ["April"], heard: ["apryl", "a pril"] },
        { fr: "Mai", en: ["May"], heard: ["mae"] },

        { fr: "L'été", en: ["summer"], heard: ["sumer", "some more"] },
        { fr: "Juin", en: ["June"], heard: ["joon", "jun"] },
        { fr: "Juillet", en: ["July"], heard: ["julie", "jully"] },
        { fr: "Août", en: ["August"], heard: ["augest", "agust", "a gust"] },

        { fr: "L'automne", en: ["autumn", "fall"], heard: ["autum", "otum", "ortum"] },
        { fr: "Septembre", en: ["September"], heard: ["septemba", "sep tember"] },
        { fr: "Octobre", en: ["October"], heard: ["octoba", "oc tober"] },
        { fr: "Novembre", en: ["November"], heard: ["novemba", "no vember"] }
      ]
    },
    {
      id: "numbers",
      title: "The numbers",
      subtitle: "Les nombres de 1 à 100",
      words: [
        /* Written as figures, because that is what a number is to a
           child before it is a word. The way one says it out loud is
           what the list teaches. */
        { fr: "1", en: ["one"], heard: ["1", "won"] },
        { fr: "2", en: ["two"], heard: ["2", "too", "to"] },
        { fr: "3", en: ["three"], heard: ["3", "tree"] },
        { fr: "4", en: ["four"], heard: ["4", "for", "fore"] },
        { fr: "5", en: ["five"], heard: ["5", "fife"] },
        { fr: "6", en: ["six"], heard: ["6", "sicks"] },
        { fr: "7", en: ["seven"], heard: ["7", "sevin"] },
        { fr: "8", en: ["eight"], heard: ["8", "ate"] },
        { fr: "9", en: ["nine"], heard: ["9", "nein"] },
        { fr: "10", en: ["ten"], heard: ["10", "tenn"] },
        { fr: "11", en: ["eleven"], heard: ["11", "elevin"] },
        { fr: "12", en: ["twelve"], heard: ["12", "twelf"] },
        { fr: "13", en: ["thirteen"], heard: ["13", "thurteen"] },
        { fr: "14", en: ["fourteen"], heard: ["14", "forteen"] },
        { fr: "15", en: ["fifteen"], heard: ["15", "fifeteen"] },
        { fr: "16", en: ["sixteen"], heard: ["16", "sixten"] },
        { fr: "17", en: ["seventeen"], heard: ["17", "seventen"] },
        { fr: "18", en: ["eighteen"], heard: ["18", "ateteen"] },
        { fr: "19", en: ["nineteen"], heard: ["19", "ninteen"] },
        { fr: "20", en: ["twenty"], heard: ["20", "twenny"] },

        // And then ten at a time, to a hundred.
        { fr: "30", en: ["thirty"], heard: ["30", "thurty"] },
        { fr: "40", en: ["forty"], heard: ["40", "fourty"] },
        { fr: "50", en: ["fifty"], heard: ["50", "fivety"] },
        { fr: "60", en: ["sixty"], heard: ["60", "sixtee"] },
        { fr: "70", en: ["seventy"], heard: ["70", "seventee"] },
        { fr: "80", en: ["eighty"], heard: ["80", "ateee"] },
        { fr: "90", en: ["ninety"], heard: ["90", "ninty"] },
        { fr: "100", en: ["one hundred", "a hundred"], heard: ["100", "hundred"] }
      ]
    },
    {
      /* Each rank is written two ways, and both are right: in letters
         and in figures. The letters come first, since they are what a
         dictation reads out and what has to be spelt; `forms` keeps the
         wrong choices of a question in the form of the right one. */
      id: "ordinals",
      title: "Ordinal numbers",
      subtitle: "1st, 2nd, 3rd… : premier, deuxième, troisième",
      forms: true,
      words: [
        { fr: "premier",         en: ["first", "1st"],   heard: ["fist"] },
        { fr: "deuxième",        en: ["second", "2nd"] },
        { fr: "troisième",       en: ["third", "3rd"] },
        { fr: "quatrième",       en: ["fourth", "4th"],  heard: ["forth"] },
        { fr: "cinquième",       en: ["fifth", "5th"],   heard: ["fifths"] },
        { fr: "sixième",         en: ["sixth", "6th"],   heard: ["sixths"] },
        { fr: "septième",        en: ["seventh", "7th"] },
        { fr: "huitième",        en: ["eighth", "8th"],  heard: ["eights"] },
        { fr: "neuvième",        en: ["ninth", "9th"] },
        { fr: "dixième",         en: ["tenth", "10th"] },
        { fr: "onzième",         en: ["eleventh", "11th"] },
        { fr: "douzième",        en: ["twelfth", "12th"] },

        // Then the tens, and what comes just after them.
        { fr: "vingtième",       en: ["twentieth", "20th"] },
        { fr: "vingt et unième", en: ["twenty-first", "21st"] },
        { fr: "vingt-deuxième",  en: ["twenty-second", "22nd"] },
        { fr: "vingt-troisième", en: ["twenty-third", "23rd"] },
        { fr: "trentième",       en: ["thirtieth", "30th"] },
        { fr: "trente et unième", en: ["thirty-first", "31st"] }
      ]
    },
    {
      id: "weather",
      title: "The weather",
      subtitle: "La météo",
      words: [
        { fr: "Ensoleillé", en: ["sunny"] },
        { fr: "Nuageux", en: ["cloudy"] },
        { fr: "Pluvieux", en: ["rainy"] },
        { fr: "Brumeux", en: ["foggy"] },
        { fr: "Neigeux", en: ["snowy"] },
        { fr: "Venteux", en: ["windy"] },
        { fr: "Orageux", en: ["stormy"] },
        { fr: "Froid", en: ["cold"] },
        { fr: "Chaud (doux, bon)", en: ["warm"], avoid: ["hot"] },
        { fr: "Chaud (très chaud)", en: ["hot"], avoid: ["warm"] }
      ]
    },
    {
      id: "in-the-classroom",
      title: "In the classroom",
      subtitle: "Dans la classe",
      words: [
        { fr: "Horloge", en: ["clock"] },
        { fr: "Porte", en: ["door"] },
        { fr: "Carte (géographique)", en: ["map"] },
        { fr: "Drapeau", en: ["flag"] },
        { fr: "Cahier de texte", en: ["homework diary"] },
        { fr: "Chaise", en: ["chair"] },
        { fr: "Etagère", en: ["shelf"] },
        { fr: "Poubelle", en: ["bin"] },
        { fr: "Ordinateur (PC)", en: ["computer"] },
        { fr: "Ordinateur portable", en: ["laptop"] },
        { fr: "Tableau blanc", en: ["whiteboard"] }
      ]
    },
    {
      id: "school-subjects",
      title: "School subjects",
      subtitle: "Matières scolaires",
      words: [
        { fr: "Math", en: ["maths", "math", "mathematics"] },
        { fr: "Littérature", en: ["literature"] },
        { fr: "Science", en: ["science", "sciences"] },
        { fr: "Anglais", en: ["English"] },
        { fr: "Géographie", en: ["geography"] },
        { fr: "Informatique", en: ["multimedia"] },
        { fr: "EPS", en: ["physical education"] },
        { fr: "Chorale", en: ["choir"] }
      ]
    },
    {
      id: "more-school-subjects",
      title: "More school subjects",
      subtitle: "Encore des matières scolaires",
      words: [
        { fr: "Histoire", en: ["history"], heard: ["histry", "his story"] },
        { fr: "Arts plastiques", en: ["art"], heard: ["arts", "heart"] },
        { fr: "Musique", en: ["music"], heard: ["musik", "musics"] },
        // Each of the three is a science, but "science" is not their translation.
        { fr: "Chimie", en: ["chemistry"], heard: ["chemestry", "kemistry"], avoid: ["science", "sciences"] },
        { fr: "SVT", en: ["biology"], heard: ["biologie", "bio logy"], avoid: ["science", "sciences"] },
        { fr: "Physique", en: ["physics"], heard: ["physic", "fizzics"], avoid: ["science", "sciences"] },
        { fr: "Français", en: ["French"], heard: ["france", "frensh"] }
      ]
    },
    {
      /* The time as the notebook writes it: in figures, with am or pm,
         and no "half past". The French side is the 24-hour clock, the
         way a timetable says it in France — so the whole difficulty is
         knowing when it is am and when it is pm.

         Each question is asked one of three ways, drawn at random:
           mcq       "14 h", pick "2 pm" out of four, the wrong ones
                     being the usual mistakes (2 am, 4 pm, 9:13 for 9:30)
           clock     the time is heard, and typed: 9:30 am
           sentence  "Nous avons histoire à 9 h 30", pick the English
                     sentence out of four
         The French and the English must say the same time: the
         explanation shown after a mistake is worked out from the French.

         `sentences` are what the timetable sentences are made of. One
         is drawn for each question; `from` and `to` keep one to the
         hours it makes sense at (24-hour clock, both included). */
      id: "time",
      title: "What time is it?",
      subtitle: "L'heure en anglais : am et pm",
      clock: true,
      ask: ["mcq", "clock", "sentence"],
      noun: { one: "horaire", many: "horaires" },
      sentences: [
        { fr: "Nous avons histoire",       en: "We have history" },
        { fr: "Nous avons physique",       en: "We have physics" },
        { fr: "Nous avons chimie",         en: "We have chemistry" },
        { fr: "Nous avons SVT",            en: "We have biology" },
        { fr: "Nous avons français",       en: "We have French" },
        { fr: "Nous avons anglais",        en: "We have English" },
        { fr: "Nous avons maths",          en: "We have math" },
        { fr: "Nous avons musique",        en: "We have music" },
        { fr: "Nous avons arts plastiques", en: "We have art" },
        { fr: "Nous avons géographie",     en: "We have geography" },
        { fr: "Nous avons EPS",            en: "We have physical education" },
        { fr: "Nous déjeunons",            en: "We have lunch", from: 11, to: 13 }
      ],
      words: [
        // The six of the notebook first.
        { fr: "8 h 30",  en: ["8:30 am"] },
        { fr: "9 h 30",  en: ["9:30 am"] },
        { fr: "11 h 40", en: ["11:40 am"] },
        { fr: "13 h",    en: ["1 pm"] },
        { fr: "14 h",    en: ["2 pm"] },
        { fr: "15 h 10", en: ["3:10 pm"] },

        // And the rest of a school day, from eight to five.
        { fr: "8 h",     en: ["8 am"] },
        { fr: "10 h 15", en: ["10:15 am"] },
        { fr: "11 h",    en: ["11 am"] },
        { fr: "12 h 30", en: ["12:30 pm"] },
        { fr: "13 h 15", en: ["1:15 pm"] },
        { fr: "14 h 50", en: ["2:50 pm"] },
        { fr: "16 h",    en: ["4 pm"] },
        { fr: "16 h 30", en: ["4:30 pm"] },
        { fr: "17 h",    en: ["5 pm"] }
      ]
    },
    {
      id: "family",
      title: "Family members",
      subtitle: "Les membres de la famille",
      words: [
        { fr: "Père", en: ["father"], heard: ["farther", "fathers"] },
        { fr: "Mère", en: ["mother"], heard: ["mothers", "mudder"] },
        { fr: "Fils", en: ["son"], heard: ["sun", "sons"] },
        { fr: "Fille", en: ["daughter"], heard: ["dotter", "doughter", "daughters"] },
        { fr: "Oncle", en: ["uncle"], heard: ["ankle", "uncles"] },
        { fr: "Cousin / cousine", en: ["cousin"], heard: ["cousins", "cozen"] },
        // One word in English, with no hyphen: "grand mother" is heard, not written.
        { fr: "Grand-mère", en: ["grandmother"], heard: ["grand mother", "grandmothers"] },
        { fr: "Grand-père", en: ["grandfather"], heard: ["grand father", "grandfathers"] },
        // An irregular plural: "childs" and "childrens" are the mistakes to catch.
        { fr: "Enfants", en: ["children"], heard: ["childrens", "chilldren"], traps: ["childs", "childrens"] },
        // Here the new husband of one's mother, as the notebook has it (it can also mean father-in-law).
        { fr: "Beau-père", en: ["stepfather"], heard: ["step father", "stepfathers"] },
        { fr: "Tante", en: ["aunt"], heard: ["aunts", "ant"] },
        { fr: "Enfant unique", en: ["only child"], heard: ["only chiled"] },
        { fr: "Époux (le mari)", en: ["husband"], heard: ["husbands", "has band"] },
        { fr: "Épouse (la femme)", en: ["wife"], heard: ["wives", "wifes"] }
      ]
    },
    {
      /* The notebook's table, then the rule put to work: in English the
         possessive agrees with the one who owns, never with the thing
         owned. Marie's son is "her son", Paul's daughter "his daughter".
         The phrases offer the other owner as a trap, so the choice is
         between his and her, not only between two nouns. */
      id: "possessives",
      title: "Possessive determiners",
      subtitle: "Les déterminants possessifs : on accorde avec celui qui possède",
      words: [
        { fr: "Mon, ma, mes", en: ["my"], heard: ["mai"] },
        { fr: "Ton, ta, tes", en: ["your"], heard: ["you're", "yore"] },
        { fr: "Son, sa, ses (à un garçon)", en: ["his"], heard: ["hiss"] },
        { fr: "Son, sa, ses (à une fille)", en: ["her"], heard: ["hur"] },
        { fr: "Son, sa, ses (à une chose ou un animal)", en: ["its"], heard: ["it's"] },
        { fr: "Notre, nos", en: ["our"], heard: ["hour"] },
        { fr: "Votre, vos", en: ["your"], heard: ["you're", "yore"] },
        { fr: "Leur, leurs", en: ["their"], heard: ["there", "they're"] },

        { fr: "Son fils (le fils de Marie)", en: ["her son"], heard: ["her sun"], traps: ["his son"] },
        { fr: "Sa fille (la fille de Paul)", en: ["his daughter"], traps: ["her daughter"] },
        { fr: "Sa tante (la tante de Hugo)", en: ["his aunt"], traps: ["her aunt"] },
        { fr: "Son oncle (l'oncle de Léa)", en: ["her uncle"], traps: ["his uncle"] },
        { fr: "Ses couleurs (les couleurs du drapeau)", en: ["its colours", "its colors"], traps: ["it's colours", "his colours", "her colours"] },
        { fr: "Leurs enfants", en: ["their children"], traps: ["theirs children", "their childs"] },
        { fr: "Notre grand-mère", en: ["our grandmother"], traps: ["ours grandmother"] },
        { fr: "Vos cousins", en: ["your cousins"], traps: ["yours cousins", "you cousins"] }
      ]
    },
    {
      /* The notebook's words to describe someone, then a few phrases
         that use them. Two mistakes to catch there: the adjective goes
         before the noun ("long hair", not "hair long"), and hair takes
         no s ("long hairs" is a few strands, not a head of hair). */
      id: "physical",
      title: "Physical description",
      subtitle: "Décrire quelqu'un : les cheveux, les yeux, l'âge",
      words: [
        { fr: "Cheveux", en: ["hair"], heard: ["hare", "hear"] },
        { fr: "Yeux", en: ["eyes"], heard: ["eye", "ice"] },
        // Blond and blonde sound the same: the dictation takes both.
        { fr: "Blond", en: ["blond", "blonde"], heard: ["bland"] },
        // "Brun" for hair is dark, as the notebook has it.
        { fr: "Brun", en: ["dark"], heard: ["dock", "duck"] },
        { fr: "Court", en: ["short"], heard: ["shorts", "shot"] },
        { fr: "Long", en: ["long"], heard: ["lung", "along"] },
        { fr: "Raide", en: ["straight"], heard: ["strait", "straights"] },
        { fr: "Bouclé", en: ["curly"], heard: ["curley", "curli"] },
        { fr: "Jeune", en: ["young"], heard: ["yang", "jung"] },
        { fr: "Âgé", en: ["old"], heard: ["hold", "olde"] },
        { fr: "Chauve", en: ["bald"], heard: ["bold", "balled", "bawled"] },
        { fr: "Lunettes", en: ["glasses"], heard: ["glass", "classes"] },
        { fr: "Lunettes de soleil", en: ["sunglasses"], heard: ["sun glasses", "sunglass"] },

        // All four words long, so that a phrase is offered among phrases.
        { fr: "Elle a les cheveux longs", en: ["she has long hair"], traps: ["she has hair long", "she has long hairs"] },
        { fr: "Il a les cheveux bouclés", en: ["he has curly hair"], traps: ["he has hair curly", "he has curly hairs"] },
        { fr: "Mon père porte des lunettes", en: ["my father wears glasses"], traps: ["my father wear glasses", "my father wears glass"] },
        { fr: "Son oncle est chauve (l'oncle de Léa)", en: ["her uncle is bald"], traps: ["his uncle is bald"] },
        { fr: "Ma grand-mère est âgée", en: ["my grandmother is old"] }
      ]
    },
    {
      /* ---- The younger one's English ----
         The CE2 learns the same numbers as their brother, but only to
         fifteen and only two ways: hear one and write the figure, or
         read the French and pick the English out of four. Nothing to
         spell, nothing to pronounce — the reading and the writing are
         hard enough at that age without them. */
      id: "numbers_ce2",
      grade: "ce2",
      title: "Les nombres en anglais",
      subtitle: "De un à quinze",
      ask: ["count", "mcq"],
      noun: { one: "mot", many: "mots" },
      words: [
        { fr: "un",        en: ["one"],        answer: 1 },
        { fr: "deux",      en: ["two"],        answer: 2 },
        { fr: "trois",     en: ["three"],      answer: 3 },
        { fr: "quatre",    en: ["four"],       answer: 4 },
        { fr: "cinq",      en: ["five"],       answer: 5 },
        { fr: "six",       en: ["six"],        answer: 6 },
        { fr: "sept",      en: ["seven"],      answer: 7 },
        { fr: "huit",      en: ["eight"],      answer: 8 },
        { fr: "neuf",      en: ["nine"],       answer: 9 },
        { fr: "dix",       en: ["ten"],        answer: 10 },
        { fr: "onze",      en: ["eleven"],     answer: 11 },
        { fr: "douze",     en: ["twelve"],     answer: 12 },
        { fr: "treize",    en: ["thirteen"],   answer: 13 },
        { fr: "quatorze",  en: ["fourteen"],   answer: 14 },
        { fr: "quinze",    en: ["fifteen"],    answer: 15 }
      ]
    },
    {
      id: "breakfast_ce2",
      grade: "ce2",
      title: "Le petit déjeuner en anglais",
      subtitle: "Ce qu'on mange le matin",
      ask: ["mcq", "mcqfr"],
      noun: { one: "mot", many: "mots" },
      words: [
        { fr: "petit déjeuner", en: ["breakfast"] },
        { fr: "saucisse",       en: ["sausage"] },
        { fr: "œuf",            en: ["egg"] },
        { fr: "champignon",     en: ["mushroom"] },
        { fr: "haricot",        en: ["bean"] },
        { fr: "repas",          en: ["meal"] }
      ]
    },
    {
      id: "liberty_ce2",
      grade: "ce2",
      title: "La statue de la Liberté en anglais",
      subtitle: "Un cadeau, un symbole de liberté",
      ask: ["mcq", "mcqfr"],
      noun: { one: "mot", many: "mots" },
      words: [
        { fr: "un cadeau",   en: ["a gift"] },
        { fr: "population",  en: ["people"] },
        { fr: "un symbole",  en: ["an icon"] },
        { fr: "offrir",      en: ["to offer"] },
        { fr: "liberté",     en: ["freedom"] }
      ]
    }
  ]
};
