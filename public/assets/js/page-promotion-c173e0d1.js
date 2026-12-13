import {
  R as V,
  T as S,
  m as i,
  n as e,
  W as t,
  X as _,
  ad as m,
  o as a,
  Y as G,
  ai as Ie,
  N as Q,
  r as T,
  M as J,
  C as F,
  ab as ue,
  ac as x,
  J as n,
  aj as oe,
  aa as N,
  U as H,
  V as O,
  af as ie,
  ak as Z,
  al as ee,
  v as q,
  aw as Ae,
  ar as Me,
  K as ne,
  ae as se,
  Z as ve,
  aT as Ye,
  aO as Ne,
  aP as Pe,
  a6 as Be,
  I as je,
  aU as He,
  Q as Oe,
  aE as Ue,
  ap as xe,
  H as he,
} from "./common.modules-808d772c.js";
import {
  _ as z,
  r as ye,
  G as Ve,
  S as le,
  cd as ze,
  ce as qe,
  a6 as ae,
  i as pe,
  V as fe,
  bt as Ee,
  cf as be,
  by as ge,
  g as re,
  bw as $e,
  cg as Ge,
  L as me,
  ch as Fe,
  bv as Qe,
  ci as We,
  cj as Xe,
  W as _e,
  A as ke,
  ck as Ke,
  j as Je,
  v as Ze,
  m as et,
  cl as tt,
  K as Ce,
  bB as K,
  cm as nt,
  cn as we,
  o as Y,
  bK as ot,
  co as st,
  cp as at,
} from "./page-activity-13d9fcea.js";
import { N as it } from "./page-home-0b189372.js";
window.getBuildInfo = function () {
  return {
    buildTime: "2/27/2025, 7:58:22 PM",
    branch: " commitId:833835e132241b764ac1a21b6d8d710c9861a259",
  };
};
const lt = { class: "container" },
  rt = { class: "amount" },
  ct = { class: "amount_txt" },
  dt = { class: "tip" },
  _t = { class: "info_content" },
  ut = { class: "info" },
  vt = { class: "head" },
  pt = { class: "line1 r" },
  mt = { class: "line2 r" },
  ht = { class: "line3 r" },
  $t = { class: "line1 r" },
  yt = { class: "info" },
  ft = { class: "head u2" },
  bt = { class: "line1" },
  gt = { class: "line2" },
  kt = { class: "line3" },
  Ct = { class: "line1" },
  wt = V({
    __name: "index",
    props: { promotion: { type: null, required: !0 } },
    setup(y) {
      return (o, b) => {
        var p, r;
        const c = S("svg-icon");
        return (
          a(),
          i("div", lt, [
            e("div", rt, t(o.promotion.children_Lv_RebateAmount_Yesterday), 1),
            e("div", ct, t(o.$t("heroYesterdaytotalCommission")), 1),
            e("div", dt, t(o.$t("heroUpgradeLevel")), 1),
            e("div", _t, [
              e("div", ut, [
                e("div", vt, [
                  _(c, { name: "directSubordinates" }),
                  m(" " + t(o.$t("heroDirectSub")), 1),
                ]),
                e("div", pt, [
                  e(
                    "div",
                    null,
                    t(o.promotion.children_Lv_1_Count_Add_Yesterday),
                    1
                  ),
                  m(" " + t(o.$t("registernum")), 1),
                ]),
                e("div", mt, [
                  e(
                    "div",
                    null,
                    t(o.promotion.children_Lv_1_RechargesSumCount),
                    1
                  ),
                  m(" " + t(o.$t("rechargeNumber")), 1),
                ]),
                e("div", ht, [
                  e(
                    "div",
                    null,
                    t(o.promotion.children_Lv_1_RechargesSumAmount),
                    1
                  ),
                  m(" " + t(o.$t("rechageAmount")), 1),
                ]),
                e("div", $t, [
                  e(
                    "div",
                    null,
                    t(
                      (p = o.promotion) == null
                        ? void 0
                        : p.children_Lv_1_FirstRechargesCount
                    ),
                    1
                  ),
                  m(" " + t(o.$t("firstRechargesC")), 1),
                ]),
              ]),
              e("div", yt, [
                e("div", ft, [
                  _(c, { name: "teamSubordinates" }),
                  m(t(o.$t("heroTeamSub")), 1),
                ]),
                e("div", bt, [
                  e(
                    "div",
                    null,
                    t(o.promotion.children_Lv_Count_X_Add_Yesterday),
                    1
                  ),
                  m(" " + t(o.$t("registernum")), 1),
                ]),
                e("div", gt, [
                  e(
                    "div",
                    null,
                    t(o.promotion.children_Lv_RechargesSumCount),
                    1
                  ),
                  m(" " + t(o.$t("rechargeNumber")), 1),
                ]),
                e("div", kt, [
                  e(
                    "div",
                    null,
                    t(o.promotion.children_Lv_RechargesSumAmount),
                    1
                  ),
                  m(" " + t(o.$t("rechageAmount")), 1),
                ]),
                e("div", Ct, [
                  e(
                    "div",
                    null,
                    t(
                      (r = o.promotion) == null
                        ? void 0
                        : r.children_Lv_FirstRechargesCount
                    ),
                    1
                  ),
                  m(" " + t(o.$t("firstRechargesC")), 1),
                ]),
              ]),
            ]),
          ])
        );
      };
    },
  });
const Rt = z(wt, [
  ["__scopeId", "data-v-6cf5705a"],
  [
    "__file",
    "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/components/Promotion/HeroSection/index.vue",
  ],
]);
function Re(y) {
  G();
  const o = (c, p) => {
      ye.options.routes.forEach((r) => {
        r.name === c && (r.meta.keepAlive = p);
      });
    },
    b = (c, p) => {
      o(p, y.includes(c));
    };
  return (
    Ie((c, p) => {
      b(c.name, p.name);
    }),
    { setKeepPage: b, updateRouterKeepAlive: o }
  );
}
const De = (y) => (Z("data-v-600663f7"), (y = y()), ee(), y),
  Dt = { class: "content" },
  Tt = { class: "shareBtnContainer" },
  St = { class: "promote__cell" },
  Lt = ["onClick"],
  It = { class: "label" },
  At = { class: "arrow" },
  Mt = { class: "commission" },
  Yt = { class: "commission__title" },
  Nt = { class: "commission__body" },
  Pt = De(() => e("span", null, null, -1)),
  Bt = { class: "commission__body" },
  jt = De(() => e("span", null, null, -1)),
  Ht = V({
    __name: "index",
    setup(y) {
      Re(["TeamReport"]);
      const { t: o } = Q(),
        c = Ve().getUserInfo,
        p = G(),
        r = T(!1),
        u = le(),
        h = J(() =>
          [
            !!(u.getIsPartnerReward && c.isPartnerReward === "1") && {
              title: o("TeamPartner"),
              name: "team_partner",
              path: "TeamPartner",
            },
            { title: o("copyCode"), name: "copy_Code" },
            { title: o("subordinateD"), name: "team_port", path: "TeamReport" },
            {
              title: o("commissionDetail"),
              name: "commission",
              path: "MyCommission",
            },
            {
              title: o("invitationRules"),
              name: "invite_reg",
              path: "PromotionRule",
            },
            { title: o("poxyServer"), name: "server", path: "Server" },
            {
              title: o("rebateRatio"),
              name: "rebateRatio",
              path: "RebateRatio",
            },
          ].filter(Boolean)
        );
      F(() => {
        k();
      });
      const s = T({
        mylink: "http://55lottery.com/#/register?r_code=5284741404",
        aglink:
          "MTg5MCY9Jj0mZXlKaFoyVnVkRjlwWkNJNk5ERTBNRFI5Jj0mPSZUWUtQOFg%3d",
        mycode: "",
        children_Lv_1_Count: 0,
        children_Lv_Count_X: 0,
        children_Lv_1_Count_Add: 0,
        children_Lv_Count_X_Add: 0,
        children_Lv_1_Count_Add_Yesterday: 0,
        children_Lv_Count_X_Add_Yesterday: 0,
        children_Lv_RebateAmount_Yesterday: 0,
        children_Lv_1_RebateAmount_Yesterday: 0,
        children_Lv_RebateAmount_Week: 0,
        children_Lv_1_RebateAmount_X_Yesterday: 0,
        children_Lv_RebateAmount: 0,
      });
      function g() {
        var l;
        p.push({
          name: "PromotionShare",
          query: { code: (l = s.value) == null ? void 0 : l.mycode },
        });
      }
      const D = (l) => {
          var f;
          l.icon === "copy_code" &&
            ae((f = s.value) == null ? void 0 : f.mycode),
            p.push({ name: l.path });
        },
        k = async () => {
          r.value = !0;
          try {
            const l = await ze();
            l && (s.value = l.data), l.msgCode === 13 && qe(l);
          } catch (l) {
            throw l;
          } finally {
            r.value = !1;
          }
        };
      function v() {
        p.push({ name: "Subordinate" });
      }
      return (l, f) => {
        var $, U, E, L;
        const C = S("svg-icon"),
          I = S("NavBar"),
          w = S("van-icon"),
          P = ue("haspermission");
        return (
          a(),
          i(
            H,
            null,
            [
              _(
                I,
                { class: "white", title: n(o)("titlePromotion") },
                {
                  right: x(() => [_(C, { name: "subordinate", onClick: v })]),
                  _: 1,
                },
                8,
                ["title"]
              ),
              s.value
                ? (a(),
                  oe(Rt, { key: 0, promotion: s.value }, null, 8, [
                    "promotion",
                  ]))
                : N("v-if", !0),
              e("div", Dt, [
                e("div", Tt, [
                  e(
                    "button",
                    { class: "shareBtn", onClick: g },
                    t(n(o)("shareInvitationPoster")),
                    1
                  ),
                ]),
                e("div", St, [
                  (a(!0),
                  i(
                    H,
                    null,
                    O(h.value, (d) => {
                      var R;
                      return (
                        a(),
                        i(
                          "div",
                          { class: "promote__cell-item", onClick: (A) => D(d) },
                          [
                            e("div", It, [
                              _(C, { name: `${d.name}` }, null, 8, ["name"]),
                              e("span", null, t(d.title), 1),
                            ]),
                            e("div", At, [
                              d.title === n(o)("copyCode")
                                ? (a(),
                                  i(
                                    "span",
                                    {
                                      key: 0,
                                      onClick:
                                        f[0] ||
                                        (f[0] = (A) => {
                                          var B;
                                          return n(ae)(
                                            (B = s.value) == null
                                              ? void 0
                                              : B.mycode
                                          );
                                        }),
                                    },
                                    [
                                      m(
                                        t(
                                          (R = s.value) == null
                                            ? void 0
                                            : R.mycode
                                        ) + " ",
                                        1
                                      ),
                                      _(C, { name: "copy" }),
                                    ]
                                  ))
                                : (a(),
                                  oe(w, {
                                    key: 1,
                                    name: "arrow",
                                    size: "24",
                                    color: "var(--text_color_L1)",
                                  })),
                            ]),
                          ],
                          8,
                          Lt
                        )
                      );
                    }),
                    256
                  )),
                ]),
                ie(
                  (a(),
                  i("div", Mt, [
                    e("div", Yt, [
                      _(C, { name: "promotionData" }),
                      e("span", null, t(n(o)("promotionData")), 1),
                    ]),
                    e("div", Nt, [
                      e("div", null, [
                        e(
                          "span",
                          null,
                          t(
                            ($ = s.value) == null
                              ? void 0
                              : $.children_Lv_RebateAmount_Week
                          ),
                          1
                        ),
                        e("span", null, t(n(o)("directGrossCommission")), 1),
                      ]),
                      N("因越南代理需求，临时处理下这个问题，周一再统一处理"),
                      Pt,
                      e("div", null, [
                        e(
                          "span",
                          null,
                          t(
                            (U = s.value) == null
                              ? void 0
                              : U.children_Lv_RebateAmount
                          ),
                          1
                        ),
                        e("span", null, t(n(o)("teamGrossCommission")), 1),
                      ]),
                    ]),
                    e("div", Bt, [
                      e("div", null, [
                        e(
                          "span",
                          null,
                          t(
                            (E = s.value) == null
                              ? void 0
                              : E.children_Lv_1_Count
                          ),
                          1
                        ),
                        e("span", null, t(n(o)("directSubordinate")), 1),
                      ]),
                      N("因越南代理需求，临时处理下这个问题，周一再统一处理"),
                      jt,
                      e("div", null, [
                        e(
                          "span",
                          null,
                          t(
                            (L = s.value) == null
                              ? void 0
                              : L.children_Lv_Count_X
                          ),
                          1
                        ),
                        e("span", null, t(n(o)("totalsubordinates")), 1),
                      ]),
                    ]),
                  ])),
                  [[P, 20]]
                ),
                N(" <PromoRank /> "),
              ]),
            ],
            64
          )
        );
      };
    },
  });
