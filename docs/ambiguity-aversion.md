# 모호성 회피

# 개요

**모호성 회피(ambiguity aversion)** 는 확률을 아는 위험보다 확률조차 모르는 불확실성을 더 싫어하는 태도다. 빨간 공이 절반인 항아리와 빨간 공의 비율을 모르는 항아리가 있으면, 많은 사람이 빨간 공에 거는 내기도 검은 공에 거는 내기도 비율을 아는 항아리에서 하려 한다. 이 선택은 어떤 확률 하나를 믿는 [기대효용](expected-utility.md)으로도 설명되지 않고, 모호성 회피는 확률분포의 집합을 두고 가장 나쁜 분포로 평가하는 방법으로 이 선택을 적는다.

# 직관

항아리에 공이 $90$ 개 있다. $30$ 개는 빨강이고, 나머지 $60$ 개는 검정과 노랑인데 그 비율은 모른다. 공 하나를 꺼내 맞히면 $100$ 을 받는 내기 넷을 비교한다.

| 내기 | 이기는 색 |
| ---- | --------- |
| f₁   | 빨강      |
| f₂   | 검정      |
| f₃   | 빨강 또는 노랑 |
| f₄   | 검정 또는 노랑 |

많은 사람이 f₁ 을 f₂ 보다, f₄ 를 f₃ 보다 좋아한다. 빨강, 검정, 노랑의 확률을 $1/3$, $b$, $y$ 로 믿는다면 f₁ 을 고르는 것은 $1/3\gt b$, f₄ 를 고르는 것은 $b+y\gt 1/3+y$, 곧 $b\gt 1/3$ 이다. 두 부등식은 함께 성립하지 않는다.

검정의 확률을 하나로 정하지 않고 $0$ 부터 $2/3$ 까지 가능하다고 두고, 내기마다 가장 나쁜 경우로 평가한다. f₁ 은 $1/3$, f₂ 는 $b=0$ 일 때 $0$ 이다. f₃ 은 $b=2/3$ 일 때 $1/3$, f₄ 는 $b$ 와 관계없이 $2/3$ 이다. 그러면 f₁ 이 f₂ 보다, f₄ 가 f₃ 보다 좋다.

# 정의

## 행위와 확실성 원리

상태의 유한집합 $\Omega$ 와 결과의 집합 $X$ 가 있다. 상태마다 결과를 주는 함수 $f:\Omega\to X$ 를 **행위(act)** 라 한다. Savage 는 행위들 위의 선호가 공리 몇 개를 만족하면 주관적 확률 $q$ 와 효용 $u$ 로 $E_q\lbrack u(f)\rbrack$ 를 비교하는 것과 같음을 보였다[^1]. 이 표현이 [주관적 기대효용](subjective-expected-utility.md)이다. 그 공리 가운데 **확실성 원리(sure-thing principle)** 는 두 행위가 같은 결과를 주는 상태에서 그 공통 결과를 다른 것으로 바꾸어도 두 행위의 순서가 바뀌지 않는다는 것이다.

직관 절의 f₁ 과 f₂ 는 노랑에서 둘 다 $0$ 을, f₃ 과 f₄ 는 노랑에서 둘 다 $100$ 을 준다. 나머지 상태에서는 f₁ 과 f₃, f₂ 와 f₄ 가 같다. 그래서 f₁ 을 f₂ 보다, f₄ 를 f₃ 보다 좋아하는 선택은 확실성 원리를 어긴다. 이것을 **Ellsberg 역설(Ellsberg paradox)** 이라 한다[^2].

## 최소 기대효용

$\Omega$ 위의 확률분포들의 닫힌 볼록집합 $C$ 와 효용 $u$ 에 대해 행위의 값을 다음과 같이 정하는 선호를 **최소 기대효용(maxmin expected utility)** 이라 한다.

$$
V(f)=\min_{q\in C}E_q\lbrack u(f)\rbrack
$$

직관 절에서 $C$ 는 빨강, 검정, 노랑의 확률이 $(1/3,b,2/3-b)$, $0\le b\le 2/3$ 인 분포들이고, $u(100)=1$, $u(0)=0$ 이다.

## Choquet 기대효용

$\Omega$ 의 부분집합에 $\lbrack 0,1\rbrack$ 의 값을 주고, $\nu(\varnothing)=0$, $\nu(\Omega)=1$ 이며 포함관계에 대해 단조인 함수 $\nu$ 를 **용량(capacity)** 이라 한다. 더할 수 있다는 조건이 빠진 확률이다. 함수 $g\ge 0$ 의 **Choquet 적분(Choquet integral)** 은 다음이다.

