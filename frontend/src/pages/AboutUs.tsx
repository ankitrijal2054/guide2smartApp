/**
 * About Us page with company information, mission, and team
 * Professional layout with modern design elements
 */

import { useNavigate } from "react-router-dom";
import { ArrowLeft, BookOpen, Users, Target, Zap, Heart, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function AboutUs() {
  const navigate = useNavigate();

  const values = [
    {
      title: "Student-First",
      description: "Every feature we build is designed with students' learning needs at the center. We understand the challenges of modern education.",
      icon: Heart,
      color: "text-red-600",
      bgColor: "bg-red-50 dark:bg-red-950/20"
    },
    {
      title: "AI-Powered",
      description: "We leverage cutting-edge artificial intelligence to make learning more effective, personalized, and accessible for everyone.",
      icon: Zap,
      color: "text-yellow-600",
      bgColor: "bg-yellow-50 dark:bg-yellow-950/20"
    },
    {
      title: "Quality Education",
      description: "We believe quality education should be accessible to all. Our tools help democratize learning by making study resources available to everyone.",
      icon: Award,
      color: "text-blue-600",
      bgColor: "bg-blue-50 dark:bg-blue-950/20"
    }
  ];

  const stats = [
    { label: "Students Helped", value: "10,000+", description: "Learners using our platform" },
    { label: "Study Sessions", value: "50,000+", description: "Interactive learning sessions" },
    { label: "Success Rate", value: "95%", description: "Student satisfaction score" },
    { label: "Global Reach", value: "30+", description: "Countries worldwide" }
  ];

  return (
    <div className="min-h-screen bg-background snap-y snap-mandatory overflow-y-scroll">
      {/* Header Section */}
      <section className="min-h-screen snap-start flex items-center">
        <div className="container mx-auto px-4 w-full">
          <div className="max-w-4xl mx-auto">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/', { state: { from: 'AboutUs' } })}
              className="flex items-center space-x-2 mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </Button>
            
            <div className="text-center">
              <Badge variant="outline" className="mb-4">
                About Guide2Smart AI
              </Badge>
              
              <h1 className="text-3xl md:text-4xl font-bold mb-4">
                Transforming Education with AI
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
                We're on a mission to make learning more effective and accessible through 
                intelligent study tools powered by artificial intelligence.
              </p>

              {/* Mission Card */}
              <Card className="bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20 max-w-3xl mx-auto">
                <CardHeader className="text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Target className="w-8 h-8 text-primary" />
                  </div>
                  <CardTitle className="text-2xl">Our Mission</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-lg leading-relaxed">
                    To empower students worldwide with AI-driven study tools that transform how they learn, 
                    retain information, and succeed academically. We believe that everyone deserves access 
                    to personalized, effective learning experiences that adapt to their unique needs and 
                    learning styles.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="min-h-screen snap-start bg-secondary/30 flex items-center">
        <div className="container mx-auto px-4 w-full">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">Our Values</h2>
              <p className="text-lg text-muted-foreground">
                The principles that guide everything we do
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {values.map((value, index) => (
                <Card key={index} className="hover:shadow-lg transition-all duration-300">
                  <CardHeader>
                    <div className={`w-14 h-14 ${value.bgColor} rounded-lg flex items-center justify-center mb-4`}>
                      <value.icon className={`w-7 h-7 ${value.color}`} />
                    </div>
                    <CardTitle className="text-xl">{value.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base leading-relaxed">
                      {value.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats & Story Section */}
      <section className="min-h-screen snap-start flex items-center">
        <div className="container mx-auto px-4 w-full">
          <div className="max-w-4xl mx-auto">
            {/* Stats */}
            <div className="text-center mb-16">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">Impact by Numbers</h2>
              <p className="text-lg text-muted-foreground mb-8">
                See how we're making a difference in education
              </p>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
                {stats.map((stat, index) => (
                  <Card key={index} className="text-center hover:shadow-lg transition-all duration-300">
                    <CardContent className="pt-6">
                      <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
                      <div className="font-semibold text-foreground mb-1">{stat.label}</div>
                      <div className="text-sm text-muted-foreground">{stat.description}</div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Story */}
            <Card>
              <CardHeader>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <BookOpen className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-2xl">Our Story</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4 text-base leading-relaxed">
                <p>
                  Guide2Smart AI was born from a simple observation: students spend countless hours 
                  creating study materials, often in inefficient ways that don't match how the brain 
                  actually learns and retains information.
                </p>
                <p>
                  Founded by a team of educators, technologists, and cognitive scientists, we recognized 
                  that artificial intelligence could revolutionize the study process. Instead of students 
                  spending hours making flashcards or summarizing content manually, AI could generate 
                  personalized, scientifically-backed study materials in seconds.
                </p>
                <p>
                  Today, thousands of students worldwide use Guide2Smart AI to study more effectively, 
                  save time, and achieve better academic outcomes. We're just getting started on our 
                  mission to transform education through intelligent technology.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Team & CTA Section */}
      <section className="min-h-screen snap-start bg-primary/5 flex items-center">
        <div className="container mx-auto px-4 w-full">
          <div className="max-w-4xl mx-auto">
            {/* Team */}
            <div className="text-center mb-16">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">Meet Our Team</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Passionate educators and technologists working to transform learning
              </p>

              <Card className="mb-16">
                <CardContent className="pt-6">
                  <div className="text-center">
                    <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Users className="w-10 h-10 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">Growing Team</h3>
                    <p className="text-muted-foreground max-w-2xl mx-auto mb-4">
                      We're a diverse team of educators, AI engineers, UX designers, and student advocates 
                      from around the world. United by our passion for education, we work remotely while 
                      staying connected through our shared mission of making learning better for everyone.
                    </p>
                    <div>
                      <Badge variant="secondary">Remote-First</Badge>
                      <Badge variant="secondary" className="ml-2">Global Team</Badge>
                      <Badge variant="secondary" className="ml-2">Education-Focused</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* CTA */}
            <div className="text-center">
              <Card className="bg-background/80 border-primary/20">
                <CardContent className="pt-8 pb-8">
                  <h2 className="text-2xl font-bold mb-4">Join Our Mission</h2>
                  <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
                    Ready to experience the future of studying? Join thousands of students who are 
                    already learning smarter with AI-powered tools.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button 
                      onClick={() => navigate('/studyprep', { state: { from: 'AboutUs' } })}
                      size="lg"
                      className="flex items-center space-x-2"
                    >
                      <BookOpen className="w-5 h-5" />
                      <span>Start Learning</span>
                    </Button>
                    <Button 
                      variant="outline"
                      onClick={() => navigate('/contactus', { state: { from: 'AboutUs' } })}
                      size="lg"
                      className="flex items-center space-x-2"
                    >
                      <Users className="w-5 h-5" />
                      <span>Contact Us</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}