const Ot = z(Ht, [
    ["__scopeId", "data-v-600663f7"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/promotion/index.vue",
    ],
  ]),
  Ei = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: Ot },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  ce = (y) => (Z("data-v-2c426ecf"), (y = y()), ee(), y),
  Ut = { class: "invitationDetail__container" },
  xt = { class: "invitationDetail__container-content" },
  Vt = { class: "invitationDetail__container-content__item" },
  zt = { class: "invitationDetail__container-content__item-body" },
  qt = ce(() => e("span", null, "64人", -1)),
  Et = ce(() => e("span", null, "888'888'88 ", -1)),
  Gt = ce(() => e("span", null, "888'888'88", -1)),
  Ft = ce(() => e("span", null, "5LV", -1)),
  Qt = { class: "btnExamine" },
  Wt = ["src"],
  Xt = { class: "itemTop" },
  Kt = { class: "invitationDetail__container-betHistory" },
  Jt = { class: "canvas" },
  Zt = ["id"],
  en = V({
    __name: "index",
    setup(y) {
      const o = [
          {
            title: "彩票返佣比例",
            list: [
              { title: "1级下级", spent: "35%" },
              { title: "2级下级", spent: "35%" },
              { title: "3级下级", spent: "35%" },
              { title: "4级下级", spent: "35%" },
              { title: "5级下级", spent: "35%" },
              { title: "6级下级", spent: "35%" },
            ],
          },
          {
            title: "电子返佣比例",
            list: [
              { title: "1级下级", spent: "35%" },
              { title: "2级下级", spent: "35%" },
              { title: "3级下级", spent: "35%" },
              { title: "4级下级", spent: "35%" },
            ],
          },
        ],
        b = G();
      function c() {
        b.back();
      }
      F(() => {
        for (let r = 0; r < o.length; r++) p(o[r].list.length, r);
      });
      const p = (r, u) => {
        const s = document.getElementById(`canvas${u}`).getContext("2d");
        let g = r - 1;
        s.beginPath(),
          (s.strokeStyle = "#FF7172"),
          s.moveTo(10, 28),
          s.setLineDash([1, 1]);
        let D = g * 3 + 32;
        s.lineTo(10, g * 28 + D), s.stroke();
      };
      return (r, u) => {
        const h = S("NavBar"),
          s = S("svg-icon");
        return (
          a(),
          i("div", Ut, [
            _(
              h,
              { title: r.$t("details"), "left-arrow": "", onClickLeft: c },
              null,
              8,
              ["title"]
            ),
            e("div", xt, [
              e("div", Vt, [
                N(` <div class="invitationDetail__container-content__item-header">
                    <span>1级下级</span>
                    <span>1级</span>
                </div> `),
                e("div", zt, [
                  e("div", null, [
                    e("span", null, t(r.$t("invitationMember")), 1),
                    qt,
                  ]),
                  e("div", null, [e("span", null, t(r.$t("subBets")), 1), Et]),
                  e("div", null, [
                    e("span", null, t(r.$t("subRecharges")), 1),
                    Gt,
                  ]),
                  e("div", null, [e("span", null, t(r.$t("betTime")), 1), Ft]),
                ]),
              ]),
              e("div", Qt, [e("button", null, t(r.$t("gradeRules")), 1)]),
              e("img", { src: n(pe)("main", "moonBar") }, null, 8, Wt),
            ]),
            (a(),
            i(
              H,
              null,
              O(o, (g, D) =>
                e("div", { key: D }, [
                  e("div", Xt, t(g.title), 1),
                  e("div", Kt, [
                    e("div", Jt, [_(s, { name: "round" })]),
                    e(
                      "canvas",
                      {
                        width: "20",
                        height: "320",
                        class: "icon_after",
                        id: `canvas${D}`,
                      },
                      null,
                      8,
                      Zt
                    ),
                    (a(!0),
                    i(
                      H,
                      null,
                      O(
                        g.list,
                        (k, v) => (
                          a(),
                          i("div", { key: v }, [
                            e("span", null, t(k.title), 1),
                            e("div", null, t(k.spent), 1),
                          ])
                        )
                      ),
                      128
                    )),
                  ]),
                ])
              ),
              64
            )),
          ])
        );
      };
    },
  });
