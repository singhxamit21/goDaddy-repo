import { act, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import useApi from '../../hooks/useApi';
import RepoDetails from '../RepoDetails';
import { NO_DESP_AVAILABLE } from '../common/constants';

jest.mock('../../hooks/useApi');

const mockNavigate = jest.fn();
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockNavigate,
}));

const renderWithRouter = (repoName = 'test-repo') =>
  render(
    <MemoryRouter initialEntries={[`/repo/${repoName}`]}>
      <Routes>
        <Route path="/repo/:repoName" element={<RepoDetails />} />
      </Routes>
    </MemoryRouter>
  );

describe('RepoDetails', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('displays loading spinner when loading is true', () => {
    useApi.mockReturnValue(true);
    renderWithRouter();
    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  it('displays fallback when description is missing', async () => {
    const mockRepo = {
      full_name: 'godaddy/test-repo',
      description: null,
      forks_count: 10,
      open_issues_count: 5,
      watchers_count: 20,
      html_url: 'https://github.com/godaddy/test-repo',
      language: 'JavaScript',
    };

    let setRepoCallback;
    useApi.mockImplementation((apiFn, onSuccess) => {
      setRepoCallback = onSuccess;
      return false;
    });

    renderWithRouter();
    await act(async () => {
      setRepoCallback(mockRepo);
    });

    expect(screen.getByText(NO_DESP_AVAILABLE)).toBeInTheDocument();
  });

  it('displays N/A when language is missing', async () => {
    const mockRepo = {
      full_name: 'godaddy/test-repo',
      description: 'Test repo',
      forks_count: 10,
      open_issues_count: 5,
      watchers_count: 20,
      html_url: 'https://github.com/godaddy/test-repo',
      language: null,
    };

    let setRepoCallback;
    useApi.mockImplementation((apiFn, onSuccess) => {
      setRepoCallback = onSuccess;
      return false;
    });

    renderWithRouter();
    await act(async () => {
      setRepoCallback(mockRepo);
    });

    expect(screen.getByText('N/A')).toBeInTheDocument();
  });

  it('renders stats with correct labels', async () => {
    const mockRepo = {
      full_name: 'godaddy/test-repo',
      description: 'Test repo',
      forks_count: 15,
      open_issues_count: 8,
      watchers_count: 25,
      html_url: 'https://github.com/godaddy/test-repo',
      language: 'JavaScript',
    };

    let setRepoCallback;
    useApi.mockImplementation((apiFn, onSuccess) => {
      setRepoCallback = onSuccess;
      return false;
    });

    renderWithRouter();
    await act(async () => {
      setRepoCallback(mockRepo);
    });

    expect(screen.getByText('Forks')).toBeInTheDocument();
    expect(screen.getByText('Open Issues')).toBeInTheDocument();
    expect(screen.getByText('Watchers')).toBeInTheDocument();
  });

  it('renders repository link correctly', async () => {
    const mockRepo = {
      full_name: 'godaddy/test-repo',
      description: 'Test repo',
      forks_count: 10,
      open_issues_count: 5,
      watchers_count: 20,
      html_url: 'https://github.com/godaddy/test-repo',
      language: 'JavaScript',
    };

    let setRepoCallback;
    useApi.mockImplementation((apiFn, onSuccess) => {
      setRepoCallback = onSuccess;
      return false;
    });

    renderWithRouter();
    await act(async () => {
      setRepoCallback(mockRepo);
    });

    const link = screen.getByRole('link', { name: mockRepo.html_url });
    expect(link).toHaveAttribute('href', mockRepo.html_url);
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('displays error modal when error occurs', async () => {
    let setErrorCallback;
    useApi.mockImplementation((apiFn, onSuccess, onError) => {
      setErrorCallback = onError;
      return false;
    });

    renderWithRouter();
    await act(async () => {
      setErrorCallback('Failed to fetch repo');
    });

    expect(screen.getByText('Error')).toBeInTheDocument();
    expect(screen.getByText('Failed to fetch repo')).toBeInTheDocument();
  });
});
