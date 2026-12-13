import {
  _ as E,
  G as ce,
  K as re,
  g as M,
  b6 as ee,
  b2 as ue,
  dC as we,
  S as te,
  o as Z,
  u as ke,
  a as $e,
  dD as Se,
  dE as Ce,
  dF as Ie,
  dG as Le,
  b9 as Ae,
  bp as Te,
  ba as De,
  bb as Pe,
  T as de,
  i as oe,
  h as Be,
  j as ve,
  dH as ne,
  dI as Ne,
  r as _e,
} from "./page-activity-13d9fcea.js";
import {
  R as F,
  Y as me,
  Z as se,
  T as N,
  o as f,
  m as I,
  U as Q,
  V as Ee,
  n as e,
  aj as D,
  J as r,
  aa as $,
  X as w,
  W as c,
  ae as pe,
  C as H,
  P as fe,
  au as ge,
  r as h,
  ab as he,
  af as B,
  ak as Ve,
  al as Re,
  v as Oe,
  a8 as xe,
  M as O,
  I as Y,
  ac as P,
  ad as z,
  N as Fe,
  aI as Ge,
  aH as ie,
  ba as Ue,
  a6 as He,
  ah as K,
  a9 as je,
  D as Me,
  ap as j,
  p as ze,
  b7 as Ke,
  bb as Ye,
  bc as qe,
  bd as We,
  be as Xe,
  bf as Je,
  bg as Qe,
  bh as Ze,
  bi as et,
  bj as tt,
  bk as st,
  bl as at,
  bm as ot,
  bn as nt,
  bo as it,
  bp as lt,
  bq as ct,
  br as rt,
  bs as ut,
  bt as dt,
  bu as vt,
  bv as _t,
  bw as mt,
  bx as pt,
  by as ft,
  bz as gt,
  bA as ht,
  bB as bt,
  bC as yt,
  bD as wt,
  bE as kt,
  bF as $t,
  bG as St,
  bH as Ct,
  bI as It,
  bJ as Lt,
  bK as At,
  bL as Tt,
  bM as Dt,
  bN as Pt,
  bO as Bt,
  bP as Nt,
  bQ as Et,
} from "./common.modules-808d772c.js";
import "./native/index-641666a6.js";
import "./en-0a38101b.js";
import "./chunk.lottie-815c6f41.js";
window.getBuildInfo = function () {
  return {
    buildTime: "2/27/2025, 7:58:22 PM",
    branch: " commitId:833835e132241b764ac1a21b6d8d710c9861a259",
  };
};
(function () {
  const t = document.createElement("link").relList;
  if (t && t.supports && t.supports("modulepreload")) return;
  for (const o of document.querySelectorAll('link[rel="modulepreload"]')) n(o);
  new MutationObserver((o) => {
    for (const i of o)
      if (i.type === "childList")
        for (const p of i.addedNodes)
          p.tagName === "LINK" && p.rel === "modulepreload" && n(p);
  }).observe(document, { childList: !0, subtree: !0 });
  function a(o) {
    const i = {};
    return (
      o.integrity && (i.integrity = o.integrity),
      o.referrerPolicy && (i.referrerPolicy = o.referrerPolicy),
      o.crossOrigin === "use-credentials"
        ? (i.credentials = "include")
        : o.crossOrigin === "anonymous"
        ? (i.credentials = "omit")
        : (i.credentials = "same-origin"),
      i
    );
  }
  function n(o) {
    if (o.ep) return;
    o.ep = !0;
    const i = a(o);
    fetch(o.href, i);
  }
})();
const Vt = { class: "tabbar__container" },
  Rt = ["onClick"],
  Ot = { key: 1, class: "promotionBg" },
  xt = { key: 2 },
  Ft = F({
    __name: "index2",
    setup(s) {
      const t = me(),
        a = se();
      async function n(i) {
        await t.push({ name: i });
      }
      const o = [
        { name: "promotion" },
        { name: "activity" },
        { name: "home" },
        { name: "wallet" },
        { name: "main" },
      ];
      return (i, p) => {
        const u = N("svg-icon");
        return (
          f(),
          I("div", Vt, [
            (f(),
            I(
              Q,
              null,
              Ee(o, (d, l) =>
                e(
                  "div",
                  {
                    class: pe([
                      "tabbar__container-item",
                      { active: d.name === r(a).name },
                    ]),
                    key: d + "" + l,
                    onClick: (b) => n(d.name),
                  },
                  [
                    l !== 2
                      ? (f(),
                        D(
                          u,
                          {
                            key: 0,
                            name:
                              d.name === r(a).name
                                ? `p3_${d.name}_a`
                                : `p3_${d.name}`,
                          },
                          null,
                          8,
                          ["name"]
                        ))
                      : $("v-if", !0),
                    l == 2
                      ? (f(),
                        I("div", Ot, [
                          w(
                            u,
                            {
                              name:
                                d.name === r(a).name
                                  ? `p3_${d.name}_a`
                                  : `p3_${d.name}`,
                            },
                            null,
                            8,
                            ["name"]
                          ),
                        ]))
                      : (f(), I("span", xt, c(i.$t(d.name)), 1)),
                  ],
                  10,
                  Rt
                )
              ),
              64
            )),
          ])
        );
      };
    },
  });
