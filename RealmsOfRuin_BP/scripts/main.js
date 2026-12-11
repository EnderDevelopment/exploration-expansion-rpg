import { world, system, ItemStack } from "@minecraft/server";

// ============ RPG Boss Health Bar ============
const bossIds = new Set([
  "realms:ashen_colossus",
  "realms:frost_monarch",
  "realms:void_wraith"
]);

const activeBosses = new Map(); // playerId -> { name, maxHp }

function showBossBar(player) {
  const state = activeBosses.get(player.id);
  if (!state) return;
  const ratio = Math.max(0, Math.min(1, state.hp / state.maxHp));
  const blocks = 20;
  const filled = Math.round(ratio * blocks);
  const bar = "|".repeat(filled) + "." + ".".repeat(blocks - filled);
  player.onScreenDisplay.setActionBar(
    `§c[BOSS] ${state.name} §7[§4${"■".repeat(filled)}§0${"□".repeat(blocks - filled)}§7] ${Math.ceil(state.hp)}/${state.maxHp}`
  );
}

world.afterEvents.entityHurt.subscribe((event) => {
  const ent = event.hurtEntity;
  if (ent.typeId && bossIds.has(ent.typeId)) {
    for (const p of world.getAllPlayers()) {
      if (p.location && Math.abs(p.location.x - ent.location.x) < 40 &&
          Math.abs(p.location.z - ent.location.z) < 40) {
        activeBosses.set(p.id, {
          name: ent.typeId.replace("realms:", "").replace(/_/g, " "),
          maxHp: 300,
          hp: ent.getComponent("minecraft:health")?.currentValue ?? 300
        });
      }
    }
  }
});

world.afterEvents.entityDie.subscribe((event) => {
  if (event.deadEntity.typeId && bossIds.has(event.deadEntity.typeId)) {
    for (const p of world.getAllPlayers()) {
      if (activeBosses.has(p.id)) activeBosses.delete(p.id);
    }
  }
});

system.runInterval(() => {
  for (const p of world.getAllPlayers()) {
    if (activeBosses.has(p.id)) showBossBar(p);
  }
}, 10);

// ============ Quest System ============
const QUESTS = {
  "realms:main_1": {
    title: "Main Quest: Trial of the Ruins",
    objective: "Slay 1 Ruin Stalker",
    type: "kill",
    target: "realms:ruin_stalker",
    amount: 1,
    reward: "1x Ember Blade"
  },
  "realms:side_1": {
    title: "Side Quest: Cave Cleanup",
    objective: "Slay 3 Cave Lurkers",
    type: "kill",
    target: "realms:cave_lurker",
    amount: 3,
    reward: "8x Golden Ingots"
  },
  "realms:side_2": {
    title: "Side Quest: Sentinel Purge",
    objective: "Slay 2 Sunken Sentinels",
    type: "kill",
    target: "realms:sunken_sentinel",
    amount: 2,
    reward: "4x Diamond"
  }
};

const questsFile = {}; // playerId -> { questId, progress }

function grantReward(player, quest) {
  if (quest.reward === "1x Ember Blade") {
    const inv = player.getComponent("minecraft:inventory").container;
    const item = new ItemStack("minecraft:iron_sword", 1);
    inv.addItem(item);
  } else if (quest.reward === "8x Golden Ingots") {
    const inv = player.getComponent("minecraft:inventory").container;
    inv.addItem(new ItemStack("minecraft:gold_ingot", 8));
  } else {
    const inv = player.getComponent("minecraft:inventory").container;
    inv.addItem(new ItemStack("minecraft:diamond", 4));
  }
  player.sendMessage(`§aQuest complete: ${quest.title} §7- reward: ${quest.reward}`);
}

world.afterEvents.entityDie.subscribe((event) => {
  const killer = event.damageSource?.damagingEntity;
  if (!killer || killer.typeId !== "minecraft:player") return;
  const quest = questsFile[killer.id];
  if (!quest) return;
  const q = QUESTS[quest.questId];
  if (q && q.type === "kill" && event.deadEntity.typeId === q.target) {
    quest.progress++;
    killer.sendMessage(`§e${q.title} §7progress: ${quest.progress}/${q.amount}`);
    if (quest.progress >= q.amount) {
      system.run(() => grantReward(killer, q));
      delete questsFile[killer.id];
    }
  }
});

world.beforeEvents.playerInteractWithEntity.subscribe((event) => {
  const npc = event.target;
  if (!npc || npc.typeId !== "realms:quest_elder") return;
  const player = event.player;
  system.run(() => {
    if (questsFile[player.id]) {
      const q = QUESTS[questsFile[player.id].questId];
      player.sendMessage(`§e${q.title} §7- ${q.objective} (${questsFile[player.id].progress}/${q.amount})`);
      return;
    }
    const available = Object.keys(QUESTS);
    const questId = available[Math.floor(Math.random() * available.length)];
    const q = QUESTS[questId];
    questsFile[player.id] = { questId, progress: 0 };
    player.sendMessage(`§6New quest accepted: ${q.title}`);
    player.sendMessage(`§7Objective: ${q.objective}`);
    player.sendMessage(`§7Reward: ${q.reward}`);
  });
});

// ============ Quest Elder Spawner ============
system.runInterval(() => {
  for (const p of world.getAllPlayers()) {
    const dim = p.dimension;
    try {
      const ent = dim.spawnEntity("realms:quest_elder", {
        x: p.location.x + 6, y: p.location.y, z: p.location.z + 6
      });
    } catch (e) {}
  }
}, 12000);
