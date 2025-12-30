import { Link } from "@/lib/i18n/navigation";
import { cn } from "@/lib/utils";
import { ConfigurationMappedOptionType } from "@/types/configurationOptions";
import { FiltersMappedItemType } from "@/types/filters";
import Image from "next/image";

type Props = {
  item: FiltersMappedItemType | ConfigurationMappedOptionType;
  className?: string;
  params?: Record<string, string>;
}

function FilterGridItem({ item, className, params }: Props) {
  return (
    <Link href={{ pathname: '/configuration/[slug]', params: { slug: params?.slug || '', ...params }, query: item.query ?? {} }} className="flex flex-col items-center w-full text-left">
      {item.icon && (
        <div className={cn(`${item.withBackground ? 'bg-gray-1' : ''} ${item.isActive ? '' : 'rounded-br-sm'} w-full flex justify-center items-center aspect-square`, className)}>
          <Image src={item.icon || ''} alt={item.label} width={item.imageWidth} height={item.imageHeight} />
        </div>
      )}
      <p className={`font-medium ${item.isActive ? 'bg-accent rounded-br-sm' : ''} ${(!item.icon && !item.isActive) ? 'bg-gray-1 rounded-br-sm' : ''} w-full`}>{item.label}</p>
    </Link>
  )
}

export default FilterGridItem