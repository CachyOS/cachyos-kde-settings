## cachyos-kde-settings

Default KDE Plasma 6 configuration for CachyOS.

### Structure

- `usr/share/plasma/look-and-feel/org.cachyos.desktop/` — CachyOS Plasma 6 Global Theme (`LookAndFeel`), including `contents/defaults` (Breeze Dark colors/icons, `capitaine-cursors`, `CachyOS-North` default wallpaper, explicit KWin switcher/placement defaults) and `contents/layouts/org.kde.plasma.desktop-layout.js` (floating bottom panel, CachyOS Kickoff icon, pinned launchers without Discover).
- `usr/share/wallpapers/CachyOS-North/` — Plasma wallpaper package wrapping `/usr/share/wallpapers/cachyos-wallpapers/north.png` so initial desktops, hotplugged monitors, new activities, and the lock screen all resolve the CachyOS wallpaper automatically.
- `usr/share/cachyos-kde-settings/xdg/` — Cascading defaults (`kdeglobals`, `ksmserverrc`, `baloofilerc`, `arkrc`, plus minimal `gtk-3.0`/`gtk-4.0` dark-mode fallbacks for first-login autostart apps before `kde-gtk-config` completes its initial sync), exposed via `XDG_CONFIG_DIRS` only inside Plasma sessions so user configs in `~/.config`, overrides in `/etc/xdg`, and other desktop environments remain unaffected.
- `etc/xdg/plasma-workspace/env/10-cachyos-kde-settings.sh` — Registers `/usr/share/cachyos-kde-settings/xdg` in `XDG_CONFIG_DIRS` for Plasma sessions only (sourced by `startplasma-wayland` before `kdedefaults` and synced to `systemd --user` / D-Bus).
- `etc/skel/.config/ksplashrc` — Soft default disabling the Plasma login splash (`Engine=none`, `Theme=None`) for new users without kiosk-locking the Splash KCM (a Look-and-Feel package without its own splash inherits Breeze's splash fallback, causing `KLookAndFeelManager` to write `Engine=KSplashQML` into `kdedefaults/ksplashrc`).
- `usr/lib/plasmalogin/plasmalogin.conf.d/10-cachyos.conf` — Vendor drop-in setting the `plasma-login-manager` greeter wallpaper to `Cachy_Topography1.jpg` to distinguish the login screen from the `north.png` desktop and lock screen.
- `usr/lib/sddm/sddm.conf.d/` — Minimal transitional SDDM overrides (Breeze theme, `capitaine-cursors`, Wayland greeter with `kwin_wayland`) retained so existing SDDM installations do not regress on upgrade.
