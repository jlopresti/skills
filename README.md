# Plugins pour Codex et GitHub Copilot

Le plugin `capture` porte les huit scénarios de Capture 0.2.6 vers GitHub Copilot. Le plugin `refactoring-guru`, disponible dans Codex et Copilot, regroupe trois skills indépendants pour analyser et améliorer du code. Ses guides sont indépendants du site [Refactoring Guru](https://refactoring.guru/).

## Utiliser Capture dans GitHub Copilot

Depuis la racine de ce dépôt, installez le plugin complet dans Copilot CLI et ouvrez un nouveau chat.

```sh
copilot plugin marketplace add "$PWD"
copilot plugin install capture@jlopresti-skills
```

Pour essayer cette copie le temps d’un chat, lancez `copilot --plugin-dir ./plugins/capture`. Dans VS Code, ouvrez **Chat: Install Plugin from Source**, sélectionnez le dossier local `plugins/capture` et ouvrez un chat Copilot. [Installation dans Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/plugins-finding-installing) · [Installation dans VS Code](https://code.visualstudio.com/docs/agent-customization/agent-plugins#_install-a-plugin-from-source)

| Demande à Copilot | Skill |
| --- | --- |
| « Prépare un plan en trois étapes pour montrer le nouveau filtre. » | [plan-demo](plugins/capture/skills/plan-demo/SKILL.md) |
| « Montre le filtre avant et après, et masque l’adresse e-mail. » | [capture-screenshot](plugins/capture/skills/capture-screenshot/SKILL.md) |
| « Enregistre la sélection du filtre et montre le résultat. » | [capture-demo-video](plugins/capture/skills/capture-demo-video/SKILL.md) |
| « Monte cette vidéo avec une légende et un zoom sur le résultat. » | [create-demo-video](plugins/capture/skills/create-demo-video/SKILL.md) |
| « Ajoute la démo à cette PR GitHub » ou « Prépare le texte de la MR GitLab avec les deux vidéos ». | [share-demo-video](plugins/capture/skills/share-demo-video/SKILL.md) |
| « Je viens d’ouvrir cette PR. » Copilot examine le changement visible et applique votre préférence. | [offer-pr-demo](plugins/capture/skills/offer-pr-demo/SKILL.md) |
| « Pour mes prochaines PR, demande-moi avant d’enregistrer une vidéo. » | [check-auto-capture](plugins/capture/skills/check-auto-capture/SKILL.md) |
| « Prépare Cirro sur cette machine. » | [cirro-setup](plugins/capture/skills/cirro-setup/SKILL.md) |

Le portage conserve les préférences dans le profil Copilot. Par défaut, il propose la capture dans le chat. Le mode « toujours » prépare une vidéo locale pour les PR qui s’y prêtent. Vous choisissez ensuite si elle doit être publiée.

Python 3.10 ou ultérieur permet de gérer les préférences et de préparer Cirro. Le premier téléchargement de Cirro nécessite Internet. Une copie locale de la version prévue, y compris celle de Capture 0.2.6, convient aussi. Pour capturer une fenêtre, exécutez Copilot sur la machine qui affiche l’application et accordez l’autorisation d’enregistrer l’écran. Dans un conteneur ou une session distante, Copilot peut utiliser le navigateur accessible à cette session ou monter une vidéo existante.

## Skills Refactoring Guru

| Skill | Usage |
| --- | --- |
| [refactoring-guru-code-smells](plugins/refactoring-guru/skills/refactoring-guru-code-smells/SKILL.md) | Diagnostiquer les problèmes de structure avec des preuves dans le code et des contre-exemples. |
| [refactoring-guru-refactoring](plugins/refactoring-guru/skills/refactoring-guru-refactoring/SKILL.md) | Planifier ou appliquer une transformation en préservant le comportement observable. |
| [refactoring-guru-design-patterns](plugins/refactoring-guru/skills/refactoring-guru-design-patterns/SKILL.md) | Comparer les patterns adaptés à un problème et leur coût face à une solution plus simple. |

## Installer Refactoring Guru depuis le dépôt GitHub

Les commandes suivantes utilisent la branche par défaut du dépôt. Enregistrez le marketplace puis installez le plugin. Le contenu de cette branche doit inclure les catalogues et le plugin. Le dépôt est privé : votre compte ou votre client Git doit avoir accès à `jlopresti/skills`. Le marketplace du dépôt permet une distribution privée; il ne constitue pas une inscription dans un catalogue public de plugins.

Dans Codex CLI :

```sh
codex plugin marketplace add jlopresti/skills
codex plugin add refactoring-guru@jlopresti-skills
```

Dans GitHub Copilot CLI :

```sh
copilot plugin marketplace add jlopresti/skills
copilot plugin install refactoring-guru@jlopresti-skills
```

Pour utiliser la branche avant la fusion, clonez ce dépôt ou ouvrez son checkout local. Passez **le chemin absolu de sa racine**, qui contient `.agents/`, `.github/` et `plugins/`, à la commande du client :

```sh
codex plugin marketplace add /chemin/absolu/vers/skills
codex plugin add refactoring-guru@jlopresti-skills

copilot plugin marketplace add /chemin/absolu/vers/skills
copilot plugin install refactoring-guru@jlopresti-skills
```

Dans Visual Studio Code, la documentation d'Agent Plugins indique que `chat.plugins.marketplaces` accepte les dépôts GitHub et que le panneau **Agent Plugins** permet leur installation. Activez `chat.plugins.enabled` si nécessaire. Ajoutez `jlopresti/skills` à la liste existante de `chat.plugins.marketplaces` dans les paramètres, sans supprimer les autres entrées, puis installez `refactoring-guru` depuis **Agent Plugins**. Cette procédure suit la documentation de VS Code; l'interface n'a pas été testée pour ce dépôt. L'accès au dépôt privé reste nécessaire.

## Utiliser les skills Refactoring Guru

Formulez la demande dans votre langue habituelle. Par exemple :

```text
Audite ce module avec Refactoring Guru Code Smells et justifie chaque constat avec un emplacement précis. Garde le code inchangé.

Simplifie les conditions de cette fonction avec Refactoring Guru Refactoring en conservant les résultats, les erreurs et les effets de bord.

Compare State et Strategy pour ce workflow avec Refactoring Guru Design Patterns. Évalue aussi une table de transitions.
```

Dans Codex, le plugin expose par exemple `$refactoring-guru:refactoring-guru-code-smells`. Un skill installé seul conserve son nom court, tel que `$refactoring-guru-code-smells`. Pour les autres clients, sélectionnez le nom affiché dans leur liste de skills. Les instructions des skills sont en anglais et demandent une réponse dans la langue de l'utilisateur. Chaque dossier contient son `SKILL.md`, ses métadonnées et ses références; les liens internes restent dans ce dossier.

Si vous préférez installer un seul skill sans marketplace, copiez **son dossier complet** depuis `plugins/refactoring-guru/skills/` dans le répertoire de skills reconnu par votre agent, par exemple `.agents/skills/` pour un projet Codex ou `.github/skills/` pour un projet Copilot. Ne copiez pas seulement `SKILL.md`, car les références et les métadonnées font partie du skill.

## Mettre à jour

Après une modification du dépôt distant, actualisez le catalogue Codex ou le catalogue et le plugin Copilot :

```sh
codex plugin marketplace upgrade jlopresti-skills

copilot plugin marketplace update jlopresti-skills
copilot plugin update refactoring-guru
```

Dans Codex, installez ensuite la version souhaitée depuis le catalogue actualisé. Pour un marketplace local, les fichiers proviennent du checkout. Mettez ce checkout à jour, puis redémarrez le client ou ouvrez une nouvelle session. Vous pouvez vérifier les liens et les catalogues du paquet avec `python3 scripts/validate-marketplace.py`.

Les formats et commandes suivent la [documentation des plugins Codex](https://developers.openai.com/plugins/build/plugins), la [référence des plugins Copilot CLI](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-plugin-reference), le [guide des marketplaces Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/plugins-marketplace) et la [documentation des plugins dans VS Code](https://code.visualstudio.com/docs/agent-customization/agent-plugins). Les noms canoniques des concepts suivent les catalogues de [code smells](https://refactoring.guru/refactoring/smells), de [refactorings](https://refactoring.guru/refactoring/techniques) et de [design patterns](https://refactoring.guru/design-patterns/catalog), consultés le 19 octobre 2026.
