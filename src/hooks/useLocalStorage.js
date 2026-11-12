import { useCallback, useEffect, useState } from 'react'

function read(key, initialValue) {
  if (key === null) return initialValue // no key = nothing to load
  try {
    const saved = localStorage.getItem(key)
    return saved !== null ? JSON.parse(saved) : initialValue
  } catch (err) {
    console.error(err)
    return initialValue
  }
}

// Week 5: the key can now change (e.g. 'ce-favs-' + user.uid when a different
// user logs in). When it does, we load the value stored under the NEW key.
// Pass null as the key to skip saving completely (used for guests).
export function useLocalStorage(key, initialValue) {
  const [state, setState] = useState(() => ({ key, value: read(key, initialValue) }))

  // Key changed since the last render: switch to that key's saved value.
  if (state.key !== key) {
    setState({ key, value: read(key, initialValue) })
  }

  useEffect(() => {
    if (state.key === null) return
    try {
      localStorage.setItem(state.key, JSON.stringify(state.value))
    } catch (err) {
      console.error(err)
    }
  }, [state])

  // Works like useState's setter: accepts a value or an (prev) => next function.
  const setValue = useCallback((next) => {
    setState((prev) => ({
      key: prev.key,
      value: typeof next === 'function' ? next(prev.value) : next,
    }))
  }, [])

  return [state.value, setValue]
}