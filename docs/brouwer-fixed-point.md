# Brouwer 고정점 정리

# 개요

**Brouwer 고정점 정리(Brouwer fixed-point theorem)** 는 닫힌 공에서 자기 자신으로 가는 연속사상이 항상 $f(x)=x$ 인 점을 갖는다는 정리다. 어느 나라의 지도를 찢지 않고 구겨서 그 나라 땅 안에 내려놓을 때, 자기가 가리키는 땅 바로 위에 놓인 지도 위의 점이 있는지 묻는 문제가 이 꼴이다. 증명은 고정점이 없다고 가정해 공을 그 경계로 누르는 연속사상을 만들고, 그런 사상이 없음을 [단체 호몰로지](homology.md)로 보인다.

# 직관

구간 $\lbrack 0,1\rbrack$ 에서 자기 자신으로 가는 [연속함수](continuity.md) $f$ 를 잡고 $f(x)=x$ 인 점을 찾는다. $g(x)=f(x)-x$ 로 두면 $f$ 의 값이 $\lbrack 0,1\rbrack$ 안에 있으므로 $g(0)=f(0)\ge 0$ 이고 $g(1)=f(1)-1\le 0$ 이다. $g$ 가 연속이므로 [중간값 정리](intermediate-value-theorem.md)로 $g(c)=0$ 인 $c$ 가 있고, 그 점이 $f(c)=c$ 를 만족한다.

원판 $D^2$ 에서 같은 계산을 한다. $g(x)=f(x)-x$ 는 이제 평면의 벡터이고 양수도 음수도 아니다. 경계에서 $g$ 가 원판 안쪽을 향한다는 것은 $f$ 의 값이 원판 안에 있다는 데서 나오지만, 부호를 비교할 것이 없으니 중간값 정리를 적용할 자리가 없다. 이 방법으로는 고정점이 나오지 않는다.

# 정의

## 고정점

$f\colon X\to X$ 에 대해 $f(x)=x$ 인 $x\in X$ 를 **고정점(fixed point)** 이라 한다. 위상공간 $X$ 가 **고정점 성질(fixed point property)** 을 갖는다는 것은 $X$ 에서 $X$ 로 가는 모든 연속사상이 고정점을 갖는다는 뜻이다. $\lbrack 0,1\rbrack$ 위의 $f(x)=x^2$ 은 고정점 $0$, $1$ 을 갖고, 직관의 계산으로 $\lbrack 0,1\rbrack$ 은 고정점 성질을 갖는다. $\mathbb R$ 은 $x\mapsto x+1$ 이 고정점을 갖지 않으므로 고정점 성질을 갖지 않는다.

## 수축

$A\subset X$ 에 대해 연속사상 $r\colon X\to A$ 가 모든 $a\in A$ 에서 $r(a)=a$ 이면 $r$ 를 $A$ 로의 **수축(retraction)** 이라 하고 $A$ 를 $X$ 의 수축핵(retract)이라 한다. 원판 $D^2$ 의 모든 점을 원점으로 보내는 사상은 한 점 $\lbrace 0\rbrace$ 으로의 수축이고, $\lbrack 0,1\rbrack$ 을 $\lbrace 0,1\rbrace$ 로 보내는 연속인 수축은 연결성 때문에 없다. 포함사상을 $i\colon A\hookrightarrow X$ 라 하면 수축의 조건은 $r\circ i=\mathrm{id}\_A$ 다.

## 정리의 진술

$D^n=\lbrace x\in\mathbb R^n:\Vert x\Vert\le 1\rbrace$ 이라 하자.

> **정리 (Brouwer, 1911).** 연속사상 $f\colon D^n\to D^n$ 은 고정점을 갖는다.

$\mathbb R^n$ 의 공이 아닌 집합에도 같은 결론이 성립한다.

> **따름정리.** 비어 있지 않은 콤팩트 볼록집합 $K\subset\mathbb R^n$ 은 고정점 성질을 갖는다.

# 성질

## 수축의 부재

> **정리.** $n\ge 1$ 에서 $D^n$ 을 경계 구면 $S^{n-1}$ 로 보내는 수축은 없다.

증명은 호몰로지 [함자](functors.md)로 옮기는 것이다. $r\circ i=\mathrm{id}$ 에 $H_{n-1}$ 을 적용하면 준동형의 합성

$$
H_{n-1}(S^{n-1})\xrightarrow{i_\ast}H_{n-1}(D^n)\xrightarrow{r_\ast}H_{n-1}(S^{n-1})
$$

이 항등사상이 된다. $n\ge 2$ 에서 $H_{n-1}(S^{n-1})\cong\mathbb Z$ 이고 $H_{n-1}(D^n)=0$ 이므로 항등사상이 영군을 거쳐 분해되어 모순이다. $n=1$ 에서는 $H_0$ 대신 [연결성](connectedness.md)을 쓴다. $D^1$ 은 연결이고 $S^0$ 은 두 점이므로 전사인 연속사상이 없다.

