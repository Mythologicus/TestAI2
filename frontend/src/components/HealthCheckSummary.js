import React, { useState, useEffect, useMemo } from 'react';

const useSortableData = (items, config = null) => {
  const [sortConfig, setSortConfig] = useState(config);

  const sortedItems = useMemo(() => {
    let sortableItems = [...items];
    if (sortConfig !== null) {
      sortableItems.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableItems;
  }, [items, sortConfig]);

  const requestSort = (key) => {
    let direction = 'ascending';
    if (
      sortConfig &&
      sortConfig.key === key &&
      sortConfig.direction === 'ascending'
    ) {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  return { items: sortedItems, requestSort, sortConfig };
};

const HealthCheckSummary = () => {
  const [summary, setSummary] = useState([]);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [pagination, setPagination] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5000/api/healthcheck/summary?page=${page}&limit=${limit}`)
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then(data => {
        setSummary(data.rows);
        setPagination(data.pagination);
      })
      .catch(error => setError(error.toString()));
  }, [page, limit]);

  const { items, requestSort, sortConfig } = useSortableData(summary);

  const getSortDirection = (name) => {
    if (!sortConfig) {
      return;
    }
    return sortConfig.key === name ? sortConfig.direction : undefined;
  };

  const renderPagination = () => {
    if (!pagination) return null;

    const { page, totalPages } = pagination;
    const pages = [];
    const startPage = Math.max(1, page - 2);
    const endPage = Math.min(totalPages, page + 2);

    for (let i = startPage; i <= endPage; i++) {
      pages.push(
        <li key={i} className={`page-item ${i === page ? 'active' : ''}`}>
          <button className="page-link" onClick={() => setPage(i)}>{i}</button>
        </li>
      );
    }

    return (
      <nav>
        <ul className="pagination">
          <li className={`page-item ${page === 1 ? 'disabled' : ''}`}>
            <button className="page-link" onClick={() => setPage(page - 1)}>Previous</button>
          </li>
          {pages}
          <li className={`page-item ${page === totalPages ? 'disabled' : ''}`}>
            <button className="page-link" onClick={() => setPage(page + 1)}>Next</button>
          </li>
        </ul>
      </nav>
    );
  };

  return (
    <div className="container mt-5">
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Health Check Summary</h2>
        </div>
        <div className="card-body">
          {error && <div className="alert alert-danger">Error: {error}</div>}
          {items.length > 0 ? (
            <>
              <table className="table table-striped">
                <thead>
                  <tr>
                    <th onClick={() => requestSort('id')} className={getSortDirection('id')}>
                      ID
                    </th>
                    <th onClick={() => requestSort('timestamp')} className={getSortDirection('timestamp')}>
                      Timestamp
                    </th>
                    <th onClick={() => requestSort('status')} className={getSortDirection('status')}>
                      Status
                    </th>
                    <th onClick={() => requestSort('message')} className={getSortDirection('message')}>
                      Message
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {items.map(item => (
                    <tr key={item.id}>
                      <td>{item.id}</td>
                      <td>{new Date(item.timestamp).toLocaleString()}</td>
                      <td>{item.status}</td>
                      <td>{item.message}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="d-flex justify-content-center">
                {renderPagination()}
              </div>
            </>
          ) : (
            <div className="d-flex justify-content-center">
              <div className="spinner-border" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HealthCheckSummary;
