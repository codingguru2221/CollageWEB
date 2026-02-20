
import { features } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/card";
import { Microscope, Globe, Briefcase } from "lucide-react";

const iconMap = {
  Microscope: Microscope,
  Globe: Globe,
  Briefcase: Briefcase
};

export default function Features() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-4">
            Why Choose Bhopal Institute of Technology and Science?
          </h2>
          <p className="text-slate-600 text-lg">
            We provide an environment that fosters technical excellence and innovation in engineering and science.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = iconMap[feature.icon as keyof typeof iconMap];
            return (
              <Card key={index} className="border-none shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden group">
                <CardContent className="p-8 flex flex-col items-center text-center space-y-4">
                  <div className="h-16 w-16 rounded-2xl bg-primary/5 flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                    <Icon className="h-8 w-8 text-primary group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 font-serif">
                    {feature.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
