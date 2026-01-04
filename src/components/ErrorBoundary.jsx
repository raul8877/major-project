import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('❌ Error caught by boundary:', error, errorInfo);
    this.setState({
      error,
      errorInfo
    });
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ 
          padding: '50px', 
          fontFamily: 'Arial, sans-serif',
          backgroundColor: '#fee',
          minHeight: '100vh'
        }}>
          <h1 style={{ color: '#c00', fontSize: '32px', marginBottom: '20px' }}>
            ⚠️ Something went wrong
          </h1>
          <details style={{ whiteSpace: 'pre-wrap', fontSize: '14px' }}>
            <summary style={{ cursor: 'pointer', marginBottom: '10px', fontSize: '18px' }}>
              Click to see error details
            </summary>
            <div style={{ backgroundColor: '#fff', padding: '20px', borderRadius: '8px', marginTop: '10px' }}>
              <strong>Error:</strong>
              <pre>{this.state.error && this.state.error.toString()}</pre>
              <br />
              <strong>Stack:</strong>
              <pre>{this.state.errorInfo && this.state.errorInfo.componentStack}</pre>
            </div>
          </details>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
