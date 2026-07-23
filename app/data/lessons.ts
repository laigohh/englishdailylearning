export type VocabularyWord = {
  word: string;
  type: string;
  pronunciation: string;
  definition: string;
  example: string;
};

export type ListeningQuestion = {
  question: string;
  options: string[];
  answer: number;
  explanation: string;
};

export type TranscriptLine = {
  timestamp: string;
  speaker: string;
  text: string;
};

export type Lesson = {
  id: string;
  path: string;
  date: string;
  publishedAt: string;
  level: string;
  duration: string;
  title: string;
  titleLead: string;
  titleAccent: string;
  intro: string;
  description: string;
  youtubeId: string;
  author: string;
  learningObjectives: string[];
  articleIntroduction: string[];
  listeningNotes: Array<{ title: string; text: string }>;
  transcript: TranscriptLine[];
  vocabulary: VocabularyWord[];
  listeningQuestions: ListeningQuestion[];
};

export const LESSONS: Lesson[] = [
  {
    id: "2026-07-22-meeting-new-people",
    path: "/daily/2026-07-22",
    date: "Wednesday, July 22, 2026",
    publishedAt: "2026-07-22",
    level: "A2–B1",
    duration: "10 min",
    title: "Meet new people with confidence",
    titleLead: "Meet new people",
    titleAccent: "with confidence.",
    intro:
      "Today, you’ll hear how English speakers start a friendly conversation, make someone feel comfortable, and leave a good first impression.",
    description:
      "Learn practical English for approaching someone new, starting a relaxed conversation, and ending it politely.",
    youtubeId: "-o4QHfgvqRY",
    author: "EnglishDailyLearning editorial team",
    learningObjectives: [
      "Understand the main purpose and ending of a short social conversation.",
      "Recognize five useful words and phrases in spoken English.",
      "Use friendly language to begin and finish a conversation naturally.",
      "Improve listening accuracy through vocabulary practice and a second listen.",
    ],
    articleIntroduction: [
      "Meeting someone for the first time can feel difficult, even when you know what you want to say. A successful first conversation does not need advanced grammar or a long list of clever questions. It usually begins with a simple greeting, a comment about the situation, and a genuine question that gives the other person an easy way to respond.",
      "In this lesson, the speakers show how a short exchange can move from an introduction to a comfortable conversation. Notice that they do not try to impress each other with complicated language. They listen, respond to what the other person says, and use small signals of interest. These habits make the interaction feel balanced rather than like an interview.",
      "The five expressions below are useful at social events, at work, in class, and while travelling. Study their pronunciation and meaning after your first listen, then return to the video. On the second listen, focus on how the vocabulary helps organize the conversation: one person approaches, the speakers break the ice, they mingle, they form an impression, and finally they wrap up the exchange.",
    ],
    listeningNotes: [
      {
        title: "Beginning the conversation",
        text: "One speaker notices an opportunity to talk and approaches the other person. The opening is friendly and low-pressure. Listen for a greeting, a brief introduction, and a question connected to the situation they share.",
      },
      {
        title: "Creating a comfortable tone",
        text: "The speakers break the ice with a simple question rather than a personal or difficult topic. Their short follow-up responses show interest and keep the conversation moving without making either person speak for too long.",
      },
      {
        title: "Showing interest",
        text: "As the conversation develops, each person reacts to what the other has said. Pay attention to the warm tone and the small acknowledgements. These details help create a positive first impression even when the exchange is brief.",
      },
      {
        title: "Ending naturally",
        text: "The conversation does not stop suddenly. One speaker signals that it is time to wrap up, and both people close politely. Listen for language that expresses appreciation and leaves open the possibility of speaking again.",
      },
    ],
    transcript: [
      {
        timestamp: "00:00",
        speaker: "Maya",
        text: "Hi! I don’t think we’ve met before. I’m Maya.",
      },
      {
        timestamp: "00:05",
        speaker: "Daniel",
        text: "Nice to meet you, Maya. I’m Daniel. Is this your first event with the group?",
      },
      {
        timestamp: "00:11",
        speaker: "Maya",
        text: "Yes, it is. I wanted to approach someone and introduce myself instead of standing alone all evening.",
      },
      {
        timestamp: "00:20",
        speaker: "Daniel",
        text: "I know that feeling. A simple, friendly question is usually the best way to break the ice.",
      },
      {
        timestamp: "00:28",
        speaker: "Maya",
        text: "That’s true. How do you know the people here?",
      },
      {
        timestamp: "00:34",
        speaker: "Daniel",
        text: "I work with a few of them. I’m trying to mingle more tonight and meet people from the other teams.",
      },
      {
        timestamp: "00:43",
        speaker: "Maya",
        text: "That’s a good idea. Everyone has made a friendly first impression so far.",
      },
      {
        timestamp: "00:51",
        speaker: "Daniel",
        text: "I agree. What kind of work do you do?",
      },
      {
        timestamp: "00:56",
        speaker: "Maya",
        text: "I’m a graphic designer. I recently joined the team that works upstairs.",
      },
      {
        timestamp: "01:05",
        speaker: "Daniel",
        text: "That sounds interesting. I should wrap up our conversation because the presentation is about to begin.",
      },
      {
        timestamp: "01:14",
        speaker: "Maya",
        text: "Of course. It was lovely meeting you, Daniel.",
      },
      {
        timestamp: "01:19",
        speaker: "Daniel",
        text: "You too, Maya. I hope we can talk again after the presentation.",
      },
    ],
    vocabulary: [
      {
        word: "approach",
        type: "verb",
        pronunciation: "/əˈprəʊtʃ/",
        definition: "to move towards someone in order to speak to them",
        example: "Maya approached the new student and introduced herself.",
      },
      {
        word: "break the ice",
        type: "phrase",
        pronunciation: "/breɪk ði aɪs/",
        definition: "to make people feel more relaxed when they first meet",
        example: "A simple question can help break the ice.",
      },
      {
        word: "mingle",
        type: "verb",
        pronunciation: "/ˈmɪŋ.ɡəl/",
        definition: "to move around and talk to several people at a social event",
        example: "Try to mingle instead of staying with one friend all evening.",
      },
      {
        word: "impression",
        type: "noun",
        pronunciation: "/ɪmˈpreʃ.ən/",
        definition: "the opinion or feeling you form about someone",
        example: "Her warm smile made a great first impression.",
      },
      {
        word: "wrap up",
        type: "phrasal verb",
        pronunciation: "/ræp ʌp/",
        definition: "to finish an activity or conversation",
        example: "I should wrap up our chat and get back to work.",
      },
    ],
    listeningQuestions: [
      {
        question: "What is the main purpose of the conversation?",
        options: [
          "To meet someone new",
          "To arrange a formal interview",
          "To complain about an event",
        ],
        answer: 0,
        explanation:
          "The speakers introduce themselves and use friendly questions to get acquainted. They are not conducting an interview or making a complaint.",
      },
      {
        question: "Which strategy helps the speakers break the ice?",
        options: [
          "They discuss a difficult problem",
          "They ask a simple, friendly question",
          "They avoid talking about themselves",
        ],
        answer: 1,
        explanation:
          "A simple question about the shared situation gives the other person an easy answer and creates a relaxed beginning.",
      },
      {
        question: "How does the conversation end?",
        options: [
          "One speaker leaves without saying anything",
          "They immediately plan a holiday together",
          "They politely say they hope to talk again",
        ],
        answer: 2,
        explanation:
          "The speakers close the exchange politely and express interest in speaking again, which is a natural way to wrap up a first conversation.",
      },
    ],
  },
];

export const TODAY_LESSON = LESSONS[0];
