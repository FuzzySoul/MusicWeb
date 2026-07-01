import { createClient } from '@supabase/supabase-js';
import { NextRequest, NextResponse } from 'next/server';
import { cacheInvalidate } from '@/lib/cache-fetch';

function getSupabase() {
  const supabaseUrl = 'https://ddquqhpbykuhghqdvyeh.supabase.co';
  const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRkcXVxaHBieWt1aGdocWR2eWVoIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3MTk2MDgwNCwiZXhwIjoyMDg3NTM2ODA0fQ.ATE-hT4U4qXqdyv4bb9SNFQRkuuKljv0VtbdFDCkDhY';
  return createClient(supabaseUrl, supabaseKey);
}

export async function PUT(request: NextRequest) {
  try {
    const { userId, avatarUrl } = await request.json();
    if (!userId || !avatarUrl) {
      return NextResponse.json({ error: '缺少参数' }, { status: 400 });
    }

    const supabase = getSupabase();
    const { error } = await supabase.auth.admin.updateUserById(userId, {
      user_metadata: { avatar_url: avatarUrl },
    });

    if (error) {
      console.error('更新头像失败:', error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    await supabase.from('users').update({ avatar_url: avatarUrl }).eq('id', userId);
    await cacheInvalidate(['admin:stats']);

    return NextResponse.json({ success: true, avatar: avatarUrl });
  } catch (error) {
    console.error('头像API错误:', error);
    return NextResponse.json({ error: '服务器错误' }, { status: 500 });
  }
}
