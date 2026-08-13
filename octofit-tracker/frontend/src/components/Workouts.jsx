import ResourceView from './ResourceView';

export default function Workouts() {
  const endpointUrl = import.meta.env.VITE_CODESPACE_NAME?.trim()
    ? `https://${import.meta.env.VITE_CODESPACE_NAME}-8000.app.github.dev/api/workouts/`
    : 'http://localhost:8000/api/workouts/';

  return <ResourceView title="Workouts" endpointUrl={endpointUrl} />;
}
