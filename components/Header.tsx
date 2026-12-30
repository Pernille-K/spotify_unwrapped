import { getAuthenticatedUser } from "@/lib/utils/getAuthenticatedUser";
import { DarkModeToggle } from "./DarkModeToggle";
import { UserMenu } from "./react-aria-components/UserMenu";
import SyncButton from './SyncButton';

export async function Header() {

    const userId = await getAuthenticatedUser();

    return (
        <header>
            <nav className="bg-header px-5 lg:px-7 py-5">
                <div className="flex flex-wrap justify-between items-center mx-auto max-w-5xl font-sans">
                    <h1 className="mx-auto text-2xl">Spotify Unwrapped</h1>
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