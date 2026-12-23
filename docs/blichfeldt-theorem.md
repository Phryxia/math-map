# Blichfeldt 정리

# 개요

**Blichfeldt 정리(Blichfeldt's theorem)** 는 넓이가 $A$ 인 평면 도형을 적당히 평행이동하면 정수 좌표의 점을 $\lceil A\rceil$ 개 이상 담게 할 수 있다는 정리다. 가로 $0.9$, 세로 $1.2$ 인 직사각형 종이를 모눈종이 위에 아무렇게나 놓으면 격자점이 하나만 들어갈 때도 있다. 넓이가 $1.08$ 이라 $1$ 보다 크다는 것만으로 이 정리는 격자점 둘을 담는 자리가 있다고 말한다. 도형이 볼록하지 않아도 되고, 도형을 단위 정사각형으로 잘라 한 칸에 겹쳐 모으는 [비둘기집 원리](pigeonhole-principle.md)의 연속판으로 증명된다.

# 직관

직사각형 $S=\lbrack 0,0.9\rbrack\times\lbrack 0,1.2\rbrack$ 을 본다. 넓이는 $1.08$ 이다. $S$ 를 $(0.5,0.5)$ 만큼 옮긴 $\lbrack 0.5,1.4\rbrack\times\lbrack 0.5,1.7\rbrack$ 에는 격자점이 $(1,1)$ 하나뿐이다.

$S$ 를 가로줄 $y=1$ 에서 잘라 아래 조각 $\lbrack 0,0.9\rbrack\times\lbrack 0,1\rbrack$ 과 위 조각 $\lbrack 0,0.9\rbrack\times\lbrack 1,1.2\rbrack$ 으로 나눈다. 위 조각을 $(0,-1)$ 만큼 옮기면 $\lbrack 0,0.9\rbrack\times\lbrack 0,0.2\rbrack$ 이 되어, 두 조각이 모두 단위 정사각형 $\lbrack 0,1)^2$ 안에 들어간다. 두 조각의 넓이 합 $1.08$ 이 정사각형의 넓이 $1$ 보다 크므로 겹치는 곳이 있다. 여기서는 $\lbrack 0,0.9\rbrack\times\lbrack 0,0.2\rbrack$ 이 두 번 덮인다.

두 번 덮인 점 $(0.5,0.1)$ 은 $S$ 의 두 점 $(0.5,0.1)$ 과 $(0.5,1.1)$ 에서 왔고, 두 점의 차 $(0,1)$ 은 격자점이다. $S$ 를 $-(0.5,0.1)$ 만큼 옮기면 이 두 점이 $(0,0)$ 과 $(0,1)$ 로 가므로, 옮긴 도형은 격자점 둘을 담는다.

# 정의

$S\subseteq\mathbb R^2$ 를 넓이가 $A$ 인 유계 가측집합이라 하자. **Blichfeldt 정리** 는 다음이다[^1].

- $S$ 의 평행이동 $S+v$ 가운데 격자점 $\mathbb Z^2$ 를 $\lceil A\rceil$ 개 이상 담는 것이 있다.
- $S$ 가 콤팩트이면 $\lfloor A\rfloor+1$ 개 이상 담는 것이 있다. $A$ 가 정수일 때만 앞의 개수보다 하나 많다.

$n$ 차원 [격자](lattices.md) $L$ 의 기본 영역의 부피를 $\det L$ 이라 하면, 부피 $V$ 인 $S\subseteq\mathbb R^n$ 의 평행이동 가운데 $L$ 의 점을 $\lceil V/\det L\rceil$ 개 이상 담는 것이 있다[^1].

개수가 $2$ 인 경우를 바꿔 말하면, 넓이가 $1$ 보다 큰 $S$ 에는 차가 $\mathbb Z^2$ 의 $0$ 아닌 점인 두 점이 있다.

예. 직관 절의 $S$ 는 $A=1.08$, $\lceil A\rceil=2$ 이고, $S-(0.5,0.1)$ 이 격자점 둘을 담는다. $S$ 자신도 $(0,0)$ 과 $(0,1)$ 을 담는다. 반지름 $0.6$ 인 원판은 넓이가 $0.36\pi\approx 1.13$ 이므로 격자점 둘을 담게 놓을 수 있다. 중심을 $(0.5,0)$ 에 두면 $(0,0)$ 과 $(1,0)$ 이 거리 $0.5$ 에 있어 원판 안에 든다.

