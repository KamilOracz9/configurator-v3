"use client"

import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel"

import { MediaCollection } from "@/enums/MediaCollection";
import { useAppSelector } from "@/lib/redux/hooks"
import { selectMediaImages } from "@/lib/redux/selectors/mediaSelectors"
import Image from "next/image";

function Gallery() {
    const media = useAppSelector(selectMediaImages);

    if(media.length < 2) return (
        <div className="flex-1 flex items-center justify-center">
            <Image
                src={media[0]}
                width={750}
                height={750}
                alt="Packshot"
                className="max-h-(--content-height) min-h-(--content-height) w-auto aspect-3/4 object-contain mx-auto"
            />
        </div>
    )

    return (
        <Carousel className="flex-1 flex items-center justify-center">
            <CarouselContent>
                {media.map((src, index) => (
                    <CarouselItem key={index}>
                        <Image
                            src={src}
                            width={750}
                            height={750}
                            alt="Packshot"
                            className="max-h-(--content-height) min-h-(--content-height) w-auto aspect-3/4 object-contain mx-auto"
                        />
                    </CarouselItem>
                ))}
            </CarouselContent>
        </Carousel>
    )
}

export default Gallery