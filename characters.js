// 技能代碼系統 - 每個技能都有唯一標識符
const SKILL_CODES = {
  RELIC_HOOK:'RLC_001',
  RELIC_FLURRY:'RLC_002',
  HOUR_PRISON:'HRS_001',
  HOUR_REWIND:'HRS_002',
  HIVE_NEEDLE:'HVE_001',
  HIVE_HATCH:'HVE_002',
  SOUL_LAMP:'MSK_001', TAKE_FACE:'MSK_002',
  CHARM_KISS:'GEI_001', FAREWELL_FAN:'GEI_002',
  CHAOS_RETURN:'CHS_001', CHAOS_TRINITY:'CHS_002',
  FROST_SEAL:'ICE_001', GLACIAL_CLOCK:'ICE_002',
  SOUL_HOOK:'YOM_001', HELL_GATE:'YOM_002',
  WOLF_POUNCE:'WLF_001', MOON_PACK:'WLF_002',
  DRAGON_FIST: 'MNK_001', VACUUM_WAVE: 'MNK_002',
  ACID_SPIT: 'VSC_001',
  ANCIENT_PREDATOR: 'VSC_002',
  // 風影忍者技能代碼
  WIND_DASH: 'WND_001',      // 疾風閃 💨
  WIND_SLASH: 'WND_002',     // 旋風斬 🌀
  
  // 火焰忍者技能代碼
  FIRE_RUSH: 'FIR_001',      // 爆炎衝刺 🔥
  FIRE_BALL: 'FIR_002',      // 火球術 💥

  // 鍛炎忍者技能代碼
  FORGE_FIRE_SPIN: 'FRG_001', // 烈火旋斬 🔥
  FLAME_GOD_BLADE: 'FRG_002', // 奧義・炎神巨刃 🗡️
  
  // 水影忍者技能代碼
  WATER_SHIELD: 'WAT_001',   // 水幕盾 🛡️
  WATER_DRAGON: 'WAT_002',   // 水龍彈 🐉
  
  // 雷擊忍者技能代碼
  THUNDER_STEP: 'THU_001',   // 閃電步 ⚡
  THUNDER_PUNCH: 'THU_002',  // 雷電拳 👊
  
  // 岩甲忍者技能代碼
  ROCK_GUARD: 'ROC_001',     // 岩壁護體 🗿
  EARTH_QUAKE: 'ROC_002',    // 地裂震 💥
  
  // 暗影忍者技能代碼
  SHADOW_STRIKE: 'SHA_001',  // 黑刃突襲 🗡️
  SHADOW_CLONE: 'SHA_002',   // 影分身 👥
  
  // 靈忍者技能代碼
  SPIRIT_BOMB: 'SPI_001',    // 靈爆符 💣
  SPIRIT_JUDGMENT: 'SPI_002', // 靈天審判 ✨

  // 毒沼忍者技能代碼
  VENOM_DART: 'PSN_001',     // 毒鏢 💉
  THORN_TRAP: 'PSN_002',     // 荊棘陷阱 🌿

  // 體術忍者技能代碼
  SAVAGE_SUPLEX: 'TAI_001',  // 野蠻指令投 💪
  ROYAL_EXECUTION: 'TAI_002', // 名門連環殺 💀

  // 精靈遊俠技能代碼
  ELF_TALISMAN: 'ELF_001',   // 精靈守護符 🔮
  STEALTH_DASH: 'ELF_002',   // 脫隱術 👻

  // 血契忍者技能代碼
  BLOOD_SHACKLES: 'BLD_001', // 鮮血枷鎖 🩸
  BLOOD_DEVOUR: 'BLD_002',   // 血咒吞噬 💀

  // 浪人劍客技能代碼
  FLASH_CUT: 'RNN_001',      // 瞬影斬 ⚔️
  IAI_FLASH: 'RNN_002',      // 居合·一閃 🌀

  // 御獸忍者技能代碼
  ABYSS_TENTACLE: 'BST_001', // 深淵觸手 🐙
  BEAST_LIBERATION: 'BST_002', // 巨獸解放 🪨
  BOULDER_TOSS: 'BST_003',   // 巨岩投擲 🪨
  BEAST_REVERT: 'BST_004',    // 解除御獸 🔄

  // 蠍子技能代碼
  REBEL_MINION: 'SCP_001',    // 叛軍 🦂
  CHAIN_OF_PAIN: 'SCP_002',   // 痛苦枷鎖 ⛓️

  // 裁決者技能代碼
  OBJECTION_PARRY: 'ADJ_001', // 異議駁回 🛡️
  FINAL_VERDICT: 'ADJ_002',   // 最終判決 ⚖️

  // 叛風之刃技能代碼
  EXILE_GALE_DASH: 'EXL_001',   // 絕風・裂空突 🌬️
  STORM_EXECUTION: 'EXL_002',   // 秘奧義・狂風百裂 💀

  // 千機傀儡師技能代碼
  PUPPET_DEPLOY: 'PUP_001',     // 傀儡・召喚/收回 🎭
  PHANTOM_SWAP: 'PUP_002',      // 秘奧義・幻影交錯 💨

  // 蒼雷之徒技能代碼
  DIVINE_SMITE: 'AZR_001',      // 雷遁・天罰 ⚡
  GRAND_THUNDER_SLASH: 'AZR_002', // 秘奧義・萬雷蒼穹斬 🌩️

  // 雅音忍・弦鳴技能代碼
  STACCATO_STRIKE: 'SHM_001',   // 撥弦・破音 🎼
  DEADLY_CANON: 'SHM_002',      // 秘曲・輪唱殺陣 🎵
  STEPHEN_STEAK: 'STP_001',
  STEPHEN_GRILL: 'STP_002',
  STEPHEN_SMOKE: 'STP_003',
  STEPHEN_BREATH: 'STP_004',
  YANGHONG_COFFEE: 'YH_001',
  YANGHONG_TONGUE: 'YH_002',
  GLADIATOR_WILL: 'GLD_001',
  GLADIATOR_CAESAR: 'GLD_002',
  FAN_XIANGYU_NORMAL: 'FXY_001',
  FAN_XIANGYU_ULTIMATE: 'FXY_002'
};

const STEPHEN_STEAK_SKILLS = {
  normal: { code: SKILL_CODES.STEPHEN_STEAK, name: '大口牛排', type: '回復／蓄力投擲', cooldown: 7000, heal: 7, eatDuration: 1000, chargeThreshold: 300, maxCharge: 4000, minDamage: 7, maxDamage: 15, minSlow: 0.5, maxSlow: 0.99, slowDuration: 2000, stunChargeThreshold: 3000, stunDuration: 2000, range: 250 },
  ultimate: { code: SKILL_CODES.STEPHEN_GRILL, name: '炙烤鐵板', type: '跟隨／範圍', cooldown: 14000, radius: 140, damagePerTick: 5, tickRate: 1000, slowMultiplier: 0.7, duration: 5000 }
};
const STEPHEN_SMOKE_SKILLS = {
  normal: { code: SKILL_CODES.STEPHEN_SMOKE, name: '化煙', type: '無敵／持續傷害', cooldown: 8000, duration: 4000, invisibleDuration: 2000, damagePerTick: 3, tickRate: 1000, radius: 55 },
  ultimate: { code: SKILL_CODES.STEPHEN_BREATH, name: '迎面煙幕', type: '定向／引導', cooldown: 14000, duration: 3000, range: 300, width: 120, damagePerTick: 2, frontDamagePerTick: 3, tickRate: 200, slowMultiplier: 0.4, slowDuration: 3000, interruptMinCooldown: 7000 }
};

