import { Playlist } from '@/store/slices/playlistSlice';

// For user-created playlists, the full data lives in Redux/localStorage.
// On the server we just build an empty shell with the requested id so the
// client-side code can populate it from local state.
export async function getStaticProps(id: string) {
  const empty: Playlist = {
    id,
    name: '',
    description: '',
    songs: [],
    imageUrl: 'https://via.placeholder.com/300',
    createdAt: new Date().toISOString(),
    isPublic: true,
    userId: 'local',
  };

  return {
    playlist: empty,
  };
}
