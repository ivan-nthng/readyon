# RDY-7 · Positioning

[Open the Figma specification](https://www.figma.com/design/8XjptIvxep7LUKeKHTRnh2/readyon-library?node-id=15670-87117)

[Project task](https://app.notion.com/p/430fe5f58cf5814fa1b9fc84ab20a95a)

Design handoff for the portrait iPad mini, 744 × 1133. Use the light scheme and the existing ReadyOn components. These are static states. Gesture thresholds below are starting values for device testing.

| **Figma** | **What to compare** |
| --- | --- |
| [27.01–06 Map](https://www.figma.com/design/8XjptIvxep7LUKeKHTRnh2/readyon-library?node-id=15665-82399) | My sector, Add post, tap placement, drop, missing coverage and full level |
| [27.07–12 Panels](https://www.figma.com/design/8XjptIvxep7LUKeKHTRnh2/readyon-library?node-id=15667-85971) | Posts, details, edit, roles, new post and updated totals |
| [27.13–18 Replacement](https://www.figma.com/design/8XjptIvxep7LUKeKHTRnh2/readyon-library?node-id=15667-87359) | Call-out, suggestions, swipe, pending, accepted and declined |
| [27.19–22 Map details](https://www.figma.com/design/8XjptIvxep7LUKeKHTRnh2/readyon-library?node-id=15667-86789) | Section, aisle, concourse and service |
| [27.23–26 Markers](https://www.figma.com/design/8XjptIvxep7LUKeKHTRnh2/readyon-library?node-id=15667-89019) | Empty, half, one gap and full coverage |

## Map and navigation

Open Level 4 on Loge 7–10. The map fills the viewport below the floating controls. Only the current supervisor’s blue zone permits edits. A tap in a grey zone reveals its supervisor and work contact. Preserve the camera when opening or dismissing a panel.

- Bottom left, in order, zooms out, zooms in, fits all 21 sections and restores My sector. Both framing actions reset rotation to north up. Keep the current post in view when possible.
- The centre group switches between Dashboard, Positioning, Team and My profile. The right group holds Posts and Add. The plus is always neutral and turns into a grey close icon while adding. Blue belongs to the selected Posts action. Append Back only when the panel has a parent.
- Tap a post to open its schedule directly. Posts → Post A → Edit walks back one step at a time. A direct marker tap has no list parent. After placement, Back returns to the role list. Close ends placement mode and keeps a valid drop. Pull the sheet down to dismiss it. Restore focus to the opener. Protect unsaved edits before dismissal.
- Keep 20 px at the right edge and 24 px below the controls. The sheet hugs its contents, 16 px above the controls. Card padding is zero. Sections own their insets. The rotation rule spans the card and slot rules stop at 24 px on each side. Preserve the glass fill, border, blur and both shadows inherited from Card. Only the map viewport and deliberate scroll areas clip.

## Move around

Pan with one finger. Pinch and twist around the two-finger midpoint. Keep the world point beneath the midpoint fixed as scale and angle change. A second touch cancels an uncommitted tap. A gesture that starts inside a sheet scrolls the sheet.

Store anchors in unrotated map coordinates. Apply the camera transform to geometry and anchor positions. Draw the attached text, icons, rings and avatars upright at screen size. On the full-level view, hide low-priority service labels first. Preserve the selection first, followed by active posts and section numbers.

Tap a section for capacity and sales. Tap an aisle for its section, row and seat ranges. Concourse and venue cards show connections or category and location. Anchor the tooltip to the selected shape, flip it at screen edges and avoid floating controls. Tap elsewhere to dismiss. A pointer may preview the same content on hover. Only one detail is open at a time.

## Add and edit

1. Tap the neutral plus. The role list uses a coloured dot in each existing tag. The separate decorative icons are removed.
2. **Tap a role** to dismiss the list and stage one highlighted marker at the viewport centre. Drag the draft to a valid spot. As a single-tap alternative, tap the intended destination. The centred preview is temporary.
3. **Hold a role** for 320 ms within 8 px and drag it straight to the map. Close the list when the hold wins. If vertical motion wins first, scroll. Offset the preview above the fingertip and use the visible anchor as the drop point.
4. A valid release inside the owned zone creates one post. The example places Ticket scanning at Loge 9–10. Show Post C with two open rotations. The list changes from 4/6 to 4/8. Reject drops over controls, another post or an ineligible zone. Preserve the draft for correction. Close or Escape discards it without changing counts.
5. Edit controls the name, role, two time inputs and rotation count. Limit the interval to the supervisor’s 14:00–22:00 shift. Divide it into contiguous slots, preview changes and require Save. Avoid overlaps and silent reassignment. Surface affected assignments before applying a schedule change.

## Read coverage

Each 24 px avatar has a 32 px outer ring only while a rotation is open. Use a 2 px track. Start at twelve o’clock and read clockwise in time order. Split into one equal arc per rotation with small gaps. Use Brand/400 for assigned arcs and Border/Default for open arcs. Bind both to the current scheme. The ring stays still.

- **Empty** shows the grey person icon and all arcs open.
- **Partial** shows the first assigned person in schedule order. In 27.05, James is first. The third arc is open for 18:00–20:00. Luis covers the first half of B. C is empty.
- **Full** drops the ring. Show the current person, or the next one before work begins. At 17:10 in 27.01 this is Maya.
- A tap anywhere on the marker opens that post. Announce the post name, coverage and open time ranges to assistive technology. Inside the sheet the small bars show a total, filled left to right. The rows identify the specific gap.

## Fill the opening

1. Open Post A and tap anywhere in 18:00–20:00. The entire row opens the slot. Place the disclosure chevron 4 px after the assigned name. Show three equally sized suggestions below that interval. Keep completed shifts muted and the current one blue.
2. The avatar, name and chevron open the profile. Size the name to its text up to the available width and keep the profile chevron 6 px after it. Keep the name to one line with an end ellipsis and expose the full name accessibly. Tap elsewhere in the row to reveal its action. Show the employment tag, remaining energy and fit. Fit 98 uses white text on the strongest blue.
3. A horizontal swipe left moves the entire 342 × 44 row, including its background, 71 px left. It reveals a 63 px Assign button after an 8 px gap. Allow the row to extend beyond the sheet. Reverse to close. Only one row opens at once. A swipe alone never sends an offer.
4. Assign sends an offer. For drag assignment, hold outside the profile, then drop onto the matching slot to reveal the same confirmation. Releasing elsewhere restores the row. Use Assign for both new and replacement offers. A replacement counts toward coverage only after acceptance.
5. Recheck availability, role, overlap and overtime before sending. Explain a move from another post or extra cost and ask for confirmation. While waiting, keep 3/4. Only acceptance of the current offer updates the slot, list and map together. Decline or expiry leaves a gap. Switching candidates revokes the prior offer. Ignore stale and duplicate responses.

## Motion and input

Use the existing Hito motion variables shared by ReadyOn and Saavi. Times below are milliseconds. Spatial changes use transforms unless the contents need to reflow.

| **Trigger** | **Response** | **Duration and easing** |
| --- | --- | --- |
| Button or marker press | Scale the visual to 0.97, restore on release. Keep the hit area still. | Feedback 120, standard |
| Hover or focus | Apply Background/Neutral/Subtle/Default at its native 4% in light mode. Keep text, avatar and geometry unchanged. Show keyboard focus immediately. | Feedback 120, standard |
| Select tab or open Add | Move the selection behind the icon. Crossfade plus and close in the same frame. | Transition 200, standard. Icon 120 |
| Sheet, menu or tooltip | Sheet enters 8 px from below. Anchor a menu or tooltip at the trigger edge and fade from 0.97 scale. Reverse on close. | Enter 200, exit 120 |
| Open a slot | Expand to measured content height, rotate the chevron and fade suggestions in together. | Transition 200, standard |
| Swipe | Lock after 8 px of predominantly horizontal motion. Track 1:1. On release, settle open beyond half travel, otherwise close. | Instant tracking, transition 200 to settle |
| Drag and placement | Follow the pointer directly. Give the centred draft one halo fade, then hold steady. Return invalid drops to the draft. | Instant tracking, reveal 320, return 200 |
| Pan, pinch or turn | Track fingers immediately. Stop an existing move on new contact. Zoom buttons preserve the centre. | Instant tracking, buttons 200, fit or reset 320 |
| Confirm coverage | Update the count and filled arcs together. Fade out the last ring. No face animation or looping pulse. | Feedback 120, standard |

Use `--motion-duration-{instant,feedback,transition,reveal}` and `--motion-easing-{standard,enter,exit}`. Standard is cubic-bezier(0.2, 0, 0, 1), enter is (0, 0, 0.2, 1) and exit is (0.4, 0, 1, 1). With reduced motion, apply final positions instantly and limit fades to 120 ms. Direct finger tracking stays available. Support tap, keyboard and Escape for every action that also uses a gesture. Use pointer hover only on devices that support it. Hit targets belong in the client.

## Local demo fixtures

Use **docs/RDY-7/event.json** for a browser fixture or **event.sqlite** for queries. Both represent the same synthetic Boston game at 17:10 local time on 9 December 2026. All attendance, aisle rules, contacts, assignments and rankings are illustrative. No live inventory, tracking, messages or offers are connected.

- Level 4 has 21 sections of 480 demo seats each. The other levels contribute only aggregate counts. Together they total 16,800 sales out of 17,850 seats. The 34-person roster includes six paid workers and 28 volunteers. Five neighbouring supervisors are separate contacts.
- In `seat_rows`, each string holds 20 seats in order. Character one maps to seat one. A dash means unsold, T means sold before entry, G means scanned before sitting, S means seated. Sales include T, G and S. Scans include G and S. Seat occupancy counts S only. SQLite also expands all 10,080 seats in `seats`.
- For Loge 8 expect 400 sold of 480, 160 scanned and 138 seated. Aisle 7–8 serves rows 1–12 on both sides, seats 1–8 in Loge 7 and 9–16 in Loge 8. Its sample allocation is 192 places, 172 sold, 66 scanned and 58 seated. Aisles model example access ranges only. Use sections for venue totals.
- Coordinates reference the [unrotated sector at 1×](https://www.figma.com/design/8XjptIvxep7LUKeKHTRnh2/readyon-library?node-id=15631-74679), origin at the upper left. X increases right, Y down. Keep A at (201, 502), B at (326, 221) and newly placed C at (512, 251). Coordinates outside the initial camera remain valid.
- Select exactly one `scenario` across assignments and offers. Join by slot and person. A null assignee means open. A post appears once its first assignment row exists. Count assigned slots, never distinct people or pending offers. Use `coverage`, `rotation_roster` and `aisle_counts` for verification.

| **Snapshot** | **Result** | **Zone coverage** |
| --- | --- | --- |
| start | A full, B empty, C absent | 4/6 |
| placed | Add C with two open rotations | 4/8 |
| before_callout | Luis covers B1 | 5/8 |
| gap | Sam drops A3, the third rotation | 4/8 |
| offered | Nora has a pending offer | 4/8 |
| declined or expired | A3 stays open for another offer | 4/8 |
| switched | Revoke Nora’s offer before inviting Luis | 4/8 |
| accepted | Nora accepts A3 and A returns to 4/4 | 5/8 |
| transfer | Luis moves from B1 to A3 and B1 reopens | 4/8 |
| overtime | Riley covers A3 with 60 extra minutes for $30 | 5/8 |

For A3 the match order is Nora Patel-Ramanathan, Luis Ortega and Riley Park-Washington. Their fit scores are 98, 94 and 86. Remaining energy equals 100 minus `fatigue_pct`, giving 75%, 50% and 40%. Check the role and time window again on acceptance. Simulate branches independently.

## Frontend checks

- Verify the neutral plus, quiet hover, right-side controls, uncut shadows and equal card spacing against the 744 × 1133 frames.
- Compare 27.01 and 27.06 at different zoom levels. Post faces and section numbers keep their on-screen size. Reset orientation, reopen a sheet and verify that the selected anchor remains visible.
- Try both placement paths, a cancelled drop, a vertical scroll and a tap on a profile. Each gesture has exactly one outcome.
- Reverse the swipe before assigning. Then try pending, expired, late acceptance after switching, transfer and confirmed replacement. The same snapshot must drive the marker, slot, list and dashboard counts.
- Reuse public Hito components and the current shared theme. Map transforms, ring drawing, gesture arbitration and the staged draft need application behaviour. Verify them on iPad and in the application and Storybook during implementation. This design pass adds no runtime changes.

## Inspect the local data

Open the SQLite file read-only. Run these queries individually to compare the examples with Figma.

```sql
SELECT * FROM coverage WHERE scenario = 'gap' ORDER BY post;
SELECT * FROM rotation_roster WHERE scenario = 'accepted' AND post = 'A' ORDER BY ordinal;
SELECT * FROM sections WHERE section BETWEEN 7 AND 10;
SELECT * FROM aisle_counts WHERE aisle = '7-8';
SELECT row_number, seat, state FROM seats WHERE section = 8 ORDER BY row_number, seat;
```

