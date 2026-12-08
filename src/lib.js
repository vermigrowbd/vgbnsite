import { site } from './config/site'
export const waLink = (m = site.defaultMessage) => `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(m)}`
export const productMessage = (p) => `আসসালামু আলাইকুম, আমি "${p.name}" (${p.packaging}) সম্পর্কে জানতে চাই। দাম ও ডেলিভারির তথ্য জানাবেন, প্লিজ।`
