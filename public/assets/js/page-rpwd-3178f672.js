import {
  R as M,
  r as v,
  N as Y,
  Y as W,
  I as R,
  aD as q,
  C as H,
  P as K,
  ai as J,
  T as A,
  o as h,
  m as y,
  X as d,
  J as i,
  af as I,
  ap as B,
  n as r,
  W as p,
  ac as j,
  ad as G,
  aE as Z,
  t as c,
  Q as E,
  ak as ee,
  al as se,
  ae as T,
  aa as F,
} from "./common.modules-808d772c.js";
import {
  P as ne,
  c as x,
  V as le,
  E as ie,
  b as ue,
  d as de,
} from "./page-login-71cae96e.js";
import {
  u as V,
  G as $,
  A as N,
  bd as me,
  be as ae,
  bf as te,
  br as oe,
  _ as z,
  bD as ce,
  bk as pe,
  T as ve,
} from "./page-activity-13d9fcea.js";
import { v as D, a as X } from "./page-home-0b189372.js";
import "./chunk.lottie-815c6f41.js";
import "./native/index-641666a6.js";
import "./en-0a38101b.js";
window.getBuildInfo = function () {
  return {
    buildTime: "2/27/2025, 7:58:22 PM",
    branch: " commitId:833835e132241b764ac1a21b6d8d710c9861a259",
  };
};
const we = (w) => (ee("data-v-e7fb7c52"), (w = w()), se(), w),
  _e = { class: "register__container" },
  ge = { class: "register__container-tip" },
  be = we(() => r("div", { class: "tipbg" }, null, -1)),
  fe = { class: "register__container-tips" },
  he = { class: "register__container-remember" },
  ye = { class: "register__container-button" },
  ke = M({
    __name: "ResetPassword",
    setup(w, { expose: k }) {
      const C = v("reset"),
        { t: n } = Y(),
        s = V(),
        l = W(),
        _ = v(!1),
        S = $(),
        b = v(!1),
        m = v(!1),
        e = v({
          numberType: s.userForm.numberType,
          number: "",
          password: "",
          rePassword: "",
          smsvcode: "",
        });
      sessionStorage.getItem("rpwd") &&
        ((e.value = JSON.parse(sessionStorage.getItem("rpwd") || "")),
        sessionStorage.setItem("rpwd", "")),
        R(
          () => s.rPwdForm.numberType,
          (t) => {
            !e.value.numberType && (e.value.numberType = t);
          },
          { flush: "post" }
        );
      const a = async () => {
        const t = (e.value.number.trim() + e.value.numberType).length;
        if (t < 10 || t > 14)
          return (
            s.setCountDown(0),
            c({ message: n("wrongTel"), wordBreak: "break-word" })
          );
        (await N(
          me({
            phone: e.value.numberType + e.value.number,
            codeType: ae.resetPassword,
          })
        ))
          ? E(n("sendSuccess"))
          : setTimeout(() => {
              s.setCountDown(0);
            }, 500);
      };
      async function g() {
        const t = (e.value.number.trim() + e.value.numberType).length;
        if (t < 10 || t > 14)
          return c({ message: n("wrongTel"), wordBreak: "break-word" });
        if (!e.value.number.trim() || _.value) {
          _.value = !0;
          return;
        }
        if (s.isOpenForgetPasswordSMSState)
          if (e.value.smsvcode.trim()) {
            if (e.value.smsvcode.trim().length != 6)
              return c({
                message: n("verifyCode6Digits"),
                wordBreak: "break-word",
              });
          } else
            return c({ message: n("registerTip1"), wordBreak: "break-word" });
        if (!e.value.password.trim())
          return c({ message: n("registerTip2"), wordBreak: "break-word" });
        if (!D.passReg3.test(e.value.password)) {
          m.value = !0;
          return;
        }
        if (!e.value.rePassword.trim())
          return c({ message: n("registerTip3"), wordBreak: "break-word" });
        if (e.value.password !== e.value.rePassword) {
          b.value = !0;
          return;
        } else b.value = !1;
        if (!s.userForm.termAndPolicy)
          return c({ message: n("registerDesc1"), wordBreak: "break-word" });
        const { numberType: o, number: f, password: u, smsvcode: Q } = e.value;
        let re = {
          username: o + f.trim(),
          password: u,
          smsvcode: Q,
          type: "mobile",
        };
        (await N(te(re))) &&
          (localStorage.getItem("token") &&
            (await oe({}),
            (S.token = ""),
            (s.userForm.vCode = ""),
            s.loginout(),
            localStorage.setItem("isToLogin", "1"),
            $().setToken("")),
          l.push("/login"),
          E(n("rpdsucceed")));
      }
      q(window, "keydown", (t) => {
        t.key == "Enter" && g();
      });
      const P = () => {
          l.push({ name: "About-AboutDetail" });
        },
        O = (t) => {
          e.value.numberType = t;
        },
        L = (t) => {
          e.value.number = t;
        };
      H(() => {
        s.setCountDown(0);
      });
      let U = R(
        () => e.value.number,
        (t) => {
          s.setCountDown(0);
        },
        { flush: "post" }
      );
      return (
        K(() => {
          U();
        }),
        J((t, o) => {
          t.name == "About-AboutDetail"
            ? sessionStorage.setItem("rpwd", JSON.stringify(e.value))
            : sessionStorage.setItem("rpwd", "");
        }),
        k({ showPhoneValidate: _ }),
        (t, o) => {
          const f = A("van-checkbox");
          return (
            h(),
            y("div", _e, [
              d(
                ne,
                {
                  "show-validate": _.value,
                  "onUpdate:showValidate":
                    o[0] || (o[0] = (u) => (_.value = u)),
                  "number-type": e.value.numberType,
                  number: e.value.number,
                  type: C.value,
                  onChangeT: O,
                  onChangeN: L,
                },
                null,
                8,
                ["show-validate", "number-type", "number", "type"]
              ),
              d(
                x,
                {
                  value: e.value.password,
                  "onUpdate:value":
                    o[1] || (o[1] = (u) => (e.value.password = u)),
                  label: i(n)("newPSWRest"),
                },
                null,
                8,
                ["value", "label"]
              ),
              I(
                r("div", ge, [be, r("span", null, p(i(n)("pswRule")), 1)], 512),
                [[B, m.value]]
              ),
              d(
                x,
                {
                  value: e.value.rePassword,
                  "onUpdate:value":
                    o[2] || (o[2] = (u) => (e.value.rePassword = u)),
                  label: i(n)("newPSWconfirm"),
                },
                null,
                8,
                ["value", "label"]
              ),
              I(
                r(
                  "div",
                  fe,
                  [r("span", null, p(i(n)("unmatchedInput")), 1)],
                  512
                ),
                [[B, b.value]]
              ),
              d(
                le,
                {
                  value: e.value.smsvcode,
                  "onUpdate:value":
                    o[3] || (o[3] = (u) => (e.value.smsvcode = u)),
                  number: e.value.number,
                  sendFunc: a,
                  numberType: e.value.numberType,
                  loginType: "1",
                },
                null,
                8,
                ["value", "number", "numberType"]
              ),
              r("div", he, [
                d(
                  f,
                  {
                    modelValue: i(s).userForm.termAndPolicy,
                    "onUpdate:modelValue":
                      o[5] || (o[5] = (u) => (i(s).userForm.termAndPolicy = u)),
                  },
                  {
                    default: j(() => [
                      G(p(i(n)("readNagree")) + " ", 1),
                      r(
                        "span",
                        { onClick: o[4] || (o[4] = Z((u) => P(), ["stop"])) },
                        p(i(n)("desPrivacy")),
                        1
                      ),
                    ]),
                    _: 1,
                  },
                  8,
                  ["modelValue"]
                ),
              ]),
              r("div", ye, [r("button", { onClick: g }, p(i(n)("reset")), 1)]),
            ])
          );
        }
      );
    },
  });
