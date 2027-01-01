---
title: Actions
sidebar:
  order: 2
---

Use these in automations and scripts. In Home Assistant, **Developer tools > Actions** shows a form for each of them.

## Messages and screens

### Show alert

Show a screen or an icon, and speak if you like, on one or more satellites.

```yaml
action: view_assist.show_alert
data:
  name: Washer
  device_group: all
  header: Washer
  line1: Washing complete
  icon: mdi:washing-machine
  speech: The washer is done
  wake_screen: true
```

| Parameter | Description |
| --- | --- |
| `name` | Your own name for the alert. Use it again to replace or clear the alert. Required |
| `entity_id` | The satellites to show it on |
| `device_group` | `all`, `display` or `audio_only`, in place of `entity_id` |
| `header`, `line1`, `line2`, `icon` | What is on the screen |
| `cameras` | Show these cameras in place of the message |
| `status_icon` | A small icon that stays until the alert is cleared |
| `speech` | What to say. Not spoken on satellites on do not disturb |
| `timeout` | Seconds until the screen returns to normal, 5 to 3600. Empty uses the satellite's view timeout |
| `wake_screen` | Turn on a screen that is off |
| `urgent` | Show it even over a ringing timer or a call |
| `view` | Open another screen, by name or path |
| `variables` | Extra values for that screen |

### Clear alert

Remove the icon of an alert, and close its screen if it is still there.

```yaml
action: view_assist.clear_alert
data:
  name: Washer
```

Add `entity_id` to clear it only on those satellites.

### Navigate

Open a screen.

```yaml
action: view_assist.navigate
data:
  device: sensor.viewassist_livingroom
  path: /view-assist/weather
```

### Set state

Change the state or attributes of a satellite.

```yaml
action: view_assist.set_state
target:
  entity_id: sensor.viewassist_kitchen
data:
  title: My title
  message: Hi there
```

## Voice

### Simulate voice command

Run a command as if someone said it to a satellite.

```yaml
action: view_assist.simulate_voice_command
data:
  entity_id: sensor.viewassist_kitchen
  command: show the front camera
  silent: true
```

Use `device_group` in place of `entity_id` for `all`, `display` or `audio_only` satellites. With `silent` on, the reply isn't spoken.

### Start a call

Open a [voice call](../extend-functionality/voice-commands/calls.md) between two satellites. The other room is told first.

```yaml
action: view_assist.intercom_start
data:
  source: sensor.viewassist_kitchen
  target: sensor.viewassist_office
  mode: half
  duration: 120
```

| Parameter | Description |
| --- | --- |
| `source` | The satellite that calls |
| `target` | The satellite to call |
| `mode` | `half`: one side at a time, with the least echo. `full`: both at once (default). `one_way`: from source to target only |
| `duration` | Seconds after which the call ends by itself, 3 to 600 (default 60) |

### End a call

```yaml
action: view_assist.intercom_stop
```

## Timers and alarms

`set_timer`, `get_timers` and `cancel_timer` have [their own page](./timers.md).

### Sound alarm

Repeat a sound on a satellite until it is cancelled.

```yaml
action: view_assist.sound_alarm
data:
  entity_id: sensor.viewassist_livingroom
  media_file: /local/sounds/alarm.mp3
  max_repeats: 2
```

### Cancel sound alarm

```yaml
action: view_assist.cancel_sound_alarm
data:
  entity_id: sensor.viewassist_livingroom
```

## Icons and menu

### Add status item

Show one or more [icons](../extend-functionality/icons.md).

```yaml
action: view_assist.add_status_item
data:
  entity_id: sensor.viewassist_kitchen
  status_item: washer
  timeout: 300
```

| Parameter | Description |
| --- | --- |
| `status_item` | The name of an icon, or a list of names |
| `menu` | `true` adds it to the menu. Otherwise it is always visible |
| `timeout` | Remove it after this many seconds, up to 3600 |

Without making an icon first, you can describe one in the form `type:target|icon`:

```yaml
status_item:
  - "view:camera|security"
  - "entity:light.bedroom|lightbulb-on,lightbulb-off"
  - "service:script.good_night|sleep"
```

### Remove status item

```yaml
action: view_assist.remove_status_item
data:
  entity_id: sensor.viewassist_kitchen
  status_item: washer
```

### Toggle menu

```yaml
action: view_assist.toggle_menu
data:
  entity_id: sensor.viewassist_kitchen
  show: true
  timeout: 10
```

## Files and updates

### Load asset

Install the dashboard or a screen again, from disk or from GitHub.

```yaml
action: view_assist.load_asset
data:
  asset_class: views
  name: weather
  download_from_repo: true
  backup_current_asset: true
```

| Parameter | Description |
| --- | --- |
| `asset_class` | `dashboard` or `views` |
| `name` | The name of the screen |
| `download_from_repo` | Get it from GitHub and overwrite the copy on disk |
| `download_from_dev_branch` | Use the development version. It may have problems |
| `discard_dashboard_user_changes` | Drop your own changes to the dashboard |
| `backup_current_asset` | Save your current version first |

### Save asset

Save your version of a screen to the `view_assist` folder.

```yaml
action: view_assist.save_asset
data:
  asset_class: views
  name: weather
```

### Update versions

Look for new versions now.

```yaml
action: view_assist.update_versions
```

### Broadcast event

Send an event of your own.

```yaml
action: view_assist.broadcast_event
data:
  event_name: my_event
  event_data:
    my_key: my value
```

This is not the [voice broadcast](../extend-functionality/voice-commands/broadcast.md).
