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
      matches: false,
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
  expect(within(past).getByText(/VLK Architects/)).toBeInTheDocument();
});
