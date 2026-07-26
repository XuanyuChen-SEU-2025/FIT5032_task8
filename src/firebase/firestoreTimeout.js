const DEFAULT_TIMEOUT_MS = 15000

export const withFirestoreTimeout = (
  operation,
  operationName,
  timeoutMs = DEFAULT_TIMEOUT_MS
) =>
  new Promise((resolve, reject) => {
    const timeoutId = window.setTimeout(() => {
      reject(
        new Error(
          `${operationName} timed out. Check that Cloud Firestore is created, enabled and accessible.`
        )
      )
    }, timeoutMs)

    Promise.resolve(operation).then(
      (result) => {
        window.clearTimeout(timeoutId)
        resolve(result)
      },
      (error) => {
        window.clearTimeout(timeoutId)
        reject(error)
      }
    )
  })
