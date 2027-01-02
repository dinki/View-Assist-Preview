---
title: Install View Assist
description: Install View Assist from the Home Assistant Marketplace, step by step with pictures.
sidebar:
  label: "Step 2: Install View Assist"
  order: 2
---

View Assist is in the **Home Assistant Marketplace**, which is built into Home Assistant 2026.11 and newer. There is nothing to install first and no GitHub account to make.

## 1. Open View Assist in the Marketplace

Select this button:

[![Open View Assist in the Marketplace of your Home Assistant](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=dinki&repository=view_assist_integration&category=integration)

Or find it yourself. Go to **Settings > Marketplace**.

![The Settings page of Home Assistant, with Marketplace in the list](/img/settings/install-settings.webp)

Then search for **View Assist**. Pick the one with the white glasses logo. It can be a little way down the list, below projects with more stars. **View Assist Companion App** is a different item, and you are offered that one later.

![Marketplace search results for View Assist](/img/settings/install-search.webp)

:::note[First time in the Marketplace?]
Home Assistant first explains that everything in the Marketplace is made by the community. Read it, check the box and select **Continue**. You only see this once.

![The notice that Home Assistant shows before you install from the Marketplace](/img/settings/install-notice.webp)
:::

## 2. Select Install

![The View Assist page in the Marketplace, with the Install button](/img/settings/install-page.webp)

Home Assistant shows which version you get. Select **Install** again. The version number will be newer than the one in this picture.

![The window that confirms the install](/img/settings/install-confirm.webp)

## 3. Set it up

The setup window normally opens by itself. If Home Assistant asks for a restart, restart it first. Then go to **Settings > Devices & services > Add integration** and choose **View Assist**.

![Welcome to View Assist, with the switch for the Companion App integration](/img/settings/setup-welcome.webp)

Will you use an Android tablet, phone or smart display? Leave the switch **on**. If you only have voice devices without a screen, turn it off. Then select **Next**.

## 4. Open View Assist Settings

![The last setup window, with the link to View Assist Settings](/img/settings/setup-done.webp)

Select **Open View Assist Settings**. It is in the Home Assistant sidebar from now on.

That's the install. The voice commands, the screens and the dashboard came with it. Now [add your first satellite](../add-a-satellite.md).

## Keeping it up to date

New versions appear under **Settings > Updates**, next to Home Assistant's own. Restart Home Assistant after an update. View Assist also tells you when there is a new version of the dashboard or of a screen.

## Installing by hand

Most people should use the Marketplace, which also tells you about updates. To install by hand, copy the `view_assist` folder from [custom_components](https://github.com/dinki/view_assist_integration/tree/main/custom_components) into `/config/custom_components`. Restart Home Assistant and continue with [Set it up](#3-set-it-up).

## If your dashboards are in YAML mode

Most people can skip this. If you define dashboards in files in your config folder, add this to your resources:

```yaml
url: /view_assist/js/view_assist.js
type: module
```