const Gt = E(Ft, [
  ["__scopeId", "data-v-fb80cf49"],
  [
    "__file",
    "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/components/TabBar/index2.vue",
  ],
]);
function Ut() {
  const s = ce(),
    t = () => {
      document.visibilityState === "visible"
        ? s.setvisibility()
        : s.setvisibility(0);
    };
  H(() => {
    document.addEventListener("visibilitychange", t);
  }),
    fe(() => {
      document.removeEventListener("visibilitychange", t);
    });
}
const Ht = F({
  __name: "Customer",
  setup(s) {
    ge((g) => ({ "f6a705e1-currentFontFamily": V.value }));
    const t = h(!1),
      a = h({ x: 0, y: 0 }),
      n = h(0),
      o = h(0),
      i = h(0),
      p = h(0),
      u = h(0),
      d = h(0),
      l = h();
    let b, L, C, _;
    const { getSelfCustomerServiceLink: v } = re({ ServerType: 2 });
    function A() {
      U(b, L, C, _) || v();
    }
    H(() => {
      l.value = document.getElementById("customerId");
    });
    function y(g) {
      t.value = !0;
      var k;
      g.touches ? (k = g.touches[0]) : (k = g),
        (a.value.x = k.clientX),
        (a.value.y = k.clientY),
        (n.value = l.value.offsetLeft),
        (o.value = l.value.offsetTop),
        (b = g.clientX),
        (L = g.clientY);
    }
    function m(g) {
      if (t.value) {
        var k,
          R = document.getElementById("customerId"),
          G = R.clientWidth,
          q = R.clientHeight,
          W = document.documentElement.clientHeight,
          S = document.documentElement.clientWidth;
        g.touches ? (k = g.touches[0]) : (k = g),
          (i.value = k.clientX - a.value.x),
          (p.value = k.clientY - a.value.y),
          (u.value = n.value + i.value),
          (d.value = o.value + p.value),
          u.value <= 0 && (u.value = 0),
          d.value <= 0 && (d.value = 0),
          u.value >= S - G && (u.value = S - G),
          d.value >= W - q && (d.value = W - q),
          (l.value.style.left = u.value + "px"),
          (l.value.style.top = d.value + "px"),
          document.addEventListener(
            "touchmove",
            function () {
              g.preventDefault();
            },
            !1
          );
      }
      g.stopPropagation(), g.preventDefault();
    }
    function T(g) {
      (t.value = !1), (C = g.clientX), (_ = g.clientY);
    }
    function U(g, k, R, G) {
      return !(Math.sqrt((g - R) * (g - R) + (k - G) * (k - G)) <= 1);
    }
    const V = h("bahnschrift");
    return (g, k) => {
      const R = he("lazy");
      return (
        f(),
        I(
          "div",
          {
            class: "customer",
            onClick: A,
            onMousedown: y,
            onTouchstart: y,
            onMousemove: m,
            onTouchmove: m,
            onMouseup: T,
            id: "customerId",
          },
          [B(e("img", null, null, 512), [[R, r(M)("home", "icon_sevice")]])],
          32
        )
      );
    };
  },
});
const jt = E(Ht, [
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/components/common/Customer.vue",
    ],
  ]),
  Mt = "/assets/png/logo-57dd9283.png";
const zt = {},
  be = (s) => (Ve("data-v-5eb72be7"), (s = s()), Re(), s),
  Kt = { class: "start-page" },
  Yt = be(() => e("div", { class: "dice" }, null, -1)),
  qt = be(() => e("img", { class: "logo", src: Mt }, null, -1));
