# How to add your icons (PNG)

The library uses **PNG icons only**. There are two variations: **Gradient** (the PNG as-is) and **Solid** (same PNG with a solid color you can choose). You only need **one PNG per icon**.

---

## What size should the PNGs be?

One size per icon. The web displays and downloads icons at **36×36 px** (small), **56×56 px** (medium) or **112×112 px** (large).

- **Recommended:** upload PNGs at **56×56 px** or **112×112 px** for good quality.
- Other sizes will work as well.

---

## Step 1: Register the icon in the catalog

Edit **`src/data/icons.ts`** and add a line to the `ICONS` array:

```ts
{ id: 'my-icon', name: 'My icon', keywords: ['word1', 'word2'], category: 'My category' },
```

- **id**: unique identifier (e.g. `arrow-up`). Must match the PNG filename.
- **name**: label shown below the icon.
- **keywords**: words used to search for the icon.
- **category**: group (Navigation, Actions, Communication, etc.).

---

## Step 2: Place the PNG in the icons folder

Save **one** file per icon in **`public/icons/`**:

- **Filename:** `{id}.png`

**Example** for `id: 'home'`:

- `public/icons/home.png`

- **Gradient:** shows that PNG as-is.
- **Solid:** uses the same PNG with a solid color (black by default; change it with the color picker or hex code).

---

## Summary

| Where               | What to do |
|---------------------|------------|
| `src/data/icons.ts` | Add `{ id: 'my-id', name: 'Name', keywords: [...], category: '...' }` |
| `public/icons/`     | Add **only** `my-id.png` |

The **id** must be the same in `icons.ts` and in the filename. If the PNG is missing, a placeholder (?) will show until you add it.
