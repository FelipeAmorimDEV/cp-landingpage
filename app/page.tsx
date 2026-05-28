import Image from "next/image";

const highlights = [
  "Malha ha meses e a barriga nao some",
  "Faz dietas restritivas e volta a engordar",
  "Sente falta de energia o dia todo",
];

const receives = [
  {
    tag: "Incluso",
    title: "Guia Alimentar Flexivel",
    description: "Manual completo para estruturar suas refeicoes sem sofrimento.",
  },
  {
    tag: "Incluso",
    title: "Videoaulas de Treino",
    description:
      "Execucao perfeita de todos os exercicios com instrucoes detalhadas.",
  },
  {
    tag: "Incluso",
    title: "Planilha de Evolucao",
    description:
      "Acompanhe seu progresso e ajuste a rota com ferramentas visuais.",
  },
  {
    tag: "Bonus Especial",
    title: "E-book: 50 Receitas Anabolicas",
    description:
      "Opcoes deliciosas que se encaixam perfeitamente nos seus macros.",
  },
  {
    tag: "Bonus Especial",
    title: "Acesso a Comunidade VIP",
    description:
      "Troque experiencias e motive-se com outros alunos da Elite.",
  },
  {
    tag: "Bonus Especial",
    title: "Modulo: Mindset Blindado",
    description:
      "Aulas exclusivas sobre como reprogramar sua mente para o sucesso.",
  },
];

const faqs = [
  {
    q: "O protocolo serve para iniciantes?",
    a: "Sim! O programa tem adaptacoes para todos os niveis e progressao segura.",
  },
  {
    q: "Preciso ir a academia?",
    a: "Nao obrigatoriamente. Existem opcoes de treino em casa com pouco equipamento.",
  },
  {
    q: "Vou ter que passar fome?",
    a: "Nao. O foco e nutricao inteligente com alimentos saciantes e estrategia.",
  },
  {
    q: "Em quanto tempo vejo resultados?",
    a: "Muitos alunos notam mudancas na segunda semana, com protocolo completo de 8 semanas.",
  },
  {
    q: "Como recebo o acesso?",
    a: "Apos a confirmacao do pagamento, voce recebe por e-mail os dados para entrar na area de membros.",
  },
  {
    q: "Por quanto tempo tenho acesso?",
    a: "O acesso ao Protocolo Elite e todos os bonus fica liberado por 12 meses.",
  },
];

