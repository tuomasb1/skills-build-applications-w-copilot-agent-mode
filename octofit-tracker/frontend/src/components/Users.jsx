import ResourceView from './ResourceView';

export default function Users() {
  const endpointUrl = import.meta.env.VITE_CODESPACE_NAME?.trim()
    ? `https://${import.meta.env.VITE_CODESPACE_NAME}-8000.app.github.dev/api/users/`
    : 'http://localhost:8000/api/users/';

  return <ResourceView title="Users" endpointUrl={endpointUrl} />;
}
