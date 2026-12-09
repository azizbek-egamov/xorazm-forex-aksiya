import { type NextRequest, NextResponse } from "next/server"
import { escapeHtml, formatTashkentTime, getTelegramConfig, sendTelegramHtmlMessage } from "@/lib/telegram"

async function validateImage(file: File): Promise<void> {
  const allowedTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp"]
  if (!allowedTypes.includes(file.type)) {
    throw new Error("Faqat JPEG, PNG yoki WebP formatdagi rasmlar qabul qilinadi")
  }
  if (file.size > 10 * 1024 * 1024) {
    throw new Error("Rasm hajmi 10MB dan oshmasligi kerak")
  }
  if (file.size < 1024) {
    throw new Error("Rasm fayli juda kichik")
  }
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()

    const courseName = String(formData.get("courseName") ?? "").trim()
    const coursePrice = String(formData.get("coursePrice") ?? "").trim()
    const giftText = String(formData.get("giftText") ?? "").trim()
    const birthDate = String(formData.get("birthDate") ?? "").trim()
    const fullName = String(formData.get("fullName") ?? "").trim()
    const phone = String(formData.get("phone") ?? "").trim()
    const receiptImage = formData.get("receiptImage") as File | null

    if (!courseName || !coursePrice || !fullName || !phone || !receiptImage) {
      return NextResponse.json({ error: "Barcha maydonlar to‘ldirilishi shart" }, { status: 400 })
    }

    try {
      await validateImage(receiptImage)
    } catch (imageError) {
      return NextResponse.json(
        { error: imageError instanceof Error ? imageError.message : "Rasmni tekshirishda xatolik" },
        { status: 400 },
      )
    }

    const lines = [
      `🎄 <b>YANGI YIL AKSIYASI — YANGI BUYURTMA</b> 🎁`,
      "",
      `👤 <b>Mijoz:</b> ${escapeHtml(fullName)}`,
      `📞 <b>Telefon:</b> ${escapeHtml(phone)}`,
      `🎯 <b>Aksiya / Mahsulot:</b> ${escapeHtml(courseName)}`,
      `💰 <b>Jami to‘lov:</b> ${escapeHtml(coursePrice)}`,
    ]

    if (giftText) {
      lines.push(`🎁 <b>Sovg‘a:</b> ${escapeHtml(giftText)}`)
    }
    if (birthDate) {
      lines.push(`🪪 <b>Tug‘ilgan sana (21 yoshgacha):</b> ${escapeHtml(birthDate)}`)
    }

    lines.push(
      "",
      `📅 <b>Vaqt:</b> ${escapeHtml(formatTashkentTime())}`,
      `🌐 <b>Manba:</b> Xorazm Forex Yangi Yil Aksiyasi sayti`,
      `💳 <b>To‘lov cheki:</b> Quyida biriktirilgan`,
    )

    await sendTelegramHtmlMessage(lines.join("\n"))

    const { token, chatId } = getTelegramConfig()
    const imageFormData = new FormData()
    imageFormData.append("chat_id", chatId)
    imageFormData.append("photo", receiptImage, receiptImage.name)
    imageFormData.append("caption", `💳 ${fullName} — ${courseName} (${coursePrice})`)

    const imageResponse = await fetch(`https://api.telegram.org/bot${token}/sendPhoto`, {
      method: "POST",
      body: imageFormData,
    })

    if (!imageResponse.ok) {
      const errorData = await imageResponse.json().catch(() => ({}))
      console.error("Telegram Image API Error:", errorData)
      throw new Error("Telegram rasm yuborishda xatolik")
    }

    return NextResponse.json({
      success: true,
      message: "Aksiya buyurtmangiz muvaffaqiyatli yuborildi!",
    })
  } catch (error) {
    console.error("Promo enrollment error:", error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Buyurtma yuborishda xatolik yuz berdi" },
      { status: 500 },
    )
  }
}
