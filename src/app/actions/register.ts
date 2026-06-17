"use server";

import { headers } from "next/headers";
import { registerSchema, type RegisterInput } from "@/lib/schema";
import { prisma } from "@/lib/prisma";

const TURNSTILE_SECRET_KEY = process.env.TURNSTILE_SECRET_KEY || "1x0000000000000000000000000000000AA"; // Dummy secret for testing

export async function registerAction(data: RegisterInput) {
  try {
    // 1. Get user IP
    const headersList = await headers();
    const forwardedFor = headersList.get("x-forwarded-for");
    const realIp = headersList.get("x-real-ip");
    const ipAddress = forwardedFor ? forwardedFor.split(',')[0].trim() : (realIp || "127.0.0.1");

    // 2. Validate Turnstile Token
    const formData = new FormData();
    formData.append('secret', TURNSTILE_SECRET_KEY);
    formData.append('response', data.turnstileToken);
    formData.append('remoteip', ipAddress);

    const turnstileResult = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      body: formData,
      method: 'POST',
    });
    
    const turnstileOutcome = await turnstileResult.json();
    if (!turnstileOutcome.success) {
      return { success: false, error: "CAPTCHA verification failed. Please try again." };
    }

    // 3. Rate Limiting Check (Max 3 per hour from same IP)
    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000);
    const recentAttempts = await prisma.registrationLog.count({
      where: {
        ipAddress,
        createdAt: {
          gte: oneHourAgo
        }
      }
    });

    if (recentAttempts >= 3) {
      return { success: false, error: "Too many registrations from this IP address. Please try again later." };
    }

    // 4. Validate Input Data
    const parsedData = registerSchema.safeParse(data);
    if (!parsedData.success) {
      return { success: false, error: "Invalid registration data provided." };
    }

    // 5. Check for Duplicates (Email or Reg Number)
    const existingUser = await prisma.user.findFirst({
      where: {
        OR: [
          { email: parsedData.data.email },
          { registrationNumber: parsedData.data.registrationNumber }
        ]
      }
    });

    if (existingUser) {
      if (existingUser.email === parsedData.data.email) {
        return { success: false, error: "An account with this email already exists." };
      }
      return { success: false, error: "An account with this registration number already exists." };
    }

    // 6. Insert User into DB
    await prisma.$transaction([
      prisma.user.create({
        data: {
          fullName: parsedData.data.fullName,
          email: parsedData.data.email,
          registrationNumber: parsedData.data.registrationNumber,
          phoneNumber: parsedData.data.phoneNumber,
          college: parsedData.data.college,
          isVitStudent: parsedData.data.isVitStudent === "yes",
        }
      }),
      prisma.registrationLog.create({
        data: {
          ipAddress
        }
      })
    ]);

    return { success: true };

  } catch (error) {
    console.error("Registration Error:", error);
    return { success: false, error: "An internal server error occurred. Please try again." };
  }
}
