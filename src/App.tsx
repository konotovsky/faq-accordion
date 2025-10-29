import Card from "./components/ui/Card";

const questions = [
  {
    id: 1,
    question: "What is Frontend Mentor, and how will it help me?",
    answer:
      "Frontend Mentor offers realistic coding challenges to help developers improve their frontend coding skills with projects in HTML, CSS, and JavaScript. It’s suitable for all levels and ideal for portfolio building.",
  },
  {
    id: 2,
    question: "Is Frontend Mentor free?",
    answer:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Obcaecati, omnis.",
  },
  {
    id: 3,
    question: "Can I use Frontend Mentor projects in my portfolio?",
    answer: "Lorem ipsum dolor sit amet.",
  },
  {
    id: 4,
    question: "How can I get help if I'm stuck on a challenge?",
    answer:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempora voluptate magnam ipsa saepe, numquam doloribus quae! Ratione necessitatibus consequatur harum.",
  },
];

export default function App() {
  return (
    <>
      <div className="absolute top-0 left-0 z-0 min-h-[232px] min-w-full bg-[url('/images/background-pattern-mobile.svg')] md:min-h-80 md:bg-[url('/images/background-pattern-desktop.svg')]"></div>
      <main className="relative z-10 flex min-h-screen items-center justify-center">
        <div className="container max-w-[375px] px-6 md:max-w-[600px] md:px-0">
          <Card questions={questions} />
        </div>
      </main>
    </>
  );
}