const Se = z(ke, [
    ["__scopeId", "data-v-e7fb7c52"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/components/Login/ResetPassword.vue",
    ],
  ]),
  Pe = (w) => (ee("data-v-470fd154"), (w = w()), se(), w),
  Te = { class: "register__container" },
  Ce = { class: "register__container-tip" },
  Ie = Pe(() => r("div", { class: "tipbg" }, null, -1)),
  Be = { class: "register__container-tips" },
  $e = { class: "register__container-remember" },
  Fe = { class: "register__container-button" },
  De = M({
    __name: "ResetEmailPassword",
    setup(w, { expose: k }) {
      const { registerState: C } = ce();
      C();
      const n = v("reset"),
        { t: s } = Y(),
        l = V(),
        _ = $(),
        S = W(),
        b = v(!1),
        m = v(!1),
        e = v(!1),
        a = v({
          numberType: l.userForm.numberType,
          number: "",
          email: "",
          password: "",
          rePassword: "",
          smsvcode: "",
        });
      sessionStorage.getItem("rpwd") &&
        ((a.value = JSON.parse(sessionStorage.getItem("rpwd") || "")),
        sessionStorage.setItem("rpwd", "")),
        R(
          () => l.rPwdForm.numberType,
          (t) => {
            !a.value.numberType && (a.value.numberType = t);
          },
          { flush: "post" }
        );
      const g = async () => {
        if (!D.email1.test(a.value.email))
          return (
            l.setCountEmailDown(0),
            c({ message: s(X.email), wordBreak: "break-word" })
          );
        (await N(pe({ email: a.value.email, emailType: ae.resetPassword })))
          ? E(s("sendSuccess"))
          : setTimeout(() => {
              l.setCountEmailDown(0);
            }, 500);
      };
      async function P() {
        if (!D.email1.test(a.value.email))
          return c({ message: s(X.email), wordBreak: "break-word" });
        if (l.isOpenForgetPasswordEmailState)
          if (a.value.smsvcode.trim()) {
            if (a.value.smsvcode.trim().length != 6)
              return c({
                message: s("verifyCode6Digits"),
                wordBreak: "break-word",
              });
          } else
            return c({ message: s("registerTip6"), wordBreak: "break-word" });
        if (!a.value.password.trim())
          return c({ message: s("registerTip2"), wordBreak: "break-word" });
        if (!D.passReg3.test(a.value.password)) {
          e.value = !0;
          return;
        }
        if (!a.value.rePassword.trim())
          return c({ message: s("registerTip3"), wordBreak: "break-word" });
        if (a.value.password !== a.value.rePassword) {
          m.value = !0;
          return;
        } else m.value = !1;
        if (!l.userForm.termAndPolicy)
          return c({ message: s("registerDesc1"), wordBreak: "break-word" });
        const { email: t, password: o, smsvcode: f } = a.value;
        let u = { username: t.trim(), password: o, type: "email", smsvcode: f };
        (await N(te(u))) &&
          (localStorage.getItem("token") &&
            (await oe({}),
            (_.token = ""),
            (l.userForm.vCode = ""),
            l.loginout(),
            localStorage.setItem("isToLogin", "1"),
            $().setToken("")),
          S.push("/login"),
          E(s("rpdsucceed")));
      }
      q(window, "keydown", (t) => {
        t.key == "Enter" && P();
      });
      const O = () => {
          S.push({ name: "About-AboutDetail" });
        },
        L = (t) => {
          a.value.email = t;
        };
      H(() => {
        l.setCountEmailDown(0);
      });
      let U = R(
        () => a.value.email,
        (t) => {
          l.setCountEmailDown(0);
        },
        { flush: "post" }
      );
      return (
        K(() => {
          U();
        }),
        J((t, o) => {
          t.name == "About-AboutDetail"
            ? sessionStorage.setItem("rpwd", JSON.stringify(a.value))
            : sessionStorage.setItem("rpwd", "");
        }),
        k({ showPhoneValidate: b }),
        (t, o) => {
          const f = A("van-checkbox");
          return (
            h(),
            y("div", Te, [
              d(
                ie,
                {
                  ref: "email",
                  type: n.value,
                  email: a.value.email,
                  onChangeN: L,
                },
                null,
                8,
                ["type", "email"]
              ),
              d(
                x,
                {
                  value: a.value.password,
                  "onUpdate:value":
                    o[0] || (o[0] = (u) => (a.value.password = u)),
                  label: i(s)("newPSWRest"),
                },
                null,
                8,
                ["value", "label"]
              ),
              I(
                r("div", Ce, [Ie, r("span", null, p(i(s)("pswRule")), 1)], 512),
                [[B, e.value]]
              ),
              d(
                x,
                {
                  value: a.value.rePassword,
                  "onUpdate:value":
                    o[1] || (o[1] = (u) => (a.value.rePassword = u)),
                  label: i(s)("newPSWconfirm"),
                },
                null,
                8,
                ["value", "label"]
              ),
              I(
                r(
                  "div",
                  Be,
                  [r("span", null, p(i(s)("unmatchedInput")), 1)],
                  512
                ),
                [[B, m.value]]
              ),
              d(
                ue,
                {
                  value: a.value.smsvcode,
                  "onUpdate:value":
                    o[2] || (o[2] = (u) => (a.value.smsvcode = u)),
                  sendFunc: g,
                  email: a.value.email,
                },
                null,
                8,
                ["value", "email"]
              ),
              r("div", $e, [
                d(
                  f,
                  {
                    modelValue: i(l).userForm.termAndPolicy,
                    "onUpdate:modelValue":
                      o[4] || (o[4] = (u) => (i(l).userForm.termAndPolicy = u)),
                  },
                  {
                    default: j(() => [
                      G(p(i(s)("readNagree")) + " ", 1),
                      r(
                        "span",
                        { onClick: o[3] || (o[3] = Z((u) => O(), ["stop"])) },
                        p(i(s)("desPrivacy")),
                        1
                      ),
                    ]),
                    _: 1,
                  },
                  8,
                  ["modelValue"]
                ),
              ]),
              r("div", Fe, [r("button", { onClick: P }, p(i(s)("reset")), 1)]),
            ])
          );
        }
      );
    },
  });
