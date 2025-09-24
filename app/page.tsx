"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Code,
  Database,
  Shield,
  Zap,
  Globe,
  Palette,
  Package,
} from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { AuthButtons, HeroAuthButtons } from "@/components/auth-buttons";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900" role="main">
      {/* Hero Section */}
      <section className="text-center py-12 sm:py-16 relative px-4" aria-labelledby="hero-title">
        <div className="absolute top-4 right-4 sm:top-6 sm:right-6">
          <div className="flex items-center gap-2 sm:gap-3">
            <AuthButtons />
            <ThemeToggle />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-4">
          <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
            <Globe className="w-6 h-6 sm:w-7 sm:h-7 text-white" aria-hidden="true" />
          </div>
          <h1 id="hero-title" className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-blue-500 bg-clip-text text-transparent font-parkinsans leading-tight">
            Social Metrics Hub
          </h1>
        </div>
        <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto px-4 mb-8">
          Aggregate and analyze your social media metrics in one powerful dashboard. Track performance across platforms, visualize trends, and make data-driven decisions.
        </p>
        
        <HeroAuthButtons />
      </section>

      <main id="main-content" className="container mx-auto px-4 sm:px-6 pb-12 sm:pb-8 max-w-5xl" aria-label="Main content">
        {/* Project Overview */}
        <section className="text-center mb-8" aria-labelledby="overview-title">
          <div className="text-4xl sm:text-5xl mb-2" role="img" aria-label="Analytics chart icon">📊</div>
          <h2 id="overview-title" className="font-bold text-lg sm:text-xl mb-2">All Your Social Metrics in One Place</h2>
          <div className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto">
            Connect your social media accounts and get comprehensive analytics across all platforms. 
            Track engagement, monitor growth, and optimize your content strategy with powerful insights.
          </div>
        </section>

        {/* Features Grid */}
        <section aria-labelledby="features-title" className="mb-8">
          <h2 id="features-title" className="sr-only">Platform Features</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Multi-Platform Support */}
          <Card className="p-4 sm:p-6 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/10 dark:to-indigo-900/10 border-blue-200/50 dark:border-blue-700/30 hover:shadow-lg transition-shadow duration-300">
            <div className="flex items-center gap-3 mb-3">
              <Globe className="w-6 h-6 text-blue-600 dark:text-blue-400" aria-hidden="true" />
              <h3 className="font-semibold text-lg text-blue-900 dark:text-blue-100">Multi-Platform Support</h3>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• <strong>Instagram</strong> - Posts, Stories, Reels analytics</li>
              <li>• <strong>Twitter/X</strong> - Tweets, engagement metrics</li>
              <li>• <strong>LinkedIn</strong> - Professional network insights</li>
              <li>• <strong>Facebook</strong> - Page and post analytics</li>
            </ul>
          </Card>

          {/* Analytics & Insights */}
          <Card className="p-4 sm:p-6 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/10 dark:to-pink-900/10 border-purple-200/50 dark:border-purple-700/30">
            <div className="flex items-center gap-3 mb-3">
              <Palette className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              <h3 className="font-semibold text-lg">Analytics & Insights</h3>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• <strong>Real-time Data</strong> - Live metrics updates</li>
              <li>• <strong>Trend Analysis</strong> - Historical performance tracking</li>
              <li>• <strong>Audience Insights</strong> - Demographics and behavior</li>
              <li>• <strong>Content Performance</strong> - Post engagement analysis</li>
            </ul>
          </Card>

          {/* Data Security */}
          <Card className="p-4 sm:p-6 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/10 dark:to-emerald-900/10 border-green-200/50 dark:border-green-700/30">
            <div className="flex items-center gap-3 mb-3">
              <Shield className="w-6 h-6 text-green-600 dark:text-green-400" />
              <h3 className="font-semibold text-lg">Data Security</h3>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• <strong>Secure Connections</strong> - Encrypted API integrations</li>
              <li>• <strong>Privacy First</strong> - Your data stays yours</li>
              <li>• <strong>Regular Backups</strong> - Data safety guaranteed</li>
              <li>• <strong>GDPR Compliant</strong> - Privacy regulation compliance</li>
            </ul>
          </Card>

          {/* Dashboard */}
          <Card className="p-4 sm:p-6 bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-900/10 dark:to-blue-900/10 border-cyan-200/50 dark:border-cyan-700/30">
            <div className="flex items-center gap-3 mb-3">
              <Database className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />
              <h3 className="font-semibold text-lg">Unified Dashboard</h3>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• <strong>Customizable Views</strong> - Personalized dashboards</li>
              <li>• <strong>Interactive Charts</strong> - Visual data representation</li>
              <li>• <strong>Export Reports</strong> - PDF and CSV downloads</li>
              <li>• <strong>Mobile Responsive</strong> - Access anywhere, anytime</li>
            </ul>
          </Card>

          {/* Performance Tracking */}
          <Card className="p-4 sm:p-6 bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-900/10 dark:to-red-900/10 border-orange-200/50 dark:border-orange-700/30">
            <div className="flex items-center gap-3 mb-3">
              <Code className="w-6 h-6 text-orange-600 dark:text-orange-400" />
              <h3 className="font-semibold text-lg">Performance Tracking</h3>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• <strong>Growth Metrics</strong> - Follower and engagement tracking</li>
              <li>• <strong>Best Posting Times</strong> - Optimal scheduling insights</li>
              <li>• <strong>Hashtag Analysis</strong> - Trending tag discovery</li>
              <li>• <strong>Competitor Tracking</strong> - Benchmark against others</li>
            </ul>
          </Card>

          {/* Automation */}
          <Card className="p-4 sm:p-6 bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-900/10 dark:to-purple-900/10 border-indigo-200/50 dark:border-indigo-700/30">
            <div className="flex items-center gap-3 mb-3">
              <Package className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
              <h3 className="font-semibold text-lg">Smart Automation</h3>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• <strong>Scheduled Reports</strong> - Automated data delivery</li>
              <li>• <strong>Alert System</strong> - Important milestone notifications</li>
              <li>• <strong>Goal Tracking</strong> - Progress monitoring</li>
              <li>• <strong>Team Collaboration</strong> - Shared access and permissions</li>
            </ul>
          </Card>
        </div>

        {/* Get Started Today */}
        <Card className="p-6 bg-gradient-to-r from-slate-50 to-gray-50 dark:from-slate-900/50 dark:to-gray-900/50">
          <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
            <Zap className="w-5 h-5 text-yellow-500" />
            Get Started Today
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-2">For Content Creators</h4>
              <p className="text-sm text-muted-foreground mb-3">
                Track your growth across all platforms, understand your audience, and optimize your content strategy with data-driven insights.
              </p>
              <div className="bg-black/5 dark:bg-white/5 rounded-lg p-3 font-mono text-sm">
                <div>✓ Track engagement rates</div>
                <div>✓ Analyze audience demographics</div>
                <div>✓ Identify best posting times</div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-2">For Businesses</h4>
              <p className="text-sm text-muted-foreground mb-3">
                Monitor brand performance, track competitor metrics, and generate professional reports for stakeholders and clients.
              </p>
              <div className="bg-black/5 dark:bg-white/5 rounded-lg p-3 font-mono text-sm">
                <div>✓ Multi-account management</div>
                <div>✓ Competitor benchmarking</div>
                <div>✓ Export detailed reports</div>
              </div>
            </div>
          </div>
        </section>

        {/* Get Started Today */}
        <section aria-labelledby="get-started-title">
          <Card className="p-6 bg-gradient-to-r from-slate-50 to-gray-50 dark:from-slate-900/50 dark:to-gray-900/50">
            <h3 id="get-started-title" className="font-bold text-xl mb-4 flex items-center gap-2">
              <Zap className="w-5 h-5 text-yellow-500" aria-hidden="true" />
              Get Started Today
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-2">For Content Creators</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Track your growth across all platforms, understand your audience, and optimize your content strategy with data-driven insights.
                </p>
                <div className="bg-black/5 dark:bg-white/5 rounded-lg p-3 font-mono text-sm" role="list">
                  <div role="listitem">✓ Track engagement rates</div>
                  <div role="listitem">✓ Analyze audience demographics</div>
                  <div role="listitem">✓ Identify best posting times</div>
                </div>
              </div>
              <div>
                <h4 className="font-semibold mb-2">For Businesses</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Monitor brand performance, track competitor metrics, and generate professional reports for stakeholders and clients.
                </p>
                <div className="bg-black/5 dark:bg-white/5 rounded-lg p-3 font-mono text-sm" role="list">
                  <div role="listitem">✓ Multi-account management</div>
                  <div role="listitem">✓ Competitor benchmarking</div>
                  <div role="listitem">✓ Export detailed reports</div>
                </div>
              </div>
            </div>
          </Card>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 py-8 mt-12">
        <div className="container mx-auto px-4 sm:px-6 max-w-5xl text-center">
          <p className="text-sm text-muted-foreground">
            © 2024 Social Metrics Hub. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground mt-2">
            Empowering creators and businesses with comprehensive social media analytics.
          </p>
        </div>
      </footer>
    </div>
  );
}
