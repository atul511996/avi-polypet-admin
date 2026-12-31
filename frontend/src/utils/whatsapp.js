export function whatsappLink(number, message) {
  const phone = String(number || '8210035866').replace(/\D/g, '')
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
}

export function productEnquiryMessage(product) {
  const details = [
    product?.name,
    product?.capacity,
    product?.category,
    product?.material,
  ]
    .filter(Boolean)
    .join(' ')

  return `Hello AVI Polypet Team, I am interested in your ${product?.name || 'PET packaging'} ${product?.capacity || ''}. Please share the wholesale pricing and MOQ details.${details ? ` Product details: ${details}.` : ''}`
}

export function generalEnquiryMessage() {
  return 'Hello AVI Polypet Team, I would like to enquire about your PET jars and bottles. Please share wholesale pricing and MOQ details.'
}
