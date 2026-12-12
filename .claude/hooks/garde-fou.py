#!/usr/bin/env python3
"""Garde-fou PreToolUse : rend EXÉCUTOIRES les interdictions de Baounna.

La documentation de Claude Code est explicite : CLAUDE.md est du contexte, pas
une configuration contraignante. Un modèle peut l'ignorer. Ce script, lui, est
exécuté par le harnais avant chaque appel d'outil et peut refuser.

Il lit un JSON sur l'entrée standard et refuse en sortant avec le code 2, le
motif étant écrit sur la sortie d'erreur.
"""
import json
import re
import sys

# ── Règle 1 : ne jamais supprimer sans demande explicite ────────────────────
# « Sauvegarder X » n'autorise jamais une destruction.
DESTRUCTIF = [
    (r"\brm\s+(-[a-zA-Z]*\s+)*-[a-zA-Z]*[rf]", "suppression récursive ou forcée (rm)"),
    (r"\bgit\s+push\b.*--force(?!-with-lease)", "git push --force sans --force-with-lease"),
    (r"\bgit\s+reset\s+--hard\b", "git reset --hard : efface le travail non enregistré"),
    (r"\bgit\s+clean\s+(-[a-zA-Z]*\s+)*-[a-zA-Z]*[fd]", "git clean : efface des fichiers non suivis"),
    (r"\bgit\s+checkout\s+--\s", "git checkout -- : écrase des modifications locales"),
    (r"\b(shred|truncate)\b", "destruction de contenu de fichier"),
    (r">\s*/dev/sd", "écriture sur un périphérique bloc"),
    (r"\bmkfs\b|\bdd\s+if=", "formatage ou écriture disque brute"),
]

# L'utilisateur autorise explicitement en écrivant l'un de ces mots dans sa demande.
# Le harnais ne transmet pas sa phrase au hook : l'autorisation passe donc par un
# marqueur déposé dans la commande elle-même, visible et traçable.
MARQUEUR = "#AUTORISE-SUPPRESSION"

# ── Règle 2 : aucune forme d'étoile dans une création ───────────────────────
ETOILES = re.compile(r"fa-star|fa-certificate|★|✦|✧|⭐|☆|\bstarburst\b", re.IGNORECASE)
EXTENSIONS_SURVEILLEES = (".html", ".css", ".js", ".jsx", ".ts", ".tsx", ".svg", ".md")


def refuser(motif):
    print(motif, file=sys.stderr)
    sys.exit(2)


def main():
    brut = sys.stdin.read()
    if not brut.strip():
        sys.exit(0)                      # entrée vide : on ne bloque rien
    try:
        evenement = json.loads(brut)
    except json.JSONDecodeError:
        sys.exit(0)                      # entrée illisible : on laisse passer
    if not isinstance(evenement, dict):
        sys.exit(0)

    outil = evenement.get("tool_name") or ""
    entree = evenement.get("tool_input")
    if not isinstance(entree, dict):
        entree = {}

    if outil == "Bash":
        commande = entree.get("command") or ""
        if MARQUEUR in commande:
            sys.exit(0)
        for motif, libelle in DESTRUCTIF:
            if re.search(motif, commande):
                refuser(
                    f"GARDE-FOU — commande refusée : {libelle}.\n"
                    "Règle de Baounna : ne jamais supprimer ni écraser sans demande explicite.\n"
                    "Demande-lui l'autorisation. S'il l'accorde, ajoute le commentaire "
                    f"{MARQUEUR} à la fin de la commande pour la tracer."
                )

    if outil in ("Write", "Edit", "NotebookEdit"):
        chemin = (entree.get("file_path") or "").lower()
        contenu = " ".join(
            str(entree.get(cle) or "") for cle in ("content", "new_string", "new_source")
        )
        if chemin.endswith(EXTENSIONS_SURVEILLEES) and ETOILES.search(contenu):
            trouve = ETOILES.search(contenu).group(0)
            refuser(
                f"GARDE-FOU — écriture refusée : forme d'étoile « {trouve} » dans {chemin}.\n"
                "Règle de Baounna : aucune forme d'étoile dans une création.\n"
                "Remplace par une croix, une feuille ou un losange."
            )

    sys.exit(0)


if __name__ == "__main__":
    main()
