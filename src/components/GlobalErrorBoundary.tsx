import React from 'react';
import {
  GlobalErrorBoundaryProps,
  GlobalErrorBoundaryRef,
  ErrorState,
  ErrorType,
} from '../types';
import { setupGlobalErrorHandler } from '../handlers/globalErrorHandler';
import { setupPromiseRejectionTracking } from '../handlers/promiseRejectionTracker';
import { DefaultFallback } from './DefaultFallback';

interface InternalState {
  globalError?: ErrorState;
}

/**
 * GlobalErrorBoundary - Comprehensive error handler for React Native
 * 
 * Catches all types of errors:
 * - Render errors (via React Error Boundary)
 * - Synchronous JavaScript errors (via ErrorUtils)
 * - Asynchronous errors (via Promise Rejection Tracking)
 * 
 * Supports multiple JavaScript engines: Hermes, JSC, and Web
 */
class GlobalErrorBoundary extends React.Component<
  GlobalErrorBoundaryProps,
  InternalState
> {
  private globalCleanup?: () => void;
  private promiseTrackerCleanup?: () => void;

  constructor(props: GlobalErrorBoundaryProps) {
    super(props);
    this.state = {};
  }

  componentDidMount() {
    const config = {
      enableRenderErrors: true,
      enableSyncErrors: true,
      enableAsyncErrors: true,
      suppressDefaultHandler: true,
      ...this.props.config,
    };

    // Setup synchronous error handler
    if (config.enableSyncErrors) {
      this.globalCleanup = setupGlobalErrorHandler(
        (error, _isFatal, errorInfo) => {
          this.handleError(error, 'sync', errorInfo);
        },
        config.suppressDefaultHandler
      );
    }

    // Setup async promise rejection tracker
    if (config.enableAsyncErrors) {
      this.promiseTrackerCleanup = setupPromiseRejectionTracking((error: any) => {
        const promiseError = error instanceof Error ? error : new Error(String(error));
        this.handleError(promiseError, 'async', promiseError.stack || 'Async error');
      }).cleanup;
    }
  }

  componentWillUnmount() {
    // Cleanup handlers
    if (this.globalCleanup) {
      this.globalCleanup();
    }
    if (this.promiseTrackerCleanup) {
      this.promiseTrackerCleanup();
    }
  }

  /**
   * Handle render errors from Error Boundary
   * This is called during the render phase - sets state to show fallback UI immediately
   */
  static getDerivedStateFromError(error: Error): InternalState {
    // Immediately set error state to trigger fallback UI
    // Note: We set minimal info here, componentDidCatch will update with full details
    return {
      globalError: {
        error,
        errorType: 'render',
        errorInfo: '', // Will be updated in componentDidCatch
      },
    };
  }

  /**
   * Error Boundary lifecycle method
   * This is called during the commit phase - for side effects only
   */
  componentDidCatch(error: Error, info: { componentStack?: string | null }) {
    const config = {
      enableRenderErrors: true,
      ...this.props.config,
    };

    if (!config.enableRenderErrors) {
      // Render errors disabled - clear state and rethrow
      this.setState({ globalError: undefined });
      throw error;
    }

    const errorInfo = info.componentStack || '';

    // Update error state with full error info (errorInfo from componentStack)
    this.setState((prevState) => ({
      globalError: prevState.globalError
        ? { ...prevState.globalError, errorInfo }
        : undefined,
    }));

    // Call user's onError callback (side effect)
    if (this.props.onError) {
      try {
        this.props.onError(error, 'render', errorInfo);
      } catch (callbackError) {
        // Silently handle callback errors to prevent infinite loops
      }
    }
  }

  /**
   * Central error handler - processes all error types
   */
  private handleError = (error: Error, errorType: ErrorType, errorInfo: any) => {
    // Set error state to show fallback UI
    this.setState({
      globalError: {
        error,
        errorType,
        errorInfo,
      },
    });

    // Call user's onError callback
    if (this.props.onError) {
      try {
        this.props.onError(error, errorType, errorInfo);
      } catch (callbackError) {
        // Silently handle callback errors to prevent infinite loops
      }
    }
  };

  /**
   * Reset error state
   */
  resetError = () => {
    this.setState({ globalError: undefined });
  };

  /**
   * Get current error (for ref access)
   */
  getCurrentError = (): ErrorState | null => {
    return this.state.globalError || null;
  };

  render() {
    const { globalError } = this.state;

    // If there's an error, show fallback UI
    if (globalError) {
      const FallbackComponent = this.props.fallbackComponent || DefaultFallback;

      return (
        <FallbackComponent
          error={globalError.error}
          errorType={globalError.errorType}
          errorInfo={globalError.errorInfo}
          resetError={this.resetError}
        />
      );
    }

    // No error - render children normally
    return this.props.children;
  }
}

// Export with ref forwarding
const GlobalErrorBoundaryWithRef = React.forwardRef<
  GlobalErrorBoundaryRef,
  GlobalErrorBoundaryProps
>((props, ref) => {
  const componentRef = React.useRef<GlobalErrorBoundary>(null);

  // Expose methods via ref
  React.useImperativeHandle(ref, () => ({
    resetError: () => {
      componentRef.current?.resetError();
    },
    getCurrentError: () => {
      return componentRef.current?.getCurrentError() || null;
    },
  }));

  return <GlobalErrorBoundary ref={componentRef} {...props} />;
});

GlobalErrorBoundaryWithRef.displayName = 'GlobalErrorBoundary';

export default GlobalErrorBoundaryWithRef;

