---
title: Display
sidebar:
  order: 1
---

These are tabs in **Master Configuration** and on the page of each display.

## Display settings

![The Display tab](/img/settings/master-display.webp)

- **Assist prompt.** What the screen shows while it listens: a pop-up over a blurred screen, a flashing bar, or a moving bar for slower devices.
- **Font style, time format and clock style.** Make the clock yours.
- **Cycle views.** The screens that take turns in cycle mode.
- **Keep timers on screen.** Show running timers in place of the clock.
- **Fade transition on navigation.** Fade between screens.
- **Show/hide header and sidebar.** Hide the Home Assistant parts of the screen.

## Launch icons

Icons that are always at the top of the screen. Pick a [built-in one or make your own](../extend-functionality/icons.md).

## Menu

A menu on the screen, with the items you choose. Each one has a name and an icon, and opens a screen or switches a device. A display can show the shared menu, its own items, or both.

## Tap Actions

Decide what happens when someone touches an empty part of the screen.

| Touch | Unless you change it |
| --- | --- |
| Single tap | Hold this screen |
| Double tap | Let it go |
| Triple tap | Nothing |
| Long press | Microphone on or off |

Choose another action from the list, or **Custom** to run any Home Assistant action. In a custom action, `device_entity_id` is the View Assist entity of the satellite and `assist_satellite` is its microphone device.

## Views

The address of each screen. Change one only if you made a screen of your own.
