---
title: Plugins
sidebar:
  order: 2
---

A plugin is a new voice command that gets something from the web or from your own Home Assistant, then says it and shows it. Ask for a team's score, today's comic or the latest headlines. Or ask something only your house knows.

![A plugin showing a football game, with the kickoff time and TV channel](/img/home/sports.webp)

![The Plugins page, with plugins to browse and install](/img/settings/plugins-browse.webp)

## Install one

Open **View Assist Settings > Plugins > Browse**, pick one and select **Install**. That's it. You can use the new command right away.

Each plugin shows what you can say, and whether it needs a key from a website or another integration. New plugins are added to the official list on GitHub, and you update them from the same page.

## Make your own, without code

Select **New Plugin** and fill in four short parts:

1. **Where the data comes from.** A website address (JSON or an RSS feed), or something in your Home Assistant.
2. **What to show.** Choose a layout, such as a picture, a list or a picture with text, and what goes where.
3. **What you say and hear.** Type the sentences, and choose the answer.
4. **Name it.**

![The New Plugin page](/img/settings/plugin-new.webp)

Press **Get data** and View Assist makes a first guess for you. Change what you like and watch the preview as you go.

There is more when you want it:

- **Words that change**, such as a team or a city, so one plugin answers for all of them.
- **The first, the newest or a random** entry, and "show another".
- **Different answers** for a display and for a voice-only speaker. A display can stay silent while it shows a picture, while a speaker gives the full answer.
- **Your own HTML** for a screen that looks exactly the way you want.

## Safe by design

- A plugin can't contain Python code.
- View Assist asks you first if a plugin wants to run an action in Home Assistant or add a screen.
- Keys are stored apart from the plugin and sent only to the website they belong to.

Made something good? Share it on [Discord](https://discord.gg/3WXXfGAf8T).
