// Draait vóór React start.
// Is het tabblad niet zichtbaar, dan slaat de browser de paginaovergang over met de melding
// "... invalid state. Document hidden". React kent die tekst nog niet en toont een fout.
// Hier krijgt de melding de tekst die React wel negeert.
const start = typeof document !== 'undefined' ? document.startViewTransition : undefined

if (start) {
  document.startViewTransition = function (this: Document, ...args: Parameters<typeof start>) {
    const transition = start.apply(this, args)
    const ready = transition.ready.catch((error: unknown) => {
      if (error instanceof DOMException && error.name === 'InvalidStateError' && error.message.endsWith('Document hidden')) {
        throw new DOMException('View transition was skipped because document visibility state is hidden.', 'InvalidStateError')
      }
      throw error
    })
    ready.catch(() => {})
    Object.defineProperty(transition, 'ready', { value: ready })
    return transition
  }
}
