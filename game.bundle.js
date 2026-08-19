var Game = (function (exports) {
  'use strict';

  function _OverloadYield(e, d) {
    this.v = e, this.k = d;
  }
  function _arrayLikeToArray(r, a) {
    (null == a || a > r.length) && (a = r.length);
    for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
    return n;
  }
  function _arrayWithHoles(r) {
    if (Array.isArray(r)) return r;
  }
  function _awaitAsyncGenerator(e) {
    return new _OverloadYield(e, 0);
  }
  function _createForOfIteratorHelper(r, e) {
    var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
    if (!t) {
      if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) {
        t && (r = t);
        var n = 0,
          F = function () {};
        return {
          s: F,
          n: function () {
            return n >= r.length ? {
              done: !0
            } : {
              done: !1,
              value: r[n++]
            };
          },
          e: function (r) {
            throw r;
          },
          f: F
        };
      }
      throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
    }
    var o,
      a = !0,
      u = !1;
    return {
      s: function () {
        t = t.call(r);
      },
      n: function () {
        var r = t.next();
        return a = r.done, r;
      },
      e: function (r) {
        u = !0, o = r;
      },
      f: function () {
        try {
          a || null == t.return || t.return();
        } finally {
          if (u) throw o;
        }
      }
    };
  }
  function _defineProperty(e, r, t) {
    return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
      value: t,
      enumerable: !0,
      configurable: !0,
      writable: !0
    }) : e[r] = t, e;
  }
  function _iterableToArrayLimit(r, l) {
    var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
    if (null != t) {
      var e,
        n,
        i,
        u,
        a = [],
        f = !0,
        o = !1;
      try {
        if (i = (t = t.call(r)).next, 0 === l) {
          if (Object(t) !== t) return;
          f = !1;
        } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0);
      } catch (r) {
        o = !0, n = r;
      } finally {
        try {
          if (!f && null != t.return && (u = t.return(), Object(u) !== u)) return;
        } finally {
          if (o) throw n;
        }
      }
      return a;
    }
  }
  function _nonIterableRest() {
    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  }
  function ownKeys(e, r) {
    var t = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
      var o = Object.getOwnPropertySymbols(e);
      r && (o = o.filter(function (r) {
        return Object.getOwnPropertyDescriptor(e, r).enumerable;
      })), t.push.apply(t, o);
    }
    return t;
  }
  function _objectSpread2(e) {
    for (var r = 1; r < arguments.length; r++) {
      var t = null != arguments[r] ? arguments[r] : {};
      r % 2 ? ownKeys(Object(t), !0).forEach(function (r) {
        _defineProperty(e, r, t[r]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) {
        Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
      });
    }
    return e;
  }
  function _regenerator() {
    /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */
    var e,
      t,
      r = "function" == typeof Symbol ? Symbol : {},
      n = r.iterator || "@@iterator",
      o = r.toStringTag || "@@toStringTag";
    function i(r, n, o, i) {
      var c = n && n.prototype instanceof Generator ? n : Generator,
        u = Object.create(c.prototype);
      return _regeneratorDefine(u, "_invoke", function (r, n, o) {
        var i,
          c,
          u,
          f = 0,
          p = o || [],
          y = !1,
          G = {
            p: 0,
            n: 0,
            v: e,
            a: d,
            f: d.bind(e, 4),
            d: function (t, r) {
              return i = t, c = 0, u = e, G.n = r, a;
            }
          };
        function d(r, n) {
          for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) {
            var o,
              i = p[t],
              d = G.p,
              l = i[2];
            r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0));
          }
          if (o || r > 1) return a;
          throw y = !0, n;
        }
        return function (o, p, l) {
          if (f > 1) throw TypeError("Generator is already running");
          for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) {
            i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u);
            try {
              if (f = 2, i) {
                if (c || (o = "next"), t = i[o]) {
                  if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object");
                  if (!t.done) return t;
                  u = t.value, c < 2 && (c = 0);
                } else 1 === c && (t = i.return) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1);
                i = e;
              } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break;
            } catch (t) {
              i = e, c = 1, u = t;
            } finally {
              f = 1;
            }
          }
          return {
            value: t,
            done: y
          };
        };
      }(r, o, i), !0), u;
    }
    var a = {};
    function Generator() {}
    function GeneratorFunction() {}
    function GeneratorFunctionPrototype() {}
    t = Object.getPrototypeOf;
    var c = [][n] ? t(t([][n]())) : (_regeneratorDefine(t = {}, n, function () {
        return this;
      }), t),
      u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c);
    function f(e) {
      return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e;
    }
    return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine(u), _regeneratorDefine(u, o, "Generator"), _regeneratorDefine(u, n, function () {
      return this;
    }), _regeneratorDefine(u, "toString", function () {
      return "[object Generator]";
    }), (_regenerator = function () {
      return {
        w: i,
        m: f
      };
    })();
  }
  function _regeneratorAsync(n, e, r, t, o) {
    var a = _regeneratorAsyncGen(n, e, r, t, o);
    return a.next().then(function (n) {
      return n.done ? n.value : a.next();
    });
  }
  function _regeneratorAsyncGen(r, e, t, o, n) {
    return new _regeneratorAsyncIterator(_regenerator().w(r, e, t, o), n || Promise);
  }
  function _regeneratorAsyncIterator(t, e) {
    function n(r, o, i, f) {
      try {
        var c = t[r](o),
          u = c.value;
        return u instanceof _OverloadYield ? e.resolve(u.v).then(function (t) {
          n("next", t, i, f);
        }, function (t) {
          n("throw", t, i, f);
        }) : e.resolve(u).then(function (t) {
          c.value = t, i(c);
        }, function (t) {
          return n("throw", t, i, f);
        });
      } catch (t) {
        f(t);
      }
    }
    var r;
    this.next || (_regeneratorDefine(_regeneratorAsyncIterator.prototype), _regeneratorDefine(_regeneratorAsyncIterator.prototype, "function" == typeof Symbol && Symbol.asyncIterator || "@asyncIterator", function () {
      return this;
    })), _regeneratorDefine(this, "_invoke", function (t, o, i) {
      function f() {
        return new e(function (e, r) {
          n(t, i, e, r);
        });
      }
      return r = r ? r.then(f, f) : f();
    }, !0);
  }
  function _regeneratorDefine(e, r, n, t) {
    var i = Object.defineProperty;
    try {
      i({}, "", {});
    } catch (e) {
      i = 0;
    }
    _regeneratorDefine = function (e, r, n, t) {
      function o(r, n) {
        _regeneratorDefine(e, r, function (e) {
          return this._invoke(r, n, e);
        });
      }
      r ? i ? i(e, r, {
        value: n,
        enumerable: !t,
        configurable: !t,
        writable: !t
      }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2));
    }, _regeneratorDefine(e, r, n, t);
  }
  function _slicedToArray(r, e) {
    return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest();
  }
  function _toPrimitive(t, r) {
    if ("object" != typeof t || !t) return t;
    var e = t[Symbol.toPrimitive];
    if (void 0 !== e) {
      var i = e.call(t, r || "default");
      if ("object" != typeof i) return i;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return ("string" === r ? String : Number)(t);
  }
  function _toPropertyKey(t) {
    var i = _toPrimitive(t, "string");
    return "symbol" == typeof i ? i : i + "";
  }
  function _unsupportedIterableToArray(r, a) {
    if (r) {
      if ("string" == typeof r) return _arrayLikeToArray(r, a);
      var t = {}.toString.call(r).slice(8, -1);
      return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0;
    }
  }

  // config.js
  var Config = {
    // config.js
    DEBUG: {
      // Master switch for the dev instrumentation (Win 30, from the audit
      // report's 3.6): ENABLED gates the FPS HUD + per-phase timers, and
      // PROFILE_PHASES gates the profiler marks themselves. Both default ON
      // — the measurement loop is the project's backbone; flip them off to
      // strip the overhead in a release build.
      ENABLED: true,
      PROFILE_PHASES: true,
      SHOW_ENEMY_HITBOXES: false,
      SHOW_ENEMY_AI_DEBUG: false,
      SHOW_ENEMY_MOVEMENT_DEBUG: false,
      SHOW_PLAYER_HITBOX: false,
      SHOW_FPS: true,
      // Per-phase frame-budget timers (player/enemies/particles/render/…).
      // Feeds the FPSDisplay phase breakdown; drives the perf pass baselines.
      SHOW_PHASE_TIMERS: true,
      SHOW_HEALTHBAR: true,
      SHOW_OBJECT_HITBOXES: false,
      SHOW_COLLISION: false,
      // movement collision circles (player + trees)
      SHOW_INTERACTION_RING: false,
      // debug-only proximity ring (old M1 cue)
      // FAST_BOOT — dev-only: skip the launch ceremony (splash overlay + keybind
      // toast) and go straight into the live game. Gate is dev-host-checked in
      // game.js (this._isDevHost, the same escape ban-local strips in prod), so
      // this flag can never fire on a shipped build regardless of its value.
      FAST_BOOT: true,
      // DEBUG override for the cultivation loop. OFF = the canon rule — a food
      // harvest is root-only (no seed); only a plant that has gone to seed
      // yields seeds. When ON: a root harvest also grants a bonus seed.
      FORCE_SEED_DROP: false
    },
    INTERACTION: {
      // RANGE: tiles — cursor hover must land on an interactable object within
      // this distance of the player for it to become active (click / X target).
      RANGE: 2.0,
      // Cursor reticle — a diamond of 4 L-brackets aligned with isometric
      // tiles. Soul-white essence: a thin bright line over a faint halo, never
      // a thick border. Only appears at arm's reach (in-range interactable,
      // or a plantable tile while a seed is equipped) — strictly diegetic.
      RETICLE_ARM: 14,
      RETICLE_COLOR: 0xfffaf0,
      // soul-white essence — interactable state
      // Hover inspect: the world label fades in only after this long of a
      // steady hover (diegetic "looking closely"); a click reveals it at once.
      HOVER_REVEAL_DELAY: 1000,
      // ms
      // A targeted click becomes an act (harvest / uproot) only if a second
      // click lands within this window — a single click just inspects. This is
      // what keeps a misclick from killing a young plant.
      DOUBLE_CLICK_MS: 300 // ms
    },
    // Dense-forest readability (M4 visual pass): trees between the camera and
    // the player are drawn in front of them (depth-sorted), so at 2.5x their
    // canopies hide the hero. The clearing is SCREEN-space, not tile-radius: a
    // tree whose canopy leans over the hero must fade even when its trunk is
    // far away (a tree whose base sits "below" you on screen casts its tall
    // canopy up across everything), while a distant tree can't cover anything
    // no matter how close its base is. Any canopy rect within SCREEN_CLEAR_FRAC
    // × the viewport's largest half-extent from the player's screen position
    // eases transparent, ramping back to full over FALLOFF_FRAC — so the whole
    // playable area reads (up AND down), and the opaque forest beyond still
    // frames the screen edges like a forest wall.
    CANOPY: {
      UNDER_ALPHA: 0.22,
      // how transparent an occluding canopy gets
      TRUNK_ALPHA: 0.4,
      // trunks dim too (solid-obstacle read) but stay more visible than the leaves
      LERP: 0.25,
      // alpha eases toward target at this fraction/frame
      SCREEN_CLEAR_FRAC: 0.5,
      // clearing radius = this × max(halfW, halfH) of the viewport
      FALLOFF_FRAC: 0.15,
      // alpha ramps back to 1 over this × clearing radius
      RENDER_RADIUS: 8 // tiles — floor; the live radius tracks the viewport so the forest frame draws
    },
    // The far half of the parallax pair (the near half was the foreground
    // canopy, removed pending a rework): faint soft-edged mist banks drifting
    // at PARALLAX × the camera's screen motion — slower than the ground, so
    // depth reads BEHIND the world while the foreground reads in front of it.
    // Banks recycle to the opposite edge; the blob texture is generated once
    // (soft radial gradient).
    ATMOSPHERE: {
      ENABLED: true,
      TINT: 0x8aa0b8,
      // cool pale haze
      PARALLAX: 0.45,
      // drift rate vs camera motion (ground = 1.0)
      PARALLAX_SPREAD: 0.35,
      // per-bank depth band around PARALLAX
      COUNT: 8,
      // pooled banks (fixed, never created/destroyed)
      SIZE_MIN: 1.6,
      // bank width as a fraction of the viewport's larger axis
      SIZE_MAX: 2.6,
      ALPHA_MIN: 0.05,
      // bank opacity band (faint — depth haze, not a texture)
      ALPHA_MAX: 0.12
    },
    // Wind — one signed scalar shared by every live layer: leaves blow, light
    // shafts lean. Signed so gusts have a direction; smooths toward its target
    // so changes feel like weather, not stepping.
    WIND: {
      ENABLED: true,
      STRENGTH: 1.6,
      // gust amplitude (peak signed value ~±1.6) — experimental storm
      SMOOTH: 1.0 // how fast wind reaches its target (roughly 1/sec)
    },
    // Falling leaves — the classic "alive forest" juice. A small pool of
    // screen-space leaf sprites drift down past the camera at several depths
    // (parallax band), pushed by the wind and swaying. Near leaves are larger,
    // darker and respond more to both wind and camera motion.
    LEAVES: {
      ENABLED: true,
      COUNT: 90,
      // pooled leaves (fixed, never created/destroyed) — experimental
      TINTS: [0x55663a, 0x4a5a2e, 0x3a3a1a, 0x2e2a12, 0x4a2e14],
      // leaf greens/browns
      SIZE_MIN: 14,
      // leaf px
      SIZE_MAX: 26,
      ALPHA_MIN: 0.6,
      ALPHA_MAX: 1.0,
      FALL_MIN: 50,
      // fall speed px/sec
      FALL_MAX: 120,
      SWAY_AMP: 200,
      // horizontal sway px/sec oscillation
      WIND_COUPLE: 200,
      // px/sec pushed per unit of wind
      PARALLAX_MIN: 0.4,
      // far leaves respond less to camera motion
      PARALLAX_MAX: 1.6 // near leaves more
    },
    // Light shafts — soft additive beams of light falling through the canopy.
    // Drift slower than the world (depth haze) and lean with the wind; the
    // day/night multiply overlay dims them at night for free.
    LIGHT: {
      ENABLED: true,
      COUNT: 9,
      // experimental fat god-rays
      TINT: 0xffe8c8,
      // warm sun
      ALPHA_MIN: 0.14,
      // clearly visible ADD glow
      ALPHA_MAX: 0.28,
      WIDTH_MIN: 90,
      // px — fat beams
      WIDTH_MAX: 170,
      HEIGHT_MIN: 0.8,
      // shaft height as a fraction of viewport height
      HEIGHT_MAX: 1.5,
      PARALLAX_MIN: 0.3,
      // slow — behind the leaves, in front of the haze
      PARALLAX_MAX: 0.55,
      LEAN: 0.25 // radians leaned per unit of wind — strong direction
    },
    // Player-triggered undergrowth — fast movement kicks leaves up around the
    // screen edges, as if the player is disturbing the forest floor.
    UNDERGROWTH: {
      ENABLED: true,
      SPEED_THRESHOLD: 2.0,
      // px/frame of camera motion before kicking up
      INTERVAL_MS: 50,
      // min gap between kickups while sprinting
      BURST: 5 // leaves per kickup
    },
    OBJECTS: {
      RING_COLOR: 0xf5f0e8,
      RING_ALPHA: 0.35,
      HITBOX_RADIUS: 0.5 // tiles — world-space object hitbox radius for swings
    },
    // Wild object spawn densities, per species id. Config always wins over the
    // species-table default (world._speciesDensity). Values are a per-tile
    // chance on chunk generation. Gatherables are LOW — wild gathering should
    // be a search, not a stroll, and a world that is not completely cluttered —
    // but not downright rare either. GRASS and ASHWOOD are deliberately HIGH:
    // a field is full of grass and a forest is full of trees, and that is fine.
    // Set a species to 0 to leave it out of the wild entirely (it still exists
    // for crafting/placement).
    SPAWN: {
      DENSITIES: {
        grass: 0.2,
        reed: 0.015,
        morrowleaf: 0.008,
        sungrain: 0.012,
        fieldstone: 0.008,
        ashwood: 0.15,
        flint: 0.006,
        lumenbloom: 0.004
      }
    },
    CROPS: {
      // Seconds of in-game time for an average plant to reach FOOD maturity
      // (day/night clock is 600s/day). Genetics stretch this by 0.8–1.6x.
      GROWTH_BASE_SECONDS: 10,
      // Sprout tile scale as a fraction of the mature species scale.
      SPROUT_SCALE: 0.4,
      // A plant goes to seed (seeds become takeable) at REPRODUCTIVE_MULT ×
      // food-maturity time — leave a mature root standing and it seeds.
      REPRODUCTIVE_MULT: 1.6,
      // After going to seed, seeds remain takeable for BOLT_WINDOW × food-time;
      // past that the plant is withered — seedless and dying. There is no way
      // to get a seed back from a withered plant: biology is not a machine.
      BOLT_WINDOW: 0.8,
      // Viable seeds from EXTRACTING a mature sungrain (the seed head is not
      // food — process it). This is a CHANCE, not a guarantee: the outcome
      // belongs to the plant that made the head. A healthy fresh head extracts
      // somewhere around this range; a sickly or aged head may come up empty
      // entirely (0 seeds). Kept small on purpose: one good plant left to seed
      // yields ~its own replacement plus a little, so a farm cannot multiply
      // itself exponentially. Breed by noticing, never read.
      SEED_COUNT: [4, 6],
      // Swings do not instant-harvest plants. Every plant has hit points like
      // any object — a careless fist or a stray swing chips 1 HP (visual only,
      // no numbers). It takes PLANT_HP hits to break one open; only the
      // killing blow drops the stage yield. Accidental misclicks can no longer
      // one-shot a sprout. Intent (X / double-click) still harvests at once.
      PLANT_HP: 3,
      // In-game seconds a withered (seedless) plant lingers before it decays.
      DECAY_GRACE: 1.0,
      // Wild equilibrium: every WILD_REGEN_INTERVAL_MS (real time) the world
      // tries to grow a new wild sungrain nearby while the population within
      // WILD_REGEN_RADIUS tiles is under WILD_SUNGRAIN_CAP, so harvested/died
      // plants reform at a similar rate to how they pass — a dynamic
      // equilibrium, not a static world. The cap is LOCAL (near-player) —
      // a global cap is exceeded by the first explored chunks and starves the
      // player's surroundings forever.
      WILD_REGEN_INTERVAL_MS: 6000,
      WILD_REGEN_RADIUS: 48,
      // tiles (~3 chunks) — the local population bubble
      WILD_SUNGRAIN_CAP: 8
    },
    TILE: {
      WIDTH: 64,
      HEIGHT: 32,
      DEPTH: 16
    },
    COLORS: {
      BACKGROUND: 0x090705
    },
    PLAYER: {
      WIDTH: 64,
      HEIGHT: 64,
      SPEED: 0.1,
      CHUNK_LOAD_DISTANCE: 2,
      HITBOX_WIDTH: 40,
      HITBOX_HEIGHT: 40,
      // Movement collision: the player's collision is a small circle at the
      // sprite ANCHOR (which is the CENTER — anchor is 0.5,0.5 — not the
      // feet, so the collision sits at the sprite's middle, not a 2-tile-tall
      // body). COLLISION_RADIUS 0.25 is the character's actual body width
      // (sprite half-width is 0.5), so the player stops close to a trunk
      // instead of a full tile away. SPAWN_SAFE_RADIUS keeps blocking wild
      // objects (trees) out of the birth area so the player can never spawn
      // inside a trunk.
      COLLISION_RADIUS: 0.25,
      SPAWN_SAFE_RADIUS: 2,
      ATTACK_COOLDOWN: 100,
      // ms
      ATTACK_RANGE: 3,
      // tiles
      ATTACK_DAMAGE: 3,
      MAX_HEALTH: 100000,
      WOUNDING: {
        MIN_SPEED: 0.02,
        // slowest movement speed when near death
        SOUL_LEAK_INTERVAL: 100 // ms between soul leak particle spawns
      },
      REPAIR: {
        HEAL_RATE: 8,
        // health per second while channeling
        SOUL_COST: 18,
        // soul consumed per health healed (active conversion is expensive)
        SPEED_MULT: 0.3,
        // movement speed while channeling
        MIN_SOUL: 5 // minimum soul to begin repairing
      }
    },
    CAMERA: {
      ZOOM: 1.5,
      OFFSET_Y: 0,
      FOLLOW_SMOOTHING: 0.08,
      // lerp factor per frame (lower = smoother/laggier)
      FOLLOW_LAG: 1.75,
      // steady-state trailing distance behind raw target (scales smoothing with speed)
      LOOK_AHEAD: {
        DISTANCE: 2.0 // how far ahead of the player to look (world units)
      },
      TELEPORT_TRANSITION_DURATION: 400,
      // ms for camera to move to new position
      TELEPORT_EASE_TYPE: "quadratic",
      // or "linear", "cubic", "exponential"
      SHAKE: {
        SHAKE_INTENSITY: 2.25,
        // global multiplier — scales all shakes
        DECAY_RATE: 0.85,
        // per-frame — lower = shorter position decay (~0.5s at 0.85)
        TRAUMA_DECAY: 0.92,
        // micro-noise lifetime — lower = shorter vibration tail (~0.9s at 0.92)
        MICRO_AMPLITUDE: 1.2,
        // max micro-noise offset per trauma unit
        MAX_OFFSET: 10,
        // hard clamp per axis (px)
        DAMAGE_INTENSITY: 2.0,
        // shake when player takes damage
        DAMAGE_EXTRA_TRAUMA: 0.15,
        // extra trauma added on player damage for reeling tail
        ROTATION_DECAY: 0.88,
        // rotation decay per frame
        ROTATION_MICRO: 0.008,
        // rotational micro-noise amplitude per trauma unit
        MAX_ROTATION: 0.022,
        // max rotation in radians (~1.3 degrees)
        DEATH_INTENSITY: 7,
        // shake when player dies
        ENABLED: true // accessibility toggle
      }
    },
    DASH: {
      SPEED_MULTIPLIER: 5,
      DURATION: 200,
      // ms
      COOLDOWN: 300 // ms
    },
    SOUL: {
      MAX_SOUL: 250,
      MAX_TIERS: 12,
      ABSORB_RANGE: 5,
      BLEED_BASE_RATE: 0.25,
      BLEED_MAX_RATE: 5,
      AMBIENT_TOTAL_INTAKE: 8,
      // total raw soul/s absorbed from environment (hidden, unified pool)
      SOUL_PER_HP_PASSIVE: 12,
      // soul cost to passively heal 1 HP via ambient absorption
      SOUL_LEAK_RATE: 2
    },
    TIME_FREEZE: {
      TIME_SCALE: 0.05,
      // simulation speed during freeze (0 = absolute stop, 0.05 = barely drifting)
      DESATURATE_AMOUNT: 0.9,
      // 0 = full color, 1 = full greyscale
      ZOOM_MULTIPLIER: 1.08,
      // camera zoom-in during freeze (1 = no change)
      ZOOM_LERP_SPEED: 0.08 // per-frame lerp toward target zoom
    },
    ENEMY: {
      WIDTH: 32,
      HEIGHT: 32,
      HITBOX_RADIUS: 0.4,
      // slimes are small — don't give them a tile-wide body
      SPAWN_RATE: 1,
      SEPARATION_FORCE: 0.2,
      // Brain cadence: full AI decisions (perception/LOS, combat, wander,
      // steering) run every AI_TICK_INTERVAL frames, staggered per slime.
      // Movement integration still runs every frame and eases toward the
      // cached decision, so direction changes stay smooth — this spreads
      // the O(N²) neighbour scans + LOS rays across frames.
      AI_TICK_INTERVAL: 4,
      // frames between decisions (15Hz at 60fps)
      // Biological reaction latency: ms a visual stimulus takes to register
      // (noticed → alert). A player dashing past an unaware slime can beat
      // its reaction; slow slimes read as actually noticing you.
      REACTION_MIN: 50,
      // ms — fastest slimes
      REACTION_MAX: 150,
      // ms — slowest slimes
      ATTACK_DAMAGE: 12,
      FOV_ANGLE: Math.PI * 0.83,
      // 150° field of view
      VISUAL_RANGE: 8,
      // tiles — max distance enemy can see
      LOS_MARGIN: 0.15,
      // tiles — ray fattening for line-of-sight; a trunk you can't walk through you can't see through
      CLOSE_DETECT_RANGE: 3,
      // tiles — detect behind you (non-FOV) with delay
      PROXIMITY_SUSPICION_DELAY: 1500,
      // ms — delay before proximity sense triggers suspicion
      SEARCH_DURATION: 3000,
      // ms — how long to search before giving up
      SEARCH_ARRIVE_RADIUS: 1.2,
      // tiles — arrive at the breadcrumb (last-known spot) before exploring around it
      SEARCH_ORBIT_MIN: 1.5,
      // tiles — explore radius when first reaching the crumb
      SEARCH_ORBIT_MAX: 3.5,
      // tiles — explore radius before the search runs out
      SEARCH_ORBIT_SPEED: 0.0016,
      // rad/ms — angular speed of the explore spiral (full circle ~4s)
      SEARCH_ORBIT_GROW: 0.8,
      // tiles/s — how fast the explore spiral widens
      SEARCH_STUCK_TIMEOUT: 1500,
      // ms — crumb not getting closer for this long → explore the area you can reach
      SEARCH_MIN_PROGRESS: 0.2,
      // tiles — minimum goal-distance improvement per window to count as progress
      AVOID_FEEL_LEN: 1.6,
      // tiles — how far the tree feelers reach ahead of the slime
      AVOID_WEIGHT: 1.15,
      // how forcefully feelers steer around a nearby trunk
      SLIDE_COMMIT_MS: 400,
      // ms — how long a wall-slide direction is committed before re-evaluating
      SLIDE_REVERSE_MS: 500,
      // ms — pressed in place (no free step) → try around the other side
      SLIDE_BACKOFF_MS: 1200,
      // ms — fully wedged → back away from the obstacle and re-approach
      SLIDE_BACKOUT_MS: 350,
      // ms — how long the back-out move lasts before resuming pursuit
      SLIDE_WEIGHT: 0.8,
      // steering weight while sliding along an obstacle (overrides pursuit)
      PANIC_DURATION: 2500,
      // ms — how long enemy flees before calming to suspicious
      PANIC_RADIUS: 5,
      // tiles — max distance to panic from death/danger
      DEATH_KNOCKBACK_DELAY: 500,
      // ms — delay after lethal hit before exploding into particles
      WOUNDING: {
        MIN_SPEED: 0.02,
        // slowest movement speed when near death
        FULL_HP_RESISTANCE: 0.3,
        // velocity retained per frame at full HP (snappy stop)
        DYING_RESISTANCE: 0.85,
        // velocity retained per frame when near death (long slide)
        FULL_HP_TACKLE_DURATION: 400,
        // fastest tackle when healthy
        WOUNDED_TACKLE_DURATION: 800,
        // slowest tackle when wounded
        SOUL_LEAK_INTERVAL: 100 // ms between soul leak particle spawns
      },
      PROPAGATE_RADIUS: 3,
      // tiles — alert/panic spreads to nearby enemies
      PROPAGATE_PANIC_RADIUS: 4,
      // tiles — panic spreads from panicked enemies
      PROPAGATE_SUSPICION_RADIUS: 5,
      // tiles — suspicion spreads from suspicious enemies
      ARROW_NOTICE_RADIUS: 3,
      // tiles — max distance to notice an arrow fly past
      ARROW_NEARMISS_ALERT_RADIUS: 1.5,
      // tiles — alert if arrow passes this close
      // Chunk radius for the per-arrow near-miss scan. VISUAL_RANGE is in
      // TILES but getNearbyEnemies takes a CHUNK radius — passing VISUAL_RANGE
      // raw scanned a 17×17=289 chunk window (272 tiles) per arrow per frame.
      // A 1-chunk radius (3×3=9 chunks, ≤24 tiles) provably covers every enemy
      // within VISUAL_RANGE since a chunk is 16 tiles — 32× less work.
      NEARMISS_CHUNK_RADIUS: 1,
      // chunks — per-arrow near-miss candidate window
      SOUND_RANGES: {
        ATTACK: 6,
        // tiles — player attacking
        DASH: 3,
        // tiles — player dashing
        DEATH: 5,
        // tiles — enemy dying
        FOOTSTEP: 1.5 // tiles — player walking
      }
    },
    ASSETS: {
      PLAYER: "assets/player.png",
      GRASS_ATLAS: "assets/grass-atlas.png",
      // Contains all grass variants
      SLIME: "assets/slime.png",
      GRASS_OBJECT: "assets/grass.png",
      ASHWOOD_TREE: "assets/tree.png",
      // full tree
      TREE_CANOPY: "assets/canopy.png",
      // the leafy overhang — fades around the player
      TREE_TRUNK: "assets/trunk.png",
      // the solid trunk — always visible
      FIELDSTONE: "assets/fieldstone.png",
      // rock, sized by the species (32x32 source)
      SUNGRAIN: "assets/sungrain.png" // sungrain plant, sized by the species (32x32 source)
    },
    GRASS: {
      WIDTH: 64,
      HEIGHT: 64,
      OFFSET_Y: 0,
      SCALE: 2.0
    },
    ATLAS_INFO: {
      GRASS: {
        TILE_WIDTH: 64,
        // Must match individual tile width
        TILE_HEIGHT: 32,
        // Must match individual tile height
        COUNT: 3 // Number of variants in the atlas
      }
    },
    ATTACK: {
      SLASH: "SLASH",
      QUICK: "QUICK",
      HEAVY: "HEAVY",
      THRUST: "THRUST",
      SHOOT: "SHOOT"
    },
    ATTACK_TYPES: {
      SLASH: {
        PRECISE: false,
        DAMAGE: 3,
        KNOCKBACK: 0.3,
        COOLDOWN: 200,
        RANGE: 3,
        SWING_TIME: 120
      },
      QUICK: {
        PRECISE: false,
        DAMAGE: 1,
        KNOCKBACK: 0.6,
        RANGE: 1.5,
        COOLDOWN: 50,
        SWING_TIME: 80
      },
      HEAVY: {
        PRECISE: false,
        DAMAGE: 5,
        KNOCKBACK: 0.8,
        COOLDOWN: 300,
        RANGE: 2.5,
        SWING_TIME: 160
      },
      THRUST: {
        PRECISE: true,
        DAMAGE: 8,
        // High damage
        KNOCKBACK: 0,
        // No push on hit — skewer pull on lethal instead
        COOLDOWN: 500,
        SWING_TIME: 400,
        RANGE: 4,
        // Longer range
        WIDTH: 0.5 // Narrow attack width
      },
      SHOOT: {
        PRECISE: true,
        DAMAGE: 20,
        COOLDOWN: 250,
        KNOCKBACK: 0.35,
        PROJECTILE_SPEED: 0.3,
        MAX_PROJECTILE_SPEED: 0.6667,
        // fully aimed = 40 m/s @ 60fps (1 tile = 1 m)
        RANGE: 10
      }
    },
    // FISTS — the "no weapon equipped" attack. Easily tweakable.
    // Deliberately weaker than the Basic Sword's SLASH (damage 3, range 3):
    // short range, low damage, a slightly slower jab. Only the main (SLASH)
    // attack is available while unarmed.
    FISTS: {
      PRECISE: false,
      DAMAGE: 2,
      KNOCKBACK: 0.2,
      COOLDOWN: 220,
      // ms — a touch punchier than the sword (200)
      RANGE: 1.5,
      // tiles — you can't reach far with bare hands
      SWING_TIME: 110,
      // ms
      ARC: Math.PI / 2 // swing arc
    },
    WORLD: {
      CHUNK_SIZE: 16,
      // Must match World class value
      MAX_POOL_SIZE: 6500 // Tile sprites: must cover a full chunk ring (25 chunks × 256) so streaming never hard-allocates
    },
    // M4 — carry capacity: the reason containers exist. Carry is measured in
    // SLOTS, and the hotbar IS the carry — one slot per bundle or unique item,
    // so the bar literally fills up and a full bar refuses pickups. A
    // NON-stackable (weapon/tool/structure) takes 1 slot; a stackable takes
    // ceil(qty / BUNDLE_SIZE) slots. UNLIMITED_STACKABLES (true = the
    // pre-M4 rule, stackables cost nothing) stays as a dev toggle.
    INVENTORY: {
      CARRY_SPACES: 10,
      UNLIMITED_STACKABLES: false,
      BUNDLE_SIZE: 5,
      // units of one stack per carry slot
      BASKET_CAPACITY: 15,
      // a gathering_basket: this many fixed slots, one small thing each
      CRATE_SPACES: 24,
      // a simple_crate holds this many slots
      BUNDLED_CATEGORIES: ["material", "monster_drop"]
    },
    // M4 — structure processing times, in in-game seconds (dayNight.totalTime,
    // the monotonic clock, so a drying rack finishes while you're away).
    PROCESSING: {
      RACK_SLOTS: 3
    }
  };
  /* File structure for grass_atlas.png:
     [grass1][grass2][grass3] in a single row
     Total width: 192px (3 tiles × 64px)
     Height: 32px
  */

  // Rate-limited console logging. With devtools open, console.log is NOT free —
  // every call formats and inserts DOM (~1-5ms), and the retained strings pile
  // up as GC pressure. A burst (e.g. fail_skid while spamming swings) reads as
  // stutter and a memory sawtooth. Keyed by prefix; one line per key per
  // THROTTLE_MS, so feedback stays readable without the per-call cost.
  var _logTimes = new Map();
  function throttledLog(key) {
    var now = performance.now();
    var last = _logTimes.get(key);
    if (last !== undefined && now - last < 500) return;
    _logTimes.set(key, now);
    for (var _len = arguments.length, args = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
      args[_key - 1] = arguments[_key];
    }
    console.log(...args);
  }

  /*
  tasks:
  add trees
  add particles

  */

  class Particle {
    constructor(game, x, z) {
      var options = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : {};
      this._init(game, x, z, options);
    }

    // Pool the Particle OBJECT too (not just the sprite): volley spam was
    // allocating thousands of Particle instances per wave and leaving them for
    // the major GC — the 26-39ms spikes. The free list grows to the peak
    // concurrent count once and stays flat; a big pool beats churn.
    static obtain(game, x, z) {
      var options = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : {};
      var p = Particle.freeList.pop();
      if (p) {
        p._init(game, x, z, options);
        return p;
      }
      return new Particle(game, x, z, options);
    }

    // Pre-fill the sprite pool at boot so the first volleys never hard-allocate
    // (the ~6,000 fresh PIXI.Sprite constructor runs during warmup were the
    // first GC wave of every session). Textures are assigned on pop, so an
    // empty-texture pool is safe — pooled sprites are never in the display tree.
    static preWarmSpritePool() {
      var n = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 512;
      while (Particle.spritePool.length < Math.min(n, Particle.MAX_SPRITE_POOL)) {
        var s = new PIXI.Sprite();
        s.anchor.set(0.5, 0.5);
        Particle.spritePool.push(s);
      }
    }

    // Texture for a (size, color, alpha) key: cached frame of the shared atlas
    // sheet. First use of a key draws its circle into the sheet canvas and
    // re-uploads the source — the sheet is created once and never destroyed.
    static _atlasFrame(renderer, key, size, color, alpha) {
      Particle._atlasRenderer = renderer;
      var tex = Particle.textureCache.get(key);
      if (tex) {
        Particle.cacheHits++;
        return tex;
      }
      Particle.cacheMisses++;
      if (!Particle._atlasCanvas) {
        var _dpr = renderer.resolution || 1;
        Particle._atlasCanvas = document.createElement("canvas");
        Particle._atlasCanvas.width = Math.round(Particle._atlasSize * _dpr);
        Particle._atlasCanvas.height = Math.round(Particle._atlasSize * _dpr);
        Particle._atlasSource = new PIXI.CanvasSource({
          resource: Particle._atlasCanvas,
          width: Particle._atlasSize,
          height: Particle._atlasSize,
          resolution: _dpr
        });
        Particle._atlasTex = new PIXI.Texture({
          source: Particle._atlasSource
        });
      }

      // Row-packed slot; fall back to a standalone per-key texture only if the
      // sheet is genuinely full (never in practice — the ~118-key palette fits
      // 1024² with room to spare).
      var need = size * 2 + 2;
      if (Particle._atlasX + need > Particle._atlasSize) {
        Particle._atlasX = 0;
        Particle._atlasY += Particle._atlasRowH;
        Particle._atlasRowH = 0;
      }
      if (Particle._atlasY + need > Particle._atlasSize) {
        var g = new PIXI.Graphics();
        g.circle(0, 0, size);
        g.fill({
          color,
          alpha
        });
        var standalone = renderer.generateTexture(g);
        g.destroy({
          children: true,
          texture: false
        });
        Particle.textureCache.set(key, standalone);
        Particle._standaloneFrames.add(key);
        return standalone;
      }
      var slotX = Particle._atlasX;
      var slotY = Particle._atlasY;
      Particle._atlasX += need;
      Particle._atlasRowH = Math.max(Particle._atlasRowH, need);

      // Draw the circle into the sheet canvas (dpr-scaled so it stays as crisp
      // as the old per-key generateTexture) and re-upload the shared source.
      var dpr = Particle._atlasRenderer.resolution || 1;
      var ctx = Particle._atlasCanvas.getContext("2d");
      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.beginPath();
      ctx.arc(slotX + size + 1, slotY + size + 1, size, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(".concat(color >> 16 & 0xff, ",").concat(color >> 8 & 0xff, ",").concat(color & 0xff, ",").concat(alpha, ")");
      ctx.fill();
      ctx.restore();
      Particle._atlasSource.update();
      var frame = new PIXI.Texture({
        source: Particle._atlasSource,
        frame: new PIXI.Rectangle(slotX + 1, slotY + 1, size * 2, size * 2)
      });
      Particle.textureCache.set(key, frame);
      if (Particle.textureCache.size > Particle.MAX_CACHE_SIZE) {
        var firstKey = Particle.textureCache.keys().next().value;
        var evicted = Particle.textureCache.get(firstKey);
        Particle.textureCache.delete(firstKey);
        // Atlas frames share the sheet's source — never destroy them (that
        // nukes the GPU texture under every other particle). Only standalone
        // overflow frames own their texture and get destroyed here.
        if (Particle._standaloneFrames.has(firstKey)) {
          try {
            evicted.destroy(true);
          } catch (e) {}
          Particle._standaloneFrames.delete(firstKey);
        }
      }
      return frame;
    }
    _init(game, x, z) {
      var _options$expandStartS, _options$implosionPul, _this$game$player$x, _this$game, _this$game$player$z, _this$game2;
      var options = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : {};
      this.destroyed = false;
      this._fricDelta = undefined;
      this._fricVal = undefined;
      this.game = game;
      this.x = x;
      this.z = z;
      this.lifetime = options.lifetime || 1000;
      this._container = options.container || null;
      this._noFreeze = options.noFreeze || false;
      this.rawSize = options.size || 4;
      this.rawAlpha = options.alpha || 1;
      this.size = Math.round(this.rawSize);
      this.size = Math.max(2, Math.min(40, this.size));
      this.alpha = Math.round(this.rawAlpha * 3) / 3;
      this.alpha = Math.max(0.3, Math.min(1.0, this.alpha));
      this.color = options.color || 0xffffff;
      this.velocity = options.velocity || {
        x: 0,
        z: 0
      };
      this.gravity = options.gravity || 0;
      this.gravityDelay = options.gravityDelay || 0;
      this.stopAtZ = options.stopAtZ;
      this.friction = options.friction || 0.96;
      this.rotation = options.rotation || 0;
      this.rotationSpeed = options.rotationSpeed || 0;
      this.scaleOverTime = options.scaleOverTime || false;
      this.screenSpace = options.screenSpace || false;
      this.expand = options.expand || false;
      this.expandStartScale = (_options$expandStartS = options.expandStartScale) !== null && _options$expandStartS !== void 0 ? _options$expandStartS : 0.15;
      this.soulValue = options.soulValue !== undefined ? options.soulValue : this.color === 0xffffff ? Math.max(1, Math.round(this.rawSize * 0.3)) : 0;
      this.ambient = options.ambient || false;
      this.playerRelative = options.playerRelative || false;
      this.implosion = options.implosion || false;
      this.implosionPull = (_options$implosionPul = options.implosionPull) !== null && _options$implosionPul !== void 0 ? _options$implosionPul : 0.04;
      this._spawnX = this.x;
      this._spawnZ = this.z;
      this._prevPlayerX = (_this$game$player$x = (_this$game = this.game) === null || _this$game === void 0 || (_this$game = _this$game.player) === null || _this$game === void 0 ? void 0 : _this$game.x) !== null && _this$game$player$x !== void 0 ? _this$game$player$x : this.x;
      this._prevPlayerZ = (_this$game$player$z = (_this$game2 = this.game) === null || _this$game2 === void 0 || (_this$game2 = _this$game2.player) === null || _this$game2 === void 0 ? void 0 : _this$game2.z) !== null && _this$game$player$z !== void 0 ? _this$game$player$z : this.z;
      this._baseScale = this.rawSize / this.size;
      this.createdAt = Date.now();
      this._age = 0;
      this.destroyed = false;
      var key = "".concat(this.size, "_").concat(this.color, "_").concat(this.alpha.toFixed(1));
      this.texture = Particle._atlasFrame(this.game.app.renderer, key, this.size, this.color, this.alpha);
      // Pool: reuse a freed sprite instead of allocating one per spawn. The
      // PIXI.Sprite object (EventEmitter/transform/bounds) is the heavy part of
      // the per-spawn GC churn; the texture is cached and shared. Reuse keeps the
      // churn bounded regardless of spawn rate.
      if (Particle.spritePool.length > 0) {
        this.sprite = Particle.spritePool.pop();
        this.sprite.texture = this.texture;
      } else {
        Particle.hardAlloc++;
        this.sprite = new PIXI.Sprite(this.texture);
        this.sprite.anchor.set(0.5, 0.5);
      }
      this.sprite.scale.set(this.rawSize / this.size);
      this.sprite.alpha = this.rawAlpha;
      this.updateSpritePosition();
      var target = this._container || this.game.renderer.particleContainer;
      target.addChild(this.sprite);
    }
    update(delta) {
      var _this$game3, _this$game$player$x2, _this$game4, _this$game$player$z2, _this$game5, _this$game6, _this$game7, _this$game8;
      if (this.destroyed) return false;
      this._age += delta * (1000 / 60);
      var elapsed = this._age;
      if (elapsed >= this.lifetime) {
        this.destroy();
        return false;
      }

      // Player-relative particles track the player so they never get left behind
      if (this.playerRelative && (_this$game3 = this.game) !== null && _this$game3 !== void 0 && _this$game3.player) {
        this.x += this.game.player.x - this._prevPlayerX;
        this.z += this.game.player.z - this._prevPlayerZ;
      }
      this._prevPlayerX = (_this$game$player$x2 = (_this$game4 = this.game) === null || _this$game4 === void 0 || (_this$game4 = _this$game4.player) === null || _this$game4 === void 0 ? void 0 : _this$game4.x) !== null && _this$game$player$x2 !== void 0 ? _this$game$player$x2 : this.x;
      this._prevPlayerZ = (_this$game$player$z2 = (_this$game5 = this.game) === null || _this$game5 === void 0 || (_this$game5 = _this$game5.player) === null || _this$game5 === void 0 ? void 0 : _this$game5.z) !== null && _this$game$player$z2 !== void 0 ? _this$game$player$z2 : this.z;
      this.x += this.velocity.x * delta;
      this.z += this.velocity.z * delta;
      if (elapsed >= this.gravityDelay) {
        if (this.screenSpace) {
          var g = this.gravity * delta / 2;
          this.velocity.x += g;
          this.velocity.z += g;
        } else {
          this.velocity.z += this.gravity * delta;
        }
      }
      if (this.stopAtZ !== undefined && this.z > this.stopAtZ) {
        this.z = this.stopAtZ;
        if (this.screenSpace) {
          // Screen-space particles slow but don't lock — lets absorption pull work
          this.velocity.x *= 0.85;
          this.velocity.z *= 0.85;
        } else {
          this.velocity.x *= 0.85;
          this.velocity.z = 0;
        }
        this.gravity = 0;
      }

      // Soul absorption — only attract in last 30% of lifetime
      if (this.soulValue > 0 && (_this$game6 = this.game) !== null && _this$game6 !== void 0 && _this$game6.player && !this.game.player.isDead) {
        var pct = this._age / this.lifetime;
        if (pct >= 0.7) {
          var dx = this.game.player.x - this.x;
          var dz = this.game.player.z - this.z;
          var dist = Math.hypot(dx, dz);
          if (dist < 0.5) {
            this.game.player.collectSoul(this.soulValue);
            return false;
          }
          if (dist < Config.SOUL.ABSORB_RANGE) {
            var pull = 0.025 * (1 - dist / Config.SOUL.ABSORB_RANGE) * delta;
            this.velocity.x += dx / dist * pull;
            this.velocity.z += dz / dist * pull;
          }
        }
      }

      // Implosion — active conversion visual (burst out, then suck back in)
      if (this.implosion && (_this$game7 = this.game) !== null && _this$game7 !== void 0 && _this$game7.player) {
        var _pct = this._age / this.lifetime;
        var turnPoint = 0.2;
        if (_pct > turnPoint) {
          var _dx = this.game.player.x - this.x;
          var _dz = this.game.player.z - this.z;
          var d = Math.hypot(_dx, _dz);
          if (d < 0.3) {
            this.destroy();
            return false;
          }
          var _pull = this.implosionPull * ((_pct - turnPoint) / (1 - turnPoint)) * delta;
          this.velocity.x += _dx / d * _pull;
          this.velocity.z += _dz / d * _pull;
        }
      }

      // Ambient — fade-in absorption mote, collected when within player aura
      if (this.ambient && (_this$game8 = this.game) !== null && _this$game8 !== void 0 && _this$game8.player) {
        var _dx2 = this.game.player.x - this.x;
        var _dz2 = this.game.player.z - this.z;
        if (Math.hypot(_dx2, _dz2) < 0.6) {
          if (this.soulValue > 0) this.game.player.collectSoul(this.soulValue);
          this.destroy();
          return false;
        }
      }

      // Friction — most particles share a few constant values, and delta is the
      // same for every particle in a frame. Cache pow(friction, delta) per
      // particle, recomputing only when the frame delta actually changes, so the
      // per-frame cost collapses from one pow per particle to ~one per delta change.
      if (this._fricDelta !== delta || this._fricVal === undefined) {
        this._fricDelta = delta;
        this._fricVal = Math.pow(this.friction, delta);
      }
      var f = this._fricVal;
      this.velocity.x *= f;
      this.velocity.z *= f;
      this.rotation += this.rotationSpeed * delta;
      if (this.implosion) {
        var lifePct = elapsed / this.lifetime;
        var s;
        if (lifePct < 0.2) {
          // Burst out — big, transparent, expanding
          s = 0.8 + 0.2 * (lifePct / 0.2);
        } else if (lifePct < 0.55) {
          // Condense — shrink, become more opaque
          var t = (lifePct - 0.2) / 0.35;
          s = 1.0 - 0.65 * t;
        } else {
          // Implode — fade into nothing
          var _t = (lifePct - 0.55) / 0.45;
          s = 0.35 * (1 - _t);
        }
        this.sprite.scale.set(this._baseScale * Math.max(0.05, s));
      } else if (this.ambient) {
        var _lifePct = elapsed / this.lifetime;
        var _s;
        if (_lifePct < 0.15) {
          // Materialize — spread-out faint form appears
          var _t2 = _lifePct / 0.15;
          _s = 0.3 + 0.5 * _t2;
        } else if (_lifePct < 0.6) {
          // Condense — shrinks and compresses toward player
          var _t3 = (_lifePct - 0.15) / 0.45;
          _s = 0.8 - 0.55 * _t3;
        } else {
          // Drift in — small, dense, absorbed at proximity
          var _t4 = (_lifePct - 0.6) / 0.4;
          _s = 0.25 - 0.15 * _t4;
        }
        this.sprite.scale.set(this._baseScale * Math.max(0.05, _s));
      } else if (this.expand) {
        var progress = elapsed / this.lifetime;
        var scale = this._baseScale * (this.expandStartScale + (1 - this.expandStartScale) * progress);
        this.sprite.scale.set(scale);
      } else if (this.scaleOverTime) {
        var _progress = elapsed / this.lifetime;
        var _scale = Math.max(0, 1 - _progress);
        this.sprite.scale.set(_scale);
      }
      if (this.ambient) {
        var _lifePct2 = elapsed / this.lifetime;
        var a;
        if (_lifePct2 < 0.15) {
          // Materialize — dim spark appears
          a = 0.4 * (_lifePct2 / 0.15);
        } else if (_lifePct2 < 0.6) {
          // Condense — brightens as it compresses
          a = 0.4 + 0.6 * ((_lifePct2 - 0.15) / 0.45);
        } else {
          // Drift in — stays bright, fades sharply at end
          a = 1.0 * (1 - (_lifePct2 - 0.6) / 0.4);
        }
        this.sprite.alpha = this.rawAlpha * Math.max(0, a);
      } else if (this.implosion) {
        var _lifePct3 = elapsed / this.lifetime;
        if (_lifePct3 < 0.2) {
          // Burst — somewhat transparent
          this.sprite.alpha = this.rawAlpha * 0.5;
        } else if (_lifePct3 < 0.55) {
          // Condense — solidify
          var _t5 = (_lifePct3 - 0.2) / 0.35;
          this.sprite.alpha = this.rawAlpha * (0.5 + 0.5 * _t5);
        } else {
          // Implode — fade out
          var _t6 = (_lifePct3 - 0.55) / 0.45;
          this.sprite.alpha = this.rawAlpha * Math.max(0, 1 - _t6);
        }
      } else {
        var alphaProgress = elapsed / this.lifetime;
        this.sprite.alpha = this.rawAlpha * (1 - alphaProgress ** 3);
      }
      this.updateSpritePosition();
      if (this.rotation !== 0) this.sprite.rotation = this.rotation;
      return true;
    }
    updateSpritePosition() {
      var screenX = (this.x - this.z) * Config.TILE.WIDTH / 2;
      var screenY = (this.x + this.z) * Config.TILE.HEIGHT / 2;
      this.sprite.position.set(screenX, screenY);
    }
    destroy() {
      if (this.destroyed) return;
      this.destroyed = true;
      if (this.sprite) {
        try {
          if (this.sprite.parent) {
            this.sprite.parent.removeChild(this.sprite);
          }

          // Return the sprite to the pool instead of destroying it — reuses the
          // allocated object for the next spawn (see constructor). Only hard-
          // destroy when the pool is already full to cap retained memory.
          if (Particle.spritePool.length < Particle.MAX_SPRITE_POOL) {
            Particle.spritePool.push(this.sprite);
          } else {
            Particle.hardAlloc--;
            this.sprite.destroy({
              children: true,
              texture: false
            });
          }
        } catch (e) {
          console.warn("Error destroying particle sprite:", e);
        }
        this.sprite = null;
      }
      this.game = null;

      // Return the shell for reuse by the next spawn (see obtain). No cap: the
      // pool settles at the peak concurrent particle count — idle shells cost a
      // few KB total, and keeping them kills the alloc/destroy churn for good.
      Particle.freeList.push(this);
    }
  }
  _defineProperty(Particle, "textureCache", new Map());
  _defineProperty(Particle, "spritePool", []);
  _defineProperty(Particle, "freeList", []);
  _defineProperty(Particle, "MAX_SPRITE_POOL", 8000);
  _defineProperty(Particle, "MAX_CACHE_SIZE", 500);
  _defineProperty(Particle, "cacheHits", 0);
  _defineProperty(Particle, "cacheMisses", 0);
  _defineProperty(Particle, "hardAlloc", 0);
  // Win 16: single-texture particle atlas. Every particle circle is drawn into
  // ONE canvas-backed CanvasSource (1024² logical, capped) and each key renders
  // as a sub-frame of the same source — ~115 separate GPU textures → 1, so the
  // whole particle layer batches into a single draw call instead of one per
  // key. New keys draw one circle into the canvas and call source.update() to
  // re-upload — the sheet is NEVER recreated or destroyed, so frames can never
  // outlive their source (the destroy-then-crash bug from the first attempt).
  // Only standalone overflow frames own their GPU texture and are evicted.
  _defineProperty(Particle, "_atlasCanvas", null);
  _defineProperty(Particle, "_atlasSource", null);
  // CanvasSource — the sheet's GPU resource
  _defineProperty(Particle, "_atlasTex", null);
  // sheet Texture (frames slice this source)
  _defineProperty(Particle, "_atlasSize", 1024);
  // logical sheet size (canvas = size × dpr)
  _defineProperty(Particle, "_atlasX", 0);
  // row-packing cursor
  _defineProperty(Particle, "_atlasY", 0);
  _defineProperty(Particle, "_atlasRowH", 0);
  _defineProperty(Particle, "_atlasRenderer", null);
  _defineProperty(Particle, "_standaloneFrames", new Set());
  class ParticleSystem {
    static createDamageParticles(game, x, z, attackType, direction) {
      var _Config$ATTACK_TYPES$, _Config$ATTACK_TYPES$2;
      var healthRatio = arguments.length > 5 && arguments[5] !== undefined ? arguments[5] : 1;
      var isPrecise = ((_Config$ATTACK_TYPES$ = Config.ATTACK_TYPES[attackType]) === null || _Config$ATTACK_TYPES$ === void 0 ? void 0 : _Config$ATTACK_TYPES$.PRECISE) || false;
      var dmg = 1 - healthRatio;
      var sizeMult = 1 + dmg * 0.6;
      var speedMult = 1 + dmg * 0.5;
      var particleCount = isPrecise ? Math.ceil(8 * (1 + dmg)) : Math.ceil(5 * (1 + dmg * 1.5));
      var particles = [];
      var atkDmg = ((_Config$ATTACK_TYPES$2 = Config.ATTACK_TYPES[attackType]) === null || _Config$ATTACK_TYPES$2 === void 0 ? void 0 : _Config$ATTACK_TYPES$2.DAMAGE) || 1;
      var dmgMult = 1 + atkDmg * 0.05;
      if (isPrecise) {
        // Three impact streams punching back toward the player
        var revX = -direction.x;
        var revZ = -direction.z;
        for (var _i = 0, _arr = [-0.35, 0, 0.35]; _i < _arr.length; _i++) {
          var angleOffset = _arr[_i];
          var cos = Math.cos(angleOffset);
          var sin = Math.sin(angleOffset);
          var baseX = revX * cos - revZ * sin;
          var baseZ = revX * sin + revZ * cos;
          for (var j = 0; j < 3; j++) {
            var spread = (Math.random() - 0.5) * 0.1;
            var c = Math.cos(spread);
            var s = Math.sin(spread);
            var dX = baseX * c - baseZ * s;
            var dZ = baseX * s + baseZ * c;
            var speed = (0.06 + Math.random() * 0.12) * speedMult;
            var rawSize = (3 + Math.random() * 2) * sizeMult;
            var soulVal = Math.max(1, Math.round(rawSize * 0.3 * dmgMult));
            particles.push(Particle.obtain(game, x, z, {
              velocity: {
                x: dX * speed,
                z: dZ * speed
              },
              lifetime: 500 + Math.random() * 400,
              size: rawSize,
              gravity: 0.001,
              rotationSpeed: (Math.random() - 0.5) * 0.1,
              soulValue: soulVal
            }));
          }
        }
      } else {
        var perpendicular = {
          x: -direction.z,
          z: direction.x
        };
        for (var i = 0; i < particleCount; i++) {
          var side = Math.random() > 0.5 ? 1 : -1;
          var dirX = perpendicular.x * side;
          var dirZ = perpendicular.z * side;
          var randomAngle = Math.random() * Math.PI / 4 - Math.PI / 8;
          var _cos = Math.cos(randomAngle);
          var _sin = Math.sin(randomAngle);
          var finalDirX = dirX * _cos - dirZ * _sin;
          var finalDirZ = dirX * _sin + dirZ * _cos;
          var _rawSize = (2 + Math.random() * 3) * sizeMult;
          var _soulVal = Math.max(1, Math.round(_rawSize * 0.3 * dmgMult));
          particles.push(Particle.obtain(game, x, z, {
            velocity: {
              x: finalDirX * (0.08 + Math.random() * 0.04) * speedMult,
              z: finalDirZ * (0.08 + Math.random() * 0.04) * speedMult
            },
            lifetime: 500 + Math.random() * 300,
            size: _rawSize,
            gravity: 0.0005,
            rotationSpeed: (Math.random() - 0.5) * 0.08,
            soulValue: _soulVal
          }));
        }
      }
      return particles;
    }
    static createDeathParticles(game, x, z) {
      var particles = [];

      // Burst — fast outward explosion
      for (var i = 0; i < 12; i++) {
        var angle = Math.random() * Math.PI * 2;
        var speed = 0.04 + Math.random() * 0.1;
        particles.push(Particle.obtain(game, x, z, {
          velocity: {
            x: Math.cos(angle) * speed,
            z: Math.sin(angle) * speed
          },
          lifetime: 1200 + Math.random() * 1600,
          size: 3 + Math.random() * 5,
          gravity: -0.00003,
          rotationSpeed: (Math.random() - 0.5) * 0.15,
          scaleOverTime: true
        }));
      }

      // Float — slow rising souls that linger
      for (var _i2 = 0; _i2 < 12; _i2++) {
        var _angle = Math.random() * Math.PI * 2;
        var _speed = 0.002 + Math.random() * 0.015;
        particles.push(Particle.obtain(game, x + (Math.random() - 0.5) * 0.8, z + (Math.random() - 0.5) * 0.8, {
          velocity: {
            x: Math.cos(_angle) * _speed,
            z: Math.sin(_angle) * _speed
          },
          lifetime: 2000 + Math.random() * 2000,
          size: 4 + Math.random() * 5,
          gravity: -0.0001 - Math.random() * 0.00015,
          alpha: 0.5 + Math.random() * 0.5,
          rotationSpeed: (Math.random() - 0.5) * 0.06,
          scaleOverTime: true
        }));
      }
      return particles;
    }
  }

  // Diagnostic bridge for the L-dump (fps.js reads this). Cheap — two property
  // reads per log call, only touches the stat statics.
  if (typeof window !== "undefined") {
    Object.defineProperty(window, "__equilibriumParticleStats", {
      configurable: true,
      get() {
        return {
          cacheSize: Particle.textureCache.size,
          cacheMax: Particle.MAX_CACHE_SIZE,
          cacheHits: Particle.cacheHits,
          cacheMisses: Particle.cacheMisses,
          poolSize: Particle.spritePool.length,
          poolMax: Particle.MAX_SPRITE_POOL,
          hardAlloc: Particle.hardAlloc
        };
      }
    });
  }

  var textureCache = new Map();
  var loadingPromises = new Map();
  var registeredAliases = new Set();
  function normalizePath(path) {
    if (!path) return null;
    return String(path).replace(/\\/g, "/").replace(/^\.\//, "");
  }
  function getAssetUrl(path) {
    if (/^(https?:)?\/\//.test(path) || path.startsWith("data:")) return path;
    return new URL(path, document.baseURI || window.location.href).href;
  }
  function setNearest(texture) {
    if (texture !== null && texture !== void 0 && texture.source) texture.source.scaleMode = "nearest";
    return texture;
  }
  function rememberTexture(path, texture) {
    if (!texture) return null;
    var key = normalizePath(path);
    setNearest(texture);
    if (key) {
      textureCache.set(key, texture);
      textureCache.set(getAssetUrl(key), texture);
    }
    return texture;
  }
  function getCachedTexture(path) {
    var key = normalizePath(path);
    if (!key) return null;
    return textureCache.get(key) || textureCache.get(getAssetUrl(key)) || null;
  }
  function getAssetTexture(path) {
    var key = normalizePath(path);
    if (!key) return null;
    var url = getAssetUrl(key);
    var texture = PIXI.Assets.get(key) || PIXI.Assets.get(url);
    return texture ? rememberTexture(key, texture) : null;
  }
  function registerAlias(path) {
    var key = normalizePath(path);
    if (!key || registeredAliases.has(key)) return key;
    registeredAliases.add(key);
    try {
      PIXI.Assets.add({
        alias: key,
        src: getAssetUrl(key)
      });
    } catch (error) {
      // Pixi throws when an alias is already registered. In that case the
      // alias is still usable, so this is only diagnostic noise.
      if (!String((error === null || error === void 0 ? void 0 : error.message) || "").toLowerCase().includes("already")) {
        console.warn("[Assets] Could not register ".concat(key, ":"), error);
      }
    }
    return key;
  }
  function loadImageTexture(path) {
    var key, image;
    return _regeneratorAsync(function (_context) {
      while (1) switch (_context.n) {
        case 0:
          key = normalizePath(path);
          if (key) {
            _context.n = 1;
            break;
          }
          return _context.a(2, null);
        case 1:
          image = new Image();
          image.decoding = "async";
          image.src = getAssetUrl(key);
          if (!(typeof image.decode === "function")) {
            _context.n = 3;
            break;
          }
          _context.n = 2;
          return _awaitAsyncGenerator(image.decode());
        case 2:
          _context.n = 4;
          break;
        case 3:
          _context.n = 4;
          return _awaitAsyncGenerator(new Promise((resolve, reject) => {
            image.onload = resolve;
            image.onerror = reject;
          }));
        case 4:
          return _context.a(2, rememberTexture(key, PIXI.Texture.from(image)));
      }
    }, null, null, null, Promise);
  }
  function isTextureReady(texture) {
    return !!texture && (texture.valid || texture.width > 0 && texture.height > 0);
  }
  function onTextureReady(texture, callback) {
    if (!texture || typeof callback !== "function") return false;
    if (isTextureReady(texture)) {
      setNearest(texture);
      callback(texture);
      return true;
    }
    var done = () => {
      setNearest(texture);
      callback(texture);
    };
    if (texture.source && typeof texture.source.once === "function") {
      texture.source.once("update", done);
    } else if (typeof texture.once === "function") {
      texture.once("update", done);
    } else {
      requestAnimationFrame(done);
    }
    return false;
  }
  function loadTexture(path) {
    var fallback = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : null;
    var key = normalizePath(path);
    if (!key) return fallback ? loadTexture(fallback) : null;
    var cached = getCachedTexture(key);
    if (cached) return cached;
    var assetTexture = getAssetTexture(key);
    if (assetTexture) return assetTexture;
    if (fallback) return loadTexture(fallback);
    registerAlias(key);
    try {
      return rememberTexture(key, PIXI.Texture.from(getAssetUrl(key)));
    } catch (error) {
      console.warn("[Assets] Could not create texture for ".concat(key, ":"), error);
      return null;
    }
  }
  function loadTextureAsync(path) {
    var fallback,
      key,
      cached,
      promise,
      _args3 = arguments;
    return _regeneratorAsync(function (_context3) {
      while (1) switch (_context3.n) {
        case 0:
          fallback = _args3.length > 1 && _args3[1] !== undefined ? _args3[1] : null;
          key = normalizePath(path);
          if (key) {
            _context3.n = 1;
            break;
          }
          return _context3.a(2, fallback ? loadTextureAsync(fallback) : null);
        case 1:
          cached = getCachedTexture(key);
          if (!cached) {
            _context3.n = 2;
            break;
          }
          return _context3.a(2, cached);
        case 2:
          if (!loadingPromises.has(key)) {
            _context3.n = 3;
            break;
          }
          return _context3.a(2, loadingPromises.get(key));
        case 3:
          promise = (() => {
            var texture, _t3;
            return _regeneratorAsync(function (_context2) {
              while (1) switch (_context2.p = _context2.n) {
                case 0:
                  registerAlias(key);
                  texture = null;
                  _context2.p = 1;
                  _context2.n = 2;
                  return _awaitAsyncGenerator(PIXI.Assets.load(key));
                case 2:
                  texture = _context2.v;
                  _context2.n = 10;
                  break;
                case 3:
                  _context2.p = 3;
                  _context2.v;
                  _context2.p = 4;
                  _context2.n = 5;
                  return _awaitAsyncGenerator(PIXI.Assets.load(getAssetUrl(key)));
                case 5:
                  texture = _context2.v;
                  _context2.n = 10;
                  break;
                case 6:
                  _context2.p = 6;
                  _context2.v;
                  _context2.p = 7;
                  _context2.n = 8;
                  return _awaitAsyncGenerator(loadImageTexture(key));
                case 8:
                  texture = _context2.v;
                  _context2.n = 10;
                  break;
                case 9:
                  _context2.p = 9;
                  _t3 = _context2.v;
                  console.warn("[Assets] Failed to load ".concat(key, ":"), _t3);
                case 10:
                  if (!texture) texture = getAssetTexture(key);
                  if (!texture) {
                    _context2.n = 11;
                    break;
                  }
                  return _context2.a(2, rememberTexture(key, texture));
                case 11:
                  return _context2.a(2, fallback ? loadTextureAsync(fallback) : null);
              }
            }, null, null, [[7, 9], [4, 6], [1, 3]], Promise);
          })();
          loadingPromises.set(key, promise);
          return _context3.a(2, promise);
      }
    }, null, null, null, Promise);
  }
  function preloadTextures(paths) {
    var uniquePaths;
    return _regeneratorAsync(function (_context4) {
      while (1) switch (_context4.n) {
        case 0:
          uniquePaths = [...new Set(paths.map(normalizePath).filter(Boolean))];
          _context4.n = 1;
          return _awaitAsyncGenerator(Promise.allSettled(uniquePaths.map(path => loadTextureAsync(path))));
        case 1:
          return _context4.a(2);
      }
    }, null, null, null, Promise);
  }

  // ---- procedural item icons -------------------------------------------------
  // M2: items without PNG art get a small tinted isometric tile generated once
  // per itemId (from ITEM_DEFINITIONS.iconColor), cached so inventory/collectibles
  // share the texture. Falls back to the uiTexture path when one exists.
  var _iconCache = new Map(); // itemId -> { texture } (lazy)

  function getItemIcon(item, app) {
    if (!item) return null;
    var key = item.id || item;
    if (_iconCache.has(key)) return _iconCache.get(key);

    // Real art wins.
    if (item.uiTexture) {
      var t = loadTexture(item.uiTexture, 'assets/default-item.png');
      if (t) {
        _iconCache.set(key, t);
        return t;
      }
    }
    if (item.iconColor && app && app.renderer) {
      try {
        var g = new PIXI.Graphics();
        var s = 18;
        g.moveTo(0, -s / 2);
        g.lineTo(s / 2, 0);
        g.lineTo(0, s / 2);
        g.lineTo(-s / 2, 0);
        g.closePath();
        g.fill({
          color: item.iconColor,
          alpha: 1
        });
        var _t4 = app.renderer.generateTexture(g);
        _t4.source.scaleMode = "nearest";
        g.destroy({
          children: true,
          texture: false
        });
        _iconCache.set(key, _t4);
        return _t4;
      } catch (e) {
        // fall through to default
      }
    }
    var fallback = loadTexture('assets/default-item.png');
    _iconCache.set(key, fallback);
    return fallback;
  }

  // ---------------------------------------------------------------------------
  // Constants & Pool
  // ---------------------------------------------------------------------------
  var SLIME_IDENTITY_MAT = new Float32Array([1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0]);
  var SLIME_WHITE_MAT = new Float32Array([0, 0, 0, 0, 0.86, 0, 0, 0, 0, 0.86, 0, 0, 0, 0, 0.86, 0, 0, 0, 1, 0]);
  var ENEMY_POOL = [];
  var SLIDE_DIRECTIONS = [{
    x: 1,
    z: 0
  }, {
    x: -1,
    z: 0
  }, {
    x: 0,
    z: 1
  }, {
    x: 0,
    z: -1
  }, {
    x: 0.707,
    z: 0.707
  }, {
    x: -0.707,
    z: 0.707
  }, {
    x: 0.707,
    z: -0.707
  }, {
    x: -0.707,
    z: -0.707
  }];
  // Tier 0: per-call scratch for _trySlide's order-sort — the old code sorted
  // the module SLIDE_DIRECTIONS array in place (aliasing hazard), this refills a
  // private scratch instead. Same comparator, same result, no shared-state
  // mutation. Indexed constants below replace per-frame-per-enemy object
  // literals in _updateWounding and _getAcceleration.
  var SLIDE_SCRATCH = [];
  var STATE_SPEED_MULT = {
    unaware: 0.5,
    suspicious: 0.7,
    alert: 1.0,
    panicked: 1.0
  };
  var ACCEL_RATES = {
    unaware: 0.12,
    suspicious: 0.18,
    alert: 0.28,
    panicked: 0.4
  };
  function acquireContainer() {
    if (ENEMY_POOL.length) return ENEMY_POOL.pop();
    var c = new PIXI.Container();
    c.sprite = new PIXI.Sprite();
    c.hitbox = new PIXI.Graphics();
    return c;
  }
  function releaseContainer(c) {
    c.sprite.texture = null;
    c.sprite.filters = null;
    c.hitbox.clear();
    while (c.children.length) c.removeChild(c.children[0]);
    ENEMY_POOL.push(c);
  }

  // ---------------------------------------------------------------------------
  // Slime
  // ---------------------------------------------------------------------------
  class Slime {
    constructor(game, x, z) {
      // -- Identity --
      this.game = game;
      this.x = x;
      this.z = z;
      this.health = 30;
      this.maxHealth = 30;
      this.radius = Config.ENEMY.HITBOX_RADIUS;
      this.destroyed = false;
      // Per-frame neighbor window: reused (never re-allocated) by update() so the
      // per-enemy getNearbyEnemies call stops producing a garbage array per frame.
      this._nearbyScratch = [];
      // Current neighbor list (V7.3: refreshed on brain ticks only — facing reads
      // it every frame, so it must exist before the first brain tick).
      this._nearby = [];
      // Scratch for checkCollision's blocking-tile + nearby-enemy lookups — it
      // runs 1-10x per frame (_trySlide fan), so per-call arrays would be steady
      // garbage. Each result is consumed inside the call that fetched it.
      this._blockScratch = [];
      this._collideScratch = [];

      // -- Combat stats --
      this.speed = 0.05;
      this.attackRange = 1.5;
      this.attackDamage = Config.ENEMY.ATTACK_DAMAGE;

      // -- Physics --
      this.knockbackX = 0;
      this.knockbackZ = 0;
      this.knockbackResistance = 0.7;
      this.isKnockedback = false;

      // -- Movement velocity (smooth acceleration/deceleration) --
      this._moveVelX = 0;
      this._moveVelZ = 0;

      // -- Visual --
      this.facingDirection = 'right';
      this._facingX = 1;
      this._facingZ = 0;
      this.container = acquireContainer();
      this.sprite = this.container.sprite;
      this.sprite.texture = loadTexture(Config.ASSETS.SLIME);
      this.sprite.anchor.set(0.5, 0.5);
      this.sprite.width = Config.ENEMY.WIDTH;
      this.sprite.height = Config.ENEMY.HEIGHT;
      if (!this.sprite.parent) this.container.addChild(this.sprite);
      this.damageFilter = new PIXI.ColorMatrixFilter();
      this.damageFilter.matrix = SLIME_IDENTITY_MAT;
      this._flashEnd = 0;

      // -- Hitbox debug --
      this._hitboxGraph = new PIXI.Graphics();
      this._hitboxGraph.visible = Config.DEBUG.SHOW_ENEMY_HITBOXES;
      this.container.addChild(this._hitboxGraph);

      // -- Simulation time (consistent across all gameplay timers) --
      this._simTimeMs = 0;

      // -- Brain cadence (V7.3 frame-spread AI) --
      // The full decision loop runs every AI_TICK_INTERVAL frames, offset
      // randomly per slime so the herd doesn't all think on the same frame.
      // Movement integration runs every frame and eases toward the cached
      // decision, so direction changes stay smooth between ticks.
      this._aiNextTick = Math.floor(Math.random() * Config.ENEMY.AI_TICK_INTERVAL);
      this._reactionAt = 0; // sim time a visual stimulus finally registers
      this._cachedDirX = 0; // cached unit steer direction (brain ticks)
      this._cachedDirZ = 0;
      this._cachedGoal = {
        x: 0,
        z: 0,
        has: false
      };
      this._goalVisible = false;

      // -- Detection state --
      this._detectionState = 'unaware'; // unaware | sensing | suspicious | alert | panicked
      this._searchUntil = 0; // sim time when search expires
      this._lastKnownX = 0;
      this._lastKnownZ = 0;
      this._lastKnownDirX = 0; // V7 breadcrumbs: heading the target was last
      this._lastKnownDirZ = 0; // seen going — the overshoot direction past the spot
      this._searchedBreadcrumb = false; // V7: arrived at last-known, now sweeping past it
      this._dangerX = 0;
      this._dangerZ = 0;
      this._panicEndTime = 0;
      this._sensingUntil = 0; // sim time when 'sensing' state expires → suspicious
      this._visualDeathPanicAt = 0; // sim time when visual death → panic triggers

      // -- Suspicion phases (arrow near-miss response) --
      this._suspicionPhase = null; // null | notice | look | creep
      this._suspicionPhaseStart = 0;
      this._suspicionSeenX = 0;
      this._suspicionSeenZ = 0;
      this._suspicionOriginX = 0;
      this._suspicionOriginZ = 0;
      this._noticeScanBias = 0;
      this._creepPauseTimer = 0;
      this._creepPauseInterval = 600;
      this._creepPauseDuration = 300;

      // -- V7 wall-sliding (natural obstacle avoidance — no grid pathfinding) --
      // When a pursuit goal is behind a tree, the slime commits to sliding along
      // the trunk's surface (tangent to the press), reverses to the other side if
      // it stalls, and backs out if fully wedged. Organic, cheap, no path grid.
      this._slideDirX = 0; // committed tangent direction (unit)
      this._slideDirZ = 0;
      this._slideUntil = 0; // sim time the current slide commit expires
      this._slideStuckSince = 0; // sim time of the current no-progress streak (0 = none)
      this._slideSign = 0; // persistent per-slime side preference (1 | -1)
      this._slideBacking = false; // wedged — moving away from the obstacle
      this._slideBackUntil = 0;

      // -- V7 breadcrumb identity & conclusion memory --
      // Each suspicious search gets a unique crumb id (world._crumbCounter). When
      // a slime concludes a search (gives up / leaves suspicious), the id is
      // remembered, and propagation refuses to hand it the SAME crumb again —
      // otherwise a pair of slimes ping-pong one stale crumb forever (each re-
      // infects the other the moment one drops to unaware). Fresh events get
      // fresh ids, so new suspicions are always investigated.
      this._crumbId = 0; // id of the crumb currently being searched
      this._concludedCrumbs = []; // small LRU of crumb ids already searched

      // -- V7 search-goal progress (unreachable-crumb safety net) --
      this._searchMinDist = Infinity; // closest we've been to the current search goal
      this._searchStuckAt = 0; // sim time the goal stopped getting closer

      // -- V7 orbital explore (searching around the crumb, not a single sweep) --
      this._exploreAt = 0; // sim time the explore spiral began
      this._explorePhase = 0; // random starting angle of the spiral

      // -- Combat state machine --
      this._state = 'circle'; // circle | windup | tackle | cooldown
      this._stateUntil = 2000 + Math.random() * 4000; // sim time relative (fixed: was performance.now())
      this._tackleDuration = 400;
      this._tackleTargetX = 0;
      this._tackleTargetZ = 0;
      this._tackleStartX = 0;
      this._tackleStartZ = 0;
      this._tackleStartTime = 0;

      // -- Orbit --
      this._circleDir = Math.random() < 0.5 ? 1 : -1;
      this._orbitRadius = 2.0 + Math.random() * 3.0;
      this._circleWeight = 0.8 + Math.random() * 1.2;
      this._nextDirFlip = 2000 + Math.random() * 4000; // sim time relative (fixed: was performance.now())

      // -- Facing --
      this._nextLookTime = 1000 + Math.random() * 2000;
      var startAngle = Math.random() * Math.PI * 2;
      this._lookBiasX = Math.cos(startAngle);
      this._lookBiasZ = Math.sin(startAngle);
      this._facingX = this._lookBiasX;
      this._facingZ = this._lookBiasZ;

      // -- Wander noise (replaces sine wobble) --
      this._wanderNoise = 0;
      this._wanderTarget = 0;
      this._wanderTimer = 0;
      this._wanderBlockedAt = 0; // V7: sim time a wandering slime stopped covering ground
      this._wanderAnchorX = 0; // V7: last actual position that was a real move
      this._wanderAnchorZ = 0;

      // -- Idle pause (before orbit direction change) --
      this._isIdle = false;
      this._idleTimer = 0;

      // -- Wounding --
      this._soulLeakTimer = 0;
      this._deathSoulLeakTimer = 0;
      this._trailTimer = 0;
      this._ambientMoteTimer = Math.random() * 500;

      // -- Dying --
      this._dying = false;
      this._deathTimer = 0;
      this._killType = null;
      this._debugSteerX = 0;
      this._debugSteerZ = 0;
      this._debugFeelDirX = 0;
      this._debugFeelDirZ = 0;
      this._debugAvoidX = 0;
      this._debugAvoidZ = 0;
      this._avoidSmoothX = 0; // V7: damped avoidance — smooths the feeler push over frames
      this._avoidSmoothZ = 0;
    }

    // =========================================================================
    // MAIN UPDATE PIPELINE
    // =========================================================================
    update(delta) {
      if (this.destroyed || !this.game) return;

      // 1. Dying state — handle death slide, then explode
      if (this._dying) return void this._updateDying(delta);

      // 2. Distance culling
      var distToPlayer = Math.hypot(this.x - this.game.player.x, this.z - this.game.player.z);
      if (distToPlayer > 20) return;

      // 3. Wounding — interpolate speed, resistance, tackle duration by health ratio
      this._updateWounding(delta);

      // 4. Advance simulation time (all gameplay timers use _simTimeMs)
      this._simTimeMs += delta * (1000 / 60);

      // 5. Visual flash (uses performance.now())
      this._updateFlash();

      // 6. Knockback — if active, handle it and skip rest of AI
      if (this.isKnockedback) return void this._updateKnockback(delta);

      // Shared direction data used by perception, facing, combat, and steering
      var toPlayerX = this.game.player.x - this.x;
      var toPlayerZ = this.game.player.z - this.z;
      var playerDist = Math.hypot(toPlayerX, toPlayerZ) || 1;
      var toPlayerNormX = toPlayerX / playerDist;
      var toPlayerNormZ = toPlayerZ / playerDist;

      // 6b. Brain cadence (V7.3) — perception/LOS, combat, wander, and steering
      // run on a staggered schedule (AI_TICK_INTERVAL frames, offset per slime)
      // so the O(N²) neighbour scans and LOS rays spread across frames instead
      // of piling up every frame per enemy. Cheap integration (facing, velocity
      // easing, collision, knockback) still runs every frame, so nothing about
      // the motion reads choppy — decisions just age up to ~66ms.
      this._aiNextTick -= 1;
      var brainTick = this._aiNextTick <= 0;
      if (brainTick) this._aiNextTick = Config.ENEMY.AI_TICK_INTERVAL;
      if (brainTick) {
        // Cached neighbor list — reused by perception, steering, separation.
        // Stale by at most one brain interval; positions read live, so the
        // staleness is invisible.
        this._nearby = this.game.world.getNearbyEnemies(this.x, this.z, 1, this._nearbyScratch);

        // 7. Perception — detection state transitions, awareness propagation
        this._updatePerception(playerDist, toPlayerNormX, toPlayerNormZ);

        // 8. Suspicion phase timers — notice → look → creep
        this._updateSuspicionPhases(delta);

        // 11. Wander noise (replaces sine wobble — smooth, biased toward straight)
        this._updateWander();

        // 12. Orbit direction flip with idle pause
        if (!this._isIdle && this._simTimeMs >= this._nextDirFlip) {
          this._isIdle = true;
          this._idleTimer = 600 + Math.random() * 600;
        }
      }
      if (this._isIdle) {
        this._idleTimer -= delta * (1000 / 60);
        if (this._idleTimer <= 0) {
          this._circleDir *= -1;
          this._isIdle = false;
          this._nextDirFlip = this._simTimeMs + 2000 + Math.random() * 4000;
        }
      }

      // 10. Combat state machine (skipped while panicked). Brain-tick gated,
      // EXCEPT the tackle dash — it moves the body via a per-frame lerp and
      // must integrate every frame or the lunge would visibly step.
      if (this._detectionState !== 'panicked' && (brainTick || this._state === 'tackle')) {
        this._updateCombat(playerDist);
      }

      // 9. Facing — decoupled from movement direction (cheap — every frame)
      this._updateFacing(playerDist, toPlayerNormX, toPlayerNormZ);

      // 13. Steering & movement — integration every frame, steering on brain tick
      this._updateMovement(delta, playerDist, toPlayerNormX, toPlayerNormZ, brainTick);

      // 14. Fast-movement trail — slime leaves droplets when pursuing
      this._trailTimer += delta;
      if (this._trailTimer > 4 && (this._detectionState === 'alert' || this._detectionState === 'panicked')) {
        var vel = Math.hypot(this._moveVelX, this._moveVelZ);
        if (vel > 0.01) {
          this._trailTimer = 0;
          var backX = -(this._moveVelX / vel) * 0.015;
          var backZ = -(this._moveVelZ / vel) * 0.015;
          for (var i = 0; i < 2; i++) {
            this._spawnSoulParticle(this.x + (Math.random() - 0.5) * 0.3, this.z + (Math.random() - 0.5) * 0.3, {
              x: backX + (Math.random() - 0.5) * 0.004,
              z: backZ + (Math.random() - 0.5) * 0.004
            }, 500 + Math.random() * 400, 2 + Math.random() * 2, 0.2, -0.00005, false, {
              color: 0xeeeeff
            });
          }
        }
      }

      // 15. Ambient absorption motes (enemies too — all spirits breathe soul)
      this._ambientMoteTimer += delta;
      if (this._ambientMoteTimer > 500) {
        this._ambientMoteTimer = 0;
        var angle = Math.random() * Math.PI * 2;
        var dist = 2 + Math.random() * 2;
        var mx = this.x + Math.cos(angle) * dist;
        var mz = this.z + Math.sin(angle) * dist;
        var toEntityX = this.x - mx;
        var toEntityZ = this.z - mz;
        var td = Math.hypot(toEntityX, toEntityZ) || 1;
        var p = Particle.obtain(this.game, mx, mz, {
          velocity: {
            x: toEntityX / td * (0.001 + Math.random() * 0.002),
            z: toEntityZ / td * (0.001 + Math.random() * 0.002)
          },
          lifetime: 3000 + Math.random() * 2000,
          size: 1 + Math.random() * 2,
          color: 0xffffff,
          alpha: 0.2 + Math.random() * 0.2,
          gravity: 0,
          friction: 0.99,
          ambient: true,
          soulValue: 0
        });
        this.game.particles.push(p);
      }

      // 16. Visual idle wobble
      this.sprite.y = Math.sin(this._simTimeMs * 0.004) * 1.2;
    }

    // =========================================================================
    // SUB-UPDATES
    // =========================================================================

    // -- FOV check (pure) -- (V7: FOV + distance + LINE OF SIGHT. A tree between
    // the enemy and the player breaks sight exactly like it breaks movement —
    // the same blocking circles. You can't be spotted through a trunk, and you
    // CAN duck behind one to break an existing alert.)
    _isPlayerInFOV(dist, normX, normZ) {
      if (dist > Config.ENEMY.VISUAL_RANGE) return false;
      var dot = normX * this._facingX + normZ * this._facingZ;
      if (dot < Math.cos(Config.ENEMY.FOV_ANGLE / 2)) return false;
      return this.game.world.hasLineOfSight(this.x, this.z, this.game.player.x, this.game.player.z);
    }

    // -- Dying: corpse slide + gushing soul streak + explosion --
    _updateDying(delta) {
      var _Config$ATTACK_TYPES$;
      if (performance.now() >= this._deathTimer) {
        this.game.world.destroyEnemy(this);
        return;
      }
      var prevX = this.x;
      var prevZ = this.z;
      if (this.isKnockedback) {
        var newX = this.x + this.knockbackX * delta;
        var newZ = this.z + this.knockbackZ * delta;
        this.knockbackX *= Config.ENEMY.WOUNDING.DYING_RESISTANCE;
        this.knockbackZ *= Config.ENEMY.WOUNDING.DYING_RESISTANCE;
        if (Math.abs(this.knockbackX) < 0.01 && Math.abs(this.knockbackZ) < 0.01) {
          this.knockbackX = 0;
          this.knockbackZ = 0;
          this.isKnockedback = false;
        }
        this.game.world.moveEnemy(this, newX, newZ);
      }

      // Soul gush — dense splatter streak trailing the corpse slide
      var isPreciseKill = (_Config$ATTACK_TYPES$ = Config.ATTACK_TYPES[this._killType]) === null || _Config$ATTACK_TYPES$ === void 0 ? void 0 : _Config$ATTACK_TYPES$.PRECISE;
      this._deathSoulLeakTimer += delta * (1000 / 60);
      if (this._deathSoulLeakTimer > Config.ENEMY.WOUNDING.SOUL_LEAK_INTERVAL * (isPreciseKill ? 0.2 : 0.4)) {
        this._deathSoulLeakTimer = 0;
        var kbMag = Math.hypot(this.knockbackX, this.knockbackZ);
        var count = isPreciseKill ? 5 + Math.floor(Math.random() * 5) : 4 + Math.floor(Math.random() * 5);
        for (var i = 0; i < count; i++) {
          var px = prevX + (Math.random() - 0.5) * (isPreciseKill ? 0.5 : 0.8);
          var pz = prevZ + (Math.random() - 0.5) * (isPreciseKill ? 0.5 : 0.8);
          var vx = void 0,
            vz = void 0;
          if (kbMag > 0.01) {
            var oppX = -(this.knockbackX / kbMag);
            var oppZ = -(this.knockbackZ / kbMag);
            var spread = (Math.random() - 0.5) * (isPreciseKill ? 0.6 : 1.4);
            var ca = Math.cos(spread);
            var sa = Math.sin(spread);
            var speed = isPreciseKill ? 0.01 + Math.random() * 0.025 : 0.003 + Math.random() * 0.011;
            vx = (oppX * ca - oppZ * sa) * speed;
            vz = (oppX * sa + oppZ * ca) * speed;
          } else {
            vx = (Math.random() - 0.5) * (isPreciseKill ? 0.025 : 0.010);
            vz = (Math.random() - 0.5) * (isPreciseKill ? 0.025 : 0.010);
          }
          this._spawnSoulParticle(px, pz, {
            x: vx,
            z: vz
          }, isPreciseKill ? 2000 + Math.random() * 2000 : 1800 + Math.random() * 2200, isPreciseKill ? 7 + Math.random() * 7 : 5 + Math.random() * 5, 0.8 + Math.random() * 0.2, -0.0001 - Math.random() * 0.00015);
        }
      }
    }

    // -- Wounding: health ratio drives speed, resistance, tackle duration --
    _updateWounding(delta) {
      var healthRatio = this.health / this.maxHealth;
      // Base speed from wounding (full HP = 0.05, near death = MIN_SPEED)
      var baseSpeed = Config.ENEMY.WOUNDING.MIN_SPEED + (0.05 - Config.ENEMY.WOUNDING.MIN_SPEED) * healthRatio;
      // Agentic speed multiplier: slime moves slower when idle/patrolling,
      // faster when engaged in combat or fleeing (Tier 0: module constant,
      // was a per-frame object literal)
      var stateSpeedMult = STATE_SPEED_MULT[this._detectionState] || 0.5;
      this.speed = baseSpeed * stateSpeedMult;
      this.knockbackResistance = Config.ENEMY.WOUNDING.FULL_HP_RESISTANCE + (Config.ENEMY.WOUNDING.DYING_RESISTANCE - Config.ENEMY.WOUNDING.FULL_HP_RESISTANCE) * (1 - healthRatio);
      this._tackleDuration = Config.ENEMY.WOUNDING.FULL_HP_TACKLE_DURATION + (Config.ENEMY.WOUNDING.WOUNDED_TACKLE_DURATION - Config.ENEMY.WOUNDING.FULL_HP_TACKLE_DURATION) * (1 - healthRatio);

      // Soul leak — drops like blood, then expands + fades into mist
      this._soulLeakTimer += delta * (1000 / 60);
      if (healthRatio < 1 && this._soulLeakTimer > Config.ENEMY.WOUNDING.SOUL_LEAK_INTERVAL) {
        this._soulLeakTimer = 0;
        var dmg = 1 - healthRatio;
        var leakCount = 1 + Math.ceil(dmg * 3);
        for (var i = 0; i < leakCount; i++) {
          var angle = Math.random() * Math.PI * 2;
          var speed = 0.001 + Math.random() * 0.003;
          this._spawnSoulParticle(this.x + (Math.random() - 0.5) * 0.4, this.z + (Math.random() - 0.5) * 0.4, {
            x: Math.cos(angle) * speed,
            z: Math.sin(angle) * speed
          }, 800 + Math.random() * 800, 4 + dmg * 2 + Math.random() * 2, 0.5 + dmg * 0.4, 0.0003 + dmg * 0.0002, true);
        }
      }
    }

    // -- Shared soul particle spawner --
    _spawnSoulParticle(px, pz, vel, lifetime, size, alpha, gravity) {
      var expand = arguments.length > 7 && arguments[7] !== undefined ? arguments[7] : false;
      var extra = arguments.length > 8 && arguments[8] !== undefined ? arguments[8] : {};
      var p = Particle.obtain(this.game, px, pz, _objectSpread2({
        velocity: vel,
        lifetime,
        size,
        color: 0xffffff,
        alpha,
        gravity,
        scaleOverTime: !expand,
        expand
      }, extra));
      this.game.particles.push(p);
    }

    // -- Visual hit flash --
    _updateFlash() {
      if (!this._flashEnd) return;
      var wall = performance.now();
      if (wall >= this._flashEnd) {
        this.damageFilter.matrix = SLIME_IDENTITY_MAT;
        this._flashEnd = 0;
        if (this.sprite && this.sprite.filters && this.sprite.filters.includes(this.damageFilter)) {
          var remaining = this.sprite.filters.filter(f => f !== this.damageFilter);
          this.sprite.filters = remaining.length ? remaining : null;
        }
      }
    }

    // -- Knockback: resistance decay, movement --
    _updateKnockback(delta) {
      var newX = this.x + this.knockbackX * delta;
      var newZ = this.z + this.knockbackZ * delta;
      this.knockbackX *= this.knockbackResistance;
      this.knockbackZ *= this.knockbackResistance;
      if (Math.abs(this.knockbackX) < 0.01 && Math.abs(this.knockbackZ) < 0.01) {
        this.knockbackX = 0;
        this.knockbackZ = 0;
        this.isKnockedback = false;
      }
      this.game.world.moveEnemy(this, newX, newZ);
    }

    // -- Wander noise: Perlin-like smooth noise biased toward straight --
    // Most of the time the noise drifts toward 0 (straight movement).
    // Occasionally it picks a random target for a gentle, organic turn.
    _updateWander() {
      var sim = this._simTimeMs;
      if (sim >= this._wanderTimer) {
        if (Math.random() < 0.7) {
          this._wanderTarget *= -0.5;
        } else {
          this._wanderTarget = (Math.random() - 0.5) * 0.4;
        }
        this._wanderTimer = sim + 600 + Math.random() * 1400;
      }
      this._wanderNoise += (this._wanderTarget - this._wanderNoise) * 0.03;

      // V7 blocked-wander kick — a wandering slime that isn't actually covering
      // ground (pressed into a tree pocket / corridor corner) turns decisively
      // toward the most open direction instead of "moving nowhere" for the whole
      // wander window. Unaware only — during chase the slide and feelers own the
      // stuck handling. Tracks REAL position, not desired velocity (velocity stays
      // high even when collision pins the slime against a trunk).
      //
      // Intent gate: only kick when the slime has a wander heading it WANTS to
      // move along (`_wanderNoise` ~ 0 means it has drifted to a natural stop —
      // resting is allowed, we don't force a resting slime to walk).
      if (this._detectionState === 'unaware') {
        var moved = Math.hypot(this.x - this._wanderAnchorX, this.z - this._wanderAnchorZ);
        if (moved > 0.02) {
          this._wanderAnchorX = this.x;
          this._wanderAnchorZ = this.z;
          this._wanderBlockedAt = 0;
        } else if (this._wanderBlockedAt === 0) {
          this._wanderBlockedAt = sim;
        } else if (sim - this._wanderBlockedAt > 700 && Math.abs(this._wanderNoise) > 0.001) {
          // Wants to move but can't — find the most open direction and commit to
          // it (snap the turn so the escape is decisive) instead of pressing the
          // same tree or rolling a blind random the trees just push back on.
          var gap = this._findGapDirection();
          this._wanderNoise = gap;
          this._wanderTarget = gap;
          this._wanderTimer = sim + 300;
          this._wanderBlockedAt = 0;
        }
      }
    }

    // V7 gap scan — cast a long feeler along each of 12 world angles and return
    // the angle with the MOST open space (longest clear ray, or no hit at all).
    // The blocked-wander kick uses this so a slime sandwiched between trees turns
    // toward the gap and walks out instead of jittering against both trunks.
    _findGapDirection() {
      var len = Config.ENEMY.AVOID_FEEL_LEN * 2;
      var best = 0;
      var bestDist = -1;
      for (var i = 0; i < 12; i++) {
        var a = i / 12 * Math.PI * 2;
        var hit = this.game.world.raycastBlocking(this.x, this.z, this.x + Math.cos(a) * len, this.z + Math.sin(a) * len, this.radius + 0.15);
        var dist = hit ? hit.dist * len : Infinity;
        if (dist > bestDist) {
          bestDist = dist;
          best = a;
        }
      }
      return best;
    }

    // =========================================================================
    // PERCEPTION — detection states, FOV, awareness propagation
    // =========================================================================
    _updatePerception(distToPlayer, toPlayerNormX, toPlayerNormZ) {
      var sim = this._simTimeMs;
      var playerSeen = this._isPlayerInFOV(distToPlayer, toPlayerNormX, toPlayerNormZ);
      var playerClose = distToPlayer < Config.ENEMY.CLOSE_DETECT_RANGE;

      // Detection chain (first match wins)
      if (playerSeen) {
        // Biological reaction time (V7.3): a seen player doesn't register
        // instantly — the slime keeps its current behaviour until the reaction
        // window (REACTION_MIN..MAX ms) elapses, so walking past an unaware
        // slime reads as it simply not noticing you. Only when the window
        // closes does it snap alert and lock on.
        if (this._detectionState !== 'alert') {
          if (!this._reactionAt) {
            this._reactionAt = sim + Config.ENEMY.REACTION_MIN + Math.random() * (Config.ENEMY.REACTION_MAX - Config.ENEMY.REACTION_MIN);
          }
          if (sim >= this._reactionAt) {
            this._reactionAt = 0;
            this._setDetection('alert');
            this._setBreadcrumb(this.game.player.x, this.game.player.z, toPlayerNormX, toPlayerNormZ);
          }
        } else {
          // Already locked on — keep the last-known spot current
          this._setBreadcrumb(this.game.player.x, this.game.player.z, toPlayerNormX, toPlayerNormZ);
        }
      } else {
        // No visual stimulus — cancel any pending reaction
        this._reactionAt = 0;
        if (playerClose) {
          // Unseen but close — proximity sense with delay
          if (this._detectionState === 'unaware') {
            this._setDetection('sensing');
            this._sensingUntil = sim + Config.ENEMY.PROXIMITY_SUSPICION_DELAY;
          } else if (this._detectionState === 'sensing' && sim >= this._sensingUntil) {
            this._setDetection('suspicious');
            this._setBreadcrumb(this.game.player.x, this.game.player.z, toPlayerNormX, toPlayerNormZ);
            this._searchUntil = sim + Config.ENEMY.SEARCH_DURATION;
          }
        } else if (this._detectionState === 'sensing') {
          // Player left range — forget it
          this._setDetection('unaware');
        }
      }

      // State transitions (when player is not applying any detection pressure)
      if (!playerSeen && !playerClose) {
        if (this._detectionState === 'panicked') {
          if (sim >= this._panicEndTime) {
            this._setDetection('unaware');
          }
        } else if (this._detectionState === 'alert') {
          // LOS broke (V7) — breadcrumb = the player's last seen spot, heading =
          // the direction they were last seen from here. Not a magic save: the
          // enemy walks there, looks around, then sweeps past it before giving up.
          this._setDetection('suspicious');
          this._setBreadcrumb(this.game.player.x, this.game.player.z, toPlayerNormX, toPlayerNormZ);
          this._searchUntil = sim + Config.ENEMY.SEARCH_DURATION;
        } else if (this._detectionState === 'suspicious' && sim >= this._searchUntil) {
          this._setDetection('unaware');
        } else if (this._detectionState === 'suspicious' && this._visualDeathPanicAt > 0 && sim >= this._visualDeathPanicAt) {
          this._panicEndTime = sim + Config.ENEMY.PANIC_DURATION;
          this._dangerX = this._suspicionOriginX;
          this._dangerZ = this._suspicionOriginZ;
          this._setDetection('panicked');
        }
      }

      // Awareness propagation from nearby enemies
      var propR2 = Config.ENEMY.PROPAGATE_RADIUS ** 2;
      var panicR2 = Config.ENEMY.PROPAGATE_PANIC_RADIUS ** 2;
      var suspR2 = Config.ENEMY.PROPAGATE_SUSPICION_RADIUS ** 2;
      var _iterator = _createForOfIteratorHelper(this._nearby),
        _step;
      try {
        for (_iterator.s(); !(_step = _iterator.n()).done;) {
          var other = _step.value;
          if (other === this || other.destroyed) continue;
          var dx = other.x - this.x;
          var dz = other.z - this.z;
          var dsq = dx * dx + dz * dz;
          if (dsq < propR2 && other._detectionState === 'alert' && this._detectionState !== 'alert') {
            this._setDetection('alert');
            this._setBreadcrumb(this.game.player.x, this.game.player.z, toPlayerNormX, toPlayerNormZ);
            break;
          }
          if (dsq < panicR2 && other._detectionState === 'panicked' && this._detectionState !== 'panicked' && this._detectionState !== 'alert') {
            this._setDetection('panicked');
            this._dangerX = other._dangerX;
            this._dangerZ = other._dangerZ;
            this._panicEndTime = Math.max(this._panicEndTime, other._panicEndTime);
            break;
          }
          if (dsq < suspR2 && other._detectionState === 'suspicious' && (this._detectionState === 'unaware' || this._detectionState === 'sensing')) {
            // Don't re-investigate a crumb we already concluded — this is what let a
            // pair ping-pong one stale crumb forever (the cult circle).
            if (other._crumbId !== 0 && this._concludedCrumbs.includes(other._crumbId)) continue;
            this._setDetection('suspicious');
            this._setBreadcrumb(other._lastKnownX, other._lastKnownZ, other._lastKnownDirX, other._lastKnownDirZ, other._crumbId);
            this._searchUntil = sim + Config.ENEMY.SEARCH_DURATION;
            break;
          }
        }
      } catch (err) {
        _iterator.e(err);
      } finally {
        _iterator.f();
      }
    }

    // Clean detection state transition — clears stale timers and phases
    _setDetection(newState) {
      if (newState !== 'suspicious') {
        this._suspicionPhase = null;
        this._visualDeathPanicAt = 0;
        this._searchedBreadcrumb = false;
        this._searchStuckAt = 0;
        this._searchMinDist = Infinity;
        // Conclude the search: remember this crumb id so propagation never hands
        // it back to us (kills the infinite re-search loop between a pair).
        if (this._crumbId !== 0 && !this._concludedCrumbs.includes(this._crumbId)) {
          this._concludedCrumbs.push(this._crumbId);
          if (this._concludedCrumbs.length > 4) this._concludedCrumbs.shift();
        }
      }
      if (newState !== 'sensing') {
        this._sensingUntil = 0;
      }
      if (newState !== this._detectionState) {
        this._clearSlide(); // fresh pursuit — don't carry an old wall-slide across a state change
      }
      this._detectionState = newState;
    }

    // V7 breadcrumbs — every way an enemy learns "something happened HERE" funnels
    // through this. The breadcrumb IS the suspicious-search target (`_lastKnown`),
    // and `dir` is the heading the target was last seen going: when the enemy
    // reaches the spot and finds nothing, it sweeps PAST it along that heading
    // (the overshoot) before giving up. Same machinery for every source — a
    // LOS-break (player's last spot), an arrow origin, a death, a sound, or a
    // propagated tip — the breadcrumb is just a point + a heading. If no heading
    // is given, it defaults to enemy→breadcrumb (the way the enemy was already
    // looking).
    _setBreadcrumb(x, z, dirX, dirZ, crumbId) {
      this._lastKnownX = x;
      this._lastKnownZ = z;
      this._searchedBreadcrumb = false;
      this._searchMinDist = Infinity;
      this._searchStuckAt = 0;
      this._clearSlide();
      if (typeof crumbId === 'number' && crumbId > 0) {
        this._crumbId = crumbId; // propagated — inherit the source crumb's identity
      } else {
        this._crumbId = ++this.game.world._crumbCounter;
      }
      if (typeof dirX === 'number' && typeof dirZ === 'number' && (dirX !== 0 || dirZ !== 0)) {
        var d = Math.hypot(dirX, dirZ) || 1;
        this._lastKnownDirX = dirX / d;
        this._lastKnownDirZ = dirZ / d;
      } else {
        var dx = x - this.x;
        var dz = z - this.z;
        var _d = Math.hypot(dx, dz) || 1;
        this._lastKnownDirX = dx / _d;
        this._lastKnownDirZ = dz / _d;
      }
    }

    // -- Begin the orbital search around the current crumb (arrived, or gave up
    // trying to reach it). The slime spirals the area instead of marching off in
    // one fixed direction — which was the jitter source when that direction ran
    // into a tree.
    _beginExplore() {
      this._searchedBreadcrumb = true;
      this._exploreAt = this._simTimeMs;
      this._explorePhase = Math.random() * Math.PI * 2;
    }

    // -- V7 search goal: the breadcrumb itself, or — once exploring — a point on
    // a widening spiral around it. The spiral self-advances from sim time, so the
    // slime orbits and drifts outward: a natural search pattern.
    _searchGoal() {
      if (this._searchedBreadcrumb) {
        var t = (this._simTimeMs - this._exploreAt) * 0.001;
        var r = Math.min(Config.ENEMY.SEARCH_ORBIT_MAX, Config.ENEMY.SEARCH_ORBIT_MIN + t * Config.ENEMY.SEARCH_ORBIT_GROW);
        var a = this._explorePhase + this._simTimeMs * Config.ENEMY.SEARCH_ORBIT_SPEED;
        return {
          x: this._lastKnownX + Math.cos(a) * r,
          z: this._lastKnownZ + Math.sin(a) * r
        };
      }
      return {
        x: this._lastKnownX,
        z: this._lastKnownZ
      };
    }

    // -- V7 what this slime is pursuing right now (player / crumb / sweep). --
    // `has:false` states (unaware wander, panic flee) have no pursuit goal.
    _getGoal() {
      if (this._detectionState === 'alert') {
        return {
          x: this.game.player.x,
          z: this.game.player.z,
          has: true
        };
      }
      if (this._detectionState === 'suspicious') {
        var g = this._searchGoal();
        return {
          x: g.x,
          z: g.z,
          has: true
        };
      }
      return {
        x: 0,
        z: 0,
        has: false
      };
    }

    // =========================================================================
    // WALL-SLIDING — natural obstacle avoidance
    // =========================================================================
    _isSliding() {
      return this._slideUntil > this._simTimeMs;
    }
    _clearSlide() {
      this._slideUntil = 0;
      this._slideStuckSince = 0;
      this._slideBacking = false;
      this._slideBackUntil = 0;
    }

    // V7 light-obstacle avoidance — a fan of short feelers cast along the current
    // heading (straight, ±0.45, ±0.95 rad). Each that tags a tree pushes this
    // slime perpendicular to that feeler, AWAY from the trunk, weighted by how
    // close the hit is (and faded for the side feelers — they're a warning, not
    // the main line). This is the "dumb NPC" bit: it knows where the trees are
    // because it can see them, so it curves around a trunk instead of slamming
    // into it and only then sliding. Cheap: 5 rays × a tile-index bbox scan.
    _avoidBlockers(dirX, dirZ) {
      var len = Config.ENEMY.AVOID_FEEL_LEN;
      var speed = Math.hypot(dirX, dirZ) || 1;
      var ux = dirX / speed;
      var uz = dirZ / speed;
      var ax = 0;
      var az = 0;
      for (var i = -2; i <= 2; i++) {
        var ang = i * 0.45;
        var cos = Math.cos(ang);
        var sin = Math.sin(ang);
        var fx = ux * cos - uz * sin;
        var fz = ux * sin + uz * cos;
        // Warn when the BODY would graze the trunk, not just the centre line.
        var hit = this.game.world.raycastBlocking(this.x, this.z, this.x + fx * len, this.z + fz * len, this.radius + 0.15);
        if (!hit) continue;
        var prox = Math.max(0, 1 - hit.dist); // closer → bigger push
        var w = prox * prox * Config.ENEMY.AVOID_WEIGHT * (1 - Math.abs(ang) / 1.2);
        var tx = hit.cx - this.x;
        var tz = hit.cz - this.z;
        var td = Math.hypot(tx, tz) || 1;
        var nx = tx / td;
        var nz = tz / td;
        // Choose the perpendicular of this feeler that points AWAY from the tree.
        // Scalar math only — no per-ray object allocations (this runs 5x per
        // enemy per frame).
        var p1x = -fz,
          p1z = fx;
        var p2x = fz,
          p2z = -fx;
        var d1 = p1x * nx + p1z * nz;
        var d2 = p2x * nx + p2z * nz;
        var useP1 = d1 < d2;
        ax += (useP1 ? p1x : p2x) * w;
        az += (useP1 ? p1z : p2z) * w;
      }
      return {
        x: ax,
        z: az
      };
    }
    _setSlideTangent(ax, az) {
      // Tangent to the surface we're pressing into, on this slime's persistent
      // side preference. Each slime picks a side once (randomly) so a pack splits
      // around a trunk instead of all mirror-stepping identically.
      if (!this._slideSign) this._slideSign = Math.random() < 0.5 ? 1 : -1;
      this._slideDirX = -az * this._slideSign;
      this._slideDirZ = ax * this._slideSign;
      this._slideUntil = this._simTimeMs + Config.ENEMY.SLIDE_COMMIT_MS;
    }

    // Called every frame we're pressing into a blocker while the goal is hidden.
    // Commits a tangent on first contact; if we're stalled in place (no free
    // step ever lands), try the other side, then back out and re-approach.
    _handleSlide(ax, az) {
      var sim = this._simTimeMs;
      if (this._slideBacking) return;
      if (!this._isSliding()) {
        this._setSlideTangent(ax, az);
        this._slideStuckSince = 0;
        return;
      }
      if (this._slideStuckSince === 0) this._slideStuckSince = sim;
      var stuckFor = sim - this._slideStuckSince;
      if (stuckFor >= Config.ENEMY.SLIDE_BACKOFF_MS) {
        // Wedged — no free step for a while. Back away from the obstacle, then
        // the pursuit re-approaches fresh (possibly from another angle).
        this._slideBacking = true;
        this._slideBackUntil = sim + Config.ENEMY.SLIDE_BACKOUT_MS;
      } else if (stuckFor >= Config.ENEMY.SLIDE_REVERSE_MS) {
        // Stalled on this side — try around the other way.
        this._slideSign *= -1;
        this._setSlideTangent(ax, az);
        this._slideStuckSince = sim;
      }
    }

    // Where to steer while backing out of a wedge: away from the nearest trunk.
    _backoutTarget() {
      var near = this.game.world.getBlockingTilesNear(this.x, this.z, 2, this._blockScratch);
      if (!near.length) {
        return {
          x: this.x - this._slideDirX,
          z: this.z - this._slideDirZ
        };
      }
      var bx = 0,
        bz = 0,
        bestD = Infinity;
      var _iterator2 = _createForOfIteratorHelper(near),
        _step2;
      try {
        for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
          var e = _step2.value;
          var d = Math.hypot(e.tx - this.x, e.tz - this.z);
          if (d < bestD) {
            bestD = d;
            bx = e.tx;
            bz = e.tz;
          }
        }
      } catch (err) {
        _iterator2.e(err);
      } finally {
        _iterator2.f();
      }
      return {
        x: this.x - (bx - this.x),
        z: this.z - (bz - this.z)
      };
    }

    // -- Unreachable search-goal safety net: if a search goal isn't getting any
    // closer (trunk pocket the slide can't clear), recentre the search on the
    // area the slime CAN reach and explore it instead of pressing into the
    // obstacle forever. Skipped while actively sliding or already exploring —
    // rounding an obstacle and orbiting are both progress.
    _checkSearchStuck() {
      if (this._isSliding() || this._searchedBreadcrumb) return;
      var sim = this._simTimeMs;
      var g = this._searchGoal();
      var d = Math.hypot(g.x - this.x, g.z - this.z);
      if (d < this._searchMinDist - Config.ENEMY.SEARCH_MIN_PROGRESS) {
        this._searchMinDist = d;
        this._searchStuckAt = 0;
        return;
      }
      if (this._searchStuckAt === 0) {
        this._searchStuckAt = sim;
        return;
      }
      if (sim - this._searchStuckAt >= Config.ENEMY.SEARCH_STUCK_TIMEOUT) {
        // Can't reach the spot — search around here instead (same crumb event).
        this._lastKnownX = this.x;
        this._lastKnownZ = this.z;
        this._beginExplore();
      }
    }

    // =========================================================================
    // SUSPICION PHASES — notice → look → creep (arrow near-miss response)
    // =========================================================================
    _updateSuspicionPhases(delta) {
      if (this._detectionState !== 'suspicious') return;

      // Unreachable-goal guard — creep / phaseless (LOS-break) searches actually
      // advance toward the goal, so they can stall; notice/look are frozen or
      // slow-scanning by design and never run the stuck check.
      if (this._suspicionPhase === 'creep' || !this._suspicionPhase) {
        this._checkSearchStuck();
      }
      if (!this._suspicionPhase) return;
      var sim = this._simTimeMs;
      var elapsed = sim - this._suspicionPhaseStart;
      if (this._suspicionPhase === 'notice' && elapsed > 400 + (this._noticeScanBias * 200 + 200)) {
        this._suspicionPhase = 'look';
        this._suspicionPhaseStart = sim;
      } else if (this._suspicionPhase === 'look' && elapsed > 700 + Math.random() * 400) {
        this._suspicionPhase = 'creep';
        this._suspicionPhaseStart = sim;
        this._creepPauseTimer = 0;
        this._creepPauseInterval = 400 + Math.random() * 300;
        this._creepPauseDuration = 200 + Math.random() * 200;
      }
      if (this._suspicionPhase === 'creep') {
        this._creepPauseTimer += delta * (1000 / 60);
      }
    }

    // =========================================================================
    // FACING — decoupled from movement, communicates intent
    // =========================================================================
    _updateFacing(distToPlayer, toPlayerNormX, toPlayerNormZ) {
      if (this._detectionState === 'alert') {
        this._facingX += (toPlayerNormX - this._facingX) * 0.2;
        this._facingZ += (toPlayerNormZ - this._facingZ) * 0.2;
        var flen = Math.hypot(this._facingX, this._facingZ) || 1;
        this._facingX /= flen;
        this._facingZ /= flen;
      } else if (this._detectionState === 'panicked') {
        var dx = this.x - this._dangerX;
        var dz = this.z - this._dangerZ;
        var d = Math.hypot(dx, dz) || 1;
        var fleeX = dx / d;
        var fleeZ = dz / d;
        this._facingX += (fleeX - this._facingX) * 0.2;
        this._facingZ += (fleeZ - this._facingZ) * 0.2;
        var _flen = Math.hypot(this._facingX, this._facingZ) || 1;
        this._facingX /= _flen;
        this._facingZ /= _flen;
      } else if (this._detectionState === 'suspicious') {
        this._updateFacingSuspicious();
      } else {
        this._updateFacingUnaware();
      }

      // Apply to sprite
      this.facingDirection = this._facingX > 0 ? 'right' : 'left';
    }
    _updateFacingSuspicious() {
      if (this._suspicionPhase === 'notice') {
        // Frozen — fearful scanning along projectile trajectory
        var dx = this._suspicionSeenX - this.x;
        var dz = this._suspicionSeenZ - this.z;
        var d = Math.hypot(dx, dz) || 1;
        var scanT = this._simTimeMs * 0.003;
        this._noticeScanBias = Math.sin(scanT) * 0.15 + Math.sin(scanT * 0.7 + 1.3) * 0.1;
        var perpX = -dz / d;
        var perpZ = dx / d;
        this._facingX = dx / d + perpX * this._noticeScanBias;
        this._facingZ = dz / d + perpZ * this._noticeScanBias;
        var flen = Math.hypot(this._facingX, this._facingZ) || 1;
        this._facingX /= flen;
        this._facingZ /= flen;
      } else if (this._suspicionPhase === 'look') {
        // Slowly turn from seen → origin with nervous wobble
        var elapsed = this._simTimeMs - this._suspicionPhaseStart;
        var t = Math.min(1, elapsed / (700 + Math.random() * 400));
        var seenX = this._suspicionSeenX - this.x;
        var seenZ = this._suspicionSeenZ - this.z;
        var seenLen = Math.hypot(seenX, seenZ) || 1;
        var originX = this._suspicionOriginX - this.x;
        var originZ = this._suspicionOriginZ - this.z;
        var originLen = Math.hypot(originX, originZ) || 1;
        this._facingX = seenX / seenLen * (1 - t) + originX / originLen * t;
        this._facingZ = seenZ / seenLen * (1 - t) + originZ / originLen * t;
        var wobble = Math.sin(this._simTimeMs * 0.005) * 0.06 * (1 - t);
        var _perpX = -this._facingZ;
        var _perpZ = this._facingX;
        this._facingX += _perpX * wobble;
        this._facingZ += _perpZ * wobble;
        var _flen2 = Math.hypot(this._facingX, this._facingZ) || 1;
        this._facingX /= _flen2;
        this._facingZ /= _flen2;
      } else {
        // Default suspicious / creep — face last known, lerped smoothly
        var _dx = this._lastKnownX - this.x;
        var _dz = this._lastKnownZ - this.z;
        var _d2 = Math.hypot(_dx, _dz) || 1;
        var targetX = _dx / _d2;
        var targetZ = _dz / _d2;
        this._facingX += (targetX - this._facingX) * 0.15;
        this._facingZ += (targetZ - this._facingZ) * 0.15;
        var glance = Math.sin(this._simTimeMs * 0.002) * 0.08;
        var _perpX2 = -this._facingZ;
        var _perpZ2 = this._facingX;
        this._facingX += _perpX2 * glance;
        this._facingZ += _perpZ2 * glance;
        var _flen3 = Math.hypot(this._facingX, this._facingZ) || 1;
        this._facingX /= _flen3;
        this._facingZ /= _flen3;
      }
    }
    _updateFacingUnaware() {
      // Pick a new look target periodically
      if (this._simTimeMs >= this._nextLookTime) {
        var angle = Math.random() * Math.PI * 2;
        // Occasionally glance toward a nearby slime (watch each other's back)
        if (Math.random() < 0.3) {
          var bestD = Infinity,
            bestX = 1,
            bestZ = 0;
          var _iterator3 = _createForOfIteratorHelper(this._nearby),
            _step3;
          try {
            for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
              var other = _step3.value;
              if (other === this) continue;
              var dx = other.x - this.x,
                dz = other.z - this.z;
              var d = dx * dx + dz * dz;
              if (d < bestD) {
                bestD = d;
                bestX = dx;
                bestZ = dz;
              }
            }
          } catch (err) {
            _iterator3.e(err);
          } finally {
            _iterator3.f();
          }
          if (bestD < Infinity && bestD > 0.25) {
            angle = Math.atan2(bestZ, bestX) + (Math.random() - 0.5) * 0.8;
          }
        }
        this._lookBiasX = Math.cos(angle);
        this._lookBiasZ = Math.sin(angle);
        this._nextLookTime = this._simTimeMs + 1500 + Math.random() * 3000;
      }
      // Smoothly lerp facing toward look target
      this._facingX += (this._lookBiasX - this._facingX) * 0.06;
      this._facingZ += (this._lookBiasZ - this._facingZ) * 0.06;
      var flen = Math.hypot(this._facingX, this._facingZ) || 1;
      this._facingX /= flen;
      this._facingZ /= flen;
    }

    // =========================================================================
    // COMBAT — circle → windup → tackle → cooldown
    // =========================================================================
    _updateCombat(distToPlayer) {
      var sim = this._simTimeMs;
      if (this._state === 'circle') {
        if (sim >= this._stateUntil && distToPlayer > 0.5 && distToPlayer < 8 && this._detectionState === 'alert') {
          this._state = 'windup';
          this._stateUntil = sim + 200;
        }
        // Anti-clustering: flip direction if another same-direction enemy is close
        var _iterator4 = _createForOfIteratorHelper(this._nearby),
          _step4;
        try {
          for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
            var other = _step4.value;
            if (other === this || other._circleDir !== this._circleDir) continue;
            var dx = other.x - this.x,
              dz = other.z - this.z;
            if (dx * dx + dz * dz < (this._orbitRadius * 0.6) ** 2) {
              this._circleDir *= -1;
              this._nextDirFlip = sim + 2000 + Math.random() * 2000;
              break;
            }
          }
        } catch (err) {
          _iterator4.e(err);
        } finally {
          _iterator4.f();
        }
      } else if (this._state === 'windup') {
        if (sim >= this._stateUntil) {
          if (distToPlayer > 8 || this.game.player.isDead) {
            this._state = 'cooldown';
            this._stateUntil = sim + 400 + Math.random() * 400;
            return;
          }
          this._tackleTargetX = this.game.player.x;
          this._tackleTargetZ = this.game.player.z;
          this._tackleStartX = this.x;
          this._tackleStartZ = this.z;
          this._tackleStartTime = sim;
          this._state = 'tackle';
        }
        // Windup is stationary — return to skip steering
        return;
      } else if (this._state === 'tackle') {
        var elapsed = sim - this._tackleStartTime;
        var progress = Math.min(elapsed / this._tackleDuration, 1);
        var eased = progress < 0.5 ? 2 * progress * progress : 1 - Math.pow(-2 * progress + 2, 2) / 2;
        var newX = this._tackleStartX + (this._tackleTargetX - this._tackleStartX) * eased;
        var newZ = this._tackleStartZ + (this._tackleTargetZ - this._tackleStartZ) * eased;
        this.game.world.moveEnemy(this, newX, newZ);
        if (progress >= 1) {
          var landDist = Math.hypot(this.x - this.game.player.x, this.z - this.game.player.z);
          if (landDist < this.attackRange && !this._hitPlayerThisPass) {
            var dirX = this.x - this.game.player.x;
            var dirZ = this.z - this.game.player.z;
            var d = Math.hypot(dirX, dirZ) || 1;
            this.game.player.takeDamage(this.attackDamage, dirX / d, dirZ / d);
            this._hitPlayerThisPass = true;
          }
          this._state = 'cooldown';
          this._stateUntil = sim + 800 + Math.random() * 400;
        }
        return;
      } else if (this._state === 'cooldown') {
        if (sim >= this._stateUntil) {
          this._state = 'circle';
          this._stateUntil = sim + 400 + Math.random() * 1000;
        }
      }
    }

    // -- Acceleration base rates vary by detection state (relaxed → urgent) --
    // Tier 0: module constant, was a per-frame object literal
    _getAcceleration() {
      return ACCEL_RATES[this._detectionState] || 0.12;
    }

    // =========================================================================
    // STEERING & MOVEMENT — vector-weighted sum (replaces 16-bin scoring)
    // =========================================================================
    _updateMovement(delta, distToPlayer, toPlayerNormX, toPlayerNormZ, brainTick) {
      // Determine desired displacement for this frame
      var desiredX = 0;
      var desiredZ = 0;
      var len = 0;
      var frozen = this._state === 'windup' || this._state === 'tackle' || this._detectionState === 'suspicious' && this._suspicionPhase === 'notice';
      if (!frozen) {
        // Steering only recomputes on brain ticks; between them the cached unit
        // direction is rescaled with the current speed, so wounding slowdowns
        // stay responsive while direction changes ease in via the velocity damp.
        if (brainTick) {
          var steer = this._accumulateBehavior(delta, distToPlayer, toPlayerNormX, toPlayerNormZ);
          this._debugSteerX = steer.dirX;
          this._debugSteerZ = steer.dirZ;
          var sl = Math.hypot(steer.dirX, steer.dirZ);
          if (sl >= 0.005) {
            this._cachedDirX = steer.dirX / sl;
            this._cachedDirZ = steer.dirZ / sl;
          } else {
            this._cachedDirX = 0;
            this._cachedDirZ = 0;
          }
        }
        if (this._cachedDirX !== 0 || this._cachedDirZ !== 0) {
          desiredX = this._cachedDirX * this.speed * delta;
          desiredZ = this._cachedDirZ * this.speed * delta;
          len = this.speed * delta;
        }
      }

      // Detect braking: desired is near-zero, or direction is reversing (dot product negative)
      var baseRate = this._getAcceleration();
      var curLen = Math.hypot(this._moveVelX, this._moveVelZ);
      var isBraking = curLen > 0.001 && (len < 0.005 || desiredX * this._moveVelX + desiredZ * this._moveVelZ < 0);
      // Double rate on brake so stopping is decisive, never > 0.95
      var rate = isBraking ? Math.min(baseRate * 2.5, 0.95) : baseRate;
      this._moveVelX += (desiredX - this._moveVelX) * rate;
      this._moveVelZ += (desiredZ - this._moveVelZ) * rate;

      // Clamp velocity to max speed (prevent overshoot)
      var maxSpeed = this.speed * delta;
      var velLen = Math.hypot(this._moveVelX, this._moveVelZ);
      if (velLen > maxSpeed) {
        this._moveVelX = this._moveVelX / velLen * maxSpeed;
        this._moveVelZ = this._moveVelZ / velLen * maxSpeed;
      }

      // Dead zone: snap to zero to eliminate the barely-moving tail
      if (Math.abs(this._moveVelX) < 0.0005 && Math.abs(this._moveVelZ) < 0.0005) return;
      var newX = this.x + this._moveVelX;
      var newZ = this.z + this._moveVelZ;

      // Collision slide — V7 wall-sliding: when the pursuit goal is hidden behind
      // a blocker and we press into it, COMMIT to sliding along its surface (the
      // tangent, from _accumulateBehavior) instead of re-seeking into the trunk
      // every frame (which vibrates/sticks). Once the goal is visible again we
      // clear the slide and resume straight pursuit. Natural, no path grid.
      // The goal + LOS check only refresh on brain ticks (V7.3) — the cached
      // values age ≤66ms, invisible at these speeds, and kill the per-frame
      // {x,z,has} object + LOS ray.
      if (brainTick) {
        this._cachedGoal = this._getGoal();
        this._goalVisible = this._cachedGoal.has && this.game.world.hasLineOfSight(this.x, this.z, this._cachedGoal.x, this._cachedGoal.z);
      }
      var normX = velLen > 0 ? this._moveVelX / velLen : 0;
      var normZ = velLen > 0 ? this._moveVelZ / velLen : 0;
      var goal = this._cachedGoal;
      var goalVisible = this._goalVisible;
      if (goalVisible) {
        this._clearSlide();
      } else if (goal.has && this.checkCollision(newX, newZ)) {
        this._handleSlide(normX, normZ);
        var slideResult = this._trySlide(newX, newZ, normX, normZ, delta);
        newX = slideResult.x;
        newZ = slideResult.z;
      } else if (this._isSliding()) {
        if (this._slideBacking) {
          if (this._simTimeMs >= this._slideBackUntil) this._clearSlide();
        } else {
          this._slideStuckSince = 0; // a free step along the wall = progress
        }
      }

      // Separation push if still colliding
      if (this.checkCollision(newX, newZ)) {
        var push = this._computeSeparation();
        newX += push.x;
        newZ += push.z;
      }

      // Player proximity guard (non-cooldown states)
      if (this._state !== 'cooldown') {
        var pdx = newX - this.game.player.x;
        var pdz = newZ - this.game.player.z;
        var minDist = this.radius + Config.PLAYER.HITBOX_WIDTH / Config.TILE.WIDTH / 2;
        if (pdx * pdx + pdz * pdz < minDist * minDist) return;
      }
      this.game.world.moveEnemy(this, newX, newZ);
    }

    // -- Accumulate behavioral weights into a single direction vector --
    _accumulateBehavior(delta, distToPlayer, toPlayerNormX, toPlayerNormZ) {
      var dirX = 0;
      var dirZ = 0;
      var nearby = this._nearby;

      // V7 wall-sliding state — while committed to a slide, pursuit steers along
      // the trunk's tangent instead of into it; while backing out of a wedge it
      // steers away from the nearest trunk.
      var sliding = this._isSliding();
      var backing = this._slideBacking;
      var slideTarget = {
        x: this.x + this._slideDirX,
        z: this.z + this._slideDirZ
      };
      var backTarget = backing ? this._backoutTarget() : null;
      var steer = (tx, tz, w) => {
        var gx = tx - this.x;
        var gz = tz - this.z;
        var gl = Math.hypot(gx, gz) || 1;
        dirX += gx / gl * w;
        dirZ += gz / gl * w;
      };

      // Seek player (alert only)
      if (this._detectionState === 'alert' && this._state !== 'cooldown') {
        var seekWeight = Math.max(Math.min(distToPlayer / 3, 1), 0.3);
        if (backing) steer(backTarget.x, backTarget.z, Config.ENEMY.SLIDE_WEIGHT);else if (sliding) steer(slideTarget.x, slideTarget.z, Math.max(seekWeight, Config.ENEMY.SLIDE_WEIGHT));else steer(this.game.player.x, this.game.player.z, seekWeight);
      }

      // Seek last known (suspicious) — V7 breadcrumbs: `_lastKnown` is the crumb,
      // `_lastKnownDir` its heading. Walk to the spot (with creep pauses — that's
      // the "look around"), and once actually arrived, sweep PAST it along the
      // heading the target was last seen going. If still nothing when the search
      // expires, give up. Applies to every suspicious source the same way — a
      // LOS-break, an arrow origin, a death, a sound, or a propagated tip.
      if (this._detectionState === 'suspicious') {
        var sGoal = this._searchGoal();
        var arriveX = sGoal.x - this.x;
        var arriveZ = sGoal.z - this.z;
        var toLastDist = Math.hypot(arriveX, arriveZ) || 1;
        if ((this._suspicionPhase === 'creep' || !this._suspicionPhase) && !this._searchedBreadcrumb && toLastDist < Config.ENEMY.SEARCH_ARRIVE_RADIUS) {
          this._beginExplore();
        }
        var suspectWeight = 0;
        if (this._suspicionPhase === 'creep') {
          var cyclePos = this._creepPauseTimer % (this._creepPauseInterval + this._creepPauseDuration);
          var isPaused = cyclePos > this._creepPauseInterval;
          if (!isPaused) suspectWeight = 0.25;
        } else if (this._suspicionPhase === 'look') {
          var elapsed = this._simTimeMs - this._suspicionPhaseStart;
          var t = Math.min(1, elapsed / (700 + Math.random() * 400));
          suspectWeight = t * 0.12;
        } else {
          suspectWeight = 0.5;
        }
        if (backing) {
          steer(backTarget.x, backTarget.z, Config.ENEMY.SLIDE_WEIGHT);
        } else if (sliding) {
          steer(slideTarget.x, slideTarget.z, Config.ENEMY.SLIDE_WEIGHT);
        } else {
          var g = this._searchGoal();
          steer(g.x, g.z, suspectWeight);
        }
      }

      // Cooldown retreat
      if (this._detectionState === 'alert' && this._state === 'cooldown') {
        dirX += -toPlayerNormX * 0.8;
        dirZ += -toPlayerNormZ * 0.8;
      }

      // Panic flee + scatter
      if (this._detectionState === 'panicked') {
        var fromDangerX = this.x - this._dangerX;
        var fromDangerZ = this.z - this._dangerZ;
        var fromDangerDist = Math.hypot(fromDangerX, fromDangerZ) || 1;
        var fleeX = fromDangerX / fromDangerDist;
        var fleeZ = fromDangerZ / fromDangerDist;
        dirX += fleeX * 1.2;
        dirZ += fleeZ * 1.2;
        var perpX = -fleeZ * this._circleDir;
        var perpZ = fleeX * this._circleDir;
        dirX += perpX * 0.6;
        dirZ += perpZ * 0.6;
      }

      // Orbit tangent (alert only — unaware slimes don't know where the player is)
      if (this._detectionState === 'alert' && !this._isIdle && this._state !== 'cooldown') {
        var tangX = -toPlayerNormZ * this._circleDir;
        var tangZ = toPlayerNormX * this._circleDir;
        var distFactor = Math.max(0, 1 - Math.abs(distToPlayer - this._orbitRadius) / this._orbitRadius);
        var orbitWeight = 0.3 + this._circleWeight * distFactor;
        dirX += tangX * orbitWeight;
        dirZ += tangZ * orbitWeight;
      }

      // Outward push (alert only — unaware slimes don't know where the player is)
      if (this._detectionState === 'alert' && !this._isIdle && distToPlayer < this._orbitRadius * 0.6) {
        var pushWeight = (1 - distToPlayer / (this._orbitRadius * 0.6)) * 0.6;
        dirX += -toPlayerNormX * pushWeight;
        dirZ += -toPlayerNormZ * pushWeight;
      }

      // Enemy avoidance (85% perpendicular + 15% direct away)
      // Social cohesion: gentle pull toward nearby slimes (forms loose groups naturally)
      // Strongest at ~2 tiles, fades to zero at 5 tiles, suppressed during combat pursuit
      var inCombat = this._detectionState === 'alert' && this._state !== 'cooldown';
      var avgX = 0,
        avgZ = 0,
        count = 0;
      // Separation: push apart when overlapping. Cohesion accumulates in the SAME
      // pass — one scan over `nearby` instead of two (this runs per enemy per
      // frame; at packed density `nearby` is ~every enemy, so halving the passes
      // matters).
      var _iterator5 = _createForOfIteratorHelper(nearby),
        _step5;
      try {
        for (_iterator5.s(); !(_step5 = _iterator5.n()).done;) {
          var other = _step5.value;
          if (other === this) continue;
          var dx = this.x - other.x;
          var dz = this.z - other.z;
          var dsq = dx * dx + dz * dz;
          if (dsq < 4) {
            var d = Math.sqrt(dsq) || 0.001;
            var strength = (1 - d / 2) * 2;
            var _perpX3 = -dz / d;
            var _perpZ3 = dx / d;
            dirX += (_perpX3 * 0.85 + dx / d * 0.15) * strength;
            dirZ += (_perpZ3 * 0.85 + dz / d * 0.15) * strength;
          }
          if (!inCombat && dsq > 0.25 && dsq < 25) {
            avgX += other.x;
            avgZ += other.z;
            count++;
          }
        }
      } catch (err) {
        _iterator5.e(err);
      } finally {
        _iterator5.f();
      }
      if (!inCombat && count > 0) {
        var toGroupX = avgX / count - this.x;
        var toGroupZ = avgZ / count - this.z;
        var groupDist = Math.hypot(toGroupX, toGroupZ) || 1;
        dirX += toGroupX / groupDist * 0.12;
        dirZ += toGroupZ / groupDist * 0.12;
      }

      // Wander noise — base direction (primary for unaware) + perturbs existing direction
      if (Math.abs(this._wanderNoise) > 0.001) {
        var wanderX = Math.cos(this._wanderNoise);
        var wanderZ = Math.sin(this._wanderNoise);
        dirX += wanderX * 0.2;
        dirZ += wanderZ * 0.2;
        var rotX = dirX * wanderX - dirZ * wanderZ;
        var rotZ = dirZ * wanderX + dirX * wanderZ;
        dirX = dirX * 0.85 + rotX * 0.15;
        dirZ = dirZ * 0.85 + rotZ * 0.15;
      }

      // V7 light-obstacle avoidance — proactive feelers layered over the net
      // heading ("I can see the tree, so I go around it"). Runs AFTER the wander
      // term so UNAWARE slimes steer around trees too — that's what lets them
      // flow down a corridor instead of pressing into a side trunk and freezing
      // (previously the feelers ran before wander, so an unaware slime's heading
      // was wrong and avoidance never fired for them). Skipped while committed to
      // a wall-slide: the tangent IS the plan there.
      this._debugFeelDirX = 0;
      this._debugFeelDirZ = 0;
      this._debugAvoidX = 0;
      this._debugAvoidZ = 0;
      if (!this._isSliding() && (this._detectionState === 'alert' || this._detectionState === 'suspicious' || this._detectionState === 'panicked' || this._detectionState === 'unaware' || this._detectionState === 'sensing')) {
        this._debugFeelDirX = dirX;
        this._debugFeelDirZ = dirZ;
        var av = this._avoidBlockers(dirX, dirZ);
        // Damped avoidance — a raw feeler push can flip SIGN every frame when
        // sandwiched between trees (left tree and right tree both pushing), which
        // reads as jitter. Smoothing it over frames plus a deadband for the
        // near-zero result lets the slime settle into a stable slide along the
        // gap instead of vibrating against both trunks.
        this._avoidSmoothX += (av.x - this._avoidSmoothX) * 0.4;
        this._avoidSmoothZ += (av.z - this._avoidSmoothZ) * 0.4;
        var smag = Math.hypot(this._avoidSmoothX, this._avoidSmoothZ);
        this._debugAvoidX = smag > 0.04 ? this._avoidSmoothX : 0;
        this._debugAvoidZ = smag > 0.04 ? this._avoidSmoothZ : 0;
        if (smag > 0.04) {
          dirX += this._avoidSmoothX;
          dirZ += this._avoidSmoothZ;
        }
      } else {
        this._avoidSmoothX = 0;
        this._avoidSmoothZ = 0;
      }
      return {
        dirX,
        dirZ
      };
    }

    // -- Slide to nearest valid direction when blocked --
    _trySlide(newX, newZ, desiredX, desiredZ, delta) {
      // Tier 0: sorts a per-call scratch copy (SLIDE_SCRATCH), never the shared
      // module SLIDE_DIRECTIONS — same comparator, same result, no aliasing.
      var directions = SLIDE_SCRATCH;
      directions.length = 0;
      for (var i = 0; i < SLIDE_DIRECTIONS.length; i++) directions.push(SLIDE_DIRECTIONS[i]);
      directions.sort((a, b) => b.x * desiredX + b.z * desiredZ - (a.x * desiredX + a.z * desiredZ));
      for (var _i = 0, _directions = directions; _i < _directions.length; _i++) {
        var dir = _directions[_i];
        var tx = this.x + dir.x * this.speed * delta * 0.5;
        var tz = this.z + dir.z * this.speed * delta * 0.5;
        if (!this.checkCollision(tx, tz)) return {
          x: tx,
          z: tz
        };
      }
      return {
        x: newX,
        z: newZ
      };
    }

    // -- Separation push when stuck on enemies --
    _computeSeparation() {
      var pushX = 0;
      var pushZ = 0;
      var nearby = this._nearby;
      var _iterator6 = _createForOfIteratorHelper(nearby),
        _step6;
      try {
        for (_iterator6.s(); !(_step6 = _iterator6.n()).done;) {
          var other = _step6.value;
          if (other === this) continue;
          var dx = this.x - other.x;
          var dz = this.z - other.z;
          var distSq = dx * dx + dz * dz;
          var otherRadius = typeof other.radius === 'number' ? other.radius : Config.ENEMY.HITBOX_RADIUS;
          var minDist = this.radius + otherRadius;
          if (distSq < minDist * minDist) {
            var d = Math.sqrt(distSq) || 0.0001;
            var overlap = minDist - d;
            pushX += dx / d * overlap * Config.ENEMY.SEPARATION_FORCE;
            pushZ += dz / d * overlap * Config.ENEMY.SEPARATION_FORCE;
          }
        }
      } catch (err) {
        _iterator6.e(err);
      } finally {
        _iterator6.f();
      }
      return {
        x: pushX,
        z: pushZ
      };
    }

    // =========================================================================
    // COLLISION
    // =========================================================================
    checkCollision(newX, newZ) {
      // V7: blocking world objects (trees) block enemies too — the same circles
      // the player collides with. Trees join the player/enemy checks so the AI's
      // existing slide/separation routes around a trunk instead of pressing into
      // it (moveEnemy is still the guaranteed net for knockback/tackle paths).
      var _iterator7 = _createForOfIteratorHelper(this.game.world.getBlockingTilesNear(newX, newZ, this.radius + 0.5, this._blockScratch)),
        _step7;
      try {
        for (_iterator7.s(); !(_step7 = _iterator7.n()).done;) {
          var e = _step7.value;
          var dx = newX - e.tx;
          var dz = newZ - e.tz;
          if (dx * dx + dz * dz < (this.radius + e.radius) ** 2) return true;
        }
      } catch (err) {
        _iterator7.e(err);
      } finally {
        _iterator7.f();
      }
      var pdx = newX - this.game.player.x;
      var pdz = newZ - this.game.player.z;
      var playerMin = this.radius + Config.PLAYER.HITBOX_WIDTH / Config.TILE.WIDTH / 2;
      if (pdx * pdx + pdz * pdz < playerMin * playerMin) return true;

      // Only enemies in neighbouring chunks can possibly collide (collision
      // radius is < 1 world unit; a chunk is 16). The chunk index replaces the
      // previous O(N) scan over every live enemy — same result, bounded work.
      var chunkRadius = Math.ceil((this.radius * 2 + 2) / this.game.world.chunkSize) || 1;
      var _iterator8 = _createForOfIteratorHelper(this.game.world.getNearbyEnemies(newX, newZ, chunkRadius, this._collideScratch)),
        _step8;
      try {
        for (_iterator8.s(); !(_step8 = _iterator8.n()).done;) {
          var enemy = _step8.value;
          if (enemy === this) continue;
          var _dx2 = newX - enemy.x;
          var _dz2 = newZ - enemy.z;
          var otherR = typeof enemy.radius === 'number' ? enemy.radius : Config.ENEMY.HITBOX_RADIUS;
          if (_dx2 * _dx2 + _dz2 * _dz2 < (this.radius + otherR) ** 2) return true;
        }
      } catch (err) {
        _iterator8.e(err);
      } finally {
        _iterator8.f();
      }
      return false;
    }

    // =========================================================================
    // DEBUG OVERLAY
    // =========================================================================
    _renderDebug() {
      var cx = Config.TILE.WIDTH;
      var cy = Config.TILE.HEIGHT;

      // Hitbox ellipse (accurate isometric projection of world-space collision radius)
      this._hitboxGraph.clear();

      // AI debug overlay (FOV + look arrow + state label)
      if (this._debugGraph) {
        this._debugGraph.clear();
        var fovHalf = Config.ENEMY.FOV_ANGLE / 2;
        var range = Config.ENEMY.VISUAL_RANGE;
        var arcSteps = 16;
        this._debugGraph.moveTo(0, 0);
        for (var i = 0; i <= arcSteps; i++) {
          var angle = i / arcSteps * fovHalf * 2 - fovHalf;
          var cosA = Math.cos(angle);
          var sinA = Math.sin(angle);
          var wx = this._facingX * cosA - this._facingZ * sinA;
          var wz = this._facingX * sinA + this._facingZ * cosA;
          this._debugGraph.lineTo((wx - wz) * range * cx / 2, (wx + wz) * range * cy / 2);
        }
        this._debugGraph.closePath();
        this._debugGraph.fill({
          color: 0x8888ff,
          alpha: 0.2
        });
        this._debugGraph.stroke({
          width: 1,
          color: 0x8888ff,
          alpha: 0.6
        });
        // V7 line-of-sight debug — green when the slime can see the player, red
        // when a blocking circle (tree) breaks the ray.
        var pdx = this.game.player.x - this.x;
        var pdz = this.game.player.z - this.z;
        var losOK = this.game.world.hasLineOfSight(this.x, this.z, this.game.player.x, this.game.player.z);
        var lxP = (pdx - pdz) * cx / 2;
        var lyP = (pdx + pdz) * cy / 2;
        this._debugGraph.moveTo(0, 0);
        this._debugGraph.lineTo(lxP, lyP);
        this._debugGraph.stroke({
          width: 1.5,
          color: losOK ? 0x22ff88 : 0xff4422,
          alpha: 0.9
        });
        // V7 breadcrumb debug — when suspicious, mark the last-known spot (cross)
        // and the current search goal (dim line to the orbit point while exploring).
        if (this._detectionState === 'suspicious') {
          var bcx = (this._lastKnownX - this.x - (this._lastKnownZ - this.z)) * cx / 2;
          var bcy = (this._lastKnownX - this.x + (this._lastKnownZ - this.z)) * cy / 2;
          this._debugGraph.moveTo(bcx - 7, bcy - 7);
          this._debugGraph.lineTo(bcx + 7, bcy + 7);
          this._debugGraph.moveTo(bcx + 7, bcy - 7);
          this._debugGraph.lineTo(bcx - 7, bcy + 7);
          this._debugGraph.stroke({
            width: 4,
            color: 0xff88cc,
            alpha: 0.9
          });
          var g = this._searchGoal();
          var oxx = (g.x - this.x - (g.z - this.z)) * cx / 2;
          var oyy = (g.x - this.x + (g.z - this.z)) * cy / 2;
          this._debugGraph.moveTo(bcx, bcy);
          this._debugGraph.lineTo(oxx, oyy);
          this._debugGraph.stroke({
            width: 1,
            color: 0xff88cc,
            alpha: 0.45
          });
        }
        var lookLen = cx * 1.5;
        var lookSX = (this._facingX - this._facingZ) * cx / 2;
        var lookSY = (this._facingX + this._facingZ) * cy / 2;
        var lookSLen = Math.hypot(lookSX, lookSY) || 1;
        var lx = lookSX / lookSLen * lookLen;
        var ly = lookSY / lookSLen * lookLen;
        this._debugGraph.moveTo(0, 0);
        this._debugGraph.lineTo(lx, ly);
        this._debugGraph.stroke({
          width: 2,
          color: 0xffdd00,
          alpha: 0.9
        });
        var backAngle = Math.atan2(lookSY, lookSX) + Math.PI;
        var ah = 6;
        this._debugGraph.moveTo(lx, ly);
        this._debugGraph.lineTo(lx + Math.cos(backAngle + 0.4) * ah, ly + Math.sin(backAngle + 0.4) * ah);
        this._debugGraph.moveTo(lx, ly);
        this._debugGraph.lineTo(lx + Math.cos(backAngle - 0.4) * ah, ly + Math.sin(backAngle - 0.4) * ah);
        this._debugGraph.stroke({
          width: 2,
          color: 0xffdd00,
          alpha: 0.9
        });
        if (this._debugState) {
          this._debugState.text = "".concat(this._state, " ").concat(this._detectionState).concat(this._isSliding() ? this._slideBacking ? ' BACK' : ' SLIDE' : '');
          var colors = {
            panicked: 0xff4444,
            alert: 0xff8844,
            suspicious: 0xffdd44
          };
          this._debugState.style.fill = colors[this._detectionState] || 0xffffff;
        }
        // V7 wall-slide debug — yellow tangent line when committed to sliding
        // along an obstacle, red line when backing out of a wedge.
        if (this._isSliding()) {
          var sx = (this._slideDirX - this._slideDirZ) * cx;
          var sy = (this._slideDirX + this._slideDirZ) * cy;
          this._debugGraph.moveTo(0, 0);
          this._debugGraph.lineTo(sx, sy);
          this._debugGraph.stroke({
            width: 2,
            color: this._slideBacking ? 0xff5533 : 0xffdd33,
            alpha: 0.9
          });
        }
      }

      // Movement debug — steering direction + obstacle-avoidance mechanics
      // (independent of AI debug flag)
      if (this._debugMoveGraph) {
        this._debugMoveGraph.clear();

        // V7 feeler fan — the rays _avoidBlockers actually cast (along the net
        // heading before avoidance). White ray, brighter when it tags a tree;
        // green X on the tree it hit, so you can see the slime "spotting" it.
        var feelLen = Math.hypot(this._debugFeelDirX, this._debugFeelDirZ);
        if (feelLen > 0.001) {
          var ux = this._debugFeelDirX / feelLen;
          var uz = this._debugFeelDirZ / feelLen;
          var len = Config.ENEMY.AVOID_FEEL_LEN;
          for (var _i2 = -2; _i2 <= 2; _i2++) {
            var ang = _i2 * 0.45;
            var cos = Math.cos(ang);
            var sin = Math.sin(ang);
            var fx = ux * cos - uz * sin;
            var fz = ux * sin + uz * cos;
            var hit = this.game.world.raycastBlocking(this.x, this.z, this.x + fx * len, this.z + fz * len, this.radius + 0.15);
            var exx = (fx - fz) * cx / 2;
            var eyy = (fx + fz) * cy / 2;
            this._debugMoveGraph.moveTo(0, 0);
            this._debugMoveGraph.lineTo(exx, eyy);
            this._debugMoveGraph.stroke({
              width: 1,
              color: 0xffffff,
              alpha: hit ? 0.6 : 0.15
            });
            if (hit) {
              var hx = (hit.cx - this.x - (hit.cz - this.z)) * cx / 2;
              var hy = (hit.cx - this.x + (hit.cz - this.z)) * cy / 2;
              this._debugMoveGraph.moveTo(hx - 3, hy - 3);
              this._debugMoveGraph.lineTo(hx + 3, hy + 3);
              this._debugMoveGraph.moveTo(hx + 3, hy - 3);
              this._debugMoveGraph.lineTo(hx - 3, hy + 3);
              this._debugMoveGraph.stroke({
                width: 2,
                color: 0x22ff88,
                alpha: 0.9
              });
            }
          }
        }

        // V7 avoidance vector — the raw feeler push (magenta), before it's added
        // to the goal steer. See which trunk is shoving the slime where.
        var avLen = Math.hypot(this._debugAvoidX, this._debugAvoidZ);
        if (avLen > 0.001) {
          var axx = (this._debugAvoidX - this._debugAvoidZ) * cx / 2;
          var ayy = (this._debugAvoidX + this._debugAvoidZ) * cy / 2;
          var aScreen = Math.hypot(axx, ayy) || 1;
          var drawLen = Math.min(aScreen, cx * 2.5);
          this._debugMoveGraph.moveTo(0, 0);
          this._debugMoveGraph.lineTo(axx / aScreen * drawLen, ayy / aScreen * drawLen);
          this._debugMoveGraph.stroke({
            width: 2,
            color: 0xff44ff,
            alpha: 0.9
          });
        }

        // Net steering direction (green) — goal pull + avoidance combined.
        var steerLen = Math.hypot(this._debugSteerX, this._debugSteerZ);
        if (steerLen > 0.001) {
          var _sx = (this._debugSteerX - this._debugSteerZ) * cx / 2;
          var _sy = (this._debugSteerX + this._debugSteerZ) * cy / 2;
          var sLen = Math.hypot(_sx, _sy) || 1;
          var lineLen = cx * 2;
          this._debugMoveGraph.moveTo(0, 0);
          this._debugMoveGraph.lineTo(_sx / sLen * lineLen, _sy / sLen * lineLen);
          this._debugMoveGraph.stroke({
            width: 2,
            color: 0x44ff44,
            alpha: 0.7
          });
        }
      }
    }

    // =========================================================================
    // EXTERNAL INTERFACES
    // =========================================================================

    takeDamage(amount, knockbackForce, knockbackDirection) {
      var _Config$ATTACK_TYPES$2;
      var attackType = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : 'SLASH';
      if (this._dying) return false;
      this.health -= amount;
      this.flashWhite();
      this._setDetection('alert');
      this._setBreadcrumb(this.game.player.x, this.game.player.z);
      this.game.world.alertNearbyEnemies(this.x, this.z, Config.ENEMY.SOUND_RANGES.ATTACK, 'attack');
      var healthRatio = Math.max(0, this.health / this.maxHealth);
      var damageParticles = ParticleSystem.createDamageParticles(this.game, this.x, this.z, attackType, knockbackDirection, healthRatio);
      this.game.particles.push(...damageParticles);

      // Non-lethal exit-wound spray for precise attacks
      if ((_Config$ATTACK_TYPES$2 = Config.ATTACK_TYPES[attackType]) !== null && _Config$ATTACK_TYPES$2 !== void 0 && _Config$ATTACK_TYPES$2.PRECISE && knockbackDirection && this.health > 0) {
        var exitX = knockbackDirection.x;
        var exitZ = knockbackDirection.z;
        for (var i = 0; i < 6; i++) {
          var spread = (Math.random() - 0.5) * 0.6;
          var ca = Math.cos(spread);
          var sa = Math.sin(spread);
          var speed = 0.04 + Math.random() * 0.06;
          var p = Particle.obtain(this.game, this.x + exitX * 0.3 + (Math.random() - 0.5) * 0.2, this.z + exitZ * 0.3 + (Math.random() - 0.5) * 0.2, {
            velocity: {
              x: (exitX * ca - exitZ * sa) * speed,
              z: (exitX * sa + exitZ * ca) * speed
            },
            lifetime: 400 + Math.random() * 400,
            size: 4 + Math.random() * 3,
            color: 0xffffff,
            alpha: 0.6,
            gravity: -0.00005,
            scaleOverTime: true
          });
          this.game.particles.push(p);
        }
      }
      if (knockbackForce > 0 && knockbackDirection) {
        if (this._state === 'windup' || this._state === 'tackle') {
          this._state = 'cooldown';
          this._stateUntil = this._simTimeMs + 800 + Math.random() * 400;
        }
        this.knockbackX = knockbackDirection.x * knockbackForce;
        this.knockbackZ = knockbackDirection.z * knockbackForce;
        this.isKnockedback = true;
      }
      if (this.health <= 0) {
        var _Config$ATTACK_TYPES$3;
        this._dying = true;
        this._deathTimer = performance.now() + Config.ENEMY.DEATH_KNOCKBACK_DELAY;
        this._killType = attackType;
        if ((_Config$ATTACK_TYPES$3 = Config.ATTACK_TYPES[attackType]) !== null && _Config$ATTACK_TYPES$3 !== void 0 && _Config$ATTACK_TYPES$3.PRECISE && knockbackDirection) {
          var _exitX = knockbackDirection.x;
          var _exitZ = knockbackDirection.z;
          for (var _i3 = 0; _i3 < 18; _i3++) {
            var _spread = (Math.random() - 0.5) * 0.5;
            var _ca = Math.cos(_spread);
            var _sa = Math.sin(_spread);
            var _speed = 0.09 + Math.random() * 0.14;
            var _p = Particle.obtain(this.game, this.x + _exitX * 0.3 + (Math.random() - 0.5) * 0.3, this.z + _exitZ * 0.3 + (Math.random() - 0.5) * 0.3, {
              velocity: {
                x: (_exitX * _ca - _exitZ * _sa) * _speed,
                z: (_exitX * _sa + _exitZ * _ca) * _speed
              },
              lifetime: 800 + Math.random() * 1200,
              size: 7 + Math.random() * 7,
              color: 0xffffff,
              alpha: 0.9,
              gravity: -0.0001 - Math.random() * 0.00015,
              scaleOverTime: true
            });
            this.game.particles.push(_p);
          }
          if (attackType === Config.ATTACK.THRUST) {
            var pull = 0.07;
            this.knockbackX = -_exitX * pull;
            this.knockbackZ = -_exitZ * pull;
            this.isKnockedback = true;
          }
        }
      }
      return false;
    }
    reactToProjectile(projX, projZ, originX, originZ) {
      if (this._detectionState === 'alert' || this.destroyed || this._dying) return;
      var dx = projX - this.x;
      var dz = projZ - this.z;
      var dist = Math.hypot(dx, dz);
      if (dist > Config.ENEMY.VISUAL_RANGE) return;

      // Near-miss — sense the arrow whizzing past (sound/air, no FOV needed)
      if (dist < Config.ENEMY.ARROW_NEARMISS_ALERT_RADIUS) {
        this._setDetection('alert');
        this._setBreadcrumb(originX, originZ);
        return;
      }

      // Visual detection — must be within FOV cone AND unobstructed (V7: a tree
      // between the enemy and the passing arrow breaks sight — no seeing through
      // trunks; the near-miss path above is sound/air and doesn't need LOS)
      var normX = dx / dist;
      var normZ = dz / dist;
      var dot = normX * this._facingX + normZ * this._facingZ;
      if (dot < Math.cos(Config.ENEMY.FOV_ANGLE / 2)) return;
      if (!this.game.world.hasLineOfSight(this.x, this.z, projX, projZ)) return;

      // Panicked slime flees from the arrow's origin, doesn't investigate
      if (this._detectionState === 'panicked') {
        this._dangerX = originX;
        this._dangerZ = originZ;
        this._panicEndTime = this._simTimeMs + Config.ENEMY.PANIC_DURATION;
        return;
      }
      this._setDetection('suspicious');
      // V7 breadcrumb: the firing origin, heading away from the enemy — if the
      // shooter isn't at the spot, sweep past it in the direction they fled.
      this._setBreadcrumb(originX, originZ);
      this._searchUntil = this._simTimeMs + Config.ENEMY.SEARCH_DURATION;
      this._suspicionPhase = 'notice';
      this._suspicionPhaseStart = this._simTimeMs;
      this._suspicionSeenX = projX;
      this._suspicionSeenZ = projZ;
      this._suspicionOriginX = originX;
      this._suspicionOriginZ = originZ;
    }
    flashWhite() {
      var now = performance.now();
      this._flashEnd = Math.max(this._flashEnd, now + 100);
      this.damageFilter.matrix = SLIME_WHITE_MAT;
      if (this.sprite && (!this.sprite.filters || !this.sprite.filters.includes(this.damageFilter))) {
        var cur = this.sprite.filters ? Array.from(this.sprite.filters) : [];
        cur.push(this.damageFilter);
        this.sprite.filters = cur;
      }
    }
    destroy() {
      var silent = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : false;
      if (this.destroyed) return;
      this.destroyed = true;
      if (!silent) {
        this.dropItems();
        var deathParticles = ParticleSystem.createDeathParticles(this.game, this.x, this.z);
        this.game.particles.push(...deathParticles);
      }
      if (this.sprite) {
        try {
          if (this.sprite.filters) this.sprite.filters = null;
        } catch (e) {/* noop */}
      }
      if (this.container) {
        try {
          var _this$container$paren;
          (_this$container$paren = this.container.parent) === null || _this$container$paren === void 0 || _this$container$paren.removeChild(this.container);
        } catch (e) {/* noop */}
        releaseContainer(this.container);
        this.container = null;
      }
      try {
        if (this._debugGraph) this._debugGraph.destroy();
      } catch (e) {/* noop */}
      this._debugGraph = null;
      try {
        if (this._debugMoveGraph) this._debugMoveGraph.destroy();
      } catch (e) {/* noop */}
      this._debugMoveGraph = null;
      try {
        if (this._hitboxGraph) this._hitboxGraph.destroy();
      } catch (e) {/* noop */}
      this._hitboxGraph = null;
      try {
        if (this.damageFilter && !this.damageFilter._destroyed) this.damageFilter.destroy();
      } catch (e) {/* noop */}
      this.damageFilter = null;
      this.sprite = null;
      this.game = null;
    }
    dropItems() {
      // defined in world.js getEnemyDrops()
    }
  }

  var ITEM_DEFINITIONS = {
    "basic_sword": {
      id: "basic_sword",
      name: "Basic Sword",
      type: "weapon",
      damage: Config.PLAYER.ATTACK_DAMAGE,
      range: Config.PLAYER.ATTACK_RANGE,
      attacks: ["QUICK", "THRUST", "HEAVY", "SLASH"],
      role: "blade",
      weaponTexture: null,
      uiTexture: "assets/sword-ui.png",
      weaponScale: 2,
      uiScale: 2,
      stackable: false,
      maxStack: 1
    },
    "wooden_bow": {
      id: "wooden_bow",
      name: "Wooden Bow",
      type: "ranged",
      damage: 30,
      range: Config.ATTACK_TYPES.SHOOT.RANGE,
      attacks: ["SHOOT"],
      role: null,
      cooldown: Config.ATTACK_TYPES.SHOOT.COOLDOWN,
      projectileSpeed: Config.ATTACK_TYPES.SHOOT.PROJECTILE_SPEED,
      maxChargeTime: 1000,
      weaponTexture: "assets/bow.png",
      uiTexture: "assets/bow-ui.png",
      weaponScale: 1.5,
      uiScale: 2,
      knockback: 0.35,
      stackable: false,
      maxStack: 1
    },
    "shadow_kunai": {
      id: "shadow_kunai",
      name: "Shadow Kunai",
      type: "ranged",
      damage: 0,
      range: 15,
      attacks: ["SHOOT"],
      role: "blade",
      cooldown: Config.ATTACK_TYPES.SHOOT.COOLDOWN,
      projectileSpeed: Config.ATTACK_TYPES.SHOOT.PROJECTILE_SPEED,
      maxChargeTime: 500,
      weaponTexture: "assets/kunai.png",
      uiTexture: "assets/kunai-ui.png",
      weaponScale: 1.2,
      uiScale: 2,
      special: "teleport",
      stackable: false,
      maxStack: 1
    },
    "slime": {
      id: "slime",
      name: "Slime",
      type: "resource",
      category: "monster_drop",
      uiTexture: "assets/slime-item.png",
      uiScale: 2,
      stackable: true,
      maxStack: 99,
      description: "A gooey slime dropped by slimes."
    },
    "arrow": {
      id: "arrow",
      name: "Arrow",
      type: "resource",
      category: "ammo",
      uiTexture: "assets/arrow.png",
      uiScale: 2,
      stackable: true,
      maxStack: 99,
      description: "A crafted arrow. Used with a bow."
    },
    // M1+M2 wild/processed materials (no PNG art — procedural iconColor tiles)
    "reed": {
      id: "reed",
      name: "Reed",
      type: "resource",
      category: "material",
      iconColor: 0x8faf5a,
      uiScale: 2,
      stackable: true,
      maxStack: 99,
      description: "A damp-area plant stalk. Gathered by hand."
    },
    "morrowleaf": {
      id: "morrowleaf",
      name: "Morrowleaf",
      type: "resource",
      category: "material",
      iconColor: 0x6fae83,
      uiScale: 2,
      stackable: true,
      maxStack: 99,
      description: "A medicinal herb with pale, stratified leaves. Hang it on a drying rack to cure.",
      dryTime: 25,
      // in-game seconds on a drying rack
      dryResult: "dried_morrowleaf"
    },
    "dried_morrowleaf": {
      id: "dried_morrowleaf",
      name: "Dried Morrowleaf",
      type: "resource",
      category: "material",
      iconColor: 0x4e7a5c,
      uiScale: 2,
      stackable: true,
      maxStack: 99,
      description: "Morrowleaf cured on a rack. Whatever medicine it will make, it starts here."
    },
    "grass": {
      id: "grass",
      name: "Grass",
      type: "resource",
      category: "material",
      iconColor: 0x88ff88,
      uiScale: 2,
      stackable: true,
      maxStack: 99,
      description: "Just grass. Mostly useless — perhaps good tinder for a fire, if it were dried."
    },
    "sungrain_sprout": {
      id: "sungrain_sprout",
      name: "Sungrain Sprout",
      type: "resource",
      category: "material",
      uiTexture: "assets/sungrain.png",
      iconColor: 0x9fb46a,
      uiScale: 2,
      stackable: true,
      maxStack: 99,
      description: "A sungrain pulled up too early. Raw — you always get something, it's just not much good yet."
    },
    "sungrain": {
      id: "sungrain",
      name: "Sungrain",
      type: "resource",
      category: "material",
      uiTexture: "assets/sungrain.png",
      iconColor: 0xe0b24a,
      uiScale: 2,
      stackable: true,
      maxStack: 99,
      description: "A matured sungrain root — the food one, ready to eat or sell."
    },
    "mature_sungrain": {
      id: "mature_sungrain",
      name: "Mature Sungrain",
      type: "resource",
      category: "material",
      uiTexture: "assets/sungrain.png",
      iconColor: 0xc9a45c,
      uiScale: 2,
      stackable: true,
      maxStack: 99,
      description: "A sungrain left to go to seed. Not food — but the seed head is full. Take the seeds out."
    },
    "ashwood": {
      id: "ashwood",
      name: "Ashwood",
      type: "resource",
      category: "material",
      iconColor: 0x7a563a,
      uiScale: 2,
      stackable: true,
      maxStack: 99,
      description: "Hard pale timber. Needs an axe. Seasoned on a rack it cures into a stake.",
      dryTime: 40,
      // in-game seconds on a drying rack
      dryResult: "stake"
    },
    "flint": {
      id: "flint",
      name: "Flint",
      type: "resource",
      category: "material",
      iconColor: 0x596b74,
      uiScale: 2,
      stackable: true,
      maxStack: 99,
      description: "A hard stone, stubborn and sharp-edged."
    },
    "lumenbloom": {
      id: "lumenbloom",
      name: "Lumenbloom",
      type: "resource",
      category: "material",
      iconColor: 0xd8f0d4,
      uiScale: 2,
      stackable: true,
      maxStack: 99,
      description: "A soul-rich blossom. Requires a cutter."
    },
    "fieldstone": {
      id: "fieldstone",
      name: "Fieldstone",
      type: "resource",
      category: "material",
      iconColor: 0x8b8578,
      uiScale: 2,
      stackable: true,
      maxStack: 99,
      description: "Dull round stone. Gathered by hand."
    },
    "reed_cord": {
      id: "reed_cord",
      name: "Reed Cord",
      type: "resource",
      category: "material",
      iconColor: 0xc7b377,
      uiScale: 2,
      stackable: true,
      maxStack: 99,
      description: "Twisted reed fibre, tough and flexible."
    },
    "stake": {
      id: "stake",
      name: "Ashwood Stake",
      type: "resource",
      category: "material",
      iconColor: 0x8a6a45,
      uiScale: 2,
      stackable: true,
      maxStack: 99,
      description: "A pointed ashwood pike."
    },
    "slime_residue": {
      id: "slime_residue",
      name: "Slime Residue",
      type: "resource",
      category: "material",
      iconColor: 0x9fbf4f,
      uiScale: 2,
      stackable: true,
      maxStack: 99,
      description: "What a slime leaves behind when it pops."
    },
    // M2 crude tools — equip one and its role (breaker/cutter/axe) opens the
    // matching wild species. Equip another to swap.
    "stone_wedge": {
      id: "stone_wedge",
      name: "Stone Wedge",
      type: "tool",
      role: "breaker",
      iconColor: 0x8b8578,
      uiScale: 2,
      stackable: false,
      maxStack: 1,
      description: "A chunky fieldstone wedge. Breaks rock and crystal."
    },
    "flint_cutter": {
      id: "flint_cutter",
      name: "Flint Cutter",
      type: "tool",
      role: "cutter",
      iconColor: 0x96a6ae,
      uiScale: 2,
      stackable: false,
      maxStack: 1,
      description: "A sharp flint edge lashed to a stake. Cuts stems and blooms."
    },
    "crude_mallet": {
      id: "crude_mallet",
      name: "Crude Mallet",
      type: "tool",
      role: "axe",
      iconColor: 0x7a563a,
      uiScale: 2,
      stackable: false,
      maxStack: 1,
      description: "A fieldstone head on an ashwood haft. Falls small trees."
    },
    "gathering_basket": {
      id: "gathering_basket",
      name: "Gathering Basket",
      type: "tool",
      role: "hand",
      iconColor: 0xc7b377,
      uiScale: 2,
      stackable: false,
      maxStack: 1,
      description: "A woven reed basket for a day's gathering. It holds fifteen small things — plants, herbs, stones — and nothing else worth the name. Open it and you'll find what you set aside."
    },
    // M2 placeable structures — craft → carry (P to place) → WorldObject.
    "simple_workbench": {
      id: "simple_workbench",
      name: "Simple Workbench",
      type: "structure",
      category: "placeable",
      placeable: "workbench",
      iconColor: 0x6b5a45,
      uiScale: 2,
      stackable: false,
      maxStack: 1,
      description: "A splitting log with a flat top. Open it to see what it can help you make."
    },
    "simple_crate": {
      id: "simple_crate",
      name: "Simple Crate",
      type: "structure",
      category: "placeable",
      placeable: "simple_crate",
      iconColor: 0x8a6a45,
      uiScale: 2,
      stackable: false,
      maxStack: 1,
      description: "A sturdy ashwood crate. Set aside whatever you don't need to carry — it keeps things safe until you come back."
    },
    "drying_rack": {
      id: "drying_rack",
      name: "Drying Rack",
      type: "structure",
      category: "placeable",
      placeable: "drying_rack",
      iconColor: 0xa3824f,
      uiScale: 2,
      stackable: false,
      maxStack: 1,
      description: "A rack of slats for curing. Hang morrowleaf to dry it, or ashwood to season it into a stake — the air does the work while you're away."
    },
    "planting_bed": {
      id: "planting_bed",
      name: "Planting Bed",
      type: "structure",
      category: "placeable",
      placeable: "planting_bed",
      iconColor: 0x5f4a33,
      uiScale: 2,
      stackable: false,
      maxStack: 1,
      description: "A soil-filled bed for crops. (Cultivation comes later.)"
    },
    // M3 seeds — equip one, then click a reachable patch of ground to plant.
    "sungrain_seed": {
      id: "sungrain_seed",
      name: "Sungrain Seed",
      type: "seed",
      category: "seed",
      uiTexture: "assets/sungrain.png",
      iconColor: 0xb07d2a,
      stackable: true,
      maxStack: 50,
      description: "A sungrain seed, ready for the ground. Take them from a mature sungrain. Equip, then click a reachable patch to sow."
    }
  };

  class Collectible {
    constructor(game, x, z, itemId) {
      var quantity = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : 1;
      var throwFrom = arguments.length > 5 && arguments[5] !== undefined ? arguments[5] : null;
      var lot = arguments.length > 6 && arguments[6] !== undefined ? arguments[6] : null;
      this.game = game;
      this.x = x;
      this.z = z;
      this.itemId = itemId;
      this.quantity = quantity;
      this.lot = lot;
      this.collected = false;

      // When thrown (a right-click drop), the item arcs from throwFrom up to
      // its resting spot (x, z) before turning into a normal pickup — a
      // careless mid-air yoink into the world, landing just out of grab.
      this.throwFrom = throwFrom;
      this._thrown = !!throwFrom;
      this._throwT = 0;
      this._throwDuration = 0.55; // seconds in the air
      this._throwHeight = 1.6; // arc peak in tiles
      this._throwX = throwFrom ? throwFrom.x : x;
      this._throwZ = throwFrom ? throwFrom.z : z;
      this._throwEnded = false;
      this.itemDef = ITEM_DEFINITIONS[itemId];
      if (!this.itemDef) {
        console.warn("Item definition not found for: ".concat(itemId));
        return;
      }
      this.bounceHeight = 0.3;
      this.bounceSpeed = 0.005;
      this.bounceOffset = 0;
      this.bounceTime = 0;
      this.rotation = 0;
      this.rotationSpeed = 0;
      this.collectionRange = 1.5;
      this.container = new PIXI.Container();
      this.sprite = new PIXI.Sprite();
      this.sprite.anchor.set(0.5, 0.5);
      this.container.addChild(this.sprite);
      this.createSprite();
      this.addToWorld();
    }
    createSprite() {
      if (!this.sprite) {
        this.sprite = new PIXI.Sprite();
        this.container.addChild(this.sprite);
      }
      this.sprite.anchor.set(0.5, 0.5);
      var texture = getItemIcon(this.itemDef, this.game.app);
      if (!texture) {
        this.onTextureError();
        return;
      }
      onTextureReady(texture, readyTexture => {
        this.onTextureLoaded(readyTexture);
      });
    }
    onTextureLoaded(texture) {
      if (!this.sprite || this.collected) return;
      this.sprite.texture = texture;
      this.sprite.texture.source.scaleMode = 'nearest';
      var baseSize = Config.TILE.WIDTH * 0.5;
      var textureSize = Math.max(texture.width, texture.height);
      var scale = baseSize / textureSize;
      this.sprite.scale.set(Math.max(0.5, Math.min(2, scale)));
      if (this.quantity > 1 && this.itemDef.stackable) {
        this.addQuantityText();
      }
      this.createGlow();
      this.updatePosition();
    }
    onTextureError() {
      if (this.sprite && !this.collected) {
        var g = new PIXI.Graphics();
        g.circle(0, 0, 10);
        g.fill({
          color: 0xFF0000,
          alpha: 1
        });
        var texture = this.game.app.renderer.generateTexture(g);
        this.sprite.texture = texture;
        this.sprite.scale.set(1);
        g.destroy();
        this.updatePosition();
      }
    }
    addQuantityText() {
      if (!this.sprite) return;
      if (this.quantityText && this.quantityText.parent) {
        this.quantityText.parent.removeChild(this.quantityText);
        this.quantityText.destroy();
      }
      this.quantityText = new PIXI.Text({
        text: this.quantity.toString(),
        style: {
          fontSize: 14,
          fill: 0xFFFFFF,
          fontWeight: "bold",
          stroke: 0x000000,
          strokeThickness: 3,
          align: "center"
        }
      });
      this.quantityText.anchor.set(0.5, 0.5);
      this.quantityText.position.set(15, -15);
      this.container.addChild(this.quantityText);
    }
    createGlow() {
      if (!this.sprite) return;
      this.glowFilter = new PIXI.ColorMatrixFilter();
      var glowColor = [0.1, 0.1, 0.1];
      switch (this.itemDef.type) {
        case "weapon":
        case "ranged":
          glowColor = [0.2, 0, 0];
          break;
        case "resource":
          glowColor = [0, 0.2, 0];
          break;
        case "consumable":
          glowColor = [0.1, 0.1, 0];
          break;
      }
      this.glowFilter.matrix = [1, 0, 0, 0, glowColor[0], 0, 1, 0, 0, glowColor[1], 0, 0, 1, 0, glowColor[2], 0, 0, 0, 1, 0];
      this.sprite.filters = [this.glowFilter];
    }
    addToWorld() {
      var _this$game$renderer;
      if (!this.container || !((_this$game$renderer = this.game.renderer) !== null && _this$game$renderer !== void 0 && _this$game$renderer.collectibleContainer)) return;
      this.game.renderer.collectibleContainer.addChild(this.container);

      // Thrown items puff on impact (where they land), not on release.
      if (!this._thrown) this.createSpawnParticles();
    }
    createSpawnParticles() {
      var _this = this;
      var particleCount = 8;
      var _loop = function _loop() {
        var angle = i / particleCount * Math.PI * 2;
        var distance = 0.3 + Math.random() * 0.2;
        var g = new PIXI.Graphics();
        g.circle(0, 0, 2 + Math.random() * 3);
        g.fill({
          color: 0xFFFFFF,
          alpha: 0.7
        });
        var sprite = new PIXI.Sprite({
          texture: _this.game.app.renderer.generateTexture(g)
        });
        sprite.anchor.set(0.5, 0.5);
        var worldX = _this.x + Math.cos(angle) * distance;
        var worldZ = _this.z + Math.sin(angle) * distance;
        var screenX = (worldX - worldZ) * Config.TILE.WIDTH / 2;
        var screenY = (worldX + worldZ) * Config.TILE.HEIGHT / 2;
        sprite.position.set(screenX, screenY);
        _this.game.renderer.particleContainer.addChild(sprite);
        var startTime = Date.now();
        var animate = () => {
          var elapsed = Date.now() - startTime;
          if (elapsed > 500) {
            if (sprite.parent) sprite.parent.removeChild(sprite);
            sprite.destroy();
            g.destroy();
            return;
          }
          var progress = elapsed / 500;
          sprite.alpha = 1 - progress;
          sprite.scale.set(1 + progress);
          requestAnimationFrame(animate);
        };
        animate();
      };
      for (var i = 0; i < particleCount; i++) {
        _loop();
      }
    }
    update(delta) {
      if (this.collected || !this.sprite) return false;
      if (this._thrown) {
        this._throwT += delta / 60; // delta is 60fps-normalized frames
        var t = Math.min(1, this._throwT / this._throwDuration);
        this._throwX = this.throwFrom.x + (this.x - this.throwFrom.x) * t;
        this._throwZ = this.throwFrom.z + (this.z - this.throwFrom.z) * t;
        // parabolic arc — peaks mid-flight, lands flat
        this.bounceOffset = Math.sin(t * Math.PI) * this._throwHeight;
        // careless spin as it sails — not aerodynamic, just dropped
        this.sprite.rotation = t * Math.PI * 2;
        if (t >= 1 && !this._throwEnded) {
          this._throwEnded = true;
          this._thrown = false;
          this.sprite.rotation = 0;
          this.createSpawnParticles(); // little puff where it lands
        }
        this.updatePosition();
        return true;
      }
      this.bounceTime += delta;
      this.bounceOffset = Math.sin(this.bounceTime * this.bounceSpeed) * this.bounceHeight;
      if (this.glowFilter) {
        var pulse = Math.sin(this.bounceTime * 0.1) * 0.15 + 0.15;
        this.glowFilter.matrix[4] = pulse;
        this.glowFilter.matrix[9] = pulse;
        this.glowFilter.matrix[14] = pulse;
      }
      this.updatePosition();
      this.checkCollection();
      return true;
    }
    updatePosition() {
      if (!this.sprite) return;
      var wx = this._thrown ? this._throwX : this.x;
      var wz = this._thrown ? this._throwZ : this.z;
      var screenX = (wx - wz) * Config.TILE.WIDTH / 2;
      var screenY = (wx + wz) * Config.TILE.HEIGHT / 2 - this.bounceOffset * Config.TILE.HEIGHT;
      this.container.position.set(screenX, screenY);
    }
    checkCollection() {
      var player = this.game.player;
      if (!player) return;

      // M4: after a refused pickup (no room), wait a beat before retrying so
      // the failure reads as "you're full" rather than a log-spam loop.
      if (this._noRoomUntil && performance.now() < this._noRoomUntil) return;
      var dx = this.x - player.x;
      var dz = this.z - player.z;
      var distance = Math.sqrt(dx * dx + dz * dz);
      if (distance <= this.collectionRange) {
        this.collect();
      }
    }
    collect() {
      if (this.collected) return;
      var success = this.game.player.collectItem(this.itemId, this.quantity, this.lot);
      if (success) {
        this.collected = true;
        this.createCollectionEffect();
        this.destroy();
      } else {
        // M4: no room — the item stays on the ground; retry after a pause.
        this._noRoomUntil = performance.now() + 900;
      }
    }
    createCollectionEffect() {
      var _this2 = this;
      var particleCount = 6;
      var _loop2 = function _loop2() {
        var angle = i / particleCount * Math.PI * 2;
        var speed = 0.05 + Math.random() * 0.03;
        var g = new PIXI.Graphics();
        g.circle(0, 0, 3 + Math.random() * 2);
        g.fill({
          color: 0xFFFF00,
          alpha: 0.8
        });
        var sprite = new PIXI.Sprite({
          texture: _this2.game.app.renderer.generateTexture(g)
        });
        sprite.anchor.set(0.5, 0.5);
        var worldX = _this2.x + Math.cos(angle) * 0.3;
        var worldZ = _this2.z + Math.sin(angle) * 0.3;
        var screenX = (worldX - worldZ) * Config.TILE.WIDTH / 2;
        var screenY = (worldX + worldZ) * Config.TILE.HEIGHT / 2;
        sprite.position.set(screenX, screenY);
        _this2.game.renderer.particleContainer.addChild(sprite);
        var startTime = Date.now();
        var vx = Math.cos(angle) * speed;
        var vy = Math.sin(angle) * speed;
        var animate = () => {
          var elapsed = Date.now() - startTime;
          if (elapsed > 400) {
            if (sprite.parent) sprite.parent.removeChild(sprite);
            sprite.destroy();
            g.destroy();
            return;
          }
          var progress = elapsed / 400;
          var currentWorldX = worldX + vx * progress;
          var currentWorldZ = worldZ + vy * progress;
          var currentScreenX = (currentWorldX - currentWorldZ) * Config.TILE.WIDTH / 2;
          var currentScreenY = (currentWorldX + currentWorldZ) * Config.TILE.HEIGHT / 2;
          sprite.position.set(currentScreenX, currentScreenY);
          sprite.alpha = 1 - progress;
          sprite.scale.set(1 - progress * 0.5);
          requestAnimationFrame(animate);
        };
        animate();
      };
      for (var i = 0; i < particleCount; i++) {
        _loop2();
      }
    }
    destroy() {
      var _this$game;
      if (this._destroyed) return;
      this._destroyed = true;
      if ((_this$game = this.game) !== null && _this$game !== void 0 && (_this$game = _this$game.world) !== null && _this$game !== void 0 && (_this$game = _this$game.collectibles) !== null && _this$game !== void 0 && _this$game.has(this)) {
        this.game.world.collectibles.delete(this);
      }
      if (this.sprite) {
        if (this.sprite.filters) {
          this.sprite.filters = null;
        }
        if (this.container) {
          if (this.container.parent) {
            this.container.parent.removeChild(this.container);
          }
          try {
            this.container.destroy({
              children: true,
              texture: false
            });
          } catch (e) {}
        }
        this.sprite = null;
        this.container = null;
      }
      if (this.quantityText) {
        try {
          if (this.quantityText.parent) {
            this.quantityText.parent.removeChild(this.quantityText);
          }
          this.quantityText.destroy();
        } catch (e) {}
        this.quantityText = null;
      }
      if (this.glowFilter) {
        try {
          this.glowFilter.destroy();
        } catch (e) {}
        this.glowFilter = null;
      }
      this.game = null;
      this.itemDef = null;
    }
  }

  // recipes.js — M2: two crafting tiers.
  var RECIPES = {
    // ---- hand tier -------------------------------------------------------
    reed_cord: {
      id: "reed_cord",
      name: "Reed Cord",
      ingredients: {
        reed: 3
      },
      result: {
        id: "reed_cord",
        quantity: 1
      }
    },
    stake: {
      id: "stake",
      name: "Ashwood Stake",
      ingredients: {
        ashwood: 1
      },
      result: {
        id: "stake",
        quantity: 1
      }
    },
    stone_wedge: {
      id: "stone_wedge",
      name: "Stone Wedge",
      ingredients: {
        fieldstone: 2
      },
      result: {
        id: "stone_wedge",
        quantity: 1
      }
    },
    flint_cutter: {
      id: "flint_cutter",
      name: "Flint Cutter",
      ingredients: {
        flint: 1,
        stake: 1,
        reed_cord: 1
      },
      result: {
        id: "flint_cutter",
        quantity: 1
      }
    },
    crude_mallet: {
      id: "crude_mallet",
      name: "Crude Mallet",
      ingredients: {
        flint: 1,
        fieldstone: 1,
        reed_cord: 1
      },
      result: {
        id: "crude_mallet",
        quantity: 1
      }
    },
    gathering_basket: {
      id: "gathering_basket",
      name: "Gathering Basket",
      ingredients: {
        reed: 8,
        reed_cord: 2
      },
      result: {
        id: "gathering_basket",
        quantity: 1
      }
    },
    simple_workbench: {
      id: "simple_workbench",
      name: "Simple Workbench",
      ingredients: {
        ashwood: 3,
        fieldstone: 2,
        reed_cord: 2
      },
      result: {
        id: "simple_workbench",
        quantity: 1
      }
    },
    // M3: seed EXTRACTION — the old "1 sungrain → 2 seeds" craft made seeds
    // magically out of a root; that's gone. A sungrain left to go to seed gives
    // a mature sungrain (a seed head, NOT food). This recipe is the "spend time
    // taking the seeds out" step: sit with the head and pick it apart — the
    // outcome belongs ENTIRELY to the plant that made the head (recipe.lot
    // carries its hidden genetics + freshness into the craft). Extraction is a
    // CHANCE, not a guarantee: a healthy freshly-seeded head yields well, an
    // old or sickly one may come up empty (0 seeds — the head is spent). The
    // [4,6] range is only the baseline; it never runs when a lot is present.
    // Hand work, not bench work.
    sungrain_seed: {
      id: "sungrain_seed",
      name: "Take Sungrain Seeds",
      ingredients: {
        mature_sungrain: 1
      },
      lot: "mature_sungrain",
      result: {
        id: "sungrain_seed",
        quantity: Config.CROPS.SEED_COUNT
      }
    },
    // ---- station tier (need a matching placed station) ---------------------
    simple_crate: {
      id: "simple_crate",
      name: "Simple Crate",
      requires: ["workbench"],
      ingredients: {
        ashwood: 8,
        reed_cord: 2
      },
      result: {
        id: "simple_crate",
        quantity: 1
      }
    },
    drying_rack: {
      id: "drying_rack",
      name: "Drying Rack",
      requires: ["workbench"],
      ingredients: {
        ashwood: 4,
        reed_cord: 2
      },
      result: {
        id: "drying_rack",
        quantity: 1
      }
    },
    planting_bed: {
      id: "planting_bed",
      name: "Planting Bed",
      requires: ["workbench"],
      ingredients: {
        ashwood: 4,
        fieldstone: 2
      },
      result: {
        id: "planting_bed",
        quantity: 1
      }
    }
  };

  // uiPanel.js — M2: generic on-demand DOM modal (pearl-bracket-frame).
  // Follows the changelog modal pattern in watermark.js (backdrop + panel +
  // Escape/backdrop/× close). One reusable panel at a time; open() replaces its
  // content. Used by craftUI.js; containers/settings can reuse it in later passes.
  var _active = null;
  function isPanelOpen() {
    return _active !== null;
  }
  function closePanel() {
    if (_active && typeof _active.close === "function") _active.close();
  }

  // openPanel({ title, contentEl, onOpen, onClose }) → panel handle.
  // contentEl is a DOM node that becomes the panel's scrollable body.
  // Returns null if already open (caller should update content instead).
  function openPanel() {
    var _ref = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {},
      title = _ref.title,
      contentEl = _ref.contentEl,
      onOpen = _ref.onOpen,
      onClose = _ref.onClose;
    if (typeof document === "undefined") return null;
    if (_active) return null;
    var docBody = document.body || document.documentElement;
    var backdrop = document.createElement("div");
    backdrop.className = "equilibrium-panel-backdrop";
    var panel = document.createElement("div");
    panel.className = "pearl-bracket-frame equilibrium-panel";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-modal", "true");
    var head = document.createElement("div");
    head.className = "equilibrium-panel-head";
    var titleEl = document.createElement("div");
    titleEl.className = "equilibrium-panel-title";
    titleEl.textContent = title || "";
    var closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "equilibrium-panel-close";
    closeBtn.setAttribute("aria-label", "Close");
    closeBtn.textContent = "\xD7";
    head.appendChild(titleEl);
    head.appendChild(closeBtn);
    var bodyEl = document.createElement("div");
    bodyEl.className = "equilibrium-panel-body";
    panel.appendChild(head);
    panel.appendChild(bodyEl);
    var open = false;
    var handle = {
      _panel: panel,
      _backdrop: backdrop,
      get isOpen() {
        return open;
      },
      get body() {
        return bodyEl;
      },
      setTitle(text) {
        titleEl.textContent = text || "";
      },
      open() {
        if (open || !panel.parentNode) return;
        open = true;
        docBody.classList.add("panel-open");
        if (contentEl && contentEl.parentNode !== bodyEl) {
          bodyEl.appendChild(contentEl);
        }
        if (typeof onOpen === "function") onOpen(handle);
      },
      close() {
        if (!open) return;
        open = false;
        docBody.classList.remove("panel-open");
        if (panel.parentNode) panel.parentNode.removeChild(panel);
        if (backdrop.parentNode) backdrop.parentNode.removeChild(backdrop);
        if (_active === handle) _active = null;
        if (typeof onClose === "function") onClose(handle);
      }
    };
    var close = () => handle.close();
    closeBtn.addEventListener("click", close);
    backdrop.addEventListener("click", close);
    window.addEventListener("keydown", e => {
      if (e.key === "Escape" && handle.isOpen) close();
    });
    docBody.appendChild(backdrop);
    docBody.appendChild(panel);
    _active = handle;
    handle.open();
    return handle;
  }

  var ITEM = {
    tool: "tool",
    structure: "structure"
  };
  var STATION_NAMES = {
    workbench: "workbench"
  };
  function itemTag(itemDef) {
    if (!itemDef) return "";
    if (itemDef.type === ITEM.tool) return "tool";
    if (itemDef.type === ITEM.structure) return "placeable";
    return "";
  }
  function makeRecipeRow(game, recipe, stations) {
    var inventory = game.player.inventory;
    var row = document.createElement("div");
    row.className = "craft-recipe";
    var nameRow = document.createElement("div");
    nameRow.className = "craft-recipe-name";
    var name = document.createElement("span");
    name.className = "craft-recipe-title";
    name.textContent = recipe.name;
    var tag = itemTag(inventory.itemDefinitions[recipe.result.id]);
    if (tag) {
      var tagEl = document.createElement("span");
      tagEl.className = "craft-recipe-tag";
      tagEl.textContent = tag;
      nameRow.appendChild(tagEl);
    }
    nameRow.appendChild(name);
    var ing = document.createElement("div");
    ing.className = "craft-ingredients";
    var ingParts = Object.entries(recipe.ingredients).map(_ref => {
      var _ref2 = _slicedToArray(_ref, 2),
        itemId = _ref2[0],
        qty = _ref2[1];
      var def = inventory.itemDefinitions[itemId];
      var have = inventory.getItemQuantity(itemId);
      var ok = have >= qty;
      var part = document.createElement("span");
      part.className = "craft-ingredient" + (ok ? " craft-ingredient--ok" : " craft-ingredient--lack");
      part.textContent = "".concat(def ? def.name : itemId, " ").concat(have, "/").concat(qty);
      return part;
    });
    var craftBtn = document.createElement("button");
    craftBtn.type = "button";
    craftBtn.className = "craft-button";
    craftBtn.textContent = "craft";
    var craftable = inventory.canCraft(recipe);
    craftBtn.disabled = !craftable;
    craftBtn.addEventListener("click", () => {
      if (!inventory.craft(recipe)) return;
      // Refresh the open panel so counts + affordance stay true.
      openCraftUI(game, {
        stations
      });
      if (game.inventoryUI && typeof game.inventoryUI.updateUI === "function") {
        game.inventoryUI.updateUI();
      }
    });
    ing.append(...ingParts);
    row.appendChild(nameRow);
    row.appendChild(ing);
    row.appendChild(craftBtn);
    return row;
  }

  // Render a fresh craft panel. If one is already open, replace its content
  // (e.g. walking up to a workbench with the V-panel open should widen to the
  // station tier). `stations` = the ids of the placed stations in reach.
  function openCraftUI(game) {
    var _ref3 = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {},
      _ref3$stations = _ref3.stations,
      stations = _ref3$stations === void 0 ? [] : _ref3$stations;
    if (!game || !game.player) return;
    game.player.inventory;
    var content = document.createElement("div");
    content.className = "craft-list";
    var stationNames = stations.map(id => STATION_NAMES[id] || id);
    var note = document.createElement("div");
    note.className = "craft-note";
    note.textContent = stationNames.length ? "at the ".concat(stationNames.join(" + "), " \u2014 all recipes available") : "hand crafting — station recipes need a matching station";
    content.appendChild(note);
    var list = document.createElement("div");
    list.className = "craft-recipes";
    for (var _i = 0, _Object$values = Object.values(RECIPES); _i < _Object$values.length; _i++) {
      var recipe = _Object$values[_i];
      var reqs = recipe.requires || [];
      if (reqs.length && !reqs.some(id => stations.includes(id))) continue;
      list.appendChild(makeRecipeRow(game, recipe, stations));
    }
    content.appendChild(list);
    if (isPanelOpen()) closePanel();
    openPanel({
      title: stationNames.length === 1 ? stationNames[0] : stationNames.length ? "station crafting" : "handcraft",
      contentEl: content,
      onClose: () => {
        if (game && game.inventoryUI && typeof game.inventoryUI.updateUI === "function") {
          game.inventoryUI.updateUI();
        }
      }
    });
  }

  function itemChip(item, tag) {
    var el = document.createElement("div");
    el.className = "container-item";
    el.title = item.description || "";
    var name = document.createElement("span");
    name.className = "container-item-name";
    name.textContent = item.name || item.id;
    var meta = document.createElement("span");
    meta.className = "container-item-qty";
    meta.textContent = tag + (item.stackable && item.quantity > 1 ? " ".concat(item.quantity) : "");
    el.appendChild(name);
    el.appendChild(meta);
    return el;
  }

  // One clickable row that moves `qty` of `itemId` from `from` to `to`.
  function transferRow(game, from, to, itemId, quantity, tag, then) {
    var def = ITEM_DEFINITIONS[itemId];
    var row = itemChip(def, tag);
    row.classList.add("container-item--clickable");
    row.addEventListener("click", () => {
      // Try the destination first so nothing is ever lost on a refused move.
      var ok = to.add(itemId, quantity);
      if (!ok) {
        console.log("[Container] no room for ".concat(quantity, " ").concat(itemId, " in the destination"));
        return;
      }
      from.remove(itemId, quantity);
      then();
    });
    return row;
  }
  function openContainerUI(game, crate) {
    if (!game || !game.player || !crate || crate._destroyed) return;
    var player = game.player.inventory;
    var content = document.createElement("div");
    content.className = "container-grid";
    var rerender = () => {
      if (isPanelOpen()) closePanel();
      openContainerUI(game, crate);
      if (game.inventoryUI && typeof game.inventoryUI.updateUI === "function") {
        game.inventoryUI.updateUI();
      }
    };

    // One column that moves items toward the other side on click.
    var wireColumn = (holder, other, tag) => {
      var col = document.createElement("div");
      col.className = "container-col";
      var head = document.createElement("div");
      head.className = "container-col-title";
      head.textContent = tag;
      col.appendChild(head);
      var list = document.createElement("div");
      list.className = "container-items";
      var items = holder.getInventory();
      if (!items.length) {
        var empty = document.createElement("div");
        empty.className = "container-empty";
        empty.textContent = "nothing";
        list.appendChild(empty);
      }
      var _iterator = _createForOfIteratorHelper(items),
        _step;
      try {
        for (_iterator.s(); !(_step = _iterator.n()).done;) {
          var item = _step.value;
          var qty = item.stackable ? item.quantity : 1;
          var row = transferRow(game, holder, other, item.id, qty, "move", rerender);
          list.appendChild(row);
        }
      } catch (err) {
        _iterator.e(err);
      } finally {
        _iterator.f();
      }
      col.appendChild(list);
      return col;
    };
    content.appendChild(wireColumn(player, crate.storage, "carried"));
    content.appendChild(wireColumn(crate.storage, player, "the crate"));
    var note = document.createElement("div");
    note.className = "craft-note";
    note.textContent = "click an item to move it between your hands and the crate";
    content.appendChild(note);
    if (isPanelOpen()) closePanel();
    var handle = openPanel({
      title: "Simple Crate",
      contentEl: content
    });
    if (handle && handle._panel) handle._panel.classList.add("equilibrium-panel--wide");
    return handle;
  }

  // ---- drying rack -----------------------------------------------------------

  function hangableItems(inventory) {
    var out = [];
    for (var _i = 0, _Object$entries = Object.entries(ITEM_DEFINITIONS); _i < _Object$entries.length; _i++) {
      var _Object$entries$_i = _slicedToArray(_Object$entries[_i], 2),
        id = _Object$entries$_i[0],
        def = _Object$entries$_i[1];
      if (def.dryResult && def.stackable && inventory.hasItem(id)) out.push(id);
    }
    return out;
  }
  function rackProgress(rack, slot, now) {
    var def = ITEM_DEFINITIONS[slot.itemId];
    var total = def.dryTime;
    var elapsed = Math.max(0, now - slot.startedAt);
    return Math.min(1, elapsed / total);
  }
  function openDryingRackUI(game, rack) {
    if (!game || !game.player || !rack || rack._destroyed) return;
    var player = game.player.inventory;
    var now = game.dayNight ? game.dayNight.totalTime : 0;
    var content = document.createElement("div");
    content.className = "craft-list";
    var note = document.createElement("div");
    note.className = "craft-note";
    note.textContent = "hang morrowleaf to cure it, or ashwood to season it into a stake. it cures on its own while you're away.";
    content.appendChild(note);
    var rerender = () => {
      if (isPanelOpen()) closePanel();
      openDryingRackUI(game, rack);
    };
    var _loop = function _loop() {
      var slot = rack.slots[i];
      var row = document.createElement("div");
      row.className = "rack-slot";
      var label = document.createElement("span");
      label.className = "rack-slot-index";
      label.textContent = "slat ".concat(i + 1);
      row.appendChild(label);
      if (!slot.itemId) {
        // Empty — offer whatever hangable the player is carrying.
        var hangables = hangableItems(player);
        if (!hangables.length) {
          var none = document.createElement("span");
          none.className = "container-empty";
          none.textContent = "empty — you carry nothing to hang";
          row.appendChild(none);
        } else {
          var _iterator2 = _createForOfIteratorHelper(hangables),
            _step2;
          try {
            var _loop2 = function _loop2() {
              var itemId = _step2.value;
              var def = ITEM_DEFINITIONS[itemId];
              var btn = document.createElement("button");
              btn.type = "button";
              btn.className = "craft-button";
              btn.textContent = "hang ".concat(def.name);
              btn.addEventListener("click", () => {
                player.removeItem(itemId, 1);
                slot.itemId = itemId;
                slot.startedAt = now;
                rerender();
              });
              row.appendChild(btn);
            };
            for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
              _loop2();
            }
          } catch (err) {
            _iterator2.e(err);
          } finally {
            _iterator2.f();
          }
        }
      } else {
        var def = ITEM_DEFINITIONS[slot.itemId];
        var res = ITEM_DEFINITIONS[def.dryResult];
        var p = rackProgress(rack, slot, now);
        var status = document.createElement("span");
        status.className = "rack-slot-status";
        if (p >= 1) {
          status.textContent = "".concat(def.name, " \u2192 cured into ").concat(res ? res.name : def.dryResult);
          row.appendChild(status);
          var take = document.createElement("button");
          take.type = "button";
          take.className = "craft-button";
          take.textContent = "take";
          take.addEventListener("click", () => {
            slot.itemId = null;
            slot.startedAt = null;
            if (!player.addItem(def.dryResult, 1)) {
              game.world.spawnCollectible(rack.x, rack.z, def.dryResult, 1);
              console.log("[Rack] no room — the cured item was set on the ground");
            }
            rerender();
          });
          row.appendChild(take);
        } else {
          var pct = Math.floor(p * 100);
          status.textContent = "".concat(def.name, " curing\u2026 ").concat(pct, "% \u2192 ").concat(res ? res.name : def.dryResult);
          status.classList.add("rack-slot-status--busy");
          row.appendChild(status);
        }
      }
      content.appendChild(row);
    };
    for (var i = 0; i < Config.PROCESSING.RACK_SLOTS; i++) {
      _loop();
    }
    if (isPanelOpen()) closePanel();
    return openPanel({
      title: "Drying Rack",
      contentEl: content
    });
  }

  // Carry slots used by `qty` of one item in "slots" mode.
  function itemSlots(itemId) {
    var qty = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 1;
    var opts = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
    var def = ITEM_DEFINITIONS[itemId];
    if (!def) return Math.max(1, qty);
    if (!def.stackable) return 1;
    var size = Config.INVENTORY.BUNDLE_SIZE;
    if (Config.INVENTORY.BUNDLED_CATEGORIES.includes(def.category) && opts.bundleMult) {
      size *= opts.bundleMult;
    }
    return Math.ceil(qty / size);
  }

  // How many units of a stack fit in ONE carry slot (a bundle) in "slots" mode.
  function slotSize(itemId) {
    var bundleMult = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 1;
    var def = ITEM_DEFINITIONS[itemId];
    if (!def || !def.stackable) return 1;
    var size = Config.INVENTORY.BUNDLE_SIZE;
    if (Config.INVENTORY.BUNDLED_CATEGORIES.includes(def.category)) size *= bundleMult;
    return size;
  }

  // A capped two-tier bag: non-stackables live in `items`, stackables in the
  // `resources` Map — the same split the player inventory uses. `mode` picks the
  // capacity rule (slots vs units); `stackablesOnly` refuses unique items (the
  // basket rule). getInventory() feeds the transfer UIs.
  class StorageBag {
    constructor() {
      var capacity = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 24;
      var mode = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : "slots";
      var stackablesOnly = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : false;
      this.capacity = capacity;
      this.mode = mode;
      this.stackablesOnly = stackablesOnly;
      // "units": a fixed slot array, one small item per entry (null = free).
      this.items = mode === "units" ? new Array(capacity).fill(null) : [];
      this.resources = new Map();
      this.cropLots = [];
      this.changeCallbacks = [];
    }
    onChange(cb) {
      this.changeCallbacks.push(cb);
    }
    _notify() {
      var _iterator = _createForOfIteratorHelper(this.changeCallbacks),
        _step;
      try {
        for (_iterator.s(); !(_step = _iterator.n()).done;) {
          var cb = _step.value;
          cb(this);
        }
      } catch (err) {
        _iterator.e(err);
      } finally {
        _iterator.f();
      }
    }
    usedSlots() {
      if (this.mode === "units") {
        var _used = 0;
        var _iterator2 = _createForOfIteratorHelper(this.items),
          _step2;
        try {
          for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
            var entry = _step2.value;
            if (entry) _used += 1;
          }
        } catch (err) {
          _iterator2.e(err);
        } finally {
          _iterator2.f();
        }
        return _used;
      }
      var used = 0;
      var _iterator3 = _createForOfIteratorHelper(this.items),
        _step3;
      try {
        for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
          var item = _step3.value;
          used += itemSlots(item.id, 1);
        }
      } catch (err) {
        _iterator3.e(err);
      } finally {
        _iterator3.f();
      }
      var _iterator4 = _createForOfIteratorHelper(this.resources),
        _step4;
      try {
        for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
          var _step4$value = _slicedToArray(_step4.value, 2),
            id = _step4$value[0],
            qty = _step4$value[1];
          used += itemSlots(id, qty);
        }
      } catch (err) {
        _iterator4.e(err);
      } finally {
        _iterator4.f();
      }
      return used;
    }
    canFit(itemId) {
      var quantity = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 1;
      var def = ITEM_DEFINITIONS[itemId];
      if (!def) return false;
      if (this.stackablesOnly && !def.stackable) return false;
      if (def.stackable) {
        if (this.mode === "units") {
          return this.usedSlots() + quantity <= this.capacity;
        }
        var current = this.resources.get(itemId) || 0;
        var delta = itemSlots(itemId, current + quantity) - itemSlots(itemId, current);
        return this.usedSlots() + delta <= this.capacity;
      }
      if (this.items.some(it => it.id === itemId)) return false; // no dupe uniques
      return this.usedSlots() + 1 <= this.capacity;
    }
    add(itemId) {
      var quantity = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 1;
      var lot = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : null;
      var def = ITEM_DEFINITIONS[itemId];
      if (!def) return false;
      if (this.stackablesOnly && !def.stackable) return false;
      if (!this.canFit(itemId, quantity)) return false;
      if (def.stackable) {
        if (this.mode === "units") {
          // One item per slot, filled left to right, all-or-nothing.
          var placed = 0;
          for (var i = 0; i < this.items.length && placed < quantity; i++) {
            if (!this.items[i]) {
              this.items[i] = {
                id: itemId,
                lot: lot || null
              };
              placed++;
            }
          }
        } else {
          this.resources.set(itemId, (this.resources.get(itemId) || 0) + quantity);
        }
        if (lot) {
          for (var _i = 0; _i < quantity; _i++) this.cropLots.push(_objectSpread2({
            itemId
          }, lot));
        }
      } else {
        this.items.push(_objectSpread2({}, def));
      }
      this._notify();
      return true;
    }
    remove(itemId) {
      var quantity = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 1;
      var def = ITEM_DEFINITIONS[itemId];
      if (!def) return false;
      if (def.stackable) {
        if (this.mode === "units") {
          if (this.getQuantity(itemId) < quantity) return false;
          var _removed = 0;
          for (var i = 0; i < this.items.length && _removed < quantity; i++) {
            if (this.items[i] && this.items[i].id === itemId) {
              this.items[i] = null;
              _removed++;
            }
          }
          var taken = 0;
          this.cropLots = this.cropLots.filter(l => {
            if (l.itemId !== itemId || taken >= quantity) return true;
            taken++;
            return false;
          });
          this._notify();
          return true;
        }
        var current = this.resources.get(itemId) || 0;
        if (current < quantity) return false;
        var next = current - quantity;
        if (next <= 0) this.resources.delete(itemId);else this.resources.set(itemId, next);
        var removed = 0;
        this.cropLots = this.cropLots.filter(l => {
          if (l.itemId !== itemId || removed >= quantity) return true;
          removed++;
          return false;
        });
      } else {
        var index = this.items.findIndex(it => it.id === itemId);
        if (index === -1) return false;
        this.items.splice(index, 1);
      }
      this._notify();
      return true;
    }
    getQuantity(itemId) {
      var def = ITEM_DEFINITIONS[itemId];
      if (!def) return 0;
      if (def.stackable) {
        if (this.mode === "units") {
          var n = 0;
          var _iterator5 = _createForOfIteratorHelper(this.items),
            _step5;
          try {
            for (_iterator5.s(); !(_step5 = _iterator5.n()).done;) {
              var entry = _step5.value;
              if (entry && entry.id === itemId) n++;
            }
          } catch (err) {
            _iterator5.e(err);
          } finally {
            _iterator5.f();
          }
          return n;
        }
        return this.resources.get(itemId) || 0;
      }
      return this.items.some(it => it.id === itemId) ? 1 : 0;
    }
    has(itemId) {
      var quantity = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 1;
      return this.getQuantity(itemId) >= quantity;
    }

    // Flat list for the transfer UIs.
    //   "slots" — one entry per occupied slot (a stack spills across slots), so
    //     a full crate is visibly full and clicking moves a real bundle.
    //   "units" — one entry per TYPE, quantity = how many slots it fills, so
    //     the spill-on-drop and inventory reads stay per-type.
    getInventory() {
      if (this.mode === "units") {
        var _out = [];
        var byId = new Map();
        var _iterator6 = _createForOfIteratorHelper(this.items),
          _step6;
        try {
          for (_iterator6.s(); !(_step6 = _iterator6.n()).done;) {
            var entry = _step6.value;
            if (!entry) continue;
            byId.set(entry.id, (byId.get(entry.id) || 0) + 1);
          }
        } catch (err) {
          _iterator6.e(err);
        } finally {
          _iterator6.f();
        }
        var _iterator7 = _createForOfIteratorHelper(byId),
          _step7;
        try {
          for (_iterator7.s(); !(_step7 = _iterator7.n()).done;) {
            var _step7$value = _slicedToArray(_step7.value, 2),
              itemId = _step7$value[0],
              quantity = _step7$value[1];
            var def = ITEM_DEFINITIONS[itemId];
            if (!def) continue;
            _out.push(_objectSpread2(_objectSpread2({}, def), {}, {
              quantity,
              isStackable: true
            }));
          }
        } catch (err) {
          _iterator7.e(err);
        } finally {
          _iterator7.f();
        }
        return _out;
      }
      var out = [...this.items];
      var _iterator8 = _createForOfIteratorHelper(this.resources),
        _step8;
      try {
        for (_iterator8.s(); !(_step8 = _iterator8.n()).done;) {
          var _step8$value = _slicedToArray(_step8.value, 2),
            _itemId = _step8$value[0],
            _quantity = _step8$value[1];
          var _def = ITEM_DEFINITIONS[_itemId];
          if (!_def) continue;
          var size = slotSize(_itemId);
          var remaining = _quantity;
          while (remaining > 0) {
            var units = Math.min(size, remaining);
            out.push(_objectSpread2(_objectSpread2({}, _def), {}, {
              quantity: units,
              isStackable: true,
              stackSize: size
            }));
            remaining -= units;
          }
        }
      } catch (err) {
        _iterator8.e(err);
      } finally {
        _iterator8.f();
      }
      return out;
    }
  }

  // Hidden per-plant genetics — never shown. Higher quality/resilience reads as
  // subtly healthier plants (visual + yield), never as numbers.
  function createGenetics() {
    var base = Config.CROPS.GROWTH_BASE_SECONDS;
    return {
      growthRate: base * (0.8 + Math.random() * 0.8),
      // seconds to food maturity
      yieldBonus: Math.random() < 0.15 ? 1 : 0,
      // rare extra root on food harvest
      seedReturn: 1 + (0.5 + Math.random() * 0.5) * 0.5,
      // ~1.25–1.75 × seed yield
      quality: 0.5 + Math.random() * 0.5,
      resilience: 0.5 + Math.random() * 0.5
    };
  }

  // 0..1 progress to FOOD maturity from the cumulative in-game clock.
  function growthProgress(crop, nowSeconds) {
    var elapsed = Math.max(0, nowSeconds - crop.plantedAt);
    return Math.min(1, elapsed / crop.genetics.growthRate);
  }

  // Food maturity — the root is ready to eat. Harvesting here gives food only
  // (no seed: the plant was taken before it reproduced).
  function isMature(crop, nowSeconds) {
    return growthProgress(crop, nowSeconds) >= 1;
  }

  // 0..1 progress to SEEDING — a plant left standing past its food maturity goes
  // to seed over REPRODUCTIVE_MULT × food time.
  function reproductiveProgress(crop, nowSeconds) {
    var elapsed = Math.max(0, nowSeconds - crop.plantedAt);
    var window = crop.genetics.growthRate * Config.CROPS.REPRODUCTIVE_MULT;
    return Math.min(1, elapsed / window);
  }

  // The plant has gone to seed — seeds are takeable. Harvesting now gives viable
  // seeds only (no root; the plant spent itself on the next generation).
  function isReproductive(crop, nowSeconds) {
    return reproductiveProgress(crop, nowSeconds) >= 1;
  }

  // Total life before the plant is withered, in seconds: food time × (reproductive
  // mult + seeding window). Past this the plant is seedless and dying.
  function witheredAt(crop) {
    return crop.genetics.growthRate * (Config.CROPS.REPRODUCTIVE_MULT + Config.CROPS.BOLT_WINDOW);
  }

  // Withered — the seeding window has closed. The plant is seedless and dead;
  // there is nothing left to take. Natural death follows shortly after.
  function isWithered(crop, nowSeconds) {
    return nowSeconds - crop.plantedAt >= witheredAt(crop);
  }

  // 0..1 how fresh the seed head is when taken. 1.0 = taken the moment it went to
  // seed; 0.0 = taken right at the edge of the withered window. A head left to
  // age in the ground is a head that has started to rot.
  function seedHeadFreshness(crop, nowSeconds) {
    var window = Config.CROPS.BOLT_WINDOW / Config.CROPS.REPRODUCTIVE_MULT;
    var r = reproductiveProgress(crop, nowSeconds);
    return Math.max(0, Math.min(1, 1 - (r - 1) / window));
  }

  // Extract seeds from a mature sungrain head. This is PROCESSING, not creating:
  // the outcome belongs entirely to the plant that made the head. A healthy,
  // freshly-seeded head extracts well; an old or sickly one may give nothing at
  // all — extraction is a CHANCE, never a guarantee. The plant's hidden seedReturn
  // (its heritable seed habit) lives in the head you take, so a good seed-bearer
  // extracts for more. Returning 0 means the process failed: the head is spent
  // and no seed came out of it.
  function extractSeeds(genetics, freshness) {
    var _Config$CROPS$SEED_CO = _slicedToArray(Config.CROPS.SEED_COUNT, 2),
      min = _Config$CROPS$SEED_CO[0],
      max = _Config$CROPS$SEED_CO[1];
    var health = (genetics.quality + genetics.resilience) / 2; // 0.5..1.0
    var chance = Math.min(0.95, 0.3 + 0.6 * health * freshness);
    if (Math.random() >= chance) return 0; // the head came up empty
    var scale = (genetics.seedReturn || 1) * (0.6 + 0.4 * health) * (0.7 + 0.3 * freshness);
    return Math.max(1, Math.round((min + Math.random() * (max - min)) * scale));
  }

  var OBJECT_SPECIES = {
    // ---- ground cover (decorative) -----------------------------------------
    // Grass is an in-world object like anything else: it obeys every tile rule
    // (integer coords, one per tile, session-persistent, hover label +
    // double-click intent) so it can never overlap another object — it sits on
    // tiles nothing else claimed. It is ground cover, not a gatherable: a touch
    // or a swing only makes it sway, and it is never destroyed. Density is HIGH
    // on purpose — a field is full of grass, just like a forest is full of trees.
    grass: {
      id: "grass",
      name: "Grass",
      kind: "grass",
      role: "hand",
      yields: {
        grass: [1, 1]
      },
      texture: Config.ASSETS.GRASS_OBJECT,
      color: 0x88ff88,
      scale: Config.GRASS.SCALE ,
      lift: 0,
      density: 0.2,
      closeRoles: [],
      // Replicates the original grass: it spawned at +0.5 tile-center coords,
      // i.e. proj(tx+0.5, tz+0.5) = tile center + (0, TILE.HEIGHT/2) — the base
      // sat one tile-half below an integer tile. As a WorldObject grass lives at
      // integer coords, so this drops the sprite back to where it always looked
      // right (visually centered on the tile).
      baseOffsetY: Config.TILE.HEIGHT / 2
    },
    // ---- wild harvestables --------------------------------------------------
    reed: {
      id: "reed",
      name: "Reed",
      role: "hand",
      yields: {
        reed: [1, 2]
      },
      density: 0.03,
      color: 0x8faf5a,
      scale: 1.0,
      lift: 0,
      closeRoles: []
    },
    morrowleaf: {
      id: "morrowleaf",
      name: "Morrowleaf",
      role: "hand",
      yields: {
        morrowleaf: [1, 2]
      },
      density: 0.015,
      color: 0x6fae83,
      scale: 1.0,
      lift: 0,
      closeRoles: []
    },
    // One species, one biology. A sungrain is a sungrain whether it sprouted from a
    // seed you buried or from the wild. It has a natural life cycle (M3): grows to
    // food maturity, then — left standing — goes to seed, then is withered and
    // dies. Wild plants are born across all ages (provenance "wild"); planted ones
    // are born young when sown. The world keeps a dynamic equilibrium: wild
    // sungrains die and reform at a similar rate (see world.js wild regeneration).
    // Harvest yield is maturity-gated into THREE items:
    //   youngItem   (sungrain_sprout)   — pulled up early; raw, not much good.
    //   cropOf      (sungrain)          — food-mature root; food, ready to eat.
    //   seedItem    (mature_sungrain)   — gone to seed; NOT food — process for seeds.
    sungrain: {
      id: "sungrain",
      name: "Sungrain",
      kind: "plant",
      cropOf: "sungrain",
      youngItem: "sungrain_sprout",
      seedItem: "mature_sungrain",
      role: "hand",
      yields: {},
      density: 0.012,
      color: 0xe0b24a,
      scale: 1.0,
      lift: 0.4,
      closeRoles: [],
      // Real sungrain sprite — 32x32 source, sized by the game (textureScale)
      // with the base at the tile bottom edge so it sits flat on the ground.
      // The art carries its own colors, so it gets a brightness-only variation
      // (white base) like the trees and fieldstone.
      texture: Config.ASSETS.SUNGRAIN,
      brightnessTint: true,
      textureWidth: 32,
      textureHeight: 32,
      textureScale: 1.5,
      baseOffsetY: Config.TILE.HEIGHT / 2
    },
    fieldstone: {
      id: "fieldstone",
      name: "Fieldstone",
      role: "hand",
      yields: {
        fieldstone: [1, 2]
      },
      density: 0.015,
      color: 0x8b8578,
      scale: 0.85,
      lift: 0,
      closeRoles: [],
      // Real rock sprite — 32x32 source, sized by the game (textureScale) with
      // the base at the tile bottom edge so it sits flat on the ground. The art
      // carries its own colors, so it gets a brightness-only variation (white
      // base) like the trees — a species-color tint would dim the whole rock.
      texture: Config.ASSETS.FIELDSTONE,
      brightnessTint: true,
      textureWidth: 32,
      textureHeight: 32,
      textureScale: 1.5,
      baseOffsetY: Config.TILE.HEIGHT / 2
    },
    ashwood: {
      id: "ashwood",
      name: "Ashwood",
      role: "axe",
      yields: {
        ashwood: [2, 3]
      },
      density: 0.018,
      color: 0x7a563a,
      scale: 1.5,
      lift: 0.6,
      closeRoles: ["cutter"],
      // Two-sprite tree (temporary art): canopy.png is the leafy overhang that
      // fades around the player (see _updateCanopyFades); trunk.png is the solid
      // obstacle and never fades, so a tree is always readable at a glance.
      // Both are 128x128 billboards anchored at the base. Base sits at the tile's
      // BOTTOM edge (not the tile center), the same as grass: the collision
      // circle is centered on the tile, so a base at center would leave the
      // circle's lower half invisible — the player would bump into a tree that
      // isn't drawn there. Lowering the base puts trunk under the whole footprint.
      texture: Config.ASSETS.TREE_CANOPY,
      trunkTexture: Config.ASSETS.TREE_TRUNK,
      textureWidth: 128,
      textureHeight: 128,
      textureScale: 1.5,
      baseOffsetY: Config.TILE.HEIGHT / 2,
      // Selective collision: only ashwood blocks movement — it's a tree, a solid
      // trunk you can't walk through. Everything else (grass, sungrain, rocks,
      // reeds, flint, lumenbloom) is passable ground clutter. The collision shape
      // is a CIRCLE in tile space (center = the object's tile, radius =
      // collisionRadius) — the player's footprint circle must not overlap it;
      // movement slides along blocking tiles per-axis (player.js).
      blocksMovement: true,
      collisionRadius: 0.5
    },
    flint: {
      id: "flint",
      name: "Flint",
      role: "breaker",
      yields: {
        flint: [1, 2]
      },
      density: 0.01,
      color: 0x596b74,
      scale: 0.8,
      lift: 0,
      closeRoles: ["axe"]
    },
    lumenbloom: {
      id: "lumenbloom",
      name: "Lumenbloom",
      role: "cutter",
      yields: {
        lumenbloom: [1, 1]
      },
      density: 0.008,
      color: 0xd8f0d4,
      scale: 1.0,
      lift: 0,
      closeRoles: ["breaker"]
    },
    // ---- player-placed structures (M2: bench gating; M3/M4: behavior) ------
    workbench: {
      id: "workbench",
      name: "Workbench",
      kind: "bench",
      role: "hand",
      yields: {},
      color: 0x6b5a45,
      scale: 1.1,
      lift: 0,
      closeRoles: []
    },
    simple_crate: {
      id: "simple_crate",
      name: "Simple Crate",
      kind: "structure",
      role: "hand",
      yields: {},
      color: 0x8a6a45,
      scale: 1.0,
      lift: 0,
      closeRoles: []
    },
    drying_rack: {
      id: "drying_rack",
      name: "Drying Rack",
      kind: "structure",
      role: "hand",
      yields: {},
      color: 0xa3824f,
      scale: 1.0,
      lift: 0,
      closeRoles: []
    },
    planting_bed: {
      id: "planting_bed",
      name: "Planting Bed",
      kind: "structure",
      role: "hand",
      yields: {},
      color: 0x5f4a33,
      scale: 1.0,
      lift: 0,
      closeRoles: []
    }
  };

  // Per-wielder-role failure feedback (brief §9): a blade skids off wood, a blunt
  // club thwacks stone, a bare hand just can't. Each is felt — particles/tint/shake.
  var ROLE_FEEDBACK = {
    blade: "fail_skid",
    "club-axe": "fail_thwack",
    breaker: "fail_thwack",
    cutter: "fail_thwack",
    hand: "fail_tough"
  };
  var FEEDBACK_COLORS = {
    fail_skid: 0xffffff,
    fail_thwack: 0x9a8f7f,
    fail_tough: 0xbfbfbf
  };

  // One shared white diamond texture, tinted per species + per-object shade
  // variation. Cheapest procedural debug look while awaiting art.
  var _diamondTexture = null;
  function getDiamondTexture(app) {
    if (_diamondTexture) return _diamondTexture;
    var W = Config.TILE.WIDTH;
    var H = Config.TILE.HEIGHT;
    var g = new PIXI.Graphics();
    g.moveTo(0, -H / 2);
    g.lineTo(W / 2, 0);
    g.lineTo(0, H / 2);
    g.lineTo(-W / 2, 0);
    g.closePath();
    g.fill({
      color: 0xffffff,
      alpha: 1
    });
    _diamondTexture = app.renderer.generateTexture(g);
    _diamondTexture.source.scaleMode = "nearest";
    g.destroy({
      children: true,
      texture: false
    });
    return _diamondTexture;
  }
  function shadeColor(color, variation) {
    var r = Math.min(255, Math.max(0, (color >> 16 & 0xff) * (1 + variation)));
    var g = Math.min(255, Math.max(0, (color >> 8 & 0xff) * (1 + variation)));
    var b = Math.min(255, Math.max(0, (color & 0xff) * (1 + variation)));
    return r << 16 | g << 8 | b;
  }
  function lerpColor(a, b, t) {
    var ar = a >> 16 & 0xff,
      ag = a >> 8 & 0xff,
      ab = a & 0xff;
    var br = b >> 16 & 0xff,
      bg = b >> 8 & 0xff,
      bb = b & 0xff;
    var r = Math.round(ar + (br - ar) * t);
    var g = Math.round(ag + (bg - ag) * t);
    var bl = Math.round(ab + (bb - ab) * t);
    return r << 16 | g << 8 | bl;
  }
  class WorldObject {
    // options = { provenance: "wild"|"planted", ageFrac: 0..1 of total life }.
    // Wild spawns pass a random ageFrac so the population spans every stage of
    // life; planted crops pass 0 (born the moment you sow).
    constructor(game, x, z, speciesId, options) {
      this.game = game;
      this.x = x;
      this.z = z;
      this.species = OBJECT_SPECIES[speciesId];
      if (!this.species) {
        console.warn("[WorldObject] Unknown species ".concat(speciesId));
        this._destroyed = true;
        return;
      }
      this._destroyed = false;
      options = options || {};

      // The PIXI side of the object: container, sprite (+trunk for trees),
      // interaction ring, debug hitbox. Built inline so the object's visuals
      // live for the whole session — containers are only destroyed by
      // removeObject, never by chunk unloading (see world.unloadDistantChunks).
      this.container = new PIXI.Container();

      // Textured species (e.g. grass tufts) keep a real sprite anchored at its
      // base; everything else is the flat tinted diamond tile debug look. Per
      // species dims (textureWidth/Height) let a 128x128 tree render at full
      // size instead of being forced to the grass footprint; grass keeps the
      // default GRASS sizing + base offset.
      if (this.species.texture) {
        var tint = this._speciesTint();
        this.sprite = new PIXI.Sprite(loadTexture(this.species.texture));
        this.sprite.anchor.set(0.5, 1);
        this.sprite.width = this.species.textureWidth || Config.GRASS.WIDTH;
        this.sprite.height = this.species.textureHeight || Config.GRASS.HEIGHT;
        this.sprite.scale.set(this.species.textureScale || Config.GRASS.SCALE || 1);
        // Base scale for the plant lifecycle (updateCropVisual). The diamond
        // branch sets this; textured plants must too, or updateCropVisual sets
        // sprite.scale to undefined×mult = NaN and PIXI silently drops the
        // sprite. Base = the textureScale factor the sprite was just sized with.
        this._baseScale = this.species.textureScale || Config.GRASS.SCALE || 1;
        if (this.sprite.texture && this.sprite.texture.source) {
          this.sprite.texture.source.scaleMode = "nearest";
        }
        this.sprite.tint = tint;
        // Textured species carry a per-species base offset (grass: its original
        // +0.5 spawn put the base one tile-half below the integer tile center).
        this.sprite.position.set(0, this.species.baseOffsetY || 0);
        // The trunk is a separate sprite that NEVER fades (the canopy above is
        // the fade target, see _updateCanopyFades): the trunk is the solid
        // obstacle, so the player can always read where a tree stands even when
        // its leafy overhang has gone transparent. Added before the canopy so
        // hanging leaves still paint over the trunk top.
        if (this.species.trunkTexture) {
          this.trunk = new PIXI.Sprite(loadTexture(this.species.trunkTexture));
          this.trunk.anchor.set(0.5, 1);
          this.trunk.width = this.species.textureWidth || Config.GRASS.WIDTH;
          this.trunk.height = this.species.textureHeight || Config.GRASS.HEIGHT;
          this.trunk.scale.set(this.species.textureScale || Config.GRASS.SCALE || 1);
          if (this.trunk.texture && this.trunk.texture.source) {
            this.trunk.texture.source.scaleMode = "nearest";
          }
          this.trunk.tint = tint;
          this.trunk.position.set(0, this.species.baseOffsetY || 0);
          this.container.addChild(this.trunk);
        }
      } else {
        this.sprite = new PIXI.Sprite(getDiamondTexture(this.game.app));
        this.sprite.anchor.set(0.5, 0.5);
        this._baseScale = (this.species.scale || 1) * (0.7 + Math.random() * 0.4);
        this.sprite.scale.set(this._baseScale);
        this.sprite.tint = shadeColor(this.species.color, (Math.random() - 0.5) * 0.3);
      }
      this.container.addChild(this.sprite);

      // Interaction ring + debug hitbox: created LAZILY (first show / debug flag).
      // Every object used to allocate both Graphics unconditionally — ~2 per
      // object, ~5k live, 2 nodes each in the render walk — even though neither
      // is visible in normal play. Lazy creation kills that node overhead and
      // the steady allocation churn (the world grows wild crops constantly).
      this.ring = null;
      this._ringVisible = false;
      this.updateSpritePosition();

      // M3: plant — stamp birth moment + hidden genetics now so the clock starts
      // at birth and renders correctly on its first frame. Wild spawns are born at
      // a random fraction of their total life (the world is already old); planted
      // crops are born at 0. Provenance is recorded, never modeled as a species.
      if (this.species.kind === "plant") {
        var now = this.game.dayNight ? this.game.dayNight.totalTime : 0;
        var ageFrac = typeof options.ageFrac === "number" ? options.ageFrac : 0;
        this.provenance = options.provenance || "wild";
        this.genetics = createGenetics();
        this.plantedAt = now - ageFrac * (this.genetics.growthRate * (Config.CROPS.REPRODUCTIVE_MULT + Config.CROPS.BOLT_WINDOW));
        // Swings chip at the plant instead of instant-harvesting it (V7: no
        // accidental one-shots). HP is felt, never shown — a flash and a thud.
        this.hp = Config.CROPS.PLANT_HP;
        this._decayStart = null;
      }

      // M4: structure behaviors — a crate opens onto its own storage bag; a
      // drying rack hangs items that cure on the in-game clock. Both live on the
      // object, so they survive away/return (the object itself persists in
      // world.objects for the session).
      if (this.species.kind === "structure") {
        if (this.species.id === "simple_crate") {
          this.storage = new StorageBag(Config.INVENTORY.CRATE_SPACES);
        }
        if (this.species.id === "drying_rack") {
          this.slots = [];
          for (var i = 0; i < Config.PROCESSING.RACK_SLOTS; i++) {
            this.slots.push({
              itemId: null,
              startedAt: null
            });
          }
        }
      }
    }

    // M3: stage visuals driven by the in-game clock. FOUR stages (V7 contract):
    // young (sprout) → mature (root ready) → gone to seed (seed head swells, plant
    // dries gold) → withered (seedless, dried dark, then it decays). A withered
    // plant lingers DECAY_GRACE then dies naturally — wild sungrains dying this way
    // are what the world's dynamic equilibrium replaces. Called every frame from the
    // renderer's object loop, so plants only die around the player — diegetically.
    updateCropVisual() {
      if (this.species.kind !== "plant" || !this.sprite || this._destroyed) return;
      var now = this.game && this.game.dayNight ? this.game.dayNight.totalTime : 0;

      // Natural death: a withered plant decays after a short grace. Timed, so it
      // runs every frame regardless of the visual gate below.
      if (isWithered(this, now)) {
        if (this._decayStart == null) this._decayStart = now;
        if (now - this._decayStart >= Config.CROPS.DECAY_GRACE && this.game && this.game.world) {
          this.game.world.removeObject(this);
          return;
        }
      }

      // Visual gate: stage + 1/64th-quantized progress. Growth only moves the
      // look in sub-percent steps (and the seeding/withered visuals are constant
      // by construction — their progress clamps at 1), so the scale.set + tint
      // writes — which dirty the sprite transform/renderable — only run when the
      // look actually changes.
      var p = growthProgress(this, now);
      var stage;
      var q;
      if (p < 1) {
        stage = 0;
        q = p;
      } else if (!isReproductive(this, now)) {
        stage = 1;
        q = 1;
      } else if (!isWithered(this, now)) {
        stage = 2;
        q = 1;
      } else {
        stage = 3;
        q = 1;
      }
      var key = stage << 6 | Math.min(63, Math.round(q * 64));
      if (key === this._cropVisualKey) return;
      this._cropVisualKey = key;
      var sprout = Config.CROPS.SPROUT_SCALE;
      var scaleMult;
      var tint;
      if (stage === 0) {
        // young — pale green → species colour as the root ripens
        scaleMult = sprout + (1 - sprout) * q;
        tint = lerpColor(0x8fa86a, this.species.color, q);
      } else if (stage === 1) {
        // food-mature — root ready, full colour
        scaleMult = 1;
        tint = this.species.color;
      } else if (stage === 2) {
        // gone to seed — seed head swells, the plant dries to seed-gold
        scaleMult = 1 + 0.15 * q;
        tint = lerpColor(this.species.color, 0xc9a45c, q);
      } else {
        // withered — the seeding window closed: seedless, dried dark, shrivelling
        scaleMult = 0.85;
        tint = lerpColor(0xc9a45c, 0x4a4438, q);
      }
      this.sprite.scale.set(this._baseScale * scaleMult);
      // During a time freeze the sprite carries a grey-tinted desat variant (see
      // renderer._freezeSprite); re-applying the stage tint would re-inject the
      // species colour into the grey. Growth scale still eases (the freeze only
      // slows the crop clock), so the tint just holds at the freeze instant.
      if (!this.game._timeFrozen) this.sprite.tint = tint;
    }
    updateSpritePosition() {
      // Guard: called for every in-view object every frame, but only objects that
      // actually moved (spawn/gather/plant) need their container moved. Skipping
      // unchanged objects stops ~3,000 static containers from being marked dirty
      // per frame (each set() triggers transform recompute + instruction update).
      if (this._posX === this.x && this._posZ === this.z) return;
      this._posX = this.x;
      this._posZ = this.z;
      var screenX = (this.x - this.z) * Config.TILE.WIDTH / 2;
      var screenY = (this.x + this.z) * Config.TILE.HEIGHT / 2;
      this.container.position.set(screenX, screenY);
    }
    setRingVisible(visible) {
      if (this._destroyed || this._ringVisible === visible) return;
      this._ringVisible = visible;
      if (visible && !this.ring) this._createRing();
      if (this.ring) this.ring.visible = visible;
    }
    _createRing() {
      this.ring = new PIXI.Graphics();
      this.ring.ellipse(0, 0, Config.INTERACTION.RANGE * Config.TILE.WIDTH / 2, Config.INTERACTION.RANGE * Config.TILE.HEIGHT / 2);
      this.ring.stroke({
        width: 1.5,
        color: Config.OBJECTS.RING_COLOR,
        alpha: Config.OBJECTS.RING_ALPHA
      });
      this.ring.visible = false;
      this.container.addChild(this.ring);
    }
    _createHitbox() {
      this.hitbox = new PIXI.Graphics();
      this.hitbox.ellipse(0, 0, Config.OBJECTS.HITBOX_RADIUS * Config.TILE.WIDTH / 2, Config.OBJECTS.HITBOX_RADIUS * Config.TILE.HEIGHT / 2);
      this.hitbox.stroke({
        width: 1,
        color: 0xff00ff,
        alpha: 1
      });
      this.hitbox.visible = true;
      this.container.addChild(this.hitbox);
    }

    // A swing (fist, tool, weapon) connects with this object. Plants are NOT
    // instant-harvested by a swing — a stray or accidental hit chips 1 HP off
    // (felt as a flash + thud, no numbers) and only the PLANT_HP-th hit breaks
    // the plant open. Intent (X / double-click) still harvests at once. This is
    // what makes an out-of-range misclick harmless: a fist can no longer one-shot
    // a sprout.
    takeImpact(wielderInfo) {
      if (this._destroyed) return {
        success: false
      };
      if (this.species.kind === "plant") return this._takePlantHit(wielderInfo);
      return this._resolveImpact(wielderInfo || {
        role: "hand"
      });
    }

    // V7: swings damage, they do not harvest. HP exists so accidental blows are
    // survivable — it takes Config.CROPS.PLANT_HP hits to break a plant open, and
    // only the killing blow drops the stage yield.
    _takePlantHit(wielderInfo) {
      if (this.hp > 1) {
        this.hp--;
        this._flashTint();
        this._burstParticles(this.species.color || 0xffffff, 4, 0.5);
        console.log("[Impact] ".concat(this.species.name, " takes a blow (").concat(this.hp, "/").concat(Config.CROPS.PLANT_HP, ") \u2014 bruised, not broken"));
        return {
          success: false,
          damaged: true
        };
      }
      console.log("[Impact] ".concat(this.species.name, " breaks open under repeated blows"));
      return this._harvestCrop();
    }

    // X-interact: structures/bench get their behavior, plants harvest by stage.
    interact(player) {
      if (this._destroyed) return false;
      console.log("[Interactive] ".concat(this.species.name, " at (").concat(this.x.toFixed(1), ", ").concat(this.z.toFixed(1), ")"));
      if (this.species.kind === "plant") {
        return this._harvestCrop();
      }
      if (this.species.kind === "grass") {
        // Grass is only collected deliberately — a double-click / X pulls it up
        // and drops a tuft of grass (mostly useless, but you can want it). A
        // swing takes nothing (see _resolveImpact): slashing grass is fun, it
        // just isn't gathering.
        return this._harvest(false);
      }
      if (this.species.kind === "bench") {
        openCraftUI(this.game, {
          stations: [this.species.id]
        });
        return true;
      }
      if (this.species.kind === "structure") {
        // M4: structures with behaviors — a crate opens its storage, a drying
        // rack its curing slots. Others stay stubs.
        if (this.species.id === "simple_crate") {
          openContainerUI(this.game, this);
          return true;
        }
        if (this.species.id === "drying_rack") {
          openDryingRackUI(this.game, this);
          return true;
        }
        console.log("[Interactive] structure behavior arrives in a later pass");
        return true;
      }
      var weapon = player.inventory.getEquippedItem();
      var role = weapon && weapon.role ? weapon.role : "hand";
      var outcome = this._resolveImpact({
        role
      });
      return outcome.success;
    }
    _resolveImpact(wielder) {
      // Note: plants never reach here from takeImpact — a swing goes to
      // _takePlantHit (HP-based) instead. X-interact calls _harvestCrop directly
      // (that IS intent). This branch stays for safety/legacy paths.
      if (this.species.kind === "plant") return this._harvestCrop();

      // Decor (grass): only a SHARP edge cuts it — one blade pass SLICES the tuft
      // clean (destroyed + particles + shake) but drops NOTHING: grass only
      // yields a collectible when deliberately harvested (double-click / X),
      // never from a stray or casual swing. Anything not sharp (hand, club/
      // breaker, axe) swings straight through — `felt: false` tells combat to
      // skip even the miss-thud so a wrong hit reads as literally nothing.
      if (this.species.kind === "grass") {
        var _role = wielder && wielder.role || "hand";
        if (_role === "blade" || _role === "cutter") {
          return this._sliceDown();
        }
        return {
          success: false,
          felt: false
        };
      }

      // Non-gatherable fixtures (bench/structures) can't be harvested.
      if (this.species.kind && this.species.kind !== "gather") {
        this._fail("hand");
        return {
          success: false
        };
      }
      var role = wielder && wielder.role || "hand";
      var req = this.species.role;

      // Hand-ok species, no requirement, or exact tool match — full gather.
      if (!req || req === "hand" || role === req) return this._harvest(false);

      // Wrong-but-close tool — reduced yield (e.g. cutter on ashwood: 1, not 2-3).
      if (this.species.closeRoles && this.species.closeRoles.indexOf(role) !== -1) {
        return this._harvest(true);
      }
      this._fail(role);
      return {
        success: false
      };
    }
    _harvest(reduced) {
      if (this._destroyed) return {
        success: false
      };
      var gathered = [];
      for (var _i = 0, _Object$entries = Object.entries(this.species.yields); _i < _Object$entries.length; _i++) {
        var _Object$entries$_i = _slicedToArray(_Object$entries[_i], 2),
          itemId = _Object$entries$_i[0],
          _Object$entries$_i$ = _slicedToArray(_Object$entries$_i[1], 2),
          min = _Object$entries$_i$[0],
          max = _Object$entries$_i$[1];
        // Wrong-but-close tool yields *less* than a proper gather (e.g. cutter on
        // ashwood: 1, not 2-3) — felt as a hint cue, never displayed.
        var qty = reduced ? Math.max(1, min - 1) : min + Math.floor(Math.random() * (max - min + 1));
        if (qty <= 0) continue;
        if (this.game && this.game.world) {
          this.game.world.spawnCollectible(this.x, this.z, itemId, qty);
        }
        gathered.push("".concat(qty, " ").concat(itemId));
      }
      this._burstParticles(this.species.color, reduced ? 8 : 12);
      // Hidden per-species mastery counter (no UI — felt only).
      if (this.game && this.game.world && this.game.world.recordHarvest) {
        this.game.world.recordHarvest(this.species.id);
      }
      var fam = this.game && this.game.world && this.game.world.familiarity && this.game.world.familiarity[this.species.id] || 1;
      console.log("[Gather] ".concat(this.species.name).concat(reduced ? " (partial — wrong tool)" : "", ": ").concat(gathered.join(", "), " (familiarity ").concat(fam, ")"));
      if (this.game && this.game.world) this.game.world.removeObject(this);
      return {
        success: true,
        reduced
      };
    }

    // V7: a sharp edge cuts grass clean — the tuft is destroyed (particles, gone)
    // with the swing's shake, but NOTHING drops and no harvest is recorded. Grass
    // only yields a collectible via deliberate _harvest (interact), never from a
    // casual slash.
    _sliceDown() {
      if (this._destroyed) return {
        success: true
      };
      // Evergreen flecks — a plain, solid evergreen.
      this._burstParticles(0x8ECCB3, 10);
      if (this.game && this.game.world) this.game.world.removeObject(this);
      return {
        success: true
      };
    }
    _fail(role) {
      var feedback = ROLE_FEEDBACK[role] || "fail_tough";
      this._burstParticles(FEEDBACK_COLORS[feedback] || 0xffffff, 5, 0.6);
      this._flashTint();
      throttledLog("gather", "[Gather] ".concat(this.species.name, ": ").concat(feedback, " (needs \"").concat(this.species.role, "\", have \"").concat(role, "\")"));
    }

    // M3: harvest a plant by its life stage. ONE biology, four stages (V7
    // contract): young → food-mature → gone-to-seed → withered. A harvest is never
    // both and there are NO soft locks — the player may destroy anything at any
    // stage. The yield is maturity-gated into three items: a young plant pulled up
    // gives a raw sprout (you ALWAYS get something — it's just too raw to be much
    // good), a food-mature plant gives the root (food), a gone-to-seed plant gives
    // the seed head (mature sungrain — not food, process it for seeds), and a
    // withered plant gives nothing (it already gave its seeds away). That is why
    // click-to-harvest is double-click intent (player.js / isometric.js).
    _harvestCrop() {
      if (this._destroyed) return {
        success: false
      };
      var now = this.game && this.game.dayNight ? this.game.dayNight.totalTime : 0;
      var p = growthProgress(this, now);

      // YOUNG — not food-mature. The player may still pull it up; they get a raw
      // sprout — something, always, but not what they wanted (too raw to be much
      // good, and the seed is gone). No refusal: the lesson.
      if (p < 1) {
        var youngItem = this.species.youngItem || this.species.cropOf;
        this.game.world.spawnCollectible(this.x, this.z, youngItem, 1);
        this._burstParticles(0x8fa86a, 6, 0.5);
        this._flashTint();
        console.log("[Uproot] young ".concat(this.species.name, " pulled up early \u2014 +1 ").concat(youngItem, " (raw, not much good; the seed is gone).") + (""));
        this.game.world.removeObject(this);
        return {
          success: true
        };
      }
      var base = this.species.cropOf || "sungrain";

      // WITHERED — the seeding window closed; the plant gave its seeds away and
      // is dead. Nothing to take, no root, no seed. This is "too late".
      if (isWithered(this, now)) {
        this._burstParticles(0x4a4438, 6, 0.5);
        this._flashTint();
        console.log("[Harvest] ".concat(this.species.name, " withered \u2014 seedless and dead, nothing to take."));
        this.game.world.removeObject(this);
        return {
          success: true
        };
      }

      // GONE TO SEED — reproductive maturity. Not food: the plant spent its root
      // on the seed head. Take the head (mature sungrain) and process it to
      // extract the seeds (see the extraction recipe). The head carries the
      // plant's hidden genetics + head freshness, so extraction belongs entirely
      // to that plant — a good fresh head yields; an old or sickly one may not.
      if (isReproductive(this, now)) {
        var seedItem = this.species.seedItem || "mature_sungrain";
        var lot = {
          genetics: this.genetics,
          freshness: seedHeadFreshness(this, now)
        };
        this.game.world.spawnCollectible(this.x, this.z, seedItem, 1, null, lot);
        this._burstParticles(0xc9a45c, 14);
        if (this.game.world.recordHarvest) this.game.world.recordHarvest("sungrain");
        console.log("[Harvest] ".concat(this.species.name, " (gone to seed): +1 ").concat(seedItem, " \u2014 not food, process it for seeds"));
        this.game.world.removeObject(this);
        return {
          success: true
        };
      }

      // FOOD-MATURE — root ready, plant not yet gone to seed. Root only.
      var qty = 1 + (this.genetics.yieldBonus || 0);
      this.game.world.spawnCollectible(this.x, this.z, base, qty);
      this._burstParticles(this.species.color, 14);
      if (this.game.world.recordHarvest) this.game.world.recordHarvest("sungrain");
      // hidden genetics drift — "these plants seem healthier" (no stats)
      if (Math.random() < 0.15) console.log("[Crop] these plants seem healthier than before...");
      console.log("[Harvest] ".concat(this.species.name, " (root): +").concat(qty, " ").concat(base) + (" — no seed, pulled before it went to seed"));
      this.game.world.removeObject(this);
      return {
        success: true
      };
    }

    // Subtle per-object tint variation — the former grass.js approach: a small
    // ±10% swing (Math.random() * 0.2 - 0.1) around the art's base tone, so
    // identical sprites don't read as flat clones while the art keeps its own
    // colors. Species whose PNG carries its own colors (trees, fieldstone) base
    // on white (brightness-only); grass bases on its green because its green
    // art matches its green species color.
    _speciesTint() {
      var base = this.species.trunkTexture || this.species.brightnessTint ? 0xffffff : this.species.color;
      return shadeColor(base, Math.random() * 0.2 - 0.1);
    }
    _flashTint() {
      var original = this.sprite.tint;
      this.sprite.tint = 0xfff0d8;
      setTimeout(() => {
        if (this.sprite && !this._destroyed) this.sprite.tint = original;
      }, 180);
    }

    // Decor reaction (grass): a brief sway + pale flash. Felt, never numbers,
    // and never destructive — grass is ground cover, not a harvestable.
    _sway() {
      if (this._destroyed || !this.sprite) return false;
      console.log("[Grass] at (".concat(this.x.toFixed(1), ", ").concat(this.z.toFixed(1), ") sways"));
      this._wiggleUntil = performance.now() + 350;
      this.sprite.tint = 0xffffaa;
      clearTimeout(this._swayTimer);
      this._swayTimer = setTimeout(() => {
        if (this.sprite && !this._destroyed) {
          this.sprite.tint = this._speciesTint();
        }
      }, 350);
      return true;
    }
    _burstParticles(color, count) {
      var alpha = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 0.7;
      if (!this.game || !this.game.renderer) return;
      for (var i = 0; i < count; i++) {
        var angle = Math.random() * Math.PI * 2;
        var speed = 0.04 + Math.random() * 0.05;
        var p = Particle.obtain(this.game, this.x, this.z, {
          velocity: {
            x: Math.cos(angle) * speed,
            z: Math.sin(angle) * speed - 0.01
          },
          lifetime: 400 + Math.random() * 300,
          size: 2 + Math.random() * 3,
          color,
          alpha,
          gravity: -0.00002,
          scaleOverTime: true
        });
        this.game.particles.push(p);
      }
    }
    destroy() {
      if (this._destroyed) return;
      this._destroyed = true;
      try {
        if (this.container) {
          if (this.container.parent) this.container.parent.removeChild(this.container);
          this.container.destroy({
            children: true,
            texture: false
          });
        }
      } catch (e) {
        console.warn("[WorldObject] error destroying:", e);
      }
      this.container = null;
      this.sprite = null;
      this.trunk = null;
      this.ring = null;
      this.hitbox = null;
      this.game = null;
    }
  }

  class World {
    constructor(game) {
      this.game = game;

      // Terrain chunks (tiles)
      this.chunks = new Map(); // Map<"cx,cz", { blocks, needsUpdate }>

      // Enemy spatial index (single source of truth)
      this.chunkEnemies = new Map(); // Map<"cx,cz", Set<Enemy>>

      // World objects — two registries (see update.md §3):
      //   objects (Set, session-persistent) = source of truth, survives chunk
      //   unload; chunkObjects (Map) = spatial index rebuilt per loaded chunk.
      this.objects = new Set();

      // Chunk pool cache ("the train"): terrain + objects for the ring one step
      // past the load window are pre-generated here (NOT into the live world),
      // so a border crossing PROMOTES a ready chunk instead of generating on
      // demand. Cache chunks carry no enemies (the dice rolls at promotion) and
      // no render containers; entries are dropped when they leave the ring.
      this._chunkCache = new Map();
      // In-flight pre-generations: a cached chunk builds its ~90 objects over
      // several frames (stepCachedChunk) so no single frame pays the whole
      // spawn cost. At most one entry is ever in flight.
      this._pregenQueue = new Map();
      this._speciesList = Object.values(OBJECT_SPECIES);
      this.chunkObjects = new Map();
      this._chunkObjectsSeeded = new Set();

      // Movement collision index (V7): a tile-keyed Map of the LIVE objects whose
      // species.blocksMovement (only ashwood/trees). Query window is a 3x3 tile
      // scan, so collision is O(1) per checked tile — no per-frame scan of the
      // whole world. Maintained in addObject/removeObject. Keyed by nested numeric
      // tx -> Map<tz, entry> (not "tx,tz" strings) so the per-frame LOS/movement
      // tile scans never allocate a string per tile.
      this._blockingTiles = new Map(); // tx -> Map<tz, { radius, obj }>

      // V7 breadcrumb counter — every suspicious search is stamped with a unique
      // crumb id so enemies can remember which search they already concluded and
      // refuse to be re-infected with the same crumb via propagation (the infinite
      // re-search loop). Monotonic, never reused.
      this._crumbCounter = 0;

      // Chunk-window key cache: getNearbyEnemies/Objects run per enemy per frame
      // and build 9-25 `${cx},${cz}` strings per call (~1,500 strings/frame at
      // high density). A window only changes when a body crosses a chunk
      // boundary, so cache the key list per (radius, chunk) and stop allocating.
      this._windowKeyCache = new Map();

      // Collectibles management
      this.collectibles = new Set();

      // M2 hidden per-species mastery counter (no UI — felt only). Incremented on
      // every successful harvest; exposed for debug, never for a player meter.
      this.familiarity = {};

      // Use config if provided
      this.chunkSize = Config.WORLD && Config.WORLD.CHUNK_SIZE ? Config.WORLD.CHUNK_SIZE : 16;

      // Add cache properties
      this._enemiesDirty = true;
      this._cachedEnemiesArray = [];
    }

    // ---------------------------
    // Public read-only aggregate:
    // ---------------------------
    get enemies() {
      return this.enemiesArray;
    }
    get enemiesArray() {
      if (this._enemiesDirty) {
        var result = [];
        var _iterator = _createForOfIteratorHelper(this.chunkEnemies.values()),
          _step;
        try {
          for (_iterator.s(); !(_step = _iterator.n()).done;) {
            var set = _step.value;
            var _iterator2 = _createForOfIteratorHelper(set),
              _step2;
            try {
              for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
                var e = _step2.value;
                result.push(e);
              }
            } catch (err) {
              _iterator2.e(err);
            } finally {
              _iterator2.f();
            }
          }
        } catch (err) {
          _iterator.e(err);
        } finally {
          _iterator.f();
        }
        this._cachedEnemiesArray = result;
        this._enemiesDirty = false;
      }
      return this._cachedEnemiesArray;
    }

    // ---------------------------
    // Enemy lifecycle
    // ---------------------------
    spawnEnemy(x, z) {
      // NOTE: later switch to pool.acquire(x,z)
      var enemy = new Slime(this.game, x, z);
      var chunkId = this.getChunkId(x, z);
      this._addEnemyToChunk(enemy, chunkId);
      this._enemiesDirty = true;
      return enemy;
    }
    moveEnemy(enemy, newX, newZ) {
      // V7: trees block enemies too. Resolve BEFORE committing so no movement
      // path — chase, wander, orbit, tackle, knockback, death-slide — ever leaves
      // an enemy inside a trunk, and the spatial index reflects the final spot.
      // (The AI's checkCollision already steers around trunks in the main path;
      // this is the guaranteed net for every path, and it doubles as a "no
      // clipping" invariant for the whole enemy.)
      var r = typeof enemy.radius === "number" ? enemy.radius : Config.ENEMY.HITBOX_RADIUS;
      var resolved = this.resolveCollisionPoint(newX, newZ, r);
      newX = resolved.x;
      newZ = resolved.z;
      var oldChunk = this.getChunkId(enemy.x, enemy.z);
      var newChunk = this.getChunkId(newX, newZ);
      if (oldChunk !== newChunk) {
        this._removeEnemyFromAllChunks(enemy);
        this._addEnemyToChunk(enemy, newChunk);
        this._enemiesDirty = true;
      }
      enemy.x = newX;
      enemy.z = newZ;
    }
    destroyEnemy(enemy) {
      var silent = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
      if (!silent) {
        this.dropItemsFromEnemy(enemy);
        this.alertNearbyEnemies(enemy.x, enemy.z, Config.ENEMY.VISUAL_RANGE, 'death');
      }
      this._removeEnemyFromAllChunks(enemy);
      this._enemiesDirty = true;
      try {
        if (enemy && typeof enemy.destroy === "function") {
          enemy.destroy(silent);
        }
      } catch (e) {
        console.warn("[World] error destroying enemy:", e);
      }
    }
    dropItemsFromEnemy(enemy) {
      var drops = this.getEnemyDrops(enemy);
      drops.forEach(_ref => {
        var _ref2 = _slicedToArray(_ref, 2),
          itemId = _ref2[0],
          quantity = _ref2[1];
        // Create physical collectible in the world
        var collectible = new Collectible(this.game, enemy.x, enemy.z, itemId, quantity);
        if (collectible.itemDef) {
          // Only add if item definition exists
          this.collectibles.add(collectible);

          // Add slight random offset for multiple drops
          if (drops.length > 1) {
            collectible.x += (Math.random() - 0.5) * 0.5;
            collectible.z += (Math.random() - 0.5) * 0.5;
          }
        }
      });
    }
    getEnemyDrops(enemy) {
      var drops = [];
      if (enemy.constructor.name === 'Slime') {
        // Slime always drops 1 slime
        drops.push(['slime', 1]);

        // M2: a pop always leaves residue behind (crafting material)
        drops.push(['slime_residue', 1]);

        // Rare drop chance for weapons
        if (Math.random() < 0.02) {
          // 2% chance
          drops.push(['shadow_kunai', 1]);
        }
      }

      // Add more enemy types here
      // if (enemy.constructor.name === 'Goblin') {
      //     drops.push(['gold_coin', Math.floor(Math.random() * 3) + 1]);
      //     if (Math.random() < 0.05) {
      //         drops.push(['basic_sword', 1]);
      //     }
      // }

      return drops;
    }
    updateCollectibles(delta) {
      var _iterator3 = _createForOfIteratorHelper(this.collectibles),
        _step3;
      try {
        for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
          var collectible = _step3.value;
          if (!collectible.update(delta)) {
            // Remove if update returns false (collected)
            this.removeCollectible(collectible);
          }
        }
      } catch (err) {
        _iterator3.e(err);
      } finally {
        _iterator3.f();
      }
    }

    // Add method to remove collectible
    removeCollectible(collectible) {
      collectible.destroy();
      this.collectibles.delete(collectible);
    }
    // Add method to spawn collectible directly (for testing/chests).
    // `lot` carries hidden plant traits (genetics + head freshness) for items
    // whose value belongs to the plant that produced them (a mature sungrain
    // head remembers the plant it came from through pick-up and crafting).
    spawnCollectible(x, z, itemId) {
      var quantity = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : 1;
      var throwFrom = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : null;
      var lot = arguments.length > 5 && arguments[5] !== undefined ? arguments[5] : null;
      var collectible = new Collectible(this.game, x, z, itemId, quantity, throwFrom, lot);
      if (collectible.itemDef) {
        this.collectibles.add(collectible);
        return collectible;
      }
      return null;
    }
    stressSpawn() {
      var count = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 50;
      for (var i = 0; i < count; i++) {
        var x = (Math.random() - 0.5) * 20; // 200x200 area
        var z = (Math.random() - 0.5) * 20;
        this.spawnEnemy(x, z);
      }
    }

    // More explicit remove API (useful when pooling later)
    removeEnemyReference(enemy) {
      // Removes references without destroying (for pooling)
      this._removeEnemyFromAllChunks(enemy);
      this._enemiesDirty = true;
    }

    // ---------------------------
    // Spatial queries
    // ---------------------------
    getEnemiesInChunk(chunkId) {
      // Return a new Set copy so callers can't mutate internal sets
      var s = this.chunkEnemies.get(chunkId);
      return s ? new Set(s) : new Set();
    }

    // Cached list of the chunk-id strings covering a (chunkRadius, cx, cz)
    // window. Rebuilt only when the window actually changes (a body crosses a
    // chunk boundary) — otherwise reused verbatim across all the per-frame calls.
    // Nested Maps (radius → cx → cz), NOT a bit-packed number key: negative
    // chunk coords are two's-complement and their high bits would collide with
    // the radius bits ((1 << 28) | (-1 << 16) === (0 << 28) | (-1 << 16)), which
    // made the hover query's single-chunk list answer the renderer's big-window
    // query and blank every other chunk's objects. Maps are collision-free.
    _windowKeys(cx, cz, chunkRadius) {
      var byRadius = this._windowKeyCache.get(chunkRadius);
      if (!byRadius) {
        byRadius = new Map();
        this._windowKeyCache.set(chunkRadius, byRadius);
      }
      var byCx = byRadius.get(cx);
      if (!byCx) {
        byCx = new Map();
        byRadius.set(cx, byCx);
      }
      var keys = byCx.get(cz);
      if (!keys) {
        keys = [];
        for (var dx = -chunkRadius; dx <= chunkRadius; dx++) {
          for (var dz = -chunkRadius; dz <= chunkRadius; dz++) {
            keys.push("".concat(cx + dx, ",").concat(cz + dz));
          }
        }
        byCx.set(cz, keys);
      }
      return keys;
    }
    getNearbyEnemies(x, z) {
      var chunkRadius = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 1;
      var out = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : null;
      var cx = Math.floor(x / this.chunkSize);
      var cz = Math.floor(z / this.chunkSize);
      // Plain array, not a Set: every enemy lives in exactly one chunk, so the
      // window can never yield a duplicate. Pass `out` to reuse a caller-owned
      // array (enemies do, per frame) and skip the per-call allocation entirely.
      var nearby = out || [];
      nearby.length = 0;
      var keys = this._windowKeys(cx, cz, chunkRadius);
      for (var i = 0; i < keys.length; i++) {
        var set = this.chunkEnemies.get(keys[i]);
        if (set) {
          var _iterator4 = _createForOfIteratorHelper(set),
            _step4;
          try {
            for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
              var e = _step4.value;
              nearby.push(e);
            }
          } catch (err) {
            _iterator4.e(err);
          } finally {
            _iterator4.f();
          }
        }
      }
      return nearby;
    }

    // ---------------------------
    // Chunk / terrain management
    // ---------------------------
    updateChunks(centerX, centerZ) {
      var chunkX = Math.floor(centerX / this.chunkSize);
      var chunkZ = Math.floor(centerZ / this.chunkSize);

      // Synchronous generation (win 22's time-slicing reverted): every missing
      // chunk is built in one pass, so the world appears whole at boot and a
      // border crossing costs one concentrated spike frame. Spreading the same
      // total work over several frames just made the stutter last longer and
      // streamed the world in from black — worse in real gameplay.
      for (var dx = -Config.PLAYER.CHUNK_LOAD_DISTANCE; dx <= Config.PLAYER.CHUNK_LOAD_DISTANCE; dx++) {
        for (var dz = -Config.PLAYER.CHUNK_LOAD_DISTANCE; dz <= Config.PLAYER.CHUNK_LOAD_DISTANCE; dz++) {
          var targetX = chunkX + dx;
          var targetZ = chunkZ + dz;
          var id = "".concat(targetX, ",").concat(targetZ);
          if (!this.chunks.has(id)) {
            var cached = this._chunkCache.get(id);
            if (cached) this.promoteChunk(targetX, targetZ);else this._generateChunk(targetX, targetZ);
          }
        }
      }

      // Unload distant chunks (and their enemies)
      this.unloadDistantChunks(centerX, centerZ);
    }

    // Pre-generate a chunk into the POOL CACHE (terrain + objects + spatial
    // index — NO enemy, NO live chunks entry, NO container). Objects register
    // into the session-persistent Set exactly once (seeded), so promotion is a
    // zero-cost handover and a dropped entry re-caches cleanly later.
    // The ~90 object spawns are sliced: beginCachedChunk starts the chunk and
    // stepCachedChunk builds a batch of tiles per frame (see isometric's
    // _warmChunks) — no single frame pays the whole spawn cost.
    beginCachedChunk(cx, cz) {
      var id = "".concat(cx, ",").concat(cz);
      var chunk = {
        cx,
        cz,
        blocks: this.generateTerrain(cx, cz),
        needsUpdate: true,
        _nextX: 0,
        _nextZ: 0
      };
      this._pregenQueue.set(id, chunk);
      return chunk;
    }

    // Build the next `tilesPerStep` tiles of an in-flight cached chunk. Returns
    // true when the chunk is COMPLETE (moved into _chunkCache + spatial index
    // rebuilt) or vanished; false while it still has tiles left.
    stepCachedChunk(id, tilesPerStep) {
      var chunk = this._pregenQueue.get(id);
      if (!chunk) return true;
      // The player crossed into this chunk while it was building — the live
      // generation (or promotion) owns it now; drop the pending copy.
      if (this.chunks.has(id) || this._chunkCache.has(id)) {
        this._pregenQueue.delete(id);
        return true;
      }
      // CRITICAL: never spawn a second object set for a chunk that was already
      // spawned (live gen or a previous cache pass). The persistent Set holds
      // its objects forever; re-seeding would double every window scan.
      if (this._chunkObjectsSeeded.has(id)) {
        chunk._nextX = this.chunkSize;
      } else {
        var n = tilesPerStep;
        while (n-- > 0 && chunk._nextX < this.chunkSize) {
          this._spawnObjectAt(chunk.cx, chunk.cz, chunk._nextX, chunk._nextZ);
          chunk._nextZ++;
          if (chunk._nextZ >= this.chunkSize) {
            chunk._nextZ = 0;
            chunk._nextX++;
          }
        }
      }
      if (chunk._nextX >= this.chunkSize) {
        this._pregenQueue.delete(id);
        this._chunkCache.set(id, chunk);
        this._chunkObjectsSeeded.add(id);
        this._rebuildChunkObjects(id);
        return true;
      }
      return false;
    }

    // The per-tile wild-spawn body shared by generateObjects (live chunks) and
    // stepCachedChunk (pool cache). One object per tile max.
    _spawnObjectAt(chunkX, chunkZ, x, z) {
      var size = this.chunkSize;
      // Integer coords (NOT +0.5 cell centers) — the ground renders each tile
      // diamond centered on proj(tx,tz), and the player stands at integers,
      // so an object at (tx,tz) sits dead-center on its parent tile.
      var worldX = chunkX * size + x;
      var worldZ = chunkZ * size + z;
      // Skip tiles already claimed (e.g. a placed structure) so wild spawns
      // never stack on top of something the player built.
      if (this._hasObjectAt(worldX, worldZ)) return;
      // Spawn safety (V7): never seed a blocking object (tree) within
      // SPAWN_SAFE_RADIUS of the origin so the player can't be born inside a
      // trunk. The per-frame penetration resolver is the safety net beyond
      // that (any other path that overlaps a tree pushes the player out).
      var nearSpawn = Math.hypot(worldX, worldZ) < (Config.PLAYER.SPAWN_SAFE_RADIUS || 2);
      var _iterator5 = _createForOfIteratorHelper(this._speciesList),
        _step5;
      try {
        for (_iterator5.s(); !(_step5 = _iterator5.n()).done;) {
          var species = _step5.value;
          if (species.blocksMovement && nearSpawn) continue;
          if (Math.random() < this._speciesDensity(species)) {
            // Plants spawn into the world already middle-aged: the land is old,
            // so a wild sungrain may be young, food-mature, gone to seed, or
            // nearly withered. That variance is what makes finding a takeable wild
            // seed a matter of timing, not of a guaranteed gift.
            var obj = species.kind === "plant" ? new WorldObject(this.game, worldX, worldZ, species.id, {
              provenance: "wild",
              ageFrac: Math.random()
            }) : new WorldObject(this.game, worldX, worldZ, species.id);
            this.addObject(obj);
            break; // one wild object per tile max
          }
        }
      } catch (err) {
        _iterator5.e(err);
      } finally {
        _iterator5.f();
      }
    }

    // Hand a cached chunk to the live world at a border crossing. No generation
    // work happens here — the enemy dice rolls (arrival timing), the terrain,
    // objects, and spatial index are all already done.
    promoteChunk(cx, cz) {
      var id = "".concat(cx, ",").concat(cz);
      if (this._pregenQueue.has(id)) {
        // A partial build was aborted by the crossing. Mark the chunk seeded so
        // its partial wild objects are never duplicated by a later cache pass —
        // the live generation indexes them as-is (a sparse chunk is fine,
        // duplicates would double every window scan).
        this._chunkObjectsSeeded.add(id);
        this._pregenQueue.delete(id);
      }
      var chunk = this._chunkCache.get(id);
      if (!chunk) return null;
      this._chunkCache.delete(id);
      this.chunks.set(id, chunk);
      if (Math.random() < Config.ENEMY.SPAWN_RATE) {
        var worldX = cx * this.chunkSize + Math.random() * this.chunkSize;
        var worldZ = cz * this.chunkSize + Math.random() * this.chunkSize;
        this.spawnEnemy(worldX, worldZ);
      }
      return chunk;
    }

    // Drop a cached chunk that left the warm ring. Objects stay in the
    // session-persistent Set (same as an unloaded chunk); the spatial index
    // entry is removed and rebuilt from the Set if the chunk is ever re-cached
    // (_chunkObjectsSeeded prevents double spawns).
    dropCachedChunk(id) {
      if (!this._chunkCache.delete(id)) return;
      this.chunkObjects.delete(id);
    }
    _generateChunk(targetX, targetZ) {
      var id = "".concat(targetX, ",").concat(targetZ);
      var chunk = {
        cx: targetX,
        cz: targetZ,
        blocks: this.generateTerrain(targetX, targetZ),
        needsUpdate: true
      };
      this.chunks.set(id, chunk);

      // Seed world objects (idempotent — persistent Set survives reloads)
      this.generateObjects(targetX, targetZ);

      // Random enemy spawning
      if (Math.random() < Config.ENEMY.SPAWN_RATE) {
        var worldX = targetX * this.chunkSize + Math.random() * this.chunkSize;
        var worldZ = targetZ * this.chunkSize + Math.random() * this.chunkSize;
        this.spawnEnemy(worldX, worldZ);
      }
    }

    // ---------------------------
    // World object lifecycle (session-persistent)
    // ---------------------------
    generateObjects(chunkX, chunkZ) {
      var id = "".concat(chunkX, ",").concat(chunkZ);
      // Seed each chunk exactly once per session; on revisit just rebuild the
      // spatial index from the persistent Set (objects never die on unload).
      if (this._chunkObjectsSeeded.has(id)) return this._rebuildChunkObjects(id);
      this._chunkObjectsSeeded.add(id);
      var size = this.chunkSize;
      for (var x = 0; x < size; x++) {
        for (var z = 0; z < size; z++) {
          this._spawnObjectAt(chunkX, chunkZ, x, z);
        }
      }
      return this._rebuildChunkObjects(id);
    }

    // Spawn density for a species: Config.SPAWN.DENSITIES overrides the species
    // table, so debugging can zero out every wild plant except the one under test
    // without touching worldObject.js. `undefined` in config → species default.
    _speciesDensity(species) {
      var overridden = Config.SPAWN && Config.SPAWN.DENSITIES && Config.SPAWN.DENSITIES[species.id];
      if (overridden !== undefined) return overridden;
      return species.density !== undefined ? species.density : 0;
    }
    _rebuildChunkObjects(chunkId) {
      var set = this.chunkObjects.get(chunkId) || new Set();
      set.clear();
      var _iterator6 = _createForOfIteratorHelper(this.objects),
        _step6;
      try {
        for (_iterator6.s(); !(_step6 = _iterator6.n()).done;) {
          var obj = _step6.value;
          if (this.getChunkId(obj.x, obj.z) === chunkId) {
            set.add(obj);
          }
        }
      } catch (err) {
        _iterator6.e(err);
      } finally {
        _iterator6.f();
      }
      this.chunkObjects.set(chunkId, set);
      return set;
    }
    addObject(obj) {
      if (!obj || obj._destroyed) return;
      this.objects.add(obj);
      var chunkId = this.getChunkId(obj.x, obj.z);
      if (!this.chunkObjects.has(chunkId)) this.chunkObjects.set(chunkId, new Set());
      this.chunkObjects.get(chunkId).add(obj);
      if (obj.species && obj.species.blocksMovement) {
        // V7 size-dependent collision: the blocking radius scales with this tree's
        // ACTUAL body (_baseScale = species scale × per-instance 0.7–1.1 variation),
        // so a fat tree blocks more than a sapling. Computed once at add — the
        // index was already per-entry, so movement/LOS cost is identical.
        var sp = obj.species;
        var baseScale = typeof obj._baseScale === 'number' ? obj._baseScale : sp.scale || 1;
        var radius = (sp.collisionRadius || 0.5) * (baseScale / (sp.scale || 1));
        obj._collisionRadius = radius;
        var tx = Math.round(obj.x);
        var tz = Math.round(obj.z);
        if (!this._blockingTiles.has(tx)) this._blockingTiles.set(tx, new Map());
        this._blockingTiles.get(tx).set(tz, {
          radius,
          obj
        });
      }
    }
    removeObject(obj) {
      if (!obj) return;
      this.objects.delete(obj);
      var chunkId = this.getChunkId(obj.x, obj.z);
      var set = this.chunkObjects.get(chunkId);
      if (set) {
        set.delete(obj);
        if (set.size === 0) this.chunkObjects.delete(chunkId);
      }
      var tx = Math.round(obj.x);
      var tz = Math.round(obj.z);
      var row = this._blockingTiles.get(tx);
      if (row) {
        row.delete(tz);
        if (row.size === 0) this._blockingTiles.delete(tx);
      }
      try {
        if (typeof obj.destroy === "function") obj.destroy();
      } catch (e) {
        console.warn("[World] error destroying object:", e);
      }
    }

    // M2: hidden per-species mastery counter. Incremented on every successful
    // harvest (see worldObject._harvest). No UI — internal, felt only.
    recordHarvest(speciesId) {
      this.familiarity[speciesId] = (this.familiarity[speciesId] || 0) + 1;
    }

    // M2: place a crafted structure item as a persistent WorldObject. Snaps to
    // the integer tile nearest the player (matches the wild seeding grid).
    placeStructure(speciesId, x, z) {
      if (!OBJECT_SPECIES[speciesId]) {
        console.warn("[World] cannot place unknown species ".concat(speciesId));
        return null;
      }
      var tx = Math.round(x);
      var tz = Math.round(z);
      var ground = this.sampleTerrain(tx, tz);
      if (ground !== "grass") {
        console.warn("[World] cannot place ".concat(speciesId, " on ").concat(ground));
        return null;
      }
      if (this._hasObjectAt(tx, tz)) {
        console.warn("[World] tile (".concat(tx, ", ").concat(tz, ") already occupied"));
        return null;
      }
      var obj = new WorldObject(this.game, tx, tz, speciesId);
      this.addObject(obj);
      console.log("[World] placed ".concat(speciesId, " at (").concat(obj.x, ", ").concat(obj.z, ")"));
      return obj;
    }

    // True if any live object (wild or placed) sits on the exact integer tile.
    _hasObjectAt(x, z) {
      return this.getObjectAt(x, z) !== null;
    }

    // The blocking circles (if any) whose tiles are within a radius r of (x,z).
    // Used by the player's penetration resolver (move-then-resolve sliding) and
    // by the collision debug overlay. `out` lets callers reuse an owned array
    // (enemies pass one — checkCollision runs 1-10x per frame) instead of
    // allocating a fresh array per call.
    getBlockingTilesNear(x, z, r) {
      var out = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : null;
      var result = out || [];
      result.length = 0;
      var minX = Math.floor(x - r),
        maxX = Math.floor(x + r);
      var minZ = Math.floor(z - r),
        maxZ = Math.floor(z + r);
      for (var tx = minX; tx <= maxX; tx++) {
        var row = this._blockingTiles.get(tx);
        if (!row) continue;
        for (var tz = minZ; tz <= maxZ; tz++) {
          var entry = row.get(tz);
          if (entry) result.push({
            tx,
            tz,
            radius: entry.radius,
            obj: entry.obj
          });
        }
      }
      return result;
    }

    // V7 line-of-sight — can a straight ray from (x0,z0) to (x1,z1) travel free
    // of blocking circles? Segment-vs-circle distance test over the blocking
    // tiles in the ray's bounding box, using the SAME index and radii as
    // movement — so a trunk you can't walk through is a trunk you can't see
    // through. `margin` fatfens the ray a little so hugging a trunk's edge reads
    // as blocked rather than a pixel-wide peek around it.
    hasLineOfSight(x0, z0, x1, z1) {
      var margin = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : Config.ENEMY.LOS_MARGIN;
      return !this._anyBlockingOnRay(x0, z0, x1, z1, margin);
    }

    // Boolean variant of raycastBlocking — returns true as soon as ANY blocking
    // circle overlaps the ray (no nearest-hit bookkeeping). Perception and the
    // movement gate call this every frame per enemy, so it exits on the first
    // hit instead of scanning the whole bbox for the closest one.
    _anyBlockingOnRay(x0, z0, x1, z1) {
      var margin = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : Config.ENEMY.LOS_MARGIN;
      var dx = x1 - x0;
      var dz = z1 - z0;
      var lenSq = dx * dx + dz * dz;
      if (lenSq === 0) return false;
      var minTx = Math.floor(Math.min(x0, x1) - margin - 1);
      var maxTx = Math.floor(Math.max(x0, x1) + margin + 1);
      var minTz = Math.floor(Math.min(z0, z1) - margin - 1);
      var maxTz = Math.floor(Math.max(z0, z1) + margin + 1);
      for (var tx = minTx; tx <= maxTx; tx++) {
        var row = this._blockingTiles.get(tx);
        if (!row) continue;
        for (var tz = minTz; tz <= maxTz; tz++) {
          var entry = row.get(tz);
          if (!entry) continue;
          var r = entry.radius + margin;
          var ex = tx - x0;
          var ez = tz - z0;
          var t = Math.max(0, Math.min(1, (ex * dx + ez * dz) / lenSq));
          var px = x0 + t * dx;
          var pz = z0 + t * dz;
          var dSq = (tx - px) * (tx - px) + (tz - pz) * (tz - pz);
          if (dSq < r * r) return true;
        }
      }
      return false;
    }

    // V7 light-obstacle raycast — like hasLineOfSight but reports the NEAREST
    // blocking circle hit (and where it is), so an enemy can steer around a tree
    // BEFORE reaching it instead of only reacting after slamming in. Same scan:
    // bbox tile pass over _blockingTiles + segment-vs-circle, cheap and shared
    // with movement. Returns null when the ray is clear.
    raycastBlocking(x0, z0, x1, z1) {
      var margin = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : Config.ENEMY.LOS_MARGIN;
      var dx = x1 - x0;
      var dz = z1 - z0;
      var lenSq = dx * dx + dz * dz;
      if (lenSq === 0) return null;
      var minTx = Math.floor(Math.min(x0, x1) - margin - 1);
      var maxTx = Math.floor(Math.max(x0, x1) + margin + 1);
      var minTz = Math.floor(Math.min(z0, z1) - margin - 1);
      var maxTz = Math.floor(Math.max(z0, z1) + margin + 1);
      var bestT = Infinity;
      var bestTx = 0;
      var bestTz = 0;
      for (var tx = minTx; tx <= maxTx; tx++) {
        var row = this._blockingTiles.get(tx);
        if (!row) continue;
        for (var tz = minTz; tz <= maxTz; tz++) {
          var entry = row.get(tz);
          if (!entry) continue;
          var r = entry.radius + margin;
          var ex = tx - x0;
          var ez = tz - z0;
          var t = Math.max(0, Math.min(1, (ex * dx + ez * dz) / lenSq));
          var px = x0 + t * dx;
          var pz = z0 + t * dz;
          var dSq = (tx - px) * (tx - px) + (tz - pz) * (tz - pz);
          if (dSq < r * r && t < bestT) {
            bestT = t;
            bestTx = tx;
            bestTz = tz;
          }
        }
      }
      if (bestT === Infinity) return null;
      return {
        dist: bestT,
        cx: bestTx,
        cz: bestTz
      };
    }

    // V7 shared movement collision — MOVE-THEN-RESOLVE. Given a position (x,z)
    // with body radius r, push it out of every live blocking circle it overlaps,
    // deepest overlap first, a few passes (a corner wedge between two trees needs
    // it). Returns the resolved position, unchanged when clear. One algorithm for
    // the player and enemies, so the whole world agrees on what blocks: a face
    // stops you, sliding along it carries you, a wedge pops you out — never locks.
    resolveCollisionPoint(x, z, r) {
      var near = this.getBlockingTilesNear(x, z, r + 0.7);
      for (var pass = 0; pass < 4; pass++) {
        var best = null;
        var bestOverlap = 0;
        var _iterator7 = _createForOfIteratorHelper(near),
          _step7;
        try {
          for (_iterator7.s(); !(_step7 = _iterator7.n()).done;) {
            var e = _step7.value;
            var _d = Math.hypot(x - e.tx, z - e.tz);
            var overlap = r + e.radius - _d;
            if (overlap > 0 && overlap > bestOverlap) {
              bestOverlap = overlap;
              best = e;
            }
          }
        } catch (err) {
          _iterator7.e(err);
        } finally {
          _iterator7.f();
        }
        if (!best) break;
        var d = Math.hypot(x - best.tx, z - best.tz);
        if (d === 0) {
          x += 0.01;
          continue;
        }
        x += (x - best.tx) / d * (bestOverlap + 0.001);
        z += (z - best.tz) / d * (bestOverlap + 0.001);
      }
      return {
        x,
        z
      };
    }

    // M3: plant a seeded plant on a grass tile. Same tile rules as placeStructure
    // (grass ground + empty tile) — the sowing reticle pre-checks both, this is
    // the enforcement point. Born at age 0, provenance "planted".
    placeCrop(speciesId, x, z) {
      var species = OBJECT_SPECIES[speciesId];
      if (!species || species.kind !== "plant") {
        console.warn("[World] cannot plant unknown crop species ".concat(speciesId));
        return null;
      }
      if (this.sampleTerrain(x, z) !== "grass") {
        console.warn("[World] cannot plant ".concat(speciesId, " on ").concat(this.sampleTerrain(x, z)));
        return null;
      }
      if (this._hasObjectAt(x, z)) {
        console.warn("[World] tile (".concat(x, ", ").concat(z, ") already occupied"));
        return null;
      }
      var obj = new WorldObject(this.game, x, z, speciesId, {
        provenance: "planted",
        ageFrac: 0
      });
      this.addObject(obj);
      console.log("[World] planted ".concat(species.name, " at (").concat(obj.x, ", ").concat(obj.z, ")"));
      return obj;
    }

    // Wild equilibrium: wild sungrains are born, live, go to seed, die — and the
    // world keeps filling the gaps. Every WILD_REGEN_INTERVAL_MS (real time) this
    // tries to grow a new wild sungrain on a random grass tile within a few chunks
    // of the player, as long as the population NEAR the player is under
    // WILD_SUNGRAIN_CAP. Harvested and naturally-died plants reform at a similar
    // rate to how they pass: a dynamic equilibrium, not a static world.
    updateWildRegeneration(dtMs) {
      this._wildRegenAccum = (this._wildRegenAccum || 0) + dtMs;
      if (this._wildRegenAccum < Config.CROPS.WILD_REGEN_INTERVAL_MS) return;
      this._wildRegenAccum = 0;
      var p = this.game.player;
      var radius = Config.CROPS.WILD_REGEN_RADIUS;
      // LOCAL population check — count sungrains within a radius of the player,
      // not across the whole persistent world. A global cap would be exceeded by
      // the first handful of explored chunks (~77 at load) and then STARVE the
      // player's surroundings forever, which is exactly the "no sungrain anywhere"
      // bug this fixes. Near-player is what the player can actually see and use.
      // Chunk-indexed walk: only the loaded chunk window near the player, instead
      // of Math.hypot over every object in the persistent world (which grows into
      // the thousands as wild crops accumulate).
      var localCount = 0;
      var pChunkX = Math.floor(p.x / this.chunkSize);
      var pChunkZ = Math.floor(p.z / this.chunkSize);
      var winRadius = Math.max(1, Math.ceil(radius / this.chunkSize));
      var regenKeys = this._windowKeys(pChunkX, pChunkZ, winRadius);
      for (var i = 0; i < regenKeys.length; i++) {
        var set = this.chunkObjects.get(regenKeys[i]);
        if (!set) continue;
        var _iterator8 = _createForOfIteratorHelper(set),
          _step8;
        try {
          for (_iterator8.s(); !(_step8 = _iterator8.n()).done;) {
            var obj = _step8.value;
            if (!obj._destroyed && obj.species && obj.species.id === "sungrain" && Math.hypot(obj.x - p.x, obj.z - p.z) <= radius) {
              localCount++;
            }
          }
        } catch (err) {
          _iterator8.e(err);
        } finally {
          _iterator8.f();
        }
      }
      if (localCount >= Config.CROPS.WILD_SUNGRAIN_CAP) return;

      // A few candidate tiles per attempt — one bout of bad luck (water / occupied
      // tile) shouldn't stall the equilibrium for a whole interval.
      for (var _i = 0; _i < 4; _i++) {
        var chunkX = Math.floor(p.x / this.chunkSize) + (Math.floor(Math.random() * 3) - 1);
        var chunkZ = Math.floor(p.z / this.chunkSize) + (Math.floor(Math.random() * 3) - 1);
        var tx = chunkX * this.chunkSize + Math.floor(Math.random() * this.chunkSize);
        var tz = chunkZ * this.chunkSize + Math.floor(Math.random() * this.chunkSize);
        if (this.sampleTerrain(tx, tz) !== "grass") continue;
        if (this._hasObjectAt(tx, tz)) continue;
        var _obj = new WorldObject(this.game, tx, tz, "sungrain", {
          provenance: "wild",
          ageFrac: Math.random()
        });
        this.addObject(_obj);
        throttledLog("wild-regen", "[World] a wild sungrain has grown at (".concat(tx, ", ").concat(tz, ")"));
        break;
      }
    }

    // Hover lookup: the live object standing on the exact integer tile (tx,tz),
    // or null. Only the containing (loaded) chunk is scanned — fast enough to run
    // every frame while the cursor sweeps the world.
    // Tier 0: the registry fallback is gone. `Math.round(obj.x) === tx` pins any
    // match to this tile's chunk, and addObject/removeObject keep chunkObjects
    // consistent — a full-registry scan can never find what the chunk scan
    // missed. It was O(registry) on every empty in-reach hover tile and ~256× per
    // live-generated chunk, which is how the exploration tax scaled the crossing
    // spike with the registry size.
    getObjectAt(tx, tz) {
      var cx = Math.floor(tx / this.chunkSize);
      var cz = Math.floor(tz / this.chunkSize);
      var id = this._windowKeys(cx, cz, 0)[0];
      var set = this.chunkObjects.get(id);
      if (!set) return null;
      var _iterator9 = _createForOfIteratorHelper(set),
        _step9;
      try {
        for (_iterator9.s(); !(_step9 = _iterator9.n()).done;) {
          var obj = _step9.value;
          if (obj._destroyed) continue;
          if (Math.round(obj.x) === tx && Math.round(obj.z) === tz) return obj;
        }
      } catch (err) {
        _iterator9.e(err);
      } finally {
        _iterator9.f();
      }
      return null;
    }
    getNearbyObjects(x, z) {
      var chunkRadius = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 1;
      var out = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : null;
      var cx = Math.floor(x / this.chunkSize);
      var cz = Math.floor(z / this.chunkSize);
      // Plain array, not a Set — same reasoning as getNearbyEnemies: every object
      // lives in exactly one chunk, so the window can't yield duplicates. This is
      // called every frame by the renderer's object diff with a big radius, so the
      // Set allocation was per-frame garbage. Pass `out` to reuse a caller-owned
      // array (the renderer does) and skip the per-call allocation entirely.
      var nearby = out || [];
      // Caller-owned reuse: always start empty, regardless of what the caller did
      // with it last frame (or whether a prior call threw mid-way).
      nearby.length = 0;
      var keys = this._windowKeys(cx, cz, chunkRadius);
      for (var i = 0; i < keys.length; i++) {
        var set = this.chunkObjects.get(keys[i]);
        if (set) {
          var _iterator0 = _createForOfIteratorHelper(set),
            _step0;
          try {
            for (_iterator0.s(); !(_step0 = _iterator0.n()).done;) {
              var o = _step0.value;
              nearby.push(o);
            }
          } catch (err) {
            _iterator0.e(err);
          } finally {
            _iterator0.f();
          }
        }
      }
      return nearby;
    }
    generateTerrain(chunkX, chunkZ) {
      var size = this.chunkSize;
      // Previously used shared object via fill(...). Create unique objects per cell.
      var blocks = new Array(size);
      for (var i = 0; i < size; i++) {
        blocks[i] = new Array(size);
        for (var j = 0; j < size; j++) {
          blocks[i][j] = {
            type: "grass"
          }; // unique object
        }
      }
      return blocks;
    }
    unloadDistantChunks(playerX, playerZ) {
      var px = Math.floor(playerX / this.chunkSize);
      var pz = Math.floor(playerZ / this.chunkSize);

      // Numeric chunk coords (stored on the chunk object) — no per-frame
      // `"cx,cz".split(",").map(Number)` for all 25 loaded chunks.
      var removeIds = [];
      var _iterator1 = _createForOfIteratorHelper(this.chunks.values()),
        _step1;
      try {
        for (_iterator1.s(); !(_step1 = _iterator1.n()).done;) {
          var chunk = _step1.value;
          var dist = Math.max(Math.abs(chunk.cx - px), Math.abs(chunk.cz - pz));
          if (dist > Config.PLAYER.CHUNK_LOAD_DISTANCE) removeIds.push("".concat(chunk.cx, ",").concat(chunk.cz));
        }
      } catch (err) {
        _iterator1.e(err);
      } finally {
        _iterator1.f();
      }
      for (var _i2 = 0, _removeIds = removeIds; _i2 < _removeIds.length; _i2++) {
        var id = _removeIds[_i2];
        // Remove enemies in this chunk: destroy them and clear references
        var set = this.chunkEnemies.get(id);
        if (set) {
          var _iterator10 = _createForOfIteratorHelper(set),
            _step10;
          try {
            for (_iterator10.s(); !(_step10 = _iterator10.n()).done;) {
              var enemy = _step10.value;
              this.destroyEnemy(enemy, true);
            }
          } catch (err) {
            _iterator10.e(err);
          } finally {
            _iterator10.f();
          }
        }

        // Remove terrain chunk
        this.chunks.delete(id);

        // Drop the object spatial index for this chunk — the persistent Set
        // entries stay alive (crops/containers survive walking away and back).
        this.chunkObjects.delete(id);
      }
      this._enemiesDirty = true;
    }

    // ---------------------------
    // Terrain helpers
    // ---------------------------
    getBlock(x, z) {
      var _chunk$blocks;
      var chunk = this.getChunk(x, z);
      var localX = (Math.floor(x) % this.chunkSize + this.chunkSize) % this.chunkSize;
      var localZ = (Math.floor(z) % this.chunkSize + this.chunkSize) % this.chunkSize;
      return (chunk === null || chunk === void 0 || (_chunk$blocks = chunk.blocks) === null || _chunk$blocks === void 0 || (_chunk$blocks = _chunk$blocks[localX]) === null || _chunk$blocks === void 0 ? void 0 : _chunk$blocks[localZ]) || null;
    }
    getChunk(x, z) {
      var id = this.getChunkId(x, z);
      return this.chunks.get(id);
    }
    getChunkId(x, z) {
      var cx = Math.floor(x / this.chunkSize);
      var cz = Math.floor(z / this.chunkSize);
      return "".concat(cx, ",").concat(cz);
    }

    // M2: sample the terrain type at a world tile (flat grass for now — future
    // biomes gate which species can be placed/grown where). Safe for unloaded
    // chunks: returns "grass" as the world's default ground.
    sampleTerrain(x, z) {
      var block = this.getBlock(x, z);
      if (!block) return "grass";
      return block.type || "grass";
    }

    // ---------------------------
    // Internal helpers (index maintenance)
    // ---------------------------
    _addEnemyToChunk(enemy, chunkId) {
      if (!this.chunkEnemies.has(chunkId)) this.chunkEnemies.set(chunkId, new Set());
      this.chunkEnemies.get(chunkId).add(enemy);
      this._enemiesDirty = true;
    }
    _removeEnemyFromAllChunks(enemy) {
      var emptyChunks = [];
      var removed = false;
      var _iterator11 = _createForOfIteratorHelper(this.chunkEnemies),
        _step11;
      try {
        for (_iterator11.s(); !(_step11 = _iterator11.n()).done;) {
          var _step11$value = _slicedToArray(_step11.value, 2),
            _cid = _step11$value[0],
            set = _step11$value[1];
          if (set.delete(enemy)) {
            removed = true;
            if (set.size === 0) emptyChunks.push(_cid);
          }
        }
      } catch (err) {
        _iterator11.e(err);
      } finally {
        _iterator11.f();
      }
      for (var _i3 = 0, _emptyChunks = emptyChunks; _i3 < _emptyChunks.length; _i3++) {
        var cid = _emptyChunks[_i3];
        this.chunkEnemies.delete(cid);
      }
      if (removed) this._enemiesDirty = true;
    }
    alertNearbyEnemies(x, z, radius) {
      var eventType = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : 'attack';
      var chunkRad = Math.ceil(radius / this.chunkSize) + 1;
      var nearby = this.getNearbyEnemies(x, z, chunkRad);
      var _iterator12 = _createForOfIteratorHelper(nearby),
        _step12;
      try {
        for (_iterator12.s(); !(_step12 = _iterator12.n()).done;) {
          var enemy = _step12.value;
          var d = Math.hypot(enemy.x - x, enemy.z - z);
          if (d >= radius) continue;
          if (eventType === 'death') {
            // 1. Sound-based immediate panic (close death — heard it loud and clear)
            if (d < Config.ENEMY.PANIC_RADIUS && enemy._detectionState !== 'alert') {
              if (enemy._detectionState !== 'panicked') {
                enemy._panicEndTime = enemy._simTimeMs + Config.ENEMY.PANIC_DURATION;
              } else {
                enemy._panicEndTime = Math.max(enemy._panicEndTime, enemy._simTimeMs + Config.ENEMY.PANIC_DURATION);
              }
              enemy._setDetection('panicked');
              enemy._dangerX = x;
              enemy._dangerZ = z;

              // 2. Visual freeze → panic (beyond sound range, but death is visible in FOV
              //    and line of sight — a tree in the way means they didn't SEE it, only
              //    heard it, which falls through to the distant-suspicion branch)
            } else if (d > 0 && d <= Config.ENEMY.VISUAL_RANGE && enemy._detectionState !== 'alert' && enemy._detectionState !== 'panicked') {
              var normX = (x - enemy.x) / d;
              var normZ = (z - enemy.z) / d;
              var dot = normX * enemy._facingX + normZ * enemy._facingZ;
              if (dot >= Math.cos(Config.ENEMY.FOV_ANGLE / 2) && enemy.game.world.hasLineOfSight(enemy.x, enemy.z, x, z)) {
                enemy._setDetection('suspicious');
                enemy._setBreadcrumb(x, z);
                enemy._searchUntil = enemy._simTimeMs + Config.ENEMY.SEARCH_DURATION;
                enemy._suspicionPhase = 'notice';
                enemy._suspicionPhaseStart = enemy._simTimeMs;
                enemy._suspicionSeenX = x;
                enemy._suspicionSeenZ = z;
                enemy._suspicionOriginX = x;
                enemy._suspicionOriginZ = z;
                var noticeDuration = 400 + (enemy._noticeScanBias * 200 + 200);
                enemy._visualDeathPanicAt = enemy._simTimeMs + noticeDuration + 200;

                // 3. Sound-based distant suspicion (heard something but not clear, and not in FOV)
              } else if (enemy._detectionState !== 'panicked') {
                enemy._setDetection('suspicious');
                enemy._setBreadcrumb(x, z);
                enemy._searchUntil = enemy._simTimeMs + Config.ENEMY.SEARCH_DURATION;
              }
            }
          } else if (eventType === 'attack' && enemy._detectionState !== 'alert' && enemy._detectionState !== 'panicked') {
            // Sound-based — omniscient within radius
            enemy._setDetection('suspicious');
            enemy._setBreadcrumb(x, z);
            enemy._searchUntil = enemy._simTimeMs + Config.ENEMY.SEARCH_DURATION;
          }
        }
      } catch (err) {
        _iterator12.e(err);
      } finally {
        _iterator12.f();
      }
    }

    // ---------------------------
    // Full cleanup (call when destroying the game)
    // ---------------------------
    destroy() {
      // destroy all enemies
      var _iterator13 = _createForOfIteratorHelper(this.chunkEnemies.values()),
        _step13;
      try {
        for (_iterator13.s(); !(_step13 = _iterator13.n()).done;) {
          var set = _step13.value;
          var _iterator16 = _createForOfIteratorHelper(set),
            _step16;
          try {
            for (_iterator16.s(); !(_step16 = _iterator16.n()).done;) {
              var enemy = _step16.value;
              try {
                if (enemy && typeof enemy.destroy === "function") enemy.destroy();
              } catch (e) {}
            }
          } catch (err) {
            _iterator16.e(err);
          } finally {
            _iterator16.f();
          }
        }
      } catch (err) {
        _iterator13.e(err);
      } finally {
        _iterator13.f();
      }
      this.chunkEnemies.clear();
      this._cachedEnemiesArray = [];
      this._enemiesDirty = true;

      // Clean up collectibles
      var _iterator14 = _createForOfIteratorHelper(this.collectibles),
        _step14;
      try {
        for (_iterator14.s(); !(_step14 = _iterator14.n()).done;) {
          var collectible = _step14.value;
          try {
            if (collectible && typeof collectible.destroy === "function") {
              collectible.destroy();
            }
          } catch (e) {}
        }
      } catch (err) {
        _iterator14.e(err);
      } finally {
        _iterator14.f();
      }
      this.collectibles.clear();

      // destroy all world objects
      var _iterator15 = _createForOfIteratorHelper(this.objects),
        _step15;
      try {
        for (_iterator15.s(); !(_step15 = _iterator15.n()).done;) {
          var obj = _step15.value;
          try {
            if (obj && typeof obj.destroy === "function") obj.destroy();
          } catch (e) {}
        }
      } catch (err) {
        _iterator15.e(err);
      } finally {
        _iterator15.f();
      }
      this.objects.clear();
      this.chunkObjects.clear();
      this._chunkObjectsSeeded.clear();

      // destroy chunks (no GPU assets here but allow GC)
      this.chunks.clear();

      // sever reference to game
      this.game = null;
    }
  }

  class IsometricRenderer {
    constructor(app, world, game) {
      this.app = app;
      this.world = world;
      this.game = game;
      this.app.stage.sortableChildren = true;
      this.worldContainer = new PIXI.Container();
      this.worldContainer.zIndex = 1;
      this.app.stage.addChild(this.worldContainer);

      // Far atmospheric haze — the slow half of the parallax pair. Faint
      // soft-edged mist banks drift at ~0.45× the camera's motion, so depth
      // reads BEHIND the ground. Renders above the world.
      this.atmosphereContainer = new PIXI.Container();
      this.atmosphereContainer.zIndex = 3;
      this.app.stage.addChild(this.atmosphereContainer);
      this._atmosphereSprites = [];
      this._atmosphereInitialized = false;
      this._createAtmosphere();

      // Light shafts — soft additive beams falling through the canopy (see
      // _createLightShafts). Between the haze and the leaves.
      this.lightContainer = new PIXI.Container();
      this.lightContainer.zIndex = 4;
      this.app.stage.addChild(this.lightContainer);
      this._lightShafts = [];
      this._lightShaftsInitialized = false;
      this._createLightShafts();

      // Falling leaves — screen-space, drifting past at several depths (see
      // updateLeaves). Above the light shafts.
      this.leavesContainer = new PIXI.Container({
        isRenderGroup: true
      });
      this.leavesContainer.zIndex = 7;
      this.app.stage.addChild(this.leavesContainer);
      this._leaves = [];
      this._leavesInitialized = false;
      if (Config.LEAVES.ENABLED) this._createLeaves();

      // Wind state — one signed scalar shared by every live layer (see
      // _updateWind); _now/_dt are refreshed each updateCamera call.
      this._wind = 0;
      this._windTarget = 0;
      this._kickupTimer = 0;
      this._now = 0;
      this._dt = 1 / 60;

      // Camera's projected screen position last frame — the shared reference for
      // parallax layer deltas. Integrating camera DELTAS instead of absolute
      // camera coordinates keeps the layers' positions bounded and coherent at
      // any camera distance, zoom, or window size.
      this._prevCamSX = null;
      this._prevCamSY = null;
      this.entityContainer = new PIXI.Container();
      this.entityContainer.sortableChildren = true;
      this.entityContainer.zIndex = 5;
      this.worldContainer.addChild(this.entityContainer);
      // Gate for sortChildren(): only re-sort when a zIndex or membership
      // actually changed. Unconditional per-frame sorting marks the container
      // dirty and forces the root render group to rebuild its whole instruction
      // list (~10k entity nodes) even when nothing moved.
      this._entitySortDirty = true;

      // Persistent containers — added once, stay forever. Always-animating
      // layers get their own render groups so their per-frame changes only
      // rebuild THEIR small instruction lists instead of the root group's
      // entire entity subtree.
      this.trailContainer = new PIXI.Container({
        isRenderGroup: true
      });
      this.entityContainer.addChild(this.trailContainer);
      this.playerContainer = new PIXI.Container({
        isRenderGroup: true
      });
      this.entityContainer.addChild(this.playerContainer);
      this.projectileContainer = new PIXI.Container({
        isRenderGroup: true
      });
      this.entityContainer.addChild(this.projectileContainer);
      this.particleContainer = new PIXI.Container({
        isRenderGroup: true
      });
      this.entityContainer.addChild(this.particleContainer);

      // Track world-object containers for diff add/remove (grass pattern)
      this._objectsInView = new Set();
      // Per-frame scratch: reuse the object-diff Set + nearby-array instead of
      // allocating a fresh ~2500-entry Set/array on every render().
      this._objDiffSet = new Set();
      this._objScratch = [];

      // kept as alias for collectible.js
      this.collectibleContainer = this.entityContainer;
      this._currentZoom = Config.CAMERA.ZOOM;
      this.cameraSmoothing = Config.CAMERA.FOLLOW_SMOOTHING;
      this._prevPlayerX = 0;
      this._prevPlayerZ = 0;
      this._smoothedCamX = 0;
      this._smoothedCamZ = 0;
      this.cameraTransition = {
        active: false,
        startTime: 0,
        duration: 0,
        startX: 0,
        startZ: 0,
        targetX: 0,
        targetZ: 0,
        easeType: "quadratic"
      };
      this.cameraTargetX = 0;
      this.cameraTargetZ = 0;
      this._shakeOffset = {
        x: 0,
        z: 0
      };
      this._shakeTrauma = 0;
      this._shakeRotation = 0;
      this._shakeTime = 0;
      this.spritePool = [];

      // Freeze desat cache: Texture -> pre-generated desaturated variant. The
      // time-freeze grey-out swaps every sprite to its variant (zero GPU
      // passes) instead of running PIXI filters (one offscreen pass + filter
      // quad per filtered node, which tanked fps and misrendered on render
      // groups).
      this._desatVariants = new Map();
      this._desatFailures = 0;
      this.atlas = {
        grass: {
          texture: loadTexture(Config.ASSETS.GRASS_ATLAS),
          frames: []
        }
      };
      var _Config$ATLAS_INFO$GR = Config.ATLAS_INFO.GRASS,
        TILE_WIDTH = _Config$ATLAS_INFO$GR.TILE_WIDTH,
        TILE_HEIGHT = _Config$ATLAS_INFO$GR.TILE_HEIGHT,
        COUNT = _Config$ATLAS_INFO$GR.COUNT;
      for (var i = 0; i < COUNT; i++) {
        var frame = new PIXI.Rectangle(i * TILE_WIDTH, 0, TILE_WIDTH, TILE_HEIGHT);
        this.atlas.grass.frames.push(new PIXI.Texture({
          source: this.atlas.grass.texture.source,
          frame: frame
        }));
      }
      this.atlas.grass.texture.source.scaleMode = 'nearest';
      this.chunkContainers = new Map();
      // Per-chunk baked ground textures (V7.3 ground bake): 1 RenderTexture per
      // loaded chunk replaces 256 tile sprites. Tracked so unload frees them.
      this._bakedChunkTextures = new Map();
      // Chunk pool cache ("the train"): pre-baked ground RenderTextures for the
      // warm ring live here (constant size, freed on drop/promote), so a border
      // crossing swaps in a ready texture instead of baking on demand.
      this._warmRTs = new Map();
      this._warmRing = [];
      this._warmCx = null;
      this._warmCz = null;
      this._warmFrameEnd = 0;
      this.debugContainer = new PIXI.Container();
      this.debugContainer.zIndex = 20;
      this.worldContainer.addChild(this.debugContainer);
      this.worldContainer.sortableChildren = true;
      this.particleContainer.zIndex = 9999;

      // V7 movement-collision debug — the blocking circles (trees) and the
      // player's footprint circle, so "why am I blocked here" is visible.
      this.collisionGraphics = new PIXI.Graphics();
      this.debugContainer.addChild(this.collisionGraphics);

      // Cursor interaction reticle — a diamond of 4 L-brackets aligned with the
      // isometric tile under the mouse (hotbar pearl idiom). Replaced the old
      // proximity ring as the interaction cue. Renders above objects/player.
      // Tier 0: the Graphics lives inside its own tiny render group with a FIXED
      // zIndex — the old per-frame zIndex write (tx+tz+1000) triggered a stage-
      // root structureDidChange (~5400-node instruction rebuild) for every tile
      // the cursor crossed while in reach.
      this.hoverReticleContainer = new PIXI.Container({
        isRenderGroup: true
      });
      this.hoverReticleContainer.zIndex = 1000;
      this.entityContainer.addChild(this.hoverReticleContainer);
      this.hoverReticle = new PIXI.Graphics();
      this.hoverReticle.visible = false;
      this.hoverReticleContainer.addChild(this.hoverReticle);
      // Resolved fresh every render(): the hovered tile + the in-range object
      // standing on it (the active click-interact target), or null.
      this.hoverTile = null;
      this.hoveredObject = null;
      // Win 30 (audit 3.1): the reticle only redraws when (tx,tz,state) actually
      // changes — the old clear+redraw ran every render().
      this._reticleKey = null;
      // Win 30 (audit 3.2): screenToWorld's result object is reused, never
      // allocated per frame (consumed synchronously by updateHoverReticle).
      this._hoverWorldScratch = {
        x: 0,
        z: 0
      };
      // "none" | "interact" | "sow" — what the reticle is showing this frame.
      // "sow" = reachable empty grass tile while a seed is equipped (M3).
      this.hoverState = "none";

      // Hover-inspect timing (V7): the world label is diegetic — it fades in only
      // after a steady ~HOVER_REVEAL_DELAY hover ("looking closely"), or at once
      // when a click asks for it (revealHoverLabel bypasses the delay, not the
      // fade). Tracked per hovered-object; a fresh target restarts the clock.
      this._hoverSince = 0;
      this._lastHoveredObject = null;
      this._hoverLabelBypass = false;
      this._createHoverLabel();
    }

    // DOM label that names the hovered species, floating just above the object —
    // distinct from the hotbar tooltip (that follows the cursor over the bar,
    // this follows the world). Plants get a stage line (young/root/seeds/withered,
    // no numbers) so the life cycle reads from a distance.
    _createHoverLabel() {
      if (typeof document === "undefined") return;
      var el = document.createElement("div");
      el.className = "world-hover-label pearl-bracket-frame";
      var name = document.createElement("div");
      name.className = "world-hover-label-name";
      el.appendChild(name);
      var stage = document.createElement("div");
      stage.className = "world-hover-label-stage";
      el.appendChild(stage);
      (document.body || document.documentElement).appendChild(el);
      this._hoverLabel = el;
      this._hoverLabelName = name;
      this._hoverLabelStage = stage;
    }

    // A click on a hovered object asks to inspect it: reveal the label at once.
    // This bypasses the hover delay only — the label still fades in slowly, as it
    // would for a natural long hover (diegetic: you're looking closely).
    revealHoverLabel() {
      this._hoverLabelBypass = true;
      this._hoverSince = 0;
    }

    // Runs every render(): repositions the label above the hovered object. Only
    // in-reach interactables get one (hoveredObject is gated by INTERACTION.RANGE).
    updateHoverLabel() {
      if (!this._hoverLabel) return;
      var obj = this.hoveredObject;
      if (!obj || !obj.species || !obj.container || !obj.container.parent) {
        this._hoverLabel.classList.remove("world-hover-label-visible");
        this._hoverLabelBypass = false;
        return;
      }
      // Diegetic reveal: the label only appears after a steady hover, or at once
      // when the player clicked to inspect. Never instant-on-move.
      var steady = Date.now() - this._hoverSince >= Config.INTERACTION.HOVER_REVEAL_DELAY;
      if (!steady && !this._hoverLabelBypass) return;
      var species = obj.species;
      this._hoverLabelName.textContent = species.name;
      var stageText = "";
      if (species.kind === "plant" && obj.genetics) {
        var now = this.game.dayNight ? this.game.dayNight.totalTime : 0;
        if (!isMature(obj, now)) stageText = "young — growing";else if (!isReproductive(obj, now)) stageText = "root — ready";else if (!isWithered(obj, now)) stageText = "seeds — ready";else stageText = "withered — seedless";
      }
      this._hoverLabelStage.textContent = stageText;
      this._hoverLabelStage.style.display = stageText ? "" : "none";
      var g = obj.container.toGlobal({
        x: 0,
        y: 0
      });
      var rect = this.app.canvas.getBoundingClientRect();
      this._hoverLabel.style.left = "".concat(rect.left + g.x, "px");
      this._hoverLabel.style.top = "".concat(rect.top + g.y, "px");
      this._hoverLabel.classList.add("world-hover-label-visible");
    }
    startCameraTransition(targetX, targetZ) {
      var duration = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : Config.CAMERA.TELEPORT_TRANSITION_DURATION;
      var easeType = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : Config.CAMERA.TELEPORT_EASE_TYPE;
      this.cameraTransition = {
        active: true,
        startTime: Date.now(),
        duration: duration,
        startX: this.cameraTargetX,
        startZ: this.cameraTargetZ,
        targetX: targetX,
        targetZ: targetZ,
        easeType: easeType
      };
    }
    render() {
      this._warmChunks();
      this.world.chunks.forEach((chunk, chunkId) => {
        if (!this.chunkContainers.has(chunkId)) this.createChunkContainer(chunkId, chunk);
      });
      var _iterator = _createForOfIteratorHelper(this.chunkContainers),
        _step;
      try {
        for (_iterator.s(); !(_step = _iterator.n()).done;) {
          var _step$value = _slicedToArray(_step.value, 2),
            chunkId = _step$value[0],
            container = _step$value[1];
          if (!this.world.chunks.has(chunkId)) this.destroyChunkContainer(chunkId);
        }

        // Free pre-baked ground RTs for chunks that have been unloaded (they have
        // no container, so destroyChunkContainer never ran for them).
      } catch (err) {
        _iterator.e(err);
      } finally {
        _iterator.f();
      }
      var _iterator2 = _createForOfIteratorHelper(this._bakedChunkTextures.keys()),
        _step2;
      try {
        for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
          var id = _step2.value;
          if (!this.world.chunks.has(id)) this._freeBakedRT(id);
        }

        // Cull off-screen chunk containers. The world is loaded 5×5 chunks (25 ×
        // 256 = 6400 tile sprites) but the viewport at zoom 1.5 shows ~1-2 chunks;
        // hiding the rest means PIXI skips their whole subtree instead of
        // transforming + submitting every tile every frame.
      } catch (err) {
        _iterator2.e(err);
      } finally {
        _iterator2.f();
      }
      this._updateChunkCulling();

      // ---- depth-sorted entities (persistent — no full clear) ----

      // Player
      var playerEntity = this.game.player;
      var px = (playerEntity.x - playerEntity.z) * Config.TILE.WIDTH / 2;
      var py = (playerEntity.x + playerEntity.z) * Config.TILE.HEIGHT / 2;
      this.playerContainer.position.set(px, py);
      var pc = playerEntity.container;
      if (pc.parent !== this.playerContainer) this.playerContainer.addChild(pc);
      var PLAYER_FOOT_OFFSET = Config.PLAYER.HEIGHT / Config.TILE.HEIGHT;
      var pz = this.game.player.x + this.game.player.z + PLAYER_FOOT_OFFSET;
      if (this._playerLastZ !== pz) {
        this._playerLastZ = pz;
        this.playerContainer.zIndex = pz;
        this.trailContainer.zIndex = this.game.player.x + this.game.player.z;
        this._entitySortDirty = true;
      }

      // Grass is now a WorldObject (species "grass") and renders in the object
      // loop below — same tile rules, same depth sort, never overlapping.

      // World objects — diff in/out by proximity (grass pattern); persistent Set
      // + chunk index means the same object keeps rendering while walking away.
      // The radius tracks the viewport (so the forest frame draws to the screen
      // edges) with a config floor.
      var zoom = this._currentZoom || 1;
      var halfW = this.app.screen.width / 2 / zoom;
      var halfH = this.app.screen.height / 2 / zoom;
      // Viewport radius in TILES (px / half-tile width). The spatial query takes
      // a CHUNK radius — divide by chunk size so the scan is bounded to the ~25
      // loaded chunks instead of ~2000 chunk-id lookups every frame (previously
      // ~22 tiles was passed as ~22 chunks). Rendered set is unchanged: loaded
      // chunks (load distance 2 → 80×80 tiles) always cover the viewport.
      var viewRadiusTiles = Math.ceil(Math.max(halfW, halfH) / (Config.TILE.WIDTH / 2)) + 2;
      var chunkRadius = Math.max(1, Math.ceil(Math.max(viewRadiusTiles, Config.CANOPY.RENDER_RADIUS) / this.world.chunkSize));
      var nearbyObjects = this.world.getNearbyObjects(this.game.player.x, this.game.player.z, chunkRadius, this._objScratch);
      // Reuse the diff Set + scratch array across frames — rebuilding a ~2500-entry
      // Set and array every render() was steady per-frame garbage (the standing-
      // still memory sawtooth). The scratch array is re-filled above; clear it
      // once the diff has consumed it.
      var currentObjects = this._objDiffSet;
      currentObjects.clear();
      for (var i = 0; i < nearbyObjects.length; i++) currentObjects.add(nearbyObjects[i]);
      var _iterator3 = _createForOfIteratorHelper(this._objectsInView),
        _step3;
      try {
        for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
          var _obj = _step3.value;
          if (_obj._destroyed || !currentObjects.has(_obj)) {
            if (_obj.container && _obj.container.parent) {
              this.entityContainer.removeChild(_obj.container);
              this._entitySortDirty = true;
            }
            this._objectsInView.delete(_obj);
          }
        }
      } catch (err) {
        _iterator3.e(err);
      } finally {
        _iterator3.f();
      }
      for (var _i = 0; _i < nearbyObjects.length; _i++) {
        var obj = nearbyObjects[_i];
        if (obj._destroyed) continue;
        if (!this._objectsInView.has(obj)) {
          this._objectsInView.add(obj);
          this.entityContainer.addChild(obj.container);
          this._entitySortDirty = true;
        }
        obj.updateSpritePosition();
        // zIndex first — updateCropVisual may naturally destroy a withered plant
        // (removeObject nulls its container), so nothing below may touch it.
        // Setting zIndex marks entityContainer's sort dirty even when unchanged,
        // which forces sortChildren() every frame — cache the value so standing
        // objects stop re-sorting (only a changed z, or a fresh add, re-sorts).
        var z = obj.x + obj.z + (obj.species.lift || 0);
        if (obj.container && obj._lastZIndex !== z) {
          obj._lastZIndex = z;
          obj.container.zIndex = z;
          this._entitySortDirty = true;
        }
        if (typeof obj.updateCropVisual === "function") obj.updateCropVisual();
        if (obj._destroyed) continue;
        obj.x - this.game.player.x;
        obj.z - this.game.player.z;
        // Ring is now a debug-only cue (Config.DEBUG.SHOW_INTERACTION_RING). The
        // player-facing cursor is the hover reticle (updateHoverReticle below).
        obj.setRingVisible(Config.DEBUG.SHOW_INTERACTION_RING );
        if (this._frozen) {
          this._freezeSprite(obj.sprite);
          this._freezeSprite(obj.trunk);
        } else {
          // Stale unfreeze — an object that left view while frozen keeps its
          // variant until it re-enters; restore it here so no sprite stays
          // desat after the freeze ends.
          this._unfreezeSprite(obj.sprite);
          this._unfreezeSprite(obj.trunk);
        }
      }
      nearbyObjects.length = 0;

      // Enemies — add if new, destroy removes itself
      var _iterator4 = _createForOfIteratorHelper(this.world.enemies),
        _step4;
      try {
        for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
          var e = _step4.value;
          var screenX = (e.x - e.z) * Config.TILE.WIDTH / 2;
          var screenY = (e.x + e.z) * Config.TILE.HEIGHT / 2;
          e.container.position.set(screenX, screenY);
          if (this._frozen) this._freezeSprite(e.sprite);else this._unfreezeSprite(e.sprite);
          if (e.facingDirection === 'left' && e.sprite.scale.x > 0) {
            e.sprite.scale.x = -Math.abs(e.sprite.scale.x);
          } else if (e.facingDirection === 'right' && e.sprite.scale.x < 0) {
            e.sprite.scale.x = Math.abs(e.sprite.scale.x);
          }
          if (!e.container.parent) {
            this.entityContainer.addChild(e.container);
            this._entitySortDirty = true;
          }
          var ENEMY_FOOT_OFFSET = Config.ENEMY.HEIGHT / Config.TILE.HEIGHT;
          var ez = e.x + e.z + ENEMY_FOOT_OFFSET;
          if (e._lastZIndex !== ez) {
            e._lastZIndex = ez;
            e.container.zIndex = ez;
            this._entitySortDirty = true;
          }
        }

        // Collectibles — already managed by addToWorld / destroy
      } catch (err) {
        _iterator4.e(err);
      } finally {
        _iterator4.f();
      }
      var _iterator5 = _createForOfIteratorHelper(this.world.collectibles),
        _step5;
      try {
        for (_iterator5.s(); !(_step5 = _iterator5.n()).done;) {
          var c = _step5.value;
          if (!c.container.parent) {
            this.entityContainer.addChild(c.container);
            this._entitySortDirty = true;
          }
          var cz = c.x + c.z;
          if (c._lastZIndex !== cz) {
            c._lastZIndex = cz;
            c.container.zIndex = cz;
            this._entitySortDirty = true;
          }
        }
      } catch (err) {
        _iterator5.e(err);
      } finally {
        _iterator5.f();
      }
      if (this._entitySortDirty) {
        this.entityContainer.sortChildren();
        this._entitySortDirty = false;
      }
      this.renderCollision();
      this.updateHoverReticle();
      this.updateHoverLabel();
      this._updateCanopyFades();
    }

    // Viewport-cull chunk containers. Each chunk is a diamond in the world
    // container's local space: its 4 corners are isometric projections of the
    // chunk's tile bounds, offsets from the container position. We project those
    // corners through the camera transform and hide any chunk whose bounding box
    // misses the viewport (plus a margin for the tiny shake rotation + canopy
    // spill). Hiding the container makes PIXI skip its whole tile subtree.
    _updateChunkCulling() {
      var W = Config.TILE.WIDTH;
      var H = Config.TILE.HEIGHT;
      var S = this.world.chunkSize;
      var zoom = this._currentZoom || 1;
      var pos = this.worldContainer.position;
      var piv = this.worldContainer.pivot;
      var vw = this.app.screen.width;
      var vh = this.app.screen.height;
      // Margin absorbs the shake rotation and canopy overhang (px in screen space)
      var m = 96;
      var hw = S * (W / 2) * zoom;
      var hh = S * (H / 2) * zoom;
      var _iterator6 = _createForOfIteratorHelper(this.chunkContainers.values()),
        _step6;
      try {
        for (_iterator6.s(); !(_step6 = _iterator6.n()).done;) {
          var container = _step6.value;
          var ox = (container.position.x - piv.x) * zoom + pos.x;
          var oy = (container.position.y - piv.y) * zoom + pos.y;
          // Diamond extents in screen space (corners at o±hw and o+hh*2)
          var x0 = ox - hw;
          var x1 = ox + hw;
          var y0 = oy;
          var y1 = oy + hh * 2;
          var visible = x1 > -m && x0 < vw + m && y1 > -m && y0 < vh + m;
          if (container.visible !== visible) container.visible = visible;
        }
      } catch (err) {
        _iterator6.e(err);
      } finally {
        _iterator6.f();
      }
    }

    // Convert a canvas-local pixel point into world (x,z) tiles, inverting the
    // worldContainer camera transform (position/pivot/scale + the tiny shake
    // rotation). Writes into `out` (caller-owned scratch — Win 30: the old
    // version allocated a fresh object every render()).
    screenToWorld(mx, my, out) {
      var wc = this.worldContainer;
      var invZoom = 1 / (wc.scale.x || 1);
      var px = (mx - wc.position.x) * invZoom;
      var py = (my - wc.position.y) * invZoom;
      var r = -wc.rotation;
      var cr = Math.cos(r);
      var sr = Math.sin(r);
      var rx = px * cr - py * sr;
      var ry = px * sr + py * cr;
      var sx = wc.pivot.x + rx;
      var sy = wc.pivot.y + ry;
      out.x = sx / Config.TILE.WIDTH + sy / Config.TILE.HEIGHT;
      out.z = -sx / Config.TILE.WIDTH + sy / Config.TILE.HEIGHT;
      return out;
    }

    // Resolve the cursor's hovered tile + the in-range interactable object on it,
    // then draw the reticle. Runs every render(). The reticle is strictly
    // diegetic: it only appears at arm's reach — an interactable object within
    // INTERACTION.RANGE, or a plantable tile within reach while a seed is
    // equipped (M3 sowing cursor). Anything past reach stays unmarked.
    updateHoverReticle() {
      var p = this.game.player;
      var mouse = p.mouseClient;
      var world = this.screenToWorld(mouse ? mouse.x : this.app.screen.width / 2, mouse ? mouse.y : this.app.screen.height / 2, this._hoverWorldScratch);
      var tx = Math.round(world.x);
      var tz = Math.round(world.z);
      this.hoverTile = {
        x: tx,
        z: tz
      };

      // Strict proximity: the player can only reach so far, so nothing farther
      // than one tile's step may ever be marked (diegesis — no far hover). The
      // reach is anchored to the FEET, not the sprite center: the player
      // billboard is anchored at its middle (anchor 0.5/0.5), so the logical
      // position projects half a sprite above the ground — a center-based circle
      // reads visually biased toward the top of the screen and the tile below
      // the feet was unreachable. The feet sit (PLAYER.HEIGHT/2)/TILE.HEIGHT
      // tiles down-screen (both +x and +z) from the center; reach is the full
      // 3x3 of tiles around the ROUNDED foot tile, so the grid stays consistent
      // at any sub-tile position (a fractional foot coordinate would otherwise
      // shave columns/rows off the grid while crossing tiles).
      var FOOT_OFFSET = Config.PLAYER.HEIGHT / 2 / Config.TILE.HEIGHT;
      var footTileX = Math.round(p.x + FOOT_OFFSET);
      var footTileZ = Math.round(p.z + FOOT_OFFSET);
      var inReach = Math.abs(tx - footTileX) <= 1 && Math.abs(tz - footTileZ) <= 1;
      this.hoveredObject = null;
      var state = "none";
      if (inReach) {
        var obj = this.world.getObjectAt(tx, tz);
        if (obj && !obj._destroyed) {
          state = "interact";
          this.hoveredObject = obj;
        } else if (this._seedEquipped(p)) {
          // M3 sowing cursor: with a seed carried, reachable empty grass tiles
          // are marked as plantable (world.placeCrop enforces the same ground and
          // empty checks when the click lands).
          if (this.world.sampleTerrain(tx, tz) === "grass") state = "sow";
        } else if (this._placeableCarried(p)) {
          // Placement cursor: with a placeable structure carried (and no seed
          // equipped), reachable empty grass tiles are marked for click-to-place.
          if (this.world.sampleTerrain(tx, tz) === "grass") state = "place";
        }
      }
      this.hoverState = state;

      // Hover-inspect clock: a new target restarts the delay; moving to a fresh
      // object (or losing the target) resets the reveal, so a lingering label is
      // never carried across.
      if (this.hoveredObject !== this._lastHoveredObject) {
        this._lastHoveredObject = this.hoveredObject;
        this._hoverSince = Date.now();
        this._hoverLabelBypass = false;
      }
      this._layoutReticle(tx, tz, state);
    }

    // True when the equipped item is a seed (category/type "seed") — the sowing
    // cursor's trigger. Active once the player crafts + equips a sungrain_seed.
    _seedEquipped(player) {
      var item = player && player.inventory && player.inventory.getEquippedItem();
      return !!item && (item.category === "seed" || item.type === "seed");
    }

    // True when the EQUIPPED item is a placeable structure — the placement
    // cursor's trigger. Only an equipped structure may be placed; one carried
    // elsewhere in the pack never lights the reticle (P and click-to-place use
    // the same rule).
    _placeableCarried(player) {
      if (!player || !player.inventory) return false;
      var equipped = player.inventory.getEquippedItem();
      return !!equipped && equipped.type === "structure" && !!equipped.placeable;
    }

    // Draw the reticle — a diamond of 4 L-brackets + a faint tile wash, in the
    // soul-white essence idiom (thin bright line over a soft halo — never a thick
    // border). "interact" = white; "sow" = green (valid plant tile, seed equipped,
    // M3 groundwork); "none" = hidden.
    _layoutReticle(tx, tz, state) {
      // Win 30 (audit 3.1): identical (tile, state) = identical geometry — skip
      // the clear/redraw entirely. Camera shake moves the reticle via the world
      // transform, not a redraw.
      var key = "".concat(tx, ",").concat(tz, ",").concat(state);
      if (key === this._reticleKey) return;
      this._reticleKey = key;
      var g = this.hoverReticle;
      var W = Config.TILE.WIDTH;
      var H = Config.TILE.HEIGHT;
      var arm = Config.INTERACTION.RETICLE_ARM;
      g.clear();
      if (state === "none") {
        g.visible = false;
        return;
      }
      g.position.set((tx - tz) * W / 2, (tx + tz) * H / 2);
      g.visible = true;
      var color = state === "interact" ? Config.INTERACTION.RETICLE_COLOR : state === "sow" ? 0x9fbf6a : 0xe8c86a;

      // faint wash of the whole tile — echoes the hotbar slot fill
      g.moveTo(0, -H / 2);
      g.lineTo(W / 2, 0);
      g.lineTo(0, H / 2);
      g.lineTo(-W / 2, 0);
      g.closePath();
      g.fill({
        color,
        alpha: state === "interact" ? 0.10 : 0.08
      });
      var edge = Math.hypot(W / 2, H / 2);
      // unit directions along each of the diamond's four edges
      var downRight = {
        x: W / 2 / edge,
        y: H / 2 / edge
      };
      var downLeft = {
        x: -downRight.x,
        y: downRight.y
      };
      var upRight = {
        x: downRight.x,
        y: -downRight.y
      };
      var upLeft = {
        x: -downRight.x,
        y: -downRight.y
      };
      // vertices (tile corners in screen space) + the two edge dirs that meet there
      var verts = [{
        x: 0,
        y: -H / 2,
        d1: downRight,
        d2: downLeft
      }, {
        x: W / 2,
        y: 0,
        d1: upLeft,
        d2: downLeft
      }, {
        x: 0,
        y: H / 2,
        d1: upLeft,
        d2: upRight
      }, {
        x: -W / 2,
        y: 0,
        d1: upRight,
        d2: downRight
      }];
      var armEnd = (v, d) => ({
        x: v.x + d.x * arm,
        y: v.y + d.y * arm
      });
      if (state === "interact") {
        // soul-white glow: a soft halo pass under a clean thin bright line
        this._strokeBrackets(g, verts, armEnd, 5, color, 0.14);
        this._strokeBrackets(g, verts, armEnd, 1.5, color, 0.95);
      } else {
        // sow / place — a single clean colored bracket (plant here / place here)
        this._strokeBrackets(g, verts, armEnd, 1.5, color, 0.9);
      }
    }
    _strokeBrackets(g, verts, armEnd, width, color, alpha) {
      var _iterator7 = _createForOfIteratorHelper(verts),
        _step7;
      try {
        for (_iterator7.s(); !(_step7 = _iterator7.n()).done;) {
          var v = _step7.value;
          var a1 = armEnd(v, v.d1);
          g.moveTo(v.x, v.y);
          g.lineTo(a1.x, a1.y);
          var a2 = armEnd(v, v.d2);
          g.moveTo(v.x, v.y);
          g.lineTo(a2.x, a2.y);
        }
      } catch (err) {
        _iterator7.e(err);
      } finally {
        _iterator7.f();
      }
      g.stroke({
        width,
        color,
        alpha
      });
    }

    // V7 movement-collision debug — draw the actual collision shapes: each
    // blocking object (ashwood/tree) is a CIRCLE in tile space (center = its
    // tile, radius = collisionRadius) plus the tile it claims, and the player's
    // footprint circle. A world-space circle projects to an axis-aligned screen
    // ellipse with rx = r*W/√2, ry = r*H/√2 (the isometric basis is ±45° in
    // screen space, so the major axis is horizontal). Toggle: DEBUG.SHOW_COLLISION.
    renderCollision() {
      var g = this.collisionGraphics;
      // Tier 0: the old unconditional g.clear() ran every frame even with
      // SHOW_COLLISION off. Now: clear once when the toggle flips off, then hide;
      // clear + redraw only while actually drawing.
      {
        if (g.visible) {
          g.clear();
          g.visible = false;
        }
        return;
      }
    }
    createChunkContainer(chunkId, chunk) {
      // Render group: the chunk's BAKED ground texture stays static; its
      // instructions are cached and the chunk transform (and any parent camera
      // shake/zoom) applies at the GPU level, so the renderer stops
      // walking/updating tile sprites whenever the world container moves.
      // Render groups stay on during a time freeze too — the freeze grey-out
      // swaps the baked sprite to a desaturated texture variant (see
      // setTimeFreeze), which needs no container changes.
      var container = new PIXI.Container({
        isRenderGroup: true
      });
      var _chunkId$split$map = chunkId.split(",").map(Number),
        _chunkId$split$map2 = _slicedToArray(_chunkId$split$map, 2),
        chunkX = _chunkId$split$map2[0],
        chunkZ = _chunkId$split$map2[1];
      var offsetX = (chunkX - chunkZ) * (Config.TILE.WIDTH / 2) * this.world.chunkSize;
      var offsetY = (chunkX + chunkZ) * (Config.TILE.HEIGHT / 2) * this.world.chunkSize;
      container.position.set(offsetX, offsetY);

      // V7.3 ground bake: one sprite per chunk instead of 256 tile sprites
      // (~6400 tiles → ~25 ground sprites in the render tree). A pre-baked
      // warm texture (pool cache) is consumed here when available — the border
      // crossing then pays nothing for the ground.
      var warmRt = this._warmRTs.get(chunkId);
      if (warmRt) {
        this._warmRTs.delete(chunkId);
        this._bakedChunkTextures.set(chunkId, warmRt);
      }
      var baked = this.bakeChunkGround(chunkId, chunk);
      if (baked) {
        if (this._frozen) this._freezeSprite(baked);
        container.addChild(baked);
      } else {
        // Fallback (bake failure): per-tile sprites, as before.
        for (var x = 0; x < this.world.chunkSize; x++) {
          for (var z = 0; z < this.world.chunkSize; z++) {
            if (chunk.blocks[x][z]) {
              var sprite = this.getPooledSprite();
              this.setupTileSprite(sprite, chunkId, x, z);
              container.addChild(sprite);
            }
          }
        }
      }
      this.chunkContainers.set(chunkId, container);
      this.worldContainer.addChild(container);
    }

    // Render the chunk's 256 tile sprites ONCE into a per-chunk RenderTexture,
    // then discard the sprites. One sprite per chunk replaces 256: the render
    // tree shrinks (~6400 tile sprites → ~25 ground sprites) AND chunk
    // construction cost (the dash/world spike) drops with it. Same pixels as
    // the batched path — identical look. Reuses a pre-baked RT if one exists
    // (the warm-ahead path bakes chunks before the player reaches them).
    // Returns the baked sprite, or null to keep the per-tile fallback.
    bakeChunkGround(chunkId, chunk) {
      var rt = this._bakedChunkTextures.get(chunkId);
      if (!rt) {
        rt = this._bakeChunkRT(chunkId, chunk);
        if (!rt) return null;
      }
      var sprite = new PIXI.Sprite(rt);
      // Apex at texture (texW/2, H/2) → off-center anchor so the chunk origin
      // lands on the container's (0,0): anchor.x = 0.5, anchor.y = 1/(2*S).
      sprite.anchor.set(0.5, 0.5 / this.world.chunkSize);
      sprite.visible = true;
      return sprite;
    }

    // Standalone: bake a chunk's ground into its RenderTexture WITHOUT creating
    // a sprite (used on demand, by the warm-ahead pool, and by boot). Returns
    // the RT or null on failure. `targetMap` selects where the RT is stored —
    // live chunks use _bakedChunkTextures, warm-ring chunks use _warmRTs.
    _bakeChunkRT(chunkId, chunk) {
      var targetMap = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : this._bakedChunkTextures;
      try {
        var S = this.world.chunkSize;
        var W = Config.TILE.WIDTH;
        var H = Config.TILE.HEIGHT;
        var texW = S * W; // 16 tiles × 64px = 1024
        var texH = S * H; // 16 tiles × 32px = 512
        // Tile (x,z) centers span x ∈ [-S*W/2, +S*W/2] and y ∈ [0, S*H-H]
        // relative to the chunk origin (the diamond grows DOWN from its apex at
        // x+z=0). The tile quads' union is therefore x ∈ [-texW/2, texW/2] and
        // y ∈ [-H/2, texH-H/2]. Shift the render so that box sits at
        // (0,0)-(texW,texH) with the apex at texture (texW/2, H/2), then give
        // the sprite a matching off-center anchor — the chunk origin lands on
        // the container's (0,0), exactly like the old per-tile layout.
        var shiftX = texW / 2;
        var shiftY = H / 2;
        var tmp = new PIXI.Container();
        var sprites = [];
        for (var x = 0; x < S; x++) {
          for (var z = 0; z < S; z++) {
            if (!chunk.blocks[x][z]) continue;
            var sprite = this.getPooledSprite();
            // No freeze swap during the bake itself (freeze applies to the
            // finished baked sprite in createChunkContainer).
            this.setupTileSprite(sprite, chunkId, x, z, false);
            sprite.position.set((x - z) * W / 2 + shiftX, (x + z) * H / 2 + shiftY);
            tmp.addChild(sprite);
            sprites.push(sprite);
          }
        }
        var rt = PIXI.RenderTexture.create({
          width: texW,
          height: texH
        });
        this.app.renderer.render({
          container: tmp,
          target: rt
        });
        // Pixel-art ground must stay crisp under zoom — match the atlas.
        rt.source.scaleMode = 'nearest';
        for (var _i2 = 0, _sprites = sprites; _i2 < _sprites.length; _i2++) {
          var s = _sprites[_i2];
          tmp.removeChild(s);
          this.returnSpriteToPool(s);
        }
        tmp.destroy();
        targetMap.set(chunkId, rt);
        return rt;
      } catch (e) {
        console.warn("[ground bake] failed, falling back to per-tile sprites:", e);
        return null;
      }
    }
    // Free a baked RT (and its freeze desat variant) — used on chunk unload.
    _freeBakedRT(chunkId) {
      var rt = this._bakedChunkTextures.get(chunkId);
      if (!rt) return;
      this._bakedChunkTextures.delete(chunkId);
      var variant = this._desatVariants.get(rt);
      if (variant && variant !== rt) {
        this._desatVariants.delete(rt);
        variant.destroy(true);
      }
      rt.destroy(true);
    }

    // "The train": a fixed pool of pre-generated chunks + pre-baked ground
    // textures for the ring one step past the load window (24 cells, constant
    // size — never grows, never leaks). Runs at the top of render() only when
    // the PREVIOUS frame finished on time (real wall time from _warmFrameEnd,
    // set at the end of game._tick — NOT ticker.deltaMS, which PIXI clamps to
    // maxFPS, so the old deltaMS > 21 gate never fired and warm work ran every
    // frame: the Win 28 render-phase tax). One ~1-2ms item per qualifying frame
    // (sliced object spawns, then one ground bake), so a border crossing
    // PROMOTES a ready chunk instead of generating + baking on demand. Cache
    // chunks carry no enemies (the dice rolls at promotion) and no containers;
    // their objects join the session-persistent Set exactly once (seeded), so
    // the live world registries see no side effects beyond that.
    _warmChunks() {
      var now = performance.now();
      var lastFrameMs = this._warmFrameEnd ? now - this._warmFrameEnd : 0;
      if (lastFrameMs > 20) return;
      var R = Config.PLAYER.CHUNK_LOAD_DISTANCE + 1;
      var S = this.world.chunkSize;
      var pCx = Math.floor(this.game.player.x / S);
      var pCz = Math.floor(this.game.player.z / S);
      if (pCx !== this._warmCx || pCz !== this._warmCz) {
        this._warmCx = pCx;
        this._warmCz = pCz;
        // Movement direction (since last frame) prioritises the cells AHEAD of
        // the player — those are the ones a sprint will actually cross.
        var velX = this.game.player.x - (this._prevPlayerX || this.game.player.x);
        var velZ = this.game.player.z - (this._prevPlayerZ || this.game.player.z);
        this._warmRing = [];
        for (var dx = -R; dx <= R; dx++) {
          for (var dz = -R; dz <= R; dz++) {
            if (Math.max(Math.abs(dx), Math.abs(dz)) !== R) continue;
            this._warmRing.push({
              id: "".concat(pCx + dx, ",").concat(pCz + dz),
              score: velX * dx + velZ * dz
            });
          }
        }
        this._warmRing.sort((a, b) => b.score - a.score);
        // Prune cache entries that left the ring.
        var keep = new Set(this._warmRing.map(e => e.id));
        for (var _i3 = 0, _arr = [...this.world._chunkCache.keys()]; _i3 < _arr.length; _i3++) {
          var id = _arr[_i3];
          if (!keep.has(id)) this._dropWarmChunk(id);
        }
      }
      if (!this._warmRing.length) return;
      // 1) Advance the in-flight pre-gen (a sliced batch of object spawns).
      var _iterator0 = _createForOfIteratorHelper(this.world._pregenQueue.keys()),
        _step0;
      try {
        for (_iterator0.s(); !(_step0 = _iterator0.n()).done;) {
          var _id = _step0.value;
          this.world.stepCachedChunk(_id, 32);
          return;
        }
        // 2) Begin pre-gen for the first uncached ring cell.
      } catch (err) {
        _iterator0.e(err);
      } finally {
        _iterator0.f();
      }
      var _iterator1 = _createForOfIteratorHelper(this._warmRing),
        _step1;
      try {
        for (_iterator1.s(); !(_step1 = _iterator1.n()).done;) {
          var e = _step1.value;
          if (this.world.chunks.has(e.id) || this.world._chunkCache.has(e.id)) continue;
          var _e$id$split$map = e.id.split(',').map(Number),
            _e$id$split$map2 = _slicedToArray(_e$id$split$map, 2),
            cx = _e$id$split$map2[0],
            cz = _e$id$split$map2[1];
          this.world.beginCachedChunk(cx, cz);
          return;
        }
        // 3) Pre-bake the ground for the first cached-but-unbaked ring cell.
      } catch (err) {
        _iterator1.e(err);
      } finally {
        _iterator1.f();
      }
      var _iterator10 = _createForOfIteratorHelper(this._warmRing),
        _step10;
      try {
        for (_iterator10.s(); !(_step10 = _iterator10.n()).done;) {
          var _e = _step10.value;
          if (this.world.chunks.has(_e.id) || this._warmRTs.has(_e.id)) continue;
          var chunk = this.world._chunkCache.get(_e.id);
          if (chunk) {
            this._bakeChunkRT(_e.id, chunk, this._warmRTs);
            return;
          }
        }
      } catch (err) {
        _iterator10.e(err);
      } finally {
        _iterator10.f();
      }
    }

    // Drop a warm entry: remove the chunk from the cache pool and free its RT.
    _dropWarmChunk(id) {
      this.world.dropCachedChunk(id);
      var rt = this._warmRTs.get(id);
      if (rt) {
        this._warmRTs.delete(id);
        rt.destroy(true);
      }
    }
    destroyChunkContainer(chunkId) {
      var container = this.chunkContainers.get(chunkId);
      if (!container) return;
      try {
        container.destroy({
          children: true,
          texture: false
        });
      } catch (e) {
        console.warn("Error destroying chunk container:", e);
      }
      this.worldContainer.removeChild(container);
      this.chunkContainers.delete(chunkId);

      // Free the per-chunk baked ground texture (and its freeze desat variant)
      // so roaming doesn't leak GPU memory — these are per-chunk allocations,
      // unlike the shared atlas.
      this._freeBakedRT(chunkId);
    }
    getPooledSprite() {
      return this.spritePool.pop() || new PIXI.Sprite();
    }
    returnSpriteToPool(sprite) {
      sprite.texture = null;
      sprite._freezeTexture = null;
      sprite._freezeTint = undefined;
      sprite.visible = false;
      this.spritePool.push(sprite);
      var max = Config.WORLD && Config.WORLD.MAX_POOL_SIZE || 500;
      if (this.spritePool.length > max) this.spritePool.length = max;
    }
    setupTileSprite(sprite, chunkId, x, z) {
      var applyFreeze = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : true;
      var seed = "".concat(chunkId, "-").concat(x, "-").concat(z);
      var hash = 0;
      for (var i = 0; i < seed.length; i++) {
        hash = (hash << 5) - hash + seed.charCodeAt(i);
        hash |= 0;
      }
      var texIndex = Math.abs(hash) % this.atlas.grass.frames.length;
      sprite.texture = this.atlas.grass.frames[texIndex];
      if (this._frozen && applyFreeze) this._freezeSprite(sprite);
      sprite.anchor.set(0.5, 0.5);
      sprite.position.set((x - z) * Config.TILE.WIDTH / 2, (x + z) * Config.TILE.HEIGHT / 2);
      sprite.visible = true;
    }
    updateCamera() {
      var cfg = Config.CAMERA.SHAKE;

      // Frame clock shared by the living layers (sway, leaves, shafts)
      this._now = performance.now();
      this._dt = this.app.ticker ? (this.app.ticker.deltaMS || 16.67) / 1000 : 1 / 60;
      this._shakeTime += 0.12;

      // Decay the offset — peak is on the impact frame, then settles
      this._shakeOffset.x *= cfg.DECAY_RATE;
      this._shakeOffset.z *= cfg.DECAY_RATE;

      // Trauma decay — drives micro-noise amplitude
      this._shakeTrauma *= cfg.TRAUMA_DECAY;

      // Micro-noise — layered sine waves for smooth, organic vibration + subtle grit
      if (this._shakeTrauma > 0.01) {
        var t = this._shakeTime;
        var noiseX = Math.sin(t * 5.1) * 0.5 + Math.sin(t * 11.3) * 0.3 + Math.sin(t * 23.7) * 0.2;
        var noiseZ = Math.sin(t * 7.3 + 1.5) * 0.5 + Math.sin(t * 15.1 + 2.1) * 0.3 + Math.sin(t * 29.3 + 3.7) * 0.2;
        var grit = (Math.random() - 0.5) * 0.1;
        var noiseAmp = this._shakeTrauma * cfg.MICRO_AMPLITUDE;
        this._shakeOffset.x += (noiseX * 0.9 + grit) * noiseAmp;
        this._shakeOffset.z += (noiseZ * 0.9 + (Math.random() - 0.5) * 0.1) * noiseAmp;
      }

      // Clamp so the world never visibly jumps
      var max = cfg.MAX_OFFSET;
      this._shakeOffset.x = Math.max(-max, Math.min(max, this._shakeOffset.x));
      this._shakeOffset.z = Math.max(-max, Math.min(max, this._shakeOffset.z));

      // Rotation decay
      this._shakeRotation *= cfg.ROTATION_DECAY;

      // Rotational micro-noise — smooth vibration + subtle grit while trauma is active
      if (this._shakeTrauma > 0.01) {
        var _t = this._shakeTime;
        var rotNoise = Math.sin(_t * 8.9 + 0.7) * 0.5 + Math.sin(_t * 17.3 + 1.9) * 0.3 + Math.sin(_t * 31.1 + 4.2) * 0.2;
        this._shakeRotation += (rotNoise * 0.9 + (Math.random() - 0.5) * 0.1) * this._shakeTrauma * cfg.ROTATION_MICRO;
      }

      // Clamp rotation
      var maxRot = cfg.MAX_ROTATION;
      this._shakeRotation = Math.max(-maxRot, Math.min(maxRot, this._shakeRotation));

      // Camera target — smooth follow with look-ahead, instant during transitions
      if (this.cameraTransition.active) {
        var elapsed = Date.now() - this.cameraTransition.startTime;
        var _t2 = Math.min(1, elapsed / this.cameraTransition.duration);
        if (this.cameraTransition.easeType === "quadratic") {
          _t2 = _t2 < 0.5 ? 2 * _t2 * _t2 : -1 + (4 - 2 * _t2) * _t2;
        }
        this.cameraTargetX = this.cameraTransition.startX + (this.cameraTransition.targetX - this.cameraTransition.startX) * _t2;
        this.cameraTargetZ = this.cameraTransition.startZ + (this.cameraTransition.targetZ - this.cameraTransition.startZ) * _t2;
        if (elapsed >= this.cameraTransition.duration) {
          this.cameraTransition.active = false;
          this.cameraTargetX = this.cameraTransition.targetX;
          this.cameraTargetZ = this.cameraTransition.targetZ;
          this._smoothedCamX = this.cameraTargetX;
          this._smoothedCamZ = this.cameraTargetZ;
        }
      } else {
        var laCfg = Config.CAMERA.LOOK_AHEAD;

        // Player velocity (world-space displacement this frame)
        var velX = this.game.player.x - this._prevPlayerX;
        var velZ = this.game.player.z - this._prevPlayerZ;
        this._prevPlayerX = this.game.player.x;
        this._prevPlayerZ = this.game.player.z;

        // Desired look-ahead: normalized direction × distance
        var speed = Math.hypot(velX, velZ);
        var laTargetX = speed > 0.001 ? velX / speed * laCfg.DISTANCE : 0;
        var laTargetZ = speed > 0.001 ? velZ / speed * laCfg.DISTANCE : 0;

        // Raw target = player + look-ahead (look-ahead is direct, follow smoothing handles ease)
        var rawX = this.game.player.x + laTargetX;
        var rawZ = this.game.player.z + laTargetZ;

        // Smooth follow — scale with speed so trailing distance is constant at all speeds
        var followSmoothing = speed > 0.001 ? Math.min(1, speed / Config.CAMERA.FOLLOW_LAG) : this.cameraSmoothing;
        this._smoothedCamX += (rawX - this._smoothedCamX) * followSmoothing;
        this._smoothedCamZ += (rawZ - this._smoothedCamZ) * followSmoothing;
        this.cameraTargetX = this._smoothedCamX;
        this.cameraTargetZ = this._smoothedCamZ;
      }
      var screenX = (this.cameraTargetX - this.cameraTargetZ) * Config.TILE.WIDTH / 2;
      var screenY = (this.cameraTargetX + this.cameraTargetZ) * Config.TILE.HEIGHT / 2;
      var targetZoom = this.game._timeFrozen ? Config.CAMERA.ZOOM * Config.TIME_FREEZE.ZOOM_MULTIPLIER : Config.CAMERA.ZOOM;
      this._currentZoom += (targetZoom - this._currentZoom) * Config.TIME_FREEZE.ZOOM_LERP_SPEED;
      this.worldContainer.pivot.set(screenX, screenY);
      this.worldContainer.position.set(this.app.screen.width / 2 + this._shakeOffset.x, this.app.screen.height / 2 + Config.CAMERA.OFFSET_Y + this._shakeOffset.z);
      this.worldContainer.rotation = this._shakeRotation;
      this.worldContainer.scale.set(this._currentZoom);

      // One camera delta per frame, shared by every parallax layer so their
      // relative speeds are exactly their depth ratios.
      var camDelta = this._cameraScreenDelta();
      this._updateWind();
      this.updateAtmosphere(camDelta);
      this.updateLeaves(camDelta);
      this.updateLightShafts(camDelta);
    }

    // Screen-space camera motion since the last frame (world delta projected to
    // screen px). Shared by every parallax layer so they all integrate the SAME
    // camera path — their relative speeds are exactly their depth ratios,
    // always. The first call after boot returns zero (the camera may have been
    // positioned before the layers were parked).
    _cameraScreenDelta() {
      var sx = (this.cameraTargetX - this.cameraTargetZ) * Config.TILE.WIDTH / 2;
      var sy = (this.cameraTargetX + this.cameraTargetZ) * Config.TILE.HEIGHT / 2;
      var dx = this._prevCamSX === null ? 0 : sx - this._prevCamSX;
      var dy = this._prevCamSY === null ? 0 : sy - this._prevCamSY;
      this._prevCamSX = sx;
      this._prevCamSY = sy;
      return {
        dx,
        dy
      };
    }

    // Far atmospheric haze — the slow half of the parallax pair. Faint, wide,
    // soft-edged mist banks drift at ATMOSPHERE.PARALLAX (≈0.45) × the camera's
    // motion — slower than the ground, so depth reads BEHIND the world. The blob
    // texture is generated once (a soft radial gradient, see _makeSoftBlobTexture);
    // banks recycle to the opposite edge.
    _createAtmosphere() {
      var atm = Config.ATMOSPHERE;
      var tex = this._makeSoftBlobTexture();
      var spread = atm.PARALLAX_SPREAD ;
      for (var i = 0; i < atm.COUNT; i++) {
        var s = new PIXI.Sprite(tex);
        s.anchor.set(0.5, 0.5);
        s.tint = atm.TINT;
        this.atmosphereContainer.addChild(s);
        this._atmosphereSprites.push({
          sprite: s,
          px: 0,
          py: 0,
          parallax: atm.PARALLAX * (1 + spread * (Math.random() * 2 - 1))
        });
      }
      this._atmosphereInitialized = false;
    }

    // One shared soft radial blob — the mist bank's base texture. White on
    // transparent, tinted per config; sampled LINEAR (unlike the pixel art),
    // because softness is the whole point.
    _makeSoftBlobTexture() {
      var size = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 256;
      var canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      var ctx = canvas.getContext("2d");
      var grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
      grad.addColorStop(0, "rgba(255, 255, 255, 1)");
      grad.addColorStop(0.45, "rgba(255, 255, 255, 0.5)");
      grad.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, size, size);
      return PIXI.Texture.from(canvas);
    }

    // Park a mist bank outside the frame. `from` is the edge it just drifted
    // past — it re-enters from the OPPOSITE side and crosses the frame (banks
    // never pop back in near where they left). First placement (no `from`) picks
    // a random side. Nearer banks (higher parallax) spawn larger and slightly
    // more visible.
    _placeAtmosphere(a, from) {
      var atm = Config.ATMOSPHERE;
      var W = this.app.screen.width;
      var H = this.app.screen.height;
      var maxAxis = Math.max(W, H);
      var lo = atm.PARALLAX * (1 - (atm.PARALLAX_SPREAD ));
      var hi = atm.PARALLAX * (1 + (atm.PARALLAX_SPREAD ));
      var d = Math.min(1, Math.max(0, (a.parallax - lo) / (hi - lo))) ;
      var size = maxAxis * (atm.SIZE_MIN + (atm.SIZE_MAX - atm.SIZE_MIN) * (0.2 + 0.8 * d)) * (0.9 + Math.random() * 0.2);
      a.sprite.width = size;
      a.sprite.height = size * 0.6; // wide soft banks, not round spots
      a.sprite.alpha = (atm.ALPHA_MIN + (atm.ALPHA_MAX - atm.ALPHA_MIN) * (0.3 + 0.7 * d)) * (0.85 + Math.random() * 0.3);
      var side = from;
      if (side === "left") side = "right";else if (side === "right") side = "left";else if (side === "top") side = "bottom";else if (side === "bottom") side = "top";else side = ["bottom", "left", "right"][Math.floor(Math.random() * 3)];
      if (side === "bottom") {
        a.px = Math.random() * (W + size * 0.5) - (W + size * 0.5) / 2;
        a.py = H / 2 + size * 0.5;
      } else if (side === "top") {
        a.px = Math.random() * (W + size * 0.5) - (W + size * 0.5) / 2;
        a.py = -H / 2 - size * 0.5;
      } else if (side === "left") {
        a.px = -W / 2 - size * 0.5;
        a.py = Math.random() * (H + size * 0.5) - (H + size * 0.5) / 2;
      } else {
        a.px = W / 2 + size * 0.5;
        a.py = Math.random() * (H + size * 0.5) - (H + size * 0.5) / 2;
      }
    }

    // Scroll + place the atmosphere banks each frame (same integration as the
    // foreground, at the slower depth rate). Banks recycle fully off-frame using
    // their own footprint as the margin, so a faint haze never visibly pops.
    updateAtmosphere(camDelta) {
      if (this._atmosphereSprites.length === 0) return;
      var p = this.game.player;
      if (!p) return;
      if (!this._atmosphereInitialized) {
        var _iterator11 = _createForOfIteratorHelper(this._atmosphereSprites),
          _step11;
        try {
          for (_iterator11.s(); !(_step11 = _iterator11.n()).done;) {
            var a = _step11.value;
            this._placeAtmosphere(a);
          }
        } catch (err) {
          _iterator11.e(err);
        } finally {
          _iterator11.f();
        }
        this._atmosphereInitialized = true;
      }
      var W = this.app.screen.width;
      var H = this.app.screen.height;
      var cx = W / 2;
      var cy = H / 2 + Config.CAMERA.OFFSET_Y;
      var zoom = this._currentZoom || 1;
      var cam = camDelta || this._cameraScreenDelta();
      var _iterator12 = _createForOfIteratorHelper(this._atmosphereSprites),
        _step12;
      try {
        for (_iterator12.s(); !(_step12 = _iterator12.n()).done;) {
          var _a = _step12.value;
          _a.px += -cam.dx * zoom * _a.parallax;
          _a.py += -cam.dy * zoom * _a.parallax;
          var x = cx + _a.px;
          var y = cy + _a.py;
          _a.sprite.position.set(x, y);
          if (x < -_a.sprite.width) {
            this._placeAtmosphere(_a, "left");
          } else if (x > W + _a.sprite.width) {
            this._placeAtmosphere(_a, "right");
          } else if (y < -_a.sprite.height) {
            this._placeAtmosphere(_a, "top");
          } else if (y > H + _a.sprite.height) {
            this._placeAtmosphere(_a, "bottom");
          }
        }
      } catch (err) {
        _iterator12.e(err);
      } finally {
        _iterator12.f();
      }
    }

    // One shared wind scalar for the whole frame: a layered-sine gust feeding a
    // smoothed value. Signed, so a gust has a direction (leaves blow that way);
    // every live layer reads this._wind. Calms to zero during time freeze.
    _updateWind() {
      var w = Config.WIND;
      if (this.game._timeFrozen) {
        this._windTarget = 0;
      } else {
        var t = this._now / 1000;
        var gust = Math.sin(t * 0.55) * 0.55 + Math.sin(t * 0.21 + 1.7) * 0.3 + Math.sin(t * 1.4 + 0.4) * 0.15;
        this._windTarget = gust * w.STRENGTH;
      }
      this._wind += (this._windTarget - this._wind) * Math.min(1, this._dt * w.SMOOTH);
    }

    // A small leaf sprite texture — a filled ellipse with a transparent centre
    // "vein", sampled NEAREST so it reads as a pixel leaf rather than a soft
    // blur. White on transparent; each leaf tints it.
    _makeLeafTexture() {
      var size = 28;
      var canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      var ctx = canvas.getContext("2d");
      ctx.translate(size / 2, size / 2);
      ctx.rotate(-0.35);
      ctx.beginPath();
      ctx.ellipse(0, 0, 12.5, 6.5, 0, 0, Math.PI * 2);
      ctx.fillStyle = "#ffffff";
      ctx.fill();
      ctx.globalCompositeOperation = "destination-out";
      ctx.beginPath();
      ctx.ellipse(0, 0, 5, 2.2, 0, 0, Math.PI * 2);
      ctx.fill();
      return PIXI.Texture.from(canvas);
    }

    // Build the falling-leaf pool. Each leaf has a depth (parallax), a fall
    // speed, a sway, and a wind response; near leaves are larger and darker.
    _createLeaves() {
      var lv = Config.LEAVES;
      var tex = this._makeLeafTexture();
      this._leaves = [];
      for (var i = 0; i < lv.COUNT; i++) {
        var s = new PIXI.Sprite(tex);
        s.anchor.set(0.5, 0.5);
        if (s.texture && s.texture.source) s.texture.source.scaleMode = "nearest";
        this.leavesContainer.addChild(s);
        this._leaves.push(this._newLeafState(s, lv));
      }
      this._leavesInitialized = false;
    }

    // Fresh leaf state + look. A leaf's "receptiveness" (swayAmp) also scales
    // its wind response — near leaves flutter more and blow harder.
    _newLeafState(s, lv) {
      var r = Math.random;
      s.tint = lv.TINTS[Math.floor(r() * lv.TINTS.length)];
      var size = lv.SIZE_MIN + r() * (lv.SIZE_MAX - lv.SIZE_MIN);
      s.width = size;
      s.height = size * (0.7 + r() * 0.6);
      s.alpha = lv.ALPHA_MIN + r() * (lv.ALPHA_MAX - lv.ALPHA_MIN);
      return {
        sprite: s,
        px: 0,
        py: 0,
        vx: 0,
        vy: 0,
        parallax: lv.PARALLAX_MIN + r() * (lv.PARALLAX_MAX - lv.PARALLAX_MIN),
        fall: lv.FALL_MIN + r() * (lv.FALL_MAX - lv.FALL_MIN),
        swayAmp: 0.6 + r() * 0.8,
        swayPhase: r() * Math.PI * 2,
        swaySpeed: 0.8 + r() * 1.6,
        rotSpeed: (r() - 0.5) * 0.05
      };
    }

    // Park a leaf just above the frame with a fresh look, ready to drift down.
    _placeLeaf(leaf) {
      var lv = Config.LEAVES;
      var W = this.app.screen.width;
      var H = this.app.screen.height;
      var r = Math.random;
      leaf.sprite.tint = lv.TINTS[Math.floor(r() * lv.TINTS.length)];
      var size = lv.SIZE_MIN + r() * (lv.SIZE_MAX - lv.SIZE_MIN);
      leaf.sprite.width = size;
      leaf.sprite.height = size * (0.7 + r() * 0.6);
      leaf.sprite.alpha = lv.ALPHA_MIN + r() * (lv.ALPHA_MAX - lv.ALPHA_MIN);
      leaf.fall = lv.FALL_MIN + r() * (lv.FALL_MAX - lv.FALL_MIN);
      leaf.vx = 0;
      leaf.vy = 0;
      leaf.px = r() * (W + 200) - (W / 2 + 100);
      leaf.py = -H / 2 - 30;
      leaf.sprite.rotation = r() * Math.PI * 2;
    }

    // Initial spread: park every leaf, then scatter them across the frame so the
    // pool is populated on load instead of arriving as a sudden shower.
    _scatterLeaves() {
      var H = this.app.screen.height;
      var _iterator13 = _createForOfIteratorHelper(this._leaves),
        _step13;
      try {
        for (_iterator13.s(); !(_step13 = _iterator13.n()).done;) {
          var leaf = _step13.value;
          this._placeLeaf(leaf);
          leaf.py = Math.random() * H - H / 2;
        }
      } catch (err) {
        _iterator13.e(err);
      } finally {
        _iterator13.f();
      }
    }

    // Fast movement disturbs the undergrowth: a few leaves puff up from the
    // bottom of the frame (or drift in from a side) with upward/chaotic velocity,
    // then decay and fall away naturally. Reuses the leaf pool — nothing new is
    // ever created.
    _kickupLeaves(n, W, H) {
      var lv = Config.LEAVES;
      var r = Math.random;
      for (var i = 0; i < n; i++) {
        var leaf = this._leaves[Math.floor(r() * this._leaves.length)];
        if (r() < 0.7) {
          // bottom edge — kicked up from under the frame
          leaf.px = r() * W - W / 2;
          leaf.py = H / 2 - r() * 40;
          leaf.vy = -(120 + r() * 160);
        } else {
          // a side — brushed off a treeline
          leaf.px = r() < 0.5 ? -W / 2 - 20 : W / 2 + 20;
          leaf.py = r() * H - H / 2;
          leaf.vx = leaf.px < 0 ? 60 + r() * 120 : -(60 + r() * 120);
          leaf.vy = -(40 + r() * 100);
        }
        leaf.vx += (r() - 0.5) * 160;
        leaf.sprite.alpha = Math.min(0.9, leaf.sprite.alpha + 0.3);
        leaf.fall = lv.FALL_MIN + r() * (lv.FALL_MAX - lv.FALL_MIN);
        leaf.sprite.rotation = r() * Math.PI * 2;
      }
    }

    // Scroll + drift the falling leaves. Each leaf couples to the camera at its
    // own depth (parallax), is pushed by the wind, sways, falls, and spins;
    // leaves that leave the frame respawn above it. Fast player movement kicks
    // extra leaves up around the edges (undergrowth). Time freezes their
    // drift/fall/spin, but camera coupling still applies — a frozen leaf slides
    // past as you move (a screen-space parallax layer) and is left behind,
    // instead of sticking to the screen.
    updateLeaves(camDelta) {
      var lv = Config.LEAVES;
      if (!lv.ENABLED || this._leaves.length === 0) return;
      var p = this.game.player;
      if (!p) return;
      if (!this._leavesInitialized) {
        this._scatterLeaves();
        this._leavesInitialized = true;
      }
      var W = this.app.screen.width;
      var H = this.app.screen.height;
      var cx = W / 2;
      var cy = H / 2 + Config.CAMERA.OFFSET_Y;
      var zoom = this._currentZoom || 1;
      var cam = camDelta || this._cameraScreenDelta();
      var dt = this._dt;
      var wind = this._wind;
      var frozen = !!this.game._timeFrozen;
      var ug = Config.UNDERGROWTH;
      if (!frozen) {
        var speed = Math.hypot(cam.dx, cam.dy) * zoom;
        this._kickupTimer += dt * 1000;
        if (speed > ug.SPEED_THRESHOLD && this._kickupTimer > ug.INTERVAL_MS) {
          this._kickupLeaves(ug.BURST, W, H);
          this._kickupTimer = 0;
        }
      }
      var _iterator14 = _createForOfIteratorHelper(this._leaves),
        _step14;
      try {
        for (_iterator14.s(); !(_step14 = _iterator14.n()).done;) {
          var leaf = _step14.value;
          // Depth coupling always applies (camera motion isn't frozen time).
          leaf.px += -cam.dx * zoom * leaf.parallax;
          leaf.py += -cam.dy * zoom * leaf.parallax;
          if (!frozen) {
            // Wind + sway
            leaf.px += wind * lv.WIND_COUPLE * leaf.swayAmp * dt;
            leaf.px += Math.sin(this._now / 1000 * leaf.swaySpeed + leaf.swayPhase) * lv.SWAY_AMP * leaf.swayAmp * dt;
            // Fall + burst velocity (kickup) with friction
            leaf.py += leaf.fall * dt;
            leaf.px += leaf.vx * dt;
            leaf.py += leaf.vy * dt;
            var fr = Math.pow(0.9, dt * 60);
            leaf.vx *= fr;
            leaf.vy *= fr;
            leaf.sprite.rotation += leaf.rotSpeed * dt * 60;
          }
          leaf.sprite.position.set(cx + leaf.px, cy + leaf.py);
          if (leaf.py > H / 2 + 60 || leaf.px > W / 2 + 120 || leaf.px < -W / 2 - 120) {
            this._placeLeaf(leaf);
          }
        }
      } catch (err) {
        _iterator14.e(err);
      } finally {
        _iterator14.f();
      }
    }

    // Soft additive light beams falling through the canopy. Each shaft is a
    // stretched soft radial blob (see _makeSoftBlobTexture), tall + thin, at a
    // depth slower than the world; they lean with the wind and are dimmed by the
    // day/night multiply overlay for free.
    _createLightShafts() {
      var lg = Config.LIGHT;
      var tex = this._makeSoftBlobTexture(64);
      this._lightShafts = [];
      for (var i = 0; i < lg.COUNT; i++) {
        var s = new PIXI.Sprite(tex);
        s.anchor.set(0.5, 0.5);
        s.blendMode = "add";
        s.tint = lg.TINT;
        this.lightContainer.addChild(s);
        this._lightShafts.push({
          sprite: s,
          px: 0,
          py: 0,
          parallax: lg.PARALLAX_MIN + Math.random() * (lg.PARALLAX_MAX - lg.PARALLAX_MIN),
          lean: (Math.random() - 0.5) * 0.12,
          phase: Math.random() * Math.PI * 2
        });
      }
      this._lightShaftsInitialized = false;
    }

    // Park a shaft at a fresh spot: somewhere above the play area, across the
    // width with overhang, with its size set.
    _placeLightShaft(s) {
      var lg = Config.LIGHT;
      var W = this.app.screen.width;
      var H = this.app.screen.height;
      var r = Math.random;
      s.px = r() * (W + 400) - (W / 2 + 200);
      s.py = -H * 0.28 + r() * H * 0.5;
      s.sprite.width = lg.WIDTH_MIN + r() * (lg.WIDTH_MAX - lg.WIDTH_MIN);
      s.sprite.height = H * (lg.HEIGHT_MIN + r() * (lg.HEIGHT_MAX - lg.HEIGHT_MIN));
      s.sprite.alpha = lg.ALPHA_MIN + r() * (lg.ALPHA_MAX - lg.ALPHA_MIN);
      s.sprite.rotation = s.lean;
    }

    // Drift + lean the light shafts. Couples to the camera at their depth (slower
    // than the world), leans with the wind, recycles when fully off-frame.
    updateLightShafts(camDelta) {
      var lg = Config.LIGHT;
      if (this._lightShafts.length === 0) return;
      var p = this.game.player;
      if (!p) return;
      if (!this._lightShaftsInitialized) {
        var _iterator15 = _createForOfIteratorHelper(this._lightShafts),
          _step15;
        try {
          for (_iterator15.s(); !(_step15 = _iterator15.n()).done;) {
            var s = _step15.value;
            this._placeLightShaft(s);
          }
        } catch (err) {
          _iterator15.e(err);
        } finally {
          _iterator15.f();
        }
        this._lightShaftsInitialized = true;
      }
      var W = this.app.screen.width;
      var H = this.app.screen.height;
      var cx = W / 2;
      var cy = H / 2 + Config.CAMERA.OFFSET_Y;
      var zoom = this._currentZoom || 1;
      var cam = camDelta || this._cameraScreenDelta();
      var frozen = !!this.game._timeFrozen;
      var _iterator16 = _createForOfIteratorHelper(this._lightShafts),
        _step16;
      try {
        for (_iterator16.s(); !(_step16 = _iterator16.n()).done;) {
          var _s = _step16.value;
          // Camera coupling always applies — frozen shafts slide past as you move
          // (a screen-space parallax layer), instead of sticking to the screen.
          // Only the wind lean is time, and it freezes.
          _s.px += -cam.dx * zoom * _s.parallax;
          _s.py += -cam.dy * zoom * _s.parallax;
          if (!frozen) _s.sprite.rotation = _s.lean + this._wind * lg.LEAN;
          var x = cx + _s.px;
          var y = cy + _s.py;
          _s.sprite.position.set(x, y);
          if (x < -_s.sprite.width || x > W + _s.sprite.width || y < -_s.sprite.height || y > H + _s.sprite.height) {
            this._placeLightShaft(_s);
          }
        }
      } catch (err) {
        _iterator16.e(err);
      } finally {
        _iterator16.f();
      }
    }

    // Dense-forest readability: the canopy opens into a pocket of light around
    // the player's SCREEN position. Occlusion is screen-space — a tree whose
    // base sits below you on screen casts its tall canopy up across the player
    // and the view — so we measure the distance from the player's on-screen spot
    // to each canopy RECT (not the trunk): any foliage reaching into the
    // clearing radius eases transparent, ramping back to full over the falloff.
    // That clears the playable area in every direction (up AND toward the
    // camera), while canopies that never reach the clearing stay opaque and
    // frame the viewport like a forest wall.
    _updateCanopyFades() {
      var cfg = Config.CANOPY;
      var p = this.game.player;
      if (!p) return;
      var pp = this.playerContainer.position;
      var zoom = this._currentZoom || 1;
      var halfW = this.app.screen.width / 2 / zoom;
      var halfH = this.app.screen.height / 2 / zoom;
      var clearR = cfg.SCREEN_CLEAR_FRAC * Math.max(halfW, halfH);
      var fall = clearR * cfg.FALLOFF_FRAC;
      var _iterator17 = _createForOfIteratorHelper(this._objectsInView),
        _step17;
      try {
        for (_iterator17.s(); !(_step17 = _iterator17.n()).done;) {
          var obj = _step17.value;
          if (!obj.species || !obj.species.blocksMovement || !obj.sprite) continue;
          var c = obj.container;
          if (!c || !c.parent) continue;
          var s = obj.sprite;
          var w = s.width || 1;
          var h = s.height || 1;
          var cx = c.x + s.position.x;
          var cy = c.y + s.position.y;
          // Foliage rect — the bottom sliver (trunk) doesn't occlude the hero.
          var rl = cx - w / 2;
          var rr = cx + w / 2;
          var tTop = cy - h;
          var tBot = cy - h * 0.22;
          // Distance from the player's screen position to the foliage rect.
          var cdx = Math.max(rl - pp.x, 0, pp.x - rr);
          var cdy = Math.max(tTop - pp.y, 0, pp.y - tBot);
          var d = Math.hypot(cdx, cdy);
          // 0 = fully cleared, 1 = fully opaque (ramps over the falloff band).
          var factor = void 0;
          if (d <= clearR) {
            factor = 0;
          } else if (d >= clearR + fall) {
            factor = 1;
          } else {
            factor = (d - clearR) / fall;
          }
          var a = s.alpha;
          var canopyTarget = cfg.UNDER_ALPHA + (1 - cfg.UNDER_ALPHA) * factor;
          if (Math.abs(a - canopyTarget) > 0.01) {
            s.alpha += (canopyTarget - a) * cfg.LERP;
          }
          // Trunk follows the same falloff but only dims partway — always more
          // visible than the leaves so the obstacle still reads.
          if (obj.trunk) {
            var t = obj.trunk.alpha;
            var trunkTarget = cfg.TRUNK_ALPHA + (1 - cfg.TRUNK_ALPHA) * factor;
            if (Math.abs(t - trunkTarget) > 0.01) {
              obj.trunk.alpha += (trunkTarget - t) * cfg.LERP;
            }
          }
        }
      } catch (err) {
        _iterator17.e(err);
      } finally {
        _iterator17.f();
      }
    }
    triggerShake(intensity) {
      var dirX = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
      var dirZ = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 0;
      var i = intensity * Config.CAMERA.SHAKE.SHAKE_INTENSITY;
      // Project world-space direction to screen-space via isometric transform
      var sdx = (dirX - dirZ) * Config.TILE.WIDTH / 2;
      var sdy = (dirX + dirZ) * Config.TILE.HEIGHT / 2;
      var len = Math.sqrt(sdx * sdx + sdy * sdy);
      var nx = len > 0 ? sdx / len : 0;
      var ny = len > 0 ? sdy / len : 0;
      // Instant displacement — camera snaps in the projected hit direction
      this._shakeOffset.x += nx * i;
      this._shakeOffset.z += ny * i;
      // Trauma accumulates for micro-noise, capped
      this._shakeTrauma = Math.min(1, this._shakeTrauma + i * 0.08);
      // Rotation impulse — slight twist based on hit direction
      this._shakeRotation += (dirX - dirZ) * i * 0.002;
    }
    setTimeFreeze(frozen) {
      // Freeze desat = texture-variant swap, no filters. Every sprite swaps to
      // a pre-baked desaturated copy of its texture (see _desatVariant): the
      // grey-out costs zero GPU passes and zero per-frame work — the batches
      // just reference the variant textures — and it works with the chunk
      // render groups untouched, so the idle perf win stays.
      this._frozen = frozen;
      var _iterator18 = _createForOfIteratorHelper(this.chunkContainers.values()),
        _step18;
      try {
        for (_iterator18.s(); !(_step18 = _iterator18.n()).done;) {
          var container = _step18.value;
          var _iterator26 = _createForOfIteratorHelper(container.children),
            _step26;
          try {
            for (_iterator26.s(); !(_step26 = _iterator26.n()).done;) {
              var sprite = _step26.value;
              this._freezeUnfreeze(sprite, frozen);
            }
          } catch (err) {
            _iterator26.e(err);
          } finally {
            _iterator26.f();
          }
        }
      } catch (err) {
        _iterator18.e(err);
      } finally {
        _iterator18.f();
      }
      var _iterator19 = _createForOfIteratorHelper(this._objectsInView),
        _step19;
      try {
        for (_iterator19.s(); !(_step19 = _iterator19.n()).done;) {
          var obj = _step19.value;
          this._freezeUnfreeze(obj.sprite, frozen);
          this._freezeUnfreeze(obj.trunk, frozen);
        }
      } catch (err) {
        _iterator19.e(err);
      } finally {
        _iterator19.f();
      }
      var _iterator20 = _createForOfIteratorHelper(this.world.enemies),
        _step20;
      try {
        for (_iterator20.s(); !(_step20 = _iterator20.n()).done;) {
          var e = _step20.value;
          this._freezeUnfreeze(e.sprite, frozen);
        }
      } catch (err) {
        _iterator20.e(err);
      } finally {
        _iterator20.f();
      }
      var _iterator21 = _createForOfIteratorHelper(this.projectileContainer.children),
        _step21;
      try {
        for (_iterator21.s(); !(_step21 = _iterator21.n()).done;) {
          var c = _step21.value;
          this._freezeUnfreeze(c, frozen);
        }
      } catch (err) {
        _iterator21.e(err);
      } finally {
        _iterator21.f();
      }
      var _iterator22 = _createForOfIteratorHelper(this.trailContainer.children),
        _step22;
      try {
        for (_iterator22.s(); !(_step22 = _iterator22.n()).done;) {
          var _c = _step22.value;
          this._freezeUnfreeze(_c, frozen);
        }
      } catch (err) {
        _iterator22.e(err);
      } finally {
        _iterator22.f();
      }
      var _iterator23 = _createForOfIteratorHelper(this.atmosphereContainer.children),
        _step23;
      try {
        for (_iterator23.s(); !(_step23 = _iterator23.n()).done;) {
          var _c2 = _step23.value;
          this._freezeUnfreeze(_c2, frozen);
        }
      } catch (err) {
        _iterator23.e(err);
      } finally {
        _iterator23.f();
      }
      var _iterator24 = _createForOfIteratorHelper(this.lightContainer.children),
        _step24;
      try {
        for (_iterator24.s(); !(_step24 = _iterator24.n()).done;) {
          var _c3 = _step24.value;
          this._freezeUnfreeze(_c3, frozen);
        }
      } catch (err) {
        _iterator24.e(err);
      } finally {
        _iterator24.f();
      }
      var _iterator25 = _createForOfIteratorHelper(this.leavesContainer.children),
        _step25;
      try {
        for (_iterator25.s(); !(_step25 = _iterator25.n()).done;) {
          var _c4 = _step25.value;
          this._freezeUnfreeze(_c4, frozen);
        }
      } catch (err) {
        _iterator25.e(err);
      } finally {
        _iterator25.f();
      }
    }
    _freezeUnfreeze(sprite, frozen) {
      if (frozen) this._freezeSprite(sprite);else this._unfreezeSprite(sprite);
    }
    _freezeSprite(sprite) {
      // Skip non-textured children (Graphics, null/EMPTY textures) silently.
      if (!sprite || !sprite.texture || !sprite.texture.baseTexture) return;
      // Already on a baked variant — nothing to do. This (not _freezeTexture)
      // is the source of truth: a stale _freezeTexture from an object that left
      // view while frozen can no longer block a fresh swap.
      if (sprite.texture._freezeVariant) return;
      sprite._freezeTexture = sprite.texture;
      // Object sprites carry per-species/per-stage tints (grass tufts, leaves,
      // crop stages, and the procedural diamond/leaf textures are white with
      // ALL their colour in the tint). A desat variant × a colored tint would
      // re-inject the hue — and × white would turn those sprites pure white.
      // Desaturate the tint color itself instead: keep its luminance, drop its
      // hue, mirroring what the old colorMatrixFilter did after the tint
      // multiply, so every sprite greys exactly like the untinted tiles.
      sprite._freezeTint = sprite.tint;
      sprite.tint = this._desatTint(sprite._freezeTint);
      var w = sprite.width,
        h = sprite.height;
      sprite.texture = this._desatVariant(sprite._freezeTexture);
      // The texture setter re-derives scale from the variant's orig; re-assert
      // the sprite's size so a variant with different dims can't resize it.
      if (w) sprite.width = w;
      if (h) sprite.height = h;
    }
    _unfreezeSprite(sprite) {
      if (!sprite) return;
      if (sprite._freezeTexture) {
        sprite.texture = sprite._freezeTexture;
        sprite._freezeTexture = null;
        if (sprite._freezeTint !== undefined) {
          sprite.tint = sprite._freezeTint;
          sprite._freezeTint = undefined;
        }
      }
    }

    // Desaturate a tint color with the same luminance matrix the pixel path
    // uses (out = lum*amount + c*(1-amount)). Applied once at swap time so
    // tinted sprites grey with their natural brightness instead of keeping
    // their hue — or going white when the texture itself is white.
    _desatTint(color) {
      var a = Config.TIME_FREEZE.DESATURATE_AMOUNT ;
      var keep = 1 - a;
      var r = color >> 16 & 0xff;
      var g = color >> 8 & 0xff;
      var b = color & 0xff;
      var lum = (0.299 * r + 0.587 * g + 0.114 * b) * a;
      return Math.round(lum + r * keep) << 16 | Math.round(lum + g * keep) << 8 | Math.round(lum + b * keep);
    }

    // Programmatic desat, baked once: draw the texture's pixels and apply the
    // same luminance-scaled matrix the old ColorMatrixFilter ran (out =
    // lum*amount + c*(1-amount)) explicitly per pixel, cache the result per
    // Texture, and hand it back for the freeze swap. Explicit pixel math is
    // deterministic — canvas ctx.filter can be silently ignored, which looked
    // like "no desat at all". If the canvas source can't be read (no drawable
    // element, tainted canvas), it falls back to _desatVariantViaRender, which
    // lets PIXI bake the variant itself — that path cannot fail on texture
    // internals. _desatSkips counts early returns so the L-dump can tell which
    // stage is failing.
    _desatVariant(texture) {
      if (!texture || !texture.baseTexture || !texture.frame) {
        this._desatSkips = (this._desatSkips || 0) + 1;
        this._warnDesatSkip(texture, "no-base-or-frame");
        return texture;
      }
      var v = this._desatVariants.get(texture);
      if (v) return v;
      try {
        var res = texture.baseTexture.resource;
        // v8 TextureSource.get source() returns the source itself, so the
        // drawable element is always .resource (ImageSource converts loaded
        // images to a canvas on construction; CanvasSource keeps its canvas).
        var source = res && res.resource;
        if (!source) return this._desatVariantViaRender(texture);
        var frame = texture.frame;
        // Pixel-exact extraction: a source can carry more pixels than its
        // logical size (resolution/dpr > 1 — e.g. the particle atlas). Scale
        // the source rect by source-pixels ÷ logical-size so the drawn region
        // matches the frame, not a quarter of it.
        var sw = source.naturalWidth || source.width || 0;
        var sh = source.naturalHeight || source.height || 0;
        var bw = texture.baseTexture.width || frame.width;
        var bh = texture.baseTexture.height || frame.height;
        var sx = sw && bw ? sw / bw : 1;
        var sy = sh && bh ? sh / bh : 1;
        var cw = Math.max(1, Math.round(frame.width * sx));
        var ch = Math.max(1, Math.round(frame.height * sy));
        var canvas = document.createElement("canvas");
        canvas.width = cw;
        canvas.height = ch;
        var ctx = canvas.getContext("2d");
        ctx.drawImage(source, frame.x * sx, frame.y * sy, frame.width * sx, frame.height * sy, 0, 0, cw, ch);
        var amount = Config.TIME_FREEZE.DESATURATE_AMOUNT || 0.9;
        var rw = 0.299 * amount,
          gw = 0.587 * amount,
          bw2 = 0.114 * amount;
        var keep = 1 - amount;
        var pixels = ctx.getImageData(0, 0, cw, ch);
        var d = pixels.data;
        for (var i = 0; i < d.length; i += 4) {
          var r = d[i],
            g = d[i + 1],
            b = d[i + 2];
          var lum = rw * r + gw * g + bw2 * b;
          d[i] = lum + r * keep;
          d[i + 1] = lum + g * keep;
          d[i + 2] = lum + b * keep;
        }
        ctx.putImageData(pixels, 0, 0);
        // Keep the variant's logical size (orig) identical to the original so
        // swapped sprites render at exactly the same size — the pixel canvas
        // may be bigger (dpr), but sprites size off orig.
        v = new PIXI.Texture({
          source: new PIXI.CanvasSource({
            resource: canvas,
            width: cw,
            height: ch
          }),
          orig: new PIXI.Rectangle(0, 0, frame.width, frame.height)
        });
        v._freezeVariant = true;
        v.source.scaleMode = texture.baseTexture.scaleMode || "nearest";
        this._desatVariants.set(texture, v);
        return v;
      } catch (e) {
        this._desatFailures++;
        return this._desatVariantViaRender(texture);
      }
    }

    // Bulletproof bake: let PIXI render the texture through a desat
    // ColorMatrixFilter into a RenderTexture. One offscreen pass per unique
    // texture, ONCE at bake time — the freeze itself stays pass-free. Works
    // even when the canvas source is unreadable/tainted.
    _desatVariantViaRender(texture) {
      try {
        // Bake at 2× with a resolution-2 filter pass: the filter's intermediate
        // texture is sampled 1:1 into the target, so the variant keeps its
        // pixels sharp under the freeze zoom regardless of scaleMode (the RT
        // sampler only matters after that). The variant's logical orig stays the
        // original frame size, so swapped sprites render at identical dims.
        // Large textures (baked chunk ground, 1024×512) bake at 1× — 2× would
        // cost 4× the GPU memory for no visible gain on a texture that's
        // already bigger than the screen.
        var w = Math.max(1, Math.round(texture.frame.width));
        var h = Math.max(1, Math.round(texture.frame.height));
        var big = w >= 512 || h >= 512;
        var rt = PIXI.RenderTexture.create({
          width: w * (big ? 1 : 2),
          height: h * (big ? 1 : 2)
        });
        var sprite = new PIXI.Sprite(texture);
        var filter = new PIXI.ColorMatrixFilter();
        filter.resolution = big ? 1 : 2;
        var a = Config.TIME_FREEZE.DESATURATE_AMOUNT || 0.9;
        var r = 0.299,
          g = 0.587,
          b = 0.114;
        filter.matrix = [r * a + (1 - a), g * a, b * a, 0, 0, r * a, g * a + (1 - a), b * a, 0, 0, r * a, g * a, b * a + (1 - a), 0, 0, 0, 0, 0, 1, 0];
        sprite.scale.set(big ? 1 : 2);
        sprite.filters = [filter];
        this.app.renderer.render({
          container: sprite,
          target: rt
        });
        sprite.destroy({
          children: true,
          texture: false
        });
        filter.destroy();
        rt.source.scaleMode = texture.baseTexture.scaleMode || "nearest";
        rt.orig = new PIXI.Rectangle(0, 0, w, h);
        rt._freezeVariant = true;
        this._desatVariants.set(texture, rt);
        return rt;
      } catch (e2) {
        this._desatFailures++;
        return texture;
      }
    }
    _warnDesatSkip(texture, reason) {
      if ((this._desatSkips || 0) > 5) return;
      console.warn("[freeze] desat variant skip", reason, {
        label: texture && texture.label,
        hasBase: !!(texture && texture.baseTexture),
        hasFrame: !!(texture && texture.frame),
        res: texture && texture.baseTexture && texture.baseTexture.resource,
        resType: texture && texture.baseTexture && texture.baseTexture.resource && texture.baseTexture.resource.constructor && texture.baseTexture.resource.constructor.name
      });
    }
  }

  function segmentEllipseIntersect(x1, z1, x2, z2, cx, cz, rx, rz) {
    var dx = (x2 - x1) / rx;
    var dz = (z2 - z1) / rz;
    var fx = (x1 - cx) / rx;
    var fz = (z1 - cz) / rz;
    var a = dx * dx + dz * dz;
    var b = 2 * (fx * dx + fz * dz);
    var c = fx * fx + fz * fz - 1;
    var discriminant = b * b - 4 * a * c;
    if (discriminant < 0) return false;
    discriminant = Math.sqrt(discriminant);
    var t1 = (-b - discriminant) / (2 * a);
    var t2 = (-b + discriminant) / (2 * a);
    return t1 >= 0 && t1 <= 1 || t2 >= 0 && t2 <= 1;
  }

  // V7: projectile → tree impact — a small burst of bark/evergreen flecks where
  // the shot stuck, plus a short thunk-shake, so a blocked arrow reads as "thud
  // into a trunk" rather than silently vanishing.
  function impactTreeFx(game, x, z, dirX, dirZ) {
    var backAngle = Math.atan2(-dirZ, -dirX);
    for (var i = 0; i < 7; i++) {
      var angle = backAngle + (Math.random() - 0.5) * 1.4;
      var speed = 0.02 + Math.random() * 0.03;
      game.particles.push(Particle.obtain(game, x, z, {
        velocity: {
          x: Math.cos(angle) * speed,
          z: Math.sin(angle) * speed
        },
        lifetime: 450 + Math.random() * 250,
        size: 2 + Math.random() * 2,
        color: 0x7a563a,
        alpha: 0.85,
        gravity: 0.0005,
        scaleOverTime: true
      }));
    }
    game.renderer.triggerShake(0.15, -dirX, -dirZ);
  }
  class Arrow {
    constructor(game, x, z, direction, speed, damage, maxDistance) {
      var knockback = arguments.length > 7 && arguments[7] !== undefined ? arguments[7] : 1;
      this.game = game;
      this.x = x;
      this.z = z;
      this.prevX = x;
      this.prevZ = z;
      this.direction = {
        x: direction.x,
        z: direction.z
      };
      this.speed = speed;
      this.damage = damage;
      this.distanceTraveled = 0;
      this.maxDistance = maxDistance;
      this.destroyed = false;
      this.knockback = knockback;
      this.scale = 1.5;
      this.attackType = Config.ATTACK.SHOOT;
      this.originX = x;
      this.originZ = z;
      // Per-frame collision window, reused instead of allocating one array per
      // arrow per frame (the shared-manager pattern: query once, consume
      // immediately — the world scan is the cost, the array is free).
      this._nearbyScratch = [];
      // Same array, exposed to the game loop so its per-arrow near-miss pass
      // (reactToProjectile) reuses the query checkCollisions already ran
      // instead of doing a second getNearbyEnemies per arrow per frame.
      this.lastNearby = this._nearbyScratch;

      // Direction never changes → screen rotation is constant, and the per-
      // frame travel distance is |dir|·speed·delta. Precompute both once so
      // update() skips the atan2 + hypot it would otherwise burn per arrow
      // per frame (atan2/hypot are the two slowest math calls in the loop).
      this._stepLength = Math.hypot(direction.x, direction.z) * speed;
      this._halfW = Config.TILE.WIDTH / 2;
      this._halfH = Config.TILE.HEIGHT / 2;

      // Pool: reuse a freed sprite — the PIXI.Sprite object is the heavy part
      // of per-shot GC churn; the arrow texture is cached and shared. The
      // scaleMode/position/rotation are all re-set below, so reuse is clean.
      if (Arrow.spritePool.length > 0) {
        this.sprite = Arrow.spritePool.pop();
        this.sprite.texture = loadTexture('assets/arrow.png');
      } else {
        this.sprite = new PIXI.Sprite(loadTexture('assets/arrow.png'));
      }
      this.sprite.anchor.set(0.5, 0.5);
      this.sprite.texture.source.scaleMode = 'nearest';
      this.sprite.scale.set(this.scale);
      if (!this.sprite.texture.valid) {
        this.sprite.texture.source.once('update', () => {
          this.sprite.scale.set(this.scale);
        });
      }
      var screenX = (this.x - this.z) * Config.TILE.WIDTH / 2;
      var screenY = (this.x + this.z) * Config.TILE.HEIGHT / 2;
      this.sprite.position.set(screenX, screenY);
      var dx = this.direction.x;
      var dz = this.direction.z;
      var screenDX = (dx - dz) * (Config.TILE.WIDTH / 2);
      var screenDY = (dx + dz) * (Config.TILE.HEIGHT / 2);
      this.sprite.rotation = Math.atan2(screenDY, screenDX);
      this.game.renderer.projectileContainer.addChild(this.sprite);
    }
    update(delta) {
      if (this.destroyed) return false;

      // store previous position
      this.prevX = this.x;
      this.prevZ = this.z;

      // move
      var moveX = this.direction.x * this.speed * delta;
      var moveZ = this.direction.z * this.speed * delta;
      this.x += moveX;
      this.z += moveZ;
      // Exact distance traveled: hypot(dir)·speed·delta — precomputed step
      // length instead of a per-frame hypot.
      this.distanceTraveled += this._stepLength * delta;
      var screenX = (this.x - this.z) * this._halfW;
      var screenY = (this.x + this.z) * this._halfH;
      this.sprite.position.x = screenX;
      this.sprite.position.y = screenY;

      // Rotation is constant (set once in the constructor) — no per-frame
      // atan2 needed; the sprite keeps its heading.

      if (this.checkCollisions()) return false;
      if (this.distanceTraveled >= this.maxDistance) {
        this.destroy();
        return false;
      }
      return true;
    }

    // line segment vs ellipse intersection
    segmentEllipseIntersect(x1, z1, x2, z2, cx, cz, rx, rz) {
      return segmentEllipseIntersect(x1, z1, x2, z2, cx, cz, rx, rz);
    }
    checkCollisions() {
      if (this.destroyed) return true;

      // V7: projectiles adhere to world collision — a blocking tree stops the
      // shot (segment test against the same tile index as movement, so what
      // you can't walk through is what you can't shoot through).
      var treeHit = this.game.world.raycastBlocking(this.prevX, this.prevZ, this.x, this.z, 0);
      if (treeHit) {
        var tx = this.prevX + (this.x - this.prevX) * treeHit.dist;
        var tz = this.prevZ + (this.z - this.prevZ) * treeHit.dist;
        impactTreeFx(this.game, tx, tz, this.direction.x, this.direction.z);
        this.destroy();
        return true;
      }

      // The game loop pre-computed this list (one shared query per chunk for
      // every arrow in it — win 31). Fall back to a self query only if the
      // batched pass never ran (non-arrow projectiles calling this path).
      var nearbyEnemies = this.lastNearby || this.game.world.getNearbyEnemies(this.x, this.z, 2, this._nearbyScratch);
      var _iterator = _createForOfIteratorHelper(nearbyEnemies),
        _step;
      try {
        for (_iterator.s(); !(_step = _iterator.n()).done;) {
          var enemy = _step.value;
          if (enemy._dying || enemy.destroyed) continue;
          // default: circle hitbox
          var rx = void 0,
            rz = void 0;
          if (typeof enemy.rx === 'number' && typeof enemy.rz === 'number') {
            rx = enemy.rx;
            rz = enemy.rz;
          } else {
            var r = typeof enemy.radius === 'number' ? enemy.radius : Config.ENEMY.HITBOX_RADIUS;
            rx = r;
            rz = r;
          }
          if (this.segmentEllipseIntersect(this.prevX, this.prevZ, this.x, this.z, enemy.x, enemy.z, rx, rz)) {
            var died = enemy.takeDamage(this.damage, this.knockback, this.direction, this.attackType);
            this.game.renderer.triggerShake(2.0 * this.knockback + (died ? 0.4 : 0), this.direction.x, this.direction.z);
            if (died) this.game.world.destroyEnemy(enemy);
            this.destroy();
            return true;
          }
        }
      } catch (err) {
        _iterator.e(err);
      } finally {
        _iterator.f();
      }
      return false;
    }
    destroy() {
      if (this.destroyed) return;
      this.destroyed = true;
      if (this.sprite && this.sprite.parent) this.sprite.parent.removeChild(this.sprite);
      // Pool the sprite for the next shot (see constructor).
      if (Arrow.spritePool.length < Arrow.MAX_SPRITE_POOL) {
        Arrow.spritePool.push(this.sprite);
      } else {
        this.sprite.destroy({
          children: true,
          texture: false
        });
      }
      this.sprite = null;
    }
  }

  // Add to projectile.js
  _defineProperty(Arrow, "spritePool", []);
  _defineProperty(Arrow, "MAX_SPRITE_POOL", 64);
  class ShadowKunai {
    constructor(game, x, z, direction, speed, maxDistance) {
      this.game = game;
      this.x = x;
      this.z = z;
      this.prevX = x;
      this.prevZ = z;
      this.direction = {
        x: direction.x,
        z: direction.z
      };
      this.speed = speed;
      this.distanceTraveled = 0;
      this.maxDistance = maxDistance;
      this.destroyed = false;
      this.scale = 1.2;
      // Same per-frame collision window reuse as Arrow — one array, lifetime
      // of the kunai, never reallocated.
      this._nearbyScratch = [];
      // Add trail particles array
      this.trailParticles = [];
      this.trailInterval = 50; // ms between trail particles
      this.lastTrailTime = Date.now();

      // Pool: reuse a freed sprite (see Arrow for rationale).
      if (ShadowKunai.spritePool.length > 0) {
        this.sprite = ShadowKunai.spritePool.pop();
        this.sprite.texture = loadTexture('assets/kunai.png');
      } else {
        this.sprite = new PIXI.Sprite(loadTexture('assets/kunai.png'));
      }
      this.sprite.anchor.set(0.5, 0.5);
      this.sprite.texture.source.scaleMode = 'nearest';
      this.sprite.scale.set(this.scale);
      if (!this.sprite.texture.valid) {
        this.sprite.texture.source.once('update', () => {
          this.sprite.scale.set(this.scale);
        });
      }
      var screenX = (this.x - this.z) * Config.TILE.WIDTH / 2;
      var screenY = (this.x + this.z) * Config.TILE.HEIGHT / 2;
      this.sprite.position.set(screenX, screenY);
      var dx = this.direction.x;
      var dz = this.direction.z;
      var screenDX = (dx - dz) * (Config.TILE.WIDTH / 2);
      var screenDY = (dx + dz) * (Config.TILE.HEIGHT / 2);
      this.sprite.rotation = Math.atan2(screenDY, screenDX);
      this.game.renderer.projectileContainer.addChild(this.sprite);
    }
    update(delta) {
      if (this.destroyed) return false;
      // Create trail particles
      var now = Date.now();
      if (now - this.lastTrailTime > this.trailInterval) {
        this.createTrailParticle();
        this.lastTrailTime = now;
      }

      // store previous position
      this.prevX = this.x;
      this.prevZ = this.z;

      // move
      var moveX = this.direction.x * this.speed * delta;
      var moveZ = this.direction.z * this.speed * delta;
      this.x += moveX;
      this.z += moveZ;
      this.distanceTraveled += Math.hypot(moveX, moveZ);
      var screenX = (this.x - this.z) * Config.TILE.WIDTH / 2;
      var screenY = (this.x + this.z) * Config.TILE.HEIGHT / 2;
      this.sprite.position.set(screenX, screenY);
      var screenDX = this.direction.x - this.direction.z;
      var screenDY = this.direction.x + this.direction.z;
      this.sprite.rotation = Math.atan2(screenDY * (Config.TILE.HEIGHT / 2), screenDX * (Config.TILE.WIDTH / 2));
      if (this.checkCollisions()) return false;
      if (this.distanceTraveled >= this.maxDistance) {
        this.destroy();
        return false;
      }
      return true;
    }
    createTrailParticle() {
      var particle = Particle.obtain(this.game, this.x, this.z, {
        velocity: {
          x: -this.direction.x * 0.02,
          z: -this.direction.z * 0.02
        },
        lifetime: 600,
        size: 2 + Math.random() * 1,
        color: 0x3333AA,
        alpha: 0.7,
        gravity: 0.0002,
        rotationSpeed: (Math.random() - 0.5) * 0.05,
        scaleOverTime: true
      });
      this.trailParticles.push(particle);
      this.game.particles.push(particle);
    }
    segmentEllipseIntersect(x1, z1, x2, z2, cx, cz, rx, rz) {
      return segmentEllipseIntersect(x1, z1, x2, z2, cx, cz, rx, rz);
    }
    checkCollisions() {
      if (this.destroyed) return true;

      // V7: kunai adheres to world collision too — a trunk stops the throw and
      // (critically) stops the teleport, so you can't blink through a tree.
      var treeHit = this.game.world.raycastBlocking(this.prevX, this.prevZ, this.x, this.z, 0);
      if (treeHit) {
        var tx = this.prevX + (this.x - this.prevX) * treeHit.dist;
        var tz = this.prevZ + (this.z - this.prevZ) * treeHit.dist;
        impactTreeFx(this.game, tx, tz, this.direction.x, this.direction.z);
        this.destroy();
        return true;
      }
      var nearbyEnemies = this.game.world.getNearbyEnemies(this.x, this.z, 2, this._nearbyScratch);
      var _iterator2 = _createForOfIteratorHelper(nearbyEnemies),
        _step2;
      try {
        for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
          var enemy = _step2.value;
          if (enemy._dying) continue;
          // default: circle hitbox
          var rx = void 0,
            rz = void 0;
          if (typeof enemy.rx === 'number' && typeof enemy.rz === 'number') {
            rx = enemy.rx;
            rz = enemy.rz;
          } else {
            var r = typeof enemy.radius === 'number' ? enemy.radius : Config.ENEMY.HITBOX_RADIUS;
            rx = r;
            rz = r;
          }
          if (this.segmentEllipseIntersect(this.prevX, this.prevZ, this.x, this.z, enemy.x, enemy.z, rx, rz)) {
            // Teleport player behind the enemy
            this.teleportPlayerBehindEnemy(enemy);
            this.destroy();
            return true;
          }
        }
      } catch (err) {
        _iterator2.e(err);
      } finally {
        _iterator2.f();
      }
      return false;
    }
    teleportPlayerBehindEnemy(enemy) {
      // Use enemy facing direction to determine "behind"
      var behindX = -enemy._facingX;
      var behindZ = -enemy._facingZ;
      var len = Math.hypot(behindX, behindZ) || 1;

      // Position player behind the enemy
      var teleportDistance = 1.5;
      var newX = enemy.x + behindX / len * teleportDistance;
      var newZ = enemy.z + behindZ / len * teleportDistance;

      // Store old position for trail effect
      var oldX = this.game.player.x;
      var oldZ = this.game.player.z;

      // Set player position
      this.game.player.x = newX;
      this.game.player.z = newZ;

      // Spawn player afterimage at origin — long-lasting
      this.game.player.spawnAfterimage(oldX, oldZ, 0.5, 1.2);

      // Face toward the enemy
      this.game.player.facing.x = enemy._facingX;
      this.game.player.facing.z = enemy._facingZ;
      this.game.player._recomputeFacing();

      // Create teleportation trail between old and new positions
      this.createTeleportTrail(oldX, oldZ, newX, newZ);

      // Create teleportation effect at destination
      this.createTeleportEffect();
    }
    createTeleportTrail(oldX, oldZ, newX, newZ) {
      var distance = Math.hypot(newX - oldX, newZ - oldZ);
      var numParticles = Math.floor(distance * 5); // More particles for longer distances

      for (var i = 0; i < numParticles; i++) {
        var t = i / numParticles;
        var x = oldX + (newX - oldX) * t;
        var z = oldZ + (newZ - oldZ) * t;

        // Add some randomness to the position
        var randomOffset = 1;
        var finalX = x + (Math.random() - 0.5) * randomOffset;
        var finalZ = z + (Math.random() - 0.5) * randomOffset;
        var particle = Particle.obtain(this.game, finalX, finalZ, {
          velocity: {
            x: (Math.random() - 0.5) * 0.01,
            z: (Math.random() - 0.5) * 0.01
          },
          lifetime: 2000 + Math.random() * 200,
          size: 10 + Math.random() * 2,
          color: 0x3333AA,
          alpha: 0.6,
          gravity: 0.0001,
          rotationSpeed: (Math.random() - 0.5) * 0.03,
          scaleOverTime: true
        });
        this.game.particles.push(particle);
      }
    }
    createTeleportEffect() {
      // Destination effect - purple/blue particles
      for (var i = 0; i < 12; i++) {
        var angle = Math.random() * Math.PI * 2;
        var speed = 0.04 + Math.random() * 0.03;
        var particle = Particle.obtain(this.game, this.game.player.x, this.game.player.z, {
          velocity: {
            x: Math.cos(angle) * speed,
            z: Math.sin(angle) * speed
          },
          lifetime: 500 + Math.random() * 300,
          size: 2 + Math.random() * 3,
          color: 0x6633FF,
          // Purple-blue color
          alpha: 0.8,
          gravity: 0.0006,
          rotationSpeed: (Math.random() - 0.5) * 0.08,
          scaleOverTime: true
        });
        this.game.particles.push(particle);
      }

      // Origin effect - dark particles
      for (var _i = 0; _i < 8; _i++) {
        var _angle = Math.random() * Math.PI * 2;
        var _speed = 0.03 + Math.random() * 0.02;
        var _particle = Particle.obtain(this.game, this.prevX, this.prevZ, {
          velocity: {
            x: Math.cos(_angle) * _speed,
            z: Math.sin(_angle) * _speed
          },
          lifetime: 400 + Math.random() * 200,
          size: 3 + Math.random() * 2,
          color: 0x333333,
          gravity: 0.0005,
          rotationSpeed: (Math.random() - 0.5) * 0.1,
          scaleOverTime: true
        });
        this.game.particles.push(_particle);
      }
    }
    destroy() {
      // Clean up trail particles
      var _iterator3 = _createForOfIteratorHelper(this.trailParticles),
        _step3;
      try {
        for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
          var particle = _step3.value;
          particle.destroy();
        }
      } catch (err) {
        _iterator3.e(err);
      } finally {
        _iterator3.f();
      }
      this.trailParticles = [];
      if (this.destroyed) return;
      this.destroyed = true;
      if (this.sprite && this.sprite.parent) this.sprite.parent.removeChild(this.sprite);
      // Pool the sprite for the next throw (see constructor).
      if (ShadowKunai.spritePool.length < ShadowKunai.MAX_SPRITE_POOL) {
        ShadowKunai.spritePool.push(this.sprite);
      } else {
        this.sprite.destroy({
          children: true,
          texture: false
        });
      }
      this.sprite = null;
    }
  }
  _defineProperty(ShadowKunai, "spritePool", []);
  _defineProperty(ShadowKunai, "MAX_SPRITE_POOL", 16);

  class Combat {
    constructor(player, game) {
      this.player = player;
      this.game = game;
      this.swing = new PIXI.Graphics();
      this.swing.visible = false;
      this.player.container.addChildAt(this.swing, 0);
      this._swingTimer = 0;
      this._lastAttackTimes = Object.create(null);
      this._globalLockMs = 30;
      this._globalLockUntil = 0;
      this._chargeStartTime = 0;
      this._isCharging = false;
      this._chargePower = 0;
      this._isQuickShot = false;
      this._chargeVisual = null;
      this._arrowSprite = null;
      this._arrowStartDistance = 1.0;
      this._arrowPullbackDistance = 0.6;
      this._quickShotStartTime = 0;
      this._quickShotDuration = 150;
      this._effects = [];
    }
    quickAttack() {
      if (!this.player.inventory.getEquippedItem()) return;
      this.attack(Config.ATTACK.QUICK);
    }
    thrustAttack() {
      if (!this.player.inventory.getEquippedItem()) return;
      this.attack(Config.ATTACK.THRUST);
    }
    heavyAttack() {
      if (!this.player.inventory.getEquippedItem()) return;
      this.attack(Config.ATTACK.HEAVY);
    }
    startCharge() {
      var instantFullCharge = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : false;
      var weapon = this.player.inventory.getEquippedItem();
      if (!weapon || weapon.type !== "ranged") return;
      var now = Date.now();
      if (now < this._globalLockUntil) return;
      this._isCharging = true;
      this._isQuickShot = instantFullCharge;
      this._chargeStartTime = now;
      this._chargePower = instantFullCharge ? 0.5 : 0;
      this._createChargeVisual();
      this._createArrowSprite();
      if (instantFullCharge) {
        this._animateQuickShotDraw();
      }
    }
    _animateQuickShotDraw() {
      if (!this._isQuickShot) return;
      this._quickShotStartTime = Date.now();
    }
    _createArrowSprite() {
      this._removeArrowSprite();
      this._arrowSprite = new PIXI.Sprite(loadTexture("assets/arrow.png"));
      this._arrowSprite.anchor.set(0.5, 0.5);
      this._arrowSprite.scale.set(1.5);
      this._arrowSprite.texture.source.scaleMode = 'nearest';
      this._updateArrowPosition();
      this.player.container.addChild(this._arrowSprite);
    }
    _removeArrowSprite() {
      if (this._arrowSprite && this._arrowSprite.parent) {
        this._arrowSprite.parent.removeChild(this._arrowSprite);
      }
      this._arrowSprite = null;
    }
    _updateArrowPosition() {
      if (!this._arrowSprite) return;
      var distance = this._arrowStartDistance - this._chargePower * this._arrowPullbackDistance;
      var offsetX = this.player.facing.x * distance;
      var offsetZ = this.player.facing.z * distance;
      var screenX = (offsetX - offsetZ) * Config.TILE.WIDTH / 2;
      var screenY = (offsetX + offsetZ) * Config.TILE.HEIGHT / 2;
      this._arrowSprite.position.set(screenX, screenY);
      var screenDX = this.player.facing.x - this.player.facing.z;
      var screenDY = this.player.facing.x + this.player.facing.z;
      var angle = Math.atan2(screenDY * (Config.TILE.HEIGHT / 2), screenDX * (Config.TILE.WIDTH / 2));
      this._arrowSprite.rotation = angle;
    }
    releaseCharge() {
      var _ref, _weapon$cooldown;
      var forcedPower = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : null;
      if (!this._isCharging && forcedPower == null) return;
      var weapon = this.player.inventory.getEquippedItem();
      if (!weapon || weapon.type !== "ranged") {
        this._cleanupCharge();
        return;
      }
      var now = Date.now();
      var rawPower;
      if (forcedPower !== null) {
        rawPower = Math.max(0, Math.min(1, forcedPower));
      } else {
        var _weapon$maxChargeTime;
        var elapsed = Math.max(0, now - this._chargeStartTime);
        var maxCharge = (_weapon$maxChargeTime = weapon.maxChargeTime) !== null && _weapon$maxChargeTime !== void 0 ? _weapon$maxChargeTime : 450;
        rawPower = Math.min(1, elapsed / maxCharge);
        var minTapMs = 50;
        if (elapsed < minTapMs) rawPower = 0.08;
      }
      var attackKey = Config.ATTACK.SHOOT;
      var attackConfig = Config.ATTACK_TYPES && Config.ATTACK_TYPES.SHOOT || {};
      var specificCooldown = (_ref = (_weapon$cooldown = weapon.cooldown) !== null && _weapon$cooldown !== void 0 ? _weapon$cooldown : attackConfig.COOLDOWN) !== null && _ref !== void 0 ? _ref : this.player.attackCooldown;
      var last = this._lastAttackTimes[attackKey] || 0;
      if (now - last >= specificCooldown && now >= this._globalLockUntil) {
        this._lastAttackTimes[attackKey] = now;
        this._globalLockUntil = now + this._globalLockMs;
        var distance = this._arrowStartDistance - this._chargePower * this._arrowPullbackDistance;
        var arrowX = this.player.x + this.player.facing.x * distance;
        var arrowZ = this.player.z + this.player.facing.z * distance;
        this.shoot(rawPower, arrowX, arrowZ);
        this.player.lastAttackTime = now;
      }
      this._cleanupCharge();
    }
    _cleanupCharge() {
      this._isCharging = false;
      this._isQuickShot = false;
      this._chargeStartTime = 0;
      this._quickShotStartTime = 0;
      this._chargePower = 0;
      this._removeChargeVisual();
      this._removeArrowSprite();
    }

    // Attack stats for the current weapon state. Unarmed (no equipped item)
    // uses the dedicated, moddable Config.FISTS block instead of reusing a
    // weapon's SLASH profile (which would make fists as strong as a sword).
    _attackSettings(attackType) {
      var _Config$ATTACK_TYPES;
      // Only an actual weapon (weapon/ranged) unlocks attack profiles — a held
      // seed, tool, or structure is NOT a combat weapon, so swings stay unarmed
      // (FISTS). Otherwise equipping a seed would grant full sword damage/range.
      var item = this.player.inventory.getEquippedItem();
      var armed = item && (item.type === "weapon" || item.type === "ranged");
      if (!armed) return Config.FISTS || {};
      return ((_Config$ATTACK_TYPES = Config.ATTACK_TYPES) === null || _Config$ATTACK_TYPES === void 0 ? void 0 : _Config$ATTACK_TYPES[attackType]) || Config.ATTACK_TYPES.SLASH || {};
    }
    _createChargeVisual() {
      this._removeChargeVisual();
      this._chargeVisual = new PIXI.Graphics();
      this.player.container.addChild(this._chargeVisual);
      this._updateChargeVisual();
    }
    _updateChargeVisual() {
      if (!this._chargeVisual) return;
      this._chargeVisual.clear();
      var rBase = 18;
      var radius = rBase + this._chargePower * 40;
      var alpha = 0.25 + this._chargePower * 0.6;
      this._chargeVisual.circle(0, 0, radius);
      this._chargeVisual.fill({
        color: 0x00ffff,
        alpha: alpha * 0.25
      });
      this._chargeVisual.stroke({
        width: 2,
        color: 0x00ffff,
        alpha: alpha
      });
      this._chargeVisual.circle(0, 0, 4);
      this._chargeVisual.fill({
        color: 0x000000,
        alpha: 0.4
      });
    }
    _removeChargeVisual() {
      if (this._chargeVisual && this._chargeVisual.parent) {
        this._chargeVisual.parent.removeChild(this._chargeVisual);
      }
      this._chargeVisual = null;
    }
    _drawSwingVisual(attackType) {
      var _attackConfig$RANGE;
      this.swing.clear();
      var attackConfig = this._attackSettings(attackType);
      var R = (_attackConfig$RANGE = attackConfig.RANGE) !== null && _attackConfig$RANGE !== void 0 ? _attackConfig$RANGE : this.player.attackRange;
      if (attackType === Config.ATTACK.THRUST) {
        var _attackConfig$WIDTH;
        var width = (_attackConfig$WIDTH = attackConfig.WIDTH) !== null && _attackConfig$WIDTH !== void 0 ? _attackConfig$WIDTH : 0.3;
        var W = Config.TILE.WIDTH;
        var H = Config.TILE.HEIGHT;
        var tipX = (this.player.facing.x - this.player.facing.z) * W / 2 * R;
        var tipY = (this.player.facing.x + this.player.facing.z) * H / 2 * R;
        var perpX = -this.player.facing.z;
        this.player.facing.x;
        var base1X = (this.player.facing.x * 0.5 + perpX * width - this.player.facing.z * 0.5) * W / 2;
        var base1Y = (this.player.facing.x * 0.5 + perpX * width + this.player.facing.z * 0.5) * H / 2;
        var base2X = (this.player.facing.x * 0.5 - perpX * width - this.player.facing.z * 0.5) * W / 2;
        var base2Y = (this.player.facing.x * 0.5 - perpX * width + this.player.facing.z * 0.5) * H / 2;
        this.swing.moveTo(0, 0);
        this.swing.lineTo(base1X, base1Y);
        this.swing.lineTo(tipX, tipY);
        this.swing.lineTo(base2X, base2Y);
        this.swing.closePath();
        this.swing.fill({
          color: 0x00ffff,
          alpha: 0.15
        });
        this.swing.stroke({
          width: 2,
          color: 0x00ffff,
          alpha: 0.8
        });
      } else {
        var _attackConfig$ARC;
        var cosHalfArc = Math.cos(((_attackConfig$ARC = attackConfig.ARC) !== null && _attackConfig$ARC !== void 0 ? _attackConfig$ARC : this.player.attackArc) / 2);
        this.swing.moveTo(0, 0);
        var angle1 = Math.acos(cosHalfArc);
        var angle2 = -angle1;
        var _W = Config.TILE.WIDTH;
        var _H = Config.TILE.HEIGHT;
        var segments = 16;
        for (var i = 0; i <= segments; i++) {
          var t = i / segments;
          var angle = angle1 + t * (angle2 - angle1);
          var wx = this.player.facing.x * Math.cos(angle) - this.player.facing.z * Math.sin(angle);
          var wz = this.player.facing.x * Math.sin(angle) + this.player.facing.z * Math.cos(angle);
          var sx = (wx - wz) * _W / 2 * R;
          var sy = (wx + wz) * _H / 2 * R;
          this.swing.lineTo(sx, sy);
        }
        this.swing.closePath();
        this.swing.fill({
          color: 0xffffff,
          alpha: 0.15
        });
        this.swing.stroke({
          width: 2,
          color: 0xffffff,
          alpha: 0.8
        });
      }
      this.swing.alpha = 1;
      this.swing.visible = true;
    }
    attack() {
      var _attackConfig$COOLDOW, _attackConfig$SWING_T, _attackConfig$RANGE2, _attackConfig$WIDTH2, _attackConfig$ARC2, _ref2;
      var attackType = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : "SLASH";
      var weapon = this.player.inventory.getEquippedItem();
      var attackConfig = this._attackSettings(attackType);
      var now = Date.now();
      // Wielder's tool-role for gathering attempts; bare hands = "hand".
      var wieldedRole = weapon && weapon.role ? weapon.role : "hand";
      if (now < this._globalLockUntil) return;
      var specificCooldown = (_attackConfig$COOLDOW = attackConfig.COOLDOWN) !== null && _attackConfig$COOLDOW !== void 0 ? _attackConfig$COOLDOW : this.player.attackCooldown;
      var last = this._lastAttackTimes[attackType] || 0;
      if (now - last < specificCooldown) return;
      if (weapon && weapon.type === "ranged" && attackType !== Config.ATTACK.SHOOT) {
        return;
      }
      this._lastAttackTimes[attackType] = now;
      this._globalLockUntil = now + this._globalLockMs;
      this.player.lastAttackTime = now;
      this.player.game.world.alertNearbyEnemies(this.player.x, this.player.z, Config.ENEMY.SOUND_RANGES.ATTACK, 'attack');
      if (attackType === Config.ATTACK.SHOOT) {
        var powerToUse = this._chargePower || 1;
        this._chargePower = 0;
        this.shoot(powerToUse);
        return;
      }
      this._swingTimer = (_attackConfig$SWING_T = attackConfig.SWING_TIME) !== null && _attackConfig$SWING_T !== void 0 ? _attackConfig$SWING_T : this.player.attackSwingTime;
      this._drawSwingVisual(attackType);
      var R = (_attackConfig$RANGE2 = attackConfig.RANGE) !== null && _attackConfig$RANGE2 !== void 0 ? _attackConfig$RANGE2 : this.player.attackRange;
      var halfArc = attackType === Config.ATTACK.THRUST ? Math.atan2((_attackConfig$WIDTH2 = attackConfig.WIDTH) !== null && _attackConfig$WIDTH2 !== void 0 ? _attackConfig$WIDTH2 : 0.3, R) : ((_attackConfig$ARC2 = attackConfig.ARC) !== null && _attackConfig$ARC2 !== void 0 ? _attackConfig$ARC2 : this.player.attackArc) / 2;
      var cosHalf = Math.cos(halfArc);
      var searchChunks = (_ref2 = Config.PLAYER && Config.PLAYER.SEARCH_CHUNKS) !== null && _ref2 !== void 0 ? _ref2 : 2;
      var nearby = this.game.world.getNearbyEnemies(this.player.x, this.player.z, searchChunks);
      var toKill = [];
      var _iterator = _createForOfIteratorHelper(nearby),
        _step;
      try {
        for (_iterator.s(); !(_step = _iterator.n()).done;) {
          var enemy = _step.value;
          var _dx = enemy.x - this.player.x;
          var _dz = enemy.z - this.player.z;
          var _dist = Math.hypot(_dx, _dz);
          var _er = typeof enemy.radius === "number" ? enemy.radius : Config.ENEMY.HITBOX_RADIUS;
          if (_dist <= R + _er) {
            var _nx = _dist > 0 ? _dx / _dist : this.player.facing.x;
            var _nz = _dist > 0 ? _dz / _dist : this.player.facing.z;
            var _dot = _nx * this.player.facing.x + _nz * this.player.facing.z;
            var _angleExt = _dist > 0 ? Math.asin(Math.min(_er / _dist, 1)) : Math.PI / 2;
            if (_dot >= Math.cos(Math.acos(cosHalf) + _angleExt)) {
              var _attackConfig$DAMAGE, _attackConfig$KNOCKBA, _attackConfig$KNOCKBA2;
              var knockbackDir = {
                x: attackType === Config.ATTACK.THRUST ? this.player.facing.x : _nx,
                z: attackType === Config.ATTACK.THRUST ? this.player.facing.z : _nz
              };
              var died = enemy.takeDamage((_attackConfig$DAMAGE = attackConfig.DAMAGE) !== null && _attackConfig$DAMAGE !== void 0 ? _attackConfig$DAMAGE : this.player.attackDamage, (_attackConfig$KNOCKBA = attackConfig.KNOCKBACK) !== null && _attackConfig$KNOCKBA !== void 0 ? _attackConfig$KNOCKBA : 0, knockbackDir, attackType);
              var enemyDmg = 1 - Math.max(0, enemy.health) / (enemy.maxHealth || 1);
              var healthMult = 1 + 2 * enemyDmg;
              var shakeAmount = (attackType === Config.ATTACK.THRUST ? 1.0 : 2.0 * ((_attackConfig$KNOCKBA2 = attackConfig.KNOCKBACK) !== null && _attackConfig$KNOCKBA2 !== void 0 ? _attackConfig$KNOCKBA2 : 0.3)) * healthMult;
              this.game.renderer.triggerShake(shakeAmount, -knockbackDir.x, -knockbackDir.z);
              if (died) toKill.push(enemy);
            }
          }
        }
      } catch (err) {
        _iterator.e(err);
      } finally {
        _iterator.f();
      }
      for (var _i = 0, _toKill = toKill; _i < _toKill.length; _i++) {
        var e = _toKill[_i];
        this.game.world.destroyEnemy(e);
      }

      // World objects — tool-based gathering attempt with the same range/cone.
      // No yield on miss; the object decides success/failure by tool role and
      // reports it via felt feedback (particles/tint/shake), never numbers.
      var nearbyObjects = Array.from(this.game.world.getNearbyObjects(this.player.x, this.player.z, searchChunks));
      for (var _i2 = 0, _nearbyObjects = nearbyObjects; _i2 < _nearbyObjects.length; _i2++) {
        var obj = _nearbyObjects[_i2];
        if (obj._destroyed) continue;
        var dx = obj.x - this.player.x;
        var dz = obj.z - this.player.z;
        var dist = Math.hypot(dx, dz);
        var er = Config.OBJECTS.HITBOX_RADIUS;
        if (dist <= R + er) {
          var nx = dist > 0 ? dx / dist : this.player.facing.x;
          var nz = dist > 0 ? dz / dist : this.player.facing.z;
          var dot = nx * this.player.facing.x + nz * this.player.facing.z;
          var angleExt = dist > 0 ? Math.asin(Math.min(er / dist, 1)) : Math.PI / 2;
          if (dot >= Math.cos(Math.acos(cosHalf) + angleExt)) {
            var result = obj.takeImpact({
              role: wieldedRole
            });
            // V7: a `felt:false` result (e.g. a fist through grass) means
            // the hit did literally nothing — skip even the miss-thud.
            if (result.felt !== false) {
              this.game.renderer.triggerShake(result.success ? 0.4 : 0.15, -nx, -nz);
            }
          }
        }
      }
    }
    shoot() {
      var _weapon$knockback;
      var chargePower = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 1;
      var startX = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : null;
      var startZ = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : null;
      var weapon = this.player.inventory.getEquippedItem();
      if (!weapon || weapon.type !== "ranged") return;
      var arrowX = startX !== null ? startX : this.player.x + this.player.facing.x * 0.6;
      var arrowZ = startZ !== null ? startZ : this.player.z + this.player.facing.z * 0.6;
      if (weapon.special === "teleport") {
        var _speed = weapon.projectileSpeed || 0.3;
        var _range = weapon.range || 10;
        var kunai = new ShadowKunai(this.game, arrowX, arrowZ, {
          x: this.player.facing.x,
          z: this.player.facing.z
        }, _speed, _range);
        this.game.projectiles.push(kunai);
        return;
      }
      var curveExp = 1.8;
      var scaled = Math.pow(Math.max(0, Math.min(1, chargePower)), curveExp);
      var minDamage = weapon.damage || 2;
      var maxDamage = weapon.maxDamage || minDamage * 2;
      var damage = Math.round(minDamage + (maxDamage - minDamage) * scaled);
      var minSpeed = weapon.projectileSpeed || 0.2;
      var maxSpeed = weapon.maxProjectileSpeed || Config.ATTACK_TYPES.SHOOT.MAX_PROJECTILE_SPEED || minSpeed * 1.5;
      var speed = minSpeed + (maxSpeed - minSpeed) * scaled;
      var minRange = weapon.range || 10;
      var maxRange = weapon.maxRange || minRange * 1.5;
      var range = minRange + (maxRange - minRange) * scaled;
      var baseKnock = (_weapon$knockback = weapon.knockback) !== null && _weapon$knockback !== void 0 ? _weapon$knockback : 0.2;
      var knockback = baseKnock * (0.5 + 1.5 * scaled);
      var arrow = new Arrow(this.game, arrowX, arrowZ, {
        x: this.player.facing.x,
        z: this.player.facing.z
      }, speed, damage, range, knockback);
      this.game.projectiles.push(arrow);

      // Bow release shake — forward snap as string releases, scaled by charge
      var releaseShake = 0.05 + scaled * 0.6;
      this.game.renderer.triggerShake(releaseShake, this.player.facing.x, this.player.facing.z);
      this._createShootEffect(scaled);
    }
    _createShootEffect(chargeScaled) {
      if (this._destroyed) return;
      var effect = new PIXI.Graphics();
      effect.circle(0, 0, 8 + chargeScaled * 28);
      effect.fill({
        color: 0xffff00,
        alpha: 0.25
      });
      effect.stroke({
        width: 2,
        color: 0xffff00,
        alpha: 0.85
      });
      this.player.container.addChild(effect);
      this._effects.push({
        graphic: effect,
        startTime: Date.now(),
        duration: 220
      });
    }
    destroy() {
      this._destroyed = true;
      this._cleanupCharge();
      var _iterator2 = _createForOfIteratorHelper(this._effects),
        _step2;
      try {
        for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
          var _fx$graphic;
          var fx = _step2.value;
          if (fx.graphic && fx.graphic.parent) fx.graphic.parent.removeChild(fx.graphic);
          (_fx$graphic = fx.graphic) === null || _fx$graphic === void 0 || _fx$graphic.destroy();
        }
      } catch (err) {
        _iterator2.e(err);
      } finally {
        _iterator2.f();
      }
      this._effects = [];
    }
    update(delta) {
      if (this._swingTimer > 0) {
        var dt = this.game.app.ticker.deltaMS || delta * (1000 / 60);
        this._swingTimer -= dt;
        var swingTime = this.player.attackSwingTime;
        this.swing.alpha = Math.max(0, this._swingTimer / swingTime);
        if (this._swingTimer <= 0) {
          this.swing.visible = false;
          this.swing.clear();
        }
      }
      if (this._isCharging) {
        var weapon = this.player.inventory.getEquippedItem();
        if (!weapon || weapon.type !== "ranged") {
          this._cleanupCharge();
        } else if (this._isQuickShot) {
          var elapsed = Date.now() - this._quickShotStartTime;
          var progress = Math.min(1, elapsed / this._quickShotDuration);
          this._chargePower = 0.5 * progress;
          this._updateChargeVisual();
          this._updateArrowPosition();
          if (progress >= 1) {
            this.releaseCharge(0.5);
          }
        } else {
          var now = Date.now();
          var maxCharge = weapon.maxChargeTime || 450;
          var _elapsed = Math.max(0, now - this._chargeStartTime);
          this._chargePower = Math.min(1, _elapsed / maxCharge);
          this._updateChargeVisual();
          this._updateArrowPosition();

          // Bow draw tremble — micro-vibration that builds with charge
          var tremble = 0.01 + this._chargePower * 0.02;
          this.game.renderer.triggerShake(tremble, (Math.random() - 0.5) * 2, (Math.random() - 0.5) * 2);
        }
      }
      for (var i = this._effects.length - 1; i >= 0; i--) {
        var fx = this._effects[i];
        if (!fx.graphic || fx.graphic._destroyed) {
          this._effects.splice(i, 1);
          continue;
        }
        var _elapsed2 = Date.now() - fx.startTime;
        var _progress = Math.min(1, _elapsed2 / fx.duration);
        fx.graphic.alpha = 1 - _progress;
        fx.graphic.scale.set(1 + _progress * 1.8);
        if (_progress >= 1) {
          if (fx.graphic.parent) fx.graphic.parent.removeChild(fx.graphic);
          fx.graphic.destroy();
          this._effects.splice(i, 1);
        }
      }
    }
  }

  class Inventory {
    constructor(player) {
      this.player = player;
      this.items = [];
      this.equippedItem = null;
      this.maxSlots = 10;

      // Resource tracking (for stackable items like slime, wood, etc.)
      this.resources = new Map();

      // Hidden per-instance plant traits ("lots"). A mature sungrain head
      // remembers the plant it came from (genetics + head freshness) so that
      // extraction depends on that plant alone — never a flat recipe. Each
      // lot entry is one item instance; stack quantities just share a trait.
      this.cropLots = [];

      // M4: the carried gathering_basket — a units-mode container. It holds
      // up to BASKET_CAPACITY small things total, one per fixed slot (no
      // bundling, no grouping); it never cares about your pack's slot budget.
      this.basket = new StorageBag(Config.INVENTORY.BASKET_CAPACITY, "units", true);

      // Event callbacks
      this.equipmentChangeCallbacks = [];
      this.inventoryUpdateCallbacks = [];
      this.itemDefinitions = ITEM_DEFINITIONS;

      // Initialize with basic items
      this.addItem("basic_sword");
      this.addItem("wooden_bow");
      this.addItem("shadow_kunai");
      // M4: you start with a gathering basket to hand — see what's in it by
      // clicking the basket in the bar, or stuff it while on the move.
      this.addItem("gathering_basket");
      // M4 test aid: a workbench in hand, so the bench-tier recipes can be
      // placed and tried without grinding the station first.
      this.addItem("simple_workbench");
      // M4 test aid: the crude tool chain, so gathering/cutting can be tried
      // without grinding the wedges first.
      this.addItem("crude_mallet");
      this.addItem("flint_cutter");
    }

    // Event listeners
    onEquipmentChange(callback) {
      this.equipmentChangeCallbacks.push(callback);
    }
    onInventoryUpdate(callback) {
      this.inventoryUpdateCallbacks.push(callback);
    }

    // Trigger events
    _notifyEquipmentChange() {
      this.equipmentChangeCallbacks.forEach(callback => callback());
    }
    _notifyInventoryUpdate() {
      this.inventoryUpdateCallbacks.forEach(callback => callback());
    }

    // Main item management methods
    getMaxSlots() {
      return Config.INVENTORY.CARRY_SPACES;
    }
    getUsedSlots() {
      var used = 0;
      var _iterator = _createForOfIteratorHelper(this.items),
        _step;
      try {
        for (_iterator.s(); !(_step = _iterator.n()).done;) {
          var item = _step.value;
          used += itemSlots(item.id, 1);
        }
      } catch (err) {
        _iterator.e(err);
      } finally {
        _iterator.f();
      }
      var _iterator2 = _createForOfIteratorHelper(this.resources),
        _step2;
      try {
        for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
          var _step2$value = _slicedToArray(_step2.value, 2),
            id = _step2$value[0],
            qty = _step2$value[1];
          used += itemSlots(id, qty);
        }
      } catch (err) {
        _iterator2.e(err);
      } finally {
        _iterator2.f();
      }
      return used;
    }

    // Would `quantity` of this item fit right now (after stacking with what we
    // already hold, so a partial bundle costs nothing extra)?
    canFit(itemId) {
      var quantity = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 1;
      var def = this.itemDefinitions[itemId];
      if (!def) return false;
      if (def.stackable) {
        var current = this.resources.get(itemId) || 0;
        var delta = itemSlots(itemId, current + quantity) - itemSlots(itemId, current);
        return this.getUsedSlots() + delta <= this.getMaxSlots();
      }
      if (this.items.some(it => it.id === itemId)) return false;
      return this.getUsedSlots() + 1 <= this.getMaxSlots();
    }
    addItem(itemId) {
      var quantity = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 1;
      var lot = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : null;
      var itemDef = this.itemDefinitions[itemId];
      if (!itemDef) {
        console.warn("Item ".concat(itemId, " not found in definitions"));
        return false;
      }

      // M4: capacity — a pickup that doesn't fit is refused (and the
      // collectible stays on the ground rather than vanishing).
      if (!this.canFit(itemId, quantity)) {
        console.log("[Carry] no room for ".concat(quantity, " ").concat(itemId, " (").concat(this.getUsedSlots(), "/").concat(this.getMaxSlots(), " slots)"));
        return false;
      }

      // Handle stackable items (resources, consumables)
      if (itemDef.stackable) {
        var currentQuantity = this.resources.get(itemId) || 0;
        this.resources.set(itemId, currentQuantity + quantity);
        // A carried lot remembers the plant an item came from; every unit
        // added in one go shares that plant's traits.
        if (lot) {
          for (var i = 0; i < quantity; i++) {
            this.cropLots.push(_objectSpread2({
              itemId
            }, lot));
          }
        }
        this._notifyInventoryUpdate();
        return true;
      }

      // Handle non-stackable items (weapons, armor, unique items)
      if (this.items.length >= this.maxSlots) return false;

      // Check if item already exists in inventory (for non-stackable)
      var existingIndex = this.items.findIndex(item => item.id === itemId);
      if (existingIndex !== -1) {
        // Non-stackable items can't have duplicates (unless specified)
        return false;
      }
      this.items.push(_objectSpread2({}, itemDef));
      this._notifyInventoryUpdate();
      return true;
    }

    // First carried plant lot for an item id, or null when none is recorded
    // (a head that lost its provenance extracts as a flat range — no boon, no
    // loss of the plant it really came from, because it isn't a plant anymore).
    peekCropLot(itemId) {
      var index = this.cropLots.findIndex(l => l.itemId === itemId);
      return index === -1 ? null : this.cropLots[index];
    }

    // M4: StorageBag-shaped aliases so the shared container UI can move items
    // between the player inventory and a crate without caring which is which.
    add(itemId) {
      var quantity = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 1;
      var lot = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : null;
      return this.addItem(itemId, quantity, lot);
    }
    remove(itemId) {
      var quantity = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 1;
      return this.removeItem(itemId, quantity);
    }
    removeItem(itemId) {
      var quantity = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 1;
      var itemDef = this.itemDefinitions[itemId];
      if (!itemDef) return false;

      // Handle stackable items
      if (itemDef.stackable) {
        var currentQuantity = this.resources.get(itemId) || 0;
        if (currentQuantity < quantity) return false;
        var newQuantity = currentQuantity - quantity;
        if (newQuantity <= 0) {
          this.resources.delete(itemId);
        } else {
          this.resources.set(itemId, newQuantity);
        }

        // Dropped or spent items take their lot with them (FIFO — the
        // oldest head is used up first).
        var removed = 0;
        this.cropLots = this.cropLots.filter(l => {
          if (l.itemId !== itemId || removed >= quantity) return true;
          removed++;
          return false;
        });

        // If unequipping a stackable item that was equipped somehow
        if (this.equippedItem && this.equippedItem.id === itemId) {
          this.unequipItem();
        }
        this._notifyInventoryUpdate();
        return true;
      }

      // Handle non-stackable items
      var index = this.items.findIndex(item => item.id === itemId);
      if (index === -1) return false;

      // If unequipping, unequip first
      if (this.equippedItem && this.equippedItem.id === itemId) {
        this.unequipItem();
      }
      this.items.splice(index, 1);
      this._notifyInventoryUpdate();
      return true;
    }
    getItemQuantity(itemId) {
      var itemDef = this.itemDefinitions[itemId];
      if (!itemDef) return 0;
      if (itemDef.stackable) {
        return this.resources.get(itemId) || 0;
      } else {
        // For non-stackable, return 1 if in inventory, 0 otherwise
        return this.items.some(item => item.id === itemId) ? 1 : 0;
      }
    }
    hasItem(itemId) {
      var quantity = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 1;
      return this.getItemQuantity(itemId) >= quantity;
    }
    equipItem(itemId) {
      var item = this.getItem(itemId);
      if (!item || !this.canEquip(item)) return false;

      // If already equipped, unequip instead
      if (this.equippedItem && this.equippedItem.id === itemId) {
        this.unequipItem();
        return false;
      }
      this.equippedItem = item;
      this.player.updateWeaponStats();
      this._notifyEquipmentChange();
      return true;
    }
    canEquip(item) {
      // M2: tools (role-bearing) and carried structures are equippable — a
      // tool's `role` drives gather behaviour on swing; a structure is carried
      // as a hand-held item so P can place it.
      // M3: seeds are equippable — while one is in hand the cursor reticle
      // marks reachable ground as plantable (sow), and clicking plants one.
      return ['weapon', 'ranged', 'armor', 'accessory', 'tool', 'structure', 'seed'].includes(item.type);
    }
    getItem(itemId) {
      // Check in items array first (non-stackable)
      var item = this.items.find(item => item.id === itemId);

      // If not found, check if it's a stackable resource we have
      if (!item && this.resources.has(itemId)) {
        var itemDef = this.itemDefinitions[itemId];
        if (itemDef) {
          item = _objectSpread2(_objectSpread2({}, itemDef), {}, {
            quantity: this.resources.get(itemId)
          });
        }
      }
      return item;
    }
    unequipItem() {
      this.equippedItem = null;
      this.player.updateWeaponStats();
      this._notifyEquipmentChange();
    }

    // Get all inventory items, expanded to CARRY SLOTS: one entry per occupied
    // slot. A stack spills across as many slots as it fills (wood ×12 → 5, 5, 2
    // with the base bundle), so the hotbar literally fills up as you carry more
    // and a full hotbar is a full pack.
    getInventory() {
      var allItems = [...this.items];
      var _iterator4 = _createForOfIteratorHelper(this.resources),
        _step4;
      try {
        for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
          var _step4$value = _slicedToArray(_step4.value, 2),
            _itemId = _step4$value[0],
            _quantity = _step4$value[1];
          var _itemDef = this.itemDefinitions[_itemId];
          if (!_itemDef) continue;
          var size = slotSize(_itemId, 1);
          var remaining = _quantity;
          while (remaining > 0) {
            var units = Math.min(size, remaining);
            allItems.push(_objectSpread2(_objectSpread2({}, _itemDef), {}, {
              quantity: units,
              isStackable: true,
              stackSize: size
            }));
            remaining -= units;
          }
        }
      } catch (err) {
        _iterator4.e(err);
      } finally {
        _iterator4.f();
      }
      return allItems;
    }

    // Get only equipped items (for equipment slots)
    getEquippedItem() {
      return this.equippedItem;
    }

    // Get equipped items by type (for multiple equipment slots)
    getEquippedItems() {
      var equipped = {};
      if (this.equippedItem) {
        equipped[this.equippedItem.type] = this.equippedItem;
      }
      return equipped;
    }

    // Get resources only (for crafting/UI)
    getResources() {
      return new Map(this.resources);
    }

    // Use consumable item
    useItem(itemId) {
      var item = this.getItem(itemId);
      if (!item || item.type !== 'consumable') return false;

      // Apply effect based on item
      switch (item.effect) {
        case 'heal':
          if (this.player.health) {
            this.player.health = Math.min(this.player.maxHealth || 100, this.player.health + (item.value || 0));
          }
          break;
        // Add more effects as needed
      }

      // Remove one from stack
      return this.removeItem(itemId, 1);
    }

    // Crafting helper
    canCraft(recipe) {
      for (var _i = 0, _Object$entries = Object.entries(recipe.ingredients); _i < _Object$entries.length; _i++) {
        var _Object$entries$_i = _slicedToArray(_Object$entries[_i], 2),
          itemId = _Object$entries$_i[0],
          requiredQty = _Object$entries$_i[1];
        if (!this.hasItem(itemId, requiredQty)) {
          return false;
        }
      }
      return true;
    }
    craft(recipe) {
      if (!this.canCraft(recipe)) return false;

      // Seed extraction is plant-dependent, never flat: read the head's
      // hidden traits BEFORE ingredient removal discards its lot. The recipe
      // carries `lot` for exactly that — the result belongs to the plant.
      var lot = recipe.lot ? this.peekCropLot(recipe.lot) : null;

      // Remove ingredients
      for (var _i2 = 0, _Object$entries2 = Object.entries(recipe.ingredients); _i2 < _Object$entries2.length; _i2++) {
        var _Object$entries2$_i = _slicedToArray(_Object$entries2[_i2], 2),
          itemId = _Object$entries2$_i[0],
          requiredQty = _Object$entries2$_i[1];
        this.removeItem(itemId, requiredQty);
      }

      // Result quantity may be fixed, a [min, max] range, or (for seed
      // extraction) decided entirely by the plant that made the head.
      var amount;
      if (lot) {
        amount = extractSeeds(lot.genetics, lot.freshness);
        if (amount <= 0) {
          console.log("[Extract] the seed head came up empty \u2014 no seed came out of it");
          return true; // the process spent the head; extraction failed
        }
      } else {
        var spec = recipe.result.quantity || 1;
        amount = Array.isArray(spec) ? spec[0] + Math.floor(Math.random() * (spec[1] - spec[0] + 1)) : spec;
      }
      // M4: a result that doesn't fit in carry is dropped at your feet
      // rather than lost (the ingredients were already spent).
      if (!this.addItem(recipe.result.id, amount)) {
        if (this.player && this.player.game && this.player.game.world) {
          this.player.game.world.spawnCollectible(this.player.x, this.player.z, recipe.result.id, amount);
          console.log("[Craft] no carry room \u2014 ".concat(amount, " ").concat(recipe.result.id, " set on the ground"));
        }
      }
      return true;
    }
    craftById(recipeId) {
      var recipe = RECIPES[recipeId];
      if (!recipe) return false;
      return this.craft(recipe);
    }
    getAvailableRecipes() {
      return Object.values(RECIPES).filter(r => this.canCraft(r));
    }
    craftFirstAvailable() {
      var available = this.getAvailableRecipes();
      if (available.length === 0) return null;
      var crafted = this.craft(available[0]);
      return crafted ? available[0].id : null;
    }

    // Clear inventory (debug/utility)
    clear() {
      this.items = [];
      this.resources.clear();
      this.equippedItem = null;
      this._notifyInventoryUpdate();
      this._notifyEquipmentChange();
    }

    // Save/load inventory state
    getState() {
      return {
        items: this.items.map(item => item.id),
        resources: Array.from(this.resources.entries()),
        equippedItemId: this.equippedItem ? this.equippedItem.id : null
      };
    }
    loadState(state) {
      this.clear();

      // Load non-stackable items
      state.items.forEach(itemId => this.addItem(itemId));

      // Load stackable resources
      state.resources.forEach(_ref => {
        var _this$itemDefinitions;
        var _ref2 = _slicedToArray(_ref, 2),
          itemId = _ref2[0],
          quantity = _ref2[1];
        if ((_this$itemDefinitions = this.itemDefinitions[itemId]) !== null && _this$itemDefinitions !== void 0 && _this$itemDefinitions.stackable) {
          this.resources.set(itemId, quantity);
        }
      });

      // Load equipped item
      if (state.equippedItemId) {
        this.equipItem(state.equippedItemId);
      }
    }
  }

  // Tier 0: was allocated every frame inside update() while the damage flash is
  // inactive. Read-only once assigned (damageFilter.matrix), same pattern as
  // enemy.js's SLIME_IDENTITY_MAT.
  var IDENTITY_MAT = new Float32Array([1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0]);
  class Player {
    constructor(game) {
      this.game = game;
      this.x = 0;
      this.z = 0;
      this.lastAttackTime = 0;
      // Reused collision/interaction window (see world.getNearbyObjects) —
      // consumed immediately at every use, never reallocated per frame.
      this._nearbyScratch = [];
      this.inventory = new Inventory(this);
      this.attackRange = 1.6;
      this.attackDamage = 1;
      this.attackCooldown = 200;
      this.attackArc = Math.PI / 2;
      this.attackSwingTime = 120;
      this.inventory.equipItem('basic_sword');
      this.mouseScreen = {
        x: 1,
        y: 0
      };
      // Canvas-local pointer position, updated on pointermove. The renderer
      // converts it to the hovered world tile each frame (cursor reticle).
      this.mouseClient = {
        x: this.game.app.screen.width / 2,
        y: this.game.app.screen.height / 2
      };
      this.facing = {
        x: 1,
        z: 0
      };
      this._recomputeFacing();

      // Single/double-click intent guard for targeted clicks (see _handleObjectClick).
      this._clickCandidate = null;
      this.container = new PIXI.Container();
      this.sprite = new PIXI.Sprite(loadTexture(Config.ASSETS.PLAYER));
      this.sprite.anchor.set(0.5, 0.5);
      this.sprite.width = Config.PLAYER.WIDTH;
      this.sprite.height = Config.PLAYER.HEIGHT;
      this.container.addChild(this.sprite);
      this.hitboxVisual = new PIXI.Graphics();
      this.hitboxVisual.ellipse(0, 0, Config.PLAYER.HITBOX_WIDTH / 2, Config.PLAYER.HITBOX_HEIGHT / 2).stroke({
        width: 1,
        color: 0x00FF00
      });
      this.hitboxVisual.visible = Config.DEBUG.SHOW_PLAYER_HITBOX;
      this.container.addChild(this.hitboxVisual);
      this.maxHealth = Config.PLAYER.MAX_HEALTH;
      this.health = this.maxHealth;
      this.damageFilter = new PIXI.ColorMatrixFilter();
      this._damageFlashEnd = 0;
      this.soul = 0;
      this.soulTier = 0;
      this.voidVolume = 0;
      this.voidPurity = 0;
      this._ambientMoteAccum = 0;
      this._repairing = false;
      this.movement = {
        up: false,
        down: false,
        left: false,
        right: false
      };
      this.keys = {};
      this._isDashing = false;
      this._dashStartTime = 0;
      this._dashDirection = {
        x: 0,
        z: 0
      };
      this._dashCooldownUntil = 0;
      this._afterimages = [];
      this._lastAfterimageTime = 0;
      this._trailTimer = 0;
      this._idleBobPhase = 0;
      this._soulLeakTimer = 0;
      this._soulLeakAccum = 0;
      this._ambientMoteTimer = 0;
      this._implosionTimer = 0;
      this._healRampTimer = 0;
      this._leakSuppression = 0;
      this._dying = false;
      this._deathTimer = 0;
      this._deathBurstTimer = 0;
      this._didFinalBurst = false;
      this._deathSlideY = 0;
      this.combat = new Combat(this, game);
      this.setupControls();
    }
    collectSoul(amount) {
      this.soul += Math.floor(amount);
      while (this.soul >= Config.SOUL.MAX_SOUL && this.soulTier < Config.SOUL.MAX_TIERS - 1) {
        this.soul -= Config.SOUL.MAX_SOUL;
        this.soulTier++;
      }
      this.soul = Math.min(this.soul, Config.SOUL.MAX_SOUL);
    }
    spendSoul(amount) {
      var remaining = Math.ceil(amount);
      while (remaining > 0) {
        if (this.soul >= remaining) {
          this.soul -= remaining;
          remaining = 0;
        } else if (this.soulTier > 0) {
          remaining -= this.soul;
          this.soulTier--;
          this.soul = Config.SOUL.MAX_SOUL;
        } else {
          this.soul = Math.max(0, this.soul - remaining);
          remaining = 0;
        }
      }
    }
    updateWeaponStats() {
      var weapon = this.inventory.getEquippedItem();
      // Real weapons (weapon/ranged) drive combat stats; a held non-weapon
      // (seed, tool, structure) is NOT a weapon — stay unarmed (FISTS), never
      // fall back to sword defaults.
      var armed = weapon && (weapon.type === 'weapon' || weapon.type === 'ranged');
      if (armed) {
        this.attackDamage = weapon.damage || Config.PLAYER.ATTACK_DAMAGE;
        this.attackRange = weapon.range || Config.PLAYER.ATTACK_RANGE;
        this.attackCooldown = weapon.cooldown || Config.PLAYER.ATTACK_COOLDOWN;
        this.attackArc = weapon.arc || Math.PI / 2;
        this.attackSwingTime = weapon.swingTime || 120;
      } else {
        this.attackDamage = Config.FISTS.DAMAGE;
        this.attackRange = Config.FISTS.RANGE;
        this.attackCooldown = Config.FISTS.COOLDOWN;
        this.attackArc = Config.FISTS.ARC;
        this.attackSwingTime = Config.FISTS.SWING_TIME;
      }
    }
    quickAttack() {
      this.combat.quickAttack();
    }
    thrustAttack() {
      this.combat.thrustAttack();
    }
    heavyAttack() {
      this.combat.heavyAttack();
    }
    shoot() {
      var weapon = this.inventory.getEquippedItem();
      if (!weapon) return;
      if (weapon.type === 'ranged') {
        this.combat.releaseCharge(1);
      } else {
        this.combat.attack(Config.ATTACK.SHOOT);
      }
    }
    startDash() {
      var now = Date.now();
      if (now < this._dashCooldownUntil) return;
      if (this._isDashing) return;
      this._isDashing = true;
      this._dashStartTime = now;
      this._dashDirection.x = this.facing.x;
      this._dashDirection.z = this.facing.z;
      this.game.world.alertNearbyEnemies(this.x, this.z, Config.ENEMY.SOUND_RANGES.DASH, 'attack');
    }
    collectItem(itemId) {
      var quantity = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 1;
      var lot = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : null;
      console.log("=== COLLECT ITEM DEBUG ===");
      console.log("Collecting: ".concat(quantity, " ").concat(itemId));
      var success = this.inventory.addItem(itemId, quantity, lot);
      if (success) {
        if (this.game && this.game.inventoryUI) {
          this.game.inventoryUI.updateUI();
        }
      } else {
        console.log("FAILED to collect ".concat(quantity, " ").concat(itemId));
      }
      return success;
    }
    setupControls() {
      window.addEventListener('keydown', e => this.handleKeyDown(e));
      window.addEventListener('keyup', e => this.handleKeyUp(e));
      window.addEventListener('keydown', e => {
        if (e.key >= '1' && e.key <= '9') {
          var slot = parseInt(e.key) - 1;
          this.equipFromSlot(slot);
        } else if (e.key === '0') {
          this.equipFromSlot(9);
        }
      });
      window.addEventListener('keydown', e => {
        if (e.key === 'Shift') {
          e.preventDefault();
          this.startDash();
        }
      });
      window.addEventListener('keydown', e => {
        if (e.key === 'r' || e.key === 'R') {
          e.preventDefault();
          var total = this.soulTier * Config.SOUL.MAX_SOUL + this.soul;
          if (total >= Config.PLAYER.REPAIR.MIN_SOUL && this.health < this.maxHealth) {
            this._repairing = true;
          }
        }
      });
      window.addEventListener('keyup', e => {
        if (e.key === 'r' || e.key === 'R') {
          this._repairing = false;
        }
      });
      window.addEventListener('keydown', e => {
        if (e.key === 'F1') {
          e.preventDefault();
          this.collectSoul(Config.SOUL.MAX_SOUL);
        }
        if (e.key === 'F2') {
          e.preventDefault();
          this.takeDamage(10);
        }
        if (e.key === 'x' || e.key === 'X') {
          e.preventDefault();
          this.interact();
        }
        if (e.key === 'g') {
          e.preventDefault();
          this.voidVolume = Math.min(1, this.voidVolume + 0.15);
        }
        if (e.key === 'h') {
          e.preventDefault();
          this.voidVolume = Math.max(0, this.voidVolume - 0.15);
        }
        if (e.key === 'j') {
          e.preventDefault();
          if (this.voidVolume > 0.015) {
            this.voidPurity = Math.min(1, this.voidPurity + 0.1);
          }
        }
        if (e.key === 'k') {
          e.preventDefault();
          var sm = this.game.soulMeter;
          if (sm) sm._debugTxt.visible = !sm._debugTxt.visible;
        }
        if (e.key === 'v' || e.key === 'V') {
          e.preventDefault();
          // V toggles the hand-craft UI (hand-tier recipes only).
          if (isPanelOpen()) {
            closePanel();
          } else {
            openCraftUI(this.game);
          }
        }
        if (e.key === 'p' || e.key === 'P') {
          e.preventDefault();
          this.placeStructure();
        }
      });
      var view = this.game.app.canvas;
      view.addEventListener('pointermove', e => this._onPointerMove(e));
      view.addEventListener('contextmenu', e => e.preventDefault());
      view.addEventListener('pointerdown', e => {
        // Clicks on the hotbar belong to the slots (equip / right-click
        // drop) — never let them also swing or interact with the world.
        if (this.game.inventoryUI && this.game.inventoryUI.containsPoint(e.clientX, e.clientY)) return;
        var weapon = this.inventory.getEquippedItem();
        if (e.button === 0) {
          // Targeted click on an object: single = inspect (reveal the world
          // label), double = act. This keeps a misclick from killing a young
          // plant — the loss is a lesson, but only for an intentional hand.
          var hovered = this.game.renderer && this.game.renderer.hoveredObject;
          if (hovered && !hovered._destroyed) {
            this._handleObjectClick(hovered);
            return;
          }
          // M3: with a seed equipped, a left-click on the sow-marked tile
          // plants one (the reticle already gated reach/grass/empty).
          if (this.game.renderer && this.game.renderer.hoverState === "sow") {
            this.sowSeed();
            return;
          }
          // M2: with a placeable structure carried (reticle marks "place"),
          // a left-click on the hovered tile sets it down (P still works).
          if (this.game.renderer && this.game.renderer.hoverState === "place") {
            var t = this.game.renderer.hoverTile;
            if (t) this.placeStructure(t.x, t.z);
            return;
          }
          if (weapon && weapon.type === 'ranged') {
            this.combat.startCharge();
          } else {
            this.combat.attack(Config.ATTACK.SLASH);
          }
        } else if (e.button === 2) {
          if (weapon && weapon.type === 'ranged') {
            this.combat.startCharge(true);
          } else {
            this.heavyAttack();
          }
        }
      });
      var releaseIfRanged = e => {
        if (e.button === 0) {
          var weapon = this.inventory.getEquippedItem();
          if (weapon && weapon.type === 'ranged') {
            this.combat.releaseCharge();
          }
        } else if (e.button === 2) {
          // Right-click release — fires any queued quick shot
          var _weapon = this.inventory.getEquippedItem();
          if (_weapon && _weapon.type === 'ranged') {
            this.combat.releaseCharge();
          }
        }
      };
      view.addEventListener('pointerup', releaseIfRanged);
      window.addEventListener('pointerup', releaseIfRanged);
      window.addEventListener('blur', () => {
        this.combat.releaseCharge(0);
        this.keys = {};
        this.movement.up = this.movement.down = this.movement.left = this.movement.right = false;
      });
    }
    equipFromSlot(slot) {
      var items = this.inventory.getInventory();
      if (slot < items.length) {
        this.inventory.equipItem(items[slot].id);
      }
    }

    // X (or left-click on the hovered reticle) — interact with the world object
    // under the cursor if it's in range; otherwise nearest object in range.
    interact() {
      if (this._dying || this.isDead) return;
      var hovered = this.game.renderer && this.game.renderer.hoveredObject;
      if (hovered && !hovered._destroyed) {
        hovered.interact(this);
        return;
      }
      var nearest = null;
      var best = Infinity;
      // Feet-anchored reach, matching the hover reticle (see isometric.js
      // updateHoverReticle): the feet sit (PLAYER.HEIGHT/2)/TILE.HEIGHT tiles
      // down both axes from the logical center, and an object is in reach
      // within one step of the ROUNDED foot tile (always a full 3x3).
      var FOOT_OFFSET = Config.PLAYER.HEIGHT / 2 / Config.TILE.HEIGHT;
      var footTileX = Math.round(this.x + FOOT_OFFSET);
      var footTileZ = Math.round(this.z + FOOT_OFFSET);
      var _iterator = _createForOfIteratorHelper(this.game.world.getNearbyObjects(this.x, this.z, 2, this._nearbyScratch)),
        _step;
      try {
        for (_iterator.s(); !(_step = _iterator.n()).done;) {
          var obj = _step.value;
          if (obj._destroyed) continue;
          if (Math.abs(obj.x - footTileX) > 1 || Math.abs(obj.z - footTileZ) > 1) continue;
          var d = Math.hypot(obj.x - this.x, obj.z - this.z);
          if (d < best) {
            best = d;
            nearest = obj;
          }
        }
      } catch (err) {
        _iterator.e(err);
      } finally {
        _iterator.f();
      }
      if (nearest) {
        nearest.interact(this);
      } else {
        console.log("[Interactive] nothing in range");
      }
    }

    // Intent guard for a targeted click (V7). One click on an object only
    // reveals its world label — the diegetic "looking closely". A second click
    // on the SAME object within DOUBLE_CLICK_MS actually acts (harvest / uproot
    // / gather / bench). Since a premature plant now dies for real when taken,
    // a misclick must never be enough to kill it — intent is two clicks.
    _handleObjectClick(obj) {
      if (this._dying || this.isDead) return;
      var now = Date.now();
      if (this._clickCandidate && this._clickCandidate.obj === obj && now - this._clickCandidate.at <= Config.INTERACTION.DOUBLE_CLICK_MS) {
        this._clickCandidate = null;
        obj.interact(this);
        return;
      }
      // First click (or a stale/different candidate) — inspect only.
      this._clickCandidate = {
        obj,
        at: now
      };
      if (this.game.renderer && typeof this.game.renderer.revealHoverLabel === "function") {
        this.game.renderer.revealHoverLabel();
      }
      // Forget the candidate once the double-click window lapses, so a later
      // unrelated click is never mistaken for the confirming click.
      clearTimeout(this._clickTimeout);
      this._clickTimeout = setTimeout(() => {
        if (this._clickCandidate && this._clickCandidate.obj === obj) this._clickCandidate = null;
      }, Config.INTERACTION.DOUBLE_CLICK_MS);
    }

    // P — place a carried structure (crafted item with placeable species) one
    // tile ahead, snapped to the integer grid. Click-to-place passes an explicit
    // (tx, tz) from the reticle. Occupied tiles are refused.
    placeStructure(tx, tz) {
      if (this._dying || this.isDead) return;
      var inventory = this.inventory;
      var item = inventory.getEquippedItem();
      if (!item || item.type !== 'structure' || !item.placeable) {
        console.log("[Place] nothing placeable equipped — equip a structure, then P");
        return;
      }
      if (typeof tx !== 'number' || typeof tz !== 'number') {
        tx = Math.round(this.x + this.facing.x * 1.5);
        tz = Math.round(this.z + this.facing.z * 1.5);
      }
      var _iterator2 = _createForOfIteratorHelper(this.game.world.getNearbyObjects(tx, tz, 1, this._nearbyScratch)),
        _step2;
      try {
        for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
          var obj = _step2.value;
          if (obj._destroyed) continue;
          if (Math.round(obj.x) === tx && Math.round(obj.z) === tz) {
            console.log("[Place] tile occupied by ".concat(obj.species.id));
            return;
          }
        }
      } catch (err) {
        _iterator2.e(err);
      } finally {
        _iterator2.f();
      }
      var created = this.game.world.placeStructure(item.placeable, tx, tz);
      if (created && inventory.removeItem(item.id)) {
        console.log("[Place] placed ".concat(item.name, "; removed from inventory"));
      }
    }

    // M3: sow the equipped seed on the hovered tile (the sow reticle has already
    // verified reach + grass + empty; we re-check and consume one seed).
    sowSeed() {
      if (this._dying || this.isDead) return;
      var seed = this.inventory.getEquippedItem();
      if (!seed || seed.type !== 'seed' && seed.category !== 'seed') return;
      var t = this.game.renderer && this.game.renderer.hoverTile;
      if (!t) return;
      var world = this.game.world;
      if (world.sampleTerrain(t.x, t.z) !== 'grass') return;
      if (world.getObjectAt(t.x, t.z)) return;
      var crop = world.placeCrop('sungrain', t.x, t.z);
      if (crop && this.inventory.removeItem(seed.id, 1)) {
        console.log("[Sow] planted ".concat(crop.species.name, " at (").concat(t.x, ", ").concat(t.z, ") \u2014 1 ").concat(seed.name, " used"));
        // Keep the seed equipped while any remain — planting shouldn't yank
        // the whole stack out of your hand (diegetic: you carry many seeds;
        // removeItem unequips stackables, so re-equip to stay in sow mode).
        if (this.inventory.getItemQuantity(seed.id) > 0) {
          this.inventory.equipItem(seed.id);
        }
        if (typeof crop._burstParticles === 'function') crop._burstParticles(0xe0b24a, 8, 0.6);
      }
    }
    _onPointerMove(e) {
      var rect = this.game.app.canvas.getBoundingClientRect();
      var mouseX = e.clientX - rect.left;
      var mouseY = e.clientY - rect.top;
      this.mouseClient = {
        x: mouseX,
        y: mouseY
      };
      var cx = this.game.app.screen.width / 2;
      var cy = this.game.app.screen.height / 2 + Config.CAMERA.OFFSET_Y;
      this.mouseScreen.x = mouseX - cx;
      this.mouseScreen.y = mouseY - cy;
      this._recomputeFacing();
    }
    _recomputeFacing() {
      var W = Config.TILE.WIDTH;
      var H = Config.TILE.HEIGHT;
      var sx = this.mouseScreen.x;
      var sy = this.mouseScreen.y;
      var dx = sx / W + sy / H;
      var dz = -sx / W + sy / H;
      var len = Math.hypot(dx, dz) || 1;
      this.facing.x = dx / len;
      this.facing.z = dz / len;
    }
    handleKeyDown(e) {
      var key = e.key.toLowerCase();
      this.keys[key] = true;
      this.keys[e.key] = true;
      switch (key) {
        case 'w':
        case 'arrowup':
          this.movement.up = true;
          e.preventDefault();
          break;
        case 's':
        case 'arrowdown':
          this.movement.down = true;
          e.preventDefault();
          break;
        case 'a':
        case 'arrowleft':
          this.movement.left = true;
          e.preventDefault();
          break;
        case 'd':
        case 'arrowright':
          this.movement.right = true;
          e.preventDefault();
          break;
      }
    }
    handleKeyUp(e) {
      var key = e.key.toLowerCase();
      this.keys[key] = false;
      this.keys[e.key] = false;
      switch (key) {
        case 'w':
        case 'arrowup':
          this.movement.up = false;
          e.preventDefault();
          break;
        case 's':
        case 'arrowdown':
          this.movement.down = false;
          e.preventDefault();
          break;
        case 'a':
        case 'arrowleft':
          this.movement.left = false;
          e.preventDefault();
          break;
        case 'd':
        case 'arrowright':
          this.movement.right = false;
          e.preventDefault();
          break;
      }
    }
    takeDamage(amount) {
      var dirX = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
      var dirZ = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 0;
      if (this.isDead) return;
      this.health = Math.max(0, this.health - amount);

      // White flash
      this._damageFlashEnd = performance.now() + 120;
      var WHITE_MAT = new Float32Array([0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0]);
      this.damageFilter.matrix = WHITE_MAT;
      if (!this.sprite.filters || !this.sprite.filters.includes(this.damageFilter)) {
        this.sprite.filters = [this.damageFilter];
      }

      // Damage shake scales with how wounded you are
      var healthRatio = this.health / this.maxHealth;
      var shakeMult = 1 + 2 * (1 - healthRatio);
      this.game.renderer.triggerShake(Config.CAMERA.SHAKE.DAMAGE_INTENSITY * shakeMult, dirX, dirZ);
      // Extra trauma for reeling — vibration lingers after the hit
      this.game.renderer._shakeTrauma = Math.min(1, this.game.renderer._shakeTrauma + Config.CAMERA.SHAKE.DAMAGE_EXTRA_TRAUMA);
      this._spawnDamageParticles(amount, dirX, dirZ, this.health / this.maxHealth);
      if (this.health <= 0) this._die(dirX, dirZ);
    }
    get isDead() {
      return this.health <= 0;
    }
    _spawnSoulParticle(px, pz, vel, lifetime, size, alpha, gravity) {
      var expand = arguments.length > 7 && arguments[7] !== undefined ? arguments[7] : false;
      var extra = arguments.length > 8 && arguments[8] !== undefined ? arguments[8] : {};
      var p = Particle.obtain(this.game, px, pz, _objectSpread2({
        velocity: vel,
        lifetime,
        size,
        color: 0xffffff,
        alpha,
        gravity,
        scaleOverTime: !expand,
        expand
      }, extra));
      this.game.particles.push(p);
    }
    _spawnDamageParticles(damage, dirX, dirZ, healthRatio) {
      var dmg = 1 - healthRatio;
      var sizeMult = 1 + dmg * 0.6;
      var speedMult = 1 + dmg * 0.5;
      var particleCount = Math.ceil(5 * (1 + dmg * 1.5));
      var dmgMult = 1 + damage * 0.05;
      var totalSoulLost = 0;
      var hasDirection = dirX * dirX + dirZ * dirZ > 0.0001;
      for (var i = 0; i < particleCount; i++) {
        var finalDirX = void 0,
          finalDirZ = void 0;
        if (hasDirection) {
          // Directional hit — spray perpendicular to the incoming vector
          // (slash-knockback style).
          var perpendicular = {
            x: -dirZ,
            z: dirX
          };
          var side = Math.random() > 0.5 ? 1 : -1;
          var dX = perpendicular.x * side;
          var dZ = perpendicular.z * side;
          var randomAngle = Math.random() * Math.PI / 4 - Math.PI / 8;
          var cos = Math.cos(randomAngle);
          var sin = Math.sin(randomAngle);
          finalDirX = dX * cos - dZ * sin;
          finalDirZ = dX * sin + dZ * cos;
        } else {
          // No direction (self-damage, teleporting magic) — soul bursts
          // outward in all directions.
          var angle = Math.random() * Math.PI * 2;
          finalDirX = Math.cos(angle);
          finalDirZ = Math.sin(angle);
        }
        var rawSize = (2 + Math.random() * 3) * sizeMult;
        var soulVal = Math.max(1, Math.round(rawSize * 0.3 * dmgMult));
        totalSoulLost += soulVal;
        var burstMult = hasDirection ? 1 : 1.35;
        var p = Particle.obtain(this.game, this.x, this.z, {
          velocity: {
            x: finalDirX * (0.08 + Math.random() * 0.04) * speedMult * burstMult,
            z: finalDirZ * (0.08 + Math.random() * 0.04) * speedMult * burstMult
          },
          lifetime: 500 + Math.random() * 300,
          size: rawSize,
          gravity: 0.0005,
          rotationSpeed: (Math.random() - 0.5) * 0.08,
          soulValue: soulVal
        });
        this.game.particles.push(p);
      }
      this.spendSoul(totalSoulLost);
    }
    _die() {
      var dirX = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 0;
      var dirZ = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
      if (this._dying) return;
      this._dying = true;
      this._deathStartTime = performance.now();
      this._deathTimer = this._deathStartTime + 5000; // 2500ms visual + 2500ms for particles to clear
      this._deathSoulLeakTimer = 0;
      this._didFinalBurst = false;
      this._deathSlideY = 0;
      this._deathX = this.x;
      this._deathZ = this.z;
      this.game.renderer.triggerShake(Config.CAMERA.SHAKE.DEATH_INTENSITY, dirX, dirZ);
    }
    _respawn() {
      this.game.renderer.cameraTransition.active = false;
      this.game.renderer.cameraTargetX = 0;
      this.game.renderer.cameraTargetZ = 0;
      this.game.renderer._smoothedCamX = 0;
      this.game.renderer._smoothedCamZ = 0;
      this.game.renderer._prevPlayerX = 0;
      this.game.renderer._prevPlayerZ = 0;
      this._dying = false;
      this.x = 0;
      this.z = 0;
      this.health = this.maxHealth;
      this.sprite.y = 0;
      this.sprite.alpha = 1;
      this.sprite.visible = true;
      this.soul = 0;
      this.soulTier = 0;
    }
    _updateDying(delta) {
      var elapsed = performance.now() - this._deathStartTime;
      var progress = Math.min(elapsed / 2500, 1);

      // Sprite sinks — body failing
      this._deathSlideY = -progress * Config.PLAYER.HEIGHT * 0.6;
      this.sprite.y = this._deathSlideY;
      this.sprite.alpha = Math.max(0, 1 - progress * 0.5);

      // Violent soul gush — inner core erupts through cracked outer core
      this._deathSoulLeakTimer += delta * (1000 / 60);
      if (this._deathSoulLeakTimer > 20) {
        this._deathSoulLeakTimer = 0;
        var count = 8 + Math.floor(Math.random() * 7);
        var sprayAngle = Math.random() * Math.PI * 2;
        for (var i = 0; i < count; i++) {
          var angle = sprayAngle + (Math.random() - 0.5) * 1.0;
          var speed = 0.008 + Math.random() * 0.04;
          var isHeavy = Math.random() > 0.5;
          if (isHeavy) {
            this._spawnSoulParticle(this.x + (Math.random() - 0.5) * 0.4, this.z + (Math.random() - 0.5) * 0.4, {
              x: Math.cos(angle) * speed * 0.5,
              z: Math.sin(angle) * speed * 0.5
            }, 600 + Math.random() * 500, 5 + Math.random() * 8, 0.5 + Math.random() * 0.4, 0.01 + Math.random() * 0.01, true, {
              screenSpace: true,
              gravityDelay: 80 + Math.random() * 80,
              stopAtZ: this.z + 2,
              expandStartScale: 0.25
            });
          } else {
            this._spawnSoulParticle(this.x + (Math.random() - 0.5) * 1.2, this.z + (Math.random() - 0.5) * 1.2, {
              x: Math.cos(angle) * speed,
              z: Math.sin(angle) * speed
            }, 1000 + Math.random() * 1000, 4 + Math.random() * 8, 0.5 + Math.random() * 0.5, -0.0001 - Math.random() * 0.00015);
          }
        }
        this.game.renderer.triggerShake(0.12, Math.cos(sprayAngle) * 0.5, Math.sin(sprayAngle) * 0.5);
      }

      // Final burst at 2000ms — outer core collapses entirely
      if (!this._didFinalBurst && elapsed >= 2000) {
        this._didFinalBurst = true;
        this.sprite.visible = false;
        this.sprite.y = 0;
        this.game.renderer.triggerShake(6, 1, 0);
        this.game.renderer.triggerShake(6, 0, 1);
        var explosionParticles = [];
        var cx = this.x,
          cz = this.z;

        // Flash burst — bright central flash
        for (var _i = 0; _i < 30; _i++) {
          var _angle = Math.random() * Math.PI * 2;
          var _speed = 0.15 + Math.random() * 0.3;
          explosionParticles.push(Particle.obtain(this.game, cx + (Math.random() - 0.5) * 0.8, cz + (Math.random() - 0.5) * 0.8, {
            velocity: {
              x: Math.cos(_angle) * _speed,
              z: Math.sin(_angle) * _speed
            },
            lifetime: 300 + Math.random() * 400,
            size: 14 + Math.random() * 20,
            color: 0xffffff,
            alpha: 0.9 + Math.random() * 0.1,
            gravity: 0,
            rotationSpeed: (Math.random() - 0.5) * 0.3,
            scaleOverTime: true
          }));
        }

        // Shockwave ring — fast outward ring
        for (var _i2 = 0; _i2 < 40; _i2++) {
          var _angle2 = Math.random() * Math.PI * 2;
          var _speed2 = 0.08 + Math.random() * 0.18;
          explosionParticles.push(Particle.obtain(this.game, cx + (Math.random() - 0.5) * 1.5, cz + (Math.random() - 0.5) * 1.5, {
            velocity: {
              x: Math.cos(_angle2) * _speed2,
              z: Math.sin(_angle2) * _speed2
            },
            lifetime: 800 + Math.random() * 1400,
            size: 6 + Math.random() * 10,
            color: 0xffffff,
            alpha: 0.6 + Math.random() * 0.4,
            gravity: -0.00002 - Math.random() * 0.00002,
            rotationSpeed: (Math.random() - 0.5) * 0.25,
            scaleOverTime: true
          }));
        }

        // Upward eruption — massive plume of liberated soul
        for (var _i3 = 0; _i3 < 80; _i3++) {
          var _angle3 = (Math.random() - 0.5) * Math.PI * 0.8;
          var _speed3 = 0.02 + Math.random() * 0.1;
          explosionParticles.push(Particle.obtain(this.game, cx + (Math.random() - 0.5) * 2.0, cz + (Math.random() - 0.5) * 2.0, {
            velocity: {
              x: Math.cos(_angle3) * _speed3,
              z: Math.sin(_angle3) * _speed3
            },
            lifetime: 2500 + Math.random() * 3000,
            size: 8 + Math.random() * 20,
            color: 0xffffff,
            alpha: 0.5 + Math.random() * 0.5,
            gravity: -0.00015 - Math.random() * 0.00015,
            rotationSpeed: (Math.random() - 0.5) * 0.1,
            scaleOverTime: true
          }));
        }

        // Heavy falling debris — dense fragments arc out and fall
        for (var _i4 = 0; _i4 < 50; _i4++) {
          var _angle4 = Math.random() * Math.PI * 2;
          var _speed4 = 0.04 + Math.random() * 0.14;
          explosionParticles.push(Particle.obtain(this.game, cx + (Math.random() - 0.5) * 1.5, cz + (Math.random() - 0.5) * 1.5, {
            velocity: {
              x: Math.cos(_angle4) * _speed4,
              z: Math.sin(_angle4) * _speed4
            },
            lifetime: 1200 + Math.random() * 1500,
            size: 6 + Math.random() * 14,
            color: 0xeeeeff,
            alpha: 0.4 + Math.random() * 0.5,
            gravity: 0.0001 + Math.random() * 0.0003,
            rotationSpeed: (Math.random() - 0.5) * 0.15,
            expand: true
          }));
        }

        // Fine mist — dispersing essence, very wide spread
        for (var _i5 = 0; _i5 < 50; _i5++) {
          var _angle5 = Math.random() * Math.PI * 2;
          var _speed5 = 0.002 + Math.random() * 0.03;
          explosionParticles.push(Particle.obtain(this.game, cx + (Math.random() - 0.5) * 4.0, cz + (Math.random() - 0.5) * 4.0, {
            velocity: {
              x: Math.cos(_angle5) * _speed5,
              z: Math.sin(_angle5) * _speed5
            },
            lifetime: 3000 + Math.random() * 3000,
            size: 2 + Math.random() * 6,
            color: 0xffffff,
            alpha: 0.15 + Math.random() * 0.3,
            gravity: -0.00006 - Math.random() * 0.0001,
            scaleOverTime: true
          }));
        }
        this.game.particles.push(...explosionParticles);
      }
      if (performance.now() >= this._deathTimer) {
        this._respawn();
      }
    }
    _updateBleed(delta) {
      if (this.health >= this.maxHealth) return;
      var hr = this.health / this.maxHealth;
      var rate = Config.SOUL.BLEED_BASE_RATE + (Config.SOUL.BLEED_MAX_RATE - Config.SOUL.BLEED_BASE_RATE) * (1 - hr);
      var dt = delta * (1000 / 60) / 1000;
      this.health = Math.max(0, this.health - rate * dt);
    }
    _updateAmbientAbsorption(delta) {
      var dt = delta * (1000 / 60) / 1000;
      var hr = this.health / this.maxHealth;

      // Bleed rate (needed for healing cost + net wound calculation)
      var bleedRate = this.health < this.maxHealth ? Config.SOUL.BLEED_BASE_RATE + (Config.SOUL.BLEED_MAX_RATE - Config.SOUL.BLEED_BASE_RATE) * (1 - hr) : 0;

      // Unified ambient model:
      // Total raw soul entering from environment this frame
      var ambientIn = Config.SOUL.AMBIENT_TOTAL_INTAKE * dt;

      // Passive HP healing — wound-severity split: a bias fraction of what remains after
      // covering bleed demand always goes to fortification, so above equilibrium healing
      // outpaces bleed and HP slowly rises, accelerating as health improves.
      var soulToHealing = 0;
      var hpHealed = 0;
      var netWound = bleedRate;
      if (this.health < this.maxHealth) {
        var rawFraction = bleedRate * Config.SOUL.SOUL_PER_HP_PASSIVE / Config.SOUL.AMBIENT_TOTAL_INTAKE;
        var bias = 0.2;
        var healingFraction = Math.min(1, rawFraction + bias * (1 - rawFraction));
        soulToHealing = ambientIn * healingFraction;
        hpHealed = soulToHealing / Config.SOUL.SOUL_PER_HP_PASSIVE;
        if (hpHealed > 0) {
          this.health = Math.min(this.maxHealth, this.health + hpHealed);
        }
        // Soul leak — true loss from meter; particles offer partial recovery
        var hpHealedPerSec = hpHealed / dt;
        netWound = Math.max(0, bleedRate - hpHealedPerSec);
        var soulLeak = netWound * Config.SOUL.SOUL_LEAK_RATE * dt;
        var suppression = 0;
        if (soulLeak > 0) {
          if (this._repairing) {
            var rampMult = Math.min(2, 1 + this._healRampTimer / 0.8);
            suppression = Math.min(1, hr * rampMult);
            soulLeak *= 1 - suppression;
          }
          this.spendSoul(soulLeak);
          this._soulLeakAccum += soulLeak;
        }
        this._leakSuppression = suppression;
      }

      // Ambient mote — particles carry overflow soul to the player (real intake, not silent)
      var soulToMeter = Math.max(0, ambientIn - soulToHealing);
      if (soulToMeter > 0) this._ambientMoteAccum += soulToMeter;
      this._ambientMoteTimer += delta * (1000 / 60);
      if (this._ambientMoteTimer > 200) {
        this._ambientMoteTimer = 0;
        var angle = Math.random() * Math.PI * 2;
        var dist = 1.5 + Math.random() * 1.5;
        var mx = this.x + Math.cos(angle) * dist;
        var mz = this.z + Math.sin(angle) * dist;
        var toPlayerX = this.x - mx;
        var toPlayerZ = this.z - mz;
        var td = Math.hypot(toPlayerX, toPlayerZ) || 1;
        var vel = 0.03 + Math.random() * 0.03;
        // Distribute accumulated overflow as particle soul value
        var moteSv = Math.floor(this._ambientMoteAccum);
        this._ambientMoteAccum -= moteSv;
        var p = Particle.obtain(this.game, mx, mz, {
          velocity: {
            x: toPlayerX / td * vel,
            z: toPlayerZ / td * vel
          },
          lifetime: 2500 + Math.random() * 1500,
          size: moteSv > 0 ? 3 + moteSv * 3 + Math.random() * 3 : 2 + Math.random() * 2,
          color: 0xffffff,
          alpha: moteSv > 0 ? 0.6 + Math.random() * 0.2 : 0.2 + Math.random() * 0.1,
          gravity: 0,
          friction: 0.99,
          rotationSpeed: 0.03 + Math.random() * 0.03,
          ambient: true,
          playerRelative: true,
          soulValue: moteSv
        });
        this.game.particles.push(p);
      }
    }
    _updateRepair(delta) {
      var r = Config.PLAYER.REPAIR;
      var total = this.soulTier * Config.SOUL.MAX_SOUL + this.soul;
      if (!this._repairing || total < r.MIN_SOUL || this.health >= this.maxHealth) {
        this._repairing = false;
        this._healRampTimer = 0;
        return;
      }
      var dt = delta * (1000 / 60) / 1000;
      var isStill = !this.movement.up && !this.movement.down && !this.movement.left && !this.movement.right;

      // Ramp: standing still builds focus, doubling heal rate over 800ms
      if (isStill) {
        this._healRampTimer += dt;
      } else {
        this._healRampTimer = Math.max(0, this._healRampTimer - dt * 2);
      }
      var rampMult = Math.min(2, 1 + this._healRampTimer / 0.8);
      var heal = r.HEAL_RATE * rampMult * dt;
      var cost = heal * r.SOUL_COST;
      if (total >= cost) {
        this.spendSoul(cost);
        this.health = Math.min(this.maxHealth, this.health + heal);
      }

      // Implosion visual — scaled by ramp multiplier
      this._implosionTimer += delta * (1000 / 60);
      if (this._implosionTimer > 20) {
        this._implosionTimer = 0;
        var count = Math.round((3 + Math.floor(Math.random() * 3)) * rampMult);
        for (var i = 0; i < count; i++) {
          var angle = Math.random() * Math.PI * 2;
          var radius = 0.2 + Math.random() * 0.2;
          var speed = 0.15 + Math.random() * 0.1;
          var size = (6 + Math.random() * 4) * rampMult;
          this._spawnSoulParticle(this.x + Math.cos(angle) * radius, this.z + Math.sin(angle) * radius, {
            x: Math.cos(angle) * speed,
            z: Math.sin(angle) * speed
          }, 500 + Math.random() * 500, size, 0.7 + Math.random() * 0.3, 0, false, {
            implosion: true,
            implosionPull: 0.06 * rampMult,
            soulValue: 0
          });
        }
      }
    }
    _updateWounding(delta) {
      var healthRatio = this.health / this.maxHealth;
      this._soulLeakTimer += delta * (1000 / 60);
      if (healthRatio < 1 && this._soulLeakTimer > Config.PLAYER.WOUNDING.SOUL_LEAK_INTERVAL) {
        this._soulLeakTimer = 0;
        var dmg = 1 - healthRatio;
        var visualMult = 1 - this._leakSuppression;
        var leakCount = Math.max(1, Math.round((1 + Math.ceil(dmg * 4)) * visualMult));
        var sprayAngle = Math.random() * Math.PI * 2;

        // Distribute accumulated soul leak across this burst of particles
        var leakToEmit = Math.floor(this._soulLeakAccum);
        this._soulLeakAccum -= leakToEmit;
        var remainingSoul = leakToEmit;
        for (var i = 0; i < leakCount; i++) {
          var angle = sprayAngle + (Math.random() - 0.5) * 0.8;
          var spray = (0.003 + Math.random() * 0.008) * visualMult;
          var g = (0.015 + dmg * 0.01) * visualMult;
          var sv = remainingSoul > 0 ? 1 : 0;
          if (sv > 0) remainingSoul--;
          this._spawnSoulParticle(this.x + (Math.random() - 0.5) * 0.3, this.z + (Math.random() - 0.5) * 0.3, {
            x: Math.cos(angle) * spray,
            z: Math.sin(angle) * spray
          }, 600 + Math.random() * 600, 2 + dmg * 10 + Math.random() * 2, 0.5 + dmg * 0.4, g, true, {
            screenSpace: true,
            gravityDelay: 150 + Math.random() * 100,
            stopAtZ: this.z + 2,
            expandStartScale: 0.25,
            soulValue: sv
          });
        }
      }
    }

    // V7 movement collision — circle vs circles, MOVE-THEN-RESOLVE. Only species
    // flagged `blocksMovement` (ashwood — trees) collide; everything else —
    // grass, sungrain, rocks, reeds — is passable. The player moves freely and
    // is then pushed out along the surface normal of any blocking circle it
    // overlaps (world.resolveCollisionPoint), which is exactly a slide: pressing
    // INTO a trunk stops you, pressing along its face carries you along it, and
    // a corner wedge between two trees pops you out instead of locking. A dash
    // thumps into a tree and is pushed back the same frame (no visible clip).
    // Enemies share this exact resolver via world.moveEnemy.
    _slideMove(dx, dz) {
      this.x += dx;
      this.z += dz;
      var resolved = this.game.world.resolveCollisionPoint(this.x, this.z, Config.PLAYER.COLLISION_RADIUS);
      this.x = resolved.x;
      this.z = resolved.z;
    }
    update(delta) {
      if (this._dying) return void this._updateDying(delta);
      if (this.isDead) return;
      var now = Date.now();

      // Damage flash fade
      if (performance.now() < this._damageFlashEnd) {
        this.sprite.visible = Math.floor(performance.now() / 60) % 2 === 0;
      } else {
        this.sprite.visible = true;
        this.damageFilter.matrix = IDENTITY_MAT;
        if (this.sprite.filters && this.sprite.filters.includes(this.damageFilter)) {
          var remaining = this.sprite.filters.filter(f => f !== this.damageFilter);
          this.sprite.filters = remaining.length ? remaining : null;
        }
      }

      // Ambient absorption — passive HP + soul regen + mote visual
      this._updateAmbientAbsorption(delta);

      // Bleed — continuous drain, soul leak through cracks
      this._updateBleed(delta);
      if (this.health <= 0) {
        this._die();
        return;
      }

      // Repair channel — consume soul to heal
      this._updateRepair(delta);

      // Wounding — speed scales with health ratio, soul leaks when hurt
      this._updateWounding(delta);
      var healthRatio = this.health / this.maxHealth;
      var speedMult = this._repairing ? Config.PLAYER.REPAIR.SPEED_MULT : 1;
      var speed = (Config.PLAYER.WOUNDING.MIN_SPEED + (Config.PLAYER.SPEED - Config.PLAYER.WOUNDING.MIN_SPEED) * healthRatio) * speedMult;
      var screenDx = 0,
        screenDz = 0;

      // Dash — override normal movement
      if (this._isDashing) {
        var elapsed = now - this._dashStartTime;
        if (elapsed >= Config.DASH.DURATION) {
          this._isDashing = false;
          this._dashCooldownUntil = now + Config.DASH.COOLDOWN;
          this.sprite.width = Config.PLAYER.WIDTH;
        } else {
          var ddx = this._dashDirection.x * speed * Config.DASH.SPEED_MULTIPLIER;
          var ddz = this._dashDirection.z * speed * Config.DASH.SPEED_MULTIPLIER;
          this._slideMove(ddx, ddz);
          // Stretch sprite in facing direction for motion feel
          this.sprite.width = Config.PLAYER.WIDTH * 1.4;
        }
      } else if (this.sprite.width !== Config.PLAYER.WIDTH) {
        this.sprite.width = Config.PLAYER.WIDTH;
      }

      // Afterimages — spawn during dash
      if (this._isDashing && now - this._lastAfterimageTime > 40) {
        this._lastAfterimageTime = now;
        this.spawnAfterimage(this.x, this.z, 0.4);
      }

      // Update afterimages
      for (var i = this._afterimages.length - 1; i >= 0; i--) {
        var ai = this._afterimages[i];
        ai.life -= delta * 0.016;
        if (ai.life <= 0) {
          if (ai.sprite.parent) ai.sprite.parent.removeChild(ai.sprite);
          ai.sprite.destroy();
          this._afterimages.splice(i, 1);
        } else {
          ai.sprite.alpha = ai.alpha * (ai.life / ai.maxLife);
        }
      }
      if (!this._isDashing) {
        if (this.movement.right) screenDz -= 1;
        if (this.movement.left) screenDz += 1;
        if (this.movement.down) screenDx += 1;
        if (this.movement.up) screenDx -= 1;
        if (screenDx !== 0 && screenDz !== 0) {
          var length = Math.hypot(screenDx, screenDz);
          screenDx /= length;
          screenDz /= length;
        }
        var worldDx = (screenDx - screenDz) * speed;
        var worldDz = (screenDx + screenDz) * speed;
        this._slideMove(worldDx, worldDz);

        // Soul dust cloud — kicked up behind the spirit's feet
        this._trailTimer += delta;
        if (this._trailTimer > 2) {
          this._trailTimer = 0;
          this._footstepTimer = 0;
          var mag = Math.hypot(worldDx, worldDz);
          if (mag > 0.001) {
            var backX = -worldDx / mag * 0.035;
            var backZ = -worldDz / mag * 0.035;
            for (var _i6 = 0; _i6 < 3; _i6++) {
              var p = Particle.obtain(this.game, this.x + 0.5 + (Math.random() - 0.5) * 0.4, this.z + 0.5 + (Math.random() - 0.5) * 0.4, {
                velocity: {
                  x: backX + (Math.random() - 0.5) * 0.015,
                  z: backZ + (Math.random() - 0.5) * 0.015
                },
                lifetime: 400 + Math.random() * 300,
                size: 6 + Math.random() * 4,
                color: 0xeeeeff,
                alpha: 0.35 + Math.random() * 0.15,
                gravity: -0.00003,
                scaleOverTime: true,
                container: this.game.renderer.trailContainer,
                noFreeze: true
              });
              this.game.particles.push(p);
            }
          }
        }
      }

      // Footstep sound — moving objects emit sound (omniscient short range)
      var isMoving = this.movement.up || this.movement.down || this.movement.left || this.movement.right;
      this._footstepTimer += delta;
      if (this._footstepTimer > 30 && isMoving && !this._isDashing) {
        this._footstepTimer = 0;
        this.game.world.alertNearbyEnemies(this.x, this.z, Config.ENEMY.SOUND_RANGES.FOOTSTEP, 'attack');
      }

      // Idle floating bob — gentle hover when standing still
      if (!isMoving && !this._isDashing) {
        this._idleBobPhase += delta;
        this.sprite.y = Math.sin(this._idleBobPhase * 0.04) * 2.5;
      } else {
        this.sprite.y = 0;
        this._idleBobPhase = 0;
      }
      if (this.keys['q']) this.combat.quickAttack();
      if (this.keys['e']) this.combat.heavyAttack();
      if (this.keys['f']) this.combat.thrustAttack();
      this.combat.update(delta);
    }
    spawnAfterimage(x, z) {
      var alpha = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 0.6;
      var lifeOverride = arguments.length > 3 ? arguments[3] : undefined;
      var ai = new PIXI.Sprite(this.sprite.texture);
      ai.anchor.set(0.5, 0.5);
      ai.width = Config.PLAYER.WIDTH;
      ai.height = Config.PLAYER.HEIGHT;
      var startLife = lifeOverride !== null && lifeOverride !== void 0 ? lifeOverride : alpha;
      ai.alpha = alpha;
      var screenX = (x - z) * Config.TILE.WIDTH / 2;
      var screenY = (x + z) * Config.TILE.HEIGHT / 2;
      ai.position.set(screenX, screenY);
      this.game.renderer.entityContainer.addChild(ai);
      ai.zIndex = x + z + 2;
      this._afterimages.push({
        sprite: ai,
        life: startLife,
        maxLife: startLife,
        alpha
      });
    }
  }

  class InventoryUI {
    constructor(game) {
      this.game = game;
      this.container = new PIXI.Container();
      this.half = 30;
      this.minArm = 14;
      this.maxArm = 30;
      this.gap = 10;
      this.slots = [];
      this.renderVersion = 0;
      this._pulse = 0;
      this.createUI();
      game.app.stage.addChild(this.container);
      this.container.zIndex = 100;
      this._createTooltip();
      game.player.inventory.onEquipmentChange(() => this.updateUI());
    }

    // DOM tooltip that floats just above the hotbar, showing the name + short
    // description of the item under the cursor (pearl-bracket aesthetic).
    _createTooltip() {
      if (typeof document === "undefined") return;
      var el = document.createElement("div");
      el.className = "hotbar-tooltip pearl-bracket-frame";
      var name = document.createElement("div");
      name.className = "hotbar-tooltip-name";
      var desc = document.createElement("div");
      desc.className = "hotbar-tooltip-desc";
      el.appendChild(name);
      el.appendChild(desc);
      (document.body || document.documentElement).appendChild(el);
      this.tooltipEl = el;
      this.tooltipName = name;
      this.tooltipDesc = desc;
      this._hideTooltip();
    }

    // While the basket window is open, float the description toast above it ÔÇö the
    // SAME centered card as always, just pushed up by a Y offset so it never
    // collides with the window. When the window is closed, the CSS default
    // (bottom: 96px, centered) applies untouched ÔÇö no inline override.
    _positionTooltip() {
      if (this._basketFlyoutOpen && this.flyout) {
        var flyoutTopFromBottom = this.game.app.screen.height - (this.container.y + this._flyoutY);
        this.tooltipEl.style.bottom = "".concat(Math.round(flyoutTopFromBottom + 10), "px");
      } else {
        this.tooltipEl.style.bottom = "";
      }
    }
    _updateTooltip(index, active) {
      if (!this.tooltipEl) return;
      if (!active) {
        this._hideTooltip();
        return;
      }
      var item = this.game.player.inventory.getInventory()[index];
      if (!item) {
        this._hideTooltip();
        return;
      }
      this.tooltipName.textContent = item.name || item.id;
      this.tooltipDesc.textContent = item.description || "";
      this.tooltipDesc.style.display = this.tooltipDesc.textContent ? "" : "none";
      this._positionTooltip();
      this.tooltipEl.classList.add("hotbar-tooltip-visible");
    }
    _hideTooltip() {
      if (!this.tooltipEl) return;
      this.tooltipEl.classList.remove("hotbar-tooltip-visible");
      // Undo any flyout placement so the hotbar tooltip uses its CSS anchor.
      this.tooltipEl.style.left = "";
      this.tooltipEl.style.top = "";
      this.tooltipEl.style.bottom = "";
    }

    // The hotbar is the carry: it renders exactly getMaxSlots() slots, so a
    // full bar is a full pack. Rebuilds when capacity changes (e.g. equipping a
    // gathering basket adds slots).
    createUI() {
      this._createBasketFlyout();
      this._rebuildSlots();
      // Drag-to-basket is tracked on the canvas itself, so you can grab a
      // stack and release it over the basket slot you're holding.
      var canvas = this.game.app.canvas;
      canvas.addEventListener("pointermove", e => this._dragMove(e));
      canvas.addEventListener("pointerup", e => this._dragEnd(e));
      window.addEventListener("blur", () => this._dragEnd(null));
    }
    _rebuildSlots() {
      var _this = this;
      var inventory = this.game.player.inventory;
      var slotsCount = inventory.getMaxSlots();
      if (!isFinite(slotsCount)) slotsCount = 10; // unlimited dev mode
      var step = this.half * 2 + this.gap;
      var totalWidth = slotsCount * step - this.gap;
      var _iterator = _createForOfIteratorHelper(this.slots),
        _step;
      try {
        for (_iterator.s(); !(_step = _iterator.n()).done;) {
          var slot = _step.value;
          if (slot.container.parent) slot.container.parent.removeChild(slot.container);
          slot.container.destroy({
            children: true
          });
        }
      } catch (err) {
        _iterator.e(err);
      } finally {
        _iterator.f();
      }
      this.slots = [];
      this.container.x = (this.game.app.screen.width - totalWidth) / 2;
      this.container.y = this.game.app.screen.height - this.half * 2 - 20;
      var _loop = function _loop(i) {
        var slotContainer = new PIXI.Container();
        slotContainer.x = i * step + _this.half;
        slotContainer.y = _this.half;
        slotContainer.eventMode = 'static';
        slotContainer.cursor = 'pointer';
        slotContainer.hitArea = new PIXI.Rectangle(-_this.half, -_this.half, _this.half * 2, _this.half * 2);
        slotContainer.on("pointerdown", e => _this._slotDown(i, e));
        slotContainer.on("rightdown", () => _this.onSlotDrop(i));
        slotContainer.on("pointerover", () => _this._onHover(i, true));
        slotContainer.on("pointerout", () => _this._onHover(i, false));
        var gfx = new PIXI.Graphics();
        _this._drawSlot(gfx, _this.minArm, false, false, 0);
        slotContainer.addChild(gfx);
        _this.container.addChild(slotContainer);
        _this.slots.push({
          container: slotContainer,
          gfx,
          icon: null,
          quantityText: null,
          index: i,
          arm: _this.minArm,
          targetArm: _this.minArm,
          equipped: false,
          hovered: false,
          dropTarget: false
        });
      };
      for (var i = 0; i < slotsCount; i++) {
        _loop(i);
      }
      this.updateUI();
    }

    // ---- gathering-basket flyout --------------------------------------------
    // Clicking the basket you're holding pops a small pearl window up out of
    // the hotbar, Start-menu style: the basket is a FIXED fifteen slots ÔÇö one
    // small thing each ÔÇö in a tidy 5├ù3 grid, matching the hotbar's square
    // bracket slots. The hotbar stays right below it, so drag-and-stuff still
    // works. Same warm soul-essence language as the changelog, no dark panel.

    _createBasketFlyout() {
      var _this2 = this;
      this.flyoutHalf = 30; // same slot size as the hotbar
      this.flyoutGap = 10;
      this.flyoutPad = 12;
      this.flyoutCaptionH = 20;
      this.flyoutCols = 5;
      this.flyoutRows = 3;
      this._basketFlyoutOpen = false;
      this._basketFlyoutT = 0;
      this._flyoutY = 0;
      this._flyoutVersion = 0;
      this.flyoutWidth = 0;
      this.flyoutHeight = 0;
      this._basketFlyoutSlots = [];
      this.flyout = new PIXI.Container();
      this.flyout.visible = false;
      this.flyout.alpha = 0;
      this.flyoutBacking = new PIXI.Graphics();
      this.flyout.addChild(this.flyoutBacking);
      this.flyoutCaption = new PIXI.Text({
        text: "",
        style: {
          fontFamily: "Georgia, 'Times New Roman', serif",
          fontSize: 12,
          fill: 0xf5e7c8,
          fontStyle: "italic",
          letterSpacing: 2,
          dropShadow: {
            color: 0x000000,
            alpha: 0.45,
            blur: 3,
            distance: 0
          }
        }
      });
      this.flyoutCaption.x = this.flyoutPad;
      this.flyoutCaption.y = 5;
      this.flyout.addChild(this.flyoutCaption);
      this.flyoutSlotsLayer = new PIXI.Container();
      this.flyout.addChild(this.flyoutSlotsLayer);

      // All fifteen slots exist up front ÔÇö fixed, predictable, clean. Filled
      // slots show their item; empty ones show a quiet bracket.
      var step = this.flyoutHalf * 2 + this.flyoutGap;
      var slotsX0 = this.flyoutPad + this.flyoutHalf;
      var slotsY0 = this.flyoutPad + this.flyoutCaptionH + this.flyoutHalf;
      var _loop2 = function _loop2(i) {
        var col = i % _this2.flyoutCols;
        var row = Math.floor(i / _this2.flyoutCols);
        var c = new PIXI.Container();
        c.eventMode = "static";
        c.cursor = "pointer";
        c.hitArea = new PIXI.Rectangle(-_this2.flyoutHalf, -_this2.flyoutHalf, _this2.flyoutHalf * 2, _this2.flyoutHalf * 2);
        c.x = slotsX0 + col * step;
        c.y = slotsY0 + row * step;
        var gfx = new PIXI.Graphics();
        _this2._drawSlot(gfx, _this2.minArm, false, false, 0, _this2.flyoutHalf);
        c.addChild(gfx);
        var slot = {
          container: c,
          gfx,
          icon: null,
          itemId: null,
          arm: _this2.minArm,
          targetArm: _this2.minArm,
          hovered: false,
          dropTarget: false
        };
        c.on("pointerover", () => {
          _this2._updateFlyoutTooltip(slot, true);
          if (slot.dropTarget) return;
          slot.hovered = true;
          slot.targetArm = _this2.maxArm;
        });
        c.on("pointerout", () => {
          _this2._updateFlyoutTooltip(slot, false);
          slot.hovered = false;
          slot.targetArm = slot.dropTarget ? _this2.maxArm + 5 : _this2.minArm;
        });
        c.on("pointerdown", () => _this2._flyoutSlotClick(i));
        _this2.flyoutSlotsLayer.addChild(c);
        _this2._basketFlyoutSlots.push(slot);
      };
      for (var i = 0; i < this.flyoutCols * this.flyoutRows; i++) {
        _loop2(i);
      }
      this.flyoutWidth = this.flyoutPad * 2 + this.flyoutCols * step - this.flyoutGap;
      this.flyoutHeight = this.flyoutPad + this.flyoutCaptionH + this.flyoutRows * step - this.flyoutGap + this.flyoutPad;
      this._drawFlyoutBacking(this.flyoutWidth, this.flyoutHeight);
      this.container.addChild(this.flyout);
      this._refreshBasketFlyout();
    }
    toggleBasketFlyout() {
      this._basketFlyoutOpen = !this._basketFlyoutOpen;
      if (this._basketFlyoutOpen) {
        this._refreshBasketFlyout();
        this.flyout.visible = true;
      }
      // A toast already showing must hop to its new home immediately ÔÇö
      // no "hover off and back" required.
      this._repositionVisibleTooltip();
    }
    closeBasketFlyout() {
      this._basketFlyoutOpen = false;
      this._repositionVisibleTooltip();
    }

    // If the description toast is currently visible, re-float it now (used on
    // flyout open/close and every frame while it animates).
    _repositionVisibleTooltip() {
      if (this.tooltipEl && this.tooltipEl.classList.contains("hotbar-tooltip-visible")) {
        this._positionTooltip();
      }
    }
    _refreshBasketFlyout() {
      var _this3 = this;
      if (!this.flyout) return;
      var basket = this.game.player.inventory.basket;
      if (!basket) return;
      this._flyoutVersion++;
      var version = this._flyoutVersion;
      var capacity = this.flyoutCols * this.flyoutRows;
      var _loop3 = function _loop3() {
        var slot = _this3._basketFlyoutSlots[i];
        var entry = basket.items[i];
        slot.itemId = entry ? entry.id : null;
        if (slot.icon) {
          slot.container.removeChild(slot.icon);
          slot.icon.destroy();
          slot.icon = null;
        }
        if (entry) {
          var def = ITEM_DEFINITIONS[entry.id];
          if (def) {
            var texture = getItemIcon(def, _this3.game.app);
            if (texture) {
              onTextureReady(texture, readyTexture => {
                if (version !== _this3._flyoutVersion) return;
                _this3._setFlyoutIcon(slot, readyTexture);
              });
            }
          }
        }
        _this3._drawSlot(slot.gfx, slot.arm, slot.dropTarget, false, 0, _this3.flyoutHalf);
      };
      for (var i = 0; i < capacity; i++) {
        _loop3();
      }
      var used = basket.usedSlots();
      this.flyoutCaption.text = "your basket \xD4\xC7\xF6 ".concat(used, " of ").concat(capacity);

      // Centered over the hotbar, so it reads as the bar's own little window.
      this.flyout.x = Math.round((this.game.app.screen.width - this.flyoutWidth) / 2 - this.container.x);
    }
    _setFlyoutIcon(slot, texture) {
      if (slot.icon) {
        slot.container.removeChild(slot.icon);
        slot.icon.destroy();
        slot.icon = null;
      }
      var icon = new PIXI.Sprite(texture);
      var maxDim = this.flyoutHalf * 2 - 12;
      var tw = texture.width || icon.width || maxDim;
      var th = texture.height || icon.height || maxDim;
      var scale = Math.max(1, Math.min(Math.floor(maxDim / tw), Math.floor(maxDim / th)));
      icon.scale.set(scale);
      icon.anchor.set(0.5, 0.5);
      slot.container.addChild(icon);
      slot.icon = icon;
    }
    _flyoutSlotClick(index) {
      var basket = this.game.player.inventory.basket;
      if (!basket) return;
      var entry = basket.items[index];
      if (!entry) return;
      var ok = this.game.player.inventory.addItem(entry.id, 1);
      if (!ok) {
        console.log("[Basket] no room in your hands ÔÇö it stays in the basket");
        return;
      }
      basket.remove(entry.id, 1);
      this.updateUI();
    }

    // Hover the flyout to name what's in a slot (the always-on tooltip card,
    // floated up over the window). Empty slots name nothing.
    _updateFlyoutTooltip(slot, active) {
      if (!this.tooltipEl) return;
      if (!active || !slot.itemId) {
        this._hideTooltip();
        return;
      }
      var def = ITEM_DEFINITIONS[slot.itemId];
      if (!def) {
        this._hideTooltip();
        return;
      }
      this.tooltipName.textContent = def.name;
      this.tooltipDesc.textContent = def.description || "";
      this.tooltipDesc.style.display = this.tooltipDesc.textContent ? "" : "none";
      this._positionTooltip();
      this.tooltipEl.classList.add("hotbar-tooltip-visible");
    }
    _drawFlyoutBacking(width, height) {
      var g = this.flyoutBacking;
      g.clear();
      var r = 6;

      // Warm translucent pearl backdrop + a soft inner light ÔÇö the same
      // soul-essence language as the changelog, never a black box.
      g.fill({
        color: 0xf5f0e8,
        alpha: 0.10
      });
      g.roundRect(0, 0, width, height, r);
      g.fill();
      g.fill({
        color: 0xfffaf4,
        alpha: 0.05
      });
      g.roundRect(2, 2, width - 4, height - 4, r);
      g.fill();
      g.stroke({
        width: 1,
        color: 0xf5f0e8,
        alpha: 0.18
      });
      g.roundRect(0, 0, width, height, r);
      g.stroke();

      // Pearl corner L-brackets, bright.
      var len = 16;
      var corners = [{
        x: 0,
        y: 0,
        sx: 1,
        sy: 1
      }, {
        x: width,
        y: 0,
        sx: -1,
        sy: 1
      }, {
        x: 0,
        y: height,
        sx: 1,
        sy: -1
      }, {
        x: width,
        y: height,
        sx: -1,
        sy: -1
      }];
      g.stroke({
        width: 2,
        color: 0xfffaf4,
        alpha: 0.6
      });
      for (var _i = 0, _corners = corners; _i < _corners.length; _i++) {
        var p = _corners[_i];
        g.moveTo(p.x, p.y);
        g.lineTo(p.x + p.sx * len, p.y);
        g.moveTo(p.x, p.y);
        g.lineTo(p.x, p.y + p.sy * len);
      }
      g.stroke();
    }

    // Does the point land on the open flyout? Used by the world pointerdown
    // guard so clicks over the basket window never swing at the world.
    _flyoutInRect(x, y) {
      if (!this._basketFlyoutOpen || !this.flyoutWidth) return false;
      var fx = this.container.x + this.flyout.x;
      return x >= fx && x <= fx + this.flyoutWidth && y >= this.container.y + this._flyoutY && y <= this.container.y + this._flyoutY + this.flyoutHeight;
    }
    _drawSlot(g, arm, equipped, hovered, pulse) {
      var half = arguments.length > 5 && arguments[5] !== undefined ? arguments[5] : this.half;
      g.clear();
      g.fill({
        color: 0xf5f0e8,
        alpha: 0.18
      });
      g.roundRect(-half, -half, half * 2, half * 2, 3);
      g.fill();
      var corners = [{
        xOff: -1,
        yOff: -1,
        hDir: 1,
        vDir: 1
      }, {
        xOff: 1,
        yOff: -1,
        hDir: -1,
        vDir: 1
      }, {
        xOff: -1,
        yOff: 1,
        hDir: 1,
        vDir: -1
      }, {
        xOff: 1,
        yOff: 1,
        hDir: -1,
        vDir: -1
      }];
      var isActive = equipped || hovered;
      if (equipped) {
        for (var i = 3; i >= 0; i--) {
          var w = 3 + i * 2;
          var a = 0.04 + i * 0.035 + pulse;
          var _iterator2 = _createForOfIteratorHelper(corners),
            _step2;
          try {
            for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
              var c = _step2.value;
              var bx = c.xOff * half;
              var by = c.yOff * half;
              g.moveTo(bx, by);
              g.lineTo(bx + c.hDir * arm, by);
            }
          } catch (err) {
            _iterator2.e(err);
          } finally {
            _iterator2.f();
          }
          g.stroke({
            width: w,
            color: 0xe8d48a,
            alpha: a
          });
          var _iterator3 = _createForOfIteratorHelper(corners),
            _step3;
          try {
            for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
              var _c = _step3.value;
              var _bx = _c.xOff * half;
              var _by = _c.yOff * half;
              g.moveTo(_bx, _by);
              g.lineTo(_bx, _by + _c.vDir * arm);
            }
          } catch (err) {
            _iterator3.e(err);
          } finally {
            _iterator3.f();
          }
          g.stroke({
            width: w,
            color: 0xe8d48a,
            alpha: a
          });
        }
      } else if (hovered) {
        for (var _i2 = 2; _i2 >= 0; _i2--) {
          var _w = 3 + _i2 * 2;
          var _a = 0.05 + _i2 * 0.04;
          var _iterator4 = _createForOfIteratorHelper(corners),
            _step4;
          try {
            for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
              var _c2 = _step4.value;
              var _bx2 = _c2.xOff * half;
              var _by2 = _c2.yOff * half;
              g.moveTo(_bx2, _by2);
              g.lineTo(_bx2 + _c2.hDir * arm, _by2);
            }
          } catch (err) {
            _iterator4.e(err);
          } finally {
            _iterator4.f();
          }
          g.stroke({
            width: _w,
            color: 0xe8d48a,
            alpha: _a
          });
          var _iterator5 = _createForOfIteratorHelper(corners),
            _step5;
          try {
            for (_iterator5.s(); !(_step5 = _iterator5.n()).done;) {
              var _c3 = _step5.value;
              var _bx3 = _c3.xOff * half;
              var _by3 = _c3.yOff * half;
              g.moveTo(_bx3, _by3);
              g.lineTo(_bx3, _by3 + _c3.vDir * arm);
            }
          } catch (err) {
            _iterator5.e(err);
          } finally {
            _iterator5.f();
          }
          g.stroke({
            width: _w,
            color: 0xe8d48a,
            alpha: _a
          });
        }
      } else {
        for (var _i3 = 1; _i3 >= 0; _i3--) {
          var _w2 = 2 + _i3 * 3;
          var _a2 = 0.06 + _i3 * 0.06;
          var _iterator6 = _createForOfIteratorHelper(corners),
            _step6;
          try {
            for (_iterator6.s(); !(_step6 = _iterator6.n()).done;) {
              var _c4 = _step6.value;
              var _bx4 = _c4.xOff * half;
              var _by4 = _c4.yOff * half;
              g.moveTo(_bx4, _by4);
              g.lineTo(_bx4 + _c4.hDir * arm, _by4);
            }
          } catch (err) {
            _iterator6.e(err);
          } finally {
            _iterator6.f();
          }
          g.stroke({
            width: _w2,
            color: 0xd4c8a0,
            alpha: _a2
          });
          var _iterator7 = _createForOfIteratorHelper(corners),
            _step7;
          try {
            for (_iterator7.s(); !(_step7 = _iterator7.n()).done;) {
              var _c5 = _step7.value;
              var _bx5 = _c5.xOff * half;
              var _by5 = _c5.yOff * half;
              g.moveTo(_bx5, _by5);
              g.lineTo(_bx5, _by5 + _c5.vDir * arm);
            }
          } catch (err) {
            _iterator7.e(err);
          } finally {
            _iterator7.f();
          }
          g.stroke({
            width: _w2,
            color: 0xd4c8a0,
            alpha: _a2
          });
        }
      }
      var lw = equipped ? 3 : isActive ? 2.5 : 2;
      var lc = equipped ? 0xfff8ee : isActive ? 0xfff8ee : 0xfff5e0;
      var la = equipped ? 0.90 : isActive ? 0.75 : 0.55;
      for (var _i4 = 0, _corners2 = corners; _i4 < _corners2.length; _i4++) {
        var _c6 = _corners2[_i4];
        var _bx6 = _c6.xOff * half;
        var _by6 = _c6.yOff * half;
        g.moveTo(_bx6, _by6);
        g.lineTo(_bx6 + _c6.hDir * arm, _by6);
      }
      g.stroke({
        width: lw,
        color: lc,
        alpha: la
      });
      for (var _i5 = 0, _corners3 = corners; _i5 < _corners3.length; _i5++) {
        var _c7 = _corners3[_i5];
        var _bx7 = _c7.xOff * half;
        var _by7 = _c7.yOff * half;
        g.moveTo(_bx7, _by7);
        g.lineTo(_bx7, _by7 + _c7.vDir * arm);
      }
      g.stroke({
        width: lw,
        color: lc,
        alpha: la
      });
    }
    _onHover(index, active) {
      var slot = this.slots[index];
      if (!slot) return;
      this._updateTooltip(index, active);
      if (slot.equipped) return;
      slot.hovered = active;
      slot.targetArm = active ? this.maxArm : this.minArm;
    }

    // Click = equip (or open the basket you're already holding). When the
    // gathering basket is equipped, grabbing an item and dragging it onto the
    // basket slot stuffs it inside without ever opening the menu.
    _slotDown(index, event) {
      var slot = this.slots[index];
      if (!slot) return;
      var inventory = this.game.player.inventory;
      var item = inventory.getInventory()[index];
      if (item) {
        // M4: clicking the basket you're already holding pulls up the
        // basket flyout above the hotbar ÔÇö the diegetic "look inside your
        // basket" ÔÇö instead of putting it away.
        var equipped = inventory.getEquippedItem();
        if (item.id === "gathering_basket" && equipped && equipped.id === "gathering_basket") {
          this.toggleBasketFlyout();
          return;
        }
        inventory.equipItem(item.id);
      }
      // Drag-to-basket: only when you're holding a basket, and never for the
      // basket itself.
      if (item && item.id !== "gathering_basket" && this._basketEquipped()) {
        this._drag = {
          itemId: item.id,
          qty: item.stackable ? item.quantity || 1 : 1,
          startX: event.global.x,
          startY: event.global.y,
          active: false
        };
        this._spawnGhost(item);
      }
    }

    // ---- drag-to-basket -----------------------------------------------------

    _basketEquipped() {
      var eq = this.game.player.inventory.getEquippedItem();
      return !!(eq && eq.id === "gathering_basket");
    }
    _basketSlotIndex() {
      if (!this._basketEquipped()) return -1;
      return this.game.player.inventory.getInventory().findIndex(i => i.id === "gathering_basket");
    }
    _spawnGhost(item) {
      this._clearGhost();
      var texture = getItemIcon(item, this.game.app);
      if (!texture) return;
      var ghost = new PIXI.Sprite(texture);
      ghost.anchor.set(0.5, 0.5);
      ghost.alpha = 0.65;
      ghost.visible = false;
      // On the stage, so its position is screen-space (the hotbar container
      // is offset, and the ghost must follow the cursor exactly).
      this.game.app.stage.addChild(ghost);
      this._ghost = ghost;
    }
    _clearGhost() {
      if (this._ghost) {
        if (this._ghost.parent) this._ghost.parent.removeChild(this._ghost);
        this._ghost.destroy();
        this._ghost = null;
      }
    }
    _setBasketTarget(on) {
      var bIdx = this._basketSlotIndex();
      if (bIdx === -1) return;
      var slot = this.slots[bIdx];
      if (slot) {
        slot.dropTarget = on;
        slot.targetArm = on ? this.maxArm + 5 : this.maxArm;
      }
      if (this.flyout) {
        var _iterator8 = _createForOfIteratorHelper(this._basketFlyoutSlots),
          _step8;
        try {
          for (_iterator8.s(); !(_step8 = _iterator8.n()).done;) {
            var fs = _step8.value;
            fs.dropTarget = on;
            fs.targetArm = on ? this.maxArm + 5 : this.minArm;
            fs.hovered = false;
          }
        } catch (err) {
          _iterator8.e(err);
        } finally {
          _iterator8.f();
        }
      }
    }
    _dragMove(e) {
      if (!this._drag) return;
      var px = e.offsetX,
        py = e.offsetY;
      if (!this._drag.active) {
        var dx = px - this._drag.startX;
        var dy = py - this._drag.startY;
        if (Math.hypot(dx, dy) < 8) return; // still a click, not a grab
        this._drag.active = true;
        if (this._ghost) this._ghost.visible = true;
        this._setBasketTarget(true);
      }
      if (this._ghost) this._ghost.position.set(px, py);
    }
    _dragEnd(e) {
      if (!this._drag) return;
      var drag = this._drag;
      var wasActive = drag.active;
      this._clearGhost();
      this._setBasketTarget(false);
      this._drag = null;
      if (!wasActive || !e) return; // cancel: click-release or window blur
      // Release over the open flyout (a stack or the "+") or over the basket
      // slot you're holding ÔÇö either way it's stuffed in.
      var overFlyout = this._flyoutInRect(e.offsetX, e.offsetY);
      var bIdx = this._basketSlotIndex();
      var overBasketSlot = false;
      if (bIdx !== -1) {
        var slot = this.slots[bIdx];
        var g = slot.container.getGlobalPosition();
        overBasketSlot = Math.abs(e.offsetX - g.x) <= this.half && Math.abs(e.offsetY - g.y) <= this.half;
      }
      if (!overFlyout && !overBasketSlot) {
        return; // dropped somewhere else ÔÇö nothing happens
      }
      var inventory = this.game.player.inventory;
      var basket = inventory.basket;
      if (basket && basket.add(drag.itemId, drag.qty)) {
        inventory.removeItem(drag.itemId, drag.qty);
        console.log("[Basket] stuffed ".concat(drag.qty, " \u251C\xF9 ").concat(drag.itemId));
      } else {
        console.log("[Basket] no room for that");
      }
      this.updateUI();
    }

    // Right-click a slot to drop the item into the world. It's thrown from the
    // player out past the pickup radius (collectionRange = 1.5) so it doesn't
    // instantly get grabbed back; walk over to retrieve it.
    onSlotDrop(index) {
      var slot = this.slots[index];
      if (!slot) return;
      var inventory = this.game.player.inventory;
      var items = inventory.getInventory();
      var item = items[index];
      if (!item) return;
      var p = this.game.player;
      var qty = item.stackable ? item.quantity || 1 : 1;
      // Dropping the basket spills what you'd set aside in it onto the
      // ground ÔÇö nothing is lost, it's just no longer in the basket.
      if (item.id === "gathering_basket" && inventory.basket) {
        var basket = inventory.basket;
        this.closeBasketFlyout();
        if (basket.usedSlots() > 0) {
          var _iterator9 = _createForOfIteratorHelper(basket.getInventory()),
            _step9;
          try {
            for (_iterator9.s(); !(_step9 = _iterator9.n()).done;) {
              var it = _step9.value;
              this.game.world.spawnCollectible(p.x, p.z, it.id, it.quantity);
            }
          } catch (err) {
            _iterator9.e(err);
          } finally {
            _iterator9.f();
          }
          basket.items.fill(null);
          basket.resources.clear();
          basket.cropLots = [];
          console.log("[Basket] dropped ÔÇö its contents spilled on the ground");
        }
      }
      if (!inventory.removeItem(item.id, qty)) return;
      var THROW_DIST = 2.6; // > collectionRange (1.5), so it lands out of reach
      var angle = Math.random() * Math.PI * 2; // thrown in a random direction
      this.game.world.spawnCollectible(p.x + Math.cos(angle) * THROW_DIST, p.z + Math.sin(angle) * THROW_DIST, item.id, qty, {
        x: p.x,
        z: p.z
      } // thrown from the player's feet
      );
      this.updateUI();
      this._hideTooltip();
    }

    // Screen-space hit test over the whole hotbar row (plus the basket flyout
    // when it's up). The canvas pointerdown handler uses this to skip world
    // actions (swing/heavy) over the bar, so a slot click equips and a slot
    // right-click drops without also attacking.
    containsPoint(x, y) {
      var step = this.half * 2 + this.gap;
      var totalWidth = this.slots.length * step - this.gap;
      var overBar = x >= this.container.x - this.half && x <= this.container.x + totalWidth + this.half && y >= this.container.y - this.half && y <= this.container.y + this.half * 2 + this.half;
      return overBar || this._flyoutInRect(x, y);
    }
    updateUI() {
      var _this4 = this;
      this.renderVersion++;
      var renderVersion = this.renderVersion;
      var inventory = this.game.player.inventory;

      // Capacity changed (basket equipped/unequipped) ÔåÆ rebuild the row so
      // the hotbar always has exactly the current carry slots.
      var want = isFinite(inventory.getMaxSlots()) ? inventory.getMaxSlots() : 10;
      if (want !== this.slots.length) {
        this._rebuildSlots();
        this._refreshBasketFlyout();
        return;
      }
      var items = inventory.getInventory();
      var equippedItem = inventory.getEquippedItem();
      var _iterator0 = _createForOfIteratorHelper(this.slots),
        _step0;
      try {
        for (_iterator0.s(); !(_step0 = _iterator0.n()).done;) {
          var slot = _step0.value;
          if (slot.icon) {
            slot.container.removeChild(slot.icon);
            slot.icon.destroy();
            slot.icon = null;
          }
          if (slot.quantityText) {
            slot.container.removeChild(slot.quantityText);
            slot.quantityText.destroy();
            slot.quantityText = null;
          }
          slot.equipped = false;
          slot.dropTarget = false;
          slot.targetArm = this.minArm;
        }
      } catch (err) {
        _iterator0.e(err);
      } finally {
        _iterator0.f();
      }
      var _loop4 = function _loop4() {
        if (i >= _this4.slots.length) return 1; // break
        var item = items[i];
        var slot = _this4.slots[i];
        if (equippedItem && equippedItem.id === item.id) {
          slot.equipped = true;
          slot.targetArm = _this4.maxArm;
          slot.hovered = false;
        }
        var texture = getItemIcon(item, _this4.game.app);
        if (texture) {
          onTextureReady(texture, readyTexture => {
            if (renderVersion !== _this4.renderVersion) return;
            _this4._setSlotIcon(slot, readyTexture, item);
          });
        }
        if (item.quantity > 1 && item.stackable) {
          var qt = new PIXI.Text({
            text: item.quantity.toString(),
            style: {
              fontSize: 10,
              fill: 0xffffff,
              fontWeight: 'bold',
              stroke: 0x000000,
              strokeThickness: 2,
              align: 'right'
            }
          });
          qt.anchor.set(1, 1);
          qt.x = _this4.half - 5;
          qt.y = _this4.half - 5;
          slot.container.addChild(qt);
          slot.quantityText = qt;
        }
      };
      for (var i = 0; i < items.length; i++) {
        if (_loop4()) break;
      }
      if (this._basketFlyoutOpen) this._refreshBasketFlyout();
    }
    animate() {
      this._pulse += 0.04;
      var pulseA = Math.max(0, Math.sin(this._pulse) * 0.045);
      var _iterator1 = _createForOfIteratorHelper(this.slots),
        _step1;
      try {
        for (_iterator1.s(); !(_step1 = _iterator1.n()).done;) {
          var slot = _step1.value;
          var diff = slot.targetArm - slot.arm;
          if (Math.abs(diff) > 0.01) {
            if (Math.abs(diff) > 2) {
              slot.arm += diff * 0.15;
            } else if (diff > 0) {
              slot.arm = Math.min(slot.arm + 0.8, slot.targetArm);
            } else {
              slot.arm = Math.max(slot.arm - 0.8, slot.targetArm);
            }
          }
          var isTarget = slot.equipped || slot.dropTarget;
          var pa = isTarget ? pulseA : 0;
          // Draw-key gate (win 20): skip the PIXI redraw while the slot's
          // visual inputs are unchanged (arm, equipped, hover, pulse) — 8-9
          // static slots were being cleared and redrawn every frame.
          var key = Math.round(slot.arm * 40) << 4 | (isTarget ? 8 : 0) | (slot.hovered ? 4 : 0) | (isTarget ? Math.round(pa * 200) : 0);
          if (key !== slot._drawKey) {
            slot._drawKey = key;
            this._drawSlot(slot.gfx, slot.arm, isTarget, slot.hovered, pa);
          }
        }
      } catch (err) {
        _iterator1.e(err);
      } finally {
        _iterator1.f();
      }
      this._animateBasketFlyout(pulseA);
    }
    _animateBasketFlyout(pulseA) {
      if (!this.flyout) return;
      var target = this._basketFlyoutOpen ? 1 : 0;
      // A quick settle ÔÇö like the changelog: pop in and rise a touch, never
      // a whoosh from off-screen. Fades in with the rise.
      this._basketFlyoutT += (target - this._basketFlyoutT) * 0.18;
      var t = Math.max(0, Math.min(1, this._basketFlyoutT));
      var settleY = -(this.flyoutHeight + 14);
      var rise = 24;
      if (t > 0.01) {
        this.flyout.visible = true;
        var eased = 1 - Math.pow(1 - t, 2.5);
        this._flyoutY = settleY + rise * (1 - eased);
        this.flyout.alpha = Math.min(1, t * 1.4);
        this.flyout.y = this._flyoutY;
        var _iterator10 = _createForOfIteratorHelper(this._basketFlyoutSlots),
          _step10;
        try {
          for (_iterator10.s(); !(_step10 = _iterator10.n()).done;) {
            var slot = _step10.value;
            var diff = slot.targetArm - slot.arm;
            if (Math.abs(diff) > 0.01) {
              if (Math.abs(diff) > 2) {
                slot.arm += diff * 0.15;
              } else if (diff > 0) {
                slot.arm = Math.min(slot.arm + 0.8, slot.targetArm);
              } else {
                slot.arm = Math.max(slot.arm - 0.8, slot.targetArm);
              }
            }
            var isTarget = slot.dropTarget;
            var pa = isTarget ? pulseA : 0;
            var key = Math.round(slot.arm * 40) << 4 | (isTarget ? 8 : 0) | (slot.hovered ? 4 : 0) | (isTarget ? Math.round(pa * 200) : 0);
            if (key !== slot._drawKey) {
              slot._drawKey = key;
              this._drawSlot(slot.gfx, slot.arm, isTarget, slot.hovered, pa, this.flyoutHalf);
            }
          }
        } catch (err) {
          _iterator10.e(err);
        } finally {
          _iterator10.f();
        }
      } else if (this.flyout.visible) {
        this.flyout.visible = false;
        this.flyout.alpha = 0;
        this._flyoutY = settleY + rise;
        var _iterator11 = _createForOfIteratorHelper(this._basketFlyoutSlots),
          _step11;
        try {
          for (_iterator11.s(); !(_step11 = _iterator11.n()).done;) {
            var _slot = _step11.value;
            _slot.dropTarget = false;
          }
        } catch (err) {
          _iterator11.e(err);
        } finally {
          _iterator11.f();
        }
      }

      // Keep a visible toast glued above the window while it pops/settles.
      this._repositionVisibleTooltip();
    }
    _setSlotIcon(slot, texture, item) {
      if (slot.icon) {
        slot.container.removeChild(slot.icon);
        slot.icon.destroy();
        slot.icon = null;
      }
      var icon = new PIXI.Sprite(texture);
      var scale;
      if (item.uiScale) {
        scale = item.uiScale;
      } else {
        var maxDim = this.half * 2 - 10;
        var tw = texture.width || icon.width || maxDim;
        var th = texture.height || icon.height || maxDim;
        scale = Math.max(1, Math.min(Math.floor(maxDim / tw), Math.floor(maxDim / th)));
      }
      icon.anchor.set(0.5, 0.5);
      icon.scale.set(scale);
      icon.x = 0;
      icon.y = 0;
      slot.container.addChild(icon);
      slot.icon = icon;
    }
  }

  class FPSDisplay {
    constructor(game) {
      this.game = game;
      this.fps = 0;
      this.frameCount = 0;
      this.lastTime = 0;
      // Cached last 1s snapshot (consumed by logStats on demand — never
      // logged automatically, so no log spam).
      this._lastSnap = null;
      this._lastText = "";
      this._lastUsed = undefined;
      this._gcEvents = 0;
      this.text = new PIXI.Text({
        text: 'FPS: 0',
        style: {
          fontFamily: 'Arial',
          fontSize: 16,
          fill: 0x00ff00,
          align: 'right'
        }
      });
      this.text.x = this.game.app.screen.width - 100;
      this.text.y = 10;
      this.text.anchor.set(1, 0);
      this.text.visible = Config.DEBUG.SHOW_FPS;
      this.text.zIndex = 999;
      this.game.app.stage.addChild(this.text);
    }
    update() {
      this.text.visible = true;
      this.frameCount++;
      var currentTime = performance.now();

      // Major-GC detector: performance.memory.usedJSHeapSize drops sharply when a
      // full GC reclaims heap. Tally drops per second — a big count means GC pauses
      // are the frame spikes (they live outside the phase marks).
      var gcCount = 0;
      if (performance.memory) {
        var usedNow = performance.memory.usedJSHeapSize;
        if (this._lastUsed !== undefined && this._lastUsed - usedNow > 8 * 1024 * 1024) {
          this._gcEvents++;
        }
        this._lastUsed = usedNow;
        gcCount = this._gcEvents;
      }
      if (currentTime - this.lastTime >= 1000) {
        this.fps = Math.round(this.frameCount * 1000 / (currentTime - this.lastTime));
        var memoryInfo = '';
        if (performance.memory) {
          var mem = performance.memory;
          var usedMB = Math.round(mem.usedJSHeapSize / 1024 / 1024);
          var totalMB = Math.round(mem.totalJSHeapSize / 1024 / 1024);
          memoryInfo = "Mem: ".concat(usedMB, "/").concat(totalMB, "MB GC:").concat(gcCount);
        }
        var diagnostics = ["FPS: ".concat(this.fps), "Enemies: ".concat(this.game.enemies.size || this.game.enemies.length), "Particles: ".concat(this.game.particles.length), "Projectiles: ".concat(this.game.projectiles.length), memoryInfo];
        var phasesText = '';
        if (this.game.profiler) {
          var snap = this.game.profiler.snapshot();
          if (snap) {
            this._lastSnap = snap;
            var line = Object.entries(snap.msPerFrame).sort((a, b) => b[1] - a[1]).map(_ref => {
              var _ref2 = _slicedToArray(_ref, 2),
                name = _ref2[0],
                ms = _ref2[1];
              return "".concat(name, ":").concat(ms.toFixed(1), "ms");
            }).join(' ');
            var j = snap.jitter;
            var jitter = "  [max ".concat(j.frameMaxMs.toFixed(1), "ms over").concat(j.overBudget, " avg").concat(j.frameAvgMs.toFixed(1), "ms]");
            phasesText = "\n".concat(line).concat(jitter, "  (frame ").concat(snap.frameMs.toFixed(1), "ms)");
          }
        }
        this._lastText = diagnostics.join(' | ');
        this.text.text = this._lastText + phasesText;
        this.frameCount = 0;
        this.lastTime = currentTime;
        this._gcEvents = 0;
        this.text.x = this.game.app.screen.width - 10;
      }
    }

    // On-demand console dump of the last computed stats — the exact numbers the
    // HUD showed, but as a paste-friendly block. Nothing logs automatically.
    logStats() {
      var snap = this._lastSnap;
      var lines = ["--- Equilibrium perf ---", "FPS: ".concat(this.fps), "Enemies: ".concat(this.game.enemies.size || this.game.enemies.length), "Particles: ".concat(this.game.particles.length), "Projectiles: ".concat(this.game.projectiles.length), this._lastText || this.text.text];
      if (snap) {
        var phases = Object.entries(snap.msPerFrame).sort((a, b) => b[1] - a[1]).map(_ref3 => {
          var _ref4 = _slicedToArray(_ref3, 2),
            name = _ref4[0],
            ms = _ref4[1];
          return "  ".concat(name, ": ").concat(ms.toFixed(2), "ms");
        }).join('\n');
        lines.push("Frame time: ".concat(snap.frameMs.toFixed(2), "ms"), "Per phase:");
        lines.push(phases);
        var j = snap.jitter;
        lines.push("Jitter: max ".concat(j.frameMaxMs.toFixed(1), "ms, over-", 33, "ms budget: ").concat(j.overBudget, "/").concat(snap.frameMs ? this.fps : '?', " frames"));
      }
      // Particle texture/sprite-pool health — a cache near MAX_CACHE_SIZE with
      // misses > hits means generateTexture is being called (rasterize + GPU
      // upload per miss), and a pool at cap means sprites are hard-allocating.
      var P = window.__equilibriumParticleStats;
      if (P) {
        lines.push("ParticleTex: ".concat(P.cacheSize, "/").concat(P.cacheMax, " hit:").concat(P.cacheHits, " miss:").concat(P.cacheMisses, " pool:").concat(P.poolSize, "/").concat(P.poolMax, " hardAlloc:").concat(P.hardAlloc));
      }
      // World health — if these grow while standing still, that's the leak.
      var w = this.game.world;
      if (w) {
        lines.push("World: objects ".concat(w.objects ? w.objects.size : '?', " chunkObjects ").concat(w.chunkObjects ? w.chunkObjects.size : '?', " chunks ").concat(w.chunks ? w.chunks.size : '?', " enemies ").concat(w.chunkEnemies ? w.chunkEnemies.size : '?'));
      }
      // Renderer surface — resolution × devicePixelRatio is fill-rate. A 1440p
      // screen at DPR 2 is ~4× the pixels; if the canvas is huge the GPU is
      // fill-bound, not draw-call-bound.
      var r = this.game.app && this.game.app.renderer;
      if (r) {
        lines.push("Canvas: ".concat(r.width, "x").concat(r.height, " dpr:").concat((window.devicePixelRatio || 1).toFixed(2), " zoom:").concat((this.game.renderer._currentZoom || 1).toFixed(2)));
      }
      // Render-tree health — a container with a non-empty filter array is
      // non-simple: it renders through its own offscreen pass (renderAdvanced),
      // which breaks batching. `filtered` should be ~0 at idle; every filtered
      // node costs a separate shader pass per frame.
      var stage = this.game.app && this.game.app.stage;
      if (stage) {
        var total = 0;
        var filtered = 0;
        var groups = 0;
        var stack = [stage];
        while (stack.length) {
          var c = stack.pop();
          total++;
          if (c.filters && c.filters.length > 0) filtered++;
          if (c.isRenderGroup) groups++;
          if (c.children) stack.push(...c.children);
        }
        lines.push("Render: nodes ".concat(total, " filtered ").concat(filtered, " groups ").concat(groups));
        // Freeze desat health — the texture-variant swap state. frozen = the
        // freeze flag; variants = baked desat textures in cache; swapped =
        // sprites currently holding a variant (the tiles in view, roughly);
        // failed = textures that couldn't be baked (falls back to original).
        var freezeIso = this.game.renderer;
        if (freezeIso && freezeIso._desatVariants) {
          var swapped = 0;
          var _iterator = _createForOfIteratorHelper(freezeIso.chunkContainers.values()),
            _step;
          try {
            for (_iterator.s(); !(_step = _iterator.n()).done;) {
              var cc = _step.value;
              var _iterator3 = _createForOfIteratorHelper(cc.children),
                _step3;
              try {
                for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
                  var s = _step3.value;
                  if (s._freezeTexture) swapped++;
                }
              } catch (err) {
                _iterator3.e(err);
              } finally {
                _iterator3.f();
              }
            }
          } catch (err) {
            _iterator.e(err);
          } finally {
            _iterator.f();
          }
          var objSwapped = 0;
          if (freezeIso._objectsInView) {
            var _iterator2 = _createForOfIteratorHelper(freezeIso._objectsInView),
              _step2;
            try {
              for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
                var o = _step2.value;
                if (o.sprite && o.sprite._freezeTexture) objSwapped++;
                if (o.trunk && o.trunk._freezeTexture) objSwapped++;
              }
            } catch (err) {
              _iterator2.e(err);
            } finally {
              _iterator2.f();
            }
          }
          lines.push("Freeze: frozen ".concat(!!freezeIso._frozen, " variants ").concat(freezeIso._desatVariants.size, " swapped ").concat(swapped, " objSwapped ").concat(objSwapped, " failed ").concat(freezeIso._desatFailures || 0, " skipped ").concat(freezeIso._desatSkips || 0));
        }
        // Node composition — where the render-tree cost actually lives. Tiles =
        // chunk containers' children; entities = object/enemy/collectible
        // containers in the entity layer (minus particles/projectiles/trail/
        // player); particles/proj/trail = their named containers.
        var iso = this.game.renderer;
        if (iso && iso.chunkContainers) {
          var tiles = 0;
          var _iterator4 = _createForOfIteratorHelper(iso.chunkContainers.values()),
            _step4;
          try {
            for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
              var _cc = _step4.value;
              tiles += _cc.children.length;
            }
          } catch (err) {
            _iterator4.e(err);
          } finally {
            _iterator4.f();
          }
          var particles = iso.particleContainer ? iso.particleContainer.children.length : 0;
          var projectiles = iso.projectileContainer ? iso.projectileContainer.children.length : 0;
          var trail = iso.trailContainer ? iso.trailContainer.children.length : 0;
          var entities = iso.entityContainer ? iso.entityContainer.children.length - particles - projectiles - trail - 1 : 0;
          lines.push("Nodes: tiles ".concat(tiles, " entities ").concat(entities, " particles ").concat(particles, " proj ").concat(projectiles, " trail ").concat(trail));
        }
      }
      console.log(lines.join('\n'));
    }
  }

  class HealthBar {
    constructor(game) {
      this.game = game;
      this.width = 200;
      this.height = 20;
      this.border = 2;
      this.padding = 10;
      this.container = new PIXI.Container();
      this.container.zIndex = 200;
      this.bg = new PIXI.Graphics();
      this.bg.roundRect(0, 0, this.width, this.height, 4).fill({
        color: 0x333333
      });
      this.container.addChild(this.bg);
      this.fill = new PIXI.Graphics();
      this.container.addChild(this.fill);
      this.container.visible = Config.DEBUG.SHOW_HEALTHBAR;
      this.label = new PIXI.Text({
        text: 'DEBUG',
        style: {
          fontFamily: 'Arial',
          fontSize: 12,
          fill: 0xffffff
        }
      });
      this.label.x = 8;
      this.label.y = 4;
      this.container.addChild(this.label);

      // Health number
      this.amountText = new PIXI.Text({
        text: '80/80',
        style: {
          fontFamily: 'Arial',
          fontSize: 11,
          fill: 0xffffff,
          fontWeight: 'bold'
        }
      });
      this.amountText.anchor.set(1, 0);
      this.amountText.x = this.width - 4;
      this.amountText.y = 3;
      this.container.addChild(this.amountText);
      this._lastHealth = -1;
      this._lastMaxHealth = -1;
      this.container.x = this.padding;
      this.container.y = this.padding;
      game.app.stage.addChild(this.container);
    }
    update() {
      var player = this.game.player;
      var health = player.health;
      var maxHealth = player.maxHealth;
      // Health only changes on damage/heal — skip the Text re-render and the
      // Graphics rebuild entirely while it's static (was per-frame churn).
      if (health === this._lastHealth && maxHealth === this._lastMaxHealth) return;
      this._lastHealth = health;
      this._lastMaxHealth = maxHealth;
      var ratio = Math.max(0, health / maxHealth);
      this.amountText.text = "".concat(Math.ceil(health), "/").concat(maxHealth);
      this.fill.clear();
      this.fill.roundRect(this.border, this.border, (this.width - this.border * 2) * ratio, this.height - this.border * 2, 3);
      if (ratio > 0.5) {
        this.fill.fill({
          color: 0x44cc44
        });
      } else if (ratio > 0.25) {
        this.fill.fill({
          color: 0xcccc44
        });
      } else {
        this.fill.fill({
          color: 0xcc4444
        });
      }
    }
    destroy() {
      this.container.destroy({
        children: true
      });
    }
  }

  class SoulMeter {
    constructor(game) {
      this.game = game;
      this.count = Config.SOUL.MAX_TIERS ;
      this.r = 44;
      this.a0 = -Math.PI / 2;
      this.sR = 9;
      this.ringR = this.r + this.sR + 3;
      this.container = new PIXI.Container();
      this.container.zIndex = 200;
      this.container.x = 78;
      this.container.y = 115;
      this.gfx = new PIXI.Graphics();
      this.glow = new PIXI.Graphics();
      this.container.addChild(this.glow);
      this.container.addChild(this.gfx);
      this._pulse = 0;
      this._prevTier = 0;
      this._prevTotalSoul = 0;
      this._tierFlash = 0;
      this._bursts = [];
      this._lossTimer = 0;
      this._lossIndex = -1;
      this._lossBursts = [];
      this._shards = [];
      this._lossRing = 0;
      this._hurtPulse = 0;
      this._voidVolume = 0;
      this._voidPurity = 0;
      this._debugTxt = new PIXI.Text({
        text: '',
        style: {
          fontFamily: 'monospace',
          fontSize: 10,
          fill: 0xffffff,
          align: 'left'
        }
      });
      this._debugTxt.visible = false;
      this._debugTxt.x = -40;
      this._debugTxt.y = 104;
      this.container.addChild(this._debugTxt);
      this._ringAngles = [];
      for (var i = 0; i < this.count; i++) {
        this._ringAngles.push(this.a0 + i * Math.PI * 2 / this.count);
      }
      this._ringPos = this._ringAngles.map(a => ({
        x: this.ringR * Math.cos(a),
        y: this.ringR * Math.sin(a)
      }));
      // Win 30 (audit 2.1 — was the #1 per-frame allocator): the old code
      // allocated a fresh 12-entry array per _hexPts call and a fresh
      // polygon array per _fillPoly call (~80-100 small arrays per frame).
      // These scratches are refilled every call; every polygon is emitted
      // through _pathFrom (moveTo/lineTo), which copies VALUES into the
      // path — PIXI v8 poly() retains the array reference and tessellates
      // at render time (Win 30r), so poly() is never used with a scratch.
      // _fillScratchA keeps the main fill polygon alive across the
      // glow/loop reads (see update()); B is reused for every transient
      // polygon.
      this._hexScratch = new Float32Array(12);
      this._fillScratchA = [];
      this._fillScratchB = [];
      this._drawKey = null;
      game.app.stage.addChild(this.container);
    }
    _hexPts(cx, cy, r, a0) {
      var pts = this._hexScratch;
      for (var i = 0; i < 6; i++) {
        var a = a0 + i * Math.PI / 3;
        pts[i * 2] = cx + r * Math.cos(a);
        pts[i * 2 + 1] = cy + r * Math.sin(a);
      }
      return pts;
    }

    // Win 30r: PIXI v8's Graphics.poly() stores a REFERENCE to the points
    // array and tessellates the path lazily at render time — handing it the
    // shared _hexScratch made every polygon in a redraw render as the LAST
    // hex written (the meter collapsed to a ~2px dot). moveTo/lineTo copy
    // point VALUES into the path, so a shared scratch is safe through them.
    _pathFrom(g, pts) {
      g.moveTo(pts[0], pts[1]);
      for (var i = 1; i < pts.length / 2; i++) {
        g.lineTo(pts[i * 2], pts[i * 2 + 1]);
      }
      g.closePath();
    }
    _drawHex(g, cx, cy, r, a0, fillC, fillA, strokeC, strokeA, strokeW) {
      var pts = this._hexPts(cx, cy, r, a0);
      this._pathFrom(g, pts);
      if (fillA > 0) g.fill({
        color: fillC,
        alpha: fillA
      });
      if (strokeW > 0) {
        this._pathFrom(g, pts);
        g.stroke({
          width: strokeW,
          color: strokeC,
          alpha: strokeA
        });
      }
    }
    _fillPoly(cx, cy, r, ratio, out) {
      var sy = cy + r * (1 - ratio * 2);
      var pts = out;
      pts.length = 0;
      var verts = this._hexPts(cx, cy, r, this.a0);
      for (var i = 0; i < 6; i++) {
        var x1 = verts[i * 2],
          y1 = verts[i * 2 + 1];
        var j = (i + 1) % 6;
        var x2 = verts[j * 2],
          y2 = verts[j * 2 + 1];
        var in1 = y1 >= sy;
        var in2 = y2 >= sy;
        if (in1) {
          pts.push(x1, y1);
        }
        if (in1 !== in2) {
          var t = (sy - y1) / (y2 - y1);
          pts.push(x1 + t * (x2 - x1), sy);
        }
      }
      return pts;
    }
    update() {
      var p = this.game.player;
      if (!p) return;
      var tier = p.soulTier || 0;
      var cur = p.soul || 0;
      var max = Config.SOUL.MAX_SOUL;
      var ratio = Math.min(1, cur / max);
      var totalSoul = Math.max(0, Math.min(this.count * max, tier * max + cur));
      var soulUnits = totalSoul / max;
      var completeSlots = Math.min(this.count, Math.floor(soulUnits));
      var activeSlotRatio = soulUnits - completeSlots;
      this._voidVolume = p.voidVolume || 0;
      this._voidPurity = p.voidPurity || 0;
      if (totalSoul > this._prevTotalSoul + max * 0.75) {
        this._tierFlash = 1;
        this._spawnBurst();
        this.game.renderer.triggerShake(4);
      } else if (totalSoul < this._prevTotalSoul - max * 0.75) {
        this._lossTimer = 45;
        var lastOrder = Math.max(0, Math.min(this.count - 1, Math.ceil(this._prevTotalSoul / max) - 1));
        this._lossIndex = lastOrder < this.count - 1 ? lastOrder + 1 : 0;
        this._lossRing = 1;
        this._spawnLossBursts();
        this.game.renderer.triggerShake(8);
      }
      this._prevTier = tier;
      this._prevTotalSoul = totalSoul;
      if (p._damageFlashEnd && performance.now() < p._damageFlashEnd) {
        this._hurtPulse = 1;
      }
      this._hurtPulse *= 0.88;
      this._pulse += 0.03;
      var pv = Math.sin(this._pulse);

      // Win 30 draw-key gate (audit 2.1): redraw only when what the meter
      // SHOWS changed. The breath pulse is quantized to ~8 steps/sec (the
      // meter still feels alive), soul ratio to 1/64, and every transient
      // effect (tier flash, loss shockwave, hurt pulse) feeds the key with
      // its live value so those animate at full rate. Particle bursts force
      // a redraw whenever any are alive (their positions change per frame).
      var pulseQ = Math.floor(this._pulse / 0.225);
      var ratioQ = Math.round(ratio * 64);
      var flashQ = Math.floor(this._tierFlash * 64);
      var lossQ = this._lossTimer + Math.floor(this._lossRing * 64) * 1000;
      var hurtQ = Math.floor(this._hurtPulse * 64);
      var anim = this._bursts.length || this._lossBursts.length || this._shards.length;
      var dbg = this._debugTxt.visible ? 1 : 0;
      var key = "".concat(tier, "|").concat(ratioQ, "|").concat(pulseQ, "|").concat(flashQ, "|").concat(lossQ, "|").concat(hurtQ, "|").concat(dbg);
      if (key === this._drawKey && !anim) {
        this._updateBursts();
        this._updateLossBursts();
        this._updateShards();
        return;
      }
      this._drawKey = key;
      var g = this.gfx;
      var gl = this.glow;
      g.clear();
      gl.clear();
      var full = soulUnits >= this.count - 0.005;
      var cx = 0,
        cy = 0;
      var r = this.r;
      var breath = full ? 1 + pv * 0.025 : 1 + pv * 0.008;
      var bR = r * breath;
      var intensity = ratio + (full ? pv * 0.10 : 0);
      if (this._tierFlash > 0.01) this._tierFlash *= 0.85;else this._tierFlash = 0;
      var flashA = this._tierFlash;
      if (this._lossTimer > 0) this._lossTimer -= 1;
      if (this._lossRing > 0.01) this._lossRing *= 0.92;else this._lossRing = 0;
      var lossP = this._lossTimer > 0 ? this._lossTimer / 45 : 0;
      var hurtA = this._hurtPulse * 0.4;

      // === GLOW HALO ===
      var haloA = full ? 0.50 + pv * 0.10 : 0.02 + intensity * 0.16 + flashA * 0.16;
      if (haloA > 0.01) {
        if (full) {
          this._drawHex(gl, cx, cy, bR + 22, this.a0, 0, 0, 0xd4b86a, haloA * 0.15, 14);
          this._drawHex(gl, cx, cy, bR + 16, this.a0, 0, 0, 0xe8c878, haloA * 0.25, 10);
        }
        this._drawHex(gl, cx, cy, bR + 14, this.a0, 0, 0, 0xd4b86a, haloA * 0.3, 10);
        this._drawHex(gl, cx, cy, bR + 9, this.a0, 0, 0, 0xe8c878, haloA * 0.5, 7);
        this._drawHex(gl, cx, cy, bR + 5, this.a0, 0, 0, 0xf0d890, haloA * 0.7, 4);
      }

      // === LOSS SHOCKWAVE ===
      if (this._lossRing > 0.01) {
        var wr = bR + (1 - this._lossRing) * 30;
        this._drawHex(gl, cx, cy, wr, this.a0, 0, 0, 0xfff5e0, this._lossRing * 0.12, 2);
        this._drawHex(g, cx, cy, wr, this.a0, 0, 0, 0xfff5e0, this._lossRing * 0.08, 1);
      }
      for (var i = 0; i < this.count; i++) {
        var hx = this._ringPos[i].x * (bR / this.r);
        var hy = this._ringPos[i].y * (bR / this.r);

        // Crown slot (index 0) uses the exact same lit / preview / empty
        // visuals as every other ring slot, just rendered a little larger.
        // It is the LAST slot to fill: the ring fills 1..count-1 first,
        // then the crown lights up last.
        var sz = i === 0 ? this.sR + 2 : this.sR;
        var rank = i === 0 ? this.count - 1 : i - 1;
        var lit = full || rank < completeSlots;
        var current = !full && rank === completeSlots && activeSlotRatio > 0.005;
        var fading = this._lossTimer > 0 && i === this._lossIndex;
        if (fading) {
          continue;
        }
        if (lit) {
          this._drawHex(gl, hx, hy, sz + 3, this.a0, 0, 0, 0xd4b86a, 0.04 + pv * 0.03, 2);
          this._drawHex(gl, hx, hy, sz + 1.5, this.a0, 0, 0, 0xfff0d0, 0.03 + pv * 0.02, 1.2);
          this._drawHex(g, hx, hy, sz, this.a0, 0xffffee, 0.85 + pv * 0.08, 0, 0, 0);
          this._drawHex(g, hx, hy, sz * 0.5, this.a0, 0xffffff, 0.35 + pv * 0.08, 0, 0, 0);
          this._drawHex(g, hx, hy, sz, this.a0, 0, 0, 0xffffee, 0.50 + pv * 0.08, 1.5);
        } else if (current) {
          var pa = 0.14 + activeSlotRatio * 0.46;
          this._drawHex(gl, hx, hy, sz + 3, this.a0, 0, 0, 0xe8c878, pa * 0.3, 2);
          this._drawHex(gl, hx, hy, sz + 1.5, this.a0, 0, 0, 0xfff0d0, pa * 0.2, 1.2);
          this._drawHex(g, hx, hy, sz, this.a0, 0xffffee, pa * 0.6, 0xffffee, pa * 0.35, 1);
          this._drawHex(g, hx, hy, sz * 0.5, this.a0, 0xffffff, pa * 0.25, 0, 0, 0);
        } else {
          this._drawHex(g, hx, hy, sz, this.a0, 0x181410, 0.25, 0x554a3a, 0.20, 0.8);
        }
      }

      // === VESSEL ===
      var vFlash = lossP > 0.5 ? (lossP - 0.5) * 2 * 0.3 : 0;
      this._drawHex(g, cx, cy, bR, this.a0, 0x060402, 0.40 + vFlash * 0.2 + hurtA * 0.15, 0, 0, 0);
      this._drawHex(gl, cx, cy, bR + 3, this.a0, 0, 0, 0xfff0d0, (0.04 + intensity * 0.12 + flashA * 0.10 + hurtA * 0.25) * 0.5, 3);
      var vSA = Math.min(1, 0.10 + intensity * 0.35 + flashA * 0.35 + hurtA * 0.5 + (full ? 0.40 : 0));
      this._drawHex(g, cx, cy, bR, this.a0, 0, 0, 0xffffee, vSA, full ? 3 : 2);

      // === SOUL FILL ===
      if (ratio > 0.005) {
        var fp = this._fillPoly(cx, cy, bR, ratio, this._fillScratchA);
        if (fp.length >= 6) {
          var egl = this._fillPoly(cx, cy, bR + 3, ratio, this._fillScratchB);
          if (egl.length >= 6) {
            this._pathFrom(gl, egl);
            gl.fill({
              color: 0xfff0d0,
              alpha: (0.04 + intensity * 0.10 + flashA * 0.08) * 0.35
            });
          }
          for (var l = 0; l < 4; l++) {
            var lr = bR * (1 - l * 0.15);
            var lp = this._fillPoly(cx, cy, lr, ratio, this._fillScratchB);
            if (lp.length < 6) break;
            var la = (0.30 + intensity * 0.40 + flashA * 0.12 + hurtA * 0.3) * (1 - l * 0.10);
            this._pathFrom(g, lp);
            g.fill({
              color: 0xfff0d0,
              alpha: la
            });
          }
          var bfp = this._fillPoly(cx, cy, bR * 0.55, ratio, this._fillScratchB);
          if (bfp.length >= 6) {
            this._pathFrom(g, bfp);
            g.fill({
              color: 0xffffee,
              alpha: 0.20 + intensity * 0.35 + flashA * 0.10 + hurtA * 0.25
            });
          }
          var cfp = this._fillPoly(cx, cy, bR * 0.22, ratio, this._fillScratchB);
          if (cfp.length >= 6) {
            this._pathFrom(g, cfp);
            g.fill({
              color: 0xffffee,
              alpha: 0.35 + intensity * 0.45 + flashA * 0.12 + hurtA * 0.2
            });
          }
          var bzfp = this._fillPoly(cx, cy, bR * 0.05, ratio, this._fillScratchB);
          if (bzfp.length >= 6) {
            this._pathFrom(g, bzfp);
            g.fill({
              color: 0xffffff,
              alpha: 0.50 + intensity * 0.40 + flashA * 0.15 + hurtA * 0.15
            });
          }
          var sy = cy + bR * (1 - ratio * 2);
          var hw = bR * 0.8660254;
          var ady = Math.abs(sy - cy);
          var halfW = ady <= bR / 2 ? hw : hw * Math.max(0, (bR - ady) / (bR / 2));
          var sa = full ? 0.60 + pv * 0.08 + 0.30 : 0.25 + ratio * 0.40 + flashA * 0.20 + hurtA * 0.3;
          g.moveTo(cx - halfW, sy);
          g.lineTo(cx + halfW, sy);
          g.stroke({
            width: full ? 4 : 1.5 + ratio * 1.5,
            color: 0xffffee,
            alpha: sa
          });
          if (full) {
            g.moveTo(cx - halfW, sy);
            g.lineTo(cx + halfW, sy);
            g.stroke({
              width: 6,
              color: 0xfff0d0,
              alpha: sa * 0.3
            });
          }
          if (ratio < 0.995 && fp.length >= 6) {
            var ea = full ? 0.80 + pv * 0.08 : 0.30 + ratio * 0.45 + flashA * 0.20 + hurtA * 0.25;
            this._pathFrom(g, fp);
            g.stroke({
              width: full ? 2 : 1.2,
              color: 0xffffee,
              alpha: ea
            });
          }
        }
      }

      // === BURST PARTICLES ===
      var _iterator = _createForOfIteratorHelper(this._bursts),
        _step;
      try {
        for (_iterator.s(); !(_step = _iterator.n()).done;) {
          var b = _step.value;
          g.circle(b.x, b.y, b.size);
          g.fill({
            color: 0xffffee,
            alpha: b.alpha
          });
          gl.circle(b.x, b.y, b.size + 2);
          gl.fill({
            color: 0xe8d48a,
            alpha: b.alpha * 0.3
          });
        }
      } catch (err) {
        _iterator.e(err);
      } finally {
        _iterator.f();
      }
      this._updateBursts();

      // === LOSS BURST PARTICLES ===
      var _iterator2 = _createForOfIteratorHelper(this._lossBursts),
        _step2;
      try {
        for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
          var _b = _step2.value;
          g.circle(_b.x, _b.y, _b.size);
          g.fill({
            color: _b.color,
            alpha: _b.alpha
          });
        }
      } catch (err) {
        _iterator2.e(err);
      } finally {
        _iterator2.f();
      }
      this._updateLossBursts();

      // === SHATTER SHARDS ===
      var _iterator3 = _createForOfIteratorHelper(this._shards),
        _step3;
      try {
        for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
          var s = _step3.value;
          var cos = Math.cos(s.rot),
            sin = Math.sin(s.rot);
          var ax = s.x + s.v0x * cos - s.v0y * sin;
          var ay = s.y + s.v0x * sin + s.v0y * cos;
          var bx = s.x + s.v1x * cos - s.v1y * sin;
          var by = s.y + s.v1x * sin + s.v1y * cos;
          var cx2 = s.x + s.v2x * cos - s.v2y * sin;
          var cy2 = s.y + s.v2x * sin + s.v2y * cos;
          g.moveTo(ax, ay);
          g.lineTo(bx, by);
          g.lineTo(cx2, cy2);
          g.closePath();
          g.fill({
            color: s.color,
            alpha: s.alpha
          });
        }
      } catch (err) {
        _iterator3.e(err);
      } finally {
        _iterator3.f();
      }
      this._updateShards();

      // === DEBUG OVERLAY (K to toggle) ===
      if (this._debugTxt.visible) {
        this._debugTxt.text = "[DEBUG]\n" + "SOUL: ".concat(Math.round(totalSoul), "  (").concat(soulUnits.toFixed(2), " slots, ").concat(Math.round(ratio * 100), "%)") + (this._voidVolume > 0.005 ? "\nVOID: ".concat((this._voidVolume * 100).toFixed(0), "%  purity ").concat((this._voidPurity * 100).toFixed(0), "%") : '');
      }
    }
    _spawnBurst() {
      for (var i = 0; i < 14; i++) {
        var angle = Math.random() * Math.PI * 2;
        var speed = 1.5 + Math.random() * 3;
        this._bursts.push({
          x: 0,
          y: 0,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 1 + Math.random() * 2,
          alpha: 0.6 + Math.random() * 0.4,
          life: 1,
          decay: 0.015 + Math.random() * 0.025
        });
      }
    }
    _updateBursts() {
      for (var i = this._bursts.length - 1; i >= 0; i--) {
        var b = this._bursts[i];
        b.x += b.vx;
        b.y += b.vy;
        b.vx *= 0.97;
        b.vy *= 0.97;
        b.life -= b.decay;
        b.alpha = Math.max(0, b.alpha - b.decay * 0.6);
        b.size *= 0.98;
        if (b.life <= 0 || b.alpha <= 0) {
          this._bursts.splice(i, 1);
        }
      }
    }
    _spawnLossBursts() {
      for (var i = 0; i < 20; i++) {
        var angle = Math.random() * Math.PI * 2;
        var speed = 0.8 + Math.random() * 2;
        var shade = 0.4 + Math.random() * 0.3;
        var c = Math.floor(shade * 0xaa) * 0x010101 + 0x444444;
        this._lossBursts.push({
          x: 0,
          y: 0,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 1 + Math.random() * 2.5,
          color: c,
          alpha: 0.5 + Math.random() * 0.3,
          life: 1,
          decay: 0.01 + Math.random() * 0.015
        });
      }
      this._spawnShards(this._lossIndex);
    }
    _updateLossBursts() {
      for (var i = this._lossBursts.length - 1; i >= 0; i--) {
        var b = this._lossBursts[i];
        b.x += b.vx;
        b.y += b.vy;
        b.vx *= 0.98;
        b.vy *= 0.98;
        b.life -= b.decay;
        b.alpha = Math.max(0, b.alpha - b.decay * 0.5);
        b.size *= 0.995;
        if (b.life <= 0 || b.alpha <= 0) {
          this._lossBursts.splice(i, 1);
        }
      }
    }
    _spawnShards(idx) {
      idx = Math.max(0, Math.min(this.count - 1, idx));
      var pv = Math.sin(this._pulse);
      var breath = 1 + pv * 0.008;
      var bR = this.r * breath;
      var hx = this._ringPos[idx].x * (bR / this.r);
      var hy = this._ringPos[idx].y * (bR / this.r);
      var verts = this._hexPts(hx, hy, this.sR, this.a0);
      for (var j = 0; j < 6; j++) {
        var v1x = verts[j * 2] - hx;
        var v1y = verts[j * 2 + 1] - hy;
        var v2x = verts[(j + 1) % 6 * 2] - hx;
        var v2y = verts[(j + 1) % 6 * 2 + 1] - hy;
        var midA = this.a0 + (j + 0.5) * Math.PI / 3;
        var speed = 0.8 + Math.random() * 1.5;
        this._shards.push({
          x: hx,
          y: hy,
          vx: Math.cos(midA) * speed,
          vy: Math.sin(midA) * speed,
          v0x: 0,
          v0y: 0,
          v1x,
          v1y,
          v2x,
          v2y,
          rot: 0,
          rotV: (Math.random() - 0.5) * 0.12,
          color: 0xffffee,
          alpha: 0.6 + Math.random() * 0.3,
          life: 1,
          decay: 0.018 + Math.random() * 0.01
        });
      }
    }
    _updateShards() {
      for (var i = this._shards.length - 1; i >= 0; i--) {
        var s = this._shards[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.96;
        s.vy *= 0.96;
        s.rot += s.rotV;
        s.life -= s.decay;
        s.alpha = Math.max(0, s.alpha - s.decay * 0.6);
        var t = Math.min(1, s.life * 1.5);
        var wr = 0xff,
          wg = 0xee,
          wb = 0xee;
        var gr = 0x88,
          gg = 0x7a,
          gb = 0x68;
        var r = wr * t + gr * (1 - t) | 0;
        var g = wg * t + gg * (1 - t) | 0;
        var b = wb * t + gb * (1 - t) | 0;
        s.color = r << 16 | g << 8 | b;
        if (s.life <= 0 || s.alpha <= 0) {
          this._shards.splice(i, 1);
        }
      }
    }
    destroy() {
      this.container.destroy({
        children: true
      });
    }
  }

  // weaponRenderer.js
  class WeaponRenderer {
    constructor(game) {
      this.game = game;
      this.weaponSprite = null;
      this.currentWeapon = null;

      // CHANGED: Add to player container instead of app stage
      // This ensures proper camera transformation
      this.container = new PIXI.Container();
      this.game.renderer.playerContainer.addChild(this.container); // Changed this line

      this.game.player.inventory.onEquipmentChange(() => this.updateWeapon());
      this.updateWeapon();
    }
    updateWeapon() {
      var equippedItem = this.game.player.inventory.getEquippedItem();

      // Unequipped or wrong type → remove sprite
      if (!equippedItem || equippedItem.type !== "ranged") {
        this._removeWeaponSprite();
        this.currentWeapon = null;
        return;
      }

      // Same weapon → just reposition
      if (this.currentWeapon && this.currentWeapon.id === equippedItem.id) {
        this.updatePosition();
        return;
      }

      // Remove old sprite
      this._removeWeaponSprite();
      var texture = loadTexture(equippedItem.weaponTexture);
      if (!texture) {
        console.warn("[WeaponRenderer] Missing texture for ".concat(equippedItem.id));
        return;
      }
      onTextureReady(texture, readyTexture => {
        var _this$game$player$inv;
        if (((_this$game$player$inv = this.game.player.inventory.getEquippedItem()) === null || _this$game$player$inv === void 0 ? void 0 : _this$game$player$inv.id) !== equippedItem.id) {
          return;
        }
        this._createWeaponSprite(readyTexture, equippedItem);
      });
    }
    _createWeaponSprite(texture, equippedItem) {
      this.weaponSprite = new PIXI.Sprite(texture);
      this.weaponSprite.anchor.set(0.5);

      // Scaling
      if (equippedItem.weaponScale) {
        this.weaponSprite.scale.set(equippedItem.weaponScale);
      } else {
        var maxSize = Math.max(this.weaponSprite.width, this.weaponSprite.height);
        var scale = Config.TILE.HEIGHT * 1.5 / maxSize;
        this.weaponSprite.scale.set(scale);
      }
      this.weaponSprite.texture.source.scaleMode = 'nearest';
      this.container.addChild(this.weaponSprite);
      this.currentWeapon = equippedItem;
      this.updatePosition();
    }
    _removeWeaponSprite() {
      if (!this.weaponSprite) return;

      // Never destroy cached textures — only destroy the sprite
      this.weaponSprite.destroy({
        children: true,
        texture: false
      });
      this.container.removeChild(this.weaponSprite);
      this.weaponSprite = null;
    }
    updatePosition() {
      if (!this.weaponSprite || !this.currentWeapon) return;

      // CHANGED: Position relative to player center (0,0 in player container)
      // The player container is already centered by IsometricRenderer
      var playerScreenX = 0;
      var playerScreenY = Config.CAMERA.OFFSET_Y / Config.CAMERA.ZOOM; // Adjust for camera offset

      var mouseX = this.game.player.mouseScreen.x;
      var mouseY = this.game.player.mouseScreen.y;
      var angle = Math.atan2(mouseY, mouseX);
      var distance = this.currentWeapon.type === "ranged" ? 15 : 20;
      var offsetX = Math.cos(angle) * distance;
      var offsetY = Math.sin(angle) * distance;
      this.weaponSprite.position.set(playerScreenX + offsetX, playerScreenY + offsetY);
      this.weaponSprite.rotation = angle;
      var weaponScale = this.currentWeapon.weaponScale || 1.5;
      this.weaponSprite.scale.set(weaponScale);
    }
    update() {
      if (this.weaponSprite && this.currentWeapon) {
        this.updatePosition();
      }
    }
  }

  // daynightCycle.js
  // Lightweight DayNightCycle for PIXI - piecewise-linear (precomputed table) RGB multipliers + intensity overlay
  // Usage: import { DayNightCycle } from './daynightCycle.js';
  // In Game constructor: this.dayNight = new DayNightCycle(this, { dayLength: 600, tableSteps: 360 });
  // In gameLoop ticker callback: this.dayNight.step(delta);

  class DayNightCycle {
    constructor(game) {
      var _opts$dayLength, _opts$tableSteps;
      var opts = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
      this.game = game;
      this.app = game.app; // PIXI.Application
      this.dayLength = (_opts$dayLength = opts.dayLength) !== null && _opts$dayLength !== void 0 ? _opts$dayLength : 600; // seconds per full day
      this.steps = (_opts$tableSteps = opts.tableSteps) !== null && _opts$tableSteps !== void 0 ? _opts$tableSteps : 360; // precomputed table size (no per-frame lerp required)

      // Internal time in seconds
      this.time = 0;

      // Cumulative in-game clock (seconds, monotonic — never wraps). Crops read
      // this as "now" so they grow regardless of proximity and advance when the
      // clock is nudged (N/M hour shifts).
      this.totalTime = 0;

      // For tracking in-game time display
      this.lastDisplayedSecond = -1;

      // Build keyframes (time fraction 0..1):
      //   rgb/alpha   → multiply overlay (darkens, good for night)
      //   screenRGB/screenAlpha → screen overlay (brightens, good for golden hours)
      // Night: multiply only (cool blue). Dawn/dusk: screen only (warm gold).
      // Transitions: both partially active, natural crossfade.
      this.keyframes = [
      // ===== NIGHT: deep blue multiply only =====
      {
        t: 0.000,
        rgb: [0.48, 0.55, 1.10],
        alpha: 0.70,
        screenRGB: [1, 1, 1],
        screenAlpha: 0.00,
        bg: 0x030610
      }, {
        t: 0.083,
        rgb: [0.48, 0.55, 1.10],
        alpha: 0.70,
        screenRGB: [1, 1, 1],
        screenAlpha: 0.00,
        bg: 0x030610
      }, {
        t: 0.150,
        rgb: [0.50, 0.55, 1.08],
        alpha: 0.60,
        screenRGB: [1, 1, 1],
        screenAlpha: 0.00,
        bg: 0x060a18
      }, {
        t: 0.180,
        rgb: [0.55, 0.58, 1.02],
        alpha: 0.45,
        screenRGB: [1, 1, 1],
        screenAlpha: 0.00,
        bg: 0x0a1020
      },
      // ===== DAWN GAP: multiply fades to 0, screen stays off =====
      {
        t: 0.195,
        rgb: [0.68, 0.66, 0.95],
        alpha: 0.15,
        screenRGB: [1, 1, 1],
        screenAlpha: 0.00,
        bg: 0x1a1a2a
      }, {
        t: 0.207,
        rgb: [0.90, 0.85, 0.88],
        alpha: 0.00,
        screenRGB: [1, 1, 1],
        screenAlpha: 0.00,
        bg: 0x2a2835
      },
      // ===== GOLDEN DAWN: screen overlay, deep amber =====
      {
        t: 0.215,
        rgb: [1.00, 0.98, 0.95],
        alpha: 0.00,
        screenRGB: [1.00, 0.55, 0.15],
        screenAlpha: 0.14,
        bg: 0x271610
      }, {
        t: 0.229,
        rgb: [1.00, 0.98, 0.95],
        alpha: 0.00,
        screenRGB: [1.00, 0.50, 0.12],
        screenAlpha: 0.20,
        bg: 0x3a2014
      }, {
        t: 0.250,
        rgb: [1.00, 1.00, 0.98],
        alpha: 0.00,
        screenRGB: [1.00, 0.60, 0.25],
        screenAlpha: 0.14,
        bg: 0x24180e
      }, {
        t: 0.280,
        rgb: [1.00, 1.00, 1.00],
        alpha: 0.00,
        screenRGB: [1.00, 0.85, 0.60],
        screenAlpha: 0.03,
        bg: 0x141210
      },
      // ===== DAY: nothing =====
      {
        t: 0.310,
        rgb: [1.00, 1.00, 1.00],
        alpha: 0.00,
        screenRGB: [1, 1, 1],
        screenAlpha: 0.00,
        bg: 0x0d0b08
      }, {
        t: 0.333,
        rgb: [1.00, 1.00, 1.00],
        alpha: 0.00,
        screenRGB: [1, 1, 1],
        screenAlpha: 0.00,
        bg: 0x0d0b08
      }, {
        t: 0.667,
        rgb: [1.00, 1.00, 1.00],
        alpha: 0.00,
        screenRGB: [1, 1, 1],
        screenAlpha: 0.00,
        bg: 0x0d0b08
      },
      // ===== GOLDEN DUSK: screen overlay =====
      {
        t: 0.700,
        rgb: [1.00, 1.00, 1.00],
        alpha: 0.00,
        screenRGB: [1.00, 0.85, 0.60],
        screenAlpha: 0.03,
        bg: 0x16120d
      }, {
        t: 0.720,
        rgb: [1.00, 0.98, 0.95],
        alpha: 0.00,
        screenRGB: [1.00, 0.55, 0.15],
        screenAlpha: 0.15,
        bg: 0x2a1c12
      }, {
        t: 0.750,
        rgb: [1.00, 0.98, 0.95],
        alpha: 0.00,
        screenRGB: [1.00, 0.48, 0.10],
        screenAlpha: 0.20,
        bg: 0x2a190e
      }, {
        t: 0.770,
        rgb: [0.98, 0.95, 0.95],
        alpha: 0.00,
        screenRGB: [0.85, 0.55, 0.25],
        screenAlpha: 0.06,
        bg: 0x1e1410
      },
      // ===== DUSK GAP: screen fades, multiply still off =====
      {
        t: 0.785,
        rgb: [0.95, 0.90, 0.92],
        alpha: 0.00,
        screenRGB: [1, 1, 1],
        screenAlpha: 0.00,
        bg: 0x191418
      },
      // ===== NIGHT: multiply returns =====
      {
        t: 0.795,
        rgb: [0.80, 0.72, 0.92],
        alpha: 0.25,
        screenRGB: [1, 1, 1],
        screenAlpha: 0.00,
        bg: 0x1e1230
      }, {
        t: 0.833,
        rgb: [0.58, 0.62, 1.05],
        alpha: 0.55,
        screenRGB: [1, 1, 1],
        screenAlpha: 0.00,
        bg: 0x0e0a22
      }, {
        t: 0.875,
        rgb: [0.48, 0.55, 1.10],
        alpha: 0.65,
        screenRGB: [1, 1, 1],
        screenAlpha: 0.00,
        bg: 0x050812
      }, {
        t: 0.958,
        rgb: [0.48, 0.55, 1.10],
        alpha: 0.70,
        screenRGB: [1, 1, 1],
        screenAlpha: 0.00,
        bg: 0x030610
      }, {
        t: 1.000,
        rgb: [0.48, 0.55, 1.10],
        alpha: 0.70,
        screenRGB: [1, 1, 1],
        screenAlpha: 0.00,
        bg: 0x030610
      }];

      // Precompute table of length this.steps containing {r,g,b,alpha,bg}
      this.table = new Array(this.steps);
      this._buildTable();

      // Current sampled value
      this.current = {
        r: 1,
        g: 1,
        b: 1,
        alpha: 0,
        sr: 1,
        sg: 1,
        sb: 1,
        screenAlpha: 0,
        bg: 0xffffff
      };

      // Create full-screen multiply overlay sprite (darkens, used at night)
      this.overlay = new PIXI.Sprite(PIXI.Texture.WHITE);
      this.overlay.anchor.set(0, 0);
      this.overlay.width = this.app.renderer.width;
      this.overlay.height = this.app.renderer.height;
      this.overlay.blendMode = 'multiply';
      this.overlay.zIndex = 50;
      this.overlay.interactive = false;
      this.overlay.renderable = true;
      this.overlay.autoResize = false;

      // Create full-screen screen overlay sprite (brightens, used at dawn/dusk golden hours)
      this.screenOverlay = new PIXI.Sprite(PIXI.Texture.WHITE);
      this.screenOverlay.anchor.set(0, 0);
      this.screenOverlay.width = this.app.renderer.width;
      this.screenOverlay.height = this.app.renderer.height;
      this.screenOverlay.blendMode = 'screen';
      this.screenOverlay.zIndex = 51; // above multiply overlay
      this.screenOverlay.interactive = false;
      this.screenOverlay.renderable = true;
      this.screenOverlay.autoResize = false;

      // Place overlays above regular world rendering
      this.app.stage.addChild(this.overlay);
      this.app.stage.addChild(this.screenOverlay);

      // Listen for resize to keep overlays covering screen
      window.addEventListener('resize', () => this._onResize());

      // initialisely sample
      this._sampleAndApply(0);
    }
    _onResize() {
      this.overlay.width = this.app.renderer.width;
      this.overlay.height = this.app.renderer.height;
      this.screenOverlay.width = this.app.renderer.width;
      this.screenOverlay.height = this.app.renderer.height;
    }
    _lerp(a, b, t) {
      return a + (b - a) * t;
    }
    _buildTable() {
      // For each table index compute time fraction and find which keyframe segment it lies in,
      // then linearly interpolate rgb + alpha + bg across that segment (cheap, done once)
      for (var i = 0; i < this.steps; i++) {
        var tf = i / this.steps; // fraction 0..(1-1/steps)
        // find segment
        var a = this.keyframes[0];
        var b = null;
        for (var k = 1; k < this.keyframes.length; k++) {
          if (tf <= this.keyframes[k].t) {
            b = this.keyframes[k];
            break;
          }
          a = this.keyframes[k];
        }
        if (!b) {
          b = this.keyframes[this.keyframes.length - 1];
        }
        var segT = (tf - a.t) / (b.t - a.t || 1);
        var r = this._lerp(a.rgb[0], b.rgb[0], segT);
        var g = this._lerp(a.rgb[1], b.rgb[1], segT);
        var bl = this._lerp(a.rgb[2], b.rgb[2], segT);
        var alpha = this._lerp(a.alpha, b.alpha, segT);
        var sr = this._lerp(a.screenRGB[0], b.screenRGB[0], segT);
        var sg = this._lerp(a.screenRGB[1], b.screenRGB[1], segT);
        var sb = this._lerp(a.screenRGB[2], b.screenRGB[2], segT);
        var screenAlpha = this._lerp(a.screenAlpha, b.screenAlpha, segT);
        // background color we interpolate as integer RGB channels
        var a_bg = a.bg;
        var b_bg = b.bg;
        var aR = a_bg >> 16 & 0xff,
          aG = a_bg >> 8 & 0xff,
          aB = a_bg & 0xff;
        var bR = b_bg >> 16 & 0xff,
          bG = b_bg >> 8 & 0xff,
          bB = b_bg & 0xff;
        var outR = Math.round(this._lerp(aR, bR, segT));
        var outG = Math.round(this._lerp(aG, bG, segT));
        var outB = Math.round(this._lerp(aB, bB, segT));
        var bgInt = outR << 16 | outG << 8 | outB;
        this.table[i] = {
          r,
          g,
          b: bl,
          alpha,
          sr,
          sg,
          sb,
          screenAlpha,
          bg: bgInt
        };
      }
    }
    _sampleAndApply(stepIndex) {
      var e = this.table[stepIndex % this.steps];
      this.current.r = e.r;
      this.current.g = e.g;
      this.current.b = e.b;
      this.current.alpha = e.alpha;
      this.current.sr = e.sr;
      this.current.sg = e.sg;
      this.current.sb = e.sb;
      this.current.screenAlpha = e.screenAlpha;
      this.current.bg = e.bg;

      // Apply multiply overlay (night darkness)
      var mulHex = (Math.round(e.r * 255) & 0xff) << 16 | (Math.round(e.g * 255) & 0xff) << 8 | Math.round(e.b * 255) & 0xff;
      this.overlay.tint = mulHex;
      this.overlay.alpha = e.alpha;
      // Full-viewport fill-rate guard: these are full-screen multiply/screen
      // quads, and for the ~35% of the day at alpha 0 (midday) submitting them
      // paints two transparent quads over the whole world for nothing. renderable
      // = false makes PIXI skip the GPU work entirely; _sampleAndApply runs every
      // frame so they snap back on the instant alpha rises.
      this.overlay.renderable = e.alpha > 0.001;

      // Apply screen overlay (golden hour glow)
      var scrHex = (Math.round(e.sr * 255) & 0xff) << 16 | (Math.round(e.sg * 255) & 0xff) << 8 | Math.round(e.sb * 255) & 0xff;
      this.screenOverlay.tint = scrHex;
      this.screenOverlay.alpha = e.screenAlpha;
      this.screenOverlay.renderable = e.screenAlpha > 0.001;

      // Update renderer background to match sky tint (subtle). Win 30 (audit
      // 3.8): only write it when the tint actually changed — the old code set
      // renderer.backgroundColor every frame.
      if (this.app.renderer.backgroundColor !== e.bg) this.app.renderer.backgroundColor = e.bg;
    }

    // Helper method to format time for display
    _formatTime() {
      // Calculate hours and minutes based on day progress
      var dayProgress = this.time / this.dayLength;
      var totalMinutes = 24 * 60 * dayProgress;
      var hours = Math.floor(totalMinutes / 60) % 24;
      var minutes = Math.floor(totalMinutes % 60);

      // Determine period (AM/PM)
      var period = hours >= 12 ? 'PM' : 'AM';
      var displayHours = hours % 12 || 12; // Convert 0 to 12 for 12-hour format

      return "".concat(displayHours.toString().padStart(2, '0'), ":").concat(minutes.toString().padStart(2, '0'), " ").concat(period);
    }
    step(delta) {
      // delta is tick delta (frames) from PIXI.ticker; convert to seconds using ticker.deltaMS
      var dt = this.game.app.ticker.deltaMS / 1000 * (delta || 1);
      this.time = (this.time + dt) % this.dayLength;
      this.totalTime += dt; // crop clock — monotonic in-game seconds
      var dayProgress = this.time / this.dayLength; // 0..1
      var idx = Math.floor(dayProgress * this.steps) % this.steps;
      this._sampleAndApply(idx);

      // Display time in console every in-game second
      var currentSecond = Math.floor(this.time);
      if (currentSecond !== this.lastDisplayedSecond) {
        this.lastDisplayedSecond = currentSecond;
        //console.log(`Game Time: ${this._formatTime()}`);
      }
    }

    // Utility to get current values for shader or other systems
    getCurrentMultiplier() {
      return {
        r: this.current.r,
        g: this.current.g,
        b: this.current.b,
        alpha: this.current.alpha,
        sr: this.current.sr,
        sg: this.current.sg,
        sb: this.current.sb,
        screenAlpha: this.current.screenAlpha
      };
    }

    // optional: allow setting time of day programmatically (seconds)
    setTimeSeconds(sec) {
      this.time = (sec % this.dayLength + this.dayLength) % this.dayLength;
      var idx = Math.floor(this.time / this.dayLength * this.steps) % this.steps;
      this._sampleAndApply(idx);
    }
    shiftHours(n) {
      var hourSec = this.dayLength / 24;
      this.totalTime += hourSec * n; // advance the crop clock too (M3 debug)
      this.setTimeSeconds(this.time + hourSec * n);
    }
  }

  // ----------------------
  // PATCH for game.js (what to add)
  // 1) add import at top:
  //    import { DayNightCycle } from './daynightCycle.js';
  // 2) in Game.constructor after creating this.weaponRenderer:
  //    this.dayNight = new DayNightCycle(this, { dayLength: 600, tableSteps: 360 });
  // 3) in the ticker callback inside gameLoop (near other updates) call:
  //    this.dayNight.step(delta);
  // 4) optionally, to access current multipliers anywhere: this.dayNight.getCurrentMultiplier()
  // ----------------------

  // Notes & rationale:
  // - This avoids per-pixel shader math or heavy per-frame lerps: the table is precomputed once and sampled cheaply.
  // - The multiply overlay gives approximate per-channel multiplication so "orange things" change less under warm light.
  // - You can reduce tableSteps (e.g. 180) for even less memory. 360 is a good balance: 360 entries * small objects.
  // - If you have UI elements that you DON'T want tinted, render them in a separate container and add after overlay, or set overlay.parent to world container only.
  // - If you want even subtler per-hue responses per-object, you can use getCurrentMultiplier() to pass to specific shaders or multiply per-sprite tint in batches.

  // End of file

  // watermark.js — launch credit + cosmetic UI (splash, keybind toast, changelog).
  // The domain tripwire + hardening logic moved to src/guard.js (see there): the
  // game now requires window.__guardian / window.__guardRef at boot, and the main
  // bundle&rsquo;s integrity is verified by the guard. This file is purely presentational.

  // ------------------------------------------------------------- launch credit
  // One quiet lore line under the title on each boot, drawn at random. Mirrors
  // the redirect page's loading copy so the two stay in the same voice. Taking a
  // face-value-wisdom line and hiding a mechanical truth behind it — see it.
  var SPLASH_WORDS = ["entropy never stops, so neither can you", "keep your patience when suffering asks for it", "only one of you remembers the wrong turn", "seisen cuts neither too much nor too little", "matter is condensed soul given lasting form", "holding balance is harder than finding it", "soul condenses where density is made", "light settles where soul grows dense", "a wrong turn remembered need not be repeated", "the end can be refused quietly", "what is held together can still be moving", "the void is felt where soul grows sparse", "form follows the soul that holds it", "some wounds heal before they are forgotten", "patience is easier to keep than to recover", "equilibrium is kept not found", "condensing soul into density", "reversing entropy", "settling light into form", "holding soul and void in balance", "remembering what the soul already survived", "the second chance remembers what you cannot undo", "too much breaks what too little cannot hold", "a steady hand leaves room for balance", "the soul holds what the body cannot", "what survives the storm need not remain dark"];
  function _pickSplashWord() {
    return SPLASH_WORDS[Math.floor(Math.random() * SPLASH_WORDS.length)];
  }

  // Act-II soul veil wait lines: one is frozen into the ivory itself while the
  // gold intro recedes, so the hold reads as "still gathering", never as a dead
  // frame. Borrowed from the same lore voice as the intro words.
  var SOUL_WAIT_WORDS = ["so many ways to hold balance", "gathering what the ground remembers", "soul light condensing into a self", "unstilling the stillness, gently", "the air is learning your footstep", "every signal faint but on its way", "the veil is a lens, not a wall"];
  var _veilPhrase = "";
  function _pickWaitWord() {
    return SOUL_WAIT_WORDS[Math.floor(Math.random() * SOUL_WAIT_WORDS.length)];
  }

  // Tracks the active splash element so dismissSplash() can reach it.
  var _splashEl = null;
  // Whether the CSS animation has already finished before the game was ready.
  var _splashCssEnded = false;
  // Whether the game has already called dismissSplash() before CSS ended.
  var _dismissCalled = false;
  // Whether the splash fade-out (and thus the toast reveal) has begun.
  var _revealStarted = false;
  // The frozen Act-II phrase, painted directly onto the ivory canvas so the ink
  // that erases the veil takes the text with it — no DOM overlay to fade out.
  var _splashCanvas = null;
  function createSplash() {
    try {
      if (typeof document === "undefined") return;
      if (document.getElementById("equilibrium-splash")) return;
      var el = document.createElement("div");
      el.id = "equilibrium-splash";
      _splashEl = el;
      var title = document.createElement("div");
      title.className = "splash-title";
      title.textContent = "EQUILIBRIUM";
      var ornament = document.createElement("div");
      ornament.className = "splash-ornament";
      ornament.textContent = "\u25C8";
      var quote = document.createElement("div");
      quote.className = "splash-quote";
      quote.textContent = _pickSplashWord();
      var credit = document.createElement("div");
      credit.className = "splash-credit";
      credit.textContent = "made with care \xB7 by AIGsniper";
      el.appendChild(title);
      el.appendChild(ornament);
      el.appendChild(quote);
      el.appendChild(credit);
      for (var i = 0; i < 18; i++) {
        var mote = document.createElement("span");
        mote.className = "splash-mote";
        var size = 3 + Math.random() * 5;
        var curl = -28 + Math.random() * 56;
        var drift = -18 + Math.random() * 36;
        mote.style.width = size + "px";
        mote.style.height = size + "px";
        mote.style.setProperty("--curl", curl + "px");
        mote.style.setProperty("--drift", drift + "px");
        mote.style.left = 4 + Math.random() * 92 + "%";
        mote.style.top = 24 + Math.random() * 66 + "%";
        // Staggered negative delays so the infinite ember drift never
        // synchronises into a visible beat; duration jitter per mote.
        mote.style.animationDuration = 3.0 + Math.random() * 2.2 + "s";
        mote.style.animationDelay = (-Math.random() * 6).toFixed(2) + "s";
        el.appendChild(mote);
      }

      // Two counter-rotating conic "orbit arcs" tracing the emblem circle —
      // pure decorative motion so the veil keeps turning while booting.
      for (var _i = 0; _i < 2; _i++) {
        var orbit = document.createElement("span");
        orbit.className = "splash-orbit" + (_i === 1 ? " splash-orbit--reverse" : "");
        orbit.style.animationDelay = (_i === 1 ? -7 : 0) + "s";
        el.appendChild(orbit);
      }

      // ---- Act II: the soul veil -----------------------------------------
      // A bright spirit-white canvas waits over the dark while booting goes
      // on, with a frozen lore phrase painted into the ivory itself so the
      // hold never reads as dead. When the game is ready, the ink of the real
      // world blooms in: organic blotches seep and expand from the middle
      // (like eyes opening) and the ivory — phrase and all — dissolves. The
      // canvas is created now (invisible, opacity 0) so enterSoulVeil() only
      // has to flip classes.
      var soul = document.createElement("div");
      soul.className = "splash-soul";
      var canvas = document.createElement("canvas");
      canvas.className = "splash-canvas";
      _splashCanvas = canvas;
      soul.appendChild(canvas);
      _veilPhrase = _pickWaitWord();
      el.appendChild(soul);
      (document.body || document.documentElement).appendChild(el);

      // When the CSS intro animation ends the splash holds at opacity 1. If
      // the game still isn't ready we hand off to Act II (enterSoulVeil: the
      // gold recedes under an ivory soul light and the frozen phrase);
      // if the game was already ready, the burst happens immediately.
      // Guarded on e.target === el: the splash motes run their own shorter
      // animations and their animationend events bubble up to this element,
      // which would otherwise end the intro prematurely.
      el.addEventListener("animationend", e => {
        if (e.target !== el) return;
        _splashCssEnded = true;
        if (_dismissCalled) {
          // Game was already ready — burst out immediately.
          _doFadeOutSplash(el);
        } else {
          // Boot still in progress — soften into the soul veil while we wait.
          _enterSoulVeil(el);
        }
      });
    } catch (e) {
      // never let a cosmetic overlay block startup
    }
  }

  // Called by game.js once the game is fully initialised and the first frame is
  // about to render. If the CSS animation is already done, fades out right away;
  // otherwise sets a flag so animationend handles it.
  function dismissSplash() {
    try {
      _dismissCalled = true;
      if (_splashCssEnded && _splashEl) {
        _doFadeOutSplash(_splashEl);
      }
      // If CSS hasn't ended yet, the animationend handler will call
      // _doFadeOutSplash once it fires.
    } catch (e) {/* cosmetic — never block */}
  }

  // Final dismissal: the bright spirit-white canvas blooms the ink of the real
  // world in from the middle (organic blotches unseal the screen like eyes
  // opening), then the residue disperses into thick soul-mote discs drifting
  // upward, until the veil is fully transparent and gets removed. Nothing flies
  // outward.
  function _doFadeOutSplash(el) {
    try {
      if (!el || !el.parentNode) return;
      _revealStarted = true;
      // The ivory is about to be painted fully opaque by reveal.start(), so
      // the splash can go see-through immediately and the backdrop can drop:
      // there is nothing to flash — the white seals the game before the ink
      // starts erasing, revealing it through the blotches.
      el.classList.add("splash-veil");
      el.classList.add("splash-open");
      // Snap the ivory to full opacity (no 1.3s fade) so the game is sealed
      // the instant the reveal begins, not slowly exposed beneath it.
      var soul = _splashCanvas && _splashCanvas.parentNode;
      if (soul) {
        soul.style.transition = "none";
        soul.style.opacity = "1";
      }
      var canvas = _splashCanvas;
      var reveal = null;
      if (canvas) {
        reveal = new _InkBloomReveal(canvas);
        reveal.start();
      }
      _maybeRevealToast();
      _maybeShowGuardianInterception();
      // The cascade takes ~6.4s: from a single slow droplet, pooling, then
      // a voluminous pour soaking outward and the ivory dissolving. Remove
      // just after it finishes.
      window.setTimeout(() => {
        if (reveal) reveal.finish();
        if (el.parentNode) el.parentNode.removeChild(el);
        _splashEl = null;
        _splashCanvas = null;
      }, 6400);
    } catch (e) {/* cosmetic */}
  }
  function _paintVeilIvory(canvas) {
    try {
      if (!canvas) return;
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      var w = window.innerWidth;
      var h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      var ctx = canvas.getContext("2d");
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, "#fffffd");
      g.addColorStop(0.55, "#fffaf0");
      g.addColorStop(1, "#efe9dd");
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      var v = ctx.createRadialGradient(w / 2, h * 0.42, Math.min(w, h) * 0.1, w / 2, h / 2, Math.max(w, h) * 0.72);
      v.addColorStop(0, "rgba(255,255,255,0)");
      v.addColorStop(1, "rgba(150,134,104,0.10)");
      ctx.fillStyle = v;
      ctx.fillRect(0, 0, w, h);
      _paintVeilPhrase(ctx, w, h);
    } catch (e) {/* cosmetic */}
  }

  // The frozen wait phrase, painted into the ivory itself so the ink that erases
  // the veil dissolves the text along with the white — no DOM layer to fade.
  function _paintVeilPhrase(ctx, w, h) {
    try {
      var phrase = _veilPhrase || "";
      if (!phrase) return;
      var fontSize = Math.min(16, Math.max(13, w * 0.019));
      var maxW = Math.min(560, w * 0.84);
      ctx.save();
      ctx.globalCompositeOperation = "source-over";
      ctx.font = "italic " + fontSize + "px 'Palatino Linotype', 'Book Antiqua', Georgia, 'Times New Roman', serif";
      ctx.letterSpacing = fontSize * 0.1 + "px";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "rgba(92, 78, 60, 0.72)";
      ctx.shadowColor = "rgba(255, 252, 240, 0.8)";
      ctx.shadowBlur = 10;
      var words = phrase.split(/\s+/);
      var lines = [];
      var line = "";
      for (var i = 0; i < words.length; i++) {
        var cand = line ? line + " " + words[i] : words[i];
        if (ctx.measureText(cand).width <= maxW) {
          line = cand;
        } else {
          if (line) lines.push(line);
          line = words[i];
        }
      }
      if (line) lines.push(line);
      var lineHeight = fontSize * 1.5;
      var startY = h * 0.4 - (lines.length - 1) * lineHeight / 2;
      lines.forEach((ln, i) => {
        ctx.fillText(ln, w / 2, startY + i * lineHeight);
      });
      ctx.restore();
    } catch (e) {/* cosmetic */}
  }

  // Act II entry: the whole screen turns to bright spirit-white ivory carrying
  // the frozen phrase; the gold recedes through the now-transparent splash. The
  // ink of the real world blooms onto this white later, on dismissSplash().
  function _enterSoulVeil(el) {
    try {
      if (!el || !el.parentNode) return;
      _paintVeilIvory(_splashCanvas);
      el.classList.add("splash-veil");
      // Make the splash itself see-through ONLY once the ivory has fully
      // faded in (the soul canvas transitions over 1.3s). Dropping the dark
      // backdrop earlier would flash the live world through the translucent
      // white — the canvas is what actually masks the game.
      window.setTimeout(() => {
        if (el && el.parentNode) el.classList.add("splash-open");
      }, 1400);
    } catch (e) {/* cosmetic */}
  }

  // ---------------------------------------------------------------- ink reveal
  // The bright spirit-white veil becomes the canvas; "ink" here is the dark real
  // world pouring in. Organic ink blooms (multi-seeded, wobbling, slowly
  // expanding from the middle — like eyes opening) erase the ivory with
  // destination-out, so the live game glows through beneath. The remaining ivory
  // then dissolves evenly toward transparency, until the veil is fully clear.
  class _InkBloomReveal {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this._w = 0;
      this._h = 0;
      this._seeds = [];
      this._t0 = 0;
      this._startT = 0;
      this._running = false;
    }

    // Paint the bright spirit-white ivory veil and lay out the ink seeds.
    start() {
      try {
        this._startT = performance.now();
        this._t0 = this._startT;
        _paintVeilIvory(this.canvas);
        this._w = window.innerWidth;
        this._h = window.innerHeight;
        this._buildSeeds();
        this._running = true;
        var loop = now => {
          if (!this._running) return;
          var dt = Math.min(0.05, Math.max(0.001, (now - this._t0) / 1000));
          this._t0 = now;
          this._step(dt);
          requestAnimationFrame(loop);
        };
        requestAnimationFrame(loop);
      } catch (e) {/* cosmetic */}
    }

    // Drop the overlay without waiting for the animation to finish.
    finish() {
      this._stopLoop();
      var p = this.canvas && this.canvas.parentNode;
      if (p) p.removeChild(this.canvas);
    }
    _stopLoop() {
      this._running = false;
    }

    // Ink droplets. The first is a small slow seed that seeps near the middle;
    // a few more settle in one at a time; then the rest arrive varied (bigger
    // and faster or small and lazy, at random) so the pour feels voluminous and
    // cascading. Every droplet gets a DIFFERENT irregular outline (fixed random
    // bell harmonics + ellipse stretch/tilt) plus its own fixed drips, so no
    // droplet looks like the previous one or like a template circle.
    _buildSeeds() {
      var w = this._w;
      var h = this._h;
      var cx = w / 2;
      var cy = h * 0.45;
      var span = Math.max(w, h);
      this._seeds = [];
      var count = 14;
      for (var i = 0; i < count; i++) {
        // ---- arc: a slow purposeful trickle that explodes into pace -----
        // Bands: 0 = first single lead droplet (near centre, small, soaks
        // out slowly), then a trickle of small blotches one by one, then a
        // build of medium stains, then a surge of big fast ones, then
        // wide fillers that swallow the edges. Total reveal stays ~6s.
        var maxR = void 0,
          dur = void 0,
          ringScale = void 0;
        if (i === 0) {
          maxR = (0.10 + Math.random() * 0.06) * span;
          dur = 2.6 + Math.random() * 0.8;
          ringScale = 0.06 + Math.random() * 0.10;
        } else if (i < 4) {
          maxR = (0.14 + Math.random() * 0.10) * span;
          dur = 2.4 + Math.random() * 0.6;
          ringScale = 0.16 + Math.random() * 0.16;
        } else if (i < 8) {
          maxR = (0.24 + Math.random() * 0.14) * span;
          dur = 1.9 + Math.random() * 0.7;
          ringScale = 0.30 + Math.random() * 0.20;
        } else if (i < 12) {
          maxR = (0.40 + Math.random() * 0.16) * span;
          dur = 1.5 + Math.random() * 0.5;
          ringScale = 0.42 + Math.random() * 0.22;
        } else {
          maxR = (0.55 + Math.random() * 0.22) * span;
          dur = 1.2 + Math.random() * 0.4;
          ringScale = 0.55 + Math.random() * 0.30;
        }
        var start = void 0;
        if (i === 0) start = -0.06 + Math.random() * 0.08;else if (i < 4) start = 0.32 + Math.random() * 0.45;else if (i < 8) start = 0.72 + Math.random() * 0.70;else if (i < 12) start = 1.20 + Math.random() * 0.75;else start = 1.80 + Math.random() * 0.80;

        // position: cluster loosely around the middle but never symmetric
        var ring = Math.pow(Math.random(), 1.4) * ringScale;
        var angle = Math.random() * Math.PI * 2;
        var jx = (Math.random() - 0.5) * Math.min(w * 0.22, h * 0.30);
        var jy = (Math.random() - 0.5) * Math.min(w * 0.14, h * 0.20);
        var startX = cx + Math.cos(angle) * ring * span + jx;
        var startY = cy + Math.sin(angle) * ring * span * 0.7 + jy;

        // fixed, per-droplet irregular outline: 2-4 harmonic lobes plus an
        // ellipse stretch/tilt, so it reads as ink pushed by currents.
        var harmonics = [];
        var nLobes = 2 + Math.floor(Math.random() * 3);
        for (var L = 0; L < nLobes; L++) {
          harmonics.push({
            k: 2 + Math.floor(Math.random() * 4),
            a: 0.05 + Math.random() * 0.14,
            p: Math.random() * Math.PI * 2
          });
        }
        // fixed drips that leak off the rim as the stain widens
        var nDrips = 2 + Math.floor(Math.random() * 4);
        var drips = [];
        for (var D = 0; D < nDrips; D++) {
          drips.push({
            ang: Math.random() * Math.PI * 2,
            // how far out beyond the edge the drip lands
            out: 1.05 + Math.random() * 0.25,
            siz: 0.05 + Math.random() * 0.13,
            // drip pushes outward as p grows (faster for far drips)
            drift: 0.25 + Math.random() * 0.75
          });
        }

        // Fixed per-point jitter (NOT re-rolled each frame) so the outline
        // keeps its organic lumpiness without shimmering like paper.
        var N = 46;
        var jit = [];
        for (var J = 0; J <= N; J++) jit.push(0.94 + Math.random() * 0.12);
        this._seeds.push({
          cx: startX,
          cy: startY,
          maxR,
          dur,
          growthPow: 1.1 + Math.random() * 1.2,
          start,
          harmonics,
          drips,
          jit,
          // ellipse stretch + tilt makes each droplet unique
          aspectX: 0.75 + Math.random() * 0.5,
          aspectY: 0.75 + Math.random() * 0.5,
          tilt: Math.random() * Math.PI
        });
      }
    }

    // Erase ivory through one growing organic stain. The silhouette is a fixed
    // lumpy contour (per-seed harmonics + stretch/tilt) plus fixed drips that
    // ooze outward. The leading edge is a soft feathered radial gradient that
    // eats the ivory faintly and progressively, so the front reads as ink
    // seeping into soaked paper — never a hard disk cutting through.
    _eraseBlob(cx, cy, r, seed) {
      var ctx = this.ctx;
      var cos = Math.cos;
      var sin = Math.sin;
      var H = seed.harmonics;
      var tilt = seed.tilt;
      var ax = seed.aspectX;
      var ay = seed.aspectY;
      var jit = seed.jit;
      var N = 46;
      ctx.globalCompositeOperation = "destination-out";

      // Build the lumpy radial contour path. GROWTH_PAD pushes the rim
      // slightly beyond the feathered core so the soft edge has room to
      // feather at full radius instead of clipping against an opaque edge.
      var path = rr => {
        ctx.beginPath();
        for (var i = 0; i <= N; i++) {
          var t = i / N * Math.PI * 2;
          var f = 1;
          for (var L = 0; L < H.length; L++) {
            f += H[L].a * cos(H[L].k * t + H[L].p);
          }
          f = Math.max(0.35, f);
          var rad = rr * f * jit[i];
          var ex = cos(t) * rad * ax;
          var ey = sin(t) * rad * ay;
          var px = cx + ex * cos(tilt) - ey * sin(tilt);
          var py = cy + ex * sin(tilt) + ey * cos(tilt);
          if (i === 0) ctx.moveTo(px, py);else ctx.lineTo(px, py);
        }
        ctx.closePath();
      };

      // ---- the main stain body: feathered radial core ---------------------
      // Inner radius fills firmly (fully erasing ivory); only the outer rim
      // is a soft gradient band that partially erases, so the boundary stays
      // soft without the whole stain reading as a watery blur.
      var g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
      g.addColorStop(0, "rgba(0,0,0,0.98)");
      g.addColorStop(0.45, "rgba(0,0,0,0.85)");
      g.addColorStop(0.75, "rgba(0,0,0,0.45)");
      g.addColorStop(1, "rgba(0,0,0,0.05)");
      path(r);
      ctx.fillStyle = g;
      ctx.fill();

      // ---- drips: soft blotches beyond the rim that swell and fade -------
      for (var D = 0; D < seed.drips.length; D++) {
        var dp = seed.drips[D];
        var a = dp.ang;
        var extend = 1 + dp.drift * (r > 0 ? Math.min(1, r / 60) : 0);
        var drad = r * dp.out * extend;
        var sx = cx + cos(a) * drad;
        var sy = cy + sin(a) * drad;
        var s = r * dp.siz;
        if (s < 2) continue;
        var dg = ctx.createRadialGradient(sx, sy, 0, sx, sy, s);
        dg.addColorStop(0, "rgba(0,0,0,0.5)");
        dg.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = dg;
        ctx.fill();
      }
    }
    _step(dt) {
      var ctx = this.ctx;
      var w = this._w;
      var h = this._h;
      var tNow = performance.now();
      var elapsed = (tNow - this._startT) / 1000;

      // ---- 1. ink blooms: droplets pouring over the ivory, each to its own
      //      schedule, from one slowcessing seed to a cascading flow -------
      this._seeds.forEach(s => {
        var age = elapsed - s.start;
        var p = Math.min(1, Math.max(0, age / s.dur));
        if (p <= 0) return;
        // smoothstep: even symmetric spread — no sudden snap at the end,
        // no stampede at the start; each stain just soaks outward.
        var ss = p * p * (3 - 2 * p);
        // mild per-seed pace variation so stains settle at different times
        var e = Math.min(1, ss * (0.92 + 0.16 * (s.growthPow - 1)));
        var r = e * s.maxR;
        if (r < 2) return;
        this._eraseBlob(s.cx, s.cy, r, s);
      });

      // ---- 3. dissolve the residue ivory toward transparency ----
      // Start earlier and ramp harder in the tail so the corner ivory — which
      // no single blotch reaches — clears before the splash is removed,
      // instead of clinging faintly at the edges.
      var globalP = Math.min(1, Math.max(0, elapsed / 6.0));
      if (globalP > 0.35) {
        var layerFade = 0.04 + 0.13 * (globalP - 0.35);
        ctx.globalCompositeOperation = "destination-out";
        ctx.fillStyle = "rgba(0,0,0,1)";
        ctx.globalAlpha = layerFade;
        ctx.fillRect(0, 0, w, h);
        ctx.globalAlpha = 1;
      }

      // finished when fully transparent
      if (globalP >= 1) this._stopLoop();
    }
  }

  // Reference kept so showKeybindToast() can inject it at the right moment.
  var _keybindToastEl = null;
  function createKeybindToast() {
    try {
      if (typeof document === "undefined") return;
      if (document.getElementById("equilibrium-keybind-toast")) return;
      var el = document.createElement("div");
      el.id = "equilibrium-keybind-toast";
      el.className = "pearl-bracket-frame";
      // Start invisible; showKeybindToast() triggers the CSS animation by
      // adding the active class, timed to match when the game is ready.
      el.style.opacity = "0";
      el.style.pointerEvents = "none";
      _keybindToastEl = el;
      var title = document.createElement("div");
      title.className = "keybind-toast-title";
      title.textContent = "Dev keybinds";
      el.appendChild(title);
      var rows = [["WASD / Arrows", "move"], ["Mouse", "hover tiles · click to interact / place"], ["Q / E / F", "quick / heavy / thrust"], ["Shift", "dash"], ["R", "heal"], ["X", "interact (alt)"], ["V", "hand craft"], ["P / click tile", "place structure"], ["Right-click slot", "drop item"], ["C", "changelog"], ["Space", "hold time"], ["T / N / M", "stress_test / -1 / +1 hour"], ["F1 / F2", "soul / self damage"], ["G / H", "void volume"], ["J / K", "void purity / debug"]];
      for (var i = 0; i < rows.length; i++) {
        var row = document.createElement("div");
        row.className = "keybind-toast-row";
        var key = document.createElement("span");
        key.className = "keybind-toast-key";
        key.textContent = rows[i][0];
        var action = document.createElement("span");
        action.className = "keybind-toast-action";
        action.textContent = rows[i][1];
        row.appendChild(key);
        row.appendChild(action);
        el.appendChild(row);
      }
      (document.body || document.documentElement).appendChild(el);
    } catch (e) {
      // never let a cosmetic dev helper block startup
    }
  }

  // Called by game.js together with dismissSplash() once the game is ready.
  // In the common case the splash veil is already fading (or about to), so this
  // just starts the keybind toast life animation. If the boot finished before the
  // splash intro did (rare fast path), the toast stays hidden until the splash
  // fade-out actually begins — otherwise it would silently burn its animation
  // window underneath the still-opaque splash overlay.
  var _toastPending = false;
  function showKeybindToast() {
    try {
      _toastPending = true;
      _maybeRevealToast();
    } catch (e) {/* cosmetic */}
  }
  function _maybeRevealToast() {
    try {
      if (!_toastPending || !_revealStarted) return;
      _toastPending = false;
      var el = _keybindToastEl;
      if (!el) return;
      el.style.opacity = "";
      el.style.pointerEvents = "";
      el.classList.add("keybind-toast-active");
      window.setTimeout(() => {
        if (el.parentNode) el.parentNode.removeChild(el);
        _keybindToastEl = null;
      }, 14400);
    } catch (e) {/* cosmetic */}
  }

  // --- Guardian interception ----------------------------------------------
  // If the boot guardian refuses the session, the game behind the splash is a
  // sabotaged black canvas. Instead of leaving that dead void, show the same
  // pearl soul-essence frame as the keybind toast, resting on the black, with a
  // closed-loop shimmer so it reads as alive (never as a frozen error screen).

  var _guardianBlocked = false;
  var _guardianInterceptionEl = null;
  function showGuardianInterception() {
    try {
      _guardianBlocked = true;
      if (typeof document === "undefined") return;
      if (document.getElementById("equilibrium-guardian-interception")) return;
      var el = document.createElement("div");
      el.id = "equilibrium-guardian-interception";
      el.className = "pearl-bracket-frame";
      el.style.opacity = "0";
      el.style.pointerEvents = "none";
      _guardianInterceptionEl = el;
      var title = document.createElement("div");
      title.className = "keybind-toast-title";
      title.textContent = "alert";
      el.appendChild(title);
      var msg = document.createElement("div");
      msg.className = "guardian-interception-message";
      msg.textContent = "guardian interception ;D";
      el.appendChild(msg);
      (document.body || document.documentElement).appendChild(el);
      _maybeShowGuardianInterception();
    } catch (e) {/* cosmetic */}
  }

  // Reveal the interception card only once the splash fade-out has begun, so it
  // never burns its shimmer underneath the still-opaque splash.
  function _maybeShowGuardianInterception() {
    try {
      var el = _guardianInterceptionEl;
      if (!_guardianBlocked || !el || !_revealStarted) return;
      _guardianBlocked = false;
      el.style.opacity = "";
      el.style.pointerEvents = "";
      el.classList.add("guardian-interception-active");
    } catch (e) {/* cosmetic */}
  }

  // --- In-game changelog --------------------------------------------------
  // A quiet, unobtrusive corner tab that pulls up the community changelog
  // (assets/changelog.md — a plain runtime asset, untouched by the build) and
  // renders it over the same pearl / soul-essence frame as the keybind toast.

  function _mdEscape(text) {
    return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  // Single-pass tokenizer for the inline constructs the changelog actually
  // uses: **bold**, *italic*, `code`, and [link](url). Scans left-to-right so
  // the markers never fight each other. (VS Code-style for what's present;
  // tables / fences aren't used in this file, so they're skipped.)
  function _mdInline(text) {
    text = _mdEscape(text);
    return text.replace(/(\*\*([^*]+)\*\*)|(`([^`]+)`)|(\*([^*]+)\*)|(\[([^\]]+)\]\(([^ )]+)\))/g, (m, b, strong, c, code, i, em, a, linkText, linkUrl) => {
      if (b) return "<strong>" + strong + "</strong>";
      if (c) return "<code>" + code + "</code>";
      if (i) return "<em>" + em + "</em>";
      if (a) return '<a href="' + linkUrl + '" target="_blank" rel="noopener">' + linkText + "</a>";
      return m;
    });
  }

  // Understands the changelog's shape: a `#` doc title, `#### Date:` headers,
  // `-` bullets (with bold lead keywords), and the occasional nested/indented
  // bullet (kept-left as a slightly-indented item). `>` blockquote lines are
  // developer notes (the file's Convention header) and never render in-game.
  function _parseChangelog(md) {
    var out = [];
    var _iterator = _createForOfIteratorHelper(md.split(/\r?\n/)),
      _step;
    try {
      for (_iterator.s(); !(_step = _iterator.n()).done;) {
        var raw = _step.value;
        var trimmed = (raw || "").trim();
        if (!trimmed) continue;
        if (/^#\s+/.test(trimmed)) continue; // skip doc title / blanks
        if (/^>\s?/.test(trimmed)) continue; // skip blockquotes (dev notes)

        var indent = (raw || "").match(/^\s*/)[0].length;
        if (/^#{3,6}\s+date\s*:/i.test(trimmed)) {
          out.push({
            type: "date",
            text: trimmed.replace(/^#{3,6}\s+date\s*:\s*/i, "")
          });
        } else if (/^-\s+/.test(trimmed)) {
          out.push({
            type: "item",
            nested: indent >= 2,
            html: _mdInline(trimmed.replace(/^-\s+/, ""))
          });
        } else if (/^#{1,6}\s+/.test(trimmed)) {
          out.push({
            type: "item",
            heading: true,
            html: _mdInline(trimmed.replace(/^#{1,6}\s+/, ""))
          });
        } else {
          out.push({
            type: "item",
            nested: indent >= 2,
            html: _mdInline(trimmed)
          });
        }
      }
    } catch (err) {
      _iterator.e(err);
    } finally {
      _iterator.f();
    }
    return out;
  }
  function _renderChangelog(rootEl, md) {
    var frag = document.createDocumentFragment();
    var _iterator2 = _createForOfIteratorHelper(_parseChangelog(md)),
      _step2;
    try {
      for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
        var entry = _step2.value;
        if (entry.type === "date") {
          var h = document.createElement("div");
          h.className = "clog-date";
          h.textContent = entry.text;
          frag.appendChild(h);
        } else {
          var it = document.createElement("div");
          it.className = "clog-item";
          if (entry.nested) it.classList.add("clog-item--nested");
          if (entry.heading) it.classList.add("clog-item--heading");
          it.innerHTML = entry.html;
          frag.appendChild(it);
        }
      }
    } catch (err) {
      _iterator2.e(err);
    } finally {
      _iterator2.f();
    }
    rootEl.appendChild(frag);
  }
  var _changelogCache = null;
  function _loadChangelog() {
    if (_changelogCache !== null) {
      return Promise.resolve(_changelogCache);
    }
    return fetch("assets/changelog.md", {
      cache: "no-store"
    }).then(res => {
      if (!res.ok) throw new Error("fetch failed: " + res.status);
      return res.text();
    }).then(text => {
      _changelogCache = text;
      return text;
    });
  }

  // Default body font-size (px). The +/- controls step 1px from 10..22 and the
  // whole body scales (dates/bullets use em), persisted so it survives reloads.
  var CLOG_MIN_SIZE = 10;
  var CLOG_MAX_SIZE = 22;
  function _clogStoredSize() {
    try {
      var v = parseInt(localStorage.getItem("clog-size"), 10);
      if (!Number.isNaN(v) && v >= CLOG_MIN_SIZE && v <= CLOG_MAX_SIZE) return v;
    } catch (e) {
      /* ignore storage errors */
    }
    return 13;
  }
  function _storeClogSize(v) {
    try {
      localStorage.setItem("clog-size", String(v));
    } catch (e) {
      /* ignore storage errors */
    }
  }
  function createChangelogUI() {
    try {
      if (typeof document === "undefined") return;
      if (document.getElementById("equilibrium-changelog")) return;
      var docBody = document.body || document.documentElement;

      // Warm the changelog cache now, so the very first open already has
      // content and never pops in late (no more first-open "jam").
      _loadChangelog().catch(() => {/* preload failure handled on reveal */});

      // No persistent button — strict diegesis only constrains the always-on
      // HUD. The changelog is summoned on demand with C (freed up now that
      // crafting moved to the UI) and listed in the launch keybind toast.
      var backdrop = document.createElement("div");
      backdrop.id = "equilibrium-changelog-backdrop";
      var panel = document.createElement("div");
      panel.id = "equilibrium-changelog";
      panel.className = "pearl-bracket-frame";
      panel.setAttribute("role", "dialog");
      panel.setAttribute("aria-modal", "true");
      panel.setAttribute("aria-label", "Changelog");
      var head = document.createElement("div");
      head.className = "clog-head";
      var title = document.createElement("div");
      title.className = "clog-title";
      title.textContent = "Changelog";
      var controls = document.createElement("div");
      controls.className = "clog-controls";
      var minus = document.createElement("button");
      minus.type = "button";
      minus.className = "clog-size";
      minus.setAttribute("aria-label", "Decrease text size");
      minus.textContent = "\u2212";
      var plus = document.createElement("button");
      plus.type = "button";
      plus.className = "clog-size";
      plus.setAttribute("aria-label", "Increase text size");
      plus.textContent = "+";
      var close = document.createElement("button");
      close.type = "button";
      close.className = "clog-close";
      close.setAttribute("aria-label", "Close changelog");
      close.textContent = "\xD7";
      controls.appendChild(minus);
      controls.appendChild(plus);
      controls.appendChild(close);
      head.appendChild(title);
      head.appendChild(controls);
      var bodyEl = document.createElement("div");
      bodyEl.className = "clog-body";
      bodyEl.style.fontSize = _clogStoredSize() + "px";
      panel.appendChild(head);
      panel.appendChild(bodyEl);
      var open = false;
      function setOpen(next) {
        open = next;
        document.body.classList.toggle("clog-open", open);
      }

      // Render synchronously from the (pre-warmed) cache. Returns true when
      // content (or the error stub) is ready — only then we animate open.
      function reveal() {
        if (bodyEl.childElementCount) return true;
        if (_changelogCache !== null) {
          bodyEl.innerHTML = "";
          _renderChangelog(bodyEl, _changelogCache);
          return true;
        }
        return false;
      }
      function show() {
        if (open) return;
        var ready = reveal();
        if (!ready) {
          // Extremely unlikely (cache is warmed at boot) — fall back to a
          // wait-and-render just before opening so there's still no pop-in.
          bodyEl.innerHTML = "<div class=\"clog-loading\">gathering the record\u2026</div>";
          _loadChangelog().then(md => {
            bodyEl.innerHTML = "";
            _renderChangelog(bodyEl, md);
            setOpen(true);
          }).catch(() => {
            bodyEl.innerHTML = '<div class="clog-loading">changelog unavailable this session</div>';
            setOpen(true);
          });
          return;
        }
        setOpen(true);
      }
      function hide() {
        if (!open) return;
        setOpen(false);
      }
      function adjustSize(delta) {
        var next = Math.max(CLOG_MIN_SIZE, Math.min(CLOG_MAX_SIZE, _clogStoredSize() + delta));
        bodyEl.style.fontSize = next + "px";
        _storeClogSize(next);
      }
      minus.addEventListener("click", () => adjustSize(-1));
      plus.addEventListener("click", () => adjustSize(1));
      close.addEventListener("click", hide);
      backdrop.addEventListener("click", hide);
      window.addEventListener("keydown", e => {
        if (e.key === "Escape" && open) hide();
      });
      window.addEventListener("keydown", e => {
        if (e.key === 'c' || e.key === 'C') {
          if (open) {
            hide();
          } else {
            show();
          }
        }
      });
      docBody.appendChild(backdrop);
      docBody.appendChild(panel);
    } catch (e) {
      // never let a cosmetic changelog UI block startup
    }
  }

  class FrameProfiler {
    constructor() {
      this.active = !!Config.DEBUG.PROFILE_PHASES;
      this._phases = {}; // phase name -> accumulated ms this window
      this._frames = 0; // frames counted this window
      this._lastMark = 0; // performance.now() of the last mark
      this._lastPhase = null; // name of the phase we are currently inside
      this._windowStart = 0; // rolling 1s window
      this._pendingGpu = 0; // ms spent in PIXI's renderer.render() this frame
      this._frameStart = 0; // performance.now() at the frame's first mark
      this._frameMaxMs = 0; // worst single frame this window (the jitter)
      this._overBudget = 0; // frames this window exceeding FRAME_BUDGET_MS
      this._frameMsAccum = 0; // sum of frame times this window (for the average)
    }
    // 30fps floor — frames over this are the felt jitter

    // Direct measurement of a cost that lives outside the mark() boundaries
    // (PIXI's GPU draw). game.js wraps renderer.render() with this; the ms is
    // subtracted from the inter-frame gap so gpu and gc+rest are reported
    // separately instead of lumped together.
    addTime(name, ms) {
      if (!this.active) return;
      if (name === "gpu") this._pendingGpu += ms;else this._phases[name] = (this._phases[name] || 0) + ms;
    }
    mark(name) {
      if (!this.active) return;
      var now = performance.now();
      if (this._lastPhase) {
        this._phases[this._lastPhase] = (this._phases[this._lastPhase] || 0) + (now - this._lastMark);
      } else if (this._lastMark) {
        // Previous frame ended with endFrame() (which nulls _lastPhase). The time
        // since then is PIXI's real GPU draw plus GC pauses and browser
        // scheduling. Split it: the measured renderer.render() time is "gpu", the
        // rest is "gc+rest" — so we can tell which one is actually eating the
        // frame.
        var gap = now - this._lastMark;
        var gpuMs = this._pendingGpu;
        this._pendingGpu = 0;
        this._phases["gpu"] = (this._phases["gpu"] || 0) + gpuMs;
        var rest = gap - gpuMs;
        if (rest > 0) this._phases["gc+rest"] = (this._phases["gc+rest"] || 0) + rest;
        // New frame boundary — start tracking its length for the jitter stats.
        this._frameStart = this._lastMark;
      }
      this._lastPhase = name;
      this._lastMark = now;
    }
    endFrame() {
      if (!this.active) return;
      // Close out the trailing phase for this frame (caller marks the last one).
      var now = performance.now();
      if (this._lastPhase) {
        this._phases[this._lastPhase] = (this._phases[this._lastPhase] || 0) + (now - this._lastMark);
        this._lastPhase = null;
      }
      // Frame length = first mark of this frame → now. Track max + over-budget so
      // the 1s average (which smooths away spikes) is backed by the worst case.
      if (this._frameStart) {
        var fms = now - this._frameStart;
        this._frameMsAccum += fms;
        if (fms > this._frameMaxMs) this._frameMaxMs = fms;
        if (fms > FrameProfiler.FRAME_BUDGET_MS) this._overBudget++;
      }
      // Keep _lastMark set so the next frame's first mark can charge the GPU+GC
      // gap instead of dropping it on the floor.
      this._lastMark = now;
      this._frames++;
    }

    // Returns { msPerFrame: { phase: avgMs, ... }, frameMs } for the last
    // completed 1s window, or null before the first window elapses. Resets the
    // window so it can be called every second from FPSDisplay.
    snapshot() {
      if (!this.active) return null;
      var now = performance.now();
      if (!this._windowStart) this._windowStart = now;
      if (now - this._windowStart < 1000 || this._frames === 0) return null;
      var msPerFrame = {};
      var frameMs = 0;
      for (var phase in this._phases) {
        var avg = this._phases[phase] / this._frames;
        msPerFrame[phase] = avg;
        frameMs += avg;
      }

      // Rolling reset (keep the current partial frame open).
      var jitter = {
        frameMaxMs: this._frameMaxMs,
        overBudget: this._overBudget,
        frameAvgMs: this._frames ? this._frameMsAccum / this._frames : 0
      };
      this._phases = {};
      this._frames = 0;
      this._windowStart = now;
      this._frameMaxMs = 0;
      this._overBudget = 0;
      this._frameMsAccum = 0;
      return {
        msPerFrame,
        frameMs,
        jitter
      };
    }

    // Drop all accumulated state (used on init / reset).
    reset() {
      this._phases = {};
      this._frames = 0;
      this._lastMark = 0;
      this._lastPhase = null;
      this._windowStart = 0;
    }
  }
  _defineProperty(FrameProfiler, "FRAME_BUDGET_MS", 33);

  class Game {
    constructor() {
      this.projectiles = [];
      this.particles = [];
      // Shared per-frame near-miss window — one array, refilled by
      // getNearbyEnemies for each arrow and consumed immediately in the
      // reactToProjectile loop (which never queries enemies itself).
      this._projNearbyScratch = [];
      // Chunk-batched projectile windows (win 31): arrows are bucketed by
      // chunk once per frame and one getNearbyEnemies per occupied chunk
      // serves every arrow in it. Reused map, cleared each frame — no
      // per-frame allocation.
      this._projChunkBuckets = new Map();
      // Win 30 (audit 3.5): wild-regen call accumulator — the world clock is
      // in-game seconds (6s interval), so the pass only runs in ~150ms
      // chunks instead of every frame.
      this._wildRegenMs = 0;
      this._onResize = this._onResize.bind(this);
      this._tickerCallback = this._tick.bind(this);
    }
    init() {
      var _this = this;
      return function _callee() {
        var bootPromise, fastBoot, assetPromise;
        return _regeneratorAsync(function (_context) {
          while (1) switch (_context.n) {
            case 0:
              // The boot gate's synchronous prefix records whether this is a dev host
              // (_isDevHost — the same escape ban-local strips in prod). FAST_BOOT
              // uses it to skip the launch ceremony on local builds only; on a shipped
              // build _isDevHost is always false, so the splash can never be skipped.
              bootPromise = _this._bootGuardian();
              fastBoot = _this._isDevHost;
              if (!fastBoot) {
                createSplash();
                createKeybindToast();
              }
              createChangelogUI();
              // Fire every slow, independent phase simultaneously: the guardian's
              // network gate, the asset downloads, and PIXI's WebGL setup share no
              // dependencies, so booting them in parallel (not serially) trims the
              // whole bootstrap to the slowest phase instead of their sum. The
              // splash overlay only ever *covers* this work — it never gates it.
              assetPromise = _this.loadAssets();
              _this.app = new PIXI.Application();
              _context.n = 1;
              return _awaitAsyncGenerator(_this.app.init({
                view: document.getElementById("game-canvas"),
                resizeTo: window,
                backgroundColor: Config.COLORS.BACKGROUND,
                antialias: false,
                // Win 30 (audit 1.1): cap the render resolution at 1.5× DPR. The
                // game is pixel art with scaleMode 'nearest' — on a 1440p@2×
                // display this is a 4× fill-rate cut with no perceptible loss.
                resolution: Math.min(window.devicePixelRatio || 1, 1.5)
              }));
            case 1:
              _context.n = 2;
              return _awaitAsyncGenerator(bootPromise);
            case 2:
              _this._authorized = _context.v;
              if (!_this._authorized) _this._sabotagePixi();

              // The guardian refused this session: the world behind the splash is a
              // sabotaged black canvas. Surface the interception message in the same
              // pearl soul-essence frame as the keybind toast instead of leaving a
              // dead void once the ink reveal clears the splash.
              if (!_this._authorized) showGuardianInterception();
              _context.n = 3;
              return _awaitAsyncGenerator(assetPromise);
            case 3:
              _this.world = new World(_this);
              _this.renderer = new IsometricRenderer(_this.app, _this.world, _this);
              _this.player = new Player(_this);
              _this.enemies = Array.from(_this.world.enemies);
              _this.inventoryUI = new InventoryUI(_this);
              _this.healthBar = new HealthBar(_this);
              _this.soulMeter = new SoulMeter(_this);
              _this.fpsDisplay = new FPSDisplay(_this);
              _this.weaponRenderer = new WeaponRenderer(_this);
              _this.dayNight = new DayNightCycle(_this, {
                dayLength: 600,
                tableSteps: 360
              });
              _this._dayNightSpeed = 1;
              _this.profiler = new FrameProfiler();
              _this.setupStressTest();

              // Everything is built; the first frame is about to render. Hand off
              // from the splash / loading veil to the live game and surface the
              // keybind toast exactly now — no black canvas intermission. (Skipped
              // under FAST_BOOT — nothing was created to dismiss.)
              if (!fastBoot) {
                dismissSplash();
                showKeybindToast();
              }
              _this.setup();
              _this.start();
              window.game = _this;
            case 4:
              return _context.a(2);
          }
        }, null, null, null, Promise);
      }();
    }
    loadAssets() {
      return function _callee2() {
        var itemTextures, textureList;
        return _regeneratorAsync(function (_context2) {
          while (1) switch (_context2.n) {
            case 0:
              itemTextures = Object.values(ITEM_DEFINITIONS).flatMap(item => [item.uiTexture, item.weaponTexture]);
              textureList = [...Object.values(Config.ASSETS), 'assets/arrow.png', 'assets/default-item.png', ...itemTextures];
              _context2.n = 1;
              return _awaitAsyncGenerator(preloadTextures(textureList.filter(Boolean)));
            case 1:
              return _context2.a(2);
          }
        }, null, null, null, Promise);
      }();
    }

    // Boot gate: the game cannot function without the guardian. window.__guardian
    // and window.__guardRef are defined ONLY by src/guard.js (loaded before the
    // main bundle). If someone deletes or gut&rsquo;s the guard, `boot()` resolves
    // false and the canvas stays dark; if they remove this call, `_authorized`
    // never becomes true. Mutual dependence, enforced at boot only.
    //
    // The binding is two-way: this file PUBLISHES window.__gameSignal (which the
    // guard verifies inside its boot()), and READS window.__guardRef (which the
    // guard set). Delete guard.js -> __guardRef missing -> we refuse to boot.
    // Gut this file (drop the marker) -> guard.boot() sees no __gameSignal ->
    // returns false -> dark canvas. Either half alone is not enough.
    //
    // DEV escape (local): raw source loads via index.html WITHOUT the guard, so
    // prod build strips this escape (ban-local.js) so shipped bytes never allow
    // an off-brand host.
    _bootGuardian() {
      var _this2 = this;
      return function _callee3() {
        var host, ok;
        return _regeneratorAsync(function (_context3) {
          while (1) switch (_context3.p = _context3.n) {
            case 0:
              _context3.p = 0;
              host = (typeof window !== "undefined" && window.location && window.location.hostname || "").toLowerCase(); // Dev host capture — same comparison ban-local rewrites to `false` in
              // the prod bundle, so _isDevHost can only ever be true on a local
              // build. Used by init() to gate DEBUG.FAST_BOOT (skip splash ceremony).
              _this2._isDevHost = false;
              if (!_this2._isDevHost) {
                _context3.n = 1;
                break;
              }
              return _context3.a(2, true);
            case 1:
              if (!(typeof window.__guardian !== "object" || window.__guardian === null)) {
                _context3.n = 2;
                break;
              }
              return _context3.a(2, false);
            case 2:
              if (!(typeof window.__guardian.boot !== "function")) {
                _context3.n = 3;
                break;
              }
              return _context3.a(2, false);
            case 3:
              if (!(window.__guardRef !== 0x45515549)) {
                _context3.n = 4;
                break;
              }
              return _context3.a(2, false);
            case 4:
              if (!(!Object.getOwnPropertyDescriptor || Object.getOwnPropertyDescriptor(window, "__guardian").writable !== false)) {
                _context3.n = 5;
                break;
              }
              return _context3.a(2, false);
            case 5:
              if (!(Object.getOwnPropertyDescriptor(window, "__guardRef").configurable !== false)) {
                _context3.n = 6;
                break;
              }
              return _context3.a(2, false);
            case 6:
              Object.defineProperty(window, "__gameSignal", {
                value: 0x47414d45,
                writable: false,
                configurable: false
              });
              _context3.n = 7;
              return _awaitAsyncGenerator(window.__guardian.boot());
            case 7:
              ok = _context3.v;
              return _context3.a(2, !!ok);
            case 8:
              _context3.p = 8;
              _context3.v;
              return _context3.a(2, false);
          }
        }, null, null, [[0, 8]], Promise);
      }();
    }
    setup() {
      window.addEventListener("resize", this._onResize);
      this.renderer.updateCamera();
      this.renderer.render();
      this._timeFrozen = false;
      this._globalTimeScale = 1;
    }
    start() {
      this.app.ticker.add(this._tickerCallback);
      // Pre-fill the particle sprite pool once, at boot — steady-state churn
      // never touches the PIXI.Sprite constructor again (see preWarmSpritePool).
      Particle.preWarmSpritePool(512);
      // Measure PIXI's real GPU draw. The profiler's marks only cover our
      // scene-prep JS; the actual stage render runs in the ticker AFTER our
      // callback, invisible to mark(). Wrap renderer.render so its wall-clock
      // lands in the "gpu" phase (profiler subtracts it from the gap, leaving
      // GC + scheduling as "gc+rest").
      if (this.profiler && this.app && this.app.renderer) {
        var origRender = this.app.renderer.render.bind(this.app.renderer);
        this.app.renderer.render = (stage, opts) => {
          var t0 = performance.now();
          var result = origRender(stage, opts);
          this.profiler.addTime("gpu", performance.now() - t0);
          return result;
        };
      }
    }
    stop() {
      this.app.ticker.remove(this._tickerCallback);
      window.removeEventListener("resize", this._onResize);
    }
    setupStressTest() {
      window.addEventListener("keydown", e => {
        var key = e.key.toLowerCase();
        if (key === "t") {
          this.world.stressSpawn(50);
          console.log("[StressTest] Spawned 50 slimes");
        } else if (key === "y") {
          // Combat-load stress: a fan of arrows only — particles disabled
          // temporarily (was 220-particle burst).
          this.stressVolley(30, 0);
          console.log("[StressTest] Volley: 30 arrows");
        } else if (key === "l") {
          if (this.fpsDisplay && typeof this.fpsDisplay.logStats === "function") {
            this.fpsDisplay.logStats();
          }
        } else if (key === "n") {
          this.dayNight.shiftHours(-1);
        } else if (key === "m") {
          this.dayNight.shiftHours(1);
        } else if (e.code === 'Space' && !e.repeat && !this._timeFrozen) {
          e.preventDefault();
          this.setTimeFreeze(true);
        }
      });
      window.addEventListener("keyup", e => {
        if (e.code === 'Space' && this._timeFrozen) {
          this.setTimeFreeze(false);
        }
      });
      window.addEventListener("blur", () => {
        if (this._timeFrozen) this.setTimeFreeze(false);
      });
    }

    // Combat-load stress: `arrowCount` arrows fanned across the facing + a
    // `particleCount` burst around the player. Reproduces the rapid-fire +
    // impact-fx scenario that lags in real play (per-arrow sprites, per-frame
    // near queries, per-particle sprite churn). Purely additive — no cleanup,
    // so the load compounds if pressed repeatedly.
    stressVolley() {
      var arrowCount = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 30;
      var particleCount = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 220;
      var px = this.player.x;
      var pz = this.player.z;
      var base = Math.atan2(this.player.facing.z, this.player.facing.x);
      // One reused vector — Arrow copies direction into its own fields, so a
      // single object can be handed to all 30 arrows (zero per-arrow alloc).
      var dir = {
        x: 0,
        z: 0
      };
      for (var i = 0; i < arrowCount; i++) {
        var angle = base + (i / (arrowCount - 1) - 0.5) * 0.7;
        dir.x = Math.cos(angle);
        dir.z = Math.sin(angle);
        this.projectiles.push(new Arrow(this, px, pz, dir, 0.28, 3, 14, 0.3));
      }
      for (var _i = 0; _i < particleCount; _i++) {
        var _angle = Math.random() * Math.PI * 2;
        var speed = 0.02 + Math.random() * 0.08;
        var size = 2 + Math.random() * 6;
        this.particles.push(Particle.obtain(this, px, pz, {
          velocity: {
            x: Math.cos(_angle) * speed,
            z: Math.sin(_angle) * speed
          },
          lifetime: 500 + Math.random() * 800,
          size,
          color: 0xffffff,
          alpha: 0.9,
          gravity: 0.0005,
          scaleOverTime: true
        }));
      }
    }
    _sabotagePixi() {
      var noop = function noop() {};
      try {
        if (this.app && this.app.renderer && typeof this.app.renderer.render === "function") {
          this.app.renderer.render = noop;
        }
        if (this.app && typeof this.app.render === "function") {
          this.app.render = noop;
        }
      } catch (e) {
        // never throw from the tripwire — stay silent
      }
    }
    destroy() {
      this.stop();
      if (this.dayNight) {
        this.dayNight = null;
      }
      if (this.healthBar && typeof this.healthBar.destroy === "function") {
        this.healthBar.destroy();
      }
      if (this.renderer && typeof this.renderer.destroy === "function") {
        this.renderer.destroy();
      }
      if (this.world && typeof this.world.destroy === "function") {
        this.world.destroy();
      }
      try {
        this.app.destroy(true, {
          children: true,
          texture: true
        });
      } catch (e) {
        console.warn("Error destroying PIXI app:", e);
      }
      this.app = null;
      this.renderer = null;
      this.world = null;
      this.player = null;
      this.enemies = [];
      this.projectiles = [];
      this.particles = [];
    }
    setTimeFreeze(frozen) {
      if (frozen === this._timeFrozen) return;
      this._timeFrozen = frozen;
      this._globalTimeScale = frozen ? Config.TIME_FREEZE.TIME_SCALE : 1;
      this.renderer.setTimeFreeze(frozen);
    }
    _onResize() {
      if (!this.app || !this.app.renderer) return;
      this.app.renderer.resize(window.innerWidth, window.innerHeight);
      this.renderer.updateCamera();
    }
    _tick(ticker) {
      if (!this.player) return;
      var delta = ticker.deltaTime;
      // A DOM modal (craft UI) pauses world simulation — the player stays,
      // enemies hold, chunks don't stream. Rendering/HUD/particles keep going.
      var simPaused = isPanelOpen();
      this.profiler.mark("player");
      if (!simPaused) this.player.update(delta);
      var simDelta = this._timeFrozen ? delta * this._globalTimeScale : delta;
      this.profiler.mark("enemies");
      if (!simPaused) {
        var _iterator = _createForOfIteratorHelper(this.enemies),
          _step;
        try {
          for (_iterator.s(); !(_step = _iterator.n()).done;) {
            var enemy = _step.value;
            if (this._timeFrozen) break;
            if (enemy && !enemy.destroyed && typeof enemy.update === "function") enemy.update(delta);
            if (enemy && !enemy.destroyed && !enemy._dying) {
              var dx = this.player.x - enemy.x;
              var dz = this.player.z - enemy.z;
              // Win 30 (audit 3.7): squared-distance early-out — the
              // hypotenuse only for an actual hit.
              var distSq = dx * dx + dz * dz;
              if (distSq < 0.8 * 0.8) {
                if (!enemy._hitPlayerThisPass) {
                  enemy._hitPlayerThisPass = true;
                  var n = Math.sqrt(distSq) || 1;
                  this.player.takeDamage(enemy.attackDamage, -dx / n, -dz / n);
                }
              } else {
                enemy._hitPlayerThisPass = false;
              }
            }
          }
        } catch (err) {
          _iterator.e(err);
        } finally {
          _iterator.f();
        }
      }
      this.profiler.mark("world");
      if (!simPaused && this.world && typeof this.world.updateCollectibles === "function") {
        this.world.updateCollectibles(simDelta);
      }
      if (!simPaused && this.world && typeof this.world.updateWildRegeneration === "function") {
        // dtMs = real milliseconds elapsed this frame (~16 at 60fps). Drives
        // the wild equilibrium — plants that died or were taken reform.
        // Win 30: accumulated into ~150ms chunks — nothing about a 6-second
        // wild clock needs 60Hz evaluation.
        this._wildRegenMs += delta * (1000 / 60);
        if (this._wildRegenMs >= 150) {
          this.world.updateWildRegeneration(this._wildRegenMs);
          this._wildRegenMs = 0;
        }
      }
      if (!simPaused) this.world.updateChunks(this.player.x, this.player.z);
      this.profiler.mark("render");
      this.renderer.updateCamera();
      this.renderer.render();
      this.profiler.mark("hud");
      this.healthBar.update();
      this.soulMeter.update();
      this.fpsDisplay.update();
      this.inventoryUI.animate();
      if (this.dayNight) this.dayNight.step(simDelta * this._dayNightSpeed);
      this.enemies = this.world.enemies;
      this.profiler.mark("projectiles");
      // Chunk-batched collision windows (win 31): bucket every alive ranged
      // arrow by its chunk ONCE per frame, then run ONE getNearbyEnemies per
      // occupied chunk and hand the shared list to every arrow in the bucket
      // via lastNearby. The old per-arrow window scan (25 Set lookups) ran N
      // times for N arrows; now it runs U times (U ≤ N, typically 1-2 for a
      // fan volley). checkCollisions and the near-miss pass below both
      // consume the same shared list — no second query anywhere.
      var buckets = this._projChunkBuckets;
      buckets.clear();
      var chunkSize = this.world.chunkSize;
      for (var i = 0; i < this.projectiles.length; i++) {
        var p = this.projectiles[i];
        if (!p || p.destroyed) continue;
        if (p.attackType !== 'SHOOT' && p.attackType !== 'ranged') continue;
        var id = Math.floor(p.x / chunkSize) << 16 | Math.floor(p.z / chunkSize) & 0xffff;
        var bucket = buckets.get(id);
        if (!bucket) {
          bucket = [];
          buckets.set(id, bucket);
        }
        bucket.push(p);
      }
      var _iterator2 = _createForOfIteratorHelper(buckets.values()),
        _step2;
      try {
        for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
          var _bucket = _step2.value;
          var ref = _bucket[0];
          // One fresh array per bucket (getNearbyEnemies allocates when no
          // `out` is passed) — it must NOT be shared/reused across buckets,
          // since arrows in earlier buckets still reference it during update.
          var nearby = this.world.getNearbyEnemies(ref.x, ref.z, 2);
          for (var j = 0; j < _bucket.length; j++) _bucket[j].lastNearby = nearby;
        }
      } catch (err) {
        _iterator2.e(err);
      } finally {
        _iterator2.f();
      }
      for (var _i2 = this.projectiles.length - 1; _i2 >= 0; _i2--) {
        var _p = this.projectiles[_i2];
        if (!_p) {
          this.projectiles.splice(_i2, 1);
          continue;
        }
        if (_p.destroyed) {
          if (typeof _p.destroy === "function") _p.destroy();
          this.projectiles.splice(_i2, 1);
          continue;
        }
        var alive = typeof _p.update === "function" ? _p.update(simDelta) : false;
        if (!alive) {
          if (typeof _p.destroy === "function") _p.destroy();
          this.projectiles.splice(_i2, 1);
        } else if (_p.attackType === 'SHOOT' || _p.attackType === 'ranged') {
          // Check for near-miss with enemies (arrow awareness). Arrow
          // already queried its collision window in checkCollisions —
          // reuse that list (it's a superset of the old radius-1 window;
          // reactToProjectile re-gates by VISUAL_RANGE) instead of a
          // second getNearbyEnemies per arrow per frame. The fallback
          // covers any projectile class that doesn't expose lastNearby.
          var nearEnemies = _p.lastNearby && _p.lastNearby.length !== undefined ? _p.lastNearby : this.world.getNearbyEnemies(_p.x, _p.z, Config.ENEMY.NEARMISS_CHUNK_RADIUS, this._projNearbyScratch);
          var _iterator3 = _createForOfIteratorHelper(nearEnemies),
            _step3;
          try {
            for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
              var _enemy = _step3.value;
              if (_enemy.destroyed) continue;
              _enemy.reactToProjectile(_p.x, _p.z, _p.originX, _p.originZ);
            }
          } catch (err) {
            _iterator3.e(err);
          } finally {
            _iterator3.f();
          }
        }
      }
      this.weaponRenderer.update();
      this.profiler.mark("particles");
      for (var _i3 = this.particles.length - 1; _i3 >= 0; _i3--) {
        var particle = this.particles[_i3];
        if (!particle) {
          this.particles.splice(_i3, 1);
          continue;
        }
        if (particle.destroyed) {
          if (typeof particle.destroy === "function") particle.destroy();
          this.particles.splice(_i3, 1);
          continue;
        }
        var pDelta = particle._noFreeze ? delta : simDelta;
        var _alive = typeof particle.update === "function" ? particle.update(pDelta) : false;
        if (!_alive) {
          if (typeof particle.destroy === "function") particle.destroy();
          this.particles.splice(_i3, 1);
        }
      }
      this.profiler.endFrame();
      // Stamp the end of OUR callback — the warm-ahead budget gate reads it
      // at the NEXT frame's render, so the delta spans PIXI's GPU draw that
      // runs after this callback (the gate: _warmChunks only runs on frames
      // that finished on time).
      this.renderer._warmFrameEnd = performance.now();
    }
  }
  var g;
  document.addEventListener("DOMContentLoaded", () => {
    return _regeneratorAsync(function (_context4) {
      while (1) switch (_context4.n) {
        case 0:
          g = new Game();
          _context4.n = 1;
          return _awaitAsyncGenerator(g.init());
        case 1:
          return _context4.a(2);
      }
    }, null, null, null, Promise);
  });

  exports.Game = Game;

  Object.defineProperty(exports, '__esModule', { value: true });

  return exports;

})({});
