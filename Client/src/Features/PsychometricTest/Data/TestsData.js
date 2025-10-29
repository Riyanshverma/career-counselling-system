const TestQuestions = {
  RIASEC: [
    // Realistic
    { id: 1, code: "R1", question: "Test the quality of parts before shipment", type: "Realistic" },
    { id: 2, code: "R2", question: "Lay brick or tile", type: "Realistic" },
    { id: 3, code: "R3", question: "Work on an offshore oil-drilling rig", type: "Realistic" },
    { id: 4, code: "R4", question: "Assemble electronic parts", type: "Realistic" },
    { id: 5, code: "R5", question: "Operate a grinding machine in a factory", type: "Realistic" },
    { id: 6, code: "R6", question: "Fix a broken faucet", type: "Realistic" },
    { id: 7, code: "R7", question: "Assemble products in a factory", type: "Realistic" },
    { id: 8, code: "R8", question: "Install flooring in houses", type: "Realistic" },

    // Investigative
    { id: 9, code: "I1", question: "Study the structure of the human body", type: "Investigative" },
    { id: 10, code: "I2", question: "Study animal behavior", type: "Investigative" },
    { id: 11, code: "I3", question: "Do research on plants or animals", type: "Investigative" },
    { id: 12, code: "I4", question: "Develop a new medical treatment or procedure", type: "Investigative" },
    { id: 13, code: "I5", question: "Conduct biological research", type: "Investigative" },
    { id: 14, code: "I6", question: "Study whales and other types of marine life", type: "Investigative" },
    { id: 15, code: "I7", question: "Work in a biology lab", type: "Investigative" },
    { id: 16, code: "I8", question: "Make a map of the bottom of an ocean", type: "Investigative" },

    // Artistic
    { id: 17, code: "A1", question: "Conduct a musical choir", type: "Artistic" },
    { id: 18, code: "A2", question: "Direct a play", type: "Artistic" },
    { id: 19, code: "A3", question: "Design artwork for magazines", type: "Artistic" },
    { id: 20, code: "A4", question: "Write a song", type: "Artistic" },
    { id: 21, code: "A5", question: "Write books or plays", type: "Artistic" },
    { id: 22, code: "A6", question: "Play a musical instrument", type: "Artistic" },
    { id: 23, code: "A7", question: "Perform stunts for a movie or television show", type: "Artistic" },
    { id: 24, code: "A8", question: "Design sets for plays", type: "Artistic" },

    // Social
    { id: 25, code: "S1", question: "Give career guidance to people", type: "Social" },
    { id: 26, code: "S2", question: "Do volunteer work at a non-profit organization", type: "Social" },
    { id: 27, code: "S3", question: "Help people who have problems with drugs or alcohol", type: "Social" },
    { id: 28, code: "S4", question: "Teach an individual an exercise routine", type: "Social" },
    { id: 29, code: "S5", question: "Help people with family-related problems", type: "Social" },
    { id: 30, code: "S6", question: "Supervise the activities of children at a camp", type: "Social" },
    { id: 31, code: "S7", question: "Teach children how to read", type: "Social" },
    { id: 32, code: "S8", question: "Help elderly people with their daily activities", type: "Social" },

    // Enterprising
    { id: 33, code: "E1", question: "Sell restaurant franchises to individuals", type: "Enterprising" },
    { id: 34, code: "E2", question: "Sell merchandise at a department store", type: "Enterprising" },
    { id: 35, code: "E3", question: "Manage the operations of a hotel", type: "Enterprising" },
    { id: 36, code: "E4", question: "Operate a beauty salon or barber shop", type: "Enterprising" },
    { id: 37, code: "E5", question: "Manage a department within a large company", type: "Enterprising" },
    { id: 38, code: "E6", question: "Manage a clothing store", type: "Enterprising" },
    { id: 39, code: "E7", question: "Sell houses", type: "Enterprising" },
    { id: 40, code: "E8", question: "Run a toy store", type: "Enterprising" },

    // Conventional
    { id: 41, code: "C1", question: "Generate the monthly payroll checks for an office", type: "Conventional" },
    { id: 42, code: "C2", question: "Inventory supplies using a hand-held computer", type: "Conventional" },
    { id: 43, code: "C3", question: "Use a computer program to generate customer bills", type: "Conventional" },
    { id: 44, code: "C4", question: "Maintain employee records", type: "Conventional" },
    { id: 45, code: "C5", question: "Compute and record statistical and other numerical data", type: "Conventional" },
    { id: 46, code: "C6", question: "Operate a calculator", type: "Conventional" },
    { id: 47, code: "C7", question: "Handle customers' bank transactions", type: "Conventional" },
    { id: 48, code: "C8", question: "Keep shipping and receiving records", type: "Conventional" },
  ],
  BIGFIVE: [
    {
      id: 1,
      question: "I see myself as someone who is talkative.",
      trait: "Extraversion"
    },
    {
      id: 2,
      question: "I see myself as someone who tends to find fault with others.",
      trait: "Agreeableness"
    }
    // ...add more Big Five questions here
  ]
};

export { TestQuestions };