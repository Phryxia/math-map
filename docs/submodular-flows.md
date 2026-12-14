# 부분모듈 흐름

# 개요

**부분모듈 흐름(submodular flow)** 은 유향 그래프의 간선에 수를 주되, 정점 집합마다 들어오는 양에서 나가는 양을 뺀 값이 그 집합에 정해 둔 한도를 넘지 않게 하는 흐름이다. 일방통행 도로 몇 개의 방향을 뒤집어 어느 지점에서 어느 지점으로도 갈 수 있게 만들고 싶다고 하자. 지점 집합마다 "적어도 몇 개의 도로가 이 집합으로 들어와야 한다" 는 조건이 붙고, 뒤집을 도로를 고르는 것이 이 조건을 맞추는 흐름이 된다.

한도가 부분모듈 함수이면 이런 흐름의 다면체는 꼭짓점이 모두 정수이므로, 도로를 뒤집을지 말지 같은 $0$ 과 $1$ 의 선택을 선형계획으로 정할 수 있다.

# 직관

세 지점 $a$, $b$, $c$ 사이에 일방통행 도로 $a\to b$, $b\to c$, $a\to c$ 가 있다. $a$ 로 들어오는 도로가 없으므로 다른 지점에서 $a$ 로 갈 수 없다. 도로 $e$ 를 뒤집으면 $x_e=1$, 그대로 두면 $x_e=0$ 으로 적는다.

어느 지점에서 어느 지점으로도 가려면 공집합도 전체도 아닌 지점 집합 $X$ 마다 $X$ 로 들어오는 도로가 하나 이상이어야 한다. 처음에 $X$ 로 들어오던 도로의 집합을 $\delta^{\mathrm{in}}(X)$, 나가던 도로의 집합을 $\delta^{\mathrm{out}}(X)$ 라 하고, 들어오던 도로의 수를 $\rho(X)$ 라 한다. 도로 집합 $F$ 에서 $x_e$ 를 모두 더한 값을 $x(F)$ 로 쓴다. 뒤집은 뒤 들어오는 도로의 수는 $\rho(X)$ 에서 뒤집힌 들어오던 도로의 수를 빼고 뒤집힌 나가던 도로의 수를 더한 값이다. 이것이 $1$ 이상이라는 조건은 다음과 같다.

$$
x(\delta^{\mathrm{in}}(X))-x(\delta^{\mathrm{out}}(X))\le\rho(X)-1
$$

$X$ 가 $a$ 하나뿐이면 들어오던 도로가 없고 나가던 도로가 $a\to b$, $a\to c$ 이므로 조건은 $x_{ab}+x_{ac}\ge 1$ 이다. $X$ 가 $c$ 하나뿐이면 조건은 $x_{bc}+x_{ac}\le 1$ 이다. $a\to c$ 만 뒤집은 $x_{ac}=1$ 은 여섯 집합의 조건을 모두 만족하고, 뒤집은 결과 $a\to b\to c\to a$ 는 한 바퀴 도는 길이다.

# 정의

## 교차 부분모듈 함수

$V$ 의 두 부분집합 $X$, $Y$ 가 $X\cap Y\ne\varnothing$, $X\cup Y\ne V$ 이고 어느 쪽도 다른 쪽을 포함하지 않으면 **교차한다(crossing)** 고 한다. $V$ 의 부분집합 모임 $\mathcal C$ 가 교차하는 두 원소의 교집합과 합집합을 언제나 포함하면 **교차 모임(crossing family)** 이라 한다.

$\mathcal C$ 위의 함수 $b$ 가 교차하는 모든 $X,Y\in\mathcal C$ 에서 다음을 만족하면 **교차 부분모듈(crossing submodular)** 이라 한다.

$$
b(X)+b(Y)\ge b(X\cap Y)+b(X\cup Y)
$$

모든 쌍에서 이 부등식이 성립하는 [부분모듈 함수](submodular-functions.md)는 교차 부분모듈이다. 직관 절의 $\rho$ 는 들어오는 간선의 수이고, 교집합과 합집합으로 들어오는 간선을 세면 $X\setminus Y$ 와 $Y\setminus X$ 사이의 간선만큼 $\rho(X)+\rho(Y)$ 쪽이 크므로 부분모듈이다. 상수를 빼도 부분모듈이므로 $b=\rho-1$ 은 공집합도 전체도 아닌 집합들의 모임 위의 교차 부분모듈 함수다.

## 부분모듈 흐름 다면체

$D=(V,A)$ 를 유향 그래프, $\mathcal C$ 를 교차 모임, $b$ 를 $\mathcal C$ 위의 교차 부분모듈 함수, $l\le u$ 를 간선마다 준 하한과 상한이라 한다. $X$ 로 들어오는 간선의 집합을 $\delta^{\mathrm{in}}(X)$, 나가는 간선의 집합을 $\delta^{\mathrm{out}}(X)$ 로 쓴다. $l\le x\le u$ 이고 모든 $X\in\mathcal C$ 에서 다음 부등식을 만족하는 $x\in\mathbb R^A$ 를 **부분모듈 흐름** 이라 한다.

