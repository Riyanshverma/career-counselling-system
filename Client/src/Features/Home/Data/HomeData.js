import { Brain, Database, Map, Bot, TrendingUp } from "lucide-react";
import { assessmentImg, roadMapImg, careerMappingImg } from "@/Assets";

const problemSteps = [
  {
    title: "Blind Career Choices",
    text:
      "Only 1 in 10 students in India receives professional career guidance. Most choose their paths blindly, relying on family, peers, or trends instead of their own strengths and interests.",
    span: 2,
  },
  {
    title: "Widespread Confusion",
    text:
      "Over 70% of students and professionals feel uncertain about their career path, and 88% admit being “confused” about future choices, especially after board exams.",
    span: 1,
  },
  {
    title: "Limited Awareness of Opportunities",
    text:
      "93% of Indian students know only 7 to 10 traditional careers, while there are 250+ paths and 5,000+ job types. Most never hear about emerging fields in school.",
    span: 1,
  },
  {
    title: "Regret and Misalignment",
    text:
      "90% of young people end up in the wrong career track due to lack of guidance, leading to regret and feeling “stuck” or burned out within a few years.",
    span: 2,
  },
];

const solutionSteps = [
  {
    step: "01",
    title: "Instant Clarity with Assessment",
    content: "Take a quick psychometric test and get career matches that fit your interests.",
    image: assessmentImg
  },
  {
    step: "02",
    title: "Compare and Personalize Your Path",
    content: "See multiple career options, compare roadmaps, and customize yours to fit.",
    image: roadMapImg,
  },
  {
    step: "03",
    title: "Refine with AI Guidance",
    content: "Chat with our career assistant to ask questions and get a clear, actionable roadmap.",
    image: careerMappingImg,
  },
];

const howItWorksSteps = [
  {
    step: 1,
    title: "Take the Assessment",
    description: "Answer science-backed questions about your personality, interests, and strengths in just 12-15 minutes. No preparation needed—just be yourself and let us understand what makes you unique.",
    buttonText: "Start Assessment",
  },
  {
    step: 2,
    title: "Get Your Career Matches",
    description: "Instantly receive a ranked list of career paths tailored to your unique profile. Explore detailed descriptions, growth outlook, and salary ranges for each career option that aligns with your strengths.",
    buttonText: "View Results",
  },
  {
    step: 3,
    title: "Explore Career Pathways",
    description: "View interactive roadmaps showing the skills, education, projects, and milestones you'll need for each career. Compare multiple paths side-by-side to find what fits your timeline and goals.",
    buttonText: "Explore Pathways",
  },
  {
    step: 4,
    title: "Chat with Your AI Assistant",
    description: "Ask questions, share concerns, or explore 'what if' scenarios. Your AI career assistant refines your roadmap in real-time based on your preferences, constraints, and feedback.",
    buttonText: "Start Chat",
  },
];

const featuresSteps = [
  {
    id: 1,
    title: "Comprehensive Psychometric Assessment",
    description: "Science-backed personality, interest, and aptitude testing that maps your unique profile in minutes—no coaching needed, just honest answers.",
    icon: Brain,
  },
  {
    id: 2,
    title: "250+ Career Paths Database",
    description: "Access detailed profiles for hundreds of careers across 40+ industries, from emerging tech roles to creative fields and skilled trades—far beyond the limited options most students know about.",
    icon: Database,
  },
  {
    id: 3,
    title: "Interactive Visual Roadmaps",
    description: "See your entire career journey as a clickable mind map: skills to learn, projects to build, colleges to target, and milestones to hit—all personalized to your chosen path.",
    icon: Map,
  },
  {
    id: 4,
    title: "AI Career Chatbot",
    description: "Ask questions, explore 'what if' scenarios, and get instant answers 24/7. The chatbot refines your plan based on your concerns, timeline, and real-world constraints.",
    icon: Bot,
  },
  {
    id: 5,
    title: "Skill Gap Analysis & Learning Resources",
    description: "Identify exactly what you need to learn and get curated course recommendations, certifications, and free resources to close the gap fast.",
    icon: TrendingUp,
  },
];

export { problemSteps, solutionSteps, howItWorksSteps, featuresSteps }