import Image from "next/image"

export default function ProductCard({ product }: any) {
  return (
    <div className="border rounded p-4">
      <Image
        src={product.image}
        alt={product.name}
        width={300}
        height={300}
        className="rounded"
      />
      <h3 className="mt-4 font-semibold">{product.name}</h3>
      <p className="text-accent">{product.price}</p>
    </div>
  )
}
