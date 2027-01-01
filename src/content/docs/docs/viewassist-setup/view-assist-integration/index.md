---
title: Install View Assist
sidebar:
  label: "Step 2: Install View Assist"
  order: 2
---

## Install it

1. Open **HACS**, search for **View Assist** and select **Download**. ([No HACS yet?](https://www.hacs.xyz/docs/use/))
2. Restart Home Assistant.
3. Go to **Settings > Devices & services > Add integration** and choose **View Assist**.
4. The **Welcome to View Assist** window offers to install the Companion App integration as well. Leave that on if you have an Android tablet, phone or smart display.

**View Assist Settings** is now in the sidebar. Open it and [add your first satellite](../add-a-satellite.md).

That's all. The voice commands, the screens and the dashboard are installed for you.

## Installing by hand

Without HACS, copy the `view_assist` folder from [custom_components](https://github.com/dinki/view_assist_integration/tree/main/custom_components) into `/config/custom_components`, restart Home Assistant and continue with point 3 above.

## If your dashboards are in YAML mode

Most people can skip this. If you define dashboards in files in your config folder, add this to your resources:

```yaml
url: /view_assist/js/view_assist.js
type: module
```

## Keeping it up to date

New versions of the integration appear in Home Assistant like any other update. View Assist also tells you when there is a new version of the dashboard or of a screen.
