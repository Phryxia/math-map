# 반이산 최적 수송

# 개요

**반이산 최적 수송(semi-discrete optimal transport)** 은 평면에 고르게 퍼진 양을 유한 개의 점으로, 점마다 정해진 몫만큼 옮기는 비용이 가장 작은 방법을 찾는 문제다. 정사각형 마을에 빵집이 고르게 퍼져 있고 창고 두 곳이 밀가루를 70% 와 30% 씩 대야 하면, 빵집마다 어느 창고에서 받을지 정해야 한다.

각 빵집이 가까운 창고에서 받게 하면 몫이 맞지 않는다. 창고마다 가중치를 두어 구역의 경계를 옮기면 몫이 맞고, 그 가중치는 오목함수의 최댓값을 [Newton 법](newton-method.md)으로 찾아 계산된다.

# 직관

마을은 정사각형 $\lbrack 0,1\rbrack^2$ 이고 빵집은 고르게 퍼져 있다. 창고 $A$ 는 $(0.25,0.5)$ 에, $B$ 는 $(0.75,0.5)$ 에 있고, $A$ 가 전체의 $0.7$, $B$ 가 $0.3$ 을 댄다. 빵집에서 창고까지 거리의 제곱을 운송비로 보고 전체 운송비를 가장 작게 하려 한다.

빵집마다 더 가까운 창고에서 받게 하면 경계는 수직이등분선 $x_1=0.5$ 이고 두 창고가 $0.5$ 씩 맡는다. $B$ 가 $0.2$ 만큼 더 맡아 몫을 넘었으니, 경계를 $B$ 쪽으로 $x_1=0.7$ 까지 옮긴다.

$x_1=0.7$ 위의 빵집은 $A$ 까지 거리의 제곱이 $B$ 까지보다 $(0.45^2-0.05^2)=0.2$ 만큼 크다. 그래서 $A$ 까지 거리의 제곱에서 $0.2$ 를 빼고 $B$ 까지 거리의 제곱과 비교해 더 작은 쪽 창고에서 받게 하면 경계가 정확히 $x_1=0.7$ 이다. 두 창고에 매긴 수 $0.2$ 와 $0$ 이 [멱 도형](power-diagrams.md)의 가중치이고, 경계는 멱 도형의 직선 경계다.

![정사각형 [0,1]² 을 x=0.5 의 점선과 x=0.7 의 실선이 세로로 가른다. 점 A=(0.25,0.5) 와 B=(0.75,0.5) 가 찍혀 있고, 실선의 왼쪽은 넓이 0.7, 오른쪽은 넓이 0.3 이다](figures/semi-discrete-optimal-transport-square.svg)

그림의 점선은 가까운 창고로 나눈 경계이고, 실선은 몫을 맞춘 경계다. 실선 왼쪽의 빵집이 $A$ 에서, 오른쪽의 빵집이 $B$ 에서 받는다.

# 정의

## 반이산 문제

$\Omega\subset\mathbb R^d$ 위의 확률밀도 $\rho$ 와 서로 다른 점 $p_1,\dots,p_n$, 합이 $1$ 인 양수 $\lambda_1,\dots,\lambda_n$ 이 주어진다. 사상 $T:\Omega\to\lbrace p_1,\dots,p_n\rbrace$ 가운데 $\rho(T^{-1}(p_i))=\lambda_i$ 를 모두 만족하는 것에 대해 다음을 최소로 하는 문제를 **반이산 최적 수송 문제** 라 한다.

$$
C(T)=\int_\Omega\lvert x-T(x)\rvert^2\rho(x)\thinspace dx .
$$

[최적 수송](optimal-transport.md)의 Monge 문제에서 출발 분포가 밀도 $\rho$ 이고 도착 분포가 각 점 $p_i$ 에 질량 $\lambda_i$ 를 둔 이산 분포인 경우다. 직관 절에서 $d=2$, $\rho=1$, $n=2$, $\lambda=(0.7,0.3)$ 이다.