function Wt(s, t) {
  return (
    f(),
    I("div", Kt, [
      e("div", null, [Yt, e("p", null, c(s.$t("fairAndSafe")), 1), qt]),
    ])
  );
}
const Xt = E(zt, [
    ["render", Wt],
    ["__scopeId", "data-v-5eb72be7"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/entrance/ar062/StartPage.vue",
    ],
  ]),
  Jt = { class: "header" },
  Qt = { class: "title" },
  Zt = { class: "tip" },
  es = { class: "container" },
  ts = { class: "footer" },
  ss = F({
    __name: "dialog",
    setup(s) {
      const t = me(),
        a = se(),
        n = h(!1),
        { closeFirstSave: o } = ee(),
        { ActiveSotre: i, getFirstRechargeList: p } = ue(),
        u = Oe(new Date()).format("YYYY-MM-DD"),
        d = xe("firstSave", null),
        l = O(() => d.value == u),
        b = () => {
          l.value
            ? ((d.value = ""), localStorage.removeItem("firstSave"))
            : (d.value = u);
        },
        L = () => {
          (n.value = !1), o();
        },
        C = ["activity", "home", "main", "wallet", "promotion"];
      Y(
        () => a.name,
        (y) => {
          C.includes(a.name) && _();
        }
      );
      const _ = () => {
          d.value != u &&
            p().then((y) => {
              if (!y.length) {
                (n.value = !1), o();
                return;
              }
              const m = y.find((T) => T.isFinshed);
              m && (i.value.isShowFirstSaveDialog = !1), m || (n.value = !0);
            });
        },
        v = () => {
          (n.value = !1), o(!0), t.push({ name: "FirstRecharge" });
        },
        A = () => {
          (n.value = !1), o(!0), t.push({ name: "Recharge" });
        };
      return (
        H(() => {
          C.includes(a.name) && _();
        }),
        (y, m) => {
          const T = N("van-checkbox"),
            U = N("van-dialog");
          return (
            f(),
            D(
              U,
              {
                show: n.value,
                "onUpdate:show": m[1] || (m[1] = (V) => (n.value = V)),
                className: "firstSaveDialog",
              },
              {
                title: P(() => [
                  e("div", Jt, [
                    e("div", Qt, c(y.$t("firstDialogH")), 1),
                    e("div", Zt, c(y.$t("firstDialogTip")), 1),
                  ]),
                ]),
                footer: P(() => [
                  e("div", ts, [
                    $(
                      ` <div class="active" :class="{ a: isActive}" @click="changeActive"><svg-icon name="active" />{{ $t('noTipToday') }}</div> `
                    ),
                    e(
                      "div",
                      { class: pe(["active", { a: l.value }]), onClick: b },
                      [
                        w(
                          T,
                          {
                            modelValue: l.value,
                            "onUpdate:modelValue":
                              m[0] || (m[0] = (V) => (l.value = V)),
                          },
                          null,
                          8,
                          ["modelValue"]
                        ),
                        z(c(y.$t("noTipToday")), 1),
                      ],
                      2
                    ),
                    e(
                      "div",
                      { class: "btn", onClick: v },
                      c(y.$t("activity")),
                      1
                    ),
                  ]),
                ]),
                default: P(() => [
                  e("div", es, [
                    w(
                      we,
                      { list: r(i).FirstRechargeList, onGorecharge: A },
                      null,
                      8,
                      ["list"]
                    ),
                  ]),
                  e("div", { class: "close", onClick: L }),
                ]),
                _: 1,
              },
              8,
              ["show"]
            )
          );
        }
      );
    },
  });
