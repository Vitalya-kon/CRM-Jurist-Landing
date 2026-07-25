/* ---------- FOOTER ---------- */
export default function Footer() {
    return (
        <footer className="border-t border-slate-200 py-10">
            <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-sm text-slate-500 md:flex-row">
                <p>© 2026 Acme Inc. Все права защищены.</p>
                <div className="flex gap-6">
                    <a href="#" className="hover:text-slate-900">
                        Политика
                    </a>
                    <a href="#" className="hover:text-slate-900">
                        Условия
                    </a>
                    <a href="#" className="hover:text-slate-900">
                        Контакты
                    </a>
                </div>
            </div>
        </footer>
    );
}