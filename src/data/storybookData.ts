export interface StoryCardData {
  id: string;
  chapterNumber: number;
  chapterLabel: string;
  themeTopic: string;
  title: string;
  lead: string;
  body: string;
  culturalNote: string;
  keyTakeaway: string;
  imageSrc: string;
  imageAlt: string;
}

export interface QuizQuestion {
  id: string;
  number: number;
  statement: string;
  isFact: boolean;
  answerHeading: string;
  explanation: string;
  relatedChapter: number;
}

export interface DialogueLine {
  speaker: string;
  line: string;
}

export interface ExpressionItem {
  id: string;
  number: number;
  phrase: string;
  category: string;
  stressGuide: string;
  meaning: string;
  storyConnection: string;
  exampleSentence: string;
  dialogue: DialogueLine[];
  practicePrompt: string;
  practiceOptions: string[];
  correctOptionIndex: number;
  practiceFeedback: string;
}

export const STORY_CARDS: StoryCardData[] = [
  {
    id: 'birthday-morning',
    chapterNumber: 1,
    chapterLabel: 'Chapter 1 of 4',
    themeTopic: 'Morning Surprise',
    title: 'A Warm Bowl on Birthday Morning',
    lead: 'Before any candles are lit, a Korean birthday begins with a steaming ceramic bowl of deep green seaweed soup.',
    body: 'For many exchange students spending their first birthday in Korea, breakfast brings a gentle surprise. Instead of sweet pastries or birthday cake, host families and friends serve hot seaweed soup with freshly steamed rice. Even on busy college mornings, friends will warmly ask, "Did you have your seaweed soup today?"',
    culturalNote:
      'In everyday Korean life, asking whether someone ate seaweed soup is a tender, familiar way of wishing them a happy birthday.',
    keyTakeaway:
      'Seaweed soup is the centerpiece of a Korean birthday morning, symbolizing warmth, care, and belonging.',
    imageSrc: '/src/assets/images/story_birthday_bowl_1796020723772.jpg',
    imageAlt:
      'Watercolor storybook illustration of a steaming ceramic bowl of green seaweed soup beside a bowl of white rice on a sunlit wooden breakfast table.'
  },
  {
    id: 'ocean-origin',
    chapterNumber: 2,
    chapterLabel: 'Chapter 2 of 4',
    themeTopic: 'Coastal Lore',
    title: 'The Ocean’s Quiet Gift to New Mothers',
    lead: 'Centuries ago, coastal families noticed mother whales eating tender sea kelp right after giving birth.',
    body: 'According to historical records from the Goryeo era, people living along the Korean coast watched mother whales swim into kelp forests to nourish themselves after delivering their calves. Inspired by nature, families began simmering mineral-rich brown seaweed for new mothers. Packed with calcium, iron, and iodine, the gentle broth helped mothers heal and regain their strength.',
    culturalNote:
      'To this day, new mothers in Korea eat seaweed soup for weeks after childbirth as a traditional recovery meal.',
    keyTakeaway:
      'What began as wisdom observed from the sea became Korea’s most cherished postpartum healing dish.',
    imageSrc: '/src/assets/images/story_mother_whale_1796020727197.jpg',
    imageAlt:
      'Watercolor storybook illustration of a gentle mother whale swimming alongside her newborn calf among swaying ribbons of green ocean kelp.'
  },
  {
    id: 'honoring-mothers',
    chapterNumber: 3,
    chapterLabel: 'Chapter 3 of 4',
    themeTopic: 'Gratitude',
    title: 'Remembering Where You Began',
    lead: 'Eating seaweed soup on your birthday turns a personal celebration into a quiet thank-you to your mother.',
    body: 'Because seaweed soup is the very first warm meal a mother eats after bringing her child into the world, tasting that same savory broth every year carries deep meaning. It gently reminds you of the care, endurance, and love that marked the day you were born. Whether cooked by family or shared in a campus cafeteria, every spoonful honors one’s roots.',
    culturalNote:
      'Many Koreans call or text their mothers right after finishing their birthday bowl to say thank you.',
    keyTakeaway:
      'A birthday in Korea celebrates not only growing a year older, but also the mother who gave you life.',
    imageSrc: '/src/assets/images/story_mother_gratitude_1796020726964.jpg',
    imageAlt:
      'Watercolor storybook illustration of a smiling mother serving a steaming bowl of green seaweed soup to her grown child across a sunny wooden table.'
  },
  {
    id: 'exam-superstition',
    chapterNumber: 4,
    chapterLabel: 'Chapter 4 of 4',
    themeTopic: 'Campus Superstition',
    title: 'One Day to Skip the Soup',
    lead: 'There is one humorous exception every student in Korea knows: never eat seaweed soup before a big exam!',
    body: 'When simmered, tender ribbons of seaweed become wonderfully smooth and slippery. On university campuses, playful folklore warns that eating slippery food before an important test or job interview might cause your knowledge—or your good luck—to slip right away. So students save the comforting soup for birthdays and choose sticky rice cakes on exam mornings instead.',
    culturalNote:
      'If a classmate jokes that they "ate seaweed soup" after a tough quiz, they are playfully saying they stumbled on the test.',
    keyTakeaway:
      'Seaweed soup brings warmth on birthdays, while its slippery texture inspired Korea’s favorite lighthearted exam superstition.',
    imageSrc: '/src/assets/images/story_exam_superstition_1796020727395.jpg',
    imageAlt:
      'Watercolor storybook illustration of a smiling exchange student at a cozy wooden study desk playfully lifting a long slippery ribbon of green seaweed from a soup bowl.'
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    number: 1,
    statement:
      'Koreans eat seaweed soup on birthdays mainly because long strands of seaweed symbolize a long life, just like birthday noodles.',
    isFact: false,
    answerHeading: 'That is a Myth',
    explanation:
      'While long noodles represent longevity in many cultures, birthday seaweed soup is specifically about honoring a mother’s love and recovery after giving birth.',
    relatedChapter: 3
  },
  {
    id: 'q2',
    number: 2,
    statement:
      'Historical Korean writings link the postpartum seaweed soup tradition to observing mother whales eating sea kelp after giving birth.',
    isFact: true,
    answerHeading: 'That is a Fact',
    explanation:
      'Coastal observers in the Goryeo period noticed mother whales feeding on nutrient-rich kelp to recover, inspiring families to serve seaweed broth to new mothers.',
    relatedChapter: 2
  },
  {
    id: 'q3',
    number: 3,
    statement:
      'Many students in Korea avoid eating seaweed soup before a big exam because its slippery texture is playfully linked to slipping on a test.',
    isFact: true,
    answerHeading: 'That is a Fact',
    explanation:
      'It is one of Korea’s best-known campus superstitions! Students steer clear of slippery seaweed on exam mornings and enjoy sticky snacks instead.',
    relatedChapter: 4
  },
  {
    id: 'q4',
    number: 4,
    statement:
      'Traditional Korean birthday seaweed soup is always served ice-cold with sweet fruit on top.',
    isFact: false,
    answerHeading: 'That is a Myth',
    explanation:
      'Birthday seaweed soup is served steaming hot in a savory broth—often simmered with garlic, sesame oil, and beef or clams—to bring cozy warmth on birthday morning.',
    relatedChapter: 1
  },
  {
    id: 'q5',
    number: 5,
    statement:
      'Asking a friend "Did you eat seaweed soup today?" is a warm, everyday way to acknowledge their birthday in Korea.',
    isFact: true,
    answerHeading: 'That is a Fact',
    explanation:
      'Because the dish is so closely tied to birthday morning care, checking whether someone had their bowl is a thoughtful way of wishing them a happy birthday.',
    relatedChapter: 1
  }
];

