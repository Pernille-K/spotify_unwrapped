
export function LogoutButton() {
    return (
    <div>
        <a href="/api/auth/logout"
        className="inline-block rounded-full bg-[#1DB954] px-6 py-3 font-semibold text-black transition hover:bg-[#1ed760]"
    >
            Logout
            
        </a>
    </div>
    )
}