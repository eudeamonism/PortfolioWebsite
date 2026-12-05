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

test('opens Experience on the homepage and shows only the requested contact links', () => {
  renderPortfolio();
  expect(screen.getByRole('heading', { level: 1, name: 'Evan Vargas' })).toBeVisible();
  const role = screen.getByRole('region', { name: 'Senior Plan Analyst' });
  expect(within(role).getByText('City of Houston Public Works')).toBeVisible();
  expect(within(role).getByText(/Dec 2025.*Present/)).toBeVisible();
  const contact = screen.getByLabelText('Contact Evan Vargas');
  const links = within(contact).getAllByRole('link');
  expect(links.map(link => link.getAttribute('href'))).toEqual([
    expect.stringMatching(/^tel:/),
    expect.stringMatching(/^mailto:/),
    'https://www.linkedin.com/in/evanvargas/',
  ]);
  expect(screen.queryByRole('link', { name: /about me|selected projects|utility review experience/i }))
    .not.toBeInTheDocument();
});

test('redirects old Experience links and retains desktop and mobile work history', async () => {
  renderPortfolio('/about');

  expect(await screen.findByRole('heading', { name: 'Evan Vargas', level: 1 })).toBeVisible();
  expect(screen.getByRole('region', { name: 'Senior Plan Analyst' })).toBeInTheDocument();
  const past = screen.getByLabelText('Work experience table');
  const [, current, previous] = within(past).getAllByRole('row', { hidden: true });
  expect(within(current).getByText(/City of Houston Public Works/)).toBeInTheDocument();
  expect(within(current).getByText('Senior Plan Analyst')).toBeInTheDocument();
  expect(within(current).getByText(/Dec 2025.*Present/)).toBeInTheDocument();
  expect(within(previous).getByText(/VLK Architects/)).toBeInTheDocument();
  const mobile = screen.getByRole('list', { name: 'Work experience by role' });
  const [first] = within(mobile).getAllByRole('listitem');
  expect(within(first).getByText(/City of Houston Public Works/)).toBeInTheDocument();
  expect(within(first).getByText(/Review water and sanitary sewer utility plans/)).toBeInTheDocument();
});

test('opens mobile navigation with one click and navigates from a menu row', async () => {
  renderPortfolio('/projects');
  const navigation = screen.getByRole('navigation', { name: 'Main navigation' });
  const trigger = within(navigation).getByRole('button', { name: 'Navigation menu' });

  expect(trigger).toHaveAttribute('aria-expanded', 'false');
  fireEvent.click(trigger);
  fireEvent.keyDown(document, { key: 'Escape' });
  expect(trigger).toHaveAttribute('aria-expanded', 'false');
  fireEvent.click(trigger);
  expect(trigger).toHaveAttribute('aria-expanded', 'true');

  const experience = await screen.findByRole('link', { name: 'Experience' });
  expect(experience).toHaveAttribute('href', '/');
  fireEvent.click(experience);

  expect(await screen.findByRole('heading', { name: 'Evan Vargas', level: 1 })).toBeInTheDocument();
  expect(trigger).toHaveAttribute('aria-expanded', 'false');
});

test('shows the standards links on demand', async () => {
  renderPortfolio('/about');
  const standards = screen.getByRole('button', { name: 'Standards and documents' });

  expect(standards).toHaveAttribute('aria-expanded', 'false');
  fireEvent.click(standards);
  expect(standards).toHaveAttribute('aria-expanded', 'true');
  expect(await screen.findByRole('link', { name: '2026 Infrastructure Design Manual (PDF)' })).toBeVisible();

  fireEvent.click(standards);
  expect(standards).toHaveAttribute('aria-expanded', 'false');
});

test('opens Projects from the menu and keeps both Neighbors project sources', async () => {
  renderPortfolio();
  fireEvent.click(screen.getByRole('button', { name: 'Navigation menu' }));
  const work = await screen.findByRole('link', { name: 'Projects' });
  expect(work).toHaveAttribute('href', '/projects');
  fireEvent.click(work);

  expect(await screen.findByRole('heading', { name: 'Selected projects' })).toBeVisible();
  const neighbors = screen.getByRole('article', { name: 'Neighbors' });
  expect(within(neighbors).getByRole('link', { name: 'Frontend source for Neighbors' }))
    .toHaveAttribute('href', 'https://github.com/eudeamonism/neighborsWebsite');
  expect(within(neighbors).getByRole('link', { name: 'API source for Neighbors' }))
    .toHaveAttribute('href', 'https://github.com/eudeamonism/neighborsAPI');
  expect(within(neighbors).queryByRole('link', { name: /live demo/i })).not.toBeInTheDocument();
});

test('retains archived projects without presenting unavailable links as demos', () => {
  renderPortfolio('/projects');
  const archive = screen.getByText('Project archive').closest('details');
  expect(archive).not.toHaveAttribute('open');
  expect(within(archive).getByText('Live site not available.')).toBeInTheDocument();
  const links = within(archive).getAllByRole('link', { hidden: true });
  expect(links.map((link) => link.getAttribute('href'))).toContain('https://github.com/eudeamonism/appSite');
  expect(links.every((link) => link.href.startsWith('https://github.com/'))).toBe(true);
  expect(links.some((link) => link.href.includes('1.24NAT'))).toBe(false);
});

test('prioritizes education before certifications and describes the City role without case examples', () => {
  renderPortfolio('/about');
  expect(screen.queryByRole('heading', { name: /review example/i })).not.toBeInTheDocument();
  expect(screen.queryByText(/Two buildings share a plat/i)).not.toBeInTheDocument();
  expect(screen.getByText(/I write review comments and help applicants/i)).toBeVisible();

  const headings = screen.getAllByRole('heading', { level: 2 }).map((heading) => heading.textContent);
  expect(headings).toEqual(['Senior Plan Analyst', 'Work Experience', 'Education', 'Certifications']);
  expect(screen.getByText('Continuing Education').closest('details')).not.toHaveAttribute('open');
});

test('redirects old Contact URLs to the current contact links', async () => {
  renderPortfolio('/contact');
  expect(await screen.findByRole('heading', { name: 'Evan Vargas', level: 1 })).toBeVisible();
  expect(screen.getByRole('link', { name: 'LinkedIn' })).toBeVisible();
  expect(screen.queryByRole('link', { name: /résumé|github/i })).not.toBeInTheDocument();
});

test('keeps credentials readable as lists on narrow screens', () => {
  renderPortfolio();
  const degrees = screen.getByRole('list', { name: 'Degrees' });
  const certifications = screen.getByRole('list', { name: 'Certifications' });
  expect(within(degrees).getAllByRole('listitem')).toHaveLength(2);
  expect(within(certifications).getAllByRole('listitem')).toHaveLength(7);
  expect(within(certifications).getByRole('link', { name: /Getting Started with Serverless/ }))
    .toHaveAttribute('href', expect.stringContaining('credly.com'));
});
