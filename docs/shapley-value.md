# Shapley 값

# 개요

**Shapley 값(Shapley value)** 은 여럿이 함께 얻은 몫을 각자가 보탠 만큼 나누는 규칙이다. 왼쪽 장갑 하나를 가진 사람과 오른쪽 장갑 하나씩을 가진 두 사람이 있고, 한 켤레를 맞추면 $1$ 을 받는다. 셋이 모여 $1$ 을 받았을 때 똑같이 $1/3$ 씩 나누면 왼쪽 장갑 주인이 없으면 아무것도 못 받는다는 사정이 빠진다.

Shapley 값은 사람들이 한 명씩 도착하는 모든 순서를 놓고, 도착할 때 늘린 몫을 각자의 기여로 세어 순서들에 걸쳐 평균한다.

# 직관

세 사람을 $1,2,3$ 이라 하고 $1$ 이 왼쪽 장갑, $2$ 와 $3$ 이 오른쪽 장갑을 가진다. 어떤 무리가 받는 돈은 그 무리 안에서 켤레를 맞출 수 있으면 $1$, 없으면 $0$ 이다. 그래서 $1$ 과 다른 한 사람이 함께 있는 무리만 $1$ 을 받는다.

세 사람이 $2,1,3$ 순서로 도착하면 $2$ 가 혼자일 때 $0$, $1$ 이 오면 켤레가 맞아 $1$, $3$ 이 와도 그대로 $1$ 이다. 이 순서에서 늘린 몫은 $2$ 가 $0$, $1$ 이 $1$, $3$ 이 $0$ 이다. 같은 계산을 순서 여섯 개에 모두 한다.

| 도착 순서 | 1 이 늘린 몫 | 2 가 늘린 몫 | 3 이 늘린 몫 |
| --------- | ------------ | ------------ | ------------ |
| 1, 2, 3   | 0            | 1            | 0            |
| 1, 3, 2   | 0            | 0            | 1            |
| 2, 1, 3   | 1            | 0            | 0            |
| 2, 3, 1   | 1            | 0            | 0            |
| 3, 1, 2   | 1            | 0            | 0            |
| 3, 2, 1   | 1            | 0            | 0            |

열마다 평균하면 $1$ 이 $4/6=2/3$, $2$ 와 $3$ 이 각각 $1/6$ 을 받는다. 세 몫을 더하면 셋이 받은 $1$ 이다. $1$ 은 맨 먼저 오지 않는 한 늘 켤레를 완성하므로 큰 몫을 받고, $2$ 와 $3$ 은 서로 바꿔도 사정이 같으므로 같은 몫을 받는다.

# 정의

## 협력 게임

**협력 게임(cooperative game, 양도 가능 효용 게임)** 은 참가자의 유한 집합 $N=\lbrace 1,\dots,n\rbrace$ 과 함수 $v\colon 2^N\to\mathbb R$ 의 쌍 $(N,v)$ 이고, $v(\varnothing)=0$ 을 만족한다. 부분집합 $S\subseteq N$ 을 연합(coalition)이라 하고 $v(S)$ 를 $S$ 의 가치라 한다. 직관 절의 장갑 게임은 $1\in S$ 이고 $S$ 가 $2$ 나 $3$ 을 포함하면 $v(S)=1$, 아니면 $v(S)=0$ 인 게임이다.

## Shapley 값

참가자 $i$ 의 Shapley 값은 다음과 같다.

$$
\varphi_i(v)=\sum_{S\subseteq N\setminus\lbrace i\rbrace}\frac{\lvert S\rvert!\thinspace(n-\lvert S\rvert-1)!}{n!}\bigl(v(S\cup\lbrace i\rbrace)-v(S)\bigr)
$$

$v(S\cup\lbrace i\rbrace)-v(S)$ 는 $i$ 가 연합 $S$ 에 들어갈 때 늘린 가치다. 가중치 $\lvert S\rvert!\thinspace(n-\lvert S\rvert-1)!/n!$ 은 $N$ 의 순서 $n!$ 개 가운데 $i$ 앞에 정확히 $S$ 의 원소들이 오는 순서의 비율이다. 그래서 $\varphi_i(v)$ 는 모든 순서에 걸친 $i$ 의 늘린 가치의 평균이고, 직관 절의 표가 장갑 게임에서 이 합을 계산한 것이다.

