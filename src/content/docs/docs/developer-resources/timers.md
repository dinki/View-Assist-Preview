---
title: Timers
sidebar:
  order: 3
---

View Assist keeps its own timers, alarms, reminders and delayed commands. They belong to a satellite, survive a restart of Home Assistant, and send events that your automations can use.

## Set a timer

```yaml
action: view_assist.set_timer
data:
  device_id: "{{ trigger.device_id }}"
  type: timer
  name: egg
  time: in 2 minutes
response_variable: result
```

| Parameter | Description |
| --- | --- |
| `device_id` | The voice device that gets the timer. With a sentence trigger this is `trigger.device_id`. Otherwise, choose the device in the form under **Developer tools > Actions** |
| `type` | `timer`, `alarm`, `reminder` or `command`. Required |
| `name` | A name. For a command, this is what to say |
| `time` | A time in words, such as `in 2 minutes`, `7:00 AM` or `Monday at 6:30 AM`. Required |
| `extra` | Your own values. They are kept with the timer and sent with its events |

The response has the `timer_id`, all details in `timer`, and a sentence in `response` that you can speak, such as "egg timer set for 2 minutes".

## Get timers

```yaml
action: view_assist.get_timers
data:
  entity_id: sensor.viewassist_kitchen
response_variable: timers
```

You can ask by `timer_id`, `entity_id`, `device_id` or `name`. Without any of them you get every timer. Add `include_expired: true` for the ones that have ended.

`timers.result` is a list. This is the most useful part of one entry:

```yaml
id: 01MB8ZDBFD2FZB6P7T0WTB9MDR
entity_id: sensor.viewassist_kitchen
timer_class: timer
name: egg
status: running
duration: 2 minutes
remaining_info:
  total_seconds: 120
  text: 1 minutes and 59 seconds
timer_info:
  is_interval: true
  expires_at: "2027-01-01T09:57:34-06:00"
```

## Cancel timers

```yaml
action: view_assist.cancel_timer
data:
  timer_id: "{{ timers.result[0].id }}"
```

Use one of `timer_id`, `entity_id` (every timer of that satellite), `device_id`, or `remove_all: true`.

## Events

| Event | When |
| --- | --- |
| `va_timer_started` | A timer starts |
| `va_timer_warning` | 10 seconds before the end |
| `va_timer_expired` | The time is up |
| `va_timer_snoozed` | Someone chose snooze |
| `va_timer_cancelled` | It is cancelled |

Delayed commands use `va_timer_command_started` and so on. Each event has the details of the timer.

```yaml
triggers:
  - trigger: event
    event_type: va_timer_expired
    event_data:
      name: pizza
actions:
  - action: light.turn_on
    target:
      entity_id: light.kitchen
    data:
      flash: long
```

While a satellite is ringing, the `alarm_sounding` attribute of its entity is true.
