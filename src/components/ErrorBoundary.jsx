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
          background: '#000000',
          color: '#C0C0C0',
          textAlign: 'center',
        }}
      >
        <div style={{ maxWidth: '480px' }}>
          <h1 style={{ fontSize: '1.5rem', marginBottom: '12px' }}>
            Something went wrong
          </h1>
          <p style={{ color: '#8A8A8A', marginBottom: '24px' }}>
            An unexpected error interrupted this page. Reloading usually fixes it.
          </p>
          <button
            type="button"
            onClick={this.handleReload}
            style={{
              padding: '12px 22px',
              borderRadius: '10px',
              border: '1px solid #444444',
              background: 'linear-gradient(120deg, #8A8A8A 0%, #F5F5F5 35%, #C0C0C0 100%)',
              color: '#000000',
              fontWeight: 600,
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
