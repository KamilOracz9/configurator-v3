import StoreProvider from "../../StoreProvider"

type Props = {
    children: React.ReactNode
}

async function ConfigurationLayout({ children }: Props) {
    return (
        <StoreProvider>
            <div className="max-w-(--breakout-width) mx-auto px-(--padding-inline) breakout:px-0">
                {children}
            </div>
        </StoreProvider>
    )
}

export default ConfigurationLayout