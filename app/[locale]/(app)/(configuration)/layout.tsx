import { Navbar } from "@/components/navbar"

type Props = {
    children: React.ReactNode
}

function ConfigurationLayout({ children }: Props) {
    return (
        <div className="max-w-(--breakout-width) mx-auto px-(--padding-inline) breakout:px-0">
            <header className="fixed w-full top-0 max-w-(--breakout-width) left-1/2 -translate-x-1/2 px-(--padding-inline) bg-white z-10">
                <Navbar />
            </header>
            <main className="mt-(--navbar-height)">
                <div>
                    <div className="flex">
                        <p className="mr-auto">asd</p>
                    </div>
                    {children}
                </div>
            </main>
        </div>
    )
}

export default ConfigurationLayout