const Re = z(De, [
    ["__scopeId", "data-v-470fd154"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/components/Login/ResetEmailPassword.vue",
    ],
  ]),
  Ae = { class: "rpwd__C" },
  Ee = { class: "rpwd__C-heading" },
  xe = { class: "rpwd__C-heading__title" },
  Ve = { class: "rpwd__C-heading__subTitle" },
  Ne = { class: "login_container-tab" },
  Oe = { class: "rpwd__C-form" },
  Le = M({
    __name: "index",
    setup(w) {
      const { t: k } = ve.global,
        C = $(),
        n = V();
      n.getRegisterState();
      const s = W(),
        l = v("phone");
      n.isOpenForgetPasswordSMSState || (l.value = "email");
      const _ = v(!0);
      function S() {
        s.go(-1);
      }
      const b = (m) => {
        l.value = m;
      };
      return (
        C.token && (_.value = !1),
        J((m, e, a) => {
          m.name !== "About-AboutDetail" && V().clearRpwdData(), a();
        }),
        (m, e) => {
          const a = A("NavBar"),
            g = A("svg-icon");
          return (
            h(),
            y("div", Ae, [
              d(
                a,
                { onClickLeft: S, leftArrow: !0, headLogo: !0, class: "main" },
                { right: j(() => [d(de)]), _: 1 }
              ),
              r("div", Ee, [
                r("h1", xe, p(i(k)("forgetPSW")), 1),
                r("div", Ve, [
                  r("div", null, p(m.$t("changepasswordphoneoremail")), 1),
                ]),
              ]),
              r("div", Ne, [
                i(n).isOpenForgetPasswordSMSState
                  ? (h(),
                    y(
                      "div",
                      {
                        key: 0,
                        class: T(["tab", [l.value == "phone" ? "active" : ""]]),
                        onClick: e[0] || (e[0] = (P) => b("phone")),
                      },
                      [
                        d(g, { name: "phone" }),
                        r(
                          "div",
                          {
                            class: T([
                              l.value == "phone" ? "phonefont30active" : "",
                            ]),
                          },
                          p(m.$t("changepasswordphone")),
                          3
                        ),
                      ],
                      2
                    ))
                  : F("v-if", !0),
                i(n).isOpenForgetPasswordEmailState
                  ? (h(),
                    y(
                      "div",
                      {
                        key: 1,
                        class: T(["tab", [l.value == "email" ? "active" : ""]]),
                        onClick: e[1] || (e[1] = (P) => b("email")),
                      },
                      [
                        r("div", null, [
                          d(g, { name: "email" }),
                          G(),
                          I(d(g, { name: "user" }, null, 512), [
                            [B, i(n).isOpenExternalAccount],
                          ]),
                        ]),
                        r(
                          "div",
                          {
                            class: T([
                              l.value == "email" ? "emailfont30active" : "",
                            ]),
                          },
                          p(m.$t("changepasswordemail")),
                          3
                        ),
                      ],
                      2
                    ))
                  : F("v-if", !0),
              ]),
              r("div", Oe, [
                i(n).isOpenForgetPasswordSMSState
                  ? (h(),
                    y(
                      "div",
                      {
                        key: 0,
                        class: T([
                          "tab-content",
                          [l.value == "phone" ? "activecontent" : ""],
                        ]),
                      },
                      [d(Se)],
                      2
                    ))
                  : F("v-if", !0),
                i(n).isOpenForgetPasswordEmailState
                  ? (h(),
                    y(
                      "div",
                      {
                        key: 1,
                        class: T([
                          "tab-content",
                          [l.value == "email" ? "activecontent" : ""],
                        ]),
                      },
                      [d(Re)],
                      2
                    ))
                  : F("v-if", !0),
              ]),
            ])
          );
        }
      );
    },
  });
const Xe = z(Le, [
  ["__scopeId", "data-v-928a098a"],
  [
    "__file",
    "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/rpwd/index.vue",
  ],
]);
export { Xe as default };
//# sourceMappingURL=page-rpwd-3178f672.js.map
