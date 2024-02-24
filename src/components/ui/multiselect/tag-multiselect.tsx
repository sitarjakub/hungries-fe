import { MultiSelect } from '@/components/ui/multiselect/multiselect.tsx'
import { useEffect, useState } from 'react'
import { toast } from '@/components/ui/use-toast.ts'
import { useTranslation } from 'react-i18next'
import {
  MultiSelectItem,
  SpecificMultiSelectProps,
} from '@/components/ui/multiselect/multiselect.interface.ts'
import { TagsService } from '@/services/tags/tags.service.ts'

export const TagMultiselect = ({
  canAdd,
  onChange,
  defaultValue,
  ...props
}: SpecificMultiSelectProps) => {
  const { t } = useTranslation()
  const [tags, setTags] = useState<MultiSelectItem[]>(defaultValue ?? [])

  const createNewTag = (newTag: string) => {
    TagsService.createTag({
      name: newTag,
    })
      .then((res) => {
        setTags((prev) => [
          ...prev,
          {
            value: res._id,
            label: `#${res.name}`,
            selected: true,
            color: res.color,
          },
        ])
      })
      .catch((err) => {
        toast({
          variant: 'error',
          title: err.message ?? t('common.errors.server'),
        })
      })
  }

  const fetchTags = (newTag?: string, currentTags?: MultiSelectItem[]) => {
    const newTags = currentTags ?? tags

    TagsService.getTags(newTag, 5)
      .then((res) => {
        const newMultiselectItems = newTags.filter((i) => i.selected)
        res.forEach((tag) => {
          if (!newMultiselectItems.some((i) => i.value === tag._id)) {
            newMultiselectItems.push({
              value: tag._id,
              label: `#${tag.name}`,
              color: tag.color,
              selected: false,
            })
          }
        })
        setTags(newMultiselectItems)
      })
      .catch((err) => {
        toast({
          variant: 'error',
          title: err.message ?? t('common.errors.server'),
        })
      })
  }

  useEffect(() => {
    setTags(defaultValue ?? [])
    fetchTags(undefined, defaultValue)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [defaultValue])

  return (
    <MultiSelect
      items={tags}
      onSelectChange={(newTags) => {
        onChange !== undefined && onChange(newTags)
        setTags(newTags)
        fetchTags(undefined, newTags)
      }}
      onSearchChange={fetchTags}
      onAddItem={canAdd === true ? createNewTag : undefined}
      {...props}
    />
  )
}
