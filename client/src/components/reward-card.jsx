import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Copy, Check } from "lucide-react";

export default function RewardCard({ site, logo, description, promoCode, claimLink, featured = false }) {
  const [copied, setCopied] = useState(false);

  const copyPromoCode = async () => {
    try {
      await navigator.clipboard.writeText(promoCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const handleClaimBonus = () => {
    window.open(claimLink, '_blank');
  };

  return (
    <Card className={`${featured ? 'gradient-border' : 'border border-border'} hover-glow transition-all`}>
      <CardContent className="p-6">
        {featured && (
          <Badge variant="secondary" className="mb-4 bg-primary/20 text-primary border-primary/30">
            FEATURED
          </Badge>
        )}
        
        <div className="flex items-start space-x-4 mb-4">
          <img 
            src={logo} 
            alt={`${site} logo`} 
            className="w-12 h-12 rounded-lg object-cover" 
            data-testid={`img-reward-logo-${site.toLowerCase()}`}
          />
          <div className="flex-1">
            <h3 className="text-xl font-bold mb-1" data-testid={`text-reward-site-${site.toLowerCase()}`}>
              {site}
            </h3>
            <p className="text-muted-foreground text-sm" data-testid={`text-reward-description-${site.toLowerCase()}`}>
              {description}
            </p>
          </div>
        </div>
        
        <div className="space-y-3">
          <div>
            <label className="text-sm text-muted-foreground block mb-1">Promo Code</label>
            <div className="flex items-center space-x-2">
              <div className="flex-1 px-3 py-2 bg-muted/30 border border-border rounded-md font-mono text-sm">
                <span data-testid={`text-promo-code-${site.toLowerCase()}`}>{promoCode}</span>
              </div>
              <Button 
                onClick={copyPromoCode}
                size="sm"
                variant={copied ? "default" : "outline"}
                className={`px-3 py-2 transition-all ${
                  copied 
                    ? 'bg-green-600 hover:bg-green-700 text-white copy-success' 
                    : ''
                }`}
                data-testid={`button-copy-${site.toLowerCase()}`}
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
              </Button>
            </div>
          </div>
          
          <Button 
            onClick={handleClaimBonus}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
            data-testid={`button-claim-bonus-${site.toLowerCase()}`}
          >
            Claim Bonus
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
