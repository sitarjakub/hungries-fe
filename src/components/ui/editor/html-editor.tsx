import { Editor, EditorState, RichUtils } from 'draft-js'
import 'draft-js/dist/Draft.css'
import { HTMLEditorProps } from '@/components/ui/editor/html-editor.interface.ts'
import { stateToHTML } from 'draft-js-export-html'
import { useEffect, useState } from 'react'
import { Toolbar } from '@/components/ui/editor/toolbar/toolbar.tsx'
import {
  HTMLEditorButton,
  HTMLEditorSelect,
} from '@/components/ui/editor/toolbar/toolbar.interface.ts'
import {
  BoldIcon,
  ItalicIcon,
  ListOrderedIcon,
  List,
  UnderlineIcon,
} from 'lucide-react'
import { cn } from '@/lib/utils.ts'

export const HtmlEditor = ({
  defaultEditorState,
  onChange,
  className,
  ...props
}: HTMLEditorProps) => {
  const [editorState, setEditorState] = useState<EditorState>(
    EditorState.createEmpty()
  )
  const handleChange = (state: EditorState) => {
    setEditorState(state)
    if (onChange !== undefined) {
      onChange(stateToHTML(state.getCurrentContent()))
    }
  }

  const buttons: Array<HTMLEditorButton | HTMLEditorSelect | 'divider'> = [
    {
      icon: (
        <BoldIcon size={'1rem'} className={'stroke-secondary-foreground'} />
      ),
      action: () => {
        setEditorState(RichUtils.toggleInlineStyle(editorState, 'BOLD'))
      },
    },
    {
      icon: (
        <ItalicIcon size={'1rem'} className={'stroke-secondary-foreground'} />
      ),
      action: () => {
        setEditorState(RichUtils.toggleInlineStyle(editorState, 'ITALIC'))
      },
    },
    {
      icon: (
        <UnderlineIcon
          size={'1rem'}
          className={'stroke-secondary-foreground'}
        />
      ),
      action: () => {
        setEditorState(RichUtils.toggleInlineStyle(editorState, 'UNDERLINE'))
      },
    },
    'divider',
    {
      items: [
        {
          text: 'Text',
          value: 'unstyled',
        },
        {
          text: 'Heading',
          value: 'header-one',
        },
        {
          text: 'Subheading',
          value: 'header-two',
        },
      ],
      onChange: (value) =>
        setEditorState(RichUtils.toggleBlockType(editorState, value)),
    },
    'divider',
    {
      icon: (
        <ListOrderedIcon
          size={'1rem'}
          className={'stroke-secondary-foreground'}
        />
      ),
      action: () => {
        setEditorState(
          RichUtils.toggleBlockType(editorState, 'ordered-list-item')
        )
      },
    },
    {
      icon: <List size={'1rem'} className={'stroke-secondary-foreground'} />,
      action: () => {
        setEditorState(
          RichUtils.toggleBlockType(editorState, 'unordered-list-item')
        )
      },
    },
  ]

  useEffect(() => {
    setEditorState(defaultEditorState ?? EditorState.createEmpty())
  }, [defaultEditorState])

  return (
    <div
      className={cn(
        'flex flex-col border-2 rounded-xl border-secondary',
        className
      )}
    >
      <Toolbar buttons={buttons} />
      <Editor editorState={editorState} onChange={handleChange} {...props} />
    </div>
  )
}
