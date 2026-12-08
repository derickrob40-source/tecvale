import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  GraduationCap,
  Plus,
  Recycle,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Store,
  Utensils,
} from "lucide-react";

import { HomeCategoryExplorer, HomeDiscoveryPanel } from "@/components/home-discovery";
import { PreviewNotice } from "@/components/notices";
import { ProductGrid } from "@/components/product-card";
import { RouteError, RouteNotFound, SectionHeading } from "@/components/route-states";
import { Button } from "@/components/ui/button";
import { brand } from "@/config/brand";
import { activeCities } from "@/data/cities";
import { usedShowcaseSampleCatalog } from "@/data/used-showcase-samples";
import { buildCatalog, homeHighlightsQuery } from "@/lib/catalog-sources";
import { isHomeUsedMarketplaceItem } from "@/lib/home-marketplace";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${brand.name} — ${brand.tagline}` },
      { name: "description", content: brand.description },
      { property: "og:title", content: `${brand.name} — ${brand.tagline}` },
      { property: "og:description", content: brand.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(homeHighlightsQuery),
  component: Index,
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
});

const HOME_DEMO_SELECTION_COUNT = 8;

function Index() {
  const { data } = useSuspenseQuery(homeHighlightsQuery);
  const { recoveryCount } = data;
  const backendConfigured = !("backendConfigured" in data) || data.backendConfigured !== false;

  const realUsedItems = buildCatalog(data.recent, "main")
    .filter(isHomeUsedMarketplaceItem)
    .slice(0, 8);
  const homeDemoSelection = usedShowcaseSampleCatalog.slice(0, HOME_DEMO_SELECTION_COUNT);

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-5 sm:py-7 lg:space-y-12">
      <section className="grid overflow-hidden rounded-3xl border border-ink-foreground/10 bg-ink text-ink-foreground shadow-lift lg:grid-cols-[1.15fr_.85fr]">
        <HomeDiscoveryPanel />

        <div className="relative flex flex-col justify-center overflow-hidden bg-linear-to-br from-primary/10 via-background to-secondary/70 p-5 sm:p-7 lg:p-8">
          <div
            className="absolute -right-16 -top-16 size-56 rounded-full bg-primary/10 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative mx-auto w-full max-w-md space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
                  Vitrine de descoberta
                </p>
                <p className="mt-0.5 text-base font-semibold text-foreground sm:text-lg">
                  Explore as áreas da Tecvale
                </p>
              </div>
              <span className="rounded-full border border-border bg-card px-2.5 py-1 text-[11px] font-semibold text-muted-foreground">
                {brand.regionLabel}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3" aria-label="Entradas do marketplace">
              <Link
                to="/marketplace"
                className="group rounded-2xl border border-border/90 bg-card p-4 shadow-card transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lift"
              >
                <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <ShoppingBag className="size-5" aria-hidden="true" />
                </span>
                <p className="mt-3 text-sm font-semibold text-foreground group-hover:text-primary">
                  Marketplace
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Catálogo completo de usados de pessoas.
                </p>
              </Link>

              <Link
                to="/lojas"
                className="group rounded-2xl border border-border/90 bg-card p-4 shadow-card transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lift"
              >
                <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Store className="size-5" aria-hidden="true" />
                </span>
                <p className="mt-3 text-sm font-semibold text-foreground group-hover:text-primary">
                  Lojas e novos
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Produtos novos em estabelecimentos locais.
                </p>
              </Link>

              <Link
                to="/boutique"
                className="group rounded-2xl border border-border/90 bg-card p-4 shadow-card transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lift"
              >
                <span className="flex size-10 items-center justify-center rounded-xl bg-ink text-volt">
                  <Sparkles className="size-5" aria-hidden="true" />
                </span>
                <p className="mt-3 text-sm font-semibold text-foreground group-hover:text-primary">
                  Tecvale Boutique
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Moda, tênis, bolsas, perfumes e beleza.
                </p>
              </Link>

              <Link
                to="/anunciar"
                className="group rounded-2xl border border-primary/25 bg-primary/5 p-4 shadow-card transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-lift"
              >
                <span className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                  <Plus className="size-5" aria-hidden="true" />
                </span>
                <p className="mt-3 text-sm font-semibold text-foreground group-hover:text-primary">
                  Anunciar usado
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Publique grátis com até 6 fotos reais.
                </p>
              </Link>
            </div>

            <p className="text-center text-xs text-muted-foreground">
              Usados no Marketplace · Novos nas Lojas · Moda e beleza na Boutique.
            </p>
          </div>
        </div>
      </section>

      <section
        id="vitrine-usados"
        aria-label="Destaques do Marketplace de usados"
        className="space-y-5"
      >
        <SectionHeading
          title="Seleção de usados na região"
          subtitle="Destaques de produtos usados anunciados por pessoas — explore filtros completos no Marketplace."
          action={
            <Button asChild variant="outline" size="sm" className="rounded-xl font-semibold">
              <Link to="/marketplace">
                Ver todos os usados <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          }
        />

        {!backendConfigured && (
          <PreviewNotice title="Visualização local sem conexão ao banco">
            A página inicial de descoberta está ativa localmente. Sem <code>SUPABASE_URL</code> e{" "}
            <code>SUPABASE_PUBLISHABLE_KEY</code> no <code>.env.local</code>, apenas a seleção
            ilustrativa abaixo é exibida.
          </PreviewNotice>
        )}

        {realUsedItems.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-foreground">
                Anúncios reais recentes ({realUsedItems.length})
              </h3>
              <Link
                to="/marketplace"
                className="text-xs font-semibold text-primary hover:underline"
              >
                Abrir no Marketplace
              </Link>
            </div>
            <ProductGrid items={realUsedItems} />
          </div>
        )}

        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-base font-semibold text-foreground">
                Seleção demonstrativa de usados ({homeDemoSelection.length} itens)
              </h3>
              <p className="text-xs text-muted-foreground">
                Exemplos marcados com o selo Exemplo — não representam ofertas reais no banco.
              </p>
            </div>
            <Button asChild size="sm" className="rounded-xl">
              <Link to="/marketplace">
                Explorar Marketplace completo <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>

          <ProductGrid items={homeDemoSelection} />

          <PreviewNotice title="Exemplos ilustrativos de produtos usados">
            Esta seleção é demonstrativa para apresentar a vitrine. Para filtrar por estado de
            conservação, preço, categoria e anúncios reais, acesse o{" "}
            <Link to="/marketplace" className="font-semibold text-primary hover:underline">
              Marketplace
            </Link>
            .
          </PreviewNotice>
        </div>
      </section>

      <HomeCategoryExplorer />

      <section aria-label="Outras áreas da Tecvale" className="space-y-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-primary">
            Mais na Tecvale
          </p>
          <h2 className="mt-1 text-xl font-semibold sm:text-2xl">Atalhos para as demais áreas</h2>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Link
            to="/recuperacao"
            className="group flex flex-col justify-between rounded-2xl border border-recovery-foreground/20 bg-recovery p-4 text-recovery-foreground transition-all hover:-translate-y-0.5 hover:shadow-card"
          >
            <div>
              <span className="inline-flex size-9 items-center justify-center rounded-xl bg-recovery-foreground/10">
                <Recycle className="size-4.5" aria-hidden="true" />
              </span>
              <h3 className="mt-3 text-sm font-semibold">Recuperação e Peças</h3>
              <p className="mt-1 text-xs leading-relaxed opacity-85">
                {backendConfigured
                  ? `${recoveryCount} ${recoveryCount === 1 ? "item disponível" : "itens disponíveis"} para conserto ou reaproveitamento.`
                  : "Itens para conserto, peças e reaproveitamento em área separada."}
              </p>
            </div>
            <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold">
              Explorar <ArrowRight className="size-3.5" aria-hidden="true" />
            </span>
          </Link>

          <Link
            to="/alimentacao"
            className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-4 shadow-card transition-all hover:-translate-y-0.5 hover:border-primary/40"
          >
            <div>
              <span className="inline-flex size-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Utensils className="size-4.5" aria-hidden="true" />
              </span>
              <h3 className="mt-3 text-sm font-semibold text-foreground">Comida local</h3>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                Restaurantes, marmitas, lanchonetes e mercados da região.
              </p>
            </div>
            <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-primary">
              Conhecer área <ArrowRight className="size-3.5" aria-hidden="true" />
            </span>
          </Link>

          <Link
            to="/formacao"
            className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-4 shadow-card transition-all hover:-translate-y-0.5 hover:border-primary/40"
          >
            <div>
              <span className="inline-flex size-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <GraduationCap className="size-4.5" aria-hidden="true" />
              </span>
              <h3 className="mt-3 text-sm font-semibold text-foreground">Formação Tecvale</h3>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                Trilhas gratuitas, cursos e apoio da Cecília (Ceci).
              </p>
            </div>
            <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-primary">
              Ver cursos <ArrowRight className="size-3.5" aria-hidden="true" />
            </span>
          </Link>

          <div className="flex flex-col justify-between rounded-2xl border border-border bg-card p-4 shadow-card">
            <div>
              <span className="inline-flex size-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <ShieldCheck className="size-4.5" aria-hidden="true" />
              </span>
              <h3 className="mt-3 text-sm font-semibold text-foreground">Confiança & Apoio</h3>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                Dicas de negociação segura, suporte e plano de inspeção.
              </p>
            </div>
            <div className="mt-3 flex flex-wrap gap-3 text-xs font-semibold text-primary">
              <Link to="/suporte" className="hover:underline">
                Ajuda e segurança
              </Link>
              <Link to="/inspecao" className="hover:underline">
                Inspeção
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-label="Cidades atendidas e venda"
        className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border/80 bg-surface/70 px-5 py-4"
      >
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-muted-foreground">
            Cidades ativas ({brand.regionLabel}):
          </span>
          {activeCities.map((city) => (
            <Link
              key={city.slug}
              to="/marketplace"
              search={{ cidade: city.slug }}
              className="rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              {city.name}
            </Link>
          ))}
        </div>
        <Button asChild size="sm" className="rounded-xl">
          <Link to="/anunciar">
            Vender na Tecvale <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
      </section>
    </div>
  );
}
