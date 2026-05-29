export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white overflow-hidden">
      {/* HERO */}
      <section
        className="relative min-h-screen flex flex-col items-center justify-center text-center px-6"
        style={{
          backgroundImage:
            "linear-gradient(to bottom, rgba(0,0,0,0.7), rgba(0,0,0,0.95)), url('https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=1974&auto=format&fit=crop')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 backdrop-blur-[2px]" />

        <div className="relative z-10 max-w-2xl">
          <p className="text-yellow-400 tracking-[0.5em] uppercase mb-4">
            Premium Lifestyle
          </p>

          <h1 className="text-6xl md:text-8xl font-black text-yellow-400">
            KINTU
          </h1>

          <p className="text-2xl tracking-[0.4em] text-zinc-300 mt-2">
            DRINKS
          </p>

          <p className="mt-10 text-3xl md:text-5xl leading-tight font-light">
            כי ערב טוב מתחיל
            <br />
            בבחירה טובה
          </p>

          <div className="mt-12 flex flex-col md:flex-row gap-4 justify-center">
            <a
              href="https://instagram.com/kintu.drinks"
              target="_blank"
              className="bg-yellow-500 hover:bg-yellow-400 text-black font-bold px-8 py-4 rounded-2xl transition-all duration-300"
            >
              Instagram
            </a>

            <a
              href="https://waze.com/ul"
              target="_blank"
              className="border border-yellow-500 text-yellow-400 hover:bg-yellow-500/10 px-8 py-4 rounded-2xl transition-all duration-300"
            >
              ניווט לעסק
            </a>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="py-24 px-6 bg-zinc-950 text-center">
        <div className="max-w-4xl mx-auto">
          <p className="uppercase tracking-[0.3em] text-yellow-400 mb-4">
            About Kintu
          </p>

          <h2 className="text-5xl font-bold mb-8">
            לא עוד חנות.
            <br />
            חוויה של לילה.
          </h2>

          <p className="text-zinc-300 text-xl leading-10">
            KINTU DRINKS נבנתה בשביל אנשים שאוהבים איכות,
            אווירה וטעם טוב. מבחר יינות, וויסקי, אלכוהול,
            קפה וסיגריות — עם וייב צעיר, נקי ויוקרתי.
          </p>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="py-20 px-6 bg-black">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-5">
          {[
            { icon: "🍷", title: "יינות" },
            { icon: "🥃", title: "וויסקי" },
            { icon: "☕", title: "קפה" },
            { icon: "🚬", title: "סיגריות" },
            { icon: "🍾", title: "אלכוהול" },
          ].map((item) => (
            <div
              key={item.title}
              className="bg-zinc-950 border border-yellow-500/20 rounded-3xl p-6 text-center hover:border-yellow-400 transition-all duration-300"
            >
              <div className="text-5xl mb-4">{item.icon}</div>

              <h3 className="text-xl font-bold text-yellow-400">
                {item.title}
              </h3>
            </div>
          ))}
        </div>
      </section>

      {/* LOCATION */}
      <section className="py-24 px-6 bg-zinc-950 text-center">
        <div className="max-w-4xl mx-auto">
          <p className="uppercase tracking-[0.3em] text-yellow-400 mb-4">
            Visit Us
          </p>

          <h2 className="text-5xl font-bold mb-8">
            מחכים לכם ב-KINTU
          </h2>

          <div className="bg-black border border-yellow-500/20 rounded-3xl p-10">
            <p className="text-3xl mb-6">
              📍 קק״ל 70, קרית ביאליק
            </p>

            <p className="text-zinc-400 text-xl leading-9">
              בקרוב תיפתח החוויה החדשה של KINTU DRINKS
              עם מבחר אלכוהול, וויסקי, יינות וקפה איכותי.
            </p>

            <div className="mt-10">
              <a
                href="https://waze.com/ul"
                target="_blank"
                className="bg-yellow-500 hover:bg-yellow-400 text-black font-bold px-8 py-4 rounded-2xl transition-all duration-300"
              >
                פתח ב-Waze
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-10 border-t border-zinc-800 text-center text-zinc-500">
        © 2025 KINTU DRINKS — כי ערב טוב מתחיל בבחירה טובה
      </footer>
    </main>
  );
}
