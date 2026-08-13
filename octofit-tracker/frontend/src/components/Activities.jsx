import ResourceView from './ResourceView';

export default function Activities() {
  const endpointUrl = import.meta.env.VITE_CODESPACE_NAME?.trim()
    ? `https://${import.meta.env.VITE_CODESPACE_NAME}-8000.app.github.dev/api/activities/`
    : 'http://localhost:8000/api/activities/';

  return <ResourceView title="Activities" endpointUrl={endpointUrl} />;
}
