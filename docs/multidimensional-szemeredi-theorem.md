# 다차원 Szemerédi 정리

# 개요

**다차원 Szemerédi 정리(multidimensional Szemerédi theorem)** 는 격자점의 일정 비율 이상을 고른 집합이, 미리 정한 유한 모양을 평행이동하고 정수배로 늘린 꼴을 반드시 포함한다는 정리다. 바둑판의 칸을 절반쯤 칠했을 때, 네 꼭짓점이 모두 칠해진 축에 평행한 정사각형이 있는지 묻는 문제가 그 예다.

칠하는 방식을 어떻게 고르든, 칠한 비율만 일정하고 판이 충분히 크면 그런 정사각형이 있다. 이 정리는 정사각형뿐 아니라 어떤 유한 모양에도 같은 결론을 준다.

# 직관

$N\times N$ 격자에서 $x+y$ 가 짝수인 점을 칠하면 절반이 칠해진다. 한 변이 $\lambda$ 인 축에 평행한 정사각형의 꼭짓점은 다음과 같다.

$$
(a,b),\quad(a+\lambda,b),\quad(a,b+\lambda),\quad(a+\lambda,b+\lambda)
$$

좌표합은 $a+b$, $a+b+\lambda$, $a+b+\lambda$, $a+b+2\lambda$ 이므로, $\lambda$ 가 짝수이면 네 점이 모두 같은 색이다. $(1,1),(3,1),(1,3),(3,3)$ 이 칠해진 정사각형이다.

$x$ 가 짝수인 점만 칠해도 절반이고, $(2,1),(4,1),(2,3),(4,3)$ 이 칠해진 정사각형이다. 정사각형을 피하도록 칠하려 해도, 판이 크면 비율을 일정하게 유지하는 한 피하지 못한다는 것이 이 정리다.

한 줄의 정수에서 모양을 $\lbrace 0,1,\dots,k-1\rbrace$ 로 잡으면 늘린 꼴은 길이 $k$ 인 등차수열이고, 이 경우가 [Szemerédi 정리](szemeredi-theorem.md)다. 평면에서 모양을 $\lbrace(0,0),(1,0),(0,1)\rbrace$ 로 잡은 경우가 [Ajtai–Szemerédi 모서리 정리](corners-theorem.md)다.

# 정의

## 모양과 닮은꼴

유한집합 $F\subset\mathbb Z^d$ 를 **모양(shape)** 이라 한다. $a\in\mathbb Z^d$ 와 양의 정수 $\lambda$ 에 대해 $a+\lambda F=\lbrace a+\lambda v : v\in F\rbrace$ 를 $F$ 의 **닮은꼴(homothetic copy)** 이라 한다. 직관 절의 정사각형은 $F=\lbrace 0,1\rbrace^2$ 의 닮은꼴이다.

## 상밀도

$A\subseteq\mathbb Z^d$ 의 **상밀도(upper density)** 는 다음 값이다.

$$
\overline d(A)=\limsup_{N\to\infty}\frac{\lvert A\cap\lbrack -N,N\rbrack^d\rvert}{(2N+1)^d}
$$

직관 절의 두 칠하기를 평면 전체로 넓힌 집합은 상밀도가 $1/2$ 다.

# 성질

## 정리

$\overline d(A)\gt 0$ 인 $A\subseteq\mathbb Z^d$ 는 모든 모양 $F\subset\mathbb Z^d$ 의 닮은꼴을 포함한다. 유한 판본은 다음과 같다. 모양 $F$ 와 $\delta\gt 0$ 마다 $N_0$ 이 있어, $N\ge N_0$ 이고 $A\subseteq\lbrace 1,\dots,N\rbrace^d$ 가 $\lvert A\rvert\ge\delta N^d$ 이면 $A$ 는 $F$ 의 닮은꼴을 포함한다.

## 에르고드 증명

H. Furstenberg 와 Y. Katznelson 이 처음 증명했다[^1]. $F=\lbrace v_0,\dots,v_k\rbrace$ 로 두고 $\mathbb Z^d$ 의 이동 $S_i:x\mapsto x+(v_i-v_0)$ 를 잡으면 $S_i$ 들은 서로 가환이다. Furstenberg 대응 원리(Furstenberg correspondence principle)로 $A$ 를 측도보존계의 양측도 집합 $E$ 로 옮기면, [Furstenberg 다중 되돌이 정리](furstenberg-multiple-recurrence.md)의 가환 판본이 다음을 만족하는 $n\ge 1$ 을 준다.

$$
\mu\big(E\cap S_1^{-n}E\cap\cdots\cap S_k^{-n}E\big)\gt 0
$$

$A$ 로 되돌리면 $x,\thinspace x+n(v_1-v_0),\dots,x+n(v_k-v_0)$ 가 모두 $A$ 에 드는 $x$ 가 있고, 이 점들이 닮은꼴 $(x-nv_0)+nF$ 다.

## 초그래프 증명

W. T. Gowers 와, 독립적으로 B. Nagle, V. Rödl, M. Schacht, J. Skokan 이 초그래프 정규성 보조정리와 제거 보조정리로 유한 판본을 증명했다[^2]. Ajtai–Szemerédi 모서리 정리를 삼각형 제거 보조정리로 증명하는 대응을 $k+1$ 점 모양과 $k+1$ 균등 초그래프로 넓힌 것이다. 이 증명은 $N_0$ 을 $F$ 와 $\delta$ 로 명시적으로 준다.

## 밀도 Hales–Jewett 정리와의 관계

밀도 판본의 [Hales–Jewett 정리](hales-jewett-theorem.md)는 다차원 Szemerédi 정리를 함의한다. Furstenberg 와 Katznelson 이 에르고드 방법으로 밀도 Hales–Jewett 정리를 증명했다[^3].

# 활용

- 소수의 모양. T. Tao 는 Gauss 정수의 소수가 모든 유한 모양의 닮은꼴을 포함함을 이 정리의 상대 판본으로 증명했다[^4].
- 등차수열과 모서리. Szemerédi 정리와 Ajtai–Szemerédi 모서리 정리가 모양을 하나씩 고른 특수한 경우이고, 정사각형, 정육면체, 직선 위의 등차수열과 같은 모양을 한꺼번에 다룬다.

[^1]: H. Furstenberg, Y. Katznelson, "An ergodic Szemerédi theorem for commuting transformations", Journal d'Analyse Mathématique 34 (1978), 275–291.
[^2]: W. T. Gowers, "Hypergraph regularity and the multidimensional Szemerédi theorem", Annals of Mathematics 166 (2007), 897–946.
[^3]: H. Furstenberg, Y. Katznelson, "A density version of the Hales–Jewett theorem", Journal d'Analyse Mathématique 57 (1991), 64–119.
[^4]: T. Tao, "The Gaussian primes contain arbitrarily shaped constellations", Journal d'Analyse Mathématique 99 (2006), 109–176.

# 연관 문서

## 선수지식

- [Ajtai–Szemerédi 모서리 정리](corners-theorem.md)
- [Furstenberg 다중 되돌이 정리](furstenberg-multiple-recurrence.md)

## 더 알아보기

아직 연결한 문서가 없다.

#combinatorics #number_theory #measure_theory
