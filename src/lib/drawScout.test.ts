import { describe, expect, it } from 'vitest'
import {
  countDrawOpponentsWithNotes,
  formatMatchupIntelTeaser,
  filterLaterOpponentsByDiscipline,
  formatLaterOpponentProbability,
  formatCrossDisciplineBusyBanner,
  formatOpponentPathStatusLine,
  formatResultsLastUpdatedLine,
  getDefaultCompetitionSlug,
  getDefaultPlayerName,
  getDisciplinePairIdentityLabel,
  getDisciplinePairIdentityPlayers,
  drawCompanionDisciplineSectionId,
  resolveDrawCompanionBusyJump,
  getEventWeekendLastDay,
  getExactDrawPairNotes,
  getIndividualDrawScoutNotes,
  getLaterOpponentIntelCounts,
  getMatchupIntelCounts,
  groupMatchupsByRound,
  groupLaterOpponentsByRound,
  formatDrawRoundSectionHeading,
  deepestCertainRoundLabel,
  formatLaterRoundsAfterLine,
  formatLiveFeedRoundPhrase,
  getDisciplineProgressStatus,
  getDrawRoundSectionRoles,
  isDrawScoutCompetitionActive,
  shouldShowYouMayAlsoMeet,
  splitPlayedAndNextMatchups,
  isDrawScoutCompetitionExpired,
  laterOpponentDisplayName,
  shouldAutoShowDrawScoutCard,
  sortLaterOpponents,
  sortLaterOpponentsWithinRound,
} from './drawScout'
import { drawScoutDemoMatches } from './drawScoutDemoMatches'
import { mergeDrawScoutDisplayNotes } from './drawScoutDemoNotes'
import {
  drawScoutPreviewCompetitions,
  getPrototypeDrawWeekend,
} from './drawScoutPreviewData'
import type { OpponentNote } from './opponentNotes'

const cambs = drawScoutPreviewCompetitions[0]!
const simon = cambs.entrants[0]!

function noteFor(opponentName: string): OpponentNote {
  return {
    id: `note-${opponentName}`,
    body: 'Scouting text',
    target: { kind: 'opponent', name: opponentName },
    context: {
      matchKey: `direct\\0${opponentName}`,
      competitionName: 'Test',
      date: '2026-01-01',
      discipline: 'XD',
      disciplineLabel: 'Mixed doubles',
      partnerName: null,
      opponentNames: [opponentName],
      opponentsDisplay: opponentName,
      roundLabel: null,
      outcome: 'win',
      scoreSummary: '21-15',
    },
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
  }
}

describe('drawScoutDemoNotes', () => {
  it('fills demo notes when the user has none saved', () => {
    const merged = mergeDrawScoutDisplayNotes([])
    expect(merged.some((note) => note.id.startsWith('draw-scout-demo:'))).toBe(true)
    expect(
      merged.some(
        (note) =>
          note.target.kind === 'opponent' &&
          note.target.name === 'Murray Wright',
      ),
    ).toBe(true)
  })

  it('keeps user notes instead of demo for the same opponent', () => {
    const userNote: OpponentNote = {
      id: 'user-murray',
      body: 'My own note',
      target: { kind: 'opponent', name: 'Murray Wright' },
      context: {
        matchKey: 'user',
        competitionName: 'Test',
        date: '2026-01-01',
        discipline: 'XD',
        disciplineLabel: 'Mixed doubles',
        partnerName: null,
        opponentNames: ['Murray Wright'],
        opponentsDisplay: 'Murray Wright',
        roundLabel: null,
        outcome: 'win',
        scoreSummary: '21-15',
      },
      createdAt: '2026-01-01T00:00:00.000Z',
      updatedAt: '2026-01-01T00:00:00.000Z',
    }
    const merged = mergeDrawScoutDisplayNotes([userNote])
    const murrayNotes = merged.filter(
      (note) =>
        note.target.kind === 'opponent' && note.target.name === 'Murray Wright',
    )
    expect(murrayNotes).toHaveLength(1)
    expect(murrayNotes[0]!.id).toBe('user-murray')
  })
})

