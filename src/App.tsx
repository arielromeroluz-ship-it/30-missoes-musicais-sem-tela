import { useMemo, useState } from "react";

const CHECKOUT = "https://pay.cakto.com.br/t3gdv6f_1530140";

/** Preserva as UTMs da URL da página nos links de checkout. */
function checkoutUrl(): string {
  if (typeof window === "undefined") return CHECKOUT;
  const params = new URLSearchParams(window.location.search);
  const utm = new URLSearchParams();
  params.forEach((value, key) => {
    if (key.startsWith("utm_")) utm.set(key, value);
  });
  const qs = utm.toString();
  return qs ? `${CHECKOUT}?${qs}` : CHECKOUT;
}

function trackInitiateCheckout() {
  window.fbq?.("track", "InitiateCheckout", {
    content_name: "30 Missões Musicais Sem Tela",
    value: 9.9,
    currency: "BRL",
  });
}

function Cta({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const href = useMemo(checkoutUrl, []);
  return (
    <a
      href={href}
      onClick={trackInitiateCheckout}
      className={`block w-full rounded-2xl bg-brand-600 px-6 py-4 text-center text-lg font-extrabold text-white shadow-lg shadow-brand-500/30 transition active:scale-[0.99] ${className}`}
    >
      {children}
    </a>
  );
}

const missoes = [
  { idade: "3-4", titulo: "Chocalho de garrafa", desc: "Encher, sacudir no ritmo e parar quando a música parar.", tempo: "15 min" },
  { idade: "3-4", titulo: "Panela que vira tambor", desc: "Dois ritmos diferentes com colher de pau e tampa.", tempo: "20 min" },
  { idade: "3-4", titulo: "Caça aos sons da casa", desc: "Ouvir, apontar e imitar cada som que encontrar.", tempo: "15 min" },
  { idade: "5-7", titulo: "Orquestra de copos", desc: "Copos com níveis de água viram notas de verdade.", tempo: "25 min" },
  { idade: "5-7", titulo: "Compositor por um dia", desc: "Criar um ritmo, desenhar a partitura e ensinar alguém.", tempo: "20 min" },
  { idade: "5-7", titulo: "Detetive do ritmo", desc: "Repetir sequências de palmas cada vez mais difíceis.", tempo: "20 min" },
];

const bonus = [
  ["Mapa do Tesouro Sonoro + selos de progresso", "R$ 19,90"],
  ["Certificado de Explorador Musical + medalhas para recortar", "R$ 14,90"],
  ["10 Missões Relâmpago de 5 minutos", "R$ 19,90"],
  ["Guia Missão Calma × Missão Animada", "R$ 17,90"],
  ["Kit Irmãos em Dupla", "R$ 14,90"],
  ["15 desenhos de instrumentos para colorir", "R$ 14,90"],
  ["Calendário Sem Tela de 30 dias", "R$ 17,90"],
];

const faq = [
  ["Precisa de instrumento musical?", "Não. Todas as missões usam objetos que você já tem em casa: panelas, copos, garrafa, colheres, palmas e a própria voz."],
  ["Meu filho ainda não lê. Funciona?", "Funciona. Cada missão tem passos visuais, e 15 das 30 missões foram feitas para crianças de 3 a 4 anos. Você apresenta em até 2 minutos e a criança segue sozinha."],
  ["Como recebo o material?", "É um PDF de 50 páginas, liberado imediatamente após a confirmação do pagamento. Você imprime em casa, em preto e branco mesmo, quantas vezes quiser."],
  ["E se eu não gostar?", "Você tem 7 dias de garantia. Se não fizer sentido para a sua família, é só pedir o reembolso nesse prazo."],
  ["O pagamento é único?", "Sim. R$ 9,90 no total, uma vez só, com acesso vitalício ao arquivo."],
];

export default function App() {
  const [idade, setIdade] = useState<"3-4" | "5-7">("3-4");

  return (
    <main className="mx-auto max-w-xl pb-28 md:max-w-3xl">
      {/* HERO */}
      <section className="px-5 pt-8 text-center">
        <p className="text-sm font-bold uppercase tracking-wide text-brand-600">
          Para pais de crianças de 3 a 7 anos
        </p>
        <h1 className="mt-3 text-3xl font-extrabold leading-tight md:text-4xl">
          30 missões musicais para seu filho brincar <span className="text-brand-600">sem tela</span> — e você
          respirar
        </h1>
        <p className="mt-4 text-base text-gray-700">
          Missões imprimíveis de ritmo, escuta e invenção sonora com objetos de casa. Você prepara em até 2
          minutos e a criança brinca com autonomia por cerca de 20 minutos, enquanto você trabalha, cozinha ou
          simplesmente descansa.
        </p>
        <img
          src={`${import.meta.env.BASE_URL}mockup.webp`}
          alt="Folhas das missões musicais impressas ao lado de objetos de casa"
          width={608}
          height={900}
          decoding="async"
          className="mx-auto mt-6 w-full max-w-sm rounded-3xl shadow-xl"
        />
        <div className="mt-6">
          <p className="text-sm text-gray-500">
            De <s>R$ 168,20</s> por apenas
          </p>
          <p className="text-5xl font-extrabold text-brand-600">R$ 9,90</p>
          <p className="mt-1 text-sm text-gray-600">Pagamento único • Liberação imediata • Garantia de 7 dias</p>
        </div>
        <Cta className="mt-5">Quero as 30 missões agora</Cta>
      </section>

      {/* DOR */}
      <section className="px-5 pt-12">
        <h2 className="text-2xl font-extrabold">Você conhece essa cena?</h2>
        <ul className="mt-4 space-y-3 text-gray-700">
          <li>📱 Você precisa de 20 minutos para trabalhar ou fazer o almoço — e o celular vira a única saída.</li>
          <li>😮‍💨 Depois vem a culpa: tela demais, brincadeira de menos.</li>
          <li>🎨 Os brinquedos de sempre já não seguram a atenção por mais de 5 minutos.</li>
        </ul>
        <p className="mt-4 text-gray-700">
          As missões trocam a tela por som, movimento e descoberta — com o que já existe na sua cozinha e na sua
          sala.
        </p>
      </section>

      {/* COMO FUNCIONA */}
      <section className="px-5 pt-12">
        <h2 className="text-2xl font-extrabold">Como funciona</h2>
        <ol className="mt-4 space-y-4">
          {[
            ["1. Imprima a missão do dia", "Folhas A4 simples, que ficam ótimas em preto e branco."],
            ["2. Separe os objetos em até 2 minutos", "Cada folha mostra exatamente o que pegar em casa."],
            ["3. A criança cumpre a missão sozinha", "Passos visuais, desafio extra e estrelinhas para marcar o progresso no mapa."],
          ].map(([titulo, desc]) => (
            <li key={titulo} className="rounded-2xl bg-white p-4 shadow-sm">
              <p className="font-bold">{titulo}</p>
              <p className="mt-1 text-gray-700">{desc}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* EXEMPLOS */}
      <section className="px-5 pt-12">
        <h2 className="text-2xl font-extrabold">Exemplos de missões</h2>
        <div className="mt-4 flex gap-2">
          {(["3-4", "5-7"] as const).map((faixa) => (
            <button
              key={faixa}
              onClick={() => setIdade(faixa)}
              className={`rounded-full px-4 py-2 font-bold ${
                idade === faixa ? "bg-brand-600 text-white" : "bg-white text-gray-700 shadow-sm"
              }`}
            >
              {faixa} anos
            </button>
          ))}
        </div>
        <div className="mt-4 space-y-3">
          {missoes
            .filter((m) => m.idade === idade)
            .map((m) => (
              <article key={m.titulo} className="rounded-2xl bg-white p-4 shadow-sm">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold">{m.titulo}</h3>
                  <span className="rounded-full bg-brand-100 px-2 py-1 text-xs font-bold text-brand-700">
                    {m.tempo}
                  </span>
                </div>
                <p className="mt-1 text-gray-700">{m.desc}</p>
              </article>
            ))}
        </div>
        <p className="mt-3 text-sm text-gray-600">
          São 15 missões para 3–4 anos e 15 para 5–7 anos, com guia rápido para os pais.
        </p>
      </section>

      {/* BÔNUS */}
      <section className="px-5 pt-12">
        <h2 className="text-2xl font-extrabold">E ainda leva 7 bônus</h2>
        <ul className="mt-4 space-y-2">
          {bonus.map(([nome, valor]) => (
            <li key={nome} className="flex items-center justify-between gap-3 rounded-2xl bg-white p-4 shadow-sm">
              <span>🎁 {nome}</span>
              <s className="shrink-0 text-sm text-gray-400">{valor}</s>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-sm text-gray-600">Tudo no mesmo PDF, sem pagar nada a mais.</p>
        <Cta className="mt-5">Quero as missões + os 7 bônus</Cta>
      </section>

      {/* PARA QUEM É */}
      <section className="px-5 pt-12">
        <h2 className="text-2xl font-extrabold">Para quem é — e para quem não é</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <div className="rounded-2xl bg-white p-4 shadow-sm">
            <p className="font-bold text-green-700">É para você se…</p>
            <ul className="mt-2 space-y-2 text-gray-700">
              <li>✅ Quer reduzir o tempo de tela sem virar animador de festa</li>
              <li>✅ Precisa de minutos de autonomia da criança no dia a dia</li>
              <li>✅ Gosta de música e quer esse estímulo em casa</li>
            </ul>
          </div>
          <div className="rounded-2xl bg-white p-4 shadow-sm">
            <p className="font-bold text-red-700">Não é para você se…</p>
            <ul className="mt-2 space-y-2 text-gray-700">
              <li>❌ Procura um curso formal de instrumento</li>
              <li>❌ Não quer imprimir nada</li>
              <li>❌ Espera que a criança fique horas sem nenhuma participação sua no começo</li>
            </ul>
          </div>
        </div>
      </section>

      {/* OFERTA */}
      <section className="px-5 pt-12">
        <div className="rounded-3xl bg-white p-6 text-center shadow-md">
          <h2 className="text-2xl font-extrabold">Tudo isso por menos que um lanche</h2>
          <ul className="mx-auto mt-4 max-w-sm space-y-1 text-left text-gray-700">
            <li>🎵 30 missões musicais imprimíveis — <s>R$ 47,90</s></li>
            <li>🎁 7 bônus incluídos — <s>R$ 120,30</s></li>
            <li>🗺️ Mapa de progresso e certificado</li>
            <li>⚡ Liberação imediata após o pagamento</li>
          </ul>
          <p className="mt-5 text-sm text-gray-500">
            Valor de referência <s>R$ 168,20</s>
          </p>
          <p className="text-5xl font-extrabold text-brand-600">R$ 9,90</p>
          <Cta className="mt-5">Garantir meu acesso</Cta>
          <p className="mt-3 text-sm text-gray-600">Pix, cartão e outros meios • Pagamento único</p>
        </div>
      </section>

      {/* GARANTIA */}
      <section className="px-5 pt-12 text-center">
        <p className="text-4xl">🛡️</p>
        <h2 className="mt-2 text-2xl font-extrabold">Garantia de 7 dias</h2>
        <p className="mx-auto mt-3 max-w-md text-gray-700">
          Baixe, imprima as primeiras missões e veja seu filho brincando. Se não fizer sentido para a sua família,
          peça o reembolso em até 7 dias. O risco é nosso, não seu.
        </p>
      </section>

      {/* FAQ */}
      <section className="px-5 pt-12">
        <h2 className="text-2xl font-extrabold">Perguntas frequentes</h2>
        <div className="mt-4 space-y-2">
          {faq.map(([pergunta, resposta]) => (
            <details key={pergunta} className="rounded-2xl bg-white p-4 shadow-sm">
              <summary className="cursor-pointer font-bold">{pergunta}</summary>
              <p className="mt-2 text-gray-700">{resposta}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="px-5 pt-12 text-center">
        <h2 className="text-2xl font-extrabold">Hoje ainda dá tempo de trocar tela por música</h2>
        <p className="mt-3 text-gray-700">
          Em poucos minutos o PDF está no seu celular, pronto para imprimir a primeira missão.
        </p>
        <Cta className="mt-5">Quero começar agora por R$ 9,90</Cta>
        <p className="mt-6 text-xs text-gray-400">
          30 Missões Musicais Sem Tela • Um produto Arte Sonora • Material digital para uso familiar
        </p>
      </section>

      {/* BARRA FIXA MOBILE */}
      <div className="fixed inset-x-0 bottom-0 border-t border-brand-100 bg-white/95 p-3 backdrop-blur md:hidden">
        <div className="mx-auto flex max-w-xl items-center gap-3">
          <div className="shrink-0">
            <p className="text-xs text-gray-500">
              <s>R$ 168,20</s>
            </p>
            <p className="text-xl font-extrabold leading-none text-brand-600">R$ 9,90</p>
          </div>
          <Cta className="!py-3">Quero as missões</Cta>
        </div>
      </div>
    </main>
  );
}
