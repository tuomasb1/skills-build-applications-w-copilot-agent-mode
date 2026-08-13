import { useEffect, useState } from 'react';
import { getPaginationMeta, normalizeCollectionResponse } from '../utils/api';

function renderValue(value) {
  if (Array.isArray(value)) {
    return value.join(', ');
  }

  if (value && typeof value === 'object') {
    return JSON.stringify(value);
  }

  if (value === null || value === undefined || value === '') {
    return 'n/a';
  }

  return String(value);
}

export default function ResourceView({ title, endpointUrl }) {
  const [items, setItems] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [sourceUrl, setSourceUrl] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    async function load() {
      setLoading(true);
      setError('');

      try {
        const response = await fetch(endpointUrl);

        if (!response.ok) {
          throw new Error(`Request failed (${response.status})`);
        }

        const payload = await response.json();
        const result = {
          items: normalizeCollectionResponse(payload),
          pagination: getPaginationMeta(payload),
          sourceUrl: endpointUrl,
        };

        if (!isMounted) {
          return;
        }

        setItems(result.items);
        setPagination(result.pagination);
        setSourceUrl(result.sourceUrl);
      } catch (loadError) {
        if (!isMounted) {
          return;
        }

        setError(loadError instanceof Error ? loadError.message : 'Unable to fetch resource');
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    load();

    return () => {
      isMounted = false;
    };
  }, [endpointUrl]);

  const columns = items.length > 0 ? Object.keys(items[0]) : [];

  return (
    <section className="card shadow-sm border-0">
      <div className="card-body p-4">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-2 mb-3">
          <div>
            <h2 className="h4 mb-1">{title}</h2>
            <p className="text-secondary mb-0">Endpoint: {sourceUrl}</p>
          </div>
          <button
            type="button"
            className="btn btn-outline-primary"
            onClick={() => window.location.reload()}
          >
            Refresh
          </button>
        </div>

        {loading && <p className="mb-0">Loading...</p>}

        {!loading && error && (
          <div className="alert alert-danger mb-0" role="alert">
            {error}
          </div>
        )}

        {!loading && !error && items.length === 0 && (
          <div className="alert alert-warning mb-0" role="alert">
            No records found.
          </div>
        )}

        {!loading && !error && items.length > 0 && (
          <div className="table-responsive">
            <table className="table table-striped table-hover align-middle">
              <thead>
                <tr>
                  {columns.map((column) => (
                    <th key={column} scope="col">{column}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {items.map((item, index) => (
                  <tr key={item._id ?? index}>
                    {columns.map((column) => (
                      <td key={`${item._id ?? index}-${column}`}>{renderValue(item[column])}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {!loading && !error && pagination && (
          <p className="small text-secondary mb-0">
            Page: {pagination.page ?? 'n/a'} | Total Pages: {pagination.totalPages ?? 'n/a'} | Total: {pagination.total ?? 'n/a'}
          </p>
        )}
      </div>
    </section>
  );
}
