import { useState } from 'react'
import { DisciplineChip } from '../../discipline/DisciplineChip'
import { OpponentStyleNoteSection } from '../../notes/NoteTagPicker'
import {
  TOUR_NOTE_BODY,
  TOUR_NOTE_EXTRA_TAG,
  TOUR_NOTE_TAGS,
  TOUR_STORY,
  type SavedTourNote,
} from '../../../lib/premiumDemoTour'

type Props = {
  onSave: (note: SavedTourNote) => void
}

export function TourNotesStep({ onSave }: Props) {
  const [body, setBody] = useState(TOUR_NOTE_BODY)
  const [selectedCustom, setSelectedCustom] = useState<string[]>([...TOUR_NOTE_TAGS])

  function handleSave() {
    const tags = selectedCustom.length > 0 ? selectedCustom : [...TOUR_NOTE_TAGS]
    const text = body.trim() || TOUR_NOTE_BODY
    onSave({ body: text, tags })
  }

  return (
    <div className="card-frame flex flex-col overflow-hidden bg-white">
      <div className="border-b border-ink-100 px-4 py-3">
        <p className="text-sm font-semibold text-ink-900">About {TOUR_STORY.noteTarget}</p>
        <p className="mt-0.5 text-xs text-ink-500">Men's Doubles · County Gold</p>
      </div>

      <div className="space-y-3 px-4 py-3">
        <div
          className="flex w-full gap-1 rounded-lg border border-ink-200 bg-ink-50 p-1"
          role="tablist"
          aria-label="Note target"
        >
          <span className="min-w-0 flex-1 rounded-md bg-white px-1.5 py-1.5 text-center text-xs font-medium leading-snug text-ink-900 shadow-sm">
            {TOUR_STORY.noteTarget}
          </span>
          <span className="min-w-0 flex-1 rounded-md px-1.5 py-1.5 text-center text-xs font-medium leading-snug text-ink-600">
            Partner's opponent
          </span>
          <span className="min-w-0 flex-1 rounded-md px-1.5 py-1.5 text-center text-xs font-medium leading-snug text-ink-600">
            The pair
          </span>
        </div>

        <OpponentStyleNoteSection
          body={body}
          onBodyChange={setBody}
          selected={[]}
          onSelectedChange={() => {}}
          selectedCustom={selectedCustom}
          onSelectedCustomChange={setSelectedCustom}
          playerName={null}
          showCreateTag={false}
        />

        {!selectedCustom.includes(TOUR_NOTE_EXTRA_TAG) && (
          <p className="text-xs text-ink-500">
            Extra tags are there if you want them. You do not need to add any.
          </p>
        )}

        <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5 text-xs text-ink-500">
          <span>Applies to:</span>
          <DisciplineChip code="MD" />
        </div>
      </div>

      <div className="flex shrink-0 justify-end gap-2 border-t border-ink-100 px-4 py-2.5">
        <button
          type="button"
          onClick={handleSave}
          className="rounded-lg bg-brand-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-brand-700"
        >
          Save
        </button>
      </div>
    </div>
  )
}
