export function formatToman(amount: number): string {
  return new Intl.NumberFormat('fa-IR').format(amount)
}

export function toPersianDigits(input: string | number): string {
  const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹']
  return String(input).replace(/[0-9]/g, (d) => persianDigits[Number(d)])
}

export function generateOrderNumber(): string {
  const now = Date.now().toString().slice(-8)
  const rand = Math.floor(Math.random() * 900 + 100)
  return `GM-${now}${rand}`
}
