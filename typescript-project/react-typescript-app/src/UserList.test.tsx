import { render, screen } from '@testing-library/react';
import { test, expect, vi, afterEach } from 'vitest';
import UserList from './UserList';

afterEach(() => {
  vi.restoreAllMocks();
});

test('displays loading message', () => {
  vi.stubGlobal(
    'fetch',
    vi.fn().mockReturnValue(new Promise(() => {}))
  );

  render(<UserList />);

  expect(screen.getByText('Loading users...')).toBeInTheDocument();
});

test('displays users after successful API response', async () => {
  const mockUsers = [
    { id: 1, name: 'Shiva' },
    { id: 2, name: 'Ravi' },
  ];

  vi.stubGlobal(
    'fetch',
    vi.fn().mockResolvedValue({
      ok: true,
      json: vi.fn().mockResolvedValue(mockUsers),
    })
  );

  render(<UserList />);

  expect(await screen.findByText('Shiva')).toBeInTheDocument();
  expect(screen.getByText('Ravi')).toBeInTheDocument();
});

test('displays error message when API fails', async () => {
  vi.stubGlobal(
    'fetch',
    vi.fn().mockRejectedValue(new Error('Network error'))
  );

  render(<UserList />);

  expect(
    await screen.findByText('Something went wrong')
  ).toBeInTheDocument();
});