import { FiltersItemType } from "@/types/filters";
import { getTranslations } from "next-intl/server";

export async function getFiltersData() {
    const response = await fetch(`${process.env.API_URL}/api/v3/pl_PL/configurator/filters`);

    return await response.json();
}

export const mapCategories = (items: FiltersItemType[]) => (
    items.map((item: FiltersItemType) => {
        return {
            id: item.id,
            label: item.label,
            icon: item.icon,
            imageWidth: 70,
            imageHeight: 70,
            withBackground: true,
            filterName: 'category',
            isActive: false,
        }
    })
)

export const mapColors = (items: FiltersItemType[]) => (
    items.map((item: FiltersItemType) => {
        return {
            id: item.id,
            label: item.label_en,
            icon: item.icon,
            imageWidth: 70,
            imageHeight: 70,
            withBackground: false,
            filterName: 'color',
            isActive: false,
        }
    })
)

export const mapDoorsCount = async (items: FiltersItemType[]) => {
    const t = await getTranslations("HomePage");

    return items.map((item: FiltersItemType) => {
        return {
            id: item.id,
            label: t(`Accordions.DoorsCount.Items.${item.label}`),
            withBackground: true,
            filterName: 'doors_count',
            isActive: false,
        }
    })
}

export const mapDoorsTypes = (items: FiltersItemType[]) => (
    items.map((item: FiltersItemType) => {
        return {
            id: item.id,
            label: item.label,
            icon: item.icon,
            imageWidth: 70,
            imageHeight: 70,
            withBackground: true,
            filterName: 'doors_type',
            isActive: false,
        }
    })
)

export const mapShapes = (items: FiltersItemType[]) => (
    items.map((item: FiltersItemType) => {
        return {
            id: item.id,
            label: item.label,
            icon: item.icon,
            imageWidth: 70,
            imageHeight: 70,
            withBackground: true,
            filterName: 'shape',
            isActive: false,
        }
    })
)