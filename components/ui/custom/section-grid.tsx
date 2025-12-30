import { cn } from "@/lib/utils";
import { useMemo } from "react"
import ProductGridItem from "./product-grid-item";
import FilterGridItem from "./filter-grid-item";

export enum GridItemType {
  ProductGridItem = 'product-grid-item',
  FilterGridItem = 'filter-grid-item',
}

type Props = {
  size: "sm" | "md" | "lg" | "products" | "auto";
  items: any[];
  params?: Record<string, string>;
  className?: string;
  gridItemType: GridItemType;
}

const componentsMap = {
  [GridItemType.ProductGridItem]: ProductGridItem,
  [GridItemType.FilterGridItem]: FilterGridItem,
};

function SectionGrid({ size, items, className, gridItemType, params }: Props) {
  const itemsList = useMemo(() => {
    return items.map((item, index) => {
      const Component = componentsMap[gridItemType];
      return <Component key={index} item={item} params={params} />;
    })
  }, [items])

  return (
    <div className={cn(`section-grid-${size}`, className)}>
      {itemsList}
    </div>
  )
}

export default SectionGrid