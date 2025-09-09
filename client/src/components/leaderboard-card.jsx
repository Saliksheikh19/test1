import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function LeaderboardCard({ site, logo, winners, prizePool, currency, description }) {
  const handleViewLeaderboard = () => {
    // In a real application, this would navigate to the specific leaderboard
    console.log(`Viewing leaderboard for ${site}`);
  };

  return (
    <Card className="gradient-border hover-glow transition-all cursor-pointer">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-4">
            <img 
              src={logo} 
              alt={`${site} logo`} 
              className="w-16 h-16 rounded-lg object-cover" 
              data-testid={`img-logo-${site.toLowerCase()}`}
            />
            <div>
              <Badge variant="secondary" className="mb-2 bg-primary/20 text-primary border-primary/30">
                PARTNERED
              </Badge>
              <h3 className="text-xl font-bold" data-testid={`text-site-${site.toLowerCase()}`}>
                {site}
              </h3>
              <p className="text-muted-foreground text-sm" data-testid={`text-description-${site.toLowerCase()}`}>
                {description}
              </p>
            </div>
          </div>
        </div>
        
        <div className="flex justify-between items-center text-sm mb-4">
          <div>
            <p className="text-muted-foreground">Winners</p>
            <p className="font-semibold" data-testid={`text-winners-${site.toLowerCase()}`}>
              {winners}
            </p>
          </div>
          <div className="text-right">
            <p className="text-muted-foreground">Prize Pool</p>
            <div className="font-semibold flex items-center justify-end" data-testid={`text-prize-${site.toLowerCase()}`}>
              {currency && <img src={currency} alt="Currency" className="w-4 h-4 mr-1" />}
              {prizePool}
            </div>
          </div>
        </div>
        
        <Button 
          onClick={handleViewLeaderboard}
          className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
          data-testid={`button-view-leaderboard-${site.toLowerCase()}`}
        >
          View Leaderboard
        </Button>
      </CardContent>
    </Card>
  );
}