const as = E(ss, [
    ["__scopeId", "data-v-9cd12fb2"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/components/Activity/FirstRecharge/dialog.vue",
    ],
  ]),
  os = { class: "dialog-window" },
  ns = { class: "dialog-wrapper" },
  is = { class: "dialog-title" },
  ls = { class: "dialog-content" },
  cs = { class: "dialog-window" },
  rs = { class: "dialog-wrapper" },
  us = { class: "dialog-title" },
  ds = { class: "dialog-tips" },
  vs = { class: "dialog-content" },
  _s = { class: "dialog-tips", style: { "margin-bottom": "0" } },
  ms = { class: "dialog-window" },
  ps = { class: "dialog-wrapper" },
  fs = { class: "dialog-tips", style: { "margin-top": "10px" } },
  gs = { class: "dialog-title", style: { "margin-top": "0" } },
  hs = { class: "dialog-tips" },
  bs = { class: "dialog-content" },
  ys = { class: "dialog-18" },
  ws = { class: "tip_txt" },
  ks = { class: "dialog-footer" },
  $s = { class: "dialog-18" },
  Ss = { class: "dialog-footer" },
  Cs = F({
    __name: "AllPageDialog",
    setup(s) {
      const { ActiveSotre: t } = ue(),
        {
          store: a,
          closeInvite: n,
          showFirstSave: o,
          onReturnAwards: i,
        } = ee(),
        p = h(!1),
        u = h(!1),
        d = localStorage.getItem("is18") || void 0,
        l = te(),
        b = ["poppg", "POP888", "POP555", "pop", "POP678"],
        L = O(() => b.includes(l.projectName)),
        C = (_) => {
          _
            ? (localStorage.setItem("is18", "1"), (p.value = !1))
            : (u.value = !0);
        };
      return (
        Y(
          () => L.value,
          (_) => {
            _ && (p.value = !(d && d === "1"));
          },
          { immediate: !0 }
        ),
        (_, v) => {
          const A = N("van-dialog"),
            y = he("lazy");
          return (
            f(),
            I(
              Q,
              null,
              [
                r(o) ? (f(), D(as, { key: 0 })) : $("v-if", !0),
                w(
                  A,
                  {
                    show: r(t).showReceiveDialog,
                    "onUpdate:show":
                      v[1] || (v[1] = (m) => (r(t).showReceiveDialog = m)),
                    "show-confirm-button": !1,
                    className: "noOverHidden",
                  },
                  {
                    default: P(() => [
                      e("div", os, [
                        e("div", ns, [
                          B(e("img", null, null, 512), [
                            [y, r(M)("public", "succeed")],
                          ]),
                          e("div", is, c(_.$t("awardsReceived")), 1),
                          e("div", ls, [
                            B(e("img", null, null, 512), [
                              [y, r(M)("activity/DailyTask", "amountIcon")],
                            ]),
                            e("span", null, c(r(Z)(r(t).receiveAmount)), 1),
                          ]),
                          e(
                            "div",
                            {
                              class: "dialog-btn",
                              onClick:
                                v[0] ||
                                (v[0] = (m) => (r(t).showReceiveDialog = !1)),
                            },
                            c(_.$t("confirm")),
                            1
                          ),
                        ]),
                      ]),
                    ]),
                    _: 1,
                  },
                  8,
                  ["show"]
                ),
                w(
                  A,
                  {
                    show: r(a).invite,
                    "onUpdate:show": v[3] || (v[3] = (m) => (r(a).invite = m)),
                    "show-confirm-button": !1,
                    className: "noOverHidden",
                  },
                  {
                    default: P(() => [
                      e("div", cs, [
                        e("div", rs, [
                          B(e("img", null, null, 512), [
                            [y, r(M)("public", "succeed")],
                          ]),
                          e("div", us, c(_.$t("inviteTips")), 1),
                          e("p", ds, c(_.$t("inviteAmount")), 1),
                          e("div", vs, [
                            e("span", _s, c(_.$t("commissionAmount")), 1),
                            e("span", null, c(r(Z)(r(a).rebateAmount)), 1),
                          ]),
                          e(
                            "div",
                            {
                              class: "dialog-btn",
                              onClick: v[2] || (v[2] = (m) => r(n)()),
                            },
                            c(_.$t("receive")),
                            1
                          ),
                        ]),
                      ]),
                    ]),
                    _: 1,
                  },
                  8,
                  ["show"]
                ),
                w(
                  A,
                  {
                    show: r(a).oldUser,
                    "onUpdate:show": v[5] || (v[5] = (m) => (r(a).oldUser = m)),
                    "show-confirm-button": !1,
                    "close-on-click-overlay": !0,
                    className: "noOverHidden",
                  },
                  {
                    default: P(() => [
                      e("div", ms, [
                        e("div", ps, [
                          B(e("img", null, null, 512), [
                            [y, r(M)("public", "succeed")],
                          ]),
                          e("p", fs, c(_.$t("oldPromptTip")), 1),
                          e("div", gs, c(_.$t("oldPrompt")), 1),
                          e("p", hs, c(_.$t("oldPromptGift")), 1),
                          e("div", bs, [
                            e("span", null, c(r(Z)(r(a).returnAwards)), 1),
                          ]),
                          e(
                            "div",
                            {
                              class: "dialog-btn",
                              onClick: v[4] || (v[4] = (m) => r(i)()),
                            },
                            c(_.$t("receive")),
                            1
                          ),
                        ]),
                      ]),
                    ]),
                    _: 1,
                  },
                  8,
                  ["show"]
                ),
                w(
                  A,
                  {
                    show: p.value,
                    "onUpdate:show": v[8] || (v[8] = (m) => (p.value = m)),
                    className: "custom18dialog noOverHidden",
                    "show-confirm-button": !1,
                    "close-on-click-overlay": !1,
                  },
                  {
                    default: P(() => [
                      e("div", ys, [
                        e("div", null, [
                          e(
                            "span",
                            null,
                            c(_.$t("loginTips", [r(l).projectName])),
                            1
                          ),
                          e("div", ws, c(_.$t("brazildialog1")), 1),
                        ]),
                        e("div", ks, [
                          e(
                            "div",
                            {
                              class: "btn-cnf dialog-btn",
                              onClick: v[6] || (v[6] = (m) => C(!0)),
                            },
                            c(_.$t("brazildialog2")),
                            1
                          ),
                          e(
                            "div",
                            {
                              class: "btn-cancel dialog-btn",
                              onClick: v[7] || (v[7] = (m) => C(!1)),
                            },
                            c(_.$t("brazildialog3")),
                            1
                          ),
                        ]),
                      ]),
                    ]),
                    _: 1,
                  },
                  8,
                  ["show"]
                ),
                w(
                  A,
                  {
                    show: u.value,
                    "onUpdate:show": v[10] || (v[10] = (m) => (u.value = m)),
                    className: "custom18dialog noAge",
                    "show-confirm-button": !1,
                    "close-on-click-overlay": !1,
                  },
                  {
                    default: P(() => [
                      e("div", $s, [
                        e("div", null, [
                          e("span", null, c(_.$t("brazildialog4")), 1),
                        ]),
                        e("div", Ss, [
                          e(
                            "div",
                            {
                              class: "btn-cancel dialog-btn no-btn",
                              onClick: v[9] || (v[9] = (m) => (u.value = !1)),
                            },
                            c(_.$t("confirm")),
                            1
                          ),
                        ]),
                      ]),
                    ]),
                    _: 1,
                  },
                  8,
                  ["show"]
                ),
              ],
              64
            )
          );
        }
      );
    },
  });
