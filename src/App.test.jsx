import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import App from './App';
import React from 'react';

test('renders AI E-Commerce & Dropshipping SaaS header title', () => {
  render(<App />);
  const titleElements = screen.getAllByText(/AI E-Commerce & Dropshipping SaaS/i);
  expect(titleElements.length).toBeGreaterThan(0);
});

test('renders navigation buttons', () => {
  render(<App />);
  const dashboardButtons = screen.getAllByText(/Dashboard/i);
  expect(dashboardButtons.length).toBeGreaterThan(0);

  const merchantToolsButtons = screen.getAllByText(/Merchant Tools/i);
  expect(merchantToolsButtons.length).toBeGreaterThan(0);

  const scamButtons = screen.getAllByText(/Scam Analyzer/i);
  expect(scamButtons.length).toBeGreaterThan(0);

  const fakeNewsButtons = screen.getAllByText(/Fake News/i);
  expect(fakeNewsButtons.length).toBeGreaterThan(0);

  const fbiButtons = screen.getAllByText(/FBI Game/i);
  expect(fbiButtons.length).toBeGreaterThan(0);
});
