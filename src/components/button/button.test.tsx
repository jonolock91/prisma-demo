import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';

import { Button } from './button';

describe('button', () => {
  it('should render button', () => {
    render(<Button ariaLabel="sample">Sample</Button>);

    const btn = screen.getByRole('button');
    expect(btn.textContent).toBe('Sample');
    expect(btn).toBeInTheDocument();
  });
});
