import { Platform } from 'react-native';
import { PromiseRejectionHandler, PromiseRejectionTracker, JSEngine } from '../types';

/**
 * Advanced Promise Rejection Tracker with multi-engine support
 * Handles unhandled promise rejections across different JavaScript engines:
 * - Hermes (modern React Native)
 * - JavaScriptCore (JSC - older React Native)
 * - Web (browser environment)
 */

/**
 * Detects the current JavaScript engine
 */
function detectEngine(): JSEngine {
  if (Platform.OS === 'web') {
    return 'web';
  }

  // Check for Hermes
  if (typeof HermesInternal !== 'undefined') {
    return 'hermes';
  }

  // Assume JSC for React Native if not Hermes
  if (Platform.OS === 'ios' || Platform.OS === 'android') {
    return 'jsc';
  }

  return 'unknown';
}

/**
 * Sets up promise rejection tracking for Hermes engine
 */
function setupHermesTracking(handler: PromiseRejectionHandler): PromiseRejectionTracker {
  try {
    // Hermes exposes a native API for tracking promise rejections
    const hermesInternal = (global as any).HermesInternal;
    
    if (hermesInternal && hermesInternal.enablePromiseRejectionTracker) {
      hermesInternal.enablePromiseRejectionTracker({
        allRejections: true,
        onUnhandled: (_id: number, error: any) => {
          handler(error);
        },
        onHandled: (_id: number) => {
          // Promise was handled after being rejected
        },
      });

      return {
        cleanup: () => {
          // Hermes doesn't provide a way to disable the tracker
        },
      };
    }
  } catch (error) {
    // Failed to setup Hermes tracking
  }

  return { cleanup: () => {} };
}

/**
 * Sets up promise rejection tracking for JavaScriptCore (JSC)
 */
function setupJSCTracking(handler: PromiseRejectionHandler): PromiseRejectionTracker {
  try {
    // JSC uses React Native's internal promise rejection tracking module
    const tracking = require('promise/setimmediate/rejection-tracking');
    
    if (tracking && tracking.enable) {
      tracking.enable({
        allRejections: true,
        onUnhandled: (_id: string, error: any) => {
          handler(error);
        },
        onHandled: (_id: string) => {
          // Promise was handled after being rejected
        },
      });

      return {
        cleanup: () => {
          if (tracking.disable) {
            tracking.disable();
          }
        },
      };
    }
  } catch (error) {
    // JSC tracking module not available - this is expected if the module doesn't exist
  }

  return { cleanup: () => {} };
}

/**
 * Sets up promise rejection tracking for Web (browser)
 */
function setupWebTracking(handler: PromiseRejectionHandler): PromiseRejectionTracker {
  const unhandledRejectionHandler = (event: any) => {
    event.preventDefault(); // Prevent default browser behavior
    handler(event.reason);
  };

  // @ts-ignore - window is available in web environment
  if (typeof window !== 'undefined') {
    // @ts-ignore
    window.addEventListener('unhandledrejection', unhandledRejectionHandler);
  }

  return {
    cleanup: () => {
      // @ts-ignore
      if (typeof window !== 'undefined') {
        // @ts-ignore
        window.removeEventListener('unhandledrejection', unhandledRejectionHandler);
      }
    },
  };
}

/**
 * Main function to setup promise rejection tracking
 * Automatically detects the engine and uses the appropriate tracking method
 */
export function setupPromiseRejectionTracking(
  handler: PromiseRejectionHandler
): PromiseRejectionTracker {
  const engine = detectEngine();

  switch (engine) {
    case 'hermes':
      return setupHermesTracking(handler);
    
    case 'jsc':
      return setupJSCTracking(handler);
    
    case 'web':
      return setupWebTracking(handler);
    
    default:
      return { cleanup: () => {} };
  }
}

