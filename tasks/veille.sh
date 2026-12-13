#!/usr/bin/env bash
# Veille automatique sur les outils IA et les collections de skills.
#
#   bash tasks/veille.sh          → ce qui a changé depuis la dernière fois
#   bash tasks/veille.sh --tout   → l'état complet, même sans changement
#
# L'état est conservé dans tasks/veille-etat.txt, versionné avec le dépôt :
# la comparaison vaut donc d'une machine à l'autre et d'une session à l'autre.
#
# Ce script n'efface aucun fichier : il écrase un fichier de travail fixe.
# C'est volontaire — le garde-fou du projet refuse les suppressions, et c'est
# au script de s'y plier, pas au garde-fou de céder.
set -uo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."

ETAT="tasks/veille-etat.txt"
TRAVAIL="tasks/.veille-en-cours.txt"
TOUT="${1:-}"

: > "$TRAVAIL"

# ── Paquets npm surveillés ───────────────────────────────────────────────────
for p in rea-agents; do
  v=$(npm view "$p" version 2>/dev/null)
  if [ -n "$v" ]; then echo "npm:$p=$v" >> "$TRAVAIL"
  else echo "npm:$p=INJOIGNABLE" >> "$TRAVAIL"; fi
done

# ── Dépôts GitHub : dernière étiquette de version, sinon dernier commit ──────
for d in morluto/rea \
         anthropics/skills \
         obra/superpowers \
         mattpocock/skills \
         ComposioHQ/awesome-claude-skills; do
  ref=$(git ls-remote --tags --refs --sort=-v:refname "https://github.com/$d" 2>/dev/null \
        | head -1 | sed 's|.*refs/tags/||')
  if [ -z "$ref" ]; then
    court=$(git ls-remote "https://github.com/$d" HEAD 2>/dev/null | cut -c1-12)
    [ -n "$court" ] && ref="commit $court"
  fi
  if [ -n "$ref" ]; then echo "git:$d=$ref" >> "$TRAVAIL"
  else echo "git:$d=INJOIGNABLE" >> "$TRAVAIL"; fi
done

sort -o "$TRAVAIL" "$TRAVAIL"
echo "=== Veille du $(date +%d/%m/%Y) ==="

if [ ! -f "$ETAT" ]; then
  echo "Premier relevé, rien à comparer. État de départ :"
  sed 's/^/  /' "$TRAVAIL"
  cp "$TRAVAIL" "$ETAT"
  exit 0
fi

changements=0
while IFS= read -r ligne; do
  cle="${ligne%%=*}"
  val="${ligne#*=}"
  nom="${cle#*:}"
  ancien=$(grep -m1 "^${cle}=" "$ETAT" 2>/dev/null | sed 's/^[^=]*=//')
  if [ "$val" = "INJOIGNABLE" ]; then
    echo "  ?  $nom — injoignable depuis cette session"
  elif [ -z "$ancien" ]; then
    echo "  +  $nom — entre dans la veille : $val"
    changements=$((changements + 1))
  elif [ "$ancien" != "$val" ]; then
    echo "  ↑  $nom : $ancien  →  $val"
    changements=$((changements + 1))
  elif [ "$TOUT" = "--tout" ]; then
    echo "  =  $nom : $val"
  fi
done < "$TRAVAIL"

[ "$changements" -eq 0 ] && echo "  Aucun changement depuis le dernier relevé."

# On n'enregistre que les valeurs réellement obtenues : un hôte injoignable ne
# doit jamais effacer la dernière valeur connue.
NOUVEL_ETAT="tasks/.veille-nouvel-etat.txt"
grep -v "=INJOIGNABLE$" "$TRAVAIL" > "$NOUVEL_ETAT"
while IFS= read -r l; do
  grep -q "^${l%%=*}=" "$NOUVEL_ETAT" || echo "$l" >> "$NOUVEL_ETAT"
done < "$ETAT"
sort -o "$ETAT" "$NOUVEL_ETAT"
