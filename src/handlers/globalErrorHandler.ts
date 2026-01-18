/**
 * Sets up a global error handler for synchronous JavaScript errors.
 * Uses React Native's ErrorUtils to catch unhandled errors.
 * 
 * @param onError - Callback function that receives error details
 * @param suppressDefaultHandler - Whether to suppress the default red screen in dev mode
 * @returns Cleanup function to restore the original error handler
 */
export function setupGlobalErrorHandler(
  onError: (error: Error, isFatal: boolean, errorInfo: string) => void,
  suppressDefaultHandler: boolean = false
): () => void {
  // @ts-ignore - ErrorUtils is a global in React Native
  const ErrorUtils = global.ErrorUtils;
  
  // Store the original error handler
  const originalHandler = ErrorUtils.getGlobalHandler();

  // Set up our custom handler
  const customHandler = (error: Error, isFatal?: boolean) => {
    // Call our custom error callback
    onError(error, isFatal ?? false, error.stack || 'No stack trace');

    // Call the original handler if we're not suppressing it
    if (!suppressDefaultHandler && originalHandler) {
      originalHandler(error, isFatal);
    }
  };

  ErrorUtils.setGlobalHandler(customHandler);

  // Return cleanup function
  return () => {
    if (originalHandler) {
      ErrorUtils.setGlobalHandler(originalHandler);
    }
  };
}

