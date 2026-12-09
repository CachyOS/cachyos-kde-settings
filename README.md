## cachyos-kde-settings

Default KDE Plasma 6 configuration for CachyOS.

### Structure

- `usr/share/plasma/look-and-feel/org.cachyos.desktop/` — CachyOS Plasma 6 Global Theme (`LookAndFeel`), including `contents/defaults` (Breeze Dark colors/icons, `capitaine-cursors`) and `contents/layouts/org.kde.plasma.desktop-layout.js` (floating bottom panel, CachyOS Kickoff icon, pinned launchers without Discover, default `north.png` wallpaper).
- `usr/share/cachyos-kde-settings/xdg/` — Cascading defaults (`kdeglobals`, `ksmserverrc`, `baloofilerc`, `arkrc`, `kscreenlockerrc`, plus minimal `gtk-3.0`/`gtk-4.0` dark-mode fallbacks for first-login autostart apps before `kde-gtk-config` completes its initial sync), exposed via `XDG_CONFIG_DIRS` so user configs in `~/.config` and overrides in `/etc/xdg` always take precedence without package file conflicts.
- `etc/skel/.config/ksplashrc` — Disables the Plasma login splash (`Engine=none`, `Theme=None`); kept in `/etc/skel` because `KLookAndFeelManager` unconditionally writes `Engine=KSplashQML` to `~/.config/kdedefaults/ksplashrc`, which shadows lower-priority `XDG_CONFIG_DIRS`.
- `usr/lib/plasmalogin/plasmalogin.conf.d/10-cachyos.conf` — Vendor drop-in setting the `plasma-login-manager` greeter wallpaper to `Cachy_Topography1.jpg` to distinguish the login screen from the `north.png` desktop and lock screen.
- `etc/xdg/plasma-workspace/env/10-cachyos-kde-settings.sh`, `etc/profile.d/cachyos-kde-settings.sh`, `usr/lib/environment.d/50-cachyos-kde-settings.conf` — Register `/usr/share/cachyos-kde-settings/xdg` in `XDG_CONFIG_DIRS` for Plasma, login shells, and `systemd --user`.
