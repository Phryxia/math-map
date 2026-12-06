# 최상위 거래 순환

# 개요

**최상위 거래 순환(top trading cycles, TTC)** 은 저마다 물건 하나씩을 가진 사람들이 돈 없이 물건을 바꿀 때, 각자 가장 원하는 물건의 주인을 가리키게 하고 생긴 순환을 따라 물건을 바꾸는 절차다. 세 사람이 집 한 채씩을 가졌고, 2 와 3 이 둘 다 1 의 집을 가장 원하는 경우처럼 원하는 것이 겹치면 누구에게 무엇을 줄지 정해야 한다.

최상위 거래 순환은 어느 무리도 자기들끼리 집을 바꿔 더 나아질 수 없는 배정을 주고, 자기 선호를 거짓으로 알려 이득을 볼 수 없게 한다.

# 직관

사람 1, 2, 3 이 집 h1, h2, h3 을 하나씩 가졌다. 좋아하는 순서는 다음과 같다.

- 1: h2, h1, h3
- 2: h1, h3, h2
- 3: h1, h2, h3

각자 가장 좋아하는 집의 주인을 가리킨다. 1 은 h2 의 주인 2 를, 2 는 h1 의 주인 1 을, 3 도 1 을 가리킨다. 아래 그림에서 빨간 화살표가 1 과 2 사이의 순환이다.

![사람 1, 2, 3 을 나타낸 점 셋과, 1 과 2 가 서로를 가리키는 빨간 화살표 둘, 3 이 1 을 가리키는 검은 화살표](figures/top-trading-cycles-round-one.svg)

순환을 따라 1 은 h2 를, 2 는 h1 을 받고 둘은 빠진다. 남은 3 은 자기 집 h3 만 가리킬 수 있으므로 h3 을 가진다.

3 은 h1 을 원했지만 받지 못했다. 3 에게 h1 을 주는 배정에서는 2 가 h1 보다 못한 집을 받는데, 그러면 2 는 거래를 거부하고 자기 집 h1 을 지키는 편이 낫다. h1 의 주인 2 가 h1 을 가장 원하는 1 과 바로 맞바꿀 수 있으므로 3 의 몫이 되지 않는다.

# 정의

## 주택 시장

**주택 시장(housing market)** 은 사람의 유한집합 $N$, 사람 $i$ 가 처음 가진 집 $h_i$, 사람마다 집 전체 $H=\lbrace h_i:i\in N\rbrace$ 위의 전순서인 선호 $\succ_i$ 로 정해진다. **배정(allocation)** 은 전단사 $\mu:N\to H$ 이고, $\mu(i)$ 는 $i$ 가 받는 집이다. 직관 절의 시장은 $N=\lbrace 1,2,3\rbrace$ 이고 $h_2\succ_1h_1\succ_1h_3$ 같은 선호를 가진다.

## 핵

사람의 부분집합 $S$ 가 배정 $\mu$ 를 **막는다(block)** 는 것은 $S$ 의 사람들이 처음 가진 집들만 자기들끼리 나눠 갖는 배정 $\nu$ 가 있어서, $S$ 의 모든 사람이 $\nu(i)\succeq_i\mu(i)$ 이고 적어도 한 사람은 $\nu(i)\succ_i\mu(i)$ 라는 뜻이다. 어느 무리도 막지 못하는 배정의 집합을 **엄격한 핵(strict core)** 이라 한다.

직관 절에서 배정 $1\mapsto h_2$, $2\mapsto h_3$, $3\mapsto h_1$ 은 $S=\lbrace 2\rbrace$ 가 막는다. 2 혼자 h1 을 가지면 h3 보다 낫다.

## 최상위 거래 순환 알고리즘

남은 사람마다 남은 집 가운데 가장 좋아하는 집의 주인을 가리키게 하고, 생긴 순환마다 각자 가리킨 집을 주고 빼는 일을 사람이 남지 않을 때까지 되풀이한다.

```javascript
function topTradingCycles(people, owner, prefers) {
  // owner[i]: i 가 처음 가진 집, prefers[i]: i 가 좋아하는 순서의 집 목록
  const ownerOf = new Map(people.map((i) => [owner[i], i]));
  const remaining = new Set(people);
  const result = {};
  while (remaining.size > 0) {
    const points = {};
    for (const i of remaining) {
      const best = prefers[i].find((h) => remaining.has(ownerOf.get(h)));
      points[i] = ownerOf.get(best);
    }
    let i = remaining.values().next().value;
    const visited = new Set();
    while (!visited.has(i)) { visited.add(i); i = points[i]; }
    const cycle = [i];
    for (let j = points[i]; j !== i; j = points[j]) cycle.push(j);
    for (const j of cycle) result[j] = owner[points[j]];
    for (const j of cycle) remaining.delete(j);
  }
  return result;
}
```

이번 회에 생긴 다른 순환은 다음 회에도 그대로 남으므로, 한 번에 순환 하나를 빼도 결과는 같다.

