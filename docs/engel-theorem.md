# Engel 정리

# 개요

**Engel 정리(Engel's theorem)** 는 거듭제곱하면 $0$ 이 되는 행렬들이 교환자에 대해 닫힌 선형공간을 이루면, 기저를 잘 골라 그 행렬들을 한꺼번에 대각선과 그 아래가 모두 $0$ 인 꼴로 만들 수 있다는 정리다. 행렬 두 개가 각각 제곱하면 $0$ 이어도, 둘을 더한 행렬은 제곱해도 $0$ 이 되지 않을 수 있다. 여러 행렬을 함께 다룰 때는 하나씩 보아서 알 수 없는 것이 있고, Engel 정리는 교환자에 대해 닫혀 있다는 조건 아래에서 모든 행렬이 공통으로 $0$ 으로 보내는 벡터를 찾아 이 문제를 푼다.

# 직관

$3\times3$ 행렬에서 $E\_{ij}$ 를 $(i,j)$ 성분만 $1$ 이고 나머지가 $0$ 인 행렬로 둔다. $E\_{12}$ 와 $E\_{21}$ 은 각각 제곱하면 $0$ 이다. 그런데 합 $E\_{12}+E\_{21}$ 은 $e\_1$ 과 $e\_2$ 를 맞바꾸므로 제곱하면 대각성분 두 개가 $1$ 인 행렬이고, 몇 번을 거듭제곱해도 $0$ 이 되지 않는다. 엄격 상삼각행렬끼리 더하면 다시 엄격 상삼각이라 멱영이므로, $E\_{12}$ 와 $E\_{21}$ 을 동시에 엄격 상삼각으로 만드는 기저는 없다.

이번에는 $E\_{12}$, $E\_{13}$, $E\_{23}$ 의 선형결합 전체를 본다. 이 공간의 행렬은 모두 엄격 상삼각이라 세제곱하면 $0$ 이고, 두 행렬의 교환자 $xy-yx$ 도 다시 엄격 상삼각이다. 세 행렬이 모두 $e\_1$ 을 $0$ 으로 보내므로 $e\_1$ 이 공통으로 $0$ 이 되는 벡터다.

$e\_1$ 이 생성하는 직선으로 나눈 몫공간에서 같은 일을 되풀이하면 $e\_2$ 의 상이 공통으로 $0$ 이 되는 벡터다. 이렇게 고른 기저 $e\_1,e\_2,e\_3$ 에서 모든 행렬이 엄격 상삼각이다. Engel 정리는 첫 단계, 곧 공통으로 $0$ 이 되는 벡터가 반드시 있다는 것을 교환자에 닫힌 조건으로 보장한다.

# 정의

## 멱영 작용소

유한차원 벡터 공간 $V$ 의 선형사상 $x$ 가 어떤 $m$ 에서 $x^m=0$ 이면 $x$ 를 **멱영(nilpotent)** 이라 한다. 직관 절의 $E\_{12}$ 는 $E\_{12}^2=0$ 이므로 멱영이고, $E\_{12}+E\_{21}$ 은 제곱이 대각행렬이라 멱영이 아니다.

[Lie 대수](lie-algebras.md) $\mathfrak g$ 의 원소 $x$ 에 대해 $\mathrm{ad}\thinspace x$ 가 $\mathfrak g$ 위의 멱영 사상이면 $x$ 를 **ad-멱영(ad-nilpotent)** 이라 한다. 직관 절의 공간에서 $\mathrm{ad}\thinspace E\_{12}$ 는 $E\_{23}$ 을 $E\_{13}$ 으로, $E\_{13}$ 을 $0$ 으로 보내므로 두 번 쓰면 $0$ 이다.

## Engel 정리

$V\ne0$ 이 유한차원이고 $\mathfrak g\subset\mathfrak{gl}(V)$ 가 교환자에 대해 닫힌 부분공간이며 $\mathfrak g$ 의 모든 원소가 멱영이면, 모든 $x\in\mathfrak g$ 에 대해 $xv=0$ 인 $v\ne0$ 이 존재한다.[^1]

직관 절의 $E\_{12},E\_{13},E\_{23}$ 의 결합 공간이 이 조건을 만족하고 $v=e\_1$ 이다. $E\_{12}$ 와 $E\_{21}$ 의 결합 공간은 멱영이 아닌 원소 $E\_{12}+E\_{21}$ 을 가지므로 조건을 만족하지 않는다.

# 성질

## 증명의 요지

$\mathfrak g$ 의 차원에 대한 귀납법이다.

1. $\mathfrak h$ 를 $\mathfrak g$ 의 극대 진부분 Lie 대수로 잡는다. $x\in\mathfrak h$ 에 대해 $\mathrm{ad}\thinspace x$ 는 왼쪽 곱 $y\mapsto xy$ 와 오른쪽 곱 $y\mapsto yx$ 의 차이고, 이 둘은 교환하는 멱영 사상이므로 $\mathrm{ad}\thinspace x$ 도 멱영이다. 따라서 $\mathfrak h$ 는 몫공간 $\mathfrak g/\mathfrak h$ 에 멱영 사상으로 작용한다.
2. 귀납 가정으로 $\lbrack\mathfrak h,y\rbrack\subset\mathfrak h$ 인 $y\notin\mathfrak h$ 가 있다. 기초체를 $F$ 라 하면 $\mathfrak h+Fy$ 가 Lie 대수이므로 극대성에서 $\mathfrak g=\mathfrak h+Fy$ 이고 $\mathfrak h$ 는 아이디얼이다.
3. 귀납 가정으로 $W=\lbrace v\in V:\mathfrak hv=0\rbrace$ 는 $0$ 이 아니다. $h\in\mathfrak h$ 와 $v\in W$ 에 대해 $h(yv)=y(hv)+\lbrack h,y\rbrack v=0$ 이므로 $y$ 는 $W$ 를 $W$ 로 보낸다.
4. 멱영인 $y$ 는 $W$ 에서 $yv=0$ 인 $v\ne0$ 을 가지고, 이 $v$ 를 $\mathfrak g$ 전체가 $0$ 으로 보낸다.

## 엄격 상삼각 꼴

정리의 조건에서 $V$ 의 기저를 골라 모든 $x\in\mathfrak g$ 를 엄격 상삼각행렬로 만들 수 있다. 공통으로 $0$ 이 되는 $v\_1$ 을 잡고 $V/Fv\_1$ 에서 정리를 다시 쓰는 일을 차원만큼 되풀이하면 기저가 나온다.

## 추상적 꼴

유한차원 Lie 대수 $\mathfrak g$ 가 멱영인 것과 모든 원소가 ad-멱영인 것은 동치다. 모든 원소가 ad-멱영이면 정리를 $\mathrm{ad}\thinspace\mathfrak g\subset\mathfrak{gl}(\mathfrak g)$ 에 써서 $\mathrm{ad}\thinspace\mathfrak g$ 를 엄격 상삼각으로 만든다. 그러면 $\mathrm{ad}\thinspace\mathfrak g$ 가 멱영이고, $\mathfrak g$ 를 중심으로 나눈 몫이 $\mathrm{ad}\thinspace\mathfrak g$ 와 같으므로 $\mathfrak g$ 도 멱영이다.

## 멱영 Lie 대수의 성질

- $0$ 이 아닌 멱영 Lie 대수는 $0$ 이 아닌 중심을 가진다. 정리가 주는 공통 벡터 $v$ 를 $\mathrm{ad}\thinspace\mathfrak g$ 에 대해 잡으면 $\lbrack\mathfrak g,v\rbrack=0$ 이다.
- 멱영 Lie 대수의 Killing 형식은 $0$ 이다. 모든 $\mathrm{ad}\thinspace x$ 가 한 기저에서 엄격 상삼각이므로 $\mathrm{ad}\thinspace x\thinspace\mathrm{ad}\thinspace y$ 도 엄격 상삼각이고 대각합이 $0$ 이다.

## 가해 Lie 대수의 판본

복소수 위에서 가해 Lie 대수 $\mathfrak g\subset\mathfrak{gl}(V)$ 는 공통 고유벡터를 가지고, 한 기저에서 모든 원소가 상삼각행렬이 된다. 이것이 [Lie 정리](lies-theorem.md)다.[^1] Engel 정리는 대각성분이 모두 $0$ 인 경우이고 체에 대한 조건이 없다.

[^1]: James E. Humphreys, *Introduction to Lie Algebras and Representation Theory*, Graduate Texts in Mathematics 9, Springer, 1972. Engel 정리는 3.3 절, Lie 정리는 4.1 절이다.

# 활용

- Heisenberg 대수. $E\_{12},E\_{13},E\_{23}$ 이 생성하는 Lie 대수는 $\lbrack E\_{12},E\_{23}\rbrack=E\_{13}$ 이고 $E\_{13}$ 이 중심인 3차원 멱영 Lie 대수다. 지수사상으로 얻는 군이 [Heisenberg 군](heisenberg-group.md)이고, 멱영이므로 [Baker–Campbell–Hausdorff 공식](baker-campbell-hausdorff.md)이 유한 항에서 끝난다. 이 군에서는 $\exp X\exp Y=\exp(X+Y+\frac12\lbrack X,Y\rbrack)$ 이다.
- [Cartan 부분대수](cartan-subalgebras.md). 반단순 Lie 대수의 구조론에서 Cartan 부분대수는 멱영이고 자기 정규화인 부분대수다. 정칙 원소의 $\mathrm{ad}$ 에 대한 일반화 고유공간이 이 조건을 만족한다는 증명에 Engel 정리를 쓴다.
# 연관 문서

## 선수지식

- [Lie 대수](lie-algebras.md)

## 더 알아보기

- [Lie 정리](lies-theorem.md)
- [Cartan 부분대수](cartan-subalgebras.md)

#algebra #linear_algebra
