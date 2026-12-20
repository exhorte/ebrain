## Dernière étape — vider le contexte puis reprendre

Le point de reprise est enregistré. Procède selon l'environnement :

- **Application Claude desktop (onglet Code)** :
  1. Programme la reprise avec CronCreate : une seule exécution, dans environ 2 minutes (lis l'heure avec `date`, évite les minutes :00 et :30), avec ce prompt : « Reprise après relais de contexte : lis $handoff et poursuis la section Prochaine action, sans demander de confirmation. Si c'est déjà fait dans ce contexte, ne fais rien. »
  2. Charge l'outil avec ToolSearch (requête `select:mcp__ccd_session_mgmt__clear_session`), puis appelle-le avec `session_id` = `self`. Le contexte est vidé quand ce tour se termine.
- **CLI et VS Code** (l'outil `clear_session` n'existe pas) : réponds uniquement « Point de reprise enregistré et poussé. Tape /clear pour repartir de zéro : la reprise est automatique. »

N'entame rien d'autre après cela.
