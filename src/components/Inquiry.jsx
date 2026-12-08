import { useState } from 'react'
import { products, site } from '../config/site'
import { waLink } from '../lib'
import { WhatsAppButton, CallButton } from './Buttons'
import Reveal from './Reveal'
const field = 'w-full bg-white/10 border border-white/25 px-4 py-3 text-cream placeholder:text-cream/55 focus:outline-none focus:border-leaf'
export default function Inquiry() {
  const [f, setF] = useState({ name: '', phone: '', product: products[0].name, qty: '', note: '' })
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  // স্ট্যাটিক হোস্টিংয়ে ইমেইল পাঠানো যায় না, তাই ফর্ম WhatsApp মেসেজ তৈরি করে
  const submit = (e) => {
    e.preventDefault()
    const m = `আসসালামু আলাইকুম, আমি ${f.name || '—'} (ফোন: ${f.phone || '—'})। আমি "${f.product}" নিতে চাই। পরিমাণ: ${f.qty || '—'}। ${f.note}`
    window.open(waLink(m), '_blank', 'noopener')
  }
  return (
    <section id="contact" className="bg-primary text-cream py-24">
      <div className="max-w-7xl mx-auto px-5 grid lg:grid-cols-2 gap-14">
        <Reveal>
          <h2 className="text-4xl lg:text-5xl font-extrabold">আপনার জমি বা ব্যবসার জন্য মানসম্পন্ন ভার্মি কম্পোস্ট খুঁজছেন?</h2>
          <p className="mt-6 text-lg text-cream/90 max-w-lg">কৃষক, নার্সারি, ডিলার ও কৃষি-ব্যবসায়ীদের জন্য পাইকারি সরবরাহ আছে। কী লাগবে জানান – আমরা বিস্তারিত জানাবো।</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <WhatsAppButton>বাল্ক কোটেশন চান</WhatsAppButton>
            {site.phones.map((p, k) => <CallButton key={p.tel} index={k} />)}
          </div>
          <p className="mt-8 text-cream/90">{site.address}</p>
          <a href={site.facebookUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block underline underline-offset-4">facebook.com/vermigrowbd</a>
        </Reveal>
        <Reveal delay={150}>
          <form onSubmit={submit} className="bg-forest p-7 sm:p-9 space-y-4">
            <h3 className="text-2xl font-bold">অর্ডার / জিজ্ঞাসা পাঠান</h3>
            <label className="block"><span className="sr-only">আপনার নাম</span><input className={field} placeholder="আপনার নাম" value={f.name} onChange={set('name')} required /></label>
            <label className="block"><span className="sr-only">মোবাইল নম্বর</span><input className={field} placeholder="মোবাইল নম্বর" type="tel" value={f.phone} onChange={set('phone')} /></label>
            <label className="block"><span className="sr-only">পণ্য</span>
              <select className={field} value={f.product} onChange={set('product')}>{products.map((p) => <option key={p.id} className="text-forest">{p.name}</option>)}</select></label>
            <label className="block"><span className="sr-only">পরিমাণ</span><input className={field} placeholder="কত কেজি / টন লাগবে?" value={f.qty} onChange={set('qty')} /></label>
            <label className="block"><span className="sr-only">বার্তা</span><textarea className={field} rows="3" placeholder="ডেলিভারির ঠিকানা বা অন্য কিছু জানাতে চাইলে লিখুন" value={f.note} onChange={set('note')} /></label>
            <button className="w-full bg-leaf text-forest font-bold py-3.5 hover:bg-white transition-colors">WhatsApp-এ পাঠান</button>
            <p className="text-xs text-cream/60">বাটনে চাপ দিলে আপনার তথ্যসহ WhatsApp খুলবে। এই ওয়েবসাইটে কোনো তথ্য জমা থাকে না।</p>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
