# Banzhaf 지수

# 개요

**Banzhaf 지수(Banzhaf index, Banzhaf 권력 지수)** 는 투표에서 한 사람의 표가 결과를 바꾸는 확률로 그 사람의 권력을 재는 수다. 의석이 $50$, $49$, $1$ 인 세 정당이 $51$ 석으로 안건을 통과시키는 의회에서, $49$ 석 정당은 $1$ 석 정당보다 의석이 $49$ 배 많지만 둘 다 $50$ 석 정당과 손잡아야만 이긴다.

Banzhaf 지수는 다른 사람들이 찬반을 동전 던지기로 정한다고 놓고 내 표가 통과와 부결을 가르는 경우를 센다.

# 직관

세 정당을 의석 순으로 $1,2,3$ 이라 한다. $2$ 와 $3$ 이 각자 찬성과 반대를 고르는 경우는 네 가지다.

둘 다 반대이면 $1$ 이 찬성해도 $50$ 석이어서 부결이다. 둘 가운데 하나라도 찬성하면 $1$ 이 찬성할 때 통과, 반대할 때 부결이다. 그래서 $1$ 의 표가 결과를 가르는 경우는 넷 가운데 셋이다.

$2$ 의 표가 결과를 가르려면 $2$ 의 찬성으로 $51$ 석을 넘고 $2$ 가 빠지면 넘지 못해야 한다. $1$ 이 찬성하고 $3$ 이 반대하는 한 경우뿐이다. $1$ 과 $3$ 이 모두 찬성하면 $2$ 없이도 $51$ 석이다. $3$ 도 같은 계산으로 한 경우다.

세 정당의 표가 결과를 가르는 확률은 $3/4$, $1/4$, $1/4$ 이다. 합이 $1$ 이 되게 나누면 $3/5$, $1/5$, $1/5$ 이고, 의석 비율과 상관없이 $49$ 석 정당과 $1$ 석 정당의 권력이 같다.

# 정의

## 단순 게임

**단순 게임(simple game)** 은 [Shapley 값](shapley-value.md) 문서의 협력 게임 $(N,v)$ 가운데 $v$ 가 $0$ 과 $1$ 만 값으로 갖고 $S\subseteq T$ 이면 $v(S)\le v(T)$ 인 것이다. $v(S)=1$ 인 연합을 이기는 연합이라 한다. 의석 $w_i$ 와 정족수 $q$ 가 있으면 $\sum_{i\in S}w_i\ge q$ 일 때 $v(S)=1$ 로 두어 가중 투표 게임(weighted voting game)을 얻는다. 직관 절의 의회는 $w=(50,49,1)$, $q=51$ 이다.

## 결정표

$i\notin S$ 에서 $v(S\cup\lbrace i\rbrace)=1$ 이고 $v(S)=0$ 이면 $i$ 가 연합 $S$ 에서 **결정표(swing)** 를 갖는다고 한다. 직관 절에서 $1$ 은 $\lbrace 2\rbrace$, $\lbrace 3\rbrace$, $\lbrace 2,3\rbrace$ 에서 결정표를 갖고, $2$ 는 $\lbrace 1\rbrace$ 에서만 갖는다.

## Banzhaf 지수

$i$ 가 결정표를 갖는 연합 $S\subseteq N\setminus\lbrace i\rbrace$ 의 수를 $\eta_i$ 라 할 때 다음을 **Banzhaf 지수** 라 한다.

$$
\beta_i=\frac{\eta_i}{2^{n-1}}
$$

$\beta_i$ 는 $i$ 를 뺀 사람들이 각자 확률 $1/2$ 로 독립적으로 찬성할 때 $i$ 의 표가 결과를 가르는 확률이다. 합이 $1$ 이 되게 나눈 $\eta_i/\sum_j\eta_j$ 를 정규화 Banzhaf 지수라 한다. 직관 절에서 $\eta=(3,1,1)$ 이고 $\beta=(3/4,1/4,1/4)$ 다.

# 성질

## Shapley 값과의 비교

Shapley 값과 Banzhaf 지수는 모두 늘린 가치 $v(S\cup\lbrace i\rbrace)-v(S)$ 의 가중평균이고 가중치만 다르다. Shapley 값은 다음과 같다.

$$
\varphi_i=\sum_{S\subseteq N\setminus\lbrace i\rbrace}\frac{\lvert S\rvert!\thinspace(n-\lvert S\rvert-1)!}{n!}\bigl(v(S\cup\lbrace i\rbrace)-v(S)\bigr)
$$

Banzhaf 지수는 다음과 같다.

$$
\beta_i=\sum_{S\subseteq N\setminus\lbrace i\rbrace}\frac{1}{2^{n-1}}\bigl(v(S\cup\lbrace i\rbrace)-v(S)\bigr)
$$

Shapley 값은 연합의 크기를 먼저 고르게 뽑고 그 크기의 연합을 고르게 뽑는 평균이고, Banzhaf 지수는 모든 연합을 고르게 뽑는 평균이다. 직관 절의 의회에서 Shapley–Shubik 지수는 $(2/3,1/6,1/6)$ 이고 정규화 Banzhaf 지수는 $(3/5,1/5,1/5)$ 이어서 두 지수의 순서는 같고 값은 다르다.

