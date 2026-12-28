#!/usr/bin/env bash
#
# GITHUGS FOR RASPBERRY PI
# Made by githugs
#
# Colors the terminal that comes with Raspberry Pi OS. It's called LXTerminal
#
#   bash githugs.sh          dark
#   bash githugs.sh soft     easier on your eyes
#   bash githugs.sh light    soft pink
#   bash githugs.sh undo     puts your old colors back
#
# COLORS
# UNDO
# SAVE THE COLORS
# COLOR THIS WINDOW

set -eu

version="${1:-dark}"
settings="${XDG_CONFIG_HOME:-$HOME/.config}/lxterminal/lxterminal.conf"
backup="$settings.before-githugs"


# ==================== COLORS ====================

# Black, red, green, yellow, blue, magenta, cyan, white. Then the bright ones
case "$version" in
  dark)
    background="#0a0a0a" text="#ededed" cursor="#d8f54b"
    colors="#2b2634 #ff6178 #5fe0b0 #ffdf7e #6fb1ff #cd9afc #8af3f2 #ededed
      #8b8494 #ff9e4f #d8f54b #ffdf7e #6fb1ff #f988cd #8af3f2 #ededed" ;;
  soft)
    background="#131118" text="#dcd8e3" cursor="#cde46f"
    colors="#2c2736 #ee8f8f #8fcfb2 #e0cd98 #8fb8e8 #c8abe8 #78c0c9 #dcd8e3
      #8d859b #e5a87c #cde46f #e0cd98 #8fb8e8 #dfa3c6 #78c0c9 #dcd8e3" ;;
  light)
    background="#fff8fc" text="#2b2240" cursor="#6b2fc4"
    colors="#2b2240 #b81f2b #0b6b52 #7a5c00 #1259b8 #6b2fc4 #00687d #655879
      #7b6a92 #9a4300 #4a6300 #7a5c00 #1259b8 #a3189b #00687d #2b2240" ;;
  undo) ;;
  *)
    echo "Pick dark, soft, light, or undo"
    exit 1 ;;
esac


# ==================== UNDO ====================

if [ "$version" = "undo" ]; then
  if [ ! -f "$backup" ]; then
    echo "There's nothing to undo"
    exit 1
  fi
  mv "$backup" "$settings"
  echo "Your old colors are back. Close every terminal window and open a new one"
  exit 0
fi


# ==================== SAVE THE COLORS ====================

mkdir -p "$(dirname "$settings")"

# Start with the settings that came with your Pi if you never changed any
if [ ! -f "$settings" ]; then
  if [ -f /usr/share/lxterminal/lxterminal.conf ]; then
    cp /usr/share/lxterminal/lxterminal.conf "$settings"
  else
    echo "[general]" > "$settings"
  fi
fi

# Only the first run makes a copy so undo always goes back to yours
[ -f "$backup" ] || cp "$settings" "$backup"

# Changes a setting or adds it if it isn't there yet
change() {
  if grep -q "^$1=" "$settings"; then
    sed -i "s|^$1=.*|$1=$2|" "$settings"
  else
    sed -i "/^\[general\]/a $1=$2" "$settings"
  fi
}

change bgcolor "$background"
change fgcolor "$text"
change color_preset Custom
change boldbright true

i=0
for color in $colors; do
  change "palette_color_$i" "$color"
  i=$((i + 1))
done


# ==================== COLOR THIS WINDOW ====================

# New windows read the settings. This paints the one you're in right now
if [ -t 1 ]; then
  i=0
  for color in $colors; do
    printf '\033]4;%s;%s\007' "$i" "$color"
    i=$((i + 1))
  done
  printf '\033]10;%s\007\033]11;%s\007\033]12;%s\007' "$text" "$background" "$cursor"
fi

echo "GitHugs $version is on. Close every terminal window and open a new one to keep it"
