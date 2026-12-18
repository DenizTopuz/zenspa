import { useCallback, useEffect, useRef } from 'react'

/** Milliseconden sinds het formulier verscheen; spambots versturen vrijwel direct */
export function useElapsed() {
  const start = useRef(0)
  useEffect(() => { start.current = Date.now() }, [])
  return useCallback(() => Date.now() - start.current, [])
}
