"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, User, LayoutDashboard, LogOut } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";
import LoginDialog from "@/components/auth/LoginDialog";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
    DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";

const navLinks = [
    { label: "Home", path: "/" },
    { label: "About Us", path: "/about-us" },
    { label: "Growth AI", path: "/chat" },
    { label: "Knowledge Centre", path: "/knowledge-centre" },
    { label: "Communities", path: "/communities" },
    { label: "Prices", path: "/pricing" },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [mounted, setMounted] = useState(false);
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const { user, isAuthenticated, logout } = useAuth();
    const [loginOpen, setLoginOpen] = useState(false);

    useEffect(() => {
        setMounted(true);
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        const loginParam = searchParams.get("login");
        if (loginParam === "true" && !isAuthenticated) {
            setLoginOpen(true);
        }
    }, [searchParams, isAuthenticated]);

    return (
        <>
            <header
                className={cn(
                    "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
                    scrolled ? "bg-background/80 backdrop-blur-md border-b border-border/50 py-4" : "bg-transparent py-6"
                )}
            >
                <div className="container mx-auto px-4 flex items-center justify-between">
                    <Link href="/" className="text-2xl font-bold tracking-tighter text-foreground">
                        Xare<span className="text-primary">Growth</span>
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                href={link.path}
                                className={cn(
                                    "text-sm font-medium transition-colors hover:text-primary",
                                    pathname === link.path ? "text-primary" : "text-muted-foreground"
                                )}
                            >
                                {link.label}
                            </Link>
                        ))}
                        
                        {mounted && isAuthenticated ? (
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" className="flex items-center gap-2 font-bold text-primary hover:text-primary hover:bg-primary/10 transition-colors rounded-xl px-4 h-11 group border-none shadow-none">
                                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                                            <User className="w-4 h-4" />
                                        </div>
                                        <span className="text-primary">{user?.fullName}</span>
                                        <ChevronDown className="w-4 h-4 transition-transform group-data-[state=open]:rotate-180 text-primary/50" />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end" className="w-56 mt-2 p-2 rounded-2xl border-slate-200 dark:border-white/10 bg-white/90 dark:bg-[#0c1120]/90 backdrop-blur-xl shadow-2xl">
                                    <DropdownMenuItem asChild>
                                        <Link href="/dashboard" className="flex items-center gap-2 p-3 rounded-xl cursor-pointer hover:bg-primary hover:text-white transition-colors font-medium group select-none">
                                            <LayoutDashboard className="w-4 h-4 text-primary group-hover:text-white transition-colors" />
                                            <span>Goto Dashboard</span>
                                        </Link>
                                    </DropdownMenuItem>
                                    <DropdownMenuSeparator className="my-1 bg-slate-100 dark:bg-white/5" />
                                    <DropdownMenuItem 
                                        onClick={logout}
                                        className="flex items-center gap-2 p-3 rounded-xl cursor-pointer text-red-600 hover:text-red-700 hover:bg-red-500/10 focus:text-red-700 focus:bg-red-500/10 transition-colors font-bold outline-none"
                                    >
                                        <LogOut className="w-4 h-4" />
                                        <span>Logout</span>
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        ) : (
                            <Button variant="primary" size="sm" onClick={() => setLoginOpen(true)}>
                                Login
                            </Button>
                        )}
                    </nav>

                    {/* Mobile Toggle */}
                    <button
                        className="md:hidden p-2 text-foreground"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <X /> : <Menu />}
                    </button>
                </div>

                {/* Mobile Nav */}
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="md:hidden bg-background border-b border-border shadow-2xl"
                        >
                            <div className="container mx-auto px-4 py-6 flex flex-col gap-4">
                                {navLinks.map((link) => (
                                    <Link
                                        key={link.path}
                                        href={link.path}
                                        className={cn(
                                            "text-lg font-medium py-2 transition-colors hover:text-primary",
                                            pathname === link.path ? "text-primary" : "text-muted-foreground"
                                        )}
                                        onClick={() => setIsOpen(false)}
                                    >
                                        {link.label}
                                    </Link>
                                ))}
                                {mounted && isAuthenticated ? (
                                    <div className="space-y-2 pt-4 border-t border-border">
                                        <div className="px-2 py-2 text-sm font-bold text-slate-400 uppercase tracking-widest">
                                            User Account
                                        </div>
                                        <Link
                                            href="/dashboard"
                                            className="flex items-center gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-white/5 font-bold"
                                            onClick={() => setIsOpen(false)}
                                        >
                                            <LayoutDashboard className="w-5 h-5 text-primary" />
                                            Goto Dashboard
                                        </Link>
                                        <button
                                            onClick={() => {
                                                logout();
                                                setIsOpen(false);
                                            }}
                                            className="w-full flex items-center gap-3 p-4 rounded-2xl bg-red-500/10 text-red-600 font-bold text-left transition-colors active:bg-red-500/20"
                                        >
                                            <LogOut className="w-5 h-5" />
                                            Logout
                                        </button>
                                    </div>
                                ) : (
                                    <Button 
                                        variant="primary" 
                                        className="w-full h-14 rounded-2xl font-bold mt-4"
                                        onClick={() => {
                                            setIsOpen(false);
                                            setLoginOpen(true);
                                        }}
                                    >
                                        Login
                                    </Button>
                                )}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </header>

            <LoginDialog open={loginOpen} onOpenChange={setLoginOpen} />
        </>
    );
}
