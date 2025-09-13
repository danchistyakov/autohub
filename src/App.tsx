import React, { useEffect, useState } from "react";

// 🧰 B2B‑лендинг: AsiaAuto — инструменты для автоподборщиков и дилеров (без англицизмов)
// Правки: убран калькулятор, форма контактов перенесена вниз, плавный якорный скролл с учётом фиксированной шапки.

export default function App() {
    // --- Лид‑форма (внизу страницы)
    const [company, setCompany] = useState("");
    const [role, setRole] = useState("Подборщик");
    const [volume, setVolume] = useState("1–5 авто в месяц");
    const [contact, setContact] = useState(""); // почта/телеграм/телефон
    const [name, setName] = useState("");
    const [submitted, setSubmitted] = useState(false);

    // Плавный скролл по якорям с поправкой на высоту шапки
    useEffect(() => {
        const handler = (e: Event) => {
            const target = e.target as HTMLElement;
            if (!target) return;
            const link = target.closest('a[href^="#"]') as HTMLAnchorElement | null;
            if (!link) return;
            const hash = link.getAttribute('href');
            if (!hash) return;
            const el = document.querySelector(hash) as HTMLElement | null;
            if (!el) return;
            e.preventDefault();
            const header = document.querySelector('header');
            const headerH = header ? (header as HTMLElement).offsetHeight : 0;
            const offset = 12; // небольшой отступ, чтобы "не прилипало"
            const top = el.getBoundingClientRect().top + window.scrollY - headerH - offset;
            window.scrollTo({ top, behavior: 'smooth' });
        };
        document.addEventListener('click', handler);
        return () => document.removeEventListener('click', handler);
    }, []);

    const onSubmitLead = (e: React.FormEvent) => {
        e.preventDefault();
        // Интеграцию отправки подключите к своему бэкенду/почте/боту
        setSubmitted(true);
    };

    return (
        <div className="min-h-screen bg-neutral-950 text-white selection:bg-white/20">
            {/* Шапка */}
            <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-neutral-950/70 bg-neutral-950/80 border-b border-white/10">
                <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-2xl bg-white/10 grid place-items-center font-bold">A</div>
                        <span className="font-semibold tracking-tight">AsiaAuto — решения для профессионалов</span>
                    </div>
                    <nav className="hidden md:flex items-center gap-6 text-sm text-white/70">
                        <a href="#features" className="hover:text-white">Возможности</a>
                        <a href="#pricing" className="hover:text-white">Тарифы</a>
                        <a href="#faq" className="hover:text-white">Вопросы</a>
                        <a href="#contact" className="hover:text-white">Контакты</a>
                    </nav>
                    <a href="#contact" className="inline-flex items-center gap-2 rounded-2xl border border-white/20 px-4 py-2 text-sm hover:bg-white hover:text-black transition">Запросить доступ</a>
                </div>
            </header>

            {/* Первый экран */}
            <section className="relative overflow-hidden" id="top">
                <div className="absolute inset-0 pointer-events-none" aria-hidden>
                    <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
                    <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-sky-500/10 blur-3xl" />
                </div>
                <div className="mx-auto max-w-7xl px-4 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
                    <div>
                        <h1 className="text-4xl md:text-6xl font-semibold leading-tight tracking-tight">
                            Профессиональные инструменты для импорта авто из Кореи, Японии и Китая
                        </h1>
                        <p className="mt-4 text-white/70 text-lg md:text-xl">
                            Единая выдача объявлений, уведомления о новых лотах, отчёты по повреждениям, выгрузки для таблиц и доступ для команды.
                        </p>
                        <div className="mt-8 flex flex-col sm:flex-row gap-3">
                            <a href="#features" className="rounded-2xl px-6 py-3 font-medium border border-white/20 hover:bg-white/10 transition text-center">Смотреть возможности</a>
                            <a href="#contact" className="rounded-2xl bg-white text-black px-6 py-3 font-medium hover:bg-white/90 transition text-center">Запросить доступ</a>
                        </div>
                        <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-white/60">
                            <span>👥 Командный доступ</span>
                            <span>•</span>
                            <span>🔔 Уведомления о лотах</span>
                            <span>•</span>
                            <span>📄 Отчёты и выгрузки</span>
                        </div>
                    </div>
                    <div className="relative">
                        <div className="rounded-3xl border border-white/10 bg-white/5 p-4 shadow-2xl">
                            <div className="aspect-[16/10] w-full rounded-2xl bg-gradient-to-br from-white/10 via-sky-500/10 to-white/5 grid place-items-center text-white/70">
                                <div className="text-center px-6">
                                    <div className="text-7xl">📊</div>
                                    <p className="mt-3">Сократите время подбора и подготовки предложения в 2–3 раза за счёт единой витрины и автоматизации.</p>
                                </div>
                            </div>
                            <p className="text-[11px] text-white/40 mt-3">Оценки ориентировочные — точность зависит от характеристик авто и актуальных правил ввоза.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Возможности */}
            <section id="features" className="mx-auto max-w-7xl px-4 py-16 scroll-mt-28">
                <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">Что входит для бизнеса</h2>
                <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {[
                        { icon: "🔎", title: "Единая выдача", desc: "Сбор объявлений из Кореи, Японии и Китая, единые параметры, быстрые фильтры." },
                        { icon: "🔔", title: "Уведомления", desc: "Подписки на модели, бюджеты и параметры. Письма, мессенджер или запрос по адресу (URL)." },
                        { icon: "📄", title: "Отчёты по лоту", desc: "Перевод карточки, история повреждений и обслуживания, фирменный шаблон для клиента." },
                        { icon: "📤", title: "Выгрузки", desc: "Таблицы для Excel/CSV и программный доступ для интеграций с учётными системами." },
                        { icon: "🧭", title: "Сохранённые запросы", desc: "Поисковые профили, история и быстрый повтор поиска." },
                        { icon: "👥", title: "Команда и права", desc: "Несколько рабочих мест, роли и история действий." },
                    ].map((f, i) => (
                        <div key={i} className="rounded-2xl border border-white/10 bg-white/5 p-5 hover:bg-white/10 transition">
                            <div className="text-2xl">{f.icon}</div>
                            <h3 className="mt-3 font-semibold">{f.title}</h3>
                            <p className="mt-1 text-white/70 text-sm">{f.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Тарифы */}
            <section id="pricing" className="mx-auto max-w-7xl px-4 py-16 scroll-mt-28">
                <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">Тарифы</h2>
                <p className="mt-2 text-white/70">Гибкие планы для подборщиков и дилеров. Индивидуальные условия при объёме от 30 авто в месяц.</p>
                <div className="mt-10 grid md:grid-cols-3 gap-6">
                    {[
                        {
                            name: "Стартовый",
                            price: "19 900 ₽ в месяц",
                            perks: [
                                "Единая выдача и быстрые фильтры",
                                "Сохранённые запросы",
                                "Выгрузки таблиц (до 2 000 строк в месяц)",
                                "1 подписка на уведомления",
                                "1 рабочее место",
                            ],
                            highlight: false,
                        },
                        {
                            name: "Профессиональный",
                            price: "39 900 ₽ в месяц",
                            perks: [
                                "Расширенные фильтры",
                                "Фирменные отчёты для клиентов",
                                "Программный доступ и входящие уведомления по адресу",
                                "До 10 подписок на уведомления",
                                "3 рабочих места",
                            ],
                            highlight: true,
                        },
                        {
                            name: "Корпоративный",
                            price: "По договору",
                            perks: [
                                "Неограниченные выгрузки и уведомления",
                                "Интеграции с учётными системами",
                                "Гарантии по срокам и поддержка",
                                "Роли, единый вход и аудит действий",
                                "Размещение в частном контуре (по запросу)",
                            ],
                            highlight: false,
                        },
                    ].map((p, i) => (
                        <div key={i} className={`rounded-3xl border ${p.highlight ? "border-white/30 bg-white/10" : "border-white/10 bg-white/5"} p-6 flex flex-col`}>
                            <div className="flex-1">
                                <h3 className="text-xl font-semibold">{p.name}</h3>
                                <div className="mt-2 text-3xl font-semibold">{p.price}</div>
                                <ul className="mt-4 space-y-2 text-sm text-white/80 list-disc list-inside">
                                    {p.perks.map((perk, idx) => (
                                        <li key={idx}>{perk}</li>
                                    ))}
                                </ul>
                            </div>
                            <a href="#contact" className={`mt-6 inline-flex justify-center rounded-2xl px-5 py-3 font-medium ${p.highlight ? "bg-white text-black hover:bg-white/90" : "border border-white/20 hover:bg-white/10"}`}>Обсудить условия</a>
                        </div>
                    ))}
                </div>
            </section>

            {/* Отзывы */}
            <section className="mx-auto max-w-7xl px-4 py-16">
                <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                    <h2 className="text-3xl font-semibold tracking-tight">Отзывы партнёров</h2>
                    <div className="mt-6 grid md:grid-cols-3 gap-6 text-sm">
                        {[
                            { quote: "Время подготовки предложения сократилось с 3 часов до 40 минут. Выгрузки — огонь.", author: "ИП «Автопоиск», Новосибирск" },
                            { quote: "Уведомления помогают ловить ликвид по нужным параметрам. Сделки закрываем быстрее.", author: "ООО «ИмпортКарс», Москва" },
                            { quote: "Программный доступ позволил автоматически обновлять витрину на сайте.", author: "Дилерский центр, Санкт‑Петербург" },
                        ].map((t, i) => (
                            <figure key={i} className="rounded-2xl border border-white/10 bg-black/20 p-4">
                                <blockquote className="text-white/80">“{t.quote}”</blockquote>
                                <figcaption className="mt-3 text-white/50">{t.author}</figcaption>
                            </figure>
                        ))}
                    </div>
                </div>
            </section>

            {/* Вопросы */}
            <section id="faq" className="mx-auto max-w-7xl px-4 py-16 scroll-mt-28">
                <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">Вопросы и ответы</h2>
                <div className="mt-8 grid md:grid-cols-2 gap-6 text-sm text-white/80">
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                        <h3 className="font-semibold">Можно ли подключить программный доступ?</h3>
                        <p className="mt-2 text-white/70">Да. Для профессиональных и корпоративных клиентов доступен программный доступ и уведомления по адресу.</p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                        <h3 className="font-semibold">Есть ли командные роли и несколько рабочих мест?</h3>
                        <p className="mt-2 text-white/70">Да. Доступ на несколько сотрудников, роли и история действий.</p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                        <h3 className="font-semibold">Как рассчитывается стоимость ввоза?</h3>
                        <p className="mt-2 text-white/70">Мы предоставляем ориентиры для планирования. Для оформления используйте профильного брокера.</p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                        <h3 className="font-semibold">Можно ли получить индивидуальные условия?</h3>
                        <p className="mt-2 text-white/70">Да, при объёмах от 30 авто в месяц предложим расширенные лимиты, поддержку и размещение в частном контуре.</p>
                    </div>
                </div>
            </section>

            {/* Контакты — форма внизу */}
            <section id="contact" className="mx-auto max-w-7xl px-4 py-16 scroll-mt-28">
                <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                    <h2 className="text-3xl font-semibold tracking-tight">Связаться и получить доступ</h2>
                    <p className="mt-2 text-white/70 text-sm">Оставьте контакты — пришлём материалы и обсудим подключение к сервису.</p>

                    {submitted ? (
                        <div className="mt-6 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-emerald-200">
                            <div className="font-medium">Спасибо! Заявка получена.</div>
                            <p className="text-sm/6 text-emerald-100/80 mt-1">Мы свяжемся с вами в ближайшее время.</p>
                        </div>
                    ) : (
                        <form onSubmit={onSubmitLead} className="mt-6 grid grid-cols-1 gap-4">
                            <label className="text-sm">
                                <span className="text-white/70">Имя и фамилия</span>
                                <input value={name} onChange={(e) => setName(e.target.value)} required className="mt-1 w-full rounded-xl bg-black/30 border border-white/10 px-3 py-2 outline-none focus:ring-2 focus:ring-white/20" placeholder="Иван Петров" />
                            </label>
                            <label className="text-sm">
                                <span className="text-white/70">Компания</span>
                                <input value={company} onChange={(e) => setCompany(e.target.value)} required className="mt-1 w-full rounded-xl bg-black/30 border border-white/10 px-3 py-2 outline-none focus:ring-2 focus:ring-white/20" placeholder="ООО «Автоимпорт»" />
                            </label>
                            <div className="grid sm:grid-cols-2 gap-4">
                                <label className="text-sm">
                                    <span className="text-white/70">Роль</span>
                                    <select value={role} onChange={(e) => setRole(e.target.value)} className="mt-1 w-full rounded-xl bg-black/30 border border-white/10 px-3 py-2 outline-none focus:ring-2 focus:ring-white/20">
                                        <option>Подборщик</option>
                                        <option>Дилер</option>
                                        <option>Руководитель продаж</option>
                                        <option>Собственник</option>
                                        <option>Другое</option>
                                    </select>
                                </label>
                                <label className="text-sm">
                                    <span className="text-white/70">Объём в месяц</span>
                                    <select value={volume} onChange={(e) => setVolume(e.target.value)} className="mt-1 w-full rounded-xl bg-black/30 border border-white/10 px-3 py-2 outline-none focus:ring-2 focus:ring-white/20">
                                        <option>1–5 авто в месяц</option>
                                        <option>6–15 авто в месяц</option>
                                        <option>16–30 авто в месяц</option>
                                        <option>Более 30 авто в месяц</option>
                                    </select>
                                </label>
                            </div>
                            <label className="text-sm">
                                <span className="text-white/70">Контакт (почта / телеграм / телефон)</span>
                                <input value={contact} onChange={(e) => setContact(e.target.value)} required className="mt-1 w-full rounded-xl bg-black/30 border border-white/10 px-3 py-2 outline-none focus:ring-2 focus:ring-white/20" placeholder="@username / you@mail.ru / +7 9XX ..." />
                            </label>
                            <button type="submit" className="mt-2 rounded-2xl bg-white text-black px-5 py-3 font-medium hover:bg-white/90 transition">Отправить</button>
                            <p className="text-[11px] text-white/40">Отправляя заявку, вы соглашаетесь с обработкой персональных данных.</p>
                        </form>
                    )}
                </div>
            </section>

            {/* Подвал */}
            <footer className="border-t border-white/10">
                <div className="mx-auto max-w-7xl px-4 py-10 grid md:grid-cols-3 gap-6 text-sm">
                    <div>
                        <div className="font-semibold">AsiaAuto для бизнеса</div>
                        <p className="mt-2 text-white/60">Инструменты для автоподборщиков и дилеров: единая выдача, уведомления, отчёты и выгрузки.</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <div className="text-white/60">Разделы</div>
                            <ul className="mt-3 space-y-2">
                                <li><a href="#features" className="hover:text-white">Возможности</a></li>
                                <li><a href="#pricing" className="hover:text-white">Тарифы</a></li>
                                <li><a href="#faq" className="hover:text-white">Вопросы</a></li>
                                <li><a href="#contact" className="hover:text-white">Контакты</a></li>
                            </ul>
                        </div>
                        <div>
                            <div className="text-white/60">Правовое</div>
                            <ul className="mt-3 space-y-2">
                                <li><a className="hover:text-white" href="#">Договор оферты</a></li>
                                <li><a className="hover:text-white" href="#">Политика конфиденциальности</a></li>
                            </ul>
                        </div>
                    </div>
                    <div>
                        <div className="text-white/60">Контакты</div>
                        <p className="mt-3 text-white/70">b2b@asiaauto.example</p>
                        <p className="text-white/70">+7 999 000‑00‑00</p>
                    </div>
                </div>
                <div className="pb-10 text-center text-xs text-white/40">© {new Date().getFullYear()} AsiaAuto. Все права защищены.</div>
            </footer>

            {/* Нижний призыв */}
            <div className="fixed inset-x-0 bottom-4 z-40 px-4">
                <div className="mx-auto max-w-3xl rounded-2xl border border-white/10 bg-neutral-900/90 backdrop-blur px-4 py-3 flex flex-col sm:flex-row items-center gap-3">
                    <div className="text-sm text-white/80">Готовы автоматизировать подбор? Напишите нам →</div>
                    <div className="flex-1" />
                    <a href="#contact" className="inline-flex rounded-xl bg-white text-black px-4 py-2 text-sm font-medium hover:bg-white/90">Связаться</a>
                </div>
            </div>
        </div>
    );
}