## 가중치와 멱 영역

가중치 $w=(w_1,\dots,w_n)$ 의 멱 영역 $P_i(w)$ 는 $\lvert x-p_i\rvert^2-w_i$ 가 가장 작은 점들의 모임이다. 그 질량을 $G_i(w)=\rho(P_i(w)\cap\Omega)$ 라 한다. 직관 절의 $w=(0.2,0)$ 에서 $P_1$ 은 $x_1\le 0.7$ 인 반평면이고 $G(w)=(0.7,0.3)$ 이다.

# 성질

## 멱 영역의 최적성

정리(Aurenhammer–Hoffmann–Aronov). $\rho$ 가 Lebesgue 측도에 절대연속이면 $G(w)=\lambda$ 인 가중치 $w$ 가 존재하고, 모든 성분에 같은 수를 더하는 것을 빼면 하나뿐이다. $P_i(w)$ 의 점을 $p_i$ 로 보내는 사상이 유일한 최적 사상이다.[^1]

증명의 요지. $T$ 를 $P_i(w)$ 의 점을 $p_i$ 로 보내는 사상, $S$ 를 몫을 지키는 다른 사상이라 하자. 점 $p_i$ 의 가중치를 $w(p_i)=w_i$ 로 적으면, 멱 영역의 정의로 모든 $x$ 에서 다음이 성립한다.

$$
\lvert x-T(x)\rvert^2-w(T(x))\le\lvert x-S(x)\rvert^2-w(S(x)).
$$

이것을 $\rho$ 로 적분하면 두 사상 모두 가중치 항이 $\lambda_iw_i$ 를 모든 $i$ 에 대해 더한 값으로 같아 지워지고, $C(T)\le C(S)$ 가 남는다. 직관 절에서 $C(T)=0.0939+0.0303\approx 0.1242$ 다.

## 쌍대 함수

다음 함수 $\Phi$ 는 $w$ 에 대해 오목하고, 그 기울기는 $\lambda-G(w)$ 다.[^1]

$$
\Phi(w)=\sum_{i=1}^n\lambda_iw_i+\sum_{i=1}^n\int_{P_i(w)\cap\Omega}\bigl(\lvert x-p_i\rvert^2-w_i\bigr)\rho(x)\thinspace dx .
$$

$\Phi$ 는 최적 수송 문서의 Kantorovich 쌍대 문제를 이 경우에 적은 것이고, 최댓값이 최소 운송비와 같다. 그래서 $G(w)=\lambda$ 를 푸는 일은 오목함수 $\Phi$ 의 최댓값을 찾는 일이다.

## Brenier 사상

최적 사상 $T$ 는 다음 볼록함수 $u$ 의 기울기다.

$$
u(x)=\max_i\Bigl(p_i\cdot x-\frac{\lvert p_i\rvert^2-w_i}{2}\Bigr).
$$

$u$ 는 조각마다 일차인 볼록함수이고, $P_i(w)$ 에서 $i$ 번째 일차함수가 가장 크므로 기울기가 $p_i$ 다. 최적 수송 문서의 Brenier 정리가 말하는 볼록함수가 이 $u$ 이고, 그 그래프의 꺾인 선을 평면에 내린 것이 멱 도형이다.

## 질량의 미분

$\rho$ 가 연속이고 모든 멱 영역의 질량이 양수이면 $G$ 는 미분 가능하고, $i\ne j$ 에 대해 다음이 성립한다.[^2]

$$
\frac{\partial G_i}{\partial w_j}=-\frac{1}{2\lvert p_i-p_j\rvert}\int_{P_i\cap P_j\cap\Omega}\rho\thinspace d\sigma
$$

대각 성분은 다음과 같다.

$$
\frac{\partial G_i}{\partial w_i}=-\sum_{j\ne i}\frac{\partial G_i}{\partial w_j}
$$

