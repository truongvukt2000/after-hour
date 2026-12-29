const path: Record<string, string> = {
  play: '<path fill="currentColor" stroke="none" d="M5.5 3.7A1 1 0 0 1 7 2.8l14 8.3a1 1 0 0 1 0 1.8L7 21.2a1 1 0 0 1-1.5-.9z"/>',
  manual: '<path d="M12 6c-3-2-7-2-10-1v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1v14"/>',
  settings:
    '<path d="M10 2h4l.7 2.4 2.1 1.2 2.4-.6 2 3.5-1.8 1.9v3.2l1.8 1.9-2 3.5-2.4-.6-2.1 1.2L14 22h-4l-.7-2.4-2.1-1.2-2.4.6-2-3.5 1.8-1.9v-3.2L2.8 8.5l2-3.5 2.4.6 2.1-1.2z"/><circle cx="12" cy="12" r="3.3"/>',
  audio: '<path d="M3 9h4l5-4v14l-5-4H3zM16 8c2.5 2.4 2.5 5.6 0 8m3-11c4 4 4 10 0 14"/>',
  mute: '<path d="M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6"/>',
  full: '<path d="M9 3H3v6m12-6h6v6M3 15v6h6m12-6v6h-6"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>',
  reset: '<path d="M3 4v6h6M3.7 10A8.6 8.6 0 1 1 6 18"/>',
  headset:
    '<path d="M3 15v-3a9 9 0 0 1 18 0v3M4 13H7v8H5a2 2 0 0 1-2-2v-4q0-2 1-2ZM20 13h-3v8h2a2 2 0 0 0 2-2v-4q0-2-1-2Z"/>',
  enter: '<path d="M21 5v8H4m5-5-5 5 5 5"/>',
  run: '<path d="m4 13 3-5 5-1 4 5h4M13 7l-2 7 5 3-1 5M9 13l-2 4H2"/><circle cx="14" cy="3.5" r="1.7"/>',
  pause: '<path stroke-width="4" d="M8 5v14m8-14v14"/>',
  home: '<path d="M3 10 12 3l9 7v11h-7v-7h-4v7H3z"/>',
  next: '<path d="M3 12h18m-7-7 7 7-7 7"/>',
  leave: '<path d="M11 21H4V3h7M9 12h13m-5-5 5 5-5 5"/>',
}
export function icon(id: string) {
  return (
    '<svg viewBox="0 0 24 24" class="ico" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">' +
    path[id] +
    '</svg>'
  )
}
