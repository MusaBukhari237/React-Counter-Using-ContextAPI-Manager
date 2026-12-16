import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import App from './App';

test('passes the parent context value to the nested component', () => {
  render(<App />);

  expect(screen.getByRole('heading', { name: 'I am Parent Component' })).toBeTruthy();
  expect(screen.getByRole('heading', { name: /child2 component value.*musa/i })).toBeTruthy();
});
