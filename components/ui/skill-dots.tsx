interface SkillDotsProps {
  level: number; // 1-5
  color?: "cyan" | "violet" | "mint";
}

export function SkillDots({ level, color = "cyan" }: SkillDotsProps) {
  const colors = {
    cyan: { filled: "bg-[#00D4FF]", empty: "bg-[#00D4FF]/20" },
    violet: { filled: "bg-[#7B2FFF]", empty: "bg-[#7B2FFF]/20" },
    mint: { filled: "bg-[#00FFB3]", empty: "bg-[#00FFB3]/20" },
  };

  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <div
          key={i}
          className={`w-2 h-2 rounded-full ${
            i < level ? colors[color].filled : colors[color].empty
          }`}
        />
      ))}
    </div>
  );
}
