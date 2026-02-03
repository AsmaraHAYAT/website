import { products } from "@/data/products"
import ProductCard from "@/components/ProductCard"

export default function ProductsPage() {
  return (
    <section className="px-10 py-16">
      <h2 className="text-4xl font-bold mb-8">Products</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}
