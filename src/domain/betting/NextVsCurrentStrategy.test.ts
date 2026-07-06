import { describe, expect, it } from 'vitest'
import { NextVsCurrentStrategy } from './NextVsCurrentStrategy'

describe('NextVsCurrentStrategy', () => {
  const strategy = new NextVsCurrentStrategy()

  it('wins a Higher bet when the next total is greater', () => {
    expect(strategy.resolve(10, 15, 'Higher')).toBe('Win')
  })

  it('loses a Higher bet when the next total is smaller or equal', () => {
    expect(strategy.resolve(10, 5, 'Higher')).toBe('Loss')
    expect(strategy.resolve(10, 10, 'Higher')).toBe('Loss')
  })

  it('wins a Lower bet when the next total is smaller', () => {
    expect(strategy.resolve(10, 5, 'Lower')).toBe('Win')
  })

  it('loses a Lower bet when the next total is greater or equal', () => {
    expect(strategy.resolve(10, 15, 'Lower')).toBe('Loss')
    expect(strategy.resolve(10, 10, 'Lower')).toBe('Loss')
  })
})
