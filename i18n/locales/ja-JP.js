/* Fé Survivor — i18n/locales/ja-JP.js
   日本語（日本）。全2,963キーを収録。用語集・翻訳バッチは i18n/staging/ja-JP/ に保存。
   Noto Sans JP を標準書体とし、DotGothic16 はピクセル調の装飾要素に使用します。
*/
FEI18N.registerLocale("ja-JP", {
  "meta": {
    "name": "Japanese (Japan)",
    "nativeName": "日本語（日本）",
    "direction": "ltr",
    "intlLocale": "ja-JP",
    "flag": "JP",
    "status": "complete"
  },
  "translations": {
    "settings": {
      "tabs": {
        "language": "言語",
        "audio": "サウンド",
        "video": "画面",
        "controls": "操作",
        "access": "アクセシビリティ",
        "about": "情報",
        "account": "アカウント"
      },
      "language": {
        "title": "言語",
        "desc": "ゲームの表示言語を選択してください",
        "applied": "言語を変更しました",
        "hint": "言語を適用するため、ゲームを短時間再読み込みします。プレイデータは保持されます。",
        "applying": "言語を適用中…",
        "aiNote": "この翻訳は生成AIの支援を受け、人の手で作成されています。",
        "reportButton": "翻訳の誤りを報告",
        "reportSubject": "Fé Survivor・翻訳の問題（{lang}）"
      },
      "audio": {
        "music": "音楽"
      },
      "video": {
        "quality": {
          "high": {
            "name": "高画質",
            "desc": "最高画質で表示します。端末の動作が重くなると、自動的に画質を下げます。"
          },
          "medium": {
            "name": "標準",
            "desc": "パーティクルを減らし、影と霧を控えめにします。"
          },
          "saver": {
            "name": "省電力",
            "desc": "性能とバッテリー持ちを優先します。加算発光を無効にし、輪郭を簡潔に表示します。"
          },
          "title": "グラフィック品質"
        },
        "readability": {
          "standard": {
            "name": "標準",
            "desc": "武器エフェクトを通常の不透明度で表示します。"
          },
          "enhanced": {
            "name": "強調",
            "desc": "敵が多いときは範囲エフェクトを透過し、敵の輪郭がエフェクトの手前に表示されます。"
          },
          "title": "戦闘中の見やすさ"
        },
        "hitbox": {
          "label": "当たり判定を表示",
          "desc": "衝突範囲：敵（白）、敵の弾（オレンジ）、英雄（緑）"
        },
        "fx": {
          "label": "視覚エフェクト",
          "desc": "画面の揺れ、霧、フラッシュ、パーティクル"
        },
        "fog": {
          "label": "霧",
          "descOn": "最低30%（ボス戦・最後の刻）",
          "descOff": "視覚エフェクトを有効にすると調整できます"
        },
        "fps": {
          "title": "FPS上限",
          "desc": "性能の低いスマートフォンやPCで役立ちます",
          "noLimit": "上限なし"
        },
        "showFps": {
          "label": "FPSを表示",
          "desc": "ゲーム画面に1秒あたりのフレーム数を表示します"
        }
      },
      "controls": {
        "touchOnly": "（タッチ画面で有効）",
        "attack": {
          "title": "攻撃",
          "descTouch": "手動：片側で移動し、反対側で狙って攻撃します",
          "descMouse": "手動：マウスで狙ってクリックします（長押しで連射）",
          "manual": "攻撃：手動",
          "auto": "攻撃：自動"
        },
        "joystick": {
          "title": "ジョイスティック",
          "desc": "フローティングはタッチした位置に表示され、固定は常に同じ位置に表示されます。",
          "fixed": "固定",
          "floating": "フローティング"
        },
        "joystickSide": {
          "title": "ジョイスティックの位置",
          "desc": "左：左側で移動し、右側で狙います。右にすると左右が入れ替わり、スキルボタンの位置も変わります。",
          "right": "右",
          "left": "左"
        },
        "vibration": {
          "label": "振動",
          "desc": "スマートフォンでダメージ、スキル、通知を振動で知らせます"
        },
        "vibrationLevel": {
          "low": "弱",
          "normal": "普通",
          "strong": "強"
        },
        "vibrationStrength": {
          "title": "振動の強さ",
          "desc": "振動フィードバックの長さです。"
        },
        "camera": {
          "title": "カメラの高さ",
          "desc": "ポーズ中にズームを調整します。0×は安全な最小限度を使用します。"
        }
      },
      "access": {
        "autoPause": {
          "label": "自動一時停止",
          "desc": "ゲームを離れたり、別のアプリに切り替えたりすると自動で一時停止します"
        },
        "tutorial": {
          "title": "チュートリアル",
          "desc": "最初の案内プレイをもう一度確認します。進行状況は保存されません。"
        },
        "howToPlay": {
          "title": "遊び方",
          "desc": "操作方法と目標"
        },
        "sansFont": {
          "label": "サンセリフフォント",
          "desc": "小さな文字を読みやすくするため、ゲーム内フォントをInterに変更します"
        }
      },
      "common": {
        "play": "プレイ",
        "open": "開く",
        "appOnly": "インストール済みアプリでのみ利用できます。",
        "restore": "復元"
      },
      "about": {
        "documents": "ドキュメント",
        "terms": {
          "title": "利用規約",
          "soon": "利用規約は近日公開予定です。"
        },
        "privacy": "プライバシーポリシー",
        "helpHeading": "ヘルプと評価",
        "desktopDemoHeading": "デスクトップでプレイ - ブラウザ版デモ",
        "rate": {
          "title": "ゲームを評価",
          "desc": "Playストアでの評価が励みになります。",
          "button": "評価する"
        },
        "support": {
          "title": "サポート・ご意見",
          "desc": "メールでお問い合わせください。",
          "button": "送信"
        },
        "social": "ソーシャルメディア",
        "socialSoon": "{name}：リンクは近日公開予定です。"
      },
      "account": {
        "appVersion": "アプリのバージョン",
        "playerId": {
          "title": "プレイヤーID",
          "desc": "サポートに問い合わせる際は、このIDをお知らせください。タップするとコピーできます。",
          "copied": "IDをコピーしました！"
        },
        "cloud": {
          "heading": "クラウドバックアップ",
          "status": "Google Play Games：{state}。{backup}",
          "connected": "接続済み",
          "disconnected": "未接続",
          "lastBackup": "最終バックアップ：{date}。",
          "noBackup": "この端末にはバックアップがありません。",
          "save": {
            "title": "クラウドに保存",
            "button": "保存",
            "busy": "保存中…"
          },
          "restore": {
            "title": "クラウドから復元",
            "desc": "この端末の進行状況をバックアップで置き換えます。購入内容は保持されます。",
            "busy": "取得中…"
          },
          "auto": {
            "label": "自動バックアップ",
            "desc": "各プレイ終了時に自動保存します"
          }
        },
        "purchases": {
          "heading": "購入",
          "restoreTitle": "購入を復元",
          "restoreDesc": "このGoogleアカウントで購入した「広告を削除」と各種パックを復元します。",
          "restoreBusy": "確認中…"
        },
        "data": {
          "heading": "データ",
          "delete": "削除",
          "confirm": "もう一度タップ",
          "deleteTitle": "進行状況を削除",
          "deleteDesc": "この端末の進行状況を削除します。購入内容は保持されます。",
          "deleteFail": "今は進行状況を削除できません。もう一度お試しください。"
        }
      }
    },
    "ui": {
      "news": {
        "title": "バージョン情報",
        "empty": "このバージョンの更新情報はありません。"
      },
      "boot": {
        "loading": "読み込み中",
        "preparing": "ゲームを準備中…",
        "signingIn": "Google Play Gamesにログイン中…",
        "tapToStart": "タップして開始",
        "lang": {
          "title": "言語を選択",
          "detected": "端末の言語",
          "other": "その他の言語"
        }
      },
      "skins": {
        "change": "変更",
        "equipped": "装備中",
        "shop": "ショップ",
        "done": "完了",
        "needCoins": "スキン{name}の購入にはコインがあと{missing}枚必要です。"
      },
      "upgrade": {
        "needCoins": "この強化にはコインがあと{missing}枚必要です。"
      },
      "play": {
        "signIn": "Google Play Gamesにログイン",
        "signInSub": "ランキングで競い、実績を保存するにはログインしてください。",
        "signInAch": "実績を確認するにはGoogle Play Gamesにログインしてください。"
      },
      "run": {
        "coinsSaved": "+{amount}コインを獲得済み",
        "coinsGained": "+{amount}コイン！"
      },
      "daily": {
        "toast": "本日のチャレンジ | {hero} | {world}",
        "points": "本日のスコア"
      },
      "powers": {
        "stopped": "{name}：{seconds}秒間、時が止まりました",
        "attackBuff": "{name}：{seconds}秒間、攻撃力+{pct}%",
        "cooldown": "{name}：あと{seconds}秒で使用可能",
        "speedBuff": "攻撃速度+{pct}%（{seconds}秒間）。",
        "royalShield": "王妃の勇気：神の盾",
        "arrowLabel": "合図の矢",
        "stoneLabel": "滑らかな石"
      },
      "settings": {
        "eraseConfirm": "すべて削除しますか？もう一度タップしてください"
      },
      "store": {
        "confirmBuy": "購入しますか？（{coins}）",
        "orUnlock": "または、今すぐ永久にアンロック：",
        "waitPrev": "前の購入が完了するまでお待ちください。"
      },
      "profile": {
        "nameMin": "{min}文字以上入力してください。"
      },
      "weather": {
        "sandstorm": "砂嵐",
        "sandstormSub": "風がすべてを押し流します",
        "sandstormNow": "砂嵐発生！",
        "snow": "吹雪",
        "snowSub": "雪が道を覆います"
      },
      "backup": {
        "replaceTitle": "バックアップを置き換えますか？",
        "replaceBody": "クラウドのバックアップ（{date}）には{runs}回のプレイがあります。この端末には{localRuns}回あります。今保存すると、進行状況の少ないバックアップで置き換えられます。",
        "replaceBtn": "置き換える"
      },
      "enemy": {
        "frostDecree": "霜の勅令",
        "herodDecree": "ヘロデの勅令"
      },
      "toast": {
        "runToLight": "黄金の光へ走れ！",
        "hellFire": "地獄の炎！印の範囲から離れてください"
      },
      "language": {
        "coverage": "翻訳率 {pct}%"
      }
    },
    "gameplay": {
      "toast": {
        "killMilestone": "悪魔を{count}体撃破！",
        "bossDefeatedVigil": "ボス撃破！見張りは続きます。",
        "dragonFell": "ドラゴンが倒れた！夜明けまで耐え抜け！",
        "bossDefeatedArk": "ボス撃破！契約の箱が現れた。",
        "activeSlotsFull": "このモードでは、アクティブスキルをすでに2つ所持しています。",
        "masteryReached": "熟練度達成：{name}",
        "breadOfLife": "いのちのパン +{amount} 生命力",
        "manna": "天からのマナ！すべての信仰があなたのもとへ集まる。",
        "divineShield": "神の盾：{seconds}秒間無敵",
        "ark": "契約の箱！",
        "fireFromHeaven": "天からの火！",
        "iceFromHeaven": "天からの氷！敵は{seconds}秒間凍結します。",
        "resurrectionMantle": "復活のマント！生命力が回復した。",
        "batSwarm": "悪魔のコウモリの群れが押し寄せる！",
        "demonsSurround": "悪魔に囲まれています！",
        "eliteApproaches": "強力な悪魔が近づいている。",
        "vigilStart": "永遠の見張り：夜明けは来ない。できる限り長く生き延びろ！",
        "nightStart": "闇に立ち向かえ！信仰こそ力だ。",
        "resistDarkness": "闇に立ち向かえ！",
        "keepOneBlessing": "この選択のために、祝福を1つ以上残してください。",
        "blessingBanished": "このプレイでは祝福が除外されました。",
        "demonsRetreat": "悪魔たちが退いていく！",
        "demonsCalled": "悪魔たちが召喚された！",
        "lowSalvation": "生命力が少ない！いのちのパンを探してください。",
        "somethingTerrible": "恐ろしい何かが起きようとしている…",
        "bossWeakening": "ボスが弱っている！",
        "reborn": "再び立ち上がった！祝福を選べ。",
        "supremeEvolution": "究極進化：{name}！",
        "deborahSong": "デボラの歌：信仰があなたのもとへ集まる。",
        "nazireeFury": "ナジル人の怒り！",
        "watersParted": "海が分かれた！",
        "questComplete": "任務達成：{name}（+{reward}ゴールド）",
        "winterSpirits": "冬の精霊が召喚された！",
        "skyFallsSilent": "天が静まり返る…何かが近づいている。",
        "summonWraiths": "悪魔の亡霊が召喚された！",
        "summonAngels": "光の天使たちが召喚された！",
        "supremeReady": "究極進化の準備完了：{name}！次の契約の箱に現れます。"
      },
      "banner": {
        "finalHour": {
          "title": "最後の刻",
          "sub": "悪魔たちが狂暴化する。"
        },
        "supremeEvolution": "究極進化"
      },
      "timeMsg": {
        "stillStanding": "まだ耐えている。続けよう！",
        "demonsStronger": "悪魔たちはさらに強くなっていく…",
        "halfNight": "夜の半分が過ぎた！耐え抜け！",
        "darkness": "闇が深まっていく…",
        "oneMinute": "夜明けまであと1分！",
        "dawnComing": "夜明けが近づいている！",
        "littleMore": "あと少し…"
      },
      "hint": {
        "moveTouch": "画面の左側をドラッグして移動します。",
        "moveKeys": "WASDキーまたは矢印キーで移動します。",
        "aimTouch": "画面の右側をドラッグして狙い、攻撃します。",
        "aimMouse": "マウスで狙い、クリックして攻撃します。",
        "autoFire": "武器は自動で発射されます。",
        "crystals": "青い結晶を集めると信仰を獲得できます。",
        "levelUp": "レベルアップしたら、よく考えて選びましょう！"
      },
      "hitBy": {
        "explosiveDemon": "爆発する悪魔",
        "bossFlames": "ボスの炎"
      },
      "worldUnlocked": "ワールド解放：{name}！"
    },
    "menu": {
      "shop": "王国の宝",
      "achievements": "証し",
      "ranking": "ランキング",
      "meta": "所持コイン：{coins} | ベストタイム：{best} | プレイ回数：{runs}",
      "world": "ワールド：{name}",
      "daily": "本日のチャレンジ",
      "dailyDone": "本日のチャレンジ（達成済み）",
      "news": "お知らせ",
      "chooseHero": "信仰の英雄を選んでください"
    },
    "hud": {
      "level": "レベル {level}",
      "salvation": "生命力 {hp}/{max}",
      "objective": {
        "defeat": "{name}を倒せ！",
        "surviveFirstBoss": "生き延びろ | 最初のボスまで{seconds}秒",
        "surviveNextBoss": "生き延びろ | 次のボスまで{seconds}秒",
        "dawn": "夜明けまで耐えろ | 残り{seconds}秒",
        "survive": "生き延びろ"
      },
      "slot": {
        "title": "{name} | レベル{level}",
        "pathMastered": "{path} | 熟練度：{mastery}",
        "pathEvolving": "{path} | 進化ルート",
        "supreme": "✦ 究極進化：{name}",
        "supremeReady": "✦ 究極進化の準備完了：次の契約の箱に現れます。",
        "emptyWeapon": "空き武器スロット",
        "emptyGift": "空き賜物スロット"
      },
      "faith": "信仰",
      "pause": "一時停止",
      "coinsLabel": "コイン",
      "supremeTag": "✦ 究極進化",
      "faithMult": "信仰 ×{n}"
    },
    "endScreen": {
      "weapons": "武器",
      "gifts": "賜物",
      "title": {
        "interrupted": "旅は中断された",
        "victory": "信仰の勝利！",
        "vigilEnded": "見張り終了",
        "defeat": "信仰が揺らいだ"
      },
      "stat": {
        "time": "時間",
        "defeated": "撃破数",
        "faithLevel": "信仰レベル",
        "coins": "コイン"
      },
      "newRecord": "新記録",
      "restart": "再挑戦",
      "note": {
        "won": "夜を耐え抜き、悪魔を{kills}体倒しました。夜が明けました！",
        "interrupted": "コインは保存されました。{time}まで到達しました。",
        "fellTo": "{time}に{enemy}に倒されました。",
        "vigilEnded": "あなたの見張りは終わりました。",
        "shortOfDawn": "夜明けまであと{time}足りませんでした。"
      },
      "tipPrefix": "ヒント：",
      "revive": "復活",
      "watchAd": "広告を見る",
      "tryAgain": "もう一度",
      "menu": "メニュー"
    },
    "screen": {
      "shop": "王国の宝",
      "achievements": "証し",
      "ranking": "ランキング",
      "settings": "設定",
      "hero": "英雄を選択",
      "evolutions": "武器の進化",
      "worlds": "ワールドを選択",
      "daily": "本日のチャレンジ",
      "library": "図鑑",
      "store": "ショップ",
      "modes": "モードを選択",
      "prep": "旅の準備",
      "rate": "ゲームを評価",
      "profile": "プロフィール",
      "xmas": "クリスマスイベント"
    },
    "common": {
      "back": "戻る",
      "continue": "続ける",
      "comingSoon": "近日公開",
      "close": "閉じる",
      "notNow": "今はしない",
      "save": "保存",
      "cancel": "キャンセル",
      "previous": "前へ",
      "next": "次へ",
      "linkError": "リンクを開けませんでした。",
      "max": "最大"
    },
    "hero": {
      "locked": "ロック中",
      "selected": "選択中",
      "masteryLevel": "熟練度 Lv.{level}",
      "section": {
        "attributes": "能力値",
        "startWeapon": "初期武器",
        "grace": "恵み",
        "unlock": "解放方法",
        "heroGrace": "英雄の恵み",
        "personalGrace": "固有の恵み",
        "mastery": "熟練度",
        "heroicPower": "英雄の力"
      },
      "attr": {
        "salvation": "生命力",
        "power": "攻撃力",
        "steps": "歩み",
        "wisdom": "知恵",
        "reach": "射程"
      },
      "unlock": {
        "lucifer": "永遠の見張りの最終決戦に勝利する。",
        "store": "ショップで解放する。"
      },
      "bonus": "ボーナス：{bonus}",
      "noGrace": {
        "name": "なし",
        "desc": "この英雄には特別な恵みがありません。"
      },
      "noGraceLib": {
        "name": "なし",
        "desc": "パッシブ、シールド、回復なし。熟練者向けのチャレンジです。"
      },
      "noMastery": {
        "name": "熟練度なし",
        "desc": "クラスボーナスはありません。"
      },
      "nextMastery": "次のM{n}・{name}",
      "masteryReq": "{hero}で{quest}を達成：{perk}",
      "maxMastery": "最大熟練度",
      "levelShort": "Lv.{level}",
      "unlocked": {
        "title": "{name}を解放！",
        "sub": "英雄画面で選択してください",
        "badge": "新しい英雄"
      },
      "watchAd": "広告を見る（{n}/{total}）",
      "wallet": "所持コイン：{coins}枚",
      "walletAvg": " | 1プレイ平均{avg}枚（{runs}回）",
      "questAds": "広告を{total}回視聴（{n}/{total}）",
      "goToStore": "ショップへ",
      "defaultName": "英雄",
      "hud": {
        "zeal": "熱意 ×{n}",
        "furyActive": "激怒！",
        "fury": "怒り",
        "fireFromHeaven": "天からの火",
        "waters": "水",
        "freeSwaps": "無料変更 {n}回",
        "fallenAngel": "堕天使",
        "angelOfLight": "光の天使"
      }
    },
    "modes": {
      "dawn": {
        "name": "夜明け",
        "desc": "基本モード。夜の10分間を生き延び、5体のボスを倒して夜明けを迎えましょう。"
      },
      "vigil": {
        "name": "永遠の見張り",
        "desc": "夜明けはありません。プレイは倒れるまで続きます。ボスは90秒ごとに再出現し、敵は絶えず強くなります。武器6つ、賜物6つ、アクティブスキル3つまで装備できます。信仰の獲得速度は遅くなります。できる限り長く生き延びましょう。",
        "unlockHint": "夜明けモードで勝利する",
        "locked": "夜明けモードで一度勝利すると、永遠の見張りが解放されます。"
      },
      "upcoming": {
        "name": "近日公開",
        "desc": "新しいモードを準備中です。"
      },
      "play": "プレイ"
    },
    "ads": {
      "testTitle": "テスト広告",
      "simRewarded": "リワード広告をシミュレート中…",
      "simInterstitial": "インタースティシャル広告をシミュレート中…",
      "unavailable": "現在、広告を利用できません。",
      "loading": "広告を読み込み中…",
      "unavailableRetry": "現在、広告を利用できません。少し待ってからもう一度お試しください。",
      "rewardChoiceTools": "リワード広告：このプレイで「除外」と「スキップ」の使用回数がそれぞれ1回増えます。",
      "dailyLimit": "1日の上限",
      "coinAds": "コイン広告",
      "plusCoins": "+{amount}コイン",
      "adLeft": "広告・本日の残り{left}回",
      "bonus": "広告ボーナス",
      "interstitialIncoming": "まもなく短い広告が再生されます…",
      "inSeconds": "{n}秒後"
    },
    "choiceTools": {
      "newBlessings": "新しい祝福（広告）",
      "plusOneEach": "+1ずつ | 広告",
      "banish": "除外",
      "skip": "スキップ",
      "banishTitle": "このプレイの今後の選択肢から祝福を1つ除外します。",
      "skipTitle": "祝福を選ばずに選択を終了し、少量のXPを獲得します。",
      "banishPrompt": "祝福カードをタップして、このプレイから除外してください。",
      "freeRerolls": "新しい祝福（無料{n}回）"
    },
    "levelUp": {
      "title": {
        "slingEvolved": "ダビデの投石器が進化した！",
        "evolved": "{name}が進化！",
        "awakened": "{name}が覚醒！",
        "ark": "契約の箱の祝福",
        "start": "初期の祝福",
        "reborn": "復活！レベル{level}",
        "levelUp": "信仰レベル上昇！レベル{level}"
      },
      "sub": {
        "sling": "投石器の進化ルートを選んでください。このプレイで選べるのは1つだけです。",
        "route": "ルートを選んでください。ルートの熟練度は次回以降の選択肢に現れます。",
        "slots": "武器 {weapons}/{weaponSlots} | 賜物 {gifts}/{giftSlots} | {actives} — スキップしたカードはしばらく再登場しません",
        "choose": "スキルを選んでください"
      },
      "tag": {
        "level": "レベル {from} → {to}",
        "newWeapon": "新しい武器 | {n}/{max}",
        "levelOfMax": "レベル {from} → {to}/{max}",
        "newGift": "新しい賜物 | {n}/{max}",
        "activeLevel": "アクティブ | レベル {from} → {to}",
        "newActive": "アクティブスキル | {control} {n}",
        "evoPath": "進化 | ルート",
        "mastery": "✦ 伝説の熟練度 ✦",
        "evolution": "進化 | {name}",
        "blessing": "祝福"
      },
      "control": {
        "button": "ボタン",
        "key": "キー"
      },
      "desc": {
        "cooldown": "クールダウン {seconds}秒。",
        "cooldownCut": "クールダウン −{pct}%。",
        "power": "威力 ×{value}"
      },
      "heal": {
        "name": "パンの祝福",
        "desc": "生命力を{amount}回復。",
        "ref": "ヨハネによる福音書 6:35"
      },
      "offer": {
        "name": "献げ物",
        "desc": "+{amount}コイン。",
        "ref": "ルカによる福音書 21:1"
      },
      "actives": {
        "unlimited": "アクティブ {count}（上限なし）",
        "limited": "アクティブ {count}/{max}"
      },
      "stamp": {
        "supreme": "✦ 究極進化 ✦"
      }
    },
    "store": {
      "product": {
        "starter": "スターターパック",
        "noads": "広告を削除",
        "coins1": "コイン袋",
        "coins2": "コイン金庫",
        "coins3": "王家の宝"
      },
      "tag": {
        "mostPopular": "人気",
        "bestValue": "お得"
      },
      "section": {
        "coins": "コイン",
        "heroes": "英雄",
        "skins": "スキン",
        "icons": "アイコン",
        "extras": "広告と購入"
      },
      "badge": {
        "oneTime": "1回限定",
        "single": "限定"
      },
      "deny": {
        "hero": "{name}を解放するにはコインがあと{missing}枚必要です。",
        "icon": "アイコン{name}を解放するにはコインがあと{missing}枚必要です。"
      },
      "confirmPurchase": "購入を確定しますか？（{cost}）",
      "heroUnlocked": {
        "title": "英雄を解放",
        "sub": "{name}を英雄画面で使用できるようになりました。"
      },
      "iconUnlocked": {
        "title": "アイコンを解放",
        "sub": "{name}をプロフィールで使用できるようになりました。"
      },
      "offers": {
        "title": "おすすめ商品",
        "hint": "横にスワイプして他の商品を確認できます。"
      },
      "starter": {
        "subShort": "コイン{coins}枚 | {hero} | {world}",
        "unlocked": "スターターパック解放！",
        "hint": "旅を始めるための1回限りの特別オファーです。",
        "subLong": "コイン{coins}枚 | 英雄{hero} | {world} | インタースティシャル広告なし"
      },
      "coinsCount": "コイン{count}枚",
      "coinsAdded": "ウォレットにコインを{amount}枚追加しました。",
      "coinPacks": "コインパック",
      "bonus": "ボーナス +{pct}%",
      "owned": "所持済み",
      "heroes": {
        "hint": "コインで解放し、準備画面で英雄を選んでください。",
        "earnInGame": "ゲーム内で獲得"
      },
      "unlocked": "解放済み",
      "unlockCost": "解放 | コイン{cost}枚",
      "skins": {
        "title": "英雄のスキン",
        "hint": "各スキンはコイン{price}枚です。専用プロフィールアイコンも付属します。ここか英雄画面で装備できます。"
      },
      "requires": "必要条件：{name}",
      "inUse": "使用中",
      "equip": "装備",
      "skinEquipped": "スキンを装備しました：{name}",
      "buyCost": "購入 | コイン{cost}枚",
      "free": "無料",
      "rarity": {
        "rare": "レア",
        "epic": "エピック",
        "legendary": "レジェンド"
      },
      "useOnProfile": "プロフィールに使用",
      "iconUpdated": "アイコンを更新しました！",
      "demonIconDefault": "プロフィール用の悪魔アイコン。",
      "icons": {
        "title": "プロフィールアイコン",
        "hint": "悪魔やボスのアイコンを購入してプロフィールに設定できます。英雄アイコンは英雄の解放時に、スキンアイコンはスキン購入時に付属します（スキンタブ）。",
        "demons": "悪魔",
        "demonsHint": "すべてコイン{cost}枚です。",
        "bosses": "ボス",
        "bossesHint": "ボスが強いほど、アイコンの価格も高くなります。"
      },
      "noads": {
        "sub": "広告に邪魔されずにプレイできます。任意の報酬広告は引き続き利用できます。",
        "removed": "広告を削除しました",
        "thanks": "ゲームを応援してくださりありがとうございます！"
      },
      "purchased": "購入済み",
      "buy": "購入",
      "starterModal": {
        "sub": "初回購入 | 1回限定オファー",
        "hero": "士師サムソン：英雄を解放",
        "world": "{world}：ワールドを解放（コイン+25%）",
        "noAds": "インタースティシャル広告を永久に削除",
        "buyFor": "{price}で購入",
        "note": "1回限りのオファーです。再登場しません。"
      },
      "legacyConverted": "以前の財宝をコインに変換しました：+{amount}コイン。",
      "adCoin": {
        "free": "+{amount} 無料",
        "tomorrow": "明日無料",
        "limit": "本日の広告{max}回をすべて利用しました。明日またお越しください！",
        "gained": "+{amount}コイン！"
      },
      "skinUnlocked": {
        "title": "スキン解放",
        "sub": "{skin}を{hero}に装備しました。スキンのプロフィールアイコンも解放されました。"
      }
    },
    "profile": {
      "title": {
        "0": "巡礼者",
        "1": "弟子",
        "2": "忠実なしもべ",
        "3": "見張り人",
        "4": "信仰の戦士",
        "5": "執り成す者",
        "6": "信仰の勇士",
        "7": "王国の守護者",
        "8": "栄光の相続人",
        "9": "王国の伝説"
      },
      "frame": {
        "0": "オリーブの木",
        "1": "ブロンズ",
        "2": "シルバー",
        "3": "見張りの鋼",
        "4": "聖なる金",
        "5": "エメラルド",
        "6": "サファイア",
        "7": "アメジスト",
        "8": "栄光のルビー",
        "9": "永遠の光"
      },
      "changeIcon": "アイコンを変更",
      "change": "変更",
      "editName": "名前を編集",
      "nameUpdated": "名前を更新しました！",
      "playerId": "プレイヤーID",
      "playingSince": "プレイ開始日",
      "titleOf": "称号 {tier}/{total} | フレーム {frame}",
      "achProgress": "実績 {n}/{total}",
      "achNext": "{next}まであと{missing}",
      "achMax": "最高称号",
      "mostPlayed": "最も使用した英雄",
      "stat": {
        "runs": "プレイ回数",
        "wins": "勝利数",
        "mastery": "熟練度"
      },
      "playToRegister": "お気に入りの英雄を記録するにはプレイしてください。",
      "titlesFrames": "称号とフレーム",
      "framesHint": "解放したフレームをタップしてアイコンに適用します。",
      "needAch": "実績 {count}件",
      "start": "開始",
      "frameTitle": "{title} | フレーム {frame}",
      "unlockFrame": "実績を{count}件達成すると、このフレームが解放されます。",
      "tile": {
        "journey": "旅の記録",
        "runs": "プレイ回数",
        "abandoned": "中断 {count}回",
        "wins": "勝利",
        "losses": "敗北",
        "winRate": "勝率",
        "longestTime": "最長生存時間",
        "dawnMode": "夜明けモード",
        "bestTime": "ベストタイム",
        "combat": "戦闘",
        "demonsDefeated": "撃破した悪魔",
        "sinceVersion": "このバージョン以降",
        "killRecord": "撃破記録",
        "inOneRun": "1プレイ中",
        "bossesDefeated": "撃破したボス",
        "highestLevel": "信仰の最高レベル",
        "timePlayed": "プレイ時間",
        "coinsEarned": "獲得コイン",
        "inRuns": "プレイ中",
        "streakSection": "継続と収集",
        "streakDays": "連続プレイ日数",
        "playingDaily": "毎日プレイ中",
        "playToStart": "今日プレイして記録を始めましょう。",
        "bestStreak": "最長連続記録",
        "daysShort": "{count}日",
        "daysPlayed": "プレイした日数",
        "inTotal": "合計",
        "currentStreak": "現在の連続記録",
        "achievements": "実績",
        "heroesUnlocked": "解放した英雄"
      },
      "err": {
        "max": "最大{max}文字まで入力できます。",
        "chars": "文字、数字、スペースのみ使用できます。",
        "minLetters": "文字を2文字以上含めてください。",
        "repeat": "同じ文字を4回以上連続して使用しないでください。",
        "reserved": "この名前は予約されています。",
        "notAllowed": "この名前は使用できません。別の名前を選んでください。"
      },
      "pick": {
        "title": "アイコンを選択",
        "sub": "英雄・悪魔・ボス",
        "buyInStore": "ショップで購入",
        "heroHint": "英雄アイコンは英雄の解放時に入手できます。スキンアイコンはショップでスキンを購入すると入手できます。",
        "lockedHint": "ロックされたアイコンはショップで購入できます。",
        "needSkin": "このアイコンを使うには、ショップでスキン{name}をコイン{cost}枚で購入してください。",
        "needHero": "このアイコンを使うには、英雄{name}を解放してください。",
        "needIcon": "このアイコンをショップでコイン{cost}枚で購入してください。"
      },
      "nameField": "キャラクター名",
      "nameHint": "{min}～{max}文字。文字、数字、スペースのみ使用できます。",
      "welcome": {
        "title": "ようこそ、巡礼者よ！",
        "sub": "旅の中で、どのようにお呼びすればよいですか？",
        "note": "名前とアイコンは、プロフィールからいつでも変更できます。",
        "placeholder": "名前",
        "start": "始める"
      }
    },
    "lib": {
      "intro": {
        "trees": {
          "title": "プレイ前にビルドを計画しましょう。",
          "body": "各ツリーには異なる3つのルートがあります。ルートを選ぶと、そのルートの熟練度カードが後の選択肢に現れることがあります。この画面はプレビューであり、プレイ内容には影響しません。"
        },
        "evolutions": {
          "title": "武器進化用語集",
          "body": "レベル6の武器とレベル3の賜物を組み合わせると、次に現れる契約の箱で究極進化が解放されます。事前にビルドを計画しましょう。この画面は情報閲覧専用です。"
        },
        "heroes": {
          "title": "信仰の英雄たちを知りましょう。",
          "body": "能力値、初期武器、固有の恵み、熟練度を確認できます。この画面は閲覧専用で、プレイ内容には影響しません。"
        },
        "build": {
          "title": "自分だけのビルドを組み立てましょう。",
          "live": "現在のプレイで各究極進化に必要な条件を確認できます。✓は条件達成を示します。",
          "idle": "レベル3の賜物 + レベル6の武器 = 次の契約の箱で解放される究極進化。"
        }
      },
      "tab": {
        "abilities": "能力",
        "trees": "ツリー",
        "enemies": "敵",
        "bosses": "ボス",
        "heroes": "英雄",
        "evolutions": "進化"
      },
      "chip": {
        "all": "すべて",
        "w": "武器",
        "p": "賜物",
        "a": "アクティブ"
      },
      "hint": {
        "trees": "ツリーをタップしてルートと熟練度を比較しましょう。",
        "evolutions": "レベル3の賜物 + レベル6の武器 = 究極進化。",
        "heroes": "英雄をタップして能力値、恵み、熟練度を確認しましょう。",
        "cards": "カードをタップすると詳細を確認できます。"
      },
      "viewTree": "{name}のツリーを見る",
      "viewHero": "英雄{name}を見る",
      "recommended": "おすすめ：{name}の究極進化を完成させます。",
      "tag": {
        "evolved": "進化済み",
        "ready": "準備完了 | 次の契約の箱",
        "weapon": "武器 | {category}",
        "gift": "賜物 | {category}",
        "active": "アクティブ | {category}",
        "creatureFalseLight": "クリーチャー | 偽りの光",
        "demonSummoned": "悪魔 | 召喚",
        "demon": "悪魔",
        "boss": "ボス | {time}",
        "finalBoss": "最終ボス | {time}",
        "hero": "英雄 | {role}",
        "mastery": "✦ 伝説の熟練度 ✦"
      },
      "stat": {
        "maxLevel": "最大レベル",
        "giftSlots": "賜物スロット",
        "category": "カテゴリー",
        "eachLevel": "各レベル",
        "cooldown": "クールダウン",
        "health": "生命力",
        "damage": "ダメージ",
        "speed": "速度",
        "size": "サイズ",
        "appears": "出現",
        "movement": "移動",
        "ability": "能力",
        "flaskRange": "瓶の射程",
        "impactDamage": "衝突ダメージ",
        "flaskInterval": "瓶の間隔",
        "poison": "毒",
        "faithGained": "獲得信仰",
        "pickup": "取得範囲",
        "startWeapon": "初期武器",
        "bonus": "ボーナス",
        "grace": "恵み",
        "masteryN": "熟練度 M{n}",
        "mastery": "熟練度",
        "howToUnlock": "解放方法",
        "arrivesAt": "到達時刻",
        "arena": "闘技場",
        "summonedCreature": "召喚クリーチャー",
        "reward": "報酬",
        "count": "数",
        "range": "射程",
        "radius": "半径",
        "pierce": "貫通",
        "speedShort": "速度",
        "maxRange": "最大射程",
        "knockback": "ノックバック",
        "pulse": "パルス（秒）",
        "slow": "減速",
        "wall": "幅",
        "distance": "距離",
        "reach": "射程",
        "pull": "引き寄せ",
        "hold": "拘束（秒）",
        "durationSec": "持続時間（秒）",
        "lightOrbs": "光のオーブ",
        "rings": "リング",
        "breadSalvation": "パン（生命力）"
      },
      "perRun": "1プレイにつき{count}回",
      "stacks": "累積：{desc}",
      "summonedByLucifer": "ルシファーが召喚",
      "every70": "1:40以降、70秒ごと",
      "atTime": "{time}に",
      "poisonDesc": "3秒間、0.9秒ごとに5ダメージ",
      "lifeGrowth": "プレイ時間に応じて成長（×(1 + 時間/200)）。",
      "alreadyAtLevel": "すでにレベル{level}",
      "noMasteryChallenge": "熟練度なし（チャレンジ英雄）",
      "arrivesVigil": "{time}（永遠の見張り）",
      "lucifer": {
        "health": "{hp}（ビルドにより最大+35%）；2つの形態でHPゲージは共通",
        "reward": "英雄ルシファーと実績「敵対者の堕落」を解放"
      },
      "formN": "第{n}形態：{name}",
      "fromHalfLife": "（生命力50%以下で発動）",
      "boss": {
        "health": "{hp}（ビルドにより最大+35%）",
        "reward": "契約の箱（より希少なカード）"
      },
      "group": {
        "w": "武器",
        "p": "賜物",
        "a": "アクティブ",
        "d": "悪魔",
        "b": "ボス",
        "h": "英雄",
        "creature": "クリーチャー"
      },
      "badge": {
        "health": "生命力 {hp}",
        "locked": "LOCK"
      },
      "unlock": {
        "fromStart": "最初から使用可能",
        "ads": "広告{count}回",
        "or": " | または "
      },
      "tree": {
        "label": "ツリー",
        "paths": "3つのルート",
        "kindWeapon": "武器",
        "kindGift": "賜物",
        "kindActive": "アクティブスキル",
        "pathIconAlt": "ルート{name}のアイコン",
        "pathKicker": "ルート{n} | 進化",
        "awakensMastery": "熟練度を覚醒",
        "masteryIconAlt": "熟練度{name}のアイコン",
        "unlockText": "{name}が最大レベル（{max}）に達すると、このツリーが解放されます。このプレイでは3つのルートから1つだけ選べます。選択後は、そのルートの熟練度カードが選ばれるまで後の選択肢に再び現れます。",
        "preview": "{category} | ツリープレビュー",
        "choosePath": "ルートを選択",
        "routesNote": "3ルート | 1プレイにつき1つ選択",
        "footnote": "この画面は図鑑です。対応するカードを選んだときに、プレイ中の強化が適用されます。"
      },
      "and": " と ",
      "recommendedWith": "おすすめ：ビルドに{gift}を加えると究極進化が完成します。",
      "detail": {
        "attacks": "攻撃",
        "about": "概要",
        "profile": "プロフィール",
        "evolution": "進化",
        "noMastery": "熟練度なし",
        "challengeHero": "チャレンジ英雄 — クラスボーナスなし。",
        "story": "物語",
        "skins": "スキン",
        "tapOutsideCard": "カードの外をタップして閉じる",
        "tapOutside": "外側をタップして閉じる"
      },
      "supreme": {
        "label": "究極進化",
        "body": "{name} — {desc} 必要条件：{gift} レベル{giftLv}+ | {weapon} レベル{weaponLv}。契約の箱で進化が解放されます。"
      }
    },
    "runes": {
      "sharpen": {
        "name": "剣を研ぐ",
        "desc": "+5% ダメージ"
      },
      "vigor": {
        "name": "信仰の活力",
        "desc": "+1 最大生命力"
      },
      "feet": {
        "name": "軽やかな足取り",
        "desc": "+3% 移動速度"
      },
      "discern": {
        "name": "識別力",
        "desc": "+5% 信仰獲得量"
      },
      "greed": {
        "name": "寛大さ",
        "desc": "+10% コイン"
      },
      "area": {
        "name": "光の範囲",
        "desc": "+4% 武器範囲"
      },
      "skin": {
        "name": "鉄の皮膚",
        "desc": "被ダメージ −1（最低1）"
      },
      "crit": {
        "name": "必中の一撃",
        "desc": "+2% クリティカル率"
      },
      "magnet": {
        "name": "恵みの磁石",
        "desc": "+17% 取得範囲"
      },
      "k_blade": {
        "name": "燃える刃",
        "desc": "+10% 全武器ダメージ"
      },
      "k_crit": {
        "name": "聖なる眼",
        "desc": "+6% クリティカル率。クリティカルダメージは2倍ではなく2.5倍になります。"
      },
      "k_wrath": {
        "name": "正しき者の怒り",
        "desc": "敵を倒すと、2秒間ダメージが+15%増加します。"
      },
      "a1_exec": {
        "name": "裁き",
        "desc": "+20% 生命力が30%未満の敵にダメージ"
      },
      "a1_tempo": {
        "name": "聖なる律動",
        "desc": "武器の発射速度が8%上昇します。"
      },
      "a2_area": {
        "name": "光の範囲",
        "desc": "+10% 武器の範囲と射程"
      },
      "a2_kb": {
        "name": "神の衝撃",
        "desc": "攻撃で敵を40%遠くへ吹き飛ばします。"
      },
      "a3_sede": {
        "name": "正義への渇き",
        "desc": "敵を倒すたびに生命力を1回復します（毎秒最大4）。"
      },
      "a3_guil": {
        "name": "突然の裁き",
        "desc": "生命力が20%未満の敵は5%の確率で即座に倒れます。ボスには無効です。"
      },
      "k_fort": {
        "name": "信仰の要塞",
        "desc": "+20% 英雄の基本生命力が増加します"
      },
      "k_thorn": {
        "name": "いばらの冠",
        "desc": "攻撃を受けると、近くの敵に4ダメージを反射します。"
      },
      "k_mercy": {
        "name": "憐れみ",
        "desc": "8秒ごとに生命力を10回復します。"
      },
      "d1_block": {
        "name": "信仰の胸当て",
        "desc": "+7% 攻撃ブロック率"
      },
      "d1_dr": {
        "name": "鉄の皮膚",
        "desc": "被ダメージ −3（攻撃ダメージの40%未満にはならない）"
      },
      "d2_refuge": {
        "name": "避け所",
        "desc": "攻撃を受けた後、1.0秒間無敵になります（通常は0.8秒）。"
      },
      "d2_vigor": {
        "name": "信仰の活力",
        "desc": "+15% 英雄の基本生命力が増加します"
      },
      "d3_divine": {
        "name": "神の盾",
        "desc": "30秒ごとに2秒間無敵になります。"
      },
      "d3_aura": {
        "name": "聖なるオーラ",
        "desc": "近くの敵は毎秒2生命力を失います。"
      },
      "k_ascend": {
        "name": "昇天",
        "desc": "+8% 移動速度"
      },
      "k_grace": {
        "name": "豊かな恵み",
        "desc": "+10% 信仰獲得量、+10% コイン"
      },
      "k_pilgrim": {
        "name": "巡礼者",
        "desc": "+3% 移動速度、+20% 取得範囲"
      },
      "u1_magnet": {
        "name": "恵みの磁石",
        "desc": "+15% 取得範囲"
      },
      "u1_wisdom": {
        "name": "知恵",
        "desc": "+10% 信仰獲得量"
      },
      "u2_tithe": {
        "name": "十分の一献金",
        "desc": "+20% プレイ終了時のコインが増加します"
      },
      "u2_swift": {
        "name": "軽い足取り",
        "desc": "+6% 移動速度"
      },
      "u3_acc": {
        "name": "積み重なる裁き",
        "desc": "敵を20体倒すごとに、次の攻撃ダメージが50%増加します。"
      },
      "u3_harvest": {
        "name": "収穫",
        "desc": "敵を倒すと3%の確率でコインを1枚追加獲得します（1プレイにつき基本コイン30枚まで）。"
      },
      "branch": {
        "def": "防御",
        "util": "ユーティリティ"
      },
      "tier": {
        "key": "キー・ストーン",
        "t1": "レベル1",
        "t2": "レベル2",
        "t3": "レベル3"
      },
      "choiceControl": {
        "title": "祝福選択の操作",
        "sub": "ユーティリティ分岐の永続強化 | レベルごとに1プレイあたりの使用回数+1",
        "skipDesc": "祝福を選ばずに選択を終了し、少量のXPを獲得します。",
        "uses": "{uses}/{max} 回使用"
      },
      "chosen": "選択したルーン",
      "intro": "各分岐にはキー・ストーンと3つのレベルがあります。各段階でルーンを1つ選び、次のレベルは前の段階を解放すると開きます。ルーンを変更するには再度コストが必要です。",
      "chosenShort": "選択済み",
      "lockedLower": "ロック中",
      "respec": "分岐を振り直す | {cost}",
      "hint": "ルーンをタップすると効果、コスト、必要条件を確認できます。",
      "status": {
        "equipped": "この分岐で装備中。",
        "needsKeystone": "分岐{branch}のキー・ストーンが必要です。",
        "needsPrevious": "分岐{branch}で先に{count}個選択する必要があります。",
        "replaces": "このレベルの現在のルーンを置き換えます：{name}。",
        "available": "使用可能。"
      },
      "button": {
        "equipped": "装備中 ✓",
        "locked": "ロック中",
        "swap": "変更 | {cost}",
        "pick": "選択 | {cost}"
      },
      "err": {
        "tierLocked": "このレベルはまだロックされています。",
        "needCoins": "このルーンにはコインがあと{missing}枚必要です。",
        "respecCost": "分岐の振り直しにはコイン{cost}枚必要です。"
      },
      "picked": "{name}を選択しました！",
      "respecConfirm": "確認するには「分岐を振り直す」をもう一度タップしてください。",
      "respecDone": "分岐{branch}を振り直しました。"
    },
    "rank": {
      "yourBestTime": "自己ベストタイム",
      "runsPlayed": "プレイ回数：{count}",
      "vigilBest": "永遠の見張り | ベストタイム",
      "yourBestRuns": "自己ベストプレイ",
      "victory": "（勝利）",
      "runLine": "{kills}体撃破 | レベル{level}",
      "playToRecord": "記録を残すにはプレイしてください。",
      "androidOnly": "世界ランキングとGoogle Play Gamesの実績はAndroidアプリで利用できます。",
      "signInFail": "今はログインできません。後でもう一度お試しください。",
      "openFail": "Google Play Gamesを開けませんでした。",
      "gp": {
        "vigilTime": "ランキング：永遠の見張り - 最長生存時間",
        "kills": "ランキング：夜明け - 最大撃破数",
        "level": "ランキング：夜明け - 最高レベル",
        "connected": "Google Play Gamesに接続済み",
        "unavailable": "Google Play Gamesは利用できません。後でランキングからログインできます。"
      }
    },
    "rate": {
      "title": "ゲームを楽しんでいますか？",
      "sub": "PlayストアでFé Survivorを評価してください",
      "yes": "評価する",
      "hint": "星をタップしてPlayストアで評価してください",
      "ariaGroup": "評価"
    },
    "stats": {
      "damage": "ダメージ",
      "attackSpeed": "攻撃速度",
      "moveSpeed": "移動速度",
      "attackRange": "攻撃射程",
      "pickupRange": "取得範囲",
      "maxSalvation": "最大生命力",
      "block": "ブロック率",
      "crit": "クリティカル",
      "faithGained": "獲得信仰",
      "damageReduction": "ダメージ軽減",
      "attackArea": "攻撃範囲",
      "effectDuration": "効果時間",
      "extraUnits": "追加ユニット",
      "luck": "運",
      "coinsAtEnd": "終了時のコイン",
      "demonHealth": "悪魔の生命力／出現数",
      "demonSpeed": "悪魔の移動速度",
      "resurrection": "復活",
      "short": {
        "damage": "ダメージ",
        "attackSpeed": "攻撃速度",
        "moveSpeed": "移動速度",
        "attackRange": "攻撃射程"
      },
      "reviveUsed": "使用済み",
      "reviveAvailable": "使用可能",
      "characterStatus": "キャラクター状態",
      "heading": "ステータス"
    },
    "actives": {
      "invincible": "{name}：{seconds}秒間無敵",
      "slotToast": "{name} | {control} {n}",
      "stasis": "時間が止まりました。移動もスキルの使用もできません。",
      "tip": "{name} | レベル{level} | アクティブ、{control} {n}",
      "shepherdHeal": "生命力を{pct}%回復します。",
      "refuge": "{seconds}秒間無敵になります。",
      "sunstop": "{seconds}秒間、無敵になり移動できません。武器は攻撃を続けます。"
    },
    "billing": {
      "appOnly": "購入はインストール済みアプリでのみ行えます。",
      "notCompleted": "購入が完了しませんでした [{error}]",
      "cancelled": "購入をキャンセルしました。",
      "failed": "購入を完了できませんでした。もう一度お試しください。",
      "busy": "前の処理が終わるまでお待ちください。",
      "restored": "購入内容を復元しました！",
      "queryFail": "今はGoogle Playに接続できません。接続を確認して、もう一度お試しください。",
      "alreadyActive": "この端末では購入内容がすでに有効です。",
      "none": "このアカウントでの購入は見つかりませんでした。",
      "verifyFail": "今は購入内容を確認できません。"
    },
    "help": {
      "keys": {
        "move": {
          "title": "移動",
          "alt": "または矢印キー"
        },
        "aim": {
          "body": "自動：武器が最も近い悪魔を攻撃します。",
          "note": "マウスで狙うには、設定で手動モードを有効にしてクリックしてください。"
        },
        "active": {
          "title": "アクティブスキル",
          "note": "選択したスキルを使用 | {keys}で切り替え"
        },
        "space": "スペース",
        "bless": {
          "title": "祝福を選択",
          "note": "またはカードをクリック | 「除外」はこのプレイの選択肢から1つを取り除き、「スキップ」は選ばずに進みます。どちらも使用回数に制限があります。"
        }
      },
      "aim": {
        "title": "照準と攻撃"
      },
      "pause": "一時停止",
      "touch": {
        "move": {
          "body": "画面の{side}側を指でドラッグしてください。"
        },
        "aim": {
          "title": "狙って攻撃",
          "body": "{side}側をドラッグすると、その方向へ武器を向けて攻撃します。1回タップすると正面に発射します。",
          "note": "設定で攻撃を自動にすると、画面のどこをタップしても移動できます。"
        },
        "acts": {
          "title": "アクティブスキル",
          "body": "親指の近くにある画面{side}側の大きなボタンをタップしてください。"
        },
        "bless": {
          "title": "祝福",
          "body": "レベルアップ時に好きなカードをタップしてください。「除外」でこのプレイの選択肢から1つを取り除くか、「スキップ」で選ばずに進めます。どちらも使用回数に制限があります。"
        },
        "pause": {
          "body": "画面上部の隅にある{key}ボタン、またはAndroidの戻るボタンを押してください。"
        }
      },
      "objective": {
        "label": "目標：",
        "body": "夜明けまで耐え抜きましょう（永遠の見張りでは、できる限り長く生き延びます）。夜の10分間を生き残り、悪魔を倒して信仰を集め、レベルアップごとに祝福を選び、ボスを倒して契約の箱を手に入れましょう。"
      },
      "gotIt": "了解！",
      "side": {
        "right": "右側",
        "left": "左側"
      },
      "at": {
        "left": "左側",
        "right": "右側"
      },
      "joystick": {
        "fixed": "ジョイスティックは常に同じ位置にあります。その位置からタッチを始めてください。",
        "floating": "ジョイスティックはタッチした位置に表示されます。"
      }
    },
    "dawn": {
      "title": "夜が明けた",
      "line1": "涙は夜の間とどまっても、",
      "line2": "喜びは朝とともに来る。詩篇 30:5"
    },
    "pause": {
      "title": "祈りの時間",
      "sub": "一時停止中",
      "menu": "メニュー",
      "soundOn": "サウンド：オン",
      "soundOff": "サウンド：オフ"
    },
    "rarity": {
      "common": "コモン",
      "uncommon": "アンコモン",
      "rare": "レア",
      "legendary": "レジェンド"
    },
    "prep": {
      "world": "ワールド",
      "buyWorld": "{name}を購入 | {price}",
      "startsWith": "初期装備："
    },
    "skins": {
      "appearanceLabel": "外観",
      "storyOf": "{name}の物語",
      "storySoon": "この英雄の物語は近日公開予定です。",
      "reference": "参照",
      "titleLib": "{name}の外観",
      "title": "{name}の外観"
    },
    "quit": {
      "title": "プレイを終了しますか？",
      "body": "獲得した{coins}コインは保持されますが、このプレイの進行状況は失われます。",
      "yes": "終了する",
      "no": "プレイを続ける",
      "loseCoins": "コインを失いますか？"
    },
    "daily": {
      "today": "今日 | {date}",
      "hero": "英雄：{name}",
      "world": "ワールド：{name}",
      "bestToday": "今日の最高スコア",
      "streakLine": "連続記録：{streak}日 | ボーナス：{bonus}",
      "claimed": "今日は受け取り済み",
      "bonusRule": "コイン{base}枚（勝利で+{win}）+ 連続記録1日につき{step}枚",
      "nextIn": "次のチャレンジまで",
      "playAgain": "もう一度プレイ",
      "start": "チャレンジ開始",
      "bonusLine": "ボーナス | {streak}日連続"
    },
    "worlds": {
      "freeUnlock": "無料解放：{boss}を倒して「{achievement}」を達成する。",
      "orBuy": "または{price}で購入。",
      "long": {
        "0": "すべてが始まる戦場。雨、雷鳴、野営地の廃墟が広がっています。",
        "1": "低い太陽と長い影、すべてを押し流す砂嵐。シュルのサソリが突進してきます。敵の速度+12%、出現頻度+10%。コイン+25%。",
        "2": "闇の中では光の近くしか見えません。這い寄る影は照らされている間だけ完全なダメージを受けます。メノラー、壺、火はより広く周囲を照らします。敵の生命力+30%、出現頻度+20%。コイン+60%。"
      }
    },
    "achievements": {
      "popup": {
        "default": "証しを達成！"
      }
    },
    "tutorial": {
      "step": "ヒント {step}/{total}",
      "skip": "チュートリアルをスキップ",
      "gotIt": "了解",
      "welcome": {
        "title": "ようこそ、{name}！",
        "text": "あなたは信仰の英雄として戦場に到着しました。武器は最も近い悪魔を自動で攻撃します。移動して生き延びましょう。"
      },
      "moveTouch": "画面を指でドラッグして移動します。",
      "moveKeys": "WASDキーまたは矢印キーで移動します。",
      "salvation": {
        "title": "生命力（HP）",
        "text": "これが生命力ゲージです。悪魔から攻撃を受けるたびに減少します。0になると信仰が揺らぎ、プレイ終了となります。"
      },
      "demons": {
        "title": "悪魔たち！",
        "text": "悪魔は絶えずあなたを追いかけます。囲まれないように動き続けましょう。武器はすでに自動で悪魔を攻撃しています。"
      },
      "crystal": {
        "title": "信仰の結晶",
        "text": "悪魔を倒すと信仰の結晶を落とします。近づいて集めると信仰ゲージが満たされます。"
      },
      "levelUp": {
        "title": "レベルアップ！",
        "text": "レベルアップするたびに、武器・賜物・スキルの3つの祝福から1つを選びます。レア度の高いカードほど強力です。1つ選んで先へ進みましょう。"
      },
      "boss": {
        "title": "ボス出現！",
        "text": "ボスは通常の敵よりはるかに強い巨大な悪魔です。ボスの生命力は画面上部のゲージに表示されます。ボスが生きている間は闘技場から出られません。攻撃を避けながら攻撃を続けましょう。"
      },
      "dawn": {
        "title": "夜明け",
        "button": "夜明けを見る",
        "text": "これは夜の時計です。10:00まで耐えれば太陽が昇り、光がすべての悪魔を滅ぼして勝利となります。見てみましょう！"
      },
      "hint": {
        "faithBar": "信仰ゲージが満ちています！結晶をさらに集めてレベルアップしましょう。",
        "rack": "武器と賜物はここに表示されます。"
      },
      "done": {
        "title": "チュートリアル完了！",
        "button": "メニューへ",
        "text": "基本を学びました。生き延び、信仰を集め、祝福を選び、ボスを倒して夜明けまで耐えましょう。このプレイの進行状況は保存されていません。良い旅を！"
      },
      "paused": {
        "title": "チュートリアル一時停止",
        "text": "ひと息つきましょう。準備ができたら、中断したところから再開できます。"
      }
    },
    "share": {
      "title": {
        "interrupted": "旅は中断された",
        "victory": "信仰の勝利！",
        "vigilEnded": "見張り終了",
        "defeat": "信仰が揺らいだ"
      },
      "sub": {
        "interrupted": "この旅で{time}まで到達しました。",
        "victory": "夜を生き延び、悪魔を{kills}体倒しました。夜明けです！"
      },
      "fellTo": "{time}に{enemy}に倒されました。",
      "heldOutVigil": "永遠の見張りで{time}耐え抜きました。",
      "shortOfDawn": "夜明けまであと{time}足りませんでした。",
      "against": " | 対戦相手：{enemy}",
      "text": {
        "win": "Fé Survivorで{hero}を使い、夜明けまで生き延びました！悪魔{kills}体撃破、信仰レベル{level}。",
        "interrupted": "Fé Survivorで{hero}を使い、{time}まで到達しました。信仰レベル{level}。",
        "defeat": "Fé Survivorで{hero}を使い、{time}{who}耐え抜きました（信仰レベル{level}）。あなたはもっと長く生き延びられますか？",
        "cta": "夜明けまで闇に立ち向かおう！Playストアから無料ダウンロード："
      },
      "card": {
        "subtitle": "聖書をテーマにしたローグライク",
        "weapons": "武器",
        "gifts": "賜物",
        "actives": "アクティブ",
        "none": "なし",
        "line1": "夜明けまで闇に立ち向かえ！",
        "line2": "Playストアから無料でダウンロードして、信仰を証明しよう："
      },
      "copiedCaption": "テキストをコピーしました！画像のキャプションに貼り付けてください。",
      "copied": "テキストをコピーしました！",
      "copyFail": "コピーできませんでした。",
      "imageAlt": "プレイ結果の画像",
      "ready": "画像の準備ができました。下のボタンから共有できます。",
      "send": "共有",
      "saveImage": "画像を保存",
      "copyText": "テキストをコピー",
      "unavailable": "この端末では共有できません。テキストをコピーしてください。",
      "imageFail": "画像を生成できませんでした。"
    },
    "cloud": {
      "signIn": "Google Play Gamesにログインしてから、もう一度お試しください。",
      "checkConnection": "インターネット接続を確認して、もう一度お試しください。",
      "accessFail": "バックアップにアクセスできませんでした。{reason}",
      "moreProgress": "クラウドに、この端末より進行状況が多いバックアップがあります。設定 > アカウントで確認してください。",
      "label": "Fé Survivor | {runs}回プレイ",
      "saved": "クラウドにバックアップを保存しました！",
      "saveFail": "バックアップを保存できませんでした。{reason}",
      "none": "このGoogle Play Gamesアカウントにバックアップは見つかりませんでした。",
      "unreadable": "クラウドバックアップを読み取れません。新しいバックアップを保存してください。",
      "restoreTitle": "バックアップを復元しますか？",
      "restoreBody": "バックアップ日時：{date}、プレイ回数{runs}回、ベストタイム{best}、コイン{coins}枚。{br}この端末：プレイ回数{localRuns}回、ベストタイム{localBest}。{br}この端末の進行状況はバックアップで置き換えられます。",
      "restoreBtn": "復元",
      "restoreFail": "今はバックアップを復元できません。もう一度お試しください。",
      "found": "クラウドバックアップが見つかりました！設定 > アカウントから復元してください。"
    },
    "xmas": {
      "ended": "終了",
      "endsInHours": "終了まであと{hours}時間",
      "endsIn": {
        "other": "終了まであと{days}日{hours}時間"
      },
      "dateRange": "{start}～{end}",
      "play": "ベツレヘムでプレイ",
      "questClaimed": "達成{br}+{reward}ゴールドを受け取りました",
      "questProgress": "{p}/{goal}{br}+{reward}ゴールド",
      "note": "ミッション報酬合計：ゴールド{total}枚。クリスマススキン（各200ゴールド）は各英雄の外観タブで購入でき、永久に所持できます。"
    },
    "lucifer": {
      "bossName": "ルシファー・{form}",
      "banner": {
        "name": "ルシファー",
        "light": "光の天使",
        "fallen": "堕天使"
      },
      "end": {
        "title": "ルシファーを撃破！",
        "body": "永遠の見張りが終わりました。{br}「サタンが稲妻のように天から落ちるのを見た。」{ref}",
        "ref": "ルカによる福音書 10:18"
      },
      "unlock": {
        "name": "ルシファー",
        "body": "永遠の見張りの最終決戦に勝利しました。ルシファーがプレイ可能な英雄として解放されました！",
        "hint": "英雄選択画面で選んでください。"
      },
      "quest": "永遠の見張りでルシファーを倒す（30:00）"
    },
    "bridge": {
      "adBusy": "現在の広告が終わるまでお待ちください。",
      "adTimeout": "広告の読み込みに時間がかかりすぎました。インターネット接続を確認して、もう一度お試しください。",
      "adWatchFull": "報酬を受け取るには広告を最後まで視聴してください。",
      "adNoFill": "現在、広告がありません{code}。少し待ってからもう一度お試しください。",
      "adShowFail": "広告を表示できませんでした{code}。",
      "adInitFail": "広告の初期化に失敗しました{code}。",
      "purchaseNoToken": "トークンのない購入"
    },
    "toasts": {
      "getReady": "準備せよ…",
      "blizzard": "吹雪！",
      "royalDecree": "王の勅令！",
      "lightCorrupts": "光が堕ちていく…",
      "newPath": "新しいルート：{name}",
      "wallsFall": "城壁が崩れる！",
      "starGift": "星が贈り物を運んでくる！",
      "giftNamed": "{name}！",
      "fallen": "光が消える：堕天使！",
      "rise": "贖い：光の天使！",
      "rapture": "主の霊があなたを連れ去る！"
    },
    "powerHud": {
      "canto": "賛美歌",
      "decree": "勅令",
      "march": "行進",
      "gift": "贈り物：{name}",
      "rapture": "連れ去り"
    },
    "gifts": {
      "gold": "金",
      "incense": "乳香",
      "myrrh": "没薬"
    },
    "content": {
      "heroes": {
        "davi": {
          "name": "ダビデ",
          "role": "羊飼い",
          "bonus": "+10% 攻撃力・取得範囲+30%",
          "profile": {
            "grace": {
              "n": "目を配る羊飼い",
              "d": "25秒ごとに生命力を10回復する。"
            },
            "perks": {
              "0": {
                "name": "強化",
                "desc": "+10 最大生命力"
              },
              "1": {
                "name": "正確な狙い",
                "desc": "+8% 攻撃力"
              },
              "2": {
                "name": "イスラエルの王",
                "desc": "+10% 信仰獲得量"
              }
            }
          },
          "power": {
            "n": "滑らかな石",
            "d": "スリングの5発目の石はダメージが3倍になり、さらに多くの敵を貫通する。"
          }
        },
        "paulo": {
          "name": "パウロ",
          "role": "使徒",
          "bonus": "+15% 攻撃力",
          "profile": {
            "grace": {
              "n": "堅固な鎧",
              "d": "+8% 攻撃をブロックする確率"
            },
            "perks": {
              "0": {
                "name": "強化",
                "desc": "+10 最大生命力"
              },
              "1": {
                "name": "鋭い言葉",
                "desc": "+8% 攻撃力"
              },
              "2": {
                "name": "走るべき道を走り終えて",
                "desc": "+5% 移動速度"
              }
            },
            "role": "使徒",
            "gr": "+8% 攻撃をブロックする確率"
          },
          "power": {
            "n": "砕かれた鎖",
            "d": "攻撃を受けるかブロックすると地震が起こり、悪魔を押し戻して熱意を蓄積する。熱意1つにつき攻撃力+6%。最大5、持続6秒。"
          }
        },
        "debora": {
          "name": "デボラ",
          "role": "士師・女預言者",
          "bonus": "+10% 信仰獲得量・攻撃力−5%",
          "profile": {
            "grace": {
              "n": "預言者の光",
              "d": "+15% 武器の範囲"
            },
            "perks": {
              "0": {
                "name": "強化",
                "desc": "+10 最大生命力"
              },
              "1": {
                "name": "識別力",
                "desc": "+8% 信仰獲得量"
              },
              "2": {
                "name": "イスラエルの母",
                "desc": "+10% 取得範囲"
              }
            },
            "role": "士師・女預言者",
            "gr": "+15% 武器の範囲"
          },
          "power": {
            "n": "棕櫚の木の裁き",
            "d": "1.2秒間近くにいる悪魔は裁きを受け、あらゆる攻撃源から受けるダメージが30%増加する。40秒ごとにデボラの歌がマップ上の信仰をすべて引き寄せる。"
          }
        },
        "sansao": {
          "name": "サムソン",
          "role": "士師",
          "bonus": "攻撃のノックバック+60%・攻撃力−5%",
          "profile": {
            "role": "士師",
            "gr": "攻撃のノックバック+60%。",
            "quest": "1回のプレイで敵を500体倒す",
            "grace": {
              "n": "サムソンの力",
              "d": "攻撃のノックバックが60%増加する。"
            },
            "perks": {
              "0": {
                "name": "ナジル人",
                "desc": "+10 最大生命力"
              },
              "1": {
                "name": "重いあご骨",
                "desc": "+8% 攻撃力"
              },
              "2": {
                "name": "揺れる柱",
                "desc": "+10% 取得範囲"
              }
            }
          },
          "power": {
            "n": "ナジル人の怒り",
            "d": "ダメージを受けたり悪魔を倒したりすると怒りがたまる。最大になると周囲の地面が震え、8秒間攻撃力が40%増加する。"
          }
        },
        "ester": {
          "name": "エステル",
          "role": "女王",
          "bonus": "60秒ごとに神の盾を発動",
          "profile": {
            "role": "女王",
            "gr": "60秒ごとに6秒間、神の盾を発動する。",
            "quest": "5:00まで生き残る",
            "grace": {
              "n": "王妃の勇気",
              "d": "60秒ごとに6秒間、神の盾を発動する。"
            },
            "perks": {
              "0": {
                "name": "王の好意",
                "desc": "+10 最大生命力"
              },
              "1": {
                "name": "三日間の断食",
                "desc": "+8% 信仰獲得量"
              },
              "2": {
                "name": "この時のために",
                "desc": "+5% 移動速度"
              }
            }
          },
          "power": {
            "n": "王の勅令",
            "d": "神の盾が発動すると（60秒ごと）、勅令によって近くの悪魔を2秒間停止させ、コインを引き寄せる。"
          }
        },
        "elias": {
          "name": "エリヤ",
          "role": "預言者",
          "bonus": "開始時からレベル2のペンテコステの火・攻撃力+10%",
          "profile": {
            "role": "預言者",
            "startWeapon": "ペンテコステの火（Lv.2）",
            "gr": "+12% 攻撃力",
            "quest": "ボスを3体倒す",
            "grace": {
              "n": "燃える熱心",
              "d": "+12% 攻撃力"
            },
            "perks": {
              "0": {
                "name": "強化",
                "desc": "+10 最大生命力"
              },
              "1": {
                "name": "静かな声",
                "desc": "+8% 信仰獲得量"
              },
              "2": {
                "name": "火の戦車",
                "desc": "+5% 移動速度"
              }
            }
          },
          "power": {
            "n": "天からの火",
            "d": "18秒ごとに天からの火が周囲の強力な悪魔に降り注ぎ、燃やす。"
          }
        },
        "mendigo": {
          "name": "ベテスダの物乞い",
          "role": "挑戦者",
          "bonus": "なし（攻撃力−25%、信仰−25%、移動速度−20%）",
          "profile": {
            "role": "挑戦者"
          }
        },
        "gideao": {
          "name": "ギデオン",
          "role": "士師",
          "bonus": "武器スロット+1（合計5）",
          "profile": {
            "role": "士師",
            "gr": "武器スロットが1つ増えるが、開始時の生命力は少ない。",
            "grace": {
              "n": "少数で強く",
              "d": "武器スロットが1つ増える（合計5）。ただし開始時の生命力は少ない。"
            },
            "perks": {
              "0": {
                "name": "選ばれし者",
                "desc": "+10 最大生命力"
              },
              "1": {
                "name": "主の剣",
                "desc": "+8% 攻撃力"
              },
              "2": {
                "name": "三百人",
                "desc": "+10% 取得範囲"
              }
            }
          },
          "power": {
            "n": "三百人の光",
            "d": "壺の光の持続時間が25%長くなり、範囲が10%広がる。"
          }
        },
        "pedro": {
          "name": "ペテロ",
          "role": "使徒",
          "bonus": "1回のプレイにつき祝福の交換が3回無料",
          "profile": {
            "role": "使徒",
            "gr": "+10% 取得範囲",
            "grace": {
              "n": "漁師の勇気",
              "d": "+10% 取得範囲"
            },
            "perks": {
              "0": {
                "name": "岩",
                "desc": "+10 最大生命力"
              },
              "1": {
                "name": "右側に網を投げる",
                "desc": "+8% 攻撃力"
              },
              "2": {
                "name": "人間をとる漁師",
                "desc": "+8% 信仰獲得量"
              }
            }
          },
          "power": {
            "n": "御国の鍵",
            "d": "広告なしで、1回のプレイにつき祝福を3回無料で交換できる。"
          }
        },
        "moises": {
          "name": "モーセ",
          "role": "預言者・解放者",
          "bonus": "40秒ごとに海が分かれる・攻撃力−5%",
          "profile": {
            "role": "預言者・解放者",
            "gr": "+12% 信仰獲得量",
            "grace": {
              "n": "長年の知恵",
              "d": "+12% 信仰獲得量"
            },
            "perks": {
              "0": {
                "name": "解放者",
                "desc": "+10 最大生命力"
              },
              "1": {
                "name": "差し伸べられた手",
                "desc": "+8% 攻撃力"
              },
              "2": {
                "name": "約束の地",
                "desc": "+5% 移動速度"
              }
            }
          },
          "power": {
            "n": "分かたれる水",
            "d": "40秒ごとに周囲の水が分かれ、悪魔を押し戻して減速させ、1秒間あなたを守る。"
          }
        },
        "jonathan": {
          "name": "ヨナタン",
          "role": "契約の弓使い",
          "bonus": "攻撃速度115%・クリティカル率12%・運8%",
          "profile": {
            "role": "契約の弓使い",
            "gr": "+15% 弾速",
            "grace": {
              "n": "弓使いの眼差し",
              "d": "+15% 弾速"
            },
            "perks": {
              "0": {
                "name": "固い契約",
                "desc": "+10 最大生命力"
              },
              "1": {
                "name": "正確な狙い",
                "desc": "+8% 攻撃力"
              },
              "2": {
                "name": "断ち切れない絆",
                "desc": "+10% 信仰獲得量"
              }
            }
          },
          "power": {
            "n": "合図の矢",
            "d": "5本目の矢は合図の矢となり、すべての敵を貫通する。ボスに命中するか最大射程に達すると3秒間、聖なる領域を作る。その中ではクリティカル率+15%、攻撃範囲+20%。究極進化で合図の矢が強化される。"
          }
        },
        "josue": {
          "name": "ヨシュア",
          "role": "主の軍の指揮官",
          "bonus": "開始時にエリコのラッパ・武器範囲+10%",
          "profile": {
            "role": "主の軍の指揮官",
            "gr": "+10% 武器の範囲",
            "grace": {
              "n": "強く、雄々しくあれ",
              "d": "+10% 武器の範囲"
            },
            "perks": {
              "0": {
                "name": "堅固な指揮官",
                "desc": "+10 最大生命力"
              },
              "1": {
                "name": "力ある息",
                "desc": "+8% 攻撃力"
              },
              "2": {
                "name": "七度回る",
                "desc": "+5% 移動速度"
              }
            }
          },
          "power": {
            "n": "エリコの行進",
            "d": "移動している間、行進が進む。7秒行進するごとに民が叫び、城壁が崩れる。聖なる波が周囲の悪魔にダメージを与え、押し戻して気絶させ、敵の弾を消す。停止中は行進が進まない。エリコのラッパを持っていれば同時に発射する。"
          }
        },
        "baltasar": {
          "name": "バルタザール",
          "role": "東方の博士",
          "bonus": "開始時にメノラー・取得範囲+20%・信仰獲得量+10%",
          "profile": {
            "role": "東方の博士",
            "gr": "+15% 取得範囲",
            "grace": {
              "n": "星に導かれて",
              "d": "+15% 取得範囲"
            },
            "perks": {
              "0": {
                "name": "金",
                "desc": "+10% 信仰獲得量"
              },
              "1": {
                "name": "乳香",
                "desc": "+8% 攻撃力"
              },
              "2": {
                "name": "没薬",
                "desc": "+12 最大生命力"
              }
            }
          },
          "power": {
            "n": "東方の贈り物",
            "d": "12秒ごとに贈り物が切り替わる。金は信仰とコインを引き寄せ、コインを降らせる。乳香は生命力を10%回復し、近くの悪魔を清める。没薬は2.5秒間あなたを守る。"
          }
        },
        "lucifer": {
          "name": "ルシファー",
          "role": "堕天使",
          "bonus": "地獄の炎で開始・生命力に応じて姿が変わる",
          "profile": {
            "role": "堕天使",
            "gr": "+12% 攻撃力",
            "grace": {
              "n": "欺きの輝き",
              "d": "+12% 攻撃力"
            },
            "perks": {
              "0": {
                "name": "魅惑の光",
                "desc": "+10 最大生命力"
              },
              "1": {
                "name": "蛇の雄弁",
                "desc": "+8% 信仰獲得量"
              },
              "2": {
                "name": "燃える反逆",
                "desc": "+8% 攻撃力"
              }
            },
            "unlockHint": "永遠の見張りでルシファーを倒す（30:00）。"
          },
          "power": {
            "n": "堕落と贖い",
            "d": "生命力50%未満では堕天使となり、攻撃力+30%、クールダウン−15%、自然回復なし。生命力70%を超えると光の天使に戻り、生命力が回復する。"
          }
        },
        "felipe": {
          "name": "フィリポ",
          "role": "道の伝道者",
          "bonus": "イザヤの巻物で開始 · 速度+8% · 30秒ごとに霊に連れ去られる",
          "profile": {
            "grace": {
              "n": "立って行け",
              "d": "+8% 移動速度"
            },
            "perks": {
              "0": {
                "name": "読んでいることが分かりますか",
                "desc": "+8% 攻撃力"
              },
              "1": {
                "name": "ここに水がある",
                "desc": "+10 最大生命力"
              },
              "2": {
                "name": "道中の喜び",
                "desc": "+10% 信仰獲得量"
              }
            },
            "role": "道の伝道者",
            "gr": "+8% 移動速度"
          },
          "power": {
            "n": "霊に連れ去られる",
            "d": "30秒ごとに主の霊が、フィリポのようにあなたをマップ上の安全な地点へ連れ去る。悪魔から遠く離れた場所だ。光が1.5秒前に知らせる。到着すると光の波が近くの悪魔にダメージを与えて押し戻し、1.5秒間あなたを守り、イザヤの巻物がすぐに発射される。"
          }
        }
      },
      "stories": {
        "davi": {
          "title": "羊飼いから王へ",
          "text": "ダビデはエッサイの末息子で、ベツレヘムで父の羊を世話していた。預言者サムエルに油を注がれ、イスラエルの王として選ばれた。彼は滑らかな石五つと石投げを手に、主の名を信頼して巨人ゴリアテに立ち向かい、勝利した。サウルに長く追われたのち王となり、多くの詩篇を記した。大きな罪を犯した後も、神に赦しを求めた。",
          "ref": "サムエル記第一 16–17章；サムエル記第二 5:1–5"
        },
        "paulo": {
          "title": "迫害者から使徒へ",
          "text": "タルソ出身のサウロは熱心に教会を迫害していたが、ダマスコへ向かう道で復活したイエスに出会った。数日間目が見えなくなった後、彼はまったく新しい人となった。パウロと呼ばれるようになってから、各地を旅し、福音を伝え、教会を建て、新約聖書の多くを占める手紙を書いた。投獄や鞭打ち、難船を経験しても、最後まで信仰の道を歩み続けた。",
          "ref": "使徒言行録 9:1–19；コリントの信徒への手紙第二 11:23–28；テモテへの手紙第二 4:7"
        },
        "debora": {
          "title": "棕櫚の木の下の預言者",
          "text": "デボラはイスラエルの士師であり預言者だった。彼女はエフライムの山地にある棕櫚の木の下で民を裁き、神の言葉を告げた。カナンの王ヤビンと将軍シセラに立ち向かうため、バラクを召し出した。神はイスラエルに勝利を与え、デボラはその勝利を歌にしてたたえた。その後、国には40年間の平和が続いた。",
          "ref": "士師記 4–5章"
        },
        "sansao": {
          "title": "失われた力、最後の勝利",
          "text": "サムソンは生まれる前から神にささげられたナジル人で、驚くべき力を与えられていた。彼は素手で獅子を裂き、ろばのあご骨で千人を打ち倒した。しかしデリラに秘密を明かし、髪を切られて力を失い、敵に捕らえられて目をつぶされた。ダゴンの神殿で最後に神へ祈ると、柱を押し倒し、多くの敵と共に倒れた。",
          "ref": "士師記 13–16章"
        },
        "ester": {
          "title": "王妃の勇気",
          "text": "エステルはペルシャの王クセルクセスの王妃となったユダヤ人の女性だった。宰相ハマンが民を滅ぼそうとしたとき、いとこのモルデカイに促され、命の危険を冒して王の前に出た。彼女は断食して祈り、適切な時に真実を明かした。その勇気によってユダヤ人は救われた。",
          "ref": "エステル記 2–8章"
        },
        "elias": {
          "title": "天からの火",
          "text": "預言者エリヤはアハブ王の時代にバアル礼拝に立ち向かった。カルメル山で神が火を送って答え、イスラエルは主こそ神であると知った。エリヤは荒野で疲れ果てた時、激しい風や地震、火ではなく、静かな細い声の中に神の臨在を見いだした。やがて火の戦車と火の馬に乗って竜巻の中、天へ上げられた。",
          "ref": "列王記第一 18–19章；列王記第二 2:11"
        },
        "mendigo": {
          "title": "ベテスダでの癒やし",
          "text": "エルサレムのベテスダの池のそばに、三十八年間病に苦しむ人が横たわっていた。イエスは彼に「良くなりたいか」と尋ね、「起きて、床を担いで歩きなさい」と言われた。その人はすぐに癒やされ、床を担いで歩き始めた。",
          "ref": "ヨハネによる福音書 5:1–9"
        },
        "gideao": {
          "title": "三百人の勇士",
          "text": "ギデオンはミディアン人を恐れて酒ぶねで小麦を打っていた時、主の使いから勇士と呼ばれた。神は三万二千人の軍勢を三百人まで減らし、勝利が人の力ではなく神によるものと示された。ギデオンの兵は角笛を吹き、壺を割ってたいまつを掲げ、敵の陣を混乱させた。",
          "ref": "士師記 6–8章"
        },
        "pedro": {
          "title": "漁師から人をとる者へ",
          "text": "シモンはガリラヤ湖で魚をとる漁師だった。イエスは彼を弟子として招き、人をとる漁師にすると約束した。ペテロはイエスを三度知らないと言ったが、復活した主に赦され、再び使命を託された。ペンテコステの日、彼の説教を聞いて約三千人が信じた。",
          "ref": "ルカによる福音書 5:1–11；ヨハネによる福音書 21章；使徒言行録 2:14–41"
        },
        "moises": {
          "title": "海を分けた解放者",
          "text": "モーセはナイル川から救い出され、ファラオの宮廷で育った。後にミディアンで羊飼いとなり、燃える柴の中から神に呼ばれた。彼はイスラエルの民をエジプトから導き出し、海を分けて渡らせ、シナイ山で律法を受けた。荒野を四十年旅した後、ネボ山から約束の地を眺めた。",
          "ref": "出エジプト記 2–20章；申命記 34章"
        },
        "jonathan": {
          "title": "断ち切れない契約",
          "text": "ヨナタンはサウル王の息子で、王位を継ぐ立場にあった勇敢な戦士だった。彼はダビデと深い友情の契約を結び、自分の上着、武具、弓を贈った。父サウルがダビデを憎んでも、ヨナタンは彼を守り、励ました。彼はギルボア山の戦いで父と共に命を落とした。",
          "ref": "サムエル記第一 18–20章；31章"
        },
        "josue": {
          "title": "エリコの城壁",
          "text": "ヨシュアはモーセに仕え、後にイスラエルを導く者として選ばれた。民がエリコの町を囲み、主の命令に従って行進し、角笛を吹いて叫ぶと城壁が崩れた。ヨシュアは約束の地で民を導き、最後に「あなたがたは誰に仕えるのか、今日選びなさい」と呼びかけた。",
          "ref": "ヨシュア記 1–6章；24:15"
        },
        "baltasar": {
          "title": "東方から来た博士",
          "text": "東方の博士たちは空に現れた星を見て、新しく生まれたユダヤ人の王を探しに来た。星に導かれてベツレヘムに着くと、幼子イエスを礼拝し、黄金、乳香、没薬を贈った。夢で警告を受けた彼らは、ヘロデのもとへ戻らず、別の道を通って故郷へ帰った。",
          "ref": "マタイによる福音書 2:1–12"
        },
        "lucifer": {
          "title": "高慢から堕落へ",
          "text": "聖書は、サタンが高慢によって堕落し、人を惑わし、訴え、誘惑する者であると描く。イエスはサタンが稲妻のように天から落ちるのを見たと語り、パウロは彼が光の天使を装うことを警告した。悪は最後に裁かれる。ゲームの最後の敵ルシファーは、闇が決して最終的な勝利者ではないことを象徴している。",
          "ref": "ルカによる福音書 10:18；コリントの信徒への手紙第二 11:14；ヨハネの黙示録 20:10"
        },
        "felipe": {
          "title": "荒れ野の道の伝道者",
          "text": "フィリポはエルサレムの教会が選んだ七人の一人で、サマリアで徴と大きな喜びとともに福音を宣べ伝えた。ある日、主の天使が彼をエルサレムからガザへ下る荒れ野の道へ遣わした。そこで彼は、女王カンダケの高官であるエチオピア人の宦官に出会った。宦官は馬車の中で預言者イザヤを読んでいた。フィリポは「読んでいることが分かりますか」と尋ね、その聖書の箇所から始めてイエスを告げ知らせた。その人は信じ、水のほとりでその場で洗礼を受けた。すると主の霊がフィリポを連れ去り、宦官は喜びに満ちて旅を続けた。フィリポはアゾトに現れ、カイサリアに着くまですべての町で福音を宣べ伝えた。",
          "ref": "使徒言行録 6:5；8:5–8, 26–40；21:8"
        }
      },
      "skins": {
        "classic": {
          "name": "クラシック",
          "tag": "オリジナルデザイン",
          "desc": "旅の始まりに描かれた英雄本来の姿。"
        },
        "davi": {
          "rei": {
            "name": "ダビデ王",
            "tag": "イスラエルに油注がれた者",
            "desc": "羊飼いから王となったダビデ。深紅の外套、オコジョの首飾り、ユダの王冠を身に着ける。",
            "ref": "サムエル記第二 5:3"
          },
          "natal2026": {
            "name": "ベツレヘムの羊飼い",
            "tag": "ダビデの町",
            "desc": "雪の毛糸帽子と夜空色の外套、星のブローチ。寒い夜に故郷ベツレヘムへ戻った羊飼いの姿。",
            "ref": "ルカによる福音書 2:11"
          }
        },
        "paulo": {
          "armadura": {
            "name": "キリストの兵士",
            "tag": "神の武具",
            "desc": "エフェソの信徒への手紙に記された、救いの兜、正義の胸当て、真理の帯を身にまとう。",
            "ref": "エフェソの信徒への手紙 6:11"
          },
          "natal2026": {
            "name": "良い知らせの使者",
            "tag": "恐れるな",
            "desc": "氷のような青い外套と雪のフード。丘を越えて大きな喜びの知らせを運ぶ使者。",
            "ref": "ルカによる福音書 2:10"
          }
        },
        "debora": {
          "palmeira": {
            "name": "棕櫚の木の預言者",
            "tag": "棕櫚の木の下の士師",
            "desc": "藍色の衣と棕櫚の葉の冠。木陰でイスラエルを裁いたデボラの姿。",
            "ref": "士師記 4:5"
          },
          "natal2026": {
            "name": "星の預言者",
            "tag": "雪の棕櫚の木の下で裁く者",
            "desc": "雪をまとった棕櫚の冠と額の金の星、冬の藍色の衣。",
            "ref": "イザヤ書 60:1"
          }
        },
        "sansao": {
          "gaza": {
            "name": "柱を砕く者",
            "tag": "ガザのナジル人",
            "desc": "額の戦いの帯と鉄の留め具。神殿の柱を倒した士師の姿。",
            "ref": "士師記 16:30"
          },
          "natal2026": {
            "name": "冬のナジル人",
            "tag": "寒さを越える力",
            "desc": "白い毛皮の額帯と氷の肩当て、鉄紺の衣。雪の夜にも衰えないナジル人の力。",
            "ref": "士師記 13:5"
          }
        },
        "ester": {
          "persia": {
            "name": "ペルシャの王妃",
            "tag": "この時のために",
            "desc": "王妃がクセルクセス王の広間へ進んだ時の、王者の青と銀の衣、ヴェール。",
            "ref": "エステル記 4:14"
          },
          "natal2026": {
            "name": "博士たちを迎える王妃",
            "tag": "雪に映える銀の光",
            "desc": "氷晶のティアラと銀のヴェール。東方の博士たちを迎える王妃の装い。",
            "ref": "マタイによる福音書 2:2"
          }
        },
        "elias": {
          "fogo": {
            "name": "火の戦車",
            "tag": "旋風に乗せられて",
            "desc": "火の戦車で天に上げられた預言者の、燃えるような外套。",
            "ref": "列王記第二 2:11"
          },
          "natal2026": {
            "name": "炉辺の預言者",
            "tag": "夜に抗う残り火",
            "desc": "雪のフードと星の飾りを添えた熾火色の外套。ユダヤの最も寒い夜を温める。",
            "ref": "列王記第一 19:12"
          }
        },
        "mendigo": {
          "curado": {
            "name": "ベテスダで癒やされた者",
            "tag": "起きて、床を担いで歩きなさい",
            "desc": "清潔な亜麻布の衣と恵みの光。寝床を離れ、歩き始めた人の姿。",
            "ref": "ヨハネによる福音書 5:8"
          },
          "natal2026": {
            "name": "ベツレヘムの巡礼者",
            "tag": "宿を探して",
            "desc": "雪の継ぎはぎ帽子と外套の光のブローチ。飼い葉桶を見つけた巡礼者。",
            "ref": "ルカによる福音書 2:7"
          }
        },
        "gideao": {
          "trezentos": {
            "name": "三百人の勇士",
            "tag": "主とギデオンの剣",
            "desc": "壺が砕かれた夜の見張りにふさわしい、真夜中色の外套と青銅の兜。",
            "ref": "士師記 7:20"
          },
          "natal2026": {
            "name": "寒い夜の見張り人",
            "tag": "星の下の三百人",
            "desc": "雪をかぶった青銅の兜と深夜の青い外套。羊飼いの野営地を守る見張り人。",
            "ref": "ルカによる福音書 2:8"
          }
        },
        "pedro": {
          "chaves": {
            "name": "鍵を守る者",
            "tag": "教会が建てられた岩",
            "desc": "御国の鍵を携えた、象牙色の亜麻布の衣。",
            "ref": "マタイによる福音書 16:19"
          },
          "natal2026": {
            "name": "冬の漁師",
            "tag": "寒さに備える網と羊毛",
            "desc": "雪のついた海緑色の毛糸帽子と象牙色の衣。星の知らせも聞いた漁師。",
            "ref": "マタイによる福音書 4:19"
          }
        },
        "moises": {
          "sinai": {
            "name": "輝く顔",
            "tag": "シナイ山から",
            "desc": "神と語った後に輝いたモーセの顔。光の筋と深い青の外套。",
            "ref": "出エジプト記 34:29"
          },
          "natal2026": {
            "name": "シナイの羊飼い",
            "tag": "群れを導く光",
            "desc": "羊毛のフードと頭の後ろの金色の光。寒い荒野で星に導かれるミディアンの羊飼い。",
            "ref": "出エジプト記 3:1"
          }
        },
        "jonathan": {
          "principe": {
            "name": "契約の王子",
            "tag": "王の息子、ダビデの友",
            "desc": "紫の衣と金の冠。ダビデに自分の上着を贈った王位継承者。",
            "ref": "サムエル記第一 18:4"
          },
          "natal2026": {
            "name": "星の王子",
            "tag": "冬空の下の契約",
            "desc": "氷晶のついた金の冠と王者の青い衣。契約の光を追う王位継承者。",
            "ref": "民数記 24:17"
          }
        },
        "josue": {
          "comandante": {
            "name": "主の指揮官",
            "tag": "主の軍の将軍",
            "desc": "天の青と光の翼。エリコの前でヨシュアに現れた姿。",
            "ref": "ヨシュア記 5:14"
          },
          "natal2026": {
            "name": "星の隊長",
            "tag": "光をまとった指揮官",
            "desc": "氷の兜と胸の金の星、空色の外套。軍を光へ導く隊長。",
            "ref": "ヨシュア記 1:9"
          }
        },
        "baltasar": {
          "sabio_saba": {
            "name": "シェバの賢者",
            "tag": "王たちの贈り物",
            "desc": "象牙色のターバン、深紅の外套、エメラルド色のマント。黄金と香料を携えた南の賢者。",
            "ref": "列王記第一 10:1–2"
          },
          "natal2026": {
            "name": "ベツレヘムの星読み",
            "tag": "その星を見た",
            "desc": "夜空色の縁取りがある冬の白い外套、雪のターバン、胸の金の星。光を追ってベツレヘムへ来た博士。",
            "ref": "マタイによる福音書 2:2"
          }
        }
      },
      "weapons": {
        "sword": {
          "name": "御言葉の剣",
          "desc": "最も近い敵へ向けて、光の剣を一直線に放つ。",
          "up": {
            "0": {
              "d": "+4 ダメージ"
            },
            "1": {
              "d": "+40 射程"
            },
            "2": {
              "d": "クールダウン20%短縮"
            },
            "3": {
              "d": "+6 ダメージ"
            },
            "4": {
              "d": "剣が敵を1体貫通する"
            }
          },
          "ref": "ヘブライ人への手紙 4:12"
        },
        "aura": {
          "name": "祈りのオーラ",
          "desc": "聖なる円が近くの悪魔にダメージを与え、動きを遅くする。",
          "up": {
            "0": {
              "d": "+10 半径"
            },
            "1": {
              "d": "+2 ダメージ"
            },
            "2": {
              "d": "+12 半径"
            },
            "3": {
              "d": "+3 ダメージ、減速効果強化"
            },
            "4": {
              "d": "脈動が速くなり、半径+12"
            }
          },
          "ref": "テサロニケの信徒への手紙第一 5:17"
        },
        "jawbone": {
          "name": "ろばのあご骨",
          "desc": "弧を描く重い一撃で敵を押し戻す。",
          "up": {
            "0": {
              "d": "+5 ダメージ"
            },
            "1": {
              "d": "+8 射程"
            },
            "2": {
              "d": "クールダウン20%短縮"
            },
            "3": {
              "d": "+7 ダメージ"
            },
            "4": {
              "d": "後方の敵にも命中"
            }
          },
          "ref": "士師記 15:15"
        },
        "scepter": {
          "name": "勇気の王笏",
          "desc": "天から勇気の稲妻が敵に降り注ぐ。",
          "up": {
            "0": {
              "d": "+1 稲妻"
            },
            "1": {
              "d": "+3 ダメージ"
            },
            "2": {
              "d": "+1 稲妻"
            },
            "3": {
              "d": "クールダウン20%短縮"
            },
            "4": {
              "d": "+1 稲妻、ダメージ+4"
            }
          },
          "ref": "エステル記 5:2"
        },
        "jars": {
          "name": "ギデオンの壺",
          "desc": "壺が砕け、地面に残った光が悪魔にダメージを与えて妨害する。",
          "up": {
            "0": {
              "d": "+1 壺"
            },
            "1": {
              "d": "+1 ダメージ"
            },
            "2": {
              "d": "+8 半径"
            },
            "3": {
              "d": "+1 壺"
            },
            "4": {
              "d": "+1.5 持続時間秒、ダメージ+1"
            }
          },
          "ref": "士師記 7:20"
        },
        "net": {
          "name": "ペテロの網",
          "desc": "悪魔の最大集団に網を投げ、動きを封じて無防備にする。",
          "up": {
            "0": {
              "d": "+8 半径"
            },
            "1": {
              "d": "+0.5 拘束時間秒"
            },
            "2": {
              "d": "クールダウン20%短縮"
            },
            "3": {
              "d": "+5 ダメージ"
            },
            "4": {
              "d": "+10 半径、拘束時間+0.5秒"
            }
          },
          "ref": "ヨハネによる福音書 21:6"
        },
        "staff": {
          "name": "モーセの杖",
          "desc": "水の壁を前方へ放ち、悪魔を左右に押し流して敵の弾を消す。",
          "up": {
            "0": {
              "d": "+14 幅"
            },
            "1": {
              "d": "+4 ダメージ"
            },
            "2": {
              "d": "クールダウン20%短縮"
            },
            "3": {
              "d": "後続の水の壁を1つ追加"
            },
            "4": {
              "d": "+6 ダメージ、幅+18"
            }
          },
          "ref": "出エジプト記 14:21"
        },
        "covenant_bow": {
          "name": "契約の弓",
          "desc": "最も近い悪魔へ速く貫通する矢を放つ。5本目は合図の矢となり、すべての敵を貫く。",
          "up": {
            "0": {
              "d": "+2 ダメージ"
            },
            "1": {
              "d": "貫通する敵+1"
            },
            "2": {
              "d": "クールダウン12%短縮"
            },
            "3": {
              "d": "矢の速度+20%"
            },
            "4": {
              "d": "+3 ダメージ、クールダウン10%短縮"
            }
          },
          "ref": "サムエル記第一 20:20"
        },
        "trumpet": {
          "name": "エリコのラッパ",
          "desc": "音の波を放ち、周囲のすべてにダメージを与えて押し戻す。",
          "up": {
            "0": {
              "d": "+25 射程"
            },
            "1": {
              "d": "+6 ダメージ"
            },
            "2": {
              "d": "クールダウン20%短縮"
            },
            "3": {
              "d": "+25 射程"
            },
            "4": {
              "d": "+10 ダメージ、ノックバック強化"
            }
          },
          "ref": "ヨシュア記 6章"
        },
        "menorah": {
          "name": "メノラー",
          "desc": "燭台の炎のような光の球が周囲を回り、触れたものを焼く。",
          "up": {
            "0": {
              "d": "+1 光の球"
            },
            "1": {
              "d": "+2 ダメージ"
            },
            "2": {
              "d": "+20 射程"
            },
            "3": {
              "d": "+1 光の球"
            },
            "4": {
              "d": "+1 光の球、ダメージ+2"
            }
          },
          "ref": "出エジプト記 25:31"
        },
        "hellfire": {
          "name": "地獄の炎",
          "desc": "炎をまとった鉄の鎖が伸び、近くの悪魔を捕らえて引き寄せ、燃やす。",
          "up": {
            "0": {
              "d": "+1 鎖"
            },
            "1": {
              "d": "+20 射程"
            },
            "2": {
              "d": "+4 ダメージ"
            },
            "3": {
              "d": "クールダウン15%短縮"
            },
            "4": {
              "d": "+1 鎖、引き寄せ強化"
            }
          },
          "ref": "ユダの手紙 1:6"
        },
        "sling": {
          "name": "ダビデの石投げ",
          "desc": "最も近い敵に石を投げつける。",
          "up": {
            "0": {
              "d": "+1 石"
            },
            "1": {
              "d": "+2 ダメージ"
            },
            "2": {
              "d": "+1 石"
            },
            "3": {
              "d": "石の貫通数+1"
            },
            "4": {
              "d": "+1 石、クールダウン20%短縮"
            }
          },
          "ref": "サムエル記第一 17章"
        },
        "shield": {
          "name": "信仰の盾",
          "desc": "盾が周囲を回り、敵の投げ矢を防ぐ。",
          "up": {
            "0": {
              "d": "+1 盾"
            },
            "1": {
              "d": "+3 ダメージ"
            },
            "2": {
              "d": "+1 盾"
            },
            "3": {
              "d": "回転速度上昇"
            },
            "4": {
              "d": "+1 盾、射程+4"
            }
          },
          "ref": "エフェソの信徒への手紙 6:16"
        },
        "dove": {
          "name": "聖霊の鳩",
          "desc": "鳩が敵を追いかけて攻撃する。",
          "up": {
            "0": {
              "d": "+1 鳩"
            },
            "1": {
              "d": "+3 ダメージ"
            },
            "2": {
              "d": "+1 鳩"
            },
            "3": {
              "d": "クールダウン20%短縮"
            },
            "4": {
              "d": "+1 鳩、ダメージ+4"
            }
          },
          "ref": "マタイによる福音書 3:16"
        },
        "fire": {
          "name": "ペンテコステの火",
          "desc": "炎の舌が敵の上に降り注ぐ。",
          "up": {
            "0": {
              "d": "+1 炎"
            },
            "1": {
              "d": "+8 半径"
            },
            "2": {
              "d": "+5 ダメージ"
            },
            "3": {
              "d": "+1 炎"
            },
            "4": {
              "d": "クールダウン20%短縮"
            }
          },
          "ref": "使徒言行録 2:3"
        },
        "angels": {
          "name": "守護の天使",
          "desc": "天使が周囲を回り、近づく悪魔にダメージを与える。",
          "up": {
            "0": {
              "d": "+1 天使"
            },
            "1": {
              "d": "+2 ダメージ"
            },
            "2": {
              "d": "周回速度+25%"
            },
            "3": {
              "d": "+1 天使"
            },
            "4": {
              "d": "+1 天使、周回半径+8"
            }
          },
          "ref": "詩篇 91:11"
        },
        "axe": {
          "name": "エリシャの斧",
          "desc": "ブーメランのように往復し、通り道の敵を傷つける斧。",
          "up": {
            "0": {
              "d": "+1 斧"
            },
            "1": {
              "d": "+4 ダメージ"
            },
            "2": {
              "d": "+30 射程"
            },
            "3": {
              "d": "クールダウン20%短縮"
            },
            "4": {
              "d": "+1 斧、ダメージ+4"
            }
          },
          "ref": "列王記第二 6:6"
        },
        "firewall": {
          "name": "火の城壁",
          "desc": "聖なる炎の輪が周囲へ広がって戻り、悪魔にダメージを与えて減速させる。中心から離れるほどダメージが増す。",
          "up": {
            "0": {
              "d": "+16 最大射程"
            },
            "1": {
              "d": "+3 ダメージ"
            },
            "2": {
              "d": "クールダウン15%短縮"
            },
            "3": {
              "d": "+16 最大射程、減速強化"
            },
            "4": {
              "d": "+1 炎の輪、ダメージ+4"
            }
          },
          "ref": "ゼカリヤ書 2:5"
        },
        "raven": {
          "name": "黒い烏",
          "desc": "烏が射程内の最も強い悪魔を狙い、敵を貫いて戻る時にも攻撃する。獲物をくわえて戻ると、生命力を回復するパンを運ぶ。",
          "up": {
            "0": {
              "d": "+1 烏"
            },
            "1": {
              "d": "+3 ダメージ"
            },
            "2": {
              "d": "+30 射程"
            },
            "3": {
              "d": "クールダウン15%短縮"
            },
            "4": {
              "d": "+1 烏、ダメージ+3、貫通数+1"
            }
          },
          "ref": "列王記第一 17:6"
        },
        "whip": {
          "name": "縄の鞭",
          "desc": "最も近い悪魔へ長い直線の鞭を放ち、続けて反対側へ振る。3回打たれた敵は吹き飛ばされ、気絶し、受けるダメージが2倍になる。",
          "up": {
            "0": {
              "d": "+2 ダメージ"
            },
            "1": {
              "d": "+18 射程"
            },
            "2": {
              "d": "クールダウン15%短縮"
            },
            "3": {
              "d": "+1 横方向の鞭打ち"
            },
            "4": {
              "d": "+3 ダメージ、射程+18"
            }
          },
          "ref": "ヨハネによる福音書 2:15"
        },
        "isaiah_scroll": {
          "name": "イザヤの巻物",
          "desc": "最も近い悪魔に巻物を投げつける。飛びながら道に御言葉の葉を残し、最初の敵を貫通する。",
          "up": {
            "0": {
              "d": "+2 ダメージ"
            },
            "1": {
              "d": "+1 巻物"
            },
            "2": {
              "d": "クールダウン12%短縮"
            },
            "3": {
              "d": "巻物が敵+1体を貫通"
            },
            "4": {
              "d": "+1 巻物、+2 ダメージ"
            }
          },
          "ref": "使徒言行録 8:30–35"
        }
      },
      "passives": {
        "helmet": {
          "name": "救いの兜",
          "desc": "+20 最大生命力、生命力を20回復する",
          "ref": "エフェソの信徒への手紙 6:17"
        },
        "belt": {
          "name": "真理の帯",
          "desc": "+12% 攻撃力",
          "ref": "エフェソの信徒への手紙 6:14"
        },
        "breast": {
          "name": "正義の胸当て",
          "desc": "+12% 攻撃をブロックする確率（最大45%）",
          "ref": "エフェソの信徒への手紙 6:14"
        },
        "boots": {
          "name": "平和の履物",
          "desc": "+10% 移動速度",
          "ref": "エフェソの信徒への手紙 6:15"
        },
        "grace": {
          "name": "恵み",
          "desc": "+30% 信仰を取得できる範囲",
          "ref": "エフェソの信徒への手紙 2:8"
        },
        "hope": {
          "name": "希望",
          "desc": "生命力を少しずつ回復する。",
          "ref": "ローマの信徒への手紙 15:13"
        },
        "wisdom": {
          "name": "知恵",
          "desc": "+12% 信仰の獲得量",
          "ref": "箴言 4:7"
        },
        "fasting": {
          "name": "断食",
          "desc": "武器のクールダウンを8%短縮する。",
          "ref": "マタイによる福音書 6:16"
        },
        "watch": {
          "name": "見張り人",
          "desc": "+20% 攻撃範囲",
          "ref": "エゼキエル書 33:7"
        },
        "eagle": {
          "name": "鷲の翼",
          "desc": "+15% 攻撃範囲、移動速度+5%",
          "ref": "イザヤ書 40:31"
        },
        "fervor": {
          "name": "熱心",
          "desc": "+10% 攻撃速度、弾速も上昇する",
          "ref": "ローマの信徒への手紙 12:11"
        },
        "armadura": {
          "name": "百人隊長の鎧",
          "desc": "レベルごとに受けるダメージを0.75軽減する（最大3.75）。最終ダメージは攻撃の40%未満にならない。",
          "ref": "エフェソの信徒への手紙 6:13"
        },
        "coracao": {
          "name": "約束の心",
          "desc": "レベルごとに最大生命力+10%（最大50%）。取得時に現在の生命力は回復しない。",
          "ref": "エゼキエル書 36:26"
        },
        "incenso": {
          "name": "聖所の香",
          "desc": "レベルごとに攻撃範囲+7%（最大35%）。",
          "ref": "出エジプト記 30:34"
        },
        "uncao": {
          "name": "長く続く油注ぎ",
          "desc": "レベルごとに領域、拘束、一時的な武器効果の持続時間+8%（最大40%）。",
          "ref": "詩篇 23:5"
        },
        "paes": {
          "name": "パンの増加",
          "desc": "対応する武器はレベルごとに弾、稲妻、炎、召喚数が+1される。最大+2。近接攻撃は複製されない。",
          "ref": "マタイによる福音書 14:19"
        },
        "alegria": {
          "name": "喜びの油",
          "desc": "レベルごとに運+5%。カードのレア度や特別なアイテム、結晶の出現率が上がる（最大25%）。",
          "ref": "詩篇 45:7"
        },
        "provisao": {
          "name": "備えの袋",
          "desc": "プレイ終了時に獲得するコイン+8%（最大40%）。",
          "ref": "フィリピの信徒への手紙 4:19"
        },
        "provacao": {
          "name": "試練の印",
          "desc": "レベルごとに悪魔の生命力と出現頻度+3%、移動速度+1.5%。最大で生命力・出現頻度+15%、速度+7.5%。",
          "ref": "ヤコブの手紙 1:12"
        },
        "manto": {
          "name": "復活のマント",
          "desc": "1回のプレイにつき一度、致命傷から復活する。最大生命力の35%で戻り、2.4秒間無敵になる。",
          "ref": "コリントの信徒への手紙第一 15:54"
        },
        "coroa": {
          "name": "祭司の冠",
          "desc": "レベルごとに攻撃力、弾速、範囲、持続時間+3%。レベル5では試練が強まり、悪魔の生命力+12%、出現速度+12%。",
          "ref": "ペトロの手紙第一 2:9"
        }
      },
      "actives": {
        "judgment": {
          "n": "聖なる裁き",
          "d": "聖なる波が周囲の悪魔にダメージを与え、押し戻す。",
          "up": "ダメージ+35%、射程+15、クールダウン−3秒",
          "ref": "ルカによる福音書 10:19"
        },
        "refuge": {
          "n": "いと高き方の避け所",
          "d": "5秒間、無敵になる。",
          "up": "+1 持続時間秒、クールダウン−4秒",
          "ref": "詩篇 91:1–2"
        },
        "shepherd": {
          "n": "羊飼いの癒やし",
          "d": "生命力を回復する。",
          "up": "回復量+25%、クールダウン−5秒",
          "ref": "詩篇 23:1–3"
        },
        "dash": {
          "n": "信仰の突進",
          "d": "前方へ素早く突進し、短時間無敵になる。",
          "up": "距離+25%、クールダウン−2秒",
          "ref": "ヘブライ人への手紙 12:1"
        },
        "sunstop": {
          "n": "太陽を止める力",
          "d": "時間が止まり、敵の動きを止める。効果中は移動できないが、武器は攻撃を続ける。",
          "up": "+0.25 持続時間秒、クールダウン−2秒",
          "ref": "ヨシュア記 10:12–13"
        },
        "handsbattle": {
          "n": "戦いの手",
          "d": "+100% 攻撃速度が5秒間上昇する。",
          "up": "+0.5 持続時間秒、クールダウン−2秒",
          "ref": "詩篇 144:1"
        }
      },
      "evolutions": {
        "sling": {
          "impact": {
            "name": "谷の衝撃",
            "desc": "石が命中すると衝撃波を放ち、近くの敵にダメージを与える。",
            "node": {
              "name": "岩の亀裂",
              "desc": "衝撃波がさらに大きく、強力になる。",
              "ref": "サムエル記第一 17:49"
            },
            "ref": "サムエル記第一 17:49"
          },
          "pierce": {
            "name": "貫く石",
            "desc": "石が同じ軌道上の敵をさらに2体貫通する。",
            "node": {
              "name": "ゴリアテの勢い",
              "desc": "貫通数が増え、貫通するたびにダメージが増加する。",
              "ref": "サムエル記第一 17:49"
            },
            "ref": "サムエル記第一 17:49"
          },
          "aim": {
            "name": "羊飼いの眼",
            "desc": "石が軌道を少し修正し、近くの敵を追う。",
            "node": {
              "name": "聖別された照準",
              "desc": "追尾の精度が上がり、弾速も増加する。",
              "ref": "サムエル記第一 17:40"
            },
            "ref": "サムエル記第一 17:40"
          }
        },
        "weapon": {
          "sword": {
            "paths": {
              "pierce": {
                "name": "貫き通す言葉",
                "desc": "剣が一直線に敵をさらに2体貫通する。",
                "node": {
                  "name": "揺るがぬ刃",
                  "desc": "剣が消えるまでに、さらに4体の敵を貫通する。",
                  "ref": "ヘブライ人への手紙 4:12"
                },
                "ref": "ヘブライ人への手紙 4:12"
              },
              "echo": {
                "name": "御言葉のこだま",
                "desc": "命中すると、近くの別の敵へダメージ52%の反響の剣を放つ。",
                "node": {
                  "name": "生きた御言葉",
                  "desc": "反響の剣のダメージが82%になる。",
                  "ref": "イザヤ書 55:11"
                },
                "ref": "イザヤ書 55:11"
              },
              "justice": {
                "name": "正しい判決",
                "desc": "剣のダメージが増加する。",
                "node": {
                  "name": "完全な裁き",
                  "desc": "剣のダメージがさらに増加する。",
                  "ref": "詩篇 9:8"
                },
                "ref": "詩篇 149:6"
              }
            }
          },
          "aura": {
            "paths": {
              "sanctuary": {
                "name": "生ける聖所",
                "desc": "祈りのオーラが英雄の周囲に、はるかに広い範囲で広がる。",
                "node": {
                  "name": "至聖所",
                  "desc": "オーラの範囲がさらに広がる。",
                  "ref": "詩篇 46:1"
                },
                "ref": "詩篇 46:1"
              },
              "pulse": {
                "name": "祈りの鼓動",
                "desc": "オーラが定期的に聖なる波を放ち、近くの敵にダメージを与える。",
                "node": {
                  "name": "絶え間ない叫び",
                  "desc": "波の発生頻度とダメージが増加する。",
                  "ref": "テサロニケの信徒への手紙第一 5:17"
                },
                "ref": "テサロニケの信徒への手紙第一 5:17"
              },
              "stillness": {
                "name": "静める平和",
                "desc": "オーラの中の敵は動きが遅くなり、追加ダメージを受ける。",
                "node": {
                  "name": "支配する平和",
                  "desc": "減速効果と追加ダメージが増加する。",
                  "ref": "ヨハネによる福音書 14:27"
                },
                "ref": "ヨハネによる福音書 14:27"
              }
            }
          },
          "shield": {
            "paths": {
              "bastion": {
                "name": "信仰の砦",
                "desc": "追加の盾が英雄の周囲を回るようになる。",
                "node": {
                  "name": "信仰の城壁",
                  "desc": "さらに2つの盾が英雄を守る。",
                  "ref": "エフェソの信徒への手紙 6:16"
                },
                "ref": "エフェソの信徒への手紙 6:16"
              },
              "orbit": {
                "name": "天の軌道",
                "desc": "盾の回転が速くなり、より広い円を守る。",
                "node": {
                  "name": "守護の大空",
                  "desc": "軌道がさらに速く、広くなる。",
                  "ref": "詩篇 91:4"
                },
                "ref": "詩篇 91:4"
              },
              "retribution": {
                "name": "盾の報い",
                "desc": "盾が敵に命中した時のダメージが増加する。",
                "node": {
                  "name": "勝利の守り",
                  "desc": "盾のダメージがさらに増加する。",
                  "ref": "箴言 20:22"
                },
                "ref": "箴言 20:22"
              }
            }
          },
          "angels": {
            "paths": {
              "host": {
                "name": "天の軍勢",
                "desc": "天使がもう一人、周回に加わる。",
                "node": {
                  "name": "天の大群",
                  "desc": "さらに一人の天使が守りに加わる。",
                  "ref": "ルカによる福音書 2:13"
                },
                "ref": "ルカによる福音書 2:13"
              },
              "war": {
                "name": "炎の剣",
                "desc": "天使の回転が速くなり、ダメージが増加する。",
                "node": {
                  "name": "武装したケルビム",
                  "desc": "ダメージと周回速度がさらに増加する。",
                  "ref": "創世記 3:24"
                },
                "ref": "創世記 3:24"
              },
              "guard": {
                "name": "翼の覆い",
                "desc": "天使が敵の弾も受け止めるようになる。",
                "node": {
                  "name": "いと高き方の隠れ場",
                  "desc": "敵弾をより効果的に防ぐ。",
                  "ref": "詩篇 91:1"
                },
                "ref": "詩篇 91:4"
              }
            }
          },
          "dove": {
            "paths": {
              "flock": {
                "name": "御霊の群れ",
                "desc": "攻撃ごとに鳩をもう一羽放つ。",
                "node": {
                  "name": "開かれた天",
                  "desc": "攻撃ごとに鳩をさらに2羽放つ。",
                  "ref": "マタイによる福音書 3:16"
                },
                "ref": "マタイによる福音書 3:16"
              },
              "piercing": {
                "name": "貫く翼",
                "desc": "鳩が敵を貫通し、ダメージも少し増加する。",
                "node": {
                  "name": "威厳ある飛翔",
                  "desc": "鳩の貫通数とダメージが増加する。",
                  "ref": "イザヤ書 40:31"
                },
                "ref": "イザヤ書 40:31"
              },
              "mercy": {
                "name": "憐れみの鳩",
                "desc": "鳩が命中すると、一定の回復間隔を置いて生命力を10回復することがある。",
                "node": {
                  "name": "御霊の慰め",
                  "desc": "回復がより頻繁に発生する。",
                  "ref": "コリントの信徒への手紙第二 1:3-4"
                },
                "ref": "ルカによる福音書 3:22"
              }
            }
          },
          "trumpet": {
            "paths": {
              "rampart": {
                "name": "エリコの城壁",
                "desc": "ラッパの波がより遠くまで届き、強く押し戻す。",
                "node": {
                  "name": "城壁の崩壊",
                  "desc": "波の範囲とノックバックがさらに強まる。",
                  "ref": "ヨシュア記 6:20"
                },
                "ref": "ヨシュア記 6:20"
              },
              "echo": {
                "name": "二度目の響き",
                "desc": "最初の波に続いて、ダメージを抑えた二つ目の音波を放つ。",
                "node": {
                  "name": "第七のラッパ",
                  "desc": "二つ目の音波がさらに強力になる。",
                  "ref": "ヨハネの黙示録 11:15"
                },
                "ref": "ヨシュア記 6:16"
              },
              "condemnation": {
                "name": "大いなる叫び",
                "desc": "音波がボスに追加ダメージを与える。",
                "node": {
                  "name": "地を揺るがす声",
                  "desc": "ボスへのダメージがさらに増加する。",
                  "ref": "詩篇 29:4"
                },
                "ref": "詩篇 47:5"
              }
            }
          },
          "fire": {
            "paths": {
              "ember": {
                "name": "燃える炭火",
                "desc": "炎が敵を燃やし、継続ダメージを与える。",
                "node": {
                  "name": "絶えない炎",
                  "desc": "燃焼時間が長くなり、ダメージも増加する。",
                  "ref": "レビ記 6:13"
                },
                "ref": "レビ記 6:13"
              },
              "wildfire": {
                "name": "聖なる火災",
                "desc": "燃えている敵は倒されると小範囲で爆発する。",
                "node": {
                  "name": "広がる炎",
                  "desc": "爆発の範囲と威力が増す。",
                  "ref": "使徒言行録 2:3"
                },
                "ref": "使徒言行録 2:3"
              },
              "pentecost": {
                "name": "ペンテコステの炎",
                "desc": "攻撃ごとに降る炎が増え、それぞれの範囲も広がる。",
                "node": {
                  "name": "炎の舌",
                  "desc": "炎の数と範囲がさらに増加する。",
                  "ref": "使徒言行録 2:3"
                },
                "ref": "使徒言行録 2:1-4"
              }
            }
          },
          "jawbone": {
            "paths": {
              "impact": {
                "name": "サムソンの力",
                "desc": "あご骨の一撃が敵をさらに遠くへ押し戻す。",
                "node": {
                  "name": "新たな力",
                  "desc": "一撃のノックバックがさらに強くなる。",
                  "ref": "士師記 16:28"
                },
                "ref": "士師記 15:15"
              },
              "quake": {
                "name": "士師の震え",
                "desc": "一撃ごとに英雄の周囲へ小さな衝撃波が広がる。",
                "node": {
                  "name": "サムソンの地震",
                  "desc": "衝撃波の範囲とダメージが増加する。",
                  "ref": "士師記 16:30"
                },
                "ref": "士師記 15:15"
              },
              "steadfast": {
                "name": "揺るがぬ勇気",
                "desc": "英雄が攻撃をブロックする確率を少し得る。",
                "node": {
                  "name": "ユダの獅子",
                  "desc": "追加のブロック率が増加する。",
                  "ref": "士師記 14:6"
                },
                "ref": "士師記 14:6"
              }
            }
          },
          "scepter": {
            "paths": {
              "chain": {
                "name": "光の連鎖",
                "desc": "稲妻が命中した敵から近くの敵へ跳び移る。",
                "node": {
                  "name": "勇気の連鎖",
                  "desc": "稲妻がさらに多くの敵へ届き、連鎖ダメージも増加する。",
                  "ref": "エステル記 5:2"
                },
                "ref": "エステル記 5:2"
              },
              "storm": {
                "name": "勇気の嵐",
                "desc": "王笏がより多くの稲妻を、より頻繁に放つ。",
                "node": {
                  "name": "嵐の空",
                  "desc": "稲妻の数が増え、クールダウンも短くなる。",
                  "ref": "エステル記 4:14"
                },
                "ref": "エステル記 4:14"
              },
              "judgment": {
                "name": "裁きの稲妻",
                "desc": "稲妻の範囲が広がり、ボスにより大きなダメージを与える。",
                "node": {
                  "name": "力ある雷",
                  "desc": "範囲とボスへのダメージがさらに増加する。",
                  "ref": "詩篇 97:4"
                },
                "ref": "詩篇 97:4"
              }
            }
          },
          "staff": {
            "paths": {
              "tide": {
                "name": "満ちる潮",
                "desc": "水の壁が広くなり、より速く進む。",
                "node": {
                  "name": "水の城壁",
                  "desc": "壁がさらに大きくなり、クールダウンが短縮される。",
                  "ref": "出エジプト記 15:8"
                },
                "ref": "出エジプト記 14:21"
              },
              "return": {
                "name": "水の帰還",
                "desc": "進路の終わりで水の壁が戻り、悪魔に再びダメージを与える。",
                "node": {
                  "name": "飲み込む海",
                  "desc": "戻る波がはるかに強力になる。",
                  "ref": "出エジプト記 14:28"
                },
                "ref": "出エジプト記 14:27"
              },
              "corridor": {
                "name": "乾いた道",
                "desc": "命中した悪魔の動きが数秒間遅くなる。",
                "node": {
                  "name": "固い地面",
                  "desc": "減速の持続時間と効果が増す。",
                  "ref": "出エジプト記 14:29"
                },
                "ref": "出エジプト記 14:22"
              }
            }
          },
          "axe": {
            "paths": {
              "twin": {
                "name": "双子の斧",
                "desc": "攻撃ごとにもう一本の斧を投げる。",
                "node": {
                  "name": "二重の鉄",
                  "desc": "さらに2本の斧が投げられる。",
                  "ref": "列王記第二 6:6"
                },
                "ref": "列王記第二 6:5"
              },
              "heavy": {
                "name": "重い鉄",
                "desc": "斧のダメージとノックバックが増加する。",
                "node": {
                  "name": "鉄の刃",
                  "desc": "ダメージとノックバックがさらに増加する。",
                  "ref": "列王記第二 6:6"
                },
                "ref": "列王記第二 6:5"
              },
              "floating": {
                "name": "浮かぶ鉄",
                "desc": "斧が射程の端でしばらく浮かび、通りかかる敵を傷つけてから戻る。",
                "node": {
                  "name": "宙に留まる鉄",
                  "desc": "斧がより長く空中に留まる。",
                  "ref": "列王記第二 6:7"
                },
                "ref": "列王記第二 6:6"
              }
            }
          },
          "jars": {
            "paths": {
              "torch": {
                "name": "燃える松明",
                "desc": "壺の光の中にいる悪魔を炎で焼く。",
                "node": {
                  "name": "ギデオンの火",
                  "desc": "燃焼時間とダメージが増加する。",
                  "ref": "士師記 7:20"
                },
                "ref": "士師記 7:20"
              },
              "shatter": {
                "name": "砕けた壺",
                "desc": "壺が落ちると砕け、周囲に小さな光を残す。",
                "node": {
                  "name": "光の破片",
                  "desc": "光が増え、それぞれの範囲も広がる。",
                  "ref": "士師記 7:19"
                },
                "ref": "士師記 7:19"
              },
              "mark": {
                "name": "戦いの叫び",
                "desc": "光の中にいる悪魔は、すべての攻撃源から受けるダメージが増加する。",
                "node": {
                  "name": "主の剣",
                  "desc": "受ける追加ダメージがさらに増加する。",
                  "ref": "士師記 7:20"
                },
                "ref": "士師記 7:20"
              }
            }
          },
          "firewall": {
            "paths": {
              "burn": {
                "name": "焼き尽くす火",
                "desc": "城壁に触れた悪魔は数秒間、燃え続ける。",
                "node": {
                  "name": "飲み込む炎",
                  "desc": "燃焼時間が長くなり、ダメージも増加する。",
                  "ref": "ヘブライ人への手紙 12:29"
                },
                "ref": "申命記 4:24"
              },
              "wheel": {
                "name": "火の車輪",
                "desc": "最初の輪の直後に、もう一つの炎の輪が広がる。",
                "node": {
                  "name": "輪の中の輪",
                  "desc": "さらにもう一つの炎の輪が加わる。",
                  "ref": "エゼキエル書 1:16"
                },
                "ref": "エゼキエル書 1:16"
              },
              "rampart": {
                "name": "堅固な町",
                "desc": "城壁の範囲が広がり、悪魔を遠くへ押し戻す。",
                "node": {
                  "name": "前面の城壁",
                  "desc": "射程がさらに伸び、ノックバックも強くなる。",
                  "ref": "イザヤ書 26:1"
                },
                "ref": "イザヤ書 26:1"
              }
            }
          },
          "net": {
            "paths": {
              "haul": {
                "name": "満ちた網",
                "desc": "網に捕らわれたまま倒された悪魔が、追加の信仰を落とす。",
                "node": {
                  "name": "豊かな漁",
                  "desc": "追加の信仰が増え、コインを落とす確率も上がる。",
                  "ref": "ルカによる福音書 5:6"
                },
                "ref": "ヨハネによる福音書 21:11"
              },
              "tight": {
                "name": "締まる網目",
                "desc": "網に捕らわれた敵へ継続ダメージを与える。",
                "node": {
                  "name": "破れない糸",
                  "desc": "継続ダメージが増え、拘束時間も長くなる。",
                  "ref": "ヨハネによる福音書 21:11"
                },
                "ref": "ヨハネによる福音書 21:6"
              },
              "cast": {
                "name": "右へ投げる",
                "desc": "別の悪魔の群れへ二つ目の網を投げる。",
                "ref": "ヨハネによる福音書 21:6",
                "node": {
                  "name": "二艘の舟",
                  "desc": "網がもう一つ増え、射程も広がる。",
                  "ref": "ルカによる福音書 5:7"
                }
              }
            }
          },
          "menorah": {
            "paths": {
              "radiance": {
                "name": "輝き",
                "desc": "光の珠がより遠くまで届き、大きさも増す。",
                "node": {
                  "name": "現された栄光",
                  "desc": "射程と大きさがさらに増す。",
                  "ref": "イザヤ書 60:2"
                },
                "ref": "イザヤ書 60:1"
              },
              "burn": {
                "name": "絶えない灯火",
                "desc": "光の珠が悪魔に火をつける。",
                "node": {
                  "name": "清い油",
                  "desc": "燃焼の持続時間とダメージが増加する。",
                  "ref": "出エジプト記 27:20"
                },
                "ref": "出エジプト記 27:20"
              },
              "revolve": {
                "name": "逆向きの光",
                "desc": "光の珠の半数が逆方向に回転し、光の網を形作る。",
                "node": {
                  "name": "足のともしび",
                  "desc": "回転速度が上がる。",
                  "ref": "詩篇 119:105"
                },
                "ref": "詩篇 119:105"
              }
            }
          },
          "raven": {
            "paths": {
              "murder": {
                "name": "ケリテ川の烏",
                "desc": "群れが飛び立つたびに烏が1羽追加される。",
                "node": {
                  "name": "黒雲",
                  "desc": "烏が2羽追加され、群れのダメージも増加する。",
                  "ref": "列王記第一 17:4"
                },
                "ref": "列王記第一 17:4"
              },
              "bread": {
                "name": "烏が運ぶパン",
                "desc": "烏が運ぶパンが生命力をさらに回復し、届けられる頻度も増す。",
                "node": {
                  "name": "荒野の食卓",
                  "desc": "パンの回復量がさらに増し、届けられるたびに信仰も得られる。",
                  "ref": "列王記第一 17:6"
                },
                "ref": "列王記第一 17:6"
              },
              "mark": {
                "name": "印を付けられた獲物",
                "desc": "烏に最初に傷つけられた悪魔に印が付き、数秒間、あらゆる攻撃から受けるダメージが増加する。",
                "node": {
                  "name": "烏の裁き",
                  "desc": "印の持続時間が延び、対象が受けるダメージが大幅に増加する。",
                  "ref": "ヨブ記 38:41"
                },
                "ref": "ヨブ記 38:41"
              }
            }
          },
          "covenant_bow": {
            "paths": {
              "aim": {
                "name": "ヨナタンの狙い",
                "desc": "契約の弓の矢の速度とダメージが上昇する。",
                "node": {
                  "name": "射手の眼",
                  "desc": "矢の速度と威力がさらに増す。",
                  "ref": "サムエル記第一 20:20"
                },
                "ref": "サムエル記第一 20:20"
              },
              "pierce": {
                "name": "契約の矢じり",
                "desc": "矢が軌道をそれずに、より多くの悪魔を貫通する。",
                "node": {
                  "name": "止められない矢",
                  "desc": "矢が貫通する敵の数がさらに増える。",
                  "ref": "サムエル記第一 20:36"
                },
                "ref": "サムエル記第一 20:36"
              },
              "volley": {
                "name": "新たな矢筒",
                "desc": "一斉射撃ごとに矢を1本追加するが、クールダウンがわずかに長くなる。",
                "node": {
                  "name": "約束の矢筒",
                  "desc": "一斉射撃ごとに矢を2本追加し、一斉射撃のクールダウンを短縮する。",
                  "ref": "サムエル記第一 20:40"
                },
                "ref": "サムエル記第一 20:40"
              }
            }
          },
          "whip": {
            "paths": {
              "zeal": {
                "name": "あなたの家を思う熱心",
                "desc": "追放は3回目ではなく、2回目の鞭打ちで発動する。",
                "node": {
                  "name": "焼き尽くす熱心",
                  "desc": "追放のダメージが大幅に増加する。",
                  "ref": "詩篇 69:9"
                },
                "ref": "ヨハネによる福音書 2:17"
              },
              "tables": {
                "name": "覆された机",
                "desc": "追放が悪魔の周囲に衝撃波を放ち、コインを散らすこともある。",
                "node": {
                  "name": "散らばるコイン",
                  "desc": "衝撃波の範囲が広がり、コインも出やすくなる。",
                  "ref": "ヨハネによる福音書 2:15"
                },
                "ref": "ヨハネによる福音書 2:15"
              },
              "cords": {
                "name": "編み上げた縄",
                "desc": "鞭打ちが1回増え、射程も広がる。",
                "node": {
                  "name": "強化された縄",
                  "desc": "さらに鞭打ちが1回増え、射程も広がる。",
                  "ref": "ヨハネによる福音書 2:15"
                },
                "ref": "ヨハネによる福音書 2:15"
              }
            }
          },
          "hellfire": {
            "paths": {
              "fetters": {
                "name": "燃える足かせ",
                "desc": "鎖の拘束力が増し、悪魔をより長く動けなくする。",
                "node": {
                  "name": "永遠の手かせ",
                  "desc": "拘束時間がさらに延び、拘束中の鎖の炎ダメージも増す。",
                  "ref": "ユダの手紙 1:6"
                },
                "ref": "ペトロの手紙第二 2:4"
              },
              "inferno": {
                "name": "爆裂する鎖",
                "desc": "鎖が外れると悪魔が炎に包まれて爆発し、周囲の敵にもダメージを与える。",
                "node": {
                  "name": "燃え盛る鎖",
                  "desc": "爆発の範囲と威力が大幅に増す。",
                  "ref": "ヨハネの黙示録 19:20"
                },
                "ref": "ヨハネの黙示録 20:10"
              },
              "legion": {
                "name": "終わりなき鎖",
                "desc": "鎖が近くの別の悪魔へ跳ね移り、鎖が1本増え、射程も広がる。",
                "node": {
                  "name": "鎖につながれた軍団",
                  "desc": "鎖がもう一度跳ね、さらに1本増え、射程も広がる。",
                  "ref": "マルコによる福音書 5:9"
                },
                "ref": "マルコによる福音書 5:3-4"
              }
            }
          },
          "isaiah_scroll": {
            "paths": {
              "understand": {
                "desc": "巻物がさらに悪魔2体を貫通し、貫通した悪魔1体ごとにダメージ+25%を得る。",
                "node": {
                  "name": "導いてくれる人がいなければ",
                  "desc": "さらに悪魔4体を貫通し、貫通した悪魔1体ごとにダメージ+40%を得る。",
                  "ref": "使徒言行録 8:31"
                },
                "name": "読んでいることが分かりますか",
                "ref": "使徒言行録 8:30"
              },
              "wind": {
                "name": "風に舞う葉",
                "desc": "道に残った葉が、触れた悪魔にダメージを与える。",
                "node": {
                  "name": "御言葉は空しく戻らない",
                  "desc": "葉が長く残り、大きくなり、より多くのダメージを与える。",
                  "ref": "イザヤ書 55:11"
                },
                "ref": "イザヤ書 55:10–11"
              },
              "road": {
                "name": "ガザへの道",
                "desc": "一斉射撃ごとに巻物を1つ追加で発射するが、クールダウンがわずかに長くなる。",
                "node": {
                  "name": "荒れ野の馬車",
                  "desc": "巻物を2つ追加で発射し、一斉射撃のクールダウンが短くなる。",
                  "ref": "使徒言行録 8:28"
                },
                "ref": "使徒言行録 8:26"
              }
            }
          }
        },
        "passive": {
          "helmet": {
            "paths": {
              "crown": {
                "name": "救いの冠",
                "desc": "最大生命力がさらに増加する。",
                "node": {
                  "name": "朽ちない冠",
                  "desc": "最大生命力がさらに増加する。",
                  "ref": "コリントの信徒への手紙第一 9:25"
                },
                "ref": "エフェソの信徒への手紙 6:17"
              },
              "mercy": {
                "name": "日ごとの憐れみ",
                "desc": "希望がなくても、生命力がゆっくりと自動回復する。",
                "node": {
                  "name": "朝ごとの新たな力",
                  "desc": "生命力の自動回復速度が上がる。",
                  "ref": "哀歌 3:22-23"
                },
                "ref": "哀歌 3:22-23"
              },
              "steadfast": {
                "name": "揺るがぬ兜",
                "desc": "攻撃を1回防ぐ確率がわずかに上昇する。",
                "node": {
                  "name": "勝利の兜",
                  "desc": "攻撃を防ぐ確率がさらに上昇する。",
                  "ref": "エフェソの信徒への手紙 6:17"
                },
                "ref": "エフェソの信徒への手紙 6:17"
              }
            }
          },
          "belt": {
            "paths": {
              "righteousness": {
                "name": "義の帯",
                "desc": "すべての武器が与えるダメージが増加する。",
                "node": {
                  "name": "満ちあふれる義",
                  "desc": "すべての武器のダメージがさらに増加する。",
                  "ref": "エフェソの信徒への手紙 6:14"
                },
                "ref": "エフェソの信徒への手紙 6:14"
              },
              "truth": {
                "name": "自由をもたらす真理",
                "desc": "敵を倒したときに得られる信仰が増加する。",
                "node": {
                  "name": "完全な真理",
                  "desc": "獲得する信仰がさらに増加する。",
                  "ref": "ヨハネによる福音書 8:32"
                },
                "ref": "ヨハネによる福音書 8:32"
              },
              "warrior": {
                "name": "戦いへの備え",
                "desc": "英雄が移動している間、追加ダメージを与える。",
                "node": {
                  "name": "戦いに堅く立つ",
                  "desc": "移動中に得られるダメージボーナスが増加する。",
                  "ref": "エフェソの信徒への手紙 6:14"
                },
                "ref": "エフェソの信徒への手紙 6:14"
              }
            }
          },
          "breast": {
            "paths": {
              "fortitude": {
                "name": "揺るがぬ胸当て",
                "desc": "受ける攻撃を防ぐ確率が上昇する。",
                "node": {
                  "name": "義の鎧",
                  "desc": "追加で攻撃を防ぐ確率が上昇する。",
                  "ref": "エフェソの信徒への手紙 6:14"
                },
                "ref": "エフェソの信徒への手紙 6:14"
              },
              "thorns": {
                "name": "いばらの胸当て",
                "desc": "英雄がダメージを受けると、近くの敵にダメージを跳ね返す。",
                "node": {
                  "name": "聖なる報復",
                  "desc": "反撃がより多くの敵に当たり、ダメージも増加する。",
                  "ref": "ローマの信徒への手紙 12:19"
                },
                "ref": "エフェソの信徒への手紙 6:14"
              },
              "refuge": {
                "name": "義の避け所",
                "desc": "受けるダメージを少し減らす。ただし、1回の攻撃によるダメージが0になることはない。",
                "node": {
                  "name": "義の砦",
                  "desc": "ダメージ軽減効果がさらに高まる。",
                  "ref": "詩篇 91:2"
                },
                "ref": "詩篇 91:2"
              }
            }
          },
          "boots": {
            "paths": {
              "swiftness": {
                "name": "軽やかな足取り",
                "desc": "移動速度がさらに上昇する。",
                "node": {
                  "name": "鹿のように",
                  "desc": "移動速度がもう一段階上昇する。",
                  "ref": "詩篇 18:33"
                },
                "ref": "詩篇 18:33"
              },
              "pilgrimage": {
                "name": "巡礼者の歩み",
                "desc": "信仰とコインを回収できる範囲が広がる。",
                "node": {
                  "name": "照らされた道",
                  "desc": "アイテムを回収できる範囲がさらに広がる。",
                  "ref": "詩篇 119:105"
                },
                "ref": "詩篇 119:105"
              },
              "momentum": {
                "name": "平和の勢い",
                "desc": "英雄が移動している間、追加ダメージを与える。",
                "node": {
                  "name": "勝利への歩み",
                  "desc": "移動中に得られるダメージボーナスが増加する。",
                  "ref": "エフェソの信徒への手紙 6:15"
                },
                "ref": "エフェソの信徒への手紙 6:15"
              }
            }
          },
          "grace": {
            "paths": {
              "gatherer": {
                "name": "恵みの磁石",
                "desc": "信仰とコインを回収できる範囲が大幅に広がる。",
                "node": {
                  "name": "遠くまで届く収穫",
                  "desc": "回収範囲がさらに広がる。",
                  "ref": "エフェソの信徒への手紙 2:8"
                },
                "ref": "エフェソの信徒への手紙 2:8"
              },
              "harvest": {
                "name": "信仰の収穫",
                "desc": "結晶から得られる信仰経験値が増加する。",
                "node": {
                  "name": "豊かな収穫",
                  "desc": "獲得する経験値がさらに増加する。",
                  "ref": "ガラテヤの信徒への手紙 6:9"
                },
                "ref": "ガラテヤの信徒への手紙 6:9"
              },
              "abundance": {
                "name": "豊かな恵み",
                "desc": "回収範囲と信仰の獲得量がほどよく増加する。",
                "node": {
                  "name": "恵みの上にさらに恵み",
                  "desc": "回収範囲と信仰の獲得量がさらに増加する。",
                  "ref": "ヨハネによる福音書 1:16"
                },
                "ref": "コリントの信徒への手紙第二 9:8"
              }
            }
          },
          "hope": {
            "paths": {
              "restoration": {
                "name": "希望の泉",
                "desc": "生命力の自動回復がより頻繁に発動する。",
                "node": {
                  "name": "いのちの川",
                  "desc": "生命力の自動回復がさらに頻繁になる。",
                  "ref": "ヨハネによる福音書 7:38"
                },
                "ref": "ローマの信徒への手紙 15:13"
              },
              "endurance": {
                "name": "忍耐",
                "desc": "最大生命力が増加する。",
                "node": {
                  "name": "走り抜く者",
                  "desc": "最大生命力がさらに増加する。",
                  "ref": "ヘブライ人への手紙 12:1"
                },
                "ref": "ローマの信徒への手紙 5:3-4"
              },
              "shielding": {
                "name": "守られた希望",
                "desc": "生命力が回復するたびに、短時間の保護効果も得られる。",
                "node": {
                  "name": "魂の錨",
                  "desc": "保護効果の持続時間が少し延びる。",
                  "ref": "ヘブライ人への手紙 6:19"
                },
                "ref": "詩篇 33:20"
              }
            }
          },
          "wisdom": {
            "paths": {
              "insight": {
                "name": "知恵の眼",
                "desc": "獲得する信仰経験値が増加する。",
                "node": {
                  "name": "上からの知恵",
                  "desc": "信仰経験値の獲得量がさらに増加する。",
                  "ref": "ヤコブの手紙 3:17"
                },
                "ref": "ヤコブの手紙 1:5"
              },
              "discernment": {
                "name": "見分ける力",
                "desc": "すべての武器のダメージがわずかに増加する。",
                "node": {
                  "name": "満ちた知識",
                  "desc": "ダメージボーナスが増加する。",
                  "ref": "フィリピの信徒への手紙 1:9-10"
                },
                "ref": "フィリピの信徒への手紙 1:9-10"
              },
              "illumination": {
                "name": "悟りの光",
                "desc": "レベルアップ時の選択を終えるたび、生命力を10回復する。",
                "node": {
                  "name": "足のともしび",
                  "desc": "レベルアップ時の回復量が2ポイントになる。",
                  "ref": "詩篇 119:105"
                },
                "ref": "詩篇 119:130"
              }
            }
          },
          "fasting": {
            "paths": {
              "devotion": {
                "name": "聖別された断食",
                "desc": "すべての武器のクールダウンを短縮する。",
                "node": {
                  "name": "霊的な鍛錬",
                  "desc": "クールダウンがさらに短縮される。",
                  "ref": "コリントの信徒への手紙第一 9:27"
                },
                "ref": "マタイによる福音書 6:17-18"
              },
              "discipline": {
                "name": "自制",
                "desc": "投射物と、それを発射する武器の速度が上昇する。",
                "node": {
                  "name": "完全な忍耐",
                  "desc": "投射物がさらに速くなる。",
                  "ref": "ガラテヤの信徒への手紙 5:22-23"
                },
                "ref": "ガラテヤの信徒への手紙 5:22-23"
              },
              "stillness": {
                "name": "静けさと祈り",
                "desc": "クリティカル率がわずかに上昇する。",
                "node": {
                  "name": "深い祈りの見張り",
                  "desc": "クリティカル率がさらに上昇する。",
                  "ref": "マルコによる福音書 1:35"
                },
                "ref": "マルコによる福音書 1:35"
              }
            }
          },
          "watch": {
            "paths": {
              "sentinel": {
                "name": "目を覚ましている見張り人",
                "desc": "武器の攻撃範囲が広がる。",
                "node": {
                  "name": "夜明けの見張り人",
                  "desc": "攻撃範囲がさらに広がる。",
                  "ref": "エゼキエル書 33:7"
                },
                "ref": "エゼキエル書 33:7"
              },
              "precision": {
                "name": "確かなまなざし",
                "desc": "武器が与えるダメージが増加する。",
                "node": {
                  "name": "揺るがぬ眼差し",
                  "desc": "武器のダメージがさらに増加する。",
                  "ref": "箴言 4:25"
                },
                "ref": "箴言 4:25"
              },
              "vigilance": {
                "name": "絶えず見張る者",
                "desc": "武器のクールダウンをほどよく短縮する。",
                "node": {
                  "name": "絶え間ない見張り",
                  "desc": "クールダウンがさらに短縮される。",
                  "ref": "ペトロの手紙第一 5:8"
                },
                "ref": "ペトロの手紙第一 5:8"
              }
            }
          },
          "eagle": {
            "paths": {
              "wings": {
                "name": "新たにされる翼",
                "desc": "英雄の移動速度が上昇する。",
                "node": {
                  "name": "高く舞い上がる",
                  "desc": "移動速度がさらに上昇する。",
                  "ref": "イザヤ書 40:31"
                },
                "ref": "イザヤ書 40:31"
              },
              "soar": {
                "name": "見張り人の飛翔",
                "desc": "投射物と攻撃の速度が上昇する。",
                "node": {
                  "name": "雲の彼方へ",
                  "desc": "攻撃速度がさらに上昇する。",
                  "ref": "イザヤ書 40:31"
                },
                "ref": "イザヤ書 40:31"
              },
              "dive": {
                "name": "鷲の急降下",
                "desc": "英雄が移動している間、追加ダメージを与える。",
                "node": {
                  "name": "力強い翼",
                  "desc": "移動中に得られるダメージボーナスが増加する。",
                  "ref": "申命記 32:11"
                },
                "ref": "申命記 32:11"
              }
            }
          },
          "fervor": {
            "paths": {
              "zeal": {
                "name": "燃える熱心",
                "desc": "武器のクールダウンを短縮する。",
                "node": {
                  "name": "尽きることのない熱心",
                  "desc": "クールダウンがさらに短縮される。",
                  "ref": "ローマの信徒への手紙 12:11"
                },
                "ref": "ローマの信徒への手紙 12:11"
              },
              "flame": {
                "name": "内なる炎",
                "desc": "武器が与えるダメージが増加する。",
                "node": {
                  "name": "賜物を再び燃え立たせる",
                  "desc": "ダメージがさらに増加する。",
                  "ref": "テモテへの手紙第二 1:6"
                },
                "ref": "テモテへの手紙第二 1:6"
              },
              "momentum": {
                "name": "熱意ある前進",
                "desc": "投射物の速度が上昇する。",
                "node": {
                  "name": "召しの報い",
                  "desc": "投射物がさらに速くなる。",
                  "ref": "フィリピの信徒への手紙 3:14"
                },
                "ref": "フィリピの信徒への手紙 3:14"
              }
            }
          }
        },
        "active": {
          "judgment": {
            "paths": {
              "echo": {
                "name": "裁きのこだま",
                "desc": "神の裁きが、威力を抑えた2度目の聖なる波を放つ。",
                "node": {
                  "name": "三つのラッパ",
                  "desc": "2度目の波の威力が大幅に増加する。",
                  "ref": "ヨハネの黙示録 8:6"
                },
                "ref": "詩篇 96:13"
              },
              "bossbane": {
                "name": "巨人への宣告",
                "desc": "神の裁きがボスに与えるダメージが大幅に増加する。",
                "node": {
                  "name": "正しい裁き主",
                  "desc": "ボスに対するダメージボーナスが増加する。",
                  "ref": "詩篇 9:8"
                },
                "ref": "詩篇 96:13"
              },
              "cleansing": {
                "name": "清め",
                "desc": "神の裁きを発動すると、飛んでいる敵の投射物をすべて消し去る。",
                "node": {
                  "name": "闇を追い払う光",
                  "desc": "清めが小さな追加の波も放つようになる。",
                  "ref": "ヨハネによる福音書 1:5"
                },
                "ref": "詩篇 51:10"
              }
            }
          },
          "refuge": {
            "paths": {
              "fortress": {
                "name": "いと高き方の砦",
                "desc": "いと高き方の避け所による無敵時間が延びる。",
                "node": {
                  "name": "堅固なやぐら",
                  "desc": "保護効果の持続時間がさらに延びる。",
                  "ref": "箴言 18:10"
                },
                "ref": "詩篇 91:1-2"
              },
              "purge": {
                "name": "清めの盾",
                "desc": "避け所を発動すると、敵の投射物を消し、近くの悪魔を押し戻す。",
                "node": {
                  "name": "安全な避け所",
                  "desc": "押し戻しの効果範囲が広がる。",
                  "ref": "詩篇 91:4"
                },
                "ref": "詩篇 91:4"
              },
              "swift": {
                "name": "いと高き方の歩み",
                "desc": "避け所を発動すると、英雄の移動速度が一時的に上昇する。",
                "node": {
                  "name": "妨げのない道",
                  "desc": "移動速度の上昇効果がより長く続く。",
                  "ref": "詩篇 18:33"
                },
                "ref": "詩篇 18:33"
              }
            }
          },
          "shepherd": {
            "paths": {
              "overflow": {
                "name": "あふれる杯",
                "desc": "牧者の祝福による生命力の回復量が増加する。",
                "node": {
                  "name": "慈しみと憐れみ",
                  "desc": "回復量がさらに増加する。",
                  "ref": "詩篇 23:6"
                },
                "ref": "詩篇 23:5"
              },
              "restoration": {
                "name": "牧者による回復",
                "desc": "回復後、英雄の生命力が数秒間にわたって自動回復する。",
                "node": {
                  "name": "緑の牧場",
                  "desc": "自動回復の持続時間が延びる。",
                  "ref": "詩篇 23:2-3"
                },
                "ref": "詩篇 23:3"
              },
              "ward": {
                "name": "守りの杖",
                "desc": "牧者の祝福が短時間の保護シールドも付与する。",
                "node": {
                  "name": "谷の慰め",
                  "desc": "保護シールドの持続時間が延びる。",
                  "ref": "詩篇 23:4"
                },
                "ref": "詩篇 23:4"
              }
            }
          },
          "sunstop": {
            "paths": {
              "longday": {
                "name": "長くなった昼",
                "desc": "太陽が急いで沈まなかったように、無敵状態の持続時間が延びる。",
                "node": {
                  "name": "ほぼ一日",
                  "desc": "効果の持続時間がさらに延びる。",
                  "ref": "ヨシュア記 10:13"
                },
                "ref": "ヨシュア記 10:13"
              },
              "hail": {
                "name": "天から降る石",
                "desc": "発動すると石が空から降り、近くの悪魔にダメージを与える。",
                "node": {
                  "name": "ベテ・ホロンの雹",
                  "desc": "ダメージと攻撃範囲が増加する。",
                  "ref": "ヨシュア記 10:11"
                },
                "ref": "ヨシュア記 10:11"
              },
              "fought": {
                "name": "主が戦われた",
                "desc": "効果が終わると、英雄の生命力が回復する。",
                "node": {
                  "name": "かつてなかった日",
                  "desc": "回復量が増加する。",
                  "ref": "ヨシュア記 10:14"
                },
                "ref": "ヨシュア記 10:14"
              }
            }
          },
          "handsbattle": {
            "paths": {
              "fingers": {
                "name": "戦いに備える手",
                "desc": "祝福の持続時間が延びる。",
                "node": {
                  "name": "疲れを知らない手",
                  "desc": "持続時間がさらに延びる。",
                  "ref": "出エジプト記 17:12"
                },
                "ref": "詩篇 144:1"
              },
              "bronze": {
                "name": "青銅の腕",
                "desc": "効果中、英雄が与えるダメージも増加する。",
                "node": {
                  "name": "力を帯びた腕",
                  "desc": "ダメージボーナスが増加する。",
                  "ref": "詩篇 18:39"
                },
                "ref": "詩篇 18:34"
              },
              "raised": {
                "name": "掲げられた手",
                "desc": "攻撃速度のボーナスがさらに増加する。",
                "node": {
                  "name": "アロンとフル",
                  "desc": "速度ボーナスがさらに増加する。",
                  "ref": "出エジプト記 17:12"
                },
                "ref": "出エジプト記 17:11"
              }
            }
          }
        },
        "supreme": {
          "sling": {
            "n": "五つの滑らかな石",
            "d": "一度に投げる石の数が増え、より多くの敵を貫通する。5秒ごとに、12個の石が全方向へ輪を描いて飛び出す。",
            "ref": "サムエル記第一 17:40"
          },
          "sword": {
            "n": "御霊の剣",
            "d": "剣を一度に3本放ち、それぞれ別の敵を狙う。ダメージと射程も増加する。",
            "ref": "エフェソの信徒への手紙 6:17"
          },
          "aura": {
            "n": "希望の聖所",
            "d": "オーラが大きく、強力になる。範囲内に悪魔がいると5秒ごとに生命力を10回復し、聖なる波を放つ。",
            "ref": "ローマの信徒への手紙 15:13"
          },
          "shield": {
            "n": "信仰の砦",
            "d": "盾が1つ増え、ダメージも上昇する。盾に触れた敵の投射物を強く跳ね返す。",
            "ref": "エフェソの信徒への手紙 6:16"
          },
          "dove": {
            "n": "契約の鳩",
            "d": "放つたびに鳩が2羽追加され、悪魔を貫通する。6秒ごとに平和の鳩が現れ、生命力を10回復して敵を押し戻す。",
            "ref": "創世記 8:11"
          },
          "trumpet": {
            "n": "エリコの七周",
            "d": "ラッパを吹くたび、次第に強まる7つの波が連続して放たれる。クールダウンは少し長くなる。",
            "ref": "ヨシュア記 6:15"
          },
          "fire": {
            "n": "カルメル山の火",
            "d": "炎の数と大きさが増し、より長く敵を焼く。地面には燃えさしも残る。",
            "ref": "列王記第一 18:38"
          },
          "angels": {
            "n": "天の軍勢",
            "d": "より強力な天使が2体加わる。4.5秒ごとに天使たちが悪魔へ聖なる光を放つ。",
            "ref": "列王記第二 6:17"
          },
          "jawbone": {
            "n": "千人のペリシテ人",
            "d": "両方向への攻撃が強力になり、周囲の敵を押し戻す震動を起こす。",
            "ref": "士師記 15:15"
          },
          "scepter": {
            "n": "黄金の王笏",
            "d": "稲妻が2本増える。稲妻は連鎖し、命中した悪魔を麻痺させる。",
            "ref": "エステル記 5:2"
          },
          "staff": {
            "n": "分かたれた海",
            "d": "前後に広がる水の壁がさらに幅広くなり、戻ってくる第2波も発生する。",
            "ref": "出エジプト記 14:21"
          },
          "axe": {
            "n": "水に浮かぶ斧",
            "d": "斧を3本、扇状に投げる。斧は空中にとどまった後、戻ってくる。",
            "ref": "列王記第二 6:6"
          },
          "jars": {
            "n": "三百人の勇士",
            "d": "壺が1つ増え、光が大きく長く続く。光の中にいる悪魔はすべて、より大きなダメージを受ける。",
            "ref": "士師記 7:16"
          },
          "net": {
            "n": "人間をとる漁師",
            "d": "網が悪魔を中心へ引き寄せ、より長く捕らえ、より大きなダメージを与える。捕らえられた悪魔は追加の信仰を落とす。",
            "ref": "マタイによる福音書 4:19"
          },
          "menorah": {
            "n": "七つの灯火",
            "d": "7つの光の珠が、より長い射程と強い威力で攻撃する。",
            "ref": "ヨハネの黙示録 1:12"
          },
          "firewall": {
            "n": "火の柱",
            "d": "炎の壁が大きくなり、炎の輪が1つ増える。通り抜けた悪魔を焼き、より大きなダメージを与えて移動速度を下げる。",
            "ref": "出エジプト記 13:21"
          },
          "raven": {
            "n": "ケリテ川の烏たち",
            "d": "烏が2羽増えて強力になり、さらに1体多くの敵を貫通する。パン1つで生命力を3回復し、配達頻度も上昇する。7秒ごとに巨大な烏が最も強い獲物を狩る。",
            "ref": "列王記第一 17:6"
          },
          "covenant_bow": {
            "n": "永遠の契約の弓",
            "d": "契約の弓のダメージと貫通数が増加する。合図の矢が強化され、5秒間、より広い聖なる領域を作り、クリティカル率+25%、攻撃範囲+30%を付与する。",
            "ref": "サムエル記第一 20:16-17"
          },
          "whip": {
            "n": "祈りの家",
            "d": "鞭打ちが1回増え、ダメージと射程も上昇する。2回目の鞭打ちで追放が発動し、悪魔の周囲に聖なる衝撃波を放つ。",
            "ref": "マタイによる福音書 21:13"
          },
          "hellfire": {
            "n": "深淵の牢獄",
            "d": "鎖が1本増え、ダメージと射程も上昇する。鎖はより強く敵を引き寄せ、跳ね返る回数が1回増え、悪魔を解放すると爆発する。",
            "ref": "ヨハネの黙示録 20:1-3"
          },
          "isaiah_scroll": {
            "n": "良き知らせの巻物",
            "d": "イザヤの巻物のダメージが増え、より多くの敵を貫通する。すべての巻物が金色の葉を残して道中の悪魔にダメージを与え、英雄は喜びに満ちて道を進む。",
            "ref": "使徒言行録 8:35,39"
          }
        },
        "masteryTiers": {
          "labels": {
            "0": "3:00まで生き延びる",
            "1": "6:00まで生き延びる",
            "2": "10:00まで生き延びる"
          }
        }
      },
      "demons": {
        "imp": {
          "profileName": "小悪魔",
          "library": {
            "name": "小悪魔",
            "desc": "周囲を大きく回り込み、あなたを包囲しようとする下級の霊。",
            "ref": "マタイによる福音書 8:31"
          },
          "libraryTip": "群れで押し寄せる。包囲されないように動き続けよう。"
        },
        "shade": {
          "profileName": "影",
          "library": {
            "name": "影",
            "desc": "波打つように進み、狙いを定めにくくする暗い霊。",
            "ref": "エフェソの信徒への手紙 6:12"
          },
          "libraryTip": "動きが読みにくい。範囲攻撃で対処しよう。"
        },
        "bat": {
          "profileName": "悪魔のコウモリ",
          "library": {
            "name": "悪魔のコウモリ",
            "desc": "素早く脆い。群れで襲いかかる。",
            "ref": "ヨハネの黙示録 18:2"
          },
          "libraryTip": "群れで飛来する。信仰の盾が有効。"
        },
        "wraith": {
          "profileName": "亡霊",
          "library": {
            "name": "亡霊",
            "desc": "姿を消し、警告の後にあなたの近くへ再び現れる肉体のない霊。",
            "ref": "エフェソの信徒への手紙 6:12"
          },
          "libraryTip": "押し戻せず、体をすり抜ける。姿を現す前に青い円から離れよう。"
        },
        "stalker": {
          "profileName": "闇の追跡者",
          "library": {
            "name": "闇の追跡者",
            "desc": "身をかがめて狙いを定め、猛スピードで突進する闇の獣。突進後は隙ができる。",
            "ref": "ペトロの手紙第一 5:8"
          },
          "libraryTip": "赤い線が現れたら横へ避けよう。突進後に動きが止まるので反撃の好機。"
        },
        "brute": {
          "profileName": "ブルート",
          "library": {
            "name": "ブルート",
            "desc": "動きは遅いが頑丈で、拘束されにくい。遠くから赤い球を投げる。",
            "ref": "マルコによる福音書 5:3–4"
          },
          "libraryTip": "遠距離から赤い弾を放つ。横へ避けるか、信仰の盾で防ごう。近づいて倒すのも有効。"
        },
        "fangbat": {
          "profileName": "牙のコウモリ",
          "library": {
            "name": "牙のコウモリ",
            "desc": "空中で待ち構え、あなたへ一直線に急降下する。",
            "ref": "ヨハネの黙示録 18:2"
          },
          "libraryTip": "赤い線が急降下の合図。線から外れ、後退したところを攻撃しよう。"
        },
        "bomber": {
          "profileName": "爆発する悪魔",
          "library": {
            "name": "爆発する悪魔",
            "desc": "倒された時、または接触した時に爆発し、半径46以内の敵とプレイヤーにダメージを与える。",
            "ref": "ルカによる福音書 8:33"
          },
          "libraryTip": "遠くから倒そう。爆発はあなたにも他の悪魔にもダメージを与える。"
        },
        "hexer": {
          "profileName": "闇の魔術師",
          "library": {
            "name": "闇の魔術師",
            "desc": "距離を保ち、暗い球を扇状に放つ。",
            "ref": "申命記 18:10"
          },
          "libraryTip": "離れた場所から扇状に射撃する。素早く近づくか、長射程の武器を使おう。"
        },
        "elite": {
          "profileName": "強力な悪魔",
          "library": {
            "name": "強力な悪魔",
            "desc": "巨体でノックバックに強い（効果を2.5で割る）。大量の信仰とコインを落とす。",
            "ref": "ダニエル書 10:13"
          },
          "libraryTip": "押し戻されにくいが、倒すと大量の信仰とコインを得られる。危険を冒す価値がある。"
        },
        "scorp": {
          "profileName": "シュルのサソリ",
          "library": {
            "name": "シュルのサソリ",
            "desc": "砂丘を走り、狙いを定めると高速で突進する。砂嵐の間は群れで現れる。",
            "ref": "申命記 8:15"
          }
        },
        "umbra": {
          "profileName": "這い寄る影",
          "library": {
            "name": "這い寄る影",
            "desc": "暗闇に潜み、光から離れるとほとんどダメージを受けない。光源のそばで戦おう。",
            "ref": "詩篇 23:4"
          }
        },
        "plague_rat": {
          "profileName": "疫病ネズミ",
          "library": {
            "name": "疫病ネズミ",
            "desc": "直接戦うことを避け、毒の瓶を投げる素早いネズミ。緑の毒だまりに近づかないように。",
            "ref": "エジプトの災い"
          },
          "libraryTip": "近づくと後退する。瓶を避け、毒の水たまりからすぐに離れよう。"
        },
        "gelido": {
          "profileName": "氷の精霊",
          "library": {
            "name": "氷の精霊",
            "desc": "滑るように進み、移動速度を下げる氷の跡を残す。倒れると氷の水たまりになる。ベツレヘムの寒い夜に現れる。",
            "ref": "ヨブ記 38:29"
          }
        },
        "angel_light": {
          "library": {
            "name": "偽りのセラフィム",
            "desc": "ルシファーが召喚する偽りの光の生き物。距離を保ち、金色の球を扇状に放つ。天使のように見えても、惑わす者に仕えている。光るものがすべて神から来るとは限らない。",
            "ref": "コリントの信徒への手紙第二 11:14"
          },
          "libraryTip": "距離を取り、金色の球を扇状に撃つ。長射程の武器で倒すか、素早く接近しよう。ルシファーの第一形態でのみ現れる。"
        },
        "abyss_spectre": {
          "library": {
            "name": "深淵の亡霊",
            "desc": "堕ちたルシファーが呼び出す飢えた影。接近すると短時間、霊体となって非常に速く動く。包囲される前に倒そう。",
            "ref": "エフェソの信徒への手紙 6:12"
          },
          "libraryTip": "接近時は高速で霊体になる。数を増やさないよう範囲攻撃で倒し、地獄の炎の印を避けよう。"
        },
        "movement": {
          "chase": "直線的に追跡する",
          "wave": "波打ちながら進む",
          "swoop": "ジグザグに飛ぶ",
          "kite": "距離を保つ"
        },
        "abilityText": {
          "flank": "弧を描いて回り込み、包囲する",
          "fuse": "近づくほど加速する",
          "phase": "一時的に霊体となり、速度が上がる",
          "blink": "姿を消し、警告の後に近くへ再出現する",
          "dash": "身をかがめて狙いを定め、高速で突進する。突進後は隙ができる",
          "dive": "空中で待ち構え、あなたへ一直線に急降下する",
          "cast": "距離を保ち、球を扇状に放つ",
          "poison_flask": "距離を保ち、毒の水たまりを作る瓶を投げる",
          "stomp": "地面に印をつけた範囲を踏みつける",
          "nova": "全方向へ球の輪を放つ",
          "frost_trail": "移動速度を下げる氷の跡を残して滑り、倒れると氷の水たまりを残す"
        }
      },
      "bosses": {
        "legiao": {
          "name": "レギオン",
          "sub": "「我が名はレギオン。大勢だからだ。」— マルコによる福音書 5:9",
          "tip": "円を描くように動き続け、地面の線を避けよう。召喚された悪魔は一度の攻撃で消える。",
          "profileName": "レギオン"
        },
        "belzebu": {
          "name": "ベルゼブル",
          "sub": "蝿の王、悪魔たちの君主",
          "tip": "扇状の弾は横へ避けやすい。突進の前には予告があるので注意。",
          "profileName": "ベルゼブル"
        },
        "abadom": {
          "name": "アバドン",
          "sub": "底なしの淵の天使 — ヨハネの黙示録 9:11",
          "tip": "瞬間移動に注意。あなたの近くに再出現する。闘技場の端から離れて戦おう。",
          "profileName": "アバドン"
        },
        "leviata": {
          "name": "レビヤタン",
          "sub": "深海の怪物 — ヨブ記 41章",
          "tip": "赤い線が稲妻の予告。線から離れ、攻撃が終わったら反撃しよう。",
          "profileName": "レビヤタン"
        },
        "dragao": {
          "name": "竜",
          "sub": "年を経た蛇 — ヨハネの黙示録 12章",
          "tip": "長期戦になる。アクティブスキルをすべて使い、稲妻に備えて避け所を温存しよう。",
          "profileName": "竜"
        },
        "patterns": {
          "ring": {
            "name": "球の輪",
            "desc": "球が輪になって全方向へ広がる。"
          },
          "cone": {
            "name": "扇状攻撃",
            "desc": "あなたに向けて球を扇状に放つ。"
          },
          "dash": {
            "name": "突進",
            "desc": "予告線の後、高速で突進する。"
          },
          "blink": {
            "name": "瞬間移動",
            "desc": "姿を消して近くに再出現し、射撃する。"
          },
          "fire": {
            "name": "炎",
            "desc": "地面に炎の円を描き、その後爆発する。"
          },
          "beam": {
            "name": "稲妻",
            "desc": "赤い予告線の後、持続する稲妻を放つ。"
          },
          "spiral": {
            "name": "螺旋",
            "desc": "球が螺旋を描き、数秒間回転する。"
          },
          "summon": {
            "name": "召喚",
            "desc": "助けとなる悪魔を呼び出す。"
          }
        },
        "finalBoss": {
          "name": "ルシファー",
          "sub": "堕ちた光の天使 — ルカによる福音書 10:18",
          "profileName": "ルシファー",
          "forms": {
            "0": {
              "name": "光の天使",
              "sub": "偽りの完全さ"
            },
            "1": {
              "name": "堕天使",
              "sub": "隠された本性"
            }
          },
          "tip": "生命力ゲージは一つだが、形態は二つある。第一形態では光の輪と扇状攻撃を避け、偽りのセラフィムを倒そう。生命力50%で堕ちると、地獄の炎が印をつけた範囲から逃げよう。",
          "ref": "イザヤ書 14:12–15・ヨハネの黙示録 12:7–9"
        },
        "finalPatterns": {
          "lx_halo": {
            "0": "光の冠",
            "1": "金色の球の輪が広がる。通り抜けられる隙間を見つけよう。"
          },
          "lx_fan": {
            "0": "輝く扇",
            "1": "光の球を円錐状にあなたへ放つ。"
          },
          "lx_blink": {
            "0": "天の歩み",
            "1": "予告の後、あなたの近くに再出現して扇状に攻撃する。"
          },
          "lx_beam": {
            "0": "偽りの光の光線",
            "1": "地面に線を示し、予告の後に金色の光線で薙ぎ払う。"
          },
          "lx_summon": {
            "0": "光の天使を召喚",
            "1": "金色の球を撃つ偽りのセラフィムを呼び出す。"
          },
          "lx_hellfire": {
            "0": "地獄の炎",
            "1": "地面に範囲を示して爆発させ、数秒間、残り火を残す。"
          },
          "lx_spiral": {
            "0": "闇の螺旋",
            "1": "暗い球がルシファーの周囲を螺旋状に回る。"
          },
          "lx_dash": {
            "0": "堕ちた者の突進",
            "1": "赤い予告の後、一直線に突進する。"
          },
          "lx_fan2": {
            "0": "闇の扇",
            "1": "密度の高い暗い球を広い円錐状に放つ。"
          },
          "lx_beam2": {
            "0": "地獄の光線",
            "1": "予告の後、二本の光線が交差しながら闘技場を薙ぎ払う。"
          },
          "lx_summon2": {
            "0": "悪魔の亡霊を召喚",
            "1": "高速で霊体になる深淵の亡霊を呼び出す。"
          }
        }
      },
      "achievements": {
        "entries": {
          "k25": {
            "name": "最初の一歩",
            "desc": "1回のプレイで悪魔を25体倒す"
          },
          "k100": {
            "name": "百人隊長",
            "desc": "1回のプレイで悪魔を100体倒す"
          },
          "k300": {
            "name": "ギデオン",
            "desc": "1回のプレイで悪魔を300体倒す"
          },
          "k500": {
            "name": "ヨシュア",
            "desc": "1回のプレイで悪魔を500体倒す"
          },
          "k1000": {
            "name": "主の軍勢",
            "desc": "1回のプレイで悪魔を1000体倒す"
          },
          "k2000": {
            "name": "天使の軍団",
            "desc": "1回のプレイで悪魔を2000体倒す"
          },
          "t1": {
            "name": "忍耐する者",
            "desc": "1:00まで生き残る"
          },
          "t3": {
            "name": "揺るがぬ者",
            "desc": "3:00まで生き残る"
          },
          "t5": {
            "name": "耐え抜く者",
            "desc": "5:00まで生き残る"
          },
          "t8": {
            "name": "最後の刻",
            "desc": "最後の刻（8:00）に到達する"
          },
          "t10": {
            "name": "夜明け！",
            "desc": "夜明け（10:00）まで耐え抜く"
          },
          "vig15": {
            "name": "夜の番人",
            "desc": "永遠の見張りで15:00生き残る"
          },
          "vig20": {
            "name": "絶えぬ見張り人",
            "desc": "永遠の見張りで20:00生き残る"
          },
          "lucifer": {
            "name": "敵対者の堕落",
            "desc": "永遠の見張りでルシファーの二つの形態を倒す"
          },
          "b1": {
            "name": "ゴリアテが倒れた！",
            "desc": "最初のボス、レギオンを倒す"
          },
          "b2": {
            "name": "蝿を追い払え",
            "desc": "ベルゼブルを倒す"
          },
          "b3": {
            "name": "深淵の天使",
            "desc": "アバドンを倒す"
          },
          "b4": {
            "name": "レビヤタンを制す",
            "desc": "レビヤタンを倒す"
          },
          "b5": {
            "name": "竜を倒す",
            "desc": "竜を倒す"
          },
          "l10": {
            "name": "育つ信仰",
            "desc": "1回のプレイでレベル10に到達する"
          },
          "l20": {
            "name": "揺るがぬ信仰",
            "desc": "1回のプレイでレベル20に到達する"
          },
          "l30": {
            "name": "山を動かす信仰",
            "desc": "1回のプレイでレベル30に到達する"
          },
          "w4": {
            "name": "信仰の武器庫",
            "desc": "武器を同時に4つ所持する"
          },
          "p4": {
            "name": "神の武具",
            "desc": "賜物を同時に4つ所持する"
          },
          "a3": {
            "name": "スキルの達人",
            "desc": "夜明けで2つ、永遠の見張りで3つのアクティブスキル枠をすべて埋める"
          },
          "wmax": {
            "name": "武器の達人",
            "desc": "武器を最大レベルにする"
          },
          "ark": {
            "name": "契約の箱",
            "desc": "初めて契約の箱を開く"
          },
          "tree": {
            "name": "狭い道",
            "desc": "進化ルートの熟練度を完了する"
          },
          "evo1": {
            "name": "姿を変えられた者",
            "desc": "究極進化を発動する"
          },
          "h1": {
            "name": "新しい仲間",
            "desc": "英雄を1人解放する"
          },
          "h3": {
            "name": "信仰の仲間",
            "desc": "英雄を3人解放する"
          },
          "h5": {
            "name": "すべての英雄",
            "desc": "追加英雄を{n}人解放する"
          },
          "whero3": {
            "name": "多くの者の勝利",
            "desc": "3人の異なる英雄で勝利する"
          },
          "mast": {
            "name": "完全な熟練",
            "desc": "6人の異なる英雄で10:00まで生き残る"
          },
          "ww2": {
            "name": "荒野の巡礼者",
            "desc": "シュルの荒野で3:00に到達する"
          },
          "ww3": {
            "name": "谷の光",
            "desc": "影の谷で勝利する"
          },
          "d1": {
            "name": "挑戦を受けて立つ",
            "desc": "デイリーチャレンジを1回完了する"
          },
          "d3": {
            "name": "変わらぬ歩み",
            "desc": "デイリーチャレンジを3日連続で完了する"
          },
          "d7": {
            "name": "信仰の一週間",
            "desc": "デイリーチャレンジを7日連続で完了する"
          },
          "c1": {
            "name": "初めてのささげ物",
            "desc": "王国のルーンを初めて1つ選ぶ"
          },
          "c10": {
            "name": "誓いを果たす",
            "desc": "王国のルーンの分岐を1つ完成させる"
          },
          "c100": {
            "name": "忠実な十分の一",
            "desc": "旅を通してコインを累計10,000枚集める"
          },
          "c1000": {
            "name": "天に宝を積む",
            "desc": "コインを1,000枚貯める"
          },
          "cmax": {
            "name": "ささげ物を完成させる",
            "desc": "王国のルーンの3つの分岐をすべて完成させる"
          },
          "rev": {
            "name": "再び与えられた機会",
            "desc": "1回のプレイで一度復活する"
          },
          "prova": {
            "name": "試練を経た者",
            "desc": "試練の印を最大レベルにして5:00に到達する"
          },
          "fast": {
            "name": "断食と祈り",
            "desc": "初期武器だけを使って5:00に到達する"
          },
          "nodmg": {
            "name": "傷ひとつ負わぬ者",
            "desc": "一度もダメージを受けずに2:00に到達する"
          },
          "mend": {
            "name": "謙遜",
            "desc": "ベテスダの物乞いで3:00に到達する"
          },
          "r25": {
            "name": "献身",
            "desc": "25回プレイする"
          },
          "r100": {
            "name": "信仰の古参者",
            "desc": "100回プレイする"
          }
        },
        "sections": {
          "k25": "戦闘",
          "t1": "生存時間",
          "vig15": "永遠の見張り",
          "b1": "ボス",
          "l10": "信仰レベル",
          "w4": "ビルド",
          "h1": "英雄",
          "ww2": "ワールド",
          "d1": "デイリーチャレンジ",
          "c1": "宝物",
          "rev": "挑戦",
          "r25": "旅路"
        }
      },
      "verses": {
        "home": {
          "0": {
            "text": "主にあって、その大いなる力に支えられ、強くありなさい。",
            "ref": "エフェソの信徒への手紙 6:10"
          },
          "1": {
            "text": "神が備えてくださる武具をすべて身に着けなさい。",
            "ref": "エフェソの信徒への手紙 6:11"
          },
          "2": {
            "text": "私たちの戦いは血肉に対するものではない。",
            "ref": "エフェソの信徒への手紙 6:12"
          },
          "3": {
            "text": "神の武具を余すところなく身に着けなさい。",
            "ref": "エフェソの信徒への手紙 6:13"
          },
          "4": {
            "text": "信仰の盾は、悪しき者の燃える矢を消し去る。",
            "ref": "エフェソの信徒への手紙 6:16"
          },
          "5": {
            "text": "救いの兜をかぶり、御霊の剣を受け取りなさい。",
            "ref": "エフェソの信徒への手紙 6:17"
          },
          "6": {
            "text": "私たちの戦いの武器は、この世のものではない。",
            "ref": "コリントの信徒への手紙第二 10:4"
          },
          "7": {
            "text": "あなたがたの内におられる方は、世にいる者よりも偉大である。",
            "ref": "ヨハネの手紙第一 4:4"
          },
          "8": {
            "text": "悪魔に立ち向かいなさい。そうすれば、悪魔は退く。",
            "ref": "ヤコブの手紙 4:7"
          },
          "9": {
            "text": "私たちは、愛してくださった方によって勝ち得て余りある。",
            "ref": "ローマの信徒への手紙 8:37"
          },
          "10": {
            "text": "私を強くしてくださる方によって、私は何事もできる。",
            "ref": "フィリピの信徒への手紙 4:13"
          },
          "11": {
            "text": "強く、雄々しくあれ。主はあなたと共におられる。",
            "ref": "ヨシュア記 1:9"
          },
          "12": {
            "text": "主は私の光、私の救い。私は誰を恐れよう。",
            "ref": "詩篇 27:1"
          },
          "13": {
            "text": "主は私の岩、砦、救い主。",
            "ref": "詩篇 18:2"
          },
          "14": {
            "text": "いと高き方の隠れ場に住む人。",
            "ref": "詩篇 91:1"
          },
          "15": {
            "text": "主は私の神、私の避け所、私の砦。",
            "ref": "詩篇 91:2"
          },
          "16": {
            "text": "あなたが共におられるから、私は災いを恐れない。",
            "ref": "詩篇 23:4"
          },
          "17": {
            "text": "恐れるな。私はあなたと共にいる。",
            "ref": "イザヤ書 41:10"
          },
          "18": {
            "text": "主を待ち望む者は、新しい力を得る。",
            "ref": "イザヤ書 40:31"
          },
          "19": {
            "text": "神が与えてくださったのは、力と愛と慎みの霊である。",
            "ref": "テモテへの手紙第二 1:7"
          },
          "20": {
            "text": "目を覚ましていなさい。信仰に堅く立ちなさい。",
            "ref": "コリントの信徒への手紙第一 16:13"
          },
          "21": {
            "text": "身を慎み、目を覚まして、信仰に堅く立ちなさい。",
            "ref": "ペトロの手紙第一 5:8–9"
          },
          "22": {
            "text": "悪に負けてはならない。善をもって悪に勝ちなさい。",
            "ref": "ローマの信徒への手紙 12:21"
          },
          "23": {
            "text": "平和の神はサタンをあなたがたの足の下で砕かれる。",
            "ref": "ローマの信徒への手紙 16:20"
          },
          "24": {
            "text": "神は敵のあらゆる力にまさる権威を与えてくださる。",
            "ref": "ルカによる福音書 10:19"
          },
          "25": {
            "text": "私の名によって悪霊を追い出す。",
            "ref": "マルコによる福音書 16:17"
          },
          "26": {
            "text": "信じる者には、すべてが可能である。",
            "ref": "マルコによる福音書 9:23"
          },
          "27": {
            "text": "からし種ほどの信仰があるなら。",
            "ref": "マタイによる福音書 17:20"
          },
          "28": {
            "text": "信仰は、望んでいる事柄の確かな土台である。",
            "ref": "ヘブライ人への手紙 11:1"
          },
          "29": {
            "text": "信仰がなければ、神に喜ばれることはできない。",
            "ref": "ヘブライ人への手紙 11:6"
          },
          "30": {
            "text": "いつまでも残るものは、信仰と希望と愛である。",
            "ref": "コリントの信徒への手紙第一 13:13"
          },
          "31": {
            "text": "主は私の手に戦いを教えられる。",
            "ref": "詩篇 144:1"
          },
          "32": {
            "text": "勝利は主から来る。",
            "ref": "箴言 21:31"
          },
          "33": {
            "text": "あなたがたの神、主があなたがたのために戦われる。",
            "ref": "申命記 20:4"
          },
          "34": {
            "text": "戦いはあなたがたのものではなく、神のものである。",
            "ref": "歴代誌第二 20:15"
          },
          "35": {
            "text": "主があなたがたのために戦われる。",
            "ref": "出エジプト記 14:14"
          },
          "36": {
            "text": "神は私たちの避け所、力、苦難の時の助け。",
            "ref": "詩篇 46:1"
          },
          "37": {
            "text": "主の御使いは、主を畏れる者の周りに陣を敷く。",
            "ref": "詩篇 34:7"
          },
          "38": {
            "text": "主はすべての災いからあなたを守られる。",
            "ref": "詩篇 121:7"
          },
          "39": {
            "text": "あなたに向けて造られる武器は、何一つ役に立たない。",
            "ref": "イザヤ書 54:17"
          },
          "40": {
            "text": "主は恵み深く、苦難の日の砦である。",
            "ref": "ナホム書 1:7"
          },
          "41": {
            "text": "神は私の岩。私はこの方に信頼する。",
            "ref": "サムエル記第二 22:3"
          },
          "42": {
            "text": "主は私の力、私の盾。",
            "ref": "詩篇 28:7"
          },
          "43": {
            "text": "主が私と共におられる。私は恐れない。",
            "ref": "詩篇 118:6"
          },
          "44": {
            "text": "苦難は忍耐を生み、忍耐は練達を生む。",
            "ref": "ローマの信徒への手紙 5:3–4"
          },
          "45": {
            "text": "試練に耐える人は幸いである。",
            "ref": "ヤコブの手紙 1:12"
          },
          "46": {
            "text": "絶えず祈りなさい。",
            "ref": "テサロニケの信徒への手紙第一 5:17"
          },
          "47": {
            "text": "誘惑に陥らないよう、目を覚まして祈りなさい。",
            "ref": "マタイによる福音書 26:41"
          },
          "48": {
            "text": "私は立派に戦い、走るべき道を走り、信仰を守り抜いた。",
            "ref": "テモテへの手紙第二 4:7"
          },
          "49": {
            "text": "小羊の血と、自分たちの証しによって彼らに勝った。",
            "ref": "ヨハネの黙示録 12:11"
          }
        },
        "end": {
          "interrupted": {
            "text": "静まりなさい。私こそ神であると知りなさい。",
            "ref": "詩篇 46:10"
          },
          "lose": {
            "0": {
              "text": "私を強くしてくださるキリストによって、私は何事もできる。",
              "ref": "フィリピの信徒への手紙 4:13"
            },
            "1": {
              "text": "主は私の光、私の救い。誰を恐れよう。",
              "ref": "詩篇 27:1"
            },
            "2": {
              "text": "強く、雄々しくあれ。",
              "ref": "ヨシュア記 1:9"
            }
          },
          "win": {
            "0": {
              "text": "私は立派に戦い、走るべき道を走り、信仰を守り抜いた。",
              "ref": "テモテへの手紙第二 4:7"
            },
            "1": {
              "text": "神が私たちの味方なら、誰が私たちに敵対できるだろう。",
              "ref": "ローマの信徒への手紙 8:31"
            },
            "2": {
              "text": "涙は夜の間とどまっても、喜びは朝と共に来る。",
              "ref": "詩篇 30:5"
            }
          }
        }
      },
      "library": {
        "categories": {
          "sling": "攻撃",
          "sword": "攻撃",
          "aura": "制御",
          "shield": "防御",
          "dove": "攻撃",
          "trumpet": "制御",
          "fire": "範囲",
          "jawbone": "攻撃",
          "scepter": "範囲",
          "angels": "防御",
          "helmet": "防御",
          "belt": "攻撃",
          "breast": "防御",
          "boots": "機動力",
          "grace": "収集",
          "hope": "防御",
          "wisdom": "成長",
          "fasting": "攻撃",
          "watch": "射程",
          "eagle": "射程",
          "judgment": "緊急",
          "refuge": "防御",
          "shepherd": "回復",
          "staff": "制御",
          "axe": "攻撃",
          "jars": "範囲",
          "net": "制御",
          "menorah": "防御",
          "firewall": "範囲",
          "dash": "機動力",
          "fervor": "攻撃",
          "armadura": "防御",
          "coracao": "防御",
          "incenso": "範囲",
          "uncao": "制御",
          "paes": "攻撃",
          "alegria": "成長",
          "provisao": "経済",
          "provacao": "挑戦",
          "manto": "防御",
          "coroa": "バランス",
          "covenant_bow": "攻撃",
          "raven": "攻撃",
          "sunstop": "防御",
          "handsbattle": "攻撃",
          "whip": "攻撃",
          "hellfire": "制御",
          "isaiah_scroll": "攻撃"
        },
        "tips": {
          "sling": "遠距離から少数の敵を攻撃するのに向く。レベル6で範囲衝撃、貫通、追尾照準のいずれかを選び、その後に熟練度を解放しよう。",
          "sword": "最も近い敵を自動で狙い、一直線に飛ぶ。貫通を強化すると、並んだ敵をまとめて攻撃できる。",
          "aura": "周囲に継続ダメージを与え、悪魔を減速させる。平和の履物と相性がよい。",
          "shield": "弾を防ぎ、触れた敵を傷つける。コウモリや球を撃つボスに強い。",
          "angels": "天使が周囲を回り、近づく敵を傷つける。最大レベルで天の軍勢、炎の剣、翼の守りから進化を選べる。",
          "dove": "鳩が自動で敵を追い続ける。逃げながらダメージを与えたい時に便利。",
          "raven": "往路と復路の両方で敵を傷つける。近くの最強の悪魔を狙い、獲物をくわえて戻ると回復のパンを運ぶ。",
          "trumpet": "群れを押し戻し、周囲にダメージを与える。包囲された時の切り札。",
          "fire": "予告の後、範囲内に炎が降る。ブルートなど遅い敵に効果的。",
          "jawbone": "敵を押し戻す重い一撃。サムソンで悪魔を遠ざけるのに最適。",
          "scepter": "画面内の敵へ無作為に稲妻を落とす。広がった群れに強い。",
          "helmet": "最大生命力を増やし、すぐに回復する。生命力が少ない時に有効。",
          "belt": "すべての武器の攻撃力を上げる。武器が多いほど効果が大きい。",
          "breast": "攻撃を完全に防ぐ確率を得る。最大45%まで蓄積する。",
          "boots": "移動速度が上がり、回避しやすくなる。ボス戦では特に重要。",
          "grace": "遠くの信仰も集められ、レベルアップが速くなる。",
          "hope": "生命力を少しずつ回復し、レベルごとに効果が上がる。",
          "wisdom": "結晶から得る信仰が増え、進化全体を加速する。",
          "fasting": "すべての武器の再使用が速くなる。",
          "watch": "攻撃範囲が広がり、照準武器が遠くの敵にも届く。",
          "eagle": "攻撃範囲と移動速度を同時に高める。",
          "judgment": "緊急時の脱出手段。周囲の敵を押し戻して傷つける。",
          "refuge": "短時間の無敵。ボスが攻撃をためている時に使おう。",
          "shepherd": "生命力の一部を回復する。必要な時まで温存しよう。",
          "imp": "大量に押し寄せる。包囲されないように動き続けよう。",
          "shade": "波打って進むため狙いにくい。範囲武器が有効。",
          "bat": "速いが脆い。群れで来るので信仰の盾がよく効く。",
          "brute": "遠くから赤い弾を投げる。横へ避ける、信仰の盾で防ぐ、または接近して倒そう。",
          "bomber": "遠くから倒そう。爆発はあなたと他の悪魔の両方にダメージを与える。",
          "elite": "ノックバックに強く、大量の信仰とコインを落とす。危険を冒す価値がある。",
          "wraith": "押し戻せず、体をすり抜ける。瞬く予兆を見たら青い円から離れよう。",
          "stalker": "身をかがめて赤い線が見えたら横へ避ける。突進後は止まるので反撃の好機。",
          "fangbat": "赤い線が急降下を示す。線から外れ、後退したところを攻撃しよう。",
          "hexer": "離れた場所から扇状に射撃する。素早く近づくか長射程武器を使おう。",
          "dash": "群れを突っ切る時やボスの突進から逃げる時に使う。突進中は無敵。",
          "fervor": "すべての武器と弾の速度が上がる。断食と重ねるとクールダウン短縮は最大60%。",
          "staff": "群れを狙おう。水の壁は悪魔を左右へ押し流し、通り道の敵弾を消す。コウモリや射撃ボスに有効。",
          "axe": "往復で二度攻撃する。敵を拘束したり押し戻したりする武器と組み合わせよう。",
          "jars": "地面の光の中にいる敵へ継続ダメージを与える。動きの遅い敵やペテロの網に捕らわれた敵に有効。",
          "net": "最大の群れをその場に拘束する。ボスとエリートは抵抗し、減速するだけ。",
          "firewall": "炎の輪が周囲に広がり、戻ってくる。往復で命中し、中心より外縁の方がダメージが高い。敵弾も破壊する。",
          "menorah": "常に周囲を守る。光の球が多いほど悪魔は近づきにくい。",
          "armadura": "強い攻撃のダメージを一部軽減する。最低ダメージは1なので、2以上のダメージを与えるボスや敵に特に有効。",
          "coracao": "最大生命力を割合で増やす。取得しても現在の生命力は回復しない。",
          "incenso": "範囲を拡張できる武器や効果の攻撃範囲を広げる。",
          "uncao": "ダメージ領域、網、その他の一時的な武器効果の持続時間を延ばす。",
          "paes": "対応する武器に弾、稲妻、炎、召喚を追加する。近接攻撃は複製しない。",
          "alegria": "カードのレア度と特別なアイテム・結晶の出現率を少し高める。",
          "provisao": "プレイ終了時にコインへ換算される量を増やす。ルーンやワールドのボーナスと加算される。",
          "provacao": "悪魔の数と生命力、移動速度が増す。圧力は高まるが、集められる信仰も増える。",
          "manto": "致命傷を一度だけ防ぐ。最大生命力の35%で復活し、短時間無敵になる。",
          "coroa": "攻撃系の4つのボーナスを組み合わせる。最大レベルでは試練が強まり、悪魔の生命力と出現速度が上がる。",
          "plague_rat": "近づくと後退する。瓶を避け、毒の水たまりからすぐに離れよう。",
          "sunstop": "効果中は金色になって動けないが、武器は攻撃を続ける。ボスの強攻撃に合わせて使おう。群れの中では、時間が戻った後に囲まれるので注意。",
          "handsbattle": "数秒間、すべての武器の攻撃頻度を2倍にする。ボス戦の開始時や敵が画面を埋めた時に使おう。",
          "whip": "長い直線の鞭を放ち、続けて反対側へ振る。群れを横切る位置取りが重要。同じ悪魔に3回当てると吹き飛ばし、気絶させ、受けるダメージを2倍にする。",
          "hellfire": "ルシファーの初期武器。鎖が近くの悪魔を探し、引き寄せて燃やす。長く拘束する、捕らえた敵を爆発させる、敵から敵へ飛び移る進化を選ぼう。",
          "angel_light": "距離を取り、金色の球を扇状に撃つ。長射程武器で倒すか、前進して接近しよう。ルシファーの第一形態でのみ現れる。",
          "abyss_spectre": "接近すると高速で霊体になる。数を増やさないよう範囲攻撃を使い、地獄の炎の印を避けよう。",
          "isaiah_scroll": "最も近い悪魔に巻物を投げ、道に御言葉の葉を残す。レベル6で進化ツリーを選ぶ。理解（貫通して強くなる）、風に舞う葉（ダメージを与える軌跡）、ガザへの道（巻物が増える）。その後、熟練を解放する。"
        }
      },
      "profile": {
        "enemies": {
          "imp": "小悪魔",
          "bat": "悪魔のコウモリ",
          "shade": "影",
          "brute": "ブルート",
          "bomber": "爆発する悪魔",
          "wraith": "亡霊",
          "stalker": "闇の追跡者",
          "fangbat": "牙のコウモリ",
          "hexer": "闇の魔術師",
          "elite": "強力な悪魔",
          "scorp": "シュルのサソリ",
          "umbra": "這い寄る影",
          "plague_rat": "疫病ネズミ",
          "gelido": "氷の精霊"
        },
        "bosses": {
          "legiao": "レギオン",
          "belzebu": "ベルゼブル",
          "abadom": "アバドン",
          "leviata": "レビヤタン",
          "dragao": "竜"
        }
      },
      "worlds": {
        "0": {
          "n": "エラの谷",
          "d": "すべてが始まる戦場。"
        },
        "1": {
          "n": "シュルの荒野",
          "d": "敵の移動速度+12%、出現頻度+10%。コイン+25%。"
        },
        "2": {
          "n": "影の谷",
          "d": "敵の生命力+30%、出現頻度+20%。コイン+75%。"
        },
        "3": {
          "n": "星の下のベツレヘム",
          "d": "寒い夜がベツレヘムへの道を照らす。星を追い、雪に覆われた丘を越え、闇の力に立ち向かおう。"
        }
      },
      "events": {
        "christmas2026": {
          "name": "ベツレヘムの星",
          "subtitle": "希望への旅",
          "worldName": "星の下のベツレヘム",
          "quests": {
            "q1": {
              "name": "ベツレヘムへの道",
              "desc": "「星の下のベツレヘム」ワールドで1回プレイを完了する。"
            },
            "q2": {
              "name": "羊飼いたちの夜番",
              "desc": "複数回のプレイで、ベツレヘムのワールドにいるボスを合計3体倒す。"
            },
            "q3": {
              "name": "星が導く道",
              "desc": "ベツレヘムのワールドで夜明けモードに勝利する。"
            }
          },
          "boss": {
            "name": "ヘロデ",
            "sub": "王位を奪った王 — マタイによる福音書 2:16",
            "ref": "マタイによる福音書 2:3"
          }
        }
      },
      "gameplay": {
        "endTips": {
          "0": "地面のオレンジ色の円を避けよう。少し後に爆発する。",
          "1": "無視したカードが再び現れるまでには時間がかかる。ビルドを考えて選ぼう。",
          "2": "いのちのパンは回復し、天からの火は敵を一掃し、神の盾は6秒間守ってくれる。",
          "3": "囲まれてからではなく、囲まれる前にアクティブスキルを使おう。",
          "4": "ボスを倒すと契約の箱が残り、よりレアなカードを選べる。",
          "5": "立ち止まると悪魔に囲まれる。常に動き続けよう。",
          "6": "生命力が少ない時は、救いの兜や正義の胸当てなど防御の賜物が役立つ。",
          "7": "王国の宝にコインを使おう。強化はすべてのプレイに適用される。",
          "8": "地面の赤い線はボスの稲妻を示す。線から離れよう！",
          "9": "平和の履物があれば、ボスから逃げやすくなる。"
        }
      },
      "versionNotes": {
        "title": "アップデート情報",
        "lead": "Fé Survivorの今回のアップデートに追加された機能、改善、修正をご確認ください。",
        "sections": {
          "0": {
            "tag": "新要素・v0.72・多言語対応と改善",
            "items": {
              "0": "ゲームのインターフェースとコンテンツが15言語に対応しました：ポルトガル語、英語、スペイン語（ラテンアメリカ）、フランス語、ドイツ語、インドネシア語、イタリア語、日本語、韓国語、オランダ語、ルーマニア語、ロシア語、ウクライナ語、簡体字中国語、繁体字中国語（台湾）。",
              "1": "ゲームプレイと敵のAIを改善し、問題を修正しました。",
              "2": "設定に、itch.ioのブラウザ版へのリンクを含むバナーを追加しました。"
            }
          },
          "1": {
            "tag": "新要素・v0.71・ルシファーと永遠の見張り",
            "items": {
              "0": "永遠の見張りに最終ボス、ルシファーが登場。生存時間30:00で登場演出と共に戦闘が始まる。二つの形態を両方倒すと勝利となる。",
              "1": "第一形態「光の天使」は、ダメージ前に予告される光の攻撃と「光の天使を召喚」（偽りのセラフィム）を使う。戦場全体が天の王国へと変わる。",
              "2": "第二形態「堕天使」は生命力が50%になると変身する。地獄の炎（地面に範囲を表示）、悪魔の亡霊の召喚（深淵の亡霊）、闇と残り火に覆われた戦場を使う。",
              "3": "勝利すると光り輝く人影が近づき、英雄は天へ昇る。画面をタップすると演出を早送りできる。",
              "4": "解放可能な新英雄：ルシファー（永遠の見張りで倒す）。英雄の力「堕落と贖い」：生命力50%未満で堕天使となり（攻撃力+30%、クールダウン15%短縮、自然回復なし）、姿が即座に変わる。70%を超えると生命力を回復する光の天使に戻る。",
              "5": "ルシファーの新しい初期武器「地獄の炎」。燃える鉄の鎖で悪魔を捕らえ、引き寄せて焼く。進化ルートは「燃える枷」「爆ぜる鎖」「終わりなき鎖」の3つ。究極進化「深淵の牢獄」には長く続く油注ぎが必要。",
              "6": "新実績「敵対者の堕落」（コイン150枚）と、ショップにルシファーのボス用プロフィールアイコンを追加。",
              "7": "図鑑に二つの形態と全攻撃を記したルシファーのボス情報、英雄の物語、新しい敵を追加（「悪魔」タブは「敵」に名称変更）。",
              "8": "永遠の見張りを調整：最終決戦前の75秒間は通常ボスが出現せず、戦闘中も通常の敵、リング、エリートは出現しない。死亡または途中終了では解放されない。",
              "9": "修正：プレイ中にルシファーの形態が変わるとスプライトも切り替わるように修正。プロフィールの実績数を51に更新。"
            }
          },
          "2": {
            "tag": "新要素・v0.70・クリスマスイベント",
            "items": {
              "0": "イベント「ベツレヘムの星 — 希望への旅」を2026年12月10日から2027年1月7日まで開催。",
              "1": "雪の丘、石造りの村、飼い葉桶を備えた期間限定ワールド「星の下のベツレヘム」を追加。",
              "2": "イベントミッション3つを追加。報酬は合計ゴールド500枚。",
              "3": "12人の英雄それぞれにクリスマススキンを追加（各200コイン）。購入したスキンは永久に所持できる。",
              "4": "イベント期間中、メニューに専用背景、雪、クリスマス音楽を追加。プレイ中には表示されない。"
            }
          },
          "3": {
            "tag": "英雄とカスタマイズ",
            "items": {
              "0": "英雄選択HUDとプレイ中のインターフェース表示を全面的に刷新。",
              "1": "英雄選択画面に表示される能力値へアイコンを追加。",
              "2": "プレイ中の英雄ステータスパネルに表示される能力値へアイコンを追加。",
              "3": "戦闘中の生命力を確認しやすくするため、英雄の足元に新しい生命力バーを追加。",
              "4": "図鑑 > 英雄に「物語」と「外観」のボタンを追加。それぞれ人物の背景とスキンを確認できる。"
            }
          },
          "4": {
            "tag": "武器とスキル",
            "items": {
              "0": "エリシャの斧を全面的に再設計。動作を改善し、カード用の新アイコンを追加。",
              "1": "守護の天使の見た目を改善し、キャラクターの周囲を回る天使のデザインを刷新。",
              "2": "ダビデの回復スキルにアニメーションと視覚効果を追加し、発動が分かりやすくなった。"
            }
          },
          "5": {
            "tag": "ゲームプレイと戦闘",
            "items": {
              "0": "マップ上の特別なアイテム（契約の箱、パン、火、マナ、天からの氷、盾）に矢印の目印を追加。カメラの外に出ても見つけやすくなった。",
              "1": "ボス戦中のアリーナ境界の表示を改善。",
              "2": "ボスの生命力バーにHPの数値を表示するように変更。",
              "3": "ボスの撃破をより印象的にするため、スプライトとパーティクルによる死亡エフェクトを追加。",
              "4": "ブルートのスキルの視覚効果とアニメーションを改善。"
            }
          },
          "6": {
            "tag": "調整とバランス",
            "items": {
              "0": "コインの挙動を改善。敵が落としたコインは一定時間マップに残り、時間内に拾われなければ消える。",
              "1": "強力な悪魔の撃破時の挙動を調整。特別なアイテムを報酬として落とさなくなった。"
            }
          },
          "7": {
            "tag": "オーディオ",
            "items": {
              "0": "メニュー用の新曲を2曲追加。",
              "1": "プレイ用の新曲を2曲追加。",
              "2": "ボス戦用の新曲を3曲追加し、戦闘中の音楽の種類を増やした。"
            }
          },
          "8": {
            "tag": "不具合修正",
            "items": {
              "0": "ランキング画面からGoogle Play Gamesを正しく開けない問題を修正。"
            }
          },
          "9": {
            "tag": "パフォーマンスと最適化",
            "items": {
              "0": "ゲーム全体の性能と品質を幅広く改善し、より滑らかなプレイを実現。",
              "1": "プレイデータの内部記録を完全に削除し、メモリ消費を減らして性能を改善。"
            }
          }
        }
      }
    }
  }
});
