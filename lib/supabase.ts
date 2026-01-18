import { createClient } from '@supabase/supabase-js'

// 依次尝试 VITE_ / SUPABASE_ / NEXT_PUBLIC_ 三种前缀
const url =
  (import.meta as any).env?.VITE_SUPABASE_URL ||
  (import.meta as any).env?.SUPABASE_URL ||
  (import.meta as any).env?.NEXT_PUBLIC_SUPABASE_URL ||
  ''

const anonKey =
  (import.meta as any).env?.VITE_SUPABASE_ANON_KEY ||
  (import.meta as any).env?.SUPABASE_ANON_KEY ||
  (import.meta as any).env?.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  ''

// 检查是否配置了有效的 Supabase 凭据
const isValidUrl = url && /^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(url)
const isValidKey = anonKey && anonKey.length > 20 && !anonKey.includes('your-')

let supabase: ReturnType<typeof createClient>

if (isValidUrl && isValidKey) {
  // 使用真实的 Supabase 客户端
  supabase = createClient(url, anonKey)
  console.log('✅ Supabase client initialized successfully')
} else {
  // 使用一个临时的占位 URL，让应用可以运行（但数据库操作会失败）
  console.warn('⚠️ Supabase credentials not configured. Using dummy client. Please update .env.local with your Supabase URL and API key.')
  // 创建一个带有占位符的客户端（仅为了避免应用崩溃）
  supabase = createClient(
    'https://placeholder.supabase.co',
    'placeholder-key-for-development-only'
  )
}

export { supabase }

