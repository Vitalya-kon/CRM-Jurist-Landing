import {
    Card,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    Zap,
    Scale,
    BarChart3
} from "lucide-react";

/* ---------- FEATURES ---------- */
const features = [
    {
        icon: Zap,
        title: "Молниеносная скорость",
        desc: "Оптимизировано для максимальной производительности на любых устройствах.",
    },
    {
        icon: Scale,
        title: "Сделано для юристов",
        desc: "Система разработана вместе с практикующими юристами и учитывает реальные потребности работы",
    },
    {
        icon: BarChart3,
        title: "Аналитика в реальном времени",
        desc: "Дашборды, метрики и отчёты, которые помогают принимать решения.",
    },
];

export default function Features() {
    return (
        <section id="features" className="border-t border-slate-200 py-24">
            <div className="mx-auto max-w-6xl px-6">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="text-3xl font-bold md:text-4xl">
                        Всё, что нужно вашей команде
                    </h2>
                    <p className="mt-4 text-slate-600">
                        Мощные инструменты, собранные в единый рабочий процесс.
                    </p>
                </div>

                <div className="mt-16 grid gap-6 md:grid-cols-3">
                    {features.map((f) => (
                        <Card key={f.title} className="border-slate-200">
                            <CardHeader>
                                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                                    <f.icon className="h-5 w-5" />
                                </div>
                                <CardTitle>{f.title}</CardTitle>
                                <CardDescription>{f.desc}</CardDescription>
                            </CardHeader>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}