const tn = z(en, [
    ["__scopeId", "data-v-2c426ecf"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/promotion/CommissionDetail/index.vue",
    ],
  ]),
  Gi = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: tn },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  nn = { class: "ar-searchbar" },
  on = { class: "ar-searchbar-type" },
  sn = { key: 0, class: "myCommission__container-content" },
  an = { class: "myCommission__container-content__item-body" },
  ln = { class: "settle" },
  rn = { class: "time" },
  cn = { class: "sub" },
  dn = { class: "amount grey" },
  _n = { class: "amount grey" },
  un = { class: "amount orange fw" },
  vn = { class: "amount grey" },
  pn = V({
    __name: "index",
    setup(y) {
      const o = T(null),
        b = G(),
        c = T(),
        { minDate: p, maxDate: r } = fe(-1),
        u = q(r).startOf("day"),
        { key: h, value: s } = Ee(),
        g = T(u.format("YYYY-MM-DD")),
        D = T(s),
        k = T(!1),
        v = T({ date: u.format("YYYY-MM-DD HH:mm:ss") }),
        l = async ({ selectedOptions: w }) => {
          (k.value = !1),
            (v.value.date = q(D.value.join("/"))
              .startOf("day")
              .format("YYYY-MM-DD HH:mm:ss"));
          const [{ value: P }, { value: $ }, { value: U }] = w;
          (g.value = ge(P, $, U)), I();
        };
      function f() {
        b.back();
      }
      const C = ({ selectedOptions: w }) => {
          k.value = !1;
        },
        I = async () => {
          try {
            const w = await be(v.value);
            c.value = w;
          } catch {}
        };
      return (
        F(() => {
          I();
        }),
        (w, P) => {
          var R, A, B, W, te;
          const $ = S("NavBar"),
            U = S("ArSelect"),
            E = S("van-sticky"),
            L = S("van-date-picker"),
            d = S("van-popup");
          return (
            a(),
            i(
              "div",
              {
                class: "myCommission__container",
                ref_key: "containerRef",
                ref: o,
              },
              [
                _(
                  $,
                  {
                    title: w.$t("commissionDetails"),
                    "left-arrow": "",
                    onClickLeft: f,
                  },
                  null,
                  8,
                  ["title"]
                ),
                _(
                  E,
                  { "offset-top": w.$u.TopHeight, container: o.value },
                  {
                    default: x(() => [
                      e("div", nn, [
                        e("div", on, [
                          _(
                            U,
                            {
                              onClickSelect:
                                P[0] || (P[0] = (M) => (k.value = !0)),
                              selectName: g.value || w.$t("pickDate"),
                            },
                            null,
                            8,
                            ["selectName"]
                          ),
                        ]),
                      ]),
                    ]),
                    _: 1,
                  },
                  8,
                  ["offset-top", "container"]
                ),
                N(" 日期选择弹窗 "),
                _(
                  d,
                  {
                    show: k.value,
                    "onUpdate:show": P[2] || (P[2] = (M) => (k.value = M)),
                    round: "",
                    position: "bottom",
                  },
                  {
                    default: x(() => [
                      _(
                        L,
                        {
                          modelValue: D.value,
                          "onUpdate:modelValue":
                            P[1] || (P[1] = (M) => (D.value = M)),
                          title: w.$t("pickDate"),
                          onCancel: C,
                          onConfirm: l,
                          "min-date": n(p),
                          "max-date": n(r),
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
                (R = c.value) != null && R.settlementTime
                  ? (a(),
                    i("div", sn, [
                      e(
                        "div",
                        {
                          class: "myCommission__container-content__item",
                          onClick:
                            P[3] ||
                            (P[3] = (M) =>
                              n(b).push({
                                name: "MyCommission-MyCommissionDetail",
                                query: { date: v.value.date },
                              })),
                        },
                        [
                          e("div", an, [
                            e("p", ln, t(w.$t("settlementState")), 1),
                            e(
                              "span",
                              rn,
                              t(
                                (A = c.value) == null
                                  ? void 0
                                  : A.settlementTime
                              ),
                              1
                            ),
                            e("p", cn, t(w.$t("tTommission")), 1),
                            e("div", null, [
                              e("span", null, t(w.$t("betPeople")), 1),
                              e(
                                "span",
                                dn,
                                t(
                                  (B = c.value) == null
                                    ? void 0
                                    : B.children_LotteryAmount_Users
                                ) +
                                  " " +
                                  t(w.$t("people")),
                                1
                              ),
                            ]),
                            e("div", null, [
                              e("span", null, t(w.$t("betMoney")), 1),
                              e(
                                "span",
                                _n,
                                t(
                                  (W = c.value) == null
                                    ? void 0
                                    : W.children_LotteryAmount
                                ),
                                1
                              ),
                            ]),
                            N(` <div>
						<span>{{ $t('agencyGrade') }}</span>
						<span class="level">L{{ Promotion?.rebateAmount_Last }}</span>
					</div> `),
                            e("div", null, [
                              e("span", null, t(w.$t("commSettlement")), 1),
                              e("span", un, t(c.value.rebateAmount_Last), 1),
                            ]),
                            e("div", null, [
                              e("span", null, t(w.$t("date")), 1),
                              e(
                                "span",
                                vn,
                                t((te = c.value) == null ? void 0 : te.time),
                                1
                              ),
                            ]),
                          ]),
                        ]
                      ),
                    ]))
                  : N("v-if", !0),
              ],
              512
            )
          );
        }
      );
    },
  });
const mn = z(pn, [
    ["__scopeId", "data-v-5659d99c"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/promotion/MyCommission/index.vue",
    ],
  ]),
  Fi = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: mn },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  hn = { class: "searchbar-container" },
  $n = ["placeholder"],
  yn = ["src"],
  fn = V({
    __name: "index",
    props: {
      value: { type: String, required: !1 },
      placeholder: { type: String, required: !1, default: Ae("searchStr") },
      getSearchIcon: {
        type: String,
        required: !1,
        default: re("promotion", "searchIcon1"),
      },
      isShowClose: { type: Boolean, required: !1, default: !1 },
    },
    emits: ["update:value", "handleSearch"],
    setup(y, { emit: o }) {
      const b = y,
        { t: c } = Q();
      c("search");
      const p = J({
          get() {
            return b.value || "";
          },
          set(h) {
            o("update:value", h);
          },
        }),
        r = () => {
          o("handleSearch");
        },
        u = () => {
          o("update:value", "");
        };
      return (h, s) => {
        const g = S("svg-icon");
        return (
          a(),
          i("div", hn, [
            ie(
              e(
                "input",
                {
                  type: "text",
                  "auto-complete": "new-password",
                  autocomplete: "off",
                  class: "searchbar-container__searchbar",
                  placeholder: h.placeholder,
                  "onUpdate:modelValue": s[0] || (s[0] = (D) => (p.value = D)),
                  maxlength: "30",
                },
                null,
                8,
                $n
              ),
              [[Me, p.value]]
            ),
            h.isShowClose
              ? (a(),
                i(
                  "img",
                  {
                    key: 1,
                    class: "clearIcon",
                    src: n(pe)("wallet/withdraw", "clear"),
                    onClick: u,
                  },
                  null,
                  8,
                  yn
                ))
              : (a(),
                oe(g, {
                  key: 0,
                  class: "searchIcon",
                  name: "searchBtn",
                  onClick: r,
                })),
          ])
        );
      };
    },
  });
const Te = z(fn, [
    ["__scopeId", "data-v-c06f3394"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/components/SearchBar/index.vue",
    ],
  ]),
  bn = (y) => (Z("data-v-4e84c70a"), (y = y()), ee(), y),
  gn = { class: "myInvitation__container" },
  kn = { class: "myInvitation__container-searchbar" },
  Cn = { class: "myInvitation__container-content" },
  wn = { class: "myInvitation__container-content__item-header" },
  Rn = { class: "myInvitation__container-content__item-body" },
  Dn = bn(() => e("span", null, "UID", -1)),
  Tn = V({
    __name: "index",
    setup(y) {
      const { t: o } = Q(),
        b = T(!1),
        c = T(!1),
        p = T(),
        { minDate: r, maxDate: u } = Fe(),
        h = ne({
          startDate: q(r).format("YYYY-MM-DD HH:mm:ss"),
          endDate: q(u).format("YYYY-MM-DD HH:mm:ss"),
          lv: -1,
          myTemId: 0,
        }),
        s = T([]),
        g = G(),
        D = T([]),
        k = T(""),
        v = T(),
        l = $e.levelTypes.map(
          (L) => (
            L.value == -1 && (L.key = o(L.key)),
            (L.key = o(L.key, [L.value])),
            L
          )
        ),
        f = T(l[0]),
        C = T(!0);
      F(() => {
        I();
      });
      const I = async () => {
          let d = (await Ge()).typeList.filter(
            (R) => (
              (R.typeName = o("code" + R.typeNameCode)),
              R.type != 1 && R.type != 4 && R.type != 7
            )
          );
          d.unshift({
            type: -1,
            typeName: o("all"),
            startTime: new Date(r),
            endTime: new Date(u),
          }),
            (D.value = d);
        },
        w = async ({ selectedOptions: L }) => {
          (h.lv = L[0].value),
            (f.value = L[0]),
            (c.value = !1),
            p.value.resetRefresh();
        },
        P = (L) => {
          let d = { ...L.selectedOptions[0] };
          (v.value = d),
            d.type == -1
              ? ((h.startDate = q(d.startTime).format("YYYY-MM-DD HH:mm:ss")),
                (h.endDate = q(d.endTime).format("YYYY-MM-DD HH:mm:ss")))
              : ((h.startDate = d.startTime + ""),
                (h.endDate = d.endTime + "")),
            (b.value = !1),
            p.value.resetRefresh();
        },
        $ = () => {
          k.value ? (h.myTemId = Number(k.value)) : (h.myTemId = 0),
            p.value.resetRefresh();
        },
        U = (L) => {};
      function E() {
        g.back();
      }
      return (L, d) => {
        var te;
        const R = S("NavBar"),
          A = S("ArSelect"),
          B = S("van-picker"),
          W = S("van-popup");
        return (
          a(),
          i("div", gn, [
            _(
              R,
              { title: L.$t("myInvitation"), "left-arrow": "", onClickLeft: E },
              null,
              8,
              ["title"]
            ),
            _(
              Te,
              {
                placeholder: L.$t("searchSubUID"),
                value: k.value,
                "onUpdate:value": d[0] || (d[0] = (M) => (k.value = M)),
                onHandleSearch: $,
              },
              null,
              8,
              ["placeholder", "value"]
            ),
            e("div", kn, [
              _(
                A,
                {
                  onClickSelect: d[1] || (d[1] = (M) => (b.value = !b.value)),
                  selectName:
                    ((te = v.value) == null ? void 0 : te.typeName) ||
                    L.$t("time"),
                },
                null,
                8,
                ["selectName"]
              ),
              _(
                A,
                {
                  onClickSelect: d[2] || (d[2] = (M) => (c.value = !c.value)),
                  selectName: f.value.key || L.$t("selectLevel"),
                },
                null,
                8,
                ["selectName"]
              ),
            ]),
            e("div", Cn, [
              _(
                me,
                {
                  list: s.value,
                  "onUpdate:list": d[3] || (d[3] = (M) => (s.value = M)),
                  "page-query": h,
                  "onUpdate:pageQuery": d[4] || (d[4] = (M) => (h = M)),
                  api: n(We),
                  distance: 100,
                  ref_key: "listRef",
                  ref: p,
                  onPageChange: U,
                  "is-auto-load": C.value,
                },
                {
                  content: x(() => [
                    (a(!0),
                    i(
                      H,
                      null,
                      O(
                        s.value,
                        (M, de) => (
                          a(),
                          i(
                            "div",
                            {
                              class: "myInvitation__container-content__item",
                              key: de,
                            },
                            [
                              e("div", wn, [
                                e(
                                  "span",
                                  {
                                    class: se({ inactive: M.userState !== 1 }),
                                  },
                                  t(L.$t(n(Qe)(n($e).StatusType, M.userState))),
                                  3
                                ),
                                e("span", null, t(M.lv) + t(L.$t("level")), 1),
                              ]),
                              e("div", Rn, [
                                e("div", null, [
                                  e("span", null, t(L.$t("nickName")), 1),
                                  e("span", null, t(M.nickName), 1),
                                ]),
                                e("div", null, [
                                  Dn,
                                  e("span", null, t(M.userID), 1),
                                ]),
                                e("div", null, [
                                  e(
                                    "span",
                                    null,
                                    t(L.$t("betRebateAmount")),
                                    1
                                  ),
                                  e("span", null, t(M.rebateAmount), 1),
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
                ["list", "page-query", "api", "is-auto-load"]
              ),
            ]),
            _(
              W,
              {
                show: b.value,
                "onUpdate:show": d[6] || (d[6] = (M) => (b.value = M)),
                round: "",
                position: "bottom",
              },
              {
                default: x(() => [
                  _(
                    B,
                    {
                      "columns-field-names": {
                        text: "typeName",
                        value: "type",
                        children: "children",
                      },
                      columns: D.value,
                      onCancel: d[5] || (d[5] = (M) => (b.value = !1)),
                      onConfirm: P,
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
            _(
              W,
              {
                show: c.value,
                "onUpdate:show": d[8] || (d[8] = (M) => (c.value = M)),
                round: "",
                position: "bottom",
              },
              {
                default: x(() => [
                  _(
                    B,
                    {
                      "columns-field-names": {
                        text: "key",
                        value: "value",
                        children: "children",
                      },
                      columns: n(l),
                      onCancel: d[7] || (d[7] = (M) => (c.value = !1)),
                      onConfirm: w,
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
const Sn = z(Tn, [
    ["__scopeId", "data-v-4e84c70a"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/promotion/MyInvitation/index.vue",
    ],
  ]),
  Qi = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: Sn },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  Ln = { class: "myReceive__container" },
  In = { class: "myReceive__container-searchbar" },
  An = { class: "myReceive__container-searchbar__selector-default" },
  Mn = { class: "myReceive__container-searchbar__selector-dropdown" },
  Yn = ["onClick"],
  Nn = { class: "myReceive__container-content" },
  Pn = { class: "myReceive__container-content__item-header" },
  Bn = { class: "myReceive__container-content__item-body" },
  jn = V({
    __name: "index",
    setup(y) {
      const { t: o } = Q(),
        b = T(!1),
        c = [
          { label: o("selectTime"), value: "all" },
          { label: "2022-09-23 13:13:13", value: "level1" },
          { label: "2022-09-23 13:13:14", value: "level2" },
          { label: "2022-09-23 13:13:15", value: "level3" },
        ],
        p = [
          {
            level: "1",
            status: 0,
            time: "2022-09-23 13:13:13",
            UID: "90164",
            moneySpent: "50,000.00",
          },
          {
            level: "2",
            status: 0,
            time: "2022-09-23 13:13:13",
            UID: "90170",
            moneySpent: "75,000.00",
          },
          {
            level: "3",
            status: 0,
            time: "2022-09-23 13:13:13",
            UID: "90203",
            moneySpent: "100,000.00",
          },
          {
            level: "4",
            status: 0,
            time: "2022-09-23 13:13:13",
            UID: "90324",
            moneySpent: "125,000.00",
          },
        ],
        r = T(c[0].label),
        u = G();
      function h(g) {
        (r.value = g), (b.value = !1);
      }
      function s() {
        u.back();
      }
      return (g, D) => {
        const k = S("NavBar"),
          v = S("van-icon");
        return (
          a(),
          i("div", Ln, [
            _(
              k,
              {
                title: n(o)("titlePickUpRecord"),
                "left-arrow": "",
                onClickLeft: s,
              },
              null,
              8,
              ["title"]
            ),
            e("div", In, [
              e(
                "div",
                {
                  class: se([
                    "myReceive__container-searchbar__selector",
                    { active: b.value },
                  ]),
                },
                [
                  e(
                    "div",
                    { onClick: D[0] || (D[0] = (l) => (b.value = !b.value)) },
                    [e("span", An, t(r.value), 1), _(v, { name: "arrow-down" })]
                  ),
                  e("div", Mn, [
                    (a(),
                    i(
                      H,
                      null,
                      O(c, (l, f) =>
                        e(
                          "li",
                          {
                            key: f,
                            class: se({ selected: l.label === r.value }),
                            onClick: (C) => h(l.label),
                          },
                          t(l.label),
                          11,
                          Yn
                        )
                      ),
                      64
                    )),
                  ]),
                ],
                2
              ),
            ]),
            e("div", Nn, [
              (a(),
              i(
                H,
                null,
                O(p, (l, f) =>
                  e(
                    "div",
                    { class: "myReceive__container-content__item", key: f },
                    [
                      e("div", Pn, [
                        e("span", null, [
                          _(
                            v,
                            { name: n(re)("promotion", "commission") },
                            null,
                            8,
                            ["name"]
                          ),
                          m(t(n(o)("commission")), 1),
                        ]),
                        e("span", null, [
                          m(t(n(o)("checkOver")) + " ", 1),
                          _(v, { name: "arrow" }),
                        ]),
                      ]),
                      e("div", null, t(l.moneySpent), 1),
                      e("div", Bn, [
                        e("div", null, [
                          e("span", null, t(n(o)("time")), 1),
                          e("span", null, t(l.time), 1),
                        ]),
                      ]),
                    ]
                  )
                ),
                64
              )),
            ]),
          ])
        );
      };
    },
  });
const Hn = z(jn, [
    ["__scopeId", "data-v-9eaff79d"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/promotion/MyReceive/index.vue",
    ],
  ]),
  Wi = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: Hn },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  On = (y) => (Z("data-v-baf81808"), (y = y()), ee(), y),
  Un = { class: "promotion-page" },
  xn = { class: "promotion-mian" },
  Vn = { class: "promotion-mian__title" },
  zn = { class: "promotion-title" },
  qn = { class: "promotion-txt" },
  En = ["innerHTML"],
  Gn = { class: "promotion-grade" },
  Fn = { class: "promotion-grade-th" },
  Qn = { class: "item" },
  Wn = { class: "item" },
  Xn = { class: "item" },
  Kn = { class: "item" },
  Jn = { class: "item" },
  Zn = { class: "icon-LV" },
  eo = { class: "txt" },
  to = { class: "item" },
  no = { class: "item" },
  oo = { class: "item" },
  so = { class: "promotion-box ruleHead" },
  ao = On(() => e("div", { class: "promotion-title" }, "06", -1)),
  io = { class: "promotion-txt" },
  lo = { class: "promotion-title" },
  ro = { class: "promotion-txt" },
  co = V({
    __name: "index",
    setup(y) {
      const { t: o } = Q(),
        b = G(),
        c = J(() => le().getProjectName),
        p = [
          { title: "01", content: o("promotionRuleDesc1") },
          { title: "02", content: o("promotionRuleDesc2") },
          { title: "03", content: o("promotionRuleDesc3") },
          { title: "04", content: o("promotionRuleDesc6", ["01:00"]) },
          {
            title: "05",
            content: o("promotionRuleDesc4") + "<br/>" + o("proRule1"),
          },
        ],
        r = [
          { title: "07", content: o("tipTop20RankingAdditionalRewords") },
          { title: "08", content: o("tipInterpretationRightSaved", [c.value]) },
        ],
        u = T(),
        h = async () => {
          try {
            const s = await Xe();
            u.value = s;
          } catch {}
        };
      return (
        F(() => {
          h();
        }),
        (s, g) => {
          const D = S("NavBar"),
            k = S("svg-icon");
          return (
            a(),
            i("div", Un, [
              _(
                D,
                {
                  class: "white",
                  title: n(o)("titleInvitationRule"),
                  "left-arrow": "",
                  onClickLeft: g[0] || (g[0] = (v) => n(b).go(-1)),
                },
                null,
                8,
                ["title"]
              ),
              e("div", xn, [
                e("div", Vn, [
                  e("h1", null, t(n(o)("tipPromotionPartner")), 1),
                  e("p", null, t(n(o)("tipActivityValidForLongTime")), 1),
                ]),
                (a(),
                i(
                  H,
                  null,
                  O(p, (v, l) =>
                    e("div", { class: "promotion-box ruleHead", key: l }, [
                      _(k, { name: "ruleHead" }),
                      e("div", zn, t(v.title), 1),
                      e("div", qn, [
                        e("p", { innerHTML: v.content }, null, 8, En),
                        N(" {{ item.content }} "),
                      ]),
                    ])
                  ),
                  64
                )),
                N(" 等级列表 "),
                e("div", Gn, [
                  e("div", Fn, [
                    e("div", Qn, t(n(o)("rebateLevel")), 1),
                    e("div", Wn, t(n(o)("teamMembers")), 1),
                    e("div", Xn, t(n(o)("teamStream")), 1),
                    e("div", Kn, t(n(o)("teamRecharge")), 1),
                  ]),
                  (a(!0),
                  i(
                    H,
                    null,
                    O(
                      u.value,
                      (v, l) => (
                        a(),
                        i("div", { class: "promotion-grade-tr", key: l }, [
                          e("div", Jn, [
                            e("div", Zn, [e("span", eo, "L" + t(v.lv), 1)]),
                          ]),
                          e("div", to, t(v.lvCount), 1),
                          e("div", no, t(n(_e)(v.lotteryAmount)), 1),
                          e("div", oo, t(n(_e)(v.rechargeAmount)), 1),
                        ])
                      )
                    ),
                    128
                  )),
                ]),
                e("div", so, [
                  _(k, { name: "ruleHead" }),
                  ao,
                  e("div", io, [
                    m(t(n(o)("promotionRuleDesc5")) + " ", 1),
                    e("p", null, t(n(o)("promotionRuleRedTXT")), 1),
                    e(
                      "div",
                      {
                        class: "txt",
                        onClick:
                          g[1] ||
                          (g[1] = (v) => n(b).push({ name: "RebateRatio" })),
                      },
                      t(n(o)("lookRerbate")),
                      1
                    ),
                  ]),
                ]),
                (a(),
                i(
                  H,
                  null,
                  O(r, (v, l) =>
                    e("div", { class: "promotion-box ruleHead", key: l }, [
                      _(k, { name: "ruleHead" }),
                      e("div", lo, t(v.title), 1),
                      e("div", ro, t(v.content), 1),
                    ])
                  ),
                  64
                )),
              ]),
            ])
          );
        }
      );
    },
  });
const _o = z(co, [
    ["__scopeId", "data-v-baf81808"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/promotion/PromotionRule/index.vue",
    ],
  ]),
  Xi = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: _o },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  uo = { class: "promotionShare__container" },
  vo = { class: "promotionShare__container-tips" },
  po = ["id"],
  mo = { class: "sContent" },
  ho = ["src"],
  $o = { class: "head1" },
  yo = ["innerHTML"],
  fo = { class: "head3" },
  bo = ["src"],
  go = ["src"],
  ko = ["innerHTML"],
  Co = ["id"],
  wo = { class: "promotionShare__container-slogan" },
  Ro = { class: "promotionShare__container-buttons" },
  Do = V({
    __name: "index",
    setup(y) {
      const o = G();
      ve();
      const b = T(0),
        c = T(""),
        p = T(!1);
      let r = T("");
      const u = (l) => {},
        h = (l) => {
          b.value = l.activeIndex;
        },
        s = () => {
          o.back();
        },
        g = J(() => le().getProjectLogo);
      J(() => le().getProjectName);
      const D = () => {
        ae(r.value.toString());
      };
      async function k() {
        const l = await ke(Ke());
        if (l) {
          (c.value = l.data.landingPageUrl),
            (p.value = l.data.isLandingPageEnabled),
            l.data.url.startsWith("http")
              ? (r.value = l.data.url)
              : (r.value =
                  window.location.href.substring(
                    0,
                    window.location.href.lastIndexOf("/#/") + 2
                  ) +
                  "/" +
                  l.data.url.substring(
                    l.data.url.lastIndexOf("re"),
                    l.data.url.length
                  ));
          for (let f = 1; f <= 3; f++)
            Ye.toCanvas(
              document.getElementById("qr-code" + f),
              r.value,
              (C) => {
                C && console.error(C);
              }
            );
        }
      }
      k();
      const v = async (l) => {
        var f = document.getElementById(l);
        (await Je(() => import("./chunk.html2-729f7fb3.js"), []))(f, {
          useCORS: !0,
          x: 0,
          y: 0,
          width: f.offsetWidth,
          height: f.offsetHeight,
        }).then((I) => {
          I.toDataURL("image/jpeg");
          const w = document.createElement("a");
          (w.href = I.toDataURL("image/jpeg")),
            (w.download = "share.jpeg"),
            document.body.appendChild(w),
            w.click();
        });
      };
      return (l, f) => {
        const C = S("NavBar");
        return (
          a(),
          i("div", uo, [
            _(
              C,
              { title: l.$t("titleInvite"), "left-arrow": "", onClickLeft: s },
              null,
              8,
              ["title"]
            ),
            e("div", vo, [e("p", null, t(l.$t("tipSwipeToPickBrochure")), 1)]),
            _(
              n(Pe),
              {
                class: "my-swipe",
                slidesPerView: "auto",
                centeredSlides: !0,
                "space-between": 20,
                onSwiper: u,
                onSlideChange: h,
              },
              {
                default: x(() => [
                  (a(),
                  i(
                    H,
                    null,
                    O(3, (I) =>
                      _(
                        n(Ne),
                        { key: I },
                        {
                          default: x(() => [
                            e(
                              "div",
                              {
                                class: "promotionShare__container-swiper",
                                id: "share" + (I - 1),
                              },
                              [
                                N(
                                  ` <img v-lazy="getIcons('promotion/promotionShare', 'poster')" /> `
                                ),
                                e("div", mo, [
                                  e(
                                    "img",
                                    { class: "logo", src: g.value, alt: "" },
                                    null,
                                    8,
                                    ho
                                  ),
                                  e("div", $o, [
                                    e("div", null, t(l.$t("fairAndJust")), 1),
                                    e(
                                      "div",
                                      null,
                                      t(l.$t("openAndTransparent")),
                                      1
                                    ),
                                  ]),
                                  e(
                                    "div",
                                    {
                                      class: "head2",
                                      innerHTML: l.$t("fullOddsReturnRate"),
                                    },
                                    null,
                                    8,
                                    yo
                                  ),
                                  e("div", fo, [
                                    e("div", null, [
                                      e(
                                        "img",
                                        {
                                          class: "logo",
                                          src: n(re)("promotion", "bank"),
                                          alt: "",
                                        },
                                        null,
                                        8,
                                        bo
                                      ),
                                      m(" " + t(l.$t("financialSecurity")), 1),
                                    ]),
                                    e("div", null, [
                                      e(
                                        "img",
                                        {
                                          class: "logo",
                                          src: n(re)("promotion", "trucktick"),
                                          alt: "",
                                        },
                                        null,
                                        8,
                                        go
                                      ),
                                      m(" " + t(l.$t("withdrawFast")), 1),
                                    ]),
                                  ]),
                                  e(
                                    "div",
                                    {
                                      class: "head4",
                                      innerHTML: l.$t("highestRebate", [85]),
                                    },
                                    null,
                                    8,
                                    ko
                                  ),
                                ]),
                                e("canvas", { id: "qr-code" + I }, null, 8, Co),
                              ],
                              8,
                              po
                            ),
                          ]),
                          _: 2,
                        },
                        1024
                      )
                    ),
                    64
                  )),
                ]),
                _: 1,
              }
            ),
            e("div", wo, [
              e("p", null, t(l.$t("inviteFriends")), 1),
              e("p", null, [
                m(t(l.$t("divideBonus")) + " ", 1),
                e("span", null, t(l.$t("tip10billion")), 1),
                m(" " + t(l.$t("commission")), 1),
              ]),
            ]),
            e("div", Ro, [
              n(Ze)()
                ? N("v-if", !0)
                : (a(),
                  i(
                    "div",
                    {
                      key: 0,
                      class: "share",
                      onClick: f[0] || (f[0] = (I) => v("share" + b.value)),
                    },
                    t(l.$t("shareInvitationPoster")),
                    1
                  )),
              e(
                "div",
                { class: "cpy", onClick: D },
                t(l.$t("copyInvitationLink")),
                1
              ),
              p.value
                ? (a(),
                  i(
                    "div",
                    {
                      key: 1,
                      class: "cpy",
                      onClick: f[1] || (f[1] = (I) => n(ae)(c.value)),
                    },
                    t(l.$t("clanding")),
                    1
                  ))
                : N("v-if", !0),
              N(" <div>{{ $t('copyInvitationLink') }}</div> "),
            ]),
          ])
        );
      };
    },
  });
const To = z(Do, [
    ["__scopeId", "data-v-3b74cce6"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/promotion/PromotionShare/index.vue",
    ],
  ]),
  Ki = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: To },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  So = { class: "x-page" },
  Lo = { class: "x-page-list" },
  Io = { class: "title" },
  Ao = { class: "box" },
  Mo = { class: "sum" },
  Yo = { class: "num" },
  No = V({
    __name: "index",
    setup(y) {
      const { t: o } = Q(),
        b = T(null),
        c = T(0),
        p = T(0),
        r = (f) => {
          (p.value = f.item.codeType), window.scroll({ top: 0 });
        },
        u = (f) => parseFloat(f),
        h = G(),
        s = [
          { name: o("lottery"), img: "lottery", id: 1, codeType: 0 },
          { name: o("live"), img: "video", id: 6, codeType: 2 },
          { name: o("sport"), img: "sport", id: 5, codeType: 3 },
          { name: o("chess"), img: "chess", id: 7, codeType: 4 },
          { name: o("electric"), img: "slot", id: 4, codeType: 1 },
        ],
        g = T([
          { type: "rebateratelist", title: o("commissionTitle1"), content: [] },
          { type: "dianzilist", title: o("commissionTitle2"), content: [] },
          { type: "shixunlist", title: o("commissionTitle3"), content: [] },
          { type: "tiyulist", title: o("commissionTitle4"), content: [] },
          { type: "chesslist", title: o("commissionTitle5"), content: [] },
        ]),
        D = ne([]);
      let k = T([]);
      const v = async () => {
          const f = await ke(et());
          f &&
            (f.data.forEach((C) => {
              C.state === 1 &&
                D.push({
                  id: C.id,
                  isShow: C.state === 1,
                  title: o("code" + C.typeNameCode),
                  img: C.categoryImg,
                  key: C.categoryCode.toLocaleLowerCase(),
                });
            }),
            (k.value = s.filter((C) => D.some((I) => C.id === I.id))));
        },
        l = async () => {
          try {
            const f = await tt();
            (g.value[0].content = f.rebateratelist),
              (g.value[1].content = f.dianzilist),
              (g.value[2].content = f.shixunlist),
              (g.value[3].content = f.tiyulist),
              (g.value[4].content = f.chesslist);
          } catch {}
        };
      return (
        F(() => {
          l(), v();
        }),
        (f, C) => {
          const I = S("NavBar"),
            w = S("svg-icon"),
            P = S("van-sticky");
          return (
            a(),
            i("div", So, [
              _(
                I,
                {
                  title: f.$t("rebateRatio"),
                  "left-arrow": "",
                  onClickLeft: C[0] || (C[0] = ($) => n(h).go(-1)),
                },
                null,
                8,
                ["title"]
              ),
              _(
                P,
                {
                  "offset-top": 46,
                  container: b.value,
                  class: "bet-container-sticky",
                },
                {
                  default: x(() => [
                    e("div", null, [
                      _(
                        it,
                        {
                          list: n(k),
                          active: c.value,
                          "onUpdate:active":
                            C[1] || (C[1] = ($) => (c.value = $)),
                          tabClassName: "tabs",
                          onOnClickTab: r,
                          activeClassName: "tab_active",
                          ref: "tabRefs",
                          tabItemClassName: "funtab_item",
                        },
                        {
                          default: x(({ item: $, index: U }) => [
                            e(
                              "div",
                              {
                                class: se([
                                  "tab_item",
                                  { tab_active: U === c.value },
                                ]),
                              },
                              [
                                _(w, { name: $.img }, null, 8, ["name"]),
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
                    ]),
                  ]),
                  _: 1,
                },
                8,
                ["container"]
              ),
              e("div", Lo, [
                (a(!0),
                i(
                  H,
                  null,
                  O(
                    g.value[p.value].content,
                    ($, U) => (
                      a(),
                      i("div", { class: "item", key: U }, [
                        e("div", Io, [
                          m(t(f.$t("rebateLevel")) + " ", 1),
                          e("span", null, "L" + t($.rebate_Lv), 1),
                        ]),
                        e("div", Ao, [
                          (a(!0),
                          i(
                            H,
                            null,
                            O(
                              $.rebateLevels,
                              (E, L) => (
                                a(),
                                i("div", { class: "li", key: L }, [
                                  _(w, { name: "round", class: "img" }),
                                  e("div", null, [
                                    e(
                                      "span",
                                      Mo,
                                      t(f.$t("lowerRrebate", [E.levelId])),
                                      1
                                    ),
                                    e("span", Yo, t(u(E.amount)) + "%", 1),
                                  ]),
                                ])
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
            ])
          );
        }
      );
    },
  });
const Po = z(No, [
    ["__scopeId", "data-v-a6a0c110"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/promotion/RebateRatio/index.vue",
    ],
  ]),
  Ji = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: Po },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  Bo = { class: "customer-container" },
  jo = { class: "customer-container-header" },
  Ho = { class: "customer-container-header-belly" },
  Oo = { alt: "" },
  Uo = V({
    __name: "index",
    setup(y) {
      const {
        onItemClick: o,
        goBack: b,
        getIcons: c,
        getList: p,
        ContactList: r,
        List: u,
      } = Ce({ ServerType: 1 });
      return (
        F(() => {
          p();
        }),
        (h, s) => {
          const g = S("NavBar"),
            D = ue("lazy");
          return (
            a(),
            i("div", Bo, [
              e("div", jo, [
                _(
                  g,
                  {
                    title: h.$t("poxyServer"),
                    class: "main",
                    "left-arrow": "",
                    onClickLeft: n(b),
                  },
                  null,
                  8,
                  ["title", "onClickLeft"]
                ),
                e("div", Ho, [
                  ie(e("img", Oo, null, 512), [
                    [D, n(c)("promotion", "serverbg")],
                  ]),
                ]),
              ]),
              _(n(u), { list: n(r), onOnClick: n(o) }, null, 8, [
                "list",
                "onOnClick",
              ]),
            ])
          );
        }
      );
    },
  });
const xo = z(Uo, [
    ["__scopeId", "data-v-63a4fda1"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/promotion/Server/index.vue",
    ],
  ]),
  Zi = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: xo },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  Vo = { class: "subordinate__container" },
  zo = { class: "subordinate__container-header" },
  qo = { class: "subordinate__container-content" },
  Eo = V({
    __name: "index",
    setup(y) {
      const o = G();
      function b() {
        o.back();
      }
      const c = T(!0),
        p = T(),
        r = ne({
          startDate: q(K().today.start * 1e3).format("YYYY-MM-DD HH:mm:ss"),
          endDate: q(K().today.end * 1e3).format("YYYY-MM-DD HH:mm:ss"),
          level: 1,
        });
      let u = Be("permission", null);
      u && (u = JSON.parse(u.value));
      const h = T([]),
        s = J(() => (u ? u[16] : !0)),
        g = new Date(),
        D = new Date(g);
      D.setDate(D.getDate() - 1);
      const k = T(0);
      return (
        je(k, (v) => {
          switch (v) {
            case 0:
              (r.startDate = q(K().today.start * 1e3).format(
                "YYYY-MM-DD HH:mm:ss"
              )),
                (r.endDate = q(K().today.end * 1e3).format(
                  "YYYY-MM-DD HH:mm:ss"
                ));
              break;
            case 1:
              (r.startDate = q(K().yesterday.start * 1e3).format(
                "YYYY-MM-DD HH:mm:ss"
              )),
                (r.endDate = q(K().yesterday.end * 1e3).format(
                  "YYYY-MM-DD HH:mm:ss"
                ));
              break;
            case 2:
              (r.startDate = q(K().thisMonth.start * 1e3).format(
                "YYYY-MM-DD HH:mm:ss"
              )),
                (r.endDate = q(K().thisMonth.end * 1e3).format(
                  "YYYY-MM-DD HH:mm:ss"
                ));
              break;
          }
          p.value.resetRefresh();
        }),
        (v, l) => {
          const f = S("NavBar"),
            C = S("van-tab"),
            I = S("van-tabs");
          return (
            a(),
            i("div", Vo, [
              _(
                f,
                { title: v.$t("addSubor"), "left-arrow": "", onClickLeft: b },
                null,
                8,
                ["title"]
              ),
              e("div", zo, [
                N(` <van-tabs class="top-tabBar" v-model:active="topActive" type="card" color="transparent" background="transparent"
				ref="tabsRef" ellipsis>
				<van-tab>
					<template #title> 直属下级 </template>
				</van-tab>
				<van-tab>
					<template #title> 全部下级 </template>
				</van-tab>
			</van-tabs> `),
                _(
                  I,
                  {
                    class: "footer-tabBar",
                    active: k.value,
                    "onUpdate:active": l[0] || (l[0] = (w) => (k.value = w)),
                    type: "card",
                    color: "transparent",
                    background: "transparent",
                    ref: "tabsRef",
                    ellipsis: "",
                  },
                  {
                    default: x(() => [
                      _(C, null, {
                        title: x(() => [m(t(v.$t("code9101")), 1)]),
                        _: 1,
                      }),
                      _(C, null, {
                        title: x(() => [m(t(v.$t("code9102")), 1)]),
                        _: 1,
                      }),
                      s.value
                        ? (a(),
                          oe(
                            C,
                            { key: 0 },
                            {
                              title: x(() => [m(t(v.$t("code9105")), 1)]),
                              _: 1,
                            }
                          ))
                        : N("v-if", !0),
                    ]),
                    _: 1,
                  },
                  8,
                  ["active"]
                ),
              ]),
              _(
                me,
                {
                  list: h.value,
                  "onUpdate:list": l[1] || (l[1] = (w) => (h.value = w)),
                  "page-query": r,
                  "onUpdate:pageQuery": l[2] || (l[2] = (w) => (r = w)),
                  api: n(nt),
                  distance: 100,
                  ref_key: "listRef",
                  ref: p,
                  "is-auto-load": c.value,
                },
                {
                  content: x(() => [
                    e("div", qo, [
                      (a(!0),
                      i(
                        H,
                        null,
                        O(
                          h.value,
                          (w, P) => (
                            a(),
                            i(
                              "div",
                              {
                                class:
                                  "subordinate__container-content__item ar-1px-b",
                                key: P,
                              },
                              [
                                e("div", null, [
                                  e("span", null, t(w.bindUserName), 1),
                                  e("span", null, "UID:" + t(w.bindUserID), 1),
                                ]),
                                e("div", null, [
                                  e("span", null, t(v.$t("heroDirectSub")), 1),
                                  e("span", null, t(w.bindTime), 1),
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
                ["list", "page-query", "api", "is-auto-load"]
              ),
            ])
          );
        }
      );
    },
  });
const Go = z(Eo, [
    ["__scopeId", "data-v-221aa0df"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/promotion/Subordinate/index.vue",
    ],
  ]),
  el = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: Go },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  Fo = (y) => (Z("data-v-28c19aaa"), (y = y()), ee(), y),
  Qo = { class: "partner" },
  Wo = { class: "partner-banner" },
  Xo = { class: "partner-main" },
  Ko = { class: "partner-item" },
  Jo = { class: "number" },
  Zo = { class: "partner-item" },
  es = { class: "count" },
  ts = { class: "partner-item" },
  ns = { class: "money" },
  os = { class: "partner-entry" },
  ss = Fo(() =>
    e(
      "svg",
      {
        fill: "none",
        height: "36",
        viewBox: "0 0 37 36",
        width: "37",
        xmlns: "http://www.w3.org/2000/svg",
      },
      [
        e("path", {
          "clip-rule": "evenodd",
          d: "M11.3008 26.5V24.3644L19.0121 17.5665L11.3008 10.6356V8.5L20.1579 16.4653L21.3008 17.5665L20.1579 18.6677L11.3008 26.5Z",
          fill: "#666666",
          "fill-rule": "evenodd",
        }),
        e("path", {
          "clip-rule": "evenodd",
          d: "M17.5 26.5V24.3644L25.2113 17.5665L17.5 10.6356V8.5L26.3571 16.4653L27.5 17.5665L26.3571 18.6677L17.5 26.5Z",
          fill: "#666666",
          "fill-rule": "evenodd",
        }),
      ],
      -1
    )
  ),
  as = { class: "partner-title" },
  is = { class: "partner-code" },
  ls = { class: "partner-rule" },
  rs = { class: "partner-rule-title" },
  cs = ["innerHTML"],
  ds = { key: 1, class: "tip" },
  _s = { class: "partner-rule-table" },
  us = { class: "head" },
  vs = { class: "bouns" },
  ps = { key: 0, class: "item" },
  ms = { class: "left" },
  hs = { class: "right" },
  $s = { key: 0 },
  ys = { key: 1 },
  fs = { key: 2 },
  bs = { key: 1, class: "item" },
  gs = { class: "left" },
  ks = { class: "right" },
  Cs = { key: 0 },
  ws = { key: 1 },
  Rs = { key: 2 },
  Ds = { key: 2, class: "item" },
  Ts = { class: "left" },
  Ss = { class: "right" },
  Ls = { key: 0 },
  Is = { key: 1 },
  As = { key: 2 },
  Ms = { class: "redTip" },
  Ys = { class: "partner-rule-text" },
  Ns = ["innerHTML"],
  Ps = V({
    __name: "index",
    setup(y) {
      const {
          getInfo: o,
          goInvitation: b,
          amount: c,
          totalAmount: p,
          invitationCode: r,
          invitationLink: u,
          effectiveQuantity: h,
          numberOfInvitations: s,
          days: g,
          firstItem: D,
          secondItem: k,
          thirdItem: v,
          allItem: l,
        } = we(),
        { copy: f } = He({ legacy: !0 }),
        { t: C, locale: I } = Q();
      function w() {
        ye.go(-1);
      }
      const P = async ($) => {
        await f($), Oe(C("copySuccess"));
      };
      return (
        F(() => o()),
        ($, U) => {
          var d, R;
          const E = S("NavBar"),
            L = S("svg-icon");
          return (
            a(),
            i("div", Qo, [
              _(
                E,
                {
                  title: $.$t("TeamPartner"),
                  "left-arrow": "",
                  onClickLeft: w,
                },
                null,
                8,
                ["title"]
              ),
              e("div", Wo, [
                e("h2", null, t($.$t("invitationFrind")), 1),
                e("p", null, t(n(Y)(n(c))), 1),
              ]),
              e("div", Xo, [
                e("div", Ko, [
                  e("span", null, t($.$t("invitationCount")), 1),
                  e("span", Jo, t(n(s)), 1),
                ]),
                e("div", Zo, [
                  e("span", null, t($.$t("invitationEffective")), 1),
                  e("span", es, t(n(h)), 1),
                ]),
                e("div", ts, [
                  e("span", null, t($.$t("invitationTotalBonus")), 1),
                  e("span", ns, t(n(Y)(n(p))), 1),
                ]),
                e("div", os, [
                  e(
                    "div",
                    { onClick: U[0] || (U[0] = (...A) => n(b) && n(b)(...A)) },
                    [m(t($.$t("inviteRecord")) + " ", 1), ss]
                  ),
                ]),
                e("div", as, t($.$t("invitationLink")), 1),
                e("div", is, [
                  e("span", null, t(n(u)), 1),
                  e("span", { onClick: U[1] || (U[1] = (A) => P(n(u))) }, [
                    _(L, { name: "copy" }),
                  ]),
                ]),
                N(` <div class="partner-title">
			  {{$t('invitationCode')}}
		  </div>
		  <div class="partner-code">
			  <span>{{invitationCode}}</span>
			  <span @click="onCopy(invitationCode)">
				<svg-icon name="copy" />
			  </span>
		  </div> `),
                e("div", ls, [
                  e("div", rs, [
                    _(L, { name: "shuoming", class: "img" }),
                    e("span", null, t($.$t("invitationRules")), 1),
                  ]),
                  n(I) == "zh"
                    ? (a(),
                      i(
                        "div",
                        {
                          key: 0,
                          class: "tip",
                          innerHTML: $.$t("partnerTip", [n(g)]),
                        },
                        null,
                        8,
                        cs
                      ))
                    : (a(),
                      i("div", ds, [
                        m(t($.$t("partnerTip")) + " ", 1),
                        e("span", null, t(n(g)), 1),
                        m(" " + t($.$t("days")), 1),
                      ])),
                  e("div", _s, [
                    e("div", us, [
                      e("div", null, t($.$t("partner1")), 1),
                      e("div", vs, t($.$t("partner2")), 1),
                    ]),
                    n(D).length
                      ? (a(),
                        i("div", ps, [
                          e("div", ms, t($.$t("deposit1")), 1),
                          e("div", hs, [
                            (a(!0),
                            i(
                              H,
                              null,
                              O(
                                n(D),
                                (A, B) => (
                                  a(),
                                  i("div", { key: B, class: "line" }, [
                                    e("div", null, [
                                      B + 1 < n(D).length
                                        ? (a(),
                                          i("span", $s, [
                                            e(
                                              "span",
                                              null,
                                              t(n(Y)(A.rechargeAmount, "", 0)),
                                              1
                                            ),
                                            m(
                                              " ≤ " +
                                                t($.$t("paymentAmount")) +
                                                "<",
                                              1
                                            ),
                                            e(
                                              "span",
                                              null,
                                              t(
                                                n(Y)(
                                                  n(D)[B + 1].rechargeAmount,
                                                  "",
                                                  0
                                                )
                                              ),
                                              1
                                            ),
                                          ]))
                                        : (a(),
                                          i("span", ys, [
                                            m(
                                              t($.$t("paymentAmount")) + " ≥ ",
                                              1
                                            ),
                                            e(
                                              "span",
                                              null,
                                              t(n(Y)(A.rechargeAmount, "", 0)),
                                              1
                                            ),
                                          ])),
                                      Number(A.betAmount) >= 0
                                        ? (a(),
                                          i("span", fs, [
                                            m(t($.$t("partner3")) + " ≥ ", 1),
                                            e(
                                              "span",
                                              null,
                                              t(n(Y)(A.betAmount, "", 0)),
                                              1
                                            ),
                                          ]))
                                        : N("v-if", !0),
                                    ]),
                                    e(
                                      "div",
                                      null,
                                      t(n(Y)(A.rewardAmount, "", 0)),
                                      1
                                    ),
                                  ])
                                )
                              ),
                              128
                            )),
                          ]),
                        ]))
                      : N("v-if", !0),
                    n(k).length
                      ? (a(),
                        i("div", bs, [
                          e("div", gs, t($.$t("deposit2")), 1),
                          e("div", ks, [
                            (a(!0),
                            i(
                              H,
                              null,
                              O(
                                n(k),
                                (A, B) => (
                                  a(),
                                  i("div", { key: B, class: "line" }, [
                                    e("div", null, [
                                      B + 1 < n(k).length
                                        ? (a(),
                                          i("span", Cs, [
                                            e(
                                              "span",
                                              null,
                                              t(n(Y)(A.rechargeAmount, "", 0)),
                                              1
                                            ),
                                            m(
                                              " ≤ " +
                                                t($.$t("paymentAmount")) +
                                                "<",
                                              1
                                            ),
                                            e(
                                              "span",
                                              null,
                                              t(
                                                n(Y)(
                                                  n(k)[B + 1].rechargeAmount,
                                                  "",
                                                  0
                                                )
                                              ),
                                              1
                                            ),
                                          ]))
                                        : (a(),
                                          i("span", ws, [
                                            m(
                                              t($.$t("paymentAmount")) + " ≥ ",
                                              1
                                            ),
                                            e(
                                              "span",
                                              null,
                                              t(n(Y)(A.rechargeAmount, "", 0)),
                                              1
                                            ),
                                          ])),
                                      Number(A.betAmount) >= 0
                                        ? (a(),
                                          i("span", Rs, [
                                            m(t($.$t("partner3")) + " ≥ ", 1),
                                            e(
                                              "span",
                                              null,
                                              t(n(Y)(A.betAmount, "", 0)),
                                              1
                                            ),
                                          ]))
                                        : N("v-if", !0),
                                    ]),
                                    e(
                                      "div",
                                      null,
                                      t(n(Y)(A.rewardAmount, "", 0)),
                                      1
                                    ),
                                  ])
                                )
                              ),
                              128
                            )),
                          ]),
                        ]))
                      : N("v-if", !0),
                    n(v).length
                      ? (a(),
                        i("div", Ds, [
                          e("div", Ts, t($.$t("deposit3")), 1),
                          e("div", Ss, [
                            (a(!0),
                            i(
                              H,
                              null,
                              O(
                                n(v),
                                (A, B) => (
                                  a(),
                                  i("div", { key: B, class: "line" }, [
                                    e("div", null, [
                                      B + 1 < n(v).length
                                        ? (a(),
                                          i("span", Ls, [
                                            e(
                                              "span",
                                              null,
                                              t(n(Y)(A.rechargeAmount, "", 0)),
                                              1
                                            ),
                                            m(
                                              " ≤ " +
                                                t($.$t("paymentAmount")) +
                                                "<",
                                              1
                                            ),
                                            e(
                                              "span",
                                              null,
                                              t(
                                                n(Y)(
                                                  n(v)[B + 1].rechargeAmount,
                                                  "",
                                                  0
                                                )
                                              ),
                                              1
                                            ),
                                          ]))
                                        : (a(),
                                          i("span", Is, [
                                            m(
                                              t($.$t("paymentAmount")) + " ≥ ",
                                              1
                                            ),
                                            e(
                                              "span",
                                              null,
                                              t(n(Y)(A.rechargeAmount, "", 0)),
                                              1
                                            ),
                                          ])),
                                      Number(A.betAmount) >= 0
                                        ? (a(),
                                          i("span", As, [
                                            m(t($.$t("partner3")) + " ≥ ", 1),
                                            e(
                                              "span",
                                              null,
                                              t(n(Y)(A.betAmount, "", 0)),
                                              1
                                            ),
                                          ]))
                                        : N("v-if", !0),
                                    ]),
                                    e(
                                      "div",
                                      null,
                                      t(n(Y)(A.rewardAmount, "", 0)),
                                      1
                                    ),
                                  ])
                                )
                              ),
                              128
                            )),
                          ]),
                        ]))
                      : N("v-if", !0),
                  ]),
                  e("div", Ms, t($.$t("partnerTip1")), 1),
                  e("div", Ys, [
                    e(
                      "p",
                      {
                        innerHTML: $.$t("partnerRule", [
                          n(Y)(
                            n(l)
                              ? ((d = n(l)[0]) == null
                                  ? void 0
                                  : d.rechargeAmount) - 1
                              : 0
                          ),
                          n(Y)(
                            n(l)
                              ? (R = n(l)[0]) == null
                                ? void 0
                                : R.betAmount
                              : 0
                          ),
                        ]),
                      },
                      null,
                      8,
                      Ns
                    ),
                    e("p", null, t($.$t("partnerRule2")), 1),
                    e("p", null, t($.$t("partnerRule3")), 1),
                  ]),
                ]),
              ]),
            ])
          );
        }
      );
    },
  });
const Bs = z(Ps, [
    ["__scopeId", "data-v-28c19aaa"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/promotion/TeamPartner/index.vue",
    ],
  ]),
  tl = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: Bs },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  js = { class: "TeamReport__C" },
  Hs = { class: "TeamReport__C-head" },
  Os = { class: "TeamReport__C-head-fixed" },
  Us = { class: "TeamReport__C-head-line2" },
  xs = { key: 0, class: "default" },
  Vs = { key: 1 },
  zs = { key: 0, class: "default" },
  qs = { key: 1 },
  Es = { class: "TeamReport__C-body" },
  Gs = { class: "header-container" },
  Fs = { class: "num" },
  Qs = { class: "num" },
  Ws = { class: "num" },
  Xs = { class: "num" },
  Ks = { class: "num" },
  Js = { class: "num" },
  Zs = { class: "TeamReport__C-body-item-head" },
  ea = { class: "title" },
  ta = { class: "TeamReport__C-body-item-detail" },
  na = { class: "TeamReport__C-body-item-detail-lv" },
  oa = { class: "TeamReport__C-body-item-detail-commission" },
  sa = { class: "TeamReport__C-body-item-detail-commission" },
  aa = { class: "TeamReport__C-body-item-detail-commission" },
  ia = { class: "TeamReport__C-body-item-detail-time" },
  la = V({
    __name: "index",
    setup(y) {
      Re(["TeamReport-TeamReportDetail"]);
      const { t: o } = Q(),
        b = G(),
        c = T(),
        p = T([
          { name: o("all"), code: -1 },
          { name: o("teamReportLeval1"), code: 1 },
          { name: o("teamReportLeval2"), code: 2 },
          { name: o("teamReportLeval3"), code: 3 },
          { name: o("teamReportLeval4"), code: 4 },
          { name: o("teamReportLeval5"), code: 5 },
          { name: o("teamReportLeval6"), code: 6 },
        ]),
        r = { text: "name", value: "code" };
      let u = ne({
        betCountSum: 0,
        betAmountSum: 0,
        firstRecahrgeCount: 0,
        firstRecahrgeAmountSum: 0,
        recahrgeCount: 0,
        recahrgeAmountSum: 0,
        rebateAmountSum: 0,
      });
      const h = T(!1),
        s = T(!1),
        { minDate: g, maxDate: D } = fe(-1),
        k = q(D).startOf("day"),
        v = ne({
          lv: p.value[0].code,
          day: k.format("YYYY-MM-DD HH:mm:ss"),
          userId: null,
        }),
        l = T([k.format("YYYY"), k.format("MM"), k.format("DD")]);
      function f() {
        var W;
        const d = n(l),
          [R, A, B] = d;
        (v.userId = C.value ? parseInt(C.value) : null),
          (v.day = ge(R, A, B) + " 00:00:00"),
          (W = c.value) == null || W.resetRefresh(),
          (h.value = !1);
      }
      const C = T("");
      function I() {
        var d;
        (v.userId = C.value ? parseInt(C.value) : null),
          (d = c.value) == null || d.resetRefresh();
      }
      const w = (d) => {
          u = d.data;
        },
        P = ({ selectedOptions: d }) => {
          var R;
          (v.lv = d[0].code),
            (s.value = !1),
            (R = c.value) == null || R.resetRefresh();
        },
        $ = T([]),
        U = J(() => q(v.day).format("YYYY-MM-DD")),
        E = J(() => {
          const d = p.value.find((R) => R.code === v.lv);
          return d ? d.name : "";
        }),
        L = () => {
          b.go(-1);
        };
      return (d, R) => {
        const A = S("NavBar"),
          B = S("van-icon"),
          W = S("svg-icon"),
          te = S("van-date-picker"),
          M = S("van-popup"),
          de = S("van-picker");
        return (
          a(),
          i("div", js, [
            _(
              A,
              {
                class: "white",
                title: d.$t("subordinateD"),
                "left-arrow": "",
                onClickLeft: L,
              },
              null,
              8,
              ["title"]
            ),
            e("div", Hs, [
              e("div", Os, [
                _(
                  Te,
                  {
                    placeholder: d.$t("searchSubUID"),
                    value: C.value,
                    "onUpdate:value": R[0] || (R[0] = (j) => (C.value = j)),
                    onHandleSearch: I,
                  },
                  null,
                  8,
                  ["placeholder", "value"]
                ),
                e("div", Us, [
                  e(
                    "div",
                    { onClick: R[1] || (R[1] = (j) => (s.value = !0)) },
                    [
                      E.value
                        ? (a(), i("span", xs, t(E.value), 1))
                        : (a(), i("span", Vs, t(d.$t("subGrade")), 1)),
                      _(B, { name: "arrow-down" }),
                    ]
                  ),
                  e(
                    "div",
                    { onClick: R[2] || (R[2] = (j) => (h.value = !0)) },
                    [
                      U.value
                        ? (a(), i("span", zs, t(U.value), 1))
                        : (a(), i("span", qs, t(d.$t("pickDate")), 1)),
                      _(B, { name: "arrow-down" }),
                    ]
                  ),
                ]),
              ]),
            ]),
            e("div", Es, [
              e("div", Gs, [
                e("div", null, [
                  e("div", Fs, t(n(u).recahrgeCount), 1),
                  e("div", null, t(d.$t("rechargeNumber")), 1),
                ]),
                e("div", null, [
                  e("div", Qs, t(n(u).recahrgeAmountSum), 1),
                  e("div", null, t(d.$t("rechageAmount")), 1),
                ]),
                e("div", null, [
                  e("div", Ws, t(n(u).betCountSum), 1),
                  e("div", null, t(d.$t("numberbettors")), 1),
                ]),
                e("div", null, [
                  e("div", Xs, t(n(u).betAmountSum), 1),
                  e("div", null, t(d.$t("betAmount")), 1),
                ]),
                e("div", null, [
                  e("div", Ks, t(n(u).firstRecahrgeCount), 1),
                  e("div", null, t(d.$t("firstRechargesC")), 1),
                ]),
                e("div", null, [
                  e("div", Js, t(n(u).firstRecahrgeAmountSum), 1),
                  e("div", null, t(d.$t("firstDepositAmount")), 1),
                ]),
              ]),
              _(
                ot,
                {
                  api: n(st),
                  list: $.value,
                  "onUpdate:list": R[3] || (R[3] = (j) => ($.value = j)),
                  "page-query": v,
                  "onUpdate:pageQuery": R[4] || (R[4] = (j) => (v = j)),
                  ref_key: "listRef",
                  ref: c,
                  isAutoLoad: !0,
                  onPageChange: w,
                },
                {
                  content: x(() => [
                    (a(!0),
                    i(
                      H,
                      null,
                      O(
                        $.value,
                        (j, Le) => (
                          a(),
                          i(
                            "div",
                            { key: Le, class: "TeamReport__C-body-item" },
                            [
                              e("div", Zs, [
                                e("div", ea, "UID:" + t(j.userID), 1),
                                _(
                                  W,
                                  {
                                    onClick: Ue(
                                      (xi) => n(ae)(j.userID.toString()),
                                      ["stop"]
                                    ),
                                    name: "copy",
                                  },
                                  null,
                                  8,
                                  ["onClick"]
                                ),
                                N(
                                  ` <div class="TeamReport__C-body-item-head-btn" @click="goDetail(item)">{{ $t('viewDetail') }}</div> `
                                ),
                              ]),
                              e("div", ta, [
                                e("div", na, [
                                  m(t(d.$t("friendsGrade")), 1),
                                  e("span", null, t(j.lv), 1),
                                ]),
                                e("div", oa, [
                                  m(t(d.$t("rechageAmount")), 1),
                                  e("span", null, t(j.rechargeAmount), 1),
                                ]),
                                ie(
                                  e(
                                    "div",
                                    sa,
                                    [
                                      m(t(d.$t("betAmounts")), 1),
                                      e("span", null, t(j.lotteryAmount), 1),
                                    ],
                                    512
                                  ),
                                  [[xe, j.lotteryAmount]]
                                ),
                                e("div", aa, [
                                  m(t(d.$t("commissionAmount")), 1),
                                  e("span", null, t(j.rebateAmount), 1),
                                ]),
                                e("div", ia, [
                                  m(t(d.$t("time")), 1),
                                  e("span", null, t(j.searchTime), 1),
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
                ["api", "list", "page-query"]
              ),
            ]),
            _(
              M,
              {
                show: h.value,
                "onUpdate:show": R[7] || (R[7] = (j) => (h.value = j)),
                round: "",
                position: "bottom",
              },
              {
                default: x(() => [
                  _(
                    te,
                    {
                      modelValue: l.value,
                      "onUpdate:modelValue":
                        R[5] || (R[5] = (j) => (l.value = j)),
                      onCancel: R[6] || (R[6] = (j) => (h.value = !1)),
                      onConfirm: f,
                      title: d.$t("pickDate"),
                      "min-date": n(g),
                      "max-date": n(D),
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
            _(
              M,
              {
                show: s.value,
                "onUpdate:show": R[9] || (R[9] = (j) => (s.value = j)),
                round: "",
                position: "bottom",
              },
              {
                default: x(() => [
                  _(
                    de,
                    {
                      "columns-field-names": r,
                      columns: p.value,
                      onCancel: R[8] || (R[8] = (j) => (s.value = !1)),
                      onConfirm: P,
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
const ra = z(la, [
    ["__scopeId", "data-v-10d1559c"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/promotion/TeamReport/index.vue",
    ],
  ]),
  nl = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: ra },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  ca = (y) => (Z("data-v-ede350d4"), (y = y()), ee(), y),
  da = { class: "TeamReportDetail__C" },
  _a = { class: "TeamReportDetail__C-head" },
  ua = { class: "TeamReportDetail__C-head-top" },
  va = { class: "TeamReportDetail__C-head-detail" },
  pa = { class: "TeamReportDetail__C-head-detail-lv" },
  ma = { class: "TeamReportDetail__C-head-detail-commission" },
  ha = { class: "TeamReportDetail__C-head-detail-time" },
  $a = ca(() => e("div", { class: "TeamReportDetail__C-img" }, null, -1)),
  ya = { class: "TeamReportDetail__C-detail" },
  fa = { class: "title" },
  ba = { class: "box" },
  ga = { class: "TeamReportDetail__C-body-item" },
  ka = { class: "TeamReportDetail__C-body-item" },
  Ca = { class: "level" },
  wa = { class: "TeamReportDetail__C-body-item" },
  Ra = { class: "meony" },
  Da = { class: "TeamReportDetail__C-body-item" },
  Ta = { class: "meony" },
  Sa = { class: "TeamReportDetail__C-body-grade" },
  La = { class: "TeamReportDetail__C-body-grade-th" },
  Ia = { class: "item" },
  Aa = { class: "item" },
  Ma = { class: "item" },
  Ya = { class: "item" },
  Na = { class: "item" },
  Pa = { class: "icon-LV" },
  Ba = { class: "txt" },
  ja = { class: "item" },
  Ha = { class: "item" },
  Oa = { class: "item" },
  Ua = V({
    __name: "index",
    setup(y) {
      const o = G(),
        b = ve(),
        { t: c } = Q(),
        p = {
          1: c("commissionLottery"),
          2: c("commissionElectric"),
          3: c("commissionLive"),
          4: c("commissionSport"),
          5: c("commissionGames"),
          6: c("commissionChess"),
        },
        r = () => {
          o.go(-1);
        },
        u = T(),
        h = async () => {
          try {
            const s = await be({ date: b.query.date });
            u.value = s;
          } catch {}
        };
      return (
        F(() => {
          h();
        }),
        (s, g) => {
          var k, v, l, f, C;
          const D = S("NavBar");
          return (
            a(),
            i("div", da, [
              _(
                D,
                { title: s.$t("details"), "left-arrow": "", onClickLeft: r },
                null,
                8,
                ["title"]
              ),
              e("div", _a, [
                e(
                  "div",
                  ua,
                  t((k = u.value) == null ? void 0 : k.settlementTime),
                  1
                ),
                e("div", va, [
                  e("div", pa, [
                    m(t(s.$t("totalBetP")), 1),
                    e(
                      "span",
                      null,
                      t(
                        (v = u.value) == null
                          ? void 0
                          : v.children_LotteryAmount_Users
                      ) + t(s.$t("people")),
                      1
                    ),
                  ]),
                  e("div", ma, [
                    m(t(s.$t("totalBetA")), 1),
                    e(
                      "span",
                      null,
                      t(
                        n(Y)(
                          (l = u.value) == null
                            ? void 0
                            : l.children_LotteryAmount
                        )
                      ),
                      1
                    ),
                  ]),
                  N(` <div class="TeamReportDetail__C-head-detail-time">
					{{$t('rebateLevel')}}<span>LV5</span>
				</div> `),
                  e("div", ha, [
                    m(t(s.$t("totalCommissionA")), 1),
                    e(
                      "span",
                      null,
                      t((f = u.value) == null ? void 0 : f.rebateAmount_Last),
                      1
                    ),
                  ]),
                ]),
              ]),
              $a,
              e("div", ya, [
                e(
                  "div",
                  {
                    class: "btn",
                    onClick:
                      g[0] ||
                      (g[0] = (I) => n(o).push({ name: "RebateRatio" })),
                  },
                  t(s.$t("rebateRules")),
                  1
                ),
              ]),
              (a(!0),
              i(
                H,
                null,
                O(
                  (C = u.value) == null ? void 0 : C.rebateWhereItems,
                  (I, w) => (
                    a(),
                    i("div", { class: "TeamReportDetail__C-body", key: w }, [
                      e("div", fa, t(p[I.type]), 1),
                      e("div", ba, [
                        e("div", ga, [
                          m(t(s.$t("betPeople")) + " ", 1),
                          e(
                            "span",
                            null,
                            t(I.children_LotteryAmount_Users) +
                              t(s.$t("people")),
                            1
                          ),
                        ]),
                        e("div", ka, [
                          m(t(s.$t("rebateLevel")) + " ", 1),
                          e("span", Ca, "LV" + t(I.rebateLevel), 1),
                        ]),
                        e("div", wa, [
                          m(t(s.$t("betMoney")) + " ", 1),
                          e("span", Ra, t(n(Y)(I.children_LotteryAmount)), 1),
                        ]),
                        e("div", Da, [
                          m(t(s.$t("commSettlement")) + " ", 1),
                          e("span", Ta, t(n(Y)(I.rebateAmount)), 1),
                        ]),
                      ]),
                      e("div", Sa, [
                        e("div", La, [
                          e("div", Ia, t(s.$t("lowerLevel")), 1),
                          e("div", Aa, t(s.$t("betAmounts")), 1),
                          e("div", Ma, t(s.$t("rebateRatio")), 1),
                          e("div", Ya, t(s.$t("betRebateAmount")), 1),
                        ]),
                        (a(!0),
                        i(
                          H,
                          null,
                          O(
                            I.rebateWhereItemDetails,
                            (P, $) => (
                              a(),
                              i(
                                "div",
                                {
                                  class: "TeamReportDetail__C-body-grade-tr",
                                  key: $,
                                },
                                [
                                  e("div", Na, [
                                    e("div", Pa, [
                                      e("span", Ba, "L" + t(P.levelId), 1),
                                    ]),
                                  ]),
                                  e("div", ja, t(P.children_LotteryAmount), 1),
                                  e("div", Ha, t(P.rebateRate) + "%", 1),
                                  e("div", Oa, t(n(_e)(P.rebateAmount)), 1),
                                ]
                              )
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
            ])
          );
        }
      );
    },
  });
const xa = z(Ua, [
    ["__scopeId", "data-v-ede350d4"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/promotion/MyCommission/MyCommissionDetail/index.vue",
    ],
  ]),
  ol = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: xa },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  X = (y) => (Z("data-v-d1f3a81f"), (y = y()), ee(), y),
  Va = { class: "invitationDetail__container" },
  za = { class: "invitationDetail__container-content" },
  qa = { class: "invitationDetail__container-content__item" },
  Ea = { class: "invitationDetail__container-content__item-header" },
  Ga = X(() => e("span", null, "1级", -1)),
  Fa = { class: "invitationDetail__container-content__item-body" },
  Qa = X(() => e("span", null, "MemberNNG0DDAF", -1)),
  Wa = X(() =>
    e("div", null, [e("span", null, "UID"), e("span", null, "90164")], -1)
  ),
  Xa = X(() => e("span", null, "50,000.00", -1)),
  Ka = X(() => e("span", null, "50,000.00", -1)),
  Ja = X(() =>
    e("div", null, [e("span", null, "总返佣"), e("span", null, "88")], -1)
  ),
  Za = X(() => e("span", null, "88", -1)),
  ei = X(() =>
    e(
      "div",
      null,
      [e("span", null, "获得返佣"), e("span", null, "50,000.00")],
      -1
    )
  ),
  ti = X(() => e("span", null, "2023-02-13 16:22:30", -1)),
  ni = ["src"],
  oi = { class: "invitationDetail__container-betHistory" },
  si = { class: "canvas" },
  ai = X(() =>
    e(
      "canvas",
      { width: "20", height: "320", class: "icon_after", id: "canvas" },
      null,
      -1
    )
  ),
  ii = V({
    __name: "index",
    setup(y) {
      const o = [
          { title: "彩票投注", spent: "50,000.00" },
          { title: "Slots投注", spent: "50,000.00" },
          { title: "赌场投注", spent: "50,000.00" },
          { title: "Slots投注", spent: "50,000.00" },
          { title: "赌场投注", spent: "50,000.00" },
          { title: "Slots投注", spent: "50,000.00" },
          { title: "赌场投注", spent: "50,000.00" },
          { title: "Slots投注", spent: "50,000.00" },
          { title: "赌场投注", spent: "50,000.00" },
        ],
        b = G();
      function c() {
        b.back();
      }
      F(() => {
        p();
      });
      const p = () => {
        const u = document.getElementById("canvas").getContext("2d");
        let h = o.length - 1;
        u.beginPath(),
          (u.strokeStyle = "var(--main-color)"),
          u.moveTo(10, 28),
          u.setLineDash([1, 1]);
        let s = h * 3 + 32;
        u.lineTo(10, h * 28 + s), u.stroke();
      };
      return (r, u) => {
        const h = S("NavBar"),
          s = S("svg-icon");
        return (
          a(),
          i("div", Va, [
            _(
              h,
              { title: r.$t("myInvitation"), "left-arrow": "", onClickLeft: c },
              null,
              8,
              ["title"]
            ),
            e("div", za, [
              e("div", qa, [
                e("div", Ea, [e("span", null, t(r.$t("startUp")), 1), Ga]),
                e("div", Fa, [
                  e("div", null, [e("span", null, t(r.$t("nickName")), 1), Qa]),
                  Wa,
                  e("div", null, [
                    e("span", null, t(r.$t("totalBetAmount")), 1),
                    Xa,
                  ]),
                  e("div", null, [
                    e("span", null, t(r.$t("totalRechargeAmount")), 1),
                    Ka,
                  ]),
                  Ja,
                  e("div", null, [
                    e("span", null, t(r.$t("subordinatesNumber")), 1),
                    Za,
                  ]),
                  ei,
                  e("div", null, [
                    e("span", null, t(r.$t("loginTime")), 1),
                    ti,
                  ]),
                ]),
              ]),
              e("img", { src: n(pe)("main", "moonBar") }, null, 8, ni),
            ]),
            e("div", oi, [
              e("div", si, [
                (a(!0),
                i(
                  H,
                  null,
                  O(
                    o.length,
                    (g) => (a(), oe(s, { name: "round", class: "img", key: g }))
                  ),
                  128
                )),
              ]),
              ai,
              (a(),
              i(
                H,
                null,
                O(o, (g, D) =>
                  e("div", { key: D }, [
                    e("span", null, t(g.title), 1),
                    e("div", null, t(g.spent), 1),
                  ])
                ),
                64
              )),
            ]),
          ])
        );
      };
    },
  });
const li = z(ii, [
    ["__scopeId", "data-v-d1f3a81f"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/promotion/MyInvitation/InvitationDetail/index.vue",
    ],
  ]),
  sl = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: li },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  ri = { class: "customer-container" },
  ci = { class: "customer-container-header" },
  di = { class: "customer-container-header-belly" },
  _i = { alt: "" },
  ui = V({
    __name: "index",
    setup(y) {
      const {
          goBack: o,
          onClickUrl: b,
          CollectionList: c,
          getServiceList: p,
          getIcons: r,
          List: u,
        } = Ce({ ServerType: 1 }),
        h = history.state.itemId,
        s = ne({ typeId: h });
      return (
        F(async () => {
          p(s);
        }),
        (g, D) => {
          const k = S("NavBar"),
            v = ue("lazy");
          return (
            a(),
            i("div", ri, [
              e("div", ci, [
                _(
                  k,
                  {
                    title: g.$t("poxyServer"),
                    class: "main",
                    "left-arrow": "",
                    onClickLeft: n(o),
                  },
                  null,
                  8,
                  ["title", "onClickLeft"]
                ),
                e("div", di, [
                  ie(e("img", _i, null, 512), [
                    [v, n(r)("promotion", "serverbg")],
                  ]),
                ]),
              ]),
              _(n(u), { list: n(c), onOnClick: n(b) }, null, 8, [
                "list",
                "onOnClick",
              ]),
            ])
          );
        }
      );
    },
  });
const vi = z(ui, [
    ["__scopeId", "data-v-49bd7182"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/promotion/Server/ServiceCollection/index.vue",
    ],
  ]),
  al = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: vi },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  pi = { class: "invitation" },
  mi = { class: "invitation-item" },
  hi = { class: "name" },
  $i = { class: "uid" },
  yi = { key: 0 },
  fi = { class: "money" },
  bi = { key: 1 },
  gi = { class: "money" },
  ki = { key: 2 },
  Ci = { class: "money" },
  wi = { key: 3 },
  Ri = { class: "money turnover" },
  Di = { key: 4 },
  Ti = V({
    __name: "index",
    setup(y) {
      const { query: o, partnerList: b, goBack: c } = we(),
        { t: p } = Q();
      return (r, u) => {
        const h = S("NavBar");
        return (
          a(),
          i("div", pi, [
            _(
              h,
              {
                title: r.$t("inviteRecord"),
                "left-arrow": "",
                onClickLeft: n(c),
              },
              null,
              8,
              ["title", "onClickLeft"]
            ),
            _(
              me,
              {
                distance: 60,
                api: n(at),
                list: n(b),
                "onUpdate:list":
                  u[0] || (u[0] = (s) => (he(b) ? (b.value = s) : null)),
                "page-query": n(o),
                "onUpdate:pageQuery":
                  u[1] || (u[1] = (s) => (he(o) ? (o.value = s) : null)),
                isAutoLoad: !0,
              },
              {
                content: x(() => [
                  e("ul", null, [
                    (a(!0),
                    i(
                      H,
                      null,
                      O(
                        n(b),
                        (s) => (
                          a(),
                          i("li", mi, [
                            e("p", null, [
                              e("span", hi, t(s.nickName), 1),
                              m(),
                              e("span", $i, "UID:" + t(s.userId), 1),
                            ]),
                            e("p", null, [
                              e("span", null, t(r.$t("registerTime")), 1),
                              m(),
                              e("span", null, t(s.registerTime), 1),
                            ]),
                            s.firstAmount > -1
                              ? (a(),
                                i("p", yi, [
                                  e("span", null, t(r.$t("deposit1a")), 1),
                                  m(),
                                  e("span", fi, t(n(Y)(s.firstAmount)), 1),
                                ]))
                              : N("v-if", !0),
                            s.secondAmount > -1
                              ? (a(),
                                i("p", bi, [
                                  e("span", null, t(r.$t("deposit2a")), 1),
                                  m(),
                                  e("span", gi, t(n(Y)(s.secondAmount)), 1),
                                ]))
                              : N("v-if", !0),
                            s.thirdAmount > -1
                              ? (a(),
                                i("p", ki, [
                                  e("span", null, t(r.$t("deposit3a")), 1),
                                  m(),
                                  e("span", Ci, t(n(Y)(s.thirdAmount)), 1),
                                ]))
                              : N("v-if", !0),
                            s.status < 2
                              ? (a(),
                                i("p", wi, [
                                  e("span", null, t(r.$t("turnover")), 1),
                                  e("span", Ri, t(n(Y)(s.turnover)), 1),
                                ]))
                              : (a(),
                                i("p", Di, [
                                  e("span", null, t(n(p)("statusMay")), 1),
                                  m(),
                                  e(
                                    "span",
                                    {
                                      class: se([
                                        "status",
                                        { isRecharge: s.status == 2 },
                                      ]),
                                    },
                                    t(
                                      s.status == 3
                                        ? n(p)("rewardExpired")
                                        : n(p)("bounsReceived")
                                    ),
                                    3
                                  ),
                                ])),
                          ])
                        )
                      ),
                      256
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
const Si = z(Ti, [
    ["__scopeId", "data-v-09881eb5"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/promotion/TeamPartner/Invitation/index.vue",
    ],
  ]),
  il = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: Si },
      Symbol.toStringTag,
      { value: "Module" }
    )
  ),
  Se = (y) => (Z("data-v-56f58e4b"), (y = y()), ee(), y),
  Li = { class: "TeamReportDetail__C" },
  Ii = { class: "TeamReportDetail__C-head" },
  Ai = { class: "TeamReportDetail__C-head-top" },
  Mi = Se(() => e("span", null, "8729837", -1)),
  Yi = { class: "TeamReportDetail__C-head-detail" },
  Ni = { class: "TeamReportDetail__C-head-detail-lv" },
  Pi = { class: "TeamReportDetail__C-head-detail-commission" },
  Bi = { class: "TeamReportDetail__C-head-detail-time" },
  ji = Se(() => e("div", { class: "TeamReportDetail__C-img" }, null, -1)),
  Hi = { class: "TeamReportDetail__C-detail" },
  Oi = V({
    __name: "index",
    setup(y) {
      const { t: o } = Q();
      ve();
      const b = G(),
        c = T({
          name: "ace***@gmail.com",
          level: 1,
          commission: 1e5,
          time: "2022-05-87",
          list: [
            { name: o("commissionLottery"), money: 88888.88 },
            { name: o("commissionElectric"), money: 88888.88 },
            { name: o("commissionLive"), money: 88888.88 },
          ],
        }),
        p = () => {
          b.go(-1);
        };
      return (
        F(() => {}),
        (r, u) => {
          const h = S("NavBar");
          return (
            a(),
            i("div", Li, [
              _(
                h,
                { title: r.$t("details"), "left-arrow": "", onClickLeft: p },
                null,
                8,
                ["title"]
              ),
              e("div", Ii, [
                e("div", Ai, [m(t(c.value.name) + " ", 1), Mi]),
                e("div", Yi, [
                  e("div", Ni, [
                    m(t(r.$t("friendsGrade")), 1),
                    e("span", null, t(c.value.level), 1),
                  ]),
                  e("div", Pi, [
                    m(t(r.$t("commissionAmount")), 1),
                    e("span", null, t(n(Y)(c.value.commission)), 1),
                  ]),
                  e("div", Bi, [
                    m(t(r.$t("time")), 1),
                    e("span", null, t(c.value.time), 1),
                  ]),
                ]),
              ]),
              ji,
              e("div", Hi, [
                (a(!0),
                i(
                  H,
                  null,
                  O(
                    c.value.list,
                    (s, g) => (
                      a(),
                      i(
                        "div",
                        { key: g, class: "TeamReportDetail__C-detail-item" },
                        [
                          m(t(s.name) + " ", 1),
                          e("span", null, t(n(Y)(s.money)), 1),
                        ]
                      )
                    )
                  ),
                  128
                )),
              ]),
            ])
          );
        }
      );
    },
  });
const Ui = z(Oi, [
    ["__scopeId", "data-v-56f58e4b"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/promotion/TeamReport/TeamReportDetail/index.vue",
    ],
  ]),
  ll = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: Ui },
      Symbol.toStringTag,
      { value: "Module" }
    )
  );
export {
  Te as S,
  Gi as a,
  Fi as b,
  Qi as c,
  Wi as d,
  Xi as e,
  Ki as f,
  Ji as g,
  Zi as h,
  Ei as i,
  el as j,
  tl as k,
  nl as l,
  ol as m,
  sl as n,
  al as o,
  il as p,
  ll as q,
};
//# sourceMappingURL=page-promotion-c173e0d1.js.map
