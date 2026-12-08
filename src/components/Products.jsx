import { products } from '../config/site'
import ProductCard from './ProductCard'
import Reveal from './Reveal'
import SectionHead from './SectionHead'
export default function Products() {
  return (
    <section id="products" className="py-24 bg-white/60">
      <div className="max-w-7xl mx-auto px-5">
        <SectionHead label="আমাদের পণ্য" title="ছোট বাগান থেকে বড় খামার – সব প্রয়োজনের জন্য">
          প্যাকেটের সাইজ ও দাম সম্পর্কে সরাসরি জানতে WhatsApp বা কল করুন।
        </SectionHead>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((p, k) => <Reveal key={p.id} delay={k * 120}><ProductCard product={p} /></Reveal>)}
        </div>
      </div>
    </section>
  )
}
