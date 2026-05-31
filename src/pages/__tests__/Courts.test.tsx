import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@/test/utils';
import Courts from '../Courts';

vi.mock('react-leaflet', () => ({
  MapContainer: ({ children }: { children: React.ReactNode }) =>
    <div data-testid="map">{children}</div>,
  TileLayer:    () => null,
  Marker:       ({ children, eventHandlers }: { children: React.ReactNode; eventHandlers?: Record<string,() => void> }) =>
    <div onClick={eventHandlers?.click}>{children}</div>,
  Popup:        ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

vi.mock('leaflet', () => ({
  default: { Icon: vi.fn() },
  Icon:    vi.fn().mockImplementation(() => ({})),
}));

vi.mock('@/hooks/useHaptics', () => ({
  useHaptics: () => ({ impact: vi.fn(), notification: vi.fn() }),
}));

vi.mock('@/services/analytics', () => ({
  analytics: { courtViewed: vi.fn() },
}));

describe('Courts page', () => {
  it('renders page title', () => {
    render(<Courts />);
    expect(screen.getByText('Find Courts')).toBeInTheDocument();
  });

  it('renders the map container', () => {
    render(<Courts />);
    expect(screen.getByTestId('map')).toBeInTheDocument();
  });

  it('renders filter pills', () => {
    render(<Courts />);
    expect(screen.getByRole('button', { name: /indoor/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /outdoor/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /free/i })).toBeInTheDocument();
  });

  it('shows court names in the list', () => {
    render(<Courts />);
    expect(screen.getByText('Acacia Pickleball Complex')).toBeInTheDocument();
    expect(screen.getByText('BGC Pickleball Hub')).toBeInTheDocument();
  });

  it('shows check-in button when court is selected', () => {
    render(<Courts />);
    // Click the first court card
    fireEvent.click(screen.getByText('Acacia Pickleball Complex'));
    expect(screen.getByText(/check in here/i)).toBeInTheDocument();
  });

  it('applies indoor filter', () => {
    render(<Courts />);
    fireEvent.click(screen.getByRole('button', { name: /^indoor$/i }));
    expect(screen.getByText('BGC Pickleball Hub')).toBeInTheDocument();
    expect(screen.queryByText('Marikina Sports Complex')).not.toBeInTheDocument();
  });
});
