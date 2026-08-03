import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

export default function Header() {
    return (
    <header className="sticky top-0 z-50 border-b border-slate-200/60 dark:border-gray-700 bg-white/80 dark:bg-gray-800 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2 font-bold outline-none border-none">
           <Image
            src="/image/logo/logoava3.png"
            width={70}
            height={30}
            alt="Picture of the author"
            />
        </Link>

        <nav className="hidden gap-8 text-sm text-slate-600 md:flex">
          {/* <a href="#features" className="hover:text-slate-900">
            Возможности
          </a>
          <a href="#pricing" className="hover:text-slate-900">
            Тарифы
          </a>
          <a href="#" className="hover:text-slate-900">
            Блог
          </a> */}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Button variant="ghost" size="lg">
            Войти
          </Button>
          <Button size="lg">Начать бесплатно</Button>
        </div>
      </div>
    </header>
  );
}
