import { NextRequest, NextResponse } from "next/server"

const ROUTER_API_URL = "https://openrouter.ai/api/v1/chat/completions"
const MODEL_MAP: Record<string, string> = {
  "nano-banana": "google/gemini-2.5-flash-image",
  "nano-banana-pro": "google/gemini-2.5-flash-image",
  seedream: "google/gemini-2.5-flash-image",
}

type GeneratePayload = {
  prompt: string
  image: string
  model?: string
}

const extractImageUrl = (responseBody: unknown): string | null => {
  if (!responseBody || typeof responseBody !== "object") {
    return null
  }

  const completion = (responseBody as any)?.choices?.[0]
  const message = completion?.message
  const contentCandidates = Array.isArray(message?.content) ? message.content : []
  const imageCandidates = Array.isArray(message?.images) ? message.images : []

  const allCandidates = [...imageCandidates, ...contentCandidates, completion, message]

  const readUrlFromEntry = (entry: any) => {
    if (!entry || typeof entry !== "object") return null
    return (
      entry?.image_url?.url ||
      entry?.image?.url ||
      entry?.image_url ||
      entry?.url ||
      null
    )
  }

  const imageCandidate = allCandidates.find(
    (entry) =>
      entry?.type?.toString().includes("image") ||
      Boolean(readUrlFromEntry(entry)),
  )

  const structuredImageUrl =
    Array.isArray(message?.structured_outputs) &&
    message.structured_outputs
      .map(readUrlFromEntry)
      .find(Boolean)

  const primaryImageUrl = readUrlFromEntry(imageCandidate) ?? readUrlFromEntry(completion) ?? readUrlFromEntry(message)
  const fallbackImageUrl = structuredImageUrl
  const finalImageUrl = primaryImageUrl || fallbackImageUrl

  return typeof finalImageUrl === "string" ? finalImageUrl : null
}

export async function POST(request: NextRequest) {
  let payload: GeneratePayload
  try {
    payload = await request.json()
  } catch (error) {
    return NextResponse.json({ error: "Invalid request payload" }, { status: 400 })
  }

  const prompt = payload.prompt?.trim()
  const image = payload.image
  if (!prompt || !image) {
    return NextResponse.json({ error: "Prompt and image are required" }, { status: 400 })
  }

  const apiKey = process.env.OPENROUTER_API_KEY
  if (!apiKey) {
    return NextResponse.json({ error: "Missing OpenRouter API key" }, { status: 500 })
  }

  const targetModel = MODEL_MAP[payload.model ?? ""] ?? MODEL_MAP["nano-banana"]

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${apiKey}`,
  }

  if (process.env.NEXT_PUBLIC_SITE_URL) {
    headers["HTTP-Referer"] = process.env.NEXT_PUBLIC_SITE_URL
  }
  if (process.env.NEXT_PUBLIC_SITE_TITLE) {
    headers["X-Title"] = process.env.NEXT_PUBLIC_SITE_TITLE
  }

  const requestBody = {
    model: targetModel,
    response_format: {
      type: "image_url",
      image_url: {
        templates: ["default"],
      },
    },
    messages: [
      {
        role: "user",
        content: [
          {
            type: "text",
            text: prompt,
          },
          {
            type: "image_url",
            image_url: {
              url: image,
            },
          },
        ],
      },
    ],
  }

  const apiResponse = await fetch(ROUTER_API_URL, {
    method: "POST",
    headers,
    body: JSON.stringify(requestBody),
  })

  const apiData = await apiResponse.json().catch(() => null)

  if (!apiResponse.ok) {
    return NextResponse.json(
      {
        error: apiData?.error?.message ?? "Failed to generate the image",
        details: apiData,
      },
      { status: apiResponse.status ?? 500 },
    )
  }

  const imageUrl = extractImageUrl(apiData)
  if (!imageUrl) {
    return NextResponse.json(
      { error: "No image returned by the model", details: apiData },
      { status: 502 },
    )
  }

  return NextResponse.json({ imageUrl })
}
