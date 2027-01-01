---
title: Locate a Person
sidebar:
  order: 9
---

![Locate view showing a person on a map](/img/home/locate.webp)

## What to say

- "Where is Sarah?"
- "Where can I find Sarah?"
- "Locate Sarah"

View Assist speaks the person's location and shows it on a map.

## Requirements

A [person](https://www.home-assistant.io/integrations/person/) in Home Assistant with a device tracker, exposed to Assist. Add an alias if the name is hard for speech to text to spell.

## Hearing a street address

When someone is not in a zone, View Assist can say their address if the Home Assistant companion app on their phone provides it. In the app, go to Settings -> Companion app -> Manage sensors and turn on:

- **Background location**
- **Geocoded location**
- Background access for the app, under Other settings
