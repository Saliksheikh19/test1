import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Trophy, Gift, Users } from "lucide-react";
import { gamingAssets } from "../data/static-data";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div 
          className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20"
          style={{
            backgroundImage: `url('${gamingAssets.heroBg}')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 0.1
          }}
        ></div>
        
        <div className="relative max-w-4xl mx-auto text-center">
          <img 
            src={gamingAssets.mainLogo} 
            alt="CK97 Main Logo" 
            className="mx-auto mb-8 rounded-xl shadow-2xl w-48 h-48 object-cover" 
            data-testid="img-main-logo"
          />
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6" data-testid="text-hero-title">
            The Ultimate Rewards Experience
            <span className="block text-primary mt-2">With CK97</span>
          </h1>
          
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto" data-testid="text-hero-description">
            Sign up under CK97 affiliate code and start gaining benefits from supporting CK97! 
            If you do use code CK97, you can also check out our Leaderboards too below.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/leaderboards">
              <Button 
                size="lg"
                className="px-8 py-3 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold hover-glow"
                data-testid="button-join-leaderboards"
              >
                Join Leaderboards
              </Button>
            </Link>
            <Link href="/rewards">
              <Button 
                size="lg"
                variant="outline"
                className="px-8 py-3 font-semibold"
                data-testid="button-rewards"
              >
                Rewards
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12" data-testid="text-features-title">
            Why Choose CK97?
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="gradient-border hover-glow transition-all">
              <CardContent className="p-6 text-center">
                <Trophy className="mx-auto mb-4 text-primary" size={48} data-testid="icon-trophy" />
                <h3 className="text-xl font-semibold mb-3" data-testid="text-feature-leaderboards-title">
                  Competitive Leaderboards
                </h3>
                <p className="text-muted-foreground" data-testid="text-feature-leaderboards-description">
                  Compete against other players and climb the ranks to win exclusive prizes
                </p>
              </CardContent>
            </Card>
            
            <Card className="gradient-border hover-glow transition-all">
              <CardContent className="p-6 text-center">
                <Gift className="mx-auto mb-4 text-accent" size={48} data-testid="icon-gift" />
                <h3 className="text-xl font-semibold mb-3" data-testid="text-feature-rewards-title">
                  Exclusive Rewards
                </h3>
                <p className="text-muted-foreground" data-testid="text-feature-rewards-description">
                  Access to unique promo codes and bonuses for top gaming sites
                </p>
              </CardContent>
            </Card>
            
            <Card className="gradient-border hover-glow transition-all">
              <CardContent className="p-6 text-center">
                <Users className="mx-auto mb-4 text-primary" size={48} data-testid="icon-users" />
                <h3 className="text-xl font-semibold mb-3" data-testid="text-feature-community-title">
                  Gaming Community
                </h3>
                <p className="text-muted-foreground" data-testid="text-feature-community-description">
                  Join a thriving community of gamers and unlock special benefits
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