# 성질

## 증명

평면을 단위 정사각형 $Q_m=m+\lbrack 0,1)^2$, $m\in\mathbb Z^2$ 로 나누고 $S_m=(S\cap Q_m)-m$ 으로 둔다. $S_m$ 은 모두 $Q_0=\lbrack 0,1)^2$ 안에 있고 넓이의 합이 $A$ 다. $Q_0$ 의 점 $x$ 를 덮는 $S_m$ 의 개수를 $c(x)$ 라 하면 다음이 성립한다.

$$
\int_{Q_0}c(x)\thinspace dx=\sum_m\mathrm{area}(S_m)=A
$$

모든 점에서 $c(x)\le\lceil A\rceil-1$ 이면 왼쪽이 $\lceil A\rceil-1\lt A$ 이하가 되어 모순이다. 그래서 $c(x)\ge\lceil A\rceil$ 인 $x$ 가 있다. 그 $x$ 를 덮는 조각마다 $x+m\in S$ 이므로 $S-x$ 는 격자점 $m$ 을 $\lceil A\rceil$ 개 이상 담는다[^1]. 일반 격자에서는 단위 정사각형 대신 기본 평행체로 자른다.

## Minkowski 정리와의 관계

원점 대칭인 볼록집합 $K\subseteq\mathbb R^n$ 의 부피가 $2^n\det L$ 보다 크면 $K$ 가 $L$ 의 $0$ 아닌 점을 담는다는 Minkowski 정리가 Blichfeldt 정리에서 나온다[^1]. $\frac12K$ 의 부피는 $\det L$ 보다 크므로 차가 $L$ 의 $0$ 아닌 점인 두 점 $\frac12x,\frac12y$ 가 $\frac12K$ 에 있다. $K$ 가 원점 대칭이라 $-y\in K$ 이고, 볼록이라 다음 점이 $K$ 에 든다.

$$
\frac12x+\frac12(-y)=\frac{x-y}2\in L\setminus\lbrace 0\rbrace
$$

Minkowski 는 이 정리를 Blichfeldt 보다 먼저 다른 방법으로 증명했다[^1]. Blichfeldt 정리는 볼록성과 대칭을 요구하지 않는 대신 격자점 자체가 아니라 격자점을 담는 평행이동의 존재를 준다.

## 개수가 꼭 맞는 예

넓이가 정수 $N$ 인 열린 직사각형 $(0,N)\times(0,1)$ 은 어떻게 옮겨도 격자점을 $N$ 개보다 많이 담지 않는다. 가로로 $N$ 길이의 열린 구간에는 정수가 $N$ 개 이하이고, 세로로 길이 $1$ 인 열린 구간에는 정수가 하나 이하이기 때문이다. 그래서 가측집합에 대한 개수 $\lceil A\rceil$ 은 더 늘릴 수 없다.

# 활용

- 짧은 격자 벡터. 격자 문서의 Minkowski 정리 증명이 위의 논증이고, 공에 적용해 가장 짧은 $0$ 아닌 격자 벡터의 길이를 $\det L$ 과 차원으로 막는다.
- 볼록하지 않은 집합의 격자점. 원점 대칭인 별 모양 영역처럼 볼록하지 않은 집합에서도 격자점을 찾는 데 쓰이고, 동시 Diophantus 근사에 적용되었다[^1].
- 계산 복잡도. 이 정리와 관련된 탐색 문제가 PPP(polynomial pigeonhole principle) 완전이어서 다항시간에 풀리지 않을 것으로 보이고, 이것이 충돌 저항 해시 함수의 후보를 만드는 근거가 되었다[^1].

[^1]: Wikipedia, "Blichfeldt's theorem", https://en.wikipedia.org/wiki/Blichfeldt%27s_theorem

# 연관 문서

## 선수지식

- [격자](lattices.md)

## 더 알아보기

아직 연결한 문서가 없다.

#number_theory #combinatorics #measure_theory #theorem
