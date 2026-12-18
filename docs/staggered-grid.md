# 엇갈린 격자

# 개요

**엇갈린 격자(staggered grid)** 는 유체를 격자에서 계산할 때 압력은 칸의 가운데에, 속도의 가로 성분과 세로 성분은 칸의 세로 변과 가로 변의 가운데에 나눠 두는 배치다. 모든 값을 칸의 가운데에 두면 칸마다 $+1$ 과 $-1$ 이 번갈아 놓인 체스판 무늬의 압력이 이웃한 칸의 차분에서 보이지 않아, 속도 식에 아무 힘도 주지 않는 압력 오차가 남는다. 엇갈린 격자에서는 압력의 차가 바로 그 사이 변의 속도에 들어가므로 이런 무늬가 생기지 않고, 이산 발산이 이산 기울기의 전치에 $-1$ 을 곱한 것이 되어 [Chorin 투영법](chorin-projection-method.md)의 정사영 단계가 격자 위에서도 정확한 직교 정사영이 된다.

# 직관

간격 $h$ 인 점 $x_j=jh$ 에 압력 $p_j$ 를 두고, 점 $x_j$ 의 기울기를 양옆 값의 차로 $(p_{j+1}-p_{j-1})/(2h)$ 라 적는다. 이 차분은 $h$ 에 대해 2 차까지 정확하다. 그런데 $p_j=(-1)^j$ 이면 $p_{j+1}$ 과 $p_{j-1}$ 이 같아 모든 점에서 기울기가 $0$ 이다. 속도 식은 압력의 기울기만 보므로 이 톱니 모양의 압력을 아무리 더해도 속도는 바뀌지 않는다.

속도를 두 점 사이의 가운데 $x_{j+1/2}$ 에 두면 그 점의 기울기는 바로 옆 두 값의 차 $(p_{j+1}-p_j)/h$ 다. 이 차분도 $x_{j+1/2}$ 에서 2 차까지 정확하고, $p_j=(-1)^j$ 이면 값이 $\pm 2/h$ 라 $0$ 이 아니다. 톱니 모양의 압력이 속도에 큰 힘으로 나타나므로 계산이 이 압력을 그대로 두지 않는다.

평면에서는 압력을 칸의 가운데에, 가로 속도 $u$ 를 칸의 왼쪽과 오른쪽 변의 가운데에, 세로 속도 $v$ 를 아래와 위 변의 가운데에 둔다. 아래 그림은 칸 아홉 개에 체스판 무늬의 압력 부호를 적고, 빨간 화살표로 $u$ 의 위치를, 초록 화살표로 $v$ 의 위치를 보인 것이다. 각 화살표의 양옆 두 칸은 부호가 다르므로 그 위치의 압력 차는 $0$ 이 아니다.

![가로 세로 세 칸씩 아홉 칸의 격자. 칸 가운데에 + 와 − 가 체스판 무늬로 적혀 있고, 세로 변의 가운데마다 오른쪽을 향한 빨간 화살표 u, 가로 변의 가운데마다 위를 향한 초록 화살표 v 가 있다](figures/staggered-grid-mac-cell.svg)

# 정의

## 칸과 변

간격 $h$ 인 정사각형 격자에서 칸 $(i,j)$ 의 가운데를 $(i,j)$ 로, 그 오른쪽 변의 가운데를 $(i+1/2,j)$ 로, 위 변의 가운데를 $(i,j+1/2)$ 로 적는다. 압력 $p_{i,j}$ 는 칸의 가운데에, 가로 속도 $u_{i+1/2,j}$ 는 세로 변에, 세로 속도 $v_{i,j+1/2}$ 는 가로 변에 둔다. 이 배치를 엇갈린 격자라 한다.

## 이산 기울기와 이산 발산

칸의 값 $p$ 에서 변의 값을 만드는 **이산 기울기(discrete gradient)** $G$ 와, 변의 값 $(u,v)$ 에서 칸의 값을 만드는 **이산 발산(discrete divergence)** $D$ 를 다음 세 식으로 정의한다. $D(u,v)$ 가 칸 $(i,j)$ 에 주는 값을 $D_{i,j}(u,v)$ 로 적는다.

$$
\begin{gathered}
(Gp)^x_{i+1/2,j}=\frac{p_{i+1,j}-p_{i,j}}{h}\cr
(Gp)^y_{i,j+1/2}=\frac{p_{i,j+1}-p_{i,j}}{h}\cr
D_{i,j}(u,v)=\frac{u_{i+1/2,j}-u_{i-1/2,j}}{h}+\frac{v_{i,j+1/2}-v_{i,j-1/2}}{h}
\end{gathered}
$$

$Gp$ 의 가로 성분은 $u$ 의 위치에, 세로 성분은 $v$ 의 위치에 놓인다. 직관 절의 체스판 압력 $p_{i,j}=(-1)^{i+j}$ 에서는 $(Gp)^x_{i+1/2,j}=-2(-1)^{i+j}/h$ 다.

## MAC 방법

엇갈린 격자에서 [Navier–Stokes 방정식](navier-stokes-equations.md)을 차분으로 푸는 방법을 **MAC 방법(marker-and-cell method)** 이라 한다[^1]. Chorin 투영법과 함께 쓰면 한 걸음은 이렇게 간다. 압력 없이 변의 속도 $\mathbf u^\ast$ 를 계산하고, 칸마다 다음 방정식을 풀어 압력을 얻는다.

