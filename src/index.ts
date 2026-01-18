/**
 * react-native-comprehensive-error-handler
 * 
 * Comprehensive error handling for React Native
 * Catches render, sync, and async errors with multi-engine support
 */

export { default as GlobalErrorBoundary } from './components/GlobalErrorBoundary';
export { DefaultFallback } from './components/DefaultFallback';

export type {
  GlobalErrorBoundaryProps,
  GlobalErrorBoundaryConfig,
  GlobalErrorBoundaryRef,
  FallbackComponentProps,
  ErrorType,
  ErrorState,
  JSEngine,
} from './types';

