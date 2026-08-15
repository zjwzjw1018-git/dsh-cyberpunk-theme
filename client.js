/*
 * Cyberpunk theme for the DeepSeek Harness Web UI.
 * Registers a third-party theme with the ui-theme service (alias-token
 * overrides on top of the built-in dark palette), activates it on boot, and
 * installs a "主题皮肤" row in Settings → General listing every available theme
 * (light/dark/system + any registered third-party theme) for one-click switching.
 * Browser-only bundle: served by dsh-client-modules at /plugins/<id>/client.js.
 */
window.__ModuleLoader__.load({
  id: "dsh-cyberpunk-theme",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;

    /* Shell-shared seed modules (the ONLY external words a client bundle may
     * consume — resolved through the loader's require against the frozen
     * module table). */
    var React = require("react");
    var jsxRuntime = require("react/jsx-runtime");

    /* Inject neon backdrop + interactive glow. Runs at materialization; the
     * untagged style is claimed by this plugin (dsh-client-modules bookkeeping). */
    if (typeof document !== "undefined" && document.head) {
      var style = document.createElement("style");
      style.textContent = [
        /* backdrop: layered neon glow over the blue-black base */
        "body[data-ds-dark-theme]{",
        "background:",
        "radial-gradient(1100px 600px at 85% -10%, rgba(0, 240, 255, 0.12), transparent 60%),",
        "radial-gradient(900px 550px at -10% 110%, rgba(255, 0, 229, 0.22), transparent 60%),",
        "radial-gradient(1400px 800px at 50% 50%, rgba(20, 40, 90, 0.35), transparent 70%),",
        "var(--dsw-alias-bg-base);",
        "background-attachment:fixed;",
        "}",
        /* pink neon: top + right light-strips (LED strips) + small corner glows,
         * fixed overlay above content, screen-blended, pointer-events off */
        "body[data-ds-dark-theme]::before{",
        "content:'';position:fixed;inset:0;pointer-events:none;z-index:2147481000;",
        "mix-blend-mode:screen;",
        "background:",
        /* 顶部灯带光晕（宽、淡，左右淡出） */
        "linear-gradient(90deg, transparent 0%, rgba(255,42,109,.35) 26%, rgba(255,42,109,.35) 74%, transparent 100%),",
        /* 顶部灯带核心（细、亮） */
        "linear-gradient(90deg, transparent 0%, rgba(255,42,109,.95) 32%, rgba(255,42,109,.95) 68%, transparent 100%),",
        /* 右侧灯带核心（细、亮，最上层） */
        "linear-gradient(180deg, transparent 0%, rgba(255,42,109,.95) 26%, rgba(255,42,109,.95) 74%, transparent 100%),",
        /* 右侧灯带光晕 */
        "linear-gradient(180deg, transparent 0%, rgba(255,42,109,.35) 16%, rgba(255,42,109,.35) 84%, transparent 100%),",
        /* 右侧灯带阴影（最宽、最淡，投射辉光） */
        "linear-gradient(180deg, transparent 0%, rgba(255,42,109,.16) 10%, rgba(255,42,109,.16) 90%, transparent 100%),",
        /* 左下角小光晕 */
        "radial-gradient(340px 280px at 5% 96%, rgba(255,42,109,.22), transparent 62%),",
        /* 右上角小光晕 */
        "radial-gradient(300px 240px at 96% 4%, rgba(255,42,109,.15), transparent 60%);",
        "background-size:100% 14px, 100% 3px, 4px 100%, 12px 100%, 22px 100%, auto, auto;",
        "background-position:0 0, 0 0, 100% 0, 100% 0, 100% 0, 0 0, 0 0;",
        "background-repeat:no-repeat;",
        "animation:cyberpunk-strip-breathe 7s ease-in-out infinite;",
        "}",
        "@keyframes cyberpunk-strip-breathe{",
        "0%,100%{opacity:.45;}",
        "50%{opacity:.9;}",
        "}",
        /* scanlines: faint CRT-style horizontal lines */
        "body[data-ds-dark-theme]::after{",
        "content:'';position:fixed;inset:0;pointer-events:none;z-index:2147483000;",
        "background:repeating-linear-gradient(0deg, rgba(0, 240, 255, 0.035) 0 1px, transparent 1px 3px);",
        "}",
        /* buttons: neon glow + brighten on hover, stronger on press */
        "body[data-ds-dark-theme] button{transition:box-shadow .18s ease,text-shadow .18s ease,filter .18s ease;}",
        "body[data-ds-dark-theme] button:hover{",
        "box-shadow:0 0 12px rgba(0,240,255,.5), inset 0 0 8px rgba(0,240,255,.12);",
        "text-shadow:0 0 6px rgba(0,240,255,.5);",
        "filter:brightness(1.12);",
        "}",
        "body[data-ds-dark-theme] button:active{",
        "box-shadow:0 0 18px rgba(0,240,255,.75), inset 0 0 12px rgba(0,240,255,.25);",
        "filter:brightness(1.2);",
        "}",
        /* focus pulse animation (breathing neon ring) */
        "@keyframes cyberpunk-focus-pulse{",
        "0%,100%{box-shadow:0 0 0 1px rgba(0,240,255,.55), 0 0 12px rgba(0,240,255,.3);}",
        "50%{box-shadow:0 0 0 1px rgba(0,240,255,.85), 0 0 26px rgba(0,240,255,.55);}",
        "}",
        "body[data-ds-dark-theme] input:focus,",
        "body[data-ds-dark-theme] textarea:focus,",
        "body[data-ds-dark-theme] [contenteditable='true']:focus{",
        "animation:cyberpunk-focus-pulse 1.8s ease-in-out infinite;",
        "}",
        /* headings: breathing neon halo (cyan + a hint of pink) */
        "@keyframes cyberpunk-title-breathe{",
        "0%,100%{text-shadow:0 0 10px rgba(0,240,255,.25), 0 0 20px rgba(255,42,109,.12);}",
        "50%{text-shadow:0 0 18px rgba(0,240,255,.5), 0 0 30px rgba(255,42,109,.24);}",
        "}",
        "body[data-ds-dark-theme] h1,",
        "body[data-ds-dark-theme] h2,",
        "body[data-ds-dark-theme] h3{",
        "animation:cyberpunk-title-breathe 3.2s ease-in-out infinite;",
        "}",
        /* selected theme cube: breathing cyan+pink glow */
        "@keyframes cyberpunk-cube-breathe{",
        "0%,100%{box-shadow:0 0 6px rgba(0,240,255,.22), 0 0 12px rgba(255,42,109,.08);}",
        "50%{box-shadow:0 0 16px rgba(0,240,255,.5), 0 0 26px rgba(255,42,109,.2);}",
        "}",
        /* scrollbars: cyan→pink gradient thumb with pink glow */
        "body[data-ds-dark-theme] ::-webkit-scrollbar-thumb{",
        "background:linear-gradient(180deg, rgba(0,240,255,.42), rgba(255,42,109,.42));",
        "box-shadow:0 0 8px rgba(255,42,109,.35);",
        "}",
        /* links: cyan text glow with a pink halo on hover */
        "body[data-ds-dark-theme] a:hover{text-shadow:0 0 8px rgba(0,240,255,.5), 0 0 14px rgba(255,42,109,.35);}",
        /* text selection: cyan tint */
        "body[data-ds-dark-theme] ::selection{background:rgba(0,240,255,.32);color:#eafdff;}",
        /* ===== 对话区：霓虹倒映氛围 ===== */
        "[data-slot=\"conversation\"]{position:relative;isolation:isolate;}",
        /* 水波：不断扩散的霓虹波纹（3 组具体 keyframes，保证 box-shadow 动画正确插值） */
        "@keyframes cyberpunk-wave-1{",
        "0%{box-shadow:0 0 0 0 rgba(0,240,255,.14);opacity:1;}",
        "100%{box-shadow:0 0 0 320px rgba(0,240,255,0);opacity:0;}",
        "}",
        "@keyframes cyberpunk-wave-2{",
        "0%{box-shadow:0 0 0 0 rgba(255,42,109,.12);opacity:1;}",
        "100%{box-shadow:0 0 0 480px rgba(255,42,109,0);opacity:0;}",
        "}",
        "@keyframes cyberpunk-wave-3{",
        "0%{box-shadow:0 0 0 0 rgba(180,77,255,.12);opacity:1;}",
        "100%{box-shadow:0 0 0 400px rgba(180,77,255,0);opacity:0;}",
        "}",
        /* 霓虹倒影 + 水汽 + 角落霓虹光斑 */
        "[data-slot=\"conversation\"]::after{",
        "content:'';position:absolute;left:0;right:0;bottom:0;height:160px;pointer-events:none;z-index:2;",
        "mix-blend-mode:screen;",
        "background:",
        "radial-gradient(200px 160px at 90% 85%, rgba(255,42,109,.10), transparent 70%),",
        "radial-gradient(240px 180px at 8% 80%, rgba(0,240,255,.08), transparent 70%),",
        "linear-gradient(180deg, transparent, rgba(0,240,255,.05) 45%, rgba(255,42,109,.09) 100%);",
        "animation:cyberpunk-reflect 5s ease-in-out infinite;",
        "}",
        "@keyframes cyberpunk-reflect{0%,100%{opacity:.55}50%{opacity:1}}",
        /* 侧边栏与对话区之间的分割线 → 粉色灯带 */
        "body[data-ds-dark-theme] div:has(> [data-slot=\"sidebar\"]){",
        "border-right:2px solid rgba(255,42,109,.55);",
        "box-shadow:4px 0 18px -4px rgba(255,42,109,.45);",
        "animation:cyberpunk-divider-breathe 6s ease-in-out infinite;",
        "}",
        "@keyframes cyberpunk-divider-breathe{",
        "0%,100%{opacity:.55;}",
        "50%{opacity:.95;}",
        "}"
      ].join("");
      document.head.appendChild(style);
    }

    /** Alias-layer token overrides (deep blue-black + neon cyan/magenta). */
    var TOKENS = {
      /* ── surfaces (visible blue-black, clearly distinct from stock grey) ── */
      "--dsw-alias-bg-base": "#0a0f1e",
      "--dsw-alias-bg-layer-1": "#0e1628",
      "--dsw-alias-bg-layer-2": "#131e33",
      "--dsw-alias-bg-layer-3": "#192642",
      "--dsw-alias-bg-overlay": "#1b2a47",
      "--dsw-alias-bg-module-platform": "#0c1424",
      "--dsw-alias-bg-multi-select": "#111c30",
      "--dsw-alias-bg-skeleton": "rgba(0, 240, 255, 0.08)",
      "--dsw-alias-bg-mask-1": "rgba(0, 0, 0, 0.6)",
      "--dsw-alias-bg-mask-2": "rgba(0, 0, 0, 0.35)",
      "--dsw-alias-bg-mask-3": "rgba(0, 0, 0, 0.55)",
      "--dsw-alias-bg-mask-photo": "rgba(0, 0, 0, 0.88)",
      "--dsw-alias-bg-mask-drop": "rgba(6, 10, 20, 0.75)",
      /* ── borders (clearly visible neon cyan) ──────────────────────── */
      "--dsw-alias-border-l1": "rgba(0, 240, 255, 0.22)",
      "--dsw-alias-border-l2-darkmode-thin": "rgba(0, 240, 255, 0.26)",
      "--dsw-alias-border-l2": "rgba(0, 240, 255, 0.38)",
      "--dsw-alias-border-l3": "rgba(0, 240, 255, 0.52)",
      "--dsw-alias-border-l4": "rgba(0, 240, 255, 0.66)",
      "--dsw-alias-border-inverted": "rgba(0, 240, 255, 0.28)",
      "--dsw-alias-border-inverted2": "rgba(0, 240, 255, 0.36)",
      /* ── brand (neon cyan) ────────────────────────────────────────── */
      "--dsw-alias-brand-primary": "#00f0ff",
      "--dsw-alias-brand-primary-invert": "#00f0ff",
      "--dsw-alias-brand-text": "#00f0ff",
      "--dsw-alias-brand-primary-new-colorprimary-new-color": "#00f0ff",
      /* ── buttons ──────────────────────────────────────────────────── */
      "--dsw-alias-button-primary-fill": "#00f0ff",
      "--dsw-alias-button-primary-hover": "#33f5ff",
      "--dsw-alias-button-primary-dimmed": "rgba(0, 240, 255, 0.18)",
      "--dsw-alias-button-info-fill": "#00c8ff",
      "--dsw-alias-button-info-hover": "#33e0ff",
      "--dsw-alias-button-contrast-fill": "#00f0ff",
      "--dsw-alias-button-elevated-fill": "#131e33",
      "--dsw-alias-button-floating-fill": "#111c30",
      "--dsw-alias-button-floating-hover": "#16253c",
      "--dsw-alias-button-ghost-active-fill": "rgba(0, 240, 255, 0.14)",
      "--dsw-alias-button-ghost-active-hover": "rgba(0, 240, 255, 0.22)",
      "--dsw-alias-button-ghost-active-border": "rgba(0, 240, 255, 0.7)",
      "--dsw-alias-button-tool-bar-fill": "rgba(0, 240, 255, 0.14)",
      "--dsw-alias-button-tool-bar-fill-invisible": "rgba(0, 240, 255, 0.07)",
      "--dsw-alias-button-tool-bar-hover": "rgba(0, 240, 255, 0.24)",
      /* ── interactive states ───────────────────────────────────────── */
      "--dsw-alias-interactive-bg-hover": "rgba(0, 240, 255, 0.10)",
      "--dsw-alias-interactive-bg-active": "rgba(0, 240, 255, 0.16)",
      "--dsw-alias-interactive-bg-hover-accent": "rgba(0, 240, 255, 0.20)",
      "--dsw-alias-interactive-bg-hover-solid": "#182742",
      "--dsw-alias-interactive-bg-hover-danger": "rgba(255, 42, 109, 0.14)",
      /* ── labels (cool cyan-tinted white) ──────────────────────────── */
      "--dsw-alias-label-primary": "#d9f9ff",
      "--dsw-alias-label-secondary": "#93b4cf",
      "--dsw-alias-label-tertiary": "#6d8aa8",
      "--dsw-alias-label-caption": "#5a7495",
      "--dsw-alias-label-dimmed": "#3c5575",
      "--dsw-alias-label-primary-foreground": "#04141a",
      "--dsw-alias-label-primary-inverted": "#04141a",
      "--dsw-alias-label-primary-dimmed": "#b8e9f5",
      "--dsw-alias-label-primary-bluish": "#b8e9f5",
      /* ── markdown / code ──────────────────────────────────────────── */
      "--dsw-alias-markdown-code-block": "#0c1322",
      "--dsw-alias-markdown-code-block-banner": "#101a2e",
      "--dsw-alias-markdown-inline-code": "#122038",
      "--dsw-alias-markdown-code-segment-selected": "#152744",
      "--dsw-alias-markdown-code-segment-unselected": "#0e1930",
      "--dsw-alias-markdown-citation": "#101c30",
      "--dsw-alias-markdown-placeholder": "#0e1930",
      "--dsw-alias-markdown-tag": "#14253e",
      /* ── scrollbars ───────────────────────────────────────────────── */
      "--dsw-alias-scrollbar-bg-l1": "rgba(0, 240, 255, 0.28)",
      "--dsw-alias-scrollbar-bg-l2": "rgba(0, 240, 255, 0.34)",
      "--dsw-alias-scrollbar-hover-l1": "rgba(0, 240, 255, 0.5)",
      "--dsw-alias-scrollbar-hover-l2": "rgba(0, 240, 255, 0.55)",
      /* ── state colors (neon) ──────────────────────────────────────── */
      "--dsw-alias-state-business-primary": "#00f0ff",
      "--dsw-alias-state-business-tertiary": "rgba(0, 240, 255, 0.16)",
      "--dsw-alias-state-error-primary": "#ff2a6d",
      "--dsw-alias-state-error-secondary": "#ff5c8f",
      "--dsw-alias-state-success-primary": "#00ff9c",
      "--dsw-alias-state-success-secondary": "#4dffb8",
      "--dsw-alias-state-success-tertiary": "rgba(0, 255, 156, 0.14)",
      "--dsw-alias-state-warn-primary": "#ffb300",
      "--dsw-alias-state-warn-secondary": "#ffc94d",
      "--dsw-alias-state-warn-label": "#ffb300",
      "--dsw-alias-state-warn-tertiary": "rgba(255, 179, 0, 0.16)",
      /* ── toast / tooltip ──────────────────────────────────────────── */
      "--dsw-alias-toast-bg": "#101a30",
      "--dsw-alias-tooltip-bg": "#0f1928",
      /* ── component-specific ───────────────────────────────────────── */
      "--dsw-specific-bubble": "#0e1a30",
      "--dsw-specific-bubble-highlight": "#14294a",
      "--dsw-specific-input-major": "#0d1728",
      "--dsw-specific-login-input": "#0b1424",
      "--dsw-specific-menu": "#111c30",
      "--dsw-specific-selector": "#0f1a2e",
      "--dsw-specific-sidebar-fill": "#060a14",
      "--dsw-specific-sidebar-nav-item-active": "rgba(0, 240, 255, 0.16)",
      "--dsw-specific-sidebar-nav-item-active-accent": "rgba(0, 240, 255, 0.22)",
      "--dsw-specific-sidebar-nav-item-hover": "rgba(0, 240, 255, 0.10)",
      "--dsw-specific-tip": "#0f1a2e"
    };

    /** Built-in preference labels (third-party themes carry their own `label`). */
    var BUILTIN_LABELS = {
      light: "浅色",
      dark: "深色",
      system: "跟随系统"
    };

    function labelOf(themes, id) {
      if (BUILTIN_LABELS[id]) return BUILTIN_LABELS[id];
      for (var i = 0; i < themes.length; i++) {
        if (themes[i].id === id && themes[i].label) return themes[i].label;
      }
      return id;
    }

    /** Settings → General row: pick any registered theme (incl. third-party). */
    function ThemePresetRow(props) {
      var preference = React.useSyncExternalStore(props.subscribeTheme, props.getPreference, props.getPreference);
      var themes = props.getThemes();
      var extras = [];
      for (var i = 0; i < themes.length; i++) {
        var t = themes[i];
        if (t.id !== "light" && t.id !== "dark") extras.push(t.id);
      }
      var options = ["light", "dark", "system"].concat(extras);

      return jsxRuntime.jsxs("div", {
        style: {
          display: "flex",
          flexDirection: "column",
          gap: "12px",
          padding: "16px 0"
        },
        children: [
          jsxRuntime.jsx("div", {
            style: {
              fontSize: "13px",
              fontWeight: "500",
              color: "var(--dsw-alias-label-secondary)",
              display: "flex",
              alignItems: "center",
              gap: "6px"
            },
            children: [
              jsxRuntime.jsx("span", {
                style: {
                  width: "6px",
                  height: "6px",
                  borderRadius: "50%",
                  background: "#ff2a6d",
                  boxShadow: "0 0 6px rgba(255,42,109,.8)"
                }
              }, "dot"),
              "主题皮肤"
            ]
          }),
          jsxRuntime.jsx("div", {
            style: { display: "flex", flexWrap: "wrap", gap: "8px" },
            children: options.map(function (id) {
              var active = preference === id;
              return jsxRuntime.jsx("button", {
                type: "button",
                onClick: function () {
                  props.setTheme(id);
                },
                style: {
                  padding: "7px 14px",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontSize: "13px",
                  border: "1px solid " + (id === "cyberpunk" ? "rgba(255,42,109,.65)" : (active ? "var(--dsw-alias-brand-primary)" : "var(--dsw-alias-border-l2)")),
                  background: active ? "rgba(0, 240, 255, 0.12)" : "var(--dsw-alias-bg-layer-1)",
                  color: active ? "var(--dsw-alias-brand-primary)" : "var(--dsw-alias-label-primary)",
                  animation: active ? "cyberpunk-cube-breathe 2.6s ease-in-out infinite" : "none"
                },
                children: labelOf(themes, id)
              }, id);
            })
          })
        ]
      });
    }

    /**
     * Register the cyberpunk theme with the ui-theme service, activate it once
     * the durable preference has landed, and install the Settings theme picker.
     */
    function apply(ctx) {
      var theme = ctx.theme;
      theme.register({
        id: "cyberpunk",
        colorScheme: "dark",
        label: "赛博朋克",
        tokens: TOKENS
      });

      // The built-in preference ("dark" in $DSH_HOME/settings.yaml) is loaded
      // asynchronously and adopted after this plugin boots; activating here
      // would be overwritten moments later. Instead, wait until the durable
      // preference has landed (adopt flips it from "system" to light/dark) and
      // only then activate, so our theme wins the race without re-locking the
      // picker later (manual switches still work after this).
      var activated = false;
      function activate() {
        if (activated) return;
        activated = true;
        theme.setTheme("cyberpunk");
      }
      function isBuiltIn(pref) {
        return pref === "light" || pref === "dark";
      }

      // Path 1: settings already loaded before this plugin booted.
      if (isBuiltIn(theme.getTheme().preference)) {
        activate();
      }

      // Path 2: wait for the async settings load; adopt publishes light/dark.
      // Path 3 (fallback): if the persisted preference is "system" there is no
      // preference flip event, so force activation shortly after boot.
      ctx.effect(function () {
        var off = ctx.on("theme/change", function (snapshot) {
          if (isBuiltIn(snapshot.preference)) activate();
        });
        var timer = setTimeout(activate, 1000);
        return function () {
          off();
          clearTimeout(timer);
        };
      });

      // Settings → General "主题皮肤" row: list every available theme.
      function injected() {
        return {
          setTheme: function (id) {
            theme.setTheme(id);
          },
          subscribeTheme: function (cb) {
            return ctx.on("theme/change", cb);
          },
          getPreference: function () {
            return theme.getTheme().preference;
          },
          getThemes: function () {
            return theme.getTheme().themes;
          }
        };
      }
      ctx.slots.inject("settings.general.item", function () {
        return ctx.slots.register({
          name: "settings.general.item",
          id: "theme-presets",
          order: 11,
          inject: injected
        }, ThemePresetRow);
      });

      // 光标跟随光晕：柔和青色光斑跟随鼠标，pointer-events 关闭不挡点击；
      // 只在本主题激活时显示，切到普通模式自动淡出。
      ctx.effect(function () {
        if (typeof document === "undefined" || !document.body) return;
        var glow = document.createElement("div");
        glow.style.cssText =
          "position:fixed;left:0;top:0;width:520px;height:520px;pointer-events:none;" +
          "z-index:2147482000;border-radius:50%;" +
          "background:radial-gradient(circle, rgba(0,240,255,0.10) 0%, rgba(0,240,255,0.04) 40%, transparent 70%)," +
          "radial-gradient(circle at 72% 30%, rgba(255,42,109,0.12) 0%, rgba(255,42,109,0.05) 35%, transparent 60%);" +
          "transform:translate(-9999px,-9999px);will-change:transform;" +
          "opacity:0;transition:opacity .25s ease;";
        document.body.appendChild(glow);
        var setVisible = function (show) {
          glow.style.opacity = show ? "1" : "0";
        };
        setVisible(theme.getTheme().preference === "cyberpunk");
        var offTheme = ctx.on("theme/change", function (snapshot) {
          setVisible(snapshot.preference === "cyberpunk");
        });
        var onMove = function (e) {
          glow.style.transform = "translate(" + (e.clientX - 260) + "px," + (e.clientY - 260) + "px)";
        };
        document.addEventListener("mousemove", onMove);
        return function () {
          offTheme();
          document.removeEventListener("mousemove", onMove);
          if (glow.parentNode) glow.parentNode.removeChild(glow);
        };
      });

      // 对话区水波：3 个大小、位置、颜色、扩散半径各异的波纹，错开节奏扩散。
      ctx.effect(function () {
        if (typeof document === "undefined" || !document.body) return;
        var waves = [];
        var WAVE_DEFS = [
          { left: 45, bottom: 40, size: 20, anim: "cyberpunk-wave-1", dur: "5s", delay: "0s" },
          { left: 72, bottom: 26, size: 14, anim: "cyberpunk-wave-2", dur: "6.5s", delay: "1.8s" },
          { left: 24, bottom: 34, size: 17, anim: "cyberpunk-wave-3", dur: "5.8s", delay: "3.2s" }
        ];
        var insertWaves = function (host) {
          for (var i = 0; i < WAVE_DEFS.length; i++) {
            var def = WAVE_DEFS[i];
            var el = document.createElement("div");
            el.style.cssText =
              "position:absolute;left:" + def.left + "%;bottom:" + def.bottom + "%;" +
              "width:" + def.size + "px;height:" + def.size + "px;border-radius:50%;" +
              "pointer-events:none;z-index:1;mix-blend-mode:screen;opacity:0;" +
              "animation:" + def.anim + " " + def.dur + " ease-out infinite;" +
              "animation-delay:" + def.delay + ";";
            host.appendChild(el);
            waves.push(el);
          }
        };
        var cleanup = function () {
          for (var i = 0; i < waves.length; i++) {
            if (waves[i].parentNode) waves[i].parentNode.removeChild(waves[i]);
          }
          waves = [];
        };
        var host = document.querySelector('[data-slot="conversation"]');
        if (host) {
          insertWaves(host);
          return cleanup;
        }
        var observer = new MutationObserver(function () {
          var h = document.querySelector('[data-slot="conversation"]');
          if (h) {
            insertWaves(h);
            observer.disconnect();
          }
        });
        observer.observe(document.body, { childList: true, subtree: true });
        return function () {
          observer.disconnect();
          cleanup();
        };
      });

      // 快捷键 Cmd/Ctrl + Shift + P：在赛博朋克与普通深色之间切换。
      ctx.effect(function () {
        if (typeof document === "undefined") return;
        var onKey = function (e) {
          if ((e.metaKey || e.ctrlKey) && e.shiftKey && (e.key === "P" || e.key === "p")) {
            e.preventDefault();
            var next = theme.getTheme().preference === "cyberpunk" ? "dark" : "cyberpunk";
            theme.setTheme(next);
          }
        };
        document.addEventListener("keydown", onKey);
        return function () {
          document.removeEventListener("keydown", onKey);
        };
      });
    }

    exports.apply = apply;
    exports.inject = ["theme", "slots"];
    return module.exports;
  }
});
