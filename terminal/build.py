"""
GITHUGS FOR TERMINAL
Made by githugs

Makes the three Mac Terminal files from palette.json and gives githugs.dev/theme a fresh copy of the Raspberry Pi one.
Run it with python3 build.py

COLORS
MAC TERMINAL
BUILD
"""

import json
import plistlib
import shutil
from pathlib import Path

HERE = Path(__file__).parent
ROOT = HERE.parent
palette = json.loads((ROOT / "palette.json").read_text())


# ==================== COLORS ====================

NAMES = ["Black", "Red", "Green", "Yellow", "Blue", "Magenta", "Cyan", "White"]


# Bold text uses the bright row so the prompt comes out neon
def colors(c, light):
    normal = [c["raised"], c["red"], c["mint"], c["yellow"], c["blue"], c["purple"], c["aqua"], c["text"]]
    bright = [c["comment"], c["orange"], c["lime"], c["yellow"], c["blue"], c["pink"], c["aqua"], c["text"]]

    # A pale page needs its black and white swapped around or you can't read them
    if light:
        normal[0], normal[7] = c["text"], c["dim"]

    return normal, bright


# ==================== MAC TERMINAL ====================

# Terminal wants every color packed up as a Mac color. The 7 means sRGB
def mac_color(hex_color):
    parts = [int(hex_color[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    numbers = " ".join(f"{part:.10g}" for part in parts)
    uid = plistlib.UID
    return plistlib.dumps({
        "$version": 100000,
        "$archiver": "NSKeyedArchiver",
        "$top": {"root": uid(1)},
        "$objects": [
            "$null",
            {
                "NSColorSpace": 1,
                "NSRGB": numbers.encode() + b"\0",
                "NSComponents": f"{numbers} 1".encode(),
                "NSCustomColorSpace": uid(2),
                "$class": uid(4),
            },
            {"NSID": 7, "$class": uid(3)},
            {"$classname": "NSColorSpace", "$classes": ["NSColorSpace", "NSObject"]},
            {"$classname": "NSColor", "$classes": ["NSColor", "NSObject"]},
        ],
    }, fmt=plistlib.FMT_BINARY)


def mac_theme(name, c, light):
    normal, bright = colors(c, light)
    theme = {
        "name": name,
        "type": "Window Settings",
        "ProfileCurrentVersion": 2.07,
        "UseBrightBold": True,
        "BackgroundColor": mac_color(c["background"]),
        "TextColor": mac_color(c["text"]),
        "TextBoldColor": mac_color(c["text"]),
        "CursorColor": mac_color(c["purple"] if light else c["neon"]),
        "SelectionColor": mac_color(c["raised"]),
    }
    for color_name, one, two in zip(NAMES, normal, bright):
        theme[f"ANSI{color_name}Color"] = mac_color(one)
        theme[f"ANSIBright{color_name}Color"] = mac_color(two)
    return theme


# ==================== BUILD ====================

for version in ("dark", "soft", "light"):
    name = f"GitHugs {version.title()}"
    file = HERE / f"{name}.terminal"
    file.write_bytes(plistlib.dumps(mac_theme(name, palette[version], version == "light")))
    print(f"Made {file.name}")

shutil.copyfile(ROOT / "raspberry-pi/githugs.sh", ROOT / "site/public/theme/pi.sh")
print("Copied the Raspberry Pi one to the site")
