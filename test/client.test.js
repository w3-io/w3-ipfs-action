/**
 * Client unit tests.
 *
 * These test your API client in isolation by mocking fetch().
 * No GitHub Actions runtime, no real API calls.
 *
 * Pattern:
 *   - mockOk(data) simulates a successful API response
 *   - mockError(status, body) simulates an error
 *   - Test the happy path, error paths, and edge cases
 *   - Use fixtures from __fixtures__/ for realistic response data
 *
 * TODO: Update imports to match your renamed client and error class.
 */

import { describe, test, beforeEach } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'fs'
import { W3ActionError } from '@w3-io/action-core'
// TODO: Update these imports
import { Client } from '../src/client.js'

const fixtureResponse = JSON.parse(
  readFileSync(new URL('../__fixtures__/api-response.json', import.meta.url)),
)

let fetchCalls = []
let fetchResponses = []

global.fetch = async (...args) => {
  fetchCalls.push(args)
  return fetchResponses.shift()
}

function mockOk(data) {
  fetchResponses.push({
    ok: true,
    status: 200,
    json: async () => data,
    text: async () => JSON.stringify(data),
  })
}

function mockError(status, body) {
  fetchResponses.push({
    ok: false,
    status,
    json: async () => JSON.parse(body),
    text: async () => body,
  })
}

// TODO: Update describe block and tests for your client
describe('Client', () => {
  beforeEach(() => {
    fetchCalls = []
    fetchResponses = []
  })

  test('constructor requires api key', () => {
    assert.throws(() => new Client({}), /API key is required/)
  })

  test('constructor strips trailing slash from base URL', () => {
    const client = new Client({ apiKey: 'test', baseUrl: 'https://example.com/' })
    assert.equal(client.baseUrl, 'https://example.com')
  })

  describe('exampleCommand', () => {
    const client = new Client({ apiKey: 'test-key' })

    test('calls the correct endpoint', async () => {
      mockOk(fixtureResponse)

      await client.exampleCommand('test-input')

      assert.equal(fetchCalls.length, 1)
      assert.equal(fetchCalls[0][0], 'https://api.yourpartner.com/v1/example/test-input')
      assert.equal(fetchCalls[0][1].headers['X-Api-Key'], 'test-key')
    })

    test('requires input', async () => {
      await assert.rejects(() => client.exampleCommand(''), /Input is required/)
    })

    test('throws on API error', async () => {
      mockError(500, 'Internal Server Error')

      await assert.rejects(
        () => client.exampleCommand('test'),
        (e) => {
          assert.ok(e instanceof W3ActionError)
          assert.equal(e.code, 'HTTP_ERROR')
          assert.equal(e.statusCode, 500)
          return true
        },
      )
    })

    test('throws on invalid JSON response', async () => {
      fetchResponses.push({
        ok: true,
        status: 200,
        json: async () => {
          throw new SyntaxError('Unexpected token')
        },
        text: async () => 'not json',
      })

      await assert.rejects(
        () => client.exampleCommand('test'),
        (e) => {
          assert.ok(e instanceof SyntaxError)
          return true
        },
      )
    })
  })
})
