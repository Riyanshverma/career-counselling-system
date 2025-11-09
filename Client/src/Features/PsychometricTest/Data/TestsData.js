const TestQuestions = {
  RIASEC: [
    { code: "R1", question: "Test the quality of parts before shipment", type: "Realistic" },
    { code: "R2", question: "Lay brick or tile", type: "Realistic" },
    { code: "R3", question: "Work on an offshore oil-drilling rig", type: "Realistic" },
    { code: "R4", question: "Assemble electronic parts", type: "Realistic" },
    { code: "R5", question: "Operate a grinding machine in a factory", type: "Realistic" },
    { code: "R6", question: "Fix a broken faucet", type: "Realistic" },
    { code: "R7", question: "Assemble products in a factory", type: "Realistic" },
    { code: "R8", question: "Install flooring in houses", type: "Realistic" },
    { code: "I1", question: "Study the structure of the human body", type: "Investigative" },
    { code: "I2", question: "Study animal behavior", type: "Investigative" },
    { code: "I3", question: "Do research on plants or animals", type: "Investigative" },
    { code: "I4", question: "Develop a new medical treatment or procedure", type: "Investigative" },
    { code: "I5", question: "Conduct biological research", type: "Investigative" },
    { code: "I6", question: "Study whales and other types of marine life", type: "Investigative" },
    { code: "I7", question: "Work in a biology lab", type: "Investigative" },
    { code: "I8", question: "Make a map of the bottom of an ocean", type: "Investigative" },
    { code: "A1", question: "Conduct a musical choir", type: "Artistic" },
    { code: "A2", question: "Direct a play", type: "Artistic" },
    { code: "A3", question: "Design artwork for magazines", type: "Artistic" },
    { code: "A4", question: "Write a song", type: "Artistic" },
    { code: "A5", question: "Write books or plays", type: "Artistic" },
    { code: "A6", question: "Play a musical instrument", type: "Artistic" },
    { code: "A7", question: "Perform stunts for a movie or television show", type: "Artistic" },
    { code: "A8", question: "Design sets for plays", type: "Artistic" },
    { code: "S1", question: "Give career guidance to people", type: "Social" },
    { code: "S2", question: "Do volunteer work at a non-profit organization", type: "Social" },
    { code: "S3", question: "Help people who have problems with drugs or alcohol", type: "Social" },
    { code: "S4", question: "Teach an individual an exercise routine", type: "Social" },
    { code: "S5", question: "Help people with family-related problems", type: "Social" },
    { code: "S6", question: "Supervise the activities of children at a camp", type: "Social" },
    { code: "S7", question: "Teach children how to read", type: "Social" },
    { code: "S8", question: "Help elderly people with their daily activities", type: "Social" },
    { code: "E1", question: "Sell restaurant franchises to individuals", type: "Enterprising" },
    { code: "E2", question: "Sell merchandise at a department store", type: "Enterprising" },
    { code: "E3", question: "Manage the operations of a hotel", type: "Enterprising" },
    { code: "E4", question: "Operate a beauty salon or barber shop", type: "Enterprising" },
    { code: "E5", question: "Manage a department within a large company", type: "Enterprising" },
    { code: "E6", question: "Manage a clothing store", type: "Enterprising" },
    { code: "E7", question: "Sell houses", type: "Enterprising" },
    { code: "E8", question: "Run a toy store", type: "Enterprising" },
    { code: "C1", question: "Generate the monthly payroll checks for an office", type: "Conventional" },
    { code: "C2", question: "Inventory supplies using a hand-held computer", type: "Conventional" },
    { code: "C3", question: "Use a computer program to generate customer bills", type: "Conventional" },
    { code: "C4", question: "Maintain employee records", type: "Conventional" },
    { code: "C5", question: "Compute and record statistical and other numerical data", type: "Conventional" },
    { code: "C6", question: "Operate a calculator", type: "Conventional" },
    { code: "C7", question: "Handle customers' bank transactions", type: "Conventional" },
    { code: "C8", question: "Keep shipping and receiving records", type: "Conventional" },
  ],
  BIGFIVE: [
    { code: "EXT1", question: "I am the life of the party.", type: "Extraversion", polarity: "+" },
    { code: "EXT2", question: "I don't talk a lot.", type: "Extraversion", polarity: "-" },
    { code: "EXT3", question: "I feel comfortable around people.", type: "Extraversion", polarity: "+" },
    { code: "EXT4", question: "I keep in the background.", type: "Extraversion", polarity: "-" },
    { code: "EXT5", question: "I start conversations.", type: "Extraversion", polarity: "+" },
    { code: "EXT6", question: "I have little to say.", type: "Extraversion", polarity: "-" },
    { code: "EXT7", question: "I talk to a lot of different people at parties.", type: "Extraversion", polarity: "+" },
    { code: "EXT8", question: "I don't like to draw attention to myself.", type: "Extraversion", polarity: "-" },
    { code: "EXT9", question: "I don't mind being the center of attention.", type: "Extraversion", polarity: "+" },
    { code: "EXT10", question: "I am quiet around strangers.", type: "Extraversion", polarity: "-" },
    { code: "EST1", question: "I get stressed out easily.", type: "Emotional Stability", polarity: "-" },
    { code: "EST2", question: "I am relaxed most of the time.", type: "Emotional Stability", polarity: "+" },
    { code: "EST3", question: "I worry about things.", type: "Emotional Stability", polarity: "-" },
    { code: "EST4", question: "I seldom feel blue.", type: "Emotional Stability", polarity: "+" },
    { code: "EST5", question: "I am easily disturbed.", type: "Emotional Stability", polarity: "-" },
    { code: "EST6", question: "I get upset easily.", type: "Emotional Stability", polarity: "-" },
    { code: "EST7", question: "I change my mood a lot.", type: "Emotional Stability", polarity: "-" },
    { code: "EST8", question: "I have frequent mood swings.", type: "Emotional Stability", polarity: "-" },
    { code: "EST9", question: "I get irritated easily.", type: "Emotional Stability", polarity: "-" },
    { code: "EST10", question: "I often feel blue.", type: "Emotional Stability", polarity: "-" },
    { code: "AGR1", question: "I feel little concern for others.", type: "Agreeableness", polarity: "-" },
    { code: "AGR2", question: "I am interested in people.", type: "Agreeableness", polarity: "+" },
    { code: "AGR3", question: "I insult people.", type: "Agreeableness", polarity: "-" },
    { code: "AGR4", question: "I sympathize with others' feelings.", type: "Agreeableness", polarity: "+" },
    { code: "AGR5", question: "I am not interested in other people's problems.", type: "Agreeableness", polarity: "-" },
    { code: "AGR6", question: "I have a soft heart.", type: "Agreeableness", polarity: "+" },
    { code: "AGR7", question: "I am not really interested in others.", type: "Agreeableness", polarity: "-" },
    { code: "AGR8", question: "I take time out for others.", type: "Agreeableness", polarity: "+" },
    { code: "AGR9", question: "I feel others' emotions.", type: "Agreeableness", polarity: "+" },
    { code: "AGR10", question: "I make people feel at ease.", type: "Agreeableness", polarity: "+" },
    { code: "CSN1", question: "I am always prepared.", type: "Conscientiousness", polarity: "+" },
    { code: "CSN2", question: "I leave my belongings around.", type: "Conscientiousness", polarity: "-" },
    { code: "CSN3", question: "I pay attention to details.", type: "Conscientiousness", polarity: "+" },
    { code: "CSN4", question: "I make a mess of things.", type: "Conscientiousness", polarity: "-" },
    { code: "CSN5", question: "I get chores done right away.", type: "Conscientiousness", polarity: "+" },
    { code: "CSN6", question: "I often forget to put things back in their proper place.", type: "Conscientiousness", polarity: "-" },
    { code: "CSN7", question: "I like order.", type: "Conscientiousness", polarity: "+" },
    { code: "CSN8", question: "I shirk my duties.", type: "Conscientiousness", polarity: "-" },
    { code: "CSN9", question: "I follow a schedule.", type: "Conscientiousness", polarity: "+" },
    { code: "CSN10", question: "I am exacting in my work.", type: "Conscientiousness", polarity: "+" },
    { code: "OPN1", question: "I have a rich vocabulary.", type: "Openness", polarity: "+" },
    { code: "OPN2", question: "I have difficulty understanding abstract ideas.", type: "Openness", polarity: "-" },
    { code: "OPN3", question: "I have a vivid imagination.", type: "Openness", polarity: "+" },
    { code: "OPN4", question: "I am not interested in abstract ideas.", type: "Openness", polarity: "-" },
    { code: "OPN5", question: "I have excellent ideas.", type: "Openness", polarity: "+" },
    { code: "OPN6", question: "I do not have a good imagination.", type: "Openness", polarity: "-" },
    { code: "OPN7", question: "I am quick to understand things.", type: "Openness", polarity: "+" },
    { code: "OPN8", question: "I use difficult words.", type: "Openness", polarity: "+" },
    { code: "OPN9", question: "I spend time reflecting on things.", type: "Openness", polarity: "+" },
    { code: "OPN10", question: "I am full of ideas.", type: "Openness", polarity: "+" },
  ]
};