const characters = {
  fujin: {
    id: 'fujin',
    name: '風影忍者',
    organization: '風忍流',
    maxHp: 100,
    hp: 100,
    attackDamage: 6,
    attackSpeed: 800,
    moveSpeed: 280,
    position: { x: 100, y: 300 },
    facing: 1,
    skills: {
      normal: {
        code: SKILL_CODES.WIND_DASH,
        name: '疾風閃',
        type: '閃避+位移',
        cooldown: 3000,
        damage: 3,
        invulnerable: 600,
        distance: 120
      },
      ultimate: {
        code: SKILL_CODES.WIND_SLASH,
        name: '旋風斬',
        type: '範圍近戰',
        cooldown: 12000,
        damage: 15,        // ✅ 確認傷害值
        range: 150,        // 🌪️ 增強：60px → 150px (2.5倍範圍)
        knockback: 300,    // 🔧 新增：明確擊飛距離
        recastWindow: 3000,
        recastMaxDistance: 1000,
        recastMinDamage: 4,
        recastMaxDamage: 10,
        recastPullDuration: 300
      }
    }
  },
  
  katon: {
    id: 'katon',
    name: '火焰忍者',
    organization: '火忍宗',
    maxHp: 95,
    hp: 95,
    attackDamage: 7,
    attackSpeed: 700,
    moveSpeed: 260,
    position: { x: 600, y: 300 },
    facing: -1,
    // 🔥 新增：火焰忍者被動技能
    passive: {
      name: '烈焰印記',
      description: '爆炎衝刺命中目標時，在目標身上留下烈焰印記6秒。帶有印記的目標被任何攻擊命中時，會開始燃燒，每秒扣1血，持續3秒。',
      markDuration: 6000,    // 印記持續6秒
      burnDuration: 3000,    // 燃燒持續3秒
      burnDamage: 1,         // 每秒1點燃燒傷害
      burnInterval: 1000     // 每1秒觸發一次燃燒
    },
    skills: {
      normal: {
        code: SKILL_CODES.FIRE_RUSH,
        name: '爆炎衝刺',
        type: '位移+傷害',
        cooldown: 10000, // 修正：調整為未命中CD 10秒
        damage: 10,
        distance: 250, // 增加衝刺距離
        stun: 300,
        // 🔥 新增：爆炎衝刺會施加烈焰印記
        applyMark: true
      },
      ultimate: {
        code: SKILL_CODES.FIRE_BALL,
        name: '火球術',
        type: '遠程爆破',
        cooldown: 13000,
        damage: 18,
        knockback: 50,
        speed: 500,
        explosionRange: 40, // 新增：爆炸範圍
        explosionDamage: 5   // 新增：爆炸額外傷害
      }
    }
  },

  forgefire: {
    id: 'forgefire',
    name: '鍛炎忍者',
    organization: '火忍宗',
    maxHp: 105,
    hp: 105,
    attackDamage: 7,
    attackSpeed: 800,
    attackRange: 60,
    moveSpeed: 260,
    position: { x: 100, y: 300 },
    facing: 1,
    passive: {
      name: '火焰刀・三式',
      description: '火焰刀普攻每第三擊會釋出火焰劍氣：傷害提升至9，並多延伸80px。',
      attacksNeeded: 3,
      thirdStrikeDamage: 9,
      thirdStrikeRangeBonus: 80
    },
    skills: {
      normal: {
        code: SKILL_CODES.FORGE_FIRE_SPIN,
        name: '烈火旋斬',
        type: '範圍/擊退',
        cooldown: 7000,
        range: 130,
        damage: 11,
        knockback: 80,
        distance: 60
      },
      ultimate: {
        code: SKILL_CODES.FLAME_GOD_BLADE,
        name: '奧義・炎神巨刃',
        type: '蓄力/貫穿',
        cooldown: 18000,
        range: 400,
        damage: 22,
        knockback: 300,
        chargeTime: 700,
        trailDuration: 3000,
        trailDamage: 2,
        trailTickRate: 1000
      }
    }
  },

  suijin: {
    id: 'suijin',
    name: '水影忍者',
    organization: '水忍門',
    maxHp: 105,
    hp: 105,
    attackDamage: 5,
    attackSpeed: 900,
    moveSpeed: 250, // 240 → 250 (小幅提升)
    position: { x: 100, y: 300 },
    facing: 1,
    skills: {
      normal: {
        code: SKILL_CODES.WATER_SHIELD,
        name: '水幕盾',
        type: '防禦+吸收回復',
        cooldown: 8000,
        duration: 3000,
        damageReduction: 0.5, // 減傷50%
        speedBoost: 25, // 護盾期間移速加成
        healPercent: 0.6 // 結束後回復已承受傷害的60%
      },
      ultimate: {
        code: SKILL_CODES.WATER_DRAGON,
        name: '水龍彈',
        type: '遠程控制',
        cooldown: 12000,
        damage: 16, // 14 → 16 (提升傷害)
        slow: 0.3,
        slowDuration: 2000,
        speed: 500,
        knockback: 50, // 新增：擊退效果
        freezeDuration: 1000, // 新增：1秒冰凍效果
      }
    }
  },
  
  raijin: {
    id: 'raijin',
    name: '雷擊忍者',
    organization: '雷忍堂',
    maxHp: 100,
    hp: 100,
    attackDamage: 6,
    attackSpeed: 750,
    moveSpeed: 300, // 雷忍者最快
    position: { x: 600, y: 300 },
    facing: -1,
    skills: {
      normal: {
        code: SKILL_CODES.THUNDER_STEP,
        name: '閃電步',
        type: '位移',
        cooldown: 6000,
        invulnerable: 300
      },
      ultimate: {
        code: SKILL_CODES.THUNDER_PUNCH,
        name: '雷電拳',
        type: '連擊近戰',
        cooldown: 8000,
        range: 220,
        damage: 9,
        hits: 2,
        stun: 1000, // 🆕 0.2秒 → 1秒暈眩
        slowPercent: 0.3, // 🆕 暈眩後緩速30%
        slowDuration: 1000 // 🆕 緩速持續1秒
      }
    }
  },
  
  doton: {
    id: 'doton',
    name: '岩甲忍者',
    organization: '土忍派',
    maxHp: 120,
    hp: 120,
    attackDamage: 5,
    attackSpeed: 950,
    moveSpeed: 240,
    position: { x: 100, y: 300 },
    facing: 1,
    // 🗿 新增：岩甲忍者被動技能
    passive: {
      name: '岩甲護體',
      description: '堅硬的岩石護甲，減少所有來源的傷害1點（最低減至1點），普通攻擊附帶0.3秒眩暈效果，第三下普攻附帶1秒眩暈。',
      damageReduction: 1,     // 減少1點傷害
      attackStun: 300,        // 普攻眩暈0.3秒
      attackStun3rd: 1000     // 第三下普攻眩暈1秒
    },
    skills: {
      normal: {
        code: SKILL_CODES.ROCK_GUARD,
        name: '岩壁護體',
        type: '格擋',
        cooldown: 9000,
        duration: 2000,
        blockNext: true,
        counterDamage: 5,
        healOnBlock: 4 // 格擋成功回復4HP
      },
      ultimate: {
        name: '地裂震',
        code: SKILL_CODES.EARTH_QUAKE,
        type: '範圍控制',
        description: '震撼大地，內圈造成傷害，外圈造成沉默',
        cooldown: 15000,
        innerRange: 150,
        outerRange: 250,
        innerDamage: 15,
        innerStun: 1500,
        outerStun: 1000,
        silenceDuration: 2000,
        knockback: 50,
        castTime: 0
      }
    }
  },
  
  kage: {
    id: 'kage',
    name: '暗影忍者',
    organization: '影忍盟',
    maxHp: 90,
    hp: 90,
    attackDamage: 7,
    attackSpeed: 700,
    moveSpeed: 290, // 暗影忍者很快
    position: { x: 600, y: 300 },
    facing: -1,
    skills: {
      normal: {
        code: SKILL_CODES.SHADOW_STRIKE,
        name: '黑刃突襲',
        type: '影子+位移+回傳',
        cooldown: 10000,
        damage: 12,
        critChance: 0.3,
        critDamage: 6,
        dashDistance: 300,     // 第一段瞬移距離
        shadowDuration: 3000,  // 影子存活3秒
        shadowDmgRatio: 2 / 3  // 影子傷害為玩家的2/3
      },
      ultimate: {
        code: SKILL_CODES.SHADOW_CLONE,
        name: '影分身',
        type: '召喚分身',
        cooldown: 12000,
        cloneCount: 5, // 🆕 召喚5個分身
        duration: 3000,
        spawnDelay: 100,
        cloneDamage: 3
      }
    }
  },
  
  rei: {
    id: 'rei',
    name: '靈忍者',
    organization: '靈忍社',
    maxHp: 100,
    hp: 100,
    attackDamage: 5,
    attackSpeed: 850,
    moveSpeed: 260,
    position: { x: 100, y: 300 },
    facing: 1,
    skills: {
      normal: {
        code: SKILL_CODES.SPIRIT_BOMB,
        name: '靈爆符',
        type: '遠程爆破',
        cooldown: 8000,
        damage: 15, // 13 → 15 (提升傷害)
        knockback: 40,
        speed: 500,
        heal: 4 // 3 → 4 (提升自癒效果)
      },
      ultimate: {
        code: SKILL_CODES.SPIRIT_JUDGMENT,
        name: '靈天審判',
        type: '範圍審判',
        cooldown: 16000,
        castTime: 2000,        // 指示器持續時間（最大蓄力）
        minChargeTime: 800,   // 最短蓄力0.8秒才能發動
        maxChargeTime: 2000,   // 最長蓄力2.0秒自動發動
        baseDamage: 7,         // 最低蓄力傷害
        tickInterval: 200,     // 每0.2秒+1傷害
        range: 360,
        baseHeal: 10,
        healPercent: 0.45
      }
    }
  },

  dokusei: {
    id: 'dokusei',
    name: '毒沼忍者',
    organization: '陰溝科學家',
    maxHp: 100,
    hp: 100,
    attackDamage: 6,
    attackSpeed: 800,
    moveSpeed: 280,
    position: { x: 600, y: 300 },
    facing: -1,
    passive: {
      name: '無限痛苦',
      description: '技能傷害會施加毒素，每秒1點傷害持續5秒，最多疊加3層。第4層引爆遞送7點爆裂傷害，并獲得+30%移速3秒。',
      maxStacks: 3,
      detonateStack: 4,
      detonateDamage: 9,
      dotDamage: 1,
      dotDuration: 5000,
      dotInterval: 1000,
      speedBuff: 0.3,
      speedBuffDuration: 3000
    },
    skills: {
      normal: {
        code: SKILL_CODES.VENOM_DART,
        name: '毒鏢',
        type: '遠程攻擊',
        cooldown: 3000,
        damage: 4,
        speed: 500,
        trapCooldownReduction: 500
      },
      ultimate: {
        code: SKILL_CODES.THORN_TRAP,
        name: '荊棘陷阱',
        type: '陷阱/控制',
        cooldown: 17000,
        rootDuration: 2000,
        buffedDartDamage: 7
      }
    }
  },

  taijutsu: {
    id: 'taijutsu',
    name: '體術忍者',
    organization: '猛獸派',
    maxHp: 115,
    hp: 115,
    attackDamage: 9,
    attackSpeed: 1200,
    moveSpeed: 250,
    position: { x: 600, y: 300 },
    facing: -1,
    passive: {
      name: '不屈霸體',
      description: '使用技能後獲得1.5秒霸體狀態，減少20%傷害並免疫控制效果。',
      duration: 1500,
      damageReduction: 0.2
    },
    skills: {
      normal: {
        code: SKILL_CODES.SAVAGE_SUPLEX,
        name: '野蠻指令投',
        type: '突進/投擲',
        cooldown: 6000,
        dashDistance: 150,
        damage: 6,
        throwDistance: 100,
        wallSlamDamage: 5,
        wallSlamStun: 1000
      },
      ultimate: {
        code: SKILL_CODES.ROYAL_EXECUTION,
        name: '名門連環殺',
        type: '近戰處決',
        cooldown: 18000,
        range: 200,
        damage: 15,
        executeThreshold: 0.10
      }
    }
  },

  ranger: {
    id: 'ranger',
    name: '精靈遊俠',
    organization: '神木族',
    maxHp: 80,
    hp: 80,
    attackDamage: 3,
    attackSpeed: 400,
    moveSpeed: 280,
    isRanged: true,
    projectileSpeed: 500,
    ammoMax: 7,
    ammoReloadTime: 2000,
    ammoIdleRefill: 2100,
    ammoPerSkill: 3,
    position: { x: 100, y: 300 },
    facing: 1,
    passive: {
      name: '自然律動',
      description: '每第3次普攻獲得20%移速加成1.5秒。',
      attacksNeeded: 3,
      speedBonus: 0.2,
      speedDuration: 1500
    },
    skills: {
      normal: {
        code: SKILL_CODES.ELF_TALISMAN,
        name: '精靈守護符',
        type: '三色輪轉',
        cooldown: 11000,
        cycleInterval: 400,
        talismanColors: ['purple', 'red', 'blue'],
        red: {
          name: '恐懼火焰',
          zoneRadius: 30,
          zoneDuration: 5000,
          fearDistance: 100,
          damage: 7,
          damageDuration: 3000
        },
        purple: {
          name: '雷電守護',
          duration: 4000,
          reflectDamage: 3,
          reflectStun: 400,
          flatReduction: 2
        },
        blue: {
          name: '雪球附魔',
          duration: 4000,
          snowballCharges: 3,
          snowballDamage: 5
        }
      },
      ultimate: {
        code: SKILL_CODES.STEALTH_DASH,
        name: '脫隱術',
        type: '隱身突進',
        cooldown: 8000,
        dashDistance: 300,
        empoweredDamage: 8,
        slowPercent: 0.3,
        slowDuration: 2000,
        defenseLockDuration: 2000,
        buffDuration: 2000,
        boostedAttackSpeed: 250
      }
    }
  },
  warlock: {
    id: 'warlock',
    name: '血契忍者',
    organization: '咒術會',
    maxHp: 105,
    hp: 105,
    attackDamage: 3,
    attackSpeed: 900,
    moveSpeed: 240,
    isRanged: true,
    projectileSpeed: 800,
    position: { x: 100, y: 300 },
    facing: 1,
    passive: {
      name: '血之護盾',
      description: '普攻命中回復2 HP；溢出治療轉化為護盾，上限15。護盾存在時+5%移速。',
      shieldCap: 15,
      speedBonus: 0.05
    },
    skills: {
      normal: {
        code: SKILL_CODES.BLOOD_SHACKLES,
        name: '鮮血枷鎖',
        type: '投射&牽線',
        cooldown: 8000,
        hpCost: 10,
        burstDamage: 5,
        tetherDuration: 4000,
        drainPerSecond: 3,
        healPerSecond: 3,
        breakDistance: 250
      },
      ultimate: {
        code: SKILL_CODES.BLOOD_DEVOUR,
        name: '血咒吞噬',
        type: '強力吸取',
        cooldown: 24000,
        duration: 3000,
        damagePerTick: 15,
        healPerTick: 10,
        tickInterval: 1000,
        selfSlowPercent: 0.25
      }
    }
  },
  ronin: {
    id: 'ronin',
    name: '浪人劍客',
    organization: '劍心流',
    maxHp: 90,
    hp: 90,
    attackDamage: 6,
    attackSpeed: 700,
    moveSpeed: 320,
    isRanged: false,
    position: { x: 100, y: 300 },
    facing: 1,
    passive: {
      name: '拔刀術',
      description: '2秒未攻擊進入納刀狀態，下次普攻突進50px並額外造成3點傷害。',
      idleThreshold: 2000,
      dashDistance: 50,
      bonusDamage: 3
    },
    skills: {
      normal: {
        code: SKILL_CODES.FLASH_CUT,
        name: '瞬影斬',
        type: '貫穿突進',
        cooldown: 6000,
        damage: 10,
        dashDistance: 200,
        slowPercent: 0.5,
        slowDuration: 1000
      },
      ultimate: {
        code: SKILL_CODES.IAI_FLASH,
        name: '居合·一閃',
        type: '瞬殺居合',
        cooldown: 16000,
        channelTime: 500,
        damage: 20,
        invertDuration: 300,
        slashLineDuration: 600
      }
    }
  },
  beastmaster: {
    id: 'beastmaster',
    name: '御獸忍者',
    organization: '御獸流',
    maxHp: 100,
    hp: 100,
    attackDamage: 7,
    attackSpeed: 750,
    moveSpeed: 280,
    position: { x: 100, y: 300 },
    facing: 1,
    passive: {
      name: '御獸疊層',
      description: '初始0層。人型態技能命中可獲得疊層；巨獸型態每2秒消耗1層。',
      initialStacks: 0,
      maxStacks: 99
    },
    skills: {
      normal: {
        code: SKILL_CODES.ABYSS_TENTACLE,
        name: '深淵觸手',
        type: '抓取/控制',
        cooldown: 3000,
        range: 300,
        damage: 2,
        pullDuration: 400,
        pullStun: 300,
        stackGain: 3,
        tagText: '觸手抓取300px 拉回並暈眩0.3秒 命中獲3疊層 冷卻3秒'
      },
      ultimate: {
        code: SKILL_CODES.BEAST_LIBERATION,
        name: '巨獸解放',
        type: '變身/定身',
        cooldown: 1000,
        minStacksToCast: 7,
        stacksCost: 0,
        rootDuration: 2000,
        golemDamageReduction: 0.4,
        golemScale: 1.25,
        golemAttackDamage: 9,
        golemAttackSpeed: 1000,
        golemMoveSpeed: 180,
        golemRangeBonus: 50,
        golemSkillCooldown: 3000,
        golemSkillCost: 1,
        golemSkillDelay: 700,
        golemSkillAoE: 120,
        golemSkillDamage: 13,
        stackDrainInterval: 2000,
        tagText: '需7層變身巨獸 定身敵人2秒 巨獸型態每2秒消耗1層'
      }
    }
  },
  scorpion: {
    id: 'scorpion',
    name: '蠍子',
    organization: '鞭蠍門',
    maxHp: 85,
    hp: 85,
    attackDamage: 4,
    attackSpeed: 800,
    moveSpeed: 290,
    attackRange: 240,
    position: { x: 600, y: 300 },
    facing: -1,
    passive: {
      name: '毒蠍連鞭',
      description: '每第3次普攻命中會觸發強力一擊：擊退敵人100px、施加30%緩速2秒、並在敵人腳下生成毒棘荊地，每秒造成2點傷害持續4秒。',
      hitsRequired: 3,
      knockbackDistance: 100,
      slowMultiplier: 0.7,
      slowDuration: 2000,
      hazardWidth: 80,
      hazardDuration: 4000,
      hazardDamagePerTick: 2,
      hazardTickRate: 1000
    },
    skills: {
      normal: {
        code: SKILL_CODES.REBEL_MINION,
        name: '叛軍',
        type: '召喚僕從',
        cooldown: 10000,
        minionHp: 1,
        minionSpeed: 290,
        minionAttackSpeed: 700,
        minionDamage: 2,
        minionCount: 3,
        minionLifespan: 15000,
        minionMeleeRange: 75
      },
      ultimate: {
        code: SKILL_CODES.CHAIN_OF_PAIN,
        name: '痛苦枷鎖',
        type: '控制+傷害',
        cooldown: 20000,
        range: 200,
        damage: 4,
        rootDuration: 3000,
        healReductionPercent: 0.5,
        healReductionDuration: 5000
      }
    }
  },

  // ─────────────────────────────────────────────
  adjudicator: {
    id: 'adjudicator',
    name: '裁決者',
    organization: '制裁廳',
    maxHp: 110,
    hp: 110,
    attackDamage: 11,
    attackSpeed: 1100,
    attackRange: 120,
    moveSpeed: 220,
    position: { x: 100, y: 300 },
    facing: 1,
    passive: {
      name: '肅靜',
      description: '當敵人在300px範圍內朝裁決者移動時，敵人移速降低15%。',
      range: 300,
      slowMultiplier: 0.85
    },
    skills: {
      normal: {
        code: SKILL_CODES.OBJECTION_PARRY,
        name: '異議駁回',
        type: '招架/反擊',
        cooldown: 10000,
        parryDuration: 2000,
        counterDamage: 18,
        counterKnockback: 150,
        counterSilenceDuration: 3000
      },
      ultimate: {
        code: SKILL_CODES.FINAL_VERDICT,
        name: '最終判決',
        type: '領域/控制',
        cooldown: 22000,
        domainRadius: 250,
        domainDuration: 6000,
        domainEntryDamage: 5,
        pullSpeed: 10,
        domainNormalKnockup: 400
      }
    }
  },

  // ─────────────────────────────────────────────
  exileblade: {
    id: 'exileblade',
    name: '叛風之刃',
    organization: '風忍流（叛逃者）',
    maxHp: 80,
    hp: 80,
    attackDamage: 6,
    attackSpeed: 400,
    attackRange: 50,
    basicAttackRangeBonus: 25,
    moveSpeed: 340,
    position: { x: 100, y: 300 },
    facing: 1,
    // No passive - all power budget in Active and Ultimate
    skills: {
      normal: {
        code: SKILL_CODES.EXILE_GALE_DASH,
        name: '絕風・裂空突',
        type: '突進+暈眩',
        cooldown: 5000,
        damage: 5,
        dashDistance: 180,
        stunDuration: 500
      },
      ultimate: {
        code: SKILL_CODES.STORM_EXECUTION,
        name: '秘奧義・狂風百裂',
        type: '投射物+處決',
        cooldown: 15000,
        kunaiSpeed: 25,
        kunaiMaxRange: 400,
        kunaiDamage: 2,
        executionDuration: 2000,
        executionTicks: 5,
        tickDamage: 5,
        finalTickDamage: 10,
        finalKnockback: 150,
        teleportOffset: 20
      }
    }
  },

  // ─────────────────────────────────────────────
  puppeteer: {
    id: 'puppeteer',
    name: '千機傀儡師',
    organization: '傀儡座',
    maxHp: 75,
    hp: 75,
    attackDamage: 4,
    attackSpeed: 500,
    attackRange: 60,
    basicAttackRangeBonus: 25,
    moveSpeed: 260,
    position: { x: 100, y: 300 },
    facing: 1,
    passive: {
      name: '絲線操控',
      description: '傀儡存在時，本體與傀儡同時發動普攻；傀儡每次命中會儲存2/3傷害，收回時一口氣釋放。傀儡不存在時普攻距離+30px。',
      puppetAttackDamage: 3,
      soloRangeBonus: 30
    },
    skills: {
      normal: {
        code: SKILL_CODES.PUPPET_DEPLOY,
        name: '傀儡・召喚/收回',
        type: '切換/召喚',
        cooldown: 4000,
        puppetHp: 50,
        // 顯示速度 24（引擎內速度單位為 240）。傀儡只會朝敵人推進。
        puppetSpeed: 240,
        puppetSpawnDistance: 150,
        puppetAdvanceLimit: 150
      },
      ultimate: {
        code: SKILL_CODES.PHANTOM_SWAP,
        name: '秘奧義・幻影交錯',
        type: '瞬移/範圍',
        cooldown: 14000,
        swapSmokeDuration: 2000,
        smokeRadius: 200,
        smokeDamagePerTick: 2,
        smokeTickInterval: 500,
        smokeSlow: 0.4,
        needleBurstDamage: 8,
        needleBurstRadius: 120,
        needleCount: 12
      }
    }
  },

  azure_disciple: {
    id: 'azure_disciple',
    name: '蒼雷之徒',
    organization: '禁雷殿',
    maxHp: 85,
    hp: 85,
    attackDamage: 5,
    attackSpeed: 400,
    attackRange: 50,
    basicAttackRangeBonus: 25,
    moveSpeed: 340,
    position: { x: 100, y: 300 },
    facing: 1,
    passive: {
      name: '禁術・電壓釋放',
      description: '移動時緩慢累積電壓，普攻命中大幅充能。滿100電壓時下一次普攻自動鎖定200px內敵人，造成10傷害+0.8秒暈眩的雷擊。',
      voltagePerFrame: 0.15,
      voltagePerHit: 20,
      maxVoltage: 100,
      dischargeRange: 200,
      dischargeDamage: 10,
      dischargeStun: 800
    },
    skills: {
      normal: {
        code: SKILL_CODES.DIVINE_SMITE,
        name: '雷遁・天罰',
        type: '遠程/落雷',
        cooldown: 6000,
        warningDuration: 400,
        strikeDuration: 200,
        strikeWidth: 40,
        damage: 12
      },
      ultimate: {
        code: SKILL_CODES.GRAND_THUNDER_SLASH,
        name: '秘奧義・萬雷蒼穹斬',
        type: '全場/落雷',
        cooldown: 19000,
        duration: 3000,
        strikeCount: 5,
        strikeDamage: 10
      }
    }
  },

  shamisen: {
    id: 'shamisen',
    name: '雅音忍・弦鳴',
    organization: '音隱衆',
    maxHp: 80,
    hp: 80,
    attackDamage: 3,
    attackSpeed: 500,
    attackRange: 200,
    moveSpeed: 280,
    position: { x: 100, y: 300 },
    facing: 1,
    passive: {
      name: '完美絕對音律',
      description: '普攻節奏精準（450~600ms間隔）觸發完美音律，傷害翻倍為6、附帶10px擊退。每第4下普攻則固定造成5傷害，並使敵人緩速30%、持續1秒。',
      perfectWindow: [480, 520],
      perfectDamage: 6,
      perfectKnockback: 10,
      attacksNeeded: 4,
      fourthHitDamage: 5,
      fourthHitSlowMultiplier: 0.7,
      fourthHitSlowDuration: 1000
    },
    skills: {
      normal: {
        code: SKILL_CODES.STACCATO_STRIKE,
        name: '撥弦・破音',
        type: '瞬發/打斷',
        cooldown: 7000,
        damage: 10,
        range: 150,
        hitboxRadius: 40,
        stunDuration: 500
      },
      ultimate: {
        code: SKILL_CODES.DEADLY_CANON,
        name: '秘曲・輪唱殺陣',
        type: '引導/範圍',
        cooldown: 18000,
        channelingDuration: 3000,
        wave1: { maxRadius: 100, slowMultiplier: 0.7, damage: 5 },
        wave2: { maxRadius: 200, slowMultiplier: 0.4, damage: 10 },
        wave3: { maxRadius: 800, damage: 15, knockupVy: -15 }
      }
    }
  },

  venomscale: {
    id: 'venomscale', name: '毒鱗忍者', organization: '御獸',
    maxHp: 85, hp: 85, moveSpeed: 280, attackDamage: 7, attackSpeed: 650,
    position: {x:100,y:300}, facing: 1, isRanged: false,
    passive: {
      name: '冷血獵手', delay: 3000, period: 1000, reveal: 150, critical: 2,
      description: '3 秒未攻擊、施放技能或受傷即隱形，移動不影響。每秒顯形 0.15 秒，首爪暴擊 14 點。揮空解除隱形，變身期間暫停。'
    },
    skills: {
      normal: { code: SKILL_CODES.ACID_SPIT, name: '酸液噴吐', type: '投射／腐蝕',
        cooldown: 7000, range: 250, speed: 560, damage: 6, tick: 1000, dot: 1,
        vulnerable: 1.2, duration: 5000, radius: 60, poolDuration: 3000,
        description: '向前噴酸造成 6 點傷害，腐蝕 5 秒，每秒 1 點，其他傷害提高 20%。落地酸池持續 3 秒，與腐蝕不重複扣血。' },
      ultimate: { code: SKILL_CODES.ANCIENT_PREDATOR, name: '遠古掠食者', type: '變身／二段突襲',
        cooldown: 15000, duration: 6000, armor: 1500, attackDamage: 9, attackSpeed: 550,
        moveSpeed: 364, scale: 1.4, range: 300, travel: 210, damage: 8, pin: 1000,
        bites: 3, biteDamage: 3, biteInterval: 250,
        description: '化為巨蜥 6 秒，前 1.5 秒霸體。再按一次發動掠食突襲，向前撲擊 300px，撞擊 8 點，壓制 1 秒並撕咬 3 次，每次 3 點。撲空也消耗機會。' }
    }
  },

  relic: {
    "id": "relic",
    "name": "拾厄",
    "organization": "藏寶閣",
    "maxHp": 99,
    "hp": 99,
    "attackDamage": 6,
    "moveSpeed": 270,
    "attackSpeed": 720,
    "isRanged": false,
    "position": {
      "x": 100,
      "y": 300
    },
    "facing": 1,
    "passive": {
      "name": "藏珍",
      "description": "普攻命中可收取一枚魂錢，最多三枚。大招命中時消耗魂錢回復生命。"
    },
    "skills": {
      "normal": {
        "code": SKILL_CODES.RELIC_HOOK,
        "name": "索命銅鉤",
        "type": "六臂追擊",
        "cooldown": 8000,
        "range": 310,
        "damage": 8,
        "description": "向前擲鉤，造成 8 點傷害並將敵人拉近至 60px。霸體抵抗拉扯。"
      },
      "ultimate": {
        "code": SKILL_CODES.RELIC_FLURRY,
        "name": "六臂開庫",
        "type": "奪寶回血",
        "cooldown": 18000,
        "range": 125,
        "damage": 4,
        "description": "六臂依序揮出，每擊 4 點，最多 24 點。首次命中消耗所有魂錢，每枚回復 3 HP。離開拳距可躲開後續連擊。"
      }
    }
  },
  hour: {
    "id": "hour",
    "name": "晷岩",
    "organization": "流砂殿",
    "maxHp": 109,
    "hp": 109,
    "attackDamage": 7,
    "moveSpeed": 250,
    "attackSpeed": 800,
    "isRanged": false,
    "position": {
      "x": 100,
      "y": 300
    },
    "facing": 1,
    "passive": {
      "name": "留影",
      "description": "沙漏每 0.1 秒記錄位置與生命。腳邊的金色沙漏標記約 3 秒前的位置，供回溯使用。"
    },
    "skills": {
      "normal": {
        "code": SKILL_CODES.HOUR_PRISON,
        "name": "砂時牢",
        "type": "時間回溯",
        "cooldown": 9000,
        "range": 330,
        "damage": 10,
        "description": "鎖定前方 330px 內對手當下的位置，0.55 秒後砂柱升起，中心左右 64px 內造成 10 點傷害並暈眩 1.25 秒。"
      },
      "ultimate": {
        "code": SKILL_CODES.HOUR_REWIND,
        "name": "逆轉刻度",
        "type": "延遲禁錮",
        "cooldown": 21000,
        "range": 145,
        "damage": 12,
        "description": "在原地留下震波，對 145px 內的對手造成 12 點傷害。回到約 3 秒前的位置，最多回復這段時間損失的 18 HP。禁移時只回復生命並釋放震波。"
      }
    }
  },
  hive: {
    "id": "hive",
    "name": "紫繭",
    "organization": "蟲巢谷",
    "maxHp": 92,
    "hp": 92,
    "attackDamage": 6,
    "moveSpeed": 285,
    "attackSpeed": 680,
    "isRanged": false,
    "position": {
      "x": 100,
      "y": 300
    },
    "facing": 1,
    "passive": {
      "name": "寄生",
      "description": "普攻造成傷害時附著一枚蟲卵，最多三枚。再次寄生刷新 6 秒持續時間。"
    },
    "skills": {
      "normal": {
        "code": SKILL_CODES.HIVE_NEEDLE,
        "name": "翅針",
        "type": "寄生疊卵",
        "cooldown": 7000,
        "range": 380,
        "damage": 8,
        "description": "放出飛蟲直刺前方，造成 8 點傷害並附著兩枚蟲卵，持續 6 秒。"
      },
      "ultimate": {
        "code": SKILL_CODES.HIVE_HATCH,
        "name": "破繭夜宴",
        "type": "孵化追擊",
        "cooldown": 18000,
        "range": 360,
        "damage": 12,
        "description": "指揮蟲群襲擊 360px 內的對手，造成 12 點傷害。消耗所有蟲卵，每枚孵化一隻追咬的蟲，間隔 0.35 秒，額外造成 4 點傷害。"
      }
    }
  },
  mask: {
    id:'mask',name:'借面師',organization:'百相樓',maxHp:96,hp:96,
    moveSpeed:270,attackDamage:6,attackSpeed:750,isRanged:false,position:{x:100,y:300},facing:1,
    passive:{name:'拾魄',description:'每次普攻造成傷害時收取一縷魂火，最多保留兩縷，強化下一盞引魂燈。'},
    skills:{
      normal:{code:SKILL_CODES.SOUL_LAMP,name:'引魂燈',type:'直線／魂火',cooldown:8000,
        range:390,speed:530,damage:9,bonus:3,
        description:'放出一張燃著青焰的面具，命中造成 9 點傷害。每消耗一縷魂火追加 3 點，最多 15 點。'},
      ultimate:{code:SKILL_CODES.TAKE_FACE,name:'奪相',type:'吸魂／借招',cooldown:20000,
        range:270,damage:9,heal:5,duration:7000,
        description:'抽取前方 270px 內的魂魄，造成 9 點傷害。得手後回復 5 點生命，借用對手原貌 7 秒。再按大招可借用一次對方小招，部分專屬招式轉化為魂技。保留自己的普攻、小招及屬性。'}
    }
  },

  geisha: {
    id:'geisha',name:'藝妓',organization:'花街流',maxHp:92,hp:92,
    moveSpeed:275,attackDamage:6,attackSpeed:750,isRanged:false,position:{x:100,y:300},facing:1,
    passive:{name:'若即若離',wait:2000,bonus:3,
      description:'開場或 2 秒未普攻後，下一次扇擊傷害由 6 提高至 9。揮空也重新計時。'},
    skills:{
      normal:{code:SKILL_CODES.CHARM_KISS,name:'秋波暗送',type:'單體／魅惑',cooldown:10000,
        range:340,speed:490,damage:4,duration:2200,walk:135,stop:58,
        description:'向前送出一枚飛吻，命中造成 4 點傷害並魅惑 2.2 秒。對方會慢慢靠近，距離 58px 時停下，不能攻擊、施招或防禦。霸體可抵抗魅惑。'},
      ultimate:{code:SKILL_CODES.FAREWELL_FAN,name:'吻別',type:'單體／收招',cooldown:18000,
        range:95,damage:16,bonus:6,retreat:120,travel:260,
        description:'以折扇輕挑前方 95px 內的對手，造成 16 點傷害。若對方正被自己魅惑，追加 6 點並解除魅惑。命中後向後滑退 120px。'}
    }
  },

  chaos: {
    id:'chaos',name:'亂序者',organization:'混沌庭',maxHp:98,hp:98,
    moveSpeed:280,attackDamage:6,attackSpeed:720,isRanged:false,position:{x:100,y:300},facing:1,
    passive:{name:'無序牌局',bonus:3,heal:3,haste:1.25,duration:1500,
      description:'普攻命中打出手上的牌。紅刃追加 3 點傷害，綠心回復 3 HP，金翼加速 25% 持續 1.5 秒。三色各一次後重新洗牌，揮空保留。'},
    skills:{
      normal:{code:SKILL_CODES.CHAOS_RETURN,name:'折返飛牌',type:'迴旋投射',cooldown:8000,
        range:320,speed:680,damage:7,back:5,linger:200,
        description:'射出旋轉飛牌，去程造成 7 點傷害。飛至 320px 或場邊後停留 0.2 秒，再追向自己，回程造成 5 點。移動可調整收牌位置。'},
      ultimate:{code:SKILL_CODES.CHAOS_TRINITY,name:'萬象洗牌',type:'變化範圍',cooldown:20000,
        range:320,interval:1000,windup:650,damage:7,heart:160,gap:50,wing:280,
        description:'另洗三張牌，每秒翻一張，預告 0.65 秒後發動。紅刃斬前方 320px，綠心震擊身邊 160px，金翼掃兩側 50～280px。每擊 7 點並觸發該牌效果，期間可自由移動。'}
    }
  },

  frost: {
    id:'frost',name:'霜刻忍者',organization:'霜月流',maxHp:95,hp:95,
    moveSpeed:270,attackDamage:4,attackSpeed:700,isRanged:false,position:{x:100,y:300},facing:1,
    passive:{name:'遲霜',delay:1200,damage:3,
      description:'普攻先造成 4 點傷害，1.2 秒後霜晶爆裂，追加 3 點。每次命中獨立倒數。'},
    skills:{
      normal:{code:SKILL_CODES.FROST_SEAL,name:'冰脈刻印',type:'緩速／延遲爆裂',cooldown:8000,
        range:300,travel:360,damage:3,delay:1600,burst:8,slow:0.65,freeze:800,
        description:'向前送出 300px 冰脈，命中造成 3 點傷害並緩速 35%。1.6 秒後冰印碎裂，追加 8 點。倒數期間普攻命中，碎裂時再冰凍 0.8 秒。'},
      ultimate:{code:SKILL_CODES.GLACIAL_CLOCK,name:'永冬時鐘',type:'範圍冰凍／延遲爆裂',cooldown:19000,
        range:360,offset:180,radius:180,windup:1400,damage:4,freeze:1150,delay:1000,burst:15,
        description:'在前方展開半徑 180px 的冰鐘。1.4 秒後對圈內敵人造成 4 點傷害並冰凍 1.15 秒。再過 1 秒，命中的敵人身上會引爆 15 點傷害。可在鐘響前離開。'}
    }
  },

  yomi: {
    id:'yomi',name:'冥忍者',organization:'冥獄門',maxHp:100,hp:100,
    moveSpeed:260,attackDamage:6,attackSpeed:750,isRanged:false,position:{x:100,y:300},facing:1,
    passive:{name:'追魂',duration:3000,bonus:3,
      description:'勾魂鎖命中後，3 秒內下一次普攻命中追加 3 點傷害。揮空不消耗。'},
    skills:{
      normal:{code:SKILL_CODES.SOUL_HOOK,name:'勾魂鎖',type:'牽引',cooldown:8500,
        range:320,travel:320,pull:260,damage:9,
        description:'向前擲出 320px 鎖鐮，命中造成 9 點傷害，將敵人拖至身前並點燃追魂鬼火。霸體可抵抗牽引。'},
      ultimate:{code:SKILL_CODES.HELL_GATE,name:'無間墜獄',type:'領域／持續傷害',cooldown:21000,
        range:170,windup:600,fall:600,duration:5000,damage:10,interval:1250,burn:3,escape:12,
        description:'結印 0.6 秒後，將身邊 170px 內的敵人拖入地獄，造成 10 點傷害。落地後可自由交戰，5 秒內每 1.25 秒受獄火 3 點。冥忍者累計受到 12 點傷害即提前破界。霸體可抵抗墜獄。'}
    }
  },

  werewolf: {
    id:'werewolf',name:'狼人',organization:'御獸',maxHp:100,hp:100,
    moveSpeed:290,attackDamage:7,attackSpeed:650,isRanged:false,position:{x:100,y:300},facing:1,
    passive:{name:'血跡追獵',threshold:.5,haste:.2,heal:4,interval:4000,
      description:'敵人低於半血或帶有牙印時，朝他移動加速 20%。普攻對獵物造成傷害時回復 4 HP，每 4 秒一次。'},
    skills:{
      normal:{code:SKILL_CODES.WOLF_POUNCE,name:'裂牙飛撲',type:'突進／標記',cooldown:8000,
        range:260,travel:240,damage:10,mark:4000,
        description:'向前飛撲最多 260px，撞上敵人立即停下，造成 10 點傷害並留下 4 秒牙印，觸發血跡追獵。'},
      ultimate:{code:SKILL_CODES.MOON_PACK,name:'月蝕圍獵',type:'區域／定身',cooldown:19000,
        offset:165,radius:185,range:350,delay:650,interval:1000,damage:7,finish:10,root:650,
        description:'在前方召喚固定獵場，0.65 秒後狼群每秒出擊一次，依序造成 7、7、10 點傷害。最後夾擊定身 0.65 秒。期間可自由行動，離開獵場可躲避。'}
    }
  },

  monk: {
    id:'monk', name:'古寺和尚', organization:'古寺流',
    maxHp:105, hp:105, moveSpeed:260, attackDamage:7, attackSpeed:700,
    position:{x:100,y:300}, facing:1, isRanged:false,
    passive:{name:'不屈鬥志', threshold:.3, bonus:.2, description:'生命值低於 30% 時，雙拳燃起金焰，普攻傷害提高 20%。'},
    skills:{
      normal:{code:SKILL_CODES.DRAGON_FIST, name:'昇龍拳', type:'近戰／擊飛',
        cooldown:9000, range:150, damage:12, knockup:1750, duration:560,
        description:'俯身向前上方出拳，命中前方 150px 內的敵人造成 12 點傷害，擊飛 1.75 秒。'},
      ultimate:{code:SKILL_CODES.VACUUM_WAVE, name:'真空波動拳', type:'引導／推退',
        cooldown:22000, charge:500, range:500, damage:1, rate:15, ticks:50, travelTicks:35, push:2,
        description:'蓄力 0.5 秒後發出金色氣功波，每秒 15 段，每段 1 點。貼身最多 50 段，每遠 100px 少 7 段。持續推退並抵消敵方飛行道具。施放時無法移動，仍會受傷。'}
    }
  },

  stephen: {
    id: 'stephen',
    name: '牛排館老闆・史蒂芬・周',
    organization: '雙重人格',
    maxHp: 120,
    hp: 120,
    attackDamage: 6,
    attackSpeed: 900,
    attackRange: 55,
    moveSpeed: 240,
    position: { x: 100, y: 300 },
    facing: 1,
    passive: { name: '雙重人格', description: '奧義結束後切換牛排周與菸鬼周，重置小技能冷卻；兩型態共用生命與奧義冷卻。' },
    stephenForm: 'steak',
    forms: { steak: STEPHEN_STEAK_SKILLS, smoke: STEPHEN_SMOKE_SKILLS },
    skills: STEPHEN_STEAK_SKILLS
  },

  yanghong: {
    id: 'yanghong',
    name: '騷0揚紘',
    organization: '咖啡金庫',
    maxHp: 100,
    hp: 100,
    attackDamage: 4,
    attackSpeed: 850,
    attackRange: 70,
    moveSpeed: 250,
    position: { x: 100, y: 300 },
    facing: 1,
    isRanged: false,
    passive: { name: '零錢滿地', description: '每造成3次有效傷害，固定掉落10枚硬幣；技能的每段傷害都會計數。只有揚紘本人能撿取；錢包上限80元。', hitsPerDrop: 3, coinsPerDrop: 10, walletCap: 80 },
    skills: {
      normal: {
        code: SKILL_CODES.YANGHONG_COFFEE,
        name: '咖啡拉花',
        type: '蓄力／多段直線傷害',
        cooldown: 8000,
        maxDuration: 2000,
        tickRate: 200,
        tickDamage: 2,
        cooldown: 6000,
        maxHits: 10,
        range: 400,
        width: 64,
        moveMultiplier: 0.55,
        slowMultiplier: 0.9,
        slowDuration: 380
      },
      ultimate: {
        code: SKILL_CODES.YANGHONG_TONGUE,
        name: '舌頭吞噬',
        type: '範圍抓取／吞噬',
        cooldown: 6000,
        range: 200,
        width: 86,
        windup: 300,
        costPerSecond: 20,
        damagePerSecond: 10,
        maxSeconds: 2,
        swallowedMoveMultiplier: 0.3
      }
    }
  },

  gladiator: {
    id: 'gladiator',
    name: '束縛角鬥者',
    organization: '猛獸派',
    maxHp: 100,
    hp: 100,
    attackDamage: 3,
    attackSpeed: 900,
    attackRange: 65,
    basicAttackRangeBonus: 25,
    moveSpeed: 270,
    position: { x: 100, y: 300 },
    facing: 1,
    passive: {
      name: '血腥殺戮',
      description: '每第二次普攻命中追加3點傷害；每次命中累積一格，集滿4格進入5秒狂戰，攻速400毫秒、傷害5。命中普攻使鬥士意志冷卻減少0.5秒。',
      bonusHitEvery: 2,
      bonusDamage: 3,
      energyPerHit: 1,
      energyToBerserk: 4,
      berserkDuration: 5000,
      berserkAttackSpeed: 400,
      berserkDamage: 5,
      willCooldownReduction: 500
    },
    skills: {
      normal: {
        code: SKILL_CODES.GLADIATOR_WILL,
        name: '鬥士意志',
        type: '防禦／加速',
        cooldown: 13000,
        duration: 3000,
        damageReduction: 0.6,
        moveMultiplier: 1.1
      },
      ultimate: {
        code: SKILL_CODES.GLADIATOR_CAESAR,
        name: '誰是凱薩',
        type: '前空翻／震擊／角鬥場',
        cooldown: 15000,
        leapDistance: 150,
        leapDuration: 500,
        leapHeight: 78,
        damage: 8,
        impactRadius: 150,
        arenaRadius: 100,
        arenaDuration: 4000,
        arenaHpBonusPercent: 0.2,
        arenaMoveSpeedMultiplier: 1.2,
        arenaAttackSpeedMultiplier: 0.8,
        arenaOpponentAttackDamageBonus: 0.3
      }
    }
  },

  fanxiangyu: {
    id: 'fanxiangyu',
    name: '范翔宇',
    organization: '融會貫通',
    maxHp: 100,
    hp: 100,
    attackDamage: 5,
    attackSpeed: 650,
    moveSpeed: 260,
    position: { x: 100, y: 300 },
    facing: 1,
    passive: {
      name: '融會貫通',
      description: '據理力爭命中獲洞察；每層使下次變身延長0.5秒。變身結束時依有效傷害回復生命，最多10點。'
    },
    skills: {
      normal: {
        code: SKILL_CODES.FAN_XIANGYU_NORMAL,
        name: '據理力爭',
        type: '前方擊退／二段後撤',
        description: '向前方100px內的敵人造成4點傷害並擊退200px。成功擊退後2秒內可再次施放，向身後後撤160px。基礎CD6秒；使用二段後CD8秒。',
        cooldown: 6000,
        damage: 4,
        range: 100,
        knockback: 200,
        recastWindow: 2000,
        retreatDistance: 160,
        recastCooldown: 8000,
        insightOnHit: 1,
        insightOnInterrupt: 1,
        maxInsight: 3
      },
      ultimate: {
        code: SKILL_CODES.FAN_XIANGYU_ULTIMATE,
        name: '五相輪轉',
        type: '隨機五選一／限時變身',
        cooldown: 9000,
        candidateCount: 5,
        rotateInterval: 400,
        selectionDuration: 3000,
        ascendDuration: 500,
        descendDuration: 400,
        landingDuration: 200,
        baseDuration: 10000,
        insightDurationPerStack: 500,
        formHealthPercent: 0.2,
        damageHealPercent: 0.15,
        maxDamageHeal: 10,
        naturalEnergyPerSecond: 15,
        hitEnergy: 10,
        damageEnergyThreshold: 5,
        damageEnergyPerThreshold: 5,
        maxEnergy: 150
      }
    }
  }
};

  // 獲取技能信息的輔助函數
function getSkillByCode(code) {
  for (const char of Object.values(characters)) {
    if (char.skills.normal.code === code) {
      return { character: char, skill: char.skills.normal, type: 'normal' };
    }
    if (char.skills.ultimate.code === code) {
      return { character: char, skill: char.skills.ultimate, type: 'ultimate' };
    }
  }
  return null;
}

// 導出供其他文件使用
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { characters, SKILL_CODES, getSkillByCode };
}