## 핵

배분 $x\in\mathbb R^n$ 이 다음 두 조건을 만족하면 $x$ 가 게임의 **핵(core)** 에 속한다고 한다. 첫 조건은 전체의 몫을 남김없이 나눈다는 것이다.

$$
\sum_{i\in N}x_i=v(N)
$$

둘째 조건은 모든 $S\subseteq N$ 에 대한 것이다.

$$
\sum_{i\in S}x_i\ge v(S)
$$

둘째 조건은 어느 연합도 따로 나가서 더 많이 받을 수 없다는 뜻이다. 장갑 게임에서 $x_1+x_2\ge 1$ 과 $x_1+x_2+x_3=1$ 에서 $x_3\le 0$ 이 나오고, $x_3\ge v(\lbrace 3\rbrace)=0$ 이므로 $x_3=0$ 이다. 같은 논증으로 $x_2=0$ 이어서 핵은 한 점 $(1,0,0)$ 뿐이다. Shapley 값 $(2/3,1/6,1/6)$ 은 $x_1+x_2=5/6\lt 1$ 이어서 핵에 속하지 않는다.

# 성질

## 공리에 의한 특징

배분 규칙 $\varphi$ 가 다음 네 조건을 만족한다고 하자.

- 효율성(efficiency). $\sum_i\varphi_i(v)=v(N)$.
- 대칭성(symmetry). 모든 $S\not\ni i,j$ 에서 $v(S\cup\lbrace i\rbrace)=v(S\cup\lbrace j\rbrace)$ 이면 $\varphi_i(v)=\varphi_j(v)$.
- 무임 참가자(null player). 모든 $S$ 에서 $v(S\cup\lbrace i\rbrace)=v(S)$ 이면 $\varphi_i(v)=0$.
- 가법성(additivity). $\varphi(v+w)=\varphi(v)+\varphi(w)$.

정리(Shapley)[^1]. 네 조건을 만족하는 규칙은 Shapley 값 하나뿐이다.

Shapley 값이 네 조건을 만족하는 것은 순서 평균의 꼴에서 바로 나온다. 순서 하나에서 늘린 가치를 모두 더하면 $v(N)$ 이므로 효율성이 성립하고, 평균이 $v$ 에 대해 선형이므로 가법성이 성립한다.

유일성은 만장일치 게임(unanimity game)으로 보인다. 공집합이 아닌 $T\subseteq N$ 마다 $u_T(S)$ 를 $T\subseteq S$ 이면 $1$, 아니면 $0$ 으로 둔다. 게임 $c\thinspace u_T$ 에서 $T$ 밖의 참가자는 무임 참가자이고 $T$ 안의 참가자끼리는 대칭이므로, 효율성과 함께 $T$ 의 원소는 각각 $c/\lvert T\rvert$, 나머지는 $0$ 을 받아야 한다.

게임 $2^n-1$ 개 $u_T$ 는 게임 전체가 이루는 벡터 공간의 기저이므로, 가법성으로 모든 게임의 값이 정해진다. 계수가 음수인 항은 $\varphi(c\thinspace u_T)+\varphi(-c\thinspace u_T)=\varphi(0)=0$ 으로 처리한다.

## Harsanyi 배당

게임 $v$ 를 만장일치 게임으로 전개한 계수 $d_T$ 를 Harsanyi 배당(Harsanyi dividend)이라 한다.

$$
v=\sum_{T\neq\varnothing}d_T\thinspace u_T
$$

계수는 다음과 같이 구한다.

$$
d_T=\sum_{S\subseteq T}(-1)^{\lvert T\rvert-\lvert S\rvert}v(S)
$$

$d_T$ 의 식은 부분집합 순서에서의 [Möbius 반전 공식](mobius-inversion.md)이다. 유일성 증명의 계산을 항마다 적용하면 다음이 나온다.

$$
\varphi_i(v)=\sum_{T\ni i}\frac{d_T}{\lvert T\rvert}
$$

