import { render, screen, fireEvent } from '@testing-library/react';
import { expect, test } from 'vitest';
import EcommerceSaaS from './EcommerceSaaS';
import React from 'react';

test('renders AI E-Commerce title and tabs', () => {
  render(<EcommerceSaaS />);
  expect(screen.getByText(/AI E-Commerce & Dropshipping SaaS/i)).toBeDefined();
  expect(screen.getByText(/Find Trends/i)).toBeDefined();
  expect(screen.getByText(/AI Copywriter/i)).toBeDefined();
  expect(screen.getByText(/Price Simulator/i)).toBeDefined();
  expect(screen.getByText(/Review Intelligence/i)).toBeDefined();
});

test('can switch to AI Copywriter tab and generate text', () => {
  const { container } = render(<EcommerceSaaS />);

  // Click on the Copywriter tab
  const copywriterTab = screen.getByText(/AI Copywriter/i);
  fireEvent.click(copywriterTab);

  // Fill in fields by finding the inputs inside the container
  const inputs = container.querySelectorAll('input[type="text"]');
  expect(inputs.length).toBeGreaterThanOrEqual(2);

  fireEvent.change(inputs[0], { target: { value: 'Super Mug' } });
  fireEvent.change(inputs[1], { target: { value: 'Coffee Drinkers' } });

  // Click generate button
  const generateBtn = screen.getByText(/Generate AI Sales Copy/i);
  fireEvent.click(generateBtn);

  // Check if copy is generated
  expect(screen.getByText(/Social Media Ad Hook/i)).toBeDefined();
  const superMugElements = screen.getAllByText(/Super Mug/i);
  expect(superMugElements.length).toBeGreaterThan(0);
});

test('can run price simulation and render recommendations', () => {
  const { container } = render(<EcommerceSaaS />);

  // Click price optimizer tab
  const priceTab = screen.getByText(/Price Simulator/i);
  fireEvent.click(priceTab);

  const inputs = container.querySelectorAll('input[type="number"]');
  expect(inputs.length).toBeGreaterThanOrEqual(4);

  // Let's set Wholesale Price and target Retail Price
  fireEvent.change(inputs[0], { target: { value: '10' } });
  fireEvent.change(inputs[3], { target: { value: '35' } });

  const simulateBtn = screen.getByText(/Simulate Sales Economics/i);
  fireEvent.click(simulateBtn);

  // Checks
  expect(screen.getByText(/Simulated Metrics/i)).toBeDefined();
  expect(screen.getByText(/Profit margin/i)).toBeDefined();
  expect(screen.getByText(/Predicted CR/i)).toBeDefined();
});

test('can run review sentiment analysis', () => {
  render(<EcommerceSaaS />);

  // Click sentiment tab
  const sentimentTab = screen.getByText(/Review Intelligence/i);
  fireEvent.click(sentimentTab);

  const analyzeBtn = screen.getByText(/Analyze Reviews for Defects/i);
  fireEvent.click(analyzeBtn);

  // Check outcomes
  expect(screen.getByText(/Review Sentiment Dashboard/i)).toBeDefined();
  expect(screen.getByText(/Overall Sentiment/i)).toBeDefined();
});
