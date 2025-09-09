import LeaderboardCard from "../components/leaderboard-card";
import { leaderboardsData } from "../data/static-data";

export default function LeaderboardsPage() {
  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-primary font-semibold mb-2" data-testid="text-compete-win">
            COMPETE & WIN
          </p>
          <h1 className="text-4xl font-bold mb-4" data-testid="text-leaderboards-title">
            CK97 Leaderboards
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto" data-testid="text-leaderboards-description">
            Challenge yourself against other players, climb the ranks, and win exciting prizes in our competitive leaderboards
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {leaderboardsData.map((leaderboard, index) => (
            <LeaderboardCard 
              key={index}
              site={leaderboard.site}
              logo={leaderboard.logo}
              winners={leaderboard.winners}
              prizePool={leaderboard.prizePool}
              currency={leaderboard.currency}
              description={leaderboard.description}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