$$
\int g\thinspace d\nu=\int_0^\infty\nu(\lbrace\omega : g(\omega)\gt t\rbrace)\thinspace dt
$$

행위의 값을 $\int u(f)\thinspace d\nu$ 로 정하는 선호를 **Choquet 기대효용(Choquet expected utility)** 이라 한다.

# 성질

## Gilboa–Schmeidler 정리

정리(Gilboa–Schmeidler)[^3]. 행위들 위의 선호가 다음을 만족하는 것과 최소 기대효용으로 표현되는 것은 동치이고, 이때 $C$ 는 하나로 정해진다.

- 약순서, 연속성, 단조성, 비자명성.
- 확실성 독립성(certainty independence). 행위 $f,g$ 와 상수 행위 $h$, $\alpha\in(0,1\rbrack$ 에 대해 $f\succeq g$ 와 $\alpha f+(1-\alpha)h\succeq\alpha g+(1-\alpha)h$ 가 동치다.
- 불확실성 회피(uncertainty aversion). $f\sim g$ 이면 $\tfrac12 f+\tfrac12 g\succeq f$ 다.

기대효용의 독립성을 상수 행위와 섞는 경우로 약하게 하고, 섞어서 위험을 나누는 것을 좋아하는 조건을 더한 것이다. 직관 절에서 f₂ 와 f₃ 을 반씩 섞은 행위는 어느 색이 나와도 확률 $1/2$ 로 $100$ 을 주므로 값이 $1/2$ 이고, f₂ 의 $0$ 과 f₃ 의 $1/3$ 보다 크다.

## 볼록 용량과 핵

정리(Schmeidler)[^4]. 용량 $\nu$ 가 모든 $A,B$ 에 대해 $\nu(A\cup B)+\nu(A\cap B)\ge\nu(A)+\nu(B)$ 를 만족하면, 모든 $A$ 에 대해 $q(A)\ge\nu(A)$ 인 확률분포 $q$ 들의 집합 $C$, 곧 $\nu$ 의 핵은 비어 있지 않고, 모든 $g$ 에 대해 다음이 성립한다.

$$
\int g\thinspace d\nu=\min_{q\in C}E_q\lbrack g\rbrack
$$

그래서 볼록 용량의 Choquet 기대효용은 최소 기대효용이다. 용량을 협력 게임의 가치함수로 보면 이 조건은 볼록 게임의 조건이고, 핵은 [Shapley 값](shapley-value.md) 문서의 핵과 같다.

직관 절의 $C$ 는 $\nu(\lbrace R\rbrace)=1/3$, $\nu(\lbrace B\rbrace)=\nu(\lbrace Y\rbrace)=0$, $\nu(\lbrace B,Y\rbrace)=2/3$, $\nu(\lbrace R,B\rbrace)=\nu(\lbrace R,Y\rbrace)=1/3$ 인 볼록 용량의 핵이다.

# 활용

- 위험 측도. [정합 위험 측도](coherent-risk-measures.md)의 표현 정리는 손실을 확률분포 집합 위의 최대 기대손실로 쓰고, 이것은 최소 기대효용과 같은 꼴이다.
- 강건 제어와 강건 최적화. 모형의 확률분포를 하나로 정하지 않고 집합 위의 가장 나쁜 경우를 최적화하는 방법이 최소 기대효용의 결정 규칙이다.
- 금융. 모호성 회피로 자국 주식에 치우친 투자, 위험 자산의 참여 거부 구간, 높은 주식 위험 프리미엄을 설명하는 모형이 있다.

[^1]: L. J. Savage, *The Foundations of Statistics*, Wiley (1954)
[^2]: D. Ellsberg, "Risk, ambiguity, and the Savage axioms", The Quarterly Journal of Economics 75 (1961), 643–669, https://doi.org/10.2307/1884324
[^3]: I. Gilboa, D. Schmeidler, "Maxmin expected utility with non-unique prior", Journal of Mathematical Economics 18 (1989), 141–153, https://doi.org/10.1016/0304-4068(89)90018-9
[^4]: D. Schmeidler, "Subjective probability and expected utility without additivity", Econometrica 57 (1989), 571–587, https://doi.org/10.2307/1911053

# 연관 문서

## 선수지식

- [기대효용](expected-utility.md)

## 더 알아보기

아직 연결한 문서가 없다.

#optimization #probability
