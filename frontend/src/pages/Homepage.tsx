/**
 * Homepage component with hero section, features, and how it works
 * Main landing page with call-to-action buttons and feature showcase
 */

import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { 
  BookOpen, 
  Brain, 
  Target, 
  Upload, 
  Sparkles, 
  Users,
  ArrowRight,
  CheckCircle,
  FileText,
  Zap
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function Homepage() {
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    // Scroll animation observer
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    const elements = document.querySelectorAll('.scroll-animate');
    elements.forEach((el) => observerRef.current?.observe(el));

    return () => {
      observerRef.current?.disconnect();
    };
  }, []);

  return (
    <div className="min-h-screen bg-background snap-y snap-mandatory overflow-y-scroll">
      {/* Hero Section */}
      <section className="relative overflow-hidden min-h-screen snap-start flex items-center">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />
        <div className="container mx-auto px-4 relative w-full">
          <div className="text-center max-w-4xl mx-auto">
            <Badge variant="secondary" className="mb-6 px-4 py-2 text-sm font-medium">
              <Sparkles className="w-4 h-4 mr-2" />
              Powered by AI
            </Badge>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-br from-foreground via-foreground to-foreground/80 bg-clip-text text-transparent">
              Guide2Smart AI
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed">
              Upload notes or describe a topic. Get summaries, flashcards, and quizzes — fast.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Button asChild size="lg" className="text-lg px-8 py-6 h-auto">
                <Link to="/studyprep" className="flex items-center space-x-2">
                  <BookOpen className="w-5 h-5" />
                  <span>Start Study Prep</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              
              <Button asChild variant="outline" size="lg" className="text-lg px-8 py-6 h-auto">
                <Link to="/interview-prep" className="flex items-center space-x-2">
                  <Users className="w-5 h-5" />
                  <span>Interview Prep</span>
                </Link>
              </Button>
            </div>

            <div className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-success" />
                <span>Free to use</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-success" />
                <span>AI-powered</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-success" />
                <span>Instant results</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="min-h-screen snap-start bg-secondary/30 flex items-center">
        <div className="container mx-auto px-4 w-full">
          <div className="text-center mb-16 scroll-animate">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Transform your study materials into interactive learning tools in three simple steps
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                step: "1",
                title: "Upload or Describe",
                description: "Upload your study materials (PDF, DOCX, TXT) or simply describe what you want to learn",
                icon: Upload
              },
              {
                step: "2",
                title: "AI Processing",
                description: "Our AI analyzes your content and generates comprehensive summaries, flashcards, and quizzes",
                icon: Brain
              },
              {
                step: "3",
                title: "Study & Practice",
                description: "Review summaries, practice with flashcards, and test your knowledge with interactive quizzes",
                icon: Target
              }
            ].map((item, index) => (
              <div key={index} className={`text-center scroll-animate stagger-${index + 1}`}>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <item.icon className="w-8 h-8 text-primary" />
                </div>
                <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 text-sm font-bold">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="min-h-screen snap-start flex items-center">
        <div className="container mx-auto px-4 w-full">
          <div className="text-center mb-16 scroll-animate">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Powerful Study Tools</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Everything you need to study effectively and retain information better
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                title: "AI Summaries",
                description: "Get concise, structured summaries that highlight key concepts and important details from your materials",
                icon: FileText,
                color: "text-blue-600",
                bgColor: "bg-blue-50 dark:bg-blue-950/20"
              },
              {
                title: "Smart Flashcards",
                description: "Interactive flashcards that help you memorize key concepts with spaced repetition techniques",
                icon: Brain,
                color: "text-purple-600",
                bgColor: "bg-purple-50 dark:bg-purple-950/20"
              },
              {
                title: "Practice Quizzes",
                description: "Test your understanding with automatically generated multiple-choice questions",
                icon: Target,
                color: "text-green-600",
                bgColor: "bg-green-50 dark:bg-green-950/20"
              }
            ].map((feature, index) => (
              <Card key={index} className={`hover:shadow-lg transition-all duration-300 hover:scale-105 scroll-animate stagger-${index + 1}`}>
                <CardHeader>
                  <div className={`w-14 h-14 ${feature.bgColor} rounded-lg flex items-center justify-center mb-4`}>
                    <feature.icon className={`w-7 h-7 ${feature.color}`} />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="min-h-screen snap-start bg-primary/5 flex items-center">
        <div className="container mx-auto px-4 text-center w-full">
          <div className="max-w-3xl mx-auto scroll-animate">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Transform Your Study Experience?
            </h2>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Join thousands of students who are already studying smarter with AI-powered tools
            </p>
            <Button asChild size="lg" className="text-lg px-8 py-6 h-auto">
              <Link to="/studyprep" className="flex items-center space-x-2">
                <Zap className="w-5 h-5" />
                <span>Get Started Now</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}