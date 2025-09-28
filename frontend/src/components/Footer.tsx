/**
 * Footer component with company info, links, and social media
 * Responsive layout with organized sections
 */

import { Link } from "react-router-dom";
import { BookOpen, Mail, Linkedin, Instagram } from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary/30 border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand section */}
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center space-x-2 mb-4 group">
              <BookOpen className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">
                guide2smart AI
              </span>
            </Link>
            <p className="text-muted-foreground text-sm max-w-md leading-relaxed">
              Transform your study materials into interactive summaries, flashcards, and quizzes. 
              Powered by AI to help students learn more effectively and efficiently.
            </p>
            <div className="flex space-x-4 mt-6">
              {/* X (Twitter) logo */}
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <a
                      href="https://x.com/" target="_blank" rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors"
                      aria-label="X"
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><path d="M17.5 3h3.5l-7.5 9.5L21 21h-3.5l-5-6.5L7 21H3.5l7.5-9.5L3 3h3.5l5 6.5L17.5 3z"/></svg>
                    </a>
                  </TooltipTrigger>
                  <TooltipContent>Follow us on X</TooltipContent>
                </Tooltip>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <a
                      href="https://www.tiktok.com/" target="_blank" rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors"
                      aria-label="TikTok"
                    >
                      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5"><path d="M21.5 7.5v2.1c-1.2 0-2.3-.2-3.3-.7v6.6c0 3.1-2.5 5.6-5.6 5.6s-5.6-2.5-5.6-5.6 2.5-5.6 5.6-5.6c.2 0 .4 0 .6.1v2.2c-.2 0-.4-.1-.6-.1-1.9 0-3.4 1.5-3.4 3.4s1.5 3.4 3.4 3.4 3.4-1.5 3.4-3.4V2.5h2.2c.1 2.2 1.8 4 4 4z"/></svg>
                    </a>
                  </TooltipTrigger>
                  <TooltipContent>Follow us on TikTok</TooltipContent>
                </Tooltip>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <a
                      href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors"
                      aria-label="Instagram"
                    >
                      <Instagram className="h-5 w-5" />
                    </a>
                  </TooltipTrigger>
                  <TooltipContent>Follow us on Instagram</TooltipContent>
                </Tooltip>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <a
                      href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors"
                      aria-label="LinkedIn"
                    >
                      <Linkedin className="h-5 w-5" />
                    </a>
                  </TooltipTrigger>
                  <TooltipContent>Connect with us on LinkedIn</TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
          </div>

          {/* Navigation links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Platform</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/studyprep"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Study Prep
                </Link>
              </li>
              <li>
                <Link
                  to="/summary"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Summaries
                </Link>
              </li>
              <li>
                <Link
                  to="/flashcards"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Flashcards
                </Link>
              </li>
              <li>
                <Link
                  to="/quiz"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Quizzes
                </Link>
              </li>
            </ul>
          </div>

          {/* Company links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Company</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/aboutus"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/contactus"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Contact
                </Link>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom section */}
        <div className="mt-8 pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-muted-foreground">
              © {currentYear} guide2smart AI. All rights reserved.
            </p>
            <div className="flex items-center space-x-4">
              <a
                href="mailto:hello@guide2smart.ai"
                className="flex items-center space-x-2 text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                <Mail className="h-4 w-4" />
                <span>hello@guide2smart.ai</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}