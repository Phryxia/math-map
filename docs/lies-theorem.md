# Lie 정리

# 개요

**Lie 정리(Lie's theorem)** 는 복소 행렬들이 교환자에 대해 닫혀 있고 교환자를 거듭 취하면 결국 $0$ 이 되면, 기저를 잘 골라 그 행렬들을 한꺼번에 상삼각행렬로 만들 수 있다는 정리다. 행렬 하나는 복소수 위에서 언제나 상삼각으로 만들 수 있지만, 두 행렬은 공통 고유벡터가 없으면 함께 상삼각이 되지 않는다. Lie 정리는 교환자를 거듭 취해 $0$ 에 닿는다는 조건, 곧 가해 조건 아래에서 공통 고유벡터를 찾고 그 벡터로 나눈 몫공간에서 같은 일을 되풀이해 기저를 만든다.

# 직관

$2\times2$ 복소 행렬에서 $x=E\_{11}$ 과 $y=E\_{12}$ 를 잡는다. 둘은 교환하지 않고 $\lbrack x,y\rbrack=xy-yx=E\_{12}$ 다. 두 행렬의 결합 전체에서 교환자는 모두 $E\_{12}$ 의 배수이고, $E\_{12}$ 의 배수끼리의 교환자는 $0$ 이다. 벡터 $e\_1$ 은 $xe\_1=e\_1$, $ye\_1=0$ 이므로 두 행렬의 공통 고유벡터이고, 기저 $e\_1,e\_2$ 에서 두 행렬은 상삼각이다.

이번에는 $E\_{12}$, $E\_{21}$, $E\_{11}-E\_{22}$ 의 결합 전체를 본다. $\lbrack E\_{12},E\_{21}\rbrack=E\_{11}-E\_{22}$ 이고 교환자를 거듭 취해도 세 행렬이 다시 나와 $0$ 에 닿지 않는다. $E\_{12}$ 의 고유벡터는 $e\_1$ 의 배수뿐이고 $E\_{21}$ 의 고유벡터는 $e\_2$ 의 배수뿐이라 공통 고유벡터가 없다.

첫 예에서 고윳값은 $x$ 에 대해 $1$, $y$ 에 대해 $0$ 이고, 교환자 $E\_{12}$ 에 대해서는 $0$ 이다. 공통 고유벡터가 있으면 교환자의 고윳값은 언제나 $0$ 이어야 한다는 것이 증명의 중심이고, 교환자를 거듭 취해 $0$ 에 닿는다는 조건이 이 계산을 귀납법으로 이어 준다.

# 정의

## 가해 Lie 대수와 무게

[Lie 대수](lie-algebras.md) $\mathfrak g$ 가 유도열 $\mathfrak g^{(k+1)}=\lbrack\mathfrak g^{(k)},\mathfrak g^{(k)}\rbrack$ 에서 어떤 $k$ 에 대해 $\mathfrak g^{(k)}=0$ 이면 가해다. 직관 절의 첫 예는 $\mathfrak g^{(1)}$ 이 $E\_{12}$ 의 배수 전체이고 $\mathfrak g^{(2)}=0$ 이므로 가해다.

$\mathfrak g\subset\mathfrak{gl}(V)$ 와 $v\ne0$ 이 모든 $x\in\mathfrak g$ 에 대해 $xv=\lambda(x)v$ 를 만족하면, 선형함수 $\lambda:\mathfrak g\to\mathbb C$ 를 $v$ 의 **무게(weight)** 라 한다. 첫 예에서 $e\_1$ 의 무게는 $\lambda(ax+by)=a$ 다.

## Lie 정리

$V\ne0$ 이 유한차원 복소 벡터 공간이고 $\mathfrak g\subset\mathfrak{gl}(V)$ 가 가해 Lie 대수이면, $\mathfrak g$ 의 모든 원소의 공통 고유벡터 $v\ne0$ 이 존재한다.[^1]

첫 예는 가해이고 $v=e\_1$ 이다. 둘째 예는 가해가 아니고 공통 고유벡터가 없다.

# 성질

## 증명의 요지

$\mathfrak g$ 의 차원에 대한 귀납법이다.

1. $\mathfrak g$ 가 가해이면 $\lbrack\mathfrak g,\mathfrak g\rbrack\ne\mathfrak g$ 다. $\lbrack\mathfrak g,\mathfrak g\rbrack$ 를 포함하는 부분공간은 모두 아이디얼이므로 여차원 $1$ 인 아이디얼 $\mathfrak h$ 를 잡아 $\mathfrak g=\mathfrak h+\mathbb Cz$ 로 쓴다.
2. 귀납 가정으로 $\mathfrak h$ 에 공통 고유벡터가 있다. 그 무게를 $\lambda$ 라 하고 $W=\lbrace v:hv=\lambda(h)v\ \text{for all}\ h\in\mathfrak h\rbrace$ 로 둔다.
3. $x\in\mathfrak g$, $h\in\mathfrak h$ 에 대해 $\lambda(\lbrack x,h\rbrack)=0$ 이다. $w\in W$ 에서 $w,xw,x^2w,\dots$ 가 생성하는 공간 $U$ 위에서 $h$ 는 대각성분이 모두 $\lambda(h)$ 인 상삼각행렬로 작용한다. $\lbrack x,h\rbrack$ 는 $U$ 위의 교환자라 대각합이 $0$ 이므로 $(\dim U)\thinspace\lambda(\lbrack x,h\rbrack)=0$ 이다.
4. 3 으로 $h(xw)=x(hw)-\lbrack x,h\rbrack w=\lambda(h)xw$ 이므로 $z$ 는 $W$ 를 $W$ 로 보낸다. 복소수 위에서 $z$ 는 $W$ 안에 고유벡터를 가지고, 그것이 $\mathfrak g$ 전체의 공통 고유벡터다.

## 상삼각 꼴

정리의 조건에서 $V$ 의 기저를 골라 모든 $x\in\mathfrak g$ 를 상삼각행렬로 만들 수 있다. 공통 고유벡터 $v\_1$ 을 잡고 $V/\mathbb Cv\_1$ 에서 정리를 다시 쓰는 일을 차원만큼 되풀이한다.

## 가해와 멱영

이 기저에서 교환자는 대각성분이 $0$ 이므로 $\lbrack\mathfrak g,\mathfrak g\rbrack$ 의 원소는 엄격 상삼각이다. 딸림표현에 이것을 쓰고 [Engel 정리](engel-theorem.md)를 쓰면, 복소 Lie 대수 $\mathfrak g$ 가 가해인 것과 $\lbrack\mathfrak g,\mathfrak g\rbrack$ 가 멱영인 것이 동치다.

## 기약표현

가해 복소 Lie 대수의 유한차원 기약표현은 모두 $1$ 차원이다. 공통 고유벡터가 생성하는 직선이 부분표현이므로, 기약표현에서는 그 직선이 전체다.

## 실수와 양의 표수의 반례

- 실수 위에서는 성립하지 않는다. 회전 생성원 $E\_{21}-E\_{12}$ 하나가 생성하는 $1$ 차원 Lie 대수는 가환이라 가해이지만 실수 고유벡터가 없다.
- 표수 $p$ 인 체 위에서도 성립하지 않는다. $p$ 차원 공간에서 $x$ 를 $e\_i\mapsto e\_{i+1}$ (첨자는 $p$ 로 나눈 나머지), $y$ 를 대각행렬 $\mathrm{diag}(0,1,\dots,p-1)$ 로 두면 $\lbrack y,x\rbrack=x$ 라 가해이지만, $y$ 의 고유벡터 $e\_i$ 를 $x$ 가 다른 $e\_{i+1}$ 로 보내므로 공통 고유벡터가 없다. 증명의 3 단계에서 $\dim U$ 로 나누는 자리가 이 경우 막힌다.

[^1]: James E. Humphreys, *Introduction to Lie Algebras and Representation Theory*, Graduate Texts in Mathematics 9, Springer, 1972, 4 장.

# 활용

- Cartan 판정법. [Lie 대수](lie-algebras.md)의 Cartan 판정법에서 가해이면 $\kappa(\mathfrak g,\lbrack\mathfrak g,\mathfrak g\rbrack)=0$ 인 쪽은, 딸림표현을 상삼각으로 만든 기저에서 $\mathrm{ad}\thinspace x\thinspace\mathrm{ad}\thinspace y$ 가 엄격 상삼각이 되어 대각합이 $0$ 인 것으로 증명된다.
- Borel 부분대수와 최고무게. [최고무게 가군](highest-weight-modules.md)에서 Borel 부분대수는 가해이므로, 유한차원 표현에서 Borel 부분대수의 공통 고유벡터가 존재하고 그것이 최고무게 벡터다.
- 대수군의 판본. 연결 가해 선형 대수군도 한 기저에서 모두 상삼각이 된다는 Lie–Kolchin 정리(Lie–Kolchin theorem)는 이 정리의 군 판본이다.

# 연관 문서

## 선수지식

- [Engel 정리](engel-theorem.md)

## 더 알아보기

아직 연결한 문서가 없다.

#algebra #linear_algebra
