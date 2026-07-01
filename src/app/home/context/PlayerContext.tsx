'use client';

import { createContext, useContext } from 'react';
import type { Track } from '@/lib/music-service';
import type { LocalTrack } from '@/components/music/MusicImporter';
import type { Playlist } from '@/components/music/PlaylistManager';
import type { CurrentUser } from '@/types/comment';

export interface PlayerContextType {
  currentTrack: Track | null;
  setCurrentTrack: (track: Track | null) => void;
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
  favorites: number[];
  setFavorites: (favorites: number[]) => void;
  playlists: Playlist[];
  setPlaylists: (playlists: Playlist[]) => void;
  allTracks: Track[];
  localTracks: LocalTrack[];
  setLocalTracks: (tracks: LocalTrack[]) => void;
  handleToggleFavorite: (track: Track) => void;
  handlePlay: (track: Track) => void;
  openAddToPlaylistModal: (trackId: number) => void;
  playbackMode: 'all' | 'external' | 'playlist';
  setPlaybackMode: (mode: 'all' | 'external' | 'playlist') => void;
  playlistQueue: Track[];
  setPlaylistQueue: (tracks: Track[]) => void;
  currentQueueIndex: number;
  setCurrentQueueIndex: (index: number) => void;
  shuffleMode: boolean;
  setShuffleMode: (shuffle: boolean) => void;
  isPlaylistPlaying: boolean;
  setIsPlaylistPlaying: (playing: boolean) => void;
  handlePlayPlaylistQueue: (tracks: Track[], startIndex?: number, shouldShuffle?: boolean) => void;
  handleToggleShuffle: () => void;
  // URL刷新相关
  refreshCurrentTrackUrl: () => Promise<boolean>;
  // 当前用户信息
  currentUser: CurrentUser | null;
  setCurrentUser: (user: CurrentUser | null) => void;
  // 歌曲评论面板状态
  songCommentTarget: { trackId: number | string; title: string; artist: string } | null;
  setSongCommentTarget: (target: { trackId: number | string; title: string; artist: string } | null) => void;
}

export const PlayerContext = createContext<PlayerContextType | null>(null);

export function usePlayer() {
  const context = useContext(PlayerContext);
  if (!context) {
    throw new Error('usePlayer must be used within a PlayerProvider');
  }
  return context;
}