describe('drawScout', () => {
  it('keeps prototype draws on the current/next weekend', () => {
    expect(getPrototypeDrawWeekend(new Date('2026-07-23T12:00:00'))).toEqual({
      startDate: '2026-07-25',
      endDate: '2026-07-26',
    })
    expect(getPrototypeDrawWeekend(new Date('2026-07-25T09:00:00'))).toEqual({
      startDate: '2026-07-25',
      endDate: '2026-07-26',
    })
    expect(getPrototypeDrawWeekend(new Date('2026-07-26T18:00:00'))).toEqual({
      startDate: '2026-07-25',
      endDate: '2026-07-26',
    })
    expect(isDrawScoutCompetitionActive(cambs)).toBe(true)
  })

  it('uses the last weekend day within the event span', () => {
    expect(getEventWeekendLastDay('2026-07-11', '2026-07-12')).toBe('2026-07-12')
    expect(getEventWeekendLastDay('2026-07-11', '2026-07-11')).toBe('2026-07-11')
    expect(getEventWeekendLastDay('2026-07-11', '2026-07-13')).toBe('2026-07-12')
  })

  it('expires after competition and weekend are both over', () => {
    const fixture = { startDate: '2026-07-11', endDate: '2026-07-12' }
    const during = new Date('2026-07-11T12:00:00')
    const sundayNight = new Date('2026-07-12T20:00:00')
    const monday = new Date('2026-07-13T09:00:00')

    expect(isDrawScoutCompetitionExpired(fixture, during)).toBe(false)
    expect(isDrawScoutCompetitionExpired(fixture, sundayNight)).toBe(false)
    expect(isDrawScoutCompetitionExpired(fixture, monday)).toBe(true)
    expect(isDrawScoutCompetitionActive({ ...cambs, ...fixture, isPrototype: false }, during)).toBe(true)
    expect(isDrawScoutCompetitionActive({ ...cambs, ...fixture, isPrototype: false }, monday)).toBe(false)
  })

  it('keeps prototype preview competitions visible after the fixture weekend', () => {
    const mondayAfter = new Date('2026-07-20T09:00:00')
    expect(isDrawScoutCompetitionActive(cambs, mondayAfter)).toBe(true)
    expect(
      shouldAutoShowDrawScoutCard(drawScoutPreviewCompetitions, {
        youName: 'Simon Parker',
        now: mondayAfter,
      }),
    ).toBe(true)
  })

  it('defaults to the user competition when available', () => {
    const slug = getDefaultCompetitionSlug(drawScoutPreviewCompetitions, {
      youName: 'Simon Parker',
      now: new Date('2026-07-17'),
    })
    expect(slug).toBe(cambs.slug)
  })

  it('prefers deep-linked competition when active', () => {
    const slug = getDefaultCompetitionSlug(drawScoutPreviewCompetitions, {
      deepLinkSlug: 'essex-senior-bronze-july-2026',
      now: new Date('2026-07-17'),
    })
    expect(slug).toBe('essex-senior-bronze-july-2026')
  })

  it('defaults player to you when entered', () => {
    expect(getDefaultPlayerName(cambs, 'Simon Parker')).toBe('Simon Parker')
    expect(getDefaultPlayerName(cambs, 'Someone Else')).toBe('Simon Parker')
  })

  it('counts distinct opponents with personal notes', () => {
    const notes = [
      noteFor('Murray Wright'),
      noteFor('Dan Martyres'),
      noteFor('Alisha Johnson'),
      noteFor('Ben Carter'),
    ]
    expect(countDrawOpponentsWithNotes(cambs, simon, notes)).toBe(4)
  })

  it('auto-shows when user, favourite, or deep link qualifies', () => {
    const now = new Date('2026-07-17')
    expect(
      shouldAutoShowDrawScoutCard(drawScoutPreviewCompetitions, {
        youName: 'Simon Parker',
        now,
      }),
    ).toBe(true)
    expect(
      shouldAutoShowDrawScoutCard(drawScoutPreviewCompetitions, {
        youName: 'Not Entered',
        now,
      }),
    ).toBe(true)
    expect(
      shouldAutoShowDrawScoutCard(drawScoutPreviewCompetitions, {
        deepLinkSlug: cambs.slug,
        now,
      }),
    ).toBe(true)
  })

  it('groups matchups by round while preserving order', () => {
    const grouped = groupMatchupsByRound([
      { id: 'a', roundLabel: 'Group A', yourSide: [], opponentSide: [] },
      { id: 'b', roundLabel: 'Group A', yourSide: [], opponentSide: [] },
      { id: 'c', roundLabel: 'QF', yourSide: [], opponentSide: [] },
    ])
    expect(grouped).toEqual([
      { roundLabel: 'Group A', matchups: expect.arrayContaining([expect.objectContaining({ id: 'a' }), expect.objectContaining({ id: 'b' })]) },
      { roundLabel: 'QF', matchups: [expect.objectContaining({ id: 'c' })] },
    ])
    expect(grouped[0]!.matchups).toHaveLength(2)
  })

  it('formats later opponent probability as a whole-number percent', () => {
    expect(formatLaterOpponentProbability(0.53)).toBe('53%')
    expect(formatLaterOpponentProbability(0.385)).toBe('39%')
  })

  it('filters later opponents by discipline', () => {
    const opponents = cambs.laterOpponentsByEntrant['Simon Parker']!
    const xd = filterLaterOpponentsByDiscipline(opponents, 'XD')
    expect(xd.every((item) => item.disciplineCode === 'XD')).toBe(true)
    expect(xd.length).toBeGreaterThan(0)
  })

  it('sorts later opponents by round earliest first, then probability within round', () => {
    const opponents = cambs.laterOpponentsByEntrant['Simon Parker']!
    const sorted = sortLaterOpponents(opponents)
    expect(sorted[0]!.roundLabel).toBe('Quarter-finals')
    expect(sorted[0]!.probability).toBeGreaterThanOrEqual(sorted[1]!.probability)
  })

  it('sorts later opponents within a round by probability descending', () => {
    const qf = cambs.laterOpponentsByEntrant['Simon Parker']!.filter(
      (item) => item.disciplineCode === 'OS' && item.roundLabel === 'Quarter-finals',
    )
    const sorted = sortLaterOpponentsWithinRound(qf)
    expect(sorted.map((item) => item.probability)).toEqual([0.45, 0.35, 0.2])
    expect(laterOpponentDisplayName(sorted[0]!)).toContain('Harry Quinn')
  })

  it('covers notes-only, games-only, both, and neither intel across later rounds', () => {
    const notes = mergeDrawScoutDisplayNotes([])
    const later = cambs.laterOpponentsByEntrant['Simon Parker']!.filter(
      (item) => item.disciplineCode === 'XD',
    )

    const states = later.map((opponent) => {
      const counts = getLaterOpponentIntelCounts(
        opponent,
        notes,
        drawScoutDemoMatches,
        'Simon Parker',
      )
      return {
        name: laterOpponentDisplayName(opponent),
        round: opponent.roundLabel,
        hasNotes: counts.noteCount > 0,
        hasGames: counts.gamesPlayed > 0,
      }
    })

    expect(states.some((s) => s.hasNotes && !s.hasGames)).toBe(true)
    expect(states.some((s) => !s.hasNotes && s.hasGames)).toBe(true)
    expect(states.some((s) => s.hasNotes && s.hasGames)).toBe(true)
    expect(states.some((s) => !s.hasNotes && !s.hasGames)).toBe(true)
    expect(states.some((s) => s.round === 'Semi-finals' && !s.hasNotes && !s.hasGames)).toBe(
      true,
    )
    expect(states.some((s) => s.round === 'Semi-finals' && s.hasNotes && !s.hasGames)).toBe(true)
  })

  it('groups later opponents by round after sorting by probability within round', () => {
    const opponents = cambs.laterOpponentsByEntrant['Simon Parker']!.filter(
      (item) => item.disciplineCode === 'OD',
    )
    const grouped = groupLaterOpponentsByRound(opponents)
    expect(grouped.map((group) => group.roundLabel)).toEqual(['Semi-finals', 'Final'])
    expect(grouped[0]!.opponents.map((item) => item.probability)).toEqual([0.55, 0.45])
    expect(grouped[1]!.opponents.map((item) => item.probability)).toEqual([0.52, 0.48])
  })

  it('includes a final whenever a discipline has a semi-final', () => {
    for (const opponents of Object.values(cambs.laterOpponentsByEntrant)) {
      const roundsByDiscipline = new Map<string, Set<string>>()
      for (const opponent of opponents) {
        const rounds = roundsByDiscipline.get(opponent.disciplineCode) ?? new Set<string>()
        rounds.add(opponent.roundLabel)
        roundsByDiscipline.set(opponent.disciplineCode, rounds)
      }
      for (const [disciplineCode, rounds] of roundsByDiscipline) {
        if (rounds.has('Semi-finals')) {
          expect(rounds.has('Final'), disciplineCode).toBe(true)
        }
      }
    }
  })

  it('lists the final after the semi-finals even when the final is more likely', () => {
    const grouped = groupLaterOpponentsByRound([
      {
        opponentSide: [{ name: 'James Chen', url: '' }],
        disciplineCode: 'OS',
        roundLabel: 'Final',
        probability: 0.9,
      },
      {
        opponentSide: [{ name: 'Felix Grant', url: '' }],
        disciplineCode: 'OS',
        roundLabel: 'Semi-finals',
        probability: 0.1,
      },
    ])
    expect(grouped.map((group) => group.roundLabel)).toEqual(['Semi-finals', 'Final'])
  })

  it('aggregates intel counts across a later opponent pair', () => {
    const danAlisha = cambs.laterOpponentsByEntrant['Simon Parker']!.find(
      (item) =>
        item.roundLabel === 'Semi-finals' &&
        item.opponentSide.some((player) => player.name === 'Dan Martyres'),
    )!
    const counts = getLaterOpponentIntelCounts(
      danAlisha,
      mergeDrawScoutDisplayNotes([]),
      drawScoutDemoMatches,
      'Simon Parker',
    )
    expect(counts.noteCount).toBeGreaterThan(0)
    expect(counts.gamesPlayed).toBeGreaterThan(0)
  })

  it('sorts later opponents by round earliest first', () => {
    const sorted = sortLaterOpponents([
      {
        opponentSide: [{ name: 'Tom', url: '' }],
        disciplineCode: 'XD',
        roundLabel: 'Semi-finals',
        probability: 0.5,
      },
      {
        opponentSide: [{ name: 'Ben', url: '' }],
        disciplineCode: 'OD',
        roundLabel: 'Quarter-finals',
        probability: 0.5,
      },
    ])
    expect(laterOpponentDisplayName(sorted[0]!)).toBe('Ben')
  })

  it('groups later opponents by round after sorting', () => {
    const grouped = groupLaterOpponentsByRound([
      {
        opponentSide: [{ name: 'Tom', url: '' }],
        disciplineCode: 'XD',
        roundLabel: 'Semi-finals',
        probability: 0.6,
      },
      {
        opponentSide: [{ name: 'Ben', url: '' }],
        disciplineCode: 'OD',
        roundLabel: 'Quarter-finals',
        probability: 0.7,
      },
      {
        opponentSide: [{ name: 'Dan', url: '' }],
        disciplineCode: 'XD',
        roundLabel: 'Quarter-finals',
        probability: 0.3,
      },
    ])
    expect(grouped.map((group) => group.roundLabel)).toEqual(['Quarter-finals', 'Semi-finals'])
    expect(grouped[0]!.opponents.map((item) => laterOpponentDisplayName(item))).toEqual([
      'Ben',
      'Dan',
    ])
  })

  it('formats matchup intel teasers for notes, history, or both', () => {
    expect(formatMatchupIntelTeaser(0, 0)).toBeNull()
    expect(formatMatchupIntelTeaser(1, 0)).toEqual({
      hasNotes: true,
      notesCta: 'View notes',
      gamesLabel: null,
    })
    expect(formatMatchupIntelTeaser(2, 0)).toEqual({
      hasNotes: true,
      notesCta: 'View notes',
      gamesLabel: null,
    })
    expect(formatMatchupIntelTeaser(0, 1)).toEqual({
      hasNotes: false,
      notesCta: null,
      gamesLabel: 'Played you: 1',
    })
    expect(formatMatchupIntelTeaser(0, 3)).toEqual({
      hasNotes: false,
      notesCta: null,
      gamesLabel: 'Played you: 3',
    })
    expect(formatMatchupIntelTeaser(2, 3)).toEqual({
      hasNotes: true,
      notesCta: 'View notes',
      gamesLabel: 'Played you: 3',
    })
    expect(formatMatchupIntelTeaser(0, 1, { viewingOwnDraw: false })).toEqual({
      hasNotes: false,
      notesCta: null,
      gamesLabel: 'Played you: 1',
    })
    expect(formatMatchupIntelTeaser(2, 3, { viewingOwnDraw: false })).toEqual({
      hasNotes: true,
      notesCta: 'View notes',
      gamesLabel: 'Played you: 3',
    })
  })

  it('marks the first unfinished round as up-next and labels headings clearly', () => {
    const yourSide = [{ name: 'You', url: '' }]
    const opponentSide = [{ name: 'Them', url: '' }]
    const roles = getDrawRoundSectionRoles([
      {
        roundLabel: 'Group G',
        matchups: [
          {
            id: 'g1',
            roundLabel: 'Group G',
            yourSide,
            opponentSide,
            result: { outcome: 'win', scoreSummary: '21-10' },
          },
        ],
      },
      {
        roundLabel: 'Quarter-finals',
        matchups: [
          {
            id: 'qf1',
            roundLabel: 'Quarter-finals',
            yourSide,
            opponentSide: [],
            opponentPending: true,
            probableOpponents: [],
          },
        ],
      },
    ])

    expect(roles.get('Group G')).toBe('played')
    expect(roles.get('Quarter-finals')).toBe('up-next')
    expect(formatDrawRoundSectionHeading('Group G', 'played')).toEqual({
      title: 'Played · Group stages',
      subtitle: null,
    })
    expect(formatDrawRoundSectionHeading('Group A', 'up-next')).toEqual({
      title: 'Next · Group stages',
      subtitle: null,
    })
    expect(formatDrawRoundSectionHeading('Quarter-finals', 'up-next')).toEqual({
      title: 'Next · Quarter-finals',
      subtitle: null,
    })
    expect(formatDrawRoundSectionHeading('Semi-finals', 'up-next')).toEqual({
      title: 'Next · Semi-finals',
      subtitle: null,
    })
  })

  it('splits mixed group matchups into played then next, keeping fixture order', () => {
    const os = simon.disciplineGroups.find((group) => group.disciplineCode === 'OS')!
    const { played, next } = splitPlayedAndNextMatchups(os.matchups)
    expect(played.map((matchup) => matchup.id)).toEqual(['os3'])
    expect(next.map((matchup) => matchup.id)).toEqual(['os1', 'os2', 'os4'])
  })

  it('formats live-feed round phrases for companion chips', () => {
    expect(formatLiveFeedRoundPhrase('Group B')).toBe('group stages')
    expect(formatLiveFeedRoundPhrase('Quarter-finals')).toBe('quarter final')
    expect(formatLiveFeedRoundPhrase('Semi-finals')).toBe('semi final')
    expect(formatLiveFeedRoundPhrase('Final')).toBe('final')
    expect(formatLiveFeedRoundPhrase('Round of 16')).toBe('round of 16')
    expect(formatLaterRoundsAfterLine('Group B')).toBe('After the group stages')
    expect(formatLaterRoundsAfterLine('Quarter-finals')).toBe('After the quarter-finals')
    expect(formatLaterRoundsAfterLine('Semi-finals')).toBe('After the semi-finals')
    expect(
      deepestCertainRoundLabel([
        {
          roundLabel: 'Group G',
          result: { outcome: 'win', scoreSummary: '21-19, 21-15' },
          opponentSide: [{ name: 'A', url: '' }],
        },
        { roundLabel: 'Quarter-finals', opponentPending: true, opponentSide: [] },
      ]),
    ).toBe('Group G')
    expect(
      deepestCertainRoundLabel([
        {
          roundLabel: 'Group A',
          result: { outcome: 'win', scoreSummary: '21-19, 21-15' },
          opponentSide: [{ name: 'A', url: '' }],
        },
        {
          roundLabel: 'Quarter-finals',
          opponentSide: [{ name: 'B', url: '' }],
        },
      ]),
    ).toBe('Quarter-finals')
  })

  it('derives discipline progress: still in groups, knockout next, lost, champion', () => {
    const os = simon.disciplineGroups.find((group) => group.disciplineCode === 'OS')!
    const od = simon.disciplineGroups.find((group) => group.disciplineCode === 'OD')!
    const later = cambs.laterOpponentsByEntrant['Simon Parker'] ?? []

    expect(getDisciplineProgressStatus(os, later)).toEqual({
      kind: 'group-stages',
      label: 'Group stages',
      tone: 'next',
    })
    expect(getDisciplineProgressStatus(od, later)).toEqual({
      kind: 'knockout-next',
      label: 'Quarter final next',
      tone: 'next',
    })
    expect(shouldShowYouMayAlsoMeet(getDisciplineProgressStatus(os, later))).toBe(true)

    const lostGroup = {
      disciplineCode: 'OS',
      disciplineLabel: 'Open Singles',
      matchups: [
        {
          id: 'l1',
          roundLabel: 'Group A',
          yourSide: [{ name: 'You', url: '' }],
          opponentSide: [{ name: 'A', url: '' }],
          result: { outcome: 'win' as const, scoreSummary: '21-10' },
        },
        {
          id: 'l2',
          roundLabel: 'Group A',
          yourSide: [{ name: 'You', url: '' }],
          opponentSide: [{ name: 'B', url: '' }],
          result: { outcome: 'loss' as const, scoreSummary: '15-21' },
        },
      ],
    }
    expect(getDisciplineProgressStatus(lostGroup, [
      {
        opponentSide: [{ name: 'Later', url: '' }],
        disciplineCode: 'OS',
        roundLabel: 'Quarter-finals',
        probability: 0.5,
      },
    ])).toEqual({
      kind: 'lost-in-groups',
      label: 'Lost in group stages',
      tone: 'lost',
    })
    expect(shouldShowYouMayAlsoMeet(getDisciplineProgressStatus(lostGroup))).toBe(false)

    const championGroup = {
      disciplineCode: 'OS',
      disciplineLabel: 'Open Singles',
      matchups: [
        {
          id: 'c1',
          roundLabel: 'Group A',
          yourSide: [{ name: 'You', url: '' }],
          opponentSide: [{ name: 'A', url: '' }],
          result: { outcome: 'win' as const, scoreSummary: '21-10' },
        },
        {
          id: 'c2',
          roundLabel: 'Group A',
          yourSide: [{ name: 'You', url: '' }],
          opponentSide: [{ name: 'B', url: '' }],
          result: { outcome: 'win' as const, scoreSummary: '21-12' },
        },
      ],
    }
    expect(getDisciplineProgressStatus(championGroup)).toEqual({
      kind: 'champion',
      label: 'Champion',
      tone: 'champion',
    })
    expect(shouldShowYouMayAlsoMeet(getDisciplineProgressStatus(championGroup))).toBe(false)

    const lostQf = {
      disciplineCode: 'OS',
      disciplineLabel: 'Open Singles',
      matchups: [
        {
          id: 'q1',
          roundLabel: 'Quarter-finals',
          yourSide: [{ name: 'You', url: '' }],
          opponentSide: [{ name: 'A', url: '' }],
          result: { outcome: 'loss' as const, scoreSummary: '19-21' },
        },
      ],
    }
    expect(getDisciplineProgressStatus(lostQf)).toEqual({
      kind: 'lost-in-round',
      label: 'Lost in quarter final',
      tone: 'lost',
    })

    const wonFinal = {
      disciplineCode: 'OS',
      disciplineLabel: 'Open Singles',
      matchups: [
        {
          id: 'f1',
          roundLabel: 'Final',
          yourSide: [{ name: 'You', url: '' }],
          opponentSide: [{ name: 'A', url: '' }],
          result: { outcome: 'win' as const, scoreSummary: '21-15' },
        },
      ],
    }
    expect(getDisciplineProgressStatus(wonFinal)).toEqual({
      kind: 'champion',
      label: 'Champion',
      tone: 'champion',
    })
  })

  it('formats singles/doubles/mixed identity with ratings under the discipline title', () => {
    const od = simon.disciplineGroups.find((group) => group.disciplineCode === 'OD')!
    const xd = simon.disciplineGroups.find((group) => group.disciplineCode === 'XD')!
    const os = simon.disciplineGroups.find((group) => group.disciplineCode === 'OS')!

    expect(getDisciplinePairIdentityLabel(os, 'Simon Parker')).toBe('Simon Parker (572)')
    expect(getDisciplinePairIdentityLabel(od, 'Simon Parker')).toBe(
      'Simon Parker (572) & Martin Crossley (555)',
    )
    expect(getDisciplinePairIdentityLabel(xd, 'Simon Parker')).toBe(
      'Simon Parker (572) & Sara Moore (568)',
    )

    const xdPlayers = getDisciplinePairIdentityPlayers(xd, 'Simon Parker')
    expect(xdPlayers?.map((player) => player.name)).toEqual(['Simon Parker', 'Sara Moore'])
    expect(xdPlayers?.[1]?.url).toContain('Sara%20Moore')
  })

  it('jumps the busy strip to companion when the player is in this draw', () => {
    expect(
      resolveDrawCompanionBusyJump('Callum Reed', 'OD', cambs, 'https://badminfo.com/player?name=Callum'),
    ).toEqual({
      kind: 'companion',
      playerName: 'Callum Reed',
      disciplineCode: 'OD',
    })
    expect(drawCompanionDisciplineSectionId('OD')).toBe('draw-companion-discipline-OD')
  })

  it('falls back to a profile URL when the busy player is not an entrant', () => {
    expect(
      resolveDrawCompanionBusyJump('Nobody Here', 'OD', cambs, 'https://badminfo.com/player?name=Nobody'),
    ).toEqual({
      kind: 'profile',
      url: 'https://badminfo.com/player?name=Nobody',
    })
    expect(resolveDrawCompanionBusyJump('Nobody Here', 'OD', cambs)).toEqual({ kind: 'none' })
  })

  it('counts notes and unique previous meetings across a matchup', () => {
    // Dan & Alisha: notes + games (both). Murray is notes-only in the prototype fixtures.
    const xd = simon.disciplineGroups.find((group) => group.disciplineCode === 'XD')!
    const matchup = xd.matchups.find((item) => item.id === 'd2')!
    const counts = getMatchupIntelCounts(
      matchup,
      mergeDrawScoutDisplayNotes([]),
      drawScoutDemoMatches,
      'Simon Parker',
    )
    expect(counts.noteCount).toBeGreaterThan(0)
    expect(counts.gamesPlayed).toBeGreaterThan(0)
  })

  it('covers notes-only, games-only, both, and neither matchup fixtures', () => {
    const notes = mergeDrawScoutDisplayNotes([])
    const os = simon.disciplineGroups.find((group) => group.disciplineCode === 'OS')!
    const xd = simon.disciplineGroups.find((group) => group.disciplineCode === 'XD')!
    const od = simon.disciplineGroups.find((group) => group.disciplineCode === 'OD')!
    const murray = getMatchupIntelCounts(
      xd.matchups.find((item) => item.id === 'd1')!,
      notes,
      drawScoutDemoMatches,
      'Simon Parker',
    )
    const danAlisha = getMatchupIntelCounts(
      xd.matchups.find((item) => item.id === 'd2')!,
      notes,
      drawScoutDemoMatches,
      'Simon Parker',
    )
    const gilHoolyMayfield = getMatchupIntelCounts(
      od.matchups.find((item) => item.id === 'd3')!,
      notes,
      drawScoutDemoMatches,
      'Simon Parker',
    )
    const neither = getMatchupIntelCounts(
      od.matchups.find((item) => item.id === 'd4')!,
      notes,
      drawScoutDemoMatches,
      'Simon Parker',
    )
    const callum = getMatchupIntelCounts(
      os.matchups.find((item) => item.id === 'os2')!,
      notes,
      drawScoutDemoMatches,
      'Simon Parker',
    )
    const owen = getMatchupIntelCounts(
      os.matchups.find((item) => item.id === 'os3')!,
      notes,
      drawScoutDemoMatches,
      'Simon Parker',
    )
    const lewis = getMatchupIntelCounts(
      os.matchups.find((item) => item.id === 'os4')!,
      notes,
      drawScoutDemoMatches,
      'Simon Parker',
    )

    expect(murray).toEqual({ noteCount: expect.any(Number), gamesPlayed: 0 })
    expect(murray.noteCount).toBeGreaterThan(0)
    expect(danAlisha.noteCount).toBeGreaterThan(0)
    expect(danAlisha.gamesPlayed).toBeGreaterThan(0)
    expect(gilHoolyMayfield.noteCount).toBeGreaterThan(0)
    expect(gilHoolyMayfield.gamesPlayed).toBeGreaterThan(0)
    expect(neither).toEqual({ noteCount: 0, gamesPlayed: 0 })
    expect(callum.noteCount).toBe(0)
    expect(callum.gamesPlayed).toBeGreaterThan(0)
    expect(owen).toEqual({ noteCount: 0, gamesPlayed: 0 })
    expect(lewis).toEqual({ noteCount: 0, gamesPlayed: 0 })
  })

  it('includes progressive draw states: mixed singles group, probable OD QF, definite XD QF', () => {
    const os = simon.disciplineGroups.find((group) => group.disciplineCode === 'OS')!
    const od = simon.disciplineGroups.find((group) => group.disciplineCode === 'OD')!
    const xd = simon.disciplineGroups.find((group) => group.disciplineCode === 'XD')!

    expect(os.matchups.filter((matchup) => matchup.result != null)).toHaveLength(1)
    expect(os.matchups.filter((matchup) => matchup.result == null)).toHaveLength(3)
    expect(os.matchups.find((matchup) => matchup.id === 'os3')?.result).toEqual({
      outcome: 'win',
      scoreSummary: '21-15, 21-12',
    })
    expect(os.matchups.every((matchup) => matchup.opponentPending !== true)).toBe(true)

    expect(od.matchups.filter((matchup) => matchup.result != null)).toHaveLength(2)
    const odQf = od.matchups.find((matchup) => matchup.id === 'od-qf')!
    expect(odQf.opponentPending).toBe(true)
    expect(odQf.probableOpponents?.length).toBeGreaterThan(2)
    expect(odQf.gamesUntilOpponentDecided).toBe(2)

    expect(xd.matchups.filter((matchup) => matchup.result != null)).toHaveLength(2)
    const xdQf = xd.matchups.find((matchup) => matchup.id === 'xd-qf')!
    expect(xdQf.result).toBeUndefined()
    expect(xdQf.opponentPending).not.toBe(true)
    expect(xdQf.opponentSide.map((player) => player.name)).toEqual([
      'Tom Fielding',
      'Lucy Grant',
    ])

    expect(cambs.busyPlayersByName?.['Lucy Grant']).toBeUndefined()
    expect(cambs.busyPlayersByName?.['Callum Reed']).toEqual({
      disciplineCode: 'OD',
      nextRoundShort: 'QF',
    })
    expect(cambs.busyPlayersByName?.['Lewis Hart']).toEqual({
      disciplineCode: 'XD',
      nextRoundShort: 'Group',
      visualWeight: 'quiet',
    })
    expect(cambs.entrants.some((entrant) => entrant.name === 'Callum Reed')).toBe(true)
    const callum = cambs.entrants.find((entrant) => entrant.name === 'Callum Reed')!
    expect(callum.disciplineGroups.map((group) => group.disciplineCode)).toEqual(['OS', 'OD'])
    expect(cambs.updateCadence).toBe('frequent')

    const odPaths = odQf.probableOpponents ?? []
    expect(odPaths[0]?.pathStatus).toEqual({
      nextRoundShort: 'Group',
      groupGamesRemaining: 1,
    })
    expect(odPaths[3]?.pathStatus).toEqual({ nextRoundShort: 'QF' })

    const laterXdQf = (cambs.laterOpponentsByEntrant['Simon Parker'] ?? []).filter(
      (item) => item.disciplineCode === 'XD' && item.roundLabel === 'Quarter-finals',
    )
    const laterOdQf = (cambs.laterOpponentsByEntrant['Simon Parker'] ?? []).filter(
      (item) => item.disciplineCode === 'OD' && item.roundLabel === 'Quarter-finals',
    )
    expect(laterXdQf).toHaveLength(0)
    expect(laterOdQf).toHaveLength(0)
  })

  it('formats freshness, path-until-decided, and busy banner copy', () => {
    const now = new Date('2026-07-27T15:00:00.000Z')
    expect(
      formatResultsLastUpdatedLine(
        {
          resultsLastUpdatedAt: new Date(now.getTime() - 14 * 60_000).toISOString(),
          updateCadence: 'frequent',
        },
        now,
      ),
    ).toBe('Results last updated 14 min ago')
    expect(
      formatResultsLastUpdatedLine(
        {
          resultsLastUpdatedAt: new Date(now.getTime() - 2 * 60 * 60_000).toISOString(),
          updateCadence: 'sporadic',
        },
        now,
      ),
    ).toBe('Results last updated 2 hr ago · scores may lag')

    const fresh = formatCrossDisciplineBusyBanner(
      'Lucy Grant',
      {
        disciplineCode: 'OS',
        nextRoundShort: 'QF',
      },
      {
        resultsLastUpdatedAt: new Date(now.getTime() - 14 * 60_000).toISOString(),
        now,
      },
    )
    expect(fresh.lead).toBe('Lucy Grant still playing OS')
    expect(fresh.support).toBe('As of 14 min ago · QF next')

    const stale = formatCrossDisciplineBusyBanner(
      'Lucy Grant',
      {
        disciplineCode: 'OS',
        nextRoundShort: 'QF',
      },
      {
        resultsLastUpdatedAt: new Date(now.getTime() - 3 * 60 * 60_000).toISOString(),
        now,
      },
    )
    expect(stale.lead).toBe('As of 3 hr ago: Lucy Grant still in OS')
    expect(stale.support).toBe('QF next')

    const quiet = formatCrossDisciplineBusyBanner(
      'Lewis Hart',
      {
        disciplineCode: 'XD',
        nextRoundShort: 'Group',
        visualWeight: 'quiet',
      },
      {
        resultsLastUpdatedAt: new Date(now.getTime() - 14 * 60_000).toISOString(),
        now,
      },
    )
    expect(quiet.lead).toBe('Lewis Hart still playing XD')
    expect(quiet.support).toBe('As of 14 min ago · Group next')

    expect(
      formatOpponentPathStatusLine(
        {
          nextRoundShort: 'Group',
          groupGamesRemaining: 1,
        },
        {
          resultsLastUpdatedAt: new Date(now.getTime() - 14 * 60_000).toISOString(),
          now,
        },
      ),
    ).toBe('1 group game remaining · 14 min ago')
    expect(
      formatOpponentPathStatusLine(
        {
          nextRoundShort: 'Group',
          groupGamesRemaining: 2,
        },
        {
          resultsLastUpdatedAt: new Date(now.getTime() - 14 * 60_000).toISOString(),
          now,
        },
      ),
    ).toBe('2 group games remaining · 14 min ago')
    expect(
      formatOpponentPathStatusLine(
        { nextRoundShort: 'QF' },
        {
          resultsLastUpdatedAt: new Date(now.getTime() - 14 * 60_000).toISOString(),
          now,
        },
      ),
    ).toBe('QF next · 14 min ago')
  })

  it('puts exact draw-pair notes ahead of individual notes for Dan & Alisha', () => {
    const notes = mergeDrawScoutDisplayNotes([])
    const pairNotes = getExactDrawPairNotes(notes, 'Dan Martyres', 'Alisha Johnson')
    expect(pairNotes.some((note) => note.id === 'draw-scout-demo:dan-alisha-pair')).toBe(true)

    const danSolo = getIndividualDrawScoutNotes(notes, 'Dan Martyres', 'Alisha Johnson')
    expect(danSolo.some((note) => note.id === 'draw-scout-demo:dan-alisha-pair')).toBe(false)
    expect(danSolo.some((note) => note.id === 'draw-scout-demo:dan')).toBe(true)

    const alishaSolo = getIndividualDrawScoutNotes(notes, 'Alisha Johnson', 'Dan Martyres')
    expect(alishaSolo.some((note) => note.id === 'draw-scout-demo:alisha')).toBe(true)
  })
})
