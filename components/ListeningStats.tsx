type ListeningStatsProps = {
    totalSongs: number;
    totalIndividualSongs: number;
    totalListeningTime: number;
}
export function ListeningStats({ totalSongs, totalIndividualSongs, totalListeningTime }: ListeningStatsProps) {

    const listeningTimeInMinutes = Math.round(totalListeningTime / 60000);

    return (
        <div className="card flex flex-col gap-2 p-4">
            <div className="flex justify-between">
                <span className="text-muted">Total songs played</span>
                <span className="font-semibold">{totalSongs}</span>
            </div>
            <div className="flex justify-between">
                <span className="text-muted">Unique songs</span>
                <span className="font-semibold">{totalIndividualSongs}</span>
            </div>
            <div className="flex justify-between">
                <span className="text-muted">Total listening time</span>
                <span className="font-semibold">{listeningTimeInMinutes} min</span>
            </div>
        </div>
    );
}