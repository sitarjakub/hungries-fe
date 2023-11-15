export interface HTMLEditorButton {
  icon: JSX.Element
  action: () => void
}
export interface HTMLEditorOption {
  text: string
  value: string
}
export interface HTMLEditorSelect {
  items: HTMLEditorOption[]
  onChange?: (value: string) => void
}
export interface HTMLEditorToolbar {
  buttons: Array<HTMLEditorButton | HTMLEditorSelect | 'divider'>
}
