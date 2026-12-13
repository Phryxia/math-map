# Root 매장

# 개요

**Root 매장(Root embedding)** 은 [Brown 운동](brownian-motion.md)의 시각과 위치를 함께 보고, 그 쌍이 미리 정한 영역에 처음 들어갈 때 멈추어 멈춘 위치의 분포를 원하는 분포로 만드는 [Skorokhod 매장](skorokhod-embedding.md)이다. $0$ 에서 출발한 Brown 운동을 멈추어 위치가 $-1$, $0$, $1$ 에 확률 $1/3$ 씩 있게 하려면, 위치 $\pm 1$ 에 닿으면 바로 멈추고 위치 $0$ 에서는 어느 시각부터만 멈추게 할 수 있다. Root 매장은 위치마다 "이 시각 뒤에 여기 오면 멈춘다" 는 문턱 시각을 정하는 방법이고, 그렇게 얻은 멈춤 시각은 같은 분포를 주는 모든 멈춤 시각 가운데 분산이 가장 작다.

# 직관

평균이 $0$ 인 분포 $\mu=\tfrac13\delta_{-1}+\tfrac13\delta_0+\tfrac13\delta_1$ 을 Brown 운동 $B$ 의 멈춘 위치로 얻으려고 한다. 구간 $(-1,1)$ 을 벗어나는 순간 멈추면 위치는 $\pm 1$ 뿐이고 $0$ 에는 확률이 없다. 처음부터 $0$ 에서 멈추면 위치는 늘 $0$ 이다.

그 사이를 잇기 위해 시각 $t_0$ 를 정하고, $\pm 1$ 에 닿거나 $t_0$ 뒤에 $0$ 에 닿으면 멈춘다. $t_0=0$ 이면 위치는 늘 $0$ 이고, $t_0$ 가 커질수록 $t_0$ 전에 $\pm 1$ 에 닿는 경로가 늘어 $0$ 에서 멈출 확률이 연속적으로 줄어 $0$ 으로 간다. 그러므로 $0$ 에서 멈출 확률이 정확히 $1/3$ 인 $t_0$ 가 있고, 대칭성으로 $\pm 1$ 에서 멈출 확률은 $1/3$ 씩이다. 이때 평균 멈춤 시각은 $\mu$ 의 분산 $\tfrac13\cdot1+\tfrac13\cdot0+\tfrac13\cdot1=\tfrac23$ 이다. Skorokhod 매장 문서의 Wald 항등식이 어떤 매장에서든 평균 멈춤 시각을 분산으로 정하기 때문이다.

멈추는 시각과 위치의 쌍들은 위치 $\pm 1$ 의 모든 시각과 위치 $0$ 의 $t_0$ 이후의 시각을 모은 영역이다. 위치마다 그 영역은 어느 시각부터 끝까지이고, 이 꼴의 영역을 장벽이라 한다.

# 정의

## 장벽

$\lbrack 0,\infty\rbrack\times\lbrack -\infty,\infty\rbrack$ 의 닫힌 부분집합 $R$ 이 다음 두 조건을 만족하면 **장벽(barrier)** 이라 한다.

- $(t,x)\in R$ 이고 $s\ge t$ 이면 $(s,x)\in R$ 이다.
- 모든 $x$ 에서 $(\infty,x)\in R$ 이고, 모든 $t$ 에서 $(t,\pm\infty)\in R$ 이다.

첫째 조건으로 위치 $x$ 마다 문턱 시각 $r(x)=\inf\lbrace t:(t,x)\in R\rbrace$ 이 정해지고, $R$ 은 $\lbrace(t,x):t\ge r(x)\rbrace$ 다.

장벽 $R$ 의 **도달 시각(hitting time)** 은 다음이다.

$$
\tau_R=\inf\lbrace t\ge 0:(t,B_t)\in R\rbrace
$$

예. 직관 절의 영역은 $r(\pm 1)=0$, $r(0)=t_0$, $\vert x\vert\gt 1$ 에서 $r(x)=0$, 나머지 $x$ 에서 $r(x)=\infty$ 인 장벽이다.

## Root 매장

평균이 $0$ 이고 분산이 유한한 분포 $\mu$ 에 대해, $B_{\tau_R}\sim\mu$ 이고 $E\lbrack\tau_R\rbrack\lt\infty$ 인 장벽 $R$ 의 도달 시각 $\tau_R$ 을 $\mu$ 의 **Root 매장** 이라 한다. 덧붙인 무작위성 없이 Brown 운동의 경로만으로 정해지는 정지시간이다.

# 성질

## Root 정리

정리. 평균이 $0$ 이고 분산이 유한한 모든 분포 $\mu$ 에 대해 Root 매장이 존재하고, $E\lbrack\tau_R\rbrack=\int x^2\thinspace\mu(dx)$ 다[^1].

증명의 요지. 원자가 유한 개인 $\mu$ 에서는 원자의 위치마다 문턱 시각을 정하는 유한 차원 문제가 되고, 직관 절처럼 문턱 시각에 대한 연속성과 단조성으로 해를 얻는다. 일반 $\mu$ 는 이산 분포로 근사하고, 장벽들의 공간에 알맞은 거리를 주어 콤팩트하게 만든 뒤 수렴하는 부분열의 극한 장벽을 쓴다. $E\lbrack\tau_R\rbrack$ 의 값은 [Wald 항등식](wald-identity.md)에서 나온다.

## 유일성

$\mu$ 를 매장하는 장벽은, 도달 시각에 영향을 주지 않는 부분을 빼면 하나뿐이다[^2]. 그래서 $\tau_R$ 은 $\mu$ 로 정해진다.