const riasecRatingScale = [
  { value: 1, label: 'Dislike' },
  { value: 2, label: 'Slightly Dislike' },
  { value: 3, label: 'Neutral' },
  { value: 4, label: 'Slightly Enjoy' },
  { value: 5, label: 'Enjoy' }
]

const bigFiveRatingScale = [
  { value: 1, label: 'Disagree' },
  { value: 2, label: 'Slightly Disagree' },
  { value: 3, label: 'Neutral' },
  { value: 4, label: 'Slightly Agree' },
  { value: 5, label: 'Agree' }
]

const traitInfo = {
  riasec: {
    Realistic: {
      code: "R",
      description: "Preference for hands-on, practical work with tools, machines, or physical activities.",
      high: "You enjoy working with your hands and prefer concrete results. Drawn to engineering, trades, or outdoor work.",
      mid: "You can work with physical tasks when needed but don't necessarily seek them out. You're comfortable with a mix.",
      low: "You prefer working with ideas, people, or information rather than manual tasks."
    },
    Investigative: {
      code: "I",
      description: "Interest in analytical thinking, research, and solving complex problems.",
      high: "You're analytical and enjoy investigating how things work. Drawn to science, research, or technology careers.",
      mid: "You enjoy some analytical thinking but don't need constant intellectual challenges. You balance research with practical work.",
      low: "You prefer practical action or social interaction over theoretical analysis."
    },
    Artistic: {
      code: "A",
      description: "Preference for creative expression, originality, and unstructured environments.",
      high: "You're imaginative and value self-expression. Drawn to arts, design, music, or creative writing.",
      mid: "You appreciate creativity but don't need constant artistic expression. You work well in varied environments.",
      low: "You prefer structured tasks with clear guidelines over open-ended creative work."
    },
    Social: {
      code: "S",
      description: "Interest in helping, teaching, counseling, or caring for others.",
      high: "You're empathetic and enjoy working with people. Drawn to education, healthcare, or social work.",
      mid: "You can work well with people but balance social interaction with independent work comfortably.",
      low: "You prefer working independently or with data/objects rather than in caregiving roles."
    },
    Enterprising: {
      code: "E",
      description: "Preference for leadership, persuasion, and business activities.",
      high: "You're confident and enjoy taking charge. Drawn to sales, management, or entrepreneurship.",
      mid: "You can lead when necessary but are also comfortable in supporting roles. You balance ambition with collaboration.",
      low: "You prefer supporting roles or independent work over leading teams."
    },
    Conventional: {
      code: "C",
      description: "Interest in organized, structured work with clear procedures and attention to detail.",
      high: "You're detail-oriented and value accuracy. Drawn to accounting, administration, or data management.",
      mid: "You can work with structure when needed but also adapt to less organized situations. You balance detail with flexibility.",
      low: "You find repetitive tasks tedious and prefer variety or unstructured environments."
    }
  },
  bigfive: {
    Extraversion: {
      code: "E",
      description: "Measures your preference for social interaction and how energized you feel around others.",
      high: "You're outgoing, talkative, and enjoy being around people. You seek social situations and feel energized by group interactions.",
      mid: "You're balanced between being social and needing alone time. You're adaptable to both group activities and independent work.",
      low: "You're more reserved and prefer smaller gatherings or solitude. You recharge through quiet time."
    },
    Emotional_Stability: {
      code: "ES",
      description: "Reflects how well you handle stress and manage negative emotions.",
      high: "You remain calm under pressure, bounce back easily from setbacks, and rarely feel anxious or overwhelmed.",
      mid: "You generally manage stress well but may feel anxious in particularly challenging situations. You experience a normal range of emotions.",
      low: "You may experience stress, anxiety, or mood swings more intensely and find difficult situations harder to manage."
    },
    Agreeableness: {
      code: "A",
      description: "Indicates how cooperative, warm, and considerate you are toward others.",
      high: "You're empathetic, kind, and value harmony. You're supportive, trusting, and prioritize others' needs.",
      mid: "You balance cooperation with assertiveness. You're considerate but also comfortable standing up for yourself.",
      low: "You're more competitive and direct. You speak your mind and prioritize your goals over social harmony."
    },
    Conscientiousness: {
      code: "C",
      description: "Measures your level of organization, responsibility, and goal-oriented behavior.",
      high: "You're disciplined, reliable, and well-organized. You plan ahead and work systematically toward goals.",
      mid: "You have reasonable organization and balance planning with flexibility. You can be both structured and spontaneous.",
      low: "You're more spontaneous and flexible. You prefer going with the flow over strict schedules."
    },
    Openness: {
      code: "O",
      description: "Reflects your curiosity, creativity, and willingness to try new things.",
      high: "You're imaginative, curious, and enjoy exploring new ideas. You appreciate art and diverse perspectives.",
      mid: "You appreciate both new experiences and familiar routines. You balance creativity with practicality.",
      low: "You prefer traditional approaches and familiar routines. You value practicality over novelty."
    }
  }
}

