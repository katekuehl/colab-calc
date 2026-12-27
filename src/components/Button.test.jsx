import React from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import Button from './Button'

const row = (button) => (
  <table>
    <tbody>
      <tr>{button}</tr>
    </tbody>
  </table>
)

test('passes its value on when clicked', () => {
  const handleClick = vi.fn()
  render(row(<Button value='7' handleClick={handleClick} />))
  const button = screen.getByRole('button', { name: '7' })
  expect(button).toHaveClass('calcButton', 'btn-primary')
  fireEvent.click(button)
  expect(handleClick).toHaveBeenCalledWith('7')
})
