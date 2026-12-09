// Minimal stand-in for @actions/github: tests overwrite context.payload.
export const context: { eventName: string; payload: Record<string, any> } = {
  eventName: 'pull_request',
  payload: {}
}
