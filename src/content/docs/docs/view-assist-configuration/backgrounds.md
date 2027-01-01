---
title: Backgrounds
sidebar:
  order: 2
---

A display spends most of its day waiting. Let it be a picture frame.

Open the **Background** tab in **Master Configuration**, or on the page of one display, and choose where pictures come from:

- **The default background**, or any picture you like
- **Media source.** A folder from Home Assistant's media browser, in order or at random. This includes Immich
- **A folder** under `/config/view_assist`, in order or at random
- **Unsplash.** A random photo from the web
- **A web address** of your choice
- **Another satellite.** Show the same picture in two rooms

**Rotation interval** sets how many minutes pass before the next picture.

## Immich

Show your own photo library:

1. Set up the [Immich integration](https://www.home-assistant.io/integrations/immich) in Home Assistant.
2. Set **Background image source** to **Random image from media source**.
3. Under **Media source folder**, open Immich, go to the album you want and press **Select**.

The older Immich option in View Assist, with a server address and a key, still works but will be removed.

:::tip
Choose photos that leave some calm space in the middle. The clock is easier to read from across the room.
:::
