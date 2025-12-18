export async function getServerSideProps() {
  // Server-side playlists are no longer fetched from a remote API.
  // All user playlists are created and stored locally (Redux + localStorage).
  return {
    playlists: [],
  };
}
