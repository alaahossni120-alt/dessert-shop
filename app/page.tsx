import { ProductGrid } from "@/components/product-grid"
import { Header } from "@/components/header"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <ProductGrid />
    </main>
  )
}
