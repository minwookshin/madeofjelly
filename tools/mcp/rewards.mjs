export function rewards({
  blue,
  sky,
  mint,
  pink,
  red,
  gold,
  violet,
  w,
  ink,
  path: P,
  line: L,
  rect: R,
  dot: D,
  g: G,
}) {
  const rows = [],
    amber = "#FF982C",
    peach = "#FFF0A0",
    dark = "#54328D",
    green = "#06AC79";
  const add = (name, color, keys, ms, voice, layers, pose, tilt = 1) =>
    rows.push({
      name,
      color,
      keys: "new rewards " + keys,
      ms,
      tilt,
      voice,
      feel: [1.04, 422 + tilt * 12, 8.2, 84],
      svg: layers.join("").replaceAll("@", color),
      pose,
    });
  const star = (x, y, r, c) =>
    G(
      '<g transform="translate(' +
        x +
        " " +
        y +
        ") scale(" +
        r / 5 +
        ')">' +
        P(
          "M-1.5-3Q0-6.9 1.5-3L2-2.2Q7-2 3.9.9L3 1.7Q4.6 6.8 0 4Q-4.6 6.8-3 1.7L-3.9.9Q-7-2-2-2.2Z",
          c,
        ) +
        "</g>",
    );
  const eyes = (x, y) =>
    G(L("M" + (x - 1.65) + " " + y + "v1.55m3.3-1.55v1.55", 1.4, ink));
  const tilt = "curve(0,0,.17,-6,.42,8,.62,-3,.82,.62,1,0)";
  add(
    "Flame",
    red,
    "fire streak daily hot 불꽃 연속",
    1240,
    ["pop", 419, 88],
    [
      P(
        "M-1-10.6C-2.6-11.8-3.2-10.6-3.2-9C-3-3.3-9.6-3.2-9.6 2.8C-9.6 13.9 9.7 13.8 9.7 2.3Q9.7-1.8 6.4-5.1C5-6.5 5.8-2 3.6-2.4Q3.3-7.5-1-10.6Z",
      ),
      P(
        "M-.1-.6C-1.4 1.6-4.9 3.1-4.5 6.2C-4 12 5 11.8 5 5.9Q5 2.3 1.2-.9Q.4-1.7-.1-.6Z",
        gold,
      ),
    ],
    `const a=B(.03,.29,.57),b=B(.35,.54,.84);S(0,around(0,9,rot(${tilt})+scale(1-.1*a+.06*b,1+.19*a-.07*b)));S(1,around(0,10,rot(-9*a+5*b)+scale(1+.18*a,1+.47*B(.13,.39,.76))))`,
    -2,
  );
  add(
    "Trophy",
    gold,
    "cup winner first award 우승 트로피",
    1390,
    ["bell", 672, 150],
    [
      L("M-5-6.9H-9Q-11-7-10-3Q-9 1-5 1", 2.7, amber),
      L("M5-6.9H9Q11-7 10-3Q9 1 5 1", 2.7, amber),
      R(-1.9, 1, 3.8, 8, 1.7, amber),
      R(-6, 7, 12, 3.8, 1.9),
      P(
        "M-7.1-7.8Q-7.1-10-4.6-10H4.6Q7.1-10 7.1-7.8V-3C7.1 6.8-7.1 6.8-7.1-3Z",
      ),
      star(0, -3.6, 3.8, w),
    ],
    `const a=B(.04,.33,.65),b=B(.54,.65,.83);pose(-3*a+.65*b,${tilt},0,.062*a-.12*b);for(let i=0;i<2;i++)S(i,around(i?6:-6,-6,rot((i?1:-1)*(16*B(.18,.43,.64)-8*B(.6,.74,.92)))));Z(5,0,-3.6,1+.34*B(.2,.48,.75))`,
  );
  add(
    "Target",
    pink,
    "bullseye goal dart 목표 과녁",
    1180,
    ["snap", 510, 96],
    [
      G(D(-0.8, 0.8, 9.9) + D(-0.8, 0.8, 6.5, w) + D(-0.8, 0.8, 3.45)),
      G(
        L("M-.8.8L8-8", 2.4, ink) +
          P(
            "M4-5V-8Q4-9 7-11Q8-12 8.3-10L8.6-8.6L10.5-8.3Q12-8 11-7L8.4-4.6Q7.8-4 5-4Z",
            violet,
          ),
      ),
    ],
    `const x=curve(0,0,.25,4,.38,-1,.53,.45,.72,-.1,1,0),hit=B(.29,.405,.6);S(1,move(x,-x)+around(0,0,rot(7*B(.4,.48,.62)-4*B(.57,.66,.81))));S(0,move(-hit,hit)+scale(1-.16*hit+.09*B(.45,.58,.79)))`,
    -1,
  );
  add(
    "Bolt",
    gold,
    "energy power lightning speed 번개",
    990,
    ["snap", 611, 81],
    [
      P(
        "M1-10.4C3-12.3 5.1-11.3 4.6-8.9L3.5-3.3H7Q10.9-3.3 8.3-.1L-1 10.3C-3.1 12.6-5.2 11.1-4.6 8.7L-3.4 3.3H-7Q-10.9 3.3-8.3.1Z",
      ),
      G(L("M-8-5l-1.6-1", 2.2, amber), 0),
      G(L("M8 5l1.6 1", 2.2, amber), 0),
    ],
    `const d=curve(0,0,.2,-2,.36,2.4,.53,-.78,.71,.28,1,0);pose(d,-3*d,-.48*d,.09*d);for(let i=1;i<=2;i++){const k=i===1?-1:1,a=B(.21,.37,.65);S(i,move(k*2*E(.2,.66),k*a),a)}`,
    3,
  );
  add(
    "Gem",
    blue,
    "diamond premium crystal 보석 다이아",
    1250,
    ["bell", 738, 130],
    [
      P(
        "M-10.7-1Q-11.8-2.6-10.6-4L-7.4-7.9Q-6.6-9-5-9H5Q6.6-9 7.4-7.9L10.6-4Q11.8-2.6 10.7-1L2 9.3Q0 11.7-2 9.3Z",
      ),
      P("M-10.9-2.2L-6.7-8.2Q-6-9-4.9-9H5Q6-9 6.8-8.2L10.9-2.2Z", sky),
      P("M-5.2-2.2L0-9 5.2-2.2 0 9.9Z", "#96E6FF"),
      G(L("M-7-4l2-2.3", 1.6, w)),
    ],
    `const a=E(.04,.82),turn=Math.cos(a*Math.PI*2),h=Math.sin(a*Math.PI*2);pose(-1.65*B(.03,.42,.85),-7*h);paths[2].setAttribute("d","M"+(-5.2+3*h)+"-2.2L0-9 "+(5.2+3*h)+"-2.2 0 9.9Z");S(3,move(11*(a-E(.67,.8)),0),1-E(.42,.67)+E(.8,.99));S(0,scale(.88+.12*turn,1));S(1,scale(.88+.12*turn,1))`,
  );
  add(
    "PartyPopper",
    violet,
    "celebrate party confetti success 축하 폭죽",
    1420,
    ["pop", 529, 122],
    [
      G(
        P(
          "M-10.7 7.6L-7-5Q-6-7.7-2-4C4.5.7 7.5 5.9 4.4 7L-7.8 10.8Q-11.7 11.8-10.7 7.6Z",
        ) +
          L("M-7.3.5Q-6 5.5-.5 7.3", 2.7, pink) +
          P("M-6-5Q-4-6.7 1.5-1.3Q7 4 5 5.7Q3 7-2 2Q-7-3-6-5Z", dark),
      ),
      L("M2-3Q6-3 5-6T9-9", 2.35, gold),
      D(9.2, -1.2, 1.8, pink),
      D(-2.1, -9, 1.55, mint),
      G(R(-1, -2, 2, 4, 1, blue), 0),
      G(R(-1, -2, 2, 4, 1, gold), 0),
    ],
    `const a=B(.11,.27,.5);S(0,move(-1.5*a,1.5*a)+rot(-6*a));S(1,around(2,-3,scale(1+.5*a)));for(let i=2;i<4;i++)S(i,move((i==2?2:-1)*a,-3*a+1*B(.4,.6,.81)));for(let i=4;i<6;i++){const x=E(.12,.79);pop(i,(i==4?12:2)*x,-13*B(.12,.43,.94)+6*x,B(.13,.32,.86),i*62*x)}`,
    -3,
  );
  add(
    "Lightbulb",
    gold,
    "idea light tip insight 아이디어 전구",
    1330,
    ["bell", 660, 110],
    [
      G(R(-3.5, 5, 7, 5.8, 2.6, violet) + R(-4.2, 5.1, 8.4, 2.45, 1.2, ink)),
      P(
        "M-4.3 4.4C-4.3 2-8.3.6-8.3-3.1C-8.3-13.6 8.3-13.6 8.3-3.1C8.3.6 4.3 2 4.3 4.4Q4.3 5.7 2.6 5.7H-2.6Q-4.3 5.7-4.3 4.4Z",
      ),
      L("M0 4V-.5L-2.9-3.5M0-.5L2.9-3.5", 2.2, w),
      ...[-1, 0, 1].map(() => G(R(-1, -1.9, 2, 3.8, 1, amber), 0)),
    ],
    `const a=B(.12,.35,.73);pose(-1*a,${tilt});S(2,around(0,4,scale(1+.28*B(.03,.2,.41),1+.2*a)));Z(1,0,5,1+.11*a);for(let i=0;i<3;i++)pop(i+3,11*(i-1),i===1?-14:-9,B(.18+i*.04,.37+i*.04,.7+i*.04),45*(i-1))`,
  );
  add(
    "Rocket",
    blue,
    "launch ship release space rocket 로켓 출시",
    1460,
    ["snap", 410, 125],
    [
      G(
        P(
          "M-6 3L-10 3Q-12 3-11 1L-8-2Q-7-3-3-3L3 3Q3 7 2 8L-1 11Q-3 12-3 10V6Z",
          violet,
        ) +
          P("M-7 0C-4-7 4-11 9-10Q10-10 10-9C11-4 7 4 0 7Q-1 7-4 4T-7 0Z") +
          D(3, -3, 3.1, w) +
          D(3, -3, 1.6, sky),
      ),
      P("M-7.8 4.9Q-11 5-10.8 10.6Q-5 11-4.9 7.8Z", gold),
      G(D(0, 0, 1.25, amber), 0),
      G(D(0, 0, 1.05, gold), 0),
    ],
    `const a=curve(0,0,.18,-1.7,.42,3.4,.65,-.61,.82,.19,1,0);pose(-a,-a*1.8,a);S(1,around(-6,6,scale(1+.62*B(.1,.25,.45)+.4*B(.32,.48,.64))));for(let i=0;i<2;i++){const x=E(.19+i*.08,.71+i*.08);pop(i+2,-6-6*x-i*2,6+6*x-i*2,B(.2+i*.08,.38+i*.08,.72+i*.08))}`,
    2,
  );
  add(
    "GraduationCap",
    violet,
    "learn education course school 학사모 졸업",
    1470,
    ["tap", 482, 100],
    [
      P("M-7 0V5C-7 10 7 10 7 5V0Z", dark),
      P("M-10-1Q-13-2.6-10-4L-2-8Q0-9 2-8L10-4Q13-2.6 10-1L2 3Q0 4-2 3Z"),
      G(L("M0-2.8L8.9.2", 1.8, gold) + D(0, -2.8, 1.55, gold)),
      G(L("M9 0V6", 1.8, gold) + R(7.3, 4, 3.4, 4.8, 1.7, amber)),
    ],
    `const a=B(.02,.33,.68);pose(-3.8*a+.47*B(.59,.72,.9),-11*a+3*B(.55,.7,.9));S(3,around(9,0,rot(curve(0,0,.25,-24,.49,30,.72,-14,.88,5,1,0))))`,
    -2,
  );
  add(
    "Medal",
    gold,
    "award rank first badge 메달 순위",
    1310,
    ["bell", 592, 119],
    [
      P("M-8-8Q-9-10.6-6.2-10.6H-3Q-2-10.6-1.5-9L2-2L-3 1Z", pink),
      P("M8-8Q9-10.6 6.2-10.6H3Q2-10.6 1.5-9L-2-2L3 1Z", blue),
      G(D(0, 3, 7.8) + D(0, 3, 5.65, amber) + L("M-1.7 1.3L.6.1V6", 2.4, w)),
    ],
    `const a=curve(0,0,.18,-1,.38,2.9,.57,-.9,.74,.37,1,0);for(let i=0;i<2;i++)S(i,around(0,-10,scale(1,1+.1*a)));S(2,move(-a*.4,a)+around(0,3,rot(4*a)))`,
  );
  add(
    "Sprout",
    mint,
    "growth plant leaf eco 새싹 성장",
    1500,
    ["pop", 578, 96],
    [
      L("M0 9V-1", 3, green),
      P("M0 2Q-10 3-10.8-5Q-11-7-9-7Q0-7 0 2Z"),
      P("M0-.4Q-1-10 9-10Q11-10 11-8Q10 1 0-.4Z", green),
      R(-5.5, 7.4, 11, 3.2, 1.6),
    ],
    `const a=B(.01,.28,.65);S(0,around(0,9,scale(1,1+.24*a)));for(let i=0;i<2;i++){const b=B(.1*i,.25+.12*i,.64+.14*i);S(1+i,move(0,-2*a)+around(0,i?0:2,rot((i?-1:1)*(-14*b+5*B(.49,.67,.94)))+scale(1+.16*b)))}`,
    2,
  );
  add(
    "Coin",
    gold,
    "money credit token currency reward 동전 포인트",
    1270,
    ["bell", 802, 119],
    [D(0, 0, 10.5), D(0, 0, 7.9, amber), G(R(-1.65, -5, 3.3, 10, 1.65, peach))],
    `const h=B(.02,.39,.75),a=Math.PI*2*E(.04,.76),x=Math.cos(a),s=Math.sqrt(.035+.965*x*x),land=B(.64,.76,.91);pose(-3.2*h+.63*land,-8*h,0,-.13*land);S(0,scale(s,1));for(let i=1;i<3;i++)S(i,move(1.6*Math.sin(a),0)+scale(s,1),Math.min(1,Math.abs(x)*3))`,
    -2,
  );
  return rows;
}
