---
title: Upgrading from an Older Version
sidebar:
  label: Upgrading
  order: 6
---

Most of what you used to add yourself is now built in.

## Turn off your old voice automations

Timers, weather, lists, music, cameras, thermostats, calendars, locating people and broadcasts no longer need an automation made from a blueprint. The automations you already have stay in Home Assistant, and they answer before the built-in commands do.

1. Go to **Settings > Automations & scenes**.
2. Turn off each View Assist automation that a [built-in command](../extend-functionality/voice-commands/index.md) replaces.
3. Try the command by voice.
4. Delete the old automation when you are happy.

:::note
If you use an automation in a language other than English, keep it until the built-in command [is translated](../extend-functionality/voice-commands/index.md#languages).
:::

## What else is different

- **Updates come from the Home Assistant Marketplace.** When you move to Home Assistant 2026.11, everything you installed before, View Assist included, moves into it by itself. You find it under **Settings > Marketplace**.
- **Settings have moved.** They are in **View Assist Settings** in the sidebar, and no longer under Devices & services.
- **Sports scores, comics, news and the like** are now [plugins](../extend-functionality/plugins.md).
- **Doorbell, laundry and other device messages** are now [alerts](../extend-functionality/alerts.md).
- **Your own icons** no longer need dashboard code. Make them under [Status and Launch Icons](../extend-functionality/icons.md).
- **Broadcasts respect do not disturb.** Satellites on do not disturb are skipped.
- **Immich backgrounds** now work best through Home Assistant's own Immich integration. See [Backgrounds](../view-assist-configuration/backgrounds.md#immich).
