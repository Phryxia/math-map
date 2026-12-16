# Szemerédi–Trotter 정리

# 개요

**Szemerédi–Trotter 정리(Szemerédi–Trotter theorem)** 는 평면의 점 $n$ 개와 직선 $m$ 개에서 점이 직선 위에 놓이는 경우의 수가 많아야 $O(n^{2/3}m^{2/3}+n+m)$ 이라는 정리다. 점 $n$ 개와 직선 $n$ 개에서 이 수를 셀 때, 두 직선이 한 점에서만 만난다는 것만 쓰면 $n^{3/2}$ 정도의 상한밖에 얻지 못한다. Szemerédi–Trotter 정리는 실평면에서 점과 직선이 [평면 그래프](planar-graphs.md)를 이룬다는 기하를 써서 상한을 $n^{4/3}$ 정도로 낮추고, 격자 구성으로 이 값이 최선임을 보인다.

# 직관

평면에 점 $n$ 개와 직선 $n$ 개를 놓고 점이 직선 위에 있는 쌍의 개수를 센다. 점을 한쪽에, 직선을 다른 쪽에 두고 접촉마다 변을 그으면 이분 그래프가 생기고, 두 직선은 한 점에서만 만나므로 이 그래프에는 $K_{2,2}$ 가 없다. $K_{2,2}$ 가 없는 이분 그래프의 변 개수는 [Zarankiewicz 문제](zarankiewicz-problem.md)의 Kővári–Sós–Turán 상한(Kővári–Sós–Turán bound)으로 $O(n^{3/2})$ 이고, 위수 $q$ 의 [유한 사영평면](finite-projective-planes.md)에서 점 $q^2+q+1$ 개와 직선 같은 수가 그 규모의 접촉을 만든다. 사영평면의 배치는 실평면에 그려지지 않으므로, 이분 그래프만 보는 논법은 실평면에서 느슨하다.

직선 위의 접촉점들을 그 직선을 따라 이웃끼리 이어 본다. 직선 하나에 접촉점이 $k$ 개면 변이 $k-1$ 개 생기므로 전체 변은 쌍의 개수에서 직선 개수를 뺀 만큼이다. 이 변들은 직선 위에 놓여 있어 두 변의 교차는 직선 두 개가 만나는 점에서만 생기고, 그런 점은 직선 쌍의 개수보다 많지 않다. 교차가 적은 그래프는 변이 많을 수 없으므로 쌍의 개수가 제한된다.

# 정의

$P$ 를 평면의 유한 점집합, $L$ 을 유한 직선집합이라 한다. **접촉수(number of incidences)** 는 점 $p$ 가 직선 $\ell$ 위에 있는 쌍 $(p,\ell)$ 의 개수이고, 다음 식이다.

$$
I(P,L)=\vert\lbrace (p,\ell)\in P\times L:p\in\ell\rbrace\vert
$$

$n=\vert P\vert$, $m=\vert L\vert$ 로 쓴다. $P=\lbrace 0,1,2\rbrace^2$ 의 점 $9$ 개와, 가로줄 $3$ 개, 세로줄 $3$ 개, 대각선 $2$ 개로 된 $L$ 에서는 직선마다 점이 $3$ 개씩 있어 $I(P,L)=24$ 다.

# 성질

## 정리

E. Szemerédi 와 W. T. Trotter 는 $I(P,L)=O\big(m^{2/3}n^{2/3}+m+n\big)$ 임을 증명했다[^1].

$m=n$ 일 때 주항은 $n^{4/3}$ 이고, Kővári–Sós–Turán 이 주는 $n^{3/2}$ 보다 작다.

## 교차수 부등식을 쓰는 증명

그래프 $G$ 를 만든다. 정점은 $P$ 의 점이고, 같은 직선 위에서 이웃한 두 접촉점을 변으로 잇는다. 직선 하나가 접촉점 $k$ 개를 담으면 변을 $k-1$ 개 주므로 다음 부등식이 성립한다.

