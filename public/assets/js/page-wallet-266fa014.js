import {
  R as oe,
  M as q,
  N as Ie,
  Y as fe,
  r as S,
  C as Ce,
  T as L,
  m as o,
  n as e,
  X as h,
  J as a,
  W as t,
  aa as w,
  H as ut,
  U as ne,
  V as Ne,
  o as n,
  ae as ee,
  p as Yt,
  ak as Oe,
  al as Le,
  K as Be,
  ac as te,
  Q as Ze,
  af as _e,
  ar as Pe,
  ad as V,
  I as Ge,
  P as $t,
  t as re,
  B as Qt,
  av as Ot,
  aT as Bn,
  F as qt,
  aj as Te,
  a5 as Pn,
  ab as rt,
  ap as Lt,
  aE as nt,
  v as Mt,
  ai as Wn,
  a9 as ua,
  ax as Pa,
  Z as pt,
  ag as Wa,
  ah as ha,
  a0 as On,
  D as Ln,
  b8 as Mn,
  b9 as va,
} from "./common.modules-808d772c.js";
import {
  h as qn,
  G as Zt,
  b6 as Vn,
  a as et,
  bn as wt,
  A as ae,
  cI as jn,
  cJ as xn,
  bp as At,
  o as ve,
  g as $e,
  _ as ie,
  bv as vt,
  bw as qe,
  a6 as De,
  D as st,
  cK as Hn,
  cL as ma,
  cM as Oa,
  S as Ve,
  cN as En,
  c as Fn,
  d as zn,
  cO as La,
  cP as Kn,
  cQ as Sa,
  cR as Dt,
  cS as Gn,
  v as ia,
  w as ra,
  y as ca,
  cT as Qn,
  cU as Yn,
  cV as Zn,
  a9 as Ma,
  cW as Xn,
  cX as Jn,
  cY as es,
  cZ as ts,
  c_ as as,
  c$ as ns,
  d0 as Na,
  d1 as ss,
  d2 as ls,
  d3 as os,
  d4 as is,
  d5 as rs,
  am as Vt,
  d6 as cs,
  d7 as ds,
  d8 as qa,
  d9 as Va,
  j as us,
  cq as vs,
  cH as fa,
  i as ge,
  cA as ja,
  b as Ut,
  da as pa,
  e as xa,
  K as Xt,
  a7 as Bt,
  L as wa,
  bt as ps,
  V as _s,
  db as hs,
  dc as ms,
  dd as fs,
  f as yt,
  de as ws,
  df as Ha,
  dg as _t,
  u as Jt,
  dh as ys,
  di as Ea,
  N as gs,
  ce as Gt,
  bK as $s,
  dj as Ra,
  r as ks,
  dk as bs,
  dl as kt,
  cy as bt,
  be as Je,
  dm as Cs,
  c9 as ya,
  dn as ea,
  dp as Ts,
  dq as Is,
  dr as Ss,
  ds as Ns,
  dt as Rs,
  du as Ds,
  dv as As,
  dw as Fa,
  dx as Us,
  dy as Bs,
  dz as Ps,
  dA as Ws,
  dB as Os,
} from "./page-activity-13d9fcea.js";
import { A as za } from "./page-main-8cb40a2e.js";
import { N as Ls, C as Ka, v as Ga, a as Qa } from "./page-home-0b189372.js";
import { c as Ms } from "./page-login-71cae96e.js";
import { u as Ct, S as Tt } from "./page-test-612ecc0a.js";
import { S as qs } from "./page-promotion-c173e0d1.js";
window.getBuildInfo = function () {
  return {
    buildTime: "2/27/2025, 7:58:22 PM",
    branch: " commitId:833835e132241b764ac1a21b6d8d710c9861a259",
  };
};
const Vs = { class: "wallet-container" },
  js = { class: "wallet-container-header" },
  xs = { class: "wallet-container-header-belly" },
  Hs = { key: 0 },
  Es = { class: "total" },
  Fs = { class: "total" },
  zs = { class: "wallet-container-content" },
  Ks = { class: "container" },
  Gs = { class: "progressBars" },
  Qs = { class: "progressBarsL" },
  Ys = { class: "progressBarsR" },
  Zs = { class: "recycleBtnD" },
  Xs = { key: 1, class: "recycleBtn disable" },
  Js = { class: "userDetail" },
  el = ["onClick"],
  tl = { class: "imgD" },
  al = ["src"],
  nl = { key: 0, class: "gameList" },
  sl = { class: "money" },
  ll = { key: 1, class: "gameList" },
  ol = oe({
    __name: "index",
    setup(y) {
      qn();
      const l = Zt(),
        v = q(() => l.userInfo),
        { downAppTip: c } = Vn(),
        u = At(),
        { t: i } = Ie(),
        p = fe(),
        { setLoading: _ } = et(),
        $ = wt(),
        b = {
          recharge: {
            title: i("recharge"),
            icon: "rechargeIcon",
            link: "Recharge",
          },
          withdraw: {
            title: i("withdraw"),
            icon: "widthdrawBlue",
            link: "Withdraw",
          },
          rechargeHistory: {
            title: i("rechargeRecords"),
            icon: "rechargeHistory",
            link: "RechargeHistory",
          },
          withdrawHistory: {
            title: i("withdrawRecords"),
            icon: "withdrawHistory",
            link: "WithdrawHistory",
          },
        },
        s = async (G) => {
          G == "Recharge" || G == "Withdraw"
            ? await c(G)
            : (G === "RechargeHistory" && u.emit("changeKeepAliveKey"),
              p.push({ name: G }));
        };
      let m = S([]),
        d = 0,
        R = 0,
        C = 0,
        A = "0%",
        N = 0,
        f = 0,
        T = "0%";
      const k = new Date().getTime() / 1e3,
        I = S(0),
        D = S(0),
        O = S(0);
      async function K() {
        _(!0);
        const G = await ae(jn());
        G &&
          ($.setTimestampLast(k),
          $.setAllwallets(G == null ? void 0 : G.data),
          Q(G == null ? void 0 : G.data)),
          _(!1);
      }
      async function P() {
        if (O.value) return;
        const G = await ae(xn());
        G ? ((O.value = 5), (d = G.data.amount), z()) : (O.value = 0);
      }
      const z = async () => {
        if (O.value == 0) {
          _(!0), await K(), _(!1);
          return;
        }
        setTimeout(() => {
          (O.value -= 1), z();
        }, 1e3);
      };
      function Q(G) {
        if (!G) return;
        v.value.isShowWalletTotalCT == "1" &&
          ((I.value = G.totalWithdraw || 0), (D.value = G.totalRecharge || 0)),
          (m.value = G.thidGameBalanceList || []);
        let F = G.thidGameBalanceList || [];
        if (((R = 0), (N = 0), F))
          for (var j of F)
            j.vendorCode === "Lottery" ? (R += j.balance) : (N += j.balance);
        (d = R + N),
          d > 0
            ? ((C = Math.round((R / d) * 1e4) / 100),
              (f = Math.round((N / d) * 1e4) / 100),
              (A = C + "%"),
              (T = f + "%"))
            : ((C = 0), (f = 0));
      }
      return (
        Ce(async () => {
          $.getTimestampLast == 0 || k - $.getTimestampLast >= 6
            ? await K()
            : Q($.getAllwallets);
        }),
        (G, F) => {
          const j = L("NavBar"),
            W = L("svg-icon"),
            U = L("van-circle");
          return (
            n(),
            o("div", Vs, [
              e("div", js, [
                h(
                  j,
                  {
                    title: a(i)("wallet"),
                    class: "main",
                    "left-arrow": "",
                    onClickLeft: F[0] || (F[0] = (E) => a(p).go(-1)),
                  },
                  null,
                  8,
                  ["title"]
                ),
                e("div", xs, [
                  h(W, { name: "wallet1" }),
                  e("div", null, t(a(ve)(a(d))), 1),
                  e("span", null, t(a(i)("totalBalance")), 1),
                  v.value.isShowWalletTotalCT == "1"
                    ? (n(),
                      o("div", Hs, [
                        e("div", null, [
                          e("p", Es, t(I.value), 1),
                          e("p", null, t(a(i)("totalWithdraw")), 1),
                        ]),
                        e("div", null, [
                          e("p", Fs, t(D.value), 1),
                          e("p", null, t(a(i)("totalRechargeAmount")), 1),
                        ]),
                      ]))
                    : w("v-if", !0),
                ]),
              ]),
              e("div", zs, [
                e("div", Ks, [
                  e("div", Gs, [
                    e("div", Qs, [
                      h(
                        U,
                        {
                          "current-rate": a(C),
                          "onUpdate:currentRate":
                            F[1] ||
                            (F[1] = (E) => (ut(C) ? (C.value = E) : (C = E))),
                          speed: 100,
                          text: a(A),
                          "stroke-width": "100",
                          "stroke-linecap": "butt",
                        },
                        null,
                        8,
                        ["current-rate", "text"]
                      ),
                      e("h3", null, t(a(ve)(a(R))), 1),
                      e("span", null, t(a(i)("mainWallet")), 1),
                    ]),
                    e("div", Ys, [
                      h(
                        U,
                        {
                          "current-rate": a(f),
                          "onUpdate:currentRate":
                            F[2] ||
                            (F[2] = (E) => (ut(f) ? (f.value = E) : (f = E))),
                          speed: 100,
                          text: a(T),
                          "stroke-width": "100",
                          "stroke-linecap": "butt",
                        },
                        null,
                        8,
                        ["current-rate", "text"]
                      ),
                      e("h3", null, t(a(ve)(a(N))), 1),
                      e("span", null, t(a(i)("thirdPartyWallet")), 1),
                    ]),
                  ]),
                  e("div", Zs, [
                    O.value == 0
                      ? (n(),
                        o(
                          "button",
                          { key: 0, class: "recycleBtn", onClick: P },
                          t(a(i)("oneClickRecovery")),
                          1
                        ))
                      : (n(),
                        o(
                          "button",
                          Xs,
                          t(a(i)("recycling")) + " " + t(O.value),
                          1
                        )),
                  ]),
                  e("div", Js, [
                    (n(),
                    o(
                      ne,
                      null,
                      Ne(b, (E, H) =>
                        e(
                          "div",
                          { key: H, onClick: (M) => s(E.link) },
                          [
                            e("div", tl, [
                              e(
                                "img",
                                { src: a($e)("wallet", E.icon) },
                                null,
                                8,
                                al
                              ),
                            ]),
                            e("span", null, t(E.title), 1),
                          ],
                          8,
                          el
                        )
                      ),
                      64
                    )),
                  ]),
                ]),
                a(m)
                  ? (n(),
                    o("div", nl, [
                      (n(!0),
                      o(
                        ne,
                        null,
                        Ne(
                          a(m),
                          (E, H) => (
                            n(),
                            o(
                              "div",
                              {
                                class: ee([
                                  "box",
                                  E.balance > 0 ? "select" : "",
                                ]),
                                key: H,
                              },
                              [
                                h(W, { name: E.vendorCode }, null, 8, ["name"]),
                                e("h3", sl, t(a(ve)(E.balance, " ")), 1),
                                e(
                                  "span",
                                  null,
                                  t(E.vendorCode.replace("G9", "9G")),
                                  1
                                ),
                              ],
                              2
                            )
                          )
                        ),
                        128
                      )),
                    ]))
                  : (n(), o("div", ll, [e("div", null, t(a(i)("noData")), 1)])),
              ]),
            ])
          );
        }
      );
    },
  });
const il = ie(ol, [
    ["__scopeId", "data-v-0dabd3fc"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/wallet/index.vue",
    ],
  ]),
  q0 = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: il },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  It = (y) => (Oe("data-v-63c604a3"), (y = y()), Le(), y),
  rl = { class: "WHD__container" },
  cl = ["src"],
  dl = { class: "WHD__container-body" },
  ul = { class: "container" },
  vl = { class: "top ar-1px-b" },
  pl = ["src"],
  _l = It(() => e("span", null, "Bank Card 充值", -1)),
  hl = Yt(
    '<div class="item" data-v-63c604a3><div data-v-63c604a3><span data-v-63c604a3>订单金额</span><span class="yellow" data-v-63c604a3>$8888.88</span></div><div data-v-63c604a3><span data-v-63c604a3>扣除金额</span><span class="black" data-v-63c604a3>$8888.88</span></div><div data-v-63c604a3><span data-v-63c604a3>到账金额</span><span class="black" data-v-63c604a3>$8888.88</span></div><div data-v-63c604a3><span data-v-63c604a3>订单时间</span><span data-v-63c604a3>2022-06-01</span></div></div>',
    1
  ),
  ml = { class: "mImg" },
  fl = ["src"],
  wl = { class: "item" },
  yl = It(() => e("span", null, "UTR", -1)),
  gl = It(() => e("span", null, "202246892345", -1)),
  $l = It(() => e("span", null, "订单号", -1)),
  kl = It(() => e("span", null, "2022102518543345000113", -1)),
  bl = It(() => e("span", null, "支付时间", -1)),
  Cl = It(() => e("span", null, "2022-06-20 15：15：16", -1)),
  Tl = Yt(
    '<div class="containerB" data-v-63c604a3><div class="top ar-1px-b" data-v-63c604a3><span data-v-63c604a3>银行名称</span></div><div class="item" data-v-63c604a3><div data-v-63c604a3><span class="red" data-v-63c604a3>Account Name</span><span data-v-63c604a3>SAWARN TELECOM</span></div><div data-v-63c604a3><span class="red" data-v-63c604a3>Bank Number</span><span data-v-63c604a3>0005123100000315</span></div><div data-v-63c604a3><span class="red" data-v-63c604a3>Order Number</span><span data-v-63c604a3>2022102518543345000113</span></div></div></div>',
    1
  ),
  Il = oe({
    __name: "index",
    setup(y) {
      const l = fe();
      function v() {
        l.back();
      }
      const c = history.state.paramValue || 1;
      return (u, i) => {
        const p = L("NavBar"),
          _ = L("svg-icon");
        return (
          n(),
          o("div", rl, [
            h(
              p,
              {
                title: "",
                classN: `bg${a(c)}`,
                "left-arrow": "",
                onClickLeft: v,
              },
              null,
              8,
              ["classN"]
            ),
            e(
              "div",
              { class: ee(["WHD__container-header", `bg${a(c)}`]) },
              [
                e("div", null, [
                  e("h1", null, t(u.$t(a(vt)(a(qe).RechargeState, a(c)))), 1),
                  e(
                    "span",
                    null,
                    t(u.$t(a(vt)(a(qe).RStateCorrelationT, a(c)))),
                    1
                  ),
                ]),
                e(
                  "img",
                  {
                    src: a($e)(
                      "wallet/recharge/rechargeRecords/state",
                      `${a(c)}`
                    ),
                  },
                  null,
                  8,
                  cl
                ),
              ],
              2
            ),
            e("div", dl, [
              e("div", ul, [
                e("div", vl, [
                  e(
                    "img",
                    { src: a($e)("wallet/withdraw/withdrawHistory", "bc") },
                    null,
                    8,
                    pl
                  ),
                  _l,
                ]),
                hl,
                e("div", ml, [
                  e(
                    "img",
                    {
                      src: a($e)("wallet/withdraw/withdrawHistory", "moonBar"),
                    },
                    null,
                    8,
                    fl
                  ),
                ]),
                e("div", wl, [
                  e("div", null, [
                    yl,
                    gl,
                    h(_, {
                      onClick: i[0] || (i[0] = ($) => a(De)("1414")),
                      name: "copy",
                    }),
                  ]),
                  e("div", null, [
                    $l,
                    kl,
                    h(_, {
                      onClick: i[1] || (i[1] = ($) => a(De)("1414")),
                      name: "copy",
                    }),
                  ]),
                  e("div", null, [
                    bl,
                    Cl,
                    h(_, {
                      onClick: i[2] || (i[2] = ($) => a(De)("1414")),
                      name: "copy",
                    }),
                  ]),
                ]),
              ]),
              Tl,
            ]),
          ])
        );
      };
    },
  });
const Sl = ie(Il, [
    ["__scopeId", "data-v-63c604a3"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/wallet/BankStatus/index.vue",
    ],
  ]),
  V0 = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: Sl },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  Nl = (y) => (Oe("data-v-b22f1e4e"), (y = y()), Le(), y),
  Rl = { class: "cancel_recharge" },
  Dl = { class: "info" },
  Al = { class: "info_item" },
  Ul = Nl(() => e("div", null, "UPI ID", -1)),
  Bl = { class: "user_name" },
  Pl = { class: "info_item" },
  Wl = { class: "money" },
  Ol = { class: "info_item" },
  Ll = { class: "order_num" },
  Ml = { class: "time" },
  ql = { class: "cancel_content" },
  Vl = { class: "title" },
  jl = ["onClick"],
  xl = { class: "radio_title" },
  Hl = ["placeholder", "disabled"],
  El = { class: "tip" },
  Fl = { class: "cancen_model_cnt" },
  zl = oe({
    __name: "index",
    setup(y) {
      const { t: l } = Ie(),
        v = At(),
        c = S(""),
        u = S(!1),
        i = S(-1),
        p = S(),
        _ = fe(),
        $ = Be([]),
        b = () => {
          _.back();
        },
        s = async () => {
          await d(), (u.value = !1);
        },
        m = q(() => {
          var A;
          return i.value === 4
            ? c.value
            : (A = $.find((N) => N.id === i.value)) == null
            ? void 0
            : A.reasonText;
        }),
        d = async () => {
          var f;
          let A = {
            orderId: (f = p.value) == null ? void 0 : f.id,
            cancelReason: m.value,
          };
          (await ae(Hn(A))) &&
            (Ze(l("code244")),
            v.emit("changeKeepAliveKey"),
            window.history.replaceState(null, "", window.location.href),
            _.replace({ name: "RechargeHistory", query: { type: 1 } }));
        },
        R = async (A) => {
          const N = await ae(ma({ orderId: A }));
          N && (p.value = N.data);
        },
        C = async () => {
          const A = await ae(Oa({ type: 0 }));
          A && $.unshift(...A.data);
        };
      return (
        Ce(async () => {
          const A = Number(_.currentRoute.value.query.orderNo);
          await R(A), await C();
        }),
        (A, N) => {
          var k, I, D, O;
          const f = L("NavBar"),
            T = L("van-divider");
          return (
            n(),
            o("div", Rl, [
              h(
                f,
                {
                  title: A.$t("concelOrder"),
                  "left-arrow": "",
                  onClickLeft: b,
                },
                null,
                8,
                ["title"]
              ),
              e("div", Dl, [
                e("div", Al, [
                  Ul,
                  e(
                    "span",
                    Bl,
                    t((k = p.value) == null ? void 0 : k.sellerAccountNo),
                    1
                  ),
                ]),
                e("div", Pl, [
                  e("div", null, t(A.$t("amount")), 1),
                  e(
                    "span",
                    Wl,
                    "₹ " + t((I = p.value) == null ? void 0 : I.orderAmount),
                    1
                  ),
                ]),
                h(T),
                e("div", Ol, [
                  e(
                    "div",
                    Ll,
                    t((D = p.value) == null ? void 0 : D.orderNo),
                    1
                  ),
                  e(
                    "span",
                    Ml,
                    t((O = p.value) == null ? void 0 : O.createTime),
                    1
                  ),
                ]),
              ]),
              e("div", ql, [
                e("div", Vl, t(A.$t("cancelReason")), 1),
                (n(!0),
                o(
                  ne,
                  null,
                  Ne(
                    $,
                    (K) => (
                      n(),
                      o(
                        "div",
                        {
                          class: ee([
                            "cancel_radio",
                            { radio_active: i.value === K.id },
                          ]),
                          key: K.id,
                          onClick: () => {
                            (i.value = K.id), i.value !== 4 && (c.value = "");
                          },
                        },
                        [
                          e("span", xl, t(K.reasonText), 1),
                          K.id === 4
                            ? _e(
                                (n(),
                                o(
                                  "textarea",
                                  {
                                    key: 0,
                                    class: "textarea_input",
                                    "onUpdate:modelValue":
                                      N[0] || (N[0] = (P) => (c.value = P)),
                                    placeholder: A.$t("enterOtherReason"),
                                    disabled: i.value !== 4,
                                  },
                                  null,
                                  8,
                                  Hl
                                )),
                                [[Pe, c.value]]
                              )
                            : w("v-if", !0),
                        ],
                        10,
                        jl
                      )
                    )
                  ),
                  128
                )),
              ]),
              e("div", El, t(A.$t("c2cTip15")), 1),
              e(
                "div",
                {
                  class: "cancel_btn",
                  onClick: N[1] || (N[1] = (K) => (u.value = !0)),
                },
                t(A.$t("confirmCancel")),
                1
              ),
              h(
                st,
                {
                  show: u.value,
                  "onUpdate:show": N[2] || (N[2] = (K) => (u.value = K)),
                  onConfirm: s,
                  "show-cancel-btn": !0,
                  confirmText: A.$t("confirmCancel"),
                  cancelText: A.$t("cancel"),
                  title: A.$t("cancelDeal"),
                },
                {
                  content: te(() => [e("div", Fl, t(A.$t("orderDesc2")), 1)]),
                  _: 1,
                },
                8,
                ["show", "confirmText", "cancelText", "title"]
              ),
            ])
          );
        }
      );
    },
  });
const Kl = ie(zl, [
    ["__scopeId", "data-v-b22f1e4e"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/wallet/CancelRecharge/index.vue",
    ],
  ]),
  j0 = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: Kl },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  Ya = (y) => (Oe("data-v-877972de"), (y = y()), Le(), y),
  Gl = { class: "orderCancel__container" },
  Ql = { class: "orderCancel__container-header" },
  Yl = { class: "orderCancel__container-header__details" },
  Zl = Ya(() => e("div", { class: "divider" }, null, -1)),
  Xl = Ya(() =>
    e(
      "div",
      { class: "orderCancel__container-header__footer" },
      [
        e("span", null, "MS2022102618415496"),
        e("span", null, "2022-06-01 15:15:15"),
      ],
      -1
    )
  ),
  Jl = { class: "orderCancel__container-reason" },
  eo = ["onClick"],
  to = ["placeholder"],
  ao = { class: "orderCancel__container-tip" },
  no = oe({
    __name: "index",
    setup(y) {
      const { t: l } = Ie(),
        v = fe(),
        c = S(1),
        u = S(""),
        i = S(!1),
        p = [
          { name: "Account Name", value: "SAWARN TELECOM" },
          { name: "Bank Number", value: "00051231000000315" },
          { name: "Order Number", value: "2022102518543345000113" },
          { name: "Payment Amount", value: "฿8888.00" },
        ],
        _ = [
          { value: 1, label: l("c2cTip17") },
          { value: 2, label: l("c2cTip17") },
          { value: 3, label: l("c2cTip17") },
          { value: 4, label: l("other") },
        ];
      return ($, b) => {
        const s = L("NavBar");
        return (
          n(),
          o(
            ne,
            null,
            [
              e("div", Gl, [
                h(
                  s,
                  {
                    "left-arrow": !0,
                    onClickLeft: b[0] || (b[0] = (m) => a(v).back()),
                  },
                  { center: te(() => [V(t($.$t("concelOrder")), 1)]), _: 1 }
                ),
                e("div", Ql, [
                  (n(),
                  o(
                    ne,
                    null,
                    Ne(p, (m, d) =>
                      e("div", Yl, [
                        e("span", null, t(m.name), 1),
                        e("span", null, t(m.value), 1),
                      ])
                    ),
                    64
                  )),
                  Zl,
                  Xl,
                ]),
                e("div", Jl, [
                  e("h1", null, t($.$t("cancelReason")), 1),
                  (n(),
                  o(
                    ne,
                    null,
                    Ne(_, (m, d) =>
                      e(
                        "div",
                        {
                          class: ee([
                            "orderCancel__container-reason__item",
                            { selected: m.value === c.value },
                          ]),
                          onClick: (R) => (c.value = m.value),
                          key: d,
                        },
                        [e("span", null, t(m.label), 1)],
                        10,
                        eo
                      )
                    ),
                    64
                  )),
                  _e(
                    e(
                      "textarea",
                      {
                        "onUpdate:modelValue":
                          b[1] || (b[1] = (m) => (u.value = m)),
                        class: ee({ active: c.value === 4 }),
                        placeholder: $.$t("enterOtherReason"),
                      },
                      null,
                      10,
                      to
                    ),
                    [[Pe, u.value]]
                  ),
                ]),
                e("div", ao, t($.$t("orderDesc1")), 1),
              ]),
              e(
                "div",
                {
                  class: "orderCancel__container-button",
                  onClick: b[2] || (b[2] = (m) => (i.value = !0)),
                },
                t($.$t("confirmCancel")),
                1
              ),
              h(
                st,
                {
                  show: i.value,
                  "onUpdate:show": b[3] || (b[3] = (m) => (i.value = m)),
                  title: $.$t("cancelDeal"),
                  "cancel-text": $.$t("close"),
                  "confirm-text": $.$t("confirmCancel"),
                },
                { content: te(() => [V(t($.$t("orderDesc2")), 1)]), _: 1 },
                8,
                ["show", "title", "cancel-text", "confirm-text"]
              ),
            ],
            64
          )
        );
      };
    },
  });
const so = ie(no, [
    ["__scopeId", "data-v-877972de"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/wallet/OrderCancel/index.vue",
    ],
  ]),
  x0 = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: so },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  r = Be({
    rechangeUpiShow: !1,
    rechargeSubmitBtnStatus: !1,
    currentMenu: 0,
    rechargeType: [],
    bankList: [],
    rechargeTypes: [],
    bank_local: [],
    quickList: [],
    C2CQuickList: [],
    priceRange: { min: 0, max: 0 },
    currentPayType: {},
    isRechargeInputDialog:
      JSON.parse(localStorage.getItem("userInfo") || "{}")
        .isOpenOfficialRechargeInputDialog === "1",
    amount: void 0,
    numberPayAmount: void 0,
    numberExchangeRate: 0,
    validateAmount: "",
    currentQuickIndex: -1,
    rechargeDialogVisible: !1,
    bankInfo: {},
    currentBankIndex: 0,
    isC2COrder: !1,
    C2COrderInfo: void 0,
    isBankOrder: !1,
    bankOrderInfo: void 0,
    isUsdtOrder: !1,
    currentPayId: 0,
    localUsdtInfo: [],
    currentLocalUsdtIndex: 0,
    usdtOrderInfo: {},
    orderDetail: {},
    bankUTR: "",
    localUpiUTR: "",
    upiOrderInfo: void 0,
    isUpiOrder: !1,
    CreateUpiOrderRep: void 0,
    otherBankName: "",
    thirdPayBankList: [],
    selectOtherBank: void 0,
    arPayInfo: void 0,
    isArPayOrder: !1,
    isRsnPayOrder: !1,
    rsnInfo: { balance: 0, walletActivationStatus: 0, walletAddress: "" },
  }),
  lo = [9, 10, 18, 19],
  oo = [11, 16, 19],
  da = S(),
  Da = S(1),
  Wt = S(),
  Aa = S(!1),
  Ua = S(!1),
  ht = () => {
    const { t: y } = Ie(),
      l = At(),
      v = q(() => U.value === 20),
      c = q(() => U.value === 21),
      u = q(() => U.value === 22),
      p = Zt().getUserInfo,
      _ = q(() => p.uRate),
      $ = q(() => p.trxRate),
      b = q(() => p.isOpenOfficialRechargeInputDialog === "1"),
      s = q(
        () => p.isShowRechargeBankList === "1" || ![9, 10].includes(U.value)
      ),
      m = q(() => oo.includes(U.value)),
      d = fe(),
      R = S(!1),
      C = S(!1),
      A = S([]),
      N = S(!1),
      f = S(!1),
      T = S(0),
      k = S(0),
      I = S(!1),
      D = S(!1),
      O = S(""),
      K = S(!1),
      P = q(() => Ve().getDollarSign),
      z = S(!1),
      Q = (B) => {
        da.value = B;
      },
      G = {
        11: {
          key: "USDT",
          unit: "USDT",
          selectText: y("selectUSDTNum"),
          placeholder: y("enterUSDTAmount"),
          icon: "usdt",
        },
        16: {
          key: "TRX",
          unit: "TRX",
          selectText: y("selectTRXNum"),
          placeholder: y("enterTRXAmount"),
          icon: "trx",
        },
        19: {
          key: "USDT",
          unit: "USDT",
          selectText: y("selectUSDTNum"),
          placeholder: y("enterUSDTAmount"),
          icon: "usdt",
        },
      },
      F = q(() => {
        var x;
        let B = (x = r.rechargeTypes[0]) == null ? void 0 : x.c2cUnitAmount;
        return B ? B.toString().substring(1) : "00";
      }),
      j = q(() => {
        var B, x;
        return ((B = r.bankList) == null ? void 0 : B.length) < 1
          ? []
          : (x = r.bankList) == null
          ? void 0
          : x.filter((X) => X.transferType === Da.value);
      }),
      W = q(() => U.value === 12),
      U = q(() => r.currentPayId),
      E = q(() => lo.includes(U.value)),
      H = q(() => U.value === 10),
      M = q(() => r.currentPayType.payTypeID || -1),
      g = q(() => !E.value && !c.value && !u.value && !W.value && !H.value),
      J = q(() =>
        P.value === "৳"
          ? j.value[r.currentBankIndex].bankName
          : r.bankList[r.currentBankIndex].bankName
      ),
      Y = q(() => (P.value === "৳" ? j.value : r.bankList)),
      le = q(() =>
        r.thirdPayBankList.length > 0
          ? r.thirdPayBankList.filter(
              (B) => B.type === r.currentPayType.payTypeID
            )
          : []
      ),
      we = q(() => (U.value !== 18 ? !0 : !Ve().getIsSplitLocalEWallet)),
      Me = async () => {
        r.rechargeType.unshift({
          payNameUrl2: $e("wallet/withdraw/withdrawHistory", "all_NS"),
          payNameUrl: $e("wallet/withdraw/withdrawHistory", "all"),
          payID: -1,
          payName: y("all"),
          minPrice: 0,
          maxPrice: -0,
          scope: "",
          typeName: y("all"),
          payTypeID: 0,
          paySysName: "",
        }),
          (r.currentMenu = 0);
      },
      ye = q(() =>
        W.value
          ? !!r.isUpiOrder
          : E.value || H.value
          ? !!r.isBankOrder || !!r.isUsdtOrder
          : c.value
          ? !!r.isArPayOrder
          : u.value
          ? !!r.isRsnPayOrder
          : !1
      ),
      ce = q(() =>
        U.value === 11 || U.value === 19
          ? _.value
          : U.value === 16
          ? $.value
          : 0
      ),
      He = q(() => r.rechargeType.find((B) => B.payID === 21)),
      xe = q(() => r.rechargeType.find((B) => B.payID === 22)),
      pe = q(() => r.rechargeType.filter((B) => ![21, 22].includes(B.payID))),
      Re = q(() => r.localUsdtInfo[r.currentLocalUsdtIndex]),
      be = async (B) => {
        Dn(), (r.currentMenu = 0), (r.rechargeType = []);
        const x = await ae(En());
        if (x) {
          r.rechargeType = x.data.typelist;
          const X = r.rechargeType[0].payID;
          let se = 0;
          [21, 22].includes(X)
            ? ((se = X === 21 ? -1 : -2), (r.currentPayId = X))
            : (r.currentPayId = pe.value[0].payID),
            !B && je(se),
            B && Me();
        }
      },
      he = () => {
        var x;
        return (x = r.rechargeTypes.find((X) => X.paySysName === J.value)) ==
          null
          ? void 0
          : x.payTypeID;
      },
      je = async (B) => {
        if (!(r.currentMenu === B && r.currentMenu !== 0)) {
          if (
            ((r.currentMenu = B),
            B === -1
              ? (r.currentPayId = 21)
              : B === -2
              ? (r.currentPayId = 22)
              : (r.currentPayId = pe.value[B].payID),
            Ee(),
            await ke(),
            W.value)
          )
            ka();
          else if (c.value) ze();
          else if (u.value) de();
          else if (E.value || H.value)
            if (U.value === 19) ba();
            else if (U.value === 18 && !Ve().getIsSplitLocalEWallet) Ft(he());
            else {
              let x = pe.value[r.currentMenu].payTypeID;
              Ft(H.value ? U.value : x || -1);
            }
          zt();
        }
      },
      Ee = () => {
        (r.isArPayOrder = !1),
          (r.isRsnPayOrder = !1),
          (r.isC2COrder = !1),
          (r.isUpiOrder = !1),
          (r.isBankOrder = !1),
          (r.isUsdtOrder = !1);
      },
      ke = async (B, x) => {
        var se, Ue, Ye, tt, Xe, at, ot, Ae;
        const X = await ae(
          Fn({
            payid: U.value || B,
            payTypeId:
              ((se = pe.value[r.currentMenu]) == null
                ? void 0
                : se.payTypeID) || x,
          })
        );
        if (X) {
          if (
            (U.value === 19 && (r.localUsdtInfo = X.data.localUsdtlist),
            (r.rechargeTypes = X.data.rechargetypelist),
            (r.bankList = X.data.banklist),
            E.value &&
              ((Ue = r.bankList) == null ? void 0 : Ue.length) > 0 &&
              (r.currentBankIndex = 0),
            H.value &&
              (((Ye = r.bankList) == null ? void 0 : Ye.length) > 1 &&
                (r.currentBankIndex = Ia()),
              (r.bank_local =
                X.data.rechargetypelist[0].parameters.split("|"))),
            E.value)
          )
            if (U.value === 18) {
              const it = r.bankList[0].bankName,
                ct =
                  (tt = X.data.rechargetypelist) == null
                    ? void 0
                    : tt.find((Rt) => Rt.paySysName === it);
              ct && ct.parameters && (r.bank_local = ct.parameters.split("|"));
            } else
              r.bank_local = X.data.rechargetypelist[0].parameters.split("|");
          ((Xe = X.data) == null ? void 0 : Xe.rechargetypelist.length) > 0 &&
            ((r.quickList =
              (at = X.data.rechargetypelist[0]) == null
                ? void 0
                : at.quickConfigList),
            (r.currentPayType = X.data.rechargetypelist[0]),
            (r.priceRange = {
              min: Number(
                (ot = X.data.rechargetypelist[0]) == null
                  ? void 0
                  : ot.miniPrice
              ),
              max: Number(
                (Ae = X.data.rechargetypelist[0]) == null ? void 0 : Ae.maxPrice
              ),
            })),
            g &&
              ((r.thirdPayBankList = X.data.thirdPayBankList || []),
              r.thirdPayBankList.length > 0 &&
                (r.selectOtherBank = le.value[0]));
        }
      },
      ze = async () => {
        const B = await ae(zn());
        B.code === 0 && (r.isArPayOrder = B.data);
      },
      de = async () => {
        const B = await La();
        (B == null ? void 0 : B.code) === 0 && (r.rsnInfo = B.data);
        const x = await ae(Kn());
        x.code === 0 && (r.isRsnPayOrder = x.data);
      },
      Fe = (B) => {
        var x, X, se;
        (r.currentPayType = r.rechargeTypes[B]),
          (r.quickList =
            (x = r.rechargeTypes[B]) == null ? void 0 : x.quickConfigList),
          (r.priceRange = {
            min: Number(
              (X = r.rechargeTypes[B]) == null ? void 0 : X.miniPrice
            ),
            max: Number(
              (se = r.rechargeTypes[B]) == null ? void 0 : se.maxPrice
            ),
          }),
          r.thirdPayBankList.length > 0 &&
            (r.selectOtherBank = le.value[0] || ""),
          zt();
      },
      Z = () => {
        let B = U.value === 11 || U.value === 19 ? "USDT" : "TRX";
        return (r.numberPayAmount || r.numberPayAmount === 0) &&
          r.numberPayAmount <= 0
          ? ((r.validateAmount = y("rangeDesc1")), !1)
          : r.numberPayAmount && r.numberPayAmount > r.priceRange.max
          ? ((r.validateAmount = y("rangeDesc3") + r.priceRange.max + B), !1)
          : r.numberPayAmount && r.numberPayAmount < r.priceRange.min
          ? ((r.validateAmount = y("rangeDesc2") + r.priceRange.min + B), !1)
          : ((r.validateAmount = ""), !0);
      },
      ue = () =>
        (r.amount || r.amount === 0) && r.amount <= 0
          ? ((r.validateAmount = y("rangeDesc1")), !1)
          : r.amount && r.amount > r.priceRange.max
          ? ((r.validateAmount = y("rangeDesc3") + r.priceRange.max), !1)
          : r.amount && r.amount < r.priceRange.min
          ? ((r.validateAmount = y("rangeDesc2") + r.priceRange.min), !1)
          : ((r.validateAmount = ""), !0),
      me = (B) => {
        if (((r.currentQuickIndex = B), m.value)) {
          (r.numberPayAmount = Number(r.quickList[B].rechargeAmount)),
            (r.numberExchangeRate =
              ce.value * Number(r.quickList[B].rechargeAmount)),
            Z() &&
              ((r.numberPayAmount = Number(Qe(r.numberPayAmount.toString()))),
              (r.numberExchangeRate = r.numberPayAmount * ce.value));
          return;
        }
        (r.amount = Number(r.quickList[B].rechargeAmount)),
          ue() && (r.amount = Number(Qe(r.amount.toString())));
      },
      Qe = (B) => ((B = B + ""), B.indexOf(".") > -1 ? B.split(".")[0] : B),
      Nt = async () => {
        if (!r.rechargeSubmitBtnStatus) return;
        const { onTriggerRecharege: B } = vs();
        if ((B({ amount: r.amount }), c.value || u.value)) return Ke();
        if (g.value) return Se();
        if (W.value) return xt();
        if (E.value || H.value)
          if (
            [10, 18].includes(U.value) ||
            (r.isRechargeInputDialog && U.value !== 19)
          ) {
            if (!r.bankList) {
              re("The payment channel is empty");
              return;
            }
            r.bank_local.map((x) => {
              let X = x.split(",")[1];
              r.bankInfo[X] = Y.value[r.currentBankIndex][X];
            }),
              (r.rechargeDialogVisible = !0);
            return;
          } else U.value === 19 ? Ht() : $a();
      },
      Ke = async () => {
        var Ye, tt, Xe, at, ot;
        if (
          ((Ye = r.arPayInfo) == null ? void 0 : Ye.walletActivationStatus) ===
          0
        ) {
          re(y("arNoActive2"));
          return;
        }
        Qt({ message: y("loading") + "...", forbidClick: !0 });
        let B = "https://" + window.location.host + "/#/main",
          x = {};
        if (Ve().isOpenAdjustEvent) {
          let Ae = Sa("adjustDeviceId") || "";
          Ae && (Ae = JSON.parse(Ae)),
            (x.vendorId = 3),
            (x.pixelId =
              `${
                (tt = Ae == null ? void 0 : Ae.data) == null
                  ? void 0
                  : tt.firstPurchaseToken
              }_${
                (Xe = Ae == null ? void 0 : Ae.data) == null
                  ? void 0
                  : Xe.purchaseToken
              }` || ""),
            (x.fbcId =
              ((at = Ae == null ? void 0 : Ae.data) == null
                ? void 0
                : at.appToken) || ""),
            (x.adId =
              ((ot = Ae == null ? void 0 : Ae.data) == null
                ? void 0
                : ot.adjustDeviceId) || "");
        } else
          (x.vendorId = 1),
            (x.pixelId =
              sessionStorage.getItem("pixel") ||
              sessionStorage.getItem("fb_dynamic_pixel") ||
              localStorage.getItem("fb_dynamic_pixel") ||
              ""),
            (x.fbcId = Dt("_fbc") || Dt("_fbp") || "");
        const se = {
            payTypeId: r.currentPayType.payTypeID,
            amount: r.amount || 0,
            returnUrl: B,
            pixelId: x.pixelId || "",
            vendorId: x.vendorId || 1,
            fbcId: x.fbcId || "",
            fbc: x.fbcId || "",
            fbp: x.fbp || "",
            adId: x.adId || "",
          },
          Ue = await ae(Gn(se));
        if (Ue && Ue.code === 0) {
          const {
            data: { submitUrl: Ae, submitType: it },
          } = Ue;
          it &&
            it === 1 &&
            (Ae
              ? ia()
                ? ra("recharge", {
                    url: Ae,
                    recharegeName: r.currentPayType.payName,
                  })
                : ca(Ae)
              : Ze(y("rechargeSuccess")));
        }
      },
      la = async (B, x, X, se, Ue) => {
        if (((r.currentPayId = B), c.value && se === 0)) {
          r.isArPayOrder || (await ze()),
            r.isArPayOrder
              ? (window.location.href = r.isArPayOrder)
              : re(y("C2Ctimeout2"));
          return;
        }
        if (W.value && se === 0) {
          d.push({ name: "OtherPay", query: { type: "upi" } });
          return;
        }
        if (se === 0 && B === 19) return d.push({ name: "RechargeUsdt" });
        if ((E.value || H.value) && se === 0)
          return d.push({
            name: "RechargeDetail",
            query: { currentPayId: B, payTypeId: x, amount: X },
          });
      },
      xt = async () => {
        await _n(), d.push({ name: "OtherPay", query: { type: "upi" } });
      },
      Ht = () => {
        d.push({ name: "RechargeUsdt", query: { amount: r.numberPayAmount } });
      },
      Et = async (B) => {
        (await ae(Qn(B))) &&
          (Ze(y("success")),
          l.emit("changeKeepAliveKey"),
          d.replace({ name: "RechargeHistory" }));
      },
      Se = async () => {
        var at, ot, Ae, it, ct, Rt;
        const B = Ve();
        if (U.value === 15 || B.getDollarSign === "R$") {
          const We = await ae(Yn());
          if (
            ((Ua.value = We.data.needSetPIX),
            We.data.isFirstPixRecharge && !K.value)
          ) {
            (Aa.value = !0), (K.value = !0);
            return;
          }
          if (We.data.needSetPIX) {
            await d.push({
              name: "Withdraw-AddPIX",
              query: { fromV: "Recharge" },
            });
            return;
          }
        }
        let x = 0;
        m.value ? (x = r.numberPayAmount) : (x = r.amount);
        let X = window.location.origin + ",status/rechargeStatus",
          se = {};
        if (Ve().isOpenAdjustEvent) {
          let We = Sa("adjustDeviceId") || "";
          We && (We = JSON.parse(We)),
            (se.vendorId = 3),
            (se.pixelId =
              `${
                (at = We == null ? void 0 : We.data) == null
                  ? void 0
                  : at.firstPurchaseToken
              }_${
                (ot = We == null ? void 0 : We.data) == null
                  ? void 0
                  : ot.purchaseToken
              }` || ""),
            (se.fbcId =
              ((Ae = We == null ? void 0 : We.data) == null
                ? void 0
                : Ae.appToken) || ""),
            (se.adId =
              ((it = We == null ? void 0 : We.data) == null
                ? void 0
                : it.adjustDeviceId) || "");
        } else
          (se.vendorId = 1),
            (se.pixelId =
              sessionStorage.getItem("pixel") ||
              sessionStorage.getItem("fb_dynamic_pixel") ||
              localStorage.getItem("fb_dynamic_pixel") ||
              ""),
            (se.fbcId = Dt("_fbc") || Dt("_fbp") || "");
        se.isBankCode = r.thirdPayBankList.length > 0 && r.selectOtherBank;
        const Ye = Dt("_fbc") || "",
          tt = Dt("_fbp") || "";
        let Xe = r.thirdPayBankList.length > 0 && r.selectOtherBank;
        if (r.currentPayType.payTypeID >= 1e4)
          await rn(
            x,
            X,
            se.pixelId || "",
            se.fbcId || "",
            Ye,
            tt,
            se.vendorId,
            se.adId || "",
            Xe
          );
        else {
          let We = r.currentPayType.paySendUrl,
            ft = "";
          We.indexOf("tyid") === -1
            ? (ft =
                We +
                "?tyid=" +
                r.currentPayType.payTypeID +
                "&amount=" +
                x +
                "&uid=" +
                p.userId +
                "&sign=" +
                p.sign +
                (Xe
                  ? "&bankCode=" +
                    ((ct = r.selectOtherBank) == null ? void 0 : ct.bankCode)
                  : "") +
                "&urlInfo=" +
                X +
                `&pixelId=${se.pixelId}&fbcId=${se.fbcId}`)
            : (ft =
                We +
                "&amount=" +
                x +
                "&uid=" +
                p.userId +
                "&sign=" +
                p.sign +
                (Xe
                  ? "&bankCode=" +
                    ((Rt = r.selectOtherBank) == null ? void 0 : Rt.bankCode)
                  : "") +
                "&urlInfo=" +
                X +
                `&pixelId=${se.pixelId}&fbcId=${se.fbcId}`),
            ia()
              ? ra("recharge", {
                  url: ft,
                  recharegeName: r.currentPayType.payName,
                })
              : ca(ft);
        }
      },
      rn = async (B, x, X, se, Ue, Ye, tt, Xe, at) => {
        var it;
        const ot = {
          payTypeId: r.currentPayType.payTypeID,
          bankCode: at
            ? (it = r.selectOtherBank) == null
              ? void 0
              : it.bankCode
            : "",
          urlInfo: x,
          amount: B,
          pixelId: X,
          vendorId: tt || 1,
          fbcId: se || "",
          fbc: Ue,
          fbp: Ye,
          adId: Xe,
        };
        r.rechargeSubmitBtnStatus = !1;
        const Ae = await ae(Zn(ot));
        if (((r.rechargeSubmitBtnStatus = !0), Ae && Ae.code === 0)) {
          const {
            data: {
              redirectUrl: ct,
              scanCodePay: Rt,
              formUrl: We,
              formBody: ft,
            },
          } = Ae;
          if (!Rt && ct) {
            let dt = ct;
            ia()
              ? ra("recharge", {
                  url: dt,
                  recharegeName: r.currentPayType.payName,
                })
              : ca(dt);
          } else {
            const dt = document.createElement("form");
            (dt.action = We), (dt.method = "POST"), (dt.target = "_blank");
            for (let oa in ft)
              if (ft.hasOwnProperty(oa)) {
                let Kt = document.createElement("input");
                (Kt.name = oa),
                  (Kt.value = ft[oa]),
                  (Kt.type = "hidden"),
                  dt.appendChild(Kt);
              }
            document.body.appendChild(dt), dt.submit();
          }
        }
      },
      cn = async () => {
        var se, Ue;
        let B = ((se = r.amount) == null ? void 0 : se.toString()) + F.value,
          x = { category: U.value, orderAmount: Number(B) };
        const [, X] = await Ma(Xn(x));
        if (X) {
          if ((X == null ? void 0 : X.msgCode) === 260 && X.code !== 0) {
            re(X.msg),
              setTimeout(() => {
                d.push({
                  name: "RechargeHistory-RechargeUpiDetail",
                  query: {
                    type: "C2C",
                    orderNo: X.data.orderId,
                    state: X.data.state,
                  },
                });
              }, 2e3);
            return;
          }
          if (X.data.state === 1)
            (r.rechangeUpiShow = !1),
              await d.push({ name: "OtherPay", query: { type: "C2C" } });
          else if (X.data.state === 2)
            (f.value = !0),
              (T.value = X.data.errorCount),
              (k.value = X.data.remainingLimitTime);
          else {
            if (
              ((r.currentPayType.paySendUrl =
                (Ue = X.data.rechargeChannelInfo) == null
                  ? void 0
                  : Ue.paySendUrl),
              (r.currentPayType = X.data.rechargeChannelInfo),
              !X.data.suggessList.length)
            )
              return Se();
            (r.rechangeUpiShow = !0), (r.C2CQuickList = X.data.suggessList);
          }
        }
      },
      dn = async () => {
        const B = await ae(Jn({ amount: r.amount }));
        B && (r.C2CQuickList = B.data);
      },
      $a = async () => {
        if (H.value) return un();
        if (U.value !== 9) {
          let x = r.bankInfo[r.bank_local[1].split(",")[1]];
          if (x && x.length && x.trim().length < 7) {
            re({ message: y("wrongTel"), wordBreak: "break-word" });
            return;
          }
        }
        if (b.value) {
          for (let x in r.bankInfo)
            if (!r.bankInfo[x]) {
              re(y("rechargeBankTip"));
              return;
            }
        }
        if (((r.rechargeDialogVisible = !1), await Ca())) {
          let x = pe.value[r.currentMenu].payTypeID;
          U.value === 18 && (x = he()),
            d.push({
              name: "RechargeDetail",
              query: { currentPayId: U.value, payTypeId: x, amount: r.amount },
            });
        }
      },
      un = async () => {
        if (Object.keys(r.bankInfo).length < 2) {
          re(y("requiredFaild"));
          return;
        }
        for (let X in r.bankInfo)
          if (!r.bankInfo[X]) {
            re(y("rechargeBankTip"));
            return;
          }
        r.rechargeDialogVisible = !1;
        let B = pe.value[r.currentMenu].payTypeID;
        (await fn()) &&
          d.push({
            name: "RechargeDetail",
            query: { currentPayId: U.value, payTypeId: B, amount: r.amount },
          });
      },
      vn = async (B) => {
        const x = await ae(ma({ orderId: B }));
        x && (r.C2COrderInfo = x.data);
      },
      pn = async () => {
        var x;
        const B = await ae(es());
        B
          ? B.data &&
            (x = B.data) != null &&
            x.orderNo &&
            ((r.isC2COrder = !0),
            Pt(B.data.serviceTime, B.data.endTime, () => {
              (r.C2COrderInfo = void 0), (r.isC2COrder = !1);
            }),
            (r.C2COrderInfo = B.data))
          : ((r.C2COrderInfo = void 0), (r.isC2COrder = !1));
      },
      Ft = async (B) => {
        var X;
        const x = await ae(ts({ payTypeId: B }));
        x &&
          ((r.orderDetail = x.data),
          x.data && (X = x.data) != null && X.orderNumber
            ? ((r.bankUTR = x.data.refNo),
              (r.isBankOrder = !0),
              Pt(x.data.serverTime, x.data.addTime1, () => {
                (r.bankOrderInfo = void 0), (r.isBankOrder = !1);
              }),
              (r.bankOrderInfo = x.data))
            : ((r.bankOrderInfo = void 0), (r.isBankOrder = !1)));
      },
      ka = async () => {
        const B = await ae(as({ type: 82 }));
        B &&
          (B.data && B.data.orderNumber
            ? ((r.localUpiUTR = B.data.transferUTR),
              (r.isUpiOrder = !0),
              Pt(B.data.serverTime, B.data.addTime1, () => {
                (r.upiOrderInfo = void 0), (r.isUpiOrder = !1);
              }),
              (r.upiOrderInfo = B.data))
            : ((r.upiOrderInfo = void 0), (r.isUpiOrder = !1)));
      },
      _n = async () => {
        const B = await ae(ns({ amount: r.amount }));
        B && (r.CreateUpiOrderRep = B.data);
      },
      hn = async (B, x, X) => {
        var se;
        if (B === "upi") {
          let Ue = {
            type: 1,
            tranrefId: r.localUpiUTR,
            orderNo: x + "",
            isBankQRCodeOrder: H.value,
          };
          (await ae(Na(Ue))) &&
            (l.emit("changeKeepAliveKey"),
            d.replace({ name: "RechargeHistory" }));
        } else
          (await ae(
            ss({ orderId: x, transactionNo: r.localUpiUTR, ossUrls: X })
          )) &&
            d.replace({
              name: "RechargeHistory-RechargeUpiDetail",
              query: {
                orderNo: (se = r.C2COrderInfo) == null ? void 0 : se.id,
                state: 1,
              },
            });
      },
      ba = async () => {
        var x;
        const B = await ae(ls({ type: 3 }));
        B &&
          (B.data && (x = B.data) != null && x.orderNumber
            ? ((r.isUsdtOrder = !0),
              (r.isBankOrder = !1),
              Pt(B.data.serverTime, B.data.addTime1, () => {
                (r.usdtOrderInfo = void 0), (r.isUsdtOrder = !1);
              }),
              (r.usdtOrderInfo = B.data))
            : ((r.usdtOrderInfo = void 0),
              (r.isUsdtOrder = !1),
              (r.isBankOrder = !1)));
      },
      mn = async (B) => {
        (await ae(os(B))) &&
          (Ze(y("success")),
          l.emit("changeKeepAliveKey"),
          d.replace({ name: "RechargeHistory" }));
      },
      Ca = async () => {
        let B = pe.value[r.currentMenu].payTypeID;
        U.value === 18 && (B = he());
        let x = {
          payTypeId: B,
          amount: r.amount,
          bankName: J.value,
          transferType: Y.value[r.currentBankIndex].transferType,
          ...r.bankInfo,
        };
        s.value || delete x.bankName;
        const X = await ae(is(x));
        return X != null && X.data
          ? ((r.orderDetail = X.data), (r.bankUTR = X.data.refNo), !0)
          : !1;
      },
      fn = async () => {
        let B = {
          payTypeId: U.value,
          amount: r.amount || 0,
          bankName: J.value,
          ...r.bankInfo,
        };
        const x = await ae(rs(B));
        return x != null && x.data
          ? ((r.orderDetail = x.data), (r.bankUTR = x.data.refNo), !0)
          : !1;
      },
      Pt = (B, x, X) => {
        clearInterval(Wt.value), (Wt.value = void 0);
        let se = Ta(B, x);
        Wt.value = setInterval(() => {
          var tt;
          if (((se -= 1e3), se < 0)) {
            clearInterval(Wt.value), X();
            return;
          }
          const Ue = Vt(se, "mm:ss"),
            Ye = (tt = da.value) == null ? void 0 : tt.querySelectorAll("span");
          Ye == null ||
            Ye.forEach((Xe, at) => {
              Xe.innerHTML = Ue[at];
            });
        }, 1e3);
      },
      wn = async (B) => {
        var X, se;
        if (U.value === 99) return;
        const x = await ae(cs({ rechargeNumber: B }));
        if (((X = x.data) == null ? void 0 : X.state) !== 0) {
          Ot(
            ((se = x.data) == null ? void 0 : se.state) === 1
              ? y("orderpay")
              : y("ordercancle")
          ),
            sessionStorage.removeItem("localOrder"),
            d.go(-1);
          return;
        }
      },
      yn = async () => {
        var x;
        if ((Ve().getDollarSign === "₹" && U.value === 9) || H.value) {
          let X = {
            type: 1,
            tranrefId: r.bankUTR,
            orderNo: (x = r.orderDetail) == null ? void 0 : x.orderNumber,
            isBankQRCodeOrder: H.value,
          };
          const se = await ae(Na(X));
          if (se.code === 0) Ze(y("success"));
          else {
            Ze(se.msg);
            return;
          }
        }
        l.emit("changeKeepAliveKey"), d.replace({ name: "RechargeHistory" });
      },
      gn = async (B, x) => {
        (await ae(ds({ orderNo: B }))) &&
          ((r.isBankOrder = !1),
          (R.value = !1),
          (C.value = !1),
          Ze(y("cancelSucceed")),
          l.emit("changeKeepAliveKey"),
          d.back());
      },
      Ta = (B, x) => {
        let X = new Date(B);
        return new Date(x).getTime() - X.getTime();
      },
      $n = () => {
        (r.rechargeSubmitBtnStatus = !1),
          (r.amount = void 0),
          (r.numberPayAmount = void 0),
          (r.numberExchangeRate = void 0),
          (r.currentQuickIndex = -1),
          (r.validateAmount = "");
      },
      kn = async () => {
        var X;
        let B = {
          pageNo: 1,
          pageSize: 5,
          startDate: "",
          endDate: "",
          state: -1,
          type: -1,
          payId: r.currentPayId,
          category: r.currentPayId,
        };
        v.value
          ? ((B.type = -1), delete B.payId)
          : (delete B.category,
            delete B.type,
            (B.payTypeId =
              ((X = pe.value[r.currentMenu]) == null ? void 0 : X.payTypeID) ||
              -1));
        const x = await ae(v.value ? qa(B) : Va(B));
        x && (A.value = x.data.list);
      },
      bn = (B, x, X) => {
        if (
          (x !== 0 &&
            U.value !== 9 &&
            (B.replace(/\D/g, ""), (r.bankInfo[X] = B.replace(/\D/g, ""))),
          x === 0)
        ) {
          let se = r.bankInfo[r.bank_local[0].split(",")[1]].replace(
            /\s*/g,
            ""
          );
          r.bankInfo[r.bank_local[0].split(",")[1]] = se;
        }
      },
      Cn = (B) => {
        if (
          ((r.currentBankIndex = B), r.currentPayId === 18 && r.bankList.length)
        ) {
          let x =
              P.value === "৳" ? j.value[B].bankName : r.bankList[B].bankName,
            X = r.rechargeTypes.find((se) => se.paySysName === x);
          (r.bank_local = (X == null ? void 0 : X.parameters.split("|")) || []),
            r.bank_local.map((se) => {
              let Ue = se.split(",")[1];
              r.bankInfo[Ue] = r.bankList[r.currentBankIndex][Ue];
            }),
            (r.quickList = X.quickConfigList);
        }
        r.currentPayId === 18 && Ft(he());
      },
      zt = () => {
        var B;
        (r.rechargeSubmitBtnStatus = !1),
          (r.amount = void 0),
          (r.numberPayAmount = void 0),
          (r.numberExchangeRate = void 0),
          (r.validateAmount = ""),
          (r.currentQuickIndex = -1),
          H.value && ((B = r.bankList) == null ? void 0 : B.length) > 1
            ? (r.currentBankIndex = Ia())
            : (r.currentBankIndex = 0),
          (r.localUpiUTR = ""),
          (r.bankUTR = "");
      },
      Tn = (B) => {
        clearTimeout(B.target.timer),
          (B.target.timer = setTimeout(() => {
            if (
              ((r.validateAmount = ""), (r.currentQuickIndex = -1), m.value)
            ) {
              Z() &&
                (r.numberExchangeRate = r.numberPayAmount
                  ? r.numberPayAmount * ce.value
                  : 0);
              return;
            }
            ue();
          }, 500));
      },
      In = (B) =>
        B >= 1e6
          ? (B / 1e6).toFixed(1).replace(/\.0$/, "") + "M"
          : B >= 1e3
          ? (B / 1e3).toFixed(1).replace(/\.0$/, "") + "K"
          : B + "",
      Sn = async () => await navigator.clipboard.readText(),
      Nn = async (B) => {
        var x = document.getElementById(B);
        (await us(() => import("./chunk.html2-729f7fb3.js"), []))(x, {
          useCORS: !0,
          x: 0,
          y: 0,
          width: x.offsetWidth,
          height: x.offsetHeight,
        }).then((se) => {
          se.toDataURL("image/jpeg");
          const Ue = document.createElement("a");
          (Ue.href = se.toDataURL("image/jpeg")),
            (Ue.download = "qrcode.jpeg"),
            document.body.appendChild(Ue),
            Ue.click();
        });
      },
      Rn = async (B) => {
        try {
          return Bn.toDataURL(B);
        } catch {}
      },
      Dn = () => {
        (r.isBankOrder = !1),
          (r.isUsdtOrder = !1),
          (r.localUpiUTR = ""),
          (r.bankUTR = "");
      },
      Ia = () => Math.floor(Math.random() * r.bankList.length),
      An = ({ selectedOptions: B }) => {
        (N.value = !1), (r.selectOtherBank = B[0]);
      },
      Un = (B, x) => {
        let X = new Date(B.replace(/-/g, "/")).getTime(),
          se = new Date(x.replace(/-/g, "/")).getTime();
        X - se <= 0 && (I.value = !0);
      };
    return (
      Ge(
        () => M.value,
        () => {
          zt();
        }
      ),
      $t(() => {
        clearInterval(Wt.value);
      }),
      Ge([() => r.amount, () => r.numberPayAmount], () => {
        if (!r.amount && !r.numberPayAmount) {
          r.rechargeSubmitBtnStatus = !1;
          return;
        }
        if (m.value && r.numberPayAmount) {
          r.rechargeSubmitBtnStatus = Z();
          return;
        }
        if (!m.value) {
          r.rechargeSubmitBtnStatus = ue() && r.rechargeTypes.length > 0;
          return;
        }
        r.rechargeSubmitBtnStatus = !1;
      }),
      {
        store: r,
        confirmOtherSelectBank: An,
        showOtherSelect: N,
        getRechargeTypeName: be,
        handleChangeMenu: je,
        getRechargeTypes: ke,
        restAmount: zt,
        handleInput: Tn,
        formatNum: In,
        handleRecharge: Nt,
        handleQuickSelect: me,
        isHaveOrder: ye,
        currentPayId: U,
        numberKeyObj: G,
        isC2CRecharge: v,
        isArpay: c,
        isLocakBank: E,
        isNumberPay: m,
        getC2CunitAmount: F,
        usdtRate: _,
        trxRate: $,
        currentBankName: J,
        currentPayTypeId: M,
        handleSelectPayType: Fe,
        handleClearInput: $n,
        getPayTabList: pe,
        arPay: He,
        validateBankForm: bn,
        localBankRecharge: $a,
        submitUsdtRecharge: Et,
        getUsdtOrderInfo: ba,
        getLocalUsdtInfo: Re,
        handlePaste: Sn,
        createLocalBankOrder: Ca,
        getLoclBankOrderDetail: wn,
        handeCancelOrder: gn,
        getAmountList: dn,
        cancelOrderShow: C,
        rechargeActionSheetShow: R,
        handleFinishOrder: yn,
        countdownTimeFun: Pt,
        countdownRef: da,
        setCountdownRef: Q,
        getBankOrderInfo: Ft,
        getUpiOrderInfo: ka,
        handleFinishUpiOrder: hn,
        getRechargeTab: Me,
        historyToDetail: la,
        getC2COrderInfo: pn,
        otherRecharge: Se,
        getRecordList: kn,
        htmlToImage: Nn,
        createQrCode: Rn,
        C2CRecharge: cn,
        getTransferBankList: j,
        transfer: Da,
        isFirstPixRecharge: Aa,
        isSplitLocalEWallet: we,
        RechargeRList: A,
        handleSelectBank: Cn,
        getElwallett: he,
        IsShowRechargeBankList: s,
        handleUpdateUsdtOrder: mn,
        getOrderDetail: vn,
        isOtherRecharge: g,
        currentOtherThirdBankList: le,
        C2CforbiddenShow: f,
        ErrorCount: T,
        RemainingLimitTime: k,
        C2COrderTimeOutStatus: I,
        C2CTimeOut: Un,
        thirdRechargeDialog: D,
        thirdRechargeUrl: O,
        getDownTime: Ta,
        currentBankList: Y,
        userInfo: p,
        showAmountError: z,
        needPixInfo: Ua,
        rnsPay: xe,
        isRsnpay: u,
      }
    );
  },
  Za = (y) => (Oe("data-v-7cba6004"), (y = y()), Le(), y),
  io = { class: "Recharge__container-intro" },
  ro = { key: 0, class: "Recharge__container-intro__title" },
  co = { class: "img" },
  uo = { class: "Recharge__container-intro__lists" },
  vo = { key: 0, class: "item" },
  po = ["innerHTML"],
  _o = { class: "red" },
  ho = { class: "red" },
  mo = { class: "red" },
  fo = { key: 1, class: "item" },
  wo = { key: 0 },
  yo = { class: "red" },
  go = ["innerHTML"],
  $o = { key: 2, class: "item" },
  ko = Za(() =>
    e("p", null, "*Số tiền nạp phải là bội số nguyên của 1000", -1)
  ),
  bo = Za(() =>
    e(
      "p",
      null,
      " Lưu ý: nếu tạo lệnh nạp sai với mệnh giá thấp hơn thẻ cào thì hệ thống sẽ tự động cộng vào số tiền mà quý khách đã tạo lệnh,chúng tôi không có trách nhiệm bổ sung số tiền chênh lệch.Xin cảm ơn! ",
      -1
    )
  ),
  Co = { key: 3, class: "item" },
  To = { key: 0 },
  Io = { key: 4, class: "item" },
  So = { key: 5, class: "item" },
  No = { key: 6, class: "item" },
  Ro = { key: 7, class: "item" },
  Do = oe({
    __name: "Instructions",
    props: {
      withdrawalsrule: { type: null, required: !1 },
      showType: { type: Number, required: !1, default: 0 },
      withdrawMoney: { type: Number, required: !1, default: 0 },
      withdrawType: { type: Number, required: !1, default: -1 },
      isShowHead: { type: Boolean, required: !1, default: !1 },
      rechargeInfo: { type: null, required: !1 },
    },
    setup(y) {
      const l = y,
        { store: v } = ht(),
        c = {}.VITE_BASE_VIR,
        u = q(() =>
          l.showType === 9 || l.showType === 18 || l.showType === 10
            ? "bank"
            : l.showType === 20
            ? "c2c"
            : l.showType === 12
            ? "upi"
            : l.showType === 6 && c
            ? "exclusive"
            : l.showType === 11 || l.showType === 16 || l.showType === 19
            ? "numberCurrency"
            : l.showType === 771
            ? "c2cDetail"
            : l.withdrawType !== -1
            ? ""
            : "bank"
        );
      return (i, p) => {
        var $, b, s, m, d, R, C, A, N, f, T, k, I;
        const _ = L("svg-icon");
        return (
          n(),
          o("div", io, [
            i.isShowHead
              ? (n(),
                o("div", ro, [
                  e("div", co, [h(_, { name: "shuoming" })]),
                  e("p", null, t(i.$t("rechargeInstruction")), 1),
                ]))
              : w("v-if", !0),
            e("div", uo, [
              [1, 3, 6].includes(i.withdrawType)
                ? (n(),
                  o("div", vo, [
                    e(
                      "p",
                      {
                        innerHTML: i.$t("instructionDes", [
                          a(ve)(
                            ($ = i.withdrawalsrule) == null
                              ? void 0
                              : $.amountofCode
                          ),
                        ]),
                      },
                      null,
                      8,
                      po
                    ),
                    e("p", null, [
                      V(t(i.$t("instructionTxt6")) + " ", 1),
                      e(
                        "span",
                        _o,
                        t(
                          (b = i.withdrawalsrule) == null ? void 0 : b.startTime
                        ) +
                          "-" +
                          t(
                            (s = i.withdrawalsrule) == null ? void 0 : s.endTime
                          ),
                        1
                      ),
                    ]),
                    e("p", null, [
                      V(t(i.$t("instructionTxt7")), 1),
                      e(
                        "span",
                        ho,
                        t(
                          (m = i.withdrawalsrule) == null
                            ? void 0
                            : m.withdrawRemainingCount
                        ),
                        1
                      ),
                    ]),
                    e("p", null, [
                      V(t(i.$t("instructionTxt8")), 1),
                      e(
                        "span",
                        mo,
                        t(
                          a(ve)(
                            (d = i.withdrawalsrule) == null
                              ? void 0
                              : d.minPrice
                          )
                        ) +
                          "-" +
                          t(
                            a(ve)(
                              (R = i.withdrawalsrule) == null
                                ? void 0
                                : R.maxPrice
                            )
                          ),
                        1
                      ),
                    ]),
                  ]))
                : w("v-if", !0),
              w(" c2c "),
              u.value === "c2c"
                ? (n(),
                  o("div", fo, [
                    e(
                      "p",
                      null,
                      t(
                        i.$t("c2cMBAInteger", [
                          (C = i.rechargeInfo) == null
                            ? void 0
                            : C.c2cUnitAmount,
                        ])
                      ),
                      1
                    ),
                    ((A = i.rechargeInfo) == null ? void 0 : A.rechargeRifts) >
                    0
                      ? (n(),
                        o(
                          "p",
                          wo,
                          t(
                            i.$t("c2cNEWUPIW", [
                              a(fa)(
                                (N = i.rechargeInfo) == null
                                  ? void 0
                                  : N.rechargeRifts,
                                100
                              ),
                            ])
                          ),
                          1
                        ))
                      : w("v-if", !0),
                    e("p", null, [
                      V(t(i.$t("c2cTUAR")), 1),
                      e(
                        "span",
                        yo,
                        t(
                          a(ve)(
                            (f = i.rechargeInfo) == null ? void 0 : f.miniPrice
                          )
                        ) +
                          "-" +
                          t(
                            a(ve)(
                              (T = i.rechargeInfo) == null ? void 0 : T.maxPrice
                            )
                          ),
                        1
                      ),
                    ]),
                    e(
                      "p",
                      { innerHTML: i.$t("c2cInstructions1") },
                      null,
                      8,
                      go
                    ),
                  ]))
                : w("v-if", !0),
              w(" 专属 "),
              u.value === "exclusive"
                ? (n(),
                  o("div", $o, [
                    e(
                      "p",
                      null,
                      "Số tiền nhận được：" +
                        t((a(v).amount || 0) * Number(a(c))),
                      1
                    ),
                    e("p", null, "Phí: " + t((1 - a(c)) * 100) + "%", 1),
                    ko,
                    bo,
                  ]))
                : w("v-if", !0),
              w(" 一般三方和本地银行充值 "),
              u.value === "bank"
                ? (n(),
                  o("div", Co, [
                    e("p", null, t(i.$t("instructionTxt2")), 1),
                    e("p", null, t(i.$t("instructionTxt3")), 1),
                    e("p", null, t(i.$t("instructionTxt4")), 1),
                    i.showType === 18
                      ? (n(), o("p", To, t(i.$t("rechargeBankDetailTip")), 1))
                      : w("v-if", !0),
                    e("p", null, t(i.$t("instructionTxt5")), 1),
                  ]))
                : w("v-if", !0),
              u.value === "c2cDetail"
                ? (n(),
                  o("div", Io, [
                    w(" <p>{{ $t('c2cInstructions2') }}</p> "),
                    e("p", null, t(i.$t("c2cInstructions3")), 1),
                  ]))
                : w("v-if", !0),
              u.value === "numberCurrency"
                ? (n(),
                  o("div", So, [
                    e(
                      "p",
                      null,
                      t(
                        i.$t("instructionsDesc1", [
                          (((k = i.rechargeInfo) == null
                            ? void 0
                            : k.miniPrice) || 1) +
                            (i.showType === 16 ? "TRX" : "USDT"),
                          (((I = i.rechargeInfo) == null
                            ? void 0
                            : I.miniPrice) || 1) +
                            (i.showType === 16 ? "TRX" : "USDT"),
                        ])
                      ),
                      1
                    ),
                    e("p", null, t(i.$t("instructionsDesc2")), 1),
                    e("p", null, t(i.$t("instructionsDesc3")), 1),
                    e("p", null, t(i.$t("instructionsDesc4")), 1),
                    e("p", null, t(i.$t("instructionsDesc5")), 1),
                  ]))
                : w("v-if", !0),
              u.value === "upi"
                ? (n(),
                  o("div", No, [
                    e("p", null, t(i.$t("upiInstructions1")), 1),
                    e("p", null, t(i.$t("upiInstructions2")), 1),
                  ]))
                : w("v-if", !0),
              i.withdrawType === 3
                ? (n(),
                  o("div", Ro, [
                    w(" <p>{{ $t('instructionTxt9') }}</p> "),
                    e("p", null, t(i.$t("instructionTxt10")), 1),
                    e("p", null, t(i.$t("instructionTxt11")), 1),
                  ]))
                : w("v-if", !0),
            ]),
          ])
        );
      };
    },
  });
const ta = ie(Do, [
    ["__scopeId", "data-v-7cba6004"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/components/Wallet/Recharge/Instructions.vue",
    ],
  ]),
  Ao = { class: "pay_state_step" },
  Uo = ["src"],
  Bo = oe({
    __name: "PayState",
    props: {
      state: { type: Number, default: 1 },
      type: { type: Number, default: 1 },
    },
    setup(y) {
      const l = y,
        { t: v } = Ie(),
        c = q(() =>
          l.type === 1
            ? [
                { img: ge("wallet/recharge", "setup1"), title: v("transfer") },
                {
                  img:
                    l.state >= 2
                      ? ge("wallet/recharge", "setup2_active")
                      : ge("wallet/recharge", "setup2"),
                  title: v("uploadproof"),
                },
                {
                  img:
                    l.state >= 3
                      ? ge("wallet/recharge", "setup3_active")
                      : ge("wallet/recharge", "setup3"),
                  title: v("waitConfirm"),
                },
                {
                  img:
                    l.state === 4
                      ? ge("wallet/recharge", "setup4_active")
                      : ge("wallet/recharge", "setup4"),
                  title: v("completed"),
                },
              ]
            : [
                {
                  img: ge("wallet/recharge", "appeal_state"),
                  title: v("c2cTip32"),
                },
                {
                  img:
                    l.state >= 3
                      ? ge("wallet/recharge", "setup3_active")
                      : ge("wallet/recharge", "setup3"),
                  title: v("amountError2"),
                },
                {
                  img:
                    l.state === 4
                      ? ge("wallet/recharge", "setup4_active")
                      : ge("wallet/recharge", "setup4"),
                  title: v("completed"),
                },
              ]
        );
      return (u, i) => (
        n(),
        o("div", Ao, [
          (n(!0),
          o(
            ne,
            null,
            Ne(
              c.value,
              (p, _) => (
                n(),
                o(
                  "div",
                  { class: ee(["item", { appeal: y.type === 2 }]), key: _ },
                  [
                    e("img", { src: p.img, alt: "" }, null, 8, Uo),
                    e("span", null, t(p.title), 1),
                  ],
                  2
                )
              )
            ),
            128
          )),
        ])
      );
    },
  });
const Xa = ie(Bo, [
    ["__scopeId", "data-v-d8d9a23f"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/wallet/OtherPay/components/PayState.vue",
    ],
  ]),
  lt = (y) => (Oe("data-v-5bada7e8"), (y = y()), Le(), y),
  Po = { class: "other_pay" },
  Wo = { key: 0, class: "pay_store" },
  Oo = ["onClick"],
  Lo = ["src"],
  Mo = lt(() =>
    e(
      "div",
      { class: "tip" },
      [
        e("div", null, "have you paid successfully?"),
        e("div", null, "Paytm,PhonePe,GooglePay,Other Bank"),
      ],
      -1
    )
  ),
  qo = { class: "orderInfo" },
  Vo = { key: 0, class: "info_item" },
  jo = { class: "info_item" },
  xo = lt(() => e("span", null, "UPI ID", -1)),
  Ho = { key: 1, class: "info_item" },
  Eo = lt(() => e("span", null, "UTR", -1)),
  Fo = { class: "info_item" },
  zo = { key: 2 },
  Ko = ["src"],
  Go = { key: 3 },
  Qo = lt(() => e("div", { class: "UTR_title" }, "UTR(UPI Ref.ID)", -1)),
  Yo = { class: "c2cupload_box" },
  Zo = { class: "c2cupload_tip" },
  Xo = ["src"],
  Jo = { class: "upload_action" },
  ei = { class: "upload_btn" },
  ti = { class: "upload_text" },
  ai = lt(() => e("br", null, null, -1)),
  ni = { key: 2, class: "pay_btn" },
  si = { key: 3, class: "c2c_btn" },
  li = { class: "actionSheet__content" },
  oi = { class: "title" },
  ii = ["src"],
  ri = { class: "sheet_info" },
  ci = { class: "info_item sheet_item" },
  di = lt(() => e("span", null, "UPI ID", -1)),
  ui = { class: "sheet_right" },
  vi = { class: "info_item sheet_item" },
  pi = lt(() => e("span", null, "UTR", -1)),
  _i = { class: "sheet_right" },
  hi = { class: "info_item sheet_item" },
  mi = { class: "sheet_amount" },
  fi = { class: "finish_tit" },
  wi = { class: "finish_tip" },
  yi = { class: "pay_btn" },
  gi = { class: "c2c_actiosheet" },
  $i = ["src"],
  ki = lt(() =>
    e(
      "div",
      { class: "text" },
      [
        V("*Confirm using "),
        e("span", null, "your own UPI"),
        V(" for the transfer"),
      ],
      -1
    )
  ),
  bi = lt(() =>
    e(
      "div",
      { class: "text" },
      [
        V(" *After a successful transfer, return here and provide the "),
        e("span", null, "12-digit Ref/UTR No"),
        V(". for the deposit into your account. "),
      ],
      -1
    )
  ),
  Ci = lt(() => e("div", { class: "video_text" }, "DEMO VIDEO >>", -1)),
  Ti = lt(() => e("div", { class: "text2" }, "Sample of UTR(UPI Ref.ID)", -1)),
  Ii = { class: "img_box" },
  Si = ["src"],
  Ni = { class: "close_box" },
  Ri = oe({
    __name: "index",
    setup(y) {
      const {
          store: l,
          getUpiOrderInfo: v,
          handleFinishUpiOrder: c,
          getC2COrderInfo: u,
          handeCancelOrder: i,
          createQrCode: p,
          htmlToImage: _,
          getDownTime: $,
          C2COrderTimeOutStatus: b,
        } = ht(),
        s = fe(),
        m = S(!1),
        d = S(),
        R = S(!1),
        C = S(),
        A = S(""),
        N = S(!1),
        f = S(1),
        T = S([]),
        k = S(""),
        I = S(),
        D = S(""),
        O = [
          {
            name: "Paytm",
            icon: ge("wallet/recharge", "paytm"),
            id: 1,
            url: "paytmmp://upi",
          },
          {
            name: "PhonePe",
            icon: ge("wallet/recharge", "phone_pe"),
            id: 2,
            url: "phonepe://pay",
          },
          {
            name: "GooglePay",
            icon: ge("wallet/recharge", "google_pay"),
            id: 3,
            url: "gpay://upi",
          },
          {
            name: "Other Bank",
            icon: ge("wallet/recharge", "other_bank"),
            id: 4,
            url: "upi://pay",
          },
        ],
        K = S({ fileType: 1, fileUrl: "" }),
        P = q(() => s.currentRoute.value.query.type === "C2C"),
        z = (J) => {
          window.open(J, "_blank");
        };
      q(() =>
        f.value === 2
          ? $e("common", "upload_icon")
          : f.value === 3
          ? ge("common", "switch")
          : $e("common", "upload_icon")
      );
      const Q = async (J) => {
          T.value = [];
          const Y = new FormData();
          Y.append("files", J.file);
          const le = await ae(ja(Y));
          (k.value = le.data[0].ossHttp + "/" + le.data[0].src),
            (K.value.fileUrl = le.data[0].src);
        },
        G = () => {
          (b.value = !1), s.back();
        },
        F = () => {
          m.value = !1;
        },
        j = () => {
          l.localUpiUTR.length < 12 || (m.value = !0);
        },
        W = () => {
          s.back();
        },
        U = q(() => s.currentRoute.value.query.type),
        E = () => {
          if (P.value && f.value === 1) {
            if (l.localUpiUTR.length < 12) return;
            f.value = 2;
          } else j();
        },
        H = async (J) => {
          if (l.localUpiUTR.length !== 12) {
            R.value = !0;
            return;
          }
          await c(s.currentRoute.value.query.type, J), (m.value = !1);
        },
        M = () => {
          var J, Y;
          s.currentRoute.value.query.type === "upi"
            ? i(((J = d.value) == null ? void 0 : J.orderNumber) + "")
            : s.push({
                name: "CancelRecharge",
                query: { orderNo: (Y = d.value) == null ? void 0 : Y.id },
              });
        },
        g = async () => {
          if (
            (await u(),
            (d.value = l.C2COrderInfo),
            (l.isC2COrder = !1),
            !d.value)
          ) {
            (b.value = !0), clearInterval(C.value);
            return;
          }
          let J = $(d.value.serviceTime, d.value.endTime);
          C.value = setInterval(() => {
            (J -= 1e3),
              J < 0 && ((b.value = !0), clearInterval(C.value)),
              (A.value = Vt(J, "mm:ss"));
          }, 1e3);
        };
      return (
        Ce(async () => {
          var we, Me, ye, ce;
          let J = s.currentRoute.value.query.type;
          C.value = null;
          let Y = "";
          J === "upi"
            ? (await v(),
              (d.value = l.upiOrderInfo),
              (Y =
                "upi://pay?pa=" +
                ((we = d.value) == null ? void 0 : we.upiAccount) +
                "&am=" +
                ((Me = d.value) == null ? void 0 : Me.amount) +
                "&cu=INR"))
            : ((N.value = !0),
              await g(),
              (Y =
                "upi://pay?pa=" +
                ((ye = d.value) == null ? void 0 : ye.sellerAccountNo) +
                "&am=" +
                ((ce = d.value) == null ? void 0 : ce.orderAmount) +
                "&cu=INR"));
          const le = await p(Y);
          (D.value = le), p(Y);
        }),
        $t(() => {
          clearInterval(C.value);
        }),
        qt(() => {
          sessionStorage.removeItem("upiOrderInfo"), clearInterval(C.value);
        }),
        (J, Y) => {
          var xe, pe, Re, be;
          const le = L("NavBar"),
            we = L("svg-icon"),
            Me = L("van-field"),
            ye = L("van-uploader"),
            ce = L("van-divider"),
            He = L("van-action-sheet");
          return (
            n(),
            o("div", Po, [
              h(
                le,
                {
                  class: "white",
                  title: J.$t("payments"),
                  "left-arrow": "",
                  onClickLeft: W,
                },
                null,
                8,
                ["title"]
              ),
              P.value
                ? (n(), Te(Xa, { key: 1, state: f.value }, null, 8, ["state"]))
                : (n(),
                  o("div", Wo, [
                    (n(),
                    o(
                      ne,
                      null,
                      Ne(O, (he) =>
                        e(
                          "div",
                          {
                            class: "store_item",
                            key: he.id,
                            onClick: (je) => z(he.url),
                          },
                          [
                            e("img", { src: he.icon, alt: "" }, null, 8, Lo),
                            e("span", null, t(he.name), 1),
                          ],
                          8,
                          Oo
                        )
                      ),
                      64
                    )),
                  ])),
              Mo,
              e("div", qo, [
                P.value
                  ? (n(),
                    o("div", Vo, [
                      e("span", null, t(J.$t("expiredTimes")), 1),
                      e("div", null, t(A.value), 1),
                    ]))
                  : w("v-if", !0),
                e("div", jo, [
                  xo,
                  e("div", null, [
                    e(
                      "span",
                      null,
                      t(
                        ((xe = d.value) == null ? void 0 : xe.upiAccount) ||
                          ((pe = d.value) == null
                            ? void 0
                            : pe.sellerAccountNo) ||
                          "--"
                      ),
                      1
                    ),
                    h(we, {
                      name: "copy",
                      onClick:
                        Y[0] ||
                        (Y[0] = (he) => {
                          var je, Ee;
                          return a(De)(
                            ((je = d.value) == null
                              ? void 0
                              : je.sellerAccountNo) ||
                              ((Ee = d.value) == null ? void 0 : Ee.upiAccount)
                          );
                        }),
                    }),
                  ]),
                ]),
                f.value !== 1
                  ? (n(),
                    o("div", Ho, [
                      Eo,
                      e("div", null, [e("span", null, t(a(l).localUpiUTR), 1)]),
                    ]))
                  : w("v-if", !0),
                e("div", Fo, [
                  e("span", null, t(J.$t("amount")), 1),
                  e(
                    "div",
                    null,
                    t(
                      a(ve)((Re = d.value) == null ? void 0 : Re.orderAmount) ||
                        ((be = d.value) == null ? void 0 : be.amount) ||
                        "--"
                    ),
                    1
                  ),
                ]),
                f.value === 1 || !P.value
                  ? (n(),
                    o("div", zo, [
                      e(
                        "img",
                        { class: "qrcode", src: D.value, id: "qrcode" },
                        null,
                        8,
                        Ko
                      ),
                      e(
                        "div",
                        {
                          class: "save_qrcode",
                          onClick: Y[1] || (Y[1] = (he) => a(_)("qrcode")),
                        },
                        t(J.$t("saveTheQRCode")),
                        1
                      ),
                    ]))
                  : w("v-if", !0),
                w(` <img class="qrcode" :src="codeUrl" id="qrcode" />
			<div class="save_qrcode" @click="htmlToImage('qrcode')">{{ $t('saveTheQRCode') }}</div> `),
                f.value === 1
                  ? (n(),
                    o("div", Go, [
                      Qo,
                      h(
                        Me,
                        {
                          modelValue: a(l).localUpiUTR,
                          "onUpdate:modelValue":
                            Y[3] || (Y[3] = (he) => (a(l).localUpiUTR = he)),
                          class: "info_item",
                          type: "digit",
                          placeholder: "Please enter a 12-digit UTR",
                          maxlength: 12,
                        },
                        {
                          "right-icon": te(() => [
                            h(we, {
                              name: "copy",
                              alt: "",
                              onClick:
                                Y[2] ||
                                (Y[2] = (he) => a(De)(a(l).localUpiUTR)),
                            }),
                          ]),
                          _: 1,
                        },
                        8,
                        ["modelValue"]
                      ),
                    ]))
                  : w("v-if", !0),
                f.value === 1
                  ? (n(),
                    Te(
                      ta,
                      { key: 4, showType: P.value ? 771 : 12, isShowHead: !0 },
                      null,
                      8,
                      ["showType"]
                    ))
                  : w("v-if", !0),
              ]),
              e("div", Yo, [
                e("div", Zo, [
                  e("div", null, t(J.$t("C2Cuploadtip3")), 1),
                  e("div", null, t(J.$t("C2Cuploadtip4")), 1),
                ]),
                e(
                  "div",
                  {
                    class: ee(["upload_img", { noAdd: !!k.value }]),
                    onClick:
                      Y[4] ||
                      (Y[4] = () => {
                        I.value.chooseFile();
                      }),
                  },
                  [
                    k.value
                      ? (n(),
                        o(
                          "img",
                          { key: 0, src: k.value, alt: "" },
                          null,
                          8,
                          Xo
                        ))
                      : w("v-if", !0),
                  ],
                  2
                ),
                e("div", Jo, [
                  h(
                    ye,
                    {
                      ref_key: "uploadRef",
                      ref: I,
                      "max-size": 5e3 * 1024,
                      onOversize:
                        Y[5] || (Y[5] = () => a(Ot)(J.$t("C2Cuploadtip2"))),
                      modelValue: T.value,
                      "onUpdate:modelValue":
                        Y[6] || (Y[6] = (he) => (T.value = he)),
                      accept: "image/*",
                      "after-read": Q,
                      "preview-image": !1,
                    },
                    {
                      default: te(() => [
                        e("div", ei, [
                          h(we, { name: "uploadIcon" }),
                          w(' <img :src="uploadBtnIcon" /> '),
                          e(
                            "span",
                            null,
                            t(
                              f.value === 2 && T.value.length === 0
                                ? J.$t("uploadImg")
                                : J.$t("changeImage")
                            ),
                            1
                          ),
                        ]),
                      ]),
                      _: 1,
                    },
                    8,
                    ["modelValue"]
                  ),
                  e("div", ti, [
                    V(t(J.$t("C2Cuploadtip1")), 1),
                    ai,
                    V(" " + t(J.$t("C2Cuploadtip2")), 1),
                  ]),
                ]),
              ]),
              f.value === 1
                ? (n(),
                  o("div", ni, [
                    e(
                      "div",
                      { class: "cancel_order", onClick: M },
                      t(J.$t("concelOrder")),
                      1
                    ),
                    e(
                      "div",
                      {
                        class: ee([
                          "finish",
                          { unfinish: a(l).localUpiUTR.length < 12 },
                        ]),
                        onClick: E,
                      },
                      t(
                        P.value && f.value === 1
                          ? J.$t("nextStep")
                          : J.$t("rechargeDetailDesc6")
                      ),
                      3
                    ),
                  ]))
                : w("v-if", !0),
              f.value !== 1
                ? (n(),
                  o("div", si, [
                    e(
                      "div",
                      {
                        class: ee(["c2cFinish", { no_finish: !k.value }]),
                        onClick:
                          Y[7] ||
                          (Y[7] = () => {
                            var he;
                            k.value &&
                              a(c)(
                                "c2c",
                                (he = d.value) == null ? void 0 : he.id,
                                [K.value]
                              );
                          }),
                      },
                      t(J.$t("rechargeDetailDesc6")),
                      3
                    ),
                    e(
                      "div",
                      {
                        class: "backPay",
                        onClick: Y[8] || (Y[8] = (he) => (f.value = 1)),
                      },
                      t(J.$t("backPay")),
                      1
                    ),
                  ]))
                : w("v-if", !0),
              h(
                He,
                {
                  show: m.value,
                  "onUpdate:show": Y[11] || (Y[11] = (he) => (m.value = he)),
                  onClickOverlay: F,
                },
                {
                  default: te(() => {
                    var he, je, Ee, ke;
                    return [
                      e("div", li, [
                        e("div", oi, [
                          e(
                            "img",
                            { src: a($e)("wallet", "upi"), alt: "" },
                            null,
                            8,
                            ii
                          ),
                          e(
                            "span",
                            null,
                            t(
                              (U.value === "upi" ? "Local UPI " : "NEW UPI ") +
                                J.$t("recharge")
                            ),
                            1
                          ),
                        ]),
                        h(ce),
                        e("div", ri, [
                          e("div", ci, [
                            di,
                            e(
                              "div",
                              ui,
                              t(
                                ((he = d.value) == null
                                  ? void 0
                                  : he.sellerAccountNo) ||
                                  ((je = d.value) == null
                                    ? void 0
                                    : je.upiAccount)
                              ),
                              1
                            ),
                          ]),
                          e("div", vi, [
                            pi,
                            e("div", _i, t(a(l).localUpiUTR), 1),
                          ]),
                          e("div", hi, [
                            e("span", null, t(J.$t("amount")), 1),
                            e(
                              "div",
                              mi,
                              t(
                                a(ve)(
                                  ((Ee = d.value) == null
                                    ? void 0
                                    : Ee.orderAmount) ||
                                    ((ke = d.value) == null
                                      ? void 0
                                      : ke.amount)
                                )
                              ),
                              1
                            ),
                          ]),
                        ]),
                        e("div", fi, t(J.$t("rechargeDetailDesc8")), 1),
                        e("div", wi, t(J.$t("rechargeDetailDesc11")), 1),
                        e("div", yi, [
                          e(
                            "div",
                            {
                              class: "cancel_order",
                              onClick: Y[9] || (Y[9] = (ze) => (m.value = !1)),
                            },
                            t(J.$t("rechargeDetailDesc7")),
                            1
                          ),
                          e(
                            "div",
                            {
                              class: "finish",
                              onClick:
                                Y[10] ||
                                (Y[10] = (ze) => {
                                  var de, Fe;
                                  return H(
                                    ((de = d.value) == null ? void 0 : de.id) ||
                                      ((Fe = d.value) == null
                                        ? void 0
                                        : Fe.orderNumber)
                                  );
                                }),
                            },
                            t(J.$t("rechargeDetailDesc8")),
                            1
                          ),
                        ]),
                      ]),
                    ];
                  }),
                  _: 1,
                },
                8,
                ["show"]
              ),
              h(
                He,
                {
                  title: " ",
                  show: N.value,
                  "onUpdate:show": Y[13] || (Y[13] = (he) => (N.value = he)),
                  onClickOverlay: Y[14] || (Y[14] = (he) => (N.value = !1)),
                  closeable: !0,
                },
                {
                  default: te(() => [
                    e("div", gi, [
                      e(
                        "img",
                        { src: a(ge)("common", "close"), class: "close_img" },
                        null,
                        8,
                        $i
                      ),
                      ki,
                      bi,
                      Ci,
                      Ti,
                      e("div", Ii, [
                        e(
                          "img",
                          {
                            src: a(ge)("wallet/recharge", "C2Chelp"),
                            alt: "",
                            class: "help_img",
                          },
                          null,
                          8,
                          Si
                        ),
                      ]),
                      e("div", Ni, [
                        e(
                          "div",
                          {
                            class: "close_btn",
                            onClick: Y[12] || (Y[12] = (he) => (N.value = !1)),
                          },
                          t(J.$t("close")),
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
              h(
                st,
                {
                  show: R.value,
                  "onUpdate:show": Y[15] || (Y[15] = (he) => (R.value = he)),
                  showCancelBtn: !1,
                  title: J.$t("UTRError"),
                  "confirm-text": "OK",
                  confirm: (R.value = !1),
                },
                { content: te(() => [V(t(J.$t("c2cTip16")), 1)]), _: 1 },
                8,
                ["show", "title", "confirm"]
              ),
              h(
                st,
                {
                  show: a(b),
                  "onUpdate:show":
                    Y[16] || (Y[16] = (he) => (ut(b) ? (b.value = he) : null)),
                  showCancelBtn: !1,
                  title: J.$t("C2Ctimeout1"),
                  "confirm-text": "OK",
                  onConfirm: G,
                },
                { content: te(() => [V(t(J.$t("C2Ctimeout2")), 1)]), _: 1 },
                8,
                ["show", "title"]
              ),
            ])
          );
        }
      );
    },
  });
const Di = ie(Ri, [
    ["__scopeId", "data-v-5bada7e8"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/wallet/OtherPay/index.vue",
    ],
  ]),
  H0 = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: Di },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  Ja = (y) => (Oe("data-v-4f3d8608"), (y = y()), Le(), y),
  Ai = ["src"],
  Ui = { class: "upi_item" },
  Bi = { class: "title" },
  Pi = { key: 0, class: "upi_image" },
  Wi = { key: 1, class: "gift" },
  Oi = { key: 2, class: "upi_image" },
  Li = ["src"],
  Mi = { class: "upi_item rns_item" },
  qi = { class: "title" },
  Vi = { key: 0, class: "upi_image" },
  ji = { class: "Recharge__container-tabcard" },
  xi = ["onClick"],
  Hi = { class: "centers" },
  Ei = { key: 0, class: "gift" },
  Fi = { class: "Recharge__container-tabcard__top" },
  zi = ["src"],
  Ki = { class: "Recharge__container-tabcard__bot" },
  Gi = { key: 2 },
  Qi = { class: "left" },
  Yi = { class: "right" },
  Zi = { class: "ar_wallet" },
  Xi = { class: "info" },
  Ji = ["src"],
  er = { key: 0, class: "tit" },
  tr = { key: 1, class: "tip" },
  ar = { key: 2, class: "wallet_amount" },
  nr = Ja(() => e("span", null, "ARB", -1)),
  sr = { key: 3 },
  lr = { class: "ar_wallet" },
  or = { class: "info" },
  ir = ["src"],
  rr = { key: 0, class: "tip" },
  cr = { class: "tit" },
  dr = { class: "wallet_amount" },
  ur = Ja(() => e("em", null, "rsn", -1)),
  vr = oe({
    __name: "RechargeMenu",
    setup(y) {
      const {
          store: l,
          handleChangeMenu: v,
          getPayTabList: c,
          arPay: u,
          currentPayId: i,
          rnsPay: p,
        } = ht(),
        {
          isArWalletActive: _,
          arWallet: $,
          getInfo: b,
          goWallet: s,
          goActive: m,
          activeBind: d,
        } = Ut(),
        { t: R } = Ie();
      fe();
      const C = S(!1),
        A = (k) => {
          d(k, "wallet/recharge"), (C.value = !1);
        },
        N = async () => {
          Qt({ message: R("loading") + "...", forbidClick: !0 });
          const k = {
              returnUrl: "https://" + window.location.host + "/#/main",
            },
            I = await xa(k);
          if ((I == null ? void 0 : I.code) === 1) {
            if (
              ((I == null ? void 0 : I.msgCode) === 1010 && (C.value = !0),
              (I == null ? void 0 : I.msgCode) === 1011)
            )
              return re(I == null ? void 0 : I.msg);
          } else if ((I == null ? void 0 : I.code) === 0) {
            const {
              walletActivationPageUrl: D,
              memberId: O,
              merchantCode: K,
              timestamp: P,
            } = (I == null ? void 0 : I.data) || {};
            window.location.href =
              D + "&memberId=" + O + "&merchantCode=" + K + "&timestamp=" + P;
          }
        },
        f = (k) => {
          k === "RSN"
            ? l.rsnInfo.walletActivationStatus === 0
              ? m("wallet/recharge", "RSN")
              : s("wallet/recharge", "RSN")
            : _.value
            ? s("wallet/recharge")
            : N();
        },
        T = () => {
          const k = encodeURIComponent(
            "https://" + window.location.host + "/#/main"
          );
          let D = `https://arbpay.me/#/TradRules?lang=${localStorage.getItem(
            "language"
          )}&returnUrl=${k}`;
          window.location.href = D;
        };
      return (
        Ge(
          () => i.value,
          async (k) => {
            k === 21 &&
              (Qt({ message: R("loading") + "...", forbidClick: !0 }),
              await b(),
              (l.arPayInfo = $.value),
              Pn());
          },
          { immediate: !0 }
        ),
        (k, I) => {
          var K, P, z, Q, G, F, j;
          const D = L("svg-icon"),
            O = L("van-icon");
          return (
            n(),
            o(
              ne,
              null,
              [
                e("div", null, [
                  a(u)
                    ? (n(),
                      o(
                        "div",
                        {
                          key: 0,
                          class: ee([
                            "new_upi",
                            { upi_active: a(l).currentMenu === -1 },
                          ]),
                          onClick: I[0] || (I[0] = (W) => a(v)(-1)),
                        },
                        [
                          e(
                            "img",
                            { src: a(u).payNameUrl, alt: "" },
                            null,
                            8,
                            Ai
                          ),
                          e("div", Ui, [
                            e("div", Bi, t(a(u).payName), 1),
                            (K = a(u)) != null && K.maxRechargeRifts
                              ? (n(),
                                o(
                                  "div",
                                  Pi,
                                  "+" +
                                    t(
                                      ((P = a(u)) == null
                                        ? void 0
                                        : P.maxRechargeRifts) * 100
                                    ) +
                                    "%",
                                  1
                                ))
                              : w("v-if", !0),
                            a(u).maxRechargeRifts
                              ? (n(),
                                o(
                                  "div",
                                  Wi,
                                  t(
                                    a(R)("arGift", [
                                      a(fa)(a(u).maxRechargeRifts || 0, 100) +
                                        "%",
                                    ])
                                  ),
                                  1
                                ))
                              : w("v-if", !0),
                            (z = a(u)) != null && z.maxRechargeRifts
                              ? (n(),
                                o(
                                  "div",
                                  Oi,
                                  "+" +
                                    t(
                                      ((Q = a(u)) == null
                                        ? void 0
                                        : Q.maxRechargeRifts) * 100
                                    ) +
                                    "%",
                                  1
                                ))
                              : w("v-if", !0),
                          ]),
                        ],
                        2
                      ))
                    : w("v-if", !0),
                  a(p)
                    ? (n(),
                      o(
                        "div",
                        {
                          key: 1,
                          class: ee([
                            "new_upi",
                            { upi_active: a(l).currentMenu === -2 },
                          ]),
                          onClick: I[1] || (I[1] = (W) => a(v)(-2)),
                        },
                        [
                          e(
                            "img",
                            { src: a(p).payNameUrl, alt: "" },
                            null,
                            8,
                            Li
                          ),
                          e("div", Mi, [
                            e("div", qi, t(a(p).payName), 1),
                            a(p).maxRechargeRifts
                              ? (n(),
                                o(
                                  "div",
                                  Vi,
                                  "+" +
                                    t(
                                      ((G = a(p)) == null
                                        ? void 0
                                        : G.maxRechargeRifts) * 100
                                    ) +
                                    "%",
                                  1
                                ))
                              : w("v-if", !0),
                          ]),
                        ],
                        2
                      ))
                    : w("v-if", !0),
                  e("div", ji, [
                    (n(!0),
                    o(
                      ne,
                      null,
                      Ne(
                        a(c),
                        (W, U) => (
                          n(),
                          o(
                            "div",
                            {
                              key: U,
                              class: ee([
                                "Recharge__container-tabcard__items",
                                { active: U === a(l).currentMenu },
                              ]),
                              onClick: (E) => a(v)(U),
                            },
                            [
                              e("div", Hi, [
                                W.maxRechargeRifts && W.maxRechargeRifts > 0
                                  ? (n(),
                                    o("div", Ei, [
                                      e(
                                        "span",
                                        null,
                                        "+" +
                                          t(
                                            a(pa)(
                                              (W == null
                                                ? void 0
                                                : W.maxRechargeRifts) * 100
                                            )
                                          ) +
                                          "%",
                                        1
                                      ),
                                    ]))
                                  : w("v-if", !0),
                                e("div", Fi, [
                                  e(
                                    "img",
                                    {
                                      class: "img",
                                      src:
                                        U === a(l).currentMenu
                                          ? W.payNameUrl2
                                          : W.payNameUrl,
                                      alt: "",
                                    },
                                    null,
                                    8,
                                    zi
                                  ),
                                ]),
                                e("div", Ki, [
                                  V(t(W.payName) + " ", 1),
                                  w(
                                    ' <span v-if="item.maxRechargeRifts && item.maxRechargeRifts > 0">{{ item?.maxRechargeRifts * 100 }}%</span> '
                                  ),
                                ]),
                              ]),
                            ],
                            10,
                            xi
                          )
                        )
                      ),
                      128
                    )),
                  ]),
                  a(u) && a(l).currentMenu === -1
                    ? (n(),
                      o("div", Gi, [
                        e(
                          "div",
                          {
                            class: "rule",
                            onClick: I[2] || (I[2] = (W) => T()),
                          },
                          [
                            e("div", Qi, [
                              h(D, { name: "arpay1" }),
                              e("p", null, t(k.$t("arbTip1")), 1),
                            ]),
                            e("div", Yi, [
                              V(t(k.$t("checkOver")), 1),
                              h(O, { name: "arrow" }),
                            ]),
                          ]
                        ),
                        e("div", Zi, [
                          e("div", Xi, [
                            e(
                              "img",
                              { src: a(u).payNameUrl, alt: "" },
                              null,
                              8,
                              Ji
                            ),
                            e("div", null, [
                              a(_)
                                ? (n(), o("div", er, t(a(R)("arbTip13")), 1))
                                : w("v-if", !0),
                              a(_)
                                ? (n(),
                                  o("div", ar, [
                                    V(
                                      t(
                                        ((F = a($)) == null
                                          ? void 0
                                          : F.balance) || 0
                                      ),
                                      1
                                    ),
                                    nr,
                                  ]))
                                : (n(), o("div", tr, t(k.$t("arNoActive")), 1)),
                            ]),
                          ]),
                          e(
                            "div",
                            { class: "ar_btn", onClick: f },
                            t(a(_) ? a(R)("comminWallet") : a(R)("arActive")),
                            1
                          ),
                        ]),
                        w(
                          ` <div class="ar_wallet_tip">{{ $t('arTip') }}</div> `
                        ),
                      ]))
                    : w("v-if", !0),
                  a(p) && a(l).currentMenu === -2
                    ? (n(),
                      o("div", sr, [
                        e("div", lr, [
                          e("div", or, [
                            e(
                              "img",
                              { src: a(p).payNameUrl, alt: "" },
                              null,
                              8,
                              ir
                            ),
                            e("div", null, [
                              a(l).rsnInfo.walletActivationStatus === 0
                                ? (n(), o("div", rr, t(k.$t("rnsNoActive")), 1))
                                : (n(),
                                  o(
                                    ne,
                                    { key: 1 },
                                    [
                                      e("div", cr, t(a(R)("RSNTip")), 1),
                                      e("div", dr, [
                                        e(
                                          "em",
                                          null,
                                          t(a(R)("balance")) + ":",
                                          1
                                        ),
                                        V(
                                          " " +
                                            t(
                                              ((j = a(l).rsnInfo) == null
                                                ? void 0
                                                : j.balance) || 0
                                            ) +
                                            " ",
                                          1
                                        ),
                                        ur,
                                      ]),
                                    ],
                                    64
                                  )),
                            ]),
                          ]),
                          e(
                            "div",
                            {
                              class: "ar_btn",
                              onClick: I[3] || (I[3] = (W) => f("RSN")),
                            },
                            t(
                              a(l).rsnInfo.walletActivationStatus === 0
                                ? a(R)("RNSActive")
                                : a(R)("comminWallet")
                            ),
                            1
                          ),
                        ]),
                        w(
                          ` <div class="ar_wallet_tip">{{ $t('arTip') }}</div> `
                        ),
                      ]))
                    : w("v-if", !0),
                ]),
                w("激活绑定验证"),
                h(
                  za,
                  {
                    isVisible: C.value,
                    onOnConfirm: A,
                    onOnCancel: I[4] || (I[4] = (W) => (C.value = !1)),
                  },
                  null,
                  8,
                  ["isVisible"]
                ),
              ],
              64
            )
          );
        }
      );
    },
  });
const pr = ie(vr, [
    ["__scopeId", "data-v-4f3d8608"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/components/Wallet/Recharge/RechargeMenu.vue",
    ],
  ]),
  _r = { key: 0, class: "arCard" },
  hr = { class: "left" },
  mr = ["src"],
  fr = { class: "features" },
  wr = { class: "title" },
  yr = { class: "t1" },
  gr = { class: "t3" },
  $r = ["innerHTML"],
  kr = ["innerHTML"],
  br = oe({
    __name: "noActivate",
    props: { pageType: { type: String, required: !0 } },
    setup(y) {
      const l = y,
        { t: v } = Ie(),
        { goActive: c, activeBind: u } = Ut(),
        i = q(() => Ve().getProjectName),
        p = S(!1),
        _ = () => {
          const s = encodeURIComponent(
            "https://" + window.location.host + "/#/main"
          );
          let d = `https://arbpay.me/#/ActivaRules?lang=${localStorage.getItem(
            "language"
          )}&returnUrl=${s}`;
          window.location.href = d;
        },
        $ = async () => {
          Qt({ message: v("loading") + "...", forbidClick: !0 });
          const s = {
              returnUrl: "https://" + window.location.host + "/#/main",
            },
            m = await xa(s);
          if ((m == null ? void 0 : m.code) === 1) {
            if (
              ((m == null ? void 0 : m.msgCode) === 1010 && (p.value = !0),
              (m == null ? void 0 : m.msgCode) === 1011)
            )
              return re(m == null ? void 0 : m.msg);
          } else if ((m == null ? void 0 : m.code) === 0) {
            const {
              walletActivationPageUrl: d,
              memberId: R,
              merchantCode: C,
              timestamp: A,
            } = (m == null ? void 0 : m.data) || {};
            window.location.href =
              d + "&memberId=" + R + "&merchantCode=" + C + "&timestamp=" + A;
          }
        },
        b = (s) => {
          u(s, l.pageType), (p.value = !1);
        };
      return (s, m) => {
        const d = L("svg-icon"),
          R = L("van-icon");
        return (
          n(),
          o(
            ne,
            null,
            [
              s.pageType !== "wallet/recharge"
                ? (n(),
                  o("div", _r, [
                    e("div", hr, [
                      e(
                        "img",
                        { src: a($e)("wallet/withdrawType", "21") },
                        null,
                        8,
                        mr
                      ),
                      V(" " + t(s.$t("arbTip3")), 1),
                    ]),
                    w(
                      `<div class="right" @click="goActive(pageType)">{{$t('arbActive')}}</div>`
                    ),
                    e(
                      "div",
                      { class: "right", onClick: $ },
                      t(s.$t("arbActive")),
                      1
                    ),
                  ]))
                : w("v-if", !0),
              e("div", fr, [
                e("div", wr, [
                  h(d, { name: "arpay2" }),
                  V(" " + t(s.$t("arbTip4")), 1),
                ]),
                e("p", null, t(s.$t("arbTip5")), 1),
                e("p", yr, t(s.$t("arbTip6")), 1),
                e("p", { class: "t2", onClick: m[0] || (m[0] = (C) => _()) }, [
                  V(t(s.$t("arbTip7")), 1),
                  h(R, { name: "arrow" }),
                ]),
                e("p", gr, t(s.$t("arbTip8")), 1),
                e("p", { innerHTML: s.$t("abbTip9", [i.value]) }, null, 8, $r),
                e("p", { innerHTML: s.$t("arbTip10", [i.value]) }, null, 8, kr),
                e("p", null, t(s.$t("arbTip11")), 1),
                e("p", null, t(s.$t("arbTip12")), 1),
                w(
                  `<div class="toActive" @click="goActive(pageType)">{{$t('arActive')}}</div>`
                ),
                e(
                  "div",
                  { class: "toActive", onClick: $ },
                  t(s.$t("arActive")),
                  1
                ),
              ]),
              w("激活绑定验证"),
              h(
                za,
                {
                  isVisible: p.value,
                  onOnConfirm: b,
                  onOnCancel: m[1] || (m[1] = (C) => (p.value = !1)),
                },
                null,
                8,
                ["isVisible"]
              ),
            ],
            64
          )
        );
      };
    },
  });
const en = ie(br, [
    ["__scopeId", "data-v-e7d19060"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/components/Wallet/Withdraw/Ar/noActivate.vue",
    ],
  ]),
  jt = (y) => (Oe("data-v-9e03166f"), (y = y()), Le(), y),
  Cr = { class: "Recharge__content" },
  Tr = { key: 0, class: "Recharge__content-quickInfo boxStyle" },
  Ir = { class: "Recharge__content-quickInfo__title" },
  Sr = { class: "title" },
  Nr = ["onClick"],
  Rr = { key: 0, class: "other" },
  Dr = { key: 0, class: "bouns" },
  Ar = { key: 1, class: "usdt_icon" },
  Ur = ["src"],
  Br = { key: 0, class: "bouns" },
  Pr = { key: 1, class: "other_bank" },
  Wr = { class: "select_bank_tit" },
  Or = { key: 2, class: "transfer boxStyle" },
  Lr = { class: "title" },
  Mr = { class: "transfer_list" },
  qr = ["src"],
  Vr = ["src"],
  jr = { key: 3, class: "bank_list" },
  xr = ["onClick"],
  Hr = ["data-img"],
  Er = { key: 5, class: "Recharge__content-paymoney boxStyle" },
  Fr = { class: "Recharge__content-paymoney__title" },
  zr = ["src"],
  Kr = { key: 2 },
  Gr = { key: 3 },
  Qr = { class: "Recharge__content-paymoney__money-list" },
  Yr = ["onClick"],
  Zr = ["src"],
  Xr = { key: 1 },
  Jr = { key: 0, class: "ar_gift" },
  ec = ["src"],
  tc = { class: "place-div" },
  ac = { key: 2, class: "unit" },
  nc = ["src"],
  sc = { key: 2, class: "recharge_tip" },
  lc = { class: "Recharge__content-waitPay boxStyle" },
  oc = ["src"],
  ic = { class: "wait_text" },
  rc = jt(() => e("span", null, "3", -1)),
  cc = jt(() => e("span", null, "0", -1)),
  dc = jt(() => e("span", null, ":", -1)),
  uc = jt(() => e("span", null, "0", -1)),
  vc = jt(() => e("span", null, "0", -1)),
  pc = [rc, cc, dc, uc, vc],
  _c = { class: "showAmountError" },
  hc = { class: "title1" },
  mc = { class: "title2" },
  fc = { class: "title2 red" },
  wc = { class: "button" },
  yc = oe({
    __name: "RechargeContainer",
    setup(y) {
      const l = S(),
        {
          store: v,
          currentPayId: c,
          isLocakBank: u,
          isArpay: i,
          isNumberPay: p,
          isHaveOrder: _,
          currentPayTypeId: $,
          handleSelectPayType: b,
          numberKeyObj: s,
          handleQuickSelect: m,
          handleInput: d,
          getC2CunitAmount: R,
          handleClearInput: C,
          formatNum: A,
          setCountdownRef: N,
          getElwallett: f,
          isSplitLocalEWallet: T,
          handleSelectBank: k,
          IsShowRechargeBankList: I,
          showOtherSelect: D,
          confirmOtherSelectBank: O,
          isOtherRecharge: K,
          currentOtherThirdBankList: P,
          getTransferBankList: z,
          transfer: Q,
          handleRecharge: G,
          showAmountError: F,
          isRsnpay: j,
        } = ht(),
        { arWallet: W, isArWalletActive: U, goWallet: E, goActive: H } = Ut(),
        M = fe(),
        g = q(() => Ve().getDollarSign),
        J = q(() => (i.value ? "arActive" : "active"));
      Ce(() => {
        N(l.value);
      });
      const Y = () => {
          (v.amount = 1e3), (v.currentQuickIndex = -1);
        },
        le = q(() =>
          i.value || j.value
            ? !!(U.value || v.rsnInfo.walletActivationStatus === 1)
            : !_.value
        ),
        we = async () => {
          let ye = c.value === 18 ? f() : v.currentPayType.payTypeID;
          c.value === 21
            ? (window.location.href = v.isArPayOrder)
            : c.value === 12
            ? M.push({ name: "OtherPay", query: { type: "upi" } })
            : c.value === 19
            ? M.push({
                name: "RechargeUsdt",
                query: { amount: v.numberPayAmount },
              })
            : M.push({
                name: "RechargeDetail",
                query: {
                  currentPayId: c.value,
                  payTypeId: ye,
                  amount: v.amount,
                },
              });
        },
        Me = () => {
          E("wallet/recharge");
        };
      return (ye, ce) => {
        var ke, ze;
        const He = L("svg-icon"),
          xe = L("van-icon"),
          pe = L("van-field"),
          Re = L("van-picker"),
          be = L("van-popup"),
          he = L("van-dialog"),
          je = rt("lazy"),
          Ee = rt("throttle-click");
        return (
          n(),
          o(
            ne,
            null,
            [
              e("div", Cr, [
                w("  选择通道  "),
                !a(u) && !a(i) && !a(j) && !a(_) && a(c) !== 10
                  ? (n(),
                    o("div", Tr, [
                      e("div", Ir, [
                        e("div", Sr, [
                          h(He, { name: "quickpay2" }),
                          e("p", null, t(ye.$t("RCTXT1")), 1),
                        ]),
                      ]),
                      e(
                        "div",
                        {
                          class: ee([
                            "rechargeTypes_list",
                            { numberPay: a(p) },
                          ]),
                        },
                        [
                          (n(!0),
                          o(
                            ne,
                            null,
                            Ne(
                              a(v).rechargeTypes,
                              (de, Fe) => (
                                n(),
                                o(
                                  "div",
                                  {
                                    class: ee([
                                      "Recharge__content-quickInfo__item",
                                      { item_active: a($) === de.payTypeID },
                                    ]),
                                    key: de.payTypeID,
                                    onClick: (Z) => a(b)(Fe),
                                  },
                                  [
                                    a(c) !== 11
                                      ? (n(),
                                        o("div", Rr, [
                                          e("div", null, t(de.payName), 1),
                                          e(
                                            "div",
                                            null,
                                            t(ye.$t("RCTXT2")) +
                                              t(de.miniPrice) +
                                              " - " +
                                              t(a(A)(de.maxPrice)),
                                            1
                                          ),
                                          de.rechargeRifts > 0
                                            ? (n(),
                                              o(
                                                "div",
                                                Dr,
                                                t(
                                                  a(pa)(de.rechargeRifts * 100)
                                                ) + "% bonus",
                                                1
                                              ))
                                            : w("v-if", !0),
                                        ]))
                                      : (n(),
                                        o("div", Ar, [
                                          e(
                                            "img",
                                            {
                                              src: a($e)("wallet", "usdt"),
                                              alt: "",
                                            },
                                            null,
                                            8,
                                            Ur
                                          ),
                                          e("div", null, [
                                            e("div", null, t(de.payName), 1),
                                            e(
                                              "div",
                                              null,
                                              t(ye.$t("RCTXT2")) +
                                                t(de.miniPrice) +
                                                " - " +
                                                t(a(A)(de.maxPrice)),
                                              1
                                            ),
                                            de.rechargeRifts > 0
                                              ? (n(),
                                                o(
                                                  "div",
                                                  Br,
                                                  t(
                                                    a(pa)(
                                                      de.rechargeRifts * 100
                                                    )
                                                  ) + "% bonus",
                                                  1
                                                ))
                                              : w("v-if", !0),
                                          ]),
                                        ])),
                                  ],
                                  10,
                                  Nr
                                )
                              )
                            ),
                            128
                          )),
                        ],
                        2
                      ),
                    ]))
                  : w("v-if", !0),
                a(K) && a(v).thirdPayBankList.length > 0 && a(P).length > 0
                  ? (n(),
                    o("div", Pr, [
                      e("div", Wr, [
                        h(He, { name: "bank" }),
                        V(t(ye.$t("selectBank")), 1),
                      ]),
                      e(
                        "div",
                        {
                          class: "bank_name",
                          onClick: ce[0] || (ce[0] = (de) => (D.value = !0)),
                        },
                        [
                          V(
                            t(
                              (ke = a(v).selectOtherBank) == null
                                ? void 0
                                : ke.bankName
                            ) + " ",
                            1
                          ),
                          h(xe, { name: "arrow", class: "right_arrow" }),
                        ]
                      ),
                    ]))
                  : w("v-if", !0),
                w(" 孟加拉的转账类型选择 "),
                g.value === "৳" && !a(_) && a(c) === 9
                  ? (n(),
                    o("div", Or, [
                      e("div", Lr, [
                        h(He, { name: "transf_amount" }),
                        V(" " + t(ye.$t("transferType")), 1),
                      ]),
                      e("div", Mr, [
                        e(
                          "div",
                          {
                            class: ee([
                              "item",
                              { transfer_active: a(Q) === 1 },
                            ]),
                            onClick: ce[1] || (ce[1] = (de) => (Q.value = 1)),
                          },
                          [
                            e(
                              "img",
                              {
                                src: a(ge)("wallet/recharge", "banktobank"),
                                alt: "",
                              },
                              null,
                              8,
                              qr
                            ),
                            V(" " + t(ye.$t("banktobank")), 1),
                          ],
                          2
                        ),
                        e(
                          "div",
                          {
                            class: ee([
                              "item",
                              { transfer_active: a(Q) === 2 },
                            ]),
                            onClick: ce[2] || (ce[2] = (de) => (Q.value = 2)),
                          },
                          [
                            e(
                              "img",
                              {
                                src: a(ge)("wallet/recharge", "wallettobank"),
                                alt: "",
                              },
                              null,
                              8,
                              Vr
                            ),
                            V(" " + t(ye.$t("wallettobank")), 1),
                          ],
                          2
                        ),
                      ]),
                    ]))
                  : w("v-if", !0),
                w(" 银行列表 "),
                a(u) && a(T) && a(I) && !a(_)
                  ? (n(),
                    o("div", jr, [
                      (n(!0),
                      o(
                        ne,
                        null,
                        Ne(
                          g.value === "৳" ? a(z) : a(v).bankList,
                          (de, Fe) => (
                            n(),
                            o(
                              "div",
                              {
                                class: ee([
                                  "bank_item",
                                  {
                                    bank_item_active:
                                      a(v).currentBankIndex === Fe,
                                  },
                                ]),
                                onClick: (Z) => a(k)(Fe),
                              },
                              [
                                _e(
                                  e(
                                    "img",
                                    {
                                      alt: "",
                                      "data-img": a($e)(
                                        "wallet",
                                        "slot_wallet"
                                      ),
                                    },
                                    null,
                                    8,
                                    Hr
                                  ),
                                  [[je, de.bankLogo]]
                                ),
                                V(" " + t(de.bankName), 1),
                              ],
                              10,
                              xr
                            )
                          )
                        ),
                        256
                      )),
                    ]))
                  : w("v-if", !0),
                !a(U) && a(i)
                  ? (n(), Te(en, { key: 4, "page-type": "wallet/recharge" }))
                  : w("v-if", !0),
                w(` <div class="toActive" @click="goActive('wallet/recharge', 'RSN')" v-if="store.rsnInfo.walletActivationStatus === 0 && isRsnpay">
			{{$t('RNSActive')}}
		</div> `),
                w(" 充值金额选择 "),
                le.value
                  ? (n(),
                    o("div", Er, [
                      e("div", Fr, [
                        a(p)
                          ? (n(),
                            o(
                              "img",
                              {
                                key: 1,
                                src: a($e)("wallet", a(s)[a(c)].icon),
                                alt: "",
                              },
                              null,
                              8,
                              zr
                            ))
                          : (n(), Te(He, { key: 0, name: "saveWallet" })),
                        a(p)
                          ? (n(),
                            o(
                              "p",
                              Gr,
                              t(
                                ((ze = a(s)[a(c)]) == null
                                  ? void 0
                                  : ze.selectText) || ""
                              ),
                              1
                            ))
                          : (n(),
                            o(
                              "p",
                              Kr,
                              t(
                                a(i)
                                  ? ye.$t("arbRecharge")
                                  : a(j)
                                  ? ye.$t("rsnRecharge")
                                  : ye.$t("rechageAmount")
                              ),
                              1
                            )),
                      ]),
                      e("div", Qr, [
                        (n(!0),
                        o(
                          ne,
                          null,
                          Ne(
                            a(v).quickList,
                            (de, Fe) => (
                              n(),
                              o(
                                "div",
                                {
                                  class: ee([
                                    "Recharge__content-paymoney__money-list__item",
                                    a(v).currentQuickIndex === Fe
                                      ? J.value
                                      : "",
                                  ]),
                                  key: Fe,
                                  onClick: (Z) => a(m)(Fe),
                                },
                                [
                                  e(
                                    "div",
                                    {
                                      class: ee(["amount", { arAmount: a(i) }]),
                                    },
                                    [
                                      a(p)
                                        ? (n(),
                                          o(
                                            "img",
                                            {
                                              key: 0,
                                              src: a($e)(
                                                "wallet",
                                                a(s)[a(c)].icon
                                              ),
                                              alt: "",
                                              class: "usdt",
                                            },
                                            null,
                                            8,
                                            Zr
                                          ))
                                        : w("v-if", !0),
                                      !a(p) && !a(i)
                                        ? (n(), o("span", Xr, t(g.value), 1))
                                        : w("v-if", !0),
                                      V(
                                        " " +
                                          t(
                                            a(i)
                                              ? "₹" +
                                                  a(A)(
                                                    Number(de.rechargeAmount)
                                                  )
                                              : a(A)(Number(de.rechargeAmount))
                                          ),
                                        1
                                      ),
                                    ],
                                    2
                                  ),
                                  w(
                                    '					<div v-if="isArpay && store.currentPayType?.rechargeRifts" class="ar_gift">'
                                  ),
                                  w("						{{ $t('k3WarningTip4') }} ₹"),
                                  w(
                                    "						<span>{{ formatNum(Number(item.giftAmount)) }}</span>"
                                  ),
                                  w("					</div>"),
                                  de.giftAmount > 0
                                    ? (n(),
                                      o("div", Jr, [
                                        V(
                                          t(ye.$t("k3WarningTip4")) +
                                            " + " +
                                            t(g.value) +
                                            " ",
                                          1
                                        ),
                                        e(
                                          "span",
                                          null,
                                          t(a(A)(Number(de.giftAmount))),
                                          1
                                        ),
                                      ]))
                                    : w("v-if", !0),
                                ],
                                10,
                                Yr
                              )
                            )
                          ),
                          128
                        )),
                      ]),
                      a(p)
                        ? (n(),
                          o(
                            "div",
                            {
                              key: 0,
                              class: ee([
                                "Recharge__content-paymoney__money-input",
                                { radius: a(p) },
                              ]),
                            },
                            [
                              e(
                                "div",
                                { class: ee(["place-div", a(s)[a(c)].icon]) },
                                null,
                                2
                              ),
                              h(
                                pe,
                                {
                                  modelValue: a(v).numberPayAmount,
                                  "onUpdate:modelValue":
                                    ce[3] ||
                                    (ce[3] = (de) =>
                                      (a(v).numberPayAmount = de)),
                                  modelModifiers: { number: !0 },
                                  type: "digit",
                                  autocomplete: "new-password",
                                  placeholder: a(s)[a(c)].placeholder,
                                  class: "amount-input",
                                  onInput: ce[4] || (ce[4] = (de) => a(d)(de)),
                                },
                                null,
                                8,
                                ["modelValue", "placeholder"]
                              ),
                              e(
                                "div",
                                {
                                  class: "place-right",
                                  onClick: ce[5] || (ce[5] = (de) => a(C)()),
                                },
                                [
                                  e(
                                    "img",
                                    {
                                      src: a(ge)("wallet/recharge", "clean"),
                                      alt: "",
                                    },
                                    null,
                                    8,
                                    ec
                                  ),
                                ]
                              ),
                            ],
                            2
                          ))
                        : w("v-if", !0),
                      a(c) != 6
                        ? (n(),
                          o(
                            "div",
                            {
                              key: 1,
                              class: ee([
                                "Recharge__content-paymoney__money-input",
                                { radius: a(p) },
                              ]),
                            },
                            [
                              e("div", tc, t(g.value), 1),
                              a(p)
                                ? (n(),
                                  Te(
                                    pe,
                                    {
                                      key: 0,
                                      disabled: a(p),
                                      modelValue: a(v).numberExchangeRate,
                                      "onUpdate:modelValue":
                                        ce[6] ||
                                        (ce[6] = (de) =>
                                          (a(v).numberExchangeRate = de)),
                                      modelModifiers: { number: !0 },
                                      type: "digit",
                                      autocomplete: "new-password",
                                      placeholder: ye.$t("enterAmount"),
                                      class: "amount-input",
                                      onInput:
                                        ce[7] || (ce[7] = (de) => a(d)(de)),
                                    },
                                    null,
                                    8,
                                    ["disabled", "modelValue", "placeholder"]
                                  ))
                                : (n(),
                                  Te(
                                    pe,
                                    {
                                      key: 1,
                                      modelValue: a(v).amount,
                                      "onUpdate:modelValue":
                                        ce[8] ||
                                        (ce[8] = (de) => (a(v).amount = de)),
                                      modelModifiers: { number: !0 },
                                      type: "digit",
                                      autocomplete: "new-password",
                                      placeholder: ye.$t("enterAmount"),
                                      class: "amount-input",
                                      onInput:
                                        ce[9] || (ce[9] = (de) => a(d)(de)),
                                    },
                                    null,
                                    8,
                                    ["modelValue", "placeholder"]
                                  )),
                              a(c) === 20
                                ? (n(), o("div", ac, t(a(R)), 1))
                                : w("v-if", !0),
                              !a(p) && !a(i)
                                ? (n(),
                                  o(
                                    "div",
                                    {
                                      key: 3,
                                      class: "place-right",
                                      onClick:
                                        ce[10] || (ce[10] = (de) => a(C)()),
                                    },
                                    [
                                      e(
                                        "img",
                                        {
                                          src: a(ge)(
                                            "wallet/recharge",
                                            "clean"
                                          ),
                                          alt: "",
                                        },
                                        null,
                                        8,
                                        nc
                                      ),
                                    ]
                                  ))
                                : w("v-if", !0),
                              a(i)
                                ? (n(),
                                  o(
                                    "div",
                                    { key: 4, class: "ar_all", onClick: Y },
                                    t(ye.$t("withdrawStatem1")),
                                    1
                                  ))
                                : w("v-if", !0),
                            ],
                            2
                          ))
                        : w("v-if", !0),
                      a(v).validateAmount
                        ? (n(), o("div", sc, t(a(v).validateAmount), 1))
                        : w("v-if", !0),
                      !a(_) || a(K)
                        ? _e(
                            (n(),
                            o(
                              "div",
                              {
                                key: 3,
                                class: ee([
                                  "Recharge__container-rechageBtn",
                                  a(v).rechargeSubmitBtnStatus
                                    ? "rechage_active"
                                    : "",
                                ]),
                              },
                              [V(t(ye.$t("recharge")), 1)],
                              2
                            )),
                            [[Ee, { handler: a(G), wait: 2e3 }]]
                          )
                        : w("v-if", !0),
                    ]))
                  : w("v-if", !0),
                _e(
                  e(
                    "div",
                    lc,
                    [
                      e(
                        "img",
                        { src: a($e)("wallet", "tip"), alt: "" },
                        null,
                        8,
                        oc
                      ),
                      e("div", ic, t(ye.$t("RCTXT3")), 1),
                      a(i)
                        ? w("v-if", !0)
                        : (n(),
                          o(
                            "div",
                            {
                              key: 0,
                              class: "Recharge__content-waitPay__countdown",
                              ref_key: "countdownRef",
                              ref: l,
                            },
                            pc,
                            512
                          )),
                      e(
                        "div",
                        { class: "go_pay", onClick: we },
                        t(ye.$t("RCTXT4")),
                        1
                      ),
                    ],
                    512
                  ),
                  [[Lt, a(_)]]
                ),
                h(
                  be,
                  {
                    show: a(D),
                    "onUpdate:show":
                      ce[12] ||
                      (ce[12] = (de) => (ut(D) ? (D.value = de) : null)),
                    round: "",
                    position: "bottom",
                  },
                  {
                    default: te(() => [
                      h(
                        Re,
                        {
                          "columns-field-names": {
                            text: "bankName",
                            value: "bankCode",
                            children: "children",
                          },
                          columns: a(P),
                          onCancel: ce[11] || (ce[11] = (de) => (D.value = !1)),
                          onConfirm: a(O),
                        },
                        null,
                        8,
                        ["columns", "onConfirm"]
                      ),
                    ]),
                    _: 1,
                  },
                  8,
                  ["show"]
                ),
              ]),
              h(
                he,
                {
                  show: a(F),
                  "onUpdate:show":
                    ce[14] ||
                    (ce[14] = (de) => (ut(F) ? (F.value = de) : null)),
                  "show-confirm-button": !1,
                  width: 327,
                },
                {
                  default: te(() => {
                    var de;
                    return [
                      e("div", _c, [
                        e("div", hc, t(ye.$t("arb1")), 1),
                        e("div", mc, t(ye.$t("arb2")), 1),
                        e(
                          "div",
                          fc,
                          t(
                            ye.$t("arb3", [
                              ((de = a(W)) == null
                                ? void 0
                                : de.withdrawalRewardRatio) || 0,
                            ])
                          ),
                          1
                        ),
                        e("div", wc, [
                          e(
                            "div",
                            {
                              class: "clance",
                              onClick:
                                ce[13] || (ce[13] = (Fe) => (F.value = !1)),
                            },
                            t(ye.$t("cancel")),
                            1
                          ),
                          e(
                            "div",
                            { class: "goBuy", onClick: Me },
                            t(ye.$t("arb4")),
                            1
                          ),
                        ]),
                      ]),
                    ];
                  }),
                  _: 1,
                },
                8,
                ["show"]
              ),
            ],
            64
          )
        );
      };
    },
  });
const gc = ie(yc, [
    ["__scopeId", "data-v-9e03166f"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/components/Wallet/Recharge/RechargeContainer.vue",
    ],
  ]),
  $c = { class: "balanceAssets" },
  kc = { class: "balanceAssets__header" },
  bc = { class: "balanceAssets__header__left" },
  Cc = ["src"],
  Tc = { class: "balanceAssets__main" },
  Ic = ["src"],
  Sc = oe({
    __name: "BalanceAssets",
    setup(y) {
      const l = wt();
      return (v, c) => (
        n(),
        o("div", $c, [
          e("div", kc, [
            e("div", bc, [
              e("img", { src: a($e)("wallet", "balance") }, null, 8, Cc),
              V(" " + t(v.$t("balance")), 1),
            ]),
          ]),
          e("div", Tc, [
            e("p", null, t(a(ve)(a(l).getAmount)), 1),
            e(
              "img",
              {
                src: a(ge)("wallet/recharge", "refresh"),
                alt: "",
                onClick: c[0] || (c[0] = (u) => a(l).resetData()),
              },
              null,
              8,
              Ic
            ),
          ]),
          w(` <div class="balanceAssets__tip">
			<img :src="getIconsPublic('wallet/recharge', 'cip')" alt="" />
		</div> `),
        ])
      );
    },
  });
const Nc = ie(Sc, [
    ["__scopeId", "data-v-98c90f53"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/components/Wallet/BalanceAssets.vue",
    ],
  ]),
  Rc = oe({
    __name: "CountDownTimer",
    props: {
      startTime: { type: String, required: !0 },
      endTime: { type: String, required: !0 },
      className: { type: String, required: !1 },
    },
    setup(y) {
      const l = y,
        v = S(),
        c = S("00:00");
      return (
        Ce(() => {
          let u = l.startTime,
            i = l.endTime,
            p = new Date(u.replace(/-/g, "/")).getTime(),
            _ = new Date(i.replace(/-/g, "/")).getTime(),
            $ = p - _;
          v.value = setInterval(() => {
            ($ -= 1e3),
              (c.value = Vt($, "mm:ss")),
              $ < 0 && (clearInterval(v.value), (c.value = "00:00"));
          }, 1e3);
        }),
        $t(() => {
          clearInterval(v.value);
        }),
        (u, i) => (
          n(),
          o("span", { class: ee([u.className, "count_timer"]) }, t(c.value), 3)
        )
      );
    },
  });
const tn = ie(Rc, [
    ["__scopeId", "data-v-b3f8911c"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/components/Wallet/Recharge/CountDownTimer.vue",
    ],
  ]),
  Dc = (y) => (Oe("data-v-9f5f4114"), (y = y()), Le(), y),
  Ac = { class: "record__main" },
  Uc = { class: "record__main-title" },
  Bc = { key: 1 },
  Pc = ["onClick"],
  Wc = { class: "record__main-info__title flex_between" },
  Oc = { class: "recharge_text" },
  Lc = { class: "flex_between" },
  Mc = ["src"],
  qc = { key: 0, class: "record__main-info__money item flex_between" },
  Vc = { key: 1, class: "record__main-info__money item flex_between" },
  jc = { key: 2, class: "record__main-info__type item flex_between" },
  xc = { key: 3, class: "record__main-info__type item flex_between" },
  Hc = Dc(() => e("span", null, "UTR", -1)),
  Ec = { key: 4, class: "record__main-info__time item flex_between" },
  Fc = { key: 5, class: "record__main-info__time item flex_between" },
  zc = { key: 6, class: "record__main-info__orderNumber item flex_between" },
  Kc = { key: 7, class: "record__main-info__orderNumber item flex_between" },
  Gc = ["onClick"],
  Qc = ["onClick"],
  Yc = oe({
    __name: "RechargeRecord",
    setup(y, { expose: l }) {
      const v = At(),
        {
          store: c,
          historyToDetail: u,
          getRecordList: i,
          RechargeRList: p,
        } = ht(),
        _ = q(() => p.value.length >= 5),
        $ = fe(),
        { goToTictek: b, isCenterServer: s } = Xt({ ServerType: 2 }),
        m = (C) => {
          let A = "";
          switch (C.state) {
            case 0:
              A = "recharge";
              break;
            case 1:
              A = "check";
              break;
            case 2:
              A = "timeout";
              break;
            case 3:
              A = "representation";
              break;
            case 4:
              A = "success";
              break;
            case 5:
              A = "fail";
              break;
            case 6:
              A = "cancel";
              break;
            default:
              A = "#FFB800";
              break;
          }
          return A;
        },
        d = async (C) => {
          u(C.payID || C.category, C.type, C.price, C.state, C.id);
        },
        R = () => {
          v.emit("changeKeepAliveKey"), $.push({ name: "RechargeHistory" });
        };
      return (
        Ce(() => {
          i();
        }),
        l({ getRecordList: i }),
        (C, A) => {
          const N = L("svg-icon");
          return (
            n(),
            o("div", Ac, [
              e("div", Uc, [
                h(N, { name: "historyHead" }),
                e(
                  "span",
                  null,
                  t(
                    a(c).currentPayId === 20
                      ? "C2C" + C.$t("rechargeRecords")
                      : C.$t("rechargeRecords")
                  ),
                  1
                ),
              ]),
              a(p).length < 1
                ? (n(), Te(Bt, { key: 0, class: "mgt40" }))
                : w("v-if", !0),
              a(p).length > 0
                ? (n(),
                  o("div", Bc, [
                    (n(!0),
                    o(
                      ne,
                      null,
                      Ne(
                        a(p),
                        (f) => (
                          n(),
                          o(
                            "div",
                            {
                              class: "record__main-info",
                              key: f.rechargeNumber,
                              onClick: (T) => d(f),
                            },
                            [
                              e("div", Wc, [
                                e("div", Oc, t(C.$t("recharge")), 1),
                                e("div", Lc, [
                                  a(c).currentPayId !== 20
                                    ? (n(),
                                      o(
                                        "div",
                                        {
                                          key: 0,
                                          class: ee({
                                            danger: f.state === 0,
                                            success: f.state === 1,
                                            rechargeFail: f.state === 2,
                                            cancel: f.state === 6,
                                          }),
                                        },
                                        t(
                                          C.$t(
                                            a(vt)(a(qe).RechargeState, f.state)
                                          )
                                        ),
                                        3
                                      ))
                                    : (n(),
                                      o(
                                        "div",
                                        { key: 1, class: ee(m(f)) },
                                        [
                                          V(
                                            t(
                                              a(vt)(
                                                a(qe).RechargeC2CState,
                                                f.state
                                              )
                                            ) + " ",
                                            1
                                          ),
                                          f.state === 1 || f.state === 0
                                            ? (n(),
                                              Te(
                                                tn,
                                                {
                                                  "start-time": f.endTime,
                                                  "end-time": f.serviceTime,
                                                  "class-name": m(f),
                                                  key: f.id,
                                                },
                                                null,
                                                8,
                                                [
                                                  "start-time",
                                                  "end-time",
                                                  "class-name",
                                                ]
                                              ))
                                            : w("v-if", !0),
                                        ],
                                        2
                                      )),
                                  f.state !== 2
                                    ? (n(),
                                      o(
                                        "img",
                                        {
                                          key: 2,
                                          src: a(ge)(
                                            "wallet/recharge",
                                            "left_arrow"
                                          ),
                                          alt: "",
                                        },
                                        null,
                                        8,
                                        Mc
                                      ))
                                    : w("v-if", !0),
                                ]),
                              ]),
                              a(c).currentPayId !== 20
                                ? (n(),
                                  o("div", qc, [
                                    e("span", null, t(C.$t("amount")), 1),
                                    e(
                                      "span",
                                      null,
                                      t(a(ve)(f == null ? void 0 : f.price)),
                                      1
                                    ),
                                  ]))
                                : (n(),
                                  o("div", Vc, [
                                    e("span", null, t(C.$t("amount")), 1),
                                    e(
                                      "span",
                                      null,
                                      t(
                                        a(ve)(
                                          f == null ? void 0 : f.orderAmount
                                        )
                                      ),
                                      1
                                    ),
                                  ])),
                              a(c).currentPayId !== 20
                                ? (n(),
                                  o("div", jc, [
                                    e("span", null, t(C.$t("type")), 1),
                                    e(
                                      "span",
                                      null,
                                      t(f == null ? void 0 : f.payName),
                                      1
                                    ),
                                  ]))
                                : (n(),
                                  o("div", xc, [
                                    Hc,
                                    e("div", null, [
                                      e(
                                        "span",
                                        null,
                                        t(f.transactionNo || "-"),
                                        1
                                      ),
                                      h(
                                        N,
                                        {
                                          name: "copy",
                                          alt: "",
                                          onClick: nt(
                                            (T) => a(De)(f.transactionNo),
                                            ["stop"]
                                          ),
                                        },
                                        null,
                                        8,
                                        ["onClick"]
                                      ),
                                    ]),
                                  ])),
                              a(c).currentPayId !== 20
                                ? (n(),
                                  o("div", Ec, [
                                    e("span", null, t(C.$t("time")), 1),
                                    e("span", null, t(f.addTime), 1),
                                  ]))
                                : (n(),
                                  o("div", Fc, [
                                    e("span", null, t(C.$t("time")), 1),
                                    e("span", null, t(f.createTime), 1),
                                  ])),
                              a(c).currentPayId !== 20
                                ? (n(),
                                  o("div", zc, [
                                    e("span", null, t(C.$t("orderNo")), 1),
                                    e("div", null, [
                                      e(
                                        "span",
                                        null,
                                        t(
                                          f == null ? void 0 : f.rechargeNumber
                                        ),
                                        1
                                      ),
                                      h(
                                        N,
                                        {
                                          name: "copy",
                                          alt: "",
                                          onClick: nt(
                                            (T) => a(De)(f.rechargeNumber),
                                            ["stop"]
                                          ),
                                        },
                                        null,
                                        8,
                                        ["onClick"]
                                      ),
                                    ]),
                                  ]))
                                : (n(),
                                  o("div", Kc, [
                                    e("span", null, t(C.$t("orderNo")), 1),
                                    e("div", null, [
                                      e("span", null, t(f.orderNo), 1),
                                      h(
                                        N,
                                        {
                                          "name-": "copy",
                                          alt: "",
                                          onClick: nt(
                                            (T) => a(De)(f.orderNo),
                                            ["stop"]
                                          ),
                                        },
                                        null,
                                        8,
                                        ["onClick"]
                                      ),
                                    ]),
                                  ])),
                              [0, 2].includes(f.state) && a(s)
                                ? (n(),
                                  o(
                                    "div",
                                    {
                                      key: 8,
                                      class: "report",
                                      onClick: nt(
                                        (T) => a(b)(f, C.isC2C),
                                        ["stop"]
                                      ),
                                    },
                                    t(C.$t("report")),
                                    9,
                                    Gc
                                  ))
                                : w("v-if", !0),
                            ],
                            8,
                            Pc
                          )
                        )
                      ),
                      128
                    )),
                    _.value
                      ? (n(),
                        o(
                          "div",
                          {
                            key: 0,
                            class: "record__main-more",
                            onClick: nt(R, ["stop"]),
                          },
                          t(C.$t("allRecords")),
                          9,
                          Qc
                        ))
                      : w("v-if", !0),
                  ]))
                : w("v-if", !0),
            ])
          );
        }
      );
    },
  });
const Zc = ie(Yc, [
    ["__scopeId", "data-v-9f5f4114"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/components/Wallet/Recharge/RechargeRecord.vue",
    ],
  ]),
  Xc = { class: "Recharge__box" },
  Jc = { class: "Recharge__container" },
  ed = { class: "cancen_model_cnt" },
  td = { class: "promptHeader" },
  ad = { class: "promptContent" },
  nd = { class: "input_item" },
  sd = ["maxlength", "onUpdate:modelValue", "placeholder", "onInput"],
  ld = { key: 0, class: "tip" },
  od = { key: 1, class: "tip" },
  id = { class: "footer_btn" },
  rd = { class: "forbidden_tip" },
  cd = { class: "forbidden1" },
  dd = { class: "forbidden2" },
  ud = { class: "forbidden3" },
  vd = { class: "cancen_model_cnt" },
  pd = oe({
    __name: "index",
    setup(y) {
      const {
          store: l,
          C2CforbiddenShow: v,
          ErrorCount: c,
          RemainingLimitTime: u,
          currentPayId: i,
          validateBankForm: p,
          localBankRecharge: _,
          getRechargeTypeName: $,
          getAmountList: b,
          isFirstPixRecharge: s,
          isArpay: m,
          needPixInfo: d,
          isRsnpay: R,
        } = ht(),
        { isArWalletActive: C } = Ut(),
        A = fe(),
        N = wt(),
        f = At(),
        T = S(!1),
        k = q(() => Ve().getDollarSign),
        I = q(() =>
          m.value || R.value
            ? !C.value || l.rsnInfo.walletActivationStatus === 1
            : !1
        ),
        D = () => {
          f.emit("changeKeepAliveKey"), A.push({ name: "RechargeHistory" });
        };
      function O() {
        var z;
        ((z = A.currentRoute.value.query) == null ? void 0 : z.type) === "Add"
          ? A.go(-2)
          : A.go(-1);
      }
      const K = () => {
          (s.value = !1),
            d.value &&
              A.push({ name: "Withdraw-AddPIX", query: { fromV: "Recharge" } });
        },
        P = () => {
          b(), (T.value = !1);
        };
      return (
        Ce(async () => {
          N.resetData(!0), $();
        }),
        (z, Q) => {
          const G = L("NavBar"),
            F = L("van-dialog");
          return (
            n(),
            o("div", Xc, [
              e("div", Jc, [
                h(
                  G,
                  {
                    class: "white",
                    title: z.$t("recharge"),
                    placeholder: !1,
                    "left-arrow": "",
                    onClickLeft: O,
                  },
                  {
                    right: te(() => [
                      e(
                        "div",
                        { class: "title", onClick: D },
                        t(z.$t("rechargeRecords")),
                        1
                      ),
                    ]),
                    _: 1,
                  },
                  8,
                  ["title"]
                ),
                w(" 余额组件 "),
                h(Nc),
                w(" 支付方式选择菜单 "),
                h(pr),
                w(" 支付方式组件 "),
                h(gc),
                w(` <div
				v-if="!isHaveOrder || isOtherRecharge"
				class="Recharge__container-rechageBtn"
				:class="store.rechargeSubmitBtnStatus ? 'rechage_active' : ''"
				v-throttle-click="{ handler: handleRecharge, wait: 2000 }"
			>
				{{ $t('recharge') }}
			</div> `),
                w(" 充值说明组件 "),
                a(i) && !I.value
                  ? (n(),
                    Te(
                      ta,
                      {
                        key: 0,
                        "show-type": a(i),
                        isShowHead: !0,
                        rechargeInfo: a(l).currentPayType,
                      },
                      null,
                      8,
                      ["show-type", "rechargeInfo"]
                    ))
                  : w("v-if", !0),
                a(i) && !I.value
                  ? (n(),
                    Te(
                      Zc,
                      { ref: "recordRef", payID: a(i), key: a(i) },
                      null,
                      8,
                      ["payID"]
                    ))
                  : w("v-if", !0),
              ]),
              w(" <RechargeUpiSheet /> "),
              h(
                st,
                {
                  show: T.value,
                  "onUpdate:show": Q[0] || (Q[0] = (j) => (T.value = j)),
                  onConfirm: P,
                  "show-cancel-btn": !0,
                  confirmText: "OK",
                  title: z.$t("c2cLapseOfAmount"),
                },
                {
                  content: te(() => [e("div", ed, t(z.$t("c2cPCAAmount")), 1)]),
                  _: 1,
                },
                8,
                ["show", "title"]
              ),
              (a(l).isRechargeInputDialog && a(i) !== 19) ||
              [10, 18].includes(a(i))
                ? (n(),
                  Te(
                    F,
                    {
                      key: 0,
                      show: a(l).rechargeDialogVisible,
                      "onUpdate:show":
                        Q[3] ||
                        (Q[3] = (j) => (a(l).rechargeDialogVisible = j)),
                      "confirm-button-text": z.$t("confirm"),
                    },
                    {
                      footer: te(() => []),
                      default: te(() => [
                        e("div", td, t(z.$t("prompt")), 1),
                        e("div", ad, [
                          (n(!0),
                          o(
                            ne,
                            null,
                            Ne(
                              a(l).bank_local,
                              (j, W) => (
                                n(),
                                o("div", nd, [
                                  e("div", null, t(j.split(",")[0]), 1),
                                  _e(
                                    e(
                                      "input",
                                      {
                                        class: "input_bank",
                                        maxlength: W === 0 ? 50 : 30,
                                        "onUpdate:modelValue": (U) =>
                                          (a(l).bankInfo[j.split(",")[1]] = U),
                                        placeholder: z.$t("requiredFaild"),
                                        onInput: (U) =>
                                          a(p)(
                                            a(l).bankInfo[j.split(",")[1]],
                                            W,
                                            j.split(",")[1]
                                          ),
                                      },
                                      null,
                                      40,
                                      sd
                                    ),
                                    [
                                      [
                                        Pe,
                                        a(l).bankInfo[j.split(",")[1]],
                                        void 0,
                                        { trim: !0 },
                                      ],
                                    ]
                                  ),
                                ])
                              )
                            ),
                            256
                          )),
                          k.value === "৳"
                            ? (n(),
                              o("div", ld, t(z.$t("rechargeBankVailte2")), 1))
                            : (n(),
                              o(
                                "div",
                                od,
                                t(
                                  a(i) === 9 || a(i) === 10
                                    ? z.$t("rechargeBankVailte1")
                                    : z.$t("rechargeBankVailte")
                                ),
                                1
                              )),
                          e("div", id, [
                            e(
                              "div",
                              {
                                onClick:
                                  Q[1] || (Q[1] = (...j) => a(_) && a(_)(...j)),
                              },
                              t(z.$t("confirm")),
                              1
                            ),
                            e(
                              "div",
                              {
                                onClick:
                                  Q[2] ||
                                  (Q[2] = (j) =>
                                    (a(l).rechargeDialogVisible = !1)),
                              },
                              t(z.$t("cancel")),
                              1
                            ),
                          ]),
                        ]),
                      ]),
                      _: 1,
                    },
                    8,
                    ["show", "confirm-button-text"]
                  ))
                : w("v-if", !0),
              h(
                st,
                {
                  show: a(v),
                  "onUpdate:show":
                    Q[4] || (Q[4] = (j) => (ut(v) ? (v.value = j) : null)),
                  title: z.$t("C2Cforbidden", [a(u)]),
                  "img-url": "forbhidden",
                  showCancelBtn: !1,
                  onConfirm: Q[5] || (Q[5] = (j) => (v.value = !1)),
                  "cancel-text": z.$t("close"),
                  "confirm-text": z.$t("sure"),
                },
                {
                  content: te(() => [
                    e("div", rd, t(z.$t("C2Cforbidden1", [a(u)])), 1),
                    e("div", cd, t(z.$t("C2Cforbidden2", [a(c)])), 1),
                    e("div", dd, t(z.$t("C2Cforbidden3", [a(u)])), 1),
                    e("div", ud, t(z.$t("C2Cforbidden4")), 1),
                  ]),
                  _: 1,
                },
                8,
                ["show", "title", "cancel-text", "confirm-text"]
              ),
              h(
                st,
                {
                  show: a(s),
                  "onUpdate:show":
                    Q[6] || (Q[6] = (j) => (ut(s) ? (s.value = j) : null)),
                  onConfirm: Q[7] || (Q[7] = (j) => K()),
                  "show-cancel-btn": !1,
                  confirmText: z.$t("confirm"),
                  cancelText: z.$t("cancel"),
                  title: z.$t("safetyTips"),
                },
                {
                  content: te(() => [e("div", vd, t(z.$t("safetyTips1")), 1)]),
                  _: 1,
                },
                8,
                ["show", "confirmText", "cancelText", "title"]
              ),
            ])
          );
        }
      );
    },
  });
const _d = ie(pd, [
    ["__scopeId", "data-v-36cc3380"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/wallet/Recharge/index.vue",
    ],
  ]),
  E0 = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: _d },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  mt = (y) => (Oe("data-v-845bb16b"), (y = y()), Le(), y),
  hd = { class: "rechargeDetail__container" },
  md = { class: "rechargeDetail__container-header" },
  fd = mt(() => e("span", null, null, -1)),
  wd = mt(() => e("span", null, null, -1)),
  yd = mt(() => e("span", null, null, -1)),
  gd = mt(() => e("span", null, null, -1)),
  $d = mt(() => e("span", null, null, -1)),
  kd = [fd, wd, yd, gd, $d],
  bd = { class: "rechargeDetail__container-main" },
  Cd = { key: 0, class: "rechargeDetail__container-body" },
  Td = { class: "rechargeDetail__container-body__title" },
  Id = { class: "qrcodeCont" },
  Sd = ["src"],
  Nd = { class: "qrcode_item" },
  Rd = { key: 1, class: "rechargeDetail__container-body" },
  Dd = { class: "rechargeDetail__container-body__title" },
  Ad = { key: 0, class: "rechargeDetail__container-body__content" },
  Ud = { key: 0, class: "rechargeDetail__container-body__content" },
  Bd = mt(() => e("h1", null, "SWIFT CODE", -1)),
  Pd = { key: 1, class: "rechargeDetail__container-body__content" },
  Wd = mt(() => e("h1", null, "Routing Number", -1)),
  Od = { key: 2, class: "rechargeDetail__container-body__timestamp" },
  Ld = { key: 2, class: "utr_box" },
  Md = mt(() => e("h1", null, "UTR(UPI Ref.ID)", -1)),
  qd = { key: 0, class: "rechargeDetail__container-buttons" },
  Vd = { key: 1, class: "rechargeDetail__container-buttons" },
  jd = { key: 0 },
  xd = { key: 1 },
  Hd = { class: "actionSheet__content" },
  Ed = { class: "title" },
  Fd = { key: 0, class: "img" },
  zd = { key: 1, class: "img" },
  Kd = { key: 2, class: "img" },
  Gd = mt(() => e("div", { class: "divider" }, null, -1)),
  Qd = { class: "details" },
  Yd = { class: "details" },
  Zd = { class: "details" },
  Xd = { class: "details" },
  Jd = { class: "tipTitle" },
  eu = { class: "tipText" },
  tu = { class: "cancen_model_cnt" },
  au = oe({
    __name: "index",
    setup(y) {
      const l = S(),
        v = S(""),
        c = q(() => Number(I.currentRoute.value.query.currentPayId)),
        u = q(() => Number(I.currentRoute.value.query.payTypeId)),
        i = q(() => {
          var U;
          return Mt((U = s.orderDetail) == null ? void 0 : U.serverTime).format(
            "YYYY-MM-DD HH:mm:ss"
          );
        }),
        p = At(),
        _ = q(() => Ve().getDollarSign),
        {
          rechargeActionSheetShow: $,
          cancelOrderShow: b,
          store: s,
          getLoclBankOrderDetail: m,
          handleFinishOrder: d,
          handlePaste: R,
          handeCancelOrder: C,
          countdownTimeFun: A,
          setCountdownRef: N,
          htmlToImage: f,
          getBankOrderInfo: T,
        } = ht(),
        { t: k } = Ie(),
        I = fe(),
        D = Ve(),
        O = q(() =>
          I.currentRoute.value.query.bankName === "KBZpay"
            ? {
                tit1: k("kbzName"),
                tit2: k("kbzMobile"),
                tit3: k("rechageAmount"),
              }
            : I.currentRoute.value.query.bankName === "WavePay"
            ? {
                tit1: k("waveName"),
                tit2: k("waveMobile"),
                tit3: k("rechageAmount"),
              }
            : {
                tit1: k("rechargeDetailTitle1"),
                tit2: k(c.value === 9 ? "rechargeDetailTitle2" : "account"),
                tit3: k("amount"),
              }
        ),
        K = Be([
          { title: O.value.tit1, value: "", name: "accountName" },
          { title: O.value.tit2, value: "", name: "bankAccountNumber" },
          { title: "IFSC", value: "", name: "ifscCode" },
          { title: O.value.tit3, value: "", name: "amount" },
        ]),
        P = () => {
          p.emit("changeKeepAliveKey"), I.replace({ name: "RechargeHistory" });
        },
        z = S(),
        Q = q(() => Ve().getProjectName === "vn168"),
        G = q(() =>
          c.value === 9
            ? {
                text1: k("accountName"),
                text2: k("bankNumber"),
                text3: k("orderNumber"),
                text4: k("rechageAmount"),
              }
            : u.value === 157
            ? {
                text1: k("kbzName"),
                text2: k("kbzMobile"),
                text3: k("orderNumber"),
                text4: k("rechageAmount"),
              }
            : u.value === 158
            ? {
                text1: k("waveName"),
                text2: k("waveMobile"),
                text3: k("orderNumber"),
                text4: k("rechageAmount"),
              }
            : {
                text1: k("name"),
                text2: k("account"),
                text3: k("orderNumber"),
                text4: k("rechageAmount"),
              }
        ),
        F = async () => {
          s.bankUTR = await R();
        },
        j = () => {
          let U = Number(I.currentRoute.value.query.currentPayId);
          if (
            (!s.bankUTR || s.bankUTR.length < 12) &&
            D.getDollarSign === "₹" &&
            U === 9
          ) {
            re({ message: k("bankUTR"), wordBreak: "break-word" });
            return;
          }
          $.value = !0;
        },
        W = (U) => {
          let E = s.orderDetail ? s.orderDetail[U] : "";
          U === "bankAccountNumber" &&
            (E = E == null ? void 0 : E.replaceAll(" ", "")),
            De(E);
        };
      return (
        Ce(async () => {
          var E, H, M, g, J, Y, le, we;
          N(l.value);
          let U =
            c.value === 10 ? c.value : I.currentRoute.value.query.payTypeId;
          await T(Number(U)),
            await m(
              ((E = s.orderDetail) == null ? void 0 : E.orderNumber) + ""
            ),
            (K[0].value =
              ((H = s.orderDetail) == null ? void 0 : H.accountName) || ""),
            (K[1].value =
              ((M = s.orderDetail) == null ? void 0 : M.bankAccountNumber) ||
              ""),
            D.getDollarSign === "₹" &&
              c.value === 9 &&
              (K[2].value =
                ((g = s.orderDetail) == null ? void 0 : g.ifscCode) || ""),
            (K[3].value =
              ((J = s.orderDetail) == null ? void 0 : J.amount) || ""),
            c.value === 10 &&
              (v.value =
                ((Y = s.orderDetail) == null ? void 0 : Y.bankCardQRCodeUrl) ||
                ""),
            A(
              (le = s.orderDetail) == null ? void 0 : le.serverTime,
              (we = s.orderDetail) == null ? void 0 : we.addTime1,
              () => {
                (s.orderDetail = void 0), (s.isBankOrder = !1), I.back();
              }
            );
        }),
        Wn((U, E, H) => {
          H();
        }),
        (U, E) => {
          var Y, le, we, Me, ye, ce, He, xe;
          const H = L("NavBar"),
            M = L("svg-icon"),
            g = L("van-field"),
            J = L("van-action-sheet");
          return (
            n(),
            o("div", hd, [
              h(
                H,
                {
                  leftArrow: !0,
                  onClickLeft: E[0] || (E[0] = (pe) => a(I).back()),
                  onClickRight: P,
                  class: "main",
                },
                {
                  center: te(() => [V(t(U.$t("recharge")), 1)]),
                  right: te(() => [V(t(U.$t("rechargeRecords")), 1)]),
                  _: 1,
                }
              ),
              e("div", md, [
                e("p", null, t(U.$t("rechargeDetailDesc3")), 1),
                e(
                  "div",
                  {
                    class: "rechargeDetail__container-header__countdown",
                    ref_key: "countdownRef",
                    ref: l,
                  },
                  kd,
                  512
                ),
              ]),
              e("div", bd, [
                [10].includes(c.value)
                  ? (n(),
                    o("div", Cd, [
                      e("div", Td, [
                        e(
                          "h1",
                          null,
                          t(
                            ((Y = a(s).orderDetail) == null
                              ? void 0
                              : Y.bankName) || U.$t("rechargeDetailDesc4")
                          ),
                          1
                        ),
                      ]),
                      e("div", Id, [
                        e("p", null, [
                          V(t(U.$t("rechageAmount")) + " ", 1),
                          e(
                            "span",
                            null,
                            t(
                              ((le = a(s).orderDetail) == null
                                ? void 0
                                : le.amount) || "5,000"
                            ),
                            1
                          ),
                        ]),
                        e("div", null, [
                          e(
                            "img",
                            { class: "qrcode", src: v.value, id: "qrcode" },
                            null,
                            8,
                            Sd
                          ),
                        ]),
                        e(
                          "div",
                          {
                            class: "save_qrcode",
                            onClick: E[1] || (E[1] = (pe) => a(f)("qrcode")),
                          },
                          [
                            V(t(U.$t("saveTheQRCode")) + " ", 1),
                            e(
                              "p",
                              null,
                              "(" + t(U.$t("rechargeQRTip")) + ")",
                              1
                            ),
                          ]
                        ),
                        e("div", Nd, [
                          e("span", null, t(i.value), 1),
                          e("div", null, [
                            e(
                              "span",
                              null,
                              t(
                                (we = a(s).orderDetail) == null
                                  ? void 0
                                  : we.orderNumber
                              ),
                              1
                            ),
                            h(M, {
                              name: "copy",
                              onClick:
                                E[2] ||
                                (E[2] = (pe) => {
                                  var Re;
                                  return a(De)(
                                    (Re = a(s).orderDetail) == null
                                      ? void 0
                                      : Re.orderNumber
                                  );
                                }),
                            }),
                          ]),
                        ]),
                      ]),
                    ]))
                  : (n(),
                    o("div", Rd, [
                      e("div", Dd, [
                        e("h1", null, [
                          u.value == 157
                            ? (n(), Te(M, { key: 0, name: "bankKbz" }))
                            : u.value == 158
                            ? (n(), Te(M, { key: 1, name: "bankWave" }))
                            : (n(), Te(M, { key: 2, name: "bankTitle" })),
                          V(
                            " " +
                              t(
                                ((Me = a(s).orderDetail) == null
                                  ? void 0
                                  : Me.bankName) || U.$t("rechargeDetailDesc4")
                              ),
                            1
                          ),
                        ]),
                      ]),
                      (n(!0),
                      o(
                        ne,
                        null,
                        Ne(
                          K,
                          (pe, Re) => (
                            n(),
                            o("div", { key: Re }, [
                              pe.value
                                ? (n(),
                                  o("div", Ad, [
                                    e("h1", null, t(pe.title), 1),
                                    e("div", null, [
                                      e("span", null, t(pe.value), 1),
                                      h(
                                        M,
                                        {
                                          name: "copy",
                                          onClick: (be) => W(pe.name),
                                        },
                                        null,
                                        8,
                                        ["onClick"]
                                      ),
                                    ]),
                                  ]))
                                : w("v-if", !0),
                            ])
                          )
                        ),
                        128
                      )),
                      _.value === "৳"
                        ? (n(),
                          o("div", Ud, [
                            Bd,
                            e("div", null, [
                              V(
                                t(
                                  (ye = a(s).orderDetail) == null
                                    ? void 0
                                    : ye.extend1
                                ) + " ",
                                1
                              ),
                              h(M, {
                                name: "copy",
                                onClick:
                                  E[3] ||
                                  (E[3] = (pe) => {
                                    var Re;
                                    return a(De)(
                                      (Re = a(s).orderDetail) == null
                                        ? void 0
                                        : Re.extend1
                                    );
                                  }),
                              }),
                            ]),
                          ]))
                        : w("v-if", !0),
                      _.value === "৳"
                        ? (n(),
                          o("div", Pd, [
                            Wd,
                            e("div", null, [
                              V(
                                t(
                                  (ce = a(s).orderDetail) == null
                                    ? void 0
                                    : ce.extend2
                                ) + " ",
                                1
                              ),
                              h(M, {
                                name: "copy",
                                onClick:
                                  E[4] ||
                                  (E[4] = (pe) => {
                                    var Re;
                                    return a(De)(
                                      (Re = a(s).orderDetail) == null
                                        ? void 0
                                        : Re.extend2
                                    );
                                  }),
                              }),
                            ]),
                          ]))
                        : w("v-if", !0),
                      Q.value
                        ? (n(),
                          o("div", Od, [
                            e(
                              "span",
                              null,
                              t(
                                (He = z.value) == null ? void 0 : He.serverTime
                              ),
                              1
                            ),
                            e("span", null, [
                              e(
                                "span",
                                null,
                                t(
                                  (xe = z.value) == null
                                    ? void 0
                                    : xe.orderNumber
                                ),
                                1
                              ),
                              h(M, {
                                name: "copy",
                                onClick:
                                  E[5] ||
                                  (E[5] = (pe) => {
                                    var Re;
                                    return a(De)(
                                      (Re = z.value) == null
                                        ? void 0
                                        : Re.orderNumber
                                    );
                                  }),
                              }),
                            ]),
                          ]))
                        : w("v-if", !0),
                    ])),
                a(D).getDollarSign === "₹" && c.value === 9
                  ? (n(),
                    o("div", Ld, [
                      Md,
                      h(
                        g,
                        {
                          modelValue: a(s).bankUTR,
                          "onUpdate:modelValue":
                            E[6] || (E[6] = (pe) => (a(s).bankUTR = pe)),
                          class: "utr_input",
                          type: "phone",
                          placeholder: U.$t("bankUTR"),
                          maxlength: 12,
                        },
                        {
                          button: te(() => [
                            e(
                              "div",
                              { class: "paste", onClick: F },
                              t(U.$t("paste")),
                              1
                            ),
                          ]),
                          _: 1,
                        },
                        8,
                        ["modelValue", "placeholder"]
                      ),
                    ]))
                  : w("v-if", !0),
                w(" 充值说明组件 "),
                h(ta, { "show-type": c.value, isShowHead: !0 }, null, 8, [
                  "show-type",
                ]),
              ]),
              c.value === 10
                ? (n(),
                  o("div", qd, [
                    e("div", null, [
                      e(
                        "span",
                        { onClick: E[7] || (E[7] = (pe) => (b.value = !0)) },
                        t(U.$t("rechargeDetailDesc5")),
                        1
                      ),
                      e(
                        "span",
                        { onClick: E[8] || (E[8] = (pe) => a(d)()) },
                        t(U.$t("rechargeDetailDesc6")),
                        1
                      ),
                      w(` <span v-else class="disablePayBtn">
					{{ $t('rechargeDetailDesc6') }}
				</span> `),
                    ]),
                  ]))
                : (n(),
                  o("div", Vd, [
                    a($)
                      ? (n(),
                        o("div", xd, [
                          e(
                            "span",
                            {
                              onClick:
                                E[10] || (E[10] = (pe) => ($.value = !1)),
                            },
                            t(U.$t("rechargeDetailDesc7")),
                            1
                          ),
                          e(
                            "span",
                            { onClick: E[11] || (E[11] = (pe) => a(d)()) },
                            t(U.$t("rechargeDetailDesc8")),
                            1
                          ),
                        ]))
                      : (n(),
                        o("div", jd, [
                          e(
                            "span",
                            {
                              onClick: E[9] || (E[9] = (pe) => (b.value = !0)),
                            },
                            t(U.$t("rechargeDetailDesc5")),
                            1
                          ),
                          e(
                            "span",
                            { onClick: j },
                            t(U.$t("rechargeDetailDesc6")),
                            1
                          ),
                        ])),
                  ])),
              h(
                J,
                {
                  show: a($),
                  "onUpdate:show":
                    E[12] || (E[12] = (pe) => (ut($) ? ($.value = pe) : null)),
                  closeable: !1,
                },
                {
                  default: te(() => {
                    var pe, Re, be, he, je, Ee, ke, ze, de;
                    return [
                      e("div", Hd, [
                        e("div", Ed, [
                          u.value == 157
                            ? (n(), o("div", Fd, [h(M, { name: "bankKbz" })]))
                            : u.value == 158
                            ? (n(), o("div", zd, [h(M, { name: "bankWave" })]))
                            : (n(),
                              o("div", Kd, [h(M, { name: "bankTitle" })])),
                          e(
                            "p",
                            null,
                            t(
                              ((pe = a(s).orderDetail) == null
                                ? void 0
                                : pe.bankName) || U.$t("rechargeDetailDesc4")
                            ),
                            1
                          ),
                        ]),
                        Gd,
                        e("div", Qd, [
                          e(
                            "span",
                            null,
                            t((Re = G.value) == null ? void 0 : Re.text1),
                            1
                          ),
                          e(
                            "span",
                            null,
                            t(
                              (be = a(s).orderDetail) == null
                                ? void 0
                                : be.accountName
                            ),
                            1
                          ),
                        ]),
                        e("div", Yd, [
                          e(
                            "span",
                            null,
                            t((he = G.value) == null ? void 0 : he.text2),
                            1
                          ),
                          e(
                            "span",
                            null,
                            t(
                              (je = a(s).orderDetail) == null
                                ? void 0
                                : je.bankAccountNumber
                            ),
                            1
                          ),
                        ]),
                        e("div", Zd, [
                          e(
                            "span",
                            null,
                            t((Ee = G.value) == null ? void 0 : Ee.text3),
                            1
                          ),
                          e(
                            "span",
                            null,
                            t(
                              (ke = a(s).orderDetail) == null
                                ? void 0
                                : ke.orderNumber
                            ),
                            1
                          ),
                        ]),
                        e("div", Xd, [
                          e(
                            "span",
                            null,
                            t((ze = G.value) == null ? void 0 : ze.text4),
                            1
                          ),
                          e(
                            "span",
                            null,
                            t(
                              (de = a(s).orderDetail) == null
                                ? void 0
                                : de.amount
                            ),
                            1
                          ),
                        ]),
                        e("h1", Jd, t(U.$t("rechargeDetailDesc10")), 1),
                        e("p", eu, t(U.$t("rechargeDetailDesc11")), 1),
                      ]),
                    ];
                  }),
                  _: 1,
                },
                8,
                ["show"]
              ),
              h(
                st,
                {
                  show: a(b),
                  "onUpdate:show":
                    E[13] || (E[13] = (pe) => (ut(b) ? (b.value = pe) : null)),
                  onConfirm:
                    E[14] ||
                    (E[14] = (pe) => {
                      var Re;
                      return a(C)(
                        (Re = a(s).orderDetail) == null
                          ? void 0
                          : Re.orderNumber
                      );
                    }),
                  "show-cancel-btn": !0,
                  confirmText: U.$t("confirmCancel"),
                  cancelText: U.$t("cancel"),
                  title: U.$t("cancelDeal"),
                },
                {
                  content: te(() => [e("div", tu, t(U.$t("orderDesc2")), 1)]),
                  _: 1,
                },
                8,
                ["show", "confirmText", "cancelText", "title"]
              ),
            ])
          );
        }
      );
    },
  });
const nu = ie(au, [
    ["__scopeId", "data-v-845bb16b"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/wallet/RechargeDetail/index.vue",
    ],
  ]),
  F0 = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: nu },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  su = (y) => (Oe("data-v-f851bd18"), (y = y()), Le(), y),
  lu = { class: "rechargeh__container" },
  ou = { class: "rechargeh__header_box" },
  iu = ["src"],
  ru = { key: 0, class: "state_box" },
  cu = { class: "query_select" },
  du = { class: "ar-searchbar__selector" },
  uu = { class: "ar-searchbar__selector-default" },
  vu = { class: "rechargeh__container-content" },
  pu = ["onClick"],
  _u = { class: "rechargeh__container-content__item-header" },
  hu = { class: "recharge_tit" },
  mu = { key: 0, class: "rechargeh__container-content__item-body" },
  fu = { class: "price" },
  wu = su(() => e("span", null, "UTR", -1)),
  yu = { class: "order" },
  gu = { key: 1, class: "rechargeh__container-content__item-body" },
  $u = { class: "price" },
  ku = { class: "order" },
  bu = ["onClick"],
  Cu = oe({
    __name: "index",
    setup(y) {
      const { t: l } = Ie(),
        {
          store: v,
          getRechargeTypeName: c,
          currentPayId: u,
          historyToDetail: i,
        } = ht();
      (v.currentPayId = 0), c(!0);
      const p = fe();
      function _() {
        p.currentRoute.value.query.type
          ? p.replace({ name: "Recharge" })
          : p.back();
      }
      const { goToTictek: $, isCenterServer: b } = Xt({ ServerType: 2 }),
        s = S(!1),
        m = S(l("all")),
        d = S(!1),
        R = S(!1),
        C = S(1),
        A = S(),
        N = Be({
          startDate: "",
          endDate: "",
          state: -1,
          payId: -1,
          payTypeId: -1,
        }),
        f = q(() => {
          if (!T.value) return qe.RechargeState;
          let W = [{ key: l("all"), value: -1 }],
            U = qe.RechargeC2CState;
          return C.value === 1
            ? W.concat(U.slice(0, 4))
            : W.concat(U.slice(4, 7));
        }),
        T = q(() => {
          var W;
          return (
            ((W = v.rechargeType[v.currentMenu]) == null ? void 0 : W.payID) ===
              20 || !1
          );
        }),
        k = (W) => {
          W !== C.value &&
            ((m.value = l("all")),
            (N.state = -1),
            (C.value = W),
            (N.type = W),
            P.value.resetRefresh());
        },
        I = async ({ selectedOptions: W }) => {
          (s.value = !1),
            (m.value = W[0].key),
            (N.state = W[0].value),
            P.value.resetRefresh();
        };
      function D() {
        (s.value = !0), (d.value = !0);
      }
      async function O() {
        let W =
          A.value.endDateValue !== "" ? `${A.value.endDateValue} 23:59:59` : "";
        (N.startDate = Mt(A.value.startDateValue).format(
          "YYYY-MM-DD HH:mm:ss"
        )),
          (N.endDate = Mt(W).format("YYYY-MM-DD HH:mm:ss")),
          P.value.resetRefresh();
      }
      const K = S([]),
        P = S(),
        z = q(() =>
          v.currentMenu === 0 || !T.value
            ? (N.category && delete N.category, N)
            : { ...N }
        ),
        Q = (W) => {},
        G = async (W) => {
          i(W.payID || W.category, W.type, W.price, W.state, W.id);
        },
        F = q(() => (T.value ? qa : Va)),
        j = (W) => {
          let U = "";
          switch (W.state) {
            case 0:
              U = "recharge";
              break;
            case 1:
              u.value !== 20 ? (U = "success") : (U = "check");
              break;
            case 2:
              u.value !== 20 ? (U = "fail") : (U = "timeout");
              break;
            case 3:
              U = "representation";
              break;
            case 4:
              U = "success";
              break;
            case 5:
              U = "fail";
              break;
            case 6:
              U = "cancel";
              break;
            case 7:
              U = "timeout";
              break;
            default:
              U = "#FFB800";
              break;
          }
          return U;
        };
      return (
        Ge(
          () => v.currentMenu,
          async () => {
            v.currentMenu === 0 && (v.currentPayId = 0),
              (m.value = l("all")),
              (N.state = -1),
              (R.value = !1),
              T.value
                ? ((N.type = 1),
                  (N.category = -1),
                  delete N.payTypeId,
                  delete N.payId)
                : (delete N.type,
                  (N.payId = v.rechargeType[v.currentMenu].payID),
                  (N.payTypeId = v.rechargeType[v.currentMenu].payTypeID)),
              await P.value.resetRefresh();
          }
        ),
        (W, U) => {
          const E = L("NavBar"),
            H = L("svg-icon"),
            M = L("van-icon"),
            g = L("van-picker"),
            J = L("van-popup"),
            Y = L("van-divider");
          return (
            n(),
            o("div", lu, [
              h(
                E,
                {
                  class: "white",
                  title: W.$t("rechargeRecords"),
                  "left-arrow": "",
                  onClickLeft: _,
                },
                null,
                8,
                ["title"]
              ),
              e("div", ou, [
                h(
                  Ls,
                  {
                    list: a(v).rechargeType,
                    "is-auto-load": !0,
                    active: a(v).currentMenu,
                    "onUpdate:active":
                      U[0] || (U[0] = (le) => (a(v).currentMenu = le)),
                    tabClassName: "tabs",
                    activeClassName: "tab_active",
                    ref: "tabRefs",
                    tabItemClassName: "funtab_item",
                  },
                  {
                    default: te(({ item: le, index: we }) => [
                      e(
                        "div",
                        {
                          class: ee([
                            "tab_item",
                            { tab_active: we === a(v).currentMenu },
                          ]),
                        },
                        [
                          le.payID == -1
                            ? (n(), Te(H, { key: 0, name: "all" }))
                            : (n(),
                              o(
                                "img",
                                {
                                  key: 1,
                                  src:
                                    a(v).currentMenu === we
                                      ? le.payNameUrl2
                                      : le.payNameUrl,
                                  alt: "",
                                },
                                null,
                                8,
                                iu
                              )),
                          e("span", null, t(le.typeName), 1),
                        ],
                        2
                      ),
                    ]),
                    _: 1,
                  },
                  8,
                  ["list", "active"]
                ),
                T.value
                  ? (n(),
                    o("div", ru, [
                      e(
                        "div",
                        {
                          class: ee([
                            "state_item",
                            { state_item_active: C.value === 1 },
                          ]),
                          onClick: U[1] || (U[1] = (le) => k(1)),
                        },
                        t(W.$t("inTransaction")),
                        3
                      ),
                      e(
                        "div",
                        {
                          class: ee([
                            "state_item",
                            { state_item_active: C.value === 2 },
                          ]),
                          onClick: U[2] || (U[2] = (le) => k(2)),
                        },
                        t(W.$t("completed")),
                        3
                      ),
                    ]))
                  : w("v-if", !0),
                e("div", cu, [
                  e("div", du, [
                    e(
                      "div",
                      { onClick: D, class: ee({ selectorA: !d.value }) },
                      [
                        e("span", uu, t(m.value), 1),
                        h(M, { name: "arrow-down" }),
                      ],
                      2
                    ),
                  ]),
                  w("日期选择组件"),
                  h(
                    Ka,
                    { ref_key: "calendar", ref: A, onConfirm: O },
                    null,
                    512
                  ),
                ]),
              ]),
              h(
                J,
                {
                  show: s.value,
                  "onUpdate:show": U[4] || (U[4] = (le) => (s.value = le)),
                  round: "",
                  position: "bottom",
                },
                {
                  default: te(() => [
                    h(
                      g,
                      {
                        "columns-field-names": {
                          text: "key",
                          value: "value",
                          children: "children",
                        },
                        columns: f.value,
                        onCancel: U[3] || (U[3] = (le) => (s.value = !1)),
                        onConfirm: I,
                      },
                      null,
                      8,
                      ["columns"]
                    ),
                  ]),
                  _: 1,
                },
                8,
                ["show"]
              ),
              h(
                wa,
                {
                  list: K.value,
                  "onUpdate:list": U[5] || (U[5] = (le) => (K.value = le)),
                  "page-query": z.value,
                  "onUpdate:pageQuery": U[6] || (U[6] = (le) => (z.value = le)),
                  api: F.value,
                  distance: 100,
                  ref_key: "listRef",
                  ref: P,
                  onPageChange: Q,
                  isAutoLoad: !0,
                },
                {
                  content: te(() => [
                    e("div", vu, [
                      (n(!0),
                      o(
                        ne,
                        null,
                        Ne(
                          K.value,
                          (le, we) => (
                            n(),
                            o(
                              "div",
                              {
                                class: "rechargeh__container-content__item",
                                key: we,
                                onClick: nt((Me) => G(le), ["stop"]),
                              },
                              [
                                e("div", _u, [
                                  e("span", hu, t(W.$t("recharge")), 1),
                                  e(
                                    "div",
                                    { class: ee(["recharge_right", j(le)]) },
                                    t(
                                      a(vt)(
                                        T.value
                                          ? a(qe).RechargeC2CState
                                          : a(qe).RechargeState,
                                        le.state
                                      )
                                    ),
                                    3
                                  ),
                                ]),
                                h(Y, { class: "divier" }),
                                T.value
                                  ? (n(),
                                    o("div", mu, [
                                      e("div", null, [
                                        e("span", null, t(W.$t("amount")), 1),
                                        e(
                                          "span",
                                          fu,
                                          t(a(ve)(le.orderAmount)),
                                          1
                                        ),
                                      ]),
                                      e("div", null, [
                                        wu,
                                        e(
                                          "span",
                                          null,
                                          t(le.transactionNo || "-"),
                                          1
                                        ),
                                      ]),
                                      e("div", null, [
                                        e("span", null, t(W.$t("time")), 1),
                                        e("span", null, t(le.createTime), 1),
                                      ]),
                                      e("div", null, [
                                        e("span", null, t(W.$t("orderNo")), 1),
                                        e("div", yu, [
                                          e("span", null, t(le.orderNo), 1),
                                          h(
                                            H,
                                            {
                                              name: "copy",
                                              onClick: nt(
                                                (Me) => a(De)(le.orderNo),
                                                ["stop"]
                                              ),
                                            },
                                            null,
                                            8,
                                            ["onClick"]
                                          ),
                                        ]),
                                      ]),
                                    ]))
                                  : (n(),
                                    o("div", gu, [
                                      e("div", null, [
                                        e("span", null, t(W.$t("amount")), 1),
                                        e("span", $u, t(a(ve)(le.price)), 1),
                                      ]),
                                      e("div", null, [
                                        e("span", null, t(W.$t("type")), 1),
                                        e(
                                          "span",
                                          null,
                                          t(le == null ? void 0 : le.payName),
                                          1
                                        ),
                                      ]),
                                      e("div", null, [
                                        e("span", null, t(W.$t("time")), 1),
                                        e("span", null, t(le.addTime), 1),
                                      ]),
                                      e("div", null, [
                                        e("span", null, t(W.$t("orderNo")), 1),
                                        e("div", ku, [
                                          e(
                                            "span",
                                            null,
                                            t(le.rechargeNumber),
                                            1
                                          ),
                                          h(
                                            H,
                                            {
                                              name: "copy",
                                              onClick: nt(
                                                (Me) =>
                                                  a(De)(le.rechargeNumber),
                                                ["stop"]
                                              ),
                                            },
                                            null,
                                            8,
                                            ["onClick"]
                                          ),
                                        ]),
                                      ]),
                                    ])),
                                [0, 2].includes(le.state) && a(b)
                                  ? (n(),
                                    o(
                                      "div",
                                      {
                                        key: 2,
                                        class: "report",
                                        onClick: nt(
                                          (Me) => a($)(le, T.value),
                                          ["stop"]
                                        ),
                                      },
                                      t(W.$t("report")),
                                      9,
                                      bu
                                    ))
                                  : w("v-if", !0),
                              ],
                              8,
                              pu
                            )
                          )
                        ),
                        128
                      )),
                    ]),
                  ]),
                  _: 1,
                },
                8,
                ["list", "page-query", "api"]
              ),
            ])
          );
        }
      );
    },
  });
const Tu = ie(Cu, [
    ["__scopeId", "data-v-f851bd18"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/wallet/RechargeHistory/index.vue",
    ],
  ]),
  z0 = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: Tu },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  Iu = (y) => (Oe("data-v-a876fc5b"), (y = y()), Le(), y),
  Su = { class: "RechargeUsdt__container" },
  Nu = { class: "RechargeUsdt__container__content" },
  Ru = { class: "RechargeUsdt__container__content-qrCode" },
  Du = ["src"],
  Au = { class: "tip" },
  Uu = ["src"],
  Bu = { class: "RechargeUsdt__container__content-info" },
  Pu = { class: "label" },
  Wu = { class: "address" },
  Ou = { class: "RechargeUsdt__container__content-info" },
  Lu = { class: "label" },
  Mu = { class: "address" },
  qu = { class: "RechargeUsdt__container__content-info" },
  Vu = { class: "label" },
  ju = { class: "RechargeUsdt__container-popup__wrap" },
  xu = { class: "title" },
  Hu = { class: "tip" },
  Eu = { class: "list" },
  Fu = { class: "item" },
  zu = ["src"],
  Ku = Iu(() => e("span", null, "Tron(TRC20)", -1)),
  Gu = { class: "item" },
  Qu = oe({
    __name: "index",
    setup(y) {
      const l = fe(),
        { t: v } = Ie(),
        c = S(!1),
        u = S(""),
        {
          store: i,
          submitUsdtRecharge: p,
          getLocalUsdtInfo: _,
          handlePaste: $,
          createQrCode: b,
          getUsdtOrderInfo: s,
          handleUpdateUsdtOrder: m,
        } = ht(),
        d = S(""),
        R = S(null),
        C = (T) => T.replace(/[\u4e00-\u9fa5\s]/g, "");
      Ce(async () => {
        var I, D, O, K, P;
        if ((await s(), !sessionStorage.getItem("usdtInfo") && !i.isUsdtOrder))
          (R.value = _.value),
            R.value &&
              sessionStorage.setItem("usdtInfo", JSON.stringify(R.value));
        else {
          let z = sessionStorage.getItem("usdtInfo"),
            Q = JSON.parse(z || "{}");
          R.value = Q;
        }
        let T =
            ((I = R.value) == null ? void 0 : I.coding) ||
            ((D = i.usdtOrderInfo) == null ? void 0 : D.rechargeAddress),
          k = "";
        T &&
          (k = await b(
            ((O = R.value) == null ? void 0 : O.coding) ||
              ((K = i.usdtOrderInfo) == null ? void 0 : K.rechargeAddress)
          )),
          i.isUsdtOrder &&
            (d.value =
              (P = i.usdtOrderInfo) == null ? void 0 : P.transferOutAddress),
          (u.value = k + "");
      });
      const A = async () => {
        var k, I, D, O, K, P, z, Q;
        if (!d.value) {
          re(v("enterUsdtAddress"));
          return;
        }
        if (i.isUsdtOrder) {
          let G = {
            usdtId: (k = i.usdtOrderInfo) == null ? void 0 : k.usdtId,
            usdtType: (I = i.usdtOrderInfo) == null ? void 0 : I.usdtType,
            rechargeAddress:
              (D = i.usdtOrderInfo) == null ? void 0 : D.rechargeAddress,
            transferOutAddress: d.value,
            amount: Number((O = i.usdtOrderInfo) == null ? void 0 : O.amount),
            orderNo: (K = i.usdtOrderInfo) == null ? void 0 : K.orderNumber,
          };
          await m(G);
          return;
        }
        let T = {
          usdtId: (P = R.value) == null ? void 0 : P.usdtID,
          amount: Number(l.currentRoute.value.query.amount),
          usdtType: (z = R.value) == null ? void 0 : z.usdtType,
          rechargeAddress: (Q = R.value) == null ? void 0 : Q.coding,
          transferOutAddress: d.value,
        };
        await p(T);
      };
      qt(() => {
        sessionStorage.removeItem("usdtInfo");
      });
      const N = async () => {
        d.value = await $();
      };
      function f() {
        l.go(-1);
      }
      return (T, k) => {
        var P, z, Q, G;
        const I = L("NavBar"),
          D = L("svg-icon"),
          O = L("van-field"),
          K = L("van-popup");
        return (
          n(),
          o("div", Su, [
            h(
              I,
              {
                title: T.$t("rechargeUSDT"),
                placeholder: !1,
                "left-arrow": "",
                onClickLeft: f,
              },
              null,
              8,
              ["title"]
            ),
            e("div", Nu, [
              e("div", Ru, [
                e("img", { src: u.value, alt: "" }, null, 8, Du),
                e("div", Au, t(T.$t("rechargeUsdtDesc1")), 1),
                e(
                  "img",
                  {
                    src: a($e)("wallet", "recharge_usdt"),
                    alt: "",
                    class: "usdt_bg",
                  },
                  null,
                  8,
                  Uu
                ),
              ]),
              e("div", Bu, [
                e("div", Pu, [
                  h(D, { name: "usdt4" }),
                  e("span", null, t(T.$t("rechargeUsdtDesc2")), 1),
                ]),
                e("div", Wu, [
                  e(
                    "span",
                    null,
                    t(
                      ((P = R.value) == null ? void 0 : P.coding) ||
                        ((z = a(i).usdtOrderInfo) == null
                          ? void 0
                          : z.rechargeAddress)
                    ),
                    1
                  ),
                  h(D, {
                    name: "copy",
                    onClick:
                      k[0] ||
                      (k[0] = (F) => {
                        var j;
                        return a(De)((j = R.value) == null ? void 0 : j.coding);
                      }),
                  }),
                ]),
              ]),
              e("div", Ou, [
                e("div", Lu, [
                  h(D, { name: "usdt4" }),
                  e("span", null, t(T.$t("rechargeUsdtDesc3")), 1),
                ]),
                e("div", Mu, [
                  e(
                    "span",
                    null,
                    t(
                      ((Q = R.value) == null ? void 0 : Q.usdtName) ||
                        ((G = a(i).usdtOrderInfo) == null ? void 0 : G.bankName)
                    ),
                    1
                  ),
                  w(
                    ` <img :src="getIcons('wallet/recharge', 'mainChain')" alt="" @click="showPicker = true" /> `
                  ),
                ]),
              ]),
              e("div", qu, [
                e("div", Vu, [e("span", null, t(T.$t("transferAddress")), 1)]),
                h(
                  O,
                  {
                    modelValue: d.value,
                    "onUpdate:modelValue":
                      k[2] || (k[2] = (F) => (d.value = F)),
                    modelModifiers: { trim: !0 },
                    class: "address_input",
                    placeholder: T.$t("enterUsdtAddress"),
                    maxlength: 40,
                    formatter: C,
                  },
                  {
                    button: te(() => [
                      e(
                        "div",
                        {
                          class: "paste",
                          onClick: k[1] || (k[1] = (F) => N()),
                        },
                        t(T.$t("paste")),
                        1
                      ),
                    ]),
                    _: 1,
                  },
                  8,
                  ["modelValue", "placeholder"]
                ),
              ]),
              h(ta, { "show-type": 19, isShowHead: !0 }),
              e(
                "div",
                {
                  class: "RechargeUsdt__container-rechageBtn rechage_active",
                  onClick: A,
                },
                t(T.$t("finishRechargeUsdt")),
                1
              ),
            ]),
            h(
              K,
              {
                show: c.value,
                "onUpdate:show": k[3] || (k[3] = (F) => (c.value = F)),
                round: "",
                position: "bottom",
              },
              {
                default: te(() => [
                  e("div", ju, [
                    e("div", xu, t(T.$t("rechargeUsdtDesc4")), 1),
                    e("div", Hu, t(T.$t("rechargeUsdtDesc5")), 1),
                    e("div", Eu, [
                      e("div", Fu, [
                        e(
                          "img",
                          {
                            src: a(ge)("wallet/recharge", "mainChain"),
                            alt: "",
                          },
                          null,
                          8,
                          zu
                        ),
                        Ku,
                      ]),
                      e("div", Gu, [
                        h(D, { name: "usdt4", class: "icon" }),
                        e("span", null, t(T.$t("rechargeUsdtDesc6")), 1),
                      ]),
                    ]),
                  ]),
                ]),
                _: 1,
              },
              8,
              ["show"]
            ),
          ])
        );
      };
    },
  });
const Yu = ie(Qu, [
    ["__scopeId", "data-v-a876fc5b"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/wallet/RechargeUsdt/index.vue",
    ],
  ]),
  K0 = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: Yu },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  Zu = { class: "transRecord__container" },
  Xu = { style: { height: "65px" } },
  Ju = { class: "ar" },
  ev = { class: "ar-searchbar" },
  tv = { class: "transRecord__container-content" },
  av = { class: "transRecord__container-content__card" },
  nv = { class: "transRecord__container-content__card-top" },
  sv = { class: "transRecord__container-content__card-mid" },
  lv = { class: "line" },
  ov = { class: "left" },
  iv = { class: "right" },
  rv = { class: "line" },
  cv = { class: "left" },
  dv = { class: "right" },
  uv = { class: "line" },
  vv = { class: "left" },
  pv = { class: "transRecord__container-content__card-bot" },
  _v = ["onUpdate:modelValue"],
  hv = oe({
    __name: "index",
    setup(y) {
      const { t: l } = Ie(),
        v = fe();
      function c() {
        v.back();
      }
      const u = S([]),
        i = S([]),
        p = S(),
        _ = Be({ date: "", type: -1 }),
        $ = S(!1),
        b = S(""),
        s = S(!1),
        m = async ({ selectedOptions: F }) => {
          ($.value = !1),
            (b.value = F[0].typeName),
            (_.type = F[0].type),
            p.value.resetRefresh();
        };
      function d() {
        ($.value = !0), (s.value = !0);
      }
      const { key: R, value: C } = ps(),
        A = S(C),
        { minDate: N, maxDate: f } = _s(0),
        T = S(!1),
        k = ({ selectedOptions: F }) => {
          T.value = !1;
        },
        I = async ({ selectedOptions: F }) => {
          (T.value = !1),
            (_.date = `${A.value[0]}-${A.value[1]}-${A.value[2]} 00:00:00`),
            p.value.resetRefresh();
        },
        D = ({ selectedOptions: F }) => {},
        O = (F, j) => j;
      async function K() {
        const F = await ae(hs());
        F &&
          ((u.value = F.data.typeList.map(
            (j) => ((j.typeName = l(`code${j.typeNameCode}`)), j)
          )),
          u.value.unshift({ type: -1, typeName: l("all") }),
          (b.value = u.value[0].typeName));
      }
      let P = [8e3, 8005, 8018, 8021, 8023, 8100],
        z = [
          8001, 8002, 8003, 8004, 8006, 8007, 8008, 8009, 8010, 8011, 8012,
          8013, 8014, 8015, 8016, 8017, 8019, 8020, 8022, 8024, 8029, 8030,
          8031, 8101, 8102, 8103, 8104, 8105, 8107,
        ];
      const Q = (F) => {
        (i.value = F),
          (i.value = i.value.map((j) => {
            j.typeName = l(`code${j.typeNameCode}`);
            let W;
            return (
              P.includes(j.typeNameCode * 1)
                ? (W = "red")
                : z.includes(j.typeNameCode * 1) && (W = "green"),
              { ...j, typeColor: W }
            );
          }));
      };
      function G(F) {
        return [109].includes(F)
          ? "red"
          : [111, 112, 110, 108, 114].includes(F)
          ? "green"
          : "";
      }
      return (
        Ce(async () => {
          await K();
        }),
        (F, j) => {
          const W = L("NavBar"),
            U = L("ArSelect"),
            E = L("van-picker"),
            H = L("van-popup"),
            M = L("van-date-picker");
          return (
            n(),
            o("div", Zu, [
              h(
                W,
                {
                  title: F.$t("transactionrecord"),
                  "left-arrow": "",
                  onClickLeft: c,
                },
                null,
                8,
                ["title"]
              ),
              e("div", Xu, [
                e("div", Ju, [
                  e("div", ev, [
                    h(U, { onClickSelect: d, selectName: b.value }, null, 8, [
                      "selectName",
                    ]),
                    h(
                      U,
                      {
                        onClickSelect: j[0] || (j[0] = (g) => (T.value = !0)),
                        selectName: _.date || F.$t("pickDate"),
                      },
                      null,
                      8,
                      ["selectName"]
                    ),
                  ]),
                ]),
              ]),
              w(" 配合弹窗层使用 "),
              h(
                H,
                {
                  show: $.value,
                  "onUpdate:show": j[2] || (j[2] = (g) => ($.value = g)),
                  round: "",
                  position: "bottom",
                },
                {
                  default: te(() => [
                    h(
                      E,
                      {
                        "columns-field-names": {
                          text: "typeName",
                          value: "type",
                          children: "children",
                        },
                        columns: u.value,
                        onCancel: j[1] || (j[1] = (g) => ($.value = !1)),
                        onConfirm: m,
                      },
                      null,
                      8,
                      ["columns"]
                    ),
                  ]),
                  _: 1,
                },
                8,
                ["show"]
              ),
              w(" 日期选择 "),
              h(
                H,
                {
                  show: T.value,
                  "onUpdate:show": j[4] || (j[4] = (g) => (T.value = g)),
                  round: "",
                  position: "bottom",
                },
                {
                  default: te(() => [
                    h(
                      M,
                      {
                        modelValue: A.value,
                        "onUpdate:modelValue":
                          j[3] || (j[3] = (g) => (A.value = g)),
                        title: F.$t("pickDate"),
                        onCancel: k,
                        onConfirm: I,
                        filter: O,
                        onChange: D,
                        "min-date": a(N),
                        "max-date": a(f),
                      },
                      null,
                      8,
                      ["modelValue", "title", "min-date", "max-date"]
                    ),
                  ]),
                  _: 1,
                },
                8,
                ["show"]
              ),
              h(
                wa,
                {
                  distance: 100,
                  api: a(fs),
                  list: i.value,
                  "onUpdate:list": [j[5] || (j[5] = (g) => (i.value = g)), Q],
                  ref_key: "listRef",
                  ref: p,
                  pageQuery: _,
                  "onUpdate:pageQuery": j[6] || (j[6] = (g) => (_ = g)),
                },
                {
                  content: te(() => [
                    e("div", tv, [
                      (n(!0),
                      o(
                        ne,
                        null,
                        Ne(
                          i.value,
                          (g, J) => (
                            n(),
                            o(
                              "div",
                              {
                                class: "transRecord__container-content__item",
                                key: J,
                              },
                              [
                                e("div", av, [
                                  e("div", nv, [
                                    e("h3", null, t(g.typeName), 1),
                                  ]),
                                  e("div", sv, [
                                    e("div", lv, [
                                      e("div", ov, t(F.$t("detail")), 1),
                                      e(
                                        "div",
                                        iv,
                                        t(a(ms)(u.value, g.type)),
                                        1
                                      ),
                                    ]),
                                    e("div", rv, [
                                      e("div", cv, t(F.$t("time")), 1),
                                      e("div", dv, t(g.addTime), 1),
                                    ]),
                                    e("div", uv, [
                                      e("div", vv, t(F.$t("amount")), 1),
                                      e(
                                        "div",
                                        {
                                          class: ee(["right", g.typeColor]),
                                          style: ua(`color:${G(g.type)}`),
                                        },
                                        t(a(ve)(g.amount)),
                                        7
                                      ),
                                    ]),
                                  ]),
                                  e("div", pv, [
                                    _e(
                                      e(
                                        "textarea",
                                        {
                                          class: "textarea",
                                          name: "remark",
                                          cols: "30",
                                          rows: "10",
                                          readonly: !0,
                                          "onUpdate:modelValue": (Y) =>
                                            (g.remark = Y),
                                        },
                                        null,
                                        8,
                                        _v
                                      ),
                                      [[Pe, g.remark]]
                                    ),
                                  ]),
                                ]),
                              ]
                            )
                          )
                        ),
                        128
                      )),
                    ]),
                  ]),
                  _: 1,
                },
                8,
                ["api", "list", "pageQuery"]
              ),
            ])
          );
        }
      );
    },
  });
const mv = ie(hv, [
    ["__scopeId", "data-v-2565e76d"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/wallet/TransAction/index.vue",
    ],
  ]),
  G0 = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: mv },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  fv = { class: "balanceAssets" },
  wv = { class: "balanceAssets__header" },
  yv = { class: "balanceAssets__header__left" },
  gv = ["src"],
  $v = { class: "balanceAssets__main" },
  kv = ["src"],
  bv = oe({
    __name: "BalanceAssetsW",
    props: {
      data_NewSetWithdrawal: { type: null, required: !0 },
      withdrawalsrule: { type: null, required: !0 },
    },
    setup(y) {
      const l = y,
        { t: v } = Ie(),
        { setLoading: c } = et(),
        u = Pa(l, "withdrawalsrule");
      async function i() {
        c(!0);
        const p = await ae(yt({ withdrawid: l.data_NewSetWithdrawal.type }));
        p &&
          ((u.value.amount = p.data.withdrawalsrule.amount),
          Ze(v("refreshSuccess"))),
          c(!1);
      }
      return (p, _) => (
        n(),
        o("div", fv, [
          e("div", wv, [
            e("div", yv, [
              e("img", { src: a($e)("wallet", "balance") }, null, 8, gv),
              w(" 可用余额 "),
              V(" " + t(p.$t("vailableBalance")), 1),
            ]),
          ]),
          e("div", $v, [
            e("p", null, t(a(ve)(u.value.amount)), 1),
            e(
              "img",
              { src: a(ge)("wallet/recharge", "refresh"), alt: "", onClick: i },
              null,
              8,
              kv
            ),
          ]),
        ])
      );
    },
  });
const Cv = ie(bv, [
    ["__scopeId", "data-v-0879c174"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/components/Wallet/Withdraw/BalanceAssetsW.vue",
    ],
  ]),
  Tv = { class: "rechargeh__container" },
  Iv = { class: "rechargeh__container-head" },
  Sv = { class: "rechargeh__container-content" },
  Nv = { class: "rechargeh__container-content__item-header ar-1px-b" },
  Rv = { class: "rechargeh__container-content__item-body" },
  Dv = { class: "rechargeh__container-footer" },
  Av = oe({
    __name: "WithdrawHistory",
    setup(y, { expose: l }) {
      const v = fe(),
        { setLoading: c } = et(),
        u = S([]),
        i = Be({
          pageNo: 1,
          pageSize: 5,
          startDate: "",
          endDate: "",
          state: -1,
          type: -1,
        });
      function p() {
        v.push({ name: "WithdrawHistory" });
      }
      async function _() {
        c(!0);
        const $ = await ae(ws(i));
        $ && (u.value = $.data.list), c(!1);
      }
      return (
        Ce(async () => {
          await _();
        }),
        l({ getWithdrawLog: _ }),
        ($, b) => {
          const s = L("svg-icon");
          return (
            n(),
            o("div", Tv, [
              e("div", Iv, [
                h(s, { name: "historyHead" }),
                e("h1", null, t($.$t("whTitle5")), 1),
              ]),
              e("div", Sv, [
                u.value.length > 0
                  ? (n(!0),
                    o(
                      ne,
                      { key: 0 },
                      Ne(
                        u.value,
                        (m, d) => (
                          n(),
                          o(
                            "div",
                            {
                              class: "rechargeh__container-content__item",
                              key: d,
                            },
                            [
                              w(
                                ' <div class="rechargeh__container-content__item-header ar-1px-b" @click="onToDetail(item.state)"> '
                              ),
                              e("div", Nv, [
                                e("span", null, t($.$t("withdraw")), 1),
                                e(
                                  "span",
                                  {
                                    class: ee({
                                      stateR: m.state === 0,
                                      stateG: m.state === 1,
                                    }),
                                  },
                                  [
                                    V(
                                      t(a(vt)(a(qe).WithdrawState, m.state)) +
                                        " ",
                                      1
                                    ),
                                    w(' <van-icon name="arrow" /> '),
                                  ],
                                  2
                                ),
                              ]),
                              e("div", Rv, [
                                e("div", null, [
                                  e("span", null, t($.$t("amount")), 1),
                                  e("span", null, t(a(ve)(m.price)), 1),
                                ]),
                                e("div", null, [
                                  e("span", null, t($.$t("type")), 1),
                                  e("span", null, t(m.withdrawName), 1),
                                ]),
                                e("div", null, [
                                  e("span", null, t($.$t("time")), 1),
                                  e("span", null, t(m.addTime), 1),
                                ]),
                                e("div", null, [
                                  e("span", null, t($.$t("orderNo")), 1),
                                  e("span", null, t(m.withdrawNumber), 1),
                                  h(
                                    s,
                                    {
                                      onClick: (R) =>
                                        a(De)(m.withdrawNumber.toString()),
                                      name: "copy",
                                    },
                                    null,
                                    8,
                                    ["onClick"]
                                  ),
                                ]),
                              ]),
                            ]
                          )
                        )
                      ),
                      128
                    ))
                  : (n(), Te(Bt, { key: 1 })),
              ]),
              e("div", Dv, [
                e("button", { onClick: p }, t($.$t("allRecords")), 1),
              ]),
            ])
          );
        }
      );
    },
  });
const _a = ie(Av, [
    ["__scopeId", "data-v-30972a14"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/components/Wallet/Withdraw/WithdrawHistory.vue",
    ],
  ]),
  Uv = { class: "withdrawWay" },
  Bv = ["src"],
  Pv = ["src"],
  Wv = ["src"],
  Ov = ["src"],
  Lv = ["src"],
  Mv = ["src"],
  qv = ["onClick"],
  Vv = ["src"],
  jv = ["src"],
  xv = oe({
    __name: "withdrawalTypes",
    props: {
      data_NewSetWithdrawal: { type: null, required: !0 },
      withdrawalTypeslist: { type: Array, required: !0 },
      c2cAward: { type: Number, required: !0 },
    },
    emits: ["onSelectWithdrawalType"],
    setup(y, { emit: l }) {
      const v = y,
        c = q(() => v.withdrawalTypeslist.find((_) => _.withdrawID == 20)),
        u = q(() => v.withdrawalTypeslist.find((_) => _.withdrawID == 21)),
        i = q(() => v.withdrawalTypeslist.find((_) => _.withdrawID == 22));
      function p(_) {
        l("onSelectWithdrawalType", _);
      }
      return (_, $) => (
        n(),
        o("div", Uv, [
          c.value
            ? (n(),
              o(
                "div",
                {
                  key: 0,
                  class: ee([
                    "c2c",
                    { active: _.data_NewSetWithdrawal.type == 20 },
                  ]),
                  onClick: $[0] || ($[0] = (b) => p({ withdrawID: 20 })),
                },
                [
                  _.data_NewSetWithdrawal.type != c.value.withdrawID
                    ? (n(),
                      o(
                        "img",
                        { key: 0, src: c.value.withBeforeImgUrl },
                        null,
                        8,
                        Bv
                      ))
                    : (n(),
                      o(
                        "img",
                        { key: 1, src: c.value.withAfterImgUrl },
                        null,
                        8,
                        Pv
                      )),
                  e("div", null, [
                    e("div", null, t(c.value.name), 1),
                    _.c2cAward > 0
                      ? (n(),
                        o(
                          ne,
                          { key: 0 },
                          [
                            V(
                              t(
                                _.$t("c2cEGReward", [
                                  _.c2cAward ? a(fa)(_.c2cAward, 100) : 0,
                                ])
                              ),
                              1
                            ),
                          ],
                          64
                        ))
                      : w("v-if", !0),
                  ]),
                ],
                2
              ))
            : w("v-if", !0),
          u.value
            ? (n(),
              o(
                "div",
                {
                  key: 1,
                  class: ee([
                    "c2c Ar",
                    { active: _.data_NewSetWithdrawal.type == 21 },
                  ]),
                  onClick: $[1] || ($[1] = (b) => p({ withdrawID: 21 })),
                },
                [
                  _.data_NewSetWithdrawal.type != u.value.withdrawID
                    ? (n(),
                      o(
                        "img",
                        { key: 0, src: u.value.withBeforeImgUrl },
                        null,
                        8,
                        Wv
                      ))
                    : (n(),
                      o(
                        "img",
                        { key: 1, src: u.value.withAfterImgUrl },
                        null,
                        8,
                        Ov
                      )),
                  e("div", null, [
                    e("div", null, t(u.value.name), 1),
                    e("p", null, t(_.$t("withdrawTip5")), 1),
                  ]),
                ],
                2
              ))
            : w("v-if", !0),
          i.value
            ? (n(),
              o(
                "div",
                {
                  key: 2,
                  class: ee([
                    "c2c Ar",
                    { active: _.data_NewSetWithdrawal.type == 22 },
                  ]),
                  onClick: $[2] || ($[2] = (b) => p({ withdrawID: 22 })),
                },
                [
                  _.data_NewSetWithdrawal.type != i.value.withdrawID
                    ? (n(),
                      o(
                        "img",
                        { key: 0, src: i.value.withBeforeImgUrl },
                        null,
                        8,
                        Lv
                      ))
                    : (n(),
                      o(
                        "img",
                        { key: 1, src: i.value.withAfterImgUrl },
                        null,
                        8,
                        Mv
                      )),
                  e("div", null, [e("div", null, t(i.value.name), 1)]),
                ],
                2
              ))
            : w("v-if", !0),
          (n(!0),
          o(
            ne,
            null,
            Ne(
              _.withdrawalTypeslist,
              (b) => (
                n(),
                o(
                  ne,
                  { key: b.withdrawID },
                  [
                    [20, 21, 22].includes(b.withdrawID)
                      ? w("v-if", !0)
                      : (n(),
                        o(
                          "div",
                          {
                            key: 0,
                            class: ee({
                              select:
                                _.data_NewSetWithdrawal.type == b.withdrawID,
                            }),
                            onClick: (s) => p(b),
                          },
                          [
                            e("div", null, [
                              _.data_NewSetWithdrawal.type != b.withdrawID
                                ? (n(),
                                  o(
                                    "img",
                                    { key: 0, src: b.withBeforeImgUrl },
                                    null,
                                    8,
                                    Vv
                                  ))
                                : (n(),
                                  o(
                                    "img",
                                    { key: 1, src: b.withAfterImgUrl },
                                    null,
                                    8,
                                    jv
                                  )),
                            ]),
                            e("span", null, t(b.name), 1),
                          ],
                          10,
                          qv
                        )),
                  ],
                  64
                )
              )
            ),
            128
          )),
        ])
      );
    },
  });
const Hv = ie(xv, [
    ["__scopeId", "data-v-9bae072d"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/components/Wallet/Withdraw/withdrawalTypes.vue",
    ],
  ]),
  Ev = { class: "explain" },
  Fv = { class: "input" },
  zv = { class: "place-div" },
  Kv = ["placeholder"],
  Gv = { key: 0, class: "verify" },
  Qv = { class: "balance bank" },
  Yv = { class: "yellow" },
  Zv = ["value"],
  Xv = { class: "rightD" },
  Jv = { class: "yellow" },
  ep = { class: "explain usdt" },
  tp = { class: "head" },
  ap = ["src"],
  np = { key: 0 },
  sp = { key: 1 },
  lp = { class: "input" },
  op = { class: "place-div" },
  ip = ["placeholder"],
  rp = { key: 0, class: "verify" },
  cp = { key: 1, class: "verify" },
  dp = { key: 2, class: "input" },
  up = ["placeholder"],
  vp = { class: "place-div" },
  pp = { class: "place-icon" },
  _p = ["src"],
  hp = { class: "balance usdt" },
  mp = { class: "yellow" },
  fp = ["value"],
  wp = oe({
    __name: "withdrawField",
    props: {
      data_NewSetWithdrawal: { type: null, required: !0 },
      withdrawalsrule: { type: null, required: !0 },
    },
    setup(y, { expose: l }) {
      const v = y,
        { t: c } = Ie(),
        u = q(() => Ve().getDollarSign),
        i = S(0),
        p = q({
          get() {
            return i.value != 0 ? i.value : "";
          },
          set(I) {
            i.value = I;
          },
        }),
        _ = Pa(v, "data_NewSetWithdrawal"),
        $ = q({
          get() {
            return _.value.amount != 0 ? _.value.amount : "";
          },
          set(I) {
            _.value.amount = I;
          },
        }),
        b = q(
          () =>
            _.value.amount != 0 &&
            (_.value.amount > v.withdrawalsrule.canWithdrawAmount ||
              _.value.amount > v.withdrawalsrule.maxPrice ||
              _.value.amount < v.withdrawalsrule.minPrice ||
              v.withdrawalsrule.amountofCode > 0)
        ),
        s = q(() => {
          if (_.value.amount != 0) {
            if (v.withdrawalsrule.amountofCode > 0) return c("code128");
            if (_.value.amount > v.withdrawalsrule.canWithdrawAmount)
              return c("cashBalanceInsufficient");
            if (
              _.value.amount > v.withdrawalsrule.maxPrice ||
              _.value.amount < v.withdrawalsrule.minPrice
            )
              return c("wordWithdrawal", [
                ve(v.withdrawalsrule.minPrice),
                ve(v.withdrawalsrule.maxPrice),
              ]);
          }
        }),
        m = q(
          () =>
            _.value.type === 3 &&
            _.value.amount != 0 &&
            Number(_.value.amount) < 10
        );
      function d(I) {
        I.keyCode != 46 &&
          (I.keyCode < 48 || I.keyCode > 57) &&
          (I.returnValue = !1);
      }
      function R(I) {
        (I.keyCode < 48 || I.keyCode > 57) && (I.returnValue = !1);
      }
      function C() {
        (_.value.amount = Number(
          _.value.amount
            .toString()
            .replace(/[^\d.]/g, "")
            .replace(/^\./g, "")
            .replace(/\.{2,}/g, ".")
            .replace(".", "$#$")
            .replace(/\./g, "")
            .replace("$#$", ".")
        )),
          _.value.amount.toString().length > 11 &&
            (_.value.amount = Number(_.value.amount.toString().slice(0, 11)));
      }
      function A() {
        (_.value.amount = Math.floor(v.withdrawalsrule.canWithdrawAmount)),
          _.value.type === 3 && f();
      }
      function N() {
        i.value = Math.floor(i.value);
      }
      function f() {
        if (
          ((_.value.amount = Number(
            _.value.amount
              .toString()
              .replace(/[^\d.]/g, "")
              .replace(/\.{2,}/g, ".")
              .replace(".", "$#$")
              .replace(/\./g, "")
              .replace("$#$", ".")
              .replace(/^(\-)*(\d+)\.(\d\d).*$/, "$1$2.$3")
              .replace(/^\./g, "")
          )),
          _.value.amount.toString().length > 11 &&
            (_.value.amount = Number(_.value.amount.toString().slice(0, 11))),
          _.value.amount > 0)
        ) {
          let I = Number(_.value.amount) / v.withdrawalsrule.uRate;
          i.value = Math.floor(I * 100) / 100;
        } else i.value = 0;
      }
      function T() {
        if (
          (i.value.toString().length > 11 &&
            (i.value = Number(i.value.toString().slice(0, 11))),
          i.value > 0)
        ) {
          let I = i.value * v.withdrawalsrule.uRate;
          _.value.amount = Math.floor(Math.floor(I * 100) / 100);
        } else _.value.amount = 0;
      }
      const k = q(() => {
        if (!_.value.amount) return 0;
        const {
          withMinPrice: I = 0,
          withMaxPrice: D = 0,
          fee: O,
        } = v.withdrawalsrule;
        return O > 0 && I <= _.value.amount && _.value.amount <= D
          ? _.value.amount - _.value.amount * O
          : _.value.amount;
      });
      return (
        l({ usdtCount: i, data: _, showValidate: b, showValidateUB: m }),
        (I, D) => (
          n(),
          o(
            ne,
            null,
            [
              _e(
                e(
                  "div",
                  Ev,
                  [
                    e("div", Fv, [
                      e("div", zv, t(u.value), 1),
                      _e(
                        e(
                          "input",
                          {
                            placeholder: I.$t("enterAmount"),
                            onInput: D[0] || (D[0] = (O) => C()),
                            class: "inp",
                            "onUpdate:modelValue":
                              D[1] || (D[1] = (O) => ($.value = O)),
                            onKeypress: D[2] || (D[2] = (O) => d(O)),
                          },
                          null,
                          40,
                          Kv
                        ),
                        [[Pe, $.value]]
                      ),
                    ]),
                    b.value
                      ? (n(), o("div", Gv, t(s.value), 1))
                      : w("v-if", !0),
                    e("div", Qv, [
                      e("div", null, [
                        e("span", null, [
                          V(t(I.$t("wfDesc1")) + " ", 1),
                          e(
                            "h6",
                            Yv,
                            t(a(ve)(I.withdrawalsrule.canWithdrawAmount || 0)),
                            1
                          ),
                        ]),
                        e(
                          "input",
                          { type: "button", value: I.$t("all"), onClick: A },
                          null,
                          8,
                          Zv
                        ),
                      ]),
                      e("div", null, [
                        e("span", null, t(I.$t("wfDesc2")), 1),
                        e("div", Xv, [e("span", Jv, t(a(ve)(k.value)), 1)]),
                      ]),
                    ]),
                  ],
                  512
                ),
                [[Lt, [1, 2, 6, 8, 5].includes(_.value.type)]]
              ),
              _e(
                e(
                  "div",
                  ep,
                  [
                    e("div", tp, [
                      e(
                        "img",
                        {
                          src: a($e)(
                            "wallet/withdrawType",
                            String(_.value.type)
                          ),
                        },
                        null,
                        8,
                        ap
                      ),
                      _.value.type == 3
                        ? (n(), o("h1", np, t(I.$t("selectUSDTNum")), 1))
                        : w("v-if", !0),
                      _.value.type == 10
                        ? (n(), o("h1", sp, t(I.$t("selectUSDTAmount")), 1))
                        : w("v-if", !0),
                    ]),
                    e("div", lp, [
                      e("div", op, t(u.value), 1),
                      _e(
                        e(
                          "input",
                          {
                            type: "number",
                            placeholder: I.$t("enterWithdrawAmount"),
                            onInput: f,
                            class: "inp",
                            "onUpdate:modelValue":
                              D[3] || (D[3] = (O) => ($.value = O)),
                            onKeypress: D[4] || (D[4] = (O) => R(O)),
                          },
                          null,
                          40,
                          ip
                        ),
                        [[Pe, $.value]]
                      ),
                    ]),
                    b.value
                      ? (n(), o("div", rp, t(s.value), 1))
                      : w("v-if", !0),
                    m.value
                      ? (n(), o("div", cp, t(I.$t("wfDesc4")), 1))
                      : w("v-if", !0),
                    [3].includes(_.value.type)
                      ? (n(),
                        o("div", dp, [
                          _e(
                            e(
                              "input",
                              {
                                type: "number",
                                placeholder: I.$t("enterUSDTAmount"),
                                onInput: T,
                                class: "inp",
                                "onUpdate:modelValue":
                                  D[5] || (D[5] = (O) => (p.value = O)),
                                onKeypress: D[6] || (D[6] = (O) => R(O)),
                                onFocus: N,
                              },
                              null,
                              40,
                              up
                            ),
                            [[Pe, p.value]]
                          ),
                          e("div", vp, [
                            e("div", pp, [
                              e(
                                "img",
                                { src: a($e)("wallet/withdrawType", "3") },
                                null,
                                8,
                                _p
                              ),
                            ]),
                          ]),
                        ]))
                      : w("v-if", !0),
                    e("div", hp, [
                      e("div", null, [
                        e("span", null, [
                          V(t(I.$t("wfDesc5")) + " ", 1),
                          e(
                            "h6",
                            mp,
                            t(a(ve)(I.withdrawalsrule.canWithdrawAmount || 0)),
                            1
                          ),
                        ]),
                        e(
                          "input",
                          { type: "button", value: I.$t("all"), onClick: A },
                          null,
                          8,
                          fp
                        ),
                      ]),
                    ]),
                  ],
                  512
                ),
                [[Lt, [3, 10].includes(_.value.type)]]
              ),
            ],
            64
          )
        )
      );
    },
  });
const yp = ie(wp, [
    ["__scopeId", "data-v-cb5583fe"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/components/Wallet/Withdraw/withdrawField.vue",
    ],
  ]),
  gp = { key: 0, class: "addWithdrawType" },
  $p = ["src"],
  kp = { key: 0, class: "addWithdrawType-text" },
  bp = oe({
    __name: "AddWithdrawType",
    props: {
      isShowhintTextO: { type: Boolean, required: !1, default: !1 },
      hintTextO: { type: String, required: !1, default: "" },
      type: { type: null, required: !1, default: "" },
    },
    setup(y) {
      const l = y,
        v = fe(),
        c = pt(),
        { t: u } = Ie(),
        i = wt(),
        p = u("addAddr");
      let _ = u("paymentMethodRequired");
      const { getSelfCustomerServiceLink: $ } = Xt({ ServerType: 2 }),
        b = q(() => !([3, 10].includes(l.type) && i.getADDUSTD == 0)),
        s = () => {
          $("addUSTD");
        };
      function m() {
        const R = {
          1: "Withdraw-AddBankCard",
          2: "Withdraw-AddUpi",
          3: "Withdraw-AddUSDT",
          4: "Withdraw-AddType4",
          5: "Withdraw-AddPIX",
          6: "Withdraw-AddWave",
          8: "Withdraw-AddKbz",
          10: "Withdraw-AddUSDT",
        };
        v.replace({ name: R[l.type], query: { fromV: c.name } });
      }
      const d = q(
        () =>
          ({
            1: u("titleAddBankCard"),
            2: u("addUpi"),
            3: u("addAddr"),
            4: u("addWallet"),
            5: u("upiAddPaymentMethod"),
            6: u("addWaveType"),
            8: u("upiAddPaymentMethod"),
            10: u("addAddr"),
          }[l.type])
      );
      return (R, C) => {
        const A = L("svg-icon");
        return b.value
          ? (n(),
            o("div", gp, [
              e("div", { class: "addWithdrawType-top", onClick: m }, [
                e("img", { src: a(ge)("wallet/withdraw", "add") }, null, 8, $p),
                e("span", null, t(d.value || a(p)), 1),
              ]),
              R.isShowhintTextO
                ? (n(), o("div", kp, t(R.hintTextO || a(_)), 1))
                : w("v-if", !0),
            ]))
          : (n(),
            o("div", { key: 1, class: "canNotAdd", onClick: s }, [
              h(A, { name: "customer_b", class: "forgetbg" }),
              V(" " + t(R.$t("contactServicer") + R.$t("titleAddUSDTAddr")), 1),
            ]));
      };
    },
  });
const aa = ie(bp, [
    ["__scopeId", "data-v-ef5c8333"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/components/Wallet/Withdraw/AddWithdrawType.vue",
    ],
  ]),
  Cp = { class: "Recharge__container-intro" },
  Tp = { class: "br" },
  Ip = ["innerHTML"],
  Sp = { class: "red" },
  Np = { class: "red" },
  Rp = { class: "red" },
  Dp = { key: 0 },
  Ap = ["innerHTML"],
  Up = { key: 0 },
  Bp = ["innerHTML"],
  Pp = ["innerHTML"],
  Wp = ["innerHTML"],
  Op = ["innerHTML"],
  Lp = ["innerHTML"],
  Mp = ["innerHTML"],
  qp = oe({
    __name: "InstructionsW",
    props: {
      withdrawalsrule: { type: null, required: !0 },
      withdrawType: { type: null, required: !1 },
      award: { type: null, required: !1 },
      name: { type: null, required: !1 },
    },
    setup(y) {
      return (l, v) => {
        var c, u, i, p, _, $, b, s, m, d, R, C;
        return (
          n(),
          o("div", Cp, [
            e("div", Tp, [
              l.withdrawType == 21
                ? (n(),
                  o(
                    ne,
                    { key: 0 },
                    [
                      e("p", null, t(l.$t("arWTip1", [l.name])), 1),
                      e("p", null, t(l.$t("arWTip2", [l.name])), 1),
                    ],
                    64
                  ))
                : w("v-if", !0),
              [1, 2, 3, 4, 5, 6, 8, 10, 20, 21].includes(l.withdrawType)
                ? (n(),
                  o(
                    ne,
                    { key: 1 },
                    [
                      e(
                        "p",
                        {
                          innerHTML: l.$t("instructionDes", [
                            a(ve)(
                              (c = l.withdrawalsrule) == null
                                ? void 0
                                : c.amountofCode
                            ),
                          ]),
                        },
                        null,
                        8,
                        Ip
                      ),
                      e("p", null, [
                        V(t(l.$t("instructionTxt6")) + " ", 1),
                        e(
                          "span",
                          Sp,
                          t(
                            (u = l.withdrawalsrule) == null
                              ? void 0
                              : u.startTime
                          ) +
                            "-" +
                            t(
                              (i = l.withdrawalsrule) == null
                                ? void 0
                                : i.endTime
                            ),
                          1
                        ),
                      ]),
                      e("p", null, [
                        V(t(l.$t("instructionTxt7")), 1),
                        e(
                          "span",
                          Np,
                          t(
                            (p = l.withdrawalsrule) == null
                              ? void 0
                              : p.withdrawRemainingCount
                          ),
                          1
                        ),
                      ]),
                      e("p", null, [
                        V(t(l.$t("instructionTxt8")) + " ", 1),
                        e(
                          "span",
                          Rp,
                          t(
                            a(ve)(
                              (_ = l.withdrawalsrule) == null
                                ? void 0
                                : _.minPrice
                            )
                          ) +
                            "-" +
                            t(
                              a(ve)(
                                ($ = l.withdrawalsrule) == null
                                  ? void 0
                                  : $.maxPrice
                              )
                            ),
                          1
                        ),
                      ]),
                    ],
                    64
                  ))
                : w("v-if", !0),
              [3, 10].includes(l.withdrawType)
                ? (n(),
                  o(
                    ne,
                    { key: 2 },
                    [
                      e("p", null, t(l.$t("instructionTxt10")), 1),
                      e("p", null, t(l.$t("instructionTxt11")), 1),
                    ],
                    64
                  ))
                : w("v-if", !0),
              l.withdrawType == 4
                ? (n(),
                  o(
                    ne,
                    { key: 3 },
                    [
                      Number(l.award)
                        ? (n(),
                          o("div", Dp, [
                            e(
                              "p",
                              {
                                innerHTML: l.$t("c2cFTip1", [
                                  l.name,
                                  l.award * 100 || 0,
                                ]),
                              },
                              null,
                              8,
                              Ap
                            ),
                          ]))
                        : w("v-if", !0),
                    ],
                    64
                  ))
                : w("v-if", !0),
              l.withdrawType == 20
                ? (n(),
                  o(
                    ne,
                    { key: 4 },
                    [
                      Number(l.award)
                        ? (n(),
                          o("div", Up, [
                            e(
                              "p",
                              {
                                innerHTML: l.$t("c2cFTip1", [
                                  l.name,
                                  l.award * 100 || 0,
                                ]),
                              },
                              null,
                              8,
                              Bp
                            ),
                          ]))
                        : w("v-if", !0),
                      e("div", null, [
                        e("p", { innerHTML: l.$t("c2cFTip4") }, null, 8, Pp),
                      ]),
                      e("div", null, [
                        e(
                          "p",
                          {
                            innerHTML: l.$t("c2cFTip2", [
                              ((b = l.withdrawalsrule) == null
                                ? void 0
                                : b.c2cUnitAmount) || 100,
                            ]),
                          },
                          null,
                          8,
                          Wp
                        ),
                      ]),
                      e("div", null, [
                        e("p", { innerHTML: l.$t("c2cFTip3") }, null, 8, Op),
                      ]),
                    ],
                    64
                  ))
                : w("v-if", !0),
              l.withdrawType != 21
                ? (n(),
                  o(
                    ne,
                    { key: 5 },
                    [
                      (s = l.withdrawalsrule) != null && s.fee
                        ? (n(),
                          o(
                            ne,
                            { key: 0 },
                            [
                              ((m = l.withdrawalsrule) == null
                                ? void 0
                                : m.withMinPrice) +
                              ((d = l.withdrawalsrule) == null
                                ? void 0
                                : d.withMaxPrice)
                                ? (n(),
                                  o(
                                    "p",
                                    {
                                      key: 0,
                                      innerHTML: l.$t("sxf", [
                                        a(ve)(
                                          (R = l.withdrawalsrule) == null
                                            ? void 0
                                            : R.withMinPrice
                                        ),
                                        a(ve)(
                                          (C = l.withdrawalsrule) == null
                                            ? void 0
                                            : C.withMaxPrice
                                        ),
                                      ]),
                                    },
                                    null,
                                    8,
                                    Lp
                                  ))
                                : w("v-if", !0),
                              e(
                                "p",
                                {
                                  innerHTML: l.$t("sxf1", [
                                    Math.floor(
                                      (l.withdrawalsrule.fee * 1e4) / 100
                                    ).toFixed(2),
                                  ]),
                                },
                                null,
                                8,
                                Mp
                              ),
                            ],
                            64
                          ))
                        : w("v-if", !0),
                      e("p", null, t(l.$t("withdrwsTip5")), 1),
                      e("p", null, t(l.$t("withdrwsTip6")), 1),
                    ],
                    64
                  ))
                : w("v-if", !0),
            ]),
          ])
        );
      };
    },
  });
const na = ie(qp, [
    ["__scopeId", "data-v-76eb7f31"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/components/Wallet/Withdraw/InstructionsW.vue",
    ],
  ]),
  gt = (y) => (Oe("data-v-391308ac"), (y = y()), Le(), y),
  Vp = { class: "c2cConfirm" },
  jp = gt(() =>
    e(
      "p",
      null,
      [V("*You must click "), e("span", null, "【Confirm Receipt】")],
      -1
    )
  ),
  xp = gt(() =>
    e(
      "p",
      null,
      "*After receiving the transfer, go to order details and click 【Confirm Receipt】to receive the reward.",
      -1
    )
  ),
  Hp = gt(() =>
    e("h6", null, [V("How to "), e("span", null, "【Confirm Receipt】")], -1)
  ),
  Ep = { class: "imgBox" },
  Fp = { class: "box" },
  zp = gt(() =>
    e("div", null, [e("h6", null, "01、"), V("Open my withdrawal record")], -1)
  ),
  Kp = { class: "box" },
  Gp = gt(() => e("div", null, "02、Select New-UPI Click Order", -1)),
  Qp = { class: "box" },
  Yp = gt(() => e("div", null, "03、Click to Money received", -1)),
  Zp = { class: "box" },
  Xp = gt(() => e("div", null, "04、Complete the order and get rewards", -1)),
  Jp = gt(() => e("span", null, "[Money received]", -1)),
  e_ = oe({
    __name: "c2cConfirm",
    props: { showC2c: { type: Boolean, default: !1, required: !0 } },
    emits: ["update:showC2c"],
    setup(y, { emit: l }) {
      const v = y,
        { showC2c: c } = Wa(v, l),
        u = S(!1);
      function i() {
        if (!u.value)
          return re({
            message: "Please read the process and check the box to agree",
            wordBreak: "break-word",
          });
        localStorage.setItem("isC2cCheck", "1"), (c.value = !1);
      }
      return (
        Ce(() => {
          localStorage.getItem("isC2cCheck") != null &&
            (u.value = localStorage.getItem("isC2cCheck") == "1");
        }),
        (p, _) => {
          const $ = L("van-checkbox"),
            b = rt("lazy");
          return (
            n(),
            o("div", Vp, [
              jp,
              xp,
              Hp,
              e("div", Ep, [
                e("div", Fp, [
                  zp,
                  _e(e("img", null, null, 512), [
                    [b, a($e)("wallet/withdraw/c2c", "1")],
                  ]),
                ]),
                e("div", Kp, [
                  Gp,
                  _e(e("img", null, null, 512), [
                    [b, a($e)("wallet/withdraw/c2c", "2")],
                  ]),
                ]),
                e("div", Qp, [
                  Yp,
                  _e(e("img", null, null, 512), [
                    [b, a($e)("wallet/withdraw/c2c", "3")],
                  ]),
                ]),
                e("div", Zp, [
                  Xp,
                  _e(e("img", null, null, 512), [
                    [b, a($e)("wallet/withdraw/c2c", "4")],
                  ]),
                ]),
              ]),
              h(
                $,
                {
                  modelValue: u.value,
                  "onUpdate:modelValue": _[0] || (_[0] = (s) => (u.value = s)),
                },
                {
                  default: te(() => [
                    V(
                      "I already understand the process and agree to come back and click "
                    ),
                    Jp,
                  ]),
                  _: 1,
                },
                8,
                ["modelValue"]
              ),
              e(
                "div",
                { class: ee(["btn", { active: u.value }]), onClick: i },
                "confirm",
                2
              ),
            ])
          );
        }
      );
    },
  });
const t_ = ie(e_, [
    ["__scopeId", "data-v-391308ac"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/components/Wallet/Withdraw/c2cConfirm.vue",
    ],
  ]),
  a_ = { class: "c2cWithdraw__C" },
  n_ = { class: "c2cWithdraw__C-input" },
  s_ = { class: "place-div" },
  l_ = { class: "unit" },
  o_ = { key: 0, class: "verify" },
  i_ = { class: "can-withdraw" },
  r_ = { class: "c2cWithdraw__C-tip" },
  c_ = { class: "c2cWithdraw__C-tip-l" },
  d_ = { class: "c2cWithdraw__C-tip-r" },
  u_ = { class: "c2cWithdraw__T" },
  v_ = { class: "c2cWithdraw__T-h" },
  p_ = 20,
  __ = oe({
    __name: "c2cField",
    props: {
      c2crule: { type: null, required: !0 },
      c2cAward: { type: null, required: !0 },
      c2cName: { type: String, required: !0 },
    },
    emits: ["setc2cAmount"],
    setup(y, { emit: l }) {
      const v = y,
        { t: c } = Ie(),
        u = S(0),
        i = q(() => Ve().getDollarSign),
        p = q(() =>
          Number(u.value)
            ? Number(u.value) * (v.c2crule.c2cUnitAmount || 100)
            : 0
        ),
        _ = q(() => p.value * v.c2cAward),
        $ = () => {
          const m = Math.floor(v.c2crule.canWithdrawAmount / 100),
            d = Math.floor(v.c2crule.maxPrice / 100);
          u.value = m > d ? d : m;
        },
        b = (m) => {
          l("setc2cAmount", m * (v.c2crule.c2cUnitAmount || 100));
        },
        s = q(() => {
          if (p.value != 0) {
            if (p.value > v.c2crule.canWithdrawAmount)
              return c("cashBalanceInsufficient");
            if (p.value > v.c2crule.maxPrice || p.value < v.c2crule.minPrice)
              return c("wordWithdrawal", [
                ve(v.c2crule.minPrice),
                ve(v.c2crule.maxPrice),
              ]);
          }
          return "";
        });
      return (
        Ce(() => {}),
        (m, d) => {
          var A;
          const R = L("van-field"),
            C = L("svg-icon");
          return (
            n(),
            o(
              ne,
              null,
              [
                e("div", a_, [
                  e("div", n_, [
                    e("div", s_, t(i.value), 1),
                    h(
                      R,
                      {
                        modelValue: u.value,
                        "onUpdate:modelValue": [
                          d[0] || (d[0] = (N) => (u.value = N)),
                          b,
                        ],
                        modelModifiers: { number: !0 },
                        type: "digit",
                        placeholder: m.$t("plsEnterQuantity"),
                        class: "amount-input",
                      },
                      null,
                      8,
                      ["modelValue", "placeholder"]
                    ),
                    e(
                      "div",
                      l_,
                      t(
                        ((A = m.c2crule.c2cUnitAmount) == null
                          ? void 0
                          : A.toString().substring(1)) || "00"
                      ),
                      1
                    ),
                  ]),
                  s.value ? (n(), o("div", o_, t(s.value), 1)) : w("v-if", !0),
                  e("div", i_, [
                    V(
                      t(m.$t("wfDesc1")) +
                        t(a(ve)(m.c2crule.canWithdrawAmount || 0)) +
                        " ",
                      1
                    ),
                    e("div", { onClick: $ }, t(m.$t("all")), 1),
                  ]),
                  e("div", r_, [
                    e("div", c_, [
                      e("div", null, t(m.$t("wfDesc2")), 1),
                      e("div", null, t(m.$t("savedForYou")), 1),
                    ]),
                    e("div", d_, [
                      e("div", null, t(a(ve)(p.value)), 1),
                      e("div", null, t(a(ve)(_.value)), 1),
                    ]),
                  ]),
                  ha(m.$slots, "default", {}, void 0, !0),
                ]),
                e("div", u_, [
                  e("div", v_, [
                    h(C, { name: "shuoming" }),
                    V(" " + t(m.$t("withdrawalInstructions")), 1),
                  ]),
                  h(
                    na,
                    {
                      withdrawType: p_,
                      withdrawalsrule: m.c2crule,
                      award: m.c2cAward,
                      name: m.c2cName,
                    },
                    null,
                    8,
                    ["withdrawalsrule", "award", "name"]
                  ),
                ]),
              ],
              64
            )
          );
        }
      );
    },
  });
const h_ = ie(__, [
    ["__scopeId", "data-v-472a2df8"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/components/Wallet/Withdraw/c2cField.vue",
    ],
  ]),
  m_ = { class: "title" },
  f_ = { class: "name" },
  w_ = oe({
    __name: "c2cUpi",
    props: {
      withdrawalslist: { type: Array, default: () => [] },
      bid: { default: -0 },
    },
    setup(y) {
      const l = y,
        v = pt(),
        c = fe(),
        u = q(() => l.withdrawalslist.find((p) => p.bid == l.bid) || {}),
        i = (p) => {
          c.replace({ name: "Withdraw-Upi", query: { bid: p, fromV: v.name } });
        };
      return (
        Ce(() => {}),
        (p, _) => {
          const $ = L("van-icon");
          return (
            n(),
            o(
              "div",
              {
                class: ee(["c2cUpi", { noUpi: !y.withdrawalslist.length }]),
                onClick: _[0] || (_[0] = (b) => i(u.value.bid)),
              },
              [
                y.withdrawalslist.length
                  ? (n(),
                    o(
                      ne,
                      { key: 0 },
                      [
                        e("div", m_, t(p.$t("upiCollectMoney")), 1),
                        e("div", f_, t(u.value.upiAccount), 1),
                        h($, {
                          name: "arrow",
                          class: "right-icon",
                          size: "12",
                        }),
                      ],
                      64
                    ))
                  : (n(), o(ne, { key: 1 }, [V(t(p.$t("addUpi")), 1)], 64)),
              ],
              2
            )
          );
        }
      );
    },
  });
const Ba = ie(w_, [
    ["__scopeId", "data-v-fe54ed07"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/components/Wallet/Withdraw/c2cUpi.vue",
    ],
  ]),
  y_ = (y) => (Oe("data-v-15989e8c"), (y = y()), Le(), y),
  g_ = ["onClick"],
  $_ = { class: "c2cRecord__C-item-h" },
  k_ = { class: "title" },
  b_ = { key: 0 },
  C_ = { key: 1 },
  T_ = { class: "c2cRecord__C-item-a" },
  I_ = { class: "title" },
  S_ = { class: "c2cRecord__C-item-u" },
  N_ = y_(() => e("span", { class: "title" }, "UTR", -1)),
  R_ = { class: "c2cRecord__C-item-t" },
  D_ = { class: "title" },
  A_ = { class: "c2cRecord__C-item-id" },
  U_ = { class: "title" },
  B_ = oe({
    __name: "c2cRecordList",
    props: { list: { type: Array, required: !0 } },
    setup(y) {
      const l = y,
        { t: v } = Ie(),
        c = fe(),
        u = [
          v("c2cState0"),
          v("c2cState1"),
          v("c2cState2"),
          v("c2cState3"),
          v("c2cState4"),
          v("c2cTip9"),
          v("c2cState6"),
          v("c2cState7"),
          v("c2cState8"),
          v("c2cState9"),
          v("c2cState10"),
          v("c2cState11"),
          v("c2cState11"),
          v("c2cState13"),
          v("c2cState14"),
        ],
        i = S(null),
        p = S(0),
        _ = S("00:00"),
        $ = S("00:00"),
        b = S(null),
        s = S(null),
        m = (A, N) => {
          localStorage.setItem("c2cOrderNo", A),
            c.push({
              name: "Withdraw-C2cDetail",
              query: { order: A, state: N },
            });
        };
      Ge(
        () => l.list,
        (A) => {
          if (((i.value = A.findIndex((f) => f.state === 1)), i.value != -1)) {
            const f = A[i.value].serviceTime.replace(/-/g, "/"),
              T = A[i.value].confrimEndTime.replace(/-/g, "/");
            (p.value = new Date(T).getTime() - new Date(f).getTime()),
              p.value > 0 ? (clearInterval(b.value), R()) : (_.value = "00:00");
          } else _.value = "00:00";
          let N = A.find((f) => f.state === 11 || f.state === 12);
          if (N) {
            const f = N.auditEndTime.replace(/-/g, "/"),
              T = N.serviceTime.replace(/-/g, "/");
            (p.value = new Date(T).getTime() - new Date(f).getTime()),
              clearInterval(s.value),
              C();
          } else $.value = "00:00";
        }
      );
      const d = (A) => {
        const N = Math.floor(A / 36e5),
          f = Math.floor((A - N * 36e5) / 6e4),
          T = Math.floor((A - N * 36e5 - f * 6e4) / 1e3);
        return `${N ? N.toString().padStart(2, "0") + ":" : ""}${f
          .toString()
          .padStart(2, "0")}:${T.toString().padStart(2, "0")}`;
      };
      function R() {
        b.value = setInterval(() => {
          (p.value -= 1e3),
            (_.value = d(p.value)),
            p.value <= 0 && clearInterval(b.value);
        }, 1e3);
      }
      function C() {
        s.value = setInterval(() => {
          (p.value += 1e3), ($.value = d(p.value));
        }, 1e3);
      }
      return (
        $t(() => {
          clearInterval(b.value), clearInterval(s.value);
        }),
        (A, N) => {
          const f = L("van-icon"),
            T = L("svg-icon");
          return (
            n(!0),
            o(
              ne,
              null,
              Ne(
                A.list,
                (k, I) => (
                  n(),
                  o(
                    "div",
                    {
                      key: I,
                      class: "c2cRecord__C-item",
                      onClick: (D) => m(k.orderNo, k.state),
                    },
                    [
                      e("div", $_, [
                        e("div", k_, t(A.$t("withdraw")), 1),
                        e(
                          "div",
                          { class: ee(["state" + k.state]) },
                          [
                            V(t(u[k.state]) + " ", 1),
                            k.state === 1
                              ? (n(), o("span", b_, t(_.value), 1))
                              : w("v-if", !0),
                            [11, 12].includes(k.state)
                              ? (n(), o("span", C_, ": " + t($.value), 1))
                              : w("v-if", !0),
                            k.state != 2
                              ? (n(),
                                Te(f, { key: 2, name: "arrow", size: "14" }))
                              : w("v-if", !0),
                          ],
                          2
                        ),
                      ]),
                      e("div", T_, [
                        e("span", I_, t(A.$t("amount")), 1),
                        V(" " + t(a(ve)(k.orderAmount)), 1),
                      ]),
                      e("div", S_, [
                        N_,
                        e("span", null, [
                          V(t(k.transactionNo), 1),
                          h(
                            T,
                            {
                              name: "copy",
                              onClick: nt(
                                (D) => a(De)(k.transactionNo),
                                ["stop"]
                              ),
                            },
                            null,
                            8,
                            ["onClick"]
                          ),
                        ]),
                      ]),
                      e("div", R_, [
                        e("span", D_, t(A.$t("time")), 1),
                        V(t(k.createTime), 1),
                      ]),
                      e("div", A_, [
                        e("span", U_, t(A.$t("orderNo")), 1),
                        e("span", null, [
                          V(t(k.orderNo), 1),
                          h(
                            T,
                            {
                              name: "copy",
                              onClick: nt((D) => a(De)(k.orderNo), ["stop"]),
                            },
                            null,
                            8,
                            ["onClick"]
                          ),
                        ]),
                      ]),
                    ],
                    8,
                    g_
                  )
                )
              ),
              128
            )
          );
        }
      );
    },
  });
const an = ie(B_, [
    ["__scopeId", "data-v-15989e8c"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/components/Wallet/Withdraw/c2cRecordList.vue",
    ],
  ]),
  P_ = { class: "c2cRecord__C" },
  W_ = { class: "c2cRecord__C-head" },
  O_ = { class: "c2cRecord__C-body" },
  L_ = oe({
    __name: "c2cRecord",
    setup(y, { expose: l }) {
      const v = fe(),
        c = S(),
        u = S({
          startDate: "",
          endDate: "",
          type: -1,
          state: -1,
          category: -1,
        }),
        i = S([]),
        p = () => {
          v.push({ name: "WithdrawHistory" });
        };
      return (
        l({
          resetRefresh: () => {
            c.value.resetRefresh();
          },
        }),
        ($, b) => (
          n(),
          o("div", P_, [
            e("div", W_, t($.$t("c2CWithdrawalRecord")), 1),
            e("div", O_, [
              h(
                wa,
                {
                  list: i.value,
                  "onUpdate:list": b[0] || (b[0] = (s) => (i.value = s)),
                  "page-query": u.value,
                  "onUpdate:pageQuery": b[1] || (b[1] = (s) => (u.value = s)),
                  api: a(Ha),
                  distance: 100,
                  ref_key: "listRef",
                  ref: c,
                  "is-auto-load": !0,
                  showNoM: !1,
                },
                {
                  content: te(() => [
                    h(an, { list: i.value }, null, 8, ["list"]),
                  ]),
                  _: 1,
                },
                8,
                ["list", "page-query", "api"]
              ),
            ]),
            e(
              "div",
              { class: "c2cRecord__C-allrecord", onClick: p },
              t($.$t("allRecords")),
              1
            ),
          ])
        )
      );
    },
  });
const M_ = ie(L_, [
    ["__scopeId", "data-v-824a4891"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/components/Wallet/Withdraw/c2cRecord.vue",
    ],
  ]),
  q_ = { class: "WC4__C" },
  V_ = { class: "WC4__C-input" },
  j_ = { class: "place-div" },
  x_ = { key: 0, class: "verify" },
  H_ = { class: "can-withdraw" },
  E_ = { class: "amount" },
  F_ = { class: "num" },
  z_ = 4,
  K_ = oe({
    __name: "wC4Field",
    props: {
      rule: { type: null, required: !0 },
      award: { type: null, required: !0 },
      name: { type: String, required: !0 },
      wtype: { type: Number, required: !0 },
    },
    emits: ["setc2cAmount"],
    setup(y, { emit: l }) {
      const v = y,
        { t: c } = Ie(),
        u = S(0),
        i = q(() => Ve().getDollarSign);
      Ge(
        () => v.wtype,
        (s) => {
          u.value = 0;
        }
      );
      const p = q(() => {
          if (!u.value) return 0;
          const { withMinPrice: s = 0, withMaxPrice: m = 0, fee: d } = v.rule;
          return d > 0 && s <= u.value && u.value <= m
            ? u.value - u.value * d
            : u.value;
        }),
        _ = () => {
          const s = v.rule.canWithdrawAmount,
            m = v.rule.maxPrice;
          u.value = s > m ? m : s;
        },
        $ = (s) => {
          l("setc2cAmount", s);
        },
        b = q(() => {
          if (u.value != 0) {
            if (u.value > v.rule.canWithdrawAmount)
              return c("cashBalanceInsufficient");
            if (u.value > v.rule.maxPrice || u.value < v.rule.minPrice)
              return c("wordWithdrawal", [
                ve(v.rule.minPrice),
                ve(v.rule.maxPrice),
              ]);
          }
          return "";
        });
      return (
        Ce(() => {}),
        (s, m) => {
          const d = L("van-field");
          return (
            n(),
            o("div", q_, [
              e("div", V_, [
                e("div", j_, t(i.value), 1),
                h(
                  d,
                  {
                    modelValue: u.value,
                    "onUpdate:modelValue": [
                      m[0] || (m[0] = (R) => (u.value = R)),
                      $,
                    ],
                    modelModifiers: { number: !0 },
                    type: "digit",
                    placeholder: s.$t("plsEnterQuantity"),
                    class: "amount-input",
                  },
                  null,
                  8,
                  ["modelValue", "placeholder"]
                ),
              ]),
              b.value ? (n(), o("div", x_, t(b.value), 1)) : w("v-if", !0),
              e("div", H_, [
                V(
                  t(s.$t("wfDesc1")) +
                    t(a(ve)(s.rule.canWithdrawAmount || 0)) +
                    " ",
                  1
                ),
                e("div", { onClick: _ }, t(s.$t("all")), 1),
              ]),
              e("div", E_, [
                e("div", null, t(s.$t("wfDesc2")), 1),
                e("div", F_, t(a(ve)(p.value)), 1),
              ]),
              ha(s.$slots, "default", {}, void 0, !0),
              h(
                na,
                {
                  withdrawType: z_,
                  withdrawalsrule: s.rule,
                  award: s.award,
                  name: s.name,
                },
                null,
                8,
                ["withdrawalsrule", "award", "name"]
              ),
            ])
          );
        }
      );
    },
  });
const G_ = ie(K_, [
    ["__scopeId", "data-v-81d3a4d3"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/components/Wallet/Withdraw/wC4Field.vue",
    ],
  ]),
  Q_ = { class: "name" },
  Y_ = { class: "title" },
  Z_ = { class: "name" },
  X_ = oe({
    __name: "wC4Id",
    props: {
      withdrawalslist: { type: Array, default: () => [] },
      bid: { default: -0 },
      withdrawType: { default: 4 },
      name: { default: "" },
    },
    setup(y) {
      const l = y,
        v = pt(),
        c = fe(),
        u = q(() => l.withdrawalslist.find((_) => _.bid == l.bid) || {}),
        i = q(() => (l.withdrawalslist.length > 0 ? l.withdrawalslist[0] : {})),
        p = (_) => {
          if (l.withdrawType === 22)
            l.bid ||
              c.replace({
                name: "Withdraw-AddRsnPay",
                query: { Type4name: l.name },
              });
          else {
            if ([23, 24].includes(l.withdrawType) && l.withdrawalslist.length)
              return;
            c.replace({
              name: "Withdraw-Type4",
              query: {
                bid: _,
                fromV: v.name,
                Type4name: l.name,
                withdrawType: l.withdrawType,
              },
            });
          }
        };
      return (
        Ce(() => {}),
        (_, $) => {
          const b = L("van-icon");
          return [4, 23, 24].includes(y.withdrawType)
            ? (n(),
              o(
                "div",
                {
                  key: 0,
                  class: ee(["wC4Id", { noUpi: !y.withdrawalslist.length }]),
                  onClick: $[0] || ($[0] = (s) => p(u.value.bid)),
                },
                [
                  y.withdrawalslist.length
                    ? (n(),
                      o(
                        ne,
                        { key: 0 },
                        [
                          e(
                            "div",
                            { class: ee(["title", `${u.value.walletName}`]) },
                            t(u.value.walletName),
                            3
                          ),
                          e("div", Q_, t(u.value.mobileNO), 1),
                          h(b, {
                            name: "arrow",
                            class: "right-icon",
                            size: "12",
                          }),
                        ],
                        64
                      ))
                    : (n(), o(ne, { key: 1 }, [V(t(_.$t("addto")), 1)], 64)),
                ],
                2
              ))
            : (n(),
              o(
                "div",
                {
                  key: 1,
                  class: ee([
                    "wC4Id rnsData",
                    { noUpi: !y.withdrawalslist.length },
                  ]),
                  onClick: $[1] || ($[1] = (s) => p(i.value.bid)),
                },
                [
                  y.withdrawalslist.length
                    ? (n(),
                      o(
                        ne,
                        { key: 0 },
                        [
                          e("div", Y_, t(i.value.bankName), 1),
                          e("div", Z_, t(i.value.mobileNo), 1),
                        ],
                        64
                      ))
                    : (n(), o(ne, { key: 1 }, [V(t(_.$t("addto")), 1)], 64)),
                ],
                2
              ));
        }
      );
    },
  });
const J_ = ie(X_, [
    ["__scopeId", "data-v-8fab5987"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/components/Wallet/Withdraw/wC4Id.vue",
    ],
  ]),
  eh = (y) => (Oe("data-v-b6d0c70a"), (y = y()), Le(), y),
  th = { class: "arCard" },
  ah = { class: "left" },
  nh = ["src"],
  sh = { key: 0, class: "tip" },
  lh = { class: "tit" },
  oh = { class: "wallet_amount" },
  ih = eh(() => e("em", null, "rsn", -1)),
  rh = oe({
    __name: "RsnType",
    props: {
      withdrawalslist: { type: Array, default: () => [] },
      currentType: { type: Object, default: { withBeforeImgUrl: "" } },
      rsnInfo: {
        type: Object,
        default: { balance: 0, walletActivationStatus: 0, walletAddress: "" },
      },
      bid: { default: -0 },
      withdrawType: { default: 4 },
      name: { default: "" },
    },
    emits: ["getRnsTypeInfo"],
    setup(y, { emit: l }) {
      const v = y,
        { goActive: c, goWallet: u } = Ut(),
        i = () => {
          v.rsnInfo.walletActivationStatus === 0
            ? c("wallet/recharge", "RSN")
            : u("wallet/recharge", "RSN");
        };
      return (
        Ce(() => {
          l("getRnsTypeInfo");
        }),
        (p, _) => {
          var $, b, s;
          return (
            n(),
            o("div", th, [
              e("div", ah, [
                e(
                  "img",
                  {
                    src:
                      ($ = y.currentType) == null ? void 0 : $.withBeforeImgUrl,
                  },
                  null,
                  8,
                  nh
                ),
                e("div", null, [
                  ((b = y.rsnInfo) == null
                    ? void 0
                    : b.walletActivationStatus) === 0
                    ? (n(), o("div", sh, t(p.$t("rnsNoActive")), 1))
                    : (n(),
                      o(
                        ne,
                        { key: 1 },
                        [
                          e("div", lh, t(p.$t("RSNTip")), 1),
                          e("div", oh, [
                            e("em", null, t(p.$t("balance")) + ":", 1),
                            V(
                              t(
                                ((s = y.rsnInfo) == null
                                  ? void 0
                                  : s.balance) || 0
                              ) + " ",
                              1
                            ),
                            ih,
                          ]),
                        ],
                        64
                      )),
                ]),
              ]),
              e(
                "div",
                { class: "right", onClick: i },
                t(
                  y.rsnInfo.walletActivationStatus === 0
                    ? p.$t("RNSActive")
                    : p.$t("comminWallet")
                ),
                1
              ),
            ])
          );
        }
      );
    },
  });
const ch = ie(rh, [
    ["__scopeId", "data-v-b6d0c70a"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/components/Wallet/Withdraw/RsnType.vue",
    ],
  ]),
  dh = { class: "c2cWithdraw__C" },
  uh = { class: "head" },
  vh = { class: "c2cWithdraw__C-input" },
  ph = { class: "place-div" },
  _h = { key: 0, class: "verify" },
  hh = { class: "can-withdraw" },
  mh = { class: "c2cWithdraw__C-tip" },
  fh = { class: "c2cWithdraw__C-tip-l" },
  wh = { class: "c2cWithdraw__C-tip-r" },
  yh = { class: "c2cWithdraw__T" },
  gh = { class: "c2cWithdraw__T-h" },
  $h = 21,
  kh = oe({
    __name: "arField",
    setup(y, { expose: l }) {
      const {
          withdrawalsrule: v,
          withdrawalTypeslist: c,
          setc2cAmount: u,
        } = _t(),
        { t: i } = Ie(),
        p = S(0),
        _ = q(() => Ve().getDollarSign),
        $ = q(() => (Number(p.value) ? Number(p.value) : 0)),
        b = () => {
          const d = Math.floor(v.value.canWithdrawAmount),
            R = Math.floor(v.value.maxPrice);
          p.value = d > R ? R : d;
        },
        s = (d) => {
          u(d);
        },
        m = q(() => {
          if ($.value != 0) {
            if ($.value > v.value.canWithdrawAmount)
              return i("cashBalanceInsufficient");
            if ($.value > v.value.maxPrice || $.value < v.value.minPrice)
              return i("wordWithdrawal", [
                ve(v.value.minPrice),
                ve(v.value.maxPrice),
              ]);
          }
          return "";
        });
      return (
        l({ validateTxt: m }),
        (d, R) => {
          var N;
          const C = L("svg-icon"),
            A = L("van-field");
          return (
            n(),
            o(
              ne,
              null,
              [
                e("div", dh, [
                  e("div", uh, [
                    h(C, { name: "saveWallet" }),
                    V(" " + t(d.$t("enterA")), 1),
                  ]),
                  e("div", vh, [
                    e("div", ph, t(_.value), 1),
                    h(
                      A,
                      {
                        modelValue: p.value,
                        "onUpdate:modelValue": [
                          R[0] || (R[0] = (f) => (p.value = f)),
                          s,
                        ],
                        modelModifiers: { number: !0 },
                        type: "digit",
                        placeholder: d.$t("plsEnterQuantity"),
                        class: "amount-input",
                      },
                      null,
                      8,
                      ["modelValue", "placeholder"]
                    ),
                    e("div", { class: "all", onClick: b }, t(d.$t("all")), 1),
                  ]),
                  m.value ? (n(), o("div", _h, t(m.value), 1)) : w("v-if", !0),
                  e(
                    "div",
                    hh,
                    t(d.$t("wfDesc1")) + t(a(ve)(a(v).canWithdrawAmount || 0)),
                    1
                  ),
                  e("div", mh, [
                    e("div", fh, [e("div", null, t(d.$t("wfDesc2")), 1)]),
                    e("div", wh, [e("div", null, t(a(ve)($.value)), 1)]),
                  ]),
                  ha(d.$slots, "default", {}, void 0, !0),
                ]),
                e("div", yh, [
                  e("div", gh, [
                    h(C, { name: "shuoming" }),
                    V(t(d.$t("withdrawalInstructions")), 1),
                  ]),
                  h(
                    na,
                    {
                      withdrawType: $h,
                      withdrawalsrule: a(v),
                      name:
                        ((N = a(c).find((f) => f.withdrawID == 21)) == null
                          ? void 0
                          : N.name) || "",
                    },
                    null,
                    8,
                    ["withdrawalsrule", "name"]
                  ),
                ]),
              ],
              64
            )
          );
        }
      );
    },
  });
const bh = ie(kh, [
    ["__scopeId", "data-v-7dcfb9e1"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/components/Wallet/Withdraw/Ar/arField.vue",
    ],
  ]),
  Ch = { class: "arType" },
  Th = { class: "left" },
  Ih = { class: "right" },
  Sh = { key: 0, class: "arCard" },
  Nh = { class: "left" },
  Rh = ["src"],
  Dh = { class: "amount" },
  Ah = { class: "recycleBtnD c2c" },
  Uh = oe({
    __name: "card",
    emits: ["onShowPwdD"],
    setup(y, { expose: l, emit: v }) {
      fe();
      const { data_NewSetWithdrawalH: c, withdrawalTypeslist: u } = _t(),
        { getInfo: i, arWallet: p, goWallet: _ } = Ut(),
        $ = S(),
        b = q(() => {
          var d, R;
          if ([21].includes(c.value.type) && c.value.amount > 0)
            return !(
              c.value.amount < 1 ||
              ((d = $.value) == null ? void 0 : d.validateTxt.length) > 0 ||
              c.value.bid == 0 ||
              ((R = p.value) == null ? void 0 : R.walletActivationStatus) != 1
            );
        }),
        s = () => {
          const m = encodeURIComponent(
            "https://" + window.location.host + "/#/main"
          );
          let R = `https://arbpay.me/#/TradRules?type=1&lang=${localStorage.getItem(
            "language"
          )}&returnUrl=${m}`;
          window.location.href = R;
        };
      return (
        Ce(() => {
          i();
        }),
        l({ isActiveC: b }),
        (m, d) => {
          var A, N;
          const R = L("svg-icon"),
            C = L("van-icon");
          return (
            n(),
            o("div", Ch, [
              e(
                "div",
                { class: "rule", onClick: d[0] || (d[0] = (f) => s()) },
                [
                  e("div", Th, [
                    h(R, { name: "arpay1" }),
                    e("p", null, t(m.$t("arbTip1")), 1),
                  ]),
                  e("div", Ih, [
                    V(t(m.$t("checkOver")), 1),
                    h(C, { name: "arrow" }),
                  ]),
                ]
              ),
              ((A = a(p)) == null ? void 0 : A.walletActivationStatus) == 1
                ? (n(),
                  o(
                    ne,
                    { key: 0 },
                    [
                      [21].includes(a(c).type)
                        ? (n(),
                          o("div", Sh, [
                            e("div", Nh, [
                              e(
                                "img",
                                {
                                  src: a($e)(
                                    "wallet/withdrawType",
                                    `${a(c).type}`
                                  ),
                                },
                                null,
                                8,
                                Rh
                              ),
                              e("p", null, [
                                e("span", null, t(m.$t("arbTip13")), 1),
                                e(
                                  "span",
                                  Dh,
                                  t(
                                    ((N = a(p)) == null ? void 0 : N.balance) ||
                                      0
                                  ) + " ARB",
                                  1
                                ),
                              ]),
                            ]),
                            e(
                              "div",
                              {
                                class: "right",
                                onClick:
                                  d[1] ||
                                  (d[1] = (f) => a(_)("wallet/withdraw")),
                              },
                              t(m.$t("comminWallet")),
                              1
                            ),
                          ]))
                        : w("v-if", !0),
                      h(
                        bh,
                        { ref_key: "arFieldRef", ref: $ },
                        {
                          default: te(() => [
                            e("div", Ah, [
                              e(
                                "button",
                                {
                                  class: ee([
                                    "recycleBtn",
                                    { active: b.value },
                                  ]),
                                  onClick:
                                    d[2] ||
                                    (d[2] = () => {
                                      v("onShowPwdD");
                                    }),
                                },
                                t(m.$t("withdraw")),
                                3
                              ),
                            ]),
                          ]),
                          _: 1,
                        },
                        512
                      ),
                      h(_a),
                    ],
                    64
                  ))
                : (n(), Te(en, { key: 1, pageType: "wallet/Withdraw" })),
            ])
          );
        }
      );
    },
  });
const Bh = ie(Uh, [
    ["__scopeId", "data-v-69845b27"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/components/Wallet/Withdraw/Ar/card.vue",
    ],
  ]),
  Ph = { class: "noRightTimeDialog" },
  Wh = { class: "fail" },
  Oh = { class: "van-dialog__content-title title1" },
  Lh = { class: "van-dialog__content-note" },
  Mh = { class: "red" },
  qh = oe({
    __name: "noRightTimeDialog",
    setup(y) {
      const { withdrawalsrule: l } = _t(),
        v = q(() => (l.value ? l.value.startTime : "00:00")),
        c = q(() => (l.value ? l.value.endTime : "23:59"));
      return (u, i) => {
        const p = rt("lazy");
        return (
          n(),
          o("div", Ph, [
            _e(e("img", Wh, null, 512), [[p, a($e)("wallet", "tip")]]),
            e("div", Oh, t(u.$t("noRightTime")), 1),
            e("div", Lh, [
              e("p", null, [
                V(t(u.$t("wTimeInterval")), 1),
                e("span", Mh, t(v.value) + "-" + t(c.value), 1),
                V(", "),
              ]),
              e("p", null, t(u.$t("later")), 1),
            ]),
          ])
        );
      };
    },
  });
const Vh = ie(qh, [
    ["__scopeId", "data-v-415fa4b1"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/components/Wallet/Withdraw/noRightTimeDialog.vue",
    ],
  ]),
  nn = (y) => (Oe("data-v-80a607a5"), (y = y()), Le(), y),
  jh = { class: "withdraw__container" },
  xh = { class: "withdraw__container-content" },
  Hh = { class: "recycleBtnD c2c" },
  Eh = { class: "recycleBtnD c2c" },
  Fh = { key: 1, class: "bankInfoItem usdt" },
  zh = ["src"],
  Kh = { key: 2, class: "bankInfoItem usdt KBZ" },
  Gh = ["src"],
  Qh = { key: 0 },
  Yh = { key: 1 },
  Zh = { key: 0 },
  Xh = { key: 1 },
  Jh = { class: "recycleBtnD" },
  em = { class: "succeed" },
  tm = { class: "van-dialog__content-title" },
  am = { class: "van-dialog__content-note" },
  nm = { class: "succeedImg" },
  sm = { class: "c2cTip" },
  lm = ["innerHTML"],
  om = ["innerHTML"],
  im = { class: "pwd" },
  rm = { class: "pwd-head ar-1px-b" },
  cm = nn(() => e("input", { type: "text", class: "is-hidden" }, null, -1)),
  dm = nn(() => e("input", { type: "password", class: "is-hidden" }, null, -1)),
  um = { class: "red" },
  vm = { class: "forgetPwd" },
  pm = { class: "btnD" },
  _m = ["innerHTML"],
  hm = { class: "question" },
  mm = { class: "button" },
  fm = oe({
    __name: "index",
    setup(y) {
      const {
          setWithdrawal: l,
          setWithdrawalsrule: v,
          setWithdrawalTypeslist: c,
        } = _t(),
        u = S(!1),
        i = () => {
          if (((u.value = !u.value), u.value)) {
            const Z = new Date().getTime() + 2592e6;
            localStorage.setItem("popupHideUntil", Z.toString());
          } else localStorage.removeItem("popupHideUntil");
        },
        { t: p } = Ie(),
        { setLoading: _ } = et(),
        { getUserInfo: $, getRegisterState: b, $state: s } = Jt(),
        m = fe(),
        d = wt(),
        R = S(),
        C = S(),
        A = S(),
        N = S({}),
        f = S({ balance: 0, walletActivationStatus: 0, walletAddress: "" }),
        T = S(),
        k = S(0),
        I = S(!1),
        D = S(!1),
        O = q(() => s.isOpenForgetPasswordSMSState);
      function K() {
        m.back();
      }
      const P = Zt(),
        z = q(() => P.userInfo),
        Q = q(() => {
          var Z;
          return (
            g.type === 22 &&
            ((Z = f.value) == null ? void 0 : Z.walletActivationStatus) === 0
          );
        }),
        G = S(""),
        F = S(!1);
      function j() {
        const Z = {
          1: "Withdraw-BankCard",
          3: "Withdraw-USDT",
          10: "Withdraw-USDT",
          5: "Withdraw-PIX",
        };
        m.replace({ name: Z[g.type] });
      }
      const W = q(() => {
          var me, Qe;
          if ([4, 20, 22, 23, 24].includes(g.type) && g.amount > 0)
            return !(
              be.value.withdrawalslist.length == 0 ||
              g.bid == 0 ||
              g.amount < 1 ||
              g.amount > be.value.withdrawalsrule.canWithdrawAmount
            );
          const ue = [1, 2, 3, 5, 6, 8, 10];
          return !(
            g.bid == 0 ||
            !ue.includes(g.type) ||
            g.amount < 1 ||
            ((me = R.value) != null && me.showValidate) ||
            ((Qe = R.value) != null && Qe.showValidateUB) ||
            (g.type == 1 && g.amount.toString().indexOf(".") != -1)
          );
        }),
        U = S(!1),
        E = S(!1),
        H = S(!1),
        M = S(!1),
        g = Be({ amount: 0, pwd: "", type: 0, bid: 0, name: "" });
      Ge(g, (Z) => {
        d.setWithdrawal({ ...Z }), l(Z);
      });
      const J = S(null),
        Y = S("");
      async function le() {
        J.value && clearTimeout(J.value),
          (J.value = setTimeout(async () => {
            if (z.value.isAllowWithdraw == 0) {
              (D.value = !0), (H.value = !1);
              return;
            }
            let Z = be.value.withdrawalsrule;
            g.amount = Number(g.amount);
            var ue = /^\d+(\.\d{1,2})?$/;
            if (!ue.test(g.amount.toString())) {
              re(p("showDialogTip1")), (H.value = !1);
              return;
            }
            if (g.amount > Z.maxPrice || g.amount < Z.minPrice) {
              re(p("wordWithdrawal", [ve(Z.minPrice), ve(Z.maxPrice)])),
                (H.value = !1);
              return;
            }
            if (!g.pwd) {
              re(p("emptyPassword")), (H.value = !1);
              return;
            }
            _(!0);
            const me = await we(gs(g));
            me &&
              (me.code !== 0 && me.msgCode == 220
                ? ((M.value = !0),
                  setTimeout(function () {
                    M.value = !1;
                  }, 3e3))
                : me.code !== 0 && me.msgCode == 280
                ? setTimeout(function () {
                    g.type == 20 &&
                      me != null &&
                      me.data &&
                      (localStorage.setItem(
                        "c2cOrderNo",
                        me == null ? void 0 : me.data
                      ),
                      m.push({
                        name: "Withdraw-C2cDetail",
                        query: { order: me == null ? void 0 : me.data },
                      }));
                  }, 2e3)
                : me.code !== 0 && me.msgCode === 1009
                ? await On({ message: p("code1009") })
                : g.type == 20
                ? ((E.value = !0), (Y.value = me == null ? void 0 : me.data))
                : (U.value = !0)),
              (H.value = !1),
              _(!1);
          }, 500));
      }
      const we = async (Z) =>
        await Z.then((me) =>
          me && me.code !== 0
            ? [220, 1009].includes(me.msgCode)
              ? me
              : [280].includes(me.msgCode)
              ? (Gt(me), me)
              : (Gt(me), null)
            : me
        ).catch((me) => (Gt(me), null));
      async function Me(Z) {
        Z == "c2c"
          ? ((E.value = !1),
            (g.type == 20 || g.type == 2) &&
              Y.value &&
              (localStorage.setItem("c2cOrderNo", Y.value),
              m.push({
                name: "Withdraw-C2cDetail",
                query: { order: Y.value },
              })))
          : ((U.value = !1), await m.push({ name: "WithdrawHistory" }));
      }
      function ye() {
        var Z;
        g.type == 21
          ? (Z = C.value) != null &&
            Z.isActiveC &&
            ((g.pwd = ""), (H.value = !0))
          : W.value && ((g.pwd = ""), (H.value = !0));
      }
      const ce = S([]);
      async function He() {
        var ue, me;
        _(!0);
        const Z = await ae(Ea());
        if (Z) {
          (ce.value = (Z == null ? void 0 : Z.data.withdrawlist) || []),
            c(ce.value),
            d.getWithdrawal.type &&
            ce.value.find((Ke) => Ke.withdrawID == d.getWithdrawal.type)
              ? (g.type = d.getWithdrawal.type)
              : ce.value.find((Ke) => Ke.withdrawID == d.getWithdrawal.type) ||
                (g.type = 0),
            g.type == 0 &&
              ((g.type = ce.value[0].withdrawID),
              (xe.value = ce.value[0].name),
              g.type == 20 && (I.value = !0)),
            [4, 23, 24].includes(g.type) &&
              (xe.value =
                ((ue = ce.value.find((Ke) => Ke.withdrawID == g.type)) == null
                  ? void 0
                  : ue.name) || ""),
            g.type == 22 &&
              (xe.value =
                ((me = ce.value.find((Ke) => Ke.withdrawID == 22)) == null
                  ? void 0
                  : me.name) || "");
          let Qe = localStorage.getItem("popupHideUntil") || void 0;
          const Nt = new Date().getTime();
          if (((F.value = Z.data.isOpenSafeGuide), F.value)) {
            const Ke = parseInt(Qe, 10);
            Nt < Ke && (F.value = !1),
              (G.value = Z.data.safeGuideContent || "");
          }
        }
        _(!1);
      }
      const xe = S(""),
        pe = async () => {
          try {
            const Z = await La();
            (Z == null ? void 0 : Z.code) === 0
              ? (f.value = Z.data)
              : re({ message: Z == null ? void 0 : Z.msg });
          } catch {}
        };
      async function Re(Z) {
        g.type != Z.withdrawID &&
          (Z.withdrawID == 20 && (I.value = !0),
          (g.type = Z.withdrawID),
          (N.value = {}),
          await je(),
          (xe.value = Z.name || ""),
          (g.bid =
            be.value.withdrawalslist.length > 0
              ? be.value.withdrawalslist[0].bid
              : 0),
          (g.amount = 0),
          R.value && (R.value.usdtCount = 0));
      }
      const be = S({ withdrawalslist: [], withdrawalsrule: {} });
      function he() {
        (N.value = be.value.withdrawalslist.find((Z) => Z.bid == g.bid)),
          N.value ||
            ((g.bid = be.value.withdrawalslist[0].bid),
            (N.value = be.value.withdrawalslist[0]));
      }
      async function je() {
        var ue, me, Qe;
        _(!0);
        const Z = await ae(yt({ withdrawid: g.type }));
        if ((_(!1), Z)) {
          if (
            ((be.value = Z.data),
            v((ue = Z.data) == null ? void 0 : ue.withdrawalsrule),
            Z.data.lastBandCarkName
              ? localStorage.setItem(
                  "lastBandCarkName",
                  (me = Z.data) == null ? void 0 : me.lastBandCarkName
                )
              : localStorage.removeItem("lastBandCarkName"),
            !be.value.withdrawalslist.length)
          )
            return;
          g.bid == 0 &&
            (g.bid =
              ((Qe = be.value.withdrawalslist[0]) == null ? void 0 : Qe.bid) ||
              0),
            he(),
            d.setWithdrawalslist(Z.data.withdrawalslist);
        }
      }
      Ce(async () => {
        var Z, ue;
        d.getWithdrawal.type && (g.type = d.getWithdrawal.type),
          (g.bid =
            Number(
              ((ue = (Z = m.currentRoute.value) == null ? void 0 : Z.query) ==
              null
                ? void 0
                : ue.bid) || 0
            ) || 0),
          $({ signature: P.token }),
          b(),
          await He(),
          await je(),
          await de();
      });
      function Ee() {
        m.push({ name: "CustomerService" });
      }
      function ke() {
        m.push({ name: "rpwd" });
      }
      const ze = () => {
          m.push({ name: "StrongBox" });
        },
        de = async () => {
          const Z = await ae(ys({ key: "C2CWithdrawRewardRate" })),
            ue = (Z == null ? void 0 : Z.data.value1) || 0;
          k.value = Number(ue);
        },
        Fe = (Z) => {
          g.amount = Z;
        };
      return (Z, ue) => {
        var Ht, Et;
        const me = L("NavBar"),
          Qe = L("svg-icon"),
          Nt = L("van-icon"),
          Ke = L("van-dialog"),
          la = L("van-popup"),
          xt = rt("lazy");
        return (
          n(),
          o(
            ne,
            null,
            [
              e("div", jh, [
                h(
                  me,
                  {
                    title: Z.$t("withdraw"),
                    "left-arrow": "",
                    onClickLeft: K,
                    onClickRight:
                      ue[0] ||
                      (ue[0] = (Se) => a(m).push({ name: "WithdrawHistory" })),
                  },
                  {
                    right: te(() => [
                      e("span", null, t(Z.$t("withdrawRecords")), 1),
                    ]),
                    _: 1,
                  },
                  8,
                  ["title"]
                ),
                e("div", xh, [
                  w("资产余额"),
                  h(
                    Cv,
                    {
                      data_NewSetWithdrawal: g,
                      withdrawalsrule: be.value.withdrawalsrule,
                    },
                    null,
                    8,
                    ["data_NewSetWithdrawal", "withdrawalsrule"]
                  ),
                  w("提款方式"),
                  h(
                    Hv,
                    {
                      data_NewSetWithdrawal: g,
                      withdrawalTypeslist: ce.value,
                      c2cAward: k.value,
                      onOnSelectWithdrawalType: Re,
                    },
                    null,
                    8,
                    ["data_NewSetWithdrawal", "withdrawalTypeslist", "c2cAward"]
                  ),
                  w(" upi "),
                  g.type == 2
                    ? (n(),
                      Te(
                        Ba,
                        {
                          key: 0,
                          withdrawalslist: be.value.withdrawalslist,
                          bid: g.bid,
                        },
                        null,
                        8,
                        ["withdrawalslist", "bid"]
                      ))
                    : w("v-if", !0),
                  w(" c2cupi "),
                  g.type == 20
                    ? (n(),
                      o(
                        ne,
                        { key: 1 },
                        [
                          h(
                            Ba,
                            {
                              withdrawalslist: be.value.withdrawalslist,
                              bid: g.bid,
                            },
                            null,
                            8,
                            ["withdrawalslist", "bid"]
                          ),
                          h(
                            h_,
                            {
                              c2crule: be.value.withdrawalsrule,
                              c2cAward: k.value,
                              onSetc2cAmount: Fe,
                              c2cName:
                                ((Ht = ce.value.find(
                                  (Se) => Se.withdrawID == 20
                                )) == null
                                  ? void 0
                                  : Ht.name) || "",
                            },
                            {
                              default: te(() => [
                                e("div", Hh, [
                                  e(
                                    "button",
                                    {
                                      class: ee([
                                        "recycleBtn",
                                        { active: W.value },
                                      ]),
                                      onClick: ye,
                                    },
                                    t(Z.$t("withdraw")),
                                    3
                                  ),
                                ]),
                              ]),
                              _: 1,
                            },
                            8,
                            ["c2crule", "c2cAward", "c2cName"]
                          ),
                          h(M_, { ref_key: "c2cRecordRef", ref: T }, null, 512),
                        ],
                        64
                      ))
                    : g.type == 21
                    ? (n(),
                      Te(
                        Bh,
                        {
                          key: 2,
                          onOnShowPwdD: ue[1] || (ue[1] = (Se) => ye()),
                          ref_key: "ArCardRef",
                          ref: C,
                        },
                        null,
                        512
                      ))
                    : [4, 23, 24, 22].includes(g.type)
                    ? (n(),
                      o(
                        ne,
                        { key: 3 },
                        [
                          g.type === 22
                            ? (n(),
                              Te(
                                ch,
                                {
                                  key: 0,
                                  withdrawalslist: be.value.withdrawalslist,
                                  withdrawType: g.type,
                                  bid: g.bid,
                                  name: xe.value,
                                  rsnInfo: f.value,
                                  currentType: ce.value.find(
                                    (Se) => Se.withdrawID == 22
                                  ),
                                  onGetRnsTypeInfo: pe,
                                },
                                null,
                                8,
                                [
                                  "withdrawalslist",
                                  "withdrawType",
                                  "bid",
                                  "name",
                                  "rsnInfo",
                                  "currentType",
                                ]
                              ))
                            : (n(),
                              Te(
                                J_,
                                {
                                  key: 1,
                                  withdrawalslist: be.value.withdrawalslist,
                                  withdrawType: g.type,
                                  bid: g.bid,
                                  name: xe.value,
                                },
                                null,
                                8,
                                [
                                  "withdrawalslist",
                                  "withdrawType",
                                  "bid",
                                  "name",
                                ]
                              )),
                          Q.value
                            ? w("v-if", !0)
                            : (n(),
                              Te(
                                G_,
                                {
                                  key: 2,
                                  rule: be.value.withdrawalsrule,
                                  award: k.value,
                                  wtype: g.type,
                                  onSetc2cAmount: Fe,
                                  name:
                                    ((Et = ce.value.find(
                                      (Se) => Se.withdrawID == 20
                                    )) == null
                                      ? void 0
                                      : Et.name) || "",
                                },
                                {
                                  default: te(() => [
                                    e("div", Eh, [
                                      e(
                                        "button",
                                        {
                                          class: ee([
                                            "recycleBtn",
                                            { active: W.value },
                                          ]),
                                          onClick: ye,
                                        },
                                        t(Z.$t("withdraw")),
                                        3
                                      ),
                                    ]),
                                  ]),
                                  _: 1,
                                },
                                8,
                                ["rule", "award", "wtype", "name"]
                              )),
                          w("提现记录"),
                          Q.value
                            ? w("v-if", !0)
                            : (n(),
                              Te(
                                _a,
                                { key: 3, ref_key: "withdrawHistory", ref: A },
                                null,
                                512
                              )),
                        ],
                        64
                      ))
                    : (n(),
                      o(
                        ne,
                        { key: 4 },
                        [
                          w("银行卡模块"),
                          be.value.withdrawalslist.length
                            ? (n(),
                              o(
                                "div",
                                {
                                  key: 0,
                                  class: "bankInfo",
                                  onClick: ue[2] || (ue[2] = (Se) => j()),
                                },
                                [
                                  [1, 5].includes(g.type)
                                    ? (n(),
                                      o(
                                        "div",
                                        {
                                          key: 0,
                                          class: ee([
                                            "bankInfoItem",
                                            `type${g.type}`,
                                          ]),
                                        },
                                        [
                                          e("div", null, [
                                            h(Qe, { name: g.type }, null, 8, [
                                              "name",
                                            ]),
                                            e(
                                              "span",
                                              null,
                                              t(N.value.bankName),
                                              1
                                            ),
                                          ]),
                                          e("div", null, [
                                            e(
                                              "span",
                                              null,
                                              t(N.value.beneficiaryName),
                                              1
                                            ),
                                            e(
                                              "span",
                                              null,
                                              t(N.value.accountNo),
                                              1
                                            ),
                                          ]),
                                          h(Nt, { name: "arrow" }),
                                        ],
                                        2
                                      ))
                                    : w("v-if", !0),
                                  [3, 10].includes(g.type)
                                    ? (n(),
                                      o("div", Fh, [
                                        e("div", null, [
                                          e(
                                            "img",
                                            {
                                              src: a($e)(
                                                "wallet/withdrawType",
                                                `${g.type}`
                                              ),
                                            },
                                            null,
                                            8,
                                            zh
                                          ),
                                          e(
                                            "span",
                                            null,
                                            t(N.value.bankName),
                                            1
                                          ),
                                        ]),
                                        e("div", null, [
                                          e(
                                            "span",
                                            null,
                                            t(N.value.accountNo),
                                            1
                                          ),
                                          h(Nt, { name: "arrow" }),
                                        ]),
                                        e("div", null, [
                                          e(
                                            "span",
                                            null,
                                            t(N.value.usdtRemarkName),
                                            1
                                          ),
                                        ]),
                                      ]))
                                    : w("v-if", !0),
                                  [6, 8].includes(g.type)
                                    ? (n(),
                                      o("div", Kh, [
                                        e("div", null, [
                                          e(
                                            "img",
                                            {
                                              src: a($e)(
                                                "wallet/withdrawType",
                                                `${g.type}`
                                              ),
                                            },
                                            null,
                                            8,
                                            Gh
                                          ),
                                          g.type == 6
                                            ? (n(),
                                              o(
                                                "span",
                                                Qh,
                                                t(N.value.bankName),
                                                1
                                              ))
                                            : w("v-if", !0),
                                          g.type == 8
                                            ? (n(),
                                              o(
                                                "span",
                                                Yh,
                                                t(N.value.walletName),
                                                1
                                              ))
                                            : w("v-if", !0),
                                        ]),
                                        e("div", null, [
                                          g.type == 6
                                            ? (n(),
                                              o(
                                                "span",
                                                Zh,
                                                t(N.value.accountNo),
                                                1
                                              ))
                                            : w("v-if", !0),
                                          g.type == 8
                                            ? (n(),
                                              o(
                                                "span",
                                                Xh,
                                                t(N.value.mobileNO),
                                                1
                                              ))
                                            : w("v-if", !0),
                                        ]),
                                      ]))
                                    : w("v-if", !0),
                                ]
                              ))
                            : w("v-if", !0),
                          _e(
                            h(
                              aa,
                              { type: g.type, isShowhintTextO: !0 },
                              null,
                              8,
                              ["type"]
                            ),
                            [
                              [
                                Lt,
                                [1, 3, 6, 8, 5, 10].includes(g.type) &&
                                  be.value.withdrawalslist.length == 0,
                              ],
                            ]
                          ),
                          w("输入区"),
                          h(
                            yp,
                            {
                              data_NewSetWithdrawal: g,
                              withdrawalsrule: be.value.withdrawalsrule,
                              ref_key: "withdrawField",
                              ref: R,
                            },
                            null,
                            8,
                            ["data_NewSetWithdrawal", "withdrawalsrule"]
                          ),
                          e("div", Jh, [
                            e(
                              "button",
                              {
                                class: ee(["recycleBtn", { active: W.value }]),
                                onClick: ye,
                              },
                              t(Z.$t("withdraw")),
                              3
                            ),
                          ]),
                          w("提现说明组件"),
                          h(
                            na,
                            {
                              withdrawType: g.type,
                              withdrawalsrule: be.value.withdrawalsrule,
                            },
                            null,
                            8,
                            ["withdrawType", "withdrawalsrule"]
                          ),
                          w("提现记录"),
                          h(
                            _a,
                            { ref_key: "withdrawHistory", ref: A },
                            null,
                            512
                          ),
                        ],
                        64
                      )),
                ]),
                w("提现成功弹窗"),
                h(
                  Ke,
                  {
                    show: U.value,
                    "onUpdate:show": ue[4] || (ue[4] = (Se) => (U.value = Se)),
                    "show-confirm-button": !1,
                    "z-index": "100",
                  },
                  {
                    default: te(() => [
                      _e(e("img", em, null, 512), [
                        [xt, a($e)("public", "succeed")],
                      ]),
                      e(
                        "div",
                        tm,
                        t(Z.$t("tipWithdrawalApplicationSuccess")),
                        1
                      ),
                      e("div", am, [
                        e(
                          "span",
                          null,
                          t(Z.$t("tipWithdrawWillBeCompletedIn2Hours")),
                          1
                        ),
                        e(
                          "span",
                          null,
                          t(Z.$t("tipPlaWaitPaciently")) + "...",
                          1
                        ),
                      ]),
                      e(
                        "div",
                        {
                          class: "van-dialog__content-btn",
                          onClick: ue[3] || (ue[3] = (Se) => Me()),
                        },
                        t(Z.$t("confirm")),
                        1
                      ),
                    ]),
                    _: 1,
                  },
                  8,
                  ["show"]
                ),
                h(
                  st,
                  {
                    class: "c2c",
                    show: E.value,
                    "onUpdate:show": ue[5] || (ue[5] = (Se) => (E.value = Se)),
                    showCancelBtn: !1,
                    onConfirm: ue[6] || (ue[6] = (Se) => Me("c2c")),
                    title: Z.$t("withdrawTip2"),
                  },
                  {
                    header: te(() => [
                      _e(e("img", nm, null, 512), [
                        [xt, a($e)("public", "succeed")],
                      ]),
                    ]),
                    content: te(() => [
                      e("div", sm, [
                        e(
                          "h1",
                          { innerHTML: Z.$t("withdrawTip3") },
                          null,
                          8,
                          lm
                        ),
                        e(
                          "p",
                          { innerHTML: Z.$t("withdrawTip4") },
                          null,
                          8,
                          om
                        ),
                      ]),
                    ]),
                    _: 1,
                  },
                  8,
                  ["show", "title"]
                ),
                w("输入密码弹窗"),
                H.value
                  ? (n(),
                    Te(
                      la,
                      {
                        key: 0,
                        show: H.value,
                        "onUpdate:show":
                          ue[9] || (ue[9] = (Se) => (H.value = Se)),
                        position: "bottom",
                        closeable: "",
                        round: "",
                      },
                      {
                        default: te(() => [
                          e("div", im, [
                            e("div", rm, [
                              h(Qe, { name: "safeIcon" }),
                              e("h1", null, t(Z.$t("withdrawDialogDesc1")), 1),
                            ]),
                            cm,
                            dm,
                            h(
                              Ms,
                              {
                                value: g.pwd,
                                "onUpdate:value":
                                  ue[7] || (ue[7] = (Se) => (g.pwd = Se)),
                                label: Z.$t("withdrawDialogPh"),
                                maxlength: 32,
                              },
                              null,
                              8,
                              ["value", "label"]
                            ),
                            e("span", um, t(Z.$t("withdrawDialogDesc3")), 1),
                            e("div", vm, [
                              O.value
                                ? (n(),
                                  o(
                                    "span",
                                    { key: 0, onClick: ke },
                                    t(Z.$t("withdrawDialogDesc4")),
                                    1
                                  ))
                                : w("v-if", !0),
                              e(
                                "div",
                                { class: "red", onClick: Ee },
                                t(Z.$t("withdrawDialogDesc5")),
                                1
                              ),
                            ]),
                            e("div", pm, [
                              e(
                                "button",
                                {
                                  onClick:
                                    ue[8] || (ue[8] = () => (H.value = !1)),
                                },
                                t(Z.$t("withdrawDialogDesc6")),
                                1
                              ),
                              e(
                                "button",
                                { onClick: le },
                                t(Z.$t("withdrawDialogDesc7")),
                                1
                              ),
                            ]),
                          ]),
                        ]),
                        _: 1,
                      },
                      8,
                      ["show"]
                    ))
                  : w("v-if", !0),
                w("不在提现时间内提示"),
                h(
                  Ke,
                  {
                    show: M.value,
                    "onUpdate:show":
                      ue[10] || (ue[10] = (Se) => (M.value = Se)),
                    "show-confirm-button": !1,
                    "z-index": "100",
                  },
                  { default: te(() => [h(Vh)]), _: 1 },
                  8,
                  ["show"]
                ),
                h(
                  Ke,
                  {
                    show: I.value,
                    "onUpdate:show":
                      ue[12] || (ue[12] = (Se) => (I.value = Se)),
                    showConfirmButton: !1,
                    class: "c2cconfirm",
                    width: "100%",
                  },
                  {
                    default: te(() => [
                      I.value
                        ? (n(),
                          Te(
                            t_,
                            {
                              key: 0,
                              showC2c: I.value,
                              "onUpdate:showC2c":
                                ue[11] || (ue[11] = (Se) => (I.value = Se)),
                            },
                            null,
                            8,
                            ["showC2c"]
                          ))
                        : w("v-if", !0),
                    ]),
                    _: 1,
                  },
                  8,
                  ["show"]
                ),
                h(
                  st,
                  {
                    show: D.value,
                    "onUpdate:show":
                      ue[13] || (ue[13] = (Se) => (D.value = Se)),
                    showCancelBtn: !1,
                    showCloseIcon: !0,
                    clickOutSide: !0,
                    onConfirm: ue[14] || (ue[14] = () => (D.value = !1)),
                  },
                  {
                    content: te(() => [
                      e("h1", null, t(Z.$t("withdrwsTip1")), 1),
                    ]),
                    _: 1,
                  },
                  8,
                  ["show"]
                ),
              ]),
              h(
                Ke,
                {
                  "class-name": "safebox-dialog",
                  show: F.value,
                  "onUpdate:show": ue[16] || (ue[16] = (Se) => (F.value = Se)),
                },
                {
                  footer: te(() => [
                    e("div", hm, t(Z.$t("safeG")), 1),
                    e(
                      "div",
                      { class: ee(["active", { a: u.value }]), onClick: i },
                      [
                        h(Qe, { name: "active" }),
                        V(t(Z.$t("checkSafeBox")), 1),
                      ],
                      2
                    ),
                    e("div", mm, [
                      e(
                        "div",
                        {
                          onClick: ue[15] || (ue[15] = (Se) => (F.value = !1)),
                        },
                        t(Z.$t("no")),
                        1
                      ),
                      e("div", { onClick: ze }, t(Z.$t("go")), 1),
                    ]),
                  ]),
                  default: te(() => [
                    e(
                      "div",
                      { class: "content", innerHTML: G.value },
                      null,
                      8,
                      _m
                    ),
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
      };
    },
  });
const wm = ie(fm, [
    ["__scopeId", "data-v-80a607a5"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/wallet/Withdraw/index.vue",
    ],
  ]),
  Q0 = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: wm },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  ym = { class: "rechargeh__container" },
  gm = { class: "rechargeh__container_header" },
  $m = { class: "tabDiv" },
  km = { key: 0, class: "c2cType" },
  bm = { class: "ar" },
  Cm = { class: "ar-searchbar" },
  Tm = { class: "rechargeh__container-content__item-header ar-1px-b" },
  Im = { class: "rechargeh__container-content__item-body" },
  Sm = ["onUpdate:modelValue"],
  Nm = oe({
    __name: "index",
    setup(y) {
      const { t: l } = Ie(),
        { setLoading: v } = et(),
        c = S(!1),
        u = fe();
      function i() {
        u.back();
      }
      const p = S([]),
        _ = S(!1),
        $ = S(""),
        b = S(!1),
        s = async ({ selectedOptions: Q }) => {
          var G;
          (_.value = !1),
            ($.value = Q[0].key),
            (P.state = Q[0].value),
            (G = K.value) == null || G.resetRefresh();
        },
        m = S(Ra),
        d = S();
      let R = S([]);
      const C = S(!1),
        A = S(-1),
        N = S(null),
        f = Ge(A, (Q, G) => {
          ($.value = qe.RechargeState[0].key),
            (P.state = qe.RechargeState[0].value),
            (P.type = R.value[Q].withdrawID),
            P.type == 20
              ? ((d.value = [
                  { key: l("withdrawStatem1"), value: -1 },
                  { key: l("c2cState0"), value: 0 },
                  { key: l("c2cState1"), value: 1 },
                  { key: l("c2cState2"), value: 2 },
                  { key: l("c2cState3"), value: 3 },
                  { key: l("c2cState4"), value: 4 },
                  { key: l("c2cTip9"), value: 5 },
                  { key: l("c2cState6"), value: 6 },
                  { key: l("c2cState7"), value: 7 },
                  { key: l("c2cState8"), value: 8 },
                  { key: l("c2cState9"), value: 9 },
                ]),
                ($.value = qe.C2cState[0].key),
                (P.state = qe.C2cState[0].value),
                (P.category = -1),
                (m.value = Ha),
                (C.value = !0),
                (P.type = -1))
              : (clearInterval(N.value),
                (d.value = qe.WithdrawState),
                delete P.category,
                (C.value = !1),
                (m.value = Ra)),
            Ln(() => {
              var F;
              (F = K.value) == null || F.resetRefresh();
            });
        });
      function T() {
        N.value = setInterval(() => {
          var Q;
          (Q = K.value) == null || Q.resetRefresh();
        }, 1e4);
      }
      Ge(
        () => p.value,
        (Q) => {
          C.value && Q.findIndex((G) => G.state === 11 || G.state === 12) != -1
            ? (clearInterval(N.value), T())
            : clearInterval(N.value);
        }
      );
      async function k() {
        v(!0);
        const Q = await ae(Ea());
        if (Q) {
          let G = Q == null ? void 0 : Q.data.withdrawlist;
          G.unshift({ withdrawID: -1, name: l("all"), isAdd: 0 }),
            (R.value = G);
        }
        v(!1);
      }
      Ce(async () => {
        setTimeout(() => {
          ($.value = l("all")), (d.value = qe.WithdrawState);
        }),
          await k();
      }),
        qt(() => {
          f();
        }),
        $t(() => {
          clearInterval(N.value);
        });
      function I() {
        (_.value = !0), (b.value = !0);
      }
      const D = S();
      async function O() {
        var G;
        let Q =
          D.value.endDateValue !== "" ? `${D.value.endDateValue} 23:59:59` : "";
        (P.startDate = Mt(D.value.startDateValue).format(
          "YYYY-MM-DD HH:mm:ss"
        )),
          (P.endDate = Mt(Q).format("YYYY-MM-DD HH:mm:ss")),
          (G = K.value) == null || G.resetRefresh();
      }
      const K = S(),
        P = Be({
          startDate: "",
          endDate: "",
          state: qe.RechargeState[0].value,
          type: -1,
        }),
        z = (Q) => {
          var G;
          (P.type = Q),
            Q == 1
              ? (d.value = [
                  { key: l("withdrawStatem1"), value: -1 },
                  { key: l("c2cState0"), value: 0 },
                  { key: l("c2cState1"), value: 1 },
                  { key: l("c2cState2"), value: 2 },
                  { key: l("c2cState3"), value: 3 },
                  { key: l("c2cState8"), value: 8 },
                  { key: l("c2cState9"), value: 9 },
                ])
              : (d.value = [
                  { key: l("withdrawStatem1"), value: -1 },
                  { key: l("c2cState4"), value: 4 },
                  { key: l("c2cTip9"), value: 5 },
                  { key: l("c2cState6"), value: 6 },
                  { key: l("c2cState7"), value: 7 },
                ]),
            ($.value = qe.C2cState[0].key),
            (P.state = qe.C2cState[0].value),
            (G = K.value) == null || G.resetRefresh();
        };
      return (Q, G) => {
        const F = L("NavBar"),
          j = L("svg-icon"),
          W = L("van-tab"),
          U = L("van-tabs"),
          E = L("ArSelect"),
          H = L("van-picker"),
          M = L("van-popup");
        return (
          n(),
          o("div", ym, [
            h(
              F,
              {
                class: "white",
                title: Q.$t("withdrawRecords"),
                "left-arrow": "",
                onClickLeft: i,
              },
              null,
              8,
              ["title"]
            ),
            e("div", gm, [
              h(
                U,
                {
                  class: "onlineGames__container-tabBar",
                  active: A.value,
                  "onUpdate:active": G[0] || (G[0] = (g) => (A.value = g)),
                  type: "card",
                  ref: "tabsRef",
                  ellipsis: "",
                  "swipe-threshold": 3,
                },
                {
                  default: te(() => [
                    (n(!0),
                    o(
                      ne,
                      null,
                      Ne(
                        a(R),
                        (g, J) => (
                          n(),
                          Te(
                            W,
                            { key: J },
                            Mn({ _: 2 }, [
                              g.withdrawID === -1
                                ? {
                                    name: "title",
                                    fn: te(() => [
                                      e("div", $m, [
                                        h(j, { name: "all" }),
                                        V(" " + t(g.name), 1),
                                      ]),
                                    ]),
                                    key: "0",
                                  }
                                : {
                                    name: "title",
                                    fn: te(() => [
                                      e("div", { class: "tabDiv" }, [
                                        A.value == J
                                          ? (n(),
                                            o(
                                              "img",
                                              {
                                                key: 0,
                                                src: g.withAfterImgUrl,
                                              },
                                              null,
                                              8,
                                              ["src"]
                                            ))
                                          : (n(),
                                            o(
                                              "img",
                                              {
                                                key: 1,
                                                src: g.withBeforeImgUrl,
                                              },
                                              null,
                                              8,
                                              ["src"]
                                            )),
                                        V(" " + t(g.name), 1),
                                      ]),
                                    ]),
                                    key: "1",
                                  },
                            ]),
                            1024
                          )
                        )
                      ),
                      128
                    )),
                  ]),
                  _: 1,
                },
                8,
                ["active"]
              ),
              C.value
                ? (n(),
                  o("div", km, [
                    e(
                      "div",
                      {
                        class: ee({ active: P.type == 1 }),
                        onClick: G[1] || (G[1] = (g) => z(1)),
                      },
                      t(Q.$t("inTransaction")),
                      3
                    ),
                    e(
                      "div",
                      {
                        class: ee({ active: P.type == 2 }),
                        onClick: G[2] || (G[2] = (g) => z(2)),
                      },
                      t(Q.$t("completed")),
                      3
                    ),
                  ]))
                : w("v-if", !0),
              e("div", bm, [
                e("div", Cm, [
                  h(E, { onClickSelect: I, selectName: $.value }, null, 8, [
                    "selectName",
                  ]),
                  w("日期选择组件"),
                  h(
                    Ka,
                    { ref_key: "calendar", ref: D, onConfirm: O },
                    null,
                    512
                  ),
                ]),
              ]),
            ]),
            h(
              M,
              {
                show: _.value,
                "onUpdate:show": G[4] || (G[4] = (g) => (_.value = g)),
                round: "",
                position: "bottom",
              },
              {
                default: te(() => [
                  h(
                    H,
                    {
                      "columns-field-names": {
                        text: "key",
                        value: "value",
                        children: "children",
                      },
                      columns: d.value,
                      onCancel: G[3] || (G[3] = (g) => (_.value = !1)),
                      onConfirm: s,
                    },
                    null,
                    8,
                    ["columns"]
                  ),
                ]),
                _: 1,
              },
              8,
              ["show"]
            ),
            w(" 提现记录 "),
            h(
              $s,
              {
                list: p.value,
                "onUpdate:list": G[5] || (G[5] = (g) => (p.value = g)),
                "page-query": P,
                "onUpdate:pageQuery": G[6] || (G[6] = (g) => (P = g)),
                api: m.value,
                distance: 100,
                ref_key: "listRef",
                ref: K,
                "is-auto-load": c.value,
              },
              {
                content: te(() => [
                  e(
                    "div",
                    {
                      class: ee([
                        "rechargeh__container-content",
                        { isC2c: C.value, empty: p.value.length === 0 },
                      ]),
                    },
                    [
                      C.value
                        ? (n(),
                          Te(an, { key: 0, list: p.value }, null, 8, ["list"]))
                        : (n(!0),
                          o(
                            ne,
                            { key: 1 },
                            Ne(
                              p.value,
                              (g, J) => (
                                n(),
                                o(
                                  "div",
                                  {
                                    class: "rechargeh__container-content__item",
                                    key: J,
                                  },
                                  [
                                    w(
                                      ' <div class="rechargeh__container-content__item-header ar-1px-b" @click="onToDetail(item.state)"> '
                                    ),
                                    e("div", Tm, [
                                      e("span", null, t(Q.$t("withdraw")), 1),
                                      w(
                                        " <span>{{ item.withdrawName }}</span> "
                                      ),
                                      e(
                                        "span",
                                        {
                                          class: ee({
                                            stateR: g.state === 0,
                                            stateG: g.state === 1,
                                            stateReject: g.state === 2,
                                          }),
                                        },
                                        [
                                          V(
                                            t(
                                              a(vt)(
                                                a(qe).WithdrawState,
                                                g.state
                                              )
                                            ) + " ",
                                            1
                                          ),
                                          w(' <van-icon name="arrow" /> '),
                                        ],
                                        2
                                      ),
                                    ]),
                                    e("div", Im, [
                                      e("div", null, [
                                        e("span", null, t(Q.$t("amount")), 1),
                                        e("span", null, t(a(ve)(g.price)), 1),
                                      ]),
                                      e("div", null, [
                                        e("span", null, t(Q.$t("type")), 1),
                                        e("span", null, t(g.withdrawName), 1),
                                      ]),
                                      e("div", null, [
                                        e("span", null, t(Q.$t("time")), 1),
                                        e("span", null, t(g.addTime), 1),
                                      ]),
                                      e("div", null, [
                                        e("span", null, t(Q.$t("orderNo")), 1),
                                        e("span", null, t(g.withdrawNumber), 1),
                                        h(
                                          j,
                                          {
                                            onClick: (Y) =>
                                              a(De)(
                                                g.withdrawNumber.toString()
                                              ),
                                            name: "copy",
                                          },
                                          null,
                                          8,
                                          ["onClick"]
                                        ),
                                      ]),
                                      e("div", null, [
                                        e(
                                          "span",
                                          null,
                                          t(Q.$t("remarksContent")),
                                          1
                                        ),
                                      ]),
                                      e("div", null, [
                                        w(
                                          " <span>{{ $t('remarksContent') }}</span> "
                                        ),
                                        _e(
                                          e(
                                            "textarea",
                                            {
                                              class: "textarea",
                                              name: "remark",
                                              cols: "30",
                                              rows: "10",
                                              readonly: !0,
                                              "onUpdate:modelValue": (Y) =>
                                                (g.remark = Y),
                                            },
                                            null,
                                            8,
                                            Sm
                                          ),
                                          [
                                            [
                                              Lt,
                                              (g == null ? void 0 : g.remark) &&
                                                (g == null
                                                  ? void 0
                                                  : g.remark.trim()) != "",
                                            ],
                                            [Pe, g.remark],
                                          ]
                                        ),
                                      ]),
                                    ]),
                                  ]
                                )
                              )
                            ),
                            128
                          )),
                    ],
                    2
                  ),
                ]),
                _: 1,
              },
              8,
              ["list", "page-query", "api", "is-auto-load"]
            ),
          ])
        );
      };
    },
  });
const Rm = ie(Nm, [
    ["__scopeId", "data-v-e4760c44"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/wallet/WithdrawHistory/index.vue",
    ],
  ]),
  Y0 = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: Rm },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  Dm = { key: 0 },
  Am = { class: "info" },
  Um = { class: "state_txt" },
  Bm = { class: "tip" },
  Pm = ["src"],
  Wm = { class: "btn_group" },
  Om = ["src"],
  Lm = ["src"],
  Mm = oe({
    __name: "RechargeDetailHeader",
    props: {
      state: { type: Number, required: !0 },
      info: { type: null, required: !0 },
    },
    emits: ["onClickRight", "appeal", "appealAdmin"],
    setup(y, { emit: l }) {
      const v = y,
        { t: c } = Ie(),
        u = q(() => p.value.find((b) => b.state === v.state)),
        i = q(() => {
          var b;
          return (b = p.value.find((s) => s.state === v.state)) == null
            ? void 0
            : b.state;
        }),
        p = S([
          {
            state: 1,
            text: c("rechargeState0"),
            tip: c("rdhTip1"),
            tip2: c("tipPlaWaitPaciently"),
            icon: ge("wallet/recharge", "wait"),
            className: "wait",
          },
          {
            state: 4,
            text: c("completed"),
            tip: c("c2cTip7"),
            tip2: c("c2cTip8"),
            icon: ge("wallet/recharge", "success"),
            className: "success",
          },
          {
            state: 5,
            text: c("rechargeState4"),
            tip: c("rdhTip2"),
            tip2: c("rdhTip3"),
            icon: ge("wallet/recharge", "fail"),
            className: "fail",
          },
          {
            state: 7,
            text: c("rechargeState1"),
            tip: c("rdhTip4"),
            tip2: c("rdhTip5"),
            icon: ge("wallet/recharge", "timeout"),
            className: "timeout",
          },
          {
            state: 6,
            text: c("cancelled"),
            tip: "",
            icon: ge("wallet/recharge", "cancel"),
            className: "cancel",
          },
          {
            state: 3,
            text: c("c2cState3"),
            tip: c("c2cTip5"),
            tip2: c("c2cTip6"),
            icon: ge("wallet/recharge", "appeal"),
            className: "appeal",
          },
          {
            state: 8,
            text: c("c2cState14"),
            tip: c("amountError1"),
            tip2: c("c2cTip33"),
            icon: ge("wallet/recharge", "amount_error"),
            className: "appeal",
          },
        ]),
        _ = () => {
          l("onClickRight");
        },
        $ = () => {
          ks.go(-1);
        };
      return (
        Ge(
          () => v.info,
          (b) => {
            v.state === 6 &&
              (p.value[4].tip = b == null ? void 0 : b.cancelReason);
          },
          { immediate: !0 }
        ),
        (b, s) => {
          var d, R, C, A, N, f, T, k, I;
          const m = L("NavBar");
          return (
            n(),
            o(
              "div",
              {
                class: ee([
                  "upi_detail_header",
                  (d = u.value) == null ? void 0 : d.className,
                ]),
              },
              [
                h(
                  m,
                  {
                    title: "",
                    "left-arrow": "",
                    onClickLeft: $,
                    onClickRight: _,
                  },
                  {
                    right: te(() => [
                      p.value === 3
                        ? (n(), o("div", Dm, t(b.$t("concelOrder")), 1))
                        : w("v-if", !0),
                    ]),
                    _: 1,
                  }
                ),
                e("div", Am, [
                  e("div", Um, [
                    V(t((R = u.value) == null ? void 0 : R.text) + " ", 1),
                    ((C = b.info) == null ? void 0 : C.state) === 1
                      ? (n(),
                        Te(
                          tn,
                          {
                            "start-time":
                              (A = b.info) == null ? void 0 : A.endTime,
                            "end-time":
                              (N = b.info) == null ? void 0 : N.serviceTime,
                            "class-name": "state_txt",
                            key: (f = b.info) == null ? void 0 : f.id,
                          },
                          null,
                          8,
                          ["start-time", "end-time"]
                        ))
                      : w("v-if", !0),
                  ]),
                  e("div", Bm, [
                    e(
                      "div",
                      null,
                      t((T = u.value) == null ? void 0 : T.tip),
                      1
                    ),
                    e(
                      "div",
                      null,
                      t((k = u.value) == null ? void 0 : k.tip2),
                      1
                    ),
                  ]),
                ]),
                e(
                  "img",
                  {
                    src: (I = u.value) == null ? void 0 : I.icon,
                    class: "state_img",
                    alt: "",
                  },
                  null,
                  8,
                  Pm
                ),
                e("div", Wm, [
                  i.value === 7
                    ? (n(),
                      o(
                        "div",
                        {
                          key: 0,
                          class: "appeal",
                          onClick:
                            s[0] ||
                            (s[0] = () => {
                              l("appeal");
                            }),
                        },
                        [
                          e(
                            "img",
                            {
                              src: a(ge)("wallet/recharge/detail", "appeal"),
                              alt: "",
                            },
                            null,
                            8,
                            Om
                          ),
                          V(" " + t(b.$t("appeal")), 1),
                        ]
                      ))
                    : w("v-if", !0),
                  i.value === 3
                    ? (n(),
                      o(
                        "div",
                        {
                          key: 1,
                          class: "appeal_admin",
                          onClick:
                            s[1] ||
                            (s[1] = () => {
                              l("appealAdmin");
                            }),
                        },
                        t(b.$t("AppealsAdmin")),
                        1
                      ))
                    : w("v-if", !0),
                  i.value === 7 || i.value === 3 || i.value === 1
                    ? (n(),
                      o(
                        "div",
                        {
                          key: 2,
                          class: "cancel",
                          onClick:
                            s[2] ||
                            (s[2] = () => {
                              l("onClickRight");
                            }),
                        },
                        [
                          e(
                            "img",
                            { src: a(ge)("common", "close"), alt: "" },
                            null,
                            8,
                            Lm
                          ),
                          V(" " + t(b.$t("concelOrder")), 1),
                        ]
                      ))
                    : w("v-if", !0),
                ]),
              ],
              2
            )
          );
        }
      );
    },
  });
const qm = ie(Mm, [
    ["__scopeId", "data-v-fb8ab76f"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/components/Wallet/Recharge/RechargeDetailHeader.vue",
    ],
  ]),
  sa = (y) => (Oe("data-v-f3187262"), (y = y()), Le(), y),
  Vm = { key: 0, style: { padding: "20px 16px 0" } },
  jm = { class: "order_info" },
  xm = { class: "title" },
  Hm = ["src"],
  Em = sa(() => e("div", { class: "dir" }, null, -1)),
  Fm = { class: "order_info_box" },
  zm = { class: "order_info_item" },
  Km = { class: "title" },
  Gm = { class: "amount" },
  Qm = { class: "order_info_item" },
  Ym = { class: "title" },
  Zm = { class: "order_info_item" },
  Xm = { class: "title" },
  Jm = { class: "order_info_item" },
  ef = { class: "title" },
  tf = { class: "time" },
  af = { key: 0, class: "order_info_item" },
  nf = { class: "title" },
  sf = { class: "time" },
  lf = sa(() => e("div", { class: "divider" }, null, -1)),
  of = { class: "order_info_box" },
  rf = { class: "order_info_item" },
  cf = sa(() => e("div", { class: "title" }, "UTR", -1)),
  df = { class: "order_num" },
  uf = ["src"],
  vf = { class: "order_info_item" },
  pf = { class: "title" },
  _f = { class: "order_num" },
  hf = ["src"],
  mf = { class: "order_info_item" },
  ff = { class: "title" },
  wf = { class: "time" },
  yf = { class: "upi_info" },
  gf = { class: "upi_title" },
  $f = { class: "order_info_box" },
  kf = { class: "order_info_item" },
  bf = sa(() => e("div", { class: "title" }, "UPI", -1)),
  Cf = { class: "order_num" },
  Tf = ["src"],
  If = { key: 1, class: "upi_info" },
  Sf = { class: "upi_title" },
  Nf = ["src"],
  Rf = { key: 2 },
  Df = { class: "upi_info" },
  Af = { class: "upi_title tit_img" },
  Uf = ["src", "onClick"],
  Bf = { key: 0, class: "upi_info" },
  Pf = { class: "upi_title tit_video" },
  Wf = { style: { width: "100%" }, controls: "" },
  Of = ["src"],
  Lf = oe({
    __name: "index",
    setup(y) {
      const l = fe(),
        v = S(3),
        c = S(),
        u = S(-1),
        i = S(),
        p = S(),
        _ = Ve(),
        $ = q(() => {
          var T, k;
          return !!(
            ((T = c.value) != null && T.isAppealCompleted) ||
            [4, 3, 7, 1].includes((k = c.value) == null ? void 0 : k.state)
          );
        }),
        b = q(() => {
          var f, T;
          if ((f = c.value) != null && f.ossUrls)
            return (
              _.getOSSUrl +
                "/" +
                JSON.parse(
                  ((T = c.value) == null ? void 0 : T.ossUrls) || "[]"
                )[0].fileUrl || ""
            );
        }),
        s = q(() => {
          var f, T;
          return (f = c.value) != null && f.withdrawOssUrls
            ? JSON.parse(
                (T = c.value) == null ? void 0 : T.withdrawOssUrls
              ).filter((k) => k.fileType === 1)
            : [];
        }),
        m = q(() => {
          var f, T, k;
          return (f = c.value) != null && f.withdrawOssUrls
            ? (k = JSON.parse(
                (T = c.value) == null ? void 0 : T.withdrawOssUrls
              ).filter((I) => I.fileType === 2)[0]) == null
              ? void 0
              : k.fileUrl
            : [];
        }),
        d = async (f) => {
          const T = await ae(ma({ orderId: f }));
          T &&
            ((c.value = T.data),
            (i.value = T.data),
            (u.value = T.data.state),
            c.value.state === 4 && (v.value = 4),
            c.value.state === 5 && c.value.isAppealCompleted && (v.value = 4),
            u.value !== 1 && p.value && clearInterval(p.value),
            (u.value === 3 || u.value === 7) && N());
        },
        R = () => {
          var f;
          l.push({
            name: "CancelRecharge",
            query: { orderNo: (f = c.value) == null ? void 0 : f.id },
          });
        },
        C = async () => {
          var f, T, k;
          try {
            await ae(bs({ orderId: (f = c.value) == null ? void 0 : f.id })),
              await d((T = c.value) == null ? void 0 : T.id),
              Ot({ message: "申诉成功", type: "success" }),
              A(),
              (u.value = (k = c.value) == null ? void 0 : k.state);
          } catch {}
        },
        A = () => {
          var f;
          Tawk_API.toggle(),
            window.Tawk_API.setAttributes(
              {
                order: (f = c.value) == null ? void 0 : f.id,
                store: "recharge",
              },
              function (T) {}
            );
        },
        N = () => {
          let f = "https://embed.tawk.to/6452138631ebfa0fe7fbb175/1hb0ug9qm";
          if (!document.getElementById("tawk-chatjs")) {
            let T = document.createElement("script");
            (T.id = "tawk-chatjs"),
              (T.async = !0),
              (T.src = f),
              document.head.appendChild(T);
          }
        };
      return (
        Ce(() => {
          u.value = Number(l.currentRoute.value.query.state);
          const f = Number(l.currentRoute.value.query.orderNo) || -1;
          d(f),
            u.value === 1
              ? (p.value = setInterval(() => {
                  d(f);
                }, 5e3))
              : clearInterval(p.value),
            (u.value === 3 || u.value === 7) && N();
        }),
        qt(() => {
          p.value && clearInterval(p.value);
        }),
        (f, T) => {
          var I, D, O, K, P, z, Q, G, F, j, W, U, E;
          const k = L("van-divider");
          return (
            n(),
            o("div", null, [
              (n(),
              Te(
                qm,
                {
                  state: u.value,
                  info: i.value,
                  onOnClickRight: R,
                  onAppeal: C,
                  onAppealAdmin: A,
                  key: u.value,
                },
                null,
                8,
                ["state", "info"]
              )),
              $.value
                ? (n(),
                  o("div", Vm, [
                    h(
                      Xa,
                      {
                        state: v.value,
                        type:
                          ((I = c.value) != null && I.isAppealCompleted) ||
                          ((D = c.value) == null ? void 0 : D.state) === 3
                            ? 2
                            : 1,
                      },
                      null,
                      8,
                      ["state", "type"]
                    ),
                  ]))
                : w("v-if", !0),
              e("div", jm, [
                e("div", xm, [
                  e(
                    "img",
                    { src: a($e)("wallet", "upi"), alt: "" },
                    null,
                    8,
                    Hm
                  ),
                  e("span", null, "New UPI " + t(f.$t("recharge")), 1),
                ]),
                Em,
                e("div", Fm, [
                  e("div", zm, [
                    e("div", Km, t(f.$t("orderAmount")), 1),
                    e(
                      "span",
                      Gm,
                      t(a(ve)((O = c.value) == null ? void 0 : O.orderAmount)),
                      1
                    ),
                  ]),
                  e("div", Qm, [
                    e("div", Ym, t(f.$t("actualAmount")), 1),
                    e(
                      "span",
                      null,
                      t(a(ve)((K = c.value) == null ? void 0 : K.finalAmount)),
                      1
                    ),
                  ]),
                  e("div", Zm, [
                    e("div", Xm, t(f.$t("award")), 1),
                    e(
                      "span",
                      null,
                      t(
                        a(ve)((P = c.value) == null ? void 0 : P.discountAmount)
                      ),
                      1
                    ),
                  ]),
                  e("div", Jm, [
                    e("div", ef, t(f.$t("orderTime")), 1),
                    e(
                      "span",
                      tf,
                      t((z = c.value) == null ? void 0 : z.createTime),
                      1
                    ),
                  ]),
                  ((Q = c.value) == null ? void 0 : Q.state) === 8
                    ? (n(),
                      o("div", af, [
                        e("div", nf, t(f.$t("c2cTip47")), 1),
                        e(
                          "span",
                          sf,
                          t((G = c.value) == null ? void 0 : G.lastUpdateTime),
                          1
                        ),
                      ]))
                    : w("v-if", !0),
                ]),
                lf,
                e("div", of, [
                  e("div", rf, [
                    cf,
                    e("div", df, [
                      e(
                        "span",
                        null,
                        t((F = c.value) == null ? void 0 : F.transactionNo),
                        1
                      ),
                      e(
                        "img",
                        {
                          src: a(ge)("wallet/recharge", "copy1"),
                          alt: "",
                          onClick:
                            T[0] ||
                            (T[0] = (H) => {
                              var M;
                              return a(De)(
                                ((M = c.value) == null
                                  ? void 0
                                  : M.transactionNo) || "-"
                              );
                            }),
                        },
                        null,
                        8,
                        uf
                      ),
                    ]),
                  ]),
                  e("div", vf, [
                    e("div", pf, t(f.$t("orderNo")), 1),
                    e("div", _f, [
                      e(
                        "span",
                        null,
                        t((j = c.value) == null ? void 0 : j.orderNo),
                        1
                      ),
                      e(
                        "img",
                        {
                          src: a(ge)("wallet/recharge", "copy1"),
                          alt: "",
                          onClick:
                            T[1] ||
                            (T[1] = (H) => {
                              var M;
                              return a(De)(
                                ((M = c.value) == null ? void 0 : M.orderNo) ||
                                  "-"
                              );
                            }),
                        },
                        null,
                        8,
                        hf
                      ),
                    ]),
                  ]),
                  e("div", mf, [
                    e("div", ff, t(f.$t("PaymentTime")), 1),
                    e(
                      "span",
                      wf,
                      t((W = c.value) == null ? void 0 : W.confrimBeginTime),
                      1
                    ),
                  ]),
                ]),
              ]),
              e("div", yf, [
                e("div", gf, t(f.$t("information")), 1),
                h(k),
                e("div", $f, [
                  e("div", kf, [
                    bf,
                    e("div", Cf, [
                      e(
                        "span",
                        null,
                        t(
                          ((U = c.value) == null
                            ? void 0
                            : U.sellerAccountNo) || "--"
                        ),
                        1
                      ),
                      e(
                        "img",
                        {
                          src: a(ge)("wallet/recharge", "copy1"),
                          alt: "",
                          onClick:
                            T[2] ||
                            (T[2] = (H) => {
                              var M;
                              return a(De)(
                                ((M = c.value) == null
                                  ? void 0
                                  : M.sellerAccountNo) || "-"
                              );
                            }),
                        },
                        null,
                        8,
                        Tf
                      ),
                    ]),
                  ]),
                ]),
              ]),
              ((E = c.value) == null ? void 0 : E.state) !== 8
                ? (n(),
                  o("div", If, [
                    e("div", Sf, t(f.$t("c2cTip50")), 1),
                    h(k),
                    e(
                      "img",
                      {
                        src: b.value,
                        class: "pay_img",
                        alt: "",
                        onClick:
                          T[3] ||
                          (T[3] = () => {
                            a(va)({ images: [b.value || ""], closeable: !0 });
                          }),
                      },
                      null,
                      8,
                      Nf
                    ),
                  ]))
                : (n(),
                  o("div", Rf, [
                    e("div", Df, [
                      e("div", Af, t(f.$t("c2cTip48")), 1),
                      h(k),
                      (n(!0),
                      o(
                        ne,
                        null,
                        Ne(
                          s.value,
                          (H) => (
                            n(),
                            o(
                              "img",
                              {
                                src: a(_).getOSSUrl + "/" + H.fileUrl,
                                class: "withdraw_img",
                                alt: "",
                                onClick: () => {
                                  a(va)({
                                    images: [a(_).getOSSUrl + "/" + H.fileUrl],
                                    closeable: !0,
                                  });
                                },
                              },
                              null,
                              8,
                              Uf
                            )
                          )
                        ),
                        256
                      )),
                    ]),
                    m.value
                      ? (n(),
                        o("div", Bf, [
                          e("div", Pf, t(f.$t("c2cTip49")), 1),
                          h(k),
                          e("video", Wf, [
                            e(
                              "source",
                              { src: a(_).getOSSUrl + "/" + m.value },
                              null,
                              8,
                              Of
                            ),
                          ]),
                        ]))
                      : w("v-if", !0),
                  ])),
              w(` <div class="btn_group">
			<div class="appeal" v-if="orderDetail?.state === 7" @click="handleAppeal">{{ $t('appeal') }}</div>
			<div class="appeal_admin" v-if="orderDetail?.state === 3" @click="handleAppealAdmin">{{ $t('AppealsAdmin') }}</div>
			<div
				class="cancel"
				@click="handleCancelOrder"
				v-if="orderDetail?.state === 7 || orderDetail?.state === 3 || orderDetail?.state === 1"
			>
				{{ $t('concelOrder') }}
			</div>
		</div> `),
            ])
          );
        }
      );
    },
  });
const Mf = ie(Lf, [
    ["__scopeId", "data-v-f3187262"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/wallet/RechargeHistory/RechargeUpiDetail/index.vue",
    ],
  ]),
  Z0 = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: Mf },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  qf = { class: "chooseBank__container" },
  Vf = { class: "search" },
  jf = ["placeholder"],
  xf = { class: "chooseBank__container-content" },
  Hf = { class: "chooseBank__container-content-items" },
  Ef = { class: "ar-1px-b" },
  Ff = ["onClick"],
  zf = { class: "chooseBank__container-content-items__title" },
  Kf = ["src"],
  Gf = oe({
    __name: "index",
    emits: ["onSelectItem"],
    setup(y, { emit: l }) {
      const v = S("");
      let c = Be([]),
        u = S([]);
      function i(_) {
        l("onSelectItem", _);
      }
      async function p() {
        const _ = await ae(kt({ withdrawid: 1 }));
        _ && ((c = _.data.banklist), (u.value = c));
      }
      return (
        Ge(v, () => {
          c.length > 0 &&
            (u.value = c.filter(
              (_) =>
                _.bankName.toLowerCase().indexOf(v.value.toLowerCase()) !== -1
            ));
        }),
        Ce(() => {
          p();
        }),
        (_, $) => {
          const b = L("van-icon");
          return (
            n(),
            o("div", qf, [
              e("div", Vf, [
                h(b, { name: "search", size: "35" }),
                _e(
                  e(
                    "input",
                    {
                      placeholder: _.$t("phSearchBank"),
                      "onUpdate:modelValue":
                        $[0] || ($[0] = (s) => (v.value = s)),
                    },
                    null,
                    8,
                    jf
                  ),
                  [[Pe, v.value, void 0, { trim: !0 }]]
                ),
              ]),
              e("div", xf, [
                e("div", Hf, [
                  e("div", Ef, t(_.$t("selectBank")), 1),
                  (n(!0),
                  o(
                    ne,
                    null,
                    Ne(
                      a(u),
                      (s) => (
                        n(),
                        o(
                          "div",
                          {
                            key: s.bankID,
                            class:
                              "chooseBank__container-content-items__item ar-1px-b",
                            onClick: (m) => i(s),
                          },
                          [
                            e("div", zf, [
                              e(
                                "img",
                                { src: s.bankLogo, alt: "" },
                                null,
                                8,
                                Kf
                              ),
                              e("span", null, t(s.bankName), 1),
                            ]),
                          ],
                          8,
                          Ff
                        )
                      )
                    ),
                    128
                  )),
                ]),
              ]),
            ])
          );
        }
      );
    },
  });
const sn = ie(Gf, [
    ["__scopeId", "data-v-c1c91417"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/wallet/Withdraw/ChooseBank/index.vue",
    ],
  ]),
  X0 = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: sn },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  Qf = { class: "addBankCard__container" },
  Yf = { key: 0, class: "addBankCard__container-content" },
  Zf = { class: "addBankCard__container-content-top" },
  Xf = ["src"],
  Jf = { class: "addBankCard__container-content-item" },
  e1 = { class: "label" },
  t1 = { class: "addBankCard__container-content-item" },
  a1 = { class: "label" },
  n1 = ["placeholder", "readonly"],
  s1 = { key: 0, class: "red" },
  l1 = { key: 1, class: "red" },
  o1 = { class: "addBankCard__container-content-item" },
  i1 = { class: "label" },
  r1 = ["placeholder"],
  c1 = { class: "addBankCard__container-content-item" },
  d1 = { class: "label phone_icon" },
  u1 = ["placeholder"],
  v1 = { key: 0, class: "addBankCard__container-content-item" },
  p1 = { class: "label" },
  _1 = ["placeholder"],
  h1 = { key: 1, class: "addBankCard__container-content-item" },
  m1 = { class: "label" },
  f1 = ["placeholder"],
  w1 = { key: 2, class: "addBankCard__container-content-item" },
  y1 = { class: "label" },
  g1 = ["placeholder"],
  $1 = { key: 3, class: "addBankCard__container-content-item" },
  k1 = { class: "label" },
  b1 = ["placeholder"],
  C1 = { class: "addBankCard__container-content-btn" },
  T1 = { key: 1 },
  I1 = oe({
    __name: "index",
    setup(y) {
      const { t: l } = Ie(),
        v = S(0),
        { setLoading: c } = et(),
        u = Jt(),
        i = fe(),
        { isOpenWithdraw: p, isOpenAddBankCardOpenEmail: _ } = bt(),
        $ = i.currentRoute.value.query.fromV || "Withdraw-BankCard",
        b = S(),
        { iseditor: s, onInput: m, setUL: d, onLoad: R, makeTxt: C } = _t(),
        A = q(() => (b.value ? b.value : l("addCardMsg1")));
      function N(M) {
        (P.bankid = M.bankID), (b.value = M.bankName), (v.value = 0);
      }
      const f = q(() =>
          v.value == 0 ? l("titleAddBankCard") : l("selectBank")
        ),
        T = S(!1),
        k = S(!1),
        I = S(!1),
        D = Ve(),
        O = q(() => D.getDollarSign);
      O.value &&
        ((T.value = ["₫", "K"].includes(O.value)),
        (k.value = O.value == "₹"),
        (I.value = O.value == "৳"));
      function K() {
        if (v.value > 0) return (v.value = 0);
        i.replace({ name: $, query: { type: "Add" } });
      }
      const P = Be({
          smsCode: "",
          ifsccode: "",
          bankid: 0,
          beneficiaryname: "",
          accountno: "",
          email: "",
          mobileno: "",
          bankcitycode: "",
          bankprovincecode: "",
          bankbranchaddress: "",
          type: "",
          codeType: Je.addBankCard,
        }),
        Q = Ct({
          content: () =>
            h(
              Tt,
              {
                type: P.type,
                "onUpdate:type": (M) => (P.type = M),
                code: P.smsCode,
                "onUpdate:code": (M) => (P.smsCode = M),
                onConfirm: W,
                codeType: Je.addBankCard,
              },
              null
            ),
          beforeClose: () => {
            P.smsCode = "";
          },
        }),
        G = q(
          () =>
            !(
              P.beneficiaryname.trim().length == 0 ||
              P.accountno.trim().length == 0 ||
              P.mobileno.trim().length == 0 ||
              (!k.value &&
                !I.value &&
                P.bankbranchaddress.trim().length == 0) ||
              P.bankid == 0 ||
              (k.value == !0 && P.ifsccode.trim().length == 0) ||
              (I.value == !0 && P.ifsccode.trim().length == 0)
            )
        ),
        F = () => {
          const M = localStorage.getItem("numberType") || u.userForm.numberType;
          if (!G.value) return !1;
          if (P.bankid == 0)
            return re({ message: l("addCardMsg1"), wordBreak: "break-word" });
          if (P.beneficiaryname.toString().trim().length == 0)
            return re({ message: l("addCardMsg2"), wordBreak: "break-word" });
          if (P.accountno.toString().trim().length == 0)
            return re({ message: l("addCardMsg3"), wordBreak: "break-word" });
          {
            let g;
            if (O.value == "R$") {
              if (((g = /^[0-9\-]{6,25}$/), P.accountno.indexOf("-") == -1))
                return re({ message: l("code212"), wordBreak: "break-word" });
            } else g = /^[0-9]{6,25}$/;
            if (!g.test(P.accountno))
              return re({ message: l("code212"), wordBreak: "break-word" });
          }
          if (
            A.value.toUpperCase() == "STATE BANK OF INDIA" &&
            P.accountno.toString().trim().charAt(0) == "0"
          )
            return re({
              message: l("addBC1", [A.value]),
              wordBreak: "break-word",
            });
          if (P.mobileno.toString().trim().length == 0)
            return re({ message: l("addCardMsg4"), wordBreak: "break-word" });
          if (!ya(M, P.mobileno.trim().length))
            return re({ message: l("wrongTel"), wordBreak: "break-word" });
          if (
            P.bankbranchaddress.toString().trim().length == 0 &&
            !k.value &&
            !I.value
          )
            return re({ message: l("addCardMsg5"), wordBreak: "break-word" });
          if (_.value && P.email.toString().trim().length == 0)
            return re({ message: l("addCardMsg6"), wordBreak: "break-word" });
          if (k.value == !0) {
            if (P.ifsccode.trim().length == 0)
              return re({
                message: l("phEnter") + l("IFSCCode"),
                wordBreak: "break-word",
              });
            if (!/^[A-Za-z]{4}0[A-Za-z0-9]{6}$/.test(P.ifsccode))
              return re({
                message: l("IFSCCode") + l("formatErr"),
                wordBreak: "break-word",
              });
          }
          return _.value && !Ga.email1.test(P.email)
            ? re({ message: l(Qa.email), wordBreak: "break-word" })
            : I.value == !0 && P.ifsccode.trim().length == 0
            ? re({
                message: l("phEnter") + " Routing Number",
                wordBreak: "break-word",
              })
            : !0;
        };
      async function j() {
        if (((P.smsCode = ""), F() === !0)) {
          if (p.value) return Q.open();
          await W();
        }
      }
      async function W() {
        const M = localStorage.getItem("numberType") || u.userForm.numberType;
        c(!0),
          (P.beneficiaryname = P.beneficiaryname.trim()),
          (await ae(Cs(Object.assign({}, P, { mobileno: M + P.mobileno })))) &&
            (Ze(l("addedSuccessfully")),
            Q.close(),
            await i.replace({ name: $, query: { type: "Add" }, replace: !0 })),
          c(!1);
      }
      function U() {
        O.value == "R$"
          ? (P.accountno = P.accountno.replace(/[^\d\-]+/g, ""))
          : (P.accountno = P.accountno.replace(/[^\d]+/g, ""));
      }
      const E = () => {
        (P.ifsccode = P.ifsccode.replace(/[^a-zA-Z0-9]/g, "")),
          d(P, "ifsccode");
      };
      function H() {
        v.value = 2;
      }
      return (
        R(P, "beneficiaryname"),
        (M, g) => {
          const J = L("NavBar"),
            Y = L("svg-icon"),
            le = L("van-icon");
          return (
            n(),
            o("div", Qf, [
              h(
                J,
                { title: f.value, "left-arrow": "", onClickLeft: K },
                null,
                8,
                ["title"]
              ),
              v.value == 0
                ? (n(),
                  o("div", Yf, [
                    e("div", Zf, [
                      e("img", { src: a($e)("wallet", "hint") }, null, 8, Xf),
                      e(
                        "span",
                        null,
                        t(M.$t("tipBindUrOwnCardToEnsureFundSafety")),
                        1
                      ),
                    ]),
                    e("div", Jf, [
                      e("div", e1, [
                        h(Y, { name: "bank" }),
                        V(" " + t(M.$t("selectBank")), 1),
                      ]),
                      e("div", { class: "selectB", onClick: H }, [
                        V(t(A.value) + " ", 1),
                        h(le, { name: "arrow" }),
                      ]),
                    ]),
                    w("验证收款人姓名"),
                    e("div", t1, [
                      e("div", a1, [
                        h(Y, { name: "name" }),
                        V(" " + t(M.$t("payeeName")), 1),
                      ]),
                      _e(
                        e(
                          "input",
                          {
                            placeholder: M.$t("phEnterPayeeName"),
                            "onUpdate:modelValue":
                              g[0] || (g[0] = (we) => (P.beneficiaryname = we)),
                            maxlength: "50",
                            onInput:
                              g[1] ||
                              (g[1] = (we) => a(C)(P, "beneficiaryname")),
                            readonly: a(s),
                          },
                          null,
                          40,
                          n1
                        ),
                        [[Pe, P.beneficiaryname, void 0, { trim: !0 }]]
                      ),
                      T.value
                        ? (n(), o("span", s1, t(M.$t("validateDesc21")), 1))
                        : w("v-if", !0),
                      T.value
                        ? (n(),
                          o(
                            "p",
                            l1,
                            t(M.$t("example")) + " : DINH THI HUYEN",
                            1
                          ))
                        : w("v-if", !0),
                    ]),
                    e("div", o1, [
                      e("div", i1, [
                        h(Y, { name: "bankCard" }),
                        V(" " + t(M.$t("bankcardNo")), 1),
                      ]),
                      _e(
                        e(
                          "input",
                          {
                            placeholder: M.$t("phEnterBankcardNo"),
                            "onUpdate:modelValue":
                              g[2] || (g[2] = (we) => (P.accountno = we)),
                            maxlength: "25",
                            onInput: U,
                          },
                          null,
                          40,
                          r1
                        ),
                        [[Pe, P.accountno, void 0, { trim: !0 }]]
                      ),
                    ]),
                    e("div", c1, [
                      e("div", d1, [
                        h(Y, { name: "phone" }),
                        V(" " + t(M.$t("tel")), 1),
                      ]),
                      _e(
                        e(
                          "input",
                          {
                            placeholder: M.$t("phEnterPayeeTel"),
                            "onUpdate:modelValue":
                              g[3] || (g[3] = (we) => (P.mobileno = we)),
                            maxlength: "12",
                            onInput:
                              g[4] || (g[4] = (we) => a(m)(P, "mobileno")),
                          },
                          null,
                          40,
                          u1
                        ),
                        [[Pe, P.mobileno, void 0, { trim: !0 }]]
                      ),
                    ]),
                    a(_)
                      ? (n(),
                        o("div", v1, [
                          e("div", p1, [
                            h(Y, { name: "email" }),
                            V(" " + t(M.$t("email")), 1),
                          ]),
                          _e(
                            e(
                              "input",
                              {
                                type: "text",
                                placeholder: M.$t("inputemail"),
                                "onUpdate:modelValue":
                                  g[5] || (g[5] = (we) => (P.email = we)),
                                maxlength: "250",
                              },
                              null,
                              8,
                              _1
                            ),
                            [[Pe, P.email, void 0, { trim: !0 }]]
                          ),
                        ]))
                      : w("v-if", !0),
                    k.value
                      ? (n(),
                        o("div", h1, [
                          e("div", m1, [
                            h(Y, { name: "ifscCode" }),
                            V(" " + t(M.$t("IFSCCode")), 1),
                          ]),
                          _e(
                            e(
                              "input",
                              {
                                placeholder: M.$t("phEnter") + M.$t("IFSCCode"),
                                "onUpdate:modelValue":
                                  g[6] || (g[6] = (we) => (P.ifsccode = we)),
                                onInput: E,
                                maxlength: "11",
                              },
                              null,
                              40,
                              f1
                            ),
                            [[Pe, P.ifsccode, void 0, { trim: !0 }]]
                          ),
                        ]))
                      : w("v-if", !0),
                    I.value
                      ? (n(),
                        o("div", w1, [
                          e("div", y1, [
                            h(Y, { name: "address" }),
                            V(" Routing Number "),
                          ]),
                          _e(
                            e(
                              "input",
                              {
                                placeholder:
                                  M.$t("phEnter") + " Routing Number",
                                "onUpdate:modelValue":
                                  g[7] || (g[7] = (we) => (P.ifsccode = we)),
                              },
                              null,
                              8,
                              g1
                            ),
                            [[Pe, P.ifsccode, void 0, { trim: !0 }]]
                          ),
                        ]))
                      : w("v-if", !0),
                    !k.value && !I.value
                      ? (n(),
                        o("div", $1, [
                          e("div", k1, [
                            h(Y, { name: "address" }),
                            V(" " + t(M.$t("branchBankAddr")), 1),
                          ]),
                          _e(
                            e(
                              "textarea",
                              {
                                class: "textarea",
                                name: "remark",
                                id: "",
                                cols: "30",
                                rows: "10",
                                placeholder: M.$t("phEnterBranchAddr"),
                                "onUpdate:modelValue":
                                  g[8] ||
                                  (g[8] = (we) => (P.bankbranchaddress = we)),
                                maxlength: "100",
                              },
                              null,
                              8,
                              b1
                            ),
                            [[Pe, P.bankbranchaddress, void 0, { trim: !0 }]]
                          ),
                        ]))
                      : w("v-if", !0),
                    e("div", C1, [
                      e(
                        "button",
                        { class: ee({ active: G.value }), onClick: j },
                        t(M.$t("save")),
                        3
                      ),
                    ]),
                  ]))
                : (n(),
                  o("div", T1, [
                    w("选择银行卡"),
                    h(sn, { onOnSelectItem: N }),
                  ])),
            ])
          );
        }
      );
    },
  });
const S1 = ie(I1, [
    ["__scopeId", "data-v-1726638e"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/wallet/Withdraw/AddBankCard/index.vue",
    ],
  ]),
  J0 = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: S1 },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  N1 = { class: "addKBZ" },
  R1 = { class: "addKBZ-top" },
  D1 = ["src"],
  A1 = { class: "addKBZ-item" },
  U1 = { class: "label" },
  B1 = { class: "selectB" },
  P1 = { class: "addKBZ-item" },
  W1 = { class: "label" },
  O1 = ["placeholder", "readonly"],
  L1 = { class: "addKBZ-item" },
  M1 = { class: "label" },
  q1 = ["placeholder"],
  V1 = oe({
    __name: "index",
    setup(y) {
      const {
          iseditor: l,
          onInput: v,
          checkAccoutNo: c,
          onLoad: u,
          makeTxt: i,
        } = _t(),
        { t: p } = Ie(),
        _ = fe(),
        { setLoading: $ } = et();
      let b = Be([]);
      const s = S(""),
        { isOpenWithdraw: m } = bt(),
        d = Be({
          smsCode: "",
          withdrawId: 8,
          bankId: 0,
          mobileNo: "",
          beneficiaryName: "",
          type: "",
          codeType: Je.addKBZ,
        }),
        R = q(
          () =>
            !(
              d.mobileNo.trim().length == 0 ||
              d.bankId == 0 ||
              d.beneficiaryName.trim().length == 0
            )
        );
      async function C() {
        const D = await ae(kt({ withdrawid: 8 }));
        D &&
          ((b = D.data.banklist),
          (s.value = b.length > 0 ? b[0].bankName : ""),
          (d.bankId = b.length > 0 ? b[0].bankID : 0));
      }
      Ce(async () => {
        await C();
      });
      const A = () =>
          !R.value || !localStorage.getItem("numberType")
            ? !1
            : d.bankId == 0
            ? re({ message: p("addCardMsg1"), wordBreak: "break-word" })
            : d.beneficiaryName.toString().trim().length == 0
            ? re({ message: p("phEnterName"), wordBreak: "break-word" })
            : d.mobileNo.toString().trim().length == 0
            ? re({ message: p("addCardMsg4"), wordBreak: "break-word" })
            : c(d.mobileNo, p("tel") + p("formatErr"))
            ? ya(localStorage.getItem("numberType"), d.mobileNo.trim().length)
              ? !0
              : re({ message: p("wrongTel"), wordBreak: "break-word" })
            : void 0,
        f = Ct({
          content: () =>
            h(
              Tt,
              {
                type: d.type,
                "onUpdate:type": (D) => (d.type = D),
                code: d.smsCode,
                "onUpdate:code": (D) => (d.smsCode = D),
                onConfirm: k,
                codeType: Je.addKBZ,
              },
              null
            ),
          beforeClose: () => {
            d.smsCode = "";
          },
        });
      async function T() {
        if (A() === !0) {
          if (((d.smsCode = ""), m.value)) return f.open();
          await k();
        }
      }
      async function k() {
        $(!0),
          (await ae(ea(d))) &&
            (f.close(),
            _.replace({
              name: "Withdraw",
              query: { type: "Add" },
              replace: !0,
            })),
          $(!1);
      }
      function I() {
        _.replace({ name: "Withdraw", query: { type: "Add" } });
      }
      return (
        u(d, "beneficiaryName"),
        (D, O) => {
          const K = L("NavBar"),
            P = L("svg-icon");
          return (
            n(),
            o("div", N1, [
              h(
                K,
                {
                  title: `${D.$t("addto")} KBZPay`,
                  "left-arrow": "",
                  onClickLeft: I,
                },
                null,
                8,
                ["title"]
              ),
              e("div", R1, [
                e("img", { src: a($e)("wallet", "hint") }, null, 8, D1),
                e("span", null, t(D.$t("WaveTip1")), 1),
              ]),
              e("div", A1, [
                e("div", U1, [
                  h(P, { name: "bank" }),
                  V(" " + t(D.$t("bankname")), 1),
                ]),
                e("div", B1, t(s.value), 1),
              ]),
              e("div", P1, [
                e("div", W1, [
                  h(P, { name: "name" }),
                  V(" " + t(D.$t("name")), 1),
                ]),
                _e(
                  e(
                    "input",
                    {
                      placeholder: D.$t("phEnterName"),
                      "onUpdate:modelValue":
                        O[0] || (O[0] = (z) => (d.beneficiaryName = z)),
                      maxlength: "50",
                      onInput:
                        O[1] || (O[1] = (z) => a(i)(d, "beneficiaryName")),
                      readonly: a(l),
                    },
                    null,
                    40,
                    O1
                  ),
                  [[Pe, d.beneficiaryName, void 0, { trim: !0 }]]
                ),
              ]),
              e("div", L1, [
                e("div", M1, [
                  h(P, { name: "phone" }),
                  V(" " + t(D.$t("tel")), 1),
                ]),
                _e(
                  e(
                    "input",
                    {
                      placeholder: D.$t("phEnterPayeeTel"),
                      "onUpdate:modelValue":
                        O[2] || (O[2] = (z) => (d.mobileNo = z)),
                      maxlength: 12,
                      onInput: O[3] || (O[3] = (z) => a(v)(d, "mobileNo")),
                    },
                    null,
                    40,
                    q1
                  ),
                  [[Pe, d.mobileNo, void 0, { trim: !0 }]]
                ),
              ]),
              e(
                "div",
                { class: ee(["addKBZ-btn", { active: R.value }]), onClick: T },
                t(D.$t("save")),
                3
              ),
            ])
          );
        }
      );
    },
  });
const j1 = ie(V1, [
    ["__scopeId", "data-v-ee22f671"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/wallet/Withdraw/AddKbz/index.vue",
    ],
  ]),
  ek = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: j1 },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  x1 = (y) => (Oe("data-v-9694f22e"), (y = y()), Le(), y),
  H1 = { class: "addBankCard__container" },
  E1 = { class: "addBankCard__container-content" },
  F1 = { class: "addBankCard__container-content-top" },
  z1 = { class: "addBankCard__container-content-top-item" },
  K1 = { class: "label" },
  G1 = ["readonly", "placeholder"],
  Q1 = { class: "addBankCard__container-content-top-item" },
  Y1 = x1(() => e("div", { class: "label" }, "CPF", -1)),
  Z1 = ["readonly", "placeholder"],
  X1 = { class: "addBankCard__container-content-top-item" },
  J1 = { class: "label" },
  ew = { class: "ar-searchbar" },
  tw = { class: "addBankCard__container-content-top-item" },
  aw = { class: "label" },
  nw = { class: "accountNo" },
  sw = { key: 0 },
  lw = ["placeholder"],
  ow = ["placeholder"],
  iw = { class: "addBankCard__container-content-btn" },
  rw = { class: "search" },
  cw = oe({
    __name: "index",
    setup(y) {
      const { getSelfCustomerServiceLink: l } = Xt({ ServerType: 2 }),
        { t: v } = Ie(),
        { setLoading: c } = et(),
        u = fe(),
        i = S(""),
        p = S(!1),
        _ = u.currentRoute.value.query.fromV || "Withdraw-PIX";
      function $() {
        u.replace({ name: _, query: { type: "Add" } });
      }
      const { isOpenWithdraw: b } = bt(),
        s = Be({
          bankId: 0,
          accountNo: "",
          name: "",
          cpf: "",
          smsCode: "",
          type: "",
          codeType: Je.addPIX,
          pixType: "",
        }),
        m = S(localStorage.getItem("numberType")),
        d = S("");
      let R = S([]),
        C = Be([]);
      const A = q(
          () =>
            !(
              s.accountNo.trim().length == 0 ||
              s.name.trim().length == 0 ||
              s.cpf.trim().length == 0 ||
              s.bankId == 0
            )
        ),
        N = () => {
          l();
        };
      function f(W) {
        W.preventDefault();
        const E = W.clipboardData.getData("text").replace(/[^\d]/g, "");
        (W.target.value = E),
          W.target.id == "cpf"
            ? (s.cpf = E)
            : W.target.id == "accountNo" && (s.accountNo = E);
      }
      const T = () => {
        if (A.value)
          return s.name.trim().length == 0
            ? re({ message: v("phEnterPayeeName"), wordBreak: "break-word" })
            : s.cpf.trim().length == 0
            ? re({ message: v("enterCpf"), wordBreak: "break-word" })
            : G(s.cpf.trim())
            ? s.bankId == 0
              ? re({ message: v("tipsCpf2"), wordBreak: "break-word" })
              : s.accountNo.trim().length == 0
              ? re({ message: v("tipsCpf3"), wordBreak: "break-word" })
              : (i.value.toUpperCase().indexOf("PHONE") != -1 ||
                  i.value.toUpperCase().indexOf("CPF") != -1) &&
                s.accountNo.trim().length != 11
              ? re({ message: v("tipsCpf4"), wordBreak: "break-word" })
              : i.value.toUpperCase().indexOf("CPF") != -1 &&
                s.accountNo != s.cpf
              ? re({ message: v("pixTip1"), wordBreak: "break-word" })
              : ["EMALL", "EMAIL"].includes(i.value.toUpperCase()) &&
                !Ga.email1.test(s.accountNo.trim())
              ? re({ message: v(Qa.email), wordBreak: "break-word" })
              : !0
            : re({ message: v("tipsCpf1"), wordBreak: "break-word" });
      };
      async function k() {
        if (T() === !0) {
          if (((s.smsCode = ""), b.value)) return j.open();
          await I();
        }
      }
      async function I() {
        c(!0);
        let W = s;
        if (i.value.toUpperCase().indexOf("PHONE") != -1) {
          const E = m.value + s.accountNo;
          W = Object.assign({}, s, { accountNo: E });
        }
        (await ae(Ts(W))) &&
          (Ze(v("addedSuccessfully")),
          j.close(),
          (s.accountNo = ""),
          await u.replace({ name: _, query: { type: "Add" }, replace: !0 })),
          c(!1);
      }
      const D = S(!0);
      async function O() {
        const W = await ae(Is());
        W && W.data != null
          ? ((D.value = !0),
            (s.name = W.data.realName),
            (s.cpf = W.data.idCard))
          : (D.value = !1);
      }
      async function K() {
        const W = await ae(kt({ withdrawid: 5 }));
        W &&
          ((C = W.data.banklist),
          (i.value = C.length > 0 ? C[0].bankName : ""),
          (s.bankId = C.length > 0 ? C[0].bankID : 0),
          (R.value = C),
          P());
      }
      Ge(d, () => {
        C.length > 0 &&
          (R.value = C.filter(
            (W) =>
              W.bankName.toLowerCase().indexOf(d.value.toLowerCase()) !== -1
          ));
      });
      function P() {
        (s.accountNo = ""),
          (s.pixType = ""),
          i.value.toUpperCase().indexOf("CPF") != -1 &&
            ((s.pixType = "cpf"),
            s.cpf.trim().length != 0 && (s.accountNo = s.cpf));
      }
      Ge(p, () => {
        p.value && (d.value = "");
      });
      function z() {
        p.value = !0;
      }
      const Q = ({ selectedOptions: W }) => {
        (p.value = !1),
          W[0] && ((i.value = W[0].bankName), (s.bankId = W[0].bankID), P());
      };
      function G(W) {
        if (
          ((W = W.replace(/[^\d]+/g, "")),
          W == "" ||
            W.length != 11 ||
            W == "00000000000" ||
            W == "11111111111" ||
            W == "22222222222" ||
            W == "33333333333" ||
            W == "44444444444" ||
            W == "55555555555" ||
            W == "66666666666" ||
            W == "77777777777" ||
            W == "88888888888" ||
            W == "99999999999")
        )
          return !1;
        let U = 0;
        for (let H = 0; H < 9; H++) U += parseInt(W.charAt(H)) * (10 - H);
        let E = 11 - (U % 11);
        if (((E == 10 || E == 11) && (E = 0), E != parseInt(W.charAt(9))))
          return !1;
        U = 0;
        for (let H = 0; H < 10; H++) U += parseInt(W.charAt(H)) * (11 - H);
        return (
          (E = 11 - (U % 11)),
          (E == 10 || E == 11) && (E = 0),
          E == parseInt(W.charAt(10))
        );
      }
      Ce(async () => {
        await O(), await K();
      });
      const j = Ct({
        content: () =>
          h(
            Tt,
            {
              type: s.type,
              "onUpdate:type": (W) => (s.type = W),
              code: s.smsCode,
              "onUpdate:code": (W) => (s.smsCode = W),
              onConfirm: I,
              codeType: Je.addPIX,
            },
            null
          ),
        beforeClose: () => {
          s.smsCode = "";
        },
      });
      return (W, U) => {
        const E = L("NavBar"),
          H = L("svg-icon"),
          M = L("ArSelect"),
          g = L("van-picker"),
          J = L("van-popup");
        return (
          n(),
          o("div", H1, [
            h(
              E,
              {
                title: W.$t("paymentMethod"),
                "left-arrow": "",
                onClickLeft: $,
              },
              null,
              8,
              ["title"]
            ),
            e("div", E1, [
              e("h1", null, [h(H, { name: "pix" }), V(t(W.$t("pixInfo")), 1)]),
              e("div", F1, [
                e("div", z1, [
                  e("div", K1, t(W.$t("payeeName")), 1),
                  _e(
                    e(
                      "input",
                      {
                        readonly: D.value,
                        placeholder: W.$t("phEnterPayeeName"),
                        "onUpdate:modelValue":
                          U[0] || (U[0] = (Y) => (s.name = Y)),
                      },
                      null,
                      8,
                      G1
                    ),
                    [[Pe, s.name]]
                  ),
                ]),
                e("div", Q1, [
                  Y1,
                  _e(
                    e(
                      "input",
                      {
                        readonly: D.value,
                        placeholder: W.$t("enterCpf"),
                        "onUpdate:modelValue":
                          U[1] || (U[1] = (Y) => (s.cpf = Y)),
                        maxlength: "11",
                        oninput: "value=value.replace(/\\D/g,'')",
                        onPaste: f,
                        id: "cpf",
                      },
                      null,
                      40,
                      Z1
                    ),
                    [[Pe, s.cpf]]
                  ),
                ]),
                e("div", X1, [
                  e("div", J1, t(W.$t("pixType")), 1),
                  e("div", ew, [
                    h(M, { onClickSelect: z, selectName: i.value }, null, 8, [
                      "selectName",
                    ]),
                  ]),
                ]),
                e("div", tw, [
                  e("div", aw, t(W.$t("pixAccount")), 1),
                  e("div", nw, [
                    i.value.toUpperCase().indexOf("PHONE") != -1
                      ? (n(), o("div", sw, "+" + t(m.value), 1))
                      : w("v-if", !0),
                    w("phone只能输入数字"),
                    i.value.toUpperCase().indexOf("PHONE") != -1 ||
                    i.value.toUpperCase().indexOf("CPF") != -1
                      ? _e(
                          (n(),
                          o(
                            "input",
                            {
                              key: 1,
                              placeholder: W.$t("enterPixAccount"),
                              "onUpdate:modelValue":
                                U[2] || (U[2] = (Y) => (s.accountNo = Y)),
                              oninput: "value=value.replace(/\\D/g,'')",
                              maxlength: "11",
                              onPaste: f,
                              id: "accountNo",
                            },
                            null,
                            40,
                            lw
                          )),
                          [[Pe, s.accountNo, void 0, { trim: !0 }]]
                        )
                      : _e(
                          (n(),
                          o(
                            "input",
                            {
                              key: 2,
                              placeholder: W.$t("enterPixAccount"),
                              "onUpdate:modelValue":
                                U[3] || (U[3] = (Y) => (s.accountNo = Y)),
                              oninput: "value=value.replace(/\\s+/g,'')",
                              maxlength: "40",
                            },
                            null,
                            8,
                            ow
                          )),
                          [[Pe, s.accountNo, void 0, { trim: !0 }]]
                        ),
                  ]),
                ]),
              ]),
            ]),
            e("div", iw, [
              e(
                "button",
                { class: ee({ active: A.value }), onClick: k },
                t(W.$t("save")),
                3
              ),
              e("div", { onClick: N }, [
                h(H, { name: "iconservr-r" }),
                V(t(W.$t("withdrawDialogDesc5")), 1),
              ]),
            ]),
            h(
              J,
              {
                show: p.value,
                "onUpdate:show": U[6] || (U[6] = (Y) => (p.value = Y)),
                round: "",
                position: "bottom",
              },
              {
                default: te(() => [
                  e("div", rw, [
                    h(
                      qs,
                      {
                        placeholder: W.$t("searchPixType"),
                        value: d.value,
                        "onUpdate:value": U[4] || (U[4] = (Y) => (d.value = Y)),
                        isShowClose: !0,
                      },
                      null,
                      8,
                      ["placeholder", "value"]
                    ),
                  ]),
                  h(
                    g,
                    {
                      "columns-field-names": {
                        text: "bankName",
                        value: "bankID",
                        children: "children",
                      },
                      columns: a(R),
                      onCancel: U[5] || (U[5] = (Y) => (p.value = !1)),
                      onConfirm: Q,
                    },
                    null,
                    8,
                    ["columns"]
                  ),
                ]),
                _: 1,
              },
              8,
              ["show"]
            ),
          ])
        );
      };
    },
  });
const dw = ie(cw, [
    ["__scopeId", "data-v-9694f22e"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/wallet/Withdraw/AddPIX/index.vue",
    ],
  ]),
  tk = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: dw },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  uw = { class: "addtype4_C" },
  vw = { class: "addtype4_C-header" },
  pw = { class: "addtype4_C-title" },
  _w = { class: "selectB" },
  hw = { class: "addtype4_C-title" },
  mw = { class: "successTip" },
  fw = oe({
    __name: "index",
    setup(y) {
      const { t: l } = Ie(),
        v = fe(),
        { isOpenWithdraw: c } = bt(),
        u = v.currentRoute.value.query.Type4name,
        i = S(!1),
        p = Be({
          withdrawId: 22,
          mobileNo: "",
          bankId: "",
          smsCode: "",
          beneficiaryName: "",
          type: "",
          codeType: Je.addEWallet,
        }),
        _ = S({ bankName: "", bankID: 0, reserved: "" });
      S(!1);
      const $ = () => {
          v.replace({
            name: "Withdraw-RsnPay",
            query: { type: "Add", Type4name: u },
          });
        },
        b = q(() => p.mobileNo);
      let s = S([]);
      async function m() {
        var f;
        const N = await ae(kt({ withdrawid: 22 }));
        N &&
          ((s.value = N.data.banklist),
          ((f = N == null ? void 0 : N.data) == null
            ? void 0
            : f.banklist.length) > 0 &&
            ((_.value = N.data.banklist[0]),
            (p.bankId = N.data.banklist[0].bankID)));
      }
      Ce(async () => {
        await m();
      });
      const d = async () => {
          (await ae(ea(p))) &&
            (Ze(l("addedSuccessfully")),
            C.close(),
            v.replace({ name: "Withdraw", query: { bid: 0, type: 22 } }),
            v.replace({
              name: "Withdraw-RsnPay",
              query: { type: "Add", Type4name: u },
            }));
        },
        C = Ct({
          content: () =>
            h(
              Tt,
              {
                type: p.type,
                "onUpdate:type": (N) => (p.type = N),
                code: p.smsCode,
                "onUpdate:code": (N) => (p.smsCode = N),
                onConfirm: d,
                codeType: Je.addEWallet,
              },
              null
            ),
          beforeClose: () => {
            p.smsCode = "";
          },
        }),
        A = async () => {
          if (c.value) return C.open();
          await d();
        };
      return (N, f) => {
        const T = L("NavBar"),
          k = L("van-field"),
          I = L("van-toast");
        return (
          n(),
          o(
            ne,
            null,
            [
              e("div", uw, [
                h(
                  T,
                  {
                    title: a(u) + a(l)("paymentMethod"),
                    "left-arrow": "",
                    onClickLeft: $,
                  },
                  null,
                  8,
                  ["title"]
                ),
                e("div", vw, t(a(u)), 1),
                e("div", pw, t(N.$t("bankname")), 1),
                e("div", _w, t(_.value.bankName), 1),
                w(` <van-field
			class="addtype4-input"
			v-model="activeBink.bankName"
			:readonly="true"
			disabled
			:placeholder="$t('tipSelectPls')"
		/> `),
                e("div", hw, t(N.$t("walletAddress")), 1),
                h(
                  k,
                  {
                    class: "addtype4-input",
                    modelValue: p.mobileNo,
                    "onUpdate:modelValue":
                      f[0] || (f[0] = (D) => (p.mobileNo = D)),
                    modelModifiers: { trim: !0 },
                    placeholder: N.$t("phEnter") + N.$t("walletAddress"),
                  },
                  null,
                  8,
                  ["modelValue", "placeholder"]
                ),
                e(
                  "div",
                  {
                    class: ee(["sumbitBtn", { disable: !b.value }]),
                    onClick: A,
                  },
                  t(N.$t("save")),
                  3
                ),
                h(
                  I,
                  {
                    show: i.value,
                    "onUpdate:show": f[1] || (f[1] = (D) => (i.value = D)),
                  },
                  {
                    message: te(() => [
                      e("div", mw, [
                        e("div", null, t(N.$t("addedSuccessfully")), 1),
                      ]),
                    ]),
                    _: 1,
                  },
                  8,
                  ["show"]
                ),
              ]),
              w(` <van-popup v-model:show="showPicker" round position="bottom">
		<van-picker
			:columns="originalBankList"
			:columns-field-names="customFieldName"
			@cancel="showPicker = false"
			@confirm="onConfirm"
		/>
	</van-popup> `),
            ],
            2112
          )
        );
      };
    },
  });
const ww = ie(fw, [
    ["__scopeId", "data-v-81838f32"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/wallet/Withdraw/AddRsnPay/index.vue",
    ],
  ]),
  ak = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: ww },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  yw = { class: "addtype4_C" },
  gw = { class: "addtype4_C-header" },
  $w = { class: "addtype4_C-title" },
  kw = { class: "addtype4_C-title" },
  bw = { class: "selectB" },
  Cw = { class: "addtype4_C-title" },
  Tw = { class: "addtype4_C-title" },
  Iw = { class: "successTip" },
  Sw = oe({
    __name: "index",
    setup(y) {
      const { iseditor: l, onLoad: v, makeTxt: c } = _t(),
        { t: u } = Ie(),
        i = fe(),
        { isOpenWithdraw: p } = bt(),
        _ = i.currentRoute.value.query.Type4name,
        $ = Number(i.currentRoute.value.query.withdrawType),
        b = S(!1),
        s = Be({
          withdrawId: $,
          mobileNo: "",
          bankId: "",
          smsCode: "",
          beneficiaryName: "",
          type: "",
          codeType: Je.addEWallet,
        }),
        m = S({ bankName: "", bankID: 0, reserved: "" }),
        d = S(!1),
        R = () => {
          i.replace({
            name: "Withdraw-Type4",
            query: { type: "Add", Type4name: _, withdrawType: $ },
          });
        },
        C = { text: "bankName", value: "bankID" },
        A = q(() => s.mobileNo && s.bankId && s.beneficiaryName);
      let N = S([]);
      async function f() {
        const F = await ae(kt({ withdrawid: $ }));
        F &&
          ((N.value = F.data.banklist),
          [23, 24].includes($) &&
            ((m.value = F.data.banklist[0]),
            (s.bankId = F.data.banklist[0].bankID)));
      }
      Ce(async () => {
        await f();
      });
      const T = async () => {
          (await ae(ea(s))) &&
            (Ze(u("addedSuccessfully")),
            I.close(),
            i.replace({
              name: "Withdraw-Type4",
              query: { type: "Add", Type4name: _, withdrawType: $ },
            }));
        },
        I = Ct({
          content: () =>
            h(
              Tt,
              {
                type: s.type,
                "onUpdate:type": (F) => (s.type = F),
                code: s.smsCode,
                "onUpdate:code": (F) => (s.smsCode = F),
                onConfirm: T,
                codeType: Je.addEWallet,
              },
              null
            ),
          beforeClose: () => {
            s.smsCode = "";
          },
        }),
        D = (F) => {
          let j = { ...F.selectedOptions[0] };
          (m.value = j), (s.bankId = j.bankID), (d.value = !1);
        };
      function O(F) {
        return /^[A-Za-z\d]{8,15}$/.test(F)
          ? !0
          : (re({
              message: u("account") + u("formatErr"),
              wordBreak: "break-word",
            }),
            !1);
      }
      function K(F, j) {
        return /^[0-9]{8,15}$/.test(F)
          ? !0
          : (re({ message: j, wordBreak: "break-word" }), !1);
      }
      const P = {}.VITE_ADDTYPE4_ONLY_NUM === "1",
        z = q(() => (P ? "digit" : "text")),
        Q = () => {
          if (
            !(
              s.mobileNo.toString().trim().length > 0 &&
              !(P
                ? K(s.mobileNo, u("account") + u("formatErr"))
                : O(s.mobileNo))
            )
          )
            return !0;
        },
        G = async () => {
          if (Q() === !0) {
            if (p.value) return I.open();
            await T();
          }
        };
      return (
        v(s, "beneficiaryName"),
        (F, j) => {
          const W = L("NavBar"),
            U = L("van-field"),
            E = L("van-toast"),
            H = L("van-picker"),
            M = L("van-popup");
          return (
            n(),
            o(
              ne,
              null,
              [
                e("div", yw, [
                  h(
                    W,
                    {
                      title: a(_) + a(u)("paymentMethod"),
                      "left-arrow": "",
                      onClickLeft: R,
                    },
                    null,
                    8,
                    ["title"]
                  ),
                  e("div", gw, t(a(_)), 1),
                  a($) == 4
                    ? (n(),
                      o(
                        ne,
                        { key: 0 },
                        [
                          e("div", $w, t(F.$t("selectType")), 1),
                          h(
                            U,
                            {
                              class: "addtype4-input",
                              modelValue: m.value.bankName,
                              "onUpdate:modelValue":
                                j[0] || (j[0] = (g) => (m.value.bankName = g)),
                              readonly: !0,
                              "right-icon": "arrow-down",
                              placeholder: F.$t("tipSelectPls"),
                              onClick: j[1] || (j[1] = (g) => (d.value = !0)),
                            },
                            null,
                            8,
                            ["modelValue", "placeholder"]
                          ),
                        ],
                        64
                      ))
                    : (n(),
                      o(
                        ne,
                        { key: 1 },
                        [
                          e("div", kw, t(F.$t("bankname")), 1),
                          e("div", bw, t(m.value.bankName), 1),
                        ],
                        64
                      )),
                  e("div", Cw, t(F.$t("name")), 1),
                  h(
                    U,
                    {
                      class: "addtype4-input",
                      modelValue: s.beneficiaryName,
                      "onUpdate:modelValue":
                        j[2] || (j[2] = (g) => (s.beneficiaryName = g)),
                      maxlength: 50,
                      placeholder: F.$t("phEnter") + F.$t("name"),
                      onInput:
                        j[3] || (j[3] = (g) => a(c)(s, "beneficiaryName")),
                      readonly: a(l),
                    },
                    null,
                    8,
                    ["modelValue", "placeholder", "readonly"]
                  ),
                  e("div", Tw, t(F.$t("account")), 1),
                  h(
                    U,
                    {
                      class: "addtype4-input",
                      modelValue: s.mobileNo,
                      "onUpdate:modelValue":
                        j[4] || (j[4] = (g) => (s.mobileNo = g)),
                      modelModifiers: { trim: !0 },
                      maxlength: 15,
                      type: z.value,
                      placeholder: F.$t("phEnter") + F.$t("account"),
                    },
                    null,
                    8,
                    ["modelValue", "type", "placeholder"]
                  ),
                  e(
                    "div",
                    {
                      class: ee(["sumbitBtn", { disable: !A.value }]),
                      onClick: G,
                    },
                    t(F.$t("save")),
                    3
                  ),
                  h(
                    E,
                    {
                      show: b.value,
                      "onUpdate:show": j[5] || (j[5] = (g) => (b.value = g)),
                    },
                    {
                      message: te(() => [
                        e("div", Iw, [
                          e("div", null, t(F.$t("addedSuccessfully")), 1),
                        ]),
                      ]),
                      _: 1,
                    },
                    8,
                    ["show"]
                  ),
                ]),
                h(
                  M,
                  {
                    show: d.value,
                    "onUpdate:show": j[7] || (j[7] = (g) => (d.value = g)),
                    round: "",
                    position: "bottom",
                  },
                  {
                    default: te(() => [
                      h(
                        H,
                        {
                          columns: a(N),
                          "columns-field-names": C,
                          onCancel: j[6] || (j[6] = (g) => (d.value = !1)),
                          onConfirm: D,
                        },
                        null,
                        8,
                        ["columns"]
                      ),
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
const Nw = ie(Sw, [
    ["__scopeId", "data-v-497422b6"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/wallet/Withdraw/AddType4/index.vue",
    ],
  ]),
  nk = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: Nw },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  Rw = { class: "addUSDT__container" },
  Dw = { class: "addUSDT__container-content" },
  Aw = { class: "addUSDT__container-content-top" },
  Uw = ["src"],
  Bw = { class: "addUSDT__container-content-item" },
  Pw = { class: "label" },
  Ww = { class: "ar-searchbar" },
  Ow = { class: "addUSDT__container-content-item" },
  Lw = { class: "label" },
  Mw = { class: "input" },
  qw = ["placeholder", "maxlength"],
  Vw = { class: "addUSDT__container-content-item" },
  jw = { class: "label" },
  xw = ["placeholder"],
  Hw = { class: "addUSDT__container-content-btn" },
  Ew = oe({
    __name: "index",
    setup(y) {
      const { t: l } = Ie(),
        { isOpenWithdraw: v } = bt(),
        { setLoading: c } = et(),
        u = fe(),
        i = u.currentRoute.value.query.fromV || "Withdraw-USDT";
      function p() {
        u.replace({ name: i, query: { type: "Add" } });
      }
      const _ = S(!1);
      let $ = Be([]);
      async function b() {
        const O = await ae(kt({ withdrawid: 3 }));
        O &&
          (($ = O.data.banklist),
          (s.value = $.length > 0 ? $[0].bankName : ""),
          (C.bankid = $.length > 0 ? $[0].bankID : 0));
      }
      const s = S(""),
        m = ({ selectedOptions: O }) => {
          (_.value = !1), (s.value = O[0].bankName), (C.bankid = O[0].bankID);
        };
      function d() {
        _.value = !0;
      }
      const R = q(() =>
          s.value.toUpperCase().indexOf("TRC") != -1
            ? 36
            : s.value.toUpperCase().indexOf("ERC") != -1
            ? 46
            : 100
        ),
        C = Be({
          withdrawid: 3,
          bankid: 0,
          usdtaddress: "",
          smsCode: "",
          usdtRemarkName: "",
          type: "",
          codeType: Je.addUSDT,
        }),
        A = (O) => {
          const K = O.target;
          C.usdtaddress = K.value.replace(/[^\w\/]/gi, "");
        },
        N = q(
          () =>
            !(
              C.usdtRemarkName.trim().length == 0 ||
              C.bankid == 0 ||
              C.usdtaddress.trim().length == 0
            )
        ),
        f = () => {
          if (N.value)
            return C.bankid == 0
              ? re({ message: l("onConfirmMsg1"), wordBreak: "break-word" })
              : C.usdtaddress.toString().trim().length == 0
              ? re({ message: l("onConfirmMsg2"), wordBreak: "break-word" })
              : C.usdtaddress.trim().length < 30
              ? re({ message: l("onConfirmMsg4"), wordBreak: "break-word" })
              : s.value.toUpperCase().indexOf("TRC") != -1 &&
                (C.usdtaddress.trim().slice(0, 1) != "T" ||
                  C.usdtaddress.trim().length > 36)
              ? re({ message: l("onConfirmMsg5"), wordBreak: "break-word" })
              : s.value.toUpperCase().indexOf("ERC") != -1 &&
                (C.usdtaddress.trim().slice(0, 2) != "0x" ||
                  C.usdtaddress.trim().length > 46)
              ? re({ message: l("onConfirmMsg5"), wordBreak: "break-word" })
              : C.usdtRemarkName.toString().trim().length == 0
              ? re({ message: l("onConfirmMsg3"), wordBreak: "break-word" })
              : !0;
        };
      async function T() {
        if (f() !== !0) return;
        c(!0),
          (await ae(Ss(C))) &&
            (Ze(l("addedSuccessfully")),
            I.close(),
            await u.replace({ name: i, query: { type: "Add" }, replace: !0 })),
          c(!1);
      }
      Ce(async () => {
        await b();
      });
      const I = Ct({
        content: () =>
          h(
            Tt,
            {
              type: C.type,
              "onUpdate:type": (O) => (C.type = O),
              code: C.smsCode,
              "onUpdate:code": (O) => (C.smsCode = O),
              onConfirm: T,
              codeType: C.codeType,
            },
            null
          ),
        beforeClose: () => {
          C.smsCode = "";
        },
      });
      async function D() {
        if (((C.smsCode = ""), f() === !0)) {
          if (v.value) return I.open();
          await T();
        }
      }
      return (O, K) => {
        const P = L("NavBar"),
          z = L("svg-icon"),
          Q = L("ArSelect"),
          G = L("van-picker"),
          F = L("van-popup");
        return (
          n(),
          o("div", Rw, [
            h(
              P,
              {
                title: O.$t("titleAddUSDTAddr"),
                "left-arrow": "",
                onClickLeft: p,
              },
              null,
              8,
              ["title"]
            ),
            e("div", Dw, [
              e("div", Aw, [
                e("img", { src: a($e)("wallet", "hint") }, null, 8, Uw),
                e(
                  "span",
                  null,
                  t(O.$t("tipBindUrOwnUSDEAddrForFundSafety")),
                  1
                ),
              ]),
              e("div", Bw, [
                e("div", Pw, [
                  h(z, { name: "usdt1", class: "icon" }),
                  V(" " + t(O.$t("selectMainNetwork")), 1),
                ]),
                e("div", Ww, [
                  h(Q, { onClickSelect: d, selectName: s.value }, null, 8, [
                    "selectName",
                  ]),
                ]),
              ]),
              e("div", Ow, [
                e("div", Lw, [
                  h(z, { name: "usdt2", class: "icon" }),
                  V(" " + t(O.$t("usedAddr")), 1),
                ]),
                e("div", Mw, [
                  _e(
                    e(
                      "input",
                      {
                        placeholder: O.$t("phEnterUSDTAddr"),
                        maxlength: R.value,
                        "onUpdate:modelValue":
                          K[0] || (K[0] = (j) => (C.usdtaddress = j)),
                        onInput: A,
                      },
                      null,
                      40,
                      qw
                    ),
                    [[Pe, C.usdtaddress]]
                  ),
                ]),
              ]),
              e("div", Vw, [
                e("div", jw, [
                  h(z, { name: "usdt3", class: "icon" }),
                  V(" " + t(O.$t("addressAlias")), 1),
                ]),
                _e(
                  e(
                    "input",
                    {
                      placeholder: O.$t("phEnterUSDTRemarks"),
                      maxlength: "20",
                      "onUpdate:modelValue":
                        K[1] || (K[1] = (j) => (C.usdtRemarkName = j)),
                    },
                    null,
                    8,
                    xw
                  ),
                  [[Pe, C.usdtRemarkName]]
                ),
              ]),
              e("div", Hw, [
                e(
                  "button",
                  { class: ee({ active: N.value }), onClick: D },
                  t(O.$t("save")),
                  3
                ),
              ]),
            ]),
            h(
              F,
              {
                show: _.value,
                "onUpdate:show": K[3] || (K[3] = (j) => (_.value = j)),
                round: "",
                position: "bottom",
              },
              {
                default: te(() => [
                  h(
                    G,
                    {
                      "columns-field-names": {
                        text: "bankName",
                        value: "bankID",
                        children: "children",
                      },
                      columns: a($),
                      onCancel: K[2] || (K[2] = (j) => (_.value = !1)),
                      onConfirm: m,
                    },
                    null,
                    8,
                    ["columns"]
                  ),
                ]),
                _: 1,
              },
              8,
              ["show"]
            ),
          ])
        );
      };
    },
  });
const Fw = ie(Ew, [
    ["__scopeId", "data-v-24736190"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/wallet/Withdraw/AddUSDT/index.vue",
    ],
  ]),
  sk = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: Fw },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  ln = (y) => (Oe("data-v-8ced09ab"), (y = y()), Le(), y),
  zw = { class: "addupi_C" },
  Kw = { class: "addupi_C-header wallet_18" },
  Gw = ln(() => e("div", { class: "addupi_C-title" }, "UPI Name", -1)),
  Qw = ln(() => e("div", { class: "addupi_C-title" }, "UPI ID", -1)),
  Yw = oe({
    __name: "index",
    setup(y) {
      const l = fe(),
        v = Jt(),
        c = S(v.getUserForm.numberType),
        u = S(""),
        { t: i } = Ie(),
        p = S("");
      q(() => c.value + "" + u.value);
      const { iseditor: _, onLoad: $, makeTxt: b } = _t(),
        s = () => {
          l.replace({ name: "Withdraw-Upi", query: { type: "Add" } });
        },
        m = Be({ beneficiaryName: "", accountNo: "" });
      function d(N) {
        var I;
        const f = sessionStorage.getItem("areaPhoneLenList");
        let k =
          (I = JSON.parse(f).find(
            (D) => N.indexOf(D.area.replace("+", "")) == 0
          )) == null
            ? void 0
            : I.area.replace("+", "");
        k && ((c.value = k), (u.value = N.substring(k.length)));
      }
      const R = q(() => m.beneficiaryName && m.accountNo && u && c),
        C = async () => {
          const N = await ae(Ns());
          (p.value = (N == null ? void 0 : N.data) || ""),
            p.value != "" && d(p.value);
        };
      Ce(() => {
        C();
      }),
        $(m, "beneficiaryName");
      const A = async () => {
        if (!/^[a-zA-Z0-9]+@[a-zA-Z0-9]+$/.test(m.accountNo))
          return re(i("UPIID"));
        (await ae(Rs(m))) &&
          (Ze(i("addedSuccessfully")),
          await l.replace({ name: "Withdraw-Upi" }));
      };
      return (N, f) => {
        const T = L("NavBar"),
          k = L("svg-icon"),
          I = L("van-field");
        return (
          n(),
          o("div", zw, [
            h(
              T,
              {
                title: N.$t("paymentMethod"),
                "left-arrow": "",
                onClickLeft: s,
              },
              null,
              8,
              ["title"]
            ),
            e("div", Kw, [
              h(k, { name: "upi" }),
              V(t(N.$t("UPIInformation")), 1),
            ]),
            Gw,
            h(
              I,
              {
                class: "upi-input",
                modelValue: m.beneficiaryName,
                "onUpdate:modelValue":
                  f[0] || (f[0] = (D) => (m.beneficiaryName = D)),
                modelModifiers: { trim: !0 },
                maxlength: 30,
                placeholder: N.$t("phEnterUPIName"),
                readonly: a(_),
                onInput: f[1] || (f[1] = (D) => a(b)(m, "beneficiaryName")),
                rules: [{ required: !0, message: N.$t("phEnterUPIName") }],
              },
              null,
              8,
              ["modelValue", "placeholder", "readonly", "rules"]
            ),
            Qw,
            h(
              I,
              {
                class: "upi-input",
                modelValue: m.accountNo,
                "onUpdate:modelValue":
                  f[2] || (f[2] = (D) => (m.accountNo = D)),
                modelModifiers: { trim: !0 },
                maxlength: 30,
                type: "text",
                placeholder: N.$t("phEnterUPIID"),
              },
              null,
              8,
              ["modelValue", "placeholder"]
            ),
            w(` <div class="addupi_C-title">{{$t('phoneN') }}</div>
        <div class="addupi_C_number">
            <DropDown v-model:typeValue="numberType" ref="dropDown" @changeT="changeT"/>
            <van-field class="upi-input number" v-model.number.trim="number"  type="digit" :placeholder="$t('plsEnterTel')"/>
        </div>
        <div class="tip"><van-icon name="warning-o" size="14" />{{ $t('upiTip1') }}</div> `),
            e(
              "div",
              {
                class: ee(["bind-bank-sumbit", { disable: !R.value }]),
                onClick: A,
              },
              t(N.$t("save")),
              3
            ),
          ])
        );
      };
    },
  });
const Zw = ie(Yw, [
    ["__scopeId", "data-v-8ced09ab"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/wallet/Withdraw/AddUpi/index.vue",
    ],
  ]),
  lk = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: Zw },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  Xw = { class: "addKBZ" },
  Jw = { class: "addKBZ-top" },
  ey = ["src"],
  ty = { class: "addKBZ-item" },
  ay = { class: "label" },
  ny = { class: "selectB" },
  sy = { class: "addKBZ-item" },
  ly = { class: "label" },
  oy = ["placeholder", "readonly"],
  iy = { class: "addKBZ-item" },
  ry = { class: "label" },
  cy = ["placeholder"],
  dy = oe({
    __name: "index",
    setup(y) {
      const {
          iseditor: l,
          onInput: v,
          checkAccoutNo: c,
          onLoad: u,
          makeTxt: i,
        } = _t(),
        { t: p } = Ie(),
        _ = fe(),
        { setLoading: $ } = et(),
        { isOpenWithdraw: b } = bt();
      let s = Be([]);
      const m = S(""),
        d = Be({
          smsCode: "",
          withdrawId: 6,
          bankId: 0,
          mobileNo: "",
          beneficiaryName: "",
          type: "",
          codeType: Je.addWave,
        }),
        R = q(
          () =>
            !(
              d.mobileNo.trim().length == 0 ||
              d.bankId == 0 ||
              d.beneficiaryName.trim().length == 0
            )
        ),
        C = () =>
          d.bankId == 0
            ? re({ message: p("addCardMsg1"), wordBreak: "break-word" })
            : d.beneficiaryName.toString().trim().length == 0
            ? re({ message: p("phEnterName"), wordBreak: "break-word" })
            : d.mobileNo.toString().trim().length == 0
            ? re({ message: p("addCardMsg4"), wordBreak: "break-word" })
            : c(d.mobileNo, p("tel") + p("formatErr"))
            ? ya(localStorage.getItem("numberType"), d.mobileNo.trim().length)
              ? !0
              : re({ message: p("wrongTel"), wordBreak: "break-word" })
            : void 0,
        N = Ct({
          content: () =>
            h(
              Tt,
              {
                type: d.type,
                "onUpdate:type": (D) => (d.type = D),
                code: d.smsCode,
                "onUpdate:code": (D) => (d.smsCode = D),
                onConfirm: T,
                codeType: Je.addWave,
              },
              null
            ),
          beforeClose: () => {
            d.smsCode = "";
          },
        });
      async function f() {
        if (!R.value) return !1;
        if (C() === !0) {
          if (!localStorage.getItem("numberType")) return !1;
          if (((d.smsCode = ""), b.value)) return N.open();
          await T();
        }
      }
      async function T() {
        $(!0),
          (await ae(ea(d))) &&
            (N.close(),
            _.replace({
              name: "Withdraw",
              query: { type: "Add" },
              replace: !0,
            })),
          $(!1);
      }
      async function k() {
        const D = await ae(kt({ withdrawid: 6 }));
        D &&
          ((s = D.data.banklist),
          (m.value = s.length > 0 ? s[0].bankName : ""),
          (d.bankId = s.length > 0 ? s[0].bankID : 0));
      }
      k();
      function I() {
        _.replace({ name: "Withdraw", query: { type: "Add" } });
      }
      return (
        u(d, "beneficiaryName"),
        (D, O) => {
          const K = L("NavBar"),
            P = L("svg-icon");
          return (
            n(),
            o("div", Xw, [
              h(
                K,
                {
                  title: D.$t("addWaveType"),
                  "left-arrow": "",
                  onClickLeft: I,
                },
                null,
                8,
                ["title"]
              ),
              e("div", Jw, [
                e("img", { src: a($e)("wallet", "hint") }, null, 8, ey),
                e("span", null, t(D.$t("WaveTip1")), 1),
              ]),
              e("div", ty, [
                e("div", ay, [
                  h(P, { name: "bankName" }),
                  V(" " + t(D.$t("bankname")), 1),
                ]),
                e("div", ny, t(m.value), 1),
              ]),
              e("div", sy, [
                e("div", ly, [
                  h(P, { name: "user" }),
                  V(" " + t(D.$t("name")), 1),
                ]),
                _e(
                  e(
                    "input",
                    {
                      placeholder: D.$t("phEnterName"),
                      "onUpdate:modelValue":
                        O[0] || (O[0] = (z) => (d.beneficiaryName = z)),
                      maxlength: "50",
                      onInput:
                        O[1] || (O[1] = (z) => a(i)(d, "beneficiaryName")),
                      readonly: a(l),
                    },
                    null,
                    40,
                    oy
                  ),
                  [[Pe, d.beneficiaryName, void 0, { trim: !0 }]]
                ),
              ]),
              e("div", iy, [
                e("div", ry, [
                  h(P, { name: "phone" }),
                  V(" " + t(D.$t("tel")), 1),
                ]),
                _e(
                  e(
                    "input",
                    {
                      placeholder: D.$t("phEnterPayeeTel"),
                      "onUpdate:modelValue":
                        O[2] || (O[2] = (z) => (d.mobileNo = z)),
                      maxlength: 12,
                      type: "digit",
                      onInput: O[3] || (O[3] = (z) => a(v)(d, "mobileNo")),
                    },
                    null,
                    40,
                    cy
                  ),
                  [[Pe, d.mobileNo, void 0, { trim: !0 }]]
                ),
              ]),
              e(
                "div",
                { class: ee(["addKBZ-btn", { active: R.value }]), onClick: f },
                t(D.$t("save")),
                3
              ),
            ])
          );
        }
      );
    },
  });
const uy = ie(dy, [
    ["__scopeId", "data-v-8c64dafa"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/wallet/Withdraw/AddWave/index.vue",
    ],
  ]),
  ok = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: uy },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  vy = (y) => (Oe("data-v-9ed9b8ef"), (y = y()), Le(), y),
  py = { class: "bankCard__container" },
  _y = { key: 0, class: "bankCard__container-content" },
  hy = { class: "bankCard__container-content__card" },
  my = vy(() =>
    e("div", { class: "bankCard__container-content__card-top" }, null, -1)
  ),
  fy = { class: "bankCard__container-content__card-mid" },
  wy = { class: "line" },
  yy = { class: "left" },
  gy = { class: "right" },
  $y = { class: "line" },
  ky = { class: "left" },
  by = { class: "right" },
  Cy = { class: "line" },
  Ty = { class: "left" },
  Iy = { class: "right" },
  Sy = { key: 1, class: "bankCard__container-default" },
  Ny = oe({
    __name: "index",
    setup(y) {
      const { setLoading: l } = et(),
        v = fe(),
        c = wt(),
        u = q(() => c.getWithdrawal),
        i = S(!1),
        p = q(() => c.getWithdrawal.bid.toString()),
        _ = S([]);
      function $() {
        v.replace({ name: "Withdraw", query: { bid: p.value } });
      }
      const b = Be({
        bid: c.getWithdrawal.bid,
        withdrawid: c.getWithdrawal.type,
      });
      function s(C) {
        v.replace({ name: "Withdraw", query: { bid: C.bid } });
      }
      async function m() {
        (i.value = !1),
          l(!0),
          (await ae(Ds(b))) &&
            (b.bid == u.value.bid && (u.value.bid = 0),
            c.setWithdrawal({ ...u.value }),
            await R()),
          l(!1);
      }
      const d = Be({ withdrawid: c.getWithdrawal.type });
      async function R() {
        l(!0);
        const C = await ae(yt(d));
        C &&
          ((_.value = C.data.withdrawalslist),
          (C.data.withdrawalslist.length > 0 && c.getWithdrawal.bid == 0) ||
          C.data.withdrawalslist.length == 1
            ? (u.value.bid = C.data.withdrawalslist[0].bid)
            : C.data.withdrawalslist.length == 0 && (u.value.bid = 0),
          c.setWithdrawal({ ...u.value }),
          c.setWithdrawalslist(C.data.withdrawalslist)),
          l(!1);
      }
      return (
        Ce(async () => {
          v.currentRoute.value.query.type == "Add"
            ? await R()
            : (_.value = c.getWithdrawalslist);
        }),
        (C, A) => {
          const N = L("NavBar"),
            f = L("van-radio"),
            T = L("van-radio-group"),
            k = rt("lazy");
          return (
            n(),
            o("div", py, [
              h(
                N,
                { title: C.$t("bankCard"), "left-arrow": "", onClickLeft: $ },
                null,
                8,
                ["title"]
              ),
              _.value.length > 0
                ? (n(),
                  o("div", _y, [
                    (n(!0),
                    o(
                      ne,
                      null,
                      Ne(
                        _.value,
                        (I) => (
                          n(),
                          o(
                            "div",
                            {
                              class: "bankCard__container-content__item",
                              key: I.bid,
                            },
                            [
                              h(
                                T,
                                {
                                  modelValue: p.value,
                                  "onUpdate:modelValue":
                                    A[0] || (A[0] = (D) => (p.value = D)),
                                },
                                {
                                  default: te(() => [
                                    e("div", hy, [
                                      my,
                                      e("div", fy, [
                                        e("div", wy, [
                                          e("div", yy, t(C.$t("bankname")), 1),
                                          e("div", gy, t(I.bankName), 1),
                                        ]),
                                        w(` <div class="line" v-if="item.beneficiaryName">
								<div class="left">{{ $t('payeename') }}</div>
								<div class="right">{{ item.beneficiaryName }}</div>
							</div> `),
                                        e("div", $y, [
                                          e(
                                            "div",
                                            ky,
                                            t(C.$t("bankcardNo")),
                                            1
                                          ),
                                          e("div", by, t(I.accountNo), 1),
                                        ]),
                                        e("div", Cy, [
                                          e("div", Ty, t(C.$t("tel")), 1),
                                          e("div", Iy, t(I.mobileNo), 1),
                                        ]),
                                      ]),
                                      e("div", null, [
                                        h(
                                          f,
                                          {
                                            name: `${I.bid.toString()}`,
                                            "icon-size": "18px",
                                            onClick: (D) => s(I),
                                          },
                                          {
                                            default: te(() => [
                                              V(t(C.$t("select")), 1),
                                            ]),
                                            _: 2,
                                          },
                                          1032,
                                          ["name", "onClick"]
                                        ),
                                      ]),
                                    ]),
                                  ]),
                                  _: 2,
                                },
                                1032,
                                ["modelValue"]
                              ),
                            ]
                          )
                        )
                      ),
                      128
                    )),
                  ]))
                : (n(),
                  o("div", Sy, [
                    h(Bt, null, {
                      text: te(() => [
                        e("span", null, t(C.$t("noPaymentMethodsYet")), 1),
                      ]),
                      _: 1,
                    }),
                  ])),
              h(aa, { type: 1 }),
              h(
                st,
                {
                  show: i.value,
                  "onUpdate:show": A[2] || (A[2] = (I) => (i.value = I)),
                  onConfirm: m,
                  "show-cancel-btn": !0,
                  title: C.$t("tipCanNotRetrivedAfterDeleted"),
                  confirmText: C.$t("confirmDelete"),
                  cancelText: C.$t("cancel"),
                },
                {
                  content: te(() => [
                    _e(
                      e(
                        "img",
                        {
                          class: "dialog__content-bottom",
                          onClick: A[1] || (A[1] = (I) => (i.value = !1)),
                        },
                        null,
                        512
                      ),
                      [[k, a(ge)("main", "close")]]
                    ),
                  ]),
                  _: 1,
                },
                8,
                ["show", "title", "confirmText", "cancelText"]
              ),
            ])
          );
        }
      );
    },
  });
const Ry = ie(Ny, [
    ["__scopeId", "data-v-9ed9b8ef"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/wallet/Withdraw/BankCard/index.vue",
    ],
  ]),
  ik = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: Ry },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  Dy = { class: "item" },
  Ay = { key: 0, class: "line" },
  Uy = oe({
    __name: "progress",
    props: {
      state: { type: Number, required: !0 },
      isAppealCompleted: { type: Boolean, required: !1 },
    },
    setup(y) {
      const l = y,
        { t: v } = Ie(),
        c = [
          { title: v("c2cState11"), icon: "1" },
          { title: v("c2cState13"), icon: "2" },
          { title: v("c2cTip30"), icon: "3" },
          { title: v("c2cState4"), icon: "4" },
        ],
        u = [
          { title: v("c2cTip32"), icon: "1" },
          { title: v("c2cTip33"), icon: "2" },
          { title: v("c2cState4"), icon: "3" },
        ],
        i = [
          { title: v("c2cTip32"), icon: "1" },
          { title: v("c2cTip33"), icon: "2" },
          { title: v("c2cTip9"), icon: "4" },
        ],
        p = q(() =>
          [1, 9, 11, 13].includes(l.state)
            ? c
            : [3].includes(l.state)
            ? u
            : [5].includes(l.state)
            ? i
            : l.state == 4
            ? l.isAppealCompleted
              ? u
              : c
            : []
        );
      function _($) {
        let b = [];
        switch (l.state) {
          case 1:
          case 9:
            b = [!0, !0, !0, !1];
            break;
          case 4:
            b = [!0, !0, !0, !0];
            break;
          case 11:
            b = [!0, !1, !1, !1];
            break;
          case 13:
            b = [!0, !0, !1, !1];
            break;
          case 3:
            b = [!0, !0, !1];
            break;
          case 5:
            b = [!0, !0, !0];
            break;
        }
        return b[$];
      }
      return ($, b) =>
        p.value.length > 0
          ? (n(),
            o(
              "div",
              {
                key: 0,
                class: ee([
                  "progress",
                  [
                    `state_${$.state}`,
                    { isAppealCompleted: $.isAppealCompleted },
                  ],
                ]),
              },
              [
                (n(!0),
                o(
                  ne,
                  null,
                  Ne(
                    p.value,
                    (s, m) => (
                      n(),
                      o(
                        ne,
                        null,
                        [
                          e("div", Dy, [
                            e(
                              "span",
                              {
                                class: ee(
                                  `icon${_(m) ? s.icon + "_a" : s.icon}`
                                ),
                              },
                              null,
                              2
                            ),
                            e("h6", null, t(s.title), 1),
                          ]),
                          m < p.value.length - 1
                            ? (n(), o("div", Ay))
                            : w("v-if", !0),
                        ],
                        64
                      )
                    )
                  ),
                  256
                )),
              ],
              2
            ))
          : w("v-if", !0);
    },
  });
const on = ie(Uy, [
    ["__scopeId", "data-v-90f50022"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/components/Wallet/Withdraw/progress.vue",
    ],
  ]),
  By = (y) => (Oe("data-v-ced8750d"), (y = y()), Le(), y),
  Py = { class: "c2cDetail__CO" },
  Wy = { class: "top" },
  Oy = { class: "container" },
  Ly = { key: 0, class: "time" },
  My = { key: 1, class: "time2" },
  qy = { class: "head" },
  Vy = { class: "tip2" },
  jy = { class: "tip2" },
  xy = { key: 0 },
  Hy = { key: 0, class: "operate" },
  Ey = { class: "order-q" },
  Fy = { class: "y" },
  zy = { class: "order-q" },
  Ky = { class: "b" },
  Gy = By(() => e("div", { class: "line" }, null, -1)),
  Qy = { class: "tip" },
  Yy = oe({
    __name: "c2cDetailOther",
    props: {
      OrderDetail: { type: null, required: !0 },
      orderNo: { type: String, required: !0 },
    },
    emits: ["update:OrderDetail", "update:orderNo"],
    setup(y, { emit: l }) {
      const v = y,
        c = fe(),
        { t: u } = Ie(),
        { OrderDetail: i, orderNo: p } = Wa(v, l),
        _ = {
          2: {
            title: u("c2cState11"),
            tip1: u("c2cWTip1"),
            tip2: u("c2cWTip6"),
            tip3: u("c2cTip31"),
          },
          11: {
            title: u("c2cState11"),
            tip1: u("c2cWTip1"),
            tip2: u("c2cWTip2"),
            tip3: u("c2cWTip3"),
          },
          12: {
            title: u("c2cState11"),
            tip1: u("c2cWTip1"),
            tip2: u("c2cWTip2"),
            tip3: u("c2cWTip3"),
          },
        },
        $ = q(() => _[i.value.state]),
        b = () => {
          c.go(-1);
        },
        s = S("00:00"),
        m = S(0),
        d = S(null),
        R = q(() => [11, 12].includes(i.value.state));
      Ge(
        () => i.value,
        (D) => {
          C(D);
        },
        { immediate: !0 }
      );
      function C(D) {
        if (!R.value) return !1;
        const O = D.auditEndTime.replace(/-/g, "/"),
          K = D.serviceTime.replace(/-/g, "/");
        (m.value = new Date(K).getTime() - new Date(O).getTime()),
          clearInterval(d.value),
          f();
      }
      const A = (D) => {
          const O = Math.floor(D / 36e5),
            K = Math.floor((D - O * 36e5) / 6e4),
            P = Math.floor((D - O * 36e5 - K * 6e4) / 1e3);
          return `${
            O ? O.toString().padStart(2, "0") + ":" : ""
          }${K.toString().padStart(2, "0")}:${P.toString().padStart(2, "0")}`;
        },
        N = S(5);
      function f() {
        d.value = setInterval(() => {
          N.value--,
            (m.value += 1e3),
            (s.value = A(m.value)),
            N.value == 0 && (T(i.value.orderNo), (N.value = 5));
        }, 1e3);
      }
      const T = async (D) => {
        const O = await ae(Fa({ orderNo: D }));
        O && (O.data.state == 2 && clearInterval(d.value), (i.value = O.data));
      };
      async function k() {
        (await ae(As({ orderNo: i.value.orderNo }))) && T(i.value.orderNo);
      }
      function I() {
        c.push({
          name: "Withdraw-c2cCancelWithdrawal",
          query: {
            orderAmount: i.value.orderAmount,
            sellerAccountNo: i.value.sellerAccountNo,
            createTime: i.value.createTime,
            orderNo: i.value.orderNo,
          },
        });
      }
      return (
        $t(() => {
          clearInterval(d.value);
        }),
        (D, O) => {
          var P;
          const K = L("NavBar");
          return (
            n(),
            o("div", Py, [
              e("div", Wy, [
                h(
                  K,
                  {
                    title: $.value.title,
                    "left-arrow": "",
                    onClickLeft: b,
                    backgroundColor: "transparent",
                  },
                  null,
                  8,
                  ["title"]
                ),
                w(" 进度条 "),
                h(
                  on,
                  { state: (P = a(i)) == null ? void 0 : P.state },
                  null,
                  8,
                  ["state"]
                ),
                e("div", Oy, [
                  R.value
                    ? (n(),
                      o("div", Ly, [
                        e("p", null, t($.value.title), 1),
                        e("div", null, [e("span", null, t(s.value), 1)]),
                      ]))
                    : w("v-if", !0),
                  R.value
                    ? w("v-if", !0)
                    : (n(), o("div", My, t(D.$t("c2cState2")), 1)),
                ]),
                e("div", qy, [
                  e("div", Vy, t($.value.tip2), 1),
                  e("div", jy, [
                    V(t($.value.tip3), 1),
                    R.value
                      ? (n(),
                        o(
                          "span",
                          xy,
                          t(a(i).matchTimeMinutes || 5) + t(D.$t("minute")),
                          1
                        ))
                      : w("v-if", !0),
                  ]),
                ]),
                R.value
                  ? w("v-if", !0)
                  : (n(),
                    o("div", Hy, [
                      e(
                        "div",
                        { class: "CancelW", onClick: I },
                        t(D.$t("concelOrder")),
                        1
                      ),
                      e(
                        "div",
                        { class: "uAmount", onClick: k },
                        t(D.$t("continueM")),
                        1
                      ),
                    ])),
              ]),
              e(
                "div",
                { class: ee(["order", ["bgc" + $.value.background]]) },
                [
                  e("div", Ey, [
                    e("span", null, t(D.$t("withdrawalA")), 1),
                    e("span", Fy, t(a(ve)(a(i).orderAmount)), 1),
                  ]),
                  e("div", zy, [
                    e("span", null, "UPI " + t(D.$t("account")), 1),
                    e("span", Ky, t(a(i).sellerAccountNo), 1),
                  ]),
                  e(
                    "div",
                    {
                      class: "order-id",
                      onClick: O[0] || (O[0] = (z) => a(De)(a(i).orderNo)),
                    },
                    [
                      e(
                        "span",
                        null,
                        t(a(Vt)(a(i).createTime, "yyyy-MM-dd")),
                        1
                      ),
                      V(t(a(i).orderNo), 1),
                    ]
                  ),
                  Gy,
                  e("div", Qy, t(D.$t("c2cWTip4")), 1),
                ],
                2
              ),
            ])
          );
        }
      );
    },
  });
const Zy = ie(Yy, [
    ["__scopeId", "data-v-ced8750d"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/components/Wallet/Withdraw/c2cDetailOther.vue",
    ],
  ]),
  ga = (y) => (Oe("data-v-0f202033"), (y = y()), Le(), y),
  Xy = { key: 0, class: "c2cDetail__C" },
  Jy = { class: "title" },
  eg = { key: 0 },
  tg = { class: "tip1" },
  ag = { key: 0, class: "tip2" },
  ng = { key: 1 },
  sg = { key: 0, class: "accountArry" },
  lg = { class: "con" },
  og = { class: "order" },
  ig = { class: "order-h" },
  rg = { class: "order-q y" },
  cg = { key: 0, class: "order-q y" },
  dg = { key: 1, class: "order-q orange" },
  ug = { class: "order-t" },
  vg = { key: 2, class: "order-t" },
  pg = ga(() => e("div", { class: "line" }, null, -1)),
  _g = ga(() => e("span", null, "UTR", -1)),
  hg = { key: 4, class: "order-tl" },
  mg = { key: 0, class: "upi" },
  fg = { class: "upi-h" },
  wg = ga(() => e("span", null, "UPI", -1)),
  yg = { key: 1, class: "upi img" },
  gg = { class: "upi-h" },
  $g = { class: "imgBox" },
  kg = ["onClick"],
  bg = { key: 2, class: "img" },
  Cg = { class: "imgBox" },
  Tg = ["onClick"],
  Ig = { key: 3, class: "img video" },
  Sg = { class: "v", controls: "" },
  Ng = ["src"],
  Rg = ["src"],
  Dg = ["src"],
  Ag = oe({
    __name: "index",
    setup(y) {
      var E;
      const { t: l } = Ie(),
        v = fe(),
        c = pt(),
        u = Ve(),
        i = {
          0: {
            title: l("c2cState0"),
            tip1: l("c2cTip1"),
            tip2: l("tipPlaWaitPaciently"),
            icon: "0",
            background: 0,
          },
          1: {
            title: l("c2cState1"),
            tip1: l("c2cTip2"),
            tip2: l("c2cTip3"),
            icon: "0",
            background: 1,
          },
          2: {
            title: l("c2cState8"),
            tip1: l("c2cTip4"),
            tip2: l("tipPlaWaitPaciently"),
            icon: "6",
            background: 8,
          },
          3: {
            title: l("c2cState3"),
            tip1: l("c2cTip5"),
            tip2: l("c2cTip6"),
            icon: "1",
            background: 3,
          },
          4: {
            title: l("completed"),
            tip1: l("c2cTip7"),
            tip2: l("c2cTip8"),
            icon: "2",
            background: 4,
          },
          5: {
            title: l("c2cTip9"),
            tip1: l("c2cTip10"),
            tip2: l("c2cTip11"),
            icon: "3",
            background: 5,
          },
          6: {
            title: l("cancelled"),
            tip1: "*****",
            tip2: "",
            icon: "4",
            background: 6,
          },
          7: {
            title: l("c2cTip12"),
            tip1: l("c2cTip1"),
            tip2: "",
            icon: "5",
            background: 7,
          },
          8: {
            title: l("withdrawState1"),
            tip1: l("c2cTip4"),
            tip2: l("tipPlaWaitPaciently"),
            icon: "6",
            background: 8,
          },
          9: {
            title: l("rechargeState1"),
            tip1: l("c2cTip13"),
            tip2: l("c2cTip14"),
            icon: "7",
            background: 9,
          },
          10: {
            title: l("c2cState10"),
            tip1: l("c2cTip21"),
            tip2: l("c2cTip22"),
            icon: "8",
            background: 10,
          },
          11: {
            title: l("c2cState11"),
            tip1: l("c2cWTip1"),
            tip2: l("c2cWTip2"),
            tip3: l("c2cWTip3"),
            icon: "8",
            background: 11,
          },
          12: {
            title: l("c2cState11"),
            tip1: l("c2cTip21"),
            tip2: l("c2cTip22"),
            icon: "8",
            background: 10,
          },
          13: {
            title: l("c2cState13"),
            tip1: l("c2cTip24"),
            icon: "0",
            background: 11,
          },
          14: {
            title: l("c2cState14"),
            tip1: l("c2cTip46"),
            tip2: l("c2cTip33"),
            icon: "14",
            background: 11,
          },
        },
        p = S(0),
        _ = S("00:00"),
        $ = S(null),
        b = S(null),
        s = S({
          id: 0,
          orderNo: "",
          type: 0,
          withdrawName: "",
          createTime: "",
          orderAmount: 0,
          realAmount: 0,
          discountAmount: 0,
          serviceAmount: 0,
          state: Number(((E = c.query) == null ? void 0 : E.state) || 0),
          cancelReasonId: 0,
          reasonText: "",
          remark: "",
          transactionNo: "",
          sellerAccountNo: "",
          rechargeFinishTime: "",
        }),
        m = S(""),
        d = q(() => i[s.value.state]),
        R = q(() => s.value.state == 10),
        C = q(() => [9].includes(s.value.state)),
        A = q(() => [1, 9, 3].includes(s.value.state)),
        N = q(() => [2, 11, 12].includes(s.value.state)),
        f = q(() => [5, 6, 7, 14].includes(s.value.state));
      Ge(
        () => s.value.state,
        (H) => {
          D();
        },
        { deep: !0 }
      );
      const T = () => {
        v.back();
      };
      function k(H, M) {
        if (!H) return;
        let g;
        return (
          M
            ? (g = JSON.parse(H).filter((J) => J.fileType == M))
            : (g = JSON.parse(H)),
          g.length == 0
            ? !1
            : g.map((J) => ((J.fileUrl = u.ossUrl + "/" + J.fileUrl), J))
        );
      }
      const I = async (H) => {
        const M = await ae(Fa({ orderNo: H }));
        M && (s.value = M.data);
      };
      function D() {
        var H;
        if ([1, 13].includes(s.value.state)) {
          const M =
            (H = s.value) == null ? void 0 : H.serviceTime.replace(/-/g, "/");
          if (s.value.state == 1) {
            const g = s.value.confrimEndTime.replace(/-/g, "/");
            p.value = new Date(g).getTime() - new Date(M).getTime();
          } else if (s.value.state == 13) {
            const g = s.value.matchOutTime.replace(/-/g, "/");
            p.value = new Date(g).getTime() - new Date(M).getTime();
          }
          clearInterval($.value), Q();
        } else clearInterval($.value);
        (s.value.state === 7 || s.value.state === 6) &&
          ((i[s.value.state].tip1 = s.value.reasonText || ""),
          (i[s.value.state].tip2 = s.value.remark || "")),
          s.value.state === 0
            ? (clearInterval(b.value), G())
            : clearInterval(b.value),
          s.value.state === 3 && j();
      }
      const O = async (H) => {
          await ae(Us({ orderNo: H })), I(H);
        },
        K = async (H) => {
          await ae(Bs({ orderNo: H })), I(H);
        },
        P = (H) => {
          const M = Math.floor(H / 36e5),
            g = Math.floor((H - M * 36e5) / 6e4),
            J = Math.floor((H - M * 36e5 - g * 6e4) / 1e3);
          return `${M ? M.toString().padStart(2, "0") + ":" : ""}${g
            .toString()
            .padStart(2, "0")}:${J.toString().padStart(2, "0")}`;
        },
        z = S(5);
      function Q() {
        $.value = setInterval(() => {
          z.value--,
            p.value > 0
              ? ((p.value -= 1e3), (_.value = P(p.value)))
              : (_.value = "00:00"),
            z.value == 0 && (I(m.value), (z.value = 5));
        }, 1e3);
      }
      function G() {
        b.value = setInterval(() => {
          I(m.value);
        }, 5e3);
      }
      const F = () => {
          Tawk_API.toggle(),
            window.Tawk_API.setAttributes(
              { order: m.value, store: "withdraw" },
              function (H) {}
            );
        },
        j = () => {
          let H = "https://embed.tawk.to/6452138631ebfa0fe7fbb175/1hb0ug9qm";
          if (!document.getElementById("tawk-chatjs")) {
            var M = document.createElement("script"),
              g = document.getElementsByTagName("script")[0];
            (M.async = !0),
              (M.src = H),
              (M.charset = "UTF-8"),
              M.setAttribute("crossorigin", "*"),
              (M.id = "tawk-chatjs"),
              g.parentNode.insertBefore(M, g);
          }
        };
      function W() {
        v.push({
          name: "Withdraw-c2cWrongAmount",
          query: { orderNo: m.value },
        });
      }
      function U(H) {
        va({ images: [H], closeable: !0 });
      }
      return (
        Ce(() => {
          var H, M;
          (m.value =
            localStorage.getItem("c2cOrderNo") ||
            ((M = (H = c.query) == null ? void 0 : H.order) == null
              ? void 0
              : M.toString()) ||
            ""),
            I(m.value);
        }),
        qt(() => {}),
        $t(() => {
          clearInterval($.value), clearInterval(b.value);
        }),
        (H, M) => {
          var J, Y, le, we, Me, ye, ce, He, xe, pe, Re, be, he, je, Ee;
          const g = L("NavBar");
          return N.value
            ? (n(),
              o(
                ne,
                { key: 1 },
                [
                  s.value.orderNo != ""
                    ? (n(),
                      Te(
                        Zy,
                        {
                          key: 0,
                          orderNo: m.value,
                          "onUpdate:orderNo":
                            M[7] || (M[7] = (ke) => (m.value = ke)),
                          OrderDetail: s.value,
                          "onUpdate:OrderDetail":
                            M[8] || (M[8] = (ke) => (s.value = ke)),
                        },
                        null,
                        8,
                        ["orderNo", "OrderDetail"]
                      ))
                    : w("v-if", !0),
                ],
                64
              ))
            : (n(),
              o("div", Xy, [
                e(
                  "div",
                  { class: ee(["header", ["bgc" + d.value.background]]) },
                  [
                    h(g, {
                      title: "",
                      "left-arrow": "",
                      onClickLeft: T,
                      backgroundColor: "transparent",
                    }),
                    e(
                      "div",
                      { class: ee(["head", ["hicon" + d.value.icon]]) },
                      [
                        e("div", Jy, [
                          V(t(d.value.title) + " ", 1),
                          [1, 13].includes(s.value.state)
                            ? (n(), o("span", eg, t(_.value), 1))
                            : w("v-if", !0),
                        ]),
                        e("div", tg, t(d.value.tip1), 1),
                        d.value.tip2
                          ? (n(), o("div", ag, t(d.value.tip2), 1))
                          : w("v-if", !0),
                        A.value
                          ? (n(), o("div", ng, t(H.$t("c2cTip23")), 1))
                          : w("v-if", !0),
                      ],
                      2
                    ),
                    A.value
                      ? (n(),
                        o("div", sg, [
                          e(
                            "div",
                            {
                              class: "account btn",
                              onClick:
                                M[0] || (M[0] = (ke) => O(s.value.orderNo)),
                            },
                            t(H.$t("confirmTheAccount")),
                            1
                          ),
                          C.value
                            ? (n(),
                              o(
                                "div",
                                {
                                  key: 0,
                                  class: "appeal btn",
                                  onClick:
                                    M[1] || (M[1] = (ke) => K(s.value.orderNo)),
                                },
                                t(H.$t("appeal")),
                                1
                              ))
                            : w("v-if", !0),
                          s.value.state == 3
                            ? (n(),
                              o(
                                "div",
                                {
                                  key: 1,
                                  class: "appeal btn",
                                  onClick: M[2] || (M[2] = (ke) => F()),
                                },
                                t(H.$t("AppealsAdmin")),
                                1
                              ))
                            : w("v-if", !0),
                          s.value.state == 1
                            ? (n(),
                              o(
                                "div",
                                {
                                  key: 2,
                                  class: "wrong btn",
                                  onClick: M[3] || (M[3] = (ke) => W()),
                                },
                                t(H.$t("c2cState14")),
                                1
                              ))
                            : w("v-if", !0),
                        ]))
                      : w("v-if", !0),
                  ],
                  2
                ),
                e("div", lg, [
                  w(" 进度条 "),
                  h(
                    on,
                    {
                      state: (J = s.value) == null ? void 0 : J.state,
                      isAppealCompleted:
                        (Y = s.value) == null ? void 0 : Y.isAppealCompleted,
                    },
                    null,
                    8,
                    ["state", "isAppealCompleted"]
                  ),
                  e("div", og, [
                    e("div", ig, "New UPI " + t(H.$t("withdraw")), 1),
                    e("div", rg, [
                      e("span", null, t(H.$t("orderAmount")), 1),
                      V(t(a(ve)(s.value.orderAmount)), 1),
                    ]),
                    [4, 14].includes(s.value.state)
                      ? (n(),
                        o("div", cg, [
                          e("span", null, t(H.$t("actualAmount")), 1),
                          V(t(a(ve)(s.value.realAmount)), 1),
                        ]))
                      : w("v-if", !0),
                    f.value
                      ? w("v-if", !0)
                      : (n(),
                        o("div", dg, [
                          e("span", null, t(H.$t("award")), 1),
                          V(t(a(ve)(s.value.discountAmount)), 1),
                        ])),
                    e("div", ug, [
                      e("span", null, t(H.$t("orderTime")), 1),
                      V(t(s.value.createTime), 1),
                    ]),
                    s.value.state == 14
                      ? (n(),
                        o("div", vg, [
                          e("span", null, t(H.$t("c2cTip47")), 1),
                          V(t(s.value.lastUpdateTime), 1),
                        ]))
                      : w("v-if", !0),
                    pg,
                    R.value
                      ? w("v-if", !0)
                      : (n(),
                        o(
                          "div",
                          {
                            key: 3,
                            class: "order-id",
                            onClick:
                              M[4] ||
                              (M[4] = (ke) => a(De)(s.value.transactionNo)),
                          },
                          [_g, V(t(s.value.transactionNo), 1)]
                        )),
                    e(
                      "div",
                      {
                        class: "order-id",
                        onClick:
                          M[5] || (M[5] = (ke) => a(De)(s.value.orderNo)),
                      },
                      [
                        e("span", null, t(H.$t("orderNo")), 1),
                        V(t(s.value.orderNo), 1),
                      ]
                    ),
                    R.value
                      ? w("v-if", !0)
                      : (n(),
                        o("div", hg, [
                          e("span", null, t(H.$t("PaymentTime")), 1),
                          V(t(s.value.rechargeFinishTime), 1),
                        ])),
                  ]),
                  R.value
                    ? w("v-if", !0)
                    : (n(),
                      o("div", mg, [
                        e("div", fg, t(H.$t("information")), 1),
                        e(
                          "div",
                          {
                            class: "upi-id",
                            onClick:
                              M[6] ||
                              (M[6] = (ke) => a(De)(s.value.sellerAccountNo)),
                          },
                          [wg, V(t(s.value.sellerAccountNo), 1)]
                        ),
                      ])),
                  [5, 1, 9, 3, 4, 6].includes(s.value.state) &&
                  (le = s.value) != null &&
                  le.rechargeOssUrls
                    ? (n(),
                      o("div", yg, [
                        e("div", gg, t(H.$t("c2cTip50")), 1),
                        e("div", $g, [
                          (n(!0),
                          o(
                            ne,
                            null,
                            Ne(
                              k(
                                (we = s.value) == null
                                  ? void 0
                                  : we.rechargeOssUrls
                              ),
                              (ke, ze) => (
                                n(),
                                o(
                                  "div",
                                  {
                                    class: "imgD",
                                    key: ze,
                                    style: ua(
                                      `background-image: url('${
                                        ke == null ? void 0 : ke.fileUrl
                                      }');`
                                    ),
                                    onClick: (de) =>
                                      U(ke == null ? void 0 : ke.fileUrl),
                                  },
                                  null,
                                  12,
                                  kg
                                )
                              )
                            ),
                            128
                          )),
                        ]),
                      ]))
                    : w("v-if", !0),
                  ((Me = s.value) == null ? void 0 : Me.state) == 14 &&
                  (ye = s.value) != null &&
                  ye.ossUrls
                    ? (n(),
                      o("div", bg, [
                        e("h1", null, t(H.$t("c2cTip48")), 1),
                        e("div", Cg, [
                          (n(!0),
                          o(
                            ne,
                            null,
                            Ne(
                              k(
                                (ce = s.value) == null ? void 0 : ce.ossUrls,
                                1
                              ),
                              (ke, ze) => (
                                n(),
                                o(
                                  "div",
                                  {
                                    class: "imgD",
                                    key: ze,
                                    style: ua(
                                      `background-image: url('${
                                        ke == null ? void 0 : ke.fileUrl
                                      }');`
                                    ),
                                    onClick: (de) =>
                                      U(ke == null ? void 0 : ke.fileUrl),
                                  },
                                  null,
                                  12,
                                  Tg
                                )
                              )
                            ),
                            128
                          )),
                        ]),
                      ]))
                    : w("v-if", !0),
                  ((He = s.value) == null ? void 0 : He.state) == 14 &&
                  k((xe = s.value) == null ? void 0 : xe.ossUrls, 2)
                    ? (n(),
                      o("div", Ig, [
                        e("h1", null, t(H.$t("c2cTip49")), 1),
                        e("video", Sg, [
                          e(
                            "source",
                            {
                              src:
                                (Re = k(
                                  (pe = s.value) == null ? void 0 : pe.ossUrls,
                                  2
                                )[0]) == null
                                  ? void 0
                                  : Re.fileUrl,
                              type: "video/ogg",
                            },
                            null,
                            8,
                            Ng
                          ),
                          e(
                            "source",
                            {
                              src:
                                (he = k(
                                  (be = s.value) == null ? void 0 : be.ossUrls,
                                  2
                                )[0]) == null
                                  ? void 0
                                  : he.fileUrl,
                              type: "video/mp4",
                            },
                            null,
                            8,
                            Rg
                          ),
                          e(
                            "source",
                            {
                              src:
                                (Ee = k(
                                  (je = s.value) == null ? void 0 : je.ossUrls,
                                  2
                                )[0]) == null
                                  ? void 0
                                  : Ee.fileUrl,
                              type: "video/webm",
                            },
                            null,
                            8,
                            Dg
                          ),
                        ]),
                      ]))
                    : w("v-if", !0),
                ]),
              ]));
        }
      );
    },
  });
const Ug = ie(Ag, [
    ["__scopeId", "data-v-0f202033"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/wallet/Withdraw/C2cDetail/index.vue",
    ],
  ]),
  rk = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: Ug },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  Bg = { class: "bankCard__container" },
  Pg = { key: 0, class: "bankCard__container-content" },
  Wg = { class: "bankCard__container-content__card" },
  Og = { class: "bankCard__container-content__card-top ar-1px-b" },
  Lg = ["src"],
  Mg = { class: "bankCard__container-content__card-mid" },
  qg = { class: "line" },
  Vg = { class: "line" },
  jg = { class: "line" },
  xg = { key: 1, class: "bankCard__container-default" },
  Hg = oe({
    __name: "index",
    setup(y) {
      const { setLoading: l } = et(),
        v = fe();
      pt();
      const c = wt(),
        u = q(() => c.getWithdrawal);
      S(!1);
      const i = q(() => c.getWithdrawal.bid.toString()),
        p = S([]);
      function _() {
        v.replace({ name: "Withdraw", query: { bid: i.value } });
      }
      const $ = Be({ bid: c.getWithdrawal.bid, withdrawid: 5 });
      function b(d) {
        v.replace({ name: "Withdraw", query: { bid: d.bid } });
      }
      const s = Be({ withdrawid: 5 });
      async function m() {
        l(!0);
        const d = await ae(yt(s));
        d &&
          ((p.value = d.data.withdrawalslist),
          (d.data.withdrawalslist.length > 0 && c.getWithdrawal.bid == 0) ||
          d.data.withdrawalslist.length == 1
            ? (u.value.bid = d.data.withdrawalslist[0].bid)
            : d.data.withdrawalslist.length == 0 && (u.value.bid = 0),
          c.setWithdrawal({ ...u.value }),
          c.setWithdrawalslist(d.data.withdrawalslist)),
          l(!1);
      }
      return (
        Ce(async () => {
          v.currentRoute.value.query.type == "Add"
            ? await m()
            : (p.value = c.getWithdrawalslist);
        }),
        (d, R) => {
          const C = L("NavBar"),
            A = L("van-radio"),
            N = L("van-radio-group");
          return (
            n(),
            o("div", Bg, [
              h(
                C,
                {
                  title: d.$t("paymentMethod"),
                  "left-arrow": "",
                  onClickLeft: _,
                },
                null,
                8,
                ["title"]
              ),
              p.value.length > 0
                ? (n(),
                  o("div", Pg, [
                    (n(!0),
                    o(
                      ne,
                      null,
                      Ne(
                        p.value,
                        (f, T) => (
                          n(),
                          o(
                            "div",
                            {
                              class: "bankCard__container-content__item",
                              key: f.bid,
                            },
                            [
                              h(
                                N,
                                {
                                  modelValue: i.value,
                                  "onUpdate:modelValue":
                                    R[0] || (R[0] = (k) => (i.value = k)),
                                },
                                {
                                  default: te(() => [
                                    e("div", Wg, [
                                      e("div", Og, [
                                        e("div", null, [
                                          e(
                                            "img",
                                            {
                                              src: a($e)(
                                                "wallet/withdrawType",
                                                `${$.withdrawid}`
                                              ),
                                            },
                                            null,
                                            8,
                                            Lg
                                          ),
                                          V(
                                            " " + t(d.$t("paymentMethodOfPix")),
                                            1
                                          ),
                                        ]),
                                        e("div", null, [
                                          h(
                                            A,
                                            {
                                              name: `${f.bid.toString()}`,
                                              "icon-size": "22px",
                                              onClick: (k) => b(f),
                                            },
                                            null,
                                            8,
                                            ["name", "onClick"]
                                          ),
                                        ]),
                                      ]),
                                      e("div", Mg, [
                                        e("div", qg, t(f.beneficiaryName), 1),
                                        e("div", Vg, t(f.accountNo), 1),
                                        e("div", jg, t(f.bankName), 1),
                                      ]),
                                      w(` <div class="delete" @click="onShowDeleteDialog(item)">
							<van-icon name="delete" color="rgba(238, 54, 37, 1)" size="20" />
							{{ $t('delete') }}
						</div> `),
                                    ]),
                                  ]),
                                  _: 2,
                                },
                                1032,
                                ["modelValue"]
                              ),
                            ]
                          )
                        )
                      ),
                      128
                    )),
                  ]))
                : (n(),
                  o("div", xg, [
                    h(Bt, null, {
                      text: te(() => [
                        e("span", null, t(d.$t("noPaymentMethodsYet")), 1),
                      ]),
                      _: 1,
                    }),
                  ])),
              h(aa, { type: 5 }),
              w(` <Dialog
			v-model:show="delelteDialogShow"
			@confirm="onDelete"
			:show-cancel-btn="true"
			:title="$t('tipCanNotRetrivedAfterDeleted')"
			:confirmText="$t('confirmDelete')"
			:cancelText="$t('cancel')"
		>
			<template #header>
				<img v-lazy="getIconsPublic('common', 'warn')" />
			</template>
			<template #content>
				<img v-lazy="getIconsPublic('common', 'closeGrey')" class="dialog__content-bottom" @click="delelteDialogShow = false" />
			</template>
		</Dialog> `),
            ])
          );
        }
      );
    },
  });
const Eg = ie(Hg, [
    ["__scopeId", "data-v-abf3326c"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/wallet/Withdraw/PIX/index.vue",
    ],
  ]),
  ck = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: Eg },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  Fg = (y) => (Oe("data-v-290c4222"), (y = y()), Le(), y),
  zg = { class: "type4_C" },
  Kg = { class: "type4_C-list" },
  Gg = { class: "header-title" },
  Qg = ["onClick"],
  Yg = {
    key: 0,
    xmlns: "http://www.w3.org/2000/svg",
    width: "60",
    height: "60",
    viewBox: "0 0 60 60",
    fill: "none",
  },
  Zg = Fg(() =>
    e(
      "path",
      {
        "fill-rule": "evenodd",
        "clip-rule": "evenodd",
        d: "M60 30C60 46.5686 46.5686 60 30 60C13.4314 60 0 46.5686 0 30C0 13.4314 13.4314 0 30 0C46.5686 0 60 13.4314 60 30ZM14.4 34.2149L19.3014 29.0266C20.9353 30.363 24.2029 33.2714 27.4705 37.2807C27.5276 37.3507 27.7006 36.9707 28.0345 36.2374C29.4965 33.0269 34.0423 23.0442 45.4425 14.4053C45.5467 14.3263 45.5229 15.1444 45.4865 16.397C45.4534 17.5342 45.41 19.0295 45.4425 20.5367C45.5024 23.3195 45.9093 26.1966 45.9093 26.1966C45.9093 26.1966 39.374 27.8474 28.1707 46.0063C28.1442 46.0494 27.8296 45.6959 27.2806 45.0789C25.2645 42.8134 20.0868 36.9951 14.4 34.2149Z",
        fill: "var(--main-color)",
      },
      null,
      -1
    )
  ),
  Xg = [Zg],
  Jg = { class: "type4-body" },
  e$ = { class: "type4-body-id" },
  t$ = { key: 1, class: "noData" },
  a$ = oe({
    __name: "index",
    setup(y) {
      const l = fe(),
        v = pt(),
        c = l.currentRoute.value.query.Type4name,
        u = S([]),
        i = S(null),
        p = () => {
          const m = u.value.find((d) => {
            d.bid == i.value;
          })
            ? i.value
            : 0;
          l.replace({ name: "Withdraw", query: { bid: m, type: 22 } });
        },
        _ = (s) => {
          l.replace({ name: "Withdraw", query: { bid: s, type: 22 } });
        },
        $ = async () => {
          l.replace({ name: "Withdraw-AddRsnPay", query: { Type4name: c } });
        },
        b = async () => {
          var m;
          const s = await ae(yt({ withdrawid: 22 }));
          s &&
            (u.value =
              ((m = s.data) == null ? void 0 : m.withdrawalslist) || []);
        };
      return (
        Ce(() => {
          (i.value = v.query.bid || 0), b();
        }),
        (s, m) => {
          const d = L("NavBar"),
            R = rt("throttle-click");
          return (
            n(),
            o("div", zg, [
              h(
                d,
                {
                  title: a(c) + s.$t("paymentMethod"),
                  "left-arrow": "",
                  onClickLeft: p,
                },
                null,
                8,
                ["title"]
              ),
              e("div", Kg, [
                u.value.length
                  ? (n(!0),
                    o(
                      ne,
                      { key: 0 },
                      Ne(
                        u.value,
                        (C, A) => (
                          n(),
                          o("div", { key: A, class: "type4_C-item" }, [
                            e(
                              "div",
                              { class: ee(["header", `${C.walletName}`]) },
                              [
                                e("div", Gg, t(C.bankName), 1),
                                e(
                                  "div",
                                  {
                                    class: ee([
                                      "select-btn",
                                      { isSelect: C.bid == i.value },
                                    ]),
                                    onClick: (N) => _(C.bid),
                                  },
                                  [
                                    C.bid == i.value
                                      ? (n(), o("svg", Yg, Xg))
                                      : w("v-if", !0),
                                  ],
                                  10,
                                  Qg
                                ),
                              ],
                              2
                            ),
                            e("div", Jg, [e("div", e$, t(C.mobileNo), 1)]),
                          ])
                        )
                      ),
                      128
                    ))
                  : _e(
                      (n(),
                      o("div", t$, [V(t(s.$t("upiAddPaymentMethod")), 1)])),
                      [[R, { handler: $, wait: 1e3 }]]
                    ),
              ]),
            ])
          );
        }
      );
    },
  });
const n$ = ie(a$, [
    ["__scopeId", "data-v-290c4222"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/wallet/Withdraw/RsnPay/index.vue",
    ],
  ]),
  dk = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: n$ },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  s$ = (y) => (Oe("data-v-8da75fee"), (y = y()), Le(), y),
  l$ = { class: "type4_C" },
  o$ = { class: "type4_C-list" },
  i$ = { class: "header-title" },
  r$ = ["onClick"],
  c$ = {
    key: 0,
    xmlns: "http://www.w3.org/2000/svg",
    width: "60",
    height: "60",
    viewBox: "0 0 60 60",
    fill: "none",
  },
  d$ = s$(() =>
    e(
      "path",
      {
        "fill-rule": "evenodd",
        "clip-rule": "evenodd",
        d: "M60 30C60 46.5686 46.5686 60 30 60C13.4314 60 0 46.5686 0 30C0 13.4314 13.4314 0 30 0C46.5686 0 60 13.4314 60 30ZM14.4 34.2149L19.3014 29.0266C20.9353 30.363 24.2029 33.2714 27.4705 37.2807C27.5276 37.3507 27.7006 36.9707 28.0345 36.2374C29.4965 33.0269 34.0423 23.0442 45.4425 14.4053C45.5467 14.3263 45.5229 15.1444 45.4865 16.397C45.4534 17.5342 45.41 19.0295 45.4425 20.5367C45.5024 23.3195 45.9093 26.1966 45.9093 26.1966C45.9093 26.1966 39.374 27.8474 28.1707 46.0063C28.1442 46.0494 27.8296 45.6959 27.2806 45.0789C25.2645 42.8134 20.0868 36.9951 14.4 34.2149Z",
        fill: "var(--main-color)",
      },
      null,
      -1
    )
  ),
  u$ = [d$],
  v$ = { class: "type4-body" },
  p$ = { class: "type4-body-name" },
  _$ = { class: "type4-body-id" },
  h$ = { key: 1, class: "noData" },
  m$ = { class: "type4_C-addbtn" },
  f$ = oe({
    __name: "index",
    setup(y) {
      const l = fe(),
        v = pt(),
        c = l.currentRoute.value.query.Type4name,
        u = Number(l.currentRoute.value.query.withdrawType),
        i = S([]),
        p = S(null),
        _ = () => {
          const d = i.value.find((R) => {
            R.bid == p.value;
          })
            ? p.value
            : 0;
          l.replace({ name: "Withdraw", query: { bid: d, type: u } });
        },
        $ = (m) => {
          l.replace({ name: "Withdraw", query: { bid: m, type: u } });
        },
        b = async () => {
          l.replace({
            name: "Withdraw-AddType4",
            query: { Type4name: c, withdrawType: u },
          });
        },
        s = async () => {
          var d;
          const m = await ae(yt({ withdrawid: u }));
          m &&
            (i.value =
              ((d = m.data) == null ? void 0 : d.withdrawalslist) || []);
        };
      return (
        Ce(() => {
          (p.value = v.query.bid || 0), s();
        }),
        (m, d) => {
          const R = L("NavBar"),
            C = rt("throttle-click");
          return (
            n(),
            o("div", l$, [
              h(
                R,
                {
                  title: a(c) + m.$t("paymentMethod"),
                  "left-arrow": "",
                  onClickLeft: _,
                },
                null,
                8,
                ["title"]
              ),
              e("div", o$, [
                i.value.length
                  ? (n(!0),
                    o(
                      ne,
                      { key: 0 },
                      Ne(
                        i.value,
                        (A, N) => (
                          n(),
                          o("div", { key: N, class: "type4_C-item" }, [
                            e(
                              "div",
                              { class: ee(["header", `${A.walletName}`]) },
                              [
                                e("div", i$, t(A.walletName), 1),
                                e(
                                  "div",
                                  {
                                    class: ee([
                                      "select-btn",
                                      { isSelect: A.bid == p.value },
                                    ]),
                                    onClick: (f) => $(A.bid),
                                  },
                                  [
                                    A.bid == p.value
                                      ? (n(), o("svg", c$, u$))
                                      : w("v-if", !0),
                                  ],
                                  10,
                                  r$
                                ),
                              ],
                              2
                            ),
                            e("div", v$, [
                              e("div", p$, t(A.beneficiaryName), 1),
                              e("div", _$, t(A.mobileNO), 1),
                            ]),
                          ])
                        )
                      ),
                      128
                    ))
                  : _e(
                      (n(),
                      o("div", h$, [V(t(m.$t("upiAddPaymentMethod")), 1)])),
                      [[C, { handler: b, wait: 1e3 }]]
                    ),
              ]),
              _e((n(), o("div", m$, [V(t(m.$t("upiAddPaymentMethod")), 1)])), [
                [C, { handler: b, wait: 1e3 }],
              ]),
            ])
          );
        }
      );
    },
  });
const w$ = ie(f$, [
    ["__scopeId", "data-v-8da75fee"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/wallet/Withdraw/Type4/index.vue",
    ],
  ]),
  uk = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: w$ },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  y$ = { class: "USDT__container" },
  g$ = { key: 0, class: "USDT__container-content" },
  $$ = { class: "USDT__container-content__card" },
  k$ = { class: "USDT__container-content__card-top" },
  b$ = { class: "USDT__container-content__card-mid ar-1px-b" },
  C$ = { key: 1, class: "USDT__container-default" },
  T$ = oe({
    __name: "index",
    setup(y) {
      const { setLoading: l } = et(),
        { getUserInfo: v } = Jt(),
        c = Zt();
      v({ signature: c.token });
      const u = fe(),
        i = wt(),
        p = i.getWithdrawal;
      S(!1);
      const _ = q(() => i.getWithdrawal.bid.toString()),
        $ = S([]);
      Be({ bid: i.getWithdrawal.bid, withdrawid: i.getWithdrawal.type });
      function b(R) {
        u.replace({ name: "Withdraw", query: { bid: R.bid } });
      }
      const s = Be({ withdrawid: i.getWithdrawal.type });
      async function m() {
        l(!0);
        const R = await ae(yt(s));
        R &&
          (($.value = R.data.withdrawalslist),
          (R.data.withdrawalslist.length > 0 && i.getWithdrawal.bid == 0) ||
          R.data.withdrawalslist.length == 1
            ? (p.bid = R.data.withdrawalslist[0].bid)
            : R.data.withdrawalslist.length == 0 && (p.bid = 0),
          i.setWithdrawal({ ...p }),
          i.setWithdrawalslist(R.data.withdrawalslist)),
          l(!1);
      }
      Ce(async () => {
        u.currentRoute.value.query.type == "Add"
          ? await m()
          : ($.value = i.getWithdrawalslist);
      });
      function d() {
        u.replace({ name: "Withdraw", query: { bid: _.value } });
      }
      return (R, C) => {
        const A = L("NavBar"),
          N = L("svg-icon"),
          f = L("van-radio"),
          T = L("van-radio-group");
        return (
          n(),
          o("div", y$, [
            h(
              A,
              { title: R.$t("usdtAddr"), "left-arrow": "", onClickLeft: d },
              null,
              8,
              ["title"]
            ),
            $.value.length > 0
              ? (n(),
                o("div", g$, [
                  (n(!0),
                  o(
                    ne,
                    null,
                    Ne(
                      $.value,
                      (k) => (
                        n(),
                        o(
                          "div",
                          {
                            class: "USDT__container-content__item",
                            key: k.bid,
                          },
                          [
                            h(
                              T,
                              {
                                modelValue: _.value,
                                "onUpdate:modelValue":
                                  C[0] || (C[0] = (I) => (_.value = I)),
                              },
                              {
                                default: te(() => [
                                  e("div", $$, [
                                    e("div", k$, [
                                      h(N, { name: "bankHeader" }),
                                      h(N, { name: "usdtLogo3" }),
                                    ]),
                                    e("div", b$, [
                                      e("span", null, t(k.accountNo), 1),
                                      e("span", null, t(k.usdtRemarkName), 1),
                                    ]),
                                    e("div", null, [
                                      w("这是假的"),
                                      h(
                                        f,
                                        {
                                          name: `${k.bid.toString()}`,
                                          "icon-size": "18px",
                                          onClick: (I) => b(k),
                                        },
                                        {
                                          default: te(() => [
                                            V(t(R.$t("select")), 1),
                                          ]),
                                          _: 2,
                                        },
                                        1032,
                                        ["name", "onClick"]
                                      ),
                                      w(` <div @click="onShowDeleteDialog(item)">
								<img :src="getIcons('wallet/withdraw', 'delete')" />{{ $t('delete') }}
							</div> `),
                                    ]),
                                  ]),
                                ]),
                                _: 2,
                              },
                              1032,
                              ["modelValue"]
                            ),
                          ]
                        )
                      )
                    ),
                    128
                  )),
                ]))
              : (n(),
                o("div", C$, [
                  h(Bt, null, {
                    text: te(() => [
                      e("span", null, t(R.$t("noPaymentMethodsYet")), 1),
                    ]),
                    _: 1,
                  }),
                ])),
            h(aa, { type: 3 }),
            w(` <Dialog
			v-model:show="delelteDialogShow"
			@confirm="onDelete"
			:show-cancel-btn="true"
			:title="$t('tipCanNotRetrivedAfterDeleted')"
			:confirmText="$t('confirmDelete')"
			:cancelText="$t('cancel')"
		>
			<template #content>
				<img v-lazy="getIcons('main', 'close')" class="dialog__content-bottom" @click="delelteDialogShow = false" />
			</template>
		</Dialog> `),
          ])
        );
      };
    },
  });
const I$ = ie(T$, [
    ["__scopeId", "data-v-1cef303f"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/wallet/Withdraw/USDT/index.vue",
    ],
  ]),
  vk = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: I$ },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  S$ = { class: "upi_C" },
  N$ = { class: "upi_C-list" },
  R$ = { class: "header" },
  D$ = { class: "header-title" },
  A$ = ["onClick"],
  U$ = { class: "upi-body" },
  B$ = { class: "upi-body-name" },
  P$ = { class: "upi-body-id" },
  W$ = { class: "upi-body-id" },
  O$ = { class: "upi_C-addbtn" },
  L$ = oe({
    __name: "index",
    setup(y) {
      const l = fe(),
        v = pt(),
        c = S([]),
        u = S(null),
        i = () => {
          const s = c.value.find((m) => {
            m.bid == u.value;
          })
            ? u.value
            : 0;
          l.replace({ name: "Withdraw", query: { bid: s, type: 2 } });
        },
        p = (b) => {
          l.replace({ name: "Withdraw", query: { bid: b, type: 2 } });
        },
        _ = async () => {
          l.replace({ name: "Withdraw-AddUpi" });
        },
        $ = async () => {
          var s;
          const b = await ae(yt({ withdrawid: 2 }));
          b &&
            (c.value =
              ((s = b.data) == null ? void 0 : s.withdrawalslist) || []);
        };
      return (
        Ce(() => {
          (u.value = v.query.bid || 0), $();
        }),
        (b, s) => {
          const m = L("NavBar"),
            d = rt("throttle-click");
          return (
            n(),
            o("div", S$, [
              h(
                m,
                {
                  title: b.$t("upiPaymentMethod"),
                  "left-arrow": "",
                  onClickLeft: i,
                },
                null,
                8,
                ["title"]
              ),
              e("div", N$, [
                c.value.length
                  ? (n(!0),
                    o(
                      ne,
                      { key: 0 },
                      Ne(
                        c.value,
                        (R, C) => (
                          n(),
                          o("div", { key: C, class: "upi_C-item" }, [
                            e("div", R$, [
                              e("div", D$, t(b.$t("upiCollectMoney")), 1),
                              e(
                                "div",
                                {
                                  class: ee([
                                    "select-btn",
                                    { isSelect: R.bid == u.value },
                                  ]),
                                  onClick: (A) => p(R.bid),
                                },
                                null,
                                10,
                                A$
                              ),
                            ]),
                            e("div", U$, [
                              e("div", B$, t(R.upiName), 1),
                              e("div", P$, t(R.upiAccount), 1),
                              e("div", W$, t(R.mobileNo), 1),
                            ]),
                          ])
                        )
                      ),
                      128
                    ))
                  : (n(),
                    Te(
                      Bt,
                      { key: 1 },
                      {
                        text: te(() => [
                          e("span", null, t(b.$t("noPaymentMethodsYet")), 1),
                        ]),
                        _: 1,
                      }
                    )),
              ]),
              _e((n(), o("div", O$, [V(t(b.$t("upiAddPaymentMethod")), 1)])), [
                [d, { handler: _, wait: 1e3 }],
              ]),
            ])
          );
        }
      );
    },
  });
const M$ = ie(L$, [
    ["__scopeId", "data-v-68a41569"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/wallet/Withdraw/Upi/index.vue",
    ],
  ]),
  pk = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: M$ },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  q$ = { class: "cancelW" },
  V$ = { class: "orderInfo" },
  j$ = { class: "b" },
  x$ = { class: "reason" },
  H$ = { class: "fail" },
  E$ = { class: "van-dialog__content-title" },
  F$ = { class: "van-dialog__content-note" },
  z$ = oe({
    __name: "index",
    setup(y) {
      const { t: l } = Ie(),
        v = fe(),
        c = pt(),
        u = S(),
        i = S("0"),
        p = S(!1),
        _ = S(""),
        $ = q(() => {
          var f;
          return i.value == "0"
            ? _.value
            : (f = u.value.find((T) => T.id == i.value)) == null
            ? void 0
            : f.reasonText;
        }),
        b = () => {
          v.go(-1);
        },
        s = S(""),
        m = S(""),
        d = S(""),
        R = S("");
      async function C() {
        const f = await ae(Oa({ type: 1 }));
        f && (u.value = f.data);
      }
      async function A() {
        (await ae(
          Ps({ orderNo: R.value, cancelReason: $.value, reamrk: "" })
        )) && ((p.value = !1), b());
      }
      async function N() {
        if (i.value == "0" && _.value.trim().length == 0) {
          re(l("enterOtherReason"));
          return;
        }
        p.value = !0;
      }
      return (
        Ce(() => {
          var f, T, k, I, D, O, K, P;
          (s.value =
            ((T = (f = c.query) == null ? void 0 : f.orderAmount) == null
              ? void 0
              : T.toString()) || ""),
            (m.value =
              ((I = (k = c.query) == null ? void 0 : k.sellerAccountNo) == null
                ? void 0
                : I.toString()) || ""),
            (d.value =
              ((O = (D = c.query) == null ? void 0 : D.createTime) == null
                ? void 0
                : O.toString()) || ""),
            (R.value =
              ((P = (K = c.query) == null ? void 0 : K.orderNo) == null
                ? void 0
                : P.toString()) || ""),
            C();
        }),
        (f, T) => {
          const k = L("NavBar"),
            I = L("van-radio"),
            D = L("van-radio-group"),
            O = L("van-field"),
            K = L("van-dialog"),
            P = rt("lazy");
          return (
            n(),
            o("div", q$, [
              h(k, {
                title: "取消订单",
                "left-arrow": "",
                onClickLeft: b,
                backgroundColor: "transparent",
              }),
              e("div", V$, [
                e("div", null, [
                  e("span", null, t(f.$t("withdrawalA")), 1),
                  e("span", j$, t(a(ve)(s.value)), 1),
                ]),
                e("div", null, [
                  e("span", null, "UPI " + t(f.$t("account")), 1),
                  e("span", null, t(m.value), 1),
                ]),
                e("div", null, [
                  e("span", null, t(a(Vt)(d.value, "yyyy-MM-dd")), 1),
                  e(
                    "span",
                    {
                      class: "copy",
                      onClick: T[0] || (T[0] = (z) => a(De)(R.value)),
                    },
                    t(R.value),
                    1
                  ),
                ]),
              ]),
              e("div", x$, [
                e("h2", null, t(f.$t("cancelReason")), 1),
                h(
                  D,
                  {
                    modelValue: i.value,
                    "onUpdate:modelValue":
                      T[1] || (T[1] = (z) => (i.value = z)),
                    shape: "dot",
                    "checked-color": "#ee0a24",
                  },
                  {
                    default: te(() => [
                      (n(!0),
                      o(
                        ne,
                        null,
                        Ne(
                          u.value,
                          (z, Q) => (
                            n(),
                            Te(
                              I,
                              { key: Q, name: z.id.toString() },
                              {
                                default: te(() => [V(t(z.reasonText), 1)]),
                                _: 2,
                              },
                              1032,
                              ["name"]
                            )
                          )
                        ),
                        128
                      )),
                      h(
                        I,
                        { name: "0" },
                        { default: te(() => [V(t(f.$t("other")), 1)]), _: 1 }
                      ),
                    ]),
                    _: 1,
                  },
                  8,
                  ["modelValue"]
                ),
                h(
                  O,
                  {
                    class: "textarea",
                    disabled: i.value != "0",
                    modelValue: _.value,
                    "onUpdate:modelValue":
                      T[2] || (T[2] = (z) => (_.value = z)),
                    rows: "3",
                    autosize: "",
                    type: "textarea",
                    maxlength: "150",
                    placeholder: f.$t("enterOtherReason"),
                  },
                  null,
                  8,
                  ["disabled", "modelValue", "placeholder"]
                ),
              ]),
              e(
                "div",
                { class: "cancel", onClick: N },
                t(f.$t("confirmCancel")),
                1
              ),
              h(
                K,
                {
                  show: p.value,
                  "onUpdate:show": T[4] || (T[4] = (z) => (p.value = z)),
                  "show-confirm-button": !1,
                  "z-index": "100",
                  closeOnClickOverlay: !0,
                },
                {
                  default: te(() => [
                    _e(e("img", H$, null, 512), [
                      [P, a($e)("wallet/recharge", "tip")],
                    ]),
                    e("div", E$, t(f.$t("cancelW")), 1),
                    e("div", F$, [e("span", null, t(f.$t("c2cWTip11")), 1)]),
                    e(
                      "div",
                      { class: "van-dialog__content-btn", onClick: A },
                      t(f.$t("confirmCancel")),
                      1
                    ),
                    _e(
                      e(
                        "img",
                        {
                          class: "close",
                          onClick: T[3] || (T[3] = (z) => (p.value = !1)),
                        },
                        null,
                        512
                      ),
                      [[P, a(ge)("main", "close")]]
                    ),
                  ]),
                  _: 1,
                },
                8,
                ["show"]
              ),
            ])
          );
        }
      );
    },
  });
const K$ = ie(z$, [
    ["__scopeId", "data-v-522a488b"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/wallet/Withdraw/c2cCancelWithdrawal/index.vue",
    ],
  ]),
  _k = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: K$ },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  G$ = { class: "wrongA" },
  Q$ = { class: "head" },
  Y$ = { class: "content" },
  Z$ = { class: "amount" },
  X$ = { class: "input" },
  J$ = { class: "place-div" },
  e0 = { class: "img" },
  t0 = { class: "uploadImg" },
  a0 = { class: "tip" },
  n0 = { class: "img video" },
  s0 = { class: "uploadImg" },
  l0 = { key: 0, class: "v", controls: "" },
  o0 = ["src"],
  i0 = ["src"],
  r0 = ["src"],
  c0 = { key: 1, class: "videoBox loading" },
  d0 = oe({
    __name: "index",
    setup(y) {
      var f;
      const l = fe(),
        { t: v } = Ie(),
        c = q(() => Ve().getDollarSign),
        u = S([]),
        i = S([]),
        p = S([]),
        _ = S(),
        $ = S(),
        b = S(!1),
        s = S({
          orderNo:
            (f = l.currentRoute.value.query) == null ? void 0 : f.orderNo,
          realAmount: 0,
          ossUrls: [{}],
        }),
        m = q(() => {
          var T;
          return !(
            ((T = s.value.orderNo) == null
              ? void 0
              : T.toString().trim().length) == 0 ||
            +(s.value.realAmount <= 0) ||
            p.value.length == 0 ||
            b.value
          );
        }),
        d = async (T) => {
          const k = new FormData();
          (T == null ? void 0 : T.length) > 0
            ? T.forEach((D) => {
                k.append("files", D.file);
              })
            : k.append("files", T.file),
            (await ae(ja(k))).data.forEach((D) => {
              p.value.push(D.src);
            });
        },
        R = (T, k) => (
          p.value.filter((I, D) => {
            k.index == D && p.value.splice(D, 1);
          }),
          !0
        ),
        C = async (T) => {
          b.value = !0;
          const k = new FormData();
          k.append("files", T.file);
          const I = await ae(Ws(k));
          I &&
            ((_.value = I.data[0].ossHttp + "/" + I.data[0].src),
            ($.value = I.data[0].src)),
            (b.value = !1);
        };
      async function A() {
        if (!m.value) return;
        if (b.value)
          return re({ message: v("c2cTip45"), wordBreak: "break-word" });
        (s.value.ossUrls.length = 0),
          p.value.forEach((I) => {
            s.value.ossUrls.push({ fileType: 1, fileUrl: I });
          }),
          $.value && s.value.ossUrls.push({ fileType: 2, fileUrl: $.value });
        const [T, k] = await Ma(Os(s.value));
        k.code == 0
          ? N(v("submitSuccess"))
          : k.msgCode == "281" && k.code == 1
          ? N(k.msg)
          : Gt(k);
      }
      function N(T) {
        re({ message: T, wordBreak: "break-word" }),
          setTimeout(() => {
            l.replace({
              name: "Withdraw-C2cDetail",
              query: { order: s.value.orderNo },
            });
          }, 2e3);
      }
      return (T, k) => {
        const I = L("NavBar"),
          D = L("van-field"),
          O = L("van-uploader"),
          K = L("van-icon");
        return (
          n(),
          o("div", G$, [
            e("div", Q$, [
              h(I, {
                title: "",
                "left-arrow": "",
                onClickLeft: k[0] || (k[0] = () => a(l).back()),
                backgroundColor: "transparent",
              }),
              e("h1", null, t(T.$t("c2cState14")), 1),
              e("div", null, t(T.$t("c2cTip35")), 1),
              e("div", null, t(T.$t("c2cTip36")), 1),
            ]),
            e("div", Y$, [
              e("div", Z$, [
                e("h1", null, t(T.$t("c2cTip37")), 1),
                e("p", null, t(T.$t("c2cTip38")), 1),
                e("div", X$, [
                  e("div", J$, t(c.value), 1),
                  h(
                    D,
                    {
                      modelValue: s.value.realAmount,
                      "onUpdate:modelValue":
                        k[1] || (k[1] = (P) => (s.value.realAmount = P)),
                      modelModifiers: { number: !0 },
                      center: "",
                      type: "digit",
                      placeholder: T.$t("enterAmount"),
                      class: "inp",
                    },
                    null,
                    8,
                    ["modelValue", "placeholder"]
                  ),
                ]),
              ]),
              e("div", e0, [
                e(
                  "h1",
                  null,
                  t(T.$t("c2cTip39")) + " (" + t(u.value.length) + "/3) ",
                  1
                ),
                h(
                  O,
                  {
                    modelValue: u.value,
                    "onUpdate:modelValue":
                      k[2] || (k[2] = (P) => (u.value = P)),
                    multiple: "",
                    "max-count": 3,
                    "max-size": 5e3 * 1024,
                    onOversize:
                      k[3] || (k[3] = () => a(Ot)(T.$t("C2Cuploadtip2"))),
                    accept: "image/*",
                    "after-read": d,
                    "before-delete": R,
                  },
                  {
                    default: te(() => [e("div", t0, t(T.$t("c2cTip40")), 1)]),
                    _: 1,
                  },
                  8,
                  ["modelValue"]
                ),
                e("div", a0, [
                  h(K, { name: "warning-o", size: "18" }),
                  V(t(T.$t("c2cTip41")), 1),
                ]),
              ]),
              e("div", n0, [
                e(
                  "h1",
                  null,
                  t(T.$t("c2cTip42")) + " (" + t(i.value.length) + "/1) ",
                  1
                ),
                b.value
                  ? w("v-if", !0)
                  : (n(),
                    Te(
                      O,
                      {
                        key: 0,
                        modelValue: i.value,
                        "onUpdate:modelValue":
                          k[4] || (k[4] = (P) => (i.value = P)),
                        "max-count": 1,
                        "max-size": 5e4 * 1024,
                        onOversize:
                          k[5] || (k[5] = () => a(Ot)(T.$t("c2cTip51"))),
                        accept: "video/*",
                        "after-read": C,
                      },
                      {
                        "preview-cover": te(({ file: P }) => [
                          _.value
                            ? (n(),
                              o("video", l0, [
                                e(
                                  "source",
                                  { src: _.value, type: "video/ogg" },
                                  null,
                                  8,
                                  o0
                                ),
                                e(
                                  "source",
                                  { src: _.value, type: "video/mp4" },
                                  null,
                                  8,
                                  i0
                                ),
                                e(
                                  "source",
                                  { src: _.value, type: "video/webm" },
                                  null,
                                  8,
                                  r0
                                ),
                              ]))
                            : w("v-if", !0),
                        ]),
                        default: te(() => [
                          e("div", s0, t(T.$t("c2cTip43")), 1),
                        ]),
                        _: 1,
                      },
                      8,
                      ["modelValue"]
                    )),
                b.value
                  ? (n(), o("div", c0, t(T.$t("c2cTip44")), 1))
                  : w("v-if", !0),
              ]),
              e(
                "div",
                { class: ee(["cmdBth", { active: m.value }]), onClick: A },
                t(T.$t("c2cState14")),
                3
              ),
            ]),
          ])
        );
      };
    },
  });
const u0 = ie(d0, [
    ["__scopeId", "data-v-5e595a70"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/wallet/Withdraw/c2cWrongAmount/index.vue",
    ],
  ]),
  hk = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: u0 },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  St = (y) => (Oe("data-v-9bca0648"), (y = y()), Le(), y),
  v0 = { class: "WHD__container" },
  p0 = ["src"],
  _0 = { class: "WHD__container-body" },
  h0 = { class: "container" },
  m0 = { class: "top ar-1px-b" },
  f0 = ["src"],
  w0 = St(() => e("span", null, "Bank Card 提现", -1)),
  y0 = Yt(
    '<div class="item" data-v-9bca0648><div data-v-9bca0648><span data-v-9bca0648>订单金额</span><span class="yellow" data-v-9bca0648>$8888.88</span></div><div data-v-9bca0648><span data-v-9bca0648>扣除金额</span><span class="black" data-v-9bca0648>$8888.88</span></div><div data-v-9bca0648><span data-v-9bca0648>到账金额</span><span class="black" data-v-9bca0648>$8888.88</span></div><div data-v-9bca0648><span data-v-9bca0648>订单时间</span><span data-v-9bca0648>2022-06-01</span></div></div>',
    1
  ),
  g0 = { class: "mImg" },
  $0 = ["src"],
  k0 = { class: "item" },
  b0 = St(() => e("span", null, "UTR", -1)),
  C0 = St(() => e("span", null, "202246892345", -1)),
  T0 = St(() => e("span", null, "订单号", -1)),
  I0 = St(() => e("span", null, "2022102518543345000113", -1)),
  S0 = St(() => e("span", null, "支付时间", -1)),
  N0 = St(() => e("span", null, "2022-06-20 15：15：16", -1)),
  R0 = Yt(
    '<div class="containerB" data-v-9bca0648><div class="top ar-1px-b" data-v-9bca0648><!-- &lt;img :src=&quot;getIcons(&#39;wallet/withdraw/withdrawHistory&#39;, &#39;bc&#39;)&quot; /&gt; --><span data-v-9bca0648>银行名称</span></div><div class="item" data-v-9bca0648><div data-v-9bca0648><span class="red" data-v-9bca0648>Account Name</span><span data-v-9bca0648>SAWARN TELECOM</span></div><div data-v-9bca0648><span class="red" data-v-9bca0648>Bank Number</span><span data-v-9bca0648>0005123100000315</span></div><div data-v-9bca0648><span class="red" data-v-9bca0648>Order Number</span><span data-v-9bca0648>2022102518543345000113</span></div></div></div>',
    1
  ),
  D0 = oe({
    __name: "index",
    setup(y) {
      const l = fe();
      function v() {
        l.back();
      }
      const c = history.state.paramValue || 0;
      return (u, i) => {
        const p = L("NavBar"),
          _ = L("svg-icon");
        return (
          n(),
          o("div", v0, [
            h(
              p,
              {
                title: "",
                "left-arrow": "",
                onClickLeft: v,
                classN: `bg${a(c)}`,
              },
              null,
              8,
              ["classN"]
            ),
            e(
              "div",
              { class: ee(["WHD__container-header", `bg${a(c)}`]) },
              [
                e("div", null, [
                  e("h1", null, t(u.$t(a(vt)(a(qe).WithdrawState, a(c)))), 1),
                  e(
                    "span",
                    null,
                    t(u.$t(a(vt)(a(qe).WStateCorrelationT, a(c)))),
                    1
                  ),
                ]),
                e(
                  "img",
                  {
                    src: a($e)(
                      "wallet/withdraw/withdrawHistory/state",
                      `${a(c)}`
                    ),
                  },
                  null,
                  8,
                  p0
                ),
              ],
              2
            ),
            e("div", _0, [
              e("div", h0, [
                e("div", m0, [
                  e(
                    "img",
                    { src: a($e)("wallet/withdraw/withdrawHistory", "bc") },
                    null,
                    8,
                    f0
                  ),
                  w0,
                ]),
                y0,
                e("div", g0, [
                  e(
                    "img",
                    {
                      src: a($e)("wallet/withdraw/withdrawHistory", "moonBar"),
                    },
                    null,
                    8,
                    $0
                  ),
                ]),
                e("div", k0, [
                  e("div", null, [
                    b0,
                    C0,
                    h(_, { onClick: i[0] || (i[0] = ($) => a(De)("1414")) }),
                  ]),
                  e("div", null, [
                    T0,
                    I0,
                    h(_, { onClick: i[1] || (i[1] = ($) => a(De)("1414")) }),
                  ]),
                  e("div", null, [
                    S0,
                    N0,
                    h(_, { onClick: i[2] || (i[2] = ($) => a(De)("1414")) }),
                  ]),
                ]),
              ]),
              R0,
            ]),
          ])
        );
      };
    },
  });
const A0 = ie(D0, [
    ["__scopeId", "data-v-9bca0648"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/wallet/WithdrawHistory/WithdrawHistoryDetail/index.vue",
    ],
  ]),
  mk = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: A0 },
      Symbol.toStringTag,
      { value: "Module" }
    )
  );
export {
  uk as A,
  vk as B,
  pk as C,
  _k as D,
  hk as E,
  mk as F,
  V0 as a,
  j0 as b,
  x0 as c,
  H0 as d,
  E0 as e,
  F0 as f,
  z0 as g,
  K0 as h,
  q0 as i,
  G0 as j,
  Q0 as k,
  Y0 as l,
  Z0 as m,
  X0 as n,
  J0 as o,
  ek as p,
  tk as q,
  ak as r,
  nk as s,
  sk as t,
  lk as u,
  ok as v,
  ik as w,
  rk as x,
  ck as y,
  dk as z,
};
//# sourceMappingURL=page-wallet-266fa014.js.map
