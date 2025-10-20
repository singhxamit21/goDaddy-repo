import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import userEvent from '@testing-library/user-event';
import RepoItem from '../RepoItem';
import { NO_DESP_AVAILABLE } from '../common/constants';

const renderWithRouter = (component) => {
  return render(<BrowserRouter>{component}</BrowserRouter>);
};

describe('RepoItem', () => {
  const mockRepo = {
    name: 'test-repo',
    description: 'This is a test repository',
  };

  it('renders repository name correctly', () => {
    renderWithRouter(<RepoItem repo={mockRepo} />);
    expect(screen.getByText('test-repo')).toBeInTheDocument();
  });

  it('renders repository description correctly', () => {
    renderWithRouter(<RepoItem repo={mockRepo} />);
    expect(screen.getByText('This is a test repository')).toBeInTheDocument();
  });

  it('displays fallback message when description is missing', () => {
    const repoWithoutDesc = { name: 'test-repo', description: null };
    renderWithRouter(<RepoItem repo={repoWithoutDesc} />);
    expect(screen.getByText(NO_DESP_AVAILABLE)).toBeInTheDocument();
  });

  it('displays fallback message when description is empty string', () => {
    const repoWithEmptyDesc = { name: 'test-repo', description: '' };
    renderWithRouter(<RepoItem repo={repoWithEmptyDesc} />);
    expect(screen.getByText(NO_DESP_AVAILABLE)).toBeInTheDocument();
  });

  it('navigates to repo details on click', async () => {
    const user = userEvent.setup();
    renderWithRouter(<RepoItem repo={mockRepo} />);
    
    const card = screen.getByText('test-repo').closest('.repo-item-card');
    await user.click(card);
    
    expect(window.location.pathname).toBe('/repo/test-repo');
  });

  it('has correct CSS class for styling', () => {
    renderWithRouter(<RepoItem repo={mockRepo} />);
    const card = screen.getByText('test-repo').closest('.repo-item-card');
    expect(card).toHaveClass('repo-item-card');
  });
});