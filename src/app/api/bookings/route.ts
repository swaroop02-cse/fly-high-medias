import { NextRequest, NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import { BRAND, buildWhatsAppUrl } from "@/data/brand";
import { isAdminAuthenticated } from "@/lib/admin-auth";

const DATA_DIR = path.join(process.cwd(), "data");
const BOOKINGS_FILE = path.join(DATA_DIR, "bookings.json");

export interface BookingRecord {
  reference: string;
  name: string;
  phone: string;
  email: string;
  companyName: string;
  campaignCategory: string;
  preferredDate: string;
  duration: string;
  targetAudience: string;
  platforms: string[];
  budget: string;
  requirements: string;
  additionalInfo: string;
  whatsappDelivered: boolean;
  createdAt: string;
}

function generateBookingReference(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `FHM-${y}${m}${d}-${rand}`;
}

async function readBookings(): Promise<BookingRecord[]> {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    const raw = await fs.readFile(BOOKINGS_FILE, "utf-8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function saveBooking(record: BookingRecord): Promise<boolean> {
  try {
    const existing = await readBookings();
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(
      BOOKINGS_FILE,
      JSON.stringify([record, ...existing], null, 2),
      "utf-8"
    );
    return true;
  } catch (err) {
    console.error("Failed to persist booking record:", err);
    return false;
  }
}

async function sendViaWhatsAppBackend(messageText: string): Promise<boolean> {
  const token = process.env.WHATSAPP_ACCESS_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const recipient =
    process.env.WHATSAPP_RECIPIENT_NUMBER || BRAND.whatsappNumber;

  if (token && phoneNumberId) {
    try {
      const res = await fetch(
        `https://graph.facebook.com/v21.0/${phoneNumberId}/messages`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            messaging_product: "whatsapp",
            to: recipient,
            type: "text",
            text: { body: messageText },
          }),
        }
      );
      if (res.ok) return true;
    } catch {
      // fall through to next provider
    }
  }

  const callMeBotKey = process.env.CALLMEBOT_API_KEY;
  if (callMeBotKey) {
    try {
      const url = `https://api.callmebot.com/whatsapp.php?phone=${encodeURIComponent(
        recipient
      )}&text=${encodeURIComponent(messageText)}&apikey=${encodeURIComponent(
        callMeBotKey
      )}`;
      const res = await fetch(url, { method: "GET" });
      if (res.ok) return true;
    } catch {
      // fall through to webhook
    }
  }

  const webhookUrl = process.env.WHATSAPP_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          to: recipient,
          message: messageText,
        }),
      });
      return res.ok;
    } catch {
      return false;
    }
  }

  return false;
}

export async function GET() {
  const isAdmin = await isAdminAuthenticated();
  if (!isAdmin) {
    return NextResponse.json(
      { error: "Unauthorized. Admin sign-in is required." },
      { status: 401 }
    );
  }
  const bookings = await readBookings();
  return NextResponse.json({ bookings });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const name = String(body?.name ?? "").trim();
    const phone = String(body?.phone ?? "").trim();
    const email = String(body?.email ?? "").trim();
    const companyName = String(body?.companyName ?? "").trim();
    const campaignCategory = String(body?.campaignCategory ?? "").trim();
    const preferredDate = String(body?.preferredDate ?? "").trim();
    const duration = String(body?.duration ?? "").trim();
    const targetAudience = String(body?.targetAudience ?? "").trim();
    const platforms = Array.isArray(body?.platforms)
      ? body.platforms.map((p: unknown) => String(p).trim()).filter(Boolean)
      : [];
    const budget = String(body?.budget ?? "").trim();
    const requirements = String(body?.requirements ?? "").trim();
    const additionalInfo = String(body?.additionalInfo ?? "").trim();

    if (name.length < 2) {
      return NextResponse.json(
        { error: "Please enter a valid full name." },
        { status: 400 }
      );
    }

    if (phone.replace(/\D/g, "").length < 10) {
      return NextResponse.json(
        { error: "Please enter a valid 10+ digit phone number." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (!campaignCategory || requirements.length < 10 || platforms.length === 0) {
      return NextResponse.json(
        {
          error:
            "Please complete campaign category, at least one platform, and campaign requirements.",
        },
        { status: 400 }
      );
    }

    const reference = generateBookingReference();

    const lines = [
      `FLY HIGH MEDIA — CAMPAIGN INQUIRY`,
      `Booking Reference: ${reference}`,
      ``,
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Email: ${email}`,
      `Company / Organization: ${companyName || "Not specified"}`,
      `Campaign Category: ${campaignCategory}`,
      `Preferred Start Date: ${preferredDate || "Flexible"}`,
      `Duration: ${duration || "Not specified"}`,
      `Target Audience: ${targetAudience || "Not specified"}`,
      `Platforms: ${platforms.join(", ")}`,
      `Estimated Budget: ${budget || "Not specified"}`,
      ``,
      `Campaign Requirements:`,
      requirements,
    ];

    if (additionalInfo) {
      lines.push("", `Additional Information:`, additionalInfo);
    }

    const formattedMessage = lines.join("\n");
    const whatsappDelivered = await sendViaWhatsAppBackend(formattedMessage);

    const record: BookingRecord = {
      reference,
      name,
      phone,
      email,
      companyName,
      campaignCategory,
      preferredDate,
      duration,
      targetAudience,
      platforms,
      budget,
      requirements,
      additionalInfo,
      whatsappDelivered,
      createdAt: new Date().toISOString(),
    };

    const savedToDisk = await saveBooking(record);

    return NextResponse.json(
      {
        ok: true,
        reference,
        savedToDisk,
        whatsappDelivered,
        message: formattedMessage,
        whatsappUrl: buildWhatsAppUrl(formattedMessage),
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Booking submission error:", err);
    return NextResponse.json(
      { error: "Unable to process booking inquiry. Please try again." },
      { status: 500 }
    );
  }
}
