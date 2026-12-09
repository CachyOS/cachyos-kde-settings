case ":${XDG_CONFIG_DIRS:-/etc/xdg}:" in
    *:/usr/share/cachyos-kde-settings/xdg:*) ;;
    *) export XDG_CONFIG_DIRS="${XDG_CONFIG_DIRS:-/etc/xdg}:/usr/share/cachyos-kde-settings/xdg" ;;
esac
