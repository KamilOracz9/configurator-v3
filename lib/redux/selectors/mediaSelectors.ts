import { createSelector } from "@reduxjs/toolkit";
import { RootState } from "../store";
import { MediaCollection } from "@/enums/MediaCollection";


export const selectMediaImages = createSelector(
    [
        (state: RootState) => state.media.images,
        (state: RootState) => state.montageSites.selected,
    ],
    (images, selectedMontageSite) => {
        console.log(selectedMontageSite)

        if (!selectedMontageSite) return [images[MediaCollection.PACKSHOT]];
        else switch (selectedMontageSite) {
            case '141':
                return [
                    images[MediaCollection.PACKSHOT_L],
                    images[MediaCollection.TECH_L],
                ];
            case '142':
                return [
                    images[MediaCollection.PACKSHOT_R],
                    images[MediaCollection.TECH_R],
                ];
            default:
                return [
                    images[MediaCollection.PACKSHOT],
                ];
        }
    }
)