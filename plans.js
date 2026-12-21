// =====================================================================
// COACH PLANS — all weekly training plan data
// =====================================================================
// To add a new week: append a new entry to the `weeks` array below.
// The most recently-added week is shown by default when the page loads.
// =====================================================================

window.COACH_PLANS = {

  // Your own email(s) — used for the "Email a copy to myself" button on the check-in form.
  // Comma-separated list sends to all of them at once (standard mailto behaviour).
  // Change this when you move to a personal email post-Newton.
  userEmail: 'alexander.field@newtoneurope.com,alexander.field@newtonimpact.com',

  // The committed goal — shown in the sidebar with a live countdown.
  // Update raceWindow to the real date once a race is booked.
  goal: {
    label: 'Sub-37 10K',
    raceWindow: '2027-01-10',
    racePace: '3:42 /km'
  },

  weeks: [

    // ================================================================
    // WEEK 1 — Foundation (18–24 May 2026)
    // ================================================================
    {
      id: 'w01',
      number: 1,
      title: 'Foundation',
      dateRange: '18–24 May',
      year: 2026,
      todayId: null, // historical week — no "today" highlight
      archived: true,
      stats: {
        runKm: '~31 km',
        bikeKm: '~100 km',
        swimM: '~1800m',
        totalHours: '~6:30'
      },
      focusHtml: 'Foundation week of the block. First quality stimuli across all three disciplines. Restructured mid-week: football replaced Mon run quality, Saturday long run gained a threshold finish.',
      days: [
        {
          id: 'mon', day: 'Mon', date: '18 May',
          name: 'Football + Upper S&C', meta: '60 + 50 min',
          sessions: [
            {
              name: 'Football (5-a-side)', meta: '60 min',
              headline: 'Anaerobic stimulus from football — Monday quality',
              warmUp: '5–10 min jog + dynamic mobility + 3–4 sharp accelerations building to 80–90%.',
              mainSet: 'Play normally. Repeat sprints, change of direction, anaerobic work.',
              focus: 'Warm up properly — change of direction without warm-up is the top injury vector.',
              paces: ['Intermittent intensity', 'Anaerobic stimulus'],
              considerations: [
                'Rehydrate post-game',
                'Eat within 60 min (carbs + protein)',
                'Light walk to settle'
              ],
              importance: 'Football covers the anaerobic stimulus that Monday run intervals would otherwise provide. Structured threshold work moves to Saturday this week and going forward.'
            },
            {
              name: 'Upper body S&C', meta: '45–60 min',
              headline: 'Compound-focused upper body — same day as football',
              warmUp: '5 min dynamic mobility before lifting.',
              mainSet: [
                'Bench press: 4 × 6–8',
                'Pull-ups or lat pulldown: 4 × 6–8',
                'Overhead press: 3 × 8',
                'Single-arm row: 3 × 8 each side',
                'Core: 3 sets plank variation or ab wheel'
              ],
              focus: 'Progressive overload — add a small load or one rep from last similar session.',
              paces: ['Compounds: 6–8 reps', 'Rest 90s between sets'],
              considerations: ['Lift before or after football, not during'],
              importance: 'Upper body S&C maintains muscle mass through endurance training. Two S&C sessions per week is the minimum effective dose.'
            }
          ]
        },
        {
          id: 'tue', day: 'Tue', date: '19 May',
          name: 'Easy run', meta: '8 km · 45 min',
          sessions: [{
            name: 'Easy run', meta: '8 km · 45 min',
            headline: 'Aerobic stimulus + active recovery from football',
            warmUp: 'First km deliberately slow to let HR settle.',
            mainSet: 'Continuous 8 km at easy aerobic pace.',
            focus: 'Conversational throughout — the most important rule of easy runs is making them easy.',
            paces: ['4:45–5:15 /km', 'HR <145', 'RPE 3'],
            considerations: [
              'Drop to 6 km if legs feel rough from football',
              'Optional 15–20 min mobility in evening',
              'Swap for recovery swim if legs really hammered'
            ],
            importance: 'Easy days build aerobic base without adding fatigue. Discipline here makes Saturday quality possible.'
          }]
        },
        {
          id: 'wed', day: 'Wed', date: '20 May',
          name: 'Swim — technique + aerobic', meta: '1800m · 50 min',
          sessions: [{
            name: 'Swim — technique + aerobic', meta: '1800m · 50 min',
            headline: 'First swim of the block — technique-first focus',
            warmUp: [
              '200m easy freestyle',
              '100m kick with board',
              '100m choice, building gradually'
            ],
            mainSet: [
              '2 × 50m catch-up drill with 20s rest — long stroke, one hand waits',
              '2 × 50m fingertip drag with 20s rest — high elbow recovery',
              '2 × 50m 6-1-6 drill with 20s rest — body position, rotation',
              '8 × 100m steady aerobic at 1:55–2:00 with 20s rest',
              '4 × 50m moderate, build the 2nd 25m with 20s rest',
              '100m easy cool-down'
            ],
            focus: 'Body position — swim "downhill" with head low, hips up, eyes on the bottom.',
            paces: ['Steady: 1:55–2:00 /100m', 'Easy: 2:05–2:15 /100m'],
            considerations: ['Bring a kickboard', 'Focus on body position cue throughout'],
            importance: 'At your level, swim gains come from technique not fitness. Drills compound — every session this block has them.'
          }]
        },
        {
          id: 'thu', day: 'Thu', date: '21 May',
          name: 'Rest', meta: 'No structured exercise', rest: true,
          sessions: [{
            name: 'Rest', meta: 'No structured exercise',
            headline: 'Full rest day',
            warmUp: '—',
            mainSet: 'No structured exercise.',
            focus: 'Sleep, food, hydration.',
            paces: [],
            considerations: ['Walking fine', 'Foam roll, light stretching, sauna OK'],
            importance: 'Adaptation happens during recovery. Skipping rest days is the fastest route to injury or stalled progress.'
          }]
        },
        {
          id: 'fri', day: 'Fri', date: '22 May',
          name: 'Bike + Lower S&C', meta: '60 + 50 min',
          sessions: [
            {
              name: 'Bike sweet spot', meta: '60 min',
              headline: '2 × 15 min sweet spot — classic re-entry session',
              warmUp: ['15 min easy spinning', '3 × 30s building accelerations'],
              mainSet: [
                '15 min at RPE 6–7 (sweet spot)',
                '5 min easy spin recovery',
                '15 min at RPE 6–7',
                '10 min easy cool-down'
              ],
              focus: 'Sweet spot is comfortably hard — short sentences possible.',
              paces: ['RPE 6–7', 'HR 140–155'],
              considerations: ['Indoor trainer easier to control', 'Outdoor fine on uninterrupted route'],
              importance: 'Sweet spot drives aerobic adaptation without trashing you. 2×15 is the classic dose.'
            },
            {
              name: 'Lower body S&C', meta: '50 min',
              headline: 'Compound-focused lower body',
              warmUp: '5 min dynamic mobility',
              mainSet: [
                'Back squat or goblet squat: 4 × 6–8',
                'Romanian deadlift: 3 × 8',
                'Bulgarian split squat: 3 × 8 each leg',
                'Calf raises: 3 × 12',
                'Core: 3 sets'
              ],
              focus: 'Form before load.',
              paces: ['Compounds: 6–8 reps', 'Rest 90s between sets'],
              considerations: ['Lift AFTER the bike'],
              importance: 'Maintains muscle mass through endurance volume.'
            }
          ]
        },
        {
          id: 'sat', day: 'Sat', date: '23 May',
          name: 'Long run', meta: '14 km · 75 min',
          sessions: [{
            name: 'Long run with threshold finish', meta: '14 km · 75 min',
            headline: 'Long run with 4 km threshold — restructured mid-week',
            warmUp: 'First 1–2 km deliberately slow.',
            mainSet: [
              '9 km easy at 4:45–5:00 /km',
              '4 km at 4:00–4:05 /km threshold',
              '1 km easy cool-down'
            ],
            focus: 'Even effort across the threshold block — first km should feel almost too easy.',
            paces: ['Easy: 4:45–5:00 /km', 'Threshold: 4:00–4:05 /km'],
            considerations: ['Bail rule: 1 km in and threshold feels wrong, run easy'],
            importance: 'Restructured mid-week from "easy long run" to add quality, since football replaced Monday intervals. Saturday becomes the primary structured run quality day.'
          }]
        },
        {
          id: 'sun', day: 'Sun', date: '24 May',
          name: 'Long bike + brick', meta: '2h + 15 min',
          sessions: [
            {
              name: 'Long bike', meta: '2 hours',
              headline: 'Z2 endurance ride at all-day pace',
              warmUp: 'First 10 min very easy.',
              mainSet: '2 hours at Z2 (RPE 3–4, HR 130–145).',
              focus: 'All-day pace — finish thinking you could do another hour.',
              paces: ['Z2 / RPE 3–4', 'HR 130–145'],
              considerations: ['Fuel 30–60g carbs/hour'],
              importance: 'Builds the aerobic engine that everything else stands on.'
            },
            {
              name: 'Brick run', meta: '15 min',
              headline: 'Easy run off the bike',
              warmUp: 'Change shoes within 5 min of finishing the bike.',
              mainSet: '15 min at 4:50–5:10 /km.',
              focus: 'High cadence (180+ steps/min) to find run legs faster.',
              paces: ['4:50–5:10 /km', 'Cadence 180+'],
              considerations: ['Legs feel weird for first 5 min — normal'],
              importance: 'Brick run trains the off-bike legs — unique skill, doesn\'t develop any other way.'
            }
          ]
        }
      ]
    },

    // ================================================================
    // WEEK 2 — Consolidate (25–31 May 2026)
    // ================================================================
    {
      id: 'w02',
      number: 2,
      title: 'Consolidate',
      dateRange: '25–31 May',
      year: 2026,
      todayId: null, // historical week — no "today" highlight
      archived: true,
      stats: {
        runKm: '~31 km',
        bikeKm: '~100 km',
        swimM: '~1900m',
        totalHours: '~6:30'
      },
      focusHtml: 'Re-execute what got missed in Week 1. Same volumes — no notch up until you land a clean week. The two non-negotiables were <strong>Friday</strong> (bike) and <strong>Saturday</strong> (threshold). Fri missed again — confirmed structural problem.',
      days: [
        {
          id: 'mon', day: 'Mon', date: '25 May',
          name: 'Open water swim', meta: '45 min',
          sessions: [{
            name: 'Open water swim', meta: '45 min',
            headline: 'Triathlon-specific stimulus — added as bonus',
            warmUp: 'Easy front crawl from the shore for 5 min, gradually building tempo.',
            mainSet: '45 min continuous open water freestyle.',
            focus: 'Body position high in the water and sighting every 6–8 strokes.',
            paces: ['Effort: easy to moderate', 'No specific pace targets'],
            considerations: [
              'Wetsuit if water below 18°C',
              'Stay close to safety buoys',
              'Practice bilateral breathing'
            ],
            importance: 'Smart triathlon-specific call. Open water is meaningfully harder than pool — sighting, chop, no walls.'
          }]
        },
        {
          id: 'tue', day: 'Tue', date: '26 May',
          name: 'Easy run', meta: '6 km · 35 min',
          sessions: [{
            name: 'Easy run', meta: '6 km · 35 min',
            headline: 'Light shake-out — four days in a row, keep it easy',
            warmUp: 'First 1 km deliberately slow.',
            mainSet: 'Continuous 6 km at easy aerobic pace.',
            focus: 'Conversational effort throughout.',
            paces: ['4:50–5:10 /km', 'HR <145', 'RPE 3'],
            considerations: [
              'Drop to 5 km if legs feel rough from the bike block',
              'Swap for 20 min mobility if hammered'
            ],
            importance: 'Easy days build aerobic base without adding fatigue. Most amateurs run easy days too hard — discipline here pays off Saturday.'
          }]
        },
        {
          id: 'wed', day: 'Wed', date: '27 May',
          name: 'Swim — technique + aerobic', meta: '1900m · 50 min',
          sessions: [{
            name: 'Swim — technique + aerobic', meta: '1900m · 50 min',
            headline: 'Updated pace targets — main set sped up after Week 1 strong session',
            warmUp: [
              '200m easy freestyle',
              '100m kick with board',
              '100m build to moderate'
            ],
            mainSet: [
              '2 × 50m front sculling with 20s rest — catch position',
              '2 × 50m single-arm freestyle with 20s rest — full pull',
              '2 × 50m catch-up with 20s rest — long stroke',
              '8 × 100m at 1:45–1:50 with 20s rest — steady aerobic',
              '4 × 50m at 1:40–1:45 with 30s rest — build the 2nd 25m',
              '200m easy cool-down'
            ],
            focus: 'Feel the catch — fingers point down before pulling.',
            paces: ['Main: 1:45–1:50 /100m', 'Speed: 1:40–1:45 /100m'],
            considerations: ['Drill focus shifts to catch + pull (sculling, single-arm)'],
            importance: 'You held 1:45 for 8×100m off 20s — significantly faster than the 1:55–2:00 I prescribed Week 1. Targets bumped permanently.'
          }]
        },
        {
          id: 'thu', day: 'Thu', date: '28 May',
          name: 'Rest', meta: 'No structured exercise', rest: true,
          sessions: [{
            name: 'Rest', meta: 'No structured exercise',
            headline: 'Full rest day',
            warmUp: '—',
            mainSet: 'No structured exercise.',
            focus: 'Sleep, food, hydration.',
            paces: [],
            considerations: ['Walking fine', 'Foam roll, light stretching, sauna OK'],
            importance: 'Adaptation happens during recovery. Non-negotiable.'
          }]
        },
        {
          id: 'fri', day: 'Fri', date: '29 May',
          name: 'Bike + Lower S&C', meta: '60 + 50 min (MISSED)',
          sessions: [
            {
              name: 'Bike sweet spot', meta: '60 min',
              headline: 'Sweet spot intervals — MISSED this week (no time)',
              warmUp: ['15 min easy spinning', '3 × 30s building'],
              mainSet: [
                '15 min at RPE 6–7',
                '5 min easy spin',
                '15 min at RPE 6–7',
                '10 min easy cool-down'
              ],
              focus: 'Was planned. Did not happen — second consecutive miss flagged as structural.',
              paces: ['RPE 6–7', 'HR 140–155'],
              considerations: ['Fallback: 30-min indoor with 2×10 sweet spot'],
              importance: 'Two consecutive misses confirmed Friday as a structural problem. Bike intensity will move to Sunday in the post-holiday redesign.'
            },
            {
              name: 'Lower body S&C', meta: '50 min',
              headline: 'Lower S&C — MISSED this week',
              warmUp: '5 min dynamic mobility',
              mainSet: [
                'Squat: 4 × 6–8',
                'RDL: 3 × 8',
                'Bulgarian split squat: 3 × 8 each leg',
                'Calf raises: 3 × 12',
                'Core: 3 sets'
              ],
              focus: 'Did not happen — only got one S&C session this week.',
              paces: [],
              considerations: ['Need to find a permanent home for this session post-holiday'],
              importance: 'Without lower S&C, the muscle-mass retention drops to one session per week. Below minimum effective dose.'
            }
          ]
        },
        {
          id: 'sat', day: 'Sat', date: '30 May',
          name: 'Long run + threshold', meta: '14 km · 75 min',
          sessions: [{
            name: 'Long run with threshold finish', meta: '14 km · 75 min',
            headline: 'Replaced with easy 30 km bike + 3 km brick at 4:20',
            warmUp: 'Was meant to be: first 1–2 km deliberately slow.',
            mainSet: [
              'Planned: 9 km easy at 4:45–5:00 /km',
              'Planned: 4 km at 4:00–4:05 /km threshold',
              'Planned: 1 km easy cool-down'
            ],
            focus: 'Did not happen — substituted with bike + brick.',
            paces: ['Easy: 4:45–5:00 /km', 'Threshold: 4:00–4:05 /km'],
            considerations: ['No structured run quality this week as a result'],
            importance: 'Saturday was meant to be the primary run quality day. Substituting bike + brick means losing the threshold stimulus for the week.'
          }]
        },
        {
          id: 'sun', day: 'Sun', date: '31 May',
          name: 'Long bike + brick', meta: '70 km easy',
          sessions: [
            {
              name: 'Long bike', meta: '~2.5 hours, 70 km',
              headline: 'Big aerobic ride — went a bit longer than 2hr',
              warmUp: 'First 10 min very easy.',
              mainSet: '70 km at Z2 — solid aerobic stimulus.',
              focus: 'All-day pace — held discipline despite duration.',
              paces: ['Z2 / RPE 3–4', 'HR 130–145'],
              considerations: ['Sat + Sun combined was 100 km of aerobic bike — biggest bike block of the block'],
              importance: 'Strong aerobic stimulus on the bike. Felt strong in cycling per check-in.'
            },
            {
              name: 'Brick run', meta: 'Skipped',
              headline: 'Brick run — not done',
              warmUp: '—',
              mainSet: 'Skipped after long ride.',
              focus: '—',
              paces: [],
              considerations: ['OWS done Monday counted as triathlon-specific stimulus instead'],
              importance: 'Brick was the most expendable session — appropriate to drop given the long bike.'
            }
          ]
        }
      ]
    },

    // ================================================================
    // WEEK 3 — Pre-holiday compressed (1–7 June 2026)
    // ================================================================
    {
      id: 'w03',
      number: 3,
      title: 'Pre-holiday compressed',
      dateRange: '1–7 June',
      year: 2026,
      todayId: null,
      stats: {
        runKm: '~28 km',
        bikeKm: '0 km',
        swimM: '~1900m',
        totalHours: '~3:30'
      },
      focusHtml: 'Compressed pre-holiday week. Land <strong>Mon–Thu</strong> cleanly with two quality stimuli (Tue threshold reps, Thu long run + tempo). Friday confirmed as a structural problem — accepting the rest. Sat travel, Sun holiday begins. Template gets redesigned for your return.',
      days: [
        {
          id: 'mon', day: 'Mon', date: '1 Jun',
          name: 'Easy run', meta: '5–6 km · 30 min',
          sessions: [{
            name: 'Easy run', meta: '5–6 km · 30 min',
            headline: 'Light shake-out — heavy legs, no quality today',
            warmUp: 'First km deliberately slow to let HR settle.',
            mainSet: '5–6 km at easy aerobic pace, continuous effort.',
            focus: 'Conversational throughout. Heavy legs at easy pace is useful aerobic work — teaches recovery.',
            paces: ['4:50–5:10 /km', 'HR <145', 'RPE 3'],
            considerations: [
              'Drop to 4 km if legs are really hammered',
              'Swap for 20 min mobility if running feels wrong',
              "Don't chase pace — easy is the work today",
              'Football skipped this Monday — quality threshold reps move to Tuesday'
            ],
            importance: "Skipping quality reps today preserves Tuesday's threshold session. Heavy legs at easy pace adds aerobic volume without taking from the engine. A wasted hard session is worse than a smart easy one."
          }]
        },
        {
          id: 'tue', day: 'Tue', date: '2 Jun',
          name: 'Run quality — 4 × 1km', meta: '10 km · 60 min',
          sessions: [{
            name: 'Run quality — 4 × 1km threshold', meta: '10 km · 60 min',
            headline: 'Main quality run of the week — threshold reps',
            warmUp: [
              '15 min easy jog at 5:00–5:15/km',
              '4 × 100m strides on a flat stretch — build to fast, not sprints'
            ],
            mainSet: [
              '1 km at 4:00–4:05/km — controlled hard, RPE 7',
              '90s easy jog recovery — HR drops to <145',
              '1 km at 4:00–4:05/km — same effort as rep 1',
              '90s easy jog recovery',
              '1 km at 4:00–4:05/km — hold form, don\'t push pace',
              '90s easy jog recovery',
              '1 km at 4:00–4:05/km — finish strong but controlled',
              '10 min easy jog cool-down'
            ],
            focus: 'Even effort across all 4 reps. Three-to-four word sentences only. First rep should feel almost too easy — that means you\'ve paced it right.',
            paces: ['Reps: 4:00–4:05 /km', 'Recovery: 90s jog', 'HR 165–172'],
            considerations: [
              'Even effort > faster start — first rep should feel sustainable',
              "If rep 4 needs to be 4:05, that's fine — even effort wins",
              'HR should recover to <145 between reps',
              'Bail rule: if rep 1 already feels wrong, do 3 × 1km instead'
            ],
            importance: 'Your main run quality stimulus for the week. With Monday football skipped, this carries the threshold work. Threshold sessions are where the aerobic ceiling lifts — non-negotiable for getting faster.'
          }]
        },
        {
          id: 'wed', day: 'Wed', date: '3 Jun',
          name: 'Swim — technique + aerobic', meta: '1900m · 50 min',
          sessions: [{
            name: 'Swim — technique + aerobic', meta: '1900m · 50 min',
            headline: 'Technique-led aerobic swim with updated pace targets',
            warmUp: [
              '200m easy freestyle',
              '100m kick with board — small fast kicks from the hips, not knees',
              '100m build to moderate pace'
            ],
            mainSet: [
              '2 × 50m front sculling with 20s rest — focus on the catch position, palms down with small figure-8 motions',
              '2 × 50m single-arm freestyle (25m each arm) with 20s rest — full pull all the way through the hip',
              '2 × 50m catch-up drill with 20s rest — long stroke, one hand waits out front until the other touches it',
              '8 × 100m at 1:45–1:50 with 20s rest — steady aerobic, smooth and sustainable stroke',
              '4 × 50m at 1:40–1:45 pace with 30s rest — build the 2nd 25m of each rep stronger',
              '200m easy cool-down'
            ],
            focus: 'Feel the catch — fingers point down before you start pulling, water "sticks" to your forearm.',
            paces: ['Main: 1:45–1:50 /100m', 'Speed: 1:40–1:45 /100m', 'Easy: 2:05–2:15 /100m'],
            considerations: [
              'Bring a kickboard',
              'Front sculling is the key drill this week',
              'Effort builds gradually across the main set — last 2 reps push to 1:43',
              'Last pool swim before holiday — sea/lake swim during holiday is bonus if possible'
            ],
            importance: 'At your level (14:30 / 800m), swim gains come from technique not fitness. Drills compound — 20% of session time on drills returns most of the long-term gain. Catch is where the most untapped speed lives for you.'
          }]
        },
        {
          id: 'thu', day: 'Thu', date: '4 Jun',
          name: 'Long run with tempo finish', meta: '12 km · 60 min',
          sessions: [{
            name: 'Long run + tempo', meta: '12 km · 60 min',
            headline: 'Compressed long run with 3 km tempo finish — moved from Saturday',
            warmUp: 'First 1–2 km deliberately slow — let HR rise naturally to easy zone.',
            mainSet: [
              "9 km easy at 4:45–5:00 /km (HR <150) — settle into rhythm, don't chase pace",
              '3 km at 4:10–4:15 /km tempo (HR 155–165) — marathon pace effort, "comfortably hard but conversational in bursts"'
            ],
            focus: "Tempo is softer than threshold — marathon pace, not 10K race pace. Don't go off too fast.",
            paces: ['Easy: 4:45–5:00 /km', 'Tempo: 4:10–4:15 /km', 'Tempo HR: 155–165'],
            considerations: [
              "Moved from Saturday — you're travelling",
              "Compressed in length (12 km not 14) and softened in intensity (tempo not threshold) — don't burn a match before holiday",
              'Bail rule: 1 km into tempo and it feels wrong, run the rest easy',
              'Eat 1–2 hours before — long run on fumes is a misery'
            ],
            importance: "Final long run before two-week pause. Tempo finish trains aerobic capacity at sub-threshold — useful stimulus that doesn't take a week to recover from. Lighter than full threshold so you arrive at holiday fresh, not fried."
          }]
        },
        {
          id: 'fri', day: 'Fri', date: '5 Jun',
          name: 'Rest / mobility', meta: 'No structured exercise', rest: true,
          sessions: [{
            name: 'Rest / mobility', meta: 'Travel prep',
            headline: 'True rest day — pack and prepare for travel',
            warmUp: '—',
            mainSet: 'No structured exercise.',
            focus: 'Sleep, hydration, packing. No expectations.',
            paces: [],
            considerations: [
              'Optional: 20 min mobility, stretching, foam roll',
              'Sauna or extra sleep both fine',
              'Friday confirmed as a structural problem — accepting rest here removes the guilt of skipping',
              'Saves stress for travel day tomorrow'
            ],
            importance: "Rest before travel is more useful than forcing a session. With Friday confirmed as a continued miss, planning rest here removes the guilt of skipping. We'll redesign the week template post-holiday so Friday isn't a required day."
          }]
        },
        {
          id: 'sat', day: 'Sat', date: '6 Jun',
          name: 'Travel — optional jog', meta: '30–40 min optional',
          sessions: [{
            name: 'Optional easy jog', meta: '30–40 min',
            headline: 'Travel day — optional shake-out jog if time and energy allow',
            warmUp: '—',
            mainSet: '30–40 min easy jog at 5:00–5:30 /km if you fit it in.',
            focus: 'Movement only — no targets, no pace pressure.',
            paces: ['Easy 5:00–5:30 /km', 'RPE 2–3'],
            considerations: [
              'Before or after travel — whichever fits',
              'Skip without guilt if travel is heavy',
              'Holiday officially begins Sunday',
              'Trainers + 30 min is all you need'
            ],
            importance: "Optional shake-out resets legs after Thursday's long run and before sitting on a plane/car for hours. Quality-of-life session — not training. Skipping is fine."
          }]
        },
        {
          id: 'sun', day: 'Sun', date: '7 Jun',
          name: 'Holiday begins', meta: 'Plan paused 2 weeks', rest: true,
          sessions: [{
            name: 'Holiday begins', meta: 'Plan paused for 2 weeks',
            headline: 'Plan paused — 2 weeks holiday until 21 June',
            warmUp: '—',
            mainSet: 'No structured training. Minimum-effective-dose options below if motivated.',
            focus: 'Re-enter fresh Week 4 — not detrained, not exhausted.',
            paces: [],
            considerations: [
              'Min effective dose: 2 easy runs per week, 30–45 min each, all easy',
              'Bonus: 1 bodyweight S&C (20 min) — push-ups, lunges, single-leg RDLs, planks',
              'Bonus: swim if pool/sea available — play, no structure',
              'Walking, hiking, sightseeing cycling all count as aerobic',
              'Doing nothing = 5–10% fitness loss, ~1 week to recover',
              'Doing minimum = re-enter cleanly with no rebuild needed'
            ],
            importance: 'Recovery and adaptation happen during rest. Two weeks off is more useful than two weeks of forced training when life is disrupted. Re-entry Week 4 (16 June) will be lighter to ease back in, with a restructured weekly template that drops Friday as a required day.'
          }]
        }
      ]
    },

    // ================================================================
    // WEEK 4 — Re-entry (22–28 June 2026)
    // ================================================================
    {
      id: 'w04',
      number: 4,
      title: 'Re-entry',
      dateRange: '22–28 June',
      year: 2026,
      todayId: null,
      stats: {
        runKm: '~12 km',
        bikeKm: '~45 km',
        swimM: '0m',
        totalHours: '~4:00'
      },
      focusHtml: 'First week back after a 2.5 week pause. <strong>No quality, no swim.</strong> Wed home S&amp;C wakes the body up, Fri easy run + Sat light option + Sun long Z2 bike rebuilds aerobic minutes. Volume ~60% of pre-holiday baseline. Week 5 returns to normal structure with the Friday redesign baked in.',
      days: [
        {
          id: 'mon', day: 'Mon', date: '22 Jun',
          name: 'Travel / rest', meta: 'No training', rest: true,
          sessions: [{
            name: 'Travel / rest', meta: 'Holiday end',
            headline: 'Tail end of holiday — no training expected',
            warmUp: '—',
            mainSet: 'Rest day. Movement only if it fits — walking, packing, travel.',
            focus: 'Sleep, hydrate, eat properly.',
            paces: [],
            considerations: [
              'Travel days are their own load',
              'No guilt about doing nothing today'
            ],
            importance: "Returning home is its own stress. No training here is the smart call — protects the energy for the rest of the week."
          }]
        },
        {
          id: 'tue', day: 'Tue', date: '23 Jun',
          name: 'Optional easy movement', meta: '20–30 min if wanted', rest: true,
          sessions: [{
            name: 'Optional movement', meta: '20–30 min',
            headline: 'Optional light reset — no real training stimulus',
            warmUp: '—',
            mainSet: '20–30 min easy walk, light yoga, or mobility routine. Pick whatever fits.',
            focus: 'Movement only. Skip without guilt if travel-tired.',
            paces: ['RPE 1–2'],
            considerations: [
              'Walking, foam roll, mobility all count',
              'No real stimulus expected — just blow off the rust',
              'Skip entirely if knackered'
            ],
            importance: "Two weeks off plus travel is a real load. Optional easy movement is a hand on the wheel, not a session."
          }]
        },
        {
          id: 'wed', day: 'Wed', date: '24 Jun',
          name: 'Home S&C — bodyweight', meta: '30 min · home',
          sessions: [{
            name: 'Home S&C — bodyweight', meta: '30 min · home',
            headline: 'First session back — gentle full-body movement, no impact',
            warmUp: '5 min: arm circles, leg swings, hip openers, walk on the spot — wake the joints up before loading them.',
            mainSet: [
              '3 rounds (no equipment needed, 60s rest between rounds):',
              '12 bodyweight squats — slow, controlled, knees track over toes',
              '8 push-ups — knees or full, whichever lets you keep form',
              '10 reverse lunges (5 each leg) — step back, drop straight down',
              '8 single-leg RDLs each leg — slow, balance-focused (hand on wall is fine)',
              '30s plank hold — ribs down, glutes squeezed'
            ],
            focus: 'Move well. This is technique re-entry, not a workout to push hard.',
            paces: ['RPE 4–5', 'Form > speed'],
            considerations: [
              'No equipment needed — living room, hotel, anywhere works',
              'Drop to 2 rounds if shoulders or legs feel stiff after the first',
              'Single-leg RDLs: use a chair or wall for balance — no shame',
              'This is the first session back — gentle is the point, not the compromise'
            ],
            importance: "Two weeks off detunes more than people expect. Bodyweight S&C wakes the neuromuscular system without taxing the cardiovascular engine. Sets up cleaner running later in the week — running into Friday with cold legs is asking for a niggle."
          }]
        },
        {
          id: 'thu', day: 'Thu', date: '25 Jun',
          name: 'Rest', meta: 'Usual rest day', rest: true,
          sessions: [{
            name: 'Rest', meta: 'Usual rest day',
            headline: 'Thursday rest day stays a rest day',
            warmUp: '—',
            mainSet: 'No structured training. Walking and casual movement fine.',
            focus: 'Sleep, hydration, food.',
            paces: [],
            considerations: [
              'Optional 20 min mobility or foam roll if you fancy it',
              'Don\'t use the time off to do an extra session — rest is the training today'
            ],
            importance: "Rest day stays a rest day even after time off. Protects the building stimulus across Fri/Sat/Sun — three light sessions back to back need a fresh start."
          }]
        },
        {
          id: 'fri', day: 'Fri', date: '26 Jun',
          name: 'Easy run — re-entry', meta: '5–6 km · 30 min',
          sessions: [{
            name: 'Easy run — re-entry', meta: '5–6 km · 30 min',
            headline: 'First run back — conversational only, no targets',
            warmUp: '1 km deliberately slow — let HR settle and let the legs find their rhythm.',
            mainSet: '5–6 km continuous at easy pace, conversational throughout.',
            focus: "Pace will feel weird after 2.5 weeks off — that's normal. Effort is the metric, not pace.",
            paces: ['5:00–5:30 /km', 'HR <150', 'RPE 3–4'],
            considerations: [
              'Pace likely 10–20 sec/km slower than pre-holiday — expected and fine',
              'Drop to 4 km if legs feel sluggish — finish wanting more',
              'Morning run is great — sets the day and beats the heat',
              'Bail rule: if anything actively hurts (not just tight), walk it home'
            ],
            importance: "First run back is diagnostic, not training. The point is to see how the legs respond — sharp pain is a sign recovery isn't done. Easy aerobic minutes are the safest way to nudge fitness back without risking a niggle."
          }]
        },
        {
          id: 'sat', day: 'Sat', date: '27 Jun',
          name: 'Light aerobic — choose your option', meta: '40–60 min',
          sessions: [{
            name: 'Light aerobic — pick the option that fits', meta: '40–60 min',
            headline: 'Light aerobic day — flexible, no quality',
            warmUp: '—',
            mainSet: [
              'Option A: Easy 7–8 km run, conversational pace (~40 min)',
              'Option B: 60 min walk or hike + 20 min upper-body home work (push-ups, dips off a chair, pike push-ups, bird-dog)',
              'Option C: Rest if Fri\'s run felt rougher than expected'
            ],
            focus: "Aerobic movement, not training. Don't add any intensity — no strides, no tempo, no Strava segments.",
            paces: ['Run: 5:00–5:30 /km', 'RPE 3–4'],
            considerations: [
              "Save the engine for Sunday's long bike",
              'No quality work this week — Saturday usually carries threshold, this week it doesn\'t',
              'If Friday\'s run revealed tightness, rest today — don\'t double down',
              'Eat properly Sat night — Sunday\'s bike needs fuel'
            ],
            importance: "Saturday usually carries the week's threshold work. Skipping that this week is deliberate — re-entry weeks shouldn't include quality. Easy minutes here protect Sunday's long bike from being half-fuelled."
          }]
        },
        {
          id: 'sun', day: 'Sun', date: '28 Jun',
          name: 'Long bike — Z2', meta: '1:30–2:00 · ~45 km',
          sessions: [{
            name: 'Long bike — Z2 only', meta: '1:30–2:00 · ~45 km',
            headline: 'Long Z2 ride to rebuild aerobic base — no intensity',
            warmUp: '10–15 min easy spinning, gradually building to Z2.',
            mainSet: '1:15–1:45 at steady Z2 — RPE 3–4, HR 130–145, conversational throughout.',
            focus: "Volume at intensity is the goal — not pushing the watts. Time on the saddle compounds.",
            paces: ['RPE 3–4', 'HR 130–145', 'Easy Z2 only'],
            considerations: [
              'No sweet spot, no surges, no Strava segments — Z2 only this week',
              'Fuel: ~30g carbs/hour after the first 60 min (a bar or gel)',
              'Drink to thirst — more in heat',
              'If quads feel hammered from Friday, cap at 1:15 and call it done',
              "Pure aerobic ride — re-introduces volume without intensity. Sweet spot work returns in Week 5."
            ],
            importance: 'Long Z2 rides are how the aerobic engine rebuilds with minimal injury risk. Cycling delivers aerobic load without impact, which is exactly what re-entry needs. Save bike intensity for Week 5 once the legs are back in rhythm — pushing watts on a re-entry ride is how niggles happen.'
          }]
        }
      ]
    },

    // ================================================================
    // WEEK 5 — New normal (29 June – 5 July 2026)
    // First week of the redesigned template: lower S&C → Tue,
    // Friday optional, bike intensity → Sun long ride.
    // ================================================================
    {
      id: 'w05',
      number: 5,
      title: 'New normal',
      dateRange: '29 June – 5 July',
      year: 2026,
      todayId: 'mon',
      stats: {
        runKm: '~20 km',
        bikeKm: '~50 km',
        swimM: '~1900m',
        totalHours: '~6:30'
      },
      focusHtml: 'Normal structure resumes with the post-holiday template baked in. <strong>Lower S&amp;C moves to Tuesday</strong> (same-day clustering with easy run), <strong>Friday becomes optional</strong>, <strong>bike intensity shifts to Sunday</strong> with 1 × 15 sweet spot embedded in the long ride. First quality week back — Sat long run gets a 3 km tempo finish, Sun bike adds one sweet-spot block. Build into Week 6 with 2 × 15 sweet spot.',
      days: [
        {
          id: 'mon', day: 'Mon', date: '29 Jun',
          name: 'Football + upper S&C', meta: '60+45 min',
          sessions: [
            {
              name: 'Football', meta: '60 min · work fixture',
              headline: 'Weekly 5-a-side — anaerobic/neuromuscular stimulus',
              warmUp: 'Active warm-up before kick-off: skips, lateral shuffles, accelerations. Heart rate up before the first sprint, not during it.',
              mainSet: '60 min 5-a-side football.',
              focus: 'Sprints, change of direction, reactive movement. Football replaces what would otherwise be Monday intervals.',
              paces: ['RPE 6–8 in bursts', 'HR variable'],
              considerations: [
                'No additional run quality on Mondays — football is the quality',
                'Stretch off after — calves and hip flexors take the heaviest hit',
                'Hydrate properly post-game before lifting'
              ],
              importance: 'Football is your Monday anaerobic dose. It covers neuromuscular work (sprinting, cutting, decelerating) that interval running would otherwise provide — which is why Mondays have no run quality.'
            },
            {
              name: 'Upper-body S&C', meta: '45 min · gym',
              headline: 'Maintenance upper-body lifting after football',
              warmUp: '5–8 min: band pull-aparts, scap push-ups, shoulder dislocates. Wake the shoulders up before loading them.',
              mainSet: [
                '3 × 6–8 bench press OR push-up variation (challenging)',
                '3 × 8 pull-ups (band-assisted if needed) OR lat pulldown',
                '3 × 10 overhead press (DB or barbell)',
                '3 × 10 single-arm DB row each side',
                '3 × 12 face pulls — rear delts and upper back'
              ],
              focus: 'Quality reps, moderate load. Goal is maintenance of mass and definition, not hypertrophy peak.',
              paces: ['RPE 7 on top sets', 'Leave 2–3 reps in reserve'],
              considerations: [
                "Don't lift to failure — football already taxed the nervous system",
                'Progressive overload still applies — add a small amount of weight each week if reps stay clean',
                'Skip face pulls if pressed for time — keep the compounds'
              ],
              importance: 'Upper body lifting protects shoulder durability for swimming and maintains muscle mass — the explicit goal is staying strong, not just light. Mondays are the right slot because legs are already loaded by football.'
            }
          ]
        },
        {
          id: 'tue', day: 'Tue', date: '30 Jun',
          name: 'Easy run + lower S&C', meta: '6 km + 45 min',
          sessions: [
            {
              name: 'Easy run', meta: '6 km · 35 min',
              headline: 'Recovery aerobic run before the lift',
              warmUp: 'First km deliberately slow — let HR settle into easy zone.',
              mainSet: '6 km continuous at easy aerobic pace.',
              focus: 'Conversational throughout. This run is to set up the lift, not a session in itself.',
              paces: ['4:50–5:10 /km', 'HR <150', 'RPE 3'],
              considerations: [
                'If football left calves trashed, drop to 4 km or swap for 20 min mobility',
                'Easy means easy — pace will feel slow, that\'s correct',
                'Eat properly in between the run and the lift — 1–2 hours gap is ideal'
              ],
              importance: 'Easy aerobic minutes are the backbone of the running engine. Pairing them with lower-body S&C uses one set of legs efficiently — both done with one warm-up cost.'
            },
            {
              name: 'Lower-body S&C', meta: '45 min · gym',
              headline: 'Lower-body lifting — same-day same-system clustering',
              warmUp: '8 min: glute bridges, bodyweight squats, leg swings, banded clamshells. Hips firing before loading them.',
              mainSet: [
                '3 × 5–6 back squat OR goblet squat (load matters)',
                '3 × 6 each leg Bulgarian split squat OR rear-foot-elevated split squat',
                '3 × 8 Romanian deadlift (DB or barbell)',
                '3 × 10 each leg single-leg calf raise',
                '3 × 12 single-leg glute bridge each side'
              ],
              focus: 'Form > load. Squats and RDLs are the prime movers — single-leg work locks in stability.',
              paces: ['RPE 7 on top sets', 'Leave 2 reps in reserve'],
              considerations: [
                'Lower S&C on Tue (post-run) is the new template — same-day same-system clustering means one fresh warm-up, two stimuli',
                "Don't load squats heavy after a hard football game on Monday — listen to the legs",
                'Single-leg work is the gold for run injury prevention — don\'t skip it',
                'Friday is no longer the lower S&C day — that slot is now optional'
              ],
              importance: 'Moving lower S&C to Tuesday is the structural redesign you committed to post-holiday. Friday was consistently getting skipped — clustering lower-body work with the easy run on Tuesday makes both more likely to land. Single-leg loading protects against the asymmetries that produce running injuries.'
            }
          ]
        },
        {
          id: 'wed', day: 'Wed', date: '1 Jul',
          name: 'Swim — technique + aerobic', meta: '1900m · 50 min',
          sessions: [{
            name: 'Swim — technique + aerobic', meta: '1900m · 50 min',
            headline: 'First pool session back — re-establish feel before pushing pace',
            warmUp: [
              '200m easy freestyle',
              '100m kick with board — small fast kicks from the hips',
              '100m build to moderate pace'
            ],
            mainSet: [
              '2 × 50m front sculling with 20s rest — re-feel the catch position',
              '2 × 50m single-arm freestyle (25m each arm) with 20s rest',
              '2 × 50m catch-up drill with 20s rest',
              '8 × 100m at 1:45–1:50 with 20s rest — steady aerobic, smooth stroke',
              '4 × 50m at 1:40–1:45 pace with 30s rest — build the 2nd 25m of each rep',
              '200m easy cool-down'
            ],
            focus: 'Feel the catch — open water swim last week probably loosened the stroke. Tighten the technique back up in the pool.',
            paces: ['Main: 1:45–1:50 /100m', 'Speed: 1:40–1:45 /100m', 'Easy: 2:05–2:15 /100m'],
            considerations: [
              'Bring a kickboard',
              "Open water last week was good for fitness — pool today is for technique",
              'If pace targets feel hard after the layoff, drop 5 sec/100m — rebuild gradually',
              'Last 2 reps of the 100s push to 1:43 if feeling smooth'
            ],
            importance: 'At your level (likely sub-14 min 800m now), swim gains come from technique not fitness. Coming back into the pool after open water swimming is the right moment to re-tighten the catch — open water tends to bias toward survival stroke.'
          }]
        },
        {
          id: 'thu', day: 'Thu', date: '2 Jul',
          name: 'Rest', meta: 'No structured training', rest: true,
          sessions: [{
            name: 'Rest', meta: 'Usual rest day',
            headline: 'Thursday rest — protects the Sat/Sun double',
            warmUp: '—',
            mainSet: 'No structured training. Optional mobility or foam roll.',
            focus: 'Sleep, hydration, fuelling — particularly important before Saturday\'s long run.',
            paces: [],
            considerations: [
              'Optional 15–20 min mobility if you feel stiff from Mon/Tue',
              "Don't sneak in an extra easy run — Thursday rest is what allows Sat/Sun quality"
            ],
            importance: 'The rest day before Saturday\'s quality run is non-negotiable. Hard run on tired legs is the fastest way to a tendon issue.'
          }]
        },
        {
          id: 'fri', day: 'Fri', date: '3 Jul',
          name: 'Optional easy run', meta: '30–40 min · optional', rest: true,
          sessions: [{
            name: 'Optional easy run', meta: '30–40 min',
            headline: 'Friday is now optional — no expectations',
            warmUp: '—',
            mainSet: '30–40 min easy jog if it fits — or rest, or 20 min mobility.',
            focus: 'No structure. No targets. Movement only if it serves the weekend.',
            paces: ['5:00–5:30 /km', 'RPE 2–3'],
            considerations: [
              'Friday is the new flex day — no longer a required session',
              'Skip without guilt — Sat/Sun is where the week\'s training lives',
              'If work has been heavy, definitely skip',
              'A short shake-out is fine if you fancy it'
            ],
            importance: 'The Friday redesign is the structural change you committed to post-holiday — Friday was consistently being missed, so it\'s now genuinely optional. Sat/Sun carry the real training. Removing Friday\'s mandate also removes the guilt of skipping it.'
          }]
        },
        {
          id: 'sat', day: 'Sat', date: '4 Jul',
          name: 'Long run + tempo finish', meta: '11 km · 60 min',
          sessions: [{
            name: 'Long run + 3km tempo finish', meta: '11 km · 60 min',
            headline: 'First quality session back — long run with a moderate tempo finish',
            warmUp: 'First 1–2 km deliberately slow — let HR rise naturally.',
            mainSet: [
              "8 km easy at 4:45–5:00 /km (HR <150) — settle into rhythm, no chasing pace",
              '3 km at 4:10–4:20 /km tempo (HR 155–165) — marathon-pace effort, comfortably hard but conversational in bursts'
            ],
            focus: "Tempo is softer than threshold — marathon pace, not 10K race pace. Don't go off too fast.",
            paces: ['Easy: 4:45–5:00 /km', 'Tempo: 4:10–4:20 /km', 'Tempo HR: 155–165'],
            considerations: [
              'You handled 4 × 5 min at 4:00/km last week — 4:10–4:20 tempo is comfortably below that',
              "First long run with quality back — keep the tempo controlled, don't chase the lower end of the range",
              'Bail rule: 1 km into the tempo and it feels wrong, run the rest easy',
              'Eat 1–2 hours before — long run on fumes is a misery'
            ],
            importance: "Saturday is your main run quality day. 11 km with a 3 km tempo finish is a measured first step back into quality — it trains aerobic capacity at sub-threshold without taxing the system the way full threshold reps would. You handled harder than this last week, so this should land cleanly."
          }]
        },
        {
          id: 'sun', day: 'Sun', date: '5 Jul',
          name: 'Long bike + 15 SS + brick', meta: '2:00 + 15 min · ~50 km',
          sessions: [
            {
              name: 'Long bike — 1 × 15 sweet spot', meta: '2:00 · ~50 km',
              headline: 'First long ride with intensity — single 15 min sweet spot block embedded',
              warmUp: '15 min easy spinning, building from very easy to steady Z2 in the final 5 min.',
              mainSet: [
                '40 min steady Z2 — RPE 3–4, HR 130–145',
                '15 min sweet spot — RPE 6–7, HR 145–155 (a touch under threshold, sustainable but working)',
                '5 min easy spin recovery',
                '45 min steady Z2 — settle back into aerobic rhythm',
                '5 min cool-down spin'
              ],
              focus: 'Sweet spot is RPE 6–7 — hard enough to be working, comfortable enough you could hold it for 30+ min if you had to. Not threshold.',
              paces: ['Z2: RPE 3–4, HR 130–145', 'Sweet spot: RPE 6–7, HR 145–155'],
              considerations: [
                'First intensity back on the bike — keep the sweet spot block controlled, don\'t drift into threshold',
                "Sweet spot before the back half of the Z2 — fresher legs = better quality of the working block",
                'Fuel: 30–40 g carbs/hour after the first 60 min',
                'If quads feel hammered from Sat\'s long run, hold the sweet spot block at RPE 6, not 7',
                'Next week (Week 6) builds to 2 × 15 sweet spot'
              ],
              importance: 'Bike intensity moves to Sunday — the structural redesign post-holiday. One 15 min sweet spot block this week is a measured re-introduction; the long Z2 around it keeps total stimulus aerobic-dominant. Sweet spot trains FTP without the cost of threshold work, which is exactly what you want when the legs are still rebuilding.'
            },
            {
              name: 'Brick run', meta: '15 min easy off the bike',
              headline: 'Short easy run straight off the bike — neuromuscular only',
              warmUp: 'Straight into running — that\'s the point of a brick.',
              mainSet: '15 min easy off the bike at conversational pace.',
              focus: 'Goal is teaching the legs to run on cycling-trashed quads — not pace, not heart rate, just turnover.',
              paces: ['5:00–5:30 /km', 'RPE 3'],
              considerations: [
                'Legs will feel weird for the first 5 min — that\'s the whole point of a brick',
                'Don\'t chase pace — this is neuromuscular only',
                'Skip if quads are completely cooked from the sweet spot block — better to bank the bike clean'
              ],
              importance: "Brick runs train the bike-to-run transition that makes or breaks triathlons. Even a short one teaches the body the pattern. Sunday after a long Z2 ride is the right moment — Saturday's long run already covered the running quality."
            }
          ]
        }
      ]
    },

    // ================================================================
    // WEEK 6 — Endurance swim + bike SS build (6–12 July 2026)
    // Second week of new template. Swim rotates to endurance (Type B).
    // Bike sweet spot builds from 1×15 → 2×15. Sat run tempo extends.
    // Weekend sessions are flexible — swap for partner's plans.
    // ================================================================
    {
      id: 'w06',
      number: 6,
      title: 'Endurance swim + bike SS + Mon quality',
      dateRange: '6–12 July',
      year: 2026,
      todayId: null,
      stats: {
        runKm: '~28 km',
        bikeKm: '~55 km',
        swimM: '~2400m',
        totalHours: '~7:00'
      },
      focusHtml: 'Football off Monday — <strong>threshold quality moves to Monday</strong> (previewing next week\'s Thu slot). <strong>Swim rotates to endurance</strong> (Type B, 2400m). <strong>Bike sweet spot builds 1 × 15 → 2 × 15</strong>. <strong>Sat tempo extends 3 km → 5 km</strong>. Fri drops to true rest (not optional) to protect Sat. Run volume ~28 km — legitimate jump given the Mon swap. Weekend sessions flex around partner\'s plans.',
      days: [
        {
          id: 'mon', day: 'Mon', date: '6 Jul',
          name: 'Run quality — 4–5 × 1 km threshold', meta: '9 km · 50 min',
          sessions: [{
            name: 'Threshold reps — 4–5 × 1 km', meta: '9 km · 50 min',
            headline: 'Football off today — threshold quality swaps in',
            warmUp: [
              '15 min easy jog at 5:00–5:15/km — deliberately slow first 5 min to let HR settle',
              '4 × 100m strides on a flat stretch — build to fast, not sprints'
            ],
            mainSet: [
              '1 km at 3:55–4:00/km — controlled hard, RPE 7',
              '90s easy jog recovery — HR drops to <145',
              '1 km at 3:55–4:00/km — same effort as rep 1',
              '90s easy jog recovery',
              '1 km at 3:55–4:00/km — hold form, don\'t chase pace',
              '90s easy jog recovery',
              '1 km at 3:55–4:00/km — finish strong but controlled',
              'Optional 5th rep at 3:55–4:00/km if the first 4 felt controlled — decide with 500m to go on rep 4'
            ],
            coolDown: '10 min easy jog at 5:00–5:15/km — HR drops back to Z2 before you stop. Do not stop at the end of the last rep; keep moving for at least 5 min.',
            focus: 'Even effort across all reps. Three-to-four word sentences only during reps. Rep 1 should feel almost too easy — that means the pace is right.',
            paces: ['Reps: 3:55–4:00 /km', 'Recovery: 90s jog', 'HR 165–172'],
            considerations: [
              "Swapped in for football today — a preview of Week 7's Thursday quality slot",
              'Same pace you cleaned as 4 × 5 min in Week 4 — should feel familiar',
              'Even effort > faster start — first rep should feel sustainable',
              'HR should recover to <145 between reps',
              'Bail rule: if rep 1 feels wrong, do 3 × 1 km instead',
              'Fri is now a true rest day (not optional) to protect Saturday\'s long + tempo',
              '5 days between this and Sat = plenty of recovery — no need to hold back today'
            ],
            importance: "Threshold reps are where the 10K race pace ceiling lifts. For sub-37 you need to hold 3:42/km for 10 km — training at 3:55–4:00 makes race pace feel achievable. This session opens the 10K build a week early. Football's neuromuscular hit is absent this week — Tuesday's easy run compensates."
          }]
        },
        {
          id: 'tue', day: 'Tue', date: '7 Jul',
          name: 'Easy run', meta: '7 km · 40 min',
          sessions: [{
            name: 'Easy run', meta: '7 km · 40 min',
            headline: 'Recovery aerobic run — building base volume',
            warmUp: 'First km deliberately slow — HR settles into easy zone.',
            mainSet: '7 km continuous at easy aerobic pace.',
            focus: 'Conversational throughout. Aerobic base work — the substrate that makes threshold sessions possible.',
            paces: ['4:50–5:10 /km', 'HR <150', 'RPE 3'],
            considerations: [
              'If football left calves trashed, drop to 5 km or swap for mobility',
              'Easy means easy — pace will feel slow, that\'s correct',
              'Optional 15–20 min home lower-body work after (bodyweight squats, RDLs, single-leg glute bridges, planks) — not prescribed but useful if fancied'
            ],
            importance: 'Aerobic base is what makes the Thursday threshold and Saturday tempo sessions possible. Building weekly km slowly (this week 7, next week 8) is the safest way to grow the engine without a niggle.'
          }]
        },
        {
          id: 'wed', day: 'Wed', date: '8 Jul',
          name: 'Swim — endurance', meta: '2400m · 60 min',
          sessions: [{
            name: 'Swim — endurance (Type B)', meta: '2400m · 60 min',
            headline: 'Longer continuous chunks — first endurance swim of the rotation',
            warmUp: [
              '200m easy freestyle',
              '100m kick with board',
              '4 × 50m as 25m drill / 25m swim (pick a drill: catch-up, fingertip drag, or 6-1-6)'
            ],
            mainSet: [
              '3 × 400m at 1:48–1:52 /100m with 45s rest — long continuous chunks, hold form as fatigue builds',
              '(alternative shape: 2 × 600m at 1:50 /100m with 60s rest — even longer if you fancy it)',
              '4 × 50m at 1:38–1:42 pace with 20s rest — sharp finish to remind the arms what fast feels like',
              '200m easy cool-down'
            ],
            focus: 'Long chunks train the aerobic engine in the swim differently to 100s — less rest, so you can\'t hide behind the wall. Stroke count per length should stay stable across all 400s.',
            paces: ['Long / endurance: 1:48–1:52 /100m', 'Speed: 1:38–1:42 /100m', 'Easy: 1:55–2:05 /100m'],
            considerations: [
              'First endurance swim in the rotation — pace targets nudged down from Week 5 based on how the 100s landed',
              'Count strokes on the first and last 25 of each 400 — if strokes-per-length rises by more than 2, pace is too hot',
              'The 600m option is available if you\'re feeling it — same total volume, longer chunks, harder mental load',
              'Bring a kickboard for the warm-up',
              'Week 7 = speed/form (Type C). Week 8 = tri pace (Type D). Then rotate back to A.'
            ],
            importance: 'Endurance swims build the aerobic ceiling in the water and teach pace discipline over long chunks — critical for open-water racing where you can\'t reset every 100m. The pace bump is a response to Week 5\'s 100s landing comfortably; targets are flexible, hit slower if a set feels rough.'
          }]
        },
        {
          id: 'thu', day: 'Thu', date: '9 Jul',
          name: 'Rest', meta: 'No structured training', rest: true,
          sessions: [{
            name: 'Rest', meta: 'Usual rest day',
            headline: 'Thursday rest — protects the Sat/Sun double',
            warmUp: '—',
            mainSet: 'No structured training. Optional mobility or foam roll.',
            focus: 'Sleep, hydration, fuelling — particularly before Saturday\'s long run.',
            paces: [],
            considerations: [
              'Optional 15–20 min mobility if you feel stiff from Mon/Tue',
              'Don\'t sneak in extra easy work — Thursday rest is what allows Sat/Sun quality'
            ],
            importance: 'The rest day before Saturday\'s quality run is non-negotiable. Hard run on tired legs is the fastest way to a tendon issue.'
          }]
        },
        {
          id: 'fri', day: 'Fri', date: '10 Jul',
          name: 'Rest', meta: 'True rest — protects Sat', rest: true,
          sessions: [{
            name: 'Rest', meta: 'True rest day',
            headline: 'Rest day — 2 quality runs this week means Friday matters',
            warmUp: '—',
            mainSet: 'No structured training. Walking, casual movement fine.',
            focus: 'Recovery for Saturday\'s long + tempo. Sleep, food, hydration.',
            paces: [],
            considerations: [
              'Fri normally optional — this week it\'s a true rest because you\'ve added Monday quality',
              'Optional 15–20 min mobility if you feel stiff — no running',
              "Sat's long + 5 km tempo is the second quality of the week — protect it"
            ],
            importance: 'Two quality run sessions in a week (Mon + Sat) means the recovery day between them needs to be real. Optional-easy Friday works when the week has one quality; two qualities need honest rest.'
          }]
        },
        {
          id: 'sat', day: 'Sat', date: '11 Jul',
          name: 'Long run + tempo finish', meta: '12 km · 65 min',
          sessions: [{
            name: 'Long run + 5km tempo finish', meta: '12 km · 65 min',
            headline: 'Long run with an extended 5 km tempo finish — main run quality',
            warmUp: 'First 1–2 km deliberately slow — HR rises naturally to easy zone.',
            mainSet: [
              '7 km easy at 4:45–5:00 /km (HR <150) — settle in, no chasing pace',
              '5 km at 4:10–4:20 /km tempo (HR 155–165) — marathon-pace effort, comfortably hard but conversational in bursts'
            ],
            focus: 'Tempo extends from 3 km (last week) to 5 km — the same effort held longer. Don\'t drop the pace, hold the effort.',
            paces: ['Easy: 4:45–5:00 /km', 'Tempo: 4:10–4:20 /km', 'Tempo HR: 155–165'],
            considerations: [
              'Last week\'s 3 km tempo landed — 5 km at the same pace is the natural progression',
              'Even effort > faster start — first km of tempo should feel almost too easy',
              'Bail rule: 2 km into tempo and it feels wrong, run the rest easy',
              'Weekend flex: if partner has a long run planned Sat, join her for the easy 7 km and add the tempo alone — or swap this session to Sunday and shift the bike',
              'Eat 1–2 hours before'
            ],
            importance: "Saturday's long run is your primary run quality slot. 5 km tempo is the sustained aerobic-power stimulus — the ceiling for how fast you can hold marathon pace lifts here. Progressing tempo distance is safer than progressing pace at this stage."
          }]
        },
        {
          id: 'sun', day: 'Sun', date: '12 Jul',
          name: 'Long bike + 2×15 SS + brick', meta: '2:15 + 15 min · ~55 km',
          sessions: [
            {
              name: 'Long bike — 2 × 15 sweet spot', meta: '2:15 · ~55 km',
              headline: 'Long ride with two 15 min sweet spot blocks — bike intensity progression',
              warmUp: '15 min easy spinning, building from very easy to steady Z2 in the final 5 min.',
              mainSet: [
                '30 min steady Z2 — RPE 3–4, HR 130–145',
                '15 min sweet spot — RPE 6–7, HR 145–155',
                '10 min easy spin recovery',
                '15 min sweet spot — RPE 6–7, HR 145–155 (aim to hit the same power/HR as the first block)',
                '35 min steady Z2 — settle back into aerobic',
                '5 min cool-down spin'
              ],
              focus: 'Second sweet spot block is the meaningful one — the goal is holding the same output on the second one as the first. If block 2 drops significantly, block 1 was too hard.',
              paces: ['Z2: RPE 3–4, HR 130–145', 'Sweet spot: RPE 6–7, HR 145–155'],
              considerations: [
                'Building from 1 × 15 (Week 5) to 2 × 15 sweet spot — same block, doubled',
                'Even effort across both blocks > pushing block 1',
                'Fuel: 40–50 g carbs/hour after the first 60 min — you\'re working now, not just riding',
                'If quads feel hammered from Sat\'s long run, hold sweet spots at RPE 6 not 7 — or drop to 1 × 15 and log it',
                'Weekend flex: if partner has a long ride, join her for the aerobic sections and slot the two SS blocks in when she\'s taking a coffee stop — or swap the whole session for her ride and I\'ll adjust',
                'Next progression (Week 7 or 8): 2 × 20 sweet spot'
              ],
              importance: 'Sweet spot is where bike FTP grows without the recovery cost of full threshold work. Two 15 min blocks is the standard first proper progression — trains aerobic power and tolerance to sustained effort. Bike intensity on Sunday keeps the run schedule uncomplicated.'
            },
            {
              name: 'Brick run', meta: '15 min easy off the bike',
              headline: 'Short easy run straight off the bike — neuromuscular only',
              warmUp: 'Straight into running.',
              mainSet: '15 min easy off the bike at conversational pace.',
              focus: 'Teaching the legs to run on cycling-loaded quads. Turnover, not pace.',
              paces: ['5:00–5:30 /km', 'RPE 3'],
              considerations: [
                'Legs will feel weird for the first 5 min — that\'s the point',
                'Don\'t chase pace — neuromuscular only',
                'Skip if quads are cooked from the second SS block — protect the bike investment'
              ],
              importance: "Brick runs train the bike-to-run transition. Even a short one teaches the pattern. Building the brick run gradually — 15 min now, will extend to 20–25 min as sweet spot work stabilises."
            }
          ]
        }
      ]
    },

    // ================================================================
    // WEEK 7 — 10K build begins (13–19 July 2026)
    // First week of the run-focused template targeting sub-37 10K in Jan.
    // Thu quality slot introduced. S&C ghosted to optional home work.
    // ================================================================
    {
      id: 'w07',
      number: 7,
      title: '10K build — Thu quality intro',
      dateRange: '13–19 July',
      year: 2026,
      todayId: 'mon',
      stats: {
        runKm: '~26 km',
        bikeKm: '~50 km',
        swimM: '~2100m',
        totalHours: '~7:00'
      },
      focusHtml: 'First week of the <strong>sub-37 10K build</strong>. <strong>Adjusted for lighter Week 6</strong> — Monday football off so easy run + optional S&amp;C (not a repeat threshold), Sat tempo trimmed 5 → 3 km, Sun bike back to 1 × 15 SS. <strong>Thu 4 × 1 km threshold at 3:55–4:00/km stays the main session</strong> — bank this one. Solo weekend so Sat/Sun are yours to hit.',
      days: [
        {
          id: 'mon', day: 'Mon', date: '13 Jul',
          name: 'Easy run + optional home S&C', meta: '6 km + 30 min',
          sessions: [{
            name: 'Easy run + optional home S&C', meta: '6 km · 35 min + optional S&C',
            headline: 'Football off — easy aerobic to re-set after last week\'s off-feeling week',
            warmUp: 'First km deliberately slow — let HR settle. If legs feel dead by 2 km, cut it short without guilt.',
            mainSet: '6 km continuous at easy aerobic pace — conversational throughout.',
            coolDown: 'Last 500m drop to walk, 3 min walking after. Then optional home S&C: 3 rounds of 12 squats / 8 push-ups / 10 reverse lunges / 8 single-leg RDLs / 30s plank.',
            focus: 'Deliberately not a repeat of last week\'s missed threshold. Easy today protects Thursday\'s quality, which is the main session of the week.',
            paces: ['4:50–5:10 /km', 'HR <150', 'RPE 3'],
            considerations: [
              'Not chasing quality today — last week\'s "off" feeling is a real signal',
              'If legs feel genuinely fresh and you want quality, swap to Fartlek 6×2min via the swap button',
              'Home S&C is optional bonus — skip if legs still feel heavy',
              'Thursday\'s 4×1km is the priority quality this week — protect it'
            ],
            importance: "Last Monday's threshold didn't happen because the engine wasn't ready. Repeating the same prescription today would likely produce the same outcome. Easy + optional S&C banks a session, keeps consistency, and leaves the tank for Thursday. If you feel great, the swap library is one tap away."
          }]
        },
        {
          id: 'tue', day: 'Tue', date: '14 Jul',
          name: 'Easy run', meta: '8 km · 40 min',
          sessions: [{
            name: 'Easy run', meta: '8 km · 40 min',
            headline: 'Aerobic base — building week-on-week',
            warmUp: 'First km deliberately slow — HR settles.',
            mainSet: '8 km continuous at easy aerobic pace.',
            coolDown: 'Last 500m drop to a walk — 3–5 min of walking after helps HR come down properly and starts recovery for Thursday.',
            focus: 'Conversational. This is aerobic engine building, not a session to push.',
            paces: ['4:50–5:10 /km', 'HR <150', 'RPE 3'],
            considerations: [
              'Up 1 km from last week\'s 7 km',
              'If football left legs trashed, drop to 6 km',
              'No strides, no tempo — save the legs for Thursday quality',
              'Optional 15–20 min home lower work after if fancied — not required'
            ],
            importance: 'Tue easy is the aerobic base session. Weekly volume creeps up slowly — 7 → 8 → 9 km over the coming weeks. The build to 10K race fitness lives in these easy km more than in the interval sessions.'
          }]
        },
        {
          id: 'wed', day: 'Wed', date: '15 Jul',
          name: 'Swim — speed/form', meta: '2100m · 55 min',
          sessions: [{
            name: 'Swim — speed/form (Type C)', meta: '2100m · 55 min',
            headline: 'Third rotation — sharper 50s and descending 100s',
            warmUp: [
              '200m easy freestyle',
              '100m kick with board',
              '4 × 50m as 25 drill / 25 swim'
            ],
            mainSet: [
              '10 × 50m at 1:38–1:42 pace with 20s rest — sharp, controlled speed reps',
              '100m easy between blocks',
              '4 × 100m descending (start at 1:47, finish at 1:40) with 30s rest — each 100 slightly faster than the last',
              '100m easy',
              '4 × 50m at 1:38–1:42 with 25s rest — last block, hold form as fatigue builds'
            ],
            coolDown: '200m easy freestyle at 2:00–2:10 /100m — mixing strokes fine (backstroke, breaststroke). Focus on long, easy strokes to flush the arms.',
            focus: 'Speed is about turnover and clean catch, not muscling. 50s should feel sharp but sustainable — leave a rep in the tank.',
            paces: ['Speed: 1:38–1:42 /100m', 'Descending 100s: 1:47 → 1:40', 'Easy: 1:55–2:05 /100m'],
            considerations: [
              'Third session in the rotation — speed/form (Type C)',
              'Descending 100s teach pace control — if you go too fast on rep 1, rep 4 won\'t descend',
              'Count strokes on the 50s — good speed comes with clean, powerful strokes, not thrashing',
              'Week 8 = Type D (tri pace). Then rotate back to A.'
            ],
            importance: 'Speed/form work develops the top end of the swim range and refines the catch under load. Even for triathlon (where you never sprint), speed work teaches the stroke to be efficient — which is what matters at every pace.'
          }]
        },
        {
          id: 'thu', day: 'Thu', date: '16 Jul',
          name: 'Run quality — threshold', meta: '8 km · 45 min',
          sessions: [{
            name: 'Threshold reps — 4 × 1km', meta: '8 km · 45 min',
            headline: 'First threshold session of the 10K build — re-introducing what you handled in Week 4',
            warmUp: [
              '15 min easy jog at 5:00–5:15/km — deliberately slow first 5 min',
              '4 × 100m strides on a flat stretch — build to fast, not sprints'
            ],
            mainSet: [
              '1 km at 3:55–4:00/km — controlled hard, RPE 7',
              '90s easy jog recovery — HR drops to <145',
              '1 km at 3:55–4:00/km — same effort as rep 1',
              '90s easy jog recovery',
              '1 km at 3:55–4:00/km — hold form, don\'t chase pace',
              '90s easy jog recovery',
              '1 km at 3:55–4:00/km — finish strong but controlled'
            ],
            coolDown: '10 min easy jog at 5:00–5:15/km — HR drops back to Z2 before you stop. Do not stop at the end of the last rep; keep moving for at least 5 min.',
            focus: 'Even effort across all 4 reps. Three-to-four word sentences only. First rep should feel almost too easy — that means the pace is right.',
            paces: ['Reps: 3:55–4:00 /km', 'Recovery: 90s jog', 'HR 165–172'],
            considerations: [
              'You held 4 × 5 min at 4:00/km clean in Week 4 — this is the same pace, slightly shorter reps, more recoveries',
              'Even effort > faster start — first rep should feel sustainable',
              'HR should recover to <145 between reps',
              'Bail rule: if rep 1 already feels wrong, do 3 × 1km instead',
              'Sub-37 pathway: this session progresses to 5 × 1km, then 6 × 1km, then 3 × 2km, then hills, then VO2 — 20+ week arc'
            ],
            importance: 'Threshold reps are where the 10K race pace ceiling lifts. For sub-37 you need to hold 3:42/km for 10 km — training at 3:55–4:00 makes race pace feel easier. This session is the load-bearing weekly stimulus of the 10K build.'
          }]
        },
        {
          id: 'fri', day: 'Fri', date: '17 Jul',
          name: 'Rest or 30 min easy', meta: 'Optional easy', rest: true,
          sessions: [{
            name: 'Optional easy run OR rest', meta: '30 min · optional',
            headline: 'Recovery day after Thursday quality — rest or shake-out only',
            warmUp: '—',
            mainSet: '30 min easy jog if legs feel good, or full rest.',
            focus: 'Recovery. If Thursday reps hit hard, take the rest.',
            paces: ['5:00–5:30 /km if running', 'RPE 2'],
            considerations: [
              'Friday is the flex day — no expectation',
              'If Thursday reps landed harder than expected, take the rest',
              'Short shake-out is fine if legs feel fresh — but easy only, no strides',
              'Saturday long+tempo is the second quality session — protect it'
            ],
            importance: 'Two quality run sessions per week (Thu + Sat) means Friday recovery matters. This is what changed from the old template — Friday is now genuinely optional, not "should but often skipped".'
          }]
        },
        {
          id: 'sat', day: 'Sat', date: '18 Jul',
          name: 'Long run + short tempo', meta: '12 km · 65 min',
          sessions: [{
            name: 'Long run + 3km tempo finish', meta: '12 km · 65 min',
            headline: 'Long run with modest tempo finish — dialled back from 5 → 3 km after lighter Week 6',
            warmUp: 'First 1–2 km deliberately slow — HR rises naturally.',
            mainSet: [
              '9 km easy at 4:45–5:00 /km (HR <150) — settle in',
              '3 km at 4:10–4:20 /km tempo (HR 155–165) — marathon-pace effort, comfortably hard'
            ],
            coolDown: 'Do NOT stop at the end of the tempo — jog 5 min easy at 5:00–5:30 /km to bring HR down. Walk 5 min after. Refuel within 20 min.',
            focus: 'Trimmed tempo distance to 3 km — a moderate return to Sat quality after a lighter week. Downgrade to full easy if legs feel off from Thu threshold.',
            paces: ['Easy: 4:45–5:00 /km', 'Tempo: 4:10–4:20 /km', 'Tempo HR: 155–165'],
            considerations: [
              'Tempo trimmed 5 → 3 km given Week 6 was lighter than planned',
              'Downgrade rule: if legs feel off after Thu threshold, drop tempo entirely and run the 12 km easy',
              'Second quality of the week after Thu — this one is optional if Thu drained you',
              'No partner training this weekend so this is yours to hit or bail'
            ],
            importance: "Sat long trains tempo tolerance with cumulative fatigue — different stimulus to Thu's fresh-legs threshold. Modest tempo distance protects against the same pattern as Week 6 where quality got skipped altogether."
          }]
        },
        {
          id: 'sun', day: 'Sun', date: '19 Jul',
          name: 'Long bike + 1×15 SS + brick', meta: '2:00 + 15 min · ~50 km',
          sessions: [
            {
              name: 'Long bike — 1 × 15 sweet spot', meta: '2:00 · ~50 km',
              headline: 'Dialled back to 1 × 15 SS after lighter Week 6 — bike waits behind the run block',
              warmUp: '15 min easy spinning, building from very easy to Z2.',
              mainSet: [
                '40 min steady Z2 — RPE 3–4, HR 130–145',
                '15 min sweet spot — RPE 6–7, HR 145–155',
                '5 min easy spin recovery',
                '45 min steady Z2',
                '5 min cool-down spin'
              ],
              coolDown: '5 min easy spin at RPE 2 — legs flush before you dismount. Do NOT skip this if you\'re doing the brick run.',
              focus: 'One sweet spot block only this week — the second block waits until Sat + Thu quality land cleanly. Run is priority.',
              paces: ['Z2: RPE 3–4, HR 130–145', 'Sweet spot: RPE 6–7, HR 145–155'],
              considerations: [
                'Dropped 2 × 15 → 1 × 15 given Week 6 was lighter and this Sat has quality',
                'No partner ride this weekend — this is yours',
                'Fuel: 30–40 g carbs/hour after 60 min',
                'If Sat tempo was hard, drop SS to Z2-only and log a clean ride',
                'Bike progression resumes next week if this Thu + Sat both land clean'
              ],
              importance: 'Bike supports the run block — not competing with it. Holding steady this week protects the two run qualities. The 2 × 15 SS returns as soon as the run schedule stabilises.'
            },
            {
              name: 'Brick run', meta: '15 min easy off the bike',
              headline: 'Short easy brick — neuromuscular only',
              warmUp: 'Straight into running.',
              mainSet: '15 min easy off the bike at conversational pace.',
              coolDown: 'Walk 5 min after — the brick was already short, so no formal jog cool-down needed. Refuel within 20 min.',
              focus: 'Teaching the legs to run on cycling-loaded quads.',
              paces: ['5:00–5:30 /km', 'RPE 3'],
              considerations: [
                'Skip if legs are cooked from Sat + Sun SS blocks',
                'Don\'t chase pace — neuromuscular only',
                'Brick trains the transition, doesn\'t train fitness'
              ],
              importance: 'Bricks teach the bike-to-run transition. Even short ones matter. Keep them light while run volume ramps.'
            }
          ]
        }
      ]
    },

    // ================================================================
    // WEEK 8 — Consolidate, travel-adjusted (20–26 July 2026)
    // Swim moves to Tue, full rest Wed (travel). Thu holds 5×1km.
    // Sat tempo returns (4 km). Sun bike gets 2×15 SS — contained
    // intensity after last week's overcooked ride. W9 is a down week.
    // ================================================================
    {
      id: 'w08',
      number: 8,
      title: 'Consolidate — travel-adjusted',
      dateRange: '20–26 July',
      year: 2026,
      todayId: 'mon',
      stats: {
        runKm: '~29 km',
        bikeKm: '~55 km',
        swimM: '~2000m',
        totalHours: '~7:30'
      },
      focusHtml: 'Consolidation week with travel baked in: <strong>swim moves to Tuesday</strong> (Type D — includes an 800m benchmark TT), <strong>Wednesday is full rest</strong>. Thu holds 5 × 1 km — own last week\'s jump before building further. <strong>Sat tempo returns (4 km)</strong> after two quiet Saturdays. Sun bike gets the <strong>2 × 15 sweet spot</strong> you clearly wanted — intensity lives in the blocks, everything else honest Z2. Week 9 is a planned down week, so land this one and back off next.',
      days: [
        {
          id: 'mon', day: 'Mon', date: '20 Jul',
          name: 'Football', meta: '60 min',
          sessions: [{
            name: 'Football', meta: '60 min · work fixture',
            headline: 'Weekly 5-a-side — the Monday anaerobic dose',
            warmUp: 'Active warm-up before kick-off: skips, lateral shuffles, a few accelerations. HR up before the first sprint, not during it.',
            mainSet: '60 min 5-a-side football.',
            coolDown: 'Walk 5 min after the final whistle, then stretch calves, hip flexors, adductors, hamstrings — 10 min now saves Tuesday\'s tightness.',
            focus: 'Sprints, change of direction, reactive movement. The week\'s neuromuscular work.',
            paces: ['RPE 6–8 in bursts', 'HR variable'],
            considerations: [
              'No additional run quality on Mondays — football is the quality',
              'Optional 20 min home upper-body work after if you fancy it — not prescribed',
              'Legs were heavy at the end of last week — if they still feel flat tonight, play smart, not max'
            ],
            importance: 'Football covers the sprint/agility stimulus that would otherwise cost a run session. With Thursday holding 5 × 1 km, keep tonight fun rather than flat-out.'
          }]
        },
        {
          id: 'tue', day: 'Tue', date: '21 Jul',
          name: 'Swim — tri pace + 800m TT', meta: '2000m · 55 min',
          sessions: [{
            name: 'Swim — tri pace (Type D) with 800m TT', meta: '2000m · 55 min',
            headline: 'Benchmark session — 800m time trial plus race-pace 200s',
            warmUp: [
              '200m easy freestyle',
              '100m kick with board',
              '2 × 50m build to race pace with 20s rest'
            ],
            mainSet: [
              '800m TIME TRIAL — sustained steady effort, aim 1:43–1:47 /100m. Even pacing: first 100 should feel controlled, not fast',
              'LOG THE TIME — this is the benchmark. Old PB is 14:30; current fitness suggests 13:45–14:00 is on',
              '200m very easy recovery',
              '4 × 200m at race pace (1:43–1:47 /100m) with 30s rest — hold form as fatigue builds'
            ],
            coolDown: '100m easy freestyle, long slow strokes to flush the arms.',
            focus: 'Even pacing on the TT — the classic error is a fast first 200 and a fading back half. Settle into rhythm by 100m and hold it.',
            paces: ['TT + 200s: 1:43–1:47 /100m', 'Easy: 1:55–2:05 /100m'],
            considerations: [
              'Moved from Wednesday — travel tomorrow',
              'Type D is the fourth session in the rotation — back to Type A next swim',
              'TT wants clear water — if the pool is rammed, do the 200s first and TT when a lane opens',
              'Write the 800m time in the session notes — it recalibrates all your swim zones'
            ],
            importance: 'First hard swim benchmark since the 14:30 800m baseline. The result tells us whether the pace bumps have been keeping up with your actual fitness — and race-pace 200s are the single most triathlon-specific pool work there is.'
          }]
        },
        {
          id: 'wed', day: 'Wed', date: '22 Jul',
          name: 'Rest — travel', meta: 'No training', rest: true,
          sessions: [{
            name: 'Rest — travel day', meta: 'Full rest',
            headline: 'Full rest day — travel takes the slot',
            warmUp: '—',
            mainSet: 'No structured training. Travel is its own load.',
            coolDown: '—',
            focus: 'Sleep, hydration, decent food on the road.',
            paces: [],
            considerations: [
              'Well-timed rest — it sits right before Thursday\'s quality session',
              'Optional 10–15 min stretch in the evening if you\'ve been sat travelling all day',
              'Hydrate properly — travel dehydration is what makes Thursday reps feel wooden'
            ],
            importance: 'A full rest day before threshold reps is a gift, not a loss. Thursday gets fresh legs — use them.'
          }]
        },
        {
          id: 'thu', day: 'Thu', date: '23 Jul',
          name: 'Run quality — 5 × 1 km threshold', meta: '10 km · 55 min',
          sessions: [{
            name: 'Threshold reps — 5 × 1 km', meta: '10 km · 55 min',
            headline: 'Hold last week\'s progression — own 5 reps before building to 6',
            warmUp: [
              '15 min easy jog at 5:00–5:15/km — deliberately slow first 5 min',
              '4 × 100m strides — build to fast, not sprints'
            ],
            mainSet: [
              '1 km at 3:55–4:00/km — controlled hard, RPE 7',
              '90s easy jog recovery — HR back under 145',
              '1 km at 3:55–4:00/km — same effort as rep 1',
              '90s easy jog recovery',
              '1 km at 3:55–4:00/km — hold form',
              '90s easy jog recovery',
              '1 km at 3:55–4:00/km — stay honest, no surging',
              '90s easy jog recovery',
              '1 km at 3:55–4:00/km — finish strong but controlled'
            ],
            coolDown: '10 min easy jog at 5:00–5:15/km — keep moving at least 5 min after the last rep.',
            focus: 'Consolidation, not progression. You jumped to 5 reps yourself last week — this week is about doing it again with even splits and full control. That\'s what earns 6 × 1 km.',
            paces: ['Reps: 3:55–4:00 /km', 'Recovery: 90s jog', 'HR 165–172'],
            considerations: [
              'Fresh off a full rest day — reps should feel strong',
              'Even effort across all 5 — if rep 5 is your fastest, you sandbagged; if it\'s 10s slower, you overcooked',
              'Bail rule: 4 reps if travel has flattened you',
              '6 × 1 km comes once Sat tempo is re-established alongside this'
            ],
            importance: 'The priority session of the week. Repeating 5 × 1 km cleanly cements the progression — sub-37 is built on stacking repeatable weeks, not one-off hero sessions.'
          }]
        },
        {
          id: 'fri', day: 'Fri', date: '24 Jul',
          name: 'Easy run', meta: '5 km · 30 min',
          sessions: [{
            name: 'Easy run — 5 km', meta: '5 km · 30 min',
            headline: 'Easy aerobic — covers the volume the Tuesday run usually carries',
            warmUp: 'First km deliberately slow.',
            mainSet: '5 km continuous at easy aerobic pace, conversational throughout.',
            coolDown: 'Last 500m drop to a walk, 3 min walking after.',
            focus: 'Genuine easy. This exists because Tuesday\'s easy run became the swim this week.',
            paces: ['4:50–5:10 /km', 'HR <150', 'RPE 3'],
            considerations: [
              'Skip freely if Thursday left the legs heavy — Saturday matters more',
              'No strides, no pace-chasing — Z2 shuffle is the assignment'
            ],
            importance: 'Keeps weekly run volume on the build curve (~29 km) with the Tuesday slot given to the swim. Easy km are the cheapest fitness you can buy — but not at Saturday\'s expense.'
          }]
        },
        {
          id: 'sat', day: 'Sat', date: '25 Jul',
          name: 'Long run + 4 km tempo', meta: '13 km · 70 min',
          sessions: [{
            name: 'Long run + 4 km tempo finish', meta: '13 km · 70 min',
            headline: 'The tempo returns — first Sat quality in three weeks',
            warmUp: 'First 1–2 km deliberately slow — let HR climb on its own.',
            mainSet: [
              '9 km easy at 4:45–5:00 /km (HR <150) — settle in, no pace-chasing',
              '4 km at 4:10–4:20 /km tempo (HR 155–165) — marathon-pace effort, comfortably hard'
            ],
            coolDown: 'Do NOT stop at the end of the tempo — 5 min easy jog, then 5 min walk. Refuel within 20 min.',
            focus: 'This is the session that\'s been slipping — 4 km is the honest middle between the 3 km you last hit and the 5 km the arc wants. Even effort, first tempo km should feel almost too easy.',
            paces: ['Easy: 4:45–5:00 /km', 'Tempo: 4:10–4:20 /km', 'Tempo HR: 155–165'],
            considerations: [
              'Sat tempo has been dropped two weeks running — landing it matters more than Thursday progressing',
              'Bail rule: 2 km into the tempo and it feels wrong, run the rest easy and say so at check-in',
              'No partner plans this weekend so the day is yours — morning run beats afternoon heat',
              'Eat properly 1–2 hours before'
            ],
            importance: 'Thu lifts the ceiling on fresh legs; Sat teaches you to hold pace on tired ones. Sub-37 needs both, and the Sat half of that pair is the one that\'s been missing. Getting 4 km of tempo in the bank this week re-opens the path to 5 km and then race-pace work.'
          }]
        },
        {
          id: 'sun', day: 'Sun', date: '26 Jul',
          name: 'Long bike + 2×15 SS + brick', meta: '2:15 + 15 min · ~55 km',
          sessions: [
            {
              name: 'Long bike — 2 × 15 sweet spot', meta: '2:15 · ~55 km',
              headline: 'The progression you wanted — with a deal attached',
              warmUp: '15 min easy spinning, building to Z2 in the last 5 min.',
              mainSet: [
                '30 min steady Z2 — RPE 3–4, HR 130–145 — and Z2 means Z2',
                '15 min sweet spot — RPE 6–7, HR 145–155',
                '10 min easy spin recovery',
                '15 min sweet spot — RPE 6–7, matching block 1\'s effort',
                '35 min steady Z2 — honest aerobic, no half-wheeling imaginary rivals'
              ],
              coolDown: '5 min easy spin at RPE 2 before dismounting — non-negotiable if you\'re running the brick.',
              focus: 'Last week you sent the ride harder than planned. So here\'s the deal: the intensity is sanctioned and it lives in the two 15-min blocks. Everything around them is genuinely easy. If the Z2 sections drift into tempo, the blocks come back out next week.',
              paces: ['Z2: RPE 3–4, HR 130–145', 'Sweet spot: RPE 6–7, HR 145–155'],
              considerations: [
                'Blocks matched: if block 2 can\'t hold block 1\'s output, block 1 was too hard',
                'Fuel: 40–50 g carbs/hour after the first 60 min',
                'If Saturday\'s tempo was rough, drop to 1 × 15 and bank a clean ride',
                'Week 9 is a down week — this is the last full-load Sunday before it'
              ],
              importance: 'Contained intensity beats freelanced intensity — the SS blocks train FTP properly, and the honest Z2 around them is what lets Monday football and next Thursday\'s reps happen. Heavy legs last week came from spreading effort everywhere; this structure puts it where it counts.'
            },
            {
              name: 'Brick run', meta: '15 min easy off the bike',
              headline: 'Short easy brick — neuromuscular only',
              warmUp: 'Straight into running — that\'s the point.',
              mainSet: '15 min easy off the bike at conversational pace.',
              coolDown: 'Walk 5 min. Refuel within 20 min.',
              focus: 'Turnover on cycling-loaded quads. Not pace, not HR.',
              paces: ['5:00–5:30 /km', 'RPE 3'],
              considerations: [
                'Skip if the second SS block emptied the legs',
                'First 5 min will feel weird — that is the training'
              ],
              importance: 'Keeps the bike-to-run pattern ticking over while the run block builds.'
            }
          ]
        }
      ]
    },

    // ================================================================
    // WEEK 9 — Down week + restart (27 Jul – 2 Aug 2026)
    // Week 8 mostly didn't happen after Tue (life, not injury) — restarted
    // Mon 27 with an unplanned 9km easy run. This lands right on top of
    // the down week that was already scheduled, so no extra pull-back
    // needed: reduced quality, no tempo, no bike SS, easy volume only.
    // ================================================================
    {
      id: 'w09',
      number: 9,
      title: 'Down week + restart',
      dateRange: '27 Jul – 2 Aug',
      year: 2026,
      todayId: 'tue',
      stats: {
        runKm: '~27 km',
        bikeKm: '~40 km',
        swimM: '~1800m',
        totalHours: '~6:00'
      },
      focusHtml: 'Planned down week, and it lands right after a disrupted one — good timing. Week 8 stopped after Tuesday for life reasons, not injury; no pattern, no action needed beyond noting it. <strong>Reduced load across the board</strong>: Thu quality trims to 3 × 1 km, Sat drops the tempo (easy long only), Sun bike is Z2-only (no sweet spot blocks). One goal this week — land it clean and arrive at Week 10 ready to build again.',
      days: [
        {
          id: 'mon', day: 'Mon', date: '27 Jul',
          name: 'Easy run — restart', meta: '9 km · 50 min',
          sessions: [{
            name: 'Easy run — restart', meta: '9 km · 50 min',
            headline: 'Already done — logged here for the record',
            warmUp: 'First km deliberately slow.',
            mainSet: '9 km continuous at easy aerobic pace.',
            coolDown: 'Walk a few minutes after, refuel normally.',
            focus: 'Getting back into rhythm after a disrupted week. Nothing wrong with jumping straight back to 9 km.',
            paces: ['4:50–5:10 /km', 'HR <150', 'RPE 3'],
            considerations: [
              'Self-directed — a good instinct after five days off',
              'Tap this complete in the app if you want it on the record'
            ],
            importance: 'One easy run is the right way back in after an unplanned gap. No ramp-up drama needed for a 5-day break.'
          }]
        },
        {
          id: 'tue', day: 'Tue', date: '28 Jul',
          name: 'Rest or light optional', meta: '20–30 min · optional', rest: true,
          sessions: [{
            name: 'Rest or light optional movement', meta: '20–30 min optional',
            headline: 'Deliberately light — yesterday\'s run covered today\'s aerobic need',
            warmUp: '—',
            mainSet: 'Full rest, or 20–30 min easy spin / walk / mobility if you feel like moving.',
            coolDown: '—',
            focus: 'No training debt to repay. This is a genuinely free day.',
            paces: ['RPE 1–2 if moving at all'],
            considerations: [
              'Swim moves back to its normal Wednesday slot this week — no rush today',
              'Skip entirely with zero guilt'
            ],
            importance: 'Down weeks work by having easy days that are actually easy. Yesterday\'s run already re-opened the week — today just holds the line.'
          }]
        },
        {
          id: 'wed', day: 'Wed', date: '29 Jul',
          name: 'Swim — technique + aerobic', meta: '1800m · 45 min',
          sessions: [{
            name: 'Swim — technique + aerobic (Type A, lighter)', meta: '1800m · 45 min',
            headline: 'Back to the normal Wednesday slot — reduced volume for the down week',
            warmUp: [
              '200m easy freestyle',
              '100m kick with board',
              '100m build to moderate pace'
            ],
            mainSet: [
              '2 × 50m front sculling with 20s rest — re-groove the catch',
              '2 × 50m catch-up drill with 20s rest',
              '6 × 100m at 1:42–1:47 with 20s rest — steady, no need to chase last week\'s TT pace',
              '200m easy cool-down'
            ],
            coolDown: '—',
            focus: 'Easy technique week. Last Tuesday\'s TT was the hard swim — this one is recovery for the stroke.',
            paces: ['Main: 1:42–1:47 /100m', 'Easy: 1:55–2:05 /100m'],
            considerations: [
              'Trimmed from the usual 1900–2400m for the down week',
              'If you logged last Tuesday\'s 800m TT time, that number now sets your swim zones — flag it at check-in if it moved things'
            ],
            importance: 'A lighter technique swim lets the week absorb load from the run/bike side without adding more.'
          }]
        },
        {
          id: 'thu', day: 'Thu', date: '30 Jul',
          name: 'Run quality — 3 × 1 km threshold', meta: '7 km · 40 min',
          sessions: [{
            name: 'Threshold reps — 3 × 1 km', meta: '7 km · 40 min',
            headline: 'Trimmed quality for the down week — same pace, fewer reps',
            warmUp: [
              '12 min easy jog at 5:00–5:15/km',
              '4 × 100m strides — build to fast, not sprints'
            ],
            mainSet: [
              '1 km at 3:55–4:00/km — controlled hard, RPE 7',
              '90s easy jog recovery',
              '1 km at 3:55–4:00/km — same effort',
              '90s easy jog recovery',
              '1 km at 3:55–4:00/km — finish controlled'
            ],
            coolDown: '8 min easy jog — keep moving, don\'t stop cold.',
            focus: 'Same pace band you\'ve been holding, just 3 reps instead of 5 — the down week trims volume, not intensity.',
            paces: ['Reps: 3:55–4:00 /km', 'Recovery: 90s jog', 'HR 165–172'],
            considerations: [
              'Keeps the threshold habit alive without adding to the week\'s load',
              'Bail rule: 2 reps if legs still feel like last week\'s disruption',
              'Back to 5–6 reps next week once this down week is banked'
            ],
            importance: 'Down weeks hold intensity and cut volume — this is exactly that. Skipping quality entirely would lose feel for the pace; 3 reps keeps it sharp cheaply.'
          }]
        },
        {
          id: 'fri', day: 'Fri', date: '31 Jul',
          name: 'Rest', meta: 'No structured training', rest: true,
          sessions: [{
            name: 'Rest', meta: 'Usual rest/optional day',
            headline: 'Rest day',
            warmUp: '—',
            mainSet: 'No structured training. Optional 20 min mobility.',
            coolDown: '—',
            focus: 'Sleep, hydration, food.',
            paces: [],
            considerations: ['Protects Saturday\'s long run'],
            importance: 'Down week or not, the rest day before the weekend still matters.'
          }]
        },
        {
          id: 'sat', day: 'Sat', date: '1 Aug',
          name: 'Long easy — no tempo', meta: '11 km · 60 min',
          sessions: [{
            name: 'Long easy run — 11 km', meta: '11 km · 60 min',
            headline: 'Pure aerobic long run — tempo sits out this week',
            warmUp: 'First 1–2 km deliberately slow.',
            mainSet: '11 km continuous at easy aerobic pace — no quality finish.',
            coolDown: 'Walk 5 min after. Refuel within 20 min.',
            focus: 'Full easy. The tempo work resumes next week once this down week has done its job.',
            paces: ['4:45–5:00 /km', 'HR <150', 'RPE 3–4'],
            considerations: [
              'No tempo finish this week — deliberate, not a downgrade',
              'This is the one week where "just get the distance in" is the whole assignment'
            ],
            importance: 'Down weeks need a genuinely easy long run, not a quieter version of a hard one. This is where the previous three weeks of building actually get absorbed.'
          }]
        },
        {
          id: 'sun', day: 'Sun', date: '2 Aug',
          name: 'Long bike — Z2 only', meta: '1:30 · ~40 km',
          sessions: [{
            name: 'Long bike — Z2 only, no SS', meta: '1:30 · ~40 km',
            headline: 'Pure aerobic ride — sweet spot sits out this week too',
            warmUp: '10 min easy building to Z2.',
            mainSet: '1:10 steady Z2 — RPE 3–4, HR 130–145, no intensity blocks.',
            coolDown: '10 min easy spin.',
            focus: 'Genuinely easy. No brick this week either — full recovery day for the legs.',
            paces: ['RPE 3–4', 'HR 130–145'],
            considerations: [
              'No sweet spot blocks this week — they resume in Week 10',
              'No brick run today — the whole point of a down week is a full stand-down',
              'Shorter than the usual 2:00–2:15 — that\'s intentional'
            ],
            importance: 'The down week only works if every session actually backs off. A Z2-only ride with no brick closes the week having asked nothing hard of the legs since Thursday.'
          }]
        }
      ]
    },

    // ================================================================
    // WEEK 10 — Build resumes (3–9 Aug 2026)
    // Down week done (Wed swim + Sat run missed, Sun bike + bonus brick
    // done). Football off Monday again. Thu holds at 5x1km to re-confirm
    // before 6. Sat tempo returns (3km) — hasn't landed in ~4 weeks, worth
    // treating gently rather than jumping distance. Sun SS resumes at
    // 1x15 (last validated block was Week 7 — don't assume 2x15 holds).
    // ================================================================
    {
      id: 'w10',
      number: 10,
      title: 'Build resumes',
      dateRange: '3–9 August',
      year: 2026,
      todayId: 'mon',
      stats: {
        runKm: '~30 km',
        bikeKm: '~50 km',
        swimM: '~1900m',
        totalHours: '~6:30'
      },
      focusHtml: 'Build resumes after the down week. <strong>Thu holds at 5 × 1 km</strong> — re-confirming the progression in a normal week before pushing to 6. <strong>Sat tempo returns at 3 km</strong> — it hasn\'t actually landed since Week 6, so this is a reset rather than a continuation; land this cleanly before extending it again. <strong>Sun sweet spot returns at 1 × 15</strong> (not 2 × 15 — that block was never re-validated after Week 7). Monday adjusted for no football.',
      days: [
        {
          id: 'mon', day: 'Mon', date: '3 Aug',
          name: 'Easy run + optional home S&C', meta: '6 km + optional',
          sessions: [{
            name: 'Easy run + optional home S&C', meta: '6 km · 35 min + optional S&C',
            headline: 'Football off — easy aerobic, not a repeat of Thursday\'s quality',
            warmUp: 'First km deliberately slow.',
            mainSet: '6 km continuous at easy aerobic pace, conversational throughout.',
            coolDown: 'Last 500m drop to walk. Then optional: 3 rounds of 12 squats / 8 push-ups / 10 reverse lunges / 8 single-leg RDLs / 30s plank.',
            focus: 'Easy only. Thursday is this week\'s quality session — no need to double up on Monday.',
            paces: ['4:50–5:10 /km', 'HR <150', 'RPE 3'],
            considerations: [
              'Football off again this week — same pattern as recent weeks',
              'Home S&C optional bonus, skip if not in the mood',
              'Swap to fartlek via the app if legs feel genuinely fresh and you want more — otherwise easy is the right call'
            ],
            importance: 'Keeps Monday\'s aerobic contribution without competing with Thursday, which is the session actually carrying this week\'s progression test.'
          }]
        },
        {
          id: 'tue', day: 'Tue', date: '4 Aug',
          name: 'Easy run', meta: '7 km · 40 min',
          sessions: [{
            name: 'Easy run', meta: '7 km · 40 min',
            headline: 'Aerobic base — normal Tuesday slot',
            warmUp: 'First km deliberately slow.',
            mainSet: '7 km continuous at easy aerobic pace.',
            coolDown: 'Last 500m drop to walk.',
            focus: 'Conversational. Nothing fancy — this is base-building, not a session to push.',
            paces: ['4:50–5:10 /km', 'HR <150', 'RPE 3'],
            considerations: [
              'Back to the normal weekly rhythm',
              'No strides, no pace-chasing — save it for Thursday'
            ],
            importance: 'Easy aerobic volume is what makes the harder sessions later in the week possible.'
          }]
        },
        {
          id: 'wed', day: 'Wed', date: '5 Aug',
          name: 'Swim — technique + aerobic', meta: '1900m · 50 min',
          sessions: [{
            name: 'Swim — technique + aerobic (Type A)', meta: '1900m · 50 min',
            headline: 'Back to the pool after last week\'s miss',
            warmUp: [
              '200m easy freestyle',
              '100m kick with board',
              '100m build to moderate pace'
            ],
            mainSet: [
              '2 × 50m front sculling with 20s rest',
              '2 × 50m single-arm freestyle with 20s rest',
              '2 × 50m catch-up drill with 20s rest',
              '8 × 100m at 1:42–1:47 with 20s rest',
              '4 × 50m at 1:38–1:42 with 30s rest'
            ],
            coolDown: '200m easy freestyle, mixing strokes.',
            focus: 'Feel the catch. No pressure to chase the 800m TT pace today — this is technique maintenance.',
            paces: ['Main: 1:42–1:47 /100m', 'Speed: 1:38–1:42 /100m', 'Easy: 1:55–2:05 /100m'],
            considerations: [
              'Missed last week — no drama, just get back in',
              'Bring a kickboard',
              'Next Type D benchmark (with an 800m TT) is a few weeks out — this one is just maintenance'
            ],
            importance: 'One missed swim is a non-issue on its own; the pattern only matters if it repeats. Getting back in cleanly this week closes the loop.'
          }]
        },
        {
          id: 'thu', day: 'Thu', date: '6 Aug',
          name: 'Run quality — 5 × 1 km threshold', meta: '10 km · 55 min',
          sessions: [{
            name: 'Threshold reps — 5 × 1 km', meta: '10 km · 55 min',
            headline: 'Re-confirm 5 reps in a normal week before building to 6',
            warmUp: [
              '15 min easy jog at 5:00–5:15/km — deliberately slow first 5 min',
              '4 × 100m strides — build to fast, not sprints'
            ],
            mainSet: [
              '1 km at 3:55–4:00/km — controlled hard, RPE 7',
              '90s easy jog recovery — HR back under 145',
              '1 km at 3:55–4:00/km — same effort as rep 1',
              '90s easy jog recovery',
              '1 km at 3:55–4:00/km — hold form',
              '90s easy jog recovery',
              '1 km at 3:55–4:00/km — stay honest, no surging',
              '90s easy jog recovery',
              '1 km at 3:55–4:00/km — finish strong but controlled'
            ],
            coolDown: '10 min easy jog at 5:00–5:15/km — keep moving at least 5 min after the last rep.',
            focus: 'You self-progressed to 5 reps three weeks ago but it\'s never been retested in a clean, normal week since (Week 8 got disrupted, Week 9 was a down week at 3 reps). This is that retest.',
            paces: ['Reps: 3:55–4:00 /km', 'Recovery: 90s jog', 'HR 165–172'],
            considerations: [
              'Same pace band you\'ve been holding — the question this week is whether 5 reps feels routine',
              'Even effort across all 5 — if rep 5 is fastest, you had more in the tank; if it fades badly, 5 is still the right number for now',
              'Bail rule: 4 reps if legs aren\'t cooperating',
              '6 × 1 km is the next step once this lands clean'
            ],
            importance: 'The priority session of the week. Sub-37 is built on repeatable weeks, not one good session three weeks ago — this confirms the progression actually holds before pushing further.'
          }]
        },
        {
          id: 'fri', day: 'Fri', date: '7 Aug',
          name: 'Rest or optional easy', meta: '30 min · optional', rest: true,
          sessions: [{
            name: 'Rest or optional easy run', meta: '30 min optional',
            headline: 'Recovery day — protects Saturday',
            warmUp: '—',
            mainSet: 'Full rest, or 30 min easy jog if legs feel good.',
            coolDown: '—',
            focus: 'Saturday\'s tempo matters this week — don\'t spend the legs today.',
            paces: ['5:00–5:30 /km if running', 'RPE 2'],
            considerations: [
              'Optional — take the rest if Thursday was hard',
              'Saturday is the session to protect'
            ],
            importance: 'Tempo is finally back on Saturday after a long absence — worth arriving fresh.'
          }]
        },
        {
          id: 'sat', day: 'Sat', date: '8 Aug',
          name: 'Long run + 3km tempo', meta: '12 km · 65 min',
          sessions: [{
            name: 'Long run + 3km tempo finish', meta: '12 km · 65 min',
            headline: 'Tempo returns — first Sat quality since Week 6',
            warmUp: 'First 1–2 km deliberately slow — let HR rise naturally.',
            mainSet: [
              '9 km easy at 4:45–5:00 /km (HR <150) — settle in, no pace-chasing',
              '3 km at 4:10–4:20 /km tempo (HR 155–165) — marathon-pace effort, comfortably hard'
            ],
            coolDown: 'Do NOT stop at the end of the tempo — 5 min easy jog, then 5 min walk. Refuel within 20 min.',
            focus: 'This is a reset, not a continuation — it\'s been almost a month since tempo actually happened. Land 3 km cleanly before thinking about extending it.',
            paces: ['Easy: 4:45–5:00 /km', 'Tempo: 4:10–4:20 /km', 'Tempo HR: 155–165'],
            considerations: [
              'Deliberately modest distance given how long it\'s been since this landed',
              'Bail rule: 2 km into the tempo and it feels wrong, run the rest easy — say so at check-in either way',
              'This is the session to protect this week, more than Thursday even'
            ],
            importance: 'Thu lifts the ceiling on fresh legs; Sat teaches you to hold pace on tired ones. The build has been getting the first half consistently but not the second — landing this closes that gap.'
          }]
        },
        {
          id: 'sun', day: 'Sun', date: '9 Aug',
          name: 'Long bike + 1×15 SS + brick', meta: '2:00 + 15 min · ~50 km',
          sessions: [
            {
              name: 'Long bike — 1 × 15 sweet spot', meta: '2:00 · ~50 km',
              headline: 'Sweet spot returns — 1 × 15, not 2 × 15',
              warmUp: '15 min easy spinning, building to Z2 in the last 5 min.',
              mainSet: [
                '40 min steady Z2 — RPE 3–4, HR 130–145',
                '15 min sweet spot — RPE 6–7, HR 145–155',
                '5 min easy spin recovery',
                '45 min steady Z2',
                '5 min cool-down spin'
              ],
              coolDown: '5 min easy spin at RPE 2 before dismounting.',
              focus: 'The last validated sweet-spot block was Week 7\'s single 15-min effort — the 2×15 from Week 8 never actually got tested. Starting from what\'s proven, not what was planned.',
              paces: ['Z2: RPE 3–4, HR 130–145', 'Sweet spot: RPE 6–7, HR 145–155'],
              considerations: [
                'One block, done properly, beats two blocks with the middle one freelanced',
                'Z2 sections should stay genuinely easy — that was the issue three weeks back',
                'Fuel: 30–40 g carbs/hour after the first 60 min',
                '2 × 15 returns next week if this lands controlled'
              ],
              importance: 'Progression should be built on what\'s actually been validated, not on intent. One clean sweet-spot block this week re-opens the door to building back up properly.'
            },
            {
              name: 'Brick run', meta: '15 min easy off the bike',
              headline: 'Short easy brick — neuromuscular only',
              warmUp: 'Straight into running.',
              mainSet: '15 min easy off the bike at conversational pace.',
              coolDown: 'Walk 5 min. Refuel within 20 min.',
              focus: 'Turnover, not pace — you clearly enjoy these, last week\'s bonus brick was a good sign.',
              paces: ['5:00–5:30 /km', 'RPE 3'],
              considerations: [
                'Skip if the SS block emptied the legs',
                'Genuinely easy — this isn\'t the place to push'
              ],
              importance: 'Keeps the bike-to-run transition pattern alive heading toward any future triathlon racing.'
            }
          ]
        }
      ]
    },

    // ================================================================
    // WEEK 11 — New standing template (10–16 Aug 2026)
    // Football is gone for good and Saturday keeps losing to real life,
    // so the two anchors that used to hold the week's shape are gone.
    // New skeleton: quality moves Thu → Tue, long+tempo moves Sat → Fri,
    // with Thu as the rest day protecting Friday. Same logic as before
    // (quality mid-week, rest, second quality, flexible weekend), just
    // shifted two days earlier. Sat is now genuinely open — OWS fits well.
    // ================================================================
    {
      id: 'w11',
      number: 11,
      title: 'New standing template',
      dateRange: '10–16 August',
      year: 2026,
      todayId: 'mon',
      stats: {
        runKm: '~29 km',
        bikeKm: '~50 km',
        swimM: '~2400m',
        totalHours: '~7:00'
      },
      focusHtml: 'New standing weekly template starting this week — football\'s gone for good and Saturday keeps losing to real life, so the week reshapes around what actually happens. <strong>Quality moves Thu → Tue</strong> (6 × 1 km, progressing off last week\'s excellent 5 × 1 km at sub-3:52). <strong>Long run + tempo moves Sat → Fri</strong>, with Thursday as the rest day protecting it. Saturday is now genuinely open — OWS is a good fit there given how well it\'s been going. This is the new default shape, not a one-off adjustment.',
      days: [
        {
          id: 'mon', day: 'Mon', date: '10 Aug',
          name: 'Easy run', meta: '7 km · 40 min',
          sessions: [{
            name: 'Easy run', meta: '7 km · 40 min',
            headline: 'Aerobic base — Monday\'s new permanent shape without football',
            warmUp: 'First km deliberately slow.',
            mainSet: '7 km continuous at easy aerobic pace, conversational throughout.',
            coolDown: 'Last 500m drop to walk.',
            focus: 'Genuinely easy. Tuesday carries this week\'s first quality — no need to add anything here.',
            paces: ['4:50–5:10 /km', 'HR <150', 'RPE 3'],
            considerations: [
              'Football\'s gone for good, so this is now just the standard Monday shape — nothing to adjust week to week',
              'Optional 15–20 min home S&C after if you fancy it — not required',
              'The swap library still has the VO2 bike option if you want more some weeks — that worked well last Monday'
            ],
            importance: 'Easy Monday protects Tuesday\'s quality, which is now the week\'s primary running session.'
          }]
        },
        {
          id: 'tue', day: 'Tue', date: '11 Aug',
          name: 'Run quality — 6 × 1 km threshold', meta: '11 km · 60 min',
          sessions: [{
            name: 'Threshold reps — 6 × 1 km', meta: '11 km · 60 min',
            headline: 'Quality moves here permanently — progressing to 6 reps off last week\'s clean 5',
            warmUp: [
              '15 min easy jog at 5:00–5:15/km — deliberately slow first 5 min',
              '4 × 100m strides — build to fast, not sprints'
            ],
            mainSet: [
              '1 km at 3:50–3:55/km — controlled hard, RPE 7',
              '90s easy jog recovery — HR back under 145',
              '1 km at 3:50–3:55/km — same effort',
              '90s easy jog recovery',
              '1 km at 3:50–3:55/km — hold form',
              '90s easy jog recovery',
              '1 km at 3:50–3:55/km — stay honest',
              '90s easy jog recovery',
              '1 km at 3:50–3:55/km — hold the effort, not just the pace',
              '90s easy jog recovery',
              '1 km at 3:50–3:55/km — finish strong but controlled'
            ],
            coolDown: '10 min easy jog at 5:00–5:15/km — keep moving at least 5 min after the last rep.',
            focus: 'Pace nudged down from 3:55–4:00 to 3:50–3:55 — you ran sub-3:52 comfortably last time, so the band moves to match. One more rep is the main progression; the tighter pace reflects where you actually are.',
            paces: ['Reps: 3:50–3:55 /km', 'Recovery: 90s jog', 'HR 165–172'],
            considerations: [
              'First week of quality on Tuesday — full week ahead to recover before Friday\'s tempo',
              'Even effort across all 6 — last week\'s reps got quicker as they went, so you have room to hold this pace steady rather than negative-split',
              'Bail rule: 5 reps if the 6th feels like a genuine reach',
              'Next progression: 3 × 2 km, once 6 × 1 km at this pace feels routine'
            ],
            importance: 'This is now the week\'s primary quality session. Landing 6 reps at a tighter pace band confirms last week\'s strong session wasn\'t a one-off — that\'s what sub-37 is actually built on.'
          }]
        },
        {
          id: 'wed', day: 'Wed', date: '12 Aug',
          name: 'Swim — endurance', meta: '2400m · 60 min',
          sessions: [{
            name: 'Swim — endurance (Type B)', meta: '2400m · 60 min',
            headline: 'Rotation continues — longer continuous chunks',
            warmUp: [
              '200m easy freestyle',
              '100m kick with board',
              '4 × 50m as 25m drill / 25m swim'
            ],
            mainSet: [
              '3 × 400m at 1:46–1:50 /100m with 45s rest — pace nudged down slightly given how strong recent swims have felt',
              '4 × 50m at 1:36–1:40 /100m with 20s rest — sharp finish'
            ],
            coolDown: '200m easy freestyle, mixing strokes.',
            focus: 'Long chunks, stable stroke count. Last Wednesday\'s 1:41 average was excellent — see if that translates to sustained 400m efforts too.',
            paces: ['Long/endurance: 1:46–1:50 /100m', 'Speed: 1:36–1:40 /100m', 'Easy: 1:55–2:05 /100m'],
            considerations: [
              'Pace bands nudged down slightly off last week\'s strong technique swim — not a full zone rewrite, just a small honest adjustment',
              'Count strokes on first/last 25 of each 400 — rising stroke count means the pace is too hot',
              'Alternative: 2 × 600m at 1:48 /100m if you\'d rather fewer, longer reps'
            ],
            importance: 'Endurance swims build the aerobic ceiling and pace discipline over race-relevant distances. Continuing the rotation keeps variety while tracking the recent fitness bump.'
          }]
        },
        {
          id: 'thu', day: 'Thu', date: '13 Aug',
          name: 'Rest', meta: 'Protects Friday', rest: true,
          sessions: [{
            name: 'Rest', meta: 'Usual rest day',
            headline: 'Rest — the buffer between Tuesday\'s quality and Friday\'s tempo',
            warmUp: '—',
            mainSet: 'No structured training. Optional 15–20 min mobility.',
            coolDown: '—',
            focus: 'This is the day that makes the new template work — the gap between Tuesday and Friday\'s hard sessions.',
            paces: [],
            considerations: [
              'Don\'t sneak in an easy run — this is what protects Friday',
              'Sleep, hydration, food'
            ],
            importance: 'Two hard running days need a genuine rest day between them, not just a cross-training day. This is that day.'
          }]
        },
        {
          id: 'fri', day: 'Fri', date: '14 Aug',
          name: 'Long run + 3km tempo', meta: '12 km · 65 min',
          sessions: [{
            name: 'Long run + 3km tempo finish', meta: '12 km · 65 min',
            headline: 'Tempo moves here permanently — landing it matters more than distance right now',
            warmUp: 'First 1–2 km deliberately slow — let HR rise naturally.',
            mainSet: [
              '9 km easy at 4:45–5:00 /km (HR <150) — settle in, no pace-chasing',
              '3 km at 4:10–4:20 /km tempo (HR 155–165) — marathon-pace effort, comfortably hard'
            ],
            coolDown: 'Do NOT stop at the end of the tempo — 5 min easy jog, then 5 min walk. Refuel within 20 min.',
            focus: 'Kept deliberately at 3 km again — this session has been missing or swapped for over a month, so the job this week is simply landing it clean, not extending it.',
            paces: ['Easy: 4:45–5:00 /km', 'Tempo: 4:10–4:20 /km', 'Tempo HR: 155–165'],
            considerations: [
              'This is now the week\'s second quality, permanently on Friday — Saturday is yours from here on',
              'Bail rule: 2 km into the tempo and it feels wrong, run the rest easy',
              'Once this lands clean two weeks running, tempo extends to 4 km'
            ],
            importance: "Tuesday lifts the ceiling on fresh legs; this teaches you to hold pace on tired ones. Both matter for sub-37, and this is the half that's been missing for over a month — the new Friday slot exists specifically to fix that."
          }]
        },
        {
          id: 'sat', day: 'Sat', date: '15 Aug',
          name: 'Flexible — no fixed session', meta: 'Your call', rest: true,
          sessions: [{
            name: 'Flexible day — OWS, easy movement, or rest', meta: 'Your call',
            headline: 'Genuinely open — this is what Saturday is now',
            warmUp: '—',
            mainSet: 'Whatever fits: open water swim, an easy short run, a walk, or full rest. No prescription this week — you said Saturday won\'t work for the long run, so nothing is expected here.',
            coolDown: '—',
            focus: 'No guilt, no bail rule needed — there\'s nothing to bail from.',
            paces: [],
            considerations: [
              'OWS has been going brilliantly recently — a great fit for this slot if it\'s on offer',
              'The long run + tempo now lives on Friday, so Saturday carries no training obligation',
              'Log whatever you end up doing so next week\'s plan accounts for it'
            ],
            importance: 'Saturday kept losing to real life for two months — rather than keep fighting that, the week is now built around it. This slot exists for whatever life or motivation offers that day.'
          }]
        },
        {
          id: 'sun', day: 'Sun', date: '16 Aug',
          name: 'Long bike + 1×15 SS + brick', meta: '2:00 + 15 min · ~50 km',
          sessions: [
            {
              name: 'Long bike — 1 × 15 sweet spot', meta: '2:00 · ~50 km',
              headline: 'Sweet spot progression resumes — kept flexible given a genuinely uncertain weekend',
              warmUp: '15 min easy spinning, building to Z2 in the last 5 min.',
              mainSet: [
                '40 min steady Z2 — RPE 3–4, HR 130–145',
                '15 min sweet spot — RPE 6–7, HR 145–155',
                '5 min easy spin recovery',
                '45 min steady Z2',
                '5 min cool-down spin'
              ],
              coolDown: '5 min easy spin at RPE 2 before dismounting.',
              focus: 'Same shape as two weeks ago — one clean block, matched effort, honest Z2 around it.',
              paces: ['Z2: RPE 3–4, HR 130–145', 'Sweet spot: RPE 6–7, HR 145–155'],
              considerations: [
                'Fully skippable this week if the weekend doesn\'t allow it — no pressure, log what actually happens',
                'Fuel: 30–40 g carbs/hour after 60 min',
                '2 × 15 returns once this lands clean twice running'
              ],
              importance: 'Bike sits behind the run priority — this resumes the thread from two weeks back without forcing it if life doesn\'t cooperate.'
            },
            {
              name: 'Brick run', meta: '15 min easy off the bike',
              headline: 'Short easy brick — only if the bike happens',
              warmUp: 'Straight into running.',
              mainSet: '15 min easy off the bike at conversational pace.',
              coolDown: 'Walk 5 min. Refuel within 20 min.',
              focus: 'Turnover, not pace.',
              paces: ['5:00–5:30 /km', 'RPE 3'],
              considerations: [
                'Skip if the bike doesn\'t happen or legs are cooked',
                'Genuinely easy'
              ],
              importance: 'Keeps the bike-to-run transition pattern alive for any future triathlon racing.'
            }
          ]
        }
      ]
    },

    // ================================================================
    // WEEK 12 — Disrupted week (17–23 Aug 2026)
    // No swim, no bike this week (equipment/pool unavailable), Tuesday
    // fully off. Wed/Thu/Fri confirmed good — run and gym only. Delayed
    // 6×1km threshold test (skipped twice: swapped to rest, then overridden
    // by an impromptu football game) finally happens here, moved to Wed.
    // Genuinely lighter week overall — losing swim + bike hours does most
    // of the work without needing to trim the run sessions themselves.
    // ================================================================
    {
      id: 'w12',
      number: 12,
      title: 'Disrupted week — run and gym only',
      dateRange: '17–23 August',
      year: 2026,
      todayId: 'mon',
      stats: {
        runKm: '~30 km',
        bikeKm: '0 km',
        swimM: '0m',
        totalHours: '~4:00'
      },
      focusHtml: 'No swim or bike this week — pool and bike both unavailable. Tuesday is a full day off. <strong>The delayed 6 × 1 km threshold test moves to Wednesday</strong> (skipped twice last week — swapped to rest, then an impromptu football game happened instead). Thursday becomes a gym session using the run-and-gym-only window. Friday keeps its long run + tempo slot. Weekend is fully optional — no bike or swim to prescribe anyway. Genuinely lighter week: losing swim and bike hours does most of the work without needing to trim the running itself.',
      days: [
        {
          id: 'mon', day: 'Mon', date: '17 Aug',
          name: 'Easy run', meta: '7 km · 40 min',
          sessions: [{
            name: 'Easy run', meta: '7 km · 40 min',
            headline: 'Standard easy Monday — unaffected by this week\'s disruption',
            warmUp: 'First km deliberately slow.',
            mainSet: '7 km continuous at easy aerobic pace, conversational throughout.',
            coolDown: 'Last 500m drop to walk.',
            focus: 'Genuinely easy — Wednesday carries this week\'s big test.',
            paces: ['4:50–5:10 /km', 'HR <150', 'RPE 3'],
            considerations: [
              'Nothing unusual here — normal Monday shape',
              'Optional 15 min home mobility after if you fancy it'
            ],
            importance: 'Easy aerobic volume, unaffected by the pool/bike unavailability this week.'
          }]
        },
        {
          id: 'tue', day: 'Tue', date: '18 Aug',
          name: 'Rest', meta: 'Full day off', rest: true,
          sessions: [{
            name: 'Rest — full day off', meta: 'No training',
            headline: 'The one genuinely fixed day off this week',
            warmUp: '—',
            mainSet: 'No structured training of any kind today.',
            coolDown: '—',
            focus: 'Actual rest — last week\'s Tuesday rest turned into a football game. This week, take it.',
            paces: [],
            considerations: [
              'You clearly have good energy right now (great swim, strong speed session) — that\'s exactly when an easy day gets skipped. Worth protecting this one specifically',
              'Wednesday\'s threshold test benefits from fresh legs today'
            ],
            importance: 'Two designated rest/easy days have turned into extra effort recently. Not a problem on its own, but Wednesday\'s test is worth arriving fresh for — this is the day that makes that possible.'
          }]
        },
        {
          id: 'wed', day: 'Wed', date: '19 Aug',
          name: 'Run quality — 6 × 1 km threshold', meta: '11 km · 60 min',
          sessions: [{
            name: 'Threshold reps — 6 × 1 km', meta: '11 km · 60 min',
            headline: 'The delayed test — finally happening',
            warmUp: [
              '15 min easy jog at 5:00–5:15/km — deliberately slow first 5 min',
              '4 × 100m strides — build to fast, not sprints'
            ],
            mainSet: [
              '1 km at 3:50–3:55/km — controlled hard, RPE 7',
              '90s easy jog recovery — HR back under 145',
              '1 km at 3:50–3:55/km — same effort',
              '90s easy jog recovery',
              '1 km at 3:50–3:55/km — hold form',
              '90s easy jog recovery',
              '1 km at 3:50–3:55/km — stay honest',
              '90s easy jog recovery',
              '1 km at 3:50–3:55/km — hold the effort, not just the pace',
              '90s easy jog recovery',
              '1 km at 3:50–3:55/km — finish strong but controlled'
            ],
            coolDown: '10 min easy jog at 5:00–5:15/km — keep moving at least 5 min after the last rep.',
            focus: 'This is the same test that was meant to happen last Tuesday — moved here given the week\'s constraints, but the target is unchanged.',
            paces: ['Reps: 3:50–3:55 /km', 'Recovery: 90s jog', 'HR 165–172'],
            considerations: [
              'Fresh off a full rest day — no excuse for holding back',
              'Even effort across all 6 — last successful attempt (5 reps, three weeks ago) got quicker as it went, so aim to hold this pace steady rather than negative-split',
              'Bail rule: 5 reps if the 6th feels like a genuine reach',
              'Recent form (strong swim, strong speed reps) suggests fitness is trending well — no reason to expect this to be hard'
            ],
            importance: 'Confirms the pace-tightened progression (3:50–3:55) actually holds at 6 reps, not just in theory. This is the week\'s priority session.'
          }]
        },
        {
          id: 'thu', day: 'Thu', date: '20 Aug',
          name: 'Gym — lower body + core', meta: '50 min · gym',
          sessions: [{
            name: 'Gym — lower body + core', meta: '50 min · gym',
            headline: 'Using the run-and-gym-only window — legs get a break from running, not from work',
            warmUp: '8 min: glute bridges, bodyweight squats, leg swings, banded clamshells.',
            mainSet: [
              '3 × 6–8 back squat or goblet squat',
              '3 × 6 each leg Bulgarian split squat',
              '3 × 8 Romanian deadlift',
              '3 × 10 each leg single-leg calf raise',
              '3 × 12 single-leg glute bridge each side',
              '3 × 30s plank'
            ],
            coolDown: '5 min: hip flexor and hamstring stretch.',
            focus: 'Form over load. This slots in for the missing bike/swim volume this week, and single-leg work specifically supports running durability.',
            paces: ['RPE 7 on top sets', 'Leave 2 reps in reserve'],
            considerations: [
              'Legs had a hard day Wednesday — moderate load, not a max-effort gym session',
              'You did a full gym upper session a few weeks back via swap — this one leans lower body to balance it out',
              'Single-leg work is the best injury-prevention tool available while run volume is the priority'
            ],
            importance: 'With swim and bike both unavailable, gym is a legitimate way to keep some non-running load in the week without adding impact on top of Wednesday\'s hard run.'
          }]
        },
        {
          id: 'fri', day: 'Fri', date: '21 Aug',
          name: 'Long run + 3km tempo', meta: '12 km · 65 min',
          sessions: [{
            name: 'Long run + 3km tempo finish', meta: '12 km · 65 min',
            headline: 'Standard Friday slot — tempo continues at the same modest distance',
            warmUp: 'First 1–2 km deliberately slow — let HR rise naturally.',
            mainSet: [
              '9 km easy at 4:45–5:00 /km (HR <150) — settle in, no pace-chasing',
              '3 km at 4:10–4:20 /km tempo (HR 155–165) — marathon-pace effort, comfortably hard'
            ],
            coolDown: 'Do NOT stop at the end of the tempo — 5 min easy jog, then 5 min walk. Refuel within 20 min.',
            focus: 'Same shape as last time this landed — the job is consistency, not extending distance yet.',
            paces: ['Easy: 4:45–5:00 /km', 'Tempo: 4:10–4:20 /km', 'Tempo HR: 155–165'],
            considerations: [
              'Second hard running day this week (Wed + Fri) — if Wednesday\'s reps took a lot out of you, run this one at the easier end and don\'t force the tempo',
              'Bail rule: 2 km into the tempo and it feels wrong, run the rest easy',
              'Once this lands clean twice running, tempo extends to 4 km'
            ],
            importance: 'The Friday tempo slot is still new — landing it consistently matters more right now than any single session\'s distance.'
          }]
        },
        {
          id: 'sat', day: 'Sat', date: '22 Aug',
          name: 'Optional — no fixed session', meta: 'Your call', rest: true,
          sessions: [{
            name: 'Optional — easy movement or rest', meta: 'Your call',
            headline: 'Genuinely optional — no bike or swim to prescribe this week anyway',
            warmUp: '—',
            mainSet: 'Rest, a short easy jog, or whatever fits. No prescription.',
            coolDown: '—',
            focus: 'Nothing owed here. Two hard running days already banked this week (Wed, Fri).',
            paces: [],
            considerations: [
              'If you want to move, easy only — nothing to prove this week',
              'Log whatever happens'
            ],
            importance: 'A lighter week only works if the optional days actually stay optional.'
          }]
        },
        {
          id: 'sun', day: 'Sun', date: '23 Aug',
          name: 'Optional — no fixed session', meta: 'Bike unavailable this week', rest: true,
          sessions: [{
            name: 'Optional — easy movement or rest', meta: 'Bike paused this week',
            headline: 'Bike slot paused — resumes next week once available again',
            warmUp: '—',
            mainSet: 'Rest, or an easy short run if you fancy it. No structured session.',
            coolDown: '—',
            focus: 'Nothing owed. The sweet-spot progression thread picks back up next week.',
            paces: [],
            considerations: [
              'No SS block or brick this week — genuinely nothing lost by skipping entirely',
              'Bike resumes at 1 × 15 SS next week, same as where it left off'
            ],
            importance: 'No point forcing a bike-shaped hole to be filled with something else — better to let the week be lighter as intended.'
          }]
        }
      ]
    },

    // ================================================================
    // WEEK 13 — Sprint triathlon prep (24–30 Aug 2026)
    // Last-minute sprint triathlon, race day Sun 6 Sep. Reshuffled from
    // the original day order per his real-world availability: no open
    // water access this week (pool swim instead), swim easier Wed, only
    // running possible Thu, cycling available Fri, and he's already
    // planning his own bike ride Sun — so the brick moves there and
    // Sat becomes the pre-brick easy day. Run + swim are already in good
    // shape (10K build + strong recent OWS); bike has had almost no
    // dedicated time in 3 weeks, so real bike volume matters this week.
    // Standalone 10K threshold progression paused in favour of race-
    // specific work; resumes after the race. Football back on Tuesday.
    // ================================================================
    {
      id: 'w13',
      number: 13,
      title: 'Sprint triathlon prep',
      dateRange: '24–30 August',
      year: 2026,
      todayId: 'mon',
      stats: {
        runKm: '~22 km',
        bikeKm: '~30 km',
        swimM: '~1200m',
        totalHours: '~6:00'
      },
      focusHtml: 'Sprint triathlon in 9 days (Sun 6 Sep, sea OWS) — reshuffled around this week\'s real availability. Pool swim moves to <strong>Wednesday</strong> (no open water access, easier day for him). <strong>Thursday</strong> carries the race-pace run — the only session Thursday allows. <strong>Friday</strong> gets the bike restoration work. <strong>Sunday\'s brick</strong> rides on his own planned bike ride, with Saturday as a deliberately easy day beforehand. The 6×1km progression test stays paused — resumes after the race.',
      days: [
        {
          id: 'mon', day: 'Mon', date: '24 Aug',
          name: 'Easy run', meta: '7 km · 40 min',
          sessions: [{
            name: 'Easy run', meta: '7 km · 40 min',
            headline: 'Standard easy Monday — unaffected by the race prep shift',
            warmUp: 'First km deliberately slow.',
            mainSet: '7 km continuous at easy aerobic pace, conversational throughout.',
            coolDown: 'Last 500m drop to walk.',
            focus: 'Nothing to prove here — the week\'s real work starts Wednesday.',
            paces: ['4:50–5:10 /km', 'HR <150', 'RPE 3'],
            considerations: ['Genuinely easy — save the legs for the sessions ahead'],
            importance: 'Easy aerobic volume, unaffected by the triathlon prep reshuffle.'
          }]
        },
        {
          id: 'tue', day: 'Tue', date: '25 Aug',
          name: 'Football', meta: '60 min',
          sessions: [{
            name: 'Football', meta: '60 min · casual game',
            headline: 'Back on this week — the usual neuromuscular/anaerobic dose',
            warmUp: 'Active warm-up before kick-off: skips, lateral shuffles, accelerations.',
            mainSet: '60 min 5-a-side or casual game.',
            coolDown: 'Walk 5 min, stretch calves and hip flexors.',
            focus: 'Sprints and change of direction — good race-relevant sharpness, no extra running needed today.',
            paces: ['RPE 6–8 in bursts'],
            considerations: [
              'No additional run quality today — this covers it',
              'If it doesn\'t happen, a 30 min easy run is the fallback, nothing more'
            ],
            importance: 'Free anaerobic/agility work — useful and low-cost with the race close.'
          }]
        },
        {
          id: 'wed', day: 'Wed', date: '26 Aug',
          name: 'Swim — pool, race-pace + technique', meta: '~1300m · 35 min',
          sessions: [{
            name: 'Pool swim — race-pace + technique warm-up', meta: '~1300m · 35 min',
            headline: 'No open water this week — pool session, easier day for you logistically anyway',
            warmUp: [
              '200m easy free',
              '3 × 20s vertical kicking, 20s rest — "Ankles loose and pointed, not flexed. Kick from the hip — legs stay long, don\'t bicycle from the knee."',
              '2 × 50m 6-1-6 — "Eyes on the bottom of the pool the entire time. Feel the hip roll fully before the single stroke."',
              '2 × 50m side kick — "Hips stacked, bottom arm long. If your legs sink here, it\'s the kick\'s job to fix it, not the arm\'s."',
              '2 × 50m front sculling — "Palms down, small figure-8s — feel pressure build on the forearms before any actual swimming."'
            ],
            mainSet: '6 × 100m at 1:40–1:45/100m with 20s rest — race effort for the swim leg, sustained not sprinted.',
            coolDown: '100m easy, mixed strokes.',
            focus: 'Technique warm-up (Week A of the rotation) plus race-pace practice — swim is your safest leg, this keeps it sharp without adding volume you don\'t need.',
            paces: ['Race effort: 1:40–1:45 /100m', 'Easy: 1:55–2:05 /100m'],
            considerations: [
              'No open water this week — pool works fine, the 750m sprint swim leg is well within reach either way',
              'If you get any brief OWS or wetsuit time before race day it\'s a nice-to-have, not essential given your experience',
              'This is the first swim to carry the standing technique rotation — see the note on early-catch/zipper drill for Week B next time'
            ],
            importance: 'Swim needs confidence and sharpness right now, not more base fitness — the technique work keeps compounding gains even while the main set stays short.'
          }]
        },
        {
          id: 'thu', day: 'Thu', date: '27 Aug',
          name: 'Run — 5km race-pace effort', meta: '8 km · 40 min',
          sessions: [{
            name: 'Run — 5km at race effort', meta: '8 km · 40 min',
            headline: 'The only session Thursday allows — race-specific quality, more useful than another isolated threshold test',
            warmUp: [
              '15 min easy jog, building gradually',
              '4 × 100m strides'
            ],
            mainSet: '5 km continuous at a strong, controlled effort — aim 3:50–4:00/km fresh. On race day, fatigue from the swim and bike will likely slow this by 15–25 sec/km, which is completely normal and not a fitness concern.',
            coolDown: '10 min easy jog.',
            focus: 'Controlled hard, not an all-out time trial — you don\'t need to peak today, just sharpen the legs for a fast finish off the bike on race day.',
            paces: ['Race effort: 3:50–4:00 /km', 'HR 165–175'],
            considerations: [
              'This replaces this week\'s threshold reps — same energy system, more race-relevant',
              'Run fitness isn\'t the concern for this race — this session is about leg speed and confidence, not proving anything',
              '6 × 1 km progression test resumes the week after the race'
            ],
            importance: '5 km is comfortably within your current fitness — the value here is rehearsing race-effort running, which is what race day actually needs, not another isolated interval session.'
          }]
        },
        {
          id: 'fri', day: 'Fri', date: '28 Aug',
          name: 'Bike — restore volume + race-effort segment', meta: '55 min · ~22 km',
          sessions: [{
            name: 'Bike — steady with race-effort block', meta: '55 min · ~22 km',
            headline: 'First real bike session in three weeks — rebuilding comfort and reintroducing race intensity',
            warmUp: '10 min easy spinning, building gradually.',
            mainSet: [
              '25 min steady Z2 — RPE 3–4, HR 130–145, just getting the legs turning over again',
              '15 min at race effort — RPE 6–7, HR 145–155, similar intensity to what a 20km sprint bike leg actually feels like',
              '10 min easy spin to finish'
            ],
            coolDown: '5 min very easy spin.',
            focus: 'Legs will feel rusty for the first 10–15 min — completely normal after this long off the bike. The race-effort block matters more than the total distance.',
            paces: ['Z2: RPE 3–4, HR 130–145', 'Race effort: RPE 6–7, HR 145–155'],
            considerations: [
              'Almost no bike time in 3 weeks — don\'t expect this to feel smooth immediately',
              'The 15 min race-effort block is the important part — it\'s roughly the intensity and rough duration of the actual 20km leg',
              'Position/comfort check — if anything feels off on the bike (saddle, reach), better to notice now than on race morning'
            ],
            importance: 'Bike is the leg that\'s had the least attention and the shortest lead-in to fix it. This session both restores basic comfort and reintroduces the specific effort the race will ask for.'
          }]
        },
        {
          id: 'sat', day: 'Sat', date: '29 Aug',
          name: 'Easy run', meta: '5–6 km · 30 min',
          sessions: [{
            name: 'Easy run', meta: '5–6 km · 30 min',
            headline: 'Deliberately light — the brick is tomorrow, not today',
            warmUp: 'First km deliberately slow.',
            mainSet: '5–6 km continuous at easy aerobic pace, genuinely conversational.',
            coolDown: 'Walk a few minutes after.',
            focus: 'No intensity today — this is purely about keeping the legs moving without adding any fatigue before tomorrow.',
            paces: ['4:50–5:10 /km', 'HR <150', 'RPE 2–3'],
            considerations: [
              'Shorten further or skip entirely if Friday\'s bike left anything lingering',
              'Tomorrow\'s brick is the week\'s remaining big session — arrive fresh for it'
            ],
            importance: 'Protects Sunday\'s brick, which is the most race-specific session available this week.'
          }]
        },
        {
          id: 'sun', day: 'Sun', date: '30 Aug',
          name: 'Brick — your bike ride + run off the bike', meta: 'Your ride + 12 min run',
          sessions: [
            {
              name: 'Bike — your planned ride, race-effort finish', meta: 'Your distance/duration',
              headline: 'Whatever ride you\'re already planning — just finish it at race effort',
              warmUp: 'However you\'d normally start the ride.',
              mainSet: 'Ride as planned, but make the final 15–20 min race effort — RPE 7–8, harder and more sustained than Friday\'s block, closer to what an all-out 20km leg actually demands.',
              coolDown: 'Straight into the run below — no cool-down spin today, that\'s the point of a brick.',
              focus: 'The specific bit that matters is the last 15–20 min at real effort, immediately followed by running — the exact ride length and route beyond that doesn\'t need to be prescribed.',
              paces: ['Race effort (final segment): RPE 7–8, HR 155–165'],
              considerations: [
                'Rack the bike and get straight into running shoes at the end — practice the actual transition, don\'t linger',
                'The race-effort finish is what makes this a real brick rather than just a ride that happens to be followed by a run'
              ],
              importance: 'Closest rehearsal you can get to the real bike leg intensity and duration before race day, built around a ride you\'re already doing.'
            },
            {
              name: 'Brick run', meta: '12 min off the bike',
              headline: 'Straight off the bike — this is what race legs actually feel like',
              warmUp: 'None — straight into running, that\'s the whole point.',
              mainSet: '12 min at a hard-but-controlled effort, straight off the bike.',
              coolDown: '5 min easy jog, then walk.',
              focus: 'The first few minutes will feel genuinely strange — heavy, wobbly legs. That adaptation is exactly what this session trains, and it only comes from doing bike-to-run, not from running or biking alone.',
              paces: ['RPE 7', 'Effort-based, not pace-based today'],
              considerations: [
                'Don\'t worry about pace for the first 3–4 min — let the legs find their rhythm',
                'This is the only bike-to-run transition you need to practice — one good rehearsal is enough',
                'Taper week starts tomorrow — this is the last hard session before race week eases off'
              ],
              importance: 'Bricks are the one triathlon-specific adaptation that nothing else replicates. With just one dedicated session before race day, this is it.'
            }
          ]
        }
      ]
    },

    // ================================================================
    // WEEK 14 — Race week (31 Aug – 6 Sep 2026)
    // Race day: Sun 6 Sep, sprint tri, sea OWS. Neither the race-pace run
    // nor the brick run happened in W13 — he's never actually completed
    // a bike-to-run transition, so a short one gets inserted early this
    // week (low fatigue cost, high value given it's genuinely never
    // happened). Mon: self-directed 1500m OWS sighting practice (already
    // done — smart use of real race-environment time). Tue: brick, moved
    // here since no football this week. Thu/Fri kept light per his own
    // request, protecting Sat's 5km shakeout + strides before Sunday.
    // ================================================================
    {
      id: 'w14',
      number: 14,
      title: 'Race week',
      dateRange: '31 Aug – 6 Sep',
      year: 2026,
      todayId: 'tue',
      stats: {
        runKm: '~13 km',
        bikeKm: '~10 km',
        swimM: '~2300m',
        totalHours: '~3:00'
      },
      focusHtml: 'Race week — sprint triathlon Sunday, sea OWS. Monday\'s self-directed OWS sighting session was a smart use of race-environment time. <strong>Tuesday\'s brick</strong> (moved here, no football this week) is the first time the bike-to-run transition actually gets rehearsed — neither the race-pace run nor last week\'s brick run happened, so this is worth getting in even during taper. Thursday and Friday stay genuinely light per his own request, protecting <strong>Saturday\'s 5km shakeout + strides</strong> before Sunday\'s race.',
      days: [
        {
          id: 'mon', day: 'Mon', date: '31 Aug',
          name: 'Open water swim — sighting practice', meta: '1500m · self-directed',
          sessions: [{
            name: 'Open water swim — sighting practice', meta: '1500m · self-directed',
            headline: 'Good initiative — race-environment practice beats anything a pool offers this close to race day',
            warmUp: 'Easy entry, settle into the water.',
            mainSet: '1500m in open water, working on sighting rhythm and technique cues in real conditions.',
            coolDown: 'Easy float/swim to finish.',
            focus: 'Sighting and technique in the actual race environment — exactly the right use of any OWS access this week.',
            paces: ['Comfortable, technique-focused — not a fitness session'],
            considerations: [
              'Smart call fitting this in — direct race-environment practice for your safest leg',
              'No need for more swim volume this week — this covers what matters'
            ],
            importance: 'The only genuinely race-specific swim practice available before Sunday, and it happened in the real conditions rather than a pool.'
          }]
        },
        {
          id: 'tue', day: 'Tue', date: '1 Sep',
          name: 'Brick — bike race effort + run off the bike', meta: '15 min bike + 8–10 min run',
          sessions: [
            {
              name: 'Bike — race effort', meta: '15 min',
              headline: 'Short and specific — no football this week, so the brick moves here',
              warmUp: '5 min easy spin.',
              mainSet: '15 min at race effort — RPE 7, similar intensity to the 20km leg.',
              coolDown: 'Straight into the run below — no cool-down spin, that\'s the point of a brick.',
              focus: 'Short by design — this is purely about the transition experience, not adding fitness this close to race day.',
              paces: ['Race effort: RPE 7, HR 150–160'],
              considerations: [
                'Keep it short and controlled — the value is in the transition, not the bike effort itself',
                'Straight off the bike into running shoes, no lingering'
              ],
              importance: 'Neither the race-pace run nor last week\'s brick run happened — this is the first (and only) chance to actually feel the bike-to-run transition before race day.'
            },
            {
              name: 'Brick run', meta: '8–10 min off the bike',
              headline: 'The adaptation that\'s never actually happened yet — worth getting in even during taper',
              warmUp: 'None — straight into running.',
              mainSet: '8–10 min at a hard-but-controlled effort, straight off the bike.',
              coolDown: '5 min easy jog, then walk.',
              focus: 'Legs will feel heavy and strange for the first few minutes — that\'s the whole point, and it\'s much better to feel that for the first time today than on race morning.',
              paces: ['RPE 6–7', 'Effort-based, not pace-based'],
              considerations: [
                'Short and low-fatigue on purpose — 5 days out is early enough that this won\'t cost you freshness',
                'Don\'t chase pace for the first few minutes — let the legs settle'
              ],
              importance: 'The one triathlon-specific adaptation nothing else replicates. Getting even a short version of this in before Sunday matters more than protecting every last bit of freshness.'
            }
          ]
        },
        {
          id: 'wed', day: 'Wed', date: '2 Sep',
          name: 'Swim — easy technique touch', meta: '~900m · 25 min',
          sessions: [{
            name: 'Easy swim — technique touch', meta: '~900m · 25 min',
            headline: 'Light — Monday\'s OWS already covered the real race-specific swim work',
            warmUp: '200m easy free.',
            mainSet: [
              '2 × 50m zipper drill — "Thumb brushes hip → ribs → armpit every recovery, hand drops in level with the shoulder."',
              '2 × 50m early-catch drill — "Touch hands, then catch instantly — no floating, no counting to one."',
              '4 × 50m easy free, just moving'
            ],
            coolDown: '100m easy.',
            focus: 'Technique rotation Week B — crossover and catch timing. Nothing hard today.',
            paces: ['Easy throughout, RPE 3'],
            considerations: ['Keeps some swim frequency without adding any real fatigue'],
            importance: 'Maintenance touch — swim fitness isn\'t the concern this week, Monday\'s OWS already did the important work.'
          }]
        },
        {
          id: 'thu', day: 'Thu', date: '3 Sep',
          name: 'Easy run', meta: '5 km · 30 min',
          sessions: [{
            name: 'Easy run', meta: '5 km · 30 min',
            headline: 'Light — keeping frequency up without adding fatigue',
            warmUp: 'First 5 min slow.',
            mainSet: '5 km continuous, easy aerobic pace, fully conversational.',
            coolDown: 'Walk a few minutes.',
            focus: 'Nothing to prove — Friday and the shakeout Saturday matter more than this.',
            paces: ['4:50–5:10 /km', 'RPE 2–3'],
            considerations: ['Shorten or skip if anything feels off — this is pure maintenance'],
            importance: 'Keeps hours up as requested without compromising freshness for race day.'
          }]
        },
        {
          id: 'fri', day: 'Fri', date: '4 Sep',
          name: 'Rest', meta: 'Light or full rest, your call', rest: true,
          sessions: [{
            name: 'Rest — or very light if you\'d rather move', meta: 'Your call',
            headline: 'Kept light exactly as you asked — protects tomorrow\'s shakeout and Sunday',
            warmUp: '—',
            mainSet: 'Full rest, or a short easy walk if you feel like moving. Nothing structured.',
            coolDown: '—',
            focus: 'This is the day you specifically asked to keep light — take it.',
            paces: [],
            considerations: ['No training debt here — this is exactly what you asked for'],
            importance: 'Sets up the shakeout and race day fresh, as requested.'
          }]
        },
        {
          id: 'sat', day: 'Sat', date: '5 Sep',
          name: 'Shakeout run + strides', meta: '5 km · 30 min',
          sessions: [{
            name: 'Shakeout run + strides', meta: '5 km · 30 min',
            headline: 'Your call, as requested — legs loose and relaxed before tomorrow',
            warmUp: 'Easy jog into it, no separate warm-up needed for something this short.',
            mainSet: [
              '4 km easy, fully relaxed — RPE 2–3',
              '4–6 × 20s strides at the end — quick, light, relaxed turnover, not maximal'
            ],
            coolDown: 'Walk a few minutes, stretch if you fancy it.',
            focus: 'Legs loose and activated, not fatigued. Strides are about turnover and feel, not speed.',
            paces: ['Easy: 4:50–5:10 /km', 'Strides: quick but relaxed, not all-out'],
            considerations: ['Exactly what you asked for — keep it short and light', 'Lay out race kit tonight, check the forecast'],
            importance: 'Pre-race shakeout — keeps the legs feeling alive without adding any fatigue.'
          }]
        },
        {
          id: 'sun', day: 'Sun', date: '6 Sep',
          name: 'Race day — Sprint Triathlon', meta: 'Sea swim · bike · run',
          sessions: [{
            name: 'Race day — Sprint Triathlon', meta: 'Sea swim · bike · run',
            headline: 'Race smart, enjoy it — this is a fun detour, not the main goal',
            warmUp: [
              'Wake 2.5–3 hrs before race start. Breakfast: something familiar and carb-focused, low fat/fibre so it settles properly — porridge with honey/banana, toast with jam, a bagel, whatever you already know sits well. Don\'t try anything new this morning.',
              'Sip water steadily through the morning — don\'t chug it all at once. Stop heavy drinking ~30–45 min before the swim so you\'re not uncomfortable in the water.',
              'Arrive early enough to rack the bike, lay out helmet/sunglasses/shoes for T2 in the order you\'ll use them, and walk the transition layout once so T1/T2 aren\'t a surprise.',
              '~15–20 min before the swim: light 5 min jog, a few strides, arm swings, dynamic stretches. A short warm-up swim if it\'s allowed helps but isn\'t essential.',
              'Small top-up 10–15 min before the start if you want one — a few sips of a sports drink or half a gel. Not essential for a sprint distance, but fine if it settles your stomach to have something in.'
            ],
            mainSet: [
              'SWIM — controlled, not maximal. This is your strongest leg, no need to empty the tank. Settle into rhythm in the first 100–150m rather than sprinting off the beach with the pack. Sight every 6–8 strokes as usual. Exhale fully underwater and try to time breaths away from oncoming waves/spray to reduce how much water you take on.',
              'If you swallow a lot of water and start feeling rough mid-swim: don\'t push through in a panic. A few strokes of backstroke or a brief pause to cough and reset your breathing costs seconds, not the race. Exit the water walking/jogging steadily rather than sprinting up the beach — a hard exit surge on top of a queasy stomach makes T1 and the bike start worse, not better.',
              'T1 — efficient, not rushed. Wetsuit peeled to the waist while jogging in, off, helmet on and buckled BEFORE touching the bike (safety rule at most races), sunglasses if you want them, shoes, go. If you\'re feeling rough from the swim, it\'s worth taking the extra few seconds here to breathe and steady rather than rushing straight onto the bike.',
              'BIKE — the first 5 min are the key part to get right if the swim was rough. Do NOT go straight to race effort. Spin easy for the first 3–5 min specifically to let your stomach settle — deep breaths, sit slightly more upright if the aero position aggravates the nausea, sip water to rinse the salt taste out of your mouth. Once it settles, build into sustainable-hard effort — think strong tempo, not max sprint, since bike-specific fitness has had limited volume recently and the run is where you want legs left. One gel around 15 min in once you\'re settled, plus sips of fluid through the leg if you have a bottle.',
              'T2 — efficient. Rack the bike, shoes off, running shoes on, go. Expect heavy, wobbly legs for the first minute or two — this has only been rehearsed once, briefly, so don\'t be alarmed by it.',
              'RUN — this is where you make up ground. Legs will feel strange for the first few minutes; focus on turnover/cadence rather than stride length until they settle (roughly 1–2km), then push. Your run fitness is well ahead of your bike/swim-specific conditioning, so once you\'re moving properly, this is the leg to actually race. Run by feel rather than a rigid pace target — the fatigue pattern is somewhat unpredictable without more brick practice, so let effort guide you and aim to build through the middle rather than starting fast.'
            ],
            coolDown: 'Walk, hydrate properly, easy stretch. Eat a proper meal with protein and carbs within 30–60 min — whatever\'s available at the race village or straight after. Enjoy having done it.',
            focus: 'The real goal is still the January 10K — this race is a genuinely fun addition, not something to blow up chasing a result that doesn\'t matter to the bigger picture.',
            paces: [],
            considerations: [
              'Swallowing seawater and feeling rough exiting the swim is common, especially in any chop — the fix isn\'t preventing it entirely, it\'s giving yourself those first 3–5 easy min on the bike to settle before pushing effort',
              'T2 will feel odd regardless — that\'s normal and expected, not a sign anything\'s wrong',
              'The run leg is your advantage — most of the field won\'t have your run fitness after a swim and bike',
              'Nutrition for a race this short is about not feeling awful, not about avoiding a bonk — familiar breakfast + one optional gel on the bike is plenty',
              'Whatever the result, the bike work these last two weeks has real carryover value for general fitness, even though it wasn\'t the plan two weeks ago'
            ],
            importance: 'A last-minute opportunistic race, prepared for in under two weeks — reasonable to expect it to feel a bit rough around the edges (especially T2 and possibly the swim exit), and that\'s completely fine. Sub-37 in January remains the real target.'
          }]
        }
      ]
    },

    // ================================================================
    // WEEK 15 — Recovery / re-entry after the triathlon (7–13 Sep 2026)
    // Sunday's race was an RPE 10 effort (14:36 swim in rough sea, 33:30
    // bike at 31.5 km/h on a shortened course, 22:00 run — legs "not
    // feeling amazing"). He asked for a light week and flagged a
    // challenging wedding weekend. No quality prescribed — the 6×1km
    // threshold test and Friday tempo both resume properly next week
    // once he's actually recovered. This week just eases back into the
    // rhythm with easy running, one swim, and full flexibility Sat/Sun.
    // ================================================================
    {
      id: 'w15',
      number: 15,
      title: 'Recovery — post-triathlon re-entry',
      dateRange: '7–13 September',
      year: 2026,
      todayId: 'mon',
      stats: {
        runKm: '~21 km',
        bikeKm: '0 km',
        swimM: '~1900m',
        totalHours: '~4:00'
      },
      focusHtml: 'Deliberate light week after Sunday\'s hard race effort — no quality prescribed. The 6 × 1 km threshold test and Friday tempo both resume properly next week once you\'re actually recovered, not forced back in on legs still finding themselves. Wedding weekend (Sat/Sun) is fully flexible, matching what you flagged.',
      days: [
        {
          id: 'mon', day: 'Mon', date: '7 Sep',
          name: 'Easy run — recovery', meta: '5 km · 30 min',
          sessions: [{
            name: 'Easy run — recovery', meta: '5 km · 30 min',
            headline: 'Light, the day after a genuinely hard race effort',
            warmUp: 'Easy from the first step — no need to build into anything today.',
            mainSet: '5 km at an easy, unhurried pace. Walk breaks are fine if legs are stiff.',
            coolDown: 'Walk a few minutes, stretch if it helps.',
            focus: 'Blood flow, not fitness. Sunday asked a lot of your legs — this is about moving, not training.',
            paces: ['5:00–5:30 /km or slower', 'RPE 2'],
            considerations: [
              'Shorten further or skip entirely if legs are properly sore — nothing lost by resting instead',
              'Sunday was an RPE 10 effort across three disciplines — some residual fatigue today is completely normal'
            ],
            importance: 'Easy movement the day after a big effort helps recovery more than complete inactivity, but this is not a training session.'
          }]
        },
        {
          id: 'tue', day: 'Tue', date: '8 Sep',
          name: 'Easy run', meta: '7 km · 40 min',
          sessions: [{
            name: 'Easy run', meta: '7 km · 40 min',
            headline: 'Still easy — the 6×1km threshold test waits until next week',
            warmUp: 'First km deliberately slow.',
            mainSet: '7 km continuous at easy aerobic pace, fully conversational.',
            coolDown: 'Last 500m drop to walk.',
            focus: 'No quality this week. Legs get a proper week to recover before the threshold progression resumes.',
            paces: ['4:50–5:10 /km', 'HR <150', 'RPE 3'],
            considerations: [
              'The standing Tuesday quality slot is deliberately skipped this week — resumes next week',
              'If legs feel genuinely fresh and you want a few relaxed strides at the end, that\'s fine, but no structured effort'
            ],
            importance: 'A full recovery week is what makes next week\'s return to quality actually productive, rather than testing tired legs and getting a misleading result.'
          }]
        },
        {
          id: 'wed', day: 'Wed', date: '9 Sep',
          name: 'Swim — technique + easy aerobic', meta: '1900m · 50 min',
          sessions: [{
            name: 'Swim — technique + easy aerobic', meta: '1900m · 50 min',
            headline: 'Back to the normal Wednesday slot — easy effort, technique focus',
            warmUp: [
              '200m easy free',
              '3 × 20s vertical kicking, 20s rest — "Ankles loose and pointed, not flexed. Kick from the hip — legs stay long, don\'t bicycle from the knee."',
              '2 × 50m 6-1-6 — "Eyes on the bottom of the pool the entire time. Feel the hip roll fully before the single stroke."',
              '2 × 50m side kick — "Hips stacked, bottom arm long. If your legs sink here, it\'s the kick\'s job to fix it, not the arm\'s."',
              '2 × 50m front sculling — "Palms down, small figure-8s — feel pressure build on the forearms before any actual swimming."'
            ],
            mainSet: '8 × 100m at 1:45–1:50/100m with 20s rest — comfortably easy, not race pace this week.',
            coolDown: '200m easy, mixing strokes.',
            focus: 'Technique rotation Week A. Easy effort throughout — this is recovery, not a swim session to push.',
            paces: ['Easy/steady: 1:45–1:50 /100m'],
            considerations: ['No pressure on pace this week — swim volume itself is the point, not intensity'],
            importance: 'Low-impact way to stay active while running and bike both take a genuine rest.'
          }]
        },
        {
          id: 'thu', day: 'Thu', date: '10 Sep',
          name: 'Rest', meta: 'No structured training', rest: true,
          sessions: [{
            name: 'Rest', meta: 'Usual rest day',
            headline: 'Standard rest day',
            warmUp: '—',
            mainSet: 'No structured training. Optional gentle mobility or a walk.',
            coolDown: '—',
            focus: 'Sleep, hydration, food.',
            paces: [],
            considerations: [],
            importance: 'Normal weekly rhythm, unaffected by the race.'
          }]
        },
        {
          id: 'fri', day: 'Fri', date: '11 Sep',
          name: 'Easy long run', meta: '9 km · 50 min',
          sessions: [{
            name: 'Easy long run — no tempo', meta: '9 km · 50 min',
            headline: 'Long run returns, tempo doesn\'t — not yet',
            warmUp: 'First 1–2 km deliberately slow.',
            mainSet: '9 km continuous at easy aerobic pace — no quality finish this week.',
            coolDown: 'Walk 5 min after.',
            focus: 'Volume without intensity. Tempo comes back next week alongside the threshold progression.',
            paces: ['4:45–5:00 /km', 'HR <150', 'RPE 3–4'],
            considerations: [
              'Deliberately no tempo this week — full quality return is next week',
              'Wedding weekend starts after this — nothing to protect for, just genuinely easy'
            ],
            importance: 'Keeps the Friday long-run habit alive without asking anything hard of legs still recovering from Sunday.'
          }]
        },
        {
          id: 'sat', day: 'Sat', date: '12 Sep',
          name: 'Flexible — wedding weekend', meta: 'Your call', rest: true,
          sessions: [{
            name: 'Flexible — wedding weekend', meta: 'Your call',
            headline: 'Fully open, as flagged',
            warmUp: '—',
            mainSet: 'Whatever fits around the wedding. No prescription.',
            coolDown: '—',
            focus: 'Enjoy the weekend — nothing training-related is owed here.',
            paces: [],
            considerations: ['Log whatever happens, if anything'],
            importance: 'A flexible weekend matches what you flagged — no point forcing a session into a day that\'s already spoken for.'
          }]
        },
        {
          id: 'sun', day: 'Sun', date: '13 Sep',
          name: 'Flexible — wedding weekend', meta: 'Your call', rest: true,
          sessions: [{
            name: 'Flexible — wedding weekend', meta: 'Your call',
            headline: 'Fully open — bike/SS progression resumes properly next week',
            warmUp: '—',
            mainSet: 'Whatever fits, or nothing at all. No prescription.',
            coolDown: '—',
            focus: 'Genuinely nothing owed today.',
            paces: [],
            considerations: ['Sunday becomes a simple, easy/moderate ride from next week — no more structured sweet-spot blocks now tri season\'s over'],
            importance: 'The standing template returns next week in its simplified form — this week was always meant to be a bridge, not a training block.'
          }]
        }
      ]
    },

    // ================================================================
    // WEEK 16 — EXAMPLE / DRAFT. First week of the v3 template
    // (14–20 Sep 2026): 3 runs (easy/quality/long+tempo), 1 swim
    // (maintenance, not race-prep), 1 simple ride (no SS blocks, no
    // brick). This is a worked example to react to, not locked in —
    // said to be iterable over the weekend before it's finalised.
    // Resumes the long-delayed 6×1km @ 3:50–3:55/km threshold test
    // (paused since before the triathlon detour) and restarts tempo
    // at a modest 3km given how long it's been since it last landed.
    // ================================================================
    {
      id: 'w16',
      number: 16,
      title: 'New template — example week',
      dateRange: '14–20 September',
      year: 2026,
      todayId: 'mon',
      stats: {
        runKm: '~29 km',
        bikeKm: '~30 km',
        swimM: '~2400m',
        totalHours: '~5:30'
      },
      focusHtml: '<strong>Example week — draft, not locked in.</strong> First week of the simplified v3 structure: 3 runs, 1 swim (now genuinely maintenance, no race-prep pressure), 1 easy/moderate ride (no more sweet-spot blocks or mandatory brick). Tuesday finally gets the 6 × 1 km threshold test that\'s been delayed since before the triathlon — same target as before (3:50–3:55/km). Friday\'s tempo restarts at a modest 3 km given how long it\'s been since it last landed cleanly.',
      days: [
        {
          id: 'mon', day: 'Mon', date: '14 Sep',
          name: 'Easy run', meta: '7 km · 40 min',
          sessions: [{
            name: 'Easy run', meta: '7 km · 40 min',
            headline: 'Standard easy Monday',
            warmUp: 'First km deliberately slow.',
            mainSet: '7 km continuous at easy aerobic pace, conversational throughout.',
            coolDown: 'Last 500m drop to walk.',
            focus: 'Nothing to prove — Tuesday carries the week\'s priority session.',
            paces: ['4:50–5:10 /km', 'HR <150', 'RPE 3'],
            considerations: ['Genuinely easy — save the legs for tomorrow'],
            importance: 'Easy aerobic volume, feeding the quality session that follows it.'
          }]
        },
        {
          id: 'tue', day: 'Tue', date: '15 Sep',
          name: 'Run quality — 6 × 1 km threshold', meta: '11 km · 60 min',
          sessions: [{
            name: 'Threshold reps — 6 × 1 km', meta: '11 km · 60 min',
            headline: 'The delayed test, finally — same target as before the triathlon detour',
            warmUp: [
              '15 min easy jog at 5:00–5:15/km — deliberately slow first 5 min',
              '4 × 100m strides — build to fast, not sprints'
            ],
            mainSet: [
              '1 km at 3:50–3:55/km — controlled hard, RPE 7',
              '90s easy jog recovery — HR back under 145',
              '1 km at 3:50–3:55/km — same effort',
              '90s easy jog recovery',
              '1 km at 3:50–3:55/km — hold form',
              '90s easy jog recovery',
              '1 km at 3:50–3:55/km — stay honest',
              '90s easy jog recovery',
              '1 km at 3:50–3:55/km — hold the effort, not just the pace',
              '90s easy jog recovery',
              '1 km at 3:50–3:55/km — finish strong but controlled'
            ],
            coolDown: '10 min easy jog at 5:00–5:15/km — keep moving at least 5 min after the last rep.',
            focus: 'This has been on the books since before the triathlon — the target hasn\'t changed, and neither has the reasoning: even effort across all 6, not a fast start fading out.',
            paces: ['Reps: 3:50–3:55 /km', 'Recovery: 90s jog', 'HR 165–172'],
            considerations: [
              'Legs have had a proper recovery week plus the fitness boost from race week — no reason to expect this to feel harder than it did before the tri detour',
              'Bail rule: 5 reps if the 6th feels like a genuine reach',
              '3 × 2 km is the next step once this lands clean'
            ],
            importance: 'The priority session of the week, and of the template generally. This is where the 10K progression actually happens.'
          }]
        },
        {
          id: 'wed', day: 'Wed', date: '16 Sep',
          name: 'Swim — endurance', meta: '2400m · 60 min',
          sessions: [{
            name: 'Swim — endurance (Type B)', meta: '2400m · 60 min',
            headline: 'Maintenance swim — no race-prep pressure anymore, just keeping the skill and fitness ticking over',
            warmUp: [
              '200m easy free',
              '3 × 20s vertical kicking, 20s rest — "Ankles loose and pointed, not flexed. Kick from the hip — legs stay long, don\'t bicycle from the knee."',
              '2 × 50m zipper drill — "Thumb brushes hip → ribs → armpit every recovery, hand drops in level with the shoulder."',
              '2 × 50m early-catch drill — "Touch hands, then catch instantly — no floating, no counting to one."'
            ],
            mainSet: [
              '3 × 400m at 1:46–1:50 /100m with 45s rest — steady, sustainable',
              '4 × 50m at 1:38–1:42 /100m with 20s rest — sharp finish'
            ],
            coolDown: '200m easy, mixing strokes.',
            focus: 'Technique rotation Week B. This session exists for its own sake now — genuine swim fitness and skill, not a race benchmark.',
            paces: ['Long/endurance: 1:46–1:50 /100m', 'Speed: 1:38–1:42 /100m'],
            considerations: ['No pressure on these numbers — land wherever feels right, this is maintenance not testing'],
            importance: 'One weekly swim keeps the skill and a meaningful amount of fitness without asking much of the schedule — exactly the maintenance role it\'s meant to play now.'
          }]
        },
        {
          id: 'thu', day: 'Thu', date: '17 Sep',
          name: 'Rest', meta: 'Protects Friday', rest: true,
          sessions: [{
            name: 'Rest', meta: 'Usual rest day',
            headline: 'Standard rest day',
            warmUp: '—',
            mainSet: 'No structured training. Optional 15 min mobility.',
            coolDown: '—',
            focus: 'The buffer between Tuesday\'s quality and Friday\'s tempo.',
            paces: [],
            considerations: [],
            importance: 'Unchanged from the standing template — this day is what makes the Tue/Fri quality spacing work.'
          }]
        },
        {
          id: 'fri', day: 'Fri', date: '18 Sep',
          name: 'Long run + 3km tempo', meta: '12 km · 65 min',
          sessions: [{
            name: 'Long run + 3km tempo finish', meta: '12 km · 65 min',
            headline: 'Tempo restarts modest — it\'s been a while since this last landed cleanly',
            warmUp: 'First 1–2 km deliberately slow — let HR rise naturally.',
            mainSet: [
              '9 km easy at 4:45–5:00 /km (HR <150) — settle in, no pace-chasing',
              '3 km at 4:10–4:20 /km tempo (HR 155–165) — marathon-pace effort, comfortably hard'
            ],
            coolDown: 'Do NOT stop at the end of the tempo — 5 min easy jog, then 5 min walk. Refuel within 20 min.',
            focus: 'Restarting at the same modest distance rather than assuming progression that was never actually validated recently — land it clean first.',
            paces: ['Easy: 4:45–5:00 /km', 'Tempo: 4:10–4:20 /km', 'Tempo HR: 155–165'],
            considerations: [
              'Bail rule: 2 km into the tempo and it feels wrong, run the rest easy',
              'Once this lands clean twice running, tempo extends to 4 km'
            ],
            importance: 'The week\'s second quality session — trains holding pace on tired legs, which Tuesday\'s fresh-legs reps don\'t.'
          }]
        },
        {
          id: 'sat', day: 'Sat', date: '19 Sep',
          name: 'Flexible', meta: 'Your call', rest: true,
          sessions: [{
            name: 'Flexible — rest or easy movement', meta: 'Your call',
            headline: 'Same as it\'s always been — genuinely open',
            warmUp: '—',
            mainSet: 'Rest, easy movement, or whatever fits. No prescription.',
            coolDown: '—',
            focus: 'Unchanged from the standing template.',
            paces: [],
            considerations: [],
            importance: 'A flexible day matters — most weeks don\'t need a fixed session here.'
          }]
        },
        {
          id: 'sun', day: 'Sun', date: '20 Sep',
          name: 'Easy ride', meta: 'Your distance/effort', rest: true,
          sessions: [{
            name: 'Easy/moderate ride — your call', meta: 'Distance and effort flexible',
            headline: 'The new, simplified Sunday — no prescribed blocks, no mandatory brick',
            warmUp: 'However you\'d normally start.',
            mainSet: 'Ride at whatever distance and effort suits the day — genuinely easy, or a bit more if you\'re enjoying it. No sweet-spot blocks, no structure required.',
            coolDown: 'Easy spin to finish.',
            focus: 'This exists to keep bike fitness and skill from disappearing, and because you enjoy it — not to build FTP.',
            paces: ['Whatever feels right — no target'],
            considerations: [
              'No brick run needed anymore — no race to rehearse for',
              'A short, light ride still counts — the point is presence, not volume',
              'If you fancy pushing harder some weeks, that\'s completely fine too — "might do more some weeks" was your own words'
            ],
            importance: 'Keeping a light bike habit going now is what makes a future triathlon return cheap rather than starting from zero.'
          }]
        }
      ]
    },

    // ================================================================
    {
      id: 'w17',
      number: 17,
      title: 'Threshold steps up — protecting Mon/Fri this time',
      dateRange: '21–27 September',
      year: 2026,
      todayId: 'mon',
      stats: {
        runKm: '~31 km',
        bikeKm: '~25 km',
        swimM: '0m',
        totalHours: '~4:30'
      },
      focusHtml: 'Tuesday\'s 6×1km at 3:41/km average (last rep 3:38) was well ahead of target — Tuesday\'s reps step up to 3×2km at a faster pace to match. No swim this week (life got in the way), so it\'s genuinely just running — the thing to protect this time is Monday and Friday, both missed last week while only Tue/Wed landed. Friday\'s tempo stays at 3km (not extending to 4km yet) since it hasn\'t actually landed once since before the triathlon — extend once it does, not on a fixed schedule regardless of whether it happened.',
      days: [
        {
          id: 'mon', day: 'Mon', date: '21 Sep',
          name: 'Easy run', meta: '7 km · 40 min',
          sessions: [{
            name: 'Easy run', meta: '7 km · 40 min',
            headline: 'Same as always — this is the one to protect this week',
            warmUp: 'First km deliberately slow.',
            mainSet: '7 km continuous at easy aerobic pace, conversational throughout.',
            coolDown: 'Last 500m drop to walk.',
            focus: 'Nothing to prove — just needs to happen. Missed last week; no big deal once, but it\'s doing real work feeding Tuesday and Friday.',
            paces: ['4:50–5:10 /km', 'HR <150', 'RPE 3'],
            considerations: ['Genuinely easy — save the legs for tomorrow'],
            importance: 'Easy aerobic volume, feeding the quality session that follows it.'
          }]
        },
        {
          id: 'tue', day: 'Tue', date: '22 Sep',
          name: 'Run quality — 3 × 2 km threshold', meta: '12 km · 60 min',
          sessions: [{
            name: 'Threshold reps — 3 × 2 km', meta: '12 km · 60 min',
            headline: 'Stepping up off last week\'s strong 6×1km — pace pulled forward, not the original 3:55–4:00 draft',
            warmUp: [
              '15 min easy jog at 5:00–5:15/km — deliberately slow first 5 min',
              '4 × 100m strides — build to fast, not sprints'
            ],
            mainSet: [
              '2 km at 3:48–3:53/km — controlled hard, RPE 7–8',
              '2–3 min easy jog recovery — HR back under 145',
              '2 km at 3:48–3:53/km — same effort, hold form through the second km',
              '2–3 min easy jog recovery',
              '2 km at 3:48–3:53/km — finish strong but controlled, not a repeat of Tuesday\'s all-out last rep'
            ],
            coolDown: '10 min easy jog at 5:00–5:15/km — keep moving at least 5 min after the last rep.',
            focus: 'Last week\'s 6×1km averaged 3:41/km (last rep 3:38) — well inside the original 3:50–3:55 target, so this pace is pulled forward to match. Reps are now twice as long, so there\'s real margin built in rather than just repeating that pace for longer.',
            paces: ['Reps: 3:48–3:53 /km', 'Recovery: 2–3 min jog', 'HR 165–172'],
            considerations: [
              'This is a genuine step up in duration at speed, not just a pace bump — respect the longer rep, don\'t treat km 2 like km 1',
              'Bail rule: 2 reps if the 3rd feels like a genuine reach',
              'Hill reps rotation is the next step once this lands clean'
            ],
            importance: 'The priority session of the week. This is where the 10K progression actually happens.'
          }]
        },
        {
          id: 'wed', day: 'Wed', date: '23 Sep',
          name: 'Rest — no swim this week', meta: 'Life got in the way', rest: true,
          sessions: [{
            name: 'Rest — no swim this week', meta: 'One-off, not a new pattern',
            headline: 'Swim paused this week only — back to normal next week',
            warmUp: '—',
            mainSet: 'No structured training. Optional 15 min mobility if you want it.',
            coolDown: '—',
            focus: 'One missed maintenance swim changes nothing — it\'s only a problem if it becomes the pattern.',
            paces: [],
            considerations: ['Wednesday swim resumes as normal next week'],
            importance: 'Swim is maintenance, not the priority — skipping it once this week to fit life around it costs nothing structurally.'
          }]
        },
        {
          id: 'thu', day: 'Thu', date: '24 Sep',
          name: 'Rest', meta: 'Protects Friday', rest: true,
          sessions: [{
            name: 'Rest', meta: 'Usual rest day',
            headline: 'Standard rest day',
            warmUp: '—',
            mainSet: 'No structured training. Optional 15 min mobility.',
            coolDown: '—',
            focus: 'The buffer between Tuesday\'s quality and Friday\'s tempo.',
            paces: [],
            considerations: [],
            importance: 'Unchanged from the standing template — this day is what makes the Tue/Fri quality spacing work.'
          }]
        },
        {
          id: 'fri', day: 'Fri', date: '25 Sep',
          name: 'Long run + 3km tempo', meta: '12 km · 65 min',
          sessions: [{
            name: 'Long run + 3km tempo finish', meta: '12 km · 65 min',
            headline: 'Second attempt at this — missed last week, still held at 3km rather than extending on a fixed schedule',
            warmUp: 'First 1–2 km deliberately slow — let HR rise naturally.',
            mainSet: [
              '9 km easy at 4:45–5:00 /km (HR <150) — settle in, no pace-chasing',
              '3 km at 4:10–4:20 /km tempo (HR 155–165) — marathon-pace effort, comfortably hard'
            ],
            coolDown: 'Do NOT stop at the end of the tempo — 5 min easy jog, then 5 min walk. Refuel within 20 min.',
            focus: 'This is the session that actually got missed last week, not the one that\'s already progressing — protecting it matters more than progressing it right now.',
            paces: ['Easy: 4:45–5:00 /km', 'Tempo: 4:10–4:20 /km', 'Tempo HR: 155–165'],
            considerations: [
              'Bail rule: 2 km into the tempo and it feels wrong, run the rest easy',
              'Tempo extends to 4 km once this actually lands clean twice — hasn\'t happened yet'
            ],
            importance: 'The week\'s second quality session — trains holding pace on tired legs, which Tuesday\'s fresh-legs reps don\'t. This is the one that slipped last week.'
          }]
        },
        {
          id: 'sat', day: 'Sat', date: '26 Sep',
          name: 'Flexible', meta: 'Your call', rest: true,
          sessions: [{
            name: 'Flexible — rest or easy movement', meta: 'Your call',
            headline: 'Same as it\'s always been — genuinely open',
            warmUp: '—',
            mainSet: 'Rest, easy movement, or whatever fits. No prescription.',
            coolDown: '—',
            focus: 'Unchanged from the standing template.',
            paces: [],
            considerations: [],
            importance: 'A flexible day matters — most weeks don\'t need a fixed session here.'
          }]
        },
        {
          id: 'sun', day: 'Sun', date: '27 Sep',
          name: 'Easy ride', meta: 'Your distance/effort', rest: true,
          sessions: [{
            name: 'Easy/moderate ride — your call', meta: 'Distance and effort flexible',
            headline: 'Kept as normal — say if this needs to drop too given the lighter week',
            warmUp: 'However you\'d normally start.',
            mainSet: 'Ride at whatever distance and effort suits the day — genuinely easy, or a bit more if you\'re enjoying it. No sweet-spot blocks, no structure required.',
            coolDown: 'Easy spin to finish.',
            focus: 'This exists to keep bike fitness and skill from disappearing, and because you enjoy it — not to build FTP.',
            paces: ['Whatever feels right — no target'],
            considerations: [
              'Assumed this is still on — you only flagged swim as out this week, not the bike. Say so if that assumption\'s wrong.',
              'A short, light ride still counts — the point is presence, not volume'
            ],
            importance: 'Keeping a light bike habit going now is what makes a future triathlon return cheap rather than starting from zero.'
          }]
        }
      ]
    },

    // ================================================================
    {
      id: 'w18',
      number: 18,
      title: 'Down week — same targets, still untested',
      dateRange: '28 September–4 October',
      year: 2026,
      todayId: 'mon',
      stats: {
        runKm: '~24 km',
        bikeKm: '~25 km',
        swimM: '~2000m',
        totalHours: '~4:00'
      },
      focusHtml: 'Deliberate down week per the build\'s 3-week rhythm — volume drops, targets don\'t. Last week was decent in substance (a tempo-style long run, an easy run, a swim, a solid 2hr ride) but landed on different days than planned, and the actual 3×2km threshold session never happened — that\'s twice in two weeks one of the two priority running sessions has slipped (Fri\'s tempo the week before, Tue\'s threshold last week). Worth a straight answer: are Mon/Tue/Wed/Fri still realistic as fixed days, or should this track "these sessions, whichever day fits" instead? Either way, this week repeats the same untested targets — 2×2km at 3:48–3:53/km (reduced from 3 reps for the down week) and 8km+3km tempo at 4:10–4:20/km — since neither\'s actually been confirmed yet.',
      days: [
        {
          id: 'mon', day: 'Mon', date: '28 Sep',
          name: 'Easy run', meta: '6 km · 35 min',
          sessions: [{
            name: 'Easy run', meta: '6 km · 35 min',
            headline: 'Down week — slightly shorter than usual',
            warmUp: 'First km deliberately slow.',
            mainSet: '6 km continuous at easy aerobic pace, conversational throughout.',
            coolDown: 'Last 500m drop to walk.',
            focus: 'Down week — this is about presence, not volume.',
            paces: ['4:50–5:10 /km', 'HR <150', 'RPE 3'],
            considerations: ['Genuinely easy — save the legs for Tuesday'],
            importance: 'Easy aerobic volume, feeding the quality session that follows it.'
          }]
        },
        {
          id: 'tue', day: 'Tue', date: '29 Sep',
          name: 'Run quality — 2 × 2 km threshold', meta: '9 km · 48 min',
          sessions: [{
            name: 'Threshold reps — 2 × 2 km', meta: '9 km · 48 min',
            headline: 'Same pace as last week\'s plan, one fewer rep — down week, and still untested',
            warmUp: [
              '15 min easy jog at 5:00–5:15/km',
              '4 × 100m strides — build to fast, not sprints'
            ],
            mainSet: [
              '2 km at 3:48–3:53/km — controlled hard, RPE 7–8',
              '2–3 min easy jog recovery — HR back under 145',
              '2 km at 3:48–3:53/km — same effort'
            ],
            coolDown: '10 min easy jog at 5:00–5:15/km.',
            focus: 'This pace was set two weeks ago off a strong 6×1km result but hasn\'t actually been run at 2km-rep length yet — down week or not, this is the first real test of it.',
            paces: ['Reps: 3:48–3:53 /km', 'Recovery: 2–3 min jog', 'HR 165–172'],
            considerations: [
              'Bail rule: 1 rep if the 2nd feels like a genuine reach',
              '3×2km resumes next week once this lands'
            ],
            importance: 'The priority session of the week — and the one that\'s slipped for two weeks running. Worth protecting.'
          }]
        },
        {
          id: 'wed', day: 'Wed', date: '30 Sep',
          name: 'Swim — endurance', meta: '2000m · 50 min',
          sessions: [{
            name: 'Swim — endurance (Type B)', meta: '2000m · 50 min',
            headline: 'Back to Wednesday if it works — Saturday was fine too last week',
            warmUp: [
              '200m easy free',
              '3 × 20s vertical kicking, 20s rest — "Ankles loose and pointed, not flexed. Kick from the hip — legs stay long, don\'t bicycle from the knee."',
              '2 × 50m zipper drill — "Thumb brushes hip → ribs → armpit every recovery, hand drops in level with the shoulder."',
              '2 × 50m early-catch drill — "Touch hands, then catch instantly — no floating, no counting to one."'
            ],
            mainSet: [
              '3 × 300m at 1:46–1:50 /100m with 45s rest — steady, sustainable',
              '4 × 50m at 1:38–1:42 /100m with 20s rest — sharp finish'
            ],
            coolDown: '200m easy, mixing strokes.',
            focus: 'Maintenance — land it whichever day actually works this week.',
            paces: ['Long/endurance: 1:46–1:50 /100m', 'Speed: 1:38–1:42 /100m'],
            considerations: ['No pressure on the day — Wed is the default slot, not a rule'],
            importance: 'Maintenance swim — keeps the skill and fitness ticking over without asking much of the schedule.'
          }]
        },
        {
          id: 'thu', day: 'Thu', date: '1 Oct',
          name: 'Rest', meta: 'Protects Friday', rest: true,
          sessions: [{
            name: 'Rest', meta: 'Usual rest day',
            headline: 'Standard rest day',
            warmUp: '—',
            mainSet: 'No structured training. Optional 15 min mobility.',
            coolDown: '—',
            focus: 'The buffer between Tuesday\'s quality and Friday\'s tempo.',
            paces: [],
            considerations: [],
            importance: 'Unchanged from the standing template.'
          }]
        },
        {
          id: 'fri', day: 'Fri', date: '2 Oct',
          name: 'Long run + 3km tempo', meta: '11 km · 60 min',
          sessions: [{
            name: 'Long run + 3km tempo finish', meta: '11 km · 60 min',
            headline: 'Down week — same tempo pace, shorter easy portion',
            warmUp: 'First 1–2 km deliberately slow — let HR rise naturally.',
            mainSet: [
              '8 km easy at 4:45–5:00 /km (HR <150)',
              '3 km at 4:10–4:20 /km tempo (HR 155–165) — comfortably hard'
            ],
            coolDown: 'Do NOT stop at the end of the tempo — 5 min easy jog, then 5 min walk. Refuel within 20 min.',
            focus: 'Last week\'s self-directed tempo run landed right at 4:20/km — the slow end of this same target, inside a long run rather than the prescribed structure. Close enough to count as a soft landing; this week is about landing it as written, on the day.',
            paces: ['Easy: 4:45–5:00 /km', 'Tempo: 4:10–4:20 /km', 'Tempo HR: 155–165'],
            considerations: [
              'Bail rule: 2 km into the tempo and it feels wrong, run the rest easy',
              'Tempo extends to 4 km once this lands clean twice in the prescribed shape'
            ],
            importance: 'The week\'s second quality session — trains holding pace on tired legs.'
          }]
        },
        {
          id: 'sat', day: 'Sat', date: '3 Oct',
          name: 'Flexible', meta: 'Your call', rest: true,
          sessions: [{
            name: 'Flexible — rest or easy movement', meta: 'Your call',
            headline: 'Same as it\'s always been — genuinely open',
            warmUp: '—',
            mainSet: 'Rest, easy movement, or whatever fits. No prescription.',
            coolDown: '—',
            focus: 'Unchanged from the standing template.',
            paces: [],
            considerations: [],
            importance: 'A flexible day matters — most weeks don\'t need a fixed session here.'
          }]
        },
        {
          id: 'sun', day: 'Sun', date: '4 Oct',
          name: 'Easy ride', meta: 'Your distance/effort', rest: true,
          sessions: [{
            name: 'Easy/moderate ride — your call', meta: 'Distance and effort flexible',
            headline: 'Last week\'s 2hr ride was a proper session — great sign the bike habit is holding',
            warmUp: 'However you\'d normally start.',
            mainSet: 'Ride at whatever distance and effort suits the day — genuinely easy, or a bit more if you\'re enjoying it.',
            coolDown: 'Easy spin to finish.',
            focus: 'This exists to keep bike fitness and skill from disappearing, and because you enjoy it — not to build FTP.',
            paces: ['Whatever feels right — no target'],
            considerations: ['A short, light ride still counts — the point is presence, not volume'],
            importance: 'Keeping a light bike habit going now is what makes a future triathlon return cheap rather than starting from zero.'
          }]
        }
      ]
    },

    // ================================================================
    {
      id: 'w19',
      number: 19,
      title: 'Confirming full volume before hills/VO2',
      dateRange: '5–11 October',
      year: 2026,
      todayId: 'mon',
      stats: {
        runKm: '~29 km',
        bikeKm: '~20 km',
        swimM: '~2000m',
        totalHours: '~4:15'
      },
      focusHtml: 'Good week — 2×2km landed on the treadmill (working hard but done), easy run in, swim on Wednesday as prescribed, plus a 16km long run with a 3km surge around 4:30/km in the middle (slower than target, but that\'s the extra distance talking, not a fitness problem). Only the bike got skipped. Tuesday goes back to the full 3×2km at the same pace to confirm real volume before moving into hill reps/VO2 work — that step was due this week per the original phase table, but it\'s sliding to next week since 3×2km at full volume hasn\'t actually been confirmed yet (only 2 reps have). Friday holds at the prescribed 9km+3km-at-the-end shape rather than the 16km-with-a-middle-surge version — both are legitimate training, just different sessions; say if you\'d rather the plan built around what you\'re actually gravitating toward. You flagged weekends as the unreliable part and weekdays as solid, which tracks with how this is already structured — Sat/Sun are the flexible/discretionary days, Mon–Fri carry everything that actually needs to land.',
      days: [
        {
          id: 'mon', day: 'Mon', date: '5 Oct',
          name: 'Easy run', meta: '7 km · 40 min',
          sessions: [{
            name: 'Easy run', meta: '7 km · 40 min',
            headline: 'Back to full volume — down week\'s over',
            warmUp: 'First km deliberately slow.',
            mainSet: '7 km continuous at easy aerobic pace, conversational throughout.',
            coolDown: 'Last 500m drop to walk.',
            focus: 'Nothing to prove — Tuesday carries the week\'s priority session.',
            paces: ['4:50–5:10 /km', 'HR <150', 'RPE 3'],
            considerations: ['Genuinely easy — save the legs for tomorrow'],
            importance: 'Easy aerobic volume, feeding the quality session that follows it.'
          }]
        },
        {
          id: 'tue', day: 'Tue', date: '6 Oct',
          name: 'Run quality — 3 × 2 km threshold', meta: '12 km · 60 min',
          sessions: [{
            name: 'Threshold reps — 3 × 2 km', meta: '12 km · 60 min',
            headline: 'Same pace, full volume — confirming before the next step',
            warmUp: [
              '15 min easy jog at 5:00–5:15/km',
              '4 × 100m strides — build to fast, not sprints'
            ],
            mainSet: [
              '2 km at 3:48–3:53/km — controlled hard, RPE 7–8',
              '2–3 min easy jog recovery — HR back under 145',
              '2 km at 3:48–3:53/km — same effort, hold form through the second km',
              '2–3 min easy jog recovery',
              '2 km at 3:48–3:53/km — finish strong but controlled'
            ],
            coolDown: '10 min easy jog at 5:00–5:15/km.',
            focus: 'Last week\'s 2×2km on the treadmill landed at this pace, working hard but controlled — this week adds the third rep back in. Once this lands clean, hill reps/VO2 work is next, not before.',
            paces: ['Reps: 3:48–3:53 /km', 'Recovery: 2–3 min jog', 'HR 165–172'],
            considerations: [
              'Treadmill is fine for this if it suits the week better — good for locking in the exact pace',
              'Bail rule: 2 reps if the 3rd feels like a genuine reach',
              'Hill reps rotation is the next step once this lands clean at full volume'
            ],
            importance: 'The priority session of the week, and of the template generally.'
          }]
        },
        {
          id: 'wed', day: 'Wed', date: '7 Oct',
          name: 'Swim — technique + easy aerobic', meta: '2000m · 50 min',
          sessions: [{
            name: 'Swim — technique + easy aerobic', meta: '2000m · 50 min',
            headline: 'Technique rotation Week A — sinking legs + kick, properly alternated this time',
            warmUp: [
              '200m easy free',
              '3 × 20s vertical kicking, 20s rest — "Ankles loose and pointed, not flexed. Kick from the hip — legs stay long, don\'t bicycle from the knee."',
              '2 × 50m 6-1-6 — "Eyes on the bottom of the pool the entire time — not forward, not up to breathe. Feel the hip roll fully before the single stroke."',
              '2 × 50m side kick — "Hips stacked, bottom arm long. If your legs sink here, it\'s the kick\'s job to fix it, not the arm\'s."',
              '2 × 50m front sculling — "Palms down, small figure-8s — feel pressure build on the forearms before any actual swimming."'
            ],
            mainSet: [
              '3 × 300m at 1:46–1:50 /100m with 45s rest — steady, sustainable',
              '4 × 50m at 1:38–1:42 /100m with 20s rest — sharp finish'
            ],
            coolDown: '200m easy, mixing strokes.',
            focus: 'Week A — sinking legs and weak kick. Last couple of Wednesdays both landed on Week B content; back on the proper A/B alternation from here.',
            paces: ['Long/endurance: 1:46–1:50 /100m', 'Speed: 1:38–1:42 /100m'],
            considerations: ['No pressure on these numbers — land wherever feels right, this is maintenance not testing'],
            importance: 'One weekly swim keeps the skill and a meaningful amount of fitness without asking much of the schedule.'
          }]
        },
        {
          id: 'thu', day: 'Thu', date: '8 Oct',
          name: 'Rest', meta: 'Protects Friday', rest: true,
          sessions: [{
            name: 'Rest', meta: 'Usual rest day',
            headline: 'Standard rest day',
            warmUp: '—',
            mainSet: 'No structured training. Optional 15 min mobility.',
            coolDown: '—',
            focus: 'The buffer between Tuesday\'s quality and Friday\'s tempo.',
            paces: [],
            considerations: [],
            importance: 'Unchanged from the standing template.'
          }]
        },
        {
          id: 'fri', day: 'Fri', date: '9 Oct',
          name: 'Long run + 3km tempo', meta: '12 km · 65 min',
          sessions: [{
            name: 'Long run + 3km tempo finish', meta: '12 km · 65 min',
            headline: 'Held at the prescribed shape — tempo at the end of a shorter run, not mid-way through a longer one',
            warmUp: 'First 1–2 km deliberately slow — let HR rise naturally.',
            mainSet: [
              '9 km easy at 4:45–5:00 /km (HR <150) — settle in, no pace-chasing',
              '3 km at 4:10–4:20 /km tempo (HR 155–165) — comfortably hard, on legs that have already done 9km'
            ],
            coolDown: 'Do NOT stop at the end of the tempo — 5 min easy jog, then 5 min walk. Refuel within 20 min.',
            focus: 'Last week\'s 16km-with-a-mid-run-surge was good training, just a different session — this trains holding pace on genuinely tired legs at the end, which a mid-run surge doesn\'t.',
            paces: ['Easy: 4:45–5:00 /km', 'Tempo: 4:10–4:20 /km', 'Tempo HR: 155–165'],
            considerations: [
              'Bail rule: 2 km into the tempo and it feels wrong, run the rest easy',
              'Tempo extends to 4 km once this lands clean twice in this shape'
            ],
            importance: 'The week\'s second quality session — trains holding pace on tired legs, which Tuesday\'s fresh-legs reps don\'t.'
          }]
        },
        {
          id: 'sat', day: 'Sat', date: '10 Oct',
          name: 'Flexible', meta: 'Your call', rest: true,
          sessions: [{
            name: 'Flexible — rest or easy movement', meta: 'Your call',
            headline: 'Genuinely open — expected to be the tricky one this week',
            warmUp: '—',
            mainSet: 'Rest, easy movement, or whatever fits. No prescription.',
            coolDown: '—',
            focus: 'Unchanged from the standing template.',
            paces: [],
            considerations: [],
            importance: 'A flexible day matters — most weeks don\'t need a fixed session here.'
          }]
        },
        {
          id: 'sun', day: 'Sun', date: '11 Oct',
          name: 'Easy ride', meta: 'Your distance/effort', rest: true,
          sessions: [{
            name: 'Easy/moderate ride — your call', meta: 'Distance and effort flexible',
            headline: 'No pressure if the weekend doesn\'t cooperate again',
            warmUp: 'However you\'d normally start.',
            mainSet: 'Ride at whatever distance and effort suits the day — genuinely easy, or a bit more if you\'re enjoying it.',
            coolDown: 'Easy spin to finish.',
            focus: 'This exists to keep bike fitness and skill from disappearing, and because you enjoy it — not to build FTP.',
            paces: ['Whatever feels right — no target'],
            considerations: ['Skipping it one week costs nothing — it\'s only a problem if it becomes every week'],
            importance: 'Keeping a light bike habit going now is what makes a future triathlon return cheap rather than starting from zero.'
          }]
        }
      ]
    },

    // ================================================================
    {
      id: 'w20',
      number: 20,
      title: 'Into VO2 work — a genuinely new stimulus',
      dateRange: '12–18 October',
      year: 2026,
      todayId: 'mon',
      stats: {
        runKm: '~29 km',
        bikeKm: '~25 km',
        swimM: '~2000m',
        totalHours: '~4:15'
      },
      focusHtml: 'Full 3×2km confirmed clean last week, plus a bonus Sunday session with Izzy — 2×10min (last minute building) at 3:50/km with 10 min recovery, basically 2×2.6km, felt strong throughout. That\'s a second confirmation the threshold pace is solid, so this week moves into VO2 work (6×800m) — a genuinely new stimulus, not just a repeat at a different pace. Monday\'s trimmed slightly given Sunday\'s effort, so Tuesday\'s new session arrives fresh. Friday\'s long+tempo is held at the same prescription again — but this is now several weeks running where it hasn\'t landed in this shape while a weekend long-run-with-tempo keeps happening organically instead, so it\'s worth actually deciding rather than re-flagging again: see the note on Friday\'s session.',
      days: [
        {
          id: 'mon', day: 'Mon', date: '12 Oct',
          name: 'Easy run', meta: '6 km · 35 min',
          sessions: [{
            name: 'Easy run', meta: '6 km · 35 min',
            headline: 'Trimmed slightly — Sunday\'s session with Izzy was real work',
            warmUp: 'First km deliberately slow.',
            mainSet: '6 km continuous at easy aerobic pace, conversational throughout.',
            coolDown: 'Last 500m drop to walk.',
            focus: 'Genuinely easy today so tomorrow\'s new VO2 stimulus lands on fresh legs, not legs still carrying Sunday.',
            paces: ['4:50–5:10 /km', 'HR <150', 'RPE 3'],
            considerations: ['Shorten further if legs still feel Sunday\'s effort'],
            importance: 'Easy aerobic volume, feeding the quality session that follows it.'
          }]
        },
        {
          id: 'tue', day: 'Tue', date: '13 Oct',
          name: 'Run quality — 6 × 800m VO2', meta: '11 km · 58 min',
          sessions: [{
            name: 'VO2 reps — 6 × 800m', meta: '11 km · 58 min',
            headline: 'A new stimulus, not just a new pace — shorter, faster, full recovery',
            warmUp: [
              '15 min easy jog at 5:00–5:15/km',
              '4 × 100m strides — build to fast, not sprints'
            ],
            mainSet: [
              '6 x 800m at 3:40–3:45/km (≈2:56–2:58 per rep) — hard, controlled, RPE 8, same effort throughout — finish controlled, not a blow-up',
              '2–3 min full recovery jog between each rep — let HR properly settle, this isn\'t threshold-style short recovery'
            ],
            coolDown: '10 min easy jog at 5:00–5:15/km.',
            focus: 'Pulled forward from an original 3:45–3:50/km draft — every pace target this block has ended up a touch conservative once actually tested, and threshold work (including Sunday\'s bonus session) has consistently landed faster than planned. First time doing reps this short/fast this block, so treat the pace as a strong starting point, not gospel — adjust by feel on the day.',
            paces: ['Reps: 3:40–3:45 /km', 'Recovery: 2–3 min full jog', 'HR 170+'],
            considerations: [
              'Genuinely new stimulus — don\'t judge it against how threshold reps feel, VO2 reps are meant to bite harder for less total volume',
              'Bail rule: 4 reps if the 5th feels like a genuine reach',
              'Hill reps rotation is the alternative version of this same step, if flat 800m reps don\'t suit a given week'
            ],
            importance: 'The priority session of the week — first Sharpen-phase VO2 session of the block.'
          }]
        },
        {
          id: 'wed', day: 'Wed', date: '14 Oct',
          name: 'Swim — ladder/pyramid (Type E)', meta: '2300m · 55 min',
          sessions: [{
            name: 'Swim — ladder/pyramid (Type E)', meta: '2300m · 55 min',
            headline: 'New shape, not just a new pace — a pyramid set, and a bit longer since recent sessions have felt manageable',
            warmUp: [
              '200m easy free',
              '2 × 50m zipper drill — "Thumb brushes hip → ribs → armpit every single recovery. Hand drops in level with the shoulder — if it feels too wide, that\'s about right."',
              '2 × 50m early-catch drill (no-glide catch-up) — "Touch hands, then catch instantly — no floating, no counting to one. Zero gap between reach and pull."',
              '2 × 50m single-arm freestyle — "Same rule as above on the working arm — the second it stops reaching, start bending the elbow."'
            ],
            mainSet: [
              '100m at 1:38–1:42/100m — sharp, 15s rest',
              '200m at 1:42–1:46/100m — 15s rest',
              '300m at 1:46–1:50/100m — 20s rest',
              '400m at 1:48–1:52/100m — the top of the pyramid, steady and controlled, 20s rest',
              '300m at 1:46–1:50/100m — mirror the way up, 15s rest',
              '200m at 1:42–1:46/100m — 15s rest',
              '100m at 1:38–1:42/100m — finish sharp'
            ],
            coolDown: '200m easy, mixing strokes.',
            focus: 'First time doing the pool work as a pyramid rather than straight reps — same technique focus (Week B: crossover + late catch), genuinely different structure to keep it interesting, plus more total distance than recent weeks.',
            paces: ['Fast (100s): 1:38–1:42 /100m', 'Mid (200s/300s): 1:42–1:50 /100m', 'Peak (400): 1:48–1:52 /100m'],
            considerations: ['Pacing is the point here, not just distance — hold form through the 400 rather than surviving it', 'Rotation now includes this alongside the technique+aerobic/endurance/speed-form/tri-pace sessions — more variety week to week going forward'],
            importance: 'One weekly swim keeps the skill and a meaningful amount of fitness without asking much of the schedule — now with more variation in how that\'s delivered.'
          }]
        },
        {
          id: 'thu', day: 'Thu', date: '15 Oct',
          name: 'Rest', meta: 'Protects Friday', rest: true,
          sessions: [{
            name: 'Rest', meta: 'Usual rest day',
            headline: 'Standard rest day',
            warmUp: '—',
            mainSet: 'No structured training. Optional 15 min mobility.',
            coolDown: '—',
            focus: 'The buffer between Tuesday\'s quality and Friday\'s tempo.',
            paces: [],
            considerations: [],
            importance: 'Unchanged from the standing template.'
          }]
        },
        {
          id: 'fri', day: 'Fri', date: '16 Oct',
          name: 'Long run + 3km tempo', meta: '12 km · 65 min',
          sessions: [{
            name: 'Long run + 3km tempo finish', meta: '12 km · 65 min',
            headline: 'Held again — but this is the point to actually decide what Friday is, not just reprint the same session',
            warmUp: 'First 1–2 km deliberately slow — let HR rise naturally.',
            mainSet: [
              '9 km easy at 4:45–5:00 /km (HR <150)',
              '3 km at 4:10–4:20 /km tempo (HR 155–165) — comfortably hard, on legs that have already done 9km'
            ],
            coolDown: 'Do NOT stop at the end of the tempo — 5 min easy jog, then 5 min walk. Refuel within 20 min.',
            focus: 'This exact shape hasn\'t landed clean in weeks — a weekend long-run-with-tempo keeps happening instead (16km mid-run surge, then 2×2.6km with Izzy) and it\'s clearly good training. Worth just moving this session to the weekend officially rather than reprinting a Friday slot that isn\'t sticking — say the word and next week\'s plan reflects it.',
            paces: ['Easy: 4:45–5:00 /km', 'Tempo: 4:10–4:20 /km', 'Tempo HR: 155–165'],
            considerations: [
              'Bail rule: 2 km into the tempo and it feels wrong, run the rest easy',
              'Tempo extends to 4 km once this lands clean twice in this shape — still hasn\'t happened'
            ],
            importance: 'The week\'s second quality session — trains holding pace on tired legs. Currently the session most worth redesigning around reality.'
          }]
        },
        {
          id: 'sat', day: 'Sat', date: '17 Oct',
          name: 'Flexible', meta: 'Your call', rest: true,
          sessions: [{
            name: 'Flexible — rest or easy movement', meta: 'Your call',
            headline: 'Genuinely open',
            warmUp: '—',
            mainSet: 'Rest, easy movement, or whatever fits. No prescription.',
            coolDown: '—',
            focus: 'Unchanged from the standing template.',
            paces: [],
            considerations: [],
            importance: 'A flexible day matters — most weeks don\'t need a fixed session here.'
          }]
        },
        {
          id: 'sun', day: 'Sun', date: '18 Oct',
          name: 'Easy ride', meta: 'Your distance/effort', rest: true,
          sessions: [{
            name: 'Easy/moderate ride — your call', meta: 'Distance and effort flexible',
            headline: 'Kept as normal — may become the long+tempo slot pending your answer on Friday',
            warmUp: 'However you\'d normally start.',
            mainSet: 'Ride at whatever distance and effort suits the day — genuinely easy, or a bit more if you\'re enjoying it.',
            coolDown: 'Easy spin to finish.',
            focus: 'This exists to keep bike fitness and skill from disappearing, and because you enjoy it — not to build FTP.',
            paces: ['Whatever feels right — no target'],
            considerations: ['A short, light ride still counts — the point is presence, not volume'],
            importance: 'Keeping a light bike habit going now is what makes a future triathlon return cheap rather than starting from zero.'
          }]
        }
      ]
    },

    // ================================================================
    {
      id: 'w21',
      number: 21,
      title: 'Down week — VO2 pace pulled forward again',
      dateRange: '19–25 October',
      year: 2026,
      todayId: 'mon',
      stats: {
        runKm: '~22 km',
        bikeKm: '~30 km',
        swimM: '~2200m',
        totalHours: '~4:00'
      },
      focusHtml: 'Really strong week — the VO2 session beat a brand-new target in bad conditions, swim landed well on the new ladder set, and the long ride was genuinely enjoyed. Only miss was Friday\'s long+tempo (busy, not a motivation issue) — worth naming plainly that this is now five weeks running it hasn\'t landed as written, even after saying you wanted to keep trying. Not re-proposing moving it again unless you want to — just flagging the pattern honestly. This is the scheduled down week: volume drops, but Tuesday\'s pace pulls forward again off last week\'s result (3:38/km average, beating a 3:40–3:45 target) to 3:35–3:40/km for 4×800m.',
      days: [
        {
          id: 'mon', day: 'Mon', date: '19 Oct',
          name: 'Easy run', meta: '6 km · 35 min',
          sessions: [{
            name: 'Easy run', meta: '6 km · 35 min',
            headline: 'Down week — kept modest',
            warmUp: 'First km deliberately slow.',
            mainSet: '6 km continuous at easy aerobic pace, conversational throughout.',
            coolDown: 'Last 500m drop to walk.',
            focus: 'Down week — presence, not volume.',
            paces: ['4:50–5:10 /km', 'HR <150', 'RPE 3'],
            considerations: ['Genuinely easy — save the legs for tomorrow'],
            importance: 'Easy aerobic volume, feeding the quality session that follows it.'
          }]
        },
        {
          id: 'tue', day: 'Tue', date: '20 Oct',
          name: 'Run quality — 4 × 800m VO2', meta: '8 km · 42 min',
          sessions: [{
            name: 'VO2 reps — 4 × 800m', meta: '8 km · 42 min',
            headline: 'Down week volume, pace pulled forward again off last week\'s result',
            warmUp: [
              '15 min easy jog at 5:00–5:15/km',
              '4 × 100m strides — build to fast, not sprints'
            ],
            mainSet: [
              '4 x 800m at 3:35–3:40/km (≈2:50–2:52 per rep) — hard, controlled, RPE 8',
              '2–3 min full recovery jog between each rep'
            ],
            coolDown: '10 min easy jog at 5:00–5:15/km.',
            focus: 'Last week averaged 3:38/km against a 3:40–3:45 target, negative split, in wind and feeling rough at the start — pulling the band forward again rather than repeating a target you\'ve already beaten.',
            paces: ['Reps: 3:35–3:40 /km', 'Recovery: 2–3 min full jog', 'HR 170+'],
            considerations: [
              'Fewer reps this week (down week) — the point is confirming the faster pace holds, not grinding volume',
              'Bail rule: 3 reps if the 4th feels like a genuine reach'
            ],
            importance: 'The priority session of the week.'
          }]
        },
        {
          id: 'wed', day: 'Wed', date: '21 Oct',
          name: 'Swim — broken/negative split (Type F)', meta: '2200m · 55 min',
          sessions: [{
            name: 'Swim — broken/negative split (Type F)', meta: '2200m · 55 min',
            headline: 'Next in the expanded rotation — build pace through a long broken swim',
            warmUp: [
              '200m easy free',
              '3 × 20s vertical kicking, 20s rest — "Ankles loose and pointed, not flexed. Kick from the hip — legs stay long, don\'t bicycle from the knee."',
              '2 × 50m 6-1-6 — "Eyes on the bottom of the pool the entire time — not forward, not up to breathe. Feel the hip roll fully before the single stroke."',
              '2 × 50m side kick — "Hips stacked, bottom arm long. If your legs sink here, it\'s the kick\'s job to fix it, not the arm\'s."',
              '2 × 50m front sculling — "Palms down, small figure-8s — feel pressure build on the forearms before any actual swimming."'
            ],
            mainSet: [
              '4 × 250m at 1:50–1:54/100m with 10s rest — first half, controlled',
              '4 × 250m at 1:44–1:48/100m with 10s rest — second half, genuinely faster than the first',
              '4 × 50m at 1:38–1:42 with 20s rest'
            ],
            coolDown: '200m easy, mixing strokes.',
            focus: 'Week A technique — sinking legs and weak kick. Last week\'s ladder set landed well, keep the variety going.',
            paces: ['First half: 1:50–1:54 /100m', 'Second half: 1:44–1:48 /100m', 'Speed: 1:38–1:42 /100m'],
            considerations: ['The 10s rest is just enough to check the clock, not enough to actually recover — meant to feel continuous', 'Back half needs to be faster, not just "not slower"'],
            importance: 'Maintenance swim with genuine variety now — keeps it interesting week to week.'
          }]
        },
        {
          id: 'thu', day: 'Thu', date: '22 Oct',
          name: 'Rest', meta: 'Protects Friday', rest: true,
          sessions: [{
            name: 'Rest', meta: 'Usual rest day',
            headline: 'Standard rest day',
            warmUp: '—',
            mainSet: 'No structured training. Optional 15 min mobility.',
            coolDown: '—',
            focus: 'The buffer between Tuesday\'s quality and Friday\'s tempo.',
            paces: [],
            considerations: [],
            importance: 'Unchanged from the standing template.'
          }]
        },
        {
          id: 'fri', day: 'Fri', date: '23 Oct',
          name: 'Long run + 3km tempo', meta: '11 km · 60 min',
          sessions: [{
            name: 'Long run + 3km tempo finish', meta: '11 km · 60 min',
            headline: 'Down week — same shape, reduced distance',
            warmUp: 'First 1–2 km deliberately slow — let HR rise naturally.',
            mainSet: [
              '8 km easy at 4:45–5:00 /km (HR <150)',
              '3 km at 4:10–4:20 /km tempo (HR 155–165) — comfortably hard'
            ],
            coolDown: 'Do NOT stop at the end of the tempo — 5 min easy jog, then 5 min walk. Refuel within 20 min.',
            focus: 'Five weeks running this hasn\'t landed in this shape — not changing anything about it unless you want to, just worth knowing honestly rather than quietly reprinting it forever.',
            paces: ['Easy: 4:45–5:00 /km', 'Tempo: 4:10–4:20 /km', 'Tempo HR: 155–165'],
            considerations: [
              'Bail rule: 2 km into the tempo and it feels wrong, run the rest easy',
              'Tempo extends to 4 km once this lands clean twice in this shape'
            ],
            importance: 'The week\'s second quality session — trains holding pace on tired legs.'
          }]
        },
        {
          id: 'sat', day: 'Sat', date: '24 Oct',
          name: 'Flexible', meta: 'Your call', rest: true,
          sessions: [{
            name: 'Flexible — rest or easy movement', meta: 'Your call',
            headline: 'Genuinely open',
            warmUp: '—',
            mainSet: 'Rest, easy movement, or whatever fits. No prescription.',
            coolDown: '—',
            focus: 'Unchanged from the standing template.',
            paces: [],
            considerations: [],
            importance: 'A flexible day matters — most weeks don\'t need a fixed session here.'
          }]
        },
        {
          id: 'sun', day: 'Sun', date: '25 Oct',
          name: 'Easy ride', meta: 'Your distance/effort', rest: true,
          sessions: [{
            name: 'Easy/moderate ride — your call', meta: 'Distance and effort flexible',
            headline: 'Last week\'s long ride was genuinely enjoyed — great sign the bike habit is holding well',
            warmUp: 'However you\'d normally start.',
            mainSet: 'Ride at whatever distance and effort suits the day — genuinely easy, or a bit more if you\'re enjoying it.',
            coolDown: 'Easy spin to finish.',
            focus: 'This exists to keep bike fitness and skill from disappearing, and because you enjoy it — not to build FTP.',
            paces: ['Whatever feels right — no target'],
            considerations: ['A short, light ride still counts — the point is presence, not volume'],
            importance: 'Keeping a light bike habit going now is what makes a future triathlon return cheap rather than starting from zero.'
          }]
        }
      ]
    },

    // ================================================================
    {
      id: 'w22',
      number: 22,
      title: 'Easing back in, and the new split structure starts now',
      dateRange: '26 October–1 November',
      year: 2026,
      todayId: 'tue',
      stats: {
        runKm: '~36 km',
        bikeKm: '~25 km',
        swimM: '~2100m',
        totalHours: '~4:30'
      },
      focusHtml: 'Illness took most of last week — only the Tuesday VO2 session (felt good) plus two easy runs (6km Fri, 8km Sun) landed. Feeling better now, so this week\'s shifted a day later than usual to give one clean easy day first. Agreed 27 Oct: Friday\'s long-run cap is reversed, and tempo/long run split into separate sessions from here (same shape as what worked for the half marathon block) — applied this week rather than waiting for next, so Friday is now a standalone tempo and Saturday a standalone long run, allowed to grow. Days are still shifted one slot later than the standing template just for this week (quality Wed, swim Thu, tempo Fri, long Sat) — back to the normal Mon–Fri layout from next week, now with the new 4-run shape.',
      days: [
        {
          id: 'mon', day: 'Mon', date: '26 Oct',
          name: 'Rest — illness recovery', meta: 'Already past', rest: true,
          sessions: [{
            name: 'Rest', meta: 'Easing back in',
            headline: 'Already behind us — no prescription needed, this reflects what happened',
            warmUp: '—',
            mainSet: 'Recovering from illness — nothing structured.',
            coolDown: '—',
            focus: 'Just a placeholder so the week reads correctly — the real re-entry starts Tuesday.',
            paces: [],
            considerations: [],
            importance: 'Not a missed session — deliberately nothing here.'
          }]
        },
        {
          id: 'tue', day: 'Tue', date: '27 Oct',
          name: 'Easy run', meta: '7 km · 40 min',
          sessions: [{
            name: 'Easy run', meta: '7 km · 40 min',
            headline: 'One clean easy day before quality resumes — you\'ve already proven you can handle 6–8km easy through the illness, this just confirms it',
            warmUp: 'First km deliberately slow.',
            mainSet: '7 km continuous at easy aerobic pace, conversational throughout.',
            coolDown: 'Last 500m drop to walk.',
            focus: 'Genuinely easy — the point is a buffer day, not a test.',
            paces: ['4:50–5:10 /km', 'HR <150', 'RPE 3'],
            considerations: ['Pull back further if anything still feels off'],
            importance: 'Confirms you\'re actually ready before Wednesday\'s quality session.'
          }]
        },
        {
          id: 'wed', day: 'Wed', date: '28 Oct',
          name: 'Run quality — 5 × 3 min VO2', meta: '9 km · 45 min',
          sessions: [{
            name: 'VO2 reps — 5 × 3 min', meta: '9 km · 45 min',
            headline: 'New format (time-based, not distance-based) — same intensity as the 800m reps that have been landing well',
            warmUp: [
              '15 min easy jog at 5:00–5:15/km',
              '4 × 100m strides — build to fast, not sprints'
            ],
            mainSet: [
              '5 x 3 min at ~3:35–3:40/km effort (≈800–840m per rep) — hard, controlled, RPE 8',
              '3 min full recovery jog between each rep'
            ],
            coolDown: '10 min easy jog at 5:00–5:15/km.',
            focus: 'Same pace band as the 800m reps that beat target twice now — this is just a different way of dosing the same VO2 stimulus, by time instead of distance.',
            paces: ['Reps: ~3:35–3:40 /km effort', 'Recovery: 3 min full jog', 'HR 170+'],
            considerations: [
              'First session back after illness — if it doesn\'t feel right, cut to 4 reps rather than push through',
              'Bail rule: 3 reps if the 4th feels like a genuine reach'
            ],
            importance: 'The priority session of the week — easing back in at validated pace, not reduced pace.'
          }]
        },
        {
          id: 'thu', day: 'Thu', date: '29 Oct',
          name: 'Swim — technique + aerobic (Type A)', meta: '2100m · 55 min',
          sessions: [{
            name: 'Swim — technique + aerobic (Type A)', meta: '2100m · 55 min',
            headline: 'Back to Type A — full rotation (A–F) now complete once, starts again here',
            warmUp: [
              '200m easy free',
              '2 × 50m zipper drill — "Thumb brushes hip → ribs → armpit every single recovery. Hand drops in level with the shoulder — if it feels too wide, that\'s about right."',
              '2 × 50m early-catch drill (no-glide catch-up) — "Touch hands, then catch instantly — no floating, no counting to one. Zero gap between reach and pull."',
              '2 × 50m single-arm freestyle — "Same rule as above on the working arm — the second it stops reaching, start bending the elbow."'
            ],
            mainSet: [
              '10 x 100m at 1:42–1:47/100m with 20s rest — aerobic, technique-focused',
              '4 x 50m at 1:38–1:42/100m with 30s rest — sharp finish'
            ],
            coolDown: '200m easy freestyle, mixing strokes.',
            focus: 'Week B technique cues — crossover and late catch. No pressure given the week you\'ve had, land wherever feels right.',
            paces: ['Main: 1:42–1:47 /100m', 'Speed: 1:38–1:42 /100m'],
            considerations: ['First swim back after a week off it — ease into the 100s if needed'],
            importance: 'Maintenance — keeps the skill and fitness ticking over.'
          }]
        },
        {
          id: 'fri', day: 'Fri', date: '30 Oct',
          name: 'Tempo run', meta: '7 km · 38 min',
          sessions: [{
            name: 'Tempo run — standalone', meta: '7 km · 38 min',
            headline: 'First time as its own session — no longer tacked onto the long run',
            warmUp: '2 km easy, building gradually — let HR rise naturally.',
            mainSet: '4 km at 4:10–4:20 /km (HR 155–165) — comfortably hard, sustained.',
            coolDown: '1 km easy jog, then walk. Refuel within 20 min.',
            focus: 'Structural change agreed 27 Oct — tempo and long run split into separate sessions from here, same as what worked for the half marathon block. A standalone session should be a much easier ask than one tacked onto 9km of easy running first, which hadn\'t landed in 6 weeks.',
            paces: ['Easy: 5:00–5:15 /km', 'Tempo: 4:10–4:20 /km', 'Tempo HR: 155–165'],
            considerations: [
              'Bail rule: 1.5 km into the tempo and it feels wrong, run the rest easy',
              'Distance grows gradually from here now it has its own slot'
            ],
            importance: 'The week\'s second quality session — now genuinely its own thing.'
          }]
        },
        {
          id: 'sat', day: 'Sat', date: '31 Oct',
          name: 'Long run', meta: '13 km · 65 min',
          sessions: [{
            name: 'Long run — standalone', meta: '13 km · 65 min',
            headline: 'No longer carries a tempo finish — genuinely easier per-session, and now allowed to grow again',
            warmUp: 'First 1–2 km deliberately slow — let HR rise naturally.',
            mainSet: '13 km continuous at easy aerobic pace (HR <150) — steady, conversational, no pace-chasing.',
            coolDown: 'Last 500m easy, then walk. Refuel within 20 min.',
            focus: 'You said you\'re happy to let this grow again, and splitting it from tempo makes that easier to do safely. Starting at 13km (up from the old capped 9km easy portion) — grows by roughly 1km/week from here, illness-week caution aside.',
            paces: ['Easy: 4:45–5:00 /km', 'HR <150'],
            considerations: ['Purely aerobic — no tempo segment anymore, that\'s Friday\'s job now'],
            importance: 'Builds the aerobic/durability side specifically — separated from speed work so each session does one job well.'
          }]
        },
        {
          id: 'sun', day: 'Sun', date: '1 Nov',
          name: 'Easy ride', meta: 'Your distance/effort', rest: true,
          sessions: [{
            name: 'Easy/moderate ride — your call', meta: 'Distance and effort flexible',
            headline: 'Genuinely easy this week given everything else — enjoy it rather than push it',
            warmUp: 'However you\'d normally start.',
            mainSet: 'Ride at whatever distance and effort suits the day — genuinely easy, or a bit more if you\'re enjoying it.',
            coolDown: 'Easy spin to finish.',
            focus: 'This exists to keep bike fitness and skill from disappearing, and because you enjoy it — not to build FTP.',
            paces: ['Whatever feels right — no target'],
            considerations: ['A short, light ride still counts — the point is presence, not volume'],
            importance: 'Keeping a light bike habit going now is what makes a future triathlon return cheap rather than starting from zero.'
          }]
        }
      ]
    },

    // ================================================================
    {
      id: 'w23',
      number: 23,
      title: 'Football week — tempo recalibrated, long run restarts',
      dateRange: '2–8 November',
      year: 2026,
      todayId: 'mon',
      stats: {
        runKm: '~30 km',
        bikeKm: '~25 km',
        swimM: '0m',
        totalHours: '~4:30'
      },
      focusHtml: 'Good week back from illness. Tuesday\'s VO2 on the treadmill (16.4–16.6 km/h, roughly 3:37–3:40/km) landed inside the band at RPE 9 — the first target this block met rather than beaten, which is exactly what a week after illness should look like, so the VO2 pace holds at 3:35–3:40 rather than pulling forward again. Saturday\'s tempo with Izzy (20 min at 3:55, then 10 min at 4:00, RPE 8) was well above the old 4:10–4:20 prescription — the tempo band moves up to match, and it\'s now a continuous time-based effort, the same kind of steady top-end tempo / low-threshold work that worked for the half marathon block. The standalone long run hasn\'t actually happened yet (swapped to Friday, then missed), so it restarts at 13km rather than growing. Football on Tuesday is this week\'s hard session — no VO2 stacked on top of it.',
      days: [
        {
          id: 'mon', day: 'Mon', date: '2 Nov',
          name: 'Easy run', meta: '6 km · 35 min',
          sessions: [{
            name: 'Easy run', meta: '6 km · 35 min',
            headline: 'Genuinely easy — your own words were that Sunday\'s ride was hard on the legs after Saturday\'s run',
            warmUp: 'First km deliberately slow.',
            mainSet: '6 km continuous at easy aerobic pace, conversational throughout.',
            coolDown: 'Last 500m drop to walk.',
            focus: 'Keeps the legs moving ahead of football tomorrow, nothing more.',
            paces: ['4:50–5:10 /km', 'HR <150', 'RPE 3'],
            considerations: ['Shorten or skip if the legs still feel Sunday\'s ride'],
            importance: 'Easy aerobic volume — no pressure on it this week.'
          }]
        },
        {
          id: 'tue', day: 'Tue', date: '3 Nov',
          name: 'Football', meta: '60 min',
          sessions: [{
            name: 'Football', meta: '60 min · casual game',
            headline: 'This week\'s hard session — football covers it',
            warmUp: 'Active warm-up before kick-off: skips, lateral shuffles, accelerations.',
            mainSet: '60 min 5-a-side or casual game.',
            coolDown: 'Walk 5 min, stretch calves and hamstrings.',
            focus: 'Sprints and change of direction — real high-intensity work, so no VO2 session stacked on top of it this week.',
            paces: ['RPE 6–8 in bursts'],
            considerations: [
              'No additional run quality today — this covers it',
              'If the game falls through and legs are fresh, Wednesday can take the 5 × 3 min VO2 at 3:35–3:40/km instead (use Swap)'
            ],
            importance: 'Free anaerobic and agility work — and the reason Wednesday is a recovery day, not a quality one.'
          }]
        },
        {
          id: 'wed', day: 'Wed', date: '4 Nov',
          name: 'Rest — or a short easy swim', meta: 'Your call', rest: true,
          sessions: [{
            name: 'Rest — optional short easy swim', meta: 'Your call',
            headline: 'Recovery day after football — swim is probably off this week, which is fine',
            warmUp: '—',
            mainSet: 'Rest. If the pool turns out to be reachable, 20–30 min easy (about 1000m, any stroke mix, no pace targets) is a good active-recovery touch after football.',
            coolDown: '—',
            focus: 'The last proper swim was 14 Oct. A light touch keeps the base without asking much of the week — not a requirement.',
            paces: [],
            considerations: ['No swim this week is fine — it just shouldn\'t become a habit'],
            importance: 'Rest after football; swim is maintenance and optional this week.'
          }]
        },
        {
          id: 'thu', day: 'Thu', date: '5 Nov',
          name: 'Rest', meta: 'Protects Friday', rest: true,
          sessions: [{
            name: 'Rest', meta: 'Usual rest day',
            headline: 'Standard rest day',
            warmUp: '—',
            mainSet: 'No structured training. Optional 15 min mobility.',
            coolDown: '—',
            focus: 'The buffer before Friday\'s tempo.',
            paces: [],
            considerations: [],
            importance: 'Unchanged from the standing template.'
          }]
        },
        {
          id: 'fri', day: 'Fri', date: '6 Nov',
          name: 'Tempo run — 25 min continuous', meta: '11 km · 52 min',
          sessions: [{
            name: 'Tempo run — 25 min continuous', meta: '11 km · 52 min',
            headline: 'Recalibrated off Saturday — faster band, and now continuous rather than distance-based',
            warmUp: '2.5–3 km easy at 5:00–5:15/km, building gradually. 4 × 20s relaxed strides to finish.',
            mainSet: '25 min continuous at 4:00–4:05/km (about 6.2 km) — top-end tempo, lower end of threshold, RPE 7–8. Steady, not a race.',
            coolDown: '10 min easy jog at 5:00–5:15/km, then walk. Refuel within 20 min.',
            focus: 'Saturday was 20 min at 3:55, a 3 min walk, then 10 min at 4:00 at RPE 8 — well above the old 4:10–4:20 band. This is set slightly under that because Saturday was run alongside Izzy, and this one has no walk break. Time-based because that is how the half marathon version worked for you.',
            paces: ['Tempo: 4:00–4:05 /km', 'Tempo HR: 160–168', 'Easy: 5:00–5:15 /km'],
            considerations: [
              'If it feels like a race effort at the 12 minute mark, ease 5 sec/km rather than stopping',
              'Duration grows before pace — 30 min at the same pace is the next step once this lands'
            ],
            importance: 'The week\'s main running quality (football was the other hard day) — sustained pace at the edge of threshold, the closest thing in the week to what a 10K actually asks.'
          }]
        },
        {
          id: 'sat', day: 'Sat', date: '7 Nov',
          name: 'Long run', meta: '13 km · 65 min',
          sessions: [{
            name: 'Long run — standalone', meta: '13 km · 65 min',
            headline: 'Restarts at 13km — it hasn\'t happened yet, so it holds here before growing',
            warmUp: 'First 1–2 km deliberately slow — let HR rise naturally.',
            mainSet: '13 km continuous at easy aerobic pace (HR <150) — steady, conversational, no pace-chasing.',
            coolDown: 'Last 500m easy, then walk. Refuel within 20 min.',
            focus: 'This is the session meant to grow, but it has to land once before it does — same rule as the old Friday tempo.',
            paces: ['Easy: 4:45–5:00 /km', 'HR <150'],
            considerations: [
              'Day after tempo — genuinely easy; drop to 11km if the legs are heavy',
              'Grows by roughly 1km a week once it has landed'
            ],
            importance: 'Builds the aerobic base and durability on its own, with no speed work attached.'
          }]
        },
        {
          id: 'sun', day: 'Sun', date: '8 Nov',
          name: 'Easy ride', meta: 'Your distance/effort', rest: true,
          sessions: [{
            name: 'Easy/moderate ride — your call', meta: 'Distance and effort flexible',
            headline: 'Genuinely easy this week — last Sunday\'s 2 hours with the zone 3 blocks was a proper session',
            warmUp: 'However you\'d normally start.',
            mainSet: 'Ride at whatever distance and effort suits the day. No blocks needed.',
            coolDown: 'Easy spin to finish.',
            focus: 'Keeps bike fitness and skill ticking over — it\'s the day after the long run, and last week\'s version was hard on the legs.',
            paces: ['Whatever feels right — no target'],
            considerations: [
              'Weather allowing — shorten or skip freely if it\'s grim',
              'Zone 3 blocks are fine occasionally, just not the day after a long run'
            ],
            importance: 'Keeping a light bike habit going keeps a future triathlon return cheap.'
          }]
        }
      ]
    },

    // ================================================================
    {
      id: 'w24',
      number: 24,
      title: 'Down week — tempo in two blocks, swim returns',
      dateRange: '9–15 November',
      year: 2026,
      todayId: 'mon',
      stats: {
        runKm: '~35 km',
        bikeKm: '~25 km',
        swimM: '~1900m',
        totalHours: '~4:45'
      },
      focusHtml: 'Scheduled down week, and it lands at a good moment. The first standalone long run actually landed on Sunday — 13km easy, and you felt better by the end — so it grows again from next week. The tempo is the one that needs rethinking: you held 4:03 for 15 minutes, so the pace is right, but you weren\'t in it mentally. The sessions that have landed recently all had some structure around them (the treadmill, reps with a walk, running alongside Izzy), so the tempo becomes two blocks with a short break instead of one solo continuous effort — same kind of work, with a reset in the middle. Intensity holds, volume comes down. Next week is where the Peak phase and the race-pace reps start, so this week is about arriving there fresh.',
      days: [
        {
          id: 'mon', day: 'Mon', date: '9 Nov',
          name: 'Easy run', meta: '5 km · 30 min',
          sessions: [{
            name: 'Easy run', meta: '5 km · 30 min',
            headline: 'Short and easy — you ran 13km yesterday',
            warmUp: 'First km deliberately slow.',
            mainSet: '5 km continuous at easy aerobic pace, conversational throughout.',
            coolDown: 'Last 500m drop to walk.',
            focus: 'Down week — presence, not volume.',
            paces: ['4:50–5:10 /km', 'HR <150', 'RPE 3'],
            considerations: ['Skip it if the legs feel flat after yesterday'],
            importance: 'Easy aerobic volume feeding tomorrow\'s quality session.'
          }]
        },
        {
          id: 'tue', day: 'Tue', date: '10 Nov',
          name: 'Run quality — 4 × 800m VO2', meta: '8 km · 42 min',
          sessions: [{
            name: 'VO2 reps — 4 × 800m', meta: '8 km · 42 min',
            headline: 'Down-week volume, same pace band — football covered last Tuesday so this is the first VO2 since 27 Oct',
            warmUp: [
              '15 min easy jog at 5:00–5:15/km',
              '4 × 100m strides — build to fast, not sprints'
            ],
            mainSet: [
              '4 x 800m at 3:35–3:40/km (≈2:50–2:52 per rep) — hard, controlled, RPE 8',
              '2 min walk recovery between each rep'
            ],
            coolDown: '10 min easy jog at 5:00–5:15/km.',
            focus: 'Fewer reps for the down week, not a faster band — the pace holds at 3:35–3:40 after a tougher week.',
            paces: ['Reps: 3:35–3:40 /km', 'Recovery: 2 min walk', 'HR 170+'],
            considerations: [
              'Bail rule: 3 reps if the 4th feels like a genuine reach',
              'Treadmill is fine — set 1% incline so it matches outdoor effort'
            ],
            importance: 'The priority session of the week.'
          }]
        },
        {
          id: 'wed', day: 'Wed', date: '11 Nov',
          name: 'Swim — technique + aerobic (Type A)', meta: '1900m · 50 min',
          sessions: [{
            name: 'Swim — technique + aerobic (Type A)', meta: '1900m · 50 min',
            headline: 'First swim since 14 Oct — easing back in, a little shorter than the recent longer sessions',
            warmUp: [
              '200m easy free',
              '3 × 20s vertical kicking, 20s rest — "Ankles loose and pointed, not flexed. Kick from the hip — legs stay long, don\'t bicycle from the knee."',
              '2 × 50m 6-1-6 — "Eyes on the bottom of the pool the entire time — not forward, not up to breathe. Feel the hip roll fully before the single stroke."',
              '2 × 50m side kick — "Hips stacked, bottom arm long. If your legs sink here, it\'s the kick\'s job to fix it, not the arm\'s."',
              '2 × 50m front sculling — "Palms down, small figure-8s — feel pressure build on the forearms before any actual swimming."'
            ],
            mainSet: [
              '8 x 100m at 1:42–1:47/100m with 20s rest — aerobic, technique-focused',
              '4 x 50m at 1:38–1:42/100m with 30s rest — sharp finish'
            ],
            coolDown: '200m easy freestyle, mixing strokes.',
            focus: 'Week A technique — sinking legs and weak kick. Last swim you actually did was Week B, so this carries the alternation on.',
            paces: ['Main: 1:42–1:47 /100m', 'Speed: 1:38–1:42 /100m'],
            considerations: ['Nearly four weeks out of the water — ease into the 100s if the first few feel heavy'],
            importance: 'Maintenance — keeps the skill and fitness ticking over.'
          }]
        },
        {
          id: 'thu', day: 'Thu', date: '12 Nov',
          name: 'Rest', meta: 'Protects Friday', rest: true,
          sessions: [{
            name: 'Rest', meta: 'Usual rest day',
            headline: 'Standard rest day',
            warmUp: '—',
            mainSet: 'No structured training. Optional 15 min mobility.',
            coolDown: '—',
            focus: 'The buffer before Friday\'s tempo.',
            paces: [],
            considerations: [],
            importance: 'Unchanged from the standing template.'
          }]
        },
        {
          id: 'fri', day: 'Fri', date: '13 Nov',
          name: 'Tempo run — 2 × 10 min', meta: '10 km · 48 min',
          sessions: [{
            name: 'Tempo run — 2 × 10 min', meta: '10 km · 48 min',
            headline: 'Same pace, split into two blocks — the continuous solo version is where it went wrong last time',
            warmUp: '2.5–3 km easy at 5:00–5:15/km, building gradually. 4 × 20s relaxed strides to finish.',
            mainSet: [
              '2 x 10 min at 4:00–4:05/km — top-end tempo, lower end of threshold, RPE 7–8',
              '2 min easy jog or walk between the two blocks'
            ],
            coolDown: '10 min easy jog at 5:00–5:15/km, then walk. Refuel within 20 min.',
            focus: 'You held 4:03 for 15 minutes last Saturday, so the pace is right — it was the flat, solo, continuous format that stopped it. Two blocks with a break matches the session with Izzy that went well (20 min, a short walk, then 10). Down week, so 20 minutes of work rather than 25.',
            paces: ['Tempo: 4:00–4:05 /km', 'Tempo HR: 160–168', 'Easy: 5:00–5:15 /km'],
            considerations: [
              'If the first block feels like a race effort, ease 5 sec/km in the second rather than stopping',
              'Blocks lengthen before they rejoin: 2 × 12, then 3 × 10, then back to one continuous effort once it feels easy',
              'If you\'re flat again, a shorter session that finishes beats a long one that doesn\'t'
            ],
            importance: 'The week\'s second quality run — sustained pace at the edge of threshold.'
          }]
        },
        {
          id: 'sat', day: 'Sat', date: '14 Nov',
          name: 'Long run', meta: '12 km · 60 min',
          sessions: [{
            name: 'Long run — standalone', meta: '12 km · 60 min',
            headline: 'Down-week trim after landing 13km — grows again from next week',
            warmUp: 'First 1–2 km deliberately slow — let HR rise naturally.',
            mainSet: '12 km continuous at easy aerobic pace (HR <150) — steady, conversational, no pace-chasing.',
            coolDown: 'Last 500m easy, then walk. Refuel within 20 min.',
            focus: 'It landed once, so the rule is satisfied — it grows by roughly 1km a week from W25.',
            paces: ['Easy: 4:45–5:00 /km', 'HR <150'],
            considerations: ['Day after tempo — genuinely easy; drop to 10km if the legs are heavy'],
            importance: 'Builds the aerobic base and durability on its own, with no speed work attached.'
          }]
        },
        {
          id: 'sun', day: 'Sun', date: '15 Nov',
          name: 'Easy ride', meta: 'Your distance/effort', rest: true,
          sessions: [{
            name: 'Easy/moderate ride — your call', meta: 'Distance and effort flexible',
            headline: 'No ride last week — easy, weather permitting, skip freely if it\'s grim',
            warmUp: 'However you\'d normally start.',
            mainSet: 'Ride at whatever distance and effort suits the day. No blocks needed.',
            coolDown: 'Easy spin to finish.',
            focus: 'Keeps bike fitness and skill ticking over, and the last day before Peak starts.',
            paces: ['Whatever feels right — no target'],
            considerations: ['A short, light ride still counts — the point is presence, not volume'],
            importance: 'Keeping a light bike habit going keeps a future triathlon return cheap.'
          }]
        }
      ]
    },

    // ================================================================
    {
      id: 'w25',
      number: 25,
      title: 'Peak starts — re-entry first, then race-pace reps',
      dateRange: '16–22 November',
      year: 2026,
      todayId: 'mon',
      stats: {
        runKm: '~40 km',
        bikeKm: '~25 km',
        swimM: '0m',
        totalHours: '~4:30'
      },
      focusHtml: 'Peak phase starts this week, after two broken weeks — only Tuesday\'s VO2 landed last week and nothing since. Your idea is the better way in: the missed tempo comes first today as a re-entry, then a rest day, then the first race-pace reps on Wednesday, so they don\'t arrive on cold legs. It\'s the same amount of hard running as a normal week, just reordered. Volume stays modest (three runs, with a short optional one on Friday) because last week was close to empty. The first race-pace session starts slightly under 3:42 so it can land: 3 x 2km at 3:44–3:48, building to 4 x 2km at 3:42–3:45 next week if it goes well. With eight weeks to race day I think consistency is the lever now rather than fitness — these sessions are the evidence for whether 3:42 holds. You\'ve asked to put the mileage up, so Friday is now a short easy run rather than an optional rest, and short easy runs go into the free slots from here on — built up gradually rather than in one jump, with Thursday kept as the one full rest day.',
      days: [
        {
          id: 'mon', day: 'Mon', date: '16 Nov',
          name: 'Tempo run — 2 × 10 min', meta: '10 km · 48 min',
          sessions: [{
            name: 'Tempo run — 2 × 10 min', meta: '10 km · 48 min',
            headline: 'The missed tempo, moved to today as the re-entry run — nothing since last Tuesday',
            warmUp: '2.5–3 km easy at 5:00–5:15/km, building gradually. 4 × 20s relaxed strides to finish.',
            mainSet: [
              '2 x 10 min at 4:00–4:05/km — top-end tempo, lower end of threshold, RPE 7–8',
              '2 min easy jog or walk between the two blocks'
            ],
            coolDown: '10 min easy jog at 5:00–5:15/km, then walk. Refuel within 20 min.',
            focus: 'First run in six days, so this is a controlled re-entry, not a test. If the first block is flat, do one block and finish easy — that still counts.',
            paces: ['Tempo: 4:00–4:05 /km', 'Tempo HR: 160–168', 'Easy: 5:00–5:15 /km'],
            considerations: [
              'If the first block feels like a race effort, ease 5 sec/km in the second rather than stopping',
              'Wednesday\'s reps are the key session — keep today at RPE 7, not 8'
            ],
            importance: 'Gets the legs moving before the first race-pace session of the Peak phase.'
          }]
        },
        {
          id: 'tue', day: 'Tue', date: '17 Nov',
          name: 'Rest', meta: 'Between tempo and reps', rest: true,
          sessions: [{
            name: 'Rest', meta: 'Full rest day',
            headline: 'The buffer between today\'s tempo and tomorrow\'s race-pace reps',
            warmUp: '—',
            mainSet: 'No structured training. Optional 15 min mobility.',
            coolDown: '—',
            focus: 'Two quality sessions 48 hours apart only works with a proper rest day between them.',
            paces: [],
            considerations: [],
            importance: 'What makes the Monday / Wednesday ordering work.'
          }]
        },
        {
          id: 'wed', day: 'Wed', date: '18 Nov',
          name: 'Run quality — 3 × 2 km race pace', meta: '12 km · 55 min',
          sessions: [{
            name: 'Race-pace reps — 3 × 2 km', meta: '12 km · 55 min',
            headline: 'First race-pace reps of the block — starting just under 3:42 on purpose',
            warmUp: [
              '15 min easy jog at 5:00–5:15/km',
              '4 × 100m strides — build to fast, not sprints'
            ],
            mainSet: [
              '3 x 2km at 3:44–3:48/km — controlled hard, RPE 8, even pace across all three',
              '2–3 min walk or easy jog between each rep'
            ],
            coolDown: '10 min easy jog at 5:00–5:15/km.',
            focus: 'Peak phase begins — from here the reps move toward 3:42, which is what the whole build is for. Starting slightly under it because of two light weeks: landing the session matters more than hitting the number. 4 x 2km at 3:42–3:45 next week if this lands.',
            paces: ['Reps: 3:44–3:48 /km', 'Recovery: 2–3 min walk or jog', 'HR 165–172'],
            considerations: [
              'Treadmill is fine — set 1% incline so it matches outdoor effort',
              'Bail rule: 2 reps if the 3rd feels like a genuine reach',
              'If Monday\'s tempo was a struggle, drop to 2 reps rather than pushing through'
            ],
            importance: 'The key session of the Peak phase — this is where "can you hold 3:42" starts getting answered.'
          }]
        },
        {
          id: 'thu', day: 'Thu', date: '19 Nov',
          name: 'Rest', meta: 'Protects Saturday', rest: true,
          sessions: [{
            name: 'Rest', meta: 'Usual rest day',
            headline: 'Swim is off the plan — if you ever can get to the pool, it\'s a bonus, not a requirement',
            warmUp: '—',
            mainSet: 'No structured training. Optional 15 min mobility.',
            coolDown: '—',
            focus: 'The buffer after Wednesday\'s reps and ahead of the weekend.',
            paces: [],
            considerations: [],
            importance: 'Recovery between the race-pace reps and Saturday\'s long run.'
          }]
        },
        {
          id: 'fri', day: 'Fri', date: '20 Nov',
          name: 'Easy run', meta: '5 km · 30 min',
          sessions: [{
            name: 'Easy run', meta: '5 km · 30 min',
            headline: 'Short and easy — the first of the extra mileage you asked for',
            warmUp: 'First km deliberately slow.',
            mainSet: '5 km continuous at easy aerobic pace, conversational throughout.',
            coolDown: 'Last 500m drop to walk.',
            focus: 'Friday\'s usual tempo was done on Monday this week, so this slot takes an easy run instead. It sits the day before the long run, so it has to stay genuinely easy.',
            paces: ['4:50–5:10 /km', 'HR <150', 'RPE 3'],
            considerations: ['Drop it if the legs are heavy after Wednesday — Saturday matters more'],
            importance: 'Easy aerobic volume, building the weekly mileage up gradually.'
          }]
        },
        {
          id: 'sat', day: 'Sat', date: '21 Nov',
          name: 'Long run', meta: '13 km · 65 min',
          sessions: [{
            name: 'Long run — standalone', meta: '13 km · 65 min',
            headline: 'Back to 13km — the distance that landed; it grows again once this week is done',
            warmUp: 'First 1–2 km deliberately slow — let HR rise naturally.',
            mainSet: '13 km continuous at easy aerobic pace (HR <150) — steady, conversational, no pace-chasing.',
            coolDown: 'Last 500m easy, then walk. Refuel within 20 min.',
            focus: 'Holding at the distance that actually landed rather than adding after a week that was nearly empty.',
            paces: ['Easy: 4:45–5:00 /km', 'HR <150'],
            considerations: ['Drop to 11km if the legs are heavy after Wednesday'],
            importance: 'Builds the aerobic base and durability on its own, with no speed work attached.'
          }]
        },
        {
          id: 'sun', day: 'Sun', date: '22 Nov',
          name: 'Easy ride', meta: 'Your distance/effort', rest: true,
          sessions: [{
            name: 'Easy/moderate ride — your call', meta: 'Distance and effort flexible',
            headline: 'Easy ride, weather permitting — or a 4–5km easy run instead if you\'d rather the mileage. Skip freely if it\'s grim.',
            warmUp: 'However you\'d normally start.',
            mainSet: 'Ride at whatever distance and effort suits the day. No blocks needed.',
            coolDown: 'Easy spin to finish.',
            focus: 'Keeps bike fitness and skill ticking over.',
            paces: ['Whatever feels right — no target'],
            considerations: ['A short, light ride still counts — the point is presence, not volume'],
            importance: 'Keeping a light bike habit going keeps a future triathlon return cheap.'
          }]
        }
      ]
    },

    // ================================================================
    {
      id: 'w26',
      number: 26,
      title: 'Race-pace reps outdoors, tempo moves to Thursday',
      dateRange: '23–29 November',
      year: 2026,
      todayId: 'mon',
      stats: {
        runKm: '~40 km',
        bikeKm: '~25 km',
        swimM: '0m',
        totalHours: '~4:30'
      },
      focusHtml: 'Good week. The tempo blocks ran 3:58 and 3:55 against a 4:00–4:05 target, and Saturday\'s 30 minutes at 3:53 was a strong threshold run — a long way from the 4:10–4:20 tempo of September. Two things to correct. The reps on the treadmill didn\'t land (2.5 of 3), and you feel much better outside, so this week\'s race-pace session is outdoors at the same 3:44–3:48 — pace and volume hold until it lands. And Saturday became a threshold run, which made three hard sessions in a week plus hill repeats on Sunday; this week the long run is easy again and the tempo gets its own day. Friday is the one slot that hasn\'t been landing, so it becomes the rest day and the tempo moves to Thursday: Tuesday and Thursday are the quality days, Monday and Wednesday easy, Saturday long. Next week is the down week.',
      days: [
        {
          id: 'mon', day: 'Mon', date: '23 Nov',
          name: 'Easy run', meta: '5 km · 30 min',
          sessions: [{
            name: 'Easy run', meta: '5 km · 30 min',
            headline: 'Shake-out — you said the legs were rough after Sunday',
            warmUp: 'First km deliberately slow.',
            mainSet: '5 km continuous at easy aerobic pace, conversational throughout.',
            coolDown: 'Last 500m drop to walk.',
            focus: 'Keeps the legs moving ahead of tomorrow\'s race-pace reps — nothing to prove today.',
            paces: ['4:50–5:10 /km', 'HR <150', 'RPE 3'],
            considerations: ['Skip it or cut it to 3km if the legs are still heavy'],
            importance: 'Easy aerobic volume feeding tomorrow\'s quality session.'
          }]
        },
        {
          id: 'tue', day: 'Tue', date: '24 Nov',
          name: 'Run quality — 3 × 2 km race pace', meta: '12 km · 55 min',
          sessions: [{
            name: 'Race-pace reps — 3 × 2 km', meta: '12 km · 55 min',
            headline: 'Race-pace reps again, outdoors this time — the treadmill version stopped at 2.5 reps',
            warmUp: [
              '15 min easy jog at 5:00–5:15/km',
              '4 × 100m strides — build to fast, not sprints'
            ],
            mainSet: [
              '3 x 2km at 3:44–3:48/km — controlled hard, RPE 8, even pace across all three',
              '2–3 min walk or easy jog between each rep'
            ],
            coolDown: '10 min easy jog at 5:00–5:15/km.',
            focus: 'Last week\'s attempt was on the treadmill and you\'ve said you feel much better outside, so this is the real test of the pace. Same volume and pace until it lands clean — 4 x 2km at 3:42–3:45 is the step after, in W28.',
            paces: ['Reps: 3:44–3:48 /km', 'Recovery: 2–3 min walk or jog', 'HR 165–172'],
            considerations: [
              'Outdoors if at all possible — if it has to be the treadmill, set 1% incline',
              'Bail rule: 2 reps if the 3rd feels like a genuine reach',
              'Note each rep\'s pace for the check-in — last week\'s splits are missing, and the pace can only be set properly from evidence'
            ],
            importance: 'The key session of the Peak phase — this is where "can you hold 3:42" gets answered.'
          }]
        },
        {
          id: 'wed', day: 'Wed', date: '25 Nov',
          name: 'Easy run', meta: '4 km · 25 min',
          sessions: [{
            name: 'Easy run', meta: '4 km · 25 min',
            headline: 'Short recovery run between the two quality days — optional if the legs are flat',
            warmUp: 'First km deliberately slow.',
            mainSet: '4 km continuous at easy aerobic pace, conversational throughout.',
            coolDown: 'Last 500m drop to walk.',
            focus: 'The extra mileage you asked for, in the slot where it costs least.',
            paces: ['4:50–5:10 /km', 'HR <150', 'RPE 3'],
            considerations: ['Skip it rather than run it tired — Thursday matters more'],
            importance: 'Easy aerobic volume, building the weekly mileage up gradually.'
          }]
        },
        {
          id: 'thu', day: 'Thu', date: '26 Nov',
          name: 'Tempo run — 2 × 12 min', meta: '11 km · 52 min',
          sessions: [{
            name: 'Tempo run — 2 × 12 min', meta: '11 km · 52 min',
            headline: 'Tempo moves here from Friday — Friday is the rest day now',
            warmUp: '2.5–3 km easy at 5:00–5:15/km, building gradually. 4 × 20s relaxed strides to finish.',
            mainSet: [
              '2 x 12 min at 3:55–4:00/km — threshold-adjacent, RPE 7–8',
              '2 min easy jog between the two blocks'
            ],
            coolDown: '10 min easy jog at 5:00–5:15/km, then walk. Refuel within 20 min.',
            focus: 'Last Monday\'s blocks ran 3:58 and 3:55 and Saturday\'s 30 minutes averaged 3:53, so the tempo band moves up to 3:55–4:00. 2 x 12 is the planned step up from 2 x 10; it\'s two days after the reps, so same band rather than faster.',
            paces: ['Tempo: 3:55–4:00 /km', 'Tempo HR: 162–170', 'Easy: 5:00–5:15 /km'],
            considerations: [
              'Outdoors if possible',
              'If the legs are flat after Tuesday, drop to 2 x 10 min'
            ],
            importance: 'The week\'s second quality session — sustained pace at the edge of threshold.'
          }]
        },
        {
          id: 'fri', day: 'Fri', date: '27 Nov',
          name: 'Rest', meta: 'Protects Saturday', rest: true,
          sessions: [{
            name: 'Rest', meta: 'Full rest day',
            headline: 'Friday is the rest day now — it\'s the slot that hasn\'t been landing',
            warmUp: '—',
            mainSet: 'No structured training. Optional 15 min mobility.',
            coolDown: '—',
            focus: 'The one genuinely full rest day, and the buffer before Saturday\'s long run.',
            paces: [],
            considerations: [],
            importance: 'Putting rest where the week keeps breaking means nothing is missed.'
          }]
        },
        {
          id: 'sat', day: 'Sat', date: '28 Nov',
          name: 'Long run', meta: '13 km · 65 min',
          sessions: [{
            name: 'Long run — standalone', meta: '13 km · 65 min',
            headline: 'Easy again — last week\'s threshold run was good, but this slot is the aerobic one',
            warmUp: 'First 1–2 km deliberately slow — let HR rise naturally.',
            mainSet: '13 km continuous at easy aerobic pace (HR <150) — steady, conversational, no pace-chasing.',
            coolDown: 'Last 500m easy, then walk. Refuel within 20 min.',
            focus: 'Tempo has its own day now, so this one can do its own job: aerobic volume, which is what the extra mileage is for. Holding at 13km rather than growing, because the last Saturday wasn\'t an easy run.',
            paces: ['Easy: 4:45–5:00 /km', 'HR <150'],
            considerations: [
              'A long threshold run is Thursday\'s job, not this one\'s',
              'Drop to 11km if the legs are heavy'
            ],
            importance: 'Builds the aerobic base and durability, with no speed work attached.'
          }]
        },
        {
          id: 'sun', day: 'Sun', date: '29 Nov',
          name: 'Easy ride', meta: 'Your distance/effort', rest: true,
          sessions: [{
            name: 'Easy/moderate ride — your call', meta: 'Distance and effort flexible',
            headline: 'Genuinely easy — hill repeats are a quality session, and the legs were already rough last Sunday',
            warmUp: 'However you\'d normally start.',
            mainSet: 'Ride at whatever distance and effort suits the day. No blocks — or a 4–5km easy run instead if you\'d rather the mileage.',
            coolDown: 'Easy spin to finish.',
            focus: 'Keeps bike fitness ticking over without adding to a hard week.',
            paces: ['Whatever feels right — no target'],
            considerations: ['Skip or shorten freely — next week is the down week'],
            importance: 'Keeping a light bike habit going keeps a future triathlon return cheap.'
          }]
        }
      ]
    },

    // ================================================================
    {
      id: 'w27',
      number: 27,
      title: 'Down week — the hip decides',
      dateRange: '30 November–6 December',
      year: 2026,
      todayId: 'mon',
      stats: {
        runKm: '~28 km',
        bikeKm: '~35 km',
        swimM: '0m',
        totalHours: '~3:45'
      },
      focusHtml: 'Scheduled down week, and a sensible one to be careful in. Last week the gym was closed and the weather stopped the outdoor sessions, so only Monday\'s run landed, and the hip started to ache towards the end of the week — noticeable walking around, not on the bike. The rule for this week is that the hip decides. An easy run today is the test: if it\'s quiet during the run and when you\'re walking around the next morning, Tuesday\'s race-pace reps go ahead at down-week volume (2 x 2km, outdoors if the weather allows). If not, the hard session becomes a ride and nothing is lost. Six weeks is plenty of time to get a good race out of what\'s already banked; trying to make up two missed weeks is the thing that would cost you. Saturday is the ride and Sunday the long run, as you suggested, a little shorter than usual.',
      days: [
        {
          id: 'mon', day: 'Mon', date: '30 Nov',
          name: 'Easy run — hip check', meta: '4 km · 25 min',
          sessions: [{
            name: 'Easy run — hip check', meta: '4 km · 25 min',
            headline: 'The test run — how the hip feels decides the rest of the week',
            warmUp: 'First km deliberately slow.',
            mainSet: '4 km at very easy pace, conversational throughout. Walk if anything niggles.',
            coolDown: 'Last 500m drop to walk.',
            focus: 'Not a fitness session — a check. How the hip feels during the run, and when you\'re walking around tomorrow morning, is what matters.',
            paces: ['5:00–5:20 /km', 'HR <145', 'RPE 2–3'],
            considerations: [
              'Stop and walk home if the hip hurts while running — don\'t finish it for the sake of it',
              'Tomorrow morning: if walking around is no worse than last week, Tuesday is on'
            ],
            importance: 'Tells us whether this week can include running quality or not.'
          }]
        },
        {
          id: 'tue', day: 'Tue', date: '1 Dec',
          name: 'Run quality — 2 × 2 km race pace', meta: '10 km · 48 min',
          sessions: [{
            name: 'Race-pace reps — 2 × 2 km', meta: '10 km · 48 min',
            headline: 'Race-pace reps at down-week volume — only if the hip check was clean',
            warmUp: [
              '15 min easy jog at 5:00–5:15/km',
              '4 × 100m strides — build to fast, not sprints'
            ],
            mainSet: [
              '2 x 2km at 3:44–3:48/km — controlled hard, RPE 8, even pace across both',
              '2–3 min walk between the two reps'
            ],
            coolDown: '10 min easy jog at 5:00–5:15/km.',
            focus: 'Same pace and session as W26, which hasn\'t been run outdoors yet — volume cut to two reps for the down week and the hip.',
            paces: ['Reps: 3:44–3:48 /km', 'Recovery: 2–3 min walk', 'HR 165–172'],
            considerations: [
              'If the hip check wasn\'t clean, swap this for an easy ride and carry on — the reps aren\'t going anywhere',
              'Outdoors if the weather allows; treadmill only as a fallback, with 1% incline',
              'Stop after one rep if the hip changes your stride. Note each rep\'s pace for the check-in'
            ],
            importance: 'The one quality run this week, and only if the hip allows it.'
          }]
        },
        {
          id: 'wed', day: 'Wed', date: '2 Dec',
          name: 'Rest', meta: 'See how the hip responds', rest: true,
          sessions: [{
            name: 'Rest', meta: 'Full rest day',
            headline: 'Rest — a day to see how the hip responds to Tuesday',
            warmUp: '—',
            mainSet: 'No structured training. Optional 15 min mobility.',
            coolDown: '—',
            focus: 'Gives the hip a day to show whether it\'s happy before any more running.',
            paces: [],
            considerations: [],
            importance: 'Recovery between the quality day and Thursday\'s run.'
          }]
        },
        {
          id: 'thu', day: 'Thu', date: '3 Dec',
          name: 'Easy run', meta: '5 km · 30 min',
          sessions: [{
            name: 'Easy run', meta: '5 km · 30 min',
            headline: 'Easy, and a second hip check before the weekend',
            warmUp: 'First km deliberately slow.',
            mainSet: '5 km continuous at easy aerobic pace, conversational throughout.',
            coolDown: 'Last 500m drop to walk.',
            focus: 'Keeps the legs ticking over, and tells us whether Sunday\'s long run is a good idea.',
            paces: ['4:50–5:10 /km', 'HR <150', 'RPE 3'],
            considerations: ['Same rule as Monday — stop and walk if the hip hurts'],
            importance: 'Easy aerobic volume, kept modest this week.'
          }]
        },
        {
          id: 'fri', day: 'Fri', date: '4 Dec',
          name: 'Rest', meta: 'Protects the weekend', rest: true,
          sessions: [{
            name: 'Rest', meta: 'Full rest day',
            headline: 'Full rest',
            warmUp: '—',
            mainSet: 'No structured training. Optional 15 min mobility.',
            coolDown: '—',
            focus: 'The buffer before the weekend.',
            paces: [],
            considerations: [],
            importance: 'Friday as the rest day — the slot that hasn\'t been landing.'
          }]
        },
        {
          id: 'sat', day: 'Sat', date: '5 Dec',
          name: 'Easy ride — Z2', meta: '60–75 min', rest: true,
          sessions: [{
            name: 'Easy ride — Z2', meta: '60–75 min · easy',
            headline: 'Swapped with Sunday, as you suggested — ride Saturday, long run Sunday',
            warmUp: 'Easy spin to start.',
            mainSet: '60–75 min steady Zone 2, conversational throughout, flat or rolling. No hard efforts.',
            coolDown: 'Easy spin to finish.',
            focus: 'Aerobic work that doesn\'t load the hip the way running does, and it keeps Sunday\'s long run fresh.',
            paces: ['Zone 2 — conversational, RPE 3–4'],
            considerations: [
              'No hill repeats or blocks — easy means easy',
              'Skip freely if the weather is grim; it isn\'t a session to make up'
            ],
            importance: 'Keeps fitness ticking over while the hip settles.'
          }]
        },
        {
          id: 'sun', day: 'Sun', date: '6 Dec',
          name: 'Long run', meta: '10 km · 52 min',
          sessions: [{
            name: 'Long run — easy', meta: '10 km · 52 min',
            headline: 'Easy long run — trimmed to 10km for the down week and the hip',
            warmUp: 'First 1–2 km deliberately slow — let HR rise naturally.',
            mainSet: '10 km continuous at easy aerobic pace (HR <150) — steady, conversational, no pace-chasing.',
            coolDown: 'Last 500m easy, then walk. Refuel within 20 min.',
            focus: 'The last easy long run was 13km on 8 Nov. It goes back toward 12–13km next week if the hip allows.',
            paces: ['Easy: 4:45–5:00 /km', 'HR <150'],
            considerations: [
              'Only if the hip has been quiet all week — otherwise 8km, or ride instead',
              'Stop and walk if it starts to hurt',
              'Easy means easy — no threshold segments this time'
            ],
            importance: 'Aerobic volume and durability, with no speed work attached.'
          }]
        }
      ]
    },

    // ================================================================
    {
      id: 'w28',
      number: 28,
      title: 'Race pace on the treadmill, set up to help',
      dateRange: '7–13 December',
      year: 2026,
      todayId: 'mon',
      stats: {
        runKm: '~35 km',
        bikeKm: '~25 km',
        swimM: '0m',
        totalHours: '~4:15'
      },
      focusHtml: 'Hip settled, and a session, a long run and a ride back in the legs — good. You suggested leaving the taper late and I agree: this is the first of two or three full-load weeks before a short taper, so it carries a big race-pace session and one tempo. Volume stays at about 35km rather than the mid-40s we talked about, because the hip has only just settled and there isn\'t time left to absorb big jumps. Sessions are on the treadmill with the weather, and it has been your weaker surface at these paces, so they\'re set up to help: 1% incline, fan on, and the reps step up in speed (15.8, 16.0, 16.1 km/h) the way your VO2 session did in October, rather than holding one number from the first step. Speeds are in km/h so you can set the belt directly.',
      days: [
        {
          id: 'mon', day: 'Mon', date: '7 Dec',
          name: 'Easy run', meta: '4 km · 25 min',
          sessions: [{
            name: 'Easy run', meta: '4 km · 25 min',
            headline: 'Easy — first Monday back with the hip quiet',
            warmUp: 'First km deliberately slow.',
            mainSet: '4 km continuous at easy aerobic pace, conversational throughout (about 11.6–12.4 km/h on the treadmill).',
            coolDown: 'Last 500m drop to walk.',
            focus: 'Keeps the legs moving ahead of tomorrow\'s race-pace reps.',
            paces: ['4:50–5:10 /km', 'HR <150', 'RPE 3'],
            considerations: ['If the hip says anything, stop and tell me — the plan flexes around it'],
            importance: 'Easy aerobic volume feeding tomorrow\'s quality session.'
          }]
        },
        {
          id: 'tue', day: 'Tue', date: '8 Dec',
          name: 'Run quality — 3 × 2 km race pace', meta: '11 km · 52 min',
          sessions: [{
            name: 'Race-pace reps — 3 × 2 km', meta: '11 km · 52 min',
            headline: 'A big race-pace session — on the treadmill, set up to help',
            warmUp: [
              '12–15 min easy jog at 5:00–5:15/km (11.4–12.0 km/h)',
              '4 × 20s relaxed strides'
            ],
            mainSet: [
              '3 x 2km at 3:44–3:48/km, stepping up: 15.8, 16.0, then 16.1 km/h at 1% incline — controlled hard, RPE 8',
              '2–3 min walk between each rep'
            ],
            coolDown: '8–10 min easy jog at 5:00–5:15/km.',
            focus: 'These reps have never had a clean run: the W25 treadmill attempt stopped at 2.5 reps and W26 was lost to the weather. The stepped speeds are the trick that worked in October (16.4, 16.5, 16.6 on the VO2 reps) — start under the pace, finish at it. This is the nearest test of 3:42 for ten kilometres: whether 3:44–3:48 is under control for two continuous kilometres.',
            paces: ['Reps: 3:44–3:48 /km = 15.8–16.1 km/h', 'Incline: 1%', 'Recovery: 2–3 min walk', 'HR 165–172'],
            considerations: [
              'Fan on, towel and drink to hand — heat is part of why the treadmill feels harder',
              'Bail rule: 2 reps if the 3rd feels like a genuine reach',
              'Note each rep\'s speed and how it felt for the check-in'
            ],
            importance: 'The key session of the week.'
          }]
        },
        {
          id: 'wed', day: 'Wed', date: '9 Dec',
          name: 'Rest — or a short easy run', meta: 'Your call', rest: true,
          sessions: [{
            name: 'Rest — optional short easy run', meta: 'Your call',
            headline: 'Between the two quality days',
            warmUp: '—',
            mainSet: 'Rest. If the legs are good, 4km very easy (about 11.6–12.4 km/h) is fine — nothing prescribed.',
            coolDown: '—',
            focus: 'The hip has only just settled, so this is the day to skip if there\'s any doubt.',
            paces: [],
            considerations: ['Skipping it costs nothing'],
            importance: 'Recovery before Thursday\'s tempo.'
          }]
        },
        {
          id: 'thu', day: 'Thu', date: '10 Dec',
          name: 'Tempo run — 2 × 12 min', meta: '10 km · 48 min',
          sessions: [{
            name: 'Tempo run — 2 × 12 min', meta: '10 km · 48 min',
            headline: 'The tempo that never happened in W26 — first since the 3:58 and 3:55 blocks in W25',
            warmUp: '2–2.5 km easy at 5:00–5:15/km, building gradually. 4 × 20s relaxed strides to finish.',
            mainSet: [
              '2 x 12 min at 3:55–4:00/km (15.0–15.3 km/h at 1% incline) — threshold-adjacent, RPE 7–8',
              '2 min easy jog or walk between the two blocks'
            ],
            coolDown: '8–10 min easy jog at 5:00–5:15/km, then walk. Refuel within 20 min.',
            focus: 'Same band as W25, in the 12-minute blocks that were planned for W26.',
            paces: ['Tempo: 3:55–4:00 /km = 15.0–15.3 km/h', 'Incline: 1%', 'Tempo HR: 162–170'],
            considerations: [
              'Drop to 2 x 10 min if the legs are flat after Tuesday',
              'Outdoors if the weather turns kind — it has been the better surface for you'
            ],
            importance: 'The week\'s second quality session — sustained pace at the edge of threshold.'
          }]
        },
        {
          id: 'fri', day: 'Fri', date: '11 Dec',
          name: 'Rest', meta: 'Protects Saturday', rest: true,
          sessions: [{
            name: 'Rest', meta: 'Full rest day',
            headline: 'Full rest — Friday stays the rest day',
            warmUp: '—',
            mainSet: 'No structured training. Optional 15 min mobility.',
            coolDown: '—',
            focus: 'The buffer before Saturday\'s long run.',
            paces: [],
            considerations: [],
            importance: 'The one genuinely full rest day.'
          }]
        },
        {
          id: 'sat', day: 'Sat', date: '12 Dec',
          name: 'Long run', meta: '11 km · 55 min',
          sessions: [{
            name: 'Long run — easy', meta: '11 km · 55 min',
            headline: 'Easy long run — shorter than the 13km you\'ve done, while the hip beds in',
            warmUp: 'First 1–2 km deliberately slow — let HR rise naturally.',
            mainSet: '11 km continuous at easy aerobic pace (HR <150) — steady, conversational, no pace-chasing.',
            coolDown: 'Last 500m easy, then walk. Refuel within 20 min.',
            focus: 'Easy means easy — tempo and race pace have their own days. It can grow again next week if the hip stays quiet.',
            paces: ['Easy: 4:45–5:00 /km', 'HR <150'],
            considerations: [
              'Swap with Sunday\'s ride if that suits the weekend better, as you did last week',
              'Stop and walk if the hip complains'
            ],
            importance: 'Aerobic volume and durability, with no speed work attached.'
          }]
        },
        {
          id: 'sun', day: 'Sun', date: '13 Dec',
          name: 'Easy ride', meta: 'Your distance/effort', rest: true,
          sessions: [{
            name: 'Easy/moderate ride — your call', meta: 'Distance and effort flexible',
            headline: 'Easy, weather permitting',
            warmUp: 'However you\'d normally start.',
            mainSet: 'Ride at whatever distance and effort suits the day. No blocks needed.',
            coolDown: 'Easy spin to finish.',
            focus: 'Keeps bike fitness ticking over without adding to the week.',
            paces: ['Whatever feels right — no target'],
            considerations: ['Skip or shorten freely'],
            importance: 'Keeping a light bike habit going keeps a future triathlon return cheap.'
          }]
        }
      ]
    },

    // ================================================================
    {
      id: 'w29',
      number: 29,
      title: 'Race pace outdoors — last full-load week',
      dateRange: '14–20 December',
      year: 2026,
      todayId: 'mon',
      stats: {
        runKm: '~37 km',
        bikeKm: '~25 km',
        swimM: '0m',
        totalHours: '~4:00'
      },
      focusHtml: 'All three 2km reps done on the treadmill at 15.8, 16.0 and 16.1 km/h, the last one at RPE 9, then a long run on Friday and 40 minutes at 4:15 on Saturday and still feeling good: the base is holding up. This is the last full-load week. The one thing the race still needs is a clean 3 x 2km at 3:44–3:48 <b>outdoors</b>, where you are stronger, so Tuesday repeats the same session on the road (treadmill only if the weather rules it out). The target is the last rep at RPE 8 or below, not a faster number. Thursday is a repeat of last week\'s tempo, and Saturday is an easy long run. Fri and Sat both carried more than planned last week, so Friday is a full rest this time and Saturday stays easy, ahead of Christmas week and the short taper.',
      days: [
        {
          id: 'mon', day: 'Mon', date: '14 Dec',
          name: 'Easy run', meta: '4 km · 25 min',
          sessions: [{
            name: 'Easy run', meta: '4 km · 25 min',
            headline: 'Easy — legs fresh for tomorrow',
            warmUp: 'First km deliberately slow.',
            mainSet: '4 km continuous at easy aerobic pace, conversational throughout (about 11.6–12.4 km/h on the treadmill).',
            coolDown: 'Last 500m drop to walk.',
            focus: 'Keeps the legs moving after a big weekend, ahead of Tuesday\'s race-pace reps.',
            paces: ['4:50–5:10 /km', 'HR <150', 'RPE 3'],
            considerations: ['Genuinely easy: Saturday\'s 4:15 was steady, so today is the day to run well under it'],
            importance: 'Easy aerobic volume feeding tomorrow\'s quality session.'
          }]
        },
        {
          id: 'tue', day: 'Tue', date: '15 Dec',
          name: 'Run quality — 3 × 2 km race pace, outdoors', meta: '11 km · 52 min',
          sessions: [{
            name: 'Race-pace reps — 3 × 2 km', meta: '11 km · 52 min',
            headline: 'The same session as last Tuesday, this time on the road',
            warmUp: [
              '12–15 min easy jog at 5:00–5:15/km',
              '4 × 20s relaxed strides'
            ],
            mainSet: [
              '3 x 2km at 3:44–3:48/km, stepping up: 3:48, 3:46, then 3:44/km — controlled hard, RPE 8',
              '2–3 min walk between each rep'
            ],
            coolDown: '8–10 min easy jog at 5:00–5:15/km.',
            focus: 'Last week you finished all three on the treadmill with the last rep at RPE 9. This is the first outdoor run of the session, and the one that tells us whether race pace is nearer 3:44–3:46 or 3:47–3:49. A clean outdoor 3 x 2km with the last rep at RPE 8 or below moves the estimate towards 37:30. Do not chase faster than 3:44.',
            paces: ['Reps: 3:44–3:48 /km (step 3:48 → 3:46 → 3:44)', 'Treadmill fallback: 15.8, 16.0, 16.1 km/h at 1% incline', 'Recovery: 2–3 min walk', 'HR 165–172'],
            considerations: [
              'Pick a flat, straight stretch you can run out and back; check the first rep is not faster than 3:48',
              'If the weather forces the treadmill, same speeds as last week, and say so in the check-in',
              'Bail rule: 2 reps if the 3rd feels like a genuine reach',
              'Note each rep\'s pace and how it felt for the check-in'
            ],
            importance: 'The key session of the week, and the best race-pace evidence before January.'
          }]
        },
        {
          id: 'wed', day: 'Wed', date: '16 Dec',
          name: 'Rest — or a short easy run', meta: 'Your call', rest: true,
          sessions: [{
            name: 'Rest — optional short easy run', meta: 'Your call',
            headline: 'Between the two quality days',
            warmUp: '—',
            mainSet: 'Rest. If the legs are good, 4km very easy (about 11.6–12.4 km/h) is fine — nothing prescribed.',
            coolDown: '—',
            focus: 'Skip it if Tuesday took more out of you than expected.',
            paces: [],
            considerations: ['Skipping it costs nothing'],
            importance: 'Recovery before Thursday\'s tempo.'
          }]
        },
        {
          id: 'thu', day: 'Thu', date: '17 Dec',
          name: 'Tempo run — 2 × 12 min', meta: '10 km · 48 min',
          sessions: [{
            name: 'Tempo run — 2 × 12 min', meta: '10 km · 48 min',
            headline: 'Tempo — the last proper one before the taper',
            warmUp: '2–2.5 km easy at 5:00–5:15/km, building gradually. 4 × 20s relaxed strides to finish.',
            mainSet: [
              '2 x 12 min at 3:55–4:00/km (15.0–15.3 km/h at 1% incline) — threshold-adjacent, RPE 7–8',
              '2 min easy jog or walk between the two blocks'
            ],
            coolDown: '8–10 min easy jog at 5:00–5:15/km, then walk. Refuel within 20 min.',
            focus: 'Same session as last Thursday, held rather than progressed: this is a week to sharpen, not add. Go to the quicker end of the band only if it feels easy.',
            paces: ['Tempo: 3:55–4:00 /km = 15.0–15.3 km/h', 'Incline: 1% on the treadmill', 'Tempo HR: 162–170'],
            considerations: [
              'Drop to 2 x 10 min if the legs are flat after Tuesday',
              'Outdoors if the weather allows'
            ],
            importance: 'The week\'s second quality session.'
          }]
        },
        {
          id: 'fri', day: 'Fri', date: '18 Dec',
          name: 'Rest', meta: 'Protects Saturday', rest: true,
          sessions: [{
            name: 'Rest', meta: 'Full rest day',
            headline: 'Full rest — Friday stays the rest day',
            warmUp: '—',
            mainSet: 'No structured training. Optional 15 min mobility.',
            coolDown: '—',
            focus: 'The buffer before Saturday\'s long run. Last week\'s Friday run went well, but this is the last full-load week and the one place to bank freshness.',
            paces: [],
            considerations: [],
            importance: 'The one genuinely full rest day.'
          }]
        },
        {
          id: 'sat', day: 'Sat', date: '19 Dec',
          name: 'Long run', meta: '12 km · 60 min',
          sessions: [{
            name: 'Long run — easy', meta: '12 km · 60 min',
            headline: 'Easy long run — 12 km',
            warmUp: 'First 1–2 km deliberately slow — let HR rise naturally.',
            mainSet: '12 km continuous at easy aerobic pace (HR <150) — steady, conversational, no pace-chasing.',
            coolDown: 'Last 500m easy, then walk. Refuel within 20 min.',
            focus: 'Easy means easy. Last Saturday\'s 4:15 was a good steady run, but this one is for aerobic volume at 4:45–5:00.',
            paces: ['Easy: 4:45–5:00 /km', 'HR <150'],
            considerations: [
              'Swap with Sunday\'s ride if that suits the weekend better',
              'If your partner has plans for the weekend, flex the day to suit'
            ],
            importance: 'Aerobic volume and durability, with no speed work attached.'
          }]
        },
        {
          id: 'sun', day: 'Sun', date: '20 Dec',
          name: 'Easy ride', meta: 'Your distance/effort', rest: true,
          sessions: [{
            name: 'Easy/moderate ride — your call', meta: 'Distance and effort flexible',
            headline: 'Easy, weather permitting',
            warmUp: 'However you\'d normally start.',
            mainSet: 'Ride at whatever distance and effort suits the day. No blocks needed.',
            coolDown: 'Easy spin to finish.',
            focus: 'Keeps bike fitness ticking over without adding to the week.',
            paces: ['Whatever feels right — no target'],
            considerations: ['Skip or shorten freely'],
            importance: 'Keeping a light bike habit going keeps a future triathlon return cheap.'
          }]
        }
      ]
    },

    // ================================================================
    {
      id: 'w30',
      number: 30,
      title: 'Christmas week — one sharp session, then ease in',
      dateRange: '21–27 December',
      year: 2026,
      todayId: 'mon',
      stats: {
        runKm: '~30 km',
        bikeKm: '~25 km',
        swimM: '0m',
        totalHours: '~3:30'
      },
      focusHtml: 'Last week you did two reps, felt terrible, and called it. That was the right call, and being ill most of the week isn\'t a fitness reading, so nothing about the race estimate moves because of it: still about 37:50, range 37:30–38:20. You\'re back and feeling fine, so this week is about one good session and no catching up. The tempo and the third rep are not made up. The single quality session is 5 x 1km at 3:42–3:45, which is the shape you already ran as 6 x 1km at an average of 3:41 and RPE 8 in September: shorter reps, a proven format, a confidence builder rather than another test of whether you can survive 2km at that pace. It sits on Wednesday, with Monday easy and Tuesday a rest, so you go in fresh. Thursday and Christmas Day are nothing-prescribed days. Saturday is an easy long run. Next week (28 Dec) the taper starts.',
      days: [
        {
          id: 'mon', day: 'Mon', date: '21 Dec',
          name: 'Easy run', meta: '5 km · 28 min',
          sessions: [{
            name: 'Easy run', meta: '5 km · 28 min',
            headline: 'Easy — the test that you\'re properly back',
            warmUp: 'First km deliberately slow.',
            mainSet: '5 km continuous at easy aerobic pace, conversational throughout (about 11.6–12.4 km/h on the treadmill).',
            coolDown: 'Last 500m drop to walk.',
            focus: 'Gentle re-entry after a quiet week. If it feels flat, shorten it; do not push through.',
            paces: ['4:50–5:10 /km', 'HR <150', 'RPE 3'],
            considerations: ['If you are not feeling normal by the end of today, say so and Wednesday becomes an easy run instead'],
            importance: 'Easy aerobic volume and a check that the legs are back.'
          }]
        },
        {
          id: 'tue', day: 'Tue', date: '22 Dec',
          name: 'Rest — or a short easy run', meta: 'Your call', rest: true,
          sessions: [{
            name: 'Rest — optional short easy run', meta: 'Your call',
            headline: 'Buffer before Wednesday',
            warmUp: '—',
            mainSet: 'Rest. If you feel like moving, 4km very easy (about 11.6–12.4 km/h) is fine, nothing prescribed.',
            coolDown: '—',
            focus: 'Wednesday is the only hard session this week, so be fresh for it.',
            paces: [],
            considerations: ['Skipping it costs nothing'],
            importance: 'Freshness for tomorrow.'
          }]
        },
        {
          id: 'wed', day: 'Wed', date: '23 Dec',
          name: 'Run quality — 5 × 1 km race pace', meta: '10 km · 48 min',
          sessions: [{
            name: 'Race-pace reps — 5 × 1 km', meta: '10 km · 48 min',
            headline: 'Shorter reps at race pace — outdoors if you can',
            warmUp: [
              '12–15 min easy jog at 5:00–5:15/km',
              '4 × 20s relaxed strides'
            ],
            mainSet: [
              '5 x 1km at 3:42–3:45/km — controlled hard, RPE 7–8',
              '2 min walk between each rep'
            ],
            coolDown: '8–10 min easy jog at 5:00–5:15/km.',
            focus: 'Your 6 x 1km in September averaged 3:41 at RPE 8. This is the same shape with one fewer rep, a week after being ill, so it should feel familiar. Start at 3:45 and let it come down to 3:42–3:43 only if it is controlled. The aim is to finish feeling you could have done another.',
            paces: ['Reps: 3:42–3:45 /km', 'Treadmill fallback: 16.0–16.2 km/h at 1% incline', 'Recovery: 2 min walk', 'HR 165–172'],
            considerations: [
              'Stop at 4 reps if the 4th feels like a grind, and do not make it up',
              'If you are not right after Monday, swap this for an easy 5km and we move on',
              'Note each rep\'s pace and how it felt for the check-in'
            ],
            importance: 'The week\'s only quality session, and the last proper one before the taper.'
          }]
        },
        {
          id: 'thu', day: 'Thu', date: '24 Dec',
          name: 'Rest', meta: 'Christmas Eve', rest: true,
          sessions: [{
            name: 'Rest', meta: 'Full rest day',
            headline: 'Full rest — Christmas Eve',
            warmUp: '—',
            mainSet: 'No structured training. Optional 15 min mobility or a walk.',
            coolDown: '—',
            focus: 'Recovery after Wednesday, ahead of the holiday.',
            paces: [],
            considerations: [],
            importance: 'The one genuinely full rest day.'
          }]
        },
        {
          id: 'fri', day: 'Fri', date: '25 Dec',
          name: 'Christmas Day — optional short run', meta: 'Your call', rest: true,
          sessions: [{
            name: 'Optional easy run', meta: 'Your call',
            headline: 'Nothing prescribed',
            warmUp: '—',
            mainSet: 'If you fancy it, 4–5km easy (4:50–5:10/km). Otherwise rest.',
            coolDown: '—',
            focus: 'A short easy run is fine if it suits the day, but there is no need for one.',
            paces: ['4:50–5:10 /km', 'RPE 3'],
            considerations: ['Skipping it costs nothing'],
            importance: 'Easy volume only if it fits.'
          }]
        },
        {
          id: 'sat', day: 'Sat', date: '26 Dec',
          name: 'Long run', meta: '11 km · 55 min',
          sessions: [{
            name: 'Long run — easy', meta: '11 km · 55 min',
            headline: 'Easy long run — 11 km',
            warmUp: 'First 1–2 km deliberately slow — let HR rise naturally.',
            mainSet: '11 km continuous at easy aerobic pace (HR <150) — steady, conversational, no pace-chasing.',
            coolDown: 'Last 500m easy, then walk. Refuel within 20 min.',
            focus: 'Easy means easy. Shorter than last week\'s 12km because this is a lighter week, not a step back.',
            paces: ['Easy: 4:45–5:00 /km', 'HR <150'],
            considerations: [
              'Swap with Sunday\'s ride if that suits the holiday better',
              'If your partner has plans, flex the day to suit'
            ],
            importance: 'Aerobic volume and durability, with no speed work attached.'
          }]
        },
        {
          id: 'sun', day: 'Sun', date: '27 Dec',
          name: 'Easy ride', meta: 'Your distance/effort', rest: true,
          sessions: [{
            name: 'Easy/moderate ride — your call', meta: 'Distance and effort flexible',
            headline: 'Easy, weather permitting',
            warmUp: 'However you\'d normally start.',
            mainSet: 'Ride at whatever distance and effort suits the day. No blocks needed.',
            coolDown: 'Easy spin to finish.',
            focus: 'Keeps bike fitness ticking over without adding to the week.',
            paces: ['Whatever feels right — no target'],
            considerations: ['Skip or shorten freely'],
            importance: 'Keeping a light bike habit going keeps a future triathlon return cheap.'
          }]
        }
      ]
    }

  ]
};
