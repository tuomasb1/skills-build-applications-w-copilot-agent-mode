import ResourceView from './ResourceView';

export default function Teams() {
  const endpointUrl = import.meta.env.VITE_CODESPACE_NAME?.trim()
    ? `https://${import.meta.env.VITE_CODESPACE_NAME}-8000.app.github.dev/api/teams/`
    : 'http://localhost:8000/api/teams/';

  return <ResourceView title="Teams" endpointUrl={endpointUrl} />;
}
