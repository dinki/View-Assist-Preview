---
title: Make a Game
description: Build a game for View Assist that is played by voice and touch, with options, scores and animation. With two complete examples.
sidebar:
  order: 5
---

Games are plugins. Players talk or tap, everyone takes turns, and the score is on the screen. This page shows you how to make one, with two complete examples you can copy:

- **Family Quiz**: your own questions. No programming, and about 20 minutes.
- **Guess the Number**: a new game with its own rules, a number line that slides, and confetti. It needs a little Python.

![Guess the Number: the line slides to 50 and says lower, slides to 25 and says higher, then shows confetti for 37, found in 3 guesses](/img/games/guess-the-number.webp)

## What you make, and what you get for free

You only make what is different about your game. View Assist does the rest.

| You make | View Assist does |
| --- | --- |
| The command that starts it | Starts the game on the device that heard it |
| The look of each screen | Puts it on the display, and keeps other screens away until the game ends |
| The words, in any language | Speaks them, then opens the microphone without a wake word |
| The options | Shows them in **View Assist Settings** and saves them |
| For a new kind of game: the rules of one turn | Players, turns, scores, the countdown, the winner and Play Again |

It also handles what you would forget. A game pauses for an alarm or a call. The microphone never opens on a muted device, and touch still works there. "End the game" always works.

## Which kind of game?

A plugin can't contain Python, so that installing one is safe. A game therefore has two parts: the **plugin** (look, words and options) and the **rules**, which are part of View Assist. The plugin says which rules it uses with `source`.

| You want | Use | Python? |
| --- | --- | --- |
| Your own questions with 2 to 4 choices | `source: question_files` | No |
| Songs to guess from Music Assistant | `source: music_assistant` | No |
| One of these with another look, other words or another language | The same `source` | No |
| A game with other rules | Write your own `source` | Yes, 2 small files |

Start with the first example, even if you want to write your own rules. Everything in it is used in the second one too.

## Example 1: Family Quiz

A plugin is a folder. Make this one in your Home Assistant configuration folder, for example with the File editor or Studio Code Server:

```text
config/view_assist/plugins/mine/family_quiz/
├── plugin.yaml          what it is, and its options
├── template.html        what it looks like
└── sentences/
    └── en.yaml          every word that is heard, spoken or shown
```

### Step 1: write the questions

Make a text file for each category. This is `our-family.txt`:

```text
#Q What is our dog called?
^ Biscuit
A Biscuit
B Waffles
C Pickle
D Gravy

#Q Who burned the turkey in 2019?
^ Uncle Bob
A Grandma
B Uncle Bob
C Nobody will say
```

Each question has these lines:

- `#Q`, a space and the question, up to 220 characters
- `^`, a space and the right answer, spelled exactly like one of the choices
- `A`, `B`, `C` and `D`, each with a space and a choice: 2 to 4 of them, up to 70 characters

A question with a mistake in it is left out, without a warning. If one never comes up, check its spelling.

Put the files on a website with an `https://` address, such as a GitHub repository. Anyone can read a public repository, so keep private facts out of it. If your Home Assistant has an `https://` address, you can use its `config/www` folder instead. A file there is at `https://your-address/local/our-family.txt`.

### Step 2: describe the plugin

`plugin.yaml`:

```yaml
name: family_quiz
version: 1.0.0
author: Your name
category: fun
needs_screen: true
show_header: false
game:
  rounds:
    source: question_files
    url: https://raw.githubusercontent.com/YOUR-NAME/family-quiz/main/{category}.txt
    categories: [our-family, holidays]
settings:
  questions:
    default: 5
    selector:
      number: {min: 1, max: 20, mode: box}
  seconds:
    default: 20
    selector:
      number: {min: 5, max: 120, mode: box}
```

