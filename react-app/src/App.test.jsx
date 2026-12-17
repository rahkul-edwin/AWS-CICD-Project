
import { render } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from './App';

describe('Portfolio Website', () => {
  it('renders the portfolio successfully', () => {
    const { container } = render(<App />);

    expect(container.textContent).toContain('Edwin Rahkul');
  });
});
