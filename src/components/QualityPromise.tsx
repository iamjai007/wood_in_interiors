import { Shield, TreePine, Layers, Sparkles, Image } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Branded Plywood (18mm/19mm) Only",
    description: "We use only certified, premium quality plywood for lasting durability.",
  },
  {
    icon: TreePine,
    title: "Fresh Pine Wood & Black Board Doors",
    description: "Natural materials that bring warmth and elegance to your space.",
  },
  {
    icon: Layers,
    title: "1mm Designer Laminates",
    description: "Latest collection with hundreds of textures and patterns to choose from.",
  },
  {
    icon: Sparkles,
    title: "1.5mm Acrylics (Premium Finish)",
    description: "High-gloss finishes that add a touch of luxury to your interiors.",
  },
  {
    icon: Image,
    title: "Expert Mimicry",
    description: "We recreate designs from Pinterest/Instagram perfectly to match your vision.",
  },
];

export const QualityPromise = () => {
  return (
    <section id="services" className="py-20 bg-navy">
      <div className="container mx-auto section-padding">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-amber font-semibold tracking-wider uppercase text-sm mb-4">
            Our Commitment
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Quality Promise
          </h2>
          <p className="text-primary-foreground/70 text-lg max-w-2xl mx-auto">
            We never compromise on quality. Every project is crafted with
            premium materials and meticulous attention to detail.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-6 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-amber/30 transition-all duration-300 animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-14 h-14 rounded-lg bg-amber/20 flex items-center justify-center mb-4 group-hover:bg-amber/30 group-hover:scale-110 transition-all duration-300">
                <feature.icon className="text-amber" size={28} />
              </div>
              <h3 className="text-lg font-semibold text-primary-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-primary-foreground/60 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-4 bg-amber/10 border border-amber/30 rounded-full px-8 py-4">
            <Sparkles className="text-amber" />
            <span className="text-primary-foreground font-medium">
              100% Satisfaction Guaranteed
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
