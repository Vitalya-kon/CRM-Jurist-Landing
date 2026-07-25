import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

/* ---------- HERO ---------- */
export default function Hero() {
    return (
        <section className="relative overflow-hidden">
            {/* фоновый градиент */}
            <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,theme(colors.indigo.100),transparent_50%)]" />

            <div className="mx-auto max-w-6xl px-6 py-24 text-center md:py-32">
                <Badge variant="secondary" className="mb-6">
                    ✨ Новое: интеграция с AI
                </Badge>

                <h1 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight md:text-6xl">
                    Ускоряйте запуск продуктов{" "}
                    <span className="bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent">
                        в 10 раз быстрее
                    </span>
                </h1>

                <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600">
                    Платформа для команд, которые хотят превращать идеи в
                    работающие продукты без рутины. Всё необходимое — в одном
                    месте.
                </p>

                <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
                    <Button size="lg" className="gap-2">
                        Попробовать бесплатно <ArrowRight className="h-4 w-4" />
                    </Button>
                    <Button size="lg" variant="outline">
                        Посмотреть демо
                    </Button>
                </div>

                <p className="mt-6 text-sm text-slate-500">
                    Без карты • 14 дней бесплатно • Отмена в любой момент
                </p>
            </div>
        </section>
    );
}