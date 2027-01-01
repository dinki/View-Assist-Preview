---
title: Add a Satellite
sidebar:
  label: "Step 3: Add a satellite"
  order: 3
---

A satellite is a device that listens and answers. Open **View Assist Settings**, select **Add a Satellite** and choose what you have.

![Add a Satellite, with a choice of three kinds of device](/img/settings/add-satellite.webp)

| You have | Choose |
| --- | --- |
| An Android tablet, phone or smart display | **Android Tablet, Android Phone, or Smart Display**. Recommended |
| A screen that already runs Fully Kiosk, WallPanel or a browser | **…with Fully Kiosk, WallPanel or a Browser** |
| A Voice PE or another voice device that works in Home Assistant | **A Voice Device without a Screen** |

## Android, with the Companion App

The free [View Assist Companion App](./display-devices/vaca.md) gives you the screen, the microphone and the speaker in one go. Four short steps are shown on screen:

1. **Get Home Assistant Ready.** View Assist checks that you have a voice assistant and the Companion App integration. If the integration is missing, it can install it for you.
2. **Put the App on Your Device.** Scan the code or type the address shown. Your device downloads the newest version of the app.

   ![Step 2, with the address and a code to scan](/img/settings/add-app.webp)

3. **Connect Your Device.** View Assist finds it on your network. Select it.

   ![Step 3, with a device found on the network](/img/settings/add-connect.webp)

4. **Sign In and Name It.** Sign in to Home Assistant on the device, give it a name and choose its area.

Say the wake word and ask, "What's the weather?"

:::note[Echo Show and other smart displays]
An Echo Show can't install apps the way it is sold. It first needs LineageOS, a version of Android. That is a bigger job, so read [the guide for your model](../supported-devices/android-devices/index.md) before you start.
:::

## A screen you already use

Open View Assist on the screen, choose **Use this screen as a display** and note its Display ID. Then pick that screen, a microphone and a speaker in View Assist Settings. Here is help with [Fully Kiosk, WallPanel and other apps](./display-devices/index.md) and with [microphones](./microphone-devices/index.md).

## A voice device without a screen

Set the device up in Home Assistant first. It then appears in the list. Select it, check the details and you are done. You get the same voice commands, spoken instead of shown.

## Put it in a room

Give every satellite an area. It lets you say "turn on the lights" without naming the room, "broadcast to the bedroom", or "drop in on the kitchen".
