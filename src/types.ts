/**
 * Type definitions for react-native-comprehensive-error-handler
 */

import React from 'react';

/**
 * Error types that can be caught by the GlobalErrorBoundary
 */
export type ErrorType = 'render' | 'sync' | 'async';

/**
 * Props for the GlobalErrorBoundary component
 */
export interface GlobalErrorBoundaryProps {
  /**
   * The app content to wrap with error handling
   */
  children: React.ReactNode;

  /**
   * Configuration options for error handling
   */
  config?: GlobalErrorBoundaryConfig;

  /**
   * Callback invoked when an error is caught
   * @param error - The error that was caught
   * @param errorType - The type of error (render/sync/async)
   * @param errorInfo - Additional error information (stack trace, component stack, etc.)
   */
  onError?: (error: Error, errorType: ErrorType, errorInfo: any) => void;

  /**
   * Custom fallback component to display when an error occurs
   * If not provided, a default fallback UI will be used
   */
  fallbackComponent?: React.ComponentType<FallbackComponentProps>;
}

/**
 * Configuration for GlobalErrorBoundary
 */
export interface GlobalErrorBoundaryConfig {
  /**
   * Enable catching render errors via Error Boundary
   * @default true
   */
  enableRenderErrors?: boolean;

  /**
   * Enable catching synchronous JavaScript errors via ErrorUtils
   * @default true
   */
  enableSyncErrors?: boolean;

  /**
   * Enable catching async errors (unhandled promise rejections)
   * @default true
   */
  enableAsyncErrors?: boolean;

  /**
   * Suppress the default red screen error handler in development
   * @default true
   */
  suppressDefaultHandler?: boolean;
}

/**
 * Props passed to custom fallback components
 */
export interface FallbackComponentProps {
  /**
   * The error that was caught
   */
  error: Error;

  /**
   * The type of error (render/sync/async)
   */
  errorType: ErrorType;

  /**
   * Additional error information (stack trace, component stack, etc.)
   */
  errorInfo: any;

  /**
   * Function to reset the error state and retry
   */
  resetError: () => void;
}

/**
 * Ref methods for GlobalErrorBoundary
 */
export interface GlobalErrorBoundaryRef {
  /**
   * Reset the error state programmatically
   */
  resetError: () => void;

  /**
   * Get the current error (if any)
   * @returns The current error information or null
   */
  getCurrentError: () => {
    error: Error;
    errorType: ErrorType;
    errorInfo: any;
  } | null;
}

/**
 * Internal error state
 */
export interface ErrorState {
  error: Error;
  errorType: ErrorType;
  errorInfo: any;
}

/**
 * Handler for promise rejections
 */
export type PromiseRejectionHandler = (error: any) => void;

/**
 * Promise rejection tracker interface
 */
export interface PromiseRejectionTracker {
  cleanup: () => void;
}

/**
 * JavaScript engine type
 */
export type JSEngine = 'hermes' | 'jsc' | 'web' | 'unknown';

