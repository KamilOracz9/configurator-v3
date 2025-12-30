import StoreProvider from "@/app/[locale]/StoreProvider";
import { ConfigurationNavbar } from "@/components/configuration-navbar"
import Gallery from "@/components/gallery";
import { SectionAccordion, SectionAccordionContent, SectionAccordionItem, SectionAccordionTrigger } from "@/components/ui/custom/section-accordion";
import SectionGrid, { GridItemType } from "@/components/ui/custom/section-grid";
import { mapMontageSites } from "@/utils/configurationOptions";
import { getMontageSites, getProduct } from "@/utils/products";
import { getTranslations } from "next-intl/server";

type PropsType = {
  params: Promise<{
    locale: string;
    slug: string;
  }>;
  searchParams: Promise<Record<string, string>>;
}

async function Configuration({ params, searchParams }: PropsType) {
  const { slug } = await params;
  const queryParams = await searchParams;
  const t = await getTranslations("ConfigurationPage");

  const product = await getProduct(slug);
  const montageSites = await mapMontageSites(await getMontageSites(slug));

  if (queryParams.montageSite) {
    const existingMontage = montageSites.get(queryParams.montageSite);
    if (existingMontage) {
      montageSites.set(queryParams.montageSite, { ...existingMontage, isActive: true });
    }
  }

  return (
    <StoreProvider
      preloadedState={{
        media: { images: product.media.images },
        montageSites: { selected: queryParams.montage_site }
      }}
    >
      <header className="fixed w-full top-0 max-w-(--breakout-width) left-1/2 -translate-x-1/2 px-(--padding-inline) bg-white z-10">
        <ConfigurationNavbar slug={slug} />
      </header>
      <main className="mt-(--navbar-height) min-h-(--content-height) max-h-(--content-height) flex">
        <Gallery />

        <div className="w-1/2">
          <SectionAccordion type="single" collapsible defaultValue="item-1">
            <SectionAccordionItem value="item-1">
              <SectionAccordionTrigger>{t('Accordions.MontageSites.Title')}</SectionAccordionTrigger>
              <SectionAccordionContent>
                <SectionGrid
                  items={[...montageSites.values()]}
                  params={{ slug: slug }}
                  size="lg"
                  gridItemType={GridItemType.FilterGridItem}
                />
              </SectionAccordionContent>
            </SectionAccordionItem>
          </SectionAccordion>
        </div>
      </main>
    </StoreProvider>
  )
}

export default Configuration