## 공리에 의한 특징

Banzhaf 지수는 Shapley 값의 효율성을 만족하지 않는다. 직관 절에서 $\sum_i\beta_i=5/4\ne 1$ 이다.

정리(Dubey–Shapley)[^1]. 단순 게임 위의 지수 가운데 무임 참가자 조건, 대칭성, 이전 조건(transfer), 그리고 지수의 합이 결정표 수의 합을 $2^{n-1}$ 로 나눈 값과 같다는 조건을 만족하는 것은 Banzhaf 지수 하나뿐이다.

이전 조건은 두 단순 게임 $v,w$ 에 대해 다음이 성립한다는 조건이다.

$$
\beta(\max(v,w))+\beta(\min(v,w))=\beta(v)+\beta(w)
$$

단순 게임의 합은 단순 게임이 아니므로 Shapley 값의 가법성 대신 이 조건을 쓴다.

## 권력이 없는 의석

가중 투표 게임에서 의석이 양수인데 $\eta_i=0$ 일 수 있다. 의석이 $9,9,7,3,1,1$ 이고 정족수가 $16$ 이면, 이기는 연합은 의석 $9,9,7$ 인 세 사람 가운데 둘을 반드시 포함한다. 세 사람 가운데 하나만 있으면 나머지를 모두 더해도 의석 합이 많아야 $14$ 여서 $16$ 에 못 미치기 때문이다. 그래서 의석 $3,1,1$ 인 세 사람은 어느 연합에서도 결정표를 갖지 못하고 Banzhaf 지수가 $0$ 이다. Banzhaf 는 미국 지방 의회의 가중 투표를 이 방법으로 분석했다[^2].

## Penrose 제곱근 법칙

유권자 $m$ 명($m$ 홀수)이 단순 다수결로 정하면, 한 유권자의 표가 결과를 가르는 것은 나머지 $m-1$ 명이 정확히 반으로 갈릴 때다. 그 확률은 [이항분포](binomial-distribution.md)의 가운데 항이고 [Stirling 공식](stirling-formula.md)으로 다음과 같다.

$$
\binom{m-1}{(m-1)/2}\frac{1}{2^{m-1}}\approx\sqrt{\frac{2}{\pi m}}
$$

정리(Penrose)[^3]. 인구 $m_k$ 인 나라들이 각자 다수결로 대표의 표를 정하고, 대표들이 가중 투표로 최종 결정을 할 때, 대표의 Banzhaf 지수가 $\sqrt{m_k}$ 에 비례하면 모든 나라의 유권자 한 명이 결과를 가르는 확률이 근사적으로 같다.

유권자 한 명이 결과를 가르는 확률은 자기 나라의 결정을 가르는 확률 $\sqrt{2/(\pi m_k)}$ 와 그 나라 대표가 최종 결정을 가르는 확률의 곱이다. 두 단계가 독립이므로 둘째 인수가 $\sqrt{m_k}$ 에 비례하면 곱이 $k$ 에 상관없어진다.

# 활용

- 의회와 이사회의 의석 배분. 대표 의석을 인구에 비례해 주면 큰 나라 유권자의 결정 확률이 더 커진다는 것이 Penrose 제곱근 법칙에서 나오고, 유럽연합 각료이사회의 표 배분을 두고 제곱근 가중을 쓰자는 제안이 나왔다.
- 주주 의결권. 지분이 큰 주주가 있는 회사에서 작은 주주들의 실제 영향력을 결정표의 수로 잰다.
- 지수 계산. $\eta_i$ 는 의석 합이 $q-w_i$ 이상 $q-1$ 이하인 $N\setminus\lbrace i\rbrace$ 의 부분집합의 수이고, 의석이 정수이면 부분집합 합의 개수를 세는 동적 계획법으로 의석 총합에 대한 다항시간에 구한다.

```javascript
// 의석 w, 정족수 q 의 가중 투표 게임에서 각자의 결정표 수 eta 를 구한다.
function banzhafSwings(w, q) {
  const n = w.length;
  const eta = new Array(n).fill(0);
  for (let i = 0; i < n; i++) {
    // cnt[s] = i 를 뺀 의원들로 의석 합이 s 인 연합의 수
    const cnt = new Array(q).fill(0);
    cnt[0] = 1;
    for (let j = 0; j < n; j++) {
      if (j === i) continue;
      for (let s = q - 1; s >= w[j]; s--) cnt[s] += cnt[s - w[j]];
    }
    for (let s = Math.max(0, q - w[i]); s < q; s++) eta[i] += cnt[s];
  }
  return eta;
}
```

[^1]: P. Dubey, L. S. Shapley, "Mathematical properties of the Banzhaf power index", Mathematics of Operations Research 4 (1979), 99–131, https://doi.org/10.1287/moor.4.2.99
[^2]: J. F. Banzhaf III, "Weighted voting doesn't work: a mathematical analysis", Rutgers Law Review 19 (1965), 317–343
[^3]: L. S. Penrose, "The elementary statistics of majority voting", Journal of the Royal Statistical Society 109 (1946), 53–57, https://doi.org/10.2307/2981392

# 연관 문서

## 선수지식

- [Shapley 값](shapley-value.md)

## 더 알아보기

아직 연결한 문서가 없다.

#optimization #combinatorics #probability
