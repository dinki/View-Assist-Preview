---
title: "Timers, Alarms and Reminders"
sidebar:
  order: 1
---

![A pizza timer counting down, a reminder at 2:00 PM and an alarm at 5:00 PM](/img/home/timers.webp)

Set as many as you like. Give them a name so you know which one is ringing.

## What to say

**Timers**

- "Set a timer for 5 minutes"
- "Set a pizza timer for 12 minutes"
- "How much time is left on my pizza timer?"
- "Cancel my pizza timer"

**Alarms**

- "Set an alarm for 7 AM"
- "Set an alarm for Monday at 6:30 AM"
- "Cancel my 7 AM alarm"

**Reminders**

- "Remind me to wash the car at 3 PM"
- "Remind me in 20 minutes to check the oven"

**Do something later**

- "Turn off the lights in 10 minutes"
- "Open the blinds at 8 AM"

## When the time is up

It rings on the satellite where you set it. Say "stop" or "dismiss". On a display you can also tap **Dismiss**, or **Snooze** for a few more minutes.

Your timers are safe if Home Assistant restarts.

- **Companion App devices** play their own alarm sound.
- **Other satellites** play `/local/sounds/alarm.mp3`. Put your own sound at `/config/www/sounds/alarm.mp3`, and create the `sounds` folder if it isn't there.

## Good to know

- **Keep timers on screen**, under [Display](../../view-assist-configuration/display.md), shows running timers in place of the clock.
- If you said an unusual time that View Assist can't work out, it can ask your AI agent. [You can turn that off](../../view-assist-configuration/advanced.md#voice-commands-and-ai).
- Writing an automation? See [Timers for developers](../../developer-resources/timers.md).
