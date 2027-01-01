import { getAuthenticatedUser } from "@/lib/utils/getAuthenticatedUser";
import { DarkModeToggle } from "./DarkModeToggle";
import { UserMenu } from "./react-aria-components/UserMenu";
import SyncButton from './SyncButton';

export async function Header() {

    const userId = await getAuthenticatedUser();

    return (
        <header className="bg-header border-b border-border">
            <nav className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-5 py-4 lg:px-7">
                <h1 className="text-2xl font-bold tracking-tight">Spotify Unwrapped</h1>
                <div className="flex items-center gap-3">
                    <DarkModeToggle />
                    {userId ?
                        <>
                            <SyncButton />
                            <UserMenu username="Logged in" />
                        </>
                        : null}
                </div>
            </nav>
        </header>
    )
}