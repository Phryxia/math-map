# Kurtz 무작위성

# 개요

**Kurtz 무작위성(Kurtz randomness)** 은 무한 이진 수열이, 프로그램으로 그 모양을 확정할 수 있는 크기 $0$ 의 집합에 하나도 들지 않을 때 무작위라고 하는 정의다. "짝수 번째 자리와 바로 다음 자리가 늘 같은 수열" 의 모임은 크기가 $0$ 이고, 접두사를 보면서 어긋나는 자리가 나오는 즉시 그 수열을 빼 나갈 수 있다. 이런 모임만 피하라고 요구하면 [Schnorr 무작위성](schnorr-randomness.md)보다 약한 무작위성이 나오고, 이 정의로 무작위성과 일반성이 갈라지는 경계를 잰다.

# 직관

Schnorr 무작위성 문서의 검정은 측도가 $2^{-n}$ 이하로 줄어드는 열린 집합의 열이다. 수열 $x$ 가 검정에 걸리는지는 무한히 많은 단계를 보아야 정해진다.

짝수 자리와 다음 홀수 자리가 늘 같은 수열의 모임 $P$ 를 본다. 길이 $2n$ 의 접두사 가운데 $P$ 에 남는 것은 $2^n$ 개이므로 $P$ 의 측도는 $2^{-n}$ 이하이고, 모든 $n$ 에서 성립하므로 $0$ 이다. $P$ 에서 빠지는 수열은 어긋나는 자리가 유한한 위치에서 드러나므로, $P$ 는 금지된 유한 문자열을 계산 가능하게 열거해서 정해지는 [Π⁰₁ 부류](pi01-classes.md)다.

1 의 비율이 $1/2$ 로 가지 않는 수열의 모임도 측도가 $0$ 이다. 그런데 비율이 지금 $1/2$ 에서 멀어도 뒤에서 돌아올 수 있으므로, 유한한 접두사만 보고 이 모임에서 수열을 빼낼 수 없다. 이 모임은 Π⁰₁ 부류가 아니다. Π⁰₁ 부류인 영집합만 피하라고 요구하면 [큰 수의 법칙](law-of-large-numbers.md)을 어기는 수열도 무작위로 남는다.

# 정의

수열 $x\in 2^{\mathbb N}$ 가 측도 $0$ 인 Π⁰₁ 부류에 하나도 속하지 않으면 **Kurtz 무작위(Kurtz random)** 라 한다. 약한 1 무작위(weakly 1-random)라고도 한다.[^1]

여집합을 취하면 같은 조건을 다음처럼 쓴다. 계산 가능하게 열거되는 열린 집합 가운데 측도가 $1$ 인 것에 $x$ 가 모두 속한다.

직관 절의 $P$ 는 측도 $0$ 인 Π⁰₁ 부류이므로, 짝수 자리와 다음 자리가 늘 같은 수열은 Kurtz 무작위가 아니다. 계산 가능한 수열 $y$ 에서는 $\lbrace y\rbrace$ 가 측도 $0$ 인 Π⁰₁ 부류이므로 $y$ 도 Kurtz 무작위가 아니다.

# 성질

## Schnorr 무작위와의 관계

Schnorr 무작위인 수열은 Kurtz 무작위다. 측도 $0$ 인 Π⁰₁ 부류 $P$ 에서 길이 $s$ 의 접두사로 아직 금지되지 않은 원기둥을 모은 집합을 $P_s$ 라 하자. $P_s$ 는 원기둥 유한 개의 합집합이라 측도가 계산되고, $s$ 가 커지면 $0$ 으로 줄어든다. $\mu(P_s)\le 2^{-n}$ 인 $s$ 를 찾아 $U_n=P_s$ 로 두면 $(U_n)$ 은 Schnorr 검정이고 $P\subseteq\bigcap_nU_n$ 이다.

역은 성립하지 않는다. [1-일반 수열](one-generic-sequences.md)은 Kurtz 무작위이지만 1 의 비율이 $1/2$ 로 수렴하지 않으므로 Schnorr 무작위가 아니다.[^1]

## martingale 으로 쓴 특징

$x$ 가 Kurtz 무작위인 것은 다음을 만족하는 계산 가능한 martingale $d$ 와 계산 가능하고 감소하지 않으며 유계가 아닌 함수 $h$ 가 없는 것과 동치다.[^2]

$$
d(x_1\dots x_n)\ge h(n)\qquad(\text{모든 }n)
$$

Schnorr 무작위성 문서의 계산가능 무작위성은 $d$ 가 $x$ 에서 끝없이 커지기만 해도 실패로 본다. Kurtz 무작위성은 돈이 정해진 속도 $h$ 이상으로 매번 불어날 때만 실패로 본다.

# 활용

- 측도와 범주의 경계. Kurtz 무작위가 아닌 수열 전체는 측도 $0$ 인 Π⁰₁ 부류 셀 수 있는 개의 합집합이다. 측도 $0$ 인 닫힌 집합은 내부가 비어 있으므로 이 합집합은 측도가 $0$ 이면서 제1범주다. [측도-범주 분해](measure-category-decomposition.md)는 측도로 크고 범주로 작은 집합이 있음을 보이는데, Kurtz 무작위인 수열 전체는 측도와 범주 양쪽으로 크다. [Martin-Löf 무작위](martin-lof-randomness.md)인 수열 전체는 측도가 $1$ 이지만 제1범주다.
- 무작위성 개념의 비교. Martin-Löf 무작위성, 계산가능 무작위성, Schnorr 무작위성, Kurtz 무작위성이 이 순서로 약해지는 사슬을 이루고, 각 개념이 어느 측도론 정리와 맞는지를 이 사슬 위에서 비교한다.

[^1]: Stuart A. Kurtz, *Randomness and Genericity in the Degrees of Unsolvability*, PhD thesis, University of Illinois at Urbana-Champaign, 1981.
[^2]: Rod G. Downey and Denis R. Hirschfeldt, *Algorithmic Randomness and Complexity*, Springer, 2010, 7.2절.

# 연관 문서

## 선수지식

- [Schnorr 무작위성](schnorr-randomness.md)

## 더 알아보기

아직 연결한 문서가 없다.

#computation #logic #measure_theory
