export type Faq = {
  question: string;
  answer: string;
};

export const serviceFaqs: Faq[] = [
  {
    question: "How does pricing work?",
    answer:
      "Pricing depends on the equipment and the scope of work. We talk it through on the free discovery call, so you have a clear idea of the cost before you commit to anything.",
  },
  {
    question: "Which service do I need?",
    answer:
      "You don't need to know before you get in touch. Describe the problem on the discovery call, and we'll recommend the right mix of diagnostics, repair, maintenance, or advice.",
  },
  {
    question: "Do you offer remote consulting and training?",
    answer:
      "Yes. Consulting, training, and technical advisory can be delivered remotely. Hands-on repair and maintenance depend on the equipment and its location, which we confirm on the call.",
  },
  {
    question: "Can you work on equipment that is out of warranty?",
    answer:
      "Yes. Out-of-warranty equipment and hard-to-replace boards are some of the most common reasons clients get in touch.",
  },
  {
    question: "Where are you based?",
    answer:
      "Concept Engineering is based in Collingswood, NJ. Ask on the discovery call about on-site work in your area.",
  },
];

export const aiFaqs: Faq[] = [
  {
    question: "Does AI make the final call on my equipment?",
    answer:
      "No. AI and automation narrow down the likely faults. An experienced engineer reviews every finding and decides what gets repaired and how.",
  },
  {
    question: "How does AI make diagnostics faster?",
    answer:
      "It handles the repetitive early work: organizing symptoms, logs, and test data, then comparing them against known failure patterns. The engineer starts from a short list of likely causes instead of a blank page.",
  },
  {
    question: "What information should I have ready?",
    answer:
      "The equipment make and model, what it is or isn't doing, any error codes or logs, and when the problem started. Photos or short videos help too.",
  },
  {
    question: "Will I get a written report?",
    answer:
      "Yes. Every diagnostic ends with a written summary of the cause of failure and the recommended next steps.",
  },
];
