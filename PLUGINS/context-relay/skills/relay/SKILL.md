---
name: relay
description: Lance tout de suite un relais de contexte (mise à jour de la mémoire et du suivi, commit et push, vidage du contexte, reprise) ou affiche l'état du compteur par rapport au seuil. À utiliser quand l'utilisateur demande de sauvegarder et vider le contexte, de passer le relais, ou de voir où en est le contexte.
disable-model-invocation: true
argument-hint: "[status]"
---

# Relais de contexte manuel

Le plugin context-relay déclenche normalement le relais tout seul quand le contexte atteint le seuil. Ce skill sert à le lancer à la main, ou à lire l'état du compteur.

Argument reçu : `$ARGUMENTS`

## Si l'argument est `status`

Exécute cette commande et résume le résultat en une ou deux phrases (contexte actuel, seuil, phase) :

```
python "${CLAUDE_PLUGIN_ROOT}/scripts/relay.py" status --session ${CLAUDE_SESSION_ID} --project "${CLAUDE_PROJECT_DIR}"
```

## Sinon

Exécute cette commande :

```
python "${CLAUDE_PLUGIN_ROOT}/scripts/relay.py" begin --session ${CLAUDE_SESSION_ID} --project "${CLAUDE_PROJECT_DIR}"
```

Elle imprime le protocole de relais (mémoire et suivi, point de reprise, commit et push, vidage du contexte). Suis-le à la lettre, de l'étape 1 à la dernière étape, sans démarrer d'autre travail.
