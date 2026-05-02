# ESPCompose LCARS Tokens Bootstrap

This repository contains a first-pass LCARS design token schema and a simple export pipeline.

## Token categories

- `color`
- `spacing`
- `typography`
- `radius`
- `motion`

## Export pipeline

Run:

```bash
npm run build:tokens
```

Outputs:

- `dist/tokens.json`: normalized token payload
- `dist/tokens.css`: `:root` CSS custom properties with `--lcars-*` naming

## Usage example

See `examples/espcompose-usage.css` for a minimal ESPCompose panel example consuming generated CSS variables.
