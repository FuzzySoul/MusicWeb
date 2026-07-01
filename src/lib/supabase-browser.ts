'use client';

import { createClient, SupabaseClient } from '@supabase/supabase-js';

// ============================================
// 浏览器端统一的 Supabase 客户端单例
// ============================================

const SUPABASE_URL = 'https://ddquqhpbykuhghqdvyeh.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRkcXVxaHBieWt1aGdocWR2eWVoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzE5NjA4MDQsImV4cCI6MjA4NzUzNjgwNH0.k8f5JqPeUTKTiouBw1n9tUimCNA-k__o-FtH2ZwZTiI';

let browserClient: SupabaseClient | null = null;

/**
 * 获取浏览器端 Supabase 客户端单例
 * 使用统一的硬编码配置，确保登录页和首页共享同一个 localStorage session
 */
export function getBrowserClient(): SupabaseClient {
  if (!browserClient) {
    browserClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      auth: {
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: true,
      },
    });
  }
  return browserClient;
}

/**
 * 重置客户端（用于测试或登出后）
 */
export function resetBrowserClient(): void {
  browserClient = null;
}