export const ENGLISH_EXPRESSIONS: ExpressionItem[] = [
  {
    id: 'pay-tribute-to',
    number: 1,
    phrase: 'Pay tribute to',
    category: 'Verb Phrase',
    stressGuide: 'pay TRIB-ute to',
    meaning:
      'To show heartfelt respect, gratitude, or honor for someone or something meaningful.',
    storyConnection:
      'Use this phrase when explaining why Koreans eat seaweed soup on birthdays to honor their mothers.',
    exampleSentence:
      'Eating seaweed soup on your birthday is a gentle way to pay tribute to your mother.',
    dialogue: [
      {
        speaker: 'Maya (Exchange Student)',
        line: 'Wait—you had hot soup for breakfast instead of cake today?'
      },
      {
        speaker: 'Minho (Classmate)',
        line: 'Yes! In Korea, birthday seaweed soup is how we pay tribute to our mothers.'
      }
    ],
    practicePrompt:
      'Choose the sentence that uses "pay tribute to" naturally:',
    practiceOptions: [
      'The festival was held to pay tribute to local farmers and their harvest.',
      'I need to pay tribute to the bus driver with two dollars in coins.'
    ],
    correctOptionIndex: 0,
    practiceFeedback:
      'Well done! "Pay tribute to" is about showing respect or gratitude—not paying money for a fare.'
  },
  {
    id: 'slip-ones-mind',
    number: 2,
    phrase: 'Slip one’s mind',
    category: 'Idiomatic Expression',
    stressGuide: 'slip one’s MIND',
    meaning:
      'To be forgotten unexpectedly, especially something you genuinely meant to remember.',
    storyConnection:
      'A playful match for Chapter 4’s exam superstition—students avoid slippery seaweed so test answers will not slip their minds!',
    exampleSentence:
      'I skipped seaweed soup before my history midterm—I could not let the dates slip my mind.',
    dialogue: [
      {
        speaker: 'Lucas (Exchange Student)',
        line: 'Why did you push the seaweed soup aside at the cafeteria?'
      },
      {
        speaker: 'Sora (Study Partner)',
        line: 'I have a huge quiz at two o’clock, and I do not want the formulas to slip my mind!'
      }
    ],
    practicePrompt:
      'Which situation fits "It completely slipped my mind"?',
    practiceOptions: [
      'You accidentally forgot to bring your umbrella even though you checked the forecast.',
      'You dropped a ceramic teacup on the kitchen floor by accident.'
    ],
    correctOptionIndex: 0,
    practiceFeedback:
      'Exactly right! "Slip one’s mind" describes forgetting a thought or plan, not physically dropping an item.'
  },
  {
    id: 'comfort-food',
    number: 3,
    phrase: 'Comfort food',
    category: 'Noun Phrase',
    stressGuide: 'COM-fort food',
    meaning:
      'A familiar, nostalgic dish that makes you feel cared for, calm, and reminded of home.',
    storyConnection:
      'Perfect for describing how a steaming bowl of seaweed soup feels to Koreans celebrating a birthday far from family.',
    exampleSentence:
      'For many students studying abroad, a hot bowl of seaweed soup is the ultimate comfort food.',
    dialogue: [
      {
        speaker: 'Elena (Exchange Student)',
        line: 'You look so happy eating that simple green soup.'
      },
      {
        speaker: 'Jiwon (Roommate)',
        line: 'It reminds me of my mom’s kitchen. It is my favorite comfort food whenever I miss home.'
      }
    ],
    practicePrompt:
      'What makes a dish someone’s "comfort food"?',
    practiceOptions: [
      'It brings warm memories and makes them feel emotionally cared for.',
      'It is always the most expensive gourmet meal on a restaurant menu.'
    ],
    correctOptionIndex: 0,
    practiceFeedback:
      'Spot on! Comfort food is all about warmth, familiarity, and feeling at home—never about price.'
  }
];