export default function Home() {
  return (
    <div className="w-full bg-[#0A0A0A] text-zinc-100 [background-image:radial-gradient(circle_at_top,_rgba(190,242,100,0.08),_transparent_40%)]">
      <nav className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#121414]/85 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4 md:px-10">
          <div className="text-xl font-extrabold italic tracking-tight text-lime-300">
            ELITE PE
          </div>
          <div className="hidden items-center gap-8 text-xs font-bold uppercase tracking-[0.2em] text-zinc-300 md:flex">
            <a href="#programa" className="transition hover:text-lime-300">
              Programa
            </a>
            <a href="#depoimentos" className="transition hover:text-lime-300">
              Depoimentos
            </a>
            <a href="#faq" className="transition hover:text-lime-300">
              FAQ
            </a>
          </div>
          <a
            href="#oferta"
            className="rounded-md bg-lime-300 px-5 py-2 text-xs font-bold uppercase tracking-wider text-zinc-900 transition hover:opacity-90"
          >
            Quero Agora
          </a>
        </div>
      </nav>

      <header className="mx-auto grid min-h-screen w-full max-w-7xl grid-cols-1 gap-12 px-6 pb-14 pt-30 md:px-10 lg:grid-cols-2 lg:items-center">
        <div className="space-y-6">
          <span className="inline-block rounded-full border border-white/10 bg-zinc-900 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-lime-300">
            Metodo validado por +2.000 alunos
          </span>
          <h1 className="text-4xl font-black uppercase leading-tight tracking-tight md:text-6xl">
            Queime a gordura abdominal que nenhuma dieta conseguiu
          </h1>
          <p className="max-w-xl text-lg text-zinc-300">
            Um protocolo de 8 semanas criado por especialista em fisiologia do
            exercicio para resultados rapidos e duradouros.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href="#oferta"
              className="rounded-md bg-lime-300 px-8 py-4 text-center text-sm font-bold uppercase tracking-wider text-zinc-900 shadow-[0_0_30px_rgba(190,242,100,0.2)] transition hover:scale-[0.99]"
            >
              Quero comecar agora
            </a>
            <a
              href="#programa"
              className="rounded-md border border-white/20 px-8 py-4 text-center text-sm font-bold uppercase tracking-wider transition hover:border-lime-300 hover:text-lime-300"
            >
              Ver como funciona
            </a>
          </div>
          <div className="flex items-center gap-4 pt-2">
            <div className="flex -space-x-2">
              {["CM", "RS", "LF"].map((initials) => (
                <span
                  key={initials}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#0A0A0A] bg-zinc-700 text-[10px] font-bold text-zinc-100"
                >
                  {initials}
                </span>
              ))}
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-zinc-300">
              Junte-se a Elite
            </span>
          </div>
        </div>
        <div className="relative">
          <div className="absolute inset-0 rounded-full bg-lime-300/15 blur-[100px]" />
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCxCm3Pj9dk4HXjuCfe0mxQ148nU1qHv1nGnW19VOvBzVguYxhdLYR4VxWCePm2qnOU7raI27V_t7vYQsr-WCR57gtZt37ZpzodcItPNH5xWgr1JEDQLlkJfxOk2mywPmJJQjU6XYFqFKb1aW9-51dUgk4ZV1_wEcECkIYn85OXi4zSn88_t4tbLLAraoRfAPzA-XdHn_a5AKO1iam_sdHZ666sp7kla-FVj4_wbyQSUaNM1HIpWnntTm5e2U2R9NmSf_lGnStEBXM"
            alt="Mockup do protocolo Elite Performance"
            className="relative z-10 w-full rounded-xl border border-white/10 shadow-2xl"
            width={900}
            height={700}
            sizes="(max-width: 1024px) 100vw, 50vw"
            preload
          />
        </div>
      </header>

      <section className="border-y border-white/5 bg-zinc-950 py-14">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 text-center md:grid-cols-4 md:px-10">
          {[
            ["+2.000", "Alunos"],
            ["8", "Semanas"],
            ["4.9", "Avaliacao"],
            ["100%", "Digital"],
          ].map(([value, label]) => (
            <div key={label}>
              <p className="text-4xl font-black text-lime-300 md:text-5xl">{value}</p>
              <p className="mt-2 text-xs font-bold uppercase tracking-widest text-zinc-400">
                {label}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 md:px-10">
        <h2 className="mb-10 text-center text-3xl font-black uppercase md:text-5xl">
          Voce se identifica?
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {highlights.map((item) => (
            <article
              key={item}
              className="rounded-lg border border-white/10 bg-zinc-900 p-6 transition hover:border-lime-300"
            >
              <p className="text-lg text-zinc-200">{item}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        id="programa"
        className="border-y border-white/5 bg-zinc-950 px-6 py-24 md:px-10"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCQefYx9cag1DWxd5tPyxRGHya8-JtAKfRRus1soySaJh9hnUJcX_B0LlqvRIJXNbMgh7KVCgZg7dpdTBukCABuGtw9jQk6S85vZMC06YJZU1mP-_z6LqmKmpLU6VAYbEDLHmYsNomBiGQFSsOnpQXY2OQFIrR9g919r96XuUMLLIi633ZJ2axlbKM1zo1p7EHufhOuTuVidSNIdst2vR_6v-hQGZp7PDR0jcats7vIzb04zLZ1NctodI6RfXDC9mL--DDbqiTc_uk"
            alt="Interface do app de treino"
            className="w-full rounded-xl border border-white/10"
            width={900}
            height={700}
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div className="space-y-4">
            <h2 className="text-3xl font-black uppercase md:text-5xl">
              O fim do efeito sanfona
            </h2>
            <p className="text-zinc-300">
              O Protocolo Elite nao e mais uma dieta da moda. E um sistema baseado
              em fisiologia avancada para manter seu corpo queimando gordura.
            </p>
            <ul className="space-y-3 pt-2 text-zinc-200">
              <li className="rounded-md border border-white/10 bg-zinc-900/80 p-3">
                Treinos curtos e intensos: apenas 30 minutos por dia.
              </li>
              <li className="rounded-md border border-white/10 bg-zinc-900/80 p-3">
                Nutricao inteligente sem cortar seus alimentos favoritos.
              </li>
              <li className="rounded-md border border-white/10 bg-zinc-900/80 p-3">
                Acompanhamento semanal com metas claras.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 md:px-10">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-black uppercase md:text-5xl">
            O que voce vai receber
          </h2>
          <p className="mt-3 text-zinc-300">
            Tudo o que voce precisa para garantir seu resultado.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {receives.map((item) => (
            <article
              key={item.title}
              className="rounded-lg border border-white/10 bg-zinc-900 p-6 transition hover:-translate-y-0.5 hover:border-lime-300/60"
            >
              <span className="inline-block rounded bg-lime-300/20 px-2 py-1 text-[10px] font-bold uppercase tracking-widest text-lime-300">
                {item.tag}
              </span>
              <h3 className="mt-4 text-xl font-bold">{item.title}</h3>
              <p className="mt-2 text-sm text-zinc-300">{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-white/5 bg-zinc-950/70 px-6 py-24 md:px-10">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div className="order-2 lg:order-1">
            <div className="mx-auto aspect-[3/4] max-w-sm rounded-xl border border-white/10 bg-zinc-900 p-8 shadow-2xl">
              <div className="h-full rounded-lg border border-dashed border-zinc-700 bg-zinc-950/60 p-6">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400">
                  Especialista
                </p>
                <p className="mt-4 text-3xl font-black uppercase text-lime-300">
                  10+ Anos
                </p>
                <p className="mt-2 text-zinc-300">
                  Transformando corpos com base em ciencia e pratica.
                </p>
              </div>
            </div>
          </div>
          <div className="order-1 space-y-4 lg:order-2">
            <span className="inline-block rounded-full border border-white/10 bg-zinc-900 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-zinc-300">
              Quem criou o metodo?
            </span>
            <h2 className="text-3xl font-black uppercase md:text-5xl">
              Conheca seu treinador
            </h2>
            <p className="text-zinc-300">
              Especialista em fisiologia do exercicio, com mais de 10 anos de
              experiencia. O Protocolo Elite nasceu para acabar com frustracao de
              dietas sem resultado e trazer um plano objetivo.
            </p>
            <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-4">
              <div>
                <p className="text-3xl font-black text-lime-300">10+</p>
                <p className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                  Anos de experiencia
                </p>
              </div>
              <div>
                <p className="text-3xl font-black text-lime-300">2k+</p>
                <p className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                  Alunos transformados
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="depoimentos" className="bg-zinc-950 px-6 py-24 md:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-black uppercase md:text-5xl">
              Historias reais
            </h2>
            <p className="mt-3 text-zinc-300">
              Pessoas comuns que alcancaram o shape dos sonhos.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              "Em 8 semanas perdi a pochete que me incomodava ha anos.",
              "Mais energia e 8kg a menos com nutricao inteligente.",
              "Treinos curtos salvaram minha rotina corrida.",
            ].map((quote) => (
              <article
                key={quote}
                className="rounded-lg border border-white/10 bg-zinc-900 p-6"
              >
                <span className="mb-3 inline-block rounded-full border border-lime-300/60 bg-lime-300/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-lime-300">
                  Resultados reais
                </span>
                <p className="text-lime-300">★★★★★</p>
                <p className="mt-3 text-zinc-200">{quote}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="oferta" className="px-6 py-24 md:px-10">
        <div className="relative mx-auto max-w-3xl rounded-xl border border-lime-300/30 bg-zinc-900 p-8 text-center shadow-[0_0_50px_rgba(190,242,100,0.08)] md:p-12">
          <span className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-lime-300 px-4 py-1 text-xs font-bold uppercase tracking-wider text-zinc-900">
            Oferta exclusiva
          </span>
          <h2 className="text-3xl font-black uppercase md:text-5xl">
            A hora da decisao
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-zinc-300">
            Continue tentando sozinho ou tenha o mapa completo para seu resultado
            hoje.
          </p>
          <div className="mt-8 space-y-2">
            <p className="text-zinc-400 line-through">De: R$ 297,00</p>
            <p className="text-sm font-bold uppercase tracking-wider text-zinc-400">
              Por apenas
            </p>
            <p className="text-6xl font-black text-lime-300">R$ 47,00</p>
            <p className="text-zinc-400">Ou 5x de R$ 10,11 no cartao</p>
          </div>
          <a
            href="#"
            className="mt-8 block rounded-lg bg-lime-300 px-8 py-5 text-lg font-extrabold uppercase tracking-wider text-zinc-900"
          >
            Quero meu acesso agora
          </a>
          <p className="mt-4 text-xs font-bold uppercase tracking-wider text-zinc-400">
            Pagamento 100% seguro
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10" id="garantia">
        <div className="rounded-xl border border-white/10 border-l-lime-300 bg-zinc-900 p-8 md:p-12">
          <h2 className="text-2xl font-black uppercase md:text-4xl">
            Garantia incondicional de 7 dias
          </h2>
          <p className="mt-4 max-w-4xl text-zinc-300">
            Seu risco e zero. Entre no programa, veja o material e aplique os
            primeiros treinos. Se nao fizer sentido para voce em ate 7 dias,
            devolvemos 100% do seu dinheiro.
          </p>
        </div>
      </section>

      <section id="faq" className="border-t border-white/10 bg-zinc-950 px-6 py-24 md:px-10">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-10 text-center text-3xl font-black uppercase md:text-5xl">
            Perguntas frequentes
          </h2>
          <div className="space-y-4">
            {faqs.map((item) => (
              <details
                key={item.q}
                className="group rounded-lg border border-white/10 bg-zinc-900 p-6"
              >
                <summary className="cursor-pointer list-none text-lg font-bold">
                  {item.q}
                </summary>
                <p className="mt-3 border-t border-white/10 pt-3 text-zinc-300">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 text-center md:px-10">
        <h2 className="text-4xl font-black uppercase md:text-6xl">Ultima chance</h2>
        <p className="mx-auto mt-4 max-w-3xl text-zinc-300">
          Nao deixe para amanha o corpo que voce pode comecar a construir hoje.
        </p>
        <a
          href="#oferta"
          className="mt-8 inline-block rounded-lg bg-lime-300 px-10 py-5 text-lg font-extrabold uppercase tracking-wider text-zinc-900 shadow-[0_0_35px_rgba(190,242,100,0.2)]"
        >
          Sim, quero entrar para a Elite
        </a>
      </section>

      <footer className="border-t border-white/10 bg-zinc-950 px-6 py-10 md:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 text-center">
          <p className="text-xl font-extrabold italic tracking-tight text-lime-300">
            ELITE PE
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm text-zinc-400">
            <a href="#" className="hover:text-lime-300">
              Termos de Uso
            </a>
            <a href="#" className="hover:text-lime-300">
              Politica de Privacidade
            </a>
            <a href="#" className="hover:text-lime-300">
              Aviso Legal
            </a>
            <a href="#" className="hover:text-lime-300">
              Contato
            </a>
          </div>
          <p className="max-w-4xl text-xs text-zinc-500">
            Este produto nao substitui acompanhamento profissional. Resultados
            variam de pessoa para pessoa.
          </p>
        </div>
      </footer>
    </div>
  );
}
