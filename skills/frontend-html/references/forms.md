# Forms — fields, custom dropdown, custom date picker, validation

House rule (from the developer's own rules file): **never a bare native `<select>` and never
`<input type="date">`** — they look different in every browser and break the design. Use the
starter's custom components, which keep the native control underneath so forms still submit,
reset and validate.

Files (already in every starter project):
- `assets/sass/components/_form.scss` — fields, error/status states, `.select-box`, `.datepicker`
- `assets/js/main.js` — `[20] initCustomSelects`, `[21] initDatePickers`, `[22] initFormValidation`

## 1. Field markup (copy exactly)

```html
<form class="reservation__form" novalidate data-validate data-success="Table requested — we confirm by email within the hour">
  <div class="row g-3">
    <div class="col-md-6 form-field">
      <label class="form-label" for="r-name">Name</label>
      <input class="form-control" id="r-name" name="name" autocomplete="name" required />
      <p class="field-error"></p>
    </div>

    <div class="col-md-6 form-field">
      <label class="form-label" for="r-email">Email</label>
      <input class="form-control" id="r-email" name="email" type="email" autocomplete="email" required />
      <p class="field-error"></p>
    </div>

    <!-- custom dropdown: a normal <select class="custom-select"> — JS builds the listbox -->
    <div class="col-md-6 form-field">
      <label class="form-label" for="r-guests">Guests</label>
      <select class="custom-select" id="r-guests" name="guests" required>
        <option value="">Choose party size</option>          <!-- first empty option = placeholder -->
        <option value="2">2 guests</option>
        <option value="4">4 guests</option>
        <option value="10" disabled>10+ guests (call us)</option>
      </select>
      <p class="field-error"></p>
    </div>

    <!-- custom date picker: a text input with data-datepicker — JS builds the calendar -->
    <div class="col-md-6 form-field">
      <label class="form-label" for="r-date">Date</label>
      <input class="form-control" id="r-date" name="date" data-datepicker
             data-min="today" data-max="+60" data-disable-days="1" placeholder="Pick a date" required />
      <p class="field-error"></p>
    </div>

    <div class="col-12 form-field">
      <label class="form-label" for="r-notes">Notes <span class="optional">(optional)</span></label>
      <textarea class="form-control" id="r-notes" name="notes" rows="4"></textarea>
    </div>

    <div class="col-12">
      <button type="submit" class="common-btn"><span class="btn-text">Request a table</span></button>
    </div>
    <div class="col-12"><p class="form-status" role="status"></p></div>
  </div>
</form>
```
Rules: every control has an `id` and a visible `<label for>`; one `.field-error` per field;
one `.form-status` per form; `novalidate data-validate` on the `<form>`; `autocomplete` on
personal fields; placeholders are examples, never the label.

## 2. Custom dropdown (`select.custom-select`)

- Write a normal `<select>`; `initCustomSelects` hides it and renders a
  `button[role=combobox]` + `ul[role=listbox]` (WAI-ARIA select-only combobox).
- First `<option value="">` is the placeholder (shown, not selectable). `disabled` options
  are skipped. Options can be changed later — the list rebuilds automatically.
- Keyboard: ↓ ↑ Enter Space open · ↑ ↓ Home End PageUp PageDown move · type-ahead ·
  Enter / Space / Tab choose · Esc closes. Outside click closes; one open at a time.
- Validation, `.is-invalid`, `aria-invalid`, `aria-describedby` and `form.reset()` stay in
  sync with the hidden native select.
- Uses: party size, time slots, service, country, budget, sort order. For more than ~15
  options add search later; for 2–3 options use radio buttons styled as segmented controls.
- Never use the old house plugins (nice-select, select2) for new work.

## 3. Custom date picker (`input[data-datepicker]`)

| Attribute | Meaning | Example |
| --- | --- | --- |
| `data-min` | earliest date | `today`, `+1`, `2027-03-01` |
| `data-max` | latest date | `+60`, `2027-12-31` |
| `data-disable-days` | closed weekdays (0 = Sun … 6 = Sat) | `1` (Mondays), `0,6` (weekends) |
| `data-week-start` | first column | `1` Monday (default), `0` Sunday |
| `data-value` | preset date | `2027-03-14` |

- The visible input shows `Sat, Mar 14, 2027` (locale from `<html lang>`); a hidden input
  with the original `name` submits `2027-03-14`.
- Keyboard on the input: ↓ / Enter / Space open, Backspace clears. In the calendar: arrows
  ±1 day / ±1 week, PageUp/PageDown month, Home/End week, Enter/Space pick, Esc close.
- Disabled days (past, beyond max, closed weekdays) are struck through and unfocusable.
- Never `flatpickr`, `type="date"` or jQuery UI for new work (the old house templates used
  flatpickr; the custom picker replaces it with no dependency and the template's own tokens).
- Time: use a `custom-select` of real slots (18:00, 18:30 …), not a free time input.

## 4. Validation (`form[data-validate]`)

- Uses the browser's constraint rules (`required`, `type=email`, `minlength`, `pattern`) and
  shows the message in the field's `.field-error` (custom text: `data-error="…"` on the control).
- Fields validate on blur/change, re-validate while typing once invalid; submit lists the
  invalid fields in `.form-status` and focuses the first one.
- No backend in a template: success is simulated (0.7 s), the form resets and
  `data-success` text appears. Tell buyers in the docs where to connect a real endpoint.

## 5. Design

Fields use the tokens: `--surface-color` fill, `--line-color-strong` border, accent focus
ring, `--negative-color` errors. 48px controls, `--radius-sm`. No floating labels, no
glowing focus, no icons inside every field (the calendar icon in the date field is the
exception). On dark sections wrap the form in a `--surface-color` card rather than
inventing dark-field styles.

## 6. Older projects without these components

If the project's `main.js` has no `[20] initCustomSelects` / `[21] initDatePickers` /
`[22] initFormValidation`, copy those three blocks (and the `CHEVRON_SVG` constant above them)
from `<frontend-html-starter>/assets/starter/assets/js/main.js`, copy
`assets/sass/components/_form.scss`, register it in `style.scss` under Components, and add
the three lines to the main.js table of contents. Replace any nice-select / select2 / flatpickr
usage in the forms you touch.
