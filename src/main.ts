import * as core from '@actions/core'
import * as github from '@actions/github'

export interface ParsedTitle {
  type: string
  scope: string | null
  breaking: boolean
  description: string
}

/**
 * Parses a PR title in the Conventional Commits format: type(scope)!: description
 *
 *   "feat: add button"         → { type: 'feat', scope: null,  breaking: false, description: 'add button' }
 *   "fix(auth): token refresh" → { type: 'fix',  scope: 'auth', breaking: false, ... }
 *   "feat(api)!: new format"   → { type: 'feat', scope: 'api',  breaking: true,  ... }
 *   "Update readme"            → null
 */
export function parseConventionalTitle(title: string): ParsedTitle | null {
  // TODO: implement with a regular expression
  return null
}

/** Returns true if `type` is in `allowedTypes`. */
export function validateType(type: string, allowedTypes: string[]): boolean {
  // TODO: implement
  return false
}

/**
 * TODO:
 * 1. Read the `types` input (core.getInput) and split it into an array
 * 2. Get the PR from github.context.payload.pull_request;
 *    if there is none, call core.setFailed('This action only works on pull_request events.')
 * 3. Parse the title; if it is invalid or the type is not allowed, call core.setFailed(...)
 * 4. Otherwise set the outputs `type`, `scope` (empty string if none) and `breaking` ('true'/'false')
 */
export async function run(): Promise<void> {
  try {
    core.info(`Event: ${github.context.eventName}`)
    // TODO: implementation
  } catch (error) {
    core.setFailed(error instanceof Error ? error.message : String(error))
  }
}
