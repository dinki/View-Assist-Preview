---
title: Give Home Assistant a Voice
sidebar:
  label: "Step 1: Voice assistant"
  order: 1
---

Home Assistant needs a voice assistant that can turn speech into text and text into speech. View Assist builds on it.

If you can already say a command to Home Assistant and hear a reply, go on to [step 2](../view-assist-integration/index.md).

## Choose how speech is handled

- **At home.** Everything runs on your own hardware. Follow Home Assistant's guide for a [fully local assistant](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/).
- **Home Assistant Cloud.** A good choice for a small or older server. Follow the guide for [Assist with Home Assistant Cloud](https://www.home-assistant.io/voice_control/voice_remote_cloud_assistant/).

View Assist works the same with either one.

## Recommended settings

In **Settings > Voice assistants**:

- **Expose what you want to control.** Open the **Expose** tab and choose your lights, lists, calendars, cameras, thermostats and people.
- **Give things names you would say out loud.** Add an alias if your family calls it something else.
- **Using an AI agent?** Turn on **Prefer handling commands locally**, so that your commands are answered quickly and at home first.
