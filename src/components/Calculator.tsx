import { useState, useMemo } from "react";
import { Home, BedDouble, UtensilsCrossed, Tv } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

// Rates in INR per sq ft
const RATES = {
  bedroomLoft: 599,
  bedroomWardrobe: 899,
  kitchenBase: 1099,
  kitchenMiddle: 999,
  kitchenLoft: 799,
  tvUnit: 899,
};

type HomeType = "2BHK" | "3BHK";

interface BedroomData {
  wardrobeLength: number;
}

interface KitchenData {
  length: number;
}

export const Calculator = () => {
  const [homeType, setHomeType] = useState<HomeType>("2BHK");
  const [bedrooms, setBedrooms] = useState<BedroomData[]>([
    { wardrobeLength: 0 },
    { wardrobeLength: 0 },
  ]);
  const [kitchen, setKitchen] = useState<KitchenData>({ length: 0 });
  const [tvUnitArea, setTvUnitArea] = useState<number>(0);

  // Handle home type change
  const handleHomeTypeChange = (type: HomeType) => {
    setHomeType(type);
    if (type === "2BHK") {
      setBedrooms([{ wardrobeLength: 0 }, { wardrobeLength: 0 }]);
    } else {
      setBedrooms([
        { wardrobeLength: 0 },
        { wardrobeLength: 0 },
        { wardrobeLength: 0 },
      ]);
    }
  };

  // Update bedroom wardrobe length
  const updateBedroom = (index: number, value: number) => {
    const newBedrooms = [...bedrooms];
    newBedrooms[index] = { wardrobeLength: value };
    setBedrooms(newBedrooms);
  };

  // Calculate costs
  const calculations = useMemo(() => {
    const items: {
      name: string;
      sqft: number;
      rate: number;
      cost: number;
    }[] = [];

    // Bedroom calculations
    bedrooms.forEach((bedroom, index) => {
      if (bedroom.wardrobeLength > 0) {
        const wardrobeArea = bedroom.wardrobeLength * 7; // Height: 7ft
        const loftArea = bedroom.wardrobeLength * 3; // Height: 3ft

        items.push({
          name: `Bedroom ${index + 1} Wardrobe`,
          sqft: wardrobeArea,
          rate: RATES.bedroomWardrobe,
          cost: wardrobeArea * RATES.bedroomWardrobe,
        });

        items.push({
          name: `Bedroom ${index + 1} Loft`,
          sqft: loftArea,
          rate: RATES.bedroomLoft,
          cost: loftArea * RATES.bedroomLoft,
        });
      }
    });

    // Kitchen calculations
    if (kitchen.length > 0) {
      const baseArea = kitchen.length * 2.5;
      const middleArea = kitchen.length * 2;
      const kitchenLoftArea = kitchen.length * 3;

      items.push({
        name: "Kitchen Base Unit",
        sqft: baseArea,
        rate: RATES.kitchenBase,
        cost: baseArea * RATES.kitchenBase,
      });

      items.push({
        name: "Kitchen Middle Unit",
        sqft: middleArea,
        rate: RATES.kitchenMiddle,
        cost: middleArea * RATES.kitchenMiddle,
      });

      items.push({
        name: "Kitchen Loft",
        sqft: kitchenLoftArea,
        rate: RATES.kitchenLoft,
        cost: kitchenLoftArea * RATES.kitchenLoft,
      });
    }

    // TV Unit
    if (tvUnitArea > 0) {
      items.push({
        name: "TV Unit",
        sqft: tvUnitArea,
        rate: RATES.tvUnit,
        cost: tvUnitArea * RATES.tvUnit,
      });
    }

    const total = items.reduce((sum, item) => sum + item.cost, 0);

    return { items, total };
  }, [bedrooms, kitchen, tvUnitArea]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <section id="calculator" className="py-20 bg-background">
      <div className="container mx-auto section-padding">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Calculate Your Project Cost
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Get an instant estimate for your dream interior. Simply enter your
            dimensions and watch the magic happen.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Left Column - Input Forms */}
          <div className="lg:col-span-3 space-y-8">
            {/* Step 1: Home Type */}
            <div className="bg-card rounded-xl p-6 shadow-soft border border-border">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-amber/10 flex items-center justify-center">
                  <Home className="text-amber" size={20} />
                </div>
                <h3 className="text-lg font-semibold text-foreground">
                  Step 1: Select Your Home Type
                </h3>
              </div>

              <div className="flex gap-4">
                <Button
                  variant={homeType === "2BHK" ? "amber" : "outline"}
                  size="lg"
                  className="flex-1 h-20 flex-col gap-2"
                  onClick={() => handleHomeTypeChange("2BHK")}
                >
                  <Home size={24} />
                  <span>2 BHK</span>
                </Button>
                <Button
                  variant={homeType === "3BHK" ? "amber" : "outline"}
                  size="lg"
                  className="flex-1 h-20 flex-col gap-2"
                  onClick={() => handleHomeTypeChange("3BHK")}
                >
                  <Home size={24} />
                  <span>3 BHK</span>
                </Button>
              </div>
            </div>

            {/* Step 2: Bedroom Inputs */}
            <div className="bg-card rounded-xl p-6 shadow-soft border border-border">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-amber/10 flex items-center justify-center">
                  <BedDouble className="text-amber" size={20} />
                </div>
                <h3 className="text-lg font-semibold text-foreground">
                  Step 2: Bedroom Wardrobes
                </h3>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {bedrooms.map((bedroom, index) => (
                  <div key={index} className="space-y-2">
                    <Label
                      htmlFor={`bedroom-${index}`}
                      className="text-sm font-medium text-muted-foreground"
                    >
                      Bedroom {index + 1} Wardrobe Length (ft)
                    </Label>
                    <Input
                      id={`bedroom-${index}`}
                      type="number"
                      min="0"
                      step="0.5"
                      placeholder="e.g., 8"
                      value={bedroom.wardrobeLength || ""}
                      onChange={(e) =>
                        updateBedroom(index, parseFloat(e.target.value) || 0)
                      }
                      className="h-12"
                    />
                    <p className="text-xs text-muted-foreground">
                      Auto: Wardrobe (×7ft) + Loft (×3ft)
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Step 3: Kitchen Inputs */}
            <div className="bg-card rounded-xl p-6 shadow-soft border border-border">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-amber/10 flex items-center justify-center">
                  <UtensilsCrossed className="text-amber" size={20} />
                </div>
                <h3 className="text-lg font-semibold text-foreground">
                  Step 3: Kitchen
                </h3>
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="kitchen-length"
                  className="text-sm font-medium text-muted-foreground"
                >
                  Kitchen Length (ft)
                </Label>
                <Input
                  id="kitchen-length"
                  type="number"
                  min="0"
                  step="0.5"
                  placeholder="e.g., 10"
                  value={kitchen.length || ""}
                  onChange={(e) =>
                    setKitchen({ length: parseFloat(e.target.value) || 0 })
                  }
                  className="h-12 max-w-xs"
                />
                <p className="text-xs text-muted-foreground">
                  Auto: Base (×2.5ft) + Middle (×2ft) + Loft (×3ft)
                </p>
              </div>
            </div>

            {/* Step 4: TV Unit */}
            <div className="bg-card rounded-xl p-6 shadow-soft border border-border">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-amber/10 flex items-center justify-center">
                  <Tv className="text-amber" size={20} />
                </div>
                <h3 className="text-lg font-semibold text-foreground">
                  Step 4: TV Unit
                </h3>
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="tv-unit"
                  className="text-sm font-medium text-muted-foreground"
                >
                  TV Unit Area (Sq Ft)
                </Label>
                <Input
                  id="tv-unit"
                  type="number"
                  min="0"
                  step="1"
                  placeholder="e.g., 25"
                  value={tvUnitArea || ""}
                  onChange={(e) =>
                    setTvUnitArea(parseFloat(e.target.value) || 0)
                  }
                  className="h-12 max-w-xs"
                />
              </div>
            </div>
          </div>

          {/* Right Column - Live Quote Summary */}
          <div className="lg:col-span-2">
            <div className="lg:sticky lg:top-28">
              <div className="glass-card rounded-2xl p-6 border border-border shadow-elevated">
                <h3 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                  <span className="w-3 h-3 bg-amber rounded-full animate-pulse" />
                  Live Quote Summary
                </h3>

                {calculations.items.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <p>Enter dimensions to see your quote</p>
                  </div>
                ) : (
                  <>
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b border-border">
                            <th className="text-left py-3 text-sm font-semibold text-muted-foreground">
                              Item
                            </th>
                            <th className="text-right py-3 text-sm font-semibold text-muted-foreground">
                              Sq Ft
                            </th>
                            <th className="text-right py-3 text-sm font-semibold text-muted-foreground">
                              Rate
                            </th>
                            <th className="text-right py-3 text-sm font-semibold text-muted-foreground">
                              Cost
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {calculations.items.map((item, index) => (
                            <tr
                              key={index}
                              className="border-b border-border/50 animate-fade-in"
                              style={{ animationDelay: `${index * 50}ms` }}
                            >
                              <td className="py-3 text-sm text-foreground">
                                {item.name}
                              </td>
                              <td className="py-3 text-sm text-muted-foreground text-right">
                                {item.sqft.toFixed(1)}
                              </td>
                              <td className="py-3 text-sm text-muted-foreground text-right">
                                ₹{item.rate}
                              </td>
                              <td className="py-3 text-sm font-medium text-foreground text-right">
                                {formatCurrency(item.cost)}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <div className="mt-6 pt-4 border-t-2 border-amber/30">
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-semibold text-foreground">
                          Grand Total
                        </span>
                        <span className="text-2xl font-bold text-amber">
                          {formatCurrency(calculations.total)}
                        </span>
                      </div>
                    </div>

                    <Button variant="amber" className="w-full mt-6" size="lg">
                      Get Detailed Quote
                    </Button>
                  </>
                )}

                {/* Rate Card */}
                <div className="mt-6 p-4 bg-muted/50 rounded-lg">
                  <p className="text-xs text-muted-foreground font-medium mb-2">
                    Our Rates (per sq ft):
                  </p>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <span className="text-muted-foreground">
                      Wardrobe: ₹{RATES.bedroomWardrobe}
                    </span>
                    <span className="text-muted-foreground">
                      Bedroom Loft: ₹{RATES.bedroomLoft}
                    </span>
                    <span className="text-muted-foreground">
                      Kitchen Base: ₹{RATES.kitchenBase}
                    </span>
                    <span className="text-muted-foreground">
                      Kitchen Middle: ₹{RATES.kitchenMiddle}
                    </span>
                    <span className="text-muted-foreground">
                      Kitchen Loft: ₹{RATES.kitchenLoft}
                    </span>
                    <span className="text-muted-foreground">
                      TV Unit: ₹{RATES.tvUnit}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
