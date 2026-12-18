import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { test, expect, vi } from 'vitest';
import StudentCard from './StudentCard';

test('displays student details from props', () => {
  render(
    <StudentCard
      name="Shiva"
      course="React"
      onView={() => {}}
    />
  );

  expect(screen.getByText('Shiva')).toBeInTheDocument();
  expect(screen.getByText('Course: React')).toBeInTheDocument();
});

test('calls onView when button is clicked', async () => {
  const user = userEvent.setup();
  const mockOnView = vi.fn();

  render(
    <StudentCard
      name="Shiva"
      course="React"
      onView={mockOnView}
    />
  );

  await user.click(screen.getByRole('button', { name: 'View Student' }));

  expect(mockOnView).toHaveBeenCalledTimes(1);
});