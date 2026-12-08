import { describe, it, expect } from 'vitest'
import { toggleFavourite } from '../features.js'

describe('toggleFavourite', () => {
  it('adds an item that is not a favourite yet', () => {
    expect(toggleFavourite([], 'a')).toEqual(['a'])
    expect(toggleFavourite(['a'], 'b')).toEqual(['a', 'b'])
  })

  it('removes an item that is already a favourite', () => {
    expect(toggleFavourite(['a', 'b'], 'a')).toEqual(['b'])
  })

  it('toggling twice gives back the original list', () => {
    const start = ['a', 'b']
    expect(toggleFavourite(toggleFavourite(start, 'c'), 'c')).toEqual(start)
  })

  it('does not change the array it was given', () => {
    const start = ['a']
    toggleFavourite(start, 'b')
    expect(start).toEqual(['a'])
  })
})