const getChartData = (scores) => {
  const labels = Object.keys(scores)
  return {
    labels,
    datasets: [
      {
        label: 'Score',
        data: labels.map((trait, i) => ({
          x: scores[trait],
          y: i + 1
        })),
        backgroundColor: labels.map((trait) => {
          if (scores[trait] < 2) return '#ef4444'
          if (scores[trait] < 3) return '#f59e42'
          if (scores[trait] < 4) return '#eab308'
          return '#22c55e'
        }),
        pointRadius: 8,
        pointHoverRadius: 12,
      }
    ]
  }
}

const getChartOptions = (labels) => ({
  indexAxis: 'y',
  responsive: true,
  maintainAspectRatio: false,
  scales: {
    x: {
      min: 1,
      max: 5,
      grid: { color: '#e5e7eb' },
      ticks: { color: '#000' }
    },
    y: {
      type: 'category',
      labels,
      grid: { color: '#e5e7eb' },
      ticks: { color: '#000' }
    }
  },
  plugins: {
    legend: { display: false },
    tooltip: {
      backgroundColor: '#000',
      padding: 8,
      cornerRadius: 8,
      titleColor: '#fff',
      titleFont: { family: 'inherit' },
      callbacks: {
        title: (ctx) => `${labels[ctx[0].dataIndex]}: ${ctx[0].parsed.x.toFixed(2)}`,
        label: () => null
      }
    }
  }
})

export { TestQuestions, riasecRatingScale, bigFiveRatingScale, traitInfo, getChartData, getChartOptions };