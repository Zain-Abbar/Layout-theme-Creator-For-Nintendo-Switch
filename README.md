# Home theme creator

**[Try it here](https://zain-abbar.github.io/Layout-theme-Creator-For-Nintendo-Switch/)**

A visual editor for Nintendo Switch themes. Design your menus on a live preview, then download `.nxtheme` files that install with NXThemes Installer.

It's one HTML file and runs entirely in your browser. Your designs and pictures stay on your computer. The only thing it loads from the internet is the font for its own buttons and labels.

![The editor, with a curved row of games on the canvas](screenshot.png)

## What you can change

- **Home:** scrolling or fixed layouts (rows, circle, oval, arc, wave, stairs, featured or fully free), icon size, shape and tilt, selected-game effects, system buttons and their animations, profiles, status bar, panels, layer order and opening animations
- **Lock screen:** symbol, clock, Continue, unlock dots and news
- **All software:** grid position and shape, icon size, titles, header and animations
- **Settings, user page, player select and news:** headers, lines, highlights and wallpapers
- **Everywhere:** font, cursor, wallpaper, bottom bar and pop-up box colors
- **Colors from your wallpaper:** pick a picture and the theme takes its colors, kept readable against it

## Use it

Open the [online version](https://zain-abbar.github.io/Layout-theme-Creator-For-Nintendo-Switch/) on a computer, or download `index.html` and open it in your browser.

## Install a theme

You need a Switch that can run homebrew, with [NXThemes Installer](https://github.com/exelix11/SwitchThemeInjector) on it.

1. Unzip the download.
2. Copy the folder with your theme's name into the `themes` folder on your SD card.
3. Open that folder in NXThemes Installer, install each menu, then reboot.

### Install a font

If your theme has a font, the download also has a `font folder`.

1. Copy the `0100000000000811` folder inside it into `atmosphere/contents` on your SD card. Don't replace the whole `atmosphere` folder.
2. Restart the Switch.

Installing the `.ttf` file in NXThemes Installer should work too, but copying the folder is the way that's been tested. A font also changes the text in games that use the system font. Uninstalling themes in NXThemes Installer removes it.

### If something goes wrong

**If the Switch won't start after installing a font, or you want to remove it:** delete the folder `0100000000000811` from `atmosphere/contents` on the SD card.

**If a menu won't load:** turn the Switch off and delete the folders `0100000000001000`, `0100000000001007` and `0100000000001013` from `atmosphere/contents` on the SD card. Remove themes before any firmware update.

## What's been tested

These have run on a real Switch:

- The scrolling row, the fixed shapes and Featured
- System button animations, status bar colors and size, hiding the Wi-Fi symbol, and pop-up box colors
- The lock screen options, including moving the news
- Custom fonts, by copying the font folder
- The straight all software layouts, moving the header and hiding the redownload button

These follow published community layouts but haven't been confirmed on a console yet:

- Layer order
- Hiding only the time or only the battery
- Profile size, spacing and stacking
- Colored title boxes in all software
- Keeping titles above the game on every row in all software
- Moving between games in the all software shapes (arc, wave, stairs, zigzag) after a fix for jumping to the row above
- The settings, user page, player select and news menus

## Change the code

The source is in `src/`:

- `lib.js` builds the theme files
- `app.js` is the editor
- `page.html` is the page and its styles
- `fonts.js` holds the bundled fonts

Run `node build.js` to rebuild `index.html`. There's nothing to install.

## Credits

- [exelix11](https://github.com/exelix11/SwitchThemeInjector) for Switch Theme Injector, NXThemes Installer and the theme format
- [Themezer](https://themezer.net) for the layout docs, and everyone who publishes layouts there

## License

GPL-2.0. See [LICENSE](LICENSE). The bundled fonts have their own license, the SIL Open Font License: see [FONTS-LICENSE.txt](FONTS-LICENSE.txt).

This is a fan-made tool. It isn't made by, linked to or approved by Nintendo. Nintendo Switch is a trademark of Nintendo. The games in the preview are made up.
