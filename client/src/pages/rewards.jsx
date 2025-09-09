import RewardCard from "../components/reward-card";
import { Card, CardContent } from "@/components/ui/card";
import { rewardsData } from "../data/static-data";

export default function RewardsPage() {
  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-primary font-semibold mb-2" data-testid="text-exclusive-bonuses">
            EXCLUSIVE BONUSES
          </p>
          <h1 className="text-4xl font-bold mb-4" data-testid="text-rewards-title">
            Claim Your Bonuses
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto" data-testid="text-rewards-description">
            Use our exclusive promo codes to get the best bonuses on your favorite gaming sites
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {rewardsData.map((reward, index) => (
            <RewardCard 
              key={index}
              site={reward.site}
              logo={reward.logo}
              description={reward.description}
              promoCode={reward.promoCode}
              claimLink={reward.claimLink}
              featured={reward.featured}
            />
          ))}
        </div>

        {/* Responsible Gaming Section */}
        <Card className="border border-border bg-card/50">
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold mb-3" data-testid="text-responsible-gaming-title">
              Responsible Gaming
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed" data-testid="text-responsible-gaming-content">
              We do not take responsibility for any losses from gambling in casinos and betting sites which are 
              linked or promoted on our website(s). As a player, you are responsible for your bets. If you feel 
              you may have a gambling problem, please visit{' '}
              <a 
                href="https://www.begambleaware.org/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-primary hover:underline"
                data-testid="link-begambleaware"
              >
                BeGambleAware.org
              </a>{' '}
              for free, confidential help and support.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
