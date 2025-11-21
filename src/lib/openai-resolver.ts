/**
 * OpenAI 커스텀 Resolver
 * 
 * Tiptap AI Extension의 기본 Tiptap Cloud API 대신
 * OpenAI GPT-4를 직접 호출하는 커스텀 resolver입니다.
 * 
 * 이 파일은 다음 기능을 제공합니다:
 * 1. aiStreamResolver: 스트리밍 응답용 (stream: true일 때 사용)
 * 2. aiCompletionResolver: 일반 응답용 (stream: false일 때 사용)
 */

import type { AiTextResolverOptions } from "@tiptap-pro/extension-ai"

// OpenAI API 키 (환경 변수에서 가져옴)
const OPENAI_API_KEY = import.meta.env.VITE_OPENAI_API_KEY || ""
const OPENAI_MODEL = import.meta.env.VITE_OPENAI_MODEL || "gpt-4o" // 기본값: gpt-4o (gpt-4보다 저렴하고 빠름)

/**
 * OpenAI API를 호출하여 스트리밍 응답을 받는 함수
 * 
 * @param options - Tiptap AI Extension에서 전달하는 옵션
 * @returns ReadableStream<Uint8Array> - 스트리밍 응답 스트림
 * 
 * 동작 방식:
 * 1. OpenAI Chat Completions API를 스트리밍 모드로 호출
 * 2. 응답 스트림을 받아서 Tiptap이 기대하는 형식으로 변환
 * 3. OpenAI의 Server-Sent Events (SSE) 형식을 텍스트로 변환
 */
