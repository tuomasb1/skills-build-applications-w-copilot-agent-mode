import ResourceView from './ResourceView';

export default function Leaderboard() {
  const endpointUrl = import.meta.env.VITE_CODESPACE_NAME?.trim()
    ? `https://${import.meta.env.VITE_CODESPACE_NAME}-8000.app.github.dev/api/leaderboard/`
    : 'http://localhost:8000/api/leaderboard/';

  return <ResourceView title="Leaderboard" endpointUrl={endpointUrl} />;
}
