
import { stats } from "@/lib/data";

export default function Stats() {
  return (
    <section className="py-20 bg-primary text-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-white/10">
          {stats.map((stat, index) => (
            <div key={index} className="px-4 space-y-2">
              <div className="text-4xl md:text-5xl font-serif font-bold text-secondary">
                {stat.value}
              </div>
              <div className="text-sm md:text-base text-white/80 font-medium uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