const Is = E(Cs, [
    ["__scopeId", "data-v-3d4fafbb"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/components/common/AllPageDialog.vue",
    ],
  ]),
  Ls = F({
    __name: "App",
    setup(s) {
      ge((S) => ({ "f13b4d11-currentFontFamily": V.value }));
      const { openAll: t } = ee(),
        a = Te(),
        n = h(!1),
        o = h(!1),
        i = se(),
        p = ke(),
        u = te(),
        { locale: d } = Fe(),
        l = ce(),
        b = h(!1),
        L = O(() => i.meta.tabBar),
        C = "public3Home",
        _ = O(() =>
          ["electronic", "blackGoldHome"].includes(C)
            ? !1
            : ![
                "/wallet/Withdraw/C2cDetail",
                "/wallet/RechargeHistory/RechargeUpiDetail",
                "/wallet/Withdraw/Upi",
                "/wallet/Withdraw/AddUpi",
                "/wallet/Withdraw/c2cCancelWithdrawal/index.vue",
                "/wallet/otherPay?type=C2C",
                "/home/game",
              ].includes(i.path)
        ),
        v = h(0),
        A = h(Math.floor(Math.random() * 1e4)),
        y = O(() => i.name + A.value),
        m = () => {
          a.on("changeKeepAliveKey", () => {
            A.value = Math.floor(Math.random() * 1e4);
          });
        };
      sessionStorage.getItem("isload")
        ? (n.value = !1)
        : ((o.value = !0),
          sessionStorage.setItem("isload", o.value.toString()),
          (n.value = !0)),
        u.getHomeSetting(),
        Y(
          () => u.getAreacode,
          (S) => {
            S && p.setNumberType(S.substring(1));
          }
        ),
        Y(
          () => u.getDL,
          (S) => {
            (d.value = S), l.updateLanguage(S), De(S), Pe(de.global.t);
          }
        ),
        setTimeout(() => {
          n.value = !1;
        }, 2e3);
      const T = h(!1),
        U = $e();
      U.$subscribe((S, x) => {
        (T.value = x.isLoading), U.setLoading(T.value);
      });
      const V = h("bahnschrift");
      let g = Se(),
        k = u.getLanguage,
        R = Ce(g, k);
      const G = async (S) => {
          const x = [
              { title: "vi", fontStyle: "bahnschrift" },
              { title: "else", fontStyle: "'Roboto', 'Inter', sans-serif" },
            ],
            X = x.findIndex((J) => J.title == R);
          X >= 0
            ? (V.value = x[X].fontStyle)
            : (V.value = x[x.length - 1].fontStyle);
        },
        q = () => {
          a.on("keyChange", () => {
            v.value++;
          }),
            a.on("changeIsGame", () => {
              (b.value = !b.value), (T.value = !T.value);
            });
        },
        W = () => {
          a.off("keyChange"),
            a.off("changeKeepAliveKey"),
            a.off("changeIsGame");
        };
      return (
        p.setNumberType((u.getAreacode || "+91").substring(1)),
        G(),
        H(() => {
          Ie() && Le(),
            t(),
            W(),
            q(),
            m(),
            localStorage.getItem("language") &&
              Ae(localStorage.getItem("language"));
        }),
        Ut(),
        (S, x) => {
          const X = N("LoadingView");
          return (
            f(),
            I(
              Q,
              null,
              [
                w(
                  X,
                  { loading: T.value, type: "loading", isGame: b.value },
                  {
                    default: P(() => [
                      (f(),
                      D(
                        r(Ue),
                        { key: v.value },
                        {
                          default: P(({ Component: J }) => [
                            (f(),
                            D(
                              Ge,
                              { max: 1 },
                              [
                                r(i).meta.keepAlive
                                  ? (f(), D(ie(J), { key: y.value }))
                                  : $("v-if", !0),
                              ],
                              1024
                            )),
                            r(i).meta.keepAlive
                              ? $("v-if", !0)
                              : (f(), D(ie(J), { key: 0 })),
                          ]),
                          _: 1,
                        }
                      )),
                      $("online custom service"),
                      _.value ? (f(), D(jt, { key: 0 })) : $("v-if", !0),
                      L.value ? (f(), D(Gt, { key: 1 })) : $("v-if", !0),
                    ]),
                    _: 1,
                  },
                  8,
                  ["loading", "isGame"]
                ),
                n.value ? (f(), D(Xt, { key: 0 })) : $("v-if", !0),
                w(Is),
              ],
              64
            )
          );
        }
      );
    },
  });
