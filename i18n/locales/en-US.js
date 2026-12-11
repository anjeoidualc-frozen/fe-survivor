/* Fé Survivor — i18n/locales/en-US.js
   English (United States). Mesma estrutura de chaves do pt-BR.js.
   status "complete": 100% das chaves do pt-BR traduzidas e validadas (tools/i18n-audit.js). */
FEI18N.registerLocale("en-US", {
  "meta": {
    "name": "English (United States)",
    "nativeName": "English (US)",
    "direction": "ltr",
    "intlLocale": "en-US",
    "flag": "US",
    "status": "complete"
  },
  "translations": {
    "settings": {
      "tabs": {
        "language": "Language",
        "audio": "Audio",
        "video": "Video",
        "controls": "Controls",
        "access": "Accessibility",
        "about": "About",
        "account": "Account"
      },
      "language": {
        "title": "Language",
        "desc": "Choose the game language",
        "applied": "Language changed",
        "hint": "The game reloads briefly to apply the language. Your progress is kept.",
        "applying": "Applying language…",
        "aiNote": "Translation made by a human with the support of generative artificial intelligence.",
        "reportButton": "Report error",
        "reportSubject": "Fé Survivor · translation error ({lang})"
      },
      "audio": {
        "music": "Music"
      },
      "video": {
        "quality": {
          "high": {
            "name": "HIGH",
            "desc": "Full visuals. Lowers itself if the device struggles."
          },
          "medium": {
            "name": "MEDIUM",
            "desc": "Fewer particles, softer shadows and lighter fog."
          },
          "saver": {
            "name": "SAVER",
            "desc": "Better performance and battery life: no additive glow and simple outlines."
          },
          "title": "Graphics quality"
        },
        "readability": {
          "standard": {
            "name": "STANDARD",
            "desc": "Your weapon effects at normal opacity."
          },
          "enhanced": {
            "name": "ENHANCED",
            "desc": "With many enemies, your area effects turn more transparent and enemy outlines are drawn on top of them."
          },
          "title": "Combat readability"
        },
        "hitbox": {
          "label": "Show hitboxes",
          "desc": "Collision circles: enemies (white), enemy shots (orange) and hero (green)"
        },
        "fx": {
          "label": "Visual effects",
          "desc": "Screen shake, fog, flashes and particles"
        },
        "fog": {
          "label": "Fog",
          "descOn": "Minimum 30% (boss and Final Hour)",
          "descOff": "Turn on Visual effects to adjust"
        },
        "fps": {
          "title": "FPS limit",
          "desc": "Helps on weaker phones and PCs",
          "noLimit": "NO LIMIT"
        },
        "showFps": {
          "label": "Show FPS",
          "desc": "Frames-per-second counter on the game screen"
        }
      },
      "controls": {
        "touchOnly": " (applies to touchscreens)",
        "attack": {
          "title": "Attack",
          "descTouch": "Manual: one side moves, the other aims and fires",
          "descMouse": "Manual: aim with the mouse and click (hold to repeat)",
          "manual": "Attack: Manual",
          "auto": "Attack: Automatic"
        },
        "joystick": {
          "title": "Joystick",
          "desc": "Floating appears where you touch. Fixed always stays in the same place.",
          "fixed": "FIXED",
          "floating": "FLOATING"
        },
        "joystickSide": {
          "title": "Joystick side",
          "desc": "Left: moves on the left, aims on the right. Right swaps the sides (and the ability buttons).",
          "right": "RIGHT",
          "left": "LEFT"
        },
        "vibration": {
          "label": "Vibration",
          "desc": "Damage, abilities and alerts on your phone"
        },
        "vibrationLevel": {
          "low": "LIGHT",
          "normal": "NORMAL",
          "strong": "STRONG"
        },
        "vibrationStrength": {
          "title": "Vibration strength",
          "desc": "Length of the vibration pulses."
        },
        "camera": {
          "title": "Camera height",
          "desc": "Adjust the zoom while paused; 0× uses the minimum safe limit."
        }
      },
      "access": {
        "autoPause": {
          "label": "Auto-pause",
          "desc": "Pauses the run when you leave the game or switch apps"
        },
        "tutorial": {
          "title": "Tutorial",
          "desc": "Replay the intro run. Nothing is saved."
        },
        "howToPlay": {
          "title": "How to play",
          "desc": "Controls and objective"
        },
        "sansFont": {
          "label": "Sans-serif font",
          "desc": "Switches the game font to Inter, a sans-serif that is easier to read at small sizes"
        }
      },
      "common": {
        "play": "PLAY",
        "open": "OPEN",
        "appOnly": "Available only in the installed app.",
        "restore": "RESTORE"
      },
      "about": {
        "documents": "Documents",
        "terms": {
          "title": "Terms of Service",
          "soon": "Terms of Service coming soon."
        },
        "privacy": "Privacy Policy",
        "helpHeading": "Help and rating",
        "desktopDemoHeading": "Play on desktop - Browser demo version",
        "rate": {
          "title": "Rate the game",
          "desc": "Your Play Store rating helps a lot",
          "button": "RATE"
        },
        "support": {
          "title": "Support or feedback",
          "desc": "Contact us by email",
          "button": "SEND"
        },
        "social": "Social media",
        "socialSoon": "{name}: link coming soon."
      },
      "account": {
        "appVersion": "App version",
        "playerId": {
          "title": "Player ID",
          "desc": "Give this ID when contacting support. Tap to copy.",
          "copied": "ID copied!"
        },
        "cloud": {
          "heading": "Cloud backup",
          "status": "Google Play Games: {state}. {backup}",
          "connected": "connected",
          "disconnected": "not connected",
          "lastBackup": "Last backup: {date}.",
          "noBackup": "No backup made on this device.",
          "save": {
            "title": "Save to cloud",
            "button": "SAVE",
            "busy": "SAVING…"
          },
          "restore": {
            "title": "Restore from cloud",
            "desc": "Replaces this device's progress with the backup. Purchases are kept.",
            "busy": "SEARCHING…"
          },
          "auto": {
            "label": "Auto backup",
            "desc": "Saves on its own at the end of each run"
          }
        },
        "purchases": {
          "heading": "Purchases",
          "restoreTitle": "Restore purchases",
          "restoreDesc": "Recover \"Remove ads\" and coin packs bought with this Google account.",
          "restoreBusy": "CHECKING…"
        },
        "data": {
          "heading": "Data",
          "delete": "DELETE",
          "confirm": "TAP AGAIN",
          "deleteTitle": "Delete progress",
          "deleteDesc": "Removes this device's progress. Purchases are kept.",
          "deleteFail": "Could not delete your progress right now. Try again."
        }
      }
    },
    "ui": {
      "news": {
        "title": "Patch Notes",
        "empty": "No notes for this version."
      },
      "boot": {
        "loading": "LOADING",
        "preparing": "Preparing the game…",
        "signingIn": "Signing in to Google Play Games…",
        "tapToStart": "Tap to start",
        "lang": {
          "title": "Choose your language",
          "detected": "Your device language",
          "other": "Other languages"
        }
      },
      "skins": {
        "change": "Change",
        "equipped": "Equipped",
        "shop": "STORE",
        "done": "Done",
        "needCoins": "You need {missing} more coins for the {name} skin."
      },
      "upgrade": {
        "needCoins": "You need {missing} more coins for this upgrade."
      },
      "play": {
        "signIn": "Sign in to Google Play Games",
        "signInSub": "Sign in to compete and save your achievements",
        "signInAch": "Sign in to Google Play Games to see achievements."
      },
      "run": {
        "coinsSaved": "+{amount} coins saved",
        "coinsGained": "+{amount} coins!"
      },
      "daily": {
        "toast": "Daily Challenge | {hero} | {world}",
        "points": "Points today"
      },
      "powers": {
        "stopped": "{name}: {seconds} s stopped in time",
        "attackBuff": "{name}: +{pct}% attack speed for {seconds} s",
        "cooldown": "{name} in {seconds} s",
        "speedBuff": "+{pct}% attack speed for {seconds} s.",
        "royalShield": "Queen's Courage: Divine Shield",
        "arrowLabel": "Signal Arrow",
        "stoneLabel": "Smooth Stone"
      },
      "settings": {
        "eraseConfirm": "erase EVERYTHING? click again"
      },
      "store": {
        "confirmBuy": "Confirm purchase? ({coins})",
        "orUnlock": "Or unlock now, permanently:",
        "waitPrev": "Wait for the previous purchase to finish."
      },
      "profile": {
        "nameMin": "Use at least {min} characters."
      },
      "weather": {
        "sandstorm": "Sandstorm",
        "sandstormSub": "The wind pushes everything",
        "sandstormNow": "Sandstorm!",
        "snow": "Snowstorm",
        "snowSub": "Snow covers the path"
      },
      "backup": {
        "replaceTitle": "Replace the backup?",
        "replaceBody": "The cloud backup ({date}) has {runs} runs and this device has {localRuns}. Saving now replaces the backup with less progress.",
        "replaceBtn": "Replace"
      },
      "enemy": {
        "frostDecree": "Decree frost",
        "herodDecree": "Herod's Decree"
      },
      "toast": {
        "runToLight": "Run to the golden light!",
        "hellFire": "Infernal fire! Get off the marks"
      },
      "language": {
        "coverage": "{pct}% translated"
      }
    },
    "gameplay": {
      "toast": {
        "killMilestone": "{count} demons defeated!",
        "bossDefeatedVigil": "Boss defeated! The vigil goes on.",
        "dragonFell": "The Dragon has fallen! Hold on until dawn",
        "bossDefeatedArk": "Boss defeated! The Ark of the Covenant appeared",
        "activeSlotsFull": "You already have 2 active abilities in this mode.",
        "masteryReached": "Mastery reached: {name}",
        "breadOfLife": "Bread of Life +{amount} Salvation",
        "manna": "Manna from heaven! All Faith comes to you",
        "divineShield": "Divine Shield: {seconds}s invincible",
        "ark": "Ark of the Covenant!",
        "fireFromHeaven": "Fire from Heaven!",
        "iceFromHeaven": "Ice from Heaven! Enemies frozen for {seconds}s",
        "resurrectionMantle": "Mantle of Resurrection! You have been restored.",
        "batSwarm": "A swarm of demonic bats!",
        "demonsSurround": "Demons are closing in on you!",
        "eliteApproaches": "A mighty demon approaches",
        "vigilStart": "Eternal Vigil: there is no dawn. Survive as long as you can!",
        "nightStart": "Resist the darkness! Your faith is your strength",
        "resistDarkness": "Resist the darkness!",
        "keepOneBlessing": "Keep at least one blessing available for this choice.",
        "blessingBanished": "Blessing banished for this run.",
        "demonsRetreat": "The demons fall back!",
        "demonsCalled": "The demons are summoned!",
        "lowSalvation": "Salvation is low! Find the Bread of Life",
        "somethingTerrible": "Something terrible is coming…",
        "bossWeakening": "The boss is weakening!",
        "reborn": "You are reborn! Choose a blessing",
        "supremeEvolution": "Supreme Evolution: {name}!",
        "deborahSong": "Song of Deborah: Faith comes to you",
        "nazireeFury": "Nazirite Fury!",
        "watersParted": "The waters part!",
        "questComplete": "Quest complete: {name} (+{reward} gold)",
        "winterSpirits": "The winter spirits are summoned!",
        "skyFallsSilent": "The sky falls silent… something draws near",
        "summonWraiths": "Demonic Wraiths are summoned!",
        "summonAngels": "Angels of Light are summoned!",
        "supremeReady": "Supreme Evolution ready: {name}! It appears at the next Ark"
      },
      "banner": {
        "finalHour": {
          "title": "FINAL HOUR",
          "sub": "The demons are enraged"
        },
        "supremeEvolution": "Supreme Evolution"
      },
      "timeMsg": {
        "stillStanding": "You are still standing. Keep going!",
        "demonsStronger": "The demons are growing stronger…",
        "halfNight": "Half the night is gone! Hold on!",
        "darkness": "The darkness deepens…",
        "oneMinute": "1 minute until dawn!",
        "dawnComing": "Dawn is coming!",
        "littleMore": "Just a little longer…"
      },
      "hint": {
        "moveTouch": "Drag on the left side to move",
        "moveKeys": "Move with WASD or the arrow keys",
        "aimTouch": "Drag on the right side to aim and fire",
        "aimMouse": "Aim with the mouse and click to fire",
        "autoFire": "Your weapons fire on their own",
        "crystals": "Collect the blue crystals: they give Faith",
        "levelUp": "Choose carefully when you level up!"
      },
      "hitBy": {
        "explosiveDemon": "Explosive Demon",
        "bossFlames": "Boss flames"
      },
      "worldUnlocked": "World unlocked: {name}!"
    },
    "menu": {
      "shop": "Treasures of the Kingdom",
      "achievements": "Testimonies",
      "ranking": "Leaderboard",
      "meta": "Saved coins: {coins} | Best time: {best} | Runs: {runs}",
      "world": "World: {name}",
      "daily": "Daily Challenge",
      "dailyDone": "Daily Challenge (done)",
      "news": "News",
      "chooseHero": "Choose your hero of faith"
    },
    "levelUp": {
      "title": {
        "slingEvolved": "David's Sling has evolved!",
        "evolved": "{name} has evolved!",
        "awakened": "{name} has awakened!",
        "ark": "Blessing of the Ark",
        "start": "Starting Blessing",
        "reborn": "Reborn! Level {level}",
        "levelUp": "Faith increased! Level {level}"
      },
      "sub": {
        "sling": "Choose a path for your Sling. You can only follow one this run.",
        "route": "Choose a route. The path's mastery will appear in a later choice.",
        "slots": "Weapons {weapons}/{weaponSlots} | Gifts {gifts}/{giftSlots} | {actives} — cards you skip take longer to come back",
        "choose": "Choose an ability"
      },
      "tag": {
        "level": "Level {from} → {to}",
        "newWeapon": "New weapon | {n}/{max}",
        "levelOfMax": "Level {from} → {to}/{max}",
        "newGift": "New gift | {n}/{max}",
        "activeLevel": "Active | Level {from} → {to}",
        "newActive": "Active ability | {control} {n}",
        "evoPath": "Evolution | Path",
        "mastery": "✦ Legendary Mastery ✦",
        "evolution": "Evolution | {name}",
        "blessing": "Blessing"
      },
      "control": {
        "button": "button",
        "key": "key"
      },
      "desc": {
        "cooldown": "Cooldown: {seconds} s.",
        "cooldownCut": "Cooldown −{pct}%.",
        "power": "Power ×{value}"
      },
      "heal": {
        "name": "Blessing of Bread",
        "desc": "Restores {amount} Salvation.",
        "ref": "John 6:35"
      },
      "offer": {
        "name": "Offering",
        "desc": "+{amount} coins.",
        "ref": "Luke 21:1"
      },
      "actives": {
        "unlimited": "Actives {count} (no limit)",
        "limited": "Actives {count}/{max}"
      },
      "stamp": {
        "supreme": "✦ SUPREME EVOLUTION ✦"
      }
    },
    "hud": {
      "level": "LEVEL {level}",
      "salvation": "SALVATION {hp}/{max}",
      "objective": {
        "defeat": "Defeat {name}!",
        "surviveFirstBoss": "Survive | first boss in {seconds}s",
        "surviveNextBoss": "Survive | next boss in {seconds}s",
        "dawn": "Hold out until dawn | {seconds}s left",
        "survive": "Survive"
      },
      "slot": {
        "title": "{name} | Lv {level}",
        "pathMastered": "{path} | MASTERY: {mastery}",
        "pathEvolving": "{path} | evolution path",
        "supreme": "✦ Supreme Evolution: {name}",
        "supremeReady": "✦ Supreme Evolution ready: appears at the next Ark",
        "emptyWeapon": "Free weapon slot",
        "emptyGift": "Free gift slot"
      },
      "faith": "FAITH",
      "pause": "Pause",
      "coinsLabel": "Coins",
      "supremeTag": "✦ Supreme Evolution",
      "faithMult": "Faith ×{n}"
    },
    "endScreen": {
      "weapons": "WEAPONS",
      "gifts": "GIFTS",
      "title": {
        "interrupted": "Journey interrupted",
        "victory": "Victory in faith!",
        "vigilEnded": "Vigil ended",
        "defeat": "Faith has faltered"
      },
      "stat": {
        "time": "Time",
        "defeated": "Defeated",
        "faithLevel": "Faith level",
        "coins": "Coins"
      },
      "newRecord": "NEW RECORD",
      "restart": "Restart",
      "note": {
        "won": "You survived the whole night and defeated {kills} demons. Dawn has come!",
        "interrupted": "Your coins were saved. You reached {time}.",
        "fellTo": "You fell to {enemy} at {time}.",
        "vigilEnded": "Your vigil has come to an end.",
        "shortOfDawn": "You were {time} short of dawn."
      },
      "tipPrefix": "Tip:",
      "revive": "Revive",
      "watchAd": "watch ad",
      "tryAgain": "Try again",
      "menu": "Menu"
    },
    "screen": {
      "shop": "Treasures of the Kingdom",
      "achievements": "Testimonies",
      "ranking": "Leaderboard",
      "settings": "Settings",
      "hero": "Choose your hero",
      "evolutions": "Weapon Evolutions",
      "worlds": "Select the World",
      "daily": "Daily Challenge",
      "library": "Library",
      "store": "Store",
      "modes": "Choose the mode",
      "prep": "Prepare for the journey",
      "rate": "Rate the game",
      "profile": "Profile",
      "xmas": "Christmas Event"
    },
    "common": {
      "back": "Back",
      "continue": "Continue",
      "comingSoon": "Coming soon",
      "close": "Close",
      "notNow": "Not now",
      "save": "Save",
      "cancel": "Cancel",
      "previous": "Previous",
      "next": "Next",
      "linkError": "Could not open the link.",
      "max": "MAX"
    },
    "hero": {
      "locked": "Locked",
      "selected": "Selected",
      "masteryLevel": "Mastery Lv {level}",
      "section": {
        "attributes": "ATTRIBUTES",
        "startWeapon": "STARTING WEAPON",
        "grace": "GRACE",
        "unlock": "HOW TO UNLOCK",
        "heroGrace": "HERO'S GRACE",
        "personalGrace": "PERSONAL GRACE",
        "mastery": "MASTERY",
        "heroicPower": "HEROIC POWER"
      },
      "attr": {
        "salvation": "Salvation",
        "power": "Power",
        "steps": "Steps",
        "wisdom": "Wisdom",
        "reach": "Reach"
      },
      "unlock": {
        "lucifer": "Win the final showdown of the Eternal Vigil.",
        "store": "Unlock it in the Store."
      },
      "bonus": "Bonus: {bonus}",
      "noGrace": {
        "name": "None",
        "desc": "This hero has no special grace."
      },
      "noGraceLib": {
        "name": "NONE",
        "desc": "No passive, shield or healing. A challenge for veterans."
      },
      "noMastery": {
        "name": "NO MASTERY",
        "desc": "No class bonus."
      },
      "nextMastery": "NEXT M{n} · {name}",
      "masteryReq": "{perk} — {quest} with {hero}",
      "maxMastery": "MAX MASTERY",
      "levelShort": "Lv {level}",
      "unlocked": {
        "title": "{name} unlocked!",
        "sub": "Pick it on the Hero screen",
        "badge": "NEW HERO"
      },
      "watchAd": "Watch ad ({n}/{total})",
      "wallet": "You have {coins} coins",
      "walletAvg": " | average of {avg} per run ({runs} runs)",
      "questAds": "Watch {total} ads ({n}/{total})",
      "goToStore": "Go to the Store",
      "defaultName": "Hero",
      "hud": {
        "zeal": "Zeal ×{n}",
        "furyActive": "FURY!",
        "fury": "Fury",
        "fireFromHeaven": "Fire from Heaven",
        "waters": "Waters",
        "freeSwaps": "Free swaps {n}",
        "fallenAngel": "Fallen Angel",
        "angelOfLight": "Angel of Light"
      }
    },
    "modes": {
      "dawn": {
        "name": "Dawn",
        "desc": "Standard mode. Survive 10 minutes of night, defeat the 5 bosses and win at dawn."
      },
      "vigil": {
        "name": "Eternal Vigil",
        "desc": "No dawn: the run only ends in death. Bosses return every 90 s, enemies keep growing stronger and the limit rises to 6 weapons, 6 gifts and 3 active abilities. Faith grows more slowly. Survive as long as you can.",
        "unlockHint": "Win at Dawn",
        "locked": "Win at Dawn once to unlock the Eternal Vigil."
      },
      "upcoming": {
        "name": "Coming soon",
        "desc": "A new mode is in the works."
      },
      "play": "Play"
    },
    "ads": {
      "testTitle": "Test ad",
      "simRewarded": "Simulating rewarded ad…",
      "simInterstitial": "Simulating interstitial ad…",
      "unavailable": "Ad unavailable right now",
      "loading": "Loading ad…",
      "unavailableRetry": "Ad unavailable right now. Try again in a moment.",
      "rewardChoiceTools": "Rewarded ad: +1 use of Banish and +1 use of Skip this run.",
      "dailyLimit": "Daily limit",
      "coinAds": "coin ads",
      "plusCoins": "+{amount} coins",
      "adLeft": "ad · {left} left today",
      "bonus": "AD BONUS",
      "interstitialIncoming": "A short ad is coming…",
      "inSeconds": "in {n} s"
    },
    "choiceTools": {
      "newBlessings": "New Blessings (ADS)",
      "plusOneEach": "+1 of each | AD",
      "banish": "BANISH",
      "skip": "SKIP",
      "banishTitle": "Remove a blessing from the upcoming choices this run.",
      "skipTitle": "End this choice without picking a blessing and gain a little XP.",
      "banishPrompt": "Tap a blessing to banish it for this run.",
      "freeRerolls": "New Blessings ({n} free)"
    },
    "store": {
      "product": {
        "starter": "Starter Pack",
        "noads": "Remove Ads",
        "coins1": "Coin Pouch",
        "coins2": "Coin Chest",
        "coins3": "Royal Treasure"
      },
      "tag": {
        "mostPopular": "Most popular",
        "bestValue": "Best value"
      },
      "section": {
        "coins": "Coins",
        "heroes": "Heroes",
        "skins": "Skins",
        "icons": "Icons",
        "extras": "Ads & purchases"
      },
      "badge": {
        "oneTime": "One-time offer",
        "single": "One-time"
      },
      "deny": {
        "hero": "You need {missing} more coins to unlock {name}.",
        "icon": "You need {missing} more coins to unlock the {name} icon."
      },
      "confirmPurchase": "Confirm purchase? ({cost})",
      "heroUnlocked": {
        "title": "Hero unlocked",
        "sub": "{name} is now available on the Hero screen."
      },
      "iconUnlocked": {
        "title": "Icon unlocked",
        "sub": "{name} is now available on your Profile."
      },
      "offers": {
        "title": "Offers",
        "hint": "Swipe sideways to see more."
      },
      "starter": {
        "subShort": "{coins} coins | {hero} | {world}",
        "unlocked": "Starter Pack unlocked!",
        "hint": "A one-time offer to start the journey.",
        "subLong": "{coins} coins | hero {hero} | {world} | no interstitial ads"
      },
      "coinsCount": "{count} coins",
      "coinsAdded": "+{amount} coins added to your wallet.",
      "coinPacks": "Coin packs",
      "bonus": "+{pct}% bonus",
      "owned": "Owned",
      "heroes": {
        "hint": "Unlock them with coins. Then pick your hero on the preparation screen.",
        "earnInGame": "Earn it in game"
      },
      "unlocked": "Unlocked",
      "unlockCost": "Unlock | {cost} coins",
      "skins": {
        "title": "Hero skins",
        "hint": "Each skin costs {price} coins and comes with an exclusive profile icon. Equip it here or on the Hero screen."
      },
      "requires": "Requires {name}",
      "inUse": "In use",
      "equip": "Equip",
      "skinEquipped": "Skin equipped: {name}",
      "buyCost": "Buy | {cost} coins",
      "free": "Free",
      "rarity": {
        "rare": "Rare",
        "epic": "Epic",
        "legendary": "Legendary"
      },
      "useOnProfile": "Use on profile",
      "iconUpdated": "Icon updated!",
      "demonIconDefault": "A demon icon for your profile.",
      "icons": {
        "title": "Profile icons",
        "hint": "Buy demon and boss icons to use on your Profile. Hero icons are unlocked with each hero, and each skin's icon comes with the skin (Skins tab).",
        "demons": "Demons",
        "demonsHint": "All of them cost {cost} coins.",
        "bosses": "Bosses",
        "bossesHint": "The stronger the boss, the pricier the icon."
      },
      "noads": {
        "sub": "No interruptions. Optional rewarded ads still work.",
        "removed": "Ads removed",
        "thanks": "Thank you for supporting the game!"
      },
      "purchased": "Purchased",
      "buy": "Buy",
      "starterModal": {
        "sub": "First purchase | one-time offer",
        "hero": "Samson, the Judge: hero unlocked",
        "world": "{world}: world unlocked (+25% coins)",
        "noAds": "No interstitial ads, forever",
        "buyFor": "Buy for {price}",
        "note": "One-time offer. It will not return."
      },
      "legacyConverted": "Old treasures converted: +{amount} coins.",
      "adCoin": {
        "free": "+{amount} free",
        "tomorrow": "Free tomorrow",
        "limit": "You have used all {max} ads for today. Come back tomorrow!",
        "gained": "+{amount} coins!"
      },
      "skinUnlocked": {
        "title": "Skin unlocked",
        "sub": "{skin} is now equipped on {hero}. The skin's profile icon was also unlocked."
      }
    },
    "profile": {
      "title": {
        "0": "Pilgrim",
        "1": "Disciple",
        "2": "Faithful Servant",
        "3": "Watchman",
        "4": "Warrior of Faith",
        "5": "Intercessor",
        "6": "Champion of Faith",
        "7": "Guardian of the Kingdom",
        "8": "Heir of Glory",
        "9": "Legend of the Kingdom"
      },
      "frame": {
        "0": "Olive",
        "1": "Bronze",
        "2": "Silver",
        "3": "Vigil Steel",
        "4": "Holy Gold",
        "5": "Emerald",
        "6": "Sapphire",
        "7": "Amethyst",
        "8": "Ruby of Glory",
        "9": "Eternal Light"
      },
      "changeIcon": "Change icon",
      "change": "CHANGE",
      "editName": "Edit name",
      "nameUpdated": "Name updated!",
      "playerId": "Player ID",
      "playingSince": "Playing since",
      "titleOf": "Title {tier} of {total} | Frame {frame}",
      "achProgress": "Achievements {n}/{total}",
      "achNext": "{missing} more for {next}",
      "achMax": "max title",
      "mostPlayed": "MOST PLAYED HERO",
      "stat": {
        "runs": "runs",
        "wins": "wins",
        "mastery": "mastery"
      },
      "playToRegister": "Play to register your favorite hero",
      "titlesFrames": "TITLES AND FRAMES",
      "framesHint": "Tap an unlocked frame to use it on your icon.",
      "needAch": "{count} achievements",
      "start": "Start",
      "frameTitle": "{title} | {frame} frame",
      "unlockFrame": "Unlock this frame with {count} achievements.",
      "tile": {
        "journey": "JOURNEY",
        "runs": "Runs",
        "abandoned": "{count} abandoned",
        "wins": "Wins",
        "losses": "Losses",
        "winRate": "Win rate",
        "longestTime": "Longest time survived",
        "dawnMode": "Dawn mode",
        "bestTime": "Best time",
        "combat": "COMBAT",
        "demonsDefeated": "Demons defeated",
        "sinceVersion": "Since this version",
        "killRecord": "Kill record",
        "inOneRun": "In a single run",
        "bossesDefeated": "Bosses defeated",
        "highestLevel": "Highest faith level",
        "timePlayed": "Time played",
        "coinsEarned": "Coins earned",
        "inRuns": "In runs",
        "streakSection": "CONSISTENCY AND COLLECTION",
        "streakDays": "Day streak",
        "playingDaily": "playing every day",
        "playToStart": "Play today to start",
        "bestStreak": "Best streak",
        "daysShort": "{count} d",
        "daysPlayed": "Days played",
        "inTotal": "In total",
        "currentStreak": "Current streak",
        "achievements": "Achievements",
        "heroesUnlocked": "Heroes unlocked"
      },
      "err": {
        "max": "Use at most {max} characters.",
        "chars": "Use only letters, numbers and spaces.",
        "minLetters": "Include at least 2 letters.",
        "repeat": "Avoid repeating the same character more than 3 times.",
        "reserved": "This name is reserved.",
        "notAllowed": "This name is not allowed. Choose another."
      },
      "pick": {
        "title": "Choose your icon",
        "sub": "Heroes, demons and bosses",
        "buyInStore": "Buy in the Store",
        "heroHint": "Hero icons come with the hero; each skin's icon comes with the skin from the Store.",
        "lockedHint": "Locked icons can be bought in the Store.",
        "needSkin": "Buy the {name} skin in the Store ({cost} coins) to use this icon.",
        "needHero": "Unlock the hero {name} to use this icon.",
        "needIcon": "Buy this icon in the Store for {cost} coins."
      },
      "nameField": "Character name",
      "nameHint": "{min} to {max} characters. Letters, numbers and spaces only.",
      "welcome": {
        "title": "Welcome, pilgrim!",
        "sub": "What should we call you on the journey?",
        "note": "You can change your name and icon any time in your Profile.",
        "placeholder": "Your name",
        "start": "Start"
      }
    },
    "lib": {
      "intro": {
        "trees": {
          "title": "Plan your build before the run.",
          "body": "Each tree offers three exclusive paths. Once you choose a path, the matching Mastery may appear in later choices. This screen is only a preview: it does not change your run."
        },
        "evolutions": {
          "title": "Weapon Evolutions Glossary.",
          "body": "Each weapon at level 6 combines with a gift at level 3 and reveals its Supreme Evolution at the next Ark. Plan your build ahead. This screen is for reference only."
        },
        "heroes": {
          "title": "Meet the heroes of faith.",
          "body": "Attributes, starting weapon, personal grace and masteries. This screen is for reference only and does not change your run."
        },
        "build": {
          "title": "Build your loadout.",
          "live": "See what is missing for each Supreme Evolution in your run: ✓ marks a requirement you have met.",
          "idle": "Gift at level 3 + weapon at level 6 = Supreme Evolution, revealed at the next Ark."
        }
      },
      "tab": {
        "abilities": "Abilities",
        "trees": "Trees",
        "enemies": "Enemies",
        "bosses": "Bosses",
        "heroes": "Heroes",
        "evolutions": "Evolutions"
      },
      "chip": {
        "all": "All",
        "w": "Weapons",
        "p": "Gifts",
        "a": "Actives"
      },
      "hint": {
        "trees": "Tap a tree to compare its paths and masteries.",
        "evolutions": "Gift Lv 3 + weapon Lv 6 = Supreme Evolution.",
        "heroes": "Tap a hero to see attributes, grace and masteries.",
        "cards": "Tap a card to see the details"
      },
      "viewTree": "View {name} tree",
      "viewHero": "View hero {name}",
      "recommended": "Recommended: completes the Supreme Evolution of {name}",
      "tag": {
        "evolved": "EVOLVED",
        "ready": "READY | next Ark",
        "weapon": "Weapon | {category}",
        "gift": "Gift | {category}",
        "active": "Active | {category}",
        "creatureFalseLight": "Creature | False light",
        "demonSummoned": "Demon | Summoned",
        "demon": "Demon",
        "boss": "Boss | {time}",
        "finalBoss": "Final boss | {time}",
        "hero": "Hero | {role}",
        "mastery": "✦ LEGENDARY MASTERY ✦"
      },
      "stat": {
        "maxLevel": "Max level",
        "giftSlots": "Gift slots",
        "category": "Category",
        "eachLevel": "Each level",
        "cooldown": "Cooldown",
        "health": "Health",
        "damage": "Damage",
        "speed": "Speed",
        "size": "Size",
        "appears": "Appears",
        "movement": "Movement",
        "ability": "Ability",
        "flaskRange": "Flask range",
        "impactDamage": "Impact damage",
        "flaskInterval": "Flask interval",
        "poison": "Poison",
        "faithGained": "Faith gained",
        "pickup": "Pickup",
        "startWeapon": "Starting weapon",
        "bonus": "Bonus",
        "grace": "Grace",
        "masteryN": "Mastery M{n}",
        "mastery": "Mastery",
        "howToUnlock": "How to unlock",
        "arrivesAt": "Arrives at",
        "arena": "Arena",
        "summonedCreature": "Summoned creature",
        "reward": "Reward",
        "count": "Qty",
        "range": "Range",
        "radius": "Radius",
        "pierce": "Pierce",
        "speedShort": "Spd.",
        "maxRange": "Max range",
        "knockback": "Knockback",
        "pulse": "Pulse (s)",
        "slow": "Slow",
        "wall": "Width",
        "distance": "Distance",
        "reach": "Reach",
        "pull": "Pull",
        "hold": "Hold (s)",
        "durationSec": "Duration (s)",
        "lightOrbs": "Light orbs",
        "rings": "Rings",
        "breadSalvation": "Bread (Salvation)"
      },
      "perRun": "{count} per run",
      "stacks": "Stacks: {desc}",
      "summonedByLucifer": "Summoned by Lucifer",
      "every70": "every 70 s from 1:40",
      "atTime": "at {time}",
      "poisonDesc": "5 damage every 0.9 s for 3 s",
      "lifeGrowth": "Grows with run time (×(1 + time/200)).",
      "alreadyAtLevel": "already at level {level}",
      "noMasteryChallenge": "No mastery (challenge hero)",
      "arrivesVigil": "{time} (Eternal Vigil)",
      "lucifer": {
        "health": "{hp} (+up to 35% from your build); one bar for both forms",
        "reward": "Unlocks the hero Lucifer and the achievement The Adversary's Fall"
      },
      "formN": "Form {n}: {name}",
      "fromHalfLife": "(from 50% health)",
      "boss": {
        "health": "{hp} (+up to 35% from your build)",
        "reward": "Ark of the Covenant (rarer cards)"
      },
      "group": {
        "w": "WEAPON",
        "p": "GIFT",
        "a": "ACTIVE",
        "d": "DEMON",
        "b": "BOSS",
        "h": "HERO",
        "creature": "CREATURE"
      },
      "badge": {
        "health": "HP {hp}",
        "locked": "LOCK"
      },
      "unlock": {
        "fromStart": "Available from the start",
        "ads": "{count} ads",
        "or": " | or "
      },
      "tree": {
        "label": "TREE",
        "paths": "3 paths",
        "kindWeapon": "Weapon",
        "kindGift": "Gift",
        "kindActive": "Active ability",
        "pathIconAlt": "Path icon: {name}",
        "pathKicker": "PATH {n} | EVOLUTION",
        "awakensMastery": "AWAKENS THE MASTERY",
        "masteryIconAlt": "Mastery icon: {name}",
        "unlockText": "The tree unlocks when {name} reaches its maximum level ({max}). Choose only one of the three paths this run. After that, that path's Mastery card returns in later choices until it is picked.",
        "preview": "{category} | TREE PREVIEW",
        "choosePath": "CHOOSE YOUR PATH",
        "routesNote": "3 routes | 1 choice per run",
        "footnote": "This is a reference library. Upgrades are applied during a run when you pick the matching cards."
      },
      "and": " and ",
      "recommendedWith": "Recommended: with {gift} in your build, completes the Supreme Evolution",
      "detail": {
        "attacks": "Attacks",
        "about": "About",
        "profile": "Profile",
        "evolution": "Evolution",
        "noMastery": "No mastery",
        "challengeHero": "Challenge hero — no class bonus.",
        "story": "Story",
        "skins": "Appearances",
        "tapOutsideCard": "Tap outside the card to close",
        "tapOutside": "Tap outside to close"
      },
      "supreme": {
        "label": "Supreme Evolution",
        "body": "{name} — {desc} Requires: {gift} Lv {giftLv}+ | {weapon} Lv {weaponLv}. The Ark reveals the evolution."
      }
    },
    "rank": {
      "yourBestTime": "Your best time",
      "runsPlayed": "Runs played: {count}",
      "vigilBest": "Eternal Vigil | best time",
      "yourBestRuns": "YOUR BEST RUNS",
      "victory": "(victory)",
      "runLine": "{kills} kills | level {level}",
      "playToRecord": "Play a run to record your bests.",
      "androidOnly": "The world leaderboard and Google Play Games achievements are available in the Android app.",
      "signInFail": "Could not sign in right now. Try again later.",
      "openFail": "Could not open Google Play Games.",
      "gp": {
        "vigilTime": "Leaderboard: Eternal Vigil - best time",
        "kills": "Leaderboard: Dawn - most kills",
        "level": "Leaderboard: Dawn - highest level",
        "connected": "Google Play Games connected",
        "unavailable": "Google Play Games unavailable. You can sign in later, under Leaderboard."
      }
    },
    "rate": {
      "title": "Enjoying the game?",
      "sub": "Rate Fé Survivor on the Play Store",
      "yes": "Rate",
      "hint": "Tap a star to rate on the Play Store",
      "ariaGroup": "Rating"
    },
    "stats": {
      "damage": "Damage",
      "attackSpeed": "Attack speed",
      "moveSpeed": "Move speed",
      "attackRange": "Attack range",
      "pickupRange": "Pickup range",
      "maxSalvation": "Max Salvation",
      "block": "Block",
      "crit": "Critical",
      "faithGained": "Faith gained",
      "damageReduction": "Damage reduction",
      "attackArea": "Attack area",
      "effectDuration": "Effect duration",
      "extraUnits": "Extra units",
      "luck": "Luck",
      "coinsAtEnd": "Coins at end",
      "demonHealth": "Demon health/spawns",
      "demonSpeed": "Demon speed",
      "resurrection": "Resurrection",
      "short": {
        "damage": "Damage",
        "attackSpeed": "Atk speed",
        "moveSpeed": "Move speed",
        "attackRange": "Attack range"
      },
      "reviveUsed": "Used",
      "reviveAvailable": "Available",
      "characterStatus": "Character status",
      "heading": "STATUS"
    },
    "runes": {
      "sharpen": {
        "name": "Sharpen the Sword",
        "desc": "+5% damage"
      },
      "vigor": {
        "name": "Vigor of Faith",
        "desc": "+1 max Salvation"
      },
      "feet": {
        "name": "Swift Feet",
        "desc": "+3% speed"
      },
      "discern": {
        "name": "Discernment",
        "desc": "+5% Faith gained"
      },
      "greed": {
        "name": "Generosity",
        "desc": "+10% coins"
      },
      "area": {
        "name": "Reach of Light",
        "desc": "+4% weapon area"
      },
      "skin": {
        "name": "Iron Skin",
        "desc": "−1 damage taken (min. 1)"
      },
      "crit": {
        "name": "True Strike",
        "desc": "+2% critical chance"
      },
      "magnet": {
        "name": "Magnet of Grace",
        "desc": "+17% pickup range"
      },
      "k_blade": {
        "name": "Blazing Blade",
        "desc": "+10% damage on all weapons."
      },
      "k_crit": {
        "name": "Holy Eye",
        "desc": "+6% critical chance. Critical hits deal 2.5× damage instead of 2×."
      },
      "k_wrath": {
        "name": "Wrath of the Righteous",
        "desc": "On kill, deal +15% damage for 2 s."
      },
      "a1_exec": {
        "name": "Judgment",
        "desc": "+20% damage against enemies below 30% health."
      },
      "a1_tempo": {
        "name": "Sacred Cadence",
        "desc": "Your weapons fire 8% faster."
      },
      "a2_area": {
        "name": "Reach of Light",
        "desc": "+10% weapon area and range."
      },
      "a2_kb": {
        "name": "Divine Impact",
        "desc": "Hits push enemies 40% farther."
      },
      "a3_sede": {
        "name": "Thirst for Justice",
        "desc": "Each kill restores 1 Salvation (max 4 per second)."
      },
      "a3_guil": {
        "name": "Sudden Judgment",
        "desc": "Enemies below 20% health have a 5% chance to drop instantly. Does not affect bosses."
      },
      "k_fort": {
        "name": "Fortress of Faith",
        "desc": "+20% of the hero's base Salvation."
      },
      "k_thorn": {
        "name": "Crown of Thorns",
        "desc": "When hit, reflects 4 damage to nearby enemies."
      },
      "k_mercy": {
        "name": "Mercy",
        "desc": "Restores 10 Salvation every 8 s."
      },
      "d1_block": {
        "name": "Breastplate of Faith",
        "desc": "+7% chance to block hits."
      },
      "d1_dr": {
        "name": "Iron Skin",
        "desc": "−3 damage taken (minimum 40% of the hit)."
      },
      "d2_refuge": {
        "name": "Refuge",
        "desc": "After being hit, you are invulnerable for 1.0 s (instead of 0.8 s)."
      },
      "d2_vigor": {
        "name": "Vigor of Faith",
        "desc": "+15% of the hero's base Salvation."
      },
      "d3_divine": {
        "name": "Divine Shield",
        "desc": "Every 30 s, you are invulnerable for 2 s."
      },
      "d3_aura": {
        "name": "Sacred Aura",
        "desc": "Nearby enemies lose 2 health per second."
      },
      "k_ascend": {
        "name": "Ascension",
        "desc": "+8% movement speed."
      },
      "k_grace": {
        "name": "Abundant Grace",
        "desc": "+10% Faith gained and +10% coins."
      },
      "k_pilgrim": {
        "name": "Pilgrim",
        "desc": "+3% speed and +20% pickup range."
      },
      "u1_magnet": {
        "name": "Magnet of Grace",
        "desc": "+15% pickup range."
      },
      "u1_wisdom": {
        "name": "Wisdom",
        "desc": "+10% Faith gained."
      },
      "u2_tithe": {
        "name": "Tithe",
        "desc": "+20% coins at the end of the run."
      },
      "u2_swift": {
        "name": "Light Steps",
        "desc": "+6% movement speed."
      },
      "u3_acc": {
        "name": "Accumulated Judgment",
        "desc": "Every 20 kills, your next hit deals 50% more."
      },
      "u3_harvest": {
        "name": "Harvest",
        "desc": "3% chance for each kill to yield 1 extra coin (cap of 30 base coins per run)."
      },
      "branch": {
        "def": "Defense",
        "util": "Utility"
      },
      "tier": {
        "key": "Keystone",
        "t1": "Tier 1",
        "t2": "Tier 2",
        "t3": "Tier 3"
      },
      "choiceControl": {
        "title": "BLESSING CONTROLS",
        "sub": "Permanent upgrades from the Utility branch | each level grants +1 use per run.",
        "skipDesc": "Ends this choice without picking a blessing and grants a little XP.",
        "uses": "{uses}/{max} uses"
      },
      "chosen": "Runes chosen",
      "intro": "Each branch has a keystone and three tiers. You pick one rune per step; each tier only opens after the previous one. Swapping a rune costs coins again.",
      "chosenShort": "chosen",
      "lockedLower": "locked",
      "respec": "Redo branch | {cost}",
      "hint": "Tap a rune to see its effect, cost and requirements.",
      "status": {
        "equipped": "Equipped in this branch.",
        "needsKeystone": "Requires the keystone of the {branch} branch.",
        "needsPrevious": "Requires {count} earlier picks in the {branch} branch.",
        "replaces": "Replaces the current rune in this tier: {name}.",
        "available": "Available."
      },
      "button": {
        "equipped": "Equipped ✓",
        "locked": "Locked",
        "swap": "Swap | {cost}",
        "pick": "Pick | {cost}"
      },
      "err": {
        "tierLocked": "That tier is still locked.",
        "needCoins": "You need {missing} more coins for this rune.",
        "respecCost": "Redoing the branch costs {cost} coins."
      },
      "picked": "{name} chosen!",
      "respecConfirm": "Tap \"Redo branch\" again to confirm.",
      "respecDone": "{branch} branch redone."
    },
    "achievements": {
      "popup": {
        "default": "TESTIMONY ACHIEVED"
      }
    },
    "quit": {
      "title": "Quit the run?",
      "body": "You keep the {coins} coins earned, but you lose this run's progress.",
      "yes": "Yes, quit",
      "no": "Keep playing",
      "loseCoins": "Lose your coins?"
    },
    "worlds": {
      "freeUnlock": "FREE UNLOCK: Earn \"{achievement}\" by defeating {boss}.",
      "orBuy": "Or buy it for {price}.",
      "long": {
        "0": "The battlefield where it all begins. Rain, thunderstorms and the ruins of a camp.",
        "1": "Low sun, long shadows and sandstorms that push everything around. Scorpions of Shur attack in charges. Enemies 12% faster and 10% more frequent. +25% coins.",
        "2": "Darkness: you only see near your light, and Creeping Shades only take full damage when lit. Menorah, Jars and Fire light up more. Enemies with 30% more health and 20% more frequent. +60% coins."
      }
    },
    "daily": {
      "today": "Today | {date}",
      "hero": "Hero: {name}",
      "world": "World: {name}",
      "bestToday": "Today's best score",
      "streakLine": "Streak: {streak} day(s) | Bonus: {bonus}",
      "claimed": "already claimed today",
      "bonusRule": "{base} coins (+{win} on a win) + {step} per streak day",
      "nextIn": "Next challenge in",
      "playAgain": "Play again",
      "start": "Start challenge",
      "bonusLine": "Bonus | streak {streak}"
    },
    "actives": {
      "invincible": "{name}: {seconds} s invincible",
      "slotToast": "{name} | {control} {n}",
      "stasis": "Time is frozen: you cannot move or use abilities.",
      "tip": "{name} | Lv {level} | active, {control} {n}",
      "shepherdHeal": "Heals {pct}% of Salvation.",
      "refuge": "Invincible for {seconds} s.",
      "sunstop": "Invulnerable and immobile for {seconds} s. Your weapons keep firing."
    },
    "billing": {
      "appOnly": "Purchases only work in the installed app.",
      "notCompleted": "Purchase not completed [{error}]",
      "cancelled": "Purchase cancelled.",
      "failed": "Could not complete the purchase. Try again.",
      "busy": "Wait for the previous operation to finish.",
      "restored": "Purchases restored!",
      "queryFail": "Could not reach Google Play right now. Check your connection and try again.",
      "alreadyActive": "Your purchases are already active on this device.",
      "none": "No purchases found on this account.",
      "verifyFail": "Could not verify your purchases right now."
    },
    "help": {
      "keys": {
        "move": {
          "title": "Move",
          "alt": "or arrow keys"
        },
        "aim": {
          "body": "Automatic: your weapons hit the nearest demon.",
          "note": "To aim with the mouse, turn on Manual mode in Settings and click."
        },
        "active": {
          "title": "Active ability",
          "note": "uses the selected ability | {keys} switch"
        },
        "space": "Space",
        "bless": {
          "title": "Choose a blessing",
          "note": "or click the card | Banish removes an option for this run and Skip continues without choosing; both have limited uses."
        }
      },
      "aim": {
        "title": "Aim and attack"
      },
      "pause": "Pause",
      "touch": {
        "move": {
          "body": "Drag your finger on the {side} of the screen."
        },
        "aim": {
          "title": "Aim and fire",
          "body": "Drag on the {side}: your weapon aims and fires where you drag. A tap fires forward.",
          "note": "In Settings, Attack can be Automatic (tap anywhere to move)."
        },
        "acts": {
          "title": "Active abilities",
          "body": "Tap the large buttons {side} of the screen, near your thumb."
        },
        "bless": {
          "title": "Blessings",
          "body": "At each level, tap the card you want. Use Banish to remove an option for this run or Skip to continue without choosing; both have limited uses."
        },
        "pause": {
          "body": "The {key} button in the top corner or the Android Back button."
        }
      },
      "objective": {
        "label": "Objective:",
        "body": "hold out until dawn (or, in the Eternal Vigil, survive as long as you can). Survive 10 minutes of night, defeat demons to earn Faith, pick a blessing at each level and beat the bosses to earn the Ark of the Covenant."
      },
      "gotIt": "Got it!",
      "side": {
        "right": "right side",
        "left": "left side"
      },
      "at": {
        "left": "on the left",
        "right": "on the right"
      },
      "joystick": {
        "fixed": "The joystick always stays in the same place: start your touch on it.",
        "floating": "The joystick appears where you touch."
      }
    },
    "dawn": {
      "title": "DAWN HAS COME",
      "line1": "Weeping may endure for a night,",
      "line2": "but joy cometh in the morning. Psalm 30:5"
    },
    "pause": {
      "title": "In prayer",
      "sub": "Game paused",
      "menu": "Menu",
      "soundOn": "Sound: on",
      "soundOff": "Sound: off"
    },
    "rarity": {
      "common": "Common",
      "uncommon": "Uncommon",
      "rare": "Rare",
      "legendary": "Legendary"
    },
    "prep": {
      "world": "World",
      "buyWorld": "Buy {name} | {price}",
      "startsWith": "Starts with:"
    },
    "content": {
      "worlds": {
        "0": {
          "n": "Valley of Elah",
          "d": "The field where it all begins."
        },
        "1": {
          "n": "Wilderness of Shur",
          "d": "Enemies 12% faster and 10% more frequent. +25% coins."
        },
        "2": {
          "n": "Valley of the Shadow",
          "d": "Enemies with 30% more health and 20% more frequent. +75% coins."
        },
        "3": {
          "n": "Bethlehem Under the Star",
          "d": "A cold night lights the way to Bethlehem. Follow the star, cross the snow-covered hills and resist the forces of darkness."
        }
      },
      "profile": {
        "enemies": {
          "imp": "Imp",
          "bat": "Demonic Bat",
          "shade": "Shade",
          "brute": "Brute",
          "bomber": "Explosive Demon",
          "wraith": "Demonic Wraith",
          "stalker": "Shadow Stalker",
          "fangbat": "Bloodthirsty Bat",
          "hexer": "Dark Hexer",
          "elite": "Mighty Demon",
          "scorp": "Scorpion of Shur",
          "umbra": "Creeping Shade",
          "plague_rat": "Plague Rat",
          "gelido": "Frost Spirit"
        },
        "bosses": {
          "legiao": "Legion",
          "belzebu": "Beelzebub",
          "abadom": "Abaddon",
          "leviata": "Leviathan",
          "dragao": "The Dragon"
        }
      },
      "gameplay": {
        "endTips": {
          "0": "Dodge the orange circles on the ground: they explode right after.",
          "1": "Cards you skip take longer to come back. Choose with your build in mind.",
          "2": "Bread of Life heals, Fire from Heaven clears the screen and Divine Shield protects you for 6 s.",
          "3": "Use your active ability before you are surrounded, not after.",
          "4": "Defeated bosses leave the Ark of the Covenant, which offers rarer cards.",
          "5": "Standing still lets the demons surround you. Always keep moving.",
          "6": "With low Salvation, defensive gifts (Helmet, Breastplate) are worth a lot.",
          "7": "Spend coins on the Treasures of the Kingdom: every upgrade applies to all runs.",
          "8": "Red lines on the ground are boss beams. Get off the line!",
          "9": "The Shoes of Peace help you escape the bosses."
        }
      },
      "events": {
        "christmas2026": {
          "name": "The Star of Bethlehem",
          "subtitle": "A Journey of Hope",
          "worldName": "Bethlehem Under the Star",
          "quests": {
            "q1": {
              "name": "On the Road to Bethlehem",
              "desc": "Complete a run in the Bethlehem Under the Star world."
            },
            "q2": {
              "name": "Shepherds' Vigil",
              "desc": "Defeat 3 bosses in the Bethlehem world, across multiple runs."
            },
            "q3": {
              "name": "The Star Guides Us",
              "desc": "Win a Dawn mode run in the Bethlehem world."
            }
          },
          "boss": {
            "name": "Herod",
            "sub": "The Usurper King — Matthew 2:16",
            "ref": "Matthew 2:3"
          }
        }
      },
      "actives": {
        "judgment": {
          "n": "Divine Judgment",
          "ref": "Psalm 96:13",
          "d": "A sacred wave that strikes and pushes back the demons.",
          "up": "Damage +35%, range +15 and cooldown −3 s"
        },
        "refuge": {
          "n": "Refuge of the Most High",
          "ref": "Psalm 91:1",
          "d": "Invincible for 5 s.",
          "up": "+1 s duration and cooldown −4 s"
        },
        "shepherd": {
          "n": "Blessing of the Shepherd",
          "ref": "Psalm 23:1",
          "d": "Heals 25% of Salvation.",
          "up": "Heal +5% and cooldown −3 s"
        },
        "dash": {
          "n": "Elijah's Run",
          "ref": "1 Kings 18:46",
          "d": "Dashes quickly in the direction you are moving and becomes briefly invulnerable.",
          "up": "Distance +20, invulnerability +0.1 s and cooldown −1 s"
        },
        "sunstop": {
          "n": "The Sun Stood Still",
          "ref": "Joshua 10:13",
          "d": "Time stands still: invulnerable for 3 s and immobile, but your weapons keep firing.",
          "up": "+0.25 s duration and cooldown −2 s"
        },
        "handsbattle": {
          "n": "Trained Hands",
          "ref": "Psalm 144:1",
          "d": "+100% attack speed for 5 s.",
          "up": "+0.5 s duration and cooldown −2 s"
        }
      },
      "passives": {
        "helmet": {
          "name": "Helmet of Salvation",
          "ref": "Ephesians 6:17",
          "desc": "+20 max Salvation and heals 20."
        },
        "belt": {
          "name": "Belt of Truth",
          "ref": "Ephesians 6:14",
          "desc": "+12% damage."
        },
        "breast": {
          "name": "Breastplate of Righteousness",
          "ref": "Ephesians 6:14",
          "desc": "+12% chance to block a hit (max 45%)."
        },
        "boots": {
          "name": "Shoes of Peace",
          "ref": "Ephesians 6:15",
          "desc": "+10% speed."
        },
        "grace": {
          "name": "Grace",
          "ref": "Ephesians 2:8",
          "desc": "+30% pickup range for Faith."
        },
        "hope": {
          "name": "Hope",
          "ref": "Romans 15:13",
          "desc": "Recovers Salvation gradually."
        },
        "wisdom": {
          "name": "Wisdom",
          "ref": "James 1:5",
          "desc": "+12% Faith gained."
        },
        "fasting": {
          "name": "Fasting",
          "ref": "Matthew 6:17",
          "desc": "Weapon cooldown 8% shorter."
        },
        "watch": {
          "name": "Watchtower",
          "ref": "Ezekiel 33:7",
          "desc": "+20% attack range."
        },
        "eagle": {
          "name": "Eagle's Wings",
          "ref": "Isaiah 40:31",
          "desc": "+15% attack range and +5% speed."
        },
        "fervor": {
          "name": "Fervor",
          "ref": "Romans 12:11",
          "desc": "+10% attack speed and faster projectiles."
        },
        "armadura": {
          "name": "Centurion's Armor",
          "ref": "Ephesians 6:13",
          "desc": "Reduces damage taken by 0.75 per level (max 3.75). Final damage never drops below 40% of the hit."
        },
        "coracao": {
          "name": "Heart of the Promise",
          "ref": "Psalm 73:26",
          "desc": "Increases max Salvation by 10% per level (max 50%). Does not restore current Salvation when acquired."
        },
        "incenso": {
          "name": "Sanctuary Incense",
          "ref": "Exodus 30:7-8",
          "desc": "Increases attack area by 7% per level (max 35%)."
        },
        "uncao": {
          "name": "Lasting Anointing",
          "ref": "1 Samuel 16:13",
          "desc": "Increases the duration of zones, snares and temporary weapon effects by 8% per level (max 40%)."
        },
        "paes": {
          "name": "Multiplied Loaves",
          "ref": "Mark 6:41-44",
          "desc": "Compatible weapons gain +1 projectile, beam, flame or summon per level. Max +2 units; does not duplicate melee hits."
        },
        "alegria": {
          "name": "Oil of Joy",
          "ref": "Psalm 45:7",
          "desc": "Increases luck by 5% per level, moderately improving card rarity and the chance of finding special items and crystals (max 25%)."
        },
        "provisao": {
          "name": "Provision Pouch",
          "ref": "Proverbs 3:9-10",
          "desc": "Increases coins received at the end of a run by 8% per level (max 40%)."
        },
        "provacao": {
          "name": "Seal of Trial",
          "ref": "James 1:2-4",
          "desc": "Increases demon health and spawn frequency by 3% per level, and their speed by 1.5%. Max +15% health and frequency, +7.5% speed."
        },
        "manto": {
          "name": "Mantle of Resurrection",
          "ref": "John 11:25",
          "desc": "Once per run, when taking a fatal hit, you return with 35% of max Salvation and 2.4 s of invulnerability."
        },
        "coroa": {
          "name": "Crown of the Priesthood",
          "ref": "Exodus 29:6",
          "desc": "Increases damage, projectile speed, area and duration by 3% per level. At level 5, demons gain +12% health and spawn 12% faster."
        }
      },
      "bosses": {
        "legiao": {
          "name": "Legion",
          "sub": "My name is Legion: for we are many. — Mark 5:9",
          "tip": "Keep moving in circles and get off the lines. Summoned demons vanish with a single hit.",
          "profileName": "Legion"
        },
        "belzebu": {
          "name": "Beelzebub",
          "sub": "The lord of the flies and prince of demons",
          "tip": "The fans are easy to dodge sideways. Watch out for the charge: it warns you first.",
          "profileName": "Beelzebub"
        },
        "abadom": {
          "name": "Abaddon",
          "sub": "The angel of the bottomless pit — Revelation 9:11",
          "tip": "Watch out for the teleport: he reappears near you. Stay away from the arena edges.",
          "profileName": "Abaddon"
        },
        "leviata": {
          "name": "Leviathan",
          "sub": "The monster of the deep — Job 41",
          "tip": "The beam warns with a red line. Step off the line and resume attacking.",
          "profileName": "Leviathan"
        },
        "dragao": {
          "name": "The Dragon",
          "sub": "That old serpent — Revelation 12",
          "tip": "The longest fight. Use all your active abilities and save Refuge for the beam.",
          "profileName": "The Dragon"
        },
        "patterns": {
          "ring": {
            "name": "Orb Ring",
            "desc": "A ring of orbs that spreads in all directions."
          },
          "cone": {
            "name": "Fan",
            "desc": "A fan of orbs aimed at you."
          },
          "dash": {
            "name": "Charge",
            "desc": "A line warns, then he charges at high speed."
          },
          "blink": {
            "name": "Teleport",
            "desc": "Vanishes and reappears near you, shooting."
          },
          "fire": {
            "name": "Flames",
            "desc": "Fire circles mark the ground and explode soon after."
          },
          "beam": {
            "name": "Beam",
            "desc": "A red warning line, then a continuous beam."
          },
          "spiral": {
            "name": "Spiral",
            "desc": "A spiral of orbs spinning for a few seconds."
          },
          "summon": {
            "name": "Summon",
            "desc": "Calls demons to help."
          }
        },
        "finalBoss": {
          "name": "Lucifer",
          "sub": "The Angel of Light who fell — Luke 10:18",
          "ref": "Isaiah 14:12-15 · Revelation 12:7-9",
          "profileName": "Lucifer",
          "forms": {
            "0": {
              "name": "The Angel of Light",
              "sub": "False perfection"
            },
            "1": {
              "name": "The Fallen Angel",
              "sub": "True nature"
            }
          },
          "tip": "Two forms, one health bar. In the first, dodge the rings and fans of light and take out the False Seraphim. At 50% he falls: run from the areas marked by Hellfire."
        },
        "finalPatterns": {
          "lx_halo": {
            "0": "Crown of Light",
            "1": "A ring of golden orbs expands, with gaps to pass through."
          },
          "lx_fan": {
            "0": "Radiant Fan",
            "1": "A cone burst of light orbs aimed at you."
          },
          "lx_blink": {
            "0": "Celestial Step",
            "1": "Vanishes and reappears near you with a warning, and fires a fan."
          },
          "lx_beam": {
            "0": "Beam of False Light",
            "1": "Aims a line on the ground and sweeps the golden beam after the warning."
          },
          "lx_summon": {
            "0": "Summon Angels of Light",
            "1": "Calls False Seraphim that shoot golden orbs."
          },
          "lx_hellfire": {
            "0": "Hellfire",
            "1": "Marks areas on the ground; they explode and stay as embers for a few seconds."
          },
          "lx_spiral": {
            "0": "Spiral of Darkness",
            "1": "A spiral of dark orbs spinning around him."
          },
          "lx_dash": {
            "0": "Fall of the Fallen",
            "1": "A straight-line charge after a red warning."
          },
          "lx_fan2": {
            "0": "Dark Fan",
            "1": "A wide, dense cone of dark orbs."
          },
          "lx_beam2": {
            "0": "Infernal Beam",
            "1": "Two crossed beams sweep the arena after the warning."
          },
          "lx_summon2": {
            "0": "Summon Demonic Wraiths",
            "1": "Calls Wraiths of the Abyss, fast and ethereal."
          }
        }
      },
      "demons": {
        "imp": {
          "profileName": "Imp",
          "library": {
            "name": "Imp",
            "ref": "Matthew 8:31",
            "desc": "A lesser spirit that circles around in an arc to surround you."
          },
          "libraryTip": "They come in swarms. Don't let them surround you."
        },
        "shade": {
          "profileName": "Shade",
          "library": {
            "name": "Shade",
            "ref": "Ephesians 6:12",
            "desc": "A power of darkness that undulates and floats."
          },
          "libraryTip": "They sway as they advance, which spoils your aim. Area weapons help."
        },
        "bat": {
          "profileName": "Demonic Bat",
          "library": {
            "name": "Demonic Bat",
            "ref": "Revelation 18:2",
            "desc": "Flies in a zigzag, in swarms."
          },
          "libraryTip": "Fast and fragile. They come in swarms: the Shield of Faith is great against them."
        },
        "wraith": {
          "profileName": "Demonic Wraith",
          "library": {
            "name": "Demonic Wraith",
            "ref": "Ephesians 6:12",
            "desc": "An incorporeal spirit that vanishes and reappears near you, after a warning."
          },
          "libraryTip": "It passes through you without pushing. When it blinks, step away from the blue circle before it appears."
        },
        "stalker": {
          "profileName": "Shadow Stalker",
          "library": {
            "name": "Shadow Stalker",
            "ref": "1 Peter 5:8",
            "desc": "A beast of darkness that crouches, aims and charges at high speed. It is exposed right after."
          },
          "libraryTip": "When it crouches and a red line appears, dodge sideways. After the charge it stands still: that is your chance to attack."
        },
        "brute": {
          "profileName": "Brute",
          "library": {
            "name": "Brute",
            "ref": "Mark 5:3-4",
            "desc": "Slow and tough; no one could bind him. Hurls red balls from afar."
          },
          "libraryTip": "Hurls red balls from afar. Dodge sideways, block with the Shield of Faith or get close and finish it."
        },
        "fangbat": {
          "profileName": "Bloodthirsty Bat",
          "library": {
            "name": "Bloodthirsty Bat",
            "ref": "Revelation 18:2",
            "desc": "Hovers and dives in a straight line at you."
          },
          "libraryTip": "The red line shows the dive. Step out of it and attack when it pulls back."
        },
        "bomber": {
          "profileName": "Explosive Demon",
          "library": {
            "name": "Explosive Demon",
            "ref": "Luke 8:33",
            "desc": "Explodes when it dies or touches you: hurts enemies and player within a radius of 46."
          },
          "libraryTip": "Kill it from afar: the explosion hurts you and the other demons."
        },
        "hexer": {
          "profileName": "Dark Hexer",
          "library": {
            "name": "Dark Hexer",
            "ref": "Deuteronomy 18:10",
            "desc": "Keeps its distance and casts a fan of dark orbs."
          },
          "libraryTip": "It stays far away and shoots in a fan. Close in fast or use long-range weapons."
        },
        "elite": {
          "profileName": "Mighty Demon",
          "library": {
            "name": "Mighty Demon",
            "ref": "Daniel 10:13",
            "desc": "Large; resists knockback (÷2.5). Drops large Faith, coins."
          },
          "libraryTip": "They resist knockback and drop large Faith, coins. Worth the risk."
        },
        "scorp": {
          "profileName": "Scorpion of Shur",
          "library": {
            "name": "Scorpion of Shur",
            "ref": "Deuteronomy 8:15",
            "desc": "Runs across the dunes and, when aiming, charges at high speed. Appears in packs during sandstorms."
          }
        },
        "umbra": {
          "profileName": "Creeping Shade",
          "library": {
            "name": "Creeping Shade",
            "ref": "Psalm 23:4",
            "desc": "Hides in the darkness and takes almost no damage away from light. Stay close to your light, or to luminous weapons, to really hurt it."
          }
        },
        "plague_rat": {
          "profileName": "Plague Rat",
          "library": {
            "name": "Plague Rat",
            "ref": "Plagues of Egypt",
            "desc": "A swift rodent that avoids direct confrontation and throws toxic flasks. Keep away from the green puddles to avoid continuous damage."
          },
          "libraryTip": "It backs off when you approach. Dodge the flask and leave the toxic puddle quickly."
        },
        "gelido": {
          "profileName": "Frost Spirit",
          "library": {
            "name": "Frost Spirit",
            "ref": "Job 38:29",
            "desc": "Glides leaving a trail of ice that slows you and, when destroyed, breaks into a frozen puddle. Appears on the cold nights of Bethlehem. Don't stand still on the ice."
          }
        },
        "angel_light": {
          "library": {
            "name": "False Seraph",
            "ref": "2 Corinthians 11:14",
            "desc": "A creature of false light summoned by Lucifer. Keeps its distance and fires fans of golden orbs. It looks like a faithful angel, but serves the deceiver: not everything that shines comes from God."
          },
          "libraryTip": "They keep their distance and shoot fans of golden orbs. Take them out with ranged weapons or rush them; they only appear in Lucifer's first form."
        },
        "abyss_spectre": {
          "library": {
            "name": "Wraith of the Abyss",
            "ref": "Ephesians 6:12",
            "desc": "A hungry shadow summoned by the fallen Lucifer. Becomes ethereal and very fast for moments as it approaches. Take them out before they surround you."
          },
          "libraryTip": "They are fast and turn ethereal as they approach. Don't let them pile up: use area attacks while dodging the Hellfire marks."
        },
        "movement": {
          "chase": "Chases in a straight line",
          "wave": "Advances in waves",
          "swoop": "Flies in a zigzag",
          "kite": "Keeps its distance"
        },
        "abilityText": {
          "flank": "Circles in an arc to surround you",
          "fuse": "Speeds up when it gets close",
          "phase": "Turns ethereal and faster for moments",
          "blink": "Vanishes and reappears near you (warns first)",
          "dash": "Crouches, aims and charges at high speed; exposed afterwards",
          "dive": "Hovering, dives in a straight line at you",
          "cast": "Keeps its distance and shoots a fan of orbs",
          "poison_flask": "Keeps its distance and throws a flask that leaves a poison puddle",
          "stomp": "Stomp on an area marked on the ground",
          "nova": "Releases a ring of orbs in all directions",
          "frost_trail": "Glides leaving a trail of ice that slows you; on death, leaves a frozen puddle"
        }
      },
      "weapons": {
        "sword": {
          "name": "Sword of the Word",
          "ref": "Hebrews 4:12",
          "desc": "Hurls swords of light in a straight line at the nearest enemy.",
          "up": {
            "0": {
              "d": "+4 damage"
            },
            "1": {
              "d": "+40 range"
            },
            "2": {
              "d": "Cooldown 20% shorter"
            },
            "3": {
              "d": "+6 damage"
            },
            "4": {
              "d": "The sword pierces 1 enemy"
            }
          }
        },
        "aura": {
          "name": "Aura of Prayer",
          "ref": "1 Thessalonians 5:17",
          "desc": "A sacred circle that hurts and slows nearby demons.",
          "up": {
            "0": {
              "d": "+10 radius"
            },
            "1": {
              "d": "+2 damage"
            },
            "2": {
              "d": "+12 radius"
            },
            "3": {
              "d": "+3 damage and stronger slow"
            },
            "4": {
              "d": "Pulses faster and +12 radius"
            }
          }
        },
        "jawbone": {
          "name": "Donkey's Jawbone",
          "ref": "Judges 15:15",
          "desc": "A heavy swing in an arc that pushes enemies back.",
          "up": {
            "0": {
              "d": "+5 damage"
            },
            "1": {
              "d": "+8 range"
            },
            "2": {
              "d": "Cooldown 20% shorter"
            },
            "3": {
              "d": "+7 damage"
            },
            "4": {
              "d": "Also strikes backward"
            }
          }
        },
        "scepter": {
          "name": "Scepter of Courage",
          "ref": "Esther 5:2",
          "desc": "Bolts of courage fall from the sky onto enemies.",
          "up": {
            "0": {
              "d": "+1 bolt"
            },
            "1": {
              "d": "+3 damage"
            },
            "2": {
              "d": "+1 bolt"
            },
            "3": {
              "d": "Cooldown 20% shorter"
            },
            "4": {
              "d": "+1 bolt and +4 damage"
            }
          }
        },
        "jars": {
          "name": "Gideon's Jars",
          "ref": "Judges 7:20",
          "desc": "Jars shatter and leave a light on the ground that hurts and hinders demons.",
          "up": {
            "0": {
              "d": "+1 jar"
            },
            "1": {
              "d": "+1 damage"
            },
            "2": {
              "d": "+8 radius"
            },
            "3": {
              "d": "+1 jar"
            },
            "4": {
              "d": "+1.5 s duration and +1 damage"
            }
          }
        },
        "net": {
          "name": "Peter's Net",
          "ref": "John 21:6",
          "desc": "Casts a net over the largest group of demons, pins them in place and leaves them vulnerable.",
          "up": {
            "0": {
              "d": "+8 radius"
            },
            "1": {
              "d": "+0.5 s of entrapment"
            },
            "2": {
              "d": "Cooldown 20% shorter"
            },
            "3": {
              "d": "+5 damage"
            },
            "4": {
              "d": "+10 radius and +0.5 s of entrapment"
            }
          }
        },
        "staff": {
          "name": "Staff of Moses",
          "ref": "Exodus 14:21",
          "desc": "Opens a wall of water that advances, pushes demons aside and wipes out enemy projectiles.",
          "up": {
            "0": {
              "d": "+14 width"
            },
            "1": {
              "d": "+4 damage"
            },
            "2": {
              "d": "Cooldown 20% shorter"
            },
            "3": {
              "d": "A second wall follows the first"
            },
            "4": {
              "d": "+6 damage and +18 width"
            }
          }
        },
        "covenant_bow": {
          "name": "Covenant Bow",
          "ref": "1 Samuel 20:20",
          "desc": "Fires a swift, piercing arrow at the nearest demon. Every 5th arrow, the Signal Arrow pierces all enemies.",
          "up": {
            "0": {
              "d": "+2 damage"
            },
            "1": {
              "d": "Arrows pierce +1 enemy"
            },
            "2": {
              "d": "Cooldown 12% shorter"
            },
            "3": {
              "d": "Arrows 20% faster"
            },
            "4": {
              "d": "+3 damage and cooldown 10% shorter"
            }
          }
        },
        "trumpet": {
          "name": "Trumpet of Jericho",
          "ref": "Joshua 6",
          "desc": "A sound wave that pushes and hurts everything around you.",
          "up": {
            "0": {
              "d": "+25 range"
            },
            "1": {
              "d": "+6 damage"
            },
            "2": {
              "d": "Cooldown 20% shorter"
            },
            "3": {
              "d": "+25 range"
            },
            "4": {
              "d": "+10 damage and more knockback"
            }
          }
        },
        "menorah": {
          "name": "Menorah",
          "ref": "Exodus 25:31",
          "desc": "Orbs of light, like the lamp's flames, spin around you and burn everything they touch.",
          "up": {
            "0": {
              "d": "+1 orb of light"
            },
            "1": {
              "d": "+2 damage"
            },
            "2": {
              "d": "+20 range"
            },
            "3": {
              "d": "+1 orb of light"
            },
            "4": {
              "d": "+1 orb of light and +2 damage"
            }
          }
        },
        "hellfire": {
          "name": "Hellfire",
          "ref": "Jude 1:6",
          "desc": "Iron chains wrapped in flames lash out from you, bind the nearest demons, pull them close and leave them burning.",
          "up": {
            "0": {
              "d": "+1 chain"
            },
            "1": {
              "d": "+20 range"
            },
            "2": {
              "d": "+4 damage"
            },
            "3": {
              "d": "Cooldown 15% shorter"
            },
            "4": {
              "d": "+1 chain and stronger pull"
            }
          }
        },
        "sling": {
          "name": "David's Sling",
          "ref": "1 Samuel 17",
          "desc": "Hurls stones at the nearest enemy.",
          "up": {
            "0": {
              "d": "+1 stone"
            },
            "1": {
              "d": "+2 damage"
            },
            "2": {
              "d": "+1 stone"
            },
            "3": {
              "d": "Stones pierce +1 enemy"
            },
            "4": {
              "d": "+1 stone and cooldown 20% shorter"
            }
          }
        },
        "shield": {
          "name": "Shield of Faith",
          "ref": "Ephesians 6:16",
          "desc": "Shields spin around you and block enemy darts.",
          "up": {
            "0": {
              "d": "+1 shield"
            },
            "1": {
              "d": "+3 damage"
            },
            "2": {
              "d": "+1 shield"
            },
            "3": {
              "d": "Spins faster"
            },
            "4": {
              "d": "+1 shield and +4 range"
            }
          }
        },
        "dove": {
          "name": "Dove of the Spirit",
          "ref": "Matthew 3:16",
          "desc": "Doves chase and strike enemies.",
          "up": {
            "0": {
              "d": "+1 dove"
            },
            "1": {
              "d": "+3 damage"
            },
            "2": {
              "d": "+1 dove"
            },
            "3": {
              "d": "Cooldown 20% shorter"
            },
            "4": {
              "d": "+1 dove and +4 damage"
            }
          }
        },
        "fire": {
          "name": "Fire of Pentecost",
          "ref": "Acts 2:3",
          "desc": "Tongues of fire descend upon enemies.",
          "up": {
            "0": {
              "d": "+1 flame"
            },
            "1": {
              "d": "+8 radius"
            },
            "2": {
              "d": "+5 damage"
            },
            "3": {
              "d": "+1 flame"
            },
            "4": {
              "d": "Cooldown 20% shorter"
            }
          }
        },
        "angels": {
          "name": "Guardian Angels",
          "ref": "Psalm 91:11",
          "desc": "Angels orbit you and hurt the demons that come near.",
          "up": {
            "0": {
              "d": "+1 angel"
            },
            "1": {
              "d": "+2 damage"
            },
            "2": {
              "d": "Orbit 25% faster"
            },
            "3": {
              "d": "+1 angel"
            },
            "4": {
              "d": "+1 angel and wider orbit (+8)"
            }
          }
        },
        "axe": {
          "name": "Elisha's Axe",
          "ref": "2 Kings 6:6",
          "desc": "An axe that goes and returns like a boomerang, hurting everyone along the way.",
          "up": {
            "0": {
              "d": "+1 axe"
            },
            "1": {
              "d": "+4 damage"
            },
            "2": {
              "d": "+30 range"
            },
            "3": {
              "d": "Cooldown 20% shorter"
            },
            "4": {
              "d": "+1 axe and +4 damage"
            }
          }
        },
        "firewall": {
          "name": "Wall of Fire",
          "ref": "Zechariah 2:5",
          "desc": "A ring of sacred fire expands around you and then returns, hurting and slowing demons. The farther from the center, the greater the damage.",
          "up": {
            "0": {
              "d": "+16 max range"
            },
            "1": {
              "d": "+3 damage"
            },
            "2": {
              "d": "Cooldown 15% shorter"
            },
            "3": {
              "d": "+16 max range and stronger slow"
            },
            "4": {
              "d": "+1 ring of fire and +4 damage"
            }
          }
        },
        "raven": {
          "name": "Black Raven",
          "ref": "1 Kings 17:6",
          "desc": "A raven hunts the strongest demon in range, pierces through enemies and returns to you, hurting again on the way back. One that returns with prey brings bread that restores Salvation.",
          "up": {
            "0": {
              "d": "+1 raven"
            },
            "1": {
              "d": "+3 damage"
            },
            "2": {
              "d": "+30 range"
            },
            "3": {
              "d": "Cooldown 15% shorter"
            },
            "4": {
              "d": "+1 raven, +3 damage and pierces +1 enemy"
            }
          }
        },
        "whip": {
          "name": "Whip of Cords",
          "ref": "John 2:15",
          "desc": "Cracks in a long line at the nearest demon and, right after, to the opposite side, hurting everyone in the way. Anyone hit 3 times is driven out: thrown back, stunned and takes double damage.",
          "up": {
            "0": {
              "d": "+2 damage"
            },
            "1": {
              "d": "+18 range"
            },
            "2": {
              "d": "Cooldown 15% shorter"
            },
            "3": {
              "d": "+1 lash (side strike)"
            },
            "4": {
              "d": "+3 damage and +18 range"
            }
          }
        },
        "isaiah_scroll": {
          "name": "Scroll of Isaiah",
          "desc": "Hurls a scroll at the nearest demon. It flies leaving leaves of the Word along its path and pierces the first enemy.",
          "up": {
            "0": {
              "d": "+2 damage"
            },
            "1": {
              "d": "+1 scroll"
            },
            "2": {
              "d": "Cooldown 12% shorter"
            },
            "3": {
              "d": "Scrolls pierce +1 enemy"
            },
            "4": {
              "d": "+1 scroll and +2 damage"
            }
          },
          "ref": "Acts 8:30-35"
        }
      },
      "achievements": {
        "entries": {
          "k25": {
            "name": "First Steps",
            "desc": "Defeat 25 demons in a single run"
          },
          "k100": {
            "name": "Centurion",
            "desc": "Defeat 100 demons in a single run"
          },
          "k300": {
            "name": "Gideon",
            "desc": "Defeat 300 demons in a single run"
          },
          "k500": {
            "name": "Joshua",
            "desc": "Defeat 500 demons in a single run"
          },
          "k1000": {
            "name": "Army of the Lord",
            "desc": "Defeat 1000 demons in a single run"
          },
          "k2000": {
            "name": "Legion of Angels",
            "desc": "Defeat 2000 demons in a single run"
          },
          "t1": {
            "name": "Persevering",
            "desc": "Survive until 1:00"
          },
          "t3": {
            "name": "Steadfast",
            "desc": "Survive until 3:00"
          },
          "t5": {
            "name": "Resilient",
            "desc": "Survive until 5:00"
          },
          "t8": {
            "name": "Final Hour",
            "desc": "Reach the Final Hour (8:00)"
          },
          "t10": {
            "name": "Dawn Has Come!",
            "desc": "Hold out until dawn (10:00)"
          },
          "vig15": {
            "name": "Sentinel of the Night",
            "desc": "Survive 15:00 in the Eternal Vigil"
          },
          "vig20": {
            "name": "Tireless Watchman",
            "desc": "Survive 20:00 in the Eternal Vigil"
          },
          "lucifer": {
            "name": "The Adversary's Fall",
            "desc": "Defeat Lucifer in both forms in the Eternal Vigil"
          },
          "b1": {
            "name": "Goliath Has Fallen!",
            "desc": "Defeat the first boss, Legion"
          },
          "b2": {
            "name": "Scattered Flies",
            "desc": "Defeat Beelzebub"
          },
          "b3": {
            "name": "Angel of the Abyss",
            "desc": "Defeat Abaddon"
          },
          "b4": {
            "name": "Leviathan Vanquished",
            "desc": "Defeat Leviathan"
          },
          "b5": {
            "name": "Dragon Vanquished",
            "desc": "Defeat The Dragon"
          },
          "l10": {
            "name": "Growing Faith",
            "desc": "Reach level 10 in a run"
          },
          "l20": {
            "name": "Unshakable Faith",
            "desc": "Reach level 20 in a run"
          },
          "l30": {
            "name": "Faith That Moves Mountains",
            "desc": "Reach level 30 in a run"
          },
          "w4": {
            "name": "Arsenal of Faith",
            "desc": "Have 4 weapons at the same time"
          },
          "p4": {
            "name": "Armor of God",
            "desc": "Have 4 gifts at the same time"
          },
          "a3": {
            "name": "Master of Abilities",
            "desc": "Fill all active ability slots (2 in Dawn, 3 in the Vigil)"
          },
          "wmax": {
            "name": "Weapon Master",
            "desc": "Take a weapon to its maximum level"
          },
          "ark": {
            "name": "Ark of the Covenant",
            "desc": "Open your first Ark of the Covenant"
          },
          "tree": {
            "name": "Narrow Path",
            "desc": "Complete the mastery of an evolution path"
          },
          "evo1": {
            "name": "Transfigured",
            "desc": "Awaken a Supreme Evolution"
          },
          "h1": {
            "name": "New Companion",
            "desc": "Unlock a hero"
          },
          "h3": {
            "name": "Band of Faith",
            "desc": "Unlock 3 heroes"
          },
          "h5": {
            "name": "All the Heroes",
            "desc": "Unlock all {n} extra heroes"
          },
          "whero3": {
            "name": "Victory of Many",
            "desc": "Win with 3 different heroes"
          },
          "mast": {
            "name": "Full Mastery",
            "desc": "Survive 10:00 with 6 different heroes"
          },
          "ww2": {
            "name": "Pilgrim of the Wilderness",
            "desc": "Reach 3:00 in the Wilderness of Shur"
          },
          "ww3": {
            "name": "Light in the Valley",
            "desc": "Win in the Valley of the Shadow"
          },
          "d1": {
            "name": "Challenge Accepted",
            "desc": "Complete a Daily Challenge"
          },
          "d3": {
            "name": "Consistency",
            "desc": "Complete the Daily Challenge 3 days in a row"
          },
          "d7": {
            "name": "Week of Faith",
            "desc": "Complete the Daily Challenge 7 days in a row"
          },
          "c1": {
            "name": "First Offering",
            "desc": "Choose your first Kingdom Rune"
          },
          "c10": {
            "name": "Paying the Vow",
            "desc": "Complete a branch of Kingdom Runes"
          },
          "c100": {
            "name": "Faithful Tither",
            "desc": "Accumulate 10,000 coins over the journey"
          },
          "c1000": {
            "name": "Treasure in Heaven",
            "desc": "Have 1000 coins saved"
          },
          "cmax": {
            "name": "Complete Offerings",
            "desc": "Complete all 3 branches of Kingdom Runes"
          },
          "rev": {
            "name": "Second Chance",
            "desc": "Revive once in a run"
          },
          "prova": {
            "name": "Tested",
            "desc": "Reach 5:00 with the Seal of Trial at max level"
          },
          "fast": {
            "name": "Fasting and Prayer",
            "desc": "Reach 5:00 using only the starting weapon"
          },
          "nodmg": {
            "name": "Untouchable",
            "desc": "Reach 2:00 without taking any damage"
          },
          "mend": {
            "name": "Humility",
            "desc": "Reach 3:00 with the Beggar of Bethesda"
          },
          "r25": {
            "name": "Dedication",
            "desc": "Play 25 runs"
          },
          "r100": {
            "name": "Veteran of Faith",
            "desc": "Play 100 runs"
          }
        },
        "sections": {
          "k25": "COMBAT",
          "t1": "TIME",
          "vig15": "ETERNAL VIGIL",
          "b1": "BOSSES",
          "l10": "FAITH LEVEL",
          "w4": "BUILD",
          "h1": "HEROES",
          "ww2": "WORLDS",
          "d1": "DAILY CHALLENGE",
          "c1": "TREASURES",
          "rev": "CHALLENGES",
          "r25": "JOURNEY"
        }
      },
      "heroes": {
        "davi": {
          "name": "David",
          "role": "Shepherd",
          "bonus": "+10% damage · 30% larger pickup range",
          "profile": {
            "grace": {
              "n": "Attentive Shepherd",
              "d": "Recovers 10 Salvation every 25 s."
            },
            "perks": {
              "0": {
                "name": "Fortified",
                "desc": "+10 max Salvation"
              },
              "1": {
                "name": "Steady Aim",
                "desc": "+8% damage"
              },
              "2": {
                "name": "King of Israel",
                "desc": "+10% Faith gained"
              }
            }
          },
          "power": {
            "n": "Smooth Stone",
            "d": "Every 5th stone from the Sling deals triple damage and pierces more enemies."
          }
        },
        "paulo": {
          "name": "Paul",
          "role": "Apostle",
          "bonus": "+15% damage",
          "profile": {
            "grace": {
              "n": "Steadfast Armor",
              "d": "+8% chance to block hits."
            },
            "perks": {
              "0": {
                "name": "Fortified",
                "desc": "+10 max Salvation"
              },
              "1": {
                "name": "Sharpened Word",
                "desc": "+8% damage"
              },
              "2": {
                "name": "Finished Course",
                "desc": "+5% speed"
              }
            },
            "gr": "+8% chance to block hits.",
            "role": "Apostle"
          },
          "power": {
            "n": "Broken Chains",
            "d": "When hit or when you block, releases a tremor that pushes demons back and builds Zeal: +6% damage per stack (up to 5, for 6 s)."
          }
        },
        "debora": {
          "name": "Deborah",
          "role": "Judge and prophetess",
          "bonus": "+10% Faith gained · −5% damage",
          "profile": {
            "grace": {
              "n": "Light of the Prophetess",
              "d": "+15% weapon area."
            },
            "perks": {
              "0": {
                "name": "Fortified",
                "desc": "+10 max Salvation"
              },
              "1": {
                "name": "Discernment",
                "desc": "+8% Faith gained"
              },
              "2": {
                "name": "Mother in Israel",
                "desc": "+10% pickup range"
              }
            },
            "gr": "+15% weapon area.",
            "role": "Judge and prophetess"
          },
          "power": {
            "n": "Verdict of the Palm",
            "d": "Demons that stay near you for 1.2 s are judged and take +30% damage from all sources. Every 40 s, the Song of Deborah draws all the Faith on the map to you."
          }
        },
        "sansao": {
          "name": "Samson",
          "role": "Judge",
          "bonus": "Hits push 60% farther · −5% damage",
          "profile": {
            "grace": {
              "n": "Samson's Strength",
              "d": "Hits push 60% farther."
            },
            "perks": {
              "0": {
                "name": "Nazirite",
                "desc": "+10 max Salvation"
              },
              "1": {
                "name": "Heavy Jawbone",
                "desc": "+8% damage"
              },
              "2": {
                "name": "Shaken Pillars",
                "desc": "+10% pickup range"
              }
            },
            "gr": "Hits push 60% farther.",
            "role": "Judge",
            "quest": "Defeat 500 enemies in a single run"
          },
          "power": {
            "n": "Nazirite Fury",
            "d": "Taking damage and defeating demons fills Fury. When full, the ground shakes around you and you deal +40% damage for 8 s."
          }
        },
        "ester": {
          "name": "Esther",
          "role": "Queen",
          "bonus": "Divine Shield every 60 s",
          "profile": {
            "grace": {
              "n": "Queen's Courage",
              "d": "Divine Shield for 6 s every 60 s."
            },
            "perks": {
              "0": {
                "name": "Favor of the King",
                "desc": "+10 max Salvation"
              },
              "1": {
                "name": "Three-Day Fast",
                "desc": "+8% Faith gained"
              },
              "2": {
                "name": "For Such a Time",
                "desc": "+5% speed"
              }
            },
            "gr": "Divine Shield for 6 s every 60 s.",
            "role": "Queen",
            "quest": "Survive until 5:00"
          },
          "power": {
            "n": "Royal Decree",
            "d": "When the Divine Shield activates (every 60 s), a decree paralyzes nearby demons for 2 s and draws in coins."
          }
        },
        "elias": {
          "name": "Elijah",
          "role": "Prophet",
          "bonus": "Fire of Pentecost already at level 2 · +10% damage",
          "profile": {
            "grace": {
              "n": "Burning Zeal",
              "d": "+12% damage."
            },
            "perks": {
              "0": {
                "name": "Fortified",
                "desc": "+10 max Salvation"
              },
              "1": {
                "name": "Still Small Voice",
                "desc": "+8% Faith gained"
              },
              "2": {
                "name": "Chariot of Fire",
                "desc": "+5% speed"
              }
            },
            "gr": "+12% damage.",
            "role": "Prophet",
            "startWeapon": "Fire of Pentecost (Lv 2)",
            "quest": "Defeat 3 bosses"
          },
          "power": {
            "n": "Fire from Heaven",
            "d": "Every 18 s, fire from heaven falls on the strongest nearby demons and leaves them burning."
          }
        },
        "mendigo": {
          "name": "Beggar of Bethesda",
          "role": "Challenge hero",
          "bonus": "None (−25% damage, −25% Faith, −20% speed)",
          "profile": {
            "role": "Challenge hero"
          }
        },
        "gideao": {
          "name": "Gideon",
          "role": "Judge",
          "bonus": "One more weapon slot (5 total)",
          "profile": {
            "grace": {
              "n": "Few and Strong",
              "d": "One more weapon slot (5 total), but you start with less Salvation."
            },
            "perks": {
              "0": {
                "name": "Chosen",
                "desc": "+10 max Salvation"
              },
              "1": {
                "name": "Sword of the Lord",
                "desc": "+8% damage"
              },
              "2": {
                "name": "Three Hundred Men",
                "desc": "+10% pickup range"
              }
            },
            "gr": "One more weapon slot, but you start with less Salvation.",
            "role": "Judge"
          },
          "power": {
            "n": "Light of the Three Hundred",
            "d": "The lights from the jars last 25% longer and have 10% more area."
          }
        },
        "pedro": {
          "name": "Peter",
          "role": "Apostle",
          "bonus": "3 free blessing swaps per run",
          "profile": {
            "grace": {
              "n": "Fisherman's Courage",
              "d": "+10% pickup range."
            },
            "perks": {
              "0": {
                "name": "Rock",
                "desc": "+10 max Salvation"
              },
              "1": {
                "name": "Nets on the Right Side",
                "desc": "+8% damage"
              },
              "2": {
                "name": "Fisher of Men",
                "desc": "+8% Faith gained"
              }
            },
            "gr": "+10% pickup range.",
            "role": "Apostle"
          },
          "power": {
            "n": "Keys of the Kingdom",
            "d": "Three free blessing swaps per run, no ad needed."
          }
        },
        "moises": {
          "name": "Moses",
          "role": "Prophet and deliverer",
          "bonus": "The waters part every 40 s · −5% damage",
          "profile": {
            "grace": {
              "n": "Wisdom of Years",
              "d": "+12% Faith gained."
            },
            "perks": {
              "0": {
                "name": "Deliverer",
                "desc": "+10 max Salvation"
              },
              "1": {
                "name": "Outstretched Hand",
                "desc": "+8% damage"
              },
              "2": {
                "name": "Promised Land",
                "desc": "+5% speed"
              }
            },
            "gr": "+12% Faith gained.",
            "role": "Prophet and deliverer"
          },
          "power": {
            "n": "Waters That Part",
            "d": "Every 40 s the waters part around you: they push demons away, slow them and protect you for 1 s."
          }
        },
        "jonathan": {
          "name": "Jonathan",
          "role": "The Covenant Archer",
          "bonus": "115% attack speed · 12% critical · 8% luck",
          "profile": {
            "grace": {
              "n": "Archer's Gaze",
              "d": "+15% projectile speed."
            },
            "perks": {
              "0": {
                "name": "Steadfast Covenant",
                "desc": "+10 max Salvation"
              },
              "1": {
                "name": "Precise Aim",
                "desc": "+8% damage"
              },
              "2": {
                "name": "Unbreakable Bond",
                "desc": "+10% Faith gained"
              }
            },
            "gr": "+15% projectile speed.",
            "role": "The Covenant Archer"
          },
          "power": {
            "n": "Signal Arrow",
            "d": "Every 5th arrow, the Signal Arrow pierces all enemies. On hitting a boss or reaching maximum distance, it creates a sacred zone for 3 s. Inside it: +15% critical chance and +20% attack range. The Supreme Evolution amplifies the Signal Arrow."
          }
        },
        "josue": {
          "name": "Joshua",
          "role": "Captain of the Lord's Army",
          "bonus": "Trumpet of Jericho at the start · +10% weapon area",
          "profile": {
            "grace": {
              "n": "Be Strong and Courageous",
              "d": "+10% weapon area."
            },
            "perks": {
              "0": {
                "name": "Steadfast Captain",
                "desc": "+10 max Salvation"
              },
              "1": {
                "name": "Mighty Blast",
                "desc": "+8% damage"
              },
              "2": {
                "name": "Seven Laps",
                "desc": "+5% speed"
              }
            },
            "gr": "+10% weapon area.",
            "role": "Captain of the Lord's Army"
          },
          "power": {
            "n": "March of Jericho",
            "d": "While you move, the march advances. Every 7 s of marching the people shout and the wall falls: a sacred wave hurts, pushes and stuns the demons around you and wipes out enemy projectiles. While standing still, the march does not advance. If you have the Trumpet of Jericho, it fires together."
          }
        },
        "baltasar": {
          "name": "Balthazar",
          "role": "Magus of the East",
          "bonus": "Menorah at the start · 20% larger pickup range · +10% Faith gained",
          "profile": {
            "grace": {
              "n": "Guided by the Star",
              "d": "+15% pickup range."
            },
            "perks": {
              "0": {
                "name": "Gift of Gold",
                "desc": "+10% Faith gained"
              },
              "1": {
                "name": "Gift of Frankincense",
                "desc": "+8% damage"
              },
              "2": {
                "name": "Gift of Myrrh",
                "desc": "+12 max Salvation"
              }
            },
            "gr": "+15% pickup range.",
            "role": "Magus of the East"
          },
          "power": {
            "n": "Gifts of the East",
            "d": "Every 12 s the star brings a gift, in a cycle. Gold: draws in all the Faith and coins on the map and makes coins rain. Frankincense: heals 10% of Salvation and purifies nearby demons. Myrrh: protects you for 2.5 s."
          }
        },
        "lucifer": {
          "name": "Lucifer",
          "role": "The Fallen Angel",
          "bonus": "Hellfire at the start · changes form depending on Salvation",
          "profile": {
            "grace": {
              "n": "Deceptive Glow",
              "d": "+12% damage."
            },
            "perks": {
              "0": {
                "name": "Captivating Light",
                "desc": "+10 max Salvation"
              },
              "1": {
                "name": "Serpent's Eloquence",
                "desc": "+8% Faith gained"
              },
              "2": {
                "name": "Burning Rebellion",
                "desc": "+8% damage"
              }
            },
            "gr": "+12% damage.",
            "role": "The Fallen Angel",
            "unlockHint": "Defeat Lucifer in the Eternal Vigil (30:00)."
          },
          "power": {
            "n": "Fall and Redemption",
            "d": "Below 50% Salvation you fall: you become the Fallen Angel, with +30% damage and 15% shorter cooldown, but no regeneration. When you recover above 70%, you return as the Angel of Light, who regenerates Salvation gradually."
          }
        },
        "felipe": {
          "name": "Philip",
          "role": "Evangelist of the Road",
          "bonus": "Starts with the Scroll of Isaiah · +8% speed · Caught away by the Spirit every 30 s",
          "profile": {
            "grace": {
              "n": "Arise and Go",
              "d": "+8% movement speed."
            },
            "perks": {
              "0": {
                "name": "Do You Understand What You Read?",
                "desc": "+8% damage"
              },
              "1": {
                "name": "Here Is Water",
                "desc": "+10 max Salvation"
              },
              "2": {
                "name": "Joy on the Way",
                "desc": "+10% Faith gained"
              }
            },
            "role": "Evangelist of the Road",
            "gr": "+8% movement speed."
          },
          "power": {
            "n": "Caught Away by the Spirit",
            "d": "Every 30 s the Spirit of the Lord carries you away, as it did Philip, to a safe spot on the map, far from the demons. A light warns you 1.5 s before. On arrival, a burst of light hurts and pushes back nearby demons, you are protected for 1.5 s, and the Scroll of Isaiah fires at once."
          }
        }
      },
      "library": {
        "categories": {
          "sling": "Attack",
          "sword": "Attack",
          "aura": "Control",
          "shield": "Defense",
          "dove": "Attack",
          "trumpet": "Control",
          "fire": "Area",
          "jawbone": "Attack",
          "scepter": "Area",
          "angels": "Defense",
          "helmet": "Defense",
          "belt": "Attack",
          "breast": "Defense",
          "boots": "Mobility",
          "grace": "Collection",
          "hope": "Defense",
          "wisdom": "Progression",
          "fasting": "Attack",
          "watch": "Reach",
          "eagle": "Reach",
          "judgment": "Emergency",
          "refuge": "Defense",
          "shepherd": "Healing",
          "staff": "Control",
          "axe": "Attack",
          "jars": "Area",
          "net": "Control",
          "menorah": "Defense",
          "firewall": "Area",
          "dash": "Mobility",
          "fervor": "Attack",
          "armadura": "Defense",
          "coracao": "Defense",
          "incenso": "Area",
          "uncao": "Control",
          "paes": "Attack",
          "alegria": "Progression",
          "provisao": "Economy",
          "provacao": "Challenge",
          "manto": "Defense",
          "coroa": "Balance",
          "covenant_bow": "Attack",
          "raven": "Attack",
          "sunstop": "Defense",
          "handsbattle": "Attack",
          "whip": "Attack",
          "hellfire": "Control",
          "isaiah_scroll": "Attack"
        },
        "tips": {
          "sling": "Good against small groups at a distance. At level 6, choose a tree: area impact, piercing or homing aim; then unlock a mastery.",
          "sword": "Aims by itself at the nearest enemy and flies in a straight line. With piercing, it goes through several aligned enemies.",
          "aura": "Constant damage around you that slows the demons. Pairs well with the Shoes of Peace.",
          "shield": "Blocks projectiles and hurts anything that touches it. Strong against bats and bosses that shoot orbs.",
          "angels": "Angels orbit you and hurt anything that gets close. At max level, choose Squadron, Swords of Fire or Cover of Wings.",
          "dove": "Chases the target by itself. Useful for fleeing while still dealing damage.",
          "raven": "Goes out and back, hurting on both passes. Prefers the strongest nearby demon, great against elites and bosses. Each return with prey brings bread that heals.",
          "trumpet": "Pushes the crowd back and hurts everything around you. A lifesaver when you are surrounded.",
          "fire": "Flames fall in an area after a warning. Excellent against brutes and slow enemies.",
          "jawbone": "A heavy blow that pushes. Ideal for Samson to keep the demons away.",
          "scepter": "Bolts on random enemies on screen. Very good against scattered hordes.",
          "helmet": "More max Salvation and an instant heal. A good choice when health is low.",
          "belt": "Increases the damage of all weapons. The more weapons you have, the more it is worth.",
          "breast": "A chance to block an entire hit. Stacks up to 45%.",
          "boots": "More speed to dodge. Essential against bosses.",
          "grace": "Collects Faith from farther away and speeds up your leveling.",
          "hope": "Recovers Salvation gradually; improves with each level.",
          "wisdom": "More Faith per crystal. Speeds up all of your evolution.",
          "fasting": "All weapons recharge faster.",
          "watch": "Increases attack range. Aimed weapons hit from farther away.",
          "eagle": "Attack range and speed together.",
          "judgment": "Your emergency exit: pushes back and hurts everything around you.",
          "refuge": "Short invincibility. Use it when a boss is charging an attack.",
          "shepherd": "Heals part of your Salvation. Save it for when you need it.",
          "imp": "They come in swarms. Don't let them surround you.",
          "shade": "They sway as they advance, which spoils your aim. Area weapons help.",
          "bat": "Fast and fragile. They come in swarms: the Shield of Faith is great against them.",
          "brute": "Hurls red balls from afar. Dodge sideways, block with the Shield of Faith or get close and finish it.",
          "bomber": "Kill it from afar: the explosion hurts you and the other demons.",
          "elite": "They resist knockback and drop large Faith, coins. Worth the risk.",
          "wraith": "It passes through you without pushing. When it blinks, step away from the blue circle before it appears.",
          "stalker": "When it crouches and a red line appears, dodge sideways. After the charge it stands still: that is your chance to attack.",
          "fangbat": "The red line shows the dive. Step out of it and attack when it pulls back.",
          "hexer": "It stays far away and shoots in a fan. Close in fast or use long-range weapons.",
          "dash": "Use it to cross the horde or escape a boss charge. You are invulnerable during the dash.",
          "fervor": "Speeds up all weapons and projectiles. Stacks with Fasting, up to a limit of 60% less cooldown.",
          "staff": "Aim at groups: the wall pushes demons aside and wipes out the projectiles it crosses. Great against bats and bosses that shoot.",
          "axe": "Hits twice: on the way out and on the way back. Pairs well with weapons that pin or push demons into the axe's path.",
          "jars": "The light on the ground keeps hurting anything inside it. Works best with slow or pinned demons, like those from Peter's Net.",
          "net": "Pins the largest group in place. Bosses and elites resist: they are only slowed.",
          "firewall": "A ring of fire goes out and back around you. It hits on the way out and back, and the edge deals more damage than the center. It also destroys enemy projectiles.",
          "menorah": "Covers your surroundings all the time. The more orbs, the harder it is for demons to get close.",
          "armadura": "Reduces part of the damage from strong hits. Since the minimum damage is 1, it is especially useful against bosses and enemies that deal 2 or more damage.",
          "coracao": "Increases max Salvation by a percentage; does not heal current Salvation when picked.",
          "incenso": "Enlarges the impact area of weapons and effects that accept area expansion.",
          "uncao": "Extends damage zones, nets and other temporary weapon effects.",
          "paes": "Adds projectiles, beams, flames or summons to compatible weapons. Does not duplicate melee hits.",
          "alegria": "Subtly improves card rarities and the chance of finding special items and crystals.",
          "provisao": "Increases the coins converted at the end of a run. Stacks additively with rune and world bonuses.",
          "provacao": "More demons, with more health and slightly more speed. Pressure rises, but there is also more Faith to collect.",
          "manto": "Saves you from a fatal hit only once. Returns with 35% of max Salvation and brief invulnerability.",
          "coroa": "Combines four offensive bonuses. At max level, the trial intensifies: demons gain more health and spawn faster.",
          "plague_rat": "It backs off when you approach. Dodge the flask and leave the toxic puddle quickly.",
          "sunstop": "You stand still and golden for the duration, but your weapons keep firing. Use it when a boss is charging a strong blow; avoid it in the middle of the horde, which waits for you when time resumes.",
          "handsbattle": "Doubles the fire rate of all weapons for a few seconds. Use it at the start of a boss fight or when the screen fills with enemies.",
          "whip": "Cracks in a long line and then to the opposite side: position yourself so the line cuts through the horde. Three lashes on the same demon drive it out: it is thrown back, stunned and takes double damage.",
          "hellfire": "Lucifer's starting weapon. The chains seek the nearest demons, pull them close and burn them. Choose between binding for longer, exploding the bound or jumping from demon to demon.",
          "angel_light": "They keep their distance and shoot fans of golden orbs. Take them out with ranged weapons or rush them; they only appear in Lucifer's first form.",
          "abyss_spectre": "They are fast and turn ethereal as they approach. Don't let them pile up: use area attacks while dodging the Hellfire marks.",
          "isaiah_scroll": "Hurls scrolls at the nearest demon and leaves leaves of the Word along the way. At level 6, choose a tree: understanding (pierces and grows stronger), leaves on the wind (a trail that hurts) or road to Gaza (more scrolls); then unlock a mastery."
        }
      },
      "versionNotes": {
        "title": "Patch Notes",
        "lead": "Check out the news, improvements and fixes in this update of Fé Survivor.",
        "sections": {
          "0": {
            "tag": "News · v0.72 · Localization and Improvements",
            "items": {
              "0": "The game now offers its interface and content in 15 languages: Portuguese, English, Spanish (Latin America), French, German, Indonesian, Italian, Japanese, Korean, Dutch, Romanian, Russian, Ukrainian, Simplified Chinese, and Traditional Chinese (Taiwan).",
              "1": "Gameplay and enemy AI improvements and fixes.",
              "2": "A banner has been added to Settings with a link to the browser version on itch.io."
            }
          },
          "1": {
            "tag": "News · v0.71 · Lucifer and the Eternal Vigil",
            "items": {
              "0": "New final boss of the Eternal Vigil: Lucifer. When you reach 30:00 of survival, the showdown begins, with an entrance cutscene. The run only ends in victory if you defeat both of his forms.",
              "1": "First form, Angel of Light: light attacks with a warning before damage and the Summon Angels of Light ability (False Seraph). The whole scene turns into a celestial realm.",
              "2": "Second form, Fallen Angel: at 50% health he transforms. Brings Hellfire (marked areas on the ground), Summon Demonic Wraiths (Wraith of the Abyss) and a scene of darkness and embers.",
              "3": "When you win, a luminous figure comes to meet you and the hero ascends to heaven. Tap the screen to speed up the scene.",
              "4": "New unlockable hero: Lucifer (defeat him in the Eternal Vigil). Heroic power Fall and Redemption: below 50% Salvation he becomes the Fallen Angel (+30% damage, 15% shorter cooldown, no regeneration) and the sprite changes instantly; above 70% he returns as the Angel of Light, who regenerates Salvation.",
              "5": "New starting weapon for Lucifer: Hellfire, flaming iron chains that bind, pull and burn demons. Three evolution paths (Burning Shackles, Explosive Links and Endless Chain) and the Supreme Evolution Prison of the Abyss, which requires Lasting Anointing.",
              "6": "New achievement: The Adversary's Fall (150 coins) and a new Lucifer boss profile icon, in the Store.",
              "7": "Library: Lucifer boss sheet with both forms and all attacks, hero story and the new creatures (the Demons tab is now called Enemies).",
              "8": "Eternal Vigil adjustments: regular bosses stop appearing in the last 75 s before the final showdown, and during the fight no regular enemies, rings or elites spawn. If you die or give up, there is no unlock.",
              "9": "Fix: the form change of the hero Lucifer now changes the sprite during the run, and the Profile now counts 51 achievements."
            }
          },
          "2": {
            "tag": "News · v0.70 · Christmas Event",
            "items": {
              "0": "Event The Star of Bethlehem — A Journey of Hope, from December 10, 2026 to January 7, 2027.",
              "1": "New temporary world: Bethlehem Under the Star, with snowy hills, a stone village and the nativity scene.",
              "2": "3 event quests with 500 gold coins in total.",
              "3": "12 Christmas skins, one for each hero (200 coins each). Purchased skins are yours forever.",
              "4": "Menus with backgrounds, snow and Christmas music during the event. None of this appears during a run."
            }
          },
          "3": {
            "tag": "Heroes and customization",
            "items": {
              "0": "Complete overhaul of the hero selection HUD and of the interface visuals during runs.",
              "1": "Icons added to the attributes shown on the hero selection screen.",
              "2": "Icons added to the attributes shown in the heroes' status panel during runs.",
              "3": "Added a new health bar below the heroes' feet, making it easier to follow Salvation during combat.",
              "4": "In Library > Heroes, two new buttons were added: Story, to learn more about each character, and Appearances, to view their skins."
            }
          },
          "4": {
            "tag": "Weapons and abilities",
            "items": {
              "0": "Elisha's Axe: complete rework of the weapon, with improvements to how it works and a new icon for its cards.",
              "1": "Guardian Angels: improved visual design of the angels that orbit the character.",
              "2": "David's healing ability: healing animation and visual effects added, making its activation more noticeable."
            }
          },
          "5": {
            "tag": "Gameplay and combat",
            "items": {
              "0": "Added arrow indicators for the special items scattered around the map, including the Ark of the Covenant, Bread, Fire, Manna, Ice from Heaven and Shield. Now it is easier to locate these items even when the player moves away and they leave the camera's view.",
              "1": "Improved the visual presentation of the arena limits during boss fights.",
              "2": "Added a numeric HP readout to the bosses' health bars.",
              "3": "Added particle death effects on sprites for the bosses, making their defeats more impactful.",
              "4": "Brute: improved the visual effects and animations of its abilities."
            }
          },
          "6": {
            "tag": "Adjustments and balance",
            "items": {
              "0": "Coins: improved the behavior of the coins left by enemies. They now stay on the map for a limited time and disappear if not collected within that period.",
              "1": "Mighty Demon: adjusted its behavior on death. It no longer drops special items as a reward."
            }
          },
          "7": {
            "tag": "Audio",
            "items": {
              "0": "Added 2 new songs for the menus.",
              "1": "Added 2 new songs for runs.",
              "2": "Added 3 new songs for boss fights, increasing the sound variety during showdowns."
            }
          },
          "8": {
            "tag": "Fixes",
            "items": {
              "0": "Leaderboards: fixed an issue that prevented Google Play Games from opening correctly from the leaderboard screen."
            }
          },
          "9": {
            "tag": "Performance and optimization",
            "items": {
              "0": "A broad improvement to the game's performance and overall quality, with optimizations for a smoother experience.",
              "1": "Completely removed the internal run data log, reducing memory use and helping improve performance."
            }
          }
        }
      },
      "stories": {
        "davi": {
          "title": "The shepherd who became king",
          "text": "David was the youngest of Jesse's sons and tended the family's sheep in Bethlehem when the prophet Samuel anointed him as the future king of Israel. With a sling and five smooth stones, he faced the giant Goliath trusting in the name of the Lord, and won. Pursued by Saul for years, he became king, wrote many psalms and, even after sinning gravely, sought God's forgiveness.",
          "ref": "1 Samuel 16–17; 2 Samuel 5:1-5"
        },
        "paulo": {
          "title": "From persecutor to apostle",
          "text": "Saul of Tarsus persecuted the church zealously, until he met the risen Jesus on the road to Damascus, was blinded for a few days and was transformed. As Paul, he traveled cities and seas proclaiming the gospel, founded churches and wrote letters that make up a large part of the New Testament. He was imprisoned, flogged and shipwrecked, but stood firm to the end.",
          "ref": "Acts 9:1-19; 2 Corinthians 11:23-28; 2 Timothy 4:7"
        },
        "debora": {
          "title": "The judge under the palm tree",
          "text": "Deborah was a prophetess and judged Israel seated under a palm tree, where the people came to seek justice. When the Canaanites oppressed Israel with their iron chariots, she called Barak and announced that the Lord would deliver the general Sisera into his hands. She went with the army, Israel won, and she celebrated the victory in a song. After that, the land had peace for forty years.",
          "ref": "Judges 4–5"
        },
        "sansao": {
          "title": "The Nazirite of extraordinary strength",
          "text": "Consecrated to God before he was born, Samson received extraordinary strength from the Lord to deliver Israel from the Philistines. He killed a lion and defeated a thousand men with the jawbone of a donkey. Betrayed by Delilah, he lost his hair, was captured and blinded. In the end, he cried out to the Lord and, by bringing down the pillars of Dagon's temple, he killed more enemies in his death than in all his life.",
          "ref": "Judges 13–16"
        },
        "ester": {
          "title": "Queen for such a time",
          "text": "Raised by her cousin Mordecai, the Jewess Esther became queen of Persia. When the minister Haman plotted the destruction of all her people, she asked the Jews to fast for her and, risking her life, appeared uninvited before King Ahasuerus. She revealed who she was and interceded for her people, who were saved.",
          "ref": "Esther 4:14–5:2; 7:3-6"
        },
        "elias": {
          "title": "The prophet of fire",
          "text": "Elijah was a prophet in Israel in the days of King Ahab, when the people bowed to Baal. On Mount Carmel, he challenged the prophets of Baal, and the Lord answered with fire from heaven. Later, discouraged and fleeing from Jezebel, he met God in a still small voice. At the end of his ministry, he was taken up to heaven in a whirlwind, with chariots and horses of fire.",
          "ref": "1 Kings 18:20-39; 19:11-13; 2 Kings 2:11"
        },
        "mendigo": {
          "title": "Thirty-eight years of waiting",
          "text": "By the pool of Bethesda, in Jerusalem, lay a paralyzed man who had been there for thirty-eight years, hoping to be the first into the water when it stirred. Jesus saw him, asked if he wanted to be healed and told him to rise, take up his bed and walk. At that very moment the man was made whole and walked away, carrying the mat that had once carried him.",
          "ref": "John 5:1-9"
        },
        "gideao": {
          "title": "The least in the weakest house",
          "text": "Gideon was threshing wheat hidden in a winepress, afraid of the Midianites, when the angel of the Lord called him a mighty man of valor. Though he called himself the least in his father's house, he obeyed. The Lord reduced the army from thirty-two thousand to three hundred men, armed only with trumpets, jars and torches. When they broke the jars during the night, the Midianites fled in panic.",
          "ref": "Judges 6–7"
        },
        "pedro": {
          "title": "The fisherman who became a rock",
          "text": "Simon was a fisherman in Galilee when Jesus called him to be a fisher of men and gave him the name Peter. He confessed Jesus as the Christ and yet denied him three times on the night the Master was arrested. After the resurrection, Jesus restored him by the lakeside and charged him with tending his sheep. At Pentecost, Peter preached boldly, and about three thousand people believed.",
          "ref": "Matthew 16:13-19; John 21:15-17; Acts 2:14-41"
        },
        "moises": {
          "title": "The deliverer and lawgiver",
          "text": "Saved from the waters of the Nile as a baby and raised in Pharaoh's palace, Moses fled to Midian, where God called him from a burning bush to free the Hebrew people from Egypt. He led Israel through the parted sea and, on Mount Sinai, received the Law. For forty years he guided the people in the wilderness and, from Mount Nebo, saw the promised land, without entering it.",
          "ref": "Exodus 3; 14; 20; Deuteronomy 34:1-4"
        },
        "jonathan": {
          "title": "David's loyal friend",
          "text": "The son of King Saul and heir to the throne, Jonathan was a courageous warrior who, with his armor-bearer, attacked a Philistine outpost trusting in the Lord. He made a covenant with David and gave him his robe, his weapons and his bow, even knowing that David would be the next king. He defended his friend before Saul and helped him escape. He died in battle beside his father, and David mourned his loss.",
          "ref": "1 Samuel 14:1-14; 18:1-4; 20; 2 Samuel 1:26"
        },
        "josue": {
          "title": "Moses' successor",
          "text": "Joshua served Moses from his youth and was chosen to lead Israel into the promised land. The Lord told him to be strong and courageous. Before Jericho, the people marched around the city for seven days, with priests blowing trumpets, and the walls fell. Joshua led the conquest of Canaan and, at the end of his life, challenged Israel to choose whom they would serve: he and his house would serve the Lord.",
          "ref": "Joshua 1:6-9; 6; 24:15"
        },
        "baltasar": {
          "title": "The wise man who followed the star",
          "text": "Magi from the East saw a star in the sky and crossed the desert to worship the king who had just been born. They asked about him in Jerusalem, and King Herod, troubled, tried to use them to find the child. Guided by the star to Bethlehem, the wise men bowed before Jesus and offered him gold, frankincense and myrrh. Warned in a dream, they returned home by another way, without telling Herod where the child was.",
          "ref": "Matthew 2:1-12"
        },
        "lucifer": {
          "title": "The morning star who fell",
          "text": "According to the Scriptures, Lucifer, the morning star, was created by God beautiful, wise and powerful, but pride took his heart: he wanted to rise above the stars of God and be like the Most High. He was cast out of heaven, and Jesus said he saw him fall like lightning. Since then he disguises himself as an angel of light, deceives, accuses the saints and tempts mankind, but his end has already been decreed. In Fé Survivor, defeated in the Eternal Vigil, he fights as a sign that darkness does not have the last word: whoever exalts himself falls, and victory belongs to the Lamb.",
          "ref": "Isaiah 14:12-15; Ezekiel 28:12-17; Luke 10:18; 2 Corinthians 11:14; Revelation 12:7-9; 20:10"
        },
        "felipe": {
          "title": "The evangelist of the desert road",
          "text": "Philip was one of the seven servants chosen by the church in Jerusalem, and he preached the gospel in Samaria with signs and great joy. One day, an angel of the Lord sent him to the desert road that goes down from Jerusalem to Gaza. There he met an Ethiopian eunuch, an officer of Queen Candace, reading the prophet Isaiah in his chariot. Philip asked, “Do you understand what you are reading?” and, beginning with that Scripture, told him the good news about Jesus. The man believed and was baptized right there, beside the water. Then the Spirit of the Lord caught Philip away, and the eunuch went on his way rejoicing. Philip reappeared at Azotus and preached in all the towns until he reached Caesarea.",
          "ref": "Acts 6:5; 8:5-8, 26-40; 21:8"
        }
      },
      "skins": {
        "classic": {
          "name": "Classic",
          "tag": "Original look",
          "desc": "The hero as designed at the start of the journey."
        },
        "davi": {
          "rei": {
            "name": "King David",
            "tag": "The anointed of Israel",
            "desc": "The shepherd who became king: crimson robe, ermine collar and the crown of Judah.",
            "ref": "2 Samuel 5:3"
          },
          "natal2026": {
            "name": "Shepherd of Bethlehem",
            "tag": "The city of David",
            "desc": "Wool cap with snow, midnight-blue cloak and a star brooch: the shepherd who returned to his Bethlehem on a cold night.",
            "ref": "Luke 2:11"
          }
        },
        "paulo": {
          "armadura": {
            "name": "Soldier of Christ",
            "tag": "The armor of God",
            "desc": "Helmet of salvation, breastplate of righteousness and the belt of truth, as in the letter to the Ephesians.",
            "ref": "Ephesians 6:11"
          },
          "natal2026": {
            "name": "Messenger of Good News",
            "tag": "Fear not",
            "desc": "Ice-blue cloak and hood with snow: the messenger who carries the news of great joy over the hills.",
            "ref": "Luke 2:10"
          }
        },
        "debora": {
          "palmeira": {
            "name": "Prophetess of the Palm",
            "tag": "Judge under the palm tree",
            "desc": "Indigo robe and a crown of palm leaves, like one who judged Israel in the shade of the tree.",
            "ref": "Judges 4:5"
          },
          "natal2026": {
            "name": "Prophetess of the Star",
            "tag": "She judged under the snowy palm",
            "desc": "A crown of palms with snow and a golden star on the forehead, in a winter indigo robe.",
            "ref": "Isaiah 60:1"
          }
        },
        "sansao": {
          "gaza": {
            "name": "Pillar-Breaker",
            "tag": "The Nazirite of Gaza",
            "desc": "War band on the forehead and iron straps: the judge who brought down the pillars of the temple.",
            "ref": "Judges 16:30"
          },
          "natal2026": {
            "name": "Nazirite of Winter",
            "tag": "Strength that beats the cold",
            "desc": "White fur band on the forehead, ice pauldron and iron-blue tunic: the Nazirite's strength on a snowy night.",
            "ref": "Judges 13:5"
          }
        },
        "ester": {
          "persia": {
            "name": "Queen of Persia",
            "tag": "For such a time as this",
            "desc": "Royal blue and silver, with the veil that accompanied the queen into the hall of King Ahasuerus.",
            "ref": "Esther 4:14"
          },
          "natal2026": {
            "name": "Queen of the Magi",
            "tag": "Silver light over the snow",
            "desc": "A tiara of ice crystals and a silver veil: the queen dressed to receive the wise men of the East.",
            "ref": "Matthew 2:2"
          }
        },
        "elias": {
          "fogo": {
            "name": "Chariot of Fire",
            "tag": "Taken up by a whirlwind",
            "desc": "The glowing cloak of the prophet who rose to heaven in a chariot of fire.",
            "ref": "2 Kings 2:11"
          },
          "natal2026": {
            "name": "Prophet of the Hearth",
            "tag": "Embers against the night",
            "desc": "Ember-colored cloak with a snowy hood and a star ornament: warmth for the coldest night in Judea.",
            "ref": "1 Kings 19:12"
          }
        },
        "mendigo": {
          "curado": {
            "name": "Healed at Bethesda",
            "tag": "Rise, take up thy bed",
            "desc": "A clean linen tunic and an aura of grace: the man who left the mat and walked.",
            "ref": "John 5:8"
          },
          "natal2026": {
            "name": "Pilgrim of Bethlehem",
            "tag": "Seeking shelter",
            "desc": "A patched cap with snow and a brooch of light on the cloak: the pilgrim who found the stable.",
            "ref": "Luke 2:7"
          }
        },
        "gideao": {
          "trezentos": {
            "name": "Valiant of the Three Hundred",
            "tag": "The sword of the Lord and of Gideon",
            "desc": "Midnight cloak and bronze helmet for the vigil in which the jars were broken.",
            "ref": "Judges 7:20"
          },
          "natal2026": {
            "name": "Watchman of the Cold Night",
            "tag": "Three hundred under the stars",
            "desc": "Midnight-blue cloak and a snow-covered bronze helmet: the watchman who guards the shepherds' field.",
            "ref": "Luke 2:8"
          }
        },
        "pedro": {
          "chaves": {
            "name": "Keeper of the Keys",
            "tag": "The rock on which the church was built",
            "desc": "Ivory linen robe and the keys of the kingdom of heaven in plain view.",
            "ref": "Matthew 16:19"
          },
          "natal2026": {
            "name": "Winter Fisherman",
            "tag": "Net and wool against the cold",
            "desc": "Sea-green wool cap with snow and an ivory tunic: the fisherman who also heard the news of the star.",
            "ref": "Matthew 4:19"
          }
        },
        "moises": {
          "sinai": {
            "name": "Radiant Face",
            "tag": "From Mount Sinai",
            "desc": "After speaking with God, Moses' face shone: rays of light and a cloak of deep blue.",
            "ref": "Exodus 34:29"
          },
          "natal2026": {
            "name": "Shepherd of Sinai",
            "tag": "The light that guides the flock",
            "desc": "A wool hood and golden rays behind the head: the shepherd of Midian guided by a star in the cold desert.",
            "ref": "Exodus 3:1"
          }
        },
        "jonathan": {
          "principe": {
            "name": "Prince of the Covenant",
            "tag": "The king's son, David's friend",
            "desc": "Purple tunic and a golden diadem: the heir who gave his robe to David.",
            "ref": "1 Samuel 18:4"
          },
          "natal2026": {
            "name": "Prince of the Star",
            "tag": "Covenant under the winter sky",
            "desc": "A golden diadem with an ice crystal and a royal-blue tunic: the heir who followed the light of the covenant.",
            "ref": "Numbers 24:17"
          }
        },
        "josue": {
          "comandante": {
            "name": "Commander of the Lord",
            "tag": "Captain of the Lord's host",
            "desc": "Sky blue and wings of light: the vision that appeared to Joshua before Jericho.",
            "ref": "Joshua 5:14"
          },
          "natal2026": {
            "name": "Captain of the Star",
            "tag": "The commander clothed in light",
            "desc": "Sky-blue cloak, an ice helmet and a golden star on the chest: the captain who leads the army to the light.",
            "ref": "Joshua 1:9"
          }
        },
        "baltasar": {
          "sabio_saba": {
            "name": "Sage of Sheba",
            "tag": "Gifts of kings",
            "desc": "Ivory turban, crimson robe and an emerald-green cape: the sage from the lands of the south bringing gold and spices.",
            "ref": "1 Kings 10:1-2"
          },
          "natal2026": {
            "name": "Stargazer of Bethlehem",
            "tag": "We have seen his star",
            "desc": "White winter robe with midnight-blue trim, a snow-covered turban and a golden star on the chest: the magus who followed the light to Bethlehem.",
            "ref": "Matthew 2:2"
          }
        }
      },
      "verses": {
        "home": {
          "0": {
            "text": "Be strong in the Lord, and in the power of his might.",
            "ref": "Ephesians 6:10"
          },
          "1": {
            "text": "Put on the whole armour of God.",
            "ref": "Ephesians 6:11"
          },
          "2": {
            "text": "For we wrestle not against flesh and blood.",
            "ref": "Ephesians 6:12"
          },
          "3": {
            "text": "Take unto you the whole armour of God.",
            "ref": "Ephesians 6:13"
          },
          "4": {
            "text": "The shield of faith, wherewith ye shall be able to quench all the fiery darts of the wicked.",
            "ref": "Ephesians 6:16"
          },
          "5": {
            "text": "And take the helmet of salvation, and the sword of the Spirit.",
            "ref": "Ephesians 6:17"
          },
          "6": {
            "text": "The weapons of our warfare are not carnal.",
            "ref": "2 Corinthians 10:4"
          },
          "7": {
            "text": "Greater is he that is in you, than he that is in the world.",
            "ref": "1 John 4:4"
          },
          "8": {
            "text": "Resist the devil, and he will flee from you.",
            "ref": "James 4:7"
          },
          "9": {
            "text": "We are more than conquerors through him that loved us.",
            "ref": "Romans 8:37"
          },
          "10": {
            "text": "I can do all things through Christ which strengtheneth me.",
            "ref": "Philippians 4:13"
          },
          "11": {
            "text": "Be strong and of a good courage… the LORD thy God is with thee whithersoever thou goest.",
            "ref": "Joshua 1:9"
          },
          "12": {
            "text": "The LORD is my light and my salvation.",
            "ref": "Psalm 27:1"
          },
          "13": {
            "text": "The LORD is my rock, and my fortress, and my deliverer.",
            "ref": "Psalm 18:2"
          },
          "14": {
            "text": "He that dwelleth in the secret place of the most High.",
            "ref": "Psalm 91:1"
          },
          "15": {
            "text": "He is my refuge and my fortress: my God; in him will I trust.",
            "ref": "Psalm 91:2"
          },
          "16": {
            "text": "I will fear no evil: for thou art with me.",
            "ref": "Psalm 23:4"
          },
          "17": {
            "text": "Fear thou not; for I am with thee.",
            "ref": "Isaiah 41:10"
          },
          "18": {
            "text": "They that wait upon the LORD shall renew their strength.",
            "ref": "Isaiah 40:31"
          },
          "19": {
            "text": "God hath not given us the spirit of fear; but of power, and of love, and of a sound mind.",
            "ref": "2 Timothy 1:7"
          },
          "20": {
            "text": "Watch ye, stand fast in the faith.",
            "ref": "1 Corinthians 16:13"
          },
          "21": {
            "text": "Be sober, be vigilant… whom resist stedfast in the faith.",
            "ref": "1 Peter 5:8–9"
          },
          "22": {
            "text": "Be not overcome of evil, but overcome evil with good.",
            "ref": "Romans 12:21"
          },
          "23": {
            "text": "The God of peace shall bruise Satan under your feet shortly.",
            "ref": "Romans 16:20"
          },
          "24": {
            "text": "I give unto you power… over all the power of the enemy.",
            "ref": "Luke 10:19"
          },
          "25": {
            "text": "In my name shall they cast out devils.",
            "ref": "Mark 16:17"
          },
          "26": {
            "text": "All things are possible to him that believeth.",
            "ref": "Mark 9:23"
          },
          "27": {
            "text": "If ye have faith as a grain of mustard seed.",
            "ref": "Matthew 17:20"
          },
          "28": {
            "text": "Now faith is the substance of things hoped for.",
            "ref": "Hebrews 11:1"
          },
          "29": {
            "text": "But without faith it is impossible to please him.",
            "ref": "Hebrews 11:6"
          },
          "30": {
            "text": "And now abideth faith, hope, charity, these three.",
            "ref": "1 Corinthians 13:13"
          },
          "31": {
            "text": "Blessed be the LORD my strength, which teacheth my hands to war.",
            "ref": "Psalm 144:1"
          },
          "32": {
            "text": "Safety is of the LORD.",
            "ref": "Proverbs 21:31"
          },
          "33": {
            "text": "The LORD your God is he that goeth with you, to fight for you.",
            "ref": "Deuteronomy 20:4"
          },
          "34": {
            "text": "The battle is not yours, but God's.",
            "ref": "2 Chronicles 20:15"
          },
          "35": {
            "text": "The LORD shall fight for you.",
            "ref": "Exodus 14:14"
          },
          "36": {
            "text": "God is our refuge and strength, a very present help in trouble.",
            "ref": "Psalm 46:1"
          },
          "37": {
            "text": "The angel of the LORD encampeth round about them that fear him, and delivereth them.",
            "ref": "Psalm 34:7"
          },
          "38": {
            "text": "The LORD shall preserve thee from all evil.",
            "ref": "Psalm 121:7"
          },
          "39": {
            "text": "No weapon that is formed against thee shall prosper.",
            "ref": "Isaiah 54:17"
          },
          "40": {
            "text": "The LORD is good, a strong hold in the day of trouble.",
            "ref": "Nahum 1:7"
          },
          "41": {
            "text": "The God of my rock; in him will I trust.",
            "ref": "2 Samuel 22:3"
          },
          "42": {
            "text": "The LORD is my strength and my shield.",
            "ref": "Psalm 28:7"
          },
          "43": {
            "text": "The LORD is on my side; I will not fear.",
            "ref": "Psalm 118:6"
          },
          "44": {
            "text": "Tribulation worketh patience; and patience, experience.",
            "ref": "Romans 5:3–4"
          },
          "45": {
            "text": "Blessed is the man that endureth temptation.",
            "ref": "James 1:12"
          },
          "46": {
            "text": "Pray without ceasing.",
            "ref": "1 Thessalonians 5:17"
          },
          "47": {
            "text": "Watch and pray, that ye enter not into temptation.",
            "ref": "Matthew 26:41"
          },
          "48": {
            "text": "I have fought a good fight, I have finished my course, I have kept the faith.",
            "ref": "2 Timothy 4:7"
          },
          "49": {
            "text": "And they overcame him by the blood of the Lamb, and by the word of their testimony.",
            "ref": "Revelation 12:11"
          }
        },
        "end": {
          "interrupted": {
            "text": "Be still, and know that I am God.",
            "ref": "Psalm 46:10"
          },
          "lose": {
            "0": {
              "text": "I can do all things through Christ which strengtheneth me.",
              "ref": "Philippians 4:13"
            },
            "1": {
              "text": "The LORD is my light and my salvation; whom shall I fear?",
              "ref": "Psalm 27:1"
            },
            "2": {
              "text": "Be strong and of a good courage.",
              "ref": "Joshua 1:9"
            }
          },
          "win": {
            "0": {
              "text": "I have fought a good fight, I have finished my course, I have kept the faith.",
              "ref": "2 Timothy 4:7"
            },
            "1": {
              "text": "If God be for us, who can be against us?",
              "ref": "Romans 8:31"
            },
            "2": {
              "text": "Weeping may endure for a night, but joy cometh in the morning.",
              "ref": "Psalm 30:5"
            }
          }
        }
      },
      "evolutions": {
        "sling": {
          "impact": {
            "name": "Valley Impact",
            "ref": "1 Samuel 17:49",
            "desc": "The stone releases a shockwave on impact, hurting nearby enemies.",
            "node": {
              "name": "Crack of the Rock",
              "ref": "1 Samuel 17:49",
              "desc": "The shockwave grows larger and stronger."
            }
          },
          "pierce": {
            "name": "Piercing Stone",
            "ref": "1 Samuel 17:49",
            "desc": "Stones pierce two additional enemies along the same path.",
            "node": {
              "name": "Goliath's Momentum",
              "ref": "1 Samuel 17:49",
              "desc": "Gains more piercing and deals increasing damage to each enemy it passes through."
            }
          },
          "aim": {
            "name": "Shepherd's Eye",
            "ref": "1 Samuel 17:40",
            "desc": "Stones slightly correct their path to chase nearby enemies.",
            "node": {
              "name": "Consecrated Aim",
              "ref": "1 Samuel 17:40",
              "desc": "The chase becomes more precise and projectiles gain speed."
            }
          }
        },
        "masteryTiers": {
          "labels": {
            "0": "Survive 3:00",
            "1": "Survive 6:00",
            "2": "Survive 10:00"
          }
        },
        "supreme": {
          "sling": {
            "n": "Five Smooth Stones",
            "ref": "1 Samuel 17:40",
            "d": "More stones per shot, piercing more enemies. Every 5 s a crown of 12 stones flies out in all directions."
          },
          "sword": {
            "n": "Sword of the Spirit",
            "ref": "Ephesians 6:17",
            "d": "Hurls 3 swords at once, each at a different target, with more damage and range."
          },
          "aura": {
            "n": "Sanctuary of Hope",
            "ref": "Romans 15:13",
            "d": "A larger, stronger aura. Heals 10 Salvation every 5 s with demons inside it and emits sacred waves."
          },
          "shield": {
            "n": "Fortress of Faith",
            "ref": "Ephesians 6:16",
            "d": "One more shield and more damage. Enemy projectiles that touch them are sent back with force."
          },
          "dove": {
            "n": "Dove of the Covenant",
            "ref": "Genesis 8:11",
            "d": "Two more doves per shot, piercing the demons. Every 6 s a dove of peace heals 10 Salvation and pushes enemies back."
          },
          "trumpet": {
            "n": "Seven Laps of Jericho",
            "ref": "Joshua 6:15",
            "d": "Each blast repeats in seven growing waves. The cooldown is slightly longer."
          },
          "fire": {
            "n": "Fire of Carmel",
            "ref": "1 Kings 18:38",
            "d": "More flames, larger, burning for longer and leaving embers on the ground."
          },
          "angels": {
            "n": "Heavenly Host",
            "ref": "2 Kings 6:17",
            "d": "Two more angels, stronger. Every 4.5 s the angels fire holy bolts at the demons."
          },
          "jawbone": {
            "n": "A Thousand Philistines",
            "ref": "Judges 15:15",
            "d": "A stronger blow in both directions, with a tremor that pushes everyone around."
          },
          "scepter": {
            "n": "Golden Scepter",
            "ref": "Esther 5:2",
            "d": "Two more bolts. The bolts chain and paralyze the demons they hit."
          },
          "staff": {
            "n": "Divided Sea",
            "ref": "Exodus 14:21",
            "d": "Walls moving forward and back, wider, with a second returning wave."
          },
          "axe": {
            "n": "Floating Axe",
            "ref": "2 Kings 6:6",
            "d": "Throws three axes in a fan that hover before returning."
          },
          "jars": {
            "n": "The Three Hundred",
            "ref": "Judges 7:16",
            "d": "One more jar, larger and longer-lasting lights. All demons in the light take more damage."
          },
          "net": {
            "n": "Fisher of Men",
            "ref": "Matthew 4:19",
            "d": "The net pulls demons to the center, pins them for longer and hurts more. Pinned demons drop extra Faith."
          },
          "menorah": {
            "n": "Seven Lamps",
            "ref": "Revelation 1:12",
            "d": "Seven orbs of light, with more range and more strength."
          },
          "firewall": {
            "n": "Pillar of Fire",
            "ref": "Exodus 13:21",
            "d": "The wall grows, gains an extra ring and burns the demons it crosses, with more damage and slowing."
          },
          "raven": {
            "n": "Ravens of Cherith",
            "ref": "1 Kings 17:6",
            "d": "Two more ravens, stronger and piercing one more enemy. Each bread heals 3 Salvation, with more frequent deliveries, and every 7 s a Giant Raven hunts the strongest prey."
          },
          "covenant_bow": {
            "n": "Bow of the Eternal Covenant",
            "ref": "1 Samuel 20:16-17",
            "d": "The Covenant Bow deals more damage and pierces more enemies. The Signal Arrow becomes more powerful, creating for 5 s a larger sacred zone that grants +25% critical and +30% range."
          },
          "whip": {
            "n": "House of Prayer",
            "ref": "Matthew 21:13",
            "d": "The Whip gains a lash, more damage and more range. The Expulsion happens on the 2nd lash and releases a sacred shock around the demon."
          },
          "hellfire": {
            "n": "Prison of the Abyss",
            "ref": "Revelation 20:1-3",
            "d": "One more chain, more damage and range. The chains pull harder, jump one more time and explode when releasing the demon."
          },
          "isaiah_scroll": {
            "n": "Scroll of the Good News",
            "d": "The Scroll of Isaiah deals more damage and pierces more enemies. Every scroll now leaves golden leaves that hurt the demons along the way, and the hero goes on his way rejoicing.",
            "ref": "Acts 8:35,39"
          }
        },
        "weapon": {
          "sword": {
            "paths": {
              "pierce": {
                "name": "Piercing Word",
                "desc": "The swords pierce 2 more enemies, in a straight line.",
                "node": {
                  "name": "Unwavering Edge",
                  "desc": "The swords pierce 4 more enemies before dissipating.",
                  "ref": "Hebrews 4:12"
                },
                "ref": "Hebrews 4:12"
              },
              "echo": {
                "name": "Echo of the Word",
                "desc": "On hit, an echo sword is hurled at another nearby enemy, with 52% of the damage.",
                "node": {
                  "name": "Living Word",
                  "desc": "The echo sword deals 82% of the damage.",
                  "ref": "Isaiah 55:11"
                },
                "ref": "Isaiah 55:11"
              },
              "justice": {
                "name": "Just Verdict",
                "desc": "The swords deal more damage.",
                "node": {
                  "name": "Perfect Judgment",
                  "desc": "Increases the swords' damage again.",
                  "ref": "Psalm 9:8"
                },
                "ref": "Psalm 149:6"
              }
            }
          },
          "aura": {
            "paths": {
              "sanctuary": {
                "name": "Living Sanctuary",
                "desc": "The Aura of Prayer reaches a much larger area around the hero.",
                "node": {
                  "name": "Holy of Holies",
                  "desc": "The aura's area grows even more.",
                  "ref": "Psalm 46:1"
                },
                "ref": "Psalm 46:1"
              },
              "pulse": {
                "name": "Pulse of Prayer",
                "desc": "The aura periodically emits a sacred wave that hurts nearby enemies.",
                "node": {
                  "name": "Ceaseless Cry",
                  "desc": "The waves appear more often and deal more damage.",
                  "ref": "1 Thessalonians 5:17"
                },
                "ref": "1 Thessalonians 5:17"
              },
              "stillness": {
                "name": "Peace That Restrains",
                "desc": "Enemies inside the aura are slowed and take additional damage.",
                "node": {
                  "name": "Dominant Peace",
                  "desc": "The slow and the additional damage increase.",
                  "ref": "John 14:27"
                },
                "ref": "John 14:27"
              }
            }
          },
          "shield": {
            "paths": {
              "bastion": {
                "name": "Bastion of Faith",
                "desc": "One additional shield begins to spin around the hero.",
                "node": {
                  "name": "Wall of Faith",
                  "desc": "Two additional shields protect the hero.",
                  "ref": "Ephesians 6:16"
                },
                "ref": "Ephesians 6:16"
              },
              "orbit": {
                "name": "Celestial Orbit",
                "desc": "The shields spin faster and cover a larger circle.",
                "node": {
                  "name": "Guardian Firmament",
                  "desc": "The orbit becomes even faster and wider.",
                  "ref": "Psalm 91:4"
                },
                "ref": "Psalm 91:4"
              },
              "retribution": {
                "name": "Return of the Shield",
                "desc": "The shields deal more damage when they hit enemies.",
                "node": {
                  "name": "Victorious Defense",
                  "desc": "The shields deal even more damage.",
                  "ref": "Proverbs 20:22"
                },
                "ref": "Proverbs 20:22"
              }
            }
          },
          "angels": {
            "paths": {
              "host": {
                "name": "Celestial Squadron",
                "desc": "One additional angel joins the orbit.",
                "node": {
                  "name": "Multitude of Heaven",
                  "desc": "One more angel joins the guard.",
                  "ref": "Luke 2:13"
                },
                "ref": "Luke 2:13"
              },
              "war": {
                "name": "Swords of Fire",
                "desc": "The angels spin faster and deal more damage.",
                "node": {
                  "name": "Cherubim in Arms",
                  "desc": "Damage and orbit speed increase even more.",
                  "ref": "Genesis 3:24"
                },
                "ref": "Genesis 3:24"
              },
              "guard": {
                "name": "Cover of Wings",
                "desc": "The angels also intercept enemy projectiles.",
                "node": {
                  "name": "Shelter of the Most High",
                  "desc": "Projectile interception becomes more effective.",
                  "ref": "Psalm 91:1"
                },
                "ref": "Psalm 91:4"
              }
            }
          },
          "dove": {
            "paths": {
              "flock": {
                "name": "Flock of the Spirit",
                "desc": "One more dove is launched with each shot.",
                "node": {
                  "name": "Open Heaven",
                  "desc": "Two additional doves accompany each shot.",
                  "ref": "Matthew 3:16"
                },
                "ref": "Matthew 3:16"
              },
              "piercing": {
                "name": "Piercing Wings",
                "desc": "The doves pierce enemies and deal slightly more damage.",
                "node": {
                  "name": "Majestic Flight",
                  "desc": "The doves pierce more enemies and gain damage.",
                  "ref": "Isaiah 40:31"
                },
                "ref": "Isaiah 40:31"
              },
              "mercy": {
                "name": "Dove of Mercy",
                "desc": "Dove hits can restore 10 Salvation, with a cooldown between heals.",
                "node": {
                  "name": "Comfort of the Spirit",
                  "desc": "Healing can occur more often.",
                  "ref": "2 Corinthians 1:3-4"
                },
                "ref": "Luke 3:22"
              }
            }
          },
          "trumpet": {
            "paths": {
              "rampart": {
                "name": "Walls of Jericho",
                "desc": "The Trumpet's wave reaches farther and pushes harder.",
                "node": {
                  "name": "Fall of the Walls",
                  "desc": "The wave widens and the knockback gets even stronger.",
                  "ref": "Joshua 6:20"
                },
                "ref": "Joshua 6:20"
              },
              "echo": {
                "name": "Second Blast",
                "desc": "A second sound wave follows the first with reduced damage.",
                "node": {
                  "name": "Seventh Trumpet",
                  "desc": "The second wave becomes more powerful.",
                  "ref": "Revelation 11:15"
                },
                "ref": "Joshua 6:16"
              },
              "condemnation": {
                "name": "Great Shout",
                "desc": "The wave deals additional damage to bosses.",
                "node": {
                  "name": "Voice That Shakes",
                  "desc": "Damage against bosses increases even more.",
                  "ref": "Psalm 29:4"
                },
                "ref": "Psalm 47:5"
              }
            }
          },
          "fire": {
            "paths": {
              "ember": {
                "name": "Living Ember",
                "desc": "The flames leave enemies burning and deal continuous damage.",
                "node": {
                  "name": "Perpetual Flame",
                  "desc": "The burn lasts longer and deals more damage.",
                  "ref": "Leviticus 6:13"
                },
                "ref": "Leviticus 6:13"
              },
              "wildfire": {
                "name": "Holy Blaze",
                "desc": "Burning enemies explode in a small area when defeated.",
                "node": {
                  "name": "Spreading Fire",
                  "desc": "The explosions grow larger and stronger.",
                  "ref": "Acts 2:3"
                },
                "ref": "Acts 2:3"
              },
              "pentecost": {
                "name": "Flames of Pentecost",
                "desc": "More flames fall per attack and each flame covers a larger area.",
                "node": {
                  "name": "Tongues of Fire",
                  "desc": "Increases the number and area of the flames again.",
                  "ref": "Acts 2:3"
                },
                "ref": "Acts 2:1-4"
              }
            }
          },
          "jawbone": {
            "paths": {
              "impact": {
                "name": "Strength of Samson",
                "desc": "The jawbone's blows push enemies much farther.",
                "node": {
                  "name": "Renewed Strength",
                  "desc": "The knockback of the blows becomes even stronger.",
                  "ref": "Judges 16:28"
                },
                "ref": "Judges 15:15"
              },
              "quake": {
                "name": "Judge's Tremor",
                "desc": "Each blow causes a small shockwave around the hero.",
                "node": {
                  "name": "Samson's Earthquake",
                  "desc": "The wave grows in size and damage.",
                  "ref": "Judges 16:30"
                },
                "ref": "Judges 15:15"
              },
              "steadfast": {
                "name": "Unshakable Courage",
                "desc": "The hero gains a small additional chance to block hits.",
                "node": {
                  "name": "Lion of Judah",
                  "desc": "The additional block chance increases.",
                  "ref": "Judges 14:6"
                },
                "ref": "Judges 14:6"
              }
            }
          },
          "scepter": {
            "paths": {
              "chain": {
                "name": "Chain of Light",
                "desc": "Each bolt can jump to enemies near the target hit.",
                "node": {
                  "name": "Chain of Courage",
                  "desc": "The bolt reaches more enemies and deals more damage on the jumps.",
                  "ref": "Esther 5:2"
                },
                "ref": "Esther 5:2"
              },
              "storm": {
                "name": "Storm of Courage",
                "desc": "The Scepter fires more bolts and attacks more often.",
                "node": {
                  "name": "Stormy Heavens",
                  "desc": "The storm intensifies with more bolts and shorter cooldown.",
                  "ref": "Esther 4:14"
                },
                "ref": "Esther 4:14"
              },
              "judgment": {
                "name": "Bolt of Judgment",
                "desc": "The bolts hit a larger area and hurt bosses harder.",
                "node": {
                  "name": "Mighty Lightning",
                  "desc": "The area and damage against bosses increase again.",
                  "ref": "Psalm 97:4"
                },
                "ref": "Psalm 97:4"
              }
            }
          },
          "staff": {
            "paths": {
              "tide": {
                "name": "Rising Tide",
                "desc": "The wall becomes wider and advances faster.",
                "node": {
                  "name": "Wall of Waters",
                  "desc": "The wall grows even more and the cooldown decreases.",
                  "ref": "Exodus 15:8"
                },
                "ref": "Exodus 14:21"
              },
              "return": {
                "name": "Return of the Waters",
                "desc": "At the end of its path, the wall returns and hurts the demons again.",
                "node": {
                  "name": "Sea That Swallows",
                  "desc": "The return wave becomes much stronger.",
                  "ref": "Exodus 14:28"
                },
                "ref": "Exodus 14:27"
              },
              "corridor": {
                "name": "Dry Path",
                "desc": "Demons hit are slowed for a few seconds.",
                "node": {
                  "name": "Dry Land",
                  "desc": "The slow lasts longer and is stronger.",
                  "ref": "Exodus 14:29"
                },
                "ref": "Exodus 14:22"
              }
            }
          },
          "axe": {
            "paths": {
              "twin": {
                "name": "Twin Axe",
                "desc": "One more axe is thrown with each attack.",
                "node": {
                  "name": "Doubled Iron",
                  "desc": "Two additional axes accompany the throw.",
                  "ref": "2 Kings 6:6"
                },
                "ref": "2 Kings 6:5"
              },
              "heavy": {
                "name": "Heavy Iron",
                "desc": "The axe deals more damage and pushes harder.",
                "node": {
                  "name": "Iron Head",
                  "desc": "Damage and knockback increase even more.",
                  "ref": "2 Kings 6:6"
                },
                "ref": "2 Kings 6:5"
              },
              "floating": {
                "name": "Floating Iron",
                "desc": "The axe hovers at the end of its range, hurting anyone who passes, before returning.",
                "node": {
                  "name": "Suspended Iron",
                  "desc": "The axe hovers for longer.",
                  "ref": "2 Kings 6:7"
                },
                "ref": "2 Kings 6:6"
              }
            }
          },
          "jars": {
            "paths": {
              "torch": {
                "name": "Burning Torch",
                "desc": "The jars' light burns the demons inside it.",
                "node": {
                  "name": "Fire of Gideon",
                  "desc": "The burn lasts longer and hurts more.",
                  "ref": "Judges 7:20"
                },
                "ref": "Judges 7:20"
              },
              "shatter": {
                "name": "Broken Jars",
                "desc": "When they land, each jar breaks and leaves small lights around.",
                "node": {
                  "name": "Shards of Light",
                  "desc": "More lights appear and they are larger.",
                  "ref": "Judges 7:19"
                },
                "ref": "Judges 7:19"
              },
              "mark": {
                "name": "War Cry",
                "desc": "Demons inside the light take more damage from all sources.",
                "node": {
                  "name": "Sword of the Lord",
                  "desc": "The extra damage taken increases.",
                  "ref": "Judges 7:20"
                },
                "ref": "Judges 7:20"
              }
            }
          },
          "firewall": {
            "paths": {
              "burn": {
                "name": "Consuming Fire",
                "desc": "Demons hit by the wall keep burning for a few seconds.",
                "node": {
                  "name": "Devouring Flame",
                  "desc": "The burn lasts longer and deals more damage.",
                  "ref": "Hebrews 12:29"
                },
                "ref": "Deuteronomy 4:24"
              },
              "wheel": {
                "name": "Wheels of Fire",
                "desc": "An additional ring of fire expands right after the first.",
                "node": {
                  "name": "Wheel Within a Wheel",
                  "desc": "One more ring of fire joins the others.",
                  "ref": "Ezekiel 1:16"
                },
                "ref": "Ezekiel 1:16"
              },
              "rampart": {
                "name": "Strong City",
                "desc": "The wall reaches a larger area and pushes demons away.",
                "node": {
                  "name": "Outer Wall",
                  "desc": "The reach grows even more and the knockback gets stronger.",
                  "ref": "Isaiah 26:1"
                },
                "ref": "Isaiah 26:1"
              }
            }
          },
          "net": {
            "paths": {
              "haul": {
                "name": "Full Net",
                "desc": "Demons defeated while pinned drop extra Faith.",
                "node": {
                  "name": "Abundant Catch",
                  "desc": "More extra Faith and a better chance of coins.",
                  "ref": "Luke 5:6"
                },
                "ref": "John 21:11"
              },
              "tight": {
                "name": "Tight Mesh",
                "desc": "The net continuously hurts anything caught in it.",
                "node": {
                  "name": "Unbreakable Strands",
                  "desc": "Continuous damage increases and the entrapment lasts longer.",
                  "ref": "John 21:11"
                },
                "ref": "John 21:6"
              },
              "cast": {
                "name": "Cast on the Right",
                "desc": "Casts a second net over another group of demons.",
                "node": {
                  "name": "Two Boats",
                  "desc": "A third net and a larger radius.",
                  "ref": "Luke 5:7"
                },
                "ref": "John 21:6"
              }
            }
          },
          "menorah": {
            "paths": {
              "radiance": {
                "name": "Radiance",
                "desc": "The orbs reach farther and grow larger.",
                "node": {
                  "name": "Glory Revealed",
                  "desc": "Even more range and size.",
                  "ref": "Isaiah 60:2"
                },
                "ref": "Isaiah 60:1"
              },
              "burn": {
                "name": "Perennial Flame",
                "desc": "The orbs set the demons on fire.",
                "node": {
                  "name": "Pure Oil",
                  "desc": "The burn lasts longer and hurts more.",
                  "ref": "Exodus 27:20"
                },
                "ref": "Exodus 27:20"
              },
              "revolve": {
                "name": "Opposing Light",
                "desc": "Half of the orbs spin in the opposite direction, forming a web of light.",
                "node": {
                  "name": "Lamp unto My Feet",
                  "desc": "The rotation gets faster.",
                  "ref": "Psalm 119:105"
                },
                "ref": "Psalm 119:105"
              }
            }
          },
          "raven": {
            "paths": {
              "murder": {
                "name": "Flock of Cherith",
                "desc": "One more raven is sent with each flock.",
                "node": {
                  "name": "Black Cloud",
                  "desc": "Two additional ravens and the flock deals more damage.",
                  "ref": "1 Kings 17:4"
                },
                "ref": "1 Kings 17:4"
              },
              "bread": {
                "name": "Bread of the Raven",
                "desc": "The bread brought by the ravens restores more Salvation, with more frequent deliveries.",
                "node": {
                  "name": "Table in the Wilderness",
                  "desc": "The bread heals even more and each delivery also grants Faith.",
                  "ref": "1 Kings 17:6"
                },
                "ref": "1 Kings 17:6"
              },
              "mark": {
                "name": "Marked Prey",
                "desc": "The first demon hurt by the raven is marked and takes more damage from all sources for a few seconds.",
                "node": {
                  "name": "Sentence of the Raven",
                  "desc": "The mark lasts longer and greatly increases the damage taken.",
                  "ref": "Job 38:41"
                },
                "ref": "Job 38:41"
              }
            }
          },
          "covenant_bow": {
            "paths": {
              "aim": {
                "name": "Jonathan's Aim",
                "desc": "Increases the speed and damage of the Covenant Bow's arrows.",
                "node": {
                  "name": "Archer's Eyes",
                  "desc": "Arrows even faster and more powerful.",
                  "ref": "1 Samuel 20:20"
                },
                "ref": "1 Samuel 20:20"
              },
              "pierce": {
                "name": "Covenant Tip",
                "desc": "The arrows pierce more demons without losing their course.",
                "node": {
                  "name": "Unstoppable Arrow",
                  "desc": "Increases even more the number of enemies pierced.",
                  "ref": "1 Samuel 20:36"
                },
                "ref": "1 Samuel 20:36"
              },
              "volley": {
                "name": "Renewed Quiver",
                "desc": "Fires one additional arrow in each volley, with a small cooldown penalty.",
                "node": {
                  "name": "Quiver of the Promise",
                  "desc": "Fires two additional arrows and reduces the volley's cooldown.",
                  "ref": "1 Samuel 20:40"
                },
                "ref": "1 Samuel 20:40"
              }
            }
          },
          "whip": {
            "paths": {
              "zeal": {
                "name": "Zeal of Thy House",
                "desc": "The Expulsion happens on the 2nd lash, instead of the 3rd.",
                "node": {
                  "name": "Consuming Zeal",
                  "desc": "The Expulsion deals much more damage.",
                  "ref": "Psalm 69:9"
                },
                "ref": "John 2:17"
              },
              "tables": {
                "name": "Overturned Tables",
                "desc": "The Expulsion releases a shock around the demon and may scatter coins.",
                "node": {
                  "name": "Scattered Coins",
                  "desc": "The shock grows larger and coins appear more often.",
                  "ref": "John 2:15"
                },
                "ref": "John 2:15"
              },
              "cords": {
                "name": "Braided Cords",
                "desc": "One additional lash and more range.",
                "node": {
                  "name": "Reinforced Cords",
                  "desc": "One more lash and even more range.",
                  "ref": "John 2:15"
                },
                "ref": "John 2:15"
              }
            }
          },
          "hellfire": {
            "paths": {
              "fetters": {
                "name": "Burning Fetters",
                "desc": "The chains truly bind: the demon is immobilized for longer.",
                "node": {
                  "name": "Eternal Shackles",
                  "desc": "The imprisonment lasts even longer and the chains burn harder while binding.",
                  "ref": "Jude 1:6"
                },
                "ref": "2 Peter 2:4"
              },
              "inferno": {
                "name": "Explosive Links",
                "desc": "When the chain is released, the demon bursts into flames and hurts its neighbors.",
                "node": {
                  "name": "Chain of Embers",
                  "desc": "The explosion grows larger and much stronger.",
                  "ref": "Revelation 19:20"
                },
                "ref": "Revelation 20:10"
              },
              "legion": {
                "name": "Endless Chain",
                "desc": "The chain jumps to another nearby demon, with +1 chain and more range.",
                "node": {
                  "name": "Chained Legion",
                  "desc": "Jumps one more time, with one more chain and even more range.",
                  "ref": "Mark 5:9"
                },
                "ref": "Mark 5:3-4"
              }
            }
          },
          "isaiah_scroll": {
            "paths": {
              "understand": {
                "desc": "The scroll pierces 2 more demons and gains +25% damage for each demon it pierces.",
                "node": {
                  "name": "Unless Someone Guides Me",
                  "desc": "Pierces 4 more demons and gains +40% damage for each demon pierced.",
                  "ref": "Acts 8:31"
                },
                "name": "Do You Understand What You Read?",
                "ref": "Acts 8:30"
              },
              "wind": {
                "name": "Leaves on the Wind",
                "desc": "The leaves left along the path hurt the demons that touch them.",
                "node": {
                  "name": "The Word Does Not Return Empty",
                  "desc": "The leaves last longer, grow larger and deal more damage.",
                  "ref": "Isaiah 55:11"
                },
                "ref": "Isaiah 55:10-11"
              },
              "road": {
                "name": "Road to Gaza",
                "desc": "Fires one extra scroll in each volley, with a small cooldown penalty.",
                "node": {
                  "name": "Chariot in the Desert",
                  "desc": "Fires two extra scrolls and shortens the volley cooldown.",
                  "ref": "Acts 8:28"
                },
                "ref": "Acts 8:26"
              }
            }
          }
        },
        "passive": {
          "helmet": {
            "paths": {
              "crown": {
                "name": "Crown of Salvation",
                "desc": "Increases max Salvation even more.",
                "node": {
                  "name": "Incorruptible Crown",
                  "desc": "Grants more max Salvation.",
                  "ref": "1 Corinthians 9:25"
                },
                "ref": "Ephesians 6:17"
              },
              "mercy": {
                "name": "Daily Mercy",
                "desc": "Grants slow Salvation regeneration even without Hope.",
                "node": {
                  "name": "Morning Renewal",
                  "desc": "Salvation regenerates faster.",
                  "ref": "Lamentations 3:22-23"
                },
                "ref": "Lamentations 3:22-23"
              },
              "steadfast": {
                "name": "Steadfast Helmet",
                "desc": "Slightly increases the chance to block a hit.",
                "node": {
                  "name": "Helmet of Victory",
                  "desc": "The block chance increases again.",
                  "ref": "Ephesians 6:17"
                },
                "ref": "Ephesians 6:17"
              }
            }
          },
          "belt": {
            "paths": {
              "righteousness": {
                "name": "Belt of Righteousness",
                "desc": "Increases the damage dealt by all weapons.",
                "node": {
                  "name": "Abundant Righteousness",
                  "desc": "Increases the damage of all weapons again.",
                  "ref": "Ephesians 6:14"
                },
                "ref": "Ephesians 6:14"
              },
              "truth": {
                "name": "Truth That Sets Free",
                "desc": "Increases the Faith gained from defeating enemies.",
                "node": {
                  "name": "Full Truth",
                  "desc": "The Faith gained increases again.",
                  "ref": "John 8:32"
                },
                "ref": "John 8:32"
              },
              "warrior": {
                "name": "War Readiness",
                "desc": "Deals additional damage while the hero is moving.",
                "node": {
                  "name": "Steadfast in Battle",
                  "desc": "The damage bonus while moving increases.",
                  "ref": "Ephesians 6:14"
                },
                "ref": "Ephesians 6:14"
              }
            }
          },
          "breast": {
            "paths": {
              "fortitude": {
                "name": "Unshakable Breastplate",
                "desc": "Increases the chance to block incoming hits.",
                "node": {
                  "name": "Armor of Righteousness",
                  "desc": "The additional block chance increases.",
                  "ref": "Ephesians 6:14"
                },
                "ref": "Ephesians 6:14"
              },
              "thorns": {
                "name": "Breastplate of Thorns",
                "desc": "Returns damage to nearby enemies when the hero is hurt.",
                "node": {
                  "name": "Holy Retaliation",
                  "desc": "The retaliation hurts more enemies and deals more damage.",
                  "ref": "Romans 12:19"
                },
                "ref": "Ephesians 6:14"
              },
              "refuge": {
                "name": "Refuge of Righteousness",
                "desc": "Slightly reduces damage taken, without letting a hit deal zero damage.",
                "node": {
                  "name": "Righteous Fortress",
                  "desc": "The damage reduction increases.",
                  "ref": "Psalm 91:2"
                },
                "ref": "Psalm 91:2"
              }
            }
          },
          "boots": {
            "paths": {
              "swiftness": {
                "name": "Swift Feet",
                "desc": "Further increases movement speed.",
                "node": {
                  "name": "Like the Deer",
                  "desc": "Movement speed increases again.",
                  "ref": "Psalm 18:33"
                },
                "ref": "Psalm 18:33"
              },
              "pilgrimage": {
                "name": "Pilgrim's Steps",
                "desc": "Increases the pickup range for Faith and coins.",
                "node": {
                  "name": "Illuminated Path",
                  "desc": "Pickup reaches even farther.",
                  "ref": "Psalm 119:105"
                },
                "ref": "Psalm 119:105"
              },
              "momentum": {
                "name": "Momentum of Peace",
                "desc": "Deals additional damage while the hero is moving.",
                "node": {
                  "name": "Steps of Victory",
                  "desc": "The damage bonus while moving increases.",
                  "ref": "Ephesians 6:15"
                },
                "ref": "Ephesians 6:15"
              }
            }
          },
          "grace": {
            "paths": {
              "gatherer": {
                "name": "Magnet of Grace",
                "desc": "Greatly increases the range for collecting Faith and coins.",
                "node": {
                  "name": "Distant Harvest",
                  "desc": "The pickup range increases again.",
                  "ref": "Ephesians 2:8"
                },
                "ref": "Ephesians 2:8"
              },
              "harvest": {
                "name": "Harvest of Faith",
                "desc": "Crystals grant more Faith experience.",
                "node": {
                  "name": "Abundant Harvest",
                  "desc": "The experience gained increases again.",
                  "ref": "Galatians 6:9"
                },
                "ref": "Galatians 6:9"
              },
              "abundance": {
                "name": "Abundant Grace",
                "desc": "Moderately improves pickup and Faith gain at the same time.",
                "node": {
                  "name": "Grace Upon Grace",
                  "desc": "Pickup and Faith gain increase again.",
                  "ref": "John 1:16"
                },
                "ref": "2 Corinthians 9:8"
              }
            }
          },
          "hope": {
            "paths": {
              "restoration": {
                "name": "Fountain of Hope",
                "desc": "Salvation regenerates more often.",
                "node": {
                  "name": "Rivers of Life",
                  "desc": "Regeneration becomes even more frequent.",
                  "ref": "John 7:38"
                },
                "ref": "Romans 15:13"
              },
              "endurance": {
                "name": "Perseverance",
                "desc": "Increases max Salvation.",
                "node": {
                  "name": "Persistent Runner",
                  "desc": "Increases max Salvation again.",
                  "ref": "Hebrews 12:1"
                },
                "ref": "Romans 5:3-4"
              },
              "shielding": {
                "name": "Guarded Hope",
                "desc": "Each regeneration pulse also grants a moment of protection.",
                "node": {
                  "name": "Anchor of the Soul",
                  "desc": "The protection lasts slightly longer.",
                  "ref": "Hebrews 6:19"
                },
                "ref": "Psalm 33:20"
              }
            }
          },
          "wisdom": {
            "paths": {
              "insight": {
                "name": "Eyes of Wisdom",
                "desc": "Increases the Faith experience gained.",
                "node": {
                  "name": "Wisdom From Above",
                  "desc": "The Faith experience increases again.",
                  "ref": "James 3:17"
                },
                "ref": "James 1:5"
              },
              "discernment": {
                "name": "Discernment",
                "desc": "Slightly increases the damage of all weapons.",
                "node": {
                  "name": "Full Knowledge",
                  "desc": "The damage bonus increases.",
                  "ref": "Philippians 1:9-10"
                },
                "ref": "Philippians 1:9-10"
              },
              "illumination": {
                "name": "Light in Understanding",
                "desc": "Recovers 10 Salvation whenever a level choice is completed.",
                "node": {
                  "name": "Lamp unto My Feet",
                  "desc": "The recovery on leveling up becomes 2 points.",
                  "ref": "Psalm 119:105"
                },
                "ref": "Psalm 119:130"
              }
            }
          },
          "fasting": {
            "paths": {
              "devotion": {
                "name": "Consecrated Fast",
                "desc": "Reduces the cooldown of all weapons.",
                "node": {
                  "name": "Spiritual Discipline",
                  "desc": "The cooldown drops even more.",
                  "ref": "1 Corinthians 9:27"
                },
                "ref": "Matthew 6:17-18"
              },
              "discipline": {
                "name": "Self-Control",
                "desc": "Increases the speed of projectiles and of the weapons that fire them.",
                "node": {
                  "name": "Full Perseverance",
                  "desc": "Projectiles become even faster.",
                  "ref": "Galatians 5:22-23"
                },
                "ref": "Galatians 5:22-23"
              },
              "stillness": {
                "name": "Silence and Prayer",
                "desc": "Slightly increases the critical hit chance.",
                "node": {
                  "name": "Deep Vigil",
                  "desc": "The critical chance increases again.",
                  "ref": "Mark 1:35"
                },
                "ref": "Mark 1:35"
              }
            }
          },
          "watch": {
            "paths": {
              "sentinel": {
                "name": "Vigilant Watchtower",
                "desc": "Increases the attack range of weapons.",
                "node": {
                  "name": "Sentinel of the Dawn",
                  "desc": "The attack range increases again.",
                  "ref": "Ezekiel 33:7"
                },
                "ref": "Ezekiel 33:7"
              },
              "precision": {
                "name": "Precise Gaze",
                "desc": "Increases the damage dealt by weapons.",
                "node": {
                  "name": "Steady Eyes",
                  "desc": "Weapon damage increases again.",
                  "ref": "Proverbs 4:25"
                },
                "ref": "Proverbs 4:25"
              },
              "vigilance": {
                "name": "Attentive Vigil",
                "desc": "Moderately reduces the cooldown of weapons.",
                "node": {
                  "name": "Constant Vigil",
                  "desc": "The cooldown drops again.",
                  "ref": "1 Peter 5:8"
                },
                "ref": "1 Peter 5:8"
              }
            }
          },
          "eagle": {
            "paths": {
              "wings": {
                "name": "Renewed Wings",
                "desc": "Increases the hero's speed.",
                "node": {
                  "name": "Rising to the Heights",
                  "desc": "Speed increases again.",
                  "ref": "Isaiah 40:31"
                },
                "ref": "Isaiah 40:31"
              },
              "soar": {
                "name": "Watchman's Flight",
                "desc": "Projectiles and attacks become faster.",
                "node": {
                  "name": "Beyond the Clouds",
                  "desc": "Attack speed increases again.",
                  "ref": "Isaiah 40:31"
                },
                "ref": "Isaiah 40:31"
              },
              "dive": {
                "name": "Eagle's Dive",
                "desc": "Deals additional damage while the hero moves.",
                "node": {
                  "name": "Mighty Wings",
                  "desc": "The damage bonus while moving increases.",
                  "ref": "Deuteronomy 32:11"
                },
                "ref": "Deuteronomy 32:11"
              }
            }
          },
          "fervor": {
            "paths": {
              "zeal": {
                "name": "Burning Zeal",
                "desc": "Reduces the cooldown of weapons.",
                "node": {
                  "name": "Never Lacking in Zeal",
                  "desc": "The cooldown drops even more.",
                  "ref": "Romans 12:11"
                },
                "ref": "Romans 12:11"
              },
              "flame": {
                "name": "Inner Flame",
                "desc": "Increases the damage dealt by weapons.",
                "node": {
                  "name": "Stir Up the Gift",
                  "desc": "Damage increases again.",
                  "ref": "2 Timothy 1:6"
                },
                "ref": "2 Timothy 1:6"
              },
              "momentum": {
                "name": "Fervent Advance",
                "desc": "Increases the speed of projectiles.",
                "node": {
                  "name": "Prize of the Calling",
                  "desc": "Projectiles become even faster.",
                  "ref": "Philippians 3:14"
                },
                "ref": "Philippians 3:14"
              }
            }
          }
        },
        "active": {
          "judgment": {
            "paths": {
              "echo": {
                "name": "Echo of Judgment",
                "desc": "Divine Judgment releases a second sacred wave with reduced damage.",
                "node": {
                  "name": "Three Trumpets",
                  "desc": "The second wave becomes much stronger.",
                  "ref": "Revelation 8:6"
                },
                "ref": "Psalm 96:13"
              },
              "bossbane": {
                "name": "Sentence Against the Giants",
                "desc": "Divine Judgment deals much more damage to bosses.",
                "node": {
                  "name": "Righteous Judge",
                  "desc": "The damage bonus against bosses increases.",
                  "ref": "Psalm 9:8"
                },
                "ref": "Psalm 96:13"
              },
              "cleansing": {
                "name": "Purification",
                "desc": "When Divine Judgment activates, all enemy projectiles in flight are dispelled.",
                "node": {
                  "name": "Light That Scatters the Darkness",
                  "desc": "The purification also emits a small extra wave.",
                  "ref": "John 1:5"
                },
                "ref": "Psalm 51:10"
              }
            }
          },
          "refuge": {
            "paths": {
              "fortress": {
                "name": "Fortress of the Most High",
                "desc": "Refuge of the Most High keeps the invincibility for longer.",
                "node": {
                  "name": "Strong Tower",
                  "desc": "The protection's duration increases again.",
                  "ref": "Proverbs 18:10"
                },
                "ref": "Psalm 91:1-2"
              },
              "purge": {
                "name": "Purifying Shield",
                "desc": "Activating the Refuge removes enemy projectiles and pushes nearby demons back.",
                "node": {
                  "name": "Safe Shelter",
                  "desc": "The knockback hits a larger area.",
                  "ref": "Psalm 91:4"
                },
                "ref": "Psalm 91:4"
              },
              "swift": {
                "name": "Steps of the Most High",
                "desc": "The hero gains temporary speed when activating the Refuge.",
                "node": {
                  "name": "Clear Path",
                  "desc": "The speed boost lasts longer.",
                  "ref": "Psalm 18:33"
                },
                "ref": "Psalm 18:33"
              }
            }
          },
          "shepherd": {
            "paths": {
              "overflow": {
                "name": "Overflowing Cup",
                "desc": "Blessing of the Shepherd restores more Salvation.",
                "node": {
                  "name": "Goodness and Mercy",
                  "desc": "The heal increases again.",
                  "ref": "Psalm 23:6"
                },
                "ref": "Psalm 23:5"
              },
              "restoration": {
                "name": "Renewal of the Shepherd",
                "desc": "After healing, the hero regenerates Salvation for a few seconds.",
                "node": {
                  "name": "Green Pastures",
                  "desc": "The regeneration lasts longer.",
                  "ref": "Psalm 23:2-3"
                },
                "ref": "Psalm 23:3"
              },
              "ward": {
                "name": "Protecting Staff",
                "desc": "Blessing of the Shepherd also grants a brief protective shield.",
                "node": {
                  "name": "Comfort of the Valley",
                  "desc": "The protective shield lasts longer.",
                  "ref": "Psalm 23:4"
                },
                "ref": "Psalm 23:4"
              }
            }
          },
          "sunstop": {
            "paths": {
              "longday": {
                "name": "Prolonged Day",
                "desc": "The sun hasted not to go down: the invulnerability lasts longer.",
                "node": {
                  "name": "Almost a Whole Day",
                  "desc": "The duration increases again.",
                  "ref": "Joshua 10:13"
                },
                "ref": "Joshua 10:13"
              },
              "hail": {
                "name": "Stones From Heaven",
                "desc": "On activation, stones fall from the sky and hurt nearby demons.",
                "node": {
                  "name": "Rain of Beth-horon",
                  "desc": "Damage and range increase.",
                  "ref": "Joshua 10:11"
                },
                "ref": "Joshua 10:11"
              },
              "fought": {
                "name": "The Lord Fought",
                "desc": "At the end of the effect, the hero recovers Salvation.",
                "node": {
                  "name": "No Day Like It",
                  "desc": "The heal increases.",
                  "ref": "Joshua 10:14"
                },
                "ref": "Joshua 10:14"
              }
            }
          },
          "handsbattle": {
            "paths": {
              "fingers": {
                "name": "Fingers to Fight",
                "desc": "The blessing lasts longer.",
                "node": {
                  "name": "Tireless Hands",
                  "desc": "The duration increases again.",
                  "ref": "Exodus 17:12"
                },
                "ref": "Psalm 144:1"
              },
              "bronze": {
                "name": "Arms of Bronze",
                "desc": "During the effect, the hero also deals more damage.",
                "node": {
                  "name": "Girded With Strength",
                  "desc": "The damage bonus increases.",
                  "ref": "Psalm 18:39"
                },
                "ref": "Psalm 18:34"
              },
              "raised": {
                "name": "Raised Hands",
                "desc": "Attack speed gains even more.",
                "node": {
                  "name": "Aaron and Hur",
                  "desc": "The speed bonus increases again.",
                  "ref": "Exodus 17:12"
                },
                "ref": "Exodus 17:11"
              }
            }
          }
        }
      }
    },
    "skins": {
      "appearanceLabel": "APPEARANCE",
      "storyOf": "{name}'S STORY",
      "storySoon": "This hero's story is coming soon.",
      "reference": "Reference",
      "titleLib": "{name}'s Appearances",
      "title": "{name}'s Appearance"
    },
    "tutorial": {
      "step": "Tip {step}/{total}",
      "skip": "Skip tutorial",
      "gotIt": "Got it",
      "welcome": {
        "title": "Welcome, {name}!",
        "text": "You are a hero of faith and have just arrived on the battlefield. Your weapon attacks the nearest demon on its own: all you need to do is move and survive."
      },
      "moveTouch": "Drag your finger across the screen to move",
      "moveKeys": "Use W A S D or the arrow keys to move",
      "salvation": {
        "title": "Salvation (your health)",
        "text": "This is your Salvation bar. Every hit from a demon lowers it. If it reaches zero, your faith falters and the run ends."
      },
      "demons": {
        "title": "Demons!",
        "text": "They will chase you relentlessly. Keep moving so you don't get surrounded: your weapon already fires at them automatically."
      },
      "crystal": {
        "title": "Faith Crystal",
        "text": "Every defeated demon leaves a Faith crystal. Get close to collect it: it fills your Faith bar."
      },
      "levelUp": {
        "title": "You leveled up!",
        "text": "At each level you choose 1 of 3 blessings: weapons, gifts or abilities. Rarer cards are stronger. Pick one to continue."
      },
      "boss": {
        "title": "A boss has appeared!",
        "text": "Bosses are giant demons, much stronger than the regular ones. Its health shows on the bar up top. While it is alive, you are trapped in the arena: dodge the attacks and keep firing."
      },
      "dawn": {
        "title": "The dawn",
        "button": "See the dawn",
        "text": "This is the night clock. If you hold out until 10:00, the sun rises, the light destroys all the demons and you win the run. Let's see how it looks!"
      },
      "hint": {
        "faithBar": "The FAITH bar is filling up! Collect more crystals to level up.",
        "rack": "Your weapons and gifts are kept here."
      },
      "done": {
        "title": "Tutorial complete!",
        "button": "Go to the menu",
        "text": "Now you know the basics: survive, collect Faith, pick blessings, defeat the bosses and hold out until dawn. Nothing from this run was saved. Good journey!"
      },
      "paused": {
        "title": "Tutorial paused",
        "text": "Take a deep breath. When you are ready, pick up where you left off."
      }
    },
    "share": {
      "title": {
        "interrupted": "JOURNEY INTERRUPTED",
        "victory": "VICTORY IN FAITH!",
        "vigilEnded": "VIGIL ENDED",
        "defeat": "FAITH HAS FALTERED"
      },
      "sub": {
        "interrupted": "I reached {time} on this journey.",
        "victory": "I survived the whole night and defeated {kills} demons. Dawn has come!"
      },
      "fellTo": "I fell to {enemy} at {time}.",
      "heldOutVigil": "I held out for {time} in the vigil.",
      "shortOfDawn": "I was {time} short of dawn.",
      "against": " against {enemy}",
      "text": {
        "win": "I survived until dawn in Fé Survivor with {hero}! {kills} defeated, faith level {level}.",
        "interrupted": "I reached {time} in Fé Survivor with {hero}, faith level {level}.",
        "defeat": "I held out {time}{who} in Fé Survivor with {hero} (faith level {level}). Can you last longer?",
        "cta": "Resist the darkness until dawn! Download it free on the Play Store:"
      },
      "card": {
        "subtitle": "BIBLICAL ROGUELIKE",
        "weapons": "WEAPONS",
        "gifts": "GIFTS",
        "actives": "ACTIVES",
        "none": "None",
        "line1": "Resist the darkness until dawn!",
        "line2": "Download it free on the Play Store and prove your faith:"
      },
      "copiedCaption": "Text copied! Paste it in the image caption.",
      "copied": "Text copied!",
      "copyFail": "Could not copy.",
      "imageAlt": "Run image",
      "ready": "Your image is ready. Use the buttons below to send it.",
      "send": "Share",
      "saveImage": "Save image",
      "copyText": "Copy text",
      "unavailable": "Sharing is not available on this device. Copy the text.",
      "imageFail": "Could not generate the image."
    },
    "cloud": {
      "signIn": "Sign in to Google Play Games and try again.",
      "checkConnection": "Check your connection and try again.",
      "accessFail": "Could not access the backup. {reason}",
      "moreProgress": "A cloud backup has more progress. See Settings > Account.",
      "label": "Fé Survivor | {runs} runs",
      "saved": "Backup saved to the cloud!",
      "saveFail": "Could not save the backup. {reason}",
      "none": "No backup found on this Google Play Games account.",
      "unreadable": "The cloud backup is unreadable. Save a new backup.",
      "restoreTitle": "Restore the backup?",
      "restoreBody": "Backup from {date}: {runs} runs, best time {best}, {coins} coins.{br}This device: {localRuns} runs, best time {localBest}.{br}This device's progress will be replaced.",
      "restoreBtn": "Restore",
      "restoreFail": "Could not restore the backup right now. Try again.",
      "found": "Cloud backup found! Restore it in Settings > Account."
    },
    "xmas": {
      "ended": "Ended",
      "endsInHours": "Ends in {hours} h",
      "endsIn": {
        "one": "Ends in {days} day and {hours} h",
        "other": "Ends in {days} days and {hours} h"
      },
      "dateRange": "{start} to {end}",
      "play": "Play in Bethlehem",
      "questClaimed": "Completed{br}+{reward} gold claimed",
      "questProgress": "{p}/{goal}{br}+{reward} gold",
      "note": "Total quest rewards: {total} gold coins. The Christmas skins (200 gold each) are in each hero's Appearances tab and are yours forever."
    },
    "lucifer": {
      "bossName": "Lucifer · {form}",
      "banner": {
        "name": "LUCIFER",
        "light": "THE ANGEL OF LIGHT",
        "fallen": "THE FALLEN ANGEL"
      },
      "end": {
        "title": "LUCIFER DEFEATED!",
        "body": "The Eternal Vigil has come to an end.{br}“I beheld Satan as lightning fall from heaven.” {ref}",
        "ref": "Luke 10:18"
      },
      "unlock": {
        "name": "Lucifer",
        "body": "You won the final showdown of the Eternal Vigil. Lucifer is now available as a playable hero!",
        "hint": "Pick him on the hero selection screen."
      },
      "quest": "Defeat Lucifer in the Eternal Vigil (30:00)"
    },
    "bridge": {
      "adBusy": "Wait for the current ad to finish.",
      "adTimeout": "The ad took too long to load. Check your internet and try again.",
      "adWatchFull": "Watch the ad to the end to receive the reward.",
      "adNoFill": "No ad available right now{code}. Try again in a moment.",
      "adShowFail": "Could not show the ad{code}.",
      "adInitFail": "Failed to start ads{code}.",
      "purchaseNoToken": "purchase without token"
    },
    "toasts": {
      "getReady": "Get ready…",
      "blizzard": "Blizzard!",
      "royalDecree": "Royal Decree!",
      "lightCorrupts": "The light is corrupted…",
      "newPath": "New path: {name}",
      "wallsFall": "The walls fall!",
      "starGift": "The star brings a gift!",
      "giftNamed": "{name}!",
      "fallen": "The light goes out: Fallen Angel!",
      "rise": "Redemption: Angel of Light!",
      "rapture": "The Spirit of the Lord carries you away!"
    },
    "powerHud": {
      "canto": "Song",
      "decree": "Decree",
      "march": "March",
      "gift": "Gift: {name}",
      "rapture": "Caught Away"
    },
    "gifts": {
      "gold": "Gold",
      "incense": "Incense",
      "myrrh": "Myrrh"
    }
  }
});
