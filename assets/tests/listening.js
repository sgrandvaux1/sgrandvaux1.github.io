/* Listening placement test. Original recordings in the style of AQA 8652 Paper 1 and Edexcel 1FR1 Paper 2.
 * Scripts for each recording are in placement-tests/recording-scripts.md. */
var A = 'assets/audio/';
var PN = ['Positive', 'Negative', 'Positive and negative'];

window.TEST = {
  title: 'Listening',
  sections: [
    {
      title: '1. Voice messages',
      tier: 'F',
      audio: A + 'listening-01.mp3', plays: 2,
      intro: 'You hear three voice messages. What is each message about?',
      questions: [
        { id: 'l1', type: 'mc', q: 'Paul\'s message is about…', options: ['a birthday', 'school', 'sport', 'food', 'holidays'], answer: 0, marks: 1 },
        { id: 'l2', type: 'mc', q: 'Lina\'s message is about…', options: ['a birthday', 'school', 'sport', 'food', 'holidays'], answer: 2, marks: 1 },
        { id: 'l3', type: 'mc', q: 'Marc\'s message is about…', options: ['a birthday', 'school', 'sport', 'food', 'holidays'], answer: 1, marks: 1 }
      ]
    },
    {
      title: '2. Thomas\'s family',
      tier: 'F',
      audio: A + 'listening-02.mp3', plays: 2,
      intro: 'Thomas talks about his family.',
      questions: [
        { id: 'l4', type: 'mc', q: 'How many brothers and sisters does Thomas have?', options: ['One', 'Two', 'Three'], answer: 1, marks: 1 },
        { id: 'l5', type: 'multi', q: 'What is his brother like? Tick <strong>two</strong>.', options: ['tall', 'shy', 'sporty', 'funny'], answers: [0, 2], marks: 2 },
        { id: 'l6', type: 'mc', q: 'What is his sister like?', options: ['shy', 'lazy', 'funny'], answer: 0, marks: 1 }
      ]
    },
    {
      title: '3. The weekend',
      tier: 'F',
      audio: A + 'listening-03.mp3', plays: 2,
      intro: 'Sarah talks about her weekends.',
      questions: [
        { id: 'l7', type: 'mc', q: 'Who does Sarah play tennis with?', options: ['her father', 'her brother', 'her friend'], answer: 0, marks: 1 },
        { id: 'l8', type: 'multi', q: 'What does she do on Sundays? Tick <strong>two</strong>.', options: ['stays at home', 'goes shopping', 'watches films', 'plays video games'], answers: [0, 2], marks: 2 }
      ]
    },
    {
      title: '4. School subjects',
      tier: 'F',
      audio: A + 'listening-04.mp3', plays: 2,
      intro: 'Yanis gives his opinion of three subjects. Is each opinion positive, negative, or positive and negative?',
      questions: [
        { id: 'l9', type: 'mc', q: 'English', options: PN, answer: 0, marks: 1 },
        { id: 'l10', type: 'mc', q: 'Maths', options: PN, answer: 1, marks: 1 },
        { id: 'l11', type: 'mc', q: 'Geography', options: PN, answer: 2, marks: 1 }
      ]
    },
    {
      title: '5. A holiday in Morocco',
      tier: 'F',
      audio: A + 'listening-05.mp3', plays: 2,
      intro: 'Emma talks about a holiday.',
      questions: [
        { id: 'l12', type: 'mc', q: 'When did Emma go to Morocco?', options: ['last summer', 'last winter', 'next summer'], answer: 0, marks: 1 },
        { id: 'l13', type: 'short', q: 'What was the weather like? Answer in English.', accept: [['hot', 'warm', 'heat']], model: 'very hot', marks: 1 },
        { id: 'l14', type: 'mc', q: 'What was her opinion of the trip?', options: PN, answer: 2, marks: 1 }
      ]
    },
    {
      title: '6. Screen time',
      tier: 'H',
      banner: '<strong>Higher section.</strong> These recordings are harder. Carry on if you can, and leave out anything that is too hard.',
      audio: A + 'listening-06.mp3', plays: 2,
      intro: 'Julie talks about her phone.',
      questions: [
        { id: 'l15', type: 'mc', q: 'How long does Julie spend on her phone each day?', options: ['about three hours', 'about five hours', 'about seven hours'], answer: 1, marks: 1 },
        { id: 'l16', type: 'short', q: 'What is she going to try to do? Give <strong>two</strong> details in English.', accept: [['switch off', 'turn off', 'off', 'put away'], ['hour', 'before (bed|sleep)', 'before going to (bed|sleep)']], model: 'switch off her phone an hour before going to sleep', marks: 2 }
      ]
    },
    {
      title: '7. Where I live',
      tier: 'H',
      audio: A + 'listening-07.mp3', plays: 2,
      intro: 'Nathan talks about his town.',
      questions: [
        { id: 'l17', type: 'mc', q: 'What would Nathan build?', options: ['a sports stadium', 'a youth centre', 'a cinema'], answer: 1, marks: 1 },
        { id: 'l18', type: 'mc', q: 'Why?', options: ['There is nothing to do in the evening', 'The town is too noisy', 'Young people have no money'], answer: 0, marks: 1 },
        { id: 'l19', type: 'mc', q: 'What happens to some young people?', options: ['They move away', 'They hang around in the street', 'They do more sport'], answer: 1, marks: 1 }
      ]
    },
    {
      title: '8. A famous singer',
      tier: 'H',
      audio: A + 'listening-08.mp3', plays: 2,
      intro: 'Inès talks about her favourite singer.',
      questions: [
        { id: 'l20', type: 'mc', q: 'How did the singer become famous?', options: ['through a TV talent show', 'through social media', 'through a film'], answer: 1, marks: 1 },
        { id: 'l21', type: 'mc', q: 'What did he do before?', options: ['He worked in a café', 'He was a teacher', 'He was a student in Paris'], answer: 0, marks: 1 },
        { id: 'l22', type: 'mc', q: 'What does he say about being famous?', options: ['It is the best job in the world', 'It is not always easy', 'He wants to stop singing'], answer: 1, marks: 1 }
      ]
    },
    {
      title: '9. Dictation',
      tier: 'F',
      intro: 'Listen to each sentence and write down <strong>in French</strong> exactly what you hear. Each recording reads the sentence three times: once in full, once in short sections, then in full again. Check your spelling and accents carefully.',
      questions: [
        { id: 'd1', type: 'dict', q: 'Sentence 1 <span class="inline-player" data-audio="' + A + 'dictation-1.mp3"></span>', answer: 'J\'habite dans une petite maison.', marks: 2 },
        { id: 'd2', type: 'dict', q: 'Sentence 2 <span class="inline-player" data-audio="' + A + 'dictation-2.mp3"></span>', answer: 'Nous allons au marché le samedi.', marks: 2 },
        { id: 'd3', type: 'dict', tier: 'H', q: 'Sentence 3 <span class="inline-player" data-audio="' + A + 'dictation-3.mp3"></span>', answer: 'Hier soir, elle a regardé un film français.', marks: 2 },
        { id: 'd4', type: 'dict', tier: 'H', q: 'Sentence 4 <span class="inline-player" data-audio="' + A + 'dictation-4.mp3"></span>', answer: 'Mes parents voudraient acheter une voiture électrique.', marks: 2 }
      ]
    }
  ]
};
