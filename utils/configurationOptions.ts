import { ConfigurationOptionType } from "@/types/configurationOptions";
import { getTranslations } from "next-intl/server";

export const mapMontageSites = async (items: ConfigurationOptionType[]) => {
    const t = await getTranslations("ConfigurationPage");

    return new Map(items.map((item: ConfigurationOptionType) => {
        return [item.pim_id?.toString(), {
            id: item.pim_id?.toString() || '',
            icon: item.icon,
            label: t(`Accordions.MontageSites.Items.${item.pim_id}`),
            withBackground: true,
            filterName: 'montageSite',
            isActive: false,
            imageWidth: 110,
            imageHeight: 110,
            query: { montageSite: item.pim_id }
        }]
    }))
}