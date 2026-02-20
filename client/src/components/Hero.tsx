
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroBg from "@/assets/campus-hero.png";

export default function Hero() {
  return (
    <div className="relative h-screen w-full overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 bg-slate-900/40 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 h-full flex flex-col justify-center items-start text-white pt-20">
        <div className="max-w-3xl space-y-6 animate-in slide-in-from-bottom-10 fade-in duration-700">
          <span className="inline-block py-1 px-3 rounded-full bg-secondary/90 text-primary font-bold text-xs uppercase tracking-wider mb-2">
            Admissions Open for 2026
          </span>
          <h1 className="text-5xl md:text-7xl font-serif font-bold leading-tight">
            Shaping the Future <br />
            <span className="text-secondary">of Engineering & Science</span>
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-xl leading-relaxed font-light">
            Join a community of innovators, engineers, and scientists. Discover your potential at Bhopal Institute of Technology and Science.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-white min-w-[160px] h-12 text-base">
              Explore Programs
            </Button>
            <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white/20 backdrop-blur-sm min-w-[160px] h-12 text-base group">
              Virtual Tour <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce hidden md:block text-white/70">
        <div className="w-6 h-10 border-2 border-current rounded-full flex justify-center p-1">
          <div className="w-1 h-2 bg-current rounded-full" />
        </div>
      </div>
    </div>
  );
}
