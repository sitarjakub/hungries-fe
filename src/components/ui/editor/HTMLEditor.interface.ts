import { EditorProps } from 'draft-js'

export interface HTMLEditorProps
  extends Omit<EditorProps, 'onChange' | 'editorState'> {
  onChange?: (currentValue: string) => void
}
