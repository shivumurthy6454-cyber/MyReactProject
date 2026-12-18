import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { test, expect } from 'vitest';
import Counter from './Counter';

test('displays initial count', () => {
  render(<Counter />);

  expect(screen.getByText('Count: 0')).toBeInTheDocument();
});

test('increments count when button is clicked', async () => {
  const user = userEvent.setup();

  render(<Counter />);

  await user.click(screen.getByRole('button', { name: 'Increment' }));

  expect(screen.getByText('Count: 1')).toBeInTheDocument();
});