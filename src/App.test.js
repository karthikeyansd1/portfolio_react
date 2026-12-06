import { render, screen } from '@testing-library/react';
import App from './App';

beforeAll(() => {
  window.matchMedia = window.matchMedia || function () {
    return {
      matches: false,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    };
  };

  window.IntersectionObserver = window.IntersectionObserver || class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };

  HTMLCanvasElement.prototype.getContext = () => null;
});

test('renders portfolio sections from resume cleanly', () => {
  render(<App />);
  expect(screen.getAllByText(/KARTHIKEYAN/i).length).toBeGreaterThan(0);
  expect(screen.getAllByText(/Property Management System \(PMS\)/i).length).toBeGreaterThan(0);
  expect(screen.getAllByText(/Multi-Banking Secured System with Single Access/i).length).toBeGreaterThan(0);
  expect(screen.getAllByText(/TECHNICAL SKILLS/i).length).toBeGreaterThan(0);
  expect(screen.getByText(/Send a Direct Inquiry/i)).toBeInTheDocument();
});
