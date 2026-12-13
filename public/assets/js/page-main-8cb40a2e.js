import {
  R as q,
  N as le,
  M as be,
  T as B,
  ab as ve,
  m as i,
  X as a,
  ac as z,
  J as n,
  o,
  n as e,
  ah as Me,
  W as t,
  af as O,
  ak as Se,
  al as Ce,
  Y as Q,
  r as y,
  C as de,
  ap as oe,
  ae as X,
  aa as N,
  ar as ze,
  K as ge,
  aj as he,
  Q as Te,
  U as G,
  B as Pt,
  t as _e,
  V as W,
  ad as x,
  a6 as Rt,
  H as Ve,
  v as Ue,
  D as Ot,
  av as je,
  Z as _t,
  a0 as Fe,
  aS as Dt,
  ao as Mt,
  aT as Vt,
  an as jt,
  I as Ut,
} from "./common.modules-808d772c.js";
import {
  i as fe,
  _ as E,
  G as ke,
  a as vt,
  A as Y,
  bl as zt,
  bm as Gt,
  a6 as st,
  u as Le,
  D as Re,
  bd as ot,
  be as Ie,
  b6 as Et,
  bn as pt,
  b as qt,
  e as Ft,
  o as D,
  bo as Wt,
  bp as mt,
  bq as Be,
  K as at,
  br as Ht,
  bs as Xt,
  g as ne,
  a8 as Yt,
  bt as ft,
  V as gt,
  L as He,
  bu as Kt,
  bv as Ne,
  bw as me,
  bx as Qt,
  by as Jt,
  bz as Zt,
  S as Xe,
  r as en,
  bA as tn,
  T as ht,
  bB as qe,
  a9 as yt,
  bC as nn,
  a7 as it,
  bD as lt,
  bE as $t,
  bc as bt,
  bj as wt,
  bk as kt,
  bF as sn,
  bG as on,
  bH as an,
  bI as ln,
  bJ as rn,
  bK as rt,
  b3 as cn,
  bL as dn,
  U as un,
  bM as _n,
  bN as dt,
  bO as vn,
  bP as pn,
  bQ as St,
  bR as mn,
  bS as fn,
  bT as gn,
  bU as hn,
  j as yn,
  bV as $n,
  bW as Ct,
  bX as bn,
  bY as wn,
  bZ as kn,
  y as Sn,
  b_ as Cn,
  b$ as Tn,
  c0 as xn,
  c1 as An,
  c2 as Nn,
  c3 as Bn,
  c4 as In,
  c5 as Ln,
  c6 as Pn,
  c7 as Rn,
  c8 as On,
  c9 as Dn,
  ca as Mn,
  cb as Vn,
  W as tt,
  n as jn,
  cc as Un,
} from "./page-activity-13d9fcea.js";
import {
  P as Tt,
  V as We,
  L as zn,
  a as xt,
  E as Gn,
  b as En,
  c as nt,
} from "./page-login-71cae96e.js";
import {
  u as qn,
  K as Fn,
  F as Wn,
  w as Hn,
  N as ct,
  D as At,
  v as Oe,
  a as De,
} from "./page-home-0b189372.js";
window.getBuildInfo = function () {
  return {
    buildTime: "2/27/2025, 7:58:22 PM",
    branch: " commitId:833835e132241b764ac1a21b6d8d710c9861a259",
  };
};
const Nt = (w) => (Se("data-v-2c18a1cc"), (w = w()), Ce(), w),
  Xn = { class: "info-dialog" },
  Yn = { class: "info-dialog-header" },
  Kn = Nt(() => e("span", { class: "info-dialog-header-left" }, null, -1)),
  Qn = Nt(() => e("span", { class: "info-dialog-header-right" }, null, -1)),
  Jn = { class: "info-dialog-content" },
  Zn = { class: "info-dialog-footer" },
  es = q({
    __name: "DiaLogOther",
    props: {
      show: { type: Boolean, default: !1 },
      title: { type: String, default: "" },
      confirmText: { type: String, default: "" },
      showCancelBtn: { type: Boolean, default: !1 },
      cancelText: { type: String, default: "" },
    },
    emits: ["update:show", "confirm", "cancel", "beforeClose"],
    setup(w, { emit: s }) {
      const f = w,
        { t: m } = le(),
        h = be({
          get() {
            return f.show || !1;
          },
          set(c) {
            s("update:show", c);
          },
        });
      function l() {}
      return (c, r) => {
        const v = B("van-dialog"),
          b = ve("lazy");
        return (
          o(),
          i("div", Xn, [
            a(
              v,
              {
                show: h.value,
                "onUpdate:show": r[1] || (r[1] = (d) => (h.value = d)),
                onCancel:
                  r[2] ||
                  (r[2] = () => {
                    s("cancel");
                  }),
                onConfirm:
                  r[3] ||
                  (r[3] = () => {
                    s("confirm");
                  }),
                "cancel-button-text": w.cancelText || n(m)("cancel"),
                "confirm-button-text": w.confirmText || n(m)("confirm"),
                "show-cancel-button": w.showCancelBtn,
                "before-close": l,
              },
              {
                default: z(() => [
                  e("div", null, [
                    e("div", Yn, [
                      Kn,
                      Me(
                        c.$slots,
                        "header",
                        {},
                        () => [e("h5", null, t(w.title), 1)],
                        !0
                      ),
                      Qn,
                    ]),
                    e("div", Jn, [
                      Me(
                        c.$slots,
                        "content",
                        {},
                        () => [e("div", null, t(c.$t("contentsHere")), 1)],
                        !0
                      ),
                    ]),
                    e("div", Zn, [
                      Me(
                        c.$slots,
                        "footer",
                        {},
                        () => [
                          O(
                            e(
                              "img",
                              {
                                onClick:
                                  r[0] ||
                                  (r[0] = () => {
                                    s("update:show", !1);
                                  }),
                              },
                              null,
                              512
                            ),
                            [[b, n(fe)("main", "close")]]
                          ),
                        ],
                        !0
                      ),
                    ]),
                  ]),
                ]),
                _: 3,
              },
              8,
              [
                "show",
                "cancel-button-text",
                "confirm-button-text",
                "show-cancel-button",
              ]
            ),
          ])
        );
      };
    },
  });
const Bt = E(es, [
    ["__scopeId", "data-v-2c18a1cc"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/components/common/DiaLogOther.vue",
    ],
  ]),
  Ye = (w) => (Se("data-v-5bd44e74"), (w = w()), Ce(), w),
  ts = { class: "userInfo__container-content" },
  ns = { class: "userInfo__container-content-wrapper" },
  ss = ["src"],
  os = { class: "userInfo__container-content__name" },
  as = { class: "userInfo__container-content-nickname" },
  is = ["src"],
  ls = { class: "userInfo__container-content-uid" },
  rs = Ye(() => e("span", null, "UID", -1)),
  cs = Ye(() => e("span", null, "|", -1)),
  ds = { class: "userInfo__container-content-logintime" },
  us = { class: "userInfo__container-content-logintime" },
  _s = Ye(() => e("span", null, " ", -1)),
  vs = [_s],
  ps = { class: "userInfo__container-setting-center" },
  ms = { class: "userInfo__container-content__avatar" },
  fs = ["data-img"],
  gs = { class: "userInfo__container-setting-center-content" },
  hs = Ye(() => e("h5", null, "UID", -1)),
  ys = { class: "info-dialog-content-title" },
  $s = ["placeholder"],
  bs = q({
    __name: "index",
    props: { userInfo: { type: null, required: !0 } },
    setup(w) {
      const s = w,
        f = ke(),
        m = f.getUserInfo,
        { setLoading: h } = vt(),
        l = Q(),
        c = y(!1),
        r = y(!1);
      function v(T) {
        c.value = T;
      }
      function b(T) {
        l.push({ name: "Avatar" });
      }
      de(() => {
        l.currentRoute.value.name === "SettingCenter"
          ? (r.value = !0)
          : ((r.value = !1), g());
      });
      const d = y(!1),
        u = y();
      async function g() {
        h(!0);
        const T = await Y(zt());
        T && (u.value = T.data), h(!1);
      }
      async function _() {
        if (s.userInfo.nickName.trim() === "")
          return (d.value = !0), (c.value = !0), !1;
        if (s.userInfo.nickName.trim().length > 12)
          return (d.value = !0), (c.value = !0), !1;
        (d.value = !1),
          (c.value = !1),
          (await Y(Gt({ nikeName: s.userInfo.nickName }))) &&
            f.setUserInfo({ ...s.userInfo });
      }
      function p() {
        l.go(-1);
      }
      const k = (T, A) => {
          T = fe("images", "avatar1");
          let C = document.querySelector(`.${A}`);
          C.src = T;
        },
        S = y(fe("main/Avatar", s.userInfo.userPhoto));
      return (T, A) => {
        var J, j;
        const C = B("NavBar"),
          M = B("svg-icon"),
          I = B("van-icon"),
          R = ve("lazy");
        return (
          o(),
          i(
            "div",
            {
              class: X([
                "userInfo__container",
                { "setting-page-container": r.value },
              ]),
            },
            [
              O(
                a(
                  C,
                  {
                    title: T.$t("settingCenter"),
                    class: "main",
                    placeholder: !1,
                    "left-arrow": "",
                    onClickLeft: p,
                  },
                  null,
                  8,
                  ["title"]
                ),
                [[oe, r.value]]
              ),
              O(
                e(
                  "div",
                  ts,
                  [
                    e("div", ns, [
                      e(
                        "div",
                        {
                          class: "userInfo__container-content__avatar",
                          onClick: A[1] || (A[1] = (K) => b()),
                        },
                        [
                          e(
                            "img",
                            {
                              src: S.value,
                              class: "userAvatar",
                              onError:
                                A[0] ||
                                (A[0] = (K) => k(S.value, "userAvatar")),
                            },
                            null,
                            40,
                            ss
                          ),
                        ]
                      ),
                      e("div", os, [
                        e("div", as, [
                          e(
                            "h3",
                            null,
                            t(
                              (J = n(m).nickName) == null
                                ? void 0
                                : J.toUpperCase()
                            ),
                            1
                          ),
                          e(
                            "div",
                            {
                              class: X([
                                "n" +
                                  ((j = u.value) == null ? void 0 : j.vipLevel),
                              ]),
                            },
                            null,
                            2
                          ),
                          O(
                            e(
                              "img",
                              {
                                class: "editPencil",
                                onClick: A[2] || (A[2] = (K) => v(!0)),
                                src: n(fe)("main", "editPencil"),
                              },
                              null,
                              8,
                              is
                            ),
                            [[oe, r.value]]
                          ),
                        ]),
                        e("div", ls, [
                          rs,
                          cs,
                          e("span", null, t(n(m).userId), 1),
                          a(M, {
                            onClick:
                              A[3] ||
                              (A[3] = (K) => n(st)(n(m).userId.toString())),
                            name: "copy",
                          }),
                        ]),
                        O(
                          e(
                            "div",
                            ds,
                            [
                              e(
                                "span",
                                null,
                                t(T.$t("lastLoginTime")) + " ",
                                1
                              ),
                              O(e("span", null, t(n(m).userLoginDate), 513), [
                                [oe, n(m).userLoginDate],
                              ]),
                            ],
                            512
                          ),
                          [[oe, !r.value]]
                        ),
                        O(e("div", us, vs, 512), [[oe, r.value]]),
                      ]),
                    ]),
                    N(` <div v-show="!isSettingPage" class="userInfo__container-content-right">
				<img v-lazy="getIcons('main', 'myCoin')" alt="" />
				<span>我的金币</span>
			</div> `),
                    O(
                      e(
                        "div",
                        {
                          class: "userInfo__container-content-right",
                          onClick: A[4] || (A[4] = (K) => b()),
                        },
                        [e("h5", null, t(T.$t("changeAvatar")), 1)],
                        512
                      ),
                      [[oe, r.value]]
                    ),
                  ],
                  512
                ),
                [[oe, !r.value]]
              ),
              O(
                e(
                  "div",
                  ps,
                  [
                    e(
                      "div",
                      {
                        class: "userInfo__container-setting-center-header",
                        onClick: A[6] || (A[6] = (K) => b()),
                      },
                      [
                        e("div", ms, [
                          O(
                            e(
                              "img",
                              { "data-img": n(fe)("images", "avatar1") },
                              null,
                              8,
                              fs
                            ),
                            [[R, S.value]]
                          ),
                        ]),
                        e(
                          "div",
                          {
                            class:
                              "userInfo__container-setting-center-header-edit",
                            onClick: A[5] || (A[5] = (K) => b()),
                          },
                          [
                            e("span", null, t(T.$t("changeAvatar")), 1),
                            a(I, { name: "arrow", color: "#888" }),
                          ]
                        ),
                      ]
                    ),
                    e(
                      "div",
                      {
                        class:
                          "userInfo__container-setting-center-content ar-1px-b",
                        onClick: A[9] || (A[9] = (K) => v(!0)),
                      },
                      [
                        e("h5", null, t(T.$t("nickName")), 1),
                        e("div", { onClick: A[8] || (A[8] = (K) => v(!0)) }, [
                          e("span", null, t(n(m).nickName), 1),
                          a(I, {
                            name: "arrow",
                            color: "#888",
                            onClick: A[7] || (A[7] = (K) => v(!0)),
                          }),
                        ]),
                      ]
                    ),
                    e("div", gs, [
                      hs,
                      e("div", null, [
                        e("span", null, t(n(m).userId), 1),
                        a(M, {
                          name: "copy",
                          onClick:
                            A[10] ||
                            (A[10] = (K) => n(st)(n(m).userId.toString())),
                        }),
                      ]),
                    ]),
                  ],
                  512
                ),
                [[oe, r.value]]
              ),
              a(
                Bt,
                {
                  show: c.value,
                  "onUpdate:show": A[12] || (A[12] = (K) => (c.value = K)),
                  onConfirm: _,
                  title: T.$t("editNickname"),
                },
                {
                  content: z(() => [
                    e("div", ys, [
                      a(M, { name: "dialogNickname" }),
                      e("span", null, t(T.$t("nickName")), 1),
                    ]),
                    O(
                      e(
                        "input",
                        {
                          type: "text",
                          "auto-complete": "new-password",
                          autocomplete: "off",
                          name: "username",
                          "onUpdate:modelValue":
                            A[11] || (A[11] = (K) => (n(m).nickName = K)),
                          placeholder: T.$t("tipEnterNickname"),
                        },
                        null,
                        8,
                        $s
                      ),
                      [[ze, n(m).nickName]]
                    ),
                    O(
                      e(
                        "h4",
                        null,
                        t(T.$t("tipDoNotEnterUnvalideNickname")),
                        513
                      ),
                      [[oe, d.value]]
                    ),
                  ]),
                  _: 1,
                },
                8,
                ["show", "title"]
              ),
            ],
            2
          )
        );
      };
    },
  });
const It = E(bs, [
    ["__scopeId", "data-v-5bd44e74"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/components/Main/UserInformation/index.vue",
    ],
  ]),
  ws = { class: "footer" },
  ks = q({
    __name: "ActiveVerify",
    props: { isVisible: { type: Boolean, default: y(!1) } },
    emits: ["update:isVisible", "onConfirm", "onCancel"],
    setup(w, { emit: s }) {
      const f = w,
        { t: m } = le(),
        h = y(!0),
        l = y(!1),
        c = Le(),
        r = be({
          get() {
            return f.isVisible || !1;
          },
          set(p) {
            s("update:isVisible", p);
          },
        }),
        v = ge({
          PhoneNumber: "",
          numberType: localStorage.getItem("numberType"),
          smsCode: "",
        }),
        b = (p) => {
          v.numberType = p;
        },
        d = (p) => {
          v.PhoneNumber = p;
        },
        u = () => {
          const p = {
            phone: v.numberType + v.PhoneNumber,
            smsvCode: v.smsCode,
          };
          s("onConfirm", p), c.setCountDown(0);
        },
        g = () => {
          (v.PhoneNumber = ""),
            (v.smsCode = ""),
            c.setCountDown(0),
            s("onCancel");
        },
        _ = async () =>
          (await Y(
            ot({
              phone: v.numberType + v.PhoneNumber,
              codeType: Ie.bindEmailMmobile,
            })
          ))
            ? Te(m("sendSuccess"))
            : -1;
      return (
        de(() => {
          c.setCountDown(0);
        }),
        (p, k) => (
          o(),
          he(
            Re,
            {
              class: "newDialog",
              show: r.value,
              "onUpdate:show": k[2] || (k[2] = (S) => (r.value = S)),
              isShowHeader: !1,
              title: p.$t("bindPhone"),
              showCancelBtn: !0,
              "show-footer": !0,
            },
            {
              content: z(() => [
                a(
                  Tt,
                  {
                    "show-validate": l.value,
                    "onUpdate:showValidate":
                      k[0] || (k[0] = (S) => (l.value = S)),
                    typeP: "bindPhone",
                    number: v.PhoneNumber,
                    "number-type": v.numberType,
                    onChangeT: b,
                    onChangeN: d,
                  },
                  null,
                  8,
                  ["show-validate", "number", "number-type"]
                ),
                a(
                  We,
                  {
                    isTip: !1,
                    value: v.smsCode,
                    "onUpdate:value": k[1] || (k[1] = (S) => (v.smsCode = S)),
                    typeP: "bindPhone",
                    isShowVerifyT: h.value,
                    sendFunc: _,
                    number: v.PhoneNumber,
                    numberType: v.numberType,
                  },
                  null,
                  8,
                  ["value", "isShowVerifyT", "number", "numberType"]
                ),
              ]),
              footer: z(() => [
                e("div", ws, [
                  e(
                    "button",
                    { onClick: u, class: "sure" },
                    t(p.$t("confirm")),
                    1
                  ),
                  e(
                    "button",
                    { onClick: g, class: "cancel" },
                    t(p.$t("cancel")),
                    1
                  ),
                ]),
              ]),
              _: 1,
            },
            8,
            ["show", "title"]
          )
        )
      );
    },
  });
