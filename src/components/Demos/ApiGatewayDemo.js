import React, { useState } from 'react';

const ApiGatewayDemo = () => {
  const [endpoints] = useState([
    { 
      method: 'GET', 
      path: '/api/users', 
      description: 'Liste tous les utilisateurs',
      response: `{
  "users": [
    { "id": 1, "name": "Alice", "role": "admin" },
    { "id": 2, "name": "Bob", "role": "user" }
  ]
}`,
      status: 200
    },
    { 
      method: 'POST', 
      path: '/api/auth/login', 
      description: 'Authentification utilisateur',
      response: `{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": { "id": 1, "name": "Alice" }
}`,
      status: 201
    },
  ]);

  const [selectedEndpoint, setSelectedEndpoint] = useState(0);
  const [apiResponse, setApiResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const simulateApiCall = () => {
    setIsLoading(true);
    
    setTimeout(() => {
      const endpoint = endpoints[selectedEndpoint];
      setApiResponse(endpoint.response);
      setIsLoading(false);
    }, 800);
  };

  return (
    <div className="apigateway-demo">
      <div className="demo-header">
        <h3>🌐 API Gateway - Node.js + Express + JWT</h3>
        <p>Gateway microservices avec authentification</p>
      </div>

      <div className="gateway-grid">
        <div className="endpoints-sidebar">
          <h4>📡 Endpoints</h4>
          {endpoints.map((endpoint, index) => (
            <div
              key={index}
              className={`endpoint-item ${selectedEndpoint === index ? 'selected' : ''}`}
              onClick={() => setSelectedEndpoint(index)}
            >
              <span className={`method-badge ${endpoint.method.toLowerCase()}`}>
                {endpoint.method}
              </span>
              <span className="endpoint-path">{endpoint.path}</span>
            </div>
          ))}
        </div>

        <div className="api-main">
          <div className="api-header">
            <div className="api-method">
              <span className={`method-badge large ${endpoints[selectedEndpoint].method.toLowerCase()}`}>
                {endpoints[selectedEndpoint].method}
              </span>
              <code className="api-path">{endpoints[selectedEndpoint].path}</code>
            </div>
            <button onClick={simulateApiCall} disabled={isLoading} className="execute-btn">
              {isLoading ? '⏳ Exécution...' : '▶ Exécuter'}
            </button>
          </div>

          <div className="response-section">
            <h5>📥 Réponse</h5>
            <pre className="code-block response-code">
              {apiResponse || '// Cliquez sur "Exécuter" pour voir la réponse'}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApiGatewayDemo;