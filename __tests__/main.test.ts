import { jest } from '@jest/globals'
import * as core from '../__fixtures__/core.js'
import * as github from '../__fixtures__/github.js'

// Mocks must be registered before the module under test is imported.
jest.unstable_mockModule('@actions/core', () => core)
jest.unstable_mockModule('@actions/github', () => github)

const { parseConventionalTitle, validateType, run } = await import('../src/main.js')

describe('parseConventionalTitle', () => {
  it('parses a title without scope', () => {
    expect(parseConventionalTitle('feat: add login button')).toEqual({
      type: 'feat',
      scope: null,
      breaking: false,
      description: 'add login button'
    })
  })

  it('parses a title with scope', () => {
    expect(parseConventionalTitle('fix(auth): resolve token refresh')?.scope).toBe('auth')
  })

  it('detects a breaking change', () => {
    expect(parseConventionalTitle('feat(api)!: change response format')?.breaking).toBe(true)
  })

  it('returns null for invalid titles', () => {
    expect(parseConventionalTitle('Update readme')).toBeNull()
    expect(parseConventionalTitle('feat:missing space')).toBeNull()
    expect(parseConventionalTitle('')).toBeNull()
  })
})

describe('validateType', () => {
  const allowed = ['feat', 'fix', 'docs', 'chore']

  it('accepts an allowed type', () => {
    expect(validateType('feat', allowed)).toBe(true)
  })

  it('rejects an unknown type', () => {
    expect(validateType('yolo', allowed)).toBe(false)
  })
})

describe('run', () => {
  beforeEach(() => {
    core.getInput.mockReturnValue('feat,fix')
  })
  afterEach(() => {
    jest.resetAllMocks()
  })

  it('sets outputs for a valid title', async () => {
    github.context.payload = { pull_request: { title: 'feat(ui)!: new layout' } }
    await run()
    expect(core.setFailed).not.toHaveBeenCalled()
    expect(core.setOutput).toHaveBeenCalledWith('type', 'feat')
    expect(core.setOutput).toHaveBeenCalledWith('scope', 'ui')
    expect(core.setOutput).toHaveBeenCalledWith('breaking', 'true')
  })

  it('fails for a type outside the list', async () => {
    github.context.payload = { pull_request: { title: 'docs: readme' } }
    await run()
    expect(core.setFailed).toHaveBeenCalledWith(expect.stringContaining('"docs" is not allowed'))
  })

  it('fails outside pull_request events', async () => {
    github.context.payload = {}
    await run()
    expect(core.setFailed).toHaveBeenCalledWith('This action only works on pull_request events.')
  })
})
