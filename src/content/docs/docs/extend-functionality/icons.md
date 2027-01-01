---
title: Status and Launch Icons
sidebar:
  order: 4
---

Small icons at the top of the screen. A **status icon** tells you something, such as "the washer is running". A **launch icon** is always there and does something when you tap it.

![The page where icons are made and listed](/img/settings/icons.webp)

## Make an icon

Open **View Assist Settings > Status and Launch Icons** and select **New icon**. Choose a picture, colors, a border and an animation, and see the result while you work.

![Editing an icon of a washing machine](/img/settings/icon-edit.webp)

A tap can:

- remove the icon, here or on every device
- open a screen
- switch a device, or run a script or scene
- say a voice command for you
- run any Home Assistant action

Copy the code of an icon to share it with someone, or paste theirs to use it.

## Built-in icons

| Name | What it is for |
| --- | --- |
| `home`, `weather`, `camera`, `music` | Open that screen |
| `wake` | Start listening without the wake word |
| `mic` | The microphone is off. Tap to turn it on |
| `mediaplayer` | The sound is off. Tap to turn it on |
| `dnd` | Do not disturb is on. Tap to turn it off |
| `hold` | The screen is held. Tap to let it go |
| `cycle` | The screens are taking turns. Tap to stop |

The last five appear by themselves when they apply.

## Show an icon

- **Always:** add its name to **Launch icons** under [Display](../view-assist-configuration/display.md#launch-icons).
- **For an alert:** choose it under **Turn on a status icon** in the [alert](./alerts.md).
- **From an automation:** use the [add status item](../developer-resources/actions.md#add-status-item) action with the icon's name.
