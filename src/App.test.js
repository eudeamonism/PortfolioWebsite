import { ChakraProvider } from '@chakra-ui/react';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';
import modernTheme from './theme/modern';

jest.mock('@vercel/analytics', () => ({ inject: jest.fn() }));

beforeAll(() => {
  window.scrollTo = jest.fn();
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
  const role = within(screen.getByRole('list', { name: 'Work experience by role' })).getAllByRole('listitem')[0];
  expect(within(role).getByText(/City of Houston Public Works/)).toBeVisible();
  expect(within(role).getByText(/Dec 2025.*Present/)).toBeVisible();
  expect(screen.queryByText('Current role')).not.toBeInTheDocument();
  const education = screen.getByRole('link', { name: /University of Houston.*Bachelor of Architecture.*Master of Education/i });
  expect(education).toHaveAttribute('href', '/#education');
  expect(screen.getByRole('heading', { name: 'Education', level: 2 })).toHaveAttribute('id', 'education');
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

test('keeps exactly two direct navigation links and marks the current page', async () => {
  renderPortfolio('/projects');
  const nav = screen.getByRole('navigation', { name: 'Main navigation' });
  const [experience, projects] = within(nav).getAllByRole('link');
  expect(within(nav).getAllByRole('link')).toHaveLength(2);
  expect(projects).toHaveAttribute('aria-current', 'page');
  expect(experience).toHaveAttribute('href', '/');
  expect(within(nav).queryByRole('button')).not.toBeInTheDocument();
  fireEvent.click(experience);
  expect(await screen.findByRole('heading', { name: 'Evan Vargas', level: 1 })).toBeVisible();
  expect(experience).toHaveAttribute('aria-current', 'page');
});

test('keeps the public standards disclosure in the first work entry', () => {
  renderPortfolio('/');
  const [current] = within(screen.getByRole('list', { name: 'Work experience by role' })).getAllByRole('listitem');
  const summary = within(current).getByText('Standards and documents');
  const details = summary.closest('details');
  expect(details).not.toHaveAttribute('open');
  details.open = true;
  expect(within(details).getByRole('link', { name: '2026 Infrastructure Design Manual (PDF)' })).toBeVisible();
  expect(within(details).getByRole('link', { name: 'Houston plan review guide (PDF)' })).toBeVisible();
});

test('opens Projects from the menu and keeps both Neighbors project sources', async () => {
  renderPortfolio();
  const work = screen.getByRole('link', { name: 'Projects & Skills' });
  expect(work).toHaveAttribute('href', '/projects');
  fireEvent.click(work);

  expect(await screen.findByRole('heading', { name: 'Projects & Skills', level: 1 })).toBeVisible();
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
  expect(within(screen.getByRole('list', { name: 'Work experience by role' })).getByText(/write review comments, and help applicants/i)).toBeVisible();

  const headings = screen.getAllByRole('heading', { level: 2 }).map((heading) => heading.textContent);
  expect(headings).toEqual(['Work Experience', 'Education', 'Certifications']);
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

test('routes legacy Skills links to the compact section below project evidence', async () => {
  renderPortfolio('/skills');
  const project = await screen.findByRole('article', { name: 'Revit workflow automation' });
  const skills = screen.getByRole('region', { name: 'Technical skills' });
  expect(skills).toHaveAttribute('id', 'skills');
  expect(project.compareDocumentPosition(skills) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  expect(within(skills).getByText('Architecture & BIM')).toBeVisible();
});
