import * as core from '@actions/core'
import * as github from '@actions/github'

export interface ParsedTitle {
  type: string
  scope: string | null
  breaking: boolean
  description: string
}

// type(scope)!: description
export function parseConventionalTitle(title: string): ParsedTitle | null {
  const match = title.match(/^(\w+)(?:\(([^)]+)\))?(!)?: (.+)$/)
  if (!match) return null
  return {
    type: match[1],
    scope: match[2] ?? null,
    breaking: match[3] === '!',
    description: match[4]
  }
}

export function validateType(type: string, allowedTypes: string[]): boolean {
  return allowedTypes.includes(type)
}

export async function run(): Promise<void> {
  try {
    const allowedTypes = core
      .getInput('types')
      .split(',')
      .map((t) => t.trim())
      .filter((t) => t.length > 0)

    const pr = github.context.payload.pull_request
    if (!pr) {
      core.setFailed('This action only works on pull_request events.')
      return
    }

    const title = String(pr.title ?? '')
    core.info(`Validating PR title: "${title}"`)

    const parsed = parseConventionalTitle(title)
    if (!parsed) {
      core.setFailed(
        `PR title "${title}" does not match "type(scope): description". ` +
          `Allowed types: ${allowedTypes.join(', ')}`
      )
      return
    }
    if (!validateType(parsed.type, allowedTypes)) {
      core.setFailed(
        `Type "${parsed.type}" is not allowed. Allowed: ${allowedTypes.join(', ')}`
      )
      return
    }

    core.setOutput('type', parsed.type)
    core.setOutput('scope', parsed.scope ?? '')
    core.setOutput('breaking', String(parsed.breaking))
    core.info(`Valid: type=${parsed.type}, scope=${parsed.scope}, breaking=${parsed.breaking}`)
  } catch (error) {
    core.setFailed(error instanceof Error ? error.message : String(error))
  }
}
