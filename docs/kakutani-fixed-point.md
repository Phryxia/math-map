# Kakutani 고정점 정리

# 개요

**Kakutani 고정점 정리(Kakutani fixed-point theorem)** 는 각 점에 점 하나가 아니라 집합을 대응시키는 사상에서도 대응하는 집합에 자기 자신이 드는 점이 있다는 정리다. 동전 맞추기에서 상대가 앞면을 낼 확률이 $1/2$ 이면 내 최적의 앞면 확률은 $0$ 부터 $1$ 까지 전부여서, 최적반응을 함수로 적으면 그 점에서 값이 $0$ 에서 $1$ 로 뛴다. 최적반응을 집합 그대로 두면 그래프가 닫힌 집합이 되고, 이 정리로 두 사람이 서로에 대한 최적반응을 고르는 균형이 존재함을 증명한다.

# 직관

두 사람이 동전 맞추기를 한다. 각자 앞면을 낼 확률 $p$ 와 $q$ 를 고르고, 같은 면이면 첫째가 이기고 다른 면이면 둘째가 이긴다. 첫째의 이득은 $q$ 가 $1/2$ 보다 크면 $p=1$ 에서, 작으면 $p=0$ 에서 최대이고, $q=1/2$ 이면 어떤 $p$ 를 골라도 이득이 같아 최적인 $p$ 가 구간 $\lbrack 0,1\rbrack$ 전체다.

최적반응이 한 점이 아니라 집합이므로 상대의 확률에서 자기 최적반응으로 가는 대응을 함수로 쓸 수 없고, 하나만 골라 함수로 만들면 $q$ 가 $1/2$ 를 지날 때 값이 $0$ 에서 $1$ 로 튄다. [연속함수](continuity.md)의 고정점을 주는 [Brouwer 고정점 정리](brouwer-fixed-point.md)를 이 함수에는 적용할 수 없다.

값을 집합 그대로 두면 값이 튀던 곳이 메워진다. $q=1/2$ 에서 최적 $p$ 의 집합이 $\lbrack 0,1\rbrack$ 전체이므로 그래프가 끊기지 않고 닫힌 집합이 된다. 이 그래프 위에서 $p$ 가 자기 최적반응 집합에 드는 점을 찾으면 $p=q=1/2$ 이고, 그것이 균형이다.

# 정의

## 집합값 사상

$X$ 의 각 점에 $Y$ 의 부분집합을 대응시키는 $F\colon X\to 2^Y$ 를 **집합값 사상(set-valued map)** 이라 한다. 그 그래프는 다음 집합이다.

$$
\mathrm{Gr}(F)=\lbrace(x,y)\in X\times Y : y\in F(x)\rbrace
$$

$\mathrm{Gr}(F)$ 가 닫힌 집합이면 $F$ 가 **닫힌 그래프(closed graph)** 를 갖는다고 한다. $X,Y$ 가 [거리 공간](metric-spaces.md)이면 이 조건은 $x_n\to x$, $y_n\to y$, $y_n\in F(x_n)$ 이면 $y\in F(x)$ 라는 것과 같다.

- 동전 맞추기에서 첫째의 최적반응 $B(q)$ 는 $q\lt 1/2$ 이면 $\lbrace 0\rbrace$, $q=1/2$ 이면 $\lbrack 0,1\rbrack$, $q\gt 1/2$ 이면 $\lbrace 1\rbrace$ 인 집합값 사상이다. 그래프는 계단 모양의 세 선분을 이은 닫힌 집합이다.
- $q=1/2$ 일 때의 값을 $\lbrace 0\rbrace$ 으로 바꾸면 $(1/2,1)$ 이 그래프의 극한점이지만 그래프에 들지 않으므로 닫힌 그래프가 아니다.

## 고정점

$x\in F(x)$ 인 점 $x$ 를 $F$ 의 **고정점(fixed point)** 이라 한다. $F$ 의 값이 한 점 $f(x)$ 뿐이면 이 조건은 $f(x)=x$ 다.

- 다른 면을 내야 이기는 둘째의 최적반응 $C(p)$ 는 $p\lt 1/2$ 이면 $\lbrace 1\rbrace$, $p=1/2$ 이면 $\lbrack 0,1\rbrack$, $p\gt 1/2$ 이면 $\lbrace 0\rbrace$ 이다. $C$ 의 고정점은 $x=1/2$ 하나뿐이다. $x\lt 1/2$ 이면 $x\notin\lbrace 1\rbrace$ 이고, $x\gt 1/2$ 이면 $x\notin\lbrace 0\rbrace$ 이다.
- 첫째의 최적반응 $B$ 는 고정점이 $0$, $1/2$, $1$ 셋이다. 고정점의 개수는 사상마다 다르다.

