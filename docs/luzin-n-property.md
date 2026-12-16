# Luzin N 성질

# 개요

**Luzin N 성질(Luzin N property)** 은 함수가 길이 $0$ 인 집합을 다시 길이 $0$ 인 집합으로 보내는 성질이다. [Cantor 집합](cantor-set.md)은 길이가 $0$ 인데, Cantor 함수는 이 집합을 $\lbrack 0,1\rbrack$ 전체로 늘린다. 그래서 Cantor 함수는 연속이고 증가하는데도 도함수를 적분해 원래 함수를 되찾을 수 없다.

Luzin N 성질은 이런 늘림을 막는 조건이고, 연속인 유계변동 함수가 적분으로 복원되는지를 이 성질 하나로 판정한다.

# 직관

Cantor 함수 $F$ 는 Cantor 집합 $C$ 밖의 열린 구간마다 상수다. 그래서 $C$ 밖에서 $F^\prime=0$ 이고, $C$ 의 길이가 $0$ 이므로 거의 모든 점에서 $F^\prime=0$ 이다. $F^\prime$ 을 $0$ 부터 $1$ 까지 적분하면 $0$ 인데 $F(1)-F(0)=1$ 이다.

$F$ 가 $0$ 에서 $1$ 까지 오르는 일은 전부 $C$ 위에서 일어난다. $C$ 밖의 구간들은 $F$ 로 보내면 점 하나씩이 되어 상의 길이에 보태는 것이 없고, $\lbrack 0,1\rbrack$ 을 덮는 상은 $F(C)$ 에서 나온다. 길이 $0$ 인 $C$ 가 길이 $1$ 인 $F(C)=\lbrack 0,1\rbrack$ 로 늘어난 것이 적분과 증가량이 어긋난 원인이다.

길이 $0$ 인 집합의 상이 늘 길이 $0$ 이라고 요구하면 이런 함수가 빠진다. 이 요구가 Luzin N 성질이다.

# 정의

$F:\lbrack a,b\rbrack\to\mathbb R$ 가 $\lbrack a,b\rbrack$ 의 모든 부분집합 $E$ 에 대해 다음 함의를 만족하면 $F$ 가 **Luzin N 성질** 을 갖는다고 한다[^1].

$$
\vert E\vert=0\Longrightarrow\vert F(E)\vert=0
$$

$\vert\cdot\vert$ 는 Lebesgue 외측도다. 집합 $A\subset\lbrack a,b\rbrack$ 위에서만 이 조건을 요구하면 $F$ 가 $A$ 위에서 N 성질을 갖는다고 한다.

예. Lipschitz 함수는 길이의 합이 $\varepsilon$ 인 구간들로 덮인 집합을 길이의 합이 $L\varepsilon$ 인 구간들로 덮인 집합으로 보내므로 N 성질을 갖는다. Cantor 함수는 $\vert C\vert=0$ 이고 $\vert F(C)\vert=1$ 이므로 N 성질을 갖지 않는다.

# 성질

## Banach–Zarecki 정리

$F$ 가 $\lbrack a,b\rbrack$ 에서 연속인 [유계변동 함수](bounded-variation.md)일 때, $F$ 가 절대연속인 것은 $F$ 가 Luzin N 성질을 갖는 것과 동치다[^1]. 이것이 Banach–Zarecki 정리(Banach–Zarecki theorem)다.

증명은 절대연속인 쪽에서 시작한다. 길이 $0$ 인 집합을 길이의 합이 작은 구간들로 덮으면, 그 구간들 위에서 $F$ 의 진동의 합이 작으므로 상도 길이가 작은 구간들로 덮을 수 있다. 거꾸로 N 성질이 있으면 유계변동 함수의 미분 가능성과 함께 $\vert F(E)\vert\le\int_E\vert F^\prime\vert$ 가 모든 가측집합 $E$ 에서 성립하고, 여기서 절대연속의 정의가 나온다.

직관 절의 Cantor 함수는 연속이고 증가하므로 유계변동이지만 N 성질이 없어 절대연속이 아니다.

## 미분 가능한 점의 집합

$F$ 가 가측집합 $E$ 의 모든 점에서 유한한 도함수를 가지면 다음 부등식이 성립한다[^1].

$$
\vert F(E)\vert\le\int_E\vert F^\prime\vert
$$

따라서 $F$ 는 $E$ 위에서 N 성질을 갖는다. 모든 점에서 미분 가능한 함수는 N 성질을 갖는다. Cantor 함수에서는 유한한 도함수를 갖는 $C$ 의 점들의 상이 길이 $0$ 이고, $\lbrack 0,1\rbrack$ 은 유한한 도함수가 없는 $C$ 의 점들의 상으로 채워진다.

## 가측집합의 상

$F$ 가 연속이고 N 성질을 가지면 $F$ 는 가측집합을 가측집합으로 보낸다[^1]. 가측집합은 닫힌집합을 셀 수 있는 개수만큼 모은 합집합과 길이 $0$ 인 집합의 합집합이다. 닫힌 유계 집합의 연속 상은 닫힌집합이고, 길이 $0$ 인 집합의 상은 N 성질로 길이 $0$ 이다.

# 활용

- 변수 바꾸기. [면적공식](area-formula.md)으로 적분의 변수를 바꿀 때 사상이 N 성질을 가져야, 길이 $0$ 인 예외 집합의 상이 적분값을 바꾸지 않는다. [Sobolev 공간](sobolev-spaces.md) $W^{1,p}$ 에서 $p$ 가 차원보다 크면 연속인 대표가 N 성질을 갖는다[^2].
- 적분의 원시함수. [Denjoy 적분](denjoy-integral.md)의 원시함수인 ACG∗(generalized absolutely continuous in the restricted sense) 함수는 N 성질을 갖는다. 이 성질로 원시함수의 도함수가 $0$ 인 집합 위에서 원시함수가 늘어나지 않음을 보인다[^3].

[^1]: S. Saks, *Theory of the Integral*, 2nd ed., Monografie Matematyczne 7, Warszawa–Lwów, 1937.
[^2]: M. Marcus, V. J. Mizel, "Transformations by functions in Sobolev spaces and lower semicontinuity for parametric variational problems", Bulletin of the American Mathematical Society 79 (1973), 790–795.
[^3]: R. A. Gordon, *The Integrals of Lebesgue, Denjoy, Perron, and Henstock*, Graduate Studies in Mathematics 4, American Mathematical Society, 1994.

# 연관 문서

## 선수지식

- [유계변동 함수](bounded-variation.md)

## 더 알아보기

아직 연결한 문서가 없다.

#measure_theory #analysis
