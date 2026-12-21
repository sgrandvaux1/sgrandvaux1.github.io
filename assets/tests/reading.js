/* Reading placement test. Original questions in the style of AQA 8652 Paper 3 and Edexcel 1FR1 Paper 3. */
var JOBS = ['A doctor', 'B teacher', 'C hairdresser', 'D engineer', 'E shop assistant'];
var PEOPLE = ['Karim', 'Léa', 'Manon'];
var PN = ['Positive', 'Negative', 'Positive and negative'];

window.TEST = {
  title: 'Reading',
  accents: false,
  sections: [
    {
      title: '1. Future jobs',
      tier: 'F',
      intro: 'What job does each person want to do? Choose the correct job for each person.',
      text: '<p><strong>Inès :</strong> Plus tard, je voudrais travailler dans un hôpital pour aider les malades.</p>' +
            '<p><strong>Hugo :</strong> J\'adore les enfants et je veux expliquer les maths aux élèves.</p>' +
            '<p><strong>Chloé :</strong> Mon rêve, c\'est de couper les cheveux dans mon propre salon.</p>',
      questions: [
        { id: 'r1', type: 'mc', q: 'Inès wants to be…', options: JOBS, answer: 0, marks: 1 },
        { id: 'r2', type: 'mc', q: 'Hugo wants to be…', options: JOBS, answer: 1, marks: 1 },
        { id: 'r3', type: 'mc', q: 'Chloé wants to be…', options: JOBS, answer: 2, marks: 1 }
      ]
    },
    {
      title: '2. Life at school',
      tier: 'F',
      intro: 'Read these forum posts. Who says each thing? Choose Karim, Léa or Manon.',
      text: '<p><strong>Karim :</strong> Mon collège est grand et moderne, mais la cantine est nulle. Les profs sont stricts.</p>' +
            '<p><strong>Léa :</strong> Je vais au collège en bus. Le soir, j\'ai trop de devoirs. C\'est fatigant !</p>' +
            '<p><strong>Manon :</strong> Ma matière préférée, c\'est le dessin. Le prof est drôle et on ne travaille pas trop.</p>',
      questions: [
        { id: 'r4', type: 'mc', q: 'Who does not like the canteen?', options: PEOPLE, answer: 0, marks: 1 },
        { id: 'r5', type: 'mc', q: 'Who has too much homework?', options: PEOPLE, answer: 1, marks: 1 },
        { id: 'r6', type: 'mc', q: 'Who has a funny teacher?', options: PEOPLE, answer: 2, marks: 1 },
        { id: 'r7', type: 'mc', q: 'Who travels to school by bus?', options: PEOPLE, answer: 1, marks: 1 },
        { id: 'r8', type: 'mc', q: 'Who thinks the teachers are strict?', options: PEOPLE, answer: 0, marks: 1 }
      ]
    },
    {
      title: '3. Health apps',
      tier: 'F',
      intro: 'Read these reviews of health apps. Is each opinion positive, negative, or positive and negative?',
      text: '<p><strong>A</strong> Super appli ! Elle m\'aide à mieux dormir.</p>' +
            '<p><strong>B</strong> Trop chère, et en plus elle ne marche pas.</p>' +
            '<p><strong>C</strong> Utile pour faire du sport, mais il y a trop de publicités.</p>' +
            '<p><strong>D</strong> Je mets mon portable sous mon oreiller et j\'écoute la musique calme de l\'appli.</p>',
      questions: [
        { id: 'r9', type: 'mc', q: 'Review A', options: PN, answer: 0, marks: 1 },
        { id: 'r10', type: 'mc', q: 'Review B', options: PN, answer: 1, marks: 1 },
        { id: 'r11', type: 'mc', q: 'Review C', options: PN, answer: 2, marks: 1 },
        { id: 'r12', type: 'mc', q: 'In review D, where would you usually find <em>un oreiller</em>?', options: ['On a bed', 'In a kitchen', 'In a garden'], answer: 0, marks: 1 }
      ]
    },
    {
      title: '4. Léa\'s family',
      tier: 'F',
      intro: 'Read Léa\'s blog and answer the questions in English.',
      text: 'Salut ! Je m\'appelle Léa et j\'ai quinze ans. J\'habite à Lyon avec ma mère et mon petit frère. Je m\'entends bien avec ma mère parce qu\'elle est patiente, mais mon frère m\'énerve souvent. Le week-end, je sors en ville avec mes amis.',
      questions: [
        { id: 'r13', type: 'short', q: 'How old is Léa?', accept: [['15', 'fifteen']], model: '15', marks: 1 },
        { id: 'r14', type: 'short', q: 'Who does she live with? Give <strong>two</strong> people.', accept: [['mother', 'mum', 'mom', 'mam'], ['brother']], model: 'her mother and her (younger) brother', marks: 2 },
        { id: 'r15', type: 'short', q: 'Why does she get on well with her mother?', accept: [['patient']], model: 'she is patient', marks: 1 },
        { id: 'r16', type: 'mc', q: 'What does Léa say about her brother?', options: ['He is kind', 'He often annoys her', 'He is older than her'], answer: 1, marks: 1 }
      ]
    },
    {
      title: '5. Staying healthy',
      tier: 'F',
      intro: 'Read the text. Then answer the questions.',
      text: 'Pour être en forme, je fais du vélo trois fois par semaine. Hier, j\'ai mangé une pizza au restaurant, mais d\'habitude je mange beaucoup de légumes. Je ne bois jamais de boissons sucrées.',
      questions: [
        { id: 'r17', type: 'mc', q: 'How often does he cycle?', options: ['Every day', 'Three times a week', 'At the weekend'], answer: 1, marks: 1 },
        { id: 'r18', type: 'mc', q: 'What did he eat yesterday?', options: ['Vegetables', 'A pizza', 'A burger'], answer: 1, marks: 1 },
        { id: 'r19', type: 'mc', q: '"He sometimes drinks sugary drinks." Is this…', options: ['True', 'False', 'Not mentioned'], answer: 1, marks: 1 },
        { id: 'r20', type: 'mc', q: 'Which is the best translation of <em>d\'habitude</em>?', options: ['usually', 'sometimes', 'never'], answer: 0, marks: 1 }
      ]
    },
    {
      title: '6. My town and the environment',
      tier: 'H',
      banner: '<strong>Higher section.</strong> These questions are harder. Carry on if you can, and leave out anything that is too hard.',
      intro: 'Read the text and answer the questions in English.',
      text: 'Dans ma ville, il y a trop de circulation et l\'air est pollué. Si j\'étais maire, je créerais plus de pistes cyclables et j\'interdirais les voitures dans le centre. Depuis deux ans, notre collège recycle le papier, mais il faudrait faire plus d\'efforts.',
      questions: [
        { id: 'r21', type: 'short', q: 'Name <strong>two</strong> problems in his town.', accept: [['traffic', 'cars'], ['pollut', 'air']], model: 'too much traffic; polluted air', marks: 2 },
        { id: 'r22', type: 'multi', q: 'What would he do if he were mayor? Tick <strong>two</strong>.', options: ['Build more cycle lanes', 'Plant more trees', 'Ban cars from the town centre', 'Make buses free'], answers: [0, 2], marks: 2 },
        { id: 'r23', type: 'mc', q: 'How long has his school been recycling paper?', options: ['For two months', 'For two years', 'Since last week'], answer: 1, marks: 1 },
        { id: 'r24', type: 'mc', q: 'Which is the best translation of <em>il faudrait</em>?', options: ['it was necessary', 'we ought to / it would be necessary', 'it is necessary'], answer: 1, marks: 1 }
      ]
    },
    {
      title: '7. Plans for the future',
      tier: 'H',
      intro: 'Read the text and answer the questions.',
      text: 'Après avoir passé mes examens, j\'irai au lycée où j\'étudierai les sciences. Mon rêve, c\'est de devenir vétérinaire, car j\'adore les animaux. Pourtant, mes parents pensent que ce métier est trop difficile et que je devrais être professeur.',
      questions: [
        { id: 'r25', type: 'short', q: 'What will he study at sixth form?', accept: [['science', 'biology', 'chemistry', 'physics']], model: 'science(s)', marks: 1 },
        { id: 'r26', type: 'short', q: 'Why does he want to be a vet?', accept: [['animal']], model: 'he loves animals', marks: 1 },
        { id: 'r27', type: 'mc', q: 'What do his parents think?', options: ['Being a vet is too difficult', 'He should go to university abroad', 'He should work with animals'], answer: 0, marks: 1 },
        { id: 'r28', type: 'mc', q: 'What does <em>pourtant</em> mean here?', options: ['therefore', 'however', 'also'], answer: 1, marks: 1 }
      ]
    },
    {
      title: '8. A national celebration',
      tier: 'H',
      intro: 'Read Camille\'s post. Complete each sentence by choosing the correct ending.',
      text: 'Le 14 juillet, c\'est la fête nationale en France. Dans mon village, on organise un grand repas dans la rue et, le soir, tout le monde regarde le feu d\'artifice. L\'année dernière, il a plu, alors la fête a eu lieu dans la salle des fêtes. Ce n\'était pas pareil, mais l\'ambiance était quand même géniale.',
      questions: [
        { id: 'r29', type: 'mc', q: 'On 14 July, people in Camille\'s village…', options: ['travel to Paris', 'eat a big meal in the street', 'go to the cinema'], answer: 1, marks: 1 },
        { id: 'r30', type: 'mc', q: 'Last year, the celebration…', options: ['was cancelled', 'moved indoors because of the rain', 'took place on the beach'], answer: 1, marks: 1 },
        { id: 'r31', type: 'mc', q: 'Camille thought last year\'s celebration…', options: ['was a disaster', 'was different but still had a great atmosphere', 'was better than usual'], answer: 1, marks: 1 }
      ]
    },
    {
      title: '9. Translation into English',
      tier: 'F',
      intro: 'Translate these sentences into English. Try to include every detail.',
      questions: [
        { id: 'r32', type: 'text', q: '<span lang="fr">Je vais au cinéma avec mes copains le samedi.</span>', model: 'I go to the cinema with my friends on Saturdays.', marks: 2, rows: 2 },
        { id: 'r33', type: 'text', q: '<span lang="fr">Mon père est grand et il a les yeux bleus.</span>', model: 'My dad is tall and he has blue eyes.', marks: 2, rows: 2 },
        { id: 'r34', type: 'text', q: '<span lang="fr">L\'année dernière, nous sommes allés en Espagne en été.</span>', model: 'Last year we went to Spain in the summer.', marks: 2, rows: 2 },
        { id: 'r35', type: 'text', tier: 'H', q: '<span lang="fr">Quand j\'étais petit, je jouais au foot, mais maintenant je préfère nager.</span>', model: 'When I was little I used to play football, but now I prefer swimming.', marks: 2, rows: 2 },
        { id: 'r36', type: 'text', tier: 'H', q: '<span lang="fr">Si j\'avais assez d\'argent, j\'achèterais un nouveau portable.</span>', model: 'If I had enough money, I would buy a new mobile phone.', marks: 2, rows: 2 }
      ]
    }
  ]
};
