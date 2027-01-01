---
title: Privacy
sidebar:
  order: 2
---

A voice assistant lives in your kitchen and your bedroom. You should know what it does with what it hears.

## Our promises

- **No account and no subscription.** You never sign up with us.
- **No View Assist server.** View Assist runs inside your own Home Assistant. Your commands, lists and calendars are not sent to us.
- **Only what you expose.** View Assist finds your cameras, lists, calendars, people and thermostats among the devices you [expose to Assist](https://www.home-assistant.io/voice_control/voice_remote_expose_devices/). What you don't expose stays out of reach.
- **AI is optional.** View Assist commands don't need it.

## Listening

With the View Assist Companion App, the wake word is detected on the device. No sound is sent to Home Assistant until it hears the wake word. You can mute the microphone at any time, and an icon on the screen shows when it is off.

What happens next depends on the speech service you chose in Home Assistant. It can run completely at home, or you can use a cloud service. View Assist works with either one.

## Calls between rooms

- The other room hears who is calling before the call opens.
- A call is refused if the other satellite is muted, busy or on do not disturb.
- Calls travel through your own Home Assistant and are not recorded.
- So that you can say "hang up", short phrases during a call go to the speech service you chose in Home Assistant. Longer talking does not.
- Every call ends by itself after 10 minutes at most.

## When you use AI

If you choose an AI agent in Home Assistant, turn on **Prefer handling commands locally** in your voice assistant. Your commands are then tried at home first, and only the ones nobody recognises go to the AI.

There is one more place where AI can help. If you set a timer with an unusual time that View Assist can't work out, it asks the agent you chose. Turn off **Use LLM for timer parsing** in [View Assist Settings](./view-assist-configuration/advanced.md#voice-commands-and-ai) if you don't want that.

## What does go online

We would rather tell you than let you wonder.

| What | Where it goes | Can you turn it off? |
| --- | --- | --- |
| Checking for updates, and the lists of plugins and alerts | GitHub | Update checks can be turned off. The lists load only when you open them |
| A plugin you installed | The website it gets its answer from | Don't install it, or turn it off |
| Random photos from Unsplash | Unsplash | Off unless you choose that background |
| Cloud speech or an AI agent | The service you chose in Home Assistant | Yes, in Home Assistant |

Plugins can't contain Python code. If one needs a key for a website, the key is kept apart from the plugin and sent only to that website. Pictures are downloaded by Home Assistant, so your displays don't contact the website themselves.

:::note[One exception to "only what you expose"]
"What's playing?" can look at the music player you set for a satellite, or one from Music Assistant in the room you name, even if that player isn't exposed to Assist.
:::
