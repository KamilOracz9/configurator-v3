export type FiltersItemType = {
    id: number;
    label: string;
    label_en: string | undefined;
    icon: string | undefined;
}

export type FiltersMappedItemType = {
    id: number;
    label: string;
    label_en: string | undefined;
    icon: string | undefined;
    imageWidth: number;
    imageHeight: number;
    withBackground: boolean;
    filterName: string;
    isActive: boolean;
    query?: Record<string, string>;
}