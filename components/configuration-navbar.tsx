"use client";

import { Menu } from "lucide-react";

import { cn } from "@/lib/utils";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";

import LogoImg from "@/app/assets/icons/logo.svg";
import CrearIconImage from "@/app/assets/icons/clear.svg";
import { Link } from "@/lib/i18n/navigation";
import { useTranslations } from "next-intl";
import Image from "next/image";

interface MenuItem {
  title: string;
  url: string;
  description?: string;
  icon?: React.ReactNode;
  items?: MenuItem[];
}

interface ConfigurationNavbarProps {
  slug: string;
  className?: string;
  logo?: {
    url: string;
    src: string;
    alt: string;
    title: string;
    className?: string;
  };
  menu?: MenuItem[];
  auth?: {
    login: {
      title: string;
      url: string;
    };
    signup: {
      title: string;
      url: string;
    };
  };
}

const ConfigurationNavbar = ({
  slug,
  logo = {
    url: "/",
    src: LogoImg.src,
    alt: "logo",
    title: "konfigurator.newtrendy.usermd.net",
  },
  menu = [
    // {
    //   title: "Blog",
    //   url: "#",
    // },
  ],
  className,
}: ConfigurationNavbarProps) => {
  const t = useTranslations('ConfigurationPage');

  return (
    <section className={cn("py-4", className)}>
      <div className="container w-full max-w-full">
        {/* Desktop Menu */}
        <nav className="hidden items-center justify-between sm:flex">
          <div className="flex items-center w-full">
            {/* Logo */}
            <h1>
              <a href={logo.url} className="flex items-center gap-2">
                <img
                  src={logo.src}
                  className="dark:invert max-w-40"
                  alt={logo.alt}
                />
              </a>
            </h1>
            <Button asChild variant={'outline'} className="ml-auto">
              <Link className="w-max" href={{ pathname: "/configuration/[slug]", params: { slug: slug } }}>{t('ClearConfiguration')}</Link>
            </Button>

            <div className="flex items-center">
              <NavigationMenu>
                <NavigationMenuList>
                  {menu.map((item) => renderMenuItem(item))}
                </NavigationMenuList>
              </NavigationMenu>
            </div>
          </div>
        </nav>

        {/* Mobile Menu */}
        <div className="block sm:hidden">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href={logo.url} className="flex items-center gap-2">
              <img
                src={logo.src}
                className="max-h-8 dark:invert"
                alt={logo.alt}
              />
            </a>
            <Sheet>
              <Button asChild variant={'outline'} className="ml-auto mr-4 size-9 hover:[&_svg]:fill-primary-foreground">
                <Link className="size-9" href={{ pathname: "/configuration/[slug]", params: { slug: slug } }}>
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 fill-primary" width="26" height="25" viewBox="0 0 26 25">
                    <path d="M24.7629 0.37561C25.2642 0.877002 25.2642 1.69032 24.7629 2.19171L16.8949 10.0597L19.9222 13.087C20.2561 13.4212 20.2557 13.9633 19.9215 14.2975L17.8893 16.3297L13.7136 24.0851C13.5854 24.3228 13.3524 24.4862 13.0852 24.5256C12.8175 24.5649 12.546 24.4753 12.3546 24.284L0.250284 12.1796C0.0494532 11.9788 -0.0382067 11.6906 0.0155034 11.4117C0.0692952 11.1331 0.257429 10.8994 0.518212 10.7875L8.84191 7.22019L10.8431 5.21902C11.1773 4.88484 11.7193 4.88431 12.0536 5.21833L15.0795 8.24425L22.9474 0.376301C23.4488 -0.125032 24.2614 -0.125604 24.7629 0.37561ZM2.35503 11.8633L4.18494 13.6933L6.60665 11.2715L7.81715 12.4821L5.39545 14.9038L7.21086 16.7192L9.63256 14.2975L10.8431 15.508L8.42137 17.9297L9.93432 19.4426L12.356 17.0209L13.5665 18.2314L11.1448 20.6531L12.7517 22.26L16.1415 15.9658L9.13331 8.95757L2.35503 11.8633ZM10.5399 7.94317L17.1974 14.6006L18.1061 13.6919L11.4487 7.03443L10.5399 7.94317Z" />
                  </svg>
                </Link>
              </Button>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon">
                  <Menu className="size-4" />
                </Button>
              </SheetTrigger>
              <SheetContent className="overflow-y-auto">
                <div className="flex flex-col gap-6 p-4">
                  <Accordion
                    type="single"
                    collapsible
                    className="flex w-full flex-col gap-4"
                  >
                    {menu.map((item) => renderMobileMenuItem(item))}
                  </Accordion>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </section>
  );
};

const renderMenuItem = (item: MenuItem) => {
  if (item.items) {
    return (
      <NavigationMenuItem key={item.title}>
        <NavigationMenuTrigger>{item.title}</NavigationMenuTrigger>
        <NavigationMenuContent className="bg-popover text-popover-foreground">
          {item.items.map((subItem) => (
            <NavigationMenuLink asChild key={subItem.title} className="w-80">
              <SubMenuLink item={subItem} />
            </NavigationMenuLink>
          ))}
        </NavigationMenuContent>
      </NavigationMenuItem>
    );
  }

  return (
    <NavigationMenuItem key={item.title}>
      <NavigationMenuLink
        href={item.url}
        className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-muted hover:text-accent-foreground"
      >
        {item.title}
      </NavigationMenuLink>
    </NavigationMenuItem>
  );
};

const renderMobileMenuItem = (item: MenuItem) => {
  if (item.items) {
    return (
      <AccordionItem key={item.title} value={item.title} className="border-b-0">
        <AccordionTrigger className="text-md py-0 font-semibold hover:no-underline">
          {item.title}
        </AccordionTrigger>
        <AccordionContent className="mt-2">
          {item.items.map((subItem) => (
            <SubMenuLink key={subItem.title} item={subItem} />
          ))}
        </AccordionContent>
      </AccordionItem>
    );
  }

  return (
    <a key={item.title} href={item.url} className="text-md font-semibold">
      {item.title}
    </a>
  );
};

const SubMenuLink = ({ item }: { item: MenuItem }) => {
  return (
    <a
      className="flex min-w-80 flex-row gap-4 rounded-md p-3 leading-none no-underline transition-colors outline-none select-none hover:bg-muted hover:text-accent-foreground"
      href={item.url}
    >
      <div className="text-foreground">{item.icon}</div>
      <div>
        <div className="text-sm font-semibold">{item.title}</div>
        {item.description && (
          <p className="text-sm leading-snug text-muted-foreground">
            {item.description}
          </p>
        )}
      </div>
    </a>
  );
};

export { ConfigurationNavbar };
