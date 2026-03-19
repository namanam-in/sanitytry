# Suggested Sanity content model

Use these document types in your Sanity Studio so the frontend query in `script.js` can read them directly.

## `siteSettings`

- `heroTag` : string
- `heroTitle` : string
- `heroText` : text
- `primaryCtaLabel` : string
- `aboutTitle` : string
- `aboutText` : text

## `stat`

- `label` : string
- `value` : string
- `orderRank` : number

## `scheduleItem`

- `name` : string
- `time` : string
- `orderRank` : number

## `trustItem`

- `title` : string
- `detail` : text
- `orderRank` : number

## `program`

- `title` : string
- `badge` : string
- `description` : text
- `duration` : string
- `level` : string
- `orderRank` : number

## `trainer`

- `name` : string
- `role` : string
- `bio` : text
- `image` : image
- `orderRank` : number

## `feature`

- `title` : string
- `text` : text
- `orderRank` : number

## `plan`

- `name` : string
- `badge` : string
- `price` : string
- `description` : text
- `featured` : boolean
- `features` : array of strings
- `orderRank` : number

## `testimonial`

- `name` : string
- `result` : string
- `quote` : text
- `orderRank` : number
