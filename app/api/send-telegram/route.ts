import { type NextRequest, NextResponse } from "next/server"
import { escapeHtml, formatTashkentTime, sendTelegramHtmlMessage } from "@/lib/telegram"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const name = String(body?.name ?? "").trim()
    const phone = String(body?.phone ?? "").trim()
    const message = String(body?.message ?? "").trim()

    if (!name || !phone || !message) {
      return NextResponse.json({ error: "Barcha maydonlar to‘ldirilishi shart" }, { status: 400 })
    }

    const text = [
      "🔥 <b>YANGI YIL AKSIYASI — MIJOZ MUROJAATI</b> 🎄",
      "",
      `👤 <b>Ism:</b> ${escapeHtml(name)}`,
      `📞 <b>Telefon:</b> ${escapeHtml(phone)}`,
      `💬 <b>Tafsilotlar:</b>\n${escapeHtml(message)}`,
      "",
      `📅 <b>Vaqt:</b> ${escapeHtml(formatTashkentTime())}`,
      "🌐 <b>Manba:</b> Xorazm Forex Yangi Yil Aksiyasi sayti",
    ].join("\n")

    await sendTelegramHtmlMessage(text)

    return NextResponse.json({
      success: true,
      message: "So‘rovingiz muvaffaqiyatli yuborildi!",
    })
  } catch (error) {
    console.error("Send telegram error:", error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Xabar yuborishda xatolik yuz berdi" },
      { status: 500 },
    )
  }
}
