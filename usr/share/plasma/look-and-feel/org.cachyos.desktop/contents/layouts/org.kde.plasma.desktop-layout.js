var panel = new Panel
var panelScreen = panel.screen

// Round up to next highest even number since the Panel size widget only displays even numbers
panel.height = 2 * Math.ceil(gridUnit * 2.5 / 2)
panel.floating = true

// Restrict horizontal panel to a maximum size of a 21:9 monitor
const maximumAspectRatio = 21 / 9;
if (panel.formFactor === "horizontal") {
    const geo = screenGeometry(panelScreen);
    const maximumWidth = Math.ceil(geo.height * maximumAspectRatio);

    if (geo.width > maximumWidth) {
        panel.alignment = "center";
        panel.minimumLength = maximumWidth;
        panel.maximumLength = maximumWidth;
    }
}

var kickoff = panel.addWidget("org.kde.plasma.kickoff");
kickoff.currentConfigGroup = ["General"];
kickoff.writeConfig("icon", "org.cachyos.hello");

panel.addWidget("org.kde.plasma.pager");

var icontasks = panel.addWidget("org.kde.plasma.icontasks");
icontasks.currentConfigGroup = ["General"];
icontasks.writeConfig("launchers", [
    "applications:systemsettings.desktop",
    "preferred://filemanager",
    "preferred://browser"
]);

panel.addWidget("org.kde.plasma.marginsseparator");

/* Add the Input Method Panel widget for locales that typically rely on an IME backend */
var langIds = ["as", "bn", "bo", "brx", "doi", "gu", "hi", "ja", "kn", "ko",
               "kok", "ks", "lep", "mai", "ml", "mni", "mr", "ne", "or", "pa",
               "sa", "sat", "sd", "si", "ta", "te", "th", "ur", "vi",
               "zh_CN", "zh_TW"];

if (langIds.indexOf(languageId) !== -1) {
    panel.addWidget("org.kde.plasma.kimpanel");
}

panel.addWidget("org.kde.plasma.systemtray");
panel.addWidget("org.kde.plasma.digitalclock");
panel.addWidget("org.kde.plasma.showdesktop");

var desktopsArray = desktopsForActivity(currentActivity());
for (var j = 0; j < desktopsArray.length; j++) {
    var desktop = desktopsArray[j];
    desktop.wallpaperPlugin = "org.kde.image";
    desktop.currentConfigGroup = ["Wallpaper", "org.kde.image", "General"];
    desktop.writeConfig("Image", "file:///usr/share/wallpapers/cachyos-wallpapers/north.png");
}
