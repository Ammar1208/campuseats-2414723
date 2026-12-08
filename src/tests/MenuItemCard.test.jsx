import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import MenuItemCard from '../components/MenuItemCard.jsx'
import { useAuth } from '../hooks/useAuth.js'

vi.mock('../hooks/useAuth.js', () => ({ useAuth: vi.fn() })) // no real Firebase in tests

const item = { id: 'x1', name: 'Nasi Lemak Ayam', description: 'Coconut rice', price: 7.5, category: 'Rice', available: true }

// The card uses <Link> and useLocation, so it needs a router around it.
function renderCard(props = {}) {
  return render(
    <MemoryRouter>
      <MenuItemCard item={item} onAdd={() => {}} {...props} />
    </MemoryRouter>,
  )
}

describe('MenuItemCard', () => {
  beforeEach(() => {
    useAuth.mockReturnValue({ user: { uid: 'u1' } })
  })

  it('shows the name and the price with two decimals', () => {
    renderCard()
    expect(screen.getByText('Nasi Lemak Ayam')).toBeInTheDocument()
    expect(screen.getByText('RM 7.50')).toBeInTheDocument()
  })

  it('calls onAdd with the item when Add to cart is clicked', async () => {
    const onAdd = vi.fn() // a fake function that records its calls
    renderCard({ onAdd })
    await userEvent.click(screen.getByRole('button', { name: 'Add to cart' }))
    expect(onAdd).toHaveBeenCalledWith(item)
  })

  it('disables the button when the item is sold out', () => {
    renderCard({ item: { ...item, available: false } })
    expect(screen.getByRole('button', { name: 'Sold out' })).toBeDisabled()
  })
})