import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Link } from "@/lib/i18n/navigation";
import TooltipTriggerIcon from "@/app/assets/icons/tooltip-trigger.svg";
import Image from "next/image";
import { getTranslations } from "next-intl/server";

export default async function HomePageLayout({ children }: { children: React.ReactNode }) {
  const t = await getTranslations("HomePage");

  return (
    <div className="max-w-(--breakout-width) mx-auto px-(--padding-inline) breakout:px-0">
      <header className="fixed w-full top-0 max-w-(--breakout-width) left-1/2 -translate-x-1/2 px-(--padding-inline) bg-white z-10">
        <Navbar />
      </header>
      <main className="mt-(--navbar-height)">
        <div>
          <div className="flex flex-col gap-4 md:flex-row">
            <h2 className="mr-auto text-3xl font-medium">{t('Title')}</h2>
            <div className="flex items-center ml-auto">
              <Button asChild variant={'outline'} className="mr-6">
                <Link className="w-max" href={'/'}>{t('ClearFilters')}</Link>
              </Button>

              <Tooltip>
                <TooltipTrigger>
                  <Image src={TooltipTriggerIcon.src} alt="Add to library" className="cursor-pointer" width={20} height={20} />
                </TooltipTrigger>
                <TooltipContent>
                  <p>{t('HeaderTooltip')}</p>
                </TooltipContent>
              </Tooltip>
            </div>
          </div>
          {children}
        </div>
      </main>
    </div>
  )
}
