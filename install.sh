#!/bin/bash
# Installs Porchlight as a service on a Linux computer that uses systemd.
# Run it again with a newer copy to upgrade: the town and settings are kept.
set -euo pipefail

BIN=/usr/local/bin/porchlight
CONF=/etc/porchlight.conf
UNIT=/etc/systemd/system/porchlight.service
DATA=/var/lib/porchlight
CADDY=/etc/caddy/Caddyfile

say() { printf '\n%s\n' "$*"; }
die() { printf '\nStopped: %s\n' "$*" >&2; exit 1; }

usage() {
  cat <<'HELP'
sudo ./install.sh                                 on your own network, no https
sudo ./install.sh --domain town.example.org       on the internet, with https
sudo ./install.sh --uninstall                     remove the service, keep the town

  --name "Hollow Pines"    name of the town
  --port 8420              port the town itself listens on
  --no-caddy               you already have a web server that adds https
  --yes                    do not ask before making changes
HELP
}

DOMAIN='' NAME='' PORT='' USE_CADDY='' YES=0 REMOVE=0
if [ -f "$CONF" ]; then # settings from last time
  while IFS='=' read -r k v; do
    case $k in DOMAIN) DOMAIN=$v ;; NAME) NAME=$v ;; PORT) PORT=$v ;; USE_CADDY) USE_CADDY=$v ;; esac
  done < "$CONF"
fi
while [ $# -gt 0 ]; do
  case $1 in
    --domain|--name|--port)
      [ $# -ge 2 ] || die "$1 needs a value."
      case $1 in --domain) DOMAIN=$2 ;; --name) NAME=$2 ;; --port) PORT=$2 ;; esac
      shift 2 ;;
    --no-caddy) USE_CADDY=0; shift ;;
    --yes|-y) YES=1; shift ;;
    --uninstall) REMOVE=1; shift ;;
    -h|--help) usage; exit 0 ;;
    *) usage; die "I do not know $1." ;;
  esac
