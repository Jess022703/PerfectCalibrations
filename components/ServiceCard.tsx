import type { ReactNode } from "react";

interface ServiceCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  variant?: "compact" | "detailed";
}

export default function ServiceCard({ icon, title, description, variant = "compact" }: ServiceCardProps) {
  const isDetailed = variant === "detailed";

  return (
    <article
      className={`group relative h-full bg-white rounded-2xl border border-gray-100 card-depth transition-all duration-300 hover:-translate-y-1 flex flex-col overflow-hidden ${
        isDetailed ? "p-8" : "p-6"
      }`}
    >
      {/* Gold top accent bar */}
      <div
        className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl"
        style={{ background: "linear-gradient(90deg, #D4A843, #2D7DD2)" }}
      />

      {/* Icon */}
      <div
        className="w-12 h-12 rounded-lg flex items-center justify-center mb-5 flex-shrink-0"
        style={{ background: "linear-gradient(135deg, #0F2340, #1E3A5F)", color: "#D4A843" }}
      >
        {icon}
      </div>

      <h3 className={`font-bold text-[#0F2340] mb-3 ${isDetailed ? "text-xl" : "text-base"}`}>
        {title}
      </h3>

      <p className="text-gray-500 text-sm leading-relaxed flex-1">{description}</p>
    </article>
  );
}
