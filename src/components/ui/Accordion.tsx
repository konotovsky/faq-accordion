import { useState } from "react";
import iconPlus from "/images/icon-plus.svg";
import iconMinus from "/images/icon-minus.svg";
import clsx from "clsx";

export interface AccordionItem {
  id: number;
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionItem[];
}

export default function Accordion({ items }: AccordionProps) {
  const [isOpenId, setIsOpenId] = useState<number | null>(1);

  const handleOpen = (id: number) => {
    setIsOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <ul className="divide-y divide-purple-100 [&>*:first-child]:pb-6 [&>*:last-child]:pt-6 [&>*:not(:first-child):not(:last-child)]:py-6">
      {items.map((item) => (
        <li
          key={item.id}
          onClick={() => handleOpen(item.id)}
          className="group cursor-pointer text-purple-950"
        >
          <button
            className="flex w-full cursor-pointer items-center justify-between gap-6 text-left"
            aria-expanded={isOpenId === item.id}
          >
            <h2
              className={clsx(
                "font-work-sans text-base font-semibold transition-colors duration-200 md:text-[18px] md:leading-[21px]",
                {
                  "text-violet-600": isOpenId === item.id,
                  "group-hover:text-violet-600": isOpenId !== item.id,
                },
              )}
            >
              {item.question}
            </h2>
            <img
              className="min-h-[30px] min-w-[30px]"
              src={isOpenId === item.id ? iconMinus : iconPlus}
              alt="Open icon"
            />
          </button>
          <p
            className={clsx(
              "font-work-sans overflow-hidden text-sm leading-[150%] text-purple-600 transition-all duration-300 md:text-base md:leading-6",
              {
                "max-h-96 pt-6 opacity-100": isOpenId === item.id,
                "max-h-0 pt-0 opacity-0": isOpenId !== item.id,
              },
            )}
          >
            {item.answer}
          </p>
        </li>
      ))}
    </ul>
  );
}
