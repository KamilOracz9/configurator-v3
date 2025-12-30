import { SectionAccordion, SectionAccordionContent, SectionAccordionItem, SectionAccordionTrigger } from "@/components/ui/custom/section-accordion";
import SectionGrid, { GridItemType } from "@/components/ui/custom/section-grid";
import { getFiltersData, mapCategories, mapColors, mapDoorsCount, mapDoorsTypes, mapShapes } from "@/utils/filters";
import { getProductsData } from "@/utils/products";
import { getTranslations } from "next-intl/server";

export default async function Home() {
  const t = await getTranslations("HomePage")
  const filters = await getFiltersData();
  const products = await getProductsData();

  const categories = mapCategories(filters.categories);
  const colors = mapColors(filters.product_color);
  const doorsCount = await mapDoorsCount(filters.product_doors_count);
  const doorsTypes = mapDoorsTypes(filters.product_door_type);
  const shapes = mapShapes(filters.product_shape);

  return (
    <main>
      <SectionAccordion type="single" collapsible defaultValue="item-1">
        <SectionAccordionItem value="item-1">
          <SectionAccordionTrigger>{t('Accordions.Category.Title')}</SectionAccordionTrigger>
          <SectionAccordionContent>
            <div className="grid">
              <SectionGrid
                items={categories}
                size="md"
                gridItemType={GridItemType.FilterGridItem}
              />
            </div>
          </SectionAccordionContent>
        </SectionAccordionItem>
      </SectionAccordion>
      <SectionAccordion type="single" collapsible defaultValue="item-1">
        <SectionAccordionItem value="item-1">
          <SectionAccordionTrigger>{t('Accordions.Color.Title')}</SectionAccordionTrigger>
          <SectionAccordionContent>
            <SectionGrid
              items={colors}
              size="sm"
              gridItemType={GridItemType.FilterGridItem}
            />
          </SectionAccordionContent>
        </SectionAccordionItem>
      </SectionAccordion>
      <SectionAccordion type="single" collapsible defaultValue="item-1">
        <SectionAccordionItem value="item-1">
          <SectionAccordionTrigger>{t('Accordions.DoorsType.Title')}</SectionAccordionTrigger>
          <SectionAccordionContent>
            <SectionGrid
              items={doorsCount}
              size="auto"
              gridItemType={GridItemType.FilterGridItem}
            />

            <hr className="text-gray-1 my-4" />

            <SectionGrid
              items={doorsTypes}
              size="md"
              gridItemType={GridItemType.FilterGridItem}
            />
          </SectionAccordionContent>
        </SectionAccordionItem>
      </SectionAccordion>
      <SectionAccordion type="single" collapsible defaultValue="item-1">
        <SectionAccordionItem value="item-1">
          <SectionAccordionTrigger>{t('Accordions.Shape.Title')}</SectionAccordionTrigger>
          <SectionAccordionContent>
            <SectionGrid
              items={shapes}
              size="md"
              gridItemType={GridItemType.FilterGridItem}
            />
          </SectionAccordionContent>
        </SectionAccordionItem>
      </SectionAccordion>

      <h2 className="mr-auto text-3xl font-medium mb-4 mt-16">{t('Products.Title')}</h2>

      <SectionGrid
        items={products}
        size="products"
        gridItemType={GridItemType.ProductGridItem}
      />
    </main>
  );
}
