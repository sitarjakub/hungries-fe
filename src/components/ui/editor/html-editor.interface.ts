import { EditorProps, EditorState } from 'draft-js'

export interface HTMLEditorProps
  extends Omit<EditorProps, 'onChange' | 'editorState'> {
  defaultEditorState?: EditorState
  onChange?: (currentValue: string) => void
  className?: string
}
