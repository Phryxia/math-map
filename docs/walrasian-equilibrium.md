# Walras 균형

# 개요

**Walras 균형(Walrasian equilibrium)** 은 사람들이 가진 물건을 서로 사고팔 때, 모두가 그 값에서 가장 원하는 만큼 사고팔아도 남는 물건도 모자라는 물건도 없게 하는 가격이다. A 는 사과 한 개, B 는 바나나 한 개를 가졌고 A 는 사과를, B 는 둘을 똑같이 좋아한다고 하자. 사과와 바나나를 몇 대 몇으로 바꿔야 두 사람이 원하는 거래가 서로 맞는지 묻는다.

Walras 균형은 가격마다 수요에서 가진 양을 뺀 초과수요를 계산하고, 그것이 $0$ 이 되는 가격을 고정점 정리로 찾는다. 처음 읽는 사람은 판매자가 따로 있는 특수한 경우인 [Fisher 시장](fisher-markets.md)부터 본다.

# 직관

A 는 사과를 $x$, 바나나를 $y$ 만큼 가지면 $x^{2/3}y^{1/3}$ 만큼 만족하고, B 는 $x^{1/2}y^{1/2}$ 만큼 만족한다. 이런 꼴의 효용을 가진 사람은 가진 재산의 일정한 몫을 각 물건에 쓴다. A 는 재산의 $2/3$ 를 사과에, B 는 반을 사과에 쓴다.

사과와 바나나의 값을 모두 $1$ 로 매기면 A 의 재산은 사과 한 개 값 $1$ 이다. A 는 사과 $2/3$ 개와 바나나 $1/3$ 개를 원하고, B 는 재산 $1$ 로 사과 $1/2$ 개와 바나나 $1/2$ 개를 원한다. 사과는 $7/6$ 개를 원하는데 한 개뿐이고, 바나나는 $5/6$ 개만 원하는데 한 개가 있다.

사과가 모자라니 사과 값을 올린다. 사과 값을 $3$, 바나나 값을 $2$ 로 하면 A 의 재산은 $3$ 이고 A 는 사과에 $2$, 바나나에 $1$ 을 써서 사과 $2/3$ 개와 바나나 $1/2$ 개를 원한다. B 의 재산은 $2$ 이고 사과 $1/3$ 개와 바나나 $1/2$ 개를 원한다.

이제 두 물건 모두 원하는 양의 합이 $1$ 이다. A 가 사과 $1/3$ 개를 바나나 $1/2$ 개와 바꾸면 두 사람이 원하는 대로 된다. 이 가격 $(3,2)$ 가 Walras 균형이고, 두 값을 같은 수로 곱한 $(6,4)$ 도 같은 균형이다.

# 정의

## 교환 경제

**교환 경제(exchange economy)** 는 사람 $i=1,\dots,n$ 과 물건 $j=1,\dots,m$, 사람마다의 부존량 $e_i\in\mathbb R^m_{\ge 0}$ 과 효용함수 $u_i:\mathbb R^m_{\ge 0}\to\mathbb R$ 로 정해진다. 부존량은 처음에 가진 물건의 양이다. 물건마다 적어도 한 사람이 양의 양을 가졌다고 둔다.

직관 절의 경제는 $n=m=2$, $e_A=(1,0)$, $e_B=(0,1)$, $u_A(x,y)=x^{2/3}y^{1/3}$, $u_B(x,y)=x^{1/2}y^{1/2}$ 이다.

## 수요 함수와 초과수요 함수

가격 $p\in\mathbb R^m_{\ge 0}$ 에서 사람 $i$ 의 재산은 $p\cdot e_i$ 이고, **수요(demand)** $x_i(p)$ 는 예산 $p\cdot x\le p\cdot e_i$ 안에서 $u_i$ 를 최대로 하는 묶음이다. **초과수요(excess demand)** 는 다음과 같다.

$$
z(p)=\sum_{i=1}^{n}\bigl(x_i(p)-e_i\bigr)
$$

직관 절에서 $p=(1,1)$ 이면 $z(p)=(1/6,-1/6)$ 이고, $p=(3,2)$ 이면 $z(p)=(0,0)$ 이다.

## Walras 균형

가격 $p^\ast$ 에서 $z(p^\ast)\le 0$ 이 성분마다 성립하고 $p^\ast_j\gt 0$ 인 물건에서는 $z_j(p^\ast)=0$ 이면, $p^\ast$ 와 배분 $x_1(p^\ast),\dots,x_n(p^\ast)$ 을 Walras 균형이라 한다. 직관 절의 $p^\ast=(3,2)$ 와 배분 $x_A=(2/3,1/2)$, $x_B=(1/3,1/2)$ 가 Walras 균형이다.

# 성질

## Walras 법칙과 동차성

