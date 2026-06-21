// Zarinpal payment gateway integration
// Docs: https://docs.zarinpal.com/paymentGateway/

const isSandbox = process.env.ZARINPAL_SANDBOX === 'true'

const BASE_URL = isSandbox
  ? 'https://sandbox.zarinpal.com/pg/v4/payment'
  : 'https://payment.zarinpal.com/pg/v4/payment'

const STARTPAY_URL = isSandbox
  ? 'https://sandbox.zarinpal.com/pg/StartPay'
  : 'https://www.zarinpal.com/pg/StartPay'

export async function requestPayment({
  amount,
  description,
  callbackUrl,
  mobile,
}: {
  amount: number // in Tomans; Zarinpal v4 expects Tomans (not Rials) when using IRT currency
  description: string
  callbackUrl: string
  mobile?: string
}) {
  const res = await fetch(`${BASE_URL}/request.json`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      merchant_id: process.env.ZARINPAL_MERCHANT_ID,
      amount,
      currency: 'IRT',
      description,
      callback_url: callbackUrl,
      metadata: mobile ? { mobile } : undefined,
    }),
  })

  const data = await res.json()

  if (data?.data?.code === 100) {
    return {
      success: true as const,
      authority: data.data.authority as string,
      paymentUrl: `${STARTPAY_URL}/${data.data.authority}`,
    }
  }

  return {
    success: false as const,
    error: data?.errors?.message || 'خطا در اتصال به درگاه پرداخت',
  }
}

export async function verifyPayment({
  amount,
  authority,
}: {
  amount: number
  authority: string
}) {
  const res = await fetch(`${BASE_URL}/verify.json`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      merchant_id: process.env.ZARINPAL_MERCHANT_ID,
      amount,
      authority,
    }),
  })

  const data = await res.json()

  if (data?.data?.code === 100 || data?.data?.code === 101) {
    return {
      success: true as const,
      refId: data.data.ref_id as string,
    }
  }

  return {
    success: false as const,
    error: data?.errors?.message || 'پرداخت تأیید نشد',
  }
}
