import Image from "next/image";

import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel";

const screenshots = [
    {
        id: 1,
        url: "/image/screenshots/1.png",
    },
    {
        id: 2,
        url: "/image/screenshots/2025-01-22_09-34-19.png",
    },
    {
        id: 3,
        url: "/image/screenshots/2025-01-22_09-35-38.png",
    },
    {
        id: 4,
        url: "/image/screenshots/2025-01-22_09-37-40.png",
    },
]

export function CarouselItems() {
    return (
        <Carousel 
            className="w-full mx-6" 
            opts={{ align: "start" }}
        >
            <CarouselContent className="-ml-4">
                {screenshots.map((screenshot) => (
                    <CarouselItem key={screenshot.id} className="pl-4 basis-2/3">
                        <div className="p-1">
                            <div className="relative w-full h-[500px]">
                                <Image
                                    src={screenshot.url}
                                    alt="screen"
                                    fill 
                                    className="object-cover rounded-lg" 
                                    sizes="(max-width: 768px) 100vw, 66vw" 
                                />
                            </div>
                        </div>
                    </CarouselItem>
                ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
        </Carousel>
    );
}

export default function Screenshots() {
    return (
        <section id="screenshots" className="border-t border-slate-200 py-24">
            <div className="mx-auto max-w-6xl px-6">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="text-3xl font-bold md:text-4xl">
                        Примеры в скриншотах
                    </h2>
                </div>
                <div className="mt-10">
                    <CarouselItems />
                </div>
            </div>
        </section>
    );
}