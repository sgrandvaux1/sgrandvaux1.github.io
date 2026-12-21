/* Writing placement test. Original tasks in the style of AQA 8652 Paper 4 and Edexcel 1FR1 Paper 4. */
window.TEST = {
  title: 'Writing',
  sections: [
    {
      title: '1. Describe the photo',
      tier: 'F',
      image: 'assets/student.jpg',
      imageAlt: 'A smiling secondary school pupil in uniform holding a book outside a school',
      intro: 'Écris <strong>quatre</strong> phrases en français sur la photo. Write four sentences in French about the photo.',
      questions: [
        { id: 'w1', type: 'text', lang: 'fr', q: 'Your four sentences', model: 'e.g. Il y a une fille. Elle porte un uniforme. Elle est contente. Elle a un livre.', marks: 8, rows: 5 }
      ]
    },
    {
      title: '2. Grammar',
      tier: 'F',
      intro: 'Choose the correct word to complete each sentence.',
      questions: [
        { id: 'g1', type: 'mc', q: '<span lang="fr">Mon frère ……… au foot tous les samedis.</span>', options: ['jouent', 'joue', 'jouons'], answer: 1, marks: 1 },
        { id: 'g2', type: 'mc', q: '<span lang="fr">Hier, nous ……… allés au cinéma.</span>', options: ['avons', 'sommes', 'sont'], answer: 1, marks: 1 },
        { id: 'g3', type: 'mc', q: '<span lang="fr">Ma sœur est très ……… .</span>', options: ['sportif', 'sportive', 'sportives'], answer: 1, marks: 1 },
        { id: 'g4', type: 'mc', q: '<span lang="fr">Je n\'ai pas ……… frères.</span>', options: ['des', 'de', 'les'], answer: 1, marks: 1 },
        { id: 'g5', type: 'mc', q: '<span lang="fr">……… ville est très jolie.</span>', options: ['Mon', 'Ma', 'Mes'], answer: 1, marks: 1 },
        { id: 'g6', type: 'mc', tier: 'H', q: '<span lang="fr">L\'année prochaine, j\'……… en France.</span>', options: ['irai', 'allais', 'suis allé'], answer: 0, marks: 1 },
        { id: 'g7', type: 'mc', tier: 'H', q: '<span lang="fr">J\'apprends le français ……… trois ans.</span>', options: ['pendant', 'depuis', 'il y a'], answer: 1, marks: 1 },
        { id: 'g8', type: 'mc', tier: 'H', q: '<span lang="fr">Des fruits ? J\'……… mange tous les jours.</span>', options: ['en', 'y', 'le'], answer: 0, marks: 1 },
        { id: 'g9', type: 'mc', tier: 'H', q: '<span lang="fr">Si j\'avais le temps, je ……… plus de sport.</span>', options: ['fais', 'ferais', 'ferai'], answer: 1, marks: 1 }
      ]
    },
    {
      title: '3. Translation into French',
      tier: 'F',
      intro: 'Translate these sentences into French.',
      questions: [
        { id: 'w2', type: 'text', lang: 'fr', q: 'I have a brother and a sister.', model: 'J\'ai un frère et une sœur.', marks: 2, rows: 2 },
        { id: 'w3', type: 'text', lang: 'fr', q: 'I like playing football with my friends.', model: 'J\'aime jouer au foot avec mes amis.', marks: 2, rows: 2 },
        { id: 'w4', type: 'text', lang: 'fr', q: 'Last weekend, I visited my grandparents.', model: 'Le week-end dernier, j\'ai rendu visite à mes grands-parents. (Accept: j\'ai visité mes grands-parents.)', marks: 2, rows: 2 },
        { id: 'w5', type: 'text', lang: 'fr', tier: 'H', q: 'Next year, I will study history because it is interesting.', model: 'L\'année prochaine, j\'étudierai l\'histoire parce que c\'est intéressant. (Je vais étudier = Foundation level.)', marks: 2, rows: 2 },
        { id: 'w6', type: 'text', lang: 'fr', tier: 'H', q: 'When I was young, I used to live in a small village.', model: 'Quand j\'étais jeune, j\'habitais dans un petit village.', marks: 2, rows: 2 }
      ]
    },
    {
      title: '4. Write about 90 words',
      tier: 'F',
      intro: 'Choose <strong>one</strong> task. Write about 90 words in French and write something about every bullet point.<br><br>' +
        '<strong>Option A.</strong> <span lang="fr">Tu écris un blog sur les vacances. Mentionne : où tu es allé(e) l\'année dernière · ce que tu aimes faire en vacances · tes projets pour l\'été prochain.</span><br><br>' +
        '<strong>Option B.</strong> <span lang="fr">Tu écris un e-mail à ton ami(e) français(e) sur ton collège. Mentionne : tes matières préférées et pourquoi · une activité récente au collège · ce que tu vas faire après tes examens.</span>',
      questions: [
        { id: 'w7', type: 'mc', q: 'Which option did you choose?', options: ['Option A: holidays', 'Option B: school'], answer: -1, marks: 0 },
        { id: 'w8', type: 'text', lang: 'fr', q: 'Your answer (about 90 words)', words: true, model: 'Content: all 3 bullets, opinions and reasons, past + present + future (up to 7). Language: range and accuracy (up to 6). Future/conditional, depuis, y/en suggest Higher.', marks: 13, rows: 10 }
      ]
    },
    {
      title: '5. Optional: about 150 words',
      tier: 'H',
      banner: '<strong>Optional Higher task.</strong> Only for pupils aiming at grade 7 or above.',
      intro: '<span lang="fr">La technologie et les jeunes. Mentionne : comment tu utilises la technologie · si la technologie est bonne ou mauvaise pour les jeunes, et pourquoi.</span>',
      questions: [
        { id: 'w9', type: 'text', lang: 'fr', q: 'Your answer (about 150 words)', words: true, model: 'Judge Higher readiness: developed opinions, justified arguments, complex structures, accuracy.', marks: 0, rows: 14 }
      ]
    }
  ]
};