장갑 게임은 $v=u_{\lbrace 1,2\rbrace}+u_{\lbrace 1,3\rbrace}-u_{\lbrace 1,2,3\rbrace}$ 이다. 그래서 $\varphi_1=1/2+1/2-1/3=2/3$ 이고 $\varphi_2=\varphi_3=1/2-1/3=1/6$ 이다. 각 연합이 새로 만든 가치 $d_T$ 를 그 연합의 원소들이 똑같이 나눈 것이 Shapley 값이다.

## 핵이 비지 않을 조건

연합들의 모임 $\mathcal B$ 와 양수 $\lambda_S$ 가 모든 참가자 $i$ 에서 다음을 만족하면 균형 모임(balanced collection)이라 한다.

$$
\sum_{S\in\mathcal B,\thinspace S\ni i}\lambda_S=1
$$

각 참가자가 시간을 나누어 여러 연합에 들어가되 쓴 시간의 합이 $1$ 인 상황이다.

정리(Bondareva–Shapley)[^2]. 게임의 핵이 비지 않는 것은 모든 균형 모임에서 $\sum_S\lambda_Sv(S)\le v(N)$ 인 것과 동치다.

핵은 [선형계획법](linear-programming.md)의 허용 영역이다. $\sum_{i\in S}x_i\ge v(S)$ 를 제약으로 $\sum_ix_i$ 를 최소화하는 문제의 최솟값이 $v(N)$ 이하인 것이 핵이 비지 않는 것과 같다. 이 문제의 쌍대 문제가 균형 모임의 가중치 $\lambda_S$ 에 대해 $\sum_S\lambda_Sv(S)$ 를 최대화하는 문제이고, 강쌍대성으로 두 조건이 같아진다.

과반 게임은 두 사람 이상이 모이면 $1$ 을 받는 세 사람 게임이다. 두 사람 연합 셋에 $\lambda=1/2$ 씩 주면 균형 모임이고 $\sum_S\lambda_Sv(S)=3/2\gt 1$ 이므로 핵이 비어 있다. 어떤 배분이든 몫이 가장 적은 두 사람의 합이 $2/3$ 이하여서 그 둘이 나가 $1$ 을 받는 편이 낫다.

## 볼록 게임

$v$ 가 [부분모듈 함수](submodular-functions.md)의 부등호를 뒤집은 초모듈 함수이면 볼록 게임(convex game)이라 한다. 곧 모든 $S,T$ 에서 다음이 성립하는 게임이다.

$$
v(S)+v(T)\le v(S\cup T)+v(S\cap T)
$$

연합이 클수록 한 사람이 들어와 늘리는 가치가 크거나 같은 게임이다.

정리(Shapley)[^3]. 볼록 게임의 핵은 비지 않는다. 순서 $\pi$ 마다 각 참가자에게 $\pi$ 에서 늘린 가치를 주는 배분이 핵의 꼭짓점이고, 핵의 꼭짓점은 모두 이 꼴이다. 따라서 그 평균인 Shapley 값은 핵에 속한다.

순서 $\pi$ 의 배분이 핵에 속하는 것은 초모듈성에서 나온다. 연합 $S$ 의 원소를 $\pi$ 순서대로 하나씩 더할 때, $S$ 안에서 늘린 가치는 $\pi$ 에서 그 원소 앞에 온 더 큰 집합에서 늘린 가치 이하다. $S$ 안에서 늘린 가치들을 더하면 $v(S)$ 이므로 $\sum_{i\in S}x_i\ge v(S)$ 다.

장갑 게임은 다음 부등식 때문에 볼록이 아니고, Shapley 값이 핵 밖에 있었다.

$$
v(\lbrace 1,2\rbrace)+v(\lbrace 1,3\rbrace)=2\gt 1=v(N)+v(\lbrace 1\rbrace)
$$

# 활용

## 투표 권력 지수

