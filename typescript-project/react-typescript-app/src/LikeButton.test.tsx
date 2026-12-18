import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { test, expect } from 'vitest';
import LikeButton from './LikeButton';

test('displays initial likes', () => {
  render(<LikeButton />);

  expect(screen.getByText('Likes: 0')).toBeInTheDocument();
});

test('increases likes when button is clicked', async () => {
  const user = userEvent.setup();

  render(<LikeButton />);

  await user.click(screen.getByRole('button', { name: 'Like' }));

  expect(screen.getByText('Likes: 1')).toBeInTheDocument();
});

test('increases likes multiple times', async () => {
  const user = userEvent.setup();

  render(<LikeButton />);

  const button = screen.getByRole('button', { name: 'Like' });

  await user.click(button);
  await user.click(button);
  await user.click(button);

  expect(screen.getByText('Likes: 3')).toBeInTheDocument();
});