$$
\vert E(G)\vert\ge I(P,L)-m
$$

변은 모두 직선의 조각이므로 두 변이 교차하는 점은 직선 두 개의 교점이고, 직선 쌍마다 그런 점이 한 개 이하다. 따라서 $G$ 를 평면에 이렇게 그렸을 때 교차수가 $\binom m2$ 를 넘지 않는다.

[교차수 부등식](crossing-number-inequality.md)은 $\vert E\vert\ge4\vert V\vert$ 인 그래프에서 다음 부등식을 준다[^2].

$$
\mathrm{cr}(G)\ge\frac{\vert E\vert^3}{64\thinspace\vert V\vert^2}
$$

두 부등식을 합치면 $(I-m)^3\le32\thinspace n^2m^2$ 이고, 정리의 주항이 나온다. $\vert E\vert\lt 4\vert V\vert$ 인 경우가 $m$ 과 $n$ 항이다.

## 하한의 구성

정수 격자의 직사각형 $\lbrack k\rbrack\times\lbrack 4k^2\rbrack$ 을 점집합으로 잡고, 기울기와 절편이 작은 정수인 직선을 직선집합으로 잡으면 각 직선이 점을 $k$ 개 정도 담는다. 개수를 맞추면 접촉수가 $\Theta(m^{2/3}n^{2/3})$ 이 된다[^1]. 그러므로 정리의 지수는 내려가지 않는다.

## 이분 그래프 상한과 견주기

두 상한은 실현 가능성에서 갈린다. Kővári–Sós–Turán 은 $K_{2,2}$ 를 금지한 이분 그래프 전체를 다루므로 사영평면의 접촉 구조까지 허용한다. Szemerédi–Trotter 는 직선이 평면에 놓였다는 조건을 쓰고, 그 조건이 사영평면의 배치를 배제한다.

같은 논증이 직선 대신 곡선에도 적용된다. 두 곡선이 만나는 점의 개수가 상수로 유계이고 두 점을 지나는 곡선이 상수 개면 같은 꼴의 상한이 성립한다.

# 활용

- **단위 거리 문제.** 평면의 점 $n$ 개에서 거리가 $1$ 인 쌍의 개수를 센다. 각 점을 중심으로 반지름 $1$ 인 원을 그리면 점과 원의 접촉 문제가 되고, 곡선 판본의 상한이 $O(n^{4/3})$ 을 준다.
- **[합-곱 문제](sum-product-problem.md).** 유한 집합 $A$ 에 대해 $A+A$ 와 $A\cdot A$ 가 함께 작을 수 없다는 진술을 접촉 문제로 옮긴다. 점집합을 $(A+A)\times(A\cdot A)$ 로, 직선을 $y=a(x-b)$ 꼴로 잡으면 접촉수의 하한이 나오고 정리의 상한과 맞물려 크기의 하한이 나온다.
- **극단 그래프 이론의 기하적 제약.** 금지 부분그래프 문제의 하한 구성은 흔히 [유한체](finite-fields.md) 위의 대수적 배치를 쓴다. 이 정리는 그런 배치가 실평면에 실현되지 않는 경우를 가려내므로, 조합적 상한과 기하적 상한을 구별해야 하는 경우를 알려 준다.

[^1]: E. Szemerédi, W. T. Trotter, *Extremal problems in discrete geometry*, Combinatorica **3** (1983), 381–392. 정리와 하한 구성.

[^2]: 교차수 부등식은 F. T. Leighton 과 M. Ajtai 등이 독립으로 얻었다. 상수 1/64 를 포함한 서술은 J. Matoušek, *Lectures on Discrete Geometry* (2002), 4.3 절.

# 연관 문서

## 선수지식

- [교차수 부등식](crossing-number-inequality.md)
- [Zarankiewicz 문제](zarankiewicz-problem.md)

## 더 알아보기

- [합-곱 문제](sum-product-problem.md)

#combinatorics #graph_theory #topology