$$
DG\thinspace p^{n+1}=\frac{1}{\delta t}D\mathbf u^\ast
$$

그다음 변마다 $\mathbf u^{n+1}=\mathbf u^\ast-\delta t\thinspace Gp^{n+1}$ 으로 속도를 고친다. 이름의 marker 는 자유 표면을 따라가려고 유체에 뿌린 표지 입자이고, cell 은 압력을 둔 칸이다.

# 성질

## 기울기와 발산의 수반 관계

양쪽 방향이 주기적인 격자에서 칸의 값 $p$ 와 변의 값 $\mathbf u=(u,v)$ 에 대해 다음 등식이 성립한다.

$$
\langle Gp,\mathbf u\rangle=-\langle p,D\mathbf u\rangle
$$

왼쪽은 모든 변에 걸쳐 변의 값끼리 곱해 더한 것이고, 오른쪽은 모든 칸에 걸쳐 칸의 값끼리 곱해 더한 것이다.

증명은 왼쪽의 가로 성분에서 시작한다. 가로 성분은 모든 $(i,j)$ 에 걸쳐 $(p_{i+1,j}-p_{i,j})u_{i+1/2,j}/h$ 를 더한 것이다. 첨자를 옮겨 $p_{i,j}$ 의 계수를 모으면 $-(u_{i+1/2,j}-u_{i-1/2,j})/h$ 가 되고, 세로 성분도 같다. 그래서 $D=-G^{\mathsf T}$ 이고 $-DG=G^{\mathsf T}G$ 는 대칭 반정부호 행렬이다.

## 5 점 Laplace 연산자

$DG$ 가 칸 $(i,j)$ 에 주는 값은 다음 식이다.

$$
\frac{p_{i+1,j}+p_{i-1,j}+p_{i,j+1}+p_{i,j-1}-4p_{i,j}}{h^2}
$$

이것은 [Poisson 방정식](poisson-equation.md)의 표준 5 점 차분이다. 체스판 압력에서는 이웃 넷이 모두 $-p_{i,j}$ 이므로 $DGp=-8p/h^2$ 이고, 압력 방정식이 이 무늬를 가장 강하게 본다.

모든 값을 칸의 가운데에 두고 기울기와 발산을 양옆 값의 차로 적으면 압력 방정식은 간격 $2h$ 의 5 점 차분이 된다. 이 차분은 $i$ 와 $j$ 의 홀짝이 같은 칸끼리만 이어서 격자를 서로 이어지지 않는 넷으로 가르고, 넷 위에 따로 놓인 상수가 기울기의 핵에 남는다.

## 기울기의 핵

주기 격자에서 $Gp=0$ 인 $p$ 는 상수뿐이다. $Gp=0$ 이면 이웃한 두 칸의 값이 모두 같기 때문이다. 칸의 가운데에서 양옆 차로 잡은 기울기의 핵은 짝수 크기의 주기 격자에서 $1$, $(-1)^i$, $(-1)^j$, $(-1)^{i+j}$ 이 생성하는 4 차원 공간이다.

## 이산 Helmholtz 분해

주기 격자에서 변의 값 $\mathbf u^\ast$ 는 $D\mathbf w=0$ 인 $\mathbf w$ 와 $Gq$ 의 합으로 하나뿐이게 쓰이고, 두 항은 직교한다. 수반 관계에서 $G$ 의 상과 $D$ 의 핵이 서로의 직교여공간이기 때문이다. 이것은 [Helmholtz 분해](helmholtz-decomposition.md)의 격자 판이다.

그래서 MAC 방법의 정사영 단계 $\mathbf u^{n+1}=\mathbf u^\ast-\delta t\thinspace Gp^{n+1}$ 은 이산 발산이 $0$ 인 변의 값으로 가는 직교 정사영이다. $D\mathbf u^{n+1}=0$ 이 반올림 오차 안에서 정확히 성립하고, Chorin 투영법의 에너지 등식도 격자에서 그대로 성립한다.

# 활용

- 비압축 유체 계산. MAC 방법은 직사각형 영역의 비압축 유체 계산과 자유 표면이 있는 물의 계산에 쓰인다[^1]. 정사영 단계의 압력 방정식은 5 점 차분이므로 [빠른 Poisson 풀이](fast-poisson-solver.md)나 [다중격자법](multigrid.md)으로 푼다.
- 전자기장 계산. [Maxwell 방정식](maxwell-equations.md)을 풀 때 전기장과 자기장을 반 칸씩 엇갈려 두는 [Yee 방법](yee-scheme.md)의 격자는 같은 배치다. 이산 회전의 이산 발산이 $0$ 이므로 처음에 발산이 $0$ 인 자기장은 계산 내내 이산 발산이 $0$ 이다[^2].

[^1]: Francis H. Harlow, J. Eddie Welch, "Numerical calculation of time-dependent viscous incompressible flow of fluid with free surface", *Physics of Fluids* **8** (1965), 2182–2189.

[^2]: Kane S. Yee, "Numerical solution of initial boundary value problems involving Maxwell's equations in isotropic media", *IEEE Transactions on Antennas and Propagation* **14** (1966), 302–307.

# 연관 문서

## 선수지식

- [Chorin 투영법](chorin-projection-method.md)

## 더 알아보기

- [Yee 방법](yee-scheme.md)

#functional_analysis #analysis #linear_algebra #algorithms
