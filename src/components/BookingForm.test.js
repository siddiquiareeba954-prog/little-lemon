import { render, screen, fireEvent } from '@testing-library/react';
import BookingForm from './BookingForm';

test('renders booking form and submits correctly', () => {
  render(<BookingForm />);
  
  const nameInput = screen.getByLabelText(/Name:/i);
  const emailInput = screen.getByLabelText(/Email:/i);
  const dateInput = screen.getByLabelText(/Date:/i);
  const timeInput = screen.getByLabelText(/Time:/i);
  const guestsInput = screen.getByLabelText(/Number of Guests:/i);
  const submitButton = screen.getByText(/Book Now/i);

  fireEvent.change(nameInput, { target: { value: 'John Doe' } });
  fireEvent.change(emailInput, { target: { value: 'john@example.com' } });
  fireEvent.change(dateInput, { target: { value: '2026-01-10' } });
  fireEvent.change(timeInput, { target: { value: '19:00' } });
  fireEvent.change(guestsInput, { target: { value: 4 } });

  fireEvent.click(submitButton);

  expect(screen.getByText(/Booking submitted successfully!/i)).toBeInTheDocument();
});
