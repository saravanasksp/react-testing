import { render, screen } from '@testing-library/react';
import Login from '../Login';

test("Check component is loaded", () => {
    // steps for header is to be loaded 
    render(<Login />);
    expect(screen.getByRole('heading', { name: /welcome back/i })).toBeInTheDocument();
});

test("Check email input is present", () => {
    render(<Login />);
    const emailInput = screen.getByPlaceholderText("Enter your email");
    expect(emailInput).toBeInTheDocument();
});

test("Check password input is present", () => {
    render(<Login />);
    const passwordInput = screen.getByPlaceholderText("Enter your password");
    expect(passwordInput).toBeInTheDocument();
});

test("Check login button is present", () => {
    render(<Login />);
    expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument();
});