was: LanguageSelector
summary: The globe with the list of languages in the header and in the burger menu.

The language control of the header: a globe-and-label button opens a white list of the other languages, each with a 16px flag. In the burger menu the current language is in the list too, marked with a tick.

**Look.** 11 languages (English, Français, Deutsch, Español, Italiano, 日本語, Polski, 한국어, Dansk, Nederland, Português), plus Chinese on two pages, `register.aspx` and `avs-video-editor.aspx`. Row `grid auto 1fr`, 16px flag, 8px gap, text 14px, 12px between rows. On screens up to 1050px the list moves into the burger drawer, the globe turns black and the selected row gets a tick instead of the flag.

**Consumer provides.** `locale`, `availableLocales` and the name of the current language; the links are made from the page context.

**Rules.** Show each language in its own name. The list uses the dropdown shadow and white ground of `Header`; hover turns the row `orange-soft`. The flags are the files of the group Flags.
