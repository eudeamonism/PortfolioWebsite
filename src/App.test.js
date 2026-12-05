import { ChakraProvider } from '@chakra-ui/react';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';
import modernTheme from './theme/modern';

jest.mock('@vercel/analytics', () => ({ inject: jest.fn() }));

beforeAll(() => {
  Object.defineProperty(window, 'matchMedia', {
    configurable: true,
    value: (query) => ({
      matches: query === '(prefers-reduced-motion: reduce)',
      media: query,
      addListener() {},
      removeListener() {},
      addEventListener() {},
      removeEventListener() {},
      dispatchEvent() { return true; },
    }),
  });
});

function renderPortfolio(path = '/') {
  return render(
    <ChakraProvider theme={modernTheme}>
      <MemoryRouter initialEntries={[path]}>
        <App />
      </MemoryRouter>
    </ChakraProvider>
  );
}

test('links from Home to the current City of Houston role', async () => {
  renderPortfolio();

  expect(screen.getByRole('heading', { name: 'Evan Vargas' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'What I review' })).toBeInTheDocument();
  expect(screen.getByText('Plats and easements.')).toBeInTheDocument();

  const link = screen.getByRole('link', {
    name: 'Senior Plan Analyst · City of Houston Public Works',
  });
  expect(link).toHaveAttribute('href', '/about');
  fireEvent.click(link);

  const role = await screen.findByRole('region', { name: 'Senior Plan Analyst' });
  expect(within(role).getByText('City of Houston Public Works')).toBeInTheDocument();
  expect(within(role).getByText(/Dec 2025.*Present/)).toBeInTheDocument();
});

test('opens Experience directly and retains past work', () => {
  renderPortfolio('/about');

  expect(screen.getByRole('heading', { name: 'Experience' })).toBeInTheDocument();
  expect(screen.getByRole('region', { name: 'Senior Plan Analyst' })).toBeInTheDocument();
  const past = screen.getByRole('region', { name: 'Work experience table' });
  const [, current, previous] = within(past).getAllByRole('row');
  expect(within(current).getByText(/City of Houston Public Works/)).toBeInTheDocument();
  expect(within(current).getByText('Senior Plan Analyst')).toBeInTheDocument();
  expect(within(current).getByText(/Dec 2025.*Present/)).toBeInTheDocument();
  expect(within(previous).getByText(/VLK Architects/)).toBeInTheDocument();
});

test('opens mobile navigation with one click and navigates from a menu row', async () => {
  renderPortfolio();
  const navigation = screen.getByRole('navigation', { name: 'Main navigation' });
  const trigger = within(navigation).getByRole('button', { name: 'Navigation menu' });

  expect(trigger).toHaveAttribute('aria-expanded', 'false');
  fireEvent.click(trigger);
  fireEvent.keyDown(document, { key: 'Escape' });
  expect(trigger).toHaveAttribute('aria-expanded', 'false');
  fireEvent.click(trigger);
  expect(trigger).toHaveAttribute('aria-expanded', 'true');

  const experience = await screen.findByRole('link', { name: 'Experience' });
  expect(experience).toHaveAttribute('href', '/about');
  fireEvent.click(experience);

  expect(await screen.findByRole('heading', { name: 'Experience' })).toBeInTheDocument();
  expect(trigger).toHaveAttribute('aria-expanded', 'false');
});

test('shows the standards links on demand', async () => {
  renderPortfolio('/about');
  const standards = screen.getByRole('button', { name: 'Standards and documents' });

  expect(standards).toHaveAttribute('aria-expanded', 'false');
  fireEvent.click(standards);
  expect(standards).toHaveAttribute('aria-expanded', 'true');
  expect(await screen.findByRole('link', { name: '2026 Infrastructure Design Manual' })).toBeVisible();

  fireEvent.click(standards);
  expect(standards).toHaveAttribute('aria-expanded', 'false');
});
