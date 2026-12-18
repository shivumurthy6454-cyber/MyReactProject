import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { test, expect } from 'vitest';
import EmailForm from './EmailForm';

test('shows error when email is empty', async () => {
  const user = userEvent.setup();
  render(<EmailForm />);

  await user.click(screen.getByRole('button', { name: 'Submit' }));

  expect(screen.getByText('Email is required')).toBeInTheDocument();
});

test('shows error for invalid email', async () => {
  const user = userEvent.setup();
  render(<EmailForm />);

  await user.type(screen.getByPlaceholderText('Enter email'), 'hello');
  await user.click(screen.getByRole('button', { name: 'Submit' }));

  expect(screen.getByText('Enter a valid email')).toBeInTheDocument();
});

test('shows success for valid email', async () => {
  const user = userEvent.setup();
  render(<EmailForm />);

  await user.type(screen.getByPlaceholderText('Enter email'), 'shiva@gmail.com');
  await user.click(screen.getByRole('button', { name: 'Submit' }));

  expect(screen.getByText('Form submitted successfully')).toBeInTheDocument();
});