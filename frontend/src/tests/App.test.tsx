import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';

describe('candidate dashboard management flow', () => {
  const originalFetch = global.fetch;

  const createJsonResponse = (payload: unknown, ok = true, status = 200) => ({
    ok,
    status,
    json: async () => payload,
  });

  beforeEach(() => {
    Object.defineProperty(global, 'fetch', {
      configurable: true,
      writable: true,
      value: jest.fn(),
    });
  });

  afterEach(() => {
    jest.resetAllMocks();
    Object.defineProperty(global, 'fetch', {
      configurable: true,
      writable: true,
      value: originalFetch,
    });
  });

  it('renders candidates in the dashboard from backend data', async () => {
    (global.fetch as jest.Mock).mockResolvedValue(
      createJsonResponse({
        candidates: [
          {
            id: 1,
            firstName: 'Ada',
            lastName: 'Lovelace',
            email: 'ada@example.com',
          },
          {
            id: 2,
            firstName: 'Grace',
            lastName: 'Hopper',
            email: 'grace@example.com',
          },
        ],
      }),
    );

    render(<App />);

    expect(await screen.findByText(/ada lovelace/i)).toBeInTheDocument();
    expect(screen.getByText(/grace hopper/i)).toBeInTheDocument();
    expect(screen.getByText(/ada@example.com/i)).toBeInTheDocument();
  });

  it('shows an empty state when there are no candidates', async () => {
    (global.fetch as jest.Mock).mockResolvedValue(
      createJsonResponse({
        candidates: [],
      }),
    );

    render(<App />);

    expect(
      await screen.findByText(/no candidates have been added yet/i),
    ).toBeInTheDocument();
  });

  it('opens a candidate detail view from the dashboard', async () => {
    (global.fetch as jest.Mock)
      .mockResolvedValueOnce(
        createJsonResponse({
          candidates: [
            {
              id: 7,
              firstName: 'Katherine',
              lastName: 'Johnson',
              email: 'katherine@example.com',
            },
          ],
        }),
      )
      .mockResolvedValueOnce(
        createJsonResponse({
          candidate: {
            id: 7,
            firstName: 'Katherine',
            lastName: 'Johnson',
            email: 'katherine@example.com',
            phone: '123456789',
            address: 'NASA Road',
          },
        }),
      );

    render(<App />);

    userEvent.click(await screen.findByRole('button', { name: /view details/i }));

    expect(await screen.findByRole('heading', { name: /candidate detail/i })).toBeInTheDocument();
    expect(screen.getByText(/katherine@example.com/i)).toBeInTheDocument();
  });

  it('opens an edit entry point from the dashboard', async () => {
    (global.fetch as jest.Mock)
      .mockResolvedValueOnce(
        createJsonResponse({
          candidates: [
            {
              id: 8,
              firstName: 'Mary',
              lastName: 'Jackson',
              email: 'mary@example.com',
            },
          ],
        }),
      )
      .mockResolvedValueOnce(
        createJsonResponse({
          candidate: {
            id: 8,
            firstName: 'Mary',
            lastName: 'Jackson',
            email: 'mary@example.com',
          },
        }),
      );

    render(<App />);

    userEvent.click(await screen.findByRole('button', { name: /edit candidate/i }));

    expect(await screen.findByRole('heading', { name: /edit candidate/i })).toBeInTheDocument();
    expect(screen.getByDisplayValue('Mary')).toBeInTheDocument();
  });

  it('shows candidate detail information after opening a candidate', async () => {
    (global.fetch as jest.Mock)
      .mockResolvedValueOnce(
        createJsonResponse({
          candidates: [
            {
              id: 10,
              firstName: 'Dorothy',
              lastName: 'Vaughan',
              email: 'dorothy@example.com',
            },
          ],
        }),
      )
      .mockResolvedValueOnce(
        createJsonResponse({
          candidate: {
            id: 10,
            firstName: 'Dorothy',
            lastName: 'Vaughan',
            email: 'dorothy@example.com',
            education: 'Mathematics',
            experience: 'Programming lead',
          },
        }),
      );

    render(<App />);

    userEvent.click(await screen.findByRole('button', { name: /view details/i }));

    expect(await screen.findByText(/programming lead/i)).toBeInTheDocument();
  });

  it('validates required fields while editing a candidate', async () => {
    (global.fetch as jest.Mock)
      .mockResolvedValueOnce(
        createJsonResponse({
          candidates: [
            {
              id: 11,
              firstName: 'Annie',
              lastName: 'Easley',
              email: 'annie@example.com',
            },
          ],
        }),
      )
      .mockResolvedValueOnce(
        createJsonResponse({
          candidate: {
            id: 11,
            firstName: 'Annie',
            lastName: 'Easley',
            email: 'annie@example.com',
          },
        }),
      );

    render(<App />);

    userEvent.click(await screen.findByRole('button', { name: /edit candidate/i }));

    const firstNameInput = await screen.findByLabelText(/first name/i);
    const lastNameInput = screen.getByLabelText(/last name/i);
    const emailInput = screen.getByLabelText(/^email/i);

    userEvent.clear(firstNameInput);
    userEvent.clear(lastNameInput);
    userEvent.clear(emailInput);
    userEvent.click(screen.getByRole('button', { name: /save changes/i }));

    await waitFor(() => {
      expect(screen.getByText(/first name is required/i)).toBeInTheDocument();
      expect(screen.getByText(/last name is required/i)).toBeInTheDocument();
      expect(screen.getByText(/email is required/i)).toBeInTheDocument();
    });
  });

  it('shows a confirmation when an edit succeeds', async () => {
    (global.fetch as jest.Mock)
      .mockResolvedValueOnce(
        createJsonResponse({
          candidates: [
            {
              id: 12,
              firstName: 'Margaret',
              lastName: 'Hamilton',
              email: 'margaret@example.com',
            },
          ],
        }),
      )
      .mockResolvedValueOnce(
        createJsonResponse({
          candidate: {
            id: 12,
            firstName: 'Margaret',
            lastName: 'Hamilton',
            email: 'margaret@example.com',
          },
        }),
      )
      .mockResolvedValueOnce(
        createJsonResponse({
          candidate: {
            id: 12,
            firstName: 'Margaret',
            lastName: 'Hamilton',
            email: 'margaret@example.com',
            phone: '555-1010',
          },
        }),
      )
      .mockResolvedValueOnce(
        createJsonResponse({
          candidates: [
            {
              id: 12,
              firstName: 'Margaret',
              lastName: 'Hamilton',
              email: 'margaret@example.com',
              phone: '555-1010',
            },
          ],
        }),
      );

    render(<App />);

    userEvent.click(await screen.findByRole('button', { name: /edit candidate/i }));
    const phoneInput = await screen.findByLabelText(/phone/i);
    userEvent.clear(phoneInput);
    userEvent.type(phoneInput, '555-1010');
    userEvent.click(screen.getByRole('button', { name: /save changes/i }));

    expect(await screen.findByText(/candidate updated successfully/i)).toBeInTheDocument();
  });

  it('shows a backend error message when an edit fails', async () => {
    (global.fetch as jest.Mock)
      .mockResolvedValueOnce(
        createJsonResponse({
          candidates: [
            {
              id: 13,
              firstName: 'Joan',
              lastName: 'Clarke',
              email: 'joan@example.com',
            },
          ],
        }),
      )
      .mockResolvedValueOnce(
        createJsonResponse({
          candidate: {
            id: 13,
            firstName: 'Joan',
            lastName: 'Clarke',
            email: 'joan@example.com',
          },
        }),
      )
      .mockResolvedValueOnce(
        createJsonResponse(
          {
            error: {
              code: 'CANDIDATE_EMAIL_CONFLICT',
              message: 'A candidate with this email already exists.',
            },
          },
          false,
          409,
        ),
      );

    render(<App />);

    userEvent.click(await screen.findByRole('button', { name: /edit candidate/i }));
    const emailInput = await screen.findByLabelText(/^email/i);
    userEvent.clear(emailInput);
    userEvent.type(emailInput, 'new@example.com');
    userEvent.click(screen.getByRole('button', { name: /save changes/i }));

    expect(
      await screen.findByText(/a candidate with this email already exists/i),
    ).toBeInTheDocument();
  });
});