$$
x(\delta^{\mathrm{in}}(X))-x(\delta^{\mathrm{out}}(X))\le b(X)
$$

직관 절은 $\mathcal C$ 가 공집합도 전체도 아닌 집합 전부, $b=\rho-1$, $l=0$, $u=1$ 인 경우다.

$\mathcal C$ 를 공집합도 전체도 아닌 집합 전부, $b=0$ 으로 두면 $X$ 와 그 여집합의 부등식을 합쳐 모든 $X$ 에서 들어오는 양과 나가는 양이 같다. 이것은 하한과 상한이 있는 순환, 곧 [네트워크 흐름](network-flow.md)의 보존 법칙이다.

# 성질

## Edmonds–Giles 정리

정리. 정의 절의 부등식계는 [전체 쌍대 정수성](total-dual-integrality.md)을 갖는다. 그러므로 $b$, $l$, $u$ 가 정수이면 부분모듈 흐름 다면체의 꼭짓점은 모두 정수다.[^1]

증명의 요지. 집합 $X$ 의 쌍대 변수를 $y_X$ 라 하고, $y_X$ 에 $\vert X\vert\thinspace\vert V\setminus X\vert$ 를 곱해 모든 $X$ 에 걸쳐 더한 값을 무게라 부른다. 정수 목적함수의 쌍대 최적해 가운데 무게가 가장 작은 것을 고른다. 양수인 $y_X$, $y_Y$ 의 $X$, $Y$ 가 교차하면 두 값에서 같은 양을 빼 $X\cap Y$ 와 $X\cup Y$ 에 더해도 실행 가능성이 유지되고, $b$ 의 교차 부분모듈성 때문에 목적값이 커지지 않으며, 무게는 줄어든다. 그러므로 양수인 집합들은 서로 교차하지 않는다. 교차하지 않는 모임의 부등식이 이루는 행렬은 나무 하나에서 정한 네트워크 행렬(network matrix)이고, 이 행렬은 [완전 단일모듈 행렬](totally-unimodular-matrices.md)이므로 쌍대 최적해를 정수로 잡을 수 있다.

## 정수 흐름

정리의 따름으로, 부분모듈 흐름이 존재하고 $b$, $l$, $u$ 가 정수이면 정수 부분모듈 흐름이 존재한다. 직관 절에서 $0\le x\le 1$ 이므로 정수 흐름은 뒤집을 도로의 집합이다. 실수 흐름이 존재하는지는 선형계획으로 판정되므로, 도로를 뒤집어 원하는 연결을 얻을 수 있는지도 선형계획으로 판정된다.

# 활용

- [Lucchesi–Younger 정리](lucchesi-younger-theorem.md). 유향 절단 덮개의 부등식계는 부분모듈 흐름의 특수한 경우이고, Edmonds–Giles 정리로 전체 쌍대 정수성을 얻는다.[^1]
- 방향 정하기. 무향 그래프에 임의의 방향을 준 뒤 직관 절처럼 뒤집을 간선을 부분모듈 흐름으로 고르면, 집합마다 들어오는 간선 수의 하한을 만족하는 방향을 찾는다. [Nash-Williams 방향 정리](nash-williams-orientation-theorem.md)의 $k$ 호 연결 방향이 이 꼴이다.
- 다모듈 다면체의 교집합. $E$ 의 두 벌 $E_1$, $E_2$ 를 정점으로 두고 원소 $e$ 마다 $e_2$ 에서 $e_1$ 로 가는 간선을 긋는다. $X\subseteq E$ 의 첫 벌 $X_1$ 에 한도 $f_1(X)$ 를, $Y\subseteq E$ 의 둘째 벌 $Y_2$ 의 여집합에 한도 $f_2(Y)$ 를 주면 두 부등식은 $x(X)\le f_1(X)$, $x(Y)\le f_2(Y)$ 가 되고, 이 모임은 교차 모임이다. 그래서 $x\ge 0$ 인 부분모듈 흐름 다면체가 두 [다모듈 다면체](polymatroids.md)의 교집합이고, Edmonds 의 교집합 정리의 정수성이 Edmonds–Giles 정리에서 나온다.
- 최소 비용 계산. 간선마다 비용을 준 최소 비용 부분모듈 흐름은 부분모듈 함수 최소화를 부분 단계로 쓰는 다항 시간 알고리즘으로 풀린다.[^2]

[^1]: Jack Edmonds, Rick Giles, "A min-max relation for submodular functions on graphs", *Annals of Discrete Mathematics* 1 (1977), 185–204.
[^2]: Alexander Schrijver, *Combinatorial Optimization: Polyhedra and Efficiency*, Springer, 2003, 60장.

# 연관 문서

## 선수지식

- [전체 쌍대 정수성](total-dual-integrality.md)
- [부분모듈 함수](submodular-functions.md)

## 더 알아보기

- [Lucchesi–Younger 정리](lucchesi-younger-theorem.md)

#optimization #combinatorics #graph_theory