# 성질

## 순환의 존재

남은 사람마다 화살표가 정확히 하나씩 나가는 유한한 방향 그래프에는 순환이 있다. 아무 사람에서 출발해 화살표를 따라가면 사람이 유한하므로 언젠가 이미 지난 사람으로 돌아온다. 자기 집을 가리키는 고리도 순환이다. 그래서 매 회 적어도 한 사람이 빠지고, 알고리즘은 많아야 $\lvert N\rvert$ 회에 끝난다.

## 핵의 유일성

정리(Shapley–Scarf, 1974; Roth–Postlewaite, 1977). 선호가 전순서이면 최상위 거래 순환의 배정은 엄격한 핵의 유일한 원소다[^1][^2].

증명의 요지. 첫 회의 순환에 든 사람들은 남은 모든 집 가운데 가장 좋은 집을 받으므로 그들이 든 순환은 어느 핵 배정에서도 그대로여야 한다. 그렇지 않은 배정은 그 순환의 사람들이 자기들끼리 바꿔 막는다. 그 사람들을 빼고 남은 시장에 같은 논증을 되풀이하면 핵 배정이 회마다 정해진다. 거꾸로 최상위 거래 순환의 배정을 막는 무리가 있으면, 그 무리에서 가장 먼저 빠진 사람은 이미 남은 것 가운데 가장 좋은 집을 받았으므로 더 나아질 수 없고, 같은 논증을 회마다 적용하면 모순이 나온다.

직관 절의 배정 $1\mapsto h_2$, $2\mapsto h_1$, $3\mapsto h_3$ 이 그 유일한 핵 배정이다.

## 전략 무관성

정리(Roth, 1982). 최상위 거래 순환에서는 누구도 자기 선호를 거짓으로 알려 더 좋은 집을 받을 수 없다[^3].

증명의 요지. 사람 $i$ 가 빠지기 전에 생긴 순환들은 $i$ 를 거치지 않으므로 $i$ 의 신고와 상관없이 생긴다. $i$ 가 정직하게 신고하면 $i$ 를 가리키는 사슬에 남은 집들 가운데 가장 좋은 집을 받고, 거짓으로 신고해도 받을 수 있는 집은 그 사슬 위의 집뿐이다.

## 특징짓기

정리(Ma, 1994). 주택 시장의 배정 규칙 가운데 개인 합리성(누구도 처음 집보다 못한 집을 받지 않는다), Pareto 효율성(Pareto efficiency), 전략 무관성(strategy-proofness)을 함께 만족하는 것은 최상위 거래 순환뿐이다[^4].

## 경쟁 균형과의 관계

같은 회의 순환에 든 집들에 같은 값을, 나중 회의 집일수록 낮은 값을 매기면, 각자 자기 집을 판 돈으로 살 수 있는 집 가운데 가장 좋은 집이 최상위 거래 순환이 준 집이다. 이 배정은 나눌 수 없는 물건의 교환 경제에서 [Walras 균형](walrasian-equilibrium.md)이고, 선호가 전순서이면 균형 배정은 이것 하나다[^2].

# 활용

- 신장 교환. 신장을 주려는 사람과 받을 환자의 쌍이 혈액형이 맞지 않으면, 쌍들이 기증자를 집처럼 맞바꾸는 순환을 찾는다. Roth, Sönmez, Ünver 는 대기 명단을 더한 최상위 거래 순환으로 이 교환을 설계했다[^5].
- 학교 배정. 학생의 우선순위를 학교가 가진 몫으로 보고 최상위 거래 순환을 돌리면 효율적이고 전략 무관한 배정이 나온다. [안정 매칭](stable-matching.md)의 학생 제안 지연 수락과 견주어, 이 배정은 안정성 대신 Pareto 효율성을 얻는다.
- 기숙사 방 재배정처럼 이미 가진 방이 있는 사람들이 방을 바꾸는 문제에 쓴다.

[^1]: L. Shapley, H. Scarf, "On cores and indivisibility", *Journal of Mathematical Economics* 1 (1974), 23–37.
[^2]: A. E. Roth, A. Postlewaite, "Weak versus strong domination in a market with indivisible goods", *Journal of Mathematical Economics* 4 (1977), 131–137.
[^3]: A. E. Roth, "Incentive compatibility in a market with indivisible goods", *Economics Letters* 9 (1982), 127–132.
[^4]: J. Ma, "Strategy-proofness and the strict core in a market with indivisibilities", *International Journal of Game Theory* 23 (1994), 75–83.
[^5]: A. E. Roth, T. Sönmez, M. U. Ünver, "Kidney exchange", *The Quarterly Journal of Economics* 119 (2004), 457–488.

# 연관 문서

## 선수지식

- [안정 매칭](stable-matching.md)

## 더 알아보기

- [순차 독재](serial-dictatorship.md)

#graph_theory #algorithms #optimization
