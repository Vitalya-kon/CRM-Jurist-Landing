import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { NumberTicker } from "@/components/ui/number-ticker";
import { AnimatedGradientText } from "@/components/ui/animated-gradient-text";
import { NeonGradientCard } from "@/components/ui/neon-gradient-card";
import { ArrowRight, Download, Users } from "lucide-react";

/* ---------- HERO ---------- */
export default function Hero() {
    return (
        <section className="relative overflow-hidden">
            {/* фоновый градиент */}
            <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,theme(colors.indigo.100),transparent_50%)] dark:bg-[radial-gradient(ellipse_at_top,theme(colors.indigo.400),transparent_80%)]" />
            
                <div className="mx-auto max-w-6xl px-6 py-24 text-center md:py-32">
                    <Badge variant="secondary" className="mb-6 text-sm p-3">
                        ✨{" "}
                        <AnimatedGradientText>
                            Идеальное решение
                        </AnimatedGradientText>
                    </Badge>
                        <h1 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight md:text-6xl">
                            CRM для{" "}
                            <span className="bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent">
                                юристов и юридических компаний
                            </span>
                        </h1>
                    

                    <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600 dark:text-slate-200">
                        Забудьте про потерянные звонки, забытые встречи и
                        таблицы, которые никто не понимает. Всё структурировано
                        и под рукой
                    </p>

                    <div className="mt-10 flex flex-wrap items-center justify-center gap-8">
                        <div className="flex items-center gap-2">
                            <Download className="h-5 w-5 text-indigo-600" />
                            <span className="text-2xl font-bold">
                                <NumberTicker value={183} />
                            </span>
                            <span className="text-sm text-slate-500">
                                установок
                            </span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Users className="h-5 w-5 text-pink-600" />
                            <span className="text-2xl font-bold">
                                <NumberTicker value={67} />
                            </span>
                            <span className="text-sm text-slate-500">
                                онлайн в CRM
                            </span>
                        </div>
                    </div>

                    <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
                        <Button size="lg" className="gap-2 text-lg p-6">
                            Бесплатная версия <ArrowRight className="h-4 w-4" />
                        </Button>
                        <Button
                            size="lg"
                            variant="outline"
                            className="gap-2 text-lg p-6"
                        >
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
