# Realms of Ruin RPG — Minecraft Bedrock Add-on

Realms of Ruin RPG is a Minecraft Bedrock Edition add-on built as a behavior pack plus a resource pack that adds RPG-style combat and progression to any world: three summonable bosses (Ashen Colossus, Frost Monarch, Void Wraith), three hostile mobs (Ruin Stalker, Cave Lurker, Sunken Sentinel), a Quest Elder NPC who hands out main and side quests, an on-screen RPG boss health bar, and a kill-based quest system with automatic progress tracking and item rewards, all driven by the official Minecraft Script API.

## Install
1. Pack the `RealmsOfRuin_BP` and `RealmsOfRuin_RP` folders into a `.mcaddon` file (zip both packs together and rename the archive), then open the file with Minecraft Bedrock Edition to import both packs.
2. Alternatively, copy the folders manually into `development_behavior_packs` and `development_resource_packs` inside your `com.mojang` directory.
3. In your world settings, activate the behavior pack "Realms of Ruin RPG" and the resource pack "Realms of Ruin RPG Resources".

## Use
1. Enable cheats in the world so commands are available.
2. Summon a boss with `/summon realms:ashen_colossus`, `/summon realms:frost_monarch` or `/summon realms:void_wraith`. While nearby players fight a boss, an action bar health bar with the boss name and remaining HP is shown until the boss dies.
3. Spawn the hostile mobs with their spawn eggs (Ruin Stalker, Cave Lurker, Sunken Sentinel) or with `/summon realms:ruin_stalker`, `/summon realms:cave_lurker`, `/summon realms:sunken_sentinel`.
4. The Quest Elder spawns automatically near players every 10 minutes, or summon him with `/summon realms:quest_elder`.
5. Interact with the Quest Elder to accept a main or side quest; interact again while a quest is active to see your current progress.
6. Complete the kill objective (for example "slay 3 Cave Lurkers"); progress is announced in chat and the reward is added to your inventory automatically when the quest is finished.

## Notes
- Boss, mob and NPC textures, models and sounds are not included; add your own PNG textures and geometry to the resource pack to change their appearance.
- Bosses are summon-only and do not spawn naturally.
- Quest rewards are vanilla items: the "Ember Blade" reward is granted as an iron sword, plus gold ingots and diamonds for the side quests.
- Boss stats: Ashen Colossus 300 HP / 14 attack, Frost Monarch 280 HP / 12 attack, Void Wraith 260 HP / 10 attack.

---

More Minecraft Bedrock add-on projects by EnderDevelopment: https://github.com/EnderDevelopment

Project page: https://dash.enderdevelopment.com/community/dc5c120d-3efc-43e9-a766-27929b81a975?utm_source=github&utm_medium=readme&utm_campaign=auto_publish&utm_content=dc5c120d-3efc-43e9-a766-27929b81a975