| Line | What it does |
| --- | --- |
| `name` | Must be the same as the folder. Small letters, numbers and `_` |
| `category` | Where it is in the list: `fun`, `sports`, `news`, `knowledge`, `weather`, `finance`, `home` or `other` |
| `needs_screen` | Without a display, it says that it needs one |
| `show_header` | `false` gives your game the whole screen |
| `game` | Makes this plugin a game. `source` chooses the rules |
| `url` | Where the questions are. `{category}` becomes the name of a category |
| `categories` | One for each file. Small letters, numbers and `-` |
| `settings` | The options that people can change. More about them [below](#options) |

### Step 3: write the words

Every word is in `sentences/en.yaml`, so that someone can translate your game by adding `de.yaml` next to it. This is the whole file:

```yaml
language: en

intents:
  ViewAssistPluginFamilyQuiz:
    data:
      - sentences:
          - "(play|start) [the|our] family quiz"

responses:
  intents:
    ViewAssistPluginFamilyQuiz:
      default: |
        {% if slots.error is defined %}
          Sorry, I could not start the quiz.
        {% else %}
          Let's see how well you know each other!
        {% endif %}

text:
  family_quiz:
    name: Family Quiz
    description: Questions about our own family
    examples: ["Play the family quiz"]
    settings:
      questions: {name: Questions for each player}
      seconds: {name: Seconds to answer}

    # Shown
    player: Player
    and: and
    start: Start
    end: End
    again: Play Again
    loading: Getting the questions
    error: The questions could not be loaded
    right: Right!
    wrong: Not quite
    time_up: Time's up

    # Spoken
    say_setup: Pick a category and the number of players, then say start.
    say_turn: "{player}."
    say_right: [That's right!, You got it!, Well done!]
    say_wrong: ["Sorry, it was {answer}.", "Nope, it was {answer}."]
    say_time_up: "Time's up. It was {answer}."
    say_score: "You got {score} out of {total}."
    say_winner: "{player} wins with {score}!"
    say_tie: "It's a tie between {players}, with {score} each."
    say_no_winner: Nobody scored this time.
    say_error: Sorry, I could not get the questions.

    # The first name is shown, and all can be said
    categories:
      any: [Anything, any, surprise me]
      our-family: [Our Family, family]
      holidays: [Holidays, holiday]

    # Listened for
    words:
      before: [um, i think, its, it is, is it, the answer is]
      after: [please, i think]
      articles: [the, a, an]
      markers: [the answer is, its, i pick, letter]
      numbers: [zero, one, two, three, four, five, six]
      letters: {A: [a, ay, hey], B: [b, be, bee], C: [c, see, sea], D: [d, dee]}
      end: [end the game, stop the game, stop, quit]
      start: [start, begin, lets go]
      again: [play again, again, "yes"]
      done: [done, "no", no thanks]
      players: [players, player, people]
      questions: [questions, question]

    example:
      question: What is our dog called?
      choices: [Biscuit, Waffles, Pickle, Gravy]
```

Three names must be right, or nothing happens:

- The command is `ViewAssistPlugin` followed by the plugin's name in capitals: `family_quiz` becomes `ViewAssistPluginFamilyQuiz`. It is in the file twice.
- The word under `text:` is the plugin's name, `family_quiz`.
- Put quotes around `"yes"` and `"no"`. YAML reads them as on and off otherwise.

### Step 4: make the screen

`template.html` is HTML with [Home Assistant templates](https://www.home-assistant.io/docs/templating/) in it. View Assist fills it in again each time something changes. `data.phase` says which screen it is:

```html
{%- set state = data %}
<style>
  .quiz { --u: min(1vw, 1.8vh); position: absolute; inset: 0; box-sizing: border-box; padding: calc(4 * var(--u));
    display: flex; flex-direction: column; justify-content: center; gap: calc(3 * var(--u));
    font-size: calc(4 * var(--u)); text-align: center; color: white; background: #3b1f5b; }
  .quiz button { font: inherit; color: inherit; border: 0; border-radius: 1em; padding: .6em 1em; background: #7446a8; }
  .quiz .chosen { background: #ffd166; color: #222; }
  .quiz .right { background: #1f9d61; }
  .quiz .row { display: flex; flex-wrap: wrap; justify-content: center; gap: calc(1.5 * var(--u)); }
</style>
<div class="quiz">
{%- if state.phase == "setup" %}
  <div class="row">
    {%- for category in state.categories %}
    <button class="{{ 'chosen' if category.is_chosen }}" data-action="category" data-value="{{ category.id }}">{{ category.name }}</button>
    {%- endfor %}
  </div>
  <div class="row">
    {%- for number in range(1, state.max_players + 1) %}
    <button class="{{ 'chosen' if number == state['count'] }}" data-action="players" data-value="{{ number }}">{{ number }}</button>
    {%- endfor %}
  </div>
  <div class="row"><button class="right" data-action="start">{{ text.start }}</button></div>

{%- elif state.phase == "question" %}
  <div class="row">
    {%- for player in state.players %}<span>{{ player.name }}: {{ player.score }}</span>{% endfor %}
    {%- if not state.result %}<b data-countdown></b>{% endif %}
  </div>
  <div>{{ text[state.result] if state.result else state.question }}</div>
  <div class="row">
    {%- for choice in state.choices %}
    <button class="{{ 'right' if choice.is_right else 'chosen' if choice.is_chosen }}"
      {%- if not state.result %} data-action="answer" data-value="{{ choice.index }}"{% endif %}>{{ choice.letter }}. {{ choice.text }}</button>
    {%- endfor %}
  </div>

{%- elif state.phase == "finished" %}
  <div>{{ state.title }}</div>
  <div class="row"><button class="right" data-action="again">{{ text.again }}</button></div>

{%- else %}
  <div>{{ text.error if state.phase == "error" else text.loading }}</div>
{%- endif %}
  <div class="row"><button data-action="end">{{ text.end }}</button></div>
</div>
```

![The Family Quiz screen with a question and four answers](/img/games/family-quiz.webp)

### Step 5: play

Wait a few seconds. View Assist sees new files by itself, without a restart. Your quiz is now in **View Assist Settings > Plugins**, with its options and a preview. Say **"Play the family quiz"**.

Not there? See [When something goes wrong](#when-something-goes-wrong).

## How a game runs

Every game goes through the same screens. Your template draws one for each `data.phase`:

| Phase | When | Also in `data` |
| --- | --- | --- |
| `loading` | While the game gets ready | |
| `setup` | To choose players and a category. Skipped if they were in the command, such as "with 2 players" | `categories` (each with `id`, `name`, `is_chosen`, and `size` if it is known how many rounds it has), `count` (of players), `max_players`, `max_questions`, `household` (each with `name`, `is_playing`), `questions_each`, `heard` |
| `question` | The turn in a game with questions | `question`, `choices` (each with `index`, `letter`, `text`, `is_right`, `is_chosen`), `number`, `total`, `result`, `answer` |
| Your own | The turn in your own kind of game | What your rules send |
| `finished` | At the end | `title`, which has the winner or the score |
| `error` | If the rounds could not be loaded | |

These are always in `data`:

| Name | What it is |
| --- | --- |
| `players` | Each with `name`, `score`, `is_turn` and `is_winner` |
| `result` | Empty during a turn. After it, for example `right`, `wrong` or `time_up` |
| `heard` | What was said, if the game could not use it |
| `is_muted` | The microphone is off, so ask people to tap |

You also have `text` (your words) and `settings` (the options) in the template.

:::tip
Write `data['count']`, not `data.count`. Lists and dictionaries in a template already have something named `count`.
:::

## Options

An option has two parts. In `plugin.yaml` you say what kind it is and what it starts with:

```yaml
settings:
  highest:
    default: 100
    selector:
      number: {min: 1, max: 1000, mode: box}
```

In the sentence file you say what it is called:

```yaml
    settings:
      highest:
        name: Highest number
        description: A bigger range is harder. Up to 1000
```

That's all. It is now a box in **View Assist Settings > Plugins > your game > Settings**:

![The settings of Guess the Number, with the lowest and highest number, numbers for each player and seconds for each guess](/img/games/settings.webp)

Any [Home Assistant selector](https://www.home-assistant.io/docs/blueprint/selectors/) works. These are the most useful:

| For | Selector |
| --- | --- |
| A number | `number: {min: 1, max: 20, mode: box}`, or `mode: slider` |
| On or off | `boolean: {}` |
| One of a few | `select: {options: [easy, normal, hard]}` |
| A list of names | `text: {multiple: true}` |

Use an option in the template as `settings.highest`, and in your rules as `self.plugin.settings.get("highest", 100)`.

View Assist already uses these names. Add the option, and it works:

| Option | What it does | Without it |
| --- | --- | --- |
| `questions` | Turns for each player, up to 20 | 5 |
| `seconds` | Time to answer, 5 to 120 | 20 |
| `read_question` | Off: short sounds in place of speech | On |
| `read_choices` | Reads the choices aloud too, in a game with questions | Off |
| `names` | Names to choose from on the setup screen | None |

## Words

### Spoken

Texts that start with `say_` are spoken. What is in `{}` is filled in for you. Make a **list**, and View Assist picks one each time, never the same one twice in a row. It makes a game much nicer:

```yaml
    say_higher:
      - "Higher than {guess}."
      - "{guess} is too low. Go higher."
      - "Nope, higher!"
```

Every game uses these:

| Text | When | You can use |
| --- | --- | --- |
| `say_setup` | On the setup screen | |
| `say_turn` | Before a turn, with 2 or more players | `{player}` |
| `say_score` | The end, with 1 player | `{score}`, `{total}` |
| `say_winner` | The end | `{player}`, `{score}` |
| `say_tie` | The end, if more than one has the best score | `{players}`, `{score}` |
| `say_no_winner` | The end, if nobody scored | |
| `say_error` | The rounds could not be loaded | |

A game with questions also uses `say_right`, `say_wrong` and `say_time_up`, which can have `{answer}` in them.

### Listened for

These are under `words`:

| Words | What they do |
| --- | --- |
| `end` | End the game |
| `start` | Start, on the setup screen |
| `again`, `done` | The answers to "play again?" |
| `players`, `questions` | The words after a number, as in "3 players" |
| `numbers` | The words for 0, 1, 2 and so on, in that order |
| `before`, `after` | Left out around an answer, such as "I think" |
| `articles` | Left out of an answer, such as "the" |
| `letters` | How A, B, C and D can be heard, such as "bee" and "see" |
| `markers` | Words right before a letter, such as "the answer is". They help to find the answer when other people are talking too |

Speech isn't heard perfectly. Play a few rounds, look at what `heard` shows, and add those words.

## The screen

### Sizes that fit every display

People have small and large displays, on their side and upright. Make one size that follows the screen, and use it for everything:

```css
.quiz { --u: min(1vw, 1.8vh); position: absolute; inset: 0; }
.quiz button { padding: calc(2 * var(--u)); font-size: calc(4 * var(--u)); }
```

### Touch, time and sliding

Your HTML can't have scripts. Add these to your HTML instead, and View Assist does the work:

| Add to an element | What it does |
| --- | --- |
| `data-action="answer" data-value="2"` | A button. Sends the action and value to the game |
| `data-countdown` | Shows the seconds that are left. Gets the class `last` for the last 5 |
| `data-countdown-bar` | A bar that gets shorter |
| `data-scroll="line"` | Something that scrolls. Keeps its place when the screen is drawn again |
| `data-center="50"` | Inside a `data-scroll`: glides to the middle when the value changes |
| `data-slide="line" data-by="0.8"` | A button that slides a `data-scroll`, here by 80% of its width. Use a minus to go back |

These actions always work:

| `data-action` | `data-value` | Where |
| --- | --- | --- |
| `end` | | Everywhere |
| `start` | | `setup` |
| `players` | A number | `setup` |
| `category` | The `id` of the category | `setup` |
| `questions` | A number | `setup` |
| `name` | A name from `household` | `setup` |
| `answer` | The `index` of the choice | `question` |
| `again` | | `finished` |

:::tip
Always have an End button, and a way to tap every answer. Some people play with the microphone off.
:::

### Animation

CSS animations work. They start when the screen is drawn, which is just what you want for a result:

```css
.found { animation: pop .7s both; }
@keyframes pop { from { scale: 0; rotate: -20deg; } }
```

## Example 2: Guess the Number

View Assist thinks of a number. You say or tap a guess and hear "higher" or "lower", until you find it. For this we write our own rules. You need to know a little Python.

The plugin goes in `config/view_assist/plugins/mine/guess_the_number/`, like before. The rules go in View Assist itself, in `config/custom_components/view_assist/core/games/`:

```text
core/games/
├── secret_numbers.py     new: what there is to guess
├── number_session.py     new: what happens in a turn
├── sources.py            add 2 lines
└── __init__.py           change 2 lines
core/plugin_game.py       change 2 lines
```

:::caution
Try this on a test copy of Home Assistant if you have one, as a mistake in these files can stop View Assist from starting. Updating View Assist replaces them, so keep a copy of your own. Once your game is good, [share it](#share-it) so that it becomes part of View Assist.
:::

The complete files are [at the end](#the-complete-files). Here is how they work.

### Step 1: what there is to guess

A game is made of **rounds**, one for each turn. A source makes them. Ours thinks of a number, in `secret_numbers.py`:

```python
@dataclass
class SecretNumber:
    """One round: the number to find, and what was guessed so far."""

    secret: int
    guesses: list[int] = field(default_factory=list)


class SecretNumbers(RoundSource):
    """Thinks of the numbers."""

    @property
    @override
    def categories(self) -> list[str]:
        """Return the categories that can be chosen. This game has none."""
        return []

    @override
    async def async_get_rounds(self, category: str, count: int) -> list[SecretNumber]:
        """Return one secret number for each turn."""
        low, high = get_range(self.plugin)
        return [SecretNumber(random.randint(low, high)) for _ in range(count)]
```

`count` is the number of turns of all players together. Here you could also read a file, ask a website or use something in Home Assistant. If that fails, raise a `ValueError` and the players see your `error` screen.

The range comes from the options:

```python
def get_range(plugin: ViewAssistPlugin) -> tuple[int, int]:
    """Return the lowest and highest number, from the settings of the plugin."""
    low = int(plugin.settings.get("lowest", 1))
    high = int(plugin.settings.get("highest", 100))
    low = max(0, min(low, HIGHEST_NUMBER - 1))
    return low, max(low + 1, min(high, HIGHEST_NUMBER))
```

The last two lines are for someone who sets the lowest number to 50 and the highest to 20. Always expect that.

### Step 2: what happens in a turn

The rules are a class based on `GameSession`, in `number_session.py`. You write one function, `_play_round`. View Assist calls it for every turn, with the round from step 1.

First, show the screen. Everything you give to `_show` is in `data` in your template:

```python
        await self._show(
            "guess",
            number=number,
            total=total,
            low=low,
            high=high,
            hint="",
            current=item.guesses[-1] if item.guesses else (low + high) // 2,
            **self._describe(item, low, high),
        )
        speech = self._say_text("say_think", low=low, high=high)
```

`"guess"` is the phase. You choose its name. `_say_text` takes a text from your sentence file and fills it in.

Then, keep asking until the number is found or the time is up:

```python
        result = "time_up"
        while (guess := await self._get_guess(speech, low, high)) is not None:
            item.guesses.append(guess)
            if guess == item.secret:
                result = "right"
                break
            hint = "higher" if item.secret > guess else "lower"
            await self._show(
                current=guess, hint=hint, heard="", **self._describe(item, low, high)
            )
            speech = self._say_text(f"say_{hint}", guess=guess)
```

`_show` without a phase changes only what you give it. The rest of the screen stays.

The guesses are kept in `item`, and not in the function. After an alarm or a call, View Assist plays the same round again from the start of `_play_round`, and the guesses are still there.

### Step 3: keep score

Add to `player.score`. That's all there is to it. View Assist shows it, finds the winner and starts at 0 when they play again.

```python
        count = len(item.guesses)
        points = get_points(count) if result == "right" else 0
        player.score += points
```

You decide what a good turn is worth. Here it is 10 points for the first try, and one less for each extra guess:

```python
def get_points(guesses: int) -> int:
    """Return the points for finding a number."""
    return max(MIN_POINTS, MAX_POINTS + 1 - guesses)
```

The highest score wins, so turn "fewest guesses" into points, as we did. Also say what the best turn is worth, for "You scored 18 out of 30":

```python
    _points_per_round = MAX_POINTS
```

### Step 4: listen and touch

`_get_guess` speaks, listens, and looks for a touch until there is an answer. These are its most important parts.

Speak, then open the microphone:

```python
        self._listen(speech)
```

See if a button was touched. This gets what you wrote in `data-action` and `data-value`. Check the value, as it comes from the display:

```python
                if (action := self._take_action()) and action[0] == "guess":
                    if action[1].isdecimal() and low <= int(action[1]) <= high:
                        return int(action[1])
```

See if something was said. If it isn't a number, show what was heard and listen again:

```python
                if is_heard and (heard := self._take_heard()):
                    values = self._text["words"].get("values") or {}
                    guess = read_number(heard, values)
                    if guess is not None and low <= guess <= high:
                        return guess
                    await self._show(heard=heard)
```

"End the game" and the End button need no code. `_take_heard` and `_take_action` see them and end the game.

The time starts when the speaking is over, so that nobody loses time to a long sentence:

```python
                    self._ends_at = now + self._seconds
                    self.send()
```

### Step 5: tell View Assist about it

Give your rules a name, `secret_numbers`, in three places.

`core/games/sources.py`, where the rounds come from:

```diff
 from .rounds import QuestionFiles, RoundSource
+from .secret_numbers import SecretNumbers
 from .songs import MusicLibrary

 SOURCES: dict[str, type[RoundSource]] = {
     "question_files": QuestionFiles,
     "music_assistant": MusicLibrary,
+    "secret_numbers": SecretNumbers,
 }
```

`core/games/__init__.py`, how a turn goes:

```diff
+from .number_session import NumberSession
 from .session import GameSession
 from .song_session import SongSession

-SESSIONS: dict[str, type[GameSession]] = {"music_assistant": SongSession}
+SESSIONS: dict[str, type[GameSession]] = {
+    "music_assistant": SongSession,
+    "secret_numbers": NumberSession,
+}
```

`core/plugin_game.py`, what can be under `rounds` in `plugin.yaml`. Ours needs nothing more than its name:

```diff
+NUMBERS_SCHEMA = {vol.Required("source"): "secret_numbers"}

 GAME_SCHEMA = vol.Schema(
-    {vol.Required("rounds"): vol.Any(QUESTIONS_SCHEMA, SONGS_SCHEMA)}
+    {vol.Required("rounds"): vol.Any(QUESTIONS_SCHEMA, SONGS_SCHEMA, NUMBERS_SCHEMA)}
 )
```

If your game is questions with choices that come from somewhere else, skip `number_session.py` and `SESSIONS`. Make only a source that returns `Round(question, choices, right)`, where `right` is the position of the right choice, counted from 0.

:::caution
Keep the source and the turn in two files. In one file they import each other, and View Assist doesn't start.
:::

### Step 6: the plugin

`plugin.yaml` chooses your rules and has the options:

```yaml
name: guess_the_number
version: 1.0.0
author: Your name
category: fun
needs_screen: true
show_header: false
game:
  rounds:
    source: secret_numbers
settings:
  lowest:
    default: 1
    selector:
      number: {min: 0, max: 999, mode: box}
  highest:
    default: 100
    selector:
      number: {min: 1, max: 1000, mode: box}
  questions:
    default: 3
    selector:
      number: {min: 1, max: 20, mode: box}
  seconds:
    default: 30
    selector:
      number: {min: 5, max: 120, mode: box}
  read_question:
    default: true
    selector:
      boolean: {}
  names:
    default: []
    selector:
      text: {multiple: true}
```

The sentence file is like the one of the quiz, with the new texts. To start with a number of players, the command needs a list:

```yaml
lists:
  guess_the_number_players:
    range: {from: 1, to: 6}
```

```yaml
          - "(play|start) [a game of] guess the number (with|for) {guess_the_number_players:players} (player|players|people)"
```

The part after the colon must be `players`. For a category it must be `category`. Both skip the setup screen.

### Step 7: the number line

The rules send every number, with what is known about it. They do the thinking, so that the template only has to draw:

```python
            "numbers": [
                {
                    "value": value,
                    "hint": hints.get(value, ""),
                    "is_possible": first <= value <= last,
                }
                for value in range(low, high + 1)
            ],
```

In the template, the line is a row of buttons that scrolls, with an arrow button on each side:

```html
  <div class="slider">
    <button class="slide" data-slide="line" data-by="-0.8">‹</button>
    <div class="line" data-scroll="line">
      {%- for number in state.numbers %}
      <button class="number {{ number.hint }}{{ ' out' if not number.is_possible }}{{ ' current' if number.value == state.current }}"
        {%- if number.value == state.current %} data-center="{{ number.value }}"{% endif %}
        {%- if not state.result %} data-action="guess" data-value="{{ number.value }}"{% endif %}>{{ number.value }}
        {%- if number.hint %}<span class="arrow">{{ "↑" if number.hint == "higher" else "↓" }}</span>{% endif %}</button>
      {%- endfor %}
    </div>
    <button class="slide" data-slide="line" data-by="0.8">›</button>
  </div>
```

This is everything the line does:

- **It slides to the guess.** The guess has `data-center`. When another number gets it, the line glides there.
- **You can swipe it.** That comes with `overflow-x: auto` in the CSS, and `data-scroll` keeps it where you left it.
- **The arrow buttons move it**, with `data-slide`.
- **You can tap a number**, with `data-action="guess"`.
- **It shows what you know.** Each guess keeps its arrow, and numbers that can't be it are dimmed.

![The number line at 25, with an arrow up. The numbers below 25 are dimmed](/img/games/number-line.webp)

One thing is easy to miss. Without space at both ends, the first and last number can't reach the middle:

```css
  .line::before, .line::after { content: ""; flex: none; width: 50%; }
```

### Step 8: celebrate

When the guess is right, the template shows other HTML. The confetti is 50 small boxes, each with its own place, color and start:

```html
  {%- for piece in range(50) %}
  <i class="confetti" style="left: {{ range(100) | random }}%; animation-delay: -{{ range(30) | random / 10 }}s; background: {{ ['#ffd166', '#5be3a0', '#6ec6ff', '#ff6b6b'] | random }}"></i>
  {%- endfor %}
  <div class="middle">
    <div class="big">{{ text.right }}</div>
    <div class="found">{{ state.current }}</div>
    <div class="big">{{ state.guesses }} {{ text.guess if state.guesses == 1 else text.guesses }} · +{{ state.points }} {{ text.points }}</div>
  </div>
```

![Confetti around a large 37, with "You got it!" and "3 guesses, +8 points"](/img/games/celebration.webp)

The rules keep this screen for at least 6 seconds while it says the result:

```python
            await self._wait(self._play(speech, sound), CELEBRATE_SECONDS)
```

### Step 9: play

Restart Home Assistant, as it reads Python files only when it starts. Then say **"Play guess the number"**, or **"Play guess the number with 2 players"**.

## Add your own option

Now change something yourself. Let's limit the number of guesses. It takes four small changes.

**1.** The option, in `plugin.yaml` under `settings`:

```yaml
  most_guesses:
    default: 7
    selector:
      number: {min: 0, max: 50, mode: box}
```

**2.** Its name, in the sentence file under `settings`:

```yaml
      most_guesses:
        name: Most guesses
        description: 0 is no limit
```

**3.** What is shown and spoken, in the sentence file next to `time_up` and `say_time_up`:

```yaml
    out_of_guesses: No guesses left
    say_out_of_guesses: "That was your last guess. It was {answer}."
```

**4.** The rule, in `_play_round`, right after the lines that check if the guess is right:

```python
            limit = self._get_number("most_guesses", 0, 0, 50)
            if limit and len(item.guesses) >= limit:
                result = "out_of_guesses"
                break
```

`_get_number` reads an option safely: its name, what to use without it, and the lowest and highest it can be.

The template needs no change. It already shows the text that is named like the `result`.

## What your rules can use

These are all in `GameSession`:

| Use | What it does |
| --- | --- |
| `await self._show("phase", name=value)` | Show a new screen. Stops the countdown |
| `await self._show(name=value)` | Change the screen that is there |
| `self._say_text("say_hello", name=value)` | A text from the sentence file, filled in |
| `self._get_number("option", default, low, high)` | An option that is a number |
| `self._listen("Question?")` | Speak, then open the microphone. Doesn't wait |
| `self._listen(media_id="/local/meow.mp3")` | The same with a sound |
| `self._take_heard()` | What was said, or `None` if there is nothing yet |
| `self._take_action()` | What was touched, as `(action, value)`, or `None` |
| `self._forget_actions()` | Ignore touches from the screen before. Do this first in a turn |
| `await self._stop_listening()` | Close the microphone |
| `await self._wait_until_idle()` | Wait until it has finished speaking |
| `await self._play("Well done!", "right")` | Speak, or play a sound if speech is off: `right`, `wrong`, `time_up` or `finished` |
| `await self._wait(something, 3)` | Do something for at least 3 seconds. End still works |
| `self._check_paused()` | Pause for an alarm or a call. Do this in every loop that waits |
| `self._words.is_any("again", heard)` | Whether it is one of your `words` |
| `self._words.find_choice(heard, ["Cat", "Dog"])` | Which choice was meant, as a number from 0, or `None` |
| `self._players`, `self._turn` | All players, and the one whose turn it is |
| `self._seconds`, `self._ends_at` | The time for an answer, and when it is up |

`songs.py` and `song_session.py`, next to your files, are another good example. They play sound clips and give points for parts of an answer.

## Test your game

1. **The command.** Type it in **Developer tools > Assist**. It shows which command it matches, and doesn't run it.
2. **The look.** Your plugin's page in the settings has a preview. What it shows is in the sentence file, under `example`. For your own phase, put what your rules would send under `example: state:`, as in the [complete file](#sentencesenyaml).
3. **By touch.** Mute the microphone and play a whole game.
4. **By voice.** Mumble. Say something silly. Say nothing. Say "end the game".
5. **With two players**, and with every option at its lowest and highest.
6. **On a small screen**, and upright if you can.

You can start it from your computer with [Simulate voice command](./actions.md#simulate-voice-command). The display then speaks and listens like in a real game.

## When something goes wrong

Look in **Settings > System > Logs** and search for `plugin`. A plugin with a mistake is skipped, and the line says why:

| You see | What to do |
| --- | --- |
| `not a valid value at 'game.rounds.source'` | The name of the source is misspelled, or you didn't restart after adding your rules |
| `name must match the folder name` | Make `name` in `plugin.yaml` the same as the folder |
| `a plugin needs either a source or a game` | Remove `source` from the top level. It goes under `game: rounds:` |
| `cannot import name … circular import`, and View Assist doesn't start | Put the source and the turn in two files |
| Nothing in the log, but the command isn't understood | Check the name of the command, `ViewAssistPlugin…`, in both places |
| A text is missing on the screen | It isn't in the sentence file, or its name is spelled differently |
| The game stops when it should speak | A text has something in `{}` that isn't filled in there |
| "The questions could not be loaded" | Open the address in a browser, with a category in place of `{category}` |
| New questions don't show up | View Assist keeps each file after the first download. Delete `config/view_assist/plugins/data/family_quiz/` |
| Two words run together, as in "Player 1  Player 2" | Add `and` to the texts |

When you change the plugin's files, wait a few seconds. When you change Python files, restart.

## Ideas

- **Warmer or colder**: compare a guess with the one before, in place of higher or lower.
- **Times tables**: make a source that returns questions like "7 times 8?" with four choices. You only need step 1 and step 5.
- **What's that sound?**: play a clip with `_listen(media_id=…)` and let people name the animal.
- **Memory**: show five things for ten seconds, then ask which one is gone.
- **Simon says**: say a row of colors that gets longer, and check the taps.
- **Guess the year**: a number line from 1900 to today, with points for how close you are.

## Share it

Tell us about it on [Discord](https://discord.gg/3WXXfGAf8T). A game with its own rules can become part of View Assist, so that everyone can use it: open a pull request for the [integration](https://github.com/dinki/view_assist_integration), with the Python files and your plugin.

Before you share, check that:

- every word is in the sentence file, and none is in the Python or HTML
- you can play it by voice only, and by touch only
- there are no names, addresses or keys of your own in it
- you may use the questions, pictures and sounds, and say where they come from

## The complete files

These are the files of Guess the Number, ready to copy.

### secret_numbers.py

<details>
<summary>core/games/secret_numbers.py</summary>

```python
"""The numbers to guess: thinks of one for each turn."""

import random
from dataclasses import dataclass, field
from typing import override

from ..plugins import ViewAssistPlugin
from .rounds import RoundSource

HIGHEST_NUMBER = 1000


def get_range(plugin: ViewAssistPlugin) -> tuple[int, int]:
    """Return the lowest and highest number, from the settings of the plugin."""
    low = int(plugin.settings.get("lowest", 1))
    high = int(plugin.settings.get("highest", 100))
    low = max(0, min(low, HIGHEST_NUMBER - 1))
    return low, max(low + 1, min(high, HIGHEST_NUMBER))


@dataclass
class SecretNumber:
    """One round: the number to find, and what was guessed so far."""

    secret: int
    guesses: list[int] = field(default_factory=list)


class SecretNumbers(RoundSource):
    """Thinks of the numbers."""

    @property
    @override
    def categories(self) -> list[str]:
        """Return the categories that can be chosen. This game has none."""
        return []

    @override
    async def async_get_rounds(self, category: str, count: int) -> list[SecretNumber]:
        """Return one secret number for each turn."""
        low, high = get_range(self.plugin)
        return [SecretNumber(random.randint(low, high)) for _ in range(count)]
```

</details>

### number_session.py

<details>
<summary>core/games/number_session.py</summary>

```python
"""A game where players guess a secret number, and hear if it is higher or lower."""

import asyncio
import contextlib
from time import monotonic
from typing import Any, override

from .answers import simplify
from .secret_numbers import SecretNumber, get_range
from .session import GRACE_SECONDS, READ_TIMEOUT, GamePaused, GameSession

# For a number that is guessed at once. Each wrong guess costs one point
MAX_POINTS = 10
MIN_POINTS = 1
CELEBRATE_SECONDS = 6


def get_points(guesses: int) -> int:
    """Return the points for finding a number."""
    return max(MIN_POINTS, MAX_POINTS + 1 - guesses)


def read_number(sentence: str, values: dict[str, int]) -> int | None:
    """Return the last number in a sentence, such as "57" or "fifty seven"."""
    number = None
    for word in simplify(sentence).split():
        value = int(word) if word.isdecimal() else values.get(word)
        if value is None:
            continue
        if number and value in (100, 1000):
            number *= value
        elif number and (
            (number % 100 == 0 and value < 100)
            or (number % 100 >= 20 and number % 10 == 0 and 0 < value < 10)
        ):
            number += value
        else:
            number = value
    return number


class NumberSession(GameSession):
    """Lets a player guess until the number is found or the time is up."""

    _points_per_round = MAX_POINTS

    @override
    async def _play_round(self, item: SecretNumber, number: int, total: int) -> None:
        """Play one turn."""
        player = self._turn
        low, high = get_range(self.plugin)
        self._forget_actions()
        await self._show(
            "guess",
            number=number,
            total=total,
            low=low,
            high=high,
            hint="",
            current=item.guesses[-1] if item.guesses else (low + high) // 2,
            **self._describe(item, low, high),
        )
        speech = self._say_text("say_think", low=low, high=high)
        if len(self._players) > 1:
            speech = f"{self._say_text('say_turn', player=player.name)} {speech}"

        result = "time_up"
        while (guess := await self._get_guess(speech, low, high)) is not None:
            item.guesses.append(guess)
            if guess == item.secret:
                result = "right"
                break
            hint = "higher" if item.secret > guess else "lower"
            await self._show(
                current=guess, hint=hint, heard="", **self._describe(item, low, high)
            )
            speech = self._say_text(f"say_{hint}", guess=guess)

        count = len(item.guesses)
        points = get_points(count) if result == "right" else 0
        player.score += points
        await self._show(
            result=result,
            current=item.secret,
            hint="",
            heard="",
            points=points,
            **self._describe(item, low, high),
        )
        key = "say_first_try" if result == "right" and count == 1 else f"say_{result}"
        speech = self._say_text(key, answer=item.secret, count=count, points=points)
        # This turn is over, so an alarm or a call pauses the next one
        with contextlib.suppress(GamePaused):
            sound = "right" if result == "right" else "time_up"
            await self._wait(self._play(speech, sound), CELEBRATE_SECONDS)

    async def _get_guess(self, speech: str, low: int, high: int) -> int | None:
        """Say something, then return a guess, or nothing if the time is up."""
        if not self.plugin.settings.get("read_question", True):
            speech = ""
        self._ends_at = None
        await self._wait_until_idle()
        self._listen(speech)
        read_end = monotonic() + READ_TIMEOUT
        try:
            while True:
                self._check_paused()
                # A number that was touched
                if (action := self._take_action()) and action[0] == "guess":
                    if action[1].isdecimal() and low <= int(action[1]) <= high:
                        return int(action[1])
                now = monotonic()
                is_heard = self._listening is not None and self._listening.done()
                # The time starts once the speaking is over
                if self._ends_at is None and (
                    is_heard or now > read_end or self._is_microphone_open
                ):
                    self._ends_at = now + self._seconds
                    self.send()
                # A number that was said
                if is_heard and (heard := self._take_heard()):
                    values = self._text["words"].get("values") or {}
                    guess = read_number(heard, values)
                    if guess is not None and low <= guess <= high:
                        return guess
                    await self._show(heard=heard)
                if self._ends_at is not None:
                    if now > self._ends_at + (GRACE_SECONDS if self._listening else 0):
                        return None
                    if not self._listening and now < self._ends_at:
                        self._listen()
                await asyncio.sleep(0.1)
        finally:
            self._ends_at = None
            await self._stop_listening()

    @staticmethod
    def _describe(item: SecretNumber, low: int, high: int) -> dict[str, Any]:
        """Return what the number line shows."""
        hints = {
            guess: "higher" if item.secret > guess else "lower"
            for guess in item.guesses
            if guess != item.secret
        }
        # The numbers that are still possible
        first = max((g + 1 for g, hint in hints.items() if hint == "higher"), default=low)
        last = min((g - 1 for g, hint in hints.items() if hint == "lower"), default=high)
        return {
            "guesses": len(item.guesses),
            "numbers": [
                {
                    "value": value,
                    "hint": hints.get(value, ""),
                    "is_possible": first <= value <= last,
                }
                for value in range(low, high + 1)
            ],
        }
```

</details>

### sentences/en.yaml

<details>
<summary>guess_the_number/sentences/en.yaml</summary>

```yaml
language: en

lists:
  guess_the_number_players:
    range: {from: 1, to: 6}

# What starts the game
intents:
  ViewAssistPluginGuessTheNumber:
    data:
      - sentences:
          - "(play|start) [a game of] guess the number"
          - "(play|start) [a game of] guess the number (with|for) {guess_the_number_players:players} (player|players|people)"
          - "(play|start) [a|the] number[s] [guessing] game"

# The answer to that sentence
responses:
  intents:
    ViewAssistPluginGuessTheNumber:
      default: |
        {% if slots.error == 'incompatible_device' %}
          Sorry, this device does not have a display.
        {% elif slots.error is defined %}
          Sorry, I could not start the game.
        {% else %}
          Let's guess some numbers!
        {% endif %}

text:
  guess_the_number:
    # In the View Assist settings
    name: Guess the Number
    description: Find the secret number in as few guesses as you can, by voice or touch
    examples:
      - "Play guess the number"
      - "Play guess the number with 2 players"
      - "End the game"
    settings:
      lowest:
        name: Lowest number
      highest:
        name: Highest number
        description: A bigger range is harder. Up to 1000
      questions:
        name: Numbers for each player
      seconds:
        name: Seconds for each guess
      read_question:
        name: Speak the hints aloud
      names:
        name: Names of your household
        description: To choose from when a game starts

    # Shown
    title: Guess the Number
    player: Player
    players: Players
    numbers_each: Numbers each
    and: and
    start: Start
    end: End
    again: Play Again
    done: Done
    loading: Thinking of a number
    error: Something went wrong
    from_to: What number am I thinking of?
    higher: Higher!
    lower: Lower!
    right: You got it!
    time_up: Time's up
    guess: guess
    guesses: guesses
    points: points
    heard: I heard
    try_again: Say a number on the line
    try_setup: Say the number of players, or start
    muted: The microphone is off. Tap a number

    # Spoken. What is in {} is filled in. Of a list, one is said by chance
    say_setup: How many players? Then say start.
    say_turn: "{player}."
    say_think:
      - "I'm thinking of a number from {low} to {high}. What is it?"
      - "I have a number from {low} to {high}. Take a guess."
    say_higher:
      - "Higher than {guess}."
      - "{guess} is too low. Go higher."
      - "Nope, higher!"
    say_lower:
      - "Lower than {guess}."
      - "{guess} is too high. Go lower."
      - "Nope, lower!"
    say_first_try:
      - "Wow, {answer} on the first try! That's {points} points."
    say_right:
      - "Yes, it's {answer}! You got it in {count} guesses. {points} points."
      - "{answer} it is! That took {count} guesses, for {points} points."
    say_time_up:
      - "Time's up. It was {answer}."
    say_score: "You scored {score} out of {total}."
    say_winner: "{player} wins with {score} points!"
    say_tie: "It's a tie between {players}, with {score} points each."
    say_no_winner: Nobody found a number this time.
    say_error: Sorry, something went wrong with the game.

    # Listened for
    words:
      before: [um, uh, okay, ok, please]
      after: [please]
      articles: [the, a, an]
      numbers: [zero, one, two, three, four, five, six]
      end: [end the game, end game, stop the game, stop game, stop, quit, exit, cancel]
      start: [start, begin, lets go, go, play, ready]
      again: [play again, again, "yes", yeah, sure, one more, another game]
      done: [done, "no", nope, no thanks, close, were done, im done]
      players: [players, player, people, of us]
      questions: [numbers each, numbers, rounds]
      # Most speech engines write "57", but some write "fifty seven"
      values: {zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7,
        eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14,
        fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19, twenty: 20,
        thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80,
        ninety: 90, hundred: 100, thousand: 1000}

    # For the preview in the settings
    example:
      state:
        phase: guess
        number: 1
        total: 3
        guesses: 1
        hint: higher
        current: 5
        numbers:
          - {value: 5, hint: higher, is_possible: false}
          - {value: 6, hint: "", is_possible: true}
          - {value: 7, hint: "", is_possible: true}
          - {value: 8, hint: "", is_possible: true}
```

</details>

### template.html

<details>
<summary>guess_the_number/template.html</summary>

```html
{%- set state = data %}
<style>
  .numbers { --u: min(1vw, 1.8vh); position: absolute; inset: 0; box-sizing: border-box; overflow: hidden;
    display: flex; flex-direction: column; gap: calc(2 * var(--u)); padding: calc(2 * var(--u)) calc(2.4 * var(--u)) calc(4 * var(--u));
    font-size: calc(2.8 * var(--u)); color: white; text-align: center;
    background: radial-gradient(circle at 50% -20%, #1f6f78, #10324a 55%, #081420); }
  .numbers button { font: inherit; color: inherit; border: 0; cursor: pointer; touch-action: manipulation; }
  .numbers button.touched { filter: brightness(1.5); }
  .top, .row { display: flex; align-items: center; gap: calc(1.2 * var(--u)); }
  .row { justify-content: center; flex-wrap: wrap; }
  .space { flex: 1; }
  .title { font-size: calc(4 * var(--u)); font-weight: 700; }
  .soft { color: #b9cbd6; font-size: calc(2.4 * var(--u)); }
  .pill { background: #ffffff1c; border-radius: 99em; padding: calc(1.1 * var(--u)) calc(2 * var(--u)); font-size: calc(2.4 * var(--u)); }
  .pill.chosen { background: #ffd166; color: #10212b; font-weight: 700; }
  .go { background: #1f9d61; border-radius: 99em; font-weight: 700; font-size: calc(3.2 * var(--u)); padding: calc(1.5 * var(--u)) calc(5 * var(--u)); }
  .time { font-size: calc(5 * var(--u)); font-weight: 700; min-width: 1.6em; }
  .time.last { color: #ff6b6b; }
  .middle { flex: 1; min-height: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: calc(2 * var(--u)); }
  .big { font-size: calc(6 * var(--u)); font-weight: 700; line-height: 1.15; }
  .big.higher { color: #ffb347; }
  .big.lower { color: #6ec6ff; }
  .heard { color: #ffd166; min-height: 1.3em; }

  /* The number line. The space at both ends lets the first and last number reach the middle */
  .slider { display: flex; align-items: center; gap: calc(1 * var(--u)); }
  .slide { flex: none; width: calc(8 * var(--u)); height: calc(12 * var(--u)); border-radius: calc(2 * var(--u)); background: #ffffff1c !important; font-size: calc(5 * var(--u)) !important; }
  .line { flex: 1; min-width: 0; display: flex; align-items: center; overflow-x: auto; scrollbar-width: none; height: calc(22 * var(--u)); }
  .line::-webkit-scrollbar { display: none; }
  .line::before, .line::after { content: ""; flex: none; width: 50%; }
  .number { position: relative; flex: none; width: calc(10 * var(--u)); height: calc(10 * var(--u)); padding: 0; background: none; font-size: calc(3.4 * var(--u)) !important; border-bottom: calc(.5 * var(--u)) solid #5be3a0 !important; }
  .number.out { opacity: .35; border-color: #ffffff40 !important; }
  .number.higher, .number.lower { opacity: 1; font-weight: 700; }
  .number.higher { color: #ffb347; }
  .number.lower { color: #6ec6ff; }
  .number.current { font-size: calc(6.5 * var(--u)) !important; width: calc(16 * var(--u)); }
  .arrow { display: inline-block; margin-left: .1em; }
  .current .arrow { animation: bounce .6s ease-in-out 6 alternate; }
  @keyframes bounce { from { translate: 0 12%; } to { translate: 0 -12%; } }

  /* The celebration */
  .found { font-size: calc(20 * var(--u)); font-weight: 800; line-height: 1; color: #ffd166; animation: pop .7s cubic-bezier(.2, 2, .4, 1) both; }
  @keyframes pop { from { scale: 0; rotate: -20deg; } }
  .confetti { position: absolute; top: -5%; width: calc(1.4 * var(--u)); height: calc(2.4 * var(--u)); animation: fall 3s linear infinite both; pointer-events: none; }
  @keyframes fall { to { translate: 0 115vh; rotate: 900deg; } }
  @media (orientation: portrait) { .numbers { --u: min(1.35vw, 1vh); } }
</style>

<div class="numbers">
{%- if state.phase == "setup" %}
  <div class="top"><span class="title">{{ text.title }}</span><span class="space"></span><button class="pill" data-action="end">✕ {{ text.end }}</button></div>
  <div class="middle">
    <div class="soft">{{ text.players }}</div>
    <div class="row">
      {%- set has_names = state.household | selectattr("is_playing") | list | length > 0 %}
      {%- for number in range(1, state.max_players + 1) %}
      <button class="pill{{ ' chosen' if number == state['count'] and not has_names }}" data-action="players" data-value="{{ number }}">{{ number }}</button>
      {%- endfor %}
      {%- for person in state.household %}
      <button class="pill{{ ' chosen' if person.is_playing }}" data-action="name" data-value="{{ person.name }}">{{ person.name }}</button>
      {%- endfor %}
    </div>
    <div class="soft">{{ text.numbers_each }}</div>
    <div class="row">
      {%- for number in [1, 3, 5, 10, state.questions_each] | unique | sort %}
      <button class="pill{{ ' chosen' if number == state.questions_each }}" data-action="questions" data-value="{{ number }}">{{ number }}</button>
      {%- endfor %}
    </div>
    <button class="go" data-action="start">{{ text.start }}</button>
    <div class="heard">{% if state.heard %}{{ text.heard }} “{{ state.heard }}”. {{ text.try_setup }}{% endif %}</div>
  </div>

{%- elif state.phase == "guess" %}
  <div class="top">
    {%- for player in state.players %}
    <span class="pill{{ ' chosen' if player.is_turn and state.players | length > 1 }}">{{ player.name }} <b>{{ player.score }}</b></span>
    {%- endfor %}
    <span class="space"></span>
    <span class="soft">{{ state.guesses }} {{ text.guess if state.guesses == 1 else text.guesses }}</span>
    {%- if not state.result %}<span class="time" data-countdown></span>{% endif %}
    <button class="pill" data-action="end">✕ {{ text.end }}</button>
  </div>

  {%- if state.result == "right" %}
  {%- for piece in range(50) %}
  <i class="confetti" style="left: {{ range(100) | random }}%; animation-delay: -{{ range(30) | random / 10 }}s; background: {{ ['#ffd166', '#5be3a0', '#6ec6ff', '#ff6b6b'] | random }}"></i>
  {%- endfor %}
  <div class="middle">
    <div class="big">{{ text.right }}</div>
    <div class="found">{{ state.current }}</div>
    <div class="big">{{ state.guesses }} {{ text.guess if state.guesses == 1 else text.guesses }} · +{{ state.points }} {{ text.points }}</div>
  </div>
  {%- else %}
  <div class="middle">
    <div class="big {{ state.hint }}">{{ text[state.result or state.hint or "from_to"] }}</div>
    <div class="heard">{% if state.heard %}{{ text.heard }} “{{ state.heard }}”. {{ text.try_again }}{% elif state.is_muted %}{{ text.muted }}{% endif %}</div>
  </div>
  <div class="slider">
    <button class="slide" data-slide="line" data-by="-0.8">‹</button>
    <div class="line" data-scroll="line">
      {%- for number in state.numbers %}
      <button class="number {{ number.hint }}{{ ' out' if not number.is_possible }}{{ ' current' if number.value == state.current }}"
        {%- if number.value == state.current %} data-center="{{ number.value }}"{% endif %}
        {%- if not state.result %} data-action="guess" data-value="{{ number.value }}"{% endif %}>{{ number.value }}
        {%- if number.hint %}<span class="arrow">{{ "↑" if number.hint == "higher" else "↓" }}</span>{% endif %}</button>
      {%- endfor %}
    </div>
    <button class="slide" data-slide="line" data-by="0.8">›</button>
  </div>
  {%- endif %}

{%- elif state.phase == "finished" %}
  <div class="middle">
    <div class="big">{{ state.title }}</div>
    {%- if state.players | length > 1 %}
    <div class="row">
      {%- for player in state.players | sort(attribute="score", reverse=true) %}
      <span class="pill{{ ' chosen' if player.is_winner }}">{{ player.name }} <b>{{ player.score }}</b></span>
      {%- endfor %}
    </div>
    {%- endif %}
    <div class="row"><button class="go" data-action="again">{{ text.again }}</button><button class="pill" data-action="end">{{ text.done }}</button></div>
  </div>

{%- else %}
  <div class="top"><span class="space"></span><button class="pill" data-action="end">✕ {{ text.end }}</button></div>
  <div class="middle"><div class="big">{{ text.error if state.phase == "error" else text.loading }}</div></div>
{%- endif %}
</div>
```

</details>

`plugin.yaml` is in [step 6](#step-6-the-plugin), and the lines to add to the other files are in [step 5](#step-5-tell-view-assist-about-it).
