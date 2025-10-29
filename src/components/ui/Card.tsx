import type { AccordionItem } from "./Accordion";
import Accordion from "./Accordion";
import Logo from "./Logo";
import iconStar from "/images/icon-star.svg";

interface CardProps {
  questions: AccordionItem[];
}

export default function Card({ questions }: CardProps) {
  return (
    <div className="flex flex-col gap-6 rounded-lg bg-white p-6 shadow-[0_32px_56px_0_rgba(80,0,118,0.1)] md:gap-8 md:rounded-2xl md:p-10">
      <Logo iconSrc={iconStar} text="FAQs" />
      <Accordion items={questions} />
    </div>
  );
}