# 성질

## 정리의 진술

$K\subset\mathbb R^n$ 이 비어 있지 않은 [콤팩트](compactness.md) 볼록집합이고 $F\colon K\to 2^K$ 가 모든 $x$ 에서 $F(x)$ 를 비어 있지 않은 볼록집합으로 주며 닫힌 그래프를 가지면 $F$ 는 고정점을 갖는다(Kakutani, 1941).

## Brouwer 정리로 증명하기

$K$ 의 삼각분할을 지름 $1/n$ 으로 잡고 각 꼭짓점 $v$ 에서 $F(v)$ 의 원소 $y_v$ 를 하나씩 고른다. 꼭짓점 값이 $y_v$ 인 조각별 아핀 사상 $f_n\colon K\to K$ 는 연속이고, 상이 $K$ 에 들어가는 것은 $K$ 의 [볼록성](convexity.md)에서 나온다. Brouwer 고정점 정리로 $f_n(x_n)=x_n$ 인 $x_n$ 이 있다.

$x_n$ 은 자기가 든 작은 단체의 꼭짓점 값들의 볼록결합이다. $K$ 가 콤팩트이므로 부분열을 지나 $x_n\to x^\ast$ 로 두면 그 꼭짓점들도 $x^\ast$ 로 가고, 대응하는 $y_v$ 들은 부분열을 지나 각각 수렴한다. 닫힌 그래프에서 극한들이 모두 $F(x^\ast)$ 에 들고, $F(x^\ast)$ 가 볼록이므로 그 볼록결합의 극한인 $x^\ast$ 도 $F(x^\ast)$ 에 든다.

## 세 조건

세 조건 가운데 하나를 빼면 결론이 깨진다. $K=\lbrack 0,1\rbrack$ 에서 $F(x)=\lbrace 1\rbrace$ ($x\lt 1/2$), $F(x)=\lbrace 0\rbrace$ ($x\ge 1/2$)는 값이 볼록이고 $K$ 도 콤팩트 볼록이지만 그래프가 $x=1/2$ 에서 끊겨 고정점이 없다. $x=1/2$ 의 값을 $\lbrace 0,1\rbrace$ 로 채우면 그래프는 닫히지만 값이 볼록이 아니고 여전히 고정점이 없다. 값을 $\lbrack 0,1\rbrack$ 로 채우면 두 조건이 모두 서고 $x=1/2$ 가 고정점이다.

## 무한차원 확장

$K$ 를 국소볼록 위상벡터공간(locally convex topological vector space)의 콤팩트 볼록집합으로 바꾼 것이 Ky Fan–Glicksberg 정리(Ky Fan–Glicksberg theorem)다. 값이 한 점인 경우가 [Schauder 고정점 정리](schauder-fixed-point.md)에 해당하며, 증명도 유한차원 근사로 같은 형태다.

# 활용

- [Nash 균형](nash-equilibrium.md): Nash 는 1950 년 이 정리로 혼합전략 균형의 존재를 증명했다. 각 참가자의 혼합전략 단체를 곱한 $K$ 위에서 $F(x)$ 를 참가자별 최적반응 집합의 곱으로 둔다. 이득이 확률에 대해 아핀이라 최적반응 집합이 볼록이고, 이득의 연속성이 닫힌 그래프를 준다. 고정점이 아무도 혼자 바꿔서 이득을 늘릴 수 없는 전략 조합이다.
- 일반균형(general equilibrium): 가격 단체 위에서 초과수요 대응에 정리를 적용하면 모든 시장이 청산되는 가격이 존재한다. 최적 선택이 여러 개인 소비자 문제에서는 수요가 집합이 되므로 집합값 판본이 필요하다.
- 미분포함식(differential inclusion): $x'(t)\in G(x(t))$ 꼴의 방정식에서 해의 존재를 Ky Fan–Glicksberg 정리로 얻는다.

# 연관 문서

## 선수지식

- [Brouwer 고정점 정리](brouwer-fixed-point.md)

## 더 알아보기

- [Nash 균형](nash-equilibrium.md)

#topology #optimization #analysis #theorem
