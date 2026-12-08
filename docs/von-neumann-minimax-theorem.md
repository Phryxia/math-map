# von Neumann 최소최대 정리

# 개요

**von Neumann 최소최대 정리(von Neumann minimax theorem)** 는 한 사람의 이득이 곧 다른 사람의 손해인 두 사람 게임에서, 수를 확률로 섞으면 누가 먼저 전략을 밝히든 결과가 같다는 정리다. 두 사람이 각자 $1$ 이나 $2$ 를 동시에 내고 정해진 표대로 돈을 주고받을 때, 먼저 수를 밝히는 쪽은 상대가 그것을 보고 대응하므로 불리하다. 이 정리는 확률로 섞은 전략을 허용하면 그 불리함이 사라지고 게임에 하나의 값이 정해진다는 것을 선형계획법의 쌍대성으로 보인다.

# 직관

A 와 B 가 각자 $1$ 이나 $2$ 를 동시에 내고, B 가 A 에게 아래 행렬의 값을 낸다. 행은 A 의 수, 열은 B 의 수다.

$$
\begin{pmatrix}2&-1\cr -1&1\end{pmatrix}
$$

A 가 수를 먼저 밝힌다면 B 는 그 행에서 가장 작은 값을 고른다. 두 행 모두 최솟값이 $-1$ 이므로 A 는 $-1$ 을 보장한다. B 가 먼저 밝힌다면 A 는 그 열에서 가장 큰 값을 고르고, 두 열의 최댓값은 $2$ 와 $1$ 이라 B 는 $1$ 이하로 막는다. 먼저 밝히는 쪽이 손해를 보고 그 차이가 $2$ 다.

A 가 $1$ 을 확률 $p$ 로 낸다고 밝히면 B 가 $1$ 을 낼 때 A 의 기대 이득은 $2p-(1-p)=3p-1$, $2$ 를 낼 때는 $-p+(1-p)=1-2p$ 다. B 는 둘 가운데 작은 쪽을 고르므로 A 는 두 값이 같은 $p=2/5$ 를 골라 $1/5$ 를 보장한다.

같은 계산으로 B 가 $1$ 을 확률 $2/5$ 로 내면 A 가 무엇을 내든 기대 이득이 $1/5$ 다. A 가 보장하는 값과 B 가 막는 값이 똑같이 $1/5$ 가 되어, 먼저 밝혀도 손해가 없다. 이 공통의 값을 게임의 값이라 한다.

# 정의

## 행렬 게임

**행렬 게임(matrix game)** 은 실수 행렬 $A\in\mathbb R^{m\times n}$ 로 정해지는 두 사람 영합 게임(zero-sum game)이다. 행 참가자가 행 $i$, 열 참가자가 열 $j$ 를 고르면 열 참가자가 행 참가자에게 $A_{ij}$ 를 낸다. 행 참가자의 혼합전략은 각 성분이 $0$ 이상이고 합이 $1$ 인 $x\in\mathbb R^m$ 이고, 그 전체를 $\Delta_m$ 으로 쓴다. 열 참가자의 혼합전략 $y\in\Delta_n$ 도 같고, 기대 이득은 $x^\top Ay$ 다.

직관 절의 게임은 $m=n=2$ 이고 $A$ 는 위의 행렬이다. A 가 $x=(2/5,3/5)$ 를 쓰면 $x^\top A=(1/5,1/5)$ 다.

## 아래 값과 위 값

**아래 값(lower value)** 과 **위 값(upper value)** 은 다음과 같다.

$$
\underline v=\max_{x\in\Delta_m}\min_{y\in\Delta_n}x^\top Ay,\qquad\overline v=\min_{y\in\Delta_n}\max_{x\in\Delta_m}x^\top Ay
$$

아래 값은 행 참가자가 전략을 먼저 밝혀도 보장하는 값이고, 위 값은 열 참가자가 먼저 밝혀도 막는 값이다. 직관 절에서 순수전략만 쓰면 이 두 값이 $-1$ 과 $1$ 이고, 혼합전략을 쓰면 둘 다 $1/5$ 다.

## 안장점

$(x^\ast,y^\ast)$ 가 **안장점(saddle point)** 이라는 것은 모든 $x,y$ 에 대해 $x^\top Ay^\ast\le x^{\ast\top}Ay^\ast\le x^{\ast\top}Ay$ 라는 뜻이다. 영합 게임의 [Nash 균형](nash-equilibrium.md)과 같은 말이다. 직관 절의 $x^\ast=(2/5,3/5)$, $y^\ast=(2/5,3/5)$ 가 안장점이다.

# 성질

## 약한 부등식

