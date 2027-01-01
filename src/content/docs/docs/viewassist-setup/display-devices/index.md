---
title: Apps for Your Screen
sidebar:
  label: Screens
  order: 4
---

A display needs an app that shows View Assist full screen. Pick **one**:

| App | Good to know |
| --- | --- |
| [View Assist Companion App](./vaca.md) | **Recommended.** Free, made for View Assist, and the only one that also handles the microphone, the speaker and calls |
| [WallPanel](./wallpanel.md) | Free full-screen browser for Android |
| [Fully Kiosk](./fully-kiosk.md) | Paid full-screen browser for Android with remote management |
| [Remote Assist Display](./remote-assist-display.md) | Full-screen browser for Android and Linux |

With anything but the Companion App you also need a [microphone](../microphone-devices/index.md).

## Connecting the screen

1. In View Assist Settings, go to **Add a Satellite** and choose **…with Fully Kiosk, WallPanel or a Browser**. It shows the address to use.
2. Set that address as the start page of the app.
3. Sign in to Home Assistant on the device and turn on **Keep me logged in**.
4. Choose **Use this screen as a display**. The screen shows its Display ID.
5. Pick that Display ID in View Assist Settings.

:::note
Using Browser Mod on the same device? Remove it, including its dashboard resource. It conflicts with the way View Assist controls a screen.
:::
