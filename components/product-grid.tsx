import { ProductCard } from "@/components/product-card"

const products = [
  {
    id: 1,
    name: "Classic Jello",
    image: "/colorful-jello-dessert-in-glass.jpg",
  },
  {
    id: 2,
    name: "Vanilla Custard",
    image: "/creamy-vanilla-custard-dessert.jpg",
  },
  {
    id: 3,
    name: "Rice Pudding",
    image: "/rice-pudding-with-cinnamon.jpg",
  },
  {
    id: 4,
    name: "Chocolate Mousse",
    image: "/chocolate-mousse-dessert.jpg",
  },
  {
    id: 5,
    name: "Tiramisu",
    image: "/tiramisu-dessert-layers.jpg",
  },
  {
    id: 6,
    name: "Crème Brûlée",
    image: "/creme-brulee-caramelized-top.jpg",
  },
  {
    id: 7,
    name: "Panna Cotta",
    image: "/panna-cotta-with-berries.jpg",
  },
  {
    id: 8,
    name: "Fruit Trifle",
    image: "/fruit-trifle-layers-dessert.jpg",
  },
  {
    id: 9,
    name: "Cheesecake",
    image: "/creamy-cheesecake-slice.jpg",
  },
  {
    id: 10,
    name: "Flan",
    image: "/caramel-flan-dessert.jpg",
  },
  {
    id: 11,
    name: "Bread Pudding",
    image: "/bread-pudding-with-sauce.jpg",
  },
  {
    id: 12,
    name: "Chocolate Pudding",
    image: "/chocolate-pudding-cup.jpg",
  },
  {
    id: 13,
    name: "Strawberry Jello",
    image: "/strawberry-jello-dessert.jpg",
  },
  {
    id: 14,
    name: "Banana Pudding",
    image: "/banana-pudding-layers.jpg",
  },
  {
    id: 15,
    name: "Lemon Tart",
    image: "/lemon-tart-dessert.jpg",
  },
  {
    id: 16,
    name: "Coconut Pudding",
    image: "/coconut-pudding-dessert.jpg",
  },
  {
    id: 17,
    name: "Caramel Custard",
    image: "/placeholder.svg?height=400&width=400",
  },
  {
    id: 18,
    name: "Berry Parfait",
    image: "/placeholder.svg?height=400&width=400",
  },
  {
    id: 19,
    name: "Mango Pudding",
    image: "/placeholder.svg?height=400&width=400",
  },
  {
    id: 20,
    name: "Coffee Panna Cotta",
    image: "/placeholder.svg?height=400&width=400",
  },
]

export function ProductGrid() {
  return (
    <section className="container px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8 text-center">
        <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
          Our Premium Collection
        </h2>
        <p className="mt-3 text-pretty text-muted-foreground sm:text-lg">
          Handcrafted desserts made with love and the finest ingredients
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}