const Ss = E(ks, [
    ["__scopeId", "data-v-362d668a"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/components/common/ActiveVerify.vue",
    ],
  ]),
  Cs = (w) => (Se("data-v-7d799898"), (w = w()), Ce(), w),
  Ts = { class: "totalSavings__container" },
  xs = { class: "totalSavings__container-header" },
  As = { class: "totalSavings__container-header-box ar-1px-b" },
  Ns = { class: "totalSavings__container-header__title" },
  Bs = { class: "totalSavings__container-header__subtitle" },
  Is = { class: "totalSavings__container-content" },
  Ls = Cs(() => e("span", null, "VIP", -1)),
  Ps = q({
    __name: "index",
    props: { userInfo: { type: null, required: !0 } },
    setup(w) {
      const { downAppTip: s } = Et(),
        f = Q(),
        m = pt(),
        { t: h } = le(),
        l = y(!1),
        {
          goWallet: c,
          isArWalletActive: r,
          goActive: v,
          getInfo: b,
          activeBind: d,
        } = qt(),
        u = y(!1),
        g = async (A) => {
          A == "Recharge" || A == "Withdraw" ? await s(A) : f.push({ name: A });
        },
        _ = (A) => {
          d(A, "main"), (l.value = !1);
        },
        p = async () => {
          Pt({ message: h("loading") + "...", forbidClick: !0 });
          const A = {
              returnUrl: "https://" + window.location.host + "/#/main",
            },
            C = await Ft(A);
          if ((C == null ? void 0 : C.code) === 1) {
            if (
              ((C == null ? void 0 : C.msgCode) === 1010 && (l.value = !0),
              (C == null ? void 0 : C.msgCode) === 1011)
            )
              return _e(C == null ? void 0 : C.msg);
          } else if ((C == null ? void 0 : C.code) === 0) {
            const {
              walletActivationPageUrl: M,
              memberId: I,
              merchantCode: R,
              timestamp: J,
            } = (C == null ? void 0 : C.data) || {};
            window.location.href =
              M + "&memberId=" + I + "&merchantCode=" + R + "&timestamp=" + J;
          }
        },
        k = async () => {
          if (u.value) await b();
          else return;
          r.value ? c("main") : p();
        },
        S = be(() => m.getAmount);
      async function T() {
        m.resetData(!1, !0);
      }
      return (
        de(() => {
          u.value = sessionStorage.getItem("ar_pay") === "1";
        }),
        (A, C) => {
          const M = B("svg-icon"),
            I = ve("throttle-click");
          return (
            o(),
            i(
              G,
              null,
              [
                e("div", Ts, [
                  e("div", xs, [
                    e("div", As, [
                      e("div", Ns, [
                        e("span", null, t(n(h)("totalBalance")), 1),
                        N(
                          ` <img v-lazy="getIcons('main', 'balanceIcon')" alt="" /> `
                        ),
                      ]),
                      e("p", Bs, [
                        e("span", null, t(n(D)(S.value)), 1),
                        O(a(M, { name: "refreshBalance" }, null, 512), [
                          [I, { handler: T, wait: 500 }],
                        ]),
                      ]),
                    ]),
                  ]),
                  e("div", Is, [
                    u.value
                      ? (o(),
                        i(
                          "div",
                          {
                            key: 0,
                            onClick: k,
                            class: "totalSavings__container-content-item",
                          },
                          [
                            e("div", null, [
                              a(M, { name: "wallets" }),
                              e("span", null, "AR" + t(n(h)("wallet")), 1),
                            ]),
                          ]
                        ))
                      : (o(),
                        i(
                          "div",
                          {
                            key: 1,
                            onClick: C[0] || (C[0] = (R) => g("wallet")),
                            class: "totalSavings__container-content-item",
                          },
                          [
                            e("div", null, [
                              a(M, { name: "wallets" }),
                              e("span", null, t(n(h)("wallet")), 1),
                            ]),
                          ]
                        )),
                    e(
                      "div",
                      {
                        onClick: C[1] || (C[1] = (R) => g("Recharge")),
                        class: "totalSavings__container-content-item",
                      },
                      [
                        e("div", null, [
                          a(M, { name: "rechargeIcon" }),
                          e("span", null, t(n(h)("recharge")), 1),
                        ]),
                      ]
                    ),
                    e(
                      "div",
                      {
                        onClick: C[2] || (C[2] = (R) => g("Withdraw")),
                        class: "totalSavings__container-content-item",
                      },
                      [
                        e("div", null, [
                          a(M, { name: "widthdrawBlue" }),
                          e("span", null, t(n(h)("withdraw")), 1),
                        ]),
                      ]
                    ),
                    e(
                      "div",
                      {
                        onClick: C[3] || (C[3] = (R) => g("vip")),
                        class: "totalSavings__container-content-item",
                      },
                      [e("div", null, [a(M, { name: "VipIcon" }), Ls])]
                    ),
                  ]),
                ]),
                N("激活绑定验证"),
                a(
                  Ss,
                  {
                    isVisible: l.value,
                    onOnConfirm: _,
                    onOnCancel: C[4] || (C[4] = (R) => (l.value = !1)),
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
const Rs = E(Ps, [
    ["__scopeId", "data-v-7d799898"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/components/Main/TotalSavings/index.vue",
    ],
  ]),
  Os = { class: "financialServices__container" },
  Ds = { key: 0, class: "financialServices__container-footer" },
  Ms = { class: "financialServices__container-footer-des" },
  Vs = { class: "financialServices__container-footer-des" },
  js = { class: "financialServices__container-box" },
  Us = { class: "financialServices__container-box-para" },
  zs = { class: "financialServices__container-box-para" },
  Gs = { class: "financialServices__container-box-para" },
  Es = { class: "financialServices__container-box-para" },
  qs = q({
    __name: "index",
    props: { userInfo: { type: null, required: !0 } },
    setup(w) {
      const s = mt(),
        m = ke().getUserInfo,
        h = Q(),
        l = y(0),
        c = y(0),
        r = y(0),
        v = y("0"),
        b = y(!1),
        d = (g) => {
          g === "RechargeHistory" && s.emit("changeKeepAliveKey"),
            h.push({ name: g });
        };
      return (
        (() => {
          Wt().then((g) => {
            (v.value = g.state),
              (l.value = g.dayShareRate),
              (c.value = g.shareTime),
              (r.value = g.safeAmount),
              (b.value = g.isOpenNewSetting === "1");
          });
        })(),
        (g, _) => {
          const p = B("svg-icon"),
            k = B("van-icon");
          return (
            o(),
            i("div", Os, [
              v.value == "1" || n(m).isOpenPointMall == 1
                ? (o(),
                  i("div", Ds, [
                    N(" 保险箱 "),
                    v.value == "1"
                      ? (o(),
                        i(
                          "div",
                          {
                            key: 0,
                            onClick: _[0] || (_[0] = (S) => d("StrongBox")),
                          },
                          [
                            a(p, { name: "vault" }),
                            e("div", null, [
                              e("div", null, [
                                e("span", null, t(g.$t("vault")), 1),
                                e("div", Ms, [
                                  a(p, { name: "vaultSmallIcon" }),
                                  e("h4", null, t(n(D)(r.value)), 1),
                                  a(k, {
                                    name: "arrow",
                                    color: "var(--text_color_L2)",
                                  }),
                                ]),
                              ]),
                              N(
                                " <span>{{ $t('dailyRate') + dayShareRate }}%，{{ shareTime + $t('minCalculateIncome') }}</span> "
                              ),
                              e(
                                "span",
                                null,
                                t(
                                  b.value
                                    ? g.$t("dailyRateReturn2", [
                                        n(Be)(l.value / 48, 3, 1),
                                        c.value,
                                      ])
                                    : g.$t("dailyRateReturn", [
                                        l.value,
                                        c.value,
                                      ])
                                ),
                                1
                              ),
                            ]),
                          ]
                        ))
                      : N("v-if", !0),
                    N(" 积分商城 "),
                    n(m).isOpenPointMall == 1
                      ? (o(),
                        i(
                          "div",
                          {
                            key: 1,
                            onClick: _[1] || (_[1] = (S) => d("PointMall")),
                          },
                          [
                            a(p, { name: "points" }),
                            e("div", null, [
                              e("div", null, [
                                e("span", null, t(g.$t("points")), 1),
                                e("div", Vs, [
                                  a(p, { name: "pointsSmallIncon" }),
                                  e("h4", null, t(n(D)(n(m).integral, " ")), 1),
                                  a(k, {
                                    name: "arrow",
                                    color: "var(--text_color_L2)",
                                  }),
                                ]),
                              ]),
                              e("span", null, t(g.$t("vaultdesc2")), 1),
                            ]),
                          ]
                        ))
                      : N("v-if", !0),
                  ]))
                : N("v-if", !0),
              N(" 下注-交易-充值-提现 "),
              e("div", js, [
                e("div", { onClick: _[2] || (_[2] = (S) => d("BetRecords")) }, [
                  a(p, { name: "betHistory" }),
                  e("div", Us, [
                    e("h3", null, t(g.$t("bet")), 1),
                    e("span", null, t(g.$t("mybetRecords")), 1),
                  ]),
                ]),
                e(
                  "div",
                  { onClick: _[3] || (_[3] = (S) => d("TransAction")) },
                  [
                    a(p, { name: "tradeHistory" }),
                    e("div", zs, [
                      e("h3", null, t(g.$t("trade")), 1),
                      e("span", null, t(g.$t("tradeRecords")), 1),
                    ]),
                  ]
                ),
                e(
                  "div",
                  { onClick: _[4] || (_[4] = (S) => d("RechargeHistory")) },
                  [
                    a(p, { name: "rechargeHistory" }),
                    e("div", Gs, [
                      e("h3", null, t(g.$t("recharge")), 1),
                      e("span", null, t(g.$t("myRchargeHistory")), 1),
                    ]),
                  ]
                ),
                e(
                  "div",
                  { onClick: _[5] || (_[5] = (S) => d("WithdrawHistory")) },
                  [
                    a(p, { name: "myWithdrawHistory" }),
                    e("div", Es, [
                      e("h3", null, t(g.$t("withdraw")), 1),
                      e("span", null, t(g.$t("myWithdrawHistory")), 1),
                    ]),
                  ]
                ),
              ]),
            ])
          );
        }
      );
    },
  });
const Fs = E(qs, [
    ["__scopeId", "data-v-acd6d46f"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/components/Main/FinancialServices/index.vue",
    ],
  ]),
  Ws = { class: "serviceCenter-wrap" },
  Hs = { class: "serviceCenter__container" },
  Xs = { class: "serviceCenter__container-items" },
  Ys = ["onClick"],
  Ks = { class: "serviceCenter-wrap-header" },
  Qs = q({
    __name: "index",
    setup(w) {
      const { t: s } = le(),
        { getSelfCustomerServiceLink: f, isCenterServer: m } = at({
          ServerType: 2,
        }),
        h = Q(),
        l = ke(),
        c = pt(),
        r = Le(),
        v = [
          { name: "settingCenter", title: s("setting"), link: "SettingCenter" },
          { name: "feedback", title: s("feedback"), link: "Feedback" },
          {
            name: "notificationCenter",
            title: s("noti"),
            link: "Notification",
          },
          {
            name: m.value ? "serverTicket" : "server",
            title: m.value ? s("serverTicket") : s("wholeTimeService"),
            link: "CustomerService",
          },
          { name: "guide", title: s("guide"), link: "Guide" },
          { name: "about", title: s("about"), link: "About" },
        ],
        b = y(!1);
      function d(_) {
        if (_ == "CustomerService") return f();
        h.push({ name: _ });
      }
      function u() {
        b.value = !0;
      }
      function g() {
        Ht({})
          .then(async (_) => {
            (l.token = ""),
              (b.value = !1),
              c.setTimestampLast(0),
              (r.userForm.vCode = ""),
              r.loginout();
          })
          .catch((_) => {
            _e({ message: _.msg, wordBreak: "break-word" });
          })
          .finally(() => {
            localStorage.setItem("isToLogin", "1"),
              ke().setToken(""),
              h.push({ name: "login" });
          });
      }
      return (_, p) => {
        const k = B("svg-icon");
        return (
          o(),
          i("div", Ws, [
            e("div", Hs, [
              e("h1", null, t(_.$t("serviceCenter")), 1),
              e("div", Xs, [
                (o(),
                i(
                  G,
                  null,
                  W(v, (S) =>
                    e(
                      "div",
                      {
                        key: S.title,
                        onClick: (T) => d(S.link),
                        class: "serviceCenter__container-items__item",
                      },
                      [
                        a(k, { name: `${S.name}` }, null, 8, ["name"]),
                        N(
                          " <img v-lazy=\"getIcons('main', `${item.icon}`)\" /> "
                        ),
                        e("span", null, t(S.title), 1),
                      ],
                      8,
                      Ys
                    )
                  ),
                  64
                )),
              ]),
            ]),
            e("div", Ks, [
              e("button", { onClick: u }, [
                a(k, { name: "logout" }),
                N(` <img v-lazy="getIcons('home', 'logout')" /> `),
                x(" " + t(_.$t("logout")), 1),
              ]),
            ]),
            N("退出登录弹窗"),
            a(
              Re,
              {
                show: b.value,
                "onUpdate:show": p[0] || (p[0] = (S) => (b.value = S)),
                onConfirm: g,
                confirmText: n(s)("confirm"),
                cancelText: n(s)("cancel"),
                "show-cancel-btn": !0,
                title: _.$t("tipLogout1"),
              },
              null,
              8,
              ["show", "confirmText", "cancelText", "title"]
            ),
          ])
        );
      };
    },
  });
const Js = E(Qs, [
    ["__scopeId", "data-v-159bf81f"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/components/Main/ServiceCenter/index.vue",
    ],
  ]),
  Zs = { class: "settingPanel__container" },
  eo = { class: "settingPanel__container-items" },
  to = ["onClick"],
  no = { class: "settingPanel__container-items__title" },
  so = { class: "settingPanel__container-items-right" },
  oo = q({
    __name: "index",
    setup(w) {
      const { t: s } = le(),
        f = Q(),
        m = ke(),
        h = be(() => m.userInfo);
      let l = Rt("permission", null);
      l && (l = JSON.parse(l.value));
      const c = be(() => h.value.isOpenChampion),
        r = y([
          {
            name: "notification",
            title: s("notifications"),
            link: "Messages",
            isopen: "1",
          },
          {
            name: "gifts",
            title: s("giftExchange"),
            link: "RedeemGift",
            isopen: "1",
          },
          { name: "tournament", title: s("cpsTip6"), link: "MyCps", isopen: c },
          {
            name: "productCode",
            title: s("productOrder"),
            link: "PointMall-MyOrders",
            isopen: h.value.isOpenPointMall,
          },
          {
            name: "myDraw",
            title: s("MyLottery"),
            link: "PointMall-MyLottery",
            isopen: h.value.isOpenPointMall,
          },
          {
            name: "statsIcon",
            title: s("gameStatistics"),
            link: "GameStats",
            isopen: "1",
            haspermission: 17,
          },
          {
            name: "language",
            title: s("switchLanguages"),
            link: "Language",
            isopen: "1",
          },
        ]);
      function v(b) {
        f.push({ name: b.link });
      }
      return (b, d) => {
        const u = B("svg-icon"),
          g = B("van-icon"),
          _ = ve("haspermission");
        return (
          o(),
          i("div", Zs, [
            e("div", eo, [
              (o(!0),
              i(
                G,
                null,
                W(r.value, (p) => {
                  var k, S;
                  return O(
                    (o(),
                    i(
                      "div",
                      {
                        key: p.title,
                        onClick: (T) => v(p),
                        class: "settingPanel__container-items__item ar-1px-b",
                      },
                      [
                        e("div", no, [
                          a(u, { name: `${p.name}` }, null, 8, ["name"]),
                          N(
                            " <img :src=\"getIcons('main', `${item.icon}`)\" /> "
                          ),
                          e("span", null, t(p.title), 1),
                        ]),
                        e("div", so, [
                          O(
                            e(
                              "h5",
                              null,
                              t((k = h.value) == null ? void 0 : k.unRead),
                              513
                            ),
                            [
                              [
                                oe,
                                p.name === "notification" &&
                                  ((S = h.value) == null ? void 0 : S.unRead) >
                                    0,
                              ],
                            ]
                          ),
                          O(e("span", null, t(n(m).getLanguageName), 513), [
                            [oe, p.name === "language"],
                          ]),
                          a(g, { name: "arrow", color: "#666" }),
                        ]),
                      ],
                      8,
                      to
                    )),
                    [
                      [oe, p.isopen == "1"],
                      [_, p.haspermission],
                    ]
                  );
                }),
                128
              )),
            ]),
          ])
        );
      };
    },
  });
const ao = E(oo, [
    ["__scopeId", "data-v-a30d19b1"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/components/Main/SettingPanel/index.vue",
    ],
  ]),
  io = { class: "userinfo-content" },
  lo = q({
    __name: "index",
    setup(w) {
      const s = mt(),
        f = ke();
      Le().getUserInfo({ signature: f.token });
      const h = f.getUserInfo;
      return (
        localStorage.getItem("needUpd") === "1" &&
          (localStorage.setItem("isReload", "1"),
          localStorage.setItem("needUpd", "2"),
          s.emit("keyChange")),
        (c, r) => (
          o(),
          i(
            G,
            null,
            [
              N(" 头部 "),
              a(It, { userInfo: n(h) }, null, 8, ["userInfo"]),
              e("div", io, [
                N(" 总余额及钱包 "),
                a(Rs, { userInfo: n(h) }, null, 8, ["userInfo"]),
                N(" 保险箱 积分商城 下注-交易-充值-提现 "),
                a(Fs, { userInfo: n(h) }, null, 8, ["userInfo"]),
                N(" 通知 邀请奖励 礼物兑换 商品订单 游戏统计 语言变更 "),
                a(ao),
                N(" 服务中心 "),
                a(Js),
              ]),
            ],
            64
          )
        )
      );
    },
  });
const ro = E(lo, [
    ["__scopeId", "data-v-a78765c7"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/main/index.vue",
    ],
  ]),
  d1 = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: ro },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  co = { class: "about-container" },
  uo = { class: "about-container-header" },
  _o = { class: "about-container-header-belly" },
  vo = { alt: "" },
  po = { class: "about-container-content" },
  mo = { class: "about-container-content-item-title" },
  fo = { class: "about-container-content-item-title" },
  go = q({
    __name: "index",
    setup(w) {
      const s = Q();
      function f(m) {
        s.push({ name: "About-AboutDetail", state: { paramValue: m } });
      }
      return (m, h) => {
        const l = B("NavBar"),
          c = B("svg-icon"),
          r = B("van-icon"),
          v = ve("lazy");
        return (
          o(),
          i("div", co, [
            e("div", uo, [
              a(
                l,
                {
                  title: `${m.$t("aboutTitle")}`,
                  class: "main",
                  "left-arrow": "",
                  onClickLeft: h[0] || (h[0] = (b) => n(s).go(-1)),
                },
                null,
                8,
                ["title"]
              ),
              e("div", _o, [
                O(e("img", vo, null, 512), [[v, n(fe)("main", "aboutBg")]]),
              ]),
            ]),
            e("div", po, [
              e(
                "div",
                {
                  class: "about-container-content-item ar-1px-b",
                  onClick: h[1] || (h[1] = (b) => f("Protocols")),
                },
                [
                  e("div", mo, [
                    a(c, { name: "privacyIcon" }),
                    N(
                      ` <img v-lazy="getIcons('main', 'privacyIcon')" alt="" /> `
                    ),
                    e("span", null, t(m.$t("pravicyProtocal")), 1),
                  ]),
                  a(r, {
                    name: "arrow",
                    size: "18px",
                    color: "var(--text_color_L2)",
                  }),
                ]
              ),
              e(
                "div",
                {
                  class: "about-container-content-item ar-1px-b",
                  onClick: h[2] || (h[2] = (b) => f("Agreement")),
                },
                [
                  e("div", fo, [
                    a(c, { name: "riskProtocal" }),
                    N(
                      ` <img v-lazy="getIcons('main', 'riskProtocal')" alt="" /> `
                    ),
                    e("span", null, t(m.$t("riskProtocal")), 1),
                  ]),
                  a(r, {
                    name: "arrow",
                    size: "18px",
                    color: "var(--text_color_L2)",
                  }),
                ]
              ),
            ]),
          ])
        );
      };
    },
  });
const ho = E(go, [
    ["__scopeId", "data-v-6616fdfe"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/main/About/index.vue",
    ],
  ]),
  u1 = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: ho },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  yo = { class: "avatar-container" },
  $o = { class: "avatar-container-content" },
  bo = ["src"],
  ut = !0,
  wo = q({
    __name: "index",
    setup(w) {
      const { t: s } = le(),
        f = ke(),
        m = f.getUserInfo,
        h = Q(),
        l = y(m.userPhoto);
      async function c(r) {
        if (((l.value = (r + 1).toString()), r < 0))
          return _e({ message: s("tipSelectPls") }), !1;
        (await Y(Xt({ userPhoto: (r + 1).toString() }))) &&
          ((m.userPhoto = (r + 1).toString()),
          f.setUserInfo({ ...m }),
          h.go(-1));
      }
      return (r, v) => {
        const b = B("NavBar"),
          d = B("van-checkbox"),
          u = B("van-grid-item"),
          g = B("van-grid");
        return (
          o(),
          i("div", yo, [
            a(
              b,
              {
                title: r.$t("changeAvatar"),
                "left-arrow": "",
                onClickLeft: v[0] || (v[0] = (_) => n(h).go(-1)),
              },
              null,
              8,
              ["title"]
            ),
            e("div", $o, [
              a(
                g,
                { border: !1, "column-num": 3, gutter: 10 },
                {
                  default: z(() => [
                    (o(),
                    i(
                      G,
                      null,
                      W(20, (_, p) =>
                        a(
                          u,
                          { onClick: (k) => c(p) },
                          {
                            default: z(() => [
                              e(
                                "img",
                                {
                                  class: X(
                                    l.value === (p + 1).toString()
                                      ? "active"
                                      : ""
                                  ),
                                  src: n(fe)("main/Avatar", `${p + 1}`),
                                },
                                null,
                                10,
                                bo
                              ),
                              O(
                                e(
                                  "div",
                                  null,
                                  [
                                    a(d, {
                                      modelValue: ut,
                                      "onUpdate:modelValue":
                                        v[1] || (v[1] = (k) => (ut = k)),
                                      "icon-size": "20px",
                                    }),
                                  ],
                                  512
                                ),
                                [[oe, l.value === (p + 1).toString()]]
                              ),
                            ]),
                            _: 2,
                          },
                          1032,
                          ["onClick"]
                        )
                      ),
                      64
                    )),
                  ]),
                  _: 1,
                }
              ),
            ]),
          ])
        );
      };
    },
  });
const ko = E(wo, [
    ["__scopeId", "data-v-0cd6dac4"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/main/Avatar/index.vue",
    ],
  ]),
  _1 = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: ko },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  So = { class: "list" },
  Co = ["onClick"],
  To = { key: 0 },
  xo = { class: "img" },
  Ao = { key: 1 },
  No = { class: "img" },
  Bo = q({
    __name: "SelectList",
    props: {
      showPopup: { type: Boolean, default: y(!1) },
      list: { type: Array, default: () => [] },
      tabId: { type: Number, default: 0 },
      selectId: { type: Number, default: 0 },
    },
    emits: ["update:showPopup", "onClick", "onBack"],
    setup(w, { emit: s }) {
      const f = w,
        m = be({
          get() {
            return f.showPopup || !1;
          },
          set(c) {
            s("update:showPopup", c);
          },
        }),
        h = (c, r) => {
          s("onClick", c, r);
        },
        l = () => {
          s("onBack");
        };
      return (c, r) => {
        const v = B("van-popup"),
          b = ve("lazy");
        return (
          o(),
          he(
            v,
            {
              show: m.value,
              "onUpdate:show": r[0] || (r[0] = (d) => (m.value = d)),
              round: "",
              position: "bottom",
              onClickOverlay: l,
            },
            {
              default: z(() => [
                e("div", So, [
                  (o(!0),
                  i(
                    G,
                    null,
                    W(
                      w.list,
                      (d, u) => (
                        o(),
                        i(
                          "div",
                          {
                            class: X(u == w.selectId ? "item active" : "item"),
                            key: u,
                            onClick: (g) => h(d, u),
                          },
                          [
                            w.tabId === 0
                              ? (o(),
                                i("div", To, [
                                  O(e("img", xo, null, 512), [[b, d.img]]),
                                  x(t(d.key.replace("G9", "9G")), 1),
                                ]))
                              : (o(),
                                i("div", Ao, [
                                  O(e("img", No, null, 512), [
                                    [
                                      b,
                                      n(fe)(
                                        u == w.selectId
                                          ? "main/BetRecord/acitve"
                                          : "main/BetRecord",
                                        d.value
                                      ),
                                    ],
                                  ]),
                                  x(" " + t(d.key.replace("G9", "9G")), 1),
                                ])),
                          ],
                          10,
                          Co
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
            ["show"]
          )
        );
      };
    },
  });
const Io = E(Bo, [
    ["__scopeId", "data-v-0a298b45"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/components/Main/BetRecords/SelectList.vue",
    ],
  ]),
  Lo = { class: "bet-container-lottery-card" },
  Po = { class: "bet-container-lottery-card-header ar-1px-b" },
  Ro = { key: 0 },
  Oo = { key: 1 },
  Do = { key: 0 },
  Mo = ["src"],
  Vo = { class: "bet" },
  jo = { class: "li betNum" },
  Uo = { class: "lab" },
  zo = { key: 0, class: "txt" },
  Go = { key: 1, class: "txt" },
  Eo = { key: 2, class: "txt" },
  qo = { key: 3, class: "betList select" },
  Fo = { key: 4, class: "betList select" },
  Wo = { class: "bet-container-lottery-note-box" },
  Ho = { class: "bet-container-lottery-note-box-para" },
  Xo = { class: "bet-container-lottery-note-box-para" },
  Yo = { class: "last" },
  Ko = { class: "bet-container-lottery-note-box-para" },
  Qo = q({
    __name: "XoSoRecord",
    props: {
      listData: {
        type: null,
        required: !0,
        default: { type: Array, default: () => [] },
      },
      typeValue: {
        type: null,
        required: !0,
        default: { type: Number, default: 0 },
      },
    },
    setup(w) {
      const { t: s } = le(),
        f = y({
          1: s("bettingResultState1"),
          2: s("bettingResultState3"),
          3: s("hasWon"),
          4: s("xosoTxt74"),
          5: s("xosoTxt75"),
          6: s("xosoTxt76"),
        }),
        m = (d) => {
          let u = "";
          switch (d) {
            case 1:
              u = "WIN GO";
              break;
            case 13:
              u = "TRX Hash";
              break;
            case 5:
              u = "5D Lotre";
              break;
            case 9:
              u = "K3 Lotre";
              break;
            default:
              u = d.toString();
          }
          return u;
        },
        h = (d) => {
          if (d == "3") return "color40C592";
        };
      JSON.parse(localStorage.getItem("gameCategoryList"));
      const l = (d) => {
          const u = c(d);
          return r(u);
        },
        c = (d) => {
          let u = [];
          if (d.includes(",")) {
            let g = d.split(","),
              _ = {};
            for (let p = 0; g.length > p; p++) (_ = g[p].split("|")), u.push(_);
            return u;
          }
          return d;
        },
        r = (d) => {
          let u = d[0],
            g = d[1],
            _ = [];
          for (let k = 0; u.length > k; k++)
            for (let S = 0; g.length > S; S++) _.push(u[k] + g[S]);
          let p = d.slice(2);
          return p.length > 0 ? r([_, ...p]) : _;
        },
        v = (d) => {
          if (d != null) {
            let u = d.split(",");
            if (u.length > 0) return u;
          }
          return [];
        },
        b = (d) => d.replace(/\|/g, ",");
      return (d, u) => {
        const g = B("svg-icon");
        return (
          o(!0),
          i(
            G,
            null,
            W(
              d.listData,
              (_) => (
                o(),
                i(
                  "div",
                  { class: "bet-container-lottery-items", key: _.orderNumber },
                  [
                    e("div", Lo, [
                      e("div", Po, [
                        e("h1", null, [
                          e("h2", null, t(m(d.typeValue)), 1),
                          e(
                            "span",
                            { class: X(h(_.status)) },
                            t(f.value[_.status]),
                            3
                          ),
                        ]),
                        e("p", null, t(_.createTime), 1),
                      ]),
                      e(
                        "div",
                        {
                          class: X([
                            "bet-container-lottery-card-info",
                            `type${d.typeValue}`,
                          ]),
                        },
                        [
                          e("ul", null, [
                            e("li", null, [
                              e("h2", null, [
                                a(g, { name: "round" }),
                                x(t(n(s)("type")), 1),
                              ]),
                              e(
                                "span",
                                null,
                                t(n(s)("code" + _.bettingTypeNameCode)),
                                1
                              ),
                            ]),
                            e("li", null, [
                              e("h2", null, [
                                a(g, { name: "round" }),
                                x(t(n(s)("betNumber")), 1),
                              ]),
                              e("span", null, t(_.issueNo), 1),
                            ]),
                            e("li", null, [
                              e("h2", null, [
                                a(g, { name: "round" }),
                                x(t(n(s)("area")), 1),
                              ]),
                              d.typeValue == "XOSO"
                                ? (o(),
                                  i(
                                    "span",
                                    Ro,
                                    t(n(s)("code" + _.areNameCode)),
                                    1
                                  ))
                                : d.typeValue == "FXOSO"
                                ? (o(),
                                  i(
                                    "span",
                                    Oo,
                                    t(n(s)("code" + _.typeCode)),
                                    1
                                  ))
                                : N("v-if", !0),
                            ]),
                            d.typeValue == "XOSO"
                              ? (o(),
                                i("li", Do, [
                                  e("h2", null, [
                                    a(g, { name: "round" }),
                                    x(t(n(s)("city")), 1),
                                  ]),
                                  e(
                                    "span",
                                    null,
                                    t(n(s)("code" + _.nameCode)),
                                    1
                                  ),
                                ]))
                              : N("v-if", !0),
                            e("li", null, [
                              e("h2", null, [
                                a(g, { name: "round" }),
                                x(t(n(s)("orderNo")), 1),
                              ]),
                              e("span", null, t(_.orderNo), 1),
                            ]),
                            e("li", null, [
                              e("h2", null, [
                                a(g, { name: "round" }),
                                x(t(n(s)("betAmount")), 1),
                              ]),
                              e("span", null, t(n(D)(_.amount)), 1),
                            ]),
                          ]),
                        ],
                        2
                      ),
                    ]),
                    e("img", { src: n(ne)("main", "moonBar") }, null, 8, Mo),
                    e("div", Vo, [
                      e("div", jo, [
                        e("div", Uo, [
                          x(t(n(s)("bettingnumber")), 1),
                          _.bettingFormat === 1
                            ? (o(),
                              i("span", zo, "(" + t(n(s)("selectNo")) + ")", 1))
                            : N("v-if", !0),
                          _.bettingFormat === 2
                            ? (o(),
                              i(
                                "span",
                                Go,
                                "(" + t(n(s)("xosoTxt80")) + ")",
                                1
                              ))
                            : N("v-if", !0),
                          _.bettingFormat === 3
                            ? (o(),
                              i(
                                "span",
                                Eo,
                                "(" + t(n(s)("xosoTxt81")) + ")",
                                1
                              ))
                            : N("v-if", !0),
                          N(" 选择号码 "),
                          _.bettingFormat == 1
                            ? (o(),
                              i("div", qo, [
                                (o(!0),
                                i(
                                  G,
                                  null,
                                  W(
                                    l(_.bettingContent),
                                    (p, k) => (
                                      o(),
                                      i(
                                        "span",
                                        {
                                          class: X({
                                            active: v(_.winningNum).includes(p),
                                          }),
                                          key: k,
                                        },
                                        t(p),
                                        3
                                      )
                                    )
                                  ),
                                  128
                                )),
                              ]))
                            : (o(),
                              i("div", Fo, [
                                (o(!0),
                                i(
                                  G,
                                  null,
                                  W(
                                    _.bettingContent.split(","),
                                    (p, k) => (
                                      o(),
                                      i(
                                        "span",
                                        {
                                          class: X({
                                            active: v(_.winningNum).includes(p),
                                          }),
                                          key: k,
                                        },
                                        t(b(p)),
                                        3
                                      )
                                    )
                                  ),
                                  128
                                )),
                              ])),
                        ]),
                      ]),
                    ]),
                    e("div", Wo, [
                      e("div", null, [
                        e("div", Ho, [
                          e("h3", null, t(n(D)(_.realBettingAmount)), 1),
                          e("span", null, t(n(s)("actualAmount")), 1),
                        ]),
                      ]),
                      e("div", null, [
                        e("div", Xo, [
                          e("h3", null, t(n(D)(_.winningAmount)), 1),
                          e("span", null, t(n(s)("lotteryAmount")), 1),
                        ]),
                      ]),
                      N(` <div>
				<div class="bet-container-lottery-note-box-para">
					<h3>{{ currency(item.serviceCharge) }}</h3>
					<span>{{ $t('serviceCharge') }}</span>
				</div>
			</div> `),
                      e("div", Yo, [
                        e("div", Ko, [
                          e(
                            "h4",
                            {
                              class: X(
                                _.winningAmount - _.amount > 0 && _.status !== 2
                                  ? "h4_green"
                                  : "h4_red"
                              ),
                            },
                            t(
                              _.status === 3 || _.status === 2
                                ? n(D)(_.winningAmount - _.amount)
                                : "-"
                            ),
                            3
                          ),
                          e("span", null, t(n(s)("profitNloss")), 1),
                        ]),
                      ]),
                    ]),
                  ]
                )
              )
            ),
            128
          )
        );
      };
    },
  });
const Jo = E(Qo, [
    ["__scopeId", "data-v-811ff882"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/components/Main/BetRecords/XoSoRecord.vue",
    ],
  ]),
  Zo = { class: "bet-container-lottery-card" },
  ea = { class: "bet-container-lottery-card-header ar-1px-b" },
  ta = ["src"],
  na = { class: "type" },
  sa = ["src"],
  oa = { class: "bet" },
  aa = { class: "li betNum" },
  ia = { class: "lab" },
  la = { key: 0, class: "txt" },
  ra = { key: 1, class: "txt" },
  ca = { key: 2, class: "betList select" },
  da = { key: 3, class: "betList select" },
  ua = { class: "num" },
  _a = { class: "n" },
  va = { class: "bet-container-lottery-note-box" },
  pa = { class: "bet-container-lottery-note-box-para" },
  ma = { class: "bet-container-lottery-note-box-para" },
  fa = { class: "last" },
  ga = { class: "bet-container-lottery-note-box-para" },
  ha = q({
    __name: "D4Record",
    props: {
      listData: {
        type: null,
        required: !0,
        default: { type: Array, default: () => [] },
      },
      typeValue: {
        type: null,
        required: !0,
        default: { type: Number, default: 0 },
      },
    },
    setup(w) {
      const { t: s } = le(),
        f = {
          1: s("bettingResultState1"),
          2: s("bettingResultState3"),
          3: s("hasWon"),
          4: s("xosoTxt74"),
          5: s("xosoTxt75"),
          6: s("xosoTxt76"),
        },
        m = {
          0: s("xosoTxt90"),
          1: s("xosoTxt89"),
          2: s("xosoTxt88"),
          3: s("xosoTxt87"),
        },
        h = (l) => {
          if (l == "3") return "color40C592";
        };
      return (l, c) => (
        o(!0),
        i(
          G,
          null,
          W(
            l.listData,
            (r) => (
              o(),
              i(
                "div",
                { class: "bet-container-lottery-items", key: r.orderNumber },
                [
                  e("div", Zo, [
                    e("div", ea, [
                      e("h1", null, [
                        e("h2", null, t(l.typeValue), 1),
                        e("span", { class: X(h(r.state)) }, t(f[r.state]), 3),
                      ]),
                      e("p", null, t(r.createTime), 1),
                    ]),
                    e(
                      "div",
                      {
                        class: X([
                          "bet-container-lottery-card-info",
                          `type${l.typeValue}`,
                        ]),
                      },
                      [
                        e(
                          "img",
                          {
                            src: n(ne)("main", "betInfoStep"),
                            class: X(`type${l.typeValue}`),
                          },
                          null,
                          10,
                          ta
                        ),
                        e("ul", null, [
                          e("li", null, [
                            e("h2", null, t(n(s)("betNumber")), 1),
                            e("span", null, t(r.issueNumber), 1),
                          ]),
                          e("li", null, [
                            e("h2", null, t(n(s)("orderNo")), 1),
                            e("span", null, t(r.orderNumber), 1),
                          ]),
                          e("li", null, [
                            e("h2", null, t(n(s)("ColorSpecies")), 1),
                            e("span", null, t(n(s)(`d4LType${r.type}`)), 1),
                          ]),
                          e("li", null, [
                            e("h2", null, t(n(s)("gamePlay")), 1),
                            e(
                              "span",
                              null,
                              t(n(s)("d4gamePay" + r.gameType)),
                              1
                            ),
                          ]),
                          e("li", null, [
                            e("h2", null, t(n(s)("xosoTxt78")), 1),
                          ]),
                          e("div", na, [
                            (o(!0),
                            i(
                              G,
                              null,
                              W(
                                r.betType.split(","),
                                (v, b) => (
                                  o(),
                                  i(
                                    "span",
                                    { key: b },
                                    t(n(s)("d4gameType" + v)),
                                    1
                                  )
                                )
                              ),
                              128
                            )),
                          ]),
                        ]),
                      ],
                      2
                    ),
                  ]),
                  e("img", { src: n(ne)("main", "moonBar") }, null, 8, sa),
                  e("div", oa, [
                    e("div", aa, [
                      e("div", ia, [
                        x(t(n(s)("bettingnumber")), 1),
                        r.betMethod === 1
                          ? (o(),
                            i("span", la, "(" + t(n(s)("EnterBet")) + ")", 1))
                          : N("v-if", !0),
                        r.betMethod === 2
                          ? (o(),
                            i("span", ra, "(" + t(n(s)("SelectBet")) + ")", 1))
                          : N("v-if", !0),
                        N(" 选择号码 "),
                        r.betMethod == 1
                          ? (o(),
                            i("div", ca, [e("span", null, t(r.betContent), 1)]))
                          : (o(),
                            i("div", da, [
                              e("div", ua, [
                                (o(!0),
                                i(
                                  G,
                                  null,
                                  W(
                                    r.betContent.split("|"),
                                    (v, b) => (
                                      o(),
                                      i("div", { key: b }, [
                                        e("h6", null, t(m[b]), 1),
                                        e("div", _a, [
                                          (o(!0),
                                          i(
                                            G,
                                            null,
                                            W(
                                              v.split(","),
                                              (d, u) => (
                                                o(),
                                                i("span", { key: u }, t(d), 1)
                                              )
                                            ),
                                            128
                                          )),
                                        ]),
                                      ])
                                    )
                                  ),
                                  128
                                )),
                              ]),
                            ])),
                      ]),
                    ]),
                  ]),
                  e("div", va, [
                    e("div", null, [
                      e("div", pa, [
                        e("h3", null, t(n(D)(r.amount)), 1),
                        e("span", null, t(n(s)("actualAmount")), 1),
                      ]),
                    ]),
                    e("div", null, [
                      e("div", ma, [
                        e("h3", null, t(n(D)(r.winAmount)), 1),
                        e("span", null, t(n(s)("lotteryAmount")), 1),
                      ]),
                    ]),
                    e("div", fa, [
                      e("div", ga, [
                        e(
                          "h4",
                          {
                            class: X(
                              r.profitAmount > 0 ? "h4_green" : "h4_red"
                            ),
                          },
                          t(r.profitAmount ? n(D)(r.profitAmount) : "-"),
                          3
                        ),
                        e("span", null, t(n(s)("profitNloss")), 1),
                      ]),
                    ]),
                  ]),
                ]
              )
            )
          ),
          128
        )
      );
    },
  });
const ya = E(ha, [
    ["__scopeId", "data-v-893cf551"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/components/Main/BetRecords/D4Record.vue",
    ],
  ]),
  $a = { style: { background: "var(--bg_color_L1)" } },
  ba = { class: "bet-container-searchBar" },
  wa = { class: "ar-searchbar" },
  ka = { class: "bet-content__box" },
  Sa = { key: 0, class: "bet-container-items" },
  Ca = { class: "bet-container-lottery" },
  Ta = { class: "bet-container-lottery-card" },
  xa = { class: "bet-container-lottery-card-header ar-1px-b" },
  Aa = { class: "bet-container-lottery-card-info" },
  Na = { key: 0 },
  Ba = { key: 1 },
  Ia = { key: 2 },
  La = { key: 3 },
  Pa = { key: 1, style: { overflow: "inherit" } },
  Ra = { class: "binguo_select" },
  Oa = { key: 4 },
  Da = ["src"],
  Ma = { class: "bet-container-lottery-note" },
  Va = { class: "bet-container-lottery-note-result" },
  ja = { key: 0 },
  Ua = { key: 0 },
  za = { key: 1 },
  Ga = { key: 1 },
  Ea = { class: "binguo_result" },
  qa = { class: "result_item" },
  Fa = { class: "binguo_sum" },
  Wa = { key: 2 },
  Ha = { key: 0 },
  Xa = { key: 1 },
  Ya = { key: 2 },
  Ka = { class: "bet-container-lottery-note-box" },
  Qa = { class: "bet-container-lottery-note-box-para" },
  Ja = { class: "bet-container-lottery-note-box-para" },
  Za = { key: 0 },
  ei = { key: 1 },
  ti = { class: "bet-container-lottery-note-box-para" },
  ni = { key: 0, class: "bet-container-lottery-note-box-para" },
  si = { key: 1, class: "bet-container-lottery-note-box-para" },
  oi = { key: 1, class: "bet-container-items" },
  ai = { class: "bet-container-lottery" },
  ii = { class: "bet-container-lottery-card electric-card" },
  li = { class: "bet-container-lottery-card-header ar-1px-b" },
  ri = { class: "bet-container-lottery-card-info" },
  ci = { key: 0, class: "color2AAB79" },
  di = { key: 2, class: "bet-container-items" },
  ui = { class: "bet-container-lottery" },
  _i = { class: "bet-container-lottery-card electric-card" },
  vi = { class: "bet-container-lottery-card-header ar-1px-b" },
  pi = { class: "bet-container-lottery-card-info" },
  mi = { key: 0, class: "color2AAB79" },
  fi = { key: 3, class: "bet-container-items" },
  gi = { class: "bet-container-lottery" },
  hi = { class: "bet-container-lottery-card electric-card" },
  yi = { class: "bet-container-lottery-card-header ar-1px-b" },
  $i = { class: "bet-container-lottery-card-info" },
  bi = { key: 0, class: "color2AAB79" },
  wi = { key: 4, class: "bet-container-items" },
  ki = { class: "bet-container-lottery" },
  Si = { class: "bet-container-lottery-card electric-card" },
  Ci = { class: "bet-container-lottery-card-header ar-1px-b" },
  Ti = { class: "bet-container-lottery-card-info" },
  xi = { key: 0, class: "color2AAB79" },
  Ai = { key: 5, class: "bet-container-items" },
  Ni = { class: "bet-container-lottery" },
  Bi = { class: "bet-container-lottery-card electric-card" },
  Ii = { class: "bet-container-lottery-card-header ar-1px-b" },
  Li = { class: "bet-container-lottery-card-info" },
  Pi = { key: 0, class: "color2AAB79" },
  Ri = q({
    __name: "index",
    setup(w) {
      const { setLoading: s } = vt(),
        { t: f } = le(),
        m = Q(),
        h = Yt();
      h.getWinGoData();
      const l = h.getWingo,
        { filterGameType: c } = qn();
      let r = ge([]);
      const v = ge([
          { key: "Win Go", value: 1, img: "" },
          { key: "Trx Win Go", value: 13, img: "" },
          { key: "5D", value: 5, img: "" },
          { key: "K3", value: 9, img: "" },
          { key: "XOSO", value: "XOSO", img: "" },
          { key: "Bingo18", value: "BINGO", img: "" },
          { key: "FXOSO", value: "FXOSO", img: "" },
          { key: "4D", value: "4D", img: "" },
        ]),
        b = y([]),
        d = y(0),
        u = ge([
          { name: f("lottery"), img: "lottery", type: 0, reqType: 0 },
          { name: f("live"), img: "video", type: 1, reqType: 1 },
          { name: f("fishing"), img: "fish", type: 3, reqType: 3 },
          { name: f("chess"), img: "chess", type: 5, reqType: 4 },
          { name: f("miniGame"), img: "flash", type: 6, reqType: 6 },
          { name: f("electric"), img: "slot", type: 2, reqType: 0 },
        ]),
        g = y(null),
        _ = y(),
        p = y({ startDate: "", endDate: "", type: 0, gameType: "1" });
      let k = y([]);
      const S = y(!0),
        T = y([]),
        A = y({
          red: f("redColor"),
          green: f("green"),
          "red,violet": f("winColor3"),
          "green,violet": f("winColor4"),
          violet: f("purpleColor"),
        });
      function C() {
        m ? m.go(-1) : history.go(-1);
      }
      const M = (L) => {
          switch (L) {
            case "Big":
              return f("big");
            case "Drawn":
              return f("binguoHe");
            case "Small":
              return f("small");
            default:
              return L;
          }
        },
        I = y(0),
        R = () => {
          (K.value = !1), (I.value = 0);
        },
        J = async () => {
          I.value = 0;
          let L = u[d.value].type;
          if (L === p.value.type) return !1;
          if (((p.value.type = L), s(!0), L !== 0)) {
            if ((await pe(u[d.value].reqType), b.value.length < 1)) {
              (k.value = []), s(!1);
              return;
            }
            b.value.unshift({ key: f("all"), value: -1 }),
              (r = b.value),
              (j.value = b.value[0]),
              (p.value.gameType = b.value[0].key),
              p.value.gameType == f("all") && (p.value.gameType = "-1");
          } else (r = v), ye(), (j.value = v[0]);
          await _.value.resetRefresh(), s(!1);
        },
        j = y(v[0]),
        K = y(!1),
        F = (L, te) => {
          switch (
            ((I.value = te), (K.value = !1), (j.value = L), j.value.value)
          ) {
            case 1:
              T.value = l;
              break;
            case 13:
              T.value = Hn;
              break;
            case 5:
              T.value = Wn;
              break;
            case 9:
              T.value = Fn;
              break;
          }
          d.value == 0 || te == 0
            ? (p.value.gameType = j.value.value.toString())
            : (p.value.gameType = j.value.key),
            _.value.resetRefresh();
        },
        { value: H } = ft(),
        V = y(""),
        ue = y(H),
        { minDate: ce, maxDate: re } = gt(0),
        se = y(!1),
        ae = () => {
          se.value = !1;
        },
        Z = ({ selectedOptions: L }) => {
          se.value = !1;
          const [{ value: te }, { value: U }, { value: P }] = L;
          let xe = te + "-" + U + "-" + P;
          (p.value.startDate = Ue(xe)
            .startOf("day")
            .format("YYYY-MM-DD HH:mm:ss")),
            (p.value.endDate = Ue(xe)
              .endOf("day")
              .format("YYYY-MM-DD HH:mm:ss")),
            (V.value = Jt(te, U, P)),
            _.value.resetRefresh();
        },
        ie = () => {},
        pe = async (L) => {
          const te = await Y(Zt({ categoryType: L }));
          te &&
            Ot(() => {
              b.value = te.data.map((U) => ({
                key: U.slotsName,
                value: U.slotsTypeID,
              }));
            });
        },
        ye = async () => {
          const L = await Y(Kt());
          if (L) {
            const te = L.data;
            Qe(te);
          }
        };
      ye();
      const Qe = (L) => {
          r = v
            .map((U) => {
              const P = L.find((xe) => xe.categoryCode === U.key);
              return P
                ? { value: U.value, key: P.categoryCode, img: P.categoryImg }
                : null;
            })
            .filter((U) => U !== null);
        },
        Je = (L) => {
          var te;
          return T.value.length === 0
            ? ""
            : (te = T.value.find((U) => U.typeID === L)) == null
            ? void 0
            : te.typeName.replace("<br />", " ");
        },
        Ge = (L) => L.match(/[0-9]+|[A-Za-z]+/g);
      return (
        (T.value = l),
        (L, te) => {
          const U = B("NavBar"),
            P = B("svg-icon"),
            xe = B("ArSelect"),
            Ze = B("van-date-picker"),
            Ee = B("van-popup"),
            et = B("van-sticky");
          return (
            o(),
            i(
              "div",
              { class: "bet-container", ref_key: "containerRef", ref: g },
              [
                a(
                  U,
                  {
                    title: L.$t("betrecords"),
                    "left-arrow": "",
                    onClickLeft: C,
                  },
                  null,
                  8,
                  ["title"]
                ),
                a(
                  et,
                  {
                    "offset-top": 46,
                    container: g.value,
                    class: "bet-container-sticky",
                  },
                  {
                    default: z(() => [
                      e("div", $a, [
                        a(
                          ct,
                          {
                            list: u,
                            active: d.value,
                            "onUpdate:active":
                              te[0] || (te[0] = ($) => (d.value = $)),
                            "is-auto-load": !0,
                            tabClassName: "tabs",
                            onOnClickTab: J,
                            activeClassName: "tab_active",
                            ref: "tabRefs",
                            tabItemClassName: "funtab_item",
                          },
                          {
                            default: z(({ item: $, index: Pe }) => [
                              e(
                                "div",
                                {
                                  class: X([
                                    "tab_item",
                                    { tab_active: Pe === d.value },
                                  ]),
                                },
                                [
                                  a(P, { name: $.img }, null, 8, ["name"]),
                                  e("span", null, t($.name), 1),
                                ],
                                2
                              ),
                            ]),
                            _: 1,
                          },
                          8,
                          ["list", "active"]
                        ),
                        e("div", ba, [
                          e("div", wa, [
                            a(
                              xe,
                              {
                                onClickSelect:
                                  te[1] || (te[1] = ($) => (K.value = !0)),
                                selectName: j.value.key,
                              },
                              null,
                              8,
                              ["selectName"]
                            ),
                            a(
                              xe,
                              {
                                onClickSelect:
                                  te[2] || (te[2] = ($) => (se.value = !0)),
                                selectName: V.value || L.$t("datePick"),
                              },
                              null,
                              8,
                              ["selectName"]
                            ),
                          ]),
                        ]),
                        e("div", null, [
                          N(" 日期选择 "),
                          a(
                            Ee,
                            {
                              show: se.value,
                              "onUpdate:show":
                                te[4] || (te[4] = ($) => (se.value = $)),
                              round: "",
                              position: "bottom",
                            },
                            {
                              default: z(() => [
                                a(
                                  Ze,
                                  {
                                    modelValue: ue.value,
                                    "onUpdate:modelValue":
                                      te[3] || (te[3] = ($) => (ue.value = $)),
                                    title: L.$t("pickDate"),
                                    onCancel: ae,
                                    onConfirm: Z,
                                    onChange: ie,
                                    "min-date": n(ce),
                                    "max-date": n(re),
                                  },
                                  null,
                                  8,
                                  [
                                    "modelValue",
                                    "title",
                                    "min-date",
                                    "max-date",
                                  ]
                                ),
                              ]),
                              _: 1,
                            },
                            8,
                            ["show"]
                          ),
                        ]),
                      ]),
                    ]),
                    _: 1,
                  },
                  8,
                  ["container"]
                ),
                e("div", ka, [
                  a(
                    He,
                    {
                      list: n(k),
                      "onUpdate:list":
                        te[5] ||
                        (te[5] = ($) => (Ve(k) ? (k.value = $) : (k = $))),
                      distance: 1e3,
                      "page-query": p.value,
                      "onUpdate:pageQuery":
                        te[6] || (te[6] = ($) => (p.value = $)),
                      api: n(Qt),
                      ref_key: "listRef",
                      ref: _,
                      "is-auto-load": S.value,
                    },
                    {
                      content: z(() => [
                        N(" 彩票 "),
                        u[d.value].type === 0
                          ? (o(),
                            i("div", Sa, [
                              e("div", Ca, [
                                ["XOSO", "FXOSO"].includes(
                                  j.value.value.toString()
                                )
                                  ? (o(),
                                    he(
                                      Jo,
                                      {
                                        key: 0,
                                        listData: n(k),
                                        typeValue: j.value.value,
                                      },
                                      null,
                                      8,
                                      ["listData", "typeValue"]
                                    ))
                                  : ["4D"].includes(j.value.value.toString())
                                  ? (o(),
                                    he(
                                      ya,
                                      {
                                        key: 1,
                                        listData: n(k),
                                        typeValue: j.value.value,
                                      },
                                      null,
                                      8,
                                      ["listData", "typeValue"]
                                    ))
                                  : (o(!0),
                                    i(
                                      G,
                                      { key: 2 },
                                      W(n(k), ($) => {
                                        var Pe;
                                        return (
                                          o(),
                                          i(
                                            "div",
                                            {
                                              class:
                                                "bet-container-lottery-items",
                                              key: $.orderNumber,
                                            },
                                            [
                                              e("div", Ta, [
                                                e("div", xa, [
                                                  e("h1", null, [
                                                    e(
                                                      "h2",
                                                      null,
                                                      t(
                                                        n(Ne)(v, j.value.value)
                                                      ),
                                                      1
                                                    ),
                                                    e(
                                                      "span",
                                                      {
                                                        class: X([
                                                          $.state == 1
                                                            ? "color40C592"
                                                            : "colorE98613",
                                                        ]),
                                                      },
                                                      t(
                                                        n(Ne)(
                                                          n(me).bettingResult,
                                                          $.state
                                                        )
                                                      ),
                                                      3
                                                    ),
                                                  ]),
                                                  e("p", null, t($.addTime), 1),
                                                ]),
                                                e("div", Aa, [
                                                  e("ul", null, [
                                                    p.value.gameType === "BINGO"
                                                      ? (o(),
                                                        i("li", Na, [
                                                          e("span", null, [
                                                            a(P, {
                                                              name: "round",
                                                            }),
                                                            e(
                                                              "h2",
                                                              null,
                                                              t(
                                                                L.$t("gamePlay")
                                                              ),
                                                              1
                                                            ),
                                                          ]),
                                                          e(
                                                            "span",
                                                            null,
                                                            t(
                                                              n(c)(
                                                                Number(
                                                                  $.gameType
                                                                ),
                                                                $.selectType
                                                              ).playerName
                                                            ),
                                                            1
                                                          ),
                                                        ]))
                                                      : (o(),
                                                        i("li", Ba, [
                                                          e("span", null, [
                                                            a(P, {
                                                              name: "round",
                                                            }),
                                                            e(
                                                              "h2",
                                                              null,
                                                              t(L.$t("type")),
                                                              1
                                                            ),
                                                          ]),
                                                          e(
                                                            "span",
                                                            null,
                                                            t(
                                                              Je($.typeID) || ""
                                                            ),
                                                            1
                                                          ),
                                                        ])),
                                                    e("li", null, [
                                                      e("span", null, [
                                                        a(P, { name: "round" }),
                                                        e(
                                                          "h2",
                                                          null,
                                                          t(L.$t("betNumber")),
                                                          1
                                                        ),
                                                      ]),
                                                      e(
                                                        "span",
                                                        null,
                                                        t($.issueNumber),
                                                        1
                                                      ),
                                                    ]),
                                                    e("li", null, [
                                                      e("span", null, [
                                                        a(P, { name: "round" }),
                                                        e(
                                                          "h2",
                                                          null,
                                                          t(L.$t("orderNo")),
                                                          1
                                                        ),
                                                      ]),
                                                      e(
                                                        "span",
                                                        null,
                                                        t($.orderNumber),
                                                        1
                                                      ),
                                                    ]),
                                                    j.value.value == 1 ||
                                                    j.value.value == 13 ||
                                                    j.value.value == "XOSO"
                                                      ? (o(),
                                                        i("li", Ia, [
                                                          e("span", null, [
                                                            a(P, {
                                                              name: "round",
                                                            }),
                                                            e(
                                                              "h2",
                                                              null,
                                                              t(
                                                                L.$t("betPick")
                                                              ),
                                                              1
                                                            ),
                                                          ]),
                                                          e(
                                                            "p",
                                                            null,
                                                            t(
                                                              n(Ne)(
                                                                n(me)
                                                                  .gameSelectType,
                                                                $.selectType
                                                              )
                                                            ),
                                                            1
                                                          ),
                                                        ]))
                                                      : p.value.gameType ===
                                                        "BINGO"
                                                      ? (o(),
                                                        i("li", La, [
                                                          e("span", null, [
                                                            a(P, {
                                                              name: "round",
                                                            }),
                                                            e(
                                                              "h2",
                                                              null,
                                                              t(
                                                                L.$t("betPick")
                                                              ),
                                                              1
                                                            ),
                                                          ]),
                                                          $.gameType === "1"
                                                            ? (o(),
                                                              i(
                                                                "div",
                                                                {
                                                                  key: 0,
                                                                  class: X(
                                                                    n(c)(
                                                                      Number(
                                                                        $.gameType
                                                                      ),
                                                                      $.selectType
                                                                    )
                                                                      .className +
                                                                      "_binguo"
                                                                  ),
                                                                },
                                                                t(
                                                                  M(
                                                                    $.selectType
                                                                  )
                                                                ),
                                                                3
                                                              ))
                                                            : (o(),
                                                              i("div", Pa, [
                                                                (o(!0),
                                                                i(
                                                                  G,
                                                                  null,
                                                                  W(
                                                                    $.gameType ===
                                                                      "3"
                                                                      ? 2
                                                                      : $.selectType.split(
                                                                          ""
                                                                        ),
                                                                    (ee) => (
                                                                      o(),
                                                                      i(
                                                                        "div",
                                                                        Ra,
                                                                        t(
                                                                          $.gameType ===
                                                                            "3"
                                                                            ? $.selectType
                                                                            : ee
                                                                        ),
                                                                        1
                                                                      )
                                                                    )
                                                                  ),
                                                                  256
                                                                )),
                                                              ])),
                                                        ]))
                                                      : (o(),
                                                        i("li", Oa, [
                                                          e("span", null, [
                                                            a(P, {
                                                              name: "round",
                                                            }),
                                                            e(
                                                              "h2",
                                                              null,
                                                              t(
                                                                L.$t("betPick")
                                                              ),
                                                              1
                                                            ),
                                                          ]),
                                                          e("div", null, [
                                                            (o(!0),
                                                            i(
                                                              G,
                                                              null,
                                                              W(
                                                                Ge(
                                                                  $.selectType
                                                                ),
                                                                (ee, Ae) => (
                                                                  o(),
                                                                  i(
                                                                    "div",
                                                                    { key: Ae },
                                                                    t(
                                                                      n(Ne)(
                                                                        n(me)
                                                                          .gameSelectType,
                                                                        ee
                                                                      )
                                                                    ),
                                                                    1
                                                                  )
                                                                )
                                                              ),
                                                              128
                                                            )),
                                                          ]),
                                                        ])),
                                                    e("li", null, [
                                                      e("span", null, [
                                                        a(P, { name: "round" }),
                                                        e(
                                                          "h2",
                                                          null,
                                                          t(L.$t("betAmount")),
                                                          1
                                                        ),
                                                      ]),
                                                      e(
                                                        "span",
                                                        null,
                                                        t(n(D)($.amount)),
                                                        1
                                                      ),
                                                    ]),
                                                  ]),
                                                ]),
                                              ]),
                                              e(
                                                "img",
                                                {
                                                  src: n(ne)("main", "moonBar"),
                                                },
                                                null,
                                                8,
                                                Da
                                              ),
                                              e("div", Ma, [
                                                e("div", Va, [
                                                  j.value.value === 1 ||
                                                  j.value.value == 13
                                                    ? (o(),
                                                      i("div", ja, [
                                                        e("h1", null, [
                                                          a(P, {
                                                            name: "round",
                                                          }),
                                                          x(
                                                            t(
                                                              L.$t("betResult")
                                                            ),
                                                            1
                                                          ),
                                                        ]),
                                                        $.state !== 2
                                                          ? (o(),
                                                            i("h2", Ua, [
                                                              a(P, {
                                                                name: "round",
                                                              }),
                                                              e(
                                                                "p",
                                                                null,
                                                                t($.number),
                                                                1
                                                              ),
                                                              e(
                                                                "span",
                                                                {
                                                                  class: X(
                                                                    Number(
                                                                      $.number
                                                                    ) > 4
                                                                      ? "bigClass"
                                                                      : "small"
                                                                  ),
                                                                },
                                                                t(
                                                                  Number(
                                                                    $.number
                                                                  ) > 4
                                                                    ? L.$t(
                                                                        "big"
                                                                      )
                                                                    : L.$t(
                                                                        "small"
                                                                      )
                                                                ),
                                                                3
                                                              ),
                                                              e(
                                                                "span",
                                                                {
                                                                  class: X(
                                                                    (Pe =
                                                                      $.colour) ==
                                                                      null
                                                                      ? void 0
                                                                      : Pe.split(
                                                                          ","
                                                                        ).join(
                                                                          "_"
                                                                        )
                                                                  ),
                                                                },
                                                                t(
                                                                  A.value[
                                                                    $.colour
                                                                  ]
                                                                ),
                                                                3
                                                              ),
                                                            ]))
                                                          : (o(),
                                                            i("h2", za, [
                                                              a(P, {
                                                                name: "round",
                                                              }),
                                                              x("- -"),
                                                            ])),
                                                      ]))
                                                    : j.value.value === "BINGO"
                                                    ? (o(),
                                                      i("div", Ga, [
                                                        e("h1", null, [
                                                          a(P, {
                                                            name: "round",
                                                          }),
                                                          x(
                                                            t(
                                                              L.$t("betResult")
                                                            ),
                                                            1
                                                          ),
                                                        ]),
                                                        e("div", Ea, [
                                                          a(P, {
                                                            name: "round",
                                                          }),
                                                          (o(!0),
                                                          i(
                                                            G,
                                                            null,
                                                            W(
                                                              $.premium
                                                                ? $.premium.split(
                                                                    ""
                                                                  )
                                                                : [],
                                                              (ee) => (
                                                                o(),
                                                                i(
                                                                  "div",
                                                                  qa,
                                                                  t(ee),
                                                                  1
                                                                )
                                                              )
                                                            ),
                                                            256
                                                          )),
                                                          e(
                                                            "div",
                                                            Fa,
                                                            t($.sumCount),
                                                            1
                                                          ),
                                                        ]),
                                                      ]))
                                                    : (o(),
                                                      i("div", Wa, [
                                                        e("h1", null, [
                                                          a(P, {
                                                            name: "round",
                                                          }),
                                                          x(
                                                            t(
                                                              L.$t("betResult")
                                                            ),
                                                            1
                                                          ),
                                                        ]),
                                                        $.state !== 2 &&
                                                        j.value.value == 5
                                                          ? (o(),
                                                            i("h2", Ha, [
                                                              a(P, {
                                                                name: "round",
                                                              }),
                                                              (o(!0),
                                                              i(
                                                                G,
                                                                null,
                                                                W(
                                                                  $.premium,
                                                                  (ee, Ae) => (
                                                                    o(),
                                                                    i(
                                                                      "p",
                                                                      {
                                                                        key: Ae,
                                                                      },
                                                                      t(ee),
                                                                      1
                                                                    )
                                                                  )
                                                                ),
                                                                128
                                                              )),
                                                            ]))
                                                          : $.state !== 2 &&
                                                            j.value.value == 9
                                                          ? (o(),
                                                            i("h2", Xa, [
                                                              a(P, {
                                                                name: "round",
                                                              }),
                                                              (o(!0),
                                                              i(
                                                                G,
                                                                null,
                                                                W(
                                                                  $.premium,
                                                                  (ee, Ae) => (
                                                                    o(),
                                                                    i(
                                                                      "p",
                                                                      {
                                                                        key: Ae,
                                                                        class:
                                                                          X(
                                                                            "n" +
                                                                              ee
                                                                          ),
                                                                      },
                                                                      null,
                                                                      2
                                                                    )
                                                                  )
                                                                ),
                                                                128
                                                              )),
                                                            ]))
                                                          : (o(),
                                                            i("h2", Ya, [
                                                              a(P, {
                                                                name: "round",
                                                              }),
                                                              x("- -"),
                                                            ])),
                                                      ])),
                                                ]),
                                                e("div", Ka, [
                                                  e("div", null, [
                                                    e("div", Qa, [
                                                      e(
                                                        "h3",
                                                        null,
                                                        t(n(D)($.realAmount)),
                                                        1
                                                      ),
                                                      e(
                                                        "span",
                                                        null,
                                                        t(L.$t("actualAmount")),
                                                        1
                                                      ),
                                                    ]),
                                                  ]),
                                                  e("div", null, [
                                                    e("div", Ja, [
                                                      j.value.value === "BINGO"
                                                        ? (o(),
                                                          i(
                                                            "h3",
                                                            Za,
                                                            t(
                                                              n(D)(
                                                                $.profitAmount <=
                                                                  0
                                                                  ? 0
                                                                  : $.profitAmount
                                                              )
                                                            ),
                                                            1
                                                          ))
                                                        : (o(),
                                                          i(
                                                            "h3",
                                                            ei,
                                                            t(
                                                              n(D)($.winAmount)
                                                            ),
                                                            1
                                                          )),
                                                      e(
                                                        "span",
                                                        null,
                                                        t(
                                                          L.$t("lotteryAmount")
                                                        ),
                                                        1
                                                      ),
                                                    ]),
                                                  ]),
                                                  e("div", null, [
                                                    e("div", ti, [
                                                      e(
                                                        "h3",
                                                        null,
                                                        t(
                                                          n(D)($.serviceCharge)
                                                        ),
                                                        1
                                                      ),
                                                      e(
                                                        "span",
                                                        null,
                                                        t(
                                                          L.$t("serviceCharge")
                                                        ),
                                                        1
                                                      ),
                                                    ]),
                                                  ]),
                                                  e("div", null, [
                                                    j.value.value === "BINGO"
                                                      ? (o(),
                                                        i("div", ni, [
                                                          e(
                                                            "h4",
                                                            {
                                                              class: X(
                                                                $.profitAmount >
                                                                  0 &&
                                                                  $.state !== 2
                                                                  ? "h4_green"
                                                                  : "h4_red"
                                                              ),
                                                            },
                                                            t(
                                                              $.state !== 2
                                                                ? n(D)(
                                                                    $.profitAmount
                                                                  )
                                                                : "-"
                                                            ),
                                                            3
                                                          ),
                                                          e(
                                                            "span",
                                                            null,
                                                            t(
                                                              L.$t(
                                                                "profitNloss"
                                                              )
                                                            ),
                                                            1
                                                          ),
                                                        ]))
                                                      : (o(),
                                                        i("div", si, [
                                                          e(
                                                            "h4",
                                                            {
                                                              class: X(
                                                                $.winAmount -
                                                                  $.amount >
                                                                  0 &&
                                                                  $.state !== 2
                                                                  ? "h4_green"
                                                                  : "h4_red"
                                                              ),
                                                            },
                                                            t(
                                                              $.state !== 2
                                                                ? n(D)(
                                                                    $.winAmount -
                                                                      $.amount
                                                                  )
                                                                : "-"
                                                            ),
                                                            3
                                                          ),
                                                          e(
                                                            "span",
                                                            null,
                                                            t(
                                                              L.$t(
                                                                "profitNloss"
                                                              )
                                                            ),
                                                            1
                                                          ),
                                                        ])),
                                                  ]),
                                                ]),
                                              ]),
                                            ]
                                          )
                                        );
                                      }),
                                      128
                                    )),
                              ]),
                            ]))
                          : N("v-if", !0),
                        N(" 捕鱼 "),
                        u[d.value].type === 3
                          ? (o(),
                            i("div", oi, [
                              e("div", ai, [
                                (o(!0),
                                i(
                                  G,
                                  null,
                                  W(
                                    n(k),
                                    ($) => (
                                      o(),
                                      i(
                                        "div",
                                        {
                                          class: "bet-container-lottery-items",
                                          key: $.orderNo,
                                        },
                                        [
                                          e("div", ii, [
                                            e("div", li, [
                                              e("h1", null, [
                                                e(
                                                  "h2",
                                                  null,
                                                  t($.venderCode),
                                                  1
                                                ),
                                                e(
                                                  "span",
                                                  null,
                                                  t(
                                                    L.$t(
                                                      n(Ne)(
                                                        n(me)
                                                          .bettingOrderStatus,
                                                        $.orderStatus
                                                      ) || ""
                                                    )
                                                  ),
                                                  1
                                                ),
                                              ]),
                                              e("p", null, t($.betTime), 1),
                                            ]),
                                            e("div", ri, [
                                              e("ul", null, [
                                                e("li", null, [
                                                  e("h2", null, [
                                                    a(P, { name: "round" }),
                                                    x(t(L.$t("type")), 1),
                                                  ]),
                                                  e(
                                                    "span",
                                                    null,
                                                    t($.gameName),
                                                    1
                                                  ),
                                                ]),
                                                e("li", null, [
                                                  e("h2", null, [
                                                    a(P, { name: "round" }),
                                                    x(t(L.$t("orderNo")), 1),
                                                  ]),
                                                  e(
                                                    "span",
                                                    null,
                                                    t($.orderNo),
                                                    1
                                                  ),
                                                ]),
                                                e("li", null, [
                                                  e("h2", null, [
                                                    a(P, { name: "round" }),
                                                    x(t(L.$t("betAmount")), 1),
                                                  ]),
                                                  e(
                                                    "span",
                                                    null,
                                                    t(n(D)($.betAmount)),
                                                    1
                                                  ),
                                                ]),
                                                e("li", null, [
                                                  e("h2", null, [
                                                    a(P, { name: "round" }),
                                                    x(
                                                      t(L.$t("lotteryAmount")),
                                                      1
                                                    ),
                                                  ]),
                                                  e(
                                                    "span",
                                                    null,
                                                    t(n(D)($.winAmount)),
                                                    1
                                                  ),
                                                ]),
                                                e("li", null, [
                                                  e("h2", null, [
                                                    a(P, { name: "round" }),
                                                    x(
                                                      t(L.$t("profitNloss")),
                                                      1
                                                    ),
                                                  ]),
                                                  e(
                                                    "span",
                                                    {
                                                      class: X([
                                                        $.winLossAmount <= 0
                                                          ? "colorF95959"
                                                          : "color2AAB79",
                                                      ]),
                                                    },
                                                    [
                                                      $.winLossAmount > 0
                                                        ? (o(),
                                                          i("span", ci, "+"))
                                                        : N("v-if", !0),
                                                      x(
                                                        t(
                                                          n(D)($.winLossAmount)
                                                        ),
                                                        1
                                                      ),
                                                    ],
                                                    2
                                                  ),
                                                ]),
                                              ]),
                                            ]),
                                          ]),
                                        ]
                                      )
                                    )
                                  ),
                                  128
                                )),
                              ]),
                            ]))
                          : N("v-if", !0),
                        N(" 小游戏 "),
                        u[d.value].type === 6
                          ? (o(),
                            i("div", di, [
                              e("div", ui, [
                                (o(!0),
                                i(
                                  G,
                                  null,
                                  W(
                                    n(k),
                                    ($) => (
                                      o(),
                                      i(
                                        "div",
                                        {
                                          class: "bet-container-lottery-items",
                                          key: $.orderNo,
                                        },
                                        [
                                          e("div", _i, [
                                            e("div", vi, [
                                              e("h1", null, [
                                                e(
                                                  "h2",
                                                  null,
                                                  t($.venderCode),
                                                  1
                                                ),
                                                e(
                                                  "span",
                                                  null,
                                                  t(
                                                    n(Ne)(
                                                      n(me).bettingOrderStatus,
                                                      $.orderStatus
                                                    )
                                                  ),
                                                  1
                                                ),
                                              ]),
                                              e("p", null, t($.betTime), 1),
                                            ]),
                                            e("div", pi, [
                                              e("ul", null, [
                                                e("li", null, [
                                                  e("h2", null, [
                                                    a(P, { name: "round" }),
                                                    x(t(L.$t("type")), 1),
                                                  ]),
                                                  e(
                                                    "span",
                                                    null,
                                                    t($.gameName),
                                                    1
                                                  ),
                                                ]),
                                                e("li", null, [
                                                  e("h2", null, [
                                                    a(P, { name: "round" }),
                                                    x(t(L.$t("orderNo")), 1),
                                                  ]),
                                                  e(
                                                    "span",
                                                    null,
                                                    t($.orderNo),
                                                    1
                                                  ),
                                                ]),
                                                e("li", null, [
                                                  e("h2", null, [
                                                    a(P, { name: "round" }),
                                                    x(t(L.$t("betAmount")), 1),
                                                  ]),
                                                  e(
                                                    "span",
                                                    null,
                                                    t(n(D)($.betAmount)),
                                                    1
                                                  ),
                                                ]),
                                                e("li", null, [
                                                  e("h2", null, [
                                                    a(P, { name: "round" }),
                                                    x(
                                                      t(L.$t("lotteryAmount")),
                                                      1
                                                    ),
                                                  ]),
                                                  e(
                                                    "span",
                                                    null,
                                                    t(n(D)($.winAmount)),
                                                    1
                                                  ),
                                                ]),
                                                e("li", null, [
                                                  e("h2", null, [
                                                    a(P, { name: "round" }),
                                                    x(
                                                      t(L.$t("profitNloss")),
                                                      1
                                                    ),
                                                  ]),
                                                  e(
                                                    "span",
                                                    {
                                                      class: X([
                                                        $.winLossAmount <= 0
                                                          ? "colorF95959"
                                                          : "color2AAB79",
                                                      ]),
                                                    },
                                                    [
                                                      $.winLossAmount > 0
                                                        ? (o(),
                                                          i("span", mi, "+"))
                                                        : N("v-if", !0),
                                                      x(
                                                        t(
                                                          n(D)($.winLossAmount)
                                                        ),
                                                        1
                                                      ),
                                                    ],
                                                    2
                                                  ),
                                                ]),
                                              ]),
                                            ]),
                                          ]),
                                        ]
                                      )
                                    )
                                  ),
                                  128
                                )),
                              ]),
                            ]))
                          : N("v-if", !0),
                        N(" 视讯 "),
                        u[d.value].type === 1
                          ? (o(),
                            i("div", fi, [
                              e("div", gi, [
                                (o(!0),
                                i(
                                  G,
                                  null,
                                  W(
                                    n(k),
                                    ($) => (
                                      o(),
                                      i(
                                        "div",
                                        {
                                          class: "bet-container-lottery-items",
                                          key: $.orderNo,
                                        },
                                        [
                                          e("div", hi, [
                                            e("div", yi, [
                                              e("h1", null, [
                                                e(
                                                  "h2",
                                                  null,
                                                  t($.venderCode),
                                                  1
                                                ),
                                                e(
                                                  "span",
                                                  null,
                                                  t(
                                                    n(Ne)(
                                                      n(me).bettingOrderStatus,
                                                      $.orderStatus
                                                    )
                                                  ),
                                                  1
                                                ),
                                              ]),
                                              e("p", null, t($.betTime), 1),
                                            ]),
                                            e("div", $i, [
                                              e("ul", null, [
                                                e("li", null, [
                                                  e("h2", null, [
                                                    a(P, { name: "round" }),
                                                    x(t(L.$t("type")), 1),
                                                  ]),
                                                  e(
                                                    "span",
                                                    null,
                                                    t($.gameName),
                                                    1
                                                  ),
                                                ]),
                                                e("li", null, [
                                                  e("h2", null, [
                                                    a(P, { name: "round" }),
                                                    x(t(L.$t("orderNo")), 1),
                                                  ]),
                                                  e(
                                                    "span",
                                                    null,
                                                    t($.orderNo),
                                                    1
                                                  ),
                                                ]),
                                                e("li", null, [
                                                  e("h2", null, [
                                                    a(P, { name: "round" }),
                                                    x(t(L.$t("betAmounts")), 1),
                                                  ]),
                                                  e(
                                                    "span",
                                                    null,
                                                    t(n(D)($.betAmount)),
                                                    1
                                                  ),
                                                ]),
                                                e("li", null, [
                                                  e("h2", null, [
                                                    a(P, { name: "round" }),
                                                    x(
                                                      t(L.$t("lotteryAmount")),
                                                      1
                                                    ),
                                                  ]),
                                                  e(
                                                    "span",
                                                    null,
                                                    t(n(D)($.winAmount)),
                                                    1
                                                  ),
                                                ]),
                                                e("li", null, [
                                                  e("h2", null, [
                                                    a(P, { name: "round" }),
                                                    x(
                                                      t(L.$t("profitNloss")),
                                                      1
                                                    ),
                                                  ]),
                                                  e(
                                                    "span",
                                                    {
                                                      class: X([
                                                        $.winLossAmount <= 0
                                                          ? "colorF95959"
                                                          : "color2AAB79",
                                                      ]),
                                                    },
                                                    [
                                                      $.winLossAmount > 0
                                                        ? (o(),
                                                          i("span", bi, "+"))
                                                        : N("v-if", !0),
                                                      x(
                                                        t(
                                                          n(D)($.winLossAmount)
                                                        ),
                                                        1
                                                      ),
                                                    ],
                                                    2
                                                  ),
                                                ]),
                                              ]),
                                            ]),
                                          ]),
                                        ]
                                      )
                                    )
                                  ),
                                  128
                                )),
                              ]),
                            ]))
                          : N("v-if", !0),
                        N(" 棋牌 "),
                        u[d.value].type === 5
                          ? (o(),
                            i("div", wi, [
                              e("div", ki, [
                                (o(!0),
                                i(
                                  G,
                                  null,
                                  W(
                                    n(k),
                                    ($) => (
                                      o(),
                                      i(
                                        "div",
                                        {
                                          class: "bet-container-lottery-items",
                                          key: $.orderNo,
                                        },
                                        [
                                          e("div", Si, [
                                            e("div", Ci, [
                                              e("h1", null, [
                                                e(
                                                  "h2",
                                                  null,
                                                  t($.venderCode),
                                                  1
                                                ),
                                                e(
                                                  "span",
                                                  null,
                                                  t(
                                                    L.$t(
                                                      n(Ne)(
                                                        n(me)
                                                          .bettingOrderStatus,
                                                        $.orderStatus
                                                      ) || ""
                                                    )
                                                  ),
                                                  1
                                                ),
                                              ]),
                                              e("p", null, t($.betTime), 1),
                                            ]),
                                            e("div", Ti, [
                                              e("ul", null, [
                                                e("li", null, [
                                                  e("h2", null, [
                                                    a(P, { name: "round" }),
                                                    x(t(L.$t("type")), 1),
                                                  ]),
                                                  e(
                                                    "span",
                                                    null,
                                                    t($.gameName),
                                                    1
                                                  ),
                                                ]),
                                                e("li", null, [
                                                  e("h2", null, [
                                                    a(P, { name: "round" }),
                                                    x(t(L.$t("orderNo")), 1),
                                                  ]),
                                                  e(
                                                    "span",
                                                    null,
                                                    t($.orderNo),
                                                    1
                                                  ),
                                                ]),
                                                e("li", null, [
                                                  e("h2", null, [
                                                    a(P, { name: "round" }),
                                                    x(t(L.$t("betAmount")), 1),
                                                  ]),
                                                  e(
                                                    "span",
                                                    null,
                                                    t(n(D)($.betAmount)),
                                                    1
                                                  ),
                                                ]),
                                                e("li", null, [
                                                  e("h2", null, [
                                                    a(P, { name: "round" }),
                                                    x(
                                                      t(L.$t("serviceCharge")),
                                                      1
                                                    ),
                                                  ]),
                                                  e(
                                                    "span",
                                                    null,
                                                    t(n(D)($.serviceFeeAmount)),
                                                    1
                                                  ),
                                                ]),
                                                e("li", null, [
                                                  e("h2", null, [
                                                    a(P, { name: "round" }),
                                                    x(
                                                      t(L.$t("actualAmount")),
                                                      1
                                                    ),
                                                  ]),
                                                  e(
                                                    "span",
                                                    null,
                                                    t(n(D)($.validBetAmount)),
                                                    1
                                                  ),
                                                ]),
                                                e("li", null, [
                                                  e("h2", null, [
                                                    a(P, { name: "round" }),
                                                    x(
                                                      t(L.$t("lotteryAmount")),
                                                      1
                                                    ),
                                                  ]),
                                                  e(
                                                    "span",
                                                    null,
                                                    t(n(D)($.winAmount)),
                                                    1
                                                  ),
                                                ]),
                                                e("li", null, [
                                                  e("h2", null, [
                                                    a(P, { name: "round" }),
                                                    x(
                                                      t(L.$t("profitNloss")),
                                                      1
                                                    ),
                                                  ]),
                                                  e(
                                                    "span",
                                                    {
                                                      class: X([
                                                        $.winLossAmount <= 0
                                                          ? "colorF95959"
                                                          : "color2AAB79",
                                                      ]),
                                                    },
                                                    [
                                                      $.winLossAmount > 0
                                                        ? (o(),
                                                          i("span", xi, "+"))
                                                        : N("v-if", !0),
                                                      x(
                                                        t(
                                                          n(D)($.winLossAmount)
                                                        ),
                                                        1
                                                      ),
                                                    ],
                                                    2
                                                  ),
                                                ]),
                                              ]),
                                            ]),
                                          ]),
                                        ]
                                      )
                                    )
                                  ),
                                  128
                                )),
                              ]),
                            ]))
                          : N("v-if", !0),
                        N(" 电子 "),
                        u[d.value].type === 2
                          ? (o(),
                            i("div", Ai, [
                              e("div", Ni, [
                                (o(!0),
                                i(
                                  G,
                                  null,
                                  W(
                                    n(k),
                                    ($) => (
                                      o(),
                                      i(
                                        "div",
                                        {
                                          class: "bet-container-lottery-items",
                                          key: $.orderNo,
                                        },
                                        [
                                          e("div", Bi, [
                                            e("div", Ii, [
                                              e("h1", null, [
                                                e(
                                                  "h2",
                                                  null,
                                                  t(
                                                    $.venderCode.replace(
                                                      "G9",
                                                      "9G"
                                                    )
                                                  ),
                                                  1
                                                ),
                                                e(
                                                  "span",
                                                  null,
                                                  t(
                                                    L.$t(
                                                      n(Ne)(
                                                        n(me)
                                                          .bettingOrderStatus,
                                                        $.orderStatus
                                                      )
                                                    )
                                                  ),
                                                  1
                                                ),
                                              ]),
                                              e("p", null, t($.betTime), 1),
                                            ]),
                                            e("div", Li, [
                                              e("ul", null, [
                                                e("li", null, [
                                                  e("h2", null, [
                                                    a(P, { name: "round" }),
                                                    x(t(L.$t("type")), 1),
                                                  ]),
                                                  e(
                                                    "span",
                                                    null,
                                                    t($.gameName),
                                                    1
                                                  ),
                                                ]),
                                                e("li", null, [
                                                  e("h2", null, [
                                                    a(P, { name: "round" }),
                                                    x(t(L.$t("orderNo")), 1),
                                                  ]),
                                                  e(
                                                    "span",
                                                    null,
                                                    t($.orderNo),
                                                    1
                                                  ),
                                                ]),
                                                e("li", null, [
                                                  e("h2", null, [
                                                    a(P, { name: "round" }),
                                                    x(t(L.$t("betAmount")), 1),
                                                  ]),
                                                  e(
                                                    "span",
                                                    null,
                                                    t(n(D)($.betAmount)),
                                                    1
                                                  ),
                                                ]),
                                                e("li", null, [
                                                  e("h2", null, [
                                                    a(P, { name: "round" }),
                                                    x(
                                                      t(L.$t("serviceCharge")),
                                                      1
                                                    ),
                                                  ]),
                                                  e(
                                                    "span",
                                                    null,
                                                    t(n(D)($.serviceFeeAmount)),
                                                    1
                                                  ),
                                                ]),
                                                e("li", null, [
                                                  e("h2", null, [
                                                    a(P, { name: "round" }),
                                                    x(
                                                      t(L.$t("actualAmount")),
                                                      1
                                                    ),
                                                  ]),
                                                  e(
                                                    "span",
                                                    null,
                                                    t(n(D)($.validBetAmount)),
                                                    1
                                                  ),
                                                ]),
                                                e("li", null, [
                                                  e("h2", null, [
                                                    a(P, { name: "round" }),
                                                    x(
                                                      t(L.$t("lotteryAmount")),
                                                      1
                                                    ),
                                                  ]),
                                                  e(
                                                    "span",
                                                    null,
                                                    t(n(D)($.winAmount)),
                                                    1
                                                  ),
                                                ]),
                                                e("li", null, [
                                                  e("h2", null, [
                                                    a(P, { name: "round" }),
                                                    x(
                                                      t(L.$t("profitNloss")),
                                                      1
                                                    ),
                                                  ]),
                                                  e(
                                                    "span",
                                                    {
                                                      class: X([
                                                        $.winLossAmount <= 0
                                                          ? "colorF95959"
                                                          : "color2AAB79",
                                                      ]),
                                                    },
                                                    [
                                                      $.winLossAmount > 0
                                                        ? (o(),
                                                          i("span", Pi, "+"))
                                                        : N("v-if", !0),
                                                      x(
                                                        t(
                                                          n(D)($.winLossAmount)
                                                        ),
                                                        1
                                                      ),
                                                    ],
                                                    2
                                                  ),
                                                ]),
                                              ]),
                                            ]),
                                          ]),
                                        ]
                                      )
                                    )
                                  ),
                                  128
                                )),
                              ]),
                            ]))
                          : N("v-if", !0),
                      ]),
                      _: 1,
                    },
                    8,
                    ["list", "page-query", "api", "is-auto-load"]
                  ),
                ]),
                a(
                  Io,
                  {
                    "show-popup": K.value,
                    tabId: d.value,
                    selectId: I.value,
                    list: n(r),
                    onOnOverlay: R,
                    onOnClick: F,
                    onOnBack: R,
                  },
                  null,
                  8,
                  ["show-popup", "tabId", "selectId", "list"]
                ),
              ],
              512
            )
          );
        }
      );
    },
  });
const Oi = E(Ri, [
    ["__scopeId", "data-v-1d8fbc24"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/main/BetRecords/index.vue",
    ],
  ]),
  v1 = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: Oi },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  Ke = (w) => (Se("data-v-26935615"), (w = w()), Ce(), w),
  Di = { class: "customer-container" },
  Mi = { class: "customer-container-header" },
  Vi = Ke(() =>
    e(
      "path",
      {
        d: "M8.25 16.5V38.5H35.75V16.5L22 5.5L8.25 16.5Z",
        stroke: "white",
        "stroke-width": "3.66667",
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
      },
      null,
      -1
    )
  ),
  ji = Ke(() =>
    e(
      "path",
      {
        d: "M17.417 26.5833V38.4999H26.5837V26.5833H17.417Z",
        stroke: "white",
        "stroke-width": "3.66667",
        "stroke-linejoin": "round",
      },
      null,
      -1
    )
  ),
  Ui = Ke(() =>
    e(
      "path",
      {
        d: "M8.25 38.5H35.75",
        stroke: "white",
        "stroke-width": "3.66667",
        "stroke-linecap": "round",
      },
      null,
      -1
    )
  ),
  zi = [Vi, ji, Ui],
  Gi = { class: "customer-container-header-belly" },
  Ei = { alt: "" },
  qi = { key: 0, class: "cg" },
  Fi = { class: "cg2" },
  Wi = { class: "til1" },
  Hi = { class: "left" },
  Xi = Ke(() => e("div", { class: "err" }, null, -1)),
  Yi = { class: "til2" },
  Ki = q({
    __name: "index",
    setup(w) {
      const {
          onItemClick: s,
          goBack: f,
          getList: m,
          ContactList: h,
          List: l,
          serviceGroup: c,
          getCustomerServiceGroup: r,
          onClickUrl: v,
        } = at({ ServerType: 2 }),
        b = Xe(),
        d = () => {
          en.push({ path: "/" });
        };
      return (
        de(() => {
          m(), r();
        }),
        (u, g) => {
          var S, T, A, C;
          const _ = B("NavBar"),
            p = B("van-image"),
            k = ve("lazy");
          return (
            o(),
            i("div", Di, [
              e("div", Mi, [
                a(
                  _,
                  {
                    title: `${u.$t("customerServiceTitle")}`,
                    class: "main",
                    "left-arrow": "",
                    onClickLeft: n(f),
                  },
                  {
                    right: z(() => [
                      (o(),
                      i(
                        "svg",
                        {
                          xmlns: "http://www.w3.org/2000/svg",
                          width: "44",
                          height: "44",
                          viewBox: "0 0 44 44",
                          fill: "none",
                          class: "home",
                          onClick: d,
                        },
                        zi
                      )),
                    ]),
                    _: 1,
                  },
                  8,
                  ["title", "onClickLeft"]
                ),
                e("div", Gi, [
                  O(e("img", Ei, null, 512), [
                    [k, n(fe)("main", "customerBg")],
                  ]),
                ]),
              ]),
              ((S = n(c)) == null ? void 0 : S.status) == 1
                ? (o(),
                  i("div", qi, [
                    e("div", Fi, [
                      e("div", Wi, [
                        e("div", Hi, [
                          a(
                            p,
                            {
                              round: "",
                              width: "30",
                              height: "30",
                              src:
                                n(b).ossUrl +
                                "/" +
                                ((T = n(c)) == null ? void 0 : T.imageUrl),
                              fit: "cover",
                              position: "center",
                            },
                            { error: z(() => [Xi]), _: 1 },
                            8,
                            ["src"]
                          ),
                          e(
                            "p",
                            null,
                            t((A = n(c)) == null ? void 0 : A.mainTitle),
                            1
                          ),
                        ]),
                        e(
                          "div",
                          {
                            class: "btn",
                            onClick:
                              g[0] ||
                              (g[0] = (M) => {
                                var I;
                                return n(v)({
                                  url: (I = n(c)) == null ? void 0 : I.url,
                                });
                              }),
                          },
                          t(u.$t("join")),
                          1
                        ),
                      ]),
                      e(
                        "div",
                        Yi,
                        t((C = n(c)) == null ? void 0 : C.subTitle),
                        1
                      ),
                    ]),
                  ]))
                : N("v-if", !0),
              a(n(l), { list: n(h), onOnClick: n(s) }, null, 8, [
                "list",
                "onOnClick",
              ]),
            ])
          );
        }
      );
    },
  });
const Qi = E(Ki, [
    ["__scopeId", "data-v-26935615"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/main/CustomerService/index.vue",
    ],
  ]),
  p1 = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: Qi },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  Ji = { class: "feedback-container" },
  Zi = { class: "feedback-container-content" },
  el = { class: "feedback-container-content-text" },
  tl = { class: "feedback-container-content-text-wrapper" },
  nl = ["placeholder"],
  sl = { class: "feedback-container-content-describe" },
  ol = ["src"],
  al = { class: "feedback-container-footer" },
  il = q({
    __name: "index",
    setup(w) {
      const { t: s } = le(),
        f = Q(),
        m = s("feedbackPhTXT"),
        h = ge({ content: "" });
      async function l() {
        if (!h.content) {
          _e({ message: s("feedbackMsg"), wordBreak: "break-word" });
          return;
        }
        (await Y(tn(h))) && (Te(s("submitSuccess")), f.go(-1));
      }
      return (c, r) => {
        const v = B("NavBar");
        return (
          o(),
          i("div", Ji, [
            a(
              v,
              {
                title: c.$t("feedback"),
                "left-arrow": "",
                onClickLeft: r[0] || (r[0] = (b) => n(f).go(-1)),
              },
              null,
              8,
              ["title"]
            ),
            e("div", Zi, [
              e("div", el, [
                e("div", tl, [
                  O(
                    e(
                      "textarea",
                      {
                        "onUpdate:modelValue":
                          r[1] || (r[1] = (b) => (h.content = b)),
                        name: "feedback",
                        id: "",
                        cols: "30",
                        rows: "10",
                        placeholder: n(m),
                      },
                      null,
                      8,
                      nl
                    ),
                    [[ze, h.content]]
                  ),
                ]),
              ]),
              e("div", sl, [
                e("h5", null, t(c.$t("tipAcessableFeedback")), 1),
                e("h5", null, t(c.$t("tipWinMysteryRewards")), 1),
                e("div", null, [
                  e(
                    "img",
                    { src: n(ne)("main", "feedbackImg"), alt: "" },
                    null,
                    8,
                    ol
                  ),
                ]),
              ]),
            ]),
            e("div", al, [e("button", { onClick: l }, t(c.$t("submit")), 1)]),
          ])
        );
      };
    },
  });
const ll = E(il, [
    ["__scopeId", "data-v-00fab4aa"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/main/Feedback/index.vue",
    ],
  ]),
  m1 = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: ll },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  $e = ht.global.t;
$e("lottery"),
  $e("electronic"),
  $e("sport"),
  $e("live"),
  $e("chess"),
  $e("fishing"),
  $e("miniGame");
const rl = [
    { name: $e("chess"), type: 5, icon: "iconChess", typeName: "chesscard" },
    { name: $e("fishing"), type: 3, icon: "iconFishing", typeName: "fish" },
    {
      name: $e("electronic"),
      type: 2,
      icon: "iconElectric",
      typeName: "electronic",
    },
    { name: $e("lottery"), type: 0, icon: "iconLottery", typeName: "lottery" },
    { name: $e("sport"), type: 4, icon: "iconPhysics", typeName: "sport" },
    { name: $e("live"), type: 5, icon: "iconRealPerson", typeName: "video" },
    {
      name: $e("miniGame"),
      type: 6,
      icon: "iconMiniGame",
      typeName: "smallgame",
    },
    { name: $e("electronic"), type: 2, icon: "iconSlots", typeName: "slot" },
  ],
  cl = { class: "gamestats-container" },
  dl = { class: "gamestats-container-header" },
  ul = { class: "gamestats-container-banner" },
  _l = { class: "gamestats-container-list-wrapper" },
  vl = { key: 1, class: "gamestats-container-items" },
  pl = { alt: "" },
  ml = { class: "gamestats-container-item-content" },
  fl = { alt: "" },
  gl = { class: "gamestats-container-item-content-list" },
  hl = q({
    __name: "index",
    setup(w) {
      const { t: s } = le(),
        f = Q(),
        m = y(0),
        h = [
          { title: s("today"), records: "hello" },
          { title: s("yesterday"), records: "hello" },
          { title: s("thisWeek"), records: "hello" },
          { title: s("thisMonth"), records: "hello" },
        ],
        l = (u) => {
          let g = { start: 0, end: 0 };
          switch (u) {
            case 0:
              g = qe().today;
              break;
            case 1:
              g = qe().yesterday;
              break;
            case 2:
              g = qe().last7days;
              break;
            case 3:
              g = qe().thisMonth;
              break;
          }
          return {
            startDate: Ue(g.start * 1e3).format("YYYY-MM-DD HH:mm:ss"),
            endDate: Ue(g.end * 1e3).format("YYYY-MM-DD HH:mm:ss"),
          };
        },
        c = ge({ startDate: l(0).startDate, endDate: l(0).endDate }),
        r = (u) => {
          const g = rl.find((_) => u.gameTypeName.toLowerCase() === _.typeName);
          return g == null ? void 0 : g.icon;
        },
        v = ge({ list: [], sumBetAmount: 0 }),
        b = async () => {
          const [u, g] = await yt(nn(c));
          u && _e({ message: u.msg, wordBreak: "break-word" }),
            g && ((v.list = g.gameStatis), (v.sumBetAmount = g.sumBetAmount));
        };
      de(() => {
        b();
      });
      const d = (u) => {
        (c.startDate = l(u).startDate), (c.endDate = l(u).endDate), b();
      };
      return (u, g) => {
        const _ = B("NavBar"),
          p = B("van-tab"),
          k = B("van-tabs"),
          S = ve("lazy");
        return (
          o(),
          i("div", cl, [
            a(
              _,
              {
                title: u.$t("gameStats"),
                "left-arrow": "",
                onClickLeft: g[0] || (g[0] = (T) => n(f).go(-1)),
              },
              null,
              8,
              ["title"]
            ),
            e("div", dl, [
              a(
                k,
                {
                  active: m.value,
                  "onUpdate:active": g[1] || (g[1] = (T) => (m.value = T)),
                  type: "card",
                  onChange: d,
                },
                {
                  default: z(() => [
                    (o(),
                    i(
                      G,
                      null,
                      W(h, (T) => a(p, { title: T.title }, null, 8, ["title"])),
                      64
                    )),
                  ]),
                  _: 1,
                },
                8,
                ["active"]
              ),
            ]),
            e("div", ul, [
              e("h1", null, t(n(D)(v.sumBetAmount || 0)), 1),
              e("span", null, t(u.$t("totalBetAmount")), 1),
            ]),
            e("div", _l, [
              v.list.length === 0
                ? (o(), he(it, { key: 0, style: { "margin-top": "40px" } }))
                : (o(),
                  i("div", vl, [
                    (o(!0),
                    i(
                      G,
                      null,
                      W(
                        v.list,
                        (T, A) => (
                          o(),
                          i(
                            "div",
                            { class: "gamestats-container-item", key: A },
                            [
                              e("h1", null, [
                                O(e("img", pl, null, 512), [
                                  [S, n(ne)("main", r(T))],
                                ]),
                                e("span", null, t(T.gameTypeName), 1),
                              ]),
                              e("div", ml, [
                                O(e("img", fl, null, 512), [
                                  [S, n(ne)("main", "gameStatsSteps")],
                                ]),
                                e("div", gl, [
                                  e("div", null, [
                                    e("h4", null, t(u.$t("betAmount")), 1),
                                    e("h5", null, t(n(D)(T.betAmount)), 1),
                                  ]),
                                  e("div", null, [
                                    e("h4", null, t(u.$t("betTimes")), 1),
                                    e("h5", null, t(T.betCount), 1),
                                  ]),
                                  e("div", null, [
                                    e("h4", null, t(u.$t("winningAmount")), 1),
                                    e(
                                      "span",
                                      null,
                                      t(n(D)(T.betWinLossAmount)),
                                      1
                                    ),
                                  ]),
                                ]),
                              ]),
                            ]
                          )
                        )
                      ),
                      128
                    )),
                  ])),
            ]),
          ])
        );
      };
    },
  });
const yl = E(hl, [
    ["__scopeId", "data-v-0fabbe57"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/main/GameStats/index.vue",
    ],
  ]),
  f1 = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: yl },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  $l = { class: "gverify-container" },
  bl = { class: "gverify-container-header" },
  wl = { class: "gverify-container-header-belly" },
  kl = { alt: "" },
  Sl = { class: "gverify-container-content" },
  Cl = { class: "gverify-container-content-item" },
  Tl = { class: "gverify-container-content-item-title" },
  xl = { alt: "" },
  Al = { class: "gverify-container-content-item-tip" },
  Nl = { class: "gverify-container-content-item-tip" },
  Bl = { class: "gravity-container-modal" },
  Il = { class: "popup-content" },
  Ll = { key: 0, class: "box" },
  Pl = { class: "info" },
  Rl = { class: "txt" },
  Ol = { class: "txt" },
  Dl = { key: 1, class: "box" },
  Ml = { class: "info" },
  Vl = { class: "txt" },
  jl = { class: "txt" },
  Ul = { key: 2, class: "box" },
  zl = { class: "label" },
  Gl = ["placeholder"],
  El = { class: "lab" },
  ql = { class: "other" },
  Fl = q({
    __name: "index",
    setup(w) {
      const { t: s } = le(),
        f = Q(),
        m = Le(),
        l = ke().getUserInfo;
      let c = y(s("pwdVerify")),
        r = y(0),
        v = y(!1);
      const b = y(""),
        d = y(!1),
        u = y([]),
        g = { text: "name", value: "code" },
        {
          isGoogleVerifySms: _,
          isGoogleVerifyEmail: p,
          registerState: k,
        } = lt();
      k();
      const S = async (H) => {
        var ue, ce;
        const V = await Y(
          $t({ verifyCode: b.value.toString(), verifyType: H })
        );
        (ue = V == null ? void 0 : V.data) != null &&
          ue.secret &&
          f.push({
            name: "GoogleVerify-BindGoogle",
            query: {
              secret: (ce = V.data) == null ? void 0 : ce.secret,
              type: 0,
            },
          });
      };
      de(() => {});
      const T = y(!1),
        A = () => {
          (b.value = ""),
            m.setCountDown(0),
            l.regType === 1
              ? _.value
                ? ((r.value = 1), (v.value = !0))
                : l.verifyMethods.email !== "" && p.value
                ? ((r.value = 2), (v.value = !0))
                : (r.value = 0)
              : p.value
              ? ((r.value = 2), (v.value = !0))
              : l.verifyMethods.mobile !== "" && _.value
              ? ((r.value = 1), (v.value = !0))
              : (r.value = 0),
            (c.value = C(r.value)),
            (T.value = !0);
        },
        C = (H) => {
          let V = "";
          switch (H) {
            case 0:
              V = s("pwdVerify");
              break;
            case 1:
              V = s("SMSVerify");
              break;
            case 2:
              V = s("emailverification");
              break;
            default:
              V = s("pwdVerify");
              break;
          }
          return V;
        },
        M = () => {
          if (r.value === 1 || r.value === 2) {
            if (!b.value) return _e(s("noVerifyCodeFound"));
          } else if (!b.value) return _e(s("pwdNull"));
          let H = I(r.value);
          S(H);
        },
        I = (H) => {
          let V = 1;
          switch (H) {
            case 0:
              V = 2;
              break;
            case 1:
              V = 1;
              break;
            case 2:
              V = 4;
              break;
            default:
              V = 2;
              break;
          }
          return V;
        },
        R = () => {
          (d.value = !0),
            p.value &&
            l.verifyMethods.email !== "" &&
            _.value &&
            l.verifyMethods.mobile !== ""
              ? (u.value = [
                  { name: s("SMSVerify"), code: 1 },
                  { name: s("emailverification"), code: 2 },
                ])
              : p.value && l.verifyMethods.email !== ""
              ? (u.value = [{ name: s("emailverification"), code: 2 }])
              : _.value &&
                l.verifyMethods.mobile !== "" &&
                (u.value = [{ name: s("SMSVerify"), code: 1 }]);
        },
        J = ({ selectedOptions: H }) => {
          (c.value = C(H[0].code)), (r.value = H[0].code), (d.value = !1);
        },
        j = async () => {
          if (r.value === 1)
            if (
              await Y(
                ot({ phone: l.verifyMethods.mobile, codeType: Ie.openGoogle })
              )
            )
              Te(s("sendSuccess"));
            else return -1;
          else if (
            await Y(
              kt({ email: l.verifyMethods.email, emailType: Ie.openGoogle })
            )
          )
            Te(s("sendSuccess"));
          else return -1;
        };
      function K() {
        f.push({ name: "CustomerService" });
      }
      function F() {
        f.push({ name: "rpwd" });
      }
      return (H, V) => {
        const ue = B("NavBar"),
          ce = B("svg-icon"),
          re = B("van-icon"),
          se = B("van-picker"),
          ae = B("van-popup"),
          Z = ve("lazy");
        return (
          o(),
          i(
            G,
            null,
            [
              e("div", $l, [
                e("div", bl, [
                  a(
                    ue,
                    {
                      title: n(s)("googleAuthenticator"),
                      class: "main",
                      "left-arrow": "",
                      onClickLeft: V[0] || (V[0] = (ie) => n(f).go(-1)),
                    },
                    null,
                    8,
                    ["title"]
                  ),
                  e("div", wl, [
                    O(e("img", kl, null, 512), [
                      [Z, n(fe)("main", "googleVerifyBg")],
                    ]),
                  ]),
                ]),
                e("div", Sl, [
                  e("div", Cl, [
                    e("div", Tl, [
                      O(e("img", xl, null, 512), [
                        [Z, n(ne)("wallet", "hint")],
                      ]),
                      e("span", null, t(n(s)("googleIllustrate")), 1),
                    ]),
                    e("div", Al, [
                      a(ce, { name: "hint" }),
                      e("span", null, t(n(s)("googleTip1")), 1),
                    ]),
                    e("div", Nl, [
                      a(ce, { name: "hint" }),
                      e("span", null, t(n(s)("googleTip2")), 1),
                    ]),
                  ]),
                ]),
                e(
                  "div",
                  { class: "gverify-container-button", onClick: A },
                  t(n(s)("turnGoogle")),
                  1
                ),
              ]),
              N(" 修改 短信&&密码验证弹窗修改 "),
              e("div", Bl, [
                a(
                  Bt,
                  {
                    show: T.value,
                    "onUpdate:show": V[6] || (V[6] = (ie) => (T.value = ie)),
                    onConfirm: M,
                    onCancel: R,
                    showCancelBtn: n(v),
                    cancelText: n(s)("otherverificationmethods"),
                    title: n(c),
                  },
                  {
                    content: z(() => {
                      var ie, pe;
                      return [
                        e("div", Il, [
                          n(r) === 1
                            ? (o(),
                              i("div", Ll, [
                                e("div", Pl, [
                                  e("p", Rl, t(n(s)("googleTip3")), 1),
                                  e(
                                    "p",
                                    Ol,
                                    t(n(s)("googleTip4", [n(bt)()])),
                                    1
                                  ),
                                ]),
                                a(
                                  We,
                                  {
                                    value: b.value,
                                    "onUpdate:value":
                                      V[1] || (V[1] = (ye) => (b.value = ye)),
                                    isShowVerifyT: !1,
                                    sendFunc: j,
                                    typeP: "updatePhone",
                                  },
                                  null,
                                  8,
                                  ["value"]
                                ),
                              ]))
                            : n(r) === 2
                            ? (o(),
                              i("div", Dl, [
                                e("div", Ml, [
                                  e("p", Vl, t(n(s)("googleTip3")), 1),
                                  e(
                                    "p",
                                    jl,
                                    t(
                                      n(s)("googleTip7", [
                                        n(wt)(
                                          (pe =
                                            (ie = n(l)) == null
                                              ? void 0
                                              : ie.verifyMethods) == null
                                            ? void 0
                                            : pe.email
                                        ),
                                      ])
                                    ),
                                    1
                                  ),
                                ]),
                                a(
                                  We,
                                  {
                                    value: b.value,
                                    "onUpdate:value":
                                      V[2] || (V[2] = (ye) => (b.value = ye)),
                                    isShowVerifyT: !1,
                                    sendFunc: j,
                                    typeP: "updatePhone",
                                  },
                                  null,
                                  8,
                                  ["value"]
                                ),
                              ]))
                            : (o(),
                              i("div", Ul, [
                                e("label", zl, [
                                  a(ce, { name: "editPswIcon", class: "img" }),
                                  x(" " + t(n(s)("withdrawDialogDesc2")), 1),
                                ]),
                                O(
                                  e(
                                    "input",
                                    {
                                      class: "input",
                                      maxlength: "20",
                                      "onUpdate:modelValue":
                                        V[3] || (V[3] = (ye) => (b.value = ye)),
                                      type: "password",
                                      placeholder: n(s)("withdrawDialogPh"),
                                    },
                                    null,
                                    8,
                                    Gl
                                  ),
                                  [[ze, b.value]]
                                ),
                                e("p", El, [
                                  a(re, { class: "icon", name: "warning-o" }),
                                  e(
                                    "span",
                                    null,
                                    t(n(s)("withdrawDialogDesc3")),
                                    1
                                  ),
                                ]),
                                e("div", ql, [
                                  e(
                                    "span",
                                    {
                                      class: "pwd",
                                      onClick: V[4] || (V[4] = (ye) => F()),
                                    },
                                    t(n(s)("withdrawDialogDesc4")),
                                    1
                                  ),
                                  e(
                                    "span",
                                    {
                                      class: "service",
                                      onClick: V[5] || (V[5] = (ye) => K()),
                                    },
                                    t(n(s)("withdrawDialogDesc5")),
                                    1
                                  ),
                                ]),
                              ])),
                        ]),
                      ];
                    }),
                    _: 1,
                  },
                  8,
                  ["show", "showCancelBtn", "cancelText", "title"]
                ),
              ]),
              a(
                ae,
                {
                  show: d.value,
                  "onUpdate:show": V[8] || (V[8] = (ie) => (d.value = ie)),
                  round: "",
                  position: "bottom",
                },
                {
                  default: z(() => [
                    a(
                      se,
                      {
                        "columns-field-names": g,
                        columns: u.value,
                        onCancel: V[7] || (V[7] = (ie) => (d.value = !1)),
                        onConfirm: J,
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
      };
    },
  });
const Wl = E(Fl, [
    ["__scopeId", "data-v-1911143a"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/main/GoogleVerify/index.vue",
    ],
  ]),
  g1 = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: Wl },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  Hl = { class: "guide-container" },
  Xl = ["innerHTML"],
  Yl = q({
    __name: "index",
    setup(w) {
      const s = Q(),
        f = y();
      return (
        de(async () => {
          const m = await Y(sn());
          m && (f.value = m.data.playingGuide);
        }),
        (m, h) => {
          const l = B("NavBar");
          return (
            o(),
            i("div", Hl, [
              a(
                l,
                {
                  title: m.$t("guideTitle"),
                  "left-arrow": "",
                  onClickLeft: h[0] || (h[0] = (c) => n(s).go(-1)),
                },
                null,
                8,
                ["title"]
              ),
              e(
                "div",
                { class: "guide-container-content", innerHTML: f.value },
                null,
                8,
                Xl
              ),
            ])
          );
        }
      );
    },
  });
const Kl = E(Yl, [
    ["__scopeId", "data-v-99f1dd99"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/main/Guide/index.vue",
    ],
  ]),
  h1 = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: Kl },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  Ql = (w) => (Se("data-v-b733e3c6"), (w = w()), Ce(), w),
  Jl = { class: "bonus-header" },
  Zl = { class: "title left" },
  er = { class: "bonus-header-flex" },
  tr = { class: "tip left" },
  nr = { class: "tip left" },
  sr = { class: "tip left" },
  or = { class: "time left" },
  ar = { class: "nav" },
  ir = { class: "bonus-container" },
  lr = { class: "left" },
  rr = { class: "right" },
  cr = { class: "detail" },
  dr = { class: "text" },
  ur = { class: "people" },
  _r = { class: "detail" },
  vr = { class: "text" },
  pr = { class: "num" },
  mr = Ql(() => e("div", { class: "line" }, null, -1)),
  fr = { class: "task" },
  gr = { class: "peopleval" },
  hr = { class: "text" },
  yr = { class: "rechargeval" },
  $r = { class: "text" },
  br = ["onClick"],
  wr = q({
    __name: "index",
    setup(w) {
      const { t: s } = le(),
        f = Q(),
        m = y(),
        h = be(() => {
          var d, u, g;
          if (
            (d = m.value) != null &&
            d.taskList &&
            (u = m.value) != null &&
            u.taskList.length
          ) {
            const { beginDate: _ = "", endDate: p = "" } =
              (g = m.value) == null ? void 0 : g.taskList[0];
            return `${_.split(" ")[0]} - ${p.split(" ")[0]}`;
          }
          return "";
        }),
        l = async () => {
          const d = await on();
          m.value = d;
        };
      async function c(d) {
        const u = await Y(an({ taskId: d.taskID }));
        je(s("code" + u.msgCode)), l();
      }
      function r(d) {
        d.isFinshed && d.isReceive === 0 && c(d);
      }
      const v = (d) =>
          d.isFinshed
            ? d.isReceive == 0
              ? s("receive")
              : s("claimed")
            : s("undone"),
        b = (d) => {
          f.push({ name: d });
        };
      return (
        de(() => {
          l();
        }),
        (d, u) => {
          var _;
          const g = B("NavBar");
          return (
            o(),
            i(
              G,
              null,
              [
                a(
                  g,
                  {
                    title: d.$t("invitationBonus"),
                    backgroundColor:
                      "linear-gradient(90deg, #FB5C5B 0%, #FF988C 100%)!important",
                    "left-arrow": "",
                    onClickLeft: u[0] || (u[0] = (p) => n(f).go(-1)),
                  },
                  null,
                  8,
                  ["title"]
                ),
                e("div", Jl, [
                  e("div", Zl, t(d.$t("inviteFriendRecharge")), 1),
                  e("div", er, [
                    e("div", null, [
                      e("div", tr, t(d.$t("inviteTip1")), 1),
                      e("div", nr, t(d.$t("inviteTip2")), 1),
                      e("div", sr, t(d.$t("inviteTip3")), 1),
                      e("div", or, t(h.value), 1),
                    ]),
                  ]),
                  e("div", ar, [
                    e(
                      "div",
                      {
                        class: "rule",
                        onClick:
                          u[1] || (u[1] = (p) => b("InvitationBonus-Rule")),
                      },
                      t(d.$t("inviteRule")),
                      1
                    ),
                    e(
                      "div",
                      {
                        class: "record",
                        onClick:
                          u[2] || (u[2] = (p) => b("InvitationBonus-Record")),
                      },
                      t(d.$t("inviteRecord")),
                      1
                    ),
                  ]),
                ]),
                e("div", ir, [
                  (o(!0),
                  i(
                    G,
                    null,
                    W(
                      (_ = m.value) == null ? void 0 : _.taskList,
                      (p, k) => (
                        o(),
                        i("div", { key: k, class: "bonus-items" }, [
                          e(
                            "div",
                            { class: X(["head", { isFinshed: p.isFinshed }]) },
                            [
                              e("div", lr, [
                                x(t(d.$t("award")) + " ", 1),
                                e("div", null, t(k + 1), 1),
                              ]),
                              e("div", rr, t(n(D)(p.taskAmount)), 1),
                            ],
                            2
                          ),
                          e("div", cr, [
                            e("div", dr, t(d.$t("invitationMember")), 1),
                            e("div", ur, t(p.taskPeople), 1),
                          ]),
                          e("div", _r, [
                            e("div", vr, t(d.$t("rechargePerPerson")), 1),
                            e("div", pr, t(n(D)(p.rechargeAmount)), 1),
                          ]),
                          mr,
                          e("div", fr, [
                            e("div", null, [
                              e(
                                "div",
                                gr,
                                t(`${p.efficientPeople} / ${p.taskPeople}`),
                                1
                              ),
                              e("div", hr, t(d.$t("invitationMember")), 1),
                            ]),
                            e("div", null, [
                              e(
                                "div",
                                yr,
                                t(
                                  `${p.rechargePeople} / ${p.taskRechargePeople}`
                                ),
                                1
                              ),
                              e("div", $r, t(d.$t("rechargeNumber")), 1),
                            ]),
                          ]),
                          e(
                            "div",
                            {
                              class: X([
                                "btn",
                                { active: p.isFinshed && p.isReceive === 0 },
                              ]),
                              onClick: (S) => r(p),
                            },
                            t(v(p)),
                            11,
                            br
                          ),
                        ])
                      )
                    ),
                    128
                  )),
                ]),
              ],
              64
            )
          );
        }
      );
    },
  });
const kr = E(wr, [
    ["__scopeId", "data-v-b733e3c6"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/main/InvitationBonus/index.vue",
    ],
  ]),
  y1 = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: kr },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  Sr = { class: "languages" },
  Cr = q({
    __name: "index",
    setup(w) {
      const s = Q();
      return (f, m) => {
        const h = B("NavBar");
        return (
          o(),
          i("div", Sr, [
            a(
              h,
              {
                title: f.$t("selectLanguage"),
                "left-arrow": "",
                onClickLeft: m[0] || (m[0] = (l) => n(s).go(-1)),
              },
              null,
              8,
              ["title"]
            ),
            a(zn),
          ])
        );
      };
    },
  });
const Tr = E(Cr, [
    ["__scopeId", "data-v-99fcc2d2"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/main/Language/index.vue",
    ],
  ]),
  $1 = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: Tr },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  xr = { class: "Laundry-page" },
  Ar = { class: "laundry-page_container" },
  Nr = { class: "laundry-page_box" },
  Br = { class: "title" },
  Ir = { class: "lab" },
  Lr = { class: "number" },
  Pr = { class: "txt" },
  Rr = { class: "c-row" },
  Or = { class: "item" },
  Dr = { class: "tit" },
  Mr = { class: "num" },
  Vr = { class: "tit" },
  jr = { class: "num red" },
  Ur = { class: "item" },
  zr = { class: "tit" },
  Gr = { class: "num" },
  Er = { class: "tip" },
  qr = ["src"],
  Fr = { class: "laundry-page_list" },
  Wr = { class: "title" },
  Hr = { key: 0, class: "list" },
  Xr = { class: "header" },
  Yr = { class: "" },
  Kr = { class: "name" },
  Qr = { class: "time" },
  Jr = { class: "state" },
  Zr = { class: "body" },
  ec = { class: "left" },
  tc = { class: "imgBox" },
  nc = ["src"],
  sc = { class: "right" },
  oc = { class: "red" },
  ac = { class: "orange" },
  ic = { alt: "" },
  lc = { class: "Laundry-Con" },
  rc = { class: "Laundry-Con_tip" },
  cc = { class: "Laundry-Con_txt" },
  dc = { class: "number" },
  uc = q({
    __name: "index",
    setup(w) {
      const { t: s } = le(),
        f = Q(),
        m = Xe(),
        h = be(() => m.getIsShowAppHandCodeWashingSwitch),
        l = y(null),
        c = y(0),
        r = (A) => {
          let C = me.gameTabList[c.value].codeType;
          if (C === k.codeType) return !1;
          (k.codeType = C), T();
        },
        v = y(!1),
        b = y(0),
        d = async () => {
          var C, M;
          if (p.codeWashAmount < 100) return;
          const A = await Y(rn(k));
          ((C = A == null ? void 0 : A.data) == null
            ? void 0
            : C.rebateAmount) > 0 &&
            ((b.value =
              (M = A == null ? void 0 : A.data) == null
                ? void 0
                : M.rebateAmount),
            T(),
            (v.value = !0));
        },
        u = () => {
          v.value = !1;
        },
        g = () => {
          f.push({ name: "Laundry-LaundryRule" });
        },
        _ = () => {
          f.push({ name: "Laundry-LaundryRecord" });
        },
        p = ge({
          codeWashAmount: 0,
          dayRebate: 0,
          totalRebate: 0,
          washRate: "",
          washList: [],
        }),
        k = ge({ codeType: -1 });
      function S(A) {
        let C = "";
        return (
          me.gameTabList.map((M) => {
            M.codeType == A && (C = M.name);
          }),
          C
        );
      }
      async function T() {
        const A = await Y(ln(k));
        A &&
          ((p.codeWashAmount = A.data.codeWashAmount),
          (p.dayRebate = A.data.dayRebate),
          (p.totalRebate = A.data.totalRebate),
          (p.washRate = A.data.washRate),
          (p.washList = A.data.washList));
      }
      return (
        de(() => {
          me.gameTabList, m.getHomeSetting(), T();
        }),
        (A, C) => {
          const M = B("NavBar"),
            I = B("svg-icon"),
            R = B("van-sticky"),
            J = B("van-button"),
            j = ve("throttle-click"),
            K = ve("lazy");
          return (
            o(),
            i("div", xr, [
              a(
                M,
                {
                  title: n(s)("laundry"),
                  "left-arrow": "",
                  onClickLeft: C[0] || (C[0] = (F) => n(f).go(-1)),
                },
                null,
                8,
                ["title"]
              ),
              a(
                R,
                {
                  "offset-top": 46,
                  container: l.value,
                  class: "bet-container-sticky",
                },
                {
                  default: z(() => [
                    e("div", null, [
                      a(
                        ct,
                        {
                          list: n(me).gameTabList,
                          active: c.value,
                          "onUpdate:active":
                            C[1] || (C[1] = (F) => (c.value = F)),
                          tabClassName: "tabs",
                          onOnClickTab: r,
                          activeClassName: "tab_active",
                          ref: "tabRefs",
                          tabItemClassName: "funtab_item",
                        },
                        {
                          default: z(({ item: F, index: H }) => [
                            e(
                              "div",
                              {
                                class: X([
                                  "tab_item",
                                  { tab_active: H === c.value },
                                ]),
                              },
                              [
                                a(I, { name: F.img }, null, 8, ["name"]),
                                e("span", null, t(F.name), 1),
                              ],
                              2
                            ),
                          ]),
                          _: 1,
                        },
                        8,
                        ["list", "active"]
                      ),
                    ]),
                  ]),
                  _: 1,
                },
                8,
                ["container"]
              ),
              N(" 可洗码量 "),
              e("div", Ar, [
                e("div", Nr, [
                  e(
                    "div",
                    Br,
                    t(n(me).gameTabList[c.value].name) +
                      "-" +
                      t(n(s)("washableSize")),
                    1
                  ),
                  e("div", Ir, [
                    a(I, { name: "rebateRealTime" }),
                    x(" " + t(n(s)("laundryTxt")), 1),
                  ]),
                  e("div", Lr, [
                    a(I, { name: "rebate" }),
                    x(" " + t(p.codeWashAmount.toFixed(2) || 0), 1),
                  ]),
                  e("div", Pr, t(n(s)("laundryTxt1")), 1),
                  e("div", Rr, [
                    e("div", Or, [
                      O(
                        e(
                          "div",
                          null,
                          [
                            e("p", Dr, t(n(s)("rebateToday")), 1),
                            e("span", Mr, t(p.dayRebate || 0), 1),
                          ],
                          512
                        ),
                        [[oe, c.value == 0]]
                      ),
                      O(
                        e(
                          "div",
                          null,
                          [
                            e("p", Vr, t(n(s)("laundryRate")), 1),
                            e("span", jr, t(p.washRate || 0) + "%", 1),
                          ],
                          512
                        ),
                        [[oe, c.value != 0]]
                      ),
                    ]),
                    e("div", Ur, [
                      e("p", zr, t(n(s)("totalRebate")), 1),
                      e("span", Gr, t(p.totalRebate || 0), 1),
                    ]),
                  ]),
                  e("div", Er, t(n(s)("laundryTxt2")), 1),
                  h.value
                    ? O(
                        (o(),
                        i(
                          "button",
                          {
                            key: 0,
                            class: X(
                              p.codeWashAmount >= 100 ? "btn active" : "btn"
                            ),
                          },
                          [x(t(n(s)("codeWashing")), 1)],
                          2
                        )),
                        [[j, { handler: d, wait: 2e3 }]]
                      )
                    : N("v-if", !0),
                  O(
                    e(
                      "p",
                      { class: "rule", onClick: g },
                      [
                        x(t(n(s)("understandRules")), 1),
                        e(
                          "img",
                          {
                            class: "rule-img",
                            src: n(ne)("main", "ruleicon"),
                            alt: "",
                          },
                          null,
                          8,
                          qr
                        ),
                      ],
                      512
                    ),
                    [[oe, !1]]
                  ),
                ]),
                N(" 洗码记录 "),
                e("div", Fr, [
                  e("div", Wr, t(n(s)("laundryRed")), 1),
                  p.washList
                    ? (o(),
                      i("div", Hr, [
                        (o(!0),
                        i(
                          G,
                          null,
                          W(
                            p.washList || [],
                            (F, H) => (
                              o(),
                              i("div", { class: "item", key: H }, [
                                e("div", Xr, [
                                  e("div", Yr, [
                                    e("p", Kr, t(S(F.codeType)), 1),
                                    e("span", Qr, t(F.addTime), 1),
                                  ]),
                                  e("div", Jr, t(n(s)("laundrySuccess")), 1),
                                ]),
                                e("div", Zr, [
                                  e("div", ec, [
                                    e("div", tc, [
                                      e(
                                        "img",
                                        {
                                          class: "img",
                                          src: n(ne)("main", "gameStatsSteps"),
                                          alt: "",
                                        },
                                        null,
                                        8,
                                        nc
                                      ),
                                    ]),
                                    e("div", null, [
                                      e("p", null, t(n(s)("laundryAmount")), 1),
                                      e("p", null, t(n(s)("laundryRate")), 1),
                                      e("p", null, t(n(s)("rebateAmount")), 1),
                                    ]),
                                  ]),
                                  e("div", sc, [
                                    e("p", null, t(F.washVolume), 1),
                                    e("p", oc, t(F.washRate) + "%", 1),
                                    e("p", ac, t(F.rebateAmount), 1),
                                  ]),
                                ]),
                              ])
                            )
                          ),
                          128
                        )),
                      ]))
                    : N("v-if", !0),
                  O(
                    (o(),
                    he(
                      J,
                      {
                        class: "all-record",
                        plain: "",
                        block: "",
                        round: "",
                        type: "primary",
                      },
                      { default: z(() => [x(t(n(s)("allRecords")), 1)]), _: 1 }
                    )),
                    [[j, { handler: _, wait: 2e3 }]]
                  ),
                ]),
              ]),
              a(
                Re,
                {
                  show: v.value,
                  "onUpdate:show": C[2] || (C[2] = (F) => (v.value = F)),
                  onConfirm: u,
                  "show-cancel-btn": !1,
                  confirmText: n(s)("confirm"),
                  title: `${n(me).gameTabList[c.value].name}-${n(s)(
                    "laundryAmount"
                  )}`,
                },
                {
                  header: z(() => [
                    O(e("img", ic, null, 512), [
                      [K, n(ne)("public", "succeed")],
                    ]),
                  ]),
                  content: z(() => [
                    e("div", lc, [
                      e("div", rc, t(n(s)("codeWashingSuccess")), 1),
                      e("div", cc, [
                        x(t(n(s)("rebateAmount")) + ":", 1),
                        e("span", dc, t(b.value.toFixed(2)), 1),
                      ]),
                    ]),
                  ]),
                  _: 1,
                },
                8,
                ["show", "confirmText", "title"]
              ),
            ])
          );
        }
      );
    },
  });
const _c = E(uc, [
    ["__scopeId", "data-v-cdf0e578"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/main/Laundry/index.vue",
    ],
  ]),
  b1 = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: _c },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  we = (w) => (Se("data-v-15181d0c"), (w = w()), Ce(), w),
  vc = { class: "coins-container" },
  pc = { class: "coins-container-header" },
  mc = { class: "imgBanner", alt: "" },
  fc = ["src"],
  gc = we(() =>
    e(
      "div",
      { class: "tip" },
      [e("div", null, "我的金币"), e("div", null, "88.888.8889")],
      -1
    )
  ),
  hc = { class: "coins-container-content" },
  yc = we(() =>
    e(
      "div",
      { class: "coins-container-content-desc" },
      [
        e("h2", null, [
          x("目前金币与"),
          e("span", null, "USDT(TRC20)"),
          x("的兑换比率为"),
        ]),
        e("h3", null, [
          e("span", null, "1"),
          x("金币="),
          e("span", null, "1"),
          x("USDT(TRC20)"),
        ]),
      ],
      -1
    )
  ),
  $c = { class: "coins-container-content-vipcard" },
  bc = { class: "coins-container-content-vipcard-title" },
  wc = { alt: "" },
  kc = we(() => e("h1", null, "VIP券兑换", -1)),
  Sc = we(() => e("span", null, "对不起！您的VIP券不足。", -1)),
  Cc = we(() => e("p", null, "兑换", -1)),
  Tc = { alt: "" },
  xc = we(() => e("span", null, "8888.88", -1)),
  Ac = { class: "coins-container-content-vipcard-coin" },
  Nc = { alt: "" },
  Bc = we(() =>
    e(
      "button",
      { class: "gainCoins" },
      [x("获取"), e("span", null, "金币")],
      -1
    )
  ),
  Ic = { class: "coins-container-content-recordcard" },
  Lc = { class: "coins-container-content-recordcard-title" },
  Pc = { alt: "" },
  Rc = we(() => e("h1", { class: "ar-1px-b" }, "兑换记录", -1)),
  Oc = { class: "coins-container-content-recordcard-items" },
  Dc = { class: "ar-1px-b" },
  Mc = { alt: "" },
  Vc = { alt: "" },
  jc = { alt: "" },
  Uc = we(() => e("span", null, "888", -1)),
  zc = { class: "succeed" },
  Gc = we(() =>
    e("div", { class: "van-dialog__content-title" }, "兑换成功", -1)
  ),
  Ec = { class: "van-dialog__content-note" },
  qc = we(() => e("h1", null, "获得", -1)),
  Fc = { alt: "" },
  Wc = we(() => e("span", null, "8888.88", -1)),
  Hc = q({
    __name: "index",
    setup(w) {
      const s = Q();
      y();
      const f = y(!1);
      let m = y("");
      function h() {
        m.value = "";
      }
      async function l() {
        f.value = !0;
      }
      async function c() {
        f.value = !1;
      }
      de(() => {});
      const r = [
          { num: 100, title: "金币" },
          { num: 100, title: "金币" },
          { num: 100, title: "金币" },
          { num: 100, title: "金币" },
          { num: 100, title: "金币" },
          { num: 100, title: "金币" },
        ],
        v = [
          { name: "VND", date: "2022-12-12", num: 888 },
          { name: "VND", date: "2022-12-12", num: 888 },
          { name: "VND", date: "2022-12-12", num: 888 },
          { name: "VND", date: "2022-12-12", num: 888 },
          { name: "VND", date: "2022-12-12", num: 888 },
        ];
      return (b, d) => {
        const u = B("NavBar"),
          g = B("van-dialog"),
          _ = ve("lazy");
        return (
          o(),
          i("div", vc, [
            a(u, {
              title: "金币",
              "left-arrow": "",
              onClickLeft: d[0] || (d[0] = (p) => n(s).go(-1)),
            }),
            e("div", pc, [
              O(e("img", mc, null, 512), [[_, n(ne)("main", "MyCoinsBanner")]]),
              e(
                "img",
                { src: n(ne)("main", "mycoins_bg"), class: "bg2" },
                null,
                8,
                fc
              ),
              gc,
            ]),
            e("div", hc, [
              yc,
              e("div", $c, [
                e("div", bc, [
                  O(e("img", wc, null, 512), [
                    [_, n(ne)("main", "privacyIcon")],
                  ]),
                  kc,
                ]),
                e("h1", null, [
                  O(
                    e(
                      "input",
                      {
                        type: "number",
                        "onUpdate:modelValue":
                          d[1] ||
                          (d[1] = (p) => (Ve(m) ? (m.value = p) : (m = p))),
                        placeholder: "兑换数量",
                      },
                      null,
                      512
                    ),
                    [[ze, n(m)]]
                  ),
                  Sc,
                  O(
                    e(
                      "img",
                      {
                        class: "clearImg",
                        type: "number",
                        onClick: h,
                        alt: "",
                      },
                      null,
                      512
                    ),
                    [[_, n(ne)("main", "clearIcon")]]
                  ),
                ]),
                e("h2", null, [
                  Cc,
                  e("div", null, [
                    O(e("img", Tc, null, 512), [
                      [_, n(ne)("main", "vaultSmallIcon")],
                    ]),
                    xc,
                  ]),
                ]),
                e("div", Ac, [
                  (o(),
                  i(
                    G,
                    null,
                    W(r, (p) =>
                      e("div", null, [
                        e("h1", null, [
                          O(e("img", Nc, null, 512), [
                            [_, n(ne)("main", "myCoin")],
                          ]),
                          e("span", null, t(p.num), 1),
                        ]),
                        e("p", null, t(p.title), 1),
                      ])
                    ),
                    64
                  )),
                ]),
              ]),
              e("div", { class: "coins-container-content-btn" }, [
                e("button", { class: "redeem", onClick: l }, "兑换"),
                Bc,
              ]),
              e("div", Ic, [
                e("div", Lc, [
                  O(e("img", Pc, null, 512), [
                    [_, n(ne)("main", "privacyIcon")],
                  ]),
                  Rc,
                ]),
                (o(),
                i(
                  G,
                  null,
                  W(v, (p) =>
                    e("div", Oc, [
                      e("h1", null, [
                        x(" 金币兑换"),
                        e("span", null, t(p.name), 1),
                      ]),
                      e("p", null, t(p.date), 1),
                      e("div", Dc, [
                        e("h2", null, [
                          O(e("img", Mc, null, 512), [
                            [_, n(ne)("main", "myCoin")],
                          ]),
                          e("span", null, t(p.num), 1),
                        ]),
                        O(e("img", Vc, null, 512), [
                          [_, n(ne)("main", "exchangeIcon")],
                        ]),
                        e("h2", null, [
                          O(e("img", jc, null, 512), [
                            [_, n(ne)("main", "vaultSmallIcon")],
                          ]),
                          Uc,
                        ]),
                      ]),
                    ])
                  ),
                  64
                )),
              ]),
            ]),
            a(
              g,
              {
                show: f.value,
                "onUpdate:show": d[2] || (d[2] = (p) => (f.value = p)),
                "show-confirm-button": !1,
                "z-index": "3100",
              },
              {
                default: z(() => [
                  O(e("img", zc, null, 512), [[_, n(ne)("public", "succeed")]]),
                  Gc,
                  e("div", Ec, [
                    e("div", null, [
                      qc,
                      e("h2", null, [
                        O(e("img", Fc, null, 512), [
                          [_, n(ne)("main", "vaultSmallIcon")],
                        ]),
                        Wc,
                      ]),
                    ]),
                  ]),
                  e(
                    "div",
                    { class: "van-dialog__content-btn", onClick: c },
                    "确认"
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
const Xc = E(Hc, [
    ["__scopeId", "data-v-15181d0c"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/main/MyCoins/index.vue",
    ],
  ]),
  w1 = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: Xc },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  Yc = { class: "myCps" },
  Kc = { class: "head" },
  Qc = { class: "time" },
  Jc = { class: "foot" },
  Zc = { class: "amount" },
  ed = q({
    __name: "index",
    setup(w) {
      const s = Q(),
        f = y([]);
      function m(h) {
        s.push({
          name: "Championship-ChampionshipDetail",
          query: { championId: h },
        });
      }
      return (h, l) => {
        const c = B("NavBar");
        return (
          o(),
          i("div", Yc, [
            a(
              c,
              {
                title: h.$t("cpsTip6"),
                "left-arrow": "",
                onClickLeft: l[0] || (l[0] = () => n(s).back()),
              },
              null,
              8,
              ["title"]
            ),
            a(
              rt,
              {
                list: f.value,
                "onUpdate:list": l[1] || (l[1] = (r) => (f.value = r)),
                api: n(dn),
                distance: 100,
                ref: "listRef",
                "is-auto-load": !0,
              },
              {
                content: z(() => [
                  (o(!0),
                  i(
                    G,
                    null,
                    W(
                      f.value,
                      (r) => (
                        o(),
                        he(
                          cn,
                          {
                            itemD: r,
                            key: r == null ? void 0 : r.id,
                            onClick: (v) => m(r.id),
                          },
                          {
                            content: z(() => [
                              e("div", Kc, [
                                e("h1", null, t(h.$t("cpsTip7")), 1),
                                e("div", Qc, [
                                  e("span", null, t(r.ranking), 1),
                                ]),
                              ]),
                              e("div", Jc, [
                                e("h1", null, t(h.$t("winTips5")), 1),
                                e(
                                  "div",
                                  Zc,
                                  t(
                                    n(D)((r == null ? void 0 : r.sumBonus) || 0)
                                  ),
                                  1
                                ),
                              ]),
                            ]),
                            footer: z(() => [
                              e(
                                "div",
                                { class: X(["state", `state${r.bonusState}`]) },
                                t(
                                  r.bonusState == 1
                                    ? h.$t("cpsTip23")
                                    : h.$t("cpsTip24")
                                ),
                                3
                              ),
                            ]),
                            _: 2,
                          },
                          1032,
                          ["itemD", "onClick"]
                        )
                      )
                    ),
                    128
                  )),
                ]),
                _: 1,
              },
              8,
              ["list", "api"]
            ),
          ])
        );
      };
    },
  });
const td = E(ed, [
    ["__scopeId", "data-v-e9e147fc"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/main/MyCps/index.vue",
    ],
  ]),
  k1 = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: td },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  nd = { class: "notification-container" },
  sd = { class: "notification-container-content-title" },
  od = { class: "notification-container-content-desc" },
  ad = q({
    __name: "index",
    setup(w) {
      const s = Q(),
        f = y({ list: [], pageNo: 0, totalPage: 0, totalCount: 0 }),
        m = y();
      return (h, l) => {
        const c = B("NavBar"),
          r = B("svg-icon");
        return (
          o(),
          i("div", nd, [
            a(
              c,
              {
                title: h.$t("notification"),
                "left-arrow": "",
                onClickLeft: l[0] || (l[0] = (v) => n(s).go(-1)),
              },
              null,
              8,
              ["title"]
            ),
            a(
              He,
              {
                class: "sysMessage__container-msgWrapper",
                list: f.value.list,
                "onUpdate:list": l[1] || (l[1] = (v) => (f.value.list = v)),
                "page-query": {},
                isAutoLoad: !0,
                api: n(un),
                distance: 250,
                ref_key: "listRef",
                ref: m,
              },
              {
                content: z(() => [
                  (o(!0),
                  i(
                    G,
                    null,
                    W(
                      f.value.list,
                      (v) => (
                        o(),
                        i(
                          "div",
                          {
                            class: "notification-container-content",
                            key: v.title,
                          },
                          [
                            e("div", sd, [
                              a(r, { name: "notificationIcon" }),
                              e("span", null, t(v.title), 1),
                            ]),
                            e("div", od, t(v.siteMessage), 1),
                            e("h5", null, t(v.addtime), 1),
                          ]
                        )
                      )
                    ),
                    128
                  )),
                ]),
                _: 1,
              },
              8,
              ["list", "api"]
            ),
          ])
        );
      };
    },
  });
const id = E(ad, [
    ["__scopeId", "data-v-00f99608"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/main/Notification/index.vue",
    ],
  ]),
  S1 = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: id },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  ld = {};
function rd(w, s) {
  return o(), i("div");
}
const cd = E(ld, [
    ["render", rd],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/main/PointDetail/index.vue",
    ],
  ]),
  C1 = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: cd },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  dd = { class: "redeem-container" },
  ud = { class: "redeem-container-header" },
  _d = { class: "redeem-container-header-belly" },
  vd = { alt: "" },
  pd = { class: "redeem-container-content" },
  md = { class: "redeem-container-receive" },
  fd = ["placeholder"],
  gd = { key: 0 },
  hd = { class: "redeem-container-record" },
  yd = { class: "redeem-container-record-title" },
  $d = { class: "redeem-container-record-itemsBox" },
  bd = { class: "redeem-container-record-item ar-1px-b" },
  wd = { class: "redeem-container-record-item-left" },
  kd = { class: "redeem-container-record-item-right" },
  Sd = ["src"],
  Cd = q({
    __name: "index",
    setup(w) {
      const { t: s } = le(),
        f = y(!1),
        m = Q(),
        h = _t(),
        l = y(h.query.hbcode || ""),
        c = y(!0),
        r = ge({ pageSize: 10, pageNo: 1, startDate: null, endDate: null }),
        v = y({ list: [], pageNo: 0, totalPage: 0, totalCount: 0 }),
        b = async () => {
          if (l.value.trim() === "") {
            await Fe({ message: s("tipPlsEnterCode") });
            return;
          }
          const u = await _n({ giftCode: l.value });
          if (u.code === 0) {
            Te(s("redeemDialogDesc1")), (l.value = ""), await d();
            return;
          }
          u.msgCode === 1007
            ? await Fe({ message: s("code1007") })
            : u.msgCode === 235
            ? await Fe({ message: s("code235") })
            : _e({
                message:
                  `Error: ${u.msgCode ? u.msgCode : ""} 
 ` + u.msg,
                wordBreak: "break-word",
              });
        },
        d = async () => {
          const u = await Y(dt(r));
          u && (v.value.list = u == null ? void 0 : u.data.list);
        };
      return (u, g) => {
        const _ = B("NavBar"),
          p = B("svg-icon"),
          k = ve("lazy");
        return (
          o(),
          i("div", dd, [
            e("div", ud, [
              a(
                _,
                {
                  title: u.$t("gift"),
                  "left-arrow": "",
                  onClickLeft: g[0] || (g[0] = (S) => n(m).go(-1)),
                },
                null,
                8,
                ["title"]
              ),
              e("div", _d, [
                O(e("img", vd, null, 512), [[k, n(fe)("main", "gift")]]),
              ]),
            ]),
            e("div", pd, [
              e("div", md, [
                e("p", null, t(u.$t("tipHelloVIP")), 1),
                e("p", null, t(u.$t("tipWepreparedGift4u")), 1),
                e("h4", null, t(u.$t("tipPlsEnterRedeemCode")), 1),
                O(
                  e(
                    "input",
                    {
                      type: "text",
                      "auto-complete": "new-password",
                      autocomplete: "off",
                      placeholder: u.$t("tipPlsEnterCode"),
                      "onUpdate:modelValue":
                        g[1] || (g[1] = (S) => (l.value = S)),
                    },
                    null,
                    8,
                    fd
                  ),
                  [[ze, l.value]]
                ),
                f.value
                  ? (o(), i("h5", gd, t(u.$t("tipPlsBindBankcard")), 1))
                  : N("v-if", !0),
                e(
                  "button",
                  { onClick: g[2] || (g[2] = (S) => b()) },
                  t(u.$t("receive")),
                  1
                ),
              ]),
              e("div", hd, [
                e("div", yd, [
                  a(p, { name: "giftHistory" }),
                  N(` <img :src="getIcons('main', 'gRecord')" /> `),
                  e("span", null, t(u.$t("record")), 1),
                ]),
                e("div", $d, [
                  a(
                    He,
                    {
                      list: v.value.list,
                      "onUpdate:list":
                        g[3] || (g[3] = (S) => (v.value.list = S)),
                      "page-query": r,
                      "onUpdate:pageQuery": g[4] || (g[4] = (S) => (r = S)),
                      api: n(dt),
                      distance: 20,
                      isAutoLoad: c.value,
                    },
                    {
                      content: z(() => [
                        (o(!0),
                        i(
                          G,
                          null,
                          W(
                            v.value.list,
                            (S) => (
                              o(),
                              i(
                                "div",
                                {
                                  class: "redeem-container-record-items",
                                  key: S.reserved,
                                },
                                [
                                  e("div", bd, [
                                    e("div", wd, [
                                      e(
                                        "h5",
                                        null,
                                        t(u.$t("receiveSuccess")),
                                        1
                                      ),
                                      e("span", null, t(S.addTime), 1),
                                    ]),
                                    e("div", kd, [
                                      e(
                                        "img",
                                        { src: n(ne)("main", "gold") },
                                        null,
                                        8,
                                        Sd
                                      ),
                                      e("span", null, t(S.amount), 1),
                                    ]),
                                  ]),
                                ]
                              )
                            )
                          ),
                          128
                        )),
                      ]),
                      _: 1,
                    },
                    8,
                    ["list", "page-query", "api", "isAutoLoad"]
                  ),
                ]),
              ]),
            ]),
          ])
        );
      };
    },
  });
const Td = E(Cd, [
    ["__scopeId", "data-v-695ca243"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/main/RedeemGift/index.vue",
    ],
  ]),
  T1 = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: Td },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  xd = (w) => (Se("data-v-6af1b9df"), (w = w()), Ce(), w),
  Ad = { class: "content setting-wrapper" },
  Nd = { class: "setting-items-wrapper" },
  Bd = { class: "content-sub_title" },
  Id = { class: "phone_container" },
  Ld = { class: "phone_container-item-left" },
  Pd = { class: "icon" },
  Rd = { class: "phone_container-item-right" },
  Od = { class: "setting_container" },
  Dd = { key: 0, class: "phone_container-item-left" },
  Md = ["src"],
  Vd = { key: 1, class: "phone_container-item-left" },
  jd = ["src"],
  Ud = { key: 2, class: "phone_container-item-right" },
  zd = { key: 3, class: "phone_container-item-right" },
  Gd = { key: 0, class: "phoneright" },
  Ed = { key: 1, class: "phoneright" },
  qd = { key: 0, class: "phone_container-item-left" },
  Fd = { class: "icon email" },
  Wd = { key: 1, class: "phone_container-item-left" },
  Hd = { class: "icon email" },
  Xd = { key: 2, class: "phone_container-item-right" },
  Yd = { key: 0, class: "emailright" },
  Kd = { key: 1, class: "emailright" },
  Qd = { key: 3, class: "phone_container-item-right" },
  Jd = { class: "icon" },
  Zd = { key: 0, class: "green" },
  eu = { key: 1 },
  tu = { class: "setting_container_item" },
  nu = { class: "icon" },
  su = xd(() => e("h5", null, "1.0.9", -1)),
  ou = ["src"],
  au = { class: "setting-records-modal" },
  iu = { class: "idlockTip" },
  lu = q({
    __name: "index",
    setup(w) {
      const { t: s } = le(),
        f = Dt(vn, 500),
        m = Q(),
        h = Le(),
        l = ke();
      h.getUserInfo({ signature: l.token });
      const c = l.getUserInfo,
        r = y(!1);
      function v() {
        localStorage.setItem("toPath", "ResetPassword"),
          m.push({ name: "SettingCenter-LoginPassword" });
      }
      const b = be(() => {
          var C;
          return (C = c == null ? void 0 : c.verifyMethods) == null
            ? void 0
            : C.email;
        }),
        d = be(() => {
          var C;
          return (C = c == null ? void 0 : c.verifyMethods) == null
            ? void 0
            : C.mobile;
        }),
        u = !!c.googleVerify,
        g = y(!1),
        _ = () => {
          c.googleVerify === 1
            ? (g.value = !0)
            : m.push({ name: "GoogleVerify" });
        },
        p = (C) => {
          k(C);
        },
        k = async (C) => {
          var I, R;
          const M = await Y($t({ verifyCode: C, verifyType: 3 }));
          (I = M == null ? void 0 : M.data) != null &&
            I.secret &&
            m.push({
              name: "GoogleVerify-BindGoogle",
              query: {
                secret: (R = M.data) == null ? void 0 : R.secret,
                type: 1,
              },
            });
        },
        S = y(!1),
        T = () => {
          S.value = !0;
        },
        A = async () => {
          (await Y(pn())).code == 0 &&
            ((S.value = !1), Te(s("delete") + s("success")));
        };
      return (C, M) => {
        var K, F, H, V, ue, ce, re, se, ae, Z;
        const I = B("svg-icon"),
          R = B("van-icon"),
          J = B("van-button"),
          j = ve("haspermission");
        return (
          o(),
          i(
            G,
            null,
            [
              a(It, { userInfo: n(c) }, null, 8, ["userInfo"]),
              e("div", Ad, [
                e("div", Nd, [
                  e("div", Bd, [e("div", null, t(n(s)("securityInfo")), 1)]),
                  e("div", Id, [
                    e("div", { class: "phone_container-item", onClick: v }, [
                      e("div", Ld, [
                        e("figure", Pd, [a(I, { name: "editIcon" })]),
                        e("span", null, t(n(s)("loginPSW")), 1),
                      ]),
                      e("div", Rd, [
                        e("span", null, t(n(s)("edit")), 1),
                        a(R, { name: "arrow", color: "#888" }),
                      ]),
                    ]),
                  ]),
                  e("div", Od, [
                    ((K = n(c)) == null ? void 0 : K.regType) == 2
                      ? (o(),
                        i(
                          "div",
                          {
                            key: 0,
                            class:
                              "phone_container-item setting_container_item ar-1px-b",
                            onClick:
                              M[0] ||
                              (M[0] = (ie) =>
                                n(m).push({
                                  name: "SettingCenter-UpdatePhone",
                                })),
                          },
                          [
                            d.value == ""
                              ? (o(),
                                i("div", Dd, [
                                  e(
                                    "img",
                                    { src: n(ne)("main", "editPhoneIcon") },
                                    null,
                                    8,
                                    Md
                                  ),
                                  e("span", null, t(n(s)("bindPhone")), 1),
                                ]))
                              : N("v-if", !0),
                            d.value != ""
                              ? (o(),
                                i("div", Vd, [
                                  e(
                                    "img",
                                    { src: n(ne)("main", "editPhoneIcon") },
                                    null,
                                    8,
                                    jd
                                  ),
                                  e("span", null, t(n(s)("changephone")), 1),
                                ]))
                              : N("v-if", !0),
                            d.value != ""
                              ? (o(),
                                i("div", Ud, [
                                  e(
                                    "span",
                                    null,
                                    t(
                                      n(bt)(
                                        (H =
                                          (F = n(c)) == null
                                            ? void 0
                                            : F.verifyMethods) == null
                                          ? void 0
                                          : H.mobile
                                      )
                                    ),
                                    1
                                  ),
                                  a(R, { name: "arrow", color: "#888" }),
                                ]))
                              : N("v-if", !0),
                            d.value == ""
                              ? (o(),
                                i("div", zd, [
                                  ((V = n(c)) == null ? void 0 : V.bindReward) >
                                  0
                                    ? (o(),
                                      i("div", Gd, [
                                        e("div", null, t(n(s)("award")), 1),
                                        e(
                                          "div",
                                          null,
                                          t(
                                            n(D)(
                                              (ue = n(c)) == null
                                                ? void 0
                                                : ue.bindReward
                                            )
                                          ),
                                          1
                                        ),
                                      ]))
                                    : (o(),
                                      i("div", Ed, [
                                        e("div", null, t(n(s)("tobind")), 1),
                                      ])),
                                  a(R, { name: "arrow", color: "#888" }),
                                ]))
                              : N("v-if", !0),
                          ]
                        ))
                      : N("v-if", !0),
                    ((ce = n(c)) == null ? void 0 : ce.regType) == 1
                      ? (o(),
                        i(
                          "div",
                          {
                            key: 1,
                            class:
                              "phone_container-item setting_container_item",
                            onClick:
                              M[1] ||
                              (M[1] = (ie) =>
                                n(m).push({ name: "SettingCenter-BindEmail" })),
                          },
                          [
                            b.value == ""
                              ? (o(),
                                i("div", qd, [
                                  e("figure", Fd, [
                                    a(I, { name: "messageIcon" }),
                                  ]),
                                  e("span", null, t(n(s)("bindEmail")), 1),
                                ]))
                              : N("v-if", !0),
                            b.value != ""
                              ? (o(),
                                i("div", Wd, [
                                  e("figure", Hd, [a(I, { name: "email" })]),
                                  e("span", null, t(n(s)("email")), 1),
                                ]))
                              : N("v-if", !0),
                            b.value == ""
                              ? (o(),
                                i("div", Xd, [
                                  ((re = n(c)) == null
                                    ? void 0
                                    : re.bindReward) > 0
                                    ? (o(),
                                      i("div", Yd, [
                                        e("div", null, t(n(s)("award")), 1),
                                        e(
                                          "div",
                                          null,
                                          t(
                                            n(D)(
                                              (se = n(c)) == null
                                                ? void 0
                                                : se.bindReward
                                            )
                                          ),
                                          1
                                        ),
                                      ]))
                                    : (o(),
                                      i("div", Kd, [
                                        e("div", null, t(n(s)("tobind")), 1),
                                      ])),
                                  a(R, { name: "arrow", color: "#888" }),
                                ]))
                              : N("v-if", !0),
                            b.value != ""
                              ? (o(),
                                i("div", Qd, [
                                  e(
                                    "span",
                                    null,
                                    t(
                                      n(wt)(
                                        (Z =
                                          (ae = n(c)) == null
                                            ? void 0
                                            : ae.verifyMethods) == null
                                          ? void 0
                                          : Z.email
                                      )
                                    ),
                                    1
                                  ),
                                  a(R, { name: "arrow", color: "#888" }),
                                ]))
                              : N("v-if", !0),
                          ]
                        ))
                      : N("v-if", !0),
                    O(
                      e(
                        "div",
                        { class: "setting_container_item", onClick: _ },
                        [
                          e("div", null, [
                            e("figure", Jd, [a(I, { name: "googleIcon" })]),
                            e("span", null, t(n(s)("googleVerify")), 1),
                          ]),
                          e("div", null, [
                            n(u)
                              ? (o(), i("span", Zd, t(n(s)("turnedOn")), 1))
                              : (o(), i("span", eu, t(n(s)("unopened")), 1)),
                            a(R, { name: "arrow", color: "#888" }),
                          ]),
                        ],
                        512
                      ),
                      [[oe, n(c).isGoogle === "1"]]
                    ),
                    e("div", tu, [
                      e("div", null, [
                        e("figure", nu, [a(I, { name: "versionUpdateIcon" })]),
                        e("span", null, t(n(s)("updateNewVersion")), 1),
                      ]),
                      e("div", null, [
                        su,
                        a(R, { name: "arrow", color: "var(--text_color_L2)" }),
                      ]),
                    ]),
                  ]),
                  r.value
                    ? (o(),
                      he(
                        J,
                        {
                          key: 0,
                          class: "cg-default",
                          block: "",
                          round: "",
                          size: "large",
                          color: "var(--main_gradient-color2)",
                          onClick: n(f),
                        },
                        {
                          icon: z(() => [
                            e(
                              "img",
                              { src: n(ne)("main", "clear") },
                              null,
                              8,
                              ou
                            ),
                          ]),
                          default: z(() => [x(" " + t(n(s)("clearcache")), 1)]),
                          _: 1,
                        },
                        8,
                        ["onClick"]
                      ))
                    : N("v-if", !0),
                ]),
              ]),
              O(
                (o(),
                i("div", { class: "delAllRq", onClick: T }, [
                  x(t(n(s)("delAllBtn")), 1),
                ])),
                [[j, 19]]
              ),
              N(" 验证弹窗 "),
              a(
                xt,
                {
                  showPopup: g.value,
                  onOnConfirm: p,
                  onOnBack: M[2] || (M[2] = (ie) => (g.value = !1)),
                },
                null,
                8,
                ["showPopup"]
              ),
              e("div", au, [
                a(
                  Re,
                  {
                    show: S.value,
                    "onUpdate:show": M[4] || (M[4] = (ie) => (S.value = ie)),
                    "show-cancel-btn": !0,
                    title: n(s)("delAllTip1"),
                  },
                  {
                    content: z(() => [e("div", iu, t(n(s)("delAllTip2")), 1)]),
                    footer: z(() => [
                      e(
                        "div",
                        { class: "dialogBtn", onClick: A },
                        t(n(s)("confirmDelete")),
                        1
                      ),
                      e(
                        "div",
                        {
                          class: "dialogBtn",
                          onClick: M[3] || (M[3] = (ie) => (S.value = !1)),
                        },
                        t(n(s)("cancel")),
                        1
                      ),
                    ]),
                    _: 1,
                  },
                  8,
                  ["show", "title"]
                ),
              ]),
            ],
            64
          )
        );
      };
    },
  });
const ru = E(lu, [
    ["__scopeId", "data-v-6af1b9df"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/main/SettingCenter/index.vue",
    ],
  ]),
  x1 = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: ru },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  cu = { class: "TotalAssets__container" },
  du = { class: "TotalAssets__container-header" },
  uu = { class: "TotalAssets__container-header__left" },
  _u = { class: "TotalAssets__container-header__right" },
  vu = { class: "TotalAssets__container-main" },
  pu = { class: "TotalAssets__container-tip" },
  mu = { key: 0 },
  fu = q({
    __name: "index",
    props: {
      safeAmount: { type: String, default: "0" },
      income: { type: Number, default: 0 },
      isOpenNewSetting: { type: Boolean, default: !1 },
      maxSafeAmount: { type: String, default: "0" },
      willSafeEarnings: { type: String, default: "0" },
    },
    setup(w) {
      const s = w;
      return (f, m) => {
        const h = B("svg-icon");
        return (
          o(),
          i("div", cu, [
            e("div", du, [
              e("div", uu, [a(h, { name: "vault" })]),
              e("div", _u, [
                a(h, { name: "safeIcon" }),
                x(" " + t(f.$t("fundSafety")), 1),
              ]),
            ]),
            e("div", vu, t(n(D)(s.safeAmount || 0)), 1),
            e("div", pu, [
              x(t(f.$t("descTotalAssets")), 1),
              e(
                "span",
                null,
                t(
                  n(D)(
                    w.isOpenNewSetting
                      ? w.willSafeEarnings
                      : Number(w.safeAmount) * w.income
                  )
                ),
                1
              ),
            ]),
            w.isOpenNewSetting && Number(w.maxSafeAmount) > 0
              ? (o(),
                i(
                  "div",
                  mu,
                  t(f.$t("safeNewTip")) + " " + t(n(D)(w.maxSafeAmount)),
                  1
                ))
              : N("v-if", !0),
          ])
        );
      };
    },
  });
const gu = E(fu, [
    ["__scopeId", "data-v-d24f0506"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/components/Main/TotalAssets/index.vue",
    ],
  ]),
  hu = { class: "StrongBoxRecordCard__container" },
  yu = { class: "StrongBoxRecordCard__container-buttom" },
  $u = { class: "StrongBoxRecordCard__container-num" },
  bu = { class: "StrongBoxRecordCard__container-rale" },
  wu = { class: "StrongBoxRecordCard__container-rale" },
  ku = { class: "StrongBoxRecordCard__container-rale-num" },
  Su = { class: "StrongBoxRecordCard__container-last" },
  Cu = q({
    __name: "index",
    props: {
      detail: {
        type: Object,
        default: {
          Type: 18,
          DayShareRate: 0.1,
          Amount: 5e4,
          Earnings: 5e3,
          OrderNum: "20221115123456789",
          AddTime: "2022/08/24",
        },
      },
      isOpenNewSetting: { type: Boolean, default: !1 },
    },
    setup(w) {
      const s = w;
      return (f, m) => (
        o(),
        i("div", hu, [
          e(
            "div",
            {
              class: X([
                "StrongBoxRecordCard__container-first",
                { transferIn: s.detail.type == 18 },
              ]),
            },
            [
              e(
                "div",
                yu,
                t(
                  s.detail.type == 18 ? f.$t("transferIn") : f.$t("transferOut")
                ),
                1
              ),
              e(
                "div",
                $u,
                t(s.detail.type == 18 ? "+" : "-") + t(n(D)(s.detail.amount)),
                1
              ),
            ],
            2
          ),
          e("div", bu, [
            e(
              "span",
              null,
              t(w.isOpenNewSetting ? f.$t("dailyRate2") : f.$t("dailyRate")),
              1
            ),
            e(
              "span",
              null,
              t(
                w.isOpenNewSetting
                  ? (s.detail.dayShareRate / 48).toFixed(3)
                  : (s.detail.dayShareRate * 100).toFixed(2)
              ) + "%",
              1
            ),
          ]),
          e("div", wu, [
            e("span", null, t(f.$t("settlementIncome")), 1),
            e("span", ku, t(n(D)(s.detail.earnings)), 1),
          ]),
          e("div", Su, [
            e("span", null, t(s.detail.orderNum), 1),
            e("span", null, t(s.detail.addTime), 1),
          ]),
        ])
      );
    },
  });
const Lt = E(Cu, [
    ["__scopeId", "data-v-6cfd8c1d"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/components/Main/StrongBoxRecordCard/index.vue",
    ],
  ]),
  Tu = (w) => (Se("data-v-002ff529"), (w = w()), Ce(), w),
  xu = { class: "StrongBox__container" },
  Au = { class: "StrongBox__container-dailyRate" },
  Nu = { class: "StrongBox__container-income" },
  Bu = { class: "StrongBox__container-income-header" },
  Iu = { class: "StrongBox__container-income-header-left" },
  Lu = { class: "StrongBox__container-income-header-left-num" },
  Pu = { class: "StrongBox__container-income-header-left-text" },
  Ru = { class: "StrongBox__container-income-header-left-myrale" },
  Ou = { class: "StrongBox__container-income-header-right" },
  Du = { class: "StrongBox__container-income-header-right-num" },
  Mu = { class: "StrongBox__container-income-header-right-text" },
  Vu = { class: "StrongBox__container-income-buttom" },
  ju = { class: "StrongBox__container-income-tip" },
  Uu = { key: 0, class: "StrongBox__container-income-tip pl" },
  zu = ["src"],
  Gu = { class: "StrongBox__container-record" },
  Eu = { class: "tipText" },
  qu = { class: "popup__header" },
  Fu = { class: "popup__amount" },
  Wu = { class: "popup__container" },
  Hu = { key: 0, class: "popup__container-slider" },
  Xu = Tu(() =>
    e("div", { class: "popup__container-slider-button" }, null, -1)
  ),
  Yu = { class: "popup__container-slider-foot" },
  Ku = { class: "popup__container-numLine" },
  Qu = { class: "popup__container-numLine-num" },
  Ju = { class: "popup__container-numLine" },
  Zu = { class: "popup__container-numLine-num red" },
  e_ = { class: "popup__container-numLine" },
  t_ = { class: "popup__container-numLine-num" },
  n_ = { class: "popup__container-numLine" },
  s_ = { class: "popup__container-numLine-num red" },
  o_ = { class: "popup__header" },
  a_ = { class: "popup__amount" },
  i_ = { class: "popup__container" },
  l_ = { key: 0, class: "popup__container-errorTip" },
  r_ = { class: "popup__container-multiple" },
  c_ = ["onClick"],
  d_ = { class: "popup__container-numLine" },
  u_ = { class: "popup__container-numLine-num" },
  __ = { key: 1, class: "betTip" },
  v_ = { class: "popup__container-numLine" },
  p_ = { class: "popup__container-numLine-num red" },
  m_ = { class: "betTip" },
  f_ = q({
    __name: "index",
    setup(w) {
      const { t: s } = le(),
        f = Mt(() =>
          yn(
            () => import("./errorTip-98a46021.js"),
            [
              "assets/js/errorTip-98a46021.js",
              "assets/js/common.modules-808d772c.js",
              "assets/js/chunk.lottie-815c6f41.js",
              "assets/css/common-8abe0886.css",
              "assets/js/page-activity-13d9fcea.js",
              "assets/js/native/index-641666a6.js",
              "assets/js/en-0a38101b.js",
              "assets/css/page-activity-d32f0127.css",
            ]
          )
        ),
        m = Q(),
        h = y(!1),
        l = y(!1),
        c = y(!1),
        r = y(0),
        v = y(0),
        b = y("0"),
        d = y("0"),
        u = y("0"),
        g = y("0"),
        _ = y(0),
        p = y(1),
        k = y(0),
        S = y(0),
        T = y([]),
        A = y("0"),
        C = y({ balance: 0, dayShareRate: 0, safeEarnings: "0" }),
        M = y(0),
        I = y(0),
        R = y(0),
        J = y(-1),
        j = y(!1),
        K = [2, 5, 10, 50, 100, 200, 500, 1e3],
        F = y(2),
        H = be(() =>
          C.value.balance && _.value ? Math.floor(C.value.balance / _.value) : 0
        ),
        V = be(() => (H.value ? 1 : 0)),
        ue = async () => {
          const U = await Y(St());
          U &&
            ((r.value = U.data.dayShareRate || 0),
            (d.value = U.data.safeAmount || 0),
            (u.value = U.data.safeEarnings),
            (A.value = U.data.maxSafeAmount || 0),
            (g.value = U.data.safeTotalAmount),
            (_.value = U.data.shareAmount),
            (p.value = U.data.shareTime),
            (v.value = U.data.userDayShareRate || 0),
            (S.value = U.data.safeBoxCodeAmount || 0),
            (b.value = U.data.willSafeEarnings || 0),
            (j.value = U.data.isOpenNewSetting === "1"));
        },
        ce = async () => {
          const U = await Y(mn({ pageSize: 10, pageNo: 1 }));
          U && (T.value = U.data.list);
        },
        re = async () => {
          const U = await Y(fn());
          U && ((C.value = U.data), j.value || (I.value = V.value));
        },
        se = async () => {
          if (R.value < 1) {
            je(s("amountAvaliableInsufficient"));
            return;
          }
          (await Y($n({ amount: R.value }))) &&
            ((l.value = !1), je(s("code0")), await ue(), await ce());
        },
        ae = async () => {
          const U = await hn({ amount: F.value * _.value });
          U.code === 0
            ? (je(s("code0")), (c.value = !1), ue(), ce())
            : U.msgCode === 1008
            ? Fe({ message: s("code1008") })
            : _e({
                message:
                  `${U.msgCode ? U.msgCode : ""} 
 ` + U.msg,
                wordBreak: "break-word",
              });
        },
        Z = async () => {
          const U = await Y(gn());
          U &&
            ((M.value = Number(U.data.balance)),
            (k.value = U.data.amountOfCode));
        },
        ie = (U) => {
          (J.value = -1), U ? (R.value = parseInt(U) * _.value) : (R.value = 0);
        },
        pe = () => {
          F.value = Number(Math.floor(M.value / _.value));
        },
        ye = () => {
          I.value && se();
        };
      function Qe() {
        m.go(-1);
      }
      async function Je() {
        await re(), (h.value = !1), (l.value = !0);
      }
      const Ge = (U) => {
          m.push({ name: U, query: { isNew: j.value } });
        },
        L = (U) => {
          (I.value = Number(Math.floor(Number(d.value) / _.value)) || 0),
            Number(U) > 0 ? (re(), (l.value = !0)) : (h.value = !0);
        },
        te = () => {
          (c.value = !0), Z();
        };
      return (
        de(async () => {
          ue(), ce();
        }),
        (U, P) => {
          const xe = B("NavBar"),
            Ze = B("svg-icon"),
            Ee = B("van-field"),
            et = B("van-slider"),
            $ = B("van-popup"),
            Pe = ve("throttle-click");
          return (
            o(),
            i("div", xu, [
              a(
                xe,
                {
                  title: n(s)("vault"),
                  placeholder: !1,
                  "left-arrow": "",
                  onClickLeft: Qe,
                },
                null,
                8,
                ["title"]
              ),
              e("div", Au, [
                N(
                  " {{ $t('dailyRate1percent', [(dayShareRate && numFilter2(dayShareRate * 100, 3, 1)) + '%']) }} "
                ),
                x(
                  " " +
                    t(
                      n(s)("dailyRate1percent", [
                        j.value
                          ? n(Be)((r.value * 100) / 48, 3, 3) + "%"
                          : (r.value && n(Be)((r.value * 1e4) / 100, 2, 2)) +
                            "%",
                      ])
                    ),
                  1
                ),
              ]),
              a(
                gu,
                {
                  safeAmount: d.value,
                  maxSafeAmount: A.value,
                  isOpenNewSetting: j.value,
                  income: v.value || 0,
                  willSafeEarnings: b.value,
                },
                null,
                8,
                [
                  "safeAmount",
                  "maxSafeAmount",
                  "isOpenNewSetting",
                  "income",
                  "willSafeEarnings",
                ]
              ),
              e("div", Nu, [
                e("div", Bu, [
                  e("div", Iu, [
                    e("div", Lu, t(n(D)(u.value || 0)), 1),
                    e("div", Pu, t(n(s)("generatedRevenue")), 1),
                    e(
                      "div",
                      Ru,
                      t(
                        n(s)("tipMyrate1percent", [
                          j.value
                            ? n(Be)((r.value * 100) / 48, 3, 1) + "%"
                            : v.value
                            ? n(Be)((v.value * 1e4) / 100, 2, 1)
                            : 0,
                        ])
                      ),
                      1
                    ),
                  ]),
                  e("div", Ou, [
                    e("div", Du, t(n(D)(g.value || 0)), 1),
                    e("div", Mu, t(n(s)("cumulativeRevenue")), 1),
                  ]),
                ]),
                e("div", Vu, [
                  e(
                    "div",
                    { onClick: P[0] || (P[0] = (ee) => L(u.value)) },
                    t(n(s)("transferOut")),
                    1
                  ),
                  e("div", { onClick: te }, t(n(s)("transferIn")), 1),
                ]),
                e("div", ju, [
                  a(n(f), { class: "StrongBox__container-errorTip" }),
                  x(" " + t(n(s)("tipFundEnsuredNtransferOutfreely")), 1),
                ]),
                S.value
                  ? (o(), i("div", Uu, t(n(s)("safeT", [S.value])), 1))
                  : N("v-if", !0),
                e(
                  "div",
                  {
                    class: "StrongBox__container-income-godetail",
                    onClick:
                      P[1] || (P[1] = (ee) => Ge("StrongBox-StrongBoxAbout")),
                  },
                  [
                    x(t(n(s)("learnAboutVault")) + " ", 1),
                    e(
                      "img",
                      { src: n(fe)("main", "nextIcon"), alt: "" },
                      null,
                      8,
                      zu
                    ),
                  ]
                ),
              ]),
              e("div", Gu, [
                a(Ze, { name: "historyHead" }),
                x(" " + t(n(s)("historyRecourds")), 1),
              ]),
              (o(!0),
              i(
                G,
                null,
                W(
                  T.value,
                  (ee, Ae) => (
                    o(),
                    he(
                      Lt,
                      {
                        isOpenNewSetting: j.value,
                        class: "StrongBox__container-record-card",
                        key: Ae,
                        detail: ee,
                      },
                      null,
                      8,
                      ["isOpenNewSetting", "detail"]
                    )
                  )
                ),
                128
              )),
              e(
                "div",
                {
                  class: "StrongBox__container-allRecord",
                  onClick:
                    P[2] || (P[2] = (ee) => Ge("StrongBox-StrongBoxRecord")),
                },
                t(n(s)("allRecords")),
                1
              ),
              a(
                Re,
                {
                  show: h.value,
                  "onUpdate:show": P[3] || (P[3] = (ee) => (h.value = ee)),
                  onConfirm: Je,
                  "show-cancel-btn": !0,
                  title: n(s)("noRevenue"),
                  confirmText: n(s)("transferOut"),
                },
                {
                  content: z(() => [
                    e(
                      "div",
                      Eu,
                      t(n(s)("tipNoIncomeYetWeatherTransferout")),
                      1
                    ),
                  ]),
                  _: 1,
                },
                8,
                ["show", "title", "confirmText"]
              ),
              a(
                $,
                {
                  show: l.value,
                  "onUpdate:show": P[8] || (P[8] = (ee) => (l.value = ee)),
                  round: "",
                  position: "bottom",
                  class: "popupStyle",
                },
                {
                  default: z(() => [
                    e("div", qu, t(n(s)("transferOut")), 1),
                    e("div", Fu, [
                      e("div", null, t(n(s)("amountUnit")), 1),
                      e("div", null, t(_.value), 1),
                    ]),
                    e("div", Wu, [
                      a(
                        Ee,
                        {
                          class: "popup__container-input",
                          maxlength: "6",
                          modelValue: I.value,
                          "onUpdate:modelValue": [
                            P[4] || (P[4] = (ee) => (I.value = ee)),
                            ie,
                          ],
                          clearable: !j.value,
                          disabled: j.value,
                          type: "digit",
                          placeholder: n(s)("plsEnterQuantity"),
                          "clear-icon": "close",
                          "clear-trigger": "always",
                        },
                        null,
                        8,
                        ["modelValue", "clearable", "disabled", "placeholder"]
                      ),
                      j.value
                        ? N("v-if", !0)
                        : (o(),
                          i("div", Hu, [
                            a(
                              et,
                              {
                                modelValue: I.value,
                                "onUpdate:modelValue":
                                  P[5] || (P[5] = (ee) => (I.value = ee)),
                                "bar-height": "7px",
                                "button-size": "18px",
                                min: V.value,
                                max: H.value,
                              },
                              { button: z(() => [Xu]), _: 1 },
                              8,
                              ["modelValue", "min", "max"]
                            ),
                            e("div", Yu, [
                              e(
                                "div",
                                {
                                  onClick:
                                    P[6] ||
                                    (P[6] = (ee) => (I.value = V.value)),
                                },
                                t(V.value),
                                1
                              ),
                              e(
                                "div",
                                {
                                  onClick:
                                    P[7] ||
                                    (P[7] = (ee) => (I.value = H.value)),
                                },
                                t(H.value),
                                1
                              ),
                            ]),
                          ])),
                      e("div", Ku, [
                        e("div", null, t(n(s)("amountAvaliable")), 1),
                        e("div", Qu, t(n(D)(C.value.balance)), 1),
                      ]),
                      e("div", Ju, [
                        e("div", null, t(n(s)("amountTransferedOut")), 1),
                        e("div", Zu, t(n(D)(R.value)), 1),
                      ]),
                      e("div", e_, [
                        e(
                          "div",
                          null,
                          t(j.value ? n(s)("dailyRate2") : n(s)("dailyRate")),
                          1
                        ),
                        e(
                          "div",
                          t_,
                          t(
                            j.value
                              ? n(Be)((r.value * 100) / 48, 3, 1) + "%"
                              : v.value
                              ? `${n(Be)((v.value * 1e4) / 100, 2, 1)}%`
                              : 0
                          ),
                          1
                        ),
                      ]),
                      e("div", n_, [
                        e("div", null, t(n(s)("revenue")), 1),
                        e("div", s_, t(n(D)(u.value || 0)), 1),
                      ]),
                    ]),
                    O(
                      (o(),
                      i(
                        "div",
                        {
                          class: X([
                            "popup__container-sumbit",
                            { disabled: !F.value || R.value > C.value.balance },
                          ]),
                        },
                        [x(t(n(s)("transferOut")), 1)],
                        2
                      )),
                      [[Pe, { handler: ye, wait: 5e3 }]]
                    ),
                  ]),
                  _: 1,
                },
                8,
                ["show"]
              ),
              a(
                $,
                {
                  show: c.value,
                  "onUpdate:show": P[10] || (P[10] = (ee) => (c.value = ee)),
                  round: "",
                  position: "bottom",
                },
                {
                  default: z(() => [
                    e("div", o_, t(n(s)("transferIn")), 1),
                    e("div", a_, [
                      e("div", null, t(n(s)("amountUnit")), 1),
                      e("div", null, t(_.value), 1),
                    ]),
                    e("div", i_, [
                      a(
                        Ee,
                        {
                          class: "popup__container-input",
                          maxlength: "6",
                          modelValue: F.value,
                          "onUpdate:modelValue": [
                            P[9] || (P[9] = (ee) => (F.value = ee)),
                            ie,
                          ],
                          type: "digit",
                          placeholder: n(s)("phEnter") + n(s)("quantity"),
                          "clear-icon": "close",
                          "clear-trigger": "always",
                        },
                        {
                          button: z(() => [
                            e(
                              "div",
                              { class: "popup__container-allBtn", onClick: pe },
                              t(n(s)("all")),
                              1
                            ),
                          ]),
                          _: 1,
                        },
                        8,
                        ["modelValue", "placeholder"]
                      ),
                      F.value * _.value > M.value
                        ? (o(),
                          i("div", l_, [
                            a(n(f), { class: "StrongBox__container-errorTip" }),
                            x(t(n(s)("amountAvaliableInsufficient")), 1),
                          ]))
                        : N("v-if", !0),
                      e("div", r_, [
                        (o(),
                        i(
                          G,
                          null,
                          W(K, (ee, Ae) =>
                            e(
                              "div",
                              {
                                key: Ae,
                                class: X({ active: F.value == ee }),
                                onClick: (a1) => (F.value = ee),
                              },
                              t(ee + "x"),
                              11,
                              c_
                            )
                          ),
                          64
                        )),
                      ]),
                      e("div", d_, [
                        e("div", null, t(n(s)("amountAvaliable")), 1),
                        e("div", u_, t(n(D)(M.value || 0)), 1),
                      ]),
                      k.value > 0
                        ? (o(),
                          i("div", __, [
                            x(t(n(s)("instructionDesc12")), 1),
                            e("span", null, t(n(D)(k.value)), 1),
                            x(t(n(s)("afterTransferIn")), 1),
                          ]))
                        : N("v-if", !0),
                      e("div", v_, [
                        e("div", null, t(n(s)("amountTransferedIn")), 1),
                        e("div", p_, t(n(D)(F.value * _.value)), 1),
                      ]),
                      e("div", m_, [
                        x(t(n(s)("descTotalAssets")) + " ", 1),
                        e(
                          "span",
                          null,
                          t(n(D)(F.value * _.value * r.value)),
                          1
                        ),
                      ]),
                    ]),
                    O(
                      (o(),
                      i(
                        "div",
                        {
                          class: X([
                            "popup__container-sumbit",
                            {
                              disabled:
                                k.value > 0 ||
                                !Number(F.value) ||
                                F.value * _.value > M.value,
                            },
                          ]),
                        },
                        [x(t(n(s)("transferIn")), 1)],
                        2
                      )),
                      [[Pe, { handler: ae, wait: 5e3 }]]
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
const g_ = E(f_, [
    ["__scopeId", "data-v-002ff529"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/main/StrongBox/index.vue",
    ],
  ]),
  A1 = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: g_ },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  h_ = (w) => (Se("data-v-6243ef37"), (w = w()), Ce(), w),
  y_ = { class: "Xg-page" },
  $_ = { class: "Xg-info" },
  b_ = { class: "tit" },
  w_ = { class: "tip" },
  k_ = { class: "txt" },
  S_ = { class: "Xg-page-wrap" },
  C_ = { class: "tab" },
  T_ = { class: "Xg-list" },
  x_ = { class: "header c-row c-row-between" },
  A_ = { class: "time" },
  N_ = { key: 0, class: "red" },
  B_ = { class: "c-row body c-row-middle" },
  I_ = { class: "img" },
  L_ = { class: "info" },
  P_ = { class: "name" },
  R_ = { class: "lab" },
  O_ = h_(() => e("div", { class: "line" }, null, -1)),
  D_ = { class: "numbox" },
  M_ = { class: "citem" },
  V_ = { class: "num" },
  j_ = { class: "txt" },
  U_ = { class: "citem" },
  z_ = { class: "num red" },
  G_ = { class: "txt" },
  E_ = { class: "box" },
  q_ = { class: "Laundry-Con" },
  F_ = { key: 0, class: "Laundry-Con_tip" },
  W_ = { key: 1, class: "Laundry-Con_tip" },
  H_ = { key: 2 },
  X_ = q({
    __name: "index",
    setup(w) {
      const { getRewardValidityTime: s } = Xe(),
        {
          goRule: f,
          goStar: m,
          RewardsRecordPageList: h,
          listRef: l,
          DialogShow: c,
          pageQuery: r,
          recivedAll: v,
          isRecived: b,
          onLaundy: d,
          onRecived: u,
          goBack: g,
          onRecivedAll: _,
        } = Ct(),
        p = Q();
      return (k, S) => {
        const T = B("NavBar"),
          A = B("svg-icon"),
          C = B("van-button"),
          M = ve("lazy");
        return (
          o(),
          i("div", y_, [
            a(
              T,
              {
                title: k.$t("superjackpot"),
                "left-arrow": "",
                onClickLeft: n(g),
              },
              null,
              8,
              ["title", "onClickLeft"]
            ),
            e("div", $_, [
              e("div", null, [
                e("h3", b_, t(k.$t("superjackpot")), 1),
                e("p", w_, t(k.$t("tip") + k.$t("txt")), 1),
                e("p", k_, t(k.$t("superJackpotTxt", [n(s)])), 1),
              ]),
            ]),
            e("div", S_, [
              e(
                "div",
                {
                  class: X(["receive-all", { "no-receive": n(b) }]),
                  onClick: S[0] || (S[0] = (...I) => n(_) && n(_)(...I)),
                },
                [
                  a(A, { class: "icon", name: "super_no" }),
                  N(` <svg-icon class="icon" v-else  name='super_1' /> `),
                  e("span", null, t(k.$t("receiveAll")), 1),
                ],
                2
              ),
              e("ul", C_, [
                e(
                  "li",
                  {
                    class: "tab-item",
                    onClick: S[1] || (S[1] = (...I) => n(f) && n(f)(...I)),
                  },
                  [
                    a(A, { name: "rule" }),
                    e("span", null, t(k.$t("ruleillustrate")), 1),
                  ]
                ),
                e(
                  "li",
                  {
                    class: "tab-item",
                    onClick: S[2] || (S[2] = (...I) => n(m) && n(m)(...I)),
                  },
                  [
                    a(A, { name: "winningStar" }),
                    e("span", null, t(k.$t("winningstar")), 1),
                  ]
                ),
              ]),
              N(" 列表 "),
              a(
                rt,
                {
                  api: n(bn),
                  list: n(h),
                  "onUpdate:list":
                    S[3] || (S[3] = (I) => (Ve(h) ? (h.value = I) : null)),
                  "page-query": n(r),
                  "onUpdate:pageQuery":
                    S[4] || (S[4] = (I) => (Ve(r) ? (r.value = I) : null)),
                  ref_key: "listRef",
                  ref: l,
                },
                {
                  content: z(() => [
                    e("div", T_, [
                      (o(!0),
                      i(
                        G,
                        null,
                        W(
                          n(h),
                          (I, R) => (
                            o(),
                            i("div", { class: "item m-b-20", key: R }, [
                              e("div", x_, [
                                e(
                                  "div",
                                  {
                                    class: X([
                                      "tit",
                                      {
                                        action: I.isReceive == 0,
                                        action2: I.isReceive == 2,
                                      },
                                    ]),
                                  },
                                  t(
                                    I.isReceive == 1
                                      ? k.$t("received")
                                      : I.isReceive == 2
                                      ? k.$t("rewardExpired")
                                      : k.$t("unaccalimed")
                                  ),
                                  3
                                ),
                                e("div", A_, [
                                  e("div", null, t(I.createTime), 1),
                                  I.expirationFormatTime
                                    ? (o(),
                                      i("div", N_, [
                                        x(t(I.expirationFormatTime), 1),
                                        e(
                                          "span",
                                          null,
                                          t(k.$t("expiredTime")),
                                          1
                                        ),
                                      ]))
                                    : N("v-if", !0),
                                ]),
                              ]),
                              e("div", B_, [
                                N(
                                  ` <img class="img" :src="require('@/assets/images/game/1.png')" /> `
                                ),
                                O(e("img", I_, null, 512), [[M, I.imgUrl]]),
                                e("div", L_, [
                                  e("p", P_, t(I.gameName), 1),
                                  e("p", R_, [
                                    e("span", null, t(I.orderNo), 1),
                                  ]),
                                ]),
                              ]),
                              O_,
                              e("div", D_, [
                                e("div", M_, [
                                  e("p", V_, t(I.multiple) + "X", 1),
                                  e("span", j_, t(k.$t("Winningmultiple")), 1),
                                ]),
                                e("div", U_, [
                                  e("p", z_, t(n(D)(I.bonusAmount)), 1),
                                  e(
                                    "span",
                                    G_,
                                    t(k.$t("Additionalrewards")),
                                    1
                                  ),
                                ]),
                              ]),
                              e("div", E_, [
                                I.isReceive === 0
                                  ? (o(),
                                    he(
                                      C,
                                      {
                                        key: 0,
                                        class: "Xg-btn",
                                        round: "",
                                        type: "primary",
                                        block: "",
                                        onClick: (J) => n(u)(I.orderId),
                                      },
                                      {
                                        default: z(() => [
                                          x(t(k.$t("receive")), 1),
                                        ]),
                                        _: 2,
                                      },
                                      1032,
                                      ["onClick"]
                                    ))
                                  : I.isReceive === 1
                                  ? (o(),
                                    he(
                                      C,
                                      {
                                        key: 1,
                                        class: "Xg-btn-received",
                                        round: "",
                                        type: "primary",
                                        block: "",
                                      },
                                      {
                                        default: z(() => [
                                          x(t(k.$t("received")), 1),
                                        ]),
                                        _: 1,
                                      }
                                    ))
                                  : (o(),
                                    he(
                                      C,
                                      {
                                        key: 2,
                                        class: "Xg-btn-expired",
                                        round: "",
                                        block: "",
                                      },
                                      {
                                        default: z(() => [
                                          x(t(k.$t("rewardExpiredTime")), 1),
                                        ]),
                                        _: 1,
                                      }
                                    )),
                              ]),
                            ])
                          )
                        ),
                        128
                      )),
                    ]),
                  ]),
                  empty: z(() => [
                    a(it, null, {
                      text: z(() => [
                        e("p", null, t(k.$t("notAmegaJackpot")), 1),
                      ]),
                      _: 1,
                    }),
                  ]),
                  _: 1,
                },
                8,
                ["api", "list", "page-query"]
              ),
              e(
                "div",
                {
                  class: "go-bet",
                  onClick: S[5] || (S[5] = (I) => n(p).push("/")),
                },
                t(k.$t("goBetting")),
                1
              ),
            ]),
            a(
              Re,
              {
                show: n(c),
                "onUpdate:show":
                  S[6] || (S[6] = (I) => (Ve(c) ? (c.value = I) : null)),
                "img-url": "succeed",
                onConfirm: n(d),
                "show-cancel-btn": !1,
                confirmText: "OK",
                title: k.$t("succTip1"),
              },
              {
                content: z(() => [
                  e("div", q_, [
                    n(v).type == -1
                      ? (o(), i("div", F_, t(k.$t("succTip2")), 1))
                      : (o(), i("div", W_, t(k.$t("receiveAllSuccess")), 1)),
                    n(v).type == 1
                      ? (o(),
                        i("ul", H_, [
                          e("li", null, [
                            e("h3", null, t(n(v).orderCount), 1),
                            e("p", null, t(k.$t("awardCount")), 1),
                          ]),
                          e("li", null, [
                            e("h3", null, t(n(D)(n(v).totalReceiveAmount)), 1),
                            e("p", null, t(k.$t("awardAmount")), 1),
                          ]),
                        ]))
                      : N("v-if", !0),
                  ]),
                ]),
                _: 1,
              },
              8,
              ["show", "onConfirm", "title"]
            ),
          ])
        );
      };
    },
  });
const Y_ = E(X_, [
    ["__scopeId", "data-v-6243ef37"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/main/SuperJackpot/index.vue",
    ],
  ]),
  N1 = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: Y_ },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  K_ = { class: "about-container" },
  Q_ = ["innerHTML"],
  J_ = q({
    __name: "index",
    setup(w) {
      const { t: s } = le(),
        f = y(s("pravicyProtocal")),
        m = Q(),
        h = history.state.paramValue,
        l = y();
      return (
        de(async () => {
          f.value = s(h === "Protocols" ? "pravicyProtocal" : "riskProtocal");
          const c = h === "Protocols" ? await Y(wn()) : await Y(kn());
          c &&
            (l.value = h === "Protocols" ? c.data.protocols : c.data.agreement);
        }),
        (c, r) => {
          const v = B("NavBar");
          return (
            o(),
            i("div", K_, [
              a(
                v,
                {
                  title: f.value,
                  "left-arrow": "",
                  onClickLeft: r[0] || (r[0] = (b) => n(m).go(-1)),
                },
                null,
                8,
                ["title"]
              ),
              e(
                "div",
                { class: "about-container-content", innerHTML: l.value },
                null,
                8,
                Q_
              ),
            ])
          );
        }
      );
    },
  });
const Z_ = E(J_, [
    ["__scopeId", "data-v-19d4c048"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/main/About/AboutDetail/index.vue",
    ],
  ]),
  B1 = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: Z_ },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  ev = { class: "customer-container" },
  tv = { class: "customer-container-header" },
  nv = { class: "customer-container-header-belly" },
  sv = { alt: "" },
  ov = q({
    __name: "index",
    setup(w) {
      const {
          goBack: s,
          onClickUrl: f,
          CollectionList: m,
          getServiceList: h,
          List: l,
        } = at({ ServerType: 2 }),
        c = history.state.itemId,
        r = ge({ typeId: c });
      return (
        de(async () => {
          h(r);
        }),
        (v, b) => {
          const d = B("NavBar"),
            u = ve("lazy");
          return (
            o(),
            i("div", ev, [
              e("div", tv, [
                a(
                  d,
                  {
                    title: `${v.$t("customerServiceTitle")}`,
                    class: "main",
                    "left-arrow": "",
                    onClickLeft: n(s),
                  },
                  null,
                  8,
                  ["title", "onClickLeft"]
                ),
                e("div", nv, [
                  O(e("img", sv, null, 512), [
                    [u, n(fe)("main", "customerBg")],
                  ]),
                ]),
              ]),
              a(n(l), { list: n(m), onOnClick: n(f) }, null, 8, [
                "list",
                "onOnClick",
              ]),
            ])
          );
        }
      );
    },
  });
const av = E(ov, [
    ["__scopeId", "data-v-78d5a4a8"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/main/CustomerService/ServiceCollection/index.vue",
    ],
  ]),
  I1 = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: av },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  iv = (w) => (Se("data-v-85031541"), (w = w()), Ce(), w),
  lv = { class: "gverify-container" },
  rv = { class: "gverify-container-header" },
  cv = { class: "gverify-container-header-belly" },
  dv = { alt: "" },
  uv = { class: "gverify-container-content" },
  _v = { class: "gverify-container-content-item" },
  vv = iv(() =>
    e(
      "div",
      { class: "gverify-container-content-code" },
      [e("canvas", { id: "qr-code" })],
      -1
    )
  ),
  pv = { class: "gverify-container-content-item-title" },
  mv = { alt: "" },
  fv = { class: "gverify-container-content-item-text" },
  gv = { class: "gverify-container-content-item-tip" },
  hv = { class: "gverify-container-footer" },
  yv = { class: "gverify-container-content-item footer-wrapper" },
  $v = { class: "gverify-container-content-item-title" },
  bv = { alt: "" },
  wv = { class: "gverify-container-content-item-steps" },
  kv = { alt: "" },
  Sv = { class: "gverify-container-content-item-steps" },
  Cv = { class: "gverify-container-content-item-steps" },
  Tv = { class: "gverify-container-content-item-steps" },
  xv = { class: "gverify-container-content-item-steps" },
  Av = { key: 0 },
  Nv = { key: 1 },
  Bv = q({
    __name: "index",
    setup(w) {
      const { t: s } = le(),
        f = Q(),
        m = _t(),
        { maxDate: h } = gt(0),
        l = Ue(h).startOf("day").format("YYYY-MM-DD"),
        c = m.query.secret,
        r = be(() => Xe().getProjectName),
        v = `otpauth://totp/${l}?secret=${m.query.secret}&issuer=${r.value}`,
        b = Number(m.query.type),
        d = async (S, T) => {
          const A = T == 0 ? Cn({ googleCode: S }) : Tn({ googleCode: S }),
            C = await Y(A);
          (C == null ? void 0 : C.code) == 0 && f.push({ name: "main" });
        },
        u = () => {
          Sn("https://support.google.com/accounts/answer/1066447", 1);
        },
        g = () => {
          _.value = !0;
        },
        _ = y(!1),
        p = (S) => {
          d(S, b);
        };
      function k() {
        Vt.toCanvas(document.getElementById("qr-code"), v, (S) => {
          S && console.error(S);
        });
      }
      return (
        de(() => {
          k();
        }),
        (S, T) => {
          const A = B("NavBar"),
            C = ve("lazy");
          return (
            o(),
            i(
              G,
              null,
              [
                e("div", lv, [
                  e("div", rv, [
                    a(
                      A,
                      {
                        title: n(s)("googleVerify"),
                        class: "main",
                        "left-arrow": "",
                        onClickLeft: T[0] || (T[0] = (M) => n(f).go(-1)),
                      },
                      null,
                      8,
                      ["title"]
                    ),
                    e("div", cv, [
                      O(e("img", dv, null, 512), [
                        [C, n(fe)("main", "googleVerifyBg")],
                      ]),
                    ]),
                  ]),
                  e("div", uv, [
                    e("div", _v, [
                      vv,
                      e("div", pv, [
                        O(e("img", mv, null, 512), [
                          [C, n(ne)("main", "googleKey")],
                        ]),
                        e("span", null, t(n(s)("safeKey")), 1),
                      ]),
                      e("div", fv, t(n(c)), 1),
                      e(
                        "div",
                        {
                          class: "gverify-container-content-item-button",
                          onClick: T[1] || (T[1] = (M) => n(st)(n(c))),
                        },
                        t(n(s)("copyKey")),
                        1
                      ),
                      e("div", gv, t(n(s)("tipSaveKeyProperly")), 1),
                    ]),
                  ]),
                  e("div", hv, [
                    e("div", yv, [
                      e("div", $v, [
                        O(e("img", bv, null, 512), [
                          [C, n(ne)("main", "privacyIcon")],
                        ]),
                        e("span", null, t(n(s)("bindStep")), 1),
                      ]),
                      e(
                        "div",
                        wv,
                        " 1." + t(n(s)("tipDownloadGoogleVerify")),
                        1
                      ),
                      e("div", { class: "footer-wrapper-button", onClick: u }, [
                        O(e("img", kv, null, 512), [
                          [C, n(ne)("main", "gverifyDownload")],
                        ]),
                        e("span", null, t(n(s)("downloadGoogleVerify")), 1),
                      ]),
                      e("div", Sv, " 2." + t(n(s)("tipCopyKeyToBind")), 1),
                      e("div", Cv, " 3." + t(n(s)("tipAddNewAccount")), 1),
                      e(
                        "div",
                        Tv,
                        " 4." + t(n(s)("tipNametheAccountPasteTheKey")),
                        1
                      ),
                      e(
                        "div",
                        xv,
                        " 5." + t(n(s)("tipGenerateSuccessCode")),
                        1
                      ),
                    ]),
                  ]),
                  e("div", { class: "gverify-container-button", onClick: g }, [
                    n(b) === 0
                      ? (o(), i("span", Av, t(n(s)("confirmBinding")), 1))
                      : (o(), i("span", Nv, t(n(s)("closeGoogle")), 1)),
                  ]),
                ]),
                N(" 验证弹窗 "),
                a(
                  xt,
                  {
                    showPopup: _.value,
                    onOnConfirm: p,
                    onOnBack: T[2] || (T[2] = (M) => (_.value = !1)),
                  },
                  null,
                  8,
                  ["showPopup"]
                ),
              ],
              64
            )
          );
        }
      );
    },
  });
const Iv = E(Bv, [
    ["__scopeId", "data-v-85031541"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/main/GoogleVerify/BindGoogle/index.vue",
    ],
  ]),
  L1 = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: Iv },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  Lv = { class: "container" },
  Pv = { class: "item" },
  Rv = { class: "head" },
  Ov = { class: "name" },
  Dv = { class: "uid" },
  Mv = { class: "line" },
  Vv = { class: "time" },
  jv = { class: "line" },
  Uv = { class: "amount" },
  zv = q({
    __name: "index",
    setup(w) {
      const s = y(!1),
        f = y(!1),
        m = Q(),
        h = y(1),
        l = y([]),
        c = async () => {
          const r = await Y(xn({ pageSize: 20, pageNo: h.value }));
          r.code === 0
            ? (l.value.push(...r.data.data),
              r.data.totalPage <= h.value && (f.value = !0),
              h.value++)
            : (f.value = !0),
            (s.value = !1);
        };
      return (r, v) => {
        const b = B("NavBar"),
          d = B("van-list");
        return (
          o(),
          i(
            G,
            null,
            [
              a(
                b,
                {
                  title: r.$t("inviteRecord"),
                  "left-arrow": "",
                  onClickLeft: v[0] || (v[0] = (u) => n(m).go(-1)),
                },
                null,
                8,
                ["title"]
              ),
              e("div", Lv, [
                a(
                  d,
                  {
                    loading: s.value,
                    "onUpdate:loading": v[1] || (v[1] = (u) => (s.value = u)),
                    finished: f.value,
                    "finished-text": r.$t("noMoreThere"),
                    onLoad: c,
                  },
                  {
                    default: z(() => [
                      (o(!0),
                      i(
                        G,
                        null,
                        W(
                          l.value,
                          (u) => (
                            o(),
                            i("div", Pv, [
                              e("div", Rv, [
                                e("span", Ov, t(u.userName), 1),
                                x(),
                                e("span", Dv, "UID:" + t(u.userID), 1),
                              ]),
                              e("div", Mv, [
                                x(t(r.$t("registerTime")), 1),
                                e("span", Vv, t(u.createTime), 1),
                              ]),
                              e("div", jv, [
                                x(t(r.$t("rechageAmount")), 1),
                                e("span", Uv, t(n(D)(u.rechargeAmount_All)), 1),
                              ]),
                            ])
                          )
                        ),
                        256
                      )),
                    ]),
                    _: 1,
                  },
                  8,
                  ["loading", "finished", "finished-text"]
                ),
              ]),
            ],
            64
          )
        );
      };
    },
  });
const Gv = E(zv, [
    ["__scopeId", "data-v-67e25db3"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/main/InvitationBonus/Record/index.vue",
    ],
  ]),
  P1 = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: Gv },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  Ev = { class: "container" },
  qv = { class: "tip" },
  Fv = { class: "tip" },
  Wv = { class: "dailySignInRules__container-hero" },
  Hv = { class: "dailySignInRules__container-hero__wrapper" },
  Xv = { class: "dailySignInRules__container-hero__wrapper-titlebox" },
  Yv = { class: "dailySignInRules__container-hero__wrapper-title" },
  Kv = { class: "dailySignInRules__container-hero__wrapper-title" },
  Qv = { class: "dailySignInRules__container-hero__wrapper-title" },
  Jv = q({
    __name: "index",
    setup(w) {
      const { t: s } = ht.global,
        f = Q(),
        m = [s("iRule4"), s("iRule5"), s("iRule6"), s("iRule7")],
        h = y([]),
        l = async () => {
          const c = await Y(Nn());
          h.value = c.data.taskList || [];
        };
      return (
        de(() => {
          l();
        }),
        (c, r) => {
          const v = B("NavBar");
          return (
            o(),
            i(
              G,
              null,
              [
                a(
                  v,
                  {
                    title: c.$t("inviteRule"),
                    "left-arrow": "",
                    onClickLeft: r[0] || (r[0] = (b) => n(f).go(-1)),
                  },
                  null,
                  8,
                  ["title"]
                ),
                e("div", Ev, [
                  e("div", qv, t(c.$t("iRule1")), 1),
                  e("div", Fv, t(c.$t("iRule2")), 1),
                ]),
                e("div", Wv, [
                  e("div", Hv, [
                    e("div", Xv, [
                      e("div", Yv, t(c.$t("iRule3")), 1),
                      e("div", Kv, t(c.$t("rechageAmount")), 1),
                      e("div", Qv, t(c.$t("winTips5")), 1),
                    ]),
                    e("ul", null, [
                      (o(!0),
                      i(
                        G,
                        null,
                        W(
                          h.value,
                          (b, d) => (
                            o(),
                            i("li", { key: d }, [
                              e(
                                "div",
                                null,
                                t(b.taskPeople + c.$t("people")),
                                1
                              ),
                              e("div", null, t(n(D)(b.rechargeAmount)), 1),
                              e("div", null, t(n(D)(b.taskAmount)), 1),
                            ])
                          )
                        ),
                        128
                      )),
                    ]),
                  ]),
                ]),
                a(An, { name: c.$t("rule"), tiplist: m }, null, 8, ["name"]),
              ],
              64
            )
          );
        }
      );
    },
  });
const Zv = E(Jv, [
    ["__scopeId", "data-v-08f58021"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/main/InvitationBonus/Rule/index.vue",
    ],
  ]),
  R1 = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: Zv },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  ep = { class: "Laundry-Record" },
  tp = { style: { "background-color": "#f7f8ff" } },
  np = { class: "list" },
  sp = { class: "header" },
  op = { class: "" },
  ap = { class: "name" },
  ip = { class: "time" },
  lp = { class: "state" },
  rp = { class: "body" },
  cp = { class: "left" },
  dp = { class: "imgBox" },
  up = ["src"],
  _p = { class: "right" },
  vp = { class: "red" },
  pp = { class: "orange" },
  mp = q({
    __name: "index",
    setup(w) {
      const { t: s } = le(),
        f = Q(),
        m = y(),
        h = y(null),
        l = y(0),
        c = async (g) => {
          let _ = me.gameTabList[l.value].codeType;
          (d.value.codeType = _),
            (b.value = !0),
            (r.pageNo = 1),
            (v.list = []),
            await m.value.resetRefresh();
        },
        r = ge({ pageNo: 1, pageSize: 10, codeType: -1 }),
        v = ge({ list: [], pageNo: 0, totalPage: 0, totalCount: 0 }),
        b = y(!0),
        d = y({ codeType: -1 });
      function u(g) {
        let _ = "";
        return (
          me.gameTabList.map((p) => {
            p.codeType == g && (_ = p.name);
          }),
          _
        );
      }
      return (g, _) => {
        const p = B("NavBar"),
          k = B("svg-icon"),
          S = B("van-sticky");
        return (
          o(),
          i("div", ep, [
            a(
              p,
              {
                title: n(s)("laundryRecord"),
                "left-arrow": "",
                onClickLeft: _[0] || (_[0] = (T) => n(f).go(-1)),
              },
              null,
              8,
              ["title"]
            ),
            a(
              S,
              {
                "offset-top": 46,
                container: h.value,
                class: "bet-container-sticky",
              },
              {
                default: z(() => [
                  e("div", tp, [
                    a(
                      ct,
                      {
                        list: n(me).gameTabList,
                        active: l.value,
                        "onUpdate:active":
                          _[1] || (_[1] = (T) => (l.value = T)),
                        tabClassName: "tabs",
                        onOnClickTab: c,
                        activeClassName: "tab_active",
                        ref: "tabRefs",
                        tabItemClassName: "funtab_item",
                      },
                      {
                        default: z(({ item: T, index: A }) => [
                          e(
                            "div",
                            {
                              class: X([
                                "tab_item",
                                { tab_active: A === l.value },
                              ]),
                            },
                            [
                              a(k, { name: T.img }, null, 8, ["name"]),
                              e("span", null, t(T.name), 1),
                            ],
                            2
                          ),
                        ]),
                        _: 1,
                      },
                      8,
                      ["list", "active"]
                    ),
                  ]),
                ]),
                _: 1,
              },
              8,
              ["container"]
            ),
            e("div", np, [
              a(
                He,
                {
                  distance: 300,
                  api: n(Bn),
                  list: v.list,
                  "onUpdate:list": _[2] || (_[2] = (T) => (v.list = T)),
                  "page-query": d.value,
                  "onUpdate:pageQuery": _[3] || (_[3] = (T) => (d.value = T)),
                  "is-first": b.value,
                  "onUpdate:isFirst": _[4] || (_[4] = (T) => (b.value = T)),
                  ref_key: "listRef",
                  ref: m,
                  isAutoLoad: !0,
                },
                {
                  content: z(() => [
                    (o(!0),
                    i(
                      G,
                      null,
                      W(
                        v.list,
                        (T, A) => (
                          o(),
                          i("div", { class: "item", key: A }, [
                            e("div", sp, [
                              e("div", op, [
                                e("p", ap, t(u(T.codeType)), 1),
                                e("span", ip, t(T.addTime), 1),
                              ]),
                              e("div", lp, t(n(s)("laundrySuccess")), 1),
                            ]),
                            e("div", rp, [
                              e("div", cp, [
                                e("div", dp, [
                                  e(
                                    "img",
                                    {
                                      class: "img",
                                      src: n(ne)("main", "gameStatsSteps"),
                                      alt: "",
                                    },
                                    null,
                                    8,
                                    up
                                  ),
                                ]),
                                e("div", null, [
                                  e("p", null, t(n(s)("laundryAmount")), 1),
                                  e("p", null, t(n(s)("laundryRate")), 1),
                                  e("p", null, t(n(s)("rebateAmount")), 1),
                                ]),
                              ]),
                              e("div", _p, [
                                e("p", null, t(T.washVolume), 1),
                                e("p", vp, t(T.washRate) + "%", 1),
                                e("p", pp, t(T.rebateAmount), 1),
                              ]),
                            ]),
                          ])
                        )
                      ),
                      128
                    )),
                  ]),
                  _: 1,
                },
                8,
                ["api", "list", "page-query", "is-first"]
              ),
            ]),
          ])
        );
      };
    },
  });
const fp = E(mp, [
    ["__scopeId", "data-v-34682eef"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/main/Laundry/LaundryRecord/index.vue",
    ],
  ]),
  O1 = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: fp },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  gp = { class: "Laundry-Rule" },
  hp = ["innerHTML"],
  yp = q({
    __name: "index",
    setup(w) {
      const { t: s } = le(),
        f = Q(),
        m = y();
      return (
        de(async () => {
          const h = await Y(In());
          h && (m.value = h.data.washRules);
        }),
        (h, l) => {
          const c = B("NavBar");
          return (
            o(),
            i("div", gp, [
              a(
                c,
                {
                  title: n(s)("laundryRule"),
                  "left-arrow": "",
                  onClickLeft: l[0] || (l[0] = (r) => n(f).go(-1)),
                },
                null,
                8,
                ["title"]
              ),
              e(
                "div",
                { class: "Laundry-Rule-content", innerHTML: m.value },
                null,
                8,
                hp
              ),
            ])
          );
        }
      );
    },
  });
const $p = E(yp, [
    ["__scopeId", "data-v-f4ca4591"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/main/Laundry/LaundryRule/index.vue",
    ],
  ]),
  D1 = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: $p },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  bp = { class: "bind-container" },
  wp = { class: "email-container" },
  kp = { class: "updateP-container-tips" },
  Sp = { class: "bind-button" },
  Cp = { key: 0, class: "Laundry-Con" },
  Tp = { class: "Laundry-Con_tip" },
  xp = { class: "reward" },
  Ap = { class: "money" },
  Np = q({
    __name: "index",
    setup(w) {
      var K, F, H, V, ue, ce;
      const { t: s } = le(),
        f = Q(),
        m = Le(),
        l = ke().getUserInfo,
        c = y("bindemail"),
        r = y(!0),
        v = y(!1),
        b = y(!1),
        d = y("");
      d.value =
        ((K = l == null ? void 0 : l.verifyMethods) == null
          ? void 0
          : K.email) != ""
          ? "updateEmail"
          : "bindEmail";
      const u = y("");
      u.value =
        ((F = l == null ? void 0 : l.verifyMethods) == null
          ? void 0
          : F.email) != ""
          ? s("safetyVerification")
          : s("bindEmail");
      const g = { email: "" },
        _ = y("");
      g.email =
        (H = l == null ? void 0 : l.verifyMethods) == null ? void 0 : H.email;
      const p = y(!1);
      p.value =
        ((V = l == null ? void 0 : l.verifyMethods) == null
          ? void 0
          : V.email) == "";
      const k = y(!0);
      k.value =
        ((ue = l == null ? void 0 : l.verifyMethods) == null
          ? void 0
          : ue.email) != "";
      const S = y(!1);
      S.value =
        ((ce = l == null ? void 0 : l.verifyMethods) == null
          ? void 0
          : ce.email) == "";
      const T = y("public"),
        A = y("succeed"),
        C = () => {
          f.go(-1);
        },
        M = (re) => {
          g.email = re;
        },
        I = async () => {
          var se;
          if (d.value == "bindEmail") {
            if (!Oe.email1.test(g.email))
              return (
                m.setCountEmailDown(0),
                _e({ message: s(De.email), wordBreak: "break-word" })
              );
          } else if (
            !Oe.email1.test(
              (se = l == null ? void 0 : l.verifyMethods) == null
                ? void 0
                : se.email
            )
          )
            return (
              m.setCountEmailDown(0),
              _e({ message: s(De.email), wordBreak: "break-word" })
            );
          (await Y(
            kt({
              email: g.email,
              emailType: p.value ? Ie.bindEmailMmobile : Ie.resetEmailMmobile,
            })
          ))
            ? Te(s("sendSuccess"))
            : m.setCountEmailDown(0);
        },
        R = async () => {
          if (!Oe.email1.test(g.email))
            return _e({ message: s(De.email), wordBreak: "break-word" });
          if (!_.value.trim())
            return _e({
              message: s("noVerifyCodeFound"),
              wordBreak: "break-word",
            });
          (await Y(
            Ln({ email: g.email, code: _.value, type: Ie.resetEmailMmobile })
          )) &&
            ((d.value = "bindEmail"),
            (u.value = s("bindEmail")),
            (k.value = !1),
            (v.value = !1),
            (p.value = !0),
            (r.value = !1),
            (S.value = !0),
            (_.value = ""),
            (g.email = ""),
            m.setCountEmailDown(0)),
            (v.value = !1);
        },
        J = async () => {
          var se;
          if (!Oe.email1.test(g.email))
            return _e({ message: s(De.email), wordBreak: "break-word" });
          if (!_.value.trim())
            return _e({
              message: s("noVerifyCodeFound"),
              wordBreak: "break-word",
            });
          (await Y(Pn({ email: g.email, emailvCode: _.value }))) &&
            (((se = l == null ? void 0 : l.verifyMethods) == null
              ? void 0
              : se.email) != ""
              ? (Te(s("rpdsucceed")), f.push({ name: "main" }))
              : (b.value = !0));
        },
        j = () => {
          f.push({ name: "main" }), (b.value = !1);
        };
      return (
        de(() => {
          m.setCountEmailDown(0);
        }),
        (re, se) => {
          const ae = B("NavBar");
          return (
            o(),
            i("div", bp, [
              a(
                ae,
                {
                  title: u.value,
                  class: "white",
                  "left-arrow": "",
                  onClickLeft: C,
                },
                null,
                8,
                ["title"]
              ),
              e("div", wp, [
                O(
                  e(
                    "div",
                    null,
                    [
                      a(
                        Gn,
                        {
                          ref: "email",
                          type: c.value,
                          email: g.email,
                          onChangeN: M,
                        },
                        null,
                        8,
                        ["type", "email"]
                      ),
                    ],
                    512
                  ),
                  [[oe, p.value]]
                ),
                a(
                  En,
                  {
                    value: _.value,
                    "onUpdate:value": se[0] || (se[0] = (Z) => (_.value = Z)),
                    isShowVerifyT: r.value,
                    typeP: d.value,
                    sendFunc: I,
                    email: g.email,
                  },
                  null,
                  8,
                  ["value", "isShowVerifyT", "typeP", "email"]
                ),
                O(
                  e(
                    "div",
                    kp,
                    [e("span", null, t(re.$t("tipVerifyCodeRequired")), 1)],
                    512
                  ),
                  [[oe, v.value]]
                ),
                e("div", Sp, [
                  O(e("button", { onClick: R }, t(re.$t("nextStep")), 513), [
                    [oe, k.value],
                  ]),
                  O(e("button", { onClick: J }, t(re.$t("toBind")), 513), [
                    [oe, S.value],
                  ]),
                ]),
              ]),
              a(
                At,
                {
                  show: b.value,
                  "onUpdate:show": se[1] || (se[1] = (Z) => (b.value = Z)),
                  onConfirm: j,
                  "show-cancel-btn": !1,
                  confirmText: "confirm",
                  pathname: T.value,
                  picname: A.value,
                  title: re.$t("bindsuccess"),
                },
                {
                  content: z(() => {
                    var Z, ie;
                    return [
                      ((Z = n(l)) == null ? void 0 : Z.bindReward) > 0
                        ? (o(),
                          i("div", Cp, [
                            e("div", Tp, [
                              e("div", xp, t(re.$t("award")), 1),
                              e(
                                "div",
                                Ap,
                                t(
                                  n(D)(
                                    (ie = n(l)) == null ? void 0 : ie.bindReward
                                  )
                                ),
                                1
                              ),
                            ]),
                          ]))
                        : N("v-if", !0),
                    ];
                  }),
                  _: 1,
                },
                8,
                ["show", "pathname", "picname", "title"]
              ),
            ])
          );
        }
      );
    },
  });
const Bp = E(Np, [
    ["__scopeId", "data-v-eca8202a"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/main/SettingCenter/BindEmail/index.vue",
    ],
  ]),
  M1 = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: Bp },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  Ip = { class: "LoginP-container" },
  Lp = { class: "LoginP-container-form" },
  Pp = { class: "LoginP-container-tips" },
  Rp = { class: "LoginP-container-button" },
  Op = q({
    __name: "index",
    setup(w) {
      let s = ge({ oldPwd: "", newPwd: "", confirmNewPwd: "" });
      const f = Le();
      f.getRegisterState();
      const { t: m } = le(),
        h = y(!1),
        l = Q();
      async function c() {
        if (!Oe.passReg3.test(s.newPwd))
          return _e({ message: m(De.passReg2), wordBreak: "break-word" });
        if (s.newPwd !== s.confirmNewPwd) {
          h.value = !0;
          return;
        } else h.value = !1;
        (await Y(Rn(s))) &&
          (je(m("rpdsucceed")), localStorage.clear(), l.push("/login"));
      }
      function r() {
        l.push({ name: "rpwd" });
      }
      const { isSmSForgetPasswordState: v, registerState: b } = lt();
      return (
        b(),
        (d, u) => {
          const g = B("NavBar"),
            _ = B("van-icon");
          return (
            o(),
            i("div", Ip, [
              a(
                g,
                {
                  title: d.$t("titleEditPsw"),
                  class: "white",
                  "left-arrow": "",
                  onClickLeft: u[0] || (u[0] = (p) => n(l).go(-1)),
                },
                null,
                8,
                ["title"]
              ),
              e("div", Lp, [
                a(
                  nt,
                  {
                    value: n(s).oldPwd,
                    "onUpdate:value": u[1] || (u[1] = (p) => (n(s).oldPwd = p)),
                    label: d.$t("oldPSW"),
                    maxlength: 32,
                  },
                  null,
                  8,
                  ["value", "label"]
                ),
                a(
                  nt,
                  {
                    value: n(s).newPwd,
                    "onUpdate:value": u[2] || (u[2] = (p) => (n(s).newPwd = p)),
                    label: d.$t("newPSW"),
                  },
                  null,
                  8,
                  ["value", "label"]
                ),
                a(
                  nt,
                  {
                    class: "mgb48",
                    value: n(s).confirmNewPwd,
                    "onUpdate:value":
                      u[3] || (u[3] = (p) => (n(s).confirmNewPwd = p)),
                    label: d.$t("confirmPSW"),
                  },
                  null,
                  8,
                  ["value", "label"]
                ),
                O(
                  e(
                    "div",
                    Pp,
                    [e("span", null, t(d.$t("tipUnmatchPsw")), 1)],
                    512
                  ),
                  [[oe, h.value]]
                ),
                N(`
				功能暂时不可用且跳转 重置密码页有bug
			`),
                n(f).isOpenForgetPasswordEmailState ||
                n(f).isOpenForgetPasswordSMSState
                  ? (o(),
                    i(
                      "div",
                      {
                        key: 0,
                        class: "LoginP-container-remember",
                        onClick: r,
                      },
                      [
                        e("span", null, t(d.$t("forgotOldPSW")), 1),
                        a(_, { name: "arrow", color: "var(--text_color_L2)" }),
                      ]
                    ))
                  : (o(),
                    i(
                      "div",
                      {
                        key: 1,
                        class: "LoginP-container-remember",
                        onClick:
                          u[4] ||
                          (u[4] = (p) =>
                            n(l).push({ name: "CustomerService" })),
                      },
                      [
                        e("span", null, t(d.$t("contactServicer")), 1),
                        a(_, { name: "arrow", color: "var(--text_color_L2)" }),
                      ]
                    )),
                e("div", Rp, [
                  e("button", { onClick: c }, t(d.$t("saveChanges")), 1),
                ]),
              ]),
            ])
          );
        }
      );
    },
  });
const Dp = E(Op, [
    ["__scopeId", "data-v-5beab1ae"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/main/SettingCenter/LoginPassword/index.vue",
    ],
  ]),
  V1 = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: Dp },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  Mp = { class: "updateP-container" },
  Vp = { class: "updateP-container-tips" },
  jp = { class: "updateP-container-button" },
  Up = { key: 0, class: "Laundry-Con" },
  zp = { class: "Laundry-Con_tip" },
  Gp = { class: "reward" },
  Ep = { class: "money" },
  qp = q({
    __name: "index",
    setup(w) {
      var V, ue, ce, re, se;
      const { t: s } = le(),
        f = Q(),
        m = Le(),
        l = ke().getUserInfo,
        c = y(!1);
      c.value =
        ((V = l == null ? void 0 : l.verifyMethods) == null
          ? void 0
          : V.mobile) == "";
      const r = y(!1),
        v = y(!1);
      v.value =
        ((ue = l == null ? void 0 : l.verifyMethods) == null
          ? void 0
          : ue.mobile) != "";
      const b = y(!1);
      b.value =
        ((ce = l == null ? void 0 : l.verifyMethods) == null
          ? void 0
          : ce.mobile) == "";
      const d = y(!0),
        u = y(!1),
        g = y(""),
        _ = y(!1),
        p = y("");
      p.value =
        ((re = l == null ? void 0 : l.verifyMethods) == null
          ? void 0
          : re.mobile) != ""
          ? s("safetyVerification")
          : s("bindPhone");
      const k = y("");
      k.value =
        ((se = l == null ? void 0 : l.verifyMethods) == null
          ? void 0
          : se.mobile) != ""
          ? "updatePhone"
          : "bindPhone";
      const S = y("public"),
        T = y("succeed"),
        A = () => {
          f.go(-1);
        },
        { isShowSMS: C, registerState: M } = lt();
      M();
      async function I() {
        var Z;
        if (!g.value.trim())
          return _e({
            message: s("noVerifyCodeFound"),
            wordBreak: "break-word",
          });
        (await Y(
          On({
            userName:
              ((Z = l == null ? void 0 : l.verifyMethods) == null
                ? void 0
                : Z.mobile) ||
              localStorage.getItem("numberType") +
                localStorage.getItem("number"),
            smsvCode: g.value,
          })
        )) &&
          ((p.value = s("bindPhone")),
          (k.value = "bindPhone"),
          (v.value = !1),
          (u.value = !1),
          (c.value = !0),
          (d.value = !1),
          (b.value = !0),
          (g.value = ""),
          (R.PhoneNumber = ""),
          m.setCountDown(0)),
          (u.value = !1);
      }
      const R = ge({
        PhoneNumber: "",
        numberType: localStorage.getItem("numberType"),
      });
      async function J() {
        var Z;
        if (!g.value.trim())
          return _e({
            message: s("noVerifyCodeFound"),
            wordBreak: "break-word",
          });
        if (!Dn(R.numberType, R.PhoneNumber.trim().length))
          return _e({ message: s("wrongTel"), wordBreak: "break-word" });
        (await Y(
          Mn({ phone: R.numberType + R.PhoneNumber, smsvCode: g.value })
        )) &&
          (((Z = l == null ? void 0 : l.verifyMethods) == null
            ? void 0
            : Z.mobile) != ""
            ? (Te(s("rpdsucceed")), f.push({ name: "main" }))
            : (r.value = !0));
      }
      const j = (ae) => {
          R.numberType = ae;
        },
        K = (ae) => {
          R.PhoneNumber = ae;
        },
        F = async () => {
          var pe;
          let ae = c.value
            ? R.numberType.replace("+", "") + R.PhoneNumber
            : (pe = l == null ? void 0 : l.verifyMethods) == null
            ? void 0
            : pe.mobile;
          const Z = ae.length;
          if (Z < 10 || Z > 14)
            return _e({ message: s("wrongTel"), wordBreak: "break-word" });
          if (
            await Y(
              ot({
                phone: ae,
                codeType: c.value ? Ie.bindEmailMmobile : Ie.resetEmailMmobile,
              })
            )
          )
            Te(s("sendSuccess"));
          else return -1;
        },
        H = () => {
          f.push({ name: "main" }), (r.value = !1);
        };
      return (
        de(() => {
          m.setCountDown(0);
        }),
        (ae, Z) => {
          const ie = B("NavBar");
          return (
            o(),
            i("div", Mp, [
              a(
                ie,
                {
                  title: p.value,
                  class: "white",
                  "left-arrow": "",
                  onClickLeft: A,
                },
                null,
                8,
                ["title"]
              ),
              O(
                e(
                  "div",
                  null,
                  [
                    a(
                      Tt,
                      {
                        "show-validate": _.value,
                        "onUpdate:showValidate":
                          Z[0] || (Z[0] = (pe) => (_.value = pe)),
                        typeP: k.value,
                        number: R.PhoneNumber,
                        "number-type": R.numberType,
                        onChangeT: j,
                        onChangeN: K,
                      },
                      null,
                      8,
                      ["show-validate", "typeP", "number", "number-type"]
                    ),
                  ],
                  512
                ),
                [[oe, c.value]]
              ),
              n(C)
                ? (o(),
                  he(
                    We,
                    {
                      key: 0,
                      value: g.value,
                      "onUpdate:value": Z[1] || (Z[1] = (pe) => (g.value = pe)),
                      typeP: k.value,
                      isShowVerifyT: d.value,
                      sendFunc: F,
                      number: R.PhoneNumber,
                      numberType: R.numberType,
                    },
                    null,
                    8,
                    ["value", "typeP", "isShowVerifyT", "number", "numberType"]
                  ))
                : N("v-if", !0),
              O(
                e(
                  "div",
                  Vp,
                  [e("span", null, t(ae.$t("tipVerifyCodeRequired")), 1)],
                  512
                ),
                [[oe, u.value]]
              ),
              e("div", jp, [
                O(e("button", { onClick: I }, t(ae.$t("nextStep")), 513), [
                  [oe, v.value],
                ]),
                O(e("button", { onClick: J }, t(ae.$t("complete")), 513), [
                  [oe, b.value],
                ]),
              ]),
              a(
                At,
                {
                  show: r.value,
                  "onUpdate:show": Z[2] || (Z[2] = (pe) => (r.value = pe)),
                  onConfirm: H,
                  "show-cancel-btn": !1,
                  confirmText: "confirm",
                  pathname: S.value,
                  picname: T.value,
                  title: ae.$t("bindsuccess"),
                },
                {
                  content: z(() => {
                    var pe, ye;
                    return [
                      ((pe = n(l)) == null ? void 0 : pe.bindReward) > 0
                        ? (o(),
                          i("div", Up, [
                            e("div", zp, [
                              e("div", Gp, t(ae.$t("award")), 1),
                              e(
                                "div",
                                Ep,
                                t(
                                  n(D)(
                                    (ye = n(l)) == null ? void 0 : ye.bindReward
                                  )
                                ),
                                1
                              ),
                            ]),
                          ]))
                        : N("v-if", !0),
                    ];
                  }),
                  _: 1,
                },
                8,
                ["show", "pathname", "picname", "title"]
              ),
            ])
          );
        }
      );
    },
  });
const Fp = E(qp, [
    ["__scopeId", "data-v-90d7db2e"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/main/SettingCenter/UpdatePhone/index.vue",
    ],
  ]),
  j1 = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: Fp },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  Wp = { class: "StrongBoxAbout__container" },
  Hp = { class: "StrongBoxAbout__container-dailyRate" },
  Xp = { class: "StrongBoxAbout__container-header income" },
  Yp = { class: "StrongBoxAbout__container-detail" },
  Kp = { class: "StrongBoxAbout__container-detail-text" },
  Qp = { class: "StrongBoxAbout__container-detail-text" },
  Jp = { class: "StrongBoxAbout__container-detail-text" },
  Zp = { class: "StrongBoxAbout__container-header transferIn" },
  em = { class: "StrongBoxAbout__container-detail" },
  tm = { class: "StrongBoxAbout__container-detail-text" },
  nm = { class: "StrongBoxAbout__container-detail-container" },
  sm = { class: "StrongBoxAbout__container-detail-container-tip" },
  om = { class: "StrongBoxAbout__container-header transferOut" },
  am = { class: "StrongBoxAbout__container-detail" },
  im = { class: "StrongBoxAbout__container-detail-text" },
  lm = { class: "StrongBoxAbout__container-detail-container" },
  rm = { class: "StrongBoxAbout__container-detail-container-tip red" },
  cm = { class: "StrongBoxAbout__container-header safety" },
  dm = { class: "StrongBoxAbout__container-detail" },
  um = { class: "StrongBoxAbout__container-detail-text" },
  _m = { class: "StrongBoxAbout__container-detail-text" },
  vm = q({
    __name: "index",
    setup(w) {
      const s = Q(),
        f = y(0),
        m = y(!1);
      function h() {
        s.go(-1);
      }
      const l = async () => {
        const c = await Y(St());
        (f.value = c.data.dayShareRate),
          (m.value = c.data.isOpenNewSetting === "1");
      };
      return (
        de(() => {
          l();
        }),
        (c, r) => {
          const v = B("NavBar");
          return (
            o(),
            i("div", Wp, [
              a(
                v,
                {
                  title: c.$t("titleLearnAboutVault"),
                  placeholder: !1,
                  "left-arrow": "",
                  onClickLeft: h,
                },
                null,
                8,
                ["title"]
              ),
              e(
                "div",
                Hp,
                t(
                  m.value
                    ? c.$t("tipMinimumIncome2") +
                        n(Be)((f.value * 100) / 48, 3, 1) +
                        "%"
                    : c.$t("tipMinimumIncome") +
                        (f.value && n(Be)(f.value * 100, 2, 1)) +
                        "%"
                ),
                1
              ),
              e("div", Xp, t(c.$t("income")), 1),
              e("div", Yp, [
                e("div", Kp, t(c.$t("strongBoxAboutTip")), 1),
                e(
                  "div",
                  Qp,
                  t(
                    c.$t("tipEarningsCaculatedEveryMinites", [
                      m.value ? "30" : "1",
                    ])
                  ),
                  1
                ),
                e(
                  "div",
                  Jp,
                  t(c.$t("tipEarningSettledAfterTransferInOrOut")),
                  1
                ),
              ]),
              e("div", Zp, t(c.$t("transferIn")), 1),
              e("div", em, [
                e("div", tm, t(c.$t("tipBalanceTransferInUnits")), 1),
                e("div", nm, [
                  e("div", sm, t(c.$t("example")), 1),
                  e(
                    "div",
                    null,
                    t(c.$t("tipTransferAmountMustBeMultipleOfCopies")),
                    1
                  ),
                ]),
              ]),
              e("div", om, t(c.$t("transferOut")), 1),
              e("div", am, [
                e(
                  "div",
                  im,
                  t(
                    m.value
                      ? c.$t("safeNewTip2")
                      : c.$t("tipTransferAnytimeGuarantedUnderSolidIncomes")
                  ),
                  1
                ),
                e("div", lm, [
                  e("div", rm, t(c.$t("friendlyReminds")), 1),
                  e(
                    "div",
                    null,
                    t(
                      c.$t("tipPlsDoNotTransferInOutFrequently", [
                        m.value ? 30 : 1,
                      ])
                    ),
                    1
                  ),
                ]),
              ]),
              e("div", cm, t(c.$t("security")), 1),
              e("div", dm, [
                e("div", um, t(c.$t("tipFundSaftyEnsuredBySecurityTeam")), 1),
                e("div", _m, t(c.$t("tipTransferIntoVaultToEnsureSafety")), 1),
              ]),
            ])
          );
        }
      );
    },
  });
const pm = E(vm, [
    ["__scopeId", "data-v-7b17e822"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/main/StrongBox/StrongBoxAbout/index.vue",
    ],
  ]),
  U1 = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: pm },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  mm = { class: "infiniteScroll__loading" },
  fm = q({
    __name: "InfiniteScroll",
    props: {
      distance: { type: Number, required: !0 },
      loading: { type: Boolean, required: !0 },
      finished: { type: Boolean, required: !0 },
      page: { type: Number, required: !0 },
      onArrivedBottom: { type: Function, required: !0 },
    },
    setup(w) {
      const s = w,
        f = y(!1),
        m = y(null),
        { bottom: h } = jt(m);
      return (
        Ut(h, (l) => {
          const { innerHeight: c } = window;
          f.value ||
            (l <= c + s.distance &&
              s.page >= 1 &&
              !s.loading &&
              !s.finished &&
              (s.onArrivedBottom(),
              (f.value = !0),
              setTimeout(() => {
                f.value = !1;
              }, 500)));
        }),
        (l, c) => {
          const r = B("van-loading");
          return (
            o(),
            i(
              "div",
              { class: "infiniteScroll", ref_key: "scrollRef", ref: m },
              [
                Me(l.$slots, "content", {}, void 0, !0),
                Me(
                  l.$slots,
                  "loading",
                  {},
                  () => [
                    e("div", mm, [
                      l.loading && !l.finished
                        ? (o(), he(r, { key: 0, class: "z-50" }))
                        : l.finished
                        ? (o(),
                          i(
                            "div",
                            { key: 1, ref: "pullTextRef" },
                            t(l.$t("noMoreThere")),
                            513
                          ))
                        : N("v-if", !0),
                    ]),
                  ],
                  !0
                ),
              ],
              512
            )
          );
        }
      );
    },
  });
const gm = E(fm, [
    ["__scopeId", "data-v-a2f37f81"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/components/common/InfiniteScroll.vue",
    ],
  ]),
  hm = { class: "StrongBoxRecord__container" },
  ym = { class: "StrongBoxRecord__container-overview" },
  $m = { class: "StrongBoxRecord__container-overview-detail" },
  bm = { key: 1 },
  wm = q({
    __name: "index",
    setup(w) {
      const { t: s } = le(),
        f = Q(),
        m = y(!1),
        { value: h } = ft({ status: 3 }),
        l = y(`${h[0]}  ${s("year")} ${h[1]}  ${s("month")}`),
        c = y(h),
        r = y([]),
        v = y(0),
        b = y(0),
        d = y(0),
        u = y(1),
        g = y(!1),
        _ = y(!1),
        p = f.currentRoute.value.query.isNew || !1,
        k = localStorage.getItem("language");
      function S(I, R) {
        if (I === "year")
          switch (k) {
            case "vi":
              R.text = s("year") + " " + R.text;
              break;
            case "en":
              R.text = s("year") + " " + R.text;
              break;
            default:
              R.text += s("year");
          }
        if (I === "month")
          switch (k) {
            case "vi":
              R.text = s("month") + " " + R.text;
              break;
            case "en":
              R.text = s("month") + " " + R.text;
              break;
            default:
              R.text += s("month");
          }
        return R;
      }
      const T = () => {
          m.value = !1;
        },
        A = ({ selectedOptions: I }) => {
          m.value = !1;
          let [{ text: R }, { text: J }] = I;
          J.startsWith("0") && (J = J.replace("0", "")), (l.value = R + J), M();
        };
      function C() {
        f.go(-1);
      }
      const M = async () => {
        const I = `${c.value[0]}-${c.value[1]}`,
          [R, J] = await yt(Vn({ month: I, pageNo: u.value, pageSize: 20 }));
        J &&
          ((r.value = J.list),
          (v.value = J.extend2),
          (b.value = J.extend3),
          (d.value = J.extend1),
          (_.value = !1),
          u.value >= J.totalPage ? (g.value = !0) : u.value++);
      };
      return (
        de(async () => {
          M();
        }),
        (I, R) => {
          const J = B("NavBar"),
            j = B("van-date-picker"),
            K = B("van-popup"),
            F = ve("lazy");
          return (
            o(),
            i("div", hm, [
              a(
                J,
                {
                  title: n(s)("vaultRecords"),
                  placeholder: !1,
                  "left-arrow": "",
                  onClickLeft: C,
                },
                null,
                8,
                ["title"]
              ),
              e("div", ym, [
                e(
                  "div",
                  {
                    class: "StrongBoxRecord__container-overview-date",
                    onClick: R[0] || (R[0] = (H) => (m.value = !0)),
                  },
                  [
                    x(t(l.value) + " ", 1),
                    O(e("img", null, null, 512), [
                      [F, n(fe)("main", "dropDown")],
                    ]),
                  ]
                ),
                e("div", $m, [
                  e("div", null, [
                    e("div", null, t(n(tt)(v.value || 0)), 1),
                    e("div", null, t(n(s)("transferIn")), 1),
                  ]),
                  e("div", null, [
                    e("div", null, t(n(tt)(b.value || 0)), 1),
                    e("div", null, t(n(s)("transferOut")), 1),
                  ]),
                  e("div", null, [
                    e("div", null, t(n(tt)(d.value || 0)), 1),
                    e("div", null, t(n(s)("income")), 1),
                  ]),
                ]),
              ]),
              e(
                "div",
                {
                  class: X([
                    "StrongBoxRecord__container-detailList",
                    { empty: !r.value.length },
                  ]),
                },
                [
                  r.value.length
                    ? (o(),
                      i(
                        G,
                        { key: 0 },
                        [
                          r.value.length > 0
                            ? (o(),
                              he(
                                gm,
                                {
                                  key: 0,
                                  class: "sysMessage__container-msgWrapper",
                                  distance: 100,
                                  "on-arrived-bottom": M,
                                  loading: _.value,
                                  finished: g.value,
                                  page: u.value,
                                },
                                {
                                  content: z(() => [
                                    (o(!0),
                                    i(
                                      G,
                                      null,
                                      W(
                                        r.value,
                                        (H, V) => (
                                          o(),
                                          he(
                                            Lt,
                                            {
                                              isOpenNewSetting: n(p),
                                              class:
                                                "StrongBoxRecord__container-detailList-item",
                                              key: V,
                                              detail: H,
                                            },
                                            null,
                                            8,
                                            ["isOpenNewSetting", "detail"]
                                          )
                                        )
                                      ),
                                      128
                                    )),
                                  ]),
                                  _: 1,
                                },
                                8,
                                ["loading", "finished", "page"]
                              ))
                            : N("v-if", !0),
                        ],
                        64
                      ))
                    : (o(), i("div", bm, [a(it)])),
                ],
                2
              ),
              a(
                K,
                {
                  show: m.value,
                  "onUpdate:show": R[2] || (R[2] = (H) => (m.value = H)),
                  round: "",
                  position: "bottom",
                },
                {
                  default: z(() => [
                    a(
                      j,
                      {
                        modelValue: c.value,
                        "onUpdate:modelValue":
                          R[1] || (R[1] = (H) => (c.value = H)),
                        title: n(s)("pickDate"),
                        "columns-type": ["year", "month"],
                        formatter: S,
                        onCancel: T,
                        onConfirm: A,
                      },
                      null,
                      8,
                      ["modelValue", "title"]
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
const km = E(wm, [
    ["__scopeId", "data-v-566f6513"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/main/StrongBox/StrongBoxRecord/index.vue",
    ],
  ]),
  z1 = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: km },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  Sm = { class: "jackpot-rule" },
  Cm = { class: "rule-bannerMain" },
  Tm = { class: "rule-content" },
  xm = { class: "rule-content-top" },
  Am = { class: "rule-content-top-right" },
  Nm = { class: "rule-content-tip" },
  Bm = { class: "jackpot-rule-wrap" },
  Im = { class: "title" },
  Lm = { class: "table-container" },
  Pm = { class: "table-title" },
  Rm = { class: "jackpot-rule-owener" },
  Om = q({
    __name: "index",
    setup(w) {
      const s = Q(),
        { getRuleList: f, ruleList: m, gotoCustom: h } = Ct(),
        l = sessionStorage.getItem("dollarSign"),
        c = (r) => {
          const [v, b] = r.split("-");
          return `${v}X-${b}X`;
        };
      return (
        de(() => f()),
        (r, v) => {
          const b = B("NavBar"),
            d = B("svg-icon");
          return (
            o(),
            i("div", Sm, [
              a(
                b,
                {
                  title: r.$t("ruleillustrate"),
                  "left-arrow": "",
                  onClickLeft: v[0] || (v[0] = (u) => n(s).go(-1)),
                },
                null,
                8,
                ["title"]
              ),
              e("div", Cm, [
                e("div", Tm, [
                  e("div", xm, [
                    e("div", Am, [
                      e("h3", null, t(r.$t("superjackpot")), 1),
                      e("p", null, t(r.$t("ruleillustrate1")), 1),
                    ]),
                  ]),
                  e("div", Nm, [
                    a(d, { name: "warningTriangle" }),
                    e("p", null, t(r.$t("ruleillustrate2")), 1),
                  ]),
                ]),
              ]),
              e("div", Bm, [
                e("div", Im, [
                  a(d, { name: "superJackpotRule" }),
                  x(" " + t(r.$t("winTips5")), 1),
                ]),
                e("div", Lm, [
                  e("div", Pm, [
                    e("div", null, t(r.$t("winningrate")), 1),
                    e("div", null, t(r.$t("betAmounts")), 1),
                    e("div", null, t(r.$t("winTips5")), 1),
                  ]),
                  (o(!0),
                  i(
                    G,
                    null,
                    W(
                      n(m),
                      (u, g) => (
                        o(),
                        i("div", { class: "table-content", key: g }, [
                          e("div", null, t(c(u.multipleName)), 1),
                          e(
                            "div",
                            null,
                            t(n(l)) +
                              t(
                                u.betAmountName.split("-")[0] +
                                  "-" +
                                  n(l) +
                                  u.betAmountName.split("-")[1]
                              ),
                            1
                          ),
                          e("div", null, t(n(D)(u.awardAmount)), 1),
                        ])
                      )
                    ),
                    128
                  )),
                ]),
                e("div", Rm, [
                  a(d, { name: "rightTriangle" }),
                  x(" " + t(r.$t("ruleillustaate3")), 1),
                ]),
                e(
                  "div",
                  {
                    class: "jackpot-rule-custom",
                    onClick: v[1] || (v[1] = (...u) => n(h) && n(h)(...u)),
                  },
                  [
                    N(
                      ` <img :src="getIconsPublic('svg', 'serverIcon', 'svg')"> `
                    ),
                    a(d, { name: "customerPublic" }),
                    x(" " + t(r.$t("contactServicer")), 1),
                  ]
                ),
              ]),
            ])
          );
        }
      );
    },
  });
const Dm = E(Om, [
    ["__scopeId", "data-v-bc9939e5"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/main/SuperJackpot/rule/index.vue",
    ],
  ]),
  G1 = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: Dm },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  Mm = (w) => (Se("data-v-7c5c25a2"), (w = w()), Ce(), w),
  Vm = { class: "jackpot-star" },
  jm = { class: "jackpot-star-list" },
  Um = { class: "starheader" },
  zm = ["data-img"],
  Gm = { class: "nickname" },
  Em = Mm(() => e("div", { class: "solidline" }, null, -1)),
  qm = { class: "starcontent" },
  Fm = { class: "rowcontent" },
  Wm = { class: "label" },
  Hm = { class: "name" },
  Xm = { class: "rowcontent" },
  Ym = { class: "label" },
  Km = { class: "multiple" },
  Qm = { class: "rowcontent" },
  Jm = { class: "label" },
  Zm = { class: "money" },
  e1 = { class: "rowcontent" },
  t1 = { class: "label" },
  n1 = { class: "time" },
  s1 = q({
    __name: "index",
    setup(w) {
      const s = Q(),
        f = y([]),
        m = ge({ pageSize: 10, isAll: !0 });
      return (h, l) => {
        const c = B("NavBar"),
          r = ve("lazy");
        return (
          o(),
          i("div", Vm, [
            a(
              c,
              {
                title: h.$t("winningstar"),
                "left-arrow": "",
                onClickLeft: l[0] || (l[0] = (v) => n(s).go(-1)),
              },
              null,
              8,
              ["title"]
            ),
            a(
              rt,
              {
                api: n(Un),
                list: f.value,
                "onUpdate:list": l[1] || (l[1] = (v) => (f.value = v)),
                "page-query": m,
                "onUpdate:pageQuery": l[2] || (l[2] = (v) => (m = v)),
              },
              {
                content: z(() => [
                  e("div", jm, [
                    (o(!0),
                    i(
                      G,
                      null,
                      W(
                        f.value,
                        (v, b) => (
                          o(),
                          i("div", { class: "star-item", key: b }, [
                            e("div", Um, [
                              O(
                                e(
                                  "img",
                                  { "data-img": n(fe)("main/Avatar", "1") },
                                  null,
                                  8,
                                  zm
                                ),
                                [[r, n(fe)("main/Avatar", v.userPhoto)]]
                              ),
                              e("div", Gm, t(n(jn)(v.userName)), 1),
                            ]),
                            Em,
                            e("div", qm, [
                              e("div", Fm, [
                                e("div", Wm, t(h.$t("gamename")), 1),
                                e("div", Hm, t(v.gameName), 1),
                              ]),
                              e("div", Xm, [
                                e("div", Ym, t(h.$t("Winningmultiple")), 1),
                                e("div", Km, t(v.multiple + "X"), 1),
                              ]),
                              e("div", Qm, [
                                e("div", Jm, t(h.$t("winTips5")), 1),
                                e("div", Zm, t(n(D)(v.bonusAmount)), 1),
                              ]),
                              e("div", e1, [
                                e("div", t1, t(h.$t("winningtime")), 1),
                                e("div", n1, t(v.createTime), 1),
                              ]),
                            ]),
                          ])
                        )
                      ),
                      128
                    )),
                  ]),
                ]),
                _: 1,
              },
              8,
              ["api", "list", "page-query"]
            ),
          ])
        );
      };
    },
  });
const o1 = E(s1, [
    ["__scopeId", "data-v-7c5c25a2"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/main/SuperJackpot/star/index.vue",
    ],
  ]),
  E1 = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: o1 },
      Symbol.toStringTag,
      { value: "Module" }
    )
  );
export {
  Ss as A,
  D1 as B,
  M1 as C,
  V1 as D,
  j1 as E,
  U1 as F,
  z1 as G,
  G1 as H,
  E1 as I,
  u1 as a,
  _1 as b,
  v1 as c,
  p1 as d,
  m1 as e,
  f1 as f,
  g1 as g,
  h1 as h,
  d1 as i,
  y1 as j,
  $1 as k,
  b1 as l,
  w1 as m,
  k1 as n,
  S1 as o,
  C1 as p,
  T1 as q,
  x1 as r,
  A1 as s,
  N1 as t,
  B1 as u,
  I1 as v,
  L1 as w,
  P1 as x,
  R1 as y,
  O1 as z,
};
//# sourceMappingURL=page-main-8cb40a2e.js.map
