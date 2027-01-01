---
title: Defaults and Advanced Settings
sidebar:
  order: 4
---

You can leave all of this alone. It's here for when you want to fine-tune.

## Defaults

| Setting | What it does | Default |
| --- | --- | --- |
| Weather entity | The weather on the clock and when you ask about it | `weather.home` |
| Default mode | The mode a satellite starts in | Normal |
| View timeout | Seconds before a screen goes back to the clock | 20 |
| Camera timeout | Seconds before a camera closes. 0 keeps it open | 0 |
| Do not disturb at startup | Start with do not disturb on | Off |
| Volume ducking percentage | How much quieter music gets while you talk | 70 |
| Auto music mode | Go to the music screen when music starts | On |
| Music mode timeout | Seconds to stay there after the music stops. 0 stays | 300 |
| Disable announce | For media players that can't play an announcement over music | Off |
| Unmute microphone on HA start | For Stream Assist microphones, which start muted | Off |

## Voice commands and AI

These are in **Master Configuration > Integration**, under **Experimental Options**:

- **Enable intent overrides** and **Install custom sentences**. View Assist's own commands and plugins need both. To turn off a single group of commands, use [VA Intents Enabled](../extend-functionality/voice-commands/index.md#choose-which-ones-you-use) instead.
- **Use LLM for timer parsing**. When View Assist can't work out the time in a timer command, it asks the AI agent you chose in Home Assistant. Without an AI agent, this does nothing. Turn it off to keep every timer command at home.

## Updates

**Enable update notifications** tells you when there is a new version of the dashboard or a screen.

## View and intent variables

Extra values for people who build their own screens or want to fine-tune a command. Leave them empty unless a guide tells you otherwise.

## For developers

Open the View Assist dashboard in this browser, and choose which device it should act as. See [Developer Resources](../developer-resources/index.md).
