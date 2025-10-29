interface LogoProps {
  iconSrc: string;
  text: string;
}

export default function Logo({ iconSrc, text }: LogoProps) {
  return (
    <div className="flex items-center gap-6">
      <img className="h-6 w-6 md:h-10 md:w-10" src={iconSrc} alt="Logo icon" />
      <h1 className="font-work-sans text-[32px] font-bold text-purple-950 md:text-[56px] md:leading-[66px]">
        {text}
      </h1>
    </div>
  );
}