가치가 $0$ 이나 $1$ 인 게임에서 Shapley 값을 Shapley–Shubik 권력 지수(Shapley–Shubik power index)라 한다[^4]. 순서마다 연합을 처음으로 이기게 만드는 사람에게 $1$ 을 주므로, $\varphi_i$ 는 $i$ 가 결정표를 던지는 순서의 비율이다. 의석이 $50$, $49$, $1$ 인 세 정당이 $51$ 석으로 안건을 통과시키면, $50$ 석 정당과 다른 한 정당이 모여야 이기므로 장갑 게임과 같다. 권력 지수는 $(2/3,1/6,1/6)$ 이고 $49$ 석 정당과 $1$ 석 정당의 권력이 같다.

## 예측 모형의 설명

기계학습에서 SHAP(Shapley additive explanations)은 특징(feature)을 참가자로 두고, 연합 $S$ 의 가치를 $S$ 의 특징값만 알 때 모형 출력의 기댓값으로 둔다[^5]. 한 입력에 대한 예측값과 평균 예측값의 차이가 효율성에 따라 특징들의 Shapley 값의 합으로 나뉜다.

## 계산

정의의 합은 $2^{n-1}$ 개 항을 가지므로 참가자가 많으면 직접 계산할 수 없다. 의석 수로 정해지는 투표 게임에서도 Shapley 값을 구하는 문제는 [셈 복잡도](counting-complexity.md)의 #P-완전 문제다[^6]. 그래서 순서를 무작위로 뽑아 늘린 가치를 평균하는 표본 추정을 쓴다. 순서 하나가 각 참가자의 값을 한 번씩 주고, 값의 범위가 유계이면 표본 수의 제곱근에 반비례하는 오차로 수렴한다.

```javascript
// 무작위 순서 m 개로 Shapley 값을 추정한다. v 는 참가자 집합(Set)을 받는 함수다.
function shapleySample(n, v, m) {
  const phi = new Array(n).fill(0);
  for (let t = 0; t < m; t++) {
    const order = randomPermutation(n);
    const S = new Set();
    let prev = v(S);
    for (const i of order) {
      S.add(i);
      const cur = v(S);
      phi[i] += cur - prev;
      prev = cur;
    }
  }
  return phi.map((x) => x / m);
}
```

## 비용 분담

공항 활주로처럼 가장 큰 사용자가 쓸 길이만큼 짓는 시설의 비용을 Shapley 값으로 나누면, 활주로를 짧은 구간부터 나누어 각 구간의 비용을 그 구간을 쓰는 사용자 수로 똑같이 나눈 것이 된다. 각 구간이 그 구간을 쓰는 사용자 연합의 만장일치 게임이므로 Harsanyi 배당의 식이 그대로 적용된다.

[^1]: L. S. Shapley, "A value for n-person games", Contributions to the Theory of Games II, Annals of Mathematics Studies 28 (1953), 307–317, https://doi.org/10.1515/9781400881970-018
[^2]: L. S. Shapley, "On balanced sets and cores", Naval Research Logistics Quarterly 14 (1967), 453–460, https://doi.org/10.1002/nav.3800140404
[^3]: L. S. Shapley, "Cores of convex games", International Journal of Game Theory 1 (1971), 11–26, https://doi.org/10.1007/BF01753431
[^4]: L. S. Shapley, M. Shubik, "A method for evaluating the distribution of power in a committee system", American Political Science Review 48 (1954), 787–792, https://doi.org/10.2307/1951053
[^5]: S. M. Lundberg, S.-I. Lee, "A unified approach to interpreting model predictions", Advances in Neural Information Processing Systems 30 (2017)
[^6]: X. Deng, C. H. Papadimitriou, "On the complexity of cooperative solution concepts", Mathematics of Operations Research 19 (1994), 257–266, https://doi.org/10.1287/moor.19.2.257

# 연관 문서

## 선수지식

- [선형계획법](linear-programming.md)
- [부분모듈 함수](submodular-functions.md)

## 더 알아보기

### 값의 변형

- [Banzhaf 지수](banzhaf-index.md)
- [Myerson 값](myerson-value.md)
- [Owen 값](owen-value.md)

### 핵과 해 집합

- [Nucleolus](nucleolus.md)
- [von Neumann–Morgenstern 안정 집합](von-neumann-morgenstern-stable-sets.md)
- [Debreu–Scarf 정리](debreu-scarf-theorem.md)
- [할당 게임](assignment-game.md)

#optimization #combinatorics #machine_learning
