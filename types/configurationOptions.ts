export type ConfigurationOptionType = {
    icon?: string;
    pim_id?: string;
    variantic_id: string;
}

export type ConfigurationMappedOptionType = {
    id: number;
    icon: string;
    label: string;
    withBackground: boolean;
    filterName: string;
    isActive: boolean;
    imageWidth: number;
    imageHeight: number;
    query?: Record<string, string>;
}