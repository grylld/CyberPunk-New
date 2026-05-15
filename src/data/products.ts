export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  description: string;
}

export const products: Product[] = [
  {
    id: "neurovibe-mk1",
    name: "NEUROVIBE MK-I",
    price: 230,
    category: "Headwear",
    image: "https://image.pollinations.ai/prompt/A%20dark%20futuristic%20cyberpunk%20helmet%20with%20glowing%20red%20neon%20lights%20on%20a%20pure%20black%20background,%20high%20fashion%20photography,%20techwear%208k?nologo=true",
    description: "Advanced neural feedback headset optimized for seamless sensory integration. Made from lightweight carbon polymers."
  },
  {
    id: "voidblade",
    name: "VOIDBLADE",
    price: 120,
    category: "Accessories",
    image: "https://image.pollinations.ai/prompt/A%20sleek%20futuristic%20cyberpunk%20baton%20blade%20weapon%20with%20glowing%20red%20neon%20lights,%20pure%20black%20background,%20dark%20matte%20metal%208k?nologo=true",
    description: "Concealed micro-accessory carved from void-matter derivative. A subtle yet striking addition to any dark-tech fit."
  },
  {
    id: "shadow-circuit",
    name: "SHADOW CIRCUIT JACKET",
    price: 450,
    category: "Outerwear",
    image: "https://image.pollinations.ai/prompt/A%20futuristic%20cyberpunk%20techwear%20jacket,%20back%20view,%20dark%20fabric,%20glowing%20cyan%20green%20circuitry%20patterns%20on%20the%20back,%20pure%20black%20background%208k?nologo=true",
    description: "Thermally regulated outerwear with passive EMF shielding woven into the matrix fabric. Adaptable to any urban environment."
  },
  {
    id: "exo-strider",
    name: "EXO-STRIDER BOOTS",
    price: 310,
    category: "Footwear",
    image: "https://image.pollinations.ai/prompt/Cyberpunk%20techwear%20boots%20high%20fashion%20black%20background%208k?nologo=true&seed=124",
    description: "Kinetic-absorbing treads equipped with magnetic locking capabilities for extreme vertical traversal."
  },
  {
    id: "synth-weave",
    name: "SYNTH-WEAVE CARGO",
    price: 190,
    category: "Bottoms",
    image: "https://image.pollinations.ai/prompt/cyberpunk%20tactical%20pants%20isolated%20black%20background?width=800&height=1200&nologo=true&seed=42",
    description: "High-mobility tactical pants built with nano-fiber mesh. Resistant to urban hazards and completely breathable."
  },
  {
    id: "holo-visor",
    name: "ECLIPSE HOLO-VISOR",
    price: 145,
    category: "Eyewear",
    image: "https://image.pollinations.ai/prompt/Sleek%20high-fashion%20cyberpunk%20augmented%20reality%20visor%20shades,%20dark%20reactive%20tinting,%20glowing%20red%20data%20overlay,%20pure%20black%20background%208k?nologo=true",
    description: "Augmented reality shades with reactive tinting and integrated data overlay capabilities."
  }
];
