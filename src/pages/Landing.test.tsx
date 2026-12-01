import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import i18n from '../i18n';
import Landing from './Landing';

describe('Landing', () => {
  it('renders the zh-TW title', async () => {
    await i18n.changeLanguage('zh-TW');
    render(
      <MemoryRouter>
        <Landing />
      </MemoryRouter>,
    );
    expect(screen.getByRole('heading', { name: 'Class Widget 課堂小工具' })).toBeInTheDocument();
  });
});
