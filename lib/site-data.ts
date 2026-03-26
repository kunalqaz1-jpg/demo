export const heroPhrases = [
  {
    lead: "FORGED",
    trail: "IN STRENGTH."
  },
  {
    lead: "BUILT",
    trail: "FOR INDUSTRY."
  }
] as const;

export const trustMetrics = [
  {
    value: "30+",
    label: "Years of regional trade trust"
  },
  {
    value: "4",
    label: "Core industrial supply categories"
  },
  {
    value: "Fast",
    label: "Dispatch-first service mindset"
  }
] as const;

export const products = [
  {
    id: "roofing-sheets",
    index: "01",
    name: "Roofing Sheets",
    description:
      "Weather-ready profiles engineered for confident coverage, fast install cycles, and a sharper finish on every project.",
    image:
      "https://images.unsplash.com/photo-1767685183993-4c0e8117b2c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1400&ixlib=rb-4.1.0",
    specs: ["Long-span profiles", "Clean folded edges", "Jobsite-ready finish"]
  },
  {
    id: "galvanized-sheets",
    index: "02",
    name: "Galvanized Sheets",
    description:
      "Zinc-protected sheet stock built for resilience, consistency, and a premium industrial surface that lasts under pressure.",
    image:
      "https://images.unsplash.com/photo-1682088515100-0106626fdf80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1400&ixlib=rb-4.1.0",
    specs: ["Corrosion resistance", "Consistent gauge", "Smooth metallic tone"]
  },
  {
    id: "pipes-channels",
    index: "03",
    name: "Pipes & Channels",
    description:
      "Structural supply with clean geometry, precise fabrication feel, and dependable stock movement for modern builds.",
    image:
      "https://images.unsplash.com/photo-1720036236632-fdb6211cf317?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1400&ixlib=rb-4.1.0",
    specs: ["Hollow sections", "Channel profiles", "Reliable availability"]
  },
  {
    id: "industrial-materials",
    index: "04",
    name: "Industrial Materials",
    description:
      "A curated metal supply mix for fabrication, infrastructure, and trade teams who expect speed without compromising quality.",
    image:
      "https://images.unsplash.com/photo-1568312230900-d619270579c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1400&ixlib=rb-4.1.0",
    specs: ["Trade-ready inventory", "Project support", "Multi-category sourcing"]
  }
] as const;

export const advantages = [
  {
    id: "precision",
    title: "Premium-grade stock",
    description:
      "Material quality is treated like a brand statement, not a commodity afterthought.",
    icon: "precision"
  },
  {
    id: "dispatch",
    title: "Fast-moving supply rhythm",
    description:
      "Responsive stock flow keeps contractors, dealers, and fabricators moving with less friction.",
    icon: "dispatch"
  },
  {
    id: "guidance",
    title: "Human trade intelligence",
    description:
      "Decades of trusted buying conversations become practical support across every order.",
    icon: "guidance"
  },
  {
    id: "consistency",
    title: "Consistency across every brief",
    description:
      "From roofing to structural supply, the finish, timing, and service level stay refined.",
    icon: "consistency"
  }
] as const;

export const testimonials = [
  {
    name: "Arvind Patel",
    company: "Patel Infra Systems",
    review:
      "Clean material, confident service, and dispatch that feels thought through. Every order lands like a premium supply operation.",
    rotation: "-7deg"
  },
  {
    name: "Mehul Construction Co.",
    company: "Industrial Roofing Partner",
    review:
      "The product quality is dependable, but the real difference is how calm and organised the buying experience feels.",
    rotation: "6deg"
  },
  {
    name: "N. R. Fabricators",
    company: "Structural Fabrication Team",
    review:
      "They understand industrial timelines. Stock arrives right, the finish is strong, and we spend less time chasing certainty.",
    rotation: "-4deg"
  }
] as const;

export const galleryItems = [
  {
    id: "gallery-01",
    title: "Refined Metal Surface",
    caption: "Industrial sheen under controlled light.",
    image:
      "https://images.unsplash.com/photo-1682088515100-0106626fdf80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200&ixlib=rb-4.1.0"
  },
  {
    id: "gallery-02",
    title: "Corrugated Rhythm",
    caption: "Roofing profiles treated like sculpture.",
    image:
      "https://images.unsplash.com/photo-1767685183993-4c0e8117b2c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200&ixlib=rb-4.1.0"
  },
  {
    id: "gallery-03",
    title: "Structural Flow",
    caption: "Pipes, channels, and geometry in motion.",
    image:
      "https://images.unsplash.com/photo-1720036236632-fdb6211cf317?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200&ixlib=rb-4.1.0"
  },
  {
    id: "gallery-04",
    title: "Industrial Glow",
    caption: "Heat, sparks, and premium contrast.",
    image:
      "https://images.unsplash.com/photo-1568312230900-d619270579c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200&ixlib=rb-4.1.0"
  },
  {
    id: "gallery-05",
    title: "Steel Grid",
    caption: "Order, alignment, and build precision.",
    image:
      "https://images.unsplash.com/photo-1720036236632-fdb6211cf317?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200&ixlib=rb-4.1.0&sat=-100"
  },
  {
    id: "gallery-06",
    title: "Machined Reflection",
    caption: "Surface detail with cinematic depth.",
    image:
      "https://images.unsplash.com/photo-1682088515100-0106626fdf80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200&ixlib=rb-4.1.0&sat=-30"
  }
] as const;

export const contactDetails = {
  phoneDisplay: "+91 98765 43210",
  phoneHref: "tel:+919876543210",
  whatsappHref:
    "https://wa.me/919876543210?text=Hello%20Jawai%20Metals%2C%20I%27d%20like%20a%20quote.",
  email: "hello@jawai-metals.com"
} as const;
