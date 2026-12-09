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

  // TODO: at least 4 more cases: scope, breaking change, invalid titles ('Update readme', '', 'feat:no space')
})

describe('validateType', () => {
  // TODO: at least 2 cases: allowed type, unknown type
})

describe('run', () => {
  afterEach(() => {
    jest.resetAllMocks()
  })

  it('fails outside pull_request events', async () => {
    github.context.payload = {}
    await run()
    expect(core.setFailed).toHaveBeenCalledWith('This action only works on pull_request events.')
  })

  // TODO: a valid title sets the outputs; a disallowed type calls setFailed
})