export async function openAiStreamResolver(
  options: AiTextResolverOptions
): Promise<ReadableStream<Uint8Array> | null> {
  const { text, textOptions, aborter, action } = options

  // API 키 확인
  if (!OPENAI_API_KEY) {
    console.error(
      "[OpenAI Resolver] VITE_OPENAI_API_KEY 환경 변수가 설정되지 않았습니다."
    )
    return null
  }

  // ⭐ action에 따라 프롬프트 구성
  // 모든 AI 기능(adjust-tone, extend, shorten 등)이 이 resolver를 사용하므로
  // action 파라미터로 어떤 기능인지 구분 가능
  let systemPrompt = ""
  let userContent = text || ""

  // action에 따른 시스템 프롬프트 설정 (선택사항)
  switch (action) {
    case "adjust-tone":
      systemPrompt = `You are a writing assistant. Adjust the tone of the following text to be ${textOptions.tone || "professional"}. Keep the meaning and content the same, only change the tone.`
      break
    case "extend":
      systemPrompt = "You are a writing assistant. Extend the following text to make it longer while maintaining the same meaning and style."
      break
    case "shorten":
      systemPrompt = "You are a writing assistant. Shorten the following text while keeping the key points and meaning intact."
      break
    case "simplify":
      systemPrompt = "You are a writing assistant. Simplify the following text to make it easier to understand while keeping the main ideas."
      break
    case "summarize":
      systemPrompt = "You are a writing assistant. Summarize the following text concisely, capturing the main points."
      break
    case "fix-spelling-and-grammar":
      systemPrompt = "You are a writing assistant. Fix any spelling and grammar errors in the following text. Only correct errors, do not change the meaning or style."
      break
    case "rephrase":
      systemPrompt = "You are a writing assistant. Rephrase the following text in a different way while keeping the same meaning."
      break
    case "translate":
      systemPrompt = `You are a translation assistant. Translate the following text to ${textOptions.language || "English"}.`
      break
    case "emojify":
      systemPrompt = "You are a writing assistant. Add appropriate emojis to the following text to make it more engaging."
      break
    case "de-emojify":
      systemPrompt = "You are a writing assistant. Remove all emojis from the following text while keeping the text content."
      break
    case "complete":
      systemPrompt = "You are a writing assistant. Complete the following text naturally, continuing from where it left off."
      break
    case "prompt":
      // prompt는 사용자가 직접 입력한 프롬프트이므로 그대로 사용
      systemPrompt = "You are a writing assistant. return answer only." 
      break
    default:
      systemPrompt = "You are a writing assistant. return answer only."
  }

  // 프롬프트 구성
  // systemPrompt가 있으면 system message 추가, 없으면 user message만
  const messages: Array<{ role: "system" | "user"; content: string }> = []
  
  if (systemPrompt) {
    messages.push({
      role: "system",
      content: systemPrompt,
    })
  }
  
  messages.push({
    role: "user",
    content: userContent,
  })

  try {
    // OpenAI Chat Completions API 호출 (스트리밍 모드)
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${OPENAI_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: OPENAI_MODEL,
        messages: messages,
        stream: true, // 스트리밍 활성화
        temperature: 0.5, // 창의성 조절 (0~2, 기본값 1)
      }),
      signal: aborter?.signal, // 취소 신호 지원
    })

    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: "Unknown error" }))
      console.error("[OpenAI Resolver] API 호출 실패:", error)
      throw new Error(`OpenAI API error: ${error.error?.message || "Unknown error"}`)
    }

    // 응답 스트림을 Tiptap이 기대하는 형식으로 변환
    // OpenAI는 Server-Sent Events (SSE) 형식으로 스트리밍
    // 각 청크는 "data: {...}\n\n" 형식
    const reader = response.body?.getReader()
    if (!reader) {
      throw new Error("[OpenAI Resolver] Response body가 없습니다.")
    }

    const decoder = new TextDecoder("utf-8")
    const encoder = new TextEncoder()

    // ReadableStream을 생성하여 반환
    return new ReadableStream<Uint8Array>({
      async start(controller) {
        try {
          while (true) {
            const { done, value } = await reader.read()

            if (done) {
              controller.close()
              break
            }

            // OpenAI SSE 형식 파싱
            const chunk = decoder.decode(value, { stream: true })
            const lines = chunk.split("\n")

            for (const line of lines) {
              // SSE 형식: "data: {...}" 또는 "data: [DONE]"
              if (line.startsWith("data: ")) {
                const data = line.slice(6) // "data: " 제거

                if (data === "[DONE]") {
                  controller.close()
                  return
                }

                try {
                  const json = JSON.parse(data)
                  const content = json.choices?.[0]?.delta?.content

                  // content가 있으면 텍스트로 변환하여 전송
                  if (content) {
                    controller.enqueue(encoder.encode(content))
                  }
                } catch (e) {
                  // JSON 파싱 실패는 무시 (불완전한 청크일 수 있음)
                  continue
                }
              }
            }
          }
        } catch (error) {
          console.error("[OpenAI Resolver] 스트리밍 중 오류:", error)
          controller.error(error)
        }
      },
      cancel() {
        reader.cancel()
      },
    })
  } catch (error) {
    console.error("[OpenAI Resolver] 오류:", error)
    return null
  }
}

/**
 * OpenAI API를 호출하여 일반 응답을 받는 함수
 * 
 * @param options - Tiptap AI Extension에서 전달하는 옵션
 * @returns string - 생성된 텍스트
 * 
 * 참고: 현재는 스트리밍만 사용하므로 이 함수는 거의 사용되지 않습니다.
 * 하지만 Tiptap AI Extension이 stream: false일 때 호출할 수 있으므로 구현해둡니다.
 */
export async function openAiCompletionResolver(
  options: AiTextResolverOptions
): Promise<string | null> {
  const { text } = options

  if (!OPENAI_API_KEY) {
    console.error(
      "[OpenAI Resolver] VITE_OPENAI_API_KEY 환경 변수가 설정되지 않았습니다."
    )
    return null
  }

  const messages = [
    {
      role: "user" as const,
      content: text || "",
    },
  ]

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${OPENAI_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: OPENAI_MODEL,
        messages: messages,
        stream: false, // 스트리밍 비활성화
        temperature: 0.5,
      }),
      signal: options.aborter?.signal,
    })

    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: "Unknown error" }))
      console.error("[OpenAI Resolver] API 호출 실패:", error)
      throw new Error(`OpenAI API error: ${error.error?.message || "Unknown error"}`)
    }

    const data = await response.json()
    return data.choices?.[0]?.message?.content || null
  } catch (error) {
    console.error("[OpenAI Resolver] 오류:", error)
    return null
  }
}

