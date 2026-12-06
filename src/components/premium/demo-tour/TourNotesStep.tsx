import { OpponentStyleNoteSection } from '../../notes/NoteTagPicker'
import { ensureScoutingChipLibrary, rememberCustomTag } from '../../../lib/customNoteTags'
import {
  TOUR_NOTE_BODY,
  TOUR_NOTE_PLAYER,
  TOUR_NOTE_SUGGESTED_TAGS,
  TOUR_NOTE_TAGS,
  TOUR_STORY,
  type SavedTourNote,
} from '../../../lib/premiumDemoTour'
import { formatOpponentNoteModalTitle } from '../../../lib/opponentNotes'

type Props = {
  note: SavedTourNote
  onChange: (note: SavedTourNote) => void
  onSave: (note: SavedTourNote) => void
}

export function TourNotesStep({ note, onChange, onSave }: Props) {
  ensureScoutingChipLibrary(TOUR_NOTE_PLAYER)
  for (const tag of TOUR_NOTE_SUGGESTED_TAGS) {
    rememberCustomTag(TOUR_NOTE_PLAYER, 'opponentStyles', tag)
  }

  function commit(next: SavedTourNote) {
    const tags = next.tags.length > 0 ? next.tags : [...TOUR_NOTE_TAGS]
    const text = next.body.trim() || TOUR_NOTE_BODY
    return { body: text, tags }
  }

  function handleSave() {
    onSave(commit(note))
  }

  const title = formatOpponentNoteModalTitle(
    false,
    { kind: 'opponent', name: TOUR_STORY.noteTarget },
    TOUR_STORY.noteTarget,
  )

  return (
    <div className="card-frame flex flex-col overflow-hidden rounded-2xl bg-white ring-2 ring-brand-200">
      <div className="border-b border-ink-100 px-4 py-3 sm:px-5">
        <h2 className="text-base font-semibold text-ink-900">{title}</h2>
      </div>

      <div className="space-y-4 px-4 py-4 sm:px-5">
        <OpponentStyleNoteSection
          body={note.body}
          onBodyChange={(body) => onChange({ ...note, body })}
          selected={[]}
          onSelectedChange={() => {}}
          selectedCustom={note.tags}
          onSelectedCustomChange={(tags) => onChange({ ...note, tags })}
          playerName={TOUR_NOTE_PLAYER}
        />
      </div>

      <div className="flex shrink-0 justify-end gap-2 border-t border-ink-100 px-4 py-3 sm:px-5">
        <button
          type="button"
          className="rounded-lg border border-ink-100 px-3 py-1.5 text-sm text-ink-700 hover:bg-ink-50"
        >
          Cancel
        </button>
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
