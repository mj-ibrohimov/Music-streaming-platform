'use client';

import { Playlist } from '@/store/slices/playlistSlice';
import PlaylistCard from '@/components/PlaylistCard';
import { usePlaylist } from '@/hooks/usePlaylist';
import { useEffect, useState } from 'react';
import { useAppDispatch } from '@/store/hooks';
import { setPlaylists } from '@/store/slices/playlistSlice';

interface PlaylistsClientProps {
  playlists: Playlist[];
}

export default function PlaylistsClient({ playlists: initialPlaylists }: PlaylistsClientProps) {
  const dispatch = useAppDispatch();
  const { playlists, createPlaylist, updatePlaylist, deletePlaylist } = usePlaylist();
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [isPublic, setIsPublic] = useState(true);
  const [editing, setEditing] = useState<Playlist | null>(null);

  // Only hydrate from server if it actually returned playlists (we persist via LocalStorageSync)
  useEffect(() => {
    if (initialPlaylists && initialPlaylists.length > 0) {
      dispatch(setPlaylists(initialPlaylists));
    }
  }, [dispatch, initialPlaylists]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    await createPlaylist(name, description, isPublic);
    setName('');
    setDescription('');
    setIsPublic(true);
    setShowCreateForm(false);
  };

  const handleEditSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    updatePlaylist({
      ...editing,
      name,
      description,
      isPublic,
    });
    setEditing(null);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">My Playlists</h1>
        <button
          onClick={() => setShowCreateForm(!showCreateForm)}
          className="px-4 py-2 bg-primary-500 hover:bg-primary-600 rounded-lg font-medium transition-colors"
        >
          Create Playlist
        </button>
      </div>

      {(showCreateForm || editing) && (
        <form
          onSubmit={editing ? handleEditSave : handleCreate}
          className="mb-8 p-6 bg-gray-800 rounded-lg"
        >
          <div className="mb-4">
            <label htmlFor="name" className="block text-sm font-medium mb-2">
              {editing ? 'Edit Playlist Name' : 'Playlist Name'}
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2 bg-gray-700 rounded-lg text-white"
              required
            />
          </div>
          <div className="mb-4">
            <label htmlFor="description" className="block text-sm font-medium mb-2">
              Description
            </label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-4 py-2 bg-gray-700 rounded-lg text-white"
              rows={3}
            />
          </div>
          <div className="mb-4">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={isPublic}
                onChange={(e) => setIsPublic(e.target.checked)}
                className="w-4 h-4"
              />
              <span>Make playlist public</span>
            </label>
          </div>
          <div className="flex gap-4">
            <button
              type="submit"
              className="px-4 py-2 bg-primary-500 hover:bg-primary-600 rounded-lg font-medium transition-colors"
            >
              {editing ? 'Save Changes' : 'Create'}
            </button>
            <button
              type="button"
              onClick={() => {
                setShowCreateForm(false);
                setEditing(null);
                setName('');
                setDescription('');
                setIsPublic(true);
              }}
              className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg font-medium transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {playlists.map((playlist) => (
          <PlaylistCard
            key={playlist.id}
            playlist={playlist}
            onEdit={() => {
              setEditing(playlist);
              setShowCreateForm(false);
              setName(playlist.name);
              setDescription(playlist.description);
              setIsPublic(playlist.isPublic);
            }}
            onDelete={() => deletePlaylist(playlist.id)}
            onShare={() => {
              if (typeof window !== 'undefined') {
                const url = `${window.location.origin}/playlists/${playlist.id}`;
                void navigator.clipboard.writeText(url);
              }
            }}
          />
        ))}
      </div>
    </div>
  );
}