효용이 각 물건에 대해 순증가이면 누구나 예산을 다 쓰므로 $p\cdot x_i(p)=p\cdot e_i$ 이고, 더하면 **Walras 법칙(Walras' law)** 이 나온다.

$$
p\cdot z(p)=0
$$

직관 절의 $p=(1,1)$ 에서 $1\cdot(1/6)+1\cdot(-1/6)=0$ 이다. 가격을 모두 같은 양수배 하면 예산 집합이 그대로이므로 $z(cp)=z(p)$ 다. 그래서 가격을 합이 $1$ 인 단체 위에서만 찾으면 된다. 물건이 둘이면 Walras 법칙 때문에 한 물건의 시장이 맞으면 다른 물건의 시장도 맞는다.

## 존재

정리(Arrow–Debreu, 1954). 효용이 연속이고 순증가이며 준오목이고 모든 부존량이 양이면 Walras 균형이 존재한다[^1].

증명의 요지는 $z$ 가 단체 $\Delta$ 전체에서 연속인 경우에 적는다. 다음 사상 $T:\Delta\to\Delta$ 는 초과수요가 양인 물건의 값을 올린다.

$$
T_j(p)=\frac{p_j+\max(z_j(p),0)}{1+\sum_k\max(z_k(p),0)}
$$

[Brouwer 고정점 정리](brouwer-fixed-point.md)가 고정점 $p^\ast$ 를 준다. 고정점에서 $T_j$ 의 분모에 든 합을 $s$ 라 하면 고정점 식은 $p^\ast_js=\max(z_j(p^\ast),0)$ 이다. 양변에 $z_j(p^\ast)$ 를 곱해 $j$ 에 대해 더하면 좌변은 Walras 법칙으로 $0$ 이고, 우변은 $\max(z_j(p^\ast),0)^2$ 들의 합이다. 그래서 모든 $j$ 에서 $\max(z_j(p^\ast),0)=0$ 이고, $z(p^\ast)\le 0$ 이다. 값이 $0$ 인 물건에서는 수요가 끝없이 커져 $z$ 가 단체의 경계에서 연속이 아니므로, 실제 증명은 경계 근처를 잘라 낸 단체에서 같은 논증을 하고 극한을 취한다.

## 후생 정리

**제1 후생 정리(first fundamental theorem of welfare economics)**. 효용이 순증가이면 Walras 균형 배분은 Pareto 최적이다. 곧 누구의 효용도 줄이지 않고 누군가의 효용을 늘리는 다른 배분이 없다.

증명의 요지. 그런 배분 $(y_i)$ 가 있으면, $x_i(p^\ast)$ 가 예산 안의 최선이므로 $y_i$ 는 예산 밖이거나 예산 경계에 있다. 순증가성 때문에 모두 $p^\ast\cdot y_i\ge p^\ast\cdot e_i$ 이고 효용이 늘어난 사람에서는 부등식이 순하다. 더하면 다음이 나온다.

$$
p^\ast\cdot\sum_iy_i\gt p^\ast\cdot\sum_ie_i
$$

배분은 가진 것보다 많이 나눌 수 없으므로 모순이다.

**제2 후생 정리(second fundamental theorem of welfare economics)**. 효용이 연속이고 순증가이며 준오목이면, 모든 Pareto 최적 배분은 부존량을 적절히 다시 나눈 교환 경제의 Walras 균형 배분이다. 증명은 더 좋은 묶음들의 합집합과 그 배분을 [Hahn–Banach 정리](hahn-banach-theorem.md)의 유한차원 꼴인 초평면 분리 정리(hyperplane separation theorem)로 가르고, 가르는 초평면의 법선을 가격으로 쓴다.

## 유일성과 안정성

균형은 하나가 아닐 수 있다. 한 물건의 값이 오를 때 다른 모든 물건의 초과수요가 늘면 **총대체재(gross substitutes)** 라 한다. 초과수요가 총대체재 성질을 가지면 정규화한 균형 가격은 하나이고, 초과수요에 비례해 값을 바꾸는 조정 $\dot p=z(p)$ 가 그 균형으로 수렴한다[^2]. 직관 절의 효용 꼴인 Cobb–Douglas 효용(Cobb–Douglas utility)의 교환 경제에서는 한 물건의 값이 오를 때 다른 물건의 초과수요가 줄지 않는다.

이 성질이 없으면 조정이 균형으로 가지 않을 수 있다. Scarf 는 세 사람, 세 물건의 경제에서 균형이 하나뿐인데도 $\dot p=z(p)$ 의 해가 균형 둘레를 끝없이 도는 예를 들었다[^3].

## Fisher 시장과 견주기

Fisher 시장은 예산만 가진 사는 사람들과 물건만 가지고 돈만 원하는 판매자 한 명으로 된 교환 경제다. Fisher 시장의 균형은 볼록 계획으로 구해지지만, 일반 교환 경제의 균형에는 그런 계획이 없고 존재 증명도 고정점 정리에 기댄다.

# 활용

- 일반균형 이론(general equilibrium theory)의 기본 모형이다. 세금이나 관세가 모든 시장의 가격에 미치는 영향을 계산하는 계산 가능 일반균형 모형이 이 균형을 수치로 푼다.
- 제1 후생 정리는 시장 배분이 Pareto 최적이라는 주장의 근거이고, 제2 후생 정리는 재분배와 시장 거래를 나눠 정책을 설계하는 근거다.
- 같은 예산을 나눠 준 뒤 시장 균형으로 배분하는 공정 분배는 Fisher 시장 문서의 같은 소득의 경쟁 균형이다.
- 존재 증명은 [Nash 균형](nash-equilibrium.md)의 존재 증명과 같은 고정점 논증이고, Arrow 와 Debreu 는 시장을 가격을 고르는 가상의 참가자를 더한 게임으로 바꿔 증명했다.

[^1]: K. J. Arrow, G. Debreu, "Existence of an equilibrium for a competitive economy", *Econometrica* 22 (1954), 265–290.
[^2]: K. J. Arrow, H. D. Block, L. Hurwicz, "On the stability of the competitive equilibrium, II", *Econometrica* 27 (1959), 82–109.
[^3]: H. Scarf, "Some examples of global instability of the competitive equilibrium", *International Economic Review* 1 (1960), 157–172.

# 연관 문서

## 선수지식

- [Fisher 시장](fisher-markets.md)
- [Brouwer 고정점 정리](brouwer-fixed-point.md)

## 더 알아보기

- [Debreu–Scarf 정리](debreu-scarf-theorem.md)

#optimization #topology #analysis
