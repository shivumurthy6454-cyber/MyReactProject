import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { test, expect } from 'vitest';
import NameInput from './NameInput';

test('updates name when user types', async () => {
  const user = userEvent.setup();

  render(<NameInput />);

  const input = screen.getByPlaceholderText('Enter your name');

  await user.type(input, 'Shiva');

  expect(screen.getByText('Your Name: Shiva')).toBeInTheDocument();
});