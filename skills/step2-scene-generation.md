# Cinematic Sites

## Step 2: Scene Generation

Generate cinematic hero visuals — AI-generated 3D animations, product photography scenes, and video backgrounds using image-to-video APIs.

### Video Generation Models

| Model | Endpoint | Price | Notes |
|-------|----------|-------|-------|
| Kling v3.0 Pro | kwaivgi/kling-v3.0-pro/image-to-video | $0.56 | Previous gen, proven reliable |
| Kling O3 Standard | kwaivgi/kling-video-o3-std/image-to-video | $0.42 | Budget option, still good |
| Kling v3.0 Standard | kwaivgi/kling-v3.0-std/image-to-video | $0.42 | Budget previous gen |

**Default: Kling O3 Pro** unless the user specifies otherwise.

### Resolution control (720p vs 1080p):

WaveSpeed has NO resolution parameter — output resolution matches the INPUT IMAGE dimensions. To control output resolution:

- **1080p (default):** Generate or resize the source image to **1920x1080** before uploading
- **720p:** Resize source image to **1280x720** before uploading

Always default to 1080p. Resize with:
```bash
ffmpeg -i input.jpg -vf "scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2" output.jpg
```

### Scene Types for Business Categories

| Business Type | Scene 1 | Scene 2 |
|--------------|---------|---------|
| Restaurant | Ingredients settling into dish | Camera zoom into plate |
| Salon/Spa | Product drops into water | Hands working through hair |
| Fitness | Weights in slow motion | Athlete in action |
| Real Estate | Aerial property sweep | Interior walkthrough |
| E-commerce | Product 360° rotation | Unboxing sequence |

### Extract Frames

After video generation, extract key frames for hero backgrounds:

```bash
ffmpeg -i hero_video.mp4 -vf "select=eq(pict_type,I)" -vsync vfr frame_%03d.jpg
```

### HARD RULES

1. **Generate minimum 2 videos** per project for selection
2. **Always 1080p** unless client requests otherwise
3. **5-second clips** — short, looping, cinematic
4. **No text in videos** — text is handled by the website layer
5. **Match brand palette** — scenes should feel on-brand
