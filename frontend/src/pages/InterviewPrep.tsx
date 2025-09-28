/**
 * Interview Prep page - Coming soon placeholder with email notification
 * Future feature for AI-powered interview preparation
 */

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Users, Brain, Target, Mail, CheckCircle, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function InterviewPrep() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !email.includes('@')) {
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setIsSubmitted(true);
    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-background snap-y snap-mandatory overflow-y-scroll">
      {/* Header Section */}
      <section className="min-h-screen snap-start flex items-center">
        <div className="container mx-auto px-4 w-full">
          <div className="max-w-4xl mx-auto">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/', { state: { from: 'InterviewPrep' } })}
              className="flex items-center space-x-2 mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </Button>
            
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                  <Users className="w-8 h-8 text-primary" />
                </div>
              </div>
              
              <Badge variant="outline" className="mb-4">
                Coming Soon
              </Badge>
              
              <h1 className="text-3xl md:text-4xl font-bold mb-4">Interview Prep</h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
                AI-powered interview preparation is coming soon. Get personalized practice questions, 
                feedback, and tips to ace your next interview.
              </p>

              {/* Coming Soon Features */}
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  {
                    title: "Mock Interviews",
                    description: "Practice with AI-generated interview questions tailored to your field and experience level",
                    icon: Users,
                    color: "text-blue-600",
                    bgColor: "bg-blue-50 dark:bg-blue-950/20"
                  },
                  {
                    title: "Real-time Feedback",
                    description: "Get instant feedback on your answers, body language, and speaking pace",
                    icon: Brain,
                    color: "text-purple-600",
                    bgColor: "bg-purple-50 dark:bg-purple-950/20"
                  },
                  {
                    title: "Performance Analytics",
                    description: "Track your progress and identify areas for improvement with detailed analytics",
                    icon: Target,
                    color: "text-green-600",
                    bgColor: "bg-green-50 dark:bg-green-950/20"
                  }
                ].map((feature, index) => (
                  <Card key={index} className="hover:shadow-lg transition-all duration-300">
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
          </div>
        </div>
      </section>

      {/* Email Signup Section */}
      <section className="min-h-screen snap-start bg-secondary/30 flex items-center">
        <div className="container mx-auto px-4 w-full">
          <div className="max-w-4xl mx-auto">
            <div className="max-w-lg mx-auto">
              <Card>
                <CardHeader className="text-center">
                  <CardTitle className="text-xl">Get Notified When It's Ready</CardTitle>
                  <CardDescription>
                    Be the first to know when Interview Prep launches. We'll send you an email when it's available.
                  </CardDescription>
                </CardHeader>
                
                <CardContent>
                  {isSubmitted ? (
                    <Alert>
                      <CheckCircle className="h-4 w-4" />
                      <AlertDescription>
                        Thanks! We'll notify you at <strong>{email}</strong> when Interview Prep is ready.
                      </AlertDescription>
                    </Alert>
                  ) : (
                    <form onSubmit={handleEmailSubmit} className="space-y-4">
                      <div>
                        <Label htmlFor="email">Email Address</Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="your.email@example.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          required
                          className="mt-1"
                        />
                      </div>
                      
                      <Button 
                        type="submit" 
                        className="w-full" 
                        disabled={isSubmitting || !email}
                      >
                        {isSubmitting ? (
                          <>
                            <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
                            Signing up...
                          </>
                        ) : (
                          <>
                            <Mail className="w-4 h-4 mr-2" />
                            Notify Me
                          </>
                        )}
                      </Button>
                      
                      <p className="text-xs text-muted-foreground text-center">
                        We'll only email you about Interview Prep updates. No spam, ever.
                      </p>
                    </form>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Current Alternative */}
            <div className="mt-12 text-center">
              <Alert className="max-w-2xl mx-auto">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription className="text-left">
                  <strong>In the meantime:</strong> Use our Study Prep tools to prepare for technical interviews. 
                  Upload your computer science notes, coding concepts, or system design materials to create 
                  summaries, flashcards, and quizzes.
                </AlertDescription>
              </Alert>
              
              <div className="mt-6">
                <Button 
                onClick={() => navigate('/studyprep', { state: { from: 'InterviewPrep' } })}
                  size="lg"
                  className="flex items-center space-x-2"
                >
                  <Brain className="w-5 h-5" />
                  <span>Try Study Prep Now</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}