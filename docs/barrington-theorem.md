# Barrington 정리

# 개요

**Barrington 정리(Barrington's theorem)** 는 상태를 다섯 개만 기억하는 계산으로 얕은 논리회로가 하는 계산을 모두 할 수 있다는 정리다. 입력 비트를 차례로 읽으며 상태 다섯 개 가운데 하나에 머무는 기계는 지금까지 읽은 비트 수조차 기억하지 못하므로, 논리곱과 논리합을 여러 겹 중첩한 식을 계산할 수 있는지 알 수 없다. 이 정리는 다섯 상태를 섞는 치환들의 교환자로 논리곱을 계산해, 그런 기계가 [NC 계층](nc-hierarchy.md)의 $\mathrm{NC}^1$ 전체를 판정함을 보인다.

# 직관

입력 비트를 차례로 읽으며 상태 $5$ 개 가운데 하나에 머무는 기계를 생각한다. 각 단계는 입력 비트 하나 $x_i$ 를 보고, $x_i=0$ 이면 치환 $\alpha$ 를, $x_i=1$ 이면 치환 $\beta$ 를 상태에 적용한다. 단계를 모두 거친 뒤의 상태로 답을 정한다. 단계마다 적용한 치환을 모두 곱하면 처음 상태를 끝 상태로 보내는 치환 하나가 되므로, 끝 상태 대신 이 곱이 어떤 치환인지를 보면 된다.

$x_1$ 을 계산하는 것은 쉽다. $x_1=1$ 일 때 $5$ 순환 $\sigma=(1\thinspace 2\thinspace 3\thinspace 4\thinspace 5)$ 를, $x_1=0$ 일 때 항등 치환 $e$ 를 적용하면 결과가 $\sigma$ 인지 $e$ 인지로 $x_1$ 이 드러난다. 같은 방법으로 $x_2$ 에서 다른 $5$ 순환 $\tau$ 를 만든다. 이렇게 $x_1$ 을 $\sigma$ 로 드러내는 한 단계짜리 프로그램을 $P_1$, $x_2$ 를 $\tau$ 로 드러내는 프로그램을 $P_2$ 라 하자.

$x_1\wedge x_2$ 를 계산하려면 두 프로그램을 $P_1P_2P_1^{-1}P_2^{-1}$ 로 이어 붙인다. 역 프로그램 $P^{-1}$ 은 단계를 거꾸로 놓고 치환을 역원으로 바꾼 것이다. 둘 중 하나가 $e$ 이면 결과는 $e$ 이고, 둘 다 $1$ 이면 결과는 교환자 $\sigma\tau\sigma^{-1}\tau^{-1}$ 이다.

$\sigma$ 와 $\tau$ 를 잘 고르면 이 교환자가 다시 $5$ 순환이어서, 결과가 $5$ 순환인지 $e$ 인지로 논리곱이 드러난다. 부정은 길이를 늘리지 않고 얻을 수 있어(성질 절), 논리합도 부정과 논리곱으로 만든다. 논리곱마다 길이는 $4$ 배가 되므로 깊이 $d$ 의 회로를 따라 반복하면 길이가 $4^d$ 이고, $d=O(\log n)$ 이면 다항식이다.

# 정의

## 분지 프로그램

입력 길이 $n$ 의 **폭 $w$ 치환 분지 프로그램(width-w permutation branching program)** 은 명령의 열 $(i_1,\alpha_1,\beta_1),\dots,(i_\ell,\alpha_\ell,\beta_\ell)$ 이다. $i_k\in\lbrace 1,\dots,n\rbrace$ 이고 $\alpha_k,\beta_k\in S_w$ 다. 입력 $x$ 에서의 값은

$$
P(x)=\gamma_1\gamma_2\cdots\gamma_\ell,\qquad \gamma_k=\begin{cases}\alpha_k & x_{i_k}=0\cr \beta_k & x_{i_k}=1\end{cases}
$$

인 치환이고, $\ell$ 을 길이라 한다. 곱은 왼쪽의 치환부터 적용한다. 받아들이는 치환의 집합 $F\subseteq S_w$ 를 정해 $P(x)\in F$ 이면 $x$ 를 받아들인다. 직관에서 $x_1$ 을 읽는 프로그램은 $w=5$, $\ell=1$ 이고 명령 $(1,e,\sigma)$ 하나로 되어 $P(x)$ 가 $x_1=1$ 이면 $\sigma$, $x_1=0$ 이면 $e$ 다.

## 치환으로 계산하기

$\sigma\in S_5$ 가 $5$ 순환일 때, 모든 $x$ 에서 $f(x)=1$ 이면 $P(x)=\sigma$ 이고 $f(x)=0$ 이면 $P(x)=e$ 인 프로그램 $P$ 를 $f$ 를 **$\sigma$-계산한다($\sigma$-computes)** 고 한다. 위의 명령 $(1,e,\sigma)$ 는 $f(x)=x_1$ 을 $\sigma$-계산한다.

# 성질

## 교환자 보조정리

교환자 보조정리(commutator lemma)에 따르면 $S_5$ 에는 교환자 $\sigma\tau\sigma^{-1}\tau^{-1}$ 이 $5$ 순환인 $5$ 순환 $\sigma$, $\tau$ 가 있다. 예를 들어 $\sigma=(1\thinspace 2\thinspace 3\thinspace 4\thinspace 5)$, $\tau=(1\thinspace 3\thinspace 5\thinspace 4\thinspace 2)$ 이면 교환자는 $(1\thinspace 3\thinspace 2\thinspace 5\thinspace 4)$ 이다[^1].

$5$ 순환끼리는 모두 켤레이다. 프로그램이 $f$ 를 $\sigma$-계산하면 첫 명령의 두 치환 앞에 $\theta$ 를, 마지막 명령의 두 치환 뒤에 $\theta^{-1}$ 을 곱해 $f$ 를 $\theta\sigma\theta^{-1}$-계산하게 바꿀 수 있다. 그래서 목표 순환은 길이를 늘리지 않고 다른 $5$ 순환으로 바꿀 수 있다. 아래 증명에서 논리곱은 두 프로그램의 목표를 보조정리의 $\sigma$, $\tau$ 로 맞추는 데, 부정은 $\sigma^{-1}$ 을 목표로 하는 프로그램을 얻는 데 이 켤레를 쓴다.

## Barrington 정리

언어가 $\mathrm{NC}^1$ 에 드는 것은 폭 $5$ 이고 길이가 다항식인 치환 분지 프로그램 족으로 판정되는 것과 동치다[^1].

회로에서 프로그램으로 가는 방향은 깊이 $d$ 에 대한 귀납법이다. 각 게이트의 함수를 어떤 $5$ 순환으로 계산하는 길이 $4^d$ 이하의 프로그램을 만든다.

- 입력 $x_i$ 는 명령 $(i,e,\sigma)$ 하나다.
- 부정 $\neg f$ 는 켤레로 얻은, $f$ 를 $\sigma^{-1}$-계산하는 프로그램의 마지막 명령의 두 치환 뒤에 $\sigma$ 를 곱한다. $f(x)=1$ 이면 곱이 $\sigma^{-1}\sigma=e$, $f(x)=0$ 이면 $\sigma$ 가 되어 $\neg f$ 를 $\sigma$-계산한다.
- 논리곱 $f\wedge g$ 는 $f$ 의 프로그램 $P$ 와 $g$ 의 프로그램 $Q$ 로 직관 절처럼 만든 $P\thinspace Q\thinspace P^{-1}Q^{-1}$ 이다. 먼저 켤레를 취해 $P$ 가 $f$ 를 $\sigma$-계산하고 $Q$ 가 $g$ 를 $\tau$-계산하게 바꾼다.
- 논리합은 [De Morgan 법칙](de-morgan-laws.md)으로 부정과 논리곱으로 쓴다.

프로그램에서 회로로 가는 방향은 치환의 곱을 이진 나무로 묶는 것이다. 명령 하나는 $x_{i_k}$ 에 따라 $\gamma_k$ 를 고르므로 상수 크기 회로로 계산되고, $S_5$ 의 원소 둘의 곱도 상수 크기 회로이므로, 길이 $\ell$ 의 곱이 깊이 $O(\log\ell)$ 에 계산된다.

## 가해군의 한계

폭을 $5$ 보다 줄이면 이 구성이 깨지는 까닭은 군의 구조에 있다. $S_w$ 는 $w\le 4$ 일 때 [가해군](solvable-groups.md)이므로, 폭 $5$ 는 이 방법으로 $\mathrm{NC}^1$ 전체를 얻는 가장 작은 폭이다.

같은 꼴의 프로그램을 유한군 $G$ 의 원소로 만들 수 있다. $G$ 가 가해군이면 유도열(derived series) $G\supseteq\lbrack G,G\rbrack\supseteq\cdots$ 가 자명군에 닿는다. 그래서 교환자를 일정 횟수 넘게 거듭 취하면 결과가 늘 $e$ 이고, 위 구성으로는 상수 깊이보다 깊은 논리곱을 계산할 수 없다.

$\mathrm{AC}^0$ 은 들어오는 변 수에 제한이 없는 논리곱과 논리합 게이트로 된 상수 깊이 다항 크기 회로의 부류이고, $\mathrm{ACC}^0$ 은 여기에 법 $m$ 의 합을 세는 게이트를 더한 부류다. 군을 가해 모노이드로 넓히면, 그 위의 길이가 다항식인 프로그램이 판정하는 언어가 $\mathrm{ACC}^0$ 과 이어진다[^2].

# 활용

- [NC 계층](nc-hierarchy.md)의 $\mathrm{NC}^1$ 에 대한 대수적 특성화. $\mathrm{NC}^1$ 은 상수 크기 비가해군의 원소를 다항식 개 곱하는 문제와 같고, 고정된 비가해군 위의 낱말 문제가 $\mathrm{NC}^1$-완전이다.
- [불 회로](boolean-circuits.md)의 공식 크기. 깊이 $O(\log n)$ 의 회로는 다항 크기의 공식으로 펼쳐지므로, 다항 크기 공식과 $\mathrm{NC}^1$ 과 폭 $5$ 분지 프로그램이 같은 부류를 준다.

[^1]: D. A. M. Barrington, "Bounded-width polynomial-size branching programs recognize exactly those languages in NC¹", Journal of Computer and System Sciences 38 (1989), 150–164. 학회 판은 Proceedings of the 18th ACM Symposium on Theory of Computing (1986), 1–5.
[^2]: D. A. M. Barrington, D. Thérien, "Finite monoids and the fine structure of NC¹", Journal of the ACM 35 (1988), 941–952.

# 연관 문서

## 선수지식

- [NC 계층](nc-hierarchy.md)
- [가해군](solvable-groups.md)

## 더 알아보기

아직 연결한 문서가 없다.

#complexity #computation #group_theory
