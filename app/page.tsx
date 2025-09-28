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
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Enhanced Hero Section */}
      <section className="relative overflow-hidden py-16 sm:py-24 lg:py-32 px-4" aria-labelledby="hero-title">
        {/* Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/20 via-purple-600/10 to-pink-600/20 dark:from-indigo-900/30 dark:via-purple-900/20 dark:to-pink-900/30 animate-gradient-xy"></div>
        
        {/* Floating Elements */}
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-blue-500 rounded-full animate-pulse opacity-60"></div>
        <div className="absolute top-1/3 right-1/3 w-3 h-3 bg-purple-500 rounded-full animate-pulse opacity-40 delay-1000"></div>
        <div className="absolute bottom-1/4 left-1/3 w-1 h-1 bg-pink-500 rounded-full animate-pulse opacity-50 delay-500"></div>
        
        <div className="relative z-10 max-w-6xl mx-auto text-center">
          {/* Top Navigation */}
          <div className="absolute -top-8 right-0 sm:-top-12">
            <div className="flex items-center gap-2 sm:gap-3">
              <AuthButtons />
              <ThemeToggle />
            </div>
          </div>

          {/* Main Content */}
          <div className="flex flex-col items-center mb-8">
            <div className="relative mb-6">
              <div className="absolute -inset-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl blur-lg opacity-20 animate-pulse"></div>
              <Image
                src="/codeguide-logo.png"
                alt="Social Metrics Hub Logo"
                width={80}
                height={80}
                className="relative rounded-2xl w-20 h-20 sm:w-24 sm:h-24 shadow-2xl"
              />
            </div>
            
            <h1 id="hero-title" className="text-4xl sm:text-5xl lg:text-7xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-6 leading-tight">
              Social Metrics Hub
            </h1>
            
            <div className="max-w-3xl mx-auto mb-8">
              <p className="text-xl sm:text-2xl text-muted-foreground mb-4 leading-relaxed">
                Transform your social media data into actionable insights
              </p>
              <p className="text-lg sm:text-xl text-muted-foreground/80 max-w-2xl mx-auto leading-relaxed">
                Track performance, analyze trends, and make data-driven decisions with our comprehensive social media analytics platform
              </p>
            </div>
          </div>

          {/* Enhanced CTA Section */}
          <div className="flex flex-col items-center gap-6 mb-12">
            <HeroAuthButtons />
            
            {/* Feature Pills */}
            <div className="flex flex-wrap justify-center gap-3 text-sm" role="list" aria-label="Key Features">
              <div className="flex items-center gap-2 px-4 py-2 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 rounded-full" role="listitem">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" aria-hidden="true"></div>
                Real-time Analytics
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded-full" role="listitem">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" aria-hidden="true"></div>
                Multi-Platform Support
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300 rounded-full" role="listitem">
                <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse" aria-hidden="true"></div>
                Custom Reports
              </div>
            </div>
          </div>

          {/* Dashboard Preview */}
          <div className="mt-16 max-w-4xl mx-auto">
            <div className="relative bg-gradient-to-br from-white/80 to-white/60 dark:from-gray-800/80 dark:to-gray-900/60 backdrop-blur-sm rounded-2xl p-6 shadow-2xl border border-white/20 dark:border-gray-700/50">
              {/* Dashboard Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>
                <div className="text-sm font-medium text-muted-foreground">Social Metrics Dashboard</div>
              </div>
              
              {/* Dashboard Content */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-800/30 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-blue-800 dark:text-blue-300">Engagement</span>
                    <span className="text-xs text-blue-600 dark:text-blue-400">+12%</span>
                  </div>
                  <div className="text-2xl font-bold text-blue-900 dark:text-blue-200">87.3%</div>
                  <div className="w-full bg-blue-200 dark:bg-blue-700 rounded-full h-2 mt-2">
                    <div className="bg-blue-600 dark:bg-blue-400 h-2 rounded-full" style={{width: '87.3%'}}></div>
                  </div>
                </div>
                
                <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/30 dark:to-purple-800/30 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-purple-800 dark:text-purple-300">Reach</span>
                    <span className="text-xs text-purple-600 dark:text-purple-400">+28%</span>
                  </div>
                  <div className="text-2xl font-bold text-purple-900 dark:text-purple-200">24.7K</div>
                  <div className="w-full bg-purple-200 dark:bg-purple-700 rounded-full h-2 mt-2">
                    <div className="bg-purple-600 dark:bg-purple-400 h-2 rounded-full" style={{width: '75%'}}></div>
                  </div>
                </div>
                
                <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/30 dark:to-green-800/30 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-green-800 dark:text-green-300">Growth</span>
                    <span className="text-xs text-green-600 dark:text-green-400">+45%</span>
                  </div>
                  <div className="text-2xl font-bold text-green-900 dark:text-green-200">+1.2K</div>
                  <div className="w-full bg-green-200 dark:bg-green-700 rounded-full h-2 mt-2">
                    <div className="bg-green-600 dark:bg-green-400 h-2 rounded-full" style={{width: '92%'}}></div>
                  </div>
                </div>
              </div>
              
              {/* Chart Visualization */}
              <div className="bg-gray-50 dark:bg-gray-800/50 rounded-xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium text-muted-foreground">Weekly Performance</span>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    <span className="text-xs text-muted-foreground">This Week</span>
                    <div className="w-3 h-3 bg-purple-500 rounded-full ml-2"></div>
                    <span className="text-xs text-muted-foreground">Last Week</span>
                  </div>
                </div>
                <div className="flex items-end justify-between h-20 gap-1">
                  {[65, 80, 45, 90, 70, 85, 95].map((height, i) => (
                    <div key={i} className="flex flex-col items-center gap-1">
                      <div 
                        className="w-6 bg-gradient-to-t from-blue-500 to-blue-400 rounded-t transition-all duration-500 hover:from-blue-600 hover:to-blue-500"
                        style={{height: `${height}%`}}
                      ></div>
                      <div className="text-xs text-muted-foreground">{['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl mx-auto mt-12" role="region" aria-label="Platform Statistics">
            <div className="text-center" role="group" aria-label="Posts Analyzed">
              <div className="text-2xl sm:text-3xl font-bold text-blue-600 dark:text-blue-400">10M+</div>
              <div className="text-sm text-muted-foreground">Posts Analyzed</div>
            </div>
            <div className="text-center" role="group" aria-label="Active Users">
              <div className="text-2xl sm:text-3xl font-bold text-purple-600 dark:text-purple-400">50K+</div>
              <div className="text-sm text-muted-foreground">Active Users</div>
            </div>
            <div className="text-center" role="group" aria-label="Platform Uptime">
              <div className="text-2xl sm:text-3xl font-bold text-pink-600 dark:text-pink-400">99.9%</div>
              <div className="text-sm text-muted-foreground">Uptime</div>
            </div>
          </div>
        </div>
      </section>

      <main className="container mx-auto px-4 sm:px-6 pb-12 sm:pb-8 max-w-5xl">
        {/* Project Overview */}
        <div className="text-center mb-8">
          <div className="text-4xl sm:text-5xl mb-2">🚀</div>
          <div className="font-bold text-lg sm:text-xl mb-2">Modern Full-Stack Starter</div>
          <div className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto">
            This project includes everything you need to build a modern web application with TypeScript, 
            authentication, database integration, and a beautiful UI component library.
          </div>
        </div>

        {/* Tech Stack Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {/* Frontend */}
          <Card className="p-4 sm:p-6 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/10 dark:to-indigo-900/10 border-blue-200/50 dark:border-blue-700/30">
            <div className="flex items-center gap-3 mb-3">
              <Globe className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              <h3 className="font-semibold text-lg">Frontend</h3>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• <strong>Next.js 15</strong> - React framework with App Router</li>
              <li>• <strong>React 19</strong> - Latest React with concurrent features</li>
              <li>• <strong>TypeScript</strong> - Type-safe development</li>
              <li>• <strong>Turbopack</strong> - Fast bundling and dev server</li>
            </ul>
          </Card>

          {/* UI & Styling */}
          <Card className="p-4 sm:p-6 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/10 dark:to-pink-900/10 border-purple-200/50 dark:border-purple-700/30">
            <div className="flex items-center gap-3 mb-3">
              <Palette className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              <h3 className="font-semibold text-lg">UI & Styling</h3>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• <strong>Tailwind CSS 4</strong> - Utility-first CSS framework</li>
              <li>• <strong>Radix UI</strong> - Accessible component primitives</li>
              <li>• <strong>Lucide Icons</strong> - Beautiful icon library</li>
              <li>• <strong>Dark Mode</strong> - Built-in theme switching</li>
            </ul>
          </Card>

          {/* Authentication */}
          <Card className="p-4 sm:p-6 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/10 dark:to-emerald-900/10 border-green-200/50 dark:border-green-700/30">
            <div className="flex items-center gap-3 mb-3">
              <Shield className="w-6 h-6 text-green-600 dark:text-green-400" />
              <h3 className="font-semibold text-lg">Authentication</h3>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• <strong>Better Auth</strong> - Modern auth solution</li>
              <li>• <strong>Session Management</strong> - Secure user sessions</li>
              <li>• <strong>Type Safety</strong> - Fully typed auth hooks</li>
              <li>• <strong>Multiple Providers</strong> - Social login support</li>
            </ul>
          </Card>

          {/* Database */}
          <Card className="p-4 sm:p-6 bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-900/10 dark:to-blue-900/10 border-cyan-200/50 dark:border-cyan-700/30">
            <div className="flex items-center gap-3 mb-3">
              <Database className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />
              <h3 className="font-semibold text-lg">Database</h3>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• <strong>PostgreSQL</strong> - Robust relational database</li>
              <li>• <strong>Drizzle ORM</strong> - Type-safe database toolkit</li>
              <li>• <strong>Docker Setup</strong> - Containerized development</li>
              <li>• <strong>Migrations</strong> - Schema version control</li>
            </ul>
          </Card>

          {/* Development */}
          <Card className="p-4 sm:p-6 bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-900/10 dark:to-red-900/10 border-orange-200/50 dark:border-orange-700/30">
            <div className="flex items-center gap-3 mb-3">
              <Code className="w-6 h-6 text-orange-600 dark:text-orange-400" />
              <h3 className="font-semibold text-lg">Development</h3>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• <strong>ESLint</strong> - Code linting and formatting</li>
              <li>• <strong>Hot Reload</strong> - Instant development feedback</li>
              <li>• <strong>Docker</strong> - Consistent dev environment</li>
              <li>• <strong>npm Scripts</strong> - Automated workflows</li>
            </ul>
          </Card>

          {/* Components */}
          <Card className="p-4 sm:p-6 bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-900/10 dark:to-purple-900/10 border-indigo-200/50 dark:border-indigo-700/30">
            <div className="flex items-center gap-3 mb-3">
              <Package className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
              <h3 className="font-semibold text-lg">Components</h3>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• <strong>Form Handling</strong> - React Hook Form + Zod</li>
              <li>• <strong>Data Visualization</strong> - Recharts integration</li>
              <li>• <strong>Date Pickers</strong> - Beautiful date components</li>
              <li>• <strong>Notifications</strong> - Toast and alert systems</li>
            </ul>
          </Card>
        </div>

        {/* Getting Started */}
        <Card className="p-6 bg-gradient-to-r from-slate-50 to-gray-50 dark:from-slate-900/50 dark:to-gray-900/50">
          <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
            <Zap className="w-5 h-5 text-yellow-500" />
            Quick Start
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-2">Development</h4>
              <div className="bg-black/5 dark:bg-white/5 rounded-lg p-3 font-mono text-sm">
                <div>npm install</div>
                <div>npm run db:dev</div>
                <div>npm run dev</div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Production</h4>
              <div className="bg-black/5 dark:bg-white/5 rounded-lg p-3 font-mono text-sm">
                <div>npm run build</div>
                <div>npm run start</div>
                <div>npm run docker:up</div>
              </div>
            </div>
          </div>
        </Card>
      </main>
    </div>
  );
}
