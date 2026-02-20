
import { news } from "@/lib/data";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NewsSection() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-end mb-12">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-4">
              Campus News & Events
            </h2>
            <p className="text-slate-600 text-lg">
              Stay updated with the latest happenings at Bhopal Institute of Technology and Science.
            </p>
          </div>
          <Button variant="ghost" className="hidden md:flex text-primary hover:text-primary/80 group">
            View All News <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {news.map((item) => (
            <Card key={item.id} className="border-none shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 group bg-white h-full flex flex-col">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <Badge className="absolute top-4 left-4 bg-white/90 text-primary hover:bg-white backdrop-blur-sm border-none shadow-sm">
                  {item.category}
                </Badge>
              </div>
              <CardHeader className="pb-2">
                <div className="flex items-center text-sm text-slate-500 mb-2">
                  <Calendar className="h-4 w-4 mr-2" />
                  {item.date}
                </div>
                <h3 className="text-xl font-bold font-serif text-slate-900 group-hover:text-primary transition-colors leading-tight line-clamp-2">
                  {item.title}
                </h3>
              </CardHeader>
              <CardContent className="flex-grow">
                {/* Optional summary could go here */}
              </CardContent>
              <CardFooter className="pt-0 pb-6">
                <span className="text-sm font-semibold text-primary group-hover:underline decoration-2 underline-offset-4 cursor-pointer">
                  Read Article
                </span>
              </CardFooter>
            </Card>
          ))}
        </div>
        
        <div className="mt-8 md:hidden text-center">
          <Button variant="outline" className="w-full">
            View All News
          </Button>
        </div>
      </div>
    </section>
  );
}
