import { render, screen, act } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import RepoList from '../RepoList';
import { NO_REPO_FOUND } from '../common/constants';
import useApi from '../../hooks/useApi';


jest.mock('../../hooks/useApi');


jest.mock('react-virtuoso', () => ({
  Virtuoso: ({ totalCount, itemContent }) => (
    <div data-testid="virtuoso-list">
      {Array.from({ length: totalCount }, (_, index) => (
        <div key={index}>{itemContent(index)}</div>
      ))}
    </div>
  ),
}));

const renderWithRouter = (component) =>
  render(<BrowserRouter>{component}</BrowserRouter>);

describe('RepoList', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('displays loading spinner when loading is true', () => {
    useApi.mockReturnValue(true); 
    renderWithRouter(<RepoList />);
    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  it('displays repository count badge', async () => {
    let setReposCallback;
    useApi.mockImplementation((apiFn, onSuccess) => {
      setReposCallback = onSuccess;
      return false;
    });

    renderWithRouter(<RepoList />);

    const mockRepos = [
      { name: 'repo-1', description: 'First repo' },
      { name: 'repo-2', description: 'Second repo' },
    ];

    await act(async () => {
      setReposCallback(mockRepos);
    });

    expect(screen.getByText('2 total')).toBeInTheDocument();
  });

  it('displays empty state when no repositories found', async () => {
    let setReposCallback;
    useApi.mockImplementation((apiFn, onSuccess) => {
      setReposCallback = onSuccess;
      return false;
    });

    renderWithRouter(<RepoList />);

    await act(async () => {
      setReposCallback([]);
    });

    expect(screen.getByText(NO_REPO_FOUND)).toBeInTheDocument();
  });

  it('displays error modal when error occurs', async () => {
    let setErrorCallback;
    useApi.mockImplementation((apiFn, onSuccess, onError) => {
      setErrorCallback = onError;
      return false;
    });

    renderWithRouter(<RepoList />);

    await act(async () => {
      setErrorCallback('Network error');
    });

    expect(screen.getByText('Error')).toBeInTheDocument();
    expect(screen.getByText('Network error')).toBeInTheDocument();
  });

  it('uses Virtuoso for rendering list', async () => {
    let setReposCallback;
    useApi.mockImplementation((apiFn, onSuccess) => {
      setReposCallback = onSuccess;
      return false;
    });

    renderWithRouter(<RepoList />);

    const mockRepos = [
      { name: 'repo-1', description: 'First repo' },
      { name: 'repo-2', description: 'Second repo' },
    ];

    await act(async () => {
      setReposCallback(mockRepos);
    });

    expect(screen.getByTestId('virtuoso-list')).toBeInTheDocument();
  });

  it('renders header with title', async () => {
    let setReposCallback;
    useApi.mockImplementation((apiFn, onSuccess) => {
      setReposCallback = onSuccess;
      return false;
    });

    renderWithRouter(<RepoList />);
    await act(async () => {
      setReposCallback([{ name: 'repo-1', description: 'First repo' }]);
    });

    expect(screen.getByText(/Repositories/i)).toBeInTheDocument();
  });

  it('displays scroll hint text', async () => {
    let setReposCallback;
    useApi.mockImplementation((apiFn, onSuccess) => {
      setReposCallback = onSuccess;
      return false;
    });

    renderWithRouter(<RepoList />);
    await act(async () => {
      setReposCallback([{ name: 'repo-1', description: 'First repo' }]);
    });

    expect(screen.getByText(/Scroll to view more/i)).toBeInTheDocument();
  });
});
