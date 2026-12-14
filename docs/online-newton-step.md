# 온라인 Newton 단계

# 개요

**온라인 Newton 단계(online Newton step)** 는 매 회 볼록 손실을 받는 온라인 문제에서, 지금까지 받은 기울기들로 손실의 휜 정도를 어림하고 그 어림으로 [Newton 법](newton-method.md)처럼 한 걸음 옮기는 규칙이다. 두 자산에 돈을 나누어 넣고 날마다 수익률을 보는 투자에서 재산 증가율의 로그에 음수를 붙인 하루의 손실은 한 방향으로만 휘고 다른 방향으로는 평평하다. 온라인 Newton 단계는 휜 방향을 날마다 모아 두어, 이런 손실에서 후회를 날 수의 제곱근이 아니라 로그로 줄인다.

# 직관

두 자산에 비율 $x=(x_1,x_2)$ 로 돈을 나누어 넣는다. 그날 두 자산이 $b=(b_1,b_2)$ 배가 되면 재산은 $b\cdot x$ 배가 되고, 손실을 $f(x)=-\log(b\cdot x)$ 로 둔다. 기울기는 $g=-b/(b\cdot x)$ 다.

이 손실의 두 번 미분은 다음과 같다.

$$
\nabla^2f(x)=\frac{bb^\top}{(b\cdot x)^2}=gg^\top
$$

휜 정도가 기울기 방향 하나에만 있고, $b$ 에 수직인 방향으로는 $0$ 이다. [온라인 볼록 최적화](online-convex-optimization.md)의 로그 후회 정리는 모든 방향으로 휘는 강볼록 손실을 요구하므로 여기에 쓸 수 없고, 보폭을 $1/\sqrt t$ 로 둔 온라인 경사하강법은 $\sqrt T$ 후회에 머문다.

날마다 휘는 방향은 다르다. 첫날의 $g_1g_1^\top$ 과 둘째 날의 $g_2g_2^\top$ 을 더하면 두 방향으로 휘는 이차식이 된다. 그래서 지금까지의 $g_sg_s^\top$ 을 모두 더한 행렬 $A_t$ 를 휜 정도의 어림으로 쓰고, Newton 법처럼 $A_t^{-1}g_t$ 만큼 옮긴다. 로그 손실에서는 이 어림이 실제 두 번 미분의 합과 같다.

# 정의

## 지수 오목 손실

$K\subset\mathbb R^n$ 이 지름 $D$ 인 콤팩트 볼록집합이다. 함수 $f:K\to\mathbb R$ 이 **α-지수 오목(α-exp-concave)** 이라는 것은 $e^{-\alpha f}$ 가 $K$ 에서 오목이라는 뜻이다. 직관 절의 손실은 $e^{-f(x)}=b\cdot x$ 가 일차식이라 $1$-지수 오목이다. $\mu$ 강볼록이고 기울기가 $G$ 이하인 함수는 $\mu/G^2$-지수 오목이다.

## 온라인 Newton 단계

모든 $t$ 에서 $\Vert\nabla f_t\Vert\le G$ 이고 $f_t$ 가 $\alpha$-지수 오목이라 하자. 두 상수를 다음과 같이 두고 $A_0=\varepsilon I$ 에서 시작한다.

$$
\gamma=\frac12\min\Bigl(\frac1{4GD},\alpha\Bigr)
$$

$$
\varepsilon=\frac1{(\gamma D)^2}
$$

회 $t$ 마다 $x_t$ 를 고르고 $g_t=\nabla f_t(x_t)$ 를 받아 다음을 한다.

$$
\begin{aligned}
A_t&=A_{t-1}+g_tg_t^\top\cr
y_{t+1}&=x_t-\frac1\gamma A_t^{-1}g_t\cr
x_{t+1}&=\arg\min_{x\in K}(x-y_{t+1})^\top A_t(x-y_{t+1})
\end{aligned}
$$

마지막 줄은 $A_t$ 로 잰 거리에서 $K$ 로 가장 가까운 점이고, $K$ 밖으로 나간 점을 $K$ 안으로 옮기는 사영이다.

# 성질

## 지수 오목 함수의 이차 하한

보조정리[^1]. $f$ 가 $\alpha$-지수 오목이고 기울기가 $G$ 이하이며 $\gamma$ 가 정의 절의 값 이하이면, 모든 $x,y\in K$ 에서 다음이 성립한다.

