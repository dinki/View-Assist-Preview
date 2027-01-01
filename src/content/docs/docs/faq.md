---
title: Frequently Asked Questions
sidebar:
  label: FAQ
  order: 9
---

<details>
<summary>Do I need a screen?</summary>

No. View Assist works on voice-only speakers such as Voice PE. You get the same commands and hear the answers.

</details>

<details>
<summary>Do I need AI?</summary>

No. The voice commands work without it. You can add an AI agent in Home Assistant as a backup for questions that no command covers.

</details>

<details>
<summary>Does it cost anything?</summary>

No. View Assist and the Companion App are free, and there is no subscription. If you enjoy it, you can [support the work](https://www.buymeacoffee.com/dinki).

</details>

<details>
<summary>Does View Assist send my data anywhere?</summary>

There is no View Assist server. [Our privacy page](./privacy.md) lists everything that can go online, and how to turn it off.

</details>

<details>
<summary>Which languages does it speak?</summary>

View Assist's own commands are in English for now, and are made to be [translated](./extend-functionality/voice-commands/index.md#languages). Home Assistant's own commands keep working in your language.

</details>

<details>
<summary>It doesn't understand my command. What can I check?</summary>

1. Is the device, list, calendar or person **exposed to Assist**? Go to **Settings > Voice assistants > Expose**.
2. Did you use the name that Home Assistant knows? Add an alias if you call it something else.
3. Is that group of commands on, under [VA Intents Enabled](./extend-functionality/voice-commands/index.md#choose-which-ones-you-use)?
4. Do you have an old automation for the same words? It answers first. See [Upgrading](./viewassist-setup/upgrading.md).

To try a command without walking to the device, use **Send a Command** on the [mirror page](./view-assist-configuration/index.md#see-what-your-devices-are-doing).

</details>

<details>
<summary>My Companion App doesn't connect</summary>

It needs the Companion App **integration** in Home Assistant as well as the app. **Add a Satellite** in View Assist Settings checks this for you. Also check that the device is on the same network as Home Assistant.

</details>

<details>
<summary>Why does the dashboard ask me what I want to do in this browser?</summary>

The View Assist dashboard is for your displays, and this browser isn't one of them yet. Choose **Open View Assist Settings** to manage your devices, or **Use this screen as a display** to make it one.

</details>

<details>
<summary>Is View Assist a dashboard?</summary>

Not in the usual sense. It's a voice assistant, and its screens show the answer to what you asked. You can open your own dashboards from it with a [launch icon](./extend-functionality/icons.md) or a menu item.

</details>
