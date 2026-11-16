import { Component } from 'react';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error('Unhandled UI error:', error, info);
  }

  handleReload = () => {
    this.setState({ hasError: false });
    window.location.assign('/');
  };

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <div
        role="alert"
        style={{
          minHeight: '100vh',
          display: 'grid',
          placeItems: 'center',
          padding: '24px',
          background: '#070707',
          color: '#f5f5f5',
          textAlign: 'center',
        }}
      >
        <div style={{ maxWidth: '480px' }}>
          <h1 style={{ fontSize: '1.5rem', marginBottom: '12px' }}>
            Something went wrong
          </h1>
          <p style={{ color: '#a9a9a9', marginBottom: '24px' }}>
            An unexpected error interrupted this page. Reloading usually fixes it.
          </p>
          <button
            type="button"
            onClick={this.handleReload}
            style={{
              padding: '12px 22px',
              borderRadius: '10px',
              border: '1px solid rgba(255, 92, 0, 0.6)',
              background: 'rgba(255, 92, 0, 0.12)',
              color: '#ff8a3d',
              font: 'inherit',
              cursor: 'pointer',
            }}
          >
            Back to home
          </button>
        </div>
      </div>
    );
  }
}
