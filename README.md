# Pollinator Commons — PCRL launch kit

The PCRL studio remains private. Research outputs are configured as public.

## Contents

- Channel-specific LinkedIn, Instagram, Facebook, and Substack copy with UTM backlinks.
- Editable poster SVG and the supplied PCI logo.
- YouTube title, description, six-scene script, and captions.
- A local renderer for the 36-second MP4 explainer.
- Public-output checklist and connector guidance.

## Render the explainer

```sh
python -m pip install pillow numpy imageio imageio-ffmpeg
python video/render_explainer.py
```

The renderer creates `video/explainer.mp4`. Review every asset before publication. External publishing is **not connected** in this kit.