done
PORT=${PORT:-8420}
USE_CADDY=${USE_CADDY:-1}
[[ $PORT =~ ^[0-9]{2,5}$ ]] && [ "$PORT" -le 65535 ] || die "the port has to be a number."
[[ -z $DOMAIN || $DOMAIN =~ ^([A-Za-z0-9-]+\.)+[A-Za-z]{2,}$ ]] || die "--domain takes a plain name such as town.example.org."
[[ $NAME != *$'\n'* && $NAME != *'"'* && $NAME != *'\'* && $NAME != *'%'* && $NAME != *'$'* ]] || die 'the name cannot contain " \ % or $.'

[ "$(id -u)" = 0 ] || die "run this with sudo."
command -v systemctl >/dev/null || die "this computer does not use systemd. The README shows how to run Porchlight by hand."

ask() {
  [ "$YES" = 1 ] && return
  local a=''
  read -r -p "$1 [y/N] " a < /dev/tty || die "no answer. Use --yes to skip the question."
  [[ $a == [yY]* ]] || die "nothing was changed."
}

strip_block() { sed -i '/^# porchlight begin$/,/^# porchlight end$/d' "$CADDY"; }

if [ "$REMOVE" = 1 ]; then
  ask "Remove the Porchlight service? The town in $DATA is kept."
  systemctl disable --now porchlight 2>/dev/null || true
  rm -f "$UNIT" "$BIN" "$CONF"
  systemctl daemon-reload
  if [ -f "$CADDY" ] && grep -q '^# porchlight begin$' "$CADDY"; then
    strip_block
    systemctl reload caddy 2>/dev/null || true
  fi
  say "Removed. The town is still in $DATA. Delete that folder yourself if you are sure."
  exit 0
fi

SRC="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)/porchlight"
[ -f "$SRC" ] && [ -x "$SRC" ] || die "I cannot find the porchlight program next to this script."
VERSION=$("$SRC" -version 2>/dev/null) || die "the porchlight program does not run here. Is this the download for your kind of computer?"

HTTPS=0
if [ -n "$DOMAIN" ] && [ "$USE_CADDY" = 1 ]; then HTTPS=1; fi

# Look before touching anything.
if [ "$HTTPS" = 1 ] && command -v ss >/dev/null; then
  for p in 80 443; do
    if who=$(ss -Hltnp "sport = :$p" 2>/dev/null) && [ -n "$who" ] && [[ $who != *caddy* ]]; then
      die "something else is already using port $p. If that is your web server, run this again with --no-caddy and point it at 127.0.0.1:$PORT."
    fi
  done
fi

say "This will install $VERSION:"
echo "  - the program at $BIN"
echo "  - a service that starts with the computer and restarts if it crashes"
echo "  - the town in $DATA, run by its own user, porchlight"
[ "$HTTPS" = 1 ] && echo "  - Caddy, a web server that gets https certificates for $DOMAIN by itself"
ask "Go ahead?"

if [ "$HTTPS" = 1 ] && ! command -v caddy >/dev/null; then
  say "Installing Caddy..."
  if command -v apt-get >/dev/null; then apt-get update -qq && DEBIAN_FRONTEND=noninteractive apt-get install -y -qq caddy
  elif command -v dnf >/dev/null; then dnf install -y -q caddy
  elif command -v pacman >/dev/null; then pacman -S --noconfirm --needed caddy
  elif command -v zypper >/dev/null; then zypper --non-interactive install caddy
  else false; fi || die "Caddy could not be installed from your system's packages. See https://caddyserver.com/docs/install, then run this again."
fi

id porchlight >/dev/null 2>&1 || useradd --system --home-dir "$DATA" --shell /usr/sbin/nologin porchlight
install -m 755 "$SRC" "$BIN.new" && mv -f "$BIN.new" "$BIN" # safe while the old one is running
printf 'DOMAIN=%s\nNAME=%s\nPORT=%s\nUSE_CADDY=%s\n' "$DOMAIN" "$NAME" "$PORT" "$USE_CADDY" > "$CONF"

ARGS="-data $DATA"
if [ -n "$DOMAIN" ]; then ARGS+=" -addr 127.0.0.1:$PORT -proxy -domain $DOMAIN"; else ARGS+=" -addr :$PORT"; fi
# The name is only passed the first time; after that the host sets it inside.
if [ -n "$NAME" ] && [ ! -f "$DATA/town.json" ]; then ARGS+=" -name \"$NAME\""; fi

cat > "$UNIT" <<UNITFILE
[Unit]
Description=Porchlight town
After=network-online.target
Wants=network-online.target
StartLimitIntervalSec=0

[Service]
ExecStart=$BIN $ARGS
User=porchlight
Group=porchlight
StateDirectory=porchlight
StateDirectoryMode=0700
Restart=always
RestartSec=2
TimeoutStopSec=30
LimitNOFILE=65536
NoNewPrivileges=yes
ProtectSystem=strict
ProtectHome=yes
PrivateTmp=yes
PrivateDevices=yes
ProtectKernelTunables=yes
ProtectKernelModules=yes
ProtectControlGroups=yes
RestrictAddressFamilies=AF_INET AF_INET6 AF_UNIX AF_NETLINK
RestrictSUIDSGID=yes
LockPersonality=yes
CapabilityBoundingSet=

[Install]
WantedBy=multi-user.target
UNITFILE

systemctl daemon-reload
systemctl enable porchlight >/dev/null 2>&1
systemctl restart porchlight

up=0
for _ in $(seq 20); do
  if (exec 3<>"/dev/tcp/127.0.0.1/$PORT") 2>/dev/null; then up=1; break; fi
  sleep .5
done
[ "$up" = 1 ] || die "the town did not start. Its own words:
$(journalctl -u porchlight -n 15 --no-pager 2>/dev/null)"

if [ "$HTTPS" = 1 ]; then
  mkdir -p /etc/caddy
  touch "$CADDY"
  cp -p "$CADDY" "$CADDY.before-porchlight"
  strip_block
  # The page Caddy ships with holds port 80 for a welcome message. Replace only that.
  if grep -q '/usr/share/caddy' "$CADDY" && [ "$(grep -cvE '^[[:space:]]*(#|$)' "$CADDY")" -le 4 ]; then : > "$CADDY"; fi
  [ -s "$CADDY" ] && [ -n "$(tail -c 1 "$CADDY")" ] && echo >> "$CADDY" # keep to its own lines
  printf '# porchlight begin\n%s {\n\treverse_proxy 127.0.0.1:%s\n}\n# porchlight end\n' "$DOMAIN" "$PORT" >> "$CADDY"
  if ! caddy validate --config "$CADDY" --adapter caddyfile >/dev/null 2>&1; then
    cp -p "$CADDY.before-porchlight" "$CADDY"
    die "Caddy did not accept the new settings, so I put its old ones back. The town itself is running on port $PORT."
  fi
  systemctl enable caddy >/dev/null 2>&1 || true
  systemctl reload-or-restart caddy
fi

CODE=$(journalctl -u porchlight -n 40 --no-pager -o cat 2>/dev/null | sed -n 's/.*enter this code: *//p' | tail -n 1)
say "The town is open."
if [ "$HTTPS" = 1 ]; then
  echo "  Address:    https://$DOMAIN"
  echo
  echo "  If it does not load: $DOMAIN has to point at this computer, and ports 80 and 443"
  echo "  have to reach it. At home, that means forwarding both in your router."
  if command -v ufw >/dev/null && [[ $(ufw status 2>/dev/null) == 'Status: active'* ]]; then echo "  Your firewall is on. To let visitors in:  sudo ufw allow 80,443/tcp"; fi
  if command -v firewall-cmd >/dev/null && firewall-cmd --state >/dev/null 2>&1; then echo "  Your firewall is on. To let visitors in:  sudo firewall-cmd --permanent --add-service={http,https} && sudo firewall-cmd --reload"; fi
elif [ -n "$DOMAIN" ]; then
  echo "  Point your web server for $DOMAIN at http://127.0.0.1:$PORT, WebSockets included."
else
  echo "  On this computer:   http://localhost:$PORT"
  echo "  On your network:    http://$(hostname -I 2>/dev/null | cut -d' ' -f1):$PORT"
  echo "  Voice, VR and notifications need https: run this again with --domain."
fi
[ -n "$CODE" ] && echo && echo "  Host code:  $CODE   (go in, open You, scroll to the end)"
echo
echo "  See how it is doing:   systemctl status porchlight"
echo "  Read its log:          journalctl -u porchlight -f"
echo "  Backups:               $DATA/backups"
