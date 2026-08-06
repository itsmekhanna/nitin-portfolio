interface SectionHeadingProps {
  title: string;
  subtitle: string;
}

export default function SectionHeading({
  title,
  subtitle,
}: SectionHeadingProps) {
  return (
    <div className="text-center mb-16">
      <p className="uppercase tracking-[6px] text-blue-400 text-sm">
        {subtitle}
      </p>

      <h2 className="mt-4 text-4xl md:text-5xl font-black text-white">
        {title}
      </h2>

      <div className="w-24 h-1 bg-blue-500 rounded-full mx-auto mt-6"></div>
    </div>
  );
}