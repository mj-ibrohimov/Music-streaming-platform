import { renderHook, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import { ReactNode } from 'react';
import { store } from '@/store';
import { useRecommendations } from '../useRecommendations';

const wrapper = ({ children }: { children: ReactNode }) => (
  <Provider store={store}>{children}</Provider>
);

describe('useRecommendations', () => {
  const originalFetch = global.fetch;

  beforeEach(() => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ recommendations: [] }),
    }) as any;
  });

  afterEach(() => {
    global.fetch = originalFetch;
  });

  it('fetches recommendations without crashing', async () => {
    const { result } = renderHook(() => useRecommendations(), { wrapper });

    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(Array.isArray(result.current.recommendations)).toBe(true);
    expect(result.current.error).toBeNull();
  });
});


