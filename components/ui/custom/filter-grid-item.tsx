import { cn } from "@/lib/utils";
import Image from "next/image";

type Props = {
  item: {
    id: number;
    label: string;
    label_en?: string;
    icon?: string;
    imageWidth: number;
    imageHeight: number;
    withBackground: boolean;
    filterName: string;
    isActive: boolean;
  };
  className?: string;
}

function FilterGridItem({ item, className }: Props) {
  return (
    <button className="flex flex-col items-center w-full text-left">
      {item.icon && (
        <div className={cn(`${item.withBackground ? 'bg-gray-1' : ''} ${item.isActive ? '' : 'rounded-br-sm'} w-full flex justify-center items-center aspect-square`, className)}>
          <Image src={item.icon || ''} alt={item.label} width={item.imageWidth} height={item.imageHeight} />
        </div>
      )}
      <p className={`font-medium ${item.isActive ? 'bg-accent rounded-br-sm' : ''} ${(!item.icon && !item.isActive) ? 'bg-gray-1 rounded-br-sm' : ''} w-full`}>{item.label}</p>
    </button>
  )
}

export default FilterGridItem