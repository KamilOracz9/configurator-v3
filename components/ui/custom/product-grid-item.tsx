import { Link } from "@/lib/i18n/navigation"
import { Button } from "../button"
import { getTranslations } from "next-intl/server";
import Image from "next/image";

type Props = {
  item: {
    id: number;
    series_name: string;
    slug: string;
    price: number;
    media: {
      main: string;
    }
  };
}

async function ProductGridItem({ item }: Props) {
  const t = await getTranslations("HomePage.Products");

  return (
    <Link href={{ pathname: "/configuration/[slug]", params: { slug: item.slug } }} className="flex flex-col border-b border-gray-2 pb-4 mb-12">
      <Image src={item.media.main} width={460} height={416} alt={item.slug} />
      <p className="text-sm font-medium mt-3">{item.series_name}</p>
      <p className="text-sm mb-4">{t('Price', { price: item.price / 100 })}</p>
      <Button className="ml-auto w-max cursor-pointer">{t('Button')}</Button>
    </Link>
  )
}

export default ProductGridItem