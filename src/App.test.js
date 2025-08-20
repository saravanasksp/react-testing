import { render, screen } from '@testing-library/react';
import App from './App';

test('renders login component', () => {
  render(<App />);
  const loginHeading = screen.getByRole('heading', { name: /welcome back/i });
  expect(loginHeading).toBeInTheDocument();
});