const As = E(Ls, [
  [
    "__file",
    "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/entrance/ar062/App.vue",
  ],
]);
const Ts = {
    mounted(s, t) {
      if (typeof t.value[0] != "function" || typeof t.value[1] != "number")
        throw new Error(
          "v-debounce: value must be an array that includes a function and a number"
        );
      let a = null;
      const n = t.value[0],
        o = t.value[1];
      (s.__handleClick__ = function () {
        a && clearTimeout(a),
          (a = setTimeout(() => {
            n();
          }, o || 500));
      }),
        s.addEventListener("click", s.__handleClick__);
    },
    beforeUnmount(s) {
      s.removeEventListener("click", s.__handleClick__);
    },
  },
  Ds = {
    mounted(s, t) {
      if (typeof t.value[0] != "function" || typeof t.value[1] != "number")
        throw new Error(
          "v-throttle: value must be an array that includes a function and a number"
        );
      let a = null;
      const n = t.value[0],
        o = t.value[1];
      (s.__handleClick__ = function () {
        a && clearTimeout(a),
          s.disabled ||
            ((s.disabled = !0),
            n(),
            (a = setTimeout(() => {
              s.disabled = !1;
            }, o || 500)));
      }),
        s.addEventListener("click", s.__handleClick__);
    },
    beforeUnmount(s) {
      s.removeEventListener("click", s.__handleClick__);
    },
  },
  Ps = {
    mounted(s, t) {
      s.addEventListener("input", (a) => {
        const o = s.value.replace(/\D+/g, "");
        (s.value = o), (t.value = o);
      });
    },
  },
  Bs = (s) => ({
    beforeMount: (t, a) => {
      t.classList.add("ar-lazyload");
      const { value: n } = a;
      (t.dataset.origin = n), s.observe(t);
    },
    updated(t, a) {
      (t.dataset.origin = a.value), s.observe(t);
    },
    unmounted(t, a) {
      s.unobserve(t);
    },
    mounted(t, a) {
      s.observe(t);
    },
  }),
  Ns = {
    mounted(s, t) {
      let a = 0;
      const n = t.value && t.value.wait ? t.value.wait : 3e3,
        o = (i) => {
          const p = Date.now();
          p - a >= n &&
            ((a = p), t.value && t.value.handler && t.value.handler(i));
        };
      s.addEventListener("click", o),
        (s._throttleClickCleanup = () => {
          s.removeEventListener("click", o);
        });
    },
    unmounted(s) {
      s._throttleClickCleanup && s._throttleClickCleanup(),
        delete s._throttleClickCleanup;
    },
  },
  Es = {
    mounted(s, t) {
      const { value: a } = t;
      let n = He("permission", null);
      n.value === null ||
        !a ||
        (n && (n = JSON.parse(n.value)),
        n && n[a] === !1 && (s.style.display = "none"));
    },
  },
  le = {
    debounce: Ts,
    throttle: Ds,
    onlyNum: Ps,
    throttleClick: Ns,
    haspermission: Es,
  },
  Vs = {
    install: function (s) {
      Object.keys(le).forEach((a) => {
        s.directive(a, le[a]);
      });
      const t = new IntersectionObserver(
        (a) => {
          a.forEach((n) => {
            if (n.isIntersecting) {
              const o = n.target;
              (o.src = o.dataset.origin || oe("images", "avatar")),
                (o.onerror = () => {
                  t.unobserve(o);
                  let i = o.dataset.img || oe("images", "avatar");
                  if (!i || (i != null && i.includes("undefined"))) {
                    o.onerror = null;
                    return;
                  }
                  (o.src = i), (o.style.objectFit = "contain");
                }),
                o.classList.remove("ar-lazyload"),
                t.unobserve(o);
            }
          });
        },
        { rootMargin: "0px 0px -50px 0px" }
      );
      s.directive("lazy", Bs(t));
    },
  },
  Rs = { class: "navbar-fixed" },
  Os = { class: "navbar__content" },
  xs = { class: "navbar__content-center" },
  Fs = { class: "navbar__content-title" },
  Gs = F({
    __name: "NavBar",
    props: {
      title: { type: String, default: "" },
      placeholder: { type: Boolean, default: !0 },
      leftArrow: { type: Boolean, default: !1 },
      backgroundColor: { type: String, default: "#f7f8ff" },
      classN: { type: String, default: "" },
      headLogo: { type: Boolean, default: !1 },
      headerUrl: { type: String, default: "" },
    },
    emits: ["click-left", "click-right"],
    setup(s, { emit: t }) {
      const a = h(),
        n = te(),
        o = O(() => n.getHeadLogo),
        i = () => {
          t("click-left");
        },
        p = () => {
          t("click-right");
        };
      return (
        H(() => {}),
        (u, d) => {
          const l = N("van-icon");
          return (
            f(),
            I(
              "div",
              { class: "navbar", ref_key: "navbar", ref: a },
              [
                e("div", Rs, [
                  e("div", Os, [
                    e("div", { class: "navbar__content-left", onClick: i }, [
                      K(
                        u.$slots,
                        "left",
                        {},
                        () => [
                          s.leftArrow
                            ? (f(), D(l, { key: 0, name: "arrow-left" }))
                            : $("v-if", !0),
                        ],
                        !0
                      ),
                    ]),
                    e("div", xs, [
                      s.headLogo
                        ? (f(),
                          I(
                            "div",
                            {
                              key: 0,
                              class: "headLogo",
                              style: je({
                                backgroundImage:
                                  "url(" + (s.headerUrl || o.value) + ")",
                              }),
                            },
                            null,
                            4
                          ))
                        : $("v-if", !0),
                      K(
                        u.$slots,
                        "center",
                        {},
                        () => [e("div", Fs, c(s.title), 1)],
                        !0
                      ),
                    ]),
                    e("div", { class: "navbar__content-right", onClick: p }, [
                      K(u.$slots, "right", {}, void 0, !0),
                    ]),
                  ]),
                ]),
              ],
              512
            )
          );
        }
      );
    },
  });
