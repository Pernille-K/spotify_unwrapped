type Song = {
  name: string
  artist_name: string;
  play_count: number;
  genre?: string | null;
  image_url?: string | null;
}

export default function TopSongs({ songs }: { songs: Song[] }) {
  return (
    <div className="card">
      <h2 className="card-title">Top 15 Songs</h2>

      {songs.length === 0 ? (
        <p className="px-2">No songs synced yet. Click Sync from Spotify-button</p>
      ) : (
        <ol className="flex flex-col gap-1">
          {songs.map((song, index) => {
            const isTopFive = index < 5;

            return isTopFive ? (
              <li key={`${song.name}-${index}`} className="list-row py-2">
                <span className="w-6 shrink-0">{index + 1}.</span>
                <img src={song.image_url || "/placeholder_cover_art.png"}
                  alt={`${songs[0].name} album cover`}
                  width={80}
                  height={80}
                  className="rounded shrink-0" />

                <div className="flex flex-col px-3">
                  <span className="font-medium">{song.name}</span>
                  <span>{song.artist_name}</span>
                  <span className="text-muted">
                    {songs[0].play_count} plays</span>
                  {song.genre && <span className="text-xs text-muted">{song.genre}</span>}

                </div>
              </li>
            ) : (

              <li key={`${song.name}-${index}`}
                className="list-row justify-between">
                <div className="flex gap-1">
                  <span className="w-6 shrink-0">{index + 1}.</span>
                  <div className="flex flex-col">
                    <span>{song.name}</span>

                    <span className="italic text-muted">{song.artist_name}</span>

                  </div>
                </div>

                <span className="text-muted shrink-0">
                  {song.play_count} plays</span>
              </li>
            );
          })}

        </ol>

      )}
    </div>
  )
}