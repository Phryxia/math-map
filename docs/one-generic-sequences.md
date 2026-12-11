# 1-일반 수열

# 개요

**1-일반 수열(1-generic sequence)** 은 프로그램이 나열할 수 있는 문자열 목록마다, 그 목록의 문자열로 시작하거나 그 목록의 어떤 문자열로도 이어질 수 없게 된 무한 이진 수열이다. 무한 수열을 한 자리씩 정해 나갈 때 "다음에 $00$ 이 오게 할 수 있으면 그렇게 한다" 같은 요구를 셀 수 있는 개 모두 들어주면, 어느 요구도 영원히 미뤄지지 않는 수열이 나온다. 이 수열은 [Baire 범주 정리](baire-category.md)의 구간 축소를 계산 가능한 요구들에 맞춰 돌린 결과이고, 무작위 수열과 대비되는 "범주로 전형적인" 수열로 쓰인다.

# 직관

무한 이진 수열을 유한 문자열의 연장으로 만든다. 처음에 빈 문자열 $\sigma_0$ 에서 시작하고, $e$ 번째 단계에서 $e$ 번째 요구를 본다. 요구 하나는 계산 가능하게 나열되는 유한 문자열의 목록 $W_e$ 다.

지금까지 정한 $\sigma_e$ 를 늘려 $W_e$ 의 어느 문자열로 시작하게 만들 수 있으면 그렇게 늘린 것을 $\sigma_{e+1}$ 로 둔다. 그럴 수 없으면 $\sigma_{e+1}=\sigma_e$ 로 두는데, 이때는 $\sigma_e$ 로 시작하는 어떤 수열도 $W_e$ 의 문자열로 시작하지 않는다. 어느 쪽이든 요구 $e$ 는 그 뒤에 무엇을 덧붙여도 결론이 바뀌지 않는다.

$W_e$ 가 길이 $2$ 이상이고 $00$ 으로 끝나는 문자열 전체라면, 어떤 $\sigma_e$ 든 $00$ 을 덧붙이면 되므로 첫째 경우다. 그래서 1-일반 수열은 $00$ 을 무한히 자주 담는다. 같은 이유로 $0$ 이 $n$ 개 이어진 구간과 $1$ 이 $n$ 개 이어진 구간을 모든 $n$ 에서 담고, 앞부분의 1 의 비율이 $1/2$ 로 수렴하지 않는다.

# 정의

$W\subseteq 2^{\lt\mathbb N}$ 을 유한 이진 문자열의 집합이라 하자. 수열 $G\in 2^{\mathbb N}$ 가 다음 둘 가운데 하나를 만족하면 $G$ 가 $W$ 를 **결정한다(decide)** 고 한다.

- $G$ 의 어느 접두사가 $W$ 에 속한다.
- $G$ 의 어느 접두사 $\sigma$ 가 있어, $\sigma$ 를 늘린 문자열 가운데 $W$ 에 속하는 것이 없다.

계산 가능하게 열거되는 모든 $W$ 를 결정하는 $G$ 를 **1-일반(1-generic)** 이라 한다.[^1]

직관 절의 $W_e$ 는 $00$ 으로 끝나는 문자열 전체이고 어떤 문자열도 $W_e$ 의 원소로 늘어나므로, 1-일반 수열은 첫째 경우로만 이 $W_e$ 를 결정한다. 계산 가능한 수열 $y$ 는 1-일반이 아니다. $y$ 의 접두사가 아닌 문자열 전체를 $W$ 로 두면 $W$ 는 계산 가능하다. $y$ 의 접두사는 $W$ 에 들지 않고, 어느 접두사든 늘리면 $W$ 에 드는 문자열이 있으므로 $y$ 는 $W$ 를 결정하지 않는다.

# 성질

## 존재와 계산 복잡도

1-일반 수열은 존재하고, [정지 문제](halting-problem.md) $\emptyset^\prime$ 을 신탁으로 계산할 수 있다. 직관 절의 구성에서 첫째 경우인지를 가르려면 $\sigma_e$ 를 늘린 문자열 가운데 $W_e$ 에 속하는 것이 있는지 물어야 하고, 이 물음은 정지 문제 하나로 답해진다.

1-일반 수열 $G$ 의 도약은 $G^\prime\equiv_T G\oplus\emptyset^\prime$ 을 만족한다.[^2] 그래서 $G$ 는 $\emptyset^\prime$ 을 계산하지 못한다. $G$ 가 $\emptyset^\prime$ 을 계산하면 $G\oplus\emptyset^\prime\equiv_T G$ 이므로 $G^\prime\equiv_T G$ 가 되어, 도약이 원래 차수보다 엄격히 크다는 것과 모순이다.

## 범주로 큰 집합

1-일반 수열 전체는 Cantor 공간 $2^{\mathbb N}$ 에서 여집합이 제1범주다. $W$ 를 결정하는 수열의 집합은 조밀한 열린집합이고, 계산 가능하게 열거되는 $W$ 는 셀 수 있는 개이므로 그 교집합의 여집합이 제1범주다.

## 무작위성과의 관계

1-일반 수열은 [Kurtz 무작위](kurtz-randomness.md)다. 측도 $0$ 인 [Π⁰₁ 부류](pi01-classes.md) $P$ 는 내부가 비어 있으므로, $P$ 와 만나지 않는 원기둥 $\lbrack\tau\rbrack$ 의 $\tau$ 전체를 $W$ 로 두면 모든 문자열이 $W$ 의 원소로 늘어난다. 1-일반 수열은 $W$ 의 문자열로 시작하므로 $P$ 밖에 있다.

1-일반 수열은 [Martin-Löf 무작위](martin-lof-randomness.md)가 아니다. 직관 절대로 1 의 비율이 $1/2$ 로 수렴하지 않으므로 [큰 수의 법칙](law-of-large-numbers.md)을 어기고, 그런 수열은 Martin-Löf 무작위일 수 없다.

# 활용

- [Turing 차수](turing-degrees.md)의 구조. 1-일반 수열 $G$ 를 짝수 자리와 홀수 자리로 나눈 $G_0$ 과 $G_1$ 은 서로를 계산하지 못한다. $\emptyset^\prime$ 으로 계산되는 $G$ 를 고르면 $\emptyset^\prime$ 아래에 서로 비교되지 않는 차수의 쌍이 나온다.
- [강제법](forcing.md)과의 관계. 유한 이진 문자열을 늘리는 순서로 놓으면 Cohen 순서(Cohen forcing)의 조건이 되고, 1-일반 수열은 계산 가능하게 열거되는 조밀 집합만 만나는 일반 필터에 해당한다.
- 측도와 범주의 비교. 무작위 수열은 측도로 전형적인 수열이고, 1-일반 수열은 범주로 전형적인 수열이다. [측도-범주 분해](measure-category-decomposition.md)처럼 두 기준은 어긋나며, Martin-Löf 무작위 수열 전체는 제1범주이고 1-일반 수열 전체는 측도 $0$ 이다.

[^1]: Stuart A. Kurtz, *Randomness and Genericity in the Degrees of Unsolvability*, PhD thesis, University of Illinois at Urbana-Champaign, 1981.
[^2]: Carl G. Jockusch Jr., "Degrees of generic sets", in *Recursion Theory: its Generalisations and Applications*, London Mathematical Society Lecture Note Series 45, Cambridge University Press, 1980, 110–139.

# 연관 문서

## 선수지식

- [Turing 차수](turing-degrees.md)
- [Baire 범주 정리](baire-category.md)

## 더 알아보기

아직 연결한 문서가 없다.

#computation #logic #topology
