import type { Media, UserExercise } from "./exercise-types";

// Fabricated content only — never real exam-studio material. Shaped to match every usable
// heading in exam-db's examples.md (one exercise per heading), using different text/scenarios
// than the examples there. Where examples.md marks "repeat ... pattern for the rest of the
// items", extra tasks/options of the same shape are added here so each fixture reads like a
// real multi-item exercise rather than a single demo row.
//
// Skipped: "match-colums (2)" (examples.md marks it "not supported yet"). select_all_that_apply
// and ordering have no concrete example in examples.md to match, so they're not covered here yet.

const text = (value: string): Media => ({ type: "text", text: value });
const image = (object_id: string, alt_text: string): Media => ({ type: "image", object_id, alt_text });
const audio = (object_id: string, alt_text: string, max_plays = 2): Media => ({
  type: "audio",
  object_id,
  alt_text,
  max_plays,
});

export const fixtures: Record<string, UserExercise> = {
  "listen-short-answer-question": {
    title: "At the Train Station",
    instructions: "Listen. Write a word or a number.",
    tags: [],
    stimuli: [audio("fixture-audio-station-1", "A man asks a station clerk about train times")],
    tasks: [
      { type: "text_input", prompt: text("What time does the train leave?"), placeholder: "Type your answer here..." },
      { type: "text_input", prompt: text("Which platform does the train leave from?"), placeholder: "Type your answer here..." },
      { type: "text_input", prompt: text("How much is a ticket to the city center?"), placeholder: "Type your answer here..." },
      { type: "text_input", prompt: text("What is the name of the next station?"), placeholder: "Type your answer here..." },
    ],
  },

  "listen-and-choose-picture": {
    title: "At the Corner Shop",
    instructions: "Listen to the people talking. What does the person want? Choose the picture.",
    tags: [],
    stimuli: [],
    tasks: [
      {
        type: "multiple_choice",
        prompt: audio("fixture-audio-shop-1", "A customer asks for fresh bread for dinner"),
        options: [
          image("fixture-image-bread", "A loaf of bread"),
          image("fixture-image-cheese", "A block of cheese"),
          image("fixture-image-pizza", "A pizza"),
        ],
      },
      {
        type: "multiple_choice",
        prompt: audio("fixture-audio-shop-2", "A customer asks about lunch items"),
        options: [
          image("fixture-image-fish", "A fish"),
          image("fixture-image-egg", "An egg"),
          image("fixture-image-cheese", "A block of cheese"),
        ],
      },
      {
        type: "multiple_choice",
        prompt: audio("fixture-audio-shop-3", "A customer orders a birthday treat"),
        options: [
          image("fixture-image-cake", "A chocolate cake"),
          image("fixture-image-apple", "An apple"),
          image("fixture-image-banana", "A banana"),
        ],
      },
      {
        type: "multiple_choice",
        prompt: audio("fixture-audio-shop-4", "A customer asks for milk and fruit"),
        options: [
          image("fixture-image-milk", "A bottle of milk"),
          image("fixture-image-orange-fruit", "An orange"),
          image("fixture-image-sandwich", "A sandwich"),
        ],
      },
    ],
  },

  "listen-diagram-label": {
    title: "Our New Office",
    instructions: "Listen. Which room is number 1, 2, 3? Write one word for each.",
    tags: [],
    stimuli: [
      audio("fixture-audio-office-1", "A tour guide describes the layout of an office"),
      image("fixture-image-office-plan", "A floor plan of an office with three numbered rooms"),
    ],
    tasks: [
      { type: "text_input", label: "1.", placeholder: "Type your answer here..." },
      { type: "text_input", label: "2.", placeholder: "Type your answer here..." },
      { type: "text_input", label: "3.", placeholder: "Type your answer here..." },
    ],
  },

  "listen-fill-in-the-blanks": {
    title: "A Day at Work",
    instructions: "Listen to Carlos and write the missing words.",
    tags: [],
    stimuli: [audio("fixture-audio-carlos-1", "Carlos describes his daily job routine")],
    tasks: [
      {
        type: "fill_in_the_blank",
        word_bank: [],
        parts: [
          { kind: "text", text: "Hi, I'm Carlos. I'm a " },
          { kind: "blank" },
          { kind: "text", text: ". I work in a " },
          { kind: "blank" },
          { kind: "text", text: " near the harbor. I start work at " },
          { kind: "blank" },
          { kind: "text", text: " in the morning, and I go home at five." },
        ],
      },
    ],
  },

  dictation: {
    title: "Listen Carefully",
    instructions: "Listen to each sentence and write it.",
    tags: [],
    stimuli: [],
    tasks: [
      { type: "text_input", prompt: audio("fixture-audio-dictation-1", "A sentence about a morning meeting"), placeholder: "Type your answer here..." },
      { type: "text_input", prompt: audio("fixture-audio-dictation-2", "A sentence about the weather"), placeholder: "Type your answer here..." },
      { type: "text_input", prompt: audio("fixture-audio-dictation-3", "A sentence about a bus schedule"), placeholder: "Type your answer here..." },
      { type: "text_input", prompt: audio("fixture-audio-dictation-4", "A sentence about a phone number"), placeholder: "Type your answer here..." },
    ],
  },

  "multiple-choice": {
    title: "A Quiet Library",
    instructions: "Read the text and choose the answer.",
    tags: [],
    stimuli: [
      text(
        "CEDAR STREET LIBRARY\nOpen every day, 9:00 - 6:00\nQuiet room: upstairs, no phones\nComputers: ground floor, 30 minutes per person\nAsk Jane or Mr. Lee for help.",
      ),
    ],
    tasks: [
      {
        type: "multiple_choice",
        prompt: text("What is this text about?"),
        options: [text("A library"), text("A hotel"), text("A train"), text("A birthday")],
      },
      {
        type: "multiple_choice",
        prompt: text("Where is the quiet room?"),
        options: [text("Upstairs"), text("Ground floor"), text("Outside"), text("Next door")],
      },
      {
        type: "multiple_choice",
        prompt: text("How long can you use a computer?"),
        options: [text("30 minutes"), text("1 hour"), text("All day"), text("5 minutes")],
      },
      {
        type: "multiple_choice",
        prompt: text("Who can help you?"),
        options: [text("Jane or Mr. Lee"), text("The bus driver"), text("A doctor"), text("No one")],
      },
    ],
  },

  "diagram-label": {
    title: "Train to the Coast",
    instructions: "Read the messages. Complete the notes with one word or number.",
    tags: [],
    stimuli: [
      text(
        "Passage\n\nJon to Priya: Let's go to the coast on Saturday. The train leaves at nine from Central Station. It costs twelve pounds. We can meet by the ticket machine.",
      ),
    ],
    tasks: [
      { type: "fill_in_the_blank", word_bank: [], parts: [{ kind: "text", text: "They go on " }, { kind: "blank" }, { kind: "text", text: "." }] },
      { type: "fill_in_the_blank", word_bank: [], parts: [{ kind: "text", text: "The train leaves at " }, { kind: "blank" }, { kind: "text", text: "." }] },
      { type: "fill_in_the_blank", word_bank: [], parts: [{ kind: "text", text: "The ticket costs " }, { kind: "blank" }, { kind: "text", text: " pounds." }] },
      { type: "fill_in_the_blank", word_bank: [], parts: [{ kind: "text", text: "They meet by the " }, { kind: "blank" }, { kind: "text", text: "." }] },
    ],
  },

  "missing-letters": {
    title: "Bakery Notice",
    instructions: "Complete the words. One letter is missing from each.",
    tags: [],
    stimuli: [],
    tasks: [
      {
        type: "missing_letters",
        parts: [
          { kind: "text", text: "Bakery Notice\n\nThis is the bakery notice. We sell bread, cake and pie. Cake" },
          { kind: "letters", letter_count: 1 },
          { kind: "text", text: " are three pound" },
          { kind: "letters", letter_count: 1 },
          { kind: "text", text: " each, and pie" },
          { kind: "letters", letter_count: 1 },
          { kind: "text", text: " are two pound" },
          { kind: "letters", letter_count: 1 },
          { kind: "text", text: " each." },
        ],
      },
    ],
  },

  "matching-columns": {
    title: "Let's Meet",
    instructions: "Read the notices. When is each meeting? Match each notice to a time. Two times are not used.",
    tags: [],
    stimuli: [],
    tasks: [
      {
        type: "matching_columns",
        matching_heading_a: "You Read",
        matching_heading_b: "When?",
        options: [
          { media: text("Let's have breakfast in the park, near the big tree. Come at 7."), matching_group: "a" },
          { media: text("Let's have lunch at the café next to the station. Come at 12."), matching_group: "a" },
          { media: text("Let's go to the zoo! Meet at the bus on the right. Come at 3."), matching_group: "a" },
          { media: text("Let's have dinner at Tom's, between the shop and the park. Come at 6."), matching_group: "a" },
          { media: text("at midnight"), matching_group: "b" },
          { media: text("in the morning"), matching_group: "b" },
          { media: text("in the afternoon"), matching_group: "b" },
          { media: text("at noon"), matching_group: "b" },
          { media: text("in the evening"), matching_group: "b" },
          { media: text("at night"), matching_group: "b" },
        ],
      },
    ],
  },

  "multiple-choice-2": {
    title: "At the Doctor",
    instructions: "Choose the answer.",
    tags: [],
    stimuli: [],
    tasks: [
      {
        type: "multiple_choice",
        prompt: text("You feel sick. What do you say to the doctor?"),
        options: [text("I don't feel well."), text("How much is this?"), text("Good night."), text("I am tall.")],
      },
      {
        type: "multiple_choice",
        prompt: text("You want to book an appointment. What do you say?"),
        options: [text("Can I make an appointment?"), text("Where is the doctor?"), text("I like it."), text("See you later.")],
      },
      {
        type: "multiple_choice",
        prompt: text("The doctor asks where it hurts. What do you say?"),
        options: [text("It hurts here."), text("It's Monday."), text("Thank you very much."), text("I am from Spain.")],
      },
      {
        type: "multiple_choice",
        prompt: text("You need medicine. What do you ask?"),
        options: [text("Do I need any medicine?"), text("What is your name?"), text("Good morning."), text("How old are you?")],
      },
    ],
  },

  categorize: {
    title: "Asking or Telling",
    instructions: "Put each sentence in the right group.",
    tags: [],
    stimuli: [],
    tasks: [
      {
        type: "categorize",
        categories: ["Asking", "Telling"],
        options: [
          text("Friday is Maya's day off."),
          text("Monday is Leo's turn to clean."),
          text("Can I borrow Sam's pen, please?"),
          text("The shop closes at six."),
          text("Could you open the window?"),
          text("Would you like some tea?"),
        ],
      },
    ],
  },

  "sentence-completion": {
    title: "Places and Opinions",
    instructions: "Write one name to complete each line.",
    tags: [],
    stimuli: [],
    tasks: [
      { type: "fill_in_the_blank", word_bank: [], parts: [{ kind: "text", text: "A: What do you think of Paris? B: I like it.\n" }, { kind: "blank" }, { kind: "text", text: " is in France." }] },
      { type: "fill_in_the_blank", word_bank: [], parts: [{ kind: "text", text: "A: What do you think of Cairo? B: It's great.\n" }, { kind: "blank" }, { kind: "text", text: " is in Egypt." }] },
      { type: "fill_in_the_blank", word_bank: [], parts: [{ kind: "text", text: "A: What do you think of Lima? B: I love it.\n" }, { kind: "blank" }, { kind: "text", text: " is in Peru." }] },
      { type: "fill_in_the_blank", word_bank: [], parts: [{ kind: "text", text: "A: What do you think of Oslo? B: It's nice.\n" }, { kind: "blank" }, { kind: "text", text: " is in Norway." }] },
    ],
  },

  "image-label": {
    title: "Classroom Objects",
    instructions: "Write the name of each object.",
    tags: [],
    stimuli: [],
    tasks: [
      { type: "text_input", prompt: image("fixture-image-desk", "A wooden desk"), placeholder: "Type the word..." },
      { type: "text_input", prompt: image("fixture-image-chalkboard", "A chalkboard with writing"), placeholder: "Type the word..." },
      { type: "text_input", prompt: image("fixture-image-backpack", "A school backpack"), placeholder: "Type the word..." },
      { type: "text_input", prompt: image("fixture-image-pencil-case", "A pencil case"), placeholder: "Type the word..." },
    ],
  },

  "fill-in-blanks": {
    title: "There is, There are.",
    instructions: "Complete each sentence with a word from the box. One word is not used.",
    tags: [],
    stimuli: [],
    tasks: [
      { type: "fill_in_the_blank", word_bank: ["is", "are", "isn't", "aren't", "am"], parts: [{ kind: "text", text: "There " }, { kind: "blank" }, { kind: "text", text: " a lamp on the desk." }] },
      { type: "fill_in_the_blank", word_bank: ["is", "are", "isn't", "aren't", "am"], parts: [{ kind: "text", text: "There " }, { kind: "blank" }, { kind: "text", text: " two chairs by the window." }] },
      { type: "fill_in_the_blank", word_bank: ["is", "are", "isn't", "aren't", "am"], parts: [{ kind: "text", text: "There " }, { kind: "blank" }, { kind: "text", text: " a clock on the wall." }] },
      { type: "fill_in_the_blank", word_bank: ["is", "are", "isn't", "aren't", "am"], parts: [{ kind: "text", text: "There " }, { kind: "blank" }, { kind: "text", text: " any pictures in the room." }] },
    ],
  },

  "unnecessary-word": {
    title: "Work and Travel",
    instructions: "Find the word that is not right. Click it.",
    tags: [],
    stimuli: [],
    tasks: [
      { type: "text_highlight", text: "A teacher can to help you." },
      { type: "text_highlight", text: "She is go to school every day." },
      { type: "text_highlight", text: "They did went to the market." },
      { type: "text_highlight", text: "He can speaks three languages." },
    ],
  },

  interview: {
    title: "Tell Us About Yourself",
    instructions: "Listen to the questions. Answer each one after it.",
    tags: [],
    stimuli: [],
    tasks: [
      { type: "recording", prompt: audio("fixture-audio-interview-1", "Question: What do you do every morning?"), recording_time_limit_seconds: 30 },
      { type: "recording", prompt: audio("fixture-audio-interview-2", "Question: What is your favorite food?"), recording_time_limit_seconds: 30 },
      { type: "recording", prompt: audio("fixture-audio-interview-3", "Question: Where do you like to go on weekends?"), recording_time_limit_seconds: 30 },
      { type: "recording", prompt: audio("fixture-audio-interview-4", "Question: Who is someone important to you?"), recording_time_limit_seconds: 30 },
    ],
  },

  speaking: {
    title: "At the Hotel Desk",
    instructions: "Read the information. Then speak to the receptionist.",
    tags: [],
    stimuli: [],
    tasks: [
      {
        type: "recording",
        prompt: text("You are checking in at a hotel. This is the information:\nRoom: Double, 2 nights\nBreakfast included\nCheck-out: 11:00"),
        recording_time_limit_seconds: 60,
      },
    ],
  },

  pronunciation: {
    title: "Listen and Repeat",
    instructions: "Listen. Then say the same words.",
    tags: [],
    stimuli: [],
    tasks: [{ type: "recording", prompt: audio("fixture-audio-pronunciation-1", "A short phrase to repeat"), recording_time_limit_seconds: 15 }],
  },

  "read-aloud": {
    title: "My Day",
    instructions: "Read the sentence aloud. Speak slowly.",
    tags: [],
    stimuli: [],
    tasks: [{ type: "recording", prompt: text("Today is sunny, and I am going to the park."), recording_time_limit_seconds: 20 }],
  },

  "sentence-builds": {
    title: "A Busy Morning",
    instructions: "You see a blue bag on the table, and a man is leaving the house. Listen, then say the sentence...",
    tags: [],
    stimuli: [],
    tasks: [{ type: "recording", prompt: audio("fixture-audio-sentence-builds-1", "A short prompt sentence to repeat back"), recording_time_limit_seconds: 20 }],
  },

  conversations: {
    title: "Borrowing a Book",
    instructions: "Listen. Then say the answer.",
    tags: [],
    stimuli: [],
    tasks: [{ type: "recording", prompt: audio("fixture-audio-conversations-1", "A short conversation turn to respond to"), recording_time_limit_seconds: 20 }],
  },

  "form-filling": {
    title: "Rent a Bike Online",
    instructions: "Complete the form.",
    tags: [],
    stimuli: [text("You want to rent a bike for the weekend. Complete the online form with your own details.")],
    tasks: [
      { type: "text_input", label: "First name", placeholder: "Write your first name" },
      { type: "text_input", label: "Last name", placeholder: "Write your last name" },
      { type: "text_input", label: "Email address", placeholder: "Write your email address" },
      { type: "text_input", label: "Phone number", placeholder: "Write your phone number" },
    ],
  },

  "guided-writing": {
    title: "Maya's New Pet",
    instructions: "Write your answer.",
    tags: [],
    stimuli: [],
    tasks: [
      {
        type: "text_area",
        prompt: text("Your friend Maya writes this online, with a photo:\nI just got a new puppy! His name is Max. What should I teach him first?"),
        min_words: 20,
        placeholder: "Write your response here",
      },
    ],
  },

  "answer-an-email": {
    title: "Ben's Science Project",
    instructions: "Write your answer to Ben (20-35 words).",
    tags: [],
    stimuli: [],
    tasks: [
      {
        type: "text_area",
        prompt: text("Ben is a student in your class. He writes to you:\nI need a partner for the science project. Are you free this week? What topic should we choose?"),
        min_words: 20,
        max_words: 35,
        placeholder: "Write your response here",
      },
    ],
  },

  "describe-a-picture": {
    title: "The Blue Bicycle",
    instructions: "Look at the picture. Write about the bicycle...",
    tags: [],
    stimuli: [],
    tasks: [
      {
        type: "text_area",
        prompt: image("fixture-image-blue-bicycle", "A blue bicycle leaning against a fence in a park"),
        min_words: 25,
        max_words: 35,
        placeholder: "Write your response here",
      },
    ],
  },

  "build-a-sentence": {
    title: "Sports",
    instructions: "Put the words in order. Type the sentence.",
    tags: [],
    stimuli: [],
    tasks: [{ type: "text_input", prompt: text("What is swimming like?\nSwimming/is/relaxing"), placeholder: "Type the sentence here..." }],
  },

  "picture-sentence": {
    title: "Green Hat",
    instructions: "Write one sentence about the picture. Use both words.",
    tags: [],
    stimuli: [image("fixture-image-green-hat", "A person wearing a green hat")],
    tasks: [{ type: "text_input", prompt: text("Use these words:\nhat\ngreen"), placeholder: "Type the sentence here..." }],
  },

  writing: {
    title: "My Favorite Season",
    instructions: "Write about your favorite season. Use 3 to 5 simple sentences.",
    tags: [],
    stimuli: [text("Write about your favorite season and why you like it...")],
    tasks: [
      {
        type: "text_area",
        prompt: text("Write about your favorite season."),
        min_words: 15,
        placeholder: "Write your response here...",
      },
    ],
  },
};
