import React from 'react'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import App from './App'

let logs

beforeEach(() => {
  logs = []
  vi.stubGlobal('fetch', vi.fn(async (url, options) => {
    if (options?.method === 'POST') logs.unshift(JSON.parse(options.body))
    return { ok: true, json: async () => [...logs] }
  }))
})

afterEach(() => vi.unstubAllGlobals())

const click = (name) => fireEvent.click(screen.getByRole('button', { name }))

test('adds a clicked calculation to the log', async () => {
  render(<App />)
  ;['7', '*', '6', 'Enter'].forEach(click)
  expect(await screen.findByText('7*6 = 42')).toBeInTheDocument()
})

test('adds a typed calculation when Enter is pressed', async () => {
  render(<App />)
  const input = screen.getByPlaceholderText('Type Here...')
  fireEvent.change(input, { target: { value: 'sqrt(16) + 1' } })
  fireEvent.keyDown(input, { key: 'Enter' })
  expect(await screen.findByText('sqrt(16) + 1 = 5')).toBeInTheDocument()
  expect(input).toHaveValue('')
})

test('says when it can not evaluate something', async () => {
  render(<App />)
  ;['7', '/', '*', 'Enter'].forEach(click)
  expect(await screen.findByText('7/* = Can not evaluate')).toBeInTheDocument()
})

test('stops asking for the log once closed', async () => {
  const { unmount } = render(<App />)
  unmount()
  const calls = fetch.mock.calls.length
  await new Promise((resolve) => setTimeout(resolve, 700))
  await waitFor(() => expect(fetch.mock.calls.length).toBe(calls))
})