$$
f(x)\ge f(y)+\nabla f(y)^\top(x-y)+\frac\gamma2\bigl(\nabla f(y)^\top(x-y)\bigr)^2
$$

강볼록 함수는 오른쪽 마지막 항이 $\Vert x-y\Vert^2$ 인 하한을 갖는다. 지수 오목 함수는 그 대신 기울기 방향의 성분만 가진 하한을 갖고, 이 항이 $A_t$ 에 더해지는 $g_tg_t^\top$ 이다.

## 로그 후회

정리(Hazan–Agarwal–Kale)[^1]. $T\gt 4$ 이면 온라인 Newton 단계의 후회는 다음을 만족한다.

$$
R_T\le 5\Bigl(\frac1\alpha+GD\Bigr)n\log T
$$

증명의 요지. 비교점을 $x^\ast$ 라 하면 보조정리로 각 회의 후회를 다음 이하로 묶는다.

$$
g_t^\top(x_t-x^\ast)-\frac\gamma2\bigl(g_t^\top(x_t-x^\ast)\bigr)^2
$$

갱신식에서 $A_t$ 로 잰 거리의 변화를 쓰면 첫 항의 합이 둘째 항의 합과 다음 합으로 갈라지고, 둘째 항은 지워진다.

$$
\frac1{2\gamma}\sum_{t=1}^Tg_t^\top A_t^{-1}g_t
$$

남은 합의 시그마 부분은 $\log(\det A_T/\det A_0)$ 이하이고, $A_T$ 의 고윳값들이 $\varepsilon+TG^2$ 이하이므로 $n\log T$ 규모다.

## 계산량

매 회 $A_t^{-1}$ 을 랭크 1 갱신 공식으로 $O(n^2)$ 에 고친다. $A_t$ 로 잰 사영은 $K$ 위의 이차 계획 문제라 일반적으로 그보다 비싸다. 온라인 경사하강법은 매 회 $O(n)$ 이고 사영도 Euclid 거리다.

## 보편 포트폴리오와의 비교

자산 $n$ 개의 로그 손실에서 Cover 의 [보편 포트폴리오](universal-portfolio.md)는 후회 $(n-1)\log T$ 정도를 얻지만 단체 전체 위의 적분을 계산해야 한다. 온라인 Newton 단계는 같은 $n\log T$ 규모를 다항시간에 얻는다. 이 문제의 최소최대 후회는 $\log T$ 에 $(n-1)/2$ 를 곱하고 상수를 더한 크기다[^2].

# 활용

- 포트폴리오 선택. 직관 절의 로그 손실에 쓰는 것이 처음 동기다. 거래 기록에 대한 가정 없이 사후 최선의 고정 비율과의 로그 재산 차이를 $O(n\log T)$ 로 막는다[^3].
- 온라인 회귀. 정의역과 응답이 유계이면 제곱 손실 $(w^\top x_t-y_t)^2$ 은 지수 오목이라 같은 로그 후회가 나온다.
- 온라인 [로지스틱 회귀](logistic-regression.md). 로지스틱 손실은 정의역의 지름에 지수적으로 작은 $\alpha$ 로 지수 오목이라 상한은 성립하지만 상수가 커진다.
- 확률적 최적화. 온라인 후회를 회차 수로 나누는 변환을 쓰면 지수 오목 목적함수의 확률적 최적화가 $O(n\log T/T)$ 로 수렴한다.

[^1]: E. Hazan, A. Agarwal, S. Kale, "Logarithmic regret algorithms for online convex optimization", Machine Learning 69 (2007), 169–192, https://doi.org/10.1007/s10994-007-5016-8
[^2]: E. Ordentlich, T. M. Cover, "The cost of achieving the best portfolio in hindsight", Mathematics of Operations Research 23 (1998), 960–982
[^3]: A. Agarwal, E. Hazan, S. Kale, R. E. Schapire, "Algorithms for portfolio management based on the Newton method", Proceedings of the 23rd International Conference on Machine Learning (2006), 9–16

# 연관 문서

## 선수지식

- [온라인 볼록 최적화](online-convex-optimization.md)

## 더 알아보기

아직 연결한 문서가 없다.

#optimization #machine_learning #algorithms
