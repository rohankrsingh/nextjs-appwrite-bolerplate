import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Zap, Shield, Rocket } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-950 dark:via-slate-900 dark:to-indigo-950">
      <div className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <div className="flex flex-col items-center justify-center min-h-[80vh] text-center space-y-8">
          <div className="inline-flex items-center rounded-full border bg-white/50 backdrop-blur-sm px-4 py-2 text-sm shadow-sm">
            <Zap className="h-4 w-4 mr-2 text-yellow-500" />
            <span className="font-medium">Fast. Secure. Production-Ready.</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 dark:from-slate-100 dark:via-blue-100 dark:to-indigo-100 bg-clip-text text-transparent max-w-4xl">
            Build Your Next Big Idea Faster
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl leading-relaxed">
            A production-ready Next.js boilerplate with authentication, beautiful UI components, and everything you need for your next hackathon or MVP.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Link href="/signup">
              <Button size="lg" className="text-lg px-8 py-6 shadow-lg hover:shadow-xl transition-all">
                Get Started
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline" className="text-lg px-8 py-6 border-2">
                Login
              </Button>
            </Link>
          </div>

          {/* Features */}
          <div className="grid md:grid-cols-3 gap-6 pt-16 max-w-4xl">
            <div className="flex flex-col items-center text-center p-6 rounded-lg bg-white/50 backdrop-blur-sm shadow-md hover:shadow-lg transition-shadow">
              <Shield className="h-12 w-12 text-blue-600 mb-4" />
              <h3 className="text-lg font-semibold mb-2">Secure Auth</h3>
              <p className="text-sm text-muted-foreground">
                Built-in authentication with Appwrite and protected routes
              </p>
            </div>

            <div className="flex flex-col items-center text-center p-6 rounded-lg bg-white/50 backdrop-blur-sm shadow-md hover:shadow-lg transition-shadow">
              <Rocket className="h-12 w-12 text-indigo-600 mb-4" />
              <h3 className="text-lg font-semibold mb-2">Ready to Deploy</h3>
              <p className="text-sm text-muted-foreground">
                TypeScript, Tailwind CSS, and shadcn/ui components included
              </p>
            </div>

            <div className="flex flex-col items-center text-center p-6 rounded-lg bg-white/50 backdrop-blur-sm shadow-md hover:shadow-lg transition-shadow">
              <Zap className="h-12 w-12 text-yellow-600 mb-4" />
              <h3 className="text-lg font-semibold mb-2">Fast Development</h3>
              <p className="text-sm text-muted-foreground">
                Reusable components and layouts optimized for rapid iteration
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
