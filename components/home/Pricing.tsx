import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";

/* ---------- PRICING ---------- */
const plans = [
    {
        name: "Пробная",
        price: "0",
        desc: "Для знакомства с платформой",
        features: ["1 пользователь"],
    },
    {
        name: "Личная",
        price: "750",
        desc: "Для растущих команд",
        features: [
            "1 пользователь",
        ],
        highlighted: true,
    },
    {
        name: "Стандарт",
        price: "6 750",
        desc: "Для крупных компаний",
        features: [
            "9 пользователей",
        ],
    },
    {
        name: "Макси",
        price: "11 250",
        desc: "Для крупных компаний",
        features: [
            "15 пользователей",
        ],
    },
];

export default function Pricing() {
    return (
        <section id="pricing" className="border-t border-slate-200 py-24">
            <div className="mx-auto max-w-6xl px-6">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="text-3xl font-bold md:text-4xl">
                        Простые и прозрачные тарифы
                    </h2>
                    <p className="mt-4 text-slate-600">
                        Выберите план, который подходит именно вам.
                    </p>
                </div>

                <div className="mt-16 grid gap-6 md:grid-cols-4">
                    {plans.map((plan) => (
                        <Card
                            key={plan.name}
                            className={
                                plan.highlighted
                                    ? "relative border-indigo-600 shadow-lg shadow-indigo-100"
                                    : "border-slate-200" + ' justify-end'
                            }
                        >
                            {plan.highlighted && (
                                <div className="flex justify-center">
                                    <Badge>Популярный</Badge>
                                </div>
                            )}
                            <CardHeader>
                                <CardTitle>{plan.name}</CardTitle>
                                <CardDescription>{plan.desc}</CardDescription>
                                <div className="mt-4">
                                    {plan.price === "По запросу" ? (
                                        <span className="text-3xl font-bold">
                                            {plan.price}
                                        </span>
                                    ) : (
                                        <>
                                            <span className="text-4xl font-bold">
                                                {plan.price}
                                            </span>
                                            <span className="text-slate-500">
                                                {" "}
                                                руб / мес
                                            </span>
                                        </>
                                    )}
                                </div>
                            </CardHeader>
                            <CardContent>
                                <ul className="space-y-3">
                                    {plan.features.map((f) => (
                                        <li
                                            key={f}
                                            className="flex items-start gap-2 text-sm"
                                        >
                                            <Check className="mt-0.5 h-4 w-4 text-indigo-600" />
                                            <span>{f}</span>
                                        </li>
                                    ))}
                                </ul>
                                <Button
                                    className="mt-6 w-full"
                                    variant={
                                        plan.highlighted ? "default" : "outline"
                                    }
                                >
                                    Выбрать
                                </Button>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}