$n=2$ 에서는 호몰로지 대신 [기본군](fundamental-group.md)을 쓸 수 있다. $\pi_1(S^1)\cong\mathbb Z$ 이고 $\pi_1(D^2)=0$ 이라 같은 논법이 성립한다.

## 수축의 존재

> **정리.** $f\colon D^n\to D^n$ 이 고정점을 갖지 않으면 $D^n$ 에서 $S^{n-1}$ 로의 수축이 존재한다.

$f(x)\ne x$ 인 각 $x$ 에서 $r(x)$ 를 $f(x)$ 에서 $x$ 방향으로 나가는 반직선이 $S^{n-1}$ 과 만나는 점으로 정한다. $r(x)=x+t(x)\thinspace(x-f(x))$ 꼴이고 $t(x)\ge 0$ 은 $\Vert r(x)\Vert=1$ 을 푸는 이차방정식의 근이라 $x$ 와 $f(x)$ 의 연속함수다. $x\in S^{n-1}$ 이면 $t(x)=0$ 이므로 $r(x)=x$ 다. 앞 정리와 합치면 Brouwer 정리가 나온다.

## 볼록집합 확장

비어 있지 않은 콤팩트 볼록집합 $K\subset\mathbb R^n$ 을 담는 공 $D$ 를 잡는다. $K$ 로의 최근접점 사상 $p\colon D\to K$ 는 [볼록성](convexity.md) 때문에 잘 정의되고 $\Vert p(x)-p(y)\Vert\le\Vert x-y\Vert$ 를 만족해 연속이다. $f\colon K\to K$ 가 연속이면 $f\circ p\colon D\to D$ 가 연속이고 고정점 $x$ 를 갖는다. 그 값이 $K$ 안에 있으므로 $p(x)=x$ 이고 $f(x)=x$ 다.

## 구성 불가능성

정리는 고정점의 존재만 주고 위치를 주지 않는다. 증명이 귀류법이라 고정점을 계산하는 절차가 나오지 않으며, [직관주의](intuitionism.md) 수학에서는 이 형태의 진술을 증명하지 않는다. 계산으로 고정점을 좇으려면 [Sperner 보조정리](sperner-lemma.md)를 쓴 조합적 증명을 알고리즘으로 옮긴다. 단체를 잘게 쪼개고 꼭짓점마다 좌표가 줄어드는 방향의 이름을 붙이면 모든 이름이 한 번씩 나타나는 작은 단체가 홀수 개 있고, 쪼갬을 가늘게 하며 그런 단체를 따라가면 고정점에 수렴하는 점열을 얻는다.

## 다른 고정점 정리와의 관계

[Banach 고정점 정리](banach-fixed-point.md)는 완비 거리공간에서 축약사상에 고정점이 유일하게 있음을 주고 반복으로 그 점을 준다. 대신 축약이라는 조건이 필요하다. Brouwer 정리는 연속성만 요구하는 대신 정의역을 콤팩트 볼록으로 제한하고 유일성도 구성도 주지 않는다. 무한차원에서는 닫힌 단위공이 콤팩트가 아니어서 Brouwer 정리가 그대로 성립하지 않고, 상이 콤팩트라는 조건을 더한 [Schauder 고정점 정리](schauder-fixed-point.md)가 대신한다.

# 활용

- **게임의 균형.** Nash 는 혼합전략들이 이루는 콤팩트 볼록집합 위에서 최적반응을 주는 사상을 만들고 그 고정점이 균형임을 보였다. 최적반응이 집합값이므로 실제로 쓰는 것은 집합값 사상으로 확장한 [Kakutani 고정점 정리](kakutani-fixed-point.md)다.
- **[Perron–Frobenius 정리](perron-frobenius.md).** 양행렬 $A$ 에 대해 단체 $\Delta$ 위의 사상 $x\mapsto Ax/\Vert Ax\Vert\_1$ 에 정리를 적용하면 고정점이 양의 고유벡터다.
- **미분방정식의 해.** [Peano 존재정리](peano-existence-theorem.md)의 증명은 적분작용소의 고정점을 찾는 것이고, 그 작용소가 정의된 함수공간이 무한차원이므로 Schauder 판본을 쓴다.
- **경제의 일반균형.** 초과수요가 0 이 되는 가격을 찾는 문제를 가격 단체 위의 연속사상의 고정점 문제로 바꾼다.

# 연관 문서

## 선수지식

- [단체 호몰로지](homology.md)
- [기본군](fundamental-group.md)

## 더 알아보기

### 조합적 판본

- [Sperner 보조정리](sperner-lemma.md)
- [Hex 게임](hex-game.md)

### 일반화

- [Borsuk–Ulam 정리](borsuk-ulam.md)
- [Schauder 고정점 정리](schauder-fixed-point.md)
- [Kakutani 고정점 정리](kakutani-fixed-point.md)
- [Lefschetz 고정점 정리](lefschetz-fixed-point.md)

### 응용

- [Walras 균형](walrasian-equilibrium.md)

#topology #algebraic_topology #analysis #theorem
