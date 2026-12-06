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
  note: SavedTourNote
  onChange: (note: SavedTourNote) => void
  onSave: (note: SavedTourNote) => void
}

export function TourNotesStep({ note, onChange, onSave }: Props) {
  function commit(next: SavedTourNote) {
    const tags = next.tags.length > 0 ? next.tags : [...TOUR_NOTE_TAGS]
    const text = next.body.trim() || TOUR_NOTE_BODY
    return { body: text, tags }
  }

  function handleSave() {
    onSave(commit(note))
  }

  return (
    <div className="card-frame flex flex-col overflow-hidden bg-white">
      <div className="border-b border-ink-100 px-4 py-3">
        <p className="text-sm font-semibold text-ink-900">About {TOUR_STORY.noteTarget}</p>
        <p className="mt-0.5 text-xs text-ink-500">Open Singles · Cambridgeshire Senior Bronze</p>
      </div>

      <div className="space-y-3 px-4 py-3">
        <OpponentStyleNoteSection
          body={note.body}
          onBodyChange={(body) => onChange({ ...note, body })}
          selected={[]}
          onSelectedChange={() => {}}
          selectedCustom={note.tags}
          onSelectedCustomChange={(tags) => onChange({ ...note, tags })}
          playerName={null}
          showCreateTag={false}
        />

        {!note.tags.includes(TOUR_NOTE_EXTRA_TAG) && (
          <p className="text-xs text-ink-500">
            Extra tags are there if you want them. You do not need to add any.
          </p>
        )}

        <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5 text-xs text-ink-500">
          <span>Applies to:</span>
          <DisciplineChip code="OS" />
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