모든 행렬 게임에서 $\underline v\le\overline v$ 다. 임의의 $x,y$ 에 대해 $\min_{y'}x^\top Ay'\le x^\top Ay\le\max_{x'}x'^\top Ay$ 이고, 왼쪽을 $x$ 에 대해 최대로, 오른쪽을 $y$ 에 대해 최소로 하면 나온다.

## 최소최대 정리

정리(von Neumann)[^1]. 모든 행렬 게임에서 $\underline v=\overline v$ 이다. 이 공통의 값을 게임의 **값(value)** 이라 하고, 값을 주는 $x^\ast$ 와 $y^\ast$ 가 존재하며 그 쌍이 안장점이다.

증명의 요지. 행 참가자의 문제는 다음 [선형계획법](linear-programming.md) 문제다.

$$
\begin{aligned}
\text{최대화}\quad & v\cr
\text{제약}\quad & (A^\top x)\_j\ge v\quad(j=1,\dots,n),\quad x\in\Delta_m
\end{aligned}
$$

$\min_y x^\top Ay$ 는 $y$ 에 대해 일차식이라 단체의 꼭짓점, 곧 순수전략에서 최소가 되므로 이 문제의 값이 $\underline v$ 다. 이 문제의 쌍대 문제를 적으면 $Ay\le w\mathbf 1$ 과 $y\in\Delta_n$ 아래에서 $w$ 를 최소화하는 열 참가자의 문제가 되고, 그 값이 $\overline v$ 다. 두 문제 모두 실행 가능하므로 강한 쌍대성 정리로 두 값이 같다.

## 최적 전략의 성질

최소최대 정리에서 다음이 따라 나온다.

- 값을 보장하는 $x$ 들의 집합과 값을 막는 $y$ 들의 집합은 각각 볼록 다면체다.
- 그 두 집합에서 아무 $x$ 와 아무 $y$ 를 골라 짝지어도 안장점이다. 그래서 영합 게임의 균형은 상대와 맞춰 고를 필요가 없다.
- 모든 Nash 균형에서 행 참가자의 이득은 값과 같다.

## Sion 최소최대 정리

정리(Sion)[^2]. $X$ 가 위상 벡터 공간의 콤팩트 볼록 부분집합, $Y$ 가 볼록 부분집합이고, $f:X\times Y\to\mathbb R$ 이 각 $y$ 에서 $x$ 에 대해 위 반연속이고 준오목, 각 $x$ 에서 $y$ 에 대해 아래 반연속이고 준볼록이면 다음이 성립한다.

$$
\max_{x\in X}\inf_{y\in Y}f(x,y)=\inf_{y\in Y}\max_{x\in X}f(x,y)
$$

$f(x,y)=x^\top Ay$ 와 두 단체를 넣으면 von Neumann 정리다. 연속 게임, 볼록-오목 함수의 안장점 문제, [Lagrange 쌍대성](lagrange-duality.md)의 간극이 없을 조건이 이 꼴로 증명된다.

## 학습으로 값에 다가가기

정리(Freund–Schapire)[^3]. 행 참가자가 [곱셈 가중치 절차](multiplicative-weights.md)로 $T$ 회 동안 전략을 고치고 열 참가자가 매회 최선으로 대응하면, 두 참가자의 평균 전략이 게임의 값에서 $O(\sqrt{\log m/T})$ 이내인 근사 안장점을 이룬다.

곱셈 가중치 절차의 후회가 $O(\sqrt{T\log m})$ 이므로 행 참가자의 평균 이득이 열 참가자의 평균 전략에 대한 최선보다 그 이상 작지 않다. 이 증명은 쌍대성을 쓰지 않으므로 최소최대 정리의 다른 증명이기도 하다.

# 활용

- [Yao 최소최대 원리](yao-minimax-principle.md). 알고리즘과 입력을 고르는 영합 게임에 이 정리를 적용해, 무작위 알고리즘의 최악 기대 비용 하한을 입력 분포 하나에 대한 결정적 알고리즘의 비용으로 얻는다.
- [Impagliazzo 하드코어 보조정리](hardcore-lemma.md). 회로와 입력 분포를 고르는 게임의 값으로 어려운 입력 집합의 존재를 보인다.
- 부스팅. 약한 분류기와 표본 가중치를 고르는 게임의 값이 양수이면 약한 분류기의 가중 다수결로 모든 표본을 맞힐 수 있다. Freund–Schapire 의 [AdaBoost](adaboost.md)가 이 게임에 곱셈 가중치 절차를 쓴 것이다.
- [온라인 볼록 최적화](online-convex-optimization.md). 후회가 작은 두 절차를 서로 맞붙이면 볼록-오목 안장점 문제의 근사해가 나온다.

[^1]: J. von Neumann, "Zur Theorie der Gesellschaftsspiele", Mathematische Annalen 100 (1928), 295–320, https://doi.org/10.1007/BF01448847
[^2]: M. Sion, "On general minimax theorems", Pacific Journal of Mathematics 8 (1958), 171–176, https://doi.org/10.2140/pjm.1958.8.171
[^3]: Y. Freund, R. E. Schapire, "Adaptive game playing using multiplicative weights", Games and Economic Behavior 29 (1999), 79–103, https://doi.org/10.1006/game.1999.0738

# 연관 문서

## 선수지식

- [Nash 균형](nash-equilibrium.md)
- [선형계획법](linear-programming.md)

## 더 알아보기

- [Yao 최소최대 원리](yao-minimax-principle.md)
- [확률 게임](stochastic-games.md)
- [Blackwell 접근 가능성 정리](blackwell-approachability.md)
- [Blotto 게임](colonel-blotto-game.md)
- [AdaBoost](adaboost.md)

#optimization #algorithms #complexity