$w_j$ 를 $\varepsilon$ 만큼 올리면 $P_i$ 와 $P_j$ 의 경계가 $p_i$ 쪽으로 $\varepsilon/(2\lvert p_i-p_j\rvert)$ 만큼 옮겨 가서, 경계에 놓인 질량에 그 폭을 곱한 만큼 $P_i$ 가 줄어든다. 직관 절에서 경계의 길이는 $1$, $\lvert p_1-p_2\rvert=0.5$ 이므로 $\partial G_1/\partial w_2=-1$ 이다.

이 미분 행렬은 멱 영역이 이웃한 점들을 간선으로 잇고 간선마다 위 적분값을 무게로 준 그래프의 [Laplace 행렬](graph-laplacian.md)이다. 모든 성분에 같은 수를 더하는 방향을 빼면 가역이다.

## Newton 법

질량 방정식 $G(w)=\lambda$ 에 Newton 법을 쓴다. 매 단계에서 Laplace 행렬 $DG(w)$ 로 일차방정식 $DG(w)\thinspace v=\lambda-G(w)$ 를 풀고, 모든 멱 영역의 질량이 일정한 양 이상으로 남도록 걸음 폭을 반씩 줄여 $w+tv$ 로 옮긴다.

정리(Kitagawa–Mérigot–Thibert). $\Omega$ 가 콤팩트 볼록이고 $\rho$ 가 그 위에서 양의 하계를 갖는 Hölder 연속 함수이면, 이 감쇠 Newton 법은 어떤 초기 가중치에서도 수렴하고, $\rho$ 의 Hölder 지수를 $\alpha$ 라 할 때 해 근처에서 차수 $1+\alpha$ 로 수렴한다.[^2]

직관 절에서 $w=(0,0)$ 에서 시작하면 $G=(0.5,0.5)$, $\lambda-G=(0.2,-0.2)$ 이고 Laplace 행렬은 대각 $1$, 비대각 $-1$ 이다. $v=(0.2,0)$ 이 방정식을 풀고, 한 단계에 $w=(0.2,0)$ 이 나온다. 경계가 직선 하나여서 $G$ 가 $w$ 에 대해 일차이기 때문이다.

# 활용

- 점의 배치. 점 $p_i$ 도 움직일 수 있으면, 운송비는 각 $p_i$ 를 자기 멱 영역의 무게중심으로 옮길 때 줄어든다. 몫이 $1/n$ 로 같은 점 배치를 이 반복으로 만들면 고르게 흩어진 표본점이 되고, 영상의 점묘와 표본 추출에 쓴다.[^3] 몫 조건 없이 같은 반복을 하면 [무게중심 Voronoi 분할](centroidal-voronoi-tessellations.md)이다.
- 우주론의 초기 밀도 복원. 현재 은하들의 위치를 점 $p_i$ 로, 초기 우주의 고른 밀도를 $\rho$ 로 두고 최적 사상을 구해 각 은하가 처음에 있던 위치를 정한다.[^4]

[^1]: F. Aurenhammer, F. Hoffmann, B. Aronov, "Minkowski-type theorems and least-squares clustering", *Algorithmica* **20** (1998), 61–76.
[^2]: J. Kitagawa, Q. Mérigot, B. Thibert, "Convergence of a Newton algorithm for semi-discrete optimal transport", *Journal of the European Mathematical Society* **21** (2019), 2603–2651.
[^3]: F. de Goes, K. Breeden, V. Ostromoukhov, M. Desbrun, "Blue noise through optimal transport", *ACM Transactions on Graphics* **31** (2012), 171.
[^4]: B. Lévy, R. Mohayaee, S. von Hausegger, "A fast semidiscrete optimal transport algorithm for a unique reconstruction of the early Universe", *Monthly Notices of the Royal Astronomical Society* **506** (2021), 1165–1185.

# 연관 문서

## 선수지식

- [최적 수송](optimal-transport.md)
- [멱 도형](power-diagrams.md)

## 더 알아보기

아직 연결한 문서가 없다.

#optimization #computation #probability #measure_theory