const Us = E(Gs, [
    ["__scopeId", "data-v-12a80a3e"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/components/common/NavBar.vue",
    ],
  ]),
  Hs = { class: "ar-loading-view" },
  js = { class: "loading-wrapper" },
  Ms = { class: "com__box" },
  zs = ze(
    '<div class="loading" data-v-647954c7><div class="shape shape-1" data-v-647954c7></div><div class="shape shape-2" data-v-647954c7></div><div class="shape shape-3" data-v-647954c7></div><div class="shape shape-4" data-v-647954c7></div></div>',
    1
  ),
  Ks = { class: "skeleton-wrapper" },
  Ys = { class: "iosDialog" },
  qs = { class: "title" },
  Ws = { class: "websit_info" },
  Xs = ["src"],
  Js = { class: "link" },
  Qs = { class: "text" },
  Zs = { class: "text" },
  ea = { class: "text" },
  ta = ["src"],
  sa = F({
    __name: "LoadingView",
    props: {
      loading: { type: Boolean, required: !0 },
      type: { type: String, required: !0 },
      isGame: { type: Boolean, required: !0 },
    },
    setup(s) {
      const t = s,
        a = h();
      let n = null;
      const { homeState: o, downloadIcon: i } = Be(),
        { getSelfCustomerServiceLink: p } = re({ ServerType: 2 }),
        u = window.location.href,
        d = O(() => location.origin || "");
      return (
        H(async () => {
          if (u.includes("?")) {
            const b = new URLSearchParams(u.split("?")[1]);
            b.size && b.get("goTo") === "worktraking" && p("worktraking");
          }
          await Me(),
            (n = (
              await ve(
                () => import("./chunk.lottie-815c6f41.js").then((b) => b.l),
                []
              )
            ).loadAnimation({
              container: a.value,
              renderer: "svg",
              loop: !0,
              autoplay: !0,
              path: "/data.json",
            }));
        }),
        Y(
          () => t.loading,
          () => {
            t.type === "loading" &&
              !t.isGame &&
              (t.loading ? n && n.play() : n && n.stop());
          }
        ),
        fe(() => {
          n && n.destroy(), (n = null);
        }),
        (l, b) => {
          const L = N("VanSkeleton"),
            C = N("svg-icon"),
            _ = N("van-popup");
          return (
            f(),
            I(
              Q,
              null,
              [
                B(
                  e(
                    "div",
                    Hs,
                    [
                      K(
                        l.$slots,
                        "template",
                        {},
                        () => [
                          B(
                            e(
                              "div",
                              js,
                              [
                                $(" <VanLoading /> "),
                                B(
                                  e(
                                    "div",
                                    {
                                      ref_key: "element",
                                      ref: a,
                                      class: "loading-animat",
                                    },
                                    null,
                                    512
                                  ),
                                  [[j, !l.isGame]]
                                ),
                                B(
                                  e(
                                    "div",
                                    Ms,
                                    [$(" loading "), zs, $(" 说明：组件名 ")],
                                    512
                                  ),
                                  [[j, l.isGame]]
                                ),
                                $(' <div class="animation"></div> '),
                              ],
                              512
                            ),
                            [[j, l.type === "loading"]]
                          ),
                          B(
                            e(
                              "div",
                              Ks,
                              [
                                w(L, { row: 10 }),
                                w(L, { title: "", avatar: "", row: 5 }),
                                w(L, { title: "", row: 5 }),
                              ],
                              512
                            ),
                            [[j, l.type === "skeleton"]]
                          ),
                        ],
                        !0
                      ),
                    ],
                    512
                  ),
                  [[j, l.loading]]
                ),
                K(l.$slots, "default", {}, void 0, !0),
                w(
                  _,
                  {
                    show: r(o).iosDialog,
                    "onUpdate:show":
                      b[0] || (b[0] = (v) => (r(o).iosDialog = v)),
                    round: "",
                    closeable: "",
                    position: "bottom",
                    style: { height: "40%" },
                  },
                  {
                    default: P(() => [
                      e("div", Ys, [
                        e("div", qs, c(l.$t("pwaInstall")), 1),
                        e("div", Ws, [
                          e("img", { class: "icon", src: r(i) }, null, 8, Xs),
                          e("div", Js, [
                            e("div", null, c(d.value.split("://")[1]), 1),
                            e("div", null, c(d.value), 1),
                          ]),
                        ]),
                        e("div", Qs, [
                          z("1. " + c(l.$t("pwaText1")) + " ", 1),
                          w(C, { name: "share" }),
                        ]),
                        e("div", Zs, [
                          z("2. " + c(l.$t("pwaText2")) + " ", 1),
                          e("span", null, [
                            z(c(l.$t("pwaText3")) + " ", 1),
                            w(C, { name: "add_icon" }),
                          ]),
                        ]),
                        e("div", ea, [
                          z("3. " + c(l.$t("pwaText4")) + " ", 1),
                          e("img", { class: "icon", src: r(i) }, null, 8, ta),
                        ]),
                      ]),
                    ]),
                    _: 1,
                  },
                  8,
                  ["show"]
                ),
              ],
              64
            )
          );
        }
      );
    },
  });
