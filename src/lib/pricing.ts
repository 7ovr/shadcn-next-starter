// Both prices are for one month: yearly is what a month costs when twelve are billed at once.
type Price = { monthly: number; yearly: number }

export function yearlySaving({ monthly, yearly }: Price) {
  return (monthly - yearly) * 12
}

export function formatPrice(value: number) {
  return `$${value.toLocaleString('en-US')}`
}
