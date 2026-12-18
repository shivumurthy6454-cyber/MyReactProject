import { render, screen } from '@testing-library/react';
import { test, expect } from 'vitest';
import LoginStatus from './LoginStatus';

test('displays welcome message when logged in', () => {
  render(<LoginStatus isLoggedIn={true} />);

  expect(screen.getByText('Welcome Back!')).toBeInTheDocument();
});

test('displays login message when logged out', () => {
  render(<LoginStatus isLoggedIn={false} />);

  expect(screen.getByText('Please Login')).toBeInTheDocument();
});