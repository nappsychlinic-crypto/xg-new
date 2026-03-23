"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe, Users, TrendingUp, Sparkles, Hash } from "lucide-react";
import { mockStore } from "@/services/mockData";

export default function CommunitiesLayout({ children }: { children: React.ReactNode }) {
  const communities = mockStore.getCommunities();
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-background pt-24 pb-12">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar Navigation */}
          <aside className="w-full lg:w-72 shrink-0">
            <div className="sticky top-28 space-y-8">
              
              {/* Main Nav */}
              <nav className="space-y-1">
                <Link
                  href="/communities"
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium ${
                    pathname === "/communities" 
                      ? "bg-primary text-primary-foreground shadow-md shadow-primary/20" 
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  <Sparkles className="h-5 w-5" />
                  Global Feed
                </Link>
                <Link
                  href="/communities/trending"
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium ${
                    pathname === "/communities/trending" 
                      ? "bg-primary/10 text-primary" 
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  <TrendingUp className="h-5 w-5" />
                  Trending Topics
                </Link>
              </nav>

              <hr className="border-border/60" />

              {/* Regions list */}
              <div>
                <h3 className="px-4 text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-2">
                  <Globe className="h-4 w-4" /> Regions
                </h3>
                <nav className="space-y-1">
                  {communities.map((community) => {
                    const isActive = pathname.startsWith(`/communities/${community.id}`);
                    return (
                      <Link
                        key={community.id}
                        href={`/communities/${community.id}`}
                        className={`flex items-center justify-between px-4 py-3 rounded-xl transition-all ${
                          isActive
                            ? "bg-muted text-foreground font-semibold"
                            : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                        }`}
                      >
                        <div className="flex items-center gap-3 truncate">
                          <Hash className="h-4 w-4 shrink-0 opacity-70" />
                          <span className="truncate">{community.name}</span>
                        </div>
                      </Link>
                    );
                  })}
                </nav>
              </div>

              {/* Community Stats Widget */}
              <div className="bg-gradient-to-br from-card to-muted/30 p-5 rounded-2xl border border-border/50 shadow-sm">
                <h4 className="font-semibold mb-2 flex items-center gap-2">
                  <Users className="h-4 w-4 text-primary" /> XareGrowth Network
                </h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Connect with over 100,000 verified founders and expansion experts globally.
                </p>
              </div>

            </div>
          </aside>

          {/* Main Feed Content */}
          <main className="flex-1 min-w-0">
            {children}
          </main>
          
        </div>
      </div>
    </div>
  );
}