const aa = E(sa, [
  ["__scopeId", "data-v-647954c7"],
  [
    "__file",
    "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/components/common/LoadingView.vue",
  ],
]);
const oa = ["xlink:href"],
  na = {
    __name: "svgIcons",
    props: {
      name: { type: String, required: !0 },
      color: { type: String, default: "" },
    },
    setup(s) {
      const t = s,
        a = O(() => `#icon-${t.name}`),
        n = O(() => (t.name ? `svg-icon icon-${t.name}` : "svg-icon"));
      return (o, i) => (
        f(),
        I(
          "svg",
          Ke({ class: n.value }, o.$attrs, { style: { color: s.color } }),
          [e("use", { "xlink:href": a.value }, null, 8, oa)],
          16
        )
      );
    },
  },
  ia = E(na, [
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/components/common/svgIcons.vue",
    ],
  ]),
  la = { class: "ar-searchbar__selector" },
  ca = { class: "ar-searchbar__selector-default" },
  ra = F({
    __name: "ArSelect",
    props: { selectName: { type: String, default: "" } },
    emits: ["click-select"],
    setup(s, { emit: t }) {
      const a = () => {
        t("click-select");
      };
      return (n, o) => {
        const i = N("van-icon");
        return (
          f(),
          I("div", la, [
            e("div", { onClick: a }, [
              e("span", ca, c(s.selectName.replace("G9", "9G")), 1),
              w(i, { name: "arrow-down" }),
            ]),
          ])
        );
      };
    },
  });
const ua = E(ra, [
    ["__scopeId", "data-v-fa757a88"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/components/common/ArSelect.vue",
    ],
  ]),
  da = (s) => {
    s.component("NavBar", Us),
      s.component("LoadingView", aa),
      s.component("ArSelect", ua),
      s.component("svg-icon", ia),
      s
        .use(Ye)
        .use(qe)
        .use(We)
        .use(Xe)
        .use(Je)
        .use(Qe)
        .use(Ze)
        .use(et)
        .use(tt)
        .use(st)
        .use(at)
        .use(ot)
        .use(nt)
        .use(it)
        .use(lt)
        .use(ct)
        .use(rt)
        .use(ut)
        .use(dt)
        .use(vt)
        .use(_t)
        .use(mt)
        .use(pt)
        .use(ft)
        .use(gt)
        .use(ht)
        .use(bt)
        .use(yt)
        .use(wt)
        .use(kt)
        .use($t)
        .use(St)
        .use(Ct)
        .use(It)
        .use(Lt)
        .use(At)
        .use(Tt)
        .use(de)
        .use(Vs)
        .use(Dt)
        .use(Pt);
    let t = s.config.globalProperties,
      a = {};
    (a.TopHeight = 38),
      Object.keys(ne.refiter).forEach((n) => {
        a[n] = ne.refiter[n];
      }),
      (t.$u = a);
  };
({}.VITE_POINT && Ne[{}.VITE_POINT]());
_e.addRoute({
  path: "/",
  name: "home",
  component: () =>
    ve(
      () => import("./page-home-0b189372.js").then((s) => s.Y),
      [
        "assets/js/page-home-0b189372.js",
        "assets/js/common.modules-808d772c.js",
        "assets/js/chunk.lottie-815c6f41.js",
        "assets/css/common-8abe0886.css",
        "assets/js/page-activity-13d9fcea.js",
        "assets/js/native/index-641666a6.js",
        "assets/js/en-0a38101b.js",
        "assets/css/page-activity-d32f0127.css",
        "assets/css/page-home-3ee6790d.css",
      ]
    ),
  meta: { title: "home", tabBar: !0, keepAlive: !1 },
});
const ae = Bt(As),
  ye = Nt();
da(ae);
ye.use(Et);
ae.use(_e).use(ye);
ae.mount("#app");
//# sourceMappingURL=index-9991b4f9.js.map
