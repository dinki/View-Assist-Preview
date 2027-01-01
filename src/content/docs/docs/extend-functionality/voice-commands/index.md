---
title: Voice Commands
sidebar:
  order: 1
---

These commands work as soon as you have a satellite. Just talk.

They were written for the way people really speak, so you don't have to remember exact words. Ask on a display and you see the answer as well. Ask on a voice-only speaker and you hear the same answer.

## Only with View Assist

Home Assistant has no ready-made command for these.

| | Try saying |
| --- | --- |
| [Calendar](./calendar.md) | "Add a 30 minute meeting named business review at 3 PM tomorrow to the family calendar" |
| [Alarms and reminders](./timers.md) | "Remind me to call the dentist at 2 PM" |
| [Calls between rooms](./calls.md) | "Drop in on the kitchen" |
| [Forecasts](./weather.md) | "Do I need an umbrella tomorrow afternoon?" |
| [Cameras](./cameras.md) | "Show me the backyard cameras" |
| [What's playing](./music.md) | "Who sings this?" |
| [Do not disturb](./satellite-controls.md#do-not-disturb) | "Enable do not disturb" |
| [Repeat](./satellite-controls.md#repeat) | "What did you say?" |
| [Show me](./satellite-controls.md#show-something) | "Go to the weather view" |

## Better with View Assist

Home Assistant can do some of this. View Assist adds to it.

| | Try saying | What View Assist adds |
| --- | --- | --- |
| [Timers](./timers.md) | "Set a pizza timer for 12 minutes" | See every timer, snooze or dismiss by touch, and keep them after a restart |
| [Lists](./lists.md) | "What's on the shopping list?" | Hear a list, check it and see it |
| [Play music](./music.md) | "Play some jazz" | Album art and controls on screen |
| [Thermostats](./thermostats.md) | "Raise the temperature by 2 degrees" | See the thermostat, or all of them on a floor |
| [Broadcast](./broadcast.md) | "Broadcast" | Send a message in your own voice |
| [Find a person](./locate.md) | "Where is Sarah?" | A map |

Lights, switches, locks and everything else use Home Assistant's own commands. View Assist shows what changed, and you can tap it to change it back.

![Outside Lights shown switched on](/img/home/lights.webp)

## Help it understand you

- **Expose your things to Assist.** Go to **Settings > Voice assistants > Expose**. View Assist uses only what is exposed.
- **Use names you would say out loud.** If your family says "grocery list", add that as an alias.
- **Group with areas and labels.** Give your outdoor cameras the label "Outside" and "show me outside" brings them all up.

## Choose which ones you use

Every group has its own switch under **View Assist Settings > VA Intents Enabled**. Turn one off and Home Assistant's own version takes over, if it has one.

![VA Intents Enabled, with a switch for each group of commands](/img/settings/intents.webp)

## Languages

The commands are in English for now. They were built to be translated: every sentence and every answer is in a text file, apart from the code. If you would like View Assist to speak your language, the [English files](https://github.com/dinki/view_assist_integration/tree/dev-intent/custom_components/view_assist/core/custom_sentences) are the place to start, and we will gladly help you on [Discord](https://discord.gg/3WXXfGAf8T).
