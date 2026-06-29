import Link from "next/link";

type Version = {
  id: string;
  href: string;
  tag: string;
  title: string;
  description: string;
  stack: string;
  accent: string;
};

const versions: Version[] = [
  {
    id: "v0",
    href: "/v0",
    tag: "v0",
    title: "A primeira tentativa",
    description:
      "Onde tudo começou. HTML, CSS e JavaScript no osso — leve e rápido.",
    stack: "HTML · CSS · JS",
    accent: "from-amber-500/30 to-rose-500/10",
  },
  {
    id: "v1",
    href: "/v1",
    tag: "v1",
    title: "Segunda versão",
    description:
      "Uma evolução da primeira ideia, ainda em estático puro, mais caprichada.",
    stack: "HTML · CSS · JS",
    accent: "from-rose-500/30 to-purple-500/10",
  },
  {
    id: "v2",
    href: "/v2",
    tag: "v2",
    title: "Minha Digníssima",
    description:
      "A versão atual: galeria infinita em 3D, contrato de renovação e a nossa música.",
    stack: "React · Three.js · Next",
    accent: "from-fuchsia-500/30 to-rose-600/20",
  },
];

export default function Hub() {
  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-neutral-950 text-white">
      {/* glows decorativos */}
      <div className="pointer-events-none absolute -top-40 -left-40 h-96 w-96 rounded-full bg-rose-600/20 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-fuchsia-600/20 blur-[120px]" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center px-6 py-20">
        <header className="mb-16 text-center">
          <p className="mb-4 font-love-buble text-sm uppercase tracking-[0.4em] text-rose-300/70">
            feito com carinho
          </p>
          <h1 className="font-love-buble text-6xl leading-none tracking-tight text-white md:text-8xl">
            Digníssima
          </h1>
          <p className="mx-auto mt-6 max-w-md text-balance text-neutral-400">
            Um arquivo vivo das versões do nosso site de aniversário. Cada uma
            conta um pedaço da história — escolhe uma pra visitar.
          </p>
        </header>

        <section className="grid w-full gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {versions.map((v) => (
            <Link
              key={v.id}
              href={v.href}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.06]"
            >
              <div
                className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${v.accent} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
              />
              <div className="relative z-10 flex h-full flex-col">
                <span className="font-love-buble text-5xl text-white/90">
                  {v.tag}
                </span>
                <h2 className="mt-4 text-xl font-semibold text-white">
                  {v.title}
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-neutral-400">
                  {v.description}
                </p>
                <div className="mt-6 flex items-center justify-between">
                  <span className="text-xs uppercase tracking-wider text-neutral-500">
                    {v.stack}
                  </span>
                  <span className="inline-flex items-center gap-1 text-sm text-rose-300 transition-transform duration-300 group-hover:translate-x-1">
                    abrir
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-4 w-4"
                    >
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </section>

        <footer className="mt-16 text-center text-xs text-neutral-600">
          <p className="font-love-buble tracking-widest">
            Sávio &amp; sua Digníssima ❤
          </p>
        </footer>
      </div>
    </main>
  );
}
