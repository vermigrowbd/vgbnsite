import { Plus } from 'lucide-react'
import { faqs } from '../config/site'
import SectionHead from './SectionHead'
export default function FAQ() {
  return (
    <section id="faq" className="py-24 max-w-4xl mx-auto px-5">
      <SectionHead label="প্রশ্নোত্তর" title="সচরাচর জিজ্ঞাসা" />
      <div className="divide-y divide-forest/15 border-y border-forest/15">
        {faqs.map((f) => (
          <details key={f.q} className="group py-5">
            <summary className="flex justify-between items-center gap-4 cursor-pointer list-none font-display text-xl font-bold">
              {f.q}<Plus className="shrink-0 text-primary group-open:rotate-45 transition-transform" />
            </summary>
            <p className="mt-3 text-forest/75 text-lg">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