## Rost 의 최적성

정리. $\tau_R$ 이 $\mu$ 의 Root 매장이면 $B_\tau\sim\mu$ 이고 $E\lbrack\tau\rbrack\lt\infty$ 인 모든 정지시간 $\tau$ 와 모든 볼록 함수 $F$ 에 대해 다음이 성립한다[^3].

$$
E\lbrack F(\tau_R)\rbrack\le E\lbrack F(\tau)\rbrack
$$

$F(t)=t^2$ 으로 두면 $E\lbrack\tau_R^2\rbrack\le E\lbrack\tau^2\rbrack$ 이다. 모든 매장의 $E\lbrack\tau\rbrack$ 가 $\mu$ 의 분산으로 같으므로, $\tau$ 의 분산 $E\lbrack\tau^2\rbrack-(E\lbrack\tau\rbrack)^2$ 에서 뒤 항은 매장마다 같고 앞 항만 다르다. 그래서 Root 매장이 $\tau$ 의 분산을 가장 작게 한다. 장벽은 위치마다 "늦으면 멈춘다" 는 규칙이라 너무 오래 끄는 경로를 일찍 잘라 내고, 그 덕에 멈춤 시각이 평균 근처에 모인다.

## 장애물 문제로의 특징

분포를 다루기 쉬운 함수로 바꾸기 위해, 점 $x$ 에서 분포까지의 평균 거리에 음수를 붙인 두 함수를 둔다. 하나는 목표 분포 $\mu$ 의 것이고, 다른 하나는 시각 $t$ 와 멈춤 시각 중 이른 쪽에서 멈춘 Brown 운동의 것이다.

$$
\begin{aligned}
U_\mu(x)&=-\int\vert x-y\vert\thinspace\mu(dy)\cr
u(t,x)&=-E\vert x-B_{t\wedge\tau_R}\vert
\end{aligned}
$$

$u$ 는 다음 [장애물 문제](obstacle-problem.md)의 해이고, 장벽은 $u=U_\mu$ 인 점들의 집합이다[^4].

$$
\begin{aligned}
&\min\Bigl(\partial_tu-\tfrac12\partial_{xx}u,\thinspace u-U_\mu\Bigr)=0\cr
&u(0,x)=-\vert x\vert
\end{aligned}
$$

시각 $0$ 에는 $B_0=0$ 이므로 $u(0,x)=-\vert x\vert$ 다. $\vert x-B\vert$ 는 시간이 갈수록 평균이 커지므로 $u$ 는 $t$ 에 대해 줄어들고, $t\to\infty$ 에서 $-E\vert x-B_{\tau_R}\vert=U_\mu(x)$ 에 닿는다. 그래서 $U_\mu$ 는 $u$ 가 넘어 내려갈 수 없는 바닥이다. 장벽 밖에서는 $u$ 가 [열 방정식](heat-equation.md)을 따르고, 장벽 위에서는 멈춘 과정의 분포가 더 바뀌지 않아 $u$ 가 장애물 $U_\mu$ 에 붙는다.

## Rost 매장

부등호를 뒤집은 장벽, 곧 $(t,x)\in R$ 이고 $s\le t$ 이면 $(s,x)\in R$ 인 집합의 도달 시각으로도 매장을 만들 수 있다. 이것을 Rost 매장(Rost embedding)이라 하고, 볼록 함수 $F$ 에 대해 $E\lbrack F(\tau)\rbrack$ 를 가장 크게 한다. 출발점 $0$ 에 $\mu$ 의 원자가 있으면 시각 $0$ 에 그 확률만큼 무작위로 멈춘다[^5].

# 활용

- 분산 옵션의 가격 한계. 연속 martingale 인 가격 과정은 Brown 운동의 시간 변경이고, 누적 분산(realized variance)이 그 변경된 시간이다. 만기 가격의 분포가 옵션 시장에서 주어지면, 누적 분산의 볼록 함수에 대한 옵션의 가격 하한은 Root 매장이, 상한은 Rost 매장이 달성한다[^4].
- 매장의 비교. Skorokhod 매장 문서의 Azéma–Yor 매장이 최댓값의 분포를 극단으로 만드는 매장이라면, Root 매장과 Rost 매장은 멈춤 시각의 분포를 극단으로 만드는 매장이다.
- 수치 계산. 장애물 문제를 유한 차분법으로 풀어 장벽 $r(x)$ 를 계산하고, 그 장벽으로 주어진 주변 분포를 갖는 경로를 모사한다.

[^1]: D. H. Root, "The existence of certain stopping times on Brownian motion", The Annals of Mathematical Statistics 40 (1969), 715–718.
[^2]: R. M. Loynes, "Stopping times on Brownian motion: some properties of Root's construction", Zeitschrift für Wahrscheinlichkeitstheorie und verwandte Gebiete 16 (1970), 211–218.
[^3]: H. Rost, "Skorokhod stopping times of minimal variance", Séminaire de Probabilités X, Lecture Notes in Mathematics 511 (1976), 194–208.
[^4]: A. M. G. Cox, J. Wang, "Root's barrier: construction, optimality and applications to variance options", The Annals of Applied Probability 23 (2013), 859–894.
[^5]: J. Obłój, "The Skorokhod embedding problem and its offspring", Probability Surveys 1 (2004), 321–392.

# 연관 문서

## 선수지식

- [Skorokhod 매장](skorokhod-embedding.md)

## 더 알아보기

아직 연결한 문서가 없다.

#probability #analysis
