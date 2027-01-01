---
title: How It Works
sidebar:
  order: 1
---

## Satellites

Every satellite has one View Assist entity, such as `sensor.viewassist_kitchen`. It ties together the microphone, the media player, the music player and, if there is one, the display. Its attributes hold what the satellite is doing and what is on its screen.

The `type` attribute tells you what kind it is: `vaca` for the Companion App, `view_audio` for another display, and `audio_only` for a voice device without a screen.

## What happens when you speak

1. Home Assistant turns your speech into text and matches it to a command.
2. View Assist works out which satellite heard you, does what you asked and gives the answer to speak.
3. What the screen needs, such as a title or a list of cameras, is stored in the attributes of that satellite.
4. The right screen opens. Without a display, this step is skipped.
5. After the view timeout, the satellite returns to its home screen.

The same screen can therefore show different things on different displays at the same time.

## What are VA modes?

Change the mode [by voice](../extend-functionality/voice-commands/satellite-controls.md#change-the-mode) or with the [set state](./actions.md#set-state) action.

| Mode | What it does |
| --- | --- |
| `normal` | Returns to the home screen after the view timeout |
| `music` | Returns to the music screen while music plays |
| `cycle` | Shows the chosen screens in turn |
| `camera` | Stays on the camera |
| `hold` | Keeps the current screen until you let it go |
| `night` | Dims the clock for a dark room. Set it from an automation, and set `normal` to end it |

**Do not disturb** works next to any mode. Broadcasts and calls skip the satellite, and alerts don't speak or wake the screen.

## Find the satellite in your own automation

With a sentence trigger, `trigger.device_id` is the device that heard the command:

```yaml
- variables:
    satellite: "{{ view_assist_entity(trigger.device_id) }}"
    media_player: "{{ state_attr(satellite, 'mediaplayer_device') }}"
```

See [Template functions](./templates.md).

## Show something from an automation

For a message, a camera or an icon, use [show alert](./actions.md#show-alert). One action does it all.

To fill a screen yourself, set its attributes and then open it:

```yaml
- action: view_assist.set_state
  target:
    entity_id: sensor.viewassist_kitchen
  data:
    title: Good morning
    message: Today will be a great day!
- action: view_assist.navigate
  data:
    device: sensor.viewassist_kitchen
    path: /view-assist/info
```
