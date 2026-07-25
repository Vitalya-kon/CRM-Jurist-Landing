import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
/* ---------- CTA ---------- */
export default function CTA() {
    return (
        <section className="border-t border-slate-200 py-24">
            <div className="mx-auto max-w-4xl px-6">
                <div className="rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-700 px-8 py-16 text-center text-white">
                    <h2 className="text-3xl font-bold md:text-4xl">
                        Готовы начать прямо сейчас?
                    </h2>
                    <p className="mx-auto mt-4 max-w-xl text-indigo-100">
                        Присоединяйтесь к 1 000+ командам, которые уже
                        используют Lawity.
                    </p>
                    <Button
                        size="lg"
                        variant="secondary"
                        className="mt-8 gap-2 bg-white text-indigo-700 hover:bg-indigo-50"
                    >
                        Создать аккаунт <ArrowRight className="h-4 w-4" />
                    </Button>
                </div>
            </div>
        </